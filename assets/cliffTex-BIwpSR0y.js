import{t as e}from"./rolldown-runtime-DK3Fl9T5.js";import{a as t,o as n,r}from"./rockTex-BnRvWwyl.js";var i=e({loadCliffTex:()=>s}),a=1.6,o={uClWall:{value:null},uRtRelief:r.uRtRelief,uRtLife:r.uRtLife};async function s(e){let[r]=await Promise.all([o.uClWall.value??n(`cliff`),t(e)]);o.uClWall.value=r}var c=`
#ifdef CLIFF_TEX
uniform sampler2D uClWall, uRtRelief, uRtLife;
vec3 clGrad = vec3(0.0);
void clSide(vec2 p, vec2 dx, vec2 dy, float k, float fine, inout vec2 g, inout vec2 wall, inout vec3 life, inout float tone) {
  vec3 a = textureGrad(uClWall, p / 26.0, dx / 26.0, dy / 26.0).rgb;
  vec2 pb = vec2(-p.x, p.y) / 117.0 + vec2(0.37, 0.61);
  vec3 b = textureGrad(uClWall, pb, vec2(-dx.x, dx.y) / 117.0, vec2(-dy.x, dy.y) / 117.0).rgb;
  g += ((a.rg - 0.5) * 1.0 + (b.rg - 0.5) * vec2(-0.85, 0.85)) * ${(2*a).toFixed(2)} * k;
  wall += vec2(a.b, b.b) * k;
  if (fine > 0.0) {
    vec2 q = p / 4.3;
    vec3 r = textureGrad(uRtRelief, q, dx / 4.3, dy / 4.3).rgb;
    g += (r.rg - 0.5) * ${3 .toFixed(2)} * 0.55 * fine * k;
    tone += (r.b - 0.5) * fine * k;
    life += textureGrad(uRtLife, q, dx / 4.3, dy / 4.3).rgb * k;
  }
}
vec3 cliffFace(vec3 wp, vec3 nW, vec3 base) {
  vec3 p = wp + (vec3(sdN(wp.xz * 0.021 + wp.y * 0.013), sdN(wp.zx * 0.017 + 9.0), sdN(wp.xz * 0.019 - wp.y * 0.015 + 23.0)) - 0.5) * 9.0;
  vec3 dx = dFdx(p), dy = dFdy(p);
  if (nW.y >= 0.985) return base;
  float clay = smoothstep(1.35, 1.75, base.r / max(base.g, 0.01)) * smoothstep(0.985, 0.94, nW.y);
  if (nW.y >= 0.93 && clay <= 0.0) return base;
  float d = length(wp - cameraPosition), fine = smoothstep(150.0, 30.0, d);
  vec3 w = pow(abs(nW) * vec3(1.0, 0.84, 1.0) + 1e-3, vec3(6.0));
  w /= w.x + w.y + w.z;
  w = max(w - 0.14, 0.0);
  w /= w.x + w.y + w.z;
  vec2 g, wall = vec2(0.0); vec3 life = vec3(0.0), G = vec3(0.0); float tone = 0.0;
  if (w.x > 0.0) { g = vec2(0.0); clSide(p.zy, dx.zy, dy.zy, w.x, fine, g, wall, life, tone); G.zy += g; }
  if (w.z > 0.0) { g = vec2(0.0); clSide(p.xy, dx.xy, dy.xy, w.z, fine, g, wall, life, tone); G.xy += g; }
  if (w.y > 0.0) { g = vec2(0.0); clSide(p.xz, dx.xz, dy.xz, w.y, fine, g, wall, life, tone); G.xz += g; }
  if (fine <= 0.0) life = vec3(0.72, 0.3, 0.45);
  else life = mix(vec3(0.72, 0.3, 0.45), life, fine);
  float big = sdN(wp.xz * 0.014 + wp.y * 0.01 + 11.0), mid = sdN(wp.xz * 0.06 + wp.y * 0.05 + 51.0);
  float calm = smoothstep(0.30, 0.68, sdN(wp.xz * 0.024 - wp.y * 0.03 + 77.0));
  float out_ = wall.x * 0.55 + wall.y * 0.45;
  float rock = smoothstep(-0.02, 0.05, 0.795 - nW.y + (out_ - 0.55) * 0.40 + (mid - 0.5) * 0.12
    - 0.24 * smoothstep(0.56, 0.72, sdN(vec2(dot(wp.xz, vec2(0.8, -0.6)), dot(wp.xz, vec2(0.6, 0.8))) * 0.028 + 3.0)) * smoothstep(0.52, 0.68, nW.y));
  float near = max(smoothstep(0.87, 0.78, nW.y), clay);
  float lumB = dot(base, vec3(0.299, 0.587, 0.114));
  vec3 soil = mix(vec3(0.255, 0.205, 0.135), vec3(0.235, 0.215, 0.105), smoothstep(0.35, 0.65, mid)) * (0.75 + 0.5 * wall.x) * (1.0 + tone * 1.4);
  base = mix(base, mix(soil, soil * clamp(lumB / 0.22, 0.6, 1.5), 0.5), near * 0.85);
  if (rock <= 0.0) { clGrad = G * 0.22 * near; return base; }
  vec3 stone = mix(vec3(0.215, 0.185, 0.150), vec3(0.42, 0.37, 0.31), clamp(0.28 + (wall.x - 0.5) * 0.9 + (wall.y - 0.5) * 0.6 + (big - 0.5) * 0.5, 0.0, 1.0));
  stone = mix(stone, stone * vec3(1.32, 1.04, 0.72), smoothstep(0.55, 0.82, big) * 0.7);
  stone = mix(stone, stone * vec3(0.84, 0.90, 0.84), smoothstep(0.60, 0.85, mid) * 0.6);
  vec3 c = stone * (1.0 + tone * 1.9);
  float sun = smoothstep(0.1, 0.8, dot(nW, vec3(0.16, 0.55, 0.82)));
  c *= mix(vec3(1.0), vec3(0.70, 0.60, 0.50), sun * smoothstep(0.50, 0.72, out_ + (mid - 0.5) * 0.3) * 0.7);
  float run = sdN(vec2(dot(wp.xz, vec2(0.62, -0.57)) * 0.55, wp.y * 0.045 + 7.0)) * 0.7 + sdN(vec2(dot(wp.xz, vec2(0.57, 0.62)) * 0.9, wp.y * 0.07)) * 0.3;
  c *= mix(vec3(1.0), vec3(0.52, 0.51, 0.52), smoothstep(0.56, 0.74, run) * smoothstep(0.80, 0.62, nW.y) * 0.75);
  c *= mix(mix(0.48, 0.26, calm), 1.12, smoothstep(0.12, 0.72, wall.x)) * mix(0.62, 1.08, smoothstep(0.2, 0.7, wall.y));
  c *= mix(0.5, 1.04, smoothstep(0.1, 0.8, life.r));
  float shoreK = 1.0 - smoothstep(4.0, 13.0, wp.y + (mid - 0.5) * 8.0), open = smoothstep(0.35, 0.6, wall.x);
  float crust = smoothstep(0.55, 0.74, life.g * 0.75 + sdN(wp.xz * 0.19 + wp.y * 0.21) * 0.55) * open;
  c = mix(c, vec3(0.37, 0.385, 0.305) * (0.8 + tone), crust * 0.55);
  float rust = smoothstep(0.62, 0.80, sdN(wp.xz * 0.11 + wp.y * 0.16 + 31.0) * 0.75 + life.g * 0.45) * open;
  c = mix(c, vec3(0.40, 0.185, 0.060) * (0.75 + 0.5 * wall.x), rust * (0.08 + 0.47 * shoreK));
  float shelf = (1.0 - smoothstep(0.25, 0.5, out_)) * smoothstep(0.45, 0.75, nW.y);
  float moss = smoothstep(0.55, 0.75, life.b * 0.5 + mid * 0.35 + 0.30 * shelf + 0.18 * smoothstep(0.0, 0.7, -nW.z));
  c = mix(c, mix(vec3(0.095, 0.105, 0.030), vec3(0.235, 0.225, 0.080), life.b), moss * 0.75 * (1.0 - shoreK * 0.6));
  float e = wp.y + (mid - 0.5) * 1.2 + (wall.x - 0.5) * 0.8;
  c *= mix(0.68, 1.0, smoothstep(0.6, 3.2, e));
  c *= mix(vec3(0.42, 0.43, 0.44), vec3(1.0), smoothstep(0.35, 1.0, e));
  clGrad = G * mix(0.22 * near, mix(0.45, 1.0, calm), rock);
  return mix(base, max(c, 0.0), rock);
}
vec3 cliffNormal(vec3 n) {
  if (dot(clGrad, clGrad) == 0.0) return n;
  vec3 g = (viewMatrix * vec4(clGrad, 0.0)).xyz;
  return normalize(n - (g - dot(g, n) * n) * 0.56);
}
#endif
`;export{s as i,c as n,i as r,o as t};