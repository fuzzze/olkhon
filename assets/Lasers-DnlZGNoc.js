import{B as e,ar as t,jr as n,no as r,qt as i,ta as a,tr as o}from"./three.core-BF58tRDi.js";function s(e,{uniforms:t={},vertexShader:n,fragmentShader:r}){return new a({uniforms:{...t,tSceneDepth:e.dreamU.tSceneDepth,uRes:e.dreamU.uRes},vertexShader:n,fragmentShader:`
      uniform sampler2D tSceneDepth; uniform vec2 uRes;
      float dreamVisible() {
        float sd = texture2D(tSceneDepth, gl_FragCoord.xy / uRes).x;
        return gl_FragCoord.z <= sd + 2e-6 ? 1.0 : 0.0;
      }
    `+r,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:201,fog:!1})}var c=2600,l=e=>s(e,{uniforms:{uPx:{value:.001},uTime:{value:0}},vertexShader:`
      uniform float uPx, uTime;
      varying float vX, vY, vW, vK;
      void main() {
        vec3 base = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        float y = position.y * ${c.toFixed(1)};
        vec3 to = cameraPosition - vec3(base.x, base.y + y, base.z);
        vec3 side = normalize(vec3(to.z, 0.0, -to.x) + 1e-5);
        float d = length(to);
        float flare = exp(-y / 14.0);
        float w = 0.4 + 1.3 * flare;
        float wMin = d * uPx * 2.2;
        float W = max(w, wMin) * 10.0;
        vX = position.x * W; vW = W / 10.0; vY = y;
        vK = max(0.7, min(1.0, w / max(wMin, 1e-3))) * (1.0 + 1.5 * flare);
        vec3 p = vec3(base.x, base.y + y, base.z) + side * position.x * W;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform float uTime;
      varying float vX, vY, vW, vK;
      void main() {
        float u = abs(vX) / vW;
        float core = exp(-u * u * 1.6);
        float glow = (exp(-u * 0.9) * 0.5 + exp(-u * 0.32) * 0.18) * (1.0 - smoothstep(6.0, 10.0, u));
        float top = 1.0 - smoothstep(${(c*.55).toFixed(1)}, ${c.toFixed(1)}, vY);
        float k = vK * top * (0.95 + 0.05 * sin(uTime * 31.0)) * dreamVisible();
        gl_FragColor = vec4((core * 1.4 + glow) * k, smoothstep(0.55, 1.0, core) * 1.2 * k, 0.0, 1.0);
      }`}),u=e=>s(e,{vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      varying vec2 vUv;
      void main() {
        float r = length(vUv * 2.0 - 1.0);
        float k = exp(-r * r * 9.0) * 1.2 + exp(-r * 3.2) * 0.25;
        k *= (1.0 - smoothstep(0.85, 1.0, r)) * dreamVisible();
        gl_FragColor = vec4(k, k * k * 0.3, 0.0, 1.0);
      }`});function d(e,t){let n=t=>e.find(e=>e.def.id===t)?.def,r=[],i=e.find(e=>e.def.marker===`cape`&&e.def.rock?.ux!==void 0)?.def;if(i){let e=i.rock,n=22;for(;n<80&&t.heightAt(e.x-e.ux*n,e.z-e.uz*n)<2;)n+=4;let a=e.x-e.ux*n,o=e.z-e.uz*n,s=t.heightAt(a,o);r.push({id:`khoboy`,x:a,z:o,y:s,ground:s})}let a=e.find(e=>e.def.rockTop)?.def;if(a){let e=a.rockTop;r.push({id:`shamanka`,x:e.x,z:e.z,y:e.y-.3,ground:e.y-.5})}let o=n(`ferry`);if(o?.pierStart){let e=o.pierStart.x,n=o.pierStart.z,i=Math.max(t.heightAt(e,n),.3);r.push({id:`ferry`,x:e,z:n,y:i,ground:i})}return r}var f=class{constructor(r,a){this.scene=r.dreamScene,this.group=new i,this.group.name=`dream-lasers`,this.beam=l(r),this.spot=u(r);let o=new n(2,1,4,64).translate(0,.5,0),s=o.attributes.position;for(let e=0;e<s.count;e++)s.setY(e,s.getY(e)**2.2);let c=new e(9,32).rotateX(-Math.PI/2);for(let e of a){let n=new t(o,this.beam);n.position.set(e.x,e.y,e.z),n.frustumCulled=!1,n.renderOrder=120;let r=new t(c,this.spot);r.position.set(e.x,e.ground+.25,e.z),r.renderOrder=119,this.group.add(n,r)}this.scene.add(this.group)}update(e,t,n){let r=t.getDrawingBufferSize(p).y||1;this.beam.uniforms.uPx.value=2*Math.tan(o.degToRad(e.fov)/2)/r,this.beam.uniforms.uTime.value=n%1e3}dispose(){this.scene.remove(this.group),this.group.traverse(e=>e.geometry?.dispose()),this.beam.dispose(),this.spot.dispose()}},p=new r;export{s as n,d as r,f as t};