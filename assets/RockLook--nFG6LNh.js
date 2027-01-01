import{A as e,Ma as t,Wi as n,io as r,ro as i,tr as a}from"./three.core-BF58tRDi.js";import{n as o}from"./Wetness-CS7e7Mel.js";import{O as s}from"./main-1NXUJb-H.js";var c=3.2,l=1.5,u={uRtRelief:{value:null},uRtLife:{value:null},uRtShore:{value:null},uRtShoreB:{value:new r(1,1,1,1)}},d=null;function f(e){let r=e.water.shore;return u.uRtShore.value=r.tex,u.uRtShoreB.value.copy(r.box),d??=Promise.all([`relief`,`life`].map(async e=>{let r=await new t().loadAsync(`textures/rocks/${e}.webp`);return r.wrapS=r.wrapT=n,r.colorSpace=``,r.flipY=!1,r.anisotropy=4,r})).then(([e,t])=>{u.uRtRelief.value=e,u.uRtLife.value=t},e=>{throw d=null,e})}function p(t){let n=t.attributes.position,r=n.count,a=new Float32Array(r*3),o=new Map,s=[],c=new i,l=new i,u=new i,d=t.index,f=e=>d?d.getX(e):e;for(let e=0;e<r;e++)s.push(`${n.getX(e).toFixed(3)},${n.getY(e).toFixed(3)},${n.getZ(e).toFixed(3)}`);for(let e=0,t=d?d.count:r;e+2<t;e+=3){c.fromBufferAttribute(n,f(e)),l.fromBufferAttribute(n,f(e+1)).sub(c),u.fromBufferAttribute(n,f(e+2)).sub(c),l.cross(u);for(let t=0;t<3;t++){let n=s[f(e+t)];(o.get(n)??o.set(n,new i).get(n)).add(l)}}for(let e of o.values())e.normalize();for(let e=0;e<r;e++)o.get(s[e])?.toArray(a,e*3);return new e(a,3)}var m=`{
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
}`,h=`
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
  g = (a.rg - 0.5) * ${(2*l).toFixed(2)} * k;
}
vec3 rockTexColor(vec3 base) {
  vec3 w = vRkW, n = normalize(vRkN), p = w / ${c.toFixed(2)}, dx = dFdx(p), dy = dFdy(p);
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
`,g=`
varying vec3 vRkW;
varying vec3 vRkN;
float rkH(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float rkN(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(rkH(i), rkH(i + vec3(1.0, 0.0, 0.0)), f.x), mix(rkH(i + vec3(0.0, 1.0, 0.0)), rkH(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
             mix(mix(rkH(i + vec3(0.0, 0.0, 1.0)), rkH(i + vec3(1.0, 0.0, 1.0)), f.x), mix(rkH(i + vec3(0.0, 1.0, 1.0)), rkH(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z);
}
vec4 rkND(vec3 x) {
  vec3 i = floor(x), f = fract(x), u = f * f * (3.0 - 2.0 * f), du = 6.0 * f * (1.0 - f);
  float a = rkH(i), b = rkH(i + vec3(1.0, 0.0, 0.0)), c = rkH(i + vec3(0.0, 1.0, 0.0)), d = rkH(i + vec3(1.0, 1.0, 0.0));
  float e = rkH(i + vec3(0.0, 0.0, 1.0)), g = rkH(i + vec3(1.0, 0.0, 1.0)), h = rkH(i + vec3(0.0, 1.0, 1.0)), k = rkH(i + vec3(1.0, 1.0, 1.0));
  float k1 = b - a, k2 = c - a, k3 = e - a, k4 = a - b - c + d, k5 = a - c - e + h, k6 = a - b - e + g, k7 = -a + b + c - d + e - g - h + k;
  return vec4(a + k1 * u.x + k2 * u.y + k3 * u.z + k4 * u.x * u.y + k5 * u.y * u.z + k6 * u.z * u.x + k7 * u.x * u.y * u.z,
              du * vec3(k1 + k4 * u.y + k6 * u.z + k7 * u.y * u.z, k2 + k5 * u.z + k4 * u.x + k7 * u.z * u.x, k3 + k6 * u.x + k5 * u.y + k7 * u.x * u.y));
}
vec4 rkFD(vec3 p) {
  vec4 a = rkND(p), b = rkND(p * 2.03 + 3.1), c = rkND(p * 4.01 + 7.7);
  return vec4(a.x * 0.5 + b.x * 0.3 + c.x * 0.2, a.yzw * 0.5 + b.yzw * (0.3 * 2.03) + c.yzw * (0.2 * 4.01));
}
float rkF(vec3 p) { return rkN(p) * 0.5 + rkN(p * 2.03 + 3.1) * 0.3 + rkN(p * 4.01 + 7.7) * 0.2; }
varying vec3 vRkEV;
varying vec3 vRkEC;
#ifdef ROCK_BOULDER
const float RK_EDGE = 0.16;
#else
const float RK_EDGE = 1.0;
#endif
float rkLine(float v, float wdt) { return 1.0 - smoothstep(wdt * 0.4, wdt, abs(v)); }
float rkCracks(vec3 w, float aa, float steep) {
  float m1 = steep > 0.0 ? smoothstep(0.48, 0.62, rkN(w * 0.09 + 40.0)) * steep : 0.0;
  float m2 = steep > 0.0 ? smoothstep(0.52, 0.66, rkN(w * 0.11 - 12.0)) * steep : 0.0;
  float m3 = smoothstep(0.62, 0.72, rkN(w * 0.15 + 9.0)) * (0.25 + 0.75 * steep);
  if (m3 > 0.0) m3 *= smoothstep(0.45, 0.6, rkN(w * 0.6 + 14.0));
  if (m1 + m2 + m3 <= 0.0) return 0.0;
  float tw = 0.45 + 0.9 * rkN(w * 0.35 + 61.0);
  float c1 = 0.0, c2 = 0.0, c3 = 0.0;
  if (m1 > 0.0) {
    float j = rkN(w * vec3(0.22, 0.045, 0.22) + 3.0) - 0.5, wd = 0.022 * tw + aa;
    if (abs(j) < wd + 0.01) c1 = rkLine(j + (rkN(w * 1.7) - 0.5) * 0.02, wd) * m1;
  }
  if (m2 > 0.0) {
    float j2 = rkN(w * vec3(0.16, 0.04, 0.3) + 17.0) - 0.5, wd = 0.012 * tw + aa;
    if (abs(j2) < wd + 0.01) c2 = rkLine(j2 + (rkN(w * 1.9 + 5.0) - 0.5) * 0.02, wd) * m2;
  }
  if (m3 > 0.0) {
    float b = sin(dot(w, vec3(0.42, 1.0, 0.27)) * 0.62 + rkF(w * 0.06) * 1.6 + floor(rkN(w * 0.35 + 21.0) * 4.0) * 0.5 + (rkN(w * 2.1) - 0.5) * 0.06);
    c3 = rkLine(b, (0.035 + aa * 3.0) * tw) * m3;
  }
  return max(max(c1, c2 * 0.85), c3 * 0.7);
}
float rkErode(vec3 w, float f0) {
  float e = f0 + (rkN(w * 2.4 + 4.0) - 0.5) * 0.12;
  if (e <= 0.46) return 0.0;
  float cell = 1.0 - abs(rkN(w * 1.3 + 8.0) * 2.0 - 1.0);
  return smoothstep(0.46, 0.72, e) * (0.6 + 0.4 * cell);
}
vec4 rkErodeD(vec3 w) {
  vec4 a = rkFD(w * 0.42 + 50.0), b = rkND(w * 2.4 + 4.0);
  float e = a.x + (b.x - 0.5) * 0.12, t = (e - 0.46) / 0.26;
  if (t <= 0.0) return vec4(0.0);
  vec3 de = a.yzw * 0.42 + b.yzw * (0.12 * 2.4);
  vec4 q = rkND(w * 1.3 + 8.0);
  float cl = 0.6 + 0.4 * (1.0 - abs(q.x * 2.0 - 1.0));
  vec3 dcl = -0.8 * 1.3 * sign(q.x * 2.0 - 1.0) * q.yzw;
  if (t >= 1.0) return vec4(cl, dcl);
  float sm = t * t * (3.0 - 2.0 * t);
  return vec4(sm * cl, de * (6.0 * t * (1.0 - t) / 0.26) * cl + dcl * sm);
}
vec2 rkEdges(vec3 w) {
  float dv = min(vRkEV.x, min(vRkEV.y, vRkEV.z)), dc = min(vRkEC.x, min(vRkEC.y, vRkEC.z));
  float chip = 0.0, dirt = 0.0;
  if (dv < RK_EDGE * 3.3) {
    float f = rkF(w * 1.3 + 70.0);
    float wob = max(0.0, (f - 0.3) * 4.2) + (rkN(w * 5.0) - 0.5) * 0.6;
    chip = 1.0 - smoothstep(RK_EDGE * wob * 0.85, RK_EDGE * wob, dv);
  }
  if (dc < RK_EDGE * 1.3) dirt = 1.0 - smoothstep(0.0, RK_EDGE * 1.3 * (0.4 + 0.6 * rkN(w * 1.1 + 90.0)), dc);
  return vec2(chip, dirt);
}
float rkEdgeCracks(vec3 w, float aa) {
  float dv = min(vRkEV.x, min(vRkEV.y, vRkEV.z));
  if (dv >= RK_EDGE * 3.0) return 0.0;
  float k = rkN(w * vec3(0.8, 0.3, 0.8) + 33.0) + (rkN(w * 3.3) - 0.5) * 0.05;
  return rkLine(k - 0.5, 0.03 + aa) * (1.0 - smoothstep(RK_EDGE * 0.8, RK_EDGE * 3.0, dv)) * smoothstep(0.4, 0.55, rkN(w * 0.4 + 2.0));
}
vec3 rockColor(vec3 base) {
  vec3 w = vRkW, nW = normalize(vRkN);
  float d = length(w - cameraPosition);
  float mid = smoothstep(600.0, 60.0, d), fine = smoothstep(80.0, 8.0, d), near = smoothstep(260.0, 30.0, d);
  float lum = dot(base, vec3(0.299, 0.587, 0.114));
#ifdef ROCK_BOULDER
  base = mix(base, vec3(lum) * vec3(1.07, 1.0, 0.86), 0.75);
  w *= 2.2;
#endif
  float big = rkF(w * 0.07);
  vec3 c = base * (0.9 + big * 0.2) * mix(vec3(1.04, 1.0, 0.94), vec3(0.95, 0.985, 1.03), smoothstep(0.35, 0.65, rkN(w * 0.031 + 5.0)));
  float band = sin(dot(w, vec3(0.42, 1.0, 0.27)) * 1.7 + rkF(w * 0.21) * 5.0);
  c *= 1.0 + band * 0.045 * mid;
  float vk = smoothstep(0.5, 0.62, rkN(w * 0.06 - 7.0)) * 0.22 * mid;
  if (vk > 0.0) {
    float vn = abs(sin(dot(w, vec3(0.42, 1.0, 0.27)) * 0.43 + rkF(w * 0.05) * 1.2));
    c = mix(c, vec3(0.93, 0.92, 0.89), (1.0 - smoothstep(0.0, 0.035, vn)) * vk);
  }
  if (fine > 0.0) c *= 1.0 + ((rkN(w * 2.6) - 0.5) * 0.05 + (rkN(w * 7.3 + 2.0) - 0.5) * 0.03) * fine;
  float steep = 1.0 - smoothstep(0.35, 0.75, nW.y);
  float ef = rkF(w * 0.42 + 50.0), er = rkErode(w, ef);
  c *= mix(1.0, 0.68, er * mid);
  c *= 1.0 + (1.0 - er) * smoothstep(0.35, 0.2, ef) * 0.06 * mid;
  float aa = length(fwidth(w)) * 0.05;
#ifdef ROCK_BOULDER
  float ecK = 0.25;
#else
  float ecK = 0.9;
#endif
  float cr = near > 0.0 ? max(rkCracks(w, aa, steep), rkEdgeCracks(w, aa) * ecK) * near : 0.0;
  c *= 1.0 - cr * 0.6;
  if (near > 0.0) c *= 1.0 + (rkCracks(w + vec3(0.12, 0.12, 0.0), aa * 3.0 + 0.02, steep) - cr) * 0.12 * near;
  vec2 ed = rkEdges(w);
  float edn = smoothstep(450.0, 40.0, d);
  c = mix(c, c * vec3(1.2, 1.17, 1.11), ed.x * edn);
  c *= 1.0 - (ed.x * (1.0 - ed.x)) * 0.7 * edn;
  c *= mix(1.0, 0.62, ed.y * edn);
  if (steep * mid > 0.0) {
    float streak = rkN(vec3(w.x * 0.8, w.y * 0.03, w.z * 0.8) + 31.0);
    c *= mix(1.0, 0.8, smoothstep(0.62, 0.86, streak) * steep * mid);
  }
  float up = (0.35 + 0.65 * smoothstep(0.0, 0.6, nW.y)) * (1.0 - cr) * (1.0 - ed.x);
  float lp = rkF(w * 0.33 + 11.0), spots = 0.6 + 0.4 * rkN(w * 3.1);
  c = mix(c, vec3(0.82, 0.58, 0.34) * (0.75 + lum * 0.4), smoothstep(0.6, 0.7, lp) * spots * up * 0.6);
  float lg = rkF(w * 0.26 - 23.0);
  c = mix(c, vec3(0.52, 0.56, 0.47) * (0.8 + lum * 0.4), smoothstep(0.58, 0.68, lg) * spots * up * 0.5);
  float wet = vRkW.y < 2.1 ? 1.0 - smoothstep(-0.1, 1.3 + rkN(w * 0.5) * 0.8, vRkW.y) : 0.0;
  c *= mix(1.0, 0.66, wet);
  c = mix(c, c * vec3(0.82, 0.95, 0.8), 1.0 - smoothstep(-1.2, -0.2, vRkW.y));
  return c;
}
vec3 rockBump(vec3 n) {
  vec3 w = vRkW;
  float d = length(w - cameraPosition);
  float amp = smoothstep(220.0, 25.0, d);
  if (amp <= 0.0) return n;
#ifdef ROCK_BOULDER
  w *= 2.2;
#endif
  float near = smoothstep(260.0, 30.0, d), aa = length(fwidth(w)) * 0.05;
  float steep = 1.0 - smoothstep(0.35, 0.75, normalize(vRkN).y);
  const float e = 0.06;
  vec3 g = rkFD(w * 0.7).yzw * 0.7 + rkND(w * 3.0).yzw * (0.08 * 3.0) - rkErodeD(w).yzw * 0.55;
  if (near > 0.0) {
    float c0 = rkCracks(w, aa, steep);
    vec3 cg = vec3(rkCracks(w + vec3(e, 0.0, 0.0), aa, steep), rkCracks(w + vec3(0.0, e, 0.0), aa, steep), rkCracks(w + vec3(0.0, 0.0, e), aa, steep)) - c0;
    g -= cg / e * 0.12 * near;
  }
  float chip = rkEdges(w).x;
  if (chip > 0.0) {
  vec3 gc = vec3(rkN(w * 1.6 + vec3(e, 0.0, 0.0)), rkN(w * 1.6 + vec3(0.0, e, 0.0)), rkN(w * 1.6 + vec3(0.0, 0.0, e))) - rkN(w * 1.6);
  g += gc / e * chip * 1.8;
  }
  vec3 gv = (viewMatrix * vec4(g, 0.0)).xyz;
  gv -= dot(gv, n) * n;
  return normalize(n - gv * 0.1 * amp);
}
`;function _(t,n=58,r=.55,o=0){let s=t.attributes.position.array,c=t.attributes.normal?.array;if(t.index)return null;let l=t.attributes.position.count,u=new Float32Array(l*3),d=new i,f=new i,p=new i,m=new i;for(let e=0;e+2<l;e+=3){d.fromArray(s,e*3),f.fromArray(s,e*3+3),p.fromArray(s,e*3+6),m.subVectors(f,d).cross(p.sub(d));let t=m.length();m.normalize().multiplyScalar(t);for(let t=0;t<3;t++)m.toArray(u,(e+t)*3)}let h=e=>`${s[e*3].toFixed(3)},${s[e*3+1].toFixed(3)},${s[e*3+2].toFixed(3)}`,g=new Map;for(let e=0;e<l;e++){let t=h(e);(g.get(t)??g.set(t,[]).get(t)).push(e)}let _=Math.cos(a.degToRad(n)),v=new Float32Array(l*3),y=new i,b=new i,x=new i,S=new i;for(let e of g.values())for(let t of e){y.fromArray(u,t*3).normalize(),x.set(0,0,0);for(let t of e)b.fromArray(u,t*3),b.clone().normalize().dot(y)>=_&&x.add(b);x.normalize(),S.copy(c?b.fromArray(c,t*3):y),c&&(x.y+=S.y-y.y),S.lerp(x.normalize(),r),S.y+=o,S.normalize(),S.toArray(v,t*3)}return new e(v,3)}function v(t,n=25){let r=t.attributes.position.count,o=1e3,s=new Float32Array(r*3).fill(o),c=new Float32Array(r*3).fill(o);if(!t.index){let e=t.attributes.position.array,o=Math.floor(r/3),l=[],u=[],d=new i,f=new i,p=new i,m=t=>`${e[t*3].toFixed(3)},${e[t*3+1].toFixed(3)},${e[t*3+2].toFixed(3)}`,h=new Map;for(let t=0;t<o;t++){d.fromArray(e,t*9),f.fromArray(e,t*9+3),p.fromArray(e,t*9+6),l.push(new i().subVectors(f,d).cross(p.clone().sub(d)).normalize()),u.push(d.clone().add(f).add(p).divideScalar(3));let n=[m(t*3),m(t*3+1),m(t*3+2)];for(let e=0;e<3;e++){let r=[n[(e+1)%3],n[(e+2)%3]].sort().join(`|`);(h.get(r)??h.set(r,[]).get(r)).push([t,e])}}let g=Math.cos(a.degToRad(n)),_=new i;for(let t of h.values())if(t.length===2)for(let[n,r]of t){let[i]=t.find(([e])=>e!==n)??[];if(i===void 0||l[n].dot(l[i])>g)continue;let a=l[n].dot(_.subVectors(u[i],u[n]))<0;d.fromArray(e,(n*3+r)*3),f.fromArray(e,(n*3+(r+1)%3)*3),p.fromArray(e,(n*3+(r+2)%3)*3);let o=f.distanceTo(p);if(o<1e-6)continue;let m=f.clone().sub(d).cross(p.clone().sub(d)).length()/o,h=a?s:c;for(let e=0;e<3;e++)h[(n*3+e)*3+r]=e===r?m:0}}return{v:new e(s,3),c:new e(c,3)}}function y(e){if(e.userData.rockPatched)return;e.userData.rockPatched=!0;let t=e.onBeforeCompile,n=e.customProgramCacheKey?.()??``;e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
#ifdef ROCK_LOOK
varying vec3 vRkW;
varying vec3 vRkN;
varying vec3 vRkEV;
varying vec3 vRkEC;
attribute vec3 rkEdgeV;
attribute vec3 rkEdgeC;
#endif
#ifdef ROCK_TEX
attribute vec3 rkBevel;
uniform sampler2D uRtShore;
uniform vec4 uRtShoreB;
varying vec3 vRtB;
varying float vRtG;
#endif`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
#ifdef ROCK_LOOK
{
  vec4 rkP = vec4(transformed, 1.0);
  vec3 rkNo = objectNormal;
  #ifdef USE_INSTANCING
    rkP = instanceMatrix * rkP;
    rkNo = mat3(instanceMatrix) * rkNo;
  #endif
  vRkW = (modelMatrix * rkP).xyz;
  vRkN = mat3(modelMatrix) * rkNo;
  vRkEV = rkEdgeV;
  vRkEC = rkEdgeC;
}
#ifdef ROCK_TEX
${m}
#endif
#endif`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
#ifdef ROCK_LOOK
`+g+`
#ifdef ROCK_TEX
`+h+`
#endif
#endif`).replace(`#include <color_fragment>`,`#include <color_fragment>
#ifdef ROCK_LOOK
  #ifdef ROCK_TEX
  diffuseColor.rgb = rockTexColor(diffuseColor.rgb);
  #else
  diffuseColor.rgb = rockColor(diffuseColor.rgb);
  #endif
#endif`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
#if defined(ROCK_LOOK) && defined(ROCK_BOULDER)
  reflectedLight.indirectDiffuse *= 1.35; // теневая сторона валуна светлее
#endif`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
#ifdef ROCK_LOOK
  #ifdef ROCK_TEX
  normal = rockTexNormal(normal);
  #else
  normal = rockBump(normal);
  #endif
#endif`),Object.assign(n.uniforms,u),o(n,.42,null,.8)},e.customProgramCacheKey=()=>n+`|rocklook`}var b=null,x=e=>e!==s&&(!e.userData.rockLike||!!e.userData.rockUnit);function S(e){let t=t=>{if(!t.isMesh||e.meshes.has(t)||!(t.material===s||t.material?.userData?.rockLike||t.isInstancedMesh&&t.parent?.userData.rocks))return;e.meshes.add(t);let n=t.geometry;if(!n.userData.rockNormal&&n.attributes.normal&&(n.userData.rockNormal=t.material===s||t.material.userData.rockLike?_(n,58,.55):_(n,80,.5,.3)),!n.attributes.rkEdgeV){let e=v(n);n.setAttribute(`rkEdgeV`,e.v),n.setAttribute(`rkEdgeC`,e.c)}e.texWanted&&!n.attributes.rkBevel&&x(t.material)&&n.setAttribute(`rkBevel`,p(n)),e.mats.add(t.material),e.on&&C(t,!0)};e.ctx.scene.traverse(t),e.ctx.details?.traverse(t)}function C(e,t){let n=e.geometry;t?n.userData.rockNormal&&n.attributes.normal!==n.userData.rockNormal&&(n.userData.rockPrev=n.attributes.normal,n.setAttribute(`normal`,n.userData.rockNormal)):n.userData.rockPrev&&n.attributes.normal===n.userData.rockNormal&&n.setAttribute(`normal`,n.userData.rockPrev)}function w(e,t){if(e.on!==t){e.on=t;for(let n of e.mats)y(n),t?(n.userData.rockFlat??=n.flatShading,n.flatShading=!1,n.defines={...n.defines??{},ROCK_LOOK:``},x(n)&&(n.defines.ROCK_BOULDER=``,e.tex?n.defines.ROCK_TEX=``:delete n.defines.ROCK_TEX)):(n.userData.rockFlat!==void 0&&(n.flatShading=n.userData.rockFlat,delete n.userData.rockFlat),n.defines&&(delete n.defines.ROCK_LOOK,delete n.defines.ROCK_BOULDER,delete n.defines.ROCK_TEX)),n.needsUpdate=!0;for(let n of e.meshes)C(n,t)}}function T(e,t){e.tex!==t&&(e.tex=t,e.on&&(e.on=!1,w(e,!0)))}async function E(e){let t=!!e.layers?.has(`rockTex`)&&!!e.water?.shore,n=t&&await f(e).then(()=>!0,e=>(console.warn(`текстуры камня не загрузились`,e),!1));b={ctx:e,meshes:new Set,mats:new Set,on:!1,scanT:0,tex:n,texWanted:t},S(b),w(b,e.quality?.()!==`low`),globalThis.__rockLook={state:A,tex:e=>b&&T(b,e),force:e=>{b&&(b.force=e,w(b,e??b.ctx.quality?.()!==`low`))}}}function D(e){if(!b)return;if((b.scanT-=e)<=0){b.scanT=4;let e=b.mats.size;S(b),b.on&&b.mats.size!==e&&(b.on=!1,w(b,!0))}let t=b.force??b.ctx.quality?.()!==`low`;t!==b.on&&w(b,t)}function O(){if(!b)return;let e=b.mats.size;S(b),b.on&&b.mats.size!==e&&(b.on=!1,w(b,!0))}function k(){b&&=(w(b,!1),null)}function A(){return b?{on:b.on,tex:b.tex,meshes:b.meshes.size,mats:b.mats.size}:null}export{v as edgeAttributes,E as rockLookEnter,k as rockLookExit,O as rockLookRescan,A as rockLookState,D as rockLookUpdate,_ as softEdgeNormals};