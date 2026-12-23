import{Ft as e,G as t,On as n}from"./achievements-Bcgrq0Nj.js";import{K as r,a as i}from"./main-T63uerKU.js";var a=`
varying vec3 vRkW;
varying vec3 vRkN;
float rkH(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float rkN(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(rkH(i), rkH(i + vec3(1.0, 0.0, 0.0)), f.x), mix(rkH(i + vec3(0.0, 1.0, 0.0)), rkH(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
             mix(mix(rkH(i + vec3(0.0, 0.0, 1.0)), rkH(i + vec3(1.0, 0.0, 1.0)), f.x), mix(rkH(i + vec3(0.0, 1.0, 1.0)), rkH(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z);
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
  float tw = 0.45 + 0.9 * rkN(w * 0.35 + 61.0);
  float j = rkN(w * vec3(0.22, 0.045, 0.22) + 3.0) + (rkN(w * 1.7) - 0.5) * 0.02;
  float c1 = rkLine(j - 0.5, 0.022 * tw + aa) * smoothstep(0.48, 0.62, rkN(w * 0.09 + 40.0)) * steep;
  float j2 = rkN(w * vec3(0.16, 0.04, 0.3) + 17.0) + (rkN(w * 1.9 + 5.0) - 0.5) * 0.02;
  float c2 = rkLine(j2 - 0.5, 0.012 * tw + aa) * smoothstep(0.52, 0.66, rkN(w * 0.11 - 12.0)) * steep;
  float b = sin(dot(w, vec3(0.42, 1.0, 0.27)) * 0.62 + rkF(w * 0.06) * 1.6 + floor(rkN(w * 0.35 + 21.0) * 4.0) * 0.5 + (rkN(w * 2.1) - 0.5) * 0.06);
  float c3 = rkLine(b, (0.035 + aa * 3.0) * tw) * smoothstep(0.62, 0.72, rkN(w * 0.15 + 9.0)) * smoothstep(0.45, 0.6, rkN(w * 0.6 + 14.0)) * (0.25 + 0.75 * steep);
  return max(max(c1, c2 * 0.85), c3 * 0.7);
}
float rkErode(vec3 w) {
  float e = rkF(w * 0.42 + 50.0) + (rkN(w * 2.4 + 4.0) - 0.5) * 0.12;
  float cell = 1.0 - abs(rkN(w * 1.3 + 8.0) * 2.0 - 1.0);
  return smoothstep(0.46, 0.72, e) * (0.6 + 0.4 * cell);
}
vec2 rkEdges(vec3 w) {
  float dv = min(vRkEV.x, min(vRkEV.y, vRkEV.z)), dc = min(vRkEC.x, min(vRkEC.y, vRkEC.z));
  float f = rkF(w * 1.3 + 70.0);
  float wob = max(0.0, (f - 0.3) * 4.2) + (rkN(w * 5.0) - 0.5) * 0.6;
  float chip = 1.0 - smoothstep(RK_EDGE * wob * 0.85, RK_EDGE * wob, dv);
  float dirt = 1.0 - smoothstep(0.0, RK_EDGE * 1.3 * (0.4 + 0.6 * rkN(w * 1.1 + 90.0)), dc);
  return vec2(chip, dirt);
}
float rkEdgeCracks(vec3 w, float aa) {
  float dv = min(vRkEV.x, min(vRkEV.y, vRkEV.z));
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
  float vn = abs(sin(dot(w, vec3(0.42, 1.0, 0.27)) * 0.43 + rkF(w * 0.05) * 1.2));
  c = mix(c, vec3(0.93, 0.92, 0.89), (1.0 - smoothstep(0.0, 0.035, vn)) * smoothstep(0.5, 0.62, rkN(w * 0.06 - 7.0)) * 0.22 * mid);
  c *= 1.0 + ((rkN(w * 2.6) - 0.5) * 0.05 + (rkN(w * 7.3 + 2.0) - 0.5) * 0.03) * fine;
  float steep = 1.0 - smoothstep(0.35, 0.75, nW.y);
  float er = rkErode(w);
  c *= mix(1.0, 0.68, er * mid);
  c *= 1.0 + (1.0 - er) * smoothstep(0.35, 0.2, rkF(w * 0.42 + 50.0)) * 0.06 * mid;
  float aa = length(fwidth(w)) * 0.05;
#ifdef ROCK_BOULDER
  float ecK = 0.25;
#else
  float ecK = 0.9;
#endif
  float cr = max(rkCracks(w, aa, steep), rkEdgeCracks(w, aa) * ecK) * near;
  c *= 1.0 - cr * 0.6;
  c *= 1.0 + (rkCracks(w + vec3(0.12, 0.12, 0.0), aa * 3.0 + 0.02, steep) - cr) * 0.12 * near;
  vec2 ed = rkEdges(w);
  float edn = smoothstep(450.0, 40.0, d);
  c = mix(c, c * vec3(1.2, 1.17, 1.11), ed.x * edn);
  c *= 1.0 - (ed.x * (1.0 - ed.x)) * 0.7 * edn;
  c *= mix(1.0, 0.62, ed.y * edn);
  float streak = rkN(vec3(w.x * 0.8, w.y * 0.03, w.z * 0.8) + 31.0);
  c *= mix(1.0, 0.8, smoothstep(0.62, 0.86, streak) * steep * mid);
  float up = (0.35 + 0.65 * smoothstep(0.0, 0.6, nW.y)) * (1.0 - cr) * (1.0 - ed.x);
  float lp = rkF(w * 0.33 + 11.0), spots = 0.6 + 0.4 * rkN(w * 3.1);
  c = mix(c, vec3(0.82, 0.58, 0.34) * (0.75 + lum * 0.4), smoothstep(0.6, 0.7, lp) * spots * up * 0.6);
  float lg = rkF(w * 0.26 - 23.0);
  c = mix(c, vec3(0.52, 0.56, 0.47) * (0.8 + lum * 0.4), smoothstep(0.58, 0.68, lg) * spots * up * 0.5);
  float wet = 1.0 - smoothstep(-0.1, 1.3 + rkN(w * 0.5) * 0.8, vRkW.y);
  c *= mix(1.0, 0.66, wet);
  c = mix(c, c * vec3(0.82, 0.95, 0.8), 1.0 - smoothstep(-1.2, -0.2, vRkW.y));
  return c;
}
float rkHeight(vec3 w, float aa, float near, float steep) {
  return rkF(w * 0.7) + rkN(w * 3.0) * 0.08 - rkErode(w) * 0.55 - rkCracks(w, aa, steep) * 0.12 * near;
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
  float h0 = rkHeight(w, aa, near, steep);
  vec3 g = vec3(rkHeight(w + vec3(e, 0.0, 0.0), aa, near, steep), rkHeight(w + vec3(0.0, e, 0.0), aa, near, steep), rkHeight(w + vec3(0.0, 0.0, e), aa, near, steep)) - h0;
  g /= e;
  float chip = rkEdges(w).x;
  vec3 gc = vec3(rkN(w * 1.6 + vec3(e, 0.0, 0.0)), rkN(w * 1.6 + vec3(0.0, e, 0.0)), rkN(w * 1.6 + vec3(0.0, 0.0, e))) - rkN(w * 1.6);
  g += gc / e * chip * 1.8;
  vec3 gv = (viewMatrix * vec4(g, 0.0)).xyz;
  gv -= dot(gv, n) * n;
  return normalize(n - gv * 0.1 * amp);
}
`;function o(r,i=58,a=.55,o=0){let s=r.attributes.position.array,c=r.attributes.normal?.array;if(r.index)return null;let l=r.attributes.position.count,u=new Float32Array(l*3),d=new n,f=new n,p=new n,m=new n;for(let e=0;e+2<l;e+=3){d.fromArray(s,e*3),f.fromArray(s,e*3+3),p.fromArray(s,e*3+6),m.subVectors(f,d).cross(p.sub(d));let t=m.length();m.normalize().multiplyScalar(t);for(let t=0;t<3;t++)m.toArray(u,(e+t)*3)}let h=e=>`${s[e*3].toFixed(3)},${s[e*3+1].toFixed(3)},${s[e*3+2].toFixed(3)}`,g=new Map;for(let e=0;e<l;e++){let t=h(e);(g.get(t)??g.set(t,[]).get(t)).push(e)}let _=Math.cos(e.degToRad(i)),v=new Float32Array(l*3),y=new n,b=new n,x=new n,S=new n;for(let e of g.values())for(let t of e){y.fromArray(u,t*3).normalize(),x.set(0,0,0);for(let t of e)b.fromArray(u,t*3),b.clone().normalize().dot(y)>=_&&x.add(b);x.normalize(),S.copy(c?b.fromArray(c,t*3):y),c&&(x.y+=S.y-y.y),S.lerp(x.normalize(),a),S.y+=o,S.normalize(),S.toArray(v,t*3)}return new t(v,3)}function s(r,i=25){let a=r.attributes.position.count,o=1e3,s=new Float32Array(a*3).fill(o),c=new Float32Array(a*3).fill(o);if(!r.index){let t=r.attributes.position.array,o=Math.floor(a/3),l=[],u=[],d=new n,f=new n,p=new n,m=e=>`${t[e*3].toFixed(3)},${t[e*3+1].toFixed(3)},${t[e*3+2].toFixed(3)}`,h=new Map;for(let e=0;e<o;e++){d.fromArray(t,e*9),f.fromArray(t,e*9+3),p.fromArray(t,e*9+6),l.push(new n().subVectors(f,d).cross(p.clone().sub(d)).normalize()),u.push(d.clone().add(f).add(p).divideScalar(3));let r=[m(e*3),m(e*3+1),m(e*3+2)];for(let t=0;t<3;t++){let n=[r[(t+1)%3],r[(t+2)%3]].sort().join(`|`);(h.get(n)??h.set(n,[]).get(n)).push([e,t])}}let g=Math.cos(e.degToRad(i)),_=new n;for(let e of h.values())if(e.length===2)for(let[n,r]of e){let[i]=e.find(([e])=>e!==n)??[];if(i===void 0||l[n].dot(l[i])>g)continue;let a=l[n].dot(_.subVectors(u[i],u[n]))<0;d.fromArray(t,(n*3+r)*3),f.fromArray(t,(n*3+(r+1)%3)*3),p.fromArray(t,(n*3+(r+2)%3)*3);let o=f.distanceTo(p);if(o<1e-6)continue;let m=f.clone().sub(d).cross(p.clone().sub(d)).length()/o,h=a?s:c;for(let e=0;e<3;e++)h[(n*3+e)*3+r]=e===r?m:0}}return{v:new t(s,3),c:new t(c,3)}}function c(e){if(e.userData.rockPatched)return;e.userData.rockPatched=!0;let t=e.onBeforeCompile,n=e.customProgramCacheKey?.()??``;e.onBeforeCompile=(n,i)=>{t?.call(e,n,i),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
#ifdef ROCK_LOOK
varying vec3 vRkW;
varying vec3 vRkN;
varying vec3 vRkEV;
varying vec3 vRkEC;
attribute vec3 rkEdgeV;
attribute vec3 rkEdgeC;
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
#endif`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
#ifdef ROCK_LOOK
`+a+`
#endif`).replace(`#include <color_fragment>`,`#include <color_fragment>
#ifdef ROCK_LOOK
  diffuseColor.rgb = rockColor(diffuseColor.rgb);
#endif`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
#if defined(ROCK_LOOK) && defined(ROCK_BOULDER)
  reflectedLight.indirectDiffuse *= 1.35; // теневая сторона валуна светлее
#endif`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
#ifdef ROCK_LOOK
  normal = rockBump(normal);
#endif`),r(n,.42,null,.8)},e.customProgramCacheKey=()=>n+`|rocklook`}var l=null;function u(e){let t=t=>{if(!t.isMesh||e.meshes.has(t)||!(t.material===i||t.material?.userData?.rockLike||t.isInstancedMesh&&t.parent?.userData.rocks))return;e.meshes.add(t);let n=t.geometry;if(!n.userData.rockNormal&&n.attributes.normal&&(n.userData.rockNormal=t.material===i||t.material.userData.rockLike?o(n,58,.55):o(n,80,.5,.3)),!n.attributes.rkEdgeV){let e=s(n);n.setAttribute(`rkEdgeV`,e.v),n.setAttribute(`rkEdgeC`,e.c)}e.mats.add(t.material),e.on&&d(t,!0)};e.ctx.scene.traverse(t),e.ctx.details?.traverse(t)}function d(e,t){let n=e.geometry;t?n.userData.rockNormal&&n.attributes.normal!==n.userData.rockNormal&&(n.userData.rockPrev=n.attributes.normal,n.setAttribute(`normal`,n.userData.rockNormal)):n.userData.rockPrev&&n.attributes.normal===n.userData.rockNormal&&n.setAttribute(`normal`,n.userData.rockPrev)}function f(e,t){if(e.on!==t){e.on=t;for(let n of e.mats)c(n),t?(n.userData.rockFlat??=n.flatShading,n.flatShading=!1,n.defines={...n.defines??{},ROCK_LOOK:``},n!==i&&(!n.userData.rockLike||n.userData.rockUnit)&&(n.defines.ROCK_BOULDER=``)):(n.userData.rockFlat!==void 0&&(n.flatShading=n.userData.rockFlat,delete n.userData.rockFlat),n.defines&&(delete n.defines.ROCK_LOOK,delete n.defines.ROCK_BOULDER)),n.needsUpdate=!0;for(let n of e.meshes)d(n,t)}}function p(e){l={ctx:e,meshes:new Set,mats:new Set,on:!1,scanT:0},u(l),f(l,e.quality?.()!==`low`),globalThis.__rockLook={state:_,force:e=>{l&&(l.force=e,f(l,e??l.ctx.quality?.()!==`low`))}}}function m(e){if(!l)return;if((l.scanT-=e)<=0){l.scanT=4;let e=l.mats.size;u(l),l.on&&l.mats.size!==e&&(l.on=!1,f(l,!0))}let t=l.force??l.ctx.quality?.()!==`low`;t!==l.on&&f(l,t)}function h(){if(!l)return;let e=l.mats.size;u(l),l.on&&l.mats.size!==e&&(l.on=!1,f(l,!0))}function g(){l&&=(f(l,!1),null)}function _(){return l?{on:l.on,meshes:l.meshes.size,mats:l.mats.size}:null}export{s as edgeAttributes,p as rockLookEnter,g as rockLookExit,h as rockLookRescan,_ as rockLookState,m as rockLookUpdate,o as softEdgeNormals};