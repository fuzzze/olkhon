import{Tt as e,V as t,hn as n}from"./achievements-CLJcEuwb.js";import{a as r}from"./main-BGMNQM3-.js";var i=`
varying vec3 vRkW;
varying vec3 vRkN;
float rkH(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float rkN(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(rkH(i), rkH(i + vec3(1.0, 0.0, 0.0)), f.x), mix(rkH(i + vec3(0.0, 1.0, 0.0)), rkH(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
             mix(mix(rkH(i + vec3(0.0, 0.0, 1.0)), rkH(i + vec3(1.0, 0.0, 1.0)), f.x), mix(rkH(i + vec3(0.0, 1.0, 1.0)), rkH(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z);
}
float rkF(vec3 p) { return rkN(p) * 0.5 + rkN(p * 2.03 + 3.1) * 0.3 + rkN(p * 4.01 + 7.7) * 0.2; }
vec3 rockColor(vec3 base) {
  vec3 w = vRkW, nW = normalize(vRkN);
  float d = length(w - cameraPosition);
  float mid = smoothstep(600.0, 60.0, d), fine = smoothstep(80.0, 8.0, d);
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
  float streak = rkN(vec3(w.x * 0.8, w.y * 0.03, w.z * 0.8) + 31.0);
  c *= mix(1.0, 0.8, smoothstep(0.62, 0.86, streak) * steep * mid);
  float up = 0.35 + 0.65 * smoothstep(0.0, 0.6, nW.y);
  float lp = rkF(w * 0.33 + 11.0), spots = 0.6 + 0.4 * rkN(w * 3.1);
  c = mix(c, vec3(0.82, 0.58, 0.34) * (0.75 + lum * 0.4), smoothstep(0.6, 0.7, lp) * spots * up * 0.6);
  float lg = rkF(w * 0.26 - 23.0);
  c = mix(c, vec3(0.52, 0.56, 0.47) * (0.8 + lum * 0.4), smoothstep(0.58, 0.68, lg) * spots * up * 0.5);
  float wet = 1.0 - smoothstep(-0.1, 1.3 + rkN(w * 0.5) * 0.8, vRkW.y);
  c *= mix(1.0, 0.66, wet);
  c = mix(c, c * vec3(0.82, 0.95, 0.8), 1.0 - smoothstep(-1.2, -0.2, vRkW.y));
  return c;
}
vec3 rockBump(vec3 n) {
  vec3 w = vRkW;
  float d = length(w - cameraPosition);
  float amp = smoothstep(220.0, 25.0, d);
  if (amp <= 0.0) return n;
  const float e = 0.08;
  float h0 = rkF(w * 0.7) + rkN(w * 3.0) * 0.08;
  vec3 g = vec3(rkF((w + vec3(e, 0.0, 0.0)) * 0.7) + rkN((w + vec3(e, 0.0, 0.0)) * 3.0) * 0.08,
                rkF((w + vec3(0.0, e, 0.0)) * 0.7) + rkN((w + vec3(0.0, e, 0.0)) * 3.0) * 0.08,
                rkF((w + vec3(0.0, 0.0, e)) * 0.7) + rkN((w + vec3(0.0, 0.0, e)) * 3.0) * 0.08) - h0;
  g /= e;
  vec3 gv = (viewMatrix * vec4(g, 0.0)).xyz;
  gv -= dot(gv, n) * n;
  return normalize(n - gv * 0.1 * amp);
}
`;function a(r,i=58,a=.55,o=0){let s=r.attributes.position.array,c=r.attributes.normal?.array;if(r.index)return null;let l=r.attributes.position.count,u=new Float32Array(l*3),d=new n,f=new n,p=new n,m=new n;for(let e=0;e+2<l;e+=3){d.fromArray(s,e*3),f.fromArray(s,e*3+3),p.fromArray(s,e*3+6),m.subVectors(f,d).cross(p.sub(d));let t=m.length();m.normalize().multiplyScalar(t);for(let t=0;t<3;t++)m.toArray(u,(e+t)*3)}let h=e=>`${s[e*3].toFixed(3)},${s[e*3+1].toFixed(3)},${s[e*3+2].toFixed(3)}`,g=new Map;for(let e=0;e<l;e++){let t=h(e);(g.get(t)??g.set(t,[]).get(t)).push(e)}let _=Math.cos(e.degToRad(i)),v=new Float32Array(l*3),y=new n,b=new n,x=new n,S=new n;for(let e of g.values())for(let t of e){y.fromArray(u,t*3).normalize(),x.set(0,0,0);for(let t of e)b.fromArray(u,t*3),b.clone().normalize().dot(y)>=_&&x.add(b);x.normalize(),S.copy(c?b.fromArray(c,t*3):y),c&&(x.y+=S.y-y.y),S.lerp(x.normalize(),a),S.y+=o,S.normalize(),S.toArray(v,t*3)}return new t(v,3)}function o(e){if(e.userData.rockPatched)return;e.userData.rockPatched=!0;let t=e.onBeforeCompile,n=e.customProgramCacheKey?.()??``;e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
#ifdef ROCK_LOOK
varying vec3 vRkW;
varying vec3 vRkN;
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
}
#endif`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
#ifdef ROCK_LOOK
`+i+`
#endif`).replace(`#include <color_fragment>`,`#include <color_fragment>
#ifdef ROCK_LOOK
  diffuseColor.rgb = rockColor(diffuseColor.rgb);
