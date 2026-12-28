import{At as e,Fn as t,H as n,Nt as r,Sn as i,a,cr as o,dt as s,it as c,o as l,p as u,sr as d}from"./three-core-BK8WO7nj.js";var f=`
  attribute float aEnergy;
  attribute float aSeed;

  uniform float uPixelRatio;
  uniform float uTime;

  varying float vEnergy;
  varying float vSeed;

  void main() {
    vEnergy = aEnergy;
    vSeed = aSeed;

    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float dist = max(1.0, -mvPos.z);

    float twinkle = 0.84 + 0.16 * sin(uTime * 2.6 + aSeed * 31.4159);
    float baseSize = mix(11.0, 29.0, clamp(aEnergy, 0.0, 1.0)) * twinkle;
    gl_PointSize = clamp((baseSize * uPixelRatio) / dist, 1.5, 42.0);
    gl_Position = projectionMatrix * mvPos;
  }
`,p=`
  uniform vec3 uCore;
  uniform vec3 uMid;
  uniform vec3 uOuter;
  uniform float uGlobalBoost;

  varying float vEnergy;
  varying float vSeed;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv) * 2.0;
    if (d > 1.0) discard;

    // Quantum core + subtle interference halo ring when excited by pointer velocity
    float core = exp(-d * d * 7.5);
    float ring = exp(-pow((d - 0.56) * 5.2, 2.0)) * smoothstep(0.12, 0.85, vEnergy) * 0.65;
    float alpha = (core * (0.45 + 0.55 * vEnergy) + ring) * (0.38 + 0.62 * uGlobalBoost);

    vec3 col = mix(uOuter, uMid, smoothstep(0.05, 0.55, vEnergy + vSeed * 0.25));
    col = mix(col, uCore, smoothstep(0.4, 1.0, vEnergy));

    gl_FragColor = vec4(col * (1.1 + 0.85 * vEnergy), clamp(alpha, 0.0, 0.95));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,m=`
  attribute float aLinkEnergy;
  attribute float aLineT;

  varying float vLinkEnergy;
  varying float vLineT;

  void main() {
    vLinkEnergy = aLinkEnergy;
    vLineT = aLineT;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,h=`
  uniform float uTime;
  uniform float uGlobalBoost;
  uniform vec3 uCore;
  uniform vec3 uMid;
  uniform vec3 uOuter;

  varying float vLinkEnergy;
  varying float vLineT;

  void main() {
    // Traveling quantum wave packet along each entangled filament
    float waveA = 0.5 + 0.5 * sin(vLineT * 10.0 - uTime * 5.8 + vLinkEnergy * 6.2831);
    float waveB = 0.5 + 0.5 * cos(vLineT * 16.0 + uTime * 4.1);
    float packet = mix(0.45, 1.0, waveA * 0.7 + waveB * 0.3);

    // Taper smoothly toward endpoints slightly for organic filament tension
    float endSoft = 0.55 + 0.45 * sin(vLineT * 3.14159265);

    vec3 col = mix(uOuter, uMid, smoothstep(0.05, 0.5, vLinkEnergy));
    col = mix(col, uCore, smoothstep(0.4, 1.0, vLinkEnergy));

    float alpha = (0.06 + 0.72 * vLinkEnergy) * packet * endSoft * (0.42 + 0.58 * uGlobalBoost);
    if (alpha <= 0.004) discard;

    gl_FragColor = vec4(col * (1.05 + 0.8 * vLinkEnergy), clamp(alpha, 0.0, 0.92));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function g(g,_=1,v=1){let y=new n,b=!0,x=Math.max(80,Math.round(260*v)),S=Math.max(40,Math.round(120*v)),C=Math.max(96,Math.round(320*v)),w=new Float32Array(x*3),T=new Float32Array(x*3),E=new Float32Array(x*3),D=new Float32Array(x),O=new Float32Array(x),ee=new Float32Array(x),k=Math.PI*(3-Math.sqrt(5));for(let e=0;e<x;e++){let t=(e+.5)/x,n=e*.61803398875%1,r=(e*.38196601125+.19)%1,i=1-t*2,a=Math.sqrt(Math.max(0,1-i*i)),o=k*e+n*.5,s=2.6+r*5.8,c=Math.cos(o)*a*s,l=i*s*.72+.2,u=Math.sin(o)*a*s;E[e*3]=c,E[e*3+1]=l,E[e*3+2]=u,w[e*3]=c,w[e*3+1]=l,w[e*3+2]=u,O[e]=n,D[e]=.08*r,ee[e]=(e%2==0?1:-1)*(.04+n*.07)}let A=new l,j=new a(w,3),M=new a(D,1);A.setAttribute(`position`,j),A.setAttribute(`aEnergy`,M),A.setAttribute(`aSeed`,new a(O,1));let N=new t({vertexShader:f,fragmentShader:p,uniforms:{uPixelRatio:{value:_},uTime:{value:0},uGlobalBoost:{value:0},uCore:{value:new u(g.core)},uMid:{value:new u(g.mid)},uOuter:{value:new u(g.outer)}},transparent:!0,depthWrite:!1,blending:2}),P=new r(A,N);P.frustumCulled=!1,P.renderOrder=3,y.add(P);let F=new Float32Array(C*2*3),I=new Float32Array(C*2),L=new Float32Array(C*2);for(let e=0;e<C;e++){let t=e*2;for(let e=0;e<1;e++)L[t+e*2]=+e,L[t+e*2+1]=(e+1)/1}let R=new l,te=new a(F,3),ne=new a(I,1);R.setAttribute(`position`,te),R.setAttribute(`aLinkEnergy`,ne),R.setAttribute(`aLineT`,new a(L,1)),R.setDrawRange(0,0);let z=new t({vertexShader:m,fragmentShader:h,uniforms:{uTime:{value:0},uGlobalBoost:{value:0},uCore:{value:new u(g.core)},uMid:{value:new u(g.mid)},uOuter:{value:new u(g.outer)}},transparent:!0,depthWrite:!1,blending:2}),B=new c(R,z);B.frustumCulled=!1,B.renderOrder=2,y.add(B);let re=new i,ie=new d,ae=new e,V=new o,H=new o,U=new o,W=new o,oe=new o,G=new o,K=new o,q=new u,J=new u,Y=new u,X=!1,se=!1,Z=0,Q=0,$=0,ce=0,le=0;function ue(e,t,n,r,i){return ie.set(e,t),re.setFromCamera(ie,n),V.copy(n.position).sub(r),V.lengthSq()<1e-6?V.set(0,0,1):V.normalize(),ae.setFromNormalAndCoplanarPoint(V,r),re.ray.intersectPlane(ae,i)!==null}return{group:y,setEnabled(e){b=e,y.visible=e},isEnabled(){return b},isActive(){return b&&(Q>.015||$>.015||W.lengthSq()>.02||se)},setPixelRatio(e){N.uniforms.uPixelRatio.value=e},onPointerMove(e,t,n,r){let i=performance.now();if(!ue(e,t,n,r,H))return;if(!X){U.copy(H),W.set(0,0,0),X=!0,Z=i;return}let a=Math.max(.004,Math.min(.08,(i-Z)/1e3));Z=i;let o=(H.x-U.x)/a,c=(H.y-U.y)/a,l=(H.z-U.z)/a,u=Math.hypot(o,c,l),d=u>36?36/u:1;W.x=s.lerp(W.x,o*d,.55),W.y=s.lerp(W.y,c*d,.55),W.z=s.lerp(W.z,l*d,.55),U.copy(H);let f=W.length();Q=Math.max(Q,s.clamp(f/18,0,1.35))},onPointerImpulse(e,t,n,r){ue(e,t,n,r,H)&&(X=!0,U.copy(H),$=1,Q=Math.max(Q,.85))},onPointerLeave(){X=!1},updatePalette(e){q.set(e.core),J.set(e.mid),Y.set(e.outer),N.uniforms.uCore.value.copy(q),N.uniforms.uMid.value.copy(J),N.uniforms.uOuter.value.copy(Y),z.uniforms.uCore.value.copy(q),z.uniforms.uMid.value.copy(J),z.uniforms.uOuter.value.copy(Y)},update(e,t,n,r,i,a){if(!b)return;let o=Math.min(.04,t),c=X?3.2:4.5;Q=s.damp(Q,0,c,o),$=s.damp($,0,5.5,o);let l=Math.exp(-3.8*o);W.multiplyScalar(l),a&&(Q=0,$=0),oe.copy(n.position).normalize();let u=W.length(),d=X&&(u>.25||$>.05),f=3.8+Q*2.2,p=f*f;i&&!a&&(le+=o),a||(ce+=o);let m=le,h=2.4,g=Math.exp(-2.85*o),_=0;for(let e=0;e<x;e++){let t=e*3,n=t+1,r=t+2,i=m*ee[e],c=Math.cos(i),l=Math.sin(i),v=E[t],y=E[r],b=v*c-y*l,x=E[n]+Math.sin(m*.7+O[e]*6.28)*.28,S=v*l+y*c,C=(b-w[t])*h,k=(x-w[n])*h,A=(S-w[r])*h,j=.04+.05*Math.sin(m*1.4+O[e]*9);if(d&&!a){G.set(w[t]-H.x,w[n]-H.y,w[r]-H.z);let e=G.lengthSq();if(e<p){let t=Math.sqrt(e)+.001,n=(1-t/f)**1.55,r=1.65*n;C+=W.x*r,k+=W.y*r,A+=W.z*r,K.crossVectors(oe,G).normalize();let i=(2.8+u*.55)*n;if(C+=K.x*i,k+=K.y*i,A+=K.z*i,$>.03){let e=10.5*$*n/Math.max(.55,t);C+=G.x*e,k+=G.y*e,A+=G.z*e}j=Math.max(j,Math.min(1,n*(.45+Q*.9+$*.7)))}}a?(w[t]=b,w[n]=x,w[r]=S):(T[t]=(T[t]+C*o)*g,T[n]=(T[n]+k*o)*g,T[r]=(T[r]+A*o)*g,w[t]+=T[t]*o,w[n]+=T[n]*o,w[r]+=T[r]*o);let M=T[t]*T[t]+T[n]*T[n]+T[r]*T[r];M>_&&(_=M);let N=Math.min(1,Math.sqrt(M)*.16),P=Math.max(j,N);D[e]=s.damp(D[e],P,P>D[e]?14:3.2,o)}se=!a&&_>.0025,j.needsUpdate=!0,M.needsUpdate=!0;let v=2.05+Q*1.65,y=v*v,k=0;for(let e=0;e<S&&k<C;e++){let t=w[e*3],n=w[e*3+1],r=w[e*3+2],i=D[e];for(let a=e+1;a<S&&k<C;a++){let e=w[a*3],o=w[a*3+1],s=w[a*3+2],c=e-t,l=o-n,u=s-r,d=c*c+l*l+u*u;if(d<y){let e=(1-Math.sqrt(d)/v)*(.14+.86*Math.max(i,D[a]));if(k>C*.65&&e<.14)continue;let o=k*2;for(let i=0;i<1;i++){let a=+i,s=(i+1)/1,d=o+i*2,f=d+1,p=d*3,m=f*3;F[p]=t+c*a,F[p+1]=n+l*a,F[p+2]=r+u*a,F[m]=t+c*s,F[m+1]=n+l*s,F[m+2]=r+u*s,I[d]=e,I[f]=e}k++}}}R.setDrawRange(0,k*2),te.needsUpdate=!0,ne.needsUpdate=!0;let A=s.clamp(Q+$*.6,0,1);N.uniforms.uTime.value=ce,N.uniforms.uGlobalBoost.value=A,z.uniforms.uTime.value=ce,z.uniforms.uGlobalBoost.value=A},dispose(){A.dispose(),N.dispose(),R.dispose(),z.dispose()}}}export{g as createQuantumStorm};