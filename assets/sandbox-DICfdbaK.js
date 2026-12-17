const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./BookBoxes-DeIsSWsS.js","./achievements-CLJcEuwb.js","./main-DUOSc6Nr.js","./modulepreload-polyfill-P2Xu9kJm.js","./places-4y_d2DF6.js","./main-Be0cfIBL.css","./SoftWorld-Da5h7wsr.js","./StylizedFlora-AwusPocb.js","./RockLook-CfNkB0cg.js"])))=>i.map(i=>d[i]);
import{$ as e,Gt as t,J as n,K as r,Q as i,ft as a,gn as o,hn as s,xt as c}from"./achievements-CLJcEuwb.js";import{BASE_FEATURES as l}from"./base-C5oUMk5b.js";import{t as u}from"./common-B09INE7N.js";import{f as d,p as f}from"./main-DUOSc6Nr.js";var p={uWet:{value:new s},uWetSandC:{value:new n(`#d6bc8c`)},uShoreF:{value:null},uShoreB:{value:new o(2,2,1,1)}};function m(n){let{cols:s,rows:l,heights:u}=n,d=(s-1)*2+1,f=(l-1)*2+1,p=d*f,m=new Float32Array(p);for(let e=0;e<f;e++){let t=Math.min(l-2,Math.floor(e/2)),n=e/2-t;for(let r=0;r<d;r++){let i=Math.min(s-2,Math.floor(r/2)),a=r/2-i,o=u[t*s+i],c=u[t*s+i+1],l=u[(t+1)*s+i],f=u[(t+1)*s+i+1];m[e*d+r]=a+n<=1?o+a*(c-o)+n*(l-o):f+(1-a)*(l-f)+(1-n)*(c-f)}}let h=new Float32Array(p).fill(1e6);for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=e*d+t,r=m[n];for(let[i,a]of[[1,0],[-1,0],[0,1],[0,-1]]){let o=t+i,s=e+a;if(o<0||s<0||o>=d||s>=f)continue;let c=m[s*d+o];r<0!=c<0&&(h[n]=Math.min(h[n],Math.abs(r)/(Math.abs(r)+Math.abs(c))))}}let g=Math.SQRT2;for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=e*d+t,r=h[n];t>0&&(r=Math.min(r,h[n-1]+1)),e>0&&(r=Math.min(r,h[n-d]+1),t>0&&(r=Math.min(r,h[n-d-1]+g)),t<d-1&&(r=Math.min(r,h[n-d+1]+g))),h[n]=r}for(let e=f-1;e>=0;e--)for(let t=d-1;t>=0;t--){let n=e*d+t,r=h[n];t<d-1&&(r=Math.min(r,h[n+1]+1)),e<f-1&&(r=Math.min(r,h[n+d]+1),t<d-1&&(r=Math.min(r,h[n+d+1]+g)),t>0&&(r=Math.min(r,h[n+d-1]+g))),h[n]=r}let _=(n.cellX+n.cellZ)/2/2,v=new Float32Array(p),y=new Float32Array(p),b=new Float32Array(p);for(let e=0;e<p;e++)v[e]=Math.max(-60,Math.min(60,h[e]*_))*(m[e]<0?1:-1),y[e]=Math.max(0,Math.min(4,m[e]));let x=(e,t,n)=>{for(let r=0;r<f;r++)for(let i=0;i<d;i++){let a=0;for(let t=-2;t<=2;t++){let o=n?i+t:i,s=n?r:r+t;o>=0&&s>=0&&o<d&&s<f&&(a=Math.max(a,e[s*d+o]))}t[r*d+i]=a}};x(y,b,!0),x(b,y,!1);let S=e=>{for(let t of[!0,!1]){for(let n=0;n<f;n++)for(let r=0;r<d;r++){let i=0,a=0;for(let o=-2;o<=2;o++){let s=t?r+o:r,c=t?n:n+o;s>=0&&c>=0&&s<d&&c<f&&(i+=e[c*d+s],a++)}b[n*d+r]=i/a}e.set(b)}};S(v),S(v),S(y);let C=new Uint16Array(p*2);for(let t=0;t<p;t++)C[t*2]=e.toHalfFloat(v[t]),C[t*2+1]=e.toHalfFloat(y[t]/4);let w=new i(C,d,f,t,a);return w.magFilter=w.minFilter=c,w.wrapS=w.wrapT=r,w.needsUpdate=!0,{tex:w,box:new o(d,f,n.width,n.depth)}}var h=`
uniform vec3 uWet, uWetSandC;
uniform sampler2D uShoreF;
uniform vec4 uShoreB;
${d}
float wsH(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wsN(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(wsH(i), wsH(i + vec2(1.0, 0.0)), f.x), mix(wsH(i + vec2(0.0, 1.0)), wsH(i + vec2(1.0, 1.0)), f.x), f.y);
}
`,g=`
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
  }
`,_=`
  if (wetK > 0.0) {
    float fr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 4.0);
    outgoingLight *= 1.0 + wetK * (0.15 + 1.1 * fr);
  }
`;function v(e){if(e.userData.wetPatched)return;let t=e.onBeforeCompile,n=e.customProgramCacheKey?.()??``;e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.uniforms.uWet=p.uWet,n.uniforms.uWetSandC=p.uWetSandC,n.uniforms.uShoreF=p.uShoreF,n.uniforms.uShoreB=p.uShoreB,n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
#ifdef WET_SAND
`+h+`
#endif`).replace(`#include <emissivemap_fragment>`,`#ifdef WET_SAND
`+g+`
#endif
#include <emissivemap_fragment>`).replace(`#include <opaque_fragment>`,`#ifdef WET_SAND
`+_+`
#endif
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>n+`|wet-sand`,e.userData.wetPatched=!0}var y=null;function b(e){let t=e.scene.getObjectByName(`terrain`)?.children[0]?.material;if(t&&v(t),!p.uShoreF.value&&e.hm){let t=m(e.hm);p.uShoreF.value=t.tex,p.uShoreB.value.copy(t.box)}y={ctx:e,mat:t,wet:-1,surf:-1},x()}function x(){if(!y)return;let{ctx:e,mat:t}=y,n=e.water?.uniforms,r=e.layers?.has(`softSurf`)&&e.quality?.()===`high`?1:0;r!==y.surf&&(e.water?.setSoftSurf?.(r,{tex:p.uShoreF.value,box:p.uShoreB.value}),y.surf=r);let i=+!!e.layers?.has(`wetSand`);t&&i!==y.wet&&(t.defines??={},i?t.defines.WET_SAND=``:delete t.defines.WET_SAND,t.needsUpdate=!0,y.wet=i),p.uWet.value.set(i,r?n?.uTime.value??0:0,n?.uWind?.value??0)}function S(){y&&=(y.ctx.water?.setSoftSurf?.(0),y.mat?.defines&&(delete y.mat.defines.WET_SAND,y.mat.needsUpdate=!0),null)}var C=[`photoMeta`,`rockLook`,`softSurf`,`wetSand`,`dynFlora`,`photoSector`,`stylizedFlora`,`treeSpring`,`trunkColliders`,`paintedBirch`,`spruceVolume`,`pineTufts`,`floraHier`,`paintedBushes`,`biomeFlora`,`pineBranches`,`noSoftBlur`,`paintedPines`,`softWorld`],w=null,T=null,E=null,D=null,O=null,k=null,A=null,j={id:`sandbox`,title:`Песочница`,access:`code`,features:new Set([...l,...C]),async enter(e){this.features.has(`bookboxes`)&&(w=await f(()=>import(`./BookBoxes-DeIsSWsS.js`),__vite__mapDeps([0,1,2,3,4,5]),import.meta.url),w.bookBoxesEnter(e)),this.features.has(`tent`)&&(T=await f(()=>import(`./main-DUOSc6Nr.js`).then(e=>e.t),__vite__mapDeps([2,3,1,4,5]),import.meta.url),T.tentEnter(e)),this.features.has(`softWorld`)&&(E=await f(()=>import(`./SoftWorld-Da5h7wsr.js`),__vite__mapDeps([6,1,2,3,4,5]),import.meta.url),E.softWorldEnter(e)),this.features.has(`stylizedFlora`)&&(D=await f(()=>import(`./StylizedFlora-AwusPocb.js`),__vite__mapDeps([7,1,2,3,4,5]),import.meta.url),await D.stylizedFloraEnter(e)),this.features.has(`rockLook`)&&(k=await f(()=>import(`./RockLook-CfNkB0cg.js`),__vite__mapDeps([8,1,2,3,4,5]),import.meta.url),k.rockLookEnter(e)),this.features.has(`realClouds`)&&e.sky?.meshClouds?.setReal?.(!0),(this.features.has(`softSurf`)||this.features.has(`wetSand`))&&b(e),O=e.sky,A=u(e,`Песочница`)},exit(){k?.rockLookExit(),S(),w?.bookBoxesExit(),T?.tentExit(),D?.stylizedFloraExit(),E?.softWorldExit(),O?.meshClouds?.setReal?.(!1),O=null,A?.(),A=null},update(e){w?.bookBoxesUpdate(e),T?.tentUpdate(e),D?.stylizedFloraUpdate(e),E?.softWorldUpdate(e),k?.rockLookUpdate(e),x()}};export{C as SANDBOX_FEATURES,j as default};