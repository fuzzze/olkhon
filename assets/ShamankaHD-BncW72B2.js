import{Ft as e,Rt as t,Tn as n,U as r,W as i,an as a,yn as o}from"./achievements-DVpHfObC.js";import{r as s}from"./noise-EblY29bR.js";var c={SIZE:1024,HX:45,Y0:-6,YH:32,DETAIL:6},l={N:[0,0,512,256],S:[512,0,512,256],E:[0,256,512,256],W:[512,256,512,256],T:[0,512,512,512],D:[512,512,512,512]},u=`
uniform sampler2D shSkinMap;
varying vec3 vShP;
varying vec3 vShN;
vec2 shPx(vec2 o, vec2 wh, float h, float y) {
  return (o + vec2((h + ${c.HX.toFixed(1)}) / ${(2*c.HX).toFixed(1)}, (${(c.Y0+c.YH).toFixed(1)} - y) / ${c.YH.toFixed(1)}) * wh) / ${c.SIZE.toFixed(1)};
}
vec3 shSkin(vec3 base) {
  vec3 p = vShP, n = normalize(vShN);
  vec3 w = pow(abs(n), vec3(4.0));
  if (n.y < 0.0) w.y = 0.0;
  w /= max(1e-4, w.x + w.y + w.z);
  vec3 cx = n.x > 0.0 ? texture2D(shSkinMap, shPx(vec2(${l.E[0]}.0, ${l.E[1]}.0), vec2(512.0, 256.0), -p.z, p.y)).rgb
                      : texture2D(shSkinMap, shPx(vec2(${l.W[0]}.0, ${l.W[1]}.0), vec2(512.0, 256.0), p.z, p.y)).rgb;
  vec3 cz = n.z > 0.0 ? texture2D(shSkinMap, shPx(vec2(${l.S[0]}.0, ${l.S[1]}.0), vec2(512.0, 256.0), p.x, p.y)).rgb
                      : texture2D(shSkinMap, shPx(vec2(${l.N[0]}.0, ${l.N[1]}.0), vec2(512.0, 256.0), -p.x, p.y)).rgb;
  vec2 tuv = (vec2(${l.T[0]}.0, ${l.T[1]}.0) + (p.xz + ${c.HX.toFixed(1)}) / ${(2*c.HX).toFixed(1)} * 512.0) / ${c.SIZE.toFixed(1)};
  vec3 cy = texture2D(shSkinMap, tuv).rgb;
  vec3 c = cx * w.x + cy * w.y + cz * w.z;
  // фактура мрамора: бесшовный квадрат D, трипланарно, повтор ${c.DETAIL} м; средний тон ~0.5 → множитель ~1
  vec2 d0 = vec2(${l.D[0]}.0, ${l.D[1]}.0) / ${c.SIZE.toFixed(1)}, dS = vec2(512.0) / ${c.SIZE.toFixed(1)};
  vec3 q = p / ${c.DETAIL.toFixed(1)};
  float dx = texture2D(shSkinMap, d0 + fract(q.zy) * dS).r, dy = texture2D(shSkinMap, d0 + fract(q.xz) * dS).r, dz = texture2D(shSkinMap, d0 + fract(q.xy) * dS).r;
  float det = dx * w.x + dy * w.y + dz * w.z;
  c *= 0.62 + det * 0.76;
  return base * c;
}
`;function d(e,t){e.userData.skinMap={value:t};let n=e.onBeforeCompile;e.onBeforeCompile=(t,r)=>{n?.call(e,t,r),t.uniforms.shSkinMap=e.userData.skinMap,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vShP;
varying vec3 vShN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vShP = position;
  vShN = objectNormal;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
`+u).replace(`#include <color_fragment>`,`  diffuseColor.rgb = shSkin(diffuseColor.rgb);
#include <color_fragment>`)};let r=e.customProgramCacheKey?.()??``;return e.customProgramCacheKey=()=>r+`|shskin`,e}var f=`models/shamanka/`,p=null,m=null,h=null;async function g(){if(p)return p;let[e,c]=await Promise.all([fetch(f+`hd.json`).then(e=>e.json()),new o().loadAsync(f+`skin.png`)]);c.colorSpace=a,c.flipY=!1,c.anisotropy=8,c.generateMipmaps=!0;let l=new Float32Array(e.pos),u=l.length/9,m=new Float32Array(l.length),h=s(7),g=-1,_=1;for(let t=0;t<u;t++){let n=e.part[t];if(n!==g){let t=e.kinds[n];_=(t===`валун`||t===`камень`?.8:.86)*(.95+h()*.1),g=n}let r=_*(.985+h()*.03);for(let e=0;e<9;e++)m[t*9+e]=r}let v=new i;v.setAttribute(`position`,new r(l,3)),v.setAttribute(`color`,new r(m,3)),v.computeVertexNormals();let y=v.attributes.normal,b=new n;for(let e=0;e<y.count;e++)b.fromBufferAttribute(y,e),b.y+=.22,b.normalize(),y.setXYZ(e,b.x,b.y,b.z);v.computeBoundingSphere();let x=d(new t({vertexColors:!0}),c);x.userData.rockLike=!0;let S=new Uint32Array(l.length/3);for(let e=0;e<S.length;e++)S[e]=e;return p={g:v,mat:x,verts:l,idx:S},p}async function _(t){let n=t.pois?.find(e=>e.def.id===`shamanka`)?.def;if(!n?.rockMesh)return;let r=h={},i=await g();if(m||r!==h)return;let a=n.rockMesh,o=new e(i.g,i.mat);if(o.position.copy(a.position),o.castShadow=a.castShadow,o.receiveShadow=a.receiveShadow,o.userData.shamankaHD=!0,(a.parent??t.scene).add(o),a.visible=!1,n.rockBody)for(let e=0;e<n.rockBody.numColliders();e++)n.rockBody.collider(e).setEnabled(!1);m={def:n,mesh:o,body:t.physics.addFixedTrimesh({x:a.position.x,y:a.position.y,z:a.position.z},i.verts,i.idx),ctx:t}}function v(){if(h=null,!m)return;let{def:e,mesh:t,body:n,ctx:r}=m;if(t.parent?.remove(t),r.physics.world.removeRigidBody(n),e.rockMesh.visible=!0,e.rockBody)for(let t=0;t<e.rockBody.numColliders();t++)e.rockBody.collider(t).setEnabled(!0);m=null}var y=()=>m?{on:!0,tris:m.mesh.geometry.attributes.position.count/3}:{on:!1};export{_ as shamankaHDEnter,v as shamankaHDExit,y as shamankaHDState};