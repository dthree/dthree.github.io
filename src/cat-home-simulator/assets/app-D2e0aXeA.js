import{m as ae,r as So,c as Po}from"./load-progress-BQzUl-4T.js";import{V as I,m as N,s as Q,a as Do,b as dt,P as xt,t as zo,e as ee,c as lt,d as ce,f as To,w as ko,g as Co,h as Eo,i as Ao,j as Ro,H as ao,k as Lo,G as jo,l as Oo,n as Fo,o as Ne,p as Io,q as No,r as Vo,u as Wo,v as Uo,x as Yo}from"./controls-C2DGZ1SH.js";import{M as pt,S as Bo,a as Yt,B as he,V as tt,C as Tt,Q as ze,E as qo,F as ue,D as be,U as Ho,W as bt,L as so,R as Zo,H as Ft,b as qt,O as Ae,c as Pt,d as Bt,e as Xo,P as Ct,f as io,g as Ko,h as no,G as ro,i as Go,j as Jt,T as Gt,k as _e,l as rt,m as $o,n as lo,o as st,p as Ve,N as We,q as Ue,A as Qo,r as Jo,s as $t,t as ta,u as co,v as ea,w as ho,x as fe,y as Ye,z as oa,I as aa,J as sa,K as ia,X as na,Y as ra,Z as po,_ as uo,$ as la,a0 as ca,a1 as ha,a2 as Be,a3 as da,a4 as Te,a5 as pa,a6 as ua,a7 as fa,a8 as ma}from"./BufferGeometryUtils-CgriWSbE.js";const{sin:zt,cos:ie,PI:ve,sqrt:ga}=Math,me=2*ve;let ya;function va(){const e=new pt(new Bo(.0837,68,44),new Yt({color:1523515,roughness:1})),{yarn:t,nap:o}=ya??=wa(),i=new pt(t,new Yt({vertexColors:!0,roughness:1})),a=new pt(o,xa());return a.frustumCulled=!1,a.onBeforeRender=s=>{const n=s.getRenderTarget();a.material.userData.viewport.value=n?.height??s.domElement.height},e.add(i,a),e.castShadow=!0,e}function wa(){let e=78671;const t=()=>(e=Math.imul(e,16807)>>>0)/4294967296,o=9,i=9,a=176,s=7,n=o*i*a*3*s,g=new he,z=new he,y=new Float32Array(n*3),T=new Float32Array(n*3),m=new Float32Array(n*3),l=new Uint32Array(n*6),v=[],x=[],A=[],O=[],U=[],R=new tt,h=R.clone(),P=R.clone(),D=R.clone(),d=R.clone(),f=R.clone(),p=R.clone(),c=new Tt(3045230),S=new Tt(5874826);let u=0;for(let _=0;_<o;_++){const r=new ze().setFromEuler(new qo(.74*_,2.78*_,.487*_));for(let w=0;w<i;w++){const C=(w-4)*.00842,M=c.clone().lerp(S,t()).multiplyScalar(.79+.46*t()),E=t()*me,j=19+Math.floor(t()*5),F=u;for(let Y=0;Y<a;Y++){const H=Y*me/a,G=C+.007*zt(2*H+1.21*_)+.001*zt(3*H+w*.19),J=.08175+.0104*(_/8)**1.68+59e-5*zt(4*H+w),X=ga(J*J-G*G);R.set(X*ie(H),G,X*zt(H)).applyQuaternion(r),h.set(-zt(H),0,ie(H)).applyQuaternion(r),P.copy(R).normalize(),d.crossVectors(P,h);for(let B=0;B<3;B++){const K=j*H+E+me*B/3;D.copy(R).addScaledVector(P,.00164*ie(K)).addScaledVector(d,.00164*zt(K));for(let V=0;V<s;V++){const $=K+me*V/s,it=ie($),ut=zt($);f.copy(D).addScaledVector(P,.00252*it).addScaledVector(d,.00252*ut),p.copy(P).multiplyScalar(.31+it).addScaledVector(d,ut).addScaledVector(h,.23*zt($-K)).normalize();const ct=.44+.56*Math.max(0,p.dot(P));f.toArray(y,u*3),p.toArray(T,u*3);const gt=ct*(.76+.44*t());m[u*3]=M.r*gt,m[u*3+1]=M.g*gt,m[u*3+2]=M.b*gt;const nt=u-V+(V+1)%s,yt=Y+1===a?F+B*s:u-V+3*s,vt=u*6;l[vt]=u,l[vt+1]=yt+V,l[vt+2]=nt,l[vt+3]=nt,l[vt+4]=yt+V,l[vt+5]=yt+(V+1)%s,u++}}for(let B=0;B<2;B++){const K=(t()-.5)*1.3,V=t()-.5,$=.004+.009*t(),it=.0011+.00315*t()+(t()<.043?.0051:0),ut=19e-5+31e-5*t(),ct=1.04+t()*1.37,gt=t()<.184;for(let nt=0;nt<=3;nt++){const yt=nt/3,vt=yt+V,Wt=gt?yt:zt(ve*yt);f.copy(R).addScaledVector(P,.0032+it*Wt).addScaledVector(h,$*vt).addScaledVector(d,K*.004+vt*.003*K),p.copy(h).multiplyScalar($).addScaledVector(d,.003*K).addScaledVector(P,it*(gt?1:ve*ie(ve*yt))).normalize();const Kt=v.length/3;for(const Mo of[-1,1])v.push(f.x,f.y,f.z),A.push(P.x,P.y,P.z),x.push(M.r*ct,M.g*ct,M.b*ct),O.push(p.x,p.y,p.z,Mo*ut*(1-.84*yt));nt&&U.push(Kt-2,Kt,Kt-1,Kt-1,Kt,Kt+1)}}}}}function b(_,r,w,C,M){_.setAttribute("position",new ue(r,3)),_.setAttribute("normal",new ue(w,3)),_.setAttribute("color",new ue(C,3)),_.setIndex(new Ho(M,1))}return b(g,y,T,m,l),b(z,v,A,x,U),z.setAttribute("fiber",new ue(O,4)),{yarn:g,nap:z}}function xa(){const e=new Yt({vertexColors:!0,roughness:1,transparent:!0,depthWrite:!1,side:be});return e.forceSinglePass=!0,e.userData.viewport={value:1},e.onBeforeCompile=t=>{t.uniforms.viewport=e.userData.viewport,t.vertexShader=`attribute vec4 fiber;uniform float viewport;varying vec2 tuft;
`+t.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    vec2 along=(normalMatrix*fiber.xyz).xy;
    vec2 across=normalize(vec2(-along.y,along.x)+vec2(1e-7));
    float width=max(abs(fiber.w),-1.51*mvPosition.z/(viewport*projectionMatrix[1][1]));
    tuft=vec2(sign(fiber.w),abs(fiber.w)/width);
    gl_Position.xy+=across*(sign(fiber.w)*width)*vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
   `),t.fragmentShader=`varying vec2 tuft;
`+t.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    diffuseColor.a*=.82*tuft.y*(1.-tuft.x*tuft.x);
   `)},e}const Se=new WeakMap,jt=5.1;function Re(e){return Se.has(e)||Se.set(e,{uniforms:{underside:{value:null},toCoat:{value:new Bt},ballCenter:{value:new tt(0,-1,0)},falloff:{value:null},pressure:{value:null}}}),Se.get(e)}function ba(e,t){Re(e).ball=t,t.traverse(o=>{if(!o.isMesh)return;o.receiveShadow=!0,o.castShadow&&(o.material.shadowSide=Ko);const i=o.material,a=i.onBeforeCompile,s=i.customProgramCacheKey();i.customProgramCacheKey=()=>s+"-yarn",i.onBeforeCompile=(n,g)=>{a.call(i,n,g),n.fragmentShader=n.fragmentShader.replace("#include <aomap_fragment>",`
    #include <aomap_fragment>
    vec3 yarnPoint=cameraPosition-vViewPosition*mat3(viewMatrix);
    // Only the lowest fibers lose the skylight occluded by the rug.
    float h=max(0.,yarnPoint.y-.0175);
    float gap=1.-.926*exp(-45.*h);
    vec3 contact=gap*mix(vec3(1.12,.99,.89),vec3(1.),smoothstep(.012,.105,h));
    reflectedLight.directDiffuse*=contact;
    reflectedLight.indirectDiffuse*=contact;
    reflectedLight.indirectSpecular*=gap;
    reflectedLight.directSpecular*=gap;
   `)}})}function _a(e,t){Object.assign(t.uniforms,Re(e).uniforms),t.fragmentShader=`
 #define GROUND_RECEIVER
 uniform sampler2D falloff;
 uniform mat4 toCoat;
 uniform vec3 ballCenter;
 vec2 rugLight(vec3 point){
  vec2 local=(toCoat*vec4(point,1.)).xz/${jt.toFixed(2)}+.5;
  vec2 foot=texture2D(falloff,local).xy;
  float direct=foot.x,ambient=foot.y;
  if(ballCenter.y>0.){
   // Cosine-weighted solid angle of the ball. The shadow diffuses
   // and loses strength continuously as the ball lifts off the pile.
   vec3 delta=ballCenter-point;
   float inverse=inversesqrt(max(.009,dot(delta,delta)));
   float angle=min(.994,.009*delta.y*inverse*inverse*inverse);
   ambient*=1.-.976*pow(angle,.72);
   direct*=1.-.92*angle;
  }
  return vec2(direct,ambient);
 }
 `+t.fragmentShader}function Ma(e){let t=new bt(768,768,{format:io,depthBuffer:!1}),o=t.clone(),i=0;const a={value:0},s=new pt(new Ct(2,2),new Pt({uniforms:{...e,memory:a},depthTest:!1,depthWrite:!1,vertexShader:`
   varying vec2 st;
   void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
  `,fragmentShader:`
   uniform sampler2D underside,pressure;
   uniform mat4 toCoat;
   uniform vec3 ballCenter;
   uniform float memory;
   varying vec2 st;
   void main(){
    vec2 mat=(st-.5)*8.3;
    vec2 q=(toCoat*vec4(mat.x,0.,mat.y,1.)).xz/${jt.toFixed(2)}+.5;
    float load=.62*textureLod(underside,q,2.6).x+.38*textureLod(underside,q,3.43).x;
    // Never smear the last texel of the moving underside map across
    // the rest of the rug when a low tail reaches the capture edge.
    vec2 boundary=abs(q-.5);
    float down=smoothstep(.012,.65,load)*(1.-smoothstep(.482,.5,max(boundary.x,boundary.y)));
    if(ballCenter.y>0.){
     vec2 d=mat-ballCenter.xz;
     down=max(down,.24*exp(-370.*dot(d,d))*(1.-smoothstep(.114,.15,ballCenter.y)));
    }
    // Round down on release, or the last few 8-bit levels will keep
    // a faint permanent dent when the frame interval is very short.
    float released=floor(255.*texture2D(pressure,st).x*memory)/255.;
    gl_FragColor=vec4(max(down,released),0.,0.,1.);
   }
  `}));return s.frustumCulled=!1,(n,g)=>{const z=performance.now();a.value=i?Math.exp(-(z-i)/162):0,i=z,n.setRenderTarget(t),n.render(s,g),e.pressure.value=t.texture;const y=o;o=t,t=y}}function Sa(e,t){const o=Re(e.parent),i=Pa(o.uniforms,e),a=Ma(o.uniforms),s=new bt(1024,1024,{type:Ft,format:Zo,minFilter:so,generateMipmaps:!0}),{underside:n,toCoat:g,ballCenter:z}=o.uniforms;n.value=s.texture;const y=new qt,T=new Tt,m=new Ae(-jt/2,jt/2,jt/2,-jt/2,.02,3.6);m.position.y=-1.04,m.up.set(0,0,1),m.lookAt(0,0,0);const l=new Pt({side:be,toneMapped:!1,vertexShader:`
   varying float height;
   void main(){
    height=max(0.,position.y+.699);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
   varying float height;
   void main(){
    gl_FragColor=exp(-height*vec4(47.,14.,5.1,1.92));
   }`}),v=new pt(t.geometry,l);return v.frustumCulled=!1,y.add(v),x=>{e.updateWorldMatrix(!0,!1),g.value.copy(e.matrixWorld).invert(),o.ball?.visible?z.value.copy(o.ball.position):z.value.y=-1;const A=x.getRenderTarget(),O=x.getClearAlpha();x.getClearColor(T);try{x.setClearColor(0,0),x.setRenderTarget(s),x.render(y,m),a(x,m),i(x,m)}finally{x.setClearColor(T,O),x.setRenderTarget(A)}}}function Pa(e,t){const o=new bt(768,768,{format:Xo,type:Ft,depthBuffer:!1});e.falloff.value=o.texture;const i=new pt(new Ct(2,2),new Pt({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{...e,body:{value:t.matrixWorld}},vertexShader:`
   varying vec2 st;
   void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
  `,fragmentShader:`
   varying vec2 st;
   uniform sampler2D underside;
   uniform mat4 toCoat,body;
   void main(){
    vec3 point=(body*vec4((st.x-.5)*${jt},0.,(st.y-.5)*${jt},1.)).xyz;
  vec2 c=st-.5;
  float edge=.5-max(abs(c.x),abs(c.y));
  float direct=1.,ambient=1.;
  if(edge>0.){
   vec2 uv=c+.5;
   vec2 pane=normalize(vec2(-7.96,0.)-point.xz);
   vec2 west=(toCoat*vec4(pane.x,0.,pane.y,0.)).xz;
   // Near the paw individual toes block most of the hemisphere.
   // The flank screens a wider patch of sky, biased toward the window.
   vec4 shade=vec4(0.);
   vec2 dir=vec2(.88,.47);
   for(int i=0;i<18;i++){
    dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
    vec2 q=dir*sqrt((float(i)+.35)/18.);
    shade.x+=textureLod(underside,uv+q*.0047,1.56).x;
    shade.y+=textureLod(underside,uv+q*.015+west*.0016,2.94).y;
    shade.z+=textureLod(underside,uv+q*.048+west*.009,4.43).z;
    shade.w+=textureLod(underside,uv+q*.113+west*.037,5.68).w;
   }
   shade*=smoothstep(0.,.113,edge)/18.;
   ambient=exp(-dot(shade,vec4(1.51,1.16,1.21,1.69)));
   direct=exp(-dot(shade,vec4(1.23,.73,.38,.104)));
  }

    gl_FragColor=vec4(direct,ambient,0.,1.);
   }`}));return i.frustumCulled=!1,(a,s)=>{a.setRenderTarget(o),a.render(i,s)}}const Da=I(0,1),ne=(e,t)=>e.applyAxisAngle(Da,t);function za(e,t){const{s:o}=t,i=va(),a=i.position,s=I(),n=(f,p)=>f+(p-f)*Math.random();let g=-1,z=0,y=-20,T=0,m,l;ba(e,i),i.visible=!1,e.add(i);const v=.114,x=29,A=2.09,O=.53;function U(){const f=o.sleep;t.act("play"),o.toy=a,m=l=null,i.visible=!0,y=o.time,T=n(.43,1.29)-.16*f+.06*o.pleasure;const p=Math.random()<.5?1:-1;o.hunt={speed:n(1.42,1.86),line:p*n(.016,.144),reach:n(1.024,1.093),go:o.time+.11+.23*f,drive:0,load:0,rest:0,wind:0,stroke:0,watch:!1,chase:0,coil:0,launch:0};const c=o.motion.paws,S=N(o.motion.gait?.34:0,.74*c[0].z,.74*c[2].z,.143*o.lie),u=o.pos.length()>2.25-S?Math.atan2(-o.pos.x,-o.pos.z):o.heading;a.copy(o.pos).add(ne(I(p*n(.77,1.02),.49,S+n(1.16,1.46)),u)),s.copy(ne(I(-p*n(1.8,2.67),.38,n(-.11,.54)),u))}function R(f,p,c,S){const u=c*(1/A+2*O*c/x),b=ce(o.heading),_=dt(o.heading);let r=1/0,w;for(const C of[f,.9,1.38,1.64,-.78,-1.37,-1.64]){const M=-p*dt(C),E=ce(C),j=a.x+u*(M*b+E*_),F=a.z+u*(E*b-M*_),Y=p*(S.x-.166*M),H=N(0,N(Math.abs(j),Math.abs(F))-3.35)+1.1*N(0,-.055-Y,Y-.357)+.042*Math.abs(C-f);if(H<r){const G=(X,B)=>Math.abs(B)<.001?u:N(0,(3.38-Math.sign(B)*X)/Math.abs(B)),J=lt(u,G(a.x,M*b+E*_),G(a.z,E*b-M*_));r=H,w={dx:M,dz:E,power:N(.68,c*J/u)}}if(r===0)break}return w}function h(f){const p=o.hunt,c=!l,S=Math.abs(f.x)>.087?Math.sign(f.x):Math.sign(p.line),u=Math.random(),b=u<.31&&p.kind!=="pat",_=!b&&u<.68;p.kind=b?"pat":_?"hook":"push";const r=b?n(.15,.69):_?n(.72,1.15):n(-.34,.24),w=b?n(.68,1.19):_?n(1.89,2.98):n(2.61,3.45),C=R(r,S,w,f),M=f.x-.245*C.dx;o.strikeSide=M*S<-.025?-S:S,m={start:o.time,side:o.strikeSide,...C,duration:c?n(.79,.97):b?n(.12,.26):n(.32,.63),beats:c?n(1.35,1.64):n(.61,1.27),wiggle:c?1:b?.17:n(.35,.83),strike:b?n(.32,.45):_?n(.23,.31):n(.21,.28),retreat:b?.32:n(.24,.37),lift:b?n(.091,.132):n(.148,.215)}}function P(f){const p=o.hunt,c=l,S=o.time-c.start,u=lt(1,S/c.strike),b=c.hit?(o.time-c.hit)/c.retreat:0,_=Q(.45,1.035,u),r=(1-_)*(p.kind==="pat"?.079:.162);if(o.swat=Q(.07,.71,u)*Q(1,.105,b),o.pawLift=c.lift*Q(0,.49,u)*Q(1,.62,u)+.035*_*(1-b)+.047*dt(xt*b),!c.hit)o.reachX=N(-.449,lt(.449,f.x-c.dx*(.166+r)+c.side*(1-_)*.031)),o.reachZ=f.z-c.dz*(.202+r)-.052*(1-_);else{const C=.047*Q(.02,.41,b);o.reachX=c.x+c.dx*C,o.reachZ=c.z+c.dz*C}if(p.stroke=_*Q(.71,.031,b),p.load=Q(.84,.21,b),o.crouch+=.13*p.stroke,c.hit||u<1)return;c.hit=o.time,c.x=o.reachX,c.z=o.reachZ,g=o.time,z=.32+.19*c.power,s.copy(ne(I(c.dx*c.power,O*c.power,c.dz*c.power),o.heading)),T-=.419+.05*c.power+.052*N(0,o.time-p.go-1.8);const w=N(Math.abs(a.x),Math.abs(a.z))>2.91;p.watch=T<=0||o.time-y>9.6,p.rest=n(.81,1.49),p.chase=p.watch||w?0:Q(1.53,2.8,c.power)*Q(1.12,.55,Math.abs(c.dx)),p.go=o.time+(w?n(.7,1.01):p.kind==="pat"?n(.29,.55):n(.42,.73)),p.go+=p.chase*(o.time+c.retreat+.018-p.go),p.speed=n(1.46,1.93)+1.45*p.chase,p.line=(Math.random()<.63?-c.side:c.side)*n(.072,.155),p.reach=n(1.025,1.091)}function D(f){const p=ne(I(0,0,1),o.heading),c=a.clone();function S(_,r,w){const C=a.x-_.x-p.x*r,M=a.z-_.z-p.z*r,E=C*p.x+M*p.z,j=w-Math.hypot(C,M);if(j<=0||E<-.114)return;const F=I(C,0,M).addScaledVector(p,N(0,.088-E)).normalize();a.addScaledVector(F,lt(1.49*f,j)),s.addScaledVector(F,N(0,-s.dot(F)))}for(const _ of o.motion.frontPads)S(_,.038,.211);const u=o.lie&&o.motion.muzzle;u&&S(u,0,Math.sqrt(N(0,.216**2-(u.y-a.y)**2)));for(const _ of["x","z"])a[_]=N(-4.03,lt(4.03,a[_]));const b=a.clone().sub(c);b.lengthSq()>1e-10&&i.rotateOnWorldAxis(I(b.z,0,-b.x).normalize(),b.length()/.096)}function d(f){if(!i.visible)return;const p=o.time-y;let c=f;if(a.y>v||s.y!==0){const X=a.y-v,B=X+f*(s.y-.5*x*f);if(B>0)a.y=v+B,s.y-=x*f,c=0;else{const K=Math.sqrt(s.y*s.y+2*x*X),V=Math.max(0,f-(s.y+K)/x);if(K>2.2){g=o.time,z=Math.min(1,K*.24);const $=.34*K;a.y=v+V*($-.5*x*V),s.y=$-x*V,c=0}else a.y=v,s.y=0,c=V}}const S=o.mode==="play"?3.43:N(3.43,Math.abs(a.x),Math.abs(a.z)),u=ee(-c*A),b=f-c+(1-u)/A;a.x+=s.x*b,a.z+=s.z*b,c&&(s.x*=u,s.z*=u,s.x*s.x+s.z*s.z<1e-5&&(s.x=s.z=0));for(const X of["x","z"])Math.abs(a[X])>S&&(a[X]=Math.sign(a[X])*S,s[X]*=-.63);if(c&&o.mode==="play"&&!o.swat&&!o.pawLift&&o.motion.frontPads)for(const X of o.motion.frontPads){if(X.y>-.645)continue;const B=a.x-X.x,K=a.z-X.z,V=Math.hypot(B,K),$=s.x*B+s.z*K;if(V>.201||V<.001||$>=0)continue;const it=1.21*$/(V*V);a.x=X.x+.201*B/V,a.z=X.z+.201*K/V,s.x-=it*B,s.z-=it*K}c&&(o.mode==="lie"||o.mode==="nap")&&o.motion.frontPads&&D(f);const _=I(s.z,0,-s.x);if(_.lengthSq()>1e-5&&i.rotateOnWorldAxis(_.clone().normalize(),_.length()*f/.096),o.swat=o.crouch=o.pawLift=o.wiggle=0,o.mode!=="play"){o.toy=null,m=null;return}const r=o.hunt,w=ne(a.clone().sub(o.pos),-o.heading),C=Math.hypot(w.x,w.z),M=l?.hit?o.time-l.hit:0;if(p>14||r.watch&&M>r.rest){t.act("sit");return}const E=l&&(!l.hit||M<l.retreat),j=r.chase,F=o.time-r.go;if(r.coil=j*Q(-.236,-.008,F)*Q(.139,.009,F),r.launch=j*Q(-.031,.122,F)*Q(.58,.239,F)*Q(1.22,1.75,C),r.drive=r.watch||m||E?0:Q(0,.334-.211*j,F),r.load=r.stroke=r.wind=0,o.crouch=Q(.26,.74,p)*(.28+.68*Q(1.84,1,C))*(1-.64*o.walk),o.crouch+=.449*r.coil+.28*r.launch,r.watch&&(o.crouch*=Q(.75,.14,M)),E){P(w);return}if(r.watch)return;const Y=j*Q(1.23,.45,Math.abs(o.yawRate)),H=C<1.145+.084*Y&&C>.91&&Math.abs(w.x)<.275&&w.z>.87;if(H||(m=null),!m&&H&&Math.abs(w.x)<.243&&o.time>r.go&&(o.walk<.25||Y>.26&&o.step<1.09)&&o.lie+o.sit+o.stretch<.08&&(h(w),m.duration=N(.094,m.duration*(1-.79*Y)),m.wiggle*=1-Y,m.strike*=1-.16*Y),!m)return;const G=m,J=Do((o.time-G.start)/G.duration);J<.59&&(w.x-.245*G.dx)*G.side<-.061&&(o.strikeSide=G.side=-G.side),r.drive=0,r.load=Q(.6,.98,J),r.wind=dt(xt*J),o.wiggle=G.side*Math.pow(r.wind,.76)*dt(zo*G.beats*J)*G.wiggle,o.crouch+=.27*r.wind,!(J<1)&&(l=G,l.start=o.time,m=null,P(w))}return{tick:d,toss:U,ball:i,get rolling(){return i.visible&&a.y===v&&s.y===0?Math.hypot(s.x,s.z):0},get tap(){return g},get force(){return z}}}function Ta(e,t,o,i){const a=new no(36,1,.018,80);a.position.z=1.5;const s=new qt,n=new qt;function g(l,v){const x=new pt(v.geometry,v.material);x.receiveShadow=v.receiveShadow,x.frustumCulled=!1,l.add(x)}g(n,o.getObjectByName("Tongue")),g(n,o.getObjectByName("Tongue curl")),g(n,o.getObjectByName("Teeth").children[0]);for(const l of t.children)l.isLight&&s.add(l.clone());s.environment=t.environment,s.environmentIntensity=t.environmentIntensity,i.traverse(l=>{l.isMesh&&g(s,l)});const z=e.getRenderTarget(),y=e.shadowMap.autoUpdate,T=new bt(4,4,{type:Ft,samples:4}),m=new bt(4,4,{type:Ft});try{e.shadowMap.autoUpdate=!1,e.setRenderTarget(T),e.render(n,a),e.setRenderTarget(m),e.render(s,a)}finally{e.shadowMap.autoUpdate=y,e.setRenderTarget(z),T.dispose(),m.dispose()}}function ka(e,t,o,i,a){const s=new ro;s.matrixAutoUpdate=!1,e.add(s);const n=To(s,o,i,a),g={...a},z=ko(s,t,g),y=new Bt;function T(l,v){s.matrix.copy(t.head.m),s.matrixWorldNeedsUpdate=!0,e.updateMatrix(),y.multiplyMatrices(e.matrix,t.head.m),n(l,y,v),z(l,v)}function m({opticalMap:l,deepMap:v,lightSpace:x}){Object.assign(g,{opticalMap:l,deepMap:v,lightSpace:x})}return Object.assign(T,{room:n.room,shadeWhiskers:m})}const qe={type:"change"},Le={type:"start"},fo={type:"end"},ge=new $o,He=new lo,Ca=Math.cos(70*st.DEG2RAD),et=new tt,ht=2*Math.PI,Z={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Pe=1e-6;class Ea extends Go{constructor(t,o=null){super(t,o),this.state=Z.NONE,this.target=new tt,this.cursor=new tt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Jt.ROTATE,MIDDLE:Jt.DOLLY,RIGHT:Jt.PAN},this.touches={ONE:Gt.ROTATE,TWO:Gt.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new tt,this._lastQuaternion=new ze,this._lastTargetPosition=new tt,this._quat=new ze().setFromUnitVectors(t.up,new tt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _e,this._sphericalDelta=new _e,this._scale=1,this._panOffset=new tt,this._rotateStart=new rt,this._rotateEnd=new rt,this._rotateDelta=new rt,this._panStart=new rt,this._panEnd=new rt,this._panDelta=new rt,this._dollyStart=new rt,this._dollyEnd=new rt,this._dollyDelta=new rt,this._dollyDirection=new tt,this._mouse=new rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ra.bind(this),this._onPointerDown=Aa.bind(this),this._onPointerUp=La.bind(this),this._onContextMenu=Wa.bind(this),this._onMouseWheel=Fa.bind(this),this._onKeyDown=Ia.bind(this),this._onTouchStart=Na.bind(this),this._onTouchMove=Va.bind(this),this._onMouseDown=ja.bind(this),this._onMouseMove=Oa.bind(this),this._interceptControlDown=Ua.bind(this),this._interceptControlUp=Ya.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(qe),this.update(),this.state=Z.NONE}update(t=null){const o=this.object.position;et.copy(o).sub(this.target),et.applyQuaternion(this._quat),this._spherical.setFromVector3(et),this.autoRotate&&this.state===Z.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(i)&&isFinite(a)&&(i<-Math.PI?i+=ht:i>Math.PI&&(i-=ht),a<-Math.PI?a+=ht:a>Math.PI&&(a-=ht),i<=a?this._spherical.theta=Math.max(i,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+a)/2?Math.max(i,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const n=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=n!=this._spherical.radius}if(et.setFromSpherical(this._spherical),et.applyQuaternion(this._quatInverse),o.copy(this.target).add(et),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let n=null;if(this.object.isPerspectiveCamera){const g=et.length();n=this._clampDistance(g*this._scale);const z=g-n;this.object.position.addScaledVector(this._dollyDirection,z),this.object.updateMatrixWorld(),s=!!z}else if(this.object.isOrthographicCamera){const g=new tt(this._mouse.x,this._mouse.y,0);g.unproject(this.object);const z=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=z!==this.object.zoom;const y=new tt(this._mouse.x,this._mouse.y,0);y.unproject(this.object),this.object.position.sub(y).add(g),this.object.updateMatrixWorld(),n=et.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;n!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(n).add(this.object.position):(ge.origin.copy(this.object.position),ge.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ge.direction))<Ca?this.object.lookAt(this.target):(He.setFromNormalAndCoplanarPoint(this.object.up,this.target),ge.intersectPlane(He,this.target))))}else if(this.object.isOrthographicCamera){const n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),n!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Pe||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Pe||this._lastTargetPosition.distanceToSquared(this.target)>Pe?(this.dispatchEvent(qe),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ht/60*this.autoRotateSpeed*t:ht/60/60*this.autoRotateSpeed}_getZoomScale(t){const o=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*o)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,o){et.setFromMatrixColumn(o,0),et.multiplyScalar(-t),this._panOffset.add(et)}_panUp(t,o){this.screenSpacePanning===!0?et.setFromMatrixColumn(o,1):(et.setFromMatrixColumn(o,0),et.crossVectors(this.object.up,et)),et.multiplyScalar(t),this._panOffset.add(et)}_pan(t,o){const i=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;et.copy(a).sub(this.target);let s=et.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/i.clientHeight,this.object.matrix),this._panUp(2*o*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(o*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,o){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),a=t-i.left,s=o-i.top,n=i.width,g=i.height;this._mouse.x=a/n*2-1,this._mouse.y=-(s/g)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const o=this.domElement;this._rotateLeft(ht*this._rotateDelta.x/o.clientHeight),this._rotateUp(ht*this._rotateDelta.y/o.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let o=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),o=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),o=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),o=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),o=!0;break}o&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const o=this._getSecondPointerPosition(t),i=.5*(t.pageX+o.x),a=.5*(t.pageY+o.y);this._rotateStart.set(i,a)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const o=this._getSecondPointerPosition(t),i=.5*(t.pageX+o.x),a=.5*(t.pageY+o.y);this._panStart.set(i,a)}}_handleTouchStartDolly(t){const o=this._getSecondPointerPosition(t),i=t.pageX-o.x,a=t.pageY-o.y,s=Math.sqrt(i*i+a*a);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),a=.5*(t.pageX+i.x),s=.5*(t.pageY+i.y);this._rotateEnd.set(a,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const o=this.domElement;this._rotateLeft(ht*this._rotateDelta.x/o.clientHeight),this._rotateUp(ht*this._rotateDelta.y/o.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const o=this._getSecondPointerPosition(t),i=.5*(t.pageX+o.x),a=.5*(t.pageY+o.y);this._panEnd.set(i,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const o=this._getSecondPointerPosition(t),i=t.pageX-o.x,a=t.pageY-o.y,s=Math.sqrt(i*i+a*a);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const n=(t.pageX+o.x)*.5,g=(t.pageY+o.y)*.5;this._updateZoomParameters(n,g)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let o=0;o<this._pointers.length;o++)if(this._pointers[o]==t.pointerId){this._pointers.splice(o,1);return}}_isTrackingPointer(t){for(let o=0;o<this._pointers.length;o++)if(this._pointers[o]==t.pointerId)return!0;return!1}_trackPointer(t){let o=this._pointerPositions[t.pointerId];o===void 0&&(o=new rt,this._pointerPositions[t.pointerId]=o),o.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const o=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[o]}_customWheelEvent(t){const o=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(o){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Aa(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function Ra(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function La(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fo),this.state=Z.NONE;break;case 1:const t=this._pointers[0],o=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:o.x,pageY:o.y});break}}function ja(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Jt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Z.DOLLY;break;case Jt.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Z.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Z.ROTATE}break;case Jt.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Z.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Z.PAN}break;default:this.state=Z.NONE}this.state!==Z.NONE&&this.dispatchEvent(Le)}function Oa(e){switch(this.state){case Z.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Z.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Z.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Fa(e){this.enabled===!1||this.enableZoom===!1||this.state!==Z.NONE||(e.preventDefault(),this.dispatchEvent(Le),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(fo))}function Ia(e){this.enabled!==!1&&this._handleKeyDown(e)}function Na(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Gt.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=Z.TOUCH_ROTATE;break;case Gt.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=Z.TOUCH_PAN;break;default:this.state=Z.NONE}break;case 2:switch(this.touches.TWO){case Gt.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Z.TOUCH_DOLLY_PAN;break;case Gt.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Z.TOUCH_DOLLY_ROTATE;break;default:this.state=Z.NONE}break;default:this.state=Z.NONE}this.state!==Z.NONE&&this.dispatchEvent(Le)}function Va(e){switch(this._trackPointer(e),this.state){case Z.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Z.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Z.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Z.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Z.NONE}}function Wa(e){this.enabled!==!1&&e.preventDefault()}function Ua(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ya(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ba(e,t,o){const{geometry:i}=e,a=new he;for(const A of["position","normal","bindPoint"])a.setAttribute(A,i.attributes[A]);a.setIndex(i.index);const s=i.attributes.position.clone().setUsage(Ve),n=i.attributes.normal.clone().setUsage(Ve);a.setAttribute("prevPos",s),a.setAttribute("prevNormal",n);const g=new Bt,z=new Bt,y=new Pt({uniforms:{now:{value:g},last:{value:z}},vertexShader:`
  attribute vec3 prevPos,prevNormal,bindPoint;
  uniform mat4 now,last;
  varying vec4 prior;
  void main(){
    float head=smoothstep(.57,.81,bindPoint.z)*smoothstep(.16,.35,bindPoint.y);
    float leg=1.-smoothstep(-.56,-.15,bindPoint.y);
    float reach=mix(.064,mix(.025,.013,head),max(head,leg));
    // The short coat around the eyes must follow the mobile lid margin.
    float face=smoothstep(.807,.878,bindPoint.z)*smoothstep(.298,.363,bindPoint.y);
    reach*=1.-.77*face;
    prior=last*vec4(prevPos+prevNormal*reach,1.);
    gl_Position=now*vec4(position+normal*reach,1.);
  }`,fragmentShader:`
  varying vec4 prior;
  uniform vec2 inverseSize;
  void main(){
    vec2 v=prior.xy*.5/prior.w+.5-gl_FragCoord.xy*inverseSize;
    gl_FragColor=vec4(v,prior.w,1./gl_FragCoord.w);
  }`}),T=new bt(1,1,{type:Ft,minFilter:We,magFilter:We});y.uniforms.inverseSize={value:new rt};const m=new pt(a,y),l=new qt;m.frustumCulled=!1,l.add(m);const v=new Bt;let x=!1;return{target:T,update(A,O){const U=A,R=O;T.setSize(U,R),y.uniforms.inverseSize.value.set(1/U,1/R),v.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),g.multiplyMatrices(v,e.matrixWorld),x||z.copy(g);const h=t.getClearAlpha();try{t.setClearAlpha(0),t.setRenderTarget(T),t.render(l,o)}finally{t.setClearAlpha(h)}s.array.set(i.attributes.position.array),n.array.set(i.attributes.normal.array),s.needsUpdate=n.needsUpdate=!0,z.copy(g),x=!0}}}const qa=`
uniform sampler2D motion,history;
uniform float memory;
// Reconstruct moving fibers without repeatedly widening a single hair
// by a bilinear pixel on every frame. The central two taps of each axis
// share a filtered sample. Keep a separate linear depth estimate.
vec3 sampleCoat(vec2 uv){
 vec2 c=uv/pixel-.5;
 vec2 f=fract(c),b=floor(c)+.5;
 vec2 a=-.5*f*(1.-f)*(1.-f);
 vec2 d=-.5*f*f*(1.-f);
 vec2 m=1.-a-d;
 vec2 t=(b+f*(.5+f*(2.-1.5*f))/m)*pixel;
 vec2 lo=(b-1.)*pixel,hi=(b+2.)*pixel;
 vec3 sum=m.x*m.y*texture2D(history,t).rgb;
 sum+=m.y*(a.x*texture2D(history,vec2(lo.x,t.y)).rgb+d.x*texture2D(history,vec2(hi.x,t.y)).rgb);
 sum+=m.x*(a.y*texture2D(history,vec2(t.x,lo.y)).rgb+d.y*texture2D(history,vec2(t.x,hi.y)).rgb);
 return sum/(m.x+m.y-m.x*m.y);
}
// Compare history to the same local foreground against the exposed
// background. A black sample outside the silhouette is not black hair.
vec3 neighbor(vec2 p,vec3 under){
 vec4 sample1=texture2D(frame,p);
 return sample1.rgb+under*(1.-sample1.a);
}
vec3 stabilize(vec2 p,vec3 color,float depth,vec3 under){
 vec4 vel=texture2D(motion,p);
 if(vel.w<=.01||abs(depth-vel.w)>.35||memory<.01)return color;
 vec2 prev=p+vel.xy;
 if(any(lessThan(prev,vec2(0.)))||any(greaterThan(prev,vec2(1.))))return color;
 vec4 old=texture2D(history,prev);
 float mismatch=abs((old.a-depth)-(vel.z-vel.w));
 float speed=length(vel.xy/pixel);
 // At a high pixel density even an idle breath can move a tuft
 // several pixels. Favor coverage where the same skin is still visible.
 float weight=memory*(1.-smoothstep(.034,.17,mismatch))*(1.-smoothstep(2.,18.,speed));
 if(weight<.01)return color;
 vec2 d=pixel*.87;
 vec3 a=neighbor(p+vec2(d.x,0.),under);
 vec3 b=neighbor(p-vec2(d.x,0.),under);
 vec3 c=neighbor(p+vec2(0.,d.y),under);
 vec3 e=neighbor(p-vec2(0.,d.y),under);
 vec3 lo=min(color,min(min(a,b),min(c,e)));
 vec3 hi=max(color,max(max(a,b),max(c,e)));
 vec3 sampleRGB=sampleCoat(prev);
 vec3 apron=.003+.19*(hi-lo);
 vec3 prior=clamp(sampleRGB,lo-apron,hi+apron);
 vec3 diff=abs(sampleRGB-prior)/(.42+.58*hi);
 weight*=1.-smoothstep(.038,.23,max(diff.r,max(diff.g,diff.b)));
 return mix(color,prior,weight);
}
`;function Ha(e,t,o){const i=new Bt,a=new Bt,s=I(),n=I(),g=I(),z=[-1,1].map(T=>I(T*(Ao+.012),Eo,Co+.051)),y=t.geometry.attributes.position;return T=>{i.multiplyMatrices(e.matrixWorldInverse,t.matrixWorld),a.multiplyMatrices(i,o.m),n.setFromMatrixColumn(a,2).normalize();const m=-s.copy(T).applyMatrix4(e.matrixWorldInverse).z;let l=0,v=1/0;for(const O of z){if(s.copy(O).applyMatrix4(a),s.z>-.09)continue;const U=-s.z,R=-n.dot(g.copy(s).normalize());s.applyMatrix4(e.projectionMatrix);const h=Math.max(Math.abs(s.x),Math.abs(s.y)),P=Q(-.2,.25,R)*Q(1.14,.78,h);P>.025&&(v=Math.min(v,U)),l=Math.max(P,l)}if(l>.999)return v;let x=1/0,A=m;for(let O=0;O<y.count;O+=13){if(s.fromBufferAttribute(y,O).applyMatrix4(i),s.z>-.084)continue;const U=-s.z;s.applyMatrix4(e.projectionMatrix);const R=s.x*s.x+s.y*s.y;if(R>.68)continue;const h=U+R*(.19+U*.69);h<x&&(x=h,A=U)}return l>.025?Ro(A,v,l):A}}const Za=`
 uniform sampler2D frame,frontDepth;
 uniform float focus,aperture,near,far;
 vec3 photograph(vec2 uv){
  vec3 original=texture2D(resolved,uv).rgb;
  float density=texture2D(frame,uv).a;
  if(density<.01)return original;
  float z=near*far/(far-texture2D(frontDepth,uv).x*(far-near));
  float fallback=texture2D(resolved,uv).w;
  if(density<.999&&z>fallback+.15)z=fallback;
  vec2 extent=vec2(textureSize(resolved,0));
  float span=abs(z-focus);
  float band=.021+.048*min(focus,2.6);
  float coc=max(0.,span-band)/max(.17,z);
  float radius=min(.008,aperture*.53*coc/max(.66,focus-.13))*extent.y;
  if(radius<.31)return original;
  vec3 sum=original;
  float count=1.;
  vec2 disk=vec2(.621,.784);
  mat2 spin=mat2(-.737369,.67549,-.67549,-.737369);
  for(int i=0;i<32;i++){
    disk=spin*disk;
    vec2 q=uv+disk*sqrt((float(i)+.56)/32.)*radius/extent;
    vec4 other=texture2D(resolved,q);
    float separation=abs(z-other.a);
    float inFront=1.-smoothstep(.02,.11,separation);
    float same=1.-smoothstep(.06,.29,separation);
    float w=mix(inFront,same,smoothstep(.04,.29,span));
    sum+=w*other.rgb;
    count+=w;
  }
  return mix(original,sum/count,smoothstep(.31,1.18,radius)*smoothstep(.06,.86,density));
 }
`;function Xa(e,t,o,i,a,s,n){const g=Ba(i,e,t);let z=!0;const y=()=>new bt(1,1,{type:Ft,depthBuffer:!1});let T=y(),m=y();const l=new bt(1,1,{type:Ft,depthTexture:new Ue(1,1)}),v=new bt(1,1,{type:Ft,samples:4,depthTexture:new Ue(1,1)}),x=new rt,A={frontDepth:{value:v.depthTexture},aperture:{value:.036},motion:{value:g.target.texture},history:{value:T.texture},memory:{value:0},frame:{value:v.texture},background:{value:l.texture},depth:{value:l.depthTexture},focus:{value:2.92},pixel:{value:x},near:{value:t.near},far:{value:t.far}},O=new qt,U=new Ae(-1,1,1,-1,0,1),R=new Pt({uniforms:A,depthTest:!1,depthWrite:!1,vertexShader:`
 varying vec2 p;
 void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
 varying vec2 p;
 uniform sampler2D frame,background,depth,frontDepth;
 uniform float focus,near,far,aperture;
 uniform vec2 pixel;
 ${qa}
 float zAt(vec2 st){return near*far/(far-texture2D(depth,st).x*(far-near));}
 void main(){
  float z=zAt(p);
  vec4 cover=texture2D(frame,p);
  vec2 o=pixel*.52;
  cover=cover*.53+.1175*(texture2D(frame,p+o)+texture2D(frame,p-o)+texture2D(frame,p+vec2(o.x,-o.y))+texture2D(frame,p-vec2(o.x,-o.y)));
  // Premultiplied coverage from the multisampled strands. The room
  // behind them remains available even below a mostly opaque pixel.
  float envelope=texture2D(motion,p).w;
  float visible=near*far/(far-texture2D(frontDepth,p).x*(far-near));
  float depthHere=envelope>.01&&envelope<z+.19?envelope:visible;
  if(cover.a>=.9999){
   gl_FragColor=vec4(stabilize(p,cover.rgb,depthHere,texture2D(background,p).rgb),depthHere);
   return;
  }
  // A thin lens with a circle of confusion measured relative to
  // sensor height. A narrow in-focus band follows the cat, so a
  // macro view can still resolve the cornea and the near-side fur.
  float dz=z-focus;
  float band=.16+min(.38,focus*.13);
  float coc=clamp((abs(dz)-band)/max(.08,z),0.,1.);
  float radius=min(.018,aperture*coc/max(.38,focus-.13));
  radius*=dz>0.?1.:.43;
  vec3 value=texture2D(background,p).rgb;
  if(radius>.00035){
    float weight=1.;
    mat2 spin=mat2(-.737369,.67549,-.67549,-.737369);
    float spinAngle=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))*6.28;
    vec2 d=vec2(cos(spinAngle),sin(spinAngle));
    for(int i=0;i<51;i++){
      d=spin*d;
      vec2 q=p+d*sqrt((float(i)+.6)/51.)*radius*vec2(pixel.x/pixel.y,1.);
      float sampleZ=zAt(q);
      float w=dz>0.?smoothstep(focus+.12,focus+.72,sampleZ):
                   1.-smoothstep(.02,.12,abs(z-sampleZ));
      value+=texture2D(background,q).rgb*w;
      weight+=w;
    }
    value/=weight;
  }
  value=mix(value,vec3(.37,.345,.308),.034*smoothstep(3.,14.,z));
  vec3 under=value;
  value=value*(1.-cover.a)+cover.rgb;
  if(cover.a>.001)value=stabilize(p,value,depthHere,under);
  gl_FragColor=vec4(value,depthHere);
 }`});O.add(new pt(new Ct(2,2),R));const h=new qt,P=new Pt({depthTest:!1,depthWrite:!1,uniforms:{resolved:{value:m.texture},frontDepth:A.frontDepth,frame:A.frame,aperture:A.aperture,focus:A.focus,near:A.near,far:A.far},vertexShader:R.vertexShader,fragmentShader:`
 varying vec2 p;
 uniform sampler2D resolved;
 ${Za}
 void main(){
  vec3 value=photograph(p);
  // Keep tone mapping out of the lighting history.
  vec2 off=(p-.5);
  value*=1.018-.58*dot(off,off);
  // Resolve two bands of local brightness before printing to the
  // display. Measure distance in stops so that the fine partings in
  // sunlit white fur survive the shoulder of the film curve. Only
  // borrow from the same depth and exposure range to avoid halos.
  vec2 pitch=1./vec2(textureSize(resolved,0));
  vec3 luma=vec3(.2126,.7152,.0722);
  vec4 center=texture2D(resolved,p);
  float L=dot(value,luma);
  float printDetail=0.;
  if(L>.41&&texture2D(frame,p).a>.01){
    float gray=log2(.016+dot(center.rgb,luma));
    vec2 delta=vec2(0.),weight=vec2(1.);
    vec2 direction=vec2(.414,.910);
    mat2 spin=mat2(-.737369,.67549,-.67549,-.737369);
    float size=clamp(.015/pitch.y,10.,29.);
    for(int i=0;i<28;i++){
      direction=spin*direction;
      float r=(float(i)+.85)/28.;
      vec2 offset=direction*(1.12+size*r*r);
      vec4 sampleColor=texture2D(resolved,p+offset*pitch);
      float difference=gray-log2(.016+dot(sampleColor.rgb,luma));
      float shared=1.-smoothstep(.026,.123,abs(sampleColor.a-center.a));
      float w=shared*(1.-smoothstep(.51,1.19,abs(difference)));
      vec2 bands=vec2(1.-smoothstep(.15,.48,r),smoothstep(.17,.59,r))*w;
      delta+=bands*difference;
      weight+=bands;
    }
    vec2 contrast=delta/weight;
    float sharp=1.-smoothstep(.055,.235,abs(center.a-focus)/max(.48,focus));
    float gain=smoothstep(.41,1.85,L)*(.17+.83*sharp);
    float lift=dot(contrast,vec2(.38,.62));
    printDetail=gain*clamp(lift,-.29,.21);
    value*=exp2(.59*printDetail);
  }
  // Spread the upper midtones over a wider range before the filmic
  // shoulder. Leave the dark interior and peak white glints alone.
  float luminance=dot(value,luma);
  float compression=.269*smoothstep(.19,.67,luminance)*(1.-smoothstep(.67,1.61,luminance));
  // The white down retains its shape in the sun. Start rolling
  // diffuse highlights before the achromatic part of the ACES fit.
  // Preserve intensity ratios between channels as the light falls.
  float shoulder=.24*smoothstep(.35,1.16,luminance);
  value*=exp2(-compression-shoulder);
  gl_FragColor=vec4(value,1.);
  #include <tonemapping_fragment>
  gl_FragColor.rgb*=exp2(printDetail*.64);
  #include <colorspace_fragment>
  gl_FragColor.rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5)*.009;
 }`});h.add(new pt(new Ct(2,2),P));const D=new Pt({depthFunc:Qo,depthWrite:!0,uniforms:{depth:A.depth},vertexShader:R.vertexShader,fragmentShader:`
   uniform sampler2D depth;
   varying vec2 p;
   void main(){
    gl_FragDepth=texture2D(depth,p).x;
    gl_FragColor=vec4(0.);
   }`}),d=new pt(new Ct(2,2),D);d.frustumCulled=!1,d.renderOrder=-1e6,a.add(d);const f=new bt(1,1,{depthBuffer:!1}),p=new Jo;function c(){const{shadowMap:b}=e,_=b.autoUpdate,r=a.visible;p.layers.mask=t.layers.mask;try{e.setRenderTarget(f),e.render(o,p),b.autoUpdate=!1,a.visible=!1,n.update(e),e.setRenderTarget(l),e.render(o,t),a.visible=r,e.setRenderTarget(v),e.render(a,t)}finally{a.visible=r,b.autoUpdate=_}}const S=Ha(t,i,s);function u(b,_){if(e.getDrawingBufferSize(x),v.width!==x.x||v.height!==x.y){for(const j of[l,v,T,m])j.setSize(x.x,x.y);z=!0}const r=.024/.27,w=t.zoom*r/(2*Math.tan(t.fov*Math.PI/360));A.aperture.value=w*w/(5.6*r),x.set(1/x.x,1/x.y);const C=Math.max(.16,S(_)),M=Math.abs(C-A.focus.value)>.27?21:13;A.focus.value+=(C-A.focus.value)*(z?1:1-ee(-M*b)),c(),A.history.value=T.texture,A.memory.value=z?0:.755+.122*ee(-b*22),e.setRenderTarget(m),e.render(O,U),P.uniforms.resolved.value=m.texture,e.setRenderTarget(null),e.render(h,U);const E=T;T=m,m=E,z=!1}return u.prepare=()=>(i.updateWorldMatrix(!0,!1),t.updateMatrixWorld(),e.getDrawingBufferSize(x),g.update(x.x,x.y),g.target.texture),u}function Ka(){const a=[[.071,.011,0],[.061,.017,.011],[.052,.013,.021],[.044,.014,.029],[.037,.019,.038],[.027,.021,.048],[.018,.021,.057],[.01,.018,.065],[.004,.012,.074],[.001,.003,.084],[0,-.013,.1],[.002,-.027,.115],[.007,-.036,.125],[.016,-.039,.135],[.047,-.043,.166]],s=2544,n=4*s,g=353**2+(n+1)*a.length,z=new $t(new Float32Array(3*g),3),y=new $t(new Float32Array(2*g),2),T=new $t(new Float32Array(2*g),2),m=new Uint32Array((352*352+n*(a.length-1))*6);let l=0,v=0;function x(h,P,D,d=-1,f=-1){const p=st.smoothstep(Math.max(Math.abs(h),Math.abs(D)),3.69,4.12),c=.0015*Math.sin(6*h+Math.cos(4*D))*Math.sin(8*D+.57*h)+p*(.003*Math.sin(12.1*h-7.9*D)+.001*Math.sin(51.7*h+49.8*D));P+=c*st.smoothstep(P,-.04,0),h+=p*(.003*Math.sin(D*4.53+h)+94e-5*Math.sin(61*D+h*4)),D+=p*(.003*Math.cos(h*6.17+D)+94e-5*Math.cos(67*h-D*4)),z.setXYZ(l,h,P,D),y.setXY(l,.5+h/8.3,.5-D/8.3),T.setXY(l++,d,f)}function A(h,P,D,d){m[v++]=h,m[v++]=P,m[v++]=D,m[v++]=P,m[v++]=d,m[v++]=D}for(let h=0;h<=352;h++)for(let P=0;P<=352;P++){const D=(P/352-.5)*8.19,d=(h/352-.5)*8.19,f=4.15-Math.max(Math.abs(D),Math.abs(d)),p=.0175-.007*st.smoothstep(.094-f,0,.039);x(D,p,d),P&&h&&A(l-1,l-352-2,l-2,l-352-3)}const O=a.length,U=2*4.072+Math.PI*.078/2;for(let h=0;h<=n;h++){const P=Math.floor(h*4/n),D=P*Math.PI/2,d=(h*4/n-P)*U,f=D+Math.max(0,d-2*4.072)/.078,p=Math.cos(f),c=Math.sin(f),S=4.072*Math.cos(D)-(Math.min(2*4.072,d)-4.072)*Math.sin(D),u=4.072*Math.sin(D)+(Math.min(2*4.072,d)-4.072)*Math.cos(D);for(let b=0;b<O;b++){const[_,r,w]=a[b],M=(38e-5*Math.cos((h*.25+w*1.86+.059*Math.sin(h*.16))*2*Math.PI)+27e-5*Math.sin(h*4.57))*Math.min(1,w*28),E=.078-_+M*st.smoothstep(w,.052,.078);x(S+p*E,r+M,u+c*E,h*.25,w),b&&h&&A(l-2-O,l-2,l-1-O,l-1)}}const R=new he;return R.setAttribute("position",z),R.setAttribute("uv",y),R.setAttribute("serge",T),R.setIndex(new $t(m,1)),R.computeVertexNormals(),R}function Ga(){let i=1381489;const a=()=>(i=Math.imul(16807,i)>>>0)/4294967296,s=new Float32Array(1048576),n=new Float32Array(1048576),g=new Uint8Array(1048576*4),z=(m,l)=>(m&1023)+1024*(l&1023),y=(m,l,v)=>Math.max(l,Math.min(m,v));for(let m=0;m<72;m++){const l=.26*a(),v=.945+.11*a();for(let x=0;x<64;x++){const A=1024*(x+l+.42*(m%2)+.27*a())/64,O=1024*(m+.29*a())/72,U=.63+.27*a(),R=7.93+2*a(),h=7.75+2.06*a(),P=.47*(a()-.5)+.27,D=v*(.84+.32*a()),d=6.28*a(),f=.29*(a()-.5);for(let p=Math.floor(O)-12;p<=O+12;p++)for(let c=Math.floor(A)-14;c<=A+14;c++){const S=(p-O)/h,u=(c-A+P*(p-O))/R+f*S*S,b=u*u+S*S;if(b>1.64)continue;const _=d+6.2*u+1.95*S+2.81*S*S,r=Math.cos(_),w=Math.sin(2*_+.62*S+.66*r),C=Math.cos(24*u+1.32*S+3.8*r),M=a()-.5,E=U*(1-.553*b)+.081*r+.056*w+.021*C+.045*M,j=z(c,p);E<=s[j]||(s[j]=E,n[j]=D*(.591+.673*E+.132*r+.082*w+.092*C+.122*M))}}}for(let m=0;m<1024;m++)for(let l=0;l<1024;l++){const v=z(l,m),x=s[z(l-1,m)]-s[z(l+1,m)],A=s[z(l,m-1)]-s[z(l,m+1)];g[4*v]=y(128+226*x,0,255),g[4*v+1]=y(128+226*A,0,255),g[4*v+2]=y(126*n[v]+18*(a()-.5),0,255),g[4*v+3]=y(255*s[v],0,255)}const T=new ta(g,1024,1024);return T.wrapS=T.wrapT=co,T.anisotropy=8,T.minFilter=so,T.magFilter=ea,T.generateMipmaps=!0,T.needsUpdate=!0,T}function $a(e,t,o){const i=Ga();e.normalScale.setScalar(.146),e.onBeforeCompile=a=>{o(a),a.uniforms.wool={value:i},a.vertexShader=`
   uniform sampler2D wool,pressure;
   attribute vec2 serge;
   varying vec4 cloth;
  `+a.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   cloth=vec4(position.xz,serge);
   float margin=4.15-max(abs(position.x),abs(position.z));
   float free=smoothstep(.055,.094,margin);
   float load=textureLod(pressure,position.xz/8.3+.5,0.).x;
   float bunching=textureLod(wool,position.xz/.942,4.8).w-.53;
   transformed.y+=free*(.0058+.022*bunching*(1.-load)-.0072*load);
  `),a.fragmentShader=`
   uniform sampler2D wool,pressure;
   varying vec4 cloth;
  `+a.fragmentShader.replace("#include <map_fragment>",`
   #include <map_fragment>
   vec2 matPoint=cloth.xy;
   vec2 st=matPoint/8.3+.5;
   float load=texture2D(pressure,st).x;
   vec2 distortion=.0037*sin(matPoint.yx*13.+.81*cos(matPoint*7.23))+.00083*sin(matPoint.yx*73.31+cos(matPoint*31.));
   vec2 c=matPoint+distortion;
   vec2 weave=c/.942;
   vec2 du=dFdx(weave),dv=dFdy(weave);
   vec3 eye=normalize(vViewPosition*mat3(viewMatrix));
   float slopeFade=1.-smoothstep(.0026,.016,length(du)+length(dv));
   float rim=step(0.,cloth.w);
   // Trace through the upper fibers rather than warping a single sheet.
   // The coverage ramp and fixed gradients keep subpixel loops stable.
   vec2 ray=-eye.xz/max(.217,eye.y)*.0062*slopeFade*(1.-.8*load)*(1.-rim);
   float transparency=1.;
   vec4 loop=vec4(0.);
   for(int i=0;i<7;i++){
    float down=(float(i)+.5)/7.;
    vec4 strand=textureGrad(wool,weave+ray*down,du,dv);
    float cover=i==6?1.:smoothstep(.88,1.12,strand.w+down);
    loop+=strand*(transparency*cover);
    transparency*=1.-cover;
   }
   // Fine fibers bridge the crowns of successive loops. They follow
   // the same twist but are combed flat at the pressure points.
   vec4 nap=texture2D(wool,mat2(3.83,-.39,-1.06,1.39)*weave);
   vec2 slope=(.86*(loop.rg-.5)+.39*(nap.rg-.5))*(1.-.68*load);
   // Flatten pile beneath the pad and tip the adjacent loops toward
   // the depression. A released patch catches the light as it rises.
   vec2 stepX=vec2(.019/8.3,0.);
   slope+=.194*vec2(texture2D(pressure,st+stepX).x-texture2D(pressure,st-stepX).x,
                     texture2D(pressure,st+stepX.yx).x-texture2D(pressure,st-stepX.yx).x);
   float occlusion=textureGrad(wool,weave-vec2(.0047,.0013),du,dv).w-loop.w;
   float shadow=1.-.24*smoothstep(.03,.39,occlusion);
   float lightness=(loop.b*.82+nap.b*.314+.339)*shadow;
   // Slubs follow the warp farther than the weft. Vary the tint very
   // slightly across batches of yarn, keeping the undercoat neutral.
   float dye=.21*(texture2D(wool,c*vec2(.037,.273)).b-.5);
   dye+=.24*(texture2D(wool,c*.012).b-.5);
   dye+=.21*(texture2D(wool,c*vec2(.119,.86)).b-.5);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*vec3(.287,.410,.616),.8);
   diffuseColor.rgb*=vec3(1.113,1.091,1.061)*(lightness+dye);
   diffuseColor.rgb*=1.-.077*load;
   // The border is dyed in the weave. Let the two yarn colors cross
   // at the last row of loops instead of printing a hard stripe on top.
   vec2 a=abs(c+.0037*(loop.w-.51));
   float edge=4.15-max(a.x,a.y);
   float footprint=max(.0025,.73*fwidth(edge));
   vec3 lines=abs(edge-vec3(.224,.348,.387))-vec3(.062,.012,.008);
   float band=dot(vec3(1.,.94,.7),1.-smoothstep(-footprint,footprint,lines));
   diffuseColor.rgb*=1.-vec3(.273,.441,.498)*band;
   diffuseColor.rgb*=1.+.22*pow(1.-abs(eye.y),3.);
   // The overcast cord runs around the rolled hem, including its
   // vertical face. Use arc length, not a planar projection, here.
   float winding=cloth.z+.059*sin(.64*cloth.z)+1.86*cloth.w;
   float crisp=1.-smoothstep(.13,.59,fwidth(winding));
   float rib=6.283185*winding;
   float channel=1.-smoothstep(.001,.018,abs(cloth.w-.024));
   vec4 cord=texture2D(wool,vec2(cloth.z*.117+cloth.w,cloth.w*2.3));
   float fine=1.-smoothstep(.053,.233,fwidth(winding));
   if(rim>.5){
    float twist=sin(3.*rib+cloth.w*271.+.86*cos(rib)+.72*cord.y);
    float yarnLight=(.993+.096*crisp*cos(rib)+.094*fine*twist)*(.691+.62*cord.b);
    diffuseColor.rgb=diffuse*vec3(.288,.388,.544)*yarnLight*(1.-.39*channel);
    diffuseColor.rgb*=mix(.47,1.,smoothstep(-.037,.014,chamber.y));
    vec2 edgeNormal=sign(matPoint)*max(vec2(0.),abs(matPoint)-4.072);
    vec2 tangent=normalize(vec2(-edgeNormal.y,edgeNormal.x)+vec2(.000001));
    slope=tangent*(.074*crisp*sin(rib)+.098*fine*twist+.52*(cord.x-.5));
   }
  `).replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,slope.y)*1.08);
  `)},t.onBeforeCompile=a=>{o(a),a.fragmentShader=a.fragmentShader.replace("#include <aomap_fragment>",`
   #include <aomap_fragment>
   vec2 hem=abs(chamber.xz)-4.072;
   float gap=max(0.,length(max(hem,vec2(0.)))+min(0.,max(hem.x,hem.y))-.078);
   float slit=1.-.613*exp(-53.*gap)-.246*exp(-14.*gap);
   reflectedLight.indirectDiffuse*=slit;
   reflectedLight.indirectSpecular*=slit;
   reflectedLight.directDiffuse*=mix(.34,1.,slit);
   reflectedLight.directSpecular*=slit;
  `)}}const Me={x:6.61,z:-3.86},mo=`
     float rot=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))*.85;
     mat2 turn=mat2(-.737369,.67549,-.67549,-.737369);
     vec2 ray=vec2(cos(rot),sin(rot));
     float spread=0.,weight=0.;
     for(int j=0;j<23;j++){
      // A nested search keeps low blockers in the estimate instead
      // of jumping from a pin-sharp cast to a soft shadow mid-stride.
      float reach=float(j)/22.;
      vec2 offset=ray*(.00018+.012*reach*reach);
      vec2 tex=(floor((shadowCoord.xy+offset)*shadowMapSize)+.5)/shadowMapSize;
      float gap=shadowCoord.z+.775*(tex.y-shadowCoord.y)-unpackRGBAToDepth(texture2D(shadowMap,tex));
      float w=smoothstep(.00009,.00063,gap)/(1.+max(0.,gap)*12.);
      spread+=w*clamp(gap,0.,.131);weight+=w;
      ray=turn*ray;
     }
     float radius=.00069+.091*spread/max(weight,.11);
     shadow=0.;weight=0.;
     for(int j=0;j<59;j++){
      float r=(float(j)+.5)/59.;
      vec2 offset=ray*sqrt(r)*radius*(.86+1.09*r*r);
      // On this level rug the slope is 21/35.9 times the
      // horizontal run of the key per unit drop. Move the receiver
      // depth with the sample to keep toe contacts attached.
      vec2 tex=(floor((shadowCoord.xy+offset)*shadowMapSize)+.5)/shadowMapSize;
      float compare=shadowCoord.z+.775*(tex.y-shadowCoord.y)-.000091;
      float w=1.-.68*r;
      shadow+=texture2DCompare(shadowMap,tex,compare)*w;
      weight+=w;
      ray=turn*ray;
     }
     shadow=mix(.129,1.,shadow/weight);
`;function Qa(e){const t=new bt(1344,1344,{format:io,depthBuffer:!1}),o=new Ae(-1,1,1,-1,0,1),i={value:t.texture},a={value:!1},s={value:null},n=new pt(new Ct(2,2),new Pt({uniforms:{key:s,shadowMapSize:{value:e.shadow.mapSize},fromWorld:{value:e.shadow.matrix},offset:{value:e.shadow.normalBias},bias:{value:e.shadow.bias}},depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:`
   varying vec2 mat;
   void main(){mat=position.xy*4.15;gl_Position=vec4(position.xy,0.,1.);}
  `,fragmentShader:`
   #include <packing>
   varying vec2 mat;
   uniform mat4 fromWorld;
   uniform sampler2D key;
   uniform vec2 shadowMapSize;
   uniform float bias,offset;
   float texture2DCompare(sampler2D depths,vec2 uv,float d){
    return step(d,unpackRGBAToDepth(texture2D(depths,uv)));
   }
   void main(){
    vec4 shadowCoord=fromWorld*vec4(mat.x,.0233+offset,mat.y,1.);
    shadowCoord.z+=bias;
    float shadow;
    ${mo.replaceAll("shadowMap,","key,")}
    gl_FragColor=vec4(shadow);
   }
  `}));return n.frustumCulled=!1,{beam:i,hasBeam:a,update(g){e.shadow.map&&(s.value=e.shadow.map.texture,g.setRenderTarget(t),g.render(n,o),a.value=!0)}}}function Ja(e,t,o,i,a,s,n,g,z,y){const T=Qa(y);let m=33827;const l=()=>(m=Math.imul(16807,m)>>>0)/4294967296;new ao().load("/cat-home-simulator/assets/garden.hdr",r=>{r.mapping=ho,e.background=r,e.backgroundIntensity=2.2,e.backgroundBlurriness=.06,e.backgroundRotation.y=1.91});const v=i(9651762),x=i(15785917),A=i(3559747),O=new Yt({metalness:.74,roughness:.35,color:12025666});function U(r){_a(e,r),r.uniforms.beam=T.beam,r.uniforms.hasBeam=T.hasBeam,r.fragmentShader=`uniform sampler2D beam;uniform bool hasBeam;
`+r.fragmentShader;const w=la.shadowmap_pars_fragment,C=w.indexOf("#if defined( SHADOWMAP_TYPE_PCF )",w.indexOf("float getShadow(")),M=w.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )",C);C!==-1&&M>C&&(r.fragmentShader=r.fragmentShader.replace("#include <shadowmap_pars_fragment>",w.slice(0,C)+`
    #if defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_PCF )
     vec2 atFloor=chamber.xz/8.3+.5;
     if(hasBeam&&max(abs(chamber.x),abs(chamber.z))<4.03&&chamber.y>-.01){
      shadow=texture2D(beam,atFloor).x;
     }else{
      ${mo}
     }
    `+w.slice(M)))}$a(g,z,U);const R=n("rough_linen",2,3,16774891,.91,.42);R.color.setRGB(2.1,1.56,.94),R.side=be,R.transparent=!0,R.opacity=.8,R.depthWrite=!1;for(const r of[-1,1]){const w=new Ct(1,1,84,28),C=w.attributes.position;for(let E=0;E<C.count;E++){const j=C.getX(E)+.5,F=C.getY(E)+.5,Y=39*j+F*.77;C.setXYZ(E,.14*dt(Y)+.04*dt(Y*2)+.21*(1-F)**9,.023+.04*ce(Y)+9.59*F,r*((j-.5)*(1.65+.55*(1-F))+.36*dt(xt*F)))}w.computeVertexNormals();const M=o(w,R,-7.38,0,r*4.02);M.castShadow=!1}o(new fe(.045,.045,10.63,18),O,-7.45,9.61,0).rotation.x=xt/2;for(let r=0;r<4;r++)t(7,.11,1.12,-2.2,.19+r*1.47,7.08,a,.02);for(let r=0;r<4;r++)t(.1,4.54,1.09,-5.66+r*2.306,2.36,7.08,a,.01);t(7.02,4.39,.085,-2.2,2.38,7.612,a),t(6.94,.174,.96,-2.2,.047,7.08,a,.014);const h=[];function P(r,w,C,M,E,j,F=!1){const Y=[9659479,4743507,6250608,11628361,14140829,9261383,7703943,3756125],H=new Tt(Y[Math.floor(l()*Y.length)]),G=new Tt(14337680).multiplyScalar(.82+.36*l()),J=new Tt(14266211).multiplyScalar(.49+.48*l()),X=F?.14*(l()-.5):.048*(l()-.5);function B(V,$,it,ut,ct,gt,nt,yt=0,vt=0){const Wt=yt?new po(ut,ct,gt,1,yt):new uo(ut,ct,gt).toNonIndexed();c(Wt,nt),vt&&Wt.rotateZ(vt),Wt.translate(V,$,it),F&&Wt.rotateZ(Math.PI/2),h.push(Wt.rotateY(X).translate(r,w,C))}B(0,0,0,M-.021,E-.024,j-.047,G);for(const V of[-1,1])B(V*(M/2-.006),0,.019,.012,E,j-.038,H,.0045);B(0,0,-j/2+.028,M,E,.057,H,.023);const K=l()>.36?[.064,.094,.77,.83,.928]:[.16,.84];for(const V of K)B(0,(V-.5)*E,-j/2-.001,M-.035,.005+.009*l(),.005,J);if(l()>.47){B(0,.21*E,-j/2-.001,M-.04,.176,.005,H.clone().multiplyScalar(.48));for(const $ of[.145,.277])B(0,.21*E+$-.21,-j/2-.005,M-.045,.005,.004,J);const V=Math.min(.043,.31*M);B(0,.21*E,-j/2-.005,V,V,.004,J,0,xt/4)}}for(let r=0;r<3;r++)for(let w=0;w<3;w++){let C=.245+r*1.47;const M=-5.581+2.306*w;if((w+r*2)%4===1){const j=r===0?4:5;for(let F=0;F<j;F++){const Y=.116+.103*l();P(M+1.07+.086*dt(F*3),C+Y*.5,7.01-.086*l(),Y,1.57+.22*l()-.113*F,.798,!0),C+=Y}continue}let E=M;for(let j=0;j<13;j++){const F=.088+.174*l(),Y=.829+.486*l(),H=.54+.19*l();if(E+F>M+2.124)break;P(E+F/2,C+Y*.5,6.61+.086*l()+H*.5,F,Y,H),E+=F+.006}}const D=Ye(h),d=n("rough_linen",.42,.56,16777215,.89,.31);d.color.setRGB(3.58,2.53,1.72),d.vertexColors=!0,o(D,d,0,0,0);const f=-4.88;o(new fe(.04,.04,1.21),O,f,5.23,7),o(new fe(.43,.47,.095,40),O,f,4.7,7),o(new fe(.51,.93,1.21,48),new Yt({color:16772549,emissive:14913616,emissiveIntensity:.4}),f,6,7);const p=[];function c(r,w){const C=new $t(new Float32Array(r.attributes.position.count*3),3);for(let M=0;M<C.count;M++)C.setXYZ(M,w.r,w.g,w.b);r.setAttribute("color",C)}function S(r,w){c(r,w),p.push(r)}for(let r=0;r<6;r++){const w=r*2.3999,C=r===3?2.51:1.46+.801*l(),M=I(ce(w),0,dt(w)),E=.47+1.05*l(),j=new oa(Array.from({length:6},(F,Y)=>{const H=Y/5;return I(0,C*H,0).addScaledVector(M,E*H**1.45+.042*H*dt(Y*3.86))}));S(new aa(j,17,.009,6,!1),new Tt(5783840));for(let F=0;F<20;F++){const Y=.175+.81*(F+.44*l())/20,H=j.getPoint(Y),G=F*2.42+w+l()*.54,J=I(ce(G),0,dt(G)),X=(.202+.241*l())*(1-.26*Y),B=.106+.112*l(),K=.49+l()*.77,V=I(-J.z,.8*l()-.4,J.x),$=new Ct(1,1,2,5),it=$.attributes.position;for(let ut=0;ut<it.count;ut++){const ct=it.getY(ut)+.5,gt=it.getX(ut),nt=H.clone().addScaledVector(J,X*ct);nt.addScaledVector(V,gt*B*dt(ct*xt)**.8),nt.y+=X*ct*(.94-ct*K)-Lo(gt)*.056*dt(ct*xt),it.setXYZ(ut,nt.x,nt.y,nt.z)}$.computeVertexNormals(),S($,new Tt(6583370).multiplyScalar(.48+.86*l()))}}o(Ye(p),new Yt({vertexColors:!0,side:be,roughness:.68}),Me.x,1.467,Me.z);for(let[r,w]of[-1.03,1.99].entries()){t(2.76,3.45,.12,w,5.86,-7.8,a,.019),t(2.57,3.25,.06,w,5.86,-7.725,s),t(2,2.64,.03,w,5.86,-7.679,x),o(new sa(.45,52),r?A:v,w+(r?-.18:.23),5.86+.62,-7.659);for(let M=0;M<3;M++){const E=new ia;E.moveTo(-1,-1.32),E.lineTo(-1,0);for(let j=0;j<=30;j++)E.lineTo(j/15-1,.22*Math.sin(j/7+M*2+r)-.38*M);E.lineTo(1,-1.32),E.closePath(),o(new na(E),[i(13997408),r?v:A,i(5125930)][M],w,5.86,-7.65+.012*M)}}const u=new Float32Array(3*430);for(let r=0;r<u.length;r+=3)u[r]=l()*8-6.8,u[r+1]=l()*5+.14,u[r+2]=l()*7-3.6;const b=new he;b.setAttribute("position",new $t(u,3));const _=new ra(b,new Pt({transparent:!0,depthWrite:!1,uniforms:{tm:{value:0}},vertexShader:`
 uniform float tm;varying float strength;
 void main(){
  vec3 pos=position+vec3(.16*sin(tm*.39+position.y),.16*cos(tm*.54+position.x*3.),.13*cos(tm*.34+position.z));
  vec4 v=modelViewMatrix*vec4(pos,1.);
  float d=-v.z;
  gl_Position=projectionMatrix*v;
  gl_PointSize=clamp(5./d,1.24,5.);
  strength=.51*smoothstep(1.1,2.5,d)*(.57+.43*sin(tm*1.48+position.y*12.));
 }`,fragmentShader:`
 varying float strength;
 void main(){gl_FragColor=vec4(1.,.91,.62,strength*(1.-smoothstep(.1,.5,length(gl_PointCoord-.5))));}`}));return e.add(_),Object.assign(r=>{_.material.uniforms.tm.value=r},{lighting:T})}const go=new jo,ts=new ca;function es(e,t){const o=(d,f,p,c,S)=>{let u=new pt(d,f);return u.position.set(p,c,S),u.castShadow=!0,u.receiveShadow=!0,e.add(u),u},i=(d,f=.82)=>new Yt({color:d,roughness:f}),a={rough_linen:[.287,.41,.616],clay_plaster:[.169,.102,.045],herringbone_parquet:[.296,.164,.076],oak_wood_planks:[.365,.181,.089]};function s(d,f,p,c,S=.82,u=.6){const b=i(c,S);for(let _ of["map","normalMap"]){let r=ts.load("/cat-home-simulator/assets/"+d+(_==="map"?"_Diffuse":"_nor_gl")+".jpg");r.wrapS=r.wrapT=co,r.repeat.set(f,p),r.anisotropy=8,_==="map"&&(r.colorSpace=da),b[_]=r}return b.userData.meanAlbedo=a[d],b.normalScale.setScalar(u),b}const n=(d,f,p,c,S,u,b,_)=>o(_?new po(d,f,p,3,_):new uo(d,f,p),b,c,S,u),g=s("herringbone_parquet",1.6,1.6,12561824,.52,.39),z=s("clay_plaster",3,2,16777215,.93,.27);z.color.setRGB(2.89,4.88,9.13);const y=i(15525337),T=s("oak_wood_planks",1,1,12823452);n(18,.2,18,0,-.14,0,g),n(18,.22,18,0,10.87,0,i(16052199));for(let d of[-1,1]){n(18,11,.2,0,5.45,d*8,z),n(18,.44,.18,0,.18,d*7.82,y,.03),n(.16,.44,16,d*7.82,.18,0,y,.03);for(const[f,p,c]of[[.067,.07,.406],[.084,.076,.013],[.112,.24,10.63],[.22,.084,10.73]])n(16,p,f,0,c,d*7.747,y,.018),n(f,p,16,d*7.747,c,0,y,.018)}n(.2,11,16,8,5.45,0,z);for(let[d,f]of[[.55,1.2],[9.75,2.5]])n(.2,f,16,-8,d,0,z);for(let d of[-1,1])n(.2,7.45,7,-8,4.8,d*7.95,z);for(let d=-4.5;d<=4.5;d+=2.25)n(.24,7.6,.105,-7.96,4.78,d,y);for(let d of[1.16,4.9,8.53])n(.24,.16,9.2,-7.96,d,0,y);n(.65,.14,9.5,-7.77,1.16,0,y,.03),n(.22,.19,9.17,-7.79,.996,0,y,.023);for(const d of[-1,1])n(.14,7.52,.22,-7.818,4.93,d*4.565,y,.02),n(.19,7.52,.048,-7.809,4.93,d*4.655,y,.012);n(.14,.22,9.36,-7.818,8.65,0,y,.02);const m=s("rough_linen",5,5,16503214,.94,.98);o(Ka(),m,0,0,0);const l=new ao().load("/cat-home-simulator/assets/loft.hdr",d=>{d.mapping=ho,e.environment=d,e.environmentIntensity=.207});e.background=new Tt(16776422),e.add(new ha(15134463,16770759,.33));const v=new Be(16770495,5.27);v.position.set(-8,6.26,-2.21).multiplyScalar(2),v.castShadow=!0,Object.assign(v.shadow.camera,{left:-10.5,right:10.5,top:15,bottom:-6,near:.1,far:36}),v.shadow.mapSize.set(3072,3072),v.shadow.normalBias=.003,v.shadow.bias=-9e-5,v.shadow.radius=4,e.add(v);const x=new Be(16771794,.228);x.position.set(3,6,4),e.add(x);const A=Ja(e,n,o,i,T,y,s,m,g,v),O=Oo(e,v,t),U=as(e),R=Fo(e,m,g,A.lighting);let h=0;function P(){--h===0&&O.bake()}function D(d,f,p,c,S,u=-.04){h++,go.load("/cat-home-simulator/assets/"+d+"/model.gltf",b=>{const _=b.scene,r=new Te().setFromObject(_),w=r.getSize(new tt),C=r.getCenter(new tt),M=new ro;_.position.set(-C.x,-r.min.y,-C.z),M.scale.setScalar(f/w.y),M.add(_),M.rotation.y=S,M.position.set(p,u,c),_.traverse(E=>{E.isMesh&&(E.castShadow=!0,E.receiveShadow=!0,E.material.roughness=Math.max(E.material.roughness,.55))}),e.add(M),O.register(M),U.register(M),P(),os(e,u+.002,.5)(p,c,w.x*f/w.y*.89,w.z*f/w.y*.89)},void 0,P)}return D("sofa_03",3.2,.8,-6,0),D("mid_century_lounge_chair",3,5.87,2.13,-2.15),D("side_table_01",1.9,-5,-5.7,.55),D("potted_plant_02",3.55,-6.16,1.88,.5),D("potted_plant_01",1.9,-5,-5.7,1,1.86),D("ceramic_vase_01",1.6,Me.x,Me.z,0),{sun:v,rug:m,hdri:l,orbit:U,floorProbe:R,canopy:O.uniforms,tick(d){O.wind(d),A(d)}}}function os(e,t,o){const i=new Pt({uniforms:{amount:{value:o}},vertexShader:`
  varying vec2 dist;void main(){dist=(uv-.5)*2.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 dist;uniform float amount;
  void main(){float d=dot(dist,dist);gl_FragColor=vec4(vec3(.006,.002,.001),amount*smoothstep(0.,1.,1.-d)*exp(-2.6*d));}`,transparent:!0,depthWrite:!1}),a=new pt(new Ct(2,2),i);return a.rotation.x=-Math.PI/2,a.position.y=t,e.add(a),(s,n,g,z,y=o)=>{a.position.x=s,a.position.z=n,a.scale.set(g,z,1),i.uniforms.amount.value=y}}function as(e){const t=[],o=new tt,i=new tt,a=[],s=new tt,n=new tt,g=new Te(new tt(-7.32,.109,-7.36),new tt(7.3,8.8,7.3)),z=h=>{const P=new Te().setFromObject(h,!0),D=P.getSize(o);P.max.y>.1&&P.min.y<9&&D.x<12&&D.z<12&&(t.push(P),a.push(P.clone().expandByScalar(.315)))};for(const h of e.children)h.isMesh&&z(h);let y=0,T=0;const m=new tt,l=new tt(0,1,0);let v=0;function x(h,P,D,d=.32){for(const f of t){if(f.distanceToPoint(h)>D+.45)continue;const p=f.clampPoint(h,m).sub(h).normalize().dot(P);if(p<=0)continue;const c=6*(1-st.smoothstep(p,0,.83));m.copy(h);for(let S=d;S<=D+.18;S+=d){m.addScaledVector(P,d);const u=f.distanceToPoint(m);D=Math.min(D,S+1.84*u*u-.17+c*Math.max(0,u-.17))}}return D}function A(h,P,D){const d=Math.min(4.68,Math.max(3.17,D.radius+.29));let f=0,p=1/0;for(const c of[-1,1]){let S=0;const u=st.euclideanModulo(c*(D.theta-P.theta),2*Math.PI);for(let b=0;b<=40;b++){const _=c*Math.min(u,b*.1);o.setFromSphericalCoords(1,D.phi,P.theta+_);const r=d-x(h,o,d,.18);S=Math.max(S,r);const C=Math.acos(Math.cos(P.theta+_-D.theta))+.14*Math.abs(_)+2*r+1.8*S*S;if(C<p&&(f=_,p=C),b*.1>=u)break}}return f}function O(h,P,D,d,f,p){const c=Math.min(4.68,Math.max(2.97,.938*P)),S=st.lerp(c,1.93,f),u=st.lerp(p?2.7:2.28,1.79,f),b=j=>d?st.lerp(S,Math.max(u,.555*S),st.smoothstep(d.dot(j),-.84,.09)):S,_=x(h,i,c+.5),r=b(i)-_,w=Math.hypot(i.x,i.z),C=j=>d&&w>.35?Math.max(0,Math.acos(st.clamp(d.dot(j)/w,-1,1))-.63):0,M=C(i);let E=0;if(r>0||M>0){let j=Math.max(0,r+.29)+M,F=0;for(const J of[-1,1])for(let X=1;X<=20&&!(d&&M<1.64&&r<.1&&J*(i.z*d.x-i.x*d.z)<-.095);X++){const B=J*X*.105;o.copy(i).applyAxisAngle(l,B);const K=x(h,o,c+.29),V=Math.max(0,b(o)+.29-K);if(V>Math.max(.6,r+.46)||d&&K<Math.min(u-.3,_-.045))break;const $=V+C(o)+.25*Math.abs(B)+(J*v<-.1?.21:0);$<j&&(j=$,F=B)}const Y=Math.min(.58,1.56*M),H=d?.72-.31*f:1.53,G=(d?2.27:4.9)*Math.abs(F);E=Math.sign(F)*Math.min(H,Math.max(4.1*r,Y),G)}v+=(E-v)*(1-Math.exp(-D*(d?4.2:8.6))),Math.abs(v)>.001&&i.applyAxisAngle(l,D*v)}function U(h,P){Math.abs(P-h.zoom)<1e-5||(h.zoom=P,h.updateProjectionMatrix())}function R(h,P){g.clampPoint(h.position,o);for(const D of a)if(D.containsPoint(s)){let d=1/0,f=0,p=0;for(let c=0;c<3;c++){const S=D.min.getComponent(c)-1e-4,u=D.max.getComponent(c)+1e-4,b=s.getComponent(c);b-S<d&&S>g.min.getComponent(c)&&(d=b-S,f=c,p=S),u-b<d&&u<g.max.getComponent(c)&&(d=u-b,f=c,p=u)}s.setComponent(f,p)}n.subVectors(o,s);for(let D=0;D<3&&n.lengthSq()>1e-14;D++){let d=1,f=-1;for(const p of a){let c=-1/0,S=d,u=-1;for(let b=0;b<3;b++){const _=n.getComponent(b),r=s.getComponent(b),w=p.min.getComponent(b)-r,C=p.max.getComponent(b)-r;if(Math.abs(_)<1e-9){if(w>=0||C<=0){S=-1;break}continue}const M=(_>0?w:C)/_,E=(_>0?C:w)/_;M>c&&(c=M,u=b),S=Math.min(S,E)}c>=0&&c<S&&(d=c,f=u)}if(s.addScaledVector(n,d),f===-1)break;s.setComponent(f,s.getComponent(f)-Math.sign(n.getComponent(f))*1e-5),n.multiplyScalar(1-d).setComponent(f,0)}P.add(n.subVectors(s,h.position)),h.position.copy(s)}return{register:z,manual:R,returnTurn:A,restore(h,P,D,d){if(D||(v=0,U(h,1-(1-h.zoom)*Math.exp(-d*5))),!y)return;const f=h.position.distanceTo(P);if(!D||Math.abs(f-T)>1e-4){y=0;return}i.subVectors(h.position,P).normalize(),h.position.copy(P).addScaledVector(i,y)},frame(h,P,D,d,f=!0,p=null,c=0){h.position.y=Math.max(.109,h.position.y);const S=h.position.distanceTo(P);i.subVectors(h.position,P).normalize(),d&&f&&S>2.25?(O(P,S,D,p,c,h.aspect<.82),h.position.copy(P).addScaledVector(i,S)):v=0;let u=S;for(const r of["x","y","z"]){if(Math.abs(i[r])<1e-4)continue;const w=r==="y"?i.y>0?8.8:.109:Math.sign(i[r])*7.3;u=Math.min(u,(w-P[r])/i[r])}u=x(P,i,u,.108),y&&(u=Math.min(u,S-(S-T)*Math.exp(-D*5.24))),u=Math.max(.39,Math.min(S,u)),y=S-u>.002?S:0;const b=(u-.65)/Math.max(1,S-.65),_=d&&y?Math.max(h.aspect<.82?.57:.615,b):1;U(h,Math.min(_,1-(1-h.zoom)*Math.exp(-D*6.5))),y&&(T=u,h.position.copy(P).addScaledVector(i,u)),s.copy(h.position)}}}const _t=document.querySelector("#view");_t.setAttribute("aria-label","Maddie in the sunroom");const wt=new pa({canvas:_t,antialias:!1,powerPreference:"high-performance"});wt.shadowMap.enabled=!0;wt.shadowMap.type=ua;wt.toneMapping=fa;const se=new qt,L=new no(36,1,.018,80);ae("code");const It=es(se,wt);ae("room");const Ze=Po(2),q=new Ea(L,_t);q.enableDamping=!0;q.dampingFactor=.14;q.minDistance=.39;q.maxDistance=10;q.maxPolarAngle=xt*.57;q.zoomSpeed=.63;q.panSpeed=.76;q.rotateSpeed=.62;let kt=!0,ot=!1,Ot=!1,St=0,yo=.709;const ke=[],je=()=>N(1,lt(1.66,.756/L.aspect)),Oe=-1.84,pe=()=>I(2.28,.756,1.69).multiplyScalar(N(1,.886/L.aspect/je()));function vo(){L.aspect=innerWidth/innerHeight;const e=1-document.querySelector("#actions").getBoundingClientRect().top/innerHeight;yo=N(.32,lt(.76,1-2*e-.043)),ke.length=0;for(const[o,i,a]of[[".brand",-1,1],["#options",1,1],["#info",-1,-1]]){const s=document.querySelector(o).getBoundingClientRect(),n=i>0?s.left:innerWidth-s.right,g=a>0?s.bottom:innerHeight-s.top;ke.push({x:i,y:a,side:2*(n-6)/innerWidth-1,limit:N(.32,1-2*(g+5)/innerHeight)})}const t=L.aspect>1?lt(.14,N(0,e-.108)*.59):0;L.fov=2*Math.atan(Math.tan(.1*xt)*je()/(1-2.2*t))*180/xt,t?L.setViewOffset(innerWidth,innerHeight,0,innerHeight*t,innerWidth,innerHeight):L.clearViewOffset()}function wo(){vo(),kt&&!Ot&&L.position.distanceToSquared(q.target)>.001&&(L.position.sub(q.target).setLength(pe().length()).add(q.target),St=0),wt.setPixelRatio(Math.min(2,Math.max(1.35,devicePixelRatio))),wt.setSize(innerWidth,innerHeight,!1)}window.onresize=wo;wo();q.target.set(0,.371,.138).applyAxisAngle(I(0,1),Oe);L.position.copy(q.target).add(pe().applyAxisAngle(I(0,1),Oe));const[ss,is,ns,rs]=await Promise.all([go.loadAsync("/cat-home-simulator/assets/juniper-mesh.glb"),Ne("/cat-home-simulator/assets/maddie.webp",void 0,Ze),Ne("/cat-home-simulator/assets/juniper-iris.webp",void 0,Ze),fetch("/cat-home-simulator/assets/self-shadow.bin").then(e=>e.arrayBuffer()).then(e=>new Uint8Array(e))]);ae("shape");ae("surfaces");const mt=ss.scene,Dt=mt.getObjectByProperty("isMesh",!0);se.add(mt);mt.position.y=.727;Dt.castShadow=Dt.receiveShadow=!0;Dt.material.roughness=.96;const at=Io(Dt),Ht=No(mt),k=Ht.s;k.maddie=!0;k.heading=mt.rotation.y=Oe;const Xe=Xa(wt,L,se,Dt,mt,at.head,It.floorProbe),ls=Sa(mt,Dt),Fe=ka(mt,at,ns,se,It.canopy),cs=Vo(Dt,at,It,is,rs,wt,Fe.room),we=Wo();ae("coat");ae("actors");Fe.shadeWhiskers(Dt.material.uniforms);const Ke=I(),Ge=I();function te(e=!0){kt=!0,Ot=!1,e&&(Vt=!1,de=0,Qt=!1),ot=e&&{elapsed:0}}function hs(e,t){const o=new _e().setFromVector3(pe());if(!ot.elapsed){const y=new _e().setFromVector3(I().subVectors(L.position,q.target));o.theta+=k.heading,ot.turn=It.orbit.returnTurn(t,y,o),ot.duration=.52+.49*N(Math.abs(ot.turn),Math.abs(y.phi-o.phi)),y.radius=N(q.minDistance,y.radius-St),ot.start=y}ot.elapsed+=e;const{start:i,turn:a,duration:s,elapsed:n}=ot,g=st.smoothstep(n,0,s),z=st.lerp(i.radius,o.radius,st.smoothstep(n,0,lt(.68,s)));L.position.setFromSphericalCoords(z+St,st.lerp(i.phi,o.phi,g),i.theta+a*g).add(q.target),n>=s&&(ot=!1)}const Et=za(se,Ht);Ta(wt,se,mt,Et.ball);const ds=Uo(Ht,te,()=>{Ht.call(L.position),te(!1)},we,()=>{Xt(),Et.toss(),te(!1)});vo();const ft=new Set;window.addEventListener("keydown",e=>{e.metaKey||e.ctrlKey||e.altKey||(e.code==="Space"&&(e.preventDefault(),e.repeat||te()),e.key==="Escape"&&(document.querySelector("#guide").hidden=!0),ft.add(e.key.toLowerCase()))});window.addEventListener("keyup",e=>ft.delete(e.key.toLowerCase()));const Zt=new ma,Ce=new rt;function Ee(e){Ce.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),Zt.setFromCamera(Ce,L)}const ps=Yo(Dt);function us(e){Ee(e);const t=ps(Zt);return t?at.bindHit(t):null}const xo=new rt;function bo(e){const t=us(e);return t&&(xo.copy(Ce),t.pressure=Mt||e.type==="pointerdown"?e.pointerType==="pen"?Math.min(1.24,.42+e.pressure):1:.58),t}function fs(){const e=Nt.current().applyMatrix4(Dt.matrixWorld);Zt.setFromCamera(xo,L);const t=Mt?.078:.056;return Zt.ray.distanceSqToPoint(e)>t*t}let Nt=null,Mt=!1,Ie=-1,At=!1,$e=-4;const oe=new Set;function Xt(){Nt=null,_t.classList.remove("pet")}function ms(){Mt=At=!1,oe.clear(),q.enabled=!0,Xt(),ft.clear()}window.addEventListener("blur",ms);_t.addEventListener("pointerdown",e=>{if(ot=!1,oe.add(e.pointerId),(e.button===2||e.shiftKey)&&(kt=!1,Vt=!0,St=0),oe.size>1){At=!0,Mt=!1,Ot=!0,Vt=!0,Xt();return}if(e.button===0&&Et.ball.visible&&(Ee(e),Zt.intersectObject(Et.ball,!1).length)){e.stopImmediatePropagation(),Et.toss(),te(!1);return}if(e.button===0&&!e.shiftKey&&(Nt=bo(e))){_t.setPointerCapture(e.pointerId),e.pointerType!=="touch"&&e.stopImmediatePropagation(),Mt=!0,Ie=k.time;return}if(At=!0,Xt(),e.button===0&&k.time-$e<.33){Ee(e);const t=Zt.ray.intersectPlane(new lo(I(0,1,0),-.02),I());t&&N(Math.abs(t.x),Math.abs(t.z))<4.2&&(t.y=0,Ht.act("walk",t),te(!1))}e.button===0&&($e=k.time)},!0);_t.addEventListener("pointermove",e=>{if(At&&oe.has(e.pointerId)&&(Vt=!0),!(At||e.pointerType!=="mouse"&&!Mt)){if(Mt&&e.stopImmediatePropagation(),Nt=bo(e),Ie=k.time,!Nt&&kt){const t=Zt.ray.at(Math.max(.15,L.position.distanceTo(q.target)-.56),I());k.look={p:t,time:k.time}}_t.classList.toggle("pet",!!Nt)}},!0);for(let e of["pointerup","pointercancel","lostpointercapture"])_t.addEventListener(e,t=>{oe.delete(t.pointerId),oe.size||(Mt=!1,At=!1,Xt())},!0);_t.addEventListener("pointerleave",()=>{Mt||Xt()});_t.addEventListener("wheel",()=>{ot=!1,Ot=!0,St=0,Vt=!0},{passive:!0});const ye=I(),re=I(),Qe=I(),W=I(),Lt=I(),Je=I(),_o=I();let Ut=0,De=-10,Vt=!1,de=0,Qt=!1;const Rt=I();let le=0;function gs(e){if(Vt||ot||At||Mt)return le=0,(Vt||ot)&&(Qt=!1),null;if(k.toy?(de=k.time+6.5,Qt=!0):k.mode!=="sit"&&k.mode!=="lie"&&k.mode!=="nap"&&(Qt=!1),k.time>=de)return le=0,null;W.subVectors(L.position,q.target);const t=Math.atan2(W.y,Math.hypot(W.x,W.z)),o=k.toy?.005:Math.asin(pe().normalize().y),i=k.toy?4.48:3.24,a=ee(-e*i),s=t-o,n=le+i*s,g=o+(s+e*n)*a;le=(le-e*i*n)*a;const z=W.length();if(W.y=0,W.setLength(z*Math.cos(g)),W.y=z*Math.sin(g),L.position.copy(q.target).add(W),!Qt)return null;if(W.setFromMatrixColumn(at.head.m,2).transformDirection(mt.matrix),W.y=0,W.normalize(),k.toy)Rt.subVectors(k.toy,k.pos),Rt.y=0,Rt.normalize(),W.lerp(Rt,.36),k.hunt.watch&&(Rt.set(Math.sin(k.heading),0,Math.cos(k.heading)),W.lerp(Rt,.58));else{const y=k.mode==="nap",T=k.heading+(y?.29*k.motion.settle:0);Rt.set(Math.sin(T),0,Math.cos(T)),W.lerp(Rt,y?.93:.77)}return W.normalize()}const to=I(),eo=I();let oo=!1;function ys(e,t){const o=ot?pe().length():L.position.distanceTo(q.target)-St;ye.subVectors(q.target,L.position).normalize(),re.crossVectors(ye,L.up).normalize(),Qe.crossVectors(re,ye).normalize();const i=Math.tan(.1*xt)*je(),a=L.aspect<.82,s=k.mode==="stretch"?a?.774:.855:a?.822:.932,n=i*L.aspect*s;let g=0,z=-1/0,y=-1/0;function T(x,A,O=!1){W.copy(x),O||W.applyMatrix4(mt.matrix),W.sub(e);const U=W.dot(Qe),R=W.dot(re),h=W.dot(ye)+o,P=O?.62:U<0&&Math.abs(R)<h*i*.98?.728:.907;g=N(g,(Math.abs(U)+A)/(i*P)-h),z=N(z,(A-R)/n-h),y=N(y,(A+R)/n-h)}T(at.head.pos,.31);for(const x of[-1,1]){const A=W.set(x*.211,.725,.705).applyMatrix4(at.head.m);T(A,.034)}for(let x=1;x<at.tail.bones.length;x++)T(at.tail.bones[x].pos,.13);const m=at.tail.bones.at(-1).pos;oo&&(k.toy||k.time<de)&&(eo.subVectors(m,to).multiplyScalar(.24/t).clampLength(0,.6),T(eo.add(m),.145)),to.copy(m),oo=!!k.toy||k.time<de;const l=k.motion;if(l.reach>.01&&T(W.set(0,.4+1.23*l.reach,-.84),.103),k.mode==="stretch"){const x=Math.min(1,1.57*(1-Math.min(1,k.sit+k.lie)),2*(1-l.reach));T(W.set(0,.263,-.68-1.26*x),.098);const A=lt(1,5.1*l.reach)*(1-l.raise)*(1-l.trail);T(W.set(.18*l.lead,-.655,.62+.88*A),.099)}for(const x of at.legs)T(x.foot.pos,.084);if(k.mode==="walk"&&!a){const x=st.smoothstep(1-N(k.sit,k.lie),0,.88);T(W.set(0,-.674,.4+.78*x),.085)}if(Ut>0&&T(Lt,.111,!0),a)return e.addScaledVector(re,(y-z)*n*.5),N(g,.5*(z+y));const v=N(-.29,lt(.29,(N(0,y)-N(0,z))*n*.42));return e.addScaledVector(re,v),N(g,z+v/n,y-v/n)}function vs(){L.updateMatrixWorld();const e=L.projectionMatrix.elements,t=e[0],o=e[5],i=e[9];let a=1;function s(n,g,z=!1){W.copy(n),z||W.applyMatrix4(mt.matrix),W.applyMatrix4(L.matrixWorldInverse);const y=Math.max(.18,-W.z);a=N(a,(Math.abs(W.x)+g)*t/(y*.959),(W.y+g)*o/(y*(.946+i)),(g-W.y)*o/(y*(yo-i)));for(const{x:T,y:m,side:l,limit:v}of ke){const x=l>0?(T*W.x+g)*t/(y*l):1/0;a=N(a,lt(x,(m*W.y+g)*o/(y*(v+m*i))))}}Ut>0&&s(_o,.104,!0),s(at.head.pos,.261);for(const n of[-1,1])s(W.set(n*.211,.725,.705).applyMatrix4(at.head.m),.034);for(const n of at.legs)s(n.foot.pos,.084);for(const n of at.tail.bones)s(n.pos,.107);a>1&&(L.zoom=N(L.aspect<.82?.208:.282,L.zoom/a),L.updateProjectionMatrix())}function ws(e){let t=Number(ft.has("w")||ft.has("arrowup"))-Number(ft.has("s")||ft.has("arrowdown")),o=Number(ft.has("d")||ft.has("arrowright"))-Number(ft.has("a")||ft.has("arrowleft")),i=Number(ft.has("e"))-Number(ft.has("q"));if(t||o||i){kt=!1,ot=!1,Vt=!0,St=0;const a=L.getWorldDirection(I());a.y=0,a.normalize();const s=a.clone().multiplyScalar(t).addScaledVector(I(-a.z,0,a.x),o);s.y=i,s.normalize().multiplyScalar(3*e),L.position.add(s),q.target.add(s)}if(It.orbit.restore(L,q.target,kt,e),kt){const a=k.mode!=="lie"&&k.mode!=="nap"?4*k.lie*(1-k.lie):0,s=I(k.pos.x,.649-.278*k.lie-.06*k.sit+.264*k.motion.reach+.093*a,k.pos.z);!k.toy&&L.aspect>=.82&&(s.y-=.104*k.walk);const n=.138+.174*k.motion.reach+(L.aspect<.78?.069:0);s.add(I(n*Math.sin(k.heading),0,n*Math.cos(k.heading))),k.toy?De=k.time:(k.mode!=="sit"||ot)&&(De=-10);const g=lt(1,N(0,(De+1.64-k.time)/1.14));if(g>0){const U=Et.ball.position;Ut>0?Lt.subVectors(U,Je).multiplyScalar(.187/e).clampLength(0,.34):Lt.set(0,0,0);const R=g*g*(3-2*g);Lt.add(U),Lt.y=.114,Lt.lerp(s,1-R),_o.lerpVectors(s,U,R),Je.copy(U),s.x+=.357*(Lt.x-s.x),s.z+=.357*(Lt.z-s.z),s.y-=.118*R}Ut=g,ot&&hs(e,s);const z=N(.764*Ut,.62*Math.max(k.stretch,k.motion.reach)),y=Ot?0:N(z,lt(L.aspect<.82?4.6:2.92,ys(s,e))),T=k.mode==="stretch",m=L.aspect<.82,l=T&&!m?8.4:Ut>0?6.2:12,v=(y-St)*(1-ee(-e*(y>St?l:2.6))),x=T?lt(v,e*(m?7.5:4.3)):v;Ot||L.position.addScaledVector(L.position.clone().sub(q.target).normalize(),x),St+=x;const A=m&&(T||Ut>0)?14:ot||m?9:6,O=s.sub(q.target).multiplyScalar(1-ee(-e*A));q.target.add(O),L.position.add(O)}if(q.update(),kt){const a=gs(e),s=Qt&&!k.toy?k.lie:0;It.orbit.frame(L,q.target,e,!Ot,!At&&!ot,a,s)}else It.orbit.manual(L,q.target);L.lookAt(q.target),kt&&!Ot&&!At&&vs()}let xe;document.addEventListener("visibilitychange",()=>{xe=void 0});wt.setAnimationLoop(e=>{const t=xe===void 0?.016666666666666666:Math.min(.16,Math.max(.001,(e-xe)*.001));xe=e;const o=k.time,i=Math.ceil(t/.04),a=t/i;Nt&&(!Mt&&k.time-Ie>1.64||fs())&&Xt(),Ht.touch(Nt,t);const s=we.jaw;for(let n=0;n<i;n++)Et.tick(a),Ht.tick(a,L.position,at.head.pos,s),at.pose(k,a,n===i-1);Fe(k,wt),ws(t),ds(),cs(k,t,L,Xe.prepare()),we.on&&(L.worldToLocal(Ke.copy(at.head.pos).applyMatrix4(mt.matrix)),L.worldToLocal(Ge.copy(Et.ball.position)),we.update(k,Ke,at.legs,Et,Ge,o)),It.tick(k.time),ls(wt),L.updateMatrixWorld(),Xe(t,q.target),k.time>.15&&So()});
