import{O as e,Qt as t,Wr as n,an as r,ar as i,in as a,j as o,jr as s,lr as c,no as l,qt as u,ro as d,tr as f}from"./three.core-BF58tRDi.js";import{i as p,n as m}from"./config-DU8RbQzb.js";import{B as h,H as g,R as _,U as v,V as y,W as b,z as x}from"./Terrain-Bt-Ri41R.js";import{n as S}from"./Lasers-wnw6EcHs.js";import{a as C}from"./SoftWorld-_3ktYROu.js";var w=11,T=46,E={r:.95,h:2.7,y0:-.12},D=`
  uniform sampler2D uNoise;
  float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return textureLod(uNoise, (i + f + 0.5) / 256.0, 0.0).r; }
  float n3(vec3 p) { float z = floor(p.z), f = p.z - z; f = f * f * (3.0 - 2.0 * f);
    return mix(n2(p.xy + z * vec2(37.0, 17.0)), n2(p.xy + (z + 1.0) * vec2(37.0, 17.0)), f); }`,O=`
  varying vec3 vP, vView, vCam; varying vec2 vProj;
  void main() {
    vCam = cameraPosition - modelMatrix[3].xyz;
    vP = position;
    vec4 v = modelViewMatrix * vec4(position, 1.0);
    vView = v.xyz;
    vProj = vec2(projectionMatrix[2][2], projectionMatrix[3][2]);
    gl_Position = projectionMatrix * v;
  }`,k=`
  varying vec3 vP, vView, vCam; varying vec2 vProj;
  float sceneT() { float ndc = texture2D(tSceneDepth, gl_FragCoord.xy / uRes).x * 2.0 - 1.0; return (-vProj.y / (ndc + vProj.x)) / vView.z; }`,A=class{constructor(n,o,c=1){this.scene=n.dreamScene,this.t=Math.random()*50;let d=this.time={value:0},f=this.pulse={value:1},p=this.lean={value:new l},m=this.group=new u;m.name=`dream-campfire`,m.position.copy(o);let h=E.r*c,g=E.h*c,_=E.y0*c,v=e=>e.toFixed(3),y=new i(new e(h*2,g,h*2).translate(0,_+g/2,0),S(n,{uniforms:{uTime:d,uNoise:C(),uLean:p},vertexShader:O,fragmentShader:D+k+`
        uniform float uTime; uniform vec2 uLean;
        const vec3 LO = vec3(${v(-h)}, ${v(_)}, ${v(-h)}), HI = vec3(${v(h)}, ${v(_+g)}, ${v(h)});
        vec2 fire(vec3 p) {
          p /= ${v(c)};
          float y = max(p.y, 0.0), r0 = max(abs(p.x), abs(p.z));
          p.xz -= uLean * y * y * 0.3;
          if (length(p.xz) > 0.62 + 0.3 * y || y > 2.5) return vec2(0.0);
          float rise = uTime * 2.3;
          vec3 q = vec3(p.x * 2.3, p.y * 0.95 - rise * 0.8, p.z * 2.3);
          p.xz += (vec2(n3(q), n3(q + 31.7)) - 0.5) * (0.1 + 0.52 * y);
          float n = n3(vec3(p.x * 4.8, p.y * 1.5 - rise * 1.3, p.z * 4.8)) * 0.62 + n3(vec3(p.x * 10.5, p.y * 2.9 - rise * 2.2, p.z * 10.5)) * 0.38;
          float top = 1.45 + 0.75 * n2(vec2(uTime * 1.3, 4.0));
          float h = y / top, r = length(p.xz);
          float body = 0.47 * pow(max(1.0 - h, 0.0), 0.75) * smoothstep(-0.25, 0.25, h + 0.12);
          float d = body - r + (n - 0.52) * (0.46 + 0.6 * h);
          float k = smoothstep(0.0, 0.16, d) * smoothstep(-0.1, 0.08, p.y) * (1.0 - smoothstep(0.72, 0.93, r0)) * (1.0 - smoothstep(2.15, 2.5, p.y));
          return vec2(k, clamp(d * 2.3 + (n - 0.5) * 0.9 + 0.36 * exp(-h * 3.2) + 0.14 - h * 0.5, 0.0, 1.0));
        }
        void main() {
          vec3 ray = vP - vCam, a = (LO - vCam) / ray, b = (HI - vCam) / ray, lo = min(a, b);
          float t0 = clamp(max(max(lo.x, lo.y), lo.z), 0.0, 1.0), t1 = min(1.0, sceneT());
          if (t1 <= t0) discard;
          float len = (t1 - t0) * length(ray) / ${v(c)}, st = len / 15.0, trans = 1.0;
          float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + uTime * 7.0);
          vec3 L = vec3(0.0);
          for (int i = 0; i < 15; i++) {
            vec2 e = fire(vCam + ray * mix(t0, t1, (float(i) + j) / 15.0));
            if (e.x <= 0.0) continue;
            float w = e.x * st * trans;
            L += w * vec3(1.9 + 1.6 * e.y, 3.0 * smoothstep(0.66, 1.0, e.y), 3.4 * smoothstep(0.22, 0.85, e.y));
            trans *= exp(-e.x * st * 2.6);
          }
          gl_FragColor = vec4(L.x, L.y, 0.0, L.z);
        }`}));y.material.side=1;let b=new r().copy(new s(2,2));b.instanceCount=T,b.setAttribute(`aSeed`,new a(Float32Array.from({length:T},(e,t)=>t*7.13+.37),1));let x=new i(b,S(n,{uniforms:{uTime:d,uLean:p},vertexShader:`
        attribute float aSeed; uniform float uTime; uniform vec2 uLean; varying vec2 vUv; varying float vA, vHot;
        float h(float x) { return fract(sin(x * 78.23) * 9631.7); }
        vec3 at(float u, float r) {
          float a = h(r) * 6.283, up = 1.0 - pow(1.0 - u, 1.6);
          vec3 p = vec3(cos(a), 0.0, sin(a)) * (0.28 * h(r + 1.0) + 0.9 * u * u * h(r + 2.0));
          p.y = 0.25 + up * (1.8 + 3.6 * h(r + 3.0));
          p.xz += vec2(sin(r + u * 9.0), cos(r * 1.7 + u * 8.0)) * 0.26 * u + uLean * p.y * 0.35;
          return p * ${v(c)};
        }
        void main() {
          vUv = uv;
          float q = uTime * (0.32 + 0.4 * h(aSeed)) + h(aSeed + 5.0), u = fract(q), r = aSeed + floor(q) * 3.7;
          vA = smoothstep(0.0, 0.05, u) * pow(1.0 - u, 1.2) * step(0.25, h(r + 6.0)) * (0.7 + 0.3 * sin(uTime * 31.0 + r));
          vHot = 1.0 - u;
          vec4 c = modelViewMatrix * vec4(at(u, r), 1.0), c2 = modelViewMatrix * vec4(at(u + 0.012, r), 1.0);
          vec2 dir = c2.xy - c.xy; float l = length(dir); dir = l > 1e-5 ? dir / l : vec2(0.0, 1.0);
          float sz = 0.02 + 0.018 * h(r + 7.0), tail = sz + min(l * 1.6, 0.16);
          gl_Position = projectionMatrix * (c + vec4(dir * position.y * tail + vec2(dir.y, -dir.x) * position.x * sz, 0.0, 0.0));
        }`,fragmentShader:`
        varying vec2 vUv; varying float vA, vHot;
        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p), k = exp(-r * r * 4.0) * (1.0 - smoothstep(0.8, 1.0, r)) * vA * dreamVisible();
          gl_FragColor = vec4(k * 2.6, k * k * vHot * 1.1, 0.0, k * vHot * 2.6);
        }`})),A=new i(new t(w*1.08,2),S(n,{uniforms:{uPulse:f,uTime:d,uNoise:C(),uLean:p},vertexShader:O,fragmentShader:D+k+`
        uniform float uPulse, uTime; uniform vec2 uLean;
        void main() {
          float ts = sceneT();
          vec3 ray = vP - vCam, src = vec3(uLean.x * 0.4, 0.8, uLean.y * 0.4);
          float len = length(ray), T = clamp(ts, 0.0, 1.0) * len; vec3 rd = ray / len, o = vCam - src;
          float tc = -dot(o, rd), M = sqrt(max(dot(o, o) - tc * tc, 0.0) + 0.5);
          float air = (atan((T - tc) / M) + atan(tc / M)) / M * (1.0 - smoothstep(3.5, ${(w*.95).toFixed(1)}, M)) * 0.03 * uPulse;
          float L = 0.0, ember = 0.0, hot = 0.0;
          if (ts > 0.0 && ts < 1.0) {
            vec3 p = vCam + ray * ts, to = src - p;
            float d = length(to), k = 1.0 - smoothstep(0.0, ${w.toFixed(1)}, d);
            vec3 n = cross(dFdx(p), dFdy(p));
            n = normalize(n + 1e-9) * sign(dot(n, vCam - p) + 1e-9);
            float lam = 0.3 + 0.7 * max(0.0, dot(n, to / max(d, 1e-3)));
            L = k * k * lam / (0.95 + 0.2 * d * d) * uPulse;
            float r = length(p.xz) / ${v(c)};
            float bed = (1.0 - smoothstep(0.3, 0.62, r + (n2(p.xz * 6.0) - 0.5) * 0.35)) * step(abs(p.y), 0.6);
            float veins = n2(p.xz * 13.0 + 3.0) * 0.6 + n2(p.xz * 29.0) * 0.4;
            hot = bed * smoothstep(0.36, 0.72, veins) * (0.45 + 0.75 * n2(p.xz * 3.0 + vec2(uTime * 0.7, -uTime * 0.5)));
            ember = bed * 0.25 + hot * 1.3;
          }
          gl_FragColor = vec4(L * 0.7 + air + ember, hot * hot * 0.5, 0.0, L * 0.16 + hot * 0.9);
        }`}));A.material.side=1,A.renderOrder=116,y.renderOrder=122,x.renderOrder=123,x.frustumCulled=!1,m.add(A,y,x),this.scene.add(m)}update(e,t){this.t+=e,this.time.value=this.t%1e3;let n=this.t,r=Math.max(0,Math.sin(n*.83)*Math.sin(n*2.17+.6)-.55);this.pulse.value=1+.09*Math.sin(n*9.1)+.07*Math.sin(n*14.7+1)+.1*Math.sin(n*3.3)-r*.7,this.lean.value.set(Math.sin(n*.7)*.16+Math.sin(n*1.9+2)*.1,Math.cos(n*.57)*.16+Math.sin(n*2.3)*.08),t&&(this.group.visible=t.position.distanceToSquared(this.group.position)<36e4)}dispose(){this.group.removeFromParent(),this.group.traverse(e=>(e.geometry?.dispose(),e.material?.dispose()))}},j=[{id:`mug`,title:`Эмалированная кружка`,label:`Кружка`,take:`взять кружку`,done:`Кружка — в рюкзаке`,by:`Из лагеря у красной палатки`,about:`Жёлтая, со светлым ободком. Лежала на боку у костровища.`},{id:`rope`,title:`Синяя верёвка`,label:`Верёвка`,take:`взять верёвку`,done:`Верёвка — в рюкзаке`,by:`Из лагеря у красной палатки`,about:`Смотана в бухту и перехвачена посередине. Висела на рогатине.`}],M=`allkhon.backpack`,N=()=>{try{return JSON.parse(localStorage.getItem(M))??{}}catch{return{}}},P=()=>N().things??[];function ee(e){let t=N();t.things=[...new Set([...t.things??[],e])];try{localStorage.setItem(M,JSON.stringify(t))}catch{}}var te=2.6,ne=1.9,F=x.z+.9,I={x:1,z0:-1.6,z1:1.35},L={scale:1.35,x:.08,z:.15,floor:.045},R=700,z=7.4,B=`soft`,V=new c({vertexColors:!0,flatShading:!0,side:2}),H=V.clone();H.userData.winterGround=!0;var U=new n(.6063,0,-.3238,.7263).normalize(),W=new d(0,1,0),G=class{constructor(e){this.ctx=e,this.placed=this.gone=!1,this.meshes=[],this.bodies=[],this.things=[]}_place(){this.placed=!0;let{hm:e,roads:t}=this.ctx,r=v(e,t);if(!r)return;let{x:i,z:a,rot:o}=r,s=b(e,r,0,0,x.x,x.z);s.position.y+=Math.min(.3,s.lift)-.03,this._mesh(`camp-tent`,`tent`,s.position,s.quaternion,h,e=>this.body=this._cloth(e));let c=new d(L.x,L.floor*h,L.z).applyQuaternion(s.quaternion).add(s.position);this._mesh(`camp-bag`,`tent-bag`,c,s.quaternion,L.scale);let l=(t,n,i,a)=>{let o=b(e,r,_[n].x,_[n].z,i,a);return this._mesh(`camp-`+t,`tent-`+t,o.position,o.quaternion,y)},u=l(`fire`,`fire`,.8,.65);l(`branches`,`branches`,.6,.6);let f=(t,i,a)=>{let s=g(r,_[i].x,_[i].z);return this._mesh(`camp-`+t,`tent-`+t,new d(s.x,e.heightAt(s.x,s.z)-a,s.z),new n().setFromAxisAngle(W,o),y)},p=f(`stump`,`stump`,.08),m=f(`hanger`,`hanger`,.12);this._post(u.position,.72,.45),this._post(p.position,.32,.5),this._post(m.position,.1,1.4);let S=this._mesh(`camp-rope`,`camp-thing:rope`,m.position,m.quaternion,y),C=b(e,r,_.mug.x,_.mug.z,.15,.15),w=this._mesh(`camp-mug`,`camp-thing:mug`,C.position.clone().addScaledVector(W,.121*y),C.quaternion.clone().multiply(U),y),T=P(),E={rope:m.position.clone().addScaledVector(W,.87*y),mug:w.position.clone()};for(let e of j){let t={...e,mesh:{rope:S,mug:w}[e.id],pos:E[e.id],h:{rope:.45,mug:.16}[e.id],taken:T.includes(e.id)};t.mesh.visible=!t.taken,this.things.push(t)}this.ctx.layers?.has(`dream`)&&this.ctx.post?.dreamScene&&(this.fire=new A(this.ctx.post,u.position.clone().addScaledVector(W,.1),y));let D=new d(Math.sin(o),0,Math.cos(o));this.at={x:i,y:s.position.y,z:a,rot:o,fwd:D,slope:s.pitch},this.door=g(r,0,F),this.wake={...g(r,0,z),heading:o}}_onSnow(e){this.snowed=!0;let{hm:t}=this.ctx,n=new d,r=new Map,i=(r,i,a)=>{let o=0;for(let s=-2;s<=2;s++)for(let c=-2;c<=2;c++)n.set(s/2*i,0,c/2*a).applyQuaternion(r.quaternion).add(r.position),o=Math.max(o,t.heightAt(n.x,n.z)+e.depthAt(n.x,n.z)-n.y);return Math.min(1.6,o)},a=e=>this.meshes.find(t=>t.name===e),o=i(a(`tent`),x.x,x.z),s=i(a(`tent-hanger`),.1,.1)-.15;for(let e of this.meshes)r.set(e,{tent:o,"tent-bag":o,"tent-hanger":s,"camp-thing:rope":s}[e.name]??i(e,.3,.3)-.03);for(let e of this.bodies){let t=e.translation(),n=this.meshes.find(e=>Math.abs(e.position.x-t.x)<.01&&Math.abs(e.position.z-t.z)<.01&&Math.abs(e.position.y-t.y)<.01);n&&e.setTranslation({x:t.x,y:t.y+r.get(n),z:t.z},!0)}for(let e of this.things)e.pos.y+=r.get(e.mesh);for(let[e,t]of r)e.position.y+=t,e.updateMatrixWorld();this.at.snow=o}_mesh(e,t,n,r,a,s){let c=p(e),l=new i(c??new o,e===`camp-bag`&&this.ctx.layers?.has(`winter`)?H:V);return l.name=t,l.position.copy(n),l.quaternion.copy(r),l.scale.setScalar(a),l.castShadow=l.receiveShadow=!0,l.updateMatrixWorld(),this.ctx.scene.add(l),this.meshes.push(l),c?s?.(l):(l.frustumCulled=!1,m(e).then(e=>{e&&!this.gone&&(l.geometry=e,l.frustumCulled=!0,s?.(l))})),l}_cloth(e){let t=e.geometry.attributes.position,n=e.geometry.userData.part,r=new d,i=[];for(let a=0;a<t.count/3;a++)if(!(n&&n[a]!==1))for(let n=0;n<3;n++)i.push(...r.fromBufferAttribute(t,a*3+n).applyMatrix4(e.matrixWorld).sub(e.position).toArray());let a=this.ctx.physics.addFixedTrimesh(e.position,new Float32Array(i),Uint32Array.from({length:i.length/3},(e,t)=>t));return this.bodies.push(a),a}_post(e,t,n){let r=[];for(let e=0;e<8;e++)for(let i of[-.4,n])r.push(Math.cos(e*Math.PI/4)*t,i,Math.sin(e*Math.PI/4)*t);this.bodies.push(this.ctx.physics.addFixedConvex(e,new Float32Array(r)))}_inside(e){let t=this.at,n=e.position.x-t.x,r=e.position.z-t.z,i=Math.cos(t.rot),a=Math.sin(t.rot),o=n*i-r*a,s=n*a+r*i;return Math.abs(o)<I.x&&s>I.z0&&s<I.z1}get _onFoot(){let e=this.ctx.vehicles?.current;return this.at&&!K.on&&!this.ctx.layers?.busy&&e?.def?.kind===`walker`?e:null}canNap(){let e=this._onFoot;return!!e&&this.ctx.layers?.id!==B&&Math.hypot(e.position.x-this.door.x,e.position.z-this.door.z)<te}nearThing(){let e=this._onFoot,t=null,n=ne;if(e)for(let r of this.things){let i=Math.hypot(e.position.x-r.pos.x,e.position.z-r.pos.z);!r.taken&&i<n&&(t=r,n=i)}return t}update(e){this.placed||this._place();let t=this.at&&!this.snowed&&this.ctx.layers?.has(`winter`)&&this.ctx.layers.layer?.winter?.map;t&&this._onSnow(t);let n=this.ctx.camera;if(this.fire?.update(e,n),n&&this.at){let e=Math.hypot(n.position.x-this.at.x,n.position.z-this.at.z)<R;if(e!==this.near){this.near=e;for(let t of this.meshes)t.visible=e&&!this.things.some(e=>e.taken&&e.mesh===t)}}let r=this._onFoot;r&&this.ctx.layers?.id!==B&&this._inside(r)&&q(this,`in`)}dispose(){this.gone=!0,this.fire?.dispose();for(let e of this.meshes)e.removeFromParent();for(let e of this.bodies)this.ctx.physics.world.removeRigidBody(e);this.meshes=[],this.bodies=[],this.things=[],this.body=this.door=this.at=this.fire=null}},K={on:!1};function q(e,t=`door`){let{ctx:n}=e;e.body?.setEnabled(!1),Object.assign(K,{on:!0,phase:t,t:0,tent:e,ctx:n,at:e.at,door:e.door,wake:e.wake,lie:0})}var J=new n,Y=new d(1,0,0);function X(e,t){let n=K.ctx.vehicles.current;K.t+=e;let r={...t,forward:0,back:0,left:0,right:0,jump:0,boost:!1,turbo:!1,actions:[]};if(n?.def?.kind!==`walker`)return Q(),t;let i=n.position,a=K.at,o=(t,a,o)=>{let s=t-i.x,c=a-i.z;if(Math.hypot(s,c)<o)return!0;let l=(Math.atan2(s,c)-n.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;return n.yaw+=l*Math.min(1,e*6),r.forward=Math.abs(l)<.9?.75:0,!1};if(K.phase===`door`)(o(K.door.x,K.door.z,.4)||K.t>9)&&(K.phase=`in`,K.t=0);else if(K.phase===`in`)(o(a.x-a.fwd.x*.25,a.z-a.fwd.z*.25,.35)||K.t>9)&&(K.phase=`lie`,K.t=0);else if(K.phase===`lie`){let t=(Math.atan2(a.fwd.x,a.fwd.z)-n.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;n.yaw+=t*Math.min(1,e*5),K.lie=Math.min(1,K.lie+e/1.1),K.lie>=1&&K.phase===`lie`&&(K.phase=`dark`,K.ctx.layers.go(B,{fadeIn:2700,onDark:()=>re()}).then(()=>Q()))}return K.phase===`wake`&&!K.ctx.layers.busy&&(K.t>1.1&&(K.lie=Math.max(0,K.lie-e/1.5)),K.lie<=0)?(Z(n),Q(),r):(Z(n),r)}function Z(e){let t=f.smoothstep(K.lie,0,1);e.visual.quaternion.copy(J.setFromAxisAngle(Y,-t*(Math.PI/2+(K.at?.slope??0))));let n=K.at?.snow?K.at.snow-(K.ctx.layers.layer?.winter?.drive.lift??0):0;e.visual.position.y=t*(n-.24)}function re(){let e=K.ctx.vehicles;K.lie=0;let t=e.current;t?.visual&&Z(t);let n=K.ctx.cameraRig;e.teleport(K.wake,`land`),n?.profile&&(n.setProfile(n.profile),n.orbitYaw=n.orbitPitch=0,n.snap())}function ie(e){e.vehicles.current?.def.kind===`walker`&&(Object.assign(K,{on:!0,phase:`wake`,t:0,tent:null,ctx:e,at:null,lie:1}),Z(e.vehicles.current))}function Q(){let e=K.ctx?.vehicles?.current;e?.visual&&K.lie&&(K.lie=0,Z(e)),K.tent&&!K.tent.gone&&K.tent.body?.setEnabled(!0),Object.assign(K,{on:!1,tent:null,ctx:null,phase:null})}var $=null;function ae(e){$=new G(e)}function oe(){$?.dispose(),$=null}var se=e=>$?.update(e),ce=()=>!!$?.canNap();function le(){return $?.canNap()?(q($),!0):!1}var ue=()=>K.on,de=(e,t)=>K.on&&K.ctx?X(e,t):t,fe=()=>$?.things??[],pe=()=>$?.nearThing()??null;function me(e,t=!0){let n=$?.things.find(t=>t.id===e&&!t.taken);return n?(n.taken=!0,n.mesh.visible=!1,t&&ee(e),n):null}export{de as a,le as c,ie as d,j as f,ce as i,ue as l,me as n,ae as o,fe as r,oe as s,pe as t,se as u};