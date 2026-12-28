import{Dr as e,Lt as t,Yt as n,_r as r,ar as i,do as a,io as o,ir as s,j as c,no as l,ro as u,ta as d}from"./three.core-BF58tRDi.js";var f=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},p=new e(-1,1,1,-1,0,1),m=new class extends c{constructor(){super(),this.setAttribute(`position`,new t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new t([0,2,0,0,2,0],2))}},h=class{constructor(e){this._mesh=new i(m,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,p)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},g={uSsr:{value:null},uSsrOn:{value:0},uSsrVP:{value:new s}},_=`
  uniform sampler2D uSsr;
  uniform float uSsrOn;
  uniform mat4 uSsrVP;
  float ssrEdge(vec2 uv) { vec2 e = smoothstep(vec2(0.0), vec2(0.06, 0.1), uv) * smoothstep(vec2(0.0), vec2(0.06, 0.1), 1.0 - uv); return e.x * e.y; }
  vec4 ssrTrace(vec3 P, vec3 R, out vec4 sky) {
    sky = vec4(0.0);
    vec4 c0 = uSsrVP * vec4(P, 1.0), dc = uSsrVP * vec4(R, 0.0);
    float T = dc.w < 0.0 ? min(2500.0, (c0.w - 0.6) / -dc.w) : 2500.0;
    if (c0.w < 0.6 || T < 0.05) return vec4(0.0);
    vec4 c1 = c0 + dc * T;
    vec2 u0 = c0.xy / c0.w * 0.5 + 0.5, du = c1.xy / c1.w * 0.5 + 0.5 - u0;
    float s = 1.0;
    if (du.x > 1e-5) s = min(s, (1.0 - u0.x) / du.x); else if (du.x < -1e-5) s = min(s, -u0.x / du.x);
    if (du.y > 1e-5) s = min(s, (1.0 - u0.y) / du.y); else if (du.y < -1e-5) s = min(s, -u0.y / du.y);
    if (s <= 0.0) return vec4(0.0);
    float k0 = 1.0 / c0.w, k1 = 1.0 / c1.w, fp = 0.0, wp = c0.w;
    for (int i = 1; i <= 24; i++) {
      float f = s * pow(float(i) / 24.0, 1.5), w = 1.0 / mix(k0, k1, f);
      float z = textureLod(uSsr, u0 + du * f, 0.0).a;
      if (z > 0.0 && w > z && w - z < abs(w - wp) + 0.03 * w + 0.5) {
        float a = fp, b = f;
        for (int k = 0; k < 4; k++) {
          float m = 0.5 * (a + b), zm = textureLod(uSsr, u0 + du * m, 0.0).a;
          if (zm > 0.0 && 1.0 / mix(k0, k1, m) > zm) b = m; else a = m;
        }
        vec2 uv = u0 + du * b;
        vec4 h = textureLod(uSsr, uv, 0.0);
        return h.a > 0.0 ? vec4(min(h.rgb, vec3(4.0)), ssrEdge(uv)) : vec4(0.0);
      }
      fp = f;
      wp = w;
    }
    vec2 ue = u0 + du;
    if (s >= 1.0) {
      vec4 h = textureLod(uSsr, ue, 0.0);
      if (h.a == 0.0) sky = vec4(h.rgb, ssrEdge(ue) * (1.0 - smoothstep(0.95, 1.1, min(h.r, min(h.g, h.b)))));
    }
    return vec4(0.0);
  }
`,v=_.replace(`uniform mat4 uSsrVP;`,`uniform mat4 uSsrVP;
  float ssrRough = 1.0;
  vec3 ssrSmear(vec2 uv) {
    vec3 c = min(textureLod(uSsr, uv, 0.0).rgb, vec3(2.5));
    for (int i = 0; i < 8; i++) {
      float f = (float(i) + 0.5) / 8.0, a = float(i) * 2.4;
      c += min(textureLod(uSsr, clamp(uv + vec2(cos(a) * 0.011, sin(a) * 0.05) * sqrt(f) * ssrRough, 0.002, 0.998), 0.0).rgb, vec3(2.5));
    }
    return c / 9.0;
  }`).replace(`vec4(min(h.rgb, vec3(4.0)), ssrEdge(uv))`,`vec4(ssrSmear(uv), ssrEdge(uv))`),y=new l,b=new u,x=new s,S=class{constructor(){this.labels=null,this.on=!1,this.rt=new a(2,2,{type:n,depthBuffer:!1,minFilter:r,magFilter:r}),this.quad=new h(new d({uniforms:{tColor:{value:null},tDepth:{value:null},uInv:{value:new s},uCam:{value:new o},uCutN:{value:0},uCut:{value:Array.from({length:4},()=>new s)}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
        uniform sampler2D tColor, tDepth;
        uniform mat4 uInv;
        uniform vec4 uCam;
        uniform int uCutN;
        uniform mat4 uCut[4];
        varying vec2 vUv;
        void main() {
          float d = textureLod(tDepth, vUv, 0.0).x, a = 0.0;
          if (d < 0.999999) {
            vec4 p = uInv * vec4(vec3(vUv, d) * 2.0 - 1.0, 1.0);
            vec3 q = p.xyz / p.w;
            a = q.y > uCam.w ? 0.0 : q.y < 0.05 ? -1.0 : 1.0 / p.w;
            for (int i = 0; i < 4; i++) {
              vec3 b = abs((uCut[i] * vec4(q, 1.0)).xyz);
              if (i < uCutN && max(b.x, max(b.y, b.z)) < 1.0) a = -1.0;
            }
          }
          vec3 c = textureLod(tColor, vUv, 0.0).rgb;
          if (!(dot(c, c) < 1e6)) c = vec3(0.0);
          gl_FragColor = vec4(c, a);
        }`,depthTest:!1,depthWrite:!1}))}capture(e,t,n){if(!this.on)return void(g.uSsrOn.value=0);y.set(Math.max(2,t.width>>1),Math.max(2,t.height>>1)),(this.rt.width!==y.x||this.rt.height!==y.y)&&this.rt.setSize(y.x,y.y);let r=this.quad.material.uniforms,i=g.uSsrVP.value;i.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r.uInv.value.copy(i).invert(),r.uCam.value.set(0,0,0,Math.max(300,n.position.y+150));let a=0;for(let{mesh:e}of this.labels?.items??[])!e.visible||a>3||((e.geometry.boundingBox??(e.geometry.computeBoundingBox(),e.geometry.boundingBox)).getSize(b).multiplyScalar(.5).addScalar(.4),r.uCut.value[a++].multiplyMatrices(e.matrixWorld,x.makeScale(b.x,b.y,b.z)).invert());r.uCutN.value=a,r.tColor.value=t.texture,r.tDepth.value=t.depthTexture;let o=e.getRenderTarget();e.setRenderTarget(this.rt),this.quad.render(e),e.setRenderTarget(o),g.uSsr.value=this.rt.texture,g.uSsrOn.value=1}};export{h as a,v as i,S as n,f as o,_ as r,g as t};