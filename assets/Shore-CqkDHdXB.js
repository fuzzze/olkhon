import{Dn as e,En as t,Et as n,Gt as r,Ht as i,It as a,K as o,On as s,Qt as c,Tn as l,Y as u,Z as d,cn as f,en as p,ht as m,ln as h,nt as g,qt as _,tt as v}from"./achievements-BfKResyw.js";import{_ as y,g as b,h as x,m as S}from"./main-BJ_oivdw.js";var C=128,w=256,T=16,E=4.5,D={uWetT:{value:null},uWetC:{value:new e(0,0,C,0)}},O=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,k=class{constructor(e,t,u){this.renderer=e,this.terrain=t;let d={type:m,format:c,depthBuffer:!1,minFilter:n,magFilter:n};this.wet=[new s(w,w,d),new s(w,w,d)],this.ground=new s(w,w,{...d,depthBuffer:!0,minFilter:i,magFilter:i}),this.cur=0,this.center=null,this.cam=new r(-64,C/2,C/2,-64,1,2e3),this.cam.up.set(0,0,-1),this.heightMat=new h({vertexShader:`varying float vY; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vY = w.y; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying float vY; void main() { gl_FragColor = vec4(vY, 0.0, 0.0, 1.0); }`,side:2});let p=u.uniforms;this.pass=new a(new _(2,2),new h({vertexShader:O,fragmentShader:`
          uniform float uTime;
          uniform sampler2D uDepth;
          uniform vec2 uWorldSize;
          uniform vec2 uGrid;
          ${b}
          ${x}
          uniform sampler2D uPrev, uGround;
          uniform vec2 uCenter, uShift;
          uniform float uSize, uDecay;
          varying vec2 vUv;
          void main() {
            vec2 p = uCenter + vec2(vUv.x - 0.5, 0.5 - vUv.y) * uSize;
            vec2 pu = vUv + uShift;
            float prev = (pu.x > 0.0 && pu.y > 0.0 && pu.x < 1.0 && pu.y < 1.0) ? texture2D(uPrev, pu).r : 0.0;
            float g = texture2D(uGround, vUv).r;
            float cover = smoothstep(0.0, 0.025, waterY(p) - g);
            gl_FragColor = vec4(max(prev * uDecay, cover), 0.0, 0.0, 1.0);
          }`,uniforms:{uTime:p.uTime,uWaveAmp:p.uWaveAmp,uWaveRot:p.uWaveRot,uChop:p.uChop,uWind:p.uWind,uWindDir:p.uWindDir,...y,uFineC:p.uFineC,uFineH:p.uFineH,uDepth:p.uDepth,uDepthFar:p.uDepthFar,uFarBox:p.uFarBox,uWorldSize:p.uWorldSize,uGrid:p.uGrid,uPrev:{value:null},uGround:{value:this.ground.texture},uCenter:{value:new l},uShift:{value:new l},uSize:{value:C},uDecay:{value:1}},depthTest:!1,depthWrite:!1})),this.pass.frustumCulled=!1,this.passScene=new f,this.passScene.add(this.pass),this.passCam=new o,D.uWetC.value.w=1}_drawGround(e,t){let n=this.renderer,r=[];this.cam.position.set(e,1e3,t),this.cam.lookAt(e,0,t),this.cam.updateMatrixWorld(),this.terrain.traverse(e=>{e.isMesh&&(r.push([e,e.material]),e.material=this.heightMat)});let i=n.getRenderTarget(),a=n.getClearColor(new d),o=n.getClearAlpha();n.setRenderTarget(this.ground),n.setClearColor(0,1),n.clear(),n.render(this.terrain,this.cam),n.setRenderTarget(i),n.setClearColor(a,o);for(let[e,t]of r)e.material=t}update(e,t){let n=Math.round(t.x/T)*T,r=Math.round(t.z/T)*T,i=this.pass.material.uniforms;i.uShift.value.set(0,0),this.center&&this.center.x===n&&this.center.z===r||(this.center?i.uShift.value.set((n-this.center.x)/C,-(r-this.center.z)/C):i.uShift.value.set(10,10),this.center={x:n,z:r},this._drawGround(n,r)),i.uCenter.value.set(n,r),i.uDecay.value=Math.exp(-Math.min(e,.25)/E);let a=this.wet[this.cur],o=this.wet[1-this.cur];i.uPrev.value=a.texture;let s=this.renderer,c=s.getRenderTarget();s.setRenderTarget(o),s.render(this.passScene,this.passCam),s.setRenderTarget(c),this.cur=1-this.cur,D.uWetT.value=o.texture,D.uWetC.value.set(n,r,C,1)}dispose(){for(let e of[...this.wet,this.ground])e.dispose();this.pass.geometry.dispose(),this.pass.material.dispose(),this.heightMat.dispose(),D.uWetC.value.w=0}},A={uWet:{value:new t},uWetSandC:{value:new d(`#d6bc8c`)},uShoreF:{value:null},uShoreB:{value:new e(2,2,1,1)}};function j(t){let{cols:r,rows:i,heights:a}=t,o=(r-1)*2+1,s=(i-1)*2+1,c=o*s,l=new Float32Array(c);for(let e=0;e<s;e++){let t=Math.min(i-2,Math.floor(e/2)),n=e/2-t;for(let i=0;i<o;i++){let s=Math.min(r-2,Math.floor(i/2)),c=i/2-s,u=a[t*r+s],d=a[t*r+s+1],f=a[(t+1)*r+s],p=a[(t+1)*r+s+1];l[e*o+i]=c+n<=1?u+c*(d-u)+n*(f-u):p+(1-c)*(f-p)+(1-n)*(d-p)}}let d=new Float32Array(c).fill(1e6);for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=e*o+t,r=l[n];for(let[i,a]of[[1,0],[-1,0],[0,1],[0,-1]]){let c=t+i,u=e+a;if(c<0||u<0||c>=o||u>=s)continue;let f=l[u*o+c];r<0!=f<0&&(d[n]=Math.min(d[n],Math.abs(r)/(Math.abs(r)+Math.abs(f))))}}let f=Math.SQRT2;for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=e*o+t,r=d[n];t>0&&(r=Math.min(r,d[n-1]+1)),e>0&&(r=Math.min(r,d[n-o]+1),t>0&&(r=Math.min(r,d[n-o-1]+f)),t<o-1&&(r=Math.min(r,d[n-o+1]+f))),d[n]=r}for(let e=s-1;e>=0;e--)for(let t=o-1;t>=0;t--){let n=e*o+t,r=d[n];t<o-1&&(r=Math.min(r,d[n+1]+1)),e<s-1&&(r=Math.min(r,d[n+o]+1),t<o-1&&(r=Math.min(r,d[n+o+1]+f)),t>0&&(r=Math.min(r,d[n+o-1]+f))),d[n]=r}let h=(t.cellX+t.cellZ)/2/2,_=new Float32Array(c),y=new Float32Array(c),b=new Float32Array(c);for(let e=0;e<c;e++)_[e]=Math.max(-60,Math.min(60,d[e]*h))*(l[e]<0?1:-1),y[e]=Math.max(0,Math.min(4,l[e]));let x=(e,t,n)=>{for(let r=0;r<s;r++)for(let i=0;i<o;i++){let a=0;for(let t=-2;t<=2;t++){let c=n?i+t:i,l=n?r:r+t;c>=0&&l>=0&&c<o&&l<s&&(a=Math.max(a,e[l*o+c]))}t[r*o+i]=a}};x(y,b,!0),x(b,y,!1);let S=e=>{for(let t of[!0,!1]){for(let n=0;n<s;n++)for(let r=0;r<o;r++){let i=0,a=0;for(let c=-2;c<=2;c++){let l=t?r+c:r,u=t?n:n+c;l>=0&&u>=0&&l<o&&u<s&&(i+=e[u*o+l],a++)}b[n*o+r]=i/a}e.set(b)}};S(_),S(_),S(y);let C=new Uint16Array(c*2);for(let e=0;e<c;e++)C[e*2]=g.toHalfFloat(_[e]),C[e*2+1]=g.toHalfFloat(y[e]/4);let w=new v(C,o,s,p,m);return w.magFilter=w.minFilter=n,w.wrapS=w.wrapT=u,w.needsUpdate=!0,{tex:w,box:new e(o,s,t.width,t.depth)}}var M=`
uniform vec3 uWet, uWetSandC;
uniform sampler2D uWetT;
uniform vec4 uWetC;
uniform sampler2D uShoreF;
uniform vec4 uShoreB;
${S}
float wsH(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wsN(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(wsH(i), wsH(i + vec2(1.0, 0.0)), f.x), mix(wsH(i + vec2(0.0, 1.0)), wsH(i + vec2(1.0, 1.0)), f.x), f.y);
}
`,N=`
  float wetK = 0.0;
  if (uWet.x > 0.0) {
    vec3 wp = vWorldPosCS;
    vec2 sf = shoreField(wp.xz);
    float gentle = sf.y, u = sf.x;
    float w = 2.0 + 2.5 * wsN(wp.xz * 0.06) + 0.8 * (wsN(wp.xz * 0.4 + 9.0) - 0.5);
    float line = swashLine(wp.xz, uWet.y, uWet.z, gentle);
    float wetG = smoothstep(-w - 2.5, -w + 1.0, u);
    float bare = (1.0 - smoothstep(line + 25.0, line + 45.0, u)) * (1.0 - smoothstep(-0.02, 0.0, wp.y)) * smoothstep(-1.2, -0.7, wp.y);
    diffuseColor.rgb = mix(diffuseColor.rgb, uWetSandC, bare);
    float wetS = (1.0 - smoothstep(0.08, 0.16, wp.y)) * smoothstep(-0.35, -0.05, wp.y);
    float wet = max(wetG * gentle, wetS * (1.0 - gentle)) * max(smoothstep(-0.25, -0.03, wp.y), bare) * uWet.x;
    float fresh = smoothstep(line - 2.0, line, u) * gentle;
    float near = smoothstep(-w, 0.0, u);
    vec3 wc = diffuseColor.rgb * mix(vec3(0.9, 0.88, 0.85), vec3(0.76, 0.72, 0.66), max(near, fresh));
    wc *= 0.96 + 0.08 * wsN(wp.xz * 1.7 - 3.0);
    diffuseColor.rgb = mix(diffuseColor.rgb, wc, wet);
    wetK = wet * (0.6 + 0.4 * fresh);
    if (uWetC.w > 0.0) {
      vec2 tu = vec2((wp.x - uWetC.x) / uWetC.z + 0.5, 0.5 - (wp.z - uWetC.y) / uWetC.z);
      vec2 te = min(tu, 1.0 - tu);
      float tr = texture2D(uWetT, tu).r * smoothstep(0.0, 0.08, min(te.x, te.y)) * uWet.x;
      tr = smoothstep(0.03, 0.55, tr);
      if (tr > 0.0) {
        vec3 tc = diffuseColor.rgb * vec3(0.6, 0.56, 0.5) * (0.96 + 0.08 * wsN(wp.xz * 2.3 + 5.0));
        diffuseColor.rgb = mix(diffuseColor.rgb, tc, tr * (1.0 - wet * 0.5));
        wetK = max(wetK, tr);
      }
    }
  }
`,P=`
  if (wetK > 0.0) {
    float fr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 4.0);
    outgoingLight *= 1.0 + wetK * (0.15 + 1.1 * fr);
  }
`;function F(e){if(e.userData.wetPatched)return;let t=e.onBeforeCompile,n=e.customProgramCacheKey?.()??``;e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.uniforms.uWet=A.uWet,n.uniforms.uWetSandC=A.uWetSandC,n.uniforms.uShoreF=A.uShoreF,n.uniforms.uShoreB=A.uShoreB,n.uniforms.uWetT=D.uWetT,n.uniforms.uWetC=D.uWetC,n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
#ifdef WET_SAND
`+M+`
#endif`).replace(`#include <emissivemap_fragment>`,`#ifdef WET_SAND
`+N+`
#endif
#include <emissivemap_fragment>`).replace(`#include <opaque_fragment>`,`#ifdef WET_SAND
`+P+`
#endif
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>n+`|wet-sand`,e.userData.wetPatched=!0}var I=null;function L(e){let t=e.scene.getObjectByName(`terrain`)?.children[0]?.material;if(t&&F(t),!A.uShoreF.value&&e.hm){let t=j(e.hm);A.uShoreF.value=t.tex,A.uShoreB.value.copy(t.box)}I={ctx:e,mat:t,wet:-1,surf:-1,trail:null},R(0)}function R(e=0){if(!I)return;let{ctx:t,mat:n}=I,r=t.water?.uniforms,i=t.layers?.has(`softSurf`)&&t.quality?.()===`high`?1:0;i!==I.surf&&(t.water?.setSoftSurf?.(i,{tex:A.uShoreF.value,box:A.uShoreB.value}),I.surf=i);let a=+!!t.layers?.has(`wetSand`);n&&a!==I.wet&&(n.defines??={},a?n.defines.WET_SAND=``:delete n.defines.WET_SAND,n.needsUpdate=!0,I.wet=a),a&&!I.trail&&t.renderer&&t.water&&z(t)&&(I.trail=new k(t.renderer,z(t),t.water)),!a&&I.trail&&(I.trail.dispose(),I.trail=null),I.trail&&e>0&&I.trail.update(e,t.camera.position),A.uWet.value.set(a,i?r?.uTime.value??0:0,r?.uWind?.value??0)}var z=e=>e.scene.getObjectByName(`terrain`);function B(){I&&=(I.trail?.dispose(),I.ctx.water?.setSoftSurf?.(0),I.mat?.defines&&(delete I.mat.defines.WET_SAND,I.mat.needsUpdate=!0),null)}globalThis.__shore=()=>I;export{j as buildShoreField,L as shoreEnter,B as shoreExit,R as shoreUpdate};