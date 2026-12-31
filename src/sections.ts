/**
 * Interactive ABRAS desktop studio sections (fully i18n-reactive without losing state):
 *  - Hero 3D Spatial Constellation: 12 ABRAS app rooms + 6 speaker arrays + room-spec/sphere toggle
 *  - Interactive 3-Tier User Guide (#guides)
 *  - Live Desktop Software Screenshots Showcase (#screenshots) + Full-Size Lightbox Modal
 *  - Spatial Engine, Calibration EQ & Offline Pipelines showcase (#spatial)
 *  - General-Population Head Benchmark (#hrtf-benchmark)
 *  - 68-Format 1..64 ch Universal N -> M Matrix + Theme-aware SVG Radar + Zone Controls (#mastering)
 *  - 3-Stage Mastering Rack + Loudness Delivery & Active Transducer Protection (#mastering)
 *  - Unified Scrollable Studio Window 1: Linux/Windows RT Backends + 6-Tab VST3/CLAP Relay & PDC HUD (#backends)
 *  - Unified Scrollable Studio Window 2: Public CLI, Local JSON-RPC / ABR1 IPC & 23-Tool MCP Server (#backends)
 *  - Pre-Compiled Desktop Releases & License Summary (#install)
 *  - Experimental WIP Labs (#wip-labs)
 */
import { copyToClipboard } from './clipboard';
import { showToast } from './chrome';
import {
  openCopyFallbackModal,
  openDetailModal,
  openScreenshotModal,
  showModal,
  type SpecDetail,
} from './modals';
import {
  HERO_PRESETS,
  HERO_ROOMS,
  type HeroDomeController,
  type HeroPlacementMode,
  type HeroPresetId,
  type HeroRoomId,
  type HeroSceneState,
} from './hero-dome';
import { EN_STRINGS, getLocale, onLocaleChange, t, type I18nKey } from './i18n';
import {
  localizeBackend,
  localizeCategory,
  localizeGuideTier,
  localizeInstallTab,
  localizePdcStage,
  localizePluginTab,
  localizePreset,
  localizeRefCard,
  localizeRoom,
  localizeScreenshot,
  localizeStudioCard,
  localizeZone,
} from './i18n-catalog';
import {
  APP_SCREENSHOTS,
  AUDIO_BACKENDS,
  FORMAT_CATEGORIES,
  GUIDE_TIERS,
  HRTF_BENCHMARK_ROWS,
  INSTALL_TABS,
  MASTERING_RACK_CARDS,
  PDC_STAGE_ROWS,
  PLUGIN_TABS,
  REFERENCE_CARDS,
  SPATIAL_FORMATS,
  SPATIAL_ROOM_CARDS,
  SPATIAL_ZONES,
  WIP_LABS_CARDS,
  type FormatCategoryId,
  type GuideTierId,
  type SpatialFormatEntry,
  type SpatialZone,
  type StudioCardItem,
} from './data';

import { setupRoomGallery } from './room-gallery';

const SVG_NS = 'http://www.w3.org/2000/svg';
const copyTimers = new WeakMap<HTMLButtonElement, number>();

function tOpt(keys: readonly string[], fallback: string): string {
  for (const key of keys) {
    if (key in EN_STRINGS) {
      return t(key as I18nKey);
    }
  }
  return fallback;
}

function emitPulse(el: HTMLElement): void {
  const r = el.getBoundingClientRect();
  window.dispatchEvent(
    new CustomEvent('abras:pulse', {
      detail: { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 },
    }),
  );
}

async function handleCopyButton(
  btn: HTMLButtonElement,
  text: string,
  getDefaultLabel: () => string,
  toastMsg: string,
): Promise<void> {
  const prior = copyTimers.get(btn);
  if (prior !== undefined) {
    window.clearTimeout(prior);
    copyTimers.delete(btn);
  }
  const ok = await copyToClipboard(text);
  if (!ok) {
    openCopyFallbackModal(text, btn);
    return;
  }
  emitPulse(btn);
  btn.classList.add('copied');
  btn.textContent = t('btn.copied');
  showToast(toastMsg, 'success');
  copyTimers.set(
    btn,
    window.setTimeout(() => {
      btn.classList.remove('copied');
      btn.textContent = getDefaultLabel();
      copyTimers.delete(btn);
    }, 1700),
  );
}

function createEl<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function createSvgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string>,
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, v);
  }
  return el;
}

/* ---------------------------------------------------------------------------
   Hero 3D Spatial Constellation: 12 App Rooms + 6 Speaker Array Presets
--------------------------------------------------------------------------- */

function syncPlacementModeButton(state: HeroSceneState): void {
  const placementBtn = document.getElementById('hero-placement-mode-btn');
  if (!(placementBtn instanceof HTMLButtonElement)) return;
  const isRoomSpec = state.placementMode === 'room-spec';
  placementBtn.setAttribute('aria-pressed', String(isRoomSpec));
  placementBtn.textContent = isRoomSpec ? t('dome.modeRoomSpec') : t('dome.modeStaticSphere');
}

export function updateHeroSceneReadout(state: HeroSceneState): void {
  const loc = getLocale();
  const roomText = localizeRoom(loc, state.room.id, state.room.name, state.room.note);
  const presetText = localizePreset(loc, state.preset.id, {
    buttonLabel: state.preset.buttonLabel,
    fullName: state.preset.fullName,
    layerSummary: state.preset.layerSummary,
    routingNote: state.preset.routingNote,
  });

  syncPlacementModeButton(state);

  const badgeEl = document.getElementById('hero-dome-badge');
  const telemetryEl = document.getElementById('hero-dome-telemetry');
  const nameEl = document.getElementById('hero-dome-name');
  const layersEl = document.getElementById('hero-dome-layers');
  const noteEl = document.getElementById('hero-dome-note');
  const modeLabel =
    state.placementMode === 'room-spec' ? t('dome.modeRoomSpec') : t('dome.modeStaticSphere');

  if (badgeEl) {
    badgeEl.textContent = `${state.preset.specBadge}`;
  }
  if (telemetryEl) {
    const rt60 = `${state.room.rt60Sec.toFixed(2)} s`;
    if (state.room.freeField) {
      telemetryEl.textContent = `${roomText.name} · ${t('dome.freeField')} · RT60 ${rt60} · ${modeLabel} · ${presetText.buttonLabel} (${state.preset.channels} ch)`;
    } else {
      const vol = `${state.room.volumeM3.toLocaleString('en-US')} m³`;
      const gridRes = state.gridDims
        ? `Δx ${state.gridResCm.toFixed(2)} cm (${state.gridDims[0]}×${state.gridDims[1]}×${state.gridDims[2]})`
        : `Δx ${state.gridResCm.toFixed(2)} cm`;
      telemetryEl.textContent = `${roomText.name} · ${state.room.dimsText} · ${vol} · RT60 ${rt60} · ${gridRes} · ${modeLabel} · ${presetText.buttonLabel}`;
    }
  }
  if (nameEl) nameEl.textContent = `${roomText.name} — ${presetText.fullName}`;
  if (layersEl) layersEl.textContent = presetText.layerSummary;
  if (noteEl) noteEl.textContent = `${roomText.note} ${presetText.routingNote}`;
}

