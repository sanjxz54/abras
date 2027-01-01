import { readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { transformSync } from 'esbuild';
import { defineConfig, type Plugin } from 'vite';

/**
 * Derive Vite base path from explicit VITE_BASE or GITHUB_REPOSITORY:
 * - Explicit VITE_BASE ('/', '/abras/', './') -> normalized value
 * - User/org root page (<owner>.github.io)    -> '/'
 * - Project page (<owner>/<slug>)             -> '/<slug>/'
 * - Local/offline build (unset)               -> './'
 */
function resolveBase(
  explicitBase: string | undefined,
  repository: string | undefined,
): string {
  const trimmed = explicitBase?.trim();
  if (trimmed) {
    if (trimmed === './' || trimmed === '.') return './';
    if (trimmed === '/') return '/';
    const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
    return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
  }
  const slug = repository?.split('/')[1];
  if (!slug) return './';
  if (slug.toLowerCase().endsWith('.github.io')) return '/';
  return `/${slug}/`;
}

const base = resolveBase(process.env.VITE_BASE, process.env.GITHUB_REPOSITORY);
const manifestId = base.startsWith('/') ? base : '/';
const entries = ['index.html', 'guide.html'];
const redirectBase = base === './' ? './' : base;

/**
 * Single build id stamped across index.html (<meta name="x-build">),
 * dist/version.json, and dist/sw.js. Defeats GitHub Pages' 600 s Fastly
 * cache without renaming sw.js.
 */
const BUILD_ID = (process.env.GITHUB_SHA ?? Date.now().toString(36)).slice(0, 12);

interface WebManifest {
  id?: string;
}

function stampManifest(manifestPath: string): void {
  let manifest: WebManifest;
  try {
    manifest = JSON.parse(readFileSync(manifestPath, 'utf8')) as WebManifest;
  } catch (err) {
    throw new Error(`Failed to read or parse ${manifestPath}`, { cause: err });
  }
  manifest.id = manifestId;
  writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
}

function stampNotFoundPage(notFoundPath: string): void {
  const source = readFileSync(notFoundPath, 'utf8');
  if (source.includes('__BASE__')) {
    writeFileSync(notFoundPath, source.replaceAll('__BASE__', redirectBase));
  }
}

function minifyInlineFreshnessScript(html: string): string {
  let minified = false;
  return html.replace(
    /<script\b([^>]*)>([\s\S]*?)<\/script>/gi,
    (full, attrs: string, body: string) => {
      if (minified || /\b(?:type|src)\s*=/i.test(attrs)) return full;
      minified = true;
      const { code } = transformSync(body, {
        loader: 'js',
        minify: true,
        target: 'es2020',
      });
      return `<script${attrs}>${code.trim()}</script>`;
    },
  );
}

function resolveOutRelPath(href: string): string {
  if (href.startsWith('./')) return href.slice(2);
  if (base.startsWith('/') && href.startsWith(base)) return href.slice(base.length);
  return href.replace(/^\/+/, '');
}

function inlineBuiltStylesheet(indexPath: string, outDir: string, removedCss: Set<string>): void {
  const html = readFileSync(indexPath, 'utf8');
  let inlinedCount = 0;

  const updated = html.replace(/<link\b[^>]*>/gi, (tag: string) => {
    if (!/\brel\s*=\s*["']stylesheet["']/i.test(tag)) return tag;
    const hrefMatch = /\bhref\s*=\s*["']([^"']*assets\/[^"']+\.css)["']/i.exec(tag);
    if (!hrefMatch) return tag;

    const cssPath = join(outDir, resolveOutRelPath(hrefMatch[1]));
    const cssSource = readFileSync(cssPath, 'utf8');
    // Relative font paths in Vite CSS are based on assets/ until moved into HTML.
    const inlinedCss = cssSource.replace(/url\((['"]?)\.\//g, 'url($1./assets/').trim();

    inlinedCount += 1;
    removedCss.add(cssPath);
    return `<style>${inlinedCss}</style>`;
  });

  if (inlinedCount === 0) {
    throw new Error(`Expected built stylesheet <link> in ${indexPath}`);
  }

  writeFileSync(indexPath, updated);
}

function abrasBuildStamp(): Plugin {
  let outDir = 'dist';
  return {
    name: 'abras-build-stamp',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html) {
      if (!html.includes('__BUILD_ID__')) {
        throw new Error('Expected __BUILD_ID__ placeholder in index.html');
      }
      return minifyInlineFreshnessScript(html.replaceAll('__BUILD_ID__', BUILD_ID));
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: JSON.stringify({ build: BUILD_ID, built: new Date().toISOString() }),
      });
    },
    writeBundle() {
      const swPath = join(outDir, 'sw.js');
      const swSource = readFileSync(swPath, 'utf8');
      if (!swSource.includes('__BUILD_ID__')) {
        throw new Error(`Expected __BUILD_ID__ placeholder in ${swPath}`);
      }
      const stampedSw = swSource.replaceAll('__BUILD_ID__', BUILD_ID);
      if (stampedSw.includes('__BUILD_ID__')) {
        throw new Error(`Unstamped __BUILD_ID__ placeholder remained in ${swPath}`);
      }
      const { code: minifiedSw } = transformSync(stampedSw, {
        loader: 'js',
        minify: true,
        target: 'es2020',
      });
      writeFileSync(swPath, minifiedSw);
      stampManifest(join(outDir, 'manifest.webmanifest'));
      stampNotFoundPage(join(outDir, '404.html'));
      const styles = new Set<string>();
      for (const entry of entries) inlineBuiltStylesheet(join(outDir, entry), outDir, styles);
      for (const stylesheet of styles) unlinkSync(stylesheet);
    },
  };
}

export default defineConfig({
  base,
  plugins: [abrasBuildStamp()],
  esbuild: {
    pure: ['log', 'logWarn', 'logError'],
  },
  build: {
    rollupOptions: { input: entries },
    target: 'es2020',
    cssTarget: 'chrome100',
    assetsInlineLimit: 2048,
  },
});
