import{n as e}from"./three.module-DuQwXmzc.js";import{$n as t,A as n,Er as r,Lt as i,O as a,Qr as o,Qt as s,Tt as c,U as l,Wr as u,Z as d,ar as f,ct as p,io as m,ir as h,j as g,jt as _,lr as v,no as y,qt as b,ro as x,sn as S,sr as C,tr as w}from"./three.core-BF58tRDi.js";import{i as T,o as E,t as D}from"./config-DU8RbQzb.js";import{n as O,r as k,t as A}from"./noise-EblY29bR.js";import{i as ee}from"./threeWords-CTu_CzM3.js";var j={},M={patch:null,tag:null,uniforms:null};function te(e){M.patch=e?.patch??null,M.tag=e?.tag??null,e?.uniforms&&(M.uniforms=e.uniforms);for(let e of le){let t=e.deref();t?t.needsUpdate=!0:le.delete(e)}}var N={on:!1,epoch:0,C:{value:new Float32Array([0,0,1e9,1e9])},A:{value:new Float32Array([1,0,0,0])},M:{value:new Float32Array([0,0,1,1])},E:{value:new Float32Array([0,0,0,0])},mask:{value:null}},ne=`
uniform vec4 globeC, globeA, globeM, globeE;
uniform sampler2D globeMask;
float gFogY = 0.0;
vec3 globeBend(vec3 p) {
  vec2 d0 = p.xz - globeC.xy;
  if (p.y > ${4e3.toFixed(1)}) return p;
  float R = globeC.z, C = globeC.w;
  vec2 U = globeA.xy, V = vec2(-U.y, U.x);
  float u = dot(d0, U), v = dot(d0, V);
  u -= C * floor(u / C + 0.5);
  v -= C * floor(v / C + 0.5);
  vec2 d = u * U + v * V;
  float s = length(d);
  float th = min(s / R, 3.14159);
  vec2 n = s > 1e-4 ? d / s : vec2(0.0);
#ifdef GLOBE_SINK
  ivec2 ms = textureSize(globeMask, 0);
  vec2 muv = ((p.xz - globeM.xy) * globeM.zw + 0.5) / vec2(ms);
#endif
  float r = R + p.y;
#ifdef GLOBE_SINK
  bool gOut = muv.x < 0.0 || muv.y < 0.0 || muv.x > 1.0 || muv.y > 1.0;
  if (gOut || texture(globeMask, muv).r > 0.5) r -= ${400 .toFixed(1)};
#endif
  return vec3(globeC.x + n.x * sin(th) * r, -R + cos(th) * r, globeC.y + n.y * sin(th) * r);
}
vec3 globeRot(vec3 p, vec3 w, float sgn) {
  vec2 d0 = p.xz - globeC.xy;
  float R = globeC.z, C = globeC.w;
  vec2 U = globeA.xy, V = vec2(-U.y, U.x);
  float u = dot(d0, U), v = dot(d0, V);
  u -= C * floor(u / C + 0.5);
  v -= C * floor(v / C + 0.5);
  vec2 d = u * U + v * V;
  float s = length(d);
  if (s < 1e-4) return w;
  float th = min(s / R, 3.14159) * sgn;
  vec2 n = d / s;
  vec3 a = vec3(n.y, 0.0, -n.x);
  return w * cos(th) + cross(a, w) * sin(th) + a * dot(a, w) * (1.0 - cos(th));
}
`,re=e=>`
#include <project_vertex>
{
  mat3 gVR = mat3(viewMatrix);
  vec3 gW = transpose(gVR) * (mvPosition.xyz - viewMatrix[3].xyz);
  gFogY = gW.y;
  mvPosition = viewMatrix * vec4(globeBend(gW), 1.0);
  gl_Position = projectionMatrix * mvPosition;
  ${e?`#ifndef FLAT_SHADED
  vNormal = normalize(gVR * globeRot(gW, transpose(gVR) * vNormal, 1.0));
  #endif`:``}
}`,ie=`
#include <worldpos_vertex>
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
  worldPosition.xyz = globeBend(worldPosition.xyz);
#endif`,ae=`vec4 mvPosition = modelViewMatrix[ 3 ];
  { vec3 gW = transpose(mat3(viewMatrix)) * (mvPosition.xyz - viewMatrix[3].xyz); gFogY = gW.y; mvPosition = viewMatrix * vec4(globeBend(gW), 1.0); }`;function oe(e,t){if(e.userData?.noGlobe||e.name?.startsWith(`Background`))return;let n=t.vertexShader;if(n.includes(`globeBend(`))return;let r=!1;if(n.includes(`#include <project_vertex>`))r=!e.userData?.globeNoSink,n=n.replace(`#include <project_vertex>`,re(n.includes(`#include <normal_pars_vertex>`)&&n.includes(`#include <normal_vertex>`))),n=n.replace(`#include <worldpos_vertex>`,ie);else if(e.isSpriteMaterial||n.includes(`vec4 mvPosition = modelViewMatrix[ 3 ];`))r=!0,n=n.replace(`vec4 mvPosition = modelViewMatrix[ 3 ];`,ae);else if(n.includes(`vec4 mvPosition = viewMatrix * wp;`)){let e=`vec3 V = normalize(cameraPosition - vWorld);`,r=t.fragmentShader.includes(e);n=n.replace(`vec4 mvPosition = viewMatrix * wp;`,`vec3 gB = globeBend(wp.xyz); gFogY = wp.y;`+(r?` vGlobeV = globeRot(wp.xyz, cameraPosition - gB, -1.0);`:``)+` vec4 mvPosition = viewMatrix * vec4(gB, 1.0);`),r&&(n=`varying vec3 vGlobeV;
`+n,t.fragmentShader=`varying vec3 vGlobeV;
`+t.fragmentShader.replace(e,`vec3 V = normalize(vGlobeV);`))}else return;n=n.replace(`#include <fog_vertex>`,`#include <fog_vertex>
#ifdef USE_FOG
  vFogWorld.y = gFogY;
#endif`),t.vertexShader=n.replace(/void\s+main\s*\(\s*\)/,(r?`#define GLOBE_SINK
`:``)+ne+`
void main()`)}var se=Symbol(`onBeforeCompile`),ce=Symbol(`customProgramCacheKey`),le=new Set,ue=new WeakSet,de=()=>{};function fe(e){e?.isMaterial&&!ue.has(e)&&(ue.add(e),le.add(new WeakRef(e)))}function pe(){let e=t.prototype;e.__globeHooks||(e.__globeHooks=!0,Object.defineProperty(e,"onBeforeCompile",{configurable:!0,get(){let e=this[se]??de,t=this;fe(t);let n=function(n,r){let i=this&&this.isMaterial?this:t;fe(i),e.call(i,n,r),n.uniforms.globeC=N.C,n.uniforms.globeA=N.A,n.uniforms.globeM=N.M,n.uniforms.globeE=N.E,n.uniforms.globeMask=N.mask,N.on&&oe(i,n),Object.assign(n.uniforms,j),M.uniforms&&Object.assign(n.uniforms,M.uniforms),M.patch?.(i,n)};return n.toString=()=>e.toString(),n},set(e){this[se]=e}}),Object.defineProperty(e,"customProgramCacheKey",{configurable:!0,get(){let e=this[ce],t=this;fe(t);let n=()=>(N.on?`|globe`+(t.userData?.noGlobe?`-ng`:``)+(t.userData?.globeNoSink?`-ns`:``):``)+(M.tag?.(t)??``);return()=>(e?e.call(t):(t[se]??de).toString())+n()},set(e){this[ce]=e}}))}pe();function me(e){if(N.on!==e){N.on=e,N.epoch++;for(let e of le){let t=e.deref();t?t.needsUpdate=!0:le.delete(e)}}}function he(e,t){let n=[];if(!e||!t)return n;let r=new Set;return e.traverse(e=>{for(let i of[].concat(e.material??[])){if(!i?.isMaterial||r.has(i))continue;r.add(i),fe(i);let a=t.properties.get(i),o=a?.currentProgram?.cacheKey;typeof o==`string`&&a.__version===i.version&&o.includes(`|globe`)!==N.on&&(i.needsUpdate=!0,n.push((e.name||e.type)+`/`+(i.name||i.type)))}}),n}var P={fogHeightA:{value:0},fogHeightB:{value:.1},fogHeightY0:{value:0},fogRadial:{value:0}};function ge(e){Object.assign(e.uniforms,P)}{let t=e;t.fog_pars_vertex=t.fog_pars_vertex.replace(`varying float vFogDepth;`,`varying float vFogDepth;
	varying vec3 vFogWorld;`),t.fog_vertex=t.fog_vertex.replace(`vFogDepth = - mvPosition.z;`,`vFogDepth = - mvPosition.z;
	vFogWorld = ( inverse( viewMatrix ) * mvPosition ).xyz;`),t.fog_pars_fragment=t.fog_pars_fragment.replace(`varying float vFogDepth;`,`varying float vFogDepth;
	varying vec3 vFogWorld;
	uniform float fogHeightA, fogHeightB, fogHeightY0, fogRadial;`),t.fog_fragment=t.fog_fragment.replace(`gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );`,`if ( fogRadial > 0.5 ) {
		float fogR = length( vFogWorld - cameraPosition );
		#ifdef FOG_EXP2
			fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogR * fogR );
		#else
			fogFactor = smoothstep( fogNear, fogFar, fogR );
		#endif
	}
	if ( fogHeightA > 0.0 ) {
		vec3 fogRay = vFogWorld - cameraPosition;
		float fogDist = length( fogRay );
		float fogRy = fogRay.y / max( fogDist, 1e-4 );
		float fogCamH = max( cameraPosition.y - fogHeightY0, -40.0 );
		float fogK = fogHeightB * fogRy;
		float fogPtH = max( fogCamH + fogRay.y, -40.0 );
		float fogEC = exp( - fogHeightB * fogCamH ), fogEP = exp( - fogHeightB * fogPtH );
		float fogInt = fogHeightA * ( abs( fogK ) > 1e-5 ? ( fogEC - fogEP ) / fogK : fogEC * fogDist );
		fogFactor = 1.0 - ( 1.0 - fogFactor ) * exp( - fogInt );
	}
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );`),Object.assign(j,P)}var _e=(e,t,n)=>w.smoothstep(n,e,t);function ve(e){return{morning:_e(3.8,5,e)*(1-_e(7,9.2,e)),dense:0}}var ye=class{constructor(e,t){this.scene=e,this.base=t,this.state={morning:0,dense:0,haze:0},this.override=null,this._white=new l,this.tint=new l(1,1,1)}update(e,t){let{morning:n,dense:r}=this.override??ve(e),i=this.scene.fog;i.density=this.base+n*6e-4+r*.0058,P.fogHeightA.value=n*.028+r*.012,P.fogHeightB.value=w.lerp(1/6,1/30,r),P.fogHeightY0.value=0;let a=Math.max(n*.75,r*.85);if(a>0){let e=.55+.4*t;this._white.setRGB(e*.93,e*.96,e).multiply(this.tint),i.color.lerp(this._white,a)}return this.state={morning:n,dense:r,haze:Math.max(r,n*.55)},this.state}},be={uRainWet:{value:0},uPuddle:{value:0},uAsphalt:{value:0},uAspEdge:{value:0},uRainNow:{value:0},uWetLow:{value:new l},uWetTop:{value:new l}},xe=`
  uniform float uRainWet;
  uniform vec3 uWetLow;
  vec3 wetLook(vec3 c, float k) {
    k *= uRainWet;
    return max(mix(vec3(dot(c, vec3(0.299, 0.587, 0.114))), c, 1.0 + 0.35 * k), 0.0) * (1.0 - k);
  }
