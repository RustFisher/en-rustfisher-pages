import{$ as e,A as t,At as n,Bt as r,Ct as i,D as a,Dt as o,E as s,Et as c,F as l,Ft as u,Gt as d,H as f,Ht as p,I as m,It as h,Kt as g,L as _,M as v,Mt as y,N as b,Nt as ee,O as x,Ot as te,P as ne,Q as S,R as C,Rt as re,St as w,T,Ut as E,Vt as D,Wt as O,Z as ie,_ as ae,_t as oe,at as se,b as ce,dt as k,et as le,ft as A,gt as ue,ht as de,it as et,j as tt,jt as j,k as M,kt as N,lt as P,nt as F,ot as nt,pt as I,s as rt,st as it,t as at,tt as ot,ut as L,vt as R,w as st,wt as z,xt as B,y as ct,yt as V,z as lt,zt as H}from"./vegetation-BG8jHQQL.js";var U={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},W=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},ut=new c(-1,1,1,-1,0,1),G=new class extends L{constructor(){super(),this.setAttribute(`position`,new ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new ue([0,2,0,0,2,0],2))}},dt=class{constructor(e){this._mesh=new w(G,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ut)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},en=class extends W{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof h?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=E.clone(e.uniforms),this.material=new h({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new dt(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},tn=class extends W{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},nn=class extends W{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},rn=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new O);this._width=n.width,this._height=n.height,t=new g(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:V}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new en(U),this.copyPass.material.blending=0,this.timer=new D}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}tn!==void 0&&(r instanceof tn?n=!0:r instanceof nn&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new O);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},an=class extends W{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new A}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},on={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new A(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},sn=class e extends W{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new O(256,256):new O(e.x,e.y),this.clearColor=new A(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new g(a,o,{type:V,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new g(a,o,{type:V,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new g(a,o,{type:V,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),a=Math.round(a/2),o=Math.round(o/2)}let s=on;this.highPassUniforms=E.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new h({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new O(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new d(1,1,1),new d(1,1,1),new d(1,1,1),new d(1,1,1),new d(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=E.clone(U.uniforms),this.blendMaterial=new h({uniforms:this.copyUniforms,vertexShader:U.vertexShader,fragmentShader:U.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new A,this._oldClearAlpha=1,this._basic=new i,this._fsQuad=new dt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new O(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new h({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new O(.5,.5)},direction:{value:new O(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new h({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};sn.BlurDirectionX=new O(1,0),sn.BlurDirectionY=new O(0,1);var cn={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},ln=class extends W{constructor(){super(),this.isOutputPass=!0,this.uniforms=E.clone(cn.uniforms),this.material=new y({name:cn.name,uniforms:this.uniforms,vertexShader:cn.vertexShader,fragmentShader:cn.fragmentShader}),this._fsQuad=new dt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},I.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},K=new class{ctx=null;master=null;enabled=!0;resume(){if(this.enabled){if(!this.ctx)try{let e=window.AudioContext??window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.24,this.master.connect(this.ctx.destination)}catch{this.ctx=null,this.master=null;return}this.ctx.state===`suspended`&&this.ctx.resume()}}setEnabled(e){this.enabled=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e?.24:0,this.ctx.currentTime,.04),e&&this.resume()}tone(e,t,n={}){if(this.enabled&&this.ctx&&this.master)try{let r=this.ctx.currentTime+(n.delay??0),i=this.ctx.createOscillator(),a=this.ctx.createGain();i.type=n.type??`sine`,i.frequency.setValueAtTime(e,r),n.slideTo&&i.frequency.exponentialRampToValueAtTime(Math.max(20,n.slideTo),r+t);let o=n.gain??.2,s=n.attack??.018;a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(o,r+s),a.gain.exponentialRampToValueAtTime(1e-4,r+t),i.connect(a),a.connect(this.master),i.start(r),i.stop(r+t+.05)}catch{}}jump(){this.tone(190,.2,{type:`sine`,gain:.15,slideTo:430})}pickup(e){let t=[0,2,4,7,9,12],n=523.25*2**(t[e%t.length]/12);this.tone(n,.3,{type:`sine`,gain:.2}),this.tone(n*1.5,.36,{type:`sine`,gain:.13,delay:.075}),this.tone(n*2,.5,{type:`triangle`,gain:.07,delay:.15})}talk(){this.tone(470,.07,{type:`triangle`,gain:.11,slideTo:560})}mood(e){e?(this.tone(392,.6,{type:`sine`,gain:.16,slideTo:294}),this.tone(587.33,.9,{type:`sine`,gain:.09,delay:.12,slideTo:440})):(this.tone(329.63,.6,{type:`sine`,gain:.15,slideTo:440}),this.tone(493.88,.9,{type:`sine`,gain:.09,delay:.12,slideTo:659.25}))}allShards(){[523.25,659.25,783.99,987.77,1046.5,1318.51].forEach((e,t)=>this.tone(e,.65,{type:`sine`,gain:.12,delay:t*.09}))}modeShift(){this.tone(262,.42,{type:`sine`,gain:.1,slideTo:392})}},un=new d(0,0,1);function dn(){let{dirs:e,faces:t}=ce(5),n=t.length,r=new Float32Array(n*9),i=new Float32Array(n*9),a=[new A(`#143843`),new A(`#1d4a52`),new A(`#27585c`),new A(`#0f2c36`),new A(`#2f6462`)],o=new A,c=new d,l=new A(`#0c222c`),u=new A(`#1e4b53`),f=new A(`#34706c`),p=new A(`#e0aa58`);for(let s=0;s<n;s++){let[n,d,h]=t[s],g=e[n],_=e[d],v=e[h];c.copy(g).add(_).add(v).normalize();let y=m(c.x*2.4+1.7,c.y*2.4-4.2,c.z*2.4+8.8,3),b=C(c.x*6.5+3.3,c.y*6.5-1.8,c.z*6.5+2.2);o.copy(a[(n+s)%a.length]),o.copy(l).lerp(u,lt(-.45,.3,y)),o.lerp(f,lt(.12,.5,b+y*.4)*.65);let ee=1-Math.abs(C(c.x*3.8+11,c.y*3.8-3,c.z*3.8+5));o.lerp(p,lt(.9,.985,ee)*.75);let x=[g,_,v];for(let e=0;e<3;e++){let t=x[e],n=s*9+e*3;r[n]=t.x*131,r[n+1]=t.y*131,r[n+2]=t.z*131,i[n]=o.r,i[n+1]=o.g,i[n+2]=o.b}}let h=new L;h.setAttribute(`position`,new P(r,3)),h.setAttribute(`color`,new P(i,3)),h.computeVertexNormals(),h.computeBoundingSphere();let g=new z({vertexColors:!0,roughness:.62,metalness:.24,flatShading:!0,side:2});g.onBeforeCompile=e=>{e.uniforms.uCutDir={value:s},e.uniforms.uCutCos={value:Math.cos(T)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSurfDir;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSurfDir = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSurfDir;
uniform vec3 uCutDir;
uniform float uCutCos;`).replace(`#include <clipping_planes_fragment>`,`if (dot(normalize(vSurfDir), uCutDir) > uCutCos) discard;
#include <clipping_planes_fragment>`)},g.customProgramCacheKey=()=>`hollow-crust-v1`;let _=new w(h,g);return _.name=`outer-crust`,_.frustumCulled=!1,{mesh:_,material:g}}function er(){let e=new d().crossVectors(s,new d(0,0,1)).normalize(),t=new d().crossVectors(s,e).normalize(),n=Math.cos(T),r=Math.sin(T),i=[130.96,128.6,124.8,118,108],a=[`#3a2f2a`,`#5f4a3b`,`#866650`,`#b08a68`,`#9b8069`],o=new Float32Array(181*i.length*3),c=new Float32Array(181*i.length*3),l=[],u=new A,f=new d;for(let l=0;l<i.length;l++){u.set(a[l]);for(let a=0;a<=180;a++){let d=a/180*Math.PI*2;f.copy(s).multiplyScalar(n),f.addScaledVector(e,Math.cos(d)*r),f.addScaledVector(t,Math.sin(d)*r),f.normalize();let p=l*181+a;o[p*3]=f.x*i[l],o[p*3+1]=f.y*i[l],o[p*3+2]=f.z*i[l];let m=.82+.3*C(f.x*14+l*3.1,f.y*14-l*1.7,f.z*14+l*4.3);c[p*3]=u.r*m,c[p*3+1]=u.g*m,c[p*3+2]=u.b*m}}for(let e=0;e<i.length-1;e++)for(let t=0;t<180;t++){let n=e*181+t,r=n+1,i=(e+1)*181+t,a=i+1;l.push(n,i,r,r,i,a)}let p=new L;p.setAttribute(`position`,new P(o,3)),p.setAttribute(`color`,new P(c,3)),p.setIndex(l),p.computeVertexNormals();let m=new z({vertexColors:!0,roughness:.92,metalness:.04,flatShading:!0,side:2}),h=new w(p,m);return h.name=`rim-wall`,h.frustumCulled=!1,h}function tr(){let e=new R;e.name=`exterior`;let{mesh:t}=dn();e.add(t),e.add(er());let n=131*Math.sin(T),r=s.clone().multiplyScalar(131*Math.cos(T)),a=new j().setFromUnitVectors(un,s),o=new z({color:`#d7a65a`,metalness:.78,roughness:.32,emissive:`#6e4317`,emissiveIntensity:.35}),c=new w(new p(n,1.25,10,180),o);c.position.copy(r),c.quaternion.copy(a),c.name=`rim-bronze`,e.add(c);let l=new i({color:`#ffd693`,toneMapped:!1}),u=new w(new p(n-1.1,.22,6,180),l);u.position.copy(s.clone().multiplyScalar(131*Math.cos(T)-.35)),u.quaternion.copy(a),e.add(u);let d=new R;d.name=`armillary`;let f=new z({color:`#c99751`,metalness:.82,roughness:.28,emissive:`#55320e`,emissiveIntensity:.3}),m=new p(134.2,.18,6,240),h=[[0,.3,.24],[0,1.2,-.3],[Math.PI/2,0,.16]];for(let[e,t,n]of h){let r=new w(m,f);r.rotation.set(e,t,n),d.add(r)}let g=new z({color:`#ffe1a3`,emissive:`#ffb65e`,emissiveIntensity:1.2,roughness:.35,metalness:.2}),_=new re(1.05,12,8),v=new w(_,g);v.position.set(134.2,0,0);let y=new w(_,g);y.position.set(-134.2,0,0);let b=new w(new p(134.2,.02,4,100),f);return b.rotation.set(0,.3,.24),b.add(v),b.add(y),d.add(b),e.add(d),e.visible=!1,{group:e,update:t=>{e.visible&&(d.rotation.y+=t*.06)}}}var q={label:`晨光`,en:`MORNING TIDE`,fog:new A(`#c1e4dc`),fogDensity:.0021,sunLight:new A(`#fff2d8`),sunLightIntensity:3.35,ambient:new A(`#b5d5d3`),ambientIntensity:1.08,extLight:new A(`#fff1d8`),extLightIntensity:2.55,extRim:new A(`#78d6e0`),extRimIntensity:1.2,sunA:new A(`#fff8e2`),sunB:new A(`#ffbd5f`),sunC:new A(`#ef6a36`),sunBoost:1.28,halo:new A(`#ffd08a`),haloOpacity:.38,glowSprite:new A(`#ffdca2`),glowOpacity:.52,cloud:new A(`#fff1e0`),cloudOpacity:.56,dustColor:new A(`#ffe7b3`),dustOpacity:.4,firefly:.08,bloomStrength:.36,bloomRadius:.6,bloomThreshold:.86,glowMat:.92,pointLight:0,domeTop:new A(`#215366`),domeBottom:new A(`#0a1c27`)},nr={label:`暮色`,en:`LANTERN DUSK`,fog:new A(`#2a466b`),fogDensity:.0029,sunLight:new A(`#ffb17c`),sunLightIntensity:2.05,ambient:new A(`#6583ba`),ambientIntensity:.8,extLight:new A(`#ffc39b`),extLightIntensity:2,extRim:new A(`#6c8fe0`),extRimIntensity:1.45,sunA:new A(`#ffe3c4`),sunB:new A(`#ff7f54`),sunC:new A(`#a4386e`),sunBoost:1.48,halo:new A(`#ff9563`),haloOpacity:.46,glowSprite:new A(`#ff9d6d`),glowOpacity:.58,cloud:new A(`#d39aac`),cloudOpacity:.46,dustColor:new A(`#ffd39c`),dustOpacity:.56,firefly:.95,bloomStrength:.56,bloomRadius:.72,bloomThreshold:.76,glowMat:1.34,pointLight:20,domeTop:new A(`#14314a`),domeBottom:new A(`#060f19`)},rr=[`fog`,`sunLight`,`ambient`,`extLight`,`extRim`,`sunA`,`sunB`,`sunC`,`halo`,`glowSprite`,`cloud`,`dustColor`,`domeTop`,`domeBottom`],ir=[`fogDensity`,`sunLightIntensity`,`ambientIntensity`,`extLightIntensity`,`extRimIntensity`,`sunBoost`,`haloOpacity`,`glowOpacity`,`cloudOpacity`,`dustOpacity`,`firefly`,`bloomStrength`,`bloomRadius`,`bloomThreshold`,`glowMat`,`pointLight`];function ar(){let e={...q,fog:q.fog.clone(),sunLight:q.sunLight.clone(),ambient:q.ambient.clone(),extLight:q.extLight.clone(),extRim:q.extRim.clone(),sunA:q.sunA.clone(),sunB:q.sunB.clone(),sunC:q.sunC.clone(),halo:q.halo.clone(),glowSprite:q.glowSprite.clone(),cloud:q.cloud.clone(),dustColor:q.dustColor.clone(),domeTop:q.domeTop.clone(),domeBottom:q.domeBottom.clone()};return{value:e,set:t=>{let n=Math.max(0,Math.min(1,t));e.label=n<.5?q.label:nr.label,e.en=n<.5?q.en:nr.en;for(let t of rr)e[t].copy(q[t]).lerp(nr[t],n);for(let t of ir)e[t]=q[t]+(nr[t]-q[t])*n;return e}}}var or=.42,sr=4.9,J=8.1,cr=7.1,lr=19.5,ur=72,dr=class{n=new d(0,-1,0);heading=new d(0,0,-1);pitch=.2;coords={x:0,z:0};air=0;vy=0;onGround=!0;moving=!1;sprinting=!1;bobPhase=0;bobAmp=0;landDip=0;justJumped=!1;justLanded=!1;eyePos=new d;eyeRadius=120-a;up=new d;right=new d;moveDir=new d;nOld=new d;nAhead=new d;q=new j;lookDir=new d;lookTarget=new d;tmp=new d;constructor(){this.n.copy(t(0,0)),this.heading.set(0,0,-1),this.coords={x:0,z:0},this.syncEye()}applyLook(e,t,n=.0022){this.up.copy(this.n).negate(),this.q.setFromAxisAngle(this.up,-e*n),this.heading.applyQuaternion(this.q),this.heading.addScaledVector(this.up,-this.heading.dot(this.up)),this.heading.lengthSq()<1e-8&&this.heading.set(0,0,-1),this.heading.normalize(),this.pitch=l(this.pitch-t*n,-1.25,1.38)}update(e,t){this.justJumped=!1,this.justLanded=!1;let n=Math.min(e,.05);this.up.copy(this.n).negate(),this.right.crossVectors(this.heading,this.up).normalize();let r=t.forward,i=t.right,a=Math.hypot(r,i);a>1&&(r/=a,i/=a);let o=a>.02;this.moveDir.set(0,0,0).addScaledVector(this.heading,r).addScaledVector(this.right,i),this.moveDir.lengthSq()>1e-6&&this.moveDir.normalize();let s=(t.sprint&&r>.1?J:sr)*(a>1?1:Math.min(1,a+.15));if(o){let e=.012,t=tt(this.n);this.nAhead.copy(this.n).multiplyScalar(Math.cos(e)).addScaledVector(this.moveDir,Math.sin(e)).normalize();let n=(tt(this.nAhead)-t)/(120*e);s*=n>0?1/(1+l(n,0,1.3)*.62):1+Math.min(.12,-n*.25)}if(this.onGround||(s*=.86),this.moving=o,this.sprinting=!!t.sprint&&o&&r>.1,o){let e=s*n/120;this.nOld.copy(this.n),this.n.multiplyScalar(Math.cos(e)).addScaledVector(this.moveDir,Math.sin(e)).normalize(),this.resolveCollisions(),this.q.setFromUnitVectors(this.nOld,this.n),this.heading.applyQuaternion(this.q),this.heading.addScaledVector(this.n,-this.heading.dot(this.n)),this.heading.lengthSq()<1e-8&&this.heading.copy(this.right),this.heading.normalize()}t.jump&&this.onGround&&(this.vy=cr,this.onGround=!1,this.justJumped=!0),this.onGround||(this.air+=this.vy*n,this.vy-=lr*n,this.air<=0&&(this.air=0,this.vy=0,this.onGround=!0,this.justLanded=!0,this.landDip=.15)),this.landDip*=Math.exp(-n*9.5);let c=this.moving&&this.onGround?this.sprinting?.055:.038:0;this.bobAmp+=(c-this.bobAmp)*Math.min(1,n*8),this.moving&&this.onGround&&(this.bobPhase+=n*s*1.85);let u=v(this.n);this.coords.x=u.x,this.coords.z=u.z,this.syncEye()}resolveCollisions(){for(let e=0;e<2;e++)for(let e=0;e<b.length;e++){let t=b[e],n=this.n.dot(t.dir);if(n<.45)continue;let r=t.dir.x-this.n.x*n,i=t.dir.y-this.n.y*n,a=t.dir.z-this.n.z*n,o=Math.hypot(r,i,a),s=Math.atan2(o,n)*120,c=t.r+or;if(s<c&&o>1e-6){let e=(c-s)/120;this.n.multiplyScalar(Math.cos(e)).addScaledVector(this.tmp.set(r/o,i/o,a/o),-Math.sin(e)).normalize()}}}syncEye(){let e=tt(this.n),t=Math.sin(this.bobPhase*2)*this.bobAmp-this.landDip,n=Math.cos(this.bobPhase)*this.bobAmp*.5;this.eyeRadius=120-e-this.air-a-t,this.right.crossVectors(this.heading,this.up.copy(this.n).negate()).normalize(),this.eyePos.copy(this.n).multiplyScalar(this.eyeRadius).addScaledVector(this.right,n)}applyCamera(e,t){this.up.copy(this.n).negate(),this.lookDir.copy(this.heading).multiplyScalar(Math.cos(this.pitch)).addScaledVector(this.up,Math.sin(this.pitch)).normalize(),this.lookTarget.copy(this.eyePos).add(this.lookDir),e.position.copy(this.eyePos),e.up.copy(this.up),e.lookAt(this.lookTarget);let n=this.sprinting?76.5:ur,r=1-Math.exp(-Math.min(t,.05)*7);Math.abs(e.fov-n)>.01&&(e.fov+=(n-e.fov)*r,e.updateProjectionMatrix())}teleport(e,n,r=0,i=this.pitch){this.n.copy(t(e,n)),this.up.copy(this.n).negate();let a=.05,o=t(e+Math.sin(r)*a,n+Math.cos(r)*a);this.heading.copy(o).addScaledVector(this.n,-o.dot(this.n)).normalize(),this.pitch=l(i,-1.25,1.38),this.air=0,this.vy=0,this.onGround=!0,this.bobPhase=0,this.bobAmp=0,this.landDip=0;let s=v(this.n);this.coords.x=s.x,this.coords.z=s.z,this.syncEye()}chartHeading(){let e=.25,{x:n,z:r}=this.coords,i=t(n,r),a=t(n+e,r),o=t(n,r+e),s=a.addScaledVector(i,-a.dot(i)).normalize(),c=o.addScaledVector(i,-o.dot(i)).normalize();return Math.atan2(this.heading.dot(s),this.heading.dot(c))}curvatureLift(e=20){return e*e/240}};function Y(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=e;let r=n.getContext(`2d`),i=r.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);for(let[e,n]of t)i.addColorStop(e,`rgba(255,255,255,${n})`);r.fillStyle=i,r.fillRect(0,0,e,e);let a=new k(n);return a.colorSpace=ee,a.minFilter=B,a.magFilter=B,a.needsUpdate=!0,a}function ei(){let e=document.createElement(`canvas`);e.width=256,e.height=128;let t=e.getContext(`2d`),n=_(49421);for(let e=0;e<22;e++){let r=e/21,i=34+r*188+(n()-.5)*18,a=Math.sin(r*Math.PI),o=71.68-a*16+(n()-.5)*18,s=17+n()*24+a*16,c=t.createRadialGradient(i,o,0,i,o,s);c.addColorStop(0,`rgba(255,255,255,0.3)`),c.addColorStop(.45,`rgba(255,255,255,0.16)`),c.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=c,t.beginPath(),t.arc(i,o,s,0,Math.PI*2),t.fill()}let r=new k(e);return r.colorSpace=ee,r.minFilter=B,r.magFilter=B,r.needsUpdate=!0,r}var ti=`
varying vec3 vPos;
varying vec3 vN;
varying vec3 vViewPos;
void main() {
  vPos = position;
  vN = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vViewPos = mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`,ni=`
uniform float uTime;
uniform float uMix;
uniform float uBoost;
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uC;
varying vec3 vPos;
varying vec3 vN;
varying vec3 vViewPos;

float hash3(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float noise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm3(vec3 p) {
  float f = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    f += a * noise3(p);
    p = p * 2.07 + vec3(13.1, 7.7, 3.3);
    a *= 0.5;
  }
  return f;
}
void main() {
  vec3 dir = normalize(vPos);
  float t = uTime * 0.06;
  float n1 = fbm3(dir * 2.6 + vec3(0.0, t, -t * 0.6));
  float n2 = fbm3(dir * 5.2 + vec3(t * 0.8, -t * 0.5, t * 0.3));
  float bands = 0.5 + 0.5 * sin(dir.y * 6.5 + n1 * 5.0 + uTime * 0.3);
  float m = smoothstep(0.24, 0.76, n1 * 0.62 + bands * 0.28 + n2 * 0.24);
  vec3 col = mix(uB, uA, m);
  col = mix(col, uC, smoothstep(0.52, 0.95, n2 * 0.65 + (1.0 - bands) * 0.35) * 0.72);
  float rim = pow(1.0 - clamp(dot(normalize(vN), normalize(-vViewPos)), 0.0, 1.0), 2.1);
  col += uC * rim * 0.6;
  col += vec3(1.0, 0.84, 0.62) * rim * 0.28;
  gl_FragColor = vec4(col * uBoost, 1.0);
}
`,ri=`
varying vec3 vN;
varying vec3 vViewPos;
void main() {
  vN = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vViewPos = mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`,ii=`
uniform vec3 uColor;
uniform float uOpacity;
uniform float uPower;
varying vec3 vN;
varying vec3 vViewPos;
void main() {
  float f = 1.0 - abs(dot(normalize(vN), normalize(-vViewPos)));
  float a = pow(clamp(f, 0.0, 1.0), uPower) * uOpacity;
  gl_FragColor = vec4(uColor * a, a);
}
`,ai=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,X=`
uniform vec3 uTop;
uniform vec3 uBottom;
varying vec3 vDir;
float hash3(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
void main() {
  vec3 d = normalize(vDir);
  float h = smoothstep(-0.85, 0.75, d.y);
  vec3 col = mix(uBottom, uTop, h);
  col += vec3(0.08, 0.17, 0.22) * exp(-pow((d.y - 0.05) * 2.1, 2.0)) * 0.4;
  float cell = hash3(floor(d * 460.0));
  float star = smoothstep(0.9988, 1.0, cell);
  col += vec3(0.82, 0.9, 1.0) * star * 1.05 * (0.5 + 0.5 * smoothstep(-0.8, 0.2, d.y));
  gl_FragColor = vec4(col, 1.0);
}
`;function oi(){let e=new R;e.name=`sky`;let t=new h({vertexShader:ti,fragmentShader:ni,uniforms:{uTime:{value:0},uMix:{value:0},uBoost:{value:1.34},uA:{value:new A(`#fff8e2`)},uB:{value:new A(`#ffbd5f`)},uC:{value:new A(`#ef6a36`)}},fog:!1}),i=new w(new re(10.5,48,32),t);i.name=`heart-sun`,e.add(i);let a=[],o=[[12.9,2.7,.9],[15.6,3.6,.45],[19.5,4.6,.2]];for(let[t,n,r]of o){let i=new h({vertexShader:ri,fragmentShader:ii,uniforms:{uColor:{value:new A(`#ffd08a`)},uOpacity:{value:.4*r},uPower:{value:n}},transparent:!0,blending:2,depthWrite:!1,fog:!1});a.push(i);let o=new w(new re(t,40,24),i);o.renderOrder=1,e.add(o)}let s=Y(256,[[0,.95],[.18,.7],[.42,.26],[.72,.07],[1,0]]),c=new r({map:s,color:`#ffdca2`,transparent:!0,opacity:.55,blending:2,depthWrite:!1,depthTest:!0,fog:!1}),l=new H(c);l.scale.set(74,74,1),l.renderOrder=2,e.add(l);let u=ei(),f=_(790741),p=new R,m=[];for(let e=0;e<28;e++){let e=f()*2-1,t=f()*Math.PI*2,n=Math.sqrt(Math.max(0,1-e*e)),i=new d(Math.cos(t)*n,e,Math.sin(t)*n),a=45+f()*36,o=.24+f()*.26,s=new r({map:u,color:`#fff1e0`,transparent:!0,opacity:o,depthWrite:!1,depthTest:!0,fog:!1,rotation:(f()-.5)*.5}),c=new H(s);c.position.copy(i).multiplyScalar(a);let l=26+f()*30;c.scale.set(l,l*(.48+f()*.14),1),p.add(c),m.push({mat:s,base:o})}e.add(p);let g=Y(64,[[0,1],[.3,.7],[.65,.18],[1,0]]),v=_(53335),y=1500,b=new Float32Array(y*3);for(let e=0;e<y;e++){let t=v()*2-1,n=v()*Math.PI*2,r=Math.sqrt(Math.max(0,1-t*t)),i=44+v()*72;b[e*3]=Math.cos(n)*r*i,b[e*3+1]=t*i,b[e*3+2]=Math.sin(n)*r*i}let ee=new L;ee.setAttribute(`position`,new P(b,3));let x=new n({size:.34,map:g,color:`#ffe7b3`,transparent:!0,opacity:.42,depthWrite:!1,blending:2,sizeAttenuation:!0,fog:!1}),te=new N(ee,x);te.frustumCulled=!1,te.renderOrder=3,e.add(te);let ne=_(61935),S=new Float32Array(690);for(let e=0;e<230;e++){let t=ne()*Math.PI*2,n=Math.sqrt(ne())*86,r=Math.cos(t)*n,i=Math.sin(t)*n,a=Math.hypot(r,i),o=a/120,s=a>1e-6?Math.sin(o)/a:0,c=r*s,l=-Math.cos(o),u=-i*s,f=120-tt(new d(c,l,u))-(.5+ne()*5);S[e*3]=c*f,S[e*3+1]=l*f,S[e*3+2]=u*f}let C=new L;C.setAttribute(`position`,new P(S,3));let T=new n({size:.6,map:g,color:`#ffe6a0`,transparent:!0,opacity:.08,depthWrite:!1,blending:2,sizeAttenuation:!0,fog:!1}),E=new N(C,T);E.frustumCulled=!1,E.renderOrder=4,e.add(E);let D=new h({vertexShader:ai,fragmentShader:X,uniforms:{uTop:{value:new A(`#153d47`)},uBottom:{value:new A(`#061116`)}},side:1,depthWrite:!1,fog:!1}),O=new w(new re(1800,32,24),D);O.renderOrder=-10,O.frustumCulled=!1,O.name=`backdrop-dome`,e.add(O);let ie=e=>{D.uniforms.uTop.value.copy(e.domeTop),D.uniforms.uBottom.value.copy(e.domeBottom)};return{group:e,sunMesh:i,update:(e,n,r=!1)=>{t.uniforms.uTime.value=e,t.uniforms.uBoost.value=n.sunBoost*(r?.68:1),t.uniforms.uA.value.copy(n.sunA),t.uniforms.uB.value.copy(n.sunB),t.uniforms.uC.value.copy(n.sunC),i.rotation.y=e*.025,i.rotation.x=Math.sin(e*.05)*.08;for(let e=0;e<a.length;e++)a[e].uniforms.uColor.value.copy(n.halo),a[e].uniforms.uOpacity.value=n.haloOpacity*o[e][2]*(r?.5:1);c.color.copy(n.glowSprite),c.opacity=n.glowOpacity*(r?.45:1);let s=74*(1+.025*Math.sin(e*.6))*(r?.42:1);l.scale.set(s,s,1),p.rotation.y=e*.0035;for(let e of m)e.mat.color.copy(n.cloud),e.mat.opacity=e.base*(n.cloudOpacity/.6)*(r?.4:1);x.color.copy(n.dustColor),x.opacity=n.dustOpacity,te.rotation.y=e*.005,te.rotation.x=Math.sin(e*.04)*.05,T.opacity=n.firefly*(.82+.18*Math.sin(e*2.1)),E.rotation.y=Math.sin(e*.17)*.008,E.rotation.x=Math.cos(e*.13)*.006,ie(n)},syncDome:ie}}var Z=e=>{let t=document.getElementById(e);if(!t)throw Error(`Missing element #${e}`);return t},si=class{automation;touch;introVisible=!0;locked=!1;mode=`inside`;introEl=Z(`intro`);lockHint=Z(`lockHint`);promptEl=Z(`prompt`);promptText=Z(`promptText`);dialogueEl=Z(`dialogue`);dlgName=Z(`dlgName`);dlgRole=Z(`dlgRole`);dlgText=Z(`dlgText`);dlgCount=Z(`dlgCount`);dlgNext=Z(`dlgNext`);toastEl=Z(`toast`);regionName=Z(`regionName`);regionEn=Z(`regionEn`);regionDesc=Z(`regionDesc`);footNote=Z(`footNote`);telemetry=[Z(`telL1`),Z(`telL2`),Z(`telL3`),Z(`telL4`)];telemetryValues=[Z(`telV1`),Z(`telV2`),Z(`telV3`),Z(`telV4`)];minimap=Z(`minimap`);mapHeading=Z(`mapHeading`);moodLabel=Z(`moodLabel`);qualityBtn=Z(`qualityBtn`);soundLabel=Z(`soundLabel`);segButtons=Array.from(document.querySelectorAll(`#modeSeg button`));toastTimer=0;lastRegion=``;telemetryCache=[``,``,``,``];quality=`high`;soundOn=!0;paper;constructor(e){this.automation=navigator.webdriver===!0;let t=window.matchMedia(`(pointer: coarse)`).matches;this.touch=t||navigator.maxTouchPoints>0&&!window.matchMedia(`(hover: hover)`).matches,this.touch&&document.body.classList.add(`touch`);let n=this.minimap.getContext(`2d`);if(!n)throw Error(`2D canvas unavailable`);this.paper=n,this.introEl.addEventListener(`click`,t=>{let n=t.target;n.closest(`a[href]`)||(n.closest(`#peekBtn`)?e.onPeek():e.onEnter())}),this.segButtons.forEach(t=>{t.addEventListener(`click`,()=>{e.onMode(t.dataset.mode)})}),Z(`moodBtn`).addEventListener(`click`,()=>e.onMood()),this.qualityBtn.addEventListener(`click`,()=>e.onQuality()),Z(`soundBtn`).addEventListener(`click`,()=>e.onSound()),document.querySelectorAll(`[data-lang-toggle]`).forEach(t=>{t.addEventListener(`click`,t=>{t.preventDefault(),e.onLang()})}),this.refreshLocale()}refreshLocale(){this.lastRegion=``,this.telemetryCache=[``,``,``,``];let e=document.querySelector(`#enterBtn small`);e&&(e.textContent=F(this.touch?`intro.enterHintTouch`:`intro.enterHint`));let t=document.querySelector(`.intro-foot`);t&&(t.textContent=F(this.touch?`intro.footTouch`:`intro.foot`)),this.setQuality(this.quality),this.setSound(this.soundOn)}hideIntro(){this.introVisible=!1,this.introEl.classList.add(`hidden`),document.body.classList.remove(`intro-open`),this.updateLockHint()}setMode(e){this.mode=e,document.body.classList.toggle(`mode-outside`,e===`outside`),this.segButtons.forEach(t=>t.classList.toggle(`on`,t.dataset.mode===e)),e===`outside`&&(this.hideIntro(),this.hideDialogue(),this.setPrompt(null)),this.updateLockHint()}setMood(e,t){this.moodLabel.textContent=e,document.body.classList.toggle(`is-dusk`,t)}setQuality(e){this.quality=e,this.qualityBtn.textContent=F(e===`high`?`quality.shortHigh`:`quality.shortLow`)}setSound(e){this.soundOn=e,this.soundLabel.textContent=F(e?`sound.on`:`sound.off`)}setLocked(e){this.locked=e,this.updateLockHint()}updateLockHint(){let e=this.mode===`inside`&&!this.locked&&!this.introVisible&&!this.automation&&!this.touch;this.lockHint.classList.toggle(`show`,e)}setPrompt(e){e?(this.promptText.textContent!==e&&(this.promptText.textContent=e),this.promptEl.classList.add(`show`)):this.promptEl.classList.remove(`show`)}showDialogue(e,t,n,r,i,a=!0){this.dlgName.textContent=e,this.dlgRole.textContent=t,this.dlgText.textContent=n,this.dlgCount.textContent=r,this.dlgNext.innerHTML=`<kbd>E</kbd> ${i}`,this.dialogueEl.classList.toggle(`show`,a),a&&this.setPrompt(null)}hideDialogue(){this.dialogueEl.classList.remove(`show`)}toast(e,t=2700){window.clearTimeout(this.toastTimer),this.toastEl.textContent=e,this.toastEl.classList.add(`show`),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.remove(`show`),t)}setRegion(e,t,n){let r=e+`|`+t;r!==this.lastRegion&&(this.lastRegion=r,this.regionName.textContent=e,this.regionEn.textContent=t,this.regionDesc.textContent=n)}setFoot(e){this.footNote.textContent!==e&&(this.footNote.textContent=e)}setTelemetry(e,t){for(let n=0;n<4;n++)this.telemetry[n].textContent!==e[n]&&(this.telemetry[n].textContent=e[n]),this.telemetryCache[n]!==t[n]&&(this.telemetryCache[n]=t[n],this.telemetryValues[n].textContent=t[n])}flash(){let e=Z(`fadeFlash`);e.classList.add(`on`),window.setTimeout(()=>e.classList.remove(`on`),150)}finishLoading(){Z(`loading`).classList.add(`done`)}drawMinimap(e,t,n,r){let i=this.paper,a=Math.cos(n),o=Math.sin(n),s=(e,t)=>[-e*a+t*o,-(e*o+t*a)];i.clearRect(0,0,320,320),i.save(),i.beginPath(),i.arc(160,160,157,0,Math.PI*2),i.clip();let c=i.createRadialGradient(160,160,10,160,160,160);c.addColorStop(0,`#113237`),c.addColorStop(.7,`#0a2227`),c.addColorStop(1,`#07181c`),i.fillStyle=c,i.fillRect(0,0,320,320),i.strokeStyle=`rgba(243,234,214,0.09)`,i.lineWidth=1.5;for(let e of[56.24,103.6])i.beginPath(),i.arc(160,160,e,0,Math.PI*2),i.stroke();i.beginPath(),i.moveTo(12,160),i.lineTo(308,160),i.moveTo(160,12),i.lineTo(160,308),i.strokeStyle=`rgba(243,234,214,0.055)`,i.stroke();for(let n of x){let r=n.x-e,a=n.z-t;if(Math.hypot(r,a)>74+n.r)continue;let[o,c]=s(r,a);i.beginPath(),i.arc(160+o*2,160+c*2,n.r*2,0,Math.PI*2),i.fillStyle=`rgba(232,185,106,0.11)`,i.fill(),i.strokeStyle=`rgba(232,185,106,0.34)`,i.lineWidth=1.8,i.stroke()}i.lineCap=`round`,i.lineJoin=`round`;for(let n of M){i.beginPath();let r=!1;for(let a=0;a<n.samples.length;a++){let o=n.samples[a],c=o.x-e,l=o.z-t;if(c*c+l*l>8100){r=!1;continue}let[u,d]=s(c,l);r?i.lineTo(160+u*2,160+d*2):(i.moveTo(160+u*2,160+d*2),r=!0)}i.lineWidth=Math.max(3.2,n.width*2*.72),i.strokeStyle=`rgba(243,234,214,0.2)`,i.stroke(),i.lineWidth=1.2,i.strokeStyle=`rgba(255,246,228,0.14)`,i.stroke()}let l=x[2];{let n=l.x-e,r=l.z-t,a=Math.hypot(n,r);if(a>66){let[e,t]=s(n/(a||1),r/(a||1)),o=e*136,c=t*136;i.save(),i.translate(160+o,160+c),i.rotate(Math.atan2(t,e)+Math.PI/2),i.beginPath(),i.moveTo(0,-8),i.lineTo(7,6),i.lineTo(-7,6),i.closePath(),i.fillStyle=`rgba(139,220,197,0.8)`,i.fill(),i.restore()}}for(let n of r){let r=n.x-e,a=n.z-t;if(Math.hypot(r,a)>71)continue;let[o,c]=s(r,a),l=160+o*2,u=160+c*2;n.kind===`shard`?(i.save(),i.translate(l,u),i.rotate(Math.PI/4),i.shadowColor=`rgba(255,190,90,0.95)`,i.shadowBlur=12,i.fillStyle=`#ffd27a`,i.fillRect(-4.6,-4.6,9.2,9.2),i.restore()):n.kind===`obs`?(i.beginPath(),i.arc(l,u,11,0,Math.PI*2),i.fillStyle=`rgba(139,220,197,0.2)`,i.fill(),i.strokeStyle=`rgba(139,220,197,0.95)`,i.lineWidth=2.4,i.stroke(),i.beginPath(),i.arc(l,u,3.6,0,Math.PI*2),i.fillStyle=`#c9f7ea`,i.fill()):(i.beginPath(),i.arc(l,u,4.2,0,Math.PI*2),i.fillStyle=`rgba(250,241,223,0.88)`,i.fill(),i.lineWidth=1.6,i.strokeStyle=`rgba(8,25,29,0.8)`,i.stroke())}let u=i.createRadialGradient(160,160,6,160,160,82);u.addColorStop(0,`rgba(243,234,214,0.17)`),u.addColorStop(1,`rgba(243,234,214,0)`),i.beginPath(),i.moveTo(160,160),i.arc(160,160,82,-Math.PI/2-.56,-Math.PI/2+.56),i.closePath(),i.fillStyle=u,i.fill(),i.save(),i.translate(160,160),i.shadowColor=`rgba(0,0,0,0.5)`,i.shadowBlur=8,i.beginPath(),i.moveTo(0,-14),i.lineTo(9,10),i.lineTo(0,5.5),i.lineTo(-9,10),i.closePath(),i.fillStyle=`#fbf2df`,i.fill(),i.shadowBlur=0,i.lineWidth=1.5,i.strokeStyle=`rgba(10,28,32,0.75)`,i.stroke(),i.restore();{let e=o,t=-a,n=160+e*139,r=160+t*139;i.beginPath(),i.arc(n,r,14,0,Math.PI*2),i.fillStyle=`rgba(7,22,26,0.86)`,i.fill(),i.strokeStyle=`rgba(232,185,106,0.62)`,i.lineWidth=1.6,i.stroke(),i.fillStyle=`rgba(232,185,106,0.96)`,i.font=`700 16px "PingFang SC","Microsoft YaHei",sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(`N`,n,r+1)}i.restore();let d=(Math.round(n*180/Math.PI)%360+360)%360,f=`N ${String(d).padStart(3,`0`)}°`;this.mapHeading.textContent!==f&&(this.mapHeading.textContent=f)}},ci=s.clone().multiplyScalar(420).add(new d(24,26,38));function li(){ie();let e=document.getElementById(`scene`),n=new nt({canvas:e,antialias:!0,powerPreference:`high-performance`,alpha:!1});n.outputColorSpace=ee,n.toneMapping=4,n.toneMappingExposure=1.1,n.shadowMap.enabled=!0,n.shadowMap.type=1;let r=new u,i=new oe(q.fog.getHex(),q.fogDensity);r.fog=i;let a=new o(72,window.innerWidth/window.innerHeight,.08,4200);a.position.set(0,-118.3,0);let s=f(),c=ct(6);r.add(c.mesh),r.add(ae(s));let p=rt(s);r.add(p.matte,p.glow),r.add(at());let m=oi();r.add(m.group);let h=tr();r.add(h.group);let g=st(p,s);r.add(g.group);let _=new it(q.ambient,q.ambientIntensity);r.add(_);let y=new de(q.sunLight,q.sunLightIntensity);y.castShadow=!0,y.shadow.mapSize.set(2048,2048),y.shadow.camera.left=-42,y.shadow.camera.right=42,y.shadow.camera.top=42,y.shadow.camera.bottom=-42,y.shadow.camera.near=40,y.shadow.camera.far=210,y.shadow.bias=-5e-4,y.shadow.normalBias=.055,r.add(y),r.add(y.target);let b=new de(q.extLight,q.extLightIntensity);b.position.set(190,380,210);let C=new de(q.extRim,q.extRimIntensity);C.position.set(-280,120,-220),b.visible=!1,C.visible=!1,r.add(b,b.target,C,C.target);let re=p.lightAnchors.map((e,t)=>{let n=new te(`#ffb066`,0,28,1.8);return n.position.copy(e),n.name=`light.point.${t+1}`,n.userData.id=n.name,r.add(n),n});b.name=`light.exterior.key`,C.name=`light.exterior.rim`,y.name=`light.heart-sun`;let w=new rn(n);w.renderTarget1.samples=4,w.renderTarget2.samples=4,w.addPass(new an(r,a));let T=new sn(new O(window.innerWidth,window.innerHeight),.45,.65,.8);w.addPass(T),w.addPass(new ln);let E=new se(a,e);E.enabled=!1,E.enableDamping=!0,E.dampingFactor=.065,E.enablePan=!1,E.autoRotate=!0,E.autoRotateSpeed=.42,E.minDistance=190,E.maxDistance=1500,E.minPolarAngle=.08,E.maxPolarAngle=Math.PI-.1,E.target.set(0,0,0);let D=new dr,ce=ar(),k=`inside`,A=!1,ue=!1,j=0,M=0,N=new URLSearchParams(window.location.search).get(`quality`)===`eco`?`eco`:`high`,P=!1,I=0,L=!1,R=null,z=!1,B=0;function V(e){return F(e?`mood.dusk`:`mood.morning`)}function lt(){U(`language_change`,{locale:et()})}let H=new si({onEnter:()=>ur(),onPeek:()=>function(){K.resume();let e=H.introVisible;H.introVisible&&(H.hideIntro(),A=!0),k!==`outside`&&J(`outside`),U(`hollow_start`,{entry:e?`intro_exterior`:`exterior`}),U(`hollow_view_change`,{view:`outside`})}(),onMode:e=>cr(e),onMood:()=>er(!0),onQuality:()=>(K.resume(),dn(N===`high`?`eco`:`high`),U(`hollow_quality_change`,{quality:N}),void 0),onSound:()=>(K.setEnabled(!K.enabled),H.setSound(K.enabled),void 0),onLang:()=>lt()});document.addEventListener(`click`,e=>{let t=e.target?.closest(`button`);t&&t.blur()});function U(e,t){let n=window.gtag;typeof n==`function`&&n(`event`,e,t??{})}let W=document.getElementById(`about`),ut=Array.from(document.querySelectorAll(`#aboutClose, [data-about-close]`)),G=!1,dt=null,en=!1;function tn(){!en&&W&&W.querySelector(`.adsbygoogle`)&&(en=!0,requestAnimationFrame(()=>{if(!G)en=!1;else try{let e=window;(e.adsbygoogle=e.adsbygoogle||[]).push({})}catch{}}))}function nn(t,n){if(W&&t!==G){if(G=t,W.classList.toggle(`open`,t),W.setAttribute(`aria-hidden`,String(!t)),document.body.classList.toggle(`about-open`,t),t)Y(),dt=n??document.activeElement??null,document.pointerLockElement===e&&document.exitPointerLock(),location.hash!==`#about`&&history.pushState(null,``,`#about`),W.scrollTop=0,(ut[0]??W).focus({preventScroll:!0}),U(`hollow_about_open`),tn();else{location.hash===`#about`&&history.replaceState(null,``,location.pathname+location.search);let e=dt;dt=null,e&&document.contains(e)&&e.focus({preventScroll:!0})}}}if(W){let e=()=>nn(location.hash===`#about`);window.addEventListener(`hashchange`,e),document.querySelectorAll(`a[href="#about"]`).forEach(e=>{e.addEventListener(`click`,t=>{t.preventDefault(),nn(!0,e)})}),ut.forEach(e=>{e.addEventListener(`click`,e=>{e.preventDefault(),nn(!1)})}),document.addEventListener(`keydown`,e=>{if(G){if(e.key===`Escape`)e.preventDefault(),e.stopPropagation(),nn(!1);else if(e.key===`Tab`){let t=W?Array.from(W.querySelectorAll(`a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])`)).filter(e=>e.offsetParent!==null):[];if(t.length===0)return;let n=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())}else e.code===`KeyL`&&!e.ctrlKey&&!e.metaKey&&!e.altKey?(e.preventDefault(),lt()):e.stopPropagation()}},!0),location.hash===`#about`&&e()}let on=new URLSearchParams(window.location.search).get(`autoperf`)!==`0`&&!H.automation;function cn(){let e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight),r=function(e){return Math.min(window.devicePixelRatio||1,e===`high`?1.5:1)}(N);n.setPixelRatio(r),n.setSize(e,t,!1),w.setPixelRatio(r),w.setSize(e,t),a.aspect=e/t,a.updateProjectionMatrix(),k===`outside`?un():a.clearViewOffset()}function un(){let e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight),n=e/t<.95?-Math.round(t*.07):0;a.setViewOffset(e,t,0,n,e,t),a.updateProjectionMatrix()}function dn(e,t=!1){N=e;let n=e===`high`?2048:1024;y.shadow.mapSize.x!==n&&(y.shadow.mapSize.set(n,n),y.shadow.map&&(y.shadow.map.dispose(),y.shadow.map=null)),cn(),H.setQuality(e),t||H.toast(F(e===`high`?`quality.toastHigh`:`quality.toastLow`))}function er(e){j=j>.5?0:1;let t=j>.5;return H.setMood(V(t),t),K.mood(t),U(`hollow_mood_toggle`,{mood:t?`dusk`:`morning`}),e&&H.toast(F(t?`toast.moodToDusk`:`toast.moodToDawn`)),t}let nr=new d,rr=new d,ir=new d(0,0,1),or=new d(1,0,0);function sr(){let e=D.n;nr.copy(e).multiplyScalar(120-tt(e)),y.position.set(0,0,0),y.target.position.copy(nr),y.target.updateMatrixWorld();let t=Math.abs(e.z)>.9?or:ir;rr.copy(t).addScaledVector(e,-t.dot(e)).normalize(),y.shadow.camera.up.copy(rr),y.up.copy(rr)}function J(t){k=t,Y();let n=c.material.userData.cutUniforms;n.uCutOn.value=+(t===`outside`),t===`outside`?(document.pointerLockElement===e&&document.exitPointerLock(),h.group.visible=!0,b.visible=!0,C.visible=!0,y.visible=!1,E.enabled=!0,E.autoRotate=!0,E.target.set(0,0,0),a.position.copy(ci).multiplyScalar(function(){let e=Math.max(.3,window.innerWidth/Math.max(1,window.innerHeight));return e>=1.25?1:Math.min(2.8,1.18/e)}()),a.up.set(0,1,0),a.fov=38,un(),E.maxDistance=1500,E.update(),H.setMode(`outside`)):(E.enabled=!1,h.group.visible=!1,b.visible=!1,C.visible=!1,y.visible=!0,a.clearViewOffset(),a.fov=72,a.updateProjectionMatrix(),D.applyCamera(a,.016),sr(),H.setMode(`inside`))}function cr(e,t=!0){e===k||ue||(K.resume(),K.modeShift(),t?(ue=!0,H.flash(),window.setTimeout(()=>{J(e),U(`hollow_view_change`,{view:e}),window.setTimeout(()=>{ue=!1},130)},155)):(J(e),U(`hollow_view_change`,{view:e})))}function lr(){if(!(k!==`inside`||H.touch))try{let t=e.requestPointerLock();t&&typeof t.catch==`function`&&t.catch(()=>void 0)}catch{}}function ur(){K.resume();let e=H.introVisible;H.introVisible&&(H.hideIntro(),A=!0),k!==`inside`&&J(`inside`),U(`hollow_start`,{entry:e?`intro`:`return_inside`}),lr()}function Y(){R&&(R.talkingUntil=-1),L=!1,R=null,z=!1,H.hideDialogue()}let ei=t(x[2].x,x[2].z),ti=new d;function ni(e){return t(e.x,e.z,ti),Math.acos(l(ti.dot(D.n),-1,1))*120}function ri(){if(k!==`inside`||H.introVisible)return null;let e=g.nearestNpc(D.n,4.9),t=Math.acos(l(ei.dot(D.n),-1,1))*120;return e&&e.dist<2.9?{kind:`npc`,npc:e.npc}:t<13.4?{kind:`obs`}:e?{kind:`npc`,npc:e.npc}:null}function ii(){if(k!==`inside`||H.introVisible)return;if(K.resume(),L){if(z){Y();return}if(R){let e=R;if(ni(e)>6.2||I>B||e.lineIndex>=e.lines.length-1){Y();return}let t=g.beginTalk(e,I);B=I+5.4;let n=t.line===t.total-1;H.showDialogue(e.name,e.role,t.text,F(`dialogue.lineCount`,{line:t.line+1,total:t.total}),F(n?`dialogue.last`:`dialogue.next`),!0),L=!0,K.talk()}return}let e=ri();if(!e)return;if(e.kind===`obs`){let e=er(!1),t=g.collectedCount>=g.shards.length;U(`hollow_tune_heart`,{mood:e?`dusk`:`morning`,all_shards:t});let n=F(t?`obs.leadAll`:`obs.lead`),r=F(e?`obs.tailDusk`:`obs.tailDawn`);z=!0,L=!0,B=I+5.2,H.showDialogue(F(`obs.name`),F(`obs.role`),n+r,``,F(`dialogue.close`),!0);return}let t=e.npc,n=g.beginTalk(t,I);R=t,z=!1,L=!0,B=I+5.4,U(`hollow_npc_talk`,{npc_id:`npc.${t.id}`});let r=n.line===n.total-1;H.showDialogue(t.name,t.role,n.text,F(`dialogue.lineCount`,{line:n.line+1,total:n.total}),F(r?`dialogue.last`:`dialogue.next`),!0),K.talk()}function ai(e){K.pickup(e.id);let t=g.collectedCount,n=g.shards.length;U(`hollow_shard_collect`,{shard_id:e.key,count:t}),t>=n?(H.toast(F(`toast.collectLast`,{name:e.name}),3200),window.setTimeout(()=>{g.collectedCount>=n&&(K.allShards(),H.toast(F(`toast.collectAllDone`),3600))},2500)):H.toast(F(`toast.collectOne`,{name:e.name,n:t,total:n}))}let X=new Set,Z=!1,li={forward:0,right:0,sprint:!1,jump:!1};window.addEventListener(`keydown`,function(e){if(G)return;let t=e.code;(t===`Space`||t===`ArrowUp`||t===`ArrowDown`||t===`ArrowLeft`||t===`ArrowRight`)&&e.preventDefault(),e.repeat||(X.add(t),t===`KeyV`?cr(k===`inside`?`outside`:`inside`):t===`KeyT`?er(!0):t===`KeyE`?ii():t===`KeyI`?nn(!0):t===`KeyL`?lt():t===`KeyR`?k===`inside`&&!H.introVisible&&(Y(),D.teleport(0,0,0,.2),H.toast(F(`toast.respawn`))):t===`Space`&&k===`inside`&&(Z=!0))}),window.addEventListener(`keyup`,function(e){X.delete(e.code)}),window.addEventListener(`blur`,()=>X.clear());let Q=null,$=null;document.addEventListener(`mousemove`,t=>{k===`inside`&&document.pointerLockElement===e&&D.applyLook(t.movementX||0,t.movementY||0,.0022)}),document.addEventListener(`pointerlockchange`,()=>{H.setLocked(document.pointerLockElement===e&&k===`inside`)}),document.addEventListener(`pointerlockerror`,()=>H.setLocked(!1)),e.addEventListener(`pointerdown`,t=>{if(!(k!==`inside`||H.introVisible)&&document.pointerLockElement!==e){if(t.pointerType===`mouse`&&t.button===0){Q={id:t.pointerId,x:t.clientX,y:t.clientY,moved:!1};try{e.setPointerCapture(t.pointerId)}catch{}}else if(t.pointerType===`touch`&&t.clientX>window.innerWidth*.4){$={id:t.pointerId,x:t.clientX,y:t.clientY};try{e.setPointerCapture(t.pointerId)}catch{}}}}),e.addEventListener(`pointermove`,e=>{if(Q&&e.pointerId===Q.id){let t=e.clientX-Q.x,n=e.clientY-Q.y;Q.x=e.clientX,Q.y=e.clientY,Math.abs(t)+Math.abs(n)>.5&&(!Q.moved&&Math.hypot(t,n)>2&&(Q.moved=!0),D.applyLook(t,n,.003))}else if($&&e.pointerId===$.id){let t=e.clientX-$.x,n=e.clientY-$.y;$.x=e.clientX,$.y=e.clientY,D.applyLook(t,n,.0036)}});let ui=e=>{if(Q&&e.pointerId===Q.id){let e=!Q.moved;Q=null,e&&lr()}$&&e.pointerId===$.id&&($=null)};e.addEventListener(`pointerup`,ui),e.addEventListener(`pointercancel`,ui);let di=document.getElementById(`joy`),ea=document.getElementById(`joyKnob`),ta={x:0,y:0},na=null;function ra(e){let t=di.getBoundingClientRect(),n=t.left+t.width/2,r=t.top+t.height/2,i=t.width/2-16,a=(e.clientX-n)/i,o=(e.clientY-r)/i,s=Math.hypot(a,o);s>1&&(a/=s,o/=s),ta.x=a,ta.y=o,ea.style.transform=`translate(${a*i}px, ${o*i}px)`}di.addEventListener(`pointerdown`,e=>{K.resume(),na=e.pointerId;try{di.setPointerCapture(e.pointerId)}catch{}ra(e),e.preventDefault()}),di.addEventListener(`pointermove`,e=>{e.pointerId===na&&(ra(e),e.preventDefault())});let ia=e=>{e.pointerId===na&&(na=null,ta.x=0,ta.y=0,ea.style.transform=`translate(0px, 0px)`)};di.addEventListener(`pointerup`,ia),di.addEventListener(`pointercancel`,ia),document.getElementById(`touchJump`)?.addEventListener(`pointerdown`,e=>{e.preventDefault(),k===`inside`&&!H.introVisible&&(Z=!0,K.resume())}),document.getElementById(`touchInteract`)?.addEventListener(`pointerdown`,e=>{e.preventDefault(),ii()}),H.setMood(V(!1),!1),H.setSound(!0),dn(N,!0),J(`inside`),D.applyCamera(a,.016),window.addEventListener(`resize`,()=>{cn()});let aa=performance.now(),oa=0,sa=0,ca=0,la=0,ua=!1,da=null,eo=[],to=ce.value;le(()=>{H.refreshLocale(),g.refreshLocale(),Y();let e=j>.5;H.setMood(V(e),e),da=null,oa=0,sa=0});function no(e){requestAnimationFrame(no);let t=(e-aa)/1e3;if(aa=e,G)return;let o=Math.min(.05,Math.max(.001,t));I+=o,M+=(j-M)*Math.min(1,o*1.5),Math.abs(j-M)<.0015&&(M=j),ce.set(M);let s=to;if(k===`inside`){let e=!H.introVisible&&!ue,t=e?-ta.y:0,n=e?ta.x:0;if(li.forward=(e?(X.has(`KeyW`)||X.has(`ArrowUp`)?1:0)-(X.has(`KeyS`)||X.has(`ArrowDown`)?1:0):0)+t,li.right=(e?(X.has(`KeyD`)||X.has(`ArrowRight`)?1:0)-(X.has(`KeyA`)||X.has(`ArrowLeft`)?1:0):0)+n,li.sprint=e&&(X.has(`ShiftLeft`)||X.has(`ShiftRight`)),li.jump=Z&&e,Z=!1,D.update(o,li),D.justJumped&&K.jump(),D.applyCamera(a,o),sr(),A){let e=g.tryCollect(D.eyePos,I);e&&ai(e)}}else E.update(o);g.update(o,I,D.eyePos,D.n,D.coords,M),L&&(I>B||R&&ni(R)>6.4)&&Y(),m.update(I,s,k===`outside`),h.update(o),_.color.copy(s.ambient),k===`inside`?(_.intensity=s.ambientIntensity,y.color.copy(s.sunLight),y.intensity=s.sunLightIntensity,i.color.copy(s.fog),i.density=s.fogDensity):(_.intensity=s.ambientIntensity*.92+.05,b.color.copy(s.extLight),b.intensity=s.extLightIntensity,C.color.copy(s.extRim),C.intensity=s.extRimIntensity,i.color.copy(s.fog).multiplyScalar(.72),i.density=52e-5+M*1e-4),p.glowMat.color.setScalar(s.glowMat);for(let e of re)e.intensity=s.pointLight;if(T.strength=s.bloomStrength*(k===`outside`?.72:1),T.radius=s.bloomRadius,T.threshold=s.bloomThreshold+(k===`outside`?.05:0),N===`high`?w.render():n.render(r,a),ua||(ua=!0,H.finishLoading()),e-oa>80){if(oa=e,k===`inside`){let e=function(e){return{name:F(`region.${e.key}.name`),eyebrow:S()===`en`?F(`hud.eyebrow.${e.kind}`):e.en,desc:F(`region.${e.key}.desc`)}}(ne(D.coords.x,D.coords.z));H.setRegion(e.name,e.eyebrow,e.desc),H.setFoot(F(`hud.footInside`));let t=(Math.round(D.chartHeading()*180/Math.PI)%360+360)%360,n=Math.round(D.pitch*180/Math.PI);H.setTelemetry([F(`hud.curvature`),F(`hud.distance`),F(`hud.aim`),F(`hud.shards`)],[`+${D.curvatureLift(20).toFixed(1)} m / 20 m`,`${D.eyeRadius.toFixed(1)} m`,`${String(t).padStart(3,`0`)}° · ${n>=0?`+`:``}${n}°`,`${g.collectedCount} / ${g.shards.length}`])}else H.setRegion(F(`region.outside.name`),F(`region.outside.eyebrow`),F(`region.outside.desc`)),H.setFoot(F(`hud.footOutside`)),H.setTelemetry([F(`hud.telemetry.radius`),F(`hud.telemetry.thickness`),F(`hud.telemetry.residents`),F(`hud.telemetry.found`)],[`120 m`,`11 m`,F(`hud.residents`,{n:g.npcs.length}),`${g.collectedCount} / ${g.shards.length}`]);if(k===`inside`){if(L||H.introVisible)da!==null&&(H.setPrompt(null),da=null);else{let e=ri(),t=e?e.kind===`obs`?F(`prompt.obs`):F(`prompt.talk`,{name:e.npc.name,role:e.npc.role}):null;t!==da&&(da=t,H.setPrompt(t))}}else da!==null&&(da=null,H.setPrompt(null))}if(e-sa>85&&(sa=e,k===`inside`)){eo.length=0;for(let e of g.shards)!e.collected&&e.collecting===0&&eo.push({x:e.x,z:e.z,kind:`shard`});for(let e of g.npcs)eo.push({x:e.x,z:e.z,kind:`npc`});eo.push({x:x[2].x,z:x[2].z,kind:`obs`}),H.drawMinimap(D.coords.x,D.coords.z,D.chartHeading(),eo)}if(on&&A&&N===`high`&&!P&&I>2.5&&(ca+=o,la++,ca>2.4)){let e=la/ca;ca=0,la=0,e<36&&(P=!0,dn(`eco`,!0),H.toast(F(`toast.autoEco`)))}}requestAnimationFrame(no),window.__hollow={setMode:e=>J(e),setMood:e=>{j=+(e>.5);let t=j>.5;H.setMood(V(t),t)},setLocale:e=>ot(e),toggleLocale:()=>et(),getLocale:()=>S(),t:(e,t)=>F(e,t),setQuality:e=>dn(e,!0),teleport:(e,t,n=0,r=.2)=>D.teleport(e,t,n,r),skipIntro:()=>{H.hideIntro(),A=!0},enter:()=>ur(),interact:()=>ii(),toggleMood:()=>er(!1),setTouch:e=>{document.body.classList.toggle(`touch`,e)},getOverrides:()=>s,getState:()=>({mode:k,quality:N,mood:M,moodTarget:j,time:I,coords:{...D.coords},pitch:D.pitch,eyeRadius:D.eyeRadius,collected:g.collectedCount,region:function(e,t){return F(`region.${ne(e,t).key}.name`)}(D.coords.x,D.coords.z),locale:S(),locked:document.pointerLockElement===e,introVisible:H.introVisible,dialogueOpen:L,dialogueNpc:R?.name??null,autoDegraded:P}),probe:(e,n)=>{let r=t(e,n);return{h:tt(r),inv:v(r)}},player:D,entities:g,scene:r,camera:a,renderer:n,controls:E,composer:w,bloomPass:T}}{e(),ie();let t=document.getElementById(`loading`),n=!1,r=()=>{if(!n){n=!0;try{li()}catch(e){if(console.error(e),t){t.classList.add(`error`);let e=document.getElementById(`loadingText`);e&&(e.textContent=F(`loading.error`))}}}},i=()=>{requestAnimationFrame(()=>window.setTimeout(r,30))};document.readyState===`complete`?i():window.addEventListener(`load`,i,{once:!0})}