export function setupHeroSceneControls(controller: HeroDomeController): void {
  const roomSelect = document.getElementById('hero-room-select');
  const bar = document.getElementById('hero-preset-bar');
  const placementBtn = document.getElementById('hero-placement-mode-btn');

  const renderControls = (): void => {
    const loc = getLocale();
    const state = controller.getState();

    if (roomSelect instanceof HTMLSelectElement) {
      const studioGroup = document.createElement('optgroup');
      studioGroup.label = t('dome.groupStudio');
      const hallGroup = document.createElement('optgroup');
      hallGroup.label = t('dome.groupHalls');

      for (const room of HERO_ROOMS) {
        const text = localizeRoom(loc, room.id, room.name, room.note);
        const opt = document.createElement('option');
        opt.value = room.id;
        const rt = `${room.rt60Sec.toFixed(2)}s`;
        opt.textContent = room.freeField
          ? `${text.name} (${t('dome.freeField')} · ${rt})`
          : `${text.name} (${room.dimsText} · ${rt})`;
        if (room.group === 'studio') studioGroup.append(opt);
        else hallGroup.append(opt);
      }

      roomSelect.replaceChildren(studioGroup, hallGroup);
      roomSelect.value = state.room.id;
    }

    if (bar instanceof HTMLElement) {
      const frag = document.createDocumentFragment();
      for (const preset of HERO_PRESETS) {
        const text = localizePreset(loc, preset.id, {
          buttonLabel: preset.buttonLabel,
          fullName: preset.fullName,
          layerSummary: preset.layerSummary,
          routingNote: preset.routingNote,
        });
        const btn = createEl('button', 'preset-pill', text.buttonLabel);
        btn.type = 'button';
        btn.dataset.presetId = preset.id;
        btn.setAttribute('aria-pressed', String(preset.id === state.preset.id));
        btn.addEventListener('click', () => {
          controller.setPreset(preset.id as HeroPresetId);
          bar.querySelectorAll<HTMLButtonElement>('.preset-pill').forEach((el) => {
            el.setAttribute('aria-pressed', String(el.dataset.presetId === preset.id));
          });
          emitPulse(btn);
        });
        frag.append(btn);
      }
      bar.replaceChildren(frag);
    }

    updateHeroSceneReadout(state);
    controller.redraw();
  };

  if (roomSelect instanceof HTMLSelectElement) {
    roomSelect.addEventListener('change', () => {
      controller.setRoom(roomSelect.value as HeroRoomId);
      emitPulse(roomSelect);
    });
  }

  if (placementBtn instanceof HTMLButtonElement) {
    placementBtn.addEventListener('click', () => {
      const current = controller.getState();
      const nextMode: HeroPlacementMode =
        current.placementMode === 'room-spec' ? 'static-sphere' : 'room-spec';
      controller.setPlacementMode(nextMode);
      syncPlacementModeButton(controller.getState());
      emitPulse(placementBtn);
    });
  }

  renderControls();
  onLocaleChange(renderControls);
}

/* ---------------------------------------------------------------------------
   Interactive 3-Tier User Guide (#guides)
--------------------------------------------------------------------------- */

let selectGuideTierFn: (tier: GuideTierId, scrollToGuides?: boolean) => void = () => {};

export function selectGuideTier(tier: GuideTierId, scrollToGuides = false): void {
  selectGuideTierFn(tier, scrollToGuides);
}

function renderGuidePanel(tier: (typeof GUIDE_TIERS)[number]): DocumentFragment {
  const frag = document.createDocumentFragment();
  const layout = createEl('div', 'guide-panel__grid');

  const left = createEl('div', 'guide-panel__main');
  const eyebrow = createEl('p', 'guide-panel__eyebrow', tier.eyebrow);
  const title = createEl('h3', 'guide-panel__title', tier.title);
  const lead = createEl('p', 'guide-panel__lead', tier.lead);

  const stepsList = createEl('ol', 'guide-steps');
  for (const s of tier.steps) {
    const li = createEl('li', 'guide-step');
    const stepTop = createEl('div', 'guide-step__top');
    stepTop.append(
      createEl('span', 'guide-step__num', `${t('guides.stepPrefix')} ${s.num}`),
      createEl('span', 'guide-step__tag', s.tag),
    );
    const stepTitle = createEl('h4', 'guide-step__title', s.title);
    const stepDetail = createEl('p', 'guide-step__detail', s.detail);
    li.append(stepTop, stepTitle, stepDetail);
    stepsList.append(li);
  }

  left.append(eyebrow, title, lead, stepsList);

  const right = createEl('aside', 'guide-panel__side');
  const metricsGrid = createEl('div', 'guide-metrics');
  for (const m of tier.highlights) {
    const box = createEl('div', `guide-metric guide-metric--${m.accent}`);
    box.append(
      createEl('span', 'guide-metric__label', m.label),
      createEl('strong', 'guide-metric__val', m.value),
    );
    metricsGrid.append(box);
  }

  const checkCard = createEl('div', 'guide-checklist-box');
  checkCard.append(createEl('h4', 'guide-checklist-box__title', tier.checklistTitle));
  const ul = createEl('ul', 'card-bullets');
  for (const item of tier.checklist) {
    ul.append(createEl('li', undefined, item));
  }
  checkCard.append(ul);

  const codeStrip = createEl('div', 'code-strip');
  const codeBar = createEl('div', 'code-strip__bar');
  const langEl = createEl('span', 'code-strip__lang');
  langEl.append(createEl('span', 'live-dot'), document.createTextNode(tier.codeLang));
  const copyBtn = createEl('button', 'code-strip__copy', t('btn.copy'));
  copyBtn.type = 'button';
  copyBtn.setAttribute('aria-label', `${t('btn.copy')} ${tier.code}`);
  copyBtn.addEventListener('click', () => {
    void handleCopyButton(copyBtn, tier.codeSnippet, () => t('btn.copy'), t('toast.copied'));
  });
  codeBar.append(langEl, copyBtn);

  const pre = createEl('pre', 'code-strip__pre');
  const code = document.createElement('code');
  code.textContent = tier.codeSnippet;
  pre.append(code);
  codeStrip.append(codeBar, pre);

  const sideFoot = createEl('div', 'guide-side-foot');
  const audience = createEl('p', 'guide-audience', `${t('guides.builtFor')} ${tier.audience}`);
  const jumpLink = createEl('a', 'btn secondary-btn', tier.jumpLabel);
  jumpLink.href = tier.jumpHref;
  sideFoot.append(audience, jumpLink);

  right.append(metricsGrid, checkCard, codeStrip, sideFoot);
  layout.append(left, right);
  frag.append(layout);
  return frag;
}

function setupInteractiveGuides(): void {
  const tabsWrap = document.getElementById('guide-tier-tabs');
  const panelEl = document.getElementById('guide-tier-panel');
  const statusEl = document.getElementById('guide-tier-status');
  if (!(tabsWrap instanceof HTMLElement) || !(panelEl instanceof HTMLElement)) return;

  let activeTier: GuideTierId = '1';

  const renderAll = (scrollToGuides = false): void => {
    const loc = getLocale();
    const localizedTiers = GUIDE_TIERS.map((tier) => localizeGuideTier(loc, tier));

    const tabFrag = document.createDocumentFragment();
    for (const tier of localizedTiers) {
      const btn = createEl('button', 'guide-tab');
      btn.type = 'button';
      btn.role = 'tab';
      btn.id = `guide-tab-${tier.id}`;
      btn.dataset.guideTier = tier.id;
      btn.setAttribute('aria-controls', 'guide-tier-panel');
      const selected = tier.id === activeTier;
      btn.setAttribute('aria-selected', String(selected));
      btn.classList.toggle('is-active', selected);
      btn.append(
        createEl('span', 'guide-tab__code', tier.code),
        createEl('span', 'guide-tab__title', tier.tabLabel),
        createEl('span', 'guide-tab__sub', tier.tabSub),
      );
      btn.addEventListener('click', () => {
        activeTier = tier.id;
        renderAll(false);
        emitPulse(btn);
      });
      tabFrag.append(btn);
    }
    tabsWrap.replaceChildren(tabFrag);

    const activeSpec =
      localizedTiers.find((tier) => tier.id === activeTier) ?? localizedTiers[0];
    panelEl.setAttribute('aria-labelledby', `guide-tab-${activeTier}`);
    panelEl.replaceChildren(renderGuidePanel(activeSpec));
    if (statusEl) {
      statusEl.textContent = `${activeSpec.tabLabel}: ${activeSpec.tabSub}`;
    }

    if (scrollToGuides) {
      document.getElementById('guides')?.scrollIntoView({ block: 'start' });
    }
  };

  selectGuideTierFn = (tierId: GuideTierId, scrollToGuides = false) => {
    activeTier = tierId;
    renderAll(scrollToGuides);
  };

  const heroTier1Cta = document.getElementById('hero-cta-tier1');
  heroTier1Cta?.addEventListener('click', () => {
    activeTier = '1';
    renderAll(false);
  });

  renderAll(false);
  onLocaleChange(() => renderAll(false));
}

