import{k as e}from"./achievementModels-CGqFov0U.js";import{$r as t,F as n,Gt as r,Hn as i,Ni as a,Rn as o,Rt as s,U as c,V as l,Wi as u,Yt as d,_r as f,ar as p,do as m,ea as h,ft as g,io as _,jr as v,mt as y,no as b,qa as x,qi as S,ro as C,ta as w,tr as T}from"./three.core-BF58tRDi.js";import{t as E}from"./config-Dnv2z4bw.js";import{t as D}from"./skyEnv-BzfLhd2z.js";import{r as O,t as k}from"./WaterSSR-Dv6ntlUF.js";import{r as ee,t as te}from"./WaterMirror-C_S1VR0b.js";import{t as A}from"./TouchControls-DVbuiPVS.js";var j=Math.log2(256),M=Math.PI*2,N=9.81,ne=M/8192,P=[{L:300,kmin:1e-9,kmax:M/12,seed:1},{L:40,kmin:M/12,kmax:M/1.2,seed:2},{L:6,kmin:M/1.2,kmax:M/.1,seed:3}],re=30,ie=8,ae=[1,1,.8],F=1024,I=240,oe=(...e)=>{let t=new g(new Uint8Array(e),1,1);return t.needsUpdate=!0,t},L=oe(0,0,0,0),R=oe(128,255,128,0),z={uFft0:{value:L},uFft1:{value:L},uFft2:{value:L},uFftN0:{value:R},uFftN1:{value:R},uFftN2:{value:R},uFftL:{value:new C(P[0].L,P[1].L,P[2].L)},uFftW:{value:new b(1,0)},uFftO:{value:new b},uFftAmp:{value:new C(1,1,1)},uFftFoam:{value:L},uFftFoamC:{value:new b}};function se(e){let t=Math.imul(e,747796405)+2891336453>>>0,n=Math.imul(t>>>(t>>>28)+4^t,277803737);return(n>>>22^n)>>>0}var ce=(e,t,n)=>Math.max(t,Math.min(n,e)),le=(e,t,n)=>{let r=ce((n-e)/(t-e),0,1);return r*r*(3-2*r)};function ue({L:e,kmin:t,kmax:n,seed:r},i=ie,a=re){let o=new Float32Array(262144),s=M/e,c=Math.sqrt(M*N/a),l=.076*(Math.max(i,.1)*c/(22*N))**.66;for(let e=0;e<256;e++)for(let i=0;i<256;i++){let a=e*256+i,u=(i<128?i:i-256)*s,d=(e<128?e:e-256)*s,f=Math.max(1e-4,Math.hypot(u,d)),p=Math.sqrt(N*f),m=p/c,h=p<c?.07:.09,g=Math.exp(-((p-c)**2)/(2*(h*c)**2+1e-4)),_=l*N*N/p**5*Math.exp(-1.25/m**4)*3.3**g,v=Math.max(.5,9.77*(m<1?m**5:m**-2.5)*1.46),y=ce((1+u/f)*.5,0,1),b=Math.max(y,1e-4)**v*Math.sqrt(v+.25)/Math.sqrt(4*Math.PI)*(.07+.2139+.7161*y),x=le(t/1.5,t*1.5,f)*(1-le(n/1.5,n*1.5,f)),S=(i+128)%256,C=(e+128)%256*256+S+r*1e5,w=Math.sqrt(-2*Math.log(Math.max(se(C)/4294967296,1e-4))),T=M*se(C+1e3)/4294967296,E=w*Math.sqrt(_*(p/(2*f*f))*b*s*s*x/2);o[a*4]=i===0&&e===0?0:E*Math.cos(T),o[a*4+1]=i===0&&e===0?0:E*Math.sin(T),o[a*4+2]=u,o[a*4+3]=d}return o}function de(e,t,n){let r=0,i=[];for(let t=0;t<256;t++)for(let n=0;n<256;n++){let a=(t*256+n)*4,o=((256-t)%256*256+(256-n)%256)*4,s=e[a],c=e[a+1];r+=s*s+c*c;let l=e[o],u=e[o+1],d=e[a+2],f=e[a+3],p=Math.round(Math.sqrt(N*(Math.hypot(d,f)+1e-4))/ne)*ne;i.push({kx:d,kz:f,w:p,re:s,im:c,pr:l,pi:u,a:Math.hypot(s,c)+Math.hypot(l,u)})}i.sort((e,t)=>t.a-e.a);let a=i.slice(0,n),o=new Float64Array(a.length*7);return a.forEach((e,t)=>o.set([e.kx,e.kz,e.w,e.re,e.im,e.pr,e.pi],t*7)),{rms:Math.sqrt(2*r),modes:o,L:t,share:a.reduce((e,t)=>e+t.a*t.a,0)/Math.max(1e-12,i.reduce((e,t)=>e+t.a*t.a,0))}}var fe=`void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,B=(e,t)=>new w({glslVersion:r,vertexShader:fe,fragmentShader:`precision highp float;
precision highp int;
layout(location = 0) out vec4 result;
`+e,uniforms:t,depthTest:!1,depthWrite:!1});function V(e,n=256,r=t,i=1){let a=e?o:f;return new m(n,n,{count:i,format:r,type:e?d:s,depthBuffer:!1,minFilter:a,magFilter:a,wrapS:e?u:l,wrapT:e?u:l})}var pe=()=>B(`
  layout(location = 1) out vec4 result1;
  uniform sampler2D seed, seed1;
  uniform float time;
  uniform vec2 strength, chop;
  vec2 cmul(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.y * b.x + a.x * b.y); }
  vec4 evolve(vec4 m, vec2 p, float strength, float chop) {
    float k = length(m.zw);
    const float Q = 6.28318530718 / 8192.0;
    float ph = round(sqrt(9.81 * (k + 0.0001)) / Q) * Q * time;
    vec2 e = vec2(cos(ph), sin(ph));
    vec2 h = (cmul(m.xy, e) + cmul(vec2(p.x, -p.y), vec2(e.x, -e.y))) * strength;
    vec2 dir = m.zw / max(k, 0.0001);
    vec2 ih = vec2(-h.y, h.x) * chop;
    vec2 dx = ih * dir.x, dz = ih * dir.y;
    return vec4(h, dx + vec2(-dz.y, dz.x));
  }
  void main() {
    ivec2 i = ivec2(gl_FragCoord.xy);
    ivec2 o = (ivec2(256) - i) % 256;
    result = evolve(texelFetch(seed, i, 0), texelFetch(seed, o, 0).xy, strength.x, chop.x);
    result1 = evolve(texelFetch(seed1, i, 0), texelFetch(seed1, o, 0).xy, strength.y, chop.y);
  }`,{seed:{value:null},seed1:{value:null},time:{value:0},strength:{value:new b(1,1)},chop:{value:new b(1,1)}});function me(){let e=j/2,n=new Float32Array(256*e*2*4);for(let t=0;t<j;t+=2){let r=1<<t,i=4*r,a=t/2;for(let o=0;o<256;o++){let s=o%i,c=o-s+s%r;for(let e=0;e<4;e++){let i=c+e*r;if(t===0){let e=0;for(let t=0;t<j;t++)e=e<<1|i&1,i>>=1;i=e}n[(a*256+o)*4+e]=i}let l=M*(s%(2*r))/(2*r),u=M*s/i;n.set([Math.cos(l),Math.sin(l),Math.cos(u),Math.sin(u)],((e+a)*256+o)*4)}}let r=new g(n,256,e*2,t,s);return r.needsUpdate=!0,r}var he=()=>B(`
  layout(location = 1) out vec4 result1;
  uniform sampler2D source, source1, table;
  uniform int stage, axis;
  ivec2 at(ivec2 i, int n) { return axis == 0 ? ivec2(n, i.y) : ivec2(i.x, n); }
  vec4 rot(vec4 v, vec2 s) { return s.x * v + s.y * vec4(-v.y, v.x, -v.w, v.z); }
  void main() {
    ivec2 i = ivec2(gl_FragCoord.xy);
    ivec2 slot = ivec2(axis == 0 ? i.x : i.y, stage / 2);
    ivec4 id = ivec4(texelFetch(table, slot, 0));
    vec4 sp = texelFetch(table, slot + ivec2(0, ${j/2}), 0);
    ivec2 p0 = at(i, id.x), p1 = at(i, id.y), p2 = at(i, id.z), p3 = at(i, id.w);
    vec4 a = texelFetch(source, p0, 0) + rot(texelFetch(source, p1, 0), sp.xy);
    vec4 b = texelFetch(source, p2, 0) + rot(texelFetch(source, p3, 0), sp.xy);
    result = a + rot(b, sp.zw);
    a = texelFetch(source1, p0, 0) + rot(texelFetch(source1, p1, 0), sp.xy);
    b = texelFetch(source1, p2, 0) + rot(texelFetch(source1, p3, 0), sp.xy);
    result1 = a + rot(b, sp.zw);
  }`,{source:{value:null},source1:{value:null},table:{value:me()},stage:{value:0},axis:{value:0}}),ge=()=>B(`
  layout(location = 1) out vec4 result1;
  uniform sampler2D field, field1;
  uniform vec2 L;
  vec4 surface(vec3 xp, vec3 xm, vec3 zp, vec3 zm, float L) {
    float inv = float(256) / (2.0 * L);
    vec3 dx = (xp - xm) * inv, dz = (zp - zm) * inv;
    vec3 tx = dx + vec3(1, 0, 0), tz = dz + vec3(0, 0, 1);
    vec3 n = normalize(cross(tz, tx));
    float hd = 0.5 * (tx.x - tz.z);
    float comp = 0.5 * (tx.x + tz.z) - sqrt(max(0.0, hd * hd + dx.z * dz.x));
    float wind = smoothstep(0.0, 0.2, n.x);
    return vec4(n * 0.5 + 0.5, clamp(1.0 - comp, 0.0, 1.0) * wind);
  }
  void main() {
    ivec2 i = ivec2(gl_FragCoord.xy), m = ivec2(256);
    ivec2 xp = (i + ivec2(1, 0)) % m, xm = (i + m - ivec2(1, 0)) % m, zp = (i + ivec2(0, 1)) % m, zm = (i + m - ivec2(0, 1)) % m;
    result = surface(texelFetch(field, xp, 0).zxw, texelFetch(field, xm, 0).zxw, texelFetch(field, zp, 0).zxw, texelFetch(field, zm, 0).zxw, L.x);
    result1 = surface(texelFetch(field1, xp, 0).zxw, texelFetch(field1, xm, 0).zxw, texelFetch(field1, zp, 0).zxw, texelFetch(field1, zm, 0).zxw, L.y);
  }`,{field:{value:null},field1:{value:null},L:{value:new b(1,1)}}),_e=()=>B(`
  uniform sampler2D previous, n0, n1, n2, f1;
  uniform vec2 center, shift, wdir, qoff;
  uniform vec3 L;
  uniform float retention, elapsed, wind;
  vec2 uvq(vec2 q, float l) { return q / l + 0.501953125; }
  uniform float time;
  float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
  void main() {
    vec2 uv = gl_FragCoord.xy / ${F}.0;
    vec2 p = (uv - 0.5) * ${I}.0 + center;
    vec2 q = vec2(dot(p, wdir), dot(p, vec2(-wdir.y, wdir.x))) + qoff;
    vec4 a = texture(n0, uvq(q, L.x)), b = texture(n1, uvq(q, L.y)), c = texture(n2, uvq(q, L.z));
    float h = texture(f1, uvq(q, L.y)).r;
    float squeeze = a.a + 1.5 * b.a;
    float flick = vn(q * vec2(0.09, 0.16) + vec2(time * 0.22, 3.7)) * 0.65 + vn(q * 0.27 - vec2(0.0, time * 0.31)) * 0.35;
    float breaking = smoothstep(0.07, 0.24, squeeze) * smoothstep(-0.01, 0.04, h) * smoothstep(3.5, 11.0, wind)
      * smoothstep(0.5, 0.68, flick);
    vec2 drift = wdir * (0.03 * wind);
    vec2 huv = uv + shift - drift * (elapsed / ${I}.0);
    vec2 prior = vec2(0.0);
    if (retention > 0.0 && all(greaterThanEqual(huv, vec2(0.0))) && all(lessThanEqual(huv, vec2(1.0))))
      prior = texture(previous, huv).rg;
    float young = min(prior.r, prior.g);
    float conv = young * (1.0 - exp(-elapsed * 3.3));
    young -= conv;
    float residue = max(0.0, prior.r - prior.g) * retention + 0.5 * conv;
    young += (1.0 - min(1.0, young + residue)) * (1.0 - exp(-elapsed * 30.0 * breaking));
    float mass = min(1.0, young + residue);
    result = vec4(mass, min(mass, young), 0.0, 1.0);
  }`,{previous:{value:null},n0:{value:null},n1:{value:null},n2:{value:null},f1:{value:null},center:{value:new b},shift:{value:new b},wdir:{value:new b(1,0)},qoff:{value:z.uFftO.value},L:{value:z.uFftL.value},retention:{value:0},elapsed:{value:0},wind:{value:8},time:{value:0}}),ve=class{constructor(){this.bands=P.map((e,n)=>{let r=ue(e),i=new g(r,256,256,t,s);i.needsUpdate=!0;let a=de(r,e.L,[256,96,0][n]);return{...e,seed:i,rms:a.rms,modes:a.modes,share:a.share,strength:0,chop:ae[n]}}),this.pairs=[0,1].map(e=>{let n=V(!0,256,t,2),r=V(!0,256,t,2);for(let e of r.textures)e.generateMipmaps=!0,e.minFilter=i,e.anisotropy=8;return{bands:[this.bands[e],this.bands[2]],field:n,surf:r}}),this.buffer=V(!1,256,t,2),this.foamA=V(!0,F,a),this.foamB=V(!0,F,a);for(let e of[this.foamA,this.foamB])e.texture.wrapS=e.texture.wrapT=l;this.evolve=pe(),this.butterfly=he(),this.surface=ge(),this.foam=_e(),this.cam=new n,this.scene=new h,this.quad=new p(new v(2,2),this.evolve),this.quad.frustumCulled=!1,this.scene.add(this.quad);let e=z;this.pairs.forEach((t,n)=>{e[`uFft`+n].value=t.field.textures[0],e[`uFftN`+n].value=t.surf.textures[0],e.uFft2.value=t.field.textures[1],e.uFftN2.value=t.surf.textures[1]}),e.uFftFoam.value=this.foamA.texture,this.foamT=-1e9,this.fresh=!0,this.lastC=new b,this.wind=ie}restart(){this.fresh=!0}setWind(e,t){this.wind=e;let n=[.42*t,Math.min(.2,.006+6e-4*e*e),Math.min(.022,.0015+4e-4*e*e)];this.bands.forEach((e,t)=>e.strength=n[t]/e.rms),z.uFftAmp.value.set(n[0],n[1],n[2])}_draw(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}_pair(e,t){let n=this.evolve.uniforms,[r,i]=e.bands;n.seed.value=r.seed,n.seed1.value=i.seed,n.time.value=t%8192,n.strength.value.set(r.strength,i.strength),n.chop.value.set(r.chop,i.chop),this._draw(this.evolve,e.field);let a=e.field,o=this.buffer,s=this.butterfly.uniforms;for(let e=0;e<2;e++){s.axis.value=e;for(let e=0;e<j;e+=2)s.stage.value=e,s.source.value=a.textures[0],s.source1.value=a.textures[1],this._draw(this.butterfly,o),[a,o]=[o,a]}let c=this.surface.uniforms;c.field.value=e.field.textures[0],c.field1.value=e.field.textures[1],c.L.value.set(r.L,i.L),this._draw(this.surface,e.surf),z.uFft2.value=e.field.textures[1],z.uFftN2.value=e.surf.textures[1]}update(e,t,n){this.r=e;let r=e.getRenderTarget(),i=e.autoClear;e.autoClear=!1,this.frame=(this.frame??0)+1;let a=this.fresh;if(this.pairs.forEach((e,n)=>{(a||(this.frame&1)===n)&&this._pair(e,t)}),this.fresh||t<this.foamT||t-this.foamT>=1/30){let e=this.fresh||t<this.foamT,r=e?.2:Math.min(.25,t-this.foamT),i=I/F,a=this.foam.uniforms;a.center.value.set(Math.round(n.x/i)*i,Math.round(n.z/i)*i),a.shift.value.copy(a.center.value).sub(this.lastC).divideScalar(I),this.lastC.copy(a.center.value),a.previous.value=this.foamA.texture;for(let e of[0,1,2])a[`n`+e].value=z[`uFftN`+e].value;a.f1.value=z.uFft1.value,a.wdir.value.copy(z.uFftW.value),a.retention.value=e?0:Math.exp(-r/2.7),a.elapsed.value=r,a.wind.value=this.wind,a.time.value=t,this._draw(this.foam,this.foamB),[this.foamA,this.foamB]=[this.foamB,this.foamA],z.uFftFoam.value=this.foamA.texture,z.uFftFoamC.value.copy(a.center.value),this.foamT=t,this.fresh=!1}e.setRenderTarget(r),e.autoClear=i}height(e,t,n,r=1){let i=z.uFftW.value,a=z.uFftO.value,o=e*i.x+t*i.y+a.x,s=-e*i.y+t*i.x+a.y,c=0;for(let e=0;e<2;e++){let t=this.bands[e];if(!t.strength)continue;let i=t.modes,a=t.L/2,l=t.H??=new Float64Array(i.length/7*2);if(t.Ht!==n){t.Ht=n;for(let e=0,t=0;e<i.length;e+=7,t+=2){let r=i[e+2]*n,a=Math.cos(r),o=Math.sin(r);l[t]=i[e+3]*a-i[e+4]*o+i[e+5]*a-i[e+6]*o,l[t+1]=i[e+3]*o+i[e+4]*a-i[e+5]*o-i[e+6]*a}}let u=0;for(let e=0,t=0;e<i.length;e+=7,t+=2){let n=i[e]*(o+a)+i[e+1]*(s+a);u+=l[t]*Math.cos(n)-l[t+1]*Math.sin(n)}c+=u*t.strength*(e===1?r:1)}return c}stats(e){let t=F,n=new Uint16Array(t*t*4);e.readRenderTargetPixels(this.foamA,0,0,t,t,n);let r=0,i=0;for(let e=0;e<t*t;e++){let t=y.fromHalfFloat(n[e*4]);i+=t,t>.3&&r++}let a=this.bands.map(t=>{let n=new Uint16Array(262144);e.readRenderTargetPixels(t.surf,0,0,256,256,n);let r=[];for(let e=0;e<65536;e+=7)r.push(y.fromHalfFloat(n[e*4+3]));return r.sort((e,t)=>e-t),[.5,.9,.99].map(e=>+r[Math.floor(e*(r.length-1))].toFixed(3))});return{foam:+(r/(t*t)).toFixed(4),mean:+(i/(t*t)).toFixed(4),fold:a}}readTexel(e,t,n,r){let i=new Uint16Array(4);return e.readRenderTargetPixels(this.bands[t].field,n,r,1,1,i),y.fromHalfFloat(i[0])}},ye=60;function be(e){let{cols:n,rows:r,heights:i}=e.physicsGrid(),a=n*r,s=(e.width/(n-1)+e.depth/(r-1))/2,c=new Uint8Array(a);for(let e=0;e<a;e++)c[e]=+(i[e]<0);let u=ye/s,f=new Float32Array(a).fill(u),p=(e,t)=>{if(c[e]===c[t])return;let n=Math.abs(i[e]),r=n/(n+Math.abs(i[t])||1);r<f[e]&&(f[e]=r),1-r<f[t]&&(f[t]=1-r)};for(let e=0,t=0;e<r;e++)for(let i=0;i<n;i++,t++)i<n-1&&p(t,t+1),e<r-1&&p(t,t+n);let m=Math.SQRT2;for(let e=0,t=0;e<r;e++)for(let r=0;r<n;r++,t++){let i=f[t];r>0&&f[t-1]+1<i&&(i=f[t-1]+1),e>0&&(f[t-n]+1<i&&(i=f[t-n]+1),r>0&&f[t-n-1]+m<i&&(i=f[t-n-1]+m),r<n-1&&f[t-n+1]+m<i&&(i=f[t-n+1]+m)),f[t]=i}for(let e=r-1,t=a-1;e>=0;e--)for(let i=n-1;i>=0;i--,t--){let a=f[t];i<n-1&&f[t+1]+1<a&&(a=f[t+1]+1),e<r-1&&(f[t+n]+1<a&&(a=f[t+n]+1),i<n-1&&f[t+n+1]+m<a&&(a=f[t+n+1]+m),i>0&&f[t+n-1]+m<a&&(a=f[t+n-1]+m)),f[t]=a}let h=new Float32Array(a),v=new Float32Array(a),b=new Float32Array(a);for(let e=0;e<a;e++)h[e]=f[e]*s*(c[e]?1:-1),v[e]=Math.max(0,Math.min(4,i[e]));xe(v,b,n,r,Math.max(1,Math.round(11/s)));let x=Math.max(1,Math.round(4.5/s));H(h,b,n,r,x),H(h,b,n,r,x),H(v,b,n,r,x);let S=new Float32Array(a);for(let e=0,t=0;e<r;e++)for(let a=0;a<n;a++,t++){let o=i[a<n-1?t+1:t]-i[a>0?t-1:t],c=i[e<r-1?t+n:t]-i[e>0?t-n:t];S[t]=Math.min(4,Math.hypot(o,c)/(2*s))}H(S,b,n,r,1);let C=new Uint16Array(a*4),w=y.toHalfFloat;for(let e=0;e<a;e++)C[e*4]=w(i[e]),C[e*4+1]=w(h[e]),C[e*4+2]=w(v[e]/4),C[e*4+3]=w(S[e]);let T=new g(C,n,r,t,d);return T.magFilter=T.minFilter=o,T.wrapS=T.wrapT=l,T.needsUpdate=!0,{tex:T,box:new _(n,r,e.width,e.depth),distAt:(t,i)=>{let a=Math.min(n-1.001,Math.max(0,(t/e.width+.5)*(n-1))),o=Math.min(r-1.001,Math.max(0,(i/e.depth+.5)*(r-1))),s=a|0,c=o|0,l=a-s,u=o-c,d=c*n+s;return(h[d]*(1-l)+h[d+1]*l)*(1-u)+(h[d+n]*(1-l)+h[d+n+1]*l)*u}}}function H(e,t,n,r,i){let a=(e,t,n,r,a,o)=>{for(let s=0;s<r;s++){let r=s*o,c=0,l=0;for(let t=0;t<i&&t<n;t++)c+=e[r+t*a],l++;for(let o=0;o<n;o++)o+i<n&&(c+=e[r+(o+i)*a],l++),o-i-1>=0&&(c-=e[r+(o-i-1)*a],l--),t[r+o*a]=c/l}};a(e,t,n,r,1,n),a(t,e,r,n,n,1)}function xe(e,t,n,r,i){for(let a=0;a<r;a++)for(let r=0;r<n;r++){let o=0;for(let t=Math.max(0,r-i),s=Math.min(n-1,r+i);t<=s;t++)e[a*n+t]>o&&(o=e[a*n+t]);t[a*n+r]=o}for(let a=0;a<r;a++)for(let o=0;o<n;o++){let s=0;for(let e=Math.max(0,a-i),c=Math.min(r-1,a+i);e<=c;e++)t[e*n+o]>s&&(s=t[e*n+o]);e[a*n+o]=s}}var Se=new c(.85,.86,.78),Ce=new c(`#ffc070`),we=new c(`#8c9150`),Te=new c(`#7398a0`),U={uWaveAmp:{value:E.water.waveHeight},uFineC:{value:new b},uFineH:{value:80},uWind:{value:0},uGust:{value:0}},W=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Ee=.008,G=new b,K=!1,De=0;function Oe(e,t,n,r){let i=U,a=.13+e*.042,o=!K||Math.hypot(r.x-G.x,r.z-G.y)>200,s=K?Math.min(1,n*.3):1;i.uWaveAmp.value+=(a-i.uWaveAmp.value)*s,i.uWind.value+=(e-i.uWind.value)*s,i.uGust.value+=Math.max(0,Math.min(.1,q.t-De))*(.8+.45*i.uWind.value),De=q.t,G.set(r.x,r.z),K=!0,X?.setWind(i.uWind.value,i.uWaveAmp.value);let c=z.uFftW.value,l=z.uFftO.value;if(Math.hypot(t.x,t.z)<1e-6)return;let u=Math.atan2(c.y,c.x),d=Math.atan2(t.z,t.x)-u;d=Math.atan2(Math.sin(d),Math.cos(d)),o?X?.restart():d=Math.sign(d)*Math.min(Math.abs(d),Ee*n);let f=r.x*c.x+r.z*c.y,p=-r.x*c.y+r.z*c.x;c.set(Math.cos(u+d),Math.sin(u+d)),l.x+=f-(r.x*c.x+r.z*c.y),l.y+=p-(-r.x*c.y+r.z*c.x)}var q={t:0},J=null,Y=null;function ke(e,t,n=q.t){let r=E.water.level;if(!X)return r;let i=U,a=1-W(.7,.92,Math.max(Math.abs(e-i.uFineC.value.x),Math.abs(t-i.uFineC.value.y))/i.uFineH.value);if(!J||!J.inBounds(e,t,98))return r+X.height(e,t,n,a);let o=Y.distAt(e,t),s=W(3,18,o),c=0;if(s>0&&(c=X.height(e,t,n,a)*Math.max(.35,W(.25,3.5,-J.heightAt(e,t)))),s>=1)return r+c;let l=Y.distAt(e+3,t)-Y.distAt(e-3,t),u=Y.distAt(e,t+3)-Y.distAt(e,t-3),d=Math.max(1,Math.hypot(l,u)),f=X.height(e+l/d*(9-o),t+u/d*(9-o),n,a),p=f*(f>0?1.5:.35)+.02-Math.max(0,-o-1)*.07;return r+p+(c-p)*s}var X=null;function Ae(){return X??=new ve}function je(e,n){if(!n)return null;let{cols:r,rows:i,west:a,east:s,south:c,north:u,lakeLevel:d}=n.meta,f=r*2,p=i*2,m=e.lonLatToWorld(a,u),h=e.lonLatToWorld(s,c),v=(h.x-m.x)/(f-1),y=(h.z-m.z)/(p-1),b=e.width/2,x=e.depth/2,S=f*p,C=new Float32Array(S),w=new Float32Array(S);for(let t=0;t<p;t++)for(let a=0;a<f;a++){let o=m.x+a*v,s=m.z+t*y,c=t*f+a,l;if(Math.abs(o)<b&&Math.abs(s)<x)l=e.heightAt(o,s);else{let o=a/(f-1)*(r-1),s=t/(p-1)*(i-1),c=Math.min(r-2,Math.floor(o)),u=Math.min(i-2,Math.floor(s)),m=o-c,h=s-u,g=u*r+c,_=n.H,v=(_[g]*(1-m)+_[g+1]*m)*(1-h)+(_[g+r]*(1-m)+_[g+r+1]*m)*h;l=v<=d+.5?-1:Math.max(.2,(v-d)*e.yScale)}let u=l<=.05;C[c]=l,w[c]=u?1e9:0}let D=Math.abs(v),O=Math.abs(y),k=Math.hypot(D,O);for(let e=0;e<p;e++)for(let t=0;t<f;t++){let n=e*f+t;if(!w[n])continue;let r=w[n];t>0&&(r=Math.min(r,w[n-1]+D)),e>0&&(r=Math.min(r,w[n-f]+O),t>0&&(r=Math.min(r,w[n-f-1]+k)),t<f-1&&(r=Math.min(r,w[n-f+1]+k))),w[n]=r}for(let e=p-1;e>=0;e--)for(let t=f-1;t>=0;t--){let n=e*f+t;if(!w[n])continue;let r=w[n];t<f-1&&(r=Math.min(r,w[n+1]+D)),e<p-1&&(r=Math.min(r,w[n+f]+O),t<f-1&&(r=Math.min(r,w[n+f+1]+k)),t>0&&(r=Math.min(r,w[n+f-1]+k))),w[n]=r}let{lakeBottomPerCell:ee,lakeBottomMax:te}=E.terrain,A=new Uint8Array(S*4);for(let t=0;t<S;t++){let n=w[t]/e.cellX,r=w[t]>0?-Math.min(te,.6+n*ee):C[t];A[t*4]=Math.round(T.clamp((r+25)/35,0,1)*255),A[t*4+3]=255}let j=new g(A,f,p,t);return j.magFilter=j.minFilter=o,j.wrapS=j.wrapT=l,j.needsUpdate=!0,{tex:j,box:new _(m.x,m.z,h.x-m.x,h.z-m.z)}}var Z={uDepthFar:{value:null},uFarBox:{value:new _(0,0,0,0)}},Q={uShore:{value:null},uShoreB:{value:new _(2,2,1,1)}},Me=`
  uniform sampler2D uShore; uniform vec4 uShoreB;
  vec4 shoreAt(vec2 p) { return textureLod(uShore, ((p / uShoreB.zw + 0.5) * (uShoreB.xy - 1.0) + 0.5) / uShoreB.xy, 0.0); }
  float gentleOf(vec4 s) { return 1.0 - smoothstep(0.15, 0.6, s.z); }
  const float SHORE_IN = 1.0;
