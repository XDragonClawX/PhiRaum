import{Dt as e,a as t,i as n,kn as r,nr as i}from"./three-core-DuSzDN8c.js";function a(a,o){let s=new t,c=new n(new Float32Array(a*3),3),l=new n(new Float32Array(a*3),3),u=new n(new Float32Array(a*2),2);s.setAttribute(`position`,c),s.setAttribute(`tint`,l),s.setAttribute(`sizePhase`,u);let d=new r({transparent:!0,depthWrite:!1,blending:2,clipping:!0,uniforms:{height:{value:1},time:{value:0},pulse:{value:o===`sample`?.13:0}},vertexShader:`
      #include <clipping_planes_pars_vertex>
      attribute vec3 tint;
      attribute vec2 sizePhase;
      uniform float height, time, pulse;
      varying vec3 vTint;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * mvPosition;
        #include <clipping_planes_vertex>
        float shimmer = 1. + pulse * sin(time * 2.1 + sizePhase.y);
        float pixelScale = height * projectionMatrix[1][1] / max(0.1, -2. * mvPosition.z);
        gl_PointSize = clamp(sizePhase.x * pixelScale * shimmer, 2., 80.);
        vTint = tint * shimmer;
      }`,fragmentShader:`
      #include <clipping_planes_pars_fragment>
      varying vec3 vTint;
      void main() {
        #include <clipping_planes_fragment>
        vec2 p = gl_PointCoord * 2. - 1.;
        float r2 = dot(p,p);
        float halo = pow(max(0., 1. - r2), 3.);
        float center = exp(-32. * r2);
        gl_FragColor = vec4(vTint, ${{star:`0.24 * halo + 0.98 * center`,sample:`0.235 * halo + 0.59 * center`,dust:`0.14 * halo`}[o]});
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),f=new e(s,d),p=new i;return f.onBeforeRender=e=>{d.uniforms.height.value=e.getCurrentViewport(p).w},{points:f,set(e,t,n,r,i,a,o=0){c.setXYZ(e,t,n,r),l.setXYZ(e,i.r,i.g,i.b),u.setXY(e,a,o)},finish(e){s.setDrawRange(0,e),c.needsUpdate=l.needsUpdate=u.needsUpdate=!0,s.computeBoundingSphere()},animate(e){d.uniforms.time.value=e}}}export{a as t};