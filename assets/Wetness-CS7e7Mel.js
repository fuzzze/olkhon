import{U as e}from"./three.core-BF58tRDi.js";var t={uRainWet:{value:0},uPuddle:{value:0},uAsphalt:{value:0},uAspEdge:{value:0},uRainNow:{value:0},uWetLow:{value:new e},uWetTop:{value:new e}},n=`
  uniform float uRainWet;
  uniform vec3 uWetLow;
  vec3 wetLook(vec3 c, float k) {
    k *= uRainWet;
    return max(mix(vec3(dot(c, vec3(0.299, 0.587, 0.114))), c, 1.0 + 0.35 * k), 0.0) * (1.0 - k);
  }
`;function r(e,r,i=null,a=0){if(e.fragmentShader.includes(`uRainWet`))return;e.uniforms.uRainWet=t.uRainWet,e.uniforms.uWetLow=t.uWetLow;let o=i?`${r.toFixed(2)} * smoothstep(-0.3, 0.1, ${i})`:r.toFixed(2);e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+n).replace(`#include <opaque_fragment>`,`if (uRainWet > 0.0) {
      outgoingLight = wetLook(outgoingLight, ${o});
      ${a?`outgoingLight += uWetLow * uRainWet * ${a.toFixed(2)} * pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 4.0);`:``}
    }
    #include <opaque_fragment>`)}export{r as n,t};