`;function Se(e,t,n=null,r=0){if(e.fragmentShader.includes(`uRainWet`))return;e.uniforms.uRainWet=be.uRainWet,e.uniforms.uWetLow=be.uWetLow;let i=n?`${t.toFixed(2)} * smoothstep(-0.3, 0.1, ${n})`:t.toFixed(2);e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+xe).replace(`#include <opaque_fragment>`,`if (uRainWet > 0.0) {
      outgoingLight = wetLook(outgoingLight, ${i});
      ${r?`outgoingLight += uWetLow * uRainWet * ${r.toFixed(2)} * pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 4.0);`:``}
    }
    #include <opaque_fragment>`)}var Ce=[[[107.57092,53.28343],[107.57521,53.28431],[107.5795,53.28541],[107.58272,53.28626],[107.58636,53.2872],[107.59066,53.28836],[107.59409,53.28949],[107.59581,53.28951],[107.59658,53.28823],[107.59495,53.28746],[107.59259,53.28695],[107.5928,53.28567],[107.59443,53.28451],[107.59315,53.28431],[107.59066,53.28554],[107.58894,53.28661],[107.58774,53.28592],[107.58851,53.28477],[107.59066,53.28348],[107.59237,53.28118],[107.59345,53.27887],[107.59387,53.27553],[107.59259,53.27258],[107.5913,53.27399],[107.58851,53.2754],[107.58636,53.27707],[107.58379,53.27861],[107.58121,53.27976],[107.57864,53.28066],[107.57714,53.28169],[107.57607,53.28259],[107.57349,53.28318]],[[107.5186,53.2699],[107.5331,53.2715],[107.5366,53.2689],[107.5417,53.2643],[107.5434,53.2612],[107.5392,53.2622],[107.534,53.2658],[107.528,53.2674],[107.5211,53.2679]]],we=[[[107.564,53.2817],[107.5864,53.2864],[107.6104,53.2956],[107.631,53.3033],[107.6447,53.3028],[107.6619,53.2997],[107.6825,53.3141],[107.71,53.3182],[107.71,53.2391],[107.6585,53.2289],[107.5864,53.2258],[107.5417,53.236],[107.552,53.2545],[107.5658,53.2597],[107.5709,53.2699],[107.564,53.2771]]],F=null;function Te(e){let t=t=>t.map(t=>{let n=t.map(([t,n])=>e.lonLatToWorld(t,n)),r=1/0,i=-1/0,a=1/0,o=-1/0;for(let e of n)r=Math.min(r,e.x),i=Math.max(i,e.x),a=Math.min(a,e.z),o=Math.max(o,e.z);return{pts:n,x0:r,x1:i,z0:a,z1:o}});return F={hm:e,sand:t(Ce),forest:t(we)},F}var Ee=e=>F&&F.hm===e?F:Te(e);function De(e,t,n){if(t<e.x0||t>e.x1||n<e.z0||n>e.z1)return!1;let r=e.pts,i=!1;for(let e=0,a=r.length-1;e<r.length;a=e++)r[e].z>n!=r[a].z>n&&t<(r[a].x-r[e].x)*(n-r[e].z)/(r[a].z-r[e].z)+r[e].x&&(i=!i);return i}function Oe(e,t,n){let r=e.pts,i=1/0;for(let e=0,a=r.length-1;e<r.length;a=e++){let o=r[a].x,s=r[a].z,c=r[e].x-o,l=r[e].z-s,u=Math.max(0,Math.min(1,((t-o)*c+(n-s)*l)/(c*c+l*l||1)));i=Math.min(i,Math.hypot(t-o-c*u,n-s-l*u))}return i}function I(e,t,n){for(let r of Ee(e).sand)if(De(r,t,n))return r;return null}function L(e,t,n){for(let r of Ee(e).forest)if(De(r,t,n))return Math.min(1,Oe(r,t,n)/40);return 0}function ke(e){return Ee(e).sand}function Ae(e){return Ee(e).forest}var R={x:1.219,y:1.2955,z:3.029},z={x:1.161,z:2.993,len:1.16,bottom:.197,floor:.194};function je(e,{x:t,z:n,rot:r,pitch:i=0,roll:a=0}){let o=Math.sin(r),s=Math.cos(r),c=(r,i)=>e.heightAt(t+r*s+i*o,n-r*o+i*s),l=[];for(let e=-4;e<=4;e++)for(let t=-10;t<=10;t++){let n=e/4*R.x,r=t/10*R.z;l.push([n,r,c(n,r)])}let d=0,f=0,p=0,m=0,g=0;for(let[e,t,n]of l)d+=n,f+=n*e,p+=n*t,m+=e*e,g+=t*t;d/=l.length,f=f/m+a,p=p/g+i;let _=1/0,v=-1/0;for(let[e,t,n]of l){let r=n-(d+f*e+p*t);r<_&&(_=r),r>v&&(v=r)}d+=_-.02;let y=-1/0;for(let e of[-1,1])for(let t=0;t<=14;t++)for(let n=0;n<=4;n++){let r=t/14*2,i=.05+n/4*z.len,a=e*(z.x-Math.cos(r)*i),o=z.z+Math.sin(r)*i;y=Math.max(y,c(a,o)-(d+f*a+p*o))}let b=new x(-(f*s+p*o),1,-(-f*o+p*s)).normalize(),S=new x(o,p,s).normalize(),C=new x().crossVectors(b,S).normalize();return S.crossVectors(C,b),{position:new x(t,d,n),quaternion:new u().setFromRotationMatrix(new h().makeBasis(C,b,S)),bury:v-_+.02,door:z.bottom-y}}function Me(e,t,n){let r=Math.sin(e.rot),i=Math.cos(e.rot),a=t-e.x,o=n-e.z,s=a*i-o*r,c=a*r+o*i,l=Math.hypot(Math.max(0,Math.abs(s)-R.x),Math.max(0,Math.abs(c)-R.z)),u=Math.hypot(Math.max(0,Math.abs(s)-2.4),Math.max(0,Math.abs(c-3.6)-.65));return Math.min(l,u)}var Ne=[],Pe=e=>Ne=e;function Fe(e,t,n=0){for(let r of Ne)if(Math.abs(e-r.x)<9+n&&Math.abs(t-r.z)<9+n&&Me(r,e,t)<=n)return!0;return!1}var Ie=`рюкзак удочка конвейер`,Le=1.9,Re=1.2,ze={x:2.12,z:2},B={fire:{x:2.5,z:6.4,r:1.25},mug:{x:3.95,z:6.2,r:.5},hanger:{x:3.9,z:3.1,r:.5},stump:{x:4.1,z:-.1,r:.6},branches:{x:4.45,z:.3,r:.7}};function Be(e,t){let n=ee(Ie);if(!n)return null;let{x:r,z:i}=e.lonLatToWorld(n.lon,n.lat),a=t?.nearestEdge?.(r,i,60),o=e.heightAt(r+2,i)-e.heightAt(r-2,i),s=e.heightAt(r,i+2)-e.heightAt(r,i-2);return{x:r,z:i,rot:a?Math.atan2(-a.nx,-a.nz):Math.hypot(o,s)>.001?Math.atan2(-o,-s):0}}var Ve=(e,t,n)=>({x:e.x+t*Math.cos(e.rot)+n*Math.sin(e.rot),z:e.z-t*Math.sin(e.rot)+n*Math.cos(e.rot)});function He(e,t,n,r,i,a){let o=(i,a)=>{let o=Ve(t,n+i,r+a);return e.heightAt(o.x,o.z)},s=[];for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++)s.push([e/3*i,t/3*a]);let c=0,l=0,d=0,f=0,p=0,m=s.map(([e,t])=>o(e,t));s.forEach(([e,t],n)=>(c+=m[n],l+=m[n]*e,d+=m[n]*t,f+=e*e,p+=t*t)),c/=s.length,l/=f,d/=p;let g=Math.max(...s.map(([e,t],n)=>m[n]-(c+l*e+d*t))),_=Math.cos(t.rot),v=Math.sin(t.rot),y=new x(-(l*_+d*v),1,l*v-d*_).normalize(),b=new x(v,d,_).normalize(),S=new x().crossVectors(y,b).normalize();b.crossVectors(S,y);let C=Ve(t,n,r);return{position:new x(C.x,c,C.z),quaternion:new u().setFromRotationMatrix(new h().makeBasis(S,y,b)),lift:g,pitch:Math.atan(d)}}var V=null,Ue=e=>V=e;function We(e,t,n=0){if(!V)return!1;let r=e-V.x,i=t-V.z;if(r*r+i*i>(9+n)**2)return!1;let a=Math.cos(V.rot),o=Math.sin(V.rot),s=r*a-i*o,c=r*o+i*a;if(Math.abs(s)<ze.x+n&&Math.abs(c)<ze.z+n)return!0;for(let e in B)if(Math.hypot(s-B[e].x,c-B[e].z)<B[e].r+n)return!0;return!1}var Ge={value:new x(1,.4,.2)},Ke=class{constructor(e,t,n){this.hm=t,this.roads=n,this.max=D.details.grassTufts,this.radius=D.details.grassRadius,this.cell=2.2,this.last=new y(1e9,1e9);let r=[],a=[],o=new l(`#6c8a36`),s=new l(`#d6d08a`);for(let e=0;e<6;e++){let t=e/6*Math.PI+.3,n=.16,i=.35+e%3*.15,c=Math.cos(t)*n,l=Math.sin(t)*n,u=.12*(e%2?1:-1);r.push(-c,0,-l,c,0,l,Math.cos(t+1.57)*u,i,Math.sin(t+1.57)*u),a.push(o.r,o.g,o.b,o.r,o.g,o.b,s.r,s.g,s.b)}let c=new g;c.setAttribute(`position`,new i(r,3)),c.setAttribute(`color`,new i(a,3)),c.computeVertexNormals();let d=new v({vertexColors:!0,side:2});d.onBeforeCompile=e=>{ge(e),Se(e,.3),e.uniforms.uTime=Z.uTime,e.uniforms.uGrassWind=Ge,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;
