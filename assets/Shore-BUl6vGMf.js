import{$t as e,Dn as t,En as n,Ft as r,G as i,J as a,Kt as o,Tn as s,Tt as c,Vt as l,Wt as u,X as d,Zt as f,cn as p,et as m,mt as h,sn as g,tt as _,wn as v}from"./achievements-DVpHfObC.js";import{_ as y,g as b,h as x,m as S}from"./main-DLbuXqmn.js";var C=128,w=256,T=16,E=4.5,D={uWetT:{value:null},uWetC:{value:new n(0,0,C,0)}},O=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,k=class{constructor(e,n,a){this.renderer=e,this.terrain=n;let s={type:h,format:f,depthBuffer:!1,minFilter:c,magFilter:c};this.wet=[new t(w,w,s),new t(w,w,s)],this.ground=new t(w,w,{...s,depthBuffer:!0,minFilter:l,magFilter:l}),this.cur=0,this.center=null,this.cam=new u(-64,C/2,C/2,-64,1,2e3),this.cam.up.set(0,0,-1),this.heightMat=new p({vertexShader:`varying float vY; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vY = w.y; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying float vY; void main() { gl_FragColor = vec4(vY, 0.0, 0.0, 1.0); }`,side:2});let d=a.uniforms;this.pass=new r(new o(2,2),new p({vertexShader:O,fragmentShader:`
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
          }`,uniforms:{uTime:d.uTime,uWaveAmp:d.uWaveAmp,uWaveRot:d.uWaveRot,uChop:d.uChop,uWind:d.uWind,uWindDir:d.uWindDir,...y,uFineC:d.uFineC,uFineH:d.uFineH,uDepth:d.uDepth,uDepthFar:d.uDepthFar,uFarBox:d.uFarBox,uWorldSize:d.uWorldSize,uGrid:d.uGrid,uPrev:{value:null},uGround:{value:this.ground.texture},uCenter:{value:new v},uShift:{value:new v},uSize:{value:C},uDecay:{value:1}},depthTest:!1,depthWrite:!1})),this.pass.frustumCulled=!1,this.passScene=new g,this.passScene.add(this.pass),this.passCam=new i,D.uWetC.value.w=1}_drawGround(e,t){let n=this.renderer,r=[];this.cam.position.set(e,1e3,t),this.cam.lookAt(e,0,t),this.cam.updateMatrixWorld(),this.terrain.traverse(e=>{e.isMesh&&(r.push([e,e.material]),e.material=this.heightMat)});let i=n.getRenderTarget(),a=n.getClearColor(new d),o=n.getClearAlpha();n.setRenderTarget(this.ground),n.setClearColor(0,1),n.clear(),n.render(this.terrain,this.cam),n.setRenderTarget(i),n.setClearColor(a,o);for(let[e,t]of r)e.material=t}update(e,t){let n=Math.round(t.x/T)*T,r=Math.round(t.z/T)*T,i=this.pass.material.uniforms;i.uShift.value.set(0,0),this.center&&this.center.x===n&&this.center.z===r||(this.center?i.uShift.value.set((n-this.center.x)/C,-(r-this.center.z)/C):i.uShift.value.set(10,10),this.center={x:n,z:r},this._drawGround(n,r)),i.uCenter.value.set(n,r),i.uDecay.value=Math.exp(-Math.min(e,.25)/E);let a=this.wet[this.cur],o=this.wet[1-this.cur];i.uPrev.value=a.texture;let s=this.renderer,c=s.getRenderTarget();s.setRenderTarget(o),s.render(this.passScene,this.passCam),s.setRenderTarget(c),this.cur=1-this.cur,D.uWetT.value=o.texture,D.uWetC.value.set(n,r,C,1)}dispose(){for(let e of[...this.wet,this.ground])e.dispose();this.pass.geometry.dispose(),this.pass.material.dispose(),this.heightMat.dispose(),D.uWetC.value.w=0}},A={uWet:{value:new s},uWetSandC:{value:new d(`#d6bc8c`)},uShoreF:{value:null},uShoreB:{value:new n(2,2,1,1)}};function j(t){let{cols:r,rows:i,heights:o}=t,s=(r-1)*2+1,l=(i-1)*2+1,u=s*l,d=new Float32Array(u);for(let e=0;e<l;e++){let t=Math.min(i-2,Math.floor(e/2)),n=e/2-t;for(let i=0;i<s;i++){let a=Math.min(r-2,Math.floor(i/2)),c=i/2-a,l=o[t*r+a],u=o[t*r+a+1],f=o[(t+1)*r+a],p=o[(t+1)*r+a+1];d[e*s+i]=c+n<=1?l+c*(u-l)+n*(f-l):p+(1-c)*(f-p)+(1-n)*(u-p)}}let f=new Float32Array(u).fill(1e6);for(let e=0;e<l;e++)for(let t=0;t<s;t++){let n=e*s+t,r=d[n];for(let[i,a]of[[1,0],[-1,0],[0,1],[0,-1]]){let o=t+i,c=e+a;if(o<0||c<0||o>=s||c>=l)continue;let u=d[c*s+o];r<0!=u<0&&(f[n]=Math.min(f[n],Math.abs(r)/(Math.abs(r)+Math.abs(u))))}}let p=Math.SQRT2;for(let e=0;e<l;e++)for(let t=0;t<s;t++){let n=e*s+t,r=f[n];t>0&&(r=Math.min(r,f[n-1]+1)),e>0&&(r=Math.min(r,f[n-s]+1),t>0&&(r=Math.min(r,f[n-s-1]+p)),t<s-1&&(r=Math.min(r,f[n-s+1]+p))),f[n]=r}for(let e=l-1;e>=0;e--)for(let t=s-1;t>=0;t--){let n=e*s+t,r=f[n];t<s-1&&(r=Math.min(r,f[n+1]+1)),e<l-1&&(r=Math.min(r,f[n+s]+1),t<s-1&&(r=Math.min(r,f[n+s+1]+p)),t>0&&(r=Math.min(r,f[n+s-1]+p))),f[n]=r}let g=(t.cellX+t.cellZ)/2/2,v=new Float32Array(u),y=new Float32Array(u),b=new Float32Array(u);for(let e=0;e<u;e++)v[e]=Math.max(-60,Math.min(60,f[e]*g))*(d[e]<0?1:-1),y[e]=Math.max(0,Math.min(4,d[e]));let x=(e,t,n)=>{for(let r=0;r<l;r++)for(let i=0;i<s;i++){let a=0;for(let t=-2;t<=2;t++){let o=n?i+t:i,c=n?r:r+t;o>=0&&c>=0&&o<s&&c<l&&(a=Math.max(a,e[c*s+o]))}t[r*s+i]=a}};x(y,b,!0),x(b,y,!1);let S=e=>{for(let t of[!0,!1]){for(let n=0;n<l;n++)for(let r=0;r<s;r++){let i=0,a=0;for(let o=-2;o<=2;o++){let c=t?r+o:r,u=t?n:n+o;c>=0&&u>=0&&c<s&&u<l&&(i+=e[u*s+c],a++)}b[n*s+r]=i/a}e.set(b)}};S(v),S(v),S(y);let C=new Uint16Array(u*2);for(let e=0;e<u;e++)C[e*2]=_.toHalfFloat(v[e]),C[e*2+1]=_.toHalfFloat(y[e]/4);let w=new m(C,s,l,e,h);return w.magFilter=w.minFilter=c,w.wrapS=w.wrapT=a,w.needsUpdate=!0,{tex:w,box:new n(s,l,t.width,t.depth)}}var M=`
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