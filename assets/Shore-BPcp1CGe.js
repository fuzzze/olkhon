import{$ as e,J as t,K as n,Q as r,St as i,bn as a,ft as o,qt as s,yn as c}from"./achievements-2hPrAUKt.js";import{f as l}from"./main-BAVCA8od.js";var u={uWet:{value:new c},uWetSandC:{value:new t(`#d6bc8c`)},uShoreF:{value:null},uShoreB:{value:new a(2,2,1,1)}};function d(t){let{cols:c,rows:l,heights:u}=t,d=(c-1)*2+1,f=(l-1)*2+1,p=d*f,m=new Float32Array(p);for(let e=0;e<f;e++){let t=Math.min(l-2,Math.floor(e/2)),n=e/2-t;for(let r=0;r<d;r++){let i=Math.min(c-2,Math.floor(r/2)),a=r/2-i,o=u[t*c+i],s=u[t*c+i+1],l=u[(t+1)*c+i],f=u[(t+1)*c+i+1];m[e*d+r]=a+n<=1?o+a*(s-o)+n*(l-o):f+(1-a)*(l-f)+(1-n)*(s-f)}}let h=new Float32Array(p).fill(1e6);for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=e*d+t,r=m[n];for(let[i,a]of[[1,0],[-1,0],[0,1],[0,-1]]){let o=t+i,s=e+a;if(o<0||s<0||o>=d||s>=f)continue;let c=m[s*d+o];r<0!=c<0&&(h[n]=Math.min(h[n],Math.abs(r)/(Math.abs(r)+Math.abs(c))))}}let g=Math.SQRT2;for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=e*d+t,r=h[n];t>0&&(r=Math.min(r,h[n-1]+1)),e>0&&(r=Math.min(r,h[n-d]+1),t>0&&(r=Math.min(r,h[n-d-1]+g)),t<d-1&&(r=Math.min(r,h[n-d+1]+g))),h[n]=r}for(let e=f-1;e>=0;e--)for(let t=d-1;t>=0;t--){let n=e*d+t,r=h[n];t<d-1&&(r=Math.min(r,h[n+1]+1)),e<f-1&&(r=Math.min(r,h[n+d]+1),t<d-1&&(r=Math.min(r,h[n+d+1]+g)),t>0&&(r=Math.min(r,h[n+d-1]+g))),h[n]=r}let _=(t.cellX+t.cellZ)/2/2,v=new Float32Array(p),y=new Float32Array(p),b=new Float32Array(p);for(let e=0;e<p;e++)v[e]=Math.max(-60,Math.min(60,h[e]*_))*(m[e]<0?1:-1),y[e]=Math.max(0,Math.min(4,m[e]));let x=(e,t,n)=>{for(let r=0;r<f;r++)for(let i=0;i<d;i++){let a=0;for(let t=-2;t<=2;t++){let o=n?i+t:i,s=n?r:r+t;o>=0&&s>=0&&o<d&&s<f&&(a=Math.max(a,e[s*d+o]))}t[r*d+i]=a}};x(y,b,!0),x(b,y,!1);let S=e=>{for(let t of[!0,!1]){for(let n=0;n<f;n++)for(let r=0;r<d;r++){let i=0,a=0;for(let o=-2;o<=2;o++){let s=t?r+o:r,c=t?n:n+o;s>=0&&c>=0&&s<d&&c<f&&(i+=e[c*d+s],a++)}b[n*d+r]=i/a}e.set(b)}};S(v),S(v),S(y);let C=new Uint16Array(p*2);for(let t=0;t<p;t++)C[t*2]=e.toHalfFloat(v[t]),C[t*2+1]=e.toHalfFloat(y[t]/4);let w=new r(C,d,f,s,o);return w.magFilter=w.minFilter=i,w.wrapS=w.wrapT=n,w.needsUpdate=!0,{tex:w,box:new a(d,f,t.width,t.depth)}}var f=`
uniform vec3 uWet, uWetSandC;
uniform sampler2D uShoreF;
uniform vec4 uShoreB;
${l}
float wsH(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wsN(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(wsH(i), wsH(i + vec2(1.0, 0.0)), f.x), mix(wsH(i + vec2(0.0, 1.0)), wsH(i + vec2(1.0, 1.0)), f.x), f.y);
}
`,p=`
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
`,m=`
  if (wetK > 0.0) {
    float fr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 4.0);
    outgoingLight *= 1.0 + wetK * (0.15 + 1.1 * fr);
  }
`;function h(e){if(e.userData.wetPatched)return;let t=e.onBeforeCompile,n=e.customProgramCacheKey?.()??``;e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.uniforms.uWet=u.uWet,n.uniforms.uWetSandC=u.uWetSandC,n.uniforms.uShoreF=u.uShoreF,n.uniforms.uShoreB=u.uShoreB,n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
#ifdef WET_SAND
`+f+`
#endif`).replace(`#include <emissivemap_fragment>`,`#ifdef WET_SAND
`+p+`
#endif
#include <emissivemap_fragment>`).replace(`#include <opaque_fragment>`,`#ifdef WET_SAND
`+m+`
#endif
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>n+`|wet-sand`,e.userData.wetPatched=!0}var g=null;function _(e){let t=e.scene.getObjectByName(`terrain`)?.children[0]?.material;if(t&&h(t),!u.uShoreF.value&&e.hm){let t=d(e.hm);u.uShoreF.value=t.tex,u.uShoreB.value.copy(t.box)}g={ctx:e,mat:t,wet:-1,surf:-1},v()}function v(){if(!g)return;let{ctx:e,mat:t}=g,n=e.water?.uniforms,r=e.layers?.has(`softSurf`)&&e.quality?.()===`high`?1:0;r!==g.surf&&(e.water?.setSoftSurf?.(r,{tex:u.uShoreF.value,box:u.uShoreB.value}),g.surf=r);let i=+!!e.layers?.has(`wetSand`);t&&i!==g.wet&&(t.defines??={},i?t.defines.WET_SAND=``:delete t.defines.WET_SAND,t.needsUpdate=!0,g.wet=i),u.uWet.value.set(i,r?n?.uTime.value??0:0,n?.uWind?.value??0)}function y(){g&&=(g.ctx.water?.setSoftSurf?.(0),g.mat?.defines&&(delete g.mat.defines.WET_SAND,g.mat.needsUpdate=!0),null)}export{d as buildShoreField,_ as shoreEnter,y as shoreExit,v as shoreUpdate};