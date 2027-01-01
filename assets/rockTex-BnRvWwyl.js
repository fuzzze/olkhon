import{A as e,Ma as t,Wi as n,io as r,ro as i}from"./three.core-BF58tRDi.js";var a=3.2,o=1.5,s={uRtRelief:{value:null},uRtLife:{value:null},uRtShore:{value:null},uRtShoreB:{value:new r(1,1,1,1)}};async function c(e){let r=await new t().loadAsync(`textures/rocks/${e}.webp`);return r.wrapS=r.wrapT=n,r.colorSpace=``,r.flipY=!1,r.anisotropy=4,r}var l=null;function u(e){let t=e.water.shore;return s.uRtShore.value=t.tex,s.uRtShoreB.value.copy(t.box),l??=Promise.all([`relief`,`life`].map(c)).then(([e,t])=>{s.uRtRelief.value=e,s.uRtLife.value=t},e=>{throw l=null,e})}function d(t){let n=t.attributes.position,r=n.count,a=new Float32Array(r*3),o=new Map,s=[],c=new i,l=new i,u=new i,d=t.index,f=e=>d?d.getX(e):e;for(let e=0;e<r;e++)s.push(`${n.getX(e).toFixed(3)},${n.getY(e).toFixed(3)},${n.getZ(e).toFixed(3)}`);for(let e=0,t=d?d.count:r;e+2<t;e+=3){c.fromBufferAttribute(n,f(e)),l.fromBufferAttribute(n,f(e+1)).sub(c),u.fromBufferAttribute(n,f(e+2)).sub(c),l.cross(u);for(let t=0;t<3;t++){let n=s[f(e+t)];(o.get(n)??o.set(n,new i).get(n)).add(l)}}for(let e of o.values())e.normalize();for(let e=0;e<r;e++)o.get(s[e])?.toArray(a,e*3);return new e(a,3)}var f=`{
  vec3 rtN = objectNormal, rtB = rkBevel;
  #ifdef USE_INSTANCING
    mat3 rtM = mat3(instanceMatrix);
    vec3 rtS = vec3(dot(rtM[0], rtM[0]), dot(rtM[1], rtM[1]), dot(rtM[2], rtM[2]));
    rtN = rtM * (rtN / rtS);
    rtB = rtM * (rtB / rtS);
  #endif
  vRkN = mat3(modelMatrix) * rtN;
  vRtB = mat3(modelMatrix) * rtB;
  vRtG = vRkW.y - textureLod(uRtShore, ((vRkW.xz / uRtShoreB.zw + 0.5) * (uRtShoreB.xy - 1.0) + 0.5) / uRtShoreB.xy, 0.0).r;
}`,p=`
uniform sampler2D uRtRelief;
uniform sampler2D uRtLife;
varying vec3 vRtB;
varying float vRtG;
vec3 rtGrad;
float rtBevel;
void rtPick(vec2 uv, vec2 dx, vec2 dy, float k, inout vec3 rel, inout vec3 life, out vec2 g) {
  vec3 a = textureGrad(uRtRelief, uv, dx, dy).rgb;
  rel += a * k;
  life += textureGrad(uRtLife, uv, dx, dy).rgb * k;
  g = (a.rg - 0.5) * ${(2*o).toFixed(2)} * k;
}
vec3 rockTexColor(vec3 base) {
  vec3 w = vRkW, n = normalize(vRkN), p = w / ${a.toFixed(2)}, dx = dFdx(p), dy = dFdy(p);
  vec3 k = max(pow(abs(n), vec3(5.0)) - 0.04, 0.0);
  k /= k.x + k.y + k.z;
  vec3 rel = vec3(0.0), life = vec3(0.0);
  vec2 g;
  rtGrad = vec3(0.0);
  if (k.x > 0.0) { rtPick(p.zy, dx.zy, dy.zy, k.x, rel, life, g); rtGrad.zy += g; }
  if (k.y > 0.0) { rtPick(p.xz + 0.37, dx.xz, dy.xz, k.y, rel, life, g); rtGrad.xz += g; }
  if (k.z > 0.0) { rtPick(p.xy + 0.71, dx.xy, dy.xy, k.z, rel, life, g); rtGrad.xy += g; }
  float tone = rel.b - 0.5, cav = life.r, open = smoothstep(0.3, 0.7, cav);
  float big = rkN(w * 0.13 + 5.0), mid = rkN(w * 0.55 + 11.0), sml = rkN(w * 2.3 + 23.0);
  float steep = 1.0 - smoothstep(0.3, 0.75, n.y);
  float lum = dot(base, vec3(0.299, 0.587, 0.114));
  vec3 rock = lum * mix(vec3(0.98, 0.99, 0.97), vec3(1.16, 0.98, 0.76), smoothstep(0.35, 0.75, big * 0.6 + mid * 0.4));
  rock = mix(rock, base, 0.25);
  vec3 c = rock * (0.96 + tone * 2.1);
  float dv = min(vRkEV.x, min(vRkEV.y, vRkEV.z)), wide = RK_EDGE * (0.25 + 0.95 * sml);
  rtBevel = 1.0 - smoothstep(0.0, wide, dv);
  float fresh = smoothstep(0.52, 0.66, mid * 0.55 + sml * 0.45 + tone * 0.5) * (1.0 - smoothstep(0.55, 0.75, (dv / wide) + tone * 1.4));
  float sun = smoothstep(0.1, 0.85, dot(n, vec3(0.16, 0.72, 0.67)));
  float tan_ = sun * smoothstep(0.28, 0.62, big * 0.45 + mid * 0.45 + 0.1 + tone * 0.7) * open * (1.0 - fresh);
  c *= mix(vec3(1.0), vec3(0.60, 0.50, 0.41), tan_ * 0.85);
  c = mix(c, rock * vec3(1.42, 1.34, 1.22) * (0.95 + tone * 1.6), fresh * 0.8);
  if (steep > 0.0) {
    float run = rkN(vec3(w.x * 2.7, w.y * 0.22, w.z * 2.7) + 31.0) + tone * 0.5;
    c *= mix(vec3(1.0), vec3(0.50, 0.50, 0.51), smoothstep(0.54, 0.74, run) * steep * 0.8);
  }
  c *= mix(mix(0.58, 0.28, smoothstep(0.3, 0.6, big)), 1.08, smoothstep(0.05, 0.85, cav));
  float shoreK = 1.0 - smoothstep(2.0, 7.0, w.y), kind = rkN(w * 0.8 + 47.0);
  float li = life.g * (1.0 - fresh);
  float cover = mix(0.38, 0.84, big) + 0.12 * sun;
  float crust = smoothstep(0.95 - cover, 1.12 - cover, li + 0.02);
  vec3 lc = mix(vec3(0.33, 0.38, 0.29), vec3(0.56, 0.60, 0.50), smoothstep(0.2, 0.7, li));
  lc = mix(lc, vec3(0.055, 0.053, 0.050), smoothstep(0.36, 0.30, kind) * 0.85);
  float gold = smoothstep(0.60, 0.68, kind) * (0.35 + 0.65 * steep);
  lc = mix(lc, mix(vec3(0.46, 0.40, 0.055), vec3(0.50, 0.20, 0.035), shoreK), gold);
  c = mix(c, lc * (0.8 + tone * 1.2) * mix(0.55, 1.0, open), crust * 0.86);
  float low = 1.0 - smoothstep(0.05, 0.75, vRtG), north = smoothstep(0.0, 0.9, -n.z);
  float wantM = 0.06 + 0.34 * low + 0.24 * north + 0.10 * smoothstep(0.5, 0.95, n.y) + (big - 0.5) * 0.7 - 0.22 * sun * (1.0 - low) - 0.4 * shoreK;
  float moss = smoothstep(1.0 - wantM, 1.13 - wantM, life.b + (1.0 - cav) * 0.18 + 0.12);
  vec3 mc = mix(vec3(0.085, 0.105, 0.022), vec3(0.27, 0.30, 0.075), smoothstep(0.45, 0.85, life.b + tone * 1.6 + (sml - 0.5) * 0.3));
  c = mix(c, mc, moss * 0.92);
  rtGrad *= 1.0 - 0.3 * moss;
  c *= mix(vec3(1.0), vec3(0.50, 0.44, 0.38), (1.0 - smoothstep(-0.05, 0.28 + 0.3 * sml, vRtG)) * (1.0 - moss) * 0.8);
  if (w.y < 2.0) {
    float e = w.y + (mid - 0.5) * 0.5 + tone * 0.4;
    c *= mix(1.0, 0.72, 1.0 - smoothstep(0.5, 1.5, e));
    c *= mix(vec3(1.0), vec3(0.40, 0.41, 0.42), 1.0 - smoothstep(0.15, 0.55, e));
    c = mix(c, vec3(0.075, 0.095, 0.045) * (0.8 + life.b), (1.0 - smoothstep(-0.7, -0.1, e)) * (0.35 + 0.45 * life.b));
  }
  return max(c, 0.0);
}
vec3 rockTexNormal(vec3 n) {
  n = normalize(mix(n, normalize((viewMatrix * vec4(normalize(vRtB) + vec3(0.0, 0.15, 0.0), 0.0)).xyz), rtBevel * 0.9));
  vec3 g = (viewMatrix * vec4(rtGrad, 0.0)).xyz;
  return normalize(n - (g - dot(g, n) * n) * 0.6);
}
`;export{u as a,d as i,f as n,c as o,s as r,p as t};