import{$r as e,Dr as t,F as n,Rn as r,U as i,Yt as a,_r as o,ar as s,do as c,ea as l,io as u,jr as d,no as f,ta as p}from"./three.core-BF58tRDi.js";import{l as m,n as h,r as g,s as _}from"./Water-CjBPKRgX.js";var v=128,y=256,b=16,x=4.5,S={uWetT:{value:null},uWetC:{value:new u(0,0,v,0)}},C=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,w=class{constructor(i,u,h){this.renderer=i,this.terrain=u;let _={type:a,format:e,depthBuffer:!1,minFilter:r,magFilter:r};this.wet=[new c(y,y,_),new c(y,y,_)],this.ground=new c(y,y,{..._,depthBuffer:!0,minFilter:o,magFilter:o}),this.cur=0,this.center=null,this.cam=new t(-64,v/2,v/2,-64,1,2e3),this.cam.up.set(0,0,-1),this.heightMat=new p({vertexShader:`varying float vY; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vY = w.y; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying float vY; void main() { gl_FragColor = vec4(vY, 0.0, 0.0, 1.0); }`,side:2});let b=h.uniforms;this.pass=new s(new d(2,2),new p({vertexShader:C,fragmentShader:`
          uniform float uTime;
          ${m}
          uniform sampler2D uPrev, uGround;
          uniform vec2 uCenter, uShift;
          uniform float uSize, uDecay;
          varying vec2 vUv;
          void main() {
            vec2 p = uCenter + vec2(vUv.x - 0.5, 0.5 - vUv.y) * uSize;
            vec2 pu = vUv + uShift;
            float prev = (pu.x > 0.0 && pu.y > 0.0 && pu.x < 1.0 && pu.y < 1.0) ? texture2D(uPrev, pu).r : 0.0;
            float g = texture2D(uGround, vUv).r;
            float fw = fineW(p), cover = smoothstep(0.0, 0.025, waterLevel(p, fw) - g);
            vec4 sh = shoreAt(p);
            float gentle = gentleOf(sh);
            if (gentle > 0.0 && sh.y < 6.0)
              cover = mix(cover, smoothstep(-0.2, 0.6, sh.y + reachOf(runAt(p, sh.y, fw), gentle, fw) - SHORE_IN * gentle), filmK(gentle));
            gl_FragColor = vec4(max(prev * uDecay, cover), 0.0, 0.0, 1.0);
          }`,uniforms:{uTime:b.uTime,...g,uPrev:{value:null},uGround:{value:this.ground.texture},uCenter:{value:new f},uShift:{value:new f},uSize:{value:v},uDecay:{value:1}},depthTest:!1,depthWrite:!1})),this.pass.frustumCulled=!1,this.passScene=new l,this.passScene.add(this.pass),this.passCam=new n,S.uWetC.value.w=1}_drawGround(e,t){let n=this.renderer,r=[];this.cam.position.set(e,1e3,t),this.cam.lookAt(e,0,t),this.cam.updateMatrixWorld(),this.terrain.traverse(e=>{e.isMesh&&(r.push([e,e.material]),e.material=this.heightMat)});let a=n.getRenderTarget(),o=n.getClearColor(new i),s=n.getClearAlpha();n.setRenderTarget(this.ground),n.setClearColor(0,1),n.clear(),n.render(this.terrain,this.cam),n.setRenderTarget(a),n.setClearColor(o,s);for(let[e,t]of r)e.material=t}update(e,t){let n=Math.round(t.x/b)*b,r=Math.round(t.z/b)*b,i=this.pass.material.uniforms;i.uShift.value.set(0,0),this.center&&this.center.x===n&&this.center.z===r||(this.center?i.uShift.value.set((n-this.center.x)/v,-(r-this.center.z)/v):i.uShift.value.set(10,10),this.center={x:n,z:r},this._drawGround(n,r)),i.uCenter.value.set(n,r),i.uDecay.value=Math.exp(-Math.min(e,.25)/x);let a=this.wet[this.cur],o=this.wet[1-this.cur];i.uPrev.value=a.texture;let s=this.renderer,c=s.getRenderTarget();s.setRenderTarget(o),s.render(this.passScene,this.passCam),s.setRenderTarget(c),this.cur=1-this.cur,S.uWetT.value=o.texture,S.uWetC.value.set(n,r,v,1)}dispose(){for(let e of[...this.wet,this.ground])e.dispose();this.pass.geometry.dispose(),this.pass.material.dispose(),this.heightMat.dispose(),S.uWetC.value.w=0}},T={uWet:{value:0},uWetSandC:{value:new i(`#d6bc8c`)}},E=`
uniform float uWet;
uniform vec3 uWetSandC;
uniform sampler2D uWetT;
uniform vec4 uWetC;
${_}
float wsH(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wsN(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(wsH(i), wsH(i + vec2(1.0, 0.0)), f.x), mix(wsH(i + vec2(0.0, 1.0)), wsH(i + vec2(1.0, 1.0)), f.x), f.y);
}
`,D=`
  float wetK = 0.0;
  if (uWet > 0.0) {
    vec3 wp = vWorldPosCS;
    vec4 sf = shoreAt(wp.xz);
    float gentle = gentleOf(sf), u = sf.y;
    float w = 2.0 + 2.5 * wsN(wp.xz * 0.06) + 0.8 * (wsN(wp.xz * 0.4 + 9.0) - 0.5);
    float line = SHORE_IN * gentle;
    float wetG = smoothstep(-w - 2.5, -w + 1.0, u);
    float bare = (1.0 - smoothstep(line + 25.0, line + 45.0, u)) * mix(1.0 - smoothstep(-0.02, 0.0, wp.y), smoothstep(-7.0, 3.0, u) * 0.8, gentle) * smoothstep(-1.2, -0.7, wp.y);
    diffuseColor.rgb = mix(diffuseColor.rgb, uWetSandC, bare);
    float wetS = (1.0 - smoothstep(0.08, 0.16, wp.y)) * smoothstep(-0.35, -0.05, wp.y);
    float wet = max(wetG * gentle, wetS * (1.0 - gentle)) * max(smoothstep(-0.25, -0.03, wp.y), bare) * uWet;
    float fresh = smoothstep(line - 2.0, line, u) * gentle;
    float near = smoothstep(-w, 0.0, u);
    vec3 wc = diffuseColor.rgb * mix(vec3(0.9, 0.88, 0.85), vec3(0.76, 0.72, 0.66), max(near, fresh));
    wc *= 0.96 + 0.08 * wsN(wp.xz * 1.7 - 3.0);
    diffuseColor.rgb = mix(diffuseColor.rgb, wc, wet);
    wetK = wet * (0.6 + 0.4 * fresh);
    if (uWetC.w > 0.0) {
      vec2 tu = vec2((wp.x - uWetC.x) / uWetC.z + 0.5, 0.5 - (wp.z - uWetC.y) / uWetC.z);
      vec2 te = min(tu, 1.0 - tu);
      float tr = texture2D(uWetT, tu).r * smoothstep(0.0, 0.08, min(te.x, te.y)) * uWet;
      tr = smoothstep(0.03, 0.55, tr);
      if (tr > 0.0) {
        vec3 tc = diffuseColor.rgb * vec3(0.6, 0.56, 0.5) * (0.96 + 0.08 * wsN(wp.xz * 2.3 + 5.0));
        diffuseColor.rgb = mix(diffuseColor.rgb, tc, tr * (1.0 - wet * 0.5));
        wetK = max(wetK, tr);
      }
    }
  }
`,O=`
  if (wetK > 0.0) {
    float fr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 4.0);
    outgoingLight *= 1.0 + wetK * (0.15 + 1.1 * fr);
  }
`;function k(e){if(e.userData.wetPatched)return;let t=e.onBeforeCompile,n=e.customProgramCacheKey?.()??``;e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.uniforms.uWet=T.uWet,n.uniforms.uWetSandC=T.uWetSandC,Object.assign(n.uniforms,h),n.uniforms.uWetT=S.uWetT,n.uniforms.uWetC=S.uWetC,n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
#ifdef WET_SAND
`+E+`
#endif`).replace(`#include <emissivemap_fragment>`,`#ifdef WET_SAND
`+D+`
#endif
#include <emissivemap_fragment>`).replace(`#include <opaque_fragment>`,`#ifdef WET_SAND
`+O+`
#endif
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>n+`|wet-sand`,e.userData.wetPatched=!0}var A=null;function j(e){let t=e.scene.getObjectByName(`terrain`)?.children[0]?.material;t&&k(t),A={ctx:e,mat:t,wet:-1,trail:null},M(0)}function M(e=0){if(!A)return;let{ctx:t,mat:n}=A,r=+!!t.layers?.has(`wetSand`);n&&r!==A.wet&&(n.defines??={},r?n.defines.WET_SAND=``:delete n.defines.WET_SAND,n.needsUpdate=!0,A.wet=r),r&&!A.trail&&t.renderer&&t.water&&N(t)&&(A.trail=new w(t.renderer,N(t),t.water)),!r&&A.trail&&(A.trail.dispose(),A.trail=null),A.trail&&e>0&&A.trail.update(e,t.camera.position),T.uWet.value=r}var N=e=>e.scene.getObjectByName(`terrain`);function P(){A&&=(A.trail?.dispose(),A.mat?.defines&&(delete A.mat.defines.WET_SAND,A.mat.needsUpdate=!0),null)}globalThis.__shore=()=>A;export{j as shoreEnter,P as shoreExit,M as shoreUpdate};