/* ---------------------------------------------------------------------------
   Feature Showcase 2 — 68-Format Spatial Routing Matrix & Speaker Radar
--------------------------------------------------------------------------- */

function renderSpeakerRadarSvg(
  svg: SVGSVGElement,
  bedCount: number,
  heightCount: number,
  bottomCount: number,
  lfeCount: number,
  dynamicStaging: boolean,
  soloZone: SpatialZone | null,
): void {
  const cx = 130;
  const cy = 130;
  const rBed = 98;
  const rHeight = 64;
  const rBottom = 42;
  const frag = document.createDocumentFragment();

  frag.append(
    createSvgEl('circle', {
      cx: String(cx),
      cy: String(cy),
      r: String(rBed),
      fill: 'none',
      stroke: 'var(--line-strong)',
      'stroke-width': '1.25',
      'stroke-dasharray': '4 4',
    }),
    createSvgEl('circle', {
      cx: String(cx),
      cy: String(cy),
      r: String(rHeight),
      fill: 'none',
      stroke: 'var(--mint)',
      'stroke-opacity': '0.38',
      'stroke-width': '1.1',
    }),
    createSvgEl('circle', {
      cx: String(cx),
      cy: String(cy),
      r: String(rBottom),
      fill: 'none',
      stroke: 'var(--amber)',
      'stroke-opacity': '0.35',
      'stroke-width': '1',
      'stroke-dasharray': '2 3',
    }),
    createSvgEl('line', {
      x1: String(cx),
      y1: '18',
      x2: String(cx),
      y2: '242',
      stroke: 'var(--accent)',
      'stroke-opacity': '0.22',
      'stroke-width': '1',
    }),
    createSvgEl('line', {
      x1: '18',
      y1: String(cy),
      x2: '242',
      y2: String(cy),
      stroke: 'var(--accent)',
      'stroke-opacity': '0.22',
      'stroke-width': '1',
    }),
  );

  frag.append(
    createSvgEl('circle', {
      cx: String(cx),
      cy: String(cy),
      r: '11',
      fill: 'var(--well)',
      stroke: 'var(--paper)',
      'stroke-width': '1.5',
    }),
    createSvgEl('path', {
      d: `M${cx - 4} ${cy - 10} L${cx} ${cy - 17} L${cx + 4} ${cy - 10} Z`,
      fill: 'var(--accent)',
    }),
  );

  const layerDimmed = (zone: SpatialZone): boolean => {
    if (!soloZone) return false;
    if (soloZone === 'Center' || soloZone === 'Ambient') return zone !== 'Bed';
    return soloZone !== zone;
  };

  const plotRing = (
    count: number,
    radius: number,
    color: string,
    nodeR: number,
    angleOffsetRad: number,
    allowUnmountedDemo: boolean,
    zone: SpatialZone,
  ): void => {
    if (count <= 0) return;
    const dimmedByZone = layerDimmed(zone);
    const capped = Math.min(count, 24);
    for (let i = 0; i < capped; i += 1) {
      let theta: number;
      if (capped === 1) {
        theta = -Math.PI / 2;
      } else if (capped === 2) {
        theta = -Math.PI / 2 + (i === 0 ? -Math.PI / 6 : Math.PI / 6);
      } else {
        theta = -Math.PI / 2 + angleOffsetRad + (i / capped) * Math.PI * 2;
      }
      const px = cx + Math.cos(theta) * radius;
      const py = cy + Math.sin(theta) * radius;

      const isCenterOnly = soloZone === 'Center' && zone === 'Bed' && i !== 0;
      const isInactiveDemo =
        dimmedByZone ||
        isCenterOnly ||
        (dynamicStaging && allowUnmountedDemo && capped >= 7 && i >= capped - 2);

      frag.append(
        createSvgEl('line', {
          x1: String(cx),
          y1: String(cy),
          x2: px.toFixed(1),
          y2: py.toFixed(1),
          stroke: isInactiveDemo ? 'var(--line)' : color,
          'stroke-opacity': isInactiveDemo ? '0.32' : '0.30',
          'stroke-width': '1',
        }),
        createSvgEl('circle', {
          cx: px.toFixed(1),
          cy: py.toFixed(1),
          r: String(nodeR),
          fill: isInactiveDemo ? 'var(--well)' : color,
          stroke: isInactiveDemo ? 'var(--line-strong)' : 'var(--void)',
          'stroke-width': '1.5',
          'stroke-dasharray': isInactiveDemo ? '2 2' : 'none',
        }),
      );
    }
  };

  plotRing(bedCount, rBed, 'var(--accent)', 5.2, 0, true, 'Bed');
  plotRing(heightCount, rHeight, 'var(--mint)', 4.6, Math.PI / Math.max(4, heightCount), false, 'Height');
  plotRing(bottomCount, rBottom, 'var(--amber)', 4.2, 0.25, false, 'Bottom');

  if (lfeCount > 0) {
    const lfeDim = soloZone !== null && soloZone !== 'LFE';
    for (let i = 0; i < Math.min(lfeCount, 2); i += 1) {
      const lx = lfeCount === 1 ? cx + 24 : cx + (i === 0 ? -28 : 28);
      const ly = cy - rBed + 14;
      frag.append(
        createSvgEl('rect', {
          x: String(lx - 5),
          y: String(ly - 5),
          width: '10',
          height: '10',
          rx: '2.5',
          fill: lfeDim ? 'var(--well)' : 'var(--amber)',
          stroke: lfeDim ? 'var(--line-strong)' : 'var(--void)',
          'stroke-width': '1.4',
        }),
      );
    }
  }

  const frontText = createSvgEl('text', {
    x: String(cx),
    y: '13',
    'text-anchor': 'middle',
    fill: 'var(--ash)',
    'font-size': '9',
    'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
    'letter-spacing': '1.5',
  });
  frontText.textContent = t('dome.frontLabel');
  frag.append(frontText);

  svg.replaceChildren(frag);
}

