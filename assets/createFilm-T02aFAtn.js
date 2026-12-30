const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/collection-lURNyr3o.js","assets/three-core-BK8WO7nj.js","assets/drawing-BR7l21ix.js","assets/conformal-BB3wqnhY.js","assets/pointToGalaxy-B0tn9U74.js","assets/categories-BKfgRwim.js","assets/knowledgeGraph-CQ59xB-J.js","assets/related-D1h6sME0.js","assets/types-DVoUoMNU.js","assets/primeFilter-C723iGNZ.js","assets/fourierSeries-CQOUskpO.js","assets/primeCounting--Qp0FuRF.js","assets/formulaParser-BodJFqc6.js","assets/App-BfjBXmDx.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/worlds-CUfSq0b0.js","assets/react-ui-B-TpFxQF.js","assets/index-Dm3f0pLt.js","assets/index-BXU3JS3l.css","assets/synthUtils-C3oh7BED.js","assets/questions-DluurwyL.js","assets/modelPacks-RfToHzPg.js","assets/createLucideIcon-kPCkLGyA.js","assets/formulaRoles-B_JYgYfp.js","assets/three-renderer-DDKGYH5D.js","assets/primeHarmony-wuIrnzEx.js"])))=>i.map(i=>d[i]);
import{S as e,a as t,b as n,c as r,d as i,h as a,l as o,m as s,n as c,p as l,r as u,s as d,t as f,u as p,v as m,x as h,y as g}from"./pointToGalaxy-B0tn9U74.js";import{Bn as _,F as v,Fn as y,Ft as b,H as x,J as S,K as C,Mn as w,Nt as T,Pn as E,Q as D,Qn as ee,Y as te,Z as O,a as k,c as ne,cr as A,d as re,dt as j,et as ie,ht as M,it as ae,j as oe,jt as se,kt as ce,lr as N,mt as P,nt as le,o as F,p as I,pr as ue,pt as de,q as et,r as tt,sr as nt,tt as rt,u as it,zn as at}from"./three-core-BK8WO7nj.js";import{n as L,r as ot}from"./three-renderer-DDKGYH5D.js";import{t as st}from"./index-Dm3f0pLt.js";var ct=`
  attribute vec2 grid;
  varying vec2 vGrid;
  varying vec3 vNormalView;
  varying vec3 vToEye;
  varying vec3 vTint;
  varying float vAlpha;
  uniform vec3 uColor;

  void main() {
    vGrid = grid;
    vTint = uColor;
    vAlpha = 1.0;
    #if defined(USE_COLOR_ALPHA)
      vTint *= color.rgb;
      vAlpha = color.a;
    #elif defined(USE_COLOR)
      vTint *= color;
    #endif
    #ifdef USE_INSTANCING_COLOR
      vTint *= instanceColor;
    #endif
    vec4 local = vec4(position, 1.0);
    vec3 bent = normal;
    #ifdef USE_INSTANCING
      local = instanceMatrix * local;
      bent = mat3(instanceMatrix) * bent;
    #endif
    vec4 view = modelViewMatrix * local;
    vNormalView = normalMatrix * bent;
    vToEye = -view.xyz;
    gl_Position = projectionMatrix * view;
  }
`,lt=`
  varying vec2 vGrid;
  varying vec3 vNormalView;
  varying vec3 vToEye;
  varying vec3 vTint;
  varying float vAlpha;
  uniform float uShow;
  uniform float uLight;
  uniform float uFill;
  uniform float uWidth;
  uniform float uGlass;

  // Weiche Linien an den ganzen Zahlen, überall gleich viele Pixel breit.
  // Wo sie enger als ihre Breite liegen, bleibt ihre mittlere Helligkeit.
  float lines(float at) {
    float step = max(fwidth(at), 1e-6);
    float wide = min(uWidth * step, 0.5);
    float off = abs(fract(at - 0.5) - 0.5);
    float line = 1.0 - smoothstep(wide * 0.5 - step * 0.5, wide * 0.5 + step * 0.75, off);
    return mix(line, wide, smoothstep(0.25, 0.7, step));
  }

  void main() {
    vec3 n = normalize(vNormalView);
    if (!gl_FrontFacing) n = -n;
    vec3 eye = normalize(vToEye);

    // Hauptlicht links oben, Aufhellung rechts, Grundlicht: nichts versinkt im Schwarz
    float key = max(0.0, dot(n, normalize(vec3(-0.5, 0.65, 0.65))));
    float soft = max(0.0, dot(n, normalize(vec3(0.75, -0.25, 0.5))));
    float edge = pow(1.0 - abs(dot(n, eye)), 3.0);
    vec3 light = vec3(0.42) + key * vec3(0.82, 0.76, 0.66) + soft * vec3(0.2, 0.26, 0.36);

    float mesh = max(lines(vGrid.x), lines(vGrid.y));
    vec3 col = vTint * light * mix(uFill, 1.0, mesh);
    col += vec3(0.32, 0.5, 0.72) * edge * mix(0.12, 0.4, mesh);
    gl_FragColor = vec4(col * uLight, vAlpha * uShow * mix(1.0, max(mesh, 0.07 + 0.4 * edge), uGlass));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,R=class extends y{constructor(e){super({vertexShader:ct,fragmentShader:lt,uniforms:{uColor:{value:new I(e.color??`#ffffff`)},uShow:{value:1},uLight:{value:1},uFill:{value:e.fill},uWidth:{value:e.width},uGlass:{value:+!!e.glass}},vertexColors:e.vertexColors??!1,side:e.side??2,transparent:!0})}set show(e){this.uniforms.uShow.value=e}set light(e){this.uniforms.uLight.value=e}set fill(e){this.uniforms.uFill.value=e}};function ut(){let e=new P(new se(2,2),new y({vertexShader:`varying vec2 vAt; void main() { vAt = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }`,fragmentShader:`
      varying vec2 vAt;
      uniform float uAspect;
      uniform vec2 uCenter;
      uniform vec3 uTone;
      void main() {
        vec2 at = (vAt - uCenter) * vec2(max(uAspect, 0.7), 1.0);
        float glow = exp(-dot(at, at) * 1.1);
        vec3 col = mix(vec3(0.0018, 0.0026, 0.005), uTone, glow);
        // Feines Rauschen gegen sichtbare Stufen
        col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.0012;
        gl_FragColor = vec4(max(col, 0.0), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,uniforms:{uAspect:{value:1},uCenter:{value:new nt(0,.18)},uTone:{value:new I}},depthTest:!1,depthWrite:!1}));return e.frustumCulled=!1,e.renderOrder=-100,e}var dt=12,en=1.1,tn=class{constructor(e,t){this.film=e,this.parts=t,this.scene=new E,this.camera=new ce(30,1,.1,80),this.world=new x,this.backdrop=ut(),this.view={w:1,h:1},this.time=0,this.playing=!1,this.rate=1,this.reduced=!1,this.pauseAt=1/0,this.path=new it([[0,0,.65],[.12,.04,.28],[0,0,0],[-.14,.06,.28],[0,0,0],[.14,-.05,.24],[0,0,0],[-.1,.08,.18],[0,0,0]].map(e=>new A(...e))),this.offset=new A,this.target=new A,this.hand=null,this.yaw=0,this.pitch=0,this.scene.background=new I(329484),this.tones=e.moods.map(e=>({from:e.from,color:new I(e.color)})),this.scene.add(this.backdrop,this.world),t.forEach(e=>this.world.add(e.group)),this.camera.position.z=dt}setTrial(e){for(let t of this.parts)t.trial=e}setGap(e){for(let t of this.parts)t.gap=e}resetView(){this.yaw=this.pitch=0}projectedLabels(){let e=this.parts.find(e=>e.labels?.length);return e?(this.camera.updateMatrixWorld(),e.group.updateWorldMatrix(!0,!1),e.labels.map(({point:t,text:n,color:r})=>{let i=t.clone().applyMatrix4(e.group.matrixWorld).project(this.camera);return{x:(1+i.x)*50,y:(1-i.y)*50,text:n,color:`#`+r.toString(16).padStart(6,`0`)}})):[]}get manualValue(){return this.hand?.growth}get isPlaying(){return this.playing}resize(e,t){this.view.pixels=Math.min(e,t),this.camera.aspect=e/t,this.backdrop.material.uniforms.uAspect.value=this.camera.aspect,this.view.h=24*Math.tan(j.degToRad(this.camera.fov/2)),this.view.w=this.view.h*this.camera.aspect,this.camera.updateProjectionMatrix();let n=t<=480&&e>t;this.world.position.set(n?this.view.w*.2:0,this.view.h*(n?.12:.09),0),this.backdrop.material.uniforms.uCenter.value.set(n?.4:0,.18),n&&(this.view.w*=.6)}play(e){e&&this.time>=this.film.duration&&(this.time=0),this.playing=e}seek(e){this.time=j.clamp(e,0,this.film.duration)}hold(e){this.hand=e}turn(e,t){this.yaw=j.clamp(this.yaw+e,-1.1,en),this.pitch=j.clamp(this.pitch+t,-1.1,en)}update(e){this.playing&&(this.time=Math.min(this.film.duration,this.pauseAt,this.time+e*this.rate),this.time>=this.pauseAt&&(this.playing=!1),this.yaw=j.damp(this.yaw,0,2.5,e),this.pitch=j.damp(this.pitch,0,2.5,e),this.time>=this.film.duration&&(this.playing=!1)),this.playing&&this.hand&&this.time>=this.hand.until&&(this.hand=null);let t=this.time,n=2*p(t,0,8)+2*p(t,35,48)+2*p(t,59,68)+2*p(t,95,118);this.path.getPoint(n/8,this.offset),(this.reduced||[`bewegung`,`planeten`,`quanten`].includes(this.film.id))&&this.offset.set(0,0,0),this.camera.position.copy(this.offset),this.camera.position.z+=dt,this.camera.lookAt(this.target),this.world.rotation.set(this.pitch,this.yaw,0);let r=this.backdrop.material.uniforms.uTone.value;r.copy(this.tones[0].color);for(let e of this.tones)r.lerp(e.color,p(this.time,e.from,e.from+3));return this.view.reduced=this.reduced,this.parts.forEach(e=>e.update(this.time,this.view,this.hand?.growth)),this.onTime?.(this.time,this.playing),this.playing}get glow(){return r(.34,.24,p(this.time,19,24))}dispose(){this.parts.forEach(e=>e.dispose()),this.backdrop.geometry.dispose(),this.backdrop.material.dispose(),this.scene.clear()}},nn=new tt,rn=new A,an=class extends et{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new v([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new v([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new S(t,6,1);return this.setAttribute(`instanceStart`,new O(n,3,0)),this.setAttribute(`instanceEnd`,new O(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new S(t,6,1);return this.setAttribute(`instanceColorStart`,new O(n,3,0)),this.setAttribute(`instanceColorEnd`,new O(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new ue(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tt);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),nn.setFromBufferAttribute(t),this.boundingBox.union(nn))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new at),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)rn.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(rn)),rn.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(rn));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}};ot.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new nt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},L.line={uniforms:ee.merge([ot.common,ot.fog,ot.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var on=class extends y{constructor(e){super({type:`LineMaterial`,uniforms:ee.clone(L.line.uniforms),vertexShader:L.line.vertexShader,fragmentShader:L.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},sn=new N,cn=new A,ln=new A,z=new N,B=new N,V=new N,un=new A,dn=new de,H=new rt,er=new A,tr=new tt,nr=new at,U=new N,W,G;function rr(e,t,n){return U.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),U.multiplyScalar(1/U.w),U.x=G/n.width,U.y=G/n.height,U.applyMatrix4(e.projectionMatrixInverse),U.multiplyScalar(1/U.w),Math.abs(Math.max(U.x,U.y))}function ir(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){H.start.fromBufferAttribute(i,r),H.end.fromBufferAttribute(a,r),H.applyMatrix4(n);let o=new A,s=new A;W.distanceSqToSegment(H.start,H.end,s,o),s.distanceTo(o)<G*.5&&t.push({point:s,pointOnLine:o,distance:W.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function ar(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;W.at(1,V),V.w=1,V.applyMatrix4(t.matrixWorldInverse),V.applyMatrix4(r),V.multiplyScalar(1/V.w),V.x*=i.x/2,V.y*=i.y/2,V.z=0,un.copy(V),dn.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(z.fromBufferAttribute(s,t),B.fromBufferAttribute(c,t),z.w=1,B.w=1,z.applyMatrix4(dn),B.applyMatrix4(dn),z.z>u&&B.z>u)continue;if(z.z>u){let e=z.z-B.z,t=(z.z-u)/e;z.lerp(B,t)}else if(B.z>u){let e=B.z-z.z,t=(B.z-u)/e;B.lerp(z,t)}z.applyMatrix4(r),B.applyMatrix4(r),z.multiplyScalar(1/z.w),B.multiplyScalar(1/B.w),z.x*=i.x/2,z.y*=i.y/2,B.x*=i.x/2,B.y*=i.y/2,H.start.copy(z),H.start.z=0,H.end.copy(B),H.end.z=0;let o=H.closestPointToPointParameter(un,!0);H.at(o,er);let l=j.lerp(z.z,B.z,o),d=l>=-1&&l<=1,f=un.distanceTo(er)<G*.5;if(d&&f){H.start.fromBufferAttribute(s,t),H.end.fromBufferAttribute(c,t),H.start.applyMatrix4(a),H.end.applyMatrix4(a);let r=new A,i=new A;W.distanceSqToSegment(H.start,H.end,i,r),n.push({point:i,pointOnLine:r,distance:W.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}var or=class extends P{constructor(e=new an,t=new on({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)cn.fromBufferAttribute(t,e),ln.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+cn.distanceTo(ln);let i=new S(r,2,1);return e.setAttribute(`instanceDistanceStart`,new O(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new O(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;W=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material,c,l;G=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),nr.copy(o.boundingSphere).applyMatrix4(a),c=n?G*.5:rr(r,Math.max(r.near,nr.distanceToPoint(W.origin)),s.resolution),nr.radius+=c,W.intersectsSphere(nr)!==!1&&(o.boundingBox===null&&o.computeBoundingBox(),tr.copy(o.boundingBox).applyMatrix4(a),l=n?G*.5:rr(r,Math.max(r.near,tr.distanceToPoint(W.origin)),s.resolution),tr.expandByScalar(l),W.intersectsBox(tr)!==!1&&(n?ir(this,t):ar(this,r,t)))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(sn),this.material.uniforms.resolution.value.set(sn.z,sn.w))}},sr=class extends an{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setColors(n),this}setFromPoints(e){let t=e.length-1,n=new Float32Array(6*t);for(let r=0;r<t;r++)n[6*r]=e[r].x,n[6*r+1]=e[r].y,n[6*r+2]=e[r].z||0,n[6*r+3]=e[r+1].x,n[6*r+4]=e[r+1].y,n[6*r+5]=e[r+1].z||0;return super.setPositions(n),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},cr=class extends or{constructor(e=new sr,t=new on({color:Math.random()*0xffffff})){super(e,t),this.isLine2=!0,this.type=`Line2`}},K=class{constructor(e,t,n){this.segments=e.length/3-1,this.material=new on({color:t,linewidth:n,transparent:!0,depthWrite:!1}),this.mesh=new cr(new sr().setPositions(e),this.material),this.mesh.frustumCulled=!1}show(e,t){let n=Math.ceil(this.segments*e);this.mesh.visible=n>0&&t>.004,this.mesh.geometry.instanceCount=n,this.material.opacity=t}move(e){let t=this.mesh.geometry.attributes.instanceStart,n=t.data.array;for(let t=0;t<this.segments;t++)n.set(e(t,this.segments),t*6),n.set(e(t+1,this.segments),t*6+3);t.data.needsUpdate=!0}},lr=new I(`#ff9a1a`).multiplyScalar(1.9),ur=new I(`#38e5d4`).multiplyScalar(1.8),dr=class e{static{this.SPAN=2.6*Math.PI*2}constructor(){this.line=new K(Array(783).fill(0),lr,5),this.mesh=this.line.mesh,this.mesh.renderOrder=5,this.mesh.material.depthTest=!1}bend(t,n,r,i,o){this.mesh.material.color.lerpColors(lr,ur,a(t,n)),this.line.move((n,a)=>{let s=e.SPAN*(n/a),c=i*Math.exp(-t*s);return[c*Math.cos(r-s),c*Math.sin(r-s),o]})}show(e,t){this.line.show(e,t)}};function q(e){e.traverse(e=>{let t=e;t.geometry?.dispose(),e.isInstancedMesh&&e.dispose(),(t.material?[t.material].flat():[]).forEach(e=>{e.map?.dispose(),e.dispose()})})}var ei=420;function ti(){let e=new x,t=new Float32Array(ei*3),n=new Float32Array(ei*2),r=7,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<ei;e++){let r=i()*Math.PI*2;t.set([Math.cos(r),Math.sin(r),i()],e*3),n.set([.5+i()**4*2.4,i()],e*2)}let a=new F;a.setAttribute(`position`,new k(t,3)),a.setAttribute(`look`,new k(n,2));let s={zoom:{value:0},scale:{value:1},light:{value:1}},c=new T(a,new y({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec2 look;
      uniform float zoom;
      uniform float scale;
      varying float vAlpha;
      varying float vTint;
      void main() {
        float f = fract(position.z - zoom * 0.16);
        float r = 0.5 * exp(f * 3.4);
        vAlpha = smoothstep(0.0, 0.3, f) * smoothstep(1.0, 0.85, f) * (0.2 + 0.5 * look.y);
        vTint = look.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy * r, -5.0, 1.0);
        gl_PointSize = look.x * 2.2 * scale;
      }`,fragmentShader:`
      uniform float light;
      varying float vAlpha;
      varying float vTint;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        vec3 tint = mix(vec3(0.55, 0.7, 1.0), vec3(1.0, 0.8, 0.5), step(0.55, vTint));
        gl_FragColor = vec4(tint, vAlpha * light * smoothstep(0.5, 0.1, d));
      }`}));c.frustumCulled=!1,c.renderOrder=-10;let l=new P(new _(1,24,16),new M({color:new I(3,2.7,2.1)})),u=new K(Array.from({length:81},(e,t)=>[t/80,0,0]).flat(),`#ffd279`,3),d=new K(Array.from({length:97},(e,t)=>[Math.cos(t*Math.PI/48),Math.sin(t*Math.PI/48),0]).flat(),`#ffc565`,1.5);return e.add(c,l,u.mesh,d.mesh),{group:e,update(e,t){let n=p(e,3.3,7),r=Math.min(t.w*.8,t.h*.54)*.45,i=t.reduced?0:.18,a=-r*.5*(Math.cos(i)-Math.sin(i)),c=-r*.5*(Math.cos(i)+Math.sin(i));u.mesh.position.set(a*n,c*n,0),u.mesh.rotation.z=i,u.mesh.scale.setScalar(r),u.show(n,1-p(e,7,7.6)),l.position.set((a+r*Math.cos(i))*n*(1-p(e,7.6,9)),(c+r*Math.sin(i))*n*(1-p(e,7.6,9)),0),d.mesh.scale.setScalar(.01+2*p(e,1.3,3.9)),d.show(1,o(e,1.3,1.7,1.8,3.9)),s.light.value=.75*p(e,0,5)*(1-.72*p(e,129,130)),s.zoom.value=4*p(e,f.squares,f.squaresEnd)+3.2*(p(e,f.toShell,f.shell)+p(e,f.toStorm,f.storm)+p(e,f.toEarth,f.earth)+p(e,f.toGalaxy,f.galaxy)+p(e,f.toPoint,f.point))+e*.012,t.reduced&&(s.zoom.value=0),s.scale.value=Math.min(2,window.devicePixelRatio||1);let m=o(e,.2,1.8,f.squares,f.squares+.5)+o(e,f.point-1,f.point,146.2,147.2);l.visible=m>.001,l.scale.setScalar(Math.max(1e-4,.055*m*(1+.08*Math.sin(e*3))))},dispose:()=>q(e)}}var J=(e,t)=>Math.log(e)/t;function ni({growth:e,arms:t,shape:n}){let r=Math.log(.02),i=[],a=[],o=[],s=[];for(let c=0;c<=120;c++){let l=r*(1-c/120),u=Math.exp(l);for(let r=0;r<=240;r++){let d=r/240*Math.PI*2,f=d-l/e,{z:p,color:m,alpha:h}=n(u,.5+.5*Math.cos(t*f),f);if(i.push(u*Math.cos(d),u*Math.sin(d),p),a.push(m.r,m.g,m.b,h),o.push(f/(Math.PI*2)*36,l*7),c<120&&r<240){let e=c*241+r,t=e+240+1;s.push(e,t,e+1,t,t+1,e+1)}}}let c=new F;return c.setAttribute(`position`,new v(i,3)),c.setAttribute(`color`,new v(a,4)),c.setAttribute(`grid`,new v(o,2)),c.setIndex(s),c.computeVertexNormals(),c}var ri=2,ii=typeof navigator<`u`&&navigator.hardwareConcurrency<=4?4200:9600,ai=.94,Y={r:.56,a:J(.56,i)+.35};function oi(){let e=new I(`#ffdca0`),t=new I(`#7f9dff`),n=new I(`#4a4f9a`),r=new I,a=j.smoothstep;return ni({growth:i,arms:ri,shape:(i,o)=>{let s=Math.exp(-((i/.13)**2)),c=a(o,.35,1);return r.lerpColors(n,t,c).lerp(e,Math.min(1,s+.35*(1-a(i,.1,.45)))),{z:.09*s+.025*c*(1-i),color:r,alpha:Math.max(s,.16+.6*c)*(1-a(i,.62,1))}}})}function si(e){let t=new Float32Array(ii*3),n=new Float32Array(ii*3),r=new Float32Array(ii),a=11,o=()=>(a=a*16807%0x7fffffff)/0x7fffffff,s=()=>(o()+o()+o())/1.5-1,c=new I(`#ffd9a0`),l=new I(`#a9c4ff`),u=new I(`#ff9fb8`),f=new I;for(let e=0;e<ii;e++){let a=e%5==0,p=a?.16*Math.abs(s())+.005:.1+.88*o()**.8,m=e%7==0?1.3:.34,h=a?o()*Math.PI*2:J(p,i)+e%ri*(Math.PI*2/ri)+s()*m;t.set([p*Math.cos(h),p*Math.sin(h),s()*(a?.09*Math.exp(-p*8):.045)+.02],e*3),f.lerpColors(c,l,a?0:d(p,.1,.5)),!a&&e%17==0&&f.copy(u),f.toArray(n,e*3),r[e]=.65+3.2*o()**6}let p=new F;p.setAttribute(`position`,new k(t,3)),p.setAttribute(`tint`,new k(n,3)),p.setAttribute(`size`,new k(r,1));let m=new T(p,new y({uniforms:e,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute vec3 tint;
      attribute float size;
      uniform float pixels;
      varying vec3 vTint;
      void main() {
        vTint = tint;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * pixels;
      }`,fragmentShader:`
      uniform float light;
      varying vec3 vTint;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        gl_FragColor = vec4(vTint, light * smoothstep(0.5, 0.08, d));
      }`}));return m.frustumCulled=!1,m.renderOrder=1,m}function ci(){let e=new x,t=new x,n=new x;e.add(t),t.add(n);let a=new R({width:1.1,fill:.2,vertexColors:!0});a.depthWrite=!1;let s=new P(oi(),a),c={light:{value:1},pixels:{value:2}},l=si(c),u=Array.from({length:10},(e,t)=>{let r=new K(Array.from({length:241},(e,n)=>{let r=.09+.86*n/240,a=J(r,i)+t%2*Math.PI+.34+.022*t+.015*Math.sin(n/9+t);return[r*Math.cos(a),r*Math.sin(a),.043+.004*t]}).flat(),t%3==0?`#687caa`:`#201733`,t%3==0?1:2.6);return r.mesh.renderOrder=2,n.add(r.mesh),r}),h=new dr,g=[];for(let e=0;e<=40;e++){let t=e/40*Math.PI*2;g.push(.03*Math.cos(t),.03*Math.sin(t),0)}let _=new K(g,`#ffffff`,2);_.mesh.position.set(Y.r*Math.cos(Y.a),Y.r*Math.sin(Y.a),.03),_.mesh.renderOrder=4,n.add(s,l,h.mesh,_.mesh);let v=new A;return{group:e,update(s,l,g){let y=p(s,f.toGalaxy,f.galaxy),b=p(s,f.toGalaxy+.5,f.galaxy-1.2),x=p(s,f.comparison,f.comparison+2),S=1-p(s,129,129.85);if(e.visible=b>.001&&S>.001,!e.visible)return;a.show=b*S,u.forEach(e=>e.show(1,.42*b*S)),a.light=r(1,.4,x),c.light.value=.8*b*S,c.pixels.value=1.5*Math.min(2,globalThis.devicePixelRatio||1)*r(1,.6,x);let C=Math.min(l.w*.44,l.h*.31)*Math.exp((l.reduced?.4:3)*(1-y)-(l.reduced?.4:4.4)*x);n.scale.setScalar(C),n.rotation.z=(l.reduced?0:-.036)*(s-f.toGalaxy);let w=o(s,f.galaxy-1.5,f.galaxySpiral+.4,f.comparison-.6,f.comparison+2-1);t.rotation.set((l.reduced?0:-1.22)*(1-w),0,0);let T=p(s,f.toGalaxy+2.2,f.galaxy),E=Y.a+n.rotation.z;v.set(Y.r*Math.cos(E),Y.r*Math.sin(E),.03).multiplyScalar(-C*(1-T)),n.position.copy(v),e.position.z=-2.4*(1-y),_.show(1,o(s,f.galaxy-2.2,f.galaxy-1.2,f.galaxyDrawn-.8,f.galaxyDrawn));let D=r(g??m,i,p(s,f.galaxyRefit,f.galaxyRefitEnd));h.bend(D,i,J(ai,i),ai,.03),h.show(p(s,f.galaxySpiral,f.galaxyDrawn),d(s,f.galaxySpiral,f.galaxySpiral+.3)*(1-p(s,f.comparison-.8,f.comparison+.4)))},dispose:()=>q(e)}}var X=Math.PI*2,li=4.2,Z=.95,ui=Math.exp(-l*X),di=15,ea=.36*X,ta=e=>Math.exp(l*(e-Z));function na(){let e=[],t=[],n=[],r=[],i=new I(`#ffe2b8`),a=new I(`#e8a98c`),o=new I(`#8f7fc4`),s=new I;for(let c=0;c<=460;c++){let l=Z-li*X*(1-c/460),u=ta(l),d=u*(1+ui)/2,f=u*(1-ui)/2;for(let u=0;u<=22;u++){let p=u/22*Math.PI,m=d+f*Math.cos(p);e.push(m*Math.cos(l),m*Math.sin(l),-f*1.15*Math.sin(p));let h=Math.sin(p);if(h<.5?s.lerpColors(i,a,h*2):s.lerpColors(a,o,(h-.5)*1.5),t.push(s.r,s.g,s.b),n.push((l-Z)/X*di*3,u/22*10),c<460&&u<22){let e=c*23+u,t=e+22+1;r.push(e,e+1,t,t,e+1,t+1)}}}let c=new F;return c.setAttribute(`position`,new v(e,3)),c.setAttribute(`color`,new v(t,3)),c.setAttribute(`grid`,new v(n,2)),c.setIndex(r),c.computeVertexNormals(),c}function ra(){let e=[],t=[],n=[],r=[],i=new I(`#ffe9c8`),a=new I(`#c98fa0`),o=new I,s=Math.floor((3.6*X-ea)/(X/di));for(let c=0;c<s;c++){let s=Z-ea-c*X/di,l=e.length/3;for(let c=0;c<=14;c++){let u=2*c/14-1;for(let d=0;d<=6;d++){let f=d/6,p=Math.sqrt(1-u*u),m=s-.34*((1-u*u)*(1-.5*f*f))-.1*(1-u),h=ta(m),g=h*(1-ui)/2,_=h*(1+ui)/2+g*u;if(e.push(_*Math.cos(m),_*Math.sin(m),-g*1.15*p*f),o.lerpColors(i,a,f),t.push(o.r,o.g,o.b),n.push(c/14*6,f*3),c<14&&d<6){let e=l+c*7+d,t=e+6+1;r.push(e,e+1,t,t,e+1,t+1)}}}}let c=new F;return c.setAttribute(`position`,new v(e,3)),c.setAttribute(`color`,new v(t,3)),c.setAttribute(`grid`,new v(n,2)),c.setIndex(r),c.computeVertexNormals(),c}function ia(){let e=new x,t=new x;e.add(t);let n=new R({width:1.3,fill:.15,vertexColors:!0}),i=new P(na(),n);t.add(i,new P(ra(),n));let a=[];for(let e=0;e<=420;e++){let t=Z-li*X*(1-e/420);a.push(ta(t)*Math.cos(t),ta(t)*Math.sin(t),.002)}let o=new K(a,`#ffe6c2`,2.4),s=new dr,c=new dr;c.bend(m,l,Z,1,.025),c.mesh.material.linewidth=2.2,t.add(o.mesh,s.mesh,c.mesh),i.geometry.computeBoundingBox();let u=i.geometry.boundingBox,h=u.max.x-u.min.x,g=u.max.y-u.min.y,_=u.getCenter(new A);return{group:e,update(i,a,u){let v=p(i,f.toShell,f.shell),y=p(i,f.toShell+.4,f.shell-1.2),b=p(i,f.toStorm,f.storm),x=1-d(b,.85,.98);if(e.visible=y>.001&&x>.001,!e.visible)return;n.show=y*x,o.show(1,.55*y*(1-d(b,.2,.7))),c.show(1,p(i,f.refit,f.refitEnd)*(1-p(i,78,79)));let S=r(u??m,l,p(i,f.refit,f.refitEnd));s.bend(S,l,Z,1,.02),s.show(p(i,f.spiral,f.spiralDrawn),d(i,f.spiral,f.spiral+.3)*(1-p(i,f.toStorm-.6,f.toStorm+.6)));let C=Math.min(a.w*.82/h,a.h*.56/g)*Math.exp((a.reduced?.35:3.2)*(1-v)-(a.reduced?.5:4)*b);t.scale.setScalar(C),t.rotation.z=a.reduced?0:-1.5*(1-v)-1.2*b;let w=p(i,f.toShell+2.4,f.shell)*(1-p(i,f.toStorm,f.storm-1.5));t.position.set(-_.x*C*w,-_.y*C*w,-.05);let T=1-p(i,f.spiral-.5,f.spiral+.5);e.rotation.set(-.16*v*T,.42*v*T,0)},dispose:()=>q(e)}}var aa=[[-6,36,10,37,11,33,20,31,25,32,32,31,34,28,37,21,43,12,51,12,47,4,41,-2,39,-7,41,-15,35,-20,35,-24,32,-29,27,-34,18,-34,15,-27,12,-17,14,-11,9,-1,9,4,5,6,-4,5,-8,4,-13,8,-17,14,-17,21,-13,28,-9,32],[49,-12,50,-16,47,-25,44,-25,44,-20,44,-16],[-9,37,-9,43,-2,43,-1,46,-5,48,2,51,8,54,8,57,10,58,11,54,20,54,24,58,30,60,22,60,25,65,21,65,17,61,18,59,13,55,11,59,6,58,5,62,14,68,25,71,40,67,44,66,44,68,60,69,70,73,80,73,104,77,113,74,140,73,160,70,179,69,179,65,177,62,165,60,162,56,157,51,156,57,160,61,155,59,142,59,135,54,141,52,138,46,131,43,127,39,129,36,126,34,126,38,122,40,118,39,122,37,119,35,122,31,120,26,114,22,108,21,106,18,109,13,105,9,102,13,100,13,100,8,104,1,101,3,98,9,98,16,94,16,92,22,87,21,80,15,80,11,77,8,73,17,72,21,67,25,57,26,52,28,48,30,51,25,56,25,60,22,55,17,45,13,43,14,39,21,35,28,35,33,36,37,30,36,27,38,29,41,36,42,41,42,37,46,33,46,28,43,24,41,23,37,20,40,14,45,13,43,18,40,16,38,12,42,9,44,4,43,0,40,-2,37],[-5,50,1,51,0,54,-2,57,-5,58,-4,54],[131,32,136,34,140,36,142,40,140,41,137,37,131,34],[80,9,82,7,80,6],[95,5,104,-2,106,-6,101,-2],[105,-6,114,-7,114,-9,106,-7],[109,1,114,5,118,6,118,1,116,-4,110,-2],[131,-1,141,-3,147,-6,150,-10,143,-9,138,-8,133,-4],[114,-22,122,-18,129,-15,137,-12,136,-15,140,-17,142,-11,146,-19,153,-26,150,-37,144,-39,138,-35,131,-32,124,-33,115,-34],[173,-35,178,-38,171,-46,167,-46,173,-40],[-80,-2,-78,8,-72,12,-62,10,-50,1,-35,-6,-39,-17,-48,-27,-57,-37,-65,-43,-69,-52,-74,-52,-73,-38,-70,-18,-76,-14,-81,-6],[-168,66,-156,71,-125,70,-95,69,-82,68,-94,60,-82,52,-78,62,-65,59,-56,52,-66,45,-75,38,-81,31,-81,25,-84,30,-97,27,-95,18,-88,21,-83,10,-78,8,-86,12,-105,20,-113,30,-118,34,-124,42,-124,48,-140,60,-158,57,-166,61],[-55,82,-20,82,-20,73,-43,60,-53,67,-60,76],[-180,-78,-150,-76,-100,-73,-70,-72,-58,-64,-62,-74,-30,-78,0,-70,40,-69,90,-66,140,-66,170,-71,180,-78]],oa=Math.PI/180;function sa(e,t,n=1){let r=Math.cos(t*oa)*n;return[r*Math.sin(e*oa),Math.sin(t*oa)*n,r*Math.cos(e*oa)]}function ca(e,t){return t<-78||aa.some(n=>{let r=!1,i=n.length/2;for(let a=0,o=i-1;a<i;o=a++){let i=n[2*a],s=n[2*a+1],c=n[2*o],l=n[2*o+1];s>t!=l>t&&e<(c-i)*(t-s)/(l-s)+i&&(r=!r)}return r})}function la(e){return aa.map(t=>{let n=[],r=t.length/2;for(let i=0;i<r;i++){let a=(i+1)%r,[o,s,c,l]=[t[2*i],t[2*i+1],t[2*a],t[2*a+1]],u=Math.abs(c-o)>180?1:Math.max(1,Math.ceil(Math.hypot(c-o,l-s)/2));for(let t=0;t<u;t++)n.push(...sa(o+(c-o)*t/u,s+(l-s)*t/u,e))}return n.push(n[0],n[1],n[2]),n})}var ua=.19,Q={lon:68,lat:-18},da={lon:40,lat:0},eo=.92,to=9e3,no=Math.PI/180;function ro(){let e=new I(`#5f8fc4`),t=new I(`#e6f0ff`),n=new I,r=j.smoothstep;return ni({growth:s,arms:3,shape:(i,a,o)=>{let s=.5+.25*Math.sin(o*7+i*19)+.25*Math.sin(o*11-i*31),c=r(a+.22*(s-.5),.3,.8),l=1-r(i,.12,.42),u=r(i,.052,.09),d=Math.max(c,l)*u*(1-r(i,.6+.3*a,1)),f=Math.exp(-(((i-.095)/.05)**2));return{z:Math.sqrt(1/ua**2-i*i)-1/ua+.012+(.075*d+.07*f)*u,color:n.lerpColors(e,t,d),alpha:d*.96}}})}function io(e){let t=[],n=Math.PI*(3-Math.sqrt(5)),r=new A,i=new A(0,0,1),a=new b,o=new A(1,1,1);for(let e=0;e<to;e++){let s=Math.asin(1-(2*e+1)/to)/no,c=(e*n/no%360+540)%360-180;ca(c,s)&&(r.set(...sa(c,s)),a.setFromUnitVectors(i,r),t.push(new de().compose(r.multiplyScalar(1.003),a,o)))}let s=new te(new re(.007,10),e,t.length);return t.forEach((e,t)=>s.setMatrixAt(t,e)),s.frustumCulled=!1,s}function ao(){let e=new x,t=new x;e.add(t);let n=new _(1,144,96),i=n.attributes.uv;n.setAttribute(`grid`,new v(Array.from({length:i.count},(e,t)=>[i.getX(t)*36,i.getY(t)*18]).flat(),2));let a=new R({width:1,fill:.03,color:`#2c5f9e`,glass:!0,side:1});a.light=.75,a.depthWrite=!1;let o=new M({colorWrite:!1}),c=new R({width:1.1,fill:.03,color:`#3a78bd`,glass:!0,side:0}),l=[a,o,c].map((e,t)=>{let r=new P(n,e);return r.frustumCulled=!1,r.renderOrder=1+t*.1,e.transparent=!0,r}),u=new M({color:`#a9d66f`,transparent:!0,depthWrite:!1}),h=io(u);h.renderOrder=2;let g=new y({transparent:!0,depthWrite:!1,blending:2,uniforms:{intensity:{value:0}},vertexShader:`varying float edge;
      void main(){ vec4 p=modelViewMatrix*vec4(position,1.);
      edge=pow(1.-clamp(dot(normalize(normalMatrix*normal),normalize(-p.xyz)),0.,1.),3.);
      gl_Position=projectionMatrix*p; }`,fragmentShader:`uniform float intensity;varying float edge;
      void main(){gl_FragColor=vec4(.20,.64,1.,edge*intensity);}`}),b=new P(n,g);b.scale.setScalar(1.015),b.renderOrder=4,t.add(...l,h,b);let S=la(1.003).map(e=>new K(e,`#f2dfa8`,1.5));S.forEach(e=>{e.mesh.renderOrder=2,t.add(e.mesh)});let C=new x;C.position.set(...sa(Q.lon,Q.lat)),C.rotation.set(-Q.lat*no,Q.lon*no,0,`YXZ`),C.scale.setScalar(ua),t.add(C);let w=new x;C.add(w);let T=new R({width:1.2,fill:.2,vertexColors:!0}),E=new P(ro(),T);E.renderOrder=3;let D=new dr,ee=Array.from({length:42},(e,t)=>{let n=new K(Array(27).fill(0),`#91e7ff`,1.45);return n.mesh.renderOrder=4,w.add(n.mesh),n});return w.add(E,D.mesh),{group:e,update(n,i,o){let l=p(n,f.toStorm,f.storm),h=p(n,f.toStorm+.3,f.storm-1.4),_=p(n,f.toEarth,f.earth),v=p(n,f.toGalaxy,f.galaxy),y=1-d(v,.9,.99);if(e.visible=h>.001&&y>.001,!e.visible)return;c.show=a.show=h*y*r(.24,1,_),T.show=h*y*r(.76,1,_),u.opacity=r(.09,.48,_)*h*y,S.forEach(e=>e.show(1,r(.26,.94,_)*h*y)),g.uniforms.intensity.value=_*y*.83,ee.forEach((e,t)=>{let r=(t/42+(i.reduced?0:n*.08))%1;e.show(1,h*(1-_)*Math.sin(Math.PI*r)*.84),_!==1&&e.move(e=>{let n=.93-.8*r-e*.0016,i=J(n,s)+t%3*Math.PI*2/3;return[n*Math.cos(i),n*Math.sin(i),.17-n*n*.095]})});let b=Math.min(i.w*.42,i.h*.29)/ua,x=b*(Math.min(i.w*.38,i.h*.265)/b)**_*Math.exp((i.reduced?.4:2.4)*(1-l)-(i.reduced?.4:4.6)*v);t.scale.setScalar(x),t.position.z=-x*(1-_)-2.4*(1-l);let C=r(Q.lon,da.lon,_)-24*p(n,f.earth-1,f.galaxy),E=r(Q.lat,da.lat,_);t.rotation.set(E*no,-C*no,0),w.rotation.z=(i.reduced?0:-.16)*(n-f.toStorm);let te=r(o??m,s,p(n,f.stormRefit,f.stormRefitEnd));D.bend(te,s,J(eo,s),eo,.08),D.show(p(n,f.stormSpiral,f.stormDrawn),d(n,f.stormSpiral,f.stormSpiral+.3)*(1-p(n,f.toEarth-.6,f.toEarth+.6))),e.rotation.x=-.5*(1-p(n,f.storm-2,f.stormSpiral+.3))*l},dispose:()=>q(e)}}var $=520,oo=34,so=21,co=Math.PI*(3-Math.sqrt(5)),lo=e=>Math.min(e.w*.25,e.h*.178),uo=1.7,es=e=>lo(e)*uo;function ts(e){let t=e=>e*co%(Math.PI*2),n=Array.from({length:e},(e,t)=>t).sort((e,n)=>t(e)-t(n)),r=[];return n.forEach((e,t)=>{r[e]=t}),r}function ns(e,t){let n=[],r=[],i=[],a=[],o=new I(e),s=new I(t),c=new I;for(let e=0;e<=18;e++){let t=e/18,l=.018+.15*Math.sin(Math.PI*t**.8)**.75*(1-.25*t);for(let u=0;u<=8;u++){let d=2*u/8-1,f=Math.cos(d*Math.PI*3);if(n.push(d*l,t,.2*Math.sin(t*2.5)*t+d*d*.05+f*.008),c.lerpColors(o,s,Math.min(1,t*1.5)).multiplyScalar(.86+.14*f),r.push(c.r,c.g,c.b),i.push(u/8*4,t*9),e<18&&u<8){let t=e*9+u,n=t+8+1;a.push(t,t+1,n,n,t+1,n+1)}}}let l=new F;return l.setAttribute(`position`,new v(n,3)),l.setAttribute(`color`,new v(r,3)),l.setAttribute(`grid`,new v(i,2)),l.setIndex(a),l.computeVertexNormals(),l}function rs(){let e=new x,t=new x;e.add(t);let n=new D([[.001,.62],[.16,.5],[.34,.22],[.42,-.1],[.3,-.4],[.001,-.5]].map(([e,t])=>new nt(e,t)),12).rotateX(Math.PI/2),i=n.attributes.uv;n.setAttribute(`grid`,new v(Array.from({length:i.count},(e,t)=>[i.getX(t)*6,i.getY(t)*2.5]).flat(),2));let a=new R({width:1.1,fill:.16}),s=new te(n,a,$);s.instanceColor=new C(new Float32Array($*3),3);let c=new R({width:1.3,fill:.15,vertexColors:!0}),l=new te(ns(`#ff7a1a`,`#ffc83a`),c,oo),m=new te(ns(`#3f9a58`,`#a5e070`),c,so),g=new P(new re(1,64),new M({color:`#070504`}));g.position.z=-.03,t.add(g),[s,l,m].forEach(e=>{e.frustumCulled=!1,t.add(e)});let _=new x;t.add(_);let y=[21,34].flatMap(e=>Array.from({length:e},(t,n)=>{let r=[];for(let t=n;t<485;t+=e){let e=Math.sqrt(($-t)/$);r.push(new A(e*Math.cos(t*co),e*Math.sin(t*co),.17))}let i=new F().setFromPoints(new it(r).getPoints(48)),a=new ie(i,new le({color:e===21?`#ffc45c`:`#59f2e4`,transparent:!0,depthWrite:!1}));return _.add(a),a})),S={21:ts(21),34:ts(34)},w=new I(`#b5e06a`),T=new I(`#e08a3a`),E=new I(`#ffc45c`),ee={21:[`#ffbb40`,`#ffde8a`].map(e=>new I(e)),34:[`#58f1e0`,`#43bad0`].map(e=>new I(e))},O=new de,k=new I,ne=new I(`#4a3626`),j=new A,ae=new A,se=new b,ce=new oe,N=(e,t,n)=>e.setMatrixAt(t,O.compose(j,se.setFromEuler(ce),ae.setScalar(Math.max(1e-5,n)))),{beads:ue}=h($),et=new I(`#ffe9bf`),tt=Math.PI*2,rt=Array.from({length:$},(e,t)=>{let n=$-t,r=(n-1)/519,i=ue[n-1],a=t*co-i.a;return{age:n,u:r,from:i,r:Math.sqrt(n/$),way:a-Math.round(a/tt)*tt}});function at(e){let t=e<f.arms34-.3?21:34,n=t===21?f.arms21:f.arms34,i=t===21?o(e,n-.7,n,f.arms34-.9,f.arms34-.3):o(e,n-.3,n+.2,f.armsEnd-.7,f.armsEnd),a=u(e,n,t);for(let n=0;n<$;n++){let{age:c,u:l,from:u,r:m,way:h}=rt[n],g=c<6?c*.13:.78+.58*Math.sqrt(l),_=p(e,f.seeds+g,f.seeds+g+.28),v=p(e,f.seeds+.9+1.4*l,f.seeds+3.9+1.4*l),y=r(u.r*uo,m,v),b=u.a+h*v;if(j.set(y*Math.cos(b),y*Math.sin(b),v*(.13*(1-m*m)-.1*Math.exp(-m*m*22))),ce.set(0,0,b),N(s,n,_*r(.03,.082*d(c,0,9)*(.72+.28*m),v)),m<.55?k.lerpColors(w,T,m/.55):k.lerpColors(T,E,(m-.55)/.45),k.lerp(et,1-v),i>0){let e=S[t][n%t],r=e<a?ee[t][e%ee[t].length]:ne;k.lerp(r,i*.92)}e>=58&&k.lerp(ne,o(e,58,58.4,59.6,60)*.84),s.setColorAt(n,k)}s.instanceMatrix.needsUpdate=!0,s.instanceColor.needsUpdate=!0}function L(e,t,n,i,a,o){for(let s=0;s<n;s++){let c=o+s*13%n/n*1.4,l=p(t,f.petals+c,f.petalsEnd-1.6+c),u=(s+(e===m?.5:0))/n*Math.PI*2,d=Math.sin(s*12.9898)*.5;j.set(.9*Math.cos(u),.9*Math.sin(u),a+s%2*.03),ce.set(r(1.35,.1+d*.12,l),0,u-Math.PI/2+d*.06,`ZXY`),N(e,s,i*(.92+d*.14)*l)}e.instanceMatrix.needsUpdate=!0}return{group:e,update(n,i){let s=p(n,f.toShell,f.shell);if(e.visible=n>f.seeds&&s<.999,!e.visible)return;at(n);let u=o(n,58,58.4,59.7,60.6);_.visible=u>0,y.forEach(e=>e.material.opacity=u*.85),L(l,n,oo,.8,-.02,0),L(m,n,so,.88,-.1,.2);let d=o(n,f.arms21-.8,f.arms21,f.armsEnd-.6,f.armsEnd+.4);g.scale.setScalar(Math.max(1e-4,.97*Math.sqrt(p(n,f.seeds+3,f.seedsEnd-.4))));let h=1-p(n,f.seeds+1.5,f.seeds+4);a.fill=Math.max(r(.16,.75,d),h),c.light=r(1,.75,d),t.scale.setScalar(lo(i)*(1-.995*o(n,47.9,48.25,50.7,51))*Math.exp((i.reduced?-.8:-3.6)*s));let v=o(n,f.seeds+2.5,f.petalsEnd-1,f.arms21-1.2,f.arms21);t.rotation.set(i.reduced?0:-.65*v,0,i.reduced?0:.25*v)},dispose:()=>q(e)}}var is=new I(`#d9a953`),as=new I(`#ffe9bf`).multiplyScalar(1.25),os=24;function ss(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);n.font=`400 150px "Source Serif 4 Variable", Georgia, serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`#f2dcb0`,n.fillText(e,128,138);let r=new ne(t);return r.colorSpace=w,r.anisotropy=4,r}function cs(e){let t=[];for(let n=1;n<e;n++)t.push(n,0,0,n,e,0,0,n,0,e,n,0);return new F().setAttribute(`position`,new v(t,3))}function ls(){let i=new x,a=new x;i.add(a);let{squares:o,boxes:s}=n(),[c,l]=e(),{reach:u}=h(2),m=o.map(e=>{let{x0:t,y0:n,x1:i,y1:o,side:s}=e,c=[[t,n],[i,n],[i,o],[t,o],[t,n]],l=[];for(let e=0;e<4;e++)for(let t=0;t<os;t++){let n=t/os;l.push(r(c[e][0],c[e+1][0],n),r(c[e][1],c[e+1][1],n),0)}l.push(t,n,0);let u=new K(l,is,1.7),d=[];for(let t=0;t<=72;t++){let n=e.start+t/72*(Math.PI/2);d.push(e.cx+s*Math.cos(n),e.cy+s*Math.sin(n),0)}let f=new K(d,as,4);f.mesh.renderOrder=3;let p=new P(new se(s,s),new M({color:`#16335c`,transparent:!0,depthWrite:!1}));p.position.set((t+i)/2,(n+o)/2,0),p.renderOrder=-1;let m=new ae(cs(s),new le({color:`#5d86c4`,transparent:!0,depthWrite:!1}));m.position.set(t,n,0);let h=new P(new se(s*.46,s*.46),new M({map:ss(String(s)),transparent:!0,depthWrite:!1}));return h.position.set(p.position.x+(e.cx-p.position.x)*.3,p.position.y+(e.cy-p.position.y)*.3,0),h.renderOrder=2,a.add(p,m,u.mesh,f.mesh,h),{frame:u,curve:f,fill:p,grid:m,label:h}});return{group:i,update(e,n){let o=t(e),h=1-p(e,f.seeds,f.seeds+1),_=1-p(e,35,f.seeds-.1);if(i.visible=o>0&&h>.001,!i.visible)return;m.forEach(({frame:t,curve:n,fill:i,grid:a,label:s},c)=>{let l=o-c,u=d(l,.4,1),f=o>=2&&o<m.length&&[Math.floor(o)-1,Math.floor(o)-2].includes(c);i.material.color.set(f?`#93511a`:`#16335c`);let g=r(1,.8,d(l,1.5,4));t.show((c===0?.25:0)+(c===0?.75:1)*p(l,0,.75),.9*g*_),n.show(p(e,31.5+c*.39,32.1+c*.39),h),i.material.opacity=.6*u*_,a.material.opacity=.42*u*g*_,s.material.opacity=u*g*_,i.visible=a.visible=s.visible=u*_>.001});let v=Math.max(0,Math.min(s.length-1,o-.52)),y=p(v%1,0,1),b=s[Math.floor(v)],x=s[Math.min(s.length-1,Math.floor(v)+1)],S=e=>Math.min(n.w*.8/(e.x1-e.x0),n.h*.54/(e.y1-e.y0)),C=S(b)*(S(x)/S(b))**y,w=r(b.x0+b.x1,x.x0+x.x1,y)/2,T=r(b.y0+b.y1,x.y0+x.y1,y)/2;C*=r(.45,1,p(o,0,3));let E=p(e,35,f.seeds);C*=(es(n)/u/C)**E,w=r(w,c,E),T=r(T,l,E);let D=(n.reduced?0:.18)*(1-p(o,0,g.length));a.scale.setScalar(C),a.rotation.z=D,a.position.set(-C*(w*Math.cos(D)-T*Math.sin(D)),-C*(w*Math.sin(D)+T*Math.cos(D)),0)},dispose:()=>q(i)}}async function us(e=c){if(e.id!==c.id){let{collection:t}=await st(async()=>{let{collection:e}=await import(`./collection-lURNyr3o.js`);return{collection:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]));return new tn(e,[t(e)])}return await document.fonts?.load(`150px "Source Serif 4 Variable"`,`0123456789`).catch(()=>{}),new tn(c,[ti(),ls(),rs(),ia(),ao(),ci()])}export{us as createFilm};