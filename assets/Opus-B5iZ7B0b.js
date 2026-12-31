import{A as e,Fr as t,Rn as n,U as r,V as i,ir as a,j as o,no as s,qa as c,ro as l,ta as u,tr as d,ut as f}from"./three.core-BF58tRDi.js";import{a as p,o as m}from"./WaterSSR-Dv6ntlUF.js";import{C as h}from"./main-YWONEENj.js";import{F as g,it as _,ot as v}from"./Terrain-C2usaZp6.js";import{o as y}from"./SoftWorld-DDYPhDI9.js";var b={uniforms:{tDiffuse:{value:null},tDepth:{value:null},uNear:{value:.3},uFar:{value:11e3},uProjInv:{value:new a},uCamWorld:{value:new a},uCam:{value:new l},uAlt:{value:1},uStroke:{value:1.9},uSkyPaint:{value:1},uAir:{value:.62},uAirMid:{value:new r},uAirFar:{value:new r},uAirSun:{value:new r},uSunDir:{value:new l(0,1,0)},uGlobeR:{value:0},uMist:{value:new s(6e-4,.06)}},vertexShader:`varying vec2 vUv; varying vec3 vRay; uniform mat4 uProjInv, uCamWorld;
    void main(){ vUv = uv; vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, 1.0, 1.0); vRay = mat3(uCamWorld) * (v.xyz / -v.z); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse, tDepth;
    uniform float uNear, uFar, uAlt, uStroke, uSkyPaint, uAir, uGlobeR;
    uniform vec3 uCam, uAirMid, uAirFar, uAirSun, uSunDir;
    uniform vec2 uMist;
    varying vec2 vUv; varying vec3 vRay;
    float viewZ(float d) { return uNear * uFar / (uFar - d * (uFar - uNear)); }
    vec3 tap(vec2 o) { vec3 c = textureLod(tDiffuse, vUv + o, 0.0).rgb; return c / (1.0 + max(c.r, max(c.g, c.b))); }
    const vec3 LUM = vec3(0.3, 0.59, 0.11);
    void sector(vec3 a, vec3 b, vec3 c, vec3 e, inout vec3 acc, inout float ws) {
      vec3 m = (a + b + c + e) * 0.25;
      vec4 l = vec4(dot(a, LUM), dot(b, LUM), dot(c, LUM), dot(e, LUM)) - dot(m, LUM);
      float v = dot(l, l) * 0.25, w = 1.0 / (1e-5 + v * v * 4e3 + v * 0.02);
      acc += m * w; ws += w;
    }
    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      float d = texture2D(tDepth, vUv).x;
      bool sky = d >= 0.999999;
      float z = sky ? uFar : viewZ(d);
      vec2 size = vec2(textureSize(tDiffuse, 0)), px = 1.0 / size;
      vec3 col = base.rgb;
#ifdef STROKE
      float k = sky ? uSkyPaint : smoothstep(2.0, 14.0, z);
      if (k > 0.02) {
        float r = uStroke * size.y / 1080.0 * (sky ? 1.0 : mix(0.55, 1.0, smoothstep(5.0, 60.0, z)) * mix(1.0, 0.62, smoothstep(700.0, 3000.0, z)));
        vec2 a = vec2(0.94, 0.34) * r * 1.69 * px, b = vec2(-0.34, 0.94) * r * 1.15 * px;
        vec3 acc = vec3(0.0); float ws = 0.0;
        vec3 c0 = base.rgb / (1.0 + max(base.r, max(base.g, base.b))), n = tap(b), s = tap(-b), e = tap(a), w = tap(-a);
        sector(c0, n, e, tap(a + b), acc, ws); sector(c0, n, w, tap(b - a), acc, ws);
        sector(c0, s, e, tap(a - b), acc, ws); sector(c0, s, w, tap(-a - b), acc, ws);
        acc /= ws;
        col = mix(col, acc / max(1.0 - max(acc.r, max(acc.g, acc.b)), 0.02), k);
      }
#else
      float soft = sky ? 0.0 : smoothstep(220.0, 1900.0, z / uAlt);
      if (soft > 0.02) {
        vec2 r = soft * 1.7 * size.y / 1080.0 * px; vec3 acc = col; float ws = 1.0;
        for (int i = 0; i < 3; i++) {
          vec2 o = r * (i == 0 ? vec2(0.92, 0.38) : i == 1 ? vec2(-0.79, 0.61) : vec2(-0.13, -0.99));
          float w = smoothstep(150.0, 400.0, viewZ(texture2D(tDepth, vUv + o).x) / uAlt);
          acc += texture2D(tDiffuse, vUv + o).rgb * w; ws += w;
        }
        col = acc / ws;
      }
#endif
      if (!sky) {
        float rl = length(vRay), dist = z * rl; vec3 dir = vRay / rl, ray = vRay * z;
        float q = dist / uAlt;
        float toward = max(dot(dir, uSunDir) * 0.5 + 0.5, 0.0); toward *= toward * toward; toward *= toward;
        vec3 air = mix(uAirMid, uAirFar, smoothstep(700.0, 4200.0, q));
        air = mix(air, uAirSun, toward * 0.75);
        float t = (1.0 - exp(-(q / 2100.0) * sqrt(sqrt(q / 2100.0)))) * uAir;
        float y1 = uGlobeR > 0.0 ? length(ray + vec3(0.0, uCam.y + uGlobeR, 0.0)) - uGlobeR : uCam.y + ray.y;
        float h0 = max(uCam.y, 0.0), h1 = max(y1, 0.0), dh = h1 - h0;
        float I = uMist.x * dist * (abs(dh) > 0.05 ? (exp(-uMist.y * h0) - exp(-uMist.y * h1)) / (uMist.y * dh) : exp(-uMist.y * h0));
        t = 1.0 - (1.0 - t) * exp(-max(I, 0.0) * smoothstep(60.0, 600.0, dist));
        col = mix(col, air, t);
      }
      gl_FragColor = vec4(clamp(col, 0.0, 24.0), base.a);
    }`},x=class extends m{constructor(e,{stroke:t=!1}={}){super(),this.stroke=t,this.camera=e,this.quad=new p(new u({...b,uniforms:c.clone(b.uniforms),defines:t?{STROKE:``}:{},depthTest:!1,depthWrite:!1})),this.uniforms=this.quad.material.uniforms}render(e,t,n){let r=this.uniforms,i=this.camera;r.tDiffuse.value=n.texture,r.tDepth.value=n.depthTexture,r.uNear.value=i.near,r.uFar.value=i.far,r.uProjInv.value.copy(i.projectionMatrixInverse),r.uCamWorld.value.copy(i.matrixWorld),r.uCam.value.setFromMatrixPosition(i.matrixWorld),r.uAlt.value=h(r.uCam.value.y),r.uGlobeR.value=_.on?_.C.value[2]:0,e.setRenderTarget(this.renderToScreen?null:t),this.quad.render(e)}dispose(){this.quad.material.dispose(),this.quad.dispose()}},S=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,C=e=>e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055,w=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},T=(e,t,n)=>{let r=Math.abs((e-t+540)%360-180);return r>=n?0:.5+.5*Math.cos(r/n*Math.PI)},E=(e,t)=>(n,r,i)=>{n=S(n),r=S(r),i=S(i);let a=Math.cbrt(.4122214708*n+.5363325363*r+.0514459929*i),o=Math.cbrt(.2119034982*n+.6806995451*r+.1073969566*i),s=Math.cbrt(.0883024619*n+.2817188376*r+.6299787005*i),c=.2104542553*a+.793617785*o-.0040720468*s,l=1.9779984951*a-2.428592205*o+.4505937099*s,u=.0259040371*a+.7827717662*o-.808675766*s,[d,f]=e(c,Math.hypot(l,u),(Math.atan2(u,l)*180/Math.PI+360)%360),[p,m,h]=t(c,d*Math.cos(f*Math.PI/180),d*Math.sin(f*Math.PI/180)),g=(p+.3963377774*m+.2158037573*h)**3,_=(p-.1055613458*m-.0638541728*h)**3,v=(p-.0894841775*m-1.291485548*h)**3;return[4.0767416621*g-3.3077115913*_+.2309699292*v,-1.2684380046*g+2.6097574011*_-.3413193965*v,-.0041960863*g-.7034186147*_+1.707614701*v].map(e=>C(Math.min(1,Math.max(0,e))))},D=(e,t)=>e>t*.7?t*.7+t*.45*(1-Math.exp(-(e-t*.7)/(t*.45))):e,O=E((e,t,n)=>{let r=T(n,138,46),i=w(.35,.75,e);n+=r*(16*(1-i)-26*i),t*=1-r*.34;let a=T(n,108,26);n-=a*13,t*=1-a*.12;let o=T(n,212,44);n+=o*17,t*=1-o*.1,t*=1-.2*T(n,88,26)*w(.45,.8,e),t*=1-.32*T(n,262,40)*(1-w(.2,.5,e));let s=.135+.06*T(n,38,50);return[D(t,s),n]},(e,t,n)=>{let r=1-w(.08,.5,e),i=w(.68,1,e);return t+=-.004*r+.003*i,n+=-.03*r+.012*i,e=.075+e*.918,e+=.035*Math.sin(Math.PI*Math.min(1,e))*(e-.45),[e,t,n]}),k=E((e,t,n)=>{let r=T(n,140,52)*(1-w(.06,.12,t));n+=r*34,t*=1-r*.5;let i=T(n,78,34);t*=1-i*.26;let a=T(n,210,46);return n+=a*16,t*=1-a*.12,t*=1-.46*T(n,256,46)*(1-w(.25,.6,e)),[D(t,.12+.09*T(n,36,46)),n]},(e,t,n)=>{let r=1-w(.08,.55,e),i=w(.35,.6,e)*(1-w(.76,.9,e)),a=w(.8,.96,e);return t+=-.006*r-.005*i+.004*a,n+=-.03*r-.016*i+.02*a,e=.07+e*.905,e+=.06*Math.sin(Math.PI*Math.min(1,e))*(e-.55),[e,t,n]});function A(e=O){let t=new Uint8Array(131072),r=0;for(let n=0;n<32;n++)for(let i=0;i<32;i++)for(let a=0;a<32;a++){let o=e(a/31,i/31,n/31);t[r++]=Math.round(o[0]*255),t[r++]=Math.round(o[1]*255),t[r++]=Math.round(o[2]*255),t[r++]=255}let a=new f(t,32,32,32);return a.minFilter=a.magFilter=n,a.wrapS=a.wrapT=a.wrapR=i,a.unpackAlignment=1,a.needsUpdate=!0,a}var j={summer:{keys:[[-14,`#071338`,`#12285c`,`#2a4a82`,`#000000`,0,`#4a6cc0`,`#1c2238`,.52,.3,`#22335c`,`#1c2f58`],[-11,`#0a1a46`,`#1a3670`,`#3d5c92`,`#000000`,0,`#5274c4`,`#222840`,.56,.34,`#2b3f6c`,`#243a68`],[-8,`#122a5e`,`#31508e`,`#96707a`,`#000000`,0,`#6280c8`,`#30304a`,.64,.42,`#4c5a88`,`#36497a`],[-3,`#1c3f7c`,`#5672a4`,`#ff7a3c`,`#ff4a14`,.45,`#8298d2`,`#58464a`,.78,.58,`#ff8a5e`,`#5468a0`],[1,`#264f92`,`#7e93b8`,`#ff9246`,`#ff6420`,1.4,`#96acde`,`#7a5c4a`,.96,.74,`#ffa274`,`#7284b2`],[5,`#2e62a4`,`#93adc6`,`#ffb868`,`#ff9440`,2.1,`#a2b8e4`,`#8a6a4c`,1,.84,`#f0b68c`,`#94a2c4`],[13,`#2c68ac`,`#84b0cc`,`#ffdca6`,`#ffcf8c`,2.6,`#a0bcec`,`#8a6e4c`,.92,.95,`#f8e4ca`,`#c4cce0`],[30,`#2560a8`,`#78acce`,`#f6e6c6`,`#ffe6bc`,2.85,`#a4c2f0`,`#8a7250`,.9,1,`#fffaf0`,`#d6dcec`]],lut:O,water:{uDeep:`#123a6a`,uMid:`#24688c`,uShallow:`#6fb3a4`,uFoam:`#f6efe0`},summer:!0,lit:`1.05, 1.0, 0.92`,dark:`0.7, 0.94, 1.62`,mist:1,air:1,tint:[1,.8,.7],bloom:{strength:.3,radius:.7,threshold:.95},vignette:.24},winter:{keys:[[-14,`#060f30`,`#0f2656`,`#26487c`,`#000000`,0,`#4a70b4`,`#33507a`,.38,.3,`#26406e`,`#1c3562`],[-11,`#0a1940`,`#18366c`,`#3a5a90`,`#000000`,0,`#5279bc`,`#3a5680`,.42,.34,`#304a7a`,`#26406e`],[-8,`#142c60`,`#3a5c98`,`#a8809c`,`#000000`,0,`#6c8cca`,`#4a5f8c`,.52,.42,`#586a9a`,`#3c5288`],[-3,`#21498a`,`#7088b6`,`#f7977f`,`#ff6c42`,.42,`#8ea6da`,`#7d86ac`,.68,.58,`#f0a096`,`#6c80b2`],[1,`#2c5e9e`,`#94a8ca`,`#fbb096`,`#ff8c56`,1.25,`#9cb4e2`,`#8e9cc2`,.78,.74,`#f6bca8`,`#8c9cc6`],[5,`#3872ac`,`#a8bfd6`,`#fccfae`,`#ffa468`,2,`#9cb6e6`,`#98a6ca`,.74,.84,`#f8d2be`,`#aabad8`],[13,`#2f70ae`,`#90b8d6`,`#f6e4d2`,`#ffcc94`,2.65,`#98b8ea`,`#a6b2cc`,.7,.95,`#f8ece2`,`#c8d4e8`],[30,`#2868ac`,`#7eb2d8`,`#ece9e4`,`#ffdcac`,2.9,`#9abcee`,`#acb8cf`,.72,1,`#f8f8f8`,`#d8e2f0`]],lut:k,water:{},summer:!1,lit:`1.03, 1.0, 0.95`,dark:`0.78, 0.95, 1.34`,mist:.55,air:.9,tint:[1,1,1],bloom:{strength:.24,radius:.7,threshold:1},vignette:.22}},M={value:1},N=!1,P={value:0},F={value:new l(0,0,.3)},I=`
uniform vec3 uOpWind;
float opWave(vec2 p) {
  return smoothstep(0.56, 0.86, sdN((p - uOpWind.xy) * 0.028)) * uOpWind.z;
}`,L=`
vec3 opGround(vec3 wp, vec3 nW, vec3 c) {
  float d = length(wp - cameraPosition), g = c.g / max(c.r, 1e-3);
  float flat_ = smoothstep(0.7, 0.88, nW.y), dry = smoothstep(0.3, 0.45, c.b / max(c.r, 1e-3));
  float f1 = sdN(wp.xz * 0.0085 + 3.1), f2 = sdN(wp.xz * 0.019 - 11.7), f3 = sdN(wp.xz * 0.031 + 40.3);
  float meadow = flat_ * (1.0 - dry);
  vec3 q = mix(c, c * vec3(1.75, 1.12, 0.95), smoothstep(1.1, 1.5, g) * smoothstep(0.35, 0.65, f3 * 0.6 + f2 * 0.4));
  q = mix(q, c * vec3(1.22, 1.0, 0.74), smoothstep(0.46, 0.68, f1) * 0.75);
  q = mix(q, c * vec3(0.7, 0.94, 1.75), smoothstep(0.44, 0.66, f2) * 0.8);
  q = mix(q, c * vec3(1.2, 0.76, 1.45), smoothstep(0.58, 0.76, f3) * 0.65);
  c = mix(c, q, meadow);
  float near = 1.0 - smoothstep(90.0, 420.0, d), fine = 1.0 - smoothstep(14.0, 80.0, d);
  near *= mix(0.35, 1.0, flat_);
  if (near > 0.0) c *= 1.0 + near * (sdN(wp.xz * 0.16 + 19.0) - 0.5) * vec3(0.3, 0.05, -0.42) * meadow;
#ifdef OP_STROKE
  if (near > 0.0) {
    vec2 bend = vec2(sdN(wp.xz * 0.09), sdN(wp.xz * 0.09 + 31.0)) * 4.0;
    vec2 p1 = vec2(dot(wp.xz, vec2(0.93, 0.37)), dot(wp.xz, vec2(-0.37, 0.93)) + wp.y * 1.3) + bend;
    vec2 p2 = vec2(dot(wp.xz, vec2(0.34, -0.94)), dot(wp.xz, vec2(0.94, 0.34)) - wp.y * 1.3) + bend.yx;
    float dir = smoothstep(0.4, 0.6, sdN(wp.xz * 0.05 + 77.0));
    float a = mix(sdN(p1 * vec2(0.2, 0.55)), sdN(p2 * vec2(0.2, 0.55)), dir);
    a = smoothstep(0.3, 0.7, a) * 0.45 + a * 0.55 - 0.5;
    c *= 1.0 + near * a * vec3(0.2, 0.12, -0.14) * mix(1.0, 0.6, dry);
    if (fine > 0.0) {
      float b = mix(sdN(p1 * vec2(0.9, 3.1)), sdN(p2 * vec2(0.9, 3.1)), dir);
      b = smoothstep(0.3, 0.7, b) * 0.5 + b * 0.5 - 0.5;
      c *= 1.0 + fine * b * vec3(0.24, 0.17, -0.06);
    }
  }
#endif
  float w = opWave(wp.xz) * meadow * (1.0 - smoothstep(500.0, 1500.0, d));
  return c * (1.0 + w * vec3(0.42, 0.38, 0.26));
}`;function R(e,t,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey,a=!0,o=(t,i)=>{r.call(e,t,i),a&&n(t)},s=()=>i.call(e)+(a?t:``);return e.onBeforeCompile=o,e.customProgramCacheKey=s,e.needsUpdate=!0,()=>{a=!1,e.onBeforeCompile===o&&(e.onBeforeCompile=r),e.customProgramCacheKey===s&&(e.customProgramCacheKey=i),e.needsUpdate=!0}}var z=()=>Object.assign(v,{uOpWind:F,uOpSat:M,uSoftNoise:y()}),B=e=>Object.assign(e.uniforms,{uOpWind:F,uSoftNoise:y()});function V(e){B(e),e.fragmentShader=e.fragmentShader.replace(`void main() {`,``+I+L+`
void main() {`).replace(`#include <alphamap_fragment>`,`diffuseColor.rgb = opGround(vWorldPosCS, normalize((vec4(vNormal, 0.0) * viewMatrix).xyz), diffuseColor.rgb);
#include <alphamap_fragment>`)}var H=e=>t=>{t.uniforms.uOpSat=M,t.fragmentShader.includes(`uOpSat`)||(t.fragmentShader=t.fragmentShader.replace(`void main() {`,`uniform float uOpSat;
void main() {`).replace(`#include <opaque_fragment>`,`{
    vec3 opL = vec3(0.3, 0.59, 0.11);
    float opD = dot(reflectedLight.directDiffuse, opL), opI = dot(reflectedLight.indirectDiffuse, opL) + 1e-4;
    float opS = 1.0 - smoothstep(0.1, 1.5, opD / opI);
    outgoingLight *= mix(vec3(${e.lit}), vec3(${e.dark}), opS);
    outgoingLight = mix(vec3(dot(outgoingLight, opL)), outgoingLight, uOpSat);
  }
  #include <opaque_fragment>`))};function U(e){B(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      varying float vOpW; uniform sampler2D uSoftNoise;
      float sdN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return textureLod(uSoftNoise, (i + f + 0.5) / 256.0, 0.0).r; }
      ${I}`).replace(`vWorldPosCS = (modelMatrix * wpCS).xyz;`,`vWorldPosCS = (modelMatrix * wpCS).xyz;
 vOpW = opWave(vWorldPosCS.xz);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vOpW;`).replace(`#include <alphamap_fragment>`,`float opH = clamp(vAlphaMapUv.y, 0.0, 1.0);
    diffuseColor.rgb *= mix(vec3(0.98), vec3(2.0, 1.9, 1.75), opH * opH) * (1.0 + clamp(vOpW, 0.0, 1.0) * vec3(0.5, 0.45, 0.3) * opH);
    #include <alphamap_fragment>`)}function W(e){let t=e.material,n=t.fragmentShader;t.uniforms.uSoftNoise=y(),t.uniforms.uOpCloud={value:new r(1,1,1)},t.uniforms.uOpT=P;let i=(e,t,n)=>(e.includes(t)||console.warn(`Опус: в шейдере неба нет места`,t),e.replace(t,n)),a=n;return a=i(a,`void main() {`,`uniform sampler2D uSoftNoise; uniform vec3 uOpCloud; uniform float uOpT;
          float sN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return textureLod(uSoftNoise, (i + f + 0.5) / 256.0, 0.0).r; }
          void main() {`),a=i(a,`float hh = (h + uHz.x) * uHz.y;`,`vec2 azO = normalize(vDir.xz + 1e-5);
            float wob = h < 0.5 ? (sN(azO * 3.0 + vec2(h * 7.0, 0.0)) * 0.6 + sN(vec2(azO.x * 9.0 + azO.y * 4.0, h * 46.0)) * 0.4 - 0.5) * smoothstep(0.5, 0.3, h) : 0.0;
            float hh = (h + uHz.x) * uHz.y + wob * 0.05 * smoothstep(0.0, 0.08, h);`),a=i(a,`float sunVis = 1.0, hzK = 0.0, hzL = 1.0;`,`if (h > 0.015 && uStorm < 0.99) {
              vec2 sp = vDir.xz / (max(h, 0.0) + 0.16);
              sp = vec2(sp.x * 0.86 + sp.y * 0.5, sp.y * 0.86 - sp.x * 0.5) + vec2(uOpT * 0.0016, 0.0);
              float body = sN(sp * vec2(0.55, 0.9) + 4.0);
              if (body > 0.2) {
              float str = sN(sp * vec2(1.1, 7.0) + body * 2.2) * 0.62 + sN(sp * vec2(2.6, 17.0) - 6.0) * 0.38;
              float ci = smoothstep(0.58, 0.9, str * 0.5 + body * 0.62) * smoothstep(0.015, 0.16, h) * (1.0 - uFogMix) * (1.0 - uStorm);
              c = mix(c, uOpCloud * (0.86 + 0.3 * pow(s, 6.0)), ci * 0.55);
              }
            }
            float sunVis = 1.0, hzK = 0.0, hzL = 1.0;`),t.fragmentShader=a,t.needsUpdate=!0,()=>{t.fragmentShader=n,t.needsUpdate=!0}}function G(n){let i=new Float32Array(1260),a=new Float32Array(420),s=7,c=()=>(s=s*16807%2147483647)/2147483647;for(let e=0;e<420;e++)i.set([c(),c(),c()],e*3),a[e]=c();let d=new o;d.setAttribute(`position`,new e(i,3)),d.setAttribute(`aK`,new e(a,1));let f=new u({transparent:!0,depthWrite:!1,uniforms:{uOff:{value:new l},uT:P,uPx:{value:1},uCol:{value:new r},uSunDir:{value:new l},uA:{value:1}},vertexShader:`
      attribute float aK; uniform vec3 uOff, uSunDir; uniform float uT, uPx; varying float vA;
      const vec3 B = vec3(44.0, 15.0, 44.0);
      void main() {
        vec3 q = position * B + uOff * (0.7 + 0.6 * aK);
        q += vec3(sin(uT * 0.7 + aK * 40.0), sin(uT * 0.9 + aK * 70.0) * 0.6, cos(uT * 0.6 + aK * 55.0)) * 0.6;
        vec3 rel = mod(q - cameraPosition, B) - B * 0.5;
        float d = length(rel);
        vec3 e = abs(rel) / (B * 0.5);
        float back = pow(max(dot(rel / d, uSunDir), 0.0), 3.0);
        vA = (1.0 - smoothstep(0.7, 1.0, max(e.x, max(e.y, e.z)))) * smoothstep(1.2, 3.5, d) * (0.28 + 0.72 * back) * (0.5 + 0.5 * aK);
        gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + rel, 1.0);
        gl_PointSize = max(1.5, uPx * (0.5 + aK * 0.7) / d);
      }`,fragmentShader:`
      uniform vec3 uCol; uniform float uA; varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.1, d) * vA * uA;
        if (a < 0.01) discard;
        gl_FragColor = vec4(uCol, a);
      }`}),p=new t(d,f);return p.frustumCulled=!1,p.renderOrder=3,p.name=`opus-motes`,n.add(p),p}var K=null,q=new r(1,1,1),J=new l,Y=d.smoothstep;function X(e,t){let n=e.getObjectByName(`terrain`)?.children[0]?.material,r=e.getObjectByName(`far-terrain`)?.material;for(let e of[n,r])e&&t.push(R(e,`|opus-g`,V));for(let n of[`grass`,`panicle`,`stipa`,`leymus`]){let r=e.getObjectByName(`flora-bio-`+n)?.material;r&&t.push(R(r,`|opus-t`,U))}}function Z(e,t=`summer`){$();let{scene:n,post:r,dayNight:i,sky:a,water:o,camera:s}=e,c=[],l=j[t];K={ctx:e,undo:c,look:l},z(),i.setKeys(l.keys),c.push(()=>i.setKeys(null)),l.summer&&X(n,c),Q(),K.rescan=[3,10],a?.dome&&c.push(W(a.dome));let u=a?.meshClouds?.puffs?.mat;if(u){let e=u.fragmentShader;u.fragmentShader=e.replace(`uStorm * 0.55`,`max(uStorm * 0.55, 0.72)`),u.needsUpdate=!0,c.push(()=>(u.fragmentShader=e,u.needsUpdate=!0))}e.fog&&c.push(()=>e.fog.tint.setRGB(1,1,1));for(let[e,t]of Object.entries(l.water)){let n=o?.uniforms?.[e]?.value;if(!n?.isColor)continue;let r=n.clone();n.set(t),c.push(()=>n.copy(r))}if(l.summer&&(K.motes=G(n),c.push(()=>{n.remove(K.motes),K.motes.geometry.dispose(),K.motes.material.dispose()})),r){K.paint=new x(s,{stroke:N}),K.lut=A(l.lut),r.setPaint(K.paint,K.lut);let e=r.bloom,t={strength:e.strength,radius:e.radius,threshold:e.threshold},n=r.grade.uniforms.uVignette.value;Object.assign(e,l.bloom),r.grade.uniforms.uVignette.value=l.vignette,c.push(()=>{r.setPaint(null),Object.assign(e,t),r.grade.uniforms.uVignette.value=n,K.paint.dispose(),K.lut.dispose()})}}function Q(){K.shaded??=new Set,K.ctx.scene.traverse(e=>{if(e.isMesh&&e.name!==`place-label`)for(let t of[].concat(e.material))!t?.isMeshLambertMaterial||K.shaded.has(t)||t.userData.winterGround||(K.shaded.add(t),K.undo.push(R(t,K.look.summer?`|opus-s`:`|opus-w`,H(K.look))))})}function $(){if(K){for(let e of K.undo.reverse())e();K=null}}function ee(e){if(!K)return;let{dayNight:t,sky:n,storm:r,scene:i,renderer:a,post:o}=K.ctx,s=t.colors;P.value=(P.value+e)%36e3;let c=K.look.summer?0:Math.min(1,r?.state?.s??0);K.ctx.fog?.tint.setRGB(K.look.tint[0]-.17*c,K.look.tint[1]-.08*c,K.look.tint[2]+.03*c),K.t=(K.t??0)+e,K.rescan.length&&K.t>K.rescan[0]&&(K.rescan.shift(),Q());let l=g.value,u=F.value,d=(3+4*l.z)*e,f=256/.028;u.x=(u.x+l.x*d)%f,u.y=(u.y+l.y*d)%f,u.z+=(Math.min(1,.25+l.z*1.4)*(1-.7*t.night)-u.z)*(1-Math.exp(-e/2));let p=t.elevation,m=1-Y(p,4,24),h=1-t.night,v=r?.state?.cover??0;if(_.on&&s.horizon.lerp(s.skyMid,.65*(1-m)),n?.dome.material.uniforms.uOpCloud&&n.dome.material.uniforms.uOpCloud.value.copy(s.cloud).lerp(s.horizon,.35*m),M.value=o?.enabled?1:.76,K.paint){let e=K.paint.uniforms;e.uSunDir.value.copy(p>-6||!t.moonUp?t.sunDir:t.moonDir);let n=i.fog.color;e.uAirFar.value.copy(n).lerp(s.horizon,.45*m*h),e.uAirMid.value.copy(s.hemiSky).multiply(s.skyMid).multiplyScalar(.9).lerp(n,Math.max(.22,Math.min(1,v*1.2))),e.uAirSun.value.copy(s.horizon).lerp(s.sun,.25*h).multiplyScalar(.9+.35*m*h).lerp(n,Math.max(t.night,v)),e.uMist.value.set((22e-5+.0011*m*(.4+.6*h))*(1-.5*v)*K.look.mist,.05),e.uAir.value=(.6-.12*t.night)*K.look.air,e.uSkyPaint.value=1-Y(t.night,.15,.6)}if(!K.motes)return;let y=K.motes.material.uniforms;J.x+=l.x*l.z*16*e,J.z+=l.y*l.z*16*e,J.y+=e*.12,y.uOff.value.copy(J),y.uSunDir.value.copy(t.sunDir),y.uPx.value=a.getDrawingBufferSize(te).y*.05,y.uCol.value.copy(s.sun).lerp(q,.25).multiplyScalar(1.1),y.uA.value=.85*h*Y(p,-4,3)*(1-v),K.motes.visible=y.uA.value>.01}var te=new s;export{Z as opusEnter,$ as opusExit,ee as opusUpdate};