function setupSpatialMatrixExplorer(): void {
  const tabsEl = document.getElementById('matrix-category-tabs');
  const gridEl = document.getElementById('matrix-format-grid');
  const customPanel = document.getElementById('matrix-custom-panel');
  const customRange = document.getElementById('custom-channel-range');
  const customValue = document.getElementById('custom-channel-value');
  const searchInput = document.getElementById('matrix-search');
  const clearBtn = document.getElementById('matrix-search-clear');
  const statusEl = document.getElementById('matrix-status');
  const foldLockToggle = document.getElementById('toggle-folddown-lock');
  const activeStageToggle = document.getElementById('toggle-active-staging');
  const zoneBar = document.getElementById('matrix-zone-bar');
  const radarSvg = document.getElementById('spatial-radar-svg');
  const selectedNameEl = document.getElementById('radar-format-name');
  const selectedMetaEl = document.getElementById('radar-format-meta');
  const selectedNoteEl = document.getElementById('radar-format-note');
  const foldStateEl = document.getElementById('radar-folddown-state');
  const stageStateEl = document.getElementById('radar-staging-state');

  if (!(tabsEl instanceof HTMLElement) || !(gridEl instanceof HTMLElement)) return;
  const formatGrid: HTMLElement = gridEl;

  type MatrixTab = 'all' | FormatCategoryId;
  let activeTab: MatrixTab = 'all';
  let query = '';
  let foldDownLocked = true;
  let dynamicStaging = true;
  let soloZone: SpatialZone | null = null;
  let customChannels = 16;
  let selectedFormat: SpatialFormatEntry =
    SPATIAL_FORMATS.find((f) => f.id === '9.1.6') ?? SPATIAL_FORMATS[0];

  const categoryCounts: Record<MatrixTab, number> = {
    all: SPATIAL_FORMATS.length,
    planar: SPATIAL_FORMATS.filter((f) => f.category === 'planar').length,
    height: SPATIAL_FORMATS.filter((f) => f.category === 'height').length,
    'three-layer': SPATIAL_FORMATS.filter((f) => f.category === 'three-layer').length,
    ambisonics: SPATIAL_FORMATS.filter((f) => f.category === 'ambisonics').length,
    custom: 64,
  };

  function renderRadar(): void {
    const loc = getLocale();
    const isCustom = activeTab === 'custom';
    const ch = isCustom ? customChannels : selectedFormat.channels;
    const bed = isCustom ? Math.min(ch, Math.max(1, Math.ceil(ch * 0.55))) : selectedFormat.bedCount;
    const height = isCustom ? Math.max(0, Math.floor((ch - bed) * 0.65)) : selectedFormat.heightCount;
    const bottom = isCustom ? Math.max(0, ch - bed - height) : selectedFormat.bottomCount;
    const lfe = isCustom ? 0 : selectedFormat.lfeCount;

    if (radarSvg instanceof SVGSVGElement) {
      renderSpeakerRadarSvg(radarSvg, bed, height, bottom, lfe, dynamicStaging, soloZone);
    }
    if (selectedNameEl) {
      selectedNameEl.textContent = isCustom
        ? `${t('matrix.customName')} (${customChannels} ch)`
        : `${selectedFormat.name} (${selectedFormat.channels} ch)`;
    }
    if (selectedMetaEl) {
      const stagedCount = dynamicStaging && bed >= 7 ? Math.max(2, ch - 2) : ch;
      const zoneSuffix = soloZone ? ` · SOLO: ${localizeZone(loc, soloZone)}` : '';
      selectedMetaEl.textContent =
        `${localizeZone(loc, 'Bed')} ${bed} · ${localizeZone(loc, 'Height')} ${height} · ${localizeZone(loc, 'Bottom')} ${bottom} · LFE ${lfe} · ${stagedCount}/${ch}${zoneSuffix}`;
    }
    if (selectedNoteEl) {
      selectedNoteEl.textContent = isCustom ? t('matrix.customNote') : selectedFormat.note;
    }
    if (foldStateEl) {
      foldStateEl.textContent = foldDownLocked ? t('matrix.foldLocked') : t('matrix.foldFree');
    }
    if (stageStateEl) {
      stageStateEl.textContent = dynamicStaging ? t('matrix.stageActive') : t('matrix.stageStatic');
    }
  }

  function renderTabs(): void {
    const loc = getLocale();
    const tabDefs: Array<{ id: MatrixTab; label: string; countText: string }> = [
      { id: 'all', label: localizeCategory(loc, 'all', 'All Formats'), countText: String(categoryCounts.all) },
      ...FORMAT_CATEGORIES.map((c) => ({
        id: c.id as MatrixTab,
        label: localizeCategory(loc, c.id, c.shortLabel),
        countText: c.id === 'custom' ? '1–64' : String(categoryCounts[c.id]),
      })),
    ];

    const tabFrag = document.createDocumentFragment();
    for (const tab of tabDefs) {
      const btn = createEl('button', 'filter-chip');
      btn.type = 'button';
      btn.dataset.matrixTab = tab.id;
      btn.setAttribute('aria-pressed', String(tab.id === activeTab));
      btn.append(
        document.createTextNode(tab.label),
        createEl('span', 'filter-chip__count', tab.countText),
      );
      btn.addEventListener('click', () => {
        activeTab = tab.id;
        tabsEl?.querySelectorAll<HTMLButtonElement>('.filter-chip').forEach((b) => {
          b.setAttribute('aria-pressed', String(b.dataset.matrixTab === activeTab));
        });
        renderGrid();
      });
      tabFrag.append(btn);
    }
    tabsEl?.replaceChildren(tabFrag);
  }

  function renderZones(): void {
    if (!(zoneBar instanceof HTMLElement)) return;
    const loc = getLocale();
    const zFrag = document.createDocumentFragment();
    for (const zone of SPATIAL_ZONES) {
      const btn = createEl('button', 'zone-chip', localizeZone(loc, zone));
      btn.type = 'button';
      btn.dataset.zone = zone;
      btn.setAttribute('aria-pressed', String(soloZone === zone));
      btn.addEventListener('click', () => {
        soloZone = soloZone === zone ? null : zone;
        zoneBar.querySelectorAll<HTMLButtonElement>('.zone-chip').forEach((z) => {
          z.setAttribute('aria-pressed', String(z.dataset.zone === soloZone));
        });
        renderRadar();
      });
      zFrag.append(btn);
    }
    zoneBar.replaceChildren(zFrag);
  }

  function renderGrid(): void {
    const isCustom = activeTab === 'custom';
    if (customPanel instanceof HTMLElement) customPanel.hidden = !isCustom;
    formatGrid.hidden = isCustom;

    if (isCustom) {
      if (statusEl) {
        statusEl.textContent = `${t('matrix.customName')}: ${customChannels} ch`;
      }
      renderRadar();
      return;
    }

    const q = query.trim().toLowerCase();
    const filtered = SPATIAL_FORMATS.filter((f) => {
      if (activeTab !== 'all' && f.category !== activeTab) return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.tag.toLowerCase().includes(q) ||
        f.note.toLowerCase().includes(q) ||
        `${f.channels}ch`.includes(q)
      );
    });

    const frag = document.createDocumentFragment();
    for (const fmt of filtered) {
      const btn = createEl('button', 'format-chip');
      btn.type = 'button';
      btn.dataset.formatId = fmt.id;
      btn.setAttribute('aria-pressed', String(fmt.id === selectedFormat.id));

      const topRow = createEl('span', 'format-chip__top');
      topRow.append(
        createEl('span', 'format-chip__name', fmt.name),
        createEl('span', 'format-chip__ch', `${fmt.channels}ch`),
      );
      const tagRow = createEl('span', 'format-chip__tag', fmt.tag);
      btn.append(topRow, tagRow);

      btn.addEventListener('click', () => {
        selectedFormat = fmt;
        formatGrid.querySelectorAll<HTMLButtonElement>('.format-chip').forEach((c) => {
          c.setAttribute('aria-pressed', String(c.dataset.formatId === fmt.id));
        });
        renderRadar();
        emitPulse(btn);
      });
      frag.append(btn);
    }

    if (filtered.length === 0) {
      frag.append(createEl('p', 'matrix-empty', t('matrix.empty')));
    }

    formatGrid.replaceChildren(frag);
    if (statusEl) {
      statusEl.textContent = `${filtered.length} / ${SPATIAL_FORMATS.length}`;
    }
    renderRadar();
  }

  if (searchInput instanceof HTMLInputElement) {
    searchInput.addEventListener('input', () => {
      query = searchInput.value;
      if (clearBtn instanceof HTMLButtonElement) clearBtn.hidden = query.length === 0;
      if (activeTab === 'custom' && query.length > 0) {
        activeTab = 'all';
        renderTabs();
      }
      renderGrid();
    });
  }

  if (clearBtn instanceof HTMLButtonElement && searchInput instanceof HTMLInputElement) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      query = '';
      clearBtn.hidden = true;
      renderGrid();
      searchInput.focus();
    });
  }

  if (foldLockToggle instanceof HTMLButtonElement) {
    foldLockToggle.setAttribute('aria-pressed', String(foldDownLocked));
    foldLockToggle.addEventListener('click', () => {
      foldDownLocked = !foldDownLocked;
      foldLockToggle.setAttribute('aria-pressed', String(foldDownLocked));
      renderRadar();
      emitPulse(foldLockToggle);
    });
  }

  if (activeStageToggle instanceof HTMLButtonElement) {
    activeStageToggle.setAttribute('aria-pressed', String(dynamicStaging));
    activeStageToggle.addEventListener('click', () => {
      dynamicStaging = !dynamicStaging;
      activeStageToggle.setAttribute('aria-pressed', String(dynamicStaging));
      renderRadar();
      emitPulse(activeStageToggle);
    });
  }

  if (customRange instanceof HTMLInputElement) {
    customRange.value = String(customChannels);
    if (customValue) customValue.textContent = `${customChannels} ch`;
    customRange.addEventListener('input', () => {
      customChannels = Math.max(1, Math.min(64, Number(customRange.value) || 16));
      if (customValue) customValue.textContent = `${customChannels} ch`;
      renderRadar();
    });
  }

  renderTabs();
  renderZones();
  renderGrid();

  onLocaleChange(() => {
    renderTabs();
    renderZones();
    renderGrid();
  });
}

