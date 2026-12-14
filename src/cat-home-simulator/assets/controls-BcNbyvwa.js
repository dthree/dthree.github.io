import{aQ as va,aq as fr,ao as ea,a3 as Fn,V as it,d as Dt,s as eo,B as Co,c as jt,D as Po,M as ho,z as wi,aE as xi,G as Ms,S as ba,o as Wo,p as dr,F as Fs,t as Cn,R as ka,aN as Ln,aF as vi,aR as ur,Q as cs,E as pr,a4 as Ma,m as mr,U as gr,ak as yr,q as wr,al as bi,v as Yt,aS as xr,W as vo,N as ro,ab as vr,b as jo,aT as br,l as bn,C as Ao,f as Is,L as dn,H as wo,O as sn,P as ki,aD as Mi,e as za,aO as kr,aP as Mr,aM as Ps,aU as In,aV as zr,aW as Ta,aj as Sn,a8 as Tr,Y as un,aL as Ro,aX as Aa,aY as Ar,aZ as Sr,a_ as Rr,a$ as Lr,aC as ms,aB as Zo,b0 as _r,b1 as $n,b2 as Ko,b3 as Er,b4 as Fr,a2 as Ir,aH as Pr,aJ as zi,a0 as Cr,ap as jr,b5 as Dr,b6 as Or,b7 as Nr,b8 as Br,u as ta,b9 as Ur,ba as qr,bb as Vr,bc as qs,bd as Hr,a as Ti,be as Yr,bf as Gr,bg as Ba,bh as Xr,bi as $r,bj as Wr,h as Zr,bk as Kr,bl as Qr,bm as Jr,bn as ec,bo as Ai,bp as Ua,bq as qa,br as Va,bs as Ha,g as tc,bt as oc,bu as nc,bv as sc}from"./BufferGeometryUtils-CgriWSbE.js";import{s as ac,b as ic,d as rc}from"./load-progress-BQzUl-4T.js";const Si=typeof createImageBitmap=="function",cc=Si?new va().setResponseType("blob"):new fr;async function f1(t,o=new ea,s,n){o.flipY=!1,o.colorSpace=Fn,o.anisotropy=8;async function a(e){const i=await cc.loadAsync(e,c=>{c.total>0&&s?.(t,.95*Math.min(1,c.loaded/c.total))});return Si?createImageBitmap(i,{premultiplyAlpha:"none",colorSpaceConversion:"none"}):i}try{o.image=await a(t)}catch(e){if(!n)throw e;o.image=await a(n)}return o.needsUpdate=!0,s?.(t,1),o}const{min:oa,max:hn,cos:lc,sin:Vs,PI:gs,abs:zs,sqrt:Ya}=Math,gn=64,yo=64;function It(t,o,s){const n=oa(1,hn(0,(s-t)/(o-t)));return n*n*(3-2*n)}const Ga=new WeakMap;let ys;function hc(t){const{position:o,bindPoint:s}=t.geometry.attributes,n=new it;let a=Ga.get(s);if(!a){a=[];for(let c=0;c<s.count;c++)zs(s.getX(c))<.067&&s.getY(c)>.311&&s.getY(c)<.444&&s.getZ(c)>.895&&a.push(c);Ga.set(s,a)}const e=65,i=new Float32Array(e*e);return{trace(c){i.fill(.89);for(const h of a){n.fromBufferAttribute(o,h).applyMatrix4(c);const d=32+n.x*500,l=(n.y-.305)*500;for(let r=hn(0,Math.floor(l)-2);r<=oa(e-1,l+2.5);r++){const f=n.z-42e-5*(r-l)**2;for(let u=hn(0,Math.floor(d)-2);u<=oa(e-1,d+2.5);u++){const w=r*e+u;i[w]=hn(i[w],f-42e-5*(u-d)**2)}}}},depth(c,h){const d=32+c*500,l=(h-.305)*500;if(d<0||d>=e-1||l<0||l>=e-1)return .89;const r=Math.floor(d),f=Math.floor(l),u=f*e+r,w=d-r,m=l-f;return((1-w)*i[u]+w*i[u+1])*(1-m)+((1-w)*i[u+e]+w*i[u+e+1])*m}}}function fc(t,o){const s=yo*(gn+1),n=M=>M<.782?M:.782+.218*Vs(.5*gs*(M-.782)/.218),a=new eo(new Float32Array(s*3),3),e=new Co;if(ys)e.setIndex(ys.index);else{const M=new eo(new Float32Array(s*2),2),z=[];for(let T=0;T<=gn;T++)for(let A=0;A<yo;A++){const S=T*yo+A,_=T*yo+(A+1)%yo;M.setXY(S,A*2*gs/yo,n(T/gn)),T<gn&&z.push(S,S+yo,_,_,S+yo,_+yo)}e.setIndex(z),ys={uv:M,index:e.index}}e.setAttribute("position",a),e.setAttribute("uv",ys.uv);const i=new eo(new Float32Array(s*3),3);i.needsUpdate=!0,e.setAttribute("normal",i);const c=new jt({side:Po,vertexShader:`
   varying vec3 N,V,surfaceUV;
   void main(){
    vec4 at=modelViewMatrix*vec4(position,1.);
    N=normalMatrix*normal;
    V=-at.xyz;
    float end=max(0.,(uv.y-.782)/.218);
    surfaceUV=vec3(sin(uv.x)*sqrt(max(0.,1.-end*end)),.992-position.z,uv.y);
    gl_Position=projectionMatrix*at;
   }`,fragmentShader:`
   varying vec3 N,V,surfaceUV;
   float speck(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1091,.2134,.1437));
    q+=dot(q,q.yzx+43.31);
    return fract((q.x+q.y)*q.z);
   }
   // A staggered, irregular field of soft points. The highlight sits
   // on the leading face of each papilla. No square texel boundaries.
   vec3 papillae(vec2 p){
    p.x+=.17*p.y;
    vec2 cell=floor(p);
    vec3 relief=vec3(0.);
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
     vec2 id=cell+vec2(i,j);
     float r=speck(id);
     vec2 d=p-id-.5-.72*(vec2(r,speck(id+51.86))-.5);
     d.y-=.11*d.x*d.x;
     float rise=exp(-dot(d,d)*(8.+6.*r));
     relief+=vec3(rise,rise*d*5.);
    }
    return relief;
   }
   void main(){
    vec3 n=normalize(N),view=normalize(V);
    if(dot(n,view)<0.)n=-n;
    vec2 st=surfaceUV.xz*vec2(34.,128.);
    st+=.37*sin(st.yx*.771)+.5*cos(st*.327);
    vec3 ridge=papillae(st);
    float noise=ridge.x-.24;
    float grain=papillae(vec2(.58*st.x-.36*st.y,.36*st.x+.58*st.y)*3.2).x-.26;
    float fade=1.-smoothstep(.42,1.8,length(fwidth(st)));
    vec3 l=normalize(mat3(viewMatrix)*vec3(-.78,.6,.24));
    float tip=smoothstep(.19,.93,surfaceUV.z);
    float edge=smoothstep(.66,.985,abs(surfaceUV.x));
    float mid=1.-smoothstep(.0,.19,abs(surfaceUV.x+.045*sin(9.*surfaceUV.z)));
    float openAir=1.-smoothstep(.028,.065,surfaceUV.y);
    float shade=(.48+.38*tip+.18*dot(l,n))*(.98-.105*mid+.135*edge)*(.31+.69*openAir);
    vec3 dye=mix(vec3(.087,.014,.018),vec3(.514,.146,.151),tip);
    vec3 r=normalize(n+fade*.127*vec3(ridge.yz+.32*vec2(grain,noise),0.));
    float window=pow(max(0.,dot(r,normalize(view+l))),43.);
    float top=pow(max(0.,dot(r,normalize(view+mat3(viewMatrix)*vec3(.42,.86,.32)))),36.);
    vec3 glint=vec3(1.,.92,.9)*(.53*window+.26*top)*(.29+.71*openAir);
    float damp=pow(1.-clamp(dot(n,view),0.,1.),3.);
    gl_FragColor=vec4(dye*shade*(1.+fade*(.145*noise+.083*grain))+tip*(glint+.034*damp),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),h=new ho(e,c);h.name="Tongue curl",h.frustumCulled=!1,h.visible=!1,t.add(h);const d=o.reduce((M,z)=>zs(M.x)<zs(z.x)?M:z),l=t.geometry.attributes.position,r=hc(t),f=new Dt,u=new it,w=new it,m=new wi(Array.from({length:7},()=>new it)),g=new it,p=new it,y=new it,x=new it;return(M,z)=>{const T=M.lick??0;if(h.visible=T>0&&T<1,!h.visible)return;f.copy(z.m).invert(),r.trace(f),u.fromBufferAttribute(l,d.base).applyMatrix4(f),w.fromBufferAttribute(l,d.top).applyMatrix4(f);const A=.51*u.y+.49*w.y,S=M.maddie&&!M.meet?.lick,_=M.lickSide??1,v=_*(S?It(.252,.736,T)*.038-.006:It(.303,.768,T)*.039-.008),k=.396-.017*It(.55,.846,T),b=m.points;if(b[0].set(0,A,.909),S){const I=It(.5,.81,T);b[1].set(.02*v,A,.925),b[2].set(.046*v,A+.001,.937),b[3].set(.117*v,A+.007,.949),b[4].set(.4*v,.362-.001*I,.963-.002*I),b[5].set(.719*v,.377-.009*I,.978-.009*I),b[6].set(v,k-.003,.976-.014*I)}else b[1].set(0,A,.938),b[2].set(.13*v,A-8e-4,.947),b[3].set(.36*v,A+.002,.958+.001*It(.525,.78,T)),b[4].set(.57*v,.349,.956+.002*It(.513,.79,T)),b[5].set(.84*v,.363,.965-.006*It(.52,.787,T)),b[6].set(v,k,.969-.014*It(.49,.81,T));if(M.meet?.lick){const I=It(.35,.78,T);b[3].set(.002,A-.003,.963),b[4].set(.004,A-.008,.983),b[5].set(.005,A-.018+.012*I,1.009),b[6].set(.006,A-.034+.027*I,1.058-.011*I)}m.updateArcLengths();const L=S?It(.064,.491,T)*It(.933,.536,T):It(.041,.476,T)*It(.938,.54,T),E=.12+.88*L,P=S?It(.23,.68,L):0;for(let I=0;I<=gn;I++){const D=n(I/gn),B=E*D;m.getPointAt(B,g),m.getTangentAt(B,p),x.set(1,0,0).addScaledVector(p,-p.x).normalize(),y.crossVectors(p,x);const H=hn(0,(D-.782)/.218),q=Ya(hn(0,1-H*H)),j=P*It(.25,.76,D),N=(.012+.0052*It(.3,.84,D)+.0028*j)*q,X=(.00455+.00123*Vs(gs*D)+56e-5*j)*q;for(let oe=0;oe<yo;oe++){const ee=oe*2*gs/yo,ne=Vs(ee),le=ne*N,se=X*lc(ee)+q*(.00177*ne*ne-66e-5*Math.exp(-54*ne*ne)+.0016*j*ne*_),Q=g.x+x.x*le,F=g.y+x.y*le,U=g.z+x.z*le,O=U+y.z*se;if(S){const pe=Q+y.x*se,de=F+y.y*se,ie=r.depth(pe,de)+.0015+.0028*It(.372,.353,de)-O,C=It(.331,.345,de)*It(.922,.937,O),te=.34*(ie+Ya(ie*ie+.004*.004));a.setXYZ(I*yo+oe,pe,de,O+C*te);continue}const $=r.depth(Q,F),Z=hn(0,$+.0046*q-U),ae=It(.331,.344,F)*It(.18,.47,B),fe=.001+.004*It(.015,.033,zs(Q))+.0042*It(.37,.343,F),ue=hn(.91*Z,$+fe-O);a.setXYZ(I*yo+oe,Q+y.x*se,F+y.y*se,O+ae*ue)}}a.needsUpdate=!0,e.computeVertexNormals(),h.matrixAutoUpdate=!1,h.matrix.copy(z.m),h.matrixWorldNeedsUpdate=!0}}function dc(t,o){const s=t.getObjectByName("Tongue curl"),n=s.geometry.attributes.position,a=Array.from({length:7},()=>new it),e=new Dt,i=new it;return o.lickPath={value:a},o.intoMouth={value:e},o.licking={value:!1},()=>{if(o.licking.value=s.visible,!!s.visible){s.updateWorldMatrix(!0,!1),e.copy(s.matrixWorld).invert();for(let c=0;c<7;c++){const h=Math.round((.28+.11*c)*gn)*yo;a[c].fromBufferAttribute(n,h).lerp(i.fromBufferAttribute(n,h+yo/2),.5)}}}}const Ri=`
 uniform bool licking;
 uniform mat4 intoMouth;
 uniform vec3 lickPath[7];
 vec3 lipContact(vec3 p){
  vec3 samplePoint=(intoMouth*vec4(p,1.)).xyz;
  vec3 a=lickPath[0],s=vec3(.49,1.,1.);
  float r=.05;
  for(int i=1;i<=6;i++){
   vec3 b=lickPath[i],d=s*(b-a),q=s*(samplePoint-a);
   float t=clamp(dot(d,q)/max(1.e-9,dot(d,d)),0.,1.);
   float tip=max(0.,(float(i)+t-5.2)*.56);
   r=min(r,length(q-d*t)+.0033*tip*tip);
   a=b;
  }
  float cover=1.-smoothstep(.004,.021,r);
  return vec3(1.)-vec3(.49,.62,.6)*cover;
 }
`,{abs:so,sin:Xa,min:ns,max:uc,exp:Ts}=Math;function co(t,o,s){const n=uc(0,ns(1,(s-t)/(o-t)));return n*n*(3-2*n)}const Li=.3453,_i=.0187,Ei=.0098;function Bo(t){return Li-_i*co(-.012,.046,t)+Ei*co(.033,.077,t)}const pc=`
 float lipAt(float x){
  return ${Li}-${_i}*smoothstep(-.012,.046,x)+${Ei}*smoothstep(.033,.077,x);
 }
`;function mc(t){const o=t.attributes.position,s=t.index.array,n=o.count,a=new Float64Array(n),e=[],i=new Map,c=[],h=[];for(let l=0;l<n;l++){const r=so(o.getX(l)),f=o.getY(l)-Bo(r);a[l]=f,so(f)<195e-6&&r<.071&&o.getZ(l)>.843&&(a[l]=f<0?-195e-6:195e-6,o.setY(l,Bo(r)+a[l]))}function d(l,r){if(a[l]<0==a[r]<0||o.getZ(l)<.843||o.getZ(r)<.843)return null;l>r&&([l,r]=[r,l]);let f=0,u=1;for(let p=0;p<18;p++){const y=(f+u)*.5;o.getY(l)*(1-y)+o.getY(r)*y-Bo(so(o.getX(l)*(1-y)+o.getX(r)*y))<0==a[l]<0?f=y:u=y}const w=(f+u)*.5,m=o.getX(l)*(1-w)+o.getX(r)*w;if(so(m)>.066)return null;const g=l*n+r;if(!i.has(g)){const p=n+c.length*2,y={i:l,j:r,t:w,x:m,top:p,base:p+1,id:c.length};i.set(g,y),c.push(y)}return i.get(g)}for(let l=0;l<s.length;l+=3){const r=s[l],f=s[l+1],u=s[l+2];let w=d(r,f),m=d(f,u),g=d(u,r);if(!w&&!m&&!g){e.push(r,f,u);continue}let p=r,y=f,x=u;if(!w&&m||m&&g?(p=f,y=u,x=r,w=m,m=g):g&&(p=u,y=r,x=f,m=w,w=g),!m){e.push(p,w.top,x,w.top,y,x);continue}const M=a[p]>=0,z=M?w.top:w.base,T=M?m.top:m.base;e.push(p,z,x,z,T,x,M?w.base:w.top,y,M?m.base:m.top),h.push(w.id,m.id)}if(!h.length)throw Error("Missing lip edge");for(const[l,r]of Object.entries(t.attributes)){const f=r.itemSize,u=new Float32Array((n+2*c.length)*f);u.set(r.array);for(const{i:w,j:m,t:g,x:p,top:y,base:x}of c){for(let M=0;M<f;M++){const z=u[w*f+M]*(1-g)+u[m*f+M]*g;u[y*f+M]=u[x*f+M]=z}if(l==="position"){const M=ns(so(a[w]),so(a[m])),z=ns(13e-5,.22*M)*co(.061,.035,so(p));u[y*3+1]=Bo(so(p))+z,u[x*3+1]=Bo(so(p))-z}}t.setAttribute(l,new eo(u,f))}return t.setIndex(e),t.computeVertexNormals(),{pairs:c,segments:h}}function gc(t,o){const s=new Float32Array(t.count);for(let n=0;n<t.count;n++){const a=t.getZ(n),e=so(t.getX(n)),i=t.getY(n);if(a<.72||i<.162||i>=Bo(e))continue;const c=Bo(e)-i,h=co(.054,.01,e-.42*c),d=1-.164*co(.026,.066,e);s[n]=co(.741,.894,a)*h*d*co(.176,.278,i)}for(const{top:n}of o.pairs)s[n]=0;return s}const Hs=new Map;function yc(t,o){const s=t*(o?2:1);if(Hs.has(s))return Hs.get(s);const n=new ba(1,24,24),a=n.attributes.position;for(let e=0;e<a.count;e++){const i=a.getY(e),c=(1-i)*.5,h=o?1-.48*c-.17*c*c:.782+.056*c,d=o?c*c*(.61-.1*t):.11*c,l=o?c:c+.98*c*c*(1-c);a.setXYZ(e,a.getX(e)*h-t*d,-l,a.getZ(e)*h-(o?.91:.18)*c*c)}return n.computeVertexNormals(),Hs.set(s,n),n}function wc(t,o){const s=new Ms;s.name="Teeth",s.matrixAutoUpdate=!1,t.add(s);const n=new jt({uniforms:{open:{value:0}},vertexShader:`
   varying vec3 N,eye;
   varying float edge,shade;
   void main(){
    edge=-position.y;
    // Less light reaches the short row under the philtrum.
    shade=smoothstep(.008,.012,length(modelMatrix[1].xyz));
    N=normalMatrix*normal;
    vec4 v=modelViewMatrix*vec4(position,1.);
    eye=-v.xyz;gl_Position=projectionMatrix*v;
   }`,fragmentShader:`
   varying vec3 N,eye;
   varying float edge,shade;
   uniform float open;
   void main(){
    vec3 l=normalize(mat3(viewMatrix)*vec3(-.85,.52,.12));
    float key=max(0.,dot(normalize(N),l));
    float wet=pow(max(0.,dot(normalize(N),normalize(l+normalize(eye)))),39.);
    float reveal=smoothstep(.23,.83,open);
    float access=smoothstep(.51,.989,edge)*reveal;
    float bloom=pow(max(0.,dot(normalize(N),normalize(normalize(eye)+mat3(viewMatrix)*vec3(.54,.38,.75)))),18.);
    float roundness=clamp(dot(normalize(N),normalize(eye)),0.,1.);
    float soft=.168+.54*key+.31*roundness;
    vec3 root=vec3(.043,.009,.008);
    vec3 color=mix(root,vec3(.325,.267,.22)*soft,access);
    color+=access*(vec3(.031,.03,.027)+.31*wet+.137*bloom);
    color*=(.14+.86*reveal)*(.52+.48*shade);
    gl_FragColor=vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),a=t.geometry.attributes.bindPoint;for(const e of[-1,1])for(let i=0;i<4;i++){const c=i===3,h=e*(c?.0264+4e-4*e:.00281+i*.00581),d=yc(e,c),l=new ho(d,n),r=c?.00425:.00321;l.scale.set(r,1,r),s.add(l);const f=o.reduce((w,m)=>so(w.x-h)<so(m.x-h)?w:m).top,u=l.position.fromBufferAttribute(a,f);u.x=h,u.z-=c?.0093:.0075,u.y+=.0049,l.scale.y=c?.01245+27e-5*e:.00738+156e-6*i}return(e,i)=>{n.uniforms.open.value=e.jaw,s.visible=e.jaw>.045,s.visible&&(s.matrix.copy(i.m),s.matrixWorldNeedsUpdate=!0)}}let xc;function vc(){const t=new ba(1,96,60),o=t.attributes.position;for(let s=0;s<o.count;s++){const n=o.getX(s),a=o.getY(s),e=o.getZ(s),i=co(.21,1,e),c=Ts(-((n/.122)**2)),h=.0021*n*n-.00139*c+.0035*i+93e-5*n;o.setXYZ(s,n*.0299*(1+.11*i),a*.0178+h,.038*e)}return t.computeVertexNormals(),t}function bc(t,o){const s=xc??=vc(),n=new jt({uniforms:{opening:{value:0}},vertexShader:`
   varying vec3 local,n,eye;
   void main(){
    local=position;
    n=normalMatrix*normal;
    vec4 v=modelViewMatrix*vec4(position,1.);
    eye=-v.xyz;
    gl_Position=projectionMatrix*v;
   }`,fragmentShader:`
   varying vec3 local,n,eye;
   uniform float opening;
   float grain(vec2 p){
    vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
   }
   void main(){
    vec3 v=normalize(eye),N=normalize(n);
    vec3 L=normalize(mat3(viewMatrix)*vec3(-.64,.55,.44));
    float sides=1.-smoothstep(.008,.025,abs(local.x));
    float tip=smoothstep(.016,.0349,local.z);
    float top=smoothstep(-.003,.008,local.y);
    float lit=.17+.64*top+.29*max(0.,dot(L,N));
    float a=(.19+.81*tip)*(.31+.69*sides);
    vec2 uv=vec2(local.x,local.y-.4*local.z);
    float speckle=grain(floor(uv*2094.))-.5;
    float streak=grain(floor(uv*vec2(908.,1392.)))-.5;
    float weight=1.-smoothstep(.0003,.0015,length(fwidth(uv)));
    vec3 tint=mix(vec3(.023,.004,.005),vec3(.243,.073,.076),a*lit);
    tint*=.67+.33*smoothstep(-.002,.008,local.y);
    float film=pow(1.-abs(dot(N,v)),3.)*tip*top;
    vec3 w=normalize(N+weight*vec3(.22*streak,.21*speckle,0.));
    float gloss=pow(max(0.,dot(normalize(L+v),w)),42.);
    gloss+=.36*pow(max(0.,dot(w,normalize(v+mat3(viewMatrix)*vec3(.28,.7,.65)))),99.);
    tint=tint*(1.+.18*weight*speckle+.11*weight*streak)+vec3(.17,.142,.143)*(gloss+.31*film)*a*(1.+weight*speckle);
    gl_FragColor=vec4(tint*(.17+.83*opening),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),a=new ho(s,n);a.matrixAutoUpdate=!1,a.name="Tongue",t.add(a);const e=o.reduce((l,r)=>so(l.x)<so(r.x)?l:r).base,i=new it,c=new it,h=new Dt,d=new xi;return(l,r)=>{const f=l.jaw;if(a.visible=f>.07,!a.visible)return;n.uniforms.opening.value=f,c.fromBufferAttribute(t.geometry.attributes.position,e);const u=co(.23,.92,f);i.set(.0013*u,-.0049-.0027*u,-.048+.0068*u),h.makeScale(.91+.09*u,f,.97),a.matrix.multiplyMatrices(r.m,h),a.matrix.setPosition(c.add(i.applyMatrix3(d.setFromMatrix4(r.m)))),a.matrixWorldNeedsUpdate=!0}}const $a=new WeakMap;function kc(t,o){const s=o+1,n=new Float64Array(s),a=new Float64Array(s),e=new Float64Array(s),i=new Float64Array(s),c=new Float64Array(t.length),h=new Float64Array(t.length*s),d=new Float64Array(s),l=new Float64Array(s),r=new Float64Array(s);for(let f=0;f<s;f++){const u=f/o,w=ns(u,1-u);d[f]=co(.43,.76,u),l[f]=97e-5*Xa(u*Math.PI*2),r[f]=Ts(-(((u-.095)/.05)**2)),n[f]=u+(.975-u)*d[f]*co(1,.9,u),e[f]=co(.019,.226,w),a[f]=.00126*Xa(ns(1,w/.085)*Math.PI),i[f]=co(.52,.21,u)}for(const{x:f,id:u}of t){c[u]=co(.061,.013,so(f));const w=Ts(-((f/.023)**2)),m=Ts(-(((so(f)-.027)/.0054)**2)),g=co(.052,.036,so(f)),p=.0016+.0014*m-27e-5*w*Math.cos(f*1025);for(let y=0;y<s;y++){const x=r[y]*g;h[u*s+y]=l[y]+.0045*w*d[y]*e[y]+x*p}}return{along:n,roll:a,wall:e,fold:i,width:c,height:h}}function Mc(t,o){const{pairs:s,segments:n}=o,a=bc(t,s),e=wc(t,s),i=fc(t,s),c=t.geometry.attributes.position.array,h=new Co,d=72,l=d+1,r=new eo(new Float32Array(s.length*l*3),3);let f=$a.get(o);if(f)h.setIndex(f.index);else{const z=[],T=new eo(new Float32Array(s.length*l*2),2);for(const{x:A,id:S}of s)for(let _=0;_<=d;_++)T.setXY(S*l+_,A,_/d);for(let A=0;A<n.length;A+=2)for(let S=0;S<d;S++){const _=n[A]*l+S,v=n[A+1]*l+S;z.push(_,v,v+1,_,v+1,_+1)}h.setIndex(z),f={uv:T,index:h.index,profile:kc(s,d)},$a.set(o,f)}h.setAttribute("position",r),h.setAttribute("uv",f.uv);const u=new jt({side:Po,uniforms:{open:{value:0}},vertexShader:`
   varying vec2 coord;
   varying vec3 wp;
   void main(){
    coord=uv;wp=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,fragmentShader:`
   varying vec2 coord;
   varying vec3 wp;
   uniform float open;
   void main(){
    float x=abs(coord.x),y=coord.y;
    float edge=min(y,1.-y);
    float lower=smoothstep(.36,.67,y);
    float rim=1.-smoothstep(.018,.098,edge);
    float roll=1.-smoothstep(.004,.055,abs(edge-.027));
    float socket=exp(-pow(abs(x-.027)/.0058,2.));
    float incisor=(1.-smoothstep(.016,.021,x))*(.5-.5*cos(1025.*x));
    float gum=exp(-pow(abs(y-.103-.009*socket-.004*incisor)/.056,2.));
    // The light reaching the palate falls off quickly behind the
    // teeth. Warm light reflected up by the tongue fills the lower lip.
    float corner=1.-smoothstep(.017,.048,x);
    float light=smoothstep(.06,.95,open)*(.33+.67*corner);
    vec3 palate=vec3(.119,.038,.034);
    vec3 moist=mix(palate,vec3(.159,.058,.054),lower);
    vec3 color=mix(vec3(.014,.0028,.0037),moist,rim*(.45+.55*roll));
    color+=vec3(.121,.031,.03)*gum*(.66+.23*socket+.16*incisor);
    color+=vec3(.045,.009,.008)*lower*smoothstep(.61,.91,y)*corner;
    vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
    vec3 v=normalize(cameraPosition-wp);
    vec3 l=normalize(vec3(-.69,.68,.25));
    float key=max(0.,dot(n,l)), facing=max(0.,dot(n,v));
    color*=.31+.78*light;
    color*=.45+.42*lower+.27*key+.17*facing;
    float wet=pow(max(0.,dot(n,normalize(l+v))),61.);
    wet+=.34*pow(max(0.,dot(n,normalize(v+vec3(.22,.84,.5)))),75.);
    float fade=1.-smoothstep(.0004,.0016,fwidth(coord.x));
    float fold=sin(coord.x*2188.+2.*sin(coord.x*961.)+y*44.);
    color*=1.+.067*fade*fold;
    color+=vec3(.17,.13,.122)*(wet+.18*pow(1.-min(facing,1.),5.))
          *(.61+.44*light)*(roll+.36*gum)*(.86+.35*fade*fold);
    gl_FragColor=vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),w=new ho(h,u);w.name="Inner lip and tongue",w.frustumCulled=!1,t.add(w);const{along:m,roll:g,wall:p,fold:y,width:x,height:M}=f.profile;return(z,T)=>{const A=T.m.elements;a(z,T),e(z,T),i(z,T);const S=z.jaw;u.uniforms.open.value=S;const _=.004+.046*S,v=.004*co(.51,.19,S);for(const{id:k,top:b,base:L}of s){const E=b*3,P=L*3,I=x[k],D=S*I,B=c[E],H=c[E+1],q=c[E+2],j=c[P],N=c[P+1],X=c[P+2];for(let oe=0,ee=k*l;oe<l;oe++,ee++){const ne=m[oe],le=1-ne,se=I*(g[oe]-_*p[oe]),Q=-I*(v*y[oe]*p[oe])-D*M[ee];r.setXYZ(ee,B*le+j*ne+A[8]*se+A[4]*Q,H*le+N*ne+A[9]*se+A[5]*Q,q*le+X*ne+A[10]*se+A[6]*Q)}}r.needsUpdate=!0}}const Fi=(t,o)=>Math.abs(t)-.218-.174*(o-.648);function Ii(t,o,s,n){const a=(i,c,h)=>Wo.smoothstep(h,i,c),e=Math.abs(t)-.142-.475*(o-.606)+.003*Math.sin(121*o+27*t);return a(-.031,-.007,e)*(1-a(.006,.022,e))*a(.557,.603,o)*(1-a(.664,.704,o))*a(.65,.703,s)*a(.015,.39,n)*(1-a(.751,.783,s))}function Pi(t,o,s,n,a){const e=(i,c,h)=>Wo.smoothstep(h,i,c);return e(-.037,-.011,t)*(1-e(.003,.016,t))*e(.536,.58,o)*(1-e(.646,.71,o))*e(.637,.684,s)*e(-.19,.35,n)*(1-e(.2,.64,a))}function zc(t,o){const{min:s,max:n,abs:a,ceil:e,floor:i,exp:c}=Math,h=(p,y,x)=>Wo.smoothstep(p,y,x),d=new Float32Array(2*o.count),l=384,r=new Float32Array(o.count),f=new Float32Array(o.count),u=o.array,w=new Float32Array(2*l*l).fill(2),m=new Float32Array(2*l*l);for(let p=0;p<o.count;p++)r[p]=(a(o.getX(p))-.23*(o.getZ(p)-.7)-.052)*l/.238,f[p]=(o.getY(p)-.507)*l/.257;const g=t.index.array;for(let p=0;p<g.length;p+=3){const y=g[p],x=g[p+1],M=g[p+2];if(f[y]<-32||u[3*y+2]<.42)continue;const z=u[3*y]<0?l*l:0,T=r[x]-r[y],A=f[x]-f[y],S=r[M]-r[y],_=f[M]-f[y],v=T*_-A*S;if(a(v)<1e-8)continue;const k=n(0,e(s(r[y],r[x],r[M]))),b=s(l-1,i(n(r[y],r[x],r[M]))),L=s(l-1,i(n(f[y],f[x],f[M])));for(let E=n(0,e(s(f[y],f[x],f[M])));E<=L;E++)for(let P=k;P<=b;P++){const I=((P-r[y])*_-(E-f[y])*S)/v,D=(T*(E-f[y])-A*(P-r[y]))/v;if(I<0||D<0||I+D>1)continue;const B=u[3*y+2]*(1-I-D)+u[3*x+2]*I+u[3*M+2]*D,H=z+E*l+P;w[H]=s(w[H],B),m[H]=n(m[H],B)}}for(let p=0;p<o.count;p++){if(r[p]<4||r[p]>l-5||f[p]<4||f[p]>l-5||o.getZ(p)<.55)continue;const y=(u[3*p]<0?l*l:0)+Math.round(f[p])*l+Math.round(r[p]);let x=0,M=0,z=0;for(let S=-4;S<=4;S+=2)for(let _=-4;_<=4;_+=2){const v=y+S*l+_,k=m[v]-w[v];if(k<.001)continue;const b=1/(1+.21*(S*S+_*_));M+=b*h((o.getZ(p)-w[v])/k,.21,.89),x+=b*k,z+=b}if(!z)continue;const T=x/z,A=h(o.getY(p),.531,.582)*h(a(o.getX(p)),.087,.145);d[2*p]=A*M/z*(1-h(T,.057,.105)),d[2*p+1]=A*c(-T*34)}return t.setAttribute("auricle",new eo(d,2)),d}function Tc(t){const{position:o}=t.attributes,s=t.index.array,{abs:n,round:a}=Math,e=new Map,i=new Int32Array(o.count).fill(-1),c=(r,f,u)=>Wo.smoothstep(u,r,f);for(let r=0;r<o.count;r++){const f=o.getX(r),u=n(f),w=o.getY(r),m=o.getZ(r);if(u<.065||w<.39||w>.785||m<.45||m>.92)continue;const g=a(f*1e5)+","+a(w*1e5)+","+a(m*1e5),p=e.get(g);if(p){p.clones.push(r),i[r]=p.id;continue}const y=w+.27*(u-.19)-.12*(m-.689),x=c(.462,.527,w)*(1-c(.556,.603,y)),M=c(.125,.177,u)*c(.583,.645,m)*(1-c(.702,.782,m)),z=c(.626,.69,w)*c(.099,.155,u);e.set(g,{id:r,clones:[r],weight:x*M+.37*z,edges:new Set}),i[r]=r}const h=new Map;for(const r of e.values())r.weight>0&&h.set(r.id,r);for(let r=0;r<s.length;r++){const f=h.get(i[s[r]]);if(f)for(let u=0;u<3;u++){const w=i[s[r-r%3+u]];w>=0&&w!==f.id&&f.edges.add(w*3)}}const d=o.array,l=new Float32Array(d.length);for(let r=0;r<34;r++){for(const{id:f,edges:u,weight:w}of h.values()){const m=f*3;let g=0,p=0,y=0;for(const z of u)g+=d[z],p+=d[z+1],y+=d[z+2];const x=.61*w,M=x/u.size;l[m]=(1-x)*d[m]+M*g,l[m+1]=(1-x)*d[m+1]+M*p,l[m+2]=(1-x)*d[m+2]+M*y}for(const{id:f}of h.values()){const u=f*3;d[u]=l[u],d[u+1]=l[u+1],d[u+2]=l[u+2]}}for(const{id:r,clones:f}of h.values())for(const u of f)u!==r&&o.copyAt(u,o,r)}function na(t,o,s=!1){const n=o.length;let a=0;for(const f of o)a+=f.ring.length;const e=new Int32Array(a),i=new Int32Array(n),c=new Int32Array(n),h=new Int32Array(n),d=new Int32Array(n),l=new Float64Array(n),r=new Float32Array(t.length);o=[...o].sort((f,u)=>(f.ring.length!==6)-(u.ring.length!==6));for(let f=0,u=0;f<n;f++){const w=o[f].ring;e.set(w,u),i[f]=u+=w.length}return f=>{let u=0,w=0;for(let p=0;p<n;p++){const y=o[p];if(!y.mix)continue;const x=p?i[p-1]:0;c[u]=x,i[p]-x===6&&w++,h[u]=y.k,l[u]=y.mix/(i[p]-x),d[u++]=i[p]}if(!u)return;let m=t,g=r;g.set(m);for(let p=0;p<f;p++){for(let x=0;x<w;x++){const M=h[x],z=m[M],T=m[M+1],A=m[M+2],S=c[x],_=e[S],v=e[S+1],k=e[S+2],b=e[S+3],L=e[S+4],E=e[S+5],P=m[_]-z+(m[v]-z)+(m[k]-z)+(m[b]-z)+(m[L]-z)+(m[E]-z),I=m[_+1]-T+(m[v+1]-T)+(m[k+1]-T)+(m[b+1]-T)+(m[L+1]-T)+(m[E+1]-T),D=m[_+2]-A+(m[v+2]-A)+(m[k+2]-A)+(m[b+2]-A)+(m[L+2]-A)+(m[E+2]-A),B=l[x];g[M]=z+(s?Math.fround(P*B):P*B),g[M+1]=T+(s?Math.fround(I*B):I*B),g[M+2]=A+(s?Math.fround(D*B):D*B)}for(let x=w;x<u;x++){const M=h[x],z=m[M],T=m[M+1],A=m[M+2];let S=0,_=0,v=0;for(let b=c[x],L=d[x];b<L;b++){const E=e[b];S+=m[E]-z,_+=m[E+1]-T,v+=m[E+2]-A}const k=l[x];g[M]=z+(s?Math.fround(S*k):S*k),g[M+1]=T+(s?Math.fround(_*k):_*k),g[M+2]=A+(s?Math.fround(v*k):v*k)}const y=m;m=g,g=y}m!==t&&t.set(m)}}const{abs:Jo,min:Ac}=Math,Je=(t,o,s)=>Wo.smoothstep(s,t,o);function Sc(t){const{position:o,bindPoint:s}=t.attributes,n=o.count,a=t.index.array,e=new Map,i=new Int32Array(n),c=[],h=[];for(let y=0;y<n;y++){const x=s.getX(y),M=s.getY(y),z=s.getZ(y);if(M<-.189||M>.576||z<.174||z>.818)continue;const T=[x,M,z].map(A=>Math.round(A*1e5)).join();if(e.has(T))h.push(y*3,3*e.get(T));else{e.set(T,y);const A=Je(.282,.473,z)*(1-Je(.627,.789,z))*Je(.006,.158,M)*(1-Je(.452,.548,M)),S=Je(.477,.639,z)*(1-Je(.737,.795+.022*Je(.028,.099,Jo(x)),z))*Je(.045,.122,M)*(1-Je(.271,.425,M)),_=Je(.508,.64,z)*(1-Je(.707,.751,z))*Je(-.041,.018,M)*(1-Je(.082,.226,M))*Je(.058,.12,Jo(x)),v=Je(.187,.242,Jo(x))*Je(.412,.489,z)*(1-Je(.535,.619,z))*Je(-.159,-.088,M)*(1-Je(-.032,.051,M)),k=Je(.566,.679,z)*(1-Je(.741,.814,z))*Je(-.128,-.06,M)*(1-Je(.057,.152,M));c[y]={k:y*3,mix:0,back:A,front:S,bow:_,arm:v,low:k,x,neighbors:new Set}}i[y]=e.get(T)}for(let y=0;y<a.length;y++){const x=a[y],M=a[y%3===2?y-2:y+1],z=i[x]||x,T=i[M]||M;z!==T&&(c[z]?.neighbors.add(T*3),c[T]?.neighbors.add(z*3))}const d=c.filter(y=>y.back+y.front+y.bow+y.low+y.arm>.006&&y.neighbors.size>=3);for(const y of d)y.ring=Int32Array.from(y.neighbors);const l=o.array,r=c.filter(({k:y,ring:x})=>x&&s.array[y+1]<.154&&s.array[y+2]>.54),f=[],u=[],w=new Dt;for(let y=0;y<n;y++){const x=s.getX(y),M=s.getY(y),z=s.getZ(y),T=Jo(x),A=Je(.525,.697,z)*(1-Je(.779,.839,z))*Je(-.165,-.008,M)*(1-Je(.217,.292+.16*T,M));A>1e-4&&u.push({k:3*y,weight:A,x})}const m=(y,x)=>Math.exp(-((y/x)**2));c.forEach(({k:y,x})=>{const M=s.array[y+1],z=s.array[y+2],T=Je(.625,.744,z)*(1-Je(.796,.879,z))*Je(.104,.228,M)*(1-Je(.335,.381,M));if(T<.001)return;const A=Math.hypot(x,z-.589),S=x/A,_=(z-.589)/A,v=M-.25*(.79-z)-.0055*Math.sin(28*x+17*z),k=v-.246-.019*S*S-.021*S,b=v-.156+.045*Math.sin(11*x-.09),L=Je(.047,.154,Jo(x)),E=.0071*m(k-.03,.033)-.0081*m(k,.016),P=.0084*m(k+.032,.028)-.0057*m(b,.014),I=T*(.33+.13*Math.sin(39*x)+.57*L);f.push({k:y,side:S,forward:_,rise:I*E,drop:I*P})});const g=na(l,d,!0),p=na(l,r,!0);return(y,x)=>{const M=Je(.051,.95,Jo(y.yaw)),z=Je(.03,.32,y.pitch),T=y.sleep*y.lie,A=Je(1.06,1.76,Jo(y.yaw));for(const b of d){const E=(.27+.94*Je(-.07,.14,b.x*Math.sign(y.yaw)))*M+1.21*T+.17*y.lie+.71*y.stretch+A*.61;b.mix=.58*Ac(1,b.arm*.91*y.lie+b.back*E+(b.bow+.78*b.low)*y.stretch+b.front*(.64*M+z*.54+.87*T+.66*A))}g(34);const S=x.m.elements,_=.19+.58*z+.24*T+.19*y.lie-.34*y.chin;for(const{k:b,side:L,forward:E,rise:P,drop:I}of f){const D=Wo.clamp(_+L*y.yaw*.71,0,1.24)*(1-.87*Je(.76,1.12,L*y.yaw)),B=P*(.07+.71*D)+I*(.76*D),H=B*L,q=B*E,j=-.34*B;l[b]+=S[0]*H+S[4]*j+S[8]*q,l[b+1]+=S[1]*H+S[5]*j+S[9]*q,l[b+2]+=S[2]*H+S[6]*j+S[10]*q}const v=Je(.492,.939,y.pitch),k=Je(.79,1.12,Jo(y.yaw))*Je(.17,.47,y.pitch);if(v+k>0){const b=w.copy(x.m).invert().elements;for(const{k:L,weight:E,x:P}of u){const I=l[L],D=l[L+1],B=l[L+2],H=b[0]*I+b[4]*D+b[8]*B+b[12],q=b[1]*I+b[5]*D+b[9]*B+b[13],j=b[2]*I+b[6]*D+b[10]*B+b[14],N=.242+2.16*H*H+.199*(j-.8)-y.jaw*.026,X=q-N,oe=.5*(X+Math.sqrt(X*X+16e-5)),ee=k*Je(.021,.115,P*Math.sign(y.yaw)),ne=E*oe*Math.max(v,ee)*Je(.653,.776,j)*(1-Je(.143,.214,Jo(H)))*(1-Je(.892,1.013,j));l[L]-=S[4]*ne,l[L+1]-=S[5]*ne,l[L+2]-=S[6]*ne}if(v>0){for(const L of r)L.mix=.54*L.low*v;p(12)}}for(let b=0;b<h.length;b+=2){const L=h[b],E=h[b+1];l[L]=l[E],l[L+1]=l[E+1],l[L+2]=l[E+2]}}}const{max:Hn,min:sa,exp:ws,sqrt:Rc}=Math;function Bn(t,o,s){const n=sa(1,Hn(0,(s-t)/(o-t)));return n*n*(3-2*n)}function Wa(t){const{position:o,normal:s,coatSite:n,bindPoint:a}=t.attributes,e=o.array,i=s.array,c=new Float32Array(e.length),h=new Float32Array(e.length),d=[];for(let p=0;p<o.count;p++){const y=a.getY(p),x=a.getZ(p),z=(1-Bn(.17,.33,y)*Bn(.496,.746,x))*(1-Bn(-.12,-.39,y))*(1-Bn(-.395,-.494,x))*(1-Bn(.291,.412,y));n.getX(p)===0&&z>.001&&d.push({k:3*p,compliance:z})}const l=new it,r=new it;let f=null,u=0,w=-10,m=0;function g(p){const y=Hn(.001,sa(.16,p.time-u));if(u=p.time,!p.contact&&u-w>1.26){l.setScalar(0),r.setScalar(0),f=null;return}const x=p.contact?.current(),M=f?.current(),z=M&&x&&M.distanceToSquared(x)<.09&&f.rest.distanceToSquared(p.contact.rest)<.105;z?l.subVectors(x,M):l.setScalar(0),x?(f||(m=u-y),w=u,z?r.lerp(l.clone().multiplyScalar(.63/y).clampLength(0,1),1-ws(-y*23)):r.setScalar(0)):r.multiplyScalar(ws(-y*12)),f=p.contact;const T=1/Hn(1e-9,l.lengthSq()),S=(p.contact?.pressure??1)*(1-ws(-17*Hn(0,u-m)));for(const{k:_,compliance:v}of d){let k=0,b=0,L=0,E=0;if(x){const D=e[_]-x.x,B=e[_+1]-x.y,H=e[_+2]-x.z,q=sa(1,Hn(0,-(D*l.x+B*l.y+H*l.z)*T)),j=D+l.x*q,N=B+l.y*q,X=H+l.z*q,oe=(j*j+N*N+X*X)*33;if(oe<1){const ee=i[_],ne=i[_+1],le=i[_+2],se=1/Rc(ee*ee+ne*ne+le*le+1e-9);E=(1-oe)**2*v*S*(1-.47*q);const Q=-(r.x*ee+r.y*ne+r.z*le)*se,F=(.079*oe-.025+.031*Q)*se;k=E*(F*ee+.031*r.x),b=E*(F*ne+.031*r.y),L=E*(F*le+.031*r.z)}}const P=E>0?32:16,I=ws(-y*P);for(let D=_;D<_+3;D++){const B=D===_?k:D===_+1?b:L,H=c[D]-B,q=h[D]+P*H;c[D]=B+(H+y*q)*I,h[D]=(h[D]-y*P*q)*I,e[D]+=c[D]}}}return{press:g,delta:l,pull:r}}const{min:As,max:Yn,floor:Mn,exp:Lc}=Math,Za=.003,oo=67,_c=oo*oo,Ec=.35,ln=12,Ka=Float32Array.from({length:2*ln+1},(t,o)=>Lc(-.5*((o-ln)/4.72)**2));function zn(t,o,s){const n=As(1,Yn(0,(s-t)/(o-t)));return n*n*(3-2*n)}function Fc(t){const{position:o,bindPoint:s,coatSite:n}=t.attributes,a=o.array,e=t.index.array,i=new Dt,c=new Float32Array(a.length),h=new Float32Array(o.count),d=oo*(oo+2*ln),l=new Float32Array(d),r=new Float32Array(d),f=new Float32Array(d),u=new Float32Array(d),w=oo+2*ln,m=new Float32Array(_c);function g(y,x,M,z,T,A,S,_,v){for(let k=A;k<=S;k++){const b=k*w;for(let L=_;L<=v;L++){const E=L*w+k+ln;let P=0,I=0;for(let D=0;D<Ka.length;D++){const B=Ka[D],H=b+L+D;P+=y[H]*B,I+=x[H]*B}T?M[L*oo+k]=P/Yn(.001,I):(M[E]=P,z[E]=I)}}}const p=[];for(const y of[-1,1]){const x=new Set,M=[],z=[];for(let T=0;T<e.length;T+=3){const A=e[T];if(!(s.getX(A)*y<-.012||s.getX(A)*y>.202||s.getY(A)<.345||s.getY(A)>.538||s.getZ(A)<.744))for(let S=T;S<T+3;S++)x.add(e[S]),M.push(e[S]*3)}for(const T of x){const A=y*s.getX(T),S=s.getY(T),_=n.getX(T)<0?zn(.003,.016,n.getY(T)):1,v=zn(.016,.047,A)*zn(.166,.128,A)*zn(.374,.41,S)*zn(.479,.444,S)*zn(.787,.848,s.getZ(T));v*_>0&&z.push({k:T*3,influence:v*_})}p.push({side:y,ids:Int32Array.from(x,T=>3*T),tri:Int32Array.from(M),move:z})}return y=>{const x=y.m.elements,M=i.copy(y.m).invert().elements;for(const{side:z,ids:T,tri:A,move:S}of p){for(const L of T){const E=a[L],P=a[L+1],I=a[L+2];c[L]=z*(M[0]*E+M[4]*P+M[8]*I+M[12])/Za,c[L+1]=(M[1]*E+M[5]*P+M[9]*I+M[13]-Ec)/Za,c[L+2]=M[2]*E+M[6]*P+M[10]*I+M[14]}l.fill(0),r.fill(0),h.fill(0);for(let L=0;L<A.length;L+=3){const E=A[L],P=A[L+1],I=A[L+2],D=c[E],B=c[E+1],H=c[P]-D,q=c[P+1]-B,j=c[I]-D,N=c[I+1]-B,X=z*(H*N-j*q);X<=0||(h[E/3]+=X,h[P/3]+=X,h[I/3]+=X)}for(const L of T){const E=c[L],P=c[L+1],I=c[L+2],D=Mn(E),B=Mn(P),H=E-D,q=P-B;if(D<0||B<0||D>=oo-1||B>=oo-1)continue;const j=h[L/3],N=D+B*w+ln,X=j*(1-H),oe=j*H,ee=X*(1-q),ne=oe*(1-q),le=X*q,se=oe*q;l[N]+=ee*I,r[N]+=ee,l[N+1]+=ne*I,r[N+1]+=ne,l[N+w]+=le*I,r[N+w]+=le,l[N+w+1]+=se*I,r[N+w+1]+=se}let _=oo,v=0,k=oo,b=0;for(const{k:L}of S){const E=Mn(c[L]),P=Mn(c[L+1]);E<0||P<0||E>=oo-1||P>=oo-1||(_=As(_,E),v=Yn(v,E+1),k=As(k,P),b=Yn(b,P+1))}g(l,r,f,u,!1,Yn(0,k-ln),As(oo-1,b+ln),_,v),g(f,u,m,null,!0,_,v,k,b);for(const{k:L,influence:E}of S){const P=c[L],I=c[L+1],D=Mn(P),B=Mn(I),H=P-D,q=I-B,j=D+B*oo;if(D<0||B<0||D>=oo-1||B>=oo-1)continue;const N=(m[j]*(1-H)+m[j+1]*H)*(1-q)+(m[j+oo]*(1-H)+m[j+oo+1]*H)*q,X=.96*E*(N-c[L+2]);a[L]+=x[8]*X,a[L+1]+=x[9]*X,a[L+2]+=x[10]*X}}}}const{abs:Qa,exp:Ci,max:ss,min:aa,sign:Ic}=Math,Ht=(t,o)=>Ci(-((t/o)**2));function At(t,o,s){const n=aa(1,ss(0,(s-t)/(o-t)));return n*n*(3-2*n)}function Pc(t){const o=t.face={left:0,right:0,scent:0,reach:0,lift:0};let s=-1;return function(a,e){const{motion:i,contact:c}=t,h=c?.rest,d=h?At(.601,.818,h.z)*At(.241,.311,h.y)*At(.546,.403,h.y)*(c.pressure??1):0,l=h?2*At(-.064,.064,h.x)-1:0,r=ss(i.inspect,e)*(1-t.sleep);r>.13&&s<0&&(s=t.time),r<.035&&(s=-1);const f=s<0?-2:t.time-s,u=r*(Ht(f-.179,.088)+.87*Ht(f-.477,.105)+.43*Ht(f-.974,.143)),w=t.hunt?.41+.41*t.hunt.wind+.32*t.hunt.stroke:0,m=ss(w,t.attention*.37+.58*t.alert,.69*r+.36*u),g=t.pleasure*(1-t.annoy),p=.29*At(.05,.38,t.lick)*At(.88,.52,t.lick)+.35*g+.55*t.nudge+.42*t.chin+.22*t.blink*(1-t.sleep),y=(x,M,z)=>{o[x]+=(M-o[x])*(1-Ci(-z*a))};y("left",d*(1-l)*.5,d?19:9),y("right",d*(1+l)*.5,d?19:9),y("scent",u,24),y("reach",aa(1,m)*(1-t.annoy)*(1-t.sleep),m>o.reach?16:6),y("lift",aa(1,p),11)}}function Cc(t){const{position:o,bindPoint:s,coatSite:n}=t.attributes,a=[];for(let i=0;i<s.count;i++){const c=s.getX(i),h=s.getY(i),d=s.getZ(i),l=Qa(c);if(h<.268||h>.614||d<.655)continue;const f=(n.getX(i)<0?At(.003,.022,Qa(n.getY(i))):1)*At(.655,.792,d),u=1-.94*At(.365,.44,h)*At(.178,.117,l),w=f*u*Ht(h-.397,.06)*Ht(l-.125,.056),m=f*Ht(h-.529-.05*l,.032)*Ht(l-.089,.061),g=Ht(h-.382,.013)*Ht(l-.018,.014)*At(.912,.949,d),p=f*u*At(.001,.035,l)*Ht(l-.053,.051)*Ht(h-.355-.123*l,.036)*At(.81,.916,d),y=f*Ht(h-.337,.021)*Ht(l-.05,.038)*At(.814,.913,d),x=At(.818,.924,d)*Ht(h-.351-.061*l,.032),M=x*Ht(l-.066,.033)*At(.012,.055,l),z=x*Ht(l-.048,.04)*At(.002,.028,l),T=f*u*Ht(l-.141,.063)*Ht(h-.372,.046),A=f*At(.268,.298,h)*At(.347,.317,h)*At(.809,.905,d),S=f*At(.905,.969,d)*At(.35,.376,h)*At(.434,.397,h),_=f*Ht(h-.474,.052)*Ht(l-.171,.038);w+m+g+p+y+_+M+z+T+A+S<.001||a.push({k:3*i,side:Ic(c),tip:S,chin:A,corner:M,pad:z,masseter:T,cheek:w,brow:m,nose:g,muzzle:p,lip:y,temple:_})}const e=o.array;return(i,c)=>{const h=c.m.elements,d=i.face,l=i.attention??0,r=d.reach+.091*i.breath-.23*i.sleep,f=d.scent+.35*i.breath+.35*i.jaw,u=i.maddie?At(.4,.02,i.jaw):0,w=u*At(.24,1,d.lift);for(const{k:m,side:g,tip:p,chin:y,corner:x,pad:M,masseter:z,cheek:T,brow:A,nose:S,muzzle:_,lip:v,temple:k}of a){const b=g<0?d.left:d.right,L=i.blink*(.32+.53*i.pleasure+.15*(i.soften??0))+.42*b,E=d.lift+.23*L+.063*i.breath,P=ss(i.alert,l)*(.77+.23*g*i.gazeX)-.38*i.annoy-.23*i.gazeY,I=1-.74*ss(i.jaw,d.scent)-.61*r,D=.0048*E+.0068*b-9e-4*I+8e-4*g*(1-i.jaw)-.0062*w-.0077*b*u,B=g*((-.0043*r+.004*E-.008*b)*_+.0034*i.jaw*v+(.0023*L-.014*b)*T+.00165*f*S-.0036*L*k+(.0017*I+.0028*E-.0048*b)*z+(.0016*I-.0022*r)*M),H=(.0073*E+.0061*b)*T+.0044*L*k+(.0048*P-.0055*L)*A+(.0067*E+.0023*r+.0033*b+.0026*i.jaw)*_+.0018*f*S+(.0038*E+.0022*b-.002*r)*v+D*x-.001*I*M-8e-4*p+.0047*y,q=(.0033*L+.0014*i.breath-.009*b)*T+(.009*r-.0038*E-.0032*b)*_+.0015*f*S+.0017*L*A-.0024*i.jaw*v+(.0014*I-.007*b)*z+.0012*I*M-.0035*x-.0061*p-.008*y;e[m]+=h[0]*B+h[4]*H+h[8]*q,e[m+1]+=h[1]*B+h[5]*H+h[9]*q,e[m+2]+=h[2]*B+h[6]*H+h[10]*q}}}const{PI:as,sin:fn,cos:ji,min:yn,max:xo,abs:Wn,sqrt:Rn,atan2:jc,hypot:Di,exp:tn}=Math,Oi=.248,Ni=.022,Bi=.104,Ui=(t=0)=>.202+.146*t,Cs=.119,qi=t=>.00307*(1-wt(.14,.944,t)),Un=2*as,Dc=.061,Oc=.052,Zn=ji(Cs),Kn=fn(Cs);function wt(t,o,s){const n=xo(0,yn(1,(s-t)/(o-t)));return n*n*(3-2*n)}const To=(t,o,s)=>t+(o-t)*s,Vi=.0042,Qn=.8317,Sa=.0758,is=.4715;function ia(t,o){const s=xo(-.6,t.gazeY),n=xo(t.alert,t.attention??0),a=o<0?t.face?.left:t.face?.right,e=(t.lie??0)*(.073+.052*(1-n))*(1-(t.track??0)*.78),c=(1-n)*(1-(t.track??0))*(1-(t.walk??0))*(.073*(t.sit??0)+.119*(t.lie??0))*(1+.145*o),h=(t.lids??0)*(1-.87*n)*(1-.9*(t.track??0)),d=e+.082*(1-n)+.046*s+.025*o*t.gazeX+.132*(a??0),l=t.soften??0,r=xo(0,.39-d-(1-d)*l),f=t.maddie?(.091+.038*s)*(1-.84*(t.track??0))*(1-.79*t.alert)*(1-.76*(t.walk??0))*(1-.42*n):0,u=d+yn(c+h+f,r);return t.blink>.97?1:yn(1,xo(0,u+(1-u)*t.blink*(1+.012*o)))}function ra(t,o){const s=xo(0,1-((t+.748)/.52)**2)**2,n=xo(0,1-t*t);return Rn(n)*(o?.0049*s+.0011*n:-66e-5*s)}const Hi=(t,o)=>(.003+.0102*wt(.16,.51,t))*(1-wt(.61,.9,t))*(1-.13*o);function Yi(t,o,s){const n=wt(.15,.43,t)*(1-wt(.5,.8,t));return .0052*wt(-.16,-.913,o)*wt(.58,.16,t)+(.0048+.0026*s)*n}function Gi(t,o,s,n=0,a=!1){const e=xo(0,1-t*t),i=tn(-((t+.857)**2)*54),c=wt(.36,.018,o)*(.47-.53*n),h=wt(.016,.29,o)*(1-wt(.52,.86,o)),l=(.00808+58e-5*s-o*(.00447+22e-5*s)-57e-5*c-.00161*h)*t-.0014*e+96e-5*e*t-.00263*i*(1-o)*Rn(e)+48e-5*e*fn(6.3*t+s),r=1-o*.27*Wn(t)**4,f=wt(.41,.97,t),u=(.0306+.00501*c)*e**(.661-.105*f-.158*c)*(1-.083*t-.042*t*t-.03*i+.026*s+.035*f),w=tn(-((t+.588)**2)*19),m=(.0256+.00197*c*(1-.66*f))*e**(.499+.192*o-.036*c*(1-.77*f))*(1+.082*t-.081*t*t-.135*i-.031*s-.065*w)+48e-5*e*fn(6.7*t+.4*s),g=-n*e*(1-o)**1.42,p=l+.0038*g-m*(1-o**1.19)*r,y=l+.0067*g+u*(1-o**1.22)*r-.00417*h*e*t;if(a){const x=Hi(o,s)*t;return[p+(1-o)*(ra(t,!1)+x),y+(1-o)*(ra(t,!0)+x+Yi(o,n,s)*e)]}return[p,y]}function Ja(t,o,s,n,a){const{side:e,ca:i,sa:c,bx:h,by:d,bz:l,f:r,roll:f}=t,u=c>=0,w=.0388*i-qi(o),m=Gi(i,o,e,a)[u?1:0],g=tn(-((i+.94)**2)*33),p=wt(.015,.54,-c)*(1-.69*o),y=tn(-(((i+.58)/.44)**2)),x=u?18e-5:25e-5*(1+fn(8.7*i+.52*e))+p*(76e-5+57e-5*y),M=(53e-5+.00235*g+x)*(1-o),z=To(w,h,r)-i*M*f,T=wt(.72,1,o),A=(u?.00131:93e-5)*c*T*(1-f*f)*(1-r)**4,S=69e-5*c*g*f*f*T*(1-wt(.84,1,o)),_=To(m,d,r)-c*M*f+A+S,v=z*z+_*_,k=Di(z-w,_-m),b=Rn(xo(1e-6,.0515**2-v))+.0034*xo(0,1-v/.0398**2)**2,L=To(.046+6e-4*i,l,r)+.002*c*(1-r),E=u?1:.64,I=.00149+.00244*wt(0,.0046,k)+.00112*g,D=b+I-L,B=.5*(D+Rn(D*D+24e-6)),H=L+B*(1-wt(.45,1,r)),q=wt(-.5,.87,i),j=.009+.0027*q+9e-4*fn(5.7*i+e),N=tn(-(((k-j)/.0056)**2)),X=E*(.0034*tn(-(((k-.0046)/.0048)**2))-.00125*N)*(u?1:.34+.36*q),oe=u?(.0029+.0036*wt(.03,.83,c))*(.38+.62*wt(-1,-.23,i))*fn(as*r):.0028*fn(as*r),ee=wt(.02,.54,-c),ne=w*w+m*m,le=Rn(.0515**2-ne)+.0034*xo(0,1-ne/.0398**2)**2+.00149+.00112*g,se=r*(1-.75*(1-r)**2),Q=To(le,l,se),F=b+.00156-Q,U=Q+.5*(F+Rn(F*F+38e-7)),O=To(b+I,U,wt(0,.0036,k));let $=To(b+I,H,wt(0,.015,k));$=To($,O,ee)+(1-wt(.43,.92,r))*X*.51+oe+62e-5*c*T*(1-f)*tn(-k/.009)-(.00242+.00176*g)*f*f;const Z=tn(-(((k-.0036)/.0049)**2)),ae=tn(-(((k-.012-.003*y)/.008)**2));$+=p*(1-f*f)*(.00197+.00154*y)*Z;const fe=(.0012+.0027*y)*ae*(1-wt(.41,.86,r));$-=p*fe*wt(91e-5,.0062,$-b),f===1&&($=To($,b+48e-5,T)),s[n]=e*(Sa+Zn*z+Kn*$),s[n+1]=is+_,s[n+2]=Qn-.0018*e+Zn*$-Kn*z}function Nc(t){const{position:o,bindPoint:s,coatSite:n}=t.attributes,a=[],e=c=>xo(0,1-c*c)**2;for(let c=0;c<s.count;c++){const h=s.getX(c),d=Wn(h),l=s.getY(c),r=s.getZ(c);if(l<.36||l>.61||r<.747||d>.213)continue;const f=n.getX(c)<0?wt(.002,.016,n.getY(c)):1,u=n.getX(c)<0?Vi*(1-wt(.006,.028,n.getY(c))):0,w=e((d-.139)/.068)*e((l-.476)/.057)*wt(.101,.128,d),m=e((d-.032)/.046)*e((l-.464)/.065),g=e((d-.096)/.084)*e((l-.512-.061*d)/.033),p=e((d-.105)/.093)*e((l-.543)/.052),y=e((d-.102)/.068)*e((l-.43)/.044),x=f*wt(.747,.829,r),M=u+x*(-.018*w+.012*m+.001*g-.01*p+.001*y);(M||y||g)&&a.push(3*c,M,x*g,x*y,h<0?-1:1)}const i=o.array;return(c,h)=>{const d=c.blink,l=c.gazeY;for(let r=0;r<a.length;r+=5){const f=a[r],u=a[r+2],w=a[r+3],g=a[r+4]*c.gazeX,p=-(.0028*d+.0027*l-.0017*g)*u+.0049*d*w,y=a[r+1]+.0015*l*u+.0035*d*w;i[f]+=h[4]*p+h[8]*y,i[f+1]+=h[5]*p+h[9]*y,i[f+2]+=h[6]*p+h[10]*y}}}function Bc(t){const o=t.attributes.position,s=o.count,n=Array.from(o.array);let a=t.index.array;const e=[],i=[],c=[],h=new Map,d=[];for(let m=0;m<s;m++){const g=[o.getX(m),o.getY(m),o.getZ(m)].map(p=>Math.round(p*1e5)).join();h.has(g)||h.set(g,m),d[m]=h.get(g)}for(const m of[-1,1]){const g=[];for(let k=0;k<s;k++){const b=o.getX(k)*m-Sa,L=o.getZ(k)-Qn+.0018*m,E=Zn*b-Kn*L,P=o.getY(k)-is,I=Kn*b+Zn*L,D=E/Dc,B=(P-E*.111)/Oc;g.push({x:E,y:P,z:I,u:D,v:B,a:(jc(B,D)+Un)%Un,inside:D*D+B*B<1&&o.getZ(k)>.756})}const p=[],y=new Map,x=(k,b)=>{const L=d[k],E=d[b];y.delete(E*s+L)||y.set(L*s+E,L)};for(let k=0;k<a.length;k+=3){const b=a[k],L=a[k+1],E=a[k+2];if(b>=s||L>=s||E>=s||!(g[b].inside||g[L].inside||g[E].inside)){p.push(b,L,E);continue}x(b,L),x(L,E),x(E,b)}const M=Array.from(y.values()).sort((k,b)=>g[k].a-g[b].a);if(M.length<12||new Set(M).size!==M.length)throw Error("Unexpected orbital boundary");c.push(...M);const T=Array.from({length:168},(k,b)=>Un*b/168).filter(k=>M.every(b=>Wn(k-g[b].a)>.006||k===0||k===as));T.push(...M.map(k=>g[k].a));for(const k of[...T])k>0&&k!==as&&!T.some(b=>Wn(b-(Un-k))<1e-8)&&T.push(Un-k);T.sort((k,b)=>k-b);const A=4,S=21+A,_=[];for(const k of T){let b=M.findIndex(ne=>g[ne].a>=k);b<0&&(b=0);const L=M[(b+M.length-1)%M.length],E=M[b],P=g[L],I=g[E],D=ji(k),B=fn(k),H=P.u*B-P.v*D,q=I.u*B-I.v*D,j=xo(0,yn(1,H/(H-q))),N=To(P.x,I.x,j),X=To(P.y,I.y,j),oe=To(P.z,I.z,j),ee=[];for(let ne=0;ne<S;ne++){const le=xo(0,ne-A)/(S-A),se=.44*le+.56*le*le,Q=xo(0,1-ne/A),F={side:m,ca:D,sa:B,bx:N,by:X,bz:oe,f:se,roll:Q},U=n.length/3;Ja(F,0,n,3*U),e.push(F),ee.push(U);const O=ee[yn(ne,A)]*3,$=Di(n[U*3]-n[O],n[U*3+1]-n[O+1],n[U*3+2]-n[O+2]);i.push(se-1-Q,$+1e-4)}_.push(ee)}const v=(k,b,L)=>m>0?p.push(k,b,L):p.push(k,L,b);for(let k=0;k<_.length;k++){const b=_[k],L=_[(k+1)%_.length];for(let E=0;E<S-1;E++)v(b[E],b[E+1],L[E]),v(b[E+1],L[E+1],L[E])}for(let k=0;k<M.length;k++){const b=M[k],L=M[(k+1)%M.length],E=T.indexOf(g[b].a),I=(T.indexOf(g[L].a)-E+_.length)%_.length,D=S-1;for(let B=0;B<I;B++){const H=_[(E+B)%_.length],q=_[(E+B+1)%_.length];v(H[D],B<I/2?b:L,q[D]),B===Math.ceil(I/2)-1&&v(b,L,q[D])}}a=p}for(const[m,g]of Object.entries(t.attributes)){const p=g.itemSize,y=new Float32Array(n.length/3*p);y.set(m==="position"?n:g.array),t.setAttribute(m,new eo(y,p))}t.setIndex(a),t.computeVertexNormals();let l,r,f,u;const w=[-1,0,1].map(m=>Array.from({length:17},(g,p)=>{const y=new Float32Array(e.length*3);for(let x=0;x<e.length;x++)Ja(e[x],p/16,y,3*x,m);return y}));return{start:s,paint:m=>{m.set(i,2*s);for(const g of c)m[2*g+1]=.035},pose(m,g){const p=t.attributes.position.array,y=g.m.elements;if(m.maddie&&!u){u=new Float32Array(e.length*3);for(let x=0;x<e.length;x++){const{ca:M,sa:z,f:T}=e[x],A=1-wt(.02,.54,T);u[3*x]=ra(M,z>=0)*A,u[3*x+1]=M*A,u[3*x+2]=z<0?0:(1-M*M)*A}}for(let x of[-1,1]){const M=ia(m,x)*16,z=yn(15,Math.floor(M)),T=M-z,A=m.maddie?1-M/16:0,S=A?Hi(M/16,x):0,_=A?Yi(M/16,m.gazeY,x):0,v=yn(1,Wn(m.gazeY)),k=m.gazeY<0?0:2,b=w[1][z],L=w[1][z+1],E=w[k][z],P=w[k][z+1],I=D=>To(To(b[D],L[D],T),To(E[D],P[D],T),v);for(let D=0;D<e.length;D++){if(e[D].side!==x)continue;const B=D*3,H=B+3*s;let q=I(B),j=I(B+1),N=I(B+2);if(A){const X=A*(u[B]+S*u[B+1]+_*u[B+2]),oe=-27*X*(j-is+.5*X);q+=x*Kn*oe,j+=X,N+=Zn*oe}p[H]=y[0]*q+y[4]*j+y[8]*N+y[12],p[H+1]=y[1]*q+y[5]*j+y[9]*N+y[13],p[H+2]=y[2]*q+y[6]*j+y[10]*N+y[14]}}l??=Cc(t),l(m,g),r??=Fc(t),r(g),m.maddie&&(f??=Nc(t),f(m,y))}}}const{abs:en,min:Jn,max:Ct}=Math;function V(t,o,s){const n=Ct(0,Jn(1,(s-t)/(o-t)));return n*n*(3-2*n)}const rn=(t,o,s)=>t+(o-t)*s;function Uc(t){const[,o,s,n]=t.bones,a=o.pos,e=s.pos,i=n.pos.clone(),c=n.m.elements;i.x+=c[8]*.068,i.z+=c[10]*.068;function h(r,f,u,w){const m=f.x-r.x,g=f.z-r.z,p=1/Ct(1e-4,m*m+g*g);return(y,x)=>{const M=y-r.x,z=x-r.z,T=Ct(0,Jn(1,(M*m+z*g)*p)),A=(M-m*T)**2+(z-g*T)**2,S=Ct(0,1-A/(u*u));return-.763+(rn(r.y,f.y,T)+w+.763)*S}}const d=h(e,i,.172,.139);if(!t.fore)return d;const l=h(a,e,.19,.152);return(r,f)=>Ct(l(r,f),d(r,f))}function ei(t){const[o,,s]=t.bones;return V(.448,.216,o.pos.y-s.pos.y)*V(-.412,-.654,s.pos.y)}function ti(t){return V(.187,.068,en(t.x))*V(-.539,-.424,t.y)}function qc(t,o){const{position:s,bindPoint:n,coatSite:a}=t.attributes,e=s.array,i=[],c=[],h=[],d=[],l=[[],[]],r=[[],[]],f=[[],[]],u=[],w=[],m=[[],[]];for(let p=0;p<s.count;p++){const y=n.getX(p),x=n.getY(p),M=n.getZ(p),z=y>0?1:-1,T=3*p,A=en(y),S=V(-.491,-.584,x)*V(.419,.542,M);S&&w.push({k:T,pad:S});const _=V(.059,-.092,x)*V(-.586,-.498,x)*V(.253,.382,M)*V(.009,.086,A);if(_){const J=(.083-x)/.618,K=.47-.031*V(.083,-.22,x)+.049*V(-.22,-.535,x),me=M-K,ge=2*(.51-Math.sqrt((.5-J)**2+.01));f[z>0?1:0].push({k:T,arm:_,u:J,progress:J+.234*(1-J)**2,rounded:ge,depth:me,lateral:y-z*.138})}const v=V(.143,-.093,x)*V(-.318,-.215,x)*V(.303,.517,M)*V(.744,.601,M),k=V(.027,-.14,x)*V(-.312,-.217,x)*V(.082,.241,M)*V(.489,.394,M)*V(.124,.035,A),b=V(.142,-.011,x)*V(-.336,-.226,x)*V(-.041,.146,M)*V(.452,.318,M)*V(.004,.074,A);v+b+k>0&&u.push({k:T,side:z,z:M,keel:v,underarm:b,armpit:k,sag:V(.103,.007,A),center:V(.198,.018,A)});const L=V(-.05,.119,x)*V(.445,.334,x)*V(.096,.236,M)*V(.57,.41,M)*V(.013,.103,A);L&&l[z>0?1:0].push({k:T,blade:L,dorsal:V(.12,.324,x),offset:M-.46+.42*x});const E=V(.241,.376,M)*V(.792,.68,M)*V(.248,.115,x)*V(-.583,-.478,x);if(E){const J=V(.083,.24,A),K=V(-.026,-.233,x)*V(-.5,-.295,x)*V(.024,.098,A),me=V(-.272,-.395,x)*V(-.554,-.449,x)*V(.017,.076,A),ge=V(-.091,-.244,x)*V(-.432,-.277,x)*V(.431,.537,M)*V(.026,.104,A),re=V(.12,.018,en(M-.371-.15*x))*V(.182,.031,x)*V(-.323,-.194,x)*J,ce=V(.34,.547,M),xe=V(.025,.123,A)*V(.209,.064,x)*V(-.237,-.11,x),Se=V(.507,.616,M)*V(.231,.057,x)*V(-.326,-.167,x),Pe=Se*V(.107,.003,en(A-.142-.458*x)),Ie=Se*V(.109,.005,en(A-.202-.148*x)),Fe=J*V(.454,.556,M)*V(.171,.01,x)*V(-.399,-.135,x),He=Se*V(.139,.018,A),be=ce*V(.238,-.081,x)*V(-.254,-.137,x)*V(.228,.042,A),ye=ce*V(.014,.11,x)*V(.243,.145,x)*V(.218,.071,A);m[z>0?1:0].push({k:T,sleeve:E,outer:J,elbow:K,tendon:me,extensor:ge,seam:re,bib:be,throat:ye,shoulder:xe,furrow:Pe,shoulderCap:Ie,outerArm:Fe,breast:He,front:ce})}const P=V(.16,-.097,x)*V(-.449,-.292,x)*V(-.472,-.306,M)*V(.663,.495,M);if(P){const J=V(-.26,.417,M),K=V(.008,.114,A),me=V(.092,.032,A)*V(.088,-.092,M),ge=V(.12,.201,A),re=V(-.28,-.188,x)*V(.024,-.104,x);r[z>0?1:0].push({k:T,y:x,z:M,forward:J,center:K,medial:me,flank:ge,belly:re,compress:P})}const I=V(-.173,.026,x)*V(.296,.135,x)*V(.36,.655,M),D=V(.193,.396,x)*V(.543,.367,x)*V(-.126,.589,M)*V(.742,.566,M),B=V(-.067,-.195,x)*V(-.272,-.213,x)*V(.029,-.139,M)*V(-.263,-.167,M);if(I+D+B>0&&d.push({k:T,tuck:I,scruff:D,groin:B}),x<-.375&&x>-.656&&M<-.27&&M>-.55){const J=V(-.375,-.449,x)*V(-.619,-.548,x-.174*(M+.405)),K=Ct(0,Jn(1,(-.438-x)/.227)),me=M+.466-.052*K*K;c.push({k:T,side:z,blend:J,u:K,depth:me})}if(x<-.464||x>.325||M>.727||M<-.555)continue;const H=V(.325,.224,x)*V(-.555,-.455,M)*V(.727,.59,M)*(1-a.getX(p)),q=H*V(-.072,.147,x)*V(.149,-.266,M),j=H*V(-.051,.133,x)*V(-.447,-.232,M)*V(.13,-.154,M),X=V(.047,.138,x)*V(-.495,-.31,M)*(.048*V(.051,.301,x)*V(.149,-.224,M)-.59*(.158*q+.055*j)),oe=V(.079,.256,x)*V(-.466,-.276,M)*V(.067,-.144,M),ee=H*V(.003,.022,A)*V(.105,.071,A)*V(-.325,-.218,x)*V(-.075,-.168,x)*V(-.175,-.291,M),ne=H*V(-.299,-.435,M)*V(.134,-.06,x)*V(-.257,-.125,x),le=H*V(-.21,-.436,M)*V(.127,-.115,x)*V(-.394,-.226,x),se=H*V(-.297,-.103,x)*V(.199,.05,x)*V(.045,-.209,M),Q=H*V(.15,-.133,M)*V(-.432,-.252,M)*V(-.235,-.046,x)*V(.239,.14,x),F=V(.045,.174,A),U=V(-.453,-.365,x)*V(.235,.031,x)*V(-.064,-.234,M)*V(.011,.082,A+V(-.19,-.279,x)*.07);if(U>0){const J=V(-.192,-.443,x),K=V(.037,-.21,x)*(1-J),me=F*V(.12,-.061,x)*V(-.419,-.248,x)*V(-.49,-.302,M)*V(-.115,-.255,M);h.push({k:T,side:z,x:y,y:x,z:M,leg:U*(1-a.getX(p)),shin:J,knee:K,glute:me})}const O=H*V(.015,-.098,x)*V(-.34,-.208,x),$=O*V(.184,.335,M),Z=V(.141,-.044,x)*V(-.193,-.105,x)*V(.354,.489,M)*V(.768,.61,M),ae=V(.021,-.098,x)*V(-.319,-.184,x)*V(.22,.414,M)*V(.648,.559,M)*V(.027,.144,A),fe=O*V(.186,.012,M),ue=H*V(.041,.225,x)*V(.04,-.284,M),pe=V(-.239,-.506,M),de=H*V(-.303,-.223,x)*V(.091,-.114,x)*V(-.322,-.133,M)*V(.213,.045,M)*V(.133,.202,A),ie=H*V(.153,.01,x)*V(-.365,-.217,x)*V(-.56,-.329,M)*V(.143,-.024,M)*V(.01,.07,A),C=H*V(.079,-.07,x)*V(-.25,-.168,x)*V(.097,.253,M)*V(.493,.315,M)*V(.062,.147,A),te=H*V(.114,-.066,x)*V(-.233,-.156,x)*V(.319,.492,M)*V(.741,.618,M)*V(.042,.147,A),G=H*V(.115,-.036,x)*V(-.252,-.089,x)*V(.437,.633,M);q+le+se+fe+$+Z+ae+Q+ee+ne+j+ue+de+G+ie+C+te>0&&i.push({k:T,side:z,outer:F,ridge:X,curve:oe,crest:q,roll:se,flank:fe,bib:Z,hollow:ae,breast:$,seat:le,barrel:Q,medial:ee,rump:ne,loin:j,cap:ue,fold:de,apron:G,slope:pe,shelf:te,axilla:C,waist:ie,bindZ:M})}function g(p){const y=V(.14,.99,p.stretch);if(y)for(const{k:E,tuck:P,scruff:I,groin:D}of d)e[E+1]+=y*(.107*P+.091*I+.064*D),e[E+2]-=y*(.127*I-.025*P);const x=V(.014,.42,p.crouch)*V(.63,.079,p.stretch+p.lie),M=V(.435,.011,p.lie+p.stretch+p.motion.waking)*(1-x);if(p.walk>.001||M)for(let E=0;E<2;E++){const{foot:P,bones:I,side:D}=o[2*E],B=2*V(-.34,.35,P.pos.z-I[0].pos.z-.067)-1,H=V(.109,.008,P.pos.y-P.p.y),q=M*(.48+.23*D*p.motion.weight);for(const{k:j,blade:N,dorsal:X,offset:oe}of l[E]){const ee=V(.16,.009,en(oe+.059*B)),ne=N*p.walk;e[j]+=D*N*(p.walk*(.008+.012*H)+q*.018)*ee,e[j+1]+=X*(ne*((.012+.023*H)*ee-.009*(1-H))+N*q*.017*ee),e[j+2]-=ne*X*B*.019}}const z=Ct(p.walk,V(.23,1.22,p.motion.gait)*V(.39,.073,p.sit+p.lie+p.stretch));if(z>.001)for(let E=0;E<2;E++){const P=o[2*E].bones[1].pos,I=o[2*E+1].bones[1].pos,D=V(.896,.302,P.z-I.z),B=V(.465,.215,P.z),H=V(-.167,-.04,I.y)*V(-.412,-.212,I.z);for(const{k:q,y:j,z:N,forward:X,center:oe,medial:ee,flank:ne,belly:le,compress:se}of r[E]){const Q=z*se*Ct(ee,.87*D,.94*H*(1-X),.89*B*X),F=rn(-.113,rn(I.z+.28,P.z-.439,X),1-ee),U=rn(.023,rn(I.y+.199,P.y+.22,X),1-ee);e[q]+=(E?1:-1)*Q*oe*(.029+.013*ee-.012*ne+.036*X*(1-ne)),e[q+1]+=Q*(j+.025+.51*U+.043*le*(1-ne)-e[q+1]),e[q+2]+=Q*(N+F*.61-e[q+2])}}const T=V(.145,.264,o[2].bones[2].pos.x-o[0].bones[2].pos.x);if(M)for(let E=0;E<2;E++){const{bones:P,foot:I,side:D}=o[2*E],B=V(.115,.009,I.pos.y-I.p.y),H=V(.003,.033,D*(P[1].pos.x-P[2].pos.x)),q=V(.021,.125,(P[0].pos.z+P[2].pos.z)*.5-P[1].pos.z),j=2*V(-.231,.242,I.pos.z-P[0].pos.z-.068)-1,N=V(.079,.814,p.sit),X=(1-z)*T,oe=j*z,ee=D*p.motion.weight,ne=1-B;for(const{k:le,sleeve:se,outer:Q,elbow:F,tendon:U,extensor:O,seam:$,bib:Z,throat:ae,shoulder:fe,furrow:ue,shoulderCap:pe,outerArm:de,breast:ie,front:C}of m[E]){const te=se*M;e[le]+=D*te*(-X*(.011+.011*H*B+.013*Q)*F+.004*T*U-.026*$-.006*Q*fe-(.017-.004*ee)*de),e[le+1]+=te*(-Z*(.005+.003*N)+.014*ie+fe*(.021*ne+.012*j-.011*B)),e[le+2]+=te*(pe*(.013+.025*oe+.021*ne)-(.032-.008*ne)*ue-.021*ie),e[le+2]+=te*(-.014*Z-.006*ae+.018*U*(1-C)+.021*O*q)}}const A=Ct(x,.76*V(.06,.5,p.motion.waking)),S=V(.08,.65,p.stretch);if(A||S)for(let E=0;E<2;E++){const P=o[2*E].bones,I=P[0].pos,D=P[1].pos,B=P[2].pos,H=B.x-I.x,q=B.y-I.y,j=B.z-I.z,N=Ct(.001,Math.hypot(q,j)),X=Ct(A,.398*S*V(.026,.195,j))*V(.659,.428,N);if(X<=0)continue;const oe=o[2*E].side*.068*V(.304,.09,D.z);for(const{k:ee,arm:ne,u:le,progress:se,rounded:Q,depth:F,lateral:U}of f[E]){const O=ne*X,$=I.x+H*le+(D.x-I.x-.5*H+oe)*Q+U,Z=I.z+j*se+(D.z-I.z-.5*j)*Q-1.19*F*q/N,ae=I.y+q*se+(D.y-I.y-.5*q)*Q+1.19*F*j/N;e[ee]+=O*($-e[ee]),e[ee+1]+=O*(ae-e[ee+1]),e[ee+2]+=O*(Z-e[ee+2])}}const _=V(.298,.576,o[2].foot.pos.x-o[0].foot.pos.x),v=Ct(ti(o[0].bones[2].pos),ti(o[2].bones[2].pos)),k=V(.012,-.149,Jn(-o[0].foot.pos.x,o[2].foot.pos.x)),b=(.26+.74*_)*(1-v)*(1-k),L=Ct(k,V(.326,.118,Jn(o[0].bones[1].pos.z,o[2].bones[1].pos.z)));if(x||p.sit)for(const{k:E,side:P,z:I,keel:D,underarm:B,armpit:H,sag:q,center:j}of u){const N=o[P>0?2:0].bones[1].pos,X=V(.55,.403,N.z)*V(.13,.89,p.sit);e[E]-=P*B*x*.007;const oe=.031+(.061-.108*q)*b-(.054+.076*_-.082*v)*j,ee=.027*j+_*(.041*j-.021)-.036*b*(1-q);e[E+1]+=x*(.023*B+.068*H*L+oe*D),e[E+2]+=x*(ee*D+B*(I*Ct(.31,N.z/.479)-e[E+2])),e[E+2]+=B*X*(N.z-.228-.039*M+.433*I-e[E+2])}}return p=>{g(p);const y=p.sit+p.lie,x=V(.013,.62,p.motion.waking);if(y+x<.001)return;const M=x*V(.22,.607,p.motion.reach),z=V(.14,.98,y),T=V(.15,.97,p.lie),A=T*V(.84,.998,p.sleep);if(A)for(const{k:L,pad:E}of w)e[L+1]-=.0012*A*E*V(-.69,-.62,e[L+1])*V(.158,.079,en(e[L]));const S=V(.59,.996,y),_=S*V(.11,.88,p.sit),v=_&&[_*ei(o[1]),_*ei(o[3])];for(const{k:L,side:E,x:P,y:I,z:D,leg:B,shin:H,knee:q,glute:j}of h){const[N,X,oe]=o[E>0?3:1].bones,ee=B*z,ne=N.pos,le=X.pos,se=oe.pos,Q=D+.3+.167*H,F=P-E*.143,U=_*q*V(-.198,-.32,D),O=U*Ct(0,le.z-se.z-.221),$=ne.x*(1-H-q)+le.x*q-E*.035*U+se.x*H+F+.009*E*j,Z=ne.y+.662*I+.064+.051*q+.159*Q,ae=ne.z*(1-q-H)+le.z*q-O+se.z*H+Q-(.084+.053*T)*q;e[L]+=ee*($-e[L]),e[L+1]+=ee*(rn(Z,se.y+.88*(I+.439),H)-e[L+1]),e[L+2]+=ee*(ae-e[L+2])}for(const{k:L,side:E,blend:P,u:I,depth:D}of c){const[,,B,H]=o[E>0?3:1].bones,q=B.pos,j=H.pos,N=z*P,X=rn(q.y,j.y,I)+D*1.08-.008,oe=rn(q.z,j.z,I);e[L+1]+=(X-e[L+1])*N,e[L+2]+=(oe-e[L+2])*N}const k=o.map(Uc),b=x*V(.132,.355,y)*V(.94,.651,y);for(const{k:L,side:E,outer:P,ridge:I,curve:D,crest:B,roll:H,flank:q,bib:j,hollow:N,breast:X,seat:oe,barrel:ee,medial:ne,rump:le,loin:se,cap:Q,fold:F,apron:U,slope:O,shelf:$,axilla:Z,waist:ae,bindZ:fe}of i){const ue=e[L],pe=e[L+1],de=e[L+2],ie=E===1?2:0,C=o[ie+1].bones[1].pos,te=V(-.082,.073,de-C.z-.56*(pe-C.y)),G=q*P*z*te*V(.247,.082,de-C.z),J=z&&q?Ct(k[1](ue,de),k[3](ue,de)):0,K=(T||x)&&X?Ct(k[0](ue,de),k[2](ue,de)):0,me=oe*S,ge=o[ie+1].bones[2].pos,re=V(.045,-.079,de-ge.z);e[L]+=E*(P*H*z*.031-.018*G+.027*P*me+.023*ee*P*z),e[L]+=z*ne*(E*(.049-.012*T)+.014*p.motion.settle-e[L]),e[L+1]+=.044*G+(.158*z-.031*T)*B-.02*H*S*P-me*(.043+.223*re),e[L+1]+=_*I,e[L+2]-=_*D*.054,e[L+1]+=se*(.055*z-.035*T)-S*le*re*(.145-.061*T),e[L+1]+=Q*(.012*z-.012*T-(.048*z+.057*T)*O),e[L+2]-=Q*.024*z*(1-O);const ce=F*S*(.85+.15*p.motion.settle*E);e[L]+=E*ce*(.038+.042*T),e[L+1]-=ce*(.074+.083*T);const xe=ae*b;e[L+2]+=xe*(fe+.061-e[L+2]),e[L+1]+=xe*V(-.277,-.427,fe)*.43*(n.array[L+1]+o[ie+1].bones[0].pos.y-e[L+1]);const{ahead:Se=0,lift:Pe=0,release:Ie=0}=o[ie].knead,Fe=Ct(Pe,Ie);e[L+2]+=.65*(T+Fe*.22)*Z*(fe+.043+.114*Se-e[L+2]);const He=o[ie^2].knead.lift||0,be=Ct(Pe,He*(1-P));e[L+1]+=be*.063*U+.034*Pe*$,e[L]-=.009*E*Pe*$;const ye=T*U*P;e[L]-=E*ye*.023,e[L+2]-=ye*.024,e[L+1]-=T*(j*(.144-.08*p.sleep-.018*P)-(.022+.019*p.sleep)*N),e[L+1]+=.044*ye+.047*M*j+.048*Se*$;const he=K+.014*x+.032*ye+(.048*Se+.052*Pe)*$;if(e[L+1]+=z*q*Ct(0,J+.012*T-e[L+1])+Ct(T,x)*X*Ct(0,he-e[L+1]),e[L+1]-=.038*T*q*V(-.155,.02,de)*V(.255,.013,de),e[L+1]+=.072*le*z*(1-S),e[L]+=E*.062*T*(1-T)*ne*V(-.181,-.262,n.array[L+1]),e[L+2]+=.018*G-.037*H*S-.04*me,_&&fe<.062){const Me=e[L+1]-ge.y,Le=e[L+2]-ge.z,Ce=E*(e[L]-ge.x),Oe=1-a.getX(L/3),We=_*Oe*V(.062,-.128,fe)*V(.052,.194,Ce),Ze=V(-.177,.187,Le),Ue=We*V(.079,.275,Me)*V(.628,.332,Me);e[L+2]+=Ue*Ze*.342*(C.z-ge.z);const Ne=We*V(-.087,.115,Me)*V(.446,.124,Me);e[L]-=E*Ne*(.019+.061*Ze),e[L+1]-=Ne*(.114-.045*Ze);const rt=v[ie/2]*Oe*V(.021,-.154,fe),Ke=rt*V(.15,.21,en(n.array[L]))*V(-.449,-.365,fe)*V(.021,.099,Ce)*V(.389,.111,Me)*V(-.062,.068,Me),qe=V(.272,.05,Le);e[L]+=E*Ke*(.021-.046*V(.092,.154,Ce)),e[L+1]-=Ke*(.029+.151*qe),e[L+2]+=Ke*(.033-.065*qe);const bt=rt*V(.077,.135,Ce)*V(.132,.265,Me)*V(.547,.365,Me)*V(.193,.039,en(e[L+2]-C.z));e[L]+=E*bt*.023,e[L+2]+=bt*.026}}}}const{abs:Vc,min:Hc,max:rs,sqrt:ca}=Math;function Yo(t,o,s){const n=Hc(1,rs(0,(s-t)/(o-t)));return n*n*(3-2*n)}function xs(t,o,s){const n=Vc(t),e=.101*(Yo(.143,-.051,s)*Yo(-.363,-.163,s)*Yo(.151,.254,n))*Yo(.016,.233,o)*Yo(.815,.349,o),i=Yo(-.739,-.623,s)*Yo(-.296,-.443,s)*Yo(.262,.075,n),c=.885*rs(0,o),h=rs(0,.927*(s+.674)),d=.5*(c+h-ca((c-h)*(c-h)+.018*c*h));return e-i*d*Yo(.834,.387,o)}function Yc(t,o){const{position:s,normal:n,bindPoint:a,coatSite:e}=t.attributes,i=s.array,c=n.array,h=[];for(let d=0;d<s.count;d++)a.getZ(d)<.298&&e.getY(d)<.417&&h.push(d);return(d,l,r)=>{const f=Yo(.634,.997,d.sit);if(!f)return;const u=o.bones;let w=u[7].pos,m=w.x,g=w.y,p=w.z;for(let x=6;x>=0;x--){const{pos:M,m:z}=u[x],T=M.x-m,A=M.y-g,S=M.z-p;m=M.x,g=M.y,p=M.z;const _=A+f*(.014/18-A),v=T*T+S*S,k=ca(rs(0,1+(A*A-_*_)/rs(v,1e-10)));M.set(w.x+k*T,w.y+_,w.z+k*S),z.elements[12]+=M.x-m,z.elements[13]+=M.y-g,z.elements[14]+=M.z-p,w=M}if(!l)return;const y=.001;for(let x=0;x<h.length;x++){const M=h[x],z=M*3,T=M*4,A=i[z],S=i[z+1]+.711,_=i[z+2];if(_>=.143||_<=-.739||S>=.834||S<=0)continue;const v=xs(A,S,_);if(!v)continue;const k=f*(xs(A+y,S,_)-v)/y,b=1+f*(xs(A,S+y,_)-v)/y,L=f*(xs(A,S,_+y)-v)/y;l[T+1]=i[z+1]+=f*v;const E=T+2*r;l[E+1]=k*l[E]+b*l[E+1]+L*l[E+2];const P=c[z+1]/b,I=c[z]-k*P,D=c[z+2]-L*P,B=1/ca(I*I+P*P+D*D+1e-20);l[T+r]=c[z]=I*B,l[T+r+1]=c[z+1]=P*B,l[T+r+2]=c[z+2]=D*B}}}function Gc(t,o){const{position:s,bindPoint:n,coatSite:a}=t.attributes,e=s.array,i=[[],[]],c=[],{min:h,max:d,abs:l,exp:r}=Math;function f(w,m,g){const p=h(1,d(0,(g-w)/(m-w)));return p*p*(3-2*p)}const u=(w,m)=>r(-(w*w)/(m*m));for(let w=0;w<s.count;w++){const m=n.getX(w),g=n.getY(w),p=n.getZ(w),y=l(m),x=f(-.415,-.266,p)*f(.022,-.117,p)*f(.063,.226,g);x&&c.push({k:3*w+1,drop:x*(.037*u(y-.153,.068)-.022*u(y,.117))});const M=f(.065,-.047,p)*f(.206,.078,g)*f(-.598,-.53,g)*(1-a.getX(w));if(!M)continue;const z=f(.103,.21,y),T=f(.172,.049,y),A=u(p+.038,.166)*u(g+.197,.117)*T,S=u(p+.286-.164*g,.143)*u(g+.08,.203)*z,_=u(p+.087-.062*g,.11)*u(g+.019,.205)*z,v=u(p+.179,.142)*u(g+.218,.119)*f(.025,.129,y),k=u(g+.341,.086)*f(-.455,-.284,p),b=u(g+.211,.134)*f(-.314,-.454,p)*f(.081,.14,y),L=u(g+.337,.067)*f(-.39,-.476,p),E=u(g+.427,.067)*f(-.413,-.528,p),P=u(g+.494,.066)*f(-.492,-.418,p),I=u(g+.494,.077)*(y-.143),D=1.34*m*u(m,.069)*f(.002,-.108,g)*f(-.342,-.186,g)*f(-.436,-.354,p)*f(-.116,-.229,p),B=z*u(p+.335,.152)*u(g+.196,.133)*(f(-.271,-.124,g)-.5),H=u(g+.252,.129)*u(p+.443,.082)*u(y-.113,.073)*f(.018,.079,y)*(y-.103),q=u(p+.441,.084)*u(y-.106,.091)*u(g+.214,.117)*(g+.217);i[m>0?1:0].push({k:3*w,limb:M,popliteal:q,crease:B,inward:H,inner:D,belly:A,muscle:S,fold:_,knee:v,shin:k,calf:b,tendon:L,heel:E,ankle:P,shaft:I})}return w=>{const m=f(.385,.941,w.sit),g=f(.46,.994,w.sit+w.lie),p=f(.267,.911,w.lie);if(p)for(const{k:y,drop:x}of c)e[y]-=p*x;for(let y=0;y<2;y++){const{side:x,bones:M}=o[y*2+1],[z,T,A,S]=M,_=f(.059,.246,A.pos.y-S.pos.y),v=f(.089,.004,S.pos.y-S.p.y),k=f(-.1,.219,T.pos.z-z.pos.z),b=z.pos.y-A.pos.y,L=f(.636,.43,b),E=f(.17,.497,b)*(1-g),P=f(.49,.363,b)*f(.267,.063,z.pos.z-A.pos.z)*(1-g),I=E+.54*m,D=p*.111,B=.84*L;for(const{k:H,limb:q,popliteal:j,crease:N,inward:X,inner:oe,belly:ee,muscle:ne,fold:le,knee:se,shin:Q,calf:F,tendon:U,heel:O,ankle:$,shaft:Z}of i[y]){const ae=q*E,fe=q*_,ue=q*I,ie=q*m*f(.095,.186,x*e[H])*f(-.61,-.443,e[H+1])*f(-.075,-.336,e[H+1])*f(-.306,-.047,e[H+2])*f(.2,-.053,e[H+2]);e[H]+=ae*oe+x*(.035*ie+ue*(.005*(1+L)*ne-.019*le+.009*se)+fe*(B*X+.006*F-.075*Z)),e[H+1]+=.38*q*P*j+.018*ie+ae*(.027*ee-.023*se-.014*ne)+fe*(.012*Q+.006*O)+q*D*N,e[H+2]+=ae*((.041-.015*k)*se+.006*ee-.008*Q)+.072*ie+fe*((.015+.006*k)*O-.005*F+.018*U+(.003+.004*v)*$)}}}}function Ae(t,o,s){const n=Math.max(0,Math.min(1,(s-t)/(o-t)));return n*n*(3-2*n)}const oi=t=>Ae(.116,.01,t.pos.y-t.p.y);function Xc(t,o){const{bindPoint:s,position:n}=t.attributes,a=n.array,e=[],i=[[],[]],c=[[],[]];for(let h=0;h<s.count;h++){const d=s.getX(h),l=s.getY(h),r=s.getZ(h),f=Math.abs(d),u=Ae(.019,.312,r)*Ae(.664,.391,r)*Ae(.06,.315,l)*Ae(.47,.369,l),m=Ae(-.136,.217,l)*Ae(.436,.201,l)*Ae(.117,.431,r)*Ae(.82,.596,r)*Ae(.055,.221,f),g=Ae(.569,.724,r)*Ae(.846,.773,r)*Ae(-.101,.019,l)*Ae(.31,.149,l);u+m+g>.001&&e.push({k:3*h,back:u,capeSide:m,breast:g,side:d<0?-1:1});const p=Ae(.014,.057,f)*Ae(.156,.094,f)*Ae(.321,.444,r)*Ae(.618,.528,r)*Ae(-.097,-.213,l)*Ae(-.512,-.361,l),y=Ae(-.035,.257,r)*Ae(.893,.685,r)*Ae(.406,.173,l)*Ae(-.375,-.163,l);if(y||p){const _=Ae(-.302,-.114,l)*Ae(.214,.055,l),v=Ae(.478,.661,r)*Ae(.202,.008,f),k=f-.12-.206*l,b=Ae(.46,.633,r)*Ae(.124,.009,Math.abs(k))*_,L=Ae(.328,.545,r)*Ae(.085,.199,f)*_,E=Ae(-.105,.126,l)*Ae(.668,.475,r)*Ae(.016,.153,f),P=r+.376*l-.454,I=Ae(.194,.024,f),D=Ae(.108,.221,f)*Ae(.235,.456,r)*Ae(.683,.568,r);c[d>0?1:0].push({k:3*h,slide:p,w:y,x:d,y:l,sternum:v,groove:b,deltoid:L,blade:E,rail:P,h:_,medial:I,lateral:D})}if(l>.11||l<-.478||r<.162||r>.732)continue;const x=Ae(.091,.202,f),M=x*Ae(.064,-.118,l)*Ae(-.35,-.215,l)*Ae(.216,.392,r)*Ae(.674,.546,r),z=Ae(-.072,-.215,l)*Ae(-.435,-.254,l)*Ae(.263,.398,r)*Ae(.579,.469,r),T=Ae(.026,.089,f)*Ae(.166,.109,f)*Ae(-.101,-.188,l)*Ae(-.303,-.239,l)*Ae(.198,.303,r)*Ae(.405,.334,r),A=Ae(.026,.089,f)*Ae(.151,.112,f)*Ae(-.101,-.188,l)*Ae(-.303,-.239,l)*Ae(.198,.303,r)*Ae(.389,.337,r),S=Ae(.05,-.124,l)*Ae(-.3,-.19,l)*Ae(.338,.564,r)*Ae(.732,.604,r);M+z+S+T+A>0&&i[d>0?1:0].push({k:3*h,edge:M,elbow:z,outer:z*x,underarm:T,sling:A,keel:S,center:S*Ae(.133,.012,f)})}return h=>{const d=Ae(.064,.49,h.lie)*Ae(1,.795,h.lie),l=Ae(.034,.599,h.crouch)*Ae(.65,.058,h.lie+h.stretch),r=Ae(.775,.127,h.lie)*Ae(.453,.042,h.stretch+h.motion.waking);if(r+d+l<=0)return;const f=Ae(.16,.98,h.sit)*r;if(f)for(const{k:u,back:w,capeSide:m,breast:g,side:p}of e){const y=p*h.motion.seatLoad,x=.019*w+.011*m;a[u]-=p*f*m*(.016-.002*y),a[u+1]-=f*(x+.006*g+.011*m*y),a[u+2]+=f*(.038*w+.019*g+.013*m)}for(let u=0;u<2;u++){const{side:w,foot:m,bones:g}=o[2*u],p=oi(m),y=p-oi(o[2-2*u].foot),x=Ae(.67,.362,g[0].pos.distanceTo(g[2].pos)),M=Ae(.039,.127,w*(g[1].pos.x-g[2].pos.x)),z=l*(.29+.71*x);if(r){const T=g[0].pos,A=g[1].pos,S=g[2].pos,_=o[2-2*u].bones[0].pos,v=2*Ae(-.298,.298,.86*(T.z-_.z)+.35*(S.z-T.z)+.42*(A.z-T.z+.14))-1,k=Ae(-.012,.092,A.y-S.y-.16)*p,b=Ae(.59,.31,T.y-S.y)*Ae(.176,.29,T.z-A.z),L=w*y*(.035-.012*h.walk),E=Ae(.029,.771,h.crouch+.66*d),P=E*Ae(.367,.152,A.y-S.y)*Ae(.108,.258,S.z-A.z);for(const{k:I,slide:D,w:B,x:H,y:q,sternum:j,groove:N,deltoid:X,blade:oe,rail:ee,h:ne,medial:le,lateral:se}of c[u]){const Q=r*P*D*(Ae(-.205,-.381,q)-.06);a[I]-=w*.004*Q,a[I+1]-=.043*Q,a[I+2]+=.053*Q;const F=B*r,U=b*se,O=oe*Ae(.163,.005,Math.abs(ee-.071*v)),$=.053*v-.012*y,Z=E*(.021+.021*k);a[I]+=F*(L*(.53+.47*le)+w*(.018*U+O*(.018+.012*p)-.009*N-.014*X*E)),a[I+1]+=F*(-L*H*.76+O*(.035*k+.015*p)+X*(.043*v-.017*y)*(1-U)+U*.053*(2*Ae(-.168,.136,q)-1)+j*(Z*ne-.013*E)),a[I+2]+=F*($*(.68*oe+X)*(1-U)-(.056*E+.019)*j*ne-(.026+.024*E+.013*y)*N+.021*E*X)}}for(const{k:T,edge:A,elbow:S,outer:_,underarm:v,sling:k,keel:b,center:L}of i[u]){const E=Ae(.39,.539,a[T+2]),P=Ae(.21,.94,h.sit)*r*k;a[T+2]-=P*(.038+.028*Math.abs(h.motion.seatLoad)+.016*h.motion.offerChin),a[T]-=w*.019*P,a[T]-=w*(d*(.022*A+.008*_-.013*y*b)+z*(.031*A+.007*M*_)),a[T+1]+=d*((.056+.013*(1-p))*A+.05*b-.072*L)+z*(.021*A+.011*_)+.026*b*l,a[T+2]+=d*(-.017*v+.007*L+.033*_*(1-E)-.032*E*(b+.41*A))+z*((.026*S+.018*_)*(1-E)-.016*E*A)}}}}function $c(t,o,s,n,a,e,i){const c=[],h=(z,T)=>c.push([z.pos,T]);h(o,.207),h(a,.245),h(n,.244),h(s,.241);for(const z of e)h(z.bones[1],z.fore?.093:.138),h(z.bones[2],.058),h(z.foot,.084);for(let z=4;z<i.bones.length;z+=3)h(i.bones[z],.068);const{position:d,normal:l}=t.attributes,r=d.count,f=new eo(new Float32Array(r),1).setUsage(dr);t.setAttribute("skyAccess",f);const u=d.array,w=l.array,m=new Map,g=t.attributes.bindPoint.array;for(let z=0;z<r;z++){const T=z*3,A=[0,1,2].map(S=>Math.floor(g[T+S]*7)).join();m.has(A)||m.set(A,[]),m.get(A).push(z)}const p=new Int32Array(r),y=new Int32Array(m.size);let x=0,M=0;for(const z of m.values())p.set(z,M),y[x++]=M+=z.length;return z=>{const T=f.array;T.fill(0);for(let A=0,S=0;A<y.length;A++){const _=y[A];let v=1/0,k=1/0,b=1/0,L=-1/0,E=-1/0,P=-1/0;for(let I=S;I<_;I++){const D=p[I]*3,B=u[D],H=u[D+1],q=u[D+2];v=Math.min(v,B),k=Math.min(k,H),b=Math.min(b,q),L=Math.max(L,B),E=Math.max(E,H),P=Math.max(P,q)}for(let I=0;I<c.length;I++){const D=c[I],{x:B,y:H,z:q}=D[0],j=D[1],N=j*j,X=N*14,oe=j*.35,ee=Math.max(0,v-B,B-L),ne=Math.max(0,k-H,H-E),le=Math.max(0,b-q,q-P);if(!(ee*ee+ne*ne+le*le>=X))for(let se=S;se<_;se++){const Q=p[se],F=Q*3,U=B-u[F],O=H-u[F+1],$=q-u[F+2],Z=U*U+O*O+$*$;if(Z>=X)continue;const ae=w[F]*U+w[F+1]*O+w[F+2]*$+oe;if(ae<=0)continue;const fe=Math.max(Z,.66*N),ue=Math.max(0,Math.min(1,N/fe)-1/14);T[Q]+=ue*Math.min(1,ae/Math.sqrt(fe))}}S=_}for(let A=0;A<r;A++)z[A*4+3]=f.array[A]=.137+.863*Math.exp(-1.46*f.array[A]);f.needsUpdate=!0}}function Rt(t){const o=Math.max(0,1-t*t);return o*o}function Wc(t){for(let o=0;o<t.length;o+=3){const s=t[o],n=Math.abs(s),a=t[o+1],e=t[o+2];if(a>.28&&a<.515&&e>.617&&e<.91){const f=a-.423,u=Rt((n-.192)/.111)*Rt(f/(f>0?.092:.143))*Rt((e-.729)/.112),w=Rt((n-.153)/.083)*Rt((a-.354)/.06)*Rt((e-.805)/.105);t[o]+=Math.sign(s)*(.021*u+.005*w),t[o+2]+=.003*u+.006*w}if(a<.091||a>.457||e<.661||n>.21)continue;const i=Rt((n-.063)/.057)*Rt((a-.364)/.036)*Rt((e-.951)/.092),c=Rt((n-.125)/.084)*Rt((a-.337)/.11)*Rt((e-.833)/.17),h=Rt(n/.078)*Rt((a-.295)/.031)*Rt((e-.924)/.112),d=Rt((n-.078)/.078)*Rt((a-.308)/.086)*Rt((e-.844)/.137),l=Rt(n/.132)*Rt((a-.279)/.097)*Rt((e-.843)/.094),r=Rt(n/.148)*Rt((a-.258)/.163)*Rt((e-.79)/.092);t[o]+=Math.sign(s)*(.005*i+.014*c+.053*n*h+.015*d),t[o+1]-=.0015*i+.009*c+.0035*h+.034*l+.007*d,t[o+2]+=.019*i+.013*c+.0115*h+.009*r+.006*d}}function _e(t,o,s){const n=Math.max(0,Math.min(1,(s-t)/(o-t)));return n*n*(3-2*n)}function Zc(t,o){let s,n,a;return(e,i,c)=>{const h=_e(.42,.973,i);if(!h)return;if(!s){s=[],n=[],a=[];for(let r=0,f=0;r<t.length;r+=3,f+=2){if(o[f]>0)continue;const u=t[r],w=t[r+1],m=t[r+2];if(m>.13&&m<.68){const x=Math.abs(u),M=_e(.13,.387,m)*_e(.68,.459,m)*_e(.015,.167,w)*_e(.481,.365,w),T=_e(.186,.359,m)*_e(.663,.546,m)*_e(-.038,-.191,w)*_e(-.316,-.224,w)*_e(.178,.057,x);(M||T)&&n.push(r,M,u,T)}if(m>.492&&m<.817&&w>-.229&&w<.175){const M=_e(.492,.622,m)*_e(.817,.726,m)*_e(-.229,-.122,w)*_e(.175,.036,w)*_e(.209,.102,Math.abs(u));M&&a.push(r,u,M)}const g=_e(-.088,-.297,m)*_e(-.524,-.391,m),p=_e(.046,.165,Math.abs(u))*_e(-.159,.031,w),y=_e(-.133,-.365,m)*_e(-.472,-.39,m)*_e(.095,.231,w);(g*p||y)&&s.push(r,g*p,Math.sign(u),y)}}const d=h*(c.hipLoad||0);if(d)for(let r=0;r<n.length;r+=4){const f=n[r],u=n[r+2];if(n[r+1]){const w=d*n[r+1]*(.72+.28*_e(-.12,.114,u*c.restSide));e[f]+=.156*w*u,e[f+1]+=.046*w}else{const w=d*n[r+3]*_e(.705,.564,e[f+2])*_e(.177,.043,Math.abs(e[f]));e[f+1]-=.066*w*_e(-.708,-.605,e[f+1])}}const l=c.paws?.[c.restSide>0?2:0]?.knead;if(l?.unfold!=null){const r=.056*h*l.lift*_e(.668,.28,l.ahead);if(r)for(let f=0;f<a.length;f+=3){const u=a[f+1]*c.restSide;e[a[f]+1]+=r*a[f+2]*_e(-.149,-.041,u)}}for(let r=0;r<s.length;r+=4){const f=s[r],u=s[r+2],w=e[f+1],m=s[r+1]*h*_e(-.634,-.463,w),g=_e(-.516,-.23,w),p=m*g*(1-g)*4;e[f]+=u*.016*p,e[f+1]+=m*(.017-.046*g)-h*.042*s[r+3]}}}function Nt(t){const o=Math.max(0,1-t*t);return o*o}function Kc(t,o,s,n,a,e,i,c,h){if(e>.913||a<-.553||a>.517)return!1;const d=Math.abs(n),l=e+2.22*n*n,r=Nt((l-.792)/.085)*Nt((a-.229+.45*n*n)/.079)*Nt(n/.211),f=Nt((l-.85)/.063)*Nt((a-.294)/.036)*Nt(n/.144),u=Nt((a-.1-1.76*n*n)/.18)*Nt((e-.664)/.163)*_e(.33,.22,a),w=Nt((a-.018-.89*n*n)/.226)*Nt((l-.73)/.152)*Nt(n/.184)*_e(.855,.783,e),m=1-_e(.179,.136,d)*_e(.459,.389,e)*_e(-.116,-.179,a),g=m*Nt((e-.462)/.214)*Nt((a+.057)/.31)*_e(.108,.232,d),p=m*Nt((e-.478)/.175)*Nt((a+.36)/.192)*_e(.025,.078,d),y=Nt((e-.62)/.157)*Nt((a+.064)/.229),x=y*Nt((d-.159)/.119),M=y*Nt(n/.141),z=.8*(a-.24)+.6*(e-.585),T=.8*(e-.585)-.6*(a-.24),A=_e(-.275,.04,z)*_e(.214,.085,z)*_e(.248,.437,e)*_e(.517,.421,a)*_e(-.099,.001,a),S=A*_e(.81,.677,e),_=A*_e(.004,-.174,T)*_e(.517,.394,a),v=A*_e(.017,.211,T)*_e(.165,.05,z)*_e(-.08,.059,a),k=_e(.559,.712,e)*_e(.822,.763,e)*_e(.192,.062,d),b=k*(.01*Nt((a-.12)/.099)-.018*Nt((a-.039)/.103));if(r+f+u+w+g+p+x+M+S+_+v+k<=0)return!1;const L=r+f+u+w>0||e>.66;return(L?t:o).push(s,h[s],h[s+1],e,i,c,.238*S*n+Math.sign(n)*(-.031*g+.211*(d-.132)*p),.024*_-.013*v-.017*g-.014*M,.165*(e-.477)*p-.024*x+.008*M+.022*v-.013*_+b),L&&t.push(n*(.093*u-.164*r),-.012*u-.013*w-.009*f+.006*r,.007*w+.011*u-.038*r+.009*f),!0}function ni(t){let o,s,n,a,e,i,c,h,d;function l(r){const f=_e(.16,.97,Math.min(1,(r.lie||0)+.68*(r.sit||0))),u=_e(.53,.06,(r.lie||0)+(r.stretch||0)),w=_e(.12,.68,r.chin||0),m=u*_e(.65,.31,r.pitch??0)*_e(1.39,1.01,Math.abs(r.yaw??0)-.29*w),g=f!==e||u!==h;if(g)for(let p=0;p<c.length;p+=9){const y=c[p];o[y]=c[p+1]+c[p+4]*f+c[p+6]*u,o[y+1]=c[p+2]+c[p+5]*f+c[p+7]*u,o[y+2]=c[p+3]+c[p+8]*u}if(g||m!==d){for(let p=0;p<i.length;p+=12){const y=i[p];o[y]=i[p+1]+i[p+4]*f+i[p+6]*u+i[p+9]*m,o[y+1]=i[p+2]+i[p+5]*f+i[p+7]*u+i[p+10]*m,o[y+2]=i[p+3]+i[p+8]*u+i[p+11]*m}h=u,d=m}if(f!==e){for(let y=0;y<n.length;y+=5){const x=n[y];o[x]=n[y+1]+n[y+3]*f,o[x+1]=n[y+2]+n[y+4]*f}const p=1-_e(0,.56,f);if(p)for(let y=0;y<a.length;y+=3){const x=a[y];o[x]+=a[y+1]*p,o[x+1]-=a[y+2]*p}e=f}return o}return r=>{const{age:f=5,build:u=0,maddie:w=!1}=r;if(!w&&!u&&f===5)return t;if(s?.age===f&&s.build===u&&s.maddie===w)return w?l(r):o;s={age:f,build:u,maddie:w},e=void 0;const m=w?[]:null,g=w?[]:null,p=w?[]:null,y=w?[]:null;o??=new Float32Array(t.length);const x=_e(2.3,.5,f),M=_e(7,14,f);for(let z=0;z<t.length;z+=3){const T=t[z],A=t[z+1],S=t[z+2],_=_e(-.55,-.34,S)*_e(.715,.398,S)*_e(-.39,-.123,A)*_e(.457,.247,A),v=_e(.479,.132,Math.abs(S+.041)),k=_e(.293,.055,A),b=_e(.072,-.229,A)*v,L=(.148+.148*v)*u-.051*M+.031*x;if(o[z]=T*(1+_*L*(.76+.24*k)),o[z+1]=A+_*(.026*u*(1-k)-b*(.079*u+.036*M+.019*x)),o[z+2]=S,!w)continue;let E=0,P=0;if(_>0){const I=_e(.25,-.24,S),D=_e(.11,.47,S),B=_*(.75+.25*k);if(o[z]+=B*T*(.063+.049*I+.012*D),o[z+1]+=_*(.018*(1-k)-.027*b),S>-.267&&S<.248&&A>-.305&&A<.245){const H=_e(-.267,-.084,S)*_e(.248,.006,S)*_e(-.07,.036,A)*_e(.245,.026,A),q=_e(-.131,.019,S)*_e(.22,.053,S)*_e(-.305,-.197,A)*_e(.032,-.197,A);(H||q)&&g.push(z,.102*T*H,.041*q*_e(.22,.084,Math.abs(T)))}E=T*B*(.102+.144*I+.052*D),P=_*((.032+.029*D)*(1-k)+.026*I-.004*b)}S>.248&&Kc(p,y,z,T,A,S,E,P,o)||_>0&&m.push(z,o[z],o[z+1],E,P)}if(w){Wc(o),c=new Float32Array(y),i=new Float32Array(p);for(let z=0;z<i.length;z+=12){const T=i[z];!i[z+4]&&!i[z+5]&&(i[z+1]=o[T],i[z+2]=o[T+1]),i[z+3]=o[T+2]}return n=new Float32Array(m),a=new Float32Array(g),l(r)}return o}}function no(t,o,s){const n=Math.max(0,Math.min(1,(s-t)/(o-t)));return n*n*(3-2*n)}function Qc({phase:t,u:o,rise:s,span:n,lip:a=.5,pressure:e=1,soft:i=0,transfer:c=!1}){const h=o+(t==="load"?-1:t==="land"?1:0),d=(I,D,B,H)=>no(I,D,h)*no(H,B,h),l=no(-.6,1.5,s),r=.72+.28*no(.7,3,Math.hypot(n,s)),f=c?no(1.2,.1,Math.abs(s)):0,u=d(-1,-.51,1.15,2),w=.06*d(-.41,-.01,.035,.218),m=e*d(.74,1.16,1.16,1.75),g=.016*e*d(1.42,1.75,1.75,2),p=d(-1,-.42,-.42,0)*r*(.72+.28*e),y=d(-.36,.025,.11,.5)*l,x=d(-.24,.2,.43,.92),M=d(.02,.31,.55,.96)*(1-l),z=d(.48,.86,1,1.42),T=d(1,1.29,1.29,1.91)*(1.1-.24*l)*r*e,A=d(1.13,1.49,1.49,2)*r*e,S=d(.21,.56,.71,1.28),_=d(0,.2,.23,.56),v=-.211*p+.032*y+(.033+.037*l)*_+.11*S+.075*M+.109*z-.16*A+.56*g,k=-.163*p+.217*y+.099*x-.132*M-.017*z-.149*T+g,b=.052*p-.035*y+.06*S+.056*T,L=Math.atan2(v-k,.946),E=-.124*p+w+.043*x+.081*m,P=.236*(v-k)**2+.041*S;return{focus:u,hipY:v,chestY:k,pitch:L,arch:b,hipZ:E+P,chestZ:E-P,gaze:-.245*y+.27*M+.18*z+.073*T+.26*(1-l)*p,headY:k-.054*p-.042*M+.078*T,headZ:E-P+.075*x+.084*M+.043*z,tail:.17-.43*y-.35*x+.42*M+.36*z+.21*T+.5*no(-2.2,-3.45,s)*d(.17,.51,.99,1.52),curl:.66*p+.39*y-.48*z-.62*T,pad(I,D){const B=D>0?.048:0;if(I){const N=l*no(.57,.31,a-.88/n),X=d(-.34+B,.04,.34+.16*l,.86+B),oe=d(-.2+.4*N,.28+.24*N,.61,.952+B),ee=d(-.33+B,-.045,.01+.13*N,.32+.12*N);return{y:(.229+.175*l-.064*f)*X+.043*ee,z:(.328+.052*f+D*.032)*oe+.05*ee,roll:.55*ee-.164*oe}}const H=1.29+.081*i+B,q=d(.21+B,.57,.74,H);return{y:.225*d(0,.185,.48,H)+.118*q,z:-.25*_+.17*q,roll:.65*_+.31*q}}}}function Jc(t){const{u:o,intensity:s}=t.defense,n=no(0,.12,o)*no(.91,.41,o)*(.45+.55*s),a=no(.47,.025,t.sit+t.lie+t.walk+t.stretch+t.motion.waking+t.crouch),e=no(0,.22,o)*no(.98,.48,o)*a,i=no(.5,.84,s),c=no(.09,.36,o)*no(.87,.47,o)*a*i,h=no(.03,.16,o)*no(.32,.16,o)*a*i,d=e*(.68+.32*s)*(1-.83*i),l=-.99*c,r=.067*d-.077*h-.045*c,f=-.078*c-.041*h,u=r-.946*Math.sin(l)-.051*d,w=f+.946*(Math.cos(l)-1)-.059*d;return{focus:n,brace:e,fold:.76*n,hipY:r,chestY:u,hipZ:f,chestZ:w,pitch:l,arch:.21*d+.06*c,hipPitch:-.24*d-.59*c,chestPitch:.24*d-1.04*c,headY:u-.113*d+.027*c+.029*n,headZ:w-.046*d-.125*c-.019*n,gaze:.12+.19*c,tail:.94-.74*c,curl:-.76,pad(m,g){if(m)return{y:u*c+(.196+.042*g)*c+.93*c*(1-c),z:w+.355*c+.059*g*c+.059*d+.041*h,roll:.42*c}}}}function e0(t){const o=t.defense;if(o.contact)return t0(t,o);if(!o.kind)return Jc(t);const{kind:s,side:n,intensity:a,flinch:e,response:i,rear:c}=o,h=Math.max(0,1-t.sit-t.lie),d=e*(.25+.75*a),l=(s==="arch"||s==="warn"?i:0)*h,f=(s==="sniff"?i:0)*(.6+.4*Math.cos(o.u*29)),u=l*(s==="arch"?1:.64),w=o.tuck||0,m=Math.min(0,-w+.061*l+.068*d),g=(c?.054:-.068)*d,p=.064*d+.036*l-.041*f,y=f*(1-2.3*w),x=g-.066*l+.078*y+.44*m;return{focus:0,gaze:0,pitch:0,tail:0,curl:0,sideStep:-n*.043*d*h,hipY:.064*u+.035*d*h,hipZ:g*.67,chestY:p,chestZ:x,arch:.135*u+.064*d*h,hipPitch:-.139*u,chestPitch:.13*u,headY:p+.035*d-.062*f+.036*l,headZ:x-.046*d+.038*y+.56*m}}function t0(t,o){const{contact:s,awayX:n,awayZ:a,strength:e,flinch:i,response:c,part:h}=o,d=h==="hip",l=s==="dash",r=s==="brush",f=Math.max(0,1-t.sit-t.lie),u=1-.76*t.lie-.31*t.sit,w=(.28+.72*e)*i,m=(r?.09:l?1:.31+.32*e)*c,g=w*(.36+.64*i),p=d?g*.54:w,y=d?w:g*.48,x=m*f,M=o.kind==="warn"?x:0,z=n*(.067*u*w+.024*x),T=a*(.092*(.16+.84*f)*y+.036*x);let A=a*(.1*u*p+.029*x),S=A+a*((h==="head"?.052:.023)*w*u+.014*x);const _=Math.max(0,(o.tuck||0)+Math.min(0,S));S-=_,A-=.5*_;const v=l?e*(1-.92*t.lie)*(p+c*(1-p)):0,k=Math.max(0,-a)*v;S-=(.024+.09*c)*k,A-=(.013+.021*c)*k;const b=f*(-.064*y+.041*m),L=.021*p+.077*x+(.038-.018*f)*v,E=f*(.04*w+.043*m+.03*M),P=(b-L)*f;return{focus:0,gaze:0,tail:0,curl:0,sideStep:z,hipY:b,hipZ:T,chestY:L,chestZ:A,arch:E,pitch:P,hipPitch:P-1.52*E,chestPitch:P+1.29*E,headY:L+(.056*p+.019*w)*(.62+.38*f)+.024*M+.019*v+.026*k,headZ:S}}function o0({u:t,side:o}){const s=(f,u)=>{const w=Math.min(1,Math.max(0,(t-f)/(u-f)));return w*w*(3-2*w)},n=(f,u,w,m)=>s(f,u)*s(m,w),a=n(0,.12,.12,.24),e=n(.69,.84,.84,1),i=n(.18,.455,.48,.77),c=n(.125,.45,.51,.72),h=n(0,.225,.72,1),d=.19*o*i,l=.196*i-.105*a-.069*e,r=.154*c-.12*a-.086*e;return{focus:h,hipY:l,chestY:r,sideStep:d,arch:.136*h,hipPitch:-.24*i,chestPitch:.27*i,pitch:l-r,headY:r-.049*i,headZ:-.076*h,gaze:.097,fold:.43*h,tail:1.35,curl:-.64,pad(f,u){const w=(f?0:.058)+(u===o?0:.033),m=n(.163+w,.414+w,.454+w,.717+w);return{x:(.173*o+.044*u)*m,y:(f?.24:.266)*m,z:(f?.045:-.05)*m,roll:(f?.42:.22)*m}}}}function n0(t,o){const{hub:s}=o.meet.press;if(!s)return;const n=o.scale,a=Math.cos(o.heading),e=Math.sin(o.heading),i=s.x/n-o.pos.x,c=s.z/n-o.pos.z,h=i*a-c*e,d=s.y/n-.727,l=i*e+c*a,r=.018/n,f=.545/n,u=f+.044+r;for(let w=0;w<t.length;w+=3){if(t[w+1]<-.411||t[w+1]>.31||t[w]*h<=0)continue;const m=t[w]-h,g=t[w+1]-d,p=t[w+2]-l,y=m*m+g*g+p*p;if(y>=u*u)continue;const x=f+.013+.029*Math.min(1,Math.max(0,.33-2.8*t[w+2])),M=x+r;if(y>=M*M)continue;const z=Math.sqrt(y),T=(x+r*r/(r+M-z)-z)/z;t[w]+=m*T,t[w+1]+=g*T,t[w+2]+=p*T}}const{sin:Ys,PI:Gs,min:Xi,max:s0}=Math;function $o(t,o,s){const n=Xi(1,s0(0,(s-t)/(o-t)));return n*n*(3-2*n)}function a0(t,o){const s=t*o,n=Math.floor(s),a=s-n,e=$o(.01,.31,a)*$o(.55,.35,a),i=$o(.44,.55,a)*$o(.93,.73,a),c=$o(.54,.83,a);return{i:n,lift:e,press:i,pull:c,t:a,progress:Xi(1,(n+c)/o)}}function i0(t){const{stage:o,u:s,strokes:n,side:a}=t.litter,e=(S,_,v,k)=>$o(S,_,s)*$o(k,v,s),i=o==="sniff"?e(0,.31,.76,1):0,c=o==="dig"||o==="cover",{i:h,lift:d,press:l,pull:r,t:f}=a0(s,n),u=c?e(0,.11,.87,1):0,w=a*(h%2?-1:1),m=o==="squat"?e(0,.24,.78,1):0,g=o==="squat"?e(.28,.48,.54,.69):0,p=o==="shake"?e(.02,.27,.69,.98):0,y=i*Ys(s*Gs*6),x=u*(.084*d-.058*r*$o(1,.83,f)),M=.021*i+.049*u-.275*m-.02*g,z=-.343*i-.214*u-.05*l*u-.081*m-.027*p,T=Math.atan2(M-z,.946);return{focus:i+u+m+p,hipY:M,chestY:z,pitch:T,hipPitch:T-.183*m,chestPitch:T+.13*m,arch:.119*m+.031*g+.038*i+.064*u,hipZ:.105*m+.36*x,chestZ:.043*i+.071*u+x-.014*m,headY:z-.389*i-.032*y-.177*u+.065*m-.029*g,headZ:.038*i+.066*u+.75*x-.05*m,gaze:.16+.83*i+.42*u+.056*y+.068*l*u-.14*m,tail:.63+.72*m+.17*g+.16*u+.65*p,curl:.14-.91*m+.18*g+.44*i-.94*p+.13*u*Ys(f*2*Gs),fold:.22*g+.11*u,pad(S,_){if(!S)return{y:0,z:(.156-.038*_)*m};if(o==="shake"&&_===a){const b=Ys(Gs*s*8);return{y:p*(.159+.033*b),z:p*(.093+.066*b),roll:p*(.3-.42*b)}}if(!c||_!==w)return;const v=$o(.1,.43,f)-r,k=r*$o(1,.84,f);return{y:.198*d-.028*l+.049*k,z:.318*v-.132*k,roll:.62*d-.19*v+.37*k}}}}const{min:wn,max:io,sqrt:Tn,sin:Ls,cos:es,abs:xn}=Math,qn=2.53;function r0(t,o,s,n,a=1/45){const e=t.brain.s,i=e.pos,c=t.visit?.seat,h=t.visit?.jump?.from,d=[es(e.heading),Ls(e.heading)];for(const r of n){if(r.x0-i.x>qn||i.x-r.x1>qn||r.z0-i.z>qn||i.z-r.z1>qn)continue;const f=c?.o===r?c:h?.o===r?h:null,u=(f&&(e.leap||e.elevation)?f.y:r.height??20)-(e.elevation||0);u>.08&&d.push(r.x0-i.x,r.z0-i.z,r.x1-i.x,r.z1-i.z,u,0)}function l(r,f,u,w=0,m=0){const g=r.x-i.x+w,p=r.z-i.z+m;g*g+p*p<(qn+f)**2&&d.push(g,p,g,p,u,f)}if(!e.elevation){const r=s.vx||0,f=s.vz||0,u=wn(1/30,io(a,1/45)),w=ao(.9,.17,e.sit+e.lie),m=e.mode==="lie"||e.mode==="nap"?ao(0,.32,e.lie)*ao(.99,.83,e.lie):0,g=io(w,m*wn(1,a/u));l(s,.495+.105*w,-1.69,r*u*g,f*u*g),g&&r*r+f*f>.02&&l(s,.495+.085*w,1.69),s.cleaner&&c?.kind!=="cleaner"&&l(s.cleaner,.69,.32)}for(const r of o){if(r===t||xn(r.brain.s.elevation-e.elevation)>1.55)continue;const{pos:f,heading:u}=r.brain.s;if(xn(f.x-i.x)>3.73||xn(f.z-i.z)>3.73)continue;const w=.4*Ls(u),m=.4*es(u);l({x:f.x-w,z:f.z-m},.42,1.24),l({x:f.x+w,z:f.z+m},.43,1.44)}return d.length>2?d:null}const c0=t=>t.maddie&&t.lie&&!t.leap&&!t.deckTuck;function l0(t,o,s,n,a){const e=t.tailBounds,i=a?e[0]*a.c+e[1]*a.s:e[0],c=a?e[1]*a.c-e[0]*a.s:e[1],h=i*o.x+c*o.z+(a?e[0]*a.dx+e[1]*a.dz:0),d=i*o.z-c*o.x+(a?e[0]*a.dz-e[1]*a.dx:0);let l=i*s.x+c*s.z,r=i*s.z-c*s.x,f=!1;for(let u=2;u<e.length;u+=6){const w=e[u+4]<0,m=w?.85:.31,g=w&&a?ao(.22,.62,t.lie):0,p=o.y+.727-xn(e[u+4])-.085;if(p>m)continue;const y=h-wn(e[u+2],io(e[u],h)),x=d-wn(e[u+3],io(e[u+1],d));let M=e[u+5]+.098;if(w&&a){const B=ao(.41,.91,t.lie),H=.54/(t.scale||1),q=io(0,H-(o.y+.727+n*s.y));M+=B*(Tn(io(0,(H+.113)**2-q**2))-M)}const z=y*y+x*x;if(z>=(M+m)**2||z<1e-10)continue;const T=Tn(z),A=y/T,S=x/T,_=io(0,T-M,p);let v=-(l*A+r*S);if(w&&v>-.55&&t.sit+t.lie<1&&xn(s.y)<1){const B=.96*(1-g)*(1-t.sit-t.lie)*ao(m,.1,_)*ao(-.55,.4,v),H=s.y+(1-s.y)*B,q=Tn((1-H*H)/(1-s.y*s.y));l*=q,r*=q,s.y=H,f=!0,v*=q}const k=w&&a?.31-.26*ao(.4,.94,t.lie):.31,b=wn(_/n,Tn(_/k));if(v<=b)continue;const L=r*A-l*S,E=Tn(io(0,1-b*b)),P=(v**2-b**2)*(.82-.65*t.sit)**2*(1-.999*g),I=wn(E,s.y+(E-s.y)*P/(P+L**2)),D=(L<0?-1:1)*Tn(io(0,E*E-I*I));l=-A*b-S*D,r=-S*b+A*D,s.y=I,f=!0}f&&(s.x=l*i-r*c,s.z=r*i+l*c)}const Gn=t=>wn(1,io(0,t));function ao(t,o,s){const n=Gn((s-t)/(o-t));return n*n*(3-2*n)}function d1(t,o,s,n,a){const e=t.brain.s,i=e.time,c=t.mood,h=e.traits;e.tailBounds=r0(t,o,s,n,a);const d=t.tailBeat??={at:-9,next:0,side:es(c.phase)>0?1:-1,strength:0,alert:!1,handled:!1,interest:0,lift:0,low:0,angry:!1},l=e.deckTuck||0,r=(1-ao(.28,.91,e.sleep))*(1-l),f=e.hunt?.wind||0,u=ao(1.6,3.5,e.step)*e.walk,w=io(c.tension,.82*c.grudge,t.path?.reason==="retreat"?.74:0,-(e.meet?.tail||0)*2.4),m=e.defense,g=m&&(m.kind==="arch"||m.kind==="warn"),p=m?m.intensity*(m.kind?io((m.rear?.86:.62)*m.flinch,g?m.response:0):1):0,y=io(e.annoy,c.irritation,.85*(e.meet?.fold||0)),x=ao(.24,.76,w)*(1-.2*h.confidence),M=t.summonedUntil>i||t.visit?.seat?.kind==="rub"||e.meet?.rub,z=io(e.pleasure,.85*e.purr,e.lift,e.rubLift||0),T=Gn(io(e.attention,e.motion.inspect,t.gardenUntil>i?1:0))*(.56+.44*h.curiosity),A=io(+!!M,.94*z,Gn((e.meet?.tail||0)*1.46)),S=r*A*(1-x)*(1-ao(.14,.58,y))*(1-u),_=m&&!d.alert,v=!!e.contact&&e.zone==="tail";(_||v&&!d.handled&&i>d.at+.63||y>.24&&(!d.angry||i>=d.next))&&(d.at=i,d.strength=_?.23+.56*m.intensity+.2*(m.rear?1:0):io(v?.72:0,ao(.08,.8,y)),d.next=i+1.18+1.86*h.patience+.26*es(c.phase+i),d.side=_&&m.side?-m.side:-d.side),d.angry=y>.17,d.alert=!!m,d.handled=v;const k=(i-d.at)*(.88+.24*h.activity),b=d.side*r*((g?.65*m.response:0)+d.strength*(ao(0,.14,k)*ao(.46,.19,k)-.72*ao(.2,.46,k)*ao(.91,.5,k))),L=(I,D,B)=>I+(D-I)*(1-Math.exp(-a*B));d.lift=L(d.lift,S,S>d.lift?6.2:3.7),d.low=L(d.low,x,4.2),d.interest=L(d.interest,T*r,5.2);const E=(e.motion.tip*(.55+.49*h.activity)+(e.strikeSide||0)*(.85*f-.53*(e.hunt?.stroke||0))+(e.meet?.flick||0))*r,P=Gn(d.interest+.4*e.alert)*(1-d.low);if(e.tailCue={high:d.lift,low:d.low,lash:b,flick:E,alarm:p,flight:u,carry:.07+.19*h.confidence+.23*P+.07*e.walk,curl:r*Gn(.61*xn(E)+.82*xn(b)+.37*P+.71*d.lift+.5*f),side:Ls(c.phase)*(.24+.19*h.curiosity)},d.roller){const I=d.roller,D=I.x-e.pos.x,B=I.z-e.pos.z,H=es(e.heading)/e.scale,q=Ls(e.heading)/e.scale;e.tailCue.roll={x:H*D-q*B,z:H*B+q*D,vx:H*I.vx-q*I.vz,vz:H*I.vz+q*I.vx},d.roller=null}}const{min:h0,max:f0}=Math;function $i(t,o){const s=t.attributes.position.count,n=t.attributes.position.array;let a=t.index.array;const e=Array.from(n),i=[];for(let d=0;d<2;d++){let u=function(m,g){const p=m*3,y=g*3;if(!o(e,p,y,d))return 0;const x=h0(m,g)*f+f0(m,g);if(r.has(x))return r.get(x);const M=e.length/3;r.set(x,M),i.push(m,g);for(let z=0;z<3;z++)e.push(.5*(e[p+z]+e[y+z]));return M},w=function(m,g,p,y,x){x?l.push(m,y,p,y,x,p,y,g,x):l.push(m,y,p,y,g,p)};const l=[],r=new Map,f=e.length/3;for(let m=0;m<a.length;m+=3){const g=a[m],p=a[m+1],y=a[m+2],x=u(g,p),M=u(p,y),z=u(y,g);x&&M&&z?l.push(g,x,z,x,p,M,z,M,y,x,M,z):x&&!z?w(g,p,y,x,M):M&&!x?w(p,y,g,M,z):z&&!M?w(y,g,p,z,x):l.push(g,p,y)}a=l}const c=e.length/3;function h(d,l){for(let r=0;r<i.length;r+=2){const f=l*i[r],u=l*i[r+1],w=(s+r/2)*l;for(let m=0;m<l;m++)d[w+m]=.5*(d[f+m]+d[u+m])}}for(const[d,l]of Object.entries(t.attributes)){const r=l.itemSize,f=new Float32Array(c*r);f.set(l.array),h(f,r),t.setAttribute(d,new Fs(f,r))}return t.setIndex(a),d=>{const l=new Uint8Array(c);return l.set(d),h(l,1),l}}const{abs:nn,exp:d0,min:Wi,max:la}=Math;function No(t,o,s){const n=Wi(1,la(0,(s-t)/(o-t)));return n*n*(3-2*n)}const Zi=t=>t-(t>0?.537:-.405);function u0(t,o,s,n){const a=.5*(t[o+1]+t[s+1]);if(a>-.584||Zi(.5*(t[o+2]+t[s+2]))<.022||nn(t[o]-t[s])<.004&&nn(t[o+1]-t[s+1])<.009&&nn(t[o+2]-t[s+2])<.009)return!1;if(n){const e=nn(.5*(t[o]+t[s]));if(a<-.707||nn(e-(t[o+2]>0?.136:.145))>.054||nn(t[o]-t[s])<.0048)return!1}return!0}function p0(t){const o=$i(t,u0),{position:s,normal:n}=t.attributes,a=[[],[],[],[]];for(let c=0;c<s.count;c++){const h=s.getX(c),d=s.getY(c),l=s.getZ(c),r=Zi(l),f=l>0,u=Math.sign(h),w=No(.009,.072,r)*No(-.581,-.644,d);if(!w)continue;const m=No(.028,.094,r),g=(nn(h)-(f?.136:.145)+.0025*m)/(.0285+.009*m),p=g-Wi(1,la(-1,Math.round(g))),y=d0(-36*p*p),x=(1-y)*No(2.06,1.53,nn(g)),M=No(1.51,.68,nn(g+.09)),z=.9-.12*g,T=No(-.661,-.617,d)*No(.102,.06,r),A=No(-.69,-.628,d),S=No(-.672,-.709,d),_={i:c,weight:w,crease:y,dome:x,top:A,bias:z,x:u*(g-.096*Math.sin(2*Math.PI*g)),y:(.003*x*z-.007*y-.009*m)*A+.003*S*y+.003*x*T,z:(.005*x*z+.011*M-.006*y)*(.34+.66*m),tilt:-u*p*y*4.4,curl:(.72+M*.28)*m,roll:m*(.5*M-.21*g)};a[(h>0?2:0)+(f?0:1)].push(_)}function e(c){const h=o(c);for(const d of a)for(const l of d)h[l.i]*=1-.47*l.crease*l.weight;return h}function i(c,h,d,l){const r=s.array,f=n.array;for(let u=0;u<4;u++){const w=h[u],m=w.foot,g=m.m.elements,p=No(.067,.002,m.pos.y-m.p.y),y=c.motion.paws[u].extend*p,x=p*(1-p)*4,M=p*(w.fore?1-c.lie*.51:1-.58*(c.sit+c.lie)),z=w.fore?c.motion.seatLoad*w.side*c.sit*p:0,T=.0022*M+.008*y-.004*(1-p)+.0024*z,A=w.fore?c.lie*No(-.17,-.62,w.side*g[8])*(1-c.sleep):0,S=.38*A*w.side,_=Math.cos(S)-1,v=Math.sin(S),{reach:k,press:b,curl:L}=w.knead;for(const E of a[u]){const P=E.i,I=P*3,D=P*4,B=E.weight,H=A*E.top*(.018*E.dome-.004*E.crease),q=B*E.x*(T+.003*A+.008*k+.004*b-.004*L),j=B*(E.y+H-.011*(1-p)*E.curl-.006*M-.0021*z+.002*y*E.dome-.013*x*E.roll+(.013*k-.018*L)*E.curl-.006*b),N=B*(E.z-.008*(1-p)*E.curl+.005*y*E.dome+(.019*k+.009*b-.026*L)*E.curl*E.bias),X=r[I]-m.pos.x,oe=r[I+2]-m.pos.z;d[D]=r[I]+=g[0]*q+g[4]*j+g[8]*N+B*(_*X+v*oe),d[D+1]=r[I+1]=la(-.714,r[I+1]+g[1]*q+g[5]*j+g[9]*N),d[D+2]=r[I+2]+=g[2]*q+g[6]*j+g[10]*N+B*(_*oe-v*X);const ee=E.tilt*B,ne=f[I]+g[0]*ee+B*(_*f[I]+v*f[I+2]),le=f[I+1]+g[1]*ee,se=f[I+2]+g[2]*ee+B*(_*f[I+2]-v*f[I]),Q=1/Math.sqrt(ne*ne+le*le+se*se+1e-14);d[D+l]=f[I]=ne*Q,d[D+l+1]=f[I+1]=le*Q,d[D+l+2]=f[I+2]=se*Q}}}return{toeOcclusion:e,articulate:i}}const{abs:Bt,exp:m0,max:g0,min:y0,sign:w0}=Math;function Y(t,o,s){const n=g0(0,y0(1,(s-t)/(o-t)));return n*n*(3-2*n)}const W=(t,o)=>m0(-((t/o)**2));function x0(t,o,s){const n=Bt(t),a=W(n-.018,.013)*W(o-.39,.01),e=.378+.009*Y(.004,.022,n),i=W(o-e,.009)*W(n,.033),c=W(o-.387-.23*n,.0064)*W(n-.02,.018),h=o-.379-.496*(n-.014)+.003*W(n-.014,.003),d=W(n-.015,.0063)*W(o-.38,.0054),l=W(h,.0019)*Y(.009,.014,n)*Y(.032,.021,n),r=W(n,.0019+.001*Y(.35,.396,o))*W(o-.364,.028),f=W(o-.413,.019)*W(t,.041),u=W(o-.382,.013)*W(n,.014),w=W(o-.371,.007)*W(n-.014,.007),m=.976-.018*(t/.032)**2+.0042*i+.0032*c+.0013*a-.0026*r+.0059*u-.0041*w,g=Y(.037,.025,n)*Y(.352,.374,o)*Y(.417,.397,o);return s+(m-s)*g-.0075*f-.007*d-.0039*l}function v0(t){for(let o=0;o<t.count;o++){const s=t.getX(o),n=t.getY(o),a=t.getZ(o);if(n<.22||a<.42)continue;const e=Bt(s),i=w0(s),c=Y(.076,.18,e)*Y(.488,.71,a),h=W(n-.414+.21*(a-.795),.057),d=W(n-.503,.071)*W(a-.761,.126),l=W(n-.364,.068)*W(a-.728,.103),r=W(n-.328,.046)*W(a-.708,.103),f=W(n-.544,.043)*W(a-.715,.094),u=c*(.014*h+.016*d+.015*l-.003*r+.001*f),w=W(e-.075,.074)*W(n-.522-.045*e,.034)*Y(.704,.84,a),m=W(e,.041)*W(n-.481,.047)*Y(.787,.854,a),g=W(e,.029)*W(n-.441,.031)*Y(.814,.917,a),p=W(e-.052,.033)*W(n-.366,.029)*Y(.86,.923,a),y=W(n-.401+.19*(e-.082),.017)*W(e-.093,.045)*Y(.784,.881,a),x=W(n-.31,.032)*Y(.108,.034,e)*Y(.79,.91,a),M=W(n-.333+.117*e,.008)*W(e-.045,.047)*Y(.86,.916,a),z=Y(.572,.726,n)*Y(.084,.148,e),T=W(e-.199,.038)*Y(.633,.712,n),A=W(a-.755,.083)*W(n-.58,.084)*Y(.13,.18,e),S=W(e-.087,.035)*W(n-.366,.042)*Y(.784,.875,a),_=W(n-.327,.08)*W(a-.763,.116)*Y(.082,.193,e);let v=s+i*(.009*S-.006*_-.004*c*h+u+.003*w+(-.002+.002*i)*z-.003*A),k=n+.002*_+.004*c*h+.003*w+.006*p+.005*x+(-.008+.003*i)*z+.002*T,b=a+.004*w-.006*m-.008*g+.001*p-.006*y-.005*x-.0021*M;if(b+=.012*S-.006*p+.0028*x+.011*c*h*Y(.671,.817,a)+.011*z,k>.506&&e>.083){const Xe=Y(.518,.624,k)*Y(.087,.155,e),vt=k-.592+.47*(e-.209)-.003*i,Ft=W(e-.214-.07*(k-.616),.014),uo=W(e-.188-.21*(k-.625),.039),to=W(vt,.0057)-.62*W(vt+.009,.0054),po=Y(.647,.693,b)*Y(.82,.741,b),Re=W(k-.581,.038)*Y(.17,.209,e),et=e-.148-.54*(k-.599),mt=W(et+.009,.013)*W(b-.747,.04);v+=i*(Xe*(.16*(e-.196)+.006*Ft-.006*mt)-.004*Re*to),b+=po*Y(.516,.565,k)*(.007*to*Ft-.011*uo*W(k-.595,.036)+.007*mt+.0028*Ft+.004*W(et-.025,.006)*W(k-.65,.037)),k+=.005*Xe-.009*Re+.002*i*Ft*Xe}const L=Y(.105,.193,e)*Y(.53,.702,a)*Y(.894,.815,a);v+=i*L*(-.012*W(n-.432,.054)+.003*W(n-.365,.048)),b-=.006*W(n-.431,.034)*W(e-.166,.047)*Y(.748,.814,a);const E=Y(.356,.293,n)*Y(.783,.875,a);if(b-=.011*E,k+=.005*E,b-=.005*W(n-.553,.068)*Y(.149,.051,e)*Y(.744,.856,a),a>.914&&e<.066&&n>.32&&n<.44&&(b=x0(v,k,b)),n<.445&&a>.766){const Xe=Math.hypot(v*1.09,b-.789),vt=.157+.016*W(n-.367,.033)-.019*W(n-.321,.021),uo=1+.85*(Y(.033,.081,e)*Y(.144,.102,e)*Y(.79,.881,a)*Y(.327,.351,n)*Y(.424,.373,n))*(vt/Xe-1);v*=uo,b=.789+(b-.789)*uo;const to=Bo(e),po=W(k-to,.005)*Y(.086,.049,e)*Y(.872,.925,a),Re=W(v,.004)*W(k-.355,.017)*Y(.909,.947,a);b-=.003*po+.0027*Re,b+=.002*W(e-.026,.021)*W(k-.348,.012)*Y(.907,.944,a),k+=.0028*W(k-.319,.018)*Y(.099,.031,e)*Y(.841,.914,a)}const P=Y(.813,.944,b),I=P*Y(.052,.024,e)*Y(.348,.384,k)*Y(.451,.413,k),D=W(k-.316,.03)*Y(.108,.031,e)*Y(.783,.907,b),B=W(k-.36,.041)*W(e-.061,.032)*Y(.806,.894,b);b+=.011*D-P*(.004+.009*Y(.331,.377,k))+.004*B,v=v*(1-.099*I)+i*.004*B;const H=W(k-.273,.055)*Y(.581,.708,b)*Y(.911,.81,b),q=Y(.751,.848,b)*Y(.12,.05,e)*W(k-.299,.025);k-=.001*H+.005*q,b+=.006*q+.004*H,v+=.007*i*H*Y(.038,.139,e);const j=Y(.062,.168,e)*Y(.573,.748,a)*W(n-.356,.072);v-=i*.003*j,b-=.004*j*Y(.68,.824,a);const N=W(e-.033,.026)*W(n-.366,.026)*Y(.886,.932,a);if(b+=.002*N,k+=.006*W(k-.336,.026)*W(e-.073,.046)*Y(.831,.921,b),b>.733&&k>.304&&k<.45){const Xe=Math.atan2(Bt(v),b-.762),vt=Y(.315,.536,Xe)*Y(1.59,1.235,Xe)*Y(.304,.344,k)*Y(.45,.4,k)*Y(.737,.824,b),Ft=Y(.245,1.17,Xe),uo=W(k-.368,.038),to=.16+.022*uo-.011*Y(.35,.321,k),po=.15+.042*Y(.326,.466,k),Re=to*(1-Ft)+po*Ft+.002*W(Xe-.61,.23)*uo,et=Math.hypot(v,b-.762),mt=.955*vt*(Re/et-1);v+=mt*v,b+=mt*(b-.762)}const X=Y(.024,.087,e)*Y(.174,.118,e)*W(k-.324,.035)*Y(.745,.873,b);k-=.005*X,b+=.006*X;const oe=Y(.792,.966,b)*Y(.122,.045,e);b+=oe*(.005*W(k-.305,.032)-.0038*W(k-.396,.038)),k-=.0036*W(k-.389,.038)*oe,v+=i*(.006*W(k-.369,.043)*W(b-.791,.058)-.004*W(k-.495,.06)*W(b-.747,.081))*Y(.088,.176,e),b+=.0055*W(k-.377,.053)*W(e-.125,.041)*Y(.744,.831,b);const ee=Y(.672,.746,k)*Y(.12,.183,e),ne=.221+.11*(k-.715);v+=i*(.303*(ne-Bt(v))-.003)*ee,k+=ee*(.006-.003*i+.006*W(e-.215,.024)),b-=ee*(.006+.28*(b-.75));const le=Y(.21,.266,n)*Y(.353,.29,k)*Y(.634,.801,b)*Y(.923,.844,b),se=W(k-.269-.15*e,.04)*le;b-=.012*se,v-=.008*i*se*Y(.017,.144,e);const Q=W(k-.311,.032)*Y(.795,.881,b)*Y(.139,.054,e);k-=.0035*Q,b+=.0024*Q,v+=i*.005*Q*Y(.023,.067,e);const F=W(e-.048,.036)*W(k-.36,.026)*Y(.85,.928,b),U=W(e-.09,.04)*W(k-.381,.03)*Y(.82,.905,b);b+=.0078*F-.0086*U,k+=.0026*F,v+=i*.003*F;const O=W(k-.405,.051)*Y(.087,.184,e)*Y(.625,.796,b);v+=i*.004*O;const $=Y(.789,.855,b)*Y(.411,.457,k)*Y(.599,.548,k),ae=.887-.37*(k-.48)+.005*W(k-.463,.03)+.009*W(k-.545,.034)-.009*(e/.071)**2;b+=(ae-b)*$*Y(.065,.021,e)*.78;const fe=Y(.127,.188,e)*Y(.533,.654,b)*Y(.831,.69,b),ue=W(k-.327+.15*(b-.728),.034);v+=i*fe*(.005*W(k-.39,.05)-.009*ue);const pe=Y(.215,.284,n)*Y(.357,.302,n)*Y(.658,.797,b)*Y(.92,.843,b);k-=.0038*pe,b-=.003*pe*W(k-.263,.033);const de=Y(.893,.954,b)*W(k-.387,.019)*W(v,.035);if(b+=.0135*de,b-=.0031*W(k-.358,.013)*Y(.887,.947,b)*Y(.085,.02,e),k>.513&&e>.095){const Xe=Bt(v),vt=k-.615,Ft=Y(.562,.605,b)*Y(.83,.747,b)*Y(.513,.572,k)*Y(.735,.698,k),uo=Ft*Y(.109,.156,Xe)*Y(.245,.224,Xe),to=.217+.124*vt+.005*W(vt+.011,.009),po=k-.594+.54*(Xe-.193)-.002*i-.002*Math.sin(76*Xe),Re=W(po,.0064)*Y(.143,.188,Xe),et=W(po+.011,.0045)*Y(.169,.197,Xe),mt=Xe-.167-.302*vt+.006*Math.sin(71*vt+1.5*i),mo=W(mt,.0067)*Y(.58,.627,k)*Y(.68,.639,k),_o=W(mt-.66*(k-.623),.0057)*W(k-.646,.029),Eo=W(Xe-.186-.15*vt,.027)*W(k-.581,.016);b+=uo*(.0091*Re-.0042*et-.0068*Eo+.0058*mo+.0039*_o),b+=Ft*Y(.178,.214,Xe)*(.008*W(Xe-to,.0068)-.004*W(Xe-to+.009,.006)),v+=i*Ft*Y(.115,.202,Xe)*(.005*Y(.638,.71,k)-.004*W(po+.009,.011))}if(b>.784&&k>.291&&k<.441){const Xe=Math.atan2(Bt(v),b-.767),vt=Y(.039,.42,Xe)*Y(1.28,.71,Xe),Ft=Y(.797,.878,b)*Y(.291,.32,k)*Y(.441,.399,k),uo=k-.362+.004*Math.sin(Xe*6.5),to=Math.hypot((Xe-.244)/.488,uo/.034),po=.0028*W(to,1.06)-.0022*W(to-1.12,.45),Re=.0017*W(k-.338-.019*Y(.46,.76,Xe),.008),et=(po-Re)*Ft*vt;v+=i*Math.sin(Xe)*et,b+=Math.cos(Xe)*et}const ie=Y(.107,.185,e)*Y(.533,.703,b)*Y(.91,.836,b),C=W(k-.368+.115*(b-.729),.082),te=W(k-.502,.058);v+=i*ie*(.008*te-.003*C),k+=.0037*C*ie;const G=Y(.603,.718,b)*Y(.904,.829,b)*Y(.148,.066,e);k+=.0058*G*Y(.539,.607,k)*W(v,.068),b+=.0045*Y(.815,.888,b)*W(k-.448,.03)*W(e-.026,.034);const J=Y(.528,.636,k)*Y(.07,.149,e)*Y(.53,.644,b),K=Y(.63,.708,k),me=W(k-.665,.052),ge=W(k-.602,.038),re=Bt(v)-.183-.255*(k-.61),ce=W(re,.037)*W(k-.619+.19*re,.044),xe=W(re-.048,.014),Se=W(re+.034,.013)*W(k-.638,.051),Pe=W(k-.606+.49*re-.004*i,.008)*W(re-.005,.035),Ie=Y(.541,.618,k)*Y(.598,.661,b),Fe=(.0049-.002*i)*K+.0097*me*Math.tanh((e-.192)/.044);v+=i*J*(Fe-.004*ge-.0027*xe+.0042*Se),b+=J*(.003*K-.009*me*Y(.192,.238,e))+Ie*(.008*Se+.011*xe-.021*ce+.009*Pe),k+=J*(.002*K+.0048*me*Y(.166,.213,e)-.0042*ge),k-=J*(.003+.005*i)*K;const He=Y(.617,.701,k)*Y(.206,.146,e);k+=.014*He*J,v-=i*.008*J*K*Y(.192,.251,e),k+=.006*Y(.511,.614,k)*W(e-.092,.054)*W(b-.692,.083);const be=Bt(v),ye=Y(.83,.923,b),he=k-Bo(be),Me=W(he-.023,.021)*Y(-.001,.009,he)*Y(.394,.375,k),Le=.0024*W(be-.041,.036)-.0053*W(be,.017)-.0034*W(be-.08,.035),Ce=Y(.001,-.024,he)*Y(.254,.305,k)*Y(.12,.035,be);b+=ye*(Me*Le-.0081*Ce),v+=i*ye*Me*(.0028*W(be-.037,.016)-.0031*W(be-.089,.018)),k+=ye*Me*.0058*W(be-.075,.021);const Oe=Y(.687,.787,b)*Y(.952,.876,b)*W(be-.135,.058);v+=i*.0098*Oe*W(k-.342,.054),b+=.009*Oe*W(k-.375,.069),b+=ye*W(be,.034)*(.0048*W(k-.372,.012)-.0053*W(k-.403,.015));const We=W(k-.554+.063*(be-.071),.059)*Y(.671,.811,b);b+=We*(.0042*W(be-.077,.064)-.001*W(be,.037)),b+=Y(.753,.878,b)*Y(.065,.02,be)*(.0092*W(k-.481,.04)+.0043*W(k-.423,.022));const Ze=Y(.718,.829,b)*Y(.983,.913,b)*Y(.143,.052,be);k-=.004*Ze*W(k-.294,.041),b+=.006*W(k-.313,.042)*Y(.763,.909,b)*Y(.117,.048,be);const Ue=Y(.056,.129,be)*Y(.578,.736,b),Ne=W(k-.339+.072*(b-.764),.052);k-=.009*Ne*Ue,b+=.009*Ne*Ue*Y(.65,.782,b)*Y(.934,.83,b);const rt=Y(.215,.289,k)*Y(.369,.317,k)*Y(.658,.808,b);k+=rt*(.002+.0015*W(be,.089)),b+=rt*(.0025*W(b-.823,.048)-.0041*Y(.85,.921,b));const ft=Y(.014,.053,be)*Y(.124,.065,be)*Y(.818,.913,b),Ke=W(k-.357-.075*be,.028)*ft;v+=i*.005*Ke,b-=.0067*Ke,b-=.0046*W(k-.354,.024)*Y(.896,.943,b)*Y(.012,.033,be);const qe=k-.304-.139*be,ut=Y(.7,.826,b)*Y(.921,.847,b)*Y(.214,.271,k),bt=Y(.331,.305,k)*Y(.146,.042,be),Ut=W(b-.916,.043)*W(k-.307,.024);k+=ut*(.011*W(qe+.028,.052)+.005*W(qe-.006,.041)),b-=ut*.012*W(qe+.046,.067),k-=bt*Ut*.0039,b+=bt*Ut*.0031,v-=i*Y(.09,.187,be)*W(b-.768,.099)*W(k-.354,.058)*.011;const gt=Y(.124,.207,be)*W(b-.682,.074),Lt=k+.28*(be-.189)+.002*i;v-=i*gt*(.023*W(Lt-.513,.057)+.004*W(Lt-.55,.049)),v+=i*gt*.003*W(Lt-.576,.018);const tt=Y(.112,.17,be)*Y(.612,.682,b)*Y(.812,.708,b);b+=tt*(.024*W(Lt-.538,.047)+.011*W(be-.158,.037)*W(Lt-.57,.035));const $e=Y(.128,.193,be)*Y(.59,.689,b)*Y(.796,.717,b);b+=$e*(.012*W(Lt-.558,.022)-.014*W(Lt-.59,.025)),k-=.009*$e*W(Lt-.558,.065)*Y(.157,.217,be);const dt=Y(.569,.757,k)*Y(.112,.215,be);if(v-=i*.012*dt,k+=.009*dt,b>.907&&k>.322&&k<.435){const Xe=Bt(v)*1.106,vt=Y(.91,.953,b)*Y(.423,.405,k)*Y(.347,.364,k),Ft=k-.3794-.32*(Xe-.014)+36e-5*i,uo=W(Xe-.015,.0053)*W(Ft,.00385),to=W(Xe-.019,.0103),po=W(Ft-.005,.0037)-.52*W(Ft,.00175);b+=vt*(.0029*to*po-.0056*uo+.0019*W(Ft+.0047,.0026)*W(Xe-.013,.0065)),b-=vt*.0011*W(Xe,.0017)*W(k-.376,.014);const Re=k-Bo(Bt(v)),et=Y(.9,.928,b)*Y(.078,.03,Xe)*Y(.36,.35,k);b+=et*(.0018*W(Re-.006,.0048)-.0019*W(Re,.003))}const xt=Y(.089,.19,Bt(v))*Y(.513,.693,b),nt=W(k-.379+.077*(b-.738),.069);v-=i*xt*(.014*nt+.003*W(k-.457,.04)),k+=xt*.006*W(k-.338,.046);const Gt=Y(.78,.904,b)*Y(.031,.062,Bt(v)),Ee=k-.365+.083*(Bt(v)-.065);b+=Gt*(.0023*W(Ee,.03)*W(Bt(v)-.062,.04)-.0024*W(Ee-.038,.019)*W(Bt(v)-.081,.044)),k-=.0045*Y(.328,.298,k)*Y(.782,.903,b)*Y(.1,.056,Bt(v));const ot=Bt(v),Xt=b-.734,_t=Math.atan2(ot,Xt),kt=Y(.366,.421,k),zt=Y(.39,.879,_t)*Y(2.71,1.94,_t),Ot=Y(.302,.352,k)*Y(.457+.048*zt,.398+.029*zt,k)*Y(.049,.125,ot)*Y(.561,.674,b),Lo=.192+.0032*kt-.051*Y(.419,.29,k)+.0052*W(k-.367,.036)*Y(.456,.421,k),$t=.197-.029*kt-.027*Y(.363,.297,k),ct=Math.hypot(ot/Lo,Xt/$t),st=.85*Ot*(1/Math.max(.5,ct)-1);v*=1+st,b+=Xt*st;const Do=k-.401-.28*(ot-.115)-.007*i,Ve=1-Y(.398,.435,k)*Y(.182,.146,ot),Uo=Y(.013,.099,ot)*Y(.224,.182,ot)*Y(.61,.78,b)*Ve,fo=W(Do,.029),bo=W(Do+.051,.032),Ge=W(Do+.093,.049),Qe=Y(.05,.189,ot);v+=i*Uo*Qe*(.0046*fo-.0039*bo-.003*Ge),b+=Uo*(.005*fo-.004*bo-.002*Ge)*(1-.73*Qe);const je=Y(.105,.171,ot)*Y(.604,.721,b)*Y(.838,.784,b),lt=k-.414+.133*(b-.774);v+=i*je*(.0071*W(lt,.052)-.005*W(lt-.082,.049));const qt=Y(.815,.892,b)*Y(.411,.436,k)*Y(.547,.493,k);b+=qt*.0078*W(ot,.023)*Y(.029,.014,ot);const pt=Y(.541,.649,k)*Y(.083,.156,Bt(v)),ht=Y(.671,.736,k)*Y(.105,.173,ot),Vt=Bt(v)-.179-.36*(k-.619),St=k-.586+.24*Vt-.003*i,ko=W(Vt,.029)*W(St-.004,.024),Wt=W(Vt-.049,.018),Mo=W(St,.0063)*Wt,Oo=W(St+.0094,.0084)*Wt,Qo=Y(.517,.554,k)*Y(.569,.674,b),qo=pt*(.134+.019*i);v+=i*(qo*(.689-b)+.014*pt-.074*ht*(ot-.209)+Qo*(.008*Oo-.007*Mo)),b+=qo*Vt+Qo*(.017*Oo-.012*Mo-.012*ko),k+=pt*(.006+.001*i)-.016*ht*Y(.219,.135,ot)+.003*Oo;const Pt=W(Bt(v)-.122,.056);k-=Y(.601,.682,k)*Y(.06,.119,Bt(v))*(.006+.024*Pt),v+=i*.01*ht,t.setXYZ(o,v,k,b)}}function b0(t){return $i(t,(o,s,n)=>{const a=(o[s+1]+o[n+1])*.5;if(a<.28||a>.425&&a<.538)return!1;const e=Math.abs(o[s]+o[n])*.5,i=(o[s+2]+o[n+2])*.5,c=a>.538&&e>.104&&i>.6,h=a<.425&&e<.104&&i>.867;return(c||h)&&Math.hypot(o[s]-o[n],o[s+1]-o[n+1],o[s+2]-o[n+2])>(c?.0048:e<.047?.0014:.003)})}function k0(t,o){const{position:s,normal:n,bindPoint:a}=t.attributes,e=a.array,i=s.count,c=t.index.array,h=new Int32Array(i),d=new Map,l=new Set,r=[],f=[];for(let F=0;F<i;F++){const U=F*3;if(t.attributes.coatSite.getX(F)<0){h[F]=U;continue}const O=Math.round(e[U]*1e5)+","+Math.round(e[U+1]*1e5)+","+Math.round(e[U+2]*1e5);d.has(O)||d.set(O,U),h[F]=d.get(O)}const u=Int32Array.from(c,F=>h[F]);for(let F=0;F<u.length;F++){const U=u[F],O=u[F%3===2?F-2:F+1],$=Math.min(U,O)*i*3+Math.max(U,O);if(l.has($)||U===O)continue;l.add($);const Z=Math.hypot(e[U]-e[O],e[U+1]-e[O+1],e[U+2]-e[O+2]);r.push(U,O),f.push(Z*1.27+6e-4)}const w=new Int32Array(r),m=new Float32Array(f),g=new Float32Array(i*3),p=new Float32Array(i*3);for(let F=0;F<m.length;F++){const U=(m[F]-6e-4)/1.27;g[w[2*F]]+=U,g[w[2*F+1]]+=U}function y(F){p.fill(0);for(let U=0;U<w.length;U+=2){const O=w[U],$=w[U+1],Z=F[O]-F[$],ae=F[O+1]-F[$+1],fe=F[O+2]-F[$+2],ue=Math.sqrt(Z*Z+ae*ae+fe*fe);p[O]+=ue,p[$]+=ue}}function x(){T.fill(0);for(let F=0;F<w.length;F+=2){const U=w[F],O=w[F+1];T[U]+=p[O],T[O]+=p[U]}}function M(F){y(F);for(let U=0;U<b.length;U++){const O=b[U];p[O]=v(.037,.285,1-p[O]/Math.max(.001,g[O]))}x();for(let U=0;U<b.length;U++){const O=b[U];p[O]=.4*p[O]+.6*T[O]/Math.max(1,A[O])}}const z=new Float32Array(i*3),T=new Float32Array(i*3),A=new Float32Array(i*3),S=new Float32Array(i),_=new Float32Array(i);for(const F of w)A[F]++;function v(F,U,O){const $=Math.max(0,Math.min(1,(O-F)/(U-F)));return $*$*(3-2*$)}for(let F=0;F<i;F++){const U=Math.abs(e[3*F]),O=e[3*F+1],$=e[3*F+2],Z=v(-.19,-.53,O),ae=v(.52,.74,$)*v(.13,.32,O),fe=v(-.485,-.566,$-.042*v(.005,.142,O))*v(.118,.07,U),ue=v(.904,.77,$)*v(.55,.43,O)*v(.118,.184,U),pe=v(.02,.5,$)*v(-.41,.01,O),de=v(-.53,-.26,$)*v(.48,.07,$),ie=v(-.29,-.01,$)*v(.37,.09,$),C=(.024+.021*de-.019*ie-.012*pe)*(1-Z)+.005*Z,te=v(-.343,-.463,$)*v(-.52,-.486,$)*v(-.292,-.104,O)*v(.176,.071,O),G=Math.exp(-(((U-.113)/.097)**2+((O+.021)/.156)**2)),J=Math.exp(-((U/.043)**2));S[F]=te*(.033*G-.02*J)+((C*(1-ae)+.007*ue*ae)*(1-fe)+.004*fe)*v(-.719,-.64,O),_[F]=.91*v(.236,.111,O)*v(-.156,-.022,O)*v(-.556,-.516,$)*v(-.399,-.483,$)*v(.171,.091,U)*v(.001,.045,e[3*F]),S[F]*=1-v(.472,.558,O)*v(.51,.651,$)}const k=[];for(let F=0;F<i;F++)h[F]===3*F&&k.push(F*3);const b=new Int32Array(k);function L(){for(let F=0;F<3;F++){T.fill(0);for(let U=0;U<w.length;U+=2){const O=w[U],$=w[U+1];T[O]+=z[$],T[O+1]+=z[$+1],T[O+2]+=z[$+2],T[$]+=z[O],T[$+1]+=z[O+1],T[$+2]+=z[O+2]}for(let U=0;U<b.length;U++){const O=b[U],$=A[O]*.68,Z=T[O]+$*z[O],ae=T[O+1]+$*z[O+1],fe=T[O+2]+$*z[O+2],ue=1/Math.sqrt(Z*Z+ae*ae+fe*fe+1e-20);z[O]=Z*ue,z[O+1]=ae*ue,z[O+2]=fe*ue}}}const E=[],P=new Map;for(const F of b){const U=e[F+1],O=e[F+2];if(U<-.707||U>.506||O<-.738||O>.771)continue;const $=v(-.63,-.543,U)*v(.24,.086,U),Z=$*v(.122,.325,O)*v(.716,.632,O),ae=v(.103,.184,Math.abs(e[F]))*v(-.279,-.103,U)*v(.26,.132,U)*v(-.182,-.012,O)*v(.431,.254,O),fe=$*v(.073,-.094,O)*v(-.536,-.44,O)+.106*v(-.738,-.642,O)*v(-.493,-.57,O),ue=v(.156,.264,U)*v(.506,.417,U)*v(.191,.39,O)*v(.693,.589,O),pe=v(-.063,.028,U)*v(.284,.174,U)*v(.427,.597,O)*v(.771,.709,O),de=$*v(-.557,-.425,O)*v(.718,.624,O)*v(-.521,-.347,U),ie=v(-.483,-.61,U)*v(-.707,-.657,U)*(O>.09?v(.54,.473,O):v(-.401,-.472,O));if(Z+fe+ue+pe+de+ie+ae>0){const C=[];P.set(F,C);const te=Z*v(-.074,-.184,U)*v(-.392,-.254,U)*v(.654,.502,O),G={k:F,ribs:ae,fore:Z,rear:fe,nape:ue,collar:pe,moving:de,cuff:ie,elbow:te,ring:C,mix:0};E.push(G)}}for(let F=0;F<w.length;F+=2){const U=w[F],O=w[F+1];P.get(U)?.push(O),P.get(O)?.push(U)}const I=na(s.array,E),D=[],B=[];for(const{k:F,cuff:U}of E){const O=Math.abs(e[F]),$=e[F+1],Z=e[F+2],ae=e[F]>0?1:-1;if(Z>.09){const fe=v(.291,.409,Z)*v(-.246,-.368,$)*v(-.634,-.578,$),ue=v(-.252,-.323,$)*v(-.432,-.341,$)*v(.409,.531,Z),pe=v(.103,.211,O)*v(.312,.478,Z)*v(.717,.568,Z)*v(.149,-.035,$)*v(-.251,-.124,$),de=v(.026,.126,O)*v(.278,.187,O)*v(.469,.626,Z)*v(.763,.693,Z),ie=v(.147,-.021,$)*v(-.234,-.104,$),C=v(.077,.203,O),te=v(-.17,-.256,$),G=v(-.46,-.32,$),J=v(.26,.433,Z),K=v(.237,.362,Z),me=v(.53,.396,Z),ge=v(-.034,-.152,$),re=v(-.292,-.218,$);(U||fe||ue||pe||de*ie||C*te*G*J||K*me*ge*re)&&D.push({k:F,x:O,side:ae,cuff:U,wrist:fe,fold:ue,drape:pe,roll:de,hinge:ie,crook:C,arm:te,pit:G,tip:J,chest:K,back:me,upper:ge,lower:re,elbow:v(-.531,-.373,$),lean:.057-.018*v(.522,.614,Z),reach:v(.52,.373,Z),taper:v(-.336,-.505,$)})}else{const fe=(1-t.attributes.coatSite.getX(F/3))*v(-.235,-.408,Z)*v(-.27,-.103,$)*v(.113,-.006,$),ue=v(-.001,-.16,Z)*v(-.56,-.461,Z)*v(.044,.175,O),pe=v(-.331,-.162,$)*v(.077,-.042,$),de=v(-.092,-.152,Z)*v(-.309,-.217,Z)*v(-.34,-.244,$)*v(-.066,-.134,$),ie=v(.051,.117,O)*v(.18,.128,O)*v(-.413,-.49,Z),C=v(.006,.049,O)*v(.139,.077,O)*v(-.082,-.267,Z)*v(-.529,-.44,Z),te=v(-.173,-.259,$)*v(-.424,-.343,$);(U||fe||ue||de||ie||C*te)&&B.push({k:F,x:O,side:ae,cuff:U,seat:fe,skirt:ue,glute:pe,lap:de,hollow:ie,inner:C,shin:te,edge:v(.25,.139,O),leg:v(-.391,-.244,$),knee:2*v(-.243,-.146,$)-1,rim:v(-.328,-.159,Z),hip:v(-.13,-.016,$)})}}function H(F,U){const O=v(.054,.582,U.lie+.74*U.stretch),$=re=>v(.523,.391,re.bones[0].pos.y-re.bones[2].pos.y),Z=Math.max(v(.054,.566,U.lie+U.sit),$(o[1]),$(o[3])),ae=v(.59,.996,U.lie+U.sit),fe=v(.19,.96,U.stretch),ue=v(.3,.96,U.sleep),pe=v(.008,.956,U.walk),de=v(.24,.76,U.sit)*(1-v(.895,.998,U.sit)),ie=v(.21,.78,U.crouch)*Math.max($(o[0]),$(o[2])),C=pe+v(.003,.218,U.motion.bow)+.687*de+ie,te=1-v(.016,.56,U.lie+U.stretch+U.motion.waking),G=te*v(.057,.615,U.sit),J=O||Z||C;for(const re of E){const ce=re.fore*O+re.rear*Z+re.nape*fe+re.collar*ue+re.moving*C+re.ribs*G+.58*re.cuff*ae+re.elbow*te;re.mix=J||re.elbow?.66*Math.min(1,ce):0}if(I(16),!O&&!Z)return;const K=v(.26,1,U.lie),me=v(.71,.995,U.lie)*(1-v(.024,.623,U.sleep))*(1-v(.006,.47,U.knead)),ge=.024*K+.141*fe*(1-fe);if(ge||ue)for(const re of D){const{k:ce,side:xe,x:Se}=re,Pe=v(-.457,-.665,F[ce+1]),Ie=re.cuff*K;F[ce+1]-=Ie*v(-.578,-.666,F[ce+1])*.038,F[ce]+=xe*Ie*(Se-.14)*.099;const Fe=v(-.552,-.662,F[ce+1]);F[ce+1]-=ge*re.fold;const He=K*re.drape,be=xe===U.motion.restSide;F[ce]+=xe*He*(be?.001:.022),F[ce+1]-=He*(be?.015:re.lean),be&&me&&(F[ce+1]-=.031*me*re.roll*re.hinge);const ye=K*re.crook*re.arm*re.pit*re.tip;F[ce]-=xe*ye*(be?.006:.008),F[ce+2]+=ye*.015*re.reach,F[ce+1]-=ye*.012,F[ce+1]-=.013*ue*re.chest*re.back*re.upper*re.lower,F[ce+1]-=Pe*(re.wrist*K*(.033*Fe+.026*re.elbow)),F[ce]+=xe*re.wrist*K*(Se-.138)*.26*re.taper}for(const re of B){const{k:ce,side:xe,x:Se,skirt:Pe}=re;if(ae||K||ue){const Fe=v(-.457,-.665,F[ce+1]),He=re.cuff*ae;F[ce+1]-=He*v(-.578,-.666,F[ce+1])*.045,F[ce]+=xe*He*(Se-.14)*.099;const be=o[xe>0?3:1].bones[2].pos,ye=v(.011,-.097,F[ce+2]-be.z);F[ce+1]-=Fe*(re.seat*ae*ye*re.edge*(.078-.038*K));const he=v(-.268,-.548,F[ce+1])*re.leg,Me=v(.008,.074,xe*(F[ce]-be.x)),Le=v(-.82,.68,xe*U.motion.settle),Ce=v(.085,.151,xe*(F[ce]-be.x));F[ce]+=(.016*K+.009*ue)*xe*re.glute*Pe*Me*re.rim,F[ce+1]-=he*ae*Pe*((.031+.039*Le)*K*Me+(.021+.061*K)*Ce);const Oe=v(.276,.377,xe*F[ce])*v(-.469,-.636,F[ce+1]);F[ce]-=xe*K*Oe*Pe*.021}F[ce+2]+=(.011*ue+.004*K)*re.lap*re.knee,F[ce+2]+=K*re.hollow*re.hip*.019;const Ie=v(.32,.85,xe*U.motion.settle);F[ce]+=xe*Z*(.036*(1-ae)+ae*(.012+.018*K+.022*Ie))*re.shin*re.inner}}const q=32,j=new Uint8Array(Math.ceil(m.length/q)),N=Array.from({length:i},()=>[]);for(let F=0;F<w.length;F++){const U=N[w[F]/3],O=Math.floor(F/(2*q));(!U.length||U[U.length-1]!==O)&&U.push(O)}const X=new Int32Array(i*3),oe=new Int32Array(w.length);for(let F=0,U=0;F<i;F++)X[F*3]=U,oe.set(N[F],U),X[F*3+1]=U+=N[F].length;function ee(F){j.fill(1);for(let U=0;U<6;U++){const O=U%2?-1:1;for(let $=O>0?0:j.length-1;$>=0&&$<j.length;$+=O){if(!j[$])continue;j[$]=0;const Z=$*q,ae=Math.min(m.length,Z+q);for(let fe=O>0?Z:ae-1;fe>=Z&&fe<ae;fe+=O){const ue=w[fe*2],pe=w[fe*2+1],de=F[ue]-F[pe],ie=F[ue+1]-F[pe+1],C=F[ue+2]-F[pe+2],te=de*de+ie*ie+C*C,G=m[fe];if(te<=G*G)continue;const J=.49*(1-G/Math.sqrt(te));F[ue]-=de*J,F[ue+1]-=ie*J,F[ue+2]-=C*J,F[pe]+=de*J,F[pe+1]+=ie*J,F[pe+2]+=C*J;for(let K=X[ue],me=X[ue+1];K<me;K++)j[oe[K]]=1;for(let K=X[pe],me=X[pe+1];K<me;K++)j[oe[K]]=1}}}}function ne(F){z.fill(0);for(let U=0;U<u.length;U+=3){const O=u[U],$=u[U+1],Z=u[U+2],ae=F[$]-F[O],fe=F[$+1]-F[O+1],ue=F[$+2]-F[O+2],pe=F[Z]-F[O],de=F[Z+1]-F[O+1],ie=F[Z+2]-F[O+2],C=fe*ie-ue*de,te=ue*pe-ae*ie,G=ae*de-fe*pe;z[O]+=C,z[O+1]+=te,z[O+2]+=G,z[$]+=C,z[$+1]+=te,z[$+2]+=G,z[Z]+=C,z[Z+1]+=te,z[Z+2]+=G}}function le(){for(let F=0;F<b.length;F++){const U=b[F],O=z[U],$=z[U+1],Z=z[U+2],ae=1/Math.sqrt(O*O+$*$+Z*Z+1e-20);z[U]=O*ae,z[U+1]=$*ae,z[U+2]=Z*ae}}function se(F,U){const O=v(.06,.51,U.sit+U.lie);for(let $=0;$<b.length;$++){const Z=b[$],ae=S[Z/3]*(1-O*_[Z/3])*(1-.53*p[Z]*v(.208,.015,e[Z+1]));F[Z]+=z[Z]*ae,F[Z+1]=Math.max(-.714,F[Z+1]+z[Z+1]*ae),F[Z+2]+=z[Z+2]*ae}}function Q(F,U,O,$){for(let Z=0;Z<i;Z++){const ae=Z*3,fe=h[Z],ue=Z*4;O[ue]=F[ae]=F[fe],O[ue+1]=F[ae+1]=F[fe+1],O[ue+2]=F[ae+2]=F[fe+2],O[ue+$+3]=p[fe],O[ue+$]=U[ae]=z[fe],O[ue+$+1]=U[ae+1]=z[fe+1],O[ue+$+2]=U[ae+2]=z[fe+2]}}return function(U,O,$,Z){const ae=s.array;ee(ae),H(ae,Z),$(),M(ae),ne(ae),le(),L(),se(ae,Z),Q(ae,n.array,U,O)}}function M0(t){const o=t.attributes.position,s=t.index.array,n=new Map,a=[],e=new Map,i=[];for(let h=0;h<o.count;h++){const d=o.getX(h),l=o.getY(h),r=o.getZ(h),f=[d,l,r].map(u=>Math.round(u*1e5)).join("/");if(!n.has(f)){n.set(f,h);const u=Math.hypot((d-.109)/.042,(l-.356)/.044,(r-.912)/.057);u<1&&(e.set(h,new Set),i.push([h,.59*Math.min(1,(1-u)*3.3)]))}a.push(n.get(f))}for(let h=0;h<s.length;h+=3)for(let d=0;d<3;d++){const l=a[s[h+d]],r=a[s[h+(d+1)%3]];e.get(l)?.add(r),e.get(r)?.add(l)}for(let h=0;h<26;h++){const d=o.array.slice();for(const[l,r]of i){const f=e.get(l);for(let u=0;u<3;u++){let w=0;for(const m of f)w+=d[3*m+u];o.array[3*l+u]+=r*(w/f.size-d[3*l+u])}}}for(let h=0;h<a.length;h++)e.has(a[h])&&o.copyAt(h,o,a[h]);const c=(h,d,l)=>{let r=Math.max(0,Math.min(1,(l-h)/(d-h)));return r*r*(3-2*r)};for(let h=0;h<o.count;h++){const d=o.getX(h),l=o.getY(h),r=o.getZ(h),f=Math.abs(d);if(l<-.12&&r>-.56){const j=r>.1,N=c(-.12,-.32,l)*c(-.632,-.544,l)*c(.016,.071,f)*c(.09,.21,Math.abs(r-.08)),X=j?.432+.055*c(-.182,-.491,l):-.282-.177*c(-.2,-.44,l),oe=d-Math.sign(d)*(j?.138:.143),ne=c(.085,.008,Math.abs(l-(j?-.514:-.435))),le=c(-.28,-.42,l)*c(-.614,-.551,l),se=c(-.213,-.294,l)*c(-.385,-.309,l),Q=c(-.504,-.568,l)*c(-.654,-.582,l),F=.095+.084*le-.047*ne-.058*se+.076*Q,O=c(.012,-.05,r-X)*(j?.007*se-.004*le:.014*ne-.009*le),$=c(.016,-.052,r-X)*Q;o.setXYZ(h,d-F*oe*N,l+.004*$,r-((F-.015)*(r-X)+O)*N+.005*$)}if(r<.495||l<.17)continue;const u=c(.495,.702,r)*c(.17,.295,l),w=c(.445,.31,l)*c(.028,.139,f),m=c(.894,.948,r)*c(.31,.373,l)*c(.53,.404,l),g=c(.51,.588,l)*c(.657,.577,l)*c(.163,.05,f)*c(.65,.81,r),p=c(.53,.687,l)*c(.07,.14,f),y=c(.351,.281,l)*c(.734,.894,r),x=c(.285,.411,l)*c(.475,.41,l)*c(.121,.192,f),M=c(.861,.918,r)*c(.46,.33,l),z=c(.092,.191,f)*c(.434,.324,l),T=c(.808,.921,r)*c(.106,.019,f)*c(.504,.413,l)*c(.338,.399,l),A=c(.424,.346,l)*c(.728,.903,r),S=f-.174-.21*(l-.611),_=.717+.605*(l-.615)-.41*S,k=c(-.044,-.001,r-_)*c(.091,.039,r-_)*c(.531,.59,l)*c(.717,.668,l)*c(.106,.157,f),b=Math.exp(-((S/.046)**2)),L=Math.exp(-(((S-.045+.12*(l-.613))/.012)**2)),E=l-.594+.24*S,P=Math.exp(-((E/.011)**2))+.6*Math.exp(-(((E-.03-.55*S)/.009)**2)),I=Math.exp(-(((S+.03-.16*(l-.61))/.009)**2)),D=Math.exp(-(((S-.005)/.026)**2+((E-.014)/.012)**2)),B=c(.071,.036,f)*c(.894,.929,r)*Math.exp(-(((l-.331+.118*f)/.005)**2)),H=Math.exp(-(((f-.046)/.035)**2+((l-.356-.17*f)/.022)**2))*c(.88,.924,r),q=k*(-.021*b+.015*L+.012*P+.015*I-.009*D)+.006*H-.0048*B;o.setXYZ(h,d*(1+u*(-.077*w-.091*z+.025*x+.034*p-.145*m)),l+.009*y+.017*p+.003*g+.004*m+.003*A,r+.007*m+.013*M-.001*y+.012*g-.012*p+.005*T+q)}v0(o),Tc(t)}const Te=(t=0,o=0,s=0)=>new it(t,o,s),{sin:ve,cos:Ye,PI:Qt,abs:ke,max:we,min:De,exp:Jt,sqrt:ts,hypot:lo}=Math,vn=Qt*2,Mt=t=>we(0,De(1,t)),ze=(t,o,s)=>t+(o-t)*s;function R(t,o,s){let n=Mt((s-t)/(o-t));return n*n*(3-2*n)}const Ki=-.711,si=Te(1),Fo=(t,o)=>t.applyAxisAngle(Te(0,1),o),zo=(t=0,o=0,s=0)=>new cs().setFromEuler(new pr(t,o,s,"YXZ")),Pn=(t,o,s)=>t.clone().lerp(o,s),z0=(t,o)=>new cs().setFromUnitVectors(t.clone().normalize(),o.clone().normalize()),_n=.113,So=18;function on(t){const o=new Dt,s=t.clone();return{p:t,m:o,pos:s,set(n,a=zo(),e=Te(1,1,1)){s.copy(n),o.compose(n,a,e);const i=o.elements;for(let c=0;c<3;c++)i[c+12]-=i[c]*t.x+i[c+4]*t.y+i[c+8]*t.z},link(n,a,e){const i=e.p.clone().sub(t),c=a.clone().sub(n),h=z0(i,c);this.set(n,h);const d=i.clone().normalize(),l=c.length()/i.length()-1,r=d.clone().applyQuaternion(h).multiplyScalar(l),f=new Dt().set(r.x*d.x,r.x*d.y,r.x*d.z,-r.x*d.dot(t),r.y*d.x,r.y*d.y,r.y*d.z,-r.y*d.dot(t),r.z*d.x,r.z*d.y,r.z*d.z,-r.z*d.dot(t),0,0,0,0);for(let u=0;u<16;u++)o.elements[u]+=f.elements[u]}}}function ai(t,{x:o,weight:s}){const n=(o-t.pos.x)*s;t.pos.x+=n,t.m.elements[12]+=n}function T0(t,o,s,n,a,e){const d=.587/t.lounge,l=Ye(t.lounge),r=ve(t.lounge),f={c:l,s:r,dx:d*(1-l)+-.206*r,dz:.381-d*r- -.206*l},u={},w=t.hindTurn||.823,m=t.hindTurn?.95*t.lounge/w:t.lounge,g=t.hindBrace?R(.055,.532,m):0,p=t.hindBrace?R(.561,.888,m):0,y=g&&.048*ve(Qt*g),x=p&&.047*ve(Qt*p),M=g&&w*R(.09,.91,g),z=p&&w*R(.09,.91,p);function T(v,k=t.lounge){if(v<=-.206&&k===t.lounge)return f;const b=k===t.lounge?d:.587/k;v=we(-.206,v);const L=(.381-v)/b;return u.c=Ye(L),u.s=ve(L),u.dx=b*(1-u.c)+v*u.s,u.dz=.381-b*u.s-v*u.c,u}const A=t.lounge*(.017+.023*t.tuckIn),S=(v,k)=>t.unweight*R(-.361,-.105,v)*R(.241,.067,v)*R(-.319,-.604,k)-A*R(-.458,-.165,v)*R(.372,.078,v)*R(-.561,-.074,k);function _(v){for(const D of o){const B=D.pos,H=D.m.elements,q=s.bones.includes(D)?-.206-1:B.z;if(q>=.381)continue;const j=t.hindBrace&&q>-.206-1&&D.p.z<.04?R(-.205,-.549,D.p.y):0,N=j&&D.p.x*t.hindBrace>0,X=j?ze(t.lounge,N?M:z,j):t.lounge;if(!X)continue;const{c:oe,s:ee,dx:ne,dz:le}=T(q,X),se=ze(S(q,B.y),N?y:x,j);B.set(oe*B.x-ee*B.z+ne,B.y+se,ee*B.x+oe*B.z+le);for(let Q=0;Q<16;Q+=4){const F=H[Q],U=H[Q+2];H[Q]=F*oe-U*ee,H[Q+2]=F*ee+U*oe}H[12]+=ne,H[13]+=se,H[14]+=le}if(!v)return;const{position:k,normal:b,coatSite:L,bindPoint:E}=n.attributes,P=k.array,I=b.array;for(let D=0;D<k.count;D++){const B=D*3,H=D*4,q=P[B],j=P[B+2],N=L.array[D*2]>0?-.206-1:j;if(N>=.381)continue;const X=t.hindBrace&&N>-.206-1&&E.array[B+2]<.04?R(-.205,-.549,E.array[B+1]):0,oe=X&&E.array[B]*t.hindBrace>0,ee=X?ze(t.lounge,oe?M:z,X):t.lounge;if(!ee)continue;const{c:ne,s:le,dx:se,dz:Q}=T(N,ee);a[H]=P[B]=ne*q-le*j+se,a[H+1]=P[B+1]+=ze(S(N,P[B+1]),oe?y:x,X),a[H+2]=P[B+2]=le*q+ne*j+Q;const F=1-q/(ee===t.lounge?d:.587/ee)*R(-.206,-.206+.117,N)*R(.381,.381-.117,N),U=I[B],O=I[B+2]/F,$=H+2*e;a[$+3]=1-F,a[H+e]=I[B]=ne*U-le*O,a[H+e+2]=I[B+2]=le*U+ne*O;const Z=a[$],ae=a[$+2]*F;a[$]=ne*Z-le*ae,a[$+2]=le*Z+ne*ae}}return{pelvis:f,apply:_}}function ii(t){const o=new wi([[-.427,.183],[-.552,.116],[-.584,-.018],[-.616,-.132],[-.686,-.257],[-.803,-.317],[-.877,-.306],[-.934,-.269]].map(([m,g])=>Te(0,g,m))),s=t??Array.from({length:So+1},(m,g)=>on(o.getPointAt(g/So))),n=s.map((m,g)=>o.getTangentAt(g/So)),a=()=>({value:0,velocity:0}),e=s.map(()=>({bend:a(),turn:a(),wrap:a()}));function i(m,g,p,y){f&&(m.value=g,m.velocity=0);const x=m.value-g,M=m.velocity+p*x,z=Jt(-p*y);return m.value=g+(x+M*y)*z,m.velocity=(m.velocity-M*p*y)*z,m.value}function c(m,g,p,y,x){let M=1/0,z=0;for(let A=0;A<So;A++){const S=s[A].p,_=s[A+1].p,v=_.clone().sub(S),k=Mt(m.clone().sub(S).dot(v)/v.lengthSq()),b=Pn(S,_,k),L=m.distanceToSquared(b);L<M&&(z=A+k,M=L)}y[2*x]=p,y[2*x+1]=z/So;const T=De(So-1,Math.floor(z));return g(s[T],p*(1-z+T)),g(s[T+1],p*(z-T)),Pn(n[T],n[T+1],z-T)}const h=a(),d=a(),l=a();let r=0,f=!0,u=-1;function w(m,g,p,y,x,M){M&&(f=!0,u=-1);const{sit:z,lie:T,sleep:A,walk:S,alert:_,pleasure:v,annoy:k,lift:b,yawRate:L}=g,E=g.defense?.kind==="warn"?g.defense:null,P=E?.response||0,I=E?.rear?(.68+.32*R(.52,2.1,ke(E.turn)))*(1-P)*R(0,.12,E.u)*R(1,.83,E.u):0,D=g.tailCue,B=D?D.flick:g.tailFlick,H=D?.18:1;r+=p*(1.55+1.45*S+1.9*k);const q=Mt(z+T),j=v*.32+b*.38,N=(g.meet?.tail||0)+(g.rubLift||0),X=(D?D.carry+.22*j-.32*D.low-.17*k:.26+S*.073+j+_*.087)-.39*g.crouch+.11*g.motion.arch+.214*g.motion.carry+(D&&N>0?.17:1)*N,oe=ze(Mt(X),.427,g.motion.raise)*(1-q),ee=R(.08,.814,g.crouch),ne=3.345+.159*Ye(.71*r),le=g.hunt?g.hunt.wind+.26*g.hunt.load-.38*g.hunt.stroke:0,se=we(-1.87,De(1.87,L)),Q=i(h,se,10.31,p),F=ke(Q)*.53,U=g.toy&&g.hunt,O=U?U.kind?g.strikeSide:Math.sign(U.line||0):0,$=i(d,-(O||0)*(.38+.48*Mt(le)),4.94,p),Z=i(l,(D?D.curl:R(.078,.74,ke(B))*(1-A))*q,16,p),ae=g.time-u,fe=ae<.423?R(0,.098,ae)*R(.423,.173,ae):0,ue=z>.72?7:fe||D?.roll?9:So+1,pe=vn*(g.motion.cycle-.28);let de=s[0].p.clone().applyMatrix4(m.m);const ie=Te(1),C=Te();for(let te=0;te<=So;te++){const G=te/So,J=e[te],K=R(.6-.14*g.motion.raise,1,G),me=1/(.022+.413*G*G*(1+.27*g.motion.waking)),ge=ze(q,i(J.wrap,q,me,p),.86),re=we(0,ge-q),ce=1-ge,xe=R(.015,.221,q-ge)*R(.411,.908,G),Se=H*(.14*ve(.93*r-G*3.7)+.071*Ye(.47*r-G*4.5)),Pe=.16*Ye(6.77*G+.35)-.113+.36*R(.73,1,G),Ie=-.32+oe*1.98+(.56-oe*.8)*Ye(5*G)-K*(.24+oe*1.34)+(1-R(.37,.83,oe))*Pe+Se*G+.27*S*(1-.74*K),Fe=.68+.061*g.crouch+.076*ve(.86*r-1.7*G),He=.022+.245*S+.57*oe-Fe*ve(ne*G)+.133*K+.45*Se*G,be=(.157*z-.365)*(1-R(.158,.424,G))-.154+.11*K-.46*z*(1-R(.045,.285,G));let ye=ze(ze(Ie,He,ee),be,ge)+H*(.1+.14*k)*ve(r-G*4)*G*(1-.8*q);ye-=(1.27-.37*g.motion.waking)*re*(.46+ve(Qt*G));const he=(D?D.side:.21)+g.motion.carry+H*.63*ve(r*.65-G*2)*(.32+G*.61);let Me=ze(he*(1-.42*ee)*(1-.47*F),.098+R(.035,.537+.023*z,G)*3.161+.312*K+.12*g.motion.settle*R(.45,.89,G)+.105*K*Ye(.739*r)*(1-A),ge);if(y&&(Me-=g.motion.lounge*R(.095,.755,G)*(.4+.42*K)),Me+=g.motion.shimmy*.29*(1-G),Me+=H*(.17*ve(r*1.3-G*3)*G*(1-.95*q)+K*.22*ve(r*2-G*5)*(1-A)*(1-.68*q)),ye+=H*(K*.12*ve(r*1.8)*(1-A)+k*.25*ve(r*3-5*G)),D){const tt=D.high*ce*(1-ee),$e=1.105+.71*R(.06,.61,G)+1.14*R(.575,.98,G);ye=ze(ye,$e,tt),Me+=tt*(.32*D.side+(D.side<0?-1:1)*.94*R(.23,.85,G));const dt=D.low*ce*(1-D.flight);ye=ze(ye,-.31-.65*ve(Qt*G)+.49*K,dt),Me=ze(Me,(D.side<0?-1:1)*(.27+1.67*R(.18,.97,G)),dt),ye=ze(ye,.12-.17*ve(Qt*G)+.33*K,ce*D.flight),Me*=1-.65*D.flight,Me+=ce*B*R(.42,.96,G),ye+=ce*(.78*D.curl*(1-.82*tt)+.21*B)*R(.48,.99,G),Me-=ge*R(.38,.85,G)*(.84*Z+.26*ke(B))}else Me+=K*B*(1-.8*A),ye+=K*.26*B;Me-=.13*re*ve(Qt*G);const Le=Ye(pe+.69-.92*G),Ce=ce*S*(1-.76*ee);Me+=ce*G*(.217+.287*G)*(se*.63+Q*.37)*(1-.51*ee)-.137*Ce*Le,Me+=ce*ee*$*(.11+.607*ve(2.39*G)),ye+=ce*ee*$*$*.37*K,ye+=.25*Ce*(Ye(4.88*G+.19*ve(.7*r))-.142*Le),ye+=ce*ee*le*(.59*K-.127*ve(Qt*G)),ye+=ce*(.36*g.motion.coil*K-.18*g.motion.burst*ve(Qt*G)+.25*g.motion.brake*(1-G));const Oe=g.motion.raise*(1-q)*Mt(1-1.11*re),We=Mt(Oe+1.374*(G-.48)*Oe*(1-Oe)),Ze=1.035+2.62*R(.014,.995,G)+.12*ve(r-.7*G);if(ye=ze(ye,Ze,We),ye-=1.48*K*re*ve(Qt*g.motion.raise)*(1-q),Me=ze(Me,.19*g.motion.lead+.22*ve(r-1.81*G)+.14*B,We),Me+=g.motion.lead*.39*ve(Qt*Oe)*G,g.meet?.hook&&(Me+=g.meet.hook*R(.33,.95,G)),x&&(ye=ze(ye,x.tail+(.325+x.curl)*G*G,x.focus),Me*=1-.86*x.focus),D){const tt=ce*(g.leap||g.deckTuck?0:1);if(ye=ze(ye,.79+.66*ve(2.46*G)-.24*K,tt*D.alarm),Me+=tt*D.lash*(.21+1.24*R(.05,.86,G)),I&&(Me-=E.side*tt*I*(.76+.52*R(.15,.8,G))),P){const $e=tt*P;ye=ze(ye,.23-1.13*R(.26,.88,G),.96*$e),Me-=E.side*$e*(.63+.24*R(.24,.87,G))}ye+=.92*Z*R(.52,.97,G)}const Ue=1-R(.008,.213,G);ye-=Ue*(.87*we(0,ye-.31)+.19*De(0,ye+.28)),Me*=1-.72*Ue*(1-q),ye+=.547*xe+.344*K*Z;const Ne=25-15*G;if(c0(g)){const tt=R(.14,.92,T),$e=-.54-.4*R(0,.18,G);ye=ze(ye,De(ye,$e),tt*(1-R(.3,.5,G))),Me-=.5*re*R(0,.62,T)*R(.2,.54,G)}const rt=i(J.bend,ye,Ne,p),ft=R(.061,.48,q-ge)*R(.12,.58,G),Ke=i(J.turn,Me,Ne*(1-.35*ft),p);C.set(ve(Ke)*Ye(rt),ve(rt),-Ye(Ke)*Ye(rt));const qe=te<2?.056:.084,ut=Ki+.069-.014*G-.004*q,bt=D?R(.41,.74,G)*R(.02,.48,Z):0,Ut=R(.63,.99,q)*R(.235,.45,G)*(1-bt);if(C.y=ze(C.y,De(C.y,we(-.5,(ut-de.y)/qe+.006)),Ut*(1-.92*K*Z)*(1-.977*xe)),G>.314&&de.z>-.667&&de.y<m.pos.y+.27){const tt=R(-.08,.35,de.z),$e=R(.073,-.324,de.z),dt=.319-.061*tt+q*(.034+.052*$e-.016*tt)+.029*g.motion.settle,xt=Math.sign(de.x||1),nt=R(-.667,-.555,de.z),Gt=De(.77,(dt-ke(de.x))/qe);C.x+=xt*nt*we(0,Gt-xt*C.x)}if(C.normalize(),y&&G>.625){const{c:tt,s:$e,dx:dt,dz:xt}=y,nt=dt+tt*de.x-$e*de.z,Gt=xt+$e*de.x+tt*de.z,Ee=tt*C.x-$e*C.z,ot=$e*C.x+tt*C.z,Xt=(.34-nt)/qe;let _t=Xt;for(let zt=1;zt<So-te;zt++)_t=we(_t,Xt/(1+zt)-.093*zt);const kt=_t-Ee;if(Gt>-.03&&kt>-.16&&ot>-.56){const zt=R(.08,.336,$e)*R(-.03,.17,Gt)*R(-.56,.11,ot),Et=lo(Ee,ot),Ot=kt>.16?kt:(kt+.16)**2/.64,Lo=Math.asin(we(-1,De(.72,(Ee+Ot)/we(.001,Et)))),$t=ze(Math.atan2(Ee,ot),Lo,zt);C.x=Et*(ve($t)*tt+Ye($t)*$e),C.z=Et*(Ye($t)*tt-ve($t)*$e)}}if(de.y<ut+.352){let tt=(ut-de.y)/qe;for(let xt=1;xt<=De(6,So-te);xt++){const nt=.01344*xt*(xt+1)*.5;tt=we(tt,(ut-.014*xt/So-de.y-nt)/(qe+.084*xt))}const $e=.29*(1-R(.57,.96,q)),dt=$e-ke(C.y-tt);if(dt>0&&(tt=we(tt,C.y)+dt*dt/(4*$e)),C.y<tt){C.y=De(1,tt);const xt=ts((1-C.y*C.y)/we(1e-5,C.x**2+C.z**2));C.x*=xt,C.z*=xt}}if(te>=ue){const tt=R(.72,.992,z)*(1-bt);if(C.y=ze(C.y,we(-.54,De(.54,(ut-de.y)/qe)),tt),te===10&&D?.roll&&!f&&ae>.65){const{x:dt,z:xt,vx:nt,vz:Gt}=D.roll,Ee=.112;let ot=de.x-dt-nt*Ee,Xt=de.z-xt-Gt*Ee,_t=de.y+.727;for(let kt=te;kt<So;kt++){const{value:zt,velocity:Et}=e[kt].turn,Ot=zt+Et*(kt===te?Ee:Ee+p),Lo=z>.72?0:e[kt].bend.value,$t=qe*Ye(Lo);if(ot+=ve(Ot)*$t,Xt-=Ye(Ot)*$t,_t+=qe*ve(Lo),kt>=13&&_t<.33&&ot*ot+Xt*Xt<(z>.72?.14:.174)**2){u=g.time;break}}}if(fe&&te>=9){const dt=R(7.35,10.2,te)*(1-.99*R(12,16,te))*fe;C.y=we(C.y,ze(De(.95,C.y+.455*dt),.692*dt,R(.62,.82,z)))}const $e=ts((1-C.y*C.y)/we(1e-10,C.x**2+C.z**2));C.x*=$e,C.z*=$e}g.tailBounds&&l0(g,de,C,qe,y),ie.addScaledVector(C,-ie.dot(C)).normalize();const gt=new Dt().makeBasis(si,si.clone().cross(n[te]),n[te].clone().negate()),Lt=new Dt().makeBasis(ie,ie.clone().cross(C),C.clone().negate());s[te].set(de,new cs().setFromRotationMatrix(Lt.multiply(gt.transpose()))),de.addScaledVector(C,qe)}f=!1}return{weight:c,update:w,bones:s}}const A0=4.008,S0=.537+_n,ha=.048,ri=.252,os=t=>R(.298,.987,t.sit);function Xs(t,o,s){const n=t*(o?.138:.143),a=s??(o?[[.47,.083],[.439,-.22],[.488,-.535],[.537,-.647]]:[[-.325,.068],[-.28,-.199],[-.469,-.435],[-.405,-.645]]).map(([j,N])=>on(Te(n,N,j))),[e,i,c,h]=a,d={reach:0,press:0,curl:0,release:0},l=h.p.clone(),r=h.p.clone(),f=h.p.clone(),u=Te(),w=Te(),m=Te(),g=Te();let p=0,y=0,x=!1,M=1,z=1,T=0,A=0,S=0,_=!1,v=!1,k=0,b=0,L=0,E=0,P=0,I=0,D=0;const B=j=>Math.atan2(ve(j),Ye(j));function H(j,N,X){const oe=R(o?-.145:-.093,o?-.298:-.3,j.y),ee=R(o?-.463:-.328,o?-.582:-.49,j.y),ne=R(-.558,-.646,j.y-.24*(j.z-(o?.537:-.405)));N(e,X*(1-oe)),N(i,X*(oe-ee)),N(c,X*(ee-ne)),N(h,X*ne)}function q(j,N,X,oe,ee,ne){const le=j.padLimit??4.008,se=o?_n:-_n,{walk:Q,lie:F,sit:U,stretch:O,step:$,heading:Z,pos:ae}=j;ne&&(v=_=!1,M=z=1,E=0,p=o&&j.mode==="sit"&&U>.8?1:0);const{cycle:fe,cadence:ue}=j.motion,pe=j.motion.gallop||0,de=(t===1?0:.5)+(o?.23+.226*pe:0),ie=(fe-de+2)%1,C=(o?.611:.599)-.041*j.motion.pivot-.024*R(.7,1.7,ke($))-.224*pe;let te=0;const G=h.p.clone();G.z+=se;const J=j.motion,K=J.paws[(t>0?2:0)+(o?0:1)],me=j.defense?.contact==="dash",ge=me||j.defense?.contact==="nudge",re=t===J.restSide?.465:0,ce=re&&p?.088*p*R(.451,.652,F)*R(.936,.652,F):0,xe=o?De(1,F+(J.wristFold??J.waking)+ce):F+U,Se=K.fromRest||0,Pe=R(re+.044,re+.485,xe),Ie=ze(Pe,1,Se),Fe=R(re,re+.529,xe),He=o?(1-Se)*Pe*(1-K.extend)+(K.remaining||0):Ie,be=o&&t===J.restSide?He:0;G.z+=t*(o?.026:-.029)*(1-Ie)*(o?1-K.extend:1),G.z+=K.z+(o?He*.298-.209*be:Ie*.454),o&&(G.x-=J.restSide*(.024*He+.061*be));const ye=o&&j.maddie&&!j.deckTuck,he=ye?0:R(.014,.687,j.sleep),Me=be*he,Le=o?He-be:0;G.z+=.158*Me+.042*(be-Me)-.032*Le;const Ce=o&&j.deckTuck||0;G.z-=Ce*(.218*Le+.112*be+.046*p*(1-Ie)),G.x-=t*(.024*Le+.026*Me),G.y+=be*.029*ve(Qt*he),G.x+=t*K.extend*(o?.027:0),G.y+=K.lift,G.x+=t*(o?.032*He:.031*Ie),G.y+=(o?.077*(1-Se):.061)*ve(Qt*Fe);const Oe=K.knead,We=Oe?.ahead||0,Ze=ye?R(.28,.652,J.waking):0,Ue=ye?R(.51,1,be)*(1-(Oe?.unfold??R(0,.81,We))):0,Ne=Ue*(1-Ze),rt=ye?Le*(1-We):0;if(ye&&(G.y+=.034*Ue*ve(Qt*Ze),G.z-=.112*Ne+.055*rt,G.z+=.086*be*We*(1-We),G.x-=t*(.014*Ne+.006*rt)),o){const Re=t===J.restSide,et=j.mode==="nap"||j.mode==="lie",mt=oe.foot.pos.y-oe.foot.p.y<.001,mo=!K.lift&&!K.extend&&h.pos.y-h.p.y<.001,_o=j.mode==="sit"&&(Re||oe.seated)&&U>(Re?.385:.667)&&mt&&mo;if(Ie===1&&!Se?p=j.mode==="sit"?1:0:_o||p&&(et||j.mode==="sit")?p=De(1,p+X/.176):!et&&j.mode!=="sit"&&U<(Re?.771:.992)&&(!me||!Re||mt||p<1)&&(p=we(0,p-X/(me?.134:.173))),p){const Eo=R(.087,.913,p)*(1-Ie);G.z-=(.205+(Re?.027:-.019))*Eo,G.x-=t*(Re?.015:.004)*Eo,G.y+=.062*ve(Qt*R(0,1,p))*(1-Ie)}Object.assign(d,Oe),G.x+=t*(.043*be-.019*Le)*We,G.y+=.064*Oe.lift-.004*d.press,G.z+=(.113+.104*be)*We}const ft=Re=>Fo(Re,Z).add(ae),Ke=Re=>(Re.x=we(-le,De(le,Re.x)),Re.z=we(-le,De(le,Re.z)),Re),qe=o&&j.toy&&j.hunt?.kind==="hook"&&t===-j.strikeSide&&(j.hunt.load||j.swat||j.pawLift||!J.gait&&!oe.gathered),ut=!j.leap&&!p&&(J.gait>0||qe&&v)&&Fe<(!o&&ge?.035:.017)&&J.reach<.018&&K.lift<1e-4;if(ne&&ut){const Re=C*.5-De(ie,C);G.z+=we(-.44,De(.44,$*Re/we(1,ue)))}if(!ut||!v){G.x=we(.061,De(.446,G.x*t))*t;const Re=Ye(Z),et=ve(Z),mt=(_o,Eo)=>ke(Eo)<.001?2:(le-Math.sign(Eo)*_o)/ke(Eo),mo=G.z>=0?1:-1;G.z=mo*De(ke(G.z),mt(ae.x+Re*G.x,mo*et),mt(ae.z-et*G.x,mo*Re))}if(v&&!ut&&(m.copy(_?g:l).sub(ae),Fo(m,-Z).sub(G),E=B(P-Z),x=o&&J.gatherPads,M=J.gatherPads&&!o&&t===J.lead?-1.16:0),!ut)l.copy(ft(G.clone())),P=Z,v=!1,_=!1;else if(!v){const Re=ft(G.clone());(ne||l.distanceToSquared(Re)>.008||l.y>h.p.y+.001)&&(l.copy(Ke(Re)),P=Z),l.y=h.p.y,v=!0}const bt=Fo(l.clone().sub(ae),-Z),gt=t*bt.x<-.016||t*bt.x>.385||bt.z<h.p.z+se-.393||ke(B(Z-P))>.485?De(.505,C):C,Lt=o?qe:(j.mode==="walk"||ge)&&xe>=.019,tt=!o&&j.defense?.contact==="nudge"&&ie>=.777&&$>1.12&&ke(j.yawRate)<.85&&bt.z<h.p.z+se&&1-ie>.106*ue&&oe.foot.pos.y-oe.foot.p.y<.001;if(ut&&ie>De(.48,C)&&(_||!Lt&&ie>=gt&&(ne||ie<.777||tt)&&J.gait>.395)){const Re=!_;Re&&(_=!0,y=0,k=ne?gt:we(gt,ie-X*ue),r.copy(l),I=P),qe&&(y+=X*we(0,6.82-ue/(1-k))),te=Mt((ie-k)/(1-k)+y),Re||j.mode==="play"||j.mode==="stretch"?S=j.targetStep:S+=we(-X*26,De(X*26,j.targetStep-S));const et=R(.33,1.25,ke(S)),mt=o&&t*j.yawRate<0&&!ee&&!j.meet&&!j.toy&&!j.elevation&&(j.mode==="walk"||j.mode==="sit")?R(.55,1.44,ke(j.yawRate))*R(.98,.44,ke($)):0,mo=(1-ie+(.485-.31*mt)*C)/ze(ue,we(1.34,j.pace),et),_o=R(.14,1.68,ke(j.yawRate))*(1-et*.53),Eo=ze($,S,.68-.48*J.turnOut),hs=Math.sign(J.bearing)*De(.69,ke(J.bearing)*1.06,mo*.82*we(ke(j.yawRate),1.28));let Zt=ze(we(-.68,De(.68,j.yawRate*De(mo,.52-.27*et))),hs,J.turnOut);if(o&&j.toy&&j.hunt){const Vo=j.toy.x-ae.x,On=j.toy.z-ae.z,Nn=B(Math.atan2(Vo,On)-Z);Zt=ze(Zt,Math.sign(Zt)*De(ke(Zt),we(0,Math.sign(Zt)*Nn)),R(1.65,1.19,lo(Vo,On)))}const pn=o&&j.meet?.rub&&j.meet.speed===0?R(.1,.42,ke(J.bearing)):0;pn&&(Zt=ze(Zt,Math.sign(J.bearing)*De(ke(J.bearing),.36),pn));const Fa=Eo*mo;u.copy(h.p),u.z+=se+t*(o?.026:-.029)*(1-Q),u.x*=1-.155*Q+.66*_o+(o?.166*J.turnOut:0),u.z-=t*Math.sign(j.yawRate)*_o*(o?.126-.048*mt:.095),Fo(u,Z+Zt).add(ae),u.x+=Fa*ve(Z+Zt*.5),u.z+=Fa*Ye(Z+Zt*.5);const fs=Re?1:R(.81,.32,te)*(1-Jt(-24*X)),kn=Fo(u.clone().sub(oe.planted),-Z-Zt),rr=R(o?.498:.385,o?.253:.155,ke(kn.z));if(kn.x+=t*De(.11+.31*R(1.67,.68,ke(j.yawRate)),we(0,.182-t*kn.x))*rr,Fo(kn,Z+Zt).add(oe.planted),pn){const Vo=t*J.bearing<0;u.set(t*.135,h.p.y,Vo?.435:.673),Fo(u,Z+Zt).add(ae),kn.lerp(u,pn)}if(f.lerp(kn,fs),o&&j.toy){const Vo=j.toy.x-f.x,On=j.toy.z-f.z,Nn=ve(Z+Zt),Us=Ye(Z+Zt),Oa=Vo*Nn+On*Us,Na=we(0,.29-Oa)*R(.402,.204,ke(Vo*Us-On*Nn))*R(-.45,-.17,Oa);f.x-=Nn*Na,f.z-=Us*Na}const ds=oe.planted,Ds=f.x-ds.x,Os=f.z-ds.z,Ia=ts(Ds*Ds+Os*Os),Pa=o?.244:.226;if(Ia<Pa){const Vo=Pa/we(1e-4,Ia)-1;f.x+=Ds*Vo,f.z+=Os*Vo}Ke(f),D+=B(Z+Zt-D)*fs;const Ca=r.distanceTo(f)+.073*ke(B(D-I)),cr=De(o?.124:.103,.022+Ca*.118)+.024*_o+.038*J.burst;b=ze(b,cr*R(.001,.008,Ca),fs);const us=R(.037,.957,te),ja=us+.22*us*(1-us)*(1-2*us);l.lerpVectors(r,f,ja);const jn=f.x-r.x,Dn=f.z-r.z,Ns=ds.x-r.x,Bs=ds.z-r.z,ps=Mt((Ns*jn+Bs*Dn)/we(1e-5,jn*jn+Dn*Dn)),Da=(Ns-ps*jn)**2+(Bs-ps*Dn)**2,lr=t*((ps*jn-Ns)*Ye(Z)-(ps*Dn-Bs)*ve(Z)),hr=De(.224,we(0,.227-lr))*R(.109,.049,Da);L=ze(L,hr,fs),b=we(b,.16*R(.061,.017,Da)),P=I+B(D-I)*ja}else _&&(l.copy(f),P=D,_=!1),te=0;const $e=ve(Qt*te)*(1.19-.42*te),dt=$e*R(.02,.113,b),xt=R(.009,.103,$e*b),nt=dt*R(.848,.447,te),Gt=R(.604,.795,te)*R(.97,.828,te)*R(.035,.089,b),Ee=ut?Fo(l.clone().sub(ae),-Z):G;if(!ut&&M<1&&(x&&j.mode==="stretch"?M=K.extend:M=De(1,M+X/.173),Ee.addScaledVector(m,1-R(.041,.946,M)),!x||j.mode!=="stretch")){const Re=J.gatherPads?.041*R(.002,.043,m.length()):.046*R(.011,.086,m.length());Ee.y+=Re*ve(Qt*we(0,M))*R(.118,.014,m.y)}if(Ee.y+=$e*b,Ee.x+=t*.018*$e*R(.007,.04,$e*b),$e){const Re=o?De(.218,we(0,.157-t*Ee.x))*R(.15,.68,j.crouch):0,et=De(we(L,Re),we(0,.339-t*Ee.x));Ee.x+=t*et*$e*$e*(1.82-.82*$e)*R(.006,.06,b)}const ot=ut?B(P-Z):E*(1-R(0,1,M));if(o&&j.toy&&te>0){const Re=Fo(j.toy.clone().sub(l),-Z),et=lo(Re.x,Re.z),mt=we(0,.225-et)*R(.001,.014,$e*b)/we(.001,et);Ee.x-=Re.x*mt,Ee.z-=Re.z*mt}ut&&_&&ft(g.copy(Ee));const Xt=o&&j.toy&&t===j.strikeSide&&(j.swat||j.pawLift);if(Xt)Ee.y=ze(Ee.y,h.p.y,j.swat)+j.pawLift,Ee.x=ze(Ee.x,j.reachX,j.swat),Ee.z=ze(Ee.z,j.reachZ,j.swat),w.copy(Ee),T=j.pawLift,A=j.swat,z=j.swat>.012||j.pawLift>.004?0:1;else if(z<1){z=De(1,z+X/.19);const Re=.047*ve(Qt*z)*R(.035,.23,Ee.distanceTo(w));Ee.lerp(w,1-R(0,1,z)),Ee.y+=Re}const _t=o&&(t===j.meet?.paw?.side?j.meet.paw:j.meet?.brace);if(_t){const{weight:Re,x:et,y:mt,z:mo}=_t;Ee.x=ze(Ee.x,et,Re),Ee.y=ze(Ee.y,mt-.727,Re),Ee.z=ze(Ee.z,mo,Re),_t.grip&&Object.assign(d,_t.grip)}const kt=ee?.pad?.(o,t);kt&&(Ee.x+=kt.x??0,Ee.y+=kt.y,Ee.z+=kt.z),o&&(J.frontPads??=[Te(),Te()],ft(J.frontPads[t>0?1:0].copy(Ee)));const zt=Xt?1:1-R(0,1,z),Et=zt*T,Ot=R(.15,1.21,j.crouch)*(1-Mt(F+O+J.waking)),Lo=o?R(.8,.05,Q+F+O+Ot+J.waking):0,$t=Ee.z-h.p.z-se,ct=e.p.clone().applyMatrix4(N.m);ct.x+=(Ee.x-n)*.31*Q*(o?1-.81*Ot:1);const st=R(.001,.119,ie)*R(.336,.153,ie),Do=R(.29,.521,ie)*R(.773,.553,ie);if(ct.y+=Q*((o?.024:.021)*Ye(vn*(ie-.35))-.021-.028*st+.021*Do),ct.z+=Q*($t*(o?.412:.22)+.026*ve(vn*(ie+.154))),ct.x+=t*(o?.014*F:.011*(F+U)+.023*J.burst*R(.31,.093,$t)),o){const Re=os(j),et=t*Re*J.seatLoad;ct.y-=Re*(ha+.0135+.011*J.offerChin)+.008*et,ct.x-=.021*Re*J.seatLoad,ct.z-=.022*Re*J.offerChin-.009*et,ct.y+=K.lift*.22+t*.025*J.shift+.35*Et,ct.z+=.056*K.extend+.049*zt*A+.042*nt,ct.y+=.031*dt+.028*Oe.lift-.012*d.release-.017*d.press,ct.z+=.04*We-.024*Ze*He}else ct.z-=.058*K.extend;const Ve=Ee.clone(),Uo=ze(Mt(F+U),Ie,.51),fo=ve(Qt*Ie),bo=o?0:R(.02,.632,xe)*(1-Ie),Ge=o?0:R(.926,.428,xe)*R(.077,.757,Ie);o?Ve.x+=t*(.011*He+.089*be-.008*Me):Ve.x+=.028*J.settle+t*(.045*fo-.008*(F+U));const Qe=(o?.612*xt*nt-.088*Gt:xt*dt*(.847-1.09*te))+(kt?.roll??0)+(_t?.flex??0),je=_t?.wrist??Qe*.619,lt=Mt(F+O+.69*J.waking);Ve.z+=o?ze(-.049*Ye(je)+.115*ve(je),-.153,lt):ze(-.08,-.258,Uo)-.048*F-.078*Q*$e,Ve.y+=o?ze(.124*Ye(je)+.049*ve(je),.015,lt):ze(.25,-.005,Uo);const qt=Q*(Do-.45*st);if(o)Ve.x+=t*(.031*(be-Me)+.023*Le),Ve.z+=.009*qt-.021*Ot*nt,Ve.z+=.052*be-.043*Me-.073*K.lift-.28*Et,Ve.z+=Ce*(.054*Le+.038*be),Ve.x+=t*(.016*Ne+.009*rt),Ve.z+=.11*Ne+.049*rt,Ve.y-=.023*Ot+.21*Et,Ve.x+=t*(.012*Ot+(.16-.21*R(.112,.317,t*Ee.x))*Et-.008*Lo),Ve.y+=.007*He-.007*Me-.009*Le,Ve.y-=.018*O+.022*F,Ve.z-=(.011+.045*be)*We,Ve.x+=t*(.017-.069*be)*We,Ve.y+=.026*d.curl-.003*d.release-.024*Oe.lift;else{const Re=os(j);Ve.x+=t*.024*Re,Ve.z+=.008*Re+.072*bo-.036*Ge,Ve.y+=.061*Ge+.003*bo,Ve.z+=.139*K.extend+.053*qt+.024*dt,Ve.y-=.022*K.extend+.021*st*Q+.025*dt}const pt=o?Q*R(.018,-.15,t*Ee.x)*R(.003,.069,$e*b):0;let ht=0;if(Q>.025){const Re=Fo(oe.planted.clone().sub(ae),-Z),et=Ee.z-Re.z,mt=R(.199,-.009,t*(Ee.x-Re.x))*R(.418,.244,ke(et))*R(.025,.46,Q);ht=mt*(R(-.158,.158,et)*2-1),o?(Ve.x+=t*(.043*mt+.071*pt+.097*Ot*R(.027,-.143,t*Ee.x)),Ve.z+=.039*ht):(Ve.x+=t*(.061*mt+.089*R(.067,-.131,t*Ee.x)*R(.025,.48,Q)),Ve.z+=.045*ht)}if(ee&&o){const Re=R(.628,.428,Ve.distanceTo(ct))*(ee.brace??ee.focus);ct.y+=.131*Re,ct.x+=t*.061*Re}const Vt=o?.367:.297,St=o?.356:.363,ko=Ve.clone().sub(ct),Wt=we(1e-4,ko.length()),Mo=Mt((Vt*Vt-St*St+Wt*Wt)/(2*Wt*Wt)),Oo=Vt*Vt-Mo*Mo*Wt*Wt,Qo=ts(.5*(Oo+ts(Oo*Oo+16e-6))),qo=Te(0,ko.z,-ko.y).normalize();if(qo.z<0&&!_t?.intercept&&qo.negate(),o){const Re=R(.17,.051,t*Ve.x),et=Q*R(.242,.478,$t)*R(.228,.083,t*Ee.x),mt=(.091+.097*R(.07,-.093,t*Ve.x)+.33*et)*Ot+(.39+1.27*Re)*Et;qo.applyAxisAngle(ko.clone().normalize(),t*mt)}const Pt=Pn(ct,Ve,Mo).addScaledVector(qo,Qo*(o?-1:1));Pt.x+=t*(.019*Lo+.03*pt);const Xe=Mt(F+(o?O+.68*J.waking:U)),vt=o?Te(n*(1.2+.159*F),-.611+.063*O,.276+.253*O+.2*O*K.z-.043*be+.052*Me):Te(n*1.17+.047*J.settle,-.322-.119*F+.017*J.settle*t,-.031+.088*U);if(!o){const Re=os(j),et=.58+.42*t*J.restSide;vt.x+=t*(.036+.031*et)*Re,vt.z+=(.083+.015*et)*Re,vt.y-=(.028+.015*et)*Re}if(vt.z+=se+.034*Le+.017*(be-Me),vt.z-=Ce*(.084*Le+.057*be),o){const Re=R(.11,.86,O)*R(.06,.58,$t);vt.lerp(Pn(ct,Ve,.487).add(Te(0,-.021,0)),Re)}if(Q>.001){const Re=R(.112,-.077,t*Ee.x);Pt.x+=t*Re*(o?.108:.079)*R(.011,.35,Q),Pt.z+=.041*ht}o&&(vt.z+=.069*We,vt.y+=.022*Oe.lift);const Ft=o?R(.371,.748,J.waking)*R(.001,.339,K.extend):0,uo=we(Se,Ft)*R(.026,.288,J.reach);if(Pt.lerp(vt,Xe*(1-.34*bo)*(1-uo)),Pt.y=we(Pt.y,-.61),bo){const Re=Pt.distanceTo(Ve);Pt.lerp(Ve,.86*bo*we(0,1-St/Re))}if(o&&Xe<1&&(Q||Ot||zt)){const Re=Pt.distanceTo(Ve),et=Pt.distanceTo(ct),mt=Ee.z-Pt.z,mo=Math.atan2(mt,Pt.y-Ee.y),_o=Math.atan2(Ee.z-Ve.z,Ve.y-Ee.y),Eo=R(.015,.27,Q+Ot+zt)*(1-Xe),hs=R(.107,.312,mt)*Eo*(.43+.19*R(.06,.29,$t)),Zt=_o+hs*we(0,De(1.32,mo)-_o),pn=lo(Ve.z-Ee.z,Ve.y-Ee.y);Ve.y=Ee.y+pn*Ye(Zt),Ve.z=Ee.z-pn*ve(Zt),hs&&(Pt.sub(Ve).setLength(Re).add(Ve),Pt.sub(ct).setLength(et).add(ct))}ye&&(Pt.z+=.067*Le*(1-.43*We)*(1-Ze)),o||(Pt.x+=t*.031*fo),e.link(ct,Pt,i),i.link(Pt,Ve,c),c.link(Ve,Ee,h);const to=1-We,po=.137*d.release-.074*d.reach+.019*d.press;h.set(Ee,zo(Qe+K.flex+.16*be*to+1.06*Et-.119*Me+po+.082*Ne,ot+t*(.05+Xe*.09)-J.restSide*(1.06*be-.197*Me-.3*Le)*to-t*(1.05*Ne+.35*rt),t*((.27*be-.09*Me-.169*Le)*to+.195*Ne)))}return{bones:a,weight:H,solve:q,side:t,fore:o,foot:h,planted:l,knead:d,get seated(){return p===1},get gathered(){return!v&&M===1&&z===1}}}function u1(t){const o=t.geometry,s=b0(o);M0(o);const n=mc(o),a=Bc(o),e=o.attributes.position.count,{articulate:i,toeOcclusion:c}=p0(o),h=C=>{const te=new Uint8Array(e).fill(246);return te.set(s(C)),c(te)},d=o.attributes.position,l=o.attributes.normal,r=d.clone(),f=l.clone(),u=d.count,w=ni(r.array),m=Te(),g=on(Te(0,.04,-.31)),p=on(Te(0,.04,.04)),y=on(Te(0,.04,.41)),x=on(Te(0,.24,.586)),M=on(Te(0,.417,.692)),z=[-1,1].map(C=>on(Te(.193*C,.613,.73))),T=[-1,1].map(C=>on(Te(.152*C,.686,.72))),A=[-1,1].flatMap(C=>[Xs(C,!0),Xs(C,!1)]),S=ii(),_=[g,p,y,x,M,...z,...T,...S.bones,...A.flatMap(C=>C.bones)],v=new Uint8Array(u*8),k=new Float32Array(u*8),b=new Uint8Array(u),L=new Float32Array(u*3),E=Te(),P=new Float32Array(u*2);for(let C=0;C<u;C++){const te=E.fromBufferAttribute(r,C),{x:G,y:J,z:K}=te,me=ke(G),ge=(gt,Lt)=>{if(Lt<1e-6)return;const tt=C*8+b[C]++;if(b[C]>8)throw Error("too many skeletal influences");v[tt]=_.indexOf(gt),k[tt]=Lt};let re=R(-.44,-.556,K)*R(.098,.056,me);J<-.22&&me>.06&&(re=0),K<-.558&&(re=1),re*=we(R(.046,.115,J),R(-.478,-.513,K));const ce=re?S.weight(te,ge,re,P,C):null;let xe=R(.12,-.265,J)*R(.065,.295,ke(K-.054))*R(.015,.13,me+R(-.25,-.36,J)*.095);J<-.36&&(xe=1),xe>0&&A[(G>0?2:0)+(K>.08?0:1)].weight(te,ge,xe*(1-re));const Se=(1-re)*(1-xe),Pe=R(.547,.76,K)*R(.44,.311,J),Ie=R(.273-.094*Pe,.416+.014*Pe,J+.64*(K-.611)),Fe=R(.043,.281,J+.67*(K-.585)),He=R(.51,.594,J+.23*(me-.126))*R(.068,.136,me),be=R(.02,.39,K),ye=R(.041,-.307,K),he=R(.521,.695,J+.103*(me-.161))*R(.056,.217,me-.14*(J-.616))*R(.834,.739,K-.6*(J-.605)),Me=R(.635,.734,J-.13*(me-.187)),Le=Ie*Se*he;ge(z[G>0?1:0],Le*(1-Me)),ge(T[G>0?1:0],Le*Me),ge(M,(1-he)*Ie*Se),ge(x,Fe*(1-Ie)*Se);const Ce=(1-Fe)*(1-Ie)*Se;ge(y,be*Ce),ge(g,ye*Ce),ge(p,(1-be-ye)*Ce);const Oe=R(.55,.83,K)*R(.16,.36,J),We=R(.24,.63,K)*R(.46,.12,J),Ze=Te(G*.32,-.34-.53*R(.25,-.15,J),-1);Ze.lerp(Te(.21*G,-1,-.24),We),Ze.lerp(Te(0,-1,.04),xe),Ze.lerp(Te(0,-.37,1),R(-.558,-.678,J));const Ue=Te(G*5.4,(J-.43)*6.8,-.36).normalize(),Ne=R(.41,.53,J);Ue.lerp(Te(G*3.8,Ne*1.23-.28,-.63),R(.39,.5,J));const rt=R(1.98,.96,lo((me-.086)/.043,(J-.468-.19*(me-.086))/.03))*R(.77,.858,K);Ue.lerp(Te(Math.sign(G)*.86,ze(-.47,.44,R(.43,.5,J)),-.55),rt);const ft=R(.837,.915,K)*R(.313,.35,J)*R(.412,.376,J);if(ft){const gt=R(.003,.053,me),Lt=R(.34,.383,J+.003*ve(414*G));Ue.lerp(Te(Math.sign(G)*(.42+.55*gt),-.71+.46*gt+.41*Lt,-.48),ft)}const Ke=R(.061,.134,me)*R(.323,.399,J)*R(.47,.419,J)*R(.71,.817,K);Ue.lerp(Te(Math.sign(G)*.88,.045+1.23*(me-.086),-.89),Ke),Ze.lerp(Ue,Oe);const qe=me-.19-.19*(J-.617);Ze.lerp(Te((.16-qe*6)*Math.sign(G),.9,-.24),He);const ut=Fi(G,J),bt=Pi(ut,J,K,f.getZ(C),Math.sign(G)*f.getX(C)),Ut=ve(103*(J+.39*ut)+.47*ve(G*113+26*J));if(Ze.lerp(Te(-Math.sign(G)*.95,.054+.287*Ut,.49+.12*Ut),R(.08,.61,bt)),He){const gt=Ii(G,J,K,f.getZ(C));Ze.lerp(Te(.89*Math.sign(G),-.286+.135*Ut,.104),R(.024,.58,gt))}if(K<-.423&&K>-.5){const gt=R(.087,.021,lo(G,J-.017));Ze.lerp(Te(G+.22*(J-.017),J-.017-.22*G,-.003).normalize(),gt)}ce&&Ze.lerp(ce,re),Ze.normalize().toArray(L,3*C)}o.setAttribute("bindPoint",r),a.paint(P),o.setAttribute("coatSite",new eo(P,2));const I=Gc(o,A),D=Zc(r.array,P),B=k0(o,A),H=qc(o,A),q=Xc(o,A),j=gc(r,n),N=Mc(t,n),X=.0068,oe=new Dt().makeTranslation(0,X,0),ee={m:new Dt},ne=[];for(let C=0;C<u;C++){const te=ke(r.getX(C)),G=r.getY(C),J=r.getZ(C),K=R(.451,.399,G)*R(.161,.068,te),me=R(.237,.298,G)*R(.731,.897,J),ge=P[2*C]<0?R(.011,.025,P[2*C+1]):1,re=R(.887,.949,J)*R(.053,.022,te),ce=R(.349,.397,G)*R(.445,.404,G),xe=R(.342,.36,G)*R(.382,.362,G)*R(.018,.006,te),Se=K*me*ge*(X+.0028*R(.325,.301,G)+re*(.0036*ce-.0037*xe));Se>0&&ne.push({k:3*C,amount:Se})}const le=Wa(o),se=Sc(o),Q=Yc(o,S),F=$c(o,M,g,p,y,A,S),U=512,O=Math.ceil(u/U),$=U*O*4,Z=new Float32Array($*4),ae=new Cn(Z,U,O*4,ka,Ln);function fe(C,te,G){const J=d.array,K=l.array,me=G.shape(C),ge=f.array,re=.172*we(0,C.jaw);for(let ce=0;ce<u;ce++){let xe=0,Se=0,Pe=0,Ie=0,Fe=0,He=0,be=0,ye=0,he=0,Me=0,Le=0,Ce=0;for(let rt=ce*8,ft=rt+b[ce];rt<ft;rt++){const Ke=_[v[rt]].m.elements,qe=k[rt];xe+=Ke[0]*qe,Se+=Ke[1]*qe,Pe+=Ke[2]*qe,Ie+=Ke[4]*qe,Fe+=Ke[5]*qe,He+=Ke[6]*qe,be+=Ke[8]*qe,ye+=Ke[9]*qe,he+=Ke[10]*qe,Me+=Ke[12]*qe,Le+=Ke[13]*qe,Ce+=Ke[14]*qe}const Oe=ce*3,We=ce*4;let Ze=me[Oe],Ue=me[Oe+1],Ne=me[Oe+2];if(j[ce]){const rt=re*j[ce],ft=Ue-.369,Ke=Ne-.766;Ue=.369+ft*Ye(rt)-Ke*ve(rt),Ne=.766+Ke*Ye(rt)+ft*ve(rt)}J[Oe]=Ze*xe+Ue*Ie+Ne*be+Me,J[Oe+1]=we(Ki-.006,Ze*Se+Ue*Fe+Ne*ye+Le),J[Oe+2]=Ze*Pe+Ue*He+Ne*he+Ce,Ze=ge[Oe],Ue=ge[Oe+1],Ne=ge[Oe+2],K[Oe]=Ze*xe+Ue*Ie+Ne*be,K[Oe+1]=Ze*Se+Ue*Fe+Ne*ye,K[Oe+2]=Ze*Pe+Ue*He+Ne*he,Ze=L[Oe],Ue=L[Oe+1],Ne=L[Oe+2],Z[We+2*$]=Ze*xe+Ue*Ie+Ne*be,Z[We+2*$+1]=Ze*Se+Ue*Fe+Ne*ye,Z[We+2*$+2]=Ze*Pe+Ue*He+Ne*he,Z[We+2*$+3]=0}H(C),I(C),q(C),C.meet?.press&&n0(J,C),G.brush.press(C),B(Z,$,()=>{C.maddie&&C.lie&&D(J,C.lie,C.motion),se(C,M),a.pose(C,M);const ce=M.m.elements;for(const{k:xe,amount:Se}of ne)J[xe]+=ce[4]*Se,J[xe+1]+=ce[5]*Se,J[xe+2]+=ce[6]*Se},C),ee.m.multiplyMatrices(M.m,oe),N(C,ee),i(C,A,Z,$),Q(C,Z,$),te?.apply(!0),F(Z),d.needsUpdate=l.needsUpdate=ae.needsUpdate=!0}o.boundingSphere=new vi(Te(),2.9);const ue={lastRoot:Te(),lastTime:void 0,shape:w,tail:S,brush:le};function pe(){const C={lastRoot:Te(),lastTime:void 0,shape:ni(r.array),legs:A.map(G=>Xs(G.side,G.fore,G.bones)),tail:ii(S.bones),brush:Wa(o)},te=A.map(G=>G.foot.p.clone());return{brush:C.brush,pose(G,J,K){for(let me=0;me<A.length;me++)A[me]=C.legs[me],A[me].foot.pos.copy(te[me]);de(G,J,K,C);for(let me=0;me<A.length;me++)te[me].copy(A[me].foot.pos)}}}function de(C,te,G=!0,J=ue){const{lastRoot:K,lastTime:me}=J,{time:ge,sit:re,lie:ce,sleep:xe,walk:Se,stretch:Pe,phase:Ie,breath:Fe,lift:He}=C,be=C.resident&&me!==void 0&&(ge-me>te+.05||ge<me||K.distanceToSquared(C.pos)>.25);if(be)for(const je of A)Fo(je.planted.copy(je.foot.p),C.heading).add(C.pos);J.lastTime=ge,K.copy(C.pos);const ye=C.leap?Qc(C.leap):C.defense?e0(C):C.litter?i0(C):C.meet?.hop?o0(C.meet.hop):C.meet?.body;m.setScalar(1.05+.114*R(2.3,.5,C.age??5));const he=C.motion,Me=Ie*vn,Le=Se*ve(Me)*.031,Ce=vn*(he.cycle-.52),Oe=vn*(he.cycle-.28),We=Se*(1-.45*R(1.4,2.7,he.cadence)),Ze=We*Ye(Ce),Ue=We*Ye(Oe),Ne=we(-1,De(1,C.yawRate*.475))*Se,rt=We*ve(Ce-.52),ft=.032*he.weight+.034*he.offset+(C.meet?.tilt||0),Ke=he.inspect*(.87+.13*ve(ge*14)),qe=he.listen*(1-.57*Se),ut=.088*(1-ce)*(1-Pe)*(1-he.waking),bt=Fe*.012,Ut=he.shimmy,gt=.086*he.drive-.058*he.draw+.063*he.burst-.033*he.coil+(C.meet?.thrust||0),Lt=.045*he.drive+.021*he.draw+.033*he.coil+.091*he.brake,tt=.045*he.burst-.074*he.coil-.012*he.brake,$e=he.restSide*os(C),dt=C.maddie&&he.hipLoad||0,xt=ye?.sideStep??0;g.set(Te(xt-.01*$e+.067*Ut+.034*Ue-.04*he.shift+.052*he.settle-ft*.52+.022*dt*he.restSide,.04+ut*(1-re)+.194*he.raise-.078*he.trail-.532*re-.54*ce-.019*dt-.113*C.crouch-.017*he.draw+tt+.018*We*Ye(2*Oe)+He*.115+(ye?.hipY??0),-.31-_n+re*.201+.076*ce-.036*he.raise-.089*he.trail+.038*he.follow-.026*he.burst-.029*he.coil+.042*he.brake+(ye?.hipZ??0)),zo((ye?.hipPitch??ye?.pitch??0)+.49*he.raise-.23*he.trail-re*.49+He*.116,-Le*1.5-.085*he.settle-.096*Ut-.019*$e,.014*$e+.092*he.settle-.92*ft-.126*Ut)),C.meet?.press&&ai(g,C.meet.press.hip);const nt=os(C),Gt=nt*R(.48,1.63,ke(C.yaw)),Ee=Gt*Math.sign(C.yaw),ot=he.seatLoad*nt,Xt=he.offerChin*nt,_t=.082*ot+.023*he.pressSide*nt,kt=.018*nt+.054*Xt+.027*ke(ot),zt=C.deckTuck||0,Et=C.maddie?R(.86,.998,ce)*(1-.64*xe):0,Ot=dt*(1-.64*xe),Lo=.04+ut+(ha-.019)*nt+bt-.453*ce-.036*xe*ce-.297*he.waking-.379*Pe-.023*he.brace+.024*he.arch-.086*Ke*(1-.24*nt)-.179*C.crouch+.014*We*Ye(2*Ce)-zt*(.036*nt+.013*ce)-.052*Ot,$t=.41+_n-ri*nt-.049*re-.001*ce-.092*Pe-.024*he.brace+.075*he.forward+.049*Ke-zt*(.031*nt+.072*ce);y.set(Te(xt+.039*Ze-.009*Ut+.055*he.shift+ft+.019*qe+.04*Ne+.017*he.rollIn+.029*he.leanOn+_t+.029*Ee+.028*Ot*he.restSide,Lo+(ye?.chestY??0)-Lt+.015*he.advance+.012*Xt-.023*ke(ot),$t+(ye?.chestZ??0)+gt+.029*he.advance+kt),zo((ye?.chestPitch??ye?.pitch??0)+.057*he.drive-.068*Xt-re*.38-.077*nt+Pe*.66-.12*he.arch,Le*1.4-.094*he.rollIn+.112*qe+.095*Ne+.033*Ut+.171*ot+.142*Ee,C.lean*.074-.153*ot-.059*he.rollIn-.082*he.shift-ft+.071*he.settle-.049*he.leanOn-.078*Ne+.061*rt),Te(1+Fe*.025,1+bt,1)),C.meet?.press&&ai(y,C.meet.press.chest);const ct=Pn(g.pos,y.pos,.48);ct.y+=ye?.arch??0,ct.y+=.066*re+.078*he.arch-.067*he.raise+.047*ce+.036*He+.028*dt+.045*C.crouch,ct.y+=.055*he.coil-.061*he.burst+.069*he.brake,ct.z-=.019*re+.014*nt,ct.y-=.032*nt,ct.x-=.049*he.settle+.031*ot+.011*$e+.029*dt*he.restSide,ct.y+=.012*nt,ct.z-=.013*nt,p.set(ct,zo((ye?.pitch??0)-.6*re+.08*nt+.73*Pe-.16*he.trail+.103*He,.062*Ee,0),Te(1+bt+.104*re+.051*nt+.104*ce,1+bt+.082*re+.047*nt+.187*ce,1.26-.205*re-.073*ce));const st=Te(.53*Le+.086*Ne+C.lean*.087+.058*he.shift+ft+.069*qe,.417+ut+.041*re-.564*ce-.362*he.waking-.598*he.bow-.145*Ke+.036*ke(he.interest)+.036*he.arch-.263*xe-.23*C.crouch+bt*.79-.024*Se+.022*Se*ve(2*Me)+C.chin*.055+C.nudge*.023,.692+_n-.102*re+.047*ce+.078*he.waking+.118*he.reach-.205*he.bow+.071*he.forward+.056*Ke-.045*ke(qe)+.031*xe+.042*C.crouch+C.nudge*.043),Do=nt-Gt;st.y+=(ha+.028)*nt-(.045-.022*he.interest)*Do,st.z-=nt*(ri+.046)-.042*Do,st.y-=.073*Et,st.z-=.062*Et,st.x+=.021*he.restSide*Et,st.y-=zt*(.112*nt+.036*ce),st.z-=zt*(.031*nt+.113*ce),st.x+=.009*he.leanOn+.86*_t+.075*Ee,st.z-=.13*Gt;const Ve=R(.052,.475,C.pitch)*Gt;st.x+=.06*Ve*Math.sign(C.yaw),st.y+=.024*Gt+.065*Ve,st.y-=.014*ke(ot),st.z+=.86*kt,st.z+=.014*he.advance,st.y-=.63*Lt+.009*he.follow,st.z+=.78*gt+.024*he.follow;const Uo=(C.drawBack||0)*(1-he.drive*.31)*(1-ce);st.z-=.065*Uo,st.y-=.021*Uo,he.leadReach&&(st.z+=.064*he.leadReach,st.y+=.032*he.leadReach);const fo=zo(C.pitch-(he.leadPitch||0)-C.chin*.19+.24*xe+.027*Pe+.039*Se*ve(Me*2-.48),C.yaw,-C.lean*.24+C.roll-.136*he.tilt);ye&&(st.x+=xt*.86,st.y+=ye.headY,st.z+=ye.headZ,fo.slerp(zo(ye.gaze),ye.focus*(1-(C.stationLook?.weight||0))));const bo=R(.42,.993,xe)*ce;if(st.x+=(C.maddie?-.019:.021)*he.restSide*bo,st.y-=(.009+.757*bt)*bo,st.z-=.023*bo,C.meet?.head){const{head:je,yaw:lt,pitch:qt}=C.meet,pt=C.stationLook?.weight||0,ht=zo(ze(qt,C.pitch,pt),ze(lt,C.yaw,pt),je.roll),Vt=Te(je.lateral,je.up,je.forward).multiply(m).applyQuaternion(ht);st.lerp(Te(je.x,je.y-.727,je.z).sub(Vt),je.weight),fo.slerp(ht,je.weight)}M.set(st,fo,m),ce&&(he.muzzle??=Te(),Fo(he.muzzle.set(0,.344+X,.849).applyMatrix4(M.m),C.heading).add(C.pos),he.muzzle.y+=t.parent?.position.y??.727);const Ge=zo(C.pitch*.35+.24*xe+.58*Pe-.18*re,C.yaw*.41+.092*Ee,-C.lean*.11+.39*C.roll);ye&&Ge.slerp(zo(.61*ye.pitch+.39*ye.gaze),ye.focus),x.set(Pn(y.pos,st,.54),Ge);for(let je=0;je<2;je++){const lt=z[je],qt=T[je],pt=je?1:-1,ht=C.ears[je],{swivel:Vt,fold:St,bend:ko}=typeof ht=="number"?{swivel:.81*ht,fold:ht,bend:0}:ht,Wt=we(0,pt*(he.leadEar||0)),Mo=fo.clone().multiply(zo(-.068*Vt-.198*St+.083*Wt,pt*(Vt+.159*Wt),pt*(.12*Vt-.61*St+.074*Wt)));if(C.maddie){const Oo=R(.51,.14,St)*(1-(ye?.fold||0)),Qo=Mt(we(C.chin,C.nudge,.73*C.soften*R(.04,.34,C.pleasure))),qo=pt*we(-1,De(1,.68*C.yaw+.32*he.listen)),Pt=R(.22,-.94,qo),Xe=Oo*Mt(.13+.83*Pt+.46*Qo+.31*pt*C.lean)*(1-.58*Wt),vt=Xe*(1-.54*Qo)*(.447-.54*Vt),Ft=Oo*R(.11,.89,qo)*(1-.83*Qo);Mo.multiply(zo(-.16*Xe+.046*Oo,pt*(.31*Xe+vt-.405*Ft),-pt*Xe*(.355+.055*Qo)))}ye?.fold&&Mo.multiply(zo(-.236*ye.fold,pt*.61*ye.fold,-pt*.56*ye.fold)),lt.set(lt.p.clone().applyMatrix4(M.m),Mo,m),qt.set(qt.p.clone().applyMatrix4(lt.m),Mo.multiply(zo(-ko*.88-.068*St,0,-pt*(ko+.131*St))),m)}for(const[je,lt]of A.entries())lt.solve(C,lt.fore?y:g,te,A[je^2],ye,be);const Qe=ce&&he.lounge?T0(he,_,S,o,Z,$):null;J.tail.update(g,C,te,Qe?.pelvis,ye,be),G?fe(C,Qe,J):(Q(C),Qe?.apply(!1))}function ie(C){const{a:te,b:G,c:J}=C.face,K=t.worldToLocal(C.point.clone()),me=Te();ur.getBarycoord(K,Te().fromBufferAttribute(d,te),Te().fromBufferAttribute(d,G),Te().fromBufferAttribute(d,J),me);const ge=ce=>Te().fromBufferAttribute(ce,te).multiplyScalar(me.x).addScaledVector(Te().fromBufferAttribute(ce,G),me.y).addScaledVector(Te().fromBufferAttribute(ce,J),me.z),re=me.x*P[2*te]+me.y*P[2*G]+me.z*P[2*J];return{point:K,rest:ge(r),tail:re>.5,current:()=>ge(d),normal:()=>ge(l).normalize()}}return{resident:pe,surface:o,brush:le,lips:n,toeOcclusion:h,texture:ae,rows:O,pose:de,legs:A,tail:S,head:M,hip:g,chest:y,bindHit:ie,rest:r,normal:f,strand:L}}const $s=new WeakMap,fa=144;function R0(t,o){if($s.has(t))return $s.get(t);const s=[],n=new Int32Array(o.count);for(let a=0;a<t.count;a+=fa){const e=Math.min(a+fa,t.count),i=[];for(let c=a;c<e;c++){const h=t.getX(c);n[h]!==a+1&&(n[h]=a+1,i.push(h))}s.push({start:a,vertices:i})}return $s.set(t,s),s}const Ws=new WeakMap;function L0({coatSite:t,bindPoint:o}){if(Ws.has(t))return Ws.get(t);const s=[[],[]],n=[];for(let e=0;e<t.count;e++)t.getX(e)===-2&&s[o.getX(e)>0?1:0].push(e);for(const[e,i]of s.entries()){const c=i.length,h=(d,l,r)=>e?n.push(d,l,r):n.push(d,r,l);for(let d=0;d<c/2;d++){const l=i[d],r=i[d+1],f=i[c-d-1],u=i[(c-d)%c];r!==f&&h(l,r,f),l!==u&&h(l,f,u)}}const a=new gr(n,1);return Ws.set(t,a),a}function p1(t){const{index:o,attributes:s,boundingSphere:n}=t.geometry,a=s.position,e=R0(o,a).map(({start:f,vertices:u})=>({start:f,vertices:u,box:new Ma})),i=new Co().setIndex(o);i.attributes=s,i.boundingSphere=n;const c=new ho(i,t.material),h=new mr,d=new Dt,l=new it;let r=-1;return(f,u=!1)=>{if(!f.layers.test(t.layers))return;if(r!==a.version){for(const{vertices:g,box:p}of e){p.makeEmpty();for(let y=0;y<g.length;y++)p.expandByPoint(l.fromBufferAttribute(a,g[y]));p.expandByScalar(1e-8)}r=a.version}c.matrixWorld.copy(t.matrixWorld),c.material=t.material,h.copy(f.ray).applyMatrix4(d.copy(t.matrixWorld).invert());const w=[];for(const{start:g,box:p}of e)h.intersectsBox(p)&&(i.setDrawRange(g,fa),c.raycast(f,w));if(u&&(i.setIndex(L0(s)),i.setDrawRange(0,i.index.count),c.raycast(f,w),i.setIndex(o)),!w.length)return;const m=w.sort((g,p)=>g.distance-p.distance)[0];return m.object=t,m}}function m1(t){const o=new wr(t,t,bi);return o.minFilter=o.magFilter=Yt,o.compareFunction=xr,new vo(t,t,{depthTexture:o,minFilter:ro,magFilter:ro})}function g1(t){const{sun:o,walls:s}=t,n=t.openings.filter(l=>l.kind==="door"),a=s.filter(l=>l.outer&&l.kind!=="overhead"&&l.kind!=="wall").map(l=>{const{low:r,top:f}=yr(l.kind,l.vertical?l.z1-l.z0:l.x1-l.x0),u=l.vertical?l.z1-l.z0:l.x1-l.x0;return{w:l,low:r,top:f,area:u*(f-r),x:(l.x0+l.x1)*.5,z:(l.z0+l.z1)*.5}}),e=o.position.clone().sub(o.target.position).normalize(),i={sunDepth:{value:null},sunMatrix:{value:o.shadow.matrix},litRoom:{value:0},key:{value:e}};function c(l,r,f){const u=r-l.x,w=f-l.z;for(const m of s){const g=m.vertical?((m.x0+m.x1)*.5-l.x)/u:((m.z0+m.z1)*.5-l.z)/w;if(!(g>0&&g<1-1e-6))continue;const p=m.vertical?l.z+w*g:l.x+u*g;if(m.vertical?p>=m.z0&&p<=m.z1:p>=m.x0&&p<=m.x1)return!1}return!0}function h(l,r,f){const u=l.vertical?f.x:f.z,w=(l.vertical?(l.x0+l.x1)*.5-r.x:(l.z0+l.z1)*.5-r.z)/u;if(!(w>0))return-1;const m=l.vertical?r.z+w*f.z:r.x+w*f.x;return(l.vertical?m>l.z0&&m<l.z1:m>l.x0&&m<l.x1)?w:-1}function d(){const l=new it(0,1,0),r=new it,f=new it,u={value:0},w={...i,skyAxis:{value:l},skyWeight:u};let m=-1/0,g=0;function p(y,x){if(x-m<.033&&x>=m)return g;const M=m>x?1:1-Math.exp(-12*(x-m));m=x;let z=0,T=0;r.set(0,1e-4,0);for(const{w:A,low:S,top:_,area:v,x:k,z:b}of a){f.set(k-y.x,(S+_)*.5-y.y,b-y.z);const L=f.length();if(L>31)continue;const E=Math.abs(A.vertical?f.x:f.z)/L;if(E<.02)continue;const P=h(A,y,e);if(P>0){const D=y.y+P*e.y;D>S&&D<_&&c(y,y.x+P*e.x,y.z+P*e.z)&&!n.some(B=>{const H=h(B,y,e);return H>0&&H<P&&y.y+H*e.y>vr})&&(T=1)}if(!c(y,k,b))continue;const I=E*v/(L*L+.24*v);z+=I,r.addScaledVector(f,I/L)}return l.lerp(r.normalize(),M).normalize(),u.value+=(Math.min(1.15,z*.69)-u.value)*M,g+=(T-g)*M,g}return{uniforms:w,update:p}}return{uniforms:i,daylight:d,refresh(){i.sunDepth.value=o.shadow.map?.depthTexture,i.litRoom.value=+!!i.sunDepth.value}}}const Qi=`
uniform vec3 key,skyAxis;
uniform float skyWeight;
uniform sampler2DShadow sunDepth;
uniform mat4 sunMatrix;
uniform float litRoom;
float sunlight(vec3 wp){
 vec4 c=sunMatrix*vec4(wp,1.);
 if(litRoom<.5||min(c.x,c.y)<0.||max(c.x,c.y)>1.)return .34;
 return texture(sunDepth,vec3(c.xy,c.z-.00083));
}
`,go=768;function _0(t,o,s){const n=new jo,a=new br,e=new bn(s.z/-s.x,s.y/-s.x),i=new Map,c=new Ma;for(const m of o){if(!m.castShadow||m.material.transparent)continue;m.updateWorldMatrix(!0,!1);const g=m.geometry;if(g.boundingBox||g.computeBoundingBox(),c.copy(g.boundingBox).applyMatrix4(m.matrixWorld),c.min.x>-4.05||c.max.y<.1)continue;const p=m.material.alphaTest>0?m.material.map:null;i.has(p)||i.set(p,new jt({uniforms:{slope:{value:e},mask:{value:p}},side:Po,toneMapped:!1,depthWrite:!1,depthTest:!1,vertexShader:`
     uniform vec2 slope;
     varying vec3 surface;
     void main(){
      vec3 wp=(modelMatrix*vec4(position,1.)).xyz;
      vec2 pane=wp.zy+(wp.x+7.96)*slope;
      surface=vec3(uv,wp.x);
      gl_Position=vec4((pane-vec2(0.,5.))*.2,0.,1.);
     }`,fragmentShader:`
     uniform sampler2D mask;
     varying vec3 surface;
     void main(){
      if(surface.z> -4.05)discard;
      ${p?"if(texture2D(mask,surface.xy).a<.42)discard;":""}
      gl_FragColor=vec4(0.,0.,0.,1.);
     }`}));const y=new ho(g,i.get(p));y.matrix.copy(m.matrixWorld),y.matrixAutoUpdate=!1,y.frustumCulled=!1,n.add(y)}const h=new vo(go,go,{depthBuffer:!1}),d=new Uint8Array(go*go*4),l=t.getRenderTarget();n.background=new Ao(16777215);try{t.setRenderTarget(h),t.render(n,a),t.readRenderTargetPixels(h,0,0,go,go,d)}finally{t.setRenderTarget(l),h.dispose();for(const m of i.values())m.dispose()}const r=new Uint8Array(go*go),f=new Uint8Array(r.length);for(let m=0;m<r.length;m++)r[m]=d[m*4];const u=(m,g,p)=>{for(let y=0;y<go;y++){let x=0;const M=y*go;for(let z=-p;z<go;z++)x+=m[M+Math.min(go-1,z+p)],z>p&&(x-=m[M+z-p-1]),z>=0&&(g[y+z*go]=Math.round(x/(p+1+Math.min(z,p))))}};for(const m of[7,8,8])u(r,f,m),u(f,r,m+3);const w=new Cn(r,go,go,Is);return w.minFilter=w.magFilter=Yt,w.needsUpdate=!0,w}function ci(t,o,s){const{width:n,height:a,data:e}=t.image,i=Math.min(n-1.001,Math.max(0,n*o-.5)),c=Math.min(a-1.001,Math.max(0,a*s-.5)),h=Math.floor(c)*n+Math.floor(i),d=l=>Wo.lerp(e[l],e[l+1],i%1);return Wo.lerp(d(h),d(h+n),c%1)/255}function E0(t,o){const s=t.windowMap.value;if(!s)return 1;const n=o.z-(o.x+7.96)*2.21/8,a=o.y+(o.x+7.96)*6.26/8,e=(n+5)*.1,i=a*.1,c=t.canopyShift.value,h=ci(t.canopyMap.value,e+.1*c.x*(.92+.13*n),i+.1*c.y*(.92+.13*a));return ci(s,e,i)*(1-.94*h)}function y1(t,o,s,n){const a=new vo(512,512,{type:wo,generateMipmaps:!0,minFilter:dn,magFilter:Yt}),e=new sn(-7,7,7,-7,.01,3);return e.position.y=2,e.up.set(0,0,-1),e.lookAt(0,0,0),e.layers.set(7),t.traverse(i=>{(i.isLight||i.material===o||i.material===s)&&i.layers.enable(7)}),{texture:a.texture,update(i){const c=i.getRenderTarget();try{n.update(i),i.setRenderTarget(a),i.render(t,e)}finally{i.setRenderTarget(c)}}}}const F0=`
 uniform sampler2D floorMap;
 vec3 reflectedFloor(vec3 point,vec3 n){
  float height=clamp(point.y-.014,.005,2.);
  vec2 uv=vec2(point.x,-point.z)/14.+.5;
  vec2 along=vec2(n.x,-n.z)*height/14.;
  vec2 across=vec2(-along.y,along.x);
  float tilt=smoothstep(-.94,.62,n.y);
  float radius=log2(1.+height*512./14.);
  float lobe=mix(.29,1.58,tilt);
  vec2 near=uv+.58*lobe*along;
  vec2 mid=uv+1.47*lobe*along;
  vec2 far=uv+3.87*lobe*along;
  vec3 bed=textureLod(floorMap,uv,radius-.51).rgb;
  vec3 closeLobe=textureLod(floorMap,near+.54*across,radius-.66).rgb
                +textureLod(floorMap,near-.54*across,radius-.66).rgb;
  vec3 middle=textureLod(floorMap,mid+1.13*across,radius+.23).rgb
             +textureLod(floorMap,mid-1.13*across,radius+.23).rgb;
  vec3 outer=textureLod(floorMap,far+2.07*across,radius+1.79).rgb
            +textureLod(floorMap,far-2.07*across,radius+1.79).rgb;
  float low=smoothstep(-.76,.03,n.y);
  vec3 light=mix(.45*bed+.185*closeLobe+.09*middle,
                 .16*closeLobe+.186*middle+.154*outer,low);
  return light*(.5-.5*n.y);
 }
`,Ss=64,vs=384;function I0(t,o=!0){const s=()=>new vo(Ss,Ss,{depthBuffer:!1,type:wo,minFilter:Yt,magFilter:Yt});let n=s(),a=s();const e={lastRoom:{value:n.texture},thisRoom:{value:a.texture},exposureStep:{value:1}},i=new jo,c=new sn(-1,1,1,-1,.1,2),h=new it,d=[];for(let m=0;m<vs;m++){const g=1-(m+.5)*2/vs,p=Math.sqrt(1-g*g),y=m*2.39996323;d.push(Math.cos(y)*p,g,Math.sin(y)*p,0)}const l=new Cn(new Float32Array(d),vs,1,ka,Ln);l.needsUpdate=!0;const r=new jt({defines:o?{SUNROOM:1}:{},uniforms:{room:{value:t},at:{value:h},rays:{value:l}},depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
   uniform samplerCube room;
   uniform sampler2D rays;
   uniform vec3 at;
   void main(){
    vec2 st=(gl_FragCoord.xy-.5)/${Ss-1}.*2.-1.;
    vec3 n=vec3(st,1.-abs(st.x)-abs(st.y));
    n.xy-=sign(st)*max(0.,-n.z);
    n=normalize(n);
    vec3 sum=vec3(0.);
    float sky=0.,glass=0.,total=0.;
    for(int i=0;i<${vs};i++){
     vec3 ray=texelFetch(rays,ivec2(i,0),0).xyz;
     float weight=max(0.,dot(ray,n));
     if(weight<=0.)continue;
     vec3 light=textureLod(room,ray,4.19).rgb;
     // The sunroom replaces its one window with a local light.
     // In the house the probe includes all of the real openings.
     float window=0.;
     #ifdef SUNROOM
     vec3 hit=at+ray*((-7.96-at.x)/min(-.001,ray.x));
     float edge=min(4.43-abs(hit.z),3.56-abs(hit.y-4.84));
     window=smoothstep(-.49,.47,edge)*step(ray.x,0.);
     // Estimate how much of the opening is obscured by the plants,
     // drapery and mullions. Its apparent size varies along the coat.
     float transmission=smoothstep(.14,.84,dot(light,vec3(.2126,.7152,.0722)));
     sky+=weight*window*transmission;
     glass+=weight*window;
     #endif
     // Replace floor directions with the near-field estimate in
     // reflectedFloor. Keep a little wall/leg color near the horizon.
     float ground=1.-smoothstep(-.48,-.084,ray.y);
     sum+=weight*clamp(light,0.,2.5)*(1.-.71*window)*(1.-.87*ground);
     total+=weight;
    }
    // A few samples of partly open sky stabilize grazing directions.
    gl_FragColor=vec4(sum/total,(sky+5.)/(glass+6.));
   }`}),f=new ho(new ki(2,2),r);f.frustumCulled=!1,i.add(f);let u=-1,w=!1;return{uniforms:e,update(m,g,p){if(p){const y=m.getRenderTarget(),x=n;n=a,a=x,h.copy(p);try{m.setRenderTarget(a),m.render(i,c)}finally{m.setRenderTarget(y)}e.lastRoom.value=n.texture,e.thisRoom.value=a.texture,u>=0&&(w=!0),u=g}e.exposureStep.value=w?Wo.smoothstep(g-u,0,.386):1}}}const Ji=`
uniform sampler2D lastRoom,thisRoom;
uniform float exposureStep;
vec4 irradiance(vec3 n){
 vec2 p=n.xy/max(.0001,dot(abs(n),vec3(1.)));
 if(n.z<0.)p=(1.-abs(p.yx))*mix(vec2(-1.),vec2(1.),step(vec2(0.),p));
 vec2 uv=.5+p*(.5-.5/${Ss}.);
 return mix(textureLod(lastRoom,uv,0.),textureLod(thisRoom,uv,0.),exposureStep);
}
`,da=F0+Ji+`
// Integrate the cosine-weighted solid angle of the window locally.
// The feet are closer to the sill and the rump may face the glass
// from the other end of a beam, even between eye probe updates.
float lightPatch(vec3 d,vec3 n){
 float r2=dot(d,d);
 float y=dot(n,d);
 // A panel vanishes gradually as its edge crosses the horizon.
 float x=max(0.,1.-abs(y));
 return (max(0.,y)+.25*x*x)/(r2*r2);
}
float openWindow(vec3 point,vec3 n,float transmission){
 vec3 c=vec3(-7.96,4.84,0.)-point;
 // Two Gaussian nodes per axis over an 8.86 by 7.12 opening.
 // Each patch contributes one quarter of the area divided by pi.
 vec3 a=vec3(0.,2.055,2.558),b=vec3(0.,2.055,-2.558);
 float sum=lightPatch(c-a,n)+lightPatch(c+a,n)+lightPatch(c-b,n)+lightPatch(c+b,n);
 return max(0.,-c.x)*5.02*sum*(.74+.26*transmission);
}
// A fraction of the light reflects at the cuticle before it reaches
// the pigment. Pull the broad reflection toward the fiber cone, then
// sample the room along this direction, including in the shade.
vec3 coatSheen(vec3 point,vec3 n,vec3 v,vec3 tangent){
 float f=clamp(dot(v,n),0.,1.);
 vec3 r=2.*f*n-v;
 r-=.55*tangent*dot(tangent,r+v);
 vec3 direction=normalize(r+.68*n)*mat3(viewMatrix);
 vec4 field=irradiance(direction);
 float opening=openWindow(point,direction,field.w);
 vec3 room=field.rgb*vec3(1.,1.086,1.17)+vec3(.81,.964,1.16)*opening;
 float radial=dot(tangent,v);
 float fresnel=.044+.109*pow(1.-f,3.);
 return room*(fresnel*(1.-.74*radial*radial));
}
vec3 bouncedLight(vec3 point,vec3 normal,vec3 dye,float sky,float visible){
 vec4 field=irradiance(normal);
 vec3 diffuse=field.rgb;
 // Retain the color of the rug and the cooler, softer light high on
 // the wall while adapting to the predominantly warm furnishings.
 // Below the horizon the bright piece of floor reflected into the
 // probe lies in the cat's own shadow directly under the body.
 vec3 indirect=diffuse*vec3(1.05,1.157,1.215)*(.735+.31*sky);
 vec3 rug=reflectedFloor(point,normal);
 // A nearby pale floor fills a downturned cheek. Its warmth
 // changes as the sun crosses the rug, even with a shaded muzzle.
 float low=1.-smoothstep(-.53,.44,normal.y);
 float closeFloor=1.-smoothstep(.026,.47,point.y);
 vec3 returnColor=mix(vec3(.697,.771,.874),vec3(.938,.955,1.019),low);
 indirect+=rug*mix(returnColor,vec3(1.556,1.32,1.095),closeFloor);
 indirect+=vec3(.017,.015,.016)+vec3(.076,.088,.106)*sky*sky;
 float opening=openWindow(point,normal,field.w);
 // The broad window is a directional source, independent of the
 // much warmer floor. A hidden corner receives the latter first.
 indirect*=.607+.081*sky;
 // At a low angle the light scattered back out through the
 // wool includes the warm underside as well as the skylight.
 vec3 glass=mix(vec3(1.15,1.39,1.69),vec3(1.242,1.34,1.46),closeFloor);
 indirect+=glass*opening*(.088+.912*visible)*1.683/(1.+.812*opening);
 float upright=smoothstep(-.67,.51,normal.y);
 indirect+=vec3(.021,.022,.024)*upright;
 return indirect*(1.+dye*(.284+.044*(1.-sky)));
}
`,Tt=192,er=Tt/16;function P0(t,o){const s=new Uint8Array(Tt*Tt*Tt*4),n=new Uint8Array(Tt*Tt*Tt),a=[],e=new it(8,.25,8),i=o.clone().normalize(),c=new it,h=c.clone(),d=c.clone(),l=c.clone();for(const w of t){const{material:m,geometry:g}=w;if(!w.castShadow||m.transparent)continue;w.updateWorldMatrix(!0,!1);const p=g.attributes.position,y=g.index?.array,x=m.vertexColors&&g.attributes.color,M=m.color.clone();m.name.includes("leaves")?M.setRGB(.07,.16,.034):m.name.includes("pot")?M.setRGB(.24,.088,.04):m.name.includes("sofa")||m.name.includes("chair")?M.setRGB(.135,.078,.042):m.name.includes("table")?M.setRGB(.27,.125,.055):m.map&&M.multiply(new Ao().fromArray(m.userData.meanAlbedo??[.29,.19,.123]));const z=m.alphaTest>0?86:255,T=(A,S)=>A.fromBufferAttribute(p,y?y[S]:S).applyMatrix4(w.matrixWorld).add(e).multiplyScalar(er);for(let A=0,S=y?.length??p.count;A<S;A+=3){T(c,A),T(h,A+1),T(d,A+2),h.sub(c),d.sub(c);const _=l.crossVectors(h,d).normalize().dot(i),v=Math.round(255*(m.side===Po?Math.abs(_):Math.max(0,_))),k=y?y[A]:A,b=z*Math.min(.92,M.r*(x?x.getX(k):1)),L=z*Math.min(.92,M.g*(x?x.getY(k):1)),E=z*Math.min(.92,M.b*(x?x.getZ(k):1)),P=Math.max(1,Math.ceil(1.4*h.length())),I=Math.max(1,Math.ceil(1.4*d.length()));for(let D=0;D<=P;D++){const B=D/P,H=c.x+B*h.x,q=c.y+B*h.y,j=c.z+B*h.z;for(let N=0;N<=(1-B)*I;N++){const X=N/I,oe=Math.floor(H+d.x*X),ee=Math.floor(q+d.y*X),ne=Math.floor(j+d.z*X);if(oe<0||oe>=Tt||ee<0||ee>=Tt||ne<0||ne>=Tt)continue;const le=4*(oe+Tt*(ee+Tt*ne));if(!s[le+3])a.push(le);else if(n[le>>2]>v)continue;n[le>>2]=v,s[le]=b,s[le+1]=L,s[le+2]=E,s[le+3]=z}}}}const r=i.y/-i.x,f=i.z/-i.x;for(const w of a){const m=w/4%Tt,g=Math.floor(w/(4*Tt))%Tt,p=Math.floor(w/(4*Tt*Tt));let y=n[w>>2]/255;for(let x=2;y>.03&&x<=m;x++){const M=Math.round(g+r*x),z=Math.round(p+f*x);if(M>=Tt||z<0||z>=Tt){y=0;break}const T=s[4*(m-x+Tt*(M+Tt*z))+3];y*=1-T/255}s[w]*=.22+.78*y,s[w+1]*=.22+.68*y,s[w+2]*=.22+.59*y}const u=new Mi(s,Tt,Tt,Tt);return u.minFilter=dn,u.magFilter=Yt,u.generateMipmaps=!0,u.needsUpdate=!0,u}function C0(){const o=document.createElement("canvas");o.width=o.height=768;const s=o.getContext("2d");let n=9314;const a=()=>(n=Math.imul(n,48271)>>>0)/4294967296;s.scale(768/10,768/10),s.translate(5,0),s.strokeStyle=s.fillStyle="white",s.lineCap="round";function e(r,f,u,w,m){const g=r+w*Math.cos(u),p=f+w*Math.sin(u);if(s.lineWidth=.035*w+.006*m,s.beginPath(),s.moveTo(r,f),s.quadraticCurveTo((r+g)*.5,(f+p)*.5+.091*w,g,p),s.stroke(),m<2)for(let y=0;y<11;y++){const x=a()*2*Math.PI,M=.047+.083*a(),z=.356*Math.sqrt(a());s.beginPath(),s.ellipse(g+z*Math.cos(x),p+z*Math.sin(x),M,M*(.3+.36*a()),x,0,2*Math.PI),s.fill()}m&&(e(g,p,u+.13+.51*a(),w*(.55+.22*a()),m-1),e(g,p,u-.12-.62*a(),w*(.58+.17*a()),m-1))}e(-5.11,4.08,.69,1.58,5),e(-5.12,7.39,.22,1.21,4),e(5.23,3.16,2.41,1.86,5),e(3.51,10.21,-2.18,1.38,5);const i=s.getImageData(0,0,768,768).data,c=new Uint8Array(768*768),h=new Uint8Array(c.length);for(let r=0;r<c.length;r++)c[r]=i[r*4+3];function d(r,f,u){for(let w=0;w<768;w++){const m=w*768;let g=0;for(let p=-u;p<768;p++)g+=r[m+Math.min(p+u,767)],p>u&&(g-=r[m+p-u-1]),p>=0&&(f[w+768*p]=g/(u+1+Math.min(u,p)))}}for(const r of[4,4,5])d(c,h,r),d(h,c,r);const l=new Cn(c,768,768,Is);return l.minFilter=l.magFilter=Yt,l.needsUpdate=!0,l}const ls=`
 uniform highp sampler2D canopyMap,windowMap;
 uniform float windowReady;
 uniform vec2 canopyShift;
 vec2 aperturePoint(vec3 point){
  return point.zy+(point.x+7.96)*vec2(-2.21,6.26)/8.;
 }
 float leavesAt(vec2 pane){
  vec2 uv=(pane+vec2(5.,0.)+canopyShift*(.92+.13*pane.xy))*.1;
  return 1.-.94*textureLod(canopyMap,uv,0.).r;
 }
 float windowSun(vec3 point){
  vec2 pane=aperturePoint(point);
  vec2 uv=(pane+vec2(5.,0.))*.1;
  float glass=textureLod(windowMap,uv,0.).r;
  return mix(1.,glass,windowReady)*leavesAt(pane);
 }
`,j0=ls+`
 varying vec3 chamber;
 uniform highp sampler3D daylight;
 // Accumulate the nearest solid angles first. Each doubling of a cone's
 // diameter spans twice as many voxels across a thin sheet of material.
 vec4 gatherRoom(vec3 p,vec3 axis){
  vec4 light=vec4(0.);
  float radius=1.25;
  for(int i=0;i<6;i++){
   vec3 q=p+axis*radius;
   vec4 cell=textureLod(daylight,q/${Tt}.,max(0.,log2(radius)-1.54));
   float amount=min(.98/max(.001,cell.a),.286*radius+.22);
   light+=(1.-light.a)*amount*cell;
   radius*=1.89;
  }
  return light;
 }
 // Integrate the projected area of the four quarters of the window.
 float windowQuarter(vec3 p,vec3 n,vec2 offset){
  vec3 delta=vec3(-7.91,4.88+offset.x,offset.y)-p;
  float d=dot(delta,delta);
  return max(0.,dot(delta,n))*max(0.,-delta.x)*17./((d+7.)*(d+7.));
 }
 vec4 bounceRoom(vec3 p,vec3 n){
  vec3 coord=(p+vec3(8.,.25,8.))*${er}.+n*1.1;
  vec3 t=normalize(cross(n,abs(n.y)>.95?vec3(1,0,0):vec3(0,1,0)));
  vec3 b=cross(n,t);
  vec4 r=gatherRoom(coord,n)*.2;
  r+=gatherRoom(coord,.712*n+.702*t)*.2;
  r+=gatherRoom(coord,.712*n-.702*t)*.2;
  r+=gatherRoom(coord,.712*n+.702*b)*.2;
  r+=gatherRoom(coord,.712*n-.702*b)*.2;
  float sky=windowQuarter(p,n,vec2(1.82,2.2))+windowQuarter(p,n,vec2(1.82,-2.2))
           +windowQuarter(p,n,vec2(-1.82,2.2))+windowQuarter(p,n,vec2(-1.82,-2.2));
  float visible=clamp(1.-r.a,0.,1.);
  vec3 window=vec3(.41,.459,.506)*sky*(.18+.82*visible);
  vec3 bounce=r.rgb*(.38+.41*visible);
  // Diffuse return from the large floor patch struck by the window.
  // Only a fraction of the emitter can be seen above a nearby sill.
  vec3 sunpool=vec3(1.,.025,.92)-p;
  float floorBounce=max(0.,dot(sunpool,n))/sqrt(4.+dot(sunpool,sunpool));
  bounce+=vec3(.127,.097,.073)*floorBounce*(.25+.75*visible);
  return vec4(window+bounce,visible);
 }
`;function w1(t,o,s){const n={windowMap:{value:null},windowReady:{value:0},canopyMap:{value:C0()},canopyShift:{value:new bn}},a=new Mi(new Uint8Array(4),1,1,1);a.needsUpdate=!0;const e=[],i=new Set,c={value:a},h=d=>{d.traverse(l=>{if(!l.isMesh||!l.material.isMeshStandardMaterial)return;e.push(l);const r=l.material;if(i.has(r))return;i.add(r);const f=r.onBeforeCompile,u=r.customProgramCacheKey();r.customProgramCacheKey=()=>u+"-room",r.onBeforeCompile=function(w,m){f.call(this,w,m),w.uniforms.daylight=c,Object.assign(w.uniforms,n),w.vertexShader=`varying vec3 chamber;
`+w.vertexShader.replace("#include <project_vertex>",`
     #include <project_vertex>
     chamber=(modelMatrix*vec4(transformed,1.)).xyz;
    `),w.fragmentShader=j0+w.fragmentShader.replace("#include <aomap_fragment>",`
     #include <aomap_fragment>
     vec3 facing=normalize(nonPerturbedNormal*mat3(viewMatrix));
     vec4 gi=bounceRoom(chamber,facing);
     float access=.22+.78*gi.a;
     reflectedLight.indirectDiffuse=reflectedLight.indirectDiffuse*access+gi.rgb*material.diffuseColor;
     reflectedLight.indirectSpecular*=access;
     float tree=leavesAt(aperturePoint(chamber));
     reflectedLight.directDiffuse*=(.84+.16*access)*mix(.045,1.,tree);
     reflectedLight.directSpecular*=tree;
     #ifdef GROUND_RECEIVER
      vec2 floorLight=rugLight(chamber);
      reflectedLight.indirectDiffuse*=floorLight.y;
      reflectedLight.indirectSpecular*=floorLight.y;
      reflectedLight.directDiffuse*=floorLight.x;
      reflectedLight.directSpecular*=floorLight.x;
     #endif
    `)}})};for(const d of t.children)h(d);return{register:h,uniforms:n,bake(){c.value=P0(e,o.position),a.dispose(),n.windowMap.value=_0(s,e,o.position),n.windowReady.value=1},wind(d){n.canopyShift.value.set(.98+.041*Math.sin(.46*d)+.018*Math.sin(1.27*d),-.32+.027*Math.sin(d*.63+.24))}}}function D0(t,o){const s=new kr(384,{type:wo,generateMipmaps:!0,minFilter:dn}),n=I0(s.texture),a=new Mr(.032,36,s);let e=-1,i=-1;const c=new it(100,100,100),h=new it;return{tex:s.texture,uniforms:n.uniforms,capture(d,l,r){n.update(d,l.time),h.set(0,.474,.83).applyMatrix4(r);const f=o.children.length;if(e>=0&&l.time-e<.45||i===f&&l.time>2.2&&h.distanceToSquared(c)<.57)return;a.position.copy(h);const u=t.visible,w=d.shadowMap.autoUpdate;try{t.visible=!1,d.shadowMap.autoUpdate=!1,a.update(d,o)}finally{t.visible=u,d.shadowMap.autoUpdate=w}n.update(d,l.time,h),e=l.time,i=f,c.copy(h)}}}const O0=`
 centroid varying vec3 at,worldPoint;
 void main(){
  at=position;worldPoint=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(at,1.);
 }`,N0=Ji+`
uniform float side,blink,dilation;
uniform vec3 gaze,irisTone;
uniform sampler2D irisTex;
uniform samplerCube room;
uniform mat3 orient;

centroid varying vec3 at,worldPoint;
uniform highp sampler2D rimTex;
uniform float nasalShift,adult;
vec2 rims(float u){
 float x=(clamp(u,-1.,1.)+1.)*128.;
 int ix=min(255,int(x));
 return mix(texelFetch(rimTex,ivec2(ix,0),0).rg,texelFetch(rimTex,ivec2(ix+1,0),0).rg,x-float(ix));
}
mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float sq(float x){return x*x;}
// Broken folds on the iris. Generate threads on a direction vector so
// there is no seam across the pupil. Filter at the local pixel footprint.
float bundle(vec2 v,float frequency){
 float x=v.x*frequency+17.33*v.y;
 float y=v.y*frequency-13.59*v.x;
 float pixel=max(fwidth(x),fwidth(y));
 return sin(x+.74*sin(.81*y))*(.6+.4*sin(y))*(1.-smoothstep(.83,3.8,pixel));
}
// Trace a reflection past the upper and lower folds in corneal space.
// The two eyes see different portions of the room. At a grazing angle
// the silhouette of the nearer margin travels across the reflected sky.
float seenPastLids(vec3 origin,vec3 path){
 float clear=1.;
 for(int j=1;j<=10;j++){
  float t=float(j)*(.00068+.000314*float(j));
  vec3 h=origin+t*path;
  vec2 rim=rims((h.x+nasalShift)/.0388);
  float inner=h.y-rim.x;
  float above=rim.y-h.y;
  float open=min(.0388-abs(h.x+nasalShift),min(inner,above));
  // The first half millimetre is wet. The fur starts back from it,
  // catching the longer rays through the reflection of the brow.
  float bump=dot(h.xy,h.xy);
  float globe=sqrt(max(.0001,sq(.0515)-bump))+.0034*sq(max(0.,1.-bump/sq(.0398)));
  float fur=smoothstep(.0,.007,-open);
  float guard=.00054*sin(1143.*h.x+side)+.00027*sin(2158.*h.x+361.*h.y);
  float overhang=.00166+fur*(.0046+.0027*smoothstep(.0,.012,h.y)+guard);
  float clearance=h.z-globe-overhang;
  float w=.0013+.22*t;
  float hit=(1.-smoothstep(-w,w,clearance))*(1.-smoothstep(-w,w,open));
  clear=min(clear,1.-hit);
 }
 return clear;
}
// Solve for the entry point on the tear film for daylight reaching
// this particular location on the iris. Follow the transmitted ray
// back out, then test the path against the two moving lid margins.
float chamberLight(vec3 samplePoint,vec3 source,float softness,out vec3 entry){
 vec3 normal=normalize(samplePoint),q=samplePoint;
 for(int i=0;i<4;i++){
  vec3 toward=-refract(-source,normal,.747);
  float b=dot(samplePoint,toward);
  float swell=max(0.,1.-dot(q.xy,q.xy)/sq(.0398));
  float outer=.0515+.0034*swell*swell;
  float travel=sqrt(max(.0,b*b+outer*outer-dot(samplePoint,samplePoint)))-b;
  q=samplePoint+toward*travel;
  normal=normalize(q+vec3(.425*swell*q.xy,0.));
 }
 entry=q;
 vec2 lid=rims((q.x+nasalShift)/.0388);
 float approach=dot(normal,source);
 float edge=min(.0386-abs(q.x+nasalShift),min(q.y-lid.x,lid.y-q.y-.0021));
 return smoothstep(-softness,softness,edge)*smoothstep(.02,.046,q.z)
      *smoothstep(-.13,.58,approach)*(.58+.5*max(0.,approach));
}
void main(){
 vec2 xy=at.xy;
 float dome=max(0.,1.-dot(xy,xy)/sq(.0398));
 float r=sqrt(max(.000001,sq(.0515)-dot(xy,xy)));
 vec3 n=normalize(vec3(xy*(1./r+8.59*dome),1.));
 if(at.z<.012)n=normalize(at);
 vec3 V=normalize(transpose(orient)*(cameraPosition-worldPoint));
 #ifdef HOUSE
 vec3 light=key;
 #else
 vec3 light=normalize(vec3(-8.,6.26,-2.21));
 #endif
 vec3 localLight=transpose(orient)*light;
 float sunny=smoothstep(-.36,.68,localLight.z);
 // Snell refraction. Rotate both the ray and contact point into the
 // optical axis, preserving the distance between pupil and cornea.
 vec3 ray=refract(-V,n,.747);
 vec3 p=at;
 // The corneal apex is temporal to the visual axis. Optical
 // centering is set in the mirrored globe, independent of the
 // extra inward rotation needed to follow a nearby subject.
 mat2 yaw=turn(side*gaze.x-${Cs-Bi}-gaze.z);
 mat2 pitch=turn(-gaze.y);
 p.xz=yaw*p.xz;ray.xz=yaw*ray.xz;
 p.yz=pitch*p.yz;ray.yz=pitch*ray.yz;
 float t=0.;
 vec2 q=p.xy;
 for(int i=0;i<4;i++){
  float z=.03835-3.85*min(.00165,dot(q,q));
  t=max(0.,(p.z-z)/max(.11,-ray.z));
  q=p.xy+ray.xy*t;
 }
 // Transform the iris surface back out of gaze space. Incident
 // illumination stays fixed relative to the room as the eyes track.
 vec3 iris=p+ray*t;
 iris.yz=transpose(pitch)*iris.yz;
 iris.xz=transpose(yaw)*iris.xz;
 #ifdef HOUSE
 vec3 windowDir=transpose(orient)*skyAxis;
 #else
 vec3 windowDir=normalize(transpose(orient)*(vec3(-7.96,4.76,.13)-worldPoint));
 #endif
 // The window subtends a wide angle from the rug. Follow several
 // parts through the dome, retaining the soft transition cast by
 // the upper lid when only the lower panes are still visible.
 #ifdef HOUSE
 vec3 u=transpose(orient)*normalize(vec3(skyAxis.z+.0001,0.,-skyAxis.x))*.34;
 #else
 vec3 u=transpose(orient)*vec3(0.,0.,.34);
 #endif
 vec3 v=transpose(orient)*vec3(0.,.27,0.);
 vec3 q0,entry;
 float sky=.28*chamberLight(iris,windowDir,.0062,q0);
 sky+=.18*chamberLight(iris,normalize(windowDir+u+v),.0047,q0);
 sky+=.18*chamberLight(iris,normalize(windowDir-u+v),.0047,q0);
 sky+=.18*chamberLight(iris,normalize(windowDir+u-v),.0047,q0);
 sky+=.18*chamberLight(iris,normalize(windowDir-u-v),.0047,q0);
 #ifdef HOUSE
 sky*=.25+.72*skyWeight;
 float beam=chamberLight(iris,localLight,.0021,entry)*sunlight(worldPoint);
 #else
 float beam=chamberLight(iris,localLight,.0021,entry)*windowSun(worldPoint);
 #endif
 // A curved entrance concentrates parallel sunlight. Project
 // each small patch on the cornea into the source plane and
 // compare its area to the patch illuminated inside the eye.
 float flux=abs(dot(cross(dFdx(entry),dFdy(entry)),localLight));
 float areaInside=length(cross(dFdx(iris),dFdy(iris)));
 float caustic=clamp(flux/max(1.e-12,areaInside),.23,2.93);
 beam*=mix(1.,caustic,.66);
 float radius=length(q);
 vec2 dir=q/max(.000001,radius);
 // A constricted feline pupil has a longer tapered slit. Small
 // asymmetries in the constrictor persist as the pupil opens.
 // With less daylight the entrance becomes rounder as well as
 // wider. Leave a band of iris below the pupil in a raised gaze.
 vec2 opening=vec2(.00149+.0215*dilation,.0151+.0114*dilation);
 vec2 shape=abs(dir)/opening;
 float power=1.413+1.024*dilation;
 float radial=pow(max(.1,pow(shape.x,power)+pow(shape.y,power)),-1./power);
 float irisCoord=clamp((radius-radial)/max(.0001,.0396-radial),0.,1.);
 vec2 st=vec2(dir.x*side,dir.y);
 // Two layers at different depths. The underlying amber flecks are
 // displaced slightly relative to the blue-green collagen above them.
 vec2 irisUV=.5+st*vec2(1.,-1.)*(.115+.361*irisCoord);
 vec3 body=texture2D(irisTex,irisUV).rgb;
 vec3 fibers=texture2D(irisTex,.5+turn(side*.63)*(irisUV-.5)*.96+ray.xy*.026).rgb;
 float d=dot(body,vec3(.27,.63,.1));
 float strands=dot(fibers,vec3(.29,.61,.1));
 float yellow=smoothstep(.0,.34,body.r-body.g+.11*strands);
 // Long radial fibers give way to short branching crypts toward
 // the pupil. They shear gently as the pupillary sphincter contracts.
 vec2 area=turn(.048*irisCoord+.17*(strands-.4)+side*.58)*st;
 vec2 spokes=turn(.13*d+.036*irisCoord)*st;
 float warm=bundle(spokes,31.);
 float rays=.66*bundle(area,73.)+.48*bundle(spokes,150.);
 vec3 tint=mix(vec3(.243,.295,.244),vec3(.314,.297,.192),yellow);
 tint=mix(vec3(.158,.144,.101),tint,smoothstep(.045,.42,irisCoord+.056*warm));
 tint*=1.+(.151*warm+.316*rays)*smoothstep(-.1,.27,irisCoord);
 tint*=.48+.69*smoothstep(.032,.65,d)+.27*strands;
 tint*=.89+.18*smoothstep(.012,.076,abs(d-strands));
 // The pupil opens into a dark chamber. A scalloped pigmented edge
 // gives way to the narrower collarette just inside the stroma.
 // Uneven pigment density in the pupillary ruff. Use continuous
 // directions so there is no polar seam when the globe turns.
 float radialThreads=texture2D(irisTex,.5+st*vec2(.266,-.266)).g;
 float eccentricity=.00041*dir.x*dir.y+.00013*side*dir.y;
 float border=radius-radial+.00083*(radialThreads-.34)+eccentricity+.00018*warm;
 float blur=max(.00056,.77*fwidth(border));
 float pupil=smoothstep(-blur,blur,border);
 float innerFiber=smoothstep(.0,.0016,border)*(1.-smoothstep(.003,.011,border));
 tint*=.52+.48*smoothstep(.0001,.0031,border);
 tint*=1.+innerFiber*(radialThreads-.41)*.94;
 tint+=vec3(.017,.023,.01)*smoothstep(.4,.68,d)*smoothstep(.14,.58,irisCoord);
 float crest=irisCoord-.158+.073*strands+.024*warm+.017*rays;
 tint*=1.-.34*exp(-sq(crest*34.));
 tint+=vec3(.043,.032,.016)*exp(-sq((crest-.046)*22.))*smoothstep(.12,.62,radialThreads);
 // A lighter olive rim below her upper lid. Keep the pupil
 // and the reflected room out of the pigment adjustment.
 tint*=1.+adult*vec3(.092,.113,-.045);
 tint*=1.-(.79-.105*adult)*smoothstep(.0296,.0384,radius);
 float forward=dot(-dir,normalize(localLight.xy+vec2(.001,.55)));
 tint*=mix(vec3(.81,.836,.78),vec3(1.018,1.019,.993),sunny);
 tint*=.74+.54*smoothstep(-.63,1.,forward);
 vec2 bounds=rims((xy.x+nasalShift)/.0388);
 float upper=bounds.y-xy.y,lower=xy.y-bounds.x;
 // The orbital roof shelters the iris, especially in a sidelong
 // glance. Diffuse scattering keeps the inner lower arc milky.
 // The upper rim screens a band of the dome from the sky. The
 // clumped roots on its outer edge break up this soft shadow.
 float fringe=.00046*sin(821.*xy.x+side)+.00028*sin(2531.*xy.x);
 float eave=upper+.049*xy.x+fringe;
 float lidShade=.173+.82*smoothstep(-.001,.026,eave);
 lidShade*=.72+.28*smoothstep(.0005,.0067,eave);
 float lightIn=(.433+.327*sky+.442*beam)*lidShade*(.18+.82*smoothstep(-.001,.0076,lower));
 // The broad patch of opposite wall visible through the lower
 // opening still illuminates the iris in the shadow of the brow.
 // Follow three incoming directions through the cornea. Reuse the
 // convolved room probe so the fill falls off in a dark corner.
 #ifdef HOUSE
 vec3 towardWall=normalize(vec3(-skyAxis.x,.28,-skyAxis.z));
 #else
 vec3 towardWall=normalize(vec3(7.8,2.07,.49)-worldPoint);
 #endif
 vec3 opposite=transpose(orient)*towardWall;
 vec3 forwardRay=normalize(opposite+vec3(0.,-.32,.9));
 vec3 inRoom=irradiance(orient*forwardRay).rgb*vec3(1.02,1.138,1.23);
 float bounced=.48*chamberLight(iris,forwardRay,.007,q0)
             +.28*chamberLight(iris,normalize(forwardRay+vec3(.56,.14,0.)),.007,q0)
             +.24*chamberLight(iris,normalize(forwardRay+vec3(-.55,-.21,0.)),.007,q0);
 float screened=smoothstep(.0003,.010,upper)*smoothstep(-.0005,.006,lower);
 float reflected=screened*bounced*(1.32-.66*sky)*(.82+.38*smoothstep(-.012,.009,xy.y));
 #ifdef HOUSE
 // Maddie's iris already brightens as it turns toward the key.
 // Ease the opposing wall fill there, keeping the shaded eye open.
 float daylight=smoothstep(.04,.54,skyWeight);
 reflected/=1.+adult*daylight*(.19+1.37*sunny);
 #endif
 vec3 diffuse=lightIn+inRoom*reflected;
 diffuse*=vec3(1.,1.02,.967)/(1.+.21*beam+.075*sky);
 // A darkening of the limbus under the iris root. Its thickness
 // changes with perspective, independently of the opening.
 float limbus=smoothstep(.030,.0395,radius+.00063*warm);
 float limbalShade=1.-(.49-.072*adult)*limbus;
 lightIn*=limbalShade;
 // Very little light returns from the pupil. Resolve the oblique
 // shadow of the projecting iris lip on the chamber wall behind it.
 vec2 fall=q+ray.xy*.0064;
 float spill=exp(-sq(length(fall/opening)*1.36));
 vec3 chamber=vec3(.0023,.0026,.0024)+vec3(.0036,.0047,.0034)*spill;
 float lipShade=exp(-sq((border+.00051)/.00167));
 chamber*=1.-.73*lipShade;
 // A dim honey-colored line returns from the far side of the lip.
 float returnArc=smoothstep(-.12,.91,dot(dir,-normalize(localLight.xy+vec2(.01,.87))));
 chamber+=vec3(.012,.009,.005)*lipShade*returnArc*radialThreads;
 // Focus of the refracted light on the wall opposite the source.
 vec2 inward=normalize(localLight.xy+vec2(.01,.87));
 float crescent=pow(max(0.,dot(-dir,inward)),2.4);
 float focus=exp(-sq((irisCoord-.58+.09*crescent+.05*warm)*3.7));
 tint+=vec3(.055,.061,.038)*crescent*focus*(.46+.44*sky+.56*beam)*(.61+strands);
 // Scatter in the front of the iris brightens the lower quadrant
 // opposite the brow. The falloff tracks the pupil as she looks around.
 tint+=vec3(.015,.024,.017)*smoothstep(.08,.44,irisCoord)
            *(1.-smoothstep(.63,.92,irisCoord))*max(0.,-dir.y);
 // A glancing strip of subsurface light where the colored edge
 // disappears under the lower lid, broken up by the last iris fibers.
 float borderGlow=exp(-sq((lower-.0047)/.0026))*smoothstep(-.036,-.019,xy.x);
 tint+=vec3(.034,.043,.026)*borderGlow*(.49+sky+beam)*(.74+.58*strands);
 // Only stromal pigment varies with the individual. The chamber,
 // wet rim and highlights keep the color of the shared room.
 vec3 color=mix(chamber*lightIn,tint*irisTone*diffuse*limbalShade,pupil);
 #ifdef HOUSE
 if(adult>.5){
  // Indirect daylight scatters in the translucent front of the iris.
  // Keep the dark pupil edge and a weak, screened return from the room.
  float fill=screened*daylight*(1.-.71*smoothstep(.03,.74,beam));
  float luma=dot(color,vec3(.213,.715,.072));
  color=mix(color,vec3(.968,1.,1.032)*luma,(.29-.13*sunny)*fill*pupil);
  vec3 returnLight=min(vec3(.91),.28*sky+.88*inRoom);
  color+=.016*fill*returnLight*(1.-pupil)*(1.-.81*lipShade)*(.51+.49*spill);
 }
 #endif
 color=mix(color,vec3(.051,.041,.033)*lightIn,smoothstep(.0365,.042,radius));
 // The fold at the tear duct lies above the iris. Its translucent
 // edge moves along the inner dome on a blink. At glancing angles
 // the fold occludes a little more of the recessed iris.
 float cover=.0051*smoothstep(.57,.978,blink);
 vec2 onFold=xy+V.xy*(.00073/max(.37,dot(n,V)));
 float margin=onFold.x+nasalShift+.34*onFold.y+.0008*sin(119.*onFold.y+.24*side)+.00518
            +.00039*sin(315.*onFold.y)-cover;
 float duct=1.-smoothstep(-.0346,-.0288,margin);
 float poolSide=smoothstep(-.036,-.03,margin);
 float red=.5+.5*sin(626.*onFold.y+sin(971.*onFold.x));
 float wetEdge=exp(-sq((margin+.03123)/.00061))*(1.-smoothstep(.001,.011,xy.y));
 vec3 tissue=mix(vec3(.092,.048,.039),vec3(.122,.094,.091),poolSide);
 tissue*=.98+.13*red;
 color=mix(color,tissue*(.37+.72*lightIn)*(.51+.49*smoothstep(0.,.0038,lower)),duct);
 color+=vec3(.079,.075,.076)*wetEdge*lightIn;
 vec3 R=normalize(orient*reflect(-V,n));
 float facing=clamp(dot(n,V),0.,1.);
 float fresnel=.0241+.86*pow(1.-facing,4.26);
 float viewSky=smoothstep(-.23,.56,R.y);
 #ifdef HOUSE
 // Resolve bright openings in the wet surface. The weaker return
 // below the horizon spreads across the lower cornea. Keep it well
 // below the brightness of the iris, even opposite a white sofa.
 vec3 roomRay=textureLod(room,R,.93).rgb;
 vec3 low=textureLod(room,R,3.72).rgb;
 float luminous=smoothstep(.65,2.45,dot(roomRay,vec3(.213,.715,.072)));
 vec3 radiance=mix(low,roomRay,.41+.53*luminous)*(.29+1.46*viewSky);
 radiance*=vec3(.79,.89,1.)/(1.+.076*radiance);
 float windowSide=max(0.,dot(R,skyAxis));
 float glass=skyWeight*windowSide*windowSide*smoothstep(-.047,.24,R.y);
 radiance+=roomRay*(glass*(.68+3.63*luminous));
 radiance+=vec3(.41,.52,.67)*glass;
 // Return the edges of reflected panes without counting a bright,
 // evenly lit wall as another glint on the tear film.
 float contrast=dot(roomRay-low,vec3(.213,.715,.072));
 float paneEdge=smoothstep(.019,.39,contrast);
 vec3 reflectedRoom=mix(roomRay,low,.33*(1.-luminous));
 radiance+=adult*viewSky*((.16+1.58*paneEdge)*reflectedRoom+.42*glass*low);
 // A patch of daylight bounces off the wall opposite the opening.
 // She can see this even with her back to the window. It rolls over
 // the dome with the room, clipping against the upper lid.
 vec3 bounce=normalize(vec3(-skyAxis.x,.36,-skyAxis.z));
 vec3 acrossWall=vec3(bounce.z,0.,-bounce.x);
 float width2=dot(acrossWall,acrossWall);
 acrossWall*=inversesqrt(max(.0001,width2));
 vec2 glint=vec2(dot(R,acrossWall),dot(R,cross(bounce,acrossWall)));
 // The illuminated strip narrows toward its end. Broaden its
 // edge at a distance so the brightest fold never winks on and off.
 glint.x+=.13+.19*glint.y;
 float edge=.024+min(.21,.49*fwidth(glint.x));
 float fold=exp(-sq((glint.x+.057)/edge));
 float stripe=1.-smoothstep(.023,.073+edge,abs(glint.x)-.11*glint.y);
 float hot=(6.4*stripe+19.*fold*(.024/edge))*exp(-sq((glint.y-.03)*8.5));
 float spillLight=exp(-sq(glint.x*3.13)-sq(glint.y*6.85));
 float diffusePane=smoothstep(.63,.92,dot(R,bounce))*skyWeight*width2;
 radiance+=vec3(.91,.977,1.05)*diffusePane*(.6+.4*min(1.,low.g))*(hot+3.6*spillLight);
 // Retain the broken silhouette of leaves against the sky.
 radiance+=glass*vec3(.91,1.,1.1)*max(0.,roomRay.g-low.g)*2.2;
 float highlight=pow(clamp(dot(R,light),0.,1.),1605.);
 radiance+=vec3(55.,49.,38.)*highlight*sunlight(worldPoint);
 #else
 vec3 radiance=textureLod(room,R,1.46).rgb;
 // Protect the room highlights while preserving the dim reflected floor.
 radiance=radiance/(1.+.052*radiance);
 // The bright upper wall occupies a narrow band on the dome. The
 // furnishings and reflected floor remain legible below that band.
 float backRoom=smoothstep(-.61,.44,R.x);
 radiance*=(1.01+3.31*viewSky)*(.98+.52*backRoom);
 // Outside is much brighter than the indirect interior. Gate that
 // exposure by the real opening, retaining the garden in each pane.
 vec3 atWindow=worldPoint+R*((-7.96-worldPoint.x)/min(-.001,R.x));
 float outside=(1.-smoothstep(4.14,4.55,abs(atWindow.z)))*
               (1.-smoothstep(3.42,3.85,abs(atWindow.y-4.86)))*step(R.x,0.);
 radiance+=outside*(vec3(.645,.81,.92)+sqrt(max(vec3(0.),radiance))*1.191);
 // A large soft light reflected off the ceiling has a hot center.
 float skylight=clamp(dot(R,normalize(vec3(.25,.69,.78))),0.,1.);
 radiance+=vec3(.93,1.04,1.15)*(1.73*pow(skylight,14.)+8.*pow(skylight,1176.));
 // A narrow fold in the sunlit curtain has a much higher radiance
 // than the rest of the room. Reflect its elongated contour on the dome.
 vec3 curtain=normalize(vec3(-6.25,5.38,6.8)-worldPoint);
 vec3 edge=normalize(cross(curtain,vec3(0.,1.,0.)));
 vec2 patchUV=vec2(dot(R,edge),dot(R,cross(edge,curtain)));
 patchUV.x+=.16*patchUV.y;
 vec2 folds=abs(patchUV/vec2(.038,.081));
 float catchlight=exp(-dot(folds,folds));
 float fold=exp(-sq((patchUV.x-.073)/.018)-sq((patchUV.y+.013)/.064));
 radiance+=vec3(.93,1.,1.09)*(41.*catchlight+21.*fold)*max(0.,dot(R,curtain));
 float key=pow(clamp(dot(R,light),0.,1.),1760.);
 radiance+=vec3(54.,48.,36.)*key*windowSun(worldPoint);
 // Broad daylight on the reveal of the opposite wall. This
 // return can be seen even with the window behind the ears.
 vec3 reveal=normalize(vec3(7.72,5.82,1.07)-worldPoint);
 vec3 paneX=normalize(cross(reveal,vec3(0.,1.,0.)));
 vec2 falloff=vec2(dot(R,paneX),dot(R,cross(paneX,reveal)));
 float reflectionBand=exp(-sq(falloff.x/.312)-sq(falloff.y/.183));
 float glint=exp(-sq((falloff.x+.073)/.053)-sq((falloff.y-.028)/.048));
 radiance+=vec3(.99,.927,.853)*(reflectionBand*1.23+glint*15.94)*max(0.,dot(R,reveal));
 radiance+=vec3(.24,.35,.46)*viewSky;
 #endif
 // The foreground ends of her own coat interrupt the ceiling
 // reflection. Seen obliquely, the reflected edge is softer.
 float visible=smoothstep(-.00032,.0035,min(upper,lower));
 // The reflection of an upper lid occludes the dome at shallow angles.
 vec3 localRay=transpose(orient)*R;
 float horizon=smoothstep(-.0021,.0106,eave-.0056*max(0.,localRay.y));
 float wall=seenPastLids(at,localRay)*(.166+.834*horizon);
 wall*=.24+.76*smoothstep(-.001,.0041,lower+.0036*min(0.,localRay.y));
 radiance=mix(vec3(.132,.093,.079),radiance,.025+.975*wall);
 // Cool diffuse skylight extends over the crest of the eye, while
 // the dimmer wall remains reflected below it.
 radiance+=wall*viewSky*vec3(.19,.261,.35)*smoothstep(-.028,.011,xy.y);
 float domeEdge=pow(1.-facing,1.72);
 radiance+=vec3(.413,.542,.636)*domeEdge*(.44+viewSky);
 radiance+=vec3(.27,.22,.18)*(1.-smoothstep(-.01,.004,R.y))*.23;
 // The fluid turns up to meet the moving lid. Measure distance
 // across the lid rather than along image Y, then project its slope
 // onto the globe. A strip of ceiling or sky rolls across the tear
 // as the head turns. Meniscus height varies between the puncta.
 const float dx=.000305;
 vec2 slope=(rims((xy.x+nasalShift+dx)/.0388)-rims((xy.x+nasalShift-dx)/.0388))/(2.*dx);
 vec3 toward=normalize(vec3(-slope.x,1.,0.));
 vec3 across=normalize(toward-n*dot(n,toward));
 float ripple=.000243*sin(387.*xy.x-.69*side)+.000063*sin(1037.*xy.x);
 float height=.00293+.00162*duct+.00066*sin(179.*xy.x-.39*side)+.00028*sin(723.*xy.x+side);
 float span=max(0.,lower*toward.y-.00066+ripple);
 float water=1.-smoothstep(.0003,height+.00085,span);
 float tilt=1.62*exp(-1.86*span/height);
 vec3 meniscus=normalize(n+tilt*across);
 vec3 path=orient*reflect(-V,meniscus);
 vec3 insideLight=textureLod(room,path,2.06).rgb;
 #ifdef HOUSE
 float sheen=pow(max(0.,dot(path,skyAxis)),36.);
 float beamSheen=pow(max(0.,dot(path,light)),183.)*sunlight(worldPoint);
 vec3 layer=insideLight*.21+vec3(.86,.92,1.)*(.045+.86*skyWeight*sheen+beamSheen);
 layer+=vec3(.73,.82,.91)*diffusePane*pow(max(0.,dot(path,bounce)),90.);
 #else
 float shine=pow(max(0.,dot(path,normalize(vec3(.01,.87,.48)))),21.);
 float bar=pow(max(0.,dot(path,normalize(vec3(-.87,.41,.21)))),38.);
 float thin=pow(max(0.,dot(path,curtain)),68.);
 float daylight=.017+.073*smoothstep(-.34,.89,path.y);
 vec3 layer=insideLight*.168+vec3(.84,.917,.97)*(daylight+.36*shine+1.35*bar+.84*thin);
 // The wet lash line is a second refracting surface with its
 // own orientation. A few bright points appear and travel where
 // a narrow slice of sky is visible over the adjacent cheek.
 float beamSheen=pow(max(0.,dot(path,normalize(vec3(-.61,.74,.24)))),194.);
 layer+=vec3(.79,.9,.97)*beamSheen*.73;
 #endif
 float lidBounce=(.24+.17*poolSide)*water*(1.-blink);
 color=mix(color,vec3(.14,.108,.083)*(.32+.7*lightIn),lidBounce);
 float broken=.6+.29*sin(xy.x*223.+.37*sin(xy.x*711.))+.11*sin(1440.*xy.x);
 vec3 film=radiance*fresnel*visible;
 film+=layer*water*(.136+.819*broken)*(1.-blink)*smoothstep(.00003,.00054,span);
 float thread=exp(-sq((upper/sqrt(1.+sq(slope.y))-.001-.00014*sin(264.*xy.x))/.00041));
 film+=vec3(.092,.096,.11)*thread*(.25+.7*broken)*wall;
 float tear=exp(-sq((margin+.0316)/.0012)-sq((span-.00138)/.00076));
 film+=vec3(.309,.325,.34)*tear*smoothstep(0.,.004,upper);
 gl_FragColor=vec4(color*(1.-fresnel)+film,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,li=new WeakMap;function B0(t){const o=li.get(t);if(o){const a=new Co().setIndex(o.index);for(const[e,i]of Object.entries(o.attributes))a.setAttribute(e,i);return a}const s=new ba(.0515,192,144),n=s.attributes.position;for(let a=0;a<n.count;a++){if(n.getZ(a)<=0)continue;const e=Math.max(0,1-(n.getX(a)**2+n.getY(a)**2)/.0398**2);n.setZ(a,n.getZ(a)+.0034*e*e)}return s.computeVertexNormals(),t&&li.set(t,s),s}function x1(t,o,s,n,a,e,i=[1,1,1]){const c=B0(a),h=a??D0(t.parent,s),d=[-1,1].map(m=>{const g=new Cn(new Float32Array(514),257,1,za,Ln);g.minFilter=g.magFilter=ro;const p={...e?.uniforms??n,...h.uniforms,rimTex:{value:g},side:{value:m},nasalShift:{value:0},adult:{value:0},blink:{value:0},dilation:{value:.34},gaze:{value:new it},orient:{value:new xi},irisTone:{value:new it(...i)},irisTex:{value:o},room:{value:h.tex}},y=new jt({uniforms:p,vertexShader:O0,defines:e?{HOUSE:1}:{},fragmentShader:(e?Qi:ls)+N0}),x=new ho(c,y);return x.name="Cornea and anterior chamber",x.position.set(Sa*m,is,Qn-.0018*m),x.rotation.y=m*Cs,x.scale.x=m,x.updateMatrix(),t.add(x),{side:m,ball:x,u:p}}),l=new Dt,r=new it,f=new it;let u=0;function w(m,g,p,y,x=1){h.capture(p,m,g);const M=Math.max(0,Math.min(.1,m.time-u));r.setFromMatrixColumn(g,2).normalize();const z=Math.max(0,e?r.dot(e.uniforms.key.value):-.78*r.x+.618*r.y-.19*r.z);f.set(0,is,Qn+.051).applyMatrix4(g);const T=e?e.update(f,m.time):E0(n,f),A=Math.max(.23*m.alert,.157*(m.attention??0))+.12*(m.hunt?.load||0),S=Math.max(0,e?e.uniforms.skyWeight.value*r.dot(e.uniforms.skyAxis.value):-.893*r.x+.447*r.y),_=.31*S+(.23+.46*T)*z,v=.418*_/(_+.366),k=m.maddie?.077*_/(.11+_):0,b=Math.min(.9,.491+A*(1-.25*S)+.028*m.pleasure-v-k+.01*m.breath),L=y?1-x:0,E=L?m.gazeX+L*(y.gazeX-m.gazeX):m.gazeX,P=L?m.gazeY+L*(y.gazeY-m.gazeY):m.gazeY;for(const{u:I,side:D,ball:B}of d){I.adult.value=+!!m.maddie;const H=Qn-.0018*D+(m.maddie?Vi:0);B.position.z!==H&&(B.position.z=H,B.updateMatrix()),l.multiplyMatrices(g,B.matrix),r.setFromMatrixColumn(l,2),I.orient.value.setFromMatrix4(l).multiplyScalar(1/r.length());const q=b<I.dilation.value?5.9:2.7;I.dilation.value+=(b-I.dilation.value)*(1-Math.exp(-M*q));const j=ia(m,D);I.blink.value=L?j+L*(ia(y,D)-j):j,I.nasalShift.value=qi(I.blink.value);const N=I.rimTex.value;for(let X=0;X<=256;X++){const[oe,ee]=Gi(X/128-1,I.blink.value,D,P,m.maddie);N.image.data[X*2]=oe,N.image.data[X*2+1]=ee}N.needsUpdate=!0,I.gaze.value.set(E*Oi,P*Ui(m.track)-Ni,m.vergence??0)}u=m.time}return Object.assign(w,{room:h.uniforms})}function U0(t,o,s,n){const a=o.geometry,e=1536,i=new vo(e,e,{type:wo,format:za,minFilter:dn,magFilter:Yt,generateMipmaps:!0}),c=new sn(-1.88,1.88,1.88,-1.88,.1,5.3),h=new jo;h.background=new Ao(16777215);const d=`
  void main(){
   float d=gl_FragCoord.z*2.-1.;
   gl_FragColor=vec4(d,d*d,0.,1.);
  }`;function l(_,v){const k=new jt({uniforms:s,vertexShader:v,fragmentShader:d,side:Po,toneMapped:!1}),b=new ho(_,k);return b.frustumCulled=!1,h.add(b),b}const r="void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";l(t.geometry,r);const f=t.getObjectByName("Tongue curl"),u=l(f.geometry,r);u.matrixAutoUpdate=!1;const w=new Ps;for(const[_,v]of Object.entries(a.attributes))w.setAttribute(_,v);w.setIndex(a.index),w.instanceCount=Math.min(368e3,a.instanceCount);const g=(_=>n.slice(0,n.indexOf(" vec4 view="))+`
    vec4 v=modelViewMatrix*vec4(h,1.);
    vec3 t=mat3(modelViewMatrix)*tangent;
    v.xy+=normalize(vec2(-t.y,t.x)+vec2(.0001))*position.x*${_};
    gl_Position=projectionMatrix*v;
  }`)(".00125*(1.-.8*u)");l(w,g);const p=new Dt,y=new ho(new ki(2,2),new jt({vertexShader:"void main(){gl_Position=vec4(2.,2.,2.,1.);}",fragmentShader:"void main(){discard;}",colorWrite:!1,depthWrite:!1,side:Po}));y.name="Groom shadow",y.frustumCulled=!1,y.castShadow=!0,y.customDepthMaterial=new jt({uniforms:{front:{value:i.texture},fromLight:{value:p}},vertexShader:`
   uniform mat4 fromLight;
   varying vec2 st;
   varying float scale;
   void main(){
    mat4 toRoom=projectionMatrix*modelViewMatrix*fromLight;
    st=uv;scale=.5*toRoom[2].z;
    gl_Position=toRoom*vec4(position.xy,0.,1.);
   }`,fragmentShader:`
   #include <packing>
   uniform sampler2D front;
   varying vec2 st;
   varying float scale;
   void main(){
    ivec2 dim=textureSize(front,0);
    ivec2 ij=ivec2(st*vec2(dim));
    float first=1.,second=1.,third=1.;
    // Use the third arrival. Unlike a single nearest sample this
    // ignores a lone guard hair crossing the open air in front of
    // a leg, but still resolves the denser tips behind it.
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
     float q=texelFetch(front,clamp(ij+ivec2(i,j),ivec2(0),dim-1),0).r;
     third=min(third,max(second,q));
     second=min(second,max(first,q));
     first=min(first,q);
    }
    if(third>=1.)discard;
    float d=gl_FragCoord.z+third*scale;
    gl_FragDepth=d;
    gl_FragColor=packDepthToRGBA(d);
   }`}),t.add(y);const x=new vo(e,e,{depthBuffer:!1,type:wo,format:ka,magFilter:Yt,minFilter:dn,generateMipmaps:!0}),M=new jo;M.background=new Ao(0);const z=new jt({uniforms:s,side:Po,depthWrite:!1,depthTest:!1,blending:Ta,blendEquation:zr,blendSrc:In,blendDst:In,transparent:!0,toneMapped:!1,vertexShader:g,fragmentShader:`
    uniform sampler2D opticalMap;
    void main(){
     vec2 uv=gl_FragCoord.xy/vec2(textureSize(opticalMap,0));
     float front=textureLod(opticalMap,uv,0.).x;
     float x=(gl_FragCoord.z*2.-1.-front)*2.6;
     // Integrals of density up to 2, 7, 16 and 38 mm in model units.
     gl_FragColor=clamp((vec4(.0074,.026,.059,.141)-x)/vec4(.0074,.0186,.033,.082),0.,1.);
    }`});z.forceSinglePass=!0;const T=new ho(w,z);T.frustumCulled=!1,M.add(T),s.deepMap={value:x.texture};const A=new Dt,S=new Dt;return s.opticalMap={value:i.texture},s.lightSpace={value:S},_=>{u.visible=f.visible,u.visible&&(u.matrix.copy(f.matrix),u.matrixWorldNeedsUpdate=!0),A.copy(t.parent.matrix).invert(),c.position.copy(s.sun.value).transformDirection(A).multiplyScalar(2.7),c.lookAt(0,0,0),c.updateMatrixWorld(),S.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),p.copy(S).invert();const v=_.getRenderTarget();try{_.setRenderTarget(i),_.render(h,c),_.setRenderTarget(x),_.render(M,c)}finally{_.setRenderTarget(v)}}}const Ra=`
uniform sampler2D opticalMap,deepMap;
uniform mat4 lightSpace;
float visibility(vec2 moments,float z){
 float d=max(0.,z-moments.x);
 float variance=max(.000055,moments.y-moments.x*moments.x);
 return variance/(variance+d*d);
}
float sunTransmission(vec3 samplePoint){
 vec3 p=(lightSpace*vec4(samplePoint,1.)).xyz;
 vec2 uv=p.xy*.5+.5;
 vec2 nearMoments=textureLod(opticalMap,uv,1.21).xy;
 vec4 density=textureLod(deepMap,uv,1.21);
 float distanceIntoCoat=max(0.,(p.z-nearMoments.x)*2.6-.0014);
 vec4 amount=clamp((distanceIntoCoat-vec4(0.,.0074,.026,.059))/vec4(.0074,.0186,.033,.082),0.,1.);
 float coverage=dot(amount,vec4(density.x,density.yzw-density.xyz));
 float transmission=exp(-.33*max(0.,coverage));
 vec2 softMoments=textureLod(opticalMap,uv,3.55).xy;
 return .71*transmission*visibility(nearMoments,p.z-.003)+.29*visibility(softMoments,p.z-.0027);
}
`,Ho=()=>new it;function q0(t,o){const s=Ho(),n=Ho(),a=Ho(),e=Ho(),i=Ho(),c=Ho(),h=[Ho(),Ho(),Ho()],d=Ho().set(0,1,0);let l=0,r=1,f=0;const u=t.legs.filter(p=>p.fore),w=[.066,.066,.099];function m(p,y){const x=t.head.m.elements;s.set(x[1],x[5],x[9]),r=s.length(),s.multiplyScalar(1/r),l=(x[13]+.706)/r,f=2;for(let M=0;M<2;M++){const z=u[M].foot;h[M].copy(z.p).add(n.set(0,-.004,.031)).applyMatrix4(z.m).applyMatrix4(y)}if(p.toy){const M=h[f++];M.copy(p.toy).sub(p.pos).applyAxisAngle(d,-p.heading),M.y-=.727,M.applyMatrix4(y)}}function g(p,y,x,M){c.fromBufferAttribute(p,x);const z=M*o;let T=c.dot(s)+l<z?1:0;for(let A=0;A<f;A++)h[A].distanceToSquared(c)<(z+w[A])**2&&(T|=2<<A);if(T)for(let A=0;A<9;A++){let S=12e-6,_=0;for(let b=1;b<=o;b++){if(n.fromBufferAttribute(p,x+2*b),T&1){const L=-(n.dot(s)+l);L>S&&(e.copy(s),S=L,_=b)}for(let L=0;L<f;L++){if(!(T&2<<L))continue;a.subVectors(n,h[L]);const E=w[L]/r-a.length();E>S&&(e.copy(a).normalize(),S=E,_=b)}}if(!_)break;let v=0;for(let b=0;b<_;b++){const L=(b+.5)/_;i.fromBufferAttribute(y,x+2*b),v+=M*L*(2-L)*Math.max(.055,1-i.dot(e)**2)}const k=Math.min(.69,S*1.005/v);n.copy(c);for(let b=0;b<=o;b++){const L=x+2*b,E=Math.min(1,(b+.5)/_);i.fromBufferAttribute(y,L).addScaledVector(e,k*E*(2-E)).normalize();for(let P=L;P<L+2;P++)p.setXYZ(P,n.x,n.y,n.z),y.setXYZ(P,i.x,i.y,i.z);n.addScaledVector(i,M)}}}return{prepare:m,bend:g}}const js=[];for(const t of[-1,1])for(let o=0;o<4;o++)for(let s=0;s<4;s++){const n=o*4+s+.23*t,a=.03+.0138*s+.0034*(o%2)+.0029*Math.sin(15*n),e=.343+.009*o+.0028*Math.cos(9*n)+(.11+.037*o)*(a-.049)-2.7*(a-.051)**2;js.push({x:t*a,y:e,row:o,k:s,side:t})}function V0(){const s=new Uint8Array(131072);for(const{x:a,y:e,k:i,row:c}of js){const h=(a+.128)*2e3,d=(e-.28)*2e3,l=4.9+.48*i+.85*Math.sin(c*13+i+.13*a);for(let r=Math.floor(d)-17;r<=d+17;r++)for(let f=Math.floor(h)-17;f<=h+17;f++){const u=((f+.5-h)**2+.81*(r+.5-d)**2)/(l*l);s[r*512+f]=Math.max(s[r*512+f],Math.round(177*Math.exp(-u)+76*Math.exp(-u*.34)))}}const n=new Cn(s,512,256,Is);return n.magFilter=n.minFilter=Yt,n.needsUpdate=!0,n}function H0(t,o,s,n,a){if(s<.884||o<.321||o>.405||Math.abs(t)>.117)return 1;let e=0,i=0,c=0;for(const h of js){const d=(t-h.x)*h.side;if(d<-.015||d>.022)continue;const l=o-h.y-(.12+.038*h.row)*d;if(Math.abs(l)>.015)continue;const r=.0039+42e-5*h.k,f=(d/r)**2+(l/.0036)**2,u=Math.exp(-f*1.33),w=Math.exp(-((Math.sqrt(f)-1.42)**2)*2.5),m=Math.exp(-(((d-.003)/.009)**2+(l/.0043)**2));e+=l*195*m,i+=u,c+=w}return n[a]+=.59*Math.sign(t)*e,n[a+2]+=.43*c-.81*i,1-.72*i+.16*c}function Y0(t){const o=t.hitTest?null:new ho(t.surface,new Sn({side:Po})),s=new Tr(Te(),Te(0,0,-1)),n=Te(),a=t.surface.attributes.position;return(e,i)=>{s.ray.origin.set(e,i,1.1);const c=e+","+i;let h=t.follicles?.get(c);h||(h=t.hitTest?t.hitTest(s):s.intersectObject(o,!1)[0],t.follicles?.set(c,{face:h.face,barycoord:h.barycoord}));const{a:d,b:l,c:r}=h.face,f=h.barycoord;return(u,w)=>u.fromBufferAttribute(a,d).multiplyScalar(f.x).addScaledVector(n.fromBufferAttribute(a,l),f.y).addScaledVector(n.fromBufferAttribute(a,r),f.z).applyMatrix4(w)}}let An;function v1(t,o,s={}){const n=[],a=[],e=[],i=Y0(o),c=41,h=q0(o,c),d=[-1,1].flatMap(T=>[0,1,2,3].map(A=>({side:T,k:A,row:4,x:T*(.063+.012*A+.006*Ye(A*4.53+T)),y:.528+.006*A+.006*ve(7*A+T)})));for(const{side:T,k:A,row:S,x:_,y:v}of[...js,...d]){const k=S===4,b=S*4+A,L=ve(b*39.35+T),E=Ye(73*b+.57*T),P=Ye(45.67*b+1.03*T+.27*L),I=k?.099+.019*A+.022*E:(.193+.037*A+.033*L+.034*P)*((T<0?[3,8,13]:[1,7,12]).includes(b)?.61:1),D=k?.37+.28*E:.443-.096*A+.142*E+.062*L,B=k?1.16-.135*A+.16*P:-.321+.187*S+.09*L+.083*E,H=k?.46+.16*E:.29+.128*L+.058*A,q=k?.212+.121*L:.748+.248*E+.193*P+.099*(3-S),j=n.length*2*(c+1);if(n.push({side:T,anchor:i(_,v),length:I,f:j,brow:k,azimuth:D,elevation:B,sweep:H,droop:q,a:L,b:E,c:P}),An)continue;const N=b===7?.28:(k?.511:.69)+.17*L+.061*P,X=(k?.412:.69+.059*A)+.13*E+.069*P;for(let oe=0;oe<=c;oe++){const ee=oe/c;for(let le of[-1,1])a.push(le,ee,N*(.32+.68*R(.014,.147,ee)),X*(.65+.35*R(0,.075,ee)));const ne=j+oe*2;oe<c&&e.push(ne,ne+1,ne+2,ne+2,ne+1,ne+3)}}const l=new Co;An?l.setIndex(An.index):(l.setIndex(e),An={index:l.index,width:new Fs(a,4)});const r=new eo(new Float32Array(An.width.count*3),3),f=r.clone();l.setAttribute("position",r),l.setAttribute("axis",f),l.setAttribute("widthColor",An.width);const u=Object.assign(s,{skull:{value:o.head.m},height:{value:1},maddie:{value:0}}),w=new jt({side:Po,transparent:!0,depthWrite:!0,uniforms:u,defines:s.skyAxis?{HOUSE:1}:{},vertexShader:(s.skyAxis?Qi:Ra+ls)+`
 attribute vec3 axis;
 attribute vec4 widthColor;
 varying float coord,strength;
 varying vec3 tint;
 uniform float height,maddie;
 uniform mat4 skull;
 void main(){
   vec4 v=modelViewMatrix*vec4(position,1.);
   vec3 n=normalize(cross(v.xyz,mat3(modelViewMatrix)*axis));
   float pixel=-2.*v.z/(height*projectionMatrix[1][1]);
   float radius=.000373*widthColor.w*pow(1.-widthColor.y,.67);
   // Most hairs disappear into their pad, with a few stronger
   // guard hairs retaining the light farther toward the tip.
   float guard=smoothstep(.46,.86,widthColor.z);
   float emergence=smoothstep(.03,.22,widthColor.y);
   float taper=(.93+.35*guard)*(.51+.49*emergence);
   radius*=mix(1.,taper,maddie);
   vec3 T=normalize(mat3(modelMatrix)*axis);
   #ifndef HOUSE
   vec3 key=normalize(vec3(-8.,6.26,-2.21));
   #endif
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vec3 toEye=normalize(cameraPosition-world);
   // Trace along the actual shaft. A hair passing in front of the pad
   // can emerge from the shadow of the face into a shaft of sunlight.
   float sky=smoothstep(.007,.146,world.y);
   #ifdef HOUSE
   float exposure=sunlight(world);
   vec3 soft=skyAxis;
   #else
   vec3 local=(skull*vec4(position,1.)).xyz;
   float exposure=sunTransmission(local)*windowSun(world);
   vec3 soft=normalize(vec3(-7.96,4.76,.13)-world);
   #endif
   float satin=exp(-13.*pow(abs(dot(T,normalize(toEye+soft))+.081),2.));
   float sheen=sqrt(max(0.,1.-pow(abs(dot(T,soft)),2.)));
   float glint=pow(max(0.,1.-abs(dot(T,normalize(key+toEye))-.065)),9.);
   v.xyz+=n*widthColor.x*(radius+pixel);
   coord=widthColor.x;strength=radius/pixel;
   vec3 reflected=vec3(.36,.322,.285)*(.67+.33*sky);
   reflected+=vec3(.74,.848,1.)*(.219*sheen+.32*satin)*(.51+.49*sky);
   float through=pow(max(0.,dot(key,-toEye)),3.);
   vec3 lit=vec3(.923,.788,.613)*exposure*(.55+.32*(1.-abs(dot(key,T)))+1.18*glint+1.04*through);
   // The exposed, pale shafts reflect the window in a narrow band,
   // particularly where they curve down away from the white cheek.
   float pane=pow(max(0.,dot(soft,-toEye)),2.);
   float ribbon=pow(satin,5.);
   reflected+=maddie*vec3(.91,.96,1.)*(.17*sheen+.39*satin+.69*ribbon+.47*pane);
   tint=widthColor.z*(reflected+lit);
   #ifdef HOUSE
   // Only the middle of mature, broadside cheek hairs catches enough
   // light to separate from a pale sofa. Leave roots and tips soft.
   if(maddie>.5){
     float shaft=smoothstep(.69,.88,widthColor.w)*smoothstep(.35,.56,widthColor.z)
                *smoothstep(.12,.31,widthColor.y)*(1.-smoothstep(.66,.92,widthColor.y));
     float broad=1.-smoothstep(.51,.89,abs(dot(T,toEye)));
     float fine=shaft*broad*(1.-smoothstep(.22,.56,strength));
     float silver=smoothstep(.47,.94,.64*guard+.56*satin+.26*glint);
     tint*=mix(1.,mix(.43,1.93,silver),fine);
     strength*=1.+.43*fine;
   }
   #endif
   gl_Position=projectionMatrix*v;
 }`,fragmentShader:`
 varying float coord,strength;
 varying vec3 tint;
 void main(){
   float d=abs(coord)*(strength+1.);
   float a=(1.-smoothstep(max(0.,strength-.68),strength+.88,d))*min(1.,strength*1.9);
   if(a<.011)discard;
   gl_FragColor=vec4(tint,.92*a);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`});w.forceSinglePass=!0;const m=new ho(l,w);m.frustumCulled=!1,m.renderOrder=5,t.add(m);const g=new bn,p=new Dt,y=Te();let x=0,M=0,z=-1;return(T,A)=>{p.copy(o.head.m).invert(),h.prepare(T,p);const S=z<0?1:T.time-z;x+=(T.yaw-x)*(1-Jt(-S*15)),M+=(T.pitch-M)*(1-Jt(-S*17)),z=T.time;const _=.34*Math.tanh((x-T.yaw)*2.54),v=.26*Math.tanh((M-T.pitch)*2.61);w.uniforms.maddie.value=T.maddie?1:0,w.uniforms.height.value=A.getDrawingBufferSize(g).y;for(const{side:k,anchor:b,length:L,f:E,brow:P,azimuth:I,elevation:D,sweep:B,droop:H,a:q,b:j,c:N}of n){b(y,p);const X=k<0?T.face.left:T.face.right,oe=.363*T.face.reach-.19*T.sleep+.063*T.face.lift-.18*T.annoy+.028*T.breath+.076*T.face.scent,ee=(P?.22:1)*(oe-.48*X+.11*T.swat),ne=.064*T.chin-.082*T.sleep+.027*ve(T.time*2+q*.4)*T.walk+.12*X,le=T.maddie&&!P,se=le?.234+.115*N-.202*D:0,Q=le?.044+.036*q+.026*X:0,F=le?R(-.102,.176,D):0,U=le?.103+.431*F:0,O=le?ee-(.35+.54*F)*Math.max(0,ee):ee,$=le?.84*Math.max(0,I+Q-.421):0,Z=I-$,ae=D-.147*F,fe=L/c;let ue=y.x,pe=y.y,de=y.z-.0012;for(let ie=0;ie<=c;ie++){const C=ie/c,te=C*C,G=(.012*j+.032*te)*ve(C*(6.17+2.91*q)+N*4.7),J=U?U*(.54+.46*R(.008,.185,C)):0,K=Z-J+Q*(1-1.7*te)+O-B*(.77*C+.23*te)+G-k*_*te,me=ae+Q*(1-1.6*C)+ne-H*(.35*C+.65*te)-se*C+.63*G+v*te,ge=k*Ye(me)*Ye(K),re=ve(me),ce=Ye(me)*ve(K);for(let xe=0;xe<2;xe++)r.setXYZ(E+2*ie+xe,ue,pe,de),f.setXYZ(E+2*ie+xe,ge,re,ce);ue+=fe*ge,pe+=fe*re,de+=fe*ce}P||h.bend(r,f,E,fe)}r.needsUpdate=f.needsUpdate=!0}}function G0(t){const{rest:o,texture:s,rows:n}=t,a=s.image.data,e=n*512*4,{min:i,max:c,floor:h,sqrt:d}=Math,l=[],r=[];for(let A=0;A<o.count;A++){const S=o.getY(A),_=o.getZ(A);_<-.536||(S<-.352&&l.push(4*A),S>-.293&&S<.143&&_<.751&&r.push(4*A))}const f=new Float32Array(4*o.count),u=32,w=u*u,m=new Int32Array(u*w),g=new Int32Array(m.length),p=new Float32Array(l.length*6),y=new Int32Array(l.length),x=16*(w+u+1),M=1/Math.sqrt(183);let z=!1;function T(A){const S=i(1,1.51*c(A.lie,A.sit,A.stretch*.63));if(z&&f.fill(0),z=S>.001,!!z){m.fill(0);for(let _=0;_<l.length;_++){const v=l[_],k=x+h(9*a[v])+u*h(9*a[v+1])+w*h(9*a[v+2]);y[_]=k,m[k]+=6}for(let _=0,v=0;_<m.length;_++)v+=m[_],m[_]=g[_]=v;for(let _=0;_<l.length;_++){const v=l[_],k=m[y[_]]-=6;p[k]=a[v],p[k+1]=a[v+1],p[k+2]=a[v+2],p[k+3]=a[v+e],p[k+4]=a[v+e+1],p[k+5]=a[v+e+2]}for(const _ of r){if(a[_+1]>-.14)continue;const v=_+e,k=v+e,b=a[v],L=a[v+1],E=a[v+2],P=a[k],I=a[k+1],D=a[k+2],B=.044-.016*c(0,-o.getY(_/4)*3),H=.645*B-B*(b*P+L*I+E*D),q=a[_]+H*b+B*P,j=a[_+1]+H*L+B*I,N=a[_+2]+H*E+B*D;let X=0,oe=0,ee=0,ne=1e-4,le=0,se=0;const Q=h(9*(q+M)),F=h(9*(j+M))*u,U=h(9*(N+M))*w;for(let ae=h(9*(q-M));ae<=Q;ae++)for(let fe=h(9*(j-M))*u;fe<=F;fe+=u)for(let ue=h(9*(N-M))*w;ue<=U;ue+=w){const pe=x+ae+fe+ue;for(let de=m[pe],ie=g[pe];de<ie;de+=6){const C=q-p[de],te=j-p[de+1],G=N-p[de+2],J=1-183*(C*C+te*te+G*G);if(J<=0)continue;const K=p[de+3],me=p[de+4],ge=p[de+5],re=.66-.69*(b*K+L*me+E*ge),ce=C*K+te*me+G*ge,xe=1.06+18*ce;if(re<=0||xe<=0)continue;const Se=J*J*i(1,re,xe);X+=K*Se,oe+=me*Se,ee+=ge*Se,ne+=Se,se+=ce*Se,le=c(le,Se)}}if(le===0)continue;const O=i(0,b*X+L*oe+E*ee),$=i(1,c(0,(.023-se/ne)*22)),Z=.306*S*$*$*(3-2*$)*le/c(.48*ne,d(X*X+oe*oe+ee*ee));X-=.84*O*b,oe-=.84*O*L,ee-=.84*O*E,f[_]=X*Z,f[_+1]=oe*Z,f[_+2]=ee*Z}}}return{force:f,update:T}}const ua=.023,_s=96,pa=8,ma=12,hi=`
 const float cell=${ua};
 const vec3 box=vec3(${_s}.,${_s*2}.,${pa*ma}.);
 const vec2 tiles=vec2(${pa}.,${ma}.);
 vec3 layer(vec3 p){return (p.xzy-vec3(0.,0.,.31))/cell+.5*box;}
 vec2 coord(vec2 base,float slice){
  return (base+vec2(mod(slice,tiles.x),floor(slice/tiles.x)))/tiles;
 }
`;function X0(t,o,s,n,a,e){const i=new vo(_s*pa,_s*2*ma,{type:wo,depthBuffer:!1,minFilter:Yt,magFilter:Yt}),c=new vo(512,s.rows.value,{type:wo,depthBuffer:!1,minFilter:ro,magFilter:ro}),h=new jo,d=new jo,l=new sn(-1,1,1,-1,.01,1),r=new Co,f=new Co;for(const x in o.attributes)r.setAttribute(x,o.attributes[x]);for(const x of["position","normal"])f.setAttribute(x,t.geometry.attributes[x]);const u=Math.floor(r.attributes.position.count/7);r.setIndex(new eo(Uint32Array.from({length:u},(x,M)=>M*7),1));const w={depthWrite:!1,depthTest:!1,toneMapped:!1};for(const x of[0,1]){const M=new un(r,new jt({...w,transparent:!0,blending:Ta,blendSrc:In,blendDst:In,uniforms:{...s,worldFromBody:{value:e.matrix},next:{value:x},mass:{value:a/(u*ua*ua)}},vertexShader:hi+`
    uniform mat4 worldFromBody;
    uniform float next,mass;
    attribute float rate;
    varying vec4 source;
   `+n.replace("float u=position.y;","float u=.69+.25*gene.x;")+`
    vec3 q=layer(h);
    float slice=floor(q.z-.5)+next;
    vec2 uv=coord(q.xy/box.xy,slice);
    gl_Position=vec4(uv*2.-1.,0.,1.);
    gl_PointSize=4.;
    vec3 bound=min(q,box-q);
    float edge=smoothstep(2.,5.,min(bound.x,min(bound.y,bound.z)));
    float w=mass*rate*edge*max(0.,1.-abs(q.z-.5-slice));
    vec3 P=(worldFromBody*vec4(h,1.)).xyz;
    vec3 N=normalize(mat3(worldFromBody)*n);
    vec3 dye=texelFetch(coatAtlas,ivec2(gl_VertexID%2048,gl_VertexID/2048),0).rgb;
    float free=sampleTriangle(hemisphere,0).w;
    vec3 diffuse=bouncedLight(P,N,dye,.5+.5*N.y,1.);
    float incidence=clamp(dot(N,normalize(sun)),0.,1.);
    float key=windowSun(P)*sunTransmission(h)*incidence;
    vec3 light=diffuse*mix(.22,1.,free*origin.w)+vec3(1.35,1.13,.89)*key;
    source=w*vec4(light*dye*smoothstep(-.755,-.621,h.y),1.);
   }`,fragmentShader:`
    varying vec4 source;
    void main(){
     vec2 r=gl_PointCoord*2.-1.;
     float k=max(0.,1.-dot(r,r));
     gl_FragColor=.23873*k*k*source;
    }`}));M.frustumCulled=!1,h.add(M)}const m=38,g=Array.from({length:m},(x,M)=>{const z=1-2*(M+.5)/m,T=Math.sqrt(1-z*z),A=M*2.399963+.171;return new it(T*Math.cos(A),z,T*Math.sin(A))}),p=new un(f,new jt({...w,uniforms:{field:{value:i.texture},dirs:{value:g},worldFromBody:{value:e.matrix}},vertexShader:hi+`
   uniform vec3 dirs[${m}];
   uniform highp sampler2D field;
   uniform mat4 worldFromBody;
   varying vec4 returned;
   vec4 sampleLight(vec3 q){
    vec2 base=clamp(q.xy,vec2(.5),box.xy-.5)/box.xy;
    float k=clamp(q.z-.5,0.,box.z-1.001);
    vec4 a=textureLod(field,coord(base,floor(k)),0.);
    vec4 b=textureLod(field,coord(base,floor(k)+1.),0.);
    return mix(a,b,fract(k));
   }
   // The throat and the inside of the legs can face the window
   // while seeing little of it. Measure the sky that actually reaches
   // the surface through the rest of the coat. The sub-centimeter
   // contact shadows inside each tuft use the finer density atlas.
   float windowView(vec3 p,vec3 n,vec3 q){
    vec3 pane=vec3(-7.96,4.84,0.)-(worldFromBody*vec4(p,1.)).xyz;
    float light=.05,weight=.05;
    for(int i=-1;i<=1;i++)for(int k=-1;k<=1;k++){
     vec3 d=pane+vec3(0.,float(i)*2.58,float(k)*3.06);
     float w=1./dot(d,d);
     vec3 toward=normalize(d*mat3(worldFromBody));
     float facing=dot(toward,n);
     if(facing<-.04)continue;
     float gain=(facing+.04)*w*75.;
     float depth=0.;
     for(int j=0;j<12;j++){
      float t=float(j);
      float r=2.21+t*(1.36+.205*t);
      depth+=sampleLight(q+r*toward.xzy).a*(1.36+.41*t);
     }
     light+=gain*exp(-1.19*depth);
     weight+=gain;
    }
    return light/weight;
   }
   void main(){
    vec3 n=normalize(normal);
    vec3 q=layer(position+n*.029);
    vec4 sum=vec4(0.);
    float total=.001;
    // Fixed directions in model space. The cosine weight vanishes
    // smoothly as a direction falls behind the horizon of a vertex.
    for(int i=0;i<${m};i++){
     float weight=dot(n,dirs[i]);
     if(weight<=0.)continue;
     vec3 ray=dirs[i].xzy;
     float open=1.;
     for(int j=0;j<8;j++){
      float t=float(j);
      float travel=1.32+t*(.957+.134*t);
      vec4 s=sampleLight(q+travel*ray);
      float tau=1.23*(.957+.268*t)*s.w;
      float opacity=1.-exp(-tau);
      float visible=weight*open*opacity;
      sum+=vec4(s.rgb/max(.001,s.w),1.)*visible;
      open*=1.-opacity;
     }
     total+=weight;
    }
    returned=vec4(sum.rgb/total,windowView(position,n,q));
    vec2 id=vec2(gl_VertexID%512,gl_VertexID/512);
    gl_Position=vec4(2.*(id+.5)/vec2(512.,${c.height}.)-1.,0.,1.);
    gl_PointSize=1.;
   }`,fragmentShader:"varying vec4 returned;void main(){gl_FragColor=returned;}"}));p.frustumCulled=!1,d.add(p),s.coatBounce={value:c.texture};const y=new Ao;return x=>{const M=x.getRenderTarget(),z=x.getClearAlpha();x.getClearColor(y);try{x.setClearColor(0,0),x.setRenderTarget(i),x.render(h,l),x.setRenderTarget(c),x.render(d,l)}finally{x.setClearColor(y,z),x.setRenderTarget(M)}}}const Es=224,ga=.0089,ya=16,tr=`
 const vec3 cells=vec3(${Es}.,${Es*2}.,${ya**2}.);
 const float pitch=${ga};
 vec3 voxel(vec3 p){
  return (p.xzy-vec3(0.,0.,.319))/pitch+cells*.5;
 }
 vec2 tile(float z){
  return vec2(mod(z,16.),floor(z/16.));
 }
`,$0=tr+`
 uniform highp sampler2D densityMap;
 float matter(vec3 at){
  vec3 q=voxel(at);
  // Border cells are kept clear between adjacent horizontal slices.
  vec2 base=clamp(q.xy,vec2(.5),cells.xy-.5)/cells.xy;
  float w=clamp(q.z-.5,0.,254.999);
  float lower=floor(w);
  vec2 uv=(tile(lower)+base)/16.;
  vec2 next=(tile(lower+1.)+base)/16.;
  return mix(textureLod(densityMap,uv,0.).r,textureLod(densityMap,next,0.).r,fract(w));
 }
`;function W0(t,o,s,n,a,e){const i=new vo(Es*ya,Es*ya*2,{format:Is,type:wo,depthBuffer:!1,minFilter:Yt,magFilter:Yt}),c=new vo(2048,Math.ceil(o.instanceCount/2048),{depthBuffer:!1,minFilter:ro,magFilter:ro}),h=new sn(-1,1,1,-1,0,1),d=n.slice(0,n.indexOf(" vec4 view=")),l=new Co;for(const g of["home","tri","bc","gene","lock","part","swath","rate"]){const p=o.attributes[g];p.stride=p.itemSize,l.setAttribute(g,new Aa(p,p.stride,0,p.normalized))}l.setAttribute("position",l.getAttribute("home"));const r=(g,p)=>{const y=new jo;y.background=new Ao(0);for(const x of g){const M=new un(l,new jt({...p,toneMapped:!1,depthTest:!1,depthWrite:!1,uniforms:{...p.uniforms,zSlice:{value:x}}}));M.frustumCulled=!1,y.add(M)}return y},f={...s,toRoom:{value:e.matrix},mass:{value:a/(ga*ga*o.instanceCount)}},u=r([0,1],{uniforms:f,transparent:!0,blending:Ta,blendSrc:In,blendDst:In,vertexShader:tr+`
   uniform float mass,zSlice;
   varying float amount;
   attribute float rate;
  `+d.replace("float u=position.y;","float u=.014+.98*fract(gene.x*41.631);")+`
   vec3 loc=voxel(h);
   float j=floor(loc.z-.5)+zSlice;
   vec2 a=loc.xy/cells.xy;
   vec2 xy=(tile(j)+a)/16.;
   gl_Position=vec4(xy*2.-1.,0.,1.);
   gl_PointSize=4.;
   vec3 edgeDistance=min(loc,cells-loc);
   float fade=smoothstep(2.,5.,min(min(edgeDistance.x,edgeDistance.y),edgeDistance.z));
   float fraction=max(0.,1.-abs(loc.z-.5-j));
   amount=mass*rate*fade*fraction*clamp(length0/.044,0.,1.46)*(.75+.57*(1.-u));
  }`,fragmentShader:`
   varying float amount;
   void main(){
    vec2 d=gl_PointCoord*2.-1.;
    float center=max(0.,1.-dot(d,d));
    gl_FragColor=vec4(.23873*center*center*amount,0.,0.,1.);
   }`}),w=r([0],{uniforms:{...f,densityMap:{value:i.texture}},vertexShader:$0+`
   uniform mat4 toRoom;
   varying vec4 illumination;
  `+d.replace("float u=position.y;","float u=.84;").replace(" vec4 origin=readPoint(0);",`
   if(gene.y<=.008){
    gl_Position=vec4(2.,2.,2.,1.);
    gl_PointSize=1.;
    illumination=vec4(1.);
    return;
   }
   vec4 origin=readPoint(0);`)+`
   ivec2 pixel=ivec2(gl_VertexID%2048,gl_VertexID/2048);
   gl_Position=vec4((vec2(pixel)+.5)/vec2(2048.,${c.height}.)*2.-1.,0.,1.);
   gl_PointSize=1.;
   vec3 outward=n*pitch;
   vec3 skyRay=normalize(n+.78*(vec3(-.81,.57,.11)*mat3(toRoom)))*pitch;
   float density=matter(h+.46*outward);
   float near=matter(h+1.51*outward)+matter(h+2.83*outward);
   float far=matter(h+4.29*outward)+matter(h+6.28*outward);
   float side=matter(h+1.76*skyRay)+matter(h+3.42*skyRay);
   float bed=matter(mix(p,h,.5)+outward*.26);
   float tau=density+.63*near+.75*far+.73*side;
   // Resolve shadowing between individual locks along the actual
   // sunlight ray. Start just above the shaft, then span the mantle.
   // The deeper, longer paths stay in the light-space opacity map.
   vec3 keyRay=normalize(sun*mat3(toRoom))*pitch;
   float ray=.63*matter(h+.54*keyRay)+matter(h+1.49*keyRay);
   ray+=1.33*matter(h+2.81*keyRay)+1.67*matter(h+4.45*keyRay);
   ray+=2.*matter(h+6.58*keyRay);
   illumination=exp(-vec4(1.65*tau,2.19*bed,3.1*side,2.84*ray));
  }`,fragmentShader:"varying vec4 illumination;void main(){gl_FragColor=illumination;}"});s.coatVolume={value:c.texture};const m=X0(t,l,s,d,a,e);return(g,p)=>{const y=g.getRenderTarget();try{(p<0||p===1)&&(g.setRenderTarget(i),g.render(u,h),g.setRenderTarget(c),g.render(w,h)),(p<0||p===3)&&m(g)}finally{g.setRenderTarget(y)}}}function Z0(t){const{home:o}=t.attributes,s=t.instanceCount,n=new Uint32Array(1<<19),a=new Float32Array(s),e=new Uint32Array(s);for(let d=0;d<s;d++){const l=Math.floor((o.getX(d)+.5)*64)&63,r=Math.floor((o.getY(d)+1)*32)&63,f=Math.floor((o.getZ(d)+2)*32)&127;e[d]=r<<13|f<<6|l}const i=(d,l)=>{n.fill(0);for(let r=d;r<l;r++)n[e[r]]++;for(let r=0,f=d;r<n.length;r++){const u=n[r];n[r]=f,f+=u}for(let r=d;r<l;r++)a[n[e[r]]++]=r},c=Math.min(s,368e3);i(0,c),i(c,s);const h=new Float32Array(s*4);for(const d of Object.values(t.attributes)){if(!d.isInstancedBufferAttribute)continue;const{array:l,itemSize:r}=d;for(let f=0,u=0;f<s;f++){let w=a[f]*r;for(let m=0;m<r;m++)h[u++]=l[w++]}l.set(h.subarray(0,s*r))}t.setAttribute("rank",new Ro(a,1))}const K0="vec3(.147,.053,.049)",La=`
${pc}
uniform sampler2D maskTex,follicles;
float faceLOD=0.;
uniform float jaw;
const vec3 ivory=vec3(.94,.925,.894);
const vec3 smoke=vec3(.114,.106,.101);
// A single pattern in follicle space covers the bridge, moving lids
// and temples. No eye photograph or separately projected socket patch.
float grain(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 vec4 a=vec4(i.x,i.x+1.,i.x,i.x+1.);
 vec4 b=vec4(i.y,i.y,i.y+1.,i.y+1.);
 vec4 h=fract(a*.1031+b*.11369);
 h=fract((h+19.19)*h*(h+3.71)*43.3);
 return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
}
float coatPatch(vec2 pos,vec2 center,vec2 scale,float angle,float wiggle){
 vec2 q=pos-center;
 vec2 uv=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*q/scale;
 return 1.-smoothstep(.946,1.058,length(uv)+wiggle);
}
// Register the hairline, temples and whisker pads on one rest-space
// chart. Treat the margin as a boundary. Extend the adjacent fur into
// the fold so a closing blink never samples any iris or eyelid pigment.
vec3 faceHair(vec3 coat,vec3 p,float combed){
 float x=abs(p.x), y=p.y;
 float temple=smoothstep(.093,.195,x);
 float region=smoothstep(.692,.835,p.z+.047*temple)*
              smoothstep(.274,.346,y)*(1.-smoothstep(.574,.633,y));
 if(region<=0.)return coat;
 float inner=1.-smoothstep(.028,.096,x);
 float bridge=smoothstep(.386,.48,y)*inner;
 float cheek=smoothstep(.076,.149,x);
 float sweep=.007*cheek*smoothstep(.39,.446,y);
 float orbit=smoothstep(.403,.452,y)*(1.-smoothstep(.495,.56,y));
 vec2 uv=vec2(632.+p.x*(2220.+141.*cheek-143.*bridge+96.*orbit),636.-(y-.473+.0045*orbit+sweep)*2515.);
 uv.y+=39.*(1.-smoothstep(.318,.407,y));
 uv.y+=.75*sin(p.x*247.);
 vec2 q=uv-vec2(p.x<0.?426.:838.,637.);
 q.y+=sign(p.x)*q.x*.19;
 // Pull samples out past the curve of the waterline. This correction
 // fades over the cheek, leaving connected, never circular boundaries.
 float r=length(q/vec2(94.,68.));
 vec2 offset=q*max(0.,1.15/max(.01,r)-1.);
 offset.y-=sign(p.x)*offset.x*.19;
 uv+=offset;
 uv/=1254.;
 vec3 pale=textureLod(maskTex,uv,faceLOD).rgb;
 vec3 mean=textureLod(maskTex,uv,3.35).rgb;
 vec3 pigment=vec3(.96,1.015,1.057)*pale;
 float white=smoothstep(.27,.69,mean.g);
 vec3 follicle=(pale-mean)/(mean+.092);
 vec3 dye=pigment*(.81+.24*white)+.042*white;
 dye*=1.+clamp(.84*follicle,vec3(-.29),vec3(.39));
 // Protect the thin skin of the nose, the lip and the waterline.
 float nose=(1.-smoothstep(.027,.058,x))*(1.-smoothstep(.394,.425,y));
 float allowed=mix(.493,.315,white);
 // Short hairs carry a little rust down the valley alongside
 // the bridge. The pale ridge between them continues to the nose.
 float furrow=x-.046-.253*(y-.461)-.0018*sign(p.x)-.0021*(combed-.47);
 float slope=smoothstep(.394,.432,y)*(1.-smoothstep(.459,.489,y));
 float duct=exp(-pow(abs(furrow)/.0108,2.))*slope;
 float innerBrow=exp(-pow(abs(furrow-.006)/.023,2.)-pow(abs(y-.457)/.033,2.));
 float diffuseEdge=smoothstep(.364,.431,y)*(1.-smoothstep(.466,.527,y));
 float crest=exp(-pow(abs(x-.006)/.021,2.))*diffuseEdge;
 // The exposed pink inner corners in the color study are bare tissue,
 // not dyed guard hairs. Let the moving waterline supply that color.
 float lacrimal=exp(-pow(abs(x-.052)/.024,2.)-pow(abs(y-.447)/.037,2.));
 dye=mix(dye,coat,.91*lacrimal);
 follicle*=1.-lacrimal;
 float crease=exp(-pow(abs(y-.447-.19*(x-.086))/.012,2.));
 float blaze=1.-smoothstep(.035,.078,x);
 blaze*=smoothstep(.413,.49,y);
 float strength=clamp(allowed+.13*combed+.072*crease,0.,.87)*(1.-.63*blaze);
 vec3 result=mix(coat,dye,region*strength*(1.-nose)*(1.-.78*temple));
 result*=1.-vec3(.216,.298,.302)*duct*region*(.57+.5*combed);
 result*=1.+region*(vec3(.083,.071,.067)*crest-vec3(.143,.155,.147)*innerBrow);
 result*=1.+clamp(.36*follicle,vec3(-.18),vec3(.13))*region*(1.-nose);
 return result;
}
// The color through the parting lips varies linearly with the
// square root of the open fraction. Cache the remaining weight
// after the closed-mouth tint, separately from the fixed pigment.
const vec3 lipInterior=${K0};
float partWeight=0.;
vec3 pigment(vec2 site,vec3 p,float shell){
 float ax=abs(p.x);
 float arc=abs(site.y);
 // Irregular boundaries only. Never bake crossed waves into a solid coat.
 float jag=.046*sin(p.x*79.+p.z*51.+p.y*26.+1.5*cos(29.*p.x-39.*p.y))+.026*sin(p.y*197.-p.z*209.);
 vec3 white=ivory;
 // The saddle is offset to one side. Use height around the ribcage
 // instead of planar projection so the edge turns down the flank.
 float wrap=atan(p.x,p.y-.04)*.237;
 vec2 back=vec2(wrap,p.z);
 float shoulder=coatPatch(back,vec2(-.027,.309),vec2(.073,.058),.21,jag);
 float saddle=coatPatch(back,vec2(-.108,-.094),vec2(.198,.149),-.14,jag);
 float rump=coatPatch(back,vec2(.323,-.355),vec2(.063,.097),.51,1.02*jag);
 float base=coatPatch(back,vec2(-.149,-.437),vec2(.181,.134),.22,jag);
 // Fade out angular projection at the axis where its azimuth is undefined.
 // A tongue of white comes up between the oval on the outside of
 // the thigh and the grey over the tail. Carry the white down on
 // the same side of the tail root, even when Maddie sits.
 float cutBack=smoothstep(.045,.132,p.x+.044*jag);
 float seat=smoothstep(.032,.11,p.y+.008*jag)*(1.-smoothstep(-.458,-.368,p.z));
 seat*=1.-cutBack;
 float axisFade=smoothstep(.04,.144,length(vec2(p.x,p.y-.04)));
 float saddleBase=base*axisFade;
 float field=max(max(shoulder,saddle),max(rump*axisFade,max(saddleBase,seat)));
 field*=smoothstep(-.15,.056,p.y);
 // Soft pewter ticking follows the short guard hairs on top
 // and becomes coarser as it trails away from the saddle.
 vec2 grainDir=vec2(wrap+.181*p.z+.16*p.y,p.z-.37*p.y);
 float ashLock=grain(grainDir*vec2(96.,24.));
 float ticking=grain(grainDir*vec2(341.,49.)+.77*ashLock);
 float fleck=grain(grainDir*vec2(843.,119.));
 vec3 gray=smoke*(.56+.41*ashLock+.36*ticking+.17*fleck+.39*jag);
 gray+=vec3(.107,.108,.102)*smoothstep(.46,1.,fleck)*ticking;
 gray*=.99+.144*cos(61.*p.z+1.7*sin(22.*p.x+10.*p.y));
 vec3 coat=mix(white,gray,field);
 if(site.x>.0){
   float t=site.y;
   float phase=t*47.+.68*sin(21.*t)+7.9*p.x+3.9*jag;
   phase+=.35*grain(vec2(p.z+p.y,p.x)*98.)+.74*sin(t*16.+p.y*19.);
   // Scattered guard hairs break the rings into softer pewter bands.
   float ring=smoothstep(-.94,.98,cos(phase+1.5*(ashLock-.5)+.46*ticking));
   float charcoal=max(ring,smoothstep(.86,.944,t));
   vec3 tail=mix(vec3(.176,.166,.157),vec3(.082,.075,.071),charcoal);
   tail+=vec3(.048,.046,.042)*(ticking-.5)*(1.-smoothstep(.82,.95,t));
   tail=mix(tail,vec3(.058,.052,.05),smoothstep(.90,.98,t));
   coat=mix(coat,tail*(.94+.83*jag),site.x);
 }
 // A small recessed whorl below the tail, following the moving skin.
 if(p.z<-.426&&p.z>-.496&&ax<.07&&site.x<.1){
   vec2 q=vec2(p.x,(p.y-.017)*1.36);
   float theta=atan(q.y,q.x+.00001);
   float r=length(q);
   float t=r+.0015*sin(7.*theta+r*139.)+.0008*sin(11.*theta-r*193.);
   vec3 fold=mix(vec3(.184,.104,.082),vec3(.645,.411,.367),smoothstep(.002,.014,t));
   coat=mix(fold,coat,smoothstep(.012,.024,t));
 }
 if(p.z<.435||p.y<.19)return coat;
 // Cap to the nape with an uneven white point up the forehead. A
 // separate flare on either side reaches just past the outer canthus.
 float y=p.y+.037*jag;
 float threshold=.431+.016*smoothstep(.132,.209,ax);
 // The cap ends in a low soft oval at each temple and swings
 // back up behind the cheek rather than following a horizontal seam.
 threshold+=.039*smoothstep(.144,.204,ax)*smoothstep(.637,.746,p.z);
 threshold-=.023*exp(-pow(abs(ax-.133)*28.,2.)-pow(abs(p.z-.786)*19.,2.));
 threshold-=.069*(1.-smoothstep(.525,.67,p.z));
 threshold+=.034*smoothstep(.551,.772,p.z)*(1.-smoothstep(.018,.1,ax));
 threshold-=.018*(1.-smoothstep(.51,.691,p.z));
 // Carry the temple back to the root of the ear. A faint narrowing
 // below the ear separates the cheek point from the dark nape.
 float hook=smoothstep(.53,.639,p.z)*(1.-smoothstep(.7,.79,p.z));
 threshold-=hook*smoothstep(.102,.199,ax)*(.021+.004*sign(p.x));
 float cap=smoothstep(threshold-.007,threshold+.007,y)*smoothstep(.437,.485,p.z);
 float bridge=abs(p.x+.004+.003*sin(57.*p.y));
 float blaze=.567-.103*smoothstep(.009,.075,bridge)-.025*smoothstep(.032,.062,bridge);
 blaze+=.012*sin(p.x*229.)+.005*cos(370.*p.x);
 cap*=1.-(1.-smoothstep(blaze-.008,blaze+.008,y))*smoothstep(.764,.84,p.z);
 // Low-contrast strands of darker gray sweep back from the blaze.
 float hairline=abs(p.x+.003)+.021*sin(21.*p.z-3.4*p.x)+.019*(p.z-.7);
 float striation=smoothstep(.018,.052,abs(hairline-.068));
 // Broken narrow graphite wisps lying along the grain of the crown.
 float fiber=p.x+.017*sin(17.*p.z+9.*p.x)+.002*sin(70.*p.z+29.*p.x);
 striation+=.26*sin(fiber*135.+.8*sin(fiber*99.))+.18*sin(fiber*193.-.22);
 vec3 hat=vec3(.134,.127,.116)*(.66+.375*striation);
 coat=mix(coat,hat,cap);
 if(p.z<.63)return coat;
 // Sample only the muzzle, the top of the crown and the ear leather
 // from the color reference. Both halves of a blink carry the same
 // asymmetric coat boundary as the rest of the face.
 float ear=smoothstep(.524,.621,p.y)*smoothstep(.097,.154,ax);
 float nose=1.-smoothstep(.394,.47,p.y);
 float u=632.+p.x*mix(2240.+297.*nose,2430.,ear);
 float v=636.-(p.y-.473)*mix(2630.,2470.,nose);
 v+=nose*(1.-smoothstep(.361,.397,p.y))*23.;
 v-=max(0.,.364-p.y)*235.;
 v=mix(v,450.-(p.y-.55)*2390.,ear);
 vec3 tex=textureLod(maskTex,vec2(u,v)/1254.,faceLOD).rgb;
 float axis=p.x+.0065*sin(27.*p.y+.55)+.0017*sin(98.*p.y);
 float swept=axis*(1.+1.61*(p.y-.495));
 vec2 fieldUV=vec2(swept,p.y+.25*ax+.13*p.z);
 float wisp=grain(fieldUV*vec2(256.,63.))-.5;
 float part=grain(fieldUV*vec2(585.,89.))-.5;
 float side=p.x>0.?1.:-1.;
 // The blaze has a short center fork and falls into the tear ducts.
 float crownEdge=.567-.131*smoothstep(.023,.096,abs(swept+.002));
 // White blaze splits into two tufts, the longer just off center.
 crownEdge+=.016*exp(-pow(abs(swept+.018)/.008,2.))-.022*exp(-pow(abs(swept+.006)/.005,2.));
 crownEdge+=.008*grain(vec2(swept*191.,y*46.));
 crownEdge+=(.006*sin(236.*swept+.95)+.004*cos(405.*swept)+.031*wisp+.034*part)
            *(1.-smoothstep(.016,.063,ax));
 // The cool shadow under her temple ends in a rounded, trailing
 // tuft rather than converging with the cap at a single point.
 float sweep=.464-.026*smoothstep(.053,.116,ax)-.025*smoothstep(.109,.159,ax);
 // Only a few of the silver hairs extend into the lower outside
 // corner. They follow the oblique plane of the cheekbone.
 sweep-=.012*exp(-pow(abs(ax-.134+.004*side)/.023,2.));
 // Only the cheekward edge of the mask descends. A crescent
 // of fine white down runs back from that tuft beneath the ear.
 sweep+=.054*(1.-smoothstep(.765,.869,p.z))*smoothstep(.088,.153,ax);
 sweep+=.051*smoothstep(.144,.197,ax)-.001*side+.0024*sin(85.*ax+side);
 sweep+=.013*(grain(vec2(p.z+ax,y)*157.)-.5)+.014*part;
 // Ash-colored wisps trail out of the eye corner almost horizontally.
 float point=abs(y-.475+.55*(ax-.116)-.008*part);
 float stripe=smoothstep(.087,.121,ax)*(1.-smoothstep(.146,.176,ax));
 stripe*=1.-smoothstep(.002,.021,point);
 float brow=smoothstep(crownEdge-.018,crownEdge+.019,y);
 float flare=smoothstep(sweep-.021,sweep+.014,y);
 float ash=max(brow*flare,.8*stripe);
 ash*=.94+.06*smoothstep(.051,.095,ax);
 // Lighter ticking where the silver guard hairs meet the ivory coat.
 float silver=1.-smoothstep(.0,.021,abs(y-sweep));
 ash*=1.-.19*silver;
 vec3 roof=mix(vec3(.204,.165,.131),hat,.84*smoothstep(.419,.571,y));
 float combed=grain(vec2(swept+.028*p.z,.34*y-p.z*.09)*vec2(105.,98.));
 float parting=grain(fieldUV*vec2(162.,24.)+.46*wisp);
 float roofComb=smoothstep(.491,.567,y)*(1.-smoothstep(.605,.665,y));
 roof*=.78+.47*wisp+.27*part+.37*combed-.21*stripe+.53*(parting-.5)*roofComb;
 float warm=grain(fieldUV*vec2(36.,67.));
 roof+=vec3(.063,.05,.042)*warm;
 // A broad veil of pale agouti hairs across the temples ends
 // before the dark tips at the bottom of the cheek markings.
 float templeLight=smoothstep(.074,.144,ax)*smoothstep(.394,.489,y);
 roof+=vec3(.099,.099,.093)*templeLight*(.75+.48*part+.63*combed);
 // Borrow only the pigment variation at the hairline from the
 // color reference. Stop high above the moving lid surfaces.
 float hairlineMap=smoothstep(.512,.555,y)*(1.-smoothstep(.587,.63,y));
 hairlineMap*=(1.-smoothstep(.091,.147,ax))*smoothstep(.746,.835,p.z);
 roof*=1.+hairlineMap*(clamp(tex.g*4.2,.52,1.57)-1.);
 vec3 blazeHair=ivory*(1.012+.064*wisp+.049*part);
 vec3 dye=mix(blazeHair,roof,ash);
 float face=smoothstep(.706,.812,p.z)*(1.-smoothstep(.578,.641,p.y));
 face*=1.-smoothstep(.179,.22,ax);
 coat=mix(coat,dye,face);
 tex*=vec3(.997,1.028,1.054);
 tex+=smoothstep(.28,.85,min(tex.r,tex.g))*(ivory-tex)*.43;
 float snout=smoothstep(.86,.914,p.z)*(1.-smoothstep(.402,.43,p.y));
 snout*=1.-smoothstep(.085,.127,ax);
 coat=mix(coat,tex,snout*(.55+.45*smoothstep(.39,.428,p.y)));
 // Trace the two sides of the cartilage in rest space. The warm flush
 // deep in the ear gives way to a narrow folded ivory rim and the
 // velvety silver reverse. Fine branching vessels show through the skin.
 float outer=ax-.224-.15*(p.y-.648);
 float inner=ax-.128-.423*(p.y-.599);
 float taper=1.-smoothstep(-.011,.016,outer+.004*wisp);
 float inside=shell*taper*smoothstep(-.021,.019,inner);
 float stem=inner-.02+.006*sin(85.*p.y+3.*side)+.002*wisp;
 float vein1=exp(-pow(abs(stem)/.0016,2.));
 float vein2=exp(-pow(abs(stem-.56*(p.y-.642))/.0009,2.))*smoothstep(.628,.669,p.y);
 float flush=smoothstep(.559,.69,p.y);
 // The branching cartilage is paler than the deeper skin of
 // the cup. Fine capillaries follow the rim, thinning at the tip.
 float earY=p.y-.615;
 float stemX=ax-.167-.302*earY+.006*sin(71.*earY+1.5*side);
 float vessel=stemX-.018+.009*sin(68.*earY)+.001*wisp;
 float capillary=exp(-pow(abs(vessel)/.00119,2.));
 float branch=exp(-pow(abs(vessel+.58*(earY-.052))/.00071,2.));
 capillary+=branch*smoothstep(.042,.057,earY);
 float pale=clamp(.29+.35*warm+.22*wisp+.14*part,0.,1.);
 vec3 cartilage=mix(vec3(.416,.202,.197),vec3(.664,.427,.386),pale);
 cartilage*=1.-vec3(.043,.191,.182)*max(max(vein1,vein2),capillary)*flush;
 cartilage+=vec3(.066,.092,.111)*exp(-pow(abs(stemX)/.007,2.));
 // Pale curved folds just above the pocket shade the canal below.
 float ridgeY=y-.606+.61*(ax-.18)-.002*side+.002*wisp;
 float folds=exp(-pow(abs(ridgeY)/.006,2.))+.52*exp(-pow(abs(ridgeY-.025)/.005,2.));
 float hollow=length(vec2((ax-.178)/.033,(y-.582+.37*(ax-.178))/.023));
 cartilage*=.339+.65*smoothstep(.17,1.49,hollow)+.27*folds;
 float lining=smoothstep(.542,.607,p.y)*smoothstep(.609,.71,p.z);
 float notch=y-.59+.27*(ax-.187)-.003*side+.0019*part;
 float jawFold=exp(-pow(abs(notch)/.006,2.)-pow(abs(ax-.215)/.025,2.));
 float crest=exp(-pow(abs(notch+.012)/.007,2.)-pow(abs(ax-.214)/.027,2.));
 cartilage*=1.-.52*jawFold+.31*crest;
 // Cartilage rims turn toward the window. The lining deep inside
 // the ear lies in the shadow of the two crossing front folds.
 float canal=length(vec2((ax-.178-.004*side)/.033,(y-.606+.54*(ax-.183))/.019));
 float arcLight=exp(-pow(abs(y-.625+.61*(ax-.178)+.004*wisp)/.0068,2.));
 cartilage*=.61+.39*smoothstep(.05,1.38,canal)+.26*arcLight;
 float helix=exp(-pow(abs(outer+.003*wisp)/.016,2.));
 float frill=exp(-pow(abs(inner-.009+.006*wisp)/.021,2.));
 float edge=clamp(max(helix,frill)*lining,0.,1.);
 coat=mix(coat,cartilage*vec3(.943,1.013,1.139),.948*inside);
 coat=mix(coat,vec3(.611,.492,.407),edge*(.54-.26*pale));
 coat+=vec3(.077,.064,.052)*ear*shell*(1.-inside);
 // Follow the side of the skull from the outer eye to the dark nape.
 // A peak of white rises in front of the ear. A warmer ash point
 // continues under it, a little farther on Maddie's right.
 float run=.622*(ax-.1)+.706*(.868-p.z);
 float sideFlow=y+.37*run;
 vec2 streak=vec2(run+.27*y,sideFlow);
 float fringe=grain(streak*vec2(42.,212.))-.5;
 float tips=grain(streak*vec2(132.,507.))-.5;
 float profile=run+.0037*side+.004*wisp+.059*(y-.436);
 // Her cheek patch has a rounded end behind the eye. Lay the lower
 // margin out in the direction of the short hairs, so it turns up
 // under the ear without forming a square corner in three-quarter view.
 // Let the low tuft follow an ellipse in the curved cheek surface.
 // Round off its underside before it turns back toward the ear.
 float bridgeY=.462-.02*smoothstep(.015,.067,profile)
               +.070*smoothstep(.069,.159,profile)-.074*smoothstep(.185,.256,profile);
 float wingU=(profile-.077+.004*side)/.052;
 float wingY=.466-.055*sqrt(max(.0,1.-wingU*wingU));
 float wingWeight=1.-smoothstep(.84,1.086,abs(wingU));
 float edgeY=mix(bridgeY,min(bridgeY,wingY),wingWeight);
 float lightFold=exp(-pow(abs(profile-.127)/.038,2.)-pow(abs(y-.49)/.037,2.));
 edgeY+=.002*sin(89.*profile+2.*side)+.007*lightFold;
 edgeY+=.0019*side+.012*fringe+.009*tips+.012*part+.0017*sin(123.*profile);
 edgeY+=.004*exp(-pow(abs(profile-.039+.015*side)/.018,2.));
 // Under her ear a ribbon of white undercoat divides the
 // softer ash on the temple from a smaller dark tuft below.
 float ribbon=exp(-pow(abs(profile-.103)/.047,2.));
 float ribbonY=y+.343*run-.487-.003*fringe+.004*part;
 edgeY+=.004*ribbon+.005*smoothstep(.064,.135,profile);
 edgeY+=ribbon*(.012*fringe+.008*tips);
 float ink=smoothstep(edgeY-.007,edgeY+.013,y);
 ink*=1.-ribbon*.133*exp(-pow(abs(ribbonY)/.012,2.));
 float sepia=1.-smoothstep(.428,.516,y);
 vec3 ashPoint=mix(hat,roof*(.89+.34*combed),sepia);
 ashPoint*=.923+.54*fringe+.41*tips+.3*wisp+.16*combed;
 ashPoint+=vec3(.186,.164,.137)*lightFold*(.52+.71*combed+.43*part);
 float stroke=exp(-pow(abs((y+.49*run)-.492-.008*fringe)/.012,2.));
 ashPoint+=vec3(.085,.073,.057)*stroke;
 float curl=smoothstep(.086,.119,ax)*smoothstep(.606,.671,p.z)*(1.-smoothstep(.511,.58,y));
 coat=mix(coat,mix(ivory,ashPoint,ink),curl*.961);
 // Short white guard hairs over the paired whisker pads.
 float plump=exp(-pow(abs(ax-.05)/.033,2.)-pow(abs(y-.367)/.021,2.));
 coat=mix(coat,ivory,.62*plump*smoothstep(.852,.928,p.z));
 float leather=smoothstep(.919,.963,p.z)*smoothstep(.318,.355,y)*(1.-smoothstep(.391,.404,y));
 coat+=vec3(.061,.032,.042)*leather*smoothstep(.015,.21,coat.r);
 float mouth=smoothstep(.875,.932,p.z)*(1.-smoothstep(.302,.383,y));
 coat+=vec3(.254,.233,.21)*mouth*smoothstep(.021,.216,coat.g);
 float lipY=lipAt(ax);
 float lip=exp(-pow(abs(y-lipY+.00025)/.0046,2.))*(1.-smoothstep(.018,.056,ax));
 coat=mix(coat,vec3(.641,.335,.324),lip*smoothstep(.871,.92,p.z)*.53);

 if(p.z>.864&&ax<.117&&p.y>.286&&p.y<.414){
   float pad=smoothstep(.865,.916,p.z)*smoothstep(.333,.349,y)*(1.-smoothstep(.373,.41,y));
   coat=mix(coat,ivory*(.94+.19*combed),.47*pad);
   float hair=textureLod(follicles,(p.xy-vec2(-.128,.28))/vec2(.256,.128),0.).r;
   coat*=1.-vec3(.424,.487,.468)*hair;
 }
 float seam=abs(p.y-lipY);
 float gap=(1.-smoothstep(.00153,.0049,seam))*smoothstep(.881,.922,p.z)
           *(1.-smoothstep(.017,.049,ax));
 coat=faceHair(coat,p,combed);
 // The dark seam sits between very short down on the whisker pads.
 // Keep this on the moving surface, clear of the mottled cheek dye.
 float cleft=smoothstep(lipY-.004,lipY+.002,p.y)
             *(1.-smoothstep(.357,.368,p.y))*smoothstep(.882,.924,p.z);
 float groove=abs(p.x+.00036*sin(241.*p.y));
 coat*=1.-vec3(.234,.36,.331)*cleft*(1.-smoothstep(.001,.008,groove));
 coat=mix(coat,vec3(.123,.046,.039),.86*cleft*(1.-smoothstep(.00056,.00317,groove)));
 partWeight=.32*gap/(1.-.56*gap);
 coat=mix(coat,lipInterior,gap*(.389+.486*sqrt(jaw)));
 // The lower lip turns forward under the two whisker pads.
 float lowerEdge=smoothstep(.0003,.0029,lipY-y)*(1.-smoothstep(.0031,.009,lipY-y));
 float tender=lowerEdge*(1.-smoothstep(.009,.038,ax))*smoothstep(.883,.914,p.z);
 coat=mix(coat,vec3(.566,.237,.234),tender*(.295+.079*combed));
 // Only the bare waterline and sparse down next to it change at
 // the free edge. Distance is measured along the actual skin in 3D.
 if(site.x<0.){
   float corner=1.-smoothstep(.047,.064,ax);
   float upper=smoothstep(-.006,.006,y-.4715-.118*(ax-.083));
   float pooled=.5+.5*sin(158.*ax+.7*sign(p.x)+.39*wisp);
   float margin=.00052+.00102*upper+.00136*corner+.00067*part+.00034*wisp;
   vec3 flesh=mix(vec3(.058,.036,.026),vec3(.194,.095,.074),corner);
   flesh+=vec3(.107,.065,.051)*pooled*(1.-upper);
   // From the lower punctum the skin turns down and outward.
   // Broken dark roots continue partway into the short down.
   float low=1.-upper;
   float inner=exp(-pow(abs(ax-.061)/.021,2.));
   float channel=low*(.55+.45*inner)*smoothstep(.039,.052,ax);
   float grainAtRim=grain(vec2(755.*p.x+193.*y,169.*p.z));
   margin+=channel*(.00165+.00049*inner+.00083*grainAtRim);
   float wet=1.-smoothstep(.00032,.00083,arc);
   float inside=clamp(-site.x-1.,0.,1.);
   vec3 skin=mix(flesh,vec3(.097,.071,.06),wet*.47);
   skin=mix(skin,mix(vec3(.084,.042,.033),vec3(.176,.078,.056),corner),inside);
   skin+=vec3(.08,.046,.033)*low*(.3+.68*pooled);
   skin=mix(skin,vec3(.04,.024,.019),channel*(.71+.19*grainAtRim));
   float tips=1.-smoothstep(.0014,.008+.0026*inner,arc+.003*(grainAtRim-.5));
   coat*=1.-channel*tips*vec3(.59,.60,.6);
   coat*=1.-corner*low*(1.-smoothstep(.002,.017,arc))*vec3(.2,.23,.24);
   float down=smoothstep(.0009,.0098,arc);
   vec3 lid=mix(skin,coat*(.638+.362*down),smoothstep(.00041,margin+.0018,arc));
   coat=mix(coat,lid,smoothstep(.0,.31,-site.x));
 }
 return coat;
}`;function Q0(t,o,s){const a=Math.ceil(o.instanceCount/2048),e=new vo(2048,a,{type:wo,depthBuffer:!1,minFilter:ro,magFilter:ro}),i=new Ps;i.setAttribute("position",new Fs([0,0,0],3)),i.setAttribute("home",o.getAttribute("home")),i.setAttribute("st",o.getAttribute("st")),i.setAttribute("auricle",o.getAttribute("auricle")),i.instanceCount=o.instanceCount;const c=new jt({uniforms:{maskTex:s.maskTex,follicles:s.follicles,jaw:{value:0},size:{value:new bn(2048,a)}},toneMapped:!1,depthWrite:!1,depthTest:!1,vertexShader:La+`
   attribute vec3 home;
   attribute vec2 st,auricle;
   uniform vec2 size;
   varying vec4 dye;
   void main(){
    ivec2 texel=ivec2(gl_InstanceID%2048,gl_InstanceID/2048);
    gl_Position=vec4((vec2(texel)+.5)*2./size-1.,0.,1.);
    gl_PointSize=1.;
    vec3 base=pigment(st,home,auricle.x);
    // Mouth and ear never share a root. Use opposite signs to
    // store their responses in the same half-float channel.
    dye=vec4(base,auricle.y-partWeight);
   }`,fragmentShader:`
   varying vec4 dye;
   void main(){gl_FragColor=dye;}`}),h=new jo,d=new sn,l=new un(i,c);l.frustumCulled=!1,h.add(l),s.coatAtlas={value:e.texture};let r=!1;return t.domElement.addEventListener("webglcontextrestored",()=>{r=!1}),()=>{if(r)return;const f=t.getRenderTarget();try{t.setRenderTarget(e),t.render(h,d),r=!0}finally{t.setRenderTarget(f)}}}function J0(t){const{rest:o,normal:s}=t;let n=7439637;const a=()=>(n=Math.imul(n,16807)>>>0)/4294967296,e=Array.from({length:128},()=>[]);function i(c,h,d,l,r,f,u){let w=1/0,m=-1;for(let b=0;b<o.count;b++){const L=o.getX(b)-c,E=o.getY(b)-h,P=o.getZ(b)-d,I=L*L+E*E+P*P;I<w&&s.getX(b)*c+s.getY(b)*h>.08&&(w=I,m=b)}if(m<0||w>.009)return;c=o.getX(m),h=o.getY(m),d=o.getZ(m);const g=s.getX(m),p=s.getY(m),y=s.getZ(m),x=-l*p-y,M=-g*x,z=-l-p*x,T=-1-y*x,A=1/Math.hypot(M,z,T),S=(p*T-y*z)*A,_=(y*M-g*T)*A,v=(g*z-p*M)*A,k=(a()-.5)*.66-Math.sign(c)*.344;for(let b=0;b<r;b++){const L=(b-(r-1)*.5)*f,E=L*.038,P=.052*f*(a()-.5)+L*.014,I=d+E*T*A+P*v,D=(.0074+.0061*a())*f,B=f*(.058+.063*a()),H=(a()-.5)*10,q={x:c+E*M*A+P*S,y:h+E*z*A+P*_,z:I,ax:M*A,ay:z*A,az:T*A,bx:S,by:_,bz:v,angle:k+L*.092+.36*(a()-.5),curve:H,span:B,width:D,level:u*(.62+.56*a()),phase:a()*6.283,fork:(b+r)%3},j=c<0?0:64;for(let N=0;N<64;N++){const X=N*.02-.51-I;Math.abs(X)<B*1.21+.018&&e[j+N].push(q)}}}for(const c of[-1,1])i(.146*c,.177,.374+.032*c,.38,5,1.08,.81),i(.201*c,.104,.294-.027*c,.53,4,.9,.84),i(.23*c,.013,.241+.025*c,.87,3,.8,.97),i(.156*c,.184,.146+.025*c,.42,3,.83,.64),i(.209*c,.092,.011+.019*c,.74,4,1.13,.83),i(.211*c,-.017,.097-.021*c,1.06,4,.96,.86),i(.216*c,-.112,-.032+.03*c,.64,3,.81,.76),i(.19*c,.148,-.087-.013*c,.41,2,.85,.59),i(.216*c,.026,-.184+.011*c,.28,4,.95,1.03),i(.207*c,-.105,-.23+.034*c,.97,4,.77,.79),i(.183*c,.136,.531-.01*c,1.36,3,1.13,.81),i(.202*c,.033,.466+.028*c,1.74,4,.91,.73),i(.119*c,.205,.245+.042*c,.24,4,1.03,1.08),i(.143*c,.196,.018-.013*c,.27,3,1.24,.912),i(.205*c,.092,.177+.04*c,.83,5,1.3,.96),i(.205*c,.043,-.112-.034*c,.44,4,1.39,.9),i(.202*c,-.077,.183-.03*c,1.17,5,1.09,.864),i(.203*c,.058,-.286+.025*c,.63,3,1.18,.81),i(.182*c,.117,.415-.034*c,.91,3,1.17,.84);return function(h,d,l,r){if(h.z<-.395||h.z>.69||h.y<-.245||h.y>.309||Math.abs(h.x)<.046)return;const f=e[(h.x<0?0:64)+Math.floor((h.z+.52)*50)];let u=0,w=0,m=0;for(const g of f){const p=h.x-g.x,y=h.y-g.y,x=h.z-g.z,M=(p*p+y*y+x*x)/(g.span*g.span);if(M>1)continue;const z=p*g.bx+y*g.by+x*g.bz,T=p*g.ax+y*g.ay+x*g.az+z*(g.angle+g.curve*z);if(Math.abs(T)>4*g.width)continue;const A=g.phase+87*z,S=(T+.78*d)/g.width+.33*Math.sin(A)+.21*Math.sin(2.31*A),_=g.level*(1-M)**1.47*(.83+.32*Math.sin(z*138-g.phase)),v=S+(g.fork===1?1:-1)*(4.8*z/g.span+.32*g.fork),k=_*Math.exp(-S*S),b=_*Math.exp(-.62*(S+1.62)**2),L=g.fork?_*Math.exp(-v*v):0;u+=.9*b-.92*k-.4*L,w+=2.19*S*k-.35*b+v*L,m+=k*Math.sin(A)+.39*b*Math.cos(A)+.67*L}l[r]=Math.max(-1,Math.min(1,u)),l[r+1]=Math.max(-1,Math.min(1,w)),l[r+2]=Math.max(-1,Math.min(1,m))}}function el(t){const o=J0(t),s=t.strand,n=t.normal.array,a=new Float32Array(65536*4);let e=85997;for(let z=0;z<a.length;z++)e=Math.imul(1664525,e)+1013904223>>>0,a[z]=e/4294967296-.5;let i=0,c=0,h=0,d=0,l=0,r=0;function f(z,T,A){const S=Math.floor(z),_=Math.floor(T),v=Math.floor(A);let k=5,b=5,L=0;for(let P=0;P<8;P++){const I=S+(P&1),D=_+(P>>1&1),B=v+(P>>2),H=(I*29287+D*8017+B*22067&65535)*4,q=I-z+a[H]*.81,j=D-T+a[H+1]*.81,N=B-A+a[H+2]*.81,X=q*q+j*j+N*N;X<k?(b=k,k=X,L=H,d=q*i+j*c+N*h):X<b&&(b=X)}const E=Math.min(1,Math.sqrt(b)-Math.sqrt(k));l=.95*a[L+3]+.91*E-.29,r=a[L+1]+a[L]*.37}const u=[];function w(z,T,A,S,_,v,k,b,L,E,P=0){const I=1/Math.hypot(S,_,v),D=u.length*9+256;u.push({x:z,y:T,z:A,dx:S*I,dy:_*I,dz:v*I,span:k*.917,depth:b,w:L*.91,curve:E,bank:P,seed:6*a[D],hinge:a[D+2]*.052})}w(-.052,.212,.778,.34,-1,.32,.123,.95,.011,2.36,.042),w(.054,.237,.778,-.22,-1,.44,.118,.79,.009,-1.94,-.136),w(.037,.19,.77,-.36,-1,.21,.111,.95,.012,-1.79,.15),w(-.023,.161,.773,.33,-1,.039,.083,.77,.008,-2.7,.14),w(-.099,.13,.736,-.15,-1,-.32,.098,.69,.011,1.8),w(.079,.137,.742,-.59,-1,.11,.124,.88,.01,-1.92,.071),w(.009,.097,.758,-.34,-1,-.23,.092,.67,.011,-.87,.219);for(const z of[-1,1]){const T=z;w(.156*T,.217+.023*T,.676,.29*T,-1,-.41,.105,.77,.012,2.18,.21),w(.174*T,.173-.019*T,.662,.21*T,-1,-.63,.104,.7,.011,1.28,-.22),w(.186*T,.146-.016*T,.638,.14*T,-1,-.82,.086,.57,.009,-1.13,.13),w(.216*T,.168,.433,.11*T,-.59,-1,.166,.83,.012,1.4),w(.212*T,.126+.02*T,.395,.23*T,-.59,-1,.094,.69,.009,2.7),w(.222*T,.055,.345-.012*T,.13*T,-.24,-1,.124,.63,.013,-.51),w(.232*T,-.02,.386,.11*T,-.12,-1,.106,.72,.011,-1.06),w(.217*T,.183,.236+.019*T,-.24*T,-.78,-1,.146,.52,.016,1.8),w(.209*T,.138,.201,-.33*T,-.69,-1,.098,.5,.011,1.86),w(.187*T,.207,.083,.09*T,-.91,-1,.112,.47,.01,-1.21),w(.211*T,.046,.175+.03*T,.12*T,-.51,-1,.101,.48,.015,-1.32),w(.2*T,-.019,.13,.28*T,-.54,-1,.128,.56,.011,-2.52),w(.196*T,-.043,.066+.021*T,.16*T,-.67,-1,.113,.48,.009,-.91),w(.182*T,-.084,-.048,.19*T,-.39,-1,.152,.78,.014,-2.05,.12),w(.203*T,-.021,-.125,.71*T,-.25,-1,.167,.92,.014,-2.37,.18),w(.219*T,.064,-.184,.17*T,-.47,-1,.096,.68,.009,-1.14),w(.216*T,-.07,-.229,-.11*T,-1,-.29,.106,.49,.012,1.39),w(.2*T,-.173,-.25,-.11*T,-1,-.51,.089,.61,.01,-1.2),w(.24*T,-.096,.487,.26*T,-1,-.05,.105,.7,.011,1.97),w(.215*T,-.155,.423,.21*T,-1,-.21,.081,.53,.009,2.64);for(let A=0;A<31;A++){const S=z===1?0:311,_=S+A*7,v=.077+a[_]*.377,k=.175+a[_+1]*.932,b=T*(.222-.59*v*v);w(b,v,k,a[_+2]*.63,-.56+a[_+3],-1,.056+.057*a[_+4],.39+.38*a[_+5],.008+.005*a[_+6],5*a[_+7])}}const m=Array.from({length:96},()=>[]);for(const z of u)for(let T=0;T<48;T++){const A=T*.03-.52;A>z.z+z.span||A+.03<z.z-z.span||(z.x+z.span>0&&m[T].push(z),z.x-z.span<0&&m[T+48].push(z))}const g=[[-.079,.676,.098,.128,.64],[-.064,.741,.071,.108,.71],[-.049,.693,.112,.087,.83],[-.04,.635,.067,-.049,.65],[-.031,.747,.082,.094,.76],[-.022,.684,.101,.018,.75],[-.008,.725,.113,-.029,.95],[.004,.673,.088,-.103,.55],[.011,.743,.065,.041,.72],[.023,.699,.121,-.091,.8],[.039,.671,.084,-.132,.87],[.047,.743,.077,-.032,.63],[.057,.688,.083,-.142,.95],[.062,.765,.063,-.117,.53],[.079,.724,.082,-.179,.69],[.088,.655,.068,-.279,.58]];function p(z,T,A,S){let _=0,v=0;const k=Math.min(1,(A.y-.516)/.068),b=A.x+.0034*Math.sin(38*A.z+29*A.x)+.0014*Math.sin(89*A.z+117*A.x)+.58*S,L=A.z-.41*(A.y-.612);for(const[E,P,I,D,B]of g){const H=(L-P)/I;if(Math.abs(H)>=1)continue;const q=(b-E-D*(L-P))/.0045;if(Math.abs(q)>3.8)continue;const j=(.93+.24*Math.sin(147*E))*k*B*(1-H*H)**1.36,N=Math.exp(-q*q);_+=j*(.48*Math.exp(-((q-1.41)**2)*.76)-N),v-=j*1.63*q*N}z[T]=Math.max(-.84,Math.min(.78,_)),z[T+1]=.19*_,z[T+2]=Math.max(-.88,Math.min(.88,v))}const y=[[.085,.427,.056,-.044,.69],[.127,.412,.074,.12,.85],[.175,.395,.055,.063,.83],[.101,.377,.061,.087,.67],[.16,.361,.085,.245,.92],[.097,.348,.062,-.046,.65],[.155,.324,.079,.256,.73],[.094,.305,.074,-.029,.48]];function x(z,T,A,S){const _=Math.sign(A.x),v=.79*Math.abs(A.x)+.68*(.918-A.z),k=A.y-.002*_+.001*Math.sin(119*v-38*A.y+_)+.64*S;let b=0,L=0;for(const[E,P,I,D,B]of y){const H=v-E,q=H/I;if(Math.abs(q)>=1)continue;const j=(k-P-D*H-1.24*H*H+.0014*Math.cos(84*v+P*271+_))/.0048;if(Math.abs(j)>4)continue;const N=.274*B*(1-q*q)**1.23*(.77+.28*Math.sin(63*H+230*P+_)),X=Math.exp(-.92*j*j);b+=N*(.86*Math.exp(-.6*(j-1.33)**2)-.93*X),L+=N*j*X*2.4}z[T]=b,z[T+1]=-.24*b,z[T+2]=_*L}function M(z,T,A,S){const{x:_,y:v,z:k}=A;if(v>.516&&Math.abs(_)<.129&&k>.474&&k<.933)return p(z,T,A,S);if(v>.273&&v<.47&&Math.abs(_)>.029&&k>.709)return x(z,T,A,S);if(v<-.325||v>.321||k<-.432||k>.801)return;let b=0,L=0,E=0;for(const P of m[Math.floor((k+.52)/.03)+(_>=0?0:48)]){const I=_-P.x,D=v-P.y,B=k-P.z,H=I*I+D*D+B*B;if(H>=P.span*P.span)continue;const q=I*P.dx+D*P.dy+B*P.dz,j=I*i+D*c+B*h,N=q+P.curve*j*j+P.bank*j+S;if(Math.abs(N)>P.w*4.8)continue;const X=P.seed+j*71,oe=.37*Math.sin(X)+.214*Math.sin(181*j+X)+.21*Math.sin(39*j-X*.34),ee=N/P.w+oe;if(Math.abs(ee)>4.2)continue;const ne=P.depth*(1-H/(P.span*P.span))**1.36*(.82+.23*Math.sin(126*j-P.seed)),le=ee+(j-P.hinge)*(3.6+P.seed*1.38)/P.span-1.1;if(Math.abs(le)<3.8){const U=ne*Math.exp(-le*le*.82);b-=.53*U,E+=le*U}const se=ne*Math.exp(-ee*ee*.94),Q=ne*Math.exp(-((ee-1.58)**2)*.5);b+=.73*Q-1.07*se;const F=1.87*ee*ne*Math.exp(-.71*ee*ee);L+=F,E+=F*(P.dx*i+P.dy*c+P.dz*h)}z[T]=Math.min(.94,Math.max(-1,b)),z[T+1]=Math.min(.93,Math.max(-.93,L)),z[T+2]=Math.min(.68,Math.max(-.68,E))}return function(T,A,S,_,v,k,b,L){let E=0,P=0,I=0,D=0,B=0,H=0;for(let ae=0;ae<3;ae++){const fe=_[A+ae]*3,ue=v[A+ae];D+=n[fe]*ue,B+=n[fe+1]*ue,H+=n[fe+2]*ue,E+=s[fe]*ue,P+=s[fe+1]*ue,I+=s[fe+2]*ue}const q=B*I-H*P,j=H*E-D*I,N=D*P-B*E,X=1/Math.sqrt(.019+q*q+j*j+N*N);i=q*X,c=j*X,h=N*X;const oe=S.x+.011*Math.sin(21*S.z+15*S.y),ee=S.y+.008*Math.cos(31*S.x-16*S.z),ne=S.z+.018*Math.sin(17*S.y+21*S.x+4.7*S.z),le=Math.max(0,Math.min(1,(.042-k)/.029));f(22*oe+72,24*ee+61,ne*18.1);const se=r,Q=l,F=d;f(78*oe,92*ee,65*ne);const U=d,O=r,$=l;f(183*oe,209*ee,ne*154),T[A]=(.293*F+.207*U)*(1-le)+(.206*U+.152*d)*le,T[A+1]=(.84*se+.48*O)*(1-le)+(.66*O+.56*r)*le,T[A+2]=(.32*Q+.7*$+.41*l)*(1-le)+(.39*$+.62*l)*le;const Z=.004*se+.0032*O+.0015*r;M(b,A,S,Z),o(S,Z,L,A)}}function tl(t,o,s){const i=new vo(3072,3072,{format:za,type:wo,generateMipmaps:!0,minFilter:dn,magFilter:Yt}),c=new vo(512,s,{depthBuffer:!1,minFilter:ro,magFilter:ro}),h=new sn(-1,1,1,-1,.1,5),d=new jo,l=new jo,r=[],f=[],u=[];for(let p=0;p<16;p++){const y=1-(p+.5)*2/16,x=Math.sqrt(1-y*y),M=p*2.399963+.71,z=new it(Math.cos(M)*x,y,Math.sin(M)*x),T=new sn(-1.83,1.83,1.83,-1.83,.15,4.85);T.position.copy(z).multiplyScalar(2.5),T.lookAt(0,0,0),T.updateMatrixWorld();const A=new Dt().multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse);f.push(A),u.push(z),r.push(T)}const w=new ho(t.geometry,new jt({side:Po,toneMapped:!1,vertexShader:`void main(){
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`void main(){
    float z=gl_FragCoord.z*2.-1.;
    gl_FragColor=vec4(z,z*z,0.,1.);
  }`}));w.frustumCulled=!1,d.add(w);const m=new Co;m.setAttribute("position",t.geometry.attributes.position),m.setAttribute("normal",t.geometry.attributes.normal);const g=new un(m,new jt({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{depthAtlas:{value:i.texture},views:{value:f},dirs:{value:u}},vertexShader:`
   uniform sampler2D depthAtlas;
   uniform mat4 views[16];
   uniform vec3 dirs[16];
   varying vec4 access;
   float occluder(vec2 uv,float z,float lod,float bias){
    vec2 m=textureLod(depthAtlas,uv,lod).xy;
    float delta=max(0.,z-m.x-bias);
    float v=max(.000014,m.y-m.x*m.x);
    return delta*delta/(v+delta*delta);
   }
   void main(){
    vec3 N=normalize(normal);
    float den=.0001;
    vec4 blocked=vec4(0.);
    for(int i=0;i<16;i++){
     float c=max(0.,dot(N,dirs[i]));
     if(c<.045)continue;
     den+=c;
     vec3 p=(views[i]*vec4(position,1.)).xyz;
     vec2 uv=(vec2(i%4,i/4)+.5+.5*p.xy)*.25;
     float bias=.0011+.00165/max(c,.21);
     float fine=occluder(uv,p.z,.58,bias);
     float wide=occluder(uv,p.z,2.12,1.48*bias);
     blocked+=c*vec4(dirs[i],1.)*(.64*fine+.36*wide);
    }
    access=vec4(.5-.5*blocked.xyz/den,1.-blocked.w/den);
    vec2 id=vec2(gl_VertexID%512,gl_VertexID/512);
    gl_Position=vec4(2.*(id+.5)/vec2(512.,${s}.)-1.,0.,1.);
    gl_PointSize=1.;
   }`,fragmentShader:`
   varying vec4 access;
   void main(){gl_FragColor=access;}`}));return g.frustumCulled=!1,l.add(g),o.hemisphere={value:c.texture},p=>{const y=p.getRenderTarget(),x=p.autoClear,M=p.getClearColor(new Ao),z=p.getClearAlpha();try{p.autoClear=!1,i.viewport.set(0,0,4*768,4*768),p.setRenderTarget(i),p.setClearColor(16777215,1),p.clear();for(let T=0;T<16;T++)i.texture.generateMipmaps=T===15,i.viewport.set(T%4*768,Math.floor(T/4)*768,768,768),p.setRenderTarget(i),p.render(d,r[T]);p.setRenderTarget(c),p.clear(),p.render(l,h)}finally{p.setRenderTarget(y),p.setClearColor(M,z),p.autoClear=x}}}const or=1.155;function ol(t,o){const s=.398-.005*(t/.029)**2-.0021*Math.exp(-((t/.006)**2)),n=Math.min(1,Math.max(0,(t+.002)/.03)),a=.362+.02*n*n*(3-2*n);return Math.min(o-a,s-o,.0318-t-.39*Math.abs(.39-o))}const nl="mix(vec3(.29,.395,.285),vec3(.515,.552,.421),smoothstep(.373,.388,p.y))",sl=`
float sqr(float a){return a*a;}
float bell(float x,float sigma){return exp(-sqr(x/sigma));}
vec2 leatherCell(vec2 p){
 vec2 cell=p*vec2(698.,781.);
 vec2 origin=floor(cell),f=fract(cell);
 float d0=4.,d1=4.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec2 tile=vec2(float(i),float(j));
  vec2 id=origin+tile;
  vec3 r=fract(id.xyx*vec3(.1031,.1271,.0989));
  r+=dot(r,r.yzx+33.33);
  vec2 point=fract((r.xx+r.yz)*r.zy);
  float d=length(tile+.17+.66*point-f);
  d1=min(d1,max(d0,d));d0=min(d0,d);
 }
 float groove=smoothstep(.0,.185,d1-d0);
 return vec2(groove,(1.-.69*d0)*groove);
}
vec3 planum(vec3 p,vec3 N,vec3 worldPoint,vec3 color,vec3 light,vec4 pigmentTint,bool house){
 float x=${or}*abs(p.x),y=p.y;
 float top=.398-.005*sqr(x/.029)-.0021*bell(x,.006);
 float V=y-.362-.020*smoothstep(-.002,.028,x);
 float edge=min(min(V,top-y),.0318-x-.39*abs(.39-y));
 float rim=smoothstep(.385,.399,y);
 float fleck=.00087*(grain(p.xy*319.)-.5)+.00148*(grain(p.xy*120.)-.48);
 float wet=smoothstep(-.0027-.001*rim,.0022+.0016*rim,edge+fleck);
 float t=smoothstep(.366,.399,y);
 float lateral=smoothstep(.016,.034,x);
 float v=y-.3794-.32*(x-.014)+.00036*sign(p.x);
 float slit=v-.206*(x-.016)+.00041*bell(x-.014,.003);
 float hollow=bell(x-.0143,.00525)*bell(v,.00352);
 float nostril=bell(x-.0149,.0063)*bell(v,.0044);
 float flare=bell(slit,.00143)*smoothstep(.009,.014,x)*(1.-smoothstep(.023,.032,x));
 float dark=max(1.34*hollow+.26*nostril,flare);
 float bridge=bell(x,.0015)*(1.-smoothstep(.377,.392,y));
 // The center and underside are taupe. Blood warms the thinner wings.
 vec3 skin=mix(vec3(.154,.067,.062),vec3(.185,.126,.123),.62*t+.25*lateral);
 // Small pigment islands in the thin skin above the nostril wings.
 float stipple=grain(p.xy*108.+p.z*16.)+.42*grain(p.xy*273.);
 skin*=1.-.31*bridge-.49*smoothstep(.843,1.18,stipple);
 skin+=vec3(.026,.012,.007)*bell(x-.014,.014)*bell(y-.392,.009);
 float front=smoothstep(.372,.39,y)*(1.-smoothstep(.015,.027,x));
 skin+=front*vec3(.021,.012,.011);
 // The translucent upper skin fades out before the first hairs.
 skin+=rim*vec3(.055,.024,.021)*(.71+.54*stipple);
 skin*=1.-.34*bell(v,.0027)*smoothstep(.012,.023,x);
 skin+=vec3(.042,.032,.021)*bell(v-.005,.0022)*bell(x-.014,.011);
 float fringe=1.-smoothstep(-.002,.0049,edge+.0016*(stipple-.74));
 float pigment=.42*fringe*(.67+.33*lateral)+.183*bell(y-.369,.005);
 skin*=1.-vec3(.78,1.,.95)*pigment;
 float w=1.-smoothstep(.00042,.00142,length(fwidth(p.xy)));
 vec2 relief=leatherCell(p.xy+.14*p.z);
 skin*=.91+.16*grain(p.xy*217.)+.23*w*(relief.x-.67);
 skin=mix(skin*pigmentTint.rgb,vec3(.005,.0019,.0016),smoothstep(.033,.98,dark));
 // Orient tiny rounded facets on the moist surface. Fade them out before
 // they become subpixel to keep the tip steady while breathing.
 vec3 dpx=dFdx(worldPoint),dpy=dFdy(worldPoint);
 vec3 s=cross(dpy,N),r=cross(N,dpx);
 float area=dot(dpx,s);
 vec3 bump=sign(area)*(dFdx(relief.y)*s+dFdy(relief.y)*r);
 vec3 n=normalize(max(1e-11,abs(area))*N-.000195*w*bump);
 vec3 view=normalize(cameraPosition-worldPoint);
 vec3 halfWay=normalize(view+normalize(vec3(-.62,.65,.39)));
 float gleam=.115*pow(max(0.,dot(n,halfWay)),65.);
 gleam+=.042*pow(max(0.,dot(n,normalize(view+vec3(.14,.76,.63)))),41.);
 gleam+=.183*bell(x-.014,.007)*bell(v-.004,.0023)*pow(max(0.,dot(n,halfWay)),18.);
 float scattering=.07+.16*bell(y-.38,.006)*bell(x-.017,.012);
 vec3 warmth=vec3(1.,.645,.557)*scattering;
 skin=skin*(.81*light+.197+warmth)+gleam*(1.-smoothstep(.08,.95,dark));
 skin+=vec3(.022,.008,.006)*bell(y-.376,.006)*bell(x-.01,.006);
 // The rolled wings reflect a broad overhead source. Below them,
 // soft light returns from the white whisker pads into the thin
 // underside of the nose, falling away in the nares and cleft.
 if(pigmentTint.a>.5){
  float sky=smoothstep(.04,.95,reflect(-view,n).y);
  float edgeView=1.-clamp(dot(view,n),0.,1.);
  float wing=bell(v-.0048,.0026)*bell(x-.015,.011);
  float ridge=smoothstep(.372,.389,y);
  float veil=.57+.43*mix(.54,relief.x,w);
  float shine=sky*sky*(.032+.123*wing)+.059*edgeView*edgeView;
  float gloss=shine*veil*(1.-smoothstep(.037,.18,gleam));
  float pad=bell(v+.003,.008)*smoothstep(.0,.011,x);
  float roll=(.54+.46*max(0.,-n.y))*(1.-.63*ridge);
  float wrap=(.046*roll+.036*pad+.027*wing)*(1.-.74*bridge);
  vec3 softReturn=min(light,vec3(1.04))*(1.-smoothstep(.0,1.08,dark));
  skin+=softReturn*(vec3(1.,.936,.88)*gloss+vec3(1.,.674,.59)*wrap);
  // Diffuse return from the white pads into the underside. The upper
  // ridge, nostrils and narrow central cleft stay in their own light.
  if(house){
   float under=(1.-ridge)*smoothstep(.362,.373,y)*(1.-.84*bridge);
   skin+=vec3(.062,.043,.041)*softReturn*under*(.73+.27*veil);
  }
  // Soft transition where sparse white hairs lap over the sides.
  float border=smoothstep(-.0045,.0048,edge+fleck);
  wet=mix(wet,border,.73*lateral*(1.-smoothstep(.09,.96,dark)));
 }
 return mix(color,skin,wet);
}
vec3 planum(vec3 p,vec3 N,vec3 worldPoint,vec3 color,vec3 light,vec4 pigmentTint){
 return planum(p,N,worldPoint,color,light,pigmentTint,true);
}
vec3 planum(vec3 p,vec3 N,vec3 worldPoint,vec3 color,vec3 light){
 return planum(p,N,worldPoint,color,light,vec4(${nl},1.),false);
}
`,al=` vec3 comb=guide-n*dot(n,guide);
 // Along the scapular spine the ruff cascades over the outside of
 // the shoulder. The blades can slide up under the skin independently.
 // Follow the posed contour toward the elbow, even where the rotation
 // of the neck and upper leg would send adjacent roots in opposite ways.
 float cape=smoothstep(.287,.459,home.z)*(1.-smoothstep(.602,.759,home.z))
           *smoothstep(-.134,.049,home.y)*(1.-smoothstep(.223,.341,home.y))
           *smoothstep(.074,.159,abs(home.x));
 vec3 fall=vec3(0.,-1.,-.32);
 vec3 ventral=fall-n*dot(n,fall);
 comb=mix(comb,ventral,cape*.73);
 vec3 across=normalize(cross(n,comb)+vec3(.00001));
 float seed=gene.x, guard=gene.w, length0=gene.y;
 float u=position.y;
 float down=1.-step(0.,guard);
 float top=max(0.,guard);
 // A compact radial bed with long, aligned, curved cover hairs above it.
 // Tangential displacement is bounded at the shoulder and the ear whorl.
 // Neighboring locks share a curve. The longest guard hairs carry a
 // little extra lift, especially at the ruff and along the tail.
 float shorter=smoothstep(.012,.289,flow.w);
 float longer=smoothstep(.041,.304,-flow.w);
 float bunched=mix(skin.w,1.,shorter*.74)*(1.-.93*longer);
 float collar=smoothstep(.395,.64,home.z);
 float crush=mix(foldState.x,foldState.y+foldState.z*clamp(home.x*4.,-1.,1.),collar);
 float throatCoat=smoothstep(.53,.7,home.z)*smoothstep(.068,.18,home.y);
 // Short waves collect at the base of the neck and where the skin
 // doubles over the thigh. The coat lies closer on the long rib cage.
 float bodyZone=smoothstep(-.48,-.303,home.z)*(1.-smoothstep(.226,.395,home.y));
 float flanks=smoothstep(.027,.207,abs(home.x));
 float elbow=smoothstep(.12,.49,home.z)*smoothstep(-.284,.104,home.y);
 float sideWaist=1.-smoothstep(-.217,.018,home.z);
 float ripples=mix(.36,1.,max(elbow,sideWaist))*(.42+.58*flanks);
 float relief=clamp(ripples+.69*bunched,.09,1.);
 float pressure=clamp(.59+1.16*crush+1.24*bunched,.22,2.16);
 pressure*=mix(1.,.59+.71*relief,bodyZone);
 // Relax the vertical brush in an extended throat. Partings open
 // mainly where the live mesh shortens between jaw and sternum.
 float bib=throatCoat*(1.-smoothstep(.256,.329,home.y));
 // The first layer turns back under the jaw. As the neck foreshortens,
 // lift the next bank over it. Let the folds disappear under tension.
 float collarLoad=clamp(.169+.49*crush+.69*bunched,.062,1.1)*bib;
 pressure=mix(pressure,.136+1.54*collarLoad,bib);
 float fan=smoothstep(.739,.852,home.z)*smoothstep(.287,.325,home.y)*(1.-smoothstep(.41,.48,home.y));
 pressure=mix(pressure,1.08+.48*bunched,fan);
 if(home.y>.51)pressure=clamp(.81+.52*crush+.54*bunched,.48,1.52);
 pressure*=1.-.49*longer;
 vec3 fold=part*pressure*(1.-.51*down);
 // Compression pushes cover hairs up on the near bank of a
 // crease, laying the far bank down. Skin strain survives transitions.
 float gather=clamp(.27+1.31*foldState.x+1.26*bunched,.14,1.42);
 float rib=bodyZone*(1.-collar)*flanks;
 float bunch=rib*clamp(.053+.53*foldState.x+.324*bunched+.496*shorter-.461*longer,0.,1.);
 float tuckEdge=(1.-smoothstep(-.193,.014,home.z))*(1.-smoothstep(-.019,.143,home.y));
 bunch*=1.-.51*tuckEdge;
 gather*=1.-.66*longer;
 vec3 crease=swath*min(1.46,gather+.31*bunch)*(1.-.62*down);
 // The guard tips overlap on the inside of the bend. On the
 // outside, lay the roots in the direction of the stretch.
 float wrinkle=bunch*clamp(.4*part.x+.88*swath.x,-1.,1.);
 float ridgeTip=max(0.,wrinkle);
 float draw=max(0.,-wrinkle);
 fold+=crease*vec3(.88,.74,.89);
 float furrow=clamp(part.x,-.91,.87)*collarLoad*(1.-.76*down);
 length0*=1.+.158*furrow;
 fold*=1.-.73*cape;
 float ridge=clamp(fold.x,-1.15,1.21);
 // A gathered lock tilts onto its own low bank. Change the end
 // height as a group so the neighboring tips form a soft step.
 length0*=1.+(.104+.129*bunch)*clamp(crease.x,-1.,1.);
 float sweep=mix(.82,.62,down)-.114*ridge-.095*bunched+.31*fold.y;
 sweep+=.158*longer+.211*ridgeTip-.182*draw;
 float tuft=lock.y;
 float silk=smoothstep(.007,.054,length0)*(1.-smoothstep(.325,.54,home.y));
 // Keep fine wisps on the crown, where the main groom lies almost flat.
 float crown=smoothstep(.502,.574,home.y)*(1.-smoothstep(.086,.16,abs(home.x)))
           *smoothstep(.56,.717,home.z);
 silk*=mix(1.,.57+.27*relief+.22*bunched,bodyZone);
 silk+=.54*crown;
 // Very short fur picks up small, coherent variations in the cheek
 // and brow without lengthening the coat or interrupting a blink.
 float fine=smoothstep(.712,.829,home.z)*smoothstep(.27,.359,home.y);
 silk+=.62*fine;
 float loft=mix(.656,.772,down)+.092*top+tuft*.042*silk+lock.z*.101*silk;
 loft+=.163*furrow+.212*ridge+.14*bunched+.129*max(0.,crease.x)+.217*ridgeTip-.079*draw-.063*longer;
 float wave=.21*crease.z+.21*furrow*lock.y+.286*fold.z+lock.x*(.39+.63*silk)+.062*lock.y;
 wave*=1.-.33*max(shorter,longer);
 // Hair inside the ear grows out normal to the rolled cartilage,
 // curling toward the mouth of the cup before the free end.
 float pennant=smoothstep(.548,.601,home.y)*smoothstep(.116,.154,abs(home.x))
               *smoothstep(.019,.051,length0)*(1.-smoothstep(.745,.779,home.z));
 loft=mix(loft,.594+.104*down+.074*top+.073*lock.z,.77*cape);
 wave*=1.-.58*cape;
 loft+=pennant*(.13+.11*(2.*seed-1.));
 sweep+=pennant*(.11+.07*top);
 float hook=lock.z*.143*silk;
 float press=min(.68,length(bend)*.94);
 vec3 drag=bend-n*dot(n,bend);
 float lift=max(0.,-dot(drag,comb));
 // A stroke against the grain props up the guard hairs and opens a
 // shallow part, while a stroke with it turns a smooth face to the light.
 float brushed=smoothstep(.0,.83,response.w)*smoothstep(.012,.048,length0);
 float rake=brushed*smoothstep(.02,.57,lift);
 float laid=brushed*smoothstep(.05,.51,dot(drag,comb));
 float split=dot(drag,across);
 vec3 rolled=across*split*.53+comb*dot(drag,comb)*.27;
`,_a=`
 vec3 curve=comb*sweep+across*(gene.z+silk*.132*tuft*(1.-u)+wave*u)+drag*(.66+.49*u)+rolled*brushed*u;
 loft+=lift*.26+hook*(1.-u)+rake*(.39+.18*lock.z)-.071*laid;
 // Bend a guard over the guide, the undercoat curling back slightly
 // toward the skin. Match the shading tangent to the actual curve.
 float ripple=seed*2.-1.;
 vec3 arc=(across*(.042*tuft+.027*ripple)+n*(.027*lock.z+.019*top))*silk;
 vec3 tangent=curve*(.68+.64*u)+n*(loft-.44*u-.42*press)+arc*(4.-8.*u);
 tangent+=across*(wave-.132*silk*tuft)*u*(.68+.32*u);
 vec3 dir=curve*(.68+.32*u)+n*(loft-.22*u-.42*press);
 vec3 h=p+length0*(dir*u+n*(.03-.035*u)+arc*(4.*u*(1.-u)));
 h.y=max(-.714,h.y);
 vec4 view=modelViewMatrix*vec4(h,1.);
 vec3 strand=mat3(modelViewMatrix)*tangent;
`,Ea=Ri+La+Ra+ls+da+`
attribute vec3 home;
attribute vec3 tri,bc;
attribute vec2 st;
attribute vec4 gene;
uniform sampler2D frames,hemisphere,coatAtlas,coatVolume,coatBounce;
uniform int rows;
uniform vec3 sun;
attribute float ao,rank;
attribute vec3 lock;
attribute vec3 part,swath;
uniform vec3 foldState;
uniform float screenHeight,visibleRoots;
centroid varying vec3 tint;

vec4 sampleTriangle(sampler2D field,int line){
 ivec3 id=ivec3(tri);
 ivec3 x=id%512;
 ivec3 y=id/512+ivec3(line*rows);
 return texelFetch(field,ivec2(x.x,y.x),0)*bc.x
    +texelFetch(field,ivec2(x.y,y.y),0)*bc.y
    +texelFetch(field,ivec2(x.z,y.z),0)*bc.z;
}
vec4 readPoint(int line){return sampleTriangle(frames,line);}
void main(){
 vec4 origin=readPoint(0);
 vec3 p=origin.xyz;
 vec4 skin=readPoint(1);
 vec3 n=normalize(skin.xyz);
 vec4 flow=readPoint(2);
 vec3 guide=normalize(flow.xyz+vec3(.0001));
 vec4 response=readPoint(3);
 vec3 bend=response.xyz*(.79+.21*smoothstep(.01,.057,gene.y)+.17*max(0.,gene.w));
${al}`,fi=`
 vec3 side=normalize(cross(view.xyz,strand));
 float pixel=-2.*view.z/(screenHeight*projectionMatrix[1][1]);
 float shortCoat=1.-smoothstep(.012,.046,length0);
 float width=mix(.000255,.000155,shortCoat)*(.88+seed*.23+.16*top+.36*down);
 float taper=1.-smoothstep(visibleRoots*.91,visibleRoots,rank);
 float radius=max(width,pixel*.349)*taper*smoothstep(.00009,.00046,length0);
 view.xyz+=side*position.x*radius*(1.-.92*u);
 gl_Position=projectionMatrix*view;
`,il=`
 vec3 toEye=normalize(-view.xyz);
 vec3 norm=normalize(normalMatrix*(n+.093*curve+(.33+.17*brushed)*drag+brushed*rolled
   +across*(.156*tuft+.37*lock.x)*silk+comb*(.237*lock.y*silk+.45*ridge-.38*fold.y)));
 vec3 l=mat3(viewMatrix)*normalize(sun);
 float lit=dot(norm,l);
 float key=pow(max(0.,(lit+.068)/1.068),1.93);
 float sky=clamp(dot(norm,mat3(viewMatrix)*vec3(0,1,0))*.5+.5,0.,1.);
 float edge=pow(1.-clamp(dot(norm,toEye),0.,1.),3.);
 vec3 axis=normalize(strand);
 float scatter=sqrt(max(0.,1.-pow(abs(dot(axis,l)),2.)));
 float sheen=pow(max(0.,1.-abs(dot(axis,normalize(l+toEye))-.11)),9.);
 float seeLight=sunTransmission(h);
 float exposed=mix(.17,1.,seeLight);
 float wrap=key*exposed;
 float grazing=pow(max(0.,1.-abs(lit)),2.);
 float through=max(0.,dot(l,-toEye));
 // Light still reaches the *top* of a cylinder resting on the rug.
 // Ground occlusion only builds up within a few centimetres of contact.
 float ground=mix(.206,1.,smoothstep(-.743,-.567,h.y));
 float lifted=smoothstep(-.72,-.66,h.y)*smoothstep(-.12,.58,2.*sky-1.);
 ground=mix(ground,1.,lifted*.76);
 float occlusion=mix(.105,1.,ao);
 vec4 openSky=sampleTriangle(hemisphere,0);
 vec3 bent=mat3(modelMatrix)*(openSky.xyz*2.-1.);
 float freeTip=.18*u*mix(.58,1.,top);
 float crowd=1.-openSky.w;
 float access=origin.w*(1.-(.86-freeTip)*crowd);
 vec4 coat=texelFetch(coatAtlas,ivec2(gl_InstanceID%2048,gl_InstanceID/2048),0);
 vec3 albedo=mix(coat.rgb,lipInterior,max(0.,-coat.a)*sqrt(jaw));
 // Tufted white guard hairs grow across the lower ear opening.
 float tuftBase=smoothstep(.517,.567,home.y)*smoothstep(.11,.143,abs(home.x))
               *smoothstep(.641,.699,home.z)*smoothstep(.014,.037,length0);
 albedo=mix(albedo,ivory,tuftBase*(.175+.29*seed+.167*u));
 // Colored bounce off the rug, cooler diffuse sky and a warm broad
 // key. The tips can transmit light even when the root is occluded.
 vec3 horizon=normalize(norm*mat3(viewMatrix)+bent*.89);
 vec3 wp=(modelMatrix*vec4(h,1.)).xyz;
 vec4 recycled=sampleTriangle(coatBounce,0);
 float visibility=mix(recycled.w,1.,.13*u+.09*top);
 vec3 ambient=bouncedLight(wp,horizon,albedo,sky,visibility);
 // Pale fibers redirect broad window illumination toward the eye.
 // The sheen breaks over each lock as its tangent turns away.
 vec3 windowDir=normalize(mat3(viewMatrix)*(vec3(-7.96,4.84,0.)-wp));
 float longitudinal=dot(axis,normalize(windowDir+toEye));
 float reflectivity=exp(-18.*pow(abs(longitudinal+.101),2.));
 float softness=exp(-6.*pow(abs(longitudinal-.24),2.));
 float rim=pow(1.-clamp(dot(toEye,norm),0.,1.),2.);
 float grazingSky=max(0.,.32+.68*dot(norm,windowDir));
 vec3 pearl=vec3(.71,.82,.97)*grazingSky*(.21+.52*top+.38*u)*visibility;
 ambient+=pearl*(.115*reflectivity+.119*softness+.31*rim);
 // Down-facing fiber bundles see a small angle of bright rug
 // through their neighbors. Keep the local roll of the ribs in
 // the diffuse return, even as the direct beam crosses the body.
 float falloff=mix(.53,1.,smoothstep(.22,.8,sky));
 // The guard hairs shelter the down that faces the rug. Use the
 // unperturbed skin orientation for this broad roll, so the shading
 // stays continuous through parted locks and under a moving hand.
 float up=dot(normalMatrix*n,mat3(viewMatrix)*vec3(0.,1.,0.));
 float wool=bodyZone*(1.-smoothstep(.42,.67,home.z));
 ambient*=access*mix(1.,falloff*(.805+.23*smoothstep(-.31,.79,up)),wool);
 // Matte scattering by fine pale hairs in the banded tail.
 ambient+=max(0.,st.x)*(.44+.56*openSky.w)*vec3(.044,.043,.045);

 vec3 sunColor=vec3(1.,.837,.65);
 vec3 direct=sunColor*1.94*wrap*(.41+.59*scatter)*(.39+.61*access);
 // The key crosses the frame of the actual divided window.
 float daylight=windowSun(wp);
 direct*=daylight;
 direct*=mix(1.,.472+.58*smoothstep(-.508,.567,up),wool);
 exposed*=daylight;
 wrap*=daylight;
 // The surface reflection and broader internally reflected lobe have
 // different longitudinal shifts and depend on the actual hair tangent.
 float ti=asin(clamp(dot(axis,l),-.999,.999));
 float tr=asin(clamp(dot(axis,toEye),-.999,.999));
 float halfAngle=.5*(ti+tr);
 float primary=exp(-29.*(halfAngle+.093)*(halfAngle+.093));
 float secondary=exp(-12.*(halfAngle-.15)*(halfAngle-.15));
 float gloss=exposed*max(0.,lit+.13)*(.017+.063*top+.017*seed);
 direct+=sunColor*gloss*(primary+.51*secondary);

 float root=mix(.513,1.22,u)-.078*down;
 float underJaw=smoothstep(.26,.55,home.z)*(1.-smoothstep(.634,.829,home.z))
              *smoothstep(-.12,.164,home.y)*(1.-smoothstep(.207,.37,home.y));
 float throat=1.-smoothstep(.101,.235,abs(home.x));
 occlusion*=1.-underJaw*(.058+.06*throat);
 // Softer ears transmit warm light through their thin pinnae.
 float pinna=smoothstep(.542,.663,home.y)*smoothstep(.083,.147,abs(home.x));
 float lightEar=clamp(-lit*.96+through*.73,0.,1.);
 ambient+=pinna*vec3(.079,.074,.073);
 // Transmission follows the measured thickness as the ear turns.
 vec3 scatterEar=vec3(1.12,.493,.319)*max(0.,-lit)*daylight;
 scatterEar+=vec3(.188,.106,.092)*lightEar;
 scatterEar+=vec3(.153,.113,.108)*(.73+.71*sky);
 ambient+=max(0.,coat.a)*scatterEar*(.27+.83*access);
 ambient*=1.-.061*underJaw*throat;
 // Multiple scattering from the ivory undercoat softens the dark
 // troughs between clumps. Preserve the silver markings in the same light.
 float snow=smoothstep(.42,.882,min(albedo.g,albedo.r));
 float body=1.-smoothstep(.643,.856,home.z);
 ambient+=vec3(.081,.085,.093)*snow*body*access*(.12+.88*sky*sky);
 // Broad diffuse fill below the cheek, including the side in shadow.
 float muzzle=smoothstep(.702,.869,home.z)*(1.-smoothstep(.412,.492,home.y));
 // The white guard hairs are thin here. Across the muzzle the
 // surface normal turns through a large angle within a few mm.
 // Let the front of each pad shadow its underside, retaining the
 // secondary light from the rug in the hollow below it.
 float shortFace=smoothstep(.679,.843,home.z)*(1.-smoothstep(.475,.553,home.y));
 float rollLight=clamp(.5+.5*dot(normalize(normalMatrix*n),windowDir),0.,1.);
 float whitePad=shortFace*snow;
 ambient*=1.-whitePad*(.33-.16*rollLight)*(.26+.74*daylight);
 ambient+=vec3(.056,.048,.042)*muzzle*albedo*access;
 // Warm light carried through the fine white fur on either side of
 // the jaw. A shallow neck fold still screens the underside.
 float jawline=smoothstep(.22,.317,home.y)*(1.-smoothstep(.352,.43,home.y));
 ambient+=vec3(.034,.029,.025)*jawline*smoothstep(.682,.813,home.z)*snow*access;

 // Attenuation in the actual moving fleece. A short ray from the
 // center of the shaft sees the dense bed of fine down. A ray starting
 // above the tip can still meet neighboring locks, cheeks or folded legs.
 vec4 volume=texelFetch(coatVolume,ivec2(gl_InstanceID%2048,gl_InstanceID/2048),0);
 float medium=smoothstep(.008,.034,length0);
 float escape=mix(volume.y,volume.x,smoothstep(.02,.91,u));
 float multiple=mix(.16,.43,snow);
 float cover=1.-mix(multiple,1.,escape);
 ambient*=1.+medium*(.191-1.07*cover);
 ambient+=medium*snow*vec3(.046,.032,.022)*cover*access;
 // The long white cover hairs carry diffuse light around the form
 // into the shadow of the jaw. Couple it to light entering the upper
 // side of the lock, so the exposed tips keep their color and the
 // undersides still fall away close to the floor.
 float openBed=smoothstep(.12,.78,openSky.w)*mix(.38,1.,sky);
 float haloFill=(.019+.056*medium+.061*underJaw+.017*muzzle)*snow;
 ambient+=vec3(1.,.973,.927)*haloFill*openBed*access*(.58+.51*top+.33*u)
          *(1.-.64*wrap)*(.46+.54*ao);
 // Light arriving from a neighboring patch, including the rolled
 // chest under the chin and the indentation behind a folded paw.
 float transfer=1.-.89*smoothstep(.49,.995,access);
 ambient+=recycled.rgb*transfer*(.89-.15*wrap)*(.71+.29*u);
 // Direct light meets a shorter path at an exposed guard hair
 // than on the low side of a lock. Light scattered back out of the
 // pale fibers is softer, warmer and less directional than the key.
 float sunlight=mix(volume.y*volume.a,volume.a,smoothstep(.12,.87,u));
 float veiled=1.-sunlight;
 float transmit=.91*sunlight+.09*volume.z;
 vec3 diffuseReturn=sunColor*vec3(.49,.408,.339)*wrap*access;
 vec3 carried=diffuseReturn*(.22+.78*snow)*veiled;
 direct=mix(direct, direct*(.47+.69*transmit)+carried,medium);
 float variation=.788+.393*seed+.158*top+silk*(.129*tuft+.184*lock.z);
 // Root-to-tip tint changes across a bundle. Pale guard hairs over
 // darker roots pick out the curl even where the coat itself is white.
 albedo=mix(albedo,vec3(.72,.682,.627),.078*top*u*u);
 float flash=max(0.,dot(l,toEye));
 float reverberation=.16*max(0.,1.-abs(dot(norm,l)))*scatter;
 direct+=sunColor*exposed*reverberation*(.26+.57*top)*(1.-flash);
 // Trace soft valleys in the coat where neighboring locks part.
 float valley=smoothstep(.08,.64,-lock.z+.23*lock.x);
 variation*=1.-.234*valley*silk;
 float trough=.76*draw+.78*max(0.,-crease.x)+.76*max(0.,-furrow);
 // Light reaches the high edge of a part, but it has to travel
 // through many fibers to find the down in the hollow.
 // Keep some of the pale diffuse return in the valleys. Only
 // the direct component sees the full shadow of a raised bank.
 // Direct illumination of the short velvet has less wrap than
 // the deeper pale coat on the chest.
 direct*=mix(1.,.29+.49*max(0.,lit),whitePad);
 ambient*=exp(-.15*trough-.033*abs(crease.y));
 direct*=exp(-.57*trough-.073*abs(crease.y));
 variation*=1.+rake*(.21+.24*lock.z)+laid*(.137-.087*valley);
 variation*=1.-.18*brushed*(1.-u);
 float raised=clamp(part.x*pressure*(1.-.51*down)+.34*crease.x,-1.,1.);
 variation*=1.+.24*max(0.,raised)+(.51-.136*shorter)*min(0.,raised);
 // The down remains just visible across a part. It catches more of
 // the warm light from the floor than the raised, sky-facing hairs.
 ambient*=mix(vec3(1.),vec3(1.,.956,.916),clamp(-ridge,0.,1.));
 tint=albedo*(ambient+direct)*root*max(.21,variation)*ground*occlusion*(1.-.245*press);
 tint+=sunColor*wrap*u*(.008+sheen*.062)*ao;
 // Two internal reflections glint across the surface of silver fur
 // in shade even when the direct sun is on the other side of the head.
 tint+=pearl*(.052*reflectivity+.014*softness+.11*rim)*access*u*ground*(1.-medium*cover);
 tint+=coatSheen(wp,norm,toEye,axis)*access*ground*(.23+.91*u)*(1.-medium*cover);
 float halo=(.064+through*1.13+.19*grazing)*edge*exposed;
 tint+=sunColor*halo*u*(.48+.64*top)*ao;
 tint+=sqrt(max(albedo,vec3(0.)))*vec3(.25,.154,.09)*grazing*through*exposed*u;
 if(licking&&home.z>.851&&abs(home.x)<.113)tint*=lipContact(wp);
`,rl=`
uniform highp sampler2D tone0,tone1,tone2,tone3;
uniform highp usampler2D knots0,knots1,knots2,knots3;
uniform int endRoot;
centroid varying vec3 tint;
void main(){
 int index=gl_InstanceID*256+gl_VertexID/7;
 ivec2 id=ivec2(index%2048,index/2048);
 float u=position.y;
 uvec4 knot=u<.2?texelFetch(knots0,id,0):u<.5?texelFetch(knots1,id,0):
      u<.91?texelFetch(knots2,id,0):texelFetch(knots3,id,0);
 if(index>=endRoot||knot.z==0u){
  gl_Position=vec4(2.,2.,2.,1.);
  tint=vec3(0.);
  return;
 }
 vec3 center=uintBitsToFloat(knot.xyz);
 vec2 xy=unpackHalf2x16(knot.w)*(1./1024.);
 vec3 side=vec3(xy,-dot(center.xy,xy)/center.z);
 gl_Position=projectionMatrix*vec4(center+side*position.x,1.);
 tint=u<.2?texelFetch(tone0,id,0).rgb:u<.5?texelFetch(tone1,id,0).rgb:
      u<.91?texelFetch(tone2,id,0).rgb:texelFetch(tone3,id,0).rgb;
}
`;function cl(t){const o=new Ps,s=new Float32Array(256*21),n=new Uint16Array(256*15);for(let a=0;a<256;a++){s.set(t.attributes.position.array,21*a);for(let e=0;e<15;e++)n[15*a+e]=a*7+t.index.getX(e)}return o.setAttribute("position",new eo(s,3)),o.setIndex(new eo(n,1)),o.instanceCount=Math.ceil(t.instanceCount/256),o}const ll=`
 uniform highp sampler2D envelope;
 flat out highp uvec4 knots[4];
`+Ea.replace("vec3 p=origin.xyz;",`
 vec3 p=origin.xyz;
 vec3 eye=(modelViewMatrix*vec4(p,1.)).xyz;
 vec4 clip=projectionMatrix*vec4(eye,1.);
 float extent=gene.y*2.8+.012;
 vec2 bound=vec2(projectionMatrix[0][0],projectionMatrix[1][1])+1.+abs(vec2(projectionMatrix[2].xy));
 bool hidden=any(greaterThan(abs(clip.xy),vec2(clip.w)+extent*bound));
 vec2 uv=.5+.5*clip.xy/clip.w;
 float front=textureLod(envelope,uv,0.).a;
 if(clip.w>front+extent+.122&&front>.01&&!hidden){
  vec2 step1=bound*extent*.5/max(.05,clip.w-extent);
  vec2 step2=step1*vec2(-1.,1.);
  vec4 z=vec4(textureLod(envelope,uv+step1,0.).a,textureLod(envelope,uv-step1,0.).a,
              textureLod(envelope,uv+step2,0.).a,textureLod(envelope,uv-step2,0.).a);
  hidden=all(lessThan(z,vec4(clip.w-extent-.122)))&&all(greaterThan(z,vec4(.01)));
 }
 if(hidden||gene.y<=.000065||rank>=visibleRoots){
  // Every attachment must be overwritten, even if this follicle
  // has just left the view. A clipped draw would leave its old tips.
  ivec2 row=ivec2(gl_VertexID%2048,gl_VertexID/2048);
  gl_Position=vec4((vec2(row)+.5)*2./vec2(textureExtent)-1.,0.,1.);
  gl_PointSize=1.;
  for(int j=0;j<4;j++)knots[j]=uvec4(0u);
  return;
 }
 `).replace("float u=position.y;","float u;").replace("centroid varying vec3 tint;","vec3 tint;")+`
 float homeLoft=loft;
 const float knot[4]=float[4](0.,.36,.71,1.);
 for(int i=0;i<4;i++){
  u=knot[i];loft=homeLoft;
  ${_a}
  ${fi.slice(0,fi.indexOf(" view.xyz+="))}
  vec2 dx=side.xy*radius*(1.-.92*u);
  knots[i]=uvec4(floatBitsToUint(view.xyz),packHalf2x16(dx*1024.));
 }
 ivec2 texel=ivec2(gl_VertexID%2048,gl_VertexID/2048);
 gl_Position=vec4((vec2(texel)+.5)*2./vec2(textureExtent)-1.,0.,1.);
 gl_PointSize=1.;
}
`;function hl(t,o,s,n){const a=Math.ceil(o.instanceCount/2048),e=new vo(2048,a,{type:wo,count:4,depthBuffer:!1,minFilter:ro,magFilter:ro});s.envelope={value:null};const i=new Co;for(const S of["home","tri","bc","st","gene","ao","rank","lock","part","swath"]){const _=o.getAttribute(S);_.stride=_.itemSize,i.setAttribute(S,new Aa(_,_.stride,0,_.normalized))}i.setAttribute("position",i.getAttribute("home"));const c=`
 varying vec3 tones[4];
 `+Ea.replace("centroid varying vec3 tint;","vec3 tint;").replace("float u=position.y;","float u;")+`
 float homeLoft=loft;
 const float knot[4]=float[4](0.,.36,.71,1.);
 for(int i=0;i<4;i++){
  u=knot[i];loft=homeLoft;
  ${_a}
  ${il.replaceAll("gl_InstanceID","gl_VertexID")}
  tones[i]=tint;
 }
 ivec2 texel=ivec2(gl_VertexID%2048,gl_VertexID/2048);
 gl_Position=vec4((vec2(texel)+.5)*2./vec2(2048.,${a}.)-1.,0.,1.);
 gl_PointSize=1.;
}`,h=new jt({uniforms:s,vertexShader:c,depthTest:!1,depthWrite:!1,toneMapped:!1,fragmentShader:`
  varying vec3 tones[4];
  layout(location=1) out vec4 first;
  layout(location=2) out vec4 second;
  layout(location=3) out vec4 third;
  void main(){
   gl_FragColor=vec4(tones[0],1.);
   first=vec4(tones[1],1.);
   second=vec4(tones[2],1.);
   third=vec4(tones[3],1.);
  }
 `}),d=new vo(2048,a,{type:bi,format:Ar,count:4,depthBuffer:!1,minFilter:ro,magFilter:ro}),l=new Co;for(const[S,_]of Object.entries(i.attributes))l.setAttribute(S,_);const r=new un(l,new jt({uniforms:s,vertexShader:ll.replaceAll("textureExtent","2048.,"+a+"."),glslVersion:Sr,fragmentShader:`
   flat in highp uvec4 knots[4];
   layout(location=0) out highp uvec4 a;
   layout(location=1) out highp uvec4 b;
   layout(location=2) out highp uvec4 c;
   layout(location=3) out highp uvec4 d;
   void main(){a=knots[0];b=knots[1];c=knots[2];d=knots[3];}
  `,depthTest:!1,depthWrite:!1,toneMapped:!1}));r.frustumCulled=!1,r.matrixAutoUpdate=!1;const f=new jo;f.add(r);for(let S=0;S<4;S++)s["knots"+S]={value:d.textures[S]};s.endRoot={value:o.instanceCount};const u=4,w=new Uint32Array(o.instanceCount),m=[[],[]],g=o.getAttribute("home").array;let p=0;const y=[];for(let S=0;S<u;S++){y.push(p);for(let _=S;_<w.length;_+=u)w[p++]=_,g[_*3+1]<-.412&&g[_*3+2]>.306&&m[+(g[_*3]>0)].push(_)}y.push(p);const x=m.map(S=>new eo(new Uint32Array(S),1)),M=new eo(w,1);i.setIndex(M);const z=new un(i,h);z.matrixAutoUpdate=!1,z.frustumCulled=!1;const T=new jo;T.add(z);for(let S=0;S<4;S++)s["tone"+S]={value:e.textures[S]};let A=-1;return n.domElement.addEventListener("webglcontextrestored",()=>{A=-1}),(S,_,v)=>{t.updateWorldMatrix(!0,!1),z.matrix.copy(t.matrixWorld),z.matrixWorldNeedsUpdate=!0;const k=n.getRenderTarget(),b=n.autoClear;A<0||_>.25?i.setDrawRange(0,o.instanceCount):i.setDrawRange(y[A],y[A+1]-y[A]),A=(A+1)%u;try{r.matrix.copy(z.matrix),r.matrixWorldNeedsUpdate=!0,n.autoClear=!1,n.setRenderTarget(d),n.render(f,S),n.setRenderTarget(e),n.render(T,S);const L=v&&x[+(v>0)];L&&(i.setIndex(L),i.setDrawRange(0,L.count),n.render(T,S))}finally{i.setIndex(M),n.autoClear=b,n.setRenderTarget(k)}}}const fl=`
centroid varying vec3 tint;

void main(){
 gl_FragColor=vec4(tint,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function Kt(t){return t=Math.imul(t^t>>>16,73244475),t=Math.imul(t^t>>>16,73244475),t^t>>>16}const Go=1/4294967296;function nr(t){return t=Kt(Kt(Kt(t))),(t>>>0)*Go>=.36&&(t=Kt(t)),Kt(Kt(Kt(Kt(Kt(t)))))}function dl(t,o,s){const{rest:n}=o,a=zc(t.geometry,n);s=o.toeOcclusion?.(s)??s;for(let e=0;e<n.count;e++){const i=R(.734,.815,n.getZ(e))*R(.277,.379,n.getY(e));s[e]=Math.round(ze(s[e],246,we(i,.91*a[2*e])))}return t.geometry.setAttribute("rootAO",new Rr(s,1,!0)),{shell:a,shade:s}}const Zs=[[0,63121471],[446e3,3147826889],[557500,1867014433],[743333,155945356],[892e3,2195149098],[1115e3,527009145],[1338e3,1466408069],[1486666,3367995510],[1672500,3940299837],[1784e3,1883506446]];function ul(t){let o=Zs.length-1;for(;o>0&&Zs[o][0]>t;)o--;const[s,n]=Zs[o];let a=Kt(n);for(let e=s;e<t;e++)a=nr(a);return a}function pl(t,o,s,n,a=0,e=null,i=null){const{rest:c}=o,{shell:h,shade:d}=dl(t,o,s),l=el(o);let r=ul(a);const f=t.geometry,u=f.index.array,w=f.attributes.coatSite.array,m=new Ps,g=new Float32Array(2*n),p=new Float32Array(3*n),y=new Float32Array(n),x=new Float32Array(3*n),M=new Float32Array(3*n),z=new Float32Array(n*3),T=new Float32Array(3*n),A=new Float32Array(3*n),S=new Float32Array(2*n),_=new Float32Array(4*n),v=Te(),k=Te(),b=Te(),L=Te();let E=0;const P=new Float32Array(u.length/3),I=P.slice(),D=new Float32Array(n);for(let N=0;N<u.length;N+=3){v.fromBufferAttribute(c,u[N]),k.fromBufferAttribute(c,u[N+1]),b.fromBufferAttribute(c,u[N+2]);const X=ke(v.x+k.x+b.x)/3,oe=(v.y+k.y+b.y)/3,ee=(v.z+k.z+b.z)/3,ne=k.sub(v).cross(b.sub(v)).length(),le=R(.083,.036,lo(X-.088,(oe-.474)*1.23))*R(.778,.839,ee),se=R(.176,.314,oe)*R(.543,.831,ee),F=1+3.25*(R(.53,.595,oe)*R(.098,.154,X))+1.1*R(-.53,-.627,oe)+1.2*R(-.47,-.59,ee)+6.2*se+16*le;I[N/3]=1/F,E+=ne*F,P[N/3]=E}const B=new Uint32Array(65536),H=P.length-1;for(let N=0,X=0;N<B.length;N++){const oe=N/B.length*E;for(;X<H&&P[X]<oe;)X++;B[N]=X}function q(N){const X=N*E;let oe=B[Math.floor(N*B.length)];for(;oe<H&&P[oe]<X;)oe++;return oe}const j=i?.(c,n,a,D,u,q,r,nr);for(let N=0;N<n;N++){let X;if(j){const ge=D[N]-a;r=j.state[ge],X=j.choices[ge]>>>6}else X=q((r>>>0)*Go),D[N]=I[X];const oe=X*3;r=Kt(r);let ee=(r>>>0)*Go;r=Kt(r);let ne=(r>>>0)*Go;ee+ne>1&&(ee=1-ee,ne=1-ne);const le=N*2;let se=0,Q=0,F=0;for(let ge=0;ge<3;ge++){let re=u[oe+ge],ce=ge===0?ee:ge===1?ne:1-ee-ne;y[N]+=d[re]*ce/255,T[3*N+ge]=re,A[3*N+ge]=ce;const xe=3*re,Se=c.array;se+=Se[xe]*ce,Q+=Se[xe+1]*ce,F+=Se[xe+2]*ce,g[le]+=ce*h[2*re],g[le+1]+=ce*h[2*re+1],S[le]+=ce*w[2*re],S[le+1]+=ce*w[2*re+1]}L.set(se,Q,F),z[3*N]=se,z[3*N+1]=Q,z[3*N+2]=F;const U=R(-.485,-.57,F)*R(.138,.05,ke(se)),O=R(.623,.87,F)*R(.156,.34,Q),$=R(.49,.613,Q)*R(.074,.143,ke(se)),Z=R(.17,.54,F)*R(.845,.639,F)*R(-.345,.126,Q),ae=R(-.111,-.498,Q);r=Kt(r);const fe=(r>>>0)*Go<.36;fe||(r=Kt(r));const ue=fe?-1:((r>>>0)*Go)**7;let pe=.055+.009*Z-.032*ae;pe*=1-.077*ae*R(-.647,-.543,Q),pe=ze(pe,.049-.009*S[le+1],U),pe=ze(pe,.0095,R(-.558,-.627,Q)*R(.005,.054,F-(F>0?.537:-.405))),F<-.426&&F>-.496&&S[le]<.1&&(pe*=ze(.043,1,R(.016,.063,lo(se,(Q-.017)*1.23)))),pe=ze(pe,.0081,O),pe=ze(pe,.0175,R(.467,.585,Q)*R(.54,.689,F));const de=R(.518,.612,Q)*R(.496,.615,F)*R(.151,.073,ke(se));if(pe=ze(pe,.0215,de),pe=ze(pe,.009,$),$>0){const ge=g[le];pe*=1-.68*ge*R(.002,.022,.225-ke(se));const re=Fi(se,Q);let ce=0,xe=0;for(let Oe=0;Oe<3;Oe++)ce+=o.normal.getZ(T[3*N+Oe])*A[3*N+Oe],xe+=o.normal.getX(T[3*N+Oe])*A[3*N+Oe];const Se=R(.652,.693,F)*R(.145,.187,ke(se))*R(-.04,.49,ce),Pe=Pi(re,Q,F,ce,Math.sign(se)*xe),Ie=Q+.42*re+.005*ve(129*se+41*Q)+.002*ve(274*se),Fe=Jt(-(((Ie-.586)/.014)**2))+.62*Jt(-(((Ie-.611)/.009)**2))+.81*Jt(-(((Ie-.63)/.013)**2))+.48*Jt(-(((Ie-.658)/.012)**2));pe+=Pe*(.004+Fe*(fe?.004:.011+.064*ue));const He=Ii(se,Q,F,ce),be=ve(101*Q-45*ke(se)+.71*ve(178*Q+22*se)),ye=R(.02,.06,-re);pe+=He*ye*(.726+.106*be)*(fe?.004:.019+.048*ue);const he=Ie-.59+.18*(ke(se)-.19)+.002*ve(87*se),Me=Se*R(.212,.18,ke(se))*Jt(-((he/.009)**2));pe+=Me*(.006+.023*ue);const Le=Q-.561+.32*(ke(se)-.186)+.003*ve(213*se+36*Q),Ce=Se*Jt(-((Le/.013)**2))*R(.134,.2,ke(se));pe+=Ce*(fe?.003:.017+.028*ue)}if(F>.505&&Q>-.02){pe=ze(pe,.019,R(.52,.731,F)*R(.255,.442,Q)*R(.115,.19,ke(se))*(1-$));const ge=R(.704,.874,F)*R(.209,.292,Q)*R(.381,.326,Q);pe=ze(pe,.014+.004*R(.337,.294,Q),ge);const re=R(.68,.809,F)*R(.93,.853,F)*R(.19,.254,Q)*R(.367,.304,Q);pe*=1-.055*re;const ce=R(.514,.707,F)*R(.874,.765,F)*R(.071,.205,Q)*R(.42,.286,Q);pe=ze(pe,.032,ce*.87*(1-.26*re));const xe=R(.505,.701,F)*R(.868,.754,F)*R(-.02,.13,Q)*R(.327,.236,Q);pe=ze(pe,.041,xe*.82);const Se=R(.038,.117,ke(se))*R(.72,.844,F)*R(.264,.34,Q)*R(.475,.4,Q);pe+=Se*(.0025+.008*ue)}if(F>.765){const ge=ke(se),re=ge*or,ce=ol(re,Q),xe=R(.389,.401,Q),Se=xe*(63e-5*ve(1203*se)+32e-5*ve(1901*se+656*Q));pe*=1-R(-.008,8e-4+.0012*xe,ce+Se);const Pe=Bo(ge),Ie=Q-Pe,Fe=R(.86,.919,F)*R(.409,.372,Q)*R(.309,.342,Q),He=.47*ve(989*se+423*Q)+.31*ve(1807*se-1408*Q)+.22*ve(3022*se+2629*Q);pe*=1-Fe*(.246-.194*He-.255*we(0,ue));const be=R(.002,-.004,Ie)*R(.043,.016,ge),ye=R(.0039+.0019*He+.00242*be,48e-5+88e-5*be,ke(Ie))*R(.056,.029,ge),he=R(.0046+86e-5*He,.0013,ge)*R(.334,.344,Q)*R(.38,.365,Q);if(pe*=1-.997*R(.869,.913,F)*we(ye,he),S[le]<0){const Le=ke(S[le+1])+41e-5*ve(Q*549+se*1882)+32e-5*ve(se*679+F*546)+29e-5*ve(789*se+927*Q),Ce=R(.466,.485,Q-.147*(ge-.084)),We=R(.001,.0027,Le)*R(.0084,.003,Le)*Ce*(.001+.004*ue)*(.63+.31*ve(962*se)+.27*ve(Q*653+se*461));pe=ze(.0032,pe,R(.001,.013,Le))*R(53e-5,.0021,Le)+We,S[le]<=-1&&(pe=0)}}l(M,3*N,L,T,A,pe,x,p),pe*=H0(se,Q,F,M,3*N),r=Kt(r);const ie=(r>>>0)*Go;r=Kt(r);const C=(r>>>0)*Go,te=M[3*N+1],J=.48+.3*R(.01,.059,pe)+.22*U,K=fe?.52+.24*C:.979+J*(.159*(C-.5)+.192*ue+.116*te+.219*M[3*N+2]);_[4*N]=ie,_[4*N+1]=pe*K,r=Kt(r);const me=(r>>>0)*Go;r=Kt(r),_[4*N+2]=(me+(r>>>0)*Go-1)*.075+.052*te,_[4*N+3]=ue,j||(r=Kt(r)),e&&(N+1&32767)===0&&e(N+1)}return e&&n%32768&&e(n),m.setAttribute("rate",new Ro(D,1)),m.setAttribute("auricle",new Ro(g,2)),m.setAttribute("part",new Ro(x,3)),m.setAttribute("swath",new Ro(p,3)),m.setAttribute("lock",new Ro(M,3)),m.setAttribute("ao",new Ro(y,1)),m.setAttribute("home",new Ro(z,3)),m.setAttribute("tri",new Ro(T,3)),m.setAttribute("bc",new Ro(A,3)),m.setAttribute("st",new Ro(S,2)),m.setAttribute("gene",new Ro(_,4)),m.setAttribute("position",new Fs([-1,0,0,1,0,0,-1,.36,0,1,.36,0,-1,.71,0,1,.71,0,0,1,0],3)),m.setIndex([0,1,2,2,1,3,2,3,4,4,3,5,4,5,6]),m.instanceCount=n,{h:m,total:E,groups:j?.groups}}function b1(t,o,s,n,a,e,i){const{rest:c,rows:h,texture:d}=o,l=innerWidth<640?129e4:223e4,{h:r,total:f}=pl(t,o,a,l);Z0(r);const u=new jt({vertexShader:rl,fragmentShader:fl,side:Po,uniforms:{...s.canopy,...i,floorMap:{value:s.floorProbe.texture},foldState:{value:Te()},jaw:{value:0},maskTex:{value:n},follicles:{value:V0()},frames:{value:d},rows:{value:h},sun:{value:s.sun.position},screenHeight:{value:1},visibleRoots:{value:l}}}),w=new ho(cl(r),u);w.frustumCulled=!1,t.add(w);const m=dc(t,u.uniforms),g=Q0(e,r,u.uniforms),p=tl(t,u.uniforms,h),y=Ea+_a,x=U0(t,{geometry:r},u.uniforms,y),M=W0(t,r,u.uniforms,y,f*.5,t.parent);t.material=new jt({uniforms:u.uniforms,vertexShader:Ra+ls+da+`
   attribute vec3 bindPoint;
   attribute vec2 coatSite,auricle;
   attribute float rootAO,skyAccess;
   uniform sampler2D hemisphere,coatBounce;
   centroid varying vec3 skinPoint,rootData,rootNormal,worldPoint,transfer;
   centroid varying vec2 siteAtRoot,lining;
   centroid varying float paneView;
   uniform vec3 sun;
   void main(){
    vec3 n=normalize(mat3(modelMatrix)*normal);
    float sky=clamp(n.y*.5+.5,0.,1.);
    float lit=dot(n,normalize(sun));
    float key=pow(max(0.,(lit+.17)/1.17),1.42)*mix(.17,1.,sunTransmission(position));
    float ground=mix(.206,1.,smoothstep(-.743,-.567,position.y));
    key*=windowSun((modelMatrix*vec4(position,1.)).xyz);
    float free=texelFetch(hemisphere,ivec2(gl_VertexID%512,gl_VertexID/512),0).w;
    rootData=vec3(skyAccess*(.14+.86*free),key,.765*ground*mix(.105,1.,rootAO));
    vec4 field=texelFetch(coatBounce,ivec2(gl_VertexID%512,gl_VertexID/512),0);
    paneView=field.w;
    vec3 received=field.rgb;
    transfer=received*(1.-.89*smoothstep(.49,.995,rootData.x))*.71;
    rootNormal=n;
    skinPoint=bindPoint;siteAtRoot=coatSite;lining=auricle;
    worldPoint=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:Ri+La+da+sl+`
   centroid varying vec3 skinPoint,rootData,rootNormal,worldPoint,transfer;
   centroid varying vec2 siteAtRoot,lining;
   centroid varying float paneView;
   void main(){
    vec3 coat=pigment(siteAtRoot,skinPoint,lining.x);
    vec3 n=normalize(rootNormal);
    vec3 bounce=bouncedLight(worldPoint,n,coat,n.y*.5+.5,paneView);
    vec3 light=bounce*rootData.x+transfer+vec3(1.,.852,.693)*1.32*rootData.y*(.64+.36*rootData.x);
    light+=lining.y*vec3(.603,.271,.223)*max(0.,dot(n,normalize(vec3(8.,-6.26,2.21))))*rootData.x;
    light+=lining.x*vec3(.216,.138,.114);
    vec3 color=coat*light*rootData.z;
    if(skinPoint.z>.908&&abs(skinPoint.x)<.041&&abs(skinPoint.y-.384)<.028)
      color=planum(skinPoint,n,worldPoint,color,light);
    if(siteAtRoot.x<-.89){
     vec3 V=normalize(cameraPosition-worldPoint);
     float line=1.-smoothstep(.00032,.00146,abs(siteAtRoot.y));
     float flash=pow(max(0.,dot(n,normalize(V+vec3(-.69,.56,.44)))),60.);
     float dew=pow(1.-clamp(dot(n,V),0.,1.),4.);
     float bead=.47+.53*grain(skinPoint.xy*461.);
     color+=vec3(1.,.94,.87)*line*bead*(.18*flash+.038*dew);
    }
    if(licking&&skinPoint.z>.851&&abs(skinPoint.x)<.113)color*=lipContact(worldPoint);
    gl_FragColor=vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`});const z=hl(t,r,u.uniforms,e),T=h*512*4*3,A=d.image.data,S=new Float32Array(c.count*3),_=new Float32Array(c.count*3),v=_.slice(),k=new Float32Array(c.count);for(let H=0;H<c.count;H++){const q=c.getZ(H),j=c.getY(H),N=R(.56,.822,q)*R(.17,.331,j),X=R(-.12,-.61,j);k[H]=(.108+.054*R(-.39,-.68,q))*(1-.97*N)*(1-.89*X)}let b=-1,L=!1;e.domElement.addEventListener("webglcontextrestored",()=>{b=-1});let E=!1;const P=new bn,{delta:I,pull:D}=o.brush,B=G0(o);return function(q,j,N,X){u.uniforms.envelope.value=X,m(),u.uniforms.jaw.value=q.jaw,u.uniforms.foldState.value.set(.63*q.lie+.42*q.sit-.26*q.stretch,.3+.25*q.sit+.24*q.lie+.42*q.sleep+.46*q.pitch-.3*q.chin,.47*q.yaw),u.uniforms.screenHeight.value=e.getDrawingBufferSize(P).y;const oe=N.position.distanceTo(t.parent.position);u.uniforms.visibleRoots.value=Math.round(l*ze(1,.74,R(5.5,8.5,oe)));const ee=q.contact?.current(),ne=1/we(1e-8,I.lengthSq()),le=q.contact?.pressure??1,se=48-14*le,Q=Jt(-j*24),F=Jt(-j*3.9),U=Jt(-j*24),O=Jt(-j*11),$=1/we(.005,j);B.update(q);const Z=t.parent.matrix.elements;for(let ue=0;ue<c.count;ue++){const pe=ue*4,de=ue*3,ie=pe+T;let C=0,te=0,G=0,J=0;if(ee){te=A[pe]-ee.x,G=A[pe+1]-ee.y,J=A[pe+2]-ee.z;const Le=De(1,we(0,-(te*I.x+G*I.y+J*I.z)*ne));te+=Le*I.x,G+=Le*I.y,J+=Le*I.z;const Ce=te*te+G*G+J*J;if(Ce*se<1){const Oe=pe+h*512*4,We=A[Oe]*te+A[Oe+1]*G+A[Oe+2]*J,Ze=1-R(.03,.089,We);C=we(0,1-se*Ce)*(1-.24*Le)*Ze*le}}const K=A[pe],me=A[pe+2],ge=Z[0]*K+Z[8]*me+Z[12],re=A[pe+1],ce=Z[2]*K+Z[10]*me+Z[14],xe=(ge-_[de])*$-v[de],Se=(re-_[de+1])*$-v[de+1],Pe=(ce-_[de+2])*$-v[de+2];_[de]=ge,_[de+1]=re,_[de+2]=ce,E&&(v[de]+=xe*(1-O),v[de+1]+=Se*(1-O),v[de+2]+=Pe*(1-O));const Ie=E?-k[ue]*(1-C)/Math.sqrt(1+.42*(xe*xe+Se*Se+Pe*Pe)):0,Fe=(xe*Z[0]+Pe*Z[2])*Ie,He=Se*Ie,be=(xe*Z[8]+Pe*Z[10])*Ie,ye=we(C*C,A[ie+3]*F),he=C?24:ze(24,4.8,De(1,ye*2.72)),Me=C?Q:ye>1e-4?Jt(-he*j):U;for(let Le=0;Le<3;Le++){const Ce=(Le===0?Fe:Le===1?He:be)+B.force[pe+Le]+C*C*((Le===0?D.x+te*6.6:Le===1?D.y+G*6.6:D.z+J*6.6)-A[pe+h*512*4+Le]*.584),Oe=A[ie+Le]-Ce,We=S[de+Le]+Oe*he;A[ie+Le]=Ce+(Oe+We*j)*Me,S[de+Le]=(S[de+Le]-We*j*he)*Me}A[ie+3]=ye}E=!0,g();const ae=q.motion.paws[q.motion.restSide>0?2:0].knead?.unfold,fe=ae>.65;(b<=0||fe&&!L)&&p(e),L=fe,x(e),M(e,b),b=(b+1)%4,z(N,j,ae!=null?q.motion.restSide:0)}}class k1 extends Lr{constructor(o){super(o),this.type=wo}parse(o){const i=function(S,_){switch(S){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(_||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(_||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(_||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(_||""))}},r=function(S,_,v){_=_||1024;let b=S.pos,L=-1,E=0,P="",I=String.fromCharCode.apply(null,new Uint16Array(S.subarray(b,b+128)));for(;0>(L=I.indexOf(`
`))&&E<_&&b<S.byteLength;)P+=I,E+=I.length,b+=128,I+=String.fromCharCode.apply(null,new Uint16Array(S.subarray(b,b+128)));return-1<L?(S.pos+=E+L+1,P+I.slice(0,L)):!1},f=function(S){const _=/^#\?(\S+)/,v=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,k=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,b=/^\s*FORMAT=(\S+)\s*$/,L=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,E={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let P,I;for((S.pos>=S.byteLength||!(P=r(S)))&&i(1,"no header found"),(I=P.match(_))||i(3,"bad initial token"),E.valid|=1,E.programtype=I[1],E.string+=P+`
`;P=r(S),P!==!1;){if(E.string+=P+`
`,P.charAt(0)==="#"){E.comments+=P+`
`;continue}if((I=P.match(v))&&(E.gamma=parseFloat(I[1])),(I=P.match(k))&&(E.exposure=parseFloat(I[1])),(I=P.match(b))&&(E.valid|=2,E.format=I[1]),(I=P.match(L))&&(E.valid|=4,E.height=parseInt(I[1],10),E.width=parseInt(I[2],10)),E.valid&2&&E.valid&4)break}return E.valid&2||i(3,"missing format specifier"),E.valid&4||i(3,"missing image size specifier"),E},u=function(S,_,v){const k=_;if(k<8||k>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);k!==(S[2]<<8|S[3])&&i(3,"wrong scanline width");const b=new Uint8Array(4*_*v);b.length||i(4,"unable to allocate buffer space");let L=0,E=0;const P=4*k,I=new Uint8Array(4),D=new Uint8Array(P);let B=v;for(;B>0&&E<S.byteLength;){E+4>S.byteLength&&i(1),I[0]=S[E++],I[1]=S[E++],I[2]=S[E++],I[3]=S[E++],(I[0]!=2||I[1]!=2||(I[2]<<8|I[3])!=k)&&i(3,"bad rgbe scanline format");let H=0,q;for(;H<P&&E<S.byteLength;){q=S[E++];const N=q>128;if(N&&(q-=128),(q===0||H+q>P)&&i(3,"bad scanline data"),N){const X=S[E++];for(let oe=0;oe<q;oe++)D[H++]=X}else D.set(S.subarray(E,E+q),H),H+=q,E+=q}const j=k;for(let N=0;N<j;N++){let X=0;b[L]=D[N+X],X+=k,b[L+1]=D[N+X],X+=k,b[L+2]=D[N+X],X+=k,b[L+3]=D[N+X],L+=4}B--}return b},w=function(S,_,v,k){const b=S[_+3],L=Math.pow(2,b-128)/255;v[k+0]=S[_+0]*L,v[k+1]=S[_+1]*L,v[k+2]=S[_+2]*L,v[k+3]=1},m=function(S,_,v,k){const b=S[_+3],L=Math.pow(2,b-128)/255;v[k+0]=ms.toHalfFloat(Math.min(S[_+0]*L,65504)),v[k+1]=ms.toHalfFloat(Math.min(S[_+1]*L,65504)),v[k+2]=ms.toHalfFloat(Math.min(S[_+2]*L,65504)),v[k+3]=ms.toHalfFloat(1)},g=new Uint8Array(o);g.pos=0;const p=f(g),y=p.width,x=p.height,M=u(g.subarray(g.pos),y,x);let z,T,A;switch(this.type){case Ln:A=M.length/4;const S=new Float32Array(A*4);for(let v=0;v<A;v++)w(M,v*4,S,v*4);z=S,T=Ln;break;case wo:A=M.length/4;const _=new Uint16Array(A*4);for(let v=0;v<A;v++)m(M,v*4,_,v*4);z=_,T=wo;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:x,data:z,header:p.string,gamma:p.gamma,exposure:p.exposure,type:T}}setDataType(o){return this.type=o,this}load(o,s,n,a){function e(i,c){switch(i.type){case Ln:case wo:i.colorSpace=Zo,i.minFilter=Yt,i.magFilter=Yt,i.generateMipmaps=!1,i.flipY=!0;break}s&&s(i,c)}return super.load(o,e,n,a)}}class M1 extends _r{constructor(o){super(o),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(s){return new xl(s)}),this.register(function(s){return new vl(s)}),this.register(function(s){return new Ll(s)}),this.register(function(s){return new _l(s)}),this.register(function(s){return new El(s)}),this.register(function(s){return new kl(s)}),this.register(function(s){return new Ml(s)}),this.register(function(s){return new zl(s)}),this.register(function(s){return new Tl(s)}),this.register(function(s){return new wl(s)}),this.register(function(s){return new Al(s)}),this.register(function(s){return new bl(s)}),this.register(function(s){return new Rl(s)}),this.register(function(s){return new Sl(s)}),this.register(function(s){return new gl(s)}),this.register(function(s){return new Fl(s)}),this.register(function(s){return new Il(s)})}load(o,s,n,a){const e=this;let i;if(this.resourcePath!=="")i=this.resourcePath;else if(this.path!==""){const d=$n.extractUrlBase(o);i=$n.resolveURL(d,this.path)}else i=$n.extractUrlBase(o);this.manager.itemStart(o);const c=function(d){a?a(d):console.error(d),e.manager.itemError(o),e.manager.itemEnd(o)},h=new va(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(o,function(d){try{e.parse(d,i,function(l){s(l),e.manager.itemEnd(o)},c)}catch(l){c(l)}},n,c)}setDRACOLoader(o){return this.dracoLoader=o,this}setKTX2Loader(o){return this.ktx2Loader=o,this}setMeshoptDecoder(o){return this.meshoptDecoder=o,this}register(o){return this.pluginCallbacks.indexOf(o)===-1&&this.pluginCallbacks.push(o),this}unregister(o){return this.pluginCallbacks.indexOf(o)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(o),1),this}parse(o,s,n,a){let e;const i={},c={},h=new TextDecoder;if(typeof o=="string")e=JSON.parse(o);else if(o instanceof ArrayBuffer)if(h.decode(new Uint8Array(o,0,4))===sr){try{i[at.KHR_BINARY_GLTF]=new Pl(o)}catch(r){a&&a(r);return}e=JSON.parse(i[at.KHR_BINARY_GLTF].content)}else e=JSON.parse(h.decode(o));else e=o;if(e.asset===void 0||e.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const d=new Xl(e,{path:s||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});d.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){const r=this.pluginCallbacks[l](d);r.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[r.name]=r,i[r.name]=!0}if(e.extensionsUsed)for(let l=0;l<e.extensionsUsed.length;++l){const r=e.extensionsUsed[l],f=e.extensionsRequired||[];switch(r){case at.KHR_MATERIALS_UNLIT:i[r]=new yl;break;case at.KHR_DRACO_MESH_COMPRESSION:i[r]=new Cl(e,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:i[r]=new jl;break;case at.KHR_MESH_QUANTIZATION:i[r]=new Dl;break;default:f.indexOf(r)>=0&&c[r]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+r+'".')}}d.setExtensions(i),d.setPlugins(c),d.parse(n,a)}parseAsync(o,s){const n=this;return new Promise(function(a,e){n.parse(o,s,a,e)})}}function ml(){let t={};return{get:function(o){return t[o]},add:function(o,s){t[o]=s},remove:function(o){delete t[o]},removeAll:function(){t={}}}}const at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class gl{constructor(o){this.parser=o,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const o=this.parser,s=this.parser.json.nodes||[];for(let n=0,a=s.length;n<a;n++){const e=s[n];e.extensions&&e.extensions[this.name]&&e.extensions[this.name].light!==void 0&&o._addNodeRef(this.cache,e.extensions[this.name].light)}}_loadLight(o){const s=this.parser,n="light:"+o;let a=s.cache.get(n);if(a)return a;const e=s.json,h=((e.extensions&&e.extensions[this.name]||{}).lights||[])[o];let d;const l=new Ao(16777215);h.color!==void 0&&l.setRGB(h.color[0],h.color[1],h.color[2],Zo);const r=h.range!==void 0?h.range:0;switch(h.type){case"directional":d=new Ir(l),d.target.position.set(0,0,-1),d.add(d.target);break;case"point":d=new Fr(l),d.distance=r;break;case"spot":d=new Er(l),d.distance=r,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,d.angle=h.spot.outerConeAngle,d.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,d.target.position.set(0,0,-1),d.add(d.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return d.position.set(0,0,0),Xo(d,h),h.intensity!==void 0&&(d.intensity=h.intensity),d.name=s.createUniqueName(h.name||"light_"+o),a=Promise.resolve(d),s.cache.add(n,a),a}getDependency(o,s){if(o==="light")return this._loadLight(s)}createNodeAttachment(o){const s=this,n=this.parser,e=n.json.nodes[o],c=(e.extensions&&e.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(h){return n._getNodeRef(s.cache,c,h)})}}class yl{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return Sn}extendParams(o,s,n){const a=[];o.color=new Ao(1,1,1),o.opacity=1;const e=s.pbrMetallicRoughness;if(e){if(Array.isArray(e.baseColorFactor)){const i=e.baseColorFactor;o.color.setRGB(i[0],i[1],i[2],Zo),o.opacity=i[3]}e.baseColorTexture!==void 0&&a.push(n.assignTexture(o,"map",e.baseColorTexture,Fn))}return Promise.all(a)}}class wl{constructor(o){this.parser=o,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(o,s){const a=this.parser.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=a.extensions[this.name].emissiveStrength;return e!==void 0&&(s.emissiveIntensity=e),Promise.resolve()}}class xl{constructor(o){this.parser=o,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Ko}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];if(i.clearcoatFactor!==void 0&&(s.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&e.push(n.assignTexture(s,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(s.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&e.push(n.assignTexture(s,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(e.push(n.assignTexture(s,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const c=i.clearcoatNormalTexture.scale;s.clearcoatNormalScale=new bn(c,c)}return Promise.all(e)}}class vl{constructor(o){this.parser=o,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Ko}extendMaterialParams(o,s){const a=this.parser.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=a.extensions[this.name];return s.dispersion=e.dispersion!==void 0?e.dispersion:0,Promise.resolve()}}class bl{constructor(o){this.parser=o,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Ko}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return i.iridescenceFactor!==void 0&&(s.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&e.push(n.assignTexture(s,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(s.iridescenceIOR=i.iridescenceIor),s.iridescenceThicknessRange===void 0&&(s.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&e.push(n.assignTexture(s,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(e)}}class kl{constructor(o){this.parser=o,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Ko}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[];s.sheenColor=new Ao(0,0,0),s.sheenRoughness=0,s.sheen=1;const i=a.extensions[this.name];if(i.sheenColorFactor!==void 0){const c=i.sheenColorFactor;s.sheenColor.setRGB(c[0],c[1],c[2],Zo)}return i.sheenRoughnessFactor!==void 0&&(s.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&e.push(n.assignTexture(s,"sheenColorMap",i.sheenColorTexture,Fn)),i.sheenRoughnessTexture!==void 0&&e.push(n.assignTexture(s,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(e)}}class Ml{constructor(o){this.parser=o,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Ko}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return i.transmissionFactor!==void 0&&(s.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&e.push(n.assignTexture(s,"transmissionMap",i.transmissionTexture)),Promise.all(e)}}class zl{constructor(o){this.parser=o,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Ko}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];s.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&e.push(n.assignTexture(s,"thicknessMap",i.thicknessTexture)),s.attenuationDistance=i.attenuationDistance||1/0;const c=i.attenuationColor||[1,1,1];return s.attenuationColor=new Ao().setRGB(c[0],c[1],c[2],Zo),Promise.all(e)}}class Tl{constructor(o){this.parser=o,this.name=at.KHR_MATERIALS_IOR}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Ko}extendMaterialParams(o,s){const a=this.parser.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=a.extensions[this.name];return s.ior=e.ior!==void 0?e.ior:1.5,Promise.resolve()}}class Al{constructor(o){this.parser=o,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Ko}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];s.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&e.push(n.assignTexture(s,"specularIntensityMap",i.specularTexture));const c=i.specularColorFactor||[1,1,1];return s.specularColor=new Ao().setRGB(c[0],c[1],c[2],Zo),i.specularColorTexture!==void 0&&e.push(n.assignTexture(s,"specularColorMap",i.specularColorTexture,Fn)),Promise.all(e)}}class Sl{constructor(o){this.parser=o,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Ko}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return s.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&e.push(n.assignTexture(s,"bumpMap",i.bumpTexture)),Promise.all(e)}}class Rl{constructor(o){this.parser=o,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Ko}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return i.anisotropyStrength!==void 0&&(s.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(s.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&e.push(n.assignTexture(s,"anisotropyMap",i.anisotropyTexture)),Promise.all(e)}}class Ll{constructor(o){this.parser=o,this.name=at.KHR_TEXTURE_BASISU}loadTexture(o){const s=this.parser,n=s.json,a=n.textures[o];if(!a.extensions||!a.extensions[this.name])return null;const e=a.extensions[this.name],i=s.options.ktx2Loader;if(!i){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return s.loadTextureImage(o,e.source,i)}}class _l{constructor(o){this.parser=o,this.name=at.EXT_TEXTURE_WEBP}loadTexture(o){const s=this.name,n=this.parser,a=n.json,e=a.textures[o];if(!e.extensions||!e.extensions[s])return null;const i=e.extensions[s],c=a.images[i.source];let h=n.textureLoader;if(c.uri){const d=n.options.manager.getHandler(c.uri);d!==null&&(h=d)}return n.loadTextureImage(o,i.source,h)}}class El{constructor(o){this.parser=o,this.name=at.EXT_TEXTURE_AVIF}loadTexture(o){const s=this.name,n=this.parser,a=n.json,e=a.textures[o];if(!e.extensions||!e.extensions[s])return null;const i=e.extensions[s],c=a.images[i.source];let h=n.textureLoader;if(c.uri){const d=n.options.manager.getHandler(c.uri);d!==null&&(h=d)}return n.loadTextureImage(o,i.source,h)}}class Fl{constructor(o){this.name=at.EXT_MESHOPT_COMPRESSION,this.parser=o}loadBufferView(o){const s=this.parser.json,n=s.bufferViews[o];if(n.extensions&&n.extensions[this.name]){const a=n.extensions[this.name],e=this.parser.getDependency("buffer",a.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return e.then(function(c){const h=a.byteOffset||0,d=a.byteLength||0,l=a.count,r=a.byteStride,f=new Uint8Array(c,h,d);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(l,r,f,a.mode,a.filter).then(function(u){return u.buffer}):i.ready.then(function(){const u=new ArrayBuffer(l*r);return i.decodeGltfBuffer(new Uint8Array(u),l,r,f,a.mode,a.filter),u})})}else return null}}class Il{constructor(o){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=o}createNodeMesh(o){const s=this.parser.json,n=s.nodes[o];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const a=s.meshes[n.mesh];for(const d of a.primitives)if(d.mode!==Io.TRIANGLES&&d.mode!==Io.TRIANGLE_STRIP&&d.mode!==Io.TRIANGLE_FAN&&d.mode!==void 0)return null;const i=n.extensions[this.name].attributes,c=[],h={};for(const d in i)c.push(this.parser.getDependency("accessor",i[d]).then(l=>(h[d]=l,h[d])));return c.length<1?null:(c.push(this.parser.createNodeMesh(o)),Promise.all(c).then(d=>{const l=d.pop(),r=l.isGroup?l.children:[l],f=d[0].count,u=[];for(const w of r){const m=new Dt,g=new it,p=new cs,y=new it(1,1,1),x=new Pr(w.geometry,w.material,f);for(let M=0;M<f;M++)h.TRANSLATION&&g.fromBufferAttribute(h.TRANSLATION,M),h.ROTATION&&p.fromBufferAttribute(h.ROTATION,M),h.SCALE&&y.fromBufferAttribute(h.SCALE,M),x.setMatrixAt(M,m.compose(g,p,y));for(const M in h)if(M==="_COLOR_0"){const z=h[M];x.instanceColor=new Ro(z.array,z.itemSize,z.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&w.geometry.setAttribute(M,h[M]);zi.prototype.copy.call(x,w),this.parser.assignFinalMaterial(x),u.push(x)}return l.isGroup?(l.clear(),l.add(...u),l):u[0]}))}}const sr="glTF",Vn=12,di={JSON:1313821514,BIN:5130562};class Pl{constructor(o){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;const s=new DataView(o,0,Vn),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(o.slice(0,4))),version:s.getUint32(4,!0),length:s.getUint32(8,!0)},this.header.magic!==sr)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-Vn,e=new DataView(o,Vn);let i=0;for(;i<a;){const c=e.getUint32(i,!0);i+=4;const h=e.getUint32(i,!0);if(i+=4,h===di.JSON){const d=new Uint8Array(o,Vn+i,c);this.content=n.decode(d)}else if(h===di.BIN){const d=Vn+i;this.body=o.slice(d,d+c)}i+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Cl{constructor(o,s){if(!s)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=o,this.dracoLoader=s,this.dracoLoader.preload()}decodePrimitive(o,s){const n=this.json,a=this.dracoLoader,e=o.extensions[this.name].bufferView,i=o.extensions[this.name].attributes,c={},h={},d={};for(const l in i){const r=wa[l]||l.toLowerCase();c[r]=i[l]}for(const l in o.attributes){const r=wa[l]||l.toLowerCase();if(i[l]!==void 0){const f=n.accessors[o.attributes[l]],u=En[f.componentType];d[r]=u.name,h[r]=f.normalized===!0}}return s.getDependency("bufferView",e).then(function(l){return new Promise(function(r,f){a.decodeDracoFile(l,function(u){for(const w in u.attributes){const m=u.attributes[w],g=h[w];g!==void 0&&(m.normalized=g)}r(u)},c,d,Zo,f)})})}}class jl{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(o,s){return(s.texCoord===void 0||s.texCoord===o.channel)&&s.offset===void 0&&s.rotation===void 0&&s.scale===void 0||(o=o.clone(),s.texCoord!==void 0&&(o.channel=s.texCoord),s.offset!==void 0&&o.offset.fromArray(s.offset),s.rotation!==void 0&&(o.rotation=s.rotation),s.scale!==void 0&&o.repeat.fromArray(s.scale),o.needsUpdate=!0),o}}class Dl{constructor(){this.name=at.KHR_MESH_QUANTIZATION}}class ar extends oc{constructor(o,s,n,a){super(o,s,n,a)}copySampleValue_(o){const s=this.resultBuffer,n=this.sampleValues,a=this.valueSize,e=o*a*3+a;for(let i=0;i!==a;i++)s[i]=n[e+i];return s}interpolate_(o,s,n,a){const e=this.resultBuffer,i=this.sampleValues,c=this.valueSize,h=c*2,d=c*3,l=a-s,r=(n-s)/l,f=r*r,u=f*r,w=o*d,m=w-d,g=-2*u+3*f,p=u-f,y=1-g,x=p-f+r;for(let M=0;M!==c;M++){const z=i[m+M+c],T=i[m+M+h]*l,A=i[w+M+c],S=i[w+M]*l;e[M]=y*z+x*T+g*A+p*S}return e}}const Ol=new cs;class Nl extends ar{interpolate_(o,s,n,a){const e=super.interpolate_(o,s,n,a);return Ol.fromArray(e).normalize().toArray(e),e}}const Io={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},En={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ui={9728:ro,9729:Yt,9984:Br,9985:Nr,9986:Or,9987:dn},pi={33071:qr,33648:Ur,10497:ta},Ks={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wa={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},an={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Bl={CUBICSPLINE:void 0,LINEAR:Ai,STEP:ec},Qs={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ul(t){return t.DefaultMaterial===void 0&&(t.DefaultMaterial=new Ti({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:tc})),t.DefaultMaterial}function mn(t,o,s){for(const n in s.extensions)t[n]===void 0&&(o.userData.gltfExtensions=o.userData.gltfExtensions||{},o.userData.gltfExtensions[n]=s.extensions[n])}function Xo(t,o){o.extras!==void 0&&(typeof o.extras=="object"?Object.assign(t.userData,o.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+o.extras))}function ql(t,o,s){let n=!1,a=!1,e=!1;for(let d=0,l=o.length;d<l;d++){const r=o[d];if(r.POSITION!==void 0&&(n=!0),r.NORMAL!==void 0&&(a=!0),r.COLOR_0!==void 0&&(e=!0),n&&a&&e)break}if(!n&&!a&&!e)return Promise.resolve(t);const i=[],c=[],h=[];for(let d=0,l=o.length;d<l;d++){const r=o[d];if(n){const f=r.POSITION!==void 0?s.getDependency("accessor",r.POSITION):t.attributes.position;i.push(f)}if(a){const f=r.NORMAL!==void 0?s.getDependency("accessor",r.NORMAL):t.attributes.normal;c.push(f)}if(e){const f=r.COLOR_0!==void 0?s.getDependency("accessor",r.COLOR_0):t.attributes.color;h.push(f)}}return Promise.all([Promise.all(i),Promise.all(c),Promise.all(h)]).then(function(d){const l=d[0],r=d[1],f=d[2];return n&&(t.morphAttributes.position=l),a&&(t.morphAttributes.normal=r),e&&(t.morphAttributes.color=f),t.morphTargetsRelative=!0,t})}function Vl(t,o){if(t.updateMorphTargets(),o.weights!==void 0)for(let s=0,n=o.weights.length;s<n;s++)t.morphTargetInfluences[s]=o.weights[s];if(o.extras&&Array.isArray(o.extras.targetNames)){const s=o.extras.targetNames;if(t.morphTargetInfluences.length===s.length){t.morphTargetDictionary={};for(let n=0,a=s.length;n<a;n++)t.morphTargetDictionary[s[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Hl(t){let o;const s=t.extensions&&t.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(s?o="draco:"+s.bufferView+":"+s.indices+":"+Js(s.attributes):o=t.indices+":"+Js(t.attributes)+":"+t.mode,t.targets!==void 0)for(let n=0,a=t.targets.length;n<a;n++)o+=":"+Js(t.targets[n]);return o}function Js(t){let o="";const s=Object.keys(t).sort();for(let n=0,a=s.length;n<a;n++)o+=s[n]+":"+t[s[n]]+";";return o}function xa(t){switch(t){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Yl(t){return t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?"image/jpeg":t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?"image/webp":t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Gl=new Dt;class Xl{constructor(o={},s={}){this.json=o,this.extensions={},this.plugins={},this.options=s,this.cache=new ml,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,a=-1,e=!1,i=-1;if(typeof navigator<"u"){const c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;const h=c.match(/Version\/(\d+)/);a=n&&h?parseInt(h[1],10):-1,e=c.indexOf("Firefox")>-1,i=e?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&a<17||e&&i<98?this.textureLoader=new Cr(this.options.manager):this.textureLoader=new jr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new va(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(o){this.extensions=o}setPlugins(o){this.plugins=o}parse(o,s){const n=this,a=this.json,e=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(i){return i._markDefs&&i._markDefs()}),Promise.all(this._invokeAll(function(i){return i.beforeRoot&&i.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(i){const c={scene:i[0][a.scene||0],scenes:i[0],animations:i[1],cameras:i[2],asset:a.asset,parser:n,userData:{}};return mn(e,c,a),Xo(c,a),Promise.all(n._invokeAll(function(h){return h.afterRoot&&h.afterRoot(c)})).then(function(){for(const h of c.scenes)h.updateMatrixWorld();o(c)})}).catch(s)}_markDefs(){const o=this.json.nodes||[],s=this.json.skins||[],n=this.json.meshes||[];for(let a=0,e=s.length;a<e;a++){const i=s[a].joints;for(let c=0,h=i.length;c<h;c++)o[i[c]].isBone=!0}for(let a=0,e=o.length;a<e;a++){const i=o[a];i.mesh!==void 0&&(this._addNodeRef(this.meshCache,i.mesh),i.skin!==void 0&&(n[i.mesh].isSkinnedMesh=!0)),i.camera!==void 0&&this._addNodeRef(this.cameraCache,i.camera)}}_addNodeRef(o,s){s!==void 0&&(o.refs[s]===void 0&&(o.refs[s]=o.uses[s]=0),o.refs[s]++)}_getNodeRef(o,s,n){if(o.refs[s]<=1)return n;const a=n.clone(),e=(i,c)=>{const h=this.associations.get(i);h!=null&&this.associations.set(c,h);for(const[d,l]of i.children.entries())e(l,c.children[d])};return e(n,a),a.name+="_instance_"+o.uses[s]++,a}_invokeOne(o){const s=Object.values(this.plugins);s.push(this);for(let n=0;n<s.length;n++){const a=o(s[n]);if(a)return a}return null}_invokeAll(o){const s=Object.values(this.plugins);s.unshift(this);const n=[];for(let a=0;a<s.length;a++){const e=o(s[a]);e&&n.push(e)}return n}getDependency(o,s){const n=o+":"+s;let a=this.cache.get(n);if(!a){switch(o){case"scene":a=this.loadScene(s);break;case"node":a=this._invokeOne(function(e){return e.loadNode&&e.loadNode(s)});break;case"mesh":a=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(s)});break;case"accessor":a=this.loadAccessor(s);break;case"bufferView":a=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(s)});break;case"buffer":a=this.loadBuffer(s);break;case"material":a=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(s)});break;case"texture":a=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(s)});break;case"skin":a=this.loadSkin(s);break;case"animation":a=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(s)});break;case"camera":a=this.loadCamera(s);break;default:if(a=this._invokeOne(function(e){return e!=this&&e.getDependency&&e.getDependency(o,s)}),!a)throw new Error("Unknown type: "+o);break}this.cache.add(n,a)}return a}getDependencies(o){let s=this.cache.get(o);if(!s){const n=this,a=this.json[o+(o==="mesh"?"es":"s")]||[];s=Promise.all(a.map(function(e,i){return n.getDependency(o,i)})),this.cache.add(o,s)}return s}loadBuffer(o){const s=this.json.buffers[o],n=this.fileLoader;if(s.type&&s.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+s.type+" buffer type is not supported.");if(s.uri===void 0&&o===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(e,i){n.load($n.resolveURL(s.uri,a.path),e,void 0,function(){i(new Error('THREE.GLTFLoader: Failed to load buffer "'+s.uri+'".'))})})}loadBufferView(o){const s=this.json.bufferViews[o];return this.getDependency("buffer",s.buffer).then(function(n){const a=s.byteLength||0,e=s.byteOffset||0;return n.slice(e,e+a)})}loadAccessor(o){const s=this,n=this.json,a=this.json.accessors[o];if(a.bufferView===void 0&&a.sparse===void 0){const i=Ks[a.type],c=En[a.componentType],h=a.normalized===!0,d=new c(a.count*i);return Promise.resolve(new eo(d,i,h))}const e=[];return a.bufferView!==void 0?e.push(this.getDependency("bufferView",a.bufferView)):e.push(null),a.sparse!==void 0&&(e.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),e.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(e).then(function(i){const c=i[0],h=Ks[a.type],d=En[a.componentType],l=d.BYTES_PER_ELEMENT,r=l*h,f=a.byteOffset||0,u=a.bufferView!==void 0?n.bufferViews[a.bufferView].byteStride:void 0,w=a.normalized===!0;let m,g;if(u&&u!==r){const p=Math.floor(f/u),y="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+p+":"+a.count;let x=s.cache.get(y);x||(m=new d(c,p*u,a.count*u/l),x=new Dr(m,u/l),s.cache.add(y,x)),g=new Aa(x,h,f%u/l,w)}else c===null?m=new d(a.count*h):m=new d(c,f,a.count*h),g=new eo(m,h,w);if(a.sparse!==void 0){const p=Ks.SCALAR,y=En[a.sparse.indices.componentType],x=a.sparse.indices.byteOffset||0,M=a.sparse.values.byteOffset||0,z=new y(i[1],x,a.sparse.count*p),T=new d(i[2],M,a.sparse.count*h);c!==null&&(g=new eo(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,S=z.length;A<S;A++){const _=z[A];if(g.setX(_,T[A*h]),h>=2&&g.setY(_,T[A*h+1]),h>=3&&g.setZ(_,T[A*h+2]),h>=4&&g.setW(_,T[A*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=w}return g})}loadTexture(o){const s=this.json,n=this.options,e=s.textures[o].source,i=s.images[e];let c=this.textureLoader;if(i.uri){const h=n.manager.getHandler(i.uri);h!==null&&(c=h)}return this.loadTextureImage(o,e,c)}loadTextureImage(o,s,n){const a=this,e=this.json,i=e.textures[o],c=e.images[s],h=(c.uri||c.bufferView)+":"+i.sampler;if(this.textureCache[h])return this.textureCache[h];const d=this.loadImageSource(s,n).then(function(l){l.flipY=!1,l.name=i.name||c.name||"",l.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(l.name=c.uri);const f=(e.samplers||{})[i.sampler]||{};return l.magFilter=ui[f.magFilter]||Yt,l.minFilter=ui[f.minFilter]||dn,l.wrapS=pi[f.wrapS]||ta,l.wrapT=pi[f.wrapT]||ta,l.generateMipmaps=!l.isCompressedTexture&&l.minFilter!==ro&&l.minFilter!==Yt,a.associations.set(l,{textures:o}),l}).catch(function(){return null});return this.textureCache[h]=d,d}loadImageSource(o,s){const n=this,a=this.json,e=this.options;if(this.sourceCache[o]!==void 0)return this.sourceCache[o].then(r=>r.clone());const i=a.images[o],c=self.URL||self.webkitURL;let h=i.uri||"",d=!1;if(i.bufferView!==void 0)h=n.getDependency("bufferView",i.bufferView).then(function(r){d=!0;const f=new Blob([r],{type:i.mimeType});return h=c.createObjectURL(f),h});else if(i.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+o+" is missing URI and bufferView");const l=Promise.resolve(h).then(function(r){return new Promise(function(f,u){let w=f;s.isImageBitmapLoader===!0&&(w=function(m){const g=new ea(m);g.needsUpdate=!0,f(g)}),s.load($n.resolveURL(r,e.path),w,void 0,u)})}).then(function(r){return d===!0&&c.revokeObjectURL(h),Xo(r,i),r.userData.mimeType=i.mimeType||Yl(i.uri),r}).catch(function(r){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),r});return this.sourceCache[o]=l,l}assignTexture(o,s,n,a){const e=this;return this.getDependency("texture",n.index).then(function(i){if(!i)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(i=i.clone(),i.channel=n.texCoord),e.extensions[at.KHR_TEXTURE_TRANSFORM]){const c=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(c){const h=e.associations.get(i);i=e.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(i,c),e.associations.set(i,h)}}return a!==void 0&&(i.colorSpace=a),o[s]=i,i})}assignFinalMaterial(o){const s=o.geometry;let n=o.material;const a=s.attributes.tangent===void 0,e=s.attributes.color!==void 0,i=s.attributes.normal===void 0;if(o.isPoints){const c="PointsMaterial:"+n.uuid;let h=this.cache.get(c);h||(h=new Vr,qs.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,h.sizeAttenuation=!1,this.cache.add(c,h)),n=h}else if(o.isLine){const c="LineBasicMaterial:"+n.uuid;let h=this.cache.get(c);h||(h=new Hr,qs.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,this.cache.add(c,h)),n=h}if(a||e||i){let c="ClonedMaterial:"+n.uuid+":";a&&(c+="derivative-tangents:"),e&&(c+="vertex-colors:"),i&&(c+="flat-shading:");let h=this.cache.get(c);h||(h=n.clone(),e&&(h.vertexColors=!0),i&&(h.flatShading=!0),a&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(c,h),this.associations.set(h,this.associations.get(n))),n=h}o.material=n}getMaterialType(){return Ti}loadMaterial(o){const s=this,n=this.json,a=this.extensions,e=n.materials[o];let i;const c={},h=e.extensions||{},d=[];if(h[at.KHR_MATERIALS_UNLIT]){const r=a[at.KHR_MATERIALS_UNLIT];i=r.getMaterialType(),d.push(r.extendParams(c,e,s))}else{const r=e.pbrMetallicRoughness||{};if(c.color=new Ao(1,1,1),c.opacity=1,Array.isArray(r.baseColorFactor)){const f=r.baseColorFactor;c.color.setRGB(f[0],f[1],f[2],Zo),c.opacity=f[3]}r.baseColorTexture!==void 0&&d.push(s.assignTexture(c,"map",r.baseColorTexture,Fn)),c.metalness=r.metallicFactor!==void 0?r.metallicFactor:1,c.roughness=r.roughnessFactor!==void 0?r.roughnessFactor:1,r.metallicRoughnessTexture!==void 0&&(d.push(s.assignTexture(c,"metalnessMap",r.metallicRoughnessTexture)),d.push(s.assignTexture(c,"roughnessMap",r.metallicRoughnessTexture))),i=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(o)}),d.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(o,c)})))}e.doubleSided===!0&&(c.side=Po);const l=e.alphaMode||Qs.OPAQUE;if(l===Qs.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,l===Qs.MASK&&(c.alphaTest=e.alphaCutoff!==void 0?e.alphaCutoff:.5)),e.normalTexture!==void 0&&i!==Sn&&(d.push(s.assignTexture(c,"normalMap",e.normalTexture)),c.normalScale=new bn(1,1),e.normalTexture.scale!==void 0)){const r=e.normalTexture.scale;c.normalScale.set(r,r)}if(e.occlusionTexture!==void 0&&i!==Sn&&(d.push(s.assignTexture(c,"aoMap",e.occlusionTexture)),e.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=e.occlusionTexture.strength)),e.emissiveFactor!==void 0&&i!==Sn){const r=e.emissiveFactor;c.emissive=new Ao().setRGB(r[0],r[1],r[2],Zo)}return e.emissiveTexture!==void 0&&i!==Sn&&d.push(s.assignTexture(c,"emissiveMap",e.emissiveTexture,Fn)),Promise.all(d).then(function(){const r=new i(c);return e.name&&(r.name=e.name),Xo(r,e),s.associations.set(r,{materials:o}),e.extensions&&mn(a,r,e),r})}createUniqueName(o){const s=Yr.sanitizeNodeName(o||"");return s in this.nodeNamesUsed?s+"_"+ ++this.nodeNamesUsed[s]:(this.nodeNamesUsed[s]=0,s)}loadGeometries(o){const s=this,n=this.extensions,a=this.primitiveCache;function e(c){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,s).then(function(h){return mi(h,c,s)})}const i=[];for(let c=0,h=o.length;c<h;c++){const d=o[c],l=Hl(d),r=a[l];if(r)i.push(r.promise);else{let f;d.extensions&&d.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=e(d):f=mi(new Co,d,s),a[l]={primitive:d,promise:f},i.push(f)}}return Promise.all(i)}loadMesh(o){const s=this,n=this.json,a=this.extensions,e=n.meshes[o],i=e.primitives,c=[];for(let h=0,d=i.length;h<d;h++){const l=i[h].material===void 0?Ul(this.cache):this.getDependency("material",i[h].material);c.push(l)}return c.push(s.loadGeometries(i)),Promise.all(c).then(function(h){const d=h.slice(0,h.length-1),l=h[h.length-1],r=[];for(let u=0,w=l.length;u<w;u++){const m=l[u],g=i[u];let p;const y=d[u];if(g.mode===Io.TRIANGLES||g.mode===Io.TRIANGLE_STRIP||g.mode===Io.TRIANGLE_FAN||g.mode===void 0)p=e.isSkinnedMesh===!0?new Gr(m,y):new ho(m,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Io.TRIANGLE_STRIP?p.geometry=Ba(p.geometry,nc):g.mode===Io.TRIANGLE_FAN&&(p.geometry=Ba(p.geometry,sc));else if(g.mode===Io.LINES)p=new Xr(m,y);else if(g.mode===Io.LINE_STRIP)p=new $r(m,y);else if(g.mode===Io.LINE_LOOP)p=new Wr(m,y);else if(g.mode===Io.POINTS)p=new un(m,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Vl(p,e),p.name=s.createUniqueName(e.name||"mesh_"+o),Xo(p,e),g.extensions&&mn(a,p,g),s.assignFinalMaterial(p),r.push(p)}for(let u=0,w=r.length;u<w;u++)s.associations.set(r[u],{meshes:o,primitives:u});if(r.length===1)return e.extensions&&mn(a,r[0],e),r[0];const f=new Ms;e.extensions&&mn(a,f,e),s.associations.set(f,{meshes:o});for(let u=0,w=r.length;u<w;u++)f.add(r[u]);return f})}loadCamera(o){let s;const n=this.json.cameras[o],a=n[n.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?s=new Zr(Wo.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):n.type==="orthographic"&&(s=new sn(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),n.name&&(s.name=this.createUniqueName(n.name)),Xo(s,n),Promise.resolve(s)}loadSkin(o){const s=this.json.skins[o],n=[];for(let a=0,e=s.joints.length;a<e;a++)n.push(this._loadNodeShallow(s.joints[a]));return s.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",s.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(a){const e=a.pop(),i=a,c=[],h=[];for(let d=0,l=i.length;d<l;d++){const r=i[d];if(r){c.push(r);const f=new Dt;e!==null&&f.fromArray(e.array,d*16),h.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',s.joints[d])}return new Kr(c,h)})}loadAnimation(o){const s=this.json,n=this,a=s.animations[o],e=a.name?a.name:"animation_"+o,i=[],c=[],h=[],d=[],l=[];for(let r=0,f=a.channels.length;r<f;r++){const u=a.channels[r],w=a.samplers[u.sampler],m=u.target,g=m.node,p=a.parameters!==void 0?a.parameters[w.input]:w.input,y=a.parameters!==void 0?a.parameters[w.output]:w.output;m.node!==void 0&&(i.push(this.getDependency("node",g)),c.push(this.getDependency("accessor",p)),h.push(this.getDependency("accessor",y)),d.push(w),l.push(m))}return Promise.all([Promise.all(i),Promise.all(c),Promise.all(h),Promise.all(d),Promise.all(l)]).then(function(r){const f=r[0],u=r[1],w=r[2],m=r[3],g=r[4],p=[];for(let x=0,M=f.length;x<M;x++){const z=f[x],T=u[x],A=w[x],S=m[x],_=g[x];if(z===void 0)continue;z.updateMatrix&&z.updateMatrix();const v=n._createAnimationTracks(z,T,A,S,_);if(v)for(let k=0;k<v.length;k++)p.push(v[k])}const y=new Qr(e,void 0,p);return Xo(y,a),y})}createNodeMesh(o){const s=this.json,n=this,a=s.nodes[o];return a.mesh===void 0?null:n.getDependency("mesh",a.mesh).then(function(e){const i=n._getNodeRef(n.meshCache,a.mesh,e);return a.weights!==void 0&&i.traverse(function(c){if(c.isMesh)for(let h=0,d=a.weights.length;h<d;h++)c.morphTargetInfluences[h]=a.weights[h]}),i})}loadNode(o){const s=this.json,n=this,a=s.nodes[o],e=n._loadNodeShallow(o),i=[],c=a.children||[];for(let d=0,l=c.length;d<l;d++)i.push(n.getDependency("node",c[d]));const h=a.skin===void 0?Promise.resolve(null):n.getDependency("skin",a.skin);return Promise.all([e,Promise.all(i),h]).then(function(d){const l=d[0],r=d[1],f=d[2];f!==null&&l.traverse(function(u){u.isSkinnedMesh&&u.bind(f,Gl)});for(let u=0,w=r.length;u<w;u++)l.add(r[u]);return l})}_loadNodeShallow(o){const s=this.json,n=this.extensions,a=this;if(this.nodeCache[o]!==void 0)return this.nodeCache[o];const e=s.nodes[o],i=e.name?a.createUniqueName(e.name):"",c=[],h=a._invokeOne(function(d){return d.createNodeMesh&&d.createNodeMesh(o)});return h&&c.push(h),e.camera!==void 0&&c.push(a.getDependency("camera",e.camera).then(function(d){return a._getNodeRef(a.cameraCache,e.camera,d)})),a._invokeAll(function(d){return d.createNodeAttachment&&d.createNodeAttachment(o)}).forEach(function(d){c.push(d)}),this.nodeCache[o]=Promise.all(c).then(function(d){let l;if(e.isBone===!0?l=new Jr:d.length>1?l=new Ms:d.length===1?l=d[0]:l=new zi,l!==d[0])for(let r=0,f=d.length;r<f;r++)l.add(d[r]);if(e.name&&(l.userData.name=e.name,l.name=i),Xo(l,e),e.extensions&&mn(n,l,e),e.matrix!==void 0){const r=new Dt;r.fromArray(e.matrix),l.applyMatrix4(r)}else e.translation!==void 0&&l.position.fromArray(e.translation),e.rotation!==void 0&&l.quaternion.fromArray(e.rotation),e.scale!==void 0&&l.scale.fromArray(e.scale);if(!a.associations.has(l))a.associations.set(l,{});else if(e.mesh!==void 0&&a.meshCache.refs[e.mesh]>1){const r=a.associations.get(l);a.associations.set(l,{...r})}return a.associations.get(l).nodes=o,l}),this.nodeCache[o]}loadScene(o){const s=this.extensions,n=this.json.scenes[o],a=this,e=new Ms;n.name&&(e.name=a.createUniqueName(n.name)),Xo(e,n),n.extensions&&mn(s,e,n);const i=n.nodes||[],c=[];for(let h=0,d=i.length;h<d;h++)c.push(a.getDependency("node",i[h]));return Promise.all(c).then(function(h){for(let l=0,r=h.length;l<r;l++)e.add(h[l]);const d=l=>{const r=new Map;for(const[f,u]of a.associations)(f instanceof qs||f instanceof ea)&&r.set(f,u);return l.traverse(f=>{const u=a.associations.get(f);u!=null&&r.set(f,u)}),r};return a.associations=d(e),e})}_createAnimationTracks(o,s,n,a,e){const i=[],c=o.name?o.name:o.uuid,h=[];an[e.path]===an.weights?o.traverse(function(f){f.morphTargetInfluences&&h.push(f.name?f.name:f.uuid)}):h.push(c);let d;switch(an[e.path]){case an.weights:d=qa;break;case an.rotation:d=Va;break;case an.translation:case an.scale:d=Ua;break;default:switch(n.itemSize){case 1:d=qa;break;case 2:case 3:default:d=Ua;break}break}const l=a.interpolation!==void 0?Bl[a.interpolation]:Ai,r=this._getArrayFromAccessor(n);for(let f=0,u=h.length;f<u;f++){const w=new d(h[f]+"."+an[e.path],s.array,r,l);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(w),i.push(w)}return i}_getArrayFromAccessor(o){let s=o.array;if(o.normalized){const n=xa(s.constructor),a=new Float32Array(s.length);for(let e=0,i=s.length;e<i;e++)a[e]=s[e]*n;s=a}return s}_createCubicSplineTrackInterpolant(o){o.createInterpolant=function(n){const a=this instanceof Va?Nl:ar;return new a(this.times,this.values,this.getValueSize()/3,n)},o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function $l(t,o,s){const n=o.attributes,a=new Ma;if(n.POSITION!==void 0){const c=s.json.accessors[n.POSITION],h=c.min,d=c.max;if(h!==void 0&&d!==void 0){if(a.set(new it(h[0],h[1],h[2]),new it(d[0],d[1],d[2])),c.normalized){const l=xa(En[c.componentType]);a.min.multiplyScalar(l),a.max.multiplyScalar(l)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const e=o.targets;if(e!==void 0){const c=new it,h=new it;for(let d=0,l=e.length;d<l;d++){const r=e[d];if(r.POSITION!==void 0){const f=s.json.accessors[r.POSITION],u=f.min,w=f.max;if(u!==void 0&&w!==void 0){if(h.setX(Math.max(Math.abs(u[0]),Math.abs(w[0]))),h.setY(Math.max(Math.abs(u[1]),Math.abs(w[1]))),h.setZ(Math.max(Math.abs(u[2]),Math.abs(w[2]))),f.normalized){const m=xa(En[f.componentType]);h.multiplyScalar(m)}c.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(c)}t.boundingBox=a;const i=new vi;a.getCenter(i.center),i.radius=a.min.distanceTo(a.max)/2,t.boundingSphere=i}function mi(t,o,s){const n=o.attributes,a=[];function e(i,c){return s.getDependency("accessor",i).then(function(h){t.setAttribute(c,h)})}for(const i in n){const c=wa[i]||i.toLowerCase();c in t.attributes||a.push(e(n[i],c))}if(o.indices!==void 0&&!t.index){const i=s.getDependency("accessor",o.indices).then(function(c){t.setIndex(c)});a.push(i)}return Ha.workingColorSpace!==Zo&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ha.workingColorSpace}" not supported.`),Xo(t,o),$l(t,o,s),Promise.all(a).then(function(){return o.targets!==void 0?ql(t,o.targets,s):t})}const Be=(t,o,s)=>{const n=Math.min(1,Math.max(0,(s-t)/(o-t)));return n*n*(3-2*n)},bs=()=>Math.random()<.5?-1:1;function Wl(t,o){const s=o.paws[0].knead={},n=o.paws[2].knead={};let a=[],e=-1,i=-1,c=0,h=0;function d(l,r,f,u){const w=r===0?.89:r===e?.85:r%2?.967:1,m=u*w,g=(z,T,A,S)=>Be(z,T,f)*Be(S,A,f);l.reach=m*g(.052,.268,.389,.584),l.press=m*g(.354,.768,1.065,1.53);const p=r>1?1:0,y=r+2<=e?1:0,x=(z,T,A,S,_,v,k)=>u*(z+(T-z)*Be(S,_,f)-(T-A)*Be(v,k,f));l.curl=u*.71*p*Be(.285,0,f)+x(0,w,.71*y,1.039,1.59,1.805,2),l.release=m*g(1.415,1.658,1.729,1.997),l.lift=x(.745*p,w,0,.015,.166,.229,.443)+u*y*.745*Be(1.421,1.978,f)+.58*l.release*(1-y);const M=!r&&t.maddie&&!t.deckTuck&&u>0&&f<.91;l.unfold=M?Be(.01,.545,f)*Be(0,.81,m):void 0,l.ahead=x(.51*p,w,.51*y,M?.093:.057,M?.723:.368,1.521,1.924),M&&(l.lift=m*g(.008,.212,.481,.756),l.reach=m*g(.084,.367,.492,.718),l.press=m*g(.646,.895,1.065,1.53))}return d(s,0,0,0),d(n,0,0,0),(l,r,f)=>{const u=t.time;r&&(h=u+.39);const w=t.mode==="lie"&&t.lie>.94&&t.sleep<.18&&!t.toy&&t.annoy<.24;if(!a.length&&w&&r&&f&&u>c&&t.pleasure>.394){i=o.restSide,e=3+Math.floor(4*Math.random());const y=.438+.113*Math.random();a.push(u);for(let x=0;x<=e+1;x++)a.push(a[x]+y*(.96+.165*Math.random()+(x===e?.156:0)))}let m=0,g=0;if(a.length){let y=0;for(;y<a.length-2&&u>a[y+1];)y++;const x=Math.min(1,(u-a[y])/(a[y+1]-a[y]));!y&&t.maddie&&!t.deckTuck&&t.mode==="stand"?e=0:(!w||u>h)&&(e=Math.min(e,y+1));const M=Be(.72,.952,t.lie)*Be(.47,.188,t.sleep)*Be(.44,.236,t.annoy),z=y%2?-i:i;for(let T=0;T<2;T++){const A=y-T,S=(T?-z:z)>0?n:s;A<0||A>e||(d(S,A,x+T,M),S===s?m=M:g=M)}(u>=a[e+2]||!M)&&(a=[],c=u+.727+Math.random()*1.452)}m||d(s,0,0,0),g||d(n,0,0,0);const p=(y,x,M)=>o[y]+=(x-o[y])*(1-Math.exp(-l*M));p("leanOn",n.press-s.press+.31*(s.lift-n.lift),11.8),p("advance",n.ahead+s.ahead,7.48),t.knead+=(Math.max(m,g)-t.knead)*(1-Math.exp(-l*9))}}function Zl(t){const o=t.padLimit??A0,s=t.padLimit?o-.548:3.46,n=t.motion={bearing:0,turnOut:0,cycle:0,backStep:0,bowTurn:0,gatherPads:!1,lineUp:0,leadYaw:0,cadence:1,gait:0,pivot:0,brace:0,lead:1,waking:0,shift:0,arch:0,reach:0,raise:0,bow:0,squint:0,forward:0,tilt:0,trail:0,listen:0,inspect:0,settle:0,pressSide:0,offerChin:0,seatLoad:0,tuckIn:0,lounge:0,unweight:0,leanOn:0,advance:0,tip:0,interest:0,weight:0,carry:0,restSide:1,offset:0,shimmy:0,runOut:0,gallop:0,coil:0,burst:0,brake:0,draw:0,drive:0,follow:0,rollIn:0},a=n.paws=Array.from({length:4},()=>({z:0,lift:0,flex:0,extend:0,fromRest:0,remaining:0}));let e=null,i=1,c=0,h=.49,d=.04,l=.49,r=0,f=0,u=0,w=0,m=0,g=0,p=0,y=.446,x=null;function M(se){r=t.lie,f=t.time,e=t.time+Math.max(n.gait?1.3:0,.47*Math.max(t.sit,t.walk,.8*t.lie)+.32*t.sleep),i=.895+.112*Math.random(),p=.493+.19*r+.21*t.sleep+.28*(Math.random()-.5),y=.555+.046*Math.random()+.079*r,h=.485+.026*Math.random(),d=.031+.026*Math.random();const Q=t.heading+t.yawRate/12,F=Math.sin(Q),U=Math.cos(Q),O=(ae,fe,ue)=>Math.abs(fe)<.001?10:(o-.175*Math.abs(ue)-Math.sign(fe)*ae)/Math.abs(fe),$=Math.min(O(t.pos.x,F,U),O(t.pos.z,U,F))-t.step/14,Z=S0+h+.195+d-$;if(u=Z>.015?Math.min(1.13,Z+.043):0,w=0,!u&&se&&Math.max(Math.abs(t.pos.x),Math.abs(t.pos.z))<2.03&&n.reach<.04){const ae=Math.atan2(se.x-t.pos.x,se.z-t.pos.z)-Q,fe=Math.atan2(Math.sin(ae),Math.cos(ae)),ue=Math.abs(fe)<.055?n.restSide:Math.sign(fe),pe=.854-Math.abs(fe)+.054*(Math.random()-.5);pe>.203&&(w=-ue*pe,g=t.time+Math.max(n.gait?1.493:.155,.606*t.sit+.984*t.lie+.23*t.sleep),m=.396+.437*pe,e=g+m+.538)}return u&&(g=Math.max(e,t.time+.77*t.sit+1.16*t.lie+.24*t.sleep),m=.39+.86*u,e=g+m+.655),l=h,c=0,x=null,t.stretch<.1&&(n.lead=w?-Math.sign(w):r>.65?n.restSide:bs()),e+(3.94+p)/i}function z(se){if(!x){const ae=Math.max(n.bow,n.reach,n.trail,n.waking),fe=a[0].lift>a[2].lift?-1:a[2].lift>0?1:n.lead,ue=n.waking>0&&n.waking<=.497?-n.restSide:fe;x={progress:0,load:.49*ae,duration:.176+.392*ae,first:ue,from:{...n},stretch:t.stretch,pads:a.map(pe=>({...pe}))}}const Q=x;Q.progress=Math.min(1,Q.progress+se/Q.duration);const F=Q.progress,U=1-Be(.08,.965,F);for(const ae of["bow","arch","brace","raise","reach","tilt","shift","squint","waking","forward","trail"])n[ae]=Q.from[ae]*U;t.stretch=Q.stretch*U;const O=.107*Q.stretch,$=.085*Q.stretch,Z=Q.from.waking;if(Z>0&&Q.from.reach>0){const ae=Z>.497?.497:0;n.wristFold=(Z-ae)*Be(.441+O,0,F)+ae*Be(.939,.492+$,F)}for(let ae=0;ae<4;ae++){const fe=Q.pads[ae],ue=a[ae],pe=(ae<2?-1:1)===Q.first,de=ae%2===0?pe:!pe,ie=ae%2===0,C=de?F:F-(ie?.492+$:.43),te=de?O:-$,G=1-Be(.037,ie?.407+te:.519,C),J=ie?.449+te:.556,K=Math.abs(fe.z)+.241*fe.remaining,me=ie?Be(0,.29,K):Be(.025,.58,K),ge=C>=J?0:Math.sin(Math.PI*Be(0,J,C))*me;ue.z=fe.z*G,ue.extend=fe.extend*G,ue.fromRest=fe.fromRest*G,ue.remaining=fe.remaining*G,ue.flex=fe.flex*G+.24*ge;const re=ie?Math.max(.72*Be(.05,.68,Z),.55*fe.fromRest):0;ue.lift=fe.lift*G+.111*ge*(1-re)}F===1&&(e=null,x=null)}function T(se){if(n.backStep=n.bowTurn=n.lineUp=n.leadYaw=0,n.gatherPads=!1,n.wristFold=null,t.mode!=="stretch"){e!==null&&z(se);return}if(w&&t.time<e+.881){const C=te=>Be(g,g+m,te);n.bowTurn=w*(C(t.time)-C(t.time-se))/se,n.leadYaw=.736*w*(1-C(t.time)),n.lineUp=Be(g-.31,g+.059,t.time)*(1-Be(e+.473,e+.881,t.time))}if(u&&t.time>=g&&t.time<e){const C=te=>Be(g,g+m,te);n.backStep=-u*(C(t.time)-C(t.time-se))/se}const Q=(t.time-e)*i,F=Q-p*Be(1.22,2.156+p,Q),U=(C,te)=>Be(C,te,F),O=(C,te,G,J)=>U(C,te)*(1-U(G,J)),$=Be(0,.21,t.time-f),Z=(C,te,G)=>{const J=C[te]+(G-C[te])*$;C[te]=Math.abs(J)<1e-5?0:J},ae=(C,te)=>Z(n,C,te);if(F<2.06){const C=(te,G)=>Math.abs(G)<.001?h:(s-Math.sign(G)*te)/Math.abs(G);l=Math.max(0,Math.min(h,C(t.pos.x,Math.sin(t.heading)),C(t.pos.z,Math.cos(t.heading))))}const fe=l*U(2.06,3.12),pe=Math.max(Math.abs(t.pos.x+Math.sin(t.heading)*(fe-c)),Math.abs(t.pos.z+Math.cos(t.heading)*(fe-c)))<s+.01?fe-c:0;t.pos.x+=Math.sin(t.heading)*pe,t.pos.z+=Math.cos(t.heading)*pe,c=fe;const de=O(0,.21,.42,.67),ie=O(.4,.65,.89,1.16);ae("shift",n.lead*(-de+ie+.52*O(1,1.38,1.55,1.9)-.46*O(1.56,1.9,1.99,2.23)-.72*O(2.25,2.65,3.28,3.75))),ae("brace",O(.25,.7,.89,1.295)*.47+O(1.28,1.61,1.79,2.19)+.19*O(2.29,2.61,2.73,3.01)),ae("arch",O(.04,.32,.41,.86)*.34+O(2.39,3.16,3.2,3.86)),ae("reach",O(.08,.86,2.63,3.3)),ae("raise",O(.136,1.462,1.964,3.457)),ae("bow",O(.18,1.38,2.014,3.12)-.051*O(1.415,1.685,1.727,1.963)),ae("waking",u||w?0:r*(1-t.lie)*(1-U(.23,1.175))),ae("squint",O(.66,1.18,2.2,2.72)),ae("forward",.311*O(1.326,1.733,1.845,2.184)+O(1.73,2.47,2.72,3.42)+.22*r*O(1.29,1.49,1.54,1.8)),ae("tilt",n.lead*O(.57,1.39,2.19,2.81)),ae("trail",O(2.39,2.99,3.2,3.81)),Z(t,"stretch",O(.158,1.23,2.066,3.007));for(let C=0;C<4;C++){const te=a[C],G=C%2===0,J=(C<2?-1:1)===n.lead;if(G){const K=J?0:y,me=U(.157+K,.589+K),ge=O(.089+K,.301+K,.339+K,.64+K),re=h+.195+(J?d:-d),ce=J?2.228:2.761,xe=U(ce+.051,ce+.428),Se=O(ce,ce+.195,ce+.239,ce+.496);Z(te,"z",me*re-fe-(re-l)*xe);const Pe=1-r*(.42-.149*Be(.13,.53,me));Z(te,"lift",ge*(J?.107:.088)*Pe+(.035+.101*(re-l))*Se),Z(te,"flex",ge*.29-O(.33+K,.47+K,.529+K,.65+K)*.157+Se*.178),Z(te,"extend",me*(1-xe)),te.fromRest=w||u?0:Be(.55,.9,r)*Be(.268,.457,n.reach)*(1-U(1.29,1.58)),te.remaining=te.fromRest*(1-te.extend)}else{const K=J?.68:0,me=O(2.43+K,2.66+K,2.74+K,2.998+K),ge=J?O(2.974,3.11,3.17,3.36):0;Z(te,"z",l*U(2.504+K,2.936+K)-fe),Z(te,"lift",.112*me+.057*ge),Z(te,"flex",me*.4+.64*ge),Z(te,"extend",J?n.trail:0)}}}let A=-1/0,S=1,_=1/0,v="stand",k=0,b=0,L=0,E=0,P=0,I=0,D=1.1,B=2.1,H=.7,q=.5,j=2.84,N=0,X=0,oe=.64;const ee=()=>t.lie+t.sit+Math.max(t.stretch,n.reach,n.waking,n.trail,x?.load||0);function ne(se){const Q=Math.abs(t.step),F=Math.abs(t.yawRate);n.pivot+=(Be(.35,1.62,F)-n.pivot)*(1-Math.exp(-se*8));const U=(Q>.038||F>.017||Math.abs(t.targetStep)>.065)&&ee()<.37;if(U&&!n.gait){const ue=n.turnOut?n.bearing:t.yawRate;n.cycle=(ue>0?.5:0)+(F>.046?.198:0)*(1-n.turnOut)+.18*n.turnOut,t.hunt&&n.coil>.52&&F<.35&&(n.cycle=t.strikeSide>0?.284:.784)}const O=(t.hunt?.chase||0)*Be(.12,1.67,Math.max(Q,.74*t.targetStep));n.runOut=t.hunt?O*Be(1.23,2.88,Q):Math.max(0,n.runOut-3.73*se),t.pace+=t.hunt?O*(.48+.656*Be(.29,2.82,Q)):n.runOut*1.06;const $=t.hunt?.speed>3.5||t.meet?.speed>3.5?Math.max(Q,.87*Math.abs(t.targetStep))/(t.scale||1):0,Z=Be(3.1,4.67,$);n.gallop+=Math.max(-se*3.1,Math.min(se*6,Z-n.gallop)),Z&&(t.pace=Math.max(t.pace,Math.min(5.75,$*.714)));const ae=F*1.315,fe=1.65*Be(.39,.082,Q+.53*F);if(n.cadence=Math.max(t.pace,Math.min(2.46,ae),fe),n.gait=U?1.52:Math.max(0,n.gait-se*n.cadence),t.mode==="stretch"&&w&&t.time>g+m){n.gatherPads=t.time<e+.57;const ue=Math.max(0,e-t.time);n.gait=Math.min(n.gait,ue*1.49)}n.gait&&(n.cycle=(n.cycle+se*n.cadence)%1)}function le(se,Q,F,U){const O=t.time,$=t.mode==="lie"||t.mode==="nap",Z=$||t.mode==="sit";if(v!==t.mode){if(t.maddie&&v==="lie"&&t.lie>.96&&t.sleep<.05&&(t.mode==="stand"||t.mode==="walk")){A=O,_=1/0;const Ce=t.yaw+.32*t.gazeX;S=Math.abs(Ce)>.031?Math.sign(Ce):n.restSide}v=t.mode;const Me=Z&&n.gait?.57:0,Le=Z&&$?0:.19*t.sleep+.087*t.lie;k=t.mode==="stand"&&t.defense?.contact==="dash"&&t.sit+t.lie>.02?t.defense.strength:0,E=k?O-se:O+Me+Le,!t.maddie&&t.lie>.94&&t.mode==="stand"&&(k||t.defense?.contact==="nudge")&&(n.hindTurn=n.lounge,n.hindBrace=n.restSide),L=t.lie,b=t.sit+L,Z&&b<.12&&n.waking<.025&&(n.restSide=bs(),oe=.65+.34*Math.random())}const ae=O-E,fe=k?Be(0,.48-.13*k,ae):Be(.04+($?.36*(1-b):0),$?1.29:.729,ae),ue=k?Be(.054+.064*L,.58-.18*k+.14*L,ae):Be(Z?.042:.26*L,Z?.978:.726+.229*L,ae),pe=b+((Z?1:0)-b)*ue;t.lie=Math.min(pe,L+(($?1:0)-L)*fe),t.sit=pe-t.lie;const de=(Me,Le,Ce)=>n[Me]+=(Le-n[Me])*(1-Math.exp(-se*Ce)),ie=t.toy?Be(.6,.049,t.lie+t.sit+t.stretch):0,C=t.meet?.crouch??ie*(t.crouch+.45*t.walk+.18);if(P+=(C-P)*(1-Math.exp(-se*(C>P?15:8))),t.crouch=P,k&&ae<.17&&(t.crouch+=.113*k*(1-L)*Be(0,.056,ae)*Be(.17,.065,ae)),t.hunt?.wind)I=Math.max(-11,Math.min(11,(t.wiggle-n.shimmy)/se)),n.shimmy=t.wiggle;else if(n.shimmy||I){const Le=Math.exp(-21*se),Ce=I+21*n.shimmy;n.shimmy=(n.shimmy+Ce*se)*Le,I=(I-21*Ce*se)*Le,Math.abs(n.shimmy)+Math.abs(I)<1e-4&&(n.shimmy=I=0)}const te=t.hunt,G=te?.launch||0,J=(te?.chase||0)*Be(.035,.63,t.step-t.targetStep)*Be(.44,1.26,t.step);de("coil",te?.coil||0,26),de("burst",G,G>n.burst?25:11),de("brake",J,J>n.brake?25:9);const K=ie*(te?.kind==="pat"?.46:te?.kind==="hook"?.84:1),me=K*(.29*t.swat+.71*(te?.stroke||0)),ge=K*(.49*(te?.wind||0)+.74*(te?.load||0)*(1-t.swat));de("draw",ge,16),de("drive",me,me>n.drive?25:10.8),de("follow",n.drive-.52*n.draw,9.4),de("rollIn",(t.strikeSide||0)*me,21);const re=(1-t.walk)*(1-n.reach)*(1-t.sleep)*Math.max(0,1-P);O>j&&(j=O+2.05+Math.random()*4.7,N=bs()*(.3+.7*Math.random())),O>D&&(D=O+2.18+Math.random()*4.6,X=Math.random()*1.12-.54),O>B+H&&(B=O+.72+Math.random()*4.91,H=.42+Math.random()*.58,q=bs()*(.42+Math.random()*.69));const ce=Be(0,1,(O-B)/H);n.tip=q*Math.sin(ce*Math.PI*2.7)*Math.sin(ce*Math.PI),de("carry",X*(1-ie)+.36*t.yawRate*ie,1.61),de("settle",n.restSide*oe*t.lie,3.8);const xe=t.maddie?.49*Be(.68,.99,t.lie):0;if(t.maddie&&(n.hindBrace=n.restSide,n.hipLoad??=0,de("hipLoad",Be(.83,.997,t.lie),$?7.8:21),n.hipLoad=Math.min(n.hipLoad,Be(.71,.89,t.lie)),A!==-1/0)){(t.elevation>.001||t.meet||t.deckTuck>.005||t.leap||t.stationLook||t.litter||t.defense||t.hunt||t.toy||t.contact||t.stretch>.005||t.swat>.005||Z)&&_===1/0&&(_=O);const Le=Math.min(O,_)-A,Ce=Be(.135,0,O-_);n.leadEar=S*Ce*Be(0,.102,Le)*Be(.344,.14,Le),n.leadPitch=.086*Ce*Be(.039,.185,Le)*Be(.565,.211,Le),n.leadReach=Ce*Be(.046,.234,Le)*Be(.721,.328,Le),(!Ce||Le>.721)&&(A=-1/0)}de("tuckIn",xe+(1-xe)*Be(.018,.93,t.sleep),4.82),n.lounge=t.lie*Be(.089,.36,t.lie)*(.755+.307*n.tuckIn+.082*(oe-.64)),n.hindTurn&&(!n.lounge||$&&n.lounge>=n.hindTurn)&&(n.hindBrace=n.hindTurn=0),n.unweight=t.maddie?0:.031*Math.sin(Math.PI*t.lie)+.014*t.lie*Math.sin(Math.PI*n.tuckIn);const Se=-(t.strikeSide||0)*ie*Math.min(1,t.swat+t.pawLift*5+(t.hunt?.load||0)*.64);de("weight",N*re*(1-t.lie)+Se,Se?14:3.5);const Pe=Be(.76,.99,t.sit)*re,Ie=Pe*(1-t.annoy),Fe=Ie*t.lean,He=Ie*(.68*t.chin+.32*t.nudge);de("pressSide",Fe,Math.abs(Fe)>Math.abs(n.pressSide)?9:4.6),de("offerChin",He,He>n.offerChin?7.1:4.4);const be=Pe*(.61*n.pressSide+.24*n.listen+.385*n.restSide*oe+.254*n.weight);de("seatLoad",be,5.4),de("interest",Q*re,7.5);const ye=(.27*t.walk+.59*U)*(1-ie)*(1-t.sleep)*(1-t.lie);de("inspect",Math.min(1,F*re+ie*(.51+.28*P+.17*(t.hunt?.stroke||0))+ye),ie?11:6.9),de("listen",t.yaw*(1-t.sleep),4.11);const he=(Me,Le)=>Math.sin(Math.PI*Be(Le,Le+.48,Me));n.offset=n.restSide*(he(pe,0)-he(pe,.49)+he(t.lie,0)-he(t.lie,.49))}return{begin:M,bow:T,body:le,folded:ee,stepCycle:ne,knead:Wl(t,n)}}const Xn=(t,o,s,n)=>ze(t,o,1-Jt(-s*n)),cn=t=>Math.atan2(ve(t),Ye(t)),yt=(t,o)=>ze(t,o,Math.random()),Kl="juniper-v3-bond";function Ql(t){const{x:o,y:s,z:n}=t.rest;return t.tail?"tail":s<-.3?"paws":s>.54?ke(o)>.075&&n>.6&&n<.79?"ears":"cheek":n>.82&&s<.395||ke(o)<.08&&n>.75&&s>.18&&s<.3?"chin":n>.59?s>.2?"cheek":"chest":n<-.22&&s>.07?"rump":n>.375+.19*ke(o)&&s<.14+.35*(n-.62)?"chest":s<-.122&&n<.293&&n>-.238?"belly":"back"}const Rs=.057,Jl=.147,e1=.075,ks=t=>Math.atan2(-t.y,lo(t.x,t.z))+Math.asin(De(.2,Rs/t.range));function t1(t){const o=Te(),s=Te(),n=Te(),a=Te(),e=[Te(-7.8,2.7,3.2),Te(-6.5,1.8,-2.91),Te(-4.8,1,-5.7),Te(.8,1.7,-6),Te(5.5,1.25,2.7),Te(-4,.42,6.6),Te(6.61,.57,-3.86),Te(.6,2.16,6.7),Te(3.46,.06,3.6),Te(-1.8,.06,2.65)],i={yaw:0,pitch:0,roll:0};let c=!0,h=yt(3.9,6.1),d=-10,l=-10,r=0,f=!1,u=0,w=yt(1.2,2.13),m=-10,g=0,p=0,y=0,x=-10;function M(S,_){const v=t.traits.scale||1,k=(S.x-t.pos.x)/v,b=(S.z-t.pos.z)/v,L=Ye(t.heading),E=ve(t.heading),P=k*L-b*E-(_?.x??0),I=k*E+b*L-(_?.z??.805),D=(S.y-(t.elevation||0))/v-.727-(_?.y??.505),B=lo(P,I),H=Math.atan2(P,ze(we(.27,I),I,R(.28,.68,B)));return{x:P,y:D,z:I,yaw:H,pitch:Math.atan2(Rs-D,we(.12,B)),range:lo(D,B)}}function z(S,_,v,k,b){const L=t.time;L<=b||k?o.copy(S):o.lerp(S,1-Jt(-12*b)),(!v||k)&&(l=-1,h=we(h,L+2.34));const E=M(o,_);let P=!1;if(L>h){const X=e.filter(oe=>{const ee=M(oe,_),ne=lo(ee.yaw-t.yaw,ee.pitch-t.pitch);return ke(ee.yaw)<1.24&&ne>.36&&ne<1.51});if(f=X.length===0||Math.random()<.26,f){const oe=yt(-.51,.51)+t.yaw*.39,ee=yt(1.52,2.24),ne=Ye(t.heading),le=ve(t.heading);s.set(t.pos.x+oe*ne+ee*le,.035,t.pos.z+ee*ne-oe*le)}else s.copy(X[Math.floor(Math.random()*X.length)]);n.copy(s),f?(n.x+=.19*Ye(t.heading),n.z-=.19*ve(t.heading)):(n.y+=yt(.27,.84),n.z+=yt(-.43,.54)),P=!0,d=L,r=yt(.061,.144),l=L+yt(1.22,2.95),h=l+yt(2.8,6.4),u=yt(.31,.94)*-Math.sign(M(s,_).yaw)}const I=L<l,D=L-d,B=l-L,H=R(.65,.98,t.sit)*(1-R(.11,.52,E.pitch));c=ke(E.yaw)<(c?1.68+.82*H:1.42+.85*H)||k;const q=c;if(!v||!q||I||k)m=-1,w=we(w,L+.59);else if(L>w&&t.blink<.49){const X=ke(E.yaw)>.58?-Math.sign(E.yaw):Math.random()<.5?-1:1;g=X*yt(.046,.174),p=yt(-.029,.214),y=X*yt(.17,.54),x=L,m=L+yt(.51,1.39),w=m+yt(1.37,3.04)}const j=L<m;if(j){const X=R(.253,.331,L-x)*R(.05,.294,m-L),oe=R(4.4,1.1,E.range);E.yaw+=g*(.76+.42*oe-.36*X),E.pitch+=p*(.77+.43*oe-.24*X)}return I&&a.lerpVectors(s,n,R(.61,f?1.39:.77,D)),{aim:I?M(a,_):q?E:{yaw:0,pitch:.13},cue:P,active:I,person:q,hold:I&&D<r||j&&L-x<.079,interest:I?u*R(.13,.53,D)*R(0,.41,B):L<m?y:0,inspect:I&&f?R(.15,.72,D)*R(0,.46,B):0}}function T(S,_,v,k){const b=t[S]-_,L=(S==="yaw"?6.4:5.5)*(t.toy||t.walk>.05?1:.58+.42*t.alert),E=we(-L*2.18/v,De(L*2.18/v,b)),P=i[S]+v*E,I=Jt(-v*k);i[S]=(i[S]-v*P*k)*I,t[S]+=(E+P*k)*I-E}function A(S,_,v,k,b,L,E){const P=t.motion,I=t.sleep,D=R(.52,1.16,v),B=R(.68,.986,t.sit)*(1-R(.09,.54,v)),H=1.117-.39*D+.971*B,q=L||E||t.walk>.03?0:P.interest*(1-I),j=we(-H,De(H,_*.94-.044*q)),N=E&&L?R(.38,.88,v)*(1-R(.08,.67,t.lie+t.sit)):0;t.track=Xn(t.track??0,N,15,S),t.drawBack=Xn(t.drawBack??0,N*R(.7,1.27,v),8.6,S);const X=t.track*(.12+.044*(t.hunt?.wind||0)),oe=we(-.485,De(E?1.202-.108*t.track:L?.829:.721,v*.94-.039*ke(q)-X)),ee=t.toy?22:13+6*t.alert-2.3*t.nudge,ne=t.walk*.039*ve(vn*t.phase*2-.48);k||(T("yaw",ze(j,.29*P.settle,I),ee,S),T("pitch",ze(oe-.6*ne+.009*t.breath,.042,I),ee*.87,S));const le=B*R(.81,1.91,ke(t.yaw))*Math.sign(t.yaw),se=.155*P.interest-.144*P.settle*I+.054*P.weight+.03*P.listen-.182*le;T("roll",se-.035*t.yawRate+.026*t.alert,10.3,S);const Q=(1-I)*(1-R(.75,1,t.blink)),F=(ie,C,te)=>t[ie]=Xn(t[ie],Q*we(-1,De(1,C/te)),39,S);let U=_-t.yaw,O=v-t.pitch-ne+(P.leadPitch||0);if(!L&&b>0&&!E){const ie=b*Ye(v);L={x:ie*ve(_),y:Rs-b*ve(v),z:ie*Ye(_)}}let Z=0;if(L){const{x:ie,y:C,z:te}=L,G=t.pitch+ne-(P.leadPitch||0)-t.chin*.19+.24*t.sleep+.027*t.stretch,J=t.roll-.24*t.lean-.136*P.tilt,K=ie*Ye(t.yaw)-te*ve(t.yaw),me=ie*ve(t.yaw)+te*Ye(t.yaw),ge=C*Ye(G)+me*ve(G),re=K*Ye(J)+ge*ve(J),ce=ge*Ye(J)-K*ve(J)-Rs,xe=me*Ye(G)-C*ve(G)-Jl,Se=R(.018,.127,xe);Z=Se,U=ze(U,Math.atan2(re,we(.096,xe)),Se),O=ze(O,Math.atan2(-ce,we(.096,lo(re,xe))),Se),b=lo(re,ce,xe)}F("gazeX",U,Oi);const ae=we(t.track,Z);F("gazeY",O+Ni*ae,Ui(t.track));const fe=Math.atan2(e1,we(.05,b)),ue=Bi*ae,pe=b>0?De(.093+.03*t.track,fe):0,de=ue+pe*(1-.65*R(.47,.985,ke(t.gazeX)));t.vergence=Xn(t.vergence,de*(1-I),18,S)}return{notice:z,locate:M,turn:A}}function o1(t){const o=[-1,1].map(i=>({side:i,pose:{swivel:0,fold:.06,bend:0},speed:{swivel:0,fold:0,bend:0},at:-1,duration:1,power:0}));t.ears=o.map(i=>i.pose);function s(i,c,h,d,l){const r=i.pose[c]-h,f=i.speed[c],u=f+d*r,w=Jt(-d*l);i.speed[c]=(f-d*u*l)*w,i.pose[c]=h+(r+u*l)*w}let n=-10,a=0;function e(i){if(!i)return a=0,0;const c=i.x-t.pos.x,h=i.z-t.pos.z,d=-(c*i.vx+h*i.vz)/we(.1,lo(c,h));if(t.time-n>5&&d>1){const r=R(1,5,d),f=t.bond*.01,{curiosity:u,sensitivity:w}=t.traits,m=cn(Math.atan2(c,h)-t.heading-t.yaw),g=ke(m)>.025?Math.sign(m):t.motion.restSide;n=t.time+.143-.061*r-.056*w+.064*f,a=g*(.19+.143*r+.117*w+.07*u-.092*f)}const l=t.time-n;return(d<-.22||l<0&&d<.45)&&(a=0),a*R(0,.095,l)*R(.63,.23,l)}return(i,c,h,d,l,r,f,u)=>{const w=t.time,m=t.contact?.rest,g=e(u);if(c){const p=o[(ke(h)>.15?h:t.motion.restSide)>0?1:0],y=Mt(ke(h));p.at=w,p.power=.075+.464*y,p.duration=.32+.34*y}for(const p of o){const y=(w-p.at)/p.duration,x=p.power*R(0,.17,y)*R(1,.38,y),M=d&&l===p.side,z=M&&m&&t.zone==="ears"?R(.532,.665,m.y)*R(.065,.138,m.x*p.side)*R(.857,.784,m.z):0,T=z*.59+(M&&t.zone==="cheek"?.087:0),A=t.sleep*(1-.28*p.side*t.motion.restSide),S=we(f*.55,t.annoy*.76)*(M?1:.94),_=De(.81,.067*(1-r)+.145*A+we(S,T)),v=we(-.5,De(1,h*p.side)),k=d?0:.54*v*(1-t.sleep),b=M&&t.zone==="back"?.31:0,L=-.055-.065*r+.07*p.side*t.motion.listen+.26*A,E=we(k,x,b,z*.29,S*.66,g*p.side),P=we(-.17,De(.54,L+E+.36*De(0,k)));s(p,"swivel",P,P>p.pose.swivel?32:15,i),s(p,"fold",_,_>p.pose.fold?25:13,i);const I=.033*_+.121*z-.012*p.speed.fold-.009*p.speed.swivel;s(p,"bend",I,30,i)}return g?ke(g)*t.traits.curiosity*R(.07,.22,w-n):0}}function z1(t,o=Kl,s=3.46){let n=0;try{n=Mt((+localStorage.getItem(o)||0)/100)*100}catch{}const a={curiosity:.84,confidence:.71,sociability:.82,sensitivity:.57,preferences:{tail:-.88,paws:-.22,belly:-.53,chest:.66,chin:1,ears:.85,cheek:1,rump:.7,back:.58}},e={time:0,mode:"stand",heading:0,pos:Te(),targetStep:0,step:0,pace:1.17,phase:0,sit:0,lie:0,sleep:0,stretch:0,walk:0,chin:0,jaw:0,lick:0,lickSide:1,lean:0,nudge:0,lift:0,alert:0,attention:0,soften:0,pleasure:0,annoy:0,roll:0,yaw:0,pitch:0,blink:0,ears:[],gazeX:0,gazeY:0,track:0,drawBack:0,vergence:0,yawRate:0,tailFlick:0,knead:0,breath:0,bond:n,traits:a,zone:"",swat:0,wiggle:0,crouch:0,pawLift:0,hunt:null,toy:null,look:null,label:"Taking it all in",purr:0,contact:null,strikeSide:void 0,reachX:void 0,reachZ:void 0};let i=yt(10,15),c=yt(1.4,2.6),h=.431,d=-10,l=!1,r=-20,f=-20,u=-20,w=0,m=0,g=null,p=0,y=1/0,x=-20,M=-20,z=!1,T=1,A=!1,S=.965,_=2.93,v=-10,k=0,b=0,L=0,E=null,P=null,I,D="stand",B=0,H="stand",q=0,j=1,N=-10,X=0,oe=-10,ee=Math.floor(n),ne=0,le=0;const se=Te(),Q=Pc(e);s>3.46&&(e.padLimit=s+.548);const F=Zl(e),U=t1(e),O=o1(e);for(const ie of[e,e.motion,e.face,...e.motion.paws])for(const[C,te]of Object.entries(ie))Number.isInteger(te)&&(ie[C]=.5,ie[C]=te);function $(ie,C,te="stand"){if(ie==="stretch"&&e.mode===ie)return;const G=e.time;if(y=1/0,I=null,B=G,v=-10,L=0,E=ie==="sit"&&e.hunt?.watch?{ball:e.toy,until:G+.51+.21*e.hunt.rest}:null,ie==="play"?(l=!1,e.purr=0):(e.toy=e.hunt=null,e.swat=e.wiggle=e.crouch=e.pawLift=0),ie==="walk"){T=yt(.79,1.11),I=C||Te(yt(-2.82,2.82),0,yt(-2.7,2.7)),!C&&I.distanceTo(e.pos)<1.72&&(I=e.pos.clone().negate().add(Te(.95,0,.5))),I.x=we(-s,De(s,I.x)),I.z=we(-s,De(s,I.z));const J=I.x-e.pos.x,K=I.z-e.pos.z;k=cn(Math.atan2(J,K)-e.heading),b=.51*R(.15,.92,e.walk)*R(1.96,.57,ke(k)),D=te,q=1}ie==="stretch"?(H=te,i=F.begin(te==="stand"?P:null)):i=G+(ie==="nap"?yt(38,64):ie==="lie"?yt(20,32):yt(11,23)),e.mode=ie}function Z(ie){const C=Te(ie.x,0,ie.z).sub(e.pos),te=C.length();te>2.5?$("walk",e.pos.clone().addScaledVector(C,1-1.68/te),"sit"):te>1.28?$("walk",e.pos.clone().addScaledVector(C,.56/te),"sit"):$("sit"),E=null,oe=e.time,q=1,A=!0,e.annoy*=.55}function ae(ie,C){if(e.contact=ie,!ie){g&&m>.64&&e.pleasure>.41&&e.annoy<.17&&e.zone==="cheek"&&(c=e.time+yt(.52,.83),h=yt(1.1,1.57),z=!0),g&&p>1.27&&e.pleasure>.57&&e.annoy<.1&&e.time-x>12&&(e.zone==="cheek"||e.zone==="chin")&&e.time-f<.37&&(y=e.time+.232,e.lickSide=j),g=null,e.time-r>.6&&(m=0,X=0);return}y=1/0;const te=ie.rest,G=Ql(ie),J=g?De(.24,g.distanceTo(te)):0,K=J/we(C,.01),me=g&&G==="back"&&te.z>g.z+.009&&te.z-g.z>J*.6,ge=a.preferences[G];if(e.time-r>.22&&(u=e.time,w=0,p=0),w||(ne=e.yaw,le=e.pitch,j=ke(te.x)>.028?Math.sign(te.x):Math.sign(e.yaw)||1),(!g||se.distanceToSquared(te)>.005**2)&&(se.copy(te),f=e.time,u=e.time),w+=C,w>=.2-1e-6&&(M=e.time),(e.mode==="walk"||e.mode==="play")&&w>.18&&e.annoy<.48&&e.time-N>1&&$("stand"),ge>0&&K<5&&e.time-f<.33&&(l=!0,m+=C,G==="chin"||G==="cheek"?p+=C:p=0,e.bond=De(100,e.bond+C*(.5+J*15)*ge),Math.floor(e.bond)>ee)){ee=Math.floor(e.bond);try{localStorage.setItem(o,ee.toFixed(0))}catch{}}e.zone=G;const re=we(0,ge),ce=C*(e.time-f<.26?1:.12);e.pleasure=Mt(e.pleasure+re*ce*.85),X=we(0,X+(me?J*1.8:-C*.38)),X>.33&&e.time-N>1.2&&(N=e.time,X=0,e.annoy=Mt(e.annoy+.21)),e.annoy=Mt(e.annoy+ce*(-De(0,ge)*.81+(K>6?.12:0))-.16*re*C),e.annoy>.78&&e.mode!=="walk"&&($("walk",e.pos.clone().multiplyScalar(-.6).add(Te(-Math.sign(te.x||1)*1.63,0,.45)),"sit"),N=e.time),ke(te.x)>.078&&(j=Math.sign(te.x)),g=te.clone()}function fe(ie,C=0){const te=ke(e.yawRate),G=we(0,ke(ie)-C*te);return R(1.65,.16,G)*(1-.7*R(.46,1.74,te-C*3))}function ue(ie,C,te,G){return De(C+te*R(.54,2.47,ke(ie)),ke(ie)*G)}function pe(ie,C){return R(3.38,2.76,we(ke(e.pos.x),ke(e.pos.z)))*R(.45,1.39,ke(C))*ke(ie)*.12}function de(ie,C,te,G=0,J=null){const K=e.time+=ie;P=C,e.contact&&(r=K);const me=K-r,ge=me<.1,re=e.zone==="cheek"||e.zone==="ears"||e.zone==="chin",ce=me<.24&&a.preferences[e.zone]>0,xe=R(.33,.06,K-f),Se=m>.48&&ce,Pe=(Ge,Qe,je)=>e[Ge]=Xn(e[Ge],Qe,je,ie);e.contact&&e.mode==="nap"&&f>B&&xe>0&&w>.84&&$("lie"),me<.48&&e.mode!=="walk"&&e.mode!=="stretch"&&(i=we(i,K+6)),K>=i&&e.mode!=="walk"&&(!e.resident||e.mode==="stretch")&&(e.mode==="stretch"?$(H):e.mode==="lie"?$(Math.random()>.55?"nap":"stretch",null,"walk"):e.mode==="nap"?$("stretch",null,"walk"):e.mode==="sit"?$(Math.random()<.6?"lie":"walk",null,"lie"):e.mode==="stand"&&$(Math.random()<.54?"sit":"walk",null,"sit"));const Ie=K-B;F.bow(ie);const Fe=e.motion,He=!e.toy&&!I&&e.mode!=="stretch"&&e.mode!=="nap"&&e.sleep<.2;(!He||G>.03||e.walk>.12)&&(y=1/0),K>=y&&(x=y,y=1/0);const be=(K-x)/.531;e.lick=be>0&&be<1?be:0,e.jaw=we(G,.49*R(0,.237,be)*R(1,.754,be));const ye=K-(e.look?.time??-10),he=He&&ye<1.14&&me>.32?U.locate(e.look.p,te):null,Me=he&&ke(he.yaw)<1.47&&e.look.time>r+.16;E&&(ge||Me||K>=E.until)&&(E=null);const Le=He&&!E&&Ie>.8&&K>v&&me>.65&&!Me,Ce=U.notice(C,te,Le,K-oe<2.47,ie),Oe=K<v&&!Me&&me>.63,We=Oe?R(0,.62,v-K):L,Ze=Me?R(.83,.37,he.range)*R(.08,.49,ye)*R(1.12,.68,ye):0;F.body(ie,Ce.interest-(Me?.57*he.yaw*Ze:0),Ce.inspect+(Me?.52*R(-.14,.47,he.pitch)*Ze:0),We),Pe("sleep",e.mode==="nap"?R(.95,2.8,Ie):0,e.mode==="nap"?2.6:5);let{yaw:Ue,pitch:Ne}=Ce.aim,rt=(He||K-oe<2.47)&&!Oe&&!E?Ce.aim.range:0,ft=null;Oe&&(Ue=ze(Ue,k*.09,We),Ne=ze(Ne,.49,We));let Ke=0,qe=0,ut=0;const bt=F.folded();if(Fe.bearing=Fe.turnOut=0,I){let Ge=I.clone().sub(e.pos),Qe=Ge.length();const je=cn(Math.atan2(Ge.x,Ge.z)-e.heading);if(Qe<.09)$(D),K-oe>3&&e.mode!=="sit"&&e.annoy<.32&&(v=K+yt(.83,1.36));else{Fe.bearing=je,Fe.turnOut=R(.07,.377,ke(je))*R(1.93,1.41,ke(k))*(1-b/.51);const lt=R(ze(.38,.175,Fe.turnOut),.04,bt)*R(.18,.52,Ie+b);qe=Math.sign(je)*ue(je,1.59,.63,3.59)*lt;const qt=De(1.61*T*(e.stride??1),Qe*3.75),pt=R(.2,.89,Qe)*pe(qe,je);if(Ke=qt*fe(je)*lt+pt,ut=qt*fe(je,.244)*R(.057,.403,Ie+b)*R(.48,.07,bt)+pt,K-oe>2.47)L=R(1.8,.33,Qe)*R(.85,.26,ke(je)),Ue=je*.87+.09*k*L,Ne=.223+.26*L+.073*R(.81,.12,Ie);else{const ht=K-oe,St=R(.76,1.09,ht)*R(1.87,1.33,ht)*lt*R(.075,.325,Qe)*R(1.65,.31,ke(je));Ne=ze(Ne,.34+.1*R(1.63,.41,Qe),St*.77),Ue=ze(Ue,je*.84-.109*Fe.restSide,St*.75)}}}const Ut=e.toy||E?.ball;if(Ut){const Ge=Ut.clone().sub(e.pos),Qe=lo(Ge.x,Ge.z),je=cn(Math.atan2(Ge.x,Ge.z)-e.heading);if(e.toy){const ht=e.hunt,Vt=ht.drive*R(.48,.06,bt)*(1-R(.05,.42,e.swat)),St=je-ht.line*R(2.02,1.09,Qe);if(qe=Math.sign(St)*ue(St,1.65,.71,3.81)*Vt*R(.044,.29,ke(St)),Qe<ht.reach-.05||Qe>ht.reach+.024){const ko=De(ht.speed,we(-.57,(Qe-ht.reach)*(4.1+2.61*ht.chase)))*Vt,Wt=R(ht.reach+.081,ht.reach+.71,Qe)*pe(qe,St);Ke=ko*fe(St)+Wt,ut=ko*fe(St,.244)+Wt}if(ht.invited&&!ht.kind&&!ht.watch&&K<ht.go+.22){const ko=R(.035,.16,Ie)*R(.62,.94,e.yaw*Math.sign(je)),Wt=R(.77,1.13,ke(je))*R(1.94,1.49,ke(je)),Mo=1.55*ko*Wt*R(.81,1.08,Qe)*R(.23,.04,bt);Mo>ke(qe)&&(qe=Math.sign(St)*Mo)}(!ht.watch||e.swat>.07)&&(q=1)}const lt=U.locate(Ut,te),qt=R(1.44,.8,ke(cn(lt.yaw-e.yaw))),pt=we(R(1.72,.74,ke(je)),qt*R(1.89,1.52,ke(je)));Ue=ze(je*.65,lt.yaw,pt),Ne=ze(.39,ks(lt),pt),pt>.65&&(ft=lt)}if((E||e.mode==="nap")&&Fe.frontPads){const Ge=E?e.strikeSide:-Fe.restSide,Qe=E?.55:.71,je=Fe.frontPads[Ge>0?1:0],lt=Te(je.x+Qe*ve(e.heading),.05,je.z+Qe*Ye(e.heading));if(E){const qt=R(.088,.429,Ie);lt.lerp(E.ball,1-qt*.53),Ce.person&&lt.lerp(C,R(.229,0,E.until-K)),ft=U.locate(lt,te),Ue=ft.yaw,Ne=ks(ft)}else{const qt=R(.36,1.41,Ie),pt=U.locate(lt,te);Ue=ze(Ue,pt.yaw,qt*.73),Ne=ze(Ne,ks(pt),qt*.8),rt=ze(Ce.aim.range||0,pt.range,qt)}}if(Fe.bowTurn&&(qe=Fe.bowTurn,Ke=.162*ke(qe)),Fe.lineUp&&(Ue=ze(Ue,Fe.leadYaw,Fe.lineUp),Ne=ze(Ne,.46,Fe.lineUp)),Fe.backStep&&(Ke=Fe.backStep,Ue=0,Ne=.38),e.meet){const Ge=cn(e.meet.heading-e.heading),Qe=R(.46,.05,bt);Fe.bearing=Ge,Fe.turnOut=R(.12,.68,ke(Ge)),qe=we(-3.3,De(3.3,Ge*4.8))*Qe,Ke=e.meet.speed*Qe*R(1.16,.22,ke(Ge)),ut=0}if(e.targetStep=ut||Ke,!e.toy&&Fe.runOut&&(qe*=R(.52,.025,Fe.runOut)),e.perchTurn!=null?(e.yawRate=e.perchTurn,e.perchTurn=null):Pe("yawRate",qe,12),e.heading=cn(e.heading+e.yawRate*ie),Fe.backStep)e.step=Fe.backStep;else{const Ge=e.hunt?.chase||0;Pe("step",Ke,Ke<e.step?14+3*Ge:6.4+6*Ge)}e.pos.x+=ve(e.heading)*e.step*ie,e.pos.z+=Ye(e.heading)*e.step*ie,Fe.backStep&&(e.pos.x=we(-s,De(s,e.pos.x)),e.pos.z=we(-s,De(s,e.pos.z))),e.pace=.938+.587*Mt(ke(e.step)/1.7)+.122*Mt(ke(e.yawRate))+.027*ve(K*2.9),Pe("walk",Mt(ke(e.step)*2+ke(e.yawRate)*.63),9),F.stepCycle(ie),e.phase=Fe.cycle,t.rotation.y=e.heading,t.position.x=e.pos.x,t.position.z=e.pos.z,e.pleasure=we(0,e.pleasure-ie*(ge?.04:.119)),e.annoy=we(0,e.annoy-ie*(ge?.02:.136)),q=we(0,q-ie*.67);const gt=R(1.12,.41,K-N);Pe("alert",we(q,gt,e.annoy),9),Me&&(Ue=he.yaw,Ne=ze(he.pitch,ks(he),R(.185,.29,he.range)),ft=he);const Lt=Ce.cue||A||(e.toy||I)&&Ie<=ie+1e-5,tt=J&&He&&!ge&&K-M>3.3&&!Me&&!e.meet&&!e.defense&&!e.stationLook&&!e.hunt&&K-oe>2.47&&q<.13&&gt<.1&&e.annoy<.15&&e.walk<.12,$e=O(ie,Lt,cn(Ue-e.yaw),ge,j,q,gt,tt?J:null);A=!1,Lt&&(d=K);const dt=R(1.32,.197,K-d),xt=e.hunt?e.hunt.watch?.58:.8+.2*e.hunt.wind:0,nt=Me?.44+.41*Ze:Ce.active?.24:0,Gt=we(dt,nt,$e,xt,ke(Fe.interest)*.69,e.alert);Pe("attention",Gt*(1-e.sleep),Gt>e.attention?18:3.4),K>c+h&&(c=K+yt(2.1,5.8),z=Le&&Ce.person&&(e.lie>.7||e.pleasure>.44)&&Math.random()<.47,h=z?yt(.98,1.52):yt(.369,.462));const Ee=xt||e.walk>.41||e.alert>.48||e.sleep>.47||dt>.53;Ee&&z&&K>=c&&(e.soften=e.blink,z=!1,h=.398,c=K+1.62),Ee&&K-c<ie&&(c=we(c,K+.72));const ot=(K-c)/h,Xt=z?.4*R(0,.18,ot)*R(.49,.238,ot)+R(.27,.49,ot)*R(1,.643,ot):R(0,.234,ot)*R(1,.552,ot),_t=K-u,kt=re&&m>.36&&e.annoy<.22?R(.26,.82,_t)*R(1.62,.95,_t)*R(.72,.19,me):0,zt=re&&ce?R(.08,.62,w)*R(1.22,.66,w):0,Et=re?Mt((ce?.19+xe*.41:0)+kt*.77+zt*.43):0;Pe("nudge",Et,6),Pe("lean",Et*j*(e.zone==="chin"?.22:1),8),Pe("chin",e.zone==="chin"?R(.84,.34,me):.18*Et+.54*zt+.37*kt,7),Pe("lift",ce&&e.zone==="rump"?(.55+.45*xe)*(1-e.lie-e.sit):0,5.6),F.knead(ie,ce&&xe>.14,Se&&gt<.1),Pe("purr",l?(.85+.15*e.bond/100)*e.pleasure*(1-e.annoy)*(1-gt):0,2.4);const Ot=(1-e.sleep)*(.039*e.sit+e.lie*(.096+.027*ve(.94*K)-.016*e.breath))*(1-.88*e.attention),$t=R(.5,.087,e.attention)*R(.23,.91,Ie)*(.062*e.sit+.087*e.lie)*R(1.27,3.6,K-d),ct=R(.83,.18,me),st=.29*R(.09,.43,be)*R(.91,.5,be)+.157*e.pleasure+Et*.87+(Se?.18:0)+Ot+.22*e.pleasure*ct+$t,Do=e.mode==="nap"?we(e.sleep,R(.89,2.42,Ie)):e.sleep,Ve=we(Do,Mt(we(st,Fe.squint*1.03))*(1-e.alert)*(1-.75*e.walk));Pe("soften",Ve,Ve>e.soften?14:Ee?16:8.4),e.blink=e.soften+(1-e.soften)*Xt,S+=ie*(1+.41*e.walk+.22*e.alert)/_,S>=1&&(S-=1,_=yt(2.59,3.22)),e.breath=2*R(0,.39,S)*R(.954,.39,S)-1+e.purr*.06*ve(K*42);const Uo=e.hunt?(e.strikeSide||0)*(.65*e.hunt.wind-.47*e.hunt.stroke):0;e.tailFlick=.53*gt*ve(K*13)+.68*e.annoy*ve(K*8)+Uo+Fe.tip*(1-.87*e.sleep);const fo=R(.62,.11,me);if(fo>0){let Ge=ne,Qe=le;if(re){const je=e.zone==="ears",lt=e.zone==="chin";Ge-=j*(lt?.051:je?.18:.19+.24*zt+.13*kt),Qe+=je?.157:lt?-.125:-.097*Et}else if(e.zone==="chest"){const je=R(.092,.67,w);Qe-=je*(.089+.048*xe),Ge*=1-.31*je}else e.zone==="paws"?(Ge=j*.36,Qe=.68):(Ge=ze(ne,j*1.19,e.zone==="back"?.36:.78),Qe=ze(le,.22,.51));Ue=ze(Ue,Ge,fo),Ne=ze(Ne,Qe,fo)}if(gt>.2&&(Ue=j*.96,Ne=.1),Ue=ze(Ue,.11*Fe.tilt,Fe.reach),Ne=ze(Ne,.28-.146*Fe.forward-.072*Fe.brace,Fe.bow),(fo>.12||gt>.2||Fe.bow>.1||Fe.lineUp>.1)&&(ft=null,rt=0),e.meet){const Ge=e.meet;if(Ue=Ge.yaw,Ne=Ge.pitch,ft=null,rt=0,e.blink=we(e.blink,Ge.blink||0),e.lick=Ge.lick||0,Ge.lick&&(e.jaw=we(e.jaw,.48*R(.03,.28,Ge.lick)*R(.95,.61,Ge.lick))),e.tailFlick+=Ge.flick||0,Ge.fold)for(const Qe of e.ears)Qe.fold=we(Qe.fold,Ge.fold)}if(e.stationLook){const{side:Ge,weight:Qe,yaw:je}=e.stationLook;Ue=ze(Ue,je,Qe),Ne=ze(Ne,-.08,Qe);const lt=e.ears[Ge>0?1:0];lt.swivel=we(lt.swivel,.55*Qe),ft=null,rt=0}U.turn(ie,Ue,Ne,!e.defense&&!e.stationLook&&Ce.hold,rt,ft,Ut),Q(ie,Ze);const bo=e.contact&&e.zone==="chest"&&ce&&w>.33&&xe>0&&e.annoy<.22;e.label=e.annoy>.55?"Needs a little space":gt>.25?"On alert":e.toy?e.hunt.watch?"Watching the yarn":e.hunt.stroke>.91?"Got it!":e.walk>.5?"Chasing the yarn":"Ready to pounce":e.mode==="walk"?"Exploring":e.sleep>.71?"Fast asleep":e.mode==="stretch"?"Big stretch":kt>.23?"Asking for more":e.lift>.29?"Arching her back":e.chin>.54?"Chin scratches":e.knead>.45?"Making biscuits":e.purr>.25?"Purring":bo?"Chest rubs":e.mode==="nap"?"Drifting off":e.mode==="lie"?"Lounging":e.mode==="sit"?"Sitting pretty":Ce.active?"Listening":"Taking it all in"}return Object.assign(e,{mode:"lie",lie:1,yaw:.93,pitch:-.269,roll:.045}),e.motion.listen=e.yaw,{s:e,tick:de,act:$,call:Z,touch:ae}}async function n1(t,o,s=new DecompressionStream("deflate")){const n=await(typeof t=="string"?fetch(t):t);if(!n?.ok||!n.body)throw Error("Missing packed asset");const a=n.body.pipeThrough(s).getReader(),e=new Uint8Array(o);let i=0;for(;;){const{value:c,done:h}=await a.read();if(h)break;if(i+c.length>e.length)throw await a.cancel(),Error("Oversized packed asset");e.set(c,i),i+=c.length}if(i!==e.length)throw Error("Incomplete packed asset");return e}async function T1(t,o){const s=document.getElementById("mesh-start"),n=s?.mesh;if(!n)return t.loadAsync(o);delete s.mesh;const a=t.manager;a.itemStart(o);try{const e=await n;if(!e)throw Error("Invalid packed mesh");const i=new Uint8Array(e.length);let c=0;for(let h=0;h<4;h++)for(let d=h;d<i.length;d+=4)i[d]=e[c++]+(d<12?0:i[d-12]);return await t.parseAsync(i.buffer,o.slice(0,o.lastIndexOf("/")+1))}catch{return await t.loadAsync(o)}finally{a.itemEnd(o)}}async function s1(){const t=await n1("/cat-home-simulator/assets/sound/purr.bin",1109804),o=t.length/2,s=new Uint8Array(t.length);let n=0,a=0,e=0,i=0,c=0;for(let h=0;h<o;h++){const d=t[h]|t[h+o]<<8;n=n+(d>>>1^-(d&1))&65535,a=a+n&65535,e=e+a&65535,i=i+e&65535,c=c+i&65535,s[2*h]=c,s[2*h+1]=c>>>8}if(s[0]!==82||s[1]!==73||s[2]!==70||s[3]!==70)throw Error("Invalid recording");return s.buffer}const gi=10**(-31.6/20);function a1(t,o){let s,n;return(a,e=!1)=>{if(!a){s&&!s.paused&&s.pause(),n&&(n.gain.cancelScheduledValues(t.currentTime),n.gain.setValueAtTime(0,t.currentTime));return}if(!s){if(!e)return;const i=document.getElementById("loading");if(i&&(!i.classList.contains("ready")||getComputedStyle(i).visibility!=="hidden"))return;s=new Audio,s.preload="none",s.loop=!0,n=t.createGain(),n.gain.value=0;const c=t.createDynamicsCompressor();c.threshold.value=-21,c.knee.value=5,c.ratio.value=2.5,c.attack.value=.002,c.release.value=.125,t.createMediaElementSource(s).connect(c).connect(n).connect(o),s.addEventListener("seeked",()=>{s.currentTime<.3&&!s.paused&&(n.gain.setValueAtTime(0,t.currentTime),n.gain.setTargetAtTime(gi,t.currentTime,.52))}),s.addEventListener("playing",()=>{s.paused||n.gain.setTargetAtTime(gi,t.currentTime,.52)}),s.src="/cat-home-simulator/assets/quiet-room.mp3"}s.paused&&s.play().catch(()=>{})}}const i1='<a href="./credits/">Credits</a>',r1={play:"M19 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM4 6q7 3 8 12M6 4q7 3 9 12M5 14l4-4M12 8l4-4m-2 7 4-4M10 18q3 4 7 2t5 0",call:"M4 11c1-4 3-5 6-5l3-3 1 4q3 1 3 4l3 1-2 3h-4l-3 6H5V11zm14-5 2-2m0 5 2-1",walk:"M7 9c-3 0-4-7-1-7s4 7 1 7zm10 5c3 0 4-7 1-7s-4 7-1 7zM6 12h3v3H6zm9 5h3v3h-3z",sit:"M8 19h9v-8l-4-3-1-5-3 3-5-1 1 6c3 1 3 4 3 8Zm4 0v-5m5 5c6 2 5-5 3-6",lie:"M3 18h17c3-6-2-9-8-7L9 8 5 9 2 7l1 8 5 1 2-2m0 4h8",stretch:"m2 18 6-1 5-10c2-3 5-1 6 2l1 9h-4l-2-5-5 5H2Zm17-9q4-2 2-5M5 14l-2-3 5 1",nap:"M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12ZM14 5h6l-6 6h6",focus:"M2 8V3h6m8 0h6v5m0 8v5h-6m-8 0H2v-5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0",mute:"M4 9h4l5-4v14l-5-4H4zm13 1 5 5m0-5-5 5",audio:"M3 9h4l5-4v14l-5-4H3zm13 0q3 3 0 6m3-9q6 6 0 12",help:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 5 2.3Q12 12 12 14m0 3v.2"},yi=t=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+r1[t]+'"/></svg>';function A1(t,o,s,n,a){const e=f=>document.getElementById(f);function i(f,u,w,m){let g=document.createElement("button");return g.innerHTML=yi(u)+(f==="actions"?"<span>"+w+"</span>":""),g.title=w,g.setAttribute("aria-label",w),g.onclick=p=>m(g,p),g.id=u,e(f).append(g),g}let c=e("guide");c.innerHTML="<strong>In the sunroom</strong>"+[["Stroke Maddie","Move over her fur"],["Orbit","Drag the room"],["Zoom","Scroll or pinch"],["Walk around","W A S D"],["Pan","Right-drag"],["Move up or down","E / Q"],["Send her over","Double-tap the rug"],["Find Maddie","Space"]].map(([f,u])=>"<div>"+f+"<kbd>"+u+"</kbd></div>").join("")+'<a href="./">Back to the house</a>'+i1,t.robot||i("options","focus","Find Maddie",o);const h=i("options","audio","Sound",(f,u)=>{n.toggle(u),l()});let d;function l(){d=n.on,h.innerHTML=yi(d?"audio":"mute"),h.title=d?"Mute sound":"Turn on sound",h.setAttribute("aria-label",h.title)}if(l(),i("options","help","Controls",f=>{c.hidden=!c.hidden,f.setAttribute("aria-pressed",!c.hidden)}),document.addEventListener("pointerdown",f=>{f.target.closest("#guide,#help")||(c.hidden=!0,e("help").setAttribute("aria-pressed",!1))}),!t.robot){i("actions","call","Call",()=>{s(),n.reply(t.s)}),i("actions","play","Play",a);for(let[f,u]of Object.entries({walk:"Walk",sit:"Sit",lie:"Lie down",stretch:"Stretch",nap:"Nap"}))i("actions",f,u,()=>{t.act(t.s.mode===f?"stand":f),o(!1)})}let r="";return()=>{d!==n.on&&l();const f=t.s;if(f.label!==e("state").textContent&&(e("state").textContent=f.label),!t.robot&&f.mode!==r){for(const u of e("actions").children)u.setAttribute("aria-pressed",u.id===f.mode);r=f.mode}}}const ir=["purr","greeting","fur1","fur2","fur3","paw1","paw2","paw3","tap","roll"];function c1(t){const o=s=>fetch("/cat-home-simulator/assets/sound/"+s+".wav").then(n=>{if(!n.ok)throw Error("Missing recording "+s);return n.arrayBuffer()});return ir.map(s=>(t&&s==="purr"&&typeof DecompressionStream=="function"?s1().catch(()=>o(s)):o(s)).catch(a=>(console.error(a),null)))}function S1(t,o){let s,n,a=ac(),e,i,c,h,d,l,r,f=-20;const u={};let w,m,g,p=0,y=-1,x=-1,M=-1,z=0,T=!1,A=-1;const S=new Map;let _=1,v=0;const k=new Float32Array(4);function b(N,X){const oe=e.currentTime;X.gain.setTargetAtTime(0,oe,.009),N.stop(oe+.05)}function L(){w&&(b(w.voice,w.amp),w=null)}function E(N,X,oe,ee,ne,le){const se=N.contact?.rest;if(se&&g?p+=Math.min(.1,se.distanceTo(g)):p=0,g=se,p>.032&&N.time-y>.31){const F=Math.min(1,p*4.2);_=(_+1+ +(Math.random()<.5))%3,j("fur"+(_+1),ee*(.13+.07*F),0,.88+.3*F),y=N.time,p=0}for(let F=0;F<4;F++){const U=X[F],O=U.foot.pos.y-U.foot.p.y;if(k[F]=Math.max(k[F],O),k[F]>.044&&O<.012){const $=Math.min(1,k[F]/.146)*(U.fore?1:.64);if(k[F]=0,N.time-x<.08)continue;v=(v+1+ +(Math.random()<.5))%3,j("paw"+(v+1),ee*(.008+$*(.014+.029*Math.min(1,Math.abs(N.step)))),0,.9+Math.random()*.21),x=N.time}}if(T&&N.mode!=="play")for(const[F,{name:U,amp:O}]of S)U==="tap"&&b(F,O);T=N.mode==="play",M!==oe.tap&&(M=oe.tap,L(),T&&M>=le&&j("tap",ne*(.038+.094*oe.force),0,.81+oe.force*.14+.17*Math.random()));const Q=T?oe.rolling:0;if(Q<.035){L();return}if(Q>.04&&!w&&m){const F=e.createBufferSource(),U=e.createGain();F.buffer=m,F.connect(U),U.gain.value=0,U.connect(d),F.onended=()=>{F.disconnect(),U.disconnect()},w={voice:F,amp:U,rate:.91+.17*Math.random()},F.start()}if(w){const F=e.currentTime,U=Math.min(1,Q*.62);w.voice.playbackRate.setTargetAtTime(w.rate*(.74+U*.42),F,.06),w.amp.gain.setTargetAtTime(ne*.047*U,F,.034)}}const P=o??c1(t);function I(){e=rc(),i=e.createGain(),i.gain.value=0,i.connect(e.destination),c=e.createStereoPanner(),c.connect(i),d=e.createStereoPanner();const N=e.createBiquadFilter();N.type="lowpass",N.frequency.value=2750,N.Q.value=-3,d.connect(N),N.connect(i),h=e.createBiquadFilter(),h.type="lowpass",h.frequency.value=1640,h.Q.value=-3,h.connect(c),ir.forEach((X,oe)=>{u[X]=P[oe].then(ee=>ee&&e.decodeAudioData(ee))}),t&&(s=t({ctx:e,bus:i,audio:u,note:j,fade:b}),n=a1(e,i)),u.purr.then(X=>{r=X}).catch(console.error),u.roll.then(X=>{m=X}).catch(console.error),H(),e.addEventListener("statechange",()=>{e.state==="running"&&H()})}function D(){l&&(b(l.voice,l.amp),l=null)}function B(N,X){const oe=e.currentTime;if(X<.002){if(!l)return;if(X=0,oe-l.last>.86){D();return}}if(!l){if(!r)return;const ee=e.createBufferSource(),ne=e.createGain();ee.buffer=r,ee.loop=!0,ne.gain.value=0,ee.connect(ne),ne.connect(c),ee.onended=()=>{ee.disconnect(),ne.disconnect()},ee.start(0,N%r.duration),l={voice:ee,amp:ne,last:oe,level:0}}X>0&&(l.last=oe),Math.abs(X-l.level)>5e-4&&(l.amp.gain.setTargetAtTime(X,oe,.12),l.level=X)}function H(){if(!e)return;const N=e.currentTime,X=a&&!document.hidden;if(i.gain.setTargetAtTime(X?1:0,N,.018),n?.(X),!X){z++,A=-1,s?.reset(),D(),L();for(const[oe,{amp:ee}]of S)b(oe,ee);S.clear(),g=null,k.fill(0)}}function q(N){!a||document.hidden||(e||I(),e.state!=="running"&&e.resume().catch(console.error),N?.isTrusted&&(N.type!=="pointerdown"||N.pointerType!=="touch")&&n?.(!0,!0))}function j(N,X,oe=0,ee=1,ne,le){if(!e||!u[N])return;const se=e.currentTime+oe,Q=z;u[N].then(F=>{if(!F||!a||document.hidden||Q!==z||e.currentTime-se>.6||!ne&&N==="tap"&&!T)return;if(!ne&&(N==="tap"||N==="greeting")){for(const Z of S.values())if(Z.name===N)return}const U=e.createBufferSource(),O=e.createGain();U.buffer=F,U.playbackRate.value=ee,O.gain.value=X,U.connect(O),O.connect(ne??(N==="tap"?d:N.startsWith("paw")?h:c)),S.set(U,{amp:O,name:N}),U.onended=()=>{S.delete(U),U.disconnect(),O.disconnect()};const $=Math.max(se,e.currentTime);U.start($),le?.($),!ne&&N==="greeting"&&(A=$)}).catch(console.error)}for(const N of["pointerdown","touchend","keydown","click"])window.addEventListener(N,X=>{X.target.closest?.("#audio")||q(X)},!0);return document.addEventListener("visibilitychange",()=>{!document.hidden&&e&&q(),H()}),a&&I(),{get on(){return a},get audible(){return a&&e?.state==="running"},get jaw(){if(A<0||!a||!e||e.state!=="running")return 0;const N=e.currentTime-A;if(N<-.054||N>.359)return 0;const X=Math.min(1,(N+.054)/.178,(.359-N)/.235);return X*X*(3-2*X)},toggle(N){a=!a;try{localStorage.setItem(ic,a?"on":"off")}catch{}a&&(q(N),t||j("greeting",.54,.045)),H()},reply(N){if(!(!a||document.hidden||N.annoy>.42)){if(s)return s.reply(N);N.time-f<8||(f=N.time,j("greeting",.54,.18))}},updateRoom(){a&&!document.hidden&&e?.state==="running"&&s?.update()},update(N,X,oe,ee,ne,le){if(!e||!a||document.hidden)return;const se=e.currentTime,Q=Math.max(1,-X.z),F=Math.max(1,-ne.z);e.state==="running"&&E(N,oe,ee,Math.min(1,3.9/Q),Math.min(1,3.9/F),le),d.pan.setTargetAtTime(Math.max(-.78,Math.min(.78,ne.x*1.55/F)),se,.045);const U=N.contact&&N.traits.preferences[N.zone]>0?Math.min(.4,.22+N.pleasure*.4):0,O=N.mode==="nap"?.135*N.sleep:0,$=Math.min(.94,.87*N.purr+U+O)*Math.min(1,3.9/Q);N.mode==="play"?D():e.state==="running"&&B(N.time,$);const Z=Math.max(-.72,Math.min(.72,X.x/Q*1.4));c.pan.setTargetAtTime(Z,se,.08)}}}export{a0 as A,d1 as B,c0 as C,nl as D,dl as E,V0 as F,M1 as G,k1 as H,Q0 as I,La as J,sl as K,al as L,_a as M,K0 as N,Ji as O,Qt as P,Qi as Q,T1 as R,g1 as S,Mc as T,I0 as U,Te as V,c1 as W,i1 as X,Mt as a,ve as b,De as c,Ye as d,Jt as e,x1 as f,Qn as g,is as h,Sa as i,ze as j,ke as k,w1 as l,we as m,y1 as n,f1 as o,u1 as p,z1 as q,b1 as r,R as s,vn as t,S1 as u,A1 as v,v1 as w,p1 as x,n1 as y,m1 as z};
