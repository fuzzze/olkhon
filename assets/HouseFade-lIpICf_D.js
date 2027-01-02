import{Qr as e,no as t,ro as n,sr as r,wr as i}from"./three.core-BF58tRDi.js";var a={near:20,far:100},o={uHero:{value:new n},uHouseFade:{value:new t(a.near,a.far)},uHouseN:{value:1}},s=`#include <common>
attribute vec3 aHouse;
uniform vec3 uHero;
uniform vec2 uHouseFade;
float houseFade() { return clamp((distance(aHouse, uHero) - uHouseFade.x) / (uHouseFade.y - uHouseFade.x), 0.0, 1.0); }
`;function c(e){let t=e.clone();return t.color=e.color,t.alphaToCoverage=!0,t.onBeforeCompile=(n,r)=>{let i=e.userData.snow;e.userData.snow=t.userData.snow,e.onBeforeCompile.call(e,n,r),e.userData.snow=i,Object.assign(n.uniforms,o),n.vertexShader=n.vertexShader.replace(`#include <common>`,s+`varying float vHouse;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vHouse = houseFade();
        if (vHouse <= 0.0) transformed = aHouse; // дома нет — в точку, не растеризуется`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vHouse;
uniform float uHouseN;`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
        float houseA = 1.0;
        if (vHouse < 0.999) {
          float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          houseA = min(1.0, floor(vHouse * uHouseN + ign) / uHouseN);
          if (houseA <= 0.0) discard;
        }`).replace(`#include <opaque_fragment>`,`diffuseColor.a = houseA;
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>e.customProgramCacheKey()+`|house-fade`,t}function l(){let t=new r({depthPacking:e});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,o),e.vertexShader=e.vertexShader.replace(`#include <common>`,s).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed = mix(aHouse, transformed, smoothstep(0.0, 0.6, houseFade()));`)},t.customProgramCacheKey=()=>`house-fade-depth`,t}var u=class{constructor(e){this.meshes=e?.children.flatMap(e=>e.children)??[],this.on=!1,this.pairs=null,this.depth=null}add(e){this.meshes.push(e),this.on&&this._set(e,!0)}remove(e){let t=this.meshes.indexOf(e);t>=0&&this.meshes.splice(t,1)}_set(e,t){t?(this.pairs.has(e.material)||this.pairs.set(e.material,c(e.material)),e.userData.solid=e.material,e.material=this.pairs.get(e.material),e.customDepthMaterial=this.depth,e.onBeforeRender=d):(e.material=e.userData.solid,e.customDepthMaterial=void 0,e.onBeforeRender=i.prototype.onBeforeRender)}toggle(e){if(e!==this.on){this.on=e,e&&!this.pairs&&(this.pairs=new Map,this.depth=l());for(let t of this.meshes)this._set(t,e)}}update(e,t){if(this.toggle(e),e){o.uHero.value.copy(t);for(let[e,t]of this.pairs)e.emissiveIntensity!==t.emissiveIntensity&&(t.emissiveIntensity=e.emissiveIntensity)}}};function d(e){let t=e.getRenderTarget();o.uHouseN.value=Math.max(1,t?t.samples:e.getContextAttributes?.()?.antialias?4:1)}export{u as n,o as t};