uniform vec3 uGrassWind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
           vec3 ip = vec3(instanceMatrix[3][0], 0.0, instanceMatrix[3][2]);
           vec2 wd = uGrassWind.xy; float ws = uGrassWind.z;
           float runP = dot(ip.xz, wd) * 0.09;
           float sway = sin(uTime * (1.8 + 2.5 * ws) - runP + ip.x * 0.15 + ip.z * 0.11) * 0.5 + sin(uTime * 3.1 + ip.x * 0.4) * 0.2;
           float amp = 0.12 + 0.25 * ws;
           float lean = ws * (0.35 + 0.2 * sin(uTime * 1.3 - runP));
           float still = min(1.0, length(wd)); sway *= still;
           transformed.x += (sway * amp + lean * wd.x) * position.y + sway * 0.06 * position.y * (1.0 - ws);
           transformed.z += (sway * amp * 0.45 + lean * wd.y) * position.y;
           transformed.y *= 1.0 - 0.18 * ws * ws;`),e.vertexShader=e.vertexShader.replace(`#include <beginnormal_vertex>`,`vec3 objectNormal = vec3(0.0, 1.0, 0.0);`),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`float faceDirection = 1.0; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;`)},d.customProgramCacheKey=()=>`grass`,this.mesh=new S(c,d,this.max),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,e.add(this.mesh),this._m=new h,this._q=new u,this._s=new x,this._p=new x,this._c=new l,this._up=new x(0,1,0)}update(e){if(this.last.distanceTo(qe.set(e.x,e.z))<8)return;this.last.set(e.x,e.z);let{cell:t,radius:n,hm:r}=this,i=Math.floor((e.x-n)/t),a=Math.floor((e.x+n)/t),o=Math.floor((e.z-n)/t),s=Math.floor((e.z+n)/t),c=0;for(let l=o;l<=s&&c<this.max;l++)for(let o=i;o<=a&&c<this.max;o++){let i=O(o,l);if(i>.75)continue;let a=(o+O(o+7,l))*t,s=(l+O(o,l+13))*t,u=a-e.x,d=s-e.z;if(u*u+d*d>n*n||Fe(a,s,.5)||We(a,s,.15)||(this.roads?.surfaceAt(a,s)??0)>=2)continue;let f=Et(r,a,s),p=0,m=.5;if(f.kind===`steppe`?(p=.85,m=Math.min(1,f.real/200)):f.kind===`forest`?(p=.5,m=.9):f.kind===`sand`&&(p=.12,m=.1),i>p*.75)continue;let h=.7+O(o*3,l*5)*.9;this._s.set(h,h*(.8+O(o,l*3)*.7),h),this._q.setFromAxisAngle(this._up,i*40),this._m.compose(this._p.set(a,f.y-.05,s),this._q,this._s),this.mesh.setMatrixAt(c,this._m),this.mesh.setColorAt(c,this._c.setHSL(.16+m*.07+i*.03,.3+m*.15,.85+i*.15)),c++}this.mesh.count=c,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},qe=new y,H={near:{value:new m(0,-1e6,0,0)},sec:{value:new h},secK:{value:0}};H.swap={value:0},H.hit={value:Array.from({length:8},()=>new m(1e9,1e9,0,0))},H.flag={value:null},H.flagGeo={value:new m(0,0,1,0)},H.flagDir={value:new x(1,0,.05)};var Je=.062,Ye=`
#ifdef FLORA_FLAG
uniform sampler2D uFlagMap;
uniform vec4 uFlagGeo;
uniform vec3 uFlagDir;

vec4 floraExposure(vec3 ip) {
  if (uFlagGeo.w <= 0.0) return vec4(0.0);
  return texelFetch(uFlagMap, ivec2(floor((ip.xz - uFlagGeo.xy) * uFlagGeo.z)), 0);
}
// колено ствола i (0 — корень, 5 — макушка): смещение в долях высоты; каждое следующее — в другую сторону
vec2 flagKnot(float i, vec4 e) {
  if (i < 0.5) return vec2(0.0);
  float a = 6.2832 * e.y + i * (1.7 + 1.5 * e.z);
  return vec2(cos(a), sin(a)) * ${Je.toFixed(3)} * (0.65 + 0.35 * sin(i * 2.7 + 6.2832 * e.w)) * min(1.0, 0.4 + 0.3 * i);
}
vec2 flagAxis(float t, float Hs, vec4 e) {
  float x = clamp(t, 0.0, 1.0) * ${5 .toFixed(1)}, i = min(floor(x), ${4 .toFixed(1)}), f = x - i;
  vec2 p0 = flagKnot(i - 1.0, e), p1 = flagKnot(i, e), p2 = flagKnot(i + 1.0, e), p3 = flagKnot(min(i + 2.0, ${5 .toFixed(1)}), e);
  vec2 k = 0.5 * (2.0 * p1 + (p2 - p0) * f + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * f * f + (3.0 * p1 - p0 - 3.0 * p2 + p3) * f * f * f);
  return (k * (0.6 + 0.6 * e.z) + uFlagDir.xy * uFlagDir.z * t) * Hs * e.x;
}
vec3 floraFlag(vec3 p, vec3 ip, mat3 im, float H, vec4 e) {
  if (e.x <= 0.01) return p;
  vec3 w = im * p;
  float Hs = H * length(im[1]), t = clamp(w.y / Hs, 0.0, 1.1), r = length(w.xz);
  float k = e.x * smoothstep(0.2, 0.9, r) * (FLORA_FLAG > 0.5 ? 1.0 : 0.35);
  float s = dot(w.xz, uFlagDir.xy);
  w.xz += uFlagDir.xy * s * k * (s < 0.0 ? -0.3 : 0.15);
  if (FLORA_FLAG > 0.5) {
    if (r > 1e-3) w.xz *= 1.0 + k * 0.16 * sin(atan(w.z, w.x) * 2.0 + t * 9.0 + 6.2832 * e.w);
    w.xz += flagAxis(t, Hs, e);
    w.y -= 0.32 * e.x * (0.6 + 0.4 * e.w) * min(max(w.y, 0.0), 0.5 * Hs);
  }
  return inverse(im) * w;
}
#endif
`,Xe=`
uniform float uTime;
uniform vec3 uGrassWind;
uniform vec4 uFloraNear;
uniform mat4 uFloraSec;
uniform float uFloraSecK;
uniform float uFloraSwap;
#ifdef FLORA_NEAR
  varying float vFloraFade;
#endif
#ifdef FLORA_HIT
  uniform vec4 uFloraHit[8];
#endif
#ifdef FLORA_LEAF
  attribute float aFlutter;
  varying float vFloraSolid;
#endif
#if defined(FLORA_DEAD) && !defined(FLORA_LEAF) && !defined(USE_COLOR) && !defined(USE_COLOR_ALPHA)
  attribute vec3 color;
