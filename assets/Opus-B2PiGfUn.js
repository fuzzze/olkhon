import{A as e,Fr as t,Rn as n,U as r,V as i,ir as a,j as o,no as s,qa as c,ro as l,ta as u,tr as d,ut as f}from"./three.core-BF58tRDi.js";import{M as p,d as m,j as h,ut as g}from"./main-BksuFVRi.js";import{o as _}from"./SoftWorld-Cp9U9W8q.js";var v={uniforms:{tDiffuse:{value:null},tDepth:{value:null},uNear:{value:.3},uFar:{value:11e3},uProjInv:{value:new a},uCamWorld:{value:new a},uCam:{value:new l},uAlt:{value:1},uStroke:{value:1.9},uSkyPaint:{value:1},uInk:{value:.5},uInkColor:{value:new r(.32,.42,.78)},uAir:{value:.62},uAirMid:{value:new r},uAirFar:{value:new r},uAirSun:{value:new r},uSunDir:{value:new l(0,1,0)},uMist:{value:new s(6e-4,.06)}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse, tDepth;
    uniform float uNear, uFar, uAlt, uStroke, uSkyPaint, uInk, uAir;
    uniform mat4 uProjInv, uCamWorld;
    uniform vec3 uCam, uInkColor, uAirMid, uAirFar, uAirSun, uSunDir;
    uniform vec2 uMist;
    varying vec2 vUv;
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
        vec2 a = vec2(0.92, 0.38) * soft * 1.7 * size.y / 1080.0 * px, b = vec2(-a.y * size.y / size.x, a.x * size.x / size.y);
        vec3 acc = col; float ws = 1.0;
        for (int i = 0; i < 4; i++) {
          vec2 o = i == 0 ? a : i == 1 ? -a : i == 2 ? b : -b;
          float w = smoothstep(150.0, 400.0, viewZ(texture2D(tDepth, vUv + o).x) / uAlt);
          acc += texture2D(tDiffuse, vUv + o).rgb * w; ws += w;
        }
        col = acc / ws;
      }
#endif
      if (!sky) {
        vec4 v = uProjInv * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
        vec3 ray = (uCamWorld * vec4(v.xyz / v.w, 0.0)).xyz;
        float dist = length(ray); vec3 dir = ray / dist;
        float up = viewZ(texture2D(tDepth, vUv + vec2(0.0, 1.6 * size.y / 1080.0) * px).x);
        float ink = smoothstep(1.12, 1.9, up / z) * smoothstep(12.0, 120.0, z) * (1.0 - smoothstep(2500.0, 6000.0, z));
        col *= mix(vec3(1.0), uInkColor, ink * uInk);
        float q = dist / uAlt;
        float toward = pow(max(dot(dir, uSunDir) * 0.5 + 0.5, 0.0), 6.0);
        vec3 air = mix(uAirMid, uAirFar, smoothstep(700.0, 4200.0, q));
        air = mix(air, uAirSun, toward * 0.75);
        float t = (1.0 - exp(-pow(q / 2100.0, 1.35))) * uAir;
        float h0 = max(uCam.y, 0.0), h1 = max(uCam.y + ray.y, 0.0), dh = h1 - h0;
        float I = uMist.x * dist * (abs(dh) > 0.05 ? (exp(-uMist.y * h0) - exp(-uMist.y * h1)) / (uMist.y * dh) : exp(-uMist.y * h0));
        t = 1.0 - (1.0 - t) * exp(-max(I, 0.0) * smoothstep(60.0, 600.0, dist));
        col = mix(col, air, t);
      }
      gl_FragColor = vec4(clamp(col, 0.0, 24.0), base.a);
    }`},y=class extends p{constructor(e,{stroke:t=!1}={}){super(),this.stroke=t,this.camera=e,this.quad=new h(new u({...v,uniforms:c.clone(v.uniforms),defines:t?{STROKE:``}:{},depthTest:!1,depthWrite:!1})),this.uniforms=this.quad.material.uniforms}render(e,t,n){let r=this.uniforms,i=this.camera;r.tDiffuse.value=n.texture,r.tDepth.value=n.depthTexture,r.uNear.value=i.near,r.uFar.value=i.far,r.uProjInv.value.copy(i.projectionMatrixInverse),r.uCamWorld.value.copy(i.matrixWorld),r.uCam.value.setFromMatrixPosition(i.matrixWorld),r.uAlt.value=m(r.uCam.value.y),e.setRenderTarget(this.renderToScreen?null:t),this.quad.render(e)}dispose(){this.quad.material.dispose(),this.quad.dispose()}},b=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,x=e=>e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055,S=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},C=(e,t,n)=>{let r=Math.abs((e-t+540)%360-180);return r>=n?0:.5+.5*Math.cos(r/n*Math.PI)};function w(e,t,n){e=b(e),t=b(t),n=b(n);let r=Math.cbrt(.4122214708*e+.5363325363*t+.0514459929*n),i=Math.cbrt(.2119034982*e+.6806995451*t+.1073969566*n),a=Math.cbrt(.0883024619*e+.2817188376*t+.6299787005*n),o=.2104542553*r+.793617785*i-.0040720468*a,s=1.9779984951*r-2.428592205*i+.4505937099*a,c=.0259040371*r+.7827717662*i-.808675766*a,l=Math.hypot(s,c),u=Math.atan2(c,s)*180/Math.PI;u<0&&(u+=360);let d=C(u,138,46),f=S(.35,.75,o);u+=d*(16*(1-f)-26*f),l*=1-d*.34;let p=C(u,108,26);u-=p*13,l*=1-p*.12;let m=C(u,212,44);u+=m*17,l*=1-m*.1,l*=1-.2*C(u,88,26)*S(.45,.8,o),l*=1-.32*C(u,262,40)*(1-S(.2,.5,o));let h=.135+.06*C(u,38,50);l>h*.7&&(l=h*.7+h*.45*(1-Math.exp(-(l-h*.7)/(h*.45)))),s=l*Math.cos(u*Math.PI/180),c=l*Math.sin(u*Math.PI/180);let g=1-S(.08,.5,o),_=S(.68,1,o);s+=-.004*g+.003*_,c+=-.03*g+.012*_,o=.075+o*.918,o+=.035*Math.sin(Math.PI*Math.min(1,o))*(o-.45);let v=(o+.3963377774*s+.2158037573*c)**3,y=(o-.1055613458*s-.0638541728*c)**3,w=(o-.0894841775*s-1.291485548*c)**3;return[4.0767416621*v-3.3077115913*y+.2309699292*w,-1.2684380046*v+2.6097574011*y-.3413193965*w,-.0041960863*v-.7034186147*y+1.707614701*w].map(e=>x(Math.min(1,Math.max(0,e))))}function T(e=w){let t=new Uint8Array(131072),r=0;for(let n=0;n<32;n++)for(let i=0;i<32;i++)for(let a=0;a<32;a++){let o=e(a/31,i/31,n/31);t[r++]=Math.round(o[0]*255),t[r++]=Math.round(o[1]*255),t[r++]=Math.round(o[2]*255),t[r++]=255}let a=new f(t,32,32,32);return a.minFilter=a.magFilter=n,a.wrapS=a.wrapT=a.wrapR=i,a.unpackAlignment=1,a.needsUpdate=!0,a}var E=[[-14,`#071338`,`#12285c`,`#2a4a82`,`#000000`,0,`#4a6cc0`,`#1c2238`,.52,.3,`#22335c`,`#1c2f58`],[-11,`#0a1a46`,`#1a3670`,`#3d5c92`,`#000000`,0,`#5274c4`,`#222840`,.56,.34,`#2b3f6c`,`#243a68`],[-8,`#122a5e`,`#31508e`,`#96707a`,`#000000`,0,`#6280c8`,`#30304a`,.64,.42,`#4c5a88`,`#36497a`],[-3,`#1c3f7c`,`#5672a4`,`#ff7a3c`,`#ff4a14`,.45,`#8298d2`,`#58464a`,.78,.58,`#ff8a5e`,`#5468a0`],[1,`#264f92`,`#7e93b8`,`#ff9246`,`#ff6420`,1.4,`#96acde`,`#7a5c4a`,.96,.74,`#ffa274`,`#7284b2`],[5,`#2e62a4`,`#93adc6`,`#ffb868`,`#ff9440`,2.1,`#a2b8e4`,`#8a6a4c`,1,.84,`#f0b68c`,`#94a2c4`],[13,`#2c68ac`,`#84b0cc`,`#ffdca6`,`#ffcf8c`,2.6,`#a0bcec`,`#8a6e4c`,.92,.95,`#f8e4ca`,`#c4cce0`],[30,`#2560a8`,`#78acce`,`#f6e6c6`,`#ffe6bc`,2.85,`#a4c2f0`,`#8a7250`,.9,1,`#fffaf0`,`#d6dcec`]],D={uDeep:`#123a6a`,uMid:`#24688c`,uShallow:`#6fb3a4`,uFoam:`#f6efe0`},O={value:1},k=!1,A={value:0},j={value:new l(0,0,.3)},M=`
