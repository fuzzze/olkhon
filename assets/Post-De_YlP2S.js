import{Fa as e,Fi as t,G as n,Rn as r,U as i,Yt as a,bt as o,do as s,ea as c,ft as l,io as u,ir as d,mt as f,no as p,or as m,qa as h,ro as g,ta as _,zi as v}from"./three.core-BF58tRDi.js";import{a as y,o as b,t as x}from"./WaterSSR-Dv6ntlUF.js";import{t as S}from"./WaterMirror-C_S1VR0b.js";var C={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},w=class extends b{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof _?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=h.clone(e.uniforms),this.material=new _({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new y(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},T=class extends b{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},E=class extends b{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},D=class{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){let e=t.getSize(new p);this._width=e.width,this._height=e.height,n=new s(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:a}),n.texture.name=`EffectComposer.rt1`}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new w(C),this.copyPass.material.blending=0,this.timer=new e}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}T!==void 0&&(r instanceof T?n=!0:r instanceof E&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new p);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},O=class extends b{constructor(e,t,n=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new i}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},k={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new i(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},A=class e extends b{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new p(256,256):new p(e.x,e.y),this.clearColor=new i(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),c=Math.round(this.resolution.y/2);this.renderTargetBright=new s(o,c,{type:a,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new s(o,c,{type:a,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new s(o,c,{type:a,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),o=Math.round(o/2),c=Math.round(c/2)}let l=k;this.highPassUniforms=h.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let u=[6,10,14,18,22];o=Math.round(this.resolution.x/2),c=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(u[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new p(1/o,1/c),o=Math.round(o/2),c=Math.round(c/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new g(1,1,1),new g(1,1,1),new g(1,1,1),new g(1,1,1),new g(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=h.clone(C.uniforms),this.blendMaterial=new _({uniforms:this.copyUniforms,vertexShader:C.vertexShader,fragmentShader:C.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new i,this._oldClearAlpha=1,this._basic=new m,this._fsQuad=new y(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new p(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new _({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new p(.5,.5)},direction:{value:new p(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new _({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};A.BlurDirectionX=new p(1,0),A.BlurDirectionY=new p(0,1);var j={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},M=class extends b{constructor(){super(),this.isOutputPass=!0,this.uniforms=h.clone(j.uniforms),this.material=new t({name:j.name,uniforms:this.uniforms,vertexShader:j.vertexShader,fragmentShader:j.fragmentShader}),this._fsQuad=new y(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},n.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},N={name:`FXAAShader`,uniforms:{tDiffuse:{value:null},resolution:{value:new p(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`},P=`
    vec3 dreamLight(vec3 c, vec4 L) {
      L = max(L, 0.0);
      float r = 1.0 - exp(-L.r * uGain), w = 1.0 - exp(-L.g * uGain), m = 1.0 - exp(-L.b * uGain);
      vec3 red = mix(uRed, vec3(0.85, 0.05, 0.45), m / max(r, 1e-3) * 0.6);
      red = mix(red, vec3(1.0, 0.36, 0.07), 1.0 - exp(-L.a * uGain));
      vec3 light = red * r + vec3(1.0) * w;
      float cov = clamp(max(r, w), 0.0, 1.0);
      if (uMode < 0.5) c = 1.0 - (1.0 - c) * (1.0 - clamp(light, 0.0, 1.0));
      else if (uMode < 1.5) c = c + light;
      else if (uMode < 2.5) c = max(c, light);
      else c = mix(c, min(light / max(cov, 1e-3), vec3(1.0)), cov);
      return clamp(c, 0.0, 1.0);
    }`,F={uniforms:{tDiffuse:{value:null},tLight:{value:null},uMode:{value:0},uGain:{value:1.6},uRed:{value:new i(1,.06,.04)}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse, tLight; uniform float uMode, uGain; uniform vec3 uRed;
    varying vec2 vUv;
    ${P}
    void main() {
      vec4 bg = texture2D(tDiffuse, vUv);
      gl_FragColor = vec4(dreamLight(bg.rgb, texture2D(tLight, vUv)), bg.a);
    }`},I=class extends b{constructor(e){super(),this.post=e,this.quad=new y(new _(F)),this.uniforms=this.quad.material.uniforms,this.enabled=!1}render(e,t,n){let r=this.post;this.uniforms.tDiffuse.value=n.texture,this.uniforms.tLight.value=r.dreamRT.texture,this.uniforms.uMode.value=r.dreamBlend,e.setRenderTarget(this.renderToScreen?null:t),this.quad.render(e)}},L=new i,R=`
    vec3 dreamMono(vec3 col, vec4 s, float amount) {
      return mix(col, vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), amount);
    }`,z={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVignette:{value:.32},uSpeed:{value:0},uAspect:{value:1.6},uDistort:{value:.11},uCA:{value:.006},uRect:{value:new u(0,0,1,1)},uMask:{value:0},uTilt:{value:0},uTiltFocus:{value:.11},uTiltFade:{value:.3},uTiltBlur:{value:.011},uMono:{value:0},uContrast:{value:1},uGrain:{value:0},uMonoVig:{value:0},uExposure:{value:1},uDesat:{value:0},uFlow:{value:0},uTint:{value:new i(1,1,1)}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
    #ifdef FINAL
      uniform sampler2D tBloom, tLight; uniform float uLightOn, uMode, uGain; uniform vec3 uRed;
      ${P}
    #endif
    #ifdef OPUS
      uniform sampler3D uLut;
    #endif
    uniform sampler2D tDiffuse; uniform float uTime, uVignette, uSpeed, uAspect, uDistort, uCA, uMask; uniform vec4 uRect;
    uniform float uTilt, uTiltFocus, uTiltFade, uTiltBlur;
    uniform float uMono, uContrast, uGrain, uMonoVig, uExposure, uDesat;
    uniform vec3 uTint; uniform float uFlow;
    ${R}
    float acesFit(float v) { return (v * (v + 0.0245786) - 0.000090537) / (v * (0.983729 * v + 0.4329510) + 0.238081); }
    float acesInv(float d) {
      d = clamp(d, 0.0, 0.995);
      float A = 0.983729 * d - 1.0, B = 0.4329510 * d - 0.0245786, C = 0.238081 * d + 0.000090537;
      return (-B - sqrt(max(B * B - 4.0 * A * C, 0.0))) / (2.0 * A);
    }
    varying vec2 vUv;
    vec2 lens(vec2 uv, float k) {
      vec2 q = (uv - uRect.xy) / uRect.zw;
      float asp = uAspect * uRect.z / uRect.w;
      vec2 c = q - 0.5;
      vec2 a = vec2(c.x * asp, c.y);
      float r2 = dot(a, a);
      float edge = 0.25 * asp * asp + (uMask > 0.0 ? 0.25 : 0.0);
      return uRect.xy + (0.5 + c * (1.0 + k * r2) / (1.0 + k * edge)) * uRect.zw;
    }
    vec4 src(vec2 uv) {
      vec4 c = texture2D(tDiffuse, uv);
      #ifdef FINAL
        c.rgb += texture2D(tBloom, uv).rgb;
      #endif
      return c;
    }
    float rnd(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 suv = vUv;
      #ifdef DREAM
        vec2 fc = vUv - 0.5;
        float fk = 0.0042 * smoothstep(0.16, 0.62, length(fc * vec2(1.0, 0.8)));
        suv += fk * vec2(sin(vUv.y * 9.0 + uFlow * 0.5) + 0.6 * sin(vUv.y * 21.0 - uFlow * 0.83 + vUv.x * 5.0), sin(vUv.x * 8.0 - uFlow * 0.43) + 0.6 * sin(vUv.x * 17.0 + uFlow * 0.71 + vUv.y * 6.0));
      #endif
      vec2 uv = lens(suv, uDistort);
      vec2 c = uv - 0.5;
      vec3 col = src(uv).rgb;
      #ifndef OPUS
      col.r = src(lens(suv, uDistort * (1.0 + uCA * 8.0))).r;
      col.b = src(lens(suv, uDistort * (1.0 - uCA * 8.0))).b;
      #endif
      if (uTilt > 0.5) {
        vec2 q = (vUv - uRect.xy) / uRect.zw - 0.5;
        float asp = uAspect * uRect.z / uRect.w;
        float d = uTilt < 1.5 ? abs(q.y) : length(vec2(q.x * asp, q.y)) * 0.8;
        float k = smoothstep(uTiltFocus, uTiltFocus + uTiltFade, d);
        if (k > 0.01) {
          vec2 ts = vec2(textureSize(tDiffuse, 0));
          float r = k * uTiltBlur * uRect.w * ts.y;
          vec2 px = 1.0 / ts;
          float rot = rnd(vUv * 731.0) * 6.2832;
          vec3 acc = col; float wsum = 1.0;
          for (int i = 0; i < 16; i++) {
            float fi = float(i) + 0.5;
            float th = fi * 2.39996 + rot;
            vec2 o = vec2(cos(th), sin(th)) * sqrt(fi / 16.0) * r * px;
            vec3 s = src(uv + o).rgb;
            float w = 1.0 + dot(s, vec3(0.3, 0.6, 0.1));
            acc += s * w; wsum += w;
          }
          col = mix(col, acc / wsum, min(1.0, k * 1.6));
        }
        float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
        col = max(mix(vec3(l), col, 1.18), 0.0);
      }
      if (uSpeed > 0.01) {
        vec3 acc = col;
        for (int i = 1; i <= 4; i++) acc += src(uv - c * float(i) * 0.006 * uSpeed).rgb;
        col = mix(col, acc / 5.0, smoothstep(0.15, 0.6, length(c)));
      }
      if (uMono > 0.0) {
        vec3 lw = vec3(0.2126, 0.7152, 0.0722);
        if (uDesat > 0.5) col = dreamMono(col, src(uv), uMono);
        float L = dot(col, lw);
        float e = uExposure / 0.6;
        float p = pow(clamp(acesFit(L * e), 0.0, 1.0), 1.0 / 2.2);
        p = clamp((p - 0.5) * uContrast + 0.5, 0.0, 1.0);
        p = mix(p, p * p * (3.0 - 2.0 * p), 0.7);
        p *= mix(1.0 - uMonoVig, 1.0, smoothstep(0.95, 0.2, length(c * vec2(1.0, 0.75))));
        vec2 gp = floor(gl_FragCoord.xy / 1.5);
        float gn = rnd(gp + fract(uTime * 7.13) * 91.0) + rnd(gp * 1.37 + fract(uTime * 3.71) * 57.0) - 1.0;
        p = clamp(p + gn * uGrain * (0.5 + 0.5 * (1.0 - abs(p - 0.5) * 2.0)), 0.0, 1.0);
        vec3 tint = mix(uTint, vec3(0.93, 0.965, 1.0), smoothstep(0.15, 1.0, p));
        float T = acesInv(pow(p, 2.2)) / e;
        vec3 chroma = col - vec3(L);
        col = mix(col, (vec3(T) + chroma * clamp(T / max(L, 1e-5), 0.3, 1.2)) * tint, uMono);
      }
      float v = smoothstep(0.85, 0.25, length(c * vec2(1.0, 0.8)));
      col *= mix(1.0 - uVignette, 1.0, v);
      #ifndef OPUS
      col += (rnd(uv * 800.0 + uTime) - 0.5) * 0.018;
      #endif
      gl_FragColor = vec4(col, 1.0);
      #ifdef FINAL
        gl_FragColor = sRGBTransferOETF(vec4(toneMapping(gl_FragColor.rgb), 1.0));
        #ifdef OPUS
          gl_FragColor.rgb = texture(uLut, clamp(gl_FragColor.rgb, 0.0, 1.0) * (31.0 / 32.0) + 0.5 / 32.0).rgb;
          float paper = rnd(floor(gl_FragCoord.xy / 2.0)) + rnd(floor(gl_FragCoord.xy / 3.0) + 7.0) - 1.0;
          gl_FragColor.rgb *= 1.0 + paper * 0.009;
        #endif
        if (uLightOn > 0.5) gl_FragColor.rgb = dreamLight(gl_FragColor.rgb, texture2D(tLight, uv));
      #endif
    }`},B={uniforms:{tDiffuse:{value:null},tDepth:{value:null},uNear:{value:.3},uFar:{value:11e3},uBlur0:{value:220},uBlur1:{value:1900},uRadius:{value:2.6},uVeil:{value:.22},uVeil0:{value:450},uVeil1:{value:3200},uHazeColor:{value:new i(.8,.85,.9)},uProjInv:{value:new d},uCamWorld:{value:new d},uSkyY:{value:300},uOptics:{value:0},uMono:{value:0},tHm:{value:null},tNoise:{value:null},uHm:{value:new u(0,0,1,1)},uFlow:{value:0},uMist:{value:new i(.5,.55,.6)},uWho:{value:new u(0,0,0,8)},uRadial:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
    #include <packing>
    uniform sampler2D tDiffuse, tDepth;
    uniform float uNear, uFar, uBlur0, uBlur1, uRadius, uVeil, uVeil0, uVeil1;
    uniform vec3 uHazeColor;
    uniform mat4 uProjInv, uCamWorld;
    uniform float uSkyY, uOptics, uMono, uRadial;
    varying vec2 vUv;
    ${R}
    float dist(vec2 uv) {
      float d = texture2D(tDepth, uv).x;
      if (d >= 0.999999) return uFar;
      vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
      vec3 w = (uCamWorld * vec4(v.xyz / v.w, 1.0)).xyz;
      return w.y > uSkyY ? uFar : uRadial > 0.5 ? length(v.xyz / v.w) : -perspectiveDepthToViewZ(d, uNear, uFar);
    }
    #ifdef DREAM
    uniform sampler2D tHm, tNoise; uniform vec4 uHm, uWho; uniform vec3 uMist; uniform float uFlow;
    float mn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return textureLod(tNoise, (i + f + 0.5) / 256.0, 0.0).r; }
    vec3 dreamMist(vec3 col, vec2 uv) {
      float d = texture2D(tDepth, uv).x;
      vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, min(d, 0.99999) * 2.0 - 1.0, 1.0);
      vec3 ro = uCamWorld[3].xyz, P = (uCamWorld * vec4(v.xyz / v.w, 1.0)).xyz, rd = P - ro;
      float L = length(rd); rd /= L;
      vec3 w = P - uWho.xyz; w.y *= 0.7;
      float who = d < 0.99999 ? exp(-dot(w, w) / (uWho.w * uWho.w)) : 0.0;
      col = col * (1.0 + 1.9 * who) + uMist * 0.035 * who;
      float T = min(L, 260.0), acc = 0.0, lit = 0.0;
      float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      for (int i = 0; i < 7; i++) {
        float s = (float(i) + j) / 7.0, t = T * s * s, dt = T * 2.0 * s / 7.0;
        vec3 p = ro + rd * t;
        float h = p.y - max(textureLod(tHm, (p.xz + uHm.xy) * uHm.zw, 0.0).r, 0.0);
        float n = mn(p.xz * 0.045 + vec2(uFlow * 0.11, -uFlow * 0.07)) * 0.6 + mn(p.xz * 0.13 + vec2(-uFlow * 0.19, uFlow * 0.13) + p.y * 0.12) * 0.4;
        float top = 0.7 + 6.5 * n * n;
        float k = smoothstep(0.26, 0.72, n) * exp(-max(h, 0.0) / top) * dt;
        acc += k;
        vec2 q = p.xz - uWho.xz;
        lit += k * exp(-dot(q, q) / (uWho.w * uWho.w * 5.0));
      }
      float m = 1.0 - exp(-acc * 0.05);
      return mix(col, uMist * (0.62 + 0.55 * min(lit / max(acc, 1e-3) * 1.4, 1.0)), m);
    }
    #endif
    float amt(float z) {
      if (uOptics > 0.5) return z <= uBlur0 ? 0.0 : clamp((1.0 - uBlur0 / z) / (1.0 - uBlur0 / uBlur1) * 0.85, 0.0, 1.0);
      return z >= uFar * 0.999 ? 0.0 : smoothstep(uBlur0, uBlur1, z);
    }
    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      float z = dist(vUv);
      float a = amt(z);
      vec3 col = base.rgb;
      if (a > 0.01) {
        vec2 px = 1.0 / vec2(textureSize(tDiffuse, 0));
        float r = a * uRadius * float(textureSize(tDiffuse, 0).y) / 1080.0;
        vec3 acc = col; float wsum = 1.0;
        for (int i = 0; i < 12; i++) {
          float fi = float(i) + 0.5;
          float rr = sqrt(fi / 12.0) * r;
          float th = fi * 2.39996;
          vec2 o = vec2(cos(th), sin(th)) * rr * px;
          float w = amt(dist(vUv + o));
          acc += texture2D(tDiffuse, vUv + o).rgb * w;
          wsum += w;
        }
        col = acc / wsum;
      }
      if (z < uFar * 0.999) col = mix(col, uHazeColor, uVeil * smoothstep(uVeil0, uVeil1, z));
      #ifdef DREAM
        col = dreamMist(col, vUv);
      #endif
      if (uMono > 0.0) col = dreamMono(col, base, uMono);
      gl_FragColor = vec4(col, base.a);
    }`},V=class extends A{constructor(...e){super(...e),this.blendMaterial.visible=!1}get tex(){return this.renderTargetsHorizontal[0].texture}},H=class{constructor(e,t,n){this.renderer=e,this.scene=t,this.camera=n;let r=e.getDrawingBufferSize(new p),i=new s(r.x,r.y,{type:a,samples:4,depthTexture:new o(r.x,r.y)});this.composer=new D(e,i),this.sceneRT=this.composer.renderTarget2,this.workRT=this.composer.renderTarget1,this.workRT.samples=0,this.workRT.depthBuffer=!1,this.workRT.depthTexture?.dispose(),this.workRT.depthTexture=null,this.dreamScene=new c,this.dreamU={tSceneDepth:{value:null},uRes:{value:new p(1,1)}},this.dreamBlend=1,this.composer.addPass(this._scenePass()),this.haze=new w(B);let l=this.haze.render.bind(this.haze);this.haze.render=(e,r,i,a,o)=>{let s=this.haze.uniforms;s.tDepth.value=i.depthTexture,s.uNear.value=n.near,s.uFar.value=n.far,s.uProjInv.value.copy(n.projectionMatrixInverse),s.uCamWorld.value.copy(n.matrixWorld),s.uSkyY.value=Math.max(300,n.position.y+150),this.dof?.optics&&(s.uSkyY.value=1e9),t.fog&&s.uHazeColor.value.copy(t.fog.color);let c=U(n.position.y),u=this.dof;s.uBlur0.value=(u?u.start:220)*c,s.uBlur1.value=(u?u.end:1900)*c,s.uRadius.value=u?u.radius:2.6,s.uOptics.value=+!!u?.optics,s.uVeil0.value=(u?.veil0??450)*c,s.uVeil1.value=(u?.veil1??3200)*c,s.uVeil.value=u?.veil??.22,l(e,r,i,a,o)},this.composer.addPass(this.haze),this.dof=null,this.bloom=new V(new p(r.x/2,r.y/2),.22,.5,1.05),this.composer.addPass(this.bloom),this.grade=new w(z),this.grade.material.defines.FINAL=``,Object.assign(this.grade.uniforms,{tBloom:{value:null},tLight:{value:null},uLightOn:{value:0},uMode:{value:0},uGain:F.uniforms.uGain,uRed:F.uniforms.uRed}),this.composer.addPass(this.grade),this.grade.uniforms.uAspect.value=r.x/r.y,this.enabled=!0}enableFXAA(){this.fx=new D(this.renderer),this.fx.addPass(new O(this.scene,this.camera)),this.fx.addPass(new M),this.fxaa=new w(N),this.fx.addPass(this.fxaa);let e=this.renderer.getDrawingBufferSize(new p);this.fxaa.uniforms.resolution.value.set(1/e.x,1/e.y)}setSize(e,t){let n=this.renderer.getPixelRatio(),r=this.renderer.getDrawingBufferSize(new p),i=this.composer;[i._pixelRatio,i._width,i._height]=[n,e,t],this.sceneRT.setSize(r.x,r.y),this.workRT.setSize(r.x,r.y);for(let e of i.passes)e.setSize(r.x,r.y);if(this.fx){this.fx._pixelRatio!==n&&this.fx.setPixelRatio(n),this.fx.setSize(e,t);let r=this.renderer.getDrawingBufferSize(new p);this.fxaa.uniforms.resolution.value.set(1/r.x,1/r.y)}this.grade.uniforms.uAspect.value=e/t,this._liteSize()}_scenePass(){let e=new O(this.scene,this.camera),t=e.render.bind(e);return e.render=(e,n,r,i,a)=>{let o=this.camera,s=this.scene,c=s.matrixWorldAutoUpdate;o.parent===null&&o.updateMatrixWorld(),this.mirror?.render(e,s,o,r.width,r.height)&&(s.matrixWorldAutoUpdate=!1),t(e,n,r,i,a),s.matrixWorldAutoUpdate=c,this.waterSSR?.capture(e,r,this.camera),this.dreamLit&&this._renderDreamLight(e,r)},e}_renderDreamLight(e,t){let n=t.width,r=t.height;this.dreamRT??=new s(1,1,{type:a,depthBuffer:!1}),(this.dreamRT.width!==n||this.dreamRT.height!==r)&&this.dreamRT.setSize(n,r),this.dreamU.uRes.value.set(n,r),this.dreamU.tSceneDepth.value=t.depthTexture;let i=e.autoClear,o=e.getClearColor(L),c=e.getClearAlpha();e.setRenderTarget(this.dreamRT),e.setClearColor(0,0),e.clear(!0,!1,!1),e.autoClear=!1,e.render(this.dreamScene,this.camera),e.autoClear=i,e.setClearColor(o,c)}get dreamLit(){return this.dreamScene.children.some(e=>e.visible)}setPaint(e=null,t=null){let n=this.composer.passes,r=n.indexOf(this.paint);r>=0&&n.splice(r,1),this.paint=e,e&&n.splice(n.indexOf(this.haze)+1,0,e),this.haze.enabled=!e;let i=this.grade.material;i.uniforms.uLut??={value:null},i.uniforms.uLut.value=t,t?i.defines.OPUS=``:delete i.defines.OPUS,i.needsUpdate=!0,this.maxSamples=e?.stroke?2:4,this.setSamples(this._samples??4)}setDream(e){let t=this.haze.uniforms;if(e){let{hm:n}=e,i=n.vertexX(n.cols-1)-n.vertexX(0),o=n.vertexZ(n.rows-1)-n.vertexZ(0),s=new Uint16Array(n.heights.length);for(let e=0;e<s.length;e++)s[e]=f.toHalfFloat(n.heights[e]);let c=this.dreamHm=new l(s,n.cols,n.rows,v,a);c.minFilter=c.magFilter=r,c.needsUpdate=!0,t.tHm.value=c,t.tNoise.value=e.noise;let u=(n.cols-1)/n.cols/i,d=(n.rows-1)/n.rows/o;t.uHm.value.set(-n.vertexX(0)+.5/n.cols/u,-n.vertexZ(0)+.5/n.rows/d,u,d)}else this.dreamHm?.dispose(),this.dreamHm=t.tHm.value=null;for(let t of[this.haze.material,this.grade.material])e?t.defines.DREAM=``:delete t.defines.DREAM,t.needsUpdate=!0}dreamFrame(e,t,n){let r=this.haze.uniforms;r.uFlow.value=this.grade.uniforms.uFlow.value=e%3600,r.uWho.value.set(t.x,t.y,t.z,n),this.scene.fog&&r.uMist.value.copy(this.scene.fog.color)}setEnabled(e){this.enabled=e}setSamples(e){this._samples=e,e=Math.min(e,this.maxSamples??4);let t=this.sceneRT;t.samples!==e&&(t.samples=e,t.dispose())}_liteComposer(){if(this.lite)return this.lite;let e=this.renderer.getDrawingBufferSize(new p),t=new s(e.x,e.y,{type:a,samples:this.fx?0:4,depthTexture:new o(e.x,e.y)}),n=new D(this.renderer,t);n.addPass(this._scenePass());let r=new w(z);Object.assign(r.uniforms.uDistort,{value:0}),Object.assign(r.uniforms.uCA,{value:0}),r.uniforms.uDesat.value=1,n.addPass(r),n.addPass(new M);let i=new I(this);n.addPass(i);let c=null;return this.fx&&(c=new w(N),n.addPass(c)),this.lite={c:n,g:r,fxaa:c,dream:i},this._liteSize(),this.lite}_liteSize(){let e=this.lite;if(!e)return;let t=this.renderer.getPixelRatio(),n=this.renderer.getSize(new p);e.c._pixelRatio!==t&&e.c.setPixelRatio(t),e.c.setSize(n.x,n.y);let r=this.renderer.getDrawingBufferSize(new p);e.fxaa?.uniforms.resolution.value.set(1/r.x,1/r.y),e.g.uniforms.uAspect.value=n.x/n.y}render(e,t=0){if(this.beforeView&&(this.camera.parent===null&&this.camera.updateMatrixWorld(),this.beforeView(this.camera)),!this.enabled){this.waterSSR&&(x.uSsrOn.value=0),S.uMirOn.value=0;let t=this.grade.uniforms;if(t.uMono.value>0){let n=this._liteComposer(),r=n.g.uniforms;for(let e of[`uMono`,`uContrast`,`uGrain`,`uMonoVig`])r[e].value=t[e].value;r.uTint.value.copy(t.uTint.value),r.uTime.value=e%100,r.uExposure.value=this.renderer.toneMappingExposure,n.dream.enabled=this.dreamLit,n.c.render();return}this.fx?this.fx.render():this.renderer.render(this.scene,this.camera);return}let n=this.grade.uniforms;n.uTime.value=e%100,n.uSpeed.value=this.noBlur?0:t,n.uExposure.value=this.renderer.toneMappingExposure,n.tBloom.value=this.bloom.tex,n.uLightOn.value=+!!this.dreamLit,this.dreamLit&&(this.dreamRT??=new s(1,1,{type:a,depthBuffer:!1}),n.tLight.value=this.dreamRT.texture,n.uMode.value=this.dreamBlend),this.composer.readBuffer=this.sceneRT,this.composer.writeBuffer=this.workRT,this.composer.render()}};function U(e){return 1+Math.max(0,e-300)/1800}export{U as n,H as t};