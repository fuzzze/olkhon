import{r as e}from"./three.module-DuQwXmzc.js";import{A as t,Fr as n,L as r,La as i,Lt as a,Rn as o,U as s,Wr as c,ar as l,ba as u,ct as d,fr as f,ft as p,in as m,ir as h,j as g,jt as _,lr as v,no as y,pa as b,qa as x,qt as S,ro as C,sn as w,ta as T,ya as E}from"./three.core-BF58tRDi.js";import{A as ee,l as te,nt as ne,ot as re,rt as ie}from"./Terrain-Bt-Ri41R.js";import{r as D}from"./noise-EblY29bR.js";import{a as ae,n as oe,r as se,t as ce}from"./TextGeometry-CD-xLTqh.js";import{t as O}from"./rapier-BR_-CEU_.js";import{t as le}from"./containers-D6LZxYmV.js";var k={uNyT:{value:0},uNyPx:{value:.001},uNyEvery:{value:8},uNyLdr:{value:0},uNyMap:{value:null},uNySize:{value:new y(1,1)}};Object.assign(ie,k);var A=`
  uniform float uNyLdr;
  vec3 nyLdr(vec3 c) { return c / mix(1.0, max(1.0, max(c.r, max(c.g, c.b))), uNyLdr); }`,j=`
  float nyTree(vec3 ip) {
    uint h = uint(int(floor(ip.x * 4.0))) * 374761393u + uint(int(floor(ip.z * 4.0))) * 668265263u;
    h = (h ^ (h >> 13u)) * 1274126177u;
    h ^= h >> 16u;
    return float(h & 65535u) / 65535.0;
  }
  uniform sampler2D uNyMap; uniform vec2 uNySize; uniform float uNyEvery;
  bool nyDressed(vec3 ip, float k) {
    return fract(k * 257.0) * uNyEvery < 1.0 && textureLod(uNyMap, ip.xz / uNySize + 0.5, 0.0).a > 0.5;
  }`;function M(e,t){let n=Math.imul(Math.floor(e*4),374761393)+Math.imul(Math.floor(t*4),668265263)>>>0;return n=Math.imul(n^n>>>13,1274126177)>>>0,n^=n>>>16,(n&65535)/65535}var ue=(e,t)=>t&&e*257%1*k.uNyEvery.value<1,N=[[.62,.4,.42],[.62,.4,.42],[.62,.4,.42],[1,.56,.2],[.2,.5,1],[1,.26,.08]],de=e=>N[Math.min(5,Math.floor(e*6))],P=`
  uniform float uNyT;
  ${A}
  float nyH(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  vec3 nyLamp(float i, float k) {
    float m = floor(k * 6.0), h = nyH(vec2(i, k * 97.0));
    if (m < 2.5) {
      float c = floor(mod(i, 5.0));
      return c < 1.0 ? vec3(1.0, 0.05, 0.04) : c < 2.0 ? vec3(1.0, 0.5, 0.05) : c < 3.0 ? vec3(0.06, 0.95, 0.16) : c < 4.0 ? vec3(0.08, 0.28, 1.0) : vec3(1.0, 0.08, 0.62);
    }
    if (m < 3.5) return vec3(1.0, 0.62 + 0.1 * h, 0.26);
    if (m < 4.5) return h < 0.6 ? vec3(0.1, 0.4, 1.0) : vec3(0.65, 0.88, 1.0);
    return h < 0.55 ? vec3(1.0, 0.06, 0.03) : vec3(1.0, 0.56, 0.1);
  }
  float nyBlink(float i, float k) {
    float m = floor(fract(k * 37.3) * 4.0), t = uNyT + k * 50.0;
    if (m < 1.0) return 0.18 + 0.82 * smoothstep(0.1, 0.8, 0.5 + 0.5 * sin(i * 0.9 - t * 4.2));
    if (m < 2.0) return 0.14 + 0.86 * smoothstep(-0.25, 0.25, sin(t * 3.4 + 3.1416 * mod(i, 2.0)));
    if (m < 3.0) { float h = nyH(vec2(i, 7.0 + k * 31.0)); return 0.25 + 0.75 * smoothstep(-0.2, 0.5, sin(t * (1.6 + 3.4 * h) + h * 40.0)); }
    return 0.3 + 0.7 * (0.5 + 0.5 * sin(t * 1.5 + floor(i / 6.0) * 0.8));
  }`,fe=`
  varying vec3 vNyG;
  #ifdef NY_FAR
    varying vec3 vNy;
  #endif
  ${j}
  const vec3 NY_MEAN[6] = vec3[6](${N.map(e=>`vec3(${e.map(e=>e.toFixed(2)).join(`, `)})`).join(`, `)});
`,F=(e,t)=>`
  #ifdef USE_INSTANCING
  {
    float nk = nyTree(instanceMatrix[3].xyz);
    bool on = nyDressed(instanceMatrix[3].xyz, nk);
    vNyG = on ? NY_MEAN[int(min(5.0, floor(nk * 6.0)))] : vec3(0.0);
    #ifdef NY_FAR
      vNy = on ? vec3(${e}, ${t}, nk) : vec3(0.0, -100.0, 0.0);
    #endif
  }
  #else
    vNyG = vec3(0.0);
    #ifdef NY_FAR
      vNy = vec3(0.0, -100.0, 0.0);
    #endif
  #endif
`,pe=`
  varying vec3 vNyG;
  #ifdef NY_FAR
    varying vec3 vNy;
    ${P}
    vec3 nyFar(vec3 q) {
      if (q.y < -50.0) return vec3(0.0);
      float px = length(vec2(dFdx(q.y), dFdy(q.y)));
      float s1 = q.z * 40.0, tilt = 0.55 * sin(q.z * 91.0), wave = 0.42 * sin(q.x * 1.7 + s1) + 0.26 * sin(q.x * 3.9 + q.y * 0.8 + s1 * 2.3) + 0.3 * sin(q.y * 1.3 + s1);
      float v = (q.y + q.x * tilt + wave) / 1.3, row = floor(v), c = q.x / 0.7 + nyH(vec2(row, q.z * 61.0)) * 3.0, col = floor(c), i = col + row * 7.0;
      vec2 j = vec2(nyH(vec2(i, q.z * 83.0)), nyH(vec2(i, 9.0 + q.z * 83.0))) - 0.5;
      vec2 d = vec2((fract(c) - 0.5 - j.x * 0.55) * 0.7, (fract(v) - 0.5 - j.y * 0.45) * 1.3);
      float r = max(0.1, px * 0.75), a = exp(-dot(d, d) / (r * r)) * min(1.0, 0.16 / r) * step(0.2, fract(j.x * 7.0 + j.y * 13.0));
      a = mix(a, 0.10, smoothstep(0.3, 0.6, px));
      return nyLdr(nyLamp(i, q.z) * nyBlink(i, q.z) * a * 3.2);
    }
  #endif
`,me=`
  float nyS = 0.0;
  {
    float px = length(vec2(dFdx(vNy.y), dFdy(vNy.y)));
    nyS = vNy.y < -50.0 ? 0.0 : smoothstep(1.0, 0.7, length(vec2(vNy.x, vNy.y - FLORA_H + 0.15)) / max(0.55, px * 1.1));
    diffuseColor.a = max(diffuseColor.a, step(0.3, nyS));
  }
  #include <alphatest_fragment>`,he=e=>parseFloat(e.defines?.FLORA_H??0),I=e=>e.userData?.winterGround&&e.isMeshLambertMaterial&&e.onBeforeCompile?`ground`:!e.isMeshLambertMaterial||!(he(e)>3)?null:e.defines.IMP_N===void 0?e.defines.FLORA_LEAF===void 0?`low`:`leaf`:e.defines.FLORA_BEND!==void 0||e.defines.IMP_BEND!==void 0?`imp-star`:`imp`;function ge(e,t){let n=I(e);if(!n||!t.fragmentShader.includes(`#include <opaque_fragment>`)||t.fragmentShader.includes(`vNyG`)||t.fragmentShader.includes(`uNyMap`))return;if(n===`ground`){if(!t.fragmentShader.includes(`winterSurface(`))return;t.fragmentShader=`uniform sampler2D uNyMap; uniform vec2 uNySize;
`+t.fragmentShader.replace(`#include <opaque_fragment>`,`{
      vec2 nq = vWorldPosCS.xz / uNySize + 0.5;
      if (all(lessThan(abs(nq - 0.5), vec2(0.5)))) { vec3 ng = textureLod(uNyMap, nq, 0.0).rgb; outgoingLight += ng * ng * mix(vec3(0.25), vec3(0.62), wg.snow); }
    }
    #include <opaque_fragment>`);return}let r=n!==`leaf`,i=r?`#define NY_FAR
`:``;t.vertexShader=i+t.vertexShader.replace(`#include <common>`,`#include <common>
`+fe).replace(`#include <fog_vertex>`,`#include <fog_vertex>
`+(n.startsWith(`imp`)?F(`position.x * uImpR`,`transformed.y`):F(`position.x + position.z * 0.7`,`position.y`))),t.fragmentShader=i+t.fragmentShader.replace(`#include <common>`,`#include <common>
`+pe).replace(`#include <opaque_fragment>`,`outgoingLight += diffuseColor.rgb * vNyG * 0.2;
    ${r?`outgoingLight += nyFar(vNy);`:``}
    ${n===`imp-star`?`outgoingLight = mix(outgoingLight, nyLdr(vNy.z < 0.5 ? vec3(2.4, 0.22, 0.12) : vec3(2.2, 1.25, 0.3)), nyS);`:``}
    #include <opaque_fragment>`),n===`imp-star`&&(t.fragmentShader=t.fragmentShader.replace(`#include <alphatest_fragment>`,me))}function _e(){let{patch:e,tag:t,uniforms:n}=ne;re({patch:(t,n)=>(e?.(t,n),ge(t,n)),tag:e=>{let n=I(e);return(t?.(e)??``)+(n?`|ny-`+n:``)},uniforms:n})}var ve=1.15,L=11,R=.2,ye=/^flora-(pine\d|pines|spruce\d|fir\d|birch|dead\d)$/,be=`
#include <common>
#include <fog_pars_vertex>
attribute vec4 aA;
attribute float aS;
varying vec4 vA;
varying float vTree;
varying float vPx;
varying float vS;
uniform float uNyPx;
${j}
void main() {
  vTree = nyTree(instanceMatrix[3].xyz);
  if (!nyDressed(instanceMatrix[3].xyz, vTree)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  #include <begin_vertex>
  if (aA.x < 0.5) {
    float an = atan(position.z, position.x), k = vTree * 50.0;
    transformed.y += 0.34 * sin(an + k) + 0.16 * sin(an * 2.0 + position.y * 1.1 + k * 2.3) + 0.2 * sin(position.y * 1.7 + k * 3.1);
  }
  #include <project_vertex>
  vA = aA;
  float sc = length(instanceMatrix[1].xyz);
  vS = aS * sc;
  #ifdef FLORA_NEAR
    if (vFloraFade <= 0.0) sc = 0.0;
  #endif
  if (aA.x > 0.5) mvPosition.xy += aA.zw * aS * sc;
  float d = max(-mvPosition.z, 0.1);
  vPx = d * uNyPx;
  mvPosition.xyz *= 1.0 - min(0.35 / d, 0.3);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,z=`
