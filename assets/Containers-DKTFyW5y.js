import{Ma as e,O as t,U as n,Wr as r,Yn as i,ar as a,ir as o,no as s,qt as c,ro as l,s as u,sn as d,tr as f}from"./three.core-BF58tRDi.js";import{T as p,u as m}from"./achievementModels-BLUXtyeY.js";import{t as h}from"./BufferGeometryUtils-BAlJq1A-.js";import{E as g,Q as _,T as v,X as y,Z as b,et as x,i as S,t as C,u as w}from"./main-BT4S2IiH.js";import{r as T}from"./noise-EblY29bR.js";import{t as E}from"./BiomeFlora-d437btVp.js";var D=1.42,O=new l(.2,0,.05),k=.42,A=2.1,ee=230,te=110,j=new l(0,1,0),M=e=>e.g>e.r*1.08&&e.g>e.b*1.3;function N(e,t,n,r){let i=e.heightAt(t,n);return v(e,t,i,n,1/Math.sqrt(1+e.slopeAt(t,n,2)**2),e.yScale,r),i}var P=(e,t,n)=>{let r=Math.sin(e.rot),i=Math.cos(e.rot);return[e.x+t*i+n*r,e.z-t*r+n*i]};function F(e){let t=T(900+Number(e.id)*37),n=[],r=t()<.5?-1:1,i=(r,i,a)=>{let[o,s]=P(e,r,i),c=D*a;if(_(e,o,s)<c||i>2&&Math.abs(r)<2.6+c||n.some(e=>Math.hypot(e.cx-o,e.cz-s)<(c+e.R)*.5))return;let l=t()*Math.PI*2,u=O.clone().multiplyScalar(a).applyAxisAngle(j,l);n.push({x:o-u.x,z:s-u.z,cx:o,cz:s,R:c,k:a,sy:a*(.9+t()*.45),turn:l})},a=e=>D*e+.02+t()*.12;for(let e of[-1,1]){let n=.85+t()*.5;i(e*(b.x*.75+t()*.5),-b.z-a(n),n)}for(let e of[-1,1]){let n=.6+t()*.35;i(e*(b.x+a(n)),-b.z+.2+t()*.7,n)}for(let e of[-1,1]){let n=e===r?6:3;for(let o=0;o<n;o++){let s=.32+t()*(e===r?.34:.24);i(e*(b.x+a(s)),-b.z+.9+(o+t()*.8)/n*4.4,s)}}for(let e=0;e<6;e++){let e=t()*Math.PI*2,n=4+t()*3.2,r=.4+t()*.6,a=Math.sin(e)*n*.85,o=Math.cos(e)*n-.8;o>.5&&Math.abs(a)<4||i(a,o,r)}return n}var I=.92;function ne(e,t,n,r,i){let a=1-f.smoothstep(n,.2,A),o=Math.min((.75+a*.95)*(.8+i()*.45),I/r*(.75+i()*.25));return t>b.z&&t<y.z+y.len+.4&&Math.abs(e)<2.5?Math.min(o,.24/r):o}var re=class{constructor(e,t){this.ctx=e,this._bushes(t),this._grass(t)}_bushes(e){let{hm:t,details:i}=this.ctx,a=null;i?.traverse(e=>{e.userData.flora===`bush`&&(a=e)});let s=a?.children.find(e=>e.isInstancedMesh);if(!s)return;let c=e.flatMap(e=>F(e)),u=new d(s.geometry,s.material,c.length);u.customDepthMaterial=s.customDepthMaterial,u.castShadow=s.castShadow,u.receiveShadow=!0,u.name=`container-bushes`;let f=new o,p=new r,m=new n,h=new n,g=T(77);c.forEach((e,r)=>{let i=N(t,e.x,e.z,h);u.setMatrixAt(r,f.compose(new l(e.x,i-.1,e.z),p.setFromAxisAngle(j,e.turn),new l(e.k,e.sy,e.k)));let a=M(h)?0:.5;u.setColorAt(r,m.set(`#6f8f3a`).lerp(new n(`#9aa34e`),a+g()*.5))}),u.computeBoundingSphere(),a.add(u),this.bushes=u}_grass(e){let{hm:t,scene:i,layers:a}=this.ctx;this.group=new c,this.group.name=`flora-bio-containers`,this.kinds={};let s=!!a?.has(`grassCarpet`);this.spots=[];let u=new o,f=new r,p=new n,m=new n(`#d9dcc4`);for(let n of e){let e=T(4e3+Number(n.id)*53),r={};for(let i=0;i<ee;i++){let i=2*b.x,a=2*b.z,o=2*(i+a),c=e()*o,d=.55+e()*.55,h=.03+k*d+e()**1.9*A,_,v;c<a?(_=b.x+h,v=-b.z+c):(c-=a)<a?(_=-b.x-h,v=-b.z+c):(c-=a)<i?(_=-b.x+c,v=b.z+h):(_=-b.x+c-i,v=-b.z-h);let y=(e()-.5)*h*1.6;Math.abs(_)>b.x?v+=y:_+=y;let[x,S]=P(n,_,v),C=N(t,x,S,p);if(C<.4||g(t,x,S).kind===`water`)continue;let w=M(p),T=e(),D=w?T<.5?`grass`:`panicle`:T<.55?`stipa`:T<.8?`grass`:`leymus`;D===`stipa`&&p.lerp(m,.2),p.multiplyScalar(.9+e()*.16);let O=ne(_,v,h-k*d,(this.kinds[D]??=E(D,{detail:s})).h,e);u.compose(new l(x,C-.07,S),f.setFromAxisAngle(j,e()*Math.PI*2),new l(d,O,d)),(r[D]??=[]).push([u.clone(),p.clone()])}let i=new c;for(let[e,t]of Object.entries(r)){let n=this.kinds[e],r=new d(n.geo,n.mat,t.length);t.forEach(([e,t],n)=>(r.setMatrixAt(n,e),r.setColorAt(n,t))),r.receiveShadow=!0,r.name=`container-`+e,r.computeBoundingSphere(),i.add(r)}this.group.add(i),this.spots.push({root:i,at:new l(n.x,t.heightAt(n.x,n.z),n.z)})}i.add(this.group)}update(e){for(let t of this.spots)t.root.visible=e.position.distanceTo(t.at)<te}dispose(){this.bushes&&(this.bushes.removeFromParent(),this.bushes.dispose()),this.group.traverse(e=>e.isInstancedMesh&&e.dispose()),this.group.removeFromParent();for(let e of Object.values(this.kinds)){e.geo.dispose();for(let t of[e.mat.map,e.mat.alphaMap])t?.dispose();e.mat.dispose()}}},L=`Интересно, что здесь делает этот запертый контейнер?`,ie=15,ae=28,oe=1800,R=`allkhon.containers`,z=new Set;try{for(let e of JSON.parse(localStorage.getItem(R)??`[]`))z.add(e)}catch{}function B(e){if(!z.has(e)){z.add(e);try{localStorage.setItem(R,JSON.stringify([...z]))}catch{}}}var V=null;function H(){return V??=(async()=>{let[t,n]=await Promise.all([new p().parseAsync(await m(`models/container.glb`),``),new e().loadAsync(`textures/container-numbers.png`)]);return n.flipY=!1,n.anisotropy=8,t.scene.traverse(e=>{e.isMesh&&(e.material.map&&(e.material.map.anisotropy=8),e.material.metalness=0)}),{scene:t.scene,clip:t.animations.find(e=>e.name===`Open_Both`),numbers:n}})(),V.catch(()=>V=null),V}function U({scene:e,clip:t},n){let r=new u(e);if(n&&t){let e=r.clipAction(t);e.setLoop(i).clampWhenFinished=!0,e.play(),r.update(t.duration)}e.updateMatrixWorld(!0);let a=new Map;return e.traverse(e=>{e.isMesh&&(a.has(e.material)||a.set(e.material,[]),a.get(e.material).push(e.geometry.clone().applyMatrix4(e.matrixWorld)))}),r.stopAllAction(),e.updateMatrixWorld(!0),[...a].map(([e,t])=>{let n=h(t);for(let e of t)e.dispose();return{geometry:n,material:e}})}var W=[[.56,.033,.839,.173],[.56,.238,.839,.378],[.287,.565,.487,.712]],G=`Blue exterior with markings`;function K(e,t,n){let r=e.clone();return r.onBeforeCompile=e=>{e.uniforms.tNumbers={value:t},e.uniforms.uCell={value:new s(n%2/2,Math.floor(n/2)/4)},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tNumbers; uniform vec2 uCell;
float numberPaint(vec2 uv, vec4 r) {
  vec2 p = (uv - r.xy) / (r.zw - r.xy);
  if (p.x < 0.0 || p.y < 0.0 || p.x > 1.0 || p.y > 1.0) return 0.0;
  vec2 k = vec2(0.5, 0.25) / (r.zw - r.xy);
  return textureGrad(tNumbers, uCell + p * vec2(0.5, 0.25), dFdx(uv) * k, dFdy(uv) * k).r;
}`).replace(`#include <map_fragment>`,`#include <map_fragment>
{
  float paint = 0.0;
${W.map(e=>`  paint = max(paint, numberPaint(vMapUv, vec4(${e.map(e=>e.toFixed(4)).join(`, `)})));`).join(`
`)}
  float rust = smoothstep(-0.03, 0.05, diffuseColor.r - diffuseColor.b);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.79, 0.74), paint * 0.94 * (1.0 - rust * 0.9));
}`)},r.customProgramCacheKey=()=>`container-number`,r}var q=new l(-9,-5,-2.98),J=new l(9,8,26),se=e=>{let t=S(e,{uniforms:{uTime:{value:0}},vertexShader:`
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
      const vec3 LO = vec3(${q.toArray().map(e=>e.toFixed(2)).join(`, `)});
      const vec3 HI = vec3(${J.toArray().map(e=>e.toFixed(2)).join(`, `)});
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
      }`});return t.side=1,t},Y=new l,X=new r,ce=new l(0,1,0),Z=class{constructor(e){this.ctx=e,this.dream=!!e.layers?.has(`dream`),this.t=0,this.gone=!1,this.items=C(e.hm).map(t=>({...t,...x(e.hm,t),near:!1}));for(let e of this.items)e.body=this._collider(e);this.over=new re(e,this.items),this.ready=this._build().catch(e=>console.warn(`Контейнеры не построились`,e)),e.hud.mapContainers=()=>this.items.filter(e=>z.has(e.id))}async _build(){let e=await H();this.gone||(this.parts=U(e,this.dream),this.mats=[],this.group=new c,this.group.name=`containers`,this.group.userData.items=this.items,this.items.forEach((t,n)=>{let r=t.root=new c;r.name=`container:`+t.id,r.position.copy(t.position),r.quaternion.copy(t.quaternion);for(let{geometry:t,material:i}of this.parts){let o=i.name===G,s=new a(t,o?K(i,e.numbers,n):i);o&&this.mats.push(s.material),s.castShadow=s.receiveShadow=!0,r.add(s)}this.group.add(r)}),this.ctx.scene.add(this.group),this.dream&&this.ctx.post&&this._glow())}_glow(){let{post:e}=this.ctx,n=new l().subVectors(J,q);this.glowGeo=new t(n.x,n.y,n.z).translate(...new l().addVectors(J,q).multiplyScalar(.5)),this.glow=new c,this.glow.name=`dream-containers`;for(let t of this.items){let n=t.glow=new a(this.glowGeo,se(e));n.position.copy(t.position),n.quaternion.copy(t.quaternion),n.renderOrder=118,this.glow.add(n)}e.dreamScene.add(this.glow)}_collider(e){let{world:t}=this.ctx.physics,n=e.position,r=e.quaternion,i=t.createRigidBody(w.RigidBodyDesc.fixed().setTranslation(n.x,n.y,n.z).setRotation({x:r.x,y:r.y,z:r.z,w:r.w})),a=(e,n,r,a,o,s,c=null)=>{let l=w.ColliderDesc.cuboid(e,n,r).setTranslation(a,o,s);c&&l.setRotation({x:c.x,y:c.y,z:c.z,w:c.w}),t.createCollider(l,i)},{x:o,y:s,z:c}=b;if(!this.dream)a(o,s,c,0,s,0);else{a(o,y.floor/2,c,0,y.floor/2,0),a(o,.05,c,0,2*s-.05,0);for(let e of[-1,1])a(.03,s,c,e*(o-.03),s,0),X.setFromAxisAngle(ce,e*1.955),Y.set(-e*.58,1.34,-.02).applyQuaternion(X),a(.57,1.12,.035,e*y.x+Y.x,Y.y,y.z+Y.z,X);a(o,s,.04,0,s,-c+.04),X.setFromAxisAngle(Y.set(1,0,0),.3),a(y.x-.1,.03,.6,0,y.floor-.2,c+.53,X)}return i}update(e){this.t+=e;let{vehicles:t,camera:n,hud:r}=this.ctx;n&&this.over.update(n);let i=t?.current?.position;for(let e of this.items){if(i){let t=Y.copy(e.position).distanceTo(i);!e.near&&t<ie?(e.near=!0,B(e.id),this.dream||r?.toast?.(L,4200)):e.near&&t>ae&&(e.near=!1)}e.root&&n&&(e.root.visible=n.position.distanceTo(e.position)<oe),e.glow&&n&&(e.glow.visible=e.root.visible,e.glow.material.uniforms.uTime.value=this.t%1e3)}}dispose(){this.gone=!0,this.ctx.hud.mapContainers=null,this.over.dispose(),this.group?.removeFromParent(),this.glow?.removeFromParent();for(let{geometry:e}of this.parts??[])e.dispose();for(let e of this.mats??[])e.dispose();for(let e of this.items)e.glow?.material.dispose(),this.ctx.physics.world.removeRigidBody(e.body);this.glowGeo?.dispose(),this.items=[]}},Q=null;function le(e){Q=new Z(e)}function $(){Q?.dispose(),Q=null}var ue=e=>Q?.update(e);async function de(){return(await H()).scene}export{L as CONTAINER_TEXT,Z as Containers,de as containerModel,le as containersEnter,$ as containersExit,ue as containersUpdate};