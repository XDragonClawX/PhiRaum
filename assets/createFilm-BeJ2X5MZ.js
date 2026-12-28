import{S as e,_ as t,a as n,b as r,c as i,f as a,g as o,h as s,i as c,l,m as u,r as d,t as f,u as p,v as m,x as h,y as g}from"./growth-Xi_mVIgr.js";import{Bn as _,F as v,Fn as y,Ft as b,H as x,J as S,K as C,Mn as w,Nt as T,Pn as E,Q as D,Qn as O,Y as ee,Z as k,a as A,c as te,cr as j,d as ne,dt as M,ht as N,it as re,j as ie,jt as ae,kt as oe,lr as P,mt as F,nt as se,o as I,p as L,pr as ce,pt as le,q as ue,r as de,sr as et,tt,zn as nt}from"./three-core-BK8WO7nj.js";import{n as rt,r as it}from"./three-renderer-DDKGYH5D.js";var at=`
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
`,ot=`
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
`,R=class extends y{constructor(e){super({vertexShader:at,fragmentShader:ot,uniforms:{uColor:{value:new L(e.color??`#ffffff`)},uShow:{value:1},uLight:{value:1},uFill:{value:e.fill},uWidth:{value:e.width},uGlass:{value:+!!e.glass}},vertexColors:e.vertexColors??!1,side:e.side??2,transparent:!0})}set show(e){this.uniforms.uShow.value=e}set light(e){this.uniforms.uLight.value=e}set fill(e){this.uniforms.uFill.value=e}};function st(){let e=new F(new ae(2,2),new y({vertexShader:`varying vec2 vAt; void main() { vAt = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }`,fragmentShader:`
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
    `,uniforms:{uAspect:{value:1},uCenter:{value:new et(0,.18)},uTone:{value:new L}},depthTest:!1,depthWrite:!1}));return e.frustumCulled=!1,e.renderOrder=-100,e}var ct=12,lt=1.1,ut=class{constructor(e,t){this.film=e,this.parts=t,this.scene=new E,this.camera=new oe(30,1,.1,80),this.world=new x,this.backdrop=st(),this.view={w:1,h:1},this.time=0,this.playing=!1,this.hand=null,this.yaw=0,this.pitch=0,this.scene.background=new L(329484),this.tones=e.moods.map(e=>({from:e.from,color:new L(e.color)})),this.scene.add(this.backdrop,this.world),t.forEach(e=>this.world.add(e.group)),this.camera.position.z=ct}get isPlaying(){return this.playing}resize(e,t){this.camera.aspect=e/t,this.backdrop.material.uniforms.uAspect.value=this.camera.aspect,this.view.h=24*Math.tan(M.degToRad(this.camera.fov/2)),this.view.w=this.view.h*this.camera.aspect,this.camera.updateProjectionMatrix();let n=t<=480&&e>t;this.world.position.set(n?this.view.w*.2:0,this.view.h*(n?.12:.09),0),this.backdrop.material.uniforms.uCenter.value.set(n?.4:0,.18),n&&(this.view.w*=.6)}play(e){e&&this.time>=this.film.duration&&(this.time=0),this.playing=e}seek(e){this.time=M.clamp(e,0,this.film.duration)}hold(e){this.hand=e}turn(e,t){this.yaw=M.clamp(this.yaw+e,-1.1,lt),this.pitch=M.clamp(this.pitch+t,-1.1,lt)}update(e){this.playing&&(this.time=Math.min(this.film.duration,this.time+e),this.yaw=M.damp(this.yaw,0,2.5,e),this.pitch=M.damp(this.pitch,0,2.5,e),this.time>=this.film.duration&&(this.playing=!1)),this.playing&&this.hand&&this.time>=this.hand.until&&(this.hand=null),this.world.rotation.set(this.pitch,this.yaw,0);let n=this.backdrop.material.uniforms.uTone.value;n.copy(this.tones[0].color);for(let e of this.tones)n.lerp(e.color,t(this.time,e.from,e.from+3));return this.parts.forEach(e=>e.update(this.time,this.view,this.hand?.growth)),this.onTime?.(this.time,this.playing),this.playing}get glow(){return s(.34,.24,t(this.time,19,24))}dispose(){this.parts.forEach(e=>e.dispose()),this.backdrop.geometry.dispose(),this.backdrop.material.dispose(),this.scene.clear()}},dt=new de,en=new j,tn=class extends ue{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new v([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new v([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new S(t,6,1);return this.setAttribute(`instanceStart`,new k(n,3,0)),this.setAttribute(`instanceEnd`,new k(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new S(t,6,1);return this.setAttribute(`instanceColorStart`,new k(n,3,0)),this.setAttribute(`instanceColorEnd`,new k(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new ce(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new de);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),dt.setFromBufferAttribute(t),this.boundingBox.union(dt))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nt),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)en.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(en)),en.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(en));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}};it.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new et},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},rt.line={uniforms:O.merge([it.common,it.fog,it.line]),vertexShader:`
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
		`};var nn=class extends y{constructor(e){super({type:`LineMaterial`,uniforms:O.clone(rt.line.uniforms),vertexShader:rt.line.vertexShader,fragmentShader:rt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},rn=new P,an=new j,on=new j,z=new P,B=new P,V=new P,sn=new j,cn=new le,H=new tt,ln=new j,un=new de,dn=new nt,U=new P,W,G;function er(e,t,n){return U.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),U.multiplyScalar(1/U.w),U.x=G/n.width,U.y=G/n.height,U.applyMatrix4(e.projectionMatrixInverse),U.multiplyScalar(1/U.w),Math.abs(Math.max(U.x,U.y))}function tr(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){H.start.fromBufferAttribute(i,r),H.end.fromBufferAttribute(a,r),H.applyMatrix4(n);let o=new j,s=new j;W.distanceSqToSegment(H.start,H.end,s,o),s.distanceTo(o)<G*.5&&t.push({point:s,pointOnLine:o,distance:W.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function nr(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;W.at(1,V),V.w=1,V.applyMatrix4(t.matrixWorldInverse),V.applyMatrix4(r),V.multiplyScalar(1/V.w),V.x*=i.x/2,V.y*=i.y/2,V.z=0,sn.copy(V),cn.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(z.fromBufferAttribute(s,t),B.fromBufferAttribute(c,t),z.w=1,B.w=1,z.applyMatrix4(cn),B.applyMatrix4(cn),z.z>u&&B.z>u)continue;if(z.z>u){let e=z.z-B.z,t=(z.z-u)/e;z.lerp(B,t)}else if(B.z>u){let e=B.z-z.z,t=(B.z-u)/e;B.lerp(z,t)}z.applyMatrix4(r),B.applyMatrix4(r),z.multiplyScalar(1/z.w),B.multiplyScalar(1/B.w),z.x*=i.x/2,z.y*=i.y/2,B.x*=i.x/2,B.y*=i.y/2,H.start.copy(z),H.start.z=0,H.end.copy(B),H.end.z=0;let o=H.closestPointToPointParameter(sn,!0);H.at(o,ln);let l=M.lerp(z.z,B.z,o),d=l>=-1&&l<=1,f=sn.distanceTo(ln)<G*.5;if(d&&f){H.start.fromBufferAttribute(s,t),H.end.fromBufferAttribute(c,t),H.start.applyMatrix4(a),H.end.applyMatrix4(a);let r=new j,i=new j;W.distanceSqToSegment(H.start,H.end,i,r),n.push({point:i,pointOnLine:r,distance:W.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}var rr=class extends F{constructor(e=new tn,t=new nn({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)an.fromBufferAttribute(t,e),on.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+an.distanceTo(on);let i=new S(r,2,1);return e.setAttribute(`instanceDistanceStart`,new k(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new k(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;W=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material,c,l;G=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),dn.copy(o.boundingSphere).applyMatrix4(a),c=n?G*.5:er(r,Math.max(r.near,dn.distanceToPoint(W.origin)),s.resolution),dn.radius+=c,W.intersectsSphere(dn)!==!1&&(o.boundingBox===null&&o.computeBoundingBox(),un.copy(o.boundingBox).applyMatrix4(a),l=n?G*.5:er(r,Math.max(r.near,un.distanceToPoint(W.origin)),s.resolution),un.expandByScalar(l),W.intersectsBox(un)!==!1&&(n?tr(this,t):nr(this,r,t)))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(rn),this.material.uniforms.resolution.value.set(rn.z,rn.w))}},ir=class extends tn{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setColors(n),this}setFromPoints(e){let t=e.length-1,n=new Float32Array(6*t);for(let r=0;r<t;r++)n[6*r]=e[r].x,n[6*r+1]=e[r].y,n[6*r+2]=e[r].z||0,n[6*r+3]=e[r+1].x,n[6*r+4]=e[r+1].y,n[6*r+5]=e[r+1].z||0;return super.setPositions(n),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},ar=class extends rr{constructor(e=new ir,t=new nn({color:Math.random()*0xffffff})){super(e,t),this.isLine2=!0,this.type=`Line2`}},K=class{constructor(e,t,n){this.segments=e.length/3-1,this.material=new nn({color:t,linewidth:n,transparent:!0,depthWrite:!1}),this.mesh=new ar(new ir().setPositions(e),this.material),this.mesh.frustumCulled=!1}show(e,t){let n=Math.ceil(this.segments*e);this.mesh.visible=n>0&&t>.004,this.mesh.geometry.instanceCount=n,this.material.opacity=t}move(e){let t=this.mesh.geometry.attributes.instanceStart,n=t.data.array;for(let t=0;t<this.segments;t++)n.set(e(t,this.segments),t*6),n.set(e(t+1,this.segments),t*6+3);t.data.needsUpdate=!0}},or=new L(`#ff9a1a`).multiplyScalar(1.9),sr=new L(`#1fe07c`).multiplyScalar(1.8),cr=class e{static{this.SPAN=2.6*Math.PI*2}constructor(){this.line=new K(Array(783).fill(0),or,5),this.mesh=this.line.mesh,this.mesh.renderOrder=5,this.mesh.material.depthTest=!1}bend(t,r,i,a,o){this.mesh.material.color.lerpColors(or,sr,n(t,r)),this.line.move((n,r)=>{let s=e.SPAN*(n/r),c=a*Math.exp(-t*s);return[c*Math.cos(i-s),c*Math.sin(i-s),o]})}show(e,t){this.line.show(e,t)}};function q(e){e.traverse(e=>{let t=e;t.geometry?.dispose(),e.isInstancedMesh&&e.dispose(),(t.material?[t.material].flat():[]).forEach(e=>{e.map?.dispose(),e.dispose()})})}var lr=420;function ur(){let e=new x,n=new Float32Array(lr*3),r=new Float32Array(lr*2),a=7,s=()=>(a=a*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<lr;e++){let t=s()*Math.PI*2;n.set([Math.cos(t),Math.sin(t),s()],e*3),r.set([.5+s()**4*2.4,s()],e*2)}let c=new I;c.setAttribute(`position`,new A(n,3)),c.setAttribute(`look`,new A(r,2));let l={zoom:{value:0},scale:{value:1},light:{value:1}},u=new T(c,new y({uniforms:l,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}));u.frustumCulled=!1,u.renderOrder=-10;let d=new F(new _(1,24,16),new N({color:new L(3,2.7,2.1)}));return e.add(u,d),{group:e,update(e){l.zoom.value=4*t(e,i.squares,i.squaresEnd)+3.2*(t(e,i.toShell,i.shell)+t(e,i.toStorm,i.storm)+t(e,i.toEarth,i.earth)+t(e,i.toGalaxy,i.galaxy)+t(e,i.toPoint,i.point))+e*.012,l.scale.value=Math.min(2,window.devicePixelRatio||1);let n=o(e,.2,1.8,i.squares,i.squares+2.4)+t(e,i.point-1.6,i.point);d.visible=n>.001,d.scale.setScalar(Math.max(1e-4,.055*n*(1+.08*Math.sin(e*3))))},dispose:()=>q(e)}}var dr=(e,t)=>Math.log(e)/t;function ei({growth:e,arms:t,shape:n}){let r=Math.log(.02),i=[],a=[],o=[],s=[];for(let c=0;c<=120;c++){let l=r*(1-c/120),u=Math.exp(l);for(let r=0;r<=240;r++){let d=r/240*Math.PI*2,f=d-l/e,{z:p,color:m,alpha:h}=n(u,.5+.5*Math.cos(t*f),f);if(i.push(u*Math.cos(d),u*Math.sin(d),p),a.push(m.r,m.g,m.b,h),o.push(f/(Math.PI*2)*36,l*7),c<120&&r<240){let e=c*241+r,t=e+240+1;s.push(e,t,e+1,t,t+1,e+1)}}}let c=new I;return c.setAttribute(`position`,new v(i,3)),c.setAttribute(`color`,new v(a,4)),c.setAttribute(`grid`,new v(o,2)),c.setIndex(s),c.computeVertexNormals(),c}var ti=2,ni=7e3,ri=.94,J={r:.56,a:dr(.56,f)+.35};function ii(){let e=new L(`#ffdca0`),t=new L(`#7f9dff`),n=new L(`#4a4f9a`),r=new L,i=M.smoothstep;return ei({growth:f,arms:ti,shape:(a,o)=>{let s=Math.exp(-((a/.13)**2)),c=i(o,.35,1);return r.lerpColors(n,t,c).lerp(e,Math.min(1,s+.35*(1-i(a,.1,.45)))),{z:.09*s+.025*c*(1-a),color:r,alpha:Math.max(s,.16+.6*c)*(1-i(a,.62,1))}}})}function ai(e){let t=new Float32Array(ni*3),n=new Float32Array(ni*3),r=new Float32Array(ni),i=11,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff,o=()=>(a()+a()+a())/1.5-1,s=new L(`#ffd9a0`),c=new L(`#a9c4ff`),l=new L(`#ff9fb8`),d=new L;for(let e=0;e<ni;e++){let i=e%5==0,p=i?.16*Math.abs(o())+.005:.1+.88*a()**.8,m=e%7==0?1.3:.34,h=i?a()*Math.PI*2:dr(p,f)+e%ti*(Math.PI*2/ti)+o()*m;t.set([p*Math.cos(h),p*Math.sin(h),o()*(i?.09*Math.exp(-p*8):.018)+.02],e*3),d.lerpColors(s,c,i?0:u(p,.1,.5)),!i&&e%17==0&&d.copy(l),d.toArray(n,e*3),r[e]=.8+2.2*a()**5}let p=new I;p.setAttribute(`position`,new A(t,3)),p.setAttribute(`tint`,new A(n,3)),p.setAttribute(`size`,new A(r,1));let m=new T(p,new y({uniforms:e,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
      }`}));return m.frustumCulled=!1,m.renderOrder=1,m}function oi(){let e=new x,n=new x,r=new x;e.add(n),n.add(r);let a=new R({width:1.1,fill:.2,vertexColors:!0});a.depthWrite=!1;let c=new F(ii(),a),l={light:{value:1},pixels:{value:2}},d=ai(l),p=new cr,h=[];for(let e=0;e<=40;e++){let t=e/40*Math.PI*2;h.push(.03*Math.cos(t),.03*Math.sin(t),0)}let g=new K(h,`#ffffff`,2);g.mesh.position.set(J.r*Math.cos(J.a),J.r*Math.sin(J.a),.03),g.mesh.renderOrder=4,r.add(c,d,p.mesh,g.mesh);let _=new j;return{group:e,update(c,d,h){let v=t(c,i.toGalaxy,i.galaxy),y=t(c,i.toGalaxy+.5,i.galaxy-1.2),b=t(c,i.toPoint,i.point),x=1-u(b,.8,.97);if(e.visible=y>.001&&x>.001,!e.visible)return;a.show=y*x,a.light=s(1,.4,b),l.light.value=.8*y*x,l.pixels.value=1.5*Math.min(2,globalThis.devicePixelRatio||1)*s(1,.6,b);let S=Math.min(d.w*.44,d.h*.31)*Math.exp(3*(1-v)-4.4*b);r.scale.setScalar(S),r.rotation.z=-.05*(c-i.toGalaxy);let C=o(c,i.galaxy-1.5,i.galaxySpiral+.4,i.toPoint-.6,i.point-1);n.rotation.set(-.95*(1-C),0,0);let w=t(c,i.toGalaxy+2.2,i.galaxy),T=J.a+r.rotation.z;_.set(J.r*Math.cos(T),J.r*Math.sin(T),.03).multiplyScalar(-S*(1-w)),r.position.copy(_),e.position.z=-2.4*(1-v),g.show(1,o(c,i.galaxy-2.2,i.galaxy-1.2,i.galaxyDrawn-.8,i.galaxyDrawn));let E=s(h??m,f,t(c,i.galaxyRefit,i.galaxyRefitEnd));p.bend(E,f,dr(ri,f),ri,.03),p.show(t(c,i.galaxySpiral,i.galaxyDrawn),u(c,i.galaxySpiral,i.galaxySpiral+.3)*(1-t(c,i.toPoint-.8,i.toPoint+.4)))},dispose:()=>q(e)}}var Y=Math.PI*2,si=4.2,X=.95,ci=Math.exp(-d*Y),li=15,ui=.36*Y,di=e=>Math.exp(d*(e-X));function ea(){let e=[],t=[],n=[],r=[],i=new L(`#ffe2b8`),a=new L(`#e8a98c`),o=new L(`#8f7fc4`),s=new L;for(let c=0;c<=460;c++){let l=X-si*Y*(1-c/460),u=di(l),d=u*(1+ci)/2,f=u*(1-ci)/2;for(let u=0;u<=22;u++){let p=u/22*Math.PI,m=d+f*Math.cos(p);e.push(m*Math.cos(l),m*Math.sin(l),-f*1.15*Math.sin(p));let h=Math.sin(p);if(h<.5?s.lerpColors(i,a,h*2):s.lerpColors(a,o,(h-.5)*1.5),t.push(s.r,s.g,s.b),n.push((l-X)/Y*li*3,u/22*10),c<460&&u<22){let e=c*23+u,t=e+22+1;r.push(e,e+1,t,t,e+1,t+1)}}}let c=new I;return c.setAttribute(`position`,new v(e,3)),c.setAttribute(`color`,new v(t,3)),c.setAttribute(`grid`,new v(n,2)),c.setIndex(r),c.computeVertexNormals(),c}function ta(){let e=[],t=[],n=[],r=[],i=new L(`#ffe9c8`),a=new L(`#c98fa0`),o=new L,s=Math.floor((3.6*Y-ui)/(Y/li));for(let c=0;c<s;c++){let s=X-ui-c*Y/li,l=e.length/3;for(let c=0;c<=14;c++){let u=2*c/14-1;for(let d=0;d<=6;d++){let f=d/6,p=Math.sqrt(1-u*u),m=s-.34*((1-u*u)*(1-.5*f*f))-.1*(1-u),h=di(m),g=h*(1-ci)/2,_=h*(1+ci)/2+g*u;if(e.push(_*Math.cos(m),_*Math.sin(m),-g*1.15*p*f),o.lerpColors(i,a,f),t.push(o.r,o.g,o.b),n.push(c/14*6,f*3),c<14&&d<6){let e=l+c*7+d,t=e+6+1;r.push(e,e+1,t,t,e+1,t+1)}}}}let c=new I;return c.setAttribute(`position`,new v(e,3)),c.setAttribute(`color`,new v(t,3)),c.setAttribute(`grid`,new v(n,2)),c.setIndex(r),c.computeVertexNormals(),c}function na(){let e=new x,n=new x;e.add(n);let r=new R({width:1.3,fill:.15,vertexColors:!0}),a=new F(ea(),r);n.add(a,new F(ta(),r));let o=[];for(let e=0;e<=420;e++){let t=X-si*Y*(1-e/420);o.push(di(t)*Math.cos(t),di(t)*Math.sin(t),.002)}let c=new K(o,`#ffe6c2`,2.4),l=new cr;n.add(c.mesh,l.mesh),a.geometry.computeBoundingBox();let f=a.geometry.boundingBox,p=f.max.x-f.min.x,h=f.max.y-f.min.y,g=f.getCenter(new j);return{group:e,update(a,o,f){let _=t(a,i.toShell,i.shell),v=t(a,i.toShell+.4,i.shell-1.2),y=t(a,i.toStorm,i.storm),b=1-u(y,.85,.98);if(e.visible=v>.001&&b>.001,!e.visible)return;r.show=v*b,c.show(1,.55*v*(1-u(y,.2,.7)));let x=s(f??m,d,t(a,i.refit,i.refitEnd));l.bend(x,d,X,1,.02),l.show(t(a,i.spiral,i.spiralDrawn),u(a,i.spiral,i.spiral+.3)*(1-t(a,i.toStorm-.6,i.toStorm+.6)));let S=Math.min(o.w*.82/p,o.h*.56/h)*Math.exp(3.2*(1-_)-4*y);n.scale.setScalar(S),n.rotation.z=-1.5*(1-_)-1.2*y;let C=t(a,i.toShell+2.4,i.shell)*(1-t(a,i.toStorm,i.storm-1.5));n.position.set(-g.x*S*C,-g.y*S*C,-.05);let w=1-t(a,i.spiral-.5,i.spiral+.5);e.rotation.set(-.16*_*w,.42*_*w,0)},dispose:()=>q(e)}}var ra=[[-6,36,10,37,11,33,20,31,25,32,32,31,34,28,37,21,43,12,51,12,47,4,41,-2,39,-7,41,-15,35,-20,35,-24,32,-29,27,-34,18,-34,15,-27,12,-17,14,-11,9,-1,9,4,5,6,-4,5,-8,4,-13,8,-17,14,-17,21,-13,28,-9,32],[49,-12,50,-16,47,-25,44,-25,44,-20,44,-16],[-9,37,-9,43,-2,43,-1,46,-5,48,2,51,8,54,8,57,10,58,11,54,20,54,24,58,30,60,22,60,25,65,21,65,17,61,18,59,13,55,11,59,6,58,5,62,14,68,25,71,40,67,44,66,44,68,60,69,70,73,80,73,104,77,113,74,140,73,160,70,179,69,179,65,177,62,165,60,162,56,157,51,156,57,160,61,155,59,142,59,135,54,141,52,138,46,131,43,127,39,129,36,126,34,126,38,122,40,118,39,122,37,119,35,122,31,120,26,114,22,108,21,106,18,109,13,105,9,102,13,100,13,100,8,104,1,101,3,98,9,98,16,94,16,92,22,87,21,80,15,80,11,77,8,73,17,72,21,67,25,57,26,52,28,48,30,51,25,56,25,60,22,55,17,45,13,43,14,39,21,35,28,35,33,36,37,30,36,27,38,29,41,36,42,41,42,37,46,33,46,28,43,24,41,23,37,20,40,14,45,13,43,18,40,16,38,12,42,9,44,4,43,0,40,-2,37],[-5,50,1,51,0,54,-2,57,-5,58,-4,54],[131,32,136,34,140,36,142,40,140,41,137,37,131,34],[80,9,82,7,80,6],[95,5,104,-2,106,-6,101,-2],[105,-6,114,-7,114,-9,106,-7],[109,1,114,5,118,6,118,1,116,-4,110,-2],[131,-1,141,-3,147,-6,150,-10,143,-9,138,-8,133,-4],[114,-22,122,-18,129,-15,137,-12,136,-15,140,-17,142,-11,146,-19,153,-26,150,-37,144,-39,138,-35,131,-32,124,-33,115,-34],[173,-35,178,-38,171,-46,167,-46,173,-40],[-80,-2,-78,8,-72,12,-62,10,-50,1,-35,-6,-39,-17,-48,-27,-57,-37,-65,-43,-69,-52,-74,-52,-73,-38,-70,-18,-76,-14,-81,-6],[-168,66,-156,71,-125,70,-95,69,-82,68,-94,60,-82,52,-78,62,-65,59,-56,52,-66,45,-75,38,-81,31,-81,25,-84,30,-97,27,-95,18,-88,21,-83,10,-78,8,-86,12,-105,20,-113,30,-118,34,-124,42,-124,48,-140,60,-158,57,-166,61],[-55,82,-20,82,-20,73,-43,60,-53,67,-60,76],[-180,-78,-150,-76,-100,-73,-70,-72,-58,-64,-62,-74,-30,-78,0,-70,40,-69,90,-66,140,-66,170,-71,180,-78]],ia=Math.PI/180;function aa(e,t,n=1){let r=Math.cos(t*ia)*n;return[r*Math.sin(e*ia),Math.sin(t*ia)*n,r*Math.cos(e*ia)]}function oa(e,t){return t<-78||ra.some(n=>{let r=!1,i=n.length/2;for(let a=0,o=i-1;a<i;o=a++){let i=n[2*a],s=n[2*a+1],c=n[2*o],l=n[2*o+1];s>t!=l>t&&e<(c-i)*(t-s)/(l-s)+i&&(r=!r)}return r})}function sa(e){return ra.map(t=>{let n=[],r=t.length/2;for(let i=0;i<r;i++){let a=(i+1)%r,[o,s,c,l]=[t[2*i],t[2*i+1],t[2*a],t[2*a+1]],u=Math.abs(c-o)>180?1:Math.max(1,Math.ceil(Math.hypot(c-o,l-s)/2));for(let t=0;t<u;t++)n.push(...aa(o+(c-o)*t/u,s+(l-s)*t/u,e))}return n.push(n[0],n[1],n[2]),n})}var ca=.19,Z={lon:68,lat:-18},la={lon:40,lat:0},ua=.92,da=9e3,Q=Math.PI/180;function eo(){let e=new L(`#5f8fc4`),t=new L(`#e6f0ff`),n=new L,r=M.smoothstep;return ei({growth:c,arms:3,shape:(i,a,o)=>{let s=.5+.25*Math.sin(o*7+i*19)+.25*Math.sin(o*11-i*31),c=r(a+.22*(s-.5),.3,.8),l=1-r(i,.12,.42),u=r(i,.035,.075),d=Math.max(c,l)*u*(1-r(i,.6+.3*a,1)),f=Math.exp(-(((i-.095)/.05)**2));return{z:Math.sqrt(1/ca**2-i*i)-1/ca+.012+(.05*d+.05*f)*u,color:n.lerpColors(e,t,d),alpha:d*.96}}})}function to(e){let t=[],n=Math.PI*(3-Math.sqrt(5)),r=new j,i=new j(0,0,1),a=new b,o=new j(1,1,1);for(let e=0;e<da;e++){let s=Math.asin(1-(2*e+1)/da)/Q,c=(e*n/Q%360+540)%360-180;oa(c,s)&&(r.set(...aa(c,s)),a.setFromUnitVectors(i,r),t.push(new le().compose(r.multiplyScalar(1.003),a,o)))}let s=new ee(new ne(.007,10),e,t.length);return t.forEach((e,t)=>s.setMatrixAt(t,e)),s.frustumCulled=!1,s}function no(){let e=new x,n=new x;e.add(n);let r=new _(1,144,96),a=r.attributes.uv;r.setAttribute(`grid`,new v(Array.from({length:a.count},(e,t)=>[a.getX(t)*36,a.getY(t)*18]).flat(),2));let o=new R({width:1,fill:.03,color:`#2c5f9e`,glass:!0,side:1});o.light=.75,o.depthWrite=!1;let l=new N({colorWrite:!1}),d=new R({width:1.1,fill:.03,color:`#3a78bd`,glass:!0,side:0}),f=[o,l,d].map((e,t)=>{let n=new F(r,e);return n.frustumCulled=!1,n.renderOrder=1+t*.1,e.transparent=!0,n}),p=new N({color:`#a9d66f`,transparent:!0,depthWrite:!1}),h=to(p);h.renderOrder=2,n.add(...f,h);let g=sa(1.003).map(e=>new K(e,`#f2dfa8`,1.5));g.forEach(e=>{e.mesh.renderOrder=2,n.add(e.mesh)});let y=new x;y.position.set(...aa(Z.lon,Z.lat)),y.rotation.set(-Z.lat*Q,Z.lon*Q,0,`YXZ`),y.scale.setScalar(ca),n.add(y);let b=new x;y.add(b);let S=new R({width:1.2,fill:.2,vertexColors:!0}),C=new F(eo(),S);C.renderOrder=3;let w=new cr;return b.add(C,w.mesh),{group:e,update(r,a,l){let f=t(r,i.toStorm,i.storm),h=t(r,i.toStorm+.3,i.storm-1.4),_=t(r,i.toEarth,i.earth),v=t(r,i.toGalaxy,i.galaxy),y=1-u(v,.9,.99);if(e.visible=h>.001&&y>.001,!e.visible)return;d.show=o.show=S.show=h*y,p.opacity=.42*h*y,g.forEach(e=>e.show(1,.7*h*y));let x=Math.min(a.w*.42,a.h*.29)/ca,C=x*(Math.min(a.w*.38,a.h*.265)/x)**_*Math.exp(2.4*(1-f)-4.6*v);n.scale.setScalar(C),n.position.z=-C*(1-_)-2.4*(1-f);let T=s(Z.lon,la.lon,_)-24*t(r,i.earth-1,i.galaxy),E=s(Z.lat,la.lat,_);n.rotation.set(E*Q,-T*Q,0),b.rotation.z=-.22*(r-i.toStorm);let D=s(l??m,c,t(r,i.stormRefit,i.stormRefitEnd));w.bend(D,c,dr(ua,c),ua,.08),w.show(t(r,i.stormSpiral,i.stormDrawn),u(r,i.stormSpiral,i.stormSpiral+.3)*(1-t(r,i.toEarth-.6,i.toEarth+.6))),e.rotation.x=-.5*(1-t(r,i.storm-2,i.stormSpiral+.3))*f},dispose:()=>q(e)}}var $=520,ro=34,io=21,ao=Math.PI*(3-Math.sqrt(5)),oo=e=>Math.min(e.w*.25,e.h*.178),so=1.7,co=e=>oo(e)*so;function lo(e){let t=e=>e*ao%(Math.PI*2),n=Array.from({length:e},(e,t)=>t).sort((e,n)=>t(e)-t(n)),r=[];return n.forEach((e,t)=>{r[e]=t}),r}function uo(e,t){let n=[],r=[],i=[],a=[],o=new L(e),s=new L(t),c=new L;for(let e=0;e<=18;e++){let t=e/18,l=.018+.15*Math.sin(Math.PI*t**.8)**.75*(1-.25*t);for(let u=0;u<=8;u++){let d=2*u/8-1,f=Math.cos(d*Math.PI*3);if(n.push(d*l,t,.2*Math.sin(t*2.5)*t+d*d*.05+f*.008),c.lerpColors(o,s,Math.min(1,t*1.5)).multiplyScalar(.86+.14*f),r.push(c.r,c.g,c.b),i.push(u/8*4,t*9),e<18&&u<8){let t=e*9+u,n=t+8+1;a.push(t,t+1,n,n,t+1,n+1)}}}let l=new I;return l.setAttribute(`position`,new v(n,3)),l.setAttribute(`color`,new v(r,3)),l.setAttribute(`grid`,new v(i,2)),l.setIndex(a),l.computeVertexNormals(),l}function es(){let e=new x,n=new x;e.add(n);let r=new D([[.001,.62],[.16,.5],[.34,.22],[.42,-.1],[.3,-.4],[.001,-.5]].map(([e,t])=>new et(e,t)),12).rotateX(Math.PI/2),a=r.attributes.uv;r.setAttribute(`grid`,new v(Array.from({length:a.count},(e,t)=>[a.getX(t)*6,a.getY(t)*2.5]).flat(),2));let c=new R({width:1.1,fill:.16}),l=new ee(r,c,$);l.instanceColor=new C(new Float32Array($*3),3);let d=new R({width:1.3,fill:.15,vertexColors:!0}),f=new ee(uo(`#ff7a1a`,`#ffc83a`),d,ro),m=new ee(uo(`#3f9a58`,`#a5e070`),d,io),g=new F(new ne(1,64),new N({color:`#070504`}));g.position.z=-.03,n.add(g),[l,f,m].forEach(e=>{e.frustumCulled=!1,n.add(e)});let _={21:lo(21),34:lo(34)},y=new L(`#b5e06a`),S=new L(`#e08a3a`),w=new L(`#ffc45c`),T={21:[`#ffc45c`,`#4fc3d9`,`#f3ead8`].map(e=>new L(e)),34:[`#ffc45c`,`#4fc3d9`].map(e=>new L(e))},E=new le,O=new L,k=new L(`#4a3626`),A=new j,te=new j,M=new b,re=new ie,ae=(e,t,n)=>e.setMatrixAt(t,E.compose(A,M.setFromEuler(re),te.setScalar(Math.max(1e-5,n)))),{beads:oe}=h($),P=new L(`#ffe9bf`),se=Math.PI*2,I=Array.from({length:$},(e,t)=>{let n=$-t,r=(n-1)/519,i=oe[n-1],a=t*ao-i.a;return{age:n,u:r,from:i,r:Math.sqrt(n/$),way:a-Math.round(a/se)*se}});function ce(e){let n=e<i.arms34-.3?21:34,r=n===21?i.arms21:i.arms34,a=n===21?o(e,r-.7,r,i.arms34-.9,i.arms34-.3):o(e,r-.3,r+.2,i.armsEnd-.7,i.armsEnd),c=p(e,r,n);for(let r=0;r<$;r++){let{age:o,u:d,from:f,r:p,way:m}=I[r],h=t(e,i.seeds+.5*d,i.seeds+.6+.5*d),g=t(e,i.seeds+.9+1.4*d,i.seeds+3.9+1.4*d),v=s(f.r*so,p,g),b=f.a+m*g;if(A.set(v*Math.cos(b),v*Math.sin(b),g*(.13*(1-p*p)-.1*Math.exp(-p*p*22))),re.set(0,0,b),ae(l,r,h*s(.03,.082*u(o,0,9)*(.72+.28*p),g)),p<.55?O.lerpColors(y,S,p/.55):O.lerpColors(S,w,(p-.55)/.45),O.lerp(P,1-g),a>0){let e=_[n][r%n],t=e<c?T[n][e%T[n].length]:k;O.lerp(t,a*.92)}l.setColorAt(r,O)}l.instanceMatrix.needsUpdate=!0,l.instanceColor.needsUpdate=!0}function ue(e,n,r,a,o,c){for(let l=0;l<r;l++){let u=c+l*13%r/r*1.4,d=t(n,i.petals+u,i.petalsEnd-1.6+u),f=(l+(e===m?.5:0))/r*Math.PI*2,p=Math.sin(l*12.9898)*.5;A.set(.9*Math.cos(f),.9*Math.sin(f),o+l%2*.03),re.set(s(1.35,.1+p*.12,d),0,f-Math.PI/2+p*.06,`ZXY`),ae(e,l,a*(.92+p*.14)*d)}e.instanceMatrix.needsUpdate=!0}return{group:e,update(r,a){let l=t(r,i.toShell,i.shell);if(e.visible=r>i.seeds&&l<.999,!e.visible)return;ce(r),ue(f,r,ro,.8,-.02,0),ue(m,r,io,.88,-.1,.2);let u=o(r,i.arms21-.8,i.arms21,i.armsEnd-.6,i.armsEnd+.4);g.scale.setScalar(Math.max(1e-4,.97*Math.sqrt(t(r,i.seeds+3,i.seedsEnd-.4))));let p=1-t(r,i.seeds+1.5,i.seeds+4);c.fill=Math.max(s(.16,.75,u),p),d.light=s(1,.75,u),n.scale.setScalar(oo(a)*Math.exp(-3.6*l));let h=o(r,i.seeds+2.5,i.petalsEnd-1,i.arms21-1.2,i.arms21);n.rotation.set(-.85*h,0,.25*h)},dispose:()=>q(e)}}var ts=new L(`#d9a953`),ns=new L(`#ffe9bf`).multiplyScalar(1.25),rs=24;function is(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);n.font=`400 150px "Source Serif 4 Variable", Georgia, serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`#f2dcb0`,n.fillText(e,128,138);let r=new te(t);return r.colorSpace=w,r.anisotropy=4,r}function as(e){let t=[];for(let n=1;n<e;n++)t.push(n,0,0,n,e,0,0,n,0,e,n,0);return new I().setAttribute(`position`,new v(t,3))}function os(){let n=new x,o=new x;n.add(o);let{squares:c,boxes:l}=r(),[d,f]=e(),{reach:p}=h(2),m=c.map(e=>{let{x0:t,y0:n,x1:r,y1:i,side:a}=e,c=[[t,n],[r,n],[r,i],[t,i],[t,n]],l=[];for(let e=0;e<4;e++)for(let t=0;t<rs;t++){let n=t/rs;l.push(s(c[e][0],c[e+1][0],n),s(c[e][1],c[e+1][1],n),0)}l.push(t,n,0);let u=new K(l,ts,1.7),d=[];for(let t=0;t<=72;t++){let n=e.start+t/72*(Math.PI/2);d.push(e.cx+a*Math.cos(n),e.cy+a*Math.sin(n),0)}let f=new K(d,ns,4);f.mesh.renderOrder=3;let p=new F(new ae(a,a),new N({color:`#16335c`,transparent:!0,depthWrite:!1}));p.position.set((t+r)/2,(n+i)/2,0),p.renderOrder=-1;let m=new re(as(a),new se({color:`#5d86c4`,transparent:!0,depthWrite:!1}));m.position.set(t,n,0);let h=new F(new ae(a*.46,a*.46),new N({map:is(String(a)),transparent:!0,depthWrite:!1}));return h.position.set(p.position.x+(e.cx-p.position.x)*.3,p.position.y+(e.cy-p.position.y)*.3,0),h.renderOrder=2,o.add(p,m,u.mesh,f.mesh,h),{frame:u,curve:f,fill:p,grid:m,label:h}});return{group:n,update(e,r){let c=a(e),h=1-t(e,i.seeds,i.seeds+1),_=1-t(e,i.toSpiral+.3,i.seeds-.1);if(n.visible=c>0&&h>.001,!n.visible)return;m.forEach(({frame:e,curve:n,fill:r,grid:i,label:a},o)=>{let l=c-o,d=u(l,.4,1.2),f=s(1,.8,u(l,1.5,4));e.show(t(l,0,.75),.9*f*_),n.show(u(l,.15,1.1),h),r.material.opacity=.6*d*_,i.material.opacity=.42*d*f*_,a.material.opacity=d*f*_,r.visible=i.visible=a.visible=d*_>.001});let v=Math.max(0,Math.min(l.length-1,c-.45)),y=t(v%1,0,1),b=l[Math.floor(v)],x=l[Math.min(l.length-1,Math.floor(v)+1)],S=e=>Math.min(r.w*.8/(e.x1-e.x0),r.h*.54/(e.y1-e.y0)),C=S(b)*(S(x)/S(b))**y,w=s(b.x0+b.x1,x.x0+x.x1,y)/2,T=s(b.y0+b.y1,x.y0+x.y1,y)/2;C*=s(.45,1,t(c,0,3));let E=t(e,i.toSpiral,i.seeds);C*=(co(r)/p/C)**E,w=s(w,d,E),T=s(T,f,E);let D=.5*(1-t(c,0,g.length));o.scale.setScalar(C),o.rotation.z=D,o.position.set(-C*(w*Math.cos(D)-T*Math.sin(D)),-C*(w*Math.sin(D)+T*Math.cos(D)),0)},dispose:()=>q(n)}}async function ss(){return await document.fonts?.load(`150px "Source Serif 4 Variable"`,`0123456789`).catch(()=>{}),new ut(l,[ur(),os(),es(),na(),no(),oi()])}export{ss as createFilm};