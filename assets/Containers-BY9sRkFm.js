import{Ma as e,O as t,Wr as n,Yn as r,ar as i,no as a,qt as o,ro as s,s as c}from"./three.core-BF58tRDi.js";import{T as l,u}from"./achievementModels-BLUXtyeY.js";import{t as d}from"./BufferGeometryUtils-BAlJq1A-.js";import{$ as f,X as p,Z as m,i as h,t as g,u as _}from"./main-BmU1yKKD.js";var v=`Интересно, что здесь делает этот запертый контейнер?`,y=15,b=28,x=1800,S=`allkhon.containers`,C=new Set;try{for(let e of JSON.parse(localStorage.getItem(S)??`[]`))C.add(e)}catch{}function w(e){if(!C.has(e)){C.add(e);try{localStorage.setItem(S,JSON.stringify([...C]))}catch{}}}var T=null;function E(){return T??=(async()=>{let[t,n]=await Promise.all([new l().parseAsync(await u(`models/container.glb`),``),new e().loadAsync(`textures/container-numbers.png`)]);return n.flipY=!1,n.anisotropy=8,t.scene.traverse(e=>{e.isMesh&&(e.material.map&&(e.material.map.anisotropy=8),e.material.metalness=0)}),{scene:t.scene,clip:t.animations.find(e=>e.name===`Open_Both`),numbers:n}})(),T.catch(()=>T=null),T}function D({scene:e,clip:t},n){let i=new c(e);if(n&&t){let e=i.clipAction(t);e.setLoop(r).clampWhenFinished=!0,e.play(),i.update(t.duration)}e.updateMatrixWorld(!0);let a=new Map;return e.traverse(e=>{e.isMesh&&(a.has(e.material)||a.set(e.material,[]),a.get(e.material).push(e.geometry.clone().applyMatrix4(e.matrixWorld)))}),i.stopAllAction(),e.updateMatrixWorld(!0),[...a].map(([e,t])=>{let n=d(t);for(let e of t)e.dispose();return{geometry:n,material:e}})}var O=[[.56,.033,.839,.173],[.56,.238,.839,.378],[.287,.565,.487,.712]],k=`Blue exterior with markings`;function A(e,t,n){let r=e.clone();return r.onBeforeCompile=e=>{e.uniforms.tNumbers={value:t},e.uniforms.uCell={value:new a(n%2/2,Math.floor(n/2)/4)},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tNumbers; uniform vec2 uCell;
float numberPaint(vec2 uv, vec4 r) {
  vec2 p = (uv - r.xy) / (r.zw - r.xy);
  if (p.x < 0.0 || p.y < 0.0 || p.x > 1.0 || p.y > 1.0) return 0.0;
  vec2 k = vec2(0.5, 0.25) / (r.zw - r.xy);
  return textureGrad(tNumbers, uCell + p * vec2(0.5, 0.25), dFdx(uv) * k, dFdy(uv) * k).r;
}`).replace(`#include <map_fragment>`,`#include <map_fragment>
{
  float paint = 0.0;
${O.map(e=>`  paint = max(paint, numberPaint(vMapUv, vec4(${e.map(e=>e.toFixed(4)).join(`, `)})));`).join(`
`)}
  float rust = smoothstep(-0.03, 0.05, diffuseColor.r - diffuseColor.b);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.79, 0.74), paint * 0.94 * (1.0 - rust * 0.9));
}`)},r.customProgramCacheKey=()=>`container-number`,r}var j=new s(-9,-5,-2.98),M=new s(9,8,26),N=e=>{let t=h(e,{uniforms:{uTime:{value:0}},vertexShader:`
      varying vec3 vLocal, vView, vCam; varying vec2 vProj;
      void main() {
        vLocal = position;
        vCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
        vec4 v = modelViewMatrix * vec4(position, 1.0);
        vView = v.xyz;
        vProj = vec2(projectionMatrix[2][2], projectionMatrix[3][2]);
        gl_Position = projectionMatrix * v;
      }`,fragmentShader:`
      uniform float uTime;
      varying vec3 vLocal, vView, vCam; varying vec2 vProj;
      const vec3 LO = vec3(${j.toArray().map(e=>e.toFixed(2)).join(`, `)});
      const vec3 HI = vec3(${M.toArray().map(e=>e.toFixed(2)).join(`, `)});
      float beam(vec3 p, float d) {
        vec2 q = abs(p.xy - vec2(0.0, 1.33)) / vec2(1.12 + d * 0.32, 1.12 + d * 0.24);
        return (1.0 - smoothstep(0.45, 1.0, q.x)) * (1.0 - smoothstep(0.45, 1.0, q.y));
      }
      void main() {
        vec3 ray = vLocal - vCam;
        vec3 a = (LO - vCam) / ray, b = (HI - vCam) / ray, lo = min(a, b);
        float t0 = clamp(max(max(lo.x, lo.y), lo.z), 0.0, 1.0);
        float ndc = texture2D(tSceneDepth, gl_FragCoord.xy / uRes).x * 2.0 - 1.0;
        float ts = (-vProj.y / (ndc + vProj.x)) / vView.z;
        float t1 = min(1.0, ts);
        if (t1 <= t0) discard;
        float len = (t1 - t0) * length(ray), sum = 0.0;
        float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
        for (int i = 0; i < 16; i++) {
          vec3 p = vCam + ray * mix(t0, t1, (float(i) + j) / 16.0);
          float d = p.z - 2.95;
          if (d < 0.0) sum += step(abs(p.x), 1.17) * step(abs(p.y - 1.33), 1.15) * 0.5;
          else sum += beam(p, d) * exp(-d / 6.5);
        }
        float L = sum / 16.0 * len * 0.32;
        if (ts <= 1.0) {
          vec3 p = vCam + ray * ts;
          float d = p.z - 2.95;
          if (d < 0.0) {
            float in_ = step(abs(p.x), 1.215) * step(p.y, 2.57) * step(0.12, p.y);
            if (abs(p.x) > 1.12) in_ *= step(0.0, ray.x * p.x);
            if (p.y > 2.42) in_ *= step(0.0, ray.y);
            if (p.y < 0.24) in_ *= step(ray.y, 0.0);
            if (p.z < -2.9) in_ *= step(ray.z, 0.0);
            L += in_ * (0.35 - d * 0.13);
          } else L += beam(p, d) * exp(-d / 8.0) * 0.75;
        }
        gl_FragColor = vec4(0.0, L * (0.96 + 0.04 * sin(uTime * 1.7)), 0.0, 1.0);
      }`});return t.side=1,t},P=new s,F=new n,I=new s(0,1,0),L=class{constructor(e){this.ctx=e,this.dream=!!e.layers?.has(`dream`),this.t=0,this.gone=!1,this.items=g(e.hm).map(t=>({...t,...f(e.hm,t),near:!1}));for(let e of this.items)e.body=this._collider(e);this.ready=this._build().catch(e=>console.warn(`Контейнеры не построились`,e)),e.hud.mapContainers=()=>this.items.filter(e=>C.has(e.id))}async _build(){let e=await E();this.gone||(this.parts=D(e,this.dream),this.mats=[],this.group=new o,this.group.name=`containers`,this.group.userData.items=this.items,this.items.forEach((t,n)=>{let r=t.root=new o;r.name=`container:`+t.id,r.position.copy(t.position),r.quaternion.copy(t.quaternion);for(let{geometry:t,material:a}of this.parts){let o=a.name===k,s=new i(t,o?A(a,e.numbers,n):a);o&&this.mats.push(s.material),s.castShadow=s.receiveShadow=!0,r.add(s)}this.group.add(r)}),this.ctx.scene.add(this.group),this.dream&&this.ctx.post&&this._glow())}_glow(){let{post:e}=this.ctx,n=new s().subVectors(M,j);this.glowGeo=new t(n.x,n.y,n.z).translate(...new s().addVectors(M,j).multiplyScalar(.5)),this.glow=new o,this.glow.name=`dream-containers`;for(let t of this.items){let n=t.glow=new i(this.glowGeo,N(e));n.position.copy(t.position),n.quaternion.copy(t.quaternion),n.renderOrder=118,this.glow.add(n)}e.dreamScene.add(this.glow)}_collider(e){let{world:t}=this.ctx.physics,n=e.position,r=e.quaternion,i=t.createRigidBody(_.RigidBodyDesc.fixed().setTranslation(n.x,n.y,n.z).setRotation({x:r.x,y:r.y,z:r.z,w:r.w})),a=(e,n,r,a,o,s,c=null)=>{let l=_.ColliderDesc.cuboid(e,n,r).setTranslation(a,o,s);c&&l.setRotation({x:c.x,y:c.y,z:c.z,w:c.w}),t.createCollider(l,i)},{x:o,y:s,z:c}=m;if(!this.dream)a(o,s,c,0,s,0);else{a(o,p.floor/2,c,0,p.floor/2,0),a(o,.05,c,0,2*s-.05,0);for(let e of[-1,1])a(.03,s,c,e*(o-.03),s,0),F.setFromAxisAngle(I,e*1.955),P.set(-e*.58,1.34,-.02).applyQuaternion(F),a(.57,1.12,.035,e*p.x+P.x,P.y,p.z+P.z,F);a(o,s,.04,0,s,-c+.04),F.setFromAxisAngle(P.set(1,0,0),.3),a(p.x-.1,.03,.6,0,p.floor-.2,c+.53,F)}return i}update(e){this.t+=e;let{vehicles:t,camera:n,hud:r}=this.ctx,i=t?.current?.position;for(let e of this.items){if(i){let t=P.copy(e.position).distanceTo(i);!e.near&&t<y?(e.near=!0,w(e.id),this.dream||r?.toast?.(v,4200)):e.near&&t>b&&(e.near=!1)}e.root&&n&&(e.root.visible=n.position.distanceTo(e.position)<x),e.glow&&n&&(e.glow.visible=e.root.visible,e.glow.material.uniforms.uTime.value=this.t%1e3)}}dispose(){this.gone=!0,this.ctx.hud.mapContainers=null,this.group?.removeFromParent(),this.glow?.removeFromParent();for(let{geometry:e}of this.parts??[])e.dispose();for(let e of this.mats??[])e.dispose();for(let e of this.items)e.glow?.material.dispose(),this.ctx.physics.world.removeRigidBody(e.body);this.glowGeo?.dispose(),this.items=[]}},R=null;function z(e){R=new L(e)}function B(){R?.dispose(),R=null}var V=e=>R?.update(e);async function H(){return(await E()).scene}export{v as CONTAINER_TEXT,L as Containers,H as containerModel,z as containersEnter,B as containersExit,V as containersUpdate};