#endif
#ifdef FLORA_BEND
vec3 floraBend(vec3 p, vec3 ip, float H) {
  vec4 h = fract(sin(vec4(dot(ip.xz, vec2(12.9898, 78.233)), dot(ip.xz, vec2(39.35, 11.13)), dot(ip.xz, vec2(73.1, 27.7)), dot(ip.xz, vec2(5.3, 91.7)))) * 43758.5453);
  vec4 g = fract(h.yzwx * 7.31 + h * 3.17);
  float t = max(p.y / H, 0.0);
  float ang = dot(p.xz, p.xz) > 1e-8 ? atan(p.z, p.x) : 0.0;
  float la = h.x * 6.2832, lean = 0.8 + h.y * 1.0;
  float wa = h.z * 6.2832, wob = 0.18 + h.w * 0.22;
  float aa = g.z * 6.2832, asym = 0.14 + g.w * 0.12;
  float rip = 0.07 + g.x * 0.06, rf = 2.5 + g.y * 2.5;
  float tw = (fract(h.w * 3.7) - 0.5) * 0.8;
  float s = 1.0 + asym * cos(ang - aa) * min(1.0, t * 3.0) + rip * sin(t * rf * 6.2832 + h.x * 17.0 + 2.0 * ang);
  vec2 q = p.xz * s;
  float c = cos(tw * t), sn = sin(tw * t);
  q = vec2(q.x * c - q.y * sn, q.x * sn + q.y * c);
  float w = wob * sin(t * (1.0 + g.x * 1.2) * 3.1416 + g.y * 6.2832) * t;
  q += vec2(cos(la), sin(la)) * lean * t * t + vec2(cos(wa), sin(wa)) * w;
  return vec3(q.x, p.y, q.y);
}
#endif
#ifdef FLORA_HIER
vec3 floraBranchSway(vec3 p, vec3 ip, float sy) {
  float rr = length(p.xz);
  float kb = smoothstep(0.12, 2.4, rr);
  kb *= kb;
  float ph = (rr > 1e-4 ? atan(p.z, p.x) : 0.0) * 1.7 + p.y * 0.9 + ip.x * 0.21 + ip.z * 0.17;
  float ws = uGrassWind.z, t = uTime;
  float f = 1.05 + 0.45 * ws;
  float b = sin(t * f + ph) * 0.7 + sin(t * f * 2.3 + ph * 1.3) * 0.3;
  float g = 0.55 + 0.45 * sin(t * (0.3 + 0.2 * ws) + ph * 0.25 - dot(ip.xz, uGrassWind.xy) * 0.03);
  float a = (0.025 + 0.11 * ws) * g * kb * sy;
  return vec3(uGrassWind.x * b * a * 0.7, b * a - 0.02 * ws * kb * sy, uGrassWind.y * b * a * 0.7);
}
#endif
vec3 floraSway(vec3 ip, float h, float H, float stiff) {
  vec2 wd = uGrassWind.xy; float ws = uGrassWind.z;
  float k = clamp(h / H, 0.0, 1.3); k *= k;
  float t = uTime;
  float rate = inversesqrt(max(H, 0.3) * 0.5);
  float runP = dot(ip.xz, wd) * 0.03;
  float gust = 0.55 + 0.45 * sin(t * (0.35 + 0.25 * ws) - runP) * sin(t * 0.11 - runP * 0.4 + 1.3);
  float ph = ip.x * 0.137 + ip.z * 0.171;
  float w1 = (0.95 + 0.45 * ws) * rate;
  float sw = sin(t * w1 + ph) * 0.6 + sin(t * w1 * 1.73 + ph * 1.7) * 0.25;
  float amp = H * (0.012 + 0.03 * ws) * stiff;
  float lean = H * 0.05 * ws * gust * stiff;
  #ifdef FLORA_HIER
    amp *= 0.22; lean *= 0.3;
  #endif
  vec2 d = wd * (lean + sw * amp) + vec2(-wd.y, wd.x) * sw * amp * 0.5;
  return vec3(d.x, -0.12 * length(d), d.y) * k;
}
`,Ze=`
#include <begin_vertex>
#ifdef USE_INSTANCING
{
  vec3 fIP = instanceMatrix[3].xyz;
  mat3 fIM = mat3(instanceMatrix);
  float fSy = length(fIM[1]);
  #ifdef FLORA_LEAF
    vFloraSolid = step(aFlutter, -0.5);
  #endif
  #if defined(FLORA_BEND) && !defined(IMP_N)
    transformed = floraBend(transformed, fIP, FLORA_H);
  #endif
  #if defined(FLORA_FLAG) && !defined(IMP_N)
    transformed = floraFlag(transformed, fIP, fIM, FLORA_H, floraExposure(fIP));
  #endif
  #ifdef FLORA_NEAR
    float fDist = distance(fIP, uFloraNear.xyz);
    if (uFloraSecK > 0.0) {
      vec4 fC = uFloraSec * vec4(fIP.x, fIP.y + 5.0, fIP.z, 1.0);
      if (fC.w > 0.0 && abs(fC.x) < fC.w && abs(fC.y) < fC.w) fDist = min(fDist, fDist * uFloraSecK);
    }
    float fBand = min(FLORA_BAND, uFloraNear.w * 0.25);
    if (uFloraSwap > 0.0) {
      fBand = min(uFloraSwap, fBand);
      vFloraFade = uFloraNear.w > 0.0 ? smoothstep(uFloraNear.w - fBand, uFloraNear.w, fDist) : 1.0;
      #ifdef FLORA_INV
        vFloraFade = 1.0 - vFloraFade;
      #endif
    } else {
    #ifdef FLORA_INV
      vFloraFade = uFloraNear.w > 0.0 ? 1.0 - smoothstep(uFloraNear.w - fBand, uFloraNear.w, fDist) : 0.0;
    #else
      vFloraFade = uFloraNear.w > 0.0 ? smoothstep(uFloraNear.w - 2.0 * fBand, uFloraNear.w - fBand, fDist) : 1.0;
    #endif
    }
  #endif
  #ifdef FLORA_WIND
    vec3 fD = floraSway(fIP, position.y * fSy, FLORA_H * fSy, FLORA_STIFF);
    #ifdef FLORA_HIER
      fD += floraBranchSway(position, fIP, fSy);
    #endif
    #ifdef FLORA_LEAF
      float ws = uGrassWind.z;
      vec3 fq = position * 2.7 + fIP * 0.31;
      float fr = clamp(inversesqrt(FLORA_H * 0.25), 0.6, 1.6);
      fD += vec3(sin(uTime * 2.6 * fr + fq.x + fq.y), sin(uTime * 3.1 * fr + fq.z * 1.3) * 0.5, sin(uTime * 2.3 * fr + fq.y + fq.z)) * max(aFlutter, 0.0) * (0.02 + 0.055 * ws);
    #endif
    transformed += inverse(fIM) * fD * min(1.0, length(uGrassWind.xy));
  #endif
  #ifdef FLORA_HIT
    for (int i = 0; i < 8; i++) {
      vec4 fH = uFloraHit[i];
      vec2 fR = fIP.xz - fH.xy;
      if (dot(fR, fR) > 0.01) continue;
      float fT = clamp(position.y / FLORA_H, 0.0, 1.3);
      float fB = 0.25 * fT + 0.75 * fT * fT * (3.0 - fT) * 0.5;
      vec2 fO = fH.zw * FLORA_H * fSy * fB;
      transformed += inverse(fIM) * vec3(fO.x, -0.5 * dot(fO, fO) / max(position.y * fSy, 0.5), fO.y);
      break;
    }
  #endif
  #ifdef FLORA_NEAR
    if (vFloraFade <= 0.0) transformed = vec3(0.0);
  #endif
  #ifdef FLORA_IMP
    #ifdef USE_INSTANCING_COLOR
      if (instanceColor.b < 1.5) transformed = vec3(0.0);
    #else
      transformed = vec3(0.0);
    #endif
  #endif
  #if defined(FLORA_DEAD) && defined(USE_INSTANCING_COLOR)
    #ifdef FLORA_LEAF
      float fLeaf = step(-0.5, aFlutter);
    #else
      float fLeaf = step(color.r * 1.15, color.g);
    #endif
    if (instanceColor.b > 1.5 && fLeaf > 0.5) transformed = vec3(0.0);
  #endif
}
#endif
`,Qe=`
#include <color_vertex>
#if defined(FLORA_DEAD) && defined(USE_INSTANCING_COLOR) && defined(USE_COLOR)
  if (instanceColor.b > 1.5) vColor.rgb = vec3(dot(color.rgb, vec3(0.3, 0.59, 0.11))) * vec3(1.0, 0.97, 0.92) * 1.7 * instanceColor.r;
#endif
`,$e=`
#ifdef FLORA_NEAR
  uniform float uFloraSwap;
  varying float vFloraFade;
#endif
#ifdef FLORA_LEAF
  varying float vFloraSolid;
#endif
`,et=`
#ifdef FLORA_NEAR
  if (vFloraFade < 0.999) {
    float fN = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    #ifdef FLORA_INV
      if (uFloraSwap > 0.0) fN = 1.0 - fN;
    #endif
    if (fN >= vFloraFade) discard;
  }
