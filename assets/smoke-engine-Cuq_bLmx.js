import{g as O,l as te,a as $}from"./index-B3i0IUBF.js";const ie=256,ne=1024,re=.98,oe=.99,se=.8,ae=25,ce=30,ue=.002,k=1/60,I=20,S=600,M=.3,le=25,U=6.5,de=100,fe=16,he=.25,ve=32,R=64,h=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
precision highp sampler2D;
#else
precision mediump float;
precision mediump sampler2D;
#endif
`,me=`precision highp float;
attribute vec2 aPosition;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform vec2 texelSize;
void main(){
vUv=aPosition*0.5+0.5;
vL=vUv-vec2(texelSize.x,0.0);
vR=vUv+vec2(texelSize.x,0.0);
vT=vUv+vec2(0.0,texelSize.y);
vB=vUv-vec2(0.0,texelSize.y);
gl_Position=vec4(aPosition,0.0,1.0);
}`,Y=`vec4 bilerp(in sampler2D sam,in vec2 uv,in vec2 tsize){
vec2 st=uv/tsize-0.5;
vec2 iuv=floor(st);
vec2 fuv=fract(st);
vec4 a=texture2D(sam,(iuv+vec2(0.5,0.5))*tsize);
vec4 b=texture2D(sam,(iuv+vec2(1.5,0.5))*tsize);
vec4 c=texture2D(sam,(iuv+vec2(0.5,1.5))*tsize);
vec4 d=texture2D(sam,(iuv+vec2(1.5,1.5))*tsize);
return mix(mix(a,b,fuv.x),mix(c,d,fuv.x),fuv.y);
}`,pe=`${h}varying vec2 vUv;
uniform sampler2D uTexture;
uniform float value;
void main(){
gl_FragColor=value*texture2D(uTexture,vUv);
}`,j=`float m=max(c.r,max(c.g,c.b));
if(uLightMode>0.5){
float dens=clamp(m/(1.0+0.48*m),0.0,0.68);
vec3 normC=m>0.0005?c/m:vec3(0.0);
vec3 ink=mix(vec3(0.15,0.22,0.34),normC*0.44,0.60);
gl_FragColor=vec4(ink*dens,dens);
}else{
c/=1.0+0.35*m;
float ign=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))));
c+=step(0.0005,m)*((ign-0.5)/255.0);
gl_FragColor=vec4(max(c,0.0),1.0);
}`,xe=`${h}varying vec2 vUv;
uniform sampler2D uTexture;
uniform float uLightMode;
void main(){
vec3 c=texture2D(uTexture,vUv).rgb;
${j}
}`,Ee=`${h}varying vec2 vUv;
uniform sampler2D uTexture;
uniform vec2 texelSize;
uniform float uLightMode;
${Y}
void main(){
vec3 c=bilerp(uTexture,vUv,texelSize).rgb;
${j}
}`,ye=`${h}varying vec2 vUv;
uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec3 color;
uniform vec2 pointA;
uniform vec2 pointB;
uniform float radius;
void main(){
vec2 p=vUv-pointA;
vec2 ab=pointB-pointA;
p.x*=aspectRatio;
ab.x*=aspectRatio;
float abLenSq=dot(ab,ab);
float t=abLenSq>1e-8?clamp(dot(p,ab)/abLenSq,0.0,1.0):0.0;
vec2 d=p-ab*t;
vec3 splat=exp(-dot(d,d)/radius)*color;
vec3 base=texture2D(uTarget,vUv).xyz;
gl_FragColor=vec4(clamp(base+splat,-1000.0,1000.0),1.0);
}`,Te=`${h}varying vec2 vUv;
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 texelSize;
uniform float dt;
uniform float dissipation;
void main(){
vec2 coord=vUv-dt*texture2D(uVelocity,vUv).xy*texelSize;
gl_FragColor=dissipation*texture2D(uSource,coord);
gl_FragColor.a=1.0;
}`,be=`${h}varying vec2 vUv;
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 texelSize;
uniform vec2 dyeTexelSize;
uniform float dt;
uniform float dissipation;
${Y}
void main(){
vec2 coord=vUv-dt*bilerp(uVelocity,vUv,texelSize).xy*texelSize;
gl_FragColor=dissipation*bilerp(uSource,coord,dyeTexelSize);
gl_FragColor.a=1.0;
}`,Re=`${h}varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform sampler2D uVelocity;
vec2 sampleVelocity(in vec2 uv){
vec2 m=vec2(1.0,1.0);
if(uv.x<0.0){uv.x=0.0;m.x=-1.0;}
if(uv.x>1.0){uv.x=1.0;m.x=-1.0;}
if(uv.y<0.0){uv.y=0.0;m.y=-1.0;}
if(uv.y>1.0){uv.y=1.0;m.y=-1.0;}
return m*texture2D(uVelocity,uv).xy;
}
void main(){
float L=sampleVelocity(vL).x;
float R=sampleVelocity(vR).x;
float T=sampleVelocity(vT).y;
float B=sampleVelocity(vB).y;
float div=0.5*(R-L+T-B);
gl_FragColor=vec4(div,0.0,0.0,1.0);
}`,Le=`${h}varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform sampler2D uVelocity;
void main(){
float L=texture2D(uVelocity,vL).y;
float R=texture2D(uVelocity,vR).y;
float T=texture2D(uVelocity,vT).x;
float B=texture2D(uVelocity,vB).x;
float vorticity=R-L-T+B;
gl_FragColor=vec4(0.5*vorticity,0.0,0.0,1.0);
}`,we=`${h}varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float curl;
uniform float dt;
void main(){
float L=texture2D(uCurl,vL).x;
float R=texture2D(uCurl,vR).x;
float T=texture2D(uCurl,vT).x;
float B=texture2D(uCurl,vB).x;
float C=texture2D(uCurl,vUv).x;
vec2 force=0.5*vec2(abs(T)-abs(B),abs(R)-abs(L));
force/=length(force)+0.0001;
force*=curl*C;
force.y*=-1.0;
vec2 vel=clamp(texture2D(uVelocity,vUv).xy+force*dt,-1000.0,1000.0);
gl_FragColor=vec4(vel,0.0,1.0);
}`,_e=`${h}varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main(){
float L=texture2D(uPressure,vL).x;
float R=texture2D(uPressure,vR).x;
float T=texture2D(uPressure,vT).x;
float B=texture2D(uPressure,vB).x;
float divergence=texture2D(uDivergence,vUv).x;
float pressure=(L+R+B+T-divergence)*0.25;
gl_FragColor=vec4(pressure,0.0,0.0,1.0);
}`,Ce=`${h}varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main(){
float L=texture2D(uPressure,vL).x;
float R=texture2D(uPressure,vR).x;
float T=texture2D(uPressure,vT).x;
float B=texture2D(uPressure,vB).x;
vec2 velocity=texture2D(uVelocity,vUv).xy;
velocity.xy-=0.5*vec2(R-L,T-B);
gl_FragColor=vec4(velocity,0.0,1.0);
}`;function b(e,t,i){return Math.max(t,Math.min(i,e))}function w(){return[Math.random()+.2,Math.random()+.2,Math.random()+.2]}function G(e,t,i){return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i,e[2]+(t[2]-e[2])*i]}function Se(e,t){return Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])}function Fe(){const e=[0,1,2];for(let i=e.length-1;i>0;i-=1){const n=Math.floor(Math.random()*(i+1)),r=e[i];e[i]=e[n],e[n]=r}const t=[];for(const i of e){let n=w(),r=-1;for(let o=0;o<32;o+=1){const s=w();let a=0;if(s[1]>s[a]&&(a=1),s[2]>s[a]&&(a=2),a!==i){const l=s[a];s[a]=s[i],s[i]=l}const c=Math.max(s[0],s[1],s[2])-Math.min(s[0],s[1],s[2]);let u=1;for(const l of t)u=Math.min(u,Se(s,l));if(c>=.5&&u>=.7){n=s;break}const d=c+u;d>r&&(r=d,n=s)}t.push(n)}return[t[0],t[1],t[2]]}function ge(e,t){const i=b(t,0,1);return i<=.5?G(e[0],e[1],i*2):G(e[1],e[2],(i-.5)*2)}function F(e){return{w:Math.round(e.clientWidth),h:Math.round(e.clientHeight)}}function z(e,t,i){const n=t.w>=t.h?t.w/t.h:t.h/t.w,r=Math.max(1,Math.min(i,Math.round(e))),o=Math.max(1,Math.min(i,Math.round(e*n)));return t.w>=t.h?{w:o,h:r}:{w:r,h:o}}function K(e,t){const i=z(ie,e,t),n=Math.min(ne,Math.min(e.w,e.h)),r=z(n,e,t);return{sim:i,dye:{w:Math.min(r.w,e.w,t),h:Math.min(r.h,e.h,t)}}}function Ae(e){const t=e.cloneNode(!1);return e.replaceWith(t),t}function De(){return{initialized:!1,x:0,y:0,moveCount:0,color:w(),queue:[]}}function y(e){e.initialized=!1,e.queue.length=0}function V(e){e.color=w(),e.moveCount=0}function B(e,t,i){if(!e.initialized)return e.x=t,e.y=i,e.initialized=!0,!1;const n=t-e.x,r=i-e.y;return n*n+r*r<he?!1:(e.moveCount+=1,e.moveCount>le&&(e.color=w(),e.moveCount=0),e.queue.push({x0:e.x,y0:e.y,x1:t,y1:i,color:e.color}),e.queue.length>fe&&e.queue.shift(),e.x=t,e.y=i,!0)}function Z(e){if(e.queue.length===0)return[];const t=e.queue;return e.queue=[],t}function L(e,t,i,n){const r=e.createTexture(),o=e.createFramebuffer();if(!r||!o)return r&&e.deleteTexture(r),o&&e.deleteFramebuffer(o),null;e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,t,4,4,0,i,n,null),e.bindFramebuffer(e.FRAMEBUFFER,o),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0);const s=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,null),e.deleteFramebuffer(o),e.deleteTexture(r),s?{internalFormat:t,format:i}:null}function Me(e){if(!(!!e.getExtension("EXT_color_buffer_float")||!!e.getExtension("EXT_color_buffer_half_float")))return null;const i=e.HALF_FLOAT,n=L(e,e.RGBA16F,e.RGBA,i);if(!n)return null;const r=L(e,e.RG16F,e.RG,i)??n,o=L(e,e.R16F,e.RED,i)??r,s=Number(e.getParameter(e.MAX_TEXTURE_SIZE))||4096;return{gl:e,isWebGL2:!0,formatRGBA:n,formatRG:r,formatR:o,texType:i,supportLinear:!0,maxTextureSize:s}}function Pe(e){const t=e.getExtension("OES_texture_half_float");if(!t)return null;const i=e.getExtension("EXT_color_buffer_half_float"),n=!!e.getExtension("OES_texture_half_float_linear"),r=t.HALF_FLOAT_OES,o=(i?L(e,i.RGBA16F_EXT,e.RGBA,r):null)??L(e,e.RGBA,e.RGBA,r);if(!o)return null;const s=Number(e.getParameter(e.MAX_TEXTURE_SIZE))||4096;return{gl:e,isWebGL2:!1,formatRGBA:o,formatRG:o,formatR:o,texType:r,supportLinear:n,maxTextureSize:s}}function Ue(e){e.clearColor(0,0,0,0),e.disable(3042),e.disable(e.DEPTH_TEST)}const W=["clear","display","splat","advection","divergence","curl","vorticity","pressure","gradientSubtract"];function Be(e,t,i,n){const r=e.createShader(e.FRAGMENT_SHADER),o=e.createProgram();return!r||!o?(r&&e.deleteShader(r),o&&e.deleteProgram(o),null):(e.shaderSource(r,n),e.compileShader(r),e.attachShader(o,t),e.attachShader(o,r),e.bindAttribLocation(o,0,"aPosition"),e.linkProgram(o),{key:i,fs:r,program:o})}function Oe(e,t){if(!!!e.getProgramParameter(t.program,e.LINK_STATUS)){const o=e.getShaderInfoLog(t.fs),s=e.getProgramInfoLog(t.program);return $("Smoke","program %s failed: %s %s",t.key,o,s),e.deleteShader(t.fs),e.deleteProgram(t.program),null}e.deleteShader(t.fs);const n=new Map,r=Number(e.getProgramParameter(t.program,e.ACTIVE_UNIFORMS));for(let o=0;o<r;o+=1){const s=e.getActiveUniform(t.program,o);s&&n.set(s.name,e.getUniformLocation(t.program,s.name))}return{program:t.program,uniform:o=>n.get(o)??null,bind:()=>e.useProgram(t.program)}}function g(e,t){for(const i of t)i&&e.deleteProgram(i.program)}function ke(e,t){const i=e.createShader(e.VERTEX_SHADER);if(!i)return null;e.shaderSource(i,me),e.compileShader(i);const n={clear:pe,display:t?xe:Ee,splat:ye,advection:t?Te:be,divergence:Re,curl:Le,vorticity:we,pressure:_e,gradientSubtract:Ce},r=[];for(const a of W){const c=Be(e,i,a,n[a]);c&&r.push(c)}const o=!!e.getShaderParameter(i,e.COMPILE_STATUS);o||$("Smoke","vertex shader compile failed: %s",e.getShaderInfoLog(i)),e.deleteShader(i);const s=new Map;for(const a of r){if(!o){e.deleteShader(a.fs),e.deleteProgram(a.program);continue}const c=Oe(e,a);c&&s.set(a.key,c)}return s.size!==W.length?(g(e,Array.from(s.values())),null):{clear:s.get("clear"),display:s.get("display"),splat:s.get("splat"),advection:s.get("advection"),divergence:s.get("divergence"),curl:s.get("curl"),vorticity:s.get("vorticity"),pressure:s.get("pressure"),gradientSubtract:s.get("gradientSubtract")}}function Ie(e){const t=e.createBuffer();return t?(e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.enableVertexAttribArray(0),{blit(i){e.bindFramebuffer(e.FRAMEBUFFER,i),e.drawArrays(e.TRIANGLES,0,3)},dispose(){e.deleteBuffer(t)}}):null}function A(e,t){const i=e.createTexture(),n=e.createFramebuffer();return!i||!n?(i&&e.deleteTexture(i),n&&e.deleteFramebuffer(n),null):(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t.filter),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,t.filter),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t.isWebGL2?e.texStorage2D(e.TEXTURE_2D,1,t.fmt.internalFormat,t.width,t.height):e.texImage2D(e.TEXTURE_2D,0,t.fmt.internalFormat,t.width,t.height,0,t.fmt.format,t.texType,null),e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE?(e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(n),e.deleteTexture(i),null):(e.viewport(0,0,t.width,t.height),e.clear(e.COLOR_BUFFER_BIT),{texture:i,fbo:n,width:t.width,height:t.height,attach(r){return e.activeTexture(e.TEXTURE0+r),e.bindTexture(e.TEXTURE_2D,i),r}}))}function E(e,t){t&&(e.deleteFramebuffer(t.fbo),e.deleteTexture(t.texture))}function P(e,t){const i=A(e,t);if(!i)return null;const n=A(e,t);if(!n)return E(e,i),null;const r={read:i,write:n,swap(){const o=r.read;r.read=r.write,r.write=o}};return r}function T(e,t){t&&(E(e,t.read),E(e,t.write))}function Q(e,t){t&&(T(e,t.density),T(e,t.velocity),E(e,t.divergence),E(e,t.curl),T(e,t.pressure))}function J(e,t,i){const{gl:n,isWebGL2:r,formatRGBA:o,formatRG:s,formatR:a,texType:c,supportLinear:u}=e,d=u?n.LINEAR:n.NEAREST,l={width:i.w,height:i.h,fmt:o,texType:c,filter:d,isWebGL2:r},x={width:t.w,height:t.h,fmt:s,texType:c,filter:d,isWebGL2:r},m={width:t.w,height:t.h,fmt:a,texType:c,filter:n.NEAREST,isWebGL2:r},v=P(n,l),f=v?P(n,x):null,_=f?A(n,m):null,C=_?A(n,m):null,D=C?P(n,m):null;return!v||!f||!_||!C||!D?(T(n,v),T(n,f),E(n,_),E(n,C),T(n,D),null):{simW:t.w,simH:t.h,dyeW:i.w,dyeH:i.h,density:v,velocity:f,divergence:_,curl:C,pressure:D}}function X(e,t,i){const{gl:n}=e.info;n.viewport(0,0,i.read.width,i.read.height),e.programs.clear.bind(),n.uniform1i(e.programs.clear.uniform("uTexture"),t.read.attach(0)),n.uniform1f(e.programs.clear.uniform("value"),1),e.blitter.blit(i.read.fbo)}function Ge(e,t,i){const{gl:n}=e.info,r=e.programs.splat,o=Math.max(1,e.viewW),s=Math.max(1,e.viewH),a=b((i.x1-i.x0)/o*t.simW*I,-S,S),c=b(-((i.y1-i.y0)/s)*t.simH*I,-S,S);r.bind(),n.uniform1f(r.uniform("aspectRatio"),o/s),n.uniform2f(r.uniform("pointA"),i.x0/o,1-i.y0/s),n.uniform2f(r.uniform("pointB"),i.x1/o,1-i.y1/s),n.uniform1f(r.uniform("radius"),ue),n.viewport(0,0,t.simW,t.simH),n.uniform1i(r.uniform("uTarget"),t.velocity.read.attach(0)),n.uniform3f(r.uniform("color"),a,c,0),e.blitter.blit(t.velocity.write.fbo),t.velocity.swap(),n.viewport(0,0,t.dyeW,t.dyeH),n.uniform1i(r.uniform("uTarget"),t.density.read.attach(0)),n.uniform3f(r.uniform("color"),M*i.color[0],M*i.color[1],M*i.color[2]),e.blitter.blit(t.density.write.fbo),t.density.swap()}function ze(e,t,i){const{gl:n}=e.info,r=1/t.simW,o=1/t.simH,{curl:s,vorticity:a}=e.programs;n.viewport(0,0,t.simW,t.simH),s.bind(),n.uniform2f(s.uniform("texelSize"),r,o),n.uniform1i(s.uniform("uVelocity"),t.velocity.read.attach(0)),e.blitter.blit(t.curl.fbo),a.bind(),n.uniform2f(a.uniform("texelSize"),r,o),n.uniform1i(a.uniform("uVelocity"),t.velocity.read.attach(0)),n.uniform1i(a.uniform("uCurl"),t.curl.attach(1)),n.uniform1f(a.uniform("curl"),ce),n.uniform1f(a.uniform("dt"),i),e.blitter.blit(t.velocity.write.fbo),t.velocity.swap()}function Ve(e,t){const{gl:i}=e.info,n=1/t.simW,r=1/t.simH,{divergence:o,clear:s,pressure:a,gradientSubtract:c}=e.programs;i.viewport(0,0,t.simW,t.simH),o.bind(),i.uniform2f(o.uniform("texelSize"),n,r),i.uniform1i(o.uniform("uVelocity"),t.velocity.read.attach(0)),e.blitter.blit(t.divergence.fbo),s.bind(),i.uniform1i(s.uniform("uTexture"),t.pressure.read.attach(0)),i.uniform1f(s.uniform("value"),se),e.blitter.blit(t.pressure.write.fbo),t.pressure.swap(),a.bind(),i.uniform2f(a.uniform("texelSize"),n,r),i.uniform1i(a.uniform("uDivergence"),t.divergence.attach(0));for(let u=0;u<ae;u+=1)i.uniform1i(a.uniform("uPressure"),t.pressure.read.attach(1)),e.blitter.blit(t.pressure.write.fbo),t.pressure.swap();c.bind(),i.uniform2f(c.uniform("texelSize"),n,r),i.uniform1i(c.uniform("uPressure"),t.pressure.read.attach(0)),i.uniform1i(c.uniform("uVelocity"),t.velocity.read.attach(1)),e.blitter.blit(t.velocity.write.fbo),t.velocity.swap()}function We(e,t,i){const{gl:n,supportLinear:r}=e.info,o=e.programs.advection,s=i*60,a=Math.pow(oe,s),c=Math.pow(re,s),u=1/t.simW,d=1/t.simH;o.bind(),n.uniform2f(o.uniform("texelSize"),u,d),r||n.uniform2f(o.uniform("dyeTexelSize"),u,d),n.uniform1f(o.uniform("dt"),i),n.viewport(0,0,t.simW,t.simH);const l=t.velocity.read.attach(0);n.uniform1i(o.uniform("uVelocity"),l),n.uniform1i(o.uniform("uSource"),l),n.uniform1f(o.uniform("dissipation"),a),e.blitter.blit(t.velocity.write.fbo),t.velocity.swap(),n.viewport(0,0,t.dyeW,t.dyeH),r||n.uniform2f(o.uniform("dyeTexelSize"),1/t.dyeW,1/t.dyeH),n.uniform1i(o.uniform("uVelocity"),t.velocity.read.attach(0)),n.uniform1i(o.uniform("uSource"),t.density.read.attach(1)),n.uniform1f(o.uniform("dissipation"),c),e.blitter.blit(t.density.write.fbo),t.density.swap()}function Xe(e,t,i){const{gl:n,supportLinear:r}=e.info,o=e.programs.display;n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),o.bind(),r||n.uniform2f(o.uniform("texelSize"),1/t.dyeW,1/t.dyeH),n.uniform1f(o.uniform("uLightMode"),i?1:0),n.uniform1i(o.uniform("uTexture"),t.density.read.attach(0)),e.blitter.blit(null)}function p(e,t){e.viewport(0,0,t.width,t.height),e.bindFramebuffer(e.FRAMEBUFFER,t.fbo),e.clear(e.COLOR_BUFFER_BIT)}function ee(e,t){p(e,t.density.read),p(e,t.density.write),p(e,t.velocity.read),p(e,t.velocity.write),p(e,t.divergence),p(e,t.curl),p(e,t.pressure.read),p(e,t.pressure.write),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.bindFramebuffer(e.FRAMEBUFFER,null),e.clear(e.COLOR_BUFFER_BIT)}function He(e){const{gl:t,maxTextureSize:i}=e.info;if(t.isContextLost())return;const n=F(e.canvas);if(n.w<=0||n.h<=0)return;const r=Math.min(i,n.w),o=Math.min(i,n.h);e.viewW=n.w,e.viewH=n.h;const{sim:s,dye:a}=K(n,i);if(e.fbos!==null&&e.fbos.simW===s.w&&e.fbos.simH===s.h&&e.fbos.dyeW===a.w&&e.fbos.dyeH===a.h){e.canvas.width!==r&&(e.canvas.width=r),e.canvas.height!==o&&(e.canvas.height=o);return}const u=J(e.info,s,a);u&&(e.canvas.width=r,e.canvas.height=o,e.fbos&&(X(e,e.fbos.density,u.density),X(e,e.fbos.velocity,u.velocity),Q(t,e.fbos)),e.fbos=u)}function Ne(e,t,i,n){const{gl:r}=e.info,o=e.fbos;if(r.isContextLost()||!o)return!1;const s=Z(i);if(e.idleSeconds=s.length>0?0:e.idleSeconds+t,e.idleSeconds>=U)return ee(r,o),!1;for(const a of s)Ge(e,o,a);return ze(e,o,t),Ve(e,o),We(e,o,t),Xe(e,o,n.isLight),!0}function qe(e,t){const{gl:i}=e.info;i.isContextLost()||(Q(i,e.fbos),e.blitter.dispose(),g(i,Object.values(e.programs)),t&&i.getExtension("WEBGL_lose_context")?.loseContext()),e.fbos=null}function $e(e,t){const{gl:i,supportLinear:n,maxTextureSize:r}=t,o=F(e);if(o.w<=0||o.h<=0)return null;e.width=Math.min(r,o.w),e.height=Math.min(r,o.h),Ue(i);const s=ke(i,n);if(!s)return null;const a=Ie(i);if(!a)return g(i,Object.values(s)),null;const{sim:c,dye:u}=K(o,r),d=J(t,c,u);if(!d)return a.dispose(),g(i,Object.values(s)),null;const l={canvas:e,info:t,programs:s,blitter:a,fbos:d,viewW:o.w,viewH:o.h,idleSeconds:U};return te("Smoke","WebGL%d fluid active (%dx%d sim, %dx%d dye, linear=%s)",t.isWebGL2?2:1,c.w,c.h,u.w,u.h,n),{resize:()=>He(l),step:(x,m,v)=>Ne(l,x,m,v),clear(){i.isContextLost()||!l.fbos||(l.idleSeconds=U,ee(i,l.fbos))},dispose:x=>qe(l,x)}}function H(e,t){const i={alpha:!0,depth:!1,stencil:!1,antialias:!1,powerPreference:"low-power"},n=t==="webgl2"?e.getContext("webgl2",i):e.getContext("webgl",i)??e.getContext("experimental-webgl",i);if(!n)return{canvas:e,backend:null};const r=t==="webgl2"?Me(n):Pe(n);if(r){const o=$e(e,r);if(o)return{canvas:e,backend:o}}return n.isContextLost()||n.getExtension("WEBGL_lose_context")?.loseContext(),{canvas:Ae(e),backend:null}}function Ye(e,t){const i=t?110:212,n=Math.min(255,Math.round(e[0]*i)),r=Math.min(255,Math.round(e[1]*i)),o=Math.min(255,Math.round(e[2]*i));return`${t?"L":"D"}:${n},${r},${o}`}function N(e){const t=document.createElement("canvas");t.width=R,t.height=R;const i=t.getContext("2d");if(i){const n=R/2,r=i.createRadialGradient(n,n,0,n,n,n);r.addColorStop(0,`rgba(${e},1)`),r.addColorStop(.45,`rgba(${e},0.42)`),r.addColorStop(1,`rgba(${e},0)`),i.fillStyle=r,i.fillRect(0,0,R,R)}return t}function je(e,t,i,n){if(t.length===0)return!1;const r=i*60,o=Math.pow(.94,r),s=Math.pow(.955,r);e.globalCompositeOperation=n?"source-over":"lighter";for(let a=t.length-1;a>=0;a-=1){const c=t[a];if(c.x+=c.vx*i,c.y+=c.vy*i,c.vx*=o,c.vy*=o,c.r+=54*i,c.alpha*=s,c.alpha<.008){t.splice(a,1);continue}e.globalAlpha=n?c.alpha*.65:c.alpha,e.drawImage(c.sprite,c.x-c.r,c.y-c.r,c.r*2,c.r*2)}return e.globalAlpha=1,e.globalCompositeOperation="source-over",t.length>0}function Ke(e){const t=F(e);if(t.w<=0||t.h<=0)return null;const i=e.getContext("2d");if(!i)return null;const n=[];let r="",o=N("180,220,255"),s=t.w,a=t.h;e.width=Math.min(4096,s),e.height=Math.min(4096,a);const c=(u,d)=>{const l=Ye(u,d);return l!==r&&(r=l,o=N(l.slice(2))),o};return{resize(){const u=F(e);if(u.w<=0||u.h<=0)return;s=u.w,a=u.h;const d=Math.min(4096,s),l=Math.min(4096,a);e.width!==d&&(e.width=d),e.height!==l&&(e.height=l)},step(u,d,l){const x=Z(d),m=e.width/Math.max(1,s),v=e.height/Math.max(1,a);for(const f of x)n.length>=ve&&n.shift(),n.push({x:f.x1*m,y:f.y1*v,vx:b((f.x1-f.x0)*18*m,-900,900),vy:b((f.y1-f.y0)*18*v,-900,900),r:44,alpha:.34,sprite:c(f.color,l.isLight)});return i.clearRect(0,0,e.width,e.height),je(i,n,u,l.isLight)},clear(){n.length=0,i.clearRect(0,0,e.width,e.height)},dispose(){n.length=0,i.clearRect(0,0,e.width,e.height)}}}function Ze(e){const t=H(e,"webgl2");if(t.backend)return{canvas:t.canvas,backend:t.backend};const i=H(t.canvas,"webgl");if(i.backend)return{canvas:i.canvas,backend:i.backend};const n=Ke(i.canvas);return n?{canvas:i.canvas,backend:n}:null}function q(e,t){if(!t||t.length===0)return;if(t.length<3){for(const r of t)B(e,r.x,r.y);return}const i=Fe(),n=t.length-1;for(let r=0;r<t.length;r+=1){if(r>0){const o=n>1?(r-1)/(n-1):0;e.moveCount=0,e.color=ge(i,o)}B(e,t[r].x,t[r].y)}}class Qe{constructor(t,i){this.disposed=!1,this.contextLost=!1,this.running=!1,this.raf=0,this.lastTime=0,this.resizeTimer=0,this.backend=null,this.tick=r=>{if(!this.running||!this.canRun()||!this.backend){this.stopLoop();return}const o=this.lastTime>0?b((r-this.lastTime)/1e3,.001,k):k;if(this.lastTime=r,!this.backend.step(o,this.pointer,this.style)){this.stopLoop(),this.setCanvasVisible(!1);return}this.raf=requestAnimationFrame(this.tick)},this.onPointerMove=r=>{if(r.pointerType==="touch"||!this.canRun())return;const o=r.getCoalescedEvents?.()??null,s=o&&o.length>0?o:[r];let a=!1;for(const c of s)B(this.pointer,c.clientX,c.clientY)&&(a=!0);a&&this.wakeLoop()},this.onPointerReset=()=>{y(this.pointer)},this.onResize=()=>{window.clearTimeout(this.resizeTimer),this.resizeTimer=window.setTimeout(()=>{this.resizeTimer=0,this.isEnabled()&&!this.contextLost&&this.backend?.resize()},de)},this.onVisibilityChange=()=>{document.hidden&&this.suspendAndClear(!0)},this.onPageHide=()=>{this.suspendAndClear(!0)},this.onContextLost=r=>{r.preventDefault(),this.contextLost=!0,this.stopLoop(),y(this.pointer),this.setCanvasVisible(!1)},this.onContextRestored=()=>{this.contextLost=!1,this.isEnabled()&&(this.backend?.dispose(!1),this.backend=null,this.mountFreshBackend()&&this.canRun()&&this.pointer.queue.length>0&&this.wakeLoop())},this.onMediaChange=()=>{if(!this.disposed){if(!this.isEnabled()){this.suspendAndClear(!0),this.canvas.hidden=!0;return}this.canvas.hidden=!1,this.backend?this.contextLost||this.backend.resize():this.mountFreshBackend()}},this.onUxChange=r=>{const o=r.detail??O(),s=o.isLight!==this.style.isLight;this.style={isLight:o.isLight},s&&V(this.pointer)},this.onPreviewRequest=()=>{this.isEnabled()&&(this.backend||this.mountFreshBackend(),this.injectPreviewSwirl())},this.onBodyClassMutation=()=>{const r=document.body.classList.contains("overlay-open"),o=document.body.classList.contains("smoke-disabled");o!==this.userDisabled&&(this.userDisabled=o,this.onMediaChange()),r!==this.overlayOpen&&(this.overlayOpen=r,this.overlayOpen?this.suspendAndClear(!0):y(this.pointer))},this.canvas=t,this.mqls={fine:window.matchMedia("(hover: hover) and (pointer: fine)"),reduced:window.matchMedia("(prefers-reduced-motion: reduce)"),forced:window.matchMedia("(forced-colors: active)"),contrast:window.matchMedia("(prefers-contrast: more)")};const n=O();this.style={isLight:n.isLight},this.pointer=De(),this.overlayOpen=document.body.classList.contains("overlay-open"),this.userDisabled=document.body.classList.contains("smoke-disabled"),this.bodyObserver=new MutationObserver(this.onBodyClassMutation),this.bodyObserver.observe(document.body,{attributes:!0,attributeFilter:["class"]}),this.initBackend(i),this.bindEvents()}isEnabled(){return!this.disposed&&!this.userDisabled&&this.mqls.fine.matches&&!this.mqls.reduced.matches&&!this.mqls.forced.matches&&!this.mqls.contrast.matches}canRun(){return this.isEnabled()&&!this.overlayOpen&&!this.contextLost&&!document.hidden&&this.backend!==null}setCanvasVisible(t){this.canvas.style.visibility=t?"visible":"hidden"}bindCanvasContextListeners(){this.canvas.addEventListener("webglcontextlost",this.onContextLost),this.canvas.addEventListener("webglcontextrestored",this.onContextRestored),this.canvas.addEventListener("contextlost",this.onContextLost),this.canvas.addEventListener("contextrestored",this.onContextRestored)}unbindCanvasContextListeners(){this.canvas.removeEventListener("webglcontextlost",this.onContextLost),this.canvas.removeEventListener("webglcontextrestored",this.onContextRestored),this.canvas.removeEventListener("contextlost",this.onContextLost),this.canvas.removeEventListener("contextrestored",this.onContextRestored)}mountFreshBackend(){this.canvas.hidden=!1,this.setCanvasVisible(!1);const t=this.canvas,i=Ze(t);return i?(i.canvas!==t&&(this.unbindCanvasContextListeners(),this.canvas=i.canvas,this.canvas.hidden=!1,this.setCanvasVisible(!1),this.bindCanvasContextListeners()),this.backend=i.backend,!0):(this.backend=null,this.canvas.hidden=!0,!1)}initBackend(t){if(!this.isEnabled()){this.canvas.hidden=!0,this.setCanvasVisible(!1);return}this.mountFreshBackend()&&this.canRun()&&(q(this.pointer,t),this.pointer.queue.length>0&&this.wakeLoop())}stopLoop(){this.running=!1,this.lastTime=0,cancelAnimationFrame(this.raf)}suspendAndClear(t){this.stopLoop(),t&&y(this.pointer),this.backend?.clear(),this.setCanvasVisible(!1)}wakeLoop(){this.running||!this.canRun()||(this.running=!0,this.lastTime=0,this.setCanvasVisible(!0),this.raf=requestAnimationFrame(this.tick))}injectPreviewSwirl(){if(!this.canRun())return;const t=Math.max(320,window.innerWidth),i=Math.max(240,window.innerHeight);y(this.pointer),V(this.pointer);const n=8,r=[];for(let o=0;o<=n;o+=1){const s=o/n;r.push({x:t*(.2+.56*s),y:i*(.34+.14*Math.sin(s*Math.PI*1.5))})}q(this.pointer,r),this.pointer.initialized=!1,this.pointer.queue.length>0&&this.wakeLoop()}bindEvents(){this.bindCanvasContextListeners(),this.mqls.fine.addEventListener("change",this.onMediaChange),this.mqls.reduced.addEventListener("change",this.onMediaChange),this.mqls.forced.addEventListener("change",this.onMediaChange),this.mqls.contrast.addEventListener("change",this.onMediaChange),window.addEventListener("resize",this.onResize,{passive:!0}),window.addEventListener("blur",this.onPointerReset),window.addEventListener("pagehide",this.onPageHide),window.addEventListener("abras:ux-change",this.onUxChange),window.addEventListener("abras:smoke-preview",this.onPreviewRequest),document.documentElement.addEventListener("pointerleave",this.onPointerReset),document.addEventListener("pointermove",this.onPointerMove,{passive:!0}),document.addEventListener("visibilitychange",this.onVisibilityChange)}dispose(){this.disposed=!0,this.stopLoop(),y(this.pointer),this.resizeTimer&&(window.clearTimeout(this.resizeTimer),this.resizeTimer=0),this.bodyObserver.disconnect(),this.unbindCanvasContextListeners(),this.mqls.fine.removeEventListener("change",this.onMediaChange),this.mqls.reduced.removeEventListener("change",this.onMediaChange),this.mqls.forced.removeEventListener("change",this.onMediaChange),this.mqls.contrast.removeEventListener("change",this.onMediaChange),window.removeEventListener("resize",this.onResize),window.removeEventListener("blur",this.onPointerReset),window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("abras:ux-change",this.onUxChange),window.removeEventListener("abras:smoke-preview",this.onPreviewRequest),document.documentElement.removeEventListener("pointerleave",this.onPointerReset),document.removeEventListener("pointermove",this.onPointerMove),document.removeEventListener("visibilitychange",this.onVisibilityChange),this.backend?.dispose(!0),this.backend=null}}function et(e,t){const i=new Qe(e,t);return()=>i.dispose()}export{et as startSmokeEngine};