#endif`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
#if defined(ROCK_LOOK) && defined(ROCK_BOULDER)
  reflectedLight.indirectDiffuse *= 1.35; // теневая сторона валуна светлее
#endif`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
#ifdef ROCK_LOOK
  normal = rockBump(normal);
#endif`)},e.customProgramCacheKey=()=>n+`|rocklook`}var s=null;function c(e){let t=t=>{if(!t.isMesh||e.meshes.has(t)||!(t.material===r||t.isInstancedMesh&&t.parent?.userData.rocks))return;e.meshes.add(t);let n=t.geometry;!n.userData.rockNormal&&n.attributes.normal&&(n.userData.rockNormal=t.material===r?a(n,58,.55):a(n,80,.5,.3)),e.mats.add(t.material),e.on&&l(t,!0)};e.ctx.scene.traverse(t),e.ctx.details?.traverse(t)}function l(e,t){let n=e.geometry;t?n.userData.rockNormal&&n.attributes.normal!==n.userData.rockNormal&&(n.userData.rockPrev=n.attributes.normal,n.setAttribute(`normal`,n.userData.rockNormal)):n.userData.rockPrev&&n.attributes.normal===n.userData.rockNormal&&n.setAttribute(`normal`,n.userData.rockPrev)}function u(e,t){if(e.on!==t){e.on=t;for(let n of e.mats)o(n),t?(n.userData.rockFlat??=n.flatShading,n.flatShading=!1,n.defines={...n.defines??{},ROCK_LOOK:``},n!==r&&(n.defines.ROCK_BOULDER=``)):(n.userData.rockFlat!==void 0&&(n.flatShading=n.userData.rockFlat,delete n.userData.rockFlat),n.defines&&(delete n.defines.ROCK_LOOK,delete n.defines.ROCK_BOULDER)),n.needsUpdate=!0;for(let n of e.meshes)l(n,t)}}function d(e){s={ctx:e,meshes:new Set,mats:new Set,on:!1,scanT:0},c(s),u(s,e.quality?.()!==`low`),globalThis.__rockLook={state:m,force:e=>{s&&(s.force=e,u(s,e??s.ctx.quality?.()!==`low`))}}}function f(e){if(!s)return;if((s.scanT-=e)<=0){s.scanT=4;let e=s.mats.size;c(s),s.on&&s.mats.size!==e&&(s.on=!1,u(s,!0))}let t=s.force??s.ctx.quality?.()!==`low`;t!==s.on&&u(s,t)}function p(){s&&=(u(s,!1),null)}function m(){return s?{on:s.on,meshes:s.meshes.size,mats:s.mats.size}:null}export{d as rockLookEnter,p as rockLookExit,m as rockLookState,f as rockLookUpdate,a as softEdgeNormals};