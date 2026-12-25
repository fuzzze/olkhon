import{t as e}from"./rolldown-runtime-DK3Fl9T5.js";import{A as t,Hn as n,Rn as r,U as i,Wi as a,ft as o,io as s,ro as c,tr as l,zi as u}from"./three.core-BF58tRDi.js";import{t as d}from"./config-Dnv2z4bw.js";import{f,p}from"./main-Dwkm9Liq.js";import{n as m}from"./noise-EblY29bR.js";function h(){let e=1024,t=new Uint8Array(e*e);for(let n=0;n<e;n++)for(let r=0;r<e;r++)t[n*e+r]=Math.round(m(r-512,n-512)*255);let n=new o(t,e,e,u);return n.wrapS=n.wrapT=a,n.magFilter=n.minFilter=r,n.needsUpdate=!0,n}function g(){let e=new Uint8Array(262144),t=e=>e*e*(3-2*e),i=(e,n,r,i)=>{let a=e/512*r,o=n/512*r,s=Math.floor(a),c=Math.floor(o),l=t(a-s),u=t(o-c),d=(e,t)=>m(e%r+i,t%r-i);return(d(s,c)*(1-l)+d(s+1,c)*l)*(1-u)+(d(s,c+1)*(1-l)+d(s+1,c+1)*l)*u};for(let t=0;t<512;t++)for(let n=0;n<512;n++)e[t*512+n]=Math.round((i(n,t,50,1e3)*.45+i(n,t,110,2e3)*.3+i(n,t,256,3e3)*.25)*255);let s=new o(e,512,512,u);return s.wrapS=s.wrapT=a,s.magFilter=r,s.minFilter=n,s.generateMipmaps=!0,s.anisotropy=8,s.needsUpdate=!0,s}var _={value:null},v={value:null},y={value:new s(0,0,72,48)};function b(e){_.value??=h(),e.uniforms.uBioN=_,v.value??=g(),e.uniforms.uBioG=v}var x=`
#ifdef GRASS_CARPET
uniform sampler2D uBioN, uBioG;
float bN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return textureLod(uBioN, (i + f + 512.5) / 1024.0, 0.0).r; }
float bF(vec2 p) { return (bN(p) * 2.0 + bN(p * 2.0)) / 3.0; }
vec3 grassCarpet(vec3 wp, vec3 raw, vec3 base, vec3 V, vec3 L, float up) {
  float gr = raw.g / max(raw.r, 1e-3);
  float steppe = (1.0 - smoothstep(0.26, 0.36, raw.b / max(raw.r, 1e-3))) * (1.0 - smoothstep(2.05, 2.35, gr)) * smoothstep(0.76, 0.86, up) * smoothstep(0.5, 1.5, wp.y);
  if (steppe <= 0.0) return base;
  float d = length(wp - cameraPosition);
  float dens = smoothstep(0.36, 0.6, bF(wp.xz / 21.0 + vec2(31.7, -12.3))) * 0.65 + 0.35;
  float e = 0.03 + min(0.1, (fwidth(wp.x) + fwidth(wp.z)) * 0.01);
  float stipa = smoothstep(0.42 - e, 0.42 + e, bF(wp.xz / 26.0 + vec2(-5.3, 8.1)));
  float green = smoothstep(1.0, 1.16, gr);
  float pS = stipa * (0.55 * dens + 0.15) * (1.0 - green), pG = mix((1.0 - stipa) * 0.18, min(1.0, dens + 0.1), green);
  float occ = (0.4 + 0.6 * (1.0 - exp(-0.3 * length(V.xz) / max(abs(V.y), 0.01)))) * mix(0.35, 1.0, smoothstep(10.0, 55.0, d));
  float m = (texture2D(uBioG, wp.xz / 48.0).r + texture2D(uBioG, mat2(0.8, 0.6, -0.6, 0.8) * wp.xz / 131.0).r - 1.0) * 3.2 * (1.0 - smoothstep(250.0, 900.0, d));
  float cS = clamp(1.25 * pS * occ * (1.0 + m), 0.0, 1.0), cG = clamp(1.25 * pG * occ * (1.0 + m), 0.0, 1.0), c = cS + cG;
  if (c <= 0.0) return base;
  float tB = pow(clamp(dot(V, L), 0.0, 1.0), 3.0), tW = 0.5 + 0.5 * L.y;
  vec3 ex = 1.0 + vec3(1.15, 1.2, 0.75) * (tB * 0.5 + tW * 0.15) * 0.7 / max(L.y, 0.4);
  vec3 tS = mix(base, vec3(0.693, 0.723, 0.552), 0.27) * 1.05, tG = base * 1.12;
  return mix(base, (tS * cS + tG * cG) / c * ex, min(c, 1.0) * steppe);
}
#endif
`,S=`
  #if defined(GRASS_CARPET) && NUM_DIR_LIGHTS > 0
    diffuseColor.rgb = grassCarpet(vWorldPosCS, rawC, diffuseColor.rgb, normalize(vWorldPosCS - cameraPosition),
      normalize((vec4(directionalLights[0].direction, 0.0) * viewMatrix).xyz), abs(normalize((vec4(vNormal, 0.0) * viewMatrix).xyz).y));
  #endif`;function C(e,t){for(let n of[`terrain`,`far-terrain`]){let r=e.getObjectByName(n),i=r?.material??r?.children[0]?.material;i&&i.defines?.GRASS_CARPET!==void 0!==t&&(i.defines??={},t?i.defines.GRASS_CARPET=``:delete i.defines.GRASS_CARPET,i.needsUpdate=!0)}}function w(e,t,n=null){let r=e.onBeforeCompile,i=e.customProgramCacheKey?.()??``;e.onBeforeCompile=(i,a)=>{r?.call(e,i,a),i.uniforms.uBioThin=y,i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
uniform vec4 uBioThin;`).replace(`#include <morphtarget_vertex>`,`{
  vec3 rp = instanceMatrix[3].xyz;
  float lim = uBioThin.${t?`w`:`z`} * mix(0.45, 1.0, fract(dot(rp.xz, vec2(0.7548777, 0.5698403)) * 3.7));
  transformed *= 1.0 - smoothstep(lim - 12.0, lim, distance(rp.xz, uBioThin.xy));
}
#include <morphtarget_vertex>`),n?.(i)},e.customProgramCacheKey=()=>i+`|thin`+(t?`-c`:``)+(n?`-d`:``)}var T=e({addSoftDetail:()=>O,softWorldEnter:()=>B,softWorldExit:()=>V,softWorldUpdate:()=>R});function E(){let e=new Uint8Array(65536),t=e=>e-Math.floor(e);for(let n=0;n<256;n++)for(let r=0;r<256;r++){let i=t(r*.1031),a=t(n*.103),o=i*(a+33.33)+a*(i+33.33);i+=o,a+=o,e[n*256+r]=Math.round(t((i+a)*i)*255)}let n=new o(e,256,256,u);return n.wrapS=n.wrapT=a,n.magFilter=n.minFilter=r,n.needsUpdate=!0,n}var D={value:null};function O(e){e.uniforms.uSoftNoise=D,D.value??=E(),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+k).replace(`#include <alphamap_fragment>`,`diffuseColor.rgb = softDetail(vWorldPosCS, diffuseColor.rgb);
#include <alphamap_fragment>`)}var k=`
uniform sampler2D uSoftNoise;
float sdN(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return textureLod(uSoftNoise, (i + f + 0.5) / 256.0, 0.0).r;
}
vec3 softDetail(vec3 wp, vec3 base) {
  float d = length(wp - cameraPosition);
  float mid = smoothstep(700.0, 120.0, d), fine = smoothstep(140.0, 20.0, d);
  float n1 = sdN(wp.xz * 0.045);
  float n2 = sdN(wp.xz * 0.23 + 17.0);
  float n3 = sdN(wp.xz * 1.3 - 41.0);
  float n4 = sdN(wp.xz * 4.1 + 7.0);
  float k = 1.0 + (n1 - 0.5) * 0.26 + (n2 - 0.5) * 0.2 * mid + ((n3 - 0.5) * 0.22 + (n4 - 0.5) * 0.12) * fine;
  float g = smoothstep(0.02, 0.2, base.g);
  vec3 tint = mix(vec3(1.06, 1.0, 0.86), vec3(0.93, 1.04, 1.0), smoothstep(0.3, 0.7, sdN(wp.xz * 0.012 + 5.0)));
  return base * k * mix(vec3(1.0), tint, g);
}
`,A=`
#ifdef ROCK_FACE
float rkH1(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec2 rkH2(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
vec3 rkVor(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  float d1 = 9.0, d2 = 9.0; vec2 id = vec2(0.0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y)), o = rkH2(i + g);
    vec2 r = g + o - f;
    float d = dot(r, r);
    if (d < d1) { d2 = d1; d1 = d; id = i + g; } else if (d < d2) d2 = d;
  }
  d1 = sqrt(d1); d2 = sqrt(d2);
  return vec3(d1, d2 - d1, rkH1(id));
}
float rkFbm(vec2 p) { return sdN(p) * 0.5 + sdN(p * 2.07 + 5.3) * 0.3 + sdN(p * 4.3 - 2.1) * 0.2; }
vec3 rockTex(float u, vec3 wp, float yy, float mid, float fine) {
  vec2 p = vec2(u, wp.y * 1.15);
  vec2 q = p + vec2(rkFbm(p * 0.05), rkFbm(p * 0.05 + 17.0)) * 9.0;
  vec3 A = rkVor(q * 0.16);
  vec3 grey = vec3(0.21, 0.18, 0.145), light = vec3(0.41, 0.36, 0.3), dark = vec3(0.05, 0.042, 0.035);
  float f1 = rkFbm(q * 0.11 + 31.0);
  float tone = A.z * 0.25 + f1 * 0.6;
  vec3 c = mix(grey, light, tone);
  if (mid > 0.0) {
    vec2 q2 = q * 0.55 + vec2(rkFbm(q * 0.2 + 3.0), rkFbm(q * 0.2 - 3.0)) * 1.6;
    vec3 B = rkVor(q2);
    vec2 tA = rkH2(vec2(A.z * 91.7, 3.1)) * 2.0 - 1.0, tB = rkH2(vec2(B.z * 57.3, 8.9)) * 2.0 - 1.0;
    c *= 1.0 + 0.32 * (tA.x * 0.6 + tA.y * 0.8) * mid + 0.2 * (tB.x * 0.6 + tB.y * 0.8) * mid;
    float crA = (1.0 - smoothstep(0.0, 0.02 + 0.04 * rkFbm(q * 0.3), A.y)) * smoothstep(0.45, 0.7, rkFbm(q * 0.13 + 9.0));
    float crB = (1.0 - smoothstep(0.0, 0.05, B.y)) * smoothstep(0.5, 0.72, rkFbm(q2 * 0.45 + 4.0));
    float crC = 0.0;
    if (fine > 0.0) {
      vec3 Cc = rkVor(q2 * 2.6 + 11.0);
      crC = (1.0 - smoothstep(0.0, 0.07, Cc.y)) * smoothstep(0.55, 0.75, rkFbm(q2 * 1.1 - 6.0));
    }
    c = mix(c, dark, max(max(crA * 0.6, crB * 0.45) * mid, crC * 0.4 * fine));
  }
  c *= 0.78 + 0.44 * rkFbm(q * 0.045 + 13.0);
  if (mid > 0.0) {
    c *= 0.82 + 0.36 * rkFbm(p * 0.45 + 19.0) * mid + 0.18 * (1.0 - mid);
    c *= 1.0 + 0.07 * sin(yy * 0.7 + rkFbm(p * 0.03) * 9.0) * mid;
  }
  float lzone = smoothstep(0.6, 0.8, rkFbm(q * 0.04 + 29.0));
  float lspot = 0.45;
  if (fine > 0.0) {
    float f2 = rkFbm(p * 0.9 + 7.0);
    c *= 0.8 + 0.4 * mix(0.5, f2, fine);
    c *= 0.85 + 0.3 * mix(0.5, sdN(p * 6.1 + 3.0), fine);
    lspot = mix(0.45, step(0.6, sdN(p * 3.7 + 13.0)), fine);
  }
  c = mix(c, vec3(0.42, 0.17, 0.05), lzone * lspot * 0.4);
  return c;
}
vec3 rockFace(vec3 wp, vec3 nW, vec3 base) {
  float steep = 1.0 - smoothstep(0.72, 0.86, nW.y);
  if (steep <= 0.0) return base;
  float d = length(wp - cameraPosition);
  float mid = smoothstep(900.0, 160.0, d), fine = smoothstep(180.0, 25.0, d);
  float warp = sdN(wp.xz * 0.012) * 5.0 + sdN(wp.xz * 0.05 + 3.0) * 1.2 + sdN(wp.xz * 0.2 + 9.0) * 0.3;
  float yy = wp.y + warp + dot(wp.xz, vec2(0.035, 0.02));
  vec2 w = pow(abs(nW.xz) + 1e-3, vec2(4.0));
  w /= w.x + w.y;
  w = clamp((w - 0.1) / 0.8, 0.0, 1.0);
  w /= w.x + w.y;
  vec3 c = vec3(0.0);
  if (w.x > 0.0) c += rockTex(wp.z, wp, yy, mid, fine) * w.x;
  if (w.y > 0.0) c += rockTex(wp.x, wp, yy, mid, fine) * w.y;
  c = mix(c, c * vec3(0.8, 0.86, 0.78), smoothstep(0.62, 0.85, sdN(wp.xz * 0.03 + wp.y * 0.02 + 51.0)) * 0.6);
  c = mix(c, c * vec3(1.5, 1.08, 0.62), smoothstep(0.58, 0.82, sdN(wp.xz * 0.014 + wp.y * 0.03 + 11.0)) * 0.7);
  c *= 0.85 + 0.3 * sdN(wp.xz * 0.006 + wp.y * 0.004);
  c *= mix(0.55, 1.0, smoothstep(0.2, 2.2, wp.y));
  return mix(base, c, steep);
}
#endif
`;function j(e,n){let r=n.cols,i=n.rows,a=n.vertexX(0),o=n.vertexZ(0),s=n.vertexX(1)-a,l=n.vertexZ(1)-o,u=Math.round((n.vertexX(r-1)-a)/s)+1,d=Math.round((n.vertexZ(i-1)-o)/l)+1,f=n.fineActive,p=f?.F??1,m=(u-1)*p+1,h=f?f.count*(p+1)*(p+1):0,g=new Float32Array((u*d+h)*3),_=new Float32Array((u*d+h)*3),v=new Float32Array(u*d+h),y=new Map,b=new c,x=new c,S=new c,C=new c,w=(e,t,n)=>{if(t<-40)return-1;let r=Math.round((e-a)/s*p),i=Math.round((n-o)/l*p);if(r<0||i<0||r>(u-1)*p||i>(d-1)*p)return-1;if(r%p===0&&i%p===0)return i/p*u+r/p;let c=i*m+r,f=y.get(c);return f===void 0&&y.set(c,f=u*d+y.size),f},T=e.children.filter(e=>e.isMesh);for(let e of T){let t=e.geometry.attributes.position.array,n=e.geometry.attributes.color.array;for(let e=0;e<t.length;e+=9){b.fromArray(t,e),x.fromArray(t,e+3),S.fromArray(t,e+6),C.subVectors(x,b).cross(S.clone().sub(b)),C.y<0&&C.negate();let r=C.length();for(let i=0;i<3;i++){let a=w(t[e+i*3],t[e+i*3+1],t[e+i*3+2]);a<0||(g[a*3]+=C.x,g[a*3+1]+=C.y,g[a*3+2]+=C.z,_[a*3]+=n[e+i*3]*r,_[a*3+1]+=n[e+i*3+1]*r,_[a*3+2]+=n[e+i*3+2]*r,v[a]+=r)}}}if(f){let e=(e,t)=>{let n=e*u+t;return v[n]?n:-1},t=f.over,n=u-1,r=(e,r)=>{if(!t)return!1;let i=Math.floor(e/p),a=Math.floor(r/p),o=e%p===0?[i-1,i]:[i],s=r%p===0?[a-1,a]:[a];for(let e of s)for(let r of o)if(e>=0&&r>=0&&e<d-1&&r<n&&t[e*n+r])return!0;return!1};for(let[t,n]of y){let i=t%m,a=Math.floor(t/m);if(r(i,a))continue;let o=Math.min(u-2,Math.floor(i/p)),s=Math.min(d-2,Math.floor(a/p)),c=[e(s,o),e(s,o+1),e(s+1,o),e(s+1,o+1)];if(c.some(e=>e<0)||!v[n])continue;let l=i/p-o,f=a/p-s,h=[(1-l)*(1-f),l*(1-f),(1-l)*f,l*f];for(let e=0;e<3;e++){let t=0,r=0;for(let n=0;n<4;n++){t+=h[n]*_[c[n]*3+e]/v[c[n]];let i=Math.hypot(g[c[n]*3],g[c[n]*3+1],g[c[n]*3+2])||1;r+=h[n]*g[c[n]*3+e]/i}_[n*3+e]=t*v[n],g[n*3+e]=r}}}for(let e of T){let n=e.geometry,r=n.attributes.position.array,i=new Float32Array(n.attributes.normal.array),a=new Float32Array(n.attributes.color.array);for(let e=0;e<r.length;e+=3){let t=w(r[e],r[e+1],r[e+2]);t<0||!v[t]||(C.fromArray(g,t*3).normalize(),i[e]=C.x,i[e+1]=C.y,i[e+2]=C.z,a[e]=_[t*3]/v[t],a[e+1]=_[t*3+1]/v[t],a[e+2]=_[t*3+2]/v[t])}e.userData.soft={normal:new t(i,3),color:new t(a,3)},e.userData.flat={normal:n.attributes.normal,color:n.attributes.color}}}function M(e){let n=e.geometry,r=n.attributes.position.array,a=n.userData.node;if(!a)return;let o=new Float32Array(r.length),s=new i,l=n.userData.yScale,u=n.userData.nodes,d=new Float32Array(u*3),f=new Float32Array(u*3),m=new Float32Array(u),h=new c,g=new c,_=new c,v=new c;for(let e=0;e<r.length;e+=9){h.fromArray(r,e),g.fromArray(r,e+3),_.fromArray(r,e+6),v.subVectors(g,h).cross(_.sub(h)),v.y<0&&v.negate();let t=v.length();p((r[e]+r[e+3]+r[e+6])/3,(r[e+1]+r[e+4]+r[e+7])/3,(r[e+2]+r[e+5]+r[e+8])/3,v.y/(t||1),l,s,!0);for(let t=0;t<3;t++)s.toArray(o,e+t*3);for(let n=0;n<3;n++){let r=a[e/3+n];d[r*3]+=v.x,d[r*3+1]+=v.y,d[r*3+2]+=v.z;for(let i=0;i<3;i++)f[r*3+i]+=o[e+n*3+i]*t;m[r]+=t}}let y=r.length/3,b=new Float32Array(y*3),x=new Float32Array(y*3);for(let e=0;e<y;e++){let t=a[e];v.fromArray(d,t*3).normalize(),b[e*3]=v.x,b[e*3+1]=v.y,b[e*3+2]=v.z;for(let n=0;n<3;n++)x[e*3+n]=f[t*3+n]/m[t]}e.userData.soft={normal:new t(b,3),color:new t(x,3)},e.userData.flat={normal:n.attributes.normal,color:n.attributes.color}}function N(e){if(e.userData.softPatched)return;let t=e.onBeforeCompile,n=e.customProgramCacheKey?.()??``;e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.uniforms.uSoftNoise=D,D.value??=E(),b(n),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
#ifdef SOFT_TERRAIN
`+k+A+x+`
#endif`).replace(`#include <color_fragment>`,`#include <color_fragment>
#ifdef SOFT_TERRAIN
  vec3 rawC = diffuseColor.rgb;
  diffuseColor.rgb = softDetail(vWorldPosCS, diffuseColor.rgb);`+S+`
  #ifdef ROCK_FACE
    diffuseColor.rgb = rockFace(vWorldPosCS, normalize((vec4(vNormal, 0.0) * viewMatrix).xyz), diffuseColor.rgb);
  #endif
#endif`)},e.customProgramCacheKey=()=>n+`|soft-terrain`,e.userData.softPatched=!0}function P(e,t,n){for(let t of e)t.userData.soft&&(t.geometry.setAttribute(`normal`,t.userData.soft.normal),t.geometry.setAttribute(`color`,t.userData.soft.color));N(t),t.flatShading=!1,t.defines={...t.defines??{},SOFT_TERRAIN:``},n?t.defines.ROCK_FACE=``:delete t.defines.ROCK_FACE,t.needsUpdate=!0}function F(e,t){for(let t of e)t.userData.flat&&(t.geometry.setAttribute(`normal`,t.userData.flat.normal),t.geometry.setAttribute(`color`,t.userData.flat.color));t.flatShading=!0,t.defines&&(delete t.defines.SOFT_TERRAIN,delete t.defines.ROCK_FACE),t.needsUpdate=!0}function I(e){let n=e.attributes.position.array,r=e.index?.array,i=new Map,a=new c,o=new c,s=new c,l=new c,u=e=>`${n[e*3].toFixed(3)},${n[e*3+1].toFixed(3)},${n[e*3+2].toFixed(3)}`,d=e.attributes.position.count,f=r?r.length:d;for(let e=0;e+2<f;e+=3){let t=r?r[e]:e,d=r?r[e+1]:e+1,f=r?r[e+2]:e+2;o.fromArray(n,t*3),s.fromArray(n,d*3),l.fromArray(n,f*3),a.subVectors(s,o).cross(l.sub(o));for(let e of[t,d,f]){let t=u(e);(i.get(t)??i.set(t,new c).get(t)).add(a)}}let p=new Float32Array(d*3);for(let e=0;e<d;e++)(i.get(u(e))??a.set(0,1,0)).clone().normalize().toArray(p,e*3);return new t(p,3)}function L(e,t){for(let n of e.children)n.userData.creature&&!t.creatures.has(n)&&(t.creatures.add(n),n.traverse(e=>{if(!e.isMesh||!e.geometry?.attributes.position)return;let n=e.geometry;n.userData.softNormal||(n.userData.flatNormal=n.attributes.normal??null,n.userData.softNormal=I(n)),n.setAttribute(`normal`,n.userData.softNormal);for(let n of[].concat(e.material))n&&n.flatShading&&(n.flatShading=!1,n.needsUpdate=!0,t.flatMats.add(n));t.geos.add(n)}))}function R(e){if(!z)return;(z.scan=(z.scan??0)-e)<=0&&(z.scan=2,L(z.ctx.scene,z));let t=z.ctx.dayNight,n=z.ctx.dust?.soft;t&&n&&(n.mesh.material.uniforms.uLight.value=.32+.8*l.clamp(t.sunIntensity/1.5,0,1))}var z=null;function B(e){let t=e.scene.getObjectByName(`terrain`),n={ctx:e,terrain:t,rocks:[],creatures:new Set,geos:new Set,flatMats:new Set};z=n,t&&(t.children[0]?.userData.soft||j(t,e.hm),P(t.children,t.children[0].material,e.layers?.has(`rockFaces`)));let r=e.farTerrain??e.scene.getObjectByName(`far-terrain`);if(r&&(r.userData.soft||M(r),P([r],r.material,e.layers?.has(`rockFaces`)),n.far=r),e.details?.traverse(e=>{if(!e.isInstancedMesh||!e.parent?.userData.rocks)return;let t=e.geometry;t.userData.flatNormal??=t.attributes.normal,t.userData.softNormal??=I(t),t.setAttribute(`normal`,t.userData.softNormal),e.material.flatShading&&(e.material.flatShading=!1,e.material.needsUpdate=!0),n.rocks.push(e)}),e.sky?.meshClouds?.setSoft(!0),e.dayNight?.setSoft?.(!0),f(!0),e.dust?.setSoft(!0),L(e.scene,n),e.post&&!e.layers?.has(`noSoftBlur`)){let t=d.flora?.nearRadius??170;e.post.dof={start:t*.85,end:t*3.2,radius:5.5,optics:!0,veil:.32,veil0:t*.6,veil1:t*6}}}function V(){if(!z)return;let{ctx:e,terrain:t,rocks:n}=z;t&&F(t.children,t.children[0].material),z.far&&F([z.far],z.far.material);for(let e of n){let t=e.geometry;t.userData.flatNormal&&t.setAttribute(`normal`,t.userData.flatNormal),e.material.flatShading||(e.material.flatShading=!0,e.material.needsUpdate=!0)}e.sky?.meshClouds?.setSoft(!1),e.dayNight?.setSoft?.(!1),f(!1),e.dust?.setSoft(!1);for(let e of z.geos)e.userData.flatNormal?e.setAttribute(`normal`,e.userData.flatNormal):e.deleteAttribute(`normal`);for(let e of z.flatMats)e.flatShading=!0,e.needsUpdate=!0;e.post&&(e.post.dof=null),z=null}export{C as a,w as i,O as n,y as r,T as t};