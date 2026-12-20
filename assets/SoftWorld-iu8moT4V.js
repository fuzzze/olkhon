import{H as e,M as t,Sn as n,Y as r,kt as i}from"./achievements-DNZwQu-q.js";import{d as a,u as o}from"./main-Co3ULDCg.js";var s=`
uniform float uSoftT;
float sdH(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float sdN(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(sdH(i), sdH(i + vec2(1.0, 0.0)), f.x), mix(sdH(i + vec2(0.0, 1.0)), sdH(i + vec2(1.0, 1.0)), f.x), f.y);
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
`,c=`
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
`;function l(t,r){let i=r.cols,a=r.rows,o=r.vertexX(0),s=r.vertexZ(0),c=r.vertexX(1)-o,l=r.vertexZ(1)-s,u=Math.round((r.vertexX(i-1)-o)/c)+1,d=Math.round((r.vertexZ(a-1)-s)/l)+1,f=r.fineActive,p=f?.F??1,m=(u-1)*p+1,h=f?f.count*(p+1)*(p+1):0,g=new Float32Array((u*d+h)*3),_=new Float32Array((u*d+h)*3),v=new Float32Array(u*d+h),y=new Map,b=new n,x=new n,S=new n,C=new n,w=(e,t,n)=>{if(t<-40)return-1;let r=Math.round((e-o)/c*p),i=Math.round((n-s)/l*p);if(r<0||i<0||r>(u-1)*p||i>(d-1)*p)return-1;if(r%p===0&&i%p===0)return i/p*u+r/p;let a=i*m+r,f=y.get(a);return f===void 0&&y.set(a,f=u*d+y.size),f},T=t.children.filter(e=>e.isMesh);for(let e of T){let t=e.geometry.attributes.position.array,n=e.geometry.attributes.color.array;for(let e=0;e<t.length;e+=9){b.fromArray(t,e),x.fromArray(t,e+3),S.fromArray(t,e+6),C.subVectors(x,b).cross(S.clone().sub(b)),C.y<0&&C.negate();let r=C.length();for(let i=0;i<3;i++){let a=w(t[e+i*3],t[e+i*3+1],t[e+i*3+2]);a<0||(g[a*3]+=C.x,g[a*3+1]+=C.y,g[a*3+2]+=C.z,_[a*3]+=n[e+i*3]*r,_[a*3+1]+=n[e+i*3+1]*r,_[a*3+2]+=n[e+i*3+2]*r,v[a]+=r)}}}if(f){let e=(e,t)=>{let n=e*u+t;return v[n]?n:-1},t=f.over,n=u-1,r=(e,r)=>{if(!t)return!1;let i=Math.floor(e/p),a=Math.floor(r/p),o=e%p===0?[i-1,i]:[i],s=r%p===0?[a-1,a]:[a];for(let e of s)for(let r of o)if(e>=0&&r>=0&&e<d-1&&r<n&&t[e*n+r])return!0;return!1};for(let[t,n]of y){let i=t%m,a=Math.floor(t/m);if(r(i,a))continue;let o=Math.min(u-2,Math.floor(i/p)),s=Math.min(d-2,Math.floor(a/p)),c=[e(s,o),e(s,o+1),e(s+1,o),e(s+1,o+1)];if(c.some(e=>e<0)||!v[n])continue;let l=i/p-o,f=a/p-s,h=[(1-l)*(1-f),l*(1-f),(1-l)*f,l*f];for(let e=0;e<3;e++){let t=0,r=0;for(let n=0;n<4;n++){t+=h[n]*_[c[n]*3+e]/v[c[n]];let i=Math.hypot(g[c[n]*3],g[c[n]*3+1],g[c[n]*3+2])||1;r+=h[n]*g[c[n]*3+e]/i}_[n*3+e]=t*v[n],g[n*3+e]=r}}}for(let t of T){let n=t.geometry,r=n.attributes.position.array,i=new Float32Array(n.attributes.normal.array),a=new Float32Array(n.attributes.color.array);for(let e=0;e<r.length;e+=3){let t=w(r[e],r[e+1],r[e+2]);t<0||!v[t]||(C.fromArray(g,t*3).normalize(),i[e]=C.x,i[e+1]=C.y,i[e+2]=C.z,a[e]=_[t*3]/v[t],a[e+1]=_[t*3+1]/v[t],a[e+2]=_[t*3+2]/v[t])}t.userData.soft={normal:new e(i,3),color:new e(a,3)},t.userData.flat={normal:n.attributes.normal,color:n.attributes.color}}}function u(t){let i=t.geometry,o=i.attributes.position.array,s=i.userData.node;if(!s)return;let c=new Float32Array(o.length),l=new r,u=i.userData.yScale,d=i.userData.nodes,f=new Float32Array(d*3),p=new Float32Array(d*3),m=new Float32Array(d),h=new n,g=new n,_=new n,v=new n;for(let e=0;e<o.length;e+=9){h.fromArray(o,e),g.fromArray(o,e+3),_.fromArray(o,e+6),v.subVectors(g,h).cross(_.sub(h)),v.y<0&&v.negate();let t=v.length();a((o[e]+o[e+3]+o[e+6])/3,(o[e+1]+o[e+4]+o[e+7])/3,(o[e+2]+o[e+5]+o[e+8])/3,v.y/(t||1),u,l,!0);for(let t=0;t<3;t++)l.toArray(c,e+t*3);for(let n=0;n<3;n++){let r=s[e/3+n];f[r*3]+=v.x,f[r*3+1]+=v.y,f[r*3+2]+=v.z;for(let i=0;i<3;i++)p[r*3+i]+=c[e+n*3+i]*t;m[r]+=t}}let y=o.length/3,b=new Float32Array(y*3),x=new Float32Array(y*3);for(let e=0;e<y;e++){let t=s[e];v.fromArray(f,t*3).normalize(),b[e*3]=v.x,b[e*3+1]=v.y,b[e*3+2]=v.z;for(let n=0;n<3;n++)x[e*3+n]=p[t*3+n]/m[t]}t.userData.soft={normal:new e(b,3),color:new e(x,3)},t.userData.flat={normal:i.attributes.normal,color:i.attributes.color}}function d(e){if(e.userData.softPatched)return;let t=e.onBeforeCompile,n=e.customProgramCacheKey?.()??``;e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
#ifdef SOFT_TERRAIN
`+s+c+`
#endif`).replace(`#include <color_fragment>`,`#include <color_fragment>
#ifdef SOFT_TERRAIN
  diffuseColor.rgb = softDetail(vWorldPosCS, diffuseColor.rgb);
  #ifdef ROCK_FACE
    diffuseColor.rgb = rockFace(vWorldPosCS, normalize((vec4(vNormal, 0.0) * viewMatrix).xyz), diffuseColor.rgb);
  #endif
#endif`)},e.customProgramCacheKey=()=>n+`|soft-terrain`,e.userData.softPatched=!0}function f(e,t,n){for(let t of e)t.userData.soft&&(t.geometry.setAttribute(`normal`,t.userData.soft.normal),t.geometry.setAttribute(`color`,t.userData.soft.color));d(t),t.flatShading=!1,t.defines={...t.defines??{},SOFT_TERRAIN:``},n?t.defines.ROCK_FACE=``:delete t.defines.ROCK_FACE,t.needsUpdate=!0}function p(e,t){for(let t of e)t.userData.flat&&(t.geometry.setAttribute(`normal`,t.userData.flat.normal),t.geometry.setAttribute(`color`,t.userData.flat.color));t.flatShading=!0,t.defines&&(delete t.defines.SOFT_TERRAIN,delete t.defines.ROCK_FACE),t.needsUpdate=!0}function m(t){let r=t.attributes.position.array,i=t.index?.array,a=new Map,o=new n,s=new n,c=new n,l=new n,u=e=>`${r[e*3].toFixed(3)},${r[e*3+1].toFixed(3)},${r[e*3+2].toFixed(3)}`,d=t.attributes.position.count,f=i?i.length:d;for(let e=0;e+2<f;e+=3){let t=i?i[e]:e,d=i?i[e+1]:e+1,f=i?i[e+2]:e+2;s.fromArray(r,t*3),c.fromArray(r,d*3),l.fromArray(r,f*3),o.subVectors(c,s).cross(l.sub(s));for(let e of[t,d,f]){let t=u(e);(a.get(t)??a.set(t,new n).get(t)).add(o)}}let p=new Float32Array(d*3);for(let e=0;e<d;e++)(a.get(u(e))??o.set(0,1,0)).clone().normalize().toArray(p,e*3);return new e(p,3)}function h(e,t){for(let n of e.children)n.userData.creature&&!t.creatures.has(n)&&(t.creatures.add(n),n.traverse(e=>{if(!e.isMesh||!e.geometry?.attributes.position)return;let n=e.geometry;n.userData.softNormal||(n.userData.flatNormal=n.attributes.normal??null,n.userData.softNormal=m(n)),n.setAttribute(`normal`,n.userData.softNormal);for(let n of[].concat(e.material))n&&n.flatShading&&(n.flatShading=!1,n.needsUpdate=!0,t.flatMats.add(n));t.geos.add(n)}))}function g(e){if(!_)return;(_.scan=(_.scan??0)-e)<=0&&(_.scan=2,h(_.ctx.scene,_));let t=_.ctx.dayNight,n=_.ctx.dust?.soft;t&&n&&(n.mesh.material.uniforms.uLight.value=.32+.8*i.clamp(t.sunIntensity/1.5,0,1))}var _=null;function v(e){let n=e.scene.getObjectByName(`terrain`),r={ctx:e,terrain:n,rocks:[],creatures:new Set,geos:new Set,flatMats:new Set};_=r,n&&(n.children[0]?.userData.soft||l(n,e.hm),f(n.children,n.children[0].material,e.layers?.has(`rockFaces`)));let i=e.farTerrain??e.scene.getObjectByName(`far-terrain`);if(i&&(i.userData.soft||u(i),f([i],i.material,e.layers?.has(`rockFaces`)),r.far=i),e.details?.traverse(e=>{if(!e.isInstancedMesh||!e.parent?.userData.rocks)return;let t=e.geometry;t.userData.flatNormal??=t.attributes.normal,t.userData.softNormal??=m(t),t.setAttribute(`normal`,t.userData.softNormal),e.material.flatShading&&(e.material.flatShading=!1,e.material.needsUpdate=!0),r.rocks.push(e)}),e.sky?.meshClouds?.setSoft(!0),e.dayNight?.setSoft?.(!0),o(!0),e.dust?.setSoft(!0),h(e.scene,r),e.post&&!e.layers?.has(`noSoftBlur`)){let n=t.flora?.nearRadius??170;e.post.dof={start:n*.85,end:n*3.2,radius:5.5,optics:!0,veil:.32,veil0:n*.6,veil1:n*6}}}function y(){if(!_)return;let{ctx:e,terrain:t,rocks:n}=_;t&&p(t.children,t.children[0].material),_.far&&p([_.far],_.far.material);for(let e of n){let t=e.geometry;t.userData.flatNormal&&t.setAttribute(`normal`,t.userData.flatNormal),e.material.flatShading||(e.material.flatShading=!0,e.material.needsUpdate=!0)}e.sky?.meshClouds?.setSoft(!1),e.dayNight?.setSoft?.(!1),o(!1),e.dust?.setSoft(!1);for(let e of _.geos)e.userData.flatNormal?e.setAttribute(`normal`,e.userData.flatNormal):e.deleteAttribute(`normal`);for(let e of _.flatMats)e.flatShading=!0,e.needsUpdate=!0;e.post&&(e.post.dof=null),_=null}export{v as softWorldEnter,y as softWorldExit,g as softWorldUpdate};