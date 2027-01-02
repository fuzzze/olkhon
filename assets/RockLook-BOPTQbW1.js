import{A as e,ro as t,tr as n}from"./three.core-BF58tRDi.js";import{rt as r}from"./Terrain-IUnBn_VU.js";import{t as i}from"./Rocks-Bp_kzTS1.js";import{a,c as o,l as s,n as c,o as l,r as u,s as d,t as f}from"./cliffTex-OYU0-cin.js";import{a as p,t as m}from"./SoftWorld-ykgJVfRI.js";var h=`
varying vec3 vRkW;
varying vec3 vRkN;
float rkH(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float rkN(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(rkH(i), rkH(i + vec3(1.0, 0.0, 0.0)), f.x), mix(rkH(i + vec3(0.0, 1.0, 0.0)), rkH(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
             mix(mix(rkH(i + vec3(0.0, 0.0, 1.0)), rkH(i + vec3(1.0, 0.0, 1.0)), f.x), mix(rkH(i + vec3(0.0, 1.0, 1.0)), rkH(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z);
}
vec4 rkND(vec3 x) {
  vec3 i = floor(x), f = fract(x), u = f * f * (3.0 - 2.0 * f), du = 6.0 * f * (1.0 - f);
  float a = rkH(i), b = rkH(i + vec3(1.0, 0.0, 0.0)), c = rkH(i + vec3(0.0, 1.0, 0.0)), d = rkH(i + vec3(1.0, 1.0, 0.0));
  float e = rkH(i + vec3(0.0, 0.0, 1.0)), g = rkH(i + vec3(1.0, 0.0, 1.0)), h = rkH(i + vec3(0.0, 1.0, 1.0)), k = rkH(i + vec3(1.0, 1.0, 1.0));
  float k1 = b - a, k2 = c - a, k3 = e - a, k4 = a - b - c + d, k5 = a - c - e + h, k6 = a - b - e + g, k7 = -a + b + c - d + e - g - h + k;
  return vec4(a + k1 * u.x + k2 * u.y + k3 * u.z + k4 * u.x * u.y + k5 * u.y * u.z + k6 * u.z * u.x + k7 * u.x * u.y * u.z,
              du * vec3(k1 + k4 * u.y + k6 * u.z + k7 * u.y * u.z, k2 + k5 * u.z + k4 * u.x + k7 * u.z * u.x, k3 + k6 * u.x + k5 * u.y + k7 * u.x * u.y));
}
vec4 rkFD(vec3 p) {
  vec4 a = rkND(p), b = rkND(p * 2.03 + 3.1), c = rkND(p * 4.01 + 7.7);
  return vec4(a.x * 0.5 + b.x * 0.3 + c.x * 0.2, a.yzw * 0.5 + b.yzw * (0.3 * 2.03) + c.yzw * (0.2 * 4.01));
}
float rkF(vec3 p) { return rkN(p) * 0.5 + rkN(p * 2.03 + 3.1) * 0.3 + rkN(p * 4.01 + 7.7) * 0.2; }
varying vec3 vRkEV;
varying vec3 vRkEC;
#ifdef ROCK_BOULDER
const float RK_EDGE = 0.16;
#else
const float RK_EDGE = 1.0;
#endif
float rkLine(float v, float wdt) { return 1.0 - smoothstep(wdt * 0.4, wdt, abs(v)); }
float rkCracks(vec3 w, float aa, float steep) {
  float m1 = steep > 0.0 ? smoothstep(0.48, 0.62, rkN(w * 0.09 + 40.0)) * steep : 0.0;
  float m2 = steep > 0.0 ? smoothstep(0.52, 0.66, rkN(w * 0.11 - 12.0)) * steep : 0.0;
  float m3 = smoothstep(0.62, 0.72, rkN(w * 0.15 + 9.0)) * (0.25 + 0.75 * steep);
  if (m3 > 0.0) m3 *= smoothstep(0.45, 0.6, rkN(w * 0.6 + 14.0));
  if (m1 + m2 + m3 <= 0.0) return 0.0;
  float tw = 0.45 + 0.9 * rkN(w * 0.35 + 61.0);
  float c1 = 0.0, c2 = 0.0, c3 = 0.0;
  if (m1 > 0.0) {
    float j = rkN(w * vec3(0.22, 0.045, 0.22) + 3.0) - 0.5, wd = 0.022 * tw + aa;
    if (abs(j) < wd + 0.01) c1 = rkLine(j + (rkN(w * 1.7) - 0.5) * 0.02, wd) * m1;
  }
  if (m2 > 0.0) {
    float j2 = rkN(w * vec3(0.16, 0.04, 0.3) + 17.0) - 0.5, wd = 0.012 * tw + aa;
    if (abs(j2) < wd + 0.01) c2 = rkLine(j2 + (rkN(w * 1.9 + 5.0) - 0.5) * 0.02, wd) * m2;
  }
  if (m3 > 0.0) {
    float b = sin(dot(w, vec3(0.42, 1.0, 0.27)) * 0.62 + rkF(w * 0.06) * 1.6 + floor(rkN(w * 0.35 + 21.0) * 4.0) * 0.5 + (rkN(w * 2.1) - 0.5) * 0.06);
    c3 = rkLine(b, (0.035 + aa * 3.0) * tw) * m3;
  }
  return max(max(c1, c2 * 0.85), c3 * 0.7);
}
float rkErode(vec3 w, float f0) {
  float e = f0 + (rkN(w * 2.4 + 4.0) - 0.5) * 0.12;
  if (e <= 0.46) return 0.0;
  float cell = 1.0 - abs(rkN(w * 1.3 + 8.0) * 2.0 - 1.0);
  return smoothstep(0.46, 0.72, e) * (0.6 + 0.4 * cell);
}
vec4 rkErodeD(vec3 w) {
  vec4 a = rkFD(w * 0.42 + 50.0), b = rkND(w * 2.4 + 4.0);
  float e = a.x + (b.x - 0.5) * 0.12, t = (e - 0.46) / 0.26;
  if (t <= 0.0) return vec4(0.0);
  vec3 de = a.yzw * 0.42 + b.yzw * (0.12 * 2.4);
  vec4 q = rkND(w * 1.3 + 8.0);
  float cl = 0.6 + 0.4 * (1.0 - abs(q.x * 2.0 - 1.0));
  vec3 dcl = -0.8 * 1.3 * sign(q.x * 2.0 - 1.0) * q.yzw;
  if (t >= 1.0) return vec4(cl, dcl);
  float sm = t * t * (3.0 - 2.0 * t);
  return vec4(sm * cl, de * (6.0 * t * (1.0 - t) / 0.26) * cl + dcl * sm);
}
vec2 rkEdges(vec3 w) {
  float dv = min(vRkEV.x, min(vRkEV.y, vRkEV.z)), dc = min(vRkEC.x, min(vRkEC.y, vRkEC.z));
  float chip = 0.0, dirt = 0.0;
  if (dv < RK_EDGE * 3.3) {
    float f = rkF(w * 1.3 + 70.0);
    float wob = max(0.0, (f - 0.3) * 4.2) + (rkN(w * 5.0) - 0.5) * 0.6;
    chip = 1.0 - smoothstep(RK_EDGE * wob * 0.85, RK_EDGE * wob, dv);
  }
  if (dc < RK_EDGE * 1.3) dirt = 1.0 - smoothstep(0.0, RK_EDGE * 1.3 * (0.4 + 0.6 * rkN(w * 1.1 + 90.0)), dc);
  return vec2(chip, dirt);
}
float rkEdgeCracks(vec3 w, float aa) {
  float dv = min(vRkEV.x, min(vRkEV.y, vRkEV.z));
  if (dv >= RK_EDGE * 3.0) return 0.0;
  float k = rkN(w * vec3(0.8, 0.3, 0.8) + 33.0) + (rkN(w * 3.3) - 0.5) * 0.05;
  return rkLine(k - 0.5, 0.03 + aa) * (1.0 - smoothstep(RK_EDGE * 0.8, RK_EDGE * 3.0, dv)) * smoothstep(0.4, 0.55, rkN(w * 0.4 + 2.0));
}
vec3 rockColor(vec3 base) {
  vec3 w = vRkW, nW = normalize(vRkN);
  float d = length(w - cameraPosition);
  float mid = smoothstep(600.0, 60.0, d), fine = smoothstep(80.0, 8.0, d), near = smoothstep(260.0, 30.0, d);
  float lum = dot(base, vec3(0.299, 0.587, 0.114));
#ifdef ROCK_BOULDER
  base = mix(base, vec3(lum) * vec3(1.07, 1.0, 0.86), 0.75);
  w *= 2.2;
#endif
  float big = rkF(w * 0.07);
  vec3 c = base * (0.9 + big * 0.2) * mix(vec3(1.04, 1.0, 0.94), vec3(0.95, 0.985, 1.03), smoothstep(0.35, 0.65, rkN(w * 0.031 + 5.0)));
  float band = sin(dot(w, vec3(0.42, 1.0, 0.27)) * 1.7 + rkF(w * 0.21) * 5.0);
  c *= 1.0 + band * 0.045 * mid;
  float vk = smoothstep(0.5, 0.62, rkN(w * 0.06 - 7.0)) * 0.22 * mid;
  if (vk > 0.0) {
    float vn = abs(sin(dot(w, vec3(0.42, 1.0, 0.27)) * 0.43 + rkF(w * 0.05) * 1.2));
    c = mix(c, vec3(0.93, 0.92, 0.89), (1.0 - smoothstep(0.0, 0.035, vn)) * vk);
  }
  if (fine > 0.0) c *= 1.0 + ((rkN(w * 2.6) - 0.5) * 0.05 + (rkN(w * 7.3 + 2.0) - 0.5) * 0.03) * fine;
  float steep = 1.0 - smoothstep(0.35, 0.75, nW.y);
  float ef = rkF(w * 0.42 + 50.0), er = rkErode(w, ef);
  c *= mix(1.0, 0.68, er * mid);
  c *= 1.0 + (1.0 - er) * smoothstep(0.35, 0.2, ef) * 0.06 * mid;
  float aa = length(fwidth(w)) * 0.05;
#ifdef ROCK_BOULDER
  float ecK = 0.25;
#else
  float ecK = 0.9;
#endif
  float cr = near > 0.0 ? max(rkCracks(w, aa, steep), rkEdgeCracks(w, aa) * ecK) * near : 0.0;
  c *= 1.0 - cr * 0.6;
  if (near > 0.0) c *= 1.0 + (rkCracks(w + vec3(0.12, 0.12, 0.0), aa * 3.0 + 0.02, steep) - cr) * 0.12 * near;
  vec2 ed = rkEdges(w);
  float edn = smoothstep(450.0, 40.0, d);
  c = mix(c, c * vec3(1.2, 1.17, 1.11), ed.x * edn);
  c *= 1.0 - (ed.x * (1.0 - ed.x)) * 0.7 * edn;
  c *= mix(1.0, 0.62, ed.y * edn);
  if (steep * mid > 0.0) {
    float streak = rkN(vec3(w.x * 0.8, w.y * 0.03, w.z * 0.8) + 31.0);
    c *= mix(1.0, 0.8, smoothstep(0.62, 0.86, streak) * steep * mid);
  }
  float up = (0.35 + 0.65 * smoothstep(0.0, 0.6, nW.y)) * (1.0 - cr) * (1.0 - ed.x);
  float lp = rkF(w * 0.33 + 11.0), spots = 0.6 + 0.4 * rkN(w * 3.1);
  c = mix(c, vec3(0.82, 0.58, 0.34) * (0.75 + lum * 0.4), smoothstep(0.6, 0.7, lp) * spots * up * 0.6);
  float lg = rkF(w * 0.26 - 23.0);
  c = mix(c, vec3(0.52, 0.56, 0.47) * (0.8 + lum * 0.4), smoothstep(0.58, 0.68, lg) * spots * up * 0.5);
  float wet = vRkW.y < 2.1 ? 1.0 - smoothstep(-0.1, 1.3 + rkN(w * 0.5) * 0.8, vRkW.y) : 0.0;
  c *= mix(1.0, 0.66, wet);
  c = mix(c, c * vec3(0.82, 0.95, 0.8), 1.0 - smoothstep(-1.2, -0.2, vRkW.y));
  return c;
}
vec3 rockBump(vec3 n) {
  vec3 w = vRkW;
  float d = length(w - cameraPosition);
  float amp = smoothstep(220.0, 25.0, d);
  if (amp <= 0.0) return n;
#ifdef ROCK_BOULDER
  w *= 2.2;
#endif
  float near = smoothstep(260.0, 30.0, d), aa = length(fwidth(w)) * 0.05;
  float steep = 1.0 - smoothstep(0.35, 0.75, normalize(vRkN).y);
  const float e = 0.06;
  vec3 g = rkFD(w * 0.7).yzw * 0.7 + rkND(w * 3.0).yzw * (0.08 * 3.0) - rkErodeD(w).yzw * 0.55;
  if (near > 0.0) {
    float c0 = rkCracks(w, aa, steep);
    vec3 cg = vec3(rkCracks(w + vec3(e, 0.0, 0.0), aa, steep), rkCracks(w + vec3(0.0, e, 0.0), aa, steep), rkCracks(w + vec3(0.0, 0.0, e), aa, steep)) - c0;
    g -= cg / e * 0.12 * near;
  }
  float chip = rkEdges(w).x;
  if (chip > 0.0) {
  vec3 gc = vec3(rkN(w * 1.6 + vec3(e, 0.0, 0.0)), rkN(w * 1.6 + vec3(0.0, e, 0.0)), rkN(w * 1.6 + vec3(0.0, 0.0, e))) - rkN(w * 1.6);
  g += gc / e * chip * 1.8;
  }
  vec3 gv = (viewMatrix * vec4(g, 0.0)).xyz;
  gv -= dot(gv, n) * n;
  return normalize(n - gv * 0.1 * amp);
}
`;function g(r,i=58,a=.55,o=0){let s=r.attributes.position.array,c=r.attributes.normal?.array;if(r.index)return null;let l=r.attributes.position.count,u=new Float32Array(l*3),d=new t,f=new t,p=new t,m=new t;for(let e=0;e+2<l;e+=3){d.fromArray(s,e*3),f.fromArray(s,e*3+3),p.fromArray(s,e*3+6),m.subVectors(f,d).cross(p.sub(d));let t=m.length();m.normalize().multiplyScalar(t);for(let t=0;t<3;t++)m.toArray(u,(e+t)*3)}let h=e=>`${s[e*3].toFixed(3)},${s[e*3+1].toFixed(3)},${s[e*3+2].toFixed(3)}`,g=new Map;for(let e=0;e<l;e++){let t=h(e);(g.get(t)??g.set(t,[]).get(t)).push(e)}let _=Math.cos(n.degToRad(i)),v=new Float32Array(l*3),y=new t,b=new t,x=new t,S=new t;for(let e of g.values())for(let t of e){y.fromArray(u,t*3).normalize(),x.set(0,0,0);for(let t of e)b.fromArray(u,t*3),b.clone().normalize().dot(y)>=_&&x.add(b);x.normalize(),S.copy(c?b.fromArray(c,t*3):y),c&&(x.y+=S.y-y.y),S.lerp(x.normalize(),a),S.y+=o,S.normalize(),S.toArray(v,t*3)}return new e(v,3)}function _(r,i=25){let a=r.attributes.position.count,o=1e3,s=new Float32Array(a*3).fill(o),c=new Float32Array(a*3).fill(o);if(!r.index){let e=r.attributes.position.array,o=Math.floor(a/3),l=[],u=[],d=new t,f=new t,p=new t,m=t=>`${e[t*3].toFixed(3)},${e[t*3+1].toFixed(3)},${e[t*3+2].toFixed(3)}`,h=new Map;for(let n=0;n<o;n++){d.fromArray(e,n*9),f.fromArray(e,n*9+3),p.fromArray(e,n*9+6),l.push(new t().subVectors(f,d).cross(p.clone().sub(d)).normalize()),u.push(d.clone().add(f).add(p).divideScalar(3));let r=[m(n*3),m(n*3+1),m(n*3+2)];for(let e=0;e<3;e++){let t=[r[(e+1)%3],r[(e+2)%3]].sort().join(`|`);(h.get(t)??h.set(t,[]).get(t)).push([n,e])}}let g=Math.cos(n.degToRad(i)),_=new t;for(let t of h.values())if(t.length===2)for(let[n,r]of t){let[i]=t.find(([e])=>e!==n)??[];if(i===void 0||l[n].dot(l[i])>g)continue;let a=l[n].dot(_.subVectors(u[i],u[n]))<0;d.fromArray(e,(n*3+r)*3),f.fromArray(e,(n*3+(r+1)%3)*3),p.fromArray(e,(n*3+(r+2)%3)*3);let o=f.distanceTo(p);if(o<1e-6)continue;let m=f.clone().sub(d).cross(p.clone().sub(d)).length()/o,h=a?s:c;for(let e=0;e<3;e++)h[(n*3+e)*3+r]=e===r?m:0}}return{v:new e(s,3),c:new e(c,3)}}function v(e){if(e.userData.rockPatched)return;e.userData.rockPatched=!0;let t=e.onBeforeCompile,n=e.customProgramCacheKey?.()??``;e.onBeforeCompile=(n,i)=>{t?.call(e,n,i),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
#ifdef ROCK_LOOK
varying vec3 vRkW;
varying vec3 vRkN;
varying vec3 vRkEV;
varying vec3 vRkEC;
attribute vec3 rkEdgeV;
attribute vec3 rkEdgeC;
#endif
#ifdef ROCK_TEX
attribute vec3 rkBevel;
uniform sampler2D uRtShore;
uniform vec4 uRtShoreB;
varying vec3 vRtB;
varying float vRtG;
#endif`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
#ifdef ROCK_LOOK
{
  vec4 rkP = vec4(transformed, 1.0);
  vec3 rkNo = objectNormal;
  #ifdef USE_INSTANCING
    rkP = instanceMatrix * rkP;
    rkNo = mat3(instanceMatrix) * rkNo;
  #endif
  vRkW = (modelMatrix * rkP).xyz;
  vRkN = mat3(modelMatrix) * rkNo;
  vRkEV = rkEdgeV;
  vRkEC = rkEdgeC;
}
#ifdef ROCK_TEX
${l}
#endif
#endif`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
#ifdef ROCK_LOOK
`+h+`
#if defined(ROCK_WALL)
`+b+`
#elif defined(ROCK_TEX)
`+a+`
#endif
#endif`).replace(`#include <color_fragment>`,`#include <color_fragment>
#ifdef ROCK_LOOK
  #if defined(ROCK_WALL)
  diffuseColor.rgb = wallColor(diffuseColor.rgb);
  #elif defined(ROCK_TEX)
  diffuseColor.rgb = rockTexColor(diffuseColor.rgb);
  #else
  diffuseColor.rgb = rockColor(diffuseColor.rgb);
  #endif
#endif`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
#if defined(ROCK_LOOK) && defined(ROCK_BOULDER)
  reflectedLight.indirectDiffuse *= 1.35; // теневая сторона валуна светлее
#endif`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
#ifdef ROCK_LOOK
  #if defined(ROCK_WALL)
  normal = wallNormal(normal);
  #elif defined(ROCK_TEX)
  normal = rockTexNormal(normal);
  #else
  normal = rockBump(normal);
  #endif
#endif`),Object.assign(n.uniforms,d,f,{uSoftNoise:p()}),r(n,.42,null,.8)},e.customProgramCacheKey=()=>n+`|rocklook`}var y=null,b=`
varying vec3 vRtB;
varying float vRtG;
#define CLIFF_TEX
#define CLIFF_SOLID
${m}
${c}
vec3 wallColor(vec3 base) {
  clPrep(vRkW);
  #ifndef CLIFF_SKIN
    float sand = smoothstep(0.30, 0.45, (base.r - base.b) / max(base.r, 0.01));
    if (sand > 0.99) return softDetail(vRkW, base) * mix(0.72, 1.0, smoothstep(0.0, 0.5, vRkW.y));
  #endif
  vec3 c = cliffFace(vRkW, normalize(vRkN), base);
  float n = sdN(vRkW.xz * 0.9 + vRkW.y * 0.7), foot = (1.0 - smoothstep(0.1, 1.0 + 1.4 * n, vRtG)) * smoothstep(1.0, 2.2, vRkW.y);
  clGrad *= 1.0 - 0.6 * foot;
  return mix(c, mix(vec3(0.235, 0.195, 0.120), vec3(0.215, 0.200, 0.095), n), foot * 0.75);
}
vec3 wallNormal(vec3 n) {
  float dv = min(vRkEV.x, min(vRkEV.y, vRkEV.z)), w = 0.25 + 1.1 * sdN(vRkW.xz * 0.8 + vRkW.y * 0.9);
  vec3 b = vRtB + vRkN * 0.01;
  n = normalize(mix(n, normalize((viewMatrix * vec4(b, 0.0)).xyz), (1.0 - smoothstep(0.0, w, dv)) * 0.85));
  n = normalize(n - viewMatrix[1].xyz * 0.14);
  return cliffNormal(n);
}
`,x=e=>e!==i&&(!e.userData.rockLike||!!e.userData.rockUnit);function S(e){let t=t=>{if(!t.isMesh||e.meshes.has(t)||!(t.material===i||t.material?.userData?.rockLike||t.isInstancedMesh&&t.parent?.userData.rocks))return;e.meshes.add(t);let n=t.geometry;if(!n.userData.rockNormal&&n.attributes.normal&&(n.userData.rockNormal=t.material===i||t.material.userData.rockLike?g(n,58,.55):g(n,80,.5,.3)),!n.attributes.rkEdgeV){let e=_(n);n.setAttribute(`rkEdgeV`,e.v),n.setAttribute(`rkEdgeC`,e.c)}(x(t.material)?e.texWanted:e.wallWanted)&&!n.attributes.rkBevel&&n.setAttribute(`rkBevel`,o(n)),e.mats.add(t.material),e.on&&C(t,!0)};e.ctx.scene.traverse(t),e.ctx.details?.traverse(t)}function C(e,t){let n=e.geometry;t?n.userData.rockNormal&&n.attributes.normal!==n.userData.rockNormal&&(n.userData.rockPrev=n.attributes.normal,n.setAttribute(`normal`,n.userData.rockNormal)):n.userData.rockPrev&&n.attributes.normal===n.userData.rockNormal&&n.setAttribute(`normal`,n.userData.rockPrev)}function w(e,t){if(e.on!==t){e.on=t;for(let n of e.mats){if(v(n),t){if(n.userData.rockFlat??=n.flatShading,n.flatShading=!1,n.defines={...n.defines??{},ROCK_LOOK:``},x(n))n.defines.ROCK_BOULDER=``,e.tex?n.defines.ROCK_TEX=``:delete n.defines.ROCK_TEX;else if(e.tex&&e.wallWanted)n.defines.ROCK_TEX=n.defines.ROCK_WALL=``,n.userData.skinMap&&(n.defines.CLIFF_SKIN=``);else for(let e of[`ROCK_TEX`,`ROCK_WALL`,`CLIFF_SKIN`])delete n.defines[e]}else n.userData.rockFlat!==void 0&&(n.flatShading=n.userData.rockFlat,delete n.userData.rockFlat),n.defines&&(delete n.defines.ROCK_LOOK,delete n.defines.ROCK_BOULDER,delete n.defines.ROCK_TEX,delete n.defines.ROCK_WALL,delete n.defines.CLIFF_SKIN);n.needsUpdate=!0}for(let n of e.meshes)C(n,t)}}function T(e,t){e.tex!==t&&(e.tex=t,e.on&&(e.on=!1,w(e,!0)))}async function E(e){let t=!!e.layers?.has(`rockTex`)&&!!e.water?.shore,n=t&&await s(e).then(()=>!0,e=>(console.warn(`текстуры камня не загрузились`,e),!1)),r=n&&!!e.layers?.has(`cliffTex`)&&await u(e).then(()=>!0,()=>!1);y={ctx:e,meshes:new Set,mats:new Set,on:!1,scanT:0,tex:n,texWanted:t,wallWanted:r},S(y),w(y,e.quality?.()!==`low`),globalThis.__rockLook={state:A,tex:e=>y&&T(y,e),force:e=>{y&&(y.force=e,w(y,e??y.ctx.quality?.()!==`low`))}}}function D(e){if(!y)return;if((y.scanT-=e)<=0){y.scanT=4;let e=y.mats.size;S(y),y.on&&y.mats.size!==e&&(y.on=!1,w(y,!0))}let t=y.force??y.ctx.quality?.()!==`low`;t!==y.on&&w(y,t)}function O(){if(!y)return;let e=y.mats.size;S(y),y.on&&y.mats.size!==e&&(y.on=!1,w(y,!0))}function k(){y&&=(w(y,!1),null)}function A(){return y?{on:y.on,tex:y.tex,wall:y.wallWanted,meshes:y.meshes.size,mats:y.mats.size}:null}export{_ as edgeAttributes,E as rockLookEnter,k as rockLookExit,O as rockLookRescan,A as rockLookState,D as rockLookUpdate,g as softEdgeNormals};