/* ---------------------------------------------------------------------------
   Real Desktop Software Screenshots Showcase (#screenshots)
--------------------------------------------------------------------------- */

function setupScreenshotsShowcase(): void {
  const tabsWrap = document.getElementById('screenshots-tabs');
  const stageEl = document.getElementById('screenshots-stage');
  if (
    !(tabsWrap instanceof HTMLElement) ||
    !(stageEl instanceof HTMLElement) ||
    APP_SCREENSHOTS.length === 0
  ) {
    return;
  }

  let activeId = APP_SCREENSHOTS[0].id;

  const render = (focusActiveTab = false): void => {
    const loc = getLocale();
    const localized = APP_SCREENSHOTS.map((raw) => localizeScreenshot(loc, raw));
    const activeIndex = Math.max(
      0,
      localized.findIndex((item) => item.id === activeId),
    );
    const activeItem = localized[activeIndex] ?? localized[0];
    activeId = activeItem.id;

    const tabFrag = document.createDocumentFragment();
    localized.forEach((item, idx) => {
      const selected = item.id === activeId;
      const btn = createEl('button', 'screenshot-tab');
      btn.type = 'button';
      btn.role = 'tab';
      btn.id = `screenshot-tab-${item.id}`;
      btn.dataset.screenshotId = item.id;
      btn.tabIndex = selected ? 0 : -1;
      btn.setAttribute('aria-controls', 'screenshots-stage');
      btn.setAttribute('aria-selected', String(selected));
      btn.classList.toggle('is-active', selected);

      btn.append(
        createEl('span', 'screenshot-tab__badge', `0${idx + 1}`),
        createEl('span', 'screenshot-tab__title', item.tabLabel),
      );

      btn.addEventListener('click', () => {
        if (activeId === item.id) return;
        activeId = item.id;
        render(false);
        emitPulse(btn);
      });

      btn.addEventListener('keydown', (e: KeyboardEvent) => {
        let nextIdx = -1;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          nextIdx = (idx + 1) % localized.length;
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          nextIdx = (idx - 1 + localized.length) % localized.length;
        } else if (e.key === 'Home') {
          nextIdx = 0;
        } else if (e.key === 'End') {
          nextIdx = localized.length - 1;
        }
        if (nextIdx >= 0) {
          e.preventDefault();
          activeId = localized[nextIdx].id;
          render(true);
        }
      });

      tabFrag.append(btn);
    });
    tabsWrap.replaceChildren(tabFrag);

    if (focusActiveTab) {
      tabsWrap.querySelector<HTMLButtonElement>(`[data-screenshot-id="${activeId}"]`)?.focus();
    }

    const frame = createEl('article', 'screenshot-frame');

    const bar = createEl('div', 'screenshot-frame__bar');
    const chrome = createEl('div', 'screenshot-frame__chrome');
    const dots = createEl('span', 'screenshot-chrome-dots');
    dots.setAttribute('aria-hidden', 'true');
    dots.append(
      createEl('span', 'screenshot-chrome-dot screenshot-chrome-dot--accent'),
      createEl('span', 'screenshot-chrome-dot screenshot-chrome-dot--periwinkle'),
      createEl('span', 'screenshot-chrome-dot screenshot-chrome-dot--brass'),
    );
    chrome.append(dots, createEl('h3', 'screenshot-frame__title', activeItem.title));

    const meta = createEl('div', 'screenshot-frame__meta');
    meta.append(createEl('span', 'card-slot card-slot--teal', activeItem.badge));
    bar.append(chrome, meta);

    const zoomLabel = tOpt(['screens.zoomHint', 'screens.zoom'], 'Click to inspect full size');
    const zoomBtn = createEl('button', 'screenshot-zoom-trigger');
    zoomBtn.type = 'button';
    zoomBtn.setAttribute('aria-label', `${activeItem.title} — ${zoomLabel}`);
    const img = document.createElement('img');
    img.src = activeItem.src;
    img.alt = activeItem.alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    const hint = createEl('span', 'screenshot-zoom-hint', zoomLabel);
    hint.setAttribute('aria-hidden', 'true');
    zoomBtn.append(img, hint);
    zoomBtn.addEventListener('click', () => {
      openScreenshotModal(activeItem, zoomBtn);
    });

    const foot = createEl('div', 'screenshot-frame__foot');
    foot.append(createEl('p', 'screenshot-frame__caption', activeItem.caption));
    if (activeItem.highlights.length > 0) {
      const pills = createEl('ul', 'badge-row');
      for (const h of activeItem.highlights) {
        pills.append(createEl('li', 'spec-pill', h));
      }
      foot.append(pills);
    }

    frame.append(bar, zoomBtn, foot);
    stageEl.setAttribute('aria-labelledby', `screenshot-tab-${activeId}`);
    stageEl.replaceChildren(frame);
  };

  render(false);
  onLocaleChange(() => render(false));
}

/* ---------------------------------------------------------------------------
   Generic Studio Card Grid Renderer (#spatial, #mastering & #wip-labs)
--------------------------------------------------------------------------- */

