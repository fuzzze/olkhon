import{$r as e,A as t,Dt as n,E as r,F as i,Hn as a,Li as o,Lt as s,Qi as c,Rn as l,U as u,Wi as d,Wr as f,Yt as p,an as m,ar as h,do as g,ea as _,ft as v,in as y,io as b,ir as x,j as S,jr as C,jt as w,lr as T,no as E,pa as ee,qi as te,qt as ne,ro as D,sn as O,ta as k,tr as A}from"./three.core-BF58tRDi.js";import{o as j,t as M}from"./config-DU8RbQzb.js";import{c as re,l as N,n as P,ot as ie}from"./Terrain-Bt-Ri41R.js";import{r as F,t as I}from"./noise-EblY29bR.js";import{a as L,i as ae,n as oe,t as se}from"./SoftWorld-_3ktYROu.js";import{n as ce,t as le}from"./cliffTex-QPAuc9yJ.js";import{n as ue}from"./Water-CIhwbisI.js";import{i as de,r as fe,t as pe}from"./WaterMirror-C_S1VR0b.js";import{v as me}from"./kit-BwxI_if2.js";import{t as he}from"./containers-D6LZxYmV.js";import{a as ge,n as R}from"./containerPlace-BqeKv3kw.js";import{t as _e}from"./HouseFade-lIpICf_D.js";import{D as ve,a as ye}from"./StylizedFlora-hirZTPbH.js";import{t as be}from"./Rocks-Bp_kzTS1.js";import{a as xe,n as Se,t as Ce}from"./faunaModels-B1hlx5Fq.js";import{P as we,_ as Te,c as Ee,r as z,s as De}from"./defs-Du7fvuMs.js";var Oe={size:72,px:1536},ke={size:256,px:1024},B={size:176,px:512},Ae=256,V={uTrN:{value:null},uTrNB:{value:new D(1e6,1e6,Oe.size)},uTrF:{value:null},uTrFB:{value:new D(1e6,1e6,ke.size)},uObs:{value:null},uObsB:{value:new D(1e6,1e6,B.size)}},je=`
  uniform sampler2D uTrN, uTrF, uObs; uniform vec3 uTrNB, uTrFB, uObsB;
  vec3 trailAt(vec2 p) {
    vec2 a = (p - uTrNB.xy) / uTrNB.z, b = (p - uTrFB.xy) / uTrFB.z;
    float ka = smoothstep(0.5, 0.46, max(abs(a.x), abs(a.y))), kb = smoothstep(0.5, 0.42, max(abs(b.x), abs(b.y)));
    vec3 r = vec3(0.0);
    if (ka < 1.0 && kb > 0.0) r = textureLod(uTrF, b + 0.5, 0.0).rgb * kb;
    if (ka > 0.0) r = mix(r, textureLod(uTrN, a + 0.5, 0.0).rgb, ka);
    return r;
  }
  vec3 obsAt(vec2 p) {
    vec2 a = (p - uObsB.xy) / uObsB.z;
    float k = smoothstep(0.5, 0.4, max(abs(a.x), abs(a.y)));
    return k > 0.0 ? textureLod(uObs, a + 0.5, 0.0).rgb * k : vec3(0.0);
  }
`,Me=()=>{let e=new m;return e.setAttribute(`position`,new s([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),e.setIndex([0,1,2,0,2,3]),e},Ne=`
  attribute vec4 iA, iB;
  uniform vec3 uBox;
  varying vec2 vQ; varying vec4 vB; varying float vK;
  void main() {
    float s = sin(iA.z), c = cos(iA.z);
    vec2 ext = iB.xy + (iA.w < 0.5 ? vec2(0.1) : iA.w > 1.5 && iA.w < 2.5 ? vec2(0.55) : vec2(0.32, 0.0));
    vec2 q = position.xz * ext;
    vQ = q; vB = iB; vK = iA.w;
    vec2 p = iA.xy + vec2(q.x * c + q.y * s, -q.x * s + q.y * c);
    gl_Position = vec4((p - uBox.xy) / uBox.z * 2.0, 0.0, 1.0);
  }`,Pe=`
  varying vec2 vQ; varying vec4 vB; varying float vK;
  float hs(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(fract(sin(i * 91.7) * 4375.5), fract(sin((i + 1.0) * 91.7) * 4375.5), f); }
  float sd2(vec2 p, vec2 r) { return (length(p / r) - 1.0) * min(r.x, r.y); }
  void main() {
    float carve = 0.0, berm = 0.0, pack = 0.0;
    if (vK < 0.5) {
      float d = min(sd2(vQ - vec2(0.0, 0.075), vec2(vB.x, vB.y * 0.62)), sd2(vQ + vec2(0.0, vB.y * 0.62), vec2(vB.x * 0.78, vB.y * 0.42)));
      float in1 = smoothstep(0.012, -0.012, d);
      float rib = 0.5 + 0.5 * sin(vQ.y * 150.0);
      carve = vB.z * in1 * (1.0 - 0.12 * rib);
      berm = exp(-pow((d - 0.035) / 0.03, 2.0)) * vB.z * 0.3;
      pack = in1;
    } else if (vK < 1.5) {
      float e = abs(vQ.x) - vB.x;
      float in1 = smoothstep(0.03, -0.03, e);
      float tread = 0.5 + 0.5 * sin((vQ.y + vB.w + abs(vQ.x) * 0.8) * 46.0);
      carve = vB.z * in1 * (1.0 - 0.13 * tread);
      berm = exp(-pow((e - 0.1) / 0.09, 2.0)) * vB.z * (0.42 + 0.2 * sin((vQ.y + vB.w) * 9.0) * sin((vQ.y + vB.w) * 23.7));
      pack = in1;
    } else if (vK < 2.5) {
      vec2 r = vec2(0.85), q = abs(vQ) - (vB.xy - r);
      float e = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r.x;
      vec2 n = q.x > 0.0 && q.y > 0.0 ? normalize(q) : q.x > q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      n *= sign(vQ);
      float side = smoothstep(0.6, 0.95, abs(n.x * cos(vB.w) - n.y * sin(vB.w)));
      float in1 = smoothstep(0.2, -0.3, e);
      carve = vB.z * in1;
      berm = exp(-pow((e - 0.16) / 0.2, 2.0)) * vB.z * 0.8 * side;
      pack = in1 * 0.45;
    } else {
      float s = vQ.y + vB.w, sd = sign(vQ.x) * 7.0;
      float e = abs(vQ.x) - vB.x - (hs(s * 2.3 + sd) - 0.5) * 0.13 - (hs(s * 7.0 + sd * 3.0) - 0.5) * 0.06;
      float in1 = smoothstep(0.10, -0.12, e);
      carve = vB.z * in1 * (0.86 + 0.14 * hs(s * 4.1 + 50.0));
      berm = exp(-pow((e - 0.13) / 0.1, 2.0)) * min(vB.z, 0.4) * (0.2 + 0.6 * hs(s * 3.1 + sd + 20.0));
      pack = in1 * 0.35;
    }
    gl_FragColor = vec4(carve, berm, pack, 1.0);
  }`,Fe=`varying vec2 vUv; void main() { vUv = position.xz * 0.5 + 0.5; gl_Position = vec4(position.xz, 0.0, 1.0); }`,Ie=`
  uniform sampler2D tMap; uniform vec2 uShift; uniform float uKeep, uBlur, uPx;
  varying vec2 vUv;
  void main() {
    vec2 u = vUv + uShift;
    if (min(u.x, u.y) < 0.0 || max(u.x, u.y) > 1.0) { gl_FragColor = vec4(0.0); return; }
    vec3 c = textureLod(tMap, u, 0.0).rgb;
    if (uBlur > 0.0) {
      vec3 a = textureLod(tMap, u + vec2(uPx, 0.0), 0.0).rgb + textureLod(tMap, u - vec2(uPx, 0.0), 0.0).rgb
             + textureLod(tMap, u + vec2(0.0, uPx), 0.0).rgb + textureLod(tMap, u - vec2(0.0, uPx), 0.0).rgb;
      c = mix(c, a * 0.25, uBlur);
    }
    gl_FragColor = vec4(c * uKeep, 1.0);
  }`,Le=`
  attribute vec4 iA; attribute float iB;
  uniform vec3 uBox; uniform vec2 uWnd;
  varying vec2 vQ; varying vec2 vR; varying float vS;
  void main() {
    float R = iA.z, L = R * 1.6 + min(iA.w, 9.0) * 1.15;
    vec2 lo = vec2(-R * 2.2 - 0.6, -R * 2.2 - 0.6), hi = vec2(L + R, R * 2.2 + 0.6);
    vec2 q = mix(lo, hi, position.xz * 0.5 + 0.5);
    vQ = q; vR = vec2(R, L); vS = iB;
    vec2 p = iA.xy + q.x * uWnd + q.y * vec2(-uWnd.y, uWnd.x);
    gl_Position = vec4((p - uBox.xy) / uBox.z * 2.0, 0.0, 1.0);
  }`,Re=`
  varying vec2 vQ; varying vec2 vR; varying float vS;
  void main() {
    float R = vR.x, L = vR.y, r = length(vQ);
    float u = clamp((vQ.x - R * 0.2) / (L - R * 0.2), 0.0, 1.0), w = mix(R * 1.25 + 0.15, R * 0.35, u);
    float tail = smoothstep(0.0, 0.12, u) * (1.0 - u) * exp(-pow(vQ.y / w, 2.0) * 1.6);
    float front = exp(-pow((r - R * 1.75 - 0.25) / (R * 0.35 + 0.18), 2.0)) * smoothstep(0.3, -0.7, vQ.x / max(r, 0.01)) * 0.45;
    float moat = 1.0 - smoothstep(R * 1.02, R * 1.5 + 0.2, r);
    moat *= smoothstep(0.75, -0.3, vQ.x / max(r, 0.01));
    float h = tail + front;
    if (vS < 0.0) { moat = 0.0; h = max(h, exp(-pow(max(r - R, 0.0) / 0.9, 2.0)) * 0.5); }
    gl_FragColor = vec4(h * abs(vS), moat, 0.0, 1.0);
  }`,ze=class{constructor(e,t,r,a=!1,o=[]){this.r=e,this.obs=t;let s=a?.5:1,c=e=>new g(e*s,e*s,{type:p,depthBuffer:!1,magFilter:l,minFilter:l});this.maps=[{...Oe,px:Oe.px*s,a:c(Oe.px),b:c(Oe.px),tex:V.uTrN,box:V.uTrNB.value,step:9},{...ke,px:ke.px*s,a:c(ke.px),b:c(ke.px),tex:V.uTrF,box:V.uTrFB.value,step:32}],this.obsRT=new g(B.px,B.px,{type:p,depthBuffer:!1}),V.uObs.value=this.obsRT.texture;for(let e of this.maps)e.tex.value=e.a.texture;this.cam=new i;let u=Me();this.A=new y(new Float32Array(Ae*4),4).setUsage(n),this.B=new y(new Float32Array(Ae*4),4).setUsage(n),u.setAttribute(`iA`,this.A),u.setAttribute(`iB`,this.B);let d={depthTest:!1,depthWrite:!1,fog:!1,side:2};this.stampMat=new k({...d,vertexShader:Ne,fragmentShader:Pe,uniforms:{uBox:{value:new D}},blending:5,blendEquation:104,blendSrc:201,blendDst:201,transparent:!0}),this.stamps=new h(u,this.stampMat),this.fadeMat=new k({...d,vertexShader:Fe,fragmentShader:Ie,uniforms:{tMap:{value:null},uShift:{value:new E},uKeep:{value:1},uBlur:{value:0},uPx:{value:0}}}),this.full=new h(new C(2,2).rotateX(-Math.PI/2),this.fadeMat);let f=Me();this.oA=new y(new Float32Array(3600),4),this.oB=new y(new Float32Array(900),1),f.setAttribute(`iA`,this.oA),f.setAttribute(`iB`,this.oB),this.obsMat=new k({...d,vertexShader:Le,fragmentShader:Re,uniforms:{uBox:{value:new D},uWnd:{value:r}},blending:5,blendEquation:104,blendSrc:201,blendDst:201,transparent:!0}),this.obsMesh=new h(f,this.obsMat);for(let e of[this.stamps,this.full,this.obsMesh])e.frustumCulled=!1;this.roadMat=new k({...d,uniforms:{uBox:{value:new D}},blending:5,blendEquation:104,blendSrc:201,blendDst:201,transparent:!0,vertexShader:`attribute vec4 aRoad; uniform vec3 uBox; varying vec2 vS; void main() { vS = aRoad.xy; gl_Position = vec4(((modelMatrix * vec4(position, 1.0)).xz - uBox.xy) / uBox.z * 2.0, 0.0, 1.0); }`,fragmentShader:`varying vec2 vS; void main() { gl_FragColor = vec4(0.0, 0.0, max(0.0, 1.0 - abs(vS.x)) * vS.y, 1.0); }`}),this.roadScene=new _,this.roadScene.matrixWorldAutoUpdate=!1;for(let e of o){let t=new h(e.geometry,this.roadMat);t.matrixWorld.copy(e.matrixWorld),t.frustumCulled=!1,this.roadScene.add(t)}this.n=0,this.fadeT=0,this.packed=new Map,this.t=0}stamp(e,t,n,r,i,a,o,s=0){this.n>=Ae||o<=.002||(this.A.setXYZW(this.n,t,n,r,e),this.B.setXYZW(this.n,i,a,o,s),this.n++,e===1&&this.packed.set(Math.round(t*2)*100003+Math.round(n*2),this.t))}packedAt(e,t){let n=this.packed.get(Math.round(e*2)*100003+Math.round(t*2));return n===void 0?0:Math.max(0,1-(this.t-n)/70)}_draw(e,t){let n=this.r,r=n.getRenderTarget(),i=n.autoClear,a=n.shadowMap.autoUpdate;n.autoClear=!1,n.shadowMap.autoUpdate=!1,n.setRenderTarget(t),n.render(e,this.cam),n.setRenderTarget(r),n.autoClear=i,n.shadowMap.autoUpdate=a}_clear(e){let t=this.r,n=t.getRenderTarget(),r=t.getClearColor(new u),i=t.getClearAlpha();t.setRenderTarget(e),t.setClearColor(0,0),t.clear(!0,!1,!1),t.setClearColor(r,i),t.setRenderTarget(n)}_pass(e,t,n,r,i){let a=this.fadeMat.uniforms;a.tMap.value=e.a.texture,a.uShift.value.set(t,n),a.uKeep.value=r,a.uBlur.value=i,a.uPx.value=1/e.px,this._draw(this.full,e.b),[e.a,e.b]=[e.b,e.a],e.tex.value=e.a.texture}update(e,t,n){this.t+=e;for(let e of this.maps){let n=e.size/e.px,r=t.x-e.box.x,i=t.z-e.box.y;if(Math.max(Math.abs(r),Math.abs(i))<=e.step)continue;if(Math.max(Math.abs(r),Math.abs(i))>e.size){this._clear(e.a),this._clear(e.b),e.box.set(Math.round(t.x/n)*n,Math.round(t.z/n)*n,e.size),e.tex.value=e.a.texture;continue}let a=Math.round(r/n)*n,o=Math.round(i/n)*n;this._pass(e,a/e.size,o/e.size,1,0),e.box.x+=a,e.box.y+=o}if(this.fadeT+=e,this.fadeT>.5){let e=Math.exp(-this.fadeT/n);for(let t of this.maps)this._pass(t,0,0,e,Math.min(.12,(1-e)*(t===this.maps[0]?8:1.5)));if(this.fadeT=0,this.packed.size>6e3)for(let[e,t]of this.packed)this.t-t>70&&this.packed.delete(e)}if(this.n){this.A.needsUpdate=this.B.needsUpdate=!0,this.stamps.geometry.instanceCount=this.n;for(let e of this.maps)this.stampMat.uniforms.uBox.value.copy(e.box),this.stampMat.uniformsNeedUpdate=!0,this._draw(this.stamps,e.a);this.n=0}let r=V.uObsB.value;Math.max(Math.abs(t.x-r.x),Math.abs(t.z-r.y))>22&&this.rebuildObs(t)}rebuildObs(e){let t=V.uObsB.value.set(Math.round(e.x),Math.round(e.z),B.size),n=0;for(let e of this.obs.near(t.x,t.y,B.size*.6)){if(n>=900)break;this.oA.setXYZW(n,e.x,e.z,e.r,e.h),this.oB.setX(n,e.bank?-e.k:e.k),n++}this.oA.needsUpdate=this.oB.needsUpdate=!0,this.obsMesh.geometry.instanceCount=n,this.obsMat.uniforms.uBox.value.copy(t),this._clear(this.obsRT),n&&this._draw(this.obsMesh,this.obsRT);for(let e of this.roadScene.children){let n=e.geometry.boundingSphere;e.visible=Math.hypot(n.center.x-t.x,n.center.z-t.y)<n.radius+B.size*.75}this.roadMat.uniforms.uBox.value.copy(t),this._draw(this.roadScene,this.obsRT)}dispose(){for(let e of this.maps)e.a.dispose(),e.b.dispose(),e.tex.value=null,e.box.set(1e6,1e6,e.size);this.obsRT.dispose(),V.uObs.value=null,V.uObsB.value.set(1e6,1e6,B.size),this.roadMat.dispose();for(let e of[this.stamps,this.full,this.obsMesh])e.geometry.dispose(),e.material.dispose()}};function Be(e,t,n,r){let i=t-e.x,a=n-e.z,o=i*r.x+a*r.y,s=-i*r.y+a*r.x,c=e.r,l=c*1.6+Math.min(e.h,9)*1.15,u=Math.hypot(o,s);if(u>l+c)return 0;let d=A.smoothstep,f=Math.min(1,Math.max(0,(o-c*.2)/(l-c*.2))),p=c*1.25+.15+(c*.35-c*1.25-.15)*f,m=o/Math.max(u,.01),h=d(f,0,.12)*(1-f)*Math.exp(-((s/p)**2)*1.6),g=Math.exp(-(((u-c*1.75-.25)/(c*.35+.18))**2))*(1-d(m,-.7,.3))*.45;return Math.max(h+g,Math.exp(-((Math.max(u-c,0)/.9)**2))*.5)*e.k*.75}var Ve=class{constructor(e=24){this.c=e,this.m=new Map}add(e){let t=Math.floor(e.x/this.c)*100003+Math.floor(e.z/this.c);(this.m.get(t)??this.m.set(t,[]).get(t)).push(e)}remove(e){let t=this.m.get(Math.floor(e.x/this.c)*100003+Math.floor(e.z/this.c)),n=t?.indexOf(e)??-1;n>=0&&t.splice(n,1)}*near(e,t,n){let r=this.c;for(let i=Math.floor((e-n)/r);i<=Math.floor((e+n)/r);i++)for(let e=Math.floor((t-n)/r);e<=Math.floor((t+n)/r);e++)yield*this.m.get(i*100003+e)??[]}},H=.2,U=new E(Math.sin(120*Math.PI/180),-Math.cos(120*Math.PI/180)),He=3.2,Ue=6,We=16,Ge=14,W=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Ke=`
  uniform sampler2D uSnowMap; uniform vec2 uWnd;
  vec2 wq(vec2 p) { return vec2(dot(p, uWnd), dot(p, vec2(-uWnd.y, uWnd.x))); }
  float snowBase(vec2 p, vec4 m, float fine) {
    float d0 = ${He.toFixed(1)} * m.r * m.r, soft = smoothstep(0.0, 0.25, d0);
    vec2 q = wq(p);
    float n1 = sdN(q * vec2(0.030, 0.085) + 3.7);
    float d = d0 * (0.2 + 1.6 * n1);
    if (fine > 0.0) {
      float n2 = sdN(q * vec2(0.17, 0.5) + 11.3), n3 = sdN(q * vec2(0.62, 1.9) + 23.1);
      float r2 = 1.0 - abs(2.0 * n2 - 1.0), r3 = 1.0 - abs(2.0 * n3 - 1.0);
      d += soft * fine * mix((n2 - 0.5) * 0.42 + (n3 - 0.5) * 0.05, (r2 * r2 - 0.4) * 0.2 + (r3 * r3 - 0.4) * 0.07, m.g);
    }
    d -= m.g * m.g * (0.04 + 0.34 * (1.0 - n1));
    if (d > 0.8) d = 0.8 + (d - 0.8) * 0.45;
    vec2 e = m.ba * ${We.toFixed(1)} - ${Ue.toFixed(1)};
    if (min(e.x, e.y) < 4.0) {
      vec2 core = 1.0 - smoothstep(-0.7, 0.15, e);
      float w = (e.x - 0.95) / 0.75;
      d = mix(d, -0.12, core.x) + exp(-w * w) * (0.1 + clamp(d, 0.0, 0.5) * 0.7) * (0.6 + 0.8 * n1);
      d = mix(d, min(d, 0.0) - 0.1, core.y);
    }
    return d;
  }
`,qe=class{constructor(t,n,r,i=[],a=!1){let o=t.physicsGrid(),s=this.W=o.cols,c=this.H=o.rows,u=o.heights;this.width=t.width,this.depth=t.depth;let d=Math.floor((s-1)/2)+1,f=Math.floor((c-1)/2)+1,p=t.width/(s-1)*2,m=t.depth/(c-1)*2,h=new Float32Array(d*f);for(let e=0;e<f;e++)for(let t=0;t<d;t++)h[e*d+t]=u[Math.min(c-1,e*2)*s+Math.min(s-1,t*2)];let g=[6,12,20,32,50,80,125,185,260].map(e=>({d:e,i:Math.round(-U.x*e/p),j:Math.round(-U.y*e/m)})),_=(e,t)=>h[Math.min(f-1,Math.max(0,t))*d+Math.min(d-1,Math.max(0,e))],y=new Float32Array(d*f),b=new Float32Array(d*f),x=Math.round(45/p);for(let e=0;e<f;e++){let n=e*m-t.depth/2;for(let i=0;i<d;i++){let a=e*d+i,o=h[a],s=i*p-t.width/2,c=0,l=0;for(let t of g){let n=(_(i+t.i,e+t.j)-o)/t.d;n>c&&(c=n),t.d<=50&&n>l&&(l=n)}let u=(o-_(i+g[2].i,e+g[2].j))/20,f=o-(_(i+x,e)+_(i-x,e)+_(i,e+x)+_(i,e-x))/4,v=Math.hypot(_(i+1,e)-_(i-1,e),_(i,e+1)-_(i,e-1))/(p+m),S=W(.05,.34,c)*.75+W(.08,.5,l)*.45,C=o<=.21000000000000002,w=Math.min(1,Math.max(0,.52+u*1.1+Math.max(-2,Math.min(4,f))*.09-c*2.6)),T;if(C){let e=I(s*.0021+7,n*.0021-3,3),t=I(s*.012-31,n*.012+5,2),r=W(.545,.65,e*.75+t*.25);T=r*.3+S*.8,w=Math.min(1,w*(1-r*.55)+.1)}else{let e=r(s,n);T=(.3+S*1.25)*(1-.8*W(.62,.95,w)),T+=(.55-T)*e*.75,w*=1-e*.8,T*=1-W(.7,1.35,v)}y[a]=Math.min(1.9,T),b[a]=w}}Je(y,d,f),Je(b,d,f);for(let e of i){let n=e.r+(e.fade??6),r=Math.floor((e.x-n+t.width/2)/p),i=Math.ceil((e.x+n+t.width/2)/p),a=Math.floor((e.z-n+t.depth/2)/m),o=Math.ceil((e.z+n+t.depth/2)/m);for(let s=Math.max(0,a);s<=Math.min(f-1,o);s++)for(let a=Math.max(0,r);a<=Math.min(d-1,i);a++)y[s*d+a]*=W(e.r,n,Math.hypot(a*p-t.width/2-e.x,s*m-t.depth/2-e.z))}let S=this.data=new Uint8Array(s*c*4);for(let e=0;e<c;e++){let t=Math.min(f-1.001,e/2),n=t|0,r=t-n;for(let t=0;t<s;t++){let i=Math.min(d-1.001,t/2),a=i|0,o=i-a,c=n*d+a,l=(e*s+t)*4,u=e=>(e[c]*(1-o)+e[c+1]*o)*(1-r)+(e[c+d]*(1-o)+e[c+d+1]*o)*r;S[l]=Math.round(Math.sqrt(Math.max(0,u(y))/He)*255),S[l+1]=Math.round(u(b)*255),S[l+2]=S[l+3]=255}}let C=new Set([...n?.grid?.values()??[]].flat()),w=t.width/(s-1),T=t.depth/(c-1);for(let e of C){let n=Math.max(0,Math.floor((Math.min(e.ax,e.bx)-Ge+t.width/2)/w)),r=Math.min(s-1,Math.ceil((Math.max(e.ax,e.bx)+Ge+t.width/2)/w)),i=Math.max(0,Math.floor((Math.min(e.az,e.bz)-Ge+t.depth/2)/T)),a=Math.min(c-1,Math.ceil((Math.max(e.az,e.bz)+Ge+t.depth/2)/T)),o=e.bx-e.ax,l=e.bz-e.az,u=o*o+l*l||1,d=e.line.cls===`track`?3:2;for(let c=i;c<=a;c++)for(let i=n;i<=r;i++){let n=i*w-t.width/2,r=c*T-t.depth/2,a=Math.max(0,Math.min(1,((n-e.ax)*o+(r-e.az)*l)/u)),f=Math.hypot(n-e.ax-a*o,r-e.az-a*l),p=(c*s+i)*4+d;S[p]=Math.min(S[p],Math.max(0,Math.round((f-e.hw+Ue)/We*255)))}}this.tex=new v(S,s,c,e),this.tex.magFilter=this.tex.minFilter=l,this.tex.needsUpdate=!0,this.noise=ae(),this.job=null,this.lite=a}n(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=this.noise,l=(r&255)*256,u=(r+1&255)*256,d=n&255,f=n+1&255;return((c[l+d]*(1-o)+c[l+f]*o)*(1-s)+(c[u+d]*(1-o)+c[u+f]*o)*s)/255}_map(e,t){let n=this.W,r=this.H,i=Math.min(n-1.001,Math.max(0,(e/this.width+.5)*(n-1))),a=Math.min(r-1.001,Math.max(0,(t/this.depth+.5)*(r-1))),o=i|0,s=a|0,c=i-o,l=a-s,u=(s*n+o)*4,d=this.data,f=n*4,p=e=>((d[u+e]*(1-c)+d[u+4+e]*c)*(1-l)+(d[u+f+e]*(1-c)+d[u+f+4+e]*c)*l)/255;return{r:p(0),g:p(1),b:p(2),a:p(3)}}exposure(e,t){return this._map(e,t).g}depthAt(e,t){let n=0,r=this._map(e,t),i=He*r.r*r.r,a=W(0,.25,i),o=e*U.x+t*U.y,s=-e*U.y+t*U.x,c=this.n(o*.03+3.7,s*.085+3.7),l=this.n(o*.17+11.3,s*.5+11.3),u=this.n(o*.62+23.1,s*1.9+23.1),d=1-Math.abs(2*l-1),f=1-Math.abs(2*u-1),p=(l-.5)*.42+(u-.5)*.05,m=(d*d-.4)*.2+(f*f-.4)*.07,h=i*(.2+1.6*c)+a*(p+(m-p)*r.g)-r.g*r.g*(.04+.34*(1-c));h>.8&&(h=.8+(h-.8)*.45);let g=r.b*We-Ue,_=r.a*We-Ue;if(Math.min(g,_)<4){let e=1-W(-.7,.15,g),t=1-W(-.7,.15,_);h=h*(1-e)-.12*e+Math.exp(-(((g-.95)/.75)**2))*(.1+Math.min(.5,Math.max(0,h))*.7)*(.6+.8*c),h=h*(1-t)+(Math.min(h,0)-.1)*t}if(this.drifts)for(let r of this.drifts)Math.abs(r.x-e)<9&&Math.abs(r.z-t)<9&&(n=Math.max(n,Be(r,e,t,U)));return h=Math.max(0,h+n),this.job?this.job(e,t,h):h}dispose(){this.tex.dispose()}};function Je(e,t,n){let r=new Float32Array(e);for(let i=1;i<n-1;i++)for(let n=1;n<t-1;n++){let a=i*t+n;e[a]=r[a]*.36+(r[a-1]+r[a+1]+r[a-t]+r[a+t])*.11+(r[a-t-1]+r[a-t+1]+r[a+t-1]+r[a+t+1])*.05}}var G={uSnowMap:{value:null},uWnd:{value:new E(.866,.5)},uGround:{value:null},uGroundSh:{value:new u(.19,.16,.11)},uHmSize:{value:new E(1,1)},uSnowT:{value:null},uIceT:{value:null},uWSky:{value:me},uAur:{value:null},uAurK:{value:0},uSunD:{value:new D(0,1,0)},uSunC:{value:new u(1,1,1)},uWDir:{value:new E(.866,.5)},uWOff:{value:0},uDrift:{value:0},uWT:{value:0},uFresh:{value:0},uPatchC:{value:new D(1e6,1e6,0)},uHole:{value:Array.from({length:6},()=>new b(1e6,1e6,0,0))},uJob:{value:null},uJobB:{value:new b(0,0,1,0)},uLamp:{value:1},uNight:{value:0}},Ye=`
  uniform sampler2D uShore; uniform vec4 uShoreB; uniform vec2 uHmSize; uniform float uFresh;
  ${se}
  ${Ke}
  ${je}
  
  uniform vec4 uHole[6];
  float holeR(vec4 h, float a) { return h.z * (1.0 + 0.16 * sin(a * 2.0 + h.w) + 0.09 * sin(a * 3.0 - h.w * 1.7) + 0.05 * sin(a * 7.0 + h.w * 3.1) + 0.03 * sin(a * 13.0 - h.w)); }
  float holeAt(vec2 p) {
    float d = 1e3;
    for (int i = 0; i < 6; i++) { vec2 v = p - uHole[i].xy; float l = length(v); if (l < uHole[i].z * 1.4 + 14.0) d = min(d, l - holeR(uHole[i], atan(v.y, v.x))); }
    return d;
  }

  const float ICE = ${H.toFixed(2)};
  float gndAt(vec2 p) {
    vec2 g = (p / uShoreB.zw + 0.5) * (uShoreB.xy - 1.0), c = clamp(floor(g), vec2(0.0), uShoreB.xy - 2.0), f = g - c;
    ivec2 i = ivec2(c);
    float a = max(ICE, texelFetch(uShore, i, 0).r), b = max(ICE, texelFetch(uShore, i + ivec2(1, 0), 0).r);
    float d = max(ICE, texelFetch(uShore, i + ivec2(0, 1), 0).r), e = max(ICE, texelFetch(uShore, i + ivec2(1, 1), 0).r);
    return f.x + f.y <= 1.0 ? a + f.x * (b - a) + f.y * (d - a) : e + (1.0 - f.x) * (d - e) + (1.0 - f.y) * (b - e);
  }
  vec4 shoreMap(vec2 p) { return textureLod(uShore, ((p / uShoreB.zw + 0.5) * (uShoreB.xy - 1.0) + 0.5) / uShoreB.xy, 0.0); }
  float cliffAt(vec2 p) { return smoothstep(0.62, 0.92, shoreMap(p).w) * step(ICE + 0.05, gndAt(p)); }
  bool inMap(vec2 p) { return max(abs(p.x) / uShoreB.z, abs(p.y) / uShoreB.w) < 0.499; }
  uniform sampler2D uJob; uniform vec4 uJobB;
  vec2 jobAt(vec2 p) {
    if (uJobB.w < 0.5) return vec2(0.0);
    vec2 j = (p - uJobB.xy) / uJobB.z;
    float e = max(abs(j.x), abs(j.y));
    if (e >= 0.5) return vec2(0.0);
    float h = textureLod(uJob, j + 0.5, 0.0).r;
    return vec2(h - 0.1 * (1.0 - smoothstep(0.0, 0.05, h)), 1.0 - smoothstep(0.465, 0.5, e));
  }
  float snowD(vec2 p, float fine, out float hard) {
    vec2 u = p / uShoreB.zw + 0.5;
    if (!inMap(p)) { hard = 0.55; vec2 q = wq(p); return 0.34 * sdN(q * vec2(0.03, 0.085)) + 0.06 - 0.2 * smoothstep(0.55, 0.8, sdN(p * 0.006)); }
    vec4 m = textureLod(uSnowMap, (u * (uShoreB.xy - 1.0) + 0.5) / uShoreB.xy, 0.0);
    hard = m.g;
    float d = snowBase(p, m, fine);
    if (fine > 0.0) {
      vec3 o = obsAt(p);
      float road = smoothstep(-0.4, 1.0, m.b * 16.0 - 6.0);
      d = mix(d, min(d, 0.02), o.y * 0.85) + o.x * 0.75 * road;
      d = mix(d, min(d, -0.05), smoothstep(0.02, 0.3, o.z));
      d += uFresh * smoothstep(0.02, 0.2, d) * 0.5;
    }
    vec2 job = jobAt(p);
    if (job.y > 0.0) { d = mix(d, job.x, job.y); hard *= 1.0 - 0.5 * job.y; }
    return d;
  }
`,Xe=`
  ${Ye}
  uniform vec3 uPatchC;
  varying vec3 vWorldPosCS; varying vec3 vSN; varying float vRawY;
  vec3 trailSoft(vec2 p) {
    float e = 0.055;
    return trailAt(p) * 0.36 + 0.16 * (trailAt(p + vec2(e, e)) + trailAt(p + vec2(-e, e)) + trailAt(p + vec2(e, -e)) + trailAt(p - vec2(e, e)));
  }
  vec2 groundSlope(vec2 p, float y) {
    vec2 c = uShoreB.zw / (uShoreB.xy - 1.0);
    if (!inMap(p + sign(p) * c * 2.0)) return vec2(0.0);
    float x1 = max(ICE, shoreMap(p + vec2(c.x, 0.0)).r), x0 = max(ICE, shoreMap(p - vec2(c.x, 0.0)).r), z1 = max(ICE, shoreMap(p + vec2(0.0, c.y)).r), z0 = max(ICE, shoreMap(p - vec2(0.0, c.y)).r);
    return vec2(x1 - x0, z1 - z0) / (2.0 * c) * smoothstep(0.0, 0.3, y - ICE);
  }
  vec2 topAt(vec2 p) {
    float hard, d = max(0.0, snowD(p, 1.0, hard));
    vec3 t = max(abs(p.x - uTrNB.x), abs(p.y - uTrNB.y)) < 34.0 ? trailSoft(p) : trailAt(p);
    d = max(d - t.r, min(d, 0.012)) + t.g * smoothstep(0.0, 0.1, d);
    float h = holeAt(p);
    if (h < 1.5) d = mix(d, 0.05, smoothstep(1.5, 0.0, h));
    float under = smoothstep(0.0, 0.25, obsAt(p).z) * smoothstep(8.0, 30.0, distance(p, uPatchC.xy)) * 0.22 * (1.0 - smoothstep(0.03, 0.15, jobAt(p).x));
    return vec2(gndAt(p) - under, d * (1.0 - cliffAt(p)));
  }
`,Ze=`
  ${Ye}
  #define ROCK_FACE
  ${oe}
  ${ce}
  #ifdef MIRROR
  ${fe}
  #endif
  uniform sampler2D uGround, uSnowT, uIceT, uWSky, uAur;
  uniform vec3 uSunD, uSunC, uPatchC;
  uniform vec2 uWDir; uniform float uWOff, uDrift, uWT, uAurK; uniform vec3 uGroundSh;
  varying float vRawY;
  #ifdef PATCH
    varying vec3 vSN;
    uniform vec4 uInner;
  #endif
  #ifdef WROAD
    varying vec4 vRoad; uniform float uHW, uPaved;
  #endif
  uniform float uNight;
  vec3 lampSoft(vec3 e) { return e / (1.0 + uNight * max(0.0, dot(e, vec3(0.333)) - 0.25) * 1.3); }
  float wH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  vec3 skyAt(vec3 d) {
    d.y = max(d.y, 0.02);
    vec3 c = textureLod(uWSky, vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5), 0.0).rgb;
    #if !defined(LAND) || defined(WROAD)
    if (uAurK > 0.001) { vec2 a = d.xz / (1.0 + d.y) * 0.5 + 0.5; c += textureLod(uAur, a, 1.0).rgb * uAurK; }
    #endif
    return c;
  }
  float driftAt(vec2 p, float dist) {
    if (uDrift < 0.01) return 0.0;
    vec2 q = vec2(dot(p, uWDir), dot(p, vec2(-uWDir.y, uWDir.x)));
    float w = sdN(vec2(q.x * 0.05 - uWOff * 0.05, q.y * 0.11)) * 5.0;
    float a = sdN(vec2(q.x * 0.10 - uWOff * 0.11, q.y * 0.75 + w));
    float g = sdN(vec2(q.x * 0.018 - uWOff * 0.016, q.y * 0.03));
    float s = a;
    if (dist < 160.0) s = a * 0.6 + sdN(vec2(q.x * 0.42 - uWOff * 0.5, q.y * 2.6 + w * 2.0)) * 0.4;
    return smoothstep(0.42, 0.86, s) * smoothstep(0.25, 0.75, g + uDrift * 0.25) * uDrift;
  }
  vec4 glint(vec3 wp, vec3 V, float dist, float size) {
    float cell = exp2(floor(log2(max(dist, 1.2) * size)));
    vec2 g = wp.xz / cell, id = floor(g);
    float r = wH(id), r2 = wH(id + 37.0), r3 = wH(id + 91.0);
    float tw = fract(r * 7.0 + dot(V, vec3(r2 * 9.0 + 5.0, 11.0, 14.0 - r2 * 9.0)));
    float s = 1.0 - abs(tw - 0.5) / (0.022 + 0.05 * pow(max(dot(-V, uSunD), 0.0), 2.0));
    vec2 c = fract(g) - 0.5;
    float hue = fract(r3 * 17.0);
    vec3 tint = hue < 0.12 ? vec3(1.0, 0.97, 0.9) : hue < 0.52 ? vec3(1.25, 0.10, 0.10) : hue < 0.95 ? vec3(0.04, 0.30, 1.6) : vec3(1.1, 0.72, 0.1);
    return vec4(tint, smoothstep(0.0, 0.5, s) * step(0.55, r3) * smoothstep(0.48, 0.24, length(c)));
  }
  struct WG { vec3 N; float snow, ice, rock, glaze, trench, pack, hard, dist, depth, frost; vec3 ground, cliff; };
  WG wg;
  vec2 iA, iB; float iF;
  float h1i(float n) { return fract(sin(n * 78.233 + 1.7) * 4375.85); }
  void icePatch(vec2 p) {
    float k = (sdN(p * 0.037 + 11.0) * 0.72 + sdN(p * 0.11 + 70.0) * 0.28) * 22.0, i = floor(k);
    iA = vec2(h1i(i), h1i(i + 40.5)); iB = vec2(h1i(i + 1.0), h1i(i + 41.5));
    iF = smoothstep(0.32, 0.68, k - i);
  }
  vec4 iceTex(vec2 uv, vec2 dx, vec2 dy) {
    vec4 a = iF < 1.0 ? textureGrad(uIceT, uv + iA, dx, dy) : vec4(0.0), b = iF > 0.0 ? textureGrad(uIceT, uv + iB, dx, dy) : vec4(0.0);
    return mix(a, b, iF);
  }
  void winterSurface(vec3 wp, vec3 nIn) {
    #if defined(CLIFF_TEX) && !defined(LAKE)
    clPrep(wp);
    #endif
    vec2 p = wp.xz;
    float dist = length(wp - cameraPosition), dl = max(0.0, log2(dist * 0.03));
    wg.dist = dist;
    float hard, d = snowD(p, smoothstep(420.0, 160.0, dist), hard);
    #ifdef WROAD
      d = max(d, 0.0); hard = 0.6;
    #endif
    vec3 t = dist < 190.0 ? trailAt(p) : vec3(0.0);
    vec4 sh = inMap(p) ? shoreMap(p) : vec4(vRawY, vRawY > ICE ? -60.0 : 60.0, 0.0, 0.0);
    #if defined(LAND)
      wg.ice = 0.0;
    #elif defined(LAKE)
      wg.ice = 1.0;
    #else
      wg.ice = smoothstep(0.03, 0.0, vRawY - ICE);
    #endif
    if (nIn.y < 0.0) nIn = -nIn;
    #ifdef PATCH
      vec3 N = normalize(vSN);
    #else
      vec3 N = normalize(mix(nIn, vec3(0.0, 1.0, 0.0), wg.ice));
      #ifndef WROAD
      float kd = smoothstep(600.0, 200.0, dist);
      if (kd > 0.0) {
        float h2, e = 1.4 + dist * 0.004;
        vec2 g = vec2(snowD(p + vec2(e, 0.0), 0.0, h2), snowD(p + vec2(0.0, e), 0.0, h2)) - snowD(p, 0.0, h2);
        N = normalize(N - vec3(g.x, 0.0, g.y) / e * kd * 1.3);
      }
      #endif
    #endif
    float nyG = inMap(p) ? inversesqrt(1.0 + sh.w * sh.w) : N.y;
    float steep = 1.0 - smoothstep(0.74, 0.88, nyG);
    #ifdef LAKE
      wg.rock = 0.0;
    #else
      wg.rock = steep * (1.0 - wg.ice);
    #endif
    d -= t.r;
    wg.trench = smoothstep(0.02, 0.22, t.r);
    wg.pack = t.b;
    wg.depth = d;
    wg.hard = hard;
    float gr = sdN(p * 1.7 + 9.0) * 0.6 + sdN(p * 6.3) * 0.4;
    float k = smoothstep(-0.02, 0.1, d + (gr - 0.5) * 0.12);
    if (wg.rock > 0.0) {
      float n = sdN(vec2(p.x + p.y, wp.y * 1.4) * 0.22) * 0.6 + sdN(vec2(p.x - p.y, wp.y * 2.0) * 0.9 + 5.0) * 0.4;
      n += ((sdN(vec2(p.x + p.y, wp.y * 1.7) * 3.3) - 0.5) * 0.3 + (sdN(vec2(p.x - p.y, wp.y * 2.0) * 9.0) - 0.5) * 0.16) * smoothstep(150.0, 30.0, dist);
      #if defined(CLIFF_TEX) && !defined(LAKE)
        wg.cliff = cliffFace(wp, normalize(vec3(N.x, min(N.y, 0.72), N.z)), vec3(0.19, 0.16, 0.11));
        vec3 rN = normalize(N - (clGrad - dot(clGrad, N) * N) * 0.56);
        n += (rN.y - N.y) * 0.85;
      #endif
      float shelf = smoothstep(0.5, 0.78, n + (nyG - 0.55) * 1.1 - hard * 0.12);
      k = mix(k, shelf, wg.rock);
      #if defined(CLIFF_TEX) && !defined(LAKE)
        N = normalize(mix(N, rN, wg.rock * (1.0 - 0.65 * k)));
      #endif
    }
    wg.snow = k;
    float sd = -sh.y;
    wg.glaze = 0.0;
    #ifndef LAKE
    if (sd < 9.0 && wp.y < 9.5) wg.glaze = (1.0 - wg.ice) * smoothstep(9.0, 0.0, sd + (sdN(p * 0.09) - 0.5) * 7.0) * smoothstep(7.5, 1.5, wp.y + (sdN(p * 0.4) - 0.5) * 3.0);
    #endif
    vec2 q = wq(p);
    float b1 = smoothstep(130.0, 25.0, dist), b2 = smoothstep(26.0, 5.0, dist);
    vec3 s1 = texture2D(uSnowT, q / 5.6).rgb - 0.5, s2 = texture2D(uSnowT, vec2(q.y, -q.x) / 1.35 + 0.37).rgb - 0.5;
    float rp = 0.18 + 0.82 * smoothstep(0.38, 0.72, sdN(q * vec2(0.016, 0.03) + 50.0));
    vec2 g2 = (s1.xy * 0.5 * b1 * rp * (0.35 + 0.75 * hard) + vec2(-s2.y, s2.x) * 0.4 * b2) * (1.0 - wg.trench * 0.6) * k;
    vec2 gw = g2.x * uWnd + g2.y * vec2(-uWnd.y, uWnd.x);
    if (dist < 40.0 && (t.r + t.g) > 0.0005) {
      float e = 0.05;
      vec3 tx = trailAt(p + vec2(e, 0.0)), tz = trailAt(p + vec2(0.0, e));
      gw += vec2((tx.g - tx.r) - (t.g - t.r), (tz.g - tz.r) - (t.g - t.r)) / e * 0.75 * smoothstep(40.0, 20.0, dist) * smoothstep(0.0, 0.04, wg.depth + t.r);
    }
    wg.N = normalize(N - vec3(gw.x, 0.0, gw.y));
    wg.frost = gr;
    #ifndef LAND
      wg.ground = uGroundSh;
    #else
    if (k < 0.995) wg.ground = inMap(p) ? textureLod(uGround, p / uHmSize + 0.5, 0.0).rgb : vec3(0.19, 0.16, 0.11);
    #endif
  }
  #ifndef LAND
  vec3 iceBody(vec3 wp, vec3 V, vec3 Ed, vec3 Ei, float depthLake, out float white) {
    vec2 off = -V.xz / (max(V.y, 0.0) + 0.55) ;
    vec2 p = wp.xz;
    float far = smoothstep(260.0, 60.0, wg.dist), lod = 0.0;
    vec3 L = Ei * 0.85 + Ed * 0.6;
    float big = 0.0, sheet = 0.0;
    icePatch(p);
    vec2 dx = dFdx(p), dy = dFdy(p), rx = vec2(dx.y, -dx.x), ry = vec2(dy.y, -dy.x);
    vec2 pw = p + (vec2(sdN(p * 0.05), sdN(p * 0.05 + 33.0)) - 0.5) * 9.0;
    float r0 = iceTex(pw / 27.0, dx / 27.0, dy / 27.0).r, rB = iceTex(vec2(pw.y, -pw.x) / 97.0 + 0.4, rx / 97.0, ry / 97.0).r;
    if (far > 0.0) {
      float flat5 = smoothstep(42.0, 62.0, wg.dist);
      if (flat5 < 1.0) for (int i = 1; i <= 5; i++) { float z = float(i) * 0.165; sheet += iceTex((pw + off * z) / 27.0, dx / 27.0, dy / 27.0).r * (1.0 - float(i) / 7.0); }
      sheet = mix(sheet, r0 * 2.857, flat5);
      sheet *= 0.24 * far;
    }
    float zN = smoothstep(0.5, 0.74, sdN(p * 0.021 + 5.0) * 0.7 + sdN(p * 0.083) * 0.3), zB = smoothstep(0.5, 0.74, sdN(p * 0.027 + 90.0) * 0.65 + sdN(p * 0.12 + 40.0) * 0.35) * 0.8;
    float net = zN > 0.0 ? iceTex(p / 11.3 + 0.13, dx / 11.3, dy / 11.3).g * zN * smoothstep(120.0, 20.0, wg.dist) : 0.0;
    float bub = 0.0;
    if (wg.dist < 90.0 && zB > 0.0) for (int i = 0; i < 3; i++) bub += iceTex((p + off * (0.18 + 0.22 * float(i))) / 13.0 + float(i) * 0.007, dx / 13.0, dy / 13.0).b * (0.75 - 0.2 * float(i));
    bub *= smoothstep(90.0, 25.0, wg.dist) * zB;
    vec3 deep = mix(vec3(0.003, 0.062, 0.135), vec3(0.012, 0.19, 0.31), smoothstep(9.0, 0.5, depthLake));
    deep = mix(deep, wg.ground * vec3(0.35, 0.62, 0.6), smoothstep(2.6, 0.2, depthLake) * 0.7);
    float tone = iceTex(p / 61.0, dx / 61.0, dy / 61.0).a;
    vec3 c = deep * (0.7 + 0.7 * tone) * L * 1.6;
    c += vec3(0.02, 0.32, 0.52) * sheet * L * 1.2;
    white = clamp(r0 * 0.85 + rB * 0.5 + net * 0.35 + bub * 0.5, 0.0, 1.0);
    c = mix(c, vec3(0.52, 0.80, 0.95) * L, white * 0.78);
    return c;
  }
  #endif
`,Qe=`
  {
    vec3 wp = vWorldPosCS, V = normalize(cameraPosition - wp), N = wg.N;
    vec3 Ed = reflectedLight.directDiffuse, Ei = reflectedLight.indirectDiffuse;
    vec3 up = normalize((viewMatrix * vec4(N, 0.0)).xyz);
    float cs = 1.0 - cloudShadow(wp.xz) * 0.4;
    Ed *= cs;
    Ed = lampSoft(Ed);
    float shade = clamp(dot(Ed, vec3(0.333)) / max(dot(uSunC, vec3(0.333)) * max(dot(N, uSunD), 0.05) * 0.3183, 1e-3), 0.0, 1.0);
    vec3 alb = vec3(0.90, 0.93, 0.97);
    vec3 sEd = Ed * vec3(1.02, 0.985, 0.94), sEi = Ei * vec3(0.80, 0.95, 1.17);
    float back = pow(max(dot(-V, uSunD), 0.0), 3.0) * 0.12;
    sEd += uSunC * shade * (0.035 + back * (1.0 - max(dot(N, uSunD), 0.0))) * vec3(1.0, 0.94, 0.88);
    vec3 snow = alb * (sEd + sEi * (1.0 - 0.38 * wg.trench)) * 1.19;
    snow += vec3(0.012, 0.05, 0.095) * wg.trench * dot(Ei + Ed * 0.4, vec3(0.6));
    snow *= 1.0 - 0.10 * wg.pack;
    if (shade > 0.05 && wg.dist < 160.0) {
      float gk = shade * (1.0 - wg.pack * 0.7) * smoothstep(160.0, 50.0, wg.dist), sl = dot(uSunC, vec3(0.333));
      float pa = 0.5 * (length(dFdx(V)) + length(dFdy(V)));
      vec4 g1 = glint(wp, V, wg.dist, 5.4 * pa), g2 = glint(wp + 31.7, V, wg.dist, 2.1 * pa);
      snow = mix(snow, g1.rgb * sl * 1.0, g1.a * gk);
      snow = mix(snow, vec3(1.0, 0.97, 0.92) * sl * 1.2, g2.a * gk * 0.6);
    }
    vec3 col = snow;
    float sheen = pow(1.0 - max(dot(N, V), 0.0), 5.0);
    #ifndef LAKE
    if (wg.snow < 0.995 && wg.ice < 1.0) {
      vec3 g = wg.ground;
      g = softDetail(wp, g);
      g = mix(g, vec3(0.55, 0.58, 0.6), smoothstep(0.62, 0.8, sdN(wp.xz * 9.0) * 0.6 + wg.frost * 0.4) * 0.55 * smoothstep(60.0, 15.0, wg.dist));
      if (wg.rock > 0.0) {
        #ifdef CLIFF_TEX
          g = mix(g, wg.cliff * vec3(0.92, 0.95, 1.0), wg.rock);
        #else
          g = mix(g, rockFace(wp, normalize(vec3(N.x, min(N.y, 0.72), N.z)), g) * vec3(0.92, 0.95, 1.0), wg.rock);
        #endif
      }
      vec3 gc = g * (Ed + Ei);
      if (wg.glaze > 0.0) {
        float run = sdN(vec2((wp.x + wp.z) * 1.6, wp.y * 0.35)) * 0.6 + sdN(vec2((wp.x - wp.z) * 5.0, wp.y * 0.8)) * 0.4;
        float gz = clamp(wg.glaze * (0.55 + run * 0.9), 0.0, 1.0);
        vec3 ic = mix(vec3(0.22, 0.42, 0.47), vec3(0.72, 0.85, 0.9), run) * (Ed * 0.9 + Ei * 1.1);
        ic += skyAt(reflect(-V, N)) * (0.05 + 0.6 * sheen) + uSunC * shade * pow(max(dot(normalize(uSunD + V), N), 0.0), 90.0) * 0.5;
        gc = mix(gc, ic, gz * 0.92);
      }
      col = mix(gc, snow, wg.snow);
    }
    #endif
    #ifndef LAND
    if (wg.ice > 0.0 && wg.snow < 0.995) {
      float white, lake = inMap(wp.xz) ? max(0.0, -shoreMap(wp.xz).r) : 12.0;
      vec3 body = iceBody(wp, V, Ed, Ei, lake, white);
      vec2 uo = (vec2(sdN(wp.xz * 0.21), sdN(wp.xz * 0.21 + 40.0)) - 0.5) * 0.012 + (texture2D(uSnowT, wp.xz / 3.1).rg - 0.5) * 0.02 * smoothstep(60.0, 8.0, wg.dist);
      vec3 Ni = normalize(vec3(uo.x, 1.0, uo.y)), R = reflect(-V, Ni);
      float nearK = smoothstep(75.0, 18.0, wg.dist);
      float fr = (0.03 + 0.97 * pow(1.0 - max(dot(Ni, V), 0.0), 5.0)) * mix(0.3, 1.0, nearK);
      vec3 rf = skyAt(R);
      #ifdef MIRROR
      if (uMirOn > 0.5 && nearK > 0.0) { float mk; vec3 m = mirrorTrace(wp, R, mk); rf = mix(rf, m, mk * nearK * smoothstep(142.0, 70.0, mirHit)); }
      #endif
      float dull = clamp(white * 0.6 + wg.pack * 0.4, 0.0, 0.9);
      vec3 ice = mix(body, rf, fr * (1.0 - dull) * 0.92);
      vec3 H = normalize(uSunD + V);
      ice += uSunC * shade * (pow(max(dot(Ni, H), 0.0), 1800.0) * 6.0 + pow(max(dot(Ni, H), 0.0), 60.0) * 0.07) * (1.0 - dull);
      float rime = smoothstep(0.58, 0.9, sdN(wp.xz * 0.043 + 21.0) * 0.5 + sdN(wp.xz * 0.31) * 0.28 + sdN(wp.xz * 1.9) * 0.22) * 0.3 + smoothstep(-0.12, 0.02, wg.depth) * 0.35;
      ice = mix(ice, snow, clamp(rime, 0.0, 1.0));
      col = mix(col, mix(ice, snow, wg.snow), wg.ice);
    }
    #endif
    #ifdef WROAD
    {
      float x = vRoad.x * uHW, n = sdN(vec2(vRoad.z * 0.22, x * 1.3)), n2 = sdN(vec2(vRoad.z * 1.7, x * 5.0));
      float wander = (sdN(vec2(vRoad.z * 0.05, 3.0)) - 0.5) * 0.5;
      float lane = uPaved > 0.5 ? abs(abs(abs(x + wander) - uHW * 0.5) - 0.72) : abs(abs(x + wander) - 0.82);
      float rut = smoothstep(0.5, 0.16, lane + (n - 0.5) * 0.3);
      vec3 L = Ed * vec3(1.0, 0.98, 0.95) + Ei * vec3(0.84, 0.95, 1.1);
      vec3 packed = mix(vec3(0.70, 0.73, 0.77), vec3(0.80, 0.83, 0.87), n) * L;
      vec3 iced = mix(vec3(0.44, 0.49, 0.54), vec3(0.58, 0.63, 0.68), n2) * L + skyAt(reflect(-V, vec3(0.0, 1.0, 0.0))) * (0.04 + 0.5 * sheen);
      iced = mix(iced, vec3(0.045, 0.047, 0.05) * L * 1.3, uPaved * smoothstep(0.42, 0.62, n * 0.7 + n2 * 0.3) * 0.9);
      vec3 rd = mix(packed, iced, rut * 0.85);
      rd = mix(rd, vec3(0.30, 0.25, 0.19) * L, smoothstep(0.62, 0.85, sdN(vec2(vRoad.z * 0.9, x * 2.2)) * 0.5 + n2 * 0.5) * 0.35);
      rd = mix(rd, snow, clamp(uFresh * 9.0 + smoothstep(0.55, 0.8, n) * 0.35, 0.0, 0.9) * (1.0 - rut * 0.6));
      rd *= 1.0 - 0.1 * wg.pack;
      col = rd;
      float edge = abs(vRoad.x) + (n2 - 0.5) * 0.35 + (n - 0.5) * 0.25;
      gl_WinterA = vRoad.y * smoothstep(1.02, 0.74, edge);
      { vec2 jr = jobAt(wp.xz); gl_WinterA *= 1.0 - smoothstep(0.03, 0.12, jr.x) * jr.y; }
    }
    #endif
    float dr = driftAt(wp.xz, wg.dist) * (0.35 + 0.65 * wg.hard) * (1.0 - wg.rock * 0.7) * (1.0 - 0.4 * wg.trench);
    if (dr > 0.0) col = mix(col, vec3(0.94, 0.96, 1.0) * (Ed * 0.9 + Ei * 1.05 + 0.02 * uSunC * shade) * 1.12, clamp(dr, 0.0, 0.85));
    outgoingLight = col;
  }
`,$e=`0.0004`,et={land:{def:`#define LAND
`,cut:`if (vRawY < ICE + 0.03) discard;`},edge:{def:``,cut:`if (vRawY >= ICE + 0.03 || vRawY <= ICE + ${$e}) discard;`},lake:{def:`#define LAKE
`,cut:`if (vRawY > ICE + ${$e}) discard;`}},tt=(e,t)=>[t>=.23&&`land`,e<.23&&t>.2+4e-4&&`edge`,e<=.2+4e-4&&`lake`].filter(Boolean);function nt(e,t={},n=`land`){let r=P(new T({color:16777215,side:e===`far`||e===`terrain`?2:0,...t.params??{}}),.22,0);r.userData.winterGround=!0;let i=r.onBeforeCompile;return r.onBeforeCompile=(a,o)=>{i.call(r,a,o),Object.assign(a.uniforms,G,V,ue,pe,{uSoftNoise:L()},le,t.uniforms??{});let s=(le.uClWall.value&&n!==`edge`&&e!==`road`?`#define CLIFF_TEX
`:``)+et[n].def+(e===`patch`?`#define PATCH
`:e===`road`?`#define WROAD
`:``)+(e===`patch`&&n!==`land`?`#define MIRROR
`:``);a.vertexShader=e===`patch`?a.vertexShader.replace(`varying vec3 vWorldPosCS;`,Xe).replace(`#include <beginnormal_vertex>`,`
          float lvS = modelMatrix[0][0];
          vec2 ij = position.xz, pw = (modelMatrix * vec4(position, 1.0)).xz;
          float edge = clamp((${t.half.toFixed(1)} - max(abs(ij.x), abs(ij.y)) - 1.0) / 10.0, 0.0, 1.0);
          pw -= mod(ij, 2.0) * lvS * (1.0 - edge);
          vec2 dc = abs(pw - uPatchC.xy); float ch = max(dc.x, dc.y) / uPatchC.z;
          float kF = 1.0 - smoothstep(0.72, 0.9, ch), eN = max(lvS, 0.06) * (2.0 - edge);
          vec2 q0 = topAt(pw), qx = topAt(pw + vec2(eN, 0.0)), qz = topAt(pw + vec2(0.0, eN));
          vec2 gS = groundSlope(pw, q0.x);
          vSN = normalize(vec3(q0.y - qx.y - gS.x * eN, eN, q0.y - qz.y - gS.y * eN));
          float y0 = q0.x + q0.y * kF;
          vRawY = q0.x;
          vec3 objectNormal = vec3(0.0, 1.0, 0.0);`).replace(`#include <begin_vertex>`,`vec3 transformed = vec3((pw.x - modelMatrix[3].x) / lvS, y0 - smoothstep(0.935, 0.99, ch) * 0.8, (pw.y - modelMatrix[3].z) / lvS);`):a.vertexShader.replace(`#include <common>`,`#include <common>
varying float vRawY; uniform vec2 uHmSize;`+(e===`road`?`
attribute vec4 aRoad; varying vec4 vRoad;`:``)).replace(`#include <begin_vertex>`,`#include <begin_vertex>
          vRawY = (modelMatrix * vec4(transformed, 1.0)).y;
          ${e===`far`?`{ vec3 fw = (modelMatrix * vec4(transformed, 1.0)).xyz; float lim = max(abs(fw.x) / uHmSize.x, abs(fw.z) / uHmSize.y) < 0.488 ? -4.0 : `+H.toFixed(2)+`; transformed.y += max(0.0, lim - fw.y); }`:`transformed.y += max(0.0, `+H.toFixed(2)+` - vRawY);`}
          vRawY = max(vRawY, ${H.toFixed(2)});
          ${e===`road`?`vRoad = vec4(aRoad.x, aRoad.y, aRoad.z, aRoad.w); vRawY = max(vRawY, ICE_LAND);`:``}`.replace(`ICE_LAND`,(H+.1).toFixed(2))),a.fragmentShader=s+a.fragmentShader.replace(`#include <common>`,`#include <common>
`+Ze+(e===`road`?`
float winA = 1.0;`:``)).replace(`#include <normal_fragment_maps>`,`
        ${e===`road`?``:et[n].cut}
        ${e===`patch`?`if (all(lessThan(abs(vWorldPosCS.xz - uInner.xy), vec2(uInner.z)))) discard;`:``}
        ${e===`terrain`?`{ vec2 pc = abs(vWorldPosCS.xz - uPatchC.xy); if (max(pc.x, pc.y) < uPatchC.z * 0.9 && cliffAt(vWorldPosCS.xz) < 0.99) discard; }`:``}
        ${e===`patch`?`if (cliffAt(vWorldPosCS.xz) >= 0.99) discard;`:``}
        ${(e===`terrain`||e===`patch`)&&n!==`land`?`if (vRawY < ICE + 0.02 && holeAt(vWorldPosCS.xz) < 0.0) discard;`:``}
        winterSurface(vWorldPosCS, inverseTransformDirection(normal, viewMatrix));
        normal = normalize((viewMatrix * vec4(wg.N, 0.0)).xyz);`).replace(`#include <opaque_fragment>`,Qe.replaceAll(`gl_WinterA`,`winA`)+(e===`road`?`diffuseColor.a *= winA;
`:``)+`#include <opaque_fragment>`)},r.customProgramCacheKey=()=>`winter-`+e+`-`+n+(le.uClWall.value?`-cliff`:``),r}var rt=new u(`#8a7a60`);function it(t){let n=new Uint8Array(819200),r=new u,i={},a=new u(0,0,0),o=0;for(let e=0;e<400;e++)for(let s=0;s<512;s++){let c=((s+.5)/512-.5)*t.width,l=((e+.5)/400-.5)*t.depth,u=Math.max(t.heightAt(c,l),.25);re(t,c,u,l,1/Math.hypot(1,t.slopeAt(c,l,6)),t.yScale,r),r.getHSL(i),r.setHSL(.085,.2+i.s*.1,Math.min(.55,i.l*.8+.12)).lerp(rt,.45),u>.2&&u<.5&&t.heightAt(c,l)>.201&&(a.add(r),o++);let d=r.clone().convertLinearToSRGB();n.set([d.r*255,d.g*255,d.b*255,255],(e*512+s)*4)}o&&G.uGroundSh.value.copy(a.multiplyScalar(1/o));let s=new v(n,512,400,e);return s.colorSpace=c,s.magFilter=s.minFilter=l,s.needsUpdate=!0,s}var at=e=>Object.fromEntries(Object.keys(et).map(t=>[t,nt(e,{},t)])),ot=()=>at(`terrain`),st=()=>at(`far`),ct=(e,t,n)=>nt(`road`,{uniforms:{uHW:{value:e},uPaved:{value:+!!t}},params:{transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:n}}),lt=class{constructor(e,t,{cells:n=192,steps:r=[.125,.25,.5,1]}={}){this.half=n/2,this.hm=t,this.steps=r,this.group=new ne,this.group.name=`winter-patch`;let i=ut(n,0),a=ut(n,n/4-2);this.levels=r.map((e,t)=>{let n={value:new b(1e6,1e6,0,0)},r={};for(let o of Object.keys(et)){let s=r[o]=new h(t?a:i,nt(`patch`,{half:this.half,uniforms:{uInner:n}},o));s.scale.set(e,1,e),s.receiveShadow=!0,s.frustumCulled=!1,this.group.add(s)}return{mesh:r.land,parts:r,s:e,inner:n}}),e.add(this.group),this.R=this.half*r[r.length-1]}update(e){this.levels.forEach((t,n)=>{let r=t.s*2;t.mesh.position.set(Math.round(e.x/r)*r,0,Math.round(e.z/r)*r),n&&t.inner.value.set(this.levels[n-1].mesh.position.x,this.levels[n-1].mesh.position.z,this.half*this.levels[n-1].s-t.s*.4,0);let{x:i,z:a}=t.mesh.position;if(t.x===i&&t.z===a)return;t.x=i,t.z=a;let o=tt(...this._range(i,a,this.half*t.s));for(let e in t.parts){let n=t.parts[e];n.visible=o.includes(e),n.position.set(i,0,a),n.updateMatrixWorld()}});let t=this.levels[this.levels.length-1].mesh.position;G.uPatchC.value.set(t.x,t.z,this.R)}_range(e,t,n){let{hm:r}=this,i=e=>Math.min(r.cols-1,Math.max(0,e)),a=e=>Math.min(r.rows-1,Math.max(0,e)),o=i(Math.floor((e-n+r.width/2)/r.cellX)-1),s=i(Math.ceil((e+n+r.width/2)/r.cellX)+1),c=a(Math.floor((t-n+r.depth/2)/r.cellZ)-1),l=a(Math.ceil((t+n+r.depth/2)/r.cellZ)+1),u=1/0,d=-1/0;for(let e=c;e<=l;e++)for(let t=o;t<=s;t++){let n=Math.max(H,r.heights[e*r.cols+t]);n<u&&(u=n),n>d&&(d=n)}return Math.abs(e)+n>r.width/2||Math.abs(t)+n>r.depth/2?[H,1e3]:[u,d]}dispose(){this.group.removeFromParent();for(let e of this.levels)for(let t of Object.values(e.parts))t.geometry.dispose(),t.material.dispose();G.uPatchC.value.set(1e6,1e6,0)}};function ut(e,n){let r=e+1,i=e/2,a=new Float32Array(r*r*3),o=[];for(let e=0;e<r;e++)for(let t=0;t<r;t++)a.set([t-i,0,e-i],(e*r+t)*3);for(let t=0;t<e;t++)for(let a=0;a<e;a++){let e=a-i,s=t-i;if(n&&e>=-n&&e<n&&s>=-n&&s<n)continue;let c=t*r+a,l=c+1,u=c+r,d=u+1;a+t&1?o.push(c,u,l,l,u,d):o.push(c,u,d,c,d,l)}let s=new S;return s.setAttribute(`position`,new t(a,3)),s.setIndex(o),s}var dt=`
  varying vec2 vUv;
  vec2 h2(vec2 p, float P) { p = mod(p, P); return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
  float h1(vec2 p, float P) { return h2(p, P).x; }
  float vn(vec2 p, float P) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h1(i, P), h1(i + vec2(1, 0), P), f.x), mix(h1(i + vec2(0, 1), P), h1(i + vec2(1, 1), P), f.x), f.y); }
  float fbmT(vec2 p, float P) { float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vn(p, P); p *= 2.0; P *= 2.0; a *= 0.5; } return s / 0.97; }
  vec3 vor(vec2 p, float P) {
    vec2 n = floor(p), f = fract(p), mg, mr; float md = 8.0;
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 g = vec2(i, j), o = h2(n + g, P), r = g + o - f; float d = dot(r, r); if (d < md) { md = d; mr = r; mg = g; } }
    float e = 8.0;
    for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) { vec2 g = mg + vec2(i, j), o = h2(n + g, P), r = g + o - f; if (dot(mr - r, mr - r) > 1e-5) e = min(e, dot(0.5 * (mr + r), normalize(r - mr))); }
    return vec3(sqrt(md), e, h1(n + mg, P));
  }
`,ft=`varying vec2 vUv; void main() { vUv = position.xz * 0.5 + 0.5; gl_Position = vec4(position.xz, 0.0, 1.0); }`,pt=`
  float H(vec2 u) {
    vec2 w = vec2(fbmT(u * 6.0, 6.0), fbmT(u * 6.0 + 3.0, 6.0)) - 0.5;
    vec2 p = u + w * 0.1;
    float a = fbmT(p * vec2(18.0, 6.0) , 6.0);
    float r = 1.0 - abs(2.0 * fract(p.x * 13.0 + a * 2.3) - 1.0);
    float ripple = smoothstep(0.0, 1.0, r) * (0.35 + 0.65 * fbmT(u * 5.0 + 1.7, 5.0));
    float lump = fbmT(u * 9.0 + 5.0, 9.0), grain = fbmT(u * 64.0, 64.0);
    return ripple * 0.34 + lump * 0.5 + grain * 0.13;
  }
  void main() {
    float e = 1.0 / 512.0, h = H(vUv);
    vec2 g = vec2(H(vUv + vec2(e, 0.0)) - h, H(vUv + vec2(0.0, e)) - h) / e;
    gl_FragColor = vec4(clamp(g * 0.045 + 0.5, 0.0, 1.0), h, fbmT(vUv * 90.0, 90.0));
  }`,mt=`
  void main() {
    vec2 u = vUv;
    vec2 w = vec2(fbmT(u * 5.0, 5.0), fbmT(u * 5.0 + 9.1, 5.0)) - 0.5, w2 = vec2(fbmT(u * 24.0, 24.0), fbmT(u * 24.0 + 4.0, 24.0)) - 0.5;
    vec3 A = vor((u + w * 0.10 + w2 * 0.006) * 6.0, 6.0), B = vor((u + w * 0.07 + w2 * 0.008 + 0.31) * 13.0, 13.0);
    float oa = smoothstep(0.3, 0.6, fbmT(u * 7.0 + 2.0, 7.0)), ob = smoothstep(0.42, 0.62, fbmT(u * 9.0 + 6.0, 9.0));
    float a = 1.0 - smoothstep(0.004, 0.012 + 0.03 * oa, A.y), b = (1.0 - smoothstep(0.004, 0.028, B.y)) * ob;
    float halo = exp(-A.y * 26.0) * oa * 0.4;
    float R = clamp(max(a, b * 0.8) + halo * fbmT(u * 60.0, 60.0), 0.0, 1.0);
    vec3 C = vor((u + w2 * 0.02) * 40.0, 40.0), D = vor((u + w2 * 0.012 + 0.2) * 90.0, 90.0);
    float net = smoothstep(0.52, 0.7, fbmT(u * 8.0 + 11.0, 8.0));
    float G = max((1.0 - smoothstep(0.0, 0.07, C.y)) * net, (1.0 - smoothstep(0.0, 0.1, D.y)) * net * 0.5);
    vec2 P = u * 46.0, n = floor(P); float bub = 0.0;
    float zone = smoothstep(0.5, 0.68, fbmT(u * 6.0 + 21.0, 6.0));
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec2 g = n + vec2(i, j), o = h2(g, 46.0), o2 = h2(g + 17.0, 46.0);
      float rad = (0.08 + 0.4 * o2.x * o2.x) * step(o2.y, zone * 0.85), d = length(P - g - 0.25 - o * 0.5);
      if (rad > 0.0) bub = max(bub, smoothstep(rad, rad * 0.75, d) * (0.45 + 0.55 * smoothstep(rad * 0.3, rad, d)));
    }
    float F = fbmT(u * 7.0 + w * 2.0, 7.0) * 0.65 + fbmT(u * 40.0, 40.0) * 0.35;
    gl_FragColor = vec4(R, G, bub, F);
  }`,ht=`
  float fern(vec2 u, float N, float seed) {
    vec2 p = u * N, n = floor(p); float v = 0.0;
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec2 g = n + vec2(i, j), o = h2(g + seed, N); float a = 6.2832 * h1(g + seed + 5.0, N);
      vec2 d = p - g - o; d = vec2(d.x * cos(a) + d.y * sin(a), -d.x * sin(a) + d.y * cos(a));
      float L = 1.1; if (d.x < 0.0 || d.x > L) continue;
      float t = d.x / L, bend = 0.12 * sin(d.x * 3.0 + o.x * 6.0); float y = d.y - bend;
      float stem = smoothstep(0.028, 0.0, abs(y));
      float len = 0.42 * (1.0 - t), k = abs(y) / max(len, 1e-3);
      float bar = abs(fract((d.x - abs(y) * 0.58) * 11.0) - 0.5) * 2.0;
      float needle = smoothstep(0.55, 0.0, bar) * step(k, 1.0) * (1.0 - k * 0.7);
      v = max(v, max(stem, needle) * (1.0 - t * 0.6));
    }
    return v;
  }
  void main() {
    vec2 u = vUv + (vec2(fbmT(vUv * 9.0, 9.0), fbmT(vUv * 9.0 + 3.0, 9.0)) - 0.5) * 0.05;
    float f = max(fern(u, 5.0, 0.0), max(fern(u, 8.0, 31.0) * 0.8, fern(u, 13.0, 77.0) * 0.6));
    gl_FragColor = vec4(f, fbmT(vUv * 48.0, 48.0), fbmT(vUv * 5.0, 5.0), 1.0);
  }`;function gt(e,t,n){let r=new g(n,n,{depthBuffer:!1,generateMipmaps:!0,minFilter:a,magFilter:l,wrapS:d,wrapT:d,anisotropy:Math.min(8,e.capabilities.getMaxAnisotropy())}),o=new k({vertexShader:ft,fragmentShader:dt+t,depthTest:!1,depthWrite:!1,side:2,fog:!1}),s=new h(new C(2,2).rotateX(-Math.PI/2),o);s.frustumCulled=!1;let c=e.getRenderTarget(),u=e.shadowMap.autoUpdate;return e.shadowMap.autoUpdate=!1,e.setRenderTarget(r),e.render(s,new i),e.setRenderTarget(c),e.shadowMap.autoUpdate=u,s.geometry.dispose(),o.dispose(),r}function _t(e,t=!1){return{snow:gt(e,pt,t?256:512),ice:gt(e,mt,t?512:1024),frost:gt(e,ht,t?256:512)}}var vt=(e,t)=>e.r*(1+.16*Math.sin(t*2+e.w)+.09*Math.sin(t*3-e.w*1.7)+.05*Math.sin(t*7+e.w*3.1)+.03*Math.sin(t*13-e.w)),yt=H-.27,bt=1.5,xt=[[53.2045,107.326,9],[53.137,107.15,8],[53.019,106.908,7],[53.406,107.785,12],[53.279,107.435,9],[53.36,107.71,8],[53.102,106.95,8],[53.24,107.26,11],[53.17,107.04,7],[53.16,107.59,10],[53.05,107.3,9],[53.33,107.5,9]];function St(e,t){let n=F(290226),r=[],i=[];for(let[i,a,o]of xt){let s=e.lonLatToWorld(a,i),c=null;for(let n=0;n<400&&!c;n++){let i=6*Math.sqrt(n)*1.6,a=n*2.4,l=s.x+Math.cos(a)*i,u=s.z+Math.sin(a)*i;if(Math.abs(l)>e.width/2-260||Math.abs(u)>e.depth/2-260||t(l,u)<3.2)continue;let d=!0;for(let e=0;e<12&&d;e++)for(let n of[o*1.7,o*2.6])t(l+Math.cos(e*.52)*n,u+Math.sin(e*.52)*n)<1.2&&(d=!1);d&&!r.some(e=>Math.hypot(e.x-l,e.z-u)<180)&&(c={x:l,z:u})}c&&r.push({...c,r:o,w:n()*6.28})}for(let r=0,a=0;r<14&&a<400;a++){let a=(n()-.5)*(e.width-700),o=(n()-.5)*(e.depth-700);if(t(a,o)<6)continue;let s=(.35+(n()-.5)*.9)*Math.PI*(n()<.6?1:-1),c=[[],[]];for(let r of[0,1]){let i=a,l=o,u=s+r*Math.PI,d=0;for(let a=0;a<230&&(d=d*.75+(n()-.5)*.3,n()<.045&&(u+=(n()-.5)*1.1),u+=d*.35+Math.sin(s+r*Math.PI-u)*.06,i+=Math.sin(u)*6,l+=Math.cos(u)*6,!(t(i,l)<.8||Math.abs(i)>e.width/2-170||Math.abs(l)>e.depth/2-170));a++)c[r].push({x:i,z:l})}let l=[...c[1].reverse(),{x:a,z:o},...c[0]];if(l.length<60||i.some(e=>e.pts.some(e=>Math.hypot(e.x-a,e.z-o)<320)))continue;let u=n()*100,d=0;l.forEach((e,t)=>{t&&(d+=Math.hypot(e.x-l[t-1].x,e.z-l[t-1].z)),e.s=d;let n=I(d*.011+u,3.1,2),r=Math.min(1,t/8,(l.length-1-t)/8);e.w=(.1+Math.max(0,n-.56)*13)*r,e.w=Math.min(2.4,e.w),e.h=Math.max(0,I(d*.007+u+50,7.7,2)-.47)*5*r*(e.w>1?.35:1)}),i.push({pts:l,seed:u}),r++}return{holes:r,cracks:i}}var Ct=`
  uniform sampler2D uIceT, uWSky, uSoftNoise; uniform vec3 uSunD, uSunC; uniform sampler2D uAur; uniform float uAurK;
  varying vec3 vL3; varying vec3 vLN; varying float vRnd;
  float bN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return textureLod(uSoftNoise, (i + f + 0.5) / 256.0, 0.0).r; }
  vec3 bSky(vec3 d) { d.y = max(d.y, 0.03); vec3 c = textureLod(uWSky, vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(min(d.y, 1.0)) * 0.31830989 + 0.5), 0.0).rgb;
    if (uAurK > 0.001) c += textureLod(uAur, d.xz / (1.0 + d.y) * 0.5 + 0.5, 1.0).rgb * uAurK; return c; }
`;function wt({snow:e=1,clear:t=1,side:n=0,icicle:r=!1}={}){let i=P(new T({color:16777215,flatShading:!r,side:n}),.22,0);i.userData.winterGround=!0;let a=i.onBeforeCompile;return i.onBeforeCompile=(n,o)=>{a.call(i,n,o),Object.assign(n.uniforms,G,{uSoftNoise:L()}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vL3; varying vec3 vLN; varying float vRnd;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vL3 = position; vLN = normal; vRnd = 0.5;
        #ifdef USE_INSTANCING
          vL3 *= vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
          vRnd = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
        #endif`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
`+Ct).replace(`#include <opaque_fragment>`,`
      {
        vec3 wp = vWorldPosCS, V = normalize(cameraPosition - wp), N = inverseTransformDirection(normal, viewMatrix);
        vec3 Ed = reflectedLight.directDiffuse, Ei = reflectedLight.indirectDiffuse;
        float dist = length(cameraPosition - wp);
        vec3 an = abs(vLN); vec2 uv = an.y > max(an.x, an.z) ? vL3.xz : an.x > an.z ? vL3.zy : vL3.xy;
        vec4 t = texture2D(uIceT, uv / 7.0 + vRnd), t2 = texture2D(uIceT, uv / 2.6 - vRnd);
        float thru = pow(max(dot(-V, uSunD), 0.0), 2.0) * 0.55 + 0.16 * max(0.0, 1.0 - abs(dot(N, uSunD)));
        vec3 teal = mix(vec3(0.05, 0.42, 0.66), vec3(0.20, 0.66, 0.84), vRnd);
        vec3 deep = mix(teal, vec3(0.012, 0.16, 0.34), 0.45 * (1.0 - vRnd));
        vec3 body = deep * (Ei * 1.35 + Ed * 0.55) + teal * uSunC * thru * 0.42;
        float band = smoothstep(0.55, 0.9, bN(vec2(vL3.y * 26.0 + vRnd * 50.0, uv.x * 0.7))) * 0.22 * (1.0 - an.y);
        float white = clamp(band + t.r * 0.8 + t2.g * 0.5 + t.b * 0.6 + smoothstep(0.5, 0.75, t2.a) * 0.4, 0.0, 1.0) * ${(1/t).toFixed(2)};
        white = clamp(white, 0.0, 1.0);
        vec3 L = Ed * vec3(1.02, 0.99, 0.95) + Ei * vec3(0.82, 0.96, 1.15);
        vec3 col = mix(body, vec3(0.66, 0.87, 0.97) * L, 0.08 + white * 0.72);
        ${r?`float root = smoothstep(-0.45, 0.0, vL3.y); col = mix(vec3(0.42, 0.66, 0.78) * L * 0.75 + teal * uSunC * thru * 0.5, vec3(0.80, 0.90, 0.96) * L, 0.25 + 0.6 * root); white = root * 0.5;`:``}
        float fr = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
        col = mix(col, bSky(reflect(-V, N)), fr * 0.75 * (1.0 - white * 0.6));
        col += uSunC * pow(max(dot(normalize(uSunD + V), N), 0.0), 220.0) * 1.4 * step(0.0, dot(N, uSunD));
        float n = bN(wp.xz * 1.7 + wp.y) * 0.6 + bN(wp.xz * 6.0) * 0.4;
        float sn = smoothstep(0.45, 0.72, N.y + (n - 0.5) * 0.6) * ${e.toFixed(2)};
        sn = max(sn, smoothstep(0.35, 0.0, wp.y - ${H.toFixed(2)} + (n - 0.5) * 0.35) * ${(e*.7).toFixed(2)});
        col = mix(col, vec3(0.90, 0.93, 0.97) * L * 1.12, sn);
        outgoingLight = col;
      }
      #include <opaque_fragment>`)},i.customProgramCacheKey=()=>`winter-ice-${e}-${t}${r?`-i`:``}`,i}function Tt(e,t,n=6){let r=[],i=(e,t,r)=>Array.from({length:n},(i,a)=>{let o=(a+r[a]*.55)/n*Math.PI*2,s=t*(.38+r[(a+2)%n]*.26);return[Math.cos(o)*s,e,Math.sin(o)*s]}),a=Array.from({length:n},()=>e()),o=.09,c=[i(-t/2,.9,a),i(-t/2+t*o*1.5,1,a),i(t/2-t*o*1.5,1,a),i(t/2,.93,a)];for(let n of c)for(let r of n)r[0]+=(e()-.5)*.04,r[1]+=(e()-.5)*t*.12;let l=(e,t,n)=>r.push(...e,...t,...n);for(let e=0;e<3;e++)for(let t=0;t<n;t++){let r=(t+1)%n;l(c[e][t],c[e+1][t],c[e+1][r]),l(c[e][t],c[e+1][r],c[e][r])}let u=[0,t/2+t*.03,0],d=[0,-t/2,0];for(let e=0;e<n;e++)l(u,c[3][(e+1)%n],c[3][e]),l(d,c[0][e],c[0][(e+1)%n]);let f=new S;return f.setAttribute(`position`,new s(r,3)),f.computeVertexNormals(),f}var Et=260,Dt=230,Ot=class{constructor(e,t,n,r,i,a){Object.assign(this,{ctx:e,plan:t,lakeAt:i,low:a}),this.group=new ne,this.group.name=`winter-ice`,this.bodies=[],this.mat=wt({snow:1}),this._blocks(n,r),this._cracks(),this._holes(),e.scene.add(this.group),this._near=[]}_blocks(e,t){let{hm:n,physics:r}=this.ctx,i=F(4417),a=new D(0,1,0),o=[Tt(i,.24,6),Tt(i,.32,5),Tt(i,.2,7),Tt(i,.42,5),Tt(i,.6,6)],s=[],c=this.low?.45:1,l=(e,t,r,c,l,u=.32)=>{let d=Math.floor(i()*o.length),p=(i()-.5)*.5,m=new f().setFromAxisAngle(a,l).multiply(new f().setFromEuler(new w(c,i()*6.28,p,`XZY`))),h=new D(r*(.8+i()*.7),r*(.75+i()*.5),r*(.8+i()*.7)),g=r*(Math.abs(Math.sin(c))*.5+.12),_=Math.max(H,n.heightAt(e,t))+g*(1-u*2);s.push({v:d,m:new x().compose(new D(e,_,t),m,h),x:e,y:_,z:t,size:r,q:m,s:h})};for(let e of this.plan.cracks)for(let t=1;t<e.pts.length;t++){let n=e.pts[t-1],r=e.pts[t];Math.hypot(r.x-n.x,r.z-n.z);let a=Math.atan2(r.x-n.x,r.z-n.z),o=(n.h+r.h)/2;if(o<.08)continue;let s=Math.round(o*9*c);for(let e=0;e<s;e++){let e=i(),t=(i()-.5)*(1.4+o*3.6),s=.3+o*(.35+i()**3.2*1.9),c=t+Math.sign(t)*((n.w+r.w)/4+.15);l(n.x+(r.x-n.x)*e+Math.cos(a)*c,n.z+(r.z-n.z)*e-Math.sin(a)*c,s,(i()<.3?1.2+i()*.5:.25+i()*.8)*(i()<.5?1:-1),a+(i()-.5)*.9)}}e.W,e.H;let u=0;for(let t=0;t<6e4&&u<3300*c;t++){let t=(i()-.5)*(n.width-200),r=(i()-.5)*(n.depth-200),a=this.lakeAt(t,r);if(a<=0||a>3.4)continue;let o=I(t*.008+60,r*.008,2);if(o<.52||e.exposure(t,r)<.3)continue;u++;let s=(o-.5)*6,c=1+Math.floor(i()*3);for(let e=0;e<c;e++)l(t+(i()-.5)*4,r+(i()-.5)*4,.35+i()**3*2.4*s,(i()<.22?1.3:.2+i()*.7)*(i()<.5?1:-1),i()*6.28)}for(let e of this.plan.holes)for(let t=0;t<46*c;t++){let t=i()*6.283,n=vt(e,t)+.3+i()**2*5;l(e.x+Math.cos(t)*n,e.z+Math.sin(t)*n,.25+i()**3*1.1,(i()-.5)*.9,i()*6.28,.36)}let d=this.ctx.ferry?.state;if(d)for(let e=0;e<170*c;e++){let e=Math.sin(d.heading),t=Math.cos(d.heading),n=i()<.5?1:-1,r=(i()-.62)*36,a=5.9+i()**2.2*3.2,o=i()<.88?n*a:(i()-.5)*9,s=i()<.88?r:-18.5-i()*3;l(d.x+o*t+s*e,d.z-o*e+s*t,.3+i()**2.5*1.25,(i()<.3?1.25:.2+i()*.7)*(i()<.5?1:-1),i()*6.28)}this.count=s.length;let p=new Map;for(let e of s){let n=`${Math.floor(e.x/Et)},${Math.floor(e.z/Et)},${e.v},${+(e.size>.95)}`;if((p.get(n)??p.set(n,[]).get(n)).push(e),e.size>.6&&t.add({x:e.x,z:e.z,r:e.size*.34,h:e.size*.9,k:.5}),e.size>1.25&&r){let t=e.s.clone().multiply(new D(.32,.14,.32)),n=r.addFixedBox({x:e.x,y:e.y,z:e.z},t,0);n.setRotation({x:e.q.x,y:e.q.y,z:e.q.z,w:e.q.w},!1),this.bodies.push(n)}}this.cells=[];for(let[e,t]of p){let[n,r,i,a]=e.split(`,`).map(Number),s=new O(o[i],this.mat,t.length);t.forEach((e,t)=>s.setMatrixAt(t,e.m)),s.castShadow=s.receiveShadow=!0,s.computeBoundingSphere(),this.group.add(s),this.cells.push({m:s,big:a,x:s.boundingSphere.center.x,z:s.boundingSphere.center.z,r:s.boundingSphere.radius})}this.geos=o}_cracks(){let e=[],t=[],n=[];for(let r of this.plan.cracks){let i=r.pts.length;for(let a=0;a<i;a++){let o=r.pts[a],s=r.pts[Math.max(0,a-1)],c=r.pts[Math.min(i-1,a+1)],l=Math.hypot(c.x-s.x,c.z-s.z)||1,u=(c.z-s.z)/l,d=-(c.x-s.x)/l,f=e.length/3;for(let n of[-1,1])e.push(o.x+u*n*2.6,H+.035,o.z+d*n*2.6),t.push(n*2.6,o.s,o.w,r.seed);a&&n.push(f-2,f-1,f,f-1,f+1,f)}}let r=new S;r.setAttribute(`position`,new s(e,3)),r.setAttribute(`normal`,new s(e.map((e,t)=>+(t%3==1)),3)),r.setAttribute(`aCr`,new s(t,4)),r.setIndex(n);let i=this.crackMat=P(new T({color:16777215,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-12}),.2,0);i.userData.winterGround=!0;let a=i.onBeforeCompile;i.onBeforeCompile=(e,t)=>{a.call(i,e,t),Object.assign(e.uniforms,G,{uSoftNoise:L()}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aCr; varying vec4 vCr;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vCr = aCr;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vCr;
`+Ct).replace(`#include <opaque_fragment>`,`
        {
          vec3 V = normalize(cameraPosition - vWorldPosCS);
          vec3 L = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse * vec3(0.85, 0.96, 1.12);
          float s = vCr.y, j = (bN(vec2(s * 0.35, vCr.w)) - 0.5) * 1.1 + (bN(vec2(s * 1.6, vCr.w + 9.0)) - 0.5) * 0.4 + (bN(vec2(s * 7.0, vCr.w + 5.0)) - 0.5) * 0.12;
          float x = vCr.x - j, hw = vCr.z * 0.5 * (0.7 + 0.6 * bN(vec2(s * 0.8, vCr.w + 3.0)));
          float e = abs(x) - hw;
          vec2 t = normalize(vec2(dFdx(vCr.x), dFdy(vCr.x)) + 1e-6);
          vec3 water = mix(vec3(0.006, 0.030, 0.040) * L * 3.0, bSky(reflect(-V, normalize(vec3(bN(vWorldPosCS.xz * 2.0 + uWT) - 0.5, 14.0, bN(vWorldPosCS.zx * 2.0 - uWT) - 0.5)))), 0.05 + 0.9 * pow(1.0 - max(V.y, 0.0), 5.0));
          vec3 wall = vec3(0.08, 0.50, 0.72) * L * 1.1;
          float open = smoothstep(0.0, -0.03, e) * smoothstep(0.05, 0.12, hw);
          float deep = smoothstep(0.0, 0.35 * max(0.3, 1.0 - V.y) + 0.05, -e);
          vec3 col = mix(wall, water, deep);
          float rim = exp(-max(e, 0.0) * 7.0) * (0.55 + 0.45 * bN(vWorldPosCS.xz * 5.0)), hair = smoothstep(0.05, 0.0, abs(x));
          float br = smoothstep(0.62, 0.8, bN(vec2(s * 0.9, vCr.x * 1.6 + vCr.w))) * smoothstep(1.7, 0.4, e) * 0.5;
          float a = max(open, max(rim * 0.9, max(hair, br)));
          col = mix(vec3(0.82, 0.91, 0.95) * L * 1.1, col, open);
          outgoingLight = col;
          diffuseColor.a = a * smoothstep(2.6, 1.9, abs(vCr.x));
        }
        #include <opaque_fragment>`),e.fragmentShader=e.fragmentShader.replace(`varying vec4 vCr;
`,`varying vec4 vCr; uniform float uWT;
`)},i.customProgramCacheKey=()=>`winter-crack`,this.crack=new h(r,i),this.crack.renderOrder=11,this.crack.receiveShadow=!0,this.crack.name=`winter-cracks`,this.crack.frustumCulled=!1,this.group.add(this.crack)}_holes(){let e=[],t=[];for(let n of this.plan.holes){let r=[],i=[];for(let e=0;e<72;e++){let t=e/72*Math.PI*2,a=(e+1)/72*Math.PI*2,o=vt(n,t),s=vt(n,a),c=(e,t,r)=>[n.x+Math.cos(e)*t,r,n.z+Math.sin(e)*t],l=c(t,o+.05,H+.07),u=c(a,s+.05,H+.07),d=c(t,o-.12,yt-.4),f=c(a,s-.12,yt-.4);r.push(...l,...d,...u,...u,...d,...f),i.push(n.x,yt,n.z,...c(a,s+.05,yt),...c(t,o+.05,yt))}let a=new S,o=new S;a.setAttribute(`position`,new s(r,3)),a.computeVertexNormals(),o.setAttribute(`position`,new s(i,3)),o.setAttribute(`normal`,new s(i.map((e,t)=>+(t%3==1)),3)),e.push(a),t.push(o)}if(!e.length)return;this.wallMat=wt({snow:.25,side:2});let n=new h(j(e),this.wallMat),r=this.waterMat=P(new T({color:16777215}),.2,0);r.userData.winterGround=!0;let i=r.onBeforeCompile;r.onBeforeCompile=(e,t)=>{i.call(r,e,t),Object.assign(e.uniforms,G,{uSoftNoise:L()}),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uWT; uniform vec2 uWDir;
`+Ct).replace(`#include <opaque_fragment>`,`
        {
          vec2 p = vWorldPosCS.xz; vec3 V = normalize(cameraPosition - vWorldPosCS);
          vec3 L = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
          vec2 a = p * 1.3 - uWDir * uWT * 0.9, b = p * 3.1 + vec2(uWDir.y, -uWDir.x) * uWT * 0.6 - uWDir * uWT;
          float e = 0.12;
          #define WHT(q1, q2) (bN(q1) * 0.7 + bN(q2) * 0.3)
          float h0 = WHT(a, b), hx = WHT(a + vec2(e, 0.0), b + vec2(e, 0.0) * 2.4), hz = WHT(a + vec2(0.0, e), b + vec2(0.0, e) * 2.4);
          vec3 N = normalize(vec3((h0 - hx) * 0.55, 1.0, (h0 - hz) * 0.55));
          float fr = 0.03 + 0.97 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
          vec3 col = mix(vec3(0.004, 0.028, 0.040) * L * 2.6, bSky(reflect(-V, N)), fr);
          col += uSunC * pow(max(dot(normalize(uSunD + V), N), 0.0), 420.0) * 3.0;
          outgoingLight = col;
        }
        #include <opaque_fragment>`)},r.customProgramCacheKey=()=>`winter-hole-water`;let a=new h(j(t),r);for(let e of[n,a])e.receiveShadow=!0,e.frustumCulled=!1,this.group.add(e);this.water=a}gapAt(e,t){for(let n of this.plan.holes){let r=e-n.x,i=t-n.z,a=Math.hypot(r,i);if(a<n.r*1.4&&a<vt(n,Math.atan2(i,r))-.15)return{hole:n,x:n.x,z:n.z}}for(let n of this._near){let{a:r,b:i}=n,a=i.x-r.x,o=i.z-r.z,s=a*a+o*o||1,c=((e-r.x)*a+(t-r.z)*o)/s;if(c<0||c>1)continue;let l=r.w+(i.w-r.w)*c;if(l>bt&&Math.hypot(e-r.x-a*c,t-r.z-o*c)<l*.5)return{crack:n,x:r.x+a*c,z:r.z+o*c}}return null}update(e,t,n){let r=this.plan.holes.map(t=>({h:t,d:Math.hypot(t.x-e.x,t.z-e.z)})).sort((e,t)=>e.d-t.d);for(let e=0;e<6;e++){let t=r[e]?.h;t?G.uHole.value[e].set(t.x,t.z,t.r,t.w):G.uHole.value[e].set(1e6,1e6,0,0)}if(this.nearest=r[0],!this._segT||Math.hypot(t.x-this._segT.x,t.z-this._segT.z)>15){this._segT={x:t.x,z:t.z},this._near=[];for(let e of this.plan.cracks)for(let n=1;n<e.pts.length;n++)Math.hypot(e.pts[n].x-t.x,e.pts[n].z-t.z)<45&&this._near.push({a:e.pts[n-1],b:e.pts[n]})}for(let t of this.cells){let n=Math.hypot(t.x-e.x,t.z-e.z)-t.r;t.m.visible=n<(t.big?2600:Dt),t.m.castShadow=n<130}}dispose(){this.group.removeFromParent(),this.group.traverse(e=>e.isInstancedMesh?e.dispose():e.geometry?.dispose());for(let e of this.geos)e.dispose();for(let e of[this.mat,this.crackMat,this.wallMat,this.waterMat])e?.dispose();for(let e of this.bodies)this.ctx.physics.world.removeRigidBody(e)}},kt=-1e6;function At(e,t,n=()=>!0){e.updateWorldMatrix(!0,!0);let i=e.matrixWorld.clone().invert(),a=new x,o=[],s=new r,c=new D,l=t=>{for(;t&&t!==e.parent;t=t.parent)if(!t.visible)return!1;return!0};if(e.traverse(e=>{if(!e.isMesh||e.isSkinnedMesh||e.isInstancedMesh||!l(e)||!n(e))return;let t=[].concat(e.material)[0];if(t.transparent&&t.opacity<.7)return;let r=e.geometry.attributes.position,u=e.geometry.index?.array,d=new Float32Array(r.count*3);a.multiplyMatrices(i,e.matrixWorld);for(let e=0;e<r.count;e++)c.fromBufferAttribute(r,e).applyMatrix4(a),s.expandByPoint(c),d.set([c.x,c.y,c.z],e*3);o.push({P:d,ix:u,n:u?u.length:r.count})}),s.isEmpty())return null;let u=s.min.x-t*1.5,d=s.min.z-t*1.5,f=Math.ceil((s.max.x-u)/t)+2,p=Math.ceil((s.max.z-d)/t)+2,m=new Float32Array(f*p).fill(kt);for(let{P:e,ix:n,n:r}of o)for(let i=0;i<r;i+=3){let r=(n?n[i]:i)*3,a=(n?n[i+1]:i+1)*3,o=(n?n[i+2]:i+2)*3,s=e[r],c=e[r+2],l=e[a]-s,p=e[a+2]-c,h=e[o]-s,g=e[o+2]-c,_=l*g-h*p;if(Math.abs(_)<1e-9)continue;let v=Math.ceil((Math.min(s,e[a],e[o])-u)/t),y=Math.floor((Math.max(s,e[a],e[o])-u)/t),b=Math.ceil((Math.min(c,e[a+2],e[o+2])-d)/t),x=Math.floor((Math.max(c,e[a+2],e[o+2])-d)/t);for(let n=b;n<=x;n++)for(let i=v;i<=y;i++){let v=u+i*t-s,y=d+n*t-c,b=(v*g-h*y)/_,x=(l*y-v*p)/_;if(b<-1e-4||x<-1e-4||b+x>1.0001)continue;let S=e[r+1]+b*(e[a+1]-e[r+1])+x*(e[o+1]-e[r+1]);S>m[n*f+i]&&(m[n*f+i]=S)}}return{H:m,nx:f,nz:p,x0:u,z0:d,cell:t}}function K({nx:e,nz:t},n,r,i){let a=(e,t,n,a,o)=>{let s=new Float32Array(e.length);for(let c=0;c<a;c++)for(let a=0;a<n;a++){let l=i?-1/0:1/0;for(let s=Math.max(0,a-r);s<=Math.min(n-1,a+r);s++){let n=e[c*o+s*t];(i?n>l:n<l)&&(l=n)}s[c*o+a*t]=l}return s};return a(a(n,1,e,t,e),e,t,e,1)}function jt(e,n,{base:r=.1,drift:i=.2,close:a=0,open:o=1,slope:s=1.1,wnd:c=[0,0],reach:l=1.3,minY:u=-1/0,seed:d=0}){let{nx:f,nz:p,x0:m,z0:g,cell:_}=e,v=f*p,y=e.H;a&&(y=K(e,K(e,y,a,!0),a,!1)),o&&(y=K(e,K(e,y,o,!1),o,!0));let b=s*_+.02,x=e=>y[e]>kt/2&&y[e]>u,C=new Uint8Array(v).fill(9),w=[];for(let e=1;e<p-1;e++)for(let t=1;t<f-1;t++){let n=e*f+t;x(n)&&[n-1,n+1,n-f,n+f].some(e=>y[e]<y[n]-b)&&(C[n]=0,w.push(n))}for(let e=1;e<9;e++){let t=[];for(let n of w)for(let r of[n-1,n+1,n-f,n+f])C[r]>e&&x(r)&&Math.abs(y[r]-y[n])<=b&&(C[r]=e,t.push(r));w=t}let T=new Float32Array(v),E=Math.ceil(l/_),ee=Math.hypot(...c)||1,te=Array.from({length:8},(e,t)=>[Math.cos(t*.785),Math.sin(t*.785)]),ne=Math.max(2,Math.min(8,Math.round(r*1.8/_)));for(let t=0;t<p;t++)for(let n=0;n<f;n++){let a=t*f+n;if(!x(a))continue;let o=0;if(i>0)for(let[r,i]of te){let s=.62-.38*((r*c[0]+i*c[1])/ee);for(let c=1;c<=E;c++){let l=Math.round(n+r*c),u=Math.round(t+i*c);if(l<0||u<0||l>=f||u>=p)break;let d=Math.min(1,(e.H[u*f+l]-y[a]-.12)/.7);if(d>0){o=Math.max(o,d*s*(1-(c-1)/E)**1.5);break}}}let s=m+n*_,l=g+t*_,u=I(s*.9+17+d,l*.9+5,3),h=1-Math.min(1,C[a]/ne);T[a]=(r*(.45+1.1*u)+i*o*(.6+.8*u))*Math.sqrt(Math.max(0,1-h*h))}let D=[],O=[],k=[],A=new Map,j=(e,t,n)=>{let r=e*4096+(Math.round(t*20)&4095),i=A.get(r);return i===void 0&&(A.set(r,i=O.length),D.push(m+e%f*_,t,g+Math.floor(e/f)*_),O.push(n)),i};for(let e=0;e<p-1;e++)for(let t=0;t<f-1;t++){let n=[e*f+t,e*f+t+1,(e+1)*f+t,(e+1)*f+t+1];if(!n.every(x))continue;let r=n[0],i=0,a=0;for(let e of n)y[e]<y[r]&&(r=e);for(let e of n)y[e]-y[r]<=b*1.42&&(i+=T[e],a++);if(a<2||i<.004*a||a<4&&n.some(e=>y[e]>y[r]+b*1.42&&y[e]<y[r]+.2))continue;let o=n.map(e=>y[e]-y[r]<=b*1.42?j(e,y[e],T[e]):j(e,y[r],i/a));k.push(o[0],o[2],o[1],o[1],o[2],o[3])}if(!k.length)return null;let M=new S,re=new t(new Float32Array(D),3);M.setAttribute(`position`,re),M.setIndex(k);let N=new h(M,n);N.name=`snow-cap`,N.castShadow=!1,N.receiveShadow=!0;let P={mesh:N,k:-1,set(e){if(!(Math.abs(e-P.k)<.025&&(e!==1||P.k===1))){P.k=e,N.visible=e>.04;for(let t=0;t<O.length;t++)re.setY(t,D[t*3+1]+O[t]*e-(O[t]<.004?.03:.012));re.needsUpdate=!0,M.computeVertexNormals(),M.computeBoundingSphere()}},dispose(){N.removeFromParent(),M.dispose()}};return P.set(1),P}function Mt(e,t,{minY:n,drop:r=1}){let{H:i,nx:a,nz:s,x0:c,z0:l,cell:u}=t,d=[],f=new o,p=new D,m=new D,h=e.matrixWorld.clone().invert(),g=K(t,K(t,i,1,!1),1,!0);for(let e=1;e<s-1;e++)for(let t=1;t<a-1;t++){let i=g[e*a+t];if(!(i<n))for(let[n,o]of[[1,0],[-1,0],[0,1],[0,-1]])g[(e+o)*a+t+n]<i-r&&d.push({i:t,j:e,x:c+t*u,y:i,z:l+e*u,dx:n,dz:o})}return d.snap=t=>{p.set(t.x+t.dx*u*3,t.y-.07,t.z+t.dz*u*3).applyMatrix4(e.matrixWorld),m.set(-t.dx,0,-t.dz).transformDirection(e.matrixWorld),f.set(p,m),f.far=u*5;let n=f.intersectObject(e,!0).find(e=>e.object.name!==`snow-cap`);return n?n.point.applyMatrix4(h):null},d}var Nt=e=>`(smoothstep(60.0, 260.0, ${e}) * mix(1.0, 0.3, smoothstep(0.1, 0.28, uSunD.y)))`,Pt={uFrostT:{value:null},uCov:{value:new b(1,1,0,0)}},Ft=`varying vec3 vSnW; varying vec3 vSnL; varying vec3 vSnN;
`,It=`
  varying vec3 vSnW; varying vec3 vSnL; varying vec3 vSnN;
  uniform vec4 uCov; uniform float uNight; float wcRock = 0.0; uniform sampler2D uWcNoise, uFrostT; uniform vec2 uWnd; uniform vec3 uSunD;
  float wcN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return textureLod(uWcNoise, (i + f + 0.5) / 256.0, 0.0).r; }
`,Lt=(e,t,n,r)=>`
  {
    vec3 wcNrm = inverseTransformDirection(normal, viewMatrix);
    vec3 wcA = abs(vSnN); vec2 wcUV = wcA.y > max(wcA.x, wcA.z) ? vSnL.xz : wcA.x > wcA.z ? vSnL.zy : vSnL.xy;
    float wcD = length(vSnW - cameraPosition);
    ${e===`car`||e===`pane`||e===`skin`?`vec2 wcP = wcUV;`:`vec2 wcP = vSnW.xz + vSnW.y * vec2(0.37, 0.61);`}
    float wcA1 = wcN(wcP * 1.9 + 7.0), wcB1 = wcN(wcP * 7.3), wcNz = wcA1 * 0.6 + wcB1 * 0.4;
    float wcK, wcF = 0.0;
    ${e===`car`?`
      wcK = smoothstep(0.55, 0.78, wcNrm.y + (wcNz - 0.5) * 0.7 - (1.0 - uCov.y) * 0.9) * step(0.02, uCov.y);
      vec3 fr = texture2D(uFrostT, wcUV / 0.9).rgb, fr2 = texture2D(uFrostT, wcUV / 2.7 + 0.3).rgb;
      float big = wcN(wcUV * 1.35 + 3.1) * 0.65 + wcN(wcUV * 3.7 + 9.4) * 0.35;
      float zone = smoothstep(0.47, 0.68, big + (fr2.b - 0.45) * 0.3 + max(-vSnN.z, 0.0) * 0.10 - max(vSnN.z, 0.0) * 0.17 - vSnN.y * 0.04);
      wcF = clamp((fr.r * 0.9 + fr2.r * 0.35 + 0.18) * zone + smoothstep(0.6, 0.9, fr.g) * 0.16 * smoothstep(0.4, 0.6, big), 0.0, 1.0) * uCov.w * smoothstep(90.0, 14.0, wcD);
      ${r?`
      vec3 wcT = diffuseColor.rgb; float gl = smoothstep(0.10, 0.03, max(wcT.r, max(wcT.g, wcT.b))) * step(uPaneY, vSnL.y);
      if (gl > 0.0) {
        float bl = dot(textureLod(map, vMapUv, 5.0).rgb, vec3(0.333));
        float rim = smoothstep(0.02, 0.22, bl + (wcB1 - 0.5) * 0.08);
        wcF = mix(wcF, rim * (0.45 + 0.6 * fr.r) * mix(1.0, 0.6, max(vSnN.z, 0.0)), gl);
        wcK *= 1.0 - gl;
      }`:``}`:e===`pane`?`
      vec2 pq = vPane.xy * vPane.zw, pd = vPane.zw - abs(pq);
      vec3 fr = texture2D(uFrostT, wcUV / 0.55).rgb;
      float rim = pd.x * pd.y / max(pd.x + pd.y, 0.001) * 1.25;
      float band = smoothstep(0.115, 0.005, rim + (wcN(wcUV * 9.0) - 0.5) * 0.09);
      wcK = 0.0;
      wcF = band * (0.5 + 0.7 * fr.r) + smoothstep(0.17, 0.03, rim) * fr.r * 0.6;
      if (vPane.z > 0.7) {
        vec2 w1 = pq - vec2(0.36, -vPane.w), w2 = pq - vec2(-0.44, -vPane.w);
        float arc = min(length(w1), length(w2)) - 0.49 + (wcB1 - 0.5) * 0.025;
        float out1 = smoothstep(-0.012, 0.02, arc);
        wcF = out1 * (0.42 + 0.5 * fr.r + 0.2 * wcB1) + (1.0 - out1) * (smoothstep(0.045, 0.0, abs(arc + 0.03)) * 0.25 + smoothstep(0.05, 0.0, pd.y) * 0.5 * step(pq.y, 0.0));
      }
      wcF = clamp(wcF, 0.0, 0.95) * uCov.w;`:e===`skin`?`
      wcK = smoothstep(0.72, 0.95, wcNrm.y + (wcNz - 0.5) * 0.5) * 0.75 * uCov.y;
      wcF = smoothstep(0.62, 0.9, wcB1) * 0.12 * uCov.w;`:n===`imp`?`
      vec3 wcI = diffuseColor.rgb / max(vColor.rgb, vec3(0.05));
      diffuseColor.rgb = mix(diffuseColor.rgb, wcI, smoothstep(0.12, 0.4, wcI.r));
      totalEmissiveRadiance *= vec3(0.16, 0.24, 0.27);
      wcK = 0.0;`:n?`
      vec3 wcBark = diffuseColor.rgb;
      diffuseColor.rgb = winterNeedle(diffuseColor.rgb);
      totalEmissiveRadiance *= vec3(0.16, 0.24, 0.27);
      vec3 wcG = cross(dFdx(vSnW), dFdy(vSnW));
      wcG = normalize(dot(wcG, cameraPosition - vSnW) < 0.0 ? -wcG : wcG);
      float wcT = mix(wcNz, wcN(vec2((vSnW.x + vSnW.z) * 1.7, vSnW.y * 5.5)), 0.6);
      #if defined(USE_MAP)
        wcK = snowOnPaw(vSnW.y, wcG.y, vMapUv, wcNrm.y, wcT);
      #elif defined(USE_ALPHAMAP)
        wcK = snowOnPaw(vSnW.y, wcG.y, vAlphaMapUv, wcNrm.y, wcT);
      #else
        wcK = smoothstep(0.3, 0.55, wcG.y + (wcNz - 0.5) * 0.7);
      #endif
      #ifdef FLORA_LEAF
        if (vFloraSolid > 0.5) {
          diffuseColor.rgb = wcBark * vec3(0.62, 0.64, 0.68);
          wcK = max(smoothstep(0.3, 0.6, wcNrm.y + (wcNz - 0.5) * 0.4), smoothstep(0.55, 0.8, dot(wcNrm.xz, -uWnd) * 0.6 + (wcA1 - 0.5) * 0.9 + 0.2) * 0.8);
        }
      #endif
      wcF = 0.03 + 0.09 * wcB1;`:`
      float wind = max(0.0, dot(wcNrm.xz, -uWnd));
      wcK = smoothstep(0.36, 0.58, wcNrm.y + (wcNz - 0.5) * 0.6 + uCov.z * 0.08);
      wcK = max(wcK, smoothstep(0.62, 0.84, wcA1 * 0.55 + wcB1 * 0.2 + wind * 0.3) * wind * 0.8);
      wcF = smoothstep(0.5, 0.8, wcNz) * 0.2 + 0.05;
      ${e===`house`?`
      float wcH = ${Nt(`wcD`)};
      wcF = max(wcF, 0.72 * wcH);
      normal = normalize(mix(normal, viewMatrix[1].xyz, 0.9 * wcH));`:``}`}
    wcK *= uCov.x;
    vec3 wcS = vec3(0.86, 0.90, 0.96) * (0.95 + 0.08 * wcB1);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.82, 0.88), clamp(wcF, 0.0, 1.0) * uCov.x);
    diffuseColor.rgb = mix(diffuseColor.rgb, wcS, wcK);
    ${t?`metalnessFactor *= 1.0 - max(wcK, wcF * 0.8); roughnessFactor = mix(roughnessFactor, 0.92, max(wcK, wcF * 0.7));`:``}
    ${e===`rock`?`wcRock = 1.0;`:``}
    totalEmissiveRadiance *= 1.0 - wcK * ${n?`0.75`:`0.95`};
  }
`,Rt=e=>e.includes(`#include <normal_fragment_maps>`)&&e.includes(`#include <opaque_fragment>`)&&e.includes(`totalEmissiveRadiance`),zt=e=>e.userData?.winterGround||e.userData?.noGlobe?`none`:e.userData?.snow??(e===be?`rock`:`obj`);function Bt(e,t){let n=zt(e);if(n===`none`||!Rt(t.fragmentShader)||!t.vertexShader.includes(`#include <project_vertex>`)||e.transparent&&e.opacity<.7||t.vertexShader.includes(`vSnW`))return;let r=n===`car`&&e.userData.paneY!==void 0&&!!e.map,i=n===`pane`?`varying vec4 vPane;
`:``;t.vertexShader=Ft+(i&&`attribute vec4 aPane;
`+i)+t.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
    ${i&&`vPane = aPane;`}
    vSnW = transpose(mat3(viewMatrix)) * (mvPosition.xyz - viewMatrix[3].xyz);
    vSnL = position * vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz)); vSnN = normal;`);let a=t.fragmentShader.includes(`impAlbedo`)?`imp`:e.alphaTest>0&&!e.isMeshStandardMaterial;t.fragmentShader=It+(a&&a!==`imp`?ve:``)+i+(r?`uniform float uPaneY;