`,Ne={...z,...Z,...Q,uFineC:U.uFineC,uFineH:U.uFineH,uWind:U.uWind,uGust:U.uGust},$=`
  uniform vec2 uFineC; uniform float uFineH, uWind, uGust;
  uniform sampler2D uFft0, uFft1, uFft2, uFftN0, uFftN1, uFftN2, uFftFoam; uniform vec3 uFftL, uFftAmp; uniform vec2 uFftW, uFftO, uFftFoamC;
  uniform sampler2D uDepthFar; uniform vec4 uFarBox;
  ${Me}
  vec2 groundShore(vec2 p) {
    vec2 q = uShoreB.zw * 0.5 - abs(p);
    float e = min(q.x, q.y);
    float k = smoothstep(58.0, 138.0, e);
    float g = k > 0.0 ? shoreAt(p).x : 0.0;
    if (k >= 1.0) return vec2(g, 1.0);
    float f = uFarBox.z > 0.0 ? texture2D(uDepthFar, (p - uFarBox.xy) / uFarBox.zw).r * 35.0 - 25.0 : -25.0;
    return vec2(mix(f, g, k), k);
  }
  float waterDepthAt(vec2 p) { return -groundShore(p).x; }
  float wh21(vec2 p){ p = fract(mod(p, 1024.0) * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float wvn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(wh21(i), wh21(i + vec2(1, 0)), f.x), mix(wh21(i + vec2(0, 1)), wh21(i + vec2(1, 1)), f.x), f.y); }
  vec2 fftQ(vec2 p) { return vec2(dot(p, uFftW), dot(p, vec2(-uFftW.y, uFftW.x))) + uFftO; }
  vec2 fftUV(vec2 q, float l) { return q / l + 0.501953125; }
  vec3 fftWorld(vec3 d) { return vec3(d.x * uFftW.x - d.z * uFftW.y, d.y, d.x * uFftW.y + d.z * uFftW.x); }
  vec3 fftOffset(vec2 p, float fine) {
    vec2 q = fftQ(p);
    vec3 d = texture2D(uFft0, fftUV(q, uFftL.x)).zxw;
    if (fine > 0.0) d += texture2D(uFft1, fftUV(q, uFftL.y)).zxw * fine;
    return fftWorld(d);
  }
  float fineW(vec2 p) { vec2 d = abs(p - uFineC) / uFineH; return 1.0 - smoothstep(0.7, 0.92, max(d.x, d.y)); }
  vec2 toWater(vec2 p) {
    vec2 g = vec2(shoreAt(p + vec2(3.0, 0.0)).y - shoreAt(p - vec2(3.0, 0.0)).y, shoreAt(p + vec2(0.0, 3.0)).y - shoreAt(p - vec2(0.0, 3.0)).y);
    return g / max(length(g), 1.0);
  }
  float runAt(vec2 p, float s, float fine) {
    float ys = fftOffset(p + toWater(p) * (9.0 - s), fine).y;
    return ys * (ys > 0.0 ? 1.5 : 0.35) + 0.02;
  }
  float reachOf(float run, float gentle, float fine) { return gentle * clamp(run, -0.4, 1.2) * 9.0 * (run > 0.0 ? fine : 1.0); }
  float filmK(float gentle) { return smoothstep(0.0, 0.25, gentle); }
  float waterLevel(vec2 p, float fine) {
    vec2 gk = groundShore(p);
    float calm = smoothstep(0.25, 3.5, -gk.x);
    if (gk.y < 0.5) return calm > 0.0 ? fftOffset(p, fine).y * calm : 0.0;
    vec4 sh = shoreAt(p);
    float s = sh.y;
    if (s < -45.0) return -1.0;
    float open = smoothstep(3.0, 18.0, s), y = 0.0;
    if (open > 0.0) y = fftOffset(p, fine).y * max(0.35, calm);
    if (open >= 1.0) return y;
    float run = runAt(p, s, fine), gentle = gentleOf(sh);
    y = mix(run - max(0.0, -s - 1.0) * 0.07, y, open);
    if (gentle > 0.0 && s < 3.0 && s > -reachOf(run, gentle, fine) - 3.0) y = max(y, sh.x + 0.12 * filmK(gentle));
    return y;
  }
  vec2 waterXZ(vec2 p, float fine) {
    vec2 gk = groundShore(p);
    float k = smoothstep(0.25, 3.5, -gk.x) * (gk.y < 0.5 ? 1.0 : smoothstep(4.0, 18.0, shoreAt(p).y));
    return k > 0.0 ? fftOffset(p, fine).xz * k : vec2(0.0);
  }