#endif
#include <clipping_planes_fragment>
`;function tt(e){e.uniforms.uTime=Z.uTime,e.uniforms.uGrassWind=Ge,e.uniforms.uFloraNear=H.near,e.uniforms.uFloraSec=H.sec,e.uniforms.uFloraSecK=H.secK,e.uniforms.uFloraSwap=H.swap,e.uniforms.uFloraHit=H.hit,e.uniforms.uFlagMap=H.flag,e.uniforms.uFlagGeo=H.flagGeo,e.uniforms.uFlagDir=H.flagDir,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+Ye+Xe).replace(`#include <begin_vertex>`,Ze).replace(`#include <color_vertex>`,Qe),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+$e).replace(`#include <clipping_planes_fragment>`,et).replace(`#include <alphamap_fragment>`,`#include <alphamap_fragment>
#ifdef FLORA_LEAF
  diffuseColor.a = max(diffuseColor.a, vFloraSolid);
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#ifdef FLORA_CARDS
float faceDirection = 1.0; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;
#else
#include <normal_fragment_begin>
#endif`)}var nt=!1,rt=!1,U=[];function it(e,t){let n=e.onBeforeCompile,r=e.customProgramCacheKey?.()??``,i={FLORA_H:t.h.toFixed(2),FLORA_STIFF:(t.stiff??1).toFixed(2),FLORA_BAND:(t.band??30).toFixed(1)};t.inv&&(i.FLORA_INV=``),t.leaf&&(i.FLORA_LEAF=``),t.cards&&(i.FLORA_CARDS=``),t.bend&&(i.FLORA_BEND=``),t.dead&&(i.FLORA_DEAD=``),t.h>3&&(i.FLORA_FLAG=/pine|birch/.test(t.key)?`1.0`:`0.0`);let a={...t.always??{}};t.always&&rt&&t.h>3&&(a.FLORA_HIER=``),t.always&&nt&&t.h>3&&(a.FLORA_HIT=``),e.defines={...e.defines??{},...i,...a},e.onBeforeCompile=(t,r)=>{n?.call(e,t,r),tt(t)},e.customProgramCacheKey=()=>r+`|flora-`+t.key;let s=new C({depthPacking:o,alphaMap:t.alphaMap??null,alphaTest:t.alphaTest??0});return s.defines={...i,...a},s.onBeforeCompile=e=>tt(e),s.customProgramCacheKey=()=>`flora-depth-`+t.key,t.always||U.push({mat:e,depth:s,near:!!t.near,key:t.key}),{mat:e,depth:s}}function W(e,t,n){e.defines[t]!==void 0!==n&&(n?e.defines[t]=``:delete e.defines[t],e.needsUpdate=!0)}function at(e){for(let{mat:t,depth:n}of U)W(t,`FLORA_WIND`,e),W(n,`FLORA_WIND`,e)}function ot(e){rt=e;for(let{mat:t,depth:n}of U)parseFloat(t.defines.FLORA_H)>3&&(W(t,`FLORA_HIER`,e),W(n,`FLORA_HIER`,e))}function st(e){nt=e;for(let{mat:t,depth:n}of U)parseFloat(t.defines.FLORA_H)>3&&(W(t,`FLORA_HIT`,e),W(n,`FLORA_HIT`,e));if(!e)for(let e of H.hit.value)e.set(1e9,1e9,0,0)}function ct(e){for(let{mat:t,depth:n,near:r}of U)r&&(W(t,`FLORA_NEAR`,e),W(n,`FLORA_NEAR`,e));e||(H.near.value.w=0,H.secK.value=0)}var lt=e=>new Set(U.filter(t=>e.includes(t.key)).map(e=>e.mat));function ut(e,t){for(let{mat:n,depth:r,key:i}of U)e.includes(i)&&(W(n,`FLORA_IMP`,t),W(r,`FLORA_IMP`,t))}var G=Math.PI*2,K=(e=0,t=0,n=0)=>new x(e,t,n),dt={pine:3};function ft(e,t){for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1];if(t<=i.y||n===e.length-2)return r.clone().lerp(i,w.clamp((t-r.y)/(i.y-r.y),0,1))}return e[e.length-1].clone()}function pt(e=0){let t=k(7070+e*131),n=t()*G,r=n+(t()<.5?1:-1)*(1.1+t()*1.5),i=K(Math.cos(n)*(.25+t()*.35),3+t()*.8,Math.sin(n)*(.25+t()*.35)),a=.45+t()*.75,o=i.clone().add(K(Math.cos(r)*a,3.7+t()*.6,Math.sin(r)*a)),s=[K(),i,o],c=[.3,.2,.11],l=e%3==0?3:2,u=[],d=[],f=r+Math.PI+(t()-.5);for(let e=0;e<l;e++){let n=ft(s,o.y*(.56+e*.12+t()*.07)),r=f+e*G/l+(t()-.5)*.9,i=1.7+t()*.9-e*.15,a=.6+t()*.7,c=n.clone().add(K(Math.cos(r)*i,a,Math.sin(r)*i));u.push({a:n,b:c,r0:.1,r1:.05}),d.push({c:c.clone().add(K(0,.22,0)),R:K(1+t()*.35,.4+t()*.12,.9+t()*.3)})}return d.push({c:o.clone().add(K(0,.1,0)),R:K(1.55+t()*.45,.6+t()*.15,1.45+t()*.4),top:!0}),{trunk:s,radii:c,branches:u,tufts:d}}function q(e,t,n,r,i,a=1,o=.12){let s=t.clone().sub(e),c=s.length()+o,l=new p(r,n,c,i,a,!0).translate(0,c/2-o,0);return mt(l,(n+r)/2,c),l.applyQuaternion(new u().setFromUnitVectors(K(0,1,0),s.normalize())),l.translate(e.x,e.y,e.z)}function mt(e,t,n){let r=e.attributes.uv;if(!r)return e;let i=2*Math.PI*t;for(let e=0;e<r.count;e++)r.setXY(e,r.getX(e)*i,r.getY(e)*n);return e.userData.barkUV=!0,e}function ht(e,t,n){let r=1/0,i=t[0],a=new x,o=new x;for(let s=0;s<e.length-1;s++){a.subVectors(e[s+1],e[s]);let c=w.clamp(o.subVectors(n,e[s]).dot(a)/Math.max(1e-9,a.lengthSq()),0,1),l=o.subVectors(n,e[s]).addScaledVector(a,-c).lengthSq();l<r&&(r=l,i=t[s]+(t[s+1]-t[s])*c)}return i}var gt=(e,t,n=8)=>Math.min(e,t*Math.cos(Math.PI/n)*.85);function J(e,t,n,r,i,a,o,s=8){let c=gt(n,o,s);return q(e,t,c,Math.min(r,c),i,a,0)}function _t(e,t){let r=e.index?e.toNonIndexed():e,i=new l(t),a=new Float32Array(r.attributes.position.count*3);for(let e=0;e<a.length;e+=3)a.set([i.r,i.g,i.b],e);return r.setAttribute(`color`,new n(a,3)),r.attributes.uv&&r.deleteAttribute(`uv`),r}var vt={bark:`#8b5a35`,twig:`#7a4e2e`,leaf:[`#3f6b34`,`#4a7a3b`]};function yt(e,t=vt){let n=[];for(let r=0;r<e.trunk.length-1;r++)n.push(_t(q(e.trunk[r],e.trunk[r+1],e.radii[r],e.radii[r+1],4),t.bark));for(let r of e.branches)n.push(_t(J(r.a,r.b,r.r0,r.r1,3,1,ht(e.trunk,e.radii,r.a),4),t.twig));e.tufts.forEach((e,i)=>{let a=e.top?new s(1,0):new r(1,0).rotateY(.4+i);n.push(_t(a.scale(e.R.x,e.R.y,e.R.z).translate(e.c.x,e.c.y,e.c.z),t.leaf[i%2]))});let i=E(n);return i.computeVertexNormals(),i}var bt=[{},{H:6.7,n:9,bend:.85,lean:1.1,thick:1.35,y0:.36,flag:.5,len:1.15,skip:.2,stubs:5},{H:8.7,n:9,bend:.4,lean:.4,thick:1.65,y0:.61,flag:.18,len:1.1,skip:.22,stubs:11,flat:!0}];function xt(e=0){let t=k(9090+e*173),n=bt[e]??{},r=(n.H??8.6)+t()*.8,i=[K()],a=0,o=0,s=t()*G,c=.15+t()*.25,l=n.n??5,u=[.17,.125,.095,.072,.05,.025],d=[u[0]*(n.thick??1)];for(let e=1;e<=l;e++){let f=e/l,p=(n.bend??0)*Math.sin(f*4.4),m=(n.bend??0)*.45*(Math.sin(f*6.5+1)-Math.sin(1))*f,h=(n.lean??c)*f*f,g=l===5?.22:.1;a+=(t()-.5)*g,o+=(t()-.5)*g,i.push(K(a+Math.cos(s)*(h+m)-Math.sin(s)*p,r*f,o+Math.sin(s)*(h+m)+Math.cos(s)*p));let _=Math.min(4.999,f*5),v=Math.floor(_);d.push((l===5?u[e]:u[v]+(u[v+1]-u[v])*(_-v))*(1+((n.thick??1)-1)*(1-f*.6)))}let f=r*((n.y0??.48)+t()*.08),p=[],m=f,h=t()*G,g=0;for(;m<r-.7;){let e=(m-f)/(r-f),a=e>.75?3:3+Math.floor(t()*3);for(let r=0;r<a;r++){if(h+=G/a+(t()-.5)*.9,t()<(n.skip??.12)&&e<.8)continue;let r=ft(i,m+(t()-.5)*.15),o=(n.flat?.7+1.35*Math.sin(Math.PI*Math.min(1,.22+e*.6)):.5+1.35*(1-e)**.8)*(.75+t()*.45)*(n.len??1)*(1+(n.flag??0)*Math.cos(h-s)),c=n.flat?(e>.5?.02:.2)+t()*.2:e>.5?.25+t()*.25:-.05+t()*.2,l=K(Math.cos(h),0,Math.sin(h)),u=r.clone().addScaledVector(l,o*.55).add(K(0,o*c*.4,0)),d=r.clone().addScaledVector(l,o).add(K(0,o*c+.15,0)),f=K(-l.z,0,l.x),g=[],_=[{c:d.clone().add(K(0,.08,0)),out:l.clone(),s:1},{c:u.clone().add(K(0,.1,0)),out:l.clone(),s:.75}],v=1+Math.floor(t()*3)+ +(o>1.4)+ +(o>2);for(let e=0;e<v;e++){let n=.4+t()*.45,i=n<.55?r.clone().lerp(u,n/.55):u.clone().lerp(d,(n-.55)/.45),a=e%2?1:-1,s=o*(.3+t()*.25),c=i.clone().addScaledVector(l,s*.6).addScaledVector(f,a*s*.75).add(K(0,s*(.15+t()*.2),0));g.push({a:i,b:c}),_.push({c:c.clone().add(K(0,.06,0)),out:c.clone().sub(i).setY(0).normalize(),s:.8})}p.push({a:r,mid:u,b:d,r0:.055*(.6+o*.3),r1:.018,twigs:g,pads:_,L:o,t:e})}m+=.55+t()*.25,g++}let _=i[i.length-1],v=[{c:_.clone().add(K(0,.1,0)),out:K(0,1,0),s:.9}];for(let e=0;e<4;e++){let r=e/4*G+t();v.push({c:_.clone().add(K(Math.cos(r)*(n.flat?.75:.35),-(n.flat?.15:.35)-t()*.3,Math.sin(r)*(n.flat?.75:.35))),out:K(Math.cos(r),0,Math.sin(r)),s:.85})}let y=[],b=n.stubs??6;for(let e=0;e<b;e++){let n=ft(i,1.3+e/b*(f-1.6)+t()*.3),r=t()*G,a=.25+t()*.35,o=K(Math.cos(r),-.1+t()*.35,Math.sin(r)).normalize(),s=n.clone().addScaledVector(o,a),c=[],l=2+Math.floor(t()*2);for(let e=0;e<l;e++){let n=o.clone().applyAxisAngle(K(0,1,0),(e-(l-1)/2)*.6+(t()-.5)*.3).add(K(0,(t()-.6)*.5,0)).normalize();c.push({a:s,b:s.clone().addScaledVector(n,.2+t()*.25)})}y.push({a:n,b:s,forks:c})}let x=p.slice().sort((e,t)=>t.L-e.L).slice(0,3).map(e=>({a:e.a,b:e.b,r0:.08,r1:.04})),S=p.flatMap(e=>e.pads.map(e=>e.c)).concat(v.map(e=>e.c)),C=[];for(let e=0;e<3;e++){let t=f+(r+.3-f)*e/3,n=f+(r+.3-f)*(e+1)/3,i=S.filter(e=>e.y>=t&&e.y<n);if(!i.length)continue;let a=i.reduce((e,t)=>e.add(t),K()).multiplyScalar(1/i.length),o=.4,s=.4;for(let e of i)o=Math.max(o,Math.abs(e.x-a.x)),s=Math.max(s,Math.abs(e.z-a.z));C.push({c:a,R:K(o*.9+.3,(n-t)*.6,s*.9+.3),top:e===2})}return{H:r,trunk:i,radii:d,whorls:p,stubs:y,top:v,branches:x,tufts:C}}function St(){let e=k(6611),t=11.2,n=[K()],r=[.2],i=[];for(let e=1;e<=6;e++)n.push(K(0,t*e/6,0)),r.push(.2-.17*e/6);let a=0;for(let t=0;t<58;t++){let n=(t+e())/58,r=K(0,.9+n*8.6,0);a+=2.4+(e()-.5)*1.6;let o=(.45+1.5*(1-n))*(e()<.25?.4:.75+e()*.5),s=K(Math.cos(a),0,Math.sin(a)),c=K(-s.z,0,s.x),l=r.clone().addScaledVector(s,o*.5).add(K(0,-o*(.05+e()*.12),0)),u=r.clone().addScaledVector(s,o).addScaledVector(c,(e()-.5)*o*.3).add(K(0,-o*(.1+e()*.35),0)),d=[];if(o>.6)for(let t=0;t<2;t++){let n=l.clone().lerp(u,e()*.7);d.push({a:n,b:n.clone().addScaledVector(s,o*.18).addScaledVector(c,(t?1:-1)*o*(.15+e()*.15)).add(K(0,-.05-e()*.12,0))})}i.push({a:r,mid:l,b:u,r0:.036+o*.014,r1:.01,twigs:d,L:o})}return{H:t,trunk:n,radii:r,whorls:i,stubs:[]}}function Ct(e,t){let n=[],r=[];for(let i=0;i<e.trunk.length&&e.trunk[i].y<t;i++)n.push(e.trunk[i]),r.push(e.radii[i]);let i=ft(e.trunk,t);return n.push(i),r.push(ht(e.trunk,e.radii,i)),{trunk:n,radii:r}}function wt(e,t,n=!1){let r=e===`fir`?St():xt(2),i=k(e===`fir`?31:77),a=r.H*(e===`fir`?.88:.84),{trunk:o,radii:s}=Ct(r,a),c=`#8f7d6c`,l=`#6a5b4e`,u=n?5:8;for(let e=0;e<o.length-1;e++)t(q(o[e],o[e+1],s[e],s[e+1],u,1),c);let d=o[o.length-1],f=s[s.length-1];for(let e=0;e<(n?1:3);e++){let n=e*2.1+.4,r=d.clone().add(K(Math.cos(n)*f*.4,-.15,Math.sin(n)*f*.4));t(q(r,r.clone().add(K(Math.cos(n)*.06,.4+i()*.45,Math.sin(n)*.06)),f*.62,.008,3,1,0),l)}if(r.whorls.forEach((r,d)=>{let f=i()<(e===`fir`?.25:.4),p=i();if(r.a.y>a-.1||n&&(d%2||r.L<.5))return;let m=n?3:4,h=gt(r.r0*1.05,ht(o,s,r.a),u),g=h*.65;if(t(J(r.a,r.mid,h,f?g*.8:g,m,1,1/0),c),!f&&(t(q(r.mid,r.b,g,n?.02:.01,m,1,g),p<.5?c:l),!n))for(let e of r.twigs)t(J(e.a,e.b,Math.min(.018,g),.005,3,1,g,4),l)}),!n)for(let e of r.stubs){t(J(e.a,e.b,gt(.04,ht(o,s,e.a),u),.022,3,1,1/0),l);for(let n of e.forks)t(J(n.a,n.b,.016,.005,3,1,.022,3),l)}}function Tt(e){let t=[];wt(e,(e,n)=>t.push(_t(e,n)),!0);let n=E(t);return n.computeVertexNormals(),n}var Y={sand:new l(`#e3c999`),sandWet:new l(`#c9ad7c`),steppeDry:new l(`#bba25c`),steppe:new l(`#8e9d48`),meadow:new l(`#6a9140`),moss:new l(`#6d9440`),forestFloor:new l(`#4f7a36`),rock:new l(`#b98e72`),rockPink:new l(`#c79a86`),rockDark:new l(`#86675a`),shallow:new l(`#cdb88a`),algae:new l(`#5d7a3c`),algaeBrown:new l(`#6f6a35`),deep:new l(`#2f5f66`)};function X(e,t,n,r,i){if(i>1.1||I(e,t,n))return 0;let a=r>D.terrain.beachBand+1?L(e,t,n):0;if(r<40)return a>0?a*(.6+A(t*.02+5,n*.02,2)*.35):0;let o=A(t*.004+11,n*.004-7,3),s=t/e.width,c=n/e.depth,l=w.clamp((s-c)*1.6+.2,0,1),u=w.smoothstep(r,90,320),d=w.clamp(u*.75+l*.45+(o-.5)*.9-.35,0,1);return a>0?Math.max(d,a*(.6+A(t*.02+5,n*.02,2)*.35)):d}function Et(e,t,n){let r=e.heightAt(t,n);if(r<=.05)return{kind:`water`,y:r};let i=r/e.yScale,a=e.slopeAt(t,n,3);if(i<D.terrain.beachBand&&a<.5||a<.9&&I(e,t,n))return{kind:`sand`,y:r,slope:a,real:i};if(a>1.1)return{kind:`rock`,y:r,slope:a,real:i};let o=X(e,t,n,i,a);return{kind:o>.35?`forest`:`steppe`,y:r,slope:a,real:i,forest:o}}var Z={uTime:{value:0},uWind:{value:new y(6,2.5)},uCloudOff:{value:new y},uCloudAmt:{value:.7}},Dt=`
  uniform float uTime; uniform vec2 uWind; uniform vec2 uCloudOff; uniform float uCloudAmt;
  varying vec3 vWorldPosCS;
  float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
  float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
  float cloudShadow(vec2 xz){
    if (uCloudAmt < 0.02) return 0.0;
    vec2 p = (xz - uCloudOff) * 0.0014;
    float n = vn(p)*0.55 + vn(p*2.1+3.7)*0.3 + vn(p*4.3-1.3)*0.15;
    float thr = mix(0.72, 0.5, uCloudAmt);
    return smoothstep(thr, thr + 0.12, n) * smoothstep(0.02, 0.15, uCloudAmt);
  }`;function Ot(e,t=.32,n=.3){return e.onBeforeCompile=e=>{ge(e),e.uniforms.uTime=Z.uTime,e.uniforms.uWind=Z.uWind,e.uniforms.uCloudOff=Z.uCloudOff,e.uniforms.uCloudAmt=Z.uCloudAmt,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWorldPosCS;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
         vec4 wpCS = vec4(transformed, 1.0);
         #ifdef USE_INSTANCING
           wpCS = instanceMatrix * wpCS;
         #endif
         vWorldPosCS = (modelMatrix * wpCS).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+Dt).replace(`#include <opaque_fragment>`,`outgoingLight *= 1.0 - cloudShadow(vWorldPosCS.xz) * ${t.toFixed(2)};\n#include <opaque_fragment>`),n&&Se(e,n,`vWorldPosCS.y`)},e.customProgramCacheKey=()=>`cloudshadow`+t+`|`+n,e}function kt(e){let{cols:t,rows:r,heights:i}=e,a=e.yScale,o=(t-1)*(r-1),s=4*(t-1+(r-1)),c=e.fineActive,u=c?.F??1,d=c?c.count:0,p=(e,n)=>e>=0&&n>=0&&e<r-1&&n<t-1&&c.cell[e*(t-1)+n]>0,m=(e,n)=>!c||c.cell[e*(t-1)+n]?0:+!!p(e-1,n)|(p(e,n+1)?2:0)|(p(e+1,n)?4:0)|(p(e,n-1)?8:0),h=0;if(c)for(let e=0;e<r-1;e++)for(let n=0;n<t-1;n++){let t=m(e,n);t&&(h+=4+(u-1)*((t&1)+(t>>1&1)+(t>>2&1)+(t>>3&1))-2)}let _=new Float32Array(((o+d*(u*u-1))*6+h*3+s*3)*3),y=new Float32Array(_.length),x=new l,S=0,C=(t,n,r,i,o,s,c,l,u,d)=>{_.set([t,n,r,i,o,s,c,l,u],S),d||=Q(e,(t+i+c)/3,(n+o+l)/3,(r+s+u)/3,At(t,n,r,i,o,s,c,l,u),a,x);for(let e=0;e<3;e++)y.set([d.r,d.g,d.b],S+e*3);S+=9};for(let n=0;n<r-1;n++){let r=e.vertexZ(n),o=e.vertexZ(n+1);for(let s=0;s<t-1;s++){let d=e.vertexX(s),f=e.vertexX(s+1),p=i[n*t+s],h=i[n*t+s+1],g=i[(n+1)*t+s],_=i[(n+1)*t+s+1],v=c?c.cell[n*(t-1)+s]:0;if(v){let i=c.heights,m=c.cols,y=(f-d)/u,b=(o-r)/u,S=At(d,p,r,d,g,o,f,h,r),w=At(f,h,r,d,g,o,f,_,o),T=null,E=null,D=c.over?.[n*(t-1)+s]===1;v===2&&(T=Q(e,(2*d+f)/3,(p+g+h)/3,(2*r+o)/3,S,a,new l),E=Q(e,(d+2*f)/3,(h+g+_)/3,(r+2*o)/3,w,a,new l));let O=(t,n,r,i,o,s,c,l,u,d)=>Q(e,(t+i+c)/3,(n+o+l)/3,(r+s+u)/3,d?S:w,a,x);for(let e=0;e<u;e++){let t=n*u+e,a=r+e*b,o=a+b;for(let n=0;n<u;n++){let r=s*u+n,c=d+n*y,l=c+y,f=i[t*m+r],p=i[t*m+r+1],h=i[(t+1)*m+r],g=i[(t+1)*m+r+1],_=t=>(n+t)/u+(e+t)/u<=1,b=(e,...t)=>D?null:v===2?_(e)?T:E:O(...t,_(e));C(c,f,a,c,h,o,l,p,a,b(1/3,c,f,a,c,h,o,l,p,a)),C(l,p,a,c,h,o,l,g,o,b(2/3,l,p,a,c,h,o,l,g,o))}}}else if(m(n,s)){let e=m(n,s),t=c.heights,i=c.cols,a=(f-d)/u,l=(o-r)/u,v=[],y=(e,n)=>t[e*i+n];if(v.push([d,p,r]),e&1)for(let e=1;e<u;e++)v.push([d+e*a,y(n*u,s*u+e),r]);if(v.push([f,h,r]),e&2)for(let e=1;e<u;e++)v.push([f,y(n*u+e,s*u+u),r+e*l]);if(v.push([f,_,o]),e&4)for(let e=u-1;e>0;e--)v.push([d+e*a,y(n*u+u,s*u+e),o]);if(v.push([d,g,o]),e&8)for(let e=u-1;e>0;e--)v.push([d,y(n*u+e,s*u),r+e*l]);let b=(d+f)/2,x=(r+o)/2,S=(h+g)/2;for(let e=0;e<v.length;e++){let[t,n,r]=v[e],[i,a,o]=v[(e+1)%v.length];C(b,S,x,i,a,o,t,n,r)}}else C(d,p,r,d,g,o,f,h,r),C(f,h,r,d,g,o,f,_,o)}}let w=Y.deep.clone(),T=e=>{for(let t=0;t<e.length-1;t++){let[n,r,i]=e[t],[a,o,s]=e[t+1];C(n,r,i,a,-45,s,a,o,s,w),C(n,r,i,n,-45,i,a,-45,s,w)}},E=[],D=[],O=[],k=[];for(let n=0;n<t;n++)E.push([e.vertexX(n),i[n],e.vertexZ(0)]),D.push([e.vertexX(n),i[(r-1)*t+n],e.vertexZ(r-1)]);for(let n=0;n<r;n++)O.push([e.vertexX(0),i[n*t],e.vertexZ(n)]),k.push([e.vertexX(t-1),i[n*t+t-1],e.vertexZ(n)]);T(E),T(D.reverse()),T(O.reverse()),T(k);let A=Ot(new v({vertexColors:!0,flatShading:!0,side:2})),ee=new b;ee.name=`terrain`;let j=Pt,M=e.vertexX(0),te=e.vertexZ(0),N=(e.vertexX(t-1)-M)/j,ne=(e.vertexZ(r-1)-te)/j,re=e=>{let t=(_[e]+_[e+3]+_[e+6])/3,n=(_[e+2]+_[e+5]+_[e+8])/3,r=Math.min(j-1,Math.max(0,Math.floor((t-M)/N)));return Math.min(j-1,Math.max(0,Math.floor((n-te)/ne)))*j+r},ie=new Uint32Array(j*j);for(let e=0;e<S;e+=9)ie[re(e)]+=9;let ae=[...ie].map(e=>new Float32Array(e)),oe=[...ie].map(e=>new Float32Array(e)),se=new Uint32Array(j*j);for(let e=0;e<S;e+=9){let t=re(e),n=se[t];ae[t].set(_.subarray(e,e+9),n),oe[t].set(y.subarray(e,e+9),n),se[t]+=9}for(let e=0;e<j*j;e++){if(!ie[e])continue;let t=new g;t.setAttribute(`position`,new n(ae[e],3)),t.setAttribute(`color`,new n(oe[e],3)),t.computeVertexNormals(),t.computeBoundingSphere();let r=new f(t,A);r.receiveShadow=!0,ee.add(r)}return ee}function At(e,t,n,r,i,a,o,s,c){let l=r-e,u=i-t,d=a-n,f=o-e,p=s-t,m=c-n,h=u*m-d*p,g=d*f-l*m,_=l*p-u*f;return Math.abs(g)/Math.hypot(h,g,_)}function jt(e,t,n,r,i=new l){return Q(e,t,Math.max(e.heightAt(t,n),(D.terrain.beachBand+1)*r),n,1,r,i)}function Q(e,t,n,r,i,a,o){let s=A(t*.02,r*.02,2),c=A(t*.0035+40,r*.0035,2);if(n<=.01){let e=w.clamp(-n/9,0,1);o.copy(Y.shallow).lerp(Y.deep,e);let i=A(t*.05+31,r*.05-17,2),a=w.smoothstep(i,.56,.66)*w.smoothstep(-n,.5,1.5)*(1-w.smoothstep(-n,6,9));return a>0&&o.lerp(c>.5?Y.algae:Y.algaeBrown,a*.85),o}let l=n/a,u=Math.sqrt(Math.max(0,1-i*i))/Math.max(.05,i);if(l<1.2&&u<.6)return o.copy(Y.sandWet).lerp(Y.sand,s);if(l<D.terrain.beachBand&&u<.5)return o.copy(Y.sand).offsetHSL(0,0,(s-.5)*.05);if(u<.9&&I(e,t,r))return o.copy(Y.sand).lerp(Y.steppeDry,Math.max(0,c-.55)*.9).offsetHSL(0,0,(s-.5)*.06);if(u>1)return o.copy(Y.rock).lerp(Y.rockPink,c).lerp(Y.rockDark,Math.max(0,s-.55)*1.6),o;if(u>.75)return o.copy(Y.rock).lerp(Y.moss,.55+(s-.5)*.5);if(X(e,t,r,l,u)>.35)return o.copy(Y.forestFloor).lerp(Y.moss,s*.4).offsetHSL(0,0,(c-.5)*.05);let d=w.clamp(l/260+(s-.5)*.5+(c-.5)*.4,0,1);return o.copy(Y.steppeDry).lerp(Y.steppe,Math.min(1,d*1.5)),d>.55&&o.lerp(Y.meadow,(d-.55)*1.8),u>.5&&o.lerp(Y.rock,(u-.5)*1.2),o}function $(e,t){let r=e.index?e.toNonIndexed():e,i=r.attributes.position.count,a=new l(t),o=new Float32Array(i*3);for(let e=0;e<i;e++)o.set([a.r,a.g,a.b],e*3);return r.setAttribute(`color`,new n(o,3)),r.attributes.uv&&r.deleteAttribute(`uv`),r}var Mt=700,Nt={spruce:{key:`spruce`,h:11.5,stiff:.6,near:!0,bend:!0},pine:{key:`pine`,h:8.2,stiff:.7,near:!0,dead:!0},fir:{key:`fir`,h:11.7,stiff:.55,near:!0,bend:!0,dead:!0},birch:{key:`birch`,h:8.3,stiff:1,near:!0},bush:{key:`bush`,h:1.2,stiff:1.6,near:!0}},Pt=8;function Ft(e,t,{shadow:n=!0,flora:r=null}={}){let i=Ot(new v({vertexColors:!0,flatShading:!0})),a=new S(e,i,t);return r&&(a.customDepthMaterial=it(i,r).depth),a.castShadow=n,a.receiveShadow=!0,a}function It(e,t,n,r){let i=new h,a=new u,o=new x,s=new x(0,1,0),c=new l,d=e,f=0;for(let e=0;e<t*40&&f<t;e++){let e=r(n);e&&(o.set(e.sx,e.sy??e.sx,e.sz??e.sx),a.setFromAxisAngle(s,n()*Math.PI*2),e.tilt&&a.multiply(new u().setFromEuler(new _(e.tilt[0],0,e.tilt[1]))),i.compose(new x(e.x,e.y,e.z),a,o),d.setMatrixAt(f,i),d.setColorAt(f,c.set(e.tint??16777215)),f++)}let p=new Map,m=new x;for(let e=0;e<f;e++){d.getMatrixAt(e,i),m.setFromMatrixPosition(i);let t=`${Math.floor(m.x/Mt)},${Math.floor(m.z/Mt)}`;p.has(t)||p.set(t,[]),p.get(t).push(e)}let g=new b,v=new l;for(let e of p.values()){let t=new S(d.geometry,d.material,e.length);t.castShadow=d.castShadow,t.customDepthMaterial=d.customDepthMaterial,t.receiveShadow=d.receiveShadow,e.forEach((e,n)=>{d.getMatrixAt(e,i),t.setMatrixAt(n,i),d.instanceColor&&(d.getColorAt(e,v),t.setColorAt(n,v))}),t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.computeBoundingSphere(),g.add(t)}return d.dispose(),g}function Lt(e=0){return yt(pt(e))}function Rt(){let e=(e,t,n)=>new x(e,t,n);return E([$(q(e(0,0,0),e(0,10.8,0),.22,.03,4),`#4e3420`),...[[2.6,.4,.95],[4.6,2.8,.7],[6.7,4.9,.45]].map(([t,n,r])=>$(q(e(0,t,0),e(Math.cos(n)*r,t-.35,Math.sin(n)*r),.06,.02,3),`#5a4330`)),$(new d(1.7,8.5,6).translate(0,5,0),`#2e5c40`),$(new d(1.05,4.2,6).translate(0,9.6,0),`#356848`)])}function zt(e,t){let n=(e,n)=>t&&(t.surfaceAt(e,n)||t.surfaceAt(e+3,n)||t.surfaceAt(e-3,n)||t.surfaceAt(e,n+3)||t.surfaceAt(e,n-3)),r=new b;r.name=`trees`;let i=T(`tree-pine`)??E([$(new p(.3,.45,4,5).translate(0,2,0),`#6b4a2f`),$(new d(2.8,5.5,7).translate(0,5.2,0),`#3b6431`),$(new d(2.2,4.6,7).translate(0,8,0),`#457238`),$(new d(1.4,3.6,6).translate(0,10.6,0),`#4f7e3d`)]),o={spruce:T(`tree-spruce`)??i,pine:Array.from({length:dt.pine},(e,t)=>(t===0?T(`tree-scots`):null)??Lt(t)),fir:T(`tree-fir`)??Rt()},c=(e,t,n,r)=>{let i=w.smoothstep(r,120,330),a=A(t*.0011+71,n*.0011-13,2);return e===`pine`?w.clamp(.85-i*.6+(a-.5)*.9,.05,1):e===`spruce`?w.clamp(.2+i*.45+(.5-a)*.6,.05,1):w.clamp(.1+i*.5+(A(t*.0017-9,n*.0017+4,2)-.5)*.9,.03,1)},u=D.trees.conifers,f={pine:.5,spruce:.3,fir:.2},m=1337,h=(e,t,n,i)=>{let a=[].concat(o[e]);a.forEach((o,s)=>{let c=Math.round(t/a.length),u=It(Ft(o,c,{flora:Nt[e]}),c,k(n+s*101),t=>{let n=i(t);return n&&Nt[e].dead&&t()<.06&&(n.tint=new l(1,1,1).multiplyScalar(.85+t()*.3).add(new l(0,0,2))),n});u.userData.flora=e+s,r.add(u)})};for(let t of[`spruce`,`pine`,`fir`])h(t,Math.round(u*f[t]),m++,r=>{let i=(r()-.5)*e.width,a=(r()-.5)*e.depth,o=e.heightAt(i,a);if(o<=.5||n(i,a))return null;let s=e.slopeAt(i,a,3),u=o/e.yScale,d=X(e,i,a,u,s);if(r()>d*d||L(e,i,a)>0&&t!==`pine`||r()>c(t,i,a,u))return null;let f=.7+r()*.7;return{x:i,y:o-.3,z:a,sx:f,sy:f*(.85+r()*.45),tint:new l().setHSL(.27+r()*.05,.3,.88+r()*.2)}});for(let[t,r]of Ae(e).entries()){let i=(r.x1-r.x0)*(r.z1-r.z0);h(`pine`,Math.round(i/110*Math.min(1,D.trees.conifers/11e3)),4242+t*7,t=>{let i=r.x0+t()*(r.x1-r.x0),a=r.z0+t()*(r.z1-r.z0),o=L(e,i,a);if(o<=0||t()>o)return null;let s=e.heightAt(i,a);if(s/e.yScale<D.terrain.beachBand+1||n(i,a))return null;let c=e.slopeAt(i,a,3),u=X(e,i,a,s/e.yScale,c);if(t()>u*1.3)return null;let d=.75+t()*.55;return{x:i,y:s-.3,z:a,sx:d,sy:d*(.9+t()*.5),tint:new l().setHSL(.27+t()*.05,.3,.88+t()*.2)}})}let g=[$(new p(.18,.26,5.5,5).translate(0,2.75,0),`#ecebe4`),$(new a(.4,.12,.4).translate(0,1.6,0),`#2a2a2a`),$(new a(.36,.1,.36).translate(0,3.3,0),`#2a2a2a`),$(new s(2,0).scale(1,1.25,1).translate(0,6.2,0),`#8fb04c`),$(new s(1.4,0).translate(.9,5,.4),`#a3bf57`)];if(D.trees.birches>0){let t=It(Ft(T(`tree-birch`)??E(g),D.trees.birches,{flora:Nt.birch}),D.trees.birches,k(77),t=>{let r=(t()-.5)*e.width,i=(t()-.5)*e.depth,a=e.heightAt(r,i);if(a<=.8||n(r,i))return null;let o=a/e.yScale,s=e.slopeAt(r,i,3),c=X(e,r,i,o,s);if(c<.12||c>.6||o>380||s>.7||L(e,r,i)>0)return null;let u=.75+t()*.5;return{x:r,y:a-.2,z:i,sx:u,sy:u*(.9+t()*.3),tint:new l().setHSL(.2+t()*.06,.4,.9+t()*.15)}});t.userData.flora=`birch`,r.add(t)}return r}function Bt(e,t){let n=(e,n)=>t&&t.surfaceAt(e,n),r=new b,i=It(Ft($(new c(1,0).scale(1.3,.75,1),`#ffffff`),D.details.boulders),D.details.boulders,k(9),t=>{let r=(t()-.5)*e.width,i=(t()-.5)*e.depth,a=e.heightAt(r,i),o=e.slopeAt(r,i,4);if(n(r,i))return null;let s=a>-1.5&&a<2.5;if(!(s||o>.6&&a>1)||t()>(s?.9:.35)||s&&e.heightAt(r+25,i)>.3&&e.heightAt(r-25,i)>.3&&e.heightAt(r,i+25)>.3&&e.heightAt(r,i-25)>.3)return null;let c=.4+t()**3*3.2,u=new l(`#b8957f`).lerp(new l(`#8f8a85`),t()).offsetHSL(0,0,(t()-.5)*.08);return{x:r,y:a-c*.25,z:i,sx:c,sy:c*(.6+t()*.6),sz:c*(.8+t()*.4),tilt:[(t()-.5)*.5,(t()-.5)*.5],tint:u}});i.userData.rocks=!0,r.add(i);let a=$(new c(1,0).scale(1.3,.75,1),`#ffffff`),o=D.details.lakeStones,u=k(4242),d=null,f=0,p=It(Ft(a,o,{shadow:!1}),o,u,t=>{let n,r;if(f>0&&d){let e=t()*Math.PI*2,i=3+t()*10;n=d.x+Math.cos(e)*i,r=d.z+Math.sin(e)*i,f--}else n=(t()-.5)*e.width,r=(t()-.5)*e.depth;let i=e.heightAt(n,r);if(i>-1.3||i<-5)return null;let a=!1;for(let t=0;t<8&&!a;t++)a=e.heightAt(n+Math.cos(t*.785)*40,r+Math.sin(t*.785)*40)>.3;if(!a)return null;f<=0&&(d={x:n,z:r},f=Math.floor(t()*5));let o=1.2+t()**2*2.6,s=o*(.55+t()*.45),c=Math.min(i-o*.2,-.9-s*.75-.15*o),u=new l(`#8e8478`).lerp(new l(`#6f7466`),t()).offsetHSL(0,0,(t()-.5)*.08);return{x:n,y:c,z:r,sx:o,sy:s,sz:o*(.8+t()*.4),tilt:[(t()-.5)*.4,(t()-.5)*.4],tint:u}});p.name=`lakeStones`,p.userData.rocks=!0,r.add(p);let m=It(Ft(E([$(new s(.9,0).scale(1.2,.8,1.1).translate(0,.5,0),`#ffffff`),$(new s(.6,0).translate(.7,.4,.2),`#e8e8e8`)]),D.details.bushes,{flora:Nt.bush}),D.details.bushes,k(21),t=>{let r=(t()-.5)*e.width,i=(t()-.5)*e.depth,a=e.heightAt(r,i);if(a<.6||n(r,i))return null;let o=a/e.yScale,s=e.slopeAt(r,i,3);if(s>.8||I(e,r,i))return null;let c=X(e,r,i,o,s);if(c>.5||t()>.35+c)return null;let u=.6+t()*1.1,d=new l(`#6f8f3a`).lerp(new l(`#9aa34e`),t());return{x:r,y:a-.15,z:i,sx:u,sy:u*(.7+t()*.5),tint:d}});return m.userData.flora=`bush`,r.add(m),r}function Vt(e,t){let n=new h,r=new u,i=new x,a=new x,o=new x(0,1,0);for(let s of new Set(t.map(e=>e.kind))){let c=null;if(e.traverse(e=>{!c&&e.isInstancedMesh&&e.parent?.userData.flora===s&&(c=e)}),!c)continue;let l=t.filter(e=>e.kind===s),u=new S(c.geometry,c.material,l.length);u.castShadow=c.castShadow,u.receiveShadow=c.receiveShadow,u.customDepthMaterial=c.customDepthMaterial,l.forEach((e,t)=>{u.setMatrixAt(t,n.compose(a.set(e.x,e.y,e.z),r.setFromAxisAngle(o,t*2.4%6.28),i.set(e.k,e.k*1.05,e.k))),u.setColorAt(t,e.tint)}),u.computeBoundingSphere();let d=new b;d.userData.flora=s,d.add(u),e.add(d)}}function Ht(e,t){let n=new h,r=new l,i=new x,a=0;return e.traverse(e=>{if(!e.isInstancedMesh)return;let o=0;for(let s=0;s<e.count;s++)e.getMatrixAt(s,n),i.setFromMatrixPosition(n),t(i.x,i.z)?a++:(o!==s&&(e.setMatrixAt(o,n),e.instanceColor&&(e.getColorAt(s,r),e.setColorAt(o,r))),o++);o!==e.count&&(e.count=o,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.computeBoundingSphere())}),a}export{L as $,tt as A,Le as B,ht as C,H as D,Je as E,at as F,We as G,Ve as H,Ge as I,R as J,Ue as K,Ke as L,st as M,ut as N,it as O,ct as P,Pe as Q,B as R,xt as S,q as T,Be as U,Re as V,He as W,Fe as X,Me as Y,je as Z,J as _,zt as a,ye as at,yt as b,Q as c,M as ct,Vt as d,me as dt,I as et,Et as f,te as ft,wt as g,mt as h,kt as i,P as it,ot as j,lt as k,X as l,j as lt,dt as m,Ot as n,be as nt,Ht as o,ge as ot,vt as p,z as q,Bt as r,Se as rt,Z as s,N as st,Y as t,ke as tt,jt as u,he as ut,gt as v,ft as w,pt as x,Tt as y,ze as z};