`:``)+t.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
`+Lt(n,t.fragmentShader.includes(`metalnessFactor`),a,r)).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
    if (uNight > 0.0) reflectedLight.directDiffuse *= mix(1.0, 0.42, wcRock * uNight) / (1.0 + uNight * max(0.0, dot(reflectedLight.directDiffuse, vec3(0.333)) - 0.16) * 2.2);`)}var Vt=e=>e.isMeshLambertMaterial||e.isMeshStandardMaterial||e.isMeshPhongMaterial||e.isShaderMaterial&&e.lights,Ht=e=>{let t=Vt(e)?zt(e):`none`;return t===`none`?``:`|snow-`+t+(e.userData.paneY===void 0?``:`-t`)},Ut=1.15;function Wt(){ie({patch:Bt,tag:Ht,uniforms:{uWcNoise:L(),uFrostT:Pt.uFrostT,uCov:Pt.uCov,uWnd:G.uWnd,uNight:G.uNight,uSunD:G.uSunD,uPaneY:{value:Ut}}})}function Gt(){ie(null)}var Kt=new Set;function qt(e){let n=e.geometry;if(n.attributes.aPane)return;let i=n.attributes.position,a=i.count,o=n.index?.array,s=o?o.length:a,c=e=>o?o[e]:e,l=[],u=new Map,d=new Int32Array(a),f=e=>{for(;l[e]!==e;)e=l[e]=l[l[e]];return e};for(let e=0;e<a;e++){let t=`${i.getX(e).toFixed(3)},${i.getY(e).toFixed(3)},${i.getZ(e).toFixed(3)}`;u.has(t)||(u.set(t,l.length),l.push(l.length)),d[e]=u.get(t)}for(let e=0;e<s;e+=3){let t=f(d[c(e)]);l[f(d[c(e+1)])]=t,l[f(d[c(e+2)])]=f(t)}let p=new Map,m=new D,h=new Float32Array(a*4);for(let e=0;e<a;e++){let t=f(d[e]);(p.get(t)??p.set(t,new r).get(t)).expandByPoint(m.fromBufferAttribute(i,e))}for(let e=0;e<a;e++){let t=p.get(f(d[e])),n=t.getCenter(new D),r=t.getSize(new D).multiplyScalar(.5),a=r.x<r.z*.5&&r.x<.1,o=a?`z`:`x`;m.fromBufferAttribute(i,e),h.set([(m[o]-n[o])/Math.max(r[o],.001),(m.y-n.y)/Math.max(r.y,.001),r[o],a?r.y:Math.hypot(r.y,r.z)],e*4)}n.setAttribute(`aPane`,new t(h,4))}var Jt=2569274;function Yt(e,t){e?.traverse(e=>{for(let n of[].concat(e.material??[])){if(!n?.isMaterial||n.userData.winterGround)continue;let r=t===`car`&&n.isMeshStandardMaterial&&!n.map&&n.color.getHex()===Jt,i=e.isSkinnedMesh||t===`car`&&/^(Character|Backpack|HockeySkate|Left_|Right_)/.test(e.name)?`skin`:r?`pane`:t;r&&qt(e),t===`car`&&e.name===`Hull`&&n.map&&(n.userData.paneY=Ut),n.userData.snow!==i&&(n.userData.snow=i,n.needsUpdate=!0,Kt.add(n))}})}function Xt(e){let t=!1;return e?.traverse(e=>{if(!e.userData.solid)return;t=!0;let n=e.material;n.userData.snow!==`house`&&(n.userData.snow=`house`,n.needsUpdate=!0,Kt.add(n))}),t}function Zt(){for(let e of Kt)delete e.userData.snow,delete e.userData.paneY;Kt.clear()}function Qt(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey();return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.uniforms.uHero=_e.uHero,n.uniforms.uHouseFade=_e.uHouseFade,n.vertexShader=`uniform vec3 uHero; uniform vec2 uHouseFade; varying float vHF;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vHF = clamp((distance((modelMatrix * instanceMatrix)[3].xyz, uHero) - uHouseFade.x) / (uHouseFade.y - uHouseFade.x), 0.0, 1.0);
      if (vHF <= 0.0) transformed = vec3(0.0);`),n.fragmentShader=`varying float vHF;