function setupLocalizedCardGrid(
  containerId: string,
  group: 'spatial' | 'mastering' | 'wip',
  items: readonly StudioCardItem[],
): void {
  const render = (): void => {
    const container = document.getElementById(containerId);
    if (!(container instanceof HTMLElement)) return;
    const loc = getLocale();
    const frag = document.createDocumentFragment();

    for (const rawItem of items) {
      const item = localizeStudioCard(loc, group, rawItem);
      const card = createEl('article', 'studio-card');
      card.dataset.accent = item.accent;

      const head = createEl('div', 'card-head');
      head.append(
        createEl('span', `card-slot card-slot--${item.accent}`, item.slot),
        createEl('span', 'card-category', item.category),
      );

      const title = createEl('h3', 'card-title', item.title);
      const desc = createEl('p', 'card-desc', item.description);

      const badgeRow = createEl('ul', 'badge-row');
      for (const badgeText of item.badges) {
        badgeRow.append(createEl('li', 'spec-pill', badgeText));
      }

      const actions = createEl('div', 'card-actions');
      const inspectBtn = createEl('button', 'btn secondary-btn', t('btn.inspectSpec'));
      inspectBtn.type = 'button';
      inspectBtn.addEventListener('click', () => openDetailModal(item.spec, inspectBtn));
      actions.append(inspectBtn);

      card.append(head, title, desc, badgeRow, actions);
      frag.append(card);
    }

    container.replaceChildren(frag);
  };

  render();
  onLocaleChange(render);
}

/* ---------------------------------------------------------------------------
   Feature Showcase 3 — VST3 & CLAP Tabbed Relay + Interactive PDC Calculator
--------------------------------------------------------------------------- */

function setupPluginPdcPanel(): void {
  const rateGroup = document.getElementById('pdc-rate-tabs');
  const tbody = document.getElementById('pdc-table-body');
  const totalSamplesEl = document.getElementById('pdc-total-samples');
  const totalMsEl = document.getElementById('pdc-total-ms');
  const tailEl = document.getElementById('pdc-tail-samples');
  const pluginTabWrap = document.getElementById('plugin-ui-tabs');
  const pluginTabSummary = document.getElementById('plugin-tab-summary');

  const rates = [44100, 48000, 96000, 192000] as const;
  let activeRate: (typeof rates)[number] = 48000;
  let activePluginTabId = PLUGIN_TABS[0].id;
  const enabledStages = new Set<string>(
    PDC_STAGE_ROWS.filter((r) => r.defaultEnabled).map((r) => r.id),
  );

  function renderPdcRows(): void {
    if (!(tbody instanceof HTMLElement)) return;
    const loc = getLocale();
    const scale = activeRate / 48000;
    let totalSamples = 0;
    const frag = document.createDocumentFragment();

    for (const rawRow of PDC_STAGE_ROWS) {
      const row = localizePdcStage(loc, rawRow);
      const active = enabledStages.has(row.id);
      const samples = active ? Math.round(row.samplesAt48k * scale) : 0;
      totalSamples += samples;
      const ms = ((samples / activeRate) * 1000).toFixed(2);

      const tr = document.createElement('tr');
      if (!active) tr.className = 'pdc-row--bypassed';

      const tdStage = createEl('td', 'pdc-stage-cell');
      const toggleBtn = createEl('button', 'pdc-stage-toggle');
      toggleBtn.type = 'button';
      toggleBtn.disabled = Boolean(row.locked);
      toggleBtn.setAttribute('aria-pressed', String(active));
      toggleBtn.setAttribute('aria-label', row.stage);
      toggleBtn.append(
        createEl('span', 'pdc-stage-dot'),
        createEl('span', 'pdc-stage-name', row.stage),
      );
      if (!row.locked) {
        toggleBtn.addEventListener('click', () => {
          if (enabledStages.has(row.id)) enabledStages.delete(row.id);
          else enabledStages.add(row.id);
          renderPdcRows();
        });
      }
      tdStage.append(toggleBtn);

      const tdField = createEl('td', 'pdc-field-cell');
      tdField.append(createEl('code', undefined, row.field));

      const tdSamples = createEl('td', 'num-cell', `${samples.toLocaleString()} smp`);
      const tdMs = createEl('td', 'num-cell', `${ms} ms`);
      const tdNote = createEl('td', 'pdc-stage-note', row.note);

      tr.append(tdStage, tdField, tdSamples, tdMs, tdNote);
      frag.append(tr);
    }

    tbody.replaceChildren(frag);
    const totalMs = ((totalSamples / activeRate) * 1000).toFixed(2);
    const tailSamples = Math.round(48000 * 1.2 * scale);

    if (totalSamplesEl) totalSamplesEl.textContent = `${totalSamples.toLocaleString()} smp`;
    if (totalMsEl) totalMsEl.textContent = `${totalMs} ms @ ${(activeRate / 1000).toFixed(activeRate === 44100 ? 1 : 0)} kHz`;
    if (tailEl) {
      tailEl.textContent = `tail_samples: ${tailSamples.toLocaleString()} · ${t('pdc.tailSuffix')}`;
    }
  }

  function renderPluginTabs(): void {
    if (!(pluginTabWrap instanceof HTMLElement)) return;
    const loc = getLocale();
    const localized = PLUGIN_TABS.map((tab) => localizePluginTab(loc, tab));
    const frag = document.createDocumentFragment();
    for (const tab of localized) {
      const btn = createEl('button', 'plugin-tab-btn', tab.label);
      btn.type = 'button';
      btn.dataset.pluginTab = tab.id;
      btn.setAttribute('aria-pressed', String(tab.id === activePluginTabId));
      btn.addEventListener('click', () => {
        activePluginTabId = tab.id;
        pluginTabWrap.querySelectorAll<HTMLButtonElement>('.plugin-tab-btn').forEach((b) => {
          b.setAttribute('aria-pressed', String(b.dataset.pluginTab === tab.id));
        });
        if (pluginTabSummary) pluginTabSummary.textContent = tab.summary;
      });
      frag.append(btn);
    }
    pluginTabWrap.replaceChildren(frag);
    const activeObj = localized.find((tab) => tab.id === activePluginTabId) ?? localized[0];
    if (pluginTabSummary) pluginTabSummary.textContent = activeObj.summary;
  }

  if (rateGroup instanceof HTMLElement) {
    const frag = document.createDocumentFragment();
    for (const rate of rates) {
      const label = rate === 44100 ? '44.1 kHz' : `${rate / 1000} kHz`;
      const btn = createEl('button', 'rate-chip', label);
      btn.type = 'button';
      btn.dataset.rate = String(rate);
      btn.setAttribute('aria-pressed', String(rate === activeRate));
      btn.addEventListener('click', () => {
        activeRate = rate;
        rateGroup.querySelectorAll<HTMLButtonElement>('.rate-chip').forEach((b) => {
          b.setAttribute('aria-pressed', String(Number(b.dataset.rate) === activeRate));
        });
        renderPdcRows();
        emitPulse(btn);
      });
      frag.append(btn);
    }
    rateGroup.replaceChildren(frag);
  }

  const pluginSpecBtn = document.getElementById('plugin-spec-btn');
  if (pluginSpecBtn instanceof HTMLButtonElement) {
    const pluginSpec: SpecDetail = {
      id: 'vst3-clap-relay',
      tierBadge: 'OPEN-SOURCE DAW PLUGINS · VST3 & CLAP',
      title: 'VST3 & CLAP Tabbed Studio Relay Plugins',
      summary:
        'Open-source VST3 (IPlugView) and CLAP (clap_plugin_gui) relay plugins embed the full 6-tab ABRAS workspace over off-thread local IPC while keeping the real-time audio thread 100% allocation-free and lock-free.',
      highlights: [
        'Verified by zero-allocation real-time audio callback gates (abras-alloc-gate).',
        'Drives VST3 getLatencySamples/getTailSamples and CLAP PluginLatency/PluginTail from exact per-stage integer sample counts.',
        'Triggers host latency restart notifications automatically when stage re-configuration changes total_pdc_samples.',
      ],
      codeLang: 'JSON · SAVED PLUGIN STATE',
      codeSnippet: '{"schema":"abras-relay-state/1","room":"studio","head":"pp91","meter":true,"bypass":false}',
      boundaryNote: 'Open-source under PolyForm-Noncommercial-1.0.0; links zero private engine libraries.',
    };
    pluginSpecBtn.addEventListener('click', () => openDetailModal(pluginSpec, pluginSpecBtn));
  }

  renderPluginTabs();
  renderPdcRows();
  onLocaleChange(() => {
    renderPluginTabs();
    renderPdcRows();
  });
}