`,Pe=`
  #include <common>
  #include <fog_pars_vertex>
  uniform float uTime;
  varying vec3 vWorld;
  varying vec2 vP0;
  ${$}
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vP0 = wp.xz;
    #ifdef WAVES
      vec2 p0 = wp.xz;
      #ifdef FINE
        vec2 d = abs(p0 - uFineC);
        float e = uFineH - 0.25;
        if (d.x > e || d.y > e) {
          float t = d.x > e ? p0.y : p0.x;
          float t0 = floor(t / 10.0) * 10.0, f = (t - t0) / 10.0;
          vec2 a = d.x > e ? vec2(p0.x, t0) : vec2(t0, p0.y);
          vec2 b = d.x > e ? vec2(p0.x, t0 + 10.0) : vec2(t0 + 10.0, p0.y);
          wp.y += mix(waterLevel(a, 0.0), waterLevel(b, 0.0), f);
          wp.xz += mix(waterXZ(a, 0.0), waterXZ(b, 0.0), f);
        } else {
          float fw = fineW(p0);
          wp.y += waterLevel(p0, fw);
          wp.xz += waterXZ(p0, fw);
        }
      #else
        wp.y += waterLevel(p0, 0.0);
        wp.xz += waterXZ(p0, 0.0);
      #endif
    #endif
    vWorld = wp.xyz;
    vec4 mvPosition = viewMatrix * wp;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }`,Fe=`
  #include <common>
  #include <fog_pars_fragment>
  uniform float uTime;
  ${$}
  ${O}
  ${ee}
  uniform vec3 uDeep, uMid, uShallow, uFoam, uSky, uSunColor, uSunDir;
  uniform vec2 uCenter;
  uniform float uInner, uOuter;
  uniform float uLight;
  uniform float uRain;
  uniform sampler2D uSkyEnv;
  uniform sampler2D uSkyline0, uSkyline1;
  uniform vec2 uSkyAnchor0, uSkyAnchor1;
  uniform float uSkyMix;
  uniform vec3 uLand, uMount;
  uniform float uRefl;
  #define MAX_OBJ 8
  #define OBJ_LOOP ${A?`MAX_OBJ`:`uObjN`}
  uniform int uObjN;
  uniform vec4 uSplash[4];
  uniform vec4 uObjA[MAX_OBJ];
  uniform vec4 uObjB[MAX_OBJ];
  uniform vec3 uObjC[MAX_OBJ];
  uniform vec4 uObjD[MAX_OBJ];
  uniform vec4 uHull;
  uniform vec2 uHullK;
  uniform float uHullW[17];
  uniform float uBodyR;
  float groundExact(vec2 p) {
    vec2 g = (p / uShoreB.zw + 0.5) * (uShoreB.xy - 1.0);
    vec2 c = clamp(floor(g), vec2(0.0), uShoreB.xy - 2.0);
    vec2 f = g - c;
    ivec2 i = ivec2(c);
    float h00 = texelFetch(uShore, i, 0).r, h01 = texelFetch(uShore, i + ivec2(1, 0), 0).r;
    float h10 = texelFetch(uShore, i + ivec2(0, 1), 0).r, h11 = texelFetch(uShore, i + ivec2(1, 1), 0).r;
    return f.x + f.y <= 1.0 ? h00 + f.x * (h01 - h00) + f.y * (h10 - h00) : h11 + (1.0 - f.x) * (h10 - h11) + (1.0 - f.y) * (h01 - h11);
  }
  float shel1(vec2 p, float d) {
    float g = -waterDepthAt(p - uFftW * d);
    return g > 0.3 ? smoothstep(0.15, 1.0, d / (40.0 + 14.0 * min(g, 10.0))) : 1.0;
  }
  float gustAt(vec2 p) {
    if (uWind < 2.0) return 0.0;
    vec2 a = (fftQ(p) - vec2(uGust, 0.0)) * vec2(0.02, 0.04);
    float n = wvn(a) * 0.62 + wvn(a * 2.3 + vec2(uTime * 0.06, 5.2)) * 0.38;
    float w = smoothstep(3.0, 16.0, uWind), th = mix(0.74, 0.3, w);
    float k = smoothstep(th, th + 0.16, n) * (0.35 + 0.65 * w);
    return k > 0.0 ? k * min(min(min(shel1(p, 12.0), shel1(p, 30.0)), min(shel1(p, 60.0), shel1(p, 110.0))), shel1(p, 180.0)) : 0.0;
  }
  varying vec3 vWorld;
  varying vec2 vP0;
  bool nearObj(vec2 d, vec2 hs, float pad) {
    float R = max(hs.x, hs.y) * (1.0 + pad / min(hs.x, hs.y));
    return dot(d, d) < R * R;
  }
  #define SKY_N 1024.0
  float rayT(vec2 q, vec2 r, float d) {
    float b = dot(q, r), c = dot(q, q) - d * d, disc = b * b - c;
    return (d <= 0.0 || disc < 0.0) ? -1.0 : -b + sqrt(disc);
  }
  vec4 ridgeHit(vec2 hd, vec2 q, vec2 r, float tR) {
    float t = rayT(q, r, hd.y);
    if (t <= 0.0) return vec4(0.0);
    float w = 0.4 + t * 0.006;
    float a = smoothstep(-w, w, hd.x - tR * t);
    return vec4(a, a * hd.y, a * clamp(tR * t / max(hd.x, 1.0), 0.0, 1.0), 0.0);
  }
  float azU(vec2 v) { return fract(atan(v.x, -v.y) * 0.15915494) * SKY_N - 0.5; }
  vec4 layerHit(sampler2D tex, vec2 q, vec2 r, float tR, float d0, bool far) {
    float t0 = rayT(q, r, d0);
    float fa = azU(t0 > 0.0 ? q + r * t0 : r);
    float i0 = floor(fa), fw = fa - i0;
    vec4 s0 = texture2D(tex, vec2((i0 + 0.5) / SKY_N, 0.5)), s1 = texture2D(tex, vec2((i0 + 1.5) / SKY_N, 0.5));
    return mix(ridgeHit(far ? s0.zw : s0.xy, q, r, tR), ridgeHit(far ? s1.zw : s1.xy, q, r, tR), fw);
  }
  vec4 skyHit(sampler2D tex, vec2 anchor, vec3 R, float tR) {
    vec2 q = vWorld.xz - anchor, r = R.xz / max(length(R.xz), 1e-5);
    float fa = azU(r);
    vec4 sk = texture2D(tex, vec2((floor(fa) + 0.5) / SKY_N, 0.5));
    vec4 A = layerHit(tex, q, r, tR, sk.y, false);
    vec4 B = layerHit(tex, q, r, tR, sk.w, true);
    return A + (1.0 - A.x) * B;
  }
  void main() {
    float r = length(vP0 - uCenter);
    if (r < uInner || r > uOuter) discard;
    #ifdef HOLE
      vec2 dh = abs(vP0 - uFineC);
      if (dh.x < uFineH && dh.y < uFineH) discard;
    #endif
    if (uHull.w > 0.0) {
      vec2 dh = vWorld.xz - uHull.xy;
      float hc = cos(uHull.z), hs = sin(uHull.z), hz = dh.x * hs + dh.y * hc - uHullK.x;
      if (abs(hz) < uHull.w) {
        float hi = (hz + uHull.w) / uHullK.y;
        int h0 = int(clamp(floor(hi), 0.0, 15.0));
        if (abs(dh.x * hc - dh.y * hs) < mix(uHullW[h0], uHullW[h0 + 1], hi - float(h0))) discard;
      }
    }
    vec2 gs = groundShore(vWorld.xz);
    float inMap = step(0.99, gs.y);
    vec4 sh = inMap > 0.0 ? shoreAt(vWorld.xz) : vec4(gs.x, 60.0, 0.0, 0.0);
    float depthS = vWorld.y - (inMap > 0.0 ? groundExact(vWorld.xz) : gs.x), depth = max(0.0, depthS);
    vec3 col = mix(uShallow, uMid, smoothstep(0.4, 5.0, depth));
    col = mix(col, uDeep, smoothstep(5.0, 22.0, depth));
    float rip = gustAt(vWorld.xz);
    for (int i = 0; i < OBJ_LOOP; i++) {
      vec2 d = vWorld.xz - uObjA[i].xy, hs = max(uObjB[i].xy, vec2(0.1));
      float reach = 1.5 + 1.6 * max(hs.x, 0.3) + 0.25 * uWind;
      if (i < uObjN && uObjD[i].z >= 0.0 && nearObj(d, hs, reach)) {
      float c = cos(uObjA[i].z), sn = sin(uObjA[i].z);
      vec2 loc = vec2(d.x * c - d.y * sn, d.x * sn + d.y * c);
      float dEdge = (length(loc / hs) - 1.0) * min(hs.x, hs.y);
      float still = 1.0 - smoothstep(0.03, 0.25, uObjA[i].w);
      float lee = smoothstep(-0.1, 0.6, dot(normalize(d + 1e-4), uFftW)) * smoothstep(1.5, 5.0, uWind);
      float halo = (1.0 - smoothstep(0.0, reach, dEdge)) * smoothstep(-0.6, 0.0, dEdge);
      rip = max(rip, halo * still * lee * 0.85);
      }
    }
    float splashFoam = 0.0;
    if (uSplash[0].w + uSplash[1].w + uSplash[2].w + uSplash[3].w > 0.0) for (int i = 0; i < 4; i++) {
      vec4 sp = uSplash[i];
      float age = sp.z, str = max(sp.w, 0.0);
      float R = 0.8 + (2.0 + 4.0 * str) * sqrt(age);
      float dd = length(vWorld.xz - sp.xy);
      if (sp.w > 0.0 && dd < R + 2.5) {
      float band = 0.5 + 0.6 * age;
      float D = max(0.0, 1.0 - abs(dd - R) / band) * (1.0 - smoothstep(0.5, 3.0, age));
      D = max(D, (1.0 - smoothstep(0.0, R * 0.85, dd)) * (1.0 - smoothstep(0.0, 1.4, age)));
      float sn = wvn(vWorld.xz * 1.2 + sp.xy * 0.37) * 0.7 + wvn(vWorld.xz * 3.1 - sp.xy) * 0.3;
      float fS = D * str * 1.2 - (0.1 + 0.9 * (1.0 - sn));
      splashFoam = max(splashFoam, smoothstep(-0.04, 0.04, fS));
      rip = max(rip, (1.0 - smoothstep(R, R + 2.5, dd)) * (1.0 - smoothstep(1.0, 4.0, age)) * str);
      }
    }
    float camDistF = length(vWorld.xz - cameraPosition.xz);
    vec2 q = fftQ(vP0);
    vec4 A = texture2D(uFftN0, fftUV(q, uFftL.x)), B = texture2D(uFftN1, fftUV(q, uFftL.y));
    float fftFold = A.a + 1.5 * B.a;
    vec3 a = A.xyz * 2.0 - 1.0, b = B.xyz * 2.0 - 1.0, c = vec3(0.0, 1.0, 0.0);
    vec2 uvC = fftUV(q, uFftL.z), gxC = dFdx(uvC), gyC = dFdy(uvC);
    if (camDistF < 170.0) c = mix(textureGrad(uFftN2, uvC, gxC, gyC).xyz * 2.0 - 1.0, c, smoothstep(40.0, 170.0, camDistF));
    b.xz *= mix(0.85, 1.25, rip);
    c.xz *= mix(0.6, 1.9, rip);
    vec3 n = vec3(a.x + b.x + c.x, a.y * b.y * c.y, a.z + b.z + c.z);
    n.xz *= smoothstep(0.1, 2.5, depth) * smoothstep(1.0, 14.0, sh.y);
    n = normalize(fftWorld(normalize(n)));
    vec3 V = normalize(cameraPosition - vWorld);
    float diff = 0.65 + 0.35 * max(0.0, dot(n, uSunDir));
    col *= diff * uLight;
    float fresW = min(0.85, 0.02 + 0.98 * pow(1.0 - max(0.0, dot(n, V)), 5.0));
    vec3 refl = uSky;
    float landK = 0.0;
    vec3 landC = vec3(0.0);
    float objK = 0.0;
    vec3 objC = vec3(0.0);
    if (uRefl > 0.5 && uMirOn < 0.5) {
      vec3 nR = normalize(mix(vec3(0.0, 1.0, 0.0), n, uRefl > 2.5 ? 0.0 : 0.8));
      vec3 R = reflect(-V, nR);
      R.y = max(R.y, 0.002);
      vec2 euv = vec2(atan(R.z, R.x) * 0.15915494 + 0.5, asin(clamp(R.y, -1.0, 1.0)) * 0.31830989 + 0.5);
      refl = textureLod(uSkyEnv, euv, 0.0).rgb;
      float hl = max(length(R.xz), 1e-4);
      float tR = R.y / hl;
      vec4 hh;
      if (uSkyMix < 0.001) hh = skyHit(uSkyline0, uSkyAnchor0, R, tR);
      else if (uSkyMix > 0.999) hh = skyHit(uSkyline1, uSkyAnchor1, R, tR);
      else hh = mix(skyHit(uSkyline0, uSkyAnchor0, R, tR), skyHit(uSkyline1, uSkyAnchor1, R, tR), uSkyMix);
      for (int i = 0; i < OBJ_LOOP; i++) {
        vec2 dirH = R.xz / hl;
        vec2 rel = uObjA[i].xy - vWorld.xz;
        float s = dot(rel, dirH);
        float dd = length(rel - dirH * s);
        float r = max(uObjB[i].w, 0.01), h = max(uObjB[i].z, 0.01);
        if (i < uObjN && dd < r * 1.25 && s > -r * 0.7) {
        float k = (1.0 - smoothstep(r * 0.3, r * 1.25, dd)) * (1.0 - smoothstep(h * 0.45, h * 1.3, tR * s));
        k *= smoothstep(-0.15 * h, 0.4 * h, tR * s) * smoothstep(-r * 0.7, r * 0.3, s);
        if (k > objK) { objK = k; objC = uObjC[i]; }
        }
      }
      if (hh.x > 0.001) {
        float dl = hh.y / max(hh.x, 1e-3), up = hh.z / max(hh.x, 1e-3);
        vec2 sh = normalize(uSunDir.xz + 1e-4), vh = -R.xz / hl;
        float face = mix(max(0.0, dot(vh, sh)), 1.0, smoothstep(0.35, 0.85, uSunDir.y));
        float lit = uLight * (0.12 + 0.88 * face * smoothstep(-0.03, 0.15, uSunDir.y));
        vec3 land = mix(uLand * 0.45, uLand * 0.8, up) * lit;
        land = mix(land, uMount, smoothstep(400.0, 1600.0, dl));
        landK = hh.x;
        landC = land;
      }
    }
    float ssK = 0.0;
    vec3 ssC = vec3(0.0);
    if (uMirOn > 0.5) {
      float rs = mix(0.55, 0.2, smoothstep(60.0, 400.0, camDistF));
      vec3 Rs = reflect(-V, normalize(vec3(n.x * rs, n.y, n.z * rs)));
      Rs.y = max(Rs.y, 0.004);
      vec3 mc = mirrorTrace(vec3(vWorld.x, 0.0, vWorld.z), normalize(Rs), ssK);
      ssC = mc;
      refl = mc;
      landK = objK = 0.0;
    } else if (uSsrOn > 0.0 && fresW > 0.025) {
      float rs = mix(0.55, 0.2, smoothstep(60.0, 400.0, camDistF));
      vec3 Rs = reflect(-V, normalize(vec3(n.x * rs, n.y, n.z * rs)));
      Rs.y = max(Rs.y, 0.004);
      vec4 sky = vec4(0.0), hit = ssrTrace(vec3(vWorld.x, max(vWorld.y, 0.02), vWorld.z), normalize(Rs), sky);
      hit.a *= uSsrOn;
      sky.a *= uSsrOn * (1.0 - hit.a);
      refl = mix(refl, sky.rgb, sky.a);
      ssK = hit.a;
      ssC = hit.rgb;
      landK *= 1.0 - max(ssK, sky.a);
      objK *= 1.0 - max(ssK, sky.a);
    }
    refl = mix(refl, uSky * 0.8, rip * 0.6);
    landK *= 1.0 - 0.6 * rip;
    objK *= 1.0 - 0.5 * rip;
    ssK *= 1.0 - 0.45 * rip;
    col = mix(col, col * vec3(0.74, 0.81, 0.86), rip * 0.75);
    {
      float crest = clamp((dot(V, -uSunDir) + 0.5) / 1.5, 0.0, 1.0) * clamp(dot(n, -uSunDir) + 0.3, 0.0, 1.0);
      float hgt = clamp(vWorld.y / max(2.5 * uFftAmp.x, 0.05), 0.0, 1.0);
      col += vec3(0.10, 0.40, 0.34) * crest * crest * (0.25 + 0.75 * hgt) * uLight * smoothstep(-0.02, 0.2, uSunDir.y)
        * (1.0 - smoothstep(600.0, 1400.0, camDistF));
    }
    col = mix(col, refl, fresW * (1.0 - 0.6 * rip));
    float rimR = smoothstep(1.5, 9.0, sh.y);
    landK *= rimR;
    ssK *= mix(0.35, 1.0, rimR);
    col = mix(col, landC, landK * min(1.0, fresW * 1.55 + 0.1));
    col = mix(col, objC * uLight * 0.55, objK * 0.7 * min(1.0, fresW * 1.6 + 0.3));
    col = mix(col, ssC, ssK * min(1.0, fresW * 1.4 + 0.06));
    vec3 H = normalize(uSunDir + V), fw = fwidth(n);
    float a2 = max(0.0009 + 1.5 * dot(fw, fw), 0.6 * uBodyR * uBodyR);
    float nh = max(dot(n, H), 0.0), dn = nh * nh * (a2 - 1.0) + 1.0;
    float D = a2 / (3.14159 * dn * dn);
    float nl = max(dot(n, uSunDir), 0.0), nv = max(dot(n, V), 0.05);
    float Fs = 0.02 + 0.98 * pow(1.0 - max(dot(V, H), 0.0), 5.0);
    float spec = min(D * Fs * nl / (4.0 * nv), 40.0) * (1.0 - max(landK, ssK)) * 2.2;
    col += uSunColor * spec;
    float shoreFade = smoothstep(0.0, clamp(fwidth(depthS) * 1.8, 0.04, 0.08), depthS), thinK = 0.0, foam = 0.0;
    if (inMap < 0.5) shoreFade = 1.0;
    else if (sh.y < 30.0) {
      float nz = wvn(vWorld.xz * 0.35 + uTime * 0.05) * 0.6 + wvn(vWorld.xz * 1.3 - uTime * 0.07) * 0.4;
      float gentle = gentleOf(sh), film = filmK(gentle);
      float sd = depthS / max(sh.w, 0.04);
      if (film > 0.0) {
        float fw = fineW(vWorld.xz);
        sd = mix(sd, sh.y + reachOf(runAt(vWorld.xz, sh.y, fw), gentle, fw) - SHORE_IN * gentle, film);
        shoreFade = mix(shoreFade, 1.0, film);
      }
      float lace = smoothstep(0.3, 0.75, wvn(vWorld.xz * 0.8 + vec2(uTime * 0.12, -uTime * 0.05)) * 0.65 + wvn(vWorld.xz * 2.6 - uTime * 0.1) * 0.35);
      float rimSteep = smoothstep(0.0, 0.03, depth) * (1.0 - smoothstep(0.03, 0.14 + nz * 0.16, depth));
      float rimField = smoothstep(0.0, 0.35, sd) * (1.0 - smoothstep(0.4, 1.6 + nz * 1.6 + (1.0 - gentle) * 1.8, sd));
      foam = max(rimField, rimSteep * (1.0 - gentle)) * (0.35 + 0.65 * lace);
      float brk = smoothstep(0.6, 1.7, vWorld.y / max(uFftAmp.x, 0.05)) * smoothstep(0.12, 0.4, depth) * (1.0 - smoothstep(1.2, 4.0, depth)) * smoothstep(1.0, 5.0, sd);
      foam = max(foam, brk * lace * smoothstep(2.0, 7.0, uWind) * 0.8);
      float graze = (1.0 - smoothstep(0.06, 0.3, V.y)) * smoothstep(-1.0, 1.5, sh.y);
      shoreFade *= mix(1.0, max(smoothstep(0.0, 0.6, sd), graze), film);
      thinK = (gentle * (1.0 - smoothstep(0.3, 4.0, sd)) * 0.6 + gentle * (1.0 - smoothstep(2.0, 16.0, sd)) * 0.4) * (0.3 + 0.7 * graze);
    }
    foam = max(foam, splashFoam);
    float caps = 0.0;
    {
      vec2 fuv = (vWorld.xz - uFftFoamC) / 240.0 + 0.5;
      float inSpan = smoothstep(0.0, 0.12, min(min(fuv.x, fuv.y), min(1.0 - fuv.x, 1.0 - fuv.y)));
      vec2 fh = inSpan > 0.0 ? texture2D(uFftFoam, fuv).rg * inSpan : vec2(0.0);
      float foldK = smoothstep(0.08, 0.22, fftFold) * smoothstep(6.0, 14.0, uWind) * 0.5 * (1.0 - smoothstep(250.0, 900.0, camDistF));
      if (depth >= 3.0 && max(max(fh.r, fh.g), foldK) > 0.0) {
      float pn = wvn((q - vec2(uGust * 0.6, 0.0)) * vec2(0.0055, 0.011)) * 0.6 + wvn((q - vec2(uGust * 0.8, 0.0)) / 62.0 + 7.3) * 0.4;
      float pth = mix(0.66, 0.38, smoothstep(7.0, 17.0, uWind));
      if (pn > pth) {
      float flick = wvn(q * vec2(0.09, 0.16) + vec2(uTime * 0.22, 3.7)) * 0.65 + wvn(q * 0.27 - vec2(0.0, uTime * 0.31)) * 0.35;
      float young = max(fh.g, foldK * smoothstep(0.5, 0.68, flick));
      float old = max(0.0, fh.r - fh.g);
      float fn = wvn(q * vec2(0.9, 2.2) + vec2(uTime * 0.3, 0.0)) * 0.55 + wvn(q * vec2(3.1, 6.5)) * 0.3 + wvn(vP0 * 13.0) * 0.15;
      float dense = smoothstep(0.35, 0.7, young * (0.35 + 1.0 * fn));
      float lace = smoothstep(0.55, 0.85, fn) * smoothstep(0.05, 0.45, old) * 0.45;
      caps = max(dense * 0.92, lace) * smoothstep(pth, pth + 0.18, pn);
      }
      }
    }
    foam = clamp(foam + caps * step(3.0, depth), 0.0, 1.0);
    for (int i = 0; i < OBJ_LOOP; i++) {
      vec2 d = vWorld.xz - uObjD[i].xy, hs = max(uObjB[i].xy, vec2(0.01));
      if (i < uObjN && uObjD[i].z >= 0.01 && nearObj(d, hs, 0.6)) {
      float c = cos(uObjD[i].w), s = sin(uObjD[i].w);
      vec2 loc = vec2(d.x * c - d.y * s, d.x * s + d.y * c);
      float e = length(loc / hs);
      float dEdge = (e - 1.0) * min(hs.x, hs.y);
      float rn = wvn(loc * 2.4 + uTime * vec2(0.7, -0.9)) * 0.6 + wvn(loc * 5.0 - uTime * 1.3) * 0.4;
      float band = 0.42 * (0.55 + 0.7 * rn);
      float ring = (1.0 - smoothstep(0.0, band, dEdge)) * smoothstep(-0.6, -0.05, dEdge);
      ring *= smoothstep(0.25, 0.55, rn + 0.25 * sin(uTime * 2.1 + float(i) * 1.7 + atan(loc.x, loc.y) * 3.0));
      foam = max(foam, ring * 0.73 * uObjD[i].z);
      }
      float bow = (i < uObjN) ? uObjA[i].w : 0.0;
      vec2 db = vWorld.xz - uObjA[i].xy;
      if (bow > 0.02 && length(db) < 2.0 * uObjB[i].y + 0.5 * uObjB[i].x + 7.0) {
        float cb = cos(uObjA[i].z), sb = sin(uObjA[i].z);
        float lat = abs(db.x * cb - db.y * sb), fwd = db.x * sb + db.y * cb;
        float hw = max(uObjB[i].x, 0.1), hl = max(uObjB[i].y, 0.1);
        float behind = hl * 0.92 - fwd;
        float off = hw * 0.45 + max(behind, 0.0) * 0.37;
        float dA = behind > 0.0 ? lat - off : length(vec2(lat, behind * 1.6)) - hw * 0.45;
        float wA = 0.24 + max(behind, 0.0) * 0.05;
        float fadeB = 1.0 - smoothstep(hl * 1.1, hl * 2.0 + 4.0, behind);
        float D = max(0.0, 1.0 - (dA * dA) / (wA * wA)) * fadeB * bow * (0.8 - 0.025 * max(behind, 0.0));
        vec2 pb = vWorld.xz + vec2(0.0, uTime * 0.6);
        float nb = wvn(pb * 1.15) * 0.7 + wvn(pb * 2.8 + 9.1) * 0.3;
        float fb = D - (0.1 + 0.9 * (1.0 - nb));
        float wb = min(fwidth(fb) * 0.75, 0.06) + 0.004;
        foam = max(foam, smoothstep(-wb, wb, fb));
      }
    }
    float fl = smoothstep(0.15, 0.95, uLight);
    col = mix(col, uFoam * (0.07 + 0.93 * fl), foam * 0.92 * (0.55 + 0.45 * fl));
    if (uRain > 0.01) {
      float fade = 1.0 - smoothstep(14.0, 42.0, length(vWorld.xz - cameraPosition.xz));
      if (fade > 0.0) {
        float rip = 0.0;
        for (int k = 0; k < 2; k++) {
          vec2 sp = vWorld.xz * (k == 0 ? 1.15 : 0.8) + float(k) * 13.7;
          vec2 c = floor(sp);
          float h = wh21(c);
          float ph = fract(uTime * (1.1 + h) + h * 7.0);
          vec2 ctr = c + 0.25 + 0.5 * vec2(wh21(c + 3.1), wh21(c + 7.7));
          float d = length(sp - ctr);
          rip += (1.0 - smoothstep(0.0, 0.035, abs(d - ph * 0.25))) * (1.0 - ph) * step(h, uRain);
        }
        col += vec3(0.6, 0.66, 0.72) * rip * 0.55 * fade * (0.07 + 0.93 * smoothstep(0.15, 0.95, uLight));
      }
    }
    float alpha = mix(0.55, 0.93, smoothstep(0.2, 6.0, depth));
    if (uRefl > 1.5) { col = vec3(landK); alpha = 1.0; }
    alpha = max(alpha, foam * 0.95);
    alpha = max(alpha, thinK * 0.85);
    alpha *= shoreFade;
    col = mix(col, mix(uShallow, uFoam, 0.25) * (0.07 + 0.93 * fl), thinK * 0.55);
    if (!(dot(col, col) < 1e4)) col = vec3(0.0);
    if (!(alpha >= 0.0 && alpha <= 1.0)) alpha = 1.0;
    gl_FragColor = vec4(col, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }`,Ie=class{constructor(t,n,r=null){let i=E.palette,{patchSize:a,patchSegments:o}=E.water,s=a/2;this.uniforms=x.merge([e.fog,{uTime:{value:0},uDeep:{value:new c(i.waterDeep)},uMid:{value:new c(i.waterMid)},uShallow:{value:new c(i.waterShallow)},uFoam:{value:new c(i.foam)},uSky:{value:new c(i.skyMid)},uSunColor:{value:new c(i.sun)},uSunDir:{value:new C(-.45,.75,.35).normalize()},uCenter:{value:new b},uInner:{value:0},uOuter:{value:s*.985},uLight:{value:1},uRain:{value:0},uSkyEnv:{value:null},uLand:{value:new c(`#55663f`)},uMount:{value:new c(`#5f8a8c`)},uRefl:{value:1},uObjN:{value:0},uObjA:{value:Array.from({length:8},()=>new _)},uObjB:{value:Array.from({length:8},()=>new _)},uObjC:{value:Array.from({length:8},()=>new c)},uObjD:{value:Array.from({length:8},()=>new _)},uBodyR:{value:.05},uHull:{value:new _},uHullK:{value:new b(0,1)},uHullW:{value:Array(17).fill(0)},uSplash:{value:Array.from({length:4},()=>new _)}}]),Object.assign(this.uniforms,U,Ne,k,te);let l=je(n,r);l&&(Z.uDepthFar.value=l.tex,Z.uFarBox.value.copy(l.box)),J=n,this.setShore(be(n)),this.uniforms.uSkyEnv.value=D;let u={vertexShader:Pe,fragmentShader:Fe,transparent:!0,fog:!0,depthWrite:!1},d=new w({...u,uniforms:this.uniforms,defines:{WAVES:1,HOLE:1}}),f=new w({...u,uniforms:this.uniforms,defines:{WAVES:1,FINE:1}}),m=U.uFineH.value,h=new v(m*2,m*2,m*2,m*2);h.rotateX(-Math.PI/2),this.fine=new p(h,f),this.fine.renderOrder=1,this.fine.frustumCulled=!1,t.add(this.fine);let g={...this.uniforms,uInner:{value:s*.985},uOuter:{value:1e9}},y=new w({...u,uniforms:g}),T=new v(a,a,o,o);T.rotateX(-Math.PI/2),this.patch=new p(T,d),this.patch.renderOrder=1,this.patch.frustumCulled=!1,this.step=a/o;let O=new S(s*.97,E.horizon.radius*1.05,96,1);O.rotateX(-Math.PI/2),this.far=new p(O,y),this.far.position.y=-.02,this.far.renderOrder=1,this.far.frustumCulled=!1,t.add(this.patch,this.far)}applyDayNight(e,t=1,n=1){let r=this.uniforms;if(r.uLight.value=e.waterLight,r.uSky.value.copy(e.colors.skyMid),r.uLand.value.copy(we),r.uMount.value.copy(Te).multiply(e.colors.mountains),e.elevation>-2||!e.moonUp){r.uSunColor.value.copy(e.colors.sun).lerp(Ce,.45).multiplyScalar(Math.min(1.2,e.sunIntensity/2)*t),e.elevation>-2&&r.uSunDir.value.copy(e.sunDir);let n=1+T.clamp((8-e.elevation)/10,0,1)*.6;r.uBodyR.value=Math.atan(450*n/8360)}else{r.uSunColor.value.copy(Se).multiplyScalar(e.moonUp*n),r.uSunDir.value.copy(e.moonDir);let t=1+T.clamp((10-e.moonElevation)/12,0,1)*.15;r.uBodyR.value=Math.atan(.56*1300*t/8272)}}setSkyline(e){for(let t of[this.patch.material,this.far.material])Object.assign(t.uniforms,e);Object.assign(this.uniforms,e)}addSplash(e,t,n){let r=this.uniforms.uSplash.value,i=r.findIndex(e=>e.w<=0);i<0&&(i=r.reduce((e,t,n)=>t.z>r[e].z?n:e,0)),r[i].set(e,t,0,Math.min(1,n))}setShore(e){this.shore=Y=e,Q.uShore.value=e.tex,Q.uShoreB.value.copy(e.box)}setHull(e,t,n,r){let i=this.uniforms;if(!e)return void(i.uHull.value.w=0);let a=(e.z1-e.z0)/2;i.uHull.value.set(t,n,r,a),i.uHullK.value.set((e.z0+e.z1)/2,a/8),i.uHullW.value=e.w}setObjects(e){let t=this.uniforms,n=Math.min(8,e.length);for(let r=0;r<n;r++){let n=e[r];t.uObjA.value[r].set(n.x,n.z,n.heading,n.bow??0),t.uObjB.value[r].set(n.hw,n.hl,n.h,Math.max(n.hw,n.hl)*.75+.3),t.uObjC.value[r].set(n.color),t.uObjD.value[r].set(n.rx??n.x,n.rz??n.z,n.ring??1,n.rh??n.heading)}t.uObjN.value=n}setRain(e){this.uniforms.uRain.value=e}setSunDir(e){this.uniforms.uSunDir.value.copy(e).normalize()}update(e,t){e*=this.timeScale??1;let n=Math.max(0,Math.min(.1,e-this.uniforms.uTime.value));for(let e of this.uniforms.uSplash.value)e.w>0&&(e.z+=n)>4&&(e.w=0);this.uniforms.uTime.value=e,q.t=e;let r=Math.round(t.x/this.step)*this.step,i=Math.round(t.z/this.step)*this.step;this.patch.position.set(r,E.water.level,i);let a=Math.round(t.x/10)*10,o=Math.round(t.z/10)*10;this.fine.position.set(a,E.water.level,o),U.uFineC.value.set(a,o),this.far.position.x=r,this.far.position.z=i,this.uniforms.uCenter.value.set(r,i)}};export{Ie as a,Ae as c,ke as d,be as f,U as i,$ as l,Q as n,Oe as o,Ne as r,Me as s,Z as t,q as u};