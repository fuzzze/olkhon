import{H as e,M as t,Ot as n,xn as r}from"./achievements-CNU6b5Rs.js";import{u as i}from"./main-Dch_cFPI.js";var a=`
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
`,o=`
#ifdef ROCK_FACE
float sdJ(float t) { float i = floor(t); return mix(sdH(vec2(i, 1.7)), sdH(vec2(i + 1.0, 1.7)), fract(t)); }
vec3 rockTex(float u, vec3 wp, float yy, float layer, float mid, float fine) {
  float y = wp.y, lf = fract(layer), li = floor(layer);
  float joint = 1.0 - (1.0 - smoothstep(0.0, 0.06, lf) * smoothstep(1.0, 0.94, lf)) * smoothstep(0.35, 0.6, sdN(vec2(u * 0.15, li * 3.1)));
  float bw = 0.1 + 0.16 * sdH(vec2(li, 3.0));
  float bu = u * bw + sdH(vec2(li, 11.0)) * 5.0 + sdJ(y * 0.45 + li * 1.3) * 0.45;
  float bf = fract(bu), bi = floor(bu);
  float crack = 1.0 - (1.0 - smoothstep(0.0, 0.05, bf) * smoothstep(1.0, 0.95, bf)) * step(0.45, sdH(vec2(bi, li + 0.5)));
  float tone = sdH(vec2(li, 7.0)) * 0.55 + sdH(vec2(bi, li)) * 0.45;
  vec3 grey = vec3(0.17, 0.165, 0.155), light = vec3(0.36, 0.35, 0.32), dark = vec3(0.04, 0.042, 0.04);
  vec3 c = mix(grey, light, tone);
  c = mix(c, dark, (1.0 - joint) * 0.5 * mid + (1.0 - crack) * 0.45 * mid);
  float l1t = yy * 1.7 + sdJ(u * 0.12 + floor(yy * 1.7) * 3.1) * 0.35;
  float l1 = fract(l1t), w1 = 0.04 + 0.08 * sdH(vec2(floor(l1t), 2.0));
  float lam1 = (1.0 - smoothstep(0.0, w1, l1)) * step(0.4, sdN(vec2(u * 0.18, floor(l1t) * 1.7)));
  float l2t = yy * 4.6 + sdJ(u * 0.3 + floor(yy * 4.6) * 1.7) * 0.3;
  float l2 = fract(l2t);
  float lam2 = (1.0 - smoothstep(0.0, 0.12, l2)) * step(0.5, sdN(vec2(u * 0.5, floor(l2t) * 2.3)));
  float v1 = u * 0.45 + sdJ(y * 0.35 + u * 0.05) * 0.6;
  float cv1 = (1.0 - smoothstep(0.0, 0.03 + 0.05 * sdH(vec2(floor(v1), 5.0)), fract(v1))) * step(0.45, sdN(vec2(floor(v1) * 1.9, y * 0.18)));
  float v2 = u * 1.3 + sdJ(y * 0.9 + floor(u * 1.3) * 0.7) * 0.7;
  float cv2 = (1.0 - smoothstep(0.0, 0.08, fract(v2))) * step(0.55, sdN(vec2(floor(v2) * 2.7, y * 0.45)));
  float v3 = u * 3.4 + sdJ(y * 2.2 + floor(u * 3.4) * 0.9) * 0.8;
  float cv3 = (1.0 - smoothstep(0.0, 0.12, fract(v3))) * step(0.62, sdN(vec2(floor(v3) * 3.1, y * 1.1)));
  float dg1 = (u * 0.8 + y * 0.6) * 0.2 + sdJ(u * 0.07 - y * 0.05) * 0.5;
  float dg2 = (u * 0.7 - y * 0.7) * 0.17 + sdJ(u * 0.06 + y * 0.08 + 4.0) * 0.5;
  float cd = max((1.0 - smoothstep(0.0, 0.035, fract(dg1))) * step(0.6, sdN(vec2(floor(dg1) * 3.3, u * 0.08))),
                 (1.0 - smoothstep(0.0, 0.035, fract(dg2))) * step(0.64, sdN(vec2(floor(dg2) * 2.1, y * 0.08))));
  float lines = max(max(lam1 * 0.6, cv1 * 0.7) * mid, max(max(lam2, max(cv2, cv3)) * 0.5, cd * 0.55) * fine);
  c = mix(c, dark, lines);
  float edge = (smoothstep(w1, w1 + 0.03, l1) - smoothstep(w1 + 0.03, w1 + 0.12, l1)) * step(0.4, sdN(vec2(u * 0.18, floor(l1t) * 1.7)));
  edge += (smoothstep(0.06, 0.09, fract(v1)) - smoothstep(0.09, 0.18, fract(v1))) * step(0.45, sdN(vec2(floor(v1) * 1.9, y * 0.18)));
  c *= 1.0 + 0.16 * edge * mid;
  c *= mix(mix(0.78, 1.06, smoothstep(0.0, 0.45, l1)), 1.0, 1.0 - mid);
  c *= 0.85 + 0.3 * sdN(vec2(u * 0.6, y * 0.8) + 33.0);
  float lzone = smoothstep(0.6, 0.8, sdN(vec2(u * 0.12, y * 0.12) + 29.0));
  float lich = lzone * mix(0.5, step(0.62, sdN(vec2(u, y) * 3.7 + 13.0)), fine);
  c = mix(c, vec3(0.42, 0.17, 0.05), lich * 0.45);
  c *= 0.84 + 0.32 * (sdN(vec2(u, y) * 1.7) * 0.6 + sdN(vec2(u, y) * 5.3) * 0.4 * fine);
  return c;
}
vec3 rockFace(vec3 wp, vec3 nW, vec3 base) {
  float steep = 1.0 - smoothstep(0.72, 0.86, nW.y);
  if (steep <= 0.0) return base;
  float d = length(wp - cameraPosition);
  float mid = smoothstep(900.0, 160.0, d), fine = smoothstep(180.0, 25.0, d);
  float warp = sdN(wp.xz * 0.012) * 5.0 + sdN(wp.xz * 0.05 + 3.0) * 1.2 + sdN(wp.xz * 0.2 + 9.0) * 0.3;
  float yy = wp.y + warp + dot(wp.xz, vec2(0.035, 0.02));
  float layer = yy * 0.24 + sdN(vec2(yy * 0.08, 5.0)) * 1.4;
  vec2 w = pow(abs(nW.xz) + 1e-3, vec2(4.0));
  vec3 c = (rockTex(wp.z, wp, yy, layer, mid, fine) * w.x + rockTex(wp.x, wp, yy, layer, mid, fine) * w.y) / (w.x + w.y);
  c = mix(c, c * vec3(0.8, 0.86, 0.78), smoothstep(0.62, 0.85, sdN(wp.xz * 0.03 + wp.y * 0.02 + 51.0)) * 0.6);
  c = mix(c, c * vec3(1.6, 1.08, 0.58), smoothstep(0.5, 0.78, sdN(wp.xz * 0.014 + wp.y * 0.03 + 11.0)) * 0.85);
  c *= 0.85 + 0.3 * sdN(wp.xz * 0.006 + wp.y * 0.004);
  c *= mix(0.55, 1.0, smoothstep(0.2, 2.2, wp.y));
  return mix(base, c, steep);
}
#endif
`;function s(t,n){let i=n.cols,a=n.rows,o=n.vertexX(0),s=n.vertexZ(0),c=n.vertexX(1)-o,l=n.vertexZ(1)-s,u=Math.round((n.vertexX(i-1)-o)/c)+1,d=Math.round((n.vertexZ(a-1)-s)/l)+1,f=n.fineActive,p=f?.F??1,m=(u-1)*p+1,h=f?f.count*(p+1)*(p+1):0,g=new Float32Array((u*d+h)*3),_=new Float32Array((u*d+h)*3),v=new Float32Array(u*d+h),y=new Map,b=new r,x=new r,S=new r,C=new r,w=(e,t,n)=>{if(t<-40)return-1;let r=Math.round((e-o)/c*p),i=Math.round((n-s)/l*p);if(r<0||i<0||r>(u-1)*p||i>(d-1)*p)return-1;if(r%p===0&&i%p===0)return i/p*u+r/p;let a=i*m+r,f=y.get(a);return f===void 0&&y.set(a,f=u*d+y.size),f},T=t.children.filter(e=>e.isMesh);for(let e of T){let t=e.geometry.attributes.position.array,n=e.geometry.attributes.color.array;for(let e=0;e<t.length;e+=9){b.fromArray(t,e),x.fromArray(t,e+3),S.fromArray(t,e+6),C.subVectors(x,b).cross(S.clone().sub(b)),C.y<0&&C.negate();let r=C.length();for(let i=0;i<3;i++){let a=w(t[e+i*3],t[e+i*3+1],t[e+i*3+2]);a<0||(g[a*3]+=C.x,g[a*3+1]+=C.y,g[a*3+2]+=C.z,_[a*3]+=n[e+i*3]*r,_[a*3+1]+=n[e+i*3+1]*r,_[a*3+2]+=n[e+i*3+2]*r,v[a]+=r)}}}if(f){let e=(e,t)=>{let n=e*u+t;return v[n]?n:-1},t=f.over,n=u-1,r=(e,r)=>{if(!t)return!1;let i=Math.floor(e/p),a=Math.floor(r/p),o=e%p===0?[i-1,i]:[i],s=r%p===0?[a-1,a]:[a];for(let e of s)for(let r of o)if(e>=0&&r>=0&&e<d-1&&r<n&&t[e*n+r])return!0;return!1};for(let[t,n]of y){let i=t%m,a=Math.floor(t/m);if(r(i,a))continue;let o=Math.min(u-2,Math.floor(i/p)),s=Math.min(d-2,Math.floor(a/p)),c=[e(s,o),e(s,o+1),e(s+1,o),e(s+1,o+1)];if(c.some(e=>e<0)||!v[n])continue;let l=i/p-o,f=a/p-s,h=[(1-l)*(1-f),l*(1-f),(1-l)*f,l*f];for(let e=0;e<3;e++){let t=0,r=0;for(let n=0;n<4;n++){t+=h[n]*_[c[n]*3+e]/v[c[n]];let i=Math.hypot(g[c[n]*3],g[c[n]*3+1],g[c[n]*3+2])||1;r+=h[n]*g[c[n]*3+e]/i}_[n*3+e]=t*v[n],g[n*3+e]=r}}}for(let t of T){let n=t.geometry,r=n.attributes.position.array,i=new Float32Array(n.attributes.normal.array),a=new Float32Array(n.attributes.color.array);for(let e=0;e<r.length;e+=3){let t=w(r[e],r[e+1],r[e+2]);t<0||!v[t]||(C.fromArray(g,t*3).normalize(),i[e]=C.x,i[e+1]=C.y,i[e+2]=C.z,a[e]=_[t*3]/v[t],a[e+1]=_[t*3+1]/v[t],a[e+2]=_[t*3+2]/v[t])}t.userData.soft={normal:new e(i,3),color:new e(a,3)},t.userData.flat={normal:n.attributes.normal,color:n.attributes.color}}}function c(t){let n=t.attributes.position.array,i=t.index?.array,a=new Map,o=new r,s=new r,c=new r,l=new r,u=e=>`${n[e*3].toFixed(3)},${n[e*3+1].toFixed(3)},${n[e*3+2].toFixed(3)}`,d=t.attributes.position.count,f=i?i.length:d;for(let e=0;e+2<f;e+=3){let t=i?i[e]:e,d=i?i[e+1]:e+1,f=i?i[e+2]:e+2;s.fromArray(n,t*3),c.fromArray(n,d*3),l.fromArray(n,f*3),o.subVectors(c,s).cross(l.sub(s));for(let e of[t,d,f]){let t=u(e);(a.get(t)??a.set(t,new r).get(t)).add(o)}}let p=new Float32Array(d*3);for(let e=0;e<d;e++)(a.get(u(e))??o.set(0,1,0)).clone().normalize().toArray(p,e*3);return new e(p,3)}function l(e,t){for(let n of e.children)n.userData.creature&&!t.creatures.has(n)&&(t.creatures.add(n),n.traverse(e=>{if(!e.isMesh||!e.geometry?.attributes.position)return;let n=e.geometry;n.userData.softNormal||(n.userData.flatNormal=n.attributes.normal??null,n.userData.softNormal=c(n)),n.setAttribute(`normal`,n.userData.softNormal);for(let n of[].concat(e.material))n&&n.flatShading&&(n.flatShading=!1,n.needsUpdate=!0,t.flatMats.add(n));t.geos.add(n)}))}function u(e){if(!d)return;(d.scan=(d.scan??0)-e)<=0&&(d.scan=2,l(d.ctx.scene,d));let t=d.ctx.dayNight,r=d.ctx.dust?.soft;t&&r&&(r.mesh.material.uniforms.uLight.value=.32+.8*n.clamp(t.sunIntensity/1.5,0,1))}var d=null;function f(e){let n=e.scene.getObjectByName(`terrain`),r={ctx:e,terrain:n,rocks:[],creatures:new Set,geos:new Set,flatMats:new Set};if(d=r,n){n.children[0]?.userData.soft||s(n,e.hm);let t=n.children[0].material;if(!t.userData.softPatched){let e=t.onBeforeCompile,n=t.customProgramCacheKey?.()??``;t.onBeforeCompile=(n,r)=>{e?.call(t,n,r),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
#ifdef SOFT_TERRAIN
`+a+o+`
#endif`).replace(`#include <color_fragment>`,`#include <color_fragment>
#ifdef SOFT_TERRAIN
  diffuseColor.rgb = softDetail(vWorldPosCS, diffuseColor.rgb);
  #ifdef ROCK_FACE
    diffuseColor.rgb = rockFace(vWorldPosCS, normalize((vec4(vNormal, 0.0) * viewMatrix).xyz), diffuseColor.rgb);
  #endif
#endif`)},t.customProgramCacheKey=()=>n+`|soft-terrain`,t.userData.softPatched=!0}for(let e of n.children)e.userData.soft&&(e.geometry.setAttribute(`normal`,e.userData.soft.normal),e.geometry.setAttribute(`color`,e.userData.soft.color));t.flatShading=!1,t.defines={...t.defines??{},SOFT_TERRAIN:``},e.layers?.has(`rockFaces`)?t.defines.ROCK_FACE=``:delete t.defines.ROCK_FACE,t.needsUpdate=!0}if(e.details?.traverse(e=>{if(!e.isInstancedMesh||!e.parent?.userData.rocks)return;let t=e.geometry;t.userData.flatNormal??=t.attributes.normal,t.userData.softNormal??=c(t),t.setAttribute(`normal`,t.userData.softNormal),e.material.flatShading&&(e.material.flatShading=!1,e.material.needsUpdate=!0),r.rocks.push(e)}),e.sky?.meshClouds?.setSoft(!0),e.dayNight?.setSoft?.(!0),i(!0),e.dust?.setSoft(!0),l(e.scene,r),e.post&&!e.layers?.has(`noSoftBlur`)){let n=t.flora?.nearRadius??170;e.post.dof={start:n*.85,end:n*3.2,radius:5.5,optics:!0,veil:.32,veil0:n*.6,veil1:n*6}}}function p(){if(!d)return;let{ctx:e,terrain:t,rocks:n}=d;if(t){for(let e of t.children)e.userData.flat&&(e.geometry.setAttribute(`normal`,e.userData.flat.normal),e.geometry.setAttribute(`color`,e.userData.flat.color));let e=t.children[0].material;e.flatShading=!0,delete e.defines.SOFT_TERRAIN,delete e.defines.ROCK_FACE,e.needsUpdate=!0}for(let e of n){let t=e.geometry;t.userData.flatNormal&&t.setAttribute(`normal`,t.userData.flatNormal),e.material.flatShading||(e.material.flatShading=!0,e.material.needsUpdate=!0)}e.sky?.meshClouds?.setSoft(!1),e.dayNight?.setSoft?.(!1),i(!1),e.dust?.setSoft(!1);for(let e of d.geos)e.userData.flatNormal?e.setAttribute(`normal`,e.userData.flatNormal):e.deleteAttribute(`normal`);for(let e of d.flatMats)e.flatShading=!0,e.needsUpdate=!0;e.post&&(e.post.dof=null),d=null}export{f as softWorldEnter,p as softWorldExit,u as softWorldUpdate};