/* ---------------------------------------------------------------------------
   Unified Scrollable Window 1: RT Audio Backends + Embedded VST3/CLAP PDC HUD
--------------------------------------------------------------------------- */

function setupUnifiedBackendsWindow(): void {
  const filterWrap = document.getElementById('backend-window-tabs');
  const scrollWrap = document.getElementById('unified-backends-scroll');
  const rtPane = document.getElementById('backends-pane-rt');
  const pluginsPane = document.getElementById('backends-pane-plugins');
  const grid = document.getElementById('backends-grid');
  if (!(grid instanceof HTMLElement)) return;
  const backendGrid: HTMLElement = grid;

  type BackendWindowFilter = 'all' | 'Linux' | 'Windows' | 'plugins';
  let activeFilter: BackendWindowFilter = 'all';

  function renderWindowTabs(): void {
    if (!(filterWrap instanceof HTMLElement)) return;
    const opts: Array<{ id: BackendWindowFilter; label: string }> = [
      { id: 'all', label: t('backends.win1All') },
      { id: 'Linux', label: t('backends.filterLinux') },
      { id: 'Windows', label: t('backends.filterWindows') },
      { id: 'plugins', label: t('backends.filterPlugins') },
    ];
    const frag = document.createDocumentFragment();
    for (const o of opts) {
      const btn = createEl('button', 'filter-chip', o.label);
      btn.type = 'button';
      btn.dataset.windowFilter = o.id;
      btn.setAttribute('aria-pressed', String(o.id === activeFilter));
      btn.addEventListener('click', () => {
        activeFilter = o.id;
        filterWrap.querySelectorAll<HTMLButtonElement>('.filter-chip').forEach((el) => {
          el.setAttribute('aria-pressed', String(el.dataset.windowFilter === activeFilter));
        });
        renderWindowContent(true);
        emitPulse(btn);
      });
      frag.append(btn);
    }
    filterWrap.replaceChildren(frag);
  }

  function renderWindowContent(resetScroll: boolean): void {
    const showRt = activeFilter !== 'plugins';
    const showPlugins = activeFilter === 'all' || activeFilter === 'plugins';

    if (rtPane instanceof HTMLElement) rtPane.hidden = !showRt;
    if (pluginsPane instanceof HTMLElement) pluginsPane.hidden = !showPlugins;
    if (scrollWrap instanceof HTMLElement) {
      scrollWrap.dataset.windowFilter = activeFilter;
      if (resetScroll) scrollWrap.scrollTop = 0;
    }

    if (!showRt) return;

    const loc = getLocale();
    const items = AUDIO_BACKENDS.filter(
      (b) => activeFilter === 'all' || b.platform === activeFilter,
    ).map((b) => localizeBackend(loc, b));
    const frag = document.createDocumentFragment();

    for (const b of items) {
      const card = createEl('article', 'studio-card backend-card');
      card.dataset.accent = b.accent;

      const head = createEl('div', 'card-head');
      head.append(
        createEl('span', `card-slot card-slot--${b.accent}`, b.platform.toUpperCase()),
        createEl('span', 'card-meta-pill', b.modeTag),
      );

      const title = createEl('h3', 'card-title', b.name);
      const desc = createEl('p', 'card-desc', b.summary);
      const ul = createEl('ul', 'card-bullets');
      for (const f of b.features) {
        ul.append(createEl('li', undefined, f));
      }

      const actions = createEl('div', 'card-actions');
      const inspectBtn = createEl('button', 'btn secondary-btn', t('btn.inspectBackend'));
      inspectBtn.type = 'button';
      inspectBtn.addEventListener('click', () => openDetailModal(b.spec, inspectBtn));
      actions.append(inspectBtn);

      card.append(head, title, desc, ul, actions);
      frag.append(card);
    }

    backendGrid.dataset.platformFilter = activeFilter;
    backendGrid.replaceChildren(frag);
  }

  renderWindowTabs();
  renderWindowContent(false);
  onLocaleChange(() => {
    renderWindowTabs();
    renderWindowContent(false);
  });
}

/* ---------------------------------------------------------------------------
   Unified Scrollable Window 2: Public CLI, Local IPC & 23-Tool MCP Automation
--------------------------------------------------------------------------- */

function setupUnifiedAutomationWindow(): void {
  const filterWrap = document.getElementById('automation-window-tabs');
  const scrollWrap = document.getElementById('unified-automation-scroll');
  const grid = document.getElementById('reference-cards-grid');
  if (!(grid instanceof HTMLElement)) return;
  const refGrid: HTMLElement = grid;

  type AutomationFilter = 'all' | 'cli' | 'rpc' | 'mcp';
  let activeFilter: AutomationFilter = 'all';

  const matchesFilter = (id: string, filter: AutomationFilter): boolean => {
    if (filter === 'all') return true;
    if (filter === 'cli') return id === 'ref-cli' || id.includes('cli');
    if (filter === 'rpc') return id === 'ref-ipc' || id === 'ref-rpc' || id.includes('ipc') || id.includes('rpc');
    return id === 'ref-mcp' || id.includes('mcp');
  };

  function renderTabs(): void {
    if (!(filterWrap instanceof HTMLElement)) return;
    const opts: Array<{ id: AutomationFilter; label: string }> = [
      { id: 'all', label: tOpt(['backends.win2All', 'ref.filterAll'], 'All Automation (3)') },
      { id: 'cli', label: tOpt(['backends.filterCli', 'backends.win2Cli', 'ref.filterCli'], 'CLI') },
      { id: 'rpc', label: tOpt(['backends.filterRpc', 'backends.win2Rpc', 'ref.filterRpc'], 'Local RPC / ABR1') },
      { id: 'mcp', label: tOpt(['backends.filterMcp', 'backends.win2Mcp', 'ref.filterMcp'], 'MCP (23 Tools)') },
    ];
    const frag = document.createDocumentFragment();
    for (const o of opts) {
      const btn = createEl('button', 'filter-chip', o.label);
      btn.type = 'button';
      btn.dataset.automationFilter = o.id;
      btn.setAttribute('aria-pressed', String(o.id === activeFilter));
      btn.addEventListener('click', () => {
        activeFilter = o.id;
        filterWrap.querySelectorAll<HTMLButtonElement>('.filter-chip').forEach((el) => {
          el.setAttribute('aria-pressed', String(el.dataset.automationFilter === activeFilter));
        });
        renderCards(true);
        emitPulse(btn);
      });
      frag.append(btn);
    }
    filterWrap.replaceChildren(frag);
  }

  function renderCards(resetScroll: boolean): void {
    const loc = getLocale();
    const filtered = REFERENCE_CARDS.filter((rawRef) => matchesFilter(rawRef.id, activeFilter));
    const frag = document.createDocumentFragment();

    for (const rawRef of filtered) {
      const ref = localizeRefCard(loc, rawRef);
      const card = createEl('article', 'studio-card ref-card');

      const head = createEl('div', 'card-head');
      head.append(createEl('span', 'card-slot card-slot--teal', ref.badge));

      const title = createEl('h3', 'card-title', ref.title);
      const summary = createEl('p', 'card-desc', ref.summary);

      const codeStrip = createEl('div', 'code-strip');
      const bar = createEl('div', 'code-strip__bar');
      const lang = createEl('span', 'code-strip__lang');
      lang.append(createEl('span', 'live-dot'), document.createTextNode(ref.codeLang));
      const copyBtn = createEl('button', 'code-strip__copy', t('btn.copy'));
      copyBtn.type = 'button';
      copyBtn.setAttribute('aria-label', `${t('btn.copy')} ${ref.title}`);
      copyBtn.addEventListener('click', () => {
        void handleCopyButton(copyBtn, ref.snippet, () => t('btn.copy'), t('toast.copied'));
      });
      bar.append(lang, copyBtn);

      const pre = createEl('pre', 'code-strip__pre');
      const code = document.createElement('code');
      code.textContent = ref.snippet;
      pre.append(code);
      codeStrip.append(bar, pre);

      const ul = createEl('ul', 'card-bullets');
      for (const note of ref.notes) {
        ul.append(createEl('li', undefined, note));
      }

      const actions = createEl('div', 'card-actions');
      const inspectBtn = createEl('button', 'btn secondary-btn', t('btn.protocolDetails'));
      inspectBtn.type = 'button';
      inspectBtn.addEventListener('click', () => openDetailModal(ref.spec, inspectBtn));
      actions.append(inspectBtn);

      card.append(head, title, summary, codeStrip, ul, actions);
      frag.append(card);
    }

    refGrid.dataset.automationFilter = activeFilter;
    refGrid.replaceChildren(frag);
    if (resetScroll && scrollWrap instanceof HTMLElement) {
      scrollWrap.scrollTop = 0;
    }
  }

  renderTabs();
  renderCards(false);
  onLocaleChange(() => {
    renderTabs();
    renderCards(false);
  });
}

