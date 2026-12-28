import{c as e,d as t,f as n,i as r,l as i,n as a,o,r as s,s as c,t as l,u}from"./pointToGalaxy-CZHcnXru.js";import{Bn as d,F as f,Fn as p,Ft as m,H as h,J as g,K as _,Mn as v,Nt as y,Pn as b,Q as x,Qn as S,Y as C,Z as w,a as T,c as E,cr as D,d as ee,dt as O,ht as k,it as A,j as te,jt as ne,kt as re,lr as j,mt as M,nt as ie,o as N,p as P,pr as ae,pt as oe,q as se,r as F,sr as ce,tt as le,zn as ue}from"./three-core-BK8WO7nj.js";import{n as de,r as et}from"./three-renderer-DDKGYH5D.js";var tt=`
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
`,nt=`
  varying vec2 vGrid;
  varying vec3 vNormalView;
  varying vec3 vToEye;
  varying vec3 vTint;
  varying float vAlpha;
  uniform float uShow;
  uniform float uLight;
  uniform float uFill;
  uniform float uWidth;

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
    gl_FragColor = vec4(col * uLight, vAlpha * uShow);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,I=class extends p{constructor(e){super({vertexShader:tt,fragmentShader:nt,uniforms:{uColor:{value:new P(e.color??`#ffffff`)},uShow:{value:1},uLight:{value:1},uFill:{value:e.fill},uWidth:{value:e.width}},vertexColors:e.vertexColors??!1,side:2,transparent:!0})}set show(e){this.uniforms.uShow.value=e}set light(e){this.uniforms.uLight.value=e}set fill(e){this.uniforms.uFill.value=e}};function rt(){let e=new M(new ne(2,2),new p({vertexShader:`varying vec2 vAt; void main() { vAt = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }`,fragmentShader:`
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
    `,uniforms:{uAspect:{value:1},uCenter:{value:new ce(0,.18)},uTone:{value:new P}},depthTest:!1,depthWrite:!1}));return e.frustumCulled=!1,e.renderOrder=-100,e}var it=12,at=1.1,ot=class{constructor(e,t){this.film=e,this.parts=t,this.scene=new b,this.camera=new re(30,1,.1,80),this.world=new h,this.backdrop=rt(),this.view={w:1,h:1},this.time=0,this.playing=!1,this.yaw=0,this.pitch=0,this.scene.background=new P(329484),this.tones=e.moods.map(e=>({from:e.from,color:new P(e.color)})),this.scene.add(this.backdrop,this.world),t.forEach(e=>this.world.add(e.group)),this.camera.position.z=it}get isPlaying(){return this.playing}resize(e,t){this.camera.aspect=e/t,this.backdrop.material.uniforms.uAspect.value=this.camera.aspect,this.view.h=24*Math.tan(O.degToRad(this.camera.fov/2)),this.view.w=this.view.h*this.camera.aspect,this.camera.updateProjectionMatrix();let n=t<=480&&e>t;this.world.position.set(n?this.view.w*.2:0,this.view.h*(n?.12:.09),0),this.backdrop.material.uniforms.uCenter.value.set(n?.4:0,.18),n&&(this.view.w*=.6)}play(e){e&&this.time>=this.film.duration&&(this.time=0),this.playing=e}seek(e){this.time=O.clamp(e,0,this.film.duration)}turn(e,t){this.yaw=O.clamp(this.yaw+e,-1.1,at),this.pitch=O.clamp(this.pitch+t,-1.1,at)}update(e){this.playing&&(this.time=Math.min(this.film.duration,this.time+e),this.yaw=O.damp(this.yaw,0,2.5,e),this.pitch=O.damp(this.pitch,0,2.5,e),this.time>=this.film.duration&&(this.playing=!1)),this.world.rotation.set(this.pitch,this.yaw,0);let t=this.backdrop.material.uniforms.uTone.value;t.copy(this.tones[0].color);for(let e of this.tones)t.lerp(e.color,i(this.time,e.from,e.from+3));return this.parts.forEach(e=>e.update(this.time,this.view)),this.onTime?.(this.time,this.playing),this.playing}get glow(){return c(.34,.24,i(this.time,19,24))}dispose(){this.parts.forEach(e=>e.dispose()),this.backdrop.geometry.dispose(),this.backdrop.material.dispose(),this.scene.clear()}},st=new F,ct=new D,lt=class extends se{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new f([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new f([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new g(t,6,1);return this.setAttribute(`instanceStart`,new w(n,3,0)),this.setAttribute(`instanceEnd`,new w(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new g(t,6,1);return this.setAttribute(`instanceColorStart`,new w(n,3,0)),this.setAttribute(`instanceColorEnd`,new w(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new ae(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new F);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),st.setFromBufferAttribute(t),this.boundingBox.union(st))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ue),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)ct.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(ct)),ct.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(ct));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}};et.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ce},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},de.line={uniforms:S.merge([et.common,et.fog,et.line]),vertexShader:`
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
		`};var ut=class extends p{constructor(e){super({type:`LineMaterial`,uniforms:S.clone(de.line.uniforms),vertexShader:de.line.vertexShader,fragmentShader:de.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},dt=new j,en=new D,tn=new D,L=new j,R=new j,z=new j,nn=new D,rn=new oe,B=new le,an=new D,V=new F,on=new ue,H=new j,U,W;function sn(e,t,n){return H.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),H.multiplyScalar(1/H.w),H.x=W/n.width,H.y=W/n.height,H.applyMatrix4(e.projectionMatrixInverse),H.multiplyScalar(1/H.w),Math.abs(Math.max(H.x,H.y))}function cn(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){B.start.fromBufferAttribute(i,r),B.end.fromBufferAttribute(a,r),B.applyMatrix4(n);let o=new D,s=new D;U.distanceSqToSegment(B.start,B.end,s,o),s.distanceTo(o)<W*.5&&t.push({point:s,pointOnLine:o,distance:U.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function ln(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;U.at(1,z),z.w=1,z.applyMatrix4(t.matrixWorldInverse),z.applyMatrix4(r),z.multiplyScalar(1/z.w),z.x*=i.x/2,z.y*=i.y/2,z.z=0,nn.copy(z),rn.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(L.fromBufferAttribute(s,t),R.fromBufferAttribute(c,t),L.w=1,R.w=1,L.applyMatrix4(rn),R.applyMatrix4(rn),L.z>u&&R.z>u)continue;if(L.z>u){let e=L.z-R.z,t=(L.z-u)/e;L.lerp(R,t)}else if(R.z>u){let e=R.z-L.z,t=(R.z-u)/e;R.lerp(L,t)}L.applyMatrix4(r),R.applyMatrix4(r),L.multiplyScalar(1/L.w),R.multiplyScalar(1/R.w),L.x*=i.x/2,L.y*=i.y/2,R.x*=i.x/2,R.y*=i.y/2,B.start.copy(L),B.start.z=0,B.end.copy(R),B.end.z=0;let o=B.closestPointToPointParameter(nn,!0);B.at(o,an);let l=O.lerp(L.z,R.z,o),d=l>=-1&&l<=1,f=nn.distanceTo(an)<W*.5;if(d&&f){B.start.fromBufferAttribute(s,t),B.end.fromBufferAttribute(c,t),B.start.applyMatrix4(a),B.end.applyMatrix4(a);let r=new D,i=new D;U.distanceSqToSegment(B.start,B.end,i,r),n.push({point:i,pointOnLine:r,distance:U.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}var un=class extends M{constructor(e=new lt,t=new ut({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)en.fromBufferAttribute(t,e),tn.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+en.distanceTo(tn);let i=new g(r,2,1);return e.setAttribute(`instanceDistanceStart`,new w(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new w(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;U=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material,c,l;W=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),on.copy(o.boundingSphere).applyMatrix4(a),c=n?W*.5:sn(r,Math.max(r.near,on.distanceToPoint(U.origin)),s.resolution),on.radius+=c,U.intersectsSphere(on)!==!1&&(o.boundingBox===null&&o.computeBoundingBox(),V.copy(o.boundingBox).applyMatrix4(a),l=n?W*.5:sn(r,Math.max(r.near,V.distanceToPoint(U.origin)),s.resolution),V.expandByScalar(l),U.intersectsBox(V)!==!1&&(n?cn(this,t):ln(this,r,t)))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(dt),this.material.uniforms.resolution.value.set(dt.z,dt.w))}},dn=class extends lt{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setColors(n),this}setFromPoints(e){let t=e.length-1,n=new Float32Array(6*t);for(let r=0;r<t;r++)n[6*r]=e[r].x,n[6*r+1]=e[r].y,n[6*r+2]=e[r].z||0,n[6*r+3]=e[r+1].x,n[6*r+4]=e[r+1].y,n[6*r+5]=e[r+1].z||0;return super.setPositions(n),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},er=class extends un{constructor(e=new dn,t=new ut({color:Math.random()*0xffffff})){super(e,t),this.isLine2=!0,this.type=`Line2`}},G=class{constructor(e,t,n){this.segments=e.length/3-1,this.material=new ut({color:t,linewidth:n,transparent:!0,depthWrite:!1}),this.mesh=new er(new dn().setPositions(e),this.material),this.mesh.frustumCulled=!1}show(e,t){let n=Math.ceil(this.segments*e);this.mesh.visible=n>0&&t>.004,this.mesh.geometry.instanceCount=n,this.material.opacity=t}move(e){let t=this.mesh.geometry.attributes.instanceStart,n=t.data.array;for(let t=0;t<this.segments;t++)n.set(e(t,this.segments),t*6),n.set(e(t+1,this.segments),t*6+3);t.data.needsUpdate=!0}},tr=class e{static{this.SPAN=2.6*Math.PI*2}constructor(){this.line=new G(Array(783).fill(0),new P(`#ff9a1a`).multiplyScalar(1.9),5),this.mesh=this.line.mesh,this.mesh.renderOrder=5,this.mesh.material.depthTest=!1}bend(t,n,r,i){this.line.move((a,o)=>{let s=e.SPAN*(a/o),c=r*Math.exp(-t*s);return[c*Math.cos(n-s),c*Math.sin(n-s),i]})}show(e,t){this.line.show(e,t)}};function K(e){e.traverse(e=>{let t=e;t.geometry?.dispose(),e.isInstancedMesh&&e.dispose(),(t.material?[t.material].flat():[]).forEach(e=>{e.map?.dispose(),e.dispose()})})}var nr=420;function rr(){let t=new h,n=new Float32Array(nr*3),r=new Float32Array(nr*2),a=7,o=()=>(a=a*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<nr;e++){let t=o()*Math.PI*2;n.set([Math.cos(t),Math.sin(t),o()],e*3),r.set([.5+o()**4*2.4,o()],e*2)}let s=new N;s.setAttribute(`position`,new T(n,3)),s.setAttribute(`look`,new T(r,2));let c={zoom:{value:0},scale:{value:1},light:{value:1}},u=new y(s,new p({uniforms:c,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}));u.frustumCulled=!1,u.renderOrder=-10;let f=new M(new d(1,24,16),new k({color:new P(3,2.7,2.1)}));return t.add(u,f),{group:t,update(t){c.zoom.value=4*i(t,l.squares,l.squaresEnd)+3.2*(i(t,l.toShell,l.shell)+i(t,l.toStorm,l.storm)+i(t,l.toEarth,l.earth)+i(t,l.toGalaxy,l.galaxy)+i(t,l.toPoint,l.point))+t*.012,c.scale.value=Math.min(2,window.devicePixelRatio||1);let n=e(t,.2,1.8,l.squares,l.squares+2.4)+i(t,l.point-1.6,l.point);f.visible=n>.001,f.scale.setScalar(Math.max(1e-4,.055*n*(1+.08*Math.sin(t*3))))},dispose:()=>K(t)}}var ir=(e,t)=>Math.log(e)/t;function ar({growth:e,arms:t,shape:n}){let r=Math.log(.02),i=[],a=[],o=[],s=[];for(let c=0;c<=120;c++){let l=r*(1-c/120),u=Math.exp(l);for(let r=0;r<=240;r++){let d=r/240*Math.PI*2,f=d-l/e,{z:p,color:m,alpha:h}=n(u,.5+.5*Math.cos(t*f),f);if(i.push(u*Math.cos(d),u*Math.sin(d),p),a.push(m.r,m.g,m.b,h),o.push(f/(Math.PI*2)*36,l*7),c<120&&r<240){let e=c*241+r,t=e+240+1;s.push(e,t,e+1,t,t+1,e+1)}}}let c=new N;return c.setAttribute(`position`,new f(i,3)),c.setAttribute(`color`,new f(a,4)),c.setAttribute(`grid`,new f(o,2)),c.setIndex(s),c.computeVertexNormals(),c}var q=.23,or=2,sr=7e3,cr=.94,J={r:.56,a:ir(.56,q)+.35};function lr(){let e=new P(`#ffdca0`),t=new P(`#7f9dff`),n=new P(`#4a4f9a`),r=new P,i=O.smoothstep;return ar({growth:q,arms:or,shape:(a,o)=>{let s=Math.exp(-((a/.13)**2)),c=i(o,.35,1);return r.lerpColors(n,t,c).lerp(e,Math.min(1,s+.35*(1-i(a,.1,.45)))),{z:.09*s+.025*c*(1-a),color:r,alpha:Math.max(s,.16+.6*c)*(1-i(a,.62,1))}}})}function ur(e){let t=new Float32Array(sr*3),n=new Float32Array(sr*3),r=new Float32Array(sr),i=11,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff,s=()=>(a()+a()+a())/1.5-1,c=new P(`#ffd9a0`),l=new P(`#a9c4ff`),u=new P(`#ff9fb8`),d=new P;for(let e=0;e<sr;e++){let i=e%5==0,f=i?.16*Math.abs(s())+.005:.1+.88*a()**.8,p=e%7==0?1.3:.34,m=i?a()*Math.PI*2:ir(f,q)+e%or*(Math.PI*2/or)+s()*p;t.set([f*Math.cos(m),f*Math.sin(m),s()*(i?.09*Math.exp(-f*8):.018)+.02],e*3),d.lerpColors(c,l,i?0:o(f,.1,.5)),!i&&e%17==0&&d.copy(u),d.toArray(n,e*3),r[e]=.8+2.2*a()**5}let f=new N;f.setAttribute(`position`,new T(t,3)),f.setAttribute(`tint`,new T(n,3)),f.setAttribute(`size`,new T(r,1));let m=new y(f,new p({uniforms:e,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
      }`}));return m.frustumCulled=!1,m.renderOrder=1,m}function dr(){let t=new h,n=new h,r=new h;t.add(n),n.add(r);let a=new I({width:1.1,fill:.2,vertexColors:!0});a.depthWrite=!1;let s=new M(lr(),a),d={light:{value:1},pixels:{value:2}},f=ur(d),p=new tr,m=[];for(let e=0;e<=40;e++){let t=e/40*Math.PI*2;m.push(.03*Math.cos(t),.03*Math.sin(t),0)}let g=new G(m,`#ffffff`,2);g.mesh.position.set(J.r*Math.cos(J.a),J.r*Math.sin(J.a),.03),g.mesh.renderOrder=4,r.add(s,f,p.mesh,g.mesh);let _=new D;return{group:t,update(s,f){let m=i(s,l.toGalaxy,l.galaxy),h=i(s,l.toGalaxy+.5,l.galaxy-1.2),v=i(s,l.toPoint,l.point),y=1-o(v,.8,.97);if(t.visible=h>.001&&y>.001,!t.visible)return;a.show=h*y,a.light=c(1,.4,v),d.light.value=.8*h*y,d.pixels.value=1.5*Math.min(2,globalThis.devicePixelRatio||1)*c(1,.6,v);let b=Math.min(f.w*.44,f.h*.31)*Math.exp(3*(1-m)-4.4*v);r.scale.setScalar(b),r.rotation.z=-.05*(s-l.toGalaxy);let x=e(s,l.galaxy-1.5,l.galaxySpiral+.4,l.toPoint-.6,l.point-1);n.rotation.set(-.95*(1-x),0,0);let S=i(s,l.toGalaxy+2.2,l.galaxy),C=J.a+r.rotation.z;_.set(J.r*Math.cos(C),J.r*Math.sin(C),.03).multiplyScalar(-b*(1-S)),r.position.copy(_),t.position.z=-2.4*(1-m),g.show(1,e(s,l.galaxy-2.2,l.galaxy-1.2,l.galaxyDrawn-.8,l.galaxyDrawn));let w=c(u,q,i(s,l.galaxyRefit,l.galaxyRefitEnd));p.bend(w,ir(cr,q),cr,.03),p.show(i(s,l.galaxySpiral,l.galaxyDrawn),o(s,l.galaxySpiral,l.galaxySpiral+.3)*(1-i(s,l.toPoint-.8,l.toPoint+.4)))},dispose:()=>K(t)}}var ei=.176,Y=Math.PI*2,ti=4.2,X=.95,ni=Math.exp(-.176*Y),ri=15,ii=.36*Y,ai=e=>Math.exp(ei*(e-X));function oi(){let e=[],t=[],n=[],r=[],i=new P(`#ffe2b8`),a=new P(`#e8a98c`),o=new P(`#8f7fc4`),s=new P;for(let c=0;c<=460;c++){let l=X-ti*Y*(1-c/460),u=ai(l),d=u*(1+ni)/2,f=u*(1-ni)/2;for(let u=0;u<=22;u++){let p=u/22*Math.PI,m=d+f*Math.cos(p);e.push(m*Math.cos(l),m*Math.sin(l),-f*1.15*Math.sin(p));let h=Math.sin(p);if(h<.5?s.lerpColors(i,a,h*2):s.lerpColors(a,o,(h-.5)*1.5),t.push(s.r,s.g,s.b),n.push((l-X)/Y*ri*3,u/22*10),c<460&&u<22){let e=c*23+u,t=e+22+1;r.push(e,e+1,t,t,e+1,t+1)}}}let c=new N;return c.setAttribute(`position`,new f(e,3)),c.setAttribute(`color`,new f(t,3)),c.setAttribute(`grid`,new f(n,2)),c.setIndex(r),c.computeVertexNormals(),c}function si(){let e=[],t=[],n=[],r=[],i=new P(`#ffe9c8`),a=new P(`#c98fa0`),o=new P,s=Math.floor((3.6*Y-ii)/(Y/ri));for(let c=0;c<s;c++){let s=X-ii-c*Y/ri,l=e.length/3;for(let c=0;c<=14;c++){let u=2*c/14-1;for(let d=0;d<=6;d++){let f=d/6,p=Math.sqrt(1-u*u),m=s-.34*((1-u*u)*(1-.5*f*f))-.1*(1-u),h=ai(m),g=h*(1-ni)/2,_=h*(1+ni)/2+g*u;if(e.push(_*Math.cos(m),_*Math.sin(m),-g*1.15*p*f),o.lerpColors(i,a,f),t.push(o.r,o.g,o.b),n.push(c/14*6,f*3),c<14&&d<6){let e=l+c*7+d,t=e+6+1;r.push(e,e+1,t,t,e+1,t+1)}}}}let c=new N;return c.setAttribute(`position`,new f(e,3)),c.setAttribute(`color`,new f(t,3)),c.setAttribute(`grid`,new f(n,2)),c.setIndex(r),c.computeVertexNormals(),c}function ci(){let e=new h,t=new h;e.add(t);let n=new I({width:1.3,fill:.15,vertexColors:!0}),r=new M(oi(),n);t.add(r,new M(si(),n));let a=[];for(let e=0;e<=420;e++){let t=X-ti*Y*(1-e/420);a.push(ai(t)*Math.cos(t),ai(t)*Math.sin(t),.002)}let s=new G(a,`#ffe6c2`,2.4),d=new tr;t.add(s.mesh,d.mesh),r.geometry.computeBoundingBox();let f=r.geometry.boundingBox,p=f.max.x-f.min.x,m=f.max.y-f.min.y,g=f.getCenter(new D);return{group:e,update(r,a){let f=i(r,l.toShell,l.shell),h=i(r,l.toShell+.4,l.shell-1.2),_=i(r,l.toStorm,l.storm),v=1-o(_,.85,.98);if(e.visible=h>.001&&v>.001,!e.visible)return;n.show=h*v,s.show(1,.55*h*(1-o(_,.2,.7)));let y=c(u,ei,i(r,l.refit,l.refitEnd));d.bend(y,X,1,.02),d.show(i(r,l.spiral,l.spiralDrawn),o(r,l.spiral,l.spiral+.3)*(1-i(r,l.toStorm-.6,l.toStorm+.6)));let b=Math.min(a.w*.82/p,a.h*.56/m)*Math.exp(3.2*(1-f)-4*_);t.scale.setScalar(b),t.rotation.z=-1.5*(1-f)-1.2*_;let x=i(r,l.toShell+2.4,l.shell)*(1-i(r,l.toStorm,l.storm-1.5));t.position.set(-g.x*b*x,-g.y*b*x,-.05);let S=1-i(r,l.spiral-.5,l.spiral+.5);e.rotation.set(-.16*f*S,.42*f*S,0)},dispose:()=>K(e)}}var li=[[-6,36,10,37,11,33,20,31,25,32,32,31,34,28,37,21,43,12,51,12,47,4,41,-2,39,-7,41,-15,35,-20,35,-24,32,-29,27,-34,18,-34,15,-27,12,-17,14,-11,9,-1,9,4,5,6,-4,5,-8,4,-13,8,-17,14,-17,21,-13,28,-9,32],[49,-12,50,-16,47,-25,44,-25,44,-20,44,-16],[-9,37,-9,43,-2,43,-1,46,-5,48,2,51,8,54,8,57,10,58,11,54,20,54,24,58,30,60,22,60,25,65,21,65,17,61,18,59,13,55,11,59,6,58,5,62,14,68,25,71,40,67,44,66,44,68,60,69,70,73,80,73,104,77,113,74,140,73,160,70,179,69,179,65,177,62,165,60,162,56,157,51,156,57,160,61,155,59,142,59,135,54,141,52,138,46,131,43,127,39,129,36,126,34,126,38,122,40,118,39,122,37,119,35,122,31,120,26,114,22,108,21,106,18,109,13,105,9,102,13,100,13,100,8,104,1,101,3,98,9,98,16,94,16,92,22,87,21,80,15,80,11,77,8,73,17,72,21,67,25,57,26,52,28,48,30,51,25,56,25,60,22,55,17,45,13,43,14,39,21,35,28,35,33,36,37,30,36,27,38,29,41,36,42,41,42,37,46,33,46,28,43,24,41,23,37,20,40,14,45,13,43,18,40,16,38,12,42,9,44,4,43,0,40,-2,37],[-5,50,1,51,0,54,-2,57,-5,58,-4,54],[131,32,136,34,140,36,142,40,140,41,137,37,131,34],[80,9,82,7,80,6],[95,5,104,-2,106,-6,101,-2],[105,-6,114,-7,114,-9,106,-7],[109,1,114,5,118,6,118,1,116,-4,110,-2],[131,-1,141,-3,147,-6,150,-10,143,-9,138,-8,133,-4],[114,-22,122,-18,129,-15,137,-12,136,-15,140,-17,142,-11,146,-19,153,-26,150,-37,144,-39,138,-35,131,-32,124,-33,115,-34],[173,-35,178,-38,171,-46,167,-46,173,-40],[-80,-2,-78,8,-72,12,-62,10,-50,1,-35,-6,-39,-17,-48,-27,-57,-37,-65,-43,-69,-52,-74,-52,-73,-38,-70,-18,-76,-14,-81,-6],[-168,66,-156,71,-125,70,-95,69,-82,68,-94,60,-82,52,-78,62,-65,59,-56,52,-66,45,-75,38,-81,31,-81,25,-84,30,-97,27,-95,18,-88,21,-83,10,-78,8,-86,12,-105,20,-113,30,-118,34,-124,42,-124,48,-140,60,-158,57,-166,61],[-55,82,-20,82,-20,73,-43,60,-53,67,-60,76],[-180,-78,-150,-76,-100,-73,-70,-72,-58,-64,-62,-74,-30,-78,0,-70,40,-69,90,-66,140,-66,170,-71,180,-78]],ui=Math.PI/180;function di(e,t,n=1){let r=Math.cos(t*ui)*n;return[r*Math.sin(e*ui),Math.sin(t*ui)*n,r*Math.cos(e*ui)]}function ea(e,t){return t<-78||li.some(n=>{let r=!1,i=n.length/2;for(let a=0,o=i-1;a<i;o=a++){let i=n[2*a],s=n[2*a+1],c=n[2*o],l=n[2*o+1];s>t!=l>t&&e<(c-i)*(t-s)/(l-s)+i&&(r=!r)}return r})}function ta(e){return li.map(t=>{let n=[],r=t.length/2;for(let i=0;i<r;i++){let a=(i+1)%r,[o,s,c,l]=[t[2*i],t[2*i+1],t[2*a],t[2*a+1]],u=Math.abs(c-o)>180?1:Math.max(1,Math.ceil(Math.hypot(c-o,l-s)/2));for(let t=0;t<u;t++)n.push(...di(o+(c-o)*t/u,s+(l-s)*t/u,e))}return n.push(n[0],n[1],n[2]),n})}var na=.25,ra=.19,Z={lon:68,lat:-18},ia={lon:40,lat:0},aa=.92,oa=9e3,Q=Math.PI/180;function sa(){let e=new P(`#5f8fc4`),t=new P(`#e6f0ff`),n=new P,r=O.smoothstep;return ar({growth:na,arms:3,shape:(i,a,o)=>{let s=.5+.25*Math.sin(o*7+i*19)+.25*Math.sin(o*11-i*31),c=r(a+.22*(s-.5),.3,.8),l=1-r(i,.12,.42),u=r(i,.035,.075),d=Math.max(c,l)*u*(1-r(i,.6+.3*a,1)),f=Math.exp(-(((i-.095)/.05)**2));return{z:Math.sqrt(1/ra**2-i*i)-1/ra+.012+(.05*d+.05*f)*u,color:n.lerpColors(e,t,d),alpha:d*.96}}})}function ca(e){let t=[],n=Math.PI*(3-Math.sqrt(5)),r=new D,i=new D(0,0,1),a=new m,o=new D(1,1,1);for(let e=0;e<oa;e++){let s=Math.asin(1-(2*e+1)/oa)/Q,c=(e*n/Q%360+540)%360-180;ea(c,s)&&(r.set(...di(c,s)),a.setFromUnitVectors(i,r),t.push(new oe().compose(r.multiplyScalar(1.003),a,o)))}let s=new C(new ee(.007,10),e,t.length);return t.forEach((e,t)=>s.setMatrixAt(t,e)),s.frustumCulled=!1,s}function la(){let e=new h,t=new h;e.add(t);let n=new d(1,144,96),r=n.attributes.uv;n.setAttribute(`grid`,new f(Array.from({length:r.count},(e,t)=>[r.getX(t)*36,r.getY(t)*18]).flat(),2));let a=new I({width:1.1,fill:.2,color:`#3f7fd0`}),s=new M(n,a);s.frustumCulled=!1,s.renderOrder=1;let p=new k({color:`#a9d66f`,transparent:!0,depthWrite:!1}),m=ca(p);m.renderOrder=2,t.add(s,m);let g=ta(1.003).map(e=>new G(e,`#f2dfa8`,1.5));g.forEach(e=>{e.mesh.renderOrder=2,t.add(e.mesh)});let _=new h;_.position.set(...di(Z.lon,Z.lat)),_.rotation.set(-Z.lat*Q,Z.lon*Q,0,`YXZ`),_.scale.setScalar(ra),t.add(_);let v=new h;_.add(v);let y=new I({width:1.2,fill:.2,vertexColors:!0}),b=new M(sa(),y);b.renderOrder=3;let x=new tr;return v.add(b,x.mesh),{group:e,update(n,r){let s=i(n,l.toStorm,l.storm),d=i(n,l.toStorm+.3,l.storm-1.4),f=i(n,l.toEarth,l.earth),m=i(n,l.toGalaxy,l.galaxy),h=1-o(m,.9,.99);if(e.visible=d>.001&&h>.001,!e.visible)return;a.show=y.show=d*h,p.opacity=.85*d*h,g.forEach(e=>e.show(1,.8*d*h));let _=Math.min(r.w*.42,r.h*.29)/ra,b=_*(Math.min(r.w*.38,r.h*.265)/_)**f*Math.exp(2.4*(1-s)-4.6*m);t.scale.setScalar(b),t.position.z=-b*(1-f)-2.4*(1-s);let S=c(Z.lon,ia.lon,f)-24*i(n,l.earth-1,l.galaxy),C=c(Z.lat,ia.lat,f);t.rotation.set(C*Q,-S*Q,0),v.rotation.z=-.22*(n-l.toStorm);let w=c(u,na,i(n,l.stormRefit,l.stormRefitEnd));x.bend(w,ir(aa,na),aa,.08),x.show(i(n,l.stormSpiral,l.stormDrawn),o(n,l.stormSpiral,l.stormSpiral+.3)*(1-i(n,l.toEarth-.6,l.toEarth+.6))),e.rotation.x=-.5*(1-i(n,l.storm-2,l.stormSpiral+.3))*s},dispose:()=>K(e)}}var $=520,ua=34,da=21,eo=Math.PI*(3-Math.sqrt(5)),to=e=>Math.min(e.w*.25,e.h*.178);function no(e){let t=e=>e*eo%(Math.PI*2),n=Array.from({length:e},(e,t)=>t).sort((e,n)=>t(e)-t(n)),r=[];return n.forEach((e,t)=>{r[e]=t}),r}function ro(e,t){let n=[],r=[],i=[],a=[],o=new P(e),s=new P(t),c=new P;for(let e=0;e<=18;e++){let t=e/18,l=.018+.15*Math.sin(Math.PI*t**.8)**.75*(1-.25*t);for(let u=0;u<=8;u++){let d=2*u/8-1,f=Math.cos(d*Math.PI*3);if(n.push(d*l,t,.2*Math.sin(t*2.5)*t+d*d*.05+f*.008),c.lerpColors(o,s,Math.min(1,t*1.5)).multiplyScalar(.86+.14*f),r.push(c.r,c.g,c.b),i.push(u/8*4,t*9),e<18&&u<8){let t=e*9+u,n=t+8+1;a.push(t,t+1,n,n,t+1,n+1)}}}let l=new N;return l.setAttribute(`position`,new f(n,3)),l.setAttribute(`color`,new f(r,3)),l.setAttribute(`grid`,new f(i,2)),l.setIndex(a),l.computeVertexNormals(),l}function io(){let t=new h,n=new h;t.add(n);let r=new x([[.001,.62],[.16,.5],[.34,.22],[.42,-.1],[.3,-.4],[.001,-.5]].map(([e,t])=>new ce(e,t)),12).rotateX(Math.PI/2),a=r.attributes.uv;r.setAttribute(`grid`,new f(Array.from({length:a.count},(e,t)=>[a.getX(t)*6,a.getY(t)*2.5]).flat(),2));let u=new I({width:1.1,fill:.16}),d=new C(r,u,$);d.instanceColor=new _(new Float32Array($*3),3);let p=new I({width:1.3,fill:.15,vertexColors:!0}),g=new C(ro(`#ff7a1a`,`#ffc83a`),p,ua),v=new C(ro(`#3f9a58`,`#a5e070`),p,da),y=new M(new ee(1,64),new k({color:`#070504`}));y.position.z=-.03,n.add(y),[d,g,v].forEach(e=>{e.frustumCulled=!1,n.add(e)});let b={21:no(21),34:no(34)},S=new P(`#b5e06a`),w=new P(`#e08a3a`),T=new P(`#ffc45c`),E={21:[`#ffc45c`,`#4fc3d9`,`#f3ead8`].map(e=>new P(e)),34:[`#ffc45c`,`#4fc3d9`].map(e=>new P(e))},O=new oe,A=new P,ne=new P(`#4a3626`),re=new D,j=new D,ie=new m,N=new te,ae=(e,t,n)=>e.setMatrixAt(t,O.compose(re,ie.setFromEuler(N),j.setScalar(Math.max(1e-5,n))));function se(t){let n=i(t,l.seeds,l.seedsEnd)*$,r=t<l.arms34-.3?21:34,a=r===21?l.arms21:l.arms34,c=r===21?e(t,a-.7,a,l.arms34-.9,l.arms34-.3):e(t,a-.3,a+.2,l.armsEnd-.7,l.armsEnd),u=s(t,a,r);for(let e=0;e<$;e++){let t=n-e,i=Math.sqrt(Math.max(0,t)/$),a=e*eo;if(re.set(i*Math.cos(a),i*Math.sin(a),.13*(1-i*i)-.1*Math.exp(-i*i*22)),N.set(0,0,a),ae(d,e,.082*o(t,0,9)*(.72+.28*i)),i<.55?A.lerpColors(S,w,i/.55):A.lerpColors(w,T,(i-.55)/.45),c>0){let t=b[r][e%r],n=t<u?E[r][t%E[r].length]:ne;A.lerp(n,c*.92)}d.setColorAt(e,A)}d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0}function F(e,t,n,r,a,o){for(let s=0;s<n;s++){let u=o+s*13%n/n*1.4,d=i(t,l.petals+u,l.petalsEnd-1.6+u),f=(s+(e===v?.5:0))/n*Math.PI*2,p=Math.sin(s*12.9898)*.5;re.set(.9*Math.cos(f),.9*Math.sin(f),a+s%2*.03),N.set(c(1.35,.1+p*.12,d),0,f-Math.PI/2+p*.06,`ZXY`),ae(e,s,r*(.92+p*.14)*d)}e.instanceMatrix.needsUpdate=!0}return{group:t,update(r,a){let o=i(r,l.toShell,l.shell);if(t.visible=r>l.seeds&&o<.999,!t.visible)return;se(r),F(g,r,ua,.8,-.02,0),F(v,r,da,.88,-.1,.2);let s=e(r,l.arms21-.8,l.arms21,l.armsEnd-.6,l.armsEnd+.4);y.scale.setScalar(Math.max(1e-4,.97*Math.sqrt(i(r,l.seeds,l.seedsEnd)))),u.fill=c(.16,.75,s),p.light=c(1,.75,s),n.scale.setScalar(to(a)*Math.exp(-3.6*o));let d=e(r,l.seeds+2.5,l.petalsEnd-1,l.arms21-1.2,l.arms21);n.rotation.set(-.85*d,0,.25*d)},dispose:()=>K(t)}}var ao=new P(`#d9a953`),oo=new P(`#ffe9bf`).multiplyScalar(1.25),so=24;function co(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);n.font=`400 150px "Source Serif 4 Variable", Georgia, serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`#f2dcb0`,n.fillText(e,128,138);let r=new E(t);return r.colorSpace=v,r.anisotropy=4,r}function lo(e){let t=[];for(let n=1;n<e;n++)t.push(n,0,0,n,e,0,0,n,0,e,n,0);return new N().setAttribute(`position`,new f(t,3))}function uo(){let e=new h,a=new h;e.add(a);let{squares:s,boxes:u}=n(),d=s.map(e=>{let{x0:t,y0:n,x1:r,y1:i,side:o}=e,s=[[t,n],[r,n],[r,i],[t,i],[t,n]],l=[];for(let e=0;e<4;e++)for(let t=0;t<so;t++){let n=t/so;l.push(c(s[e][0],s[e+1][0],n),c(s[e][1],s[e+1][1],n),0)}l.push(t,n,0);let u=new G(l,ao,1.7),d=[];for(let t=0;t<=72;t++){let n=e.start+t/72*(Math.PI/2);d.push(e.cx+o*Math.cos(n),e.cy+o*Math.sin(n),0)}let f=new G(d,oo,4);f.mesh.renderOrder=3;let p=new M(new ne(o,o),new k({color:`#16335c`,transparent:!0,depthWrite:!1}));p.position.set((t+r)/2,(n+i)/2,0),p.renderOrder=-1;let m=new A(lo(o),new ie({color:`#5d86c4`,transparent:!0,depthWrite:!1}));m.position.set(t,n,0);let h=new M(new ne(o*.46,o*.46),new k({map:co(String(o)),transparent:!0,depthWrite:!1}));return h.position.set(p.position.x+(e.cx-p.position.x)*.3,p.position.y+(e.cy-p.position.y)*.3,0),h.renderOrder=2,a.add(p,m,u.mesh,f.mesh,h),{frame:u,curve:f,fill:p,grid:m,label:h}});return{group:e,update(n,f){let p=r(n),m=1-i(n,l.seeds+2.5,l.seedsEnd-.5);if(e.visible=p>0&&m>.001,!e.visible)return;d.forEach(({frame:e,curve:t,fill:r,grid:a,label:s},u)=>{let d=p-u,f=o(d,.4,1.2),h=c(1,.8,o(d,1.5,4));e.show(i(d,0,.75),.9*h*m),t.show(o(d,.15,1.1),m),r.material.opacity=.6*f*m,a.material.opacity=.42*f*h*m,s.material.opacity=f*h*(1-i(n,l.intoSquare+.6,l.seeds)),r.visible=a.visible=s.visible=f>.001});let h=Math.max(0,Math.min(u.length-1,p-.45)),g=i(h%1,0,1),_=u[Math.floor(h)],v=u[Math.min(u.length-1,Math.floor(h)+1)],y=e=>Math.min(f.w*.8/(e.x1-e.x0),f.h*.54/(e.y1-e.y0)),b=y(_)*(y(v)/y(_))**g,x=c(_.x0+_.x1,v.x0+v.x1,g)/2,S=c(_.y0+_.y1,v.y0+v.y1,g)/2;b*=c(.45,1,i(p,0,3));let C=s[s.length-1],w=i(n,l.intoSquare,l.seeds+.4),T=to(f)*2.04/C.side;b*=(T/b)**w,x=c(x,(C.x0+C.x1)/2,w),S=c(S,(C.y0+C.y1)/2,w);let E=.5*(1-i(p,0,t.length));a.scale.setScalar(b),a.rotation.z=E,a.position.set(-b*(x*Math.cos(E)-S*Math.sin(E)),-b*(x*Math.sin(E)+S*Math.cos(E)),0)},dispose:()=>K(e)}}async function es(){return await document.fonts?.load(`150px "Source Serif 4 Variable"`,`0123456789`).catch(()=>{}),new ot(a,[rr(),uo(),io(),ci(),la(),dr()])}export{es as createFilm};