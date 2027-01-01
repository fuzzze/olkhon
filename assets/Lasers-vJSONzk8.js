import{an as e,ar as t,in as n,jr as r,no as i,qt as a,ta as o,tr as s}from"./three.core-BF58tRDi.js";import{o as c}from"./SoftWorld-CsDlNum5.js";function l(e,{uniforms:t={},vertexShader:n,fragmentShader:r}){return new o({uniforms:{...t,tSceneDepth:e.dreamU.tSceneDepth,uRes:e.dreamU.uRes},vertexShader:n,fragmentShader:`
      uniform sampler2D tSceneDepth; uniform vec2 uRes;
      float dreamVisible() {
        float sd = texture2D(tSceneDepth, gl_FragCoord.xy / uRes).x;
        return gl_FragCoord.z <= sd + 2e-6 ? 1.0 : 0.0;
      }
    `+r,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:201,fog:!1})}var u=2600,d=16,f=28,p=54,m=`
  uniform mat4 projectionMatrix; uniform sampler2D uNoise;
  varying vec3 vP;
  float nz(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return textureLod(uNoise, (i + f + 0.5) / 256.0, 0.0).r; }
  float sceneT(vec3 rd) {
    float d = texture2D(tSceneDepth, gl_FragCoord.xy / uRes).x;
    if (d >= 0.999999) return 1e5;
    float z = projectionMatrix[3][2] / (d * 2.0 - 1.0 + projectionMatrix[2][2]);
    return z / max(-(viewMatrix * vec4(rd, 0.0)).z, 1e-3);
  }`,h=e=>l(e,{uniforms:{uPx:{value:.001},uTime:{value:0},uNoise:c()},vertexShader:`
      uniform float uPx;
      varying vec3 vP, vBase; varying float vS;
      void main() {
        vBase = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        vec3 p = vec3(vBase.x, vBase.y - ${d.toFixed(1)} + position.y * ${2616 .toFixed(1)}, vBase.z);
        vec3 to = cameraPosition - p;
        vec3 side = normalize(vec3(to.z, 0.0, -to.x) + 1e-5);
        float W = max(${f.toFixed(1)}, length(to) * uPx * 26.0);
        vS = W;
        vP = p + side * position.x * W;
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
      }`,fragmentShader:m+`
      uniform float uTime, uPx; varying vec3 vBase; varying float vS;
      void main() {
        vec3 rd = normalize(vP - cameraPosition);
        float T = sceneT(rd), dh = length(rd.xz) + 1e-4;
        vec2 o = cameraPosition.xz - vBase.xz, dir = rd.xz / dh;
        float t0 = -dot(o, dir) / dh;
        float s = o.x * dir.y - o.y * dir.x, m = abs(s);
        float edge = 1.0 - smoothstep(0.35, 1.0, m / vS);
        float y = cameraPosition.y + rd.y * t0 - vBase.y;
        float px = max(t0, 1.0) * uPx;
        float M = sqrt(m * m + 0.8);
        float air = (atan(dh * (T - t0) / M) + atan(dh * t0 / M)) / (dh * M);
        float yT = cameraPosition.y + rd.y * min(T, t0) - vBase.y;
        float up = 0.5 + 0.5 * yT / sqrt(yT * yT + M * M * 1.6 + 1.0);
        float wisp = nz(vec2(s * 0.16 + uTime * 0.21, y * 0.07 - uTime * 0.55)) * 0.65 + nz(vec2(s * 0.5 - uTime * 0.3, y * 0.21 - uTime * 1.1)) * 0.35;
        float near = exp(-max(y, 0.0) / 90.0);
        float halo = air * up * (0.6 + 0.85 * wisp) * (0.05 + 0.09 * near);
        float flare = exp(-max(y, 0.0) / 9.0);
        float flow = nz(vec2(3.7, y * 0.13 - uTime * 5.0)), pulse = pow(0.5 + 0.5 * sin(y * 0.021 - uTime * 1.7), 14.0);
        float w0 = 0.15 + 0.2 * flare + 0.09 * flow + 0.16 * pulse, w = max(w0, px * 1.1);
        float open = smoothstep(-0.8, 0.5, T - t0) * smoothstep(-0.7, 0.9, y);
        float u = m / w, k = max(0.7, min(1.0, w0 / w)) * open;
        float core = exp(-u * u) * k * (0.85 + 0.3 * flow + 0.7 * pulse + 0.7 * flare);
        float sheath = exp(-u * 0.62) * k * (0.34 + 0.3 * pulse);
        float a = y * 0.42 - uTime * 1.9, rh = (0.95 + 0.35 * sin(y * 0.19 + uTime)) * (1.0 + 0.6 * flare), fw = max(0.05, px);
        float hel = (exp(-pow((s - rh * sin(a)) / fw, 2.0)) + exp(-pow((s - rh * sin(a + 2.4)) / fw, 2.0)))
          * exp(-max(y, 0.0) / 26.0) * open * smoothstep(0.38, 0.75, nz(vec2(y * 0.55 - uTime * 2.6, s * 0.8 + 9.0))) * min(1.0, 0.05 / fw + 0.15);
        float pool = 0.0;
        if (T < 9e4) {
          vec3 q = cameraPosition + rd * T - vBase;
          float r2 = dot(q, q);
          pool = (1.6 / (1.0 + r2 / 1.6) + 0.34 / (1.0 + r2 / 34.0)) * (0.75 + 0.5 * nz(q.xz * 0.9 + uTime * 0.4)) * (1.0 - smoothstep(${(f*.4).toFixed(1)}, ${(f*.8).toFixed(1)}, sqrt(r2)));
        }
        float top = 1.0 - smoothstep(${(u*.55).toFixed(1)}, ${u.toFixed(1)}, y);
        float breath = 0.93 + 0.07 * sin(uTime * 0.9 + vBase.x);
        float R = ((core * 1.5 + sheath + hel * 0.9 + halo * edge) * top + pool * edge) * breath;
        float G = (smoothstep(0.35, 1.0, core) * 1.15 * top + hel * 0.22 + max(pool - 0.95, 0.0) * 0.9) * breath;
        gl_FragColor = vec4(R, G, 0.0, 0.0);
      }`}),g=e=>l(e,{uniforms:{uTime:{value:0},uPx:{value:.001}},vertexShader:`
      attribute float aSeed; uniform float uTime, uPx; varying vec2 vUv; varying float vA, vW;
      float h(float x) { return fract(sin(x * 91.17) * 4373.13); }
      void main() {
        vUv = uv;
        float q = uTime * (0.07 + 0.09 * h(aSeed)) + h(aSeed + 3.0), u = fract(q), r = aSeed + floor(q) * 7.3;
        float a = h(r) * 6.283 + u * (5.0 + 6.0 * h(r + 1.0)), R = mix(0.8 + 7.0 * h(r + 2.0), 0.35, pow(u, 0.6));
        vec3 p = vec3(cos(a) * R, u * u * (14.0 + 30.0 * h(r + 4.0)), sin(a) * R);
        vA = smoothstep(0.0, 0.12, u) * (1.0 - smoothstep(0.65, 1.0, u)) * (0.6 + 0.4 * sin(uTime * 9.0 + r));
        vW = step(0.72, h(r + 5.0));
        vec4 c = modelViewMatrix * vec4(p, 1.0);
        float sz = 0.05 + 0.07 * h(r + 6.0), m = max(sz, -c.z * uPx * 1.6);
        vA *= sz / m;
        gl_Position = projectionMatrix * (c + vec4(position.xy * m, 0.0, 0.0));
      }`,fragmentShader:`
      varying vec2 vUv; varying float vA, vW;
      void main() {
        float r = length(vUv * 2.0 - 1.0), k = (exp(-r * r * 9.0) + exp(-r * 3.5) * 0.2) * (1.0 - smoothstep(0.8, 1.0, r)) * vA * dreamVisible() * 2.2;
        gl_FragColor = vec4(k * (1.0 - vW), k * mix(0.25 * k, 0.8, vW), 0.0, 0.0);
      }`});function _(e,t){let n=t=>e.find(e=>e.def.id===t)?.def,r=[],i=e.find(e=>e.def.marker===`cape`&&e.def.rock?.ux!==void 0)?.def;if(i){let e=i.rock,n=22;for(;n<80&&t.heightAt(e.x-e.ux*n,e.z-e.uz*n)<2;)n+=4;let a=e.x-e.ux*n,o=e.z-e.uz*n,s=t.heightAt(a,o);r.push({id:`khoboy`,x:a,z:o,y:s,ground:s})}let a=e.find(e=>e.def.rockTop)?.def;if(a){let e=a.rockTop;r.push({id:`shamanka`,x:e.x,z:e.z,y:e.y-.3,ground:e.y-.5})}let o=n(`ferry`);if(o?.pierStart){let e=o.pierStart.x,n=o.pierStart.z,i=Math.max(t.heightAt(e,n),.3);r.push({id:`ferry`,x:e,z:n,y:i,ground:i})}return r}var v=class{constructor(i,o){this.scene=i.dreamScene,this.group=new a,this.group.name=`dream-lasers`,this.group.userData.sites=o,this.beam=h(i),this.ember=g(i);let s=new r(2,1,2,48).translate(0,.5,0),c=s.attributes.position;for(let e=0;e<c.count;e++)c.setY(e,c.getY(e)**2.2);let l=new e().copy(new r(2,2));l.instanceCount=p,l.setAttribute(`aSeed`,new n(Float32Array.from({length:p},(e,t)=>t*3.77+.41),1)),this.dots=[];for(let e of o){let n=new t(s,this.beam);n.position.set(e.x,e.y,e.z),n.frustumCulled=!1,n.renderOrder=120;let r=new t(l,this.ember);r.position.copy(n.position),r.frustumCulled=!1,r.renderOrder=121,this.dots.push(r),this.group.add(n,r)}this.scene.add(this.group)}update(e,t,n){let r=2*Math.tan(s.degToRad(e.fov)/2)/(t.getDrawingBufferSize(y).y||1);for(let e of[this.beam,this.ember])e.uniforms.uPx.value=r,e.uniforms.uTime.value=n%3600;for(let t of this.dots)t.visible=t.position.distanceToSquared(e.position)<67600}dispose(){this.scene.remove(this.group),this.group.traverse(e=>e.geometry?.dispose()),this.beam.dispose(),this.ember.dispose()}},y=new i;export{l as n,_ as r,v as t};