/* ---------------------------------------------------------------------------
   Feature Showcase 4 — Desktop Installation & Quick Start Tabs (#install)
--------------------------------------------------------------------------- */

function setupInstallTabs(): void {
  const tabsEl = document.getElementById('install-os-tabs');
  const badgeEl = document.getElementById('install-badge');
  const titleEl = document.getElementById('install-title');
  const summaryEl = document.getElementById('install-summary');
  const langEl = document.getElementById('install-code-lang');
  const cmdEl = document.getElementById('install-code-body');
  const copyBtn = document.getElementById('install-copy-btn');
  const stepsEl = document.getElementById('install-steps');
  const noteEl = document.getElementById('install-note');

  if (!(tabsEl instanceof HTMLElement) || !(cmdEl instanceof HTMLElement)) return;

  let activeTabId = INSTALL_TABS[0].id;
  let activeCommand = INSTALL_TABS[0].command;

  const render = (): void => {
    const loc = getLocale();
    const localizedTabs = INSTALL_TABS.map((tab) => localizeInstallTab(loc, tab));
    const activeTab = localizedTabs.find((tab) => tab.id === activeTabId) ?? localizedTabs[0];
    activeCommand = activeTab.command;

    const frag = document.createDocumentFragment();
    for (const tab of localizedTabs) {
      const btn = createEl('button', 'install-tab', tab.label);
      btn.type = 'button';
      btn.dataset.installId = tab.id;
      btn.setAttribute('aria-pressed', String(tab.id === activeTab.id));
      btn.addEventListener('click', () => {
        activeTabId = tab.id;
        render();
        emitPulse(btn);
      });
      frag.append(btn);
    }
    tabsEl.replaceChildren(frag);

    if (badgeEl) badgeEl.textContent = activeTab.badge;
    if (titleEl) titleEl.textContent = activeTab.title;
    if (summaryEl) summaryEl.textContent = activeTab.summary;
    if (langEl) langEl.textContent = activeTab.codeLang;
    cmdEl.textContent = activeTab.command;
    if (noteEl) noteEl.textContent = activeTab.note;

    if (stepsEl instanceof HTMLElement) {
      const sFrag = document.createDocumentFragment();
      for (const s of activeTab.steps) {
        sFrag.append(createEl('li', undefined, s));
      }
      stepsEl.replaceChildren(sFrag);
    }
  };

  if (copyBtn instanceof HTMLButtonElement) {
    copyBtn.addEventListener('click', () => {
      void handleCopyButton(
        copyBtn,
        activeCommand,
        () => t('install.copyCommands'),
        t('toast.copied'),
      );
    });
  }

  render();
  onLocaleChange(render);
}

function setupLicenseTrigger(): void {
  const btn = document.getElementById('open-license-modal-btn');
  const footerBtn = document.getElementById('footer-license-btn');
  const modal = document.getElementById('license-modal');
  if (!(modal instanceof HTMLElement)) return;
  if (btn instanceof HTMLButtonElement) {
    btn.addEventListener('click', () => showModal(modal, btn));
  }
  if (footerBtn instanceof HTMLButtonElement) {
    footerBtn.addEventListener('click', () => showModal(modal, footerBtn));
  }
}

function setupHrtfBenchmark(): void {
  const tbody = document.getElementById('hrtf-benchmark-body');
  if (!(tbody instanceof HTMLTableSectionElement)) return;

  const render = (): void => {
    const frag = document.createDocumentFragment();
    for (const row of HRTF_BENCHMARK_ROWS) {
      const tr = createEl('tr', `bench-row bench-row--${row.rowKind}`);

      const candTd = createEl('th', 'bench-cand-cell');
      candTd.scope = 'row';
      const candWrap = createEl('div', 'bench-cand-wrap');
      candWrap.append(createEl('span', 'bench-cand-name', row.candidate));
      if (row.rowKind === 'localization') {
        candWrap.append(createEl('span', 'bench-tag bench-tag--loc', t('bench.tagBest3d')));
      } else if (row.rowKind === 'neutral') {
        candWrap.append(createEl('span', 'bench-tag bench-tag--neutral', t('bench.tagLowestPbc')));
      } else if (row.rowKind === 'dummy') {
        candWrap.append(createEl('span', 'bench-tag bench-tag--dummy', t('bench.tagDummy')));
      }
      candTd.append(candWrap);
      tr.append(candTd);

      const cols: ReadonlyArray<readonly [keyof typeof row, string]> = [
        ['jUniv', row.jUniv],
        ['qe', row.qe],
        ['cvar75Qe', row.cvar75Qe],
        ['pe', row.pe],
        ['pbc', row.pbc],
        ['ext', row.ext],
        ['selfQe', row.selfQe],
        ['sadieZeroShot', row.sadieZeroShot],
      ];

      for (const [key, val] of cols) {
        const isBest = row.bestCells?.includes(key as never) ?? false;
        const cls = isBest ? 'num-col bench-best' : 'num-col';
        tr.append(createEl('td', cls, val));
      }

      frag.append(tr);
    }
    tbody.replaceChildren(frag);
  };

  render();
  onLocaleChange(render);
}

export function setupSections(): void {
  setupRoomGallery();
  setupInteractiveGuides();
  setupScreenshotsShowcase();
  setupLocalizedCardGrid('spatial-rooms-grid', 'spatial', SPATIAL_ROOM_CARDS);
  setupHrtfBenchmark();
  setupSpatialMatrixExplorer();
  setupLocalizedCardGrid('mastering-rack-grid', 'mastering', MASTERING_RACK_CARDS);
  setupPluginPdcPanel();
  setupUnifiedBackendsWindow();
  setupUnifiedAutomationWindow();
  setupInstallTabs();
  setupLicenseTrigger();
  setupLocalizedCardGrid('wip-labs-grid', 'wip', WIP_LABS_CARDS);
}