uniform vec3 uOpWind;
float opWave(vec2 p) {
  float s = sdN((p - uOpWind.xy) * 0.021) * 0.65 + sdN((p - uOpWind.xy) * 0.056 + 9.0) * 0.35;
  return smoothstep(0.52, 0.74, s) * uOpWind.z;
}`,N=`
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
}`;function P(e,t,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey,a=!0,o=(t,i)=>{r.call(e,t,i),a&&n(t)},s=()=>i.call(e)+(a?t:``);return e.onBeforeCompile=o,e.customProgramCacheKey=s,e.needsUpdate=!0,()=>{a=!1,e.onBeforeCompile===o&&(e.onBeforeCompile=r),e.customProgramCacheKey===s&&(e.customProgramCacheKey=i),e.needsUpdate=!0}}var F=e=>Object.assign(e.uniforms,{uOpWind:j,uSoftNoise:_()});function I(e){F(e),e.fragmentShader=e.fragmentShader.replace(`void main() {`,``+M+N+`
void main() {`).replace(`#include <alphamap_fragment>`,`diffuseColor.rgb = opGround(vWorldPosCS, normalize((vec4(vNormal, 0.0) * viewMatrix).xyz), diffuseColor.rgb);
#include <alphamap_fragment>`)}function L(e){e.uniforms.uOpSat=O,e.fragmentShader.includes(`uOpSat`)||(e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform float uOpSat;
void main() {`).replace(`#include <opaque_fragment>`,`{
    vec3 opL = vec3(0.3, 0.59, 0.11);
    float opD = dot(reflectedLight.directDiffuse, opL), opI = dot(reflectedLight.indirectDiffuse, opL) + 1e-4;
    float opS = 1.0 - smoothstep(0.1, 1.5, opD / opI);
    outgoingLight *= mix(vec3(1.05, 1.0, 0.92), vec3(0.7, 0.94, 1.62), opS);
    outgoingLight = mix(vec3(dot(outgoingLight, opL)), outgoingLight, uOpSat);
  }
  #include <opaque_fragment>`))}function R(e){F(e),e.fragmentShader=e.fragmentShader.replace(`void main() {`,M+`
void main() {`).replace(`#include <alphamap_fragment>`,`float opH = clamp(vAlphaMapUv.y, 0.0, 1.0);
    diffuseColor.rgb *= mix(vec3(0.98), vec3(2.0, 1.9, 1.75), opH * opH) * (1.0 + opWave(vWorldPosCS.xz) * vec3(0.5, 0.45, 0.3) * opH);
    #include <alphamap_fragment>`)}function z(e){let t=e.material,n=t.fragmentShader;t.uniforms.uSoftNoise=_(),t.uniforms.uOpCloud={value:new r(1,1,1)},t.uniforms.uOpT=A;let i=(e,t,n)=>(e.includes(t)||console.warn(`Опус: в шейдере неба нет места`,t),e.replace(t,n)),a=n;return a=i(a,`void main() {`,`uniform sampler2D uSoftNoise; uniform vec3 uOpCloud; uniform float uOpT;
          float sN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return textureLod(uSoftNoise, (i + f + 0.5) / 256.0, 0.0).r; }
          void main() {`),a=i(a,`float hh = (h + uHz.x) * uHz.y;`,`vec2 azO = normalize(vDir.xz + 1e-5);
            float wob = sN(azO * 3.0 + vec2(h * 7.0, 0.0)) * 0.6 + sN(vec2(azO.x * 9.0 + azO.y * 4.0, h * 46.0)) * 0.4 - 0.5;
            float hh = (h + uHz.x) * uHz.y + wob * 0.05 * smoothstep(0.0, 0.08, h);`),a=i(a,`float sunVis = 1.0, hzK = 0.0, hzL = 1.0;`,`{
              vec2 sp = vDir.xz / (max(h, 0.0) + 0.16);
              sp = vec2(sp.x * 0.86 + sp.y * 0.5, sp.y * 0.86 - sp.x * 0.5) + vec2(uOpT * 0.0016, 0.0);
              float body = sN(sp * vec2(0.55, 0.9) + 4.0), str = sN(sp * vec2(1.1, 7.0) + body * 2.2) * 0.62 + sN(sp * vec2(2.6, 17.0) - 6.0) * 0.38;
              float ci = smoothstep(0.58, 0.9, str * 0.5 + body * 0.62) * smoothstep(0.015, 0.16, h) * (1.0 - uFogMix) * (1.0 - uStorm);
              c = mix(c, uOpCloud * (0.86 + 0.3 * pow(s, 6.0)), ci * 0.55);
              float an = acos(clamp(s, -1.0, 1.0));
              c += uSun * (0.05 * smoothstep(0.34, 0.325, an) + 0.035 * smoothstep(0.56, 0.535, an)) * smoothstep(-0.08, 0.05, uSunDir.y) * (1.0 - uStorm);
            }
            float sunVis = 1.0, hzK = 0.0, hzL = 1.0;`),t.fragmentShader=a,t.needsUpdate=!0,()=>{t.fragmentShader=n,t.needsUpdate=!0}}function B(n){let i=new Float32Array(1260),a=new Float32Array(420),s=7,c=()=>(s=s*16807%2147483647)/2147483647;for(let e=0;e<420;e++)i.set([c(),c(),c()],e*3),a[e]=c();let d=new o;d.setAttribute(`position`,new e(i,3)),d.setAttribute(`aK`,new e(a,1));let f=new u({transparent:!0,depthWrite:!1,uniforms:{uOff:{value:new l},uT:A,uPx:{value:1},uCol:{value:new r},uSunDir:{value:new l},uA:{value:1}},vertexShader:`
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
      }`}),p=new t(d,f);return p.frustumCulled=!1,p.renderOrder=3,p.name=`opus-motes`,n.add(p),p}var V=null,H=new r(1,1,1),U=new l,W=d.smoothstep;function G(e){let{scene:t,post:n,dayNight:r,sky:i,water:a,camera:o}=e,s=[];V={ctx:e,undo:s},r.setKeys(E),s.push(()=>r.setKeys(null));let c=t.getObjectByName(`terrain`)?.children[0]?.material,l=t.getObjectByName(`far-terrain`)?.material;for(let e of[c,l])e&&s.push(P(e,`|opus-g`,I));for(let e of[`grass`,`panicle`,`stipa`,`leymus`]){let n=t.getObjectByName(`flora-bio-`+e)?.material;n&&s.push(P(n,`|opus-t`,R))}K(),V.rescan=[3,10],i?.dome&&s.push(z(i.dome));let u=i?.meshClouds?.puffs?.mat;if(u){let e=u.fragmentShader;u.fragmentShader=e.replace(`uStorm * 0.55`,`max(uStorm * 0.55, 0.72)`),u.needsUpdate=!0,s.push(()=>(u.fragmentShader=e,u.needsUpdate=!0))}e.fog&&s.push(()=>e.fog.tint.setRGB(1,1,1));for(let[e,t]of Object.entries(D)){let n=a?.uniforms?.[e]?.value;if(!n?.isColor)continue;let r=n.clone();n.set(t),s.push(()=>n.copy(r))}if(V.motes=B(t),s.push(()=>{t.remove(V.motes),V.motes.geometry.dispose(),V.motes.material.dispose()}),n){V.paint=new y(o,{stroke:k}),V.lut=T(),n.setPaint(V.paint,V.lut);let e=n.bloom,t={strength:e.strength,radius:e.radius,threshold:e.threshold},r=n.grade.uniforms.uVignette.value;Object.assign(e,{strength:.3,radius:.7,threshold:.95}),n.grade.uniforms.uVignette.value=.24,s.push(()=>{n.setPaint(null),Object.assign(e,t),n.grade.uniforms.uVignette.value=r,V.paint.dispose(),V.lut.dispose()})}}function K(){V.shaded??=new Set,V.ctx.scene.traverse(e=>{if(e.isMesh&&e.name!==`place-label`)for(let t of[].concat(e.material))t?.isMeshLambertMaterial&&!V.shaded.has(t)&&(V.shaded.add(t),V.undo.push(P(t,`|opus-s`,L)))})}function q(){if(V){for(let e of V.undo.reverse())e();V=null}}function J(e){if(!V)return;let{dayNight:t,sky:n,storm:r,scene:i,renderer:a,post:o}=V.ctx,s=t.colors;A.value=(A.value+e)%36e3,V.ctx.fog?.tint.setRGB(1,.8,.7),V.t=(V.t??0)+e,V.rescan.length&&V.t>V.rescan[0]&&(V.rescan.shift(),K());let c=g.value,l=j.value,u=(3+4*c.z)*e,d=256/.007;l.x=(l.x+c.x*u)%d,l.y=(l.y+c.y*u)%d,l.z+=(Math.min(1,.25+c.z*1.4)*(1-.7*t.night)-l.z)*(1-Math.exp(-e/2));let f=t.elevation,p=1-W(f,4,24),m=1-t.night,h=r?.state?.cover??0;if(n?.dome.material.uniforms.uOpCloud&&n.dome.material.uniforms.uOpCloud.value.copy(s.cloud).lerp(s.horizon,.35*p),O.value=o?.enabled?1:.76,V.paint){let e=V.paint.uniforms;e.uSunDir.value.copy(f>-6||!t.moonUp?t.sunDir:t.moonDir);let n=i.fog.color;e.uAirFar.value.copy(n).lerp(s.horizon,.45*p*m),e.uAirMid.value.copy(s.hemiSky).multiply(s.skyMid).multiplyScalar(.9).lerp(n,Math.max(.22,Math.min(1,h*1.2))),e.uAirSun.value.copy(s.horizon).lerp(s.sun,.25*m).multiplyScalar(.9+.35*p*m).lerp(n,Math.max(t.night,h)),e.uMist.value.set((22e-5+.0011*p*(.4+.6*m))*(1-.5*h),.05),e.uAir.value=.6-.12*t.night,e.uSkyPaint.value=1-W(t.night,.15,.6),e.uInk.value=.55*(.4+.6*m)}let _=V.motes.material.uniforms;U.x+=c.x*c.z*16*e,U.z+=c.y*c.z*16*e,U.y+=e*.12,_.uOff.value.copy(U),_.uSunDir.value.copy(t.sunDir),_.uPx.value=a.getDrawingBufferSize(Y).y*.05,_.uCol.value.copy(s.sun).lerp(H,.25).multiplyScalar(1.1),_.uA.value=.85*m*W(f,-4,3)*(1-h),V.motes.visible=_.uA.value>.01}var Y=new s;export{G as opusEnter,q as opusExit,J as opusUpdate};