#include <common>
#include <fog_pars_fragment>
varying vec4 vA;
varying float vTree;
varying float vPx;
varying float vS;
${P}
`,xe=z+`
void main() {
  #include <clipping_planes_fragment>
  vec3 col = vec3(0.0); float al = 0.0;
  if (vA.x < 0.5) {
    float q = (vA.y + 0.5 * sin(vA.y * 0.9 + vTree * 60.0) + 0.21 * sin(vA.y * 2.3 + vTree * 90.0)) / 0.42, i = floor(q), h0 = nyH(vec2(i, 3.0 + vTree * 19.0)), v = vA.z * ${R.toFixed(2)};
    float f = (fract(q) - 0.5 - (h0 - 0.5) * 0.5) * 0.42;
    float wire = 0.03 + 0.04 * sin(vA.y * 3.1 + vTree * 30.0) + 0.02 * sin(vA.y * 8.7), c = wire + (nyH(vec2(i, 11.0 + vTree * 7.0)) - 0.62) * 0.15;
    vec2 a = vec2(dFdx(vA.y), dFdy(vA.y)), b = vec2(dFdx(v), dFdy(v)), o = vec2(f, v - c);
    float det = a.x * b.y - a.y * b.x;
    vec2 e = vec2(b.y * o.x - a.y * o.y, a.x * o.y - b.x * o.x) / (abs(det) < 1e-9 ? 1e-9 : det) * vPx;
    float d2 = dot(e, e), r = max(0.042, vPx * 0.7);
    float edge = smoothstep(1.0, 0.6, abs(vA.z));
    vec3 lamp = nyLamp(i, vTree) * nyBlink(i, vTree);
    float core = exp(-d2 / (r * r)) * min(1.0, 0.06 / r + 0.25);
    col = lamp * (core * 4.0 + exp(-d2 / 0.011) * 0.5 * edge) + vec3(core * core) * dot(lamp, vec3(0.5));
    al = smoothstep(0.008 + vPx, 0.004, abs(v - wire)) * min(1.0, 0.01 / vPx) * 0.8;
    col *= 1.0 - al * (1.0 - core);
  } else {
    float r = length(vA.zw), s = max(exp(-abs(vA.z) * 22.0) * exp(-abs(vA.w) * 3.5), exp(-abs(vA.w) * 22.0) * exp(-abs(vA.z) * 3.5));
    vec3 c = vTree < 0.5 ? vec3(1.0, 0.12, 0.06) : vec3(1.0, 0.62, 0.15);
    col = c * (exp(-r * r * 7.0) * 0.55 + s * 0.9) * (0.8 + 0.2 * sin(uNyT * 2.0 + vTree * 40.0)) * smoothstep(1.0, 0.7, r);
  }
  gl_FragColor = vec4(nyLdr(col), al);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,Se=z+`
uniform vec3 uAmb, uSkyC;
const vec3 PAL[7] = vec3[7](vec3(0.75, 0.02, 0.03), vec3(0.85, 0.42, 0.05), vec3(0.03, 0.38, 0.12), vec3(0.03, 0.12, 0.62), vec3(0.55, 0.04, 0.42), vec3(0.62, 0.68, 0.75), vec3(0.02, 0.45, 0.5));
void main() {
  #include <clipping_planes_fragment>
  vec2 p = vA.zw; vec3 col;
  if (vA.x < 1.5) {
    float r2 = dot(p, p), h = nyH(vec2(vA.y, vTree * 71.0));
    bool cap = p.y > 0.84 && abs(p.x) < 0.2;
    if (r2 > 1.0 && !cap) discard;
    vec3 n = normalize(vec3(p, sqrt(max(0.0, 1.0 - r2)))), base = PAL[int(h * 6.99)];
    if (fract(h * 13.7) > 0.55) base = mix(base, vec3(0.85, 0.8, 0.7), smoothstep(0.06, 0.02, abs(abs(p.y + 0.12 * p.x * p.x) - 0.28)) * step(vPx, vS * 0.3));
    if (cap) base = vec3(0.8, 0.55, 0.15);
    float fr = pow(1.0 - n.z, 2.5), i = vA.y * 3.0;
    col = base * (uAmb * (0.7 + 0.5 * n.y) + 0.16) + uSkyC * fr * 0.6;
    col += vec3(0.9, 0.95, 1.0) * pow(max(dot(n, normalize(vec3(-0.45, 0.6, 0.66))), 0.0), 40.0) * 0.7;
    col += nyLamp(i, vTree) * nyBlink(i, vTree) * pow(max(dot(n, normalize(vec3(0.6, 0.1, 0.75))), 0.0), 26.0) * 1.6;
    col += nyLamp(i + 1.0, vTree) * nyBlink(i + 1.0, vTree) * pow(max(dot(n, normalize(vec3(-0.3, -0.65, 0.7))), 0.0), 22.0) * 1.2;
  } else {
    float a = atan(p.x, p.y), s = 6.28318 / 5.0, k = floor(a / s + 0.5), b = a - k * s, r = length(p);
    vec2 q = vec2(abs(sin(b)), cos(b)) * r;
    vec2 e = vec2(0.2245, 0.309) - vec2(0.0, 1.0);
    float side = e.x * (q.y - 1.0) - e.y * q.x;
    if (side > 0.0) discard;
    float facet = sin(b) > 0.0 ? 1.0 : 0.55;
    vec3 c = vTree < 0.5 ? vec3(1.0, 0.07, 0.04) : vec3(1.0, 0.56, 0.1);
    col = c * facet * (1.7 + 0.4 * sin(uNyT * 2.0 + vTree * 40.0)) + vec3(0.5, 0.35, 0.15) * exp(-r * r * 18.0) + 0.5 * c * smoothstep(-0.05, 0.0, side);
  }
  gl_FragColor = vec4(nyLdr(col), 1.0);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function Ce(e){let t=e.attributes.position,n=e.attributes.aFlutter,r=e.index?.array,i=r?r.length:t.count,a=[],o=[],s=0;for(let e=0;e<t.count;e++)s=Math.max(s,t.getY(e));for(let e=0;e<i;e+=3){let i=new C,s=0;for(let a=0;a<3;a++){let o=r?r[e+a]:e+a;i.x+=t.getX(o)/3,i.y+=t.getY(o)/3,i.z+=t.getZ(o)/3,(!n||n.getX(o)>-.5)&&s++}(s===3?a:o).push(i)}let c=a.length<12,l=Math.max(4,Math.ceil(s/.6)),u=(c?o:a).map(e=>e.y).sort((e,t)=>e-t),d=c?.8:Math.max(.7,u[Math.floor(u.length*.02)]),f=c?s*.85:u[Math.floor(u.length*.99)],p=new Float32Array(16*l);if(!c){for(let e of a){let t=Math.floor((Math.atan2(e.z,e.x)/6.28319+1)%1*16)%16,n=Math.min(l-1,Math.max(0,Math.floor(e.y/s*l)));p[n*16+t]=Math.max(p[n*16+t],Math.hypot(e.x,e.z))}for(let e=0;e<5;e++){let t=p.slice();for(let n=0;n<l;n++)for(let r=0;r<16;r++){let i=(e,i)=>t[Math.min(l-1,Math.max(0,n+e))*16+(r+i+16)%16],a=(i(0,-1)+i(0,1))*.3+(i(-1,0)+i(1,0))*.2,o=i(0,0);p[n*16+r]=e<2?Math.max(o,a*.92):o*.6+a*.4}}}return{leaves:a,dead:c,top:s,y0:d,y1:f,radius:(e,t)=>{if(c)return .16+.22*(1-e/s);let n=Math.min(l-1.001,Math.max(0,e/s*l-.5)),r=(t/6.28319+1)%1*16-.5+16,i=Math.floor(n),a=Math.floor(r),o=n-i,u=r-a,d=(e,t)=>p[e*16+t%16];return Math.max(.12,(d(i,a)*(1-u)+d(i,a+1)*u)*(1-o)+(d(i+1,a)*(1-u)+d(i+1,a+1)*u)*o)}}}function we(e,t){let n=Ce(e),r=D(311),i=()=>({p:[],a:[],s:[],i:[]}),o=i(),s=i(),c=e=>{let t=new g;return t.setAttribute(`position`,new a(e.p,3)),t.setAttribute(`aA`,new a(e.a,4)),t.setAttribute(`aS`,new a(e.s,1)),t.setIndex(e.i),t},l=Array.from({length:4},()=>[.25+r()*1.3,r()*6.283,.2+r()*.32]),u=Math.max(1,n.y1-n.y0),d=Math.max(8,Math.round(u/ve*L)),f=Array.from({length:d+1},(e,t)=>{let i=t/d,a=t/L*6.28319+.5*Math.sin(t*.37),o=Math.min(n.y1,Math.max(n.y0,n.y0+u*i+Math.min(1,4*i,4*(1-i))*l.reduce((e,[t,n,r])=>e+r*Math.sin(a*t+n),0))),s=n.radius(o,a)+.08+.16*r(),c=Math.cos(a)*s,f=Math.sin(a)*s,p=o-t%2*(.03+.3*r()**2);return new C(c,p,f)}),p=new C,m=new C,h=0;f.forEach((e,t)=>{t&&(h+=e.distanceTo(f[t-1])),p.subVectors(f[Math.min(d,t+1)],f[Math.max(0,t-1)]).normalize(),m.set(e.x,0,e.z).normalize().cross(p).normalize().multiplyScalar(R),m.y<0&&m.negate();for(let t of[-1,1])o.p.push(e.x+m.x*t,e.y+m.y*t,e.z+m.z*t),o.a.push(0,h,t,0),o.s.push(1);if(t){let e=(t-1)*2;o.i.push(e,e+1,e+3,e,e+3,e+2)}});let _=(e,t,n,r,i,a,o)=>{let s=e.p.length/3;for(let[s,c]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.p.push(t,n,r),e.a.push(i,a,s,c),e.s.push(o);e.i.push(s,s+1,s+2,s,s+2,s+3)},v=[],y=n.dead?9:26,b=n.dead?Array.from({length:60},()=>{let e=n.y0+r()*u,t=r()*6.283;return new C(Math.cos(t)*n.radius(e,t),e,Math.sin(t)*n.radius(e,t))}):n.leaves.filter(e=>Math.hypot(e.x,e.z)>.72*n.radius(e.y,Math.atan2(e.z,e.x)));for(let e=0;e<900&&v.length<y&&b.length;e++){let e=b[Math.floor(r()*b.length)];v.some(t=>t.distanceToSquared(e)<(n.dead?.3:.5))||(v.push(e),_(s,e.x*1.04,e.y-.14,e.z*1.04,1,v.length,.13+r()*.08))}return t&&(_(s,0,n.top+.28,0,2,0,.62),_(o,0,n.top+.28,0,3,0,2.1)),{glow:c(o),solid:c(s)}}function Te(e,t,n){let{hm:r}=e,i=1024,a=Math.round(i*r.depth/r.width),s=r.width/i,c=new Float32Array(i*a*3),l=(e,t,n,o,l)=>{let u=(e/r.width+.5)*i-.5,d=(t/r.depth+.5)*a-.5,f=Math.ceil(o/s);for(let e=Math.max(0,Math.floor(d-f));e<=Math.min(a-1,d+f+1);e++)for(let t=Math.max(0,Math.floor(u-f));t<=Math.min(1023,u+f+1);t++){let r=Math.hypot(t-u,e-d)*s/o;if(r>=1)continue;let a=l*(1-r*r)**2,f=(e*i+t)*3;c[f]+=n[0]*a,c[f+1]+=n[1]*a,c[f+2]+=n[2]*a}},u=ae(Object.create(r,{isWater:{value:r.summer?.isWater??r.isWater}})),d=(e,t)=>{let n=Math.round((e+r.width/2)/r.cellX),i=Math.round((t+r.depth/2)/r.cellZ);return n>=0&&i>=0&&n<r.cols&&i<r.rows&&!!u[i*r.cols+n]};for(let e of t)ue(M(e.x,e.z),d(e.x,e.z))&&l(e.x,e.z,de(M(e.x,e.z)),13,.3);for(let e of n)l(e.x,e.z,[e.color.r+.05,e.color.g+.05,e.color.b+.05],e.r*3.2,.5);let f=new Uint8Array(i*a*4);for(let e=0;e<i*a;e++){let t=c[e*3],n=c[e*3+1],o=c[e*3+2],l=1/(1+Math.max(t,n,o)*.9);f[e*4]=Math.min(255,Math.sqrt(t*l)*255),f[e*4+1]=Math.min(255,Math.sqrt(n*l)*255),f[e*4+2]=Math.min(255,Math.sqrt(o*l)*255),f[e*4+3]=d((e%i+.5)*s-r.width/2,(Math.floor(e/i)+.5)*(r.depth/a)-r.depth/2)?255:0}let m=new p(f,i,a);return m.magFilter=m.minFilter=o,m.needsUpdate=!0,m}function B(e){let t=[],n=new h;for(let r of[e.trees,e.details])r?.traverse(e=>{let r=e.parent?.userData.flora;if(e.isInstancedMesh&&r&&r!==`bush`)for(let r=0;r<e.instanceMatrix.count;r++)e.getMatrixAt(r,n),t.push({x:n.elements[12],z:n.elements[14]})});for(let n of e.scene.getObjectByName(`dune-pines`)?.userData.pines??[])t.push({x:n.x,z:n.z});return t}var Ee=class{constructor(e,t){this.ctx=e,this.meshes=[],this.u={uAmb:{value:new s},uSkyC:{value:new s}},k.uNyMap.value=this.map=Te(e,B(e),t),k.uNySize.value.set(e.hm.width,e.hm.depth),this.scan()}scan(){let{scene:t}=this.ctx,n=t.children.filter(e=>e.isInstancedMesh&&ye.test(e.name));if(!(n.length===this.on?.length&&n.every((e,t)=>e===this.on[t]))){this.clear(),this.on=n;for(let r of n){let n=we(r.geometry,/^flora-(spruce|fir)/.test(r.name));for(let[i,a]of[[`glow`,xe],[`solid`,Se]]){let o=new T({vertexShader:be,fragmentShader:a,fog:!0,side:2,uniforms:{...x.clone(e.fog),...this.u,uNyT:k.uNyT,uNyPx:k.uNyPx,uNyLdr:k.uNyLdr,uNyMap:k.uNyMap,uNySize:k.uNySize,uNyEvery:k.uNyEvery},...i===`glow`?{transparent:!0,depthWrite:!1,premultipliedAlpha:!0}:{}});o.forceSinglePass=!0;let{FLORA_LEAF:s,FLORA_CARDS:c,FLORA_DEAD:l,...u}=r.material.defines;o.defines={...u},o.onBeforeCompile=ee;let d=`ny-tree-`+i;o.customProgramCacheKey=()=>d;let f=new w(n[i],o,1);f.instanceMatrix=r.instanceMatrix,Object.defineProperty(f,"count",{get:()=>r.count,set(){}}),f.frustumCulled=!1,f.name=`ny-`+i+`-`+r.name,i===`glow`&&(f.renderOrder=4),t.add(f),this.meshes.push(f)}}}}update(e,t){(this.t=(this.t??0)-e)<0&&(this.t=.5,this.scan());let n=t.colors;this.u.uAmb.value.copy(n.hemiSky).multiplyScalar(t.hemiIntensity*.9),this.u.uSkyC.value.copy(n.horizon)}clear(){for(let e of this.meshes)this.ctx.scene.remove(e),e.geometry.dispose(),e.material.dispose();this.meshes=[],this.on=null}dispose(){this.clear(),k.uNyMap.value=null,this.map.dispose()}},De={gap:195,iceGap:335,slope:.3,shore:420},V=[`#d3101c`,`#e8a01a`,`#0d8f3c`,`#1646d8`,`#c01694`,`#0aa3b5`,`#7a22cc`,`#e8501a`,`#c9d3e2`],Oe=[[150,72,48],[520,40,26],[1300,20,14],[1e9,10,7]],ke=`
  uniform float uNyT; uniform vec3 uBSky, uBHor, uBGround; uniform float uBAur;
  varying vec3 vBN; varying vec4 vBP; varying vec3 vBW;
  float bH(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float bL(float d, float w) { float e = fwidth(d); return smoothstep(w + e, w - e, abs(d)); }
  vec2 ballPattern(vec3 n, float kind) {
    float lat = asin(clamp(n.y, -1.0, 1.0)), lon = atan(n.z, n.x), g = 0.0, m = 0.0;
    if (kind < 1.0) {
      m = max(bL(abs(lat) - 0.34, 0.022), bL(abs(lat) - 0.42, 0.01));
    } else if (kind < 2.0) {
      m = smoothstep(-0.04, 0.04, sin(lat * 13.0)) * smoothstep(1.15, 1.1, abs(lat)); g = m;
    } else if (kind < 3.0) {
      float z = abs(fract(lon * 12.0 / 6.28318) - 0.5) * 0.36;
      m = max(bL(lat - z + 0.09, 0.05), max(bL(lat - z - 0.24, 0.018), bL(lat - z + 0.42, 0.018)));
    } else if (kind < 4.0) {
      float row = lat > 0.0 ? 1.0 : 0.0, c = lon * 6.0 / 6.28318 + row * 0.5, i = floor(c);
      vec2 p = vec2((fract(c) - 0.5) * 1.047 * cos(lat), lat - (row * 0.76 - 0.38)) / 0.36;
      float r = length(p), a = atan(p.y, p.x) + i, s = abs(mod(a, 1.0472) - 0.5236), y = r * sin(s), x = r * cos(s);
      if (r < 1.0) m = max(bL(y, 0.045), max(bL(y - (x - 0.45) * 0.9, 0.04) * step(0.45, x) * step(x, 0.75), bL(y - (x - 0.2) * 0.9, 0.035) * step(0.2, x) * step(x, 0.42)));
    } else if (kind < 5.0) {
      float row = floor(lat / 0.42 + 0.5), k = max(3.0, floor(14.0 * cos(row * 0.42))), c = lon * k / 6.28318 + mod(row, 2.0) * 0.5;
      vec2 p = vec2((fract(c) - 0.5) * 6.28318 / k * cos(lat), lat - row * 0.42);
      m = smoothstep(0.1, 0.09, length(p)); g = m;
    } else {
      m = smoothstep(-0.05, 0.05, sin(lon * 5.0 + lat * 5.5)) * smoothstep(1.3, 1.25, abs(lat));
    }
    return vec2(m, g);
  }
  vec3 ballEnv(vec3 R) {
    vec3 c = R.y > 0.0 ? mix(uBHor, uBSky, smoothstep(0.0, 0.5, R.y)) * 1.5 : mix(uBHor, uBGround, smoothstep(0.0, -0.12, R.y));
    float az = atan(R.z, R.x);
    c += vec3(0.05, 0.55, 0.28) * uBAur * smoothstep(0.08, 0.3, R.y) * smoothstep(0.85, 0.4, R.y) * (0.5 + 0.5 * sin(az * 3.0 + sin(R.y * 9.0 + uNyT * 0.2)));
    vec2 q = vec2(az * 26.0 / 6.28318, (R.y - 0.02) * 13.0 + 0.5), i = floor(q), f = fract(q) - 0.5;
    float qe = length(fwidth(R));
    if (abs(R.y) < 0.1 && qe < 0.12) {
      float h = bH(i);
      vec3 l = h < 0.25 ? vec3(1.0, 0.1, 0.06) : h < 0.5 ? vec3(1.0, 0.6, 0.12) : h < 0.75 ? vec3(0.12, 0.9, 0.3) : vec3(0.15, 0.4, 1.0);
      c += l * exp(-dot(f, f) * 34.0) * smoothstep(0.12, 0.04, qe) * (0.35 + 0.65 * step(0.0, sin(uNyT * (1.0 + 2.0 * h) + h * 50.0))) * 1.1;
    }
    return c;
  }`;function Ae(e){let t=new f({color:16777215,specular:10066329,shininess:90});return t.userData.noGlobe=!0,t.onBeforeCompile=t=>{Object.assign(t.uniforms,e,{uNyT:k.uNyT}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aBall; varying vec3 vBN; varying vec4 vBP; varying vec3 vBW;`).replace(`#include <project_vertex>`,`#include <project_vertex>
 vBN = position; vBP = aBall; vBW = (instanceMatrix * vec4(position, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
`+ke).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 bn = normalize(vBN), base = diffuseColor.rgb;
        vec2 pt = ballPattern(bn, vBP.x);
        vec3 ink = vBP.y < 0.34 ? vec3(0.92, 0.9, 0.86) : vBP.y < 0.67 ? vec3(1.0, 0.62, 0.16) : base * 0.28;
        diffuseColor.rgb = mix(base, ink, pt.x);
        float bDist = length(vViewPosition);`).replace(`#include <opaque_fragment>`,`{
        vec3 V = normalize(cameraPosition - vBW), N = normalize(inverseTransformDirection(normal, viewMatrix)), R = reflect(-V, N);
        float fr = 0.16 + 0.84 * pow(1.0 - max(dot(N, V), 0.0), 3.0);
        outgoingLight += diffuseColor.rgb * (0.10 + 0.24 * pow(max(dot(N, V), 0.0), 1.6));
        outgoingLight = mix(outgoingLight, ballEnv(R) * mix(vec3(1.0), base * 1.6, 0.45), fr * 0.85);
        outgoingLight += vec3(0.8, 0.9, 1.0) * (pow(max(dot(N, normalize(V + vec3(0.25, 1.1, 0.1))), 0.0), 220.0) * 0.9 + pow(max(dot(N, normalize(V + vec3(0.25, 1.1, 0.1))), 0.0), 18.0) * 0.1);
        if (pt.y > 0.0 && bDist < 260.0) {
          vec3 gp = floor(bn * 210.0); float gh = bH(gp.xy + gp.z * 17.0);
          outgoingLight += ink * step(0.93, gh) * pow(0.5 + 0.5 * sin(gh * 900.0 + dot(V, vec3(60.0, 90.0, 40.0)) + uNyT), 6.0) * smoothstep(260.0, 60.0, bDist) * 1.6 * pt.y;
        }
        float sn = smoothstep(0.86, 0.93, N.y + (bH(floor(vBW.xz * 1.5)) - 0.5) * 0.035 + 0.03 * sin(vBW.x * 0.9) * sin(vBW.z * 1.1));
        sn = max(sn, smoothstep(-0.83, -0.9, N.y + 0.025 * sin(vBW.x * 0.8 + vBW.z)));
        outgoingLight = mix(outgoingLight, vec3(0.86, 0.9, 0.96) * (reflectedLight.directDiffuse + reflectedLight.indirectDiffuse) / max(diffuseColor.rgb, vec3(0.05)), sn);
      }
      #include <opaque_fragment>`)},t.customProgramCacheKey=()=>`ny-ball`,t}function je(){let e=[new d(.15,.17,.15,24,1).translate(0,1.04,0),new d(.19,.19,.03,24,1).translate(0,.985,0),new i(.085,.016,8,24).translate(0,1.19,0)].map(e=>e.toNonIndexed()),n=new g;for(let r of[`position`,`normal`]){let i=e.reduce((e,t)=>e+t.attributes[r].array.length,0),a=new Float32Array(i),o=0;for(let t of e)a.set(t.attributes[r].array,o),o+=t.attributes[r].array.length;n.setAttribute(r,new t(a,3))}for(let t of e)t.dispose();return n}function Me(e,t,{gap:n,iceGap:r,slope:i,shore:a}=De){let{hm:o,roads:c,pois:l=[],vehicles:u,finds:d,scene:f}=e,p=D(20270101),m=[],h=[];for(let e of l)h.push({x:e.position.x,z:e.position.z,r:75});for(let t of e.settlements?.()?.group.userData.houses??[])h.push({x:t.x,z:t.z,r:22});for(let e of le(o))h.push({x:e.x,z:e.z,r:40});for(let e of d?.items??[])h.push({x:e.x,z:e.z,r:25});for(let e of f.children)/^(tent|bookbox:|stupa|shamanka)/.test(e.name)&&h.push({x:e.position.x,z:e.position.z,r:40});for(let e of Object.values(u?.homes??{}))h.push({x:e.x,z:e.z,r:40});for(let e of u?.dropped?.items?.values?.()??[])h.push({x:e.x,z:e.z,r:25});u?.current&&h.push({x:u.current.position.x,z:u.current.position.z,r:30});let g=u?.runway;if(g)for(let e=-g.len/2-120;e<=g.len/2+120;e+=25)h.push({x:g.x+g.dx*e,z:g.z+g.dz*e,r:40});e.ferry?.group&&h.push({x:e.ferry.group.position.x,z:e.ferry.group.position.z,r:90});for(let e of t?.plan.holes??[])h.push({x:e.x,z:e.z,r:e.r+12});for(let e of t?.plan.cracks??[])for(let t of e.pts)t.w>.3&&h.push({x:t.x,z:t.z,r:8});let _=new Map,v=(e,t)=>Math.floor(e/40)*100003+Math.floor(t/40),y=e=>{let t=v(e.x,e.z);(_.get(t)??_.set(t,[]).get(t)).push(e)};for(let e of h)y(e);for(let t of B(e))y({x:t.x,z:t.z,r:4});let b=(e,t,n)=>{let r=Math.ceil((n+95)/40),i=Math.floor(e/40),a=Math.floor(t/40);for(let o=i-r;o<=i+r;o++)for(let i=a-r;i<=a+r;i++)for(let r of _.get(o*100003+i)??[])if(Math.hypot(r.x-e,r.z-t)<r.r+n)return!1;return!0},x=o.summer?.shoreDistance,S=(e,t)=>{let n=Math.round((e+o.width/2)/o.cellX),r=Math.round((t+o.depth/2)/o.cellZ);return x&&n>=0&&r>=0&&n<o.cols&&r<o.rows?x[r*o.cols+n]*o.cellX:1e9},C=new Map;for(let e=0;e<6e4;e++){let e=(p()-.5)*(o.width-120),l=(p()-.5)*(o.depth-120),u=10+10*p()**1.2,d=[p(),p(),p(),p(),p(),p()],f=o.heightAt(e,l),h=(t?.lakeAt(e,l)??0)>.05,g=Math.max(n,r),_=h?r:n,v=(e,t)=>e*100003+t,y=Math.floor(e/g),x=Math.floor(l/g),w=!0;for(let t=y-1;t<=y+1&&w;t++)for(let i=x-1;i<=x+1&&w;i++)w=!(C.get(v(t,i))??[]).some(t=>Math.hypot(t.x-e,t.z-l)<Math.max(_,t.ice?r:n));if(!w||(h?S(e,l)>a:o.slopeAt(e,l,8)>i||o.slopeAt(e,l,16)>i||te(o,e,l,f/o.yScale,.1)>.3))continue;let T=!!c.surfaceAt(e,l);for(let t=0;t<16&&!T;t++)for(let n of[.5,1])T||=!!c.surfaceAt(e+Math.cos(t*.3927)*(u+3)*n,l+Math.sin(t*.3927)*(u+3)*n);if(T||!b(e,l,u+2))continue;let E={x:e,z:l,r:u,y:f+u*.9299999999999999,ice:h,seed:d,color:new s(V[Math.floor(d[0]*V.length)])};m.push(E),(C.get(v(y,x))??C.set(v(y,x),[]).get(v(y,x))).push(E)}return m}var Ne=class{constructor(e,t){this.ctx=e,this.W=t;let n=this.list=Me(e,t),{physics:r,scene:i}=e;this.u={uBSky:{value:new s},uBHor:{value:new s},uBGround:{value:new s},uBAur:{value:0}},this.mat=Ae(this.u),this.capMat=new f({color:`#d79a2b`,specular:`#ffe2a0`,shininess:60,emissive:`#6b430c`,side:2});let a=new c,o=new _,l=new C,u=new C;for(let e of n)o.set(.5+e.seed[1]*1.25,e.seed[2]*6.283,0,`YXZ`),e.m=new h().compose(l.set(e.x,e.y,e.z),a.setFromEuler(o),u.setScalar(e.r)),e.body=r.world.createRigidBody(O.RigidBodyDesc.fixed().setTranslation(e.x,e.y,e.z)),r.world.createCollider(O.ColliderDesc.ball(e.r).setFriction(.4),e.body),e.obs={x:e.x,z:e.z,r:e.r*.42,h:e.r*.5,k:1},t?.st.obs.add(e.obs);this.lods=Oe.map(([e,t,r],a)=>{let o=new b(1,t,r),c=new m(new Float32Array(n.length*4),4);o.setAttribute(`aBall`,c);let l=new w(o,this.mat,Math.max(1,n.length));return l.setColorAt(0,new s(1,1,1)),l.count=0,l.frustumCulled=!1,l.castShadow=!a,l.name=`ny-ball-`+a,i.add(l),{far:e,m:l,A:c}}),this.cap=new w(je(),this.capMat,Math.max(1,n.length)),this.cap.count=0,this.cap.frustumCulled=!1,this.cap.name=`ny-ball-cap`,i.add(this.cap),this.last=new C(1e9,0,0)}update(e,t){let n=t.colors,r=this.u;if(r.uBSky.value.copy(n.skyTop).lerp(n.skyMid,.3),r.uBHor.value.copy(n.horizon),r.uBGround.value.copy(n.hemiSky).multiplyScalar(t.hemiIntensity*.32),r.uBAur.value=this.W?.st.aur??0,this.last.distanceToSquared(e.position)<100)return;this.last.copy(e.position);let i=this.lods.map(()=>0),a=0;for(let e of this.list){let t=Math.hypot(e.x-this.last.x,e.y-this.last.y,e.z-this.last.z)-e.r,n=this.lods.findIndex(e=>t<e.far),r=this.lods[n];r.m.setMatrixAt(i[n],e.m),r.m.setColorAt(i[n],e.color),r.A.setXYZW(i[n]++,e.seed[3]*6,e.seed[4],e.seed[5],0),t<1300&&this.cap.setMatrixAt(a++,e.m)}this.lods.forEach((e,t)=>{e.m.count=i[t],e.m.instanceMatrix.needsUpdate=e.m.instanceColor.needsUpdate=e.A.needsUpdate=!0}),this.cap.count=a,this.cap.instanceMatrix.needsUpdate=!0}dispose(){let{scene:e,physics:t}=this.ctx;for(let e of this.list)t.world.removeRigidBody(e.body),this.W?.st.obs.remove(e.obs);for(let{m:t}of[...this.lods,{m:this.cap}])e.remove(t),t.geometry.dispose(),t.dispose();this.mat.dispose(),this.capMat.dispose()}},Pe=26,H=230,U=5,W=1.7,G=(e,t)=>e+Math.random()*(t-e),K=[`#ff2a1c`,`#ffb02a`,`#36ff5a`,`#3a7dff`,`#ff3fc0`,`#38e8ff`,`#ffe9b8`,`#a45bff`].map(e=>new s(e)),Fe=`
