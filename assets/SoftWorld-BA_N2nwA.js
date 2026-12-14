import{A as e,B as t,dn as n}from"./achievements-CoC_w8m_.js";var r=`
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
`;function i(e,r){let i=r.cols,a=r.rows,o=r.vertexX(0),s=r.vertexZ(0),c=r.vertexX(1)-o,l=r.vertexZ(1)-s,u=Math.round((r.vertexX(i-1)-o)/c)+1,d=Math.round((r.vertexZ(a-1)-s)/l)+1,f=new Float32Array(u*d*3),p=new Float32Array(u*d*3),m=new Float32Array(u*d),h=new n,g=new n,_=new n,v=new n,y=(e,t,n)=>{if(t<-40)return-1;let r=Math.round((e-o)/c),i=Math.round((n-s)/l);return r<0||i<0||r>=u||i>=d?-1:i*u+r},b=e.children.filter(e=>e.isMesh);for(let e of b){let t=e.geometry.attributes.position.array,n=e.geometry.attributes.color.array;for(let e=0;e<t.length;e+=9){h.fromArray(t,e),g.fromArray(t,e+3),_.fromArray(t,e+6),v.subVectors(g,h).cross(_.clone().sub(h)),v.y<0&&v.negate();let r=v.length();for(let i=0;i<3;i++){let a=y(t[e+i*3],t[e+i*3+1],t[e+i*3+2]);a<0||(f[a*3]+=v.x,f[a*3+1]+=v.y,f[a*3+2]+=v.z,p[a*3]+=n[e+i*3]*r,p[a*3+1]+=n[e+i*3+1]*r,p[a*3+2]+=n[e+i*3+2]*r,m[a]+=r)}}}for(let e of b){let n=e.geometry,r=n.attributes.position.array,i=new Float32Array(n.attributes.normal.array),a=new Float32Array(n.attributes.color.array);for(let e=0;e<r.length;e+=3){let t=y(r[e],r[e+1],r[e+2]);t<0||!m[t]||(v.fromArray(f,t*3).normalize(),i[e]=v.x,i[e+1]=v.y,i[e+2]=v.z,a[e]=p[t*3]/m[t],a[e+1]=p[t*3+1]/m[t],a[e+2]=p[t*3+2]/m[t])}e.userData.soft={normal:new t(i,3),color:new t(a,3)},e.userData.flat={normal:n.attributes.normal,color:n.attributes.color}}}function a(e){let r=e.attributes.position.array,i=new Map,a=new n,o=new n,s=new n,c=new n,l=e=>`${r[e].toFixed(3)},${r[e+1].toFixed(3)},${r[e+2].toFixed(3)}`;for(let e=0;e<r.length;e+=9){o.fromArray(r,e),s.fromArray(r,e+3),c.fromArray(r,e+6),a.subVectors(s,o).cross(c.sub(o));for(let t=0;t<3;t++)(i.get(l(e+t*3))??i.set(l(e+t*3),new n).get(l(e+t*3))).add(a)}let u=new Float32Array(r.length);for(let e=0;e<r.length;e+=3)i.get(l(e)).clone().normalize().toArray(u,e);return new t(u,3)}var o=null;function s(t){let n=t.scene.getObjectByName(`terrain`),s={ctx:t,terrain:n,rocks:[]};if(o=s,n){n.children[0]?.userData.soft||i(n,t.hm);let e=n.children[0].material;if(!e.userData.softPatched){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.()??``;e.onBeforeCompile=(n,i)=>{t?.call(e,n,i),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
#ifdef SOFT_TERRAIN
`+r+`
#endif`).replace(`#include <color_fragment>`,`#include <color_fragment>
#ifdef SOFT_TERRAIN
  diffuseColor.rgb = softDetail(vWorldPosCS, diffuseColor.rgb);
#endif`)},e.customProgramCacheKey=()=>n+`|soft-terrain`,e.userData.softPatched=!0}for(let e of n.children)e.userData.soft&&(e.geometry.setAttribute(`normal`,e.userData.soft.normal),e.geometry.setAttribute(`color`,e.userData.soft.color));e.flatShading=!1,e.defines={...e.defines??{},SOFT_TERRAIN:``},e.needsUpdate=!0}if(t.details?.traverse(e=>{if(!e.isInstancedMesh||!e.parent?.userData.rocks)return;let t=e.geometry;t.userData.flatNormal??=t.attributes.normal,t.userData.softNormal??=a(t),t.setAttribute(`normal`,t.userData.softNormal),e.material.flatShading&&(e.material.flatShading=!1,e.material.needsUpdate=!0),s.rocks.push(e)}),t.sky?.meshClouds?.setSoft(!0),t.dayNight?.setSoft?.(!0),t.post){let n=e.flora?.nearRadius??170;t.post.dof={start:n*.85,end:n*3.2,radius:5.5,veil:.32,veil0:n*.6,veil1:n*6}}}function c(){if(!o)return;let{ctx:e,terrain:t,rocks:n}=o;if(t){for(let e of t.children)e.userData.flat&&(e.geometry.setAttribute(`normal`,e.userData.flat.normal),e.geometry.setAttribute(`color`,e.userData.flat.color));let e=t.children[0].material;e.flatShading=!0,delete e.defines.SOFT_TERRAIN,e.needsUpdate=!0}for(let e of n){let t=e.geometry;t.userData.flatNormal&&t.setAttribute(`normal`,t.userData.flatNormal),e.material.flatShading||(e.material.flatShading=!0,e.material.needsUpdate=!0)}e.sky?.meshClouds?.setSoft(!1),e.dayNight?.setSoft?.(!1),e.post&&(e.post.dof=null),o=null}export{s as softWorldEnter,c as softWorldExit};