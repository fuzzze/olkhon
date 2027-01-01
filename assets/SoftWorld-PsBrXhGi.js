import{t as e}from"./rolldown-runtime-DK3Fl9T5.js";import{A as t,Hn as n,Lt as r,Rn as i,U as a,Wi as o,Wn as s,ar as c,ft as l,io as u,j as d,lr as f,ro as p,tr as m,zi as h}from"./three.core-BF58tRDi.js";import{t as g}from"./config-DU8RbQzb.js";import{i as _,s as v}from"./Roads-DeQke_AV.js";import{n as y,t as b}from"./noise-EblY29bR.js";import{n as x,t as S}from"./Terrain-CK49ZcqO.js";import{i as C,n as w,t as T}from"./cliffTex-BIwpSR0y.js";async function E(e){try{let t=await fetch(`terrain/far.json`).then(e=>e.json()),n=new Float32Array(await j(`terrain/far.bin`)),{cols:r,rows:i,west:a,east:o,south:s,north:c,lakeLevel:l}=t,u=(o-a)/(r-1),d=(c-s)/(i-1);return{meta:t,H:n,heightAt:(t,o)=>{let{lon:s,lat:f}=e.worldToLonLat(t,o),p=(s-a)/u,m=(c-f)/d;if(p<0||m<0||p>=r-1||m>=i-1)return null;let h=Math.floor(p),g=Math.floor(m),_=p-h,v=m-g,y=g*r+h,b=(n[y]*(1-_)+n[y+1]*_)*(1-v)+(n[y+r]*(1-_)+n[y+r+1]*_)*v;return b<=l+.5?-12:Math.max(.2,(b-l)*e.yScale)}}}catch{return null}}function D(e,t){if(!t)return null;let{meta:n,H:i}=t,{cols:o,rows:s,west:l,east:u,south:p,north:m,lakeLevel:h}=n,g=e.yScale,_=e.meta.bbox,v=(u-l)/(o-1),y=(m-p)/(s-1),b=_.west+v,S=_.east-v,C=_.south+y,w=_.north-y,T=new Float32Array(o*s),E=new Float32Array(o*s),D=new Float32Array(o*s);for(let t=0;t<s;t++){let n=m-t*y;for(let r=0;r<o;r++){let a=l+r*v,s=t*o+r,c=e.lonLatToWorld(a,n),u=i[s],d=a>_.west&&a<_.east&&n>_.south&&n<_.north;T[s]=c.x,D[s]=c.z;let f=u<=h+.5?-12:Math.max(.2,(u-h)*g);d&&(f=Math.min(f,e.heightAt(c.x,c.z))-.6),E[s]=f}}let O=[],k=[],j=[],M=new a,N=(e,t,n)=>{let r=T[e],i=E[e],a=D[e],o=T[t],s=E[t],c=D[t],l=T[n],u=E[n],d=D[n];O.push(r,i,a,o,s,c,l,u,d),j.push(e,t,n);let f=o-r,p=s-i,m=c-a,h=l-r,_=u-i,v=d-a,y=p*v-m*_,b=m*h-f*v,x=f*_-p*h,S=Math.abs(b)/Math.hypot(y,b,x);A((r+o+l)/3,(i+s+u)/3,(a+c+d)/3,S,g,M);for(let e=0;e<3;e++)k.push(M.r,M.g,M.b)};for(let e=0;e<s-1;e++){let t=m-e*y,n=t-y;for(let r=0;r<o-1;r++){let i=l+r*v,a=i+v;if(i>=b&&a<=S&&n>=C&&t<=w)continue;let s=e*o+r,c=s+1,u=s+o,d=u+1;N(s,u,c),N(c,u,d)}}let P=new d;P.setAttribute(`position`,new r(O,3)),P.setAttribute(`color`,new r(k,3)),P.computeVertexNormals(),P.computeBoundingSphere(),P.userData.node=Uint32Array.from(j),P.userData.nodes=o*s,P.userData.yScale=g;let F=x(new f({vertexColors:!0,flatShading:!0})),I=new c(P,F);return I.name=`far-terrain`,I.receiveShadow=!1,I.castShadow=!1,I.userData.heightAt=t.heightAt,I}var O=new a().setRGB(.3,.26,.21,s),k=new a().setRGB(.19,.165,.135,s);function A(e,t,n,r,i,a,o=!1){if(t<=0)return a.copy(S.deep);let s=t/i,c=Math.sqrt(Math.max(0,1-r*r))/Math.max(.05,r),l=b(e*.004,n*.004,2);if(s<4&&c<.4)return a.copy(S.sand).lerp(S.steppeDry,l);if(c>.9)return o?a.copy(O).lerp(k,l):a.copy(S.rock).lerp(S.rockDark,l*.6);let u=m.smoothstep(s,120,420)*.9+(l-.5)*.9+c*.25-.25;if(s>1150)return a.copy(o?O:S.rock).lerp(S.moss,.25+l*.3);if(u>.35)return a.copy(S.forestFloor).lerp(S.moss,l*.3).offsetHSL(0,0,-.03);let d=m.clamp(s/300+(l-.5)*.6,0,1);return a.copy(S.steppeDry).lerp(S.steppe,Math.min(1,d*1.5)).lerp(S.meadow,Math.max(0,d-.55))}async function j(e){try{let t=await fetch(e);if(t.ok)return await t.arrayBuffer()}catch{}let{base64:t}=await fetch(e+`.json`).then(e=>e.json()),n=atob(t),r=new Uint8Array(n.length);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);return r.buffer}function M(){let e=1024,t=new Uint8Array(e*e);for(let n=0;n<e;n++)for(let r=0;r<e;r++)t[n*e+r]=Math.round(y(r-512,n-512)*255);let n=new l(t,e,e,h);return n.wrapS=n.wrapT=o,n.magFilter=n.minFilter=i,n.needsUpdate=!0,n}function N(){let e=new Uint8Array(262144),t=e=>e*e*(3-2*e),r=(e,n,r,i)=>{let a=e/512*r,o=n/512*r,s=Math.floor(a),c=Math.floor(o),l=t(a-s),u=t(o-c),d=(e,t)=>y(e%r+i,t%r-i);return(d(s,c)*(1-l)+d(s+1,c)*l)*(1-u)+(d(s,c+1)*(1-l)+d(s+1,c+1)*l)*u};for(let t=0;t<512;t++)for(let n=0;n<512;n++)e[t*512+n]=Math.round((r(n,t,50,1e3)*.45+r(n,t,110,2e3)*.3+r(n,t,256,3e3)*.25)*255);let a=new l(e,512,512,h);return a.wrapS=a.wrapT=o,a.magFilter=i,a.minFilter=n,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}var P={value:null},F={value:null},I={value:new u(0,0,72,48)},L=.68;function R(e){P.value??=M(),e.uniforms.uBioN=P,F.value??=N(),e.uniforms.uBioG=F}var z=`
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
  vec3 tS = base * ${(L*1.05).toFixed(3)}, tG = base * 1.12;
  return mix(base, (tS * cS + tG * cG) / c * ex, min(c, 1.0) * steppe);
}
#endif
`,B=`
  #if defined(GRASS_CARPET) && NUM_DIR_LIGHTS > 0
    diffuseColor.rgb = grassCarpet(vWorldPosCS, rawC, diffuseColor.rgb, normalize(vWorldPosCS - cameraPosition),
      normalize((vec4(directionalLights[0].direction, 0.0) * viewMatrix).xyz), abs(normalize((vec4(vNormal, 0.0) * viewMatrix).xyz).y));
  #endif`;function ee(e,t){for(let n of[`terrain`,`far-terrain`]){let r=e.getObjectByName(n),i=r?.material??r?.children[0]?.material;i&&i.defines?.GRASS_CARPET!==void 0!==t&&(i.defines??={},t?i.defines.GRASS_CARPET=``:delete i.defines.GRASS_CARPET,i.needsUpdate=!0)}}function te(e,t,n=null){let r=e.onBeforeCompile,i=e.customProgramCacheKey?.()??``;e.onBeforeCompile=(i,a)=>{r?.call(e,i,a),i.uniforms.uBioThin=I,i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
uniform vec4 uBioThin;`).replace(`#include <morphtarget_vertex>`,`{
  vec3 rp = instanceMatrix[3].xyz;
  float lim = uBioThin.${t?`w`:`z`} * mix(0.45, 1.0, fract(dot(rp.xz, vec2(0.7548777, 0.5698403)) * 3.7));
  transformed *= 1.0 - smoothstep(lim - 12.0, lim, distance(rp.xz, uBioThin.xy));
}
#include <morphtarget_vertex>`),n?.(i)},e.customProgramCacheKey=()=>i+`|thin`+(t?`-c`:``)+(n?`-d`:``)}var ne=e({DETAIL_GLSL:()=>K,ROCK_GLSL:()=>q,addSoftDetail:()=>G,noiseBytes:()=>V,softNoise:()=>W,softWorldEnter:()=>se,softWorldExit:()=>ce,softWorldUpdate:()=>oe});function V(){let e=new Uint8Array(65536),t=e=>e-Math.floor(e);for(let n=0;n<256;n++)for(let r=0;r<256;r++){let i=t(r*.1031),a=t(n*.103),o=i*(a+33.33)+a*(i+33.33);i+=o,a+=o,e[n*256+r]=Math.round(t((i+a)*i)*255)}return e}function H(){let e=V(),t=new l(e,256,256,h);return t.wrapS=t.wrapT=o,t.magFilter=t.minFilter=i,t.needsUpdate=!0,t}var U={value:null},W=()=>(U.value??=H(),U);function G(e){e.uniforms.uSoftNoise=U,U.value??=H(),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+K).replace(`#include <alphamap_fragment>`,`diffuseColor.rgb = softDetail(vWorldPosCS, diffuseColor.rgb);
#include <alphamap_fragment>`)}var K=`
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
`,q=`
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
`;function re(e,n){let r=n.cols,i=n.rows,a=n.vertexX(0),o=n.vertexZ(0),s=n.vertexX(1)-a,c=n.vertexZ(1)-o,l=Math.round((n.vertexX(r-1)-a)/s)+1,u=Math.round((n.vertexZ(i-1)-o)/c)+1,d=n.fineActive,f=d?.F??1,m=(l-1)*f+1,h=d?d.count*(f+1)*(f+1):0,g=new Float32Array((l*u+h)*3),_=new Float32Array((l*u+h)*3),y=new Float32Array(l*u+h),b=new Map,x=new p,S=new p,C=new p,w=new p,T=(e,t,n)=>{if(t<-40)return-1;let r=Math.round((e-a)/s*f),i=Math.round((n-o)/c*f);if(r<0||i<0||r>(l-1)*f||i>(u-1)*f)return-1;if(r%f===0&&i%f===0)return i/f*l+r/f;let d=i*m+r,p=b.get(d);return p===void 0&&b.set(d,p=l*u+b.size),p},E=e.children.filter(e=>e.isMesh);for(let e of E){let t=e.geometry.attributes.position.array,n=e.geometry.attributes.color.array;for(let e=0;e<t.length;e+=9){x.fromArray(t,e),S.fromArray(t,e+3),C.fromArray(t,e+6),w.subVectors(S,x).cross(C.clone().sub(x)),w.y<0&&w.negate();let r=w.length();for(let i=0;i<3;i++){let a=T(t[e+i*3],t[e+i*3+1],t[e+i*3+2]);a<0||(g[a*3]+=w.x,g[a*3+1]+=w.y,g[a*3+2]+=w.z,_[a*3]+=n[e+i*3]*r,_[a*3+1]+=n[e+i*3+1]*r,_[a*3+2]+=n[e+i*3+2]*r,y[a]+=r)}}}if(d){let e=(e,t)=>{let n=e*l+t;return y[n]?n:-1},t=d.over,n=l-1,r=(e,r)=>{if(!t)return!1;let i=Math.floor(e/f),a=Math.floor(r/f),o=e%f===0?[i-1,i]:[i],s=r%f===0?[a-1,a]:[a];for(let e of s)for(let r of o)if(e>=0&&r>=0&&e<u-1&&r<n&&t[e*n+r])return!0;return!1};for(let[t,n]of b){let i=t%m,a=Math.floor(t/m);if(r(i,a))continue;let o=Math.min(l-2,Math.floor(i/f)),s=Math.min(u-2,Math.floor(a/f)),c=[e(s,o),e(s,o+1),e(s+1,o),e(s+1,o+1)];if(c.some(e=>e<0)||!y[n])continue;let d=i/f-o,p=a/f-s,h=[(1-d)*(1-p),d*(1-p),(1-d)*p,d*p];for(let e=0;e<3;e++){let t=0,r=0;for(let n=0;n<4;n++){t+=h[n]*_[c[n]*3+e]/y[c[n]];let i=Math.hypot(g[c[n]*3],g[c[n]*3+1],g[c[n]*3+2])||1;r+=h[n]*g[c[n]*3+e]/i}_[n*3+e]=t*y[n],g[n*3+e]=r}}}for(let e of E){let n=e.geometry,r=n.attributes.position.array,i=new Float32Array(n.attributes.normal.array),a=new Float32Array(n.attributes.color.array);for(let e=0;e<r.length;e+=3){let t=T(r[e],r[e+1],r[e+2]);t<0||!y[t]||(w.fromArray(g,t*3).normalize(),i[e]=w.x,i[e+1]=w.y,i[e+2]=w.z,a[e]=_[t*3]/y[t],a[e+1]=_[t*3+1]/y[t],a[e+2]=_[t*3+2]/y[t])}e.userData.soft=v(n,e=>{let t=T(r[e*3],r[e*3+1],r[e*3+2]);return t>=0&&y[t]?t:-1},{normal:new t(i,3),color:new t(a,3)}),e.userData.flat=n}}function ie(e){let n=e.geometry,r=n.attributes.position.array,i=n.userData.node;if(!i)return;let o=new Float32Array(r.length),s=new a,c=n.userData.yScale,l=n.userData.nodes,u=new Float32Array(l*3),d=new Float32Array(l*3),f=new Float32Array(l),m=new p,h=new p,g=new p,_=new p;for(let e=0;e<r.length;e+=9){m.fromArray(r,e),h.fromArray(r,e+3),g.fromArray(r,e+6),_.subVectors(h,m).cross(g.sub(m)),_.y<0&&_.negate();let t=_.length();A((r[e]+r[e+3]+r[e+6])/3,(r[e+1]+r[e+4]+r[e+7])/3,(r[e+2]+r[e+5]+r[e+8])/3,_.y/(t||1),c,s,!0);for(let t=0;t<3;t++)s.toArray(o,e+t*3);for(let n=0;n<3;n++){let r=i[e/3+n];u[r*3]+=_.x,u[r*3+1]+=_.y,u[r*3+2]+=_.z;for(let i=0;i<3;i++)d[r*3+i]+=o[e+n*3+i]*t;f[r]+=t}}let y=r.length/3,b=new Float32Array(y*3),x=new Float32Array(y*3);for(let e=0;e<y;e++){let t=i[e];_.fromArray(u,t*3).normalize(),b[e*3]=_.x,b[e*3+1]=_.y,b[e*3+2]=_.z;for(let n=0;n<3;n++)x[e*3+n]=d[t*3+n]/f[t]}e.userData.soft=v(n,e=>i[e],{normal:new t(b,3),color:new t(x,3)}),e.userData.flat=n}function ae(e){if(e.userData.softPatched)return;let t=e.onBeforeCompile,n=e.customProgramCacheKey?.()??``;e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.uniforms.uSoftNoise=U,U.value??=H(),R(n),Object.assign(n.uniforms,T),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
#ifdef SOFT_TERRAIN
`+K+q+w+z+`
#endif`).replace(`#include <color_fragment>`,`#include <color_fragment>
#ifdef SOFT_TERRAIN
  vec3 rawC = diffuseColor.rgb;
  diffuseColor.rgb = softDetail(vWorldPosCS, diffuseColor.rgb);`+B+`
  #if defined(CLIFF_TEX)
    diffuseColor.rgb = cliffFace(vWorldPosCS, normalize((vec4(vNormal, 0.0) * viewMatrix).xyz), diffuseColor.rgb);
  #elif defined(ROCK_FACE)
    diffuseColor.rgb = rockFace(vWorldPosCS, normalize((vec4(vNormal, 0.0) * viewMatrix).xyz), diffuseColor.rgb);
  #endif
#endif`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
#if defined(SOFT_TERRAIN) && defined(CLIFF_TEX)
  normal = cliffNormal(normal);
#endif`)},e.customProgramCacheKey=()=>n+`|soft-terrain`,e.userData.softPatched=!0}function J(e,t,n){for(let t of e)t.userData.soft&&(t.geometry=t.userData.soft);ae(t),t.flatShading=!1,t.defines={...t.defines??{},SOFT_TERRAIN:``},n?t.defines.ROCK_FACE=``:delete t.defines.ROCK_FACE,n&&$?t.defines.CLIFF_TEX=``:delete t.defines.CLIFF_TEX,t.needsUpdate=!0}function Y(e,t){for(let t of e)t.userData.flat&&(t.geometry=t.userData.flat);t.flatShading=!0,t.defines&&(delete t.defines.SOFT_TERRAIN,delete t.defines.ROCK_FACE,delete t.defines.CLIFF_TEX),t.needsUpdate=!0}function X(e){let n=e.attributes.position.array,r=e.index?.array,i=new Map,a=new p,o=new p,s=new p,c=new p,l=e=>`${n[e*3].toFixed(3)},${n[e*3+1].toFixed(3)},${n[e*3+2].toFixed(3)}`,u=e.attributes.position.count,d=r?r.length:u;for(let e=0;e+2<d;e+=3){let t=r?r[e]:e,u=r?r[e+1]:e+1,d=r?r[e+2]:e+2;o.fromArray(n,t*3),s.fromArray(n,u*3),c.fromArray(n,d*3),a.subVectors(s,o).cross(c.sub(o));for(let e of[t,u,d]){let t=l(e);(i.get(t)??i.set(t,new p).get(t)).add(a)}}let f=new Float32Array(u*3);for(let e=0;e<u;e++)(i.get(l(e))??a.set(0,1,0)).clone().normalize().toArray(f,e*3);return new t(f,3)}function Z(e,t){for(let n of e.children)n.userData.creature&&!t.creatures.has(n)&&(t.creatures.add(n),n.traverse(e=>{if(!e.isMesh||!e.geometry?.attributes.position)return;let n=e.geometry;n.userData.softNormal||(n.userData.flatNormal=n.attributes.normal??null,n.userData.softNormal=X(n)),n.setAttribute(`normal`,n.userData.softNormal);for(let n of[].concat(e.material))n&&n.flatShading&&(n.flatShading=!1,n.needsUpdate=!0,t.flatMats.add(n));t.geos.add(n)}))}function oe(e){if(!Q)return;(Q.scan=(Q.scan??0)-e)<=0&&(Q.scan=2,Z(Q.ctx.scene,Q));let t=Q.ctx.dayNight,n=Q.ctx.dust?.soft;t&&n&&(n.mesh.material.uniforms.uLight.value=.32+.8*m.clamp(t.sunIntensity/1.5,0,1))}var Q=null,$=!1;function se(e){let t=e.scene.getObjectByName(`terrain`),n={ctx:e,terrain:t,rocks:[],creatures:new Set,geos:new Set,flatMats:new Set};Q=n,$=!!e.layers?.has(`cliffTex`)&&!!T.uClWall.value,globalThis.__cliffTex=async e=>{if(Q){e&&!T.uClWall.value&&await C(Q.ctx),$=e&&!!T.uClWall.value;for(let e of[Q.terrain?.children,Q.far&&[Q.far]])e&&J(e,e[0].material,Q.ctx.layers?.has(`rockFaces`))}},t&&(t.children[0]?.userData.soft||re(t,e.hm),J(t.children,t.children[0].material,e.layers?.has(`rockFaces`)));let r=e.farTerrain??e.scene.getObjectByName(`far-terrain`);if(r&&(r.userData.soft||ie(r),J([r],r.material,e.layers?.has(`rockFaces`)),n.far=r),e.details?.traverse(e=>{if(!e.isInstancedMesh||!e.parent?.userData.rocks)return;let t=e.geometry;t.userData.flatNormal??=t.attributes.normal,t.userData.softNormal??=X(t),t.setAttribute(`normal`,t.userData.softNormal),e.material.flatShading&&(e.material.flatShading=!1,e.material.needsUpdate=!0),n.rocks.push(e)}),e.sky?.meshClouds?.setSoft(!0),e.dayNight?.setSoft?.(!0),_(!0),e.dust?.setSoft(!0),Z(e.scene,n),e.post&&e.layers?.has(`dream`)){let t=g.flora?.nearRadius??170;e.post.dof={start:220,end:1900,radius:2.6,veil:.32,veil0:t*.6,veil1:t*6}}else if(e.post&&!e.layers?.has(`noSoftBlur`)){let t=g.flora?.nearRadius??170;e.post.dof={start:t*.85,end:t*3.2,radius:5.5,optics:!0,veil:.32,veil0:t*.6,veil1:t*6}}}function ce(){if(!Q)return;let{ctx:e,terrain:t,rocks:n}=Q;t&&Y(t.children,t.children[0].material),Q.far&&Y([Q.far],Q.far.material);for(let e of n){let t=e.geometry;t.userData.flatNormal&&t.setAttribute(`normal`,t.userData.flatNormal),e.material.flatShading||(e.material.flatShading=!0,e.material.needsUpdate=!0)}e.sky?.meshClouds?.setSoft(!1),e.dayNight?.setSoft?.(!1),_(!1),e.dust?.setSoft(!1);for(let e of Q.geos)e.userData.flatNormal?e.setAttribute(`normal`,e.userData.flatNormal):e.deleteAttribute(`normal`);for(let e of Q.flatMats)e.flatShading=!0,e.needsUpdate=!0;e.post&&(e.post.dof=null),Q=null}export{V as a,I as c,D as d,E as f,G as i,te as l,q as n,W as o,ne as r,L as s,K as t,ee as u};