`+n.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
      if (vHF < 0.999 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) >= vHF) discard;`)},e.customProgramCacheKey=()=>n+`|house-fade`,e}function $t(e){let t=e.onBeforeCompile;return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.uniforms.uSunD=G.uSunD,n.fragmentShader=`uniform vec3 uSunD;
`+n.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        normal = normalize(mix(normal, viewMatrix[1].xyz, 0.3 + 0.7 * ${Nt(`length(vViewPosition)`)}));`).replace(`#include <opaque_fragment>`,`outgoingLight = diffuseColor.rgb * (reflectedLight.directDiffuse * vec3(1.02, 0.985, 0.94) + reflectedLight.indirectDiffuse * vec3(0.80, 0.95, 1.17)) * 1.19;
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`winter-roof`,e}var en=1/3,tn={izba:[6,5.2,3.1,2,.3],guest:[7,8,3.6,4.4,.3],veranda:[7.5,6,3.3,2.3,.3],aframe:[5,6.5,0,5.8,.2]};function nn(e=5){let t=[],n=[],r=e=>Math.max(0,1-Math.abs(e)**5)**.5;for(let n=0;n<=e;n++)for(let i=0;i<=e;i++){let a=i/e*2-1,o=n/e*2-1,s=Math.sign(a)*Math.abs(a)**.7,c=Math.sign(o)*Math.abs(o)**.7,l=i===0||n===0||i===e||n===e;t.push(s*.5,l?0:r(s)*r(c)*(.85+.15*Math.sin(i*2.1+n*3.3))+.12,c*.5)}for(let t=0;t<e;t++)for(let r=0;r<e;r++){let i=t*(e+1)+r;n.push(i,i+e+1,i+1,i+1,i+e+1,i+e+2)}let i=new S;return i.setAttribute(`position`,new s(t,3)),i.setIndex(n),i.computeVertexNormals(),i}function rn(e,t=7){let n=[],r=.25+e()*.5;for(let i=0;i<t;i++){let a=(i+.5+(e()-.5)*.7)/t-.5,o=Math.exp(-(((a+.5-r)/.28)**2)),c=(.1+.34*e()*e())*(1-o)+o*(.45+.55*e()),l=.014+c*.03,u=c>.3?5:3,d=[],f=[],p=e()*6;for(let e=0;e<=u;e++){let t=e/u,n=e===u?0:(1-t)**.8*(1+.14*Math.sin(t*17+p))+(e===0?.55:0);for(let e=0;e<5;e++)d.push(a+Math.cos(e/5*6.283+p)*l*n,.03-t*(c+.03),Math.sin(e/5*6.283+p)*l*n)}for(let e=0;e<u;e++)for(let t=0;t<5;t++){let n=e*5+t,r=e*5+(t+1)%5;f.push(n,r,n+5),e<u-1&&f.push(r,r+5,n+5)}let m=new S;m.setAttribute(`position`,new s(d,3)),m.setIndex(f),m.computeVertexNormals(),n.push(m)}return j(n)}var an=class{constructor(e,{low:t,lakeAt:n,patchSnow:r}){this.ctx=e,this.group=new ne,this.group.name=`winter-props`;let i=F(8123);this.iceMat=wt({snow:0,clear:1.4,icicle:!0}),this.houseIce=Qt(wt({snow:0,clear:1.4,icicle:!0})),this.snowMat=r($t(new T({color:16777215}))),Qt(this.snowMat),this.ice=[rn(i,7),rn(i,8),rn(i,5)],this.pillow=nn(),this.cells=[],this._houses(i,t),this.capMat=r(new T),this.capMat.color.setRGB(1.05,1.1,1.2),this._containers(),this._ferry(i,t),e.scene.add(this.group)}_inst(e,t,n,r,{cast:i=!1,cell:a=220}={}){let o=new Map;for(let e of n){let t=`${Math.floor(e.x/a)},${Math.floor(e.z/a)}`;(o.get(t)??o.set(t,[]).get(t)).push(e)}for(let n of o.values()){let a=new O(e,t,n.length);n.forEach((e,t)=>a.setMatrixAt(t,e.m)),a.castShadow=i,a.receiveShadow=!0,a.computeBoundingSphere(),this.group.add(a),this.cells.push({m:a,far:r,x:a.boundingSphere.center.x,z:a.boundingSphere.center.z,r:a.boundingSphere.radius})}}_containers(){if(!this.ctx.layers?.has(`containers`))return;let e=new D,t=A.smoothstep;he(this.ctx.hm).forEach((n,r)=>{let i=ge(this.ctx.hm,n),a=F(500+r)()*9,o=[],c=[],l=e.set(U.x,0,U.y).applyQuaternion(i.quaternion.clone().invert()),u=l.x,d=l.z;for(let e=0;e<=30;e++)for(let n=0;n<=14;n++){let r=n/14*2-1,i=e/30*2-1,s=.03*Math.sin(i*9+a)+.02*Math.sin(r*7-a),c=r*(R.x+.03+s*Math.abs(r)),l=i*(R.z+.03+s*Math.abs(i)),f=Math.min((1-Math.abs(r))*R.x,(1-Math.abs(i))*R.z),p=Math.sqrt(t(f,-.02,.32)),m=.5+.5*Math.max(-1,Math.min(1,c*u/R.x*.6+l*d/R.z)),h=.07+.3*t(m,.1,.85)+.05*Math.sin(c*2.3+a)*Math.sin(l*1.7+a*2)+.03*Math.sin(l*4.1-c*3+a);o.push(c,f<1e-6?-.05:Math.max(.03,h)*p,l)}for(let e=0;e<30;e++)for(let t=0;t<14;t++){let n=e*15+t,r=n+14+1;c.push(n,r,n+1,n+1,r,r+1)}let f=new S;f.setAttribute(`position`,new s(o,3)),f.setIndex(c),f.computeVertexNormals();let p=new h(f,this.capMat);p.position.set(0,2*R.y,0).applyQuaternion(i.quaternion).add(i.position),p.quaternion.copy(i.quaternion),p.castShadow=p.receiveShadow=!0,this.group.add(p),this.cells.push({m:p,far:400,x:p.position.x,z:p.position.z,r:4})})}_houses(e,t){let n=[],r=[[],[],[]],i=new x,a=new x,o=new w,s=new f,c=new D(0,1,0);for(let t of this.ctx.settlements?.()?.group.userData.houses??[]){if(t.id===void 0)continue;i.compose(new D(t.x,t.y,t.z),s.setFromAxisAngle(c,t.rot),new D(en,en,en));let l=(e,n,r,o)=>{a.compose(n,s.setFromEuler(r),o),e.push({m:new x().multiplyMatrices(i,a),x:t.x,z:t.z})};if(t.id===`banya`){l(n,new D(0,2.83,0),new w(.2,0,0),new D(4.3,.42,3.8));for(let t of[-1.5,-.2,1.3])e()<.7&&l(r[Math.floor(e()*3)],new D(t,2.4,1.95),new w(0,0,0),new D(1.3,.6+e()*.8,1.3));continue}let[u,d,f,p,m]=tn[t.id],h=u/2+m,g=p*(h/(u/2)),_=Math.atan2(p,u/2),v=Math.hypot(h,g),y=t.id===`aframe`?.12:.34+e()*.16;for(let i of[1,-1]){let a=t.id===`aframe`?.45:.98,s=h/2,c=f+p-g/2,u=Math.sin(_),b=Math.cos(_),x=v*(1-a)/2;if(l(n,new D(i*(s-Math.cos(_)*x+u*.12),c+Math.sin(_)*x+b*.12,0),o.set(0,0,-i*_).clone(),new D(v*a,y,d+m*2+.1)),t.id!==`aframe`)for(let t=-d/2+.5;t<d/2-.4;t+=1.25)e()<.45||l(r[Math.floor(e()*3)],new D(i*(h-.03),f+p-g+.02,t+(e()-.5)*.3),new w(0,Math.PI/2,0),new D(1.3,.6+e()*1.1,1.3))}}this._inst(this.pillow,this.snowMat,n,t?500:1500,{cast:!1}),r.forEach((e,n)=>this._inst(this.ice[n],this.houseIce,e,t?45:90,{cell:70}))}_ferry(e,t){let{ferry:n}=this.ctx;if(!n)return;let r=n.group,i=n.dim,a=At(r,t?.32:.19);if(!a)return;let o=Math.sin(n.state.heading),s=Math.cos(n.state.heading);this.ferryCap=jt(a,this.capMat,{base:.11,drift:.62,open:t?1:2,slope:.9,reach:2.2,wnd:[U.x*s-U.y*o,U.x*o+U.y*s],minY:i.deck-.08});let c=Mt(r,a,{minY:i.deck+.8,drop:.9}),l=[[],[],[]],u=new f,d=new D(0,1,0),p=[],m=new x;for(let t=c.length-1;t>0;t--){let n=Math.floor(e()*(t+1));[c[t],c[n]]=[c[n],c[t]]}for(let t of c){if(l[0].length+l[1].length+l[2].length>90)break;if(p.some(e=>Math.abs(e.y-t.y)<.6&&Math.hypot(e.x-t.x,e.z-t.z)<.95)||(p.push(t),e()<.45))continue;let n=c.snap(t);if(!n)continue;m.compose(new D(n.x+t.dx*.02,t.y-.03,n.z+t.dz*.02),u.setFromAxisAngle(d,t.dx?Math.PI/2:0),new D(1,.5+e()*.75,1));let i=new x().multiplyMatrices(r.matrixWorld,m);l[Math.floor(e()*3)].push({m:i,x:i.elements[12],z:i.elements[14]})}this.ferryCap&&r.add(this.ferryCap.mesh),this.iciN=l.map(e=>e.length),l.forEach((e,t)=>this._inst(this.ice[t],this.iceMat,e,160))}update(e){for(let t of this.cells)t.m.visible=Math.hypot(t.x-e.x,t.z-e.z)-t.r<t.far}dispose(){this.group.removeFromParent(),this.group.traverse(e=>e.isInstancedMesh&&e.dispose()),this.group.traverse(e=>e.material===this.capMat&&e.geometry.dispose()),this.ferryCap?.dispose(),this.capMat?.dispose();for(let e of[...this.ice,this.pillow])e?.dispose();for(let e of[this.iceMat,this.houseIce,this.snowMat])e?.dispose()}},on=`
  varying vec2 vUv; uniform float uT, uK;
  float h1(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  uniform sampler2D uSoftNoise;
  float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return textureLod(uSoftNoise, (i + f + 0.5) / 256.0, 0.0).r; }
  vec2 curtain(vec2 p, float k) {
    float s = p.x * (0.75 + 0.2 * k), t = uT * (0.03 + 0.012 * k);
    float f = sin(s * 1.1 + t * 3.0 + k * 2.1) * 0.42 + sin(s * 2.7 - t * 4.0 + k) * 0.17 + (vn(vec2(s * 1.9 + t * 2.0, k * 7.0)) - 0.5) * 0.75 + (vn(vec2(s * 5.5 - t * 3.0, k * 3.0)) - 0.5) * 0.22;
    return vec2(s + f * 0.4, p.y + 0.62 + k * 0.95 + f * 1.25);
  }
  void main() {
    vec2 a = vUv * 2.0 - 1.0; float r2 = dot(a, a);
    if (r2 > 1.0) { gl_FragColor = vec4(0.0); return; }
    vec3 d = vec3(2.0 * a.x, 1.0 - r2, 2.0 * a.y) / (1.0 + r2);
    float ey = max(d.y, 0.03);
    vec3 col = vec3(0.0);
    const int N = 44;
    float j = h1(gl_FragCoord.xy * 0.37) ;
    for (int i = 0; i < N; i++) {
      float u = (float(i) + j) / float(N), H = 1.0 + 2.6 * u * u + 0.5 * u;
      vec2 p = d.xz / ey * H * 0.55;
      float len = length(p);
      if (len > 9.0) continue;
      float fall = smoothstep(9.0, 3.0, len);
      for (int k = 0; k < 3; k++) {
        vec2 c = curtain(p, float(k));
        float w = 0.040 + 0.11 * u;
        float line = exp(-c.y * c.y / (w * w));
        if (line < 0.004) continue;
        float amp = 0.18 + 0.95 * smoothstep(0.32, 0.72, vn(vec2(c.x * 0.45 - uT * 0.02, float(k) * 9.0 + uT * 0.013)));
        float ray = 0.35 + 0.65 * vn(vec2(c.x * 17.0 + uT * 0.35 * (k == 1 ? -1.0 : 1.0), float(k) * 5.0)) * (0.6 + 0.8 * vn(vec2(c.x * 46.0, uT * 0.5)));
        float top = mix(0.35, 1.0, vn(vec2(c.x * 3.1, uT * 0.05 + float(k))));
        float prof = smoothstep(0.0, 0.05, u) * exp(-u * 2.7 / top);
        vec3 tint = mix(vec3(0.10, 1.0, 0.42), vec3(0.08, 0.75, 0.62), smoothstep(0.1, 0.4, u));
        tint = mix(tint, vec3(0.62, 0.14, 0.58), smoothstep(0.35, 0.85, u));
        tint = mix(vec3(0.75, 0.25, 0.45), tint, smoothstep(0.0, 0.05, u));
        col += tint * line * ray * prof * amp * fall * (k == 0 ? 1.0 : 0.7);
      }
    }
    col *= 13.0 / float(N) * smoothstep(0.0, 0.14, d.y);
    col *= mix(smoothstep(-0.02, -0.34, d.z / max(length(d.xz), 1e-4)), 1.0, smoothstep(0.22, 0.6, d.y));
    col += vec3(0.004, 0.030, 0.018) * smoothstep(0.6, 0.0, d.y) * smoothstep(0.25, -0.7, d.z) * smoothstep(0.0, 0.08, d.y);
    gl_FragColor = vec4(col * uK, 1.0);
  }`,sn=e=>{let t=e=>(Math.sin(e*127.1+3.7)*43758.5453%1+1)%1,n=Math.floor(e),r=e-n,i=r*r*(3-2*r);return t(n)+(t(n+1)-t(n))*i},cn=class{constructor(e,t,n){this.r=t,this.rt=new g(n?192:384,n?192:384,{type:p,depthBuffer:!1,generateMipmaps:!0,minFilter:a}),this.u={uT:{value:0},uK:{value:1},uSoftNoise:{value:L()}},this.quad=new h(new C(2,2).rotateX(-Math.PI/2),new k({uniforms:this.u,depthTest:!1,depthWrite:!1,side:2,fog:!1,fragmentShader:on,vertexShader:`varying vec2 vUv; void main() { vUv = position.xz * 0.5 + 0.5; gl_Position = vec4(position.xz, 0.0, 1.0); }`})),this.quad.frustumCulled=!1,this.cam=new i,this.du={uMap:{value:this.rt.texture},uK:{value:0}},this.dome=new h(new ee(8200,48,16,0,Math.PI*2,0,Math.PI/2),new k({uniforms:this.du,side:1,transparent:!0,depthWrite:!1,fog:!1,blending:2,vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vD; uniform sampler2D uMap; uniform float uK;
        void main() { vec3 d = normalize(vD); gl_FragColor = vec4(texture2D(uMap, d.xz / (1.0 + d.y) * 0.5 + 0.5).rgb * uK, 1.0); }`})),this.dome.renderOrder=-7.5,this.dome.frustumCulled=!1,this.dome.name=`winter-aurora`,this.dome.visible=!1,e.add(this.dome),this.k=0,this.frame=0,G.uAur.value=this.rt.texture,this.override=null}update(e,t,n,r,i,a){let o=sn(t/85+11),s=Math.max(0,(o-.28)/.72)**1.3,c=(this.override??(.28+.95*s)*(1-.3*i))*A.smoothstep(n,.55,1)*(1-r)**2;this.k+=(c-this.k)*Math.min(1,e*.6),this.override!==null&&(this.k=c);let l=this.k>.01;if(this.dome.visible=l,G.uAurK.value=l?this.k:0,!l)return 0;this.dome.position.copy(a.position),this.du.uK.value=this.k;{let e=this.rt.width,n=this.frame++<4?-1:this.frame&3;this.rt.scissorTest=n>=0,n>=0&&this.rt.scissor.set(0,n*e/4,e,e/4),this.u.uT.value=t;let r=this.r,i=r.getRenderTarget(),a=r.shadowMap.autoUpdate,o=r.autoClear;r.shadowMap.autoUpdate=r.autoClear=!1,r.setRenderTarget(this.rt),r.render(this.quad,this.cam),r.setRenderTarget(i),r.shadowMap.autoUpdate=a,r.autoClear=o}return this.k}dispose(){this.dome.removeFromParent(),this.dome.geometry.dispose(),this.dome.material.dispose(),this.quad.geometry.dispose(),this.quad.material.dispose(),this.rt.dispose(),G.uAur.value=null,G.uAurK.value=0}},ln=new D(46,26,46),un=new D(7,5,7),dn=90,fn=new D,pn=new u,mn=`
  attribute vec4 iS;
  uniform vec3 uCam, uBox, uOff, uVel; uniform vec2 uNear; uniform float uAmt, uT, uStretch, uSize;
  uniform vec3 uSpotP, uSpotD; uniform float uSpotK;
  varying vec2 vQ; varying float vA; varying float vL;
  void main() {
    vec3 p = iS.xyz * uBox + uOff * (0.8 + 0.4 * iS.w);
    float fl = 1.0 - uStretch;
    p.xz += vec2(sin(uT * (0.9 + iS.w) + iS.x * 40.0), cos(uT * (1.1 - iS.w * 0.4) + iS.z * 40.0)) * 0.35 * fl;
    p = mod(p - uCam + uBox * 0.5, uBox) - uBox * 0.5 + uCam;
    vec3 v = p - uCam; float d = length(v);
    float on = step(iS.w, uAmt);
    float size = mix(0.014, 0.034, fract(iS.w * 57.3)) * mix(1.0, 0.85, uStretch) * uSize;
    vec3 dir = normalize(uVel), ax = normalize(cross(v, dir) + 1e-5), sm = normalize(cross(ax, v));
    float len = size * (1.0 + uStretch * 9.0);
    float k = max(1.0, d * 0.0016 / size);
    p += (ax * position.x * size * k + mix(sm, dir, uStretch) * position.y * len * max(1.0, k * 0.6)) * on;
    vQ = position.xy;
    vA = on * smoothstep(0.5, 0.36, abs(v.x) / uBox.x) * smoothstep(0.5, 0.36, abs(v.z) / uBox.z) * smoothstep(uNear.x, uNear.y, d) / (k * k) * 1.0;
    vA = max(vA, on * 0.0);
    vec3 s = p - uSpotP; float sd = length(s);
    vL = uSpotK * smoothstep(0.82, 0.97, dot(s / max(sd, 0.01), uSpotD)) / (1.0 + sd * sd * 0.012);
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  }`,hn=`
  uniform vec3 uCol; uniform float uFogK;
  varying vec2 vQ; varying float vA; varying float vL;
  void main() {
    float a = smoothstep(1.0, 0.25, length(vQ)) * vA;
    if (a < 0.02) discard;
    gl_FragColor = vec4(uCol + vec3(1.0, 0.95, 0.85) * vL, min(a, 1.0) * 0.92);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,gn=`
  attribute float iG;
  attribute vec4 iP, iR, iC;
  varying vec2 vQ; varying vec4 vC; varying vec2 vR; varying float vD; varying float vG;
  void main() {
    vec3 c = iP.xyz, v = c - cameraPosition;
    vec3 r = normalize(vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0])), u = normalize(vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]));
    float s = sin(iR.y), k = cos(iR.y); vec2 q = vec2(position.x * iR.x, position.y);
    q = vec2(q.x * k - q.y * s, q.x * s + q.y * k);
    vec3 p = c + (r * q.x + u * q.y) * iP.w;
    vG = (p.y - iG) / (0.12 + iP.w * 0.45);
    vQ = position.xy; vC = iC; vR = iR.zw; vD = length(v);
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  }`,_n=`
  uniform sampler2D uN; uniform vec3 uLight; uniform float uFogD; uniform vec3 uFogC;
  varying vec2 vQ; varying vec4 vC; varying vec2 vR; varying float vD; varying float vG;
  float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return textureLod(uN, (i + f + 0.5) / 256.0, 0.0).r; }
  void main() {
    float r = length(vQ); if (r > 1.0) discard;
    vec2 q = vQ * 2.1 + vR.y * 37.0;
    float f = n(q + vR.x * 1.5) * 0.55 + n(q * 2.3 - vR.x * 2.0) * 0.3 + n(q * 5.1) * 0.15;
    float a = smoothstep(1.0, 0.1, r + (0.5 - f) * 1.1) * vC.a * smoothstep(0.0, 0.18, vR.x) * smoothstep(1.0, 0.45, vR.x) * smoothstep(0.6, 2.6, vD) * smoothstep(0.0, 1.0, vG);
    if (a < 0.004) discard;
    float fog = 1.0 - exp(-uFogD * uFogD * vD * vD);
    gl_FragColor = vec4(mix(vC.rgb * uLight * (0.85 + 0.3 * f), uFogC, fog), a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,vn=()=>{let e=new m;return e.setAttribute(`position`,new s([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e},yn=class{constructor(e,t,r){let i=r?4500:17e3,a=F(777),o=new Float32Array(i*4);for(let e=0;e<i*4;e++)o[e]=a();let s=vn();s.setAttribute(`iS`,new y(o,4)),s.instanceCount=i,this.N=i,this.u={uCam:{value:new D},uBox:{value:ln},uOff:{value:new D},uVel:{value:new D(0,-1,0)},uAmt:{value:0},uT:{value:0},uStretch:{value:0},uCol:{value:new u},uFogK:{value:0},uSpotP:{value:new D},uSpotD:{value:new D(0,0,1)},uSpotK:{value:0},uNear:{value:new E(1,2.8)},uSize:{value:1}},this.flakes=new h(s,new k({uniforms:this.u,vertexShader:mn,fragmentShader:hn,transparent:!0,depthWrite:!1,fog:!1})),this.flakes.name=`rain-snow`,this.flakes.renderOrder=14,this.flakes.frustumCulled=!1,e.add(this.flakes);let c=r?24:dn,l=new Float32Array(c*4),d=vn();for(let e=0;e<c*4;e++)l[e]=a();d.setAttribute(`iS`,new y(l,4)),d.instanceCount=c,this.nu={...this.u,uBox:{value:un},uOff:{value:new D},uAmt:{value:1},uStretch:{value:0},uNear:{value:new E(.45,1.1)},uSize:{value:.26}},this.near=new h(d,new k({uniforms:this.nu,vertexShader:mn,fragmentShader:hn,transparent:!0,depthWrite:!1,fog:!1})),this.near.name=`rain-near`,this.near.renderOrder=15,this.near.frustumCulled=!1,this.cam=null,e.add(this.near),this.M=r?140:320;let f=vn();this.iP=new y(new Float32Array(this.M*4),4).setUsage(n),this.iR=new y(new Float32Array(this.M*4),4).setUsage(n),this.iC=new y(new Float32Array(this.M*4),4).setUsage(n),f.setAttribute(`iP`,this.iP),f.setAttribute(`iR`,this.iR),f.setAttribute(`iC`,this.iC),this.iG=new y(new Float32Array(this.M),1).setUsage(n),f.setAttribute(`iG`,this.iG),this.vu={uN:t,uLight:{value:new u(1,1,1)},uFogD:{value:0},uFogC:{value:new u}},this.veils=new h(f,new k({uniforms:this.vu,vertexShader:gn,fragmentShader:_n,transparent:!0,depthWrite:!1,fog:!1})),this.veils.name=`rain-veils`,this.veils.renderOrder=13,this.veils.frustumCulled=!1,e.add(this.veils),this.P=[],this.acc={}}puff(e){if(this.P.length>=this.M){let t=e.must?this.P.findIndex(e=>!e.must):-1;if(t<0)return;this.P.splice(t,1)}this.P.push({t:0,seed:Math.random(),stretch:1,rot:0,grow:0,drag:0,up:0,c:null,...e})}stream(e,t,n,r){let i=(this.acc[e]??Math.random())+t*n;for(let e=0;i>=1&&e<6;e++,i--)r();this.acc[e]=Math.min(i,1)}update(e,t,n,r,i,a,o,s,c=0){let l=this.u,u=Math.hypot(r.x,r.z),d=A.smoothstep(u,5,17);this.flakes.visible=i>.004,this.flakes.geometry.instanceCount=Math.ceil(this.N),l.uVel.value.set(r.x*.85,-1.1-d*1.4,r.z*.85),l.uOff.value.addScaledVector(l.uVel.value,e);for(let e of[`x`,`y`,`z`])l.uOff.value[e]%=ln[e]*5;l.uCam.value.copy(n.position);let f=this.nu.uOff.value.addScaledVector(l.uVel.value,e*.55);this.cam&&this.cam.distanceTo(n.position)<5&&f.addScaledVector(fn.subVectors(n.position,this.cam),.75),(this.cam??=new D).copy(n.position);for(let e of[`x`,`y`,`z`])f[e]%=un[e]*5;this.nu.uStretch.value=d*.4,l.uAmt.value=i,l.uT.value=t%1e3,l.uStretch.value=d,l.uCol.value.copy(a),s&&(l.uSpotP.value.copy(s.position),l.uSpotD.value.copy(s.target.position).sub(s.position).normalize(),l.uSpotK.value=s.intensity/45),this.vu.uLight.value.copy(a).lerp(pn.setScalar((a.r+a.g+a.b)/3),.75*c).multiplyScalar(1+1.1*c),this.vu.uFogD.value=o.density,this.vu.uFogC.value.copy(o.color);let p=this.P,m=0;for(let t=0;t<p.length;t++){let n=p[t];if(n.t+=e,n.t>=n.life)continue;let i=Math.exp(-n.drag*e);n.vx=r.x*(n.w??1)+(n.vx-r.x*(n.w??1))*i,n.vz=r.z*(n.w??1)+(n.vz-r.z*(n.w??1))*i,n.vy*=i,n.x+=n.vx*e,n.y+=(n.vy+n.up)*e,n.z+=n.vz*e,n.size+=n.grow*e,p[m++]=n}p.length=m;let h=n.position;for(let e of p)e.d=(e.x-h.x)**2+(e.y-h.y)**2+(e.z-h.z)**2;p.sort((e,t)=>t.d-e.d);for(let e=0;e<m;e++){let t=p[e];this.iP.setXYZW(e,t.x,t.y,t.z,t.size),this.iR.setXYZW(e,t.stretch,t.rot,t.t/t.life,t.seed),this.iC.setXYZW(e,t.c?.[0]??1,t.c?.[1]??1,t.c?.[2]??1,t.a),this.iG.setX(e,t.g??-1e3)}this.veils.geometry.instanceCount=m,this.veils.visible=m>0,m&&(this.iP.needsUpdate=this.iR.needsUpdate=this.iC.needsUpdate=this.iG.needsUpdate=!0)}dispose(){for(let e of[this.flakes,this.near,this.veils])e.removeFromParent(),e.geometry.dispose(),e.material.dispose()}},bn=.14*Se.nerpa,xn=17,Sn=34,Cn=330,wn=2.1,Tn=3.2,En=class{constructor(e,t,n){if(this.group=new ne,this.group.name=`winter-nerpas`,this.seals=[],this.onSplash=n,e.add(this.group),!xe(`nerpa`))return;let r=F(501);t.forEach((e,t)=>{let n=2+ +(t%3==0);for(let t=0;t<n;t++){let i=e.w+t/n*6.283+(r()-.5)*1.2,a=vt(e,i)+.95+r()*.35,o=new Ce(`nerpa`);o.root.position.set(e.x+Math.cos(i)*a,H-bn+.05,e.z+Math.sin(i)*a),this.group.add(o.root);let s=Math.atan2(-Math.cos(i),-Math.sin(i)),c={h:e,a:i,R:a,actor:o,inward:s,yaw:s+Math.PI+(r()-.5)*1.6,state:`lie`,t:0,wait:4+r()*6,brave:.8+r()*.5};o.root.rotation.y=c.yaw,o.play(`RockIdle`,{fade:0,from:r()*5}),this.seals.push(c)}})}update(e,t,n){this.near=null;for(let r of this.seals){let i=r.actor.root,a=Math.hypot(t.x-i.position.x,t.z-i.position.z),o=a<Cn;if(i.visible=o&&r.state!==`gone`,!o)continue;r.t+=e,i.visible&&(!this.near||a<this.near.d)&&(this.near={d:a,x:i.position.x,z:i.position.z,s:r});let s=xn*r.brave*(n>6?1.5:1);if(r.state===`lie`)a<s&&(r.state=`turn`,r.t=0);else if(r.state===`turn`){let t=Math.atan2(Math.sin(r.inward-r.yaw),Math.cos(r.inward-r.yaw));r.yaw+=Math.sign(t)*Math.min(Math.abs(t),e*5.5),i.position.y=H-bn+.05+Math.abs(Math.sin(r.t*16))*.05,Math.abs(t)<.05&&(r.state=`dive`,r.t=0,r.actor.play(`Dive`,{loop:!1,fade:.12}),r.splashed=!1)}else if(r.state===`dive`)r.t>.85&&!r.splashed&&(r.splashed=!0,this.onSplash?.(r.h.x+Math.cos(r.a)*(r.R-2),r.h.z+Math.sin(r.a)*(r.R-2))),r.t>wn&&(r.state=`gone`,r.t=0,r.wait=5+Math.random()*7);else if(r.state===`gone`){if(r.t>r.wait){let e=Math.random()*6.28,n=Math.random()*r.h.r*.45;i.position.set(r.h.x+Math.cos(e)*n,H-bn-.02,r.h.z+Math.sin(e)*n),r.yaw=Math.atan2(t.x-i.position.x,t.z-i.position.z),r.actor.play(`Float`,{loop:!1,fade:0}),r.state=`float`,r.t=0,r.loop=!1,r.wait=5+Math.random()*6}}else r.state===`float`?(r.t>1&&!r.loop&&(r.loop=!0,r.actor.play(`FloatLoop`,{fade:.2})),a<7?(r.state=`gone`,r.t=0,r.wait=6):r.t>r.wait&&(a>Sn?(r.state=`climb`,i.position.set(r.h.x+Math.cos(r.a)*r.R,H-bn+.05,r.h.z+Math.sin(r.a)*r.R),r.yaw=r.inward+Math.PI,r.actor.play(`Climb`,{loop:!1,fade:0})):(r.state=`gone`,r.wait=4+Math.random()*8),r.t=0)):r.state===`climb`&&r.t>Tn&&(r.state=`lie`,r.actor.play(`RockIdle`,{fade:.3}));i.rotation.y=r.yaw,i.visible&&r.actor.update(e)}}dispose(){this.group.removeFromParent()}},Dn=3e3,On=75,kn=360,An=1.1,jn=(e,t)=>{let r=new m;r.setAttribute(`position`,new s([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);for(let i of t)r.setAttribute(i,new y(new Float32Array(e*4).fill(i===`iB`||i===`iV`?0:-1e4),4).setUsage(n));return r.instanceCount=e,r},Mn=`
  attribute vec4 iA, iB;
  attribute vec2 iC;
  uniform float uT, uH;
  varying vec2 vQ; varying vec3 vK; varying float vD;
  void main() {
    vec2 d = iA.zw - iA.xy; float L = max(length(d), 1e-4); d /= L;
    float age = uT - iB.w;
    vec3 w = vec3(0.0, ${(H+.007).toFixed(3)}, 0.0);
    w.xz = mix(iA.xy, iA.zw, position.y);
    float dist = distance(w, cameraPosition);
    float px = dist / (projectionMatrix[1][1] * uH * 0.5), w0 = mix(iC.x, iB.x, position.y), hw = max(w0, px * 0.8);
    w.xz += vec2(-d.y, d.x) * position.x * hw + d * (position.y * 2.0 - 1.0) * 0.004;
    vQ = vec2(position.x * hw, iB.z + position.y * L);
    vK = vec3(w0, mix(iC.y, iB.y, position.y) * min(1.0, w0 / hw) * (1.0 - smoothstep(${(On*.45).toFixed(1)}, ${On.toFixed(1)}, age)) * smoothstep(95.0, 45.0, dist), hw);
    vD = dist;
    gl_Position = age > LIFE_S || dist > 96.0 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(w, 1.0);
  }`,Nn=`
  uniform vec3 uLight;
  varying vec2 vQ; varying vec3 vK; varying float vD;
  float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + 1.0), f.x), f.y); }
  void main() {
    float u = vQ.x / vK.z, edge = smoothstep(1.0, 0.45, abs(u));
    float grain = 0.55 + 0.45 * n(vec2(vQ.x * 90.0, vQ.y * 7.0));
    float a = edge * grain;
    float broad = smoothstep(0.012, 0.03, vK.x);
    if (broad > 0.0) {
      float hair = n(vec2(vQ.x * 150.0, vQ.y * 1.3)), fine = smoothstep(26.0, 6.0, vD);
      a = mix(a, smoothstep(1.0, 0.7, abs(u) + (n(vec2(vQ.y * 9.0, u * 2.0)) - 0.5) * 0.5) * mix(0.42, smoothstep(0.45, 0.8, hair) * 0.85 + 0.16 * n(vQ * 30.0), fine), broad);
    }
    gl_FragColor = vec4(uLight * vec3(0.93, 0.98, 1.04), a * vK.y);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,Pn=`
  attribute vec4 iA, iV;
  uniform float uT, uH;
  varying vec2 vQ; varying vec2 vK;
  vec3 at(float t) {
    vec3 p = iA.xyz + iV.xyz * (1.0 - exp(-1.5 * t)) / 1.5 - vec3(0.0, 4.9 * t * t, 0.0);
    p.y = max(p.y, ${(H+.012).toFixed(3)});
    return p;
  }
  void main() {
    float t = uT - iA.w, life = ${An.toFixed(2)} * (0.55 + 0.45 * iV.w);
    if (t < 0.0 || t > life) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    vec4 a = viewMatrix * vec4(at(t), 1.0), b = viewMatrix * vec4(at(max(0.0, t - 0.022)), 1.0);
    float size = mix(0.006, 0.013, fract(iV.w * 57.3));
    size = max(size, -a.z / (projectionMatrix[1][1] * uH * 0.5) * 0.7);
    vec2 d = a.xy - b.xy; float l = length(d); d = l > 1e-4 ? d / l : vec2(0.0, 1.0);
    vec2 s = vec2(-d.y, d.x);
    float y = position.y * 2.0 - 1.0;
    a.xy = mix(b.xy, a.xy, position.y) + s * position.x * size + d * y * size;
    vQ = vec2(position.x, y);
    float k = t / life;
    vK = vec2((1.0 - k * k) * smoothstep(0.35, 1.0, -a.z), pow(0.5 + 0.5 * sin(t * (38.0 + 40.0 * iV.w) + iV.w * 90.0), 5.0));
    gl_Position = projectionMatrix * a;
  }`,Fn=`
  uniform vec3 uLight;
  varying vec2 vQ; varying vec2 vK;
  void main() {
    float a = smoothstep(1.0, 0.2, length(vQ)) * vK.x;
    if (a < 0.02) discard;
    gl_FragColor = vec4(uLight * vec3(0.86, 0.96, 1.1) + vec3(0.75, 0.95, 1.25) * vK.y * 1.7, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,In=class{constructor(e,t){this.u={uT:{value:0},uH:{value:900},uLight:t};let r=(e,t)=>new k({uniforms:this.u,vertexShader:e,fragmentShader:t,transparent:!0,depthWrite:!1,fog:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});this.lines=new h(jn(Dn,[`iA`,`iB`]),r(Mn.replace(`LIFE_S`,On.toFixed(1)),Nn)),this.chips=new h(jn(kn,[`iA`,`iV`]),r(Pn,Fn)),this.iC=new y(new Float32Array(Dn*2),2).setUsage(n),this.lines.geometry.setAttribute(`iC`,this.iC),this.lines.name=`rain-skate-lines`,this.chips.name=`rain-skate-chips`,this.lines.renderOrder=11,this.chips.renderOrder=15;for(let t of[this.lines,this.chips])t.frustumCulled=!1,t.visible=!1,e.add(t);this.nL=this.nC=0,this.lastL=this.lastC=-1e3}_put(e,t,n,r){let i=e.geometry.attributes,[a,o]=i.iB?[i.iA,i.iB]:[i.iA,i.iV];a.setXYZW(t,...n),o.setXYZW(t,...r);for(let e of[a,o])e.addUpdateRange(t*4,4),e.needsUpdate=!0}line(e,t,n,r,i,a,o,s=i,c=a){let l=this.nL++%Dn;this.iC.setXY(l,s,c),this.iC.addUpdateRange(l*2,2),this.iC.needsUpdate=!0,this._put(this.lines,l,[e,t,n,r],[i,a,o,this.u.uT.value]),this.lastL=this.u.uT.value}chip(e,t,n,r,i,a){this._put(this.chips,this.nC++%kn,[e,t,n,this.u.uT.value],[r,i,a,Math.random()]),this.lastC=this.u.uT.value}update(e,t){let n=this.u.uT.value+=e;this.u.uH.value=t.domElement.height,this.lines.visible=n-this.lastL<On,this.chips.visible=n-this.lastC<An}dispose(){for(let e of[this.lines,this.chips])e.removeFromParent(),e.geometry.dispose(),e.material.dispose()}},Ln={uaz:{sink:.36,bog:1,grip:.06},tractor:{sink:.5,bog:.42,grip:.075},loader:{sink:.55,bog:.25,grip:.12,snow:1.9},quad:{sink:.27,bog:.72,grip:.055},bike:{sink:.17,bog:1.5,grip:.06},walker:{sink:.44,bog:1,grip:.16},skates:{sink:.44,bog:1,grip:.16},khivus:{sink:.07,bog:0,grip:1}},q=new D,J=new D,Rn=new f,zn=new D(1,0,0),{clamp:Bn,smoothstep:Y}=A,Vn=.5,Hn=e=>Ln.walker.sink+.8*Bn(e-Vn,0,.5),Un=class{constructor({map:e,trail:t,field:n,hm:r,vehicles:i,snow:a,hud:o,audio:s,marks:c}){Object.assign(this,{map:e,trail:t,field:n,hm:r,vehicles:i,snow:a,hud:o,audio:s,marks:c}),this.wheels=[],this.sinking=null,this.lift=0,this.k={ice:!1,depth:0,grip:1},this.frostT=0}ground(e,t){let n=this.hm.heightAt(e,t)<=H+.02,r=this.map.depthAt(e,t);return{ice:n,depth:r,eff:r*(1-.6*this.trail.packedAt(e,t))}}surfaceKind(e,t){let n=this.ground(e,t);return n.ice&&n.depth<.12?`ice`:`snow`}car(e,t,n){if(t.y-e.def.half.y-e.def.wheel.rest-e.def.wheel.radius>this.hm.heightAt(t.x,t.z)+.9)return this.k={ice:!1,depth:0,grip:.8,max:1,power:1,hold:!0};let r=Ln[e.def.id]??Ln.uaz,i=this.ground(t.x,t.z),a=e.roads?.surfaceAt(t.x,t.z)??0,o=Y(i.eff,.02,.2),s=i.ice?r.grip+.08*o:a?.2:.14+.14*(1-Y(i.eff,.05,.4));!i.ice&&i.depth<.03&&!a&&(s=.6),!i.ice&&r.snow&&(s=Math.min(.6,s*r.snow));let c=Math.min(.95,i.eff*r.bog),l=e.body.linvel(),u=Math.hypot(l.x,l.z);if(c>.06&&u>.05&&e.grounded){let t=Math.min((c-.06)*(3.4+.75*u),u/n),r=e.body.mass()*t*n/u;e.body.applyImpulse({x:-l.x*r,y:0,z:-l.z*r},!0)}return this.k={ice:i.ice,depth:i.depth,eff:i.eff,grip:s,max:1-.55*Y(c,.15,1),power:1,hold:s>.3||u<.22,road:a}}foot(e){let t=this.ground(e.x,e.z);if(e.y-.9-this.hm.heightAt(e.x,e.z)>.6)return this.k={ice:!1,depth:0,grip:1},{k:10,speed:1,hold:!0};let n=t.ice?1-Y(t.depth,.02,.12):0;return this.k={ice:t.ice,depth:t.depth,eff:t.eff,grip:1-.8*n},{k:10-8.4*n,speed:1-.6*Y(t.eff,.12,.8),hold:n<.5}}skate(e,t=!1){let n=e.body.translation();return this.iceAt(n.x,n.z,n.y-.9,t,t?Math.hypot(e.body.linvel().x,e.body.linvel().z):0)}iceAt(e,t,n,r=!1,i=0){let a=this.ground(e,t);return!a.ice||!r&&n>.8||a.eff>(r?i>2.2?9:.26:.16)?null:(this.k={ice:!0,depth:a.depth,eff:a.eff,grip:.2},{drag:5*Math.max(0,a.eff-.02)})}afterSync(e,t){let n=e.position,r=Ln[e.def.id],i=0;if(r&&e.medium===`land`){let t=e.def.halfHeight?e.def.halfHeight+e.def.radius:e.def.half.y+(e.def.wheel?e.def.wheel.rest+e.def.wheel.radius:0);n.y-t-this.hm.heightAt(n.x,n.z)<.7&&(i=Math.max(0,this.map.depthAt(n.x,n.z)-(e.def.kind===`walker`?Hn(this.map.depthAt(n.x,n.z)):r.sink)))}e!==this._lv&&(this._lv=e,this.lift=i,this.wheels=[],this.feet=null),this.lift+=(i-this.lift)*(1-Math.exp(-t*7)),e.object.position.y+=this.lift;let a=this.sinking;if(!a)return;let o=Math.min(1,a.t/a.dur),s=o*o*(3-2*o);e.object.position.set(a.x+(a.gx-a.x)*Math.min(1,a.t*1.4),n.y+this.lift-s*a.deep,a.z+(a.gz-a.z)*Math.min(1,a.t*1.4)),Rn.setFromAxisAngle(zn,Math.min(1,a.t*.9)*(a.walker?.1:.55)+Math.sin(a.t*3)*.05*(1-o)),e.object.quaternion.multiply(Rn)}update(e,t,n,r,i){if(this.frostT=Math.max(0,this.frostT-e),this.sinking)return this._sink(e,n);let a=n.position,o=Ln[n.def.id];if(this.surface=null,!o||n.medium!==`land`)return;let s=n.def.kind;s===`car`?this._tracks(e,n,o):n.skate?.on?this._skates(e,n):s===`walker`?this._steps(e,n,o):s===`hover`&&this._skirt(e,n);let c=this.ground(a.x,a.z);if(this.surface={...c,contact:n.grounded!==!1},c.ice&&s!==`hover`&&n.grounded!==!1){let e=this.field.gapAt(a.x,a.z);if(e)this._fall(n,e);else if(n.speed>3&&!this._crackT)for(let e of this.field._near){let t=(e.a.x+e.b.x)/2,n=(e.a.z+e.b.z)/2;if(Math.hypot(t-a.x,n-a.z)<4){this.audio?.winterSound?.(`crack`,{x:t,z:n}),this._crackT=3.5;break}}}this._crackT=Math.max(0,(this._crackT??0)-e)}_tracks(e,t,n){let r=t.controller,i=t.def.visualWheels===2,a=t.def.wheel,o=(a.width??.2)*.5+.015,s=t.speed;for(let e=0;e<4;e++){if(i&&(e===1||e===3))continue;let c=this.wheels[e]??={};if(!r.wheelIsInContact(e)||t.base){c.on=!1;continue}t.wheels[e].holder.getWorldPosition(q),i&&q.copy(t.position).add(J.set(0,0,e<2?a.zFront:a.zRear).applyQuaternion(t.quaternion));let l=q.x,u=q.z;c.on||Object.assign(c,{on:!0,x:l,z:u,s:0});let d=l-c.x,f=u-c.z,p=Math.hypot(d,f);if(p<.07)continue;if(p>4){Object.assign(c,{x:l,z:u});continue}let m=this.hm.heightAt(l,u),h=t.position.y-m>3?0:this.map.depthAt(l,u),g=Math.atan2(d,f),_=Math.min(h>.08?h*.9:h,n.sink);if(_>.004&&this.trail.stamp(1,(l+c.x)/2,(u+c.z)/2,g,o*(a.rRear&&e>1?1.4:1),p/2+.02,_,c.s+p/2),c.s+=p,c.x=l,c.z=u,e>1&&h>(m<=.22?.12:.04)&&s>2){let n=t.forward,r=Math.min(1,s/15)*Y(h,.02,.2);this.snow.stream(`w`+e,p*3.2*(.35+r),1,()=>this.snow.puff({g:m,x:l+(Math.random()-.5)*.3,y:m+h*.6+.1,z:u+(Math.random()-.5)*.3,vx:-n.x*(1+s*.12)+(Math.random()-.5)*2.2,vy:.9+Math.random()*1.8+r*1.6,vz:-n.z*(1+s*.12)+(Math.random()-.5)*2.2,size:.12+Math.random()*.2,grow:.8+r*1.3,life:.5+Math.random()*.6+r*.5,a:.18+.4*r,drag:2.4,up:-.7,w:.7}))}}}_steps(e,t,n){if(this.feet||(this.feet=[],t.object.traverse(e=>e.isBone&&/(Left|Right)Foot$|foot_[LR]_/.test(e.name)&&this.feet.push({b:e,side:/Left|_L_/.test(e.name)?1:-1,y:9,low:!1})),this.dist=0),t.grounded===!1||t.base)return;let r=t.position,i=this.hm.heightAt(r.x,r.z);if(r.y-.9-i>.6)return;let a=(e,r,a)=>{let o=this.map.depthAt(e,r),s=o>.15,c=o>Vn?Hn(o):Math.min(o*(s?.8:.95),n.sink);if(!(c<.004)&&(this.trail.stamp(0,e,r,t.heading+a*.12,s?.085:.066,s?.19:.16,c),o>.12))for(let n=0;n<2;n++)this.snow.puff({x:e,y:i+o,z:r,vx:(Math.random()-.5)*.8+t.forward.x*.6,vy:.5+Math.random()*.5,vz:(Math.random()-.5)*.8+t.forward.z*.6,size:.05+Math.random()*.07,grow:.35,life:.45,a:.3,drag:2.5,up:-.8,w:.5})};if(this._furrow(t,i),this.feet.length===2&&!t.lod)for(let e of this.feet){e.b.getWorldPosition(q);let n=q.y-t.object.position.y,r=n<e.y-.002,i=this.feet[+(e===this.feet[0])];if(e.down&&!r&&n<(i.y??9)+.03&&t.speed>.25&&Math.hypot(q.x-(e.px??1e9),q.z-(e.pz??1e9))>.3){let n=t.forward;a(q.x+n.x*.06,q.z+n.z*.06,e.side),e.px=q.x,e.pz=q.z}e.down=r,e.y=n}else{this.dist+=t.speed*e;let n=t.speed>4?1.35:.72;if(this.dist>n){this.dist=0,this.sd=-(this.sd??1);let e=t.forward;a(r.x+e.z*.11*this.sd,r.z-e.x*.11*this.sd,this.sd)}}}_skates(e,t){let n=t.skate,r=t.speed,i=t.object.position.y-t.position.y;if(t.lod||t.grounded===!1||t.object.visible===!1){for(let e of this.wheels)e.on=!1;return}let a=n.stop?Y(r,1,6):Y(n.slip,1.5,3.4);t.visual.userData.blades.forEach((o,s)=>{let c=this.wheels[s]??={};o.skate.localToWorld(q.copy(o.heel)),o.skate.localToWorld(J.copy(o.toe));let l=Math.min(q.y,J.y)-i-H,u=(q.x+J.x)/2,d=(q.z+J.z)/2,f=J.x-q.x,p=J.z-q.z,m=Math.hypot(f,p)||1;if(f/=m,p/=m,l>.028||r<.3){c.on&&c.k>.05&&this.marks?.line(c.x,c.z,c.x+(c.dx??0)*.12,c.z+(c.dz??0)*.12,c.hw*.4,0,c.s,c.hw,c.k),c.on=!1;return}if(!c.on)return void Object.assign(c,{on:!0,x:u,z:d,s:Math.random()*50,bx:f,bz:p,hw:.003,k:0});let h=u-c.x,g=d-c.z,_=Math.hypot(h,g);if(_>3)return void Object.assign(c,{x:u,z:d});if(_>1e-4){let e=Math.abs((h*p-g*f)/_),t=1-Math.abs(f*c.bx+p*c.bz);if(_>(e>.3?.09:.32)||t>.002&&_>.08){let t=Y(e,.16,.6),i=this.map.depthAt(u,d),o=Math.max(.0055,t*e*m*.5),s=c.hw+(o-c.hw)*Math.min(1,_*5);i>.015&&this.trail.stamp(1,(u+c.x)/2,(d+c.z)/2,Math.atan2(h,g),Math.max(.035,s),_/2+.02,Math.min(i,.12),c.s);let l=(t>0?.55+.35*a:n.push?.62:.42)*Y(r,.3,1.2);this.marks?.line(c.x,c.z,u,d,s,l,c.s,c.hw,c.k),Object.assign(c,{x:u,z:d,s:c.s+_,bx:f,bz:p,hw:s,k:l,dx:h/_,dz:g/_})}}if(a<.02||!this.marks)return;let v=t.body.linvel(),y=v.x*p-v.z*f,b=Math.sign(y)||1,x=p*b,S=-f*b,C=Math.max(Math.abs(y),n.slip)*.55,w=()=>{let e=(Math.random()-.5)*m;return[u+f*e,d+p*e]};this.snow.stream(`chip`+s,(n.stop?62:38)*a,e,()=>{let[e,t]=w(),n=.35+Math.random()*.9,r=(Math.random()-.5)*1.6;this.marks.chip(e,H+.02,t,x*C*n+f*r+v.x*.25,.9+Math.random()*1.9+a*.7,S*C*n+p*r+v.z*.25)}),this.snow.stream(`icedust`+s,(n.stop?26:13)*a,e,()=>{let[e,t]=w(),n=.4+Math.random()*.6;this.snow.puff({g:H,x:e,y:H+.06,z:t,vx:x*C*n+v.x*.2,vy:.5+Math.random()*.9,vz:S*C*n+v.z*.2,size:.05+Math.random()*.07,grow:.5+.5*a,life:.35+Math.random()*.35,a:.16+.2*a,drag:2.6,up:-.7,w:.4})})})}_furrow(e,t){let n=e.position,r=e.forward,i=n.x+r.x*.12,a=n.z+r.z*.12,o=this.wheels[0]??={x:i,z:a,s:0},s=i-o.x,c=a-o.z,l=Math.hypot(s,c);if(l<.09)return;let u=this.map.depthAt((i+o.x)/2,(a+o.z)/2),d=Y(u,.46,.64);l<1.5&&d>0&&(this.trail.stamp(3,(i+o.x)/2,(a+o.z)/2,Math.atan2(s,c),.27*(.7+.3*d),l/2+.05,d*(Hn(u)-.2),o.s+l/2),Math.random()<.5*d&&this.snow.puff({x:i+r.x*.25+(Math.random()-.5)*.5,y:t+u,z:a+r.z*.25+(Math.random()-.5)*.5,vx:r.x*1.1+(Math.random()-.5),vy:.6+Math.random()*.6,vz:r.z*1.1+(Math.random()-.5),size:.07+Math.random()*.1,grow:.4,life:.5,a:.3,drag:2.5,up:-.8,w:.5})),o.s+=l,o.x=i,o.z=a}_skirt(e,t){let n=t.position,r=this.wheels[0]??={x:n.x,z:n.z},i=n.x-r.x,a=n.z-r.z,o=Math.hypot(i,a),s=t.cushion??0,c=this.hm.heightAt(n.x,n.z),l=this.map.depthAt(n.x,n.z),u=t.heading,d=Math.abs(Math.atan2(Math.sin(u-(r.h??u)),Math.cos(u-(r.h??u))));if(o>.3||d>.05||r.h===void 0){if(o<6&&s>.15){let e=Math.min(8,Math.ceil(o/.4))||1,n=o>.05?Math.atan2(i,a)-u:0;for(let o=1;o<=e;o++){let s=r.x+i*o/e,c=r.z+a*o/e,l=this.map.depthAt(s,c);l>.02&&this.trail.stamp(2,s,c,u,t.def.half.x-.1,t.def.half.z-.15,Math.min(l,.09),n)}}r.x=n.x,r.z=n.z,r.h=u}if(s<.2||!t.running||!t.grounded)return;let f=Math.min(1,.3+t.speed/15)*s*(.35+.65*Y(l,0,.12));this.snow.stream(`hover`,46*f,e,()=>{let e=Math.random()*6.283,r=Math.random()<t.speed/18?-1:Math.cos(e),i=t.quaternion;q.set(Math.sin(e)*1.8,0,r*4).applyQuaternion(i),J.set(Math.sin(e),0,r*.7).applyQuaternion(i);let a=t.body.linvel(),o=2+Math.random()*3;this.snow.puff({g:c,x:n.x+q.x,y:c+l+.15,z:n.z+q.z,vx:J.x*o+a.x*.25,vy:.5+Math.random()*1.2,vz:J.z*o+a.z*.25,size:.3+Math.random()*.4,grow:1.5+t.speed*.08,life:.7+Math.random()*.8,a:.16+.16*f,drag:1.6,w:.8,up:-.2})})}_fall(e,t){let n=e.position,r=e.def.kind===`walker`,i=e.body.linvel(),a=Math.hypot(i.x,i.z);this.sinking={t:0,dur:r?1.5:3.1,deep:r?2.1:e.def.half.y*2+3.2,walker:r,x:n.x,z:n.z,gx:t.hole?n.x+i.x/Math.max(a,1)*1.6:t.x,gz:t.hole?n.z+i.z/Math.max(a,1)*1.6:t.z,gap:t,from:{x:n.x-i.x*.6,z:n.z-i.z*.6},name:e.def.name,bub:0},e.body.setLinvel({x:0,y:0,z:0},!0),e.body.setAngvel({x:0,y:0,z:0},!0),this.audio?.winterSound?.(`fall`,{x:n.x,z:n.z}),this.audio?.splash?.({x:n.x,y:0,z:n.z},r?.6:1),this._splash(n.x,n.z,r?10:26,r?1.6:3)}_splash(e,t,n,r){for(let i=0;i<n;i++){let n=Math.random()*6.28,i=Math.random()*r,a=1+Math.random()*2.5;this.snow.puff({g:H-.3,x:e+Math.cos(n)*i,y:H,z:t+Math.sin(n)*i,vx:Math.cos(n)*a,vy:2+Math.random()*3.5,vz:Math.sin(n)*a,size:.12+Math.random()*.22,grow:.7,life:.6+Math.random()*.6,a:.55,drag:1.2,up:-2.6,w:.2,c:[.72,.84,.9]})}}_sink(e,t){let n=this.sinking;if(this.exit)return;n.t+=e,(n.bub-=e)<0&&(n.bub=.22,this._splash(n.gx,n.gz,3,n.walker?.8:2));let r=document.getElementById(`winter-dive`);if(r&&(r.style.opacity=String(Y(n.t,n.dur-.7,n.dur))),n.t<n.dur+.15)return;let i=null,a=n.gap,o=Math.atan2(n.from.z-a.z,n.from.x-a.x),s=a.hole?a.hole.r:1.5;for(let e=s+2.2;e<s+14&&!i;e+=1.5)for(let t=0;t<16&&!i;t++){let n=o+(t%2?1:-1)*Math.ceil(t/2)*.39,r=a.x+Math.cos(n)*e,s=a.z+Math.sin(n)*e;this.hm.heightAt(r,s)<=.5&&!this.field.gapAt(r,s)&&(i={x:r,z:s,heading:Math.atan2(r-a.x,s-a.z)})}i??={x:n.from.x,z:n.from.z,heading:t.heading},this.exit={at:i,text:n.walker?`Провалились под лёд — выбрались на кромку. Полыньи лучше обходить`:`${n.name}: ушёл под лёд. Вы успели выбраться · Tab — другой транспорт`}}before(){let e=this.exit;e&&(this.cancel(),this.vehicles.spawn(`walker`,{...e.at,poof:!1}),this.vehicles.cameraRig.snap?.(),this.frostT=14,this.hud.toast(e.text,6e3))}cancel(){this.sinking=this.exit=null;let e=document.getElementById(`winter-dive`);e&&(e.style.opacity=`0`)}},Wn=240,Gn=25,Kn={pine:[7.8,1.8],spruce:[10.5,1.7],fir:[10.5,1.4],birch:[7.8,1.6]},qn={x:.35,z:.35},Jn=new Set([`quad`]),{clamp:Yn}=A,Xn=new D,Zn=new f,Qn=e=>!/^(Character|Backpack|driver)/i.test(e.name),$n=class{constructor({vehicles:e,finds:t,map:n,obs:r,trail:i,fall:a,hm:o,audio:s,mat:c,trunks:l}){Object.assign(this,{vehicles:e,finds:t,map:n,obs:r,trail:i,fall:a,hm:o,audio:s,mat:c,trunks:l}),this.parked=new Map,this.falls=[],this.cur=null,this.load=0,this.t=0,this.scanT=0,this.first=!0}_cap(e,t){let n=z[t].kind===`plane`,r=At(e,n?.16:.075,Qn);if(!r)return null;Zn.copy(e.getWorldQuaternion(Zn)).invert(),Xn.set(U.x,0,U.y).applyQuaternion(Zn);let i=jt(r,this.mat,{base:.13,drift:.12,close:n?0:2,open:1,slope:.9,reach:.5,wnd:[Xn.x,Xn.z],seed:t.length*7});return i&&e.add(i.mesh),i}_ring(e,t){for(let t of e.ring??[])this.obs.remove(t),this.map.drifts.splice(this.map.drifts.indexOf(t),1);if(e.ring=null,t&&e.land){let t=z[e.id].half,n=Math.max(2,Math.ceil(t.z/.45)),r=t.x*.92,i=Math.max(0,t.z-r);e.ring=Array.from({length:n},(a,o)=>({x:e.at.x+Math.sin(e.at.heading)*i*(o/(n-1)*2-1),z:e.at.z+Math.cos(e.at.heading)*i*(o/(n-1)*2-1),r,h:t.y*1.6,k:1.35*e.load,bank:!0}));for(let t of e.ring)this.obs.add(t),this.map.drifts.push(t)}e.ringK=e.load,this.dirty=!0}_scan(){let e=new Set,t=this.vehicles,n=(t,n,r,i,a)=>{t&&n&&z[n]?.half&&(e.add(t),this.parked.has(t)||this.parked.set(t,{id:n,at:r,load:i,land:a,cap:null,ring:null,ringK:0}))};for(let e of t.dropped?.items.values()??[])e.id!==`bike`&&n(e.root,e.id,{x:e.x,z:e.z,heading:e.heading},this.first?1:this.last?.id===e.id?this.last.load:0,e.y-z[e.id].half.y-this.hm.heightAt(e.x,e.z)<1.6);for(let e of this.finds?.items??[])e.root&&!e.water&&e.root.visible&&n(e.root,e.id,{x:e.x,z:e.z,heading:e.heading??0},.85,!0);for(let e of t.parkedPlanes)n(e.mesh,e.id,{x:e.x,z:e.z,heading:e.heading??0},1,!1);for(let[n,r]of this.parked)e.has(n)||(this._ring(r,!1),r.cap?.dispose(),this.parked.delete(n),t.current?.def.id===r.id&&(this.load=Math.max(this.load,r.load),this._burst(r,26*r.load)));this.first=!1}_burst(e,t){let n=z[e.id].half,r=this.hm.heightAt(e.at.x,e.at.z),i=Math.sin(e.at.heading),a=Math.cos(e.at.heading);for(let o=0;o<t;o++){let t=Math.random()*6.28,o=Math.cos(t)*(n.x+.2),s=Math.sin(t)*(n.z+.2);this.fall.puff({g:r,x:e.at.x+o*a+s*i,y:r+.3+Math.random()*n.y,z:e.at.z-o*i+s*a,vx:Math.cos(t)*1.2,vy:.6+Math.random(),vz:Math.sin(t)*1.2,size:.25+Math.random()*.35,grow:.9,life:.8+Math.random()*.6,a:.4,drag:2,up:-1.2,w:.5})}}update(e,t,n,r){this.t+=e;let i=e*(1/Wn+n/90+r/40),a=t.position;if(t!==this.cur&&(this.cur&&(this.last={id:this.cur.def.id,load:this.load}),this.capV?.dispose(),this.capV=null,this.cur=t,this.load=0,this.scanT=0),(this.scanT-=e)<=0){this.scanT=.8,this._scan();for(let[e,t]of this.parked)Math.hypot(t.at.x-a.x,t.at.z-a.z)>260||(t.land&&Math.abs(t.load-t.ringK)>(t.load===1?.001:.09)&&this._ring(t,!0),!t.cap&&t.load>.05&&!t.none&&(t.cap=this._cap(e,t.id),t.none=!t.cap),t.cap?.set(t.load))}for(let e of this.parked.values())e.load=Math.min(1,e.load+i);let o=t.def.kind,s=t.speed;if(o===`car`||o===`hover`||o===`plane`){if(s<.4)this.load=Math.min(1,this.load+i);else if(this.load>0){let n=Math.min(this.load,e*.16*(Math.min(s,22)/10)**1.6);this.load-=n,n>0&&s>3&&!Jn.has(t.def.id)&&this.fall.stream(`roof`,n*90,1,()=>{let e=t.def.half,n=t.forward,r=t.object.position;this.fall.puff({x:r.x-n.x*e.z*Math.random(),y:r.y+e.y+.25,z:r.z-n.z*e.z*Math.random(),vx:n.x*s*.45+Math.random()-.5,vy:.5+Math.random()*.6,vz:n.z*s*.45+Math.random()-.5,size:.2+Math.random()*.25,grow:1.1,life:.9,a:.34,drag:1.6,up:-.8,w:.6})})}Jn.has(t.def.id)||(!this.capV&&this.load>.12&&(this.capV=this._cap(t.object,t.def.id)??{set(){},dispose(){}}),this.capV?.set(this.load))}this._trees(e,t),this._falling(e,t),this.dirty&&(this.dirty=!1,this.trail.rebuildObs({x:V.uObsB.value.x>1e5?a.x:V.uObsB.value.x,z:V.uObsB.value.y>1e5?a.z:V.uObsB.value.y}))}_trees(e,t){this.fast=Math.max(t.speed,(this.fast??0)-e*14);let n=this.trunks?.();if(!n||t.medium===`air`)return;let r=t.position,i=t.def.half??qn,a=Math.sin(t.heading),o=Math.cos(t.heading);if(this.fast>.6)for(let[e,s]of n.live){let c=s.t,l=s.at??=s.col.translation(),u=Math.min(1,2/c.h),d=c.x+(l.x-c.x)*u-r.x,f=c.z+(l.z-c.z)*u-r.z,p=r.y-c.y;if(p>c.h+1||p<-3||Math.abs(d)+Math.abs(f)>12)continue;let m=Math.max(0,Math.abs(d*o-f*a)-i.x),h=Math.max(0,Math.abs(d*a+f*o)-i.z);(n.touch.has(e)||Math.hypot(m,h)<c.r+.3)&&this.shake(c,Yn(this.fast/7,.45,t.def.half?1:.6))}for(let[e,t]of n.swing)t.cool>0&&!n.touch.has(e)&&this.shake(t.t,.22,!0)}shake(e,t,n=!1){let r=n?`brushed`:`hit`;if(this.t-(e[r]??-1e9)<Gn||n&&this.t-(e.hit??-1e9)<Gn)return;e[r]=this.t;let[i,a]=Kn[e.kind]??Kn.pine;this.falls.push({o:e,k:t,t:0,y:e.y,n:0,N:Math.round(n?26:60+70*t),H:i*e.s*(n?.5:1),R:a*e.s}),this.audio?.winterSound?.(`treesnow`,{x:e.x,z:e.z,k:t})}_falling(e,t){for(let n=this.falls.length-1;n>=0;n--){let r=this.falls[n],i=r.o;r.t+=e;let a=Math.min(r.N,Math.ceil(r.N*(1-Math.exp(-r.t*2.4))*1.06));for(;r.n<a;r.n++){let e=Math.random()*6.283,t=Math.sqrt(Math.random())*r.R,n=Math.random()<.6,a=r.H*(.34+.6*Math.random());this.fall.puff({must:!0,g:r.y,x:i.x+Math.cos(e)*t,y:r.y+a,z:i.z+Math.sin(e)*t,vx:Math.cos(e)*.5,vy:n?-2-Math.random()*2:-.8,vz:Math.sin(e)*.5,size:n?.22+Math.random()*.34:.7+Math.random()*.8,grow:n?.25:.9,life:n?.8+Math.random()*.5:1.4+Math.random()*1.1,a:n?1:.5,drag:n?.1:.9,up:n?-7.5:-1.1,w:n?.04:.3})}if(!r.done&&r.t>.55){r.done=!0;let e=t.position;t.def.half&&Math.hypot(e.x-i.x,e.z-i.z)<r.R+t.def.half.z+.6&&(this.load=Math.min(1,this.load+.55*r.k))}r.t>2.4&&this.falls.splice(n,1)}}dispose(){this.capV?.dispose();for(let e of this.parked.values())e.cap?.dispose();this.parked.clear()}},er=-150,X=null,tr=()=>X?.api??null,nr=e=>(e.quality?.()??`high`)!==`high`;function rr(e){let t={heights:e.heights,fine:e.fine,isWater:e.isWater,real:e.real,shoreDistance:e.shoreDistance},n=e=>{let t=Float32Array.from(e);for(let e=0;e<t.length;e++)t[e]<.2&&(t[e]=H);return t};e.heights=n(t.heights),t.fine&&(e.fine={...t.fine,heights:n(t.fine.heights),src:e.heights});let r=e.meta.lakeLevel;return e.real=Float32Array.from(t.real,e=>Math.max(e,r)),e.isWater=new Uint8Array(t.isWater.length),e.shoreDistance=new Float32Array(t.shoreDistance.length),t}function ir(e){let{hm:t,physics:n,vehicles:r}=e;X={ctx:e,undo:[],t:0},e.post?.mirror&&(e.post.mirror.reach??=new de(t)),X.hm=rr(t),t.summer=X.hm,X.lakeAt=(e,n)=>ar(X.hm,t,e,n),n.world.removeCollider(n.terrainCollider,!1),n.addTerrain(t);for(let t of[e.trees,e.details])for(let e of[...t?.children??[]])e.userData.flora===`bush`&&(t.remove(e),X.undo.push(()=>t.add(e)));if(r){r.noWater=!0;let e=r.homes;r.homes={...e},delete r.homes.an2float;let t=r.parkedPlanes.filter(e=>e.id===`an2float`).map(e=>({id:e.id,x:e.x,z:e.z,heading:e.heading}));for(let e of r.parkedPlanes.filter(e=>e.id===`an2float`))r.unpark(e);let n=r.current;n&&!n.def.amphibian&&(n.medium===`water`||n.def.id===`an2float`)&&r.teleport({x:n.position.x,z:n.position.z,heading:n.heading??0},`land`),X.undo.push(()=>{r.homes=e,r.noWater=!1;for(let e of t)r.parkedPlanes.some(t=>t.id===e.id)||r.park(e,e.id)})}}function ar(e,t,n,r){let i=Math.round((n+t.width/2)/t.cellX),a=Math.round((r+t.depth/2)/t.cellZ);return i<0||a<0||i>=t.cols||a>=t.rows?12:Math.max(0,-e.heights[a*t.cols+i])}var Z=(e,t,n)=>{let r=e[t];e[t]=n,X.undo.push(()=>e[t]=r)};async function or(e){let{scene:t,hm:n,roads:r,water:i,renderer:a}=e,o=nr(e);for(let e of[i.fine,i.patch,i.far])Z(e,`visible`,!1);e.fishing&&(e.fishing.active&&e.fishing.stop(),Z(e.fishing,`disabled`,!0)),e.mini&&Z(e.mini,`disabled`,`winter`);let s=[];for(let t of e.pois??[])t.def.marker===`pier`&&s.push({x:t.position.x,z:t.position.z,r:9,fade:7});let c=e.vehicles?.runway;if(c)for(let e=-c.len/2;e<=c.len/2;e+=9)s.push({x:c.x+c.dx*e,z:c.z+c.dz*e,r:8,fade:6});let l=St(n,X.lakeAt);for(let e of l.cracks)for(let t=0;t<e.pts.length;t+=1)e.pts[t].w>.3&&s.push({x:e.pts[t].x,z:e.pts[t].z,r:2.2,fade:5});for(let e of l.holes)s.push({x:e.x,z:e.z,r:e.r*1.15,fade:9});let u=X.map=new qe(n,r,(e,t)=>{let r=n.heightAt(e,t);return N(n,e,t,r/n.yScale,n.slopeAt(e,t,6))},s,o);G.uSnowMap.value=u.tex,G.uWnd.value.copy(U),G.uHmSize.value.set(n.width,n.depth),G.uGround.value=X.ground=it(n),X.tiles=_t(a,o),G.uSnowT.value=X.tiles.snow.texture,G.uIceT.value=X.tiles.ice.texture;let d=X.obs=new Ve;Sr(e,d),u.drifts=[...xr(e)];for(let e of u.drifts)d.add(e);X.trail=new ze(a,d,U,o,t.getObjectByName(`roads`)?.children.filter(e=>!/-ruts$/.test(e.name))??[]);let f=(e,t)=>{let n=e.material;e.material=t,X.undo.push(()=>e.material=n)},p=ot(),m=st();X.mats=[...Object.values(p),...Object.values(m)];let g=(e,t)=>{let n=e.geometry.attributes.position,r=1/0,i=-1/0;for(let t=0;t<n.count;t++){let a=Math.max(H,n.getY(t)+e.position.y);a<r&&(r=a),a>i&&(i=a)}let[a,...o]=tt(r,i);f(e,t[a]);for(let n of o){let r=new h(e.geometry,t[n]);r.receiveShadow=e.receiveShadow,r.frustumCulled=e.frustumCulled,r.renderOrder=e.renderOrder,r.name=`winter-part`,e.add(r),r.updateMatrixWorld(),X.undo.push(()=>e.remove(r))}};for(let e of[...t.getObjectByName(`terrain`)?.children??[]])g(e,p);let _=e.farTerrain??t.getObjectByName(`far-terrain`);_&&g(_,m);let v={asphalt:2.5,main:1.835,street:1.535,track:1.135},y={};for(let e of t.getObjectByName(`roads`)?.children??[]){let t=e.name.replace(`roads-`,``);v[t]&&(f(e,y[t]??=ct(v[t],t===`asphalt`,{track:-3,street:-5,main:-7,asphalt:-9}[t])),Z(e,`renderOrder`,10))}X.mats.push(...Object.values(y)),X.rim=new h(new te(1500,M.horizon.radius*1.05,72,6).rotateX(-Math.PI/2),m.lake),X.rim.position.y=H-.4,X.rim.name=`winter-rim`,X.rim.frustumCulled=!1,t.add(X.rim),X.patch=new lt(t,n,o?{cells:96,steps:[.25,.5,1,2]}:{}),e.ferry?.freeze(!0),X.field=new Ot(e,l,u,d,X.lakeAt,o),X.undo.push(()=>e.ferry?.freeze(!1)),X.props=new an(e,{low:o,lakeAt:X.lakeAt,patchSnow:e=>(e.userData.winterGround=!0,e)}),Pt.uFrostT.value=X.tiles.frost.texture,Wt();let b=e.dayNight;b.dateShift=er,X.undo.push(()=>b.dateShift=0),X.aurora=new cn(t,a,o),X.fall=new yn(t,L(),o),e.storm&&Z(e.storm,`snow`,{schedule:dr}),e.wind&&Z(e.wind,`hush`,(e,t)=>X?.hushOverride??fr(e,t)),X.nerpas=new En(t,l.holes,(t,n)=>{X.drive._splash(t,n,7,.6),e.audio?.splash?.({x:t,y:0,z:n},.3)}),X.marks=new In(t,X.fall.vu.uLight),X.drive=new Un({marks:X.marks,map:u,trail:X.trail,field:X.field,hm:n,vehicles:e.vehicles,snow:X.fall,hud:e.hud,audio:e.audio}),e.vehicles&&(X.load=new $n({vehicles:e.vehicles,finds:e.finds,map:u,obs:d,trail:X.trail,fall:X.fall,hm:n,audio:e.audio,mat:X.props.capMat,trunks:ye})),e.vehicles&&(Z(e.vehicles,`winter`,X.drive),e.vehicles.current&&Z(e.vehicles.current,`winter`,X.drive),e.vehicles.current?.def.kind===`hover`&&Z(e.vehicles.current,`frozen`,!0));for(let t of e.finds?.items??[])t.water&&t.root&&Z(t.root,`visible`,!1);await Promise.all([Te(!0),De()]);let x=e.vehicles,S=e.finds;if(x&&S){let e=x.locked;Z(x,`locked`,t=>t===`bike`?!0:t===`skates`?!Ee()||!sr(x.current):t===`khivus`?!S.unlocked.has(`khivus`)||e(t):z[t]?.medium===`water`||t===`an2float`||e(t));let r=cr(n,u,l);if(r&&!S.unlocked.has(`khivus`)&&z.khivus.available()){let e={id:`khivus`,radius:3.2,...r,y:n.heightAt(r.x,r.z),water:!1};S._build(e),e.mesh.position.y=z.khivus.half.y+.08,S.items.push(e),X.undo.push(()=>{e.root&&t.remove(e.root),S.items.splice(S.items.indexOf(e),1)})}X.khivus=r}x&&Z(x,`swap`,{bike:`skates`});let C=S?.items.find(e=>e.id===`bike`&&e.root);if(C){let e=C.root;t.remove(e),C.root=null,X.undo.push(()=>(t.add(e),C.root=e))}we(!1),X.undo.push(()=>we(!0)),e.fog&&Z(e.fog,`override`,null);let w=e.post?.mirror;if(w){Z(w,`plane`,H),Z(w,`ice`,()=>(e.storm?.state.s??0)<.6&&vr(e.camera)),Z(w,`reachMax`,150),Z(w,`scale`,.4);let n=/^(trees|roads|settlements|far-terrain|clouds-mesh|winter-(patch|rim)|containers|flora-|impostor-|shadow-)/,r=X.patch.R;Z(w,`lean`,{skip:()=>t.children.filter(e=>n.test(e.name)),pass:e=>G.uPatchC.value.z=e?0:r}),Z(w,`live`,()=>e.vehicles.current.speed>.4),w.fresh=null,X.undo.push(()=>w.fresh=null)}for(let[e,t]of[[`winter-dive`,`dive`],[`winter-frost`,`frost`]]){let n=document.createElement(`div`);n.id=e,n.className=`winter-`+t,document.body.appendChild(n),X.undo.push(()=>n.remove())}X.smoke=(e.settlements?.()?.group.userData.houses??[]).filter((e,t)=>t%3==0),X.cov=1,X.snowNow=0,X.api={map:u,ICE:H,trail:X.trail,lakeAt:X.lakeAt,plan:l,drive:X.drive,field:X.field,aurora:X.aurora,fall:X.fall,nerpas:X.nerpas,cover:Pt,load:X.load,WU:G,st:X,get sinking(){return!!X?.drive?.sinking},before:()=>X?.drive?.before(),afterSync:(e,t)=>X?.drive?.afterSync(e,t),weather:e=>yr(e),sound:null}}function sr(e){let t=e?.position,n=e?.def;return!!t&&e.medium===`land`&&!!X?.drive?.iceAt(t.x,t.z,t.y-(n.halfHeight?.9:(n.half?.y??.5)+(n.wheel?n.wheel.rest+n.wheel.radius:0)))}function cr(e,t,n){let r=e.lonLatToWorld(107.1842,53.139);for(let i=0;i<700;i+=4)for(let a=0,o=Math.max(8,i*.8);a<o;a++){let s=a/o*6.283,c=r.x+Math.cos(s)*i,l=r.z+Math.sin(s)*i,u=e.heightAt(c,l);if(!(u<.35||u>1.5||e.slopeAt(c,l,5)>.13||t.depthAt(c,l)>.4))for(let t=0;t<16;t++){let r=t/16*6.283;if([7,14,26].every(t=>e.heightAt(c+Math.sin(r)*t,l+Math.cos(r)*t)<=(t>10?.2+.01:u))&&!n.holes.some(e=>Math.hypot(e.x-c,e.z-l)<40))return{x:c,z:l,heading:r}}}return null}function lr(e){let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}var ur=Math.floor(Math.random()*1e5),Q=A.smoothstep;function dr(e,t){let n=0;for(let[r,i]of[[e,t],[e-1,t+24]]){if(r<0)continue;let e=e=>lr(r*9.7+e*3.1+ur);if(e(1)>(r===0?.55:.68))continue;let t=r===0?14+e(2)*8:e(2)*22,a=2.5+e(3)*1.5+(e(4)<.18?6:0),o=i-t;n=Math.max(n,Q(o,0,.9)*(1-Q(o,a-.8,a))*(.78+.22*e(5)))}return n}function fr(e,t){let n=e*24+t,r=mr(Math.floor(n/8));return r?Q(n,r.a,r.a+.5)*(1-Q(n,r.b-.5,r.b)):0}var pr=new Map;function mr(e){if(e<0)return null;if(pr.has(e))return pr.get(e);let t=(e,t)=>lr(e*6.1+t*2.7+ur*.37+40),n=null;if(t(e,1)<=.6||e<=1||!mr(e-1)){let r=2.5+2*t(e,2);for(let i=3;i<11&&!n;i++){let a=e*8+(8-r)*t(e,i),o=!0;for(let e=a-.5;e<=a+r+1&&o;e+=.25)o=dr(Math.floor(e/24),e-Math.floor(e/24)*24)===0;o&&(n={a,b:a+r})}}return pr.set(e,n),n}function hr(e,t){let n=(e*24+t)/3.5,r=Math.floor(n),i=n-r,a=e=>Math.max(0,lr(e*5.3+ur*.7)-.5)*1.7;return a(r)+(a(r+1)-a(r))*Q(i,.35,.65)}var $=new u,gr=new D,_r=new D;function vr(e){let{hm:t}=X.ctx;e.getWorldDirection(_r);let n=Math.atan2(_r.z,_r.x),r=Math.atan(Math.tan((e.fov??70)*Math.PI/360)*e.aspect)*1.1;for(let i=-3;i<=3;i++)for(let a of[2,5,11,22,40,62]){let o=n+i/3*r;if(t.heightAt(e.position.x+Math.cos(o)*a,e.position.z+Math.sin(o)*a)<=.2+.01)return!0}return!1}function yr(e){if(!X?.api)return null;let{ctx:t}=X,{dt:n,t:r,dn:i,camera:a}=e,o=t.vehicles.current,s=o.position,c=Q(e.storm.s,.25,.95),l=Math.hypot(e.wind.x,e.wind.z),u=e.wind.x/Math.max(l,.1),d=e.wind.z/Math.max(l,.1),f=Math.max(l,17*c);gr.set(u*f,0,d*f);let p=hr(i.day??0,i.hour)*Q(e.cover,.25,.7),m=Math.min(1,Math.max(X.fallOverride??p*.55,c));X.snowNow+=(m-X.snowNow)*Math.min(1,n*.5);let h=i.colors.hemiSky,g=Math.max(0,i.sunIntensity)*(1-i.night);$.setRGB(.36,.4,.46).multiplyScalar(i.hemiIntensity*1.25).multiply(h).addScalar(.006),$.add(br.copy(i.colors.sun).multiplyScalar(.16*g)),i.moonUp>.1&&$.add(br.setRGB(.05,.06,.08).multiplyScalar(i.moonUp)),$.lerp(br.copy(e.fog.color).multiplyScalar(1.12),.75*c);let _=Math.min(1,Q(f,3.6,11)*.95+c*.4);G.uDrift.value+=(_-G.uDrift.value)*Math.min(1,n*.7),G.uWOff.value=(G.uWOff.value+f*n*.9)%1e5,G.uWDir.value.set(u,d),X.fresh=Math.max(0,Math.min(.1,(X.fresh??.02)+n*(X.snowNow*9e-4-12e-5))),G.uFresh.value=X.fresh;let v=X.fall,y=(e,n)=>t.hm.heightAt(e,n)+Math.min(.5,X.map.depthAt(e,n)),b=G.uDrift.value;b>.08&&v.stream(`drift`,22*b,n,()=>{let e=Math.random()*6.283,t=6+Math.random()*34,n=a.position.x+Math.cos(e)*t-u*9,r=a.position.z+Math.sin(e)*t-d*9,i=X.map.exposure(n,r);if(Math.random()>.35+i)return;let o=y(n,r);o>a.position.y+6||v.puff({g:o-.05,x:n,y:o+.12+Math.random()*.35,z:r,vx:u*f,vy:0,vz:d*f,w:.8,size:.7+Math.random()*.9,stretch:2.6+Math.random()*2,grow:.5,life:1+Math.random()*1.4,a:.1+.16*b,up:.05})}),c>.05&&v.stream(`gust`,46*c,n,()=>{let e=Math.random()*6.283,t=5+Math.random()*26,n=a.position.x+Math.cos(e)*t-u*16,r=a.position.z+Math.sin(e)*t-d*16;v.puff({x:n,y:a.position.y-2+Math.random()*6,z:r,vx:u*f,vy:0,vz:d*f,w:1.05,size:3+Math.random()*4.5,stretch:1.5+Math.random(),rot:(Math.random()-.5)*.5,grow:1.6,life:1.4+Math.random()*1.6,a:.16+.16*c})});let x=X.field.nearest;x&&x.d<170&&v.stream(`steam`,5,n,()=>{let e=Math.random()*6.283,t=Math.sqrt(Math.random())*x.h.r*.85;v.puff({g:H-.2,x:x.h.x+Math.cos(e)*t,y:H+.1,z:x.h.z+Math.sin(e)*t,vx:0,vy:.35,vz:0,w:.35,drag:.5,up:.32,size:.8+Math.random()*1.2,grow:.55,life:4+Math.random()*3,a:.13,stretch:1.3})}),(X.smokeT=(X.smokeT??0)-n)<0&&(X.smokeT=2,X.near=X.smoke.map(e=>({q:e,d:Math.hypot(e.x-a.position.x,e.z-a.position.z)})).filter(e=>e.d<240&&e.d>55).sort((e,t)=>e.d-t.d).slice(0,14).map(e=>e.q)),X.near?.length&&c<.8&&v.stream(`smoke`,1.5*X.near.length,n,()=>{let e=X.near[Math.floor(Math.random()*X.near.length)],t=.42+Math.random()*.1;v.puff({x:e.x,y:e.y+2,z:e.z,vx:0,vy:.7,vz:0,w:.45,drag:.35,up:.42,size:.16+Math.random()*.1,grow:.32,life:5+Math.random()*3,a:.34,c:[t,t,t*1.04]})}),o.def.kind===`walker`&&v.stream(`breath`,.42+o.speed*.1,n,()=>{let e=o.forward;v.puff({x:s.x+e.x*.32,y:s.y+.72+X.drive.lift,z:s.z+e.z*.32,vx:e.x*.9,vy:.1,vz:e.z*.9,w:.4,drag:2.2,up:.12,size:.05,grow:.26,life:1.3,a:.3})});let S=X.drive.surface;X.marks.update(n,t.renderer),v.update(n,r,a,gr,Math.min(1,X.snowNow*(.35+.65*Math.max(c,X.snowNow))),$,e.fog,e.spot,i.night);let C=o.speed;X.cov+=((C>7?.25:1)-X.cov)*Math.min(1,n*(C>7?C/7*.05:.02+.12*X.snowNow)),X.load?.load>X.cov&&(X.cov=X.load.load),Pt.uCov.value.set(1,X.cov,X.snowNow,1);let w=Math.max(c*.7,Math.min(1,X.drive.frostT/6))*(1-.72*i.night);Math.abs(w-(X.frostShown??-1))>.01&&(document.getElementById(`winter-frost`).style.opacity=String(X.frostShown=w));let T=0;for(let e=0;e<8;e++)t.hm.heightAt(s.x+Math.cos(e*.785)*60,s.z+Math.sin(e*.785)*60)<=.2+.01&&(T+=.125);return X.api.sound={kind:S?S.ice&&S.depth<.05?`ice`:S.depth<.03&&!S.ice?`ground`:`snow`:`snow`,depth:S?.depth??.2,drift:G.uDrift.value,blizzard:c,ice:T},X.api.sound}var br=new u;function*xr(e){if(e.layers?.has(`containers`))for(let t of he(e.hm))for(let e=-4,n;e<=4;e++)yield{x:t.x+Math.sin(t.rot)*(n=e*.46),z:t.z+Math.cos(t.rot)*n,r:1.2,h:2.6,k:1.65,bank:!0}}function Sr(e,t){let n=new x,i=new D,a=new D,o=new f,s=new r,c=(e,t)=>e?.traverse(e=>{if(!e.isInstancedMesh)return;let r=e.instanceMatrix.count;for(let s=0;s<r;s++)e.getMatrixAt(s,n),n.premultiply(e.matrixWorld).decompose(i,o,a),a.x>.01&&t(e,i,a)});c(e.trees,(e,n,r)=>t.add({x:n.x,z:n.z,r:.45*r.x,h:2.2*r.y,k:.5})),c(e.details,(e,n,r)=>{e.geometry.boundingSphere||e.geometry.computeBoundingSphere();let i=e.geometry.boundingSphere.radius*Math.max(r.x,r.z)*.62;i>.45&&n.y>0&&t.add({x:n.x,z:n.z,r:Math.min(i,5),h:i*1.1,k:Math.min(1,.35+i*.3)})});for(let n of e.scene.children)/^(tent|bookbox:|stupa)/.test(n.name)&&(s.setFromObject(n),s.getCenter(i),s.getSize(a),t.add({x:i.x,z:i.z,r:Math.max(a.x,a.z)*.42,h:a.y,k:.9}))}function Cr(e,t){let n=e.colors;e.night>0&&(n.hemiGround.lerp($.set(`#33506a`),.6*e.night),n.hemiSky.lerp($.set(`#2f8a62`),Math.min(.55,t*.55)*e.night),e.hemiIntensity*=1+(.1+.35*e.moonUp+.5*t)*e.night)}function wr(e){if(!X?.api)return;X.t+=e;let{ctx:t}=X,n=t.vehicles?.current;if(!n)return;let r=n.position,i=t.dayNight;X.last&&Math.hypot(r.x-X.last.x,r.z-X.last.z)>60&&X.drive.cancel(),X.last=r,X.focus=t.cameraRig?.spirit?t.camera.position:r,X.patch.update(X.focus);let a=Q(t.storm?.state.s??0,.2,.9);t.fog&&(t.fog.override={morning:0,dense:1.06*a}),X.aur=X.aurora.update(e,X.t,i.night,t.storm?.state.cover??0,i.moonUp,t.camera),Cr(i,X.aur),X.drive.update(e,X.t,n),X.load?.update(e,n,X.snowNow,a),X.trail.update(e,r,A.lerp(130,26,Math.max(X.snowNow,G.uDrift.value*.55))),X.rim.position.x=t.camera.position.x,X.rim.position.z=t.camera.position.z,X.field.update(t.camera.position,r,X.t),X.props.update(t.camera.position),X.nerpas.update(e,r,n.speed);let o=i.elevation>-3;if(G.uSunD.value.copy(o?i.sunDir:i.moonDir),G.uSunC.value.copy(i.colors.sun).multiplyScalar(o?Math.max(0,i.sunIntensity):0),o||G.uSunC.value.setRGB(.62,.7,1).multiplyScalar((.3+.14*i.moonUp)*i.night),G.uWT.value=X.t,G.uNight.value=i.night,n.object!==X.tagged&&Yt(X.tagged=n.object,`car`),X.houseTag||(X.houseTag=Xt(t.settlements?.()?.group)),(X.scan=(X.scan??0)-e)<0){X.scan=1.5;let e=t.vehicles,i=e.dropped?.items.get(`bike`);i&&(e.dropped._unbuild(i),e.dropped.items.delete(`bike`)),e.landId===`bike`&&(e.landId=`uaz`),n.def.id===`bike`&&e.spawn(e.dropped?.has(`uaz`)?`walker`:`uaz`,{x:r.x,z:r.z,heading:n.heading,poof:!1});for(let e of t.vehicles.dropped?.items.values()??[])Yt(e.root,`car`);for(let e of t.vehicles.parkedPlanes)Yt(e.mesh,`car`);for(let e of t.finds?.items??[])e.root&&!e.water&&Yt(e.root,`car`);t.ferry&&!X.ferryTag&&(Yt(t.ferry.group,`obj`),X.ferryTag=!0)}}function Tr(){if(!X)return;X.drive?.cancel();let e=X.ctx.vehicles,t=e?.current;t?.def.id===`skates`&&e.spawn(`walker`,{x:t.position.x,z:t.position.z,heading:t.heading,poof:!1}),e?.landId===`skates`&&(e.landId=`walker`),Zt(),Gt();for(let e of[`load`,`field`,`props`,`aurora`,`fall`,`marks`,`nerpas`])X[e]?.dispose();if(X.api)for(let e of[X.ctx.vehicles?.current])e&&(e.winter=null,e.frozen=!1);G.uHole.value.forEach(e=>e.set(1e6,1e6,0,0)),X.patch?.dispose(),X.rim?.removeFromParent(),X.rim?.geometry.dispose(),X.trail?.dispose();for(let e of X.undo.splice(0).reverse())e();for(let e of X.mats??[])e.dispose();for(let e of Object.values(X.tiles??{}))e.dispose();X.map?.dispose(),X.ground?.dispose(),X.api=null}function Er(){if(!X)return;let{hm:e,physics:t}=X.ctx;Object.assign(e,X.hm),e.summer=null,t.world.removeCollider(t.terrainCollider,!1),t.addTerrain(e),X=null}export{dr as blizzardAt,fr as hushAt,or as winterEnter,Tr as winterExit,ir as winterPrepare,Er as winterRestore,tr as winterState,wr as winterUpdate};