attribute vec4 aR;
uniform float uT, uR, uH, uPx, uKind, uSeed;
uniform vec3 uA, uB;
varying vec3 vC;
void main() {
  float lag = aR.z, t = uT - lag * (uKind > 1.5 ? 0.62 : 0.34), a = 0.0;
  vec3 p = vec3(0.0);
  vec3 c = mix(uA, uB, uKind > 0.5 && uKind < 1.5 ? step(0.5, aR.w) : smoothstep(0.5, 1.7, t));
  float size = uR * 0.026;
  if (t < 0.0) {
    float k = min(1.0, -t / ${W.toFixed(2)});
    if (aR.w < 0.12 && -t < ${W.toFixed(2)}) {
      p = vec3(sin(aR.x * 40.0 + t * 9.0) * uR * 0.012, -uH * k * k, cos(aR.y * 40.0) * uR * 0.012);
      a = (1.0 - lag) * 0.5;
      c = vec3(1.0, 0.72, 0.36);
    }
    size *= 0.7;
  } else {
    float life = (uKind > 1.5 ? 3.6 : 2.3) * (0.75 + 0.5 * aR.y);
    vec3 d = position;
    if (uKind > 2.5) d = normalize(vec3(d.x, d.y * 0.12, d.z));
    float v = uKind > 2.5 ? 1.0 : uKind > 0.5 && uKind < 1.5 && aR.w > 0.5 ? 0.5 : 0.82 + 0.18 * aR.x;
    p = d * uR * v * (1.0 - exp(-2.4 * t)) * 1.05;
    p.y -= uR * (uKind > 1.5 ? 0.085 : 0.05) * t * t;
    if (uKind > 2.5) { float w = uSeed * 6.28; p.xy = mat2(cos(w), sin(w), -sin(w), cos(w)) * p.xy; }
    a = smoothstep(life, life * 0.45, t) * (1.0 - lag * 0.85);
    a *= mix(1.0, step(0.45, fract(sin(floor(uT * 22.0) * 12.9 + aR.w * 951.0) * 4375.5)), smoothstep(life * 0.5, life * 0.75, t));
    c = mix(vec3(1.6), c * 1.5, smoothstep(0.0, 0.22, t));
  }
  vC = c * a * 2.8;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = a > 0.0 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
  float s = size / (uPx * max(-mv.z, 1.0));
  vC *= min(1.0, s / 1.8);
  gl_PointSize = clamp(s, 1.8, 40.0);
}`,Ie=`
varying vec3 vC;
${A}
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  gl_FragColor = vec4(nyLdr(vC * (smoothstep(1.0, 0.0, d) + exp(-d * d * 12.0))), 1.0);
  #include <colorspace_fragment>
}`;function Le(){let e=new g,t=[],n=[];for(let e=0;e<H;e++){let r=1-2*(e+.5)/H,i=Math.sqrt(1-r*r),a=e*2.39996,o=Math.random(),s=Math.random(),c=Math.random();for(let e=0;e<U;e++)t.push(Math.cos(a)*i,r,Math.sin(a)*i),n.push(o,s,e/U,c)}return e.setAttribute(`position`,new a(t,3)),e.setAttribute(`aR`,new a(n,4)),e}function Re(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);for(let[e,t]of[[0,.8],[.25,.32],[.6,.07],[1,0]])n.addColorStop(e,`rgba(255,255,255,${t})`);return t.fillStyle=n,t.fillRect(0,0,64,64),new r(e)}var ze=class{constructor(e,t,r){this.behind=r,this.audio=t,this.flash=new s(0,0,0),this.group=new S,this.group.name=`ny-fireworks`,this.geo=Le(),this.tex=Re(),this.queue=[],this.wait=6,this.px={value:.001},this.slots=Array.from({length:Pe},()=>{let e={uT:{value:0},uR:{value:1},uH:{value:1},uPx:this.px,uNyLdr:k.uNyLdr,uKind:{value:0},uSeed:{value:0},uA:{value:new s},uB:{value:new s}},t=new n(this.geo,new T({vertexShader:Fe,fragmentShader:Ie,uniforms:e,transparent:!0,depthWrite:!1,blending:2})),r=new E(new u({map:this.tex,transparent:!0,depthWrite:!1,fog:!1,blending:2}));return t.frustumCulled=!1,t.renderOrder=r.renderOrder=3,t.visible=r.visible=!1,this.group.add(t,r),{m:t,glow:r,u:e,on:!1,t:0}}),e.add(this.group)}finale(){for(let e=0;e<20;e++)this.queue.push({at:Math.random()*.5,a:e/20*6.283+G(-.12,.12),big:!0,now:!0});this.wait=1.2}_launch(e,t,n,r){let i=this.slots.find(e=>!e.on);if(!i)return;let a=this.behind,o=a.x-e.position.x,s=a.z-e.position.z,c=Math.atan2(o,-s)-t,l=Math.max(G(1300,2200),Math.cos(c)>.8?Math.hypot(o,s)+G(250,700):0),u=G(330,560)*(l/1650),d=G(150,230)*(l/1650)*(n?1.4:1);i.on=!0,i.t=r?-.35:-1.7,i.boomed=!1,i.D=l,i.big=n,i.u.uR.value=d,i.u.uH.value=u,i.u.uSeed.value=Math.random();let f=Math.random();i.u.uKind.value=f<.4?0:f<.68?1:f<.88?2:3;let p=K[Math.floor(Math.random()*K.length)],m=K[Math.floor(Math.random()*K.length)];i.u.uA.value.copy(i.u.uKind.value===2?K[1]:p),i.u.uB.value.copy(i.u.uKind.value===2?K[6]:i.u.uKind.value===1?m:p),i.m.position.set(e.position.x+Math.sin(t)*l,u,e.position.z-Math.cos(t)*l),i.glow.position.copy(i.m.position),i.glow.scale.setScalar(d*6),i.glow.material.color.copy(i.u.uA.value)}update(e,t,n,r){this.px.value=2*Math.tan(t.fov*Math.PI/360)/r;let i=n.since,a=i<300;if((this.wait-=e)<0){this.wait=a?G(.12,.42):i<3600?G(3,9):i<86400?G(10,26):G(22,55),t.getWorldDirection(q);let e=Math.atan2(q.x,-q.z),n=Math.random()<.6?e+G(-.75,.75):G(0,6.283),r=a?1:2+Math.floor(Math.random()*5);for(let e=0,t=0;e<r;e++,t+=G(.15,.9))this.queue.push({at:t,a:n+G(-.16,.16),big:a&&Math.random()<.4})}for(let n=this.queue.length-1;n>=0;n--)(this.queue[n].at-=e)<0&&(this._launch(t,this.queue[n].a,this.queue[n].big,this.queue[n].now),this.queue.splice(n,1));this.flash.setRGB(0,0,0);for(let n of this.slots){if(!n.on)continue;n.t+=e,n.u.uT.value=n.t;let r=n.t>0?Math.exp(-n.t*2.4)*Math.min(1,n.t*20):0;n.glow.material.opacity=r*.8,n.glow.visible=r>.01,n.m.visible=n.on=n.t<5.4;let i=r*.16*(1500/n.D);if(this.flash.r+=n.u.uA.value.r*i,this.flash.g+=n.u.uA.value.g*i,this.flash.b+=n.u.uA.value.b*i,n.t>0&&!n.boomed){n.boomed=!0;let e=n.m.position,r={at:{x:e.x,y:t.position.y,z:e.z},ref:900,max:9e3,bus:`thunder`,cool:.12,volJitter:.25,jitter:.12,delay:n.D/340},i=this.audio?.eng;i?.play(`ny_boom_`+(1+Math.floor(Math.random()*3)),{...r,coolKey:`ny_boom`,vol:a?.75:.5,lp:2600}),Math.random()<.4&&i?.play(`ny_crackle`,{...r,vol:.3,delay:n.D/340+.9,lp:6e3})}}let o=Math.max(this.flash.r,this.flash.g,this.flash.b);o>.4&&this.flash.multiplyScalar(.4/o)}get alive(){return this.slots.filter(e=>e.on).length}dispose(){this.group.removeFromParent();for(let e of this.slots)e.m.material.dispose(),e.glow.material.dispose();this.geo.dispose(),this.tex.dispose()}},q=new C,J=288e5,Y=0;function Be(e){Y=0,e!=null&&(Y=(X().left-e)*1e3)}function X(e=Date.now()+Y){let t=new Date(e+J).getUTCFullYear();return{year:t,left:(Date.UTC(t+1,0,1)-J-e)/1e3,since:(e-Date.UTC(t,0,1)+J)/1e3}}function Ve({year:e,left:t,since:n}){if(n<86400)return String(e);let r=Math.max(0,Math.ceil(t)),i=e=>String(e).padStart(2,`0`),a=Math.floor(r/86400);return(a?a+`:`:``)+`${i(Math.floor(r/3600)%24)}:${i(Math.floor(r/60)%60)}:${i(r%60)}`}var Z=200,He=.19,Ue=450,Q=1300,We=[107.38,53.15],Ge=class{constructor(e,t){this.scene=e,this.c=t.lonLatToWorld(We[0],We[1]),this.p=new y(this.c.x,this.c.z),this.g=new S,this.g.name=`ny-countdown`,this.mat=new v({color:`#ffffff`,emissive:`#ffffff`,emissiveIntensity:.9,fog:!1}),this.mat.userData.noGlobe=!0,this.slots=[],this.text=``,this.t=0,e.add(this.g)}async load(){let e=new oe().parse(await fetch(`fonts/jetbrains-mono-800.typeface.json`).then(e=>e.json())),t={};for(let n of`0123456789:`){let r=new ce(n,{font:e,size:Z,depth:Z*He,curveSegments:6,bevelEnabled:!1});r.computeBoundingBox();let i=r.boundingBox;r.translate(-(i.min.x+i.max.x)/2,n===`:`?-72:-(i.min.y+i.max.y)/2,-(i.min.z+i.max.z)/2),t[n]=r}this.glyphs=t}update(e,t,n,r){if(!this.glyphs)return;let i=Ve(r);i!==this.text&&this._set(i);let{p:a,c:o,g:s}=this;this.t+=e,a.x+=(o.x-a.x)*Math.min(1,e*.06),a.y+=(o.z-a.y)*Math.min(1,e*.06);let c=a.x-n.x,l=a.y-n.z,u=Math.hypot(c,l);u<1&&(c=0,l=-1,u=1),u<Q&&a.set(n.x+c/u*Q,n.z+l/u*Q),s.position.set(a.x,Ue+Math.sin(this.t*1.1)*5,a.y),s.scale.setScalar(Math.min(1,Math.max(.4,t.aspect*.8))),s.rotation.set(0,Math.atan2(t.position.x-a.x,t.position.z-a.y),Math.sin(this.t*.7)*.015)}_set(e){this.text=e;let t=[...e].map(e=>Z*(e===`:`?.42:.68)),n=-t.reduce((e,t)=>e+t,0)/2;for(let r=0;r<Math.max(e.length,this.slots.length);r++){let i=this.slots[r];!i&&this.glyphs&&(i=this.slots[r]=new l(this.glyphs[0],this.mat),i.name=`place-label`,i.renderOrder=2,this.g.add(i)),i.visible=r<e.length,i.visible&&(i.geometry=this.glyphs[e[r]],i.position.x=n+t[r]/2,n+=t[r])}}dispose(){this.scene.remove(this.g);for(let e of Object.values(this.glyphs??{}))e.dispose();this.mat.dispose()}},Ke=155,$=null,qe=()=>$?.api??null;async function Je(e,t){let{scene:n,dayNight:r,storm:i,post:a,audio:o}=e,s=[];$={ctx:e,undo:s,W:t};let c=(e,t,n)=>{let r=e[t];e[t]=n,s.push(()=>e[t]=r)};if(c(r,`dark`,!0),c(r,`dateShift`,Ke),c(r,`moonlessOverride`,!0),i?.snow){let e=i.snow.schedule;c(i,`snow`,{...i.snow,schedule:(t,n)=>{let r=X();return r.left<3600||r.since<7200?0:e(t,n)}})}_e(),$.balls=new Ne(e,t),$.trees=new Ee(e,$.balls.list),$.count=new Ge(n,e.hm),$.fire=new ze(n,o,$.count.g.position);let l=a?.mirror?.lean;if(l&&c(l,`skip`,(e=>()=>[...e(),...$.trees.meshes])(l.skip)),o?.eng)for(let e of Object.keys(se))o.eng.load(e).catch(()=>{});$.left=X().left,$.api={st:$,balls:$.balls,trees:$.trees,fire:$.fire,count:$.count,clock:X,setOffset:Be},await $.count.load()}function Ye(e){if(!$?.api)return;let{ctx:t}=$,{camera:n,dayNight:r,vehicles:i,audio:a,renderer:o}=t,s=i?.current;if(!s)return;let c=X();k.uNyT.value=(k.uNyT.value+e)%3600;let l=o.getDrawingBufferSize(Xe).y;k.uNyPx.value=2*Math.tan(n.fov*Math.PI/360)/l,k.uNyLdr.value=+!t.post?.enabled,c.left<=20&&c.left>1&&!$.chimed&&($.chimed=!0,a?.eng?.play(`ny_chime`,{vol:1,jitter:0,volJitter:0,force:!0,offset:20-c.left})),$.left<=3600&&c.left>$.left+3600&&c.since<600&&($.fire.finale(n),c.since<60&&a?.eng?.play(`ny_strikes`,{vol:1,jitter:0,volJitter:0,force:!0,offset:c.since<3?0:c.since}),$.chimed=!1),$.left=c.left,$.trees.update(e,r),$.balls.update(n,r),$.count.update(e,n,s.position,c),$.fire.update(e,n,c,l);let u=$.fire.flash;r.colors.hemiSky.r+=u.r*.5,r.colors.hemiSky.g+=u.g*.5,r.colors.hemiSky.b+=u.b*.5}var Xe=new y;function Ze(){if($){for(let e of[`trees`,`balls`,`fire`,`count`])$[e]?.dispose();for(let e of $.undo.reverse())e();$=null}}export{Je as newyearEnter,Ze as newyearExit,qe as newyearState,Ye as newyearUpdate};