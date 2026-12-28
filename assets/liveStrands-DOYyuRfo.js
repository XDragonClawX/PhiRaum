import{t as e}from"./liveMath-D_9zeITH.js";import{Fn as t,H as n,Nt as r,a as i,cr as a,et as o,it as s,k as c,lr as l,nt as u,o as d,p as f}from"./three-core-BK8WO7nj.js";import{E as p}from"./index-KGusdcjm.js";var m=36,h=.012,g=4,_=e=>(e%1+1)%1;function v(v,y){let b=e[v],x=y?b.strands:Math.round(b.strands*.55),S=new n;S.matrixAutoUpdate=!1;let C=new t({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{head:{value:0},closed:{value:+!!b.closed},tail:{value:b.tail??(b.closed?.085:.05)},pulses:{value:b.closed?3:1},base:{value:b.base??(b.closed?.13:.07)},bright:{value:.85}},vertexShader:`
      attribute vec3 tint;
      attribute vec2 along; // x: Stelle auf dem Faden, y: Versatz des Fadens
      varying vec3 vTint;
      varying float vU, vShift, vDepth;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.);
        vec4 mid = modelViewMatrix * vec4(0., 0., 0., 1.);
        gl_Position = projectionMatrix * mv;
        vTint = tint; vU = along.x; vShift = along.y;
        vDepth = clamp(.5 + (mv.z - mid.z) / 7., 0., 1.);
      }`,fragmentShader:`
      uniform float head, closed, tail, pulses, base, bright;
      varying vec3 vTint;
      varying float vU, vShift, vDepth;
      void main() {
        float behind = head - vU + vShift;
        behind = closed > .5 ? fract(behind * pulses) / pulses : behind;
        float glow = behind < 0. ? 0. : exp(-behind / tail);
        float near = mix(.35, 1., vDepth);
        gl_FragColor = vec4(vTint * (.75 + .5 * glow), (base + bright * glow) * near);
        #include <colorspace_fragment>
      }`}),w=new s(new d,C);w.frustumCulled=!1,S.add(w);let T=b.heads===`together`?x:m,E=new d,D=new i(new Float32Array(T*3),3);D.setUsage(c),E.setAttribute(`position`,D);let O=new t({transparent:!0,depthWrite:!1,depthTest:!1,blending:2,uniforms:{tone:{value:new f},height:{value:1}},vertexShader:`
      uniform float height;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(.17 * height * projectionMatrix[1][1] / max(.1, -2. * mv.z), 3., 26.);
      }`,fragmentShader:`
      uniform vec3 tone;
      void main() {
        float r = length(gl_PointCoord * 2. - 1.);
        float light = pow(max(0., 1. - r), 2.5);
        gl_FragColor = vec4(tone, light * .8);
        #include <colorspace_fragment>
      }`}),k=new r(E,O);k.frustumCulled=!1;let A=new l;k.onBeforeRender=e=>{O.uniforms.height.value=e.getCurrentViewport(A).w},S.add(k);let j=new d,M=new i(new Float32Array(12),3);j.setAttribute(`position`,M);let N=new u({color:`#ffffff`,transparent:!0,opacity:.85,depthTest:!1,depthWrite:!1}),P=new o(j,N);P.frustumCulled=!1,P.renderOrder=2,S.add(P);let F,I=``,L=b.closed?.04:.12,R=!1,z=new a,B=new f;function V(e,t){F=b.build(e,x);let{strands:n,samples:r,positions:a}=F,o=new Float32Array(a.length),s=new Float32Array(n*r*2),c=new Uint32Array(n*(r-1)*2),l=0;for(let e=0;e<n;e++){p(.08+.84*(e/Math.max(1,n-1)),t,B),B.offsetHSL((e*.618%1-.5)*.24,.12,0);let i=b.closed?.05*Math.sin(e*1.7):0;for(let t=0;t<r;t++){let n=e*r+t;B.toArray(o,n*3),s[n*2]=t/(r-1),s[n*2+1]=i,t&&(c[l++]=n-1,c[l++]=n)}}let u=new d;u.setAttribute(`position`,new i(a,3)),u.setAttribute(`tint`,new i(o,3)),u.setAttribute(`along`,new i(s,2)),u.setIndex(new i(c,1)),w.geometry.dispose(),w.geometry=u,O.uniforms.tone.value.set(t.core)}function H(){let{samples:e,positions:t,strands:n}=F;for(let r=0;r<T;r++){let i=b.heads===`together`?r:r*7%n,a=(b.heads===`together`?L:_(L*(1+r%3*.5)+r/T))*(e-1),o=Math.min(e-2,Math.floor(a)),s=(i*e+o)*3,c=a-o;D.setXYZ(r,t[s]+(t[s+3]-t[s])*c,t[s+1]+(t[s+4]-t[s+1])*c,t[s+2]+(t[s+5]-t[s+2])*c)}D.needsUpdate=!0}return{id:v,group:S,hold(e){R=e!==null,e!==null&&(L=Math.min(1,Math.max(0,e)))},update(e,t,n,r,i){let a=Object.keys(n).filter(e=>e!==`speed`).map(e=>n[e]).join()+r.id;a!==I&&(I=a,V(n,r)),t&&!R&&(L=_(L+e*Math.max(0,n.speed??1)/b.seconds)),C.uniforms.head.value=L,H();let o=F.read(L).guide;for(let e=0;e<g;e++)M.setXYZ(e,...o[Math.min(e,o.length-1)]);M.needsUpdate=!0,S.matrix.copy(i),S.matrixWorldNeedsUpdate=!0},frame(e,t,n){let r=F.read(L);return z.set(...r.place).applyMatrix4(S.matrix).project(e),{...r,u:L,held:R,table:[-2,-1,0,1,2].map(e=>{let t=L+e*h;return F.read(b.closed?_(t):Math.min(1,Math.max(0,t)))}),screen:{x:(z.x*.5+.5)*t,y:(.5-z.y*.5)*n,visible:Math.abs(z.z)<=1}}},dispose(){for(let e of[w,k,P])e.geometry.dispose();C.dispose(),O.dispose(),N.dispose()}}}export{v as createLiveStrands};