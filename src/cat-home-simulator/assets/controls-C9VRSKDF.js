import{aQ as ga,aq as rr,ao as Ks,a3 as Tn,V as at,d as Dt,s as Qt,B as Eo,c as jt,D as _o,M as ro,z as pi,aE as mi,G as ws,S as ya,o as Vo,p as cr,F as Ss,t as Rn,R as wa,aN as kn,aF as gi,aR as lr,Q as ns,E as hr,a4 as xa,m as fr,U as dr,ak as ur,q as pr,al as yi,v as $t,aS as mr,W as po,N as no,ab as gr,b as Fo,aT as yr,l as pn,C as yo,f as Rs,L as rn,H as fo,O as Jo,P as wi,aD as xi,e as va,aO as wr,aP as xr,aM as Ls,aU as An,aV as vr,aW as ba,aj as vn,a8 as br,Y as cn,aL as zo,aX as ka,aY as kr,aZ as Mr,a_ as zr,a$ as Tr,aC as ls,aB as Ho,b0 as Ar,b1 as qn,b2 as Yo,b3 as Sr,b4 as Rr,a2 as Lr,aH as _r,aJ as vi,a0 as Er,ap as Fr,b5 as Ir,b6 as Pr,b7 as Cr,b8 as jr,u as Zs,b9 as Dr,ba as Nr,bb as Or,bc as Ns,bd as Br,a as bi,be as Ur,bf as qr,bg as ja,bh as Vr,bi as Hr,bj as Yr,h as Gr,bk as $r,bl as Xr,bm as Wr,bn as Kr,bo as ki,bp as Da,bq as Na,br as Oa,bs as Ba,g as Zr,bt as Qr,bu as Jr,bv as ec}from"./BufferGeometryUtils-CgriWSbE.js";import{s as tc,b as oc,d as nc}from"./load-progress-BQzUl-4T.js";const Mi=typeof createImageBitmap=="function",sc=Mi?new ga().setResponseType("blob"):new rr;async function s1(t,o=new Ks,s){o.flipY=!1,o.colorSpace=Tn,o.anisotropy=8;const n=await sc.loadAsync(t,a=>{a.total>0&&s?.(t,.95*Math.min(1,a.loaded/a.total))});return o.image=Mi?await createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none"}):n,o.needsUpdate=!0,s?.(t,1),o}const{min:Qs,max:sn,cos:ac,sin:Os,PI:hs,abs:xs,sqrt:Ua}=Math,fn=64,ho=64;function Rt(t,o,s){const n=Qs(1,sn(0,(s-t)/(o-t)));return n*n*(3-2*n)}const qa=new WeakMap;let fs;function ic(t){const{position:o,bindPoint:s}=t.geometry.attributes,n=new at;let a=qa.get(s);if(!a){a=[];for(let l=0;l<s.count;l++)xs(s.getX(l))<.067&&s.getY(l)>.311&&s.getY(l)<.444&&s.getZ(l)>.895&&a.push(l);qa.set(s,a)}const e=65,i=new Float32Array(e*e);return{trace(l){i.fill(.89);for(const h of a){n.fromBufferAttribute(o,h).applyMatrix4(l);const f=32+n.x*500,c=(n.y-.305)*500;for(let r=sn(0,Math.floor(c)-2);r<=Qs(e-1,c+2.5);r++){const d=n.z-42e-5*(r-c)**2;for(let p=sn(0,Math.floor(f)-2);p<=Qs(e-1,f+2.5);p++){const x=r*e+p;i[x]=sn(i[x],d-42e-5*(p-f)**2)}}}},depth(l,h){const f=32+l*500,c=(h-.305)*500;if(f<0||f>=e-1||c<0||c>=e-1)return .89;const r=Math.floor(f),d=Math.floor(c),p=d*e+r,x=f-r,u=c-d;return((1-x)*i[p]+x*i[p+1])*(1-u)+((1-x)*i[p+e]+x*i[p+e+1])*u}}}function rc(t,o){const s=ho*(fn+1),n=k=>k<.782?k:.782+.218*Os(.5*hs*(k-.782)/.218),a=new Qt(new Float32Array(s*3),3),e=new Eo;if(fs)e.setIndex(fs.index);else{const k=new Qt(new Float32Array(s*2),2),z=[];for(let T=0;T<=fn;T++)for(let A=0;A<ho;A++){const S=T*ho+A,R=T*ho+(A+1)%ho;k.setXY(S,A*2*hs/ho,n(T/fn)),T<fn&&z.push(S,S+ho,R,R,S+ho,R+ho)}e.setIndex(z),fs={uv:k,index:e.index}}e.setAttribute("position",a),e.setAttribute("uv",fs.uv);const i=new Qt(new Float32Array(s*3),3);i.needsUpdate=!0,e.setAttribute("normal",i);const l=new jt({side:_o,vertexShader:`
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
   }`}),h=new ro(e,l);h.name="Tongue curl",h.frustumCulled=!1,h.visible=!1,t.add(h);const f=o.reduce((k,z)=>xs(k.x)<xs(z.x)?k:z),c=t.geometry.attributes.position,r=ic(t),d=new Dt,p=new at,x=new at,u=new pi(Array.from({length:7},()=>new at)),g=new at,m=new at,y=new at,w=new at;return(k,z)=>{const T=k.lick??0;if(h.visible=T>0&&T<1,!h.visible)return;d.copy(z.m).invert(),r.trace(d),p.fromBufferAttribute(c,f.base).applyMatrix4(d),x.fromBufferAttribute(c,f.top).applyMatrix4(d);const A=.51*p.y+.49*x.y,S=k.maddie&&!k.meet?.lick,R=k.lickSide??1,b=R*(S?Rt(.252,.736,T)*.038-.006:Rt(.303,.768,T)*.039-.008),M=.396-.017*Rt(.55,.846,T),v=u.points;if(v[0].set(0,A,.909),S){const F=Rt(.5,.81,T);v[1].set(.02*b,A,.925),v[2].set(.046*b,A+.001,.937),v[3].set(.117*b,A+.007,.949),v[4].set(.4*b,.362-.001*F,.963-.002*F),v[5].set(.719*b,.377-.009*F,.978-.009*F),v[6].set(b,M-.003,.976-.014*F)}else v[1].set(0,A,.938),v[2].set(.13*b,A-8e-4,.947),v[3].set(.36*b,A+.002,.958+.001*Rt(.525,.78,T)),v[4].set(.57*b,.349,.956+.002*Rt(.513,.79,T)),v[5].set(.84*b,.363,.965-.006*Rt(.52,.787,T)),v[6].set(b,M,.969-.014*Rt(.49,.81,T));if(k.meet?.lick){const F=Rt(.35,.78,T);v[3].set(.002,A-.003,.963),v[4].set(.004,A-.008,.983),v[5].set(.005,A-.018+.012*F,1.009),v[6].set(.006,A-.034+.027*F,1.058-.011*F)}u.updateArcLengths();const _=S?Rt(.064,.491,T)*Rt(.933,.536,T):Rt(.041,.476,T)*Rt(.938,.54,T),E=.12+.88*_,P=S?Rt(.23,.68,_):0;for(let F=0;F<=fn;F++){const N=n(F/fn),U=E*N;u.getPointAt(U,g),u.getTangentAt(U,m),w.set(1,0,0).addScaledVector(m,-m.x).normalize(),y.crossVectors(m,w);const X=sn(0,(N-.782)/.218),B=Ua(sn(0,1-X*X)),D=P*Rt(.25,.76,N),O=(.012+.0052*Rt(.3,.84,N)+.0028*D)*B,H=(.00455+.00123*Os(hs*N)+56e-5*D)*B;for(let te=0;te<ho;te++){const J=te*2*hs/ho,ie=Os(J),ne=ie*O,oe=H*ac(J)+B*(.00177*ie*ie-66e-5*Math.exp(-54*ie*ie)+.0016*D*ie*R),ee=g.x+w.x*ne,I=g.y+w.y*ne,j=g.z+w.z*ne,q=j+y.z*oe;if(S){const fe=ee+y.x*oe,pe=I+y.y*oe,se=r.depth(fe,pe)+.0015+.0028*Rt(.372,.353,pe)-q,C=Rt(.331,.345,pe)*Rt(.922,.937,q),ae=.34*(se+Ua(se*se+.004*.004));a.setXYZ(F*ho+te,fe,pe,q+C*ae);continue}const G=r.depth(ee,I),W=sn(0,G+.0046*B-j),he=Rt(.331,.344,I)*Rt(.18,.47,U),de=.001+.004*Rt(.015,.033,xs(ee))+.0042*Rt(.37,.343,I),ue=sn(.91*W,G+de-q);a.setXYZ(F*ho+te,ee+y.x*oe,I+y.y*oe,q+he*ue)}}a.needsUpdate=!0,e.computeVertexNormals(),h.matrixAutoUpdate=!1,h.matrix.copy(z.m),h.matrixWorldNeedsUpdate=!0}}function cc(t,o){const s=t.getObjectByName("Tongue curl"),n=s.geometry.attributes.position,a=Array.from({length:7},()=>new at),e=new Dt,i=new at;return o.lickPath={value:a},o.intoMouth={value:e},o.licking={value:!1},()=>{if(o.licking.value=s.visible,!!s.visible){s.updateWorldMatrix(!0,!1),e.copy(s.matrixWorld).invert();for(let l=0;l<7;l++){const h=Math.round((.28+.11*l)*fn)*ho;a[l].fromBufferAttribute(n,h).lerp(i.fromBufferAttribute(n,h+ho/2),.5)}}}}const zi=`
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
`,{abs:oo,sin:Va,min:Qn,max:lc,exp:vs}=Math;function ao(t,o,s){const n=lc(0,Qn(1,(s-t)/(o-t)));return n*n*(3-2*n)}const Ti=.3453,Ai=.0187,Si=.0098;function Co(t){return Ti-Ai*ao(-.012,.046,t)+Si*ao(.033,.077,t)}const hc=`
 float lipAt(float x){
  return ${Ti}-${Ai}*smoothstep(-.012,.046,x)+${Si}*smoothstep(.033,.077,x);
 }
`;function fc(t){const o=t.attributes.position,s=t.index.array,n=o.count,a=new Float64Array(n),e=[],i=new Map,l=[],h=[];for(let c=0;c<n;c++){const r=oo(o.getX(c)),d=o.getY(c)-Co(r);a[c]=d,oo(d)<195e-6&&r<.071&&o.getZ(c)>.843&&(a[c]=d<0?-195e-6:195e-6,o.setY(c,Co(r)+a[c]))}function f(c,r){if(a[c]<0==a[r]<0||o.getZ(c)<.843||o.getZ(r)<.843)return null;c>r&&([c,r]=[r,c]);let d=0,p=1;for(let m=0;m<18;m++){const y=(d+p)*.5;o.getY(c)*(1-y)+o.getY(r)*y-Co(oo(o.getX(c)*(1-y)+o.getX(r)*y))<0==a[c]<0?d=y:p=y}const x=(d+p)*.5,u=o.getX(c)*(1-x)+o.getX(r)*x;if(oo(u)>.066)return null;const g=c*n+r;if(!i.has(g)){const m=n+l.length*2,y={i:c,j:r,t:x,x:u,top:m,base:m+1,id:l.length};i.set(g,y),l.push(y)}return i.get(g)}for(let c=0;c<s.length;c+=3){const r=s[c],d=s[c+1],p=s[c+2];let x=f(r,d),u=f(d,p),g=f(p,r);if(!x&&!u&&!g){e.push(r,d,p);continue}let m=r,y=d,w=p;if(!x&&u||u&&g?(m=d,y=p,w=r,x=u,u=g):g&&(m=p,y=r,w=d,u=x,x=g),!u){e.push(m,x.top,w,x.top,y,w);continue}const k=a[m]>=0,z=k?x.top:x.base,T=k?u.top:u.base;e.push(m,z,w,z,T,w,k?x.base:x.top,y,k?u.base:u.top),h.push(x.id,u.id)}if(!h.length)throw Error("Missing lip edge");for(const[c,r]of Object.entries(t.attributes)){const d=r.itemSize,p=new Float32Array((n+2*l.length)*d);p.set(r.array);for(const{i:x,j:u,t:g,x:m,top:y,base:w}of l){for(let k=0;k<d;k++){const z=p[x*d+k]*(1-g)+p[u*d+k]*g;p[y*d+k]=p[w*d+k]=z}if(c==="position"){const k=Qn(oo(a[x]),oo(a[u])),z=Qn(13e-5,.22*k)*ao(.061,.035,oo(m));p[y*3+1]=Co(oo(m))+z,p[w*3+1]=Co(oo(m))-z}}t.setAttribute(c,new Qt(p,d))}return t.setIndex(e),t.computeVertexNormals(),{pairs:l,segments:h}}function dc(t,o){const s=new Float32Array(t.count);for(let n=0;n<t.count;n++){const a=t.getZ(n),e=oo(t.getX(n)),i=t.getY(n);if(a<.72||i<.162||i>=Co(e))continue;const l=Co(e)-i,h=ao(.054,.01,e-.42*l),f=1-.164*ao(.026,.066,e);s[n]=ao(.741,.894,a)*h*f*ao(.176,.278,i)}for(const{top:n}of o.pairs)s[n]=0;return s}const Bs=new Map;function uc(t,o){const s=t*(o?2:1);if(Bs.has(s))return Bs.get(s);const n=new ya(1,24,24),a=n.attributes.position;for(let e=0;e<a.count;e++){const i=a.getY(e),l=(1-i)*.5,h=o?1-.48*l-.17*l*l:.782+.056*l,f=o?l*l*(.61-.1*t):.11*l,c=o?l:l+.98*l*l*(1-l);a.setXYZ(e,a.getX(e)*h-t*f,-c,a.getZ(e)*h-(o?.91:.18)*l*l)}return n.computeVertexNormals(),Bs.set(s,n),n}function pc(t,o){const s=new ws;s.name="Teeth",s.matrixAutoUpdate=!1,t.add(s);const n=new jt({uniforms:{open:{value:0}},vertexShader:`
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
   }`}),a=t.geometry.attributes.bindPoint;for(const e of[-1,1])for(let i=0;i<4;i++){const l=i===3,h=e*(l?.0264+4e-4*e:.00281+i*.00581),f=uc(e,l),c=new ro(f,n),r=l?.00425:.00321;c.scale.set(r,1,r),s.add(c);const d=o.reduce((x,u)=>oo(x.x-h)<oo(u.x-h)?x:u).top,p=c.position.fromBufferAttribute(a,d);p.x=h,p.z-=l?.0093:.0075,p.y+=.0049,c.scale.y=l?.01245+27e-5*e:.00738+156e-6*i}return(e,i)=>{n.uniforms.open.value=e.jaw,s.visible=e.jaw>.045,s.visible&&(s.matrix.copy(i.m),s.matrixWorldNeedsUpdate=!0)}}let mc;function gc(){const t=new ya(1,96,60),o=t.attributes.position;for(let s=0;s<o.count;s++){const n=o.getX(s),a=o.getY(s),e=o.getZ(s),i=ao(.21,1,e),l=vs(-((n/.122)**2)),h=.0021*n*n-.00139*l+.0035*i+93e-5*n;o.setXYZ(s,n*.0299*(1+.11*i),a*.0178+h,.038*e)}return t.computeVertexNormals(),t}function yc(t,o){const s=mc??=gc(),n=new jt({uniforms:{opening:{value:0}},vertexShader:`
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
   }`}),a=new ro(s,n);a.matrixAutoUpdate=!1,a.name="Tongue",t.add(a);const e=o.reduce((c,r)=>oo(c.x)<oo(r.x)?c:r).base,i=new at,l=new at,h=new Dt,f=new mi;return(c,r)=>{const d=c.jaw;if(a.visible=d>.07,!a.visible)return;n.uniforms.opening.value=d,l.fromBufferAttribute(t.geometry.attributes.position,e);const p=ao(.23,.92,d);i.set(.0013*p,-.0049-.0027*p,-.048+.0068*p),h.makeScale(.91+.09*p,d,.97),a.matrix.multiplyMatrices(r.m,h),a.matrix.setPosition(l.add(i.applyMatrix3(f.setFromMatrix4(r.m)))),a.matrixWorldNeedsUpdate=!0}}const Ha=new WeakMap;function wc(t,o){const s=o+1,n=new Float64Array(s),a=new Float64Array(s),e=new Float64Array(s),i=new Float64Array(s),l=new Float64Array(t.length),h=new Float64Array(t.length*s),f=new Float64Array(s),c=new Float64Array(s),r=new Float64Array(s);for(let d=0;d<s;d++){const p=d/o,x=Qn(p,1-p);f[d]=ao(.43,.76,p),c[d]=97e-5*Va(p*Math.PI*2),r[d]=vs(-(((p-.095)/.05)**2)),n[d]=p+(.975-p)*f[d]*ao(1,.9,p),e[d]=ao(.019,.226,x),a[d]=.00126*Va(Qn(1,x/.085)*Math.PI),i[d]=ao(.52,.21,p)}for(const{x:d,id:p}of t){l[p]=ao(.061,.013,oo(d));const x=vs(-((d/.023)**2)),u=vs(-(((oo(d)-.027)/.0054)**2)),g=ao(.052,.036,oo(d)),m=.0016+.0014*u-27e-5*x*Math.cos(d*1025);for(let y=0;y<s;y++){const w=r[y]*g;h[p*s+y]=c[y]+.0045*x*f[y]*e[y]+w*m}}return{along:n,roll:a,wall:e,fold:i,width:l,height:h}}function xc(t,o){const{pairs:s,segments:n}=o,a=yc(t,s),e=pc(t,s),i=rc(t,s),l=t.geometry.attributes.position.array,h=new Eo,f=72,c=f+1,r=new Qt(new Float32Array(s.length*c*3),3);let d=Ha.get(o);if(d)h.setIndex(d.index);else{const z=[],T=new Qt(new Float32Array(s.length*c*2),2);for(const{x:A,id:S}of s)for(let R=0;R<=f;R++)T.setXY(S*c+R,A,R/f);for(let A=0;A<n.length;A+=2)for(let S=0;S<f;S++){const R=n[A]*c+S,b=n[A+1]*c+S;z.push(R,b,b+1,R,b+1,R+1)}h.setIndex(z),d={uv:T,index:h.index,profile:wc(s,f)},Ha.set(o,d)}h.setAttribute("position",r),h.setAttribute("uv",d.uv);const p=new jt({side:_o,uniforms:{open:{value:0}},vertexShader:`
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
   }`}),x=new ro(h,p);x.name="Inner lip and tongue",x.frustumCulled=!1,t.add(x);const{along:u,roll:g,wall:m,fold:y,width:w,height:k}=d.profile;return(z,T)=>{const A=T.m.elements;a(z,T),e(z,T),i(z,T);const S=z.jaw;p.uniforms.open.value=S;const R=.004+.046*S,b=.004*ao(.51,.19,S);for(const{id:M,top:v,base:_}of s){const E=v*3,P=_*3,F=w[M],N=S*F,U=l[E],X=l[E+1],B=l[E+2],D=l[P],O=l[P+1],H=l[P+2];for(let te=0,J=M*c;te<c;te++,J++){const ie=u[te],ne=1-ie,oe=F*(g[te]-R*m[te]),ee=-F*(b*y[te]*m[te])-N*k[J];r.setXYZ(J,U*ne+D*ie+A[8]*oe+A[4]*ee,X*ne+O*ie+A[9]*oe+A[5]*ee,B*ne+H*ie+A[10]*oe+A[6]*ee)}}r.needsUpdate=!0}}const Ri=(t,o)=>Math.abs(t)-.218-.174*(o-.648);function Li(t,o,s,n){const a=(i,l,h)=>Vo.smoothstep(h,i,l),e=Math.abs(t)-.142-.475*(o-.606)+.003*Math.sin(121*o+27*t);return a(-.031,-.007,e)*(1-a(.006,.022,e))*a(.557,.603,o)*(1-a(.664,.704,o))*a(.65,.703,s)*a(.015,.39,n)*(1-a(.751,.783,s))}function _i(t,o,s,n,a){const e=(i,l,h)=>Vo.smoothstep(h,i,l);return e(-.037,-.011,t)*(1-e(.003,.016,t))*e(.536,.58,o)*(1-e(.646,.71,o))*e(.637,.684,s)*e(-.19,.35,n)*(1-e(.2,.64,a))}function vc(t,o){const{min:s,max:n,abs:a,ceil:e,floor:i,exp:l}=Math,h=(m,y,w)=>Vo.smoothstep(m,y,w),f=new Float32Array(2*o.count),c=384,r=new Float32Array(o.count),d=new Float32Array(o.count),p=o.array,x=new Float32Array(2*c*c).fill(2),u=new Float32Array(2*c*c);for(let m=0;m<o.count;m++)r[m]=(a(o.getX(m))-.23*(o.getZ(m)-.7)-.052)*c/.238,d[m]=(o.getY(m)-.507)*c/.257;const g=t.index.array;for(let m=0;m<g.length;m+=3){const y=g[m],w=g[m+1],k=g[m+2];if(d[y]<-32||p[3*y+2]<.42)continue;const z=p[3*y]<0?c*c:0,T=r[w]-r[y],A=d[w]-d[y],S=r[k]-r[y],R=d[k]-d[y],b=T*R-A*S;if(a(b)<1e-8)continue;const M=n(0,e(s(r[y],r[w],r[k]))),v=s(c-1,i(n(r[y],r[w],r[k]))),_=s(c-1,i(n(d[y],d[w],d[k])));for(let E=n(0,e(s(d[y],d[w],d[k])));E<=_;E++)for(let P=M;P<=v;P++){const F=((P-r[y])*R-(E-d[y])*S)/b,N=(T*(E-d[y])-A*(P-r[y]))/b;if(F<0||N<0||F+N>1)continue;const U=p[3*y+2]*(1-F-N)+p[3*w+2]*F+p[3*k+2]*N,X=z+E*c+P;x[X]=s(x[X],U),u[X]=n(u[X],U)}}for(let m=0;m<o.count;m++){if(r[m]<4||r[m]>c-5||d[m]<4||d[m]>c-5||o.getZ(m)<.55)continue;const y=(p[3*m]<0?c*c:0)+Math.round(d[m])*c+Math.round(r[m]);let w=0,k=0,z=0;for(let S=-4;S<=4;S+=2)for(let R=-4;R<=4;R+=2){const b=y+S*c+R,M=u[b]-x[b];if(M<.001)continue;const v=1/(1+.21*(S*S+R*R));k+=v*h((o.getZ(m)-x[b])/M,.21,.89),w+=v*M,z+=v}if(!z)continue;const T=w/z,A=h(o.getY(m),.531,.582)*h(a(o.getX(m)),.087,.145);f[2*m]=A*k/z*(1-h(T,.057,.105)),f[2*m+1]=A*l(-T*34)}return t.setAttribute("auricle",new Qt(f,2)),f}function bc(t){const{position:o}=t.attributes,s=t.index.array,{abs:n,round:a}=Math,e=new Map,i=new Int32Array(o.count).fill(-1),l=(r,d,p)=>Vo.smoothstep(p,r,d);for(let r=0;r<o.count;r++){const d=o.getX(r),p=n(d),x=o.getY(r),u=o.getZ(r);if(p<.065||x<.39||x>.785||u<.45||u>.92)continue;const g=a(d*1e5)+","+a(x*1e5)+","+a(u*1e5),m=e.get(g);if(m){m.clones.push(r),i[r]=m.id;continue}const y=x+.27*(p-.19)-.12*(u-.689),w=l(.462,.527,x)*(1-l(.556,.603,y)),k=l(.125,.177,p)*l(.583,.645,u)*(1-l(.702,.782,u)),z=l(.626,.69,x)*l(.099,.155,p);e.set(g,{id:r,clones:[r],weight:w*k+.37*z,edges:new Set}),i[r]=r}const h=new Map;for(const r of e.values())r.weight>0&&h.set(r.id,r);for(let r=0;r<s.length;r++){const d=h.get(i[s[r]]);if(d)for(let p=0;p<3;p++){const x=i[s[r-r%3+p]];x>=0&&x!==d.id&&d.edges.add(x*3)}}const f=o.array,c=new Float32Array(f.length);for(let r=0;r<34;r++){for(const{id:d,edges:p,weight:x}of h.values()){const u=d*3;let g=0,m=0,y=0;for(const z of p)g+=f[z],m+=f[z+1],y+=f[z+2];const w=.61*x,k=w/p.size;c[u]=(1-w)*f[u]+k*g,c[u+1]=(1-w)*f[u+1]+k*m,c[u+2]=(1-w)*f[u+2]+k*y}for(const{id:d}of h.values()){const p=d*3;f[p]=c[p],f[p+1]=c[p+1],f[p+2]=c[p+2]}}for(const{id:r,clones:d}of h.values())for(const p of d)p!==r&&o.copyAt(p,o,r)}function Js(t,o,s=!1){const n=o.length;let a=0;for(const d of o)a+=d.ring.length;const e=new Int32Array(a),i=new Int32Array(n),l=new Int32Array(n),h=new Int32Array(n),f=new Int32Array(n),c=new Float64Array(n),r=new Float32Array(t.length);o=[...o].sort((d,p)=>(d.ring.length!==6)-(p.ring.length!==6));for(let d=0,p=0;d<n;d++){const x=o[d].ring;e.set(x,p),i[d]=p+=x.length}return d=>{let p=0,x=0;for(let m=0;m<n;m++){const y=o[m];if(!y.mix)continue;const w=m?i[m-1]:0;l[p]=w,i[m]-w===6&&x++,h[p]=y.k,c[p]=y.mix/(i[m]-w),f[p++]=i[m]}if(!p)return;let u=t,g=r;g.set(u);for(let m=0;m<d;m++){for(let w=0;w<x;w++){const k=h[w],z=u[k],T=u[k+1],A=u[k+2],S=l[w],R=e[S],b=e[S+1],M=e[S+2],v=e[S+3],_=e[S+4],E=e[S+5],P=u[R]-z+(u[b]-z)+(u[M]-z)+(u[v]-z)+(u[_]-z)+(u[E]-z),F=u[R+1]-T+(u[b+1]-T)+(u[M+1]-T)+(u[v+1]-T)+(u[_+1]-T)+(u[E+1]-T),N=u[R+2]-A+(u[b+2]-A)+(u[M+2]-A)+(u[v+2]-A)+(u[_+2]-A)+(u[E+2]-A),U=c[w];g[k]=z+(s?Math.fround(P*U):P*U),g[k+1]=T+(s?Math.fround(F*U):F*U),g[k+2]=A+(s?Math.fround(N*U):N*U)}for(let w=x;w<p;w++){const k=h[w],z=u[k],T=u[k+1],A=u[k+2];let S=0,R=0,b=0;for(let v=l[w],_=f[w];v<_;v++){const E=e[v];S+=u[E]-z,R+=u[E+1]-T,b+=u[E+2]-A}const M=c[w];g[k]=z+(s?Math.fround(S*M):S*M),g[k+1]=T+(s?Math.fround(R*M):R*M),g[k+2]=A+(s?Math.fround(b*M):b*M)}const y=u;u=g,g=y}u!==t&&t.set(u)}}const{abs:$o,min:kc}=Math,Qe=(t,o,s)=>Vo.smoothstep(s,t,o);function Mc(t){const{position:o,bindPoint:s}=t.attributes,n=o.count,a=t.index.array,e=new Map,i=new Int32Array(n),l=[],h=[];for(let y=0;y<n;y++){const w=s.getX(y),k=s.getY(y),z=s.getZ(y);if(k<-.189||k>.576||z<.174||z>.818)continue;const T=[w,k,z].map(A=>Math.round(A*1e5)).join();if(e.has(T))h.push(y*3,3*e.get(T));else{e.set(T,y);const A=Qe(.282,.473,z)*(1-Qe(.627,.789,z))*Qe(.006,.158,k)*(1-Qe(.452,.548,k)),S=Qe(.477,.639,z)*(1-Qe(.737,.795+.022*Qe(.028,.099,$o(w)),z))*Qe(.045,.122,k)*(1-Qe(.271,.425,k)),R=Qe(.508,.64,z)*(1-Qe(.707,.751,z))*Qe(-.041,.018,k)*(1-Qe(.082,.226,k))*Qe(.058,.12,$o(w)),b=Qe(.187,.242,$o(w))*Qe(.412,.489,z)*(1-Qe(.535,.619,z))*Qe(-.159,-.088,k)*(1-Qe(-.032,.051,k)),M=Qe(.566,.679,z)*(1-Qe(.741,.814,z))*Qe(-.128,-.06,k)*(1-Qe(.057,.152,k));l[y]={k:y*3,mix:0,back:A,front:S,bow:R,arm:b,low:M,x:w,neighbors:new Set}}i[y]=e.get(T)}for(let y=0;y<a.length;y++){const w=a[y],k=a[y%3===2?y-2:y+1],z=i[w]||w,T=i[k]||k;z!==T&&(l[z]?.neighbors.add(T*3),l[T]?.neighbors.add(z*3))}const f=l.filter(y=>y.back+y.front+y.bow+y.low+y.arm>.006&&y.neighbors.size>=3);for(const y of f)y.ring=Int32Array.from(y.neighbors);const c=o.array,r=l.filter(({k:y,ring:w})=>w&&s.array[y+1]<.154&&s.array[y+2]>.54),d=[],p=[],x=new Dt;for(let y=0;y<n;y++){const w=s.getX(y),k=s.getY(y),z=s.getZ(y),T=$o(w),A=Qe(.525,.697,z)*(1-Qe(.779,.839,z))*Qe(-.165,-.008,k)*(1-Qe(.217,.292+.16*T,k));A>1e-4&&p.push({k:3*y,weight:A,x:w})}const u=(y,w)=>Math.exp(-((y/w)**2));l.forEach(({k:y,x:w})=>{const k=s.array[y+1],z=s.array[y+2],T=Qe(.625,.744,z)*(1-Qe(.796,.879,z))*Qe(.104,.228,k)*(1-Qe(.335,.381,k));if(T<.001)return;const A=Math.hypot(w,z-.589),S=w/A,R=(z-.589)/A,b=k-.25*(.79-z)-.0055*Math.sin(28*w+17*z),M=b-.246-.019*S*S-.021*S,v=b-.156+.045*Math.sin(11*w-.09),_=Qe(.047,.154,$o(w)),E=.0071*u(M-.03,.033)-.0081*u(M,.016),P=.0084*u(M+.032,.028)-.0057*u(v,.014),F=T*(.33+.13*Math.sin(39*w)+.57*_);d.push({k:y,side:S,forward:R,rise:F*E,drop:F*P})});const g=Js(c,f,!0),m=Js(c,r,!0);return(y,w)=>{const k=Qe(.051,.95,$o(y.yaw)),z=Qe(.03,.32,y.pitch),T=y.sleep*y.lie,A=Qe(1.06,1.76,$o(y.yaw));for(const v of f){const E=(.27+.94*Qe(-.07,.14,v.x*Math.sign(y.yaw)))*k+1.21*T+.17*y.lie+.71*y.stretch+A*.61;v.mix=.58*kc(1,v.arm*.91*y.lie+v.back*E+(v.bow+.78*v.low)*y.stretch+v.front*(.64*k+z*.54+.87*T+.66*A))}g(34);const S=w.m.elements,R=.19+.58*z+.24*T+.19*y.lie-.34*y.chin;for(const{k:v,side:_,forward:E,rise:P,drop:F}of d){const N=Vo.clamp(R+_*y.yaw*.71,0,1.24)*(1-.87*Qe(.76,1.12,_*y.yaw)),U=P*(.07+.71*N)+F*(.76*N),X=U*_,B=U*E,D=-.34*U;c[v]+=S[0]*X+S[4]*D+S[8]*B,c[v+1]+=S[1]*X+S[5]*D+S[9]*B,c[v+2]+=S[2]*X+S[6]*D+S[10]*B}const b=Qe(.492,.939,y.pitch),M=Qe(.79,1.12,$o(y.yaw))*Qe(.17,.47,y.pitch);if(b+M>0){const v=x.copy(w.m).invert().elements;for(const{k:_,weight:E,x:P}of p){const F=c[_],N=c[_+1],U=c[_+2],X=v[0]*F+v[4]*N+v[8]*U+v[12],B=v[1]*F+v[5]*N+v[9]*U+v[13],D=v[2]*F+v[6]*N+v[10]*U+v[14],O=.242+2.16*X*X+.199*(D-.8)-y.jaw*.026,H=B-O,te=.5*(H+Math.sqrt(H*H+16e-5)),J=M*Qe(.021,.115,P*Math.sign(y.yaw)),ie=E*te*Math.max(b,J)*Qe(.653,.776,D)*(1-Qe(.143,.214,$o(X)))*(1-Qe(.892,1.013,D));c[_]-=S[4]*ie,c[_+1]-=S[5]*ie,c[_+2]-=S[6]*ie}if(b>0){for(const _ of r)_.mix=.54*_.low*b;m(12)}}for(let v=0;v<h.length;v+=2){const _=h[v],E=h[v+1];c[_]=c[E],c[_+1]=c[E+1],c[_+2]=c[E+2]}}}const{max:Dn,min:ea,exp:ds,sqrt:zc}=Math;function In(t,o,s){const n=ea(1,Dn(0,(s-t)/(o-t)));return n*n*(3-2*n)}function Ya(t){const{position:o,normal:s,coatSite:n,bindPoint:a}=t.attributes,e=o.array,i=s.array,l=new Float32Array(e.length),h=new Float32Array(e.length),f=[];for(let m=0;m<o.count;m++){const y=a.getY(m),w=a.getZ(m),z=(1-In(.17,.33,y)*In(.496,.746,w))*(1-In(-.12,-.39,y))*(1-In(-.395,-.494,w))*(1-In(.291,.412,y));n.getX(m)===0&&z>.001&&f.push({k:3*m,compliance:z})}const c=new at,r=new at;let d=null,p=0,x=-10,u=0;function g(m){const y=Dn(.001,ea(.16,m.time-p));if(p=m.time,!m.contact&&p-x>1.26){c.setScalar(0),r.setScalar(0),d=null;return}const w=m.contact?.current(),k=d?.current(),z=k&&w&&k.distanceToSquared(w)<.09&&d.rest.distanceToSquared(m.contact.rest)<.105;z?c.subVectors(w,k):c.setScalar(0),w?(d||(u=p-y),x=p,z?r.lerp(c.clone().multiplyScalar(.63/y).clampLength(0,1),1-ds(-y*23)):r.setScalar(0)):r.multiplyScalar(ds(-y*12)),d=m.contact;const T=1/Dn(1e-9,c.lengthSq()),S=(m.contact?.pressure??1)*(1-ds(-17*Dn(0,p-u)));for(const{k:R,compliance:b}of f){let M=0,v=0,_=0,E=0;if(w){const N=e[R]-w.x,U=e[R+1]-w.y,X=e[R+2]-w.z,B=ea(1,Dn(0,-(N*c.x+U*c.y+X*c.z)*T)),D=N+c.x*B,O=U+c.y*B,H=X+c.z*B,te=(D*D+O*O+H*H)*33;if(te<1){const J=i[R],ie=i[R+1],ne=i[R+2],oe=1/zc(J*J+ie*ie+ne*ne+1e-9);E=(1-te)**2*b*S*(1-.47*B);const ee=-(r.x*J+r.y*ie+r.z*ne)*oe,I=(.079*te-.025+.031*ee)*oe;M=E*(I*J+.031*r.x),v=E*(I*ie+.031*r.y),_=E*(I*ne+.031*r.z)}}const P=E>0?32:16,F=ds(-y*P);for(let N=R;N<R+3;N++){const U=N===R?M:N===R+1?v:_,X=l[N]-U,B=h[N]+P*X;l[N]=U+(X+y*B)*F,h[N]=(h[N]-y*P*B)*F,e[N]+=l[N]}}}return{press:g,delta:c,pull:r}}const{min:bs,max:Nn,floor:yn,exp:Tc}=Math,Ga=.003,eo=67,Ac=eo*eo,Sc=.35,nn=12,$a=Float32Array.from({length:2*nn+1},(t,o)=>Tc(-.5*((o-nn)/4.72)**2));function wn(t,o,s){const n=bs(1,Nn(0,(s-t)/(o-t)));return n*n*(3-2*n)}function Rc(t){const{position:o,bindPoint:s,coatSite:n}=t.attributes,a=o.array,e=t.index.array,i=new Dt,l=new Float32Array(a.length),h=new Float32Array(o.count),f=eo*(eo+2*nn),c=new Float32Array(f),r=new Float32Array(f),d=new Float32Array(f),p=new Float32Array(f),x=eo+2*nn,u=new Float32Array(Ac);function g(y,w,k,z,T,A,S,R,b){for(let M=A;M<=S;M++){const v=M*x;for(let _=R;_<=b;_++){const E=_*x+M+nn;let P=0,F=0;for(let N=0;N<$a.length;N++){const U=$a[N],X=v+_+N;P+=y[X]*U,F+=w[X]*U}T?k[_*eo+M]=P/Nn(.001,F):(k[E]=P,z[E]=F)}}}const m=[];for(const y of[-1,1]){const w=new Set,k=[],z=[];for(let T=0;T<e.length;T+=3){const A=e[T];if(!(s.getX(A)*y<-.012||s.getX(A)*y>.202||s.getY(A)<.345||s.getY(A)>.538||s.getZ(A)<.744))for(let S=T;S<T+3;S++)w.add(e[S]),k.push(e[S]*3)}for(const T of w){const A=y*s.getX(T),S=s.getY(T),R=n.getX(T)<0?wn(.003,.016,n.getY(T)):1,b=wn(.016,.047,A)*wn(.166,.128,A)*wn(.374,.41,S)*wn(.479,.444,S)*wn(.787,.848,s.getZ(T));b*R>0&&z.push({k:T*3,influence:b*R})}m.push({side:y,ids:Int32Array.from(w,T=>3*T),tri:Int32Array.from(k),move:z})}return y=>{const w=y.m.elements,k=i.copy(y.m).invert().elements;for(const{side:z,ids:T,tri:A,move:S}of m){for(const _ of T){const E=a[_],P=a[_+1],F=a[_+2];l[_]=z*(k[0]*E+k[4]*P+k[8]*F+k[12])/Ga,l[_+1]=(k[1]*E+k[5]*P+k[9]*F+k[13]-Sc)/Ga,l[_+2]=k[2]*E+k[6]*P+k[10]*F+k[14]}c.fill(0),r.fill(0),h.fill(0);for(let _=0;_<A.length;_+=3){const E=A[_],P=A[_+1],F=A[_+2],N=l[E],U=l[E+1],X=l[P]-N,B=l[P+1]-U,D=l[F]-N,O=l[F+1]-U,H=z*(X*O-D*B);H<=0||(h[E/3]+=H,h[P/3]+=H,h[F/3]+=H)}for(const _ of T){const E=l[_],P=l[_+1],F=l[_+2],N=yn(E),U=yn(P),X=E-N,B=P-U;if(N<0||U<0||N>=eo-1||U>=eo-1)continue;const D=h[_/3],O=N+U*x+nn,H=D*(1-X),te=D*X,J=H*(1-B),ie=te*(1-B),ne=H*B,oe=te*B;c[O]+=J*F,r[O]+=J,c[O+1]+=ie*F,r[O+1]+=ie,c[O+x]+=ne*F,r[O+x]+=ne,c[O+x+1]+=oe*F,r[O+x+1]+=oe}let R=eo,b=0,M=eo,v=0;for(const{k:_}of S){const E=yn(l[_]),P=yn(l[_+1]);E<0||P<0||E>=eo-1||P>=eo-1||(R=bs(R,E),b=Nn(b,E+1),M=bs(M,P),v=Nn(v,P+1))}g(c,r,d,p,!1,Nn(0,M-nn),bs(eo-1,v+nn),R,b),g(d,p,u,null,!0,R,b,M,v);for(const{k:_,influence:E}of S){const P=l[_],F=l[_+1],N=yn(P),U=yn(F),X=P-N,B=F-U,D=N+U*eo;if(N<0||U<0||N>=eo-1||U>=eo-1)continue;const O=(u[D]*(1-X)+u[D+1]*X)*(1-B)+(u[D+eo]*(1-X)+u[D+eo+1]*X)*B,H=.96*E*(O-l[_+2]);a[_]+=w[8]*H,a[_+1]+=w[9]*H,a[_+2]+=w[10]*H}}}}const{abs:Xa,exp:Ei,max:Jn,min:ta,sign:Lc}=Math,Gt=(t,o)=>Ei(-((t/o)**2));function zt(t,o,s){const n=ta(1,Jn(0,(s-t)/(o-t)));return n*n*(3-2*n)}function _c(t){const o=t.face={left:0,right:0,scent:0,reach:0,lift:0};let s=-1;return function(a,e){const{motion:i,contact:l}=t,h=l?.rest,f=h?zt(.601,.818,h.z)*zt(.241,.311,h.y)*zt(.546,.403,h.y)*(l.pressure??1):0,c=h?2*zt(-.064,.064,h.x)-1:0,r=Jn(i.inspect,e)*(1-t.sleep);r>.13&&s<0&&(s=t.time),r<.035&&(s=-1);const d=s<0?-2:t.time-s,p=r*(Gt(d-.179,.088)+.87*Gt(d-.477,.105)+.43*Gt(d-.974,.143)),x=t.hunt?.41+.41*t.hunt.wind+.32*t.hunt.stroke:0,u=Jn(x,t.attention*.37+.58*t.alert,.69*r+.36*p),g=t.pleasure*(1-t.annoy),m=.29*zt(.05,.38,t.lick)*zt(.88,.52,t.lick)+.35*g+.55*t.nudge+.42*t.chin+.22*t.blink*(1-t.sleep),y=(w,k,z)=>{o[w]+=(k-o[w])*(1-Ei(-z*a))};y("left",f*(1-c)*.5,f?19:9),y("right",f*(1+c)*.5,f?19:9),y("scent",p,24),y("reach",ta(1,u)*(1-t.annoy)*(1-t.sleep),u>o.reach?16:6),y("lift",ta(1,m),11)}}function Ec(t){const{position:o,bindPoint:s,coatSite:n}=t.attributes,a=[];for(let i=0;i<s.count;i++){const l=s.getX(i),h=s.getY(i),f=s.getZ(i),c=Xa(l);if(h<.268||h>.614||f<.655)continue;const d=(n.getX(i)<0?zt(.003,.022,Xa(n.getY(i))):1)*zt(.655,.792,f),p=1-.94*zt(.365,.44,h)*zt(.178,.117,c),x=d*p*Gt(h-.397,.06)*Gt(c-.125,.056),u=d*Gt(h-.529-.05*c,.032)*Gt(c-.089,.061),g=Gt(h-.382,.013)*Gt(c-.018,.014)*zt(.912,.949,f),m=d*p*zt(.001,.035,c)*Gt(c-.053,.051)*Gt(h-.355-.123*c,.036)*zt(.81,.916,f),y=d*Gt(h-.337,.021)*Gt(c-.05,.038)*zt(.814,.913,f),w=zt(.818,.924,f)*Gt(h-.351-.061*c,.032),k=w*Gt(c-.066,.033)*zt(.012,.055,c),z=w*Gt(c-.048,.04)*zt(.002,.028,c),T=d*p*Gt(c-.141,.063)*Gt(h-.372,.046),A=d*zt(.268,.298,h)*zt(.347,.317,h)*zt(.809,.905,f),S=d*zt(.905,.969,f)*zt(.35,.376,h)*zt(.434,.397,h),R=d*Gt(h-.474,.052)*Gt(c-.171,.038);x+u+g+m+y+R+k+z+T+A+S<.001||a.push({k:3*i,side:Lc(l),tip:S,chin:A,corner:k,pad:z,masseter:T,cheek:x,brow:u,nose:g,muzzle:m,lip:y,temple:R})}const e=o.array;return(i,l)=>{const h=l.m.elements,f=i.face,c=i.attention??0,r=f.reach+.091*i.breath-.23*i.sleep,d=f.scent+.35*i.breath+.35*i.jaw,p=i.maddie?zt(.4,.02,i.jaw):0,x=p*zt(.24,1,f.lift);for(const{k:u,side:g,tip:m,chin:y,corner:w,pad:k,masseter:z,cheek:T,brow:A,nose:S,muzzle:R,lip:b,temple:M}of a){const v=g<0?f.left:f.right,_=i.blink*(.32+.53*i.pleasure+.15*(i.soften??0))+.42*v,E=f.lift+.23*_+.063*i.breath,P=Jn(i.alert,c)*(.77+.23*g*i.gazeX)-.38*i.annoy-.23*i.gazeY,F=1-.74*Jn(i.jaw,f.scent)-.61*r,N=.0048*E+.0068*v-9e-4*F+8e-4*g*(1-i.jaw)-.0062*x-.0077*v*p,U=g*((-.0043*r+.004*E-.008*v)*R+.0034*i.jaw*b+(.0023*_-.014*v)*T+.00165*d*S-.0036*_*M+(.0017*F+.0028*E-.0048*v)*z+(.0016*F-.0022*r)*k),X=(.0073*E+.0061*v)*T+.0044*_*M+(.0048*P-.0055*_)*A+(.0067*E+.0023*r+.0033*v+.0026*i.jaw)*R+.0018*d*S+(.0038*E+.0022*v-.002*r)*b+N*w-.001*F*k-8e-4*m+.0047*y,B=(.0033*_+.0014*i.breath-.009*v)*T+(.009*r-.0038*E-.0032*v)*R+.0015*d*S+.0017*_*A-.0024*i.jaw*b+(.0014*F-.007*v)*z+.0012*F*k-.0035*w-.0061*m-.008*y;e[u]+=h[0]*U+h[4]*X+h[8]*B,e[u+1]+=h[1]*U+h[5]*X+h[9]*B,e[u+2]+=h[2]*U+h[6]*X+h[10]*B}}}const{PI:es,sin:an,cos:Fi,min:dn,max:uo,abs:Vn,sqrt:bn,atan2:Fc,hypot:Ii,exp:Ko}=Math,Pi=.248,Ci=.022,ji=.104,Di=(t=0)=>.202+.146*t,_s=.119,Ni=t=>.00307*(1-yt(.14,.944,t)),Pn=2*es,Ic=.061,Pc=.052,Hn=Fi(_s),Yn=an(_s);function yt(t,o,s){const n=uo(0,dn(1,(s-t)/(o-t)));return n*n*(3-2*n)}const go=(t,o,s)=>t+(o-t)*s,Oi=.0042,Gn=.8317,Ma=.0758,ts=.4715;function oa(t,o){const s=uo(-.6,t.gazeY),n=uo(t.alert,t.attention??0),a=o<0?t.face?.left:t.face?.right,e=(t.lie??0)*(.073+.052*(1-n))*(1-(t.track??0)*.78),l=(1-n)*(1-(t.track??0))*(1-(t.walk??0))*(.073*(t.sit??0)+.119*(t.lie??0))*(1+.145*o),h=(t.lids??0)*(1-.87*n)*(1-.9*(t.track??0)),f=e+.082*(1-n)+.046*s+.025*o*t.gazeX+.132*(a??0),c=t.soften??0,r=uo(0,.39-f-(1-f)*c),d=t.maddie?(.091+.038*s)*(1-.84*(t.track??0))*(1-.79*t.alert)*(1-.76*(t.walk??0))*(1-.42*n):0,p=f+dn(l+h+d,r);return t.blink>.97?1:dn(1,uo(0,p+(1-p)*t.blink*(1+.012*o)))}function na(t,o){const s=uo(0,1-((t+.748)/.52)**2)**2,n=uo(0,1-t*t);return bn(n)*(o?.0049*s+.0011*n:-66e-5*s)}const Bi=(t,o)=>(.003+.0102*yt(.16,.51,t))*(1-yt(.61,.9,t))*(1-.13*o);function Ui(t,o,s){const n=yt(.15,.43,t)*(1-yt(.5,.8,t));return .0052*yt(-.16,-.913,o)*yt(.58,.16,t)+(.0048+.0026*s)*n}function qi(t,o,s,n=0,a=!1){const e=uo(0,1-t*t),i=Ko(-((t+.857)**2)*54),l=yt(.36,.018,o)*(.47-.53*n),h=yt(.016,.29,o)*(1-yt(.52,.86,o)),c=(.00808+58e-5*s-o*(.00447+22e-5*s)-57e-5*l-.00161*h)*t-.0014*e+96e-5*e*t-.00263*i*(1-o)*bn(e)+48e-5*e*an(6.3*t+s),r=1-o*.27*Vn(t)**4,d=yt(.41,.97,t),p=(.0306+.00501*l)*e**(.661-.105*d-.158*l)*(1-.083*t-.042*t*t-.03*i+.026*s+.035*d),x=Ko(-((t+.588)**2)*19),u=(.0256+.00197*l*(1-.66*d))*e**(.499+.192*o-.036*l*(1-.77*d))*(1+.082*t-.081*t*t-.135*i-.031*s-.065*x)+48e-5*e*an(6.7*t+.4*s),g=-n*e*(1-o)**1.42,m=c+.0038*g-u*(1-o**1.19)*r,y=c+.0067*g+p*(1-o**1.22)*r-.00417*h*e*t;if(a){const w=Bi(o,s)*t;return[m+(1-o)*(na(t,!1)+w),y+(1-o)*(na(t,!0)+w+Ui(o,n,s)*e)]}return[m,y]}function Wa(t,o,s,n,a){const{side:e,ca:i,sa:l,bx:h,by:f,bz:c,f:r,roll:d}=t,p=l>=0,x=.0388*i-Ni(o),u=qi(i,o,e,a)[p?1:0],g=Ko(-((i+.94)**2)*33),m=yt(.015,.54,-l)*(1-.69*o),y=Ko(-(((i+.58)/.44)**2)),w=p?18e-5:25e-5*(1+an(8.7*i+.52*e))+m*(76e-5+57e-5*y),k=(53e-5+.00235*g+w)*(1-o),z=go(x,h,r)-i*k*d,T=yt(.72,1,o),A=(p?.00131:93e-5)*l*T*(1-d*d)*(1-r)**4,S=69e-5*l*g*d*d*T*(1-yt(.84,1,o)),R=go(u,f,r)-l*k*d+A+S,b=z*z+R*R,M=Ii(z-x,R-u),v=bn(uo(1e-6,.0515**2-b))+.0034*uo(0,1-b/.0398**2)**2,_=go(.046+6e-4*i,c,r)+.002*l*(1-r),E=p?1:.64,F=.00149+.00244*yt(0,.0046,M)+.00112*g,N=v+F-_,U=.5*(N+bn(N*N+24e-6)),X=_+U*(1-yt(.45,1,r)),B=yt(-.5,.87,i),D=.009+.0027*B+9e-4*an(5.7*i+e),O=Ko(-(((M-D)/.0056)**2)),H=E*(.0034*Ko(-(((M-.0046)/.0048)**2))-.00125*O)*(p?1:.34+.36*B),te=p?(.0029+.0036*yt(.03,.83,l))*(.38+.62*yt(-1,-.23,i))*an(es*r):.0028*an(es*r),J=yt(.02,.54,-l),ie=x*x+u*u,ne=bn(.0515**2-ie)+.0034*uo(0,1-ie/.0398**2)**2+.00149+.00112*g,oe=r*(1-.75*(1-r)**2),ee=go(ne,c,oe),I=v+.00156-ee,j=ee+.5*(I+bn(I*I+38e-7)),q=go(v+F,j,yt(0,.0036,M));let G=go(v+F,X,yt(0,.015,M));G=go(G,q,J)+(1-yt(.43,.92,r))*H*.51+te+62e-5*l*T*(1-d)*Ko(-M/.009)-(.00242+.00176*g)*d*d;const W=Ko(-(((M-.0036)/.0049)**2)),he=Ko(-(((M-.012-.003*y)/.008)**2));G+=m*(1-d*d)*(.00197+.00154*y)*W;const de=(.0012+.0027*y)*he*(1-yt(.41,.86,r));G-=m*de*yt(91e-5,.0062,G-v),d===1&&(G=go(G,v+48e-5,T)),s[n]=e*(Ma+Hn*z+Yn*G),s[n+1]=ts+R,s[n+2]=Gn-.0018*e+Hn*G-Yn*z}function Cc(t){const{position:o,bindPoint:s,coatSite:n}=t.attributes,a=[],e=l=>uo(0,1-l*l)**2;for(let l=0;l<s.count;l++){const h=s.getX(l),f=Vn(h),c=s.getY(l),r=s.getZ(l);if(c<.36||c>.61||r<.747||f>.213)continue;const d=n.getX(l)<0?yt(.002,.016,n.getY(l)):1,p=n.getX(l)<0?Oi*(1-yt(.006,.028,n.getY(l))):0,x=e((f-.139)/.068)*e((c-.476)/.057)*yt(.101,.128,f),u=e((f-.032)/.046)*e((c-.464)/.065),g=e((f-.096)/.084)*e((c-.512-.061*f)/.033),m=e((f-.105)/.093)*e((c-.543)/.052),y=e((f-.102)/.068)*e((c-.43)/.044),w=d*yt(.747,.829,r),k=p+w*(-.018*x+.012*u+.001*g-.01*m+.001*y);(k||y||g)&&a.push(3*l,k,w*g,w*y,h<0?-1:1)}const i=o.array;return(l,h)=>{const f=l.blink,c=l.gazeY;for(let r=0;r<a.length;r+=5){const d=a[r],p=a[r+2],x=a[r+3],g=a[r+4]*l.gazeX,m=-(.0028*f+.0027*c-.0017*g)*p+.0049*f*x,y=a[r+1]+.0015*c*p+.0035*f*x;i[d]+=h[4]*m+h[8]*y,i[d+1]+=h[5]*m+h[9]*y,i[d+2]+=h[6]*m+h[10]*y}}}function jc(t){const o=t.attributes.position,s=o.count,n=Array.from(o.array);let a=t.index.array;const e=[],i=[],l=[],h=new Map,f=[];for(let u=0;u<s;u++){const g=[o.getX(u),o.getY(u),o.getZ(u)].map(m=>Math.round(m*1e5)).join();h.has(g)||h.set(g,u),f[u]=h.get(g)}for(const u of[-1,1]){const g=[];for(let M=0;M<s;M++){const v=o.getX(M)*u-Ma,_=o.getZ(M)-Gn+.0018*u,E=Hn*v-Yn*_,P=o.getY(M)-ts,F=Yn*v+Hn*_,N=E/Ic,U=(P-E*.111)/Pc;g.push({x:E,y:P,z:F,u:N,v:U,a:(Fc(U,N)+Pn)%Pn,inside:N*N+U*U<1&&o.getZ(M)>.756})}const m=[],y=new Map,w=(M,v)=>{const _=f[M],E=f[v];y.delete(E*s+_)||y.set(_*s+E,_)};for(let M=0;M<a.length;M+=3){const v=a[M],_=a[M+1],E=a[M+2];if(v>=s||_>=s||E>=s||!(g[v].inside||g[_].inside||g[E].inside)){m.push(v,_,E);continue}w(v,_),w(_,E),w(E,v)}const k=Array.from(y.values()).sort((M,v)=>g[M].a-g[v].a);if(k.length<12||new Set(k).size!==k.length)throw Error("Unexpected orbital boundary");l.push(...k);const T=Array.from({length:168},(M,v)=>Pn*v/168).filter(M=>k.every(v=>Vn(M-g[v].a)>.006||M===0||M===es));T.push(...k.map(M=>g[M].a));for(const M of[...T])M>0&&M!==es&&!T.some(v=>Vn(v-(Pn-M))<1e-8)&&T.push(Pn-M);T.sort((M,v)=>M-v);const A=4,S=21+A,R=[];for(const M of T){let v=k.findIndex(ie=>g[ie].a>=M);v<0&&(v=0);const _=k[(v+k.length-1)%k.length],E=k[v],P=g[_],F=g[E],N=Fi(M),U=an(M),X=P.u*U-P.v*N,B=F.u*U-F.v*N,D=uo(0,dn(1,X/(X-B))),O=go(P.x,F.x,D),H=go(P.y,F.y,D),te=go(P.z,F.z,D),J=[];for(let ie=0;ie<S;ie++){const ne=uo(0,ie-A)/(S-A),oe=.44*ne+.56*ne*ne,ee=uo(0,1-ie/A),I={side:u,ca:N,sa:U,bx:O,by:H,bz:te,f:oe,roll:ee},j=n.length/3;Wa(I,0,n,3*j),e.push(I),J.push(j);const q=J[dn(ie,A)]*3,G=Ii(n[j*3]-n[q],n[j*3+1]-n[q+1],n[j*3+2]-n[q+2]);i.push(oe-1-ee,G+1e-4)}R.push(J)}const b=(M,v,_)=>u>0?m.push(M,v,_):m.push(M,_,v);for(let M=0;M<R.length;M++){const v=R[M],_=R[(M+1)%R.length];for(let E=0;E<S-1;E++)b(v[E],v[E+1],_[E]),b(v[E+1],_[E+1],_[E])}for(let M=0;M<k.length;M++){const v=k[M],_=k[(M+1)%k.length],E=T.indexOf(g[v].a),F=(T.indexOf(g[_].a)-E+R.length)%R.length,N=S-1;for(let U=0;U<F;U++){const X=R[(E+U)%R.length],B=R[(E+U+1)%R.length];b(X[N],U<F/2?v:_,B[N]),U===Math.ceil(F/2)-1&&b(v,_,B[N])}}a=m}for(const[u,g]of Object.entries(t.attributes)){const m=g.itemSize,y=new Float32Array(n.length/3*m);y.set(u==="position"?n:g.array),t.setAttribute(u,new Qt(y,m))}t.setIndex(a),t.computeVertexNormals();let c,r,d,p;const x=[-1,0,1].map(u=>Array.from({length:17},(g,m)=>{const y=new Float32Array(e.length*3);for(let w=0;w<e.length;w++)Wa(e[w],m/16,y,3*w,u);return y}));return{start:s,paint:u=>{u.set(i,2*s);for(const g of l)u[2*g+1]=.035},pose(u,g){const m=t.attributes.position.array,y=g.m.elements;if(u.maddie&&!p){p=new Float32Array(e.length*3);for(let w=0;w<e.length;w++){const{ca:k,sa:z,f:T}=e[w],A=1-yt(.02,.54,T);p[3*w]=na(k,z>=0)*A,p[3*w+1]=k*A,p[3*w+2]=z<0?0:(1-k*k)*A}}for(let w of[-1,1]){const k=oa(u,w)*16,z=dn(15,Math.floor(k)),T=k-z,A=u.maddie?1-k/16:0,S=A?Bi(k/16,w):0,R=A?Ui(k/16,u.gazeY,w):0,b=dn(1,Vn(u.gazeY)),M=u.gazeY<0?0:2,v=x[1][z],_=x[1][z+1],E=x[M][z],P=x[M][z+1],F=N=>go(go(v[N],_[N],T),go(E[N],P[N],T),b);for(let N=0;N<e.length;N++){if(e[N].side!==w)continue;const U=N*3,X=U+3*s;let B=F(U),D=F(U+1),O=F(U+2);if(A){const H=A*(p[U]+S*p[U+1]+R*p[U+2]),te=-27*H*(D-ts+.5*H);B+=w*Yn*te,D+=H,O+=Hn*te}m[X]=y[0]*B+y[4]*D+y[8]*O+y[12],m[X+1]=y[1]*B+y[5]*D+y[9]*O+y[13],m[X+2]=y[2]*B+y[6]*D+y[10]*O+y[14]}}c??=Ec(t),c(u,g),r??=Rc(t),r(g),u.maddie&&(d??=Cc(t),d(u,y))}}}const{abs:Wo,min:$n,max:Ct}=Math;function V(t,o,s){const n=Ct(0,$n(1,(s-t)/(o-t)));return n*n*(3-2*n)}const tn=(t,o,s)=>t+(o-t)*s;function Dc(t){const[,o,s,n]=t.bones,a=o.pos,e=s.pos,i=n.pos.clone(),l=n.m.elements;i.x+=l[8]*.068,i.z+=l[10]*.068;function h(r,d,p,x){const u=d.x-r.x,g=d.z-r.z,m=1/Ct(1e-4,u*u+g*g);return(y,w)=>{const k=y-r.x,z=w-r.z,T=Ct(0,$n(1,(k*u+z*g)*m)),A=(k-u*T)**2+(z-g*T)**2,S=Ct(0,1-A/(p*p));return-.763+(tn(r.y,d.y,T)+x+.763)*S}}const f=h(e,i,.172,.139);if(!t.fore)return f;const c=h(a,e,.19,.152);return(r,d)=>Ct(c(r,d),f(r,d))}function Ka(t){const[o,,s]=t.bones;return V(.448,.216,o.pos.y-s.pos.y)*V(-.412,-.654,s.pos.y)}function Za(t){return V(.187,.068,Wo(t.x))*V(-.539,-.424,t.y)}function Nc(t,o){const{position:s,bindPoint:n,coatSite:a}=t.attributes,e=s.array,i=[],l=[],h=[],f=[],c=[[],[]],r=[[],[]],d=[[],[]],p=[],x=[],u=[[],[]];for(let m=0;m<s.count;m++){const y=n.getX(m),w=n.getY(m),k=n.getZ(m),z=y>0?1:-1,T=3*m,A=Wo(y),S=V(-.491,-.584,w)*V(.419,.542,k);S&&x.push({k:T,pad:S});const R=V(.059,-.092,w)*V(-.586,-.498,w)*V(.253,.382,k)*V(.009,.086,A);if(R){const Z=(.083-w)/.618,Q=.47-.031*V(.083,-.22,w)+.049*V(-.22,-.535,w),me=k-Q,ge=2*(.51-Math.sqrt((.5-Z)**2+.01));d[z>0?1:0].push({k:T,arm:R,u:Z,progress:Z+.234*(1-Z)**2,rounded:ge,depth:me,lateral:y-z*.138})}const b=V(.143,-.093,w)*V(-.318,-.215,w)*V(.303,.517,k)*V(.744,.601,k),M=V(.027,-.14,w)*V(-.312,-.217,w)*V(.082,.241,k)*V(.489,.394,k)*V(.124,.035,A),v=V(.142,-.011,w)*V(-.336,-.226,w)*V(-.041,.146,k)*V(.452,.318,k)*V(.004,.074,A);b+v+M>0&&p.push({k:T,side:z,z:k,keel:b,underarm:v,armpit:M,sag:V(.103,.007,A),center:V(.198,.018,A)});const _=V(-.05,.119,w)*V(.445,.334,w)*V(.096,.236,k)*V(.57,.41,k)*V(.013,.103,A);_&&c[z>0?1:0].push({k:T,blade:_,dorsal:V(.12,.324,w),offset:k-.46+.42*w});const E=V(.241,.376,k)*V(.792,.68,k)*V(.248,.115,w)*V(-.583,-.478,w);if(E){const Z=V(.083,.24,A),Q=V(-.026,-.233,w)*V(-.5,-.295,w)*V(.024,.098,A),me=V(-.272,-.395,w)*V(-.554,-.449,w)*V(.017,.076,A),ge=V(-.091,-.244,w)*V(-.432,-.277,w)*V(.431,.537,k)*V(.026,.104,A),re=V(.12,.018,Wo(k-.371-.15*w))*V(.182,.031,w)*V(-.323,-.194,w)*Z,le=V(.34,.547,k),ve=V(.025,.123,A)*V(.209,.064,w)*V(-.237,-.11,w),ke=V(.507,.616,k)*V(.231,.057,w)*V(-.326,-.167,w),Fe=ke*V(.107,.003,Wo(A-.142-.458*w)),Ie=ke*V(.109,.005,Wo(A-.202-.148*w)),Me=Z*V(.454,.556,k)*V(.171,.01,w)*V(-.399,-.135,w),Ge=ke*V(.139,.018,A),Le=le*V(.238,-.081,w)*V(-.254,-.137,w)*V(.228,.042,A),ye=le*V(.014,.11,w)*V(.243,.145,w)*V(.218,.071,A);u[z>0?1:0].push({k:T,sleeve:E,outer:Z,elbow:Q,tendon:me,extensor:ge,seam:re,bib:Le,throat:ye,shoulder:ve,furrow:Fe,shoulderCap:Ie,outerArm:Me,breast:Ge,front:le})}const P=V(.16,-.097,w)*V(-.449,-.292,w)*V(-.472,-.306,k)*V(.663,.495,k);if(P){const Z=V(-.26,.417,k),Q=V(.008,.114,A),me=V(.092,.032,A)*V(.088,-.092,k),ge=V(.12,.201,A),re=V(-.28,-.188,w)*V(.024,-.104,w);r[z>0?1:0].push({k:T,y:w,z:k,forward:Z,center:Q,medial:me,flank:ge,belly:re,compress:P})}const F=V(-.173,.026,w)*V(.296,.135,w)*V(.36,.655,k),N=V(.193,.396,w)*V(.543,.367,w)*V(-.126,.589,k)*V(.742,.566,k),U=V(-.067,-.195,w)*V(-.272,-.213,w)*V(.029,-.139,k)*V(-.263,-.167,k);if(F+N+U>0&&f.push({k:T,tuck:F,scruff:N,groin:U}),w<-.375&&w>-.656&&k<-.27&&k>-.55){const Z=V(-.375,-.449,w)*V(-.619,-.548,w-.174*(k+.405)),Q=Ct(0,$n(1,(-.438-w)/.227)),me=k+.466-.052*Q*Q;l.push({k:T,side:z,blend:Z,u:Q,depth:me})}if(w<-.464||w>.325||k>.727||k<-.555)continue;const X=V(.325,.224,w)*V(-.555,-.455,k)*V(.727,.59,k)*(1-a.getX(m)),B=X*V(-.072,.147,w)*V(.149,-.266,k),D=X*V(-.051,.133,w)*V(-.447,-.232,k)*V(.13,-.154,k),H=V(.047,.138,w)*V(-.495,-.31,k)*(.048*V(.051,.301,w)*V(.149,-.224,k)-.59*(.158*B+.055*D)),te=V(.079,.256,w)*V(-.466,-.276,k)*V(.067,-.144,k),J=X*V(.003,.022,A)*V(.105,.071,A)*V(-.325,-.218,w)*V(-.075,-.168,w)*V(-.175,-.291,k),ie=X*V(-.299,-.435,k)*V(.134,-.06,w)*V(-.257,-.125,w),ne=X*V(-.21,-.436,k)*V(.127,-.115,w)*V(-.394,-.226,w),oe=X*V(-.297,-.103,w)*V(.199,.05,w)*V(.045,-.209,k),ee=X*V(.15,-.133,k)*V(-.432,-.252,k)*V(-.235,-.046,w)*V(.239,.14,w),I=V(.045,.174,A),j=V(-.453,-.365,w)*V(.235,.031,w)*V(-.064,-.234,k)*V(.011,.082,A+V(-.19,-.279,w)*.07);if(j>0){const Z=V(-.192,-.443,w),Q=V(.037,-.21,w)*(1-Z),me=I*V(.12,-.061,w)*V(-.419,-.248,w)*V(-.49,-.302,k)*V(-.115,-.255,k);h.push({k:T,side:z,x:y,y:w,z:k,leg:j*(1-a.getX(m)),shin:Z,knee:Q,glute:me})}const q=X*V(.015,-.098,w)*V(-.34,-.208,w),G=q*V(.184,.335,k),W=V(.141,-.044,w)*V(-.193,-.105,w)*V(.354,.489,k)*V(.768,.61,k),he=V(.021,-.098,w)*V(-.319,-.184,w)*V(.22,.414,k)*V(.648,.559,k)*V(.027,.144,A),de=q*V(.186,.012,k),ue=X*V(.041,.225,w)*V(.04,-.284,k),fe=V(-.239,-.506,k),pe=X*V(-.303,-.223,w)*V(.091,-.114,w)*V(-.322,-.133,k)*V(.213,.045,k)*V(.133,.202,A),se=X*V(.153,.01,w)*V(-.365,-.217,w)*V(-.56,-.329,k)*V(.143,-.024,k)*V(.01,.07,A),C=X*V(.079,-.07,w)*V(-.25,-.168,w)*V(.097,.253,k)*V(.493,.315,k)*V(.062,.147,A),ae=X*V(.114,-.066,w)*V(-.233,-.156,w)*V(.319,.492,k)*V(.741,.618,k)*V(.042,.147,A),$=X*V(.115,-.036,w)*V(-.252,-.089,w)*V(.437,.633,k);B+ne+oe+de+G+W+he+ee+J+ie+D+ue+pe+$+se+C+ae>0&&i.push({k:T,side:z,outer:I,ridge:H,curve:te,crest:B,roll:oe,flank:de,bib:W,hollow:he,breast:G,seat:ne,barrel:ee,medial:J,rump:ie,loin:D,cap:ue,fold:pe,apron:$,slope:fe,shelf:ae,axilla:C,waist:se,bindZ:k})}function g(m){const y=V(.14,.99,m.stretch);if(y)for(const{k:E,tuck:P,scruff:F,groin:N}of f)e[E+1]+=y*(.107*P+.091*F+.064*N),e[E+2]-=y*(.127*F-.025*P);const w=V(.014,.42,m.crouch)*V(.63,.079,m.stretch+m.lie),k=V(.435,.011,m.lie+m.stretch+m.motion.waking)*(1-w);if(m.walk>.001||k)for(let E=0;E<2;E++){const{foot:P,bones:F,side:N}=o[2*E],U=2*V(-.34,.35,P.pos.z-F[0].pos.z-.067)-1,X=V(.109,.008,P.pos.y-P.p.y),B=k*(.48+.23*N*m.motion.weight);for(const{k:D,blade:O,dorsal:H,offset:te}of c[E]){const J=V(.16,.009,Wo(te+.059*U)),ie=O*m.walk;e[D]+=N*O*(m.walk*(.008+.012*X)+B*.018)*J,e[D+1]+=H*(ie*((.012+.023*X)*J-.009*(1-X))+O*B*.017*J),e[D+2]-=ie*H*U*.019}}const z=Ct(m.walk,V(.23,1.22,m.motion.gait)*V(.39,.073,m.sit+m.lie+m.stretch));if(z>.001)for(let E=0;E<2;E++){const P=o[2*E].bones[1].pos,F=o[2*E+1].bones[1].pos,N=V(.896,.302,P.z-F.z),U=V(.465,.215,P.z),X=V(-.167,-.04,F.y)*V(-.412,-.212,F.z);for(const{k:B,y:D,z:O,forward:H,center:te,medial:J,flank:ie,belly:ne,compress:oe}of r[E]){const ee=z*oe*Ct(J,.87*N,.94*X*(1-H),.89*U*H),I=tn(-.113,tn(F.z+.28,P.z-.439,H),1-J),j=tn(.023,tn(F.y+.199,P.y+.22,H),1-J);e[B]+=(E?1:-1)*ee*te*(.029+.013*J-.012*ie+.036*H*(1-ie)),e[B+1]+=ee*(D+.025+.51*j+.043*ne*(1-ie)-e[B+1]),e[B+2]+=ee*(O+I*.61-e[B+2])}}const T=V(.145,.264,o[2].bones[2].pos.x-o[0].bones[2].pos.x);if(k)for(let E=0;E<2;E++){const{bones:P,foot:F,side:N}=o[2*E],U=V(.115,.009,F.pos.y-F.p.y),X=V(.003,.033,N*(P[1].pos.x-P[2].pos.x)),B=V(.021,.125,(P[0].pos.z+P[2].pos.z)*.5-P[1].pos.z),D=2*V(-.231,.242,F.pos.z-P[0].pos.z-.068)-1,O=V(.079,.814,m.sit),H=(1-z)*T,te=D*z,J=N*m.motion.weight,ie=1-U;for(const{k:ne,sleeve:oe,outer:ee,elbow:I,tendon:j,extensor:q,seam:G,bib:W,throat:he,shoulder:de,furrow:ue,shoulderCap:fe,outerArm:pe,breast:se,front:C}of u[E]){const ae=oe*k;e[ne]+=N*ae*(-H*(.011+.011*X*U+.013*ee)*I+.004*T*j-.026*G-.006*ee*de-(.017-.004*J)*pe),e[ne+1]+=ae*(-W*(.005+.003*O)+.014*se+de*(.021*ie+.012*D-.011*U)),e[ne+2]+=ae*(fe*(.013+.025*te+.021*ie)-(.032-.008*ie)*ue-.021*se),e[ne+2]+=ae*(-.014*W-.006*he+.018*j*(1-C)+.021*q*B)}}const A=Ct(w,.76*V(.06,.5,m.motion.waking)),S=V(.08,.65,m.stretch);if(A||S)for(let E=0;E<2;E++){const P=o[2*E].bones,F=P[0].pos,N=P[1].pos,U=P[2].pos,X=U.x-F.x,B=U.y-F.y,D=U.z-F.z,O=Ct(.001,Math.hypot(B,D)),H=Ct(A,.398*S*V(.026,.195,D))*V(.659,.428,O);if(H<=0)continue;const te=o[2*E].side*.068*V(.304,.09,N.z);for(const{k:J,arm:ie,u:ne,progress:oe,rounded:ee,depth:I,lateral:j}of d[E]){const q=ie*H,G=F.x+X*ne+(N.x-F.x-.5*X+te)*ee+j,W=F.z+D*oe+(N.z-F.z-.5*D)*ee-1.19*I*B/O,he=F.y+B*oe+(N.y-F.y-.5*B)*ee+1.19*I*D/O;e[J]+=q*(G-e[J]),e[J+1]+=q*(he-e[J+1]),e[J+2]+=q*(W-e[J+2])}}const R=V(.298,.576,o[2].foot.pos.x-o[0].foot.pos.x),b=Ct(Za(o[0].bones[2].pos),Za(o[2].bones[2].pos)),M=V(.012,-.149,$n(-o[0].foot.pos.x,o[2].foot.pos.x)),v=(.26+.74*R)*(1-b)*(1-M),_=Ct(M,V(.326,.118,$n(o[0].bones[1].pos.z,o[2].bones[1].pos.z)));if(w||m.sit)for(const{k:E,side:P,z:F,keel:N,underarm:U,armpit:X,sag:B,center:D}of p){const O=o[P>0?2:0].bones[1].pos,H=V(.55,.403,O.z)*V(.13,.89,m.sit);e[E]-=P*U*w*.007;const te=.031+(.061-.108*B)*v-(.054+.076*R-.082*b)*D,J=.027*D+R*(.041*D-.021)-.036*v*(1-B);e[E+1]+=w*(.023*U+.068*X*_+te*N),e[E+2]+=w*(J*N+U*(F*Ct(.31,O.z/.479)-e[E+2])),e[E+2]+=U*H*(O.z-.228-.039*k+.433*F-e[E+2])}}return m=>{g(m);const y=m.sit+m.lie,w=V(.013,.62,m.motion.waking);if(y+w<.001)return;const k=w*V(.22,.607,m.motion.reach),z=V(.14,.98,y),T=V(.15,.97,m.lie),A=T*V(.84,.998,m.sleep);if(A)for(const{k:_,pad:E}of x)e[_+1]-=.0012*A*E*V(-.69,-.62,e[_+1])*V(.158,.079,Wo(e[_]));const S=V(.59,.996,y),R=S*V(.11,.88,m.sit),b=R&&[R*Ka(o[1]),R*Ka(o[3])];for(const{k:_,side:E,x:P,y:F,z:N,leg:U,shin:X,knee:B,glute:D}of h){const[O,H,te]=o[E>0?3:1].bones,J=U*z,ie=O.pos,ne=H.pos,oe=te.pos,ee=N+.3+.167*X,I=P-E*.143,j=R*B*V(-.198,-.32,N),q=j*Ct(0,ne.z-oe.z-.221),G=ie.x*(1-X-B)+ne.x*B-E*.035*j+oe.x*X+I+.009*E*D,W=ie.y+.662*F+.064+.051*B+.159*ee,he=ie.z*(1-B-X)+ne.z*B-q+oe.z*X+ee-(.084+.053*T)*B;e[_]+=J*(G-e[_]),e[_+1]+=J*(tn(W,oe.y+.88*(F+.439),X)-e[_+1]),e[_+2]+=J*(he-e[_+2])}for(const{k:_,side:E,blend:P,u:F,depth:N}of l){const[,,U,X]=o[E>0?3:1].bones,B=U.pos,D=X.pos,O=z*P,H=tn(B.y,D.y,F)+N*1.08-.008,te=tn(B.z,D.z,F);e[_+1]+=(H-e[_+1])*O,e[_+2]+=(te-e[_+2])*O}const M=o.map(Dc),v=w*V(.132,.355,y)*V(.94,.651,y);for(const{k:_,side:E,outer:P,ridge:F,curve:N,crest:U,roll:X,flank:B,bib:D,hollow:O,breast:H,seat:te,barrel:J,medial:ie,rump:ne,loin:oe,cap:ee,fold:I,apron:j,slope:q,shelf:G,axilla:W,waist:he,bindZ:de}of i){const ue=e[_],fe=e[_+1],pe=e[_+2],se=E===1?2:0,C=o[se+1].bones[1].pos,ae=V(-.082,.073,pe-C.z-.56*(fe-C.y)),$=B*P*z*ae*V(.247,.082,pe-C.z),Z=z&&B?Ct(M[1](ue,pe),M[3](ue,pe)):0,Q=(T||w)&&H?Ct(M[0](ue,pe),M[2](ue,pe)):0,me=te*S,ge=o[se+1].bones[2].pos,re=V(.045,-.079,pe-ge.z);e[_]+=E*(P*X*z*.031-.018*$+.027*P*me+.023*J*P*z),e[_]+=z*ie*(E*(.049-.012*T)+.014*m.motion.settle-e[_]),e[_+1]+=.044*$+(.158*z-.031*T)*U-.02*X*S*P-me*(.043+.223*re),e[_+1]+=R*F,e[_+2]-=R*N*.054,e[_+1]+=oe*(.055*z-.035*T)-S*ne*re*(.145-.061*T),e[_+1]+=ee*(.012*z-.012*T-(.048*z+.057*T)*q),e[_+2]-=ee*.024*z*(1-q);const le=I*S*(.85+.15*m.motion.settle*E);e[_]+=E*le*(.038+.042*T),e[_+1]-=le*(.074+.083*T);const ve=he*v;e[_+2]+=ve*(de+.061-e[_+2]),e[_+1]+=ve*V(-.277,-.427,de)*.43*(n.array[_+1]+o[se+1].bones[0].pos.y-e[_+1]);const{ahead:ke=0,lift:Fe=0,release:Ie=0}=o[se].knead,Me=Ct(Fe,Ie);e[_+2]+=.65*(T+Me*.22)*W*(de+.043+.114*ke-e[_+2]);const Ge=o[se^2].knead.lift||0,Le=Ct(Fe,Ge*(1-P));e[_+1]+=Le*.063*j+.034*Fe*G,e[_]-=.009*E*Fe*G;const ye=T*j*P;e[_]-=E*ye*.023,e[_+2]-=ye*.024,e[_+1]-=T*(D*(.144-.08*m.sleep-.018*P)-(.022+.019*m.sleep)*O),e[_+1]+=.044*ye+.047*k*D+.048*ke*G;const ce=Q+.014*w+.032*ye+(.048*ke+.052*Fe)*G;if(e[_+1]+=z*B*Ct(0,Z+.012*T-e[_+1])+Ct(T,w)*H*Ct(0,ce-e[_+1]),e[_+1]-=.038*T*B*V(-.155,.02,pe)*V(.255,.013,pe),e[_+1]+=.072*ne*z*(1-S),e[_]+=E*.062*T*(1-T)*ie*V(-.181,-.262,n.array[_+1]),e[_+2]+=.018*$-.037*X*S-.04*me,R&&de<.062){const ze=e[_+1]-ge.y,Ee=e[_+2]-ge.z,Ne=E*(e[_]-ge.x),Oe=1-a.getX(_/3),ct=R*Oe*V(.062,-.128,de)*V(.052,.194,Ne),Xe=V(-.177,.187,Ee),Pe=ct*V(.079,.275,ze)*V(.628,.332,ze);e[_+2]+=Pe*Xe*.342*(C.z-ge.z);const Be=ct*V(-.087,.115,ze)*V(.446,.124,ze);e[_]-=E*Be*(.019+.061*Xe),e[_+1]-=Be*(.114-.045*Xe);const dt=b[se/2]*Oe*V(.021,-.154,de),He=dt*V(.15,.21,Wo(n.array[_]))*V(-.449,-.365,de)*V(.021,.099,Ne)*V(.389,.111,ze)*V(-.062,.068,ze),qe=V(.272,.05,Ee);e[_]+=E*He*(.021-.046*V(.092,.154,Ne)),e[_+1]-=He*(.029+.151*qe),e[_+2]+=He*(.033-.065*qe);const vt=dt*V(.077,.135,Ne)*V(.132,.265,ze)*V(.547,.365,ze)*V(.193,.039,Wo(e[_+2]-C.z));e[_]+=E*vt*.023,e[_+2]+=vt*.026}}}}const{abs:Oc,min:Bc,max:os,sqrt:sa}=Math;function Oo(t,o,s){const n=Bc(1,os(0,(s-t)/(o-t)));return n*n*(3-2*n)}function us(t,o,s){const n=Oc(t),e=.101*(Oo(.143,-.051,s)*Oo(-.363,-.163,s)*Oo(.151,.254,n))*Oo(.016,.233,o)*Oo(.815,.349,o),i=Oo(-.739,-.623,s)*Oo(-.296,-.443,s)*Oo(.262,.075,n),l=.885*os(0,o),h=os(0,.927*(s+.674)),f=.5*(l+h-sa((l-h)*(l-h)+.018*l*h));return e-i*f*Oo(.834,.387,o)}function Uc(t,o){const{position:s,normal:n,bindPoint:a,coatSite:e}=t.attributes,i=s.array,l=n.array,h=[];for(let f=0;f<s.count;f++)a.getZ(f)<.298&&e.getY(f)<.417&&h.push(f);return(f,c,r)=>{const d=Oo(.634,.997,f.sit);if(!d)return;const p=o.bones;let x=p[7].pos,u=x.x,g=x.y,m=x.z;for(let w=6;w>=0;w--){const{pos:k,m:z}=p[w],T=k.x-u,A=k.y-g,S=k.z-m;u=k.x,g=k.y,m=k.z;const R=A+d*(.014/18-A),b=T*T+S*S,M=sa(os(0,1+(A*A-R*R)/os(b,1e-10)));k.set(x.x+M*T,x.y+R,x.z+M*S),z.elements[12]+=k.x-u,z.elements[13]+=k.y-g,z.elements[14]+=k.z-m,x=k}if(!c)return;const y=.001;for(let w=0;w<h.length;w++){const k=h[w],z=k*3,T=k*4,A=i[z],S=i[z+1]+.711,R=i[z+2];if(R>=.143||R<=-.739||S>=.834||S<=0)continue;const b=us(A,S,R);if(!b)continue;const M=d*(us(A+y,S,R)-b)/y,v=1+d*(us(A,S+y,R)-b)/y,_=d*(us(A,S,R+y)-b)/y;c[T+1]=i[z+1]+=d*b;const E=T+2*r;c[E+1]=M*c[E]+v*c[E+1]+_*c[E+2];const P=l[z+1]/v,F=l[z]-M*P,N=l[z+2]-_*P,U=1/sa(F*F+P*P+N*N+1e-20);c[T+r]=l[z]=F*U,c[T+r+1]=l[z+1]=P*U,c[T+r+2]=l[z+2]=N*U}}}function qc(t,o){const{position:s,bindPoint:n,coatSite:a}=t.attributes,e=s.array,i=[[],[]],l=[],{min:h,max:f,abs:c,exp:r}=Math;function d(x,u,g){const m=h(1,f(0,(g-x)/(u-x)));return m*m*(3-2*m)}const p=(x,u)=>r(-(x*x)/(u*u));for(let x=0;x<s.count;x++){const u=n.getX(x),g=n.getY(x),m=n.getZ(x),y=c(u),w=d(-.415,-.266,m)*d(.022,-.117,m)*d(.063,.226,g);w&&l.push({k:3*x+1,drop:w*(.037*p(y-.153,.068)-.022*p(y,.117))});const k=d(.065,-.047,m)*d(.206,.078,g)*d(-.598,-.53,g)*(1-a.getX(x));if(!k)continue;const z=d(.103,.21,y),T=d(.172,.049,y),A=p(m+.038,.166)*p(g+.197,.117)*T,S=p(m+.286-.164*g,.143)*p(g+.08,.203)*z,R=p(m+.087-.062*g,.11)*p(g+.019,.205)*z,b=p(m+.179,.142)*p(g+.218,.119)*d(.025,.129,y),M=p(g+.341,.086)*d(-.455,-.284,m),v=p(g+.211,.134)*d(-.314,-.454,m)*d(.081,.14,y),_=p(g+.337,.067)*d(-.39,-.476,m),E=p(g+.427,.067)*d(-.413,-.528,m),P=p(g+.494,.066)*d(-.492,-.418,m),F=p(g+.494,.077)*(y-.143),N=1.34*u*p(u,.069)*d(.002,-.108,g)*d(-.342,-.186,g)*d(-.436,-.354,m)*d(-.116,-.229,m),U=z*p(m+.335,.152)*p(g+.196,.133)*(d(-.271,-.124,g)-.5),X=p(g+.252,.129)*p(m+.443,.082)*p(y-.113,.073)*d(.018,.079,y)*(y-.103),B=p(m+.441,.084)*p(y-.106,.091)*p(g+.214,.117)*(g+.217);i[u>0?1:0].push({k:3*x,limb:k,popliteal:B,crease:U,inward:X,inner:N,belly:A,muscle:S,fold:R,knee:b,shin:M,calf:v,tendon:_,heel:E,ankle:P,shaft:F})}return x=>{const u=d(.385,.941,x.sit),g=d(.46,.994,x.sit+x.lie),m=d(.267,.911,x.lie);if(m)for(const{k:y,drop:w}of l)e[y]-=m*w;for(let y=0;y<2;y++){const{side:w,bones:k}=o[y*2+1],[z,T,A,S]=k,R=d(.059,.246,A.pos.y-S.pos.y),b=d(.089,.004,S.pos.y-S.p.y),M=d(-.1,.219,T.pos.z-z.pos.z),v=z.pos.y-A.pos.y,_=d(.636,.43,v),E=d(.17,.497,v)*(1-g),P=d(.49,.363,v)*d(.267,.063,z.pos.z-A.pos.z)*(1-g),F=E+.54*u,N=m*.111,U=.84*_;for(const{k:X,limb:B,popliteal:D,crease:O,inward:H,inner:te,belly:J,muscle:ie,fold:ne,knee:oe,shin:ee,calf:I,tendon:j,heel:q,ankle:G,shaft:W}of i[y]){const he=B*E,de=B*R,ue=B*F,se=B*u*d(.095,.186,w*e[X])*d(-.61,-.443,e[X+1])*d(-.075,-.336,e[X+1])*d(-.306,-.047,e[X+2])*d(.2,-.053,e[X+2]);e[X]+=he*te+w*(.035*se+ue*(.005*(1+_)*ie-.019*ne+.009*oe)+de*(U*H+.006*I-.075*W)),e[X+1]+=.38*B*P*D+.018*se+he*(.027*J-.023*oe-.014*ie)+de*(.012*ee+.006*q)+B*N*O,e[X+2]+=he*((.041-.015*M)*oe+.006*J-.008*ee)+.072*se+de*((.015+.006*M)*q-.005*I+.018*j+(.003+.004*b)*G)}}}}function Se(t,o,s){const n=Math.max(0,Math.min(1,(s-t)/(o-t)));return n*n*(3-2*n)}const Qa=t=>Se(.116,.01,t.pos.y-t.p.y);function Vc(t,o){const{bindPoint:s,position:n}=t.attributes,a=n.array,e=[],i=[[],[]],l=[[],[]];for(let h=0;h<s.count;h++){const f=s.getX(h),c=s.getY(h),r=s.getZ(h),d=Math.abs(f),p=Se(.019,.312,r)*Se(.664,.391,r)*Se(.06,.315,c)*Se(.47,.369,c),u=Se(-.136,.217,c)*Se(.436,.201,c)*Se(.117,.431,r)*Se(.82,.596,r)*Se(.055,.221,d),g=Se(.569,.724,r)*Se(.846,.773,r)*Se(-.101,.019,c)*Se(.31,.149,c);p+u+g>.001&&e.push({k:3*h,back:p,capeSide:u,breast:g,side:f<0?-1:1});const m=Se(.014,.057,d)*Se(.156,.094,d)*Se(.321,.444,r)*Se(.618,.528,r)*Se(-.097,-.213,c)*Se(-.512,-.361,c),y=Se(-.035,.257,r)*Se(.893,.685,r)*Se(.406,.173,c)*Se(-.375,-.163,c);if(y||m){const R=Se(-.302,-.114,c)*Se(.214,.055,c),b=Se(.478,.661,r)*Se(.202,.008,d),M=d-.12-.206*c,v=Se(.46,.633,r)*Se(.124,.009,Math.abs(M))*R,_=Se(.328,.545,r)*Se(.085,.199,d)*R,E=Se(-.105,.126,c)*Se(.668,.475,r)*Se(.016,.153,d),P=r+.376*c-.454,F=Se(.194,.024,d),N=Se(.108,.221,d)*Se(.235,.456,r)*Se(.683,.568,r);l[f>0?1:0].push({k:3*h,slide:m,w:y,x:f,y:c,sternum:b,groove:v,deltoid:_,blade:E,rail:P,h:R,medial:F,lateral:N})}if(c>.11||c<-.478||r<.162||r>.732)continue;const w=Se(.091,.202,d),k=w*Se(.064,-.118,c)*Se(-.35,-.215,c)*Se(.216,.392,r)*Se(.674,.546,r),z=Se(-.072,-.215,c)*Se(-.435,-.254,c)*Se(.263,.398,r)*Se(.579,.469,r),T=Se(.026,.089,d)*Se(.166,.109,d)*Se(-.101,-.188,c)*Se(-.303,-.239,c)*Se(.198,.303,r)*Se(.405,.334,r),A=Se(.026,.089,d)*Se(.151,.112,d)*Se(-.101,-.188,c)*Se(-.303,-.239,c)*Se(.198,.303,r)*Se(.389,.337,r),S=Se(.05,-.124,c)*Se(-.3,-.19,c)*Se(.338,.564,r)*Se(.732,.604,r);k+z+S+T+A>0&&i[f>0?1:0].push({k:3*h,edge:k,elbow:z,outer:z*w,underarm:T,sling:A,keel:S,center:S*Se(.133,.012,d)})}return h=>{const f=Se(.064,.49,h.lie)*Se(1,.795,h.lie),c=Se(.034,.599,h.crouch)*Se(.65,.058,h.lie+h.stretch),r=Se(.775,.127,h.lie)*Se(.453,.042,h.stretch+h.motion.waking);if(r+f+c<=0)return;const d=Se(.16,.98,h.sit)*r;if(d)for(const{k:p,back:x,capeSide:u,breast:g,side:m}of e){const y=m*h.motion.seatLoad,w=.019*x+.011*u;a[p]-=m*d*u*(.016-.002*y),a[p+1]-=d*(w+.006*g+.011*u*y),a[p+2]+=d*(.038*x+.019*g+.013*u)}for(let p=0;p<2;p++){const{side:x,foot:u,bones:g}=o[2*p],m=Qa(u),y=m-Qa(o[2-2*p].foot),w=Se(.67,.362,g[0].pos.distanceTo(g[2].pos)),k=Se(.039,.127,x*(g[1].pos.x-g[2].pos.x)),z=c*(.29+.71*w);if(r){const T=g[0].pos,A=g[1].pos,S=g[2].pos,R=o[2-2*p].bones[0].pos,b=2*Se(-.298,.298,.86*(T.z-R.z)+.35*(S.z-T.z)+.42*(A.z-T.z+.14))-1,M=Se(-.012,.092,A.y-S.y-.16)*m,v=Se(.59,.31,T.y-S.y)*Se(.176,.29,T.z-A.z),_=x*y*(.035-.012*h.walk),E=Se(.029,.771,h.crouch+.66*f),P=E*Se(.367,.152,A.y-S.y)*Se(.108,.258,S.z-A.z);for(const{k:F,slide:N,w:U,x:X,y:B,sternum:D,groove:O,deltoid:H,blade:te,rail:J,h:ie,medial:ne,lateral:oe}of l[p]){const ee=r*P*N*(Se(-.205,-.381,B)-.06);a[F]-=x*.004*ee,a[F+1]-=.043*ee,a[F+2]+=.053*ee;const I=U*r,j=v*oe,q=te*Se(.163,.005,Math.abs(J-.071*b)),G=.053*b-.012*y,W=E*(.021+.021*M);a[F]+=I*(_*(.53+.47*ne)+x*(.018*j+q*(.018+.012*m)-.009*O-.014*H*E)),a[F+1]+=I*(-_*X*.76+q*(.035*M+.015*m)+H*(.043*b-.017*y)*(1-j)+j*.053*(2*Se(-.168,.136,B)-1)+D*(W*ie-.013*E)),a[F+2]+=I*(G*(.68*te+H)*(1-j)-(.056*E+.019)*D*ie-(.026+.024*E+.013*y)*O+.021*E*H)}}for(const{k:T,edge:A,elbow:S,outer:R,underarm:b,sling:M,keel:v,center:_}of i[p]){const E=Se(.39,.539,a[T+2]),P=Se(.21,.94,h.sit)*r*M;a[T+2]-=P*(.038+.028*Math.abs(h.motion.seatLoad)+.016*h.motion.offerChin),a[T]-=x*.019*P,a[T]-=x*(f*(.022*A+.008*R-.013*y*v)+z*(.031*A+.007*k*R)),a[T+1]+=f*((.056+.013*(1-m))*A+.05*v-.072*_)+z*(.021*A+.011*R)+.026*v*c,a[T+2]+=f*(-.017*b+.007*_+.033*R*(1-E)-.032*E*(v+.41*A))+z*((.026*S+.018*R)*(1-E)-.016*E*A)}}}}function Hc(t,o,s,n,a,e,i){const l=[],h=(z,T)=>l.push([z.pos,T]);h(o,.207),h(a,.245),h(n,.244),h(s,.241);for(const z of e)h(z.bones[1],z.fore?.093:.138),h(z.bones[2],.058),h(z.foot,.084);for(let z=4;z<i.bones.length;z+=3)h(i.bones[z],.068);const{position:f,normal:c}=t.attributes,r=f.count,d=new Qt(new Float32Array(r),1).setUsage(cr);t.setAttribute("skyAccess",d);const p=f.array,x=c.array,u=new Map,g=t.attributes.bindPoint.array;for(let z=0;z<r;z++){const T=z*3,A=[0,1,2].map(S=>Math.floor(g[T+S]*7)).join();u.has(A)||u.set(A,[]),u.get(A).push(z)}const m=new Int32Array(r),y=new Int32Array(u.size);let w=0,k=0;for(const z of u.values())m.set(z,k),y[w++]=k+=z.length;return z=>{const T=d.array;T.fill(0);for(let A=0,S=0;A<y.length;A++){const R=y[A];let b=1/0,M=1/0,v=1/0,_=-1/0,E=-1/0,P=-1/0;for(let F=S;F<R;F++){const N=m[F]*3,U=p[N],X=p[N+1],B=p[N+2];b=Math.min(b,U),M=Math.min(M,X),v=Math.min(v,B),_=Math.max(_,U),E=Math.max(E,X),P=Math.max(P,B)}for(let F=0;F<l.length;F++){const N=l[F],{x:U,y:X,z:B}=N[0],D=N[1],O=D*D,H=O*14,te=D*.35,J=Math.max(0,b-U,U-_),ie=Math.max(0,M-X,X-E),ne=Math.max(0,v-B,B-P);if(!(J*J+ie*ie+ne*ne>=H))for(let oe=S;oe<R;oe++){const ee=m[oe],I=ee*3,j=U-p[I],q=X-p[I+1],G=B-p[I+2],W=j*j+q*q+G*G;if(W>=H)continue;const he=x[I]*j+x[I+1]*q+x[I+2]*G+te;if(he<=0)continue;const de=Math.max(W,.66*O),ue=Math.max(0,Math.min(1,O/de)-1/14);T[ee]+=ue*Math.min(1,he/Math.sqrt(de))}}S=R}for(let A=0;A<r;A++)z[A*4+3]=d.array[A]=.137+.863*Math.exp(-1.46*d.array[A]);d.needsUpdate=!0}}function Jt(t){const o=Math.max(0,1-t*t);return o*o}function Yc(t){for(let o=0;o<t.length;o+=3){const s=t[o],n=Math.abs(s),a=t[o+1],e=t[o+2];if(a<.091||a>.457||e<.661||n>.21)continue;const i=Jt((n-.063)/.057)*Jt((a-.364)/.036)*Jt((e-.951)/.092),l=Jt((n-.125)/.084)*Jt((a-.337)/.11)*Jt((e-.833)/.17),h=Jt(n/.078)*Jt((a-.295)/.031)*Jt((e-.924)/.112),f=Jt((n-.078)/.078)*Jt((a-.308)/.086)*Jt((e-.844)/.137),c=Jt(n/.132)*Jt((a-.279)/.097)*Jt((e-.843)/.094),r=Jt(n/.148)*Jt((a-.258)/.163)*Jt((e-.79)/.092);t[o]+=Math.sign(s)*(.005*i+.014*l+.053*n*h+.015*f),t[o+1]-=.0015*i+.009*l+.0035*h+.034*c+.007*f,t[o+2]+=.019*i+.013*l+.0115*h+.009*r+.006*f}}function Ve(t,o,s){const n=Math.max(0,Math.min(1,(s-t)/(o-t)));return n*n*(3-2*n)}function Gc(t,o){let s,n,a;return(e,i,l)=>{const h=Ve(.42,.973,i);if(!h)return;if(!s){s=[],n=[],a=[];for(let r=0,d=0;r<t.length;r+=3,d+=2){if(o[d]>0)continue;const p=t[r],x=t[r+1],u=t[r+2];if(u>.13&&u<.68){const w=Math.abs(p),k=Ve(.13,.387,u)*Ve(.68,.459,u)*Ve(.015,.167,x)*Ve(.481,.365,x),T=Ve(.186,.359,u)*Ve(.663,.546,u)*Ve(-.038,-.191,x)*Ve(-.316,-.224,x)*Ve(.178,.057,w);(k||T)&&n.push(r,k,p,T)}if(u>.492&&u<.817&&x>-.229&&x<.175){const k=Ve(.492,.622,u)*Ve(.817,.726,u)*Ve(-.229,-.122,x)*Ve(.175,.036,x)*Ve(.209,.102,Math.abs(p));k&&a.push(r,p,k)}const g=Ve(-.088,-.297,u)*Ve(-.524,-.391,u),m=Ve(.046,.165,Math.abs(p))*Ve(-.159,.031,x),y=Ve(-.133,-.365,u)*Ve(-.472,-.39,u)*Ve(.095,.231,x);(g*m||y)&&s.push(r,g*m,Math.sign(p),y)}}const f=h*(l.hipLoad||0);if(f)for(let r=0;r<n.length;r+=4){const d=n[r],p=n[r+2];if(n[r+1]){const x=f*n[r+1]*(.72+.28*Ve(-.12,.114,p*l.restSide));e[d]+=.156*x*p,e[d+1]+=.046*x}else{const x=f*n[r+3]*Ve(.705,.564,e[d+2])*Ve(.177,.043,Math.abs(e[d]));e[d+1]-=.066*x*Ve(-.708,-.605,e[d+1])}}const c=l.paws?.[l.restSide>0?2:0]?.knead;if(c?.unfold!=null){const r=.056*h*c.lift*Ve(.668,.28,c.ahead);if(r)for(let d=0;d<a.length;d+=3){const p=a[d+1]*l.restSide;e[a[d]+1]+=r*a[d+2]*Ve(-.149,-.041,p)}}for(let r=0;r<s.length;r+=4){const d=s[r],p=s[r+2],x=e[d+1],u=s[r+1]*h*Ve(-.634,-.463,x),g=Ve(-.516,-.23,x),m=u*g*(1-g)*4;e[d]+=p*.016*m,e[d+1]+=u*(.017-.046*g)-h*.042*s[r+3]}}}function Ja(t){let o,s,n,a,e;function i(l){const h=Ve(.16,.97,Math.min(1,(l.lie||0)+.68*(l.sit||0)));if(h!==e){for(let c=0;c<n.length;c+=5){const r=n[c];o[r]=n[c+1]+n[c+3]*h,o[r+1]=n[c+2]+n[c+4]*h}const f=1-Ve(0,.56,h);if(f)for(let c=0;c<a.length;c+=3){const r=a[c];o[r]+=a[c+1]*f,o[r+1]-=a[c+2]*f}e=h}return o}return l=>{const{age:h=5,build:f=0,maddie:c=!1}=l;if(!c&&!f&&h===5)return t;if(s?.age===h&&s.build===f&&s.maddie===c)return c?i(l):o;s={age:h,build:f,maddie:c},e=void 0;const r=c?[]:null,d=c?[]:null;o??=new Float32Array(t.length);const p=Ve(2.3,.5,h),x=Ve(7,14,h);for(let u=0;u<t.length;u+=3){const g=t[u],m=t[u+1],y=t[u+2],w=Ve(-.55,-.34,y)*Ve(.715,.398,y)*Ve(-.39,-.123,m)*Ve(.457,.247,m),k=Ve(.479,.132,Math.abs(y+.041)),z=Ve(.293,.055,m),T=Ve(.072,-.229,m)*k,A=(.148+.148*k)*f-.051*x+.031*p;if(o[u]=g*(1+w*A*(.76+.24*z)),o[u+1]=m+w*(.026*f*(1-z)-T*(.079*f+.036*x+.019*p)),o[u+2]=y,c&&w>0){const S=Ve(.25,-.24,y),R=Ve(.11,.47,y),b=w*(.75+.25*z);if(o[u]+=b*g*(.063+.049*S+.012*R),o[u+1]+=w*(.018*(1-z)-.027*T),y>-.267&&y<.248&&m>-.305&&m<.245){const M=Ve(-.267,-.084,y)*Ve(.248,.006,y)*Ve(-.07,.036,m)*Ve(.245,.026,m),v=Ve(-.131,.019,y)*Ve(.22,.053,y)*Ve(-.305,-.197,m)*Ve(.032,-.197,m);(M||v)&&d.push(u,.102*g*M,.041*v*Ve(.22,.084,Math.abs(g)))}r.push(u,o[u],o[u+1],g*b*(.102+.144*S+.052*R),w*((.032+.029*R)*(1-z)+.026*S-.004*T))}}return c?(Yc(o),n=new Float32Array(r),a=new Float32Array(d),i(l)):o}}function to(t,o,s){const n=Math.max(0,Math.min(1,(s-t)/(o-t)));return n*n*(3-2*n)}function $c({phase:t,u:o,rise:s,span:n,lip:a=.5,pressure:e=1,soft:i=0,transfer:l=!1}){const h=o+(t==="load"?-1:t==="land"?1:0),f=(F,N,U,X)=>to(F,N,h)*to(X,U,h),c=to(-.6,1.5,s),r=.72+.28*to(.7,3,Math.hypot(n,s)),d=l?to(1.2,.1,Math.abs(s)):0,p=f(-1,-.51,1.15,2),x=.06*f(-.41,-.01,.035,.218),u=e*f(.74,1.16,1.16,1.75),g=.016*e*f(1.42,1.75,1.75,2),m=f(-1,-.42,-.42,0)*r*(.72+.28*e),y=f(-.36,.025,.11,.5)*c,w=f(-.24,.2,.43,.92),k=f(.02,.31,.55,.96)*(1-c),z=f(.48,.86,1,1.42),T=f(1,1.29,1.29,1.91)*(1.1-.24*c)*r*e,A=f(1.13,1.49,1.49,2)*r*e,S=f(.21,.56,.71,1.28),R=f(0,.2,.23,.56),b=-.211*m+.032*y+(.033+.037*c)*R+.11*S+.075*k+.109*z-.16*A+.56*g,M=-.163*m+.217*y+.099*w-.132*k-.017*z-.149*T+g,v=.052*m-.035*y+.06*S+.056*T,_=Math.atan2(b-M,.946),E=-.124*m+x+.043*w+.081*u,P=.236*(b-M)**2+.041*S;return{focus:p,hipY:b,chestY:M,pitch:_,arch:v,hipZ:E+P,chestZ:E-P,gaze:-.245*y+.27*k+.18*z+.073*T+.26*(1-c)*m,headY:M-.054*m-.042*k+.078*T,headZ:E-P+.075*w+.084*k+.043*z,tail:.17-.43*y-.35*w+.42*k+.36*z+.21*T+.5*to(-2.2,-3.45,s)*f(.17,.51,.99,1.52),curl:.66*m+.39*y-.48*z-.62*T,pad(F,N){const U=N>0?.048:0;if(F){const O=c*to(.57,.31,a-.88/n),H=f(-.34+U,.04,.34+.16*c,.86+U),te=f(-.2+.4*O,.28+.24*O,.61,.952+U),J=f(-.33+U,-.045,.01+.13*O,.32+.12*O);return{y:(.229+.175*c-.064*d)*H+.043*J,z:(.328+.052*d+N*.032)*te+.05*J,roll:.55*J-.164*te}}const X=1.29+.081*i+U,B=f(.21+U,.57,.74,X);return{y:.225*f(0,.185,.48,X)+.118*B,z:-.25*R+.17*B,roll:.65*R+.31*B}}}}function Xc(t){const{u:o,intensity:s}=t.defense,n=to(0,.12,o)*to(.91,.41,o)*(.45+.55*s),a=to(.47,.025,t.sit+t.lie+t.walk+t.stretch+t.motion.waking+t.crouch),e=to(0,.22,o)*to(.98,.48,o)*a,i=to(.5,.84,s),l=to(.09,.36,o)*to(.87,.47,o)*a*i,h=to(.03,.16,o)*to(.32,.16,o)*a*i,f=e*(.68+.32*s)*(1-.83*i),c=-.99*l,r=.067*f-.077*h-.045*l,d=-.078*l-.041*h,p=r-.946*Math.sin(c)-.051*f,x=d+.946*(Math.cos(c)-1)-.059*f;return{focus:n,brace:e,fold:.76*n,hipY:r,chestY:p,hipZ:d,chestZ:x,pitch:c,arch:.21*f+.06*l,hipPitch:-.24*f-.59*l,chestPitch:.24*f-1.04*l,headY:p-.113*f+.027*l+.029*n,headZ:x-.046*f-.125*l-.019*n,gaze:.12+.19*l,tail:.94-.74*l,curl:-.76,pad(u,g){if(u)return{y:p*l+(.196+.042*g)*l+.93*l*(1-l),z:x+.355*l+.059*g*l+.059*f+.041*h,roll:.42*l}}}}function Wc(t){const o=t.defense;if(!o.kind)return Xc(t);const{kind:s,side:n,intensity:a,flinch:e,response:i,rear:l}=o,h=Math.max(0,1-t.sit-t.lie),f=e*(.25+.75*a),c=(s==="arch"||s==="warn"?i:0)*h,d=(s==="sniff"?i:0)*(.6+.4*Math.cos(o.u*29)),p=c*(s==="arch"?1:.64),x=o.tuck||0,u=Math.min(0,-x+.061*c+.068*f),g=(l?.054:-.068)*f,m=.064*f+.036*c-.041*d,y=d*(1-2.3*x),w=g-.066*c+.078*y+.44*u;return{focus:0,gaze:0,pitch:0,tail:0,curl:0,sideStep:-n*.043*f*h,hipY:.064*p+.035*f*h,hipZ:g*.67,chestY:m,chestZ:w,arch:.135*p+.064*f*h,hipPitch:-.139*p,chestPitch:.13*p,headY:m+.035*f-.062*d+.036*c,headZ:w-.046*f+.038*y+.56*u}}function Kc({u:t,side:o}){const s=(d,p)=>{const x=Math.min(1,Math.max(0,(t-d)/(p-d)));return x*x*(3-2*x)},n=(d,p,x,u)=>s(d,p)*s(u,x),a=n(0,.12,.12,.24),e=n(.69,.84,.84,1),i=n(.18,.455,.48,.77),l=n(.125,.45,.51,.72),h=n(0,.225,.72,1),f=.19*o*i,c=.196*i-.105*a-.069*e,r=.154*l-.12*a-.086*e;return{focus:h,hipY:c,chestY:r,sideStep:f,arch:.136*h,hipPitch:-.24*i,chestPitch:.27*i,pitch:c-r,headY:r-.049*i,headZ:-.076*h,gaze:.097,fold:.43*h,tail:1.35,curl:-.64,pad(d,p){const x=(d?0:.058)+(p===o?0:.033),u=n(.163+x,.414+x,.454+x,.717+x);return{x:(.173*o+.044*p)*u,y:(d?.24:.266)*u,z:(d?.045:-.05)*u,roll:(d?.42:.22)*u}}}}function Zc(t,o){const{hub:s}=o.meet.press;if(!s)return;const n=o.scale,a=Math.cos(o.heading),e=Math.sin(o.heading),i=s.x/n-o.pos.x,l=s.z/n-o.pos.z,h=i*a-l*e,f=s.y/n-.727,c=i*e+l*a,r=.018/n,d=.545/n,p=d+.044+r;for(let x=0;x<t.length;x+=3){if(t[x+1]<-.411||t[x+1]>.31||t[x]*h<=0)continue;const u=t[x]-h,g=t[x+1]-f,m=t[x+2]-c,y=u*u+g*g+m*m;if(y>=p*p)continue;const w=d+.013+.029*Math.min(1,Math.max(0,.33-2.8*t[x+2])),k=w+r;if(y>=k*k)continue;const z=Math.sqrt(y),T=(w+r*r/(r+k-z)-z)/z;t[x]+=u*T,t[x+1]+=g*T,t[x+2]+=m*T}}const{sin:Us,PI:qs,min:Vi,max:Qc}=Math;function qo(t,o,s){const n=Vi(1,Qc(0,(s-t)/(o-t)));return n*n*(3-2*n)}function Jc(t,o){const s=t*o,n=Math.floor(s),a=s-n,e=qo(.01,.31,a)*qo(.55,.35,a),i=qo(.44,.55,a)*qo(.93,.73,a),l=qo(.54,.83,a);return{i:n,lift:e,press:i,pull:l,t:a,progress:Vi(1,(n+l)/o)}}function e0(t){const{stage:o,u:s,strokes:n,side:a}=t.litter,e=(S,R,b,M)=>qo(S,R,s)*qo(M,b,s),i=o==="sniff"?e(0,.31,.76,1):0,l=o==="dig"||o==="cover",{i:h,lift:f,press:c,pull:r,t:d}=Jc(s,n),p=l?e(0,.11,.87,1):0,x=a*(h%2?-1:1),u=o==="squat"?e(0,.24,.78,1):0,g=o==="squat"?e(.28,.48,.54,.69):0,m=o==="shake"?e(.02,.27,.69,.98):0,y=i*Us(s*qs*6),w=p*(.084*f-.058*r*qo(1,.83,d)),k=.021*i+.049*p-.275*u-.02*g,z=-.343*i-.214*p-.05*c*p-.081*u-.027*m,T=Math.atan2(k-z,.946);return{focus:i+p+u+m,hipY:k,chestY:z,pitch:T,hipPitch:T-.183*u,chestPitch:T+.13*u,arch:.119*u+.031*g+.038*i+.064*p,hipZ:.105*u+.36*w,chestZ:.043*i+.071*p+w-.014*u,headY:z-.389*i-.032*y-.177*p+.065*u-.029*g,headZ:.038*i+.066*p+.75*w-.05*u,gaze:.16+.83*i+.42*p+.056*y+.068*c*p-.14*u,tail:.63+.72*u+.17*g+.16*p+.65*m,curl:.14-.91*u+.18*g+.44*i-.94*m+.13*p*Us(d*2*qs),fold:.22*g+.11*p,pad(S,R){if(!S)return{y:0,z:(.156-.038*R)*u};if(o==="shake"&&R===a){const v=Us(qs*s*8);return{y:m*(.159+.033*v),z:m*(.093+.066*v),roll:m*(.3-.42*v)}}if(!l||R!==x)return;const b=qo(.1,.43,d)-r,M=r*qo(1,.84,d);return{y:.198*f-.028*c+.049*M,z:.318*b-.132*M,roll:.62*f-.19*b+.37*M}}}}const{min:On,max:Ao,sqrt:ps,sin:zs,cos:Xn,abs:Wn}=Math,Cn=2.53;function t0(t,o,s,n){const a=t.brain.s,e=a.pos,i=t.visit?.seat,l=t.visit?.jump?.from,h=[Xn(a.heading),zs(a.heading)];for(const c of n){if(c.x0-e.x>Cn||e.x-c.x1>Cn||c.z0-e.z>Cn||e.z-c.z1>Cn)continue;const r=i?.o===c?i:l?.o===c?l:null,d=(r&&(a.leap||a.elevation)?r.y:c.height??20)-(a.elevation||0);d>.08&&h.push(c.x0-e.x,c.z0-e.z,c.x1-e.x,c.z1-e.z,d,0)}function f(c,r,d){const p=c.x-e.x,x=c.z-e.z;p*p+x*x<(Cn+r)**2&&h.push(p,x,p,x,d,r)}a.elevation||(f(s,.54,1.35),s.cleaner&&i?.kind!=="cleaner"&&f(s.cleaner,.69,.32));for(const c of o){if(c===t||Wn(c.brain.s.elevation-a.elevation)>1.55)continue;const{pos:r,heading:d}=c.brain.s;if(Wn(r.x-e.x)>3.73||Wn(r.z-e.z)>3.73)continue;const p=.4*zs(d),x=.4*Xn(d);f({x:r.x-p,z:r.z-x},.42,1.24),f({x:r.x+p,z:r.z+x},.43,1.44)}return h.length>2?h:null}function o0(t,o,s,n){const a=t.tailBounds,e=a[0],i=a[1],l=e*o.x+i*o.z,h=e*o.z-i*o.x;let f=e*s.x+i*s.z,c=e*s.z-i*s.x,r=!1;for(let d=2;d<a.length;d+=6){const p=o.y+.727-a[d+4]-.085;if(p>.31)continue;const x=l-On(a[d+2],Ao(a[d],l)),u=h-On(a[d+3],Ao(a[d+1],h)),g=a[d+5]+.098,m=x*x+u*u;if(m>=(g+.31)**2||m<1e-10)continue;const y=ps(m),w=x/y,k=u/y,z=Ao(0,y-g,p),T=-(f*w+c*k),A=On(z/n,ps(z/.31));if(T<=A)continue;const S=c*w-f*k,R=ps(Ao(0,1-A*A)),b=(T**2-A**2)*(.82-.65*t.sit)**2,M=On(R,s.y+(R-s.y)*b/(b+S**2)),v=(S<0?-1:1)*ps(Ao(0,R*R-M*M));f=-w*A-k*v,c=-k*A+w*v,s.y=M,r=!0}r&&(s.x=f*e-c*i,s.z=c*e+f*i)}const Bn=t=>On(1,Ao(0,t));function Xo(t,o,s){const n=Bn((s-t)/(o-t));return n*n*(3-2*n)}function a1(t,o,s,n,a){const e=t.brain.s,i=e.time,l=t.mood,h=e.traits;e.tailBounds=t0(t,o,s,n);const f=t.tailBeat??={at:-9,next:0,side:Xn(l.phase)>0?1:-1,strength:0,alert:!1,handled:!1,interest:0,lift:0,low:0,angry:!1},c=e.deckTuck||0,r=(1-Xo(.28,.91,e.sleep))*(1-c),d=e.hunt?.wind||0,p=Xo(1.6,3.5,e.step)*e.walk,x=Ao(l.tension,.82*l.grudge,t.path?.reason==="retreat"?.74:0,-(e.meet?.tail||0)*2.4),u=e.defense,g=u&&(u.kind==="arch"||u.kind==="warn"),m=u?u.intensity*(u.kind?Ao((u.rear?.86:.62)*u.flinch,g?u.response:0):1):0,y=Ao(e.annoy,l.irritation,.85*(e.meet?.fold||0)),w=Xo(.24,.76,x)*(1-.2*h.confidence),k=t.summonedUntil>i||t.visit?.seat?.kind==="rub"||e.meet?.rub,z=Ao(e.pleasure,.85*e.purr,e.lift,e.rubLift||0),T=Bn(Ao(e.attention,e.motion.inspect,t.gardenUntil>i?1:0))*(.56+.44*h.curiosity),A=Ao(+!!k,.94*z,Bn((e.meet?.tail||0)*1.46)),S=r*A*(1-w)*(1-Xo(.14,.58,y))*(1-p),R=u&&!f.alert,b=!!e.contact&&e.zone==="tail";(R||b&&!f.handled&&i>f.at+.63||y>.24&&(!f.angry||i>=f.next))&&(f.at=i,f.strength=R?.23+.56*u.intensity+.2*(u.rear?1:0):Ao(b?.72:0,Xo(.08,.8,y)),f.next=i+1.18+1.86*h.patience+.26*Xn(l.phase+i),f.side=R&&u.side?-u.side:-f.side),f.angry=y>.17,f.alert=!!u,f.handled=b;const M=(i-f.at)*(.88+.24*h.activity),v=f.side*r*((g?.65*u.response:0)+f.strength*(Xo(0,.14,M)*Xo(.46,.19,M)-.72*Xo(.2,.46,M)*Xo(.91,.5,M))),_=(F,N,U)=>F+(N-F)*(1-Math.exp(-a*U));f.lift=_(f.lift,S,S>f.lift?6.2:3.7),f.low=_(f.low,w,4.2),f.interest=_(f.interest,T*r,5.2);const E=(e.motion.tip*(.55+.49*h.activity)+(e.strikeSide||0)*(.85*d-.53*(e.hunt?.stroke||0))+(e.meet?.flick||0))*r,P=Bn(f.interest+.4*e.alert)*(1-f.low);if(e.tailCue={high:f.lift,low:f.low,lash:v,flick:E,alarm:m,flight:p,carry:.07+.19*h.confidence+.23*P+.07*e.walk,curl:r*Bn(.61*Wn(E)+.82*Wn(v)+.37*P+.71*f.lift+.5*d),side:zs(l.phase)*(.24+.19*h.curiosity)},f.roller){const F=f.roller,N=F.x-e.pos.x,U=F.z-e.pos.z,X=Xn(e.heading)/e.scale,B=zs(e.heading)/e.scale;e.tailCue.roll={x:X*N-B*U,z:X*U+B*N,vx:X*F.vx-B*F.vz,vz:X*F.vz+B*F.vx},f.roller=null}}const{min:n0,max:s0}=Math;function Hi(t,o){const s=t.attributes.position.count,n=t.attributes.position.array;let a=t.index.array;const e=Array.from(n),i=[];for(let f=0;f<2;f++){let p=function(u,g){const m=u*3,y=g*3;if(!o(e,m,y,f))return 0;const w=n0(u,g)*d+s0(u,g);if(r.has(w))return r.get(w);const k=e.length/3;r.set(w,k),i.push(u,g);for(let z=0;z<3;z++)e.push(.5*(e[m+z]+e[y+z]));return k},x=function(u,g,m,y,w){w?c.push(u,y,m,y,w,m,y,g,w):c.push(u,y,m,y,g,m)};const c=[],r=new Map,d=e.length/3;for(let u=0;u<a.length;u+=3){const g=a[u],m=a[u+1],y=a[u+2],w=p(g,m),k=p(m,y),z=p(y,g);w&&k&&z?c.push(g,w,z,w,m,k,z,k,y,w,k,z):w&&!z?x(g,m,y,w,k):k&&!w?x(m,y,g,k,z):z&&!k?x(y,g,m,z,w):c.push(g,m,y)}a=c}const l=e.length/3;function h(f,c){for(let r=0;r<i.length;r+=2){const d=c*i[r],p=c*i[r+1],x=(s+r/2)*c;for(let u=0;u<c;u++)f[x+u]=.5*(f[d+u]+f[p+u])}}for(const[f,c]of Object.entries(t.attributes)){const r=c.itemSize,d=new Float32Array(l*r);d.set(c.array),h(d,r),t.setAttribute(f,new Ss(d,r))}return t.setIndex(a),f=>{const c=new Uint8Array(l);return c.set(f),h(c,1),c}}const{abs:Qo,exp:a0,min:Yi,max:aa}=Math;function Po(t,o,s){const n=Yi(1,aa(0,(s-t)/(o-t)));return n*n*(3-2*n)}const Gi=t=>t-(t>0?.537:-.405);function i0(t,o,s,n){const a=.5*(t[o+1]+t[s+1]);if(a>-.584||Gi(.5*(t[o+2]+t[s+2]))<.022||Qo(t[o]-t[s])<.004&&Qo(t[o+1]-t[s+1])<.009&&Qo(t[o+2]-t[s+2])<.009)return!1;if(n){const e=Qo(.5*(t[o]+t[s]));if(a<-.707||Qo(e-(t[o+2]>0?.136:.145))>.054||Qo(t[o]-t[s])<.0048)return!1}return!0}function r0(t){const o=Hi(t,i0),{position:s,normal:n}=t.attributes,a=[[],[],[],[]];for(let l=0;l<s.count;l++){const h=s.getX(l),f=s.getY(l),c=s.getZ(l),r=Gi(c),d=c>0,p=Math.sign(h),x=Po(.009,.072,r)*Po(-.581,-.644,f);if(!x)continue;const u=Po(.028,.094,r),g=(Qo(h)-(d?.136:.145)+.0025*u)/(.0285+.009*u),m=g-Yi(1,aa(-1,Math.round(g))),y=a0(-36*m*m),w=(1-y)*Po(2.06,1.53,Qo(g)),k=Po(1.51,.68,Qo(g+.09)),z=.9-.12*g,T=Po(-.661,-.617,f)*Po(.102,.06,r),A=Po(-.69,-.628,f),S=Po(-.672,-.709,f),R={i:l,weight:x,crease:y,dome:w,top:A,bias:z,x:p*(g-.096*Math.sin(2*Math.PI*g)),y:(.003*w*z-.007*y-.009*u)*A+.003*S*y+.003*w*T,z:(.005*w*z+.011*k-.006*y)*(.34+.66*u),tilt:-p*m*y*4.4,curl:(.72+k*.28)*u,roll:u*(.5*k-.21*g)};a[(h>0?2:0)+(d?0:1)].push(R)}function e(l){const h=o(l);for(const f of a)for(const c of f)h[c.i]*=1-.47*c.crease*c.weight;return h}function i(l,h,f,c){const r=s.array,d=n.array;for(let p=0;p<4;p++){const x=h[p],u=x.foot,g=u.m.elements,m=Po(.067,.002,u.pos.y-u.p.y),y=l.motion.paws[p].extend*m,w=m*(1-m)*4,k=m*(x.fore?1-l.lie*.51:1-.58*(l.sit+l.lie)),z=x.fore?l.motion.seatLoad*x.side*l.sit*m:0,T=.0022*k+.008*y-.004*(1-m)+.0024*z,A=x.fore?l.lie*Po(-.17,-.62,x.side*g[8])*(1-l.sleep):0,S=.38*A*x.side,R=Math.cos(S)-1,b=Math.sin(S),{reach:M,press:v,curl:_}=x.knead;for(const E of a[p]){const P=E.i,F=P*3,N=P*4,U=E.weight,X=A*E.top*(.018*E.dome-.004*E.crease),B=U*E.x*(T+.003*A+.008*M+.004*v-.004*_),D=U*(E.y+X-.011*(1-m)*E.curl-.006*k-.0021*z+.002*y*E.dome-.013*w*E.roll+(.013*M-.018*_)*E.curl-.006*v),O=U*(E.z-.008*(1-m)*E.curl+.005*y*E.dome+(.019*M+.009*v-.026*_)*E.curl*E.bias),H=r[F]-u.pos.x,te=r[F+2]-u.pos.z;f[N]=r[F]+=g[0]*B+g[4]*D+g[8]*O+U*(R*H+b*te),f[N+1]=r[F+1]=aa(-.714,r[F+1]+g[1]*B+g[5]*D+g[9]*O),f[N+2]=r[F+2]+=g[2]*B+g[6]*D+g[10]*O+U*(R*te-b*H);const J=E.tilt*U,ie=d[F]+g[0]*J+U*(R*d[F]+b*d[F+2]),ne=d[F+1]+g[1]*J,oe=d[F+2]+g[2]*J+U*(R*d[F+2]-b*d[F]),ee=1/Math.sqrt(ie*ie+ne*ne+oe*oe+1e-14);f[N+c]=d[F]=ie*ee,f[N+c+1]=d[F+1]=ne*ee,f[N+c+2]=d[F+2]=oe*ee}}}return{toeOcclusion:e,articulate:i}}const{abs:Ht,exp:c0,max:l0,min:h0,sign:f0}=Math;function Y(t,o,s){const n=l0(0,h0(1,(s-t)/(o-t)));return n*n*(3-2*n)}const K=(t,o)=>c0(-((t/o)**2));function d0(t,o,s){const n=Ht(t),a=K(n-.018,.013)*K(o-.39,.01),e=.378+.009*Y(.004,.022,n),i=K(o-e,.009)*K(n,.033),l=K(o-.387-.23*n,.0064)*K(n-.02,.018),h=o-.379-.496*(n-.014)+.003*K(n-.014,.003),f=K(n-.015,.0063)*K(o-.38,.0054),c=K(h,.0019)*Y(.009,.014,n)*Y(.032,.021,n),r=K(n,.0019+.001*Y(.35,.396,o))*K(o-.364,.028),d=K(o-.413,.019)*K(t,.041),p=K(o-.382,.013)*K(n,.014),x=K(o-.371,.007)*K(n-.014,.007),u=.976-.018*(t/.032)**2+.0042*i+.0032*l+.0013*a-.0026*r+.0059*p-.0041*x,g=Y(.037,.025,n)*Y(.352,.374,o)*Y(.417,.397,o);return s+(u-s)*g-.0075*d-.007*f-.0039*c}function u0(t){for(let o=0;o<t.count;o++){const s=t.getX(o),n=t.getY(o),a=t.getZ(o);if(n<.22||a<.42)continue;const e=Ht(s),i=f0(s),l=Y(.076,.18,e)*Y(.488,.71,a),h=K(n-.414+.21*(a-.795),.057),f=K(n-.503,.071)*K(a-.761,.126),c=K(n-.364,.068)*K(a-.728,.103),r=K(n-.328,.046)*K(a-.708,.103),d=K(n-.544,.043)*K(a-.715,.094),p=l*(.014*h+.016*f+.015*c-.003*r+.001*d),x=K(e-.075,.074)*K(n-.522-.045*e,.034)*Y(.704,.84,a),u=K(e,.041)*K(n-.481,.047)*Y(.787,.854,a),g=K(e,.029)*K(n-.441,.031)*Y(.814,.917,a),m=K(e-.052,.033)*K(n-.366,.029)*Y(.86,.923,a),y=K(n-.401+.19*(e-.082),.017)*K(e-.093,.045)*Y(.784,.881,a),w=K(n-.31,.032)*Y(.108,.034,e)*Y(.79,.91,a),k=K(n-.333+.117*e,.008)*K(e-.045,.047)*Y(.86,.916,a),z=Y(.572,.726,n)*Y(.084,.148,e),T=K(e-.199,.038)*Y(.633,.712,n),A=K(a-.755,.083)*K(n-.58,.084)*Y(.13,.18,e),S=K(e-.087,.035)*K(n-.366,.042)*Y(.784,.875,a),R=K(n-.327,.08)*K(a-.763,.116)*Y(.082,.193,e);let b=s+i*(.009*S-.006*R-.004*l*h+p+.003*x+(-.002+.002*i)*z-.003*A),M=n+.002*R+.004*l*h+.003*x+.006*m+.005*w+(-.008+.003*i)*z+.002*T,v=a+.004*x-.006*u-.008*g+.001*m-.006*y-.005*w-.0021*k;if(v+=.012*S-.006*m+.0028*w+.011*l*h*Y(.671,.817,a)+.011*z,M>.506&&e>.083){const et=Y(.518,.624,M)*Y(.087,.155,e),Ut=M-.592+.47*(e-.209)-.003*i,qt=K(e-.214-.07*(M-.616),.014),Re=K(e-.188-.21*(M-.625),.039),We=K(Ut,.0057)-.62*K(Ut+.009,.0054),rt=Y(.647,.693,v)*Y(.82,.741,v),kt=K(M-.581,.038)*Y(.17,.209,e),Pt=e-.148-.54*(M-.599),Xt=K(Pt+.009,.013)*K(v-.747,.04);b+=i*(et*(.16*(e-.196)+.006*qt-.006*Xt)-.004*kt*We),v+=rt*Y(.516,.565,M)*(.007*We*qt-.011*Re*K(M-.595,.036)+.007*Xt+.0028*qt+.004*K(Pt-.025,.006)*K(M-.65,.037)),M+=.005*et-.009*kt+.002*i*qt*et}const _=Y(.105,.193,e)*Y(.53,.702,a)*Y(.894,.815,a);b+=i*_*(-.012*K(n-.432,.054)+.003*K(n-.365,.048)),v-=.006*K(n-.431,.034)*K(e-.166,.047)*Y(.748,.814,a);const E=Y(.356,.293,n)*Y(.783,.875,a);if(v-=.011*E,M+=.005*E,v-=.005*K(n-.553,.068)*Y(.149,.051,e)*Y(.744,.856,a),a>.914&&e<.066&&n>.32&&n<.44&&(v=d0(b,M,v)),n<.445&&a>.766){const et=Math.hypot(b*1.09,v-.789),Ut=.157+.016*K(n-.367,.033)-.019*K(n-.321,.021),Re=1+.85*(Y(.033,.081,e)*Y(.144,.102,e)*Y(.79,.881,a)*Y(.327,.351,n)*Y(.424,.373,n))*(Ut/et-1);b*=Re,v=.789+(v-.789)*Re;const We=Co(e),rt=K(M-We,.005)*Y(.086,.049,e)*Y(.872,.925,a),kt=K(b,.004)*K(M-.355,.017)*Y(.909,.947,a);v-=.003*rt+.0027*kt,v+=.002*K(e-.026,.021)*K(M-.348,.012)*Y(.907,.944,a),M+=.0028*K(M-.319,.018)*Y(.099,.031,e)*Y(.841,.914,a)}const P=Y(.813,.944,v),F=P*Y(.052,.024,e)*Y(.348,.384,M)*Y(.451,.413,M),N=K(M-.316,.03)*Y(.108,.031,e)*Y(.783,.907,v),U=K(M-.36,.041)*K(e-.061,.032)*Y(.806,.894,v);v+=.011*N-P*(.004+.009*Y(.331,.377,M))+.004*U,b=b*(1-.099*F)+i*.004*U;const X=K(M-.273,.055)*Y(.581,.708,v)*Y(.911,.81,v),B=Y(.751,.848,v)*Y(.12,.05,e)*K(M-.299,.025);M-=.001*X+.005*B,v+=.006*B+.004*X,b+=.007*i*X*Y(.038,.139,e);const D=Y(.062,.168,e)*Y(.573,.748,a)*K(n-.356,.072);b-=i*.003*D,v-=.004*D*Y(.68,.824,a);const O=K(e-.033,.026)*K(n-.366,.026)*Y(.886,.932,a);if(v+=.002*O,M+=.006*K(M-.336,.026)*K(e-.073,.046)*Y(.831,.921,v),v>.733&&M>.304&&M<.45){const et=Math.atan2(Ht(b),v-.762),Ut=Y(.315,.536,et)*Y(1.59,1.235,et)*Y(.304,.344,M)*Y(.45,.4,M)*Y(.737,.824,v),qt=Y(.245,1.17,et),Re=K(M-.368,.038),We=.16+.022*Re-.011*Y(.35,.321,M),rt=.15+.042*Y(.326,.466,M),kt=We*(1-qt)+rt*qt+.002*K(et-.61,.23)*Re,Pt=Math.hypot(b,v-.762),Xt=.955*Ut*(kt/Pt-1);b+=Xt*b,v+=Xt*(v-.762)}const H=Y(.024,.087,e)*Y(.174,.118,e)*K(M-.324,.035)*Y(.745,.873,v);M-=.005*H,v+=.006*H;const te=Y(.792,.966,v)*Y(.122,.045,e);v+=te*(.005*K(M-.305,.032)-.0038*K(M-.396,.038)),M-=.0036*K(M-.389,.038)*te,b+=i*(.006*K(M-.369,.043)*K(v-.791,.058)-.004*K(M-.495,.06)*K(v-.747,.081))*Y(.088,.176,e),v+=.0055*K(M-.377,.053)*K(e-.125,.041)*Y(.744,.831,v);const J=Y(.672,.746,M)*Y(.12,.183,e),ie=.221+.11*(M-.715);b+=i*(.303*(ie-Ht(b))-.003)*J,M+=J*(.006-.003*i+.006*K(e-.215,.024)),v-=J*(.006+.28*(v-.75));const ne=Y(.21,.266,n)*Y(.353,.29,M)*Y(.634,.801,v)*Y(.923,.844,v),oe=K(M-.269-.15*e,.04)*ne;v-=.012*oe,b-=.008*i*oe*Y(.017,.144,e);const ee=K(M-.311,.032)*Y(.795,.881,v)*Y(.139,.054,e);M-=.0035*ee,v+=.0024*ee,b+=i*.005*ee*Y(.023,.067,e);const I=K(e-.048,.036)*K(M-.36,.026)*Y(.85,.928,v),j=K(e-.09,.04)*K(M-.381,.03)*Y(.82,.905,v);v+=.0078*I-.0086*j,M+=.0026*I,b+=i*.003*I;const q=K(M-.405,.051)*Y(.087,.184,e)*Y(.625,.796,v);b+=i*.004*q;const G=Y(.789,.855,v)*Y(.411,.457,M)*Y(.599,.548,M),he=.887-.37*(M-.48)+.005*K(M-.463,.03)+.009*K(M-.545,.034)-.009*(e/.071)**2;v+=(he-v)*G*Y(.065,.021,e)*.78;const de=Y(.127,.188,e)*Y(.533,.654,v)*Y(.831,.69,v),ue=K(M-.327+.15*(v-.728),.034);b+=i*de*(.005*K(M-.39,.05)-.009*ue);const fe=Y(.215,.284,n)*Y(.357,.302,n)*Y(.658,.797,v)*Y(.92,.843,v);M-=.0038*fe,v-=.003*fe*K(M-.263,.033);const pe=Y(.893,.954,v)*K(M-.387,.019)*K(b,.035);if(v+=.0135*pe,v-=.0031*K(M-.358,.013)*Y(.887,.947,v)*Y(.085,.02,e),M>.513&&e>.095){const et=Ht(b),Ut=M-.615,qt=Y(.562,.605,v)*Y(.83,.747,v)*Y(.513,.572,M)*Y(.735,.698,M),Re=qt*Y(.109,.156,et)*Y(.245,.224,et),We=.217+.124*Ut+.005*K(Ut+.011,.009),rt=M-.594+.54*(et-.193)-.002*i-.002*Math.sin(76*et),kt=K(rt,.0064)*Y(.143,.188,et),Pt=K(rt+.011,.0045)*Y(.169,.197,et),Xt=et-.167-.302*Ut+.006*Math.sin(71*Ut+1.5*i),mn=K(Xt,.0067)*Y(.58,.627,M)*Y(.68,.639,M),Vt=K(Xt-.66*(M-.623),.0057)*K(M-.646,.029),Go=K(et-.186-.15*Ut,.027)*K(M-.581,.016);v+=Re*(.0091*kt-.0042*Pt-.0068*Go+.0058*mn+.0039*Vt),v+=qt*Y(.178,.214,et)*(.008*K(et-We,.0068)-.004*K(et-We+.009,.006)),b+=i*qt*Y(.115,.202,et)*(.005*Y(.638,.71,M)-.004*K(rt+.009,.011))}if(v>.784&&M>.291&&M<.441){const et=Math.atan2(Ht(b),v-.767),Ut=Y(.039,.42,et)*Y(1.28,.71,et),qt=Y(.797,.878,v)*Y(.291,.32,M)*Y(.441,.399,M),Re=M-.362+.004*Math.sin(et*6.5),We=Math.hypot((et-.244)/.488,Re/.034),rt=.0028*K(We,1.06)-.0022*K(We-1.12,.45),kt=.0017*K(M-.338-.019*Y(.46,.76,et),.008),Pt=(rt-kt)*qt*Ut;b+=i*Math.sin(et)*Pt,v+=Math.cos(et)*Pt}const se=Y(.107,.185,e)*Y(.533,.703,v)*Y(.91,.836,v),C=K(M-.368+.115*(v-.729),.082),ae=K(M-.502,.058);b+=i*se*(.008*ae-.003*C),M+=.0037*C*se;const $=Y(.603,.718,v)*Y(.904,.829,v)*Y(.148,.066,e);M+=.0058*$*Y(.539,.607,M)*K(b,.068),v+=.0045*Y(.815,.888,v)*K(M-.448,.03)*K(e-.026,.034);const Z=Y(.528,.636,M)*Y(.07,.149,e)*Y(.53,.644,v),Q=Y(.63,.708,M),me=K(M-.665,.052),ge=K(M-.602,.038),re=Ht(b)-.183-.255*(M-.61),le=K(re,.037)*K(M-.619+.19*re,.044),ve=K(re-.048,.014),ke=K(re+.034,.013)*K(M-.638,.051),Fe=K(M-.606+.49*re-.004*i,.008)*K(re-.005,.035),Ie=Y(.541,.618,M)*Y(.598,.661,v),Me=(.0049-.002*i)*Q+.0097*me*Math.tanh((e-.192)/.044);b+=i*Z*(Me-.004*ge-.0027*ve+.0042*ke),v+=Z*(.003*Q-.009*me*Y(.192,.238,e))+Ie*(.008*ke+.011*ve-.021*le+.009*Fe),M+=Z*(.002*Q+.0048*me*Y(.166,.213,e)-.0042*ge),M-=Z*(.003+.005*i)*Q;const Ge=Y(.617,.701,M)*Y(.206,.146,e);M+=.014*Ge*Z,b-=i*.008*Z*Q*Y(.192,.251,e),M+=.006*Y(.511,.614,M)*K(e-.092,.054)*K(v-.692,.083);const Le=Ht(b),ye=Y(.83,.923,v),ce=M-Co(Le),ze=K(ce-.023,.021)*Y(-.001,.009,ce)*Y(.394,.375,M),Ee=.0024*K(Le-.041,.036)-.0053*K(Le,.017)-.0034*K(Le-.08,.035),Ne=Y(.001,-.024,ce)*Y(.254,.305,M)*Y(.12,.035,Le);v+=ye*(ze*Ee-.0081*Ne),b+=i*ye*ze*(.0028*K(Le-.037,.016)-.0031*K(Le-.089,.018)),M+=ye*ze*.0058*K(Le-.075,.021);const Oe=Y(.687,.787,v)*Y(.952,.876,v)*K(Le-.135,.058);b+=i*.0098*Oe*K(M-.342,.054),v+=.009*Oe*K(M-.375,.069),v+=ye*K(Le,.034)*(.0048*K(M-.372,.012)-.0053*K(M-.403,.015));const ct=K(M-.554+.063*(Le-.071),.059)*Y(.671,.811,v);v+=ct*(.0042*K(Le-.077,.064)-.001*K(Le,.037)),v+=Y(.753,.878,v)*Y(.065,.02,Le)*(.0092*K(M-.481,.04)+.0043*K(M-.423,.022));const Xe=Y(.718,.829,v)*Y(.983,.913,v)*Y(.143,.052,Le);M-=.004*Xe*K(M-.294,.041),v+=.006*K(M-.313,.042)*Y(.763,.909,v)*Y(.117,.048,Le);const Pe=Y(.056,.129,Le)*Y(.578,.736,v),Be=K(M-.339+.072*(v-.764),.052);M-=.009*Be*Pe,v+=.009*Be*Pe*Y(.65,.782,v)*Y(.934,.83,v);const dt=Y(.215,.289,M)*Y(.369,.317,M)*Y(.658,.808,v);M+=dt*(.002+.0015*K(Le,.089)),v+=dt*(.0025*K(v-.823,.048)-.0041*Y(.85,.921,v));const ut=Y(.014,.053,Le)*Y(.124,.065,Le)*Y(.818,.913,v),He=K(M-.357-.075*Le,.028)*ut;b+=i*.005*He,v-=.0067*He,v-=.0046*K(M-.354,.024)*Y(.896,.943,v)*Y(.012,.033,Le);const qe=M-.304-.139*Le,Lt=Y(.7,.826,v)*Y(.921,.847,v)*Y(.214,.271,M),vt=Y(.331,.305,M)*Y(.146,.042,Le),Nt=K(v-.916,.043)*K(M-.307,.024);M+=Lt*(.011*K(qe+.028,.052)+.005*K(qe-.006,.041)),v-=Lt*.012*K(qe+.046,.067),M-=vt*Nt*.0039,v+=vt*Nt*.0031,b-=i*Y(.09,.187,Le)*K(v-.768,.099)*K(M-.354,.058)*.011;const tt=Y(.124,.207,Le)*K(v-.682,.074),bt=M+.28*(Le-.189)+.002*i;b-=i*tt*(.023*K(bt-.513,.057)+.004*K(bt-.55,.049)),b+=i*tt*.003*K(bt-.576,.018);const Je=Y(.112,.17,Le)*Y(.612,.682,v)*Y(.812,.708,v);v+=Je*(.024*K(bt-.538,.047)+.011*K(Le-.158,.037)*K(bt-.57,.035));const lt=Y(.128,.193,Le)*Y(.59,.689,v)*Y(.796,.717,v);v+=lt*(.012*K(bt-.558,.022)-.014*K(bt-.59,.025)),M-=.009*lt*K(bt-.558,.065)*Y(.157,.217,Le);const wt=Y(.569,.757,M)*Y(.112,.215,Le);if(b-=i*.012*wt,M+=.009*wt,v>.907&&M>.322&&M<.435){const et=Ht(b)*1.106,Ut=Y(.91,.953,v)*Y(.423,.405,M)*Y(.347,.364,M),qt=M-.3794-.32*(et-.014)+36e-5*i,Re=K(et-.015,.0053)*K(qt,.00385),We=K(et-.019,.0103),rt=K(qt-.005,.0037)-.52*K(qt,.00175);v+=Ut*(.0029*We*rt-.0056*Re+.0019*K(qt+.0047,.0026)*K(et-.013,.0065)),v-=Ut*.0011*K(et,.0017)*K(M-.376,.014);const kt=M-Co(Ht(b)),Pt=Y(.9,.928,v)*Y(.078,.03,et)*Y(.36,.35,M);v+=Pt*(.0018*K(kt-.006,.0048)-.0019*K(kt,.003))}const _e=Y(.089,.19,Ht(b))*Y(.513,.693,v),ot=K(M-.379+.077*(v-.738),.069);b-=i*_e*(.014*ot+.003*K(M-.457,.04)),M+=_e*.006*K(M-.338,.046);const Yt=Y(.78,.904,v)*Y(.031,.062,Ht(b)),mt=M-.365+.083*(Ht(b)-.065);v+=Yt*(.0023*K(mt,.03)*K(Ht(b)-.062,.04)-.0024*K(mt-.038,.019)*K(Ht(b)-.081,.044)),M-=.0045*Y(.328,.298,M)*Y(.782,.903,v)*Y(.1,.056,Ht(b));const Ke=Ht(b),Ot=v-.734,_t=Math.atan2(Ke,Ot),pt=Y(.366,.421,M),At=Y(.39,.879,_t)*Y(2.71,1.94,_t),ht=Y(.302,.352,M)*Y(.457+.048*At,.398+.029*At,M)*Y(.049,.125,Ke)*Y(.561,.674,v),wo=.192+.0032*pt-.051*Y(.419,.29,M)+.0052*K(M-.367,.036)*Y(.456,.421,M),so=.197-.029*pt-.027*Y(.363,.297,M),Ce=Math.hypot(Ke/wo,Ot/so),nt=.85*ht*(1/Math.max(.5,Ce)-1);b*=1+nt,v+=Ot*nt;const Io=M-.401-.28*(Ke-.115)-.007*i,xo=1-Y(.398,.435,M)*Y(.182,.146,Ke),jo=Y(.013,.099,Ke)*Y(.224,.182,Ke)*Y(.61,.78,v)*xo,co=K(Io,.029),vo=K(Io+.051,.032),$e=K(Io+.093,.049),Ze=Y(.05,.189,Ke);b+=i*jo*Ze*(.0046*co-.0039*vo-.003*$e),v+=jo*(.005*co-.004*vo-.002*$e)*(1-.73*Ze);const je=Y(.105,.171,Ke)*Y(.604,.721,v)*Y(.838,.784,v),it=M-.414+.133*(v-.774);b+=i*je*(.0071*K(it,.052)-.005*K(it-.082,.049));const Ft=Y(.815,.892,v)*Y(.411,.436,M)*Y(.547,.493,M);v+=Ft*.0078*K(Ke,.023)*Y(.029,.014,Ke);const xt=Y(.541,.649,M)*Y(.083,.156,Ht(b)),ft=Y(.671,.736,M)*Y(.105,.173,Ke),Bt=Ht(b)-.179-.36*(M-.619),St=M-.586+.24*Bt-.003*i,bo=K(Bt,.029)*K(St-.004,.024),ko=K(Bt-.049,.018),mo=K(St,.0063)*ko,It=K(St+.0094,.0084)*ko,ln=Y(.517,.554,M)*Y(.569,.674,v),So=xt*(.134+.019*i);b+=i*(So*(.689-v)+.014*xt-.074*ft*(Ke-.209)+ln*(.008*It-.007*mo)),v+=So*Bt+ln*(.017*It-.012*mo-.012*bo),M+=xt*(.006+.001*i)-.016*ft*Y(.219,.135,Ke)+.003*It;const Fs=K(Ht(b)-.122,.056);M-=Y(.601,.682,M)*Y(.06,.119,Ht(b))*(.006+.024*Fs),b+=i*.01*ft,t.setXYZ(o,b,M,v)}}function p0(t){return Hi(t,(o,s,n)=>{const a=(o[s+1]+o[n+1])*.5;if(a<.28||a>.425&&a<.538)return!1;const e=Math.abs(o[s]+o[n])*.5,i=(o[s+2]+o[n+2])*.5,l=a>.538&&e>.104&&i>.6,h=a<.425&&e<.104&&i>.867;return(l||h)&&Math.hypot(o[s]-o[n],o[s+1]-o[n+1],o[s+2]-o[n+2])>(l?.0048:e<.047?.0014:.003)})}function m0(t,o){const{position:s,normal:n,bindPoint:a}=t.attributes,e=a.array,i=s.count,l=t.index.array,h=new Int32Array(i),f=new Map,c=new Set,r=[],d=[];for(let I=0;I<i;I++){const j=I*3;if(t.attributes.coatSite.getX(I)<0){h[I]=j;continue}const q=Math.round(e[j]*1e5)+","+Math.round(e[j+1]*1e5)+","+Math.round(e[j+2]*1e5);f.has(q)||f.set(q,j),h[I]=f.get(q)}const p=Int32Array.from(l,I=>h[I]);for(let I=0;I<p.length;I++){const j=p[I],q=p[I%3===2?I-2:I+1],G=Math.min(j,q)*i*3+Math.max(j,q);if(c.has(G)||j===q)continue;c.add(G);const W=Math.hypot(e[j]-e[q],e[j+1]-e[q+1],e[j+2]-e[q+2]);r.push(j,q),d.push(W*1.27+6e-4)}const x=new Int32Array(r),u=new Float32Array(d),g=new Float32Array(i*3),m=new Float32Array(i*3);for(let I=0;I<u.length;I++){const j=(u[I]-6e-4)/1.27;g[x[2*I]]+=j,g[x[2*I+1]]+=j}function y(I){m.fill(0);for(let j=0;j<x.length;j+=2){const q=x[j],G=x[j+1],W=I[q]-I[G],he=I[q+1]-I[G+1],de=I[q+2]-I[G+2],ue=Math.sqrt(W*W+he*he+de*de);m[q]+=ue,m[G]+=ue}}function w(){T.fill(0);for(let I=0;I<x.length;I+=2){const j=x[I],q=x[I+1];T[j]+=m[q],T[q]+=m[j]}}function k(I){y(I);for(let j=0;j<v.length;j++){const q=v[j];m[q]=b(.037,.285,1-m[q]/Math.max(.001,g[q]))}w();for(let j=0;j<v.length;j++){const q=v[j];m[q]=.4*m[q]+.6*T[q]/Math.max(1,A[q])}}const z=new Float32Array(i*3),T=new Float32Array(i*3),A=new Float32Array(i*3),S=new Float32Array(i),R=new Float32Array(i);for(const I of x)A[I]++;function b(I,j,q){const G=Math.max(0,Math.min(1,(q-I)/(j-I)));return G*G*(3-2*G)}for(let I=0;I<i;I++){const j=Math.abs(e[3*I]),q=e[3*I+1],G=e[3*I+2],W=b(-.19,-.53,q),he=b(.52,.74,G)*b(.13,.32,q),de=b(-.485,-.566,G-.042*b(.005,.142,q))*b(.118,.07,j),ue=b(.904,.77,G)*b(.55,.43,q)*b(.118,.184,j),fe=b(.02,.5,G)*b(-.41,.01,q),pe=b(-.53,-.26,G)*b(.48,.07,G),se=b(-.29,-.01,G)*b(.37,.09,G),C=(.024+.021*pe-.019*se-.012*fe)*(1-W)+.005*W,ae=b(-.343,-.463,G)*b(-.52,-.486,G)*b(-.292,-.104,q)*b(.176,.071,q),$=Math.exp(-(((j-.113)/.097)**2+((q+.021)/.156)**2)),Z=Math.exp(-((j/.043)**2));S[I]=ae*(.033*$-.02*Z)+((C*(1-he)+.007*ue*he)*(1-de)+.004*de)*b(-.719,-.64,q),R[I]=.91*b(.236,.111,q)*b(-.156,-.022,q)*b(-.556,-.516,G)*b(-.399,-.483,G)*b(.171,.091,j)*b(.001,.045,e[3*I]),S[I]*=1-b(.472,.558,q)*b(.51,.651,G)}const M=[];for(let I=0;I<i;I++)h[I]===3*I&&M.push(I*3);const v=new Int32Array(M);function _(){for(let I=0;I<3;I++){T.fill(0);for(let j=0;j<x.length;j+=2){const q=x[j],G=x[j+1];T[q]+=z[G],T[q+1]+=z[G+1],T[q+2]+=z[G+2],T[G]+=z[q],T[G+1]+=z[q+1],T[G+2]+=z[q+2]}for(let j=0;j<v.length;j++){const q=v[j],G=A[q]*.68,W=T[q]+G*z[q],he=T[q+1]+G*z[q+1],de=T[q+2]+G*z[q+2],ue=1/Math.sqrt(W*W+he*he+de*de+1e-20);z[q]=W*ue,z[q+1]=he*ue,z[q+2]=de*ue}}}const E=[],P=new Map;for(const I of v){const j=e[I+1],q=e[I+2];if(j<-.707||j>.506||q<-.738||q>.771)continue;const G=b(-.63,-.543,j)*b(.24,.086,j),W=G*b(.122,.325,q)*b(.716,.632,q),he=b(.103,.184,Math.abs(e[I]))*b(-.279,-.103,j)*b(.26,.132,j)*b(-.182,-.012,q)*b(.431,.254,q),de=G*b(.073,-.094,q)*b(-.536,-.44,q)+.106*b(-.738,-.642,q)*b(-.493,-.57,q),ue=b(.156,.264,j)*b(.506,.417,j)*b(.191,.39,q)*b(.693,.589,q),fe=b(-.063,.028,j)*b(.284,.174,j)*b(.427,.597,q)*b(.771,.709,q),pe=G*b(-.557,-.425,q)*b(.718,.624,q)*b(-.521,-.347,j),se=b(-.483,-.61,j)*b(-.707,-.657,j)*(q>.09?b(.54,.473,q):b(-.401,-.472,q));if(W+de+ue+fe+pe+se+he>0){const C=[];P.set(I,C);const ae=W*b(-.074,-.184,j)*b(-.392,-.254,j)*b(.654,.502,q),$={k:I,ribs:he,fore:W,rear:de,nape:ue,collar:fe,moving:pe,cuff:se,elbow:ae,ring:C,mix:0};E.push($)}}for(let I=0;I<x.length;I+=2){const j=x[I],q=x[I+1];P.get(j)?.push(q),P.get(q)?.push(j)}const F=Js(s.array,E),N=[],U=[];for(const{k:I,cuff:j}of E){const q=Math.abs(e[I]),G=e[I+1],W=e[I+2],he=e[I]>0?1:-1;if(W>.09){const de=b(.291,.409,W)*b(-.246,-.368,G)*b(-.634,-.578,G),ue=b(-.252,-.323,G)*b(-.432,-.341,G)*b(.409,.531,W),fe=b(.103,.211,q)*b(.312,.478,W)*b(.717,.568,W)*b(.149,-.035,G)*b(-.251,-.124,G),pe=b(.026,.126,q)*b(.278,.187,q)*b(.469,.626,W)*b(.763,.693,W),se=b(.147,-.021,G)*b(-.234,-.104,G),C=b(.077,.203,q),ae=b(-.17,-.256,G),$=b(-.46,-.32,G),Z=b(.26,.433,W),Q=b(.237,.362,W),me=b(.53,.396,W),ge=b(-.034,-.152,G),re=b(-.292,-.218,G);(j||de||ue||fe||pe*se||C*ae*$*Z||Q*me*ge*re)&&N.push({k:I,x:q,side:he,cuff:j,wrist:de,fold:ue,drape:fe,roll:pe,hinge:se,crook:C,arm:ae,pit:$,tip:Z,chest:Q,back:me,upper:ge,lower:re,elbow:b(-.531,-.373,G),lean:.057-.018*b(.522,.614,W),reach:b(.52,.373,W),taper:b(-.336,-.505,G)})}else{const de=(1-t.attributes.coatSite.getX(I/3))*b(-.235,-.408,W)*b(-.27,-.103,G)*b(.113,-.006,G),ue=b(-.001,-.16,W)*b(-.56,-.461,W)*b(.044,.175,q),fe=b(-.331,-.162,G)*b(.077,-.042,G),pe=b(-.092,-.152,W)*b(-.309,-.217,W)*b(-.34,-.244,G)*b(-.066,-.134,G),se=b(.051,.117,q)*b(.18,.128,q)*b(-.413,-.49,W),C=b(.006,.049,q)*b(.139,.077,q)*b(-.082,-.267,W)*b(-.529,-.44,W),ae=b(-.173,-.259,G)*b(-.424,-.343,G);(j||de||ue||pe||se||C*ae)&&U.push({k:I,x:q,side:he,cuff:j,seat:de,skirt:ue,glute:fe,lap:pe,hollow:se,inner:C,shin:ae,edge:b(.25,.139,q),leg:b(-.391,-.244,G),knee:2*b(-.243,-.146,G)-1,rim:b(-.328,-.159,W),hip:b(-.13,-.016,G)})}}function X(I,j){const q=b(.054,.582,j.lie+.74*j.stretch),G=re=>b(.523,.391,re.bones[0].pos.y-re.bones[2].pos.y),W=Math.max(b(.054,.566,j.lie+j.sit),G(o[1]),G(o[3])),he=b(.59,.996,j.lie+j.sit),de=b(.19,.96,j.stretch),ue=b(.3,.96,j.sleep),fe=b(.008,.956,j.walk),pe=b(.24,.76,j.sit)*(1-b(.895,.998,j.sit)),se=b(.21,.78,j.crouch)*Math.max(G(o[0]),G(o[2])),C=fe+b(.003,.218,j.motion.bow)+.687*pe+se,ae=1-b(.016,.56,j.lie+j.stretch+j.motion.waking),$=ae*b(.057,.615,j.sit),Z=q||W||C;for(const re of E){const le=re.fore*q+re.rear*W+re.nape*de+re.collar*ue+re.moving*C+re.ribs*$+.58*re.cuff*he+re.elbow*ae;re.mix=Z||re.elbow?.66*Math.min(1,le):0}if(F(16),!q&&!W)return;const Q=b(.26,1,j.lie),me=b(.71,.995,j.lie)*(1-b(.024,.623,j.sleep))*(1-b(.006,.47,j.knead)),ge=.024*Q+.141*de*(1-de);if(ge||ue)for(const re of N){const{k:le,side:ve,x:ke}=re,Fe=b(-.457,-.665,I[le+1]),Ie=re.cuff*Q;I[le+1]-=Ie*b(-.578,-.666,I[le+1])*.038,I[le]+=ve*Ie*(ke-.14)*.099;const Me=b(-.552,-.662,I[le+1]);I[le+1]-=ge*re.fold;const Ge=Q*re.drape,Le=ve===j.motion.restSide;I[le]+=ve*Ge*(Le?.001:.022),I[le+1]-=Ge*(Le?.015:re.lean),Le&&me&&(I[le+1]-=.031*me*re.roll*re.hinge);const ye=Q*re.crook*re.arm*re.pit*re.tip;I[le]-=ve*ye*(Le?.006:.008),I[le+2]+=ye*.015*re.reach,I[le+1]-=ye*.012,I[le+1]-=.013*ue*re.chest*re.back*re.upper*re.lower,I[le+1]-=Fe*(re.wrist*Q*(.033*Me+.026*re.elbow)),I[le]+=ve*re.wrist*Q*(ke-.138)*.26*re.taper}for(const re of U){const{k:le,side:ve,x:ke,skirt:Fe}=re;if(he||Q||ue){const Me=b(-.457,-.665,I[le+1]),Ge=re.cuff*he;I[le+1]-=Ge*b(-.578,-.666,I[le+1])*.045,I[le]+=ve*Ge*(ke-.14)*.099;const Le=o[ve>0?3:1].bones[2].pos,ye=b(.011,-.097,I[le+2]-Le.z);I[le+1]-=Me*(re.seat*he*ye*re.edge*(.078-.038*Q));const ce=b(-.268,-.548,I[le+1])*re.leg,ze=b(.008,.074,ve*(I[le]-Le.x)),Ee=b(-.82,.68,ve*j.motion.settle),Ne=b(.085,.151,ve*(I[le]-Le.x));I[le]+=(.016*Q+.009*ue)*ve*re.glute*Fe*ze*re.rim,I[le+1]-=ce*he*Fe*((.031+.039*Ee)*Q*ze+(.021+.061*Q)*Ne);const Oe=b(.276,.377,ve*I[le])*b(-.469,-.636,I[le+1]);I[le]-=ve*Q*Oe*Fe*.021}I[le+2]+=(.011*ue+.004*Q)*re.lap*re.knee,I[le+2]+=Q*re.hollow*re.hip*.019;const Ie=b(.32,.85,ve*j.motion.settle);I[le]+=ve*W*(.036*(1-he)+he*(.012+.018*Q+.022*Ie))*re.shin*re.inner}}const B=32,D=new Uint8Array(Math.ceil(u.length/B)),O=Array.from({length:i},()=>[]);for(let I=0;I<x.length;I++){const j=O[x[I]/3],q=Math.floor(I/(2*B));(!j.length||j[j.length-1]!==q)&&j.push(q)}const H=new Int32Array(i*3),te=new Int32Array(x.length);for(let I=0,j=0;I<i;I++)H[I*3]=j,te.set(O[I],j),H[I*3+1]=j+=O[I].length;function J(I){D.fill(1);for(let j=0;j<6;j++){const q=j%2?-1:1;for(let G=q>0?0:D.length-1;G>=0&&G<D.length;G+=q){if(!D[G])continue;D[G]=0;const W=G*B,he=Math.min(u.length,W+B);for(let de=q>0?W:he-1;de>=W&&de<he;de+=q){const ue=x[de*2],fe=x[de*2+1],pe=I[ue]-I[fe],se=I[ue+1]-I[fe+1],C=I[ue+2]-I[fe+2],ae=pe*pe+se*se+C*C,$=u[de];if(ae<=$*$)continue;const Z=.49*(1-$/Math.sqrt(ae));I[ue]-=pe*Z,I[ue+1]-=se*Z,I[ue+2]-=C*Z,I[fe]+=pe*Z,I[fe+1]+=se*Z,I[fe+2]+=C*Z;for(let Q=H[ue],me=H[ue+1];Q<me;Q++)D[te[Q]]=1;for(let Q=H[fe],me=H[fe+1];Q<me;Q++)D[te[Q]]=1}}}}function ie(I){z.fill(0);for(let j=0;j<p.length;j+=3){const q=p[j],G=p[j+1],W=p[j+2],he=I[G]-I[q],de=I[G+1]-I[q+1],ue=I[G+2]-I[q+2],fe=I[W]-I[q],pe=I[W+1]-I[q+1],se=I[W+2]-I[q+2],C=de*se-ue*pe,ae=ue*fe-he*se,$=he*pe-de*fe;z[q]+=C,z[q+1]+=ae,z[q+2]+=$,z[G]+=C,z[G+1]+=ae,z[G+2]+=$,z[W]+=C,z[W+1]+=ae,z[W+2]+=$}}function ne(){for(let I=0;I<v.length;I++){const j=v[I],q=z[j],G=z[j+1],W=z[j+2],he=1/Math.sqrt(q*q+G*G+W*W+1e-20);z[j]=q*he,z[j+1]=G*he,z[j+2]=W*he}}function oe(I,j){const q=b(.06,.51,j.sit+j.lie);for(let G=0;G<v.length;G++){const W=v[G],he=S[W/3]*(1-q*R[W/3])*(1-.53*m[W]*b(.208,.015,e[W+1]));I[W]+=z[W]*he,I[W+1]=Math.max(-.714,I[W+1]+z[W+1]*he),I[W+2]+=z[W+2]*he}}function ee(I,j,q,G){for(let W=0;W<i;W++){const he=W*3,de=h[W],ue=W*4;q[ue]=I[he]=I[de],q[ue+1]=I[he+1]=I[de+1],q[ue+2]=I[he+2]=I[de+2],q[ue+G+3]=m[de],q[ue+G]=j[he]=z[de],q[ue+G+1]=j[he+1]=z[de+1],q[ue+G+2]=j[he+2]=z[de+2]}}return function(j,q,G,W){const he=s.array;J(he),X(he,W),G(),k(he),ie(he),ne(),_(),oe(he,W),ee(he,n.array,j,q)}}function g0(t){const o=t.attributes.position,s=t.index.array,n=new Map,a=[],e=new Map,i=[];for(let h=0;h<o.count;h++){const f=o.getX(h),c=o.getY(h),r=o.getZ(h),d=[f,c,r].map(p=>Math.round(p*1e5)).join("/");if(!n.has(d)){n.set(d,h);const p=Math.hypot((f-.109)/.042,(c-.356)/.044,(r-.912)/.057);p<1&&(e.set(h,new Set),i.push([h,.59*Math.min(1,(1-p)*3.3)]))}a.push(n.get(d))}for(let h=0;h<s.length;h+=3)for(let f=0;f<3;f++){const c=a[s[h+f]],r=a[s[h+(f+1)%3]];e.get(c)?.add(r),e.get(r)?.add(c)}for(let h=0;h<26;h++){const f=o.array.slice();for(const[c,r]of i){const d=e.get(c);for(let p=0;p<3;p++){let x=0;for(const u of d)x+=f[3*u+p];o.array[3*c+p]+=r*(x/d.size-f[3*c+p])}}}for(let h=0;h<a.length;h++)e.has(a[h])&&o.copyAt(h,o,a[h]);const l=(h,f,c)=>{let r=Math.max(0,Math.min(1,(c-h)/(f-h)));return r*r*(3-2*r)};for(let h=0;h<o.count;h++){const f=o.getX(h),c=o.getY(h),r=o.getZ(h),d=Math.abs(f);if(c<-.12&&r>-.56){const D=r>.1,O=l(-.12,-.32,c)*l(-.632,-.544,c)*l(.016,.071,d)*l(.09,.21,Math.abs(r-.08)),H=D?.432+.055*l(-.182,-.491,c):-.282-.177*l(-.2,-.44,c),te=f-Math.sign(f)*(D?.138:.143),ie=l(.085,.008,Math.abs(c-(D?-.514:-.435))),ne=l(-.28,-.42,c)*l(-.614,-.551,c),oe=l(-.213,-.294,c)*l(-.385,-.309,c),ee=l(-.504,-.568,c)*l(-.654,-.582,c),I=.095+.084*ne-.047*ie-.058*oe+.076*ee,q=l(.012,-.05,r-H)*(D?.007*oe-.004*ne:.014*ie-.009*ne),G=l(.016,-.052,r-H)*ee;o.setXYZ(h,f-I*te*O,c+.004*G,r-((I-.015)*(r-H)+q)*O+.005*G)}if(r<.495||c<.17)continue;const p=l(.495,.702,r)*l(.17,.295,c),x=l(.445,.31,c)*l(.028,.139,d),u=l(.894,.948,r)*l(.31,.373,c)*l(.53,.404,c),g=l(.51,.588,c)*l(.657,.577,c)*l(.163,.05,d)*l(.65,.81,r),m=l(.53,.687,c)*l(.07,.14,d),y=l(.351,.281,c)*l(.734,.894,r),w=l(.285,.411,c)*l(.475,.41,c)*l(.121,.192,d),k=l(.861,.918,r)*l(.46,.33,c),z=l(.092,.191,d)*l(.434,.324,c),T=l(.808,.921,r)*l(.106,.019,d)*l(.504,.413,c)*l(.338,.399,c),A=l(.424,.346,c)*l(.728,.903,r),S=d-.174-.21*(c-.611),R=.717+.605*(c-.615)-.41*S,M=l(-.044,-.001,r-R)*l(.091,.039,r-R)*l(.531,.59,c)*l(.717,.668,c)*l(.106,.157,d),v=Math.exp(-((S/.046)**2)),_=Math.exp(-(((S-.045+.12*(c-.613))/.012)**2)),E=c-.594+.24*S,P=Math.exp(-((E/.011)**2))+.6*Math.exp(-(((E-.03-.55*S)/.009)**2)),F=Math.exp(-(((S+.03-.16*(c-.61))/.009)**2)),N=Math.exp(-(((S-.005)/.026)**2+((E-.014)/.012)**2)),U=l(.071,.036,d)*l(.894,.929,r)*Math.exp(-(((c-.331+.118*d)/.005)**2)),X=Math.exp(-(((d-.046)/.035)**2+((c-.356-.17*d)/.022)**2))*l(.88,.924,r),B=M*(-.021*v+.015*_+.012*P+.015*F-.009*N)+.006*X-.0048*U;o.setXYZ(h,f*(1+p*(-.077*x-.091*z+.025*w+.034*m-.145*u)),c+.009*y+.017*m+.003*g+.004*u+.003*A,r+.007*u+.013*k-.001*y+.012*g-.012*m+.005*T+B)}u0(o),bc(t)}const Te=(t=0,o=0,s=0)=>new at(t,o,s),{sin:xe,cos:Ye,PI:Kt,abs:be,max:we,min:De,exp:Zt,sqrt:Kn,hypot:io}=Math,un=Kt*2,Tt=t=>we(0,De(1,t)),Ae=(t,o,s)=>t+(o-t)*s;function L(t,o,s){let n=Tt((s-t)/(o-t));return n*n*(3-2*n)}const $i=-.711,ei=Te(1),Ro=(t,o)=>t.applyAxisAngle(Te(0,1),o),To=(t=0,o=0,s=0)=>new ns().setFromEuler(new hr(t,o,s,"YXZ")),Sn=(t,o,s)=>t.clone().lerp(o,s),y0=(t,o)=>new ns().setFromUnitVectors(t.clone().normalize(),o.clone().normalize()),Mn=.113,Mo=18;function Zo(t){const o=new Dt,s=t.clone();return{p:t,m:o,pos:s,set(n,a=To(),e=Te(1,1,1)){s.copy(n),o.compose(n,a,e);const i=o.elements;for(let l=0;l<3;l++)i[l+12]-=i[l]*t.x+i[l+4]*t.y+i[l+8]*t.z},link(n,a,e){const i=e.p.clone().sub(t),l=a.clone().sub(n),h=y0(i,l);this.set(n,h);const f=i.clone().normalize(),c=l.length()/i.length()-1,r=f.clone().applyQuaternion(h).multiplyScalar(c),d=new Dt().set(r.x*f.x,r.x*f.y,r.x*f.z,-r.x*f.dot(t),r.y*f.x,r.y*f.y,r.y*f.z,-r.y*f.dot(t),r.z*f.x,r.z*f.y,r.z*f.z,-r.z*f.dot(t),0,0,0,0);for(let p=0;p<16;p++)o.elements[p]+=d.elements[p]}}}function ti(t,{x:o,weight:s}){const n=(o-t.pos.x)*s;t.pos.x+=n,t.m.elements[12]+=n}function w0(t,o,s,n,a,e){const f=.587/t.lounge,c=Ye(t.lounge),r=xe(t.lounge),d={c,s:r,dx:f*(1-c)+-.206*r,dz:.381-f*r- -.206*c},p={},x=t.hindBrace?L(.055,.532,t.lounge):0,u=t.hindBrace?L(.561,.888,t.lounge):0,g=x&&.048*xe(Kt*x),m=u&&.047*xe(Kt*u),y=x&&.823*L(.09,.91,x),w=u&&.823*L(.09,.91,u);function k(S,R=t.lounge){if(S<=-.206&&R===t.lounge)return d;const b=R===t.lounge?f:.587/R;S=we(-.206,S);const M=(.381-S)/b;return p.c=Ye(M),p.s=xe(M),p.dx=b*(1-p.c)+S*p.s,p.dz=.381-b*p.s-S*p.c,p}const z=t.lounge*(.017+.023*t.tuckIn),T=(S,R)=>t.unweight*L(-.361,-.105,S)*L(.241,.067,S)*L(-.319,-.604,R)-z*L(-.458,-.165,S)*L(.372,.078,S)*L(-.561,-.074,R);function A(S){for(const P of o){const F=P.pos,N=P.m.elements,U=s.bones.includes(P)?-.206-1:F.z;if(U>=.381)continue;const X=t.hindBrace&&U>-.206-1&&P.p.z<.04?L(-.205,-.549,P.p.y):0,B=X&&P.p.x*t.hindBrace>0,D=X?Ae(t.lounge,B?y:w,X):t.lounge;if(!D)continue;const{c:O,s:H,dx:te,dz:J}=k(U,D),ie=Ae(T(U,F.y),B?g:m,X);F.set(O*F.x-H*F.z+te,F.y+ie,H*F.x+O*F.z+J);for(let ne=0;ne<16;ne+=4){const oe=N[ne],ee=N[ne+2];N[ne]=oe*O-ee*H,N[ne+2]=oe*H+ee*O}N[12]+=te,N[13]+=ie,N[14]+=J}if(!S)return;const{position:R,normal:b,coatSite:M,bindPoint:v}=n.attributes,_=R.array,E=b.array;for(let P=0;P<R.count;P++){const F=P*3,N=P*4,U=_[F],X=_[F+2],B=M.array[P*2]>0?-.206-1:X;if(B>=.381)continue;const D=t.hindBrace&&B>-.206-1&&v.array[F+2]<.04?L(-.205,-.549,v.array[F+1]):0,O=D&&v.array[F]*t.hindBrace>0,H=D?Ae(t.lounge,O?y:w,D):t.lounge;if(!H)continue;const{c:te,s:J,dx:ie,dz:ne}=k(B,H);a[N]=_[F]=te*U-J*X+ie,a[N+1]=_[F+1]+=Ae(T(B,_[F+1]),O?g:m,D),a[N+2]=_[F+2]=J*U+te*X+ne;const oe=1-U/(H===t.lounge?f:.587/H)*L(-.206,-.206+.117,B)*L(.381,.381-.117,B),ee=E[F],I=E[F+2]/oe,j=N+2*e;a[j+3]=1-oe,a[N+e]=E[F]=te*ee-J*I,a[N+e+2]=E[F+2]=J*ee+te*I;const q=a[j],G=a[j+2]*oe;a[j]=te*q-J*G,a[j+2]=J*q+te*G}}return{pelvis:d,apply:A}}function oi(t){const o=new pi([[-.427,.183],[-.552,.116],[-.584,-.018],[-.616,-.132],[-.686,-.257],[-.803,-.317],[-.877,-.306],[-.934,-.269]].map(([u,g])=>Te(0,g,u))),s=t??Array.from({length:Mo+1},(u,g)=>Zo(o.getPointAt(g/Mo))),n=s.map((u,g)=>o.getTangentAt(g/Mo)),a=()=>({value:0,velocity:0}),e=s.map(()=>({bend:a(),turn:a(),wrap:a()}));function i(u,g,m,y){d&&(u.value=g,u.velocity=0);const w=u.value-g,k=u.velocity+m*w,z=Zt(-m*y);return u.value=g+(w+k*y)*z,u.velocity=(u.velocity-k*m*y)*z,u.value}function l(u,g,m,y,w){let k=1/0,z=0;for(let A=0;A<Mo;A++){const S=s[A].p,R=s[A+1].p,b=R.clone().sub(S),M=Tt(u.clone().sub(S).dot(b)/b.lengthSq()),v=Sn(S,R,M),_=u.distanceToSquared(v);_<k&&(z=A+M,k=_)}y[2*w]=m,y[2*w+1]=z/Mo;const T=De(Mo-1,Math.floor(z));return g(s[T],m*(1-z+T)),g(s[T+1],m*(z-T)),Sn(n[T],n[T+1],z-T)}const h=a(),f=a(),c=a();let r=0,d=!0,p=-1;function x(u,g,m,y,w,k){k&&(d=!0,p=-1);const{sit:z,lie:T,sleep:A,walk:S,alert:R,pleasure:b,annoy:M,lift:v,yawRate:_}=g,E=g.defense?.kind==="warn"?g.defense:null,P=E?.response||0,F=E?.rear?(.68+.32*L(.52,2.1,be(E.turn)))*(1-P)*L(0,.12,E.u)*L(1,.83,E.u):0,N=g.tailCue,U=N?N.flick:g.tailFlick,X=N?.18:1;r+=m*(1.55+1.45*S+1.9*M);const B=Tt(z+T),D=b*.32+v*.38,O=(g.meet?.tail||0)+(g.rubLift||0),H=(N?N.carry+.22*D-.32*N.low-.17*M:.26+S*.073+D+R*.087)-.39*g.crouch+.11*g.motion.arch+.214*g.motion.carry+(N&&O>0?.17:1)*O,te=Ae(Tt(H),.427,g.motion.raise)*(1-B),J=L(.08,.814,g.crouch),ie=3.345+.159*Ye(.71*r),ne=g.hunt?g.hunt.wind+.26*g.hunt.load-.38*g.hunt.stroke:0,oe=we(-1.87,De(1.87,_)),ee=i(h,oe,10.31,m),I=be(ee)*.53,j=g.toy&&g.hunt,q=j?j.kind?g.strikeSide:Math.sign(j.line||0):0,G=i(f,-(q||0)*(.38+.48*Tt(ne)),4.94,m),W=i(c,(N?N.curl:L(.078,.74,be(U))*(1-A))*B,16,m),he=g.time-p,de=he<.423?L(0,.098,he)*L(.423,.173,he):0,ue=z>.72?7:de||N?.roll?9:Mo+1,fe=un*(g.motion.cycle-.28);let pe=s[0].p.clone().applyMatrix4(u.m);const se=Te(1),C=Te();for(let ae=0;ae<=Mo;ae++){const $=ae/Mo,Z=e[ae],Q=L(.6-.14*g.motion.raise,1,$),me=1/(.022+.413*$*$*(1+.27*g.motion.waking)),ge=Ae(B,i(Z.wrap,B,me,m),.86),re=we(0,ge-B),le=1-ge,ve=L(.015,.221,B-ge)*L(.411,.908,$),ke=X*(.14*xe(.93*r-$*3.7)+.071*Ye(.47*r-$*4.5)),Fe=.16*Ye(6.77*$+.35)-.113+.36*L(.73,1,$),Ie=-.32+te*1.98+(.56-te*.8)*Ye(5*$)-Q*(.24+te*1.34)+(1-L(.37,.83,te))*Fe+ke*$+.27*S*(1-.74*Q),Me=.68+.061*g.crouch+.076*xe(.86*r-1.7*$),Ge=.022+.245*S+.57*te-Me*xe(ie*$)+.133*Q+.45*ke*$,Le=(.157*z-.365)*(1-L(.158,.424,$))-.154+.11*Q-.46*z*(1-L(.045,.285,$));let ye=Ae(Ae(Ie,Ge,J),Le,ge)+X*(.1+.14*M)*xe(r-$*4)*$*(1-.8*B);ye-=(1.27-.37*g.motion.waking)*re*(.46+xe(Kt*$));const ce=(N?N.side:.21)+g.motion.carry+X*.63*xe(r*.65-$*2)*(.32+$*.61);let ze=Ae(ce*(1-.42*J)*(1-.47*I),.098+L(.035,.537+.023*z,$)*3.161+.312*Q+.12*g.motion.settle*L(.45,.89,$)+.105*Q*Ye(.739*r)*(1-A),ge);if(y&&(ze-=g.motion.lounge*L(.095,.755,$)*(.4+.42*Q)),ze+=g.motion.shimmy*.29*(1-$),ze+=X*(.17*xe(r*1.3-$*3)*$*(1-.95*B)+Q*.22*xe(r*2-$*5)*(1-A)*(1-.68*B)),ye+=X*(Q*.12*xe(r*1.8)*(1-A)+M*.25*xe(r*3-5*$)),N){const Je=N.high*le*(1-J),lt=1.105+.71*L(.06,.61,$)+1.14*L(.575,.98,$);ye=Ae(ye,lt,Je),ze+=Je*(.32*N.side+(N.side<0?-1:1)*.94*L(.23,.85,$));const wt=N.low*le*(1-N.flight);ye=Ae(ye,-.31-.65*xe(Kt*$)+.49*Q,wt),ze=Ae(ze,(N.side<0?-1:1)*(.27+1.67*L(.18,.97,$)),wt),ye=Ae(ye,.12-.17*xe(Kt*$)+.33*Q,le*N.flight),ze*=1-.65*N.flight,ze+=le*U*L(.42,.96,$),ye+=le*(.78*N.curl*(1-.82*Je)+.21*U)*L(.48,.99,$),ze-=ge*L(.38,.85,$)*(.84*W+.26*be(U))}else ze+=Q*U*(1-.8*A),ye+=Q*.26*U;ze-=.13*re*xe(Kt*$);const Ee=Ye(fe+.69-.92*$),Ne=le*S*(1-.76*J);ze+=le*$*(.217+.287*$)*(oe*.63+ee*.37)*(1-.51*J)-.137*Ne*Ee,ze+=le*J*G*(.11+.607*xe(2.39*$)),ye+=le*J*G*G*.37*Q,ye+=.25*Ne*(Ye(4.88*$+.19*xe(.7*r))-.142*Ee),ye+=le*J*ne*(.59*Q-.127*xe(Kt*$)),ye+=le*(.36*g.motion.coil*Q-.18*g.motion.burst*xe(Kt*$)+.25*g.motion.brake*(1-$));const Oe=g.motion.raise*(1-B)*Tt(1-1.11*re),ct=Tt(Oe+1.374*($-.48)*Oe*(1-Oe)),Xe=1.035+2.62*L(.014,.995,$)+.12*xe(r-.7*$);if(ye=Ae(ye,Xe,ct),ye-=1.48*Q*re*xe(Kt*g.motion.raise)*(1-B),ze=Ae(ze,.19*g.motion.lead+.22*xe(r-1.81*$)+.14*U,ct),ze+=g.motion.lead*.39*xe(Kt*Oe)*$,g.meet?.hook&&(ze+=g.meet.hook*L(.33,.95,$)),w&&(ye=Ae(ye,w.tail+(.325+w.curl)*$*$,w.focus),ze*=1-.86*w.focus),N){const Je=le*(g.leap||g.deckTuck?0:1);if(ye=Ae(ye,.79+.66*xe(2.46*$)-.24*Q,Je*N.alarm),ze+=Je*N.lash*(.21+1.24*L(.05,.86,$)),F&&(ze-=E.side*Je*F*(.76+.52*L(.15,.8,$))),P){const lt=Je*P;ye=Ae(ye,.23-1.13*L(.26,.88,$),.96*lt),ze-=E.side*lt*(.63+.24*L(.24,.87,$))}ye+=.92*W*L(.52,.97,$)}const Pe=1-L(.008,.213,$);ye-=Pe*(.87*we(0,ye-.31)+.19*De(0,ye+.28)),ze*=1-.72*Pe*(1-B),ye+=.547*ve+.344*Q*W;const Be=25-15*$,dt=i(Z.bend,ye,Be,m),ut=L(.061,.48,B-ge)*L(.12,.58,$),He=i(Z.turn,ze,Be*(1-.35*ut),m);C.set(xe(He)*Ye(dt),xe(dt),-Ye(He)*Ye(dt));const qe=ae<2?.056:.084,Lt=$i+.069-.014*$-.004*B,vt=N?L(.41,.74,$)*L(.02,.48,W):0,Nt=L(.63,.99,B)*L(.235,.45,$)*(1-vt);if(C.y=Ae(C.y,De(C.y,we(-.5,(Lt-pe.y)/qe+.006)),Nt*(1-.92*Q*W)*(1-.977*ve)),$>.314&&pe.z>-.667&&pe.y<u.pos.y+.27){const Je=L(-.08,.35,pe.z),lt=L(.073,-.324,pe.z),wt=.319-.061*Je+B*(.034+.052*lt-.016*Je)+.029*g.motion.settle,_e=Math.sign(pe.x||1),ot=L(-.667,-.555,pe.z),Yt=De(.77,(wt-be(pe.x))/qe);C.x+=_e*ot*we(0,Yt-_e*C.x)}if(C.normalize(),y&&$>.625){const{c:Je,s:lt,dx:wt,dz:_e}=y,ot=wt+Je*pe.x-lt*pe.z,Yt=_e+lt*pe.x+Je*pe.z,mt=Je*C.x-lt*C.z,Ke=lt*C.x+Je*C.z,Ot=(.34-ot)/qe;let _t=Ot;for(let At=1;At<Mo-ae;At++)_t=we(_t,Ot/(1+At)-.093*At);const pt=_t-mt;if(Yt>-.03&&pt>-.16&&Ke>-.56){const At=L(.08,.336,lt)*L(-.03,.17,Yt)*L(-.56,.11,Ke),Et=io(mt,Ke),ht=pt>.16?pt:(pt+.16)**2/.64,wo=Math.asin(we(-1,De(.72,(mt+ht)/we(.001,Et)))),so=Ae(Math.atan2(mt,Ke),wo,At);C.x=Et*(xe(so)*Je+Ye(so)*lt),C.z=Et*(Ye(so)*Je-xe(so)*lt)}}if(pe.y<Lt+.352){let Je=(Lt-pe.y)/qe;for(let _e=1;_e<=De(6,Mo-ae);_e++){const ot=.01344*_e*(_e+1)*.5;Je=we(Je,(Lt-.014*_e/Mo-pe.y-ot)/(qe+.084*_e))}const lt=.29*(1-L(.57,.96,B)),wt=lt-be(C.y-Je);if(wt>0&&(Je=we(Je,C.y)+wt*wt/(4*lt)),C.y<Je){C.y=De(1,Je);const _e=Kn((1-C.y*C.y)/we(1e-5,C.x**2+C.z**2));C.x*=_e,C.z*=_e}}if(ae>=ue){const Je=L(.72,.992,z)*(1-vt);if(C.y=Ae(C.y,we(-.54,De(.54,(Lt-pe.y)/qe)),Je),ae===10&&N?.roll&&!d&&he>.65){const{x:wt,z:_e,vx:ot,vz:Yt}=N.roll,mt=.112;let Ke=pe.x-wt-ot*mt,Ot=pe.z-_e-Yt*mt,_t=pe.y+.727;for(let pt=ae;pt<Mo;pt++){const{value:At,velocity:Et}=e[pt].turn,ht=At+Et*(pt===ae?mt:mt+m),wo=z>.72?0:e[pt].bend.value,so=qe*Ye(wo);if(Ke+=xe(ht)*so,Ot-=Ye(ht)*so,_t+=qe*xe(wo),pt>=13&&_t<.33&&Ke*Ke+Ot*Ot<(z>.72?.14:.174)**2){p=g.time;break}}}if(de&&ae>=9){const wt=L(7.35,10.2,ae)*(1-.99*L(12,16,ae))*de;C.y=we(C.y,Ae(De(.95,C.y+.455*wt),.692*wt,L(.62,.82,z)))}const lt=Kn((1-C.y*C.y)/we(1e-10,C.x**2+C.z**2));C.x*=lt,C.z*=lt}g.tailBounds&&o0(g,pe,C,qe),se.addScaledVector(C,-se.dot(C)).normalize();const tt=new Dt().makeBasis(ei,ei.clone().cross(n[ae]),n[ae].clone().negate()),bt=new Dt().makeBasis(se,se.clone().cross(C),C.clone().negate());s[ae].set(pe,new ns().setFromRotationMatrix(bt.multiply(tt.transpose()))),pe.addScaledVector(C,qe)}d=!1}return{weight:l,update:x,bones:s}}const x0=4.008,v0=.537+Mn,ia=.048,ni=.252,Zn=t=>L(.298,.987,t.sit);function Vs(t,o,s){const n=t*(o?.138:.143),a=s??(o?[[.47,.083],[.439,-.22],[.488,-.535],[.537,-.647]]:[[-.325,.068],[-.28,-.199],[-.469,-.435],[-.405,-.645]]).map(([D,O])=>Zo(Te(n,O,D))),[e,i,l,h]=a,f={reach:0,press:0,curl:0,release:0},c=h.p.clone(),r=h.p.clone(),d=h.p.clone(),p=Te(),x=Te(),u=Te(),g=Te();let m=0,y=0,w=!1,k=1,z=1,T=0,A=0,S=0,R=!1,b=!1,M=0,v=0,_=0,E=0,P=0,F=0,N=0;const U=D=>Math.atan2(xe(D),Ye(D));function X(D,O,H){const te=L(o?-.145:-.093,o?-.298:-.3,D.y),J=L(o?-.463:-.328,o?-.582:-.49,D.y),ie=L(-.558,-.646,D.y-.24*(D.z-(o?.537:-.405)));O(e,H*(1-te)),O(i,H*(te-J)),O(l,H*(J-ie)),O(h,H*ie)}function B(D,O,H,te,J,ie){const ne=D.padLimit??4.008,oe=o?Mn:-Mn,{walk:ee,lie:I,sit:j,stretch:q,step:G,heading:W,pos:he}=D;ie&&(b=R=!1,k=z=1,E=0,m=o&&D.mode==="sit"&&j>.8?1:0);const{cycle:de,cadence:ue}=D.motion,fe=D.motion.gallop||0,pe=(t===1?0:.5)+(o?.23+.226*fe:0),se=(de-pe+2)%1,C=(o?.611:.599)-.041*D.motion.pivot-.024*L(.7,1.7,be(G))-.224*fe;let ae=0;const $=h.p.clone();$.z+=oe;const Z=D.motion,Q=Z.paws[(t>0?2:0)+(o?0:1)],me=t===Z.restSide?.465:0,ge=me&&m?.088*m*L(.451,.652,I)*L(.936,.652,I):0,re=o?De(1,I+(Z.wristFold??Z.waking)+ge):I+j,le=Q.fromRest||0,ve=L(me+.044,me+.485,re),ke=Ae(ve,1,le),Fe=L(me,me+.529,re),Ie=o?(1-le)*ve*(1-Q.extend)+(Q.remaining||0):ke,Me=o&&t===Z.restSide?Ie:0;$.z+=t*(o?.026:-.029)*(1-ke)*(o?1-Q.extend:1),$.z+=Q.z+(o?Ie*.298-.209*Me:ke*.454),o&&($.x-=Z.restSide*(.024*Ie+.061*Me));const Ge=o&&D.maddie&&!D.deckTuck,Le=Ge?0:L(.014,.687,D.sleep),ye=Me*Le,ce=o?Ie-Me:0;$.z+=.158*ye+.042*(Me-ye)-.032*ce;const ze=o&&D.deckTuck||0;$.z-=ze*(.218*ce+.112*Me+.046*m*(1-ke)),$.x-=t*(.024*ce+.026*ye),$.y+=Me*.029*xe(Kt*Le),$.x+=t*Q.extend*(o?.027:0),$.y+=Q.lift,$.x+=t*(o?.032*Ie:.031*ke),$.y+=(o?.077*(1-le):.061)*xe(Kt*Fe);const Ee=Q.knead,Ne=Ee?.ahead||0,Oe=Ge?L(.28,.652,Z.waking):0,ct=Ge?L(.51,1,Me)*(1-(Ee?.unfold??L(0,.81,Ne))):0,Xe=ct*(1-Oe),Pe=Ge?ce*(1-Ne):0;if(Ge&&($.y+=.034*ct*xe(Kt*Oe),$.z-=.112*Xe+.055*Pe,$.z+=.086*Me*Ne*(1-Ne),$.x-=t*(.014*Xe+.006*Pe)),o){const Re=t===Z.restSide,We=D.mode==="nap"||D.mode==="lie",rt=te.foot.pos.y-te.foot.p.y<.001,kt=!Q.lift&&!Q.extend&&h.pos.y-h.p.y<.001,Pt=D.mode==="sit"&&(Re||te.seated)&&j>(Re?.385:.667)&&rt&&kt;if(ke===1&&!le?m=D.mode==="sit"?1:0:Pt||m&&(We||D.mode==="sit")?m=De(1,m+H/.176):!We&&D.mode!=="sit"&&j<(Re?.771:.992)&&(m=we(0,m-H/.173)),m){const Xt=L(.087,.913,m)*(1-ke);$.z-=(.205+(Re?.027:-.019))*Xt,$.x-=t*(Re?.015:.004)*Xt,$.y+=.062*xe(Kt*L(0,1,m))*(1-ke)}Object.assign(f,Ee),$.x+=t*(.043*Me-.019*ce)*Ne,$.y+=.064*Ee.lift-.004*f.press,$.z+=(.113+.104*Me)*Ne}const Be=Re=>Ro(Re,W).add(he),dt=Re=>(Re.x=we(-ne,De(ne,Re.x)),Re.z=we(-ne,De(ne,Re.z)),Re),ut=o&&D.toy&&D.hunt?.kind==="hook"&&t===-D.strikeSide&&(D.hunt.load||D.swat||D.pawLift||!Z.gait&&!te.gathered),He=!D.leap&&!m&&(Z.gait>0||ut&&b)&&Fe<.017&&Z.reach<.018&&Q.lift<1e-4;if(ie&&He){const Re=C*.5-De(se,C);$.z+=we(-.44,De(.44,G*Re/we(1,ue)))}if(!He||!b){$.x=we(.061,De(.446,$.x*t))*t;const Re=Ye(W),We=xe(W),rt=(Pt,Xt)=>be(Xt)<.001?2:(ne-Math.sign(Xt)*Pt)/be(Xt),kt=$.z>=0?1:-1;$.z=kt*De(be($.z),rt(he.x+Re*$.x,kt*We),rt(he.z-We*$.x,kt*Re))}if(b&&!He&&(u.copy(R?g:c).sub(he),Ro(u,-W).sub($),E=U(P-W),w=o&&Z.gatherPads,k=Z.gatherPads&&!o&&t===Z.lead?-1.16:0),!He)c.copy(Be($.clone())),P=W,b=!1,R=!1;else if(!b){const Re=Be($.clone());(ie||c.distanceToSquared(Re)>.008||c.y>h.p.y+.001)&&(c.copy(dt(Re)),P=W),c.y=h.p.y,b=!0}const qe=Ro(c.clone().sub(he),-W),vt=t*qe.x<-.016||t*qe.x>.385||qe.z<h.p.z+oe-.393||be(U(W-P))>.485?De(.505,C):C,Nt=o?ut:D.mode==="walk"&&re>=.019;if(He&&se>De(.48,C)&&(R||!Nt&&se>=vt&&(ie||se<.777)&&Z.gait>.395)){const Re=!R;Re&&(R=!0,y=0,M=ie?vt:we(vt,se-H*ue),r.copy(c),F=P),ut&&(y+=H*we(0,6.82-ue/(1-M))),ae=Tt((se-M)/(1-M)+y),Re||D.mode==="play"||D.mode==="stretch"?S=D.targetStep:S+=we(-H*26,De(H*26,D.targetStep-S));const We=L(.33,1.25,be(S)),rt=o&&t*D.yawRate<0&&!J&&!D.meet&&!D.toy&&!D.elevation&&(D.mode==="walk"||D.mode==="sit")?L(.55,1.44,be(D.yawRate))*L(.98,.44,be(G)):0,kt=(1-se+(.485-.31*rt)*C)/Ae(ue,we(1.34,D.pace),We),Pt=L(.14,1.68,be(D.yawRate))*(1-We*.53),Xt=Ae(G,S,.68-.48*Z.turnOut),mn=Math.sign(Z.bearing)*De(.69,be(Z.bearing)*1.06,kt*.82*we(be(D.yawRate),1.28));let Vt=Ae(we(-.68,De(.68,D.yawRate*De(kt,.52-.27*We))),mn,Z.turnOut);if(o&&D.toy&&D.hunt){const Do=D.toy.x-he.x,En=D.toy.z-he.z,Fn=U(Math.atan2(Do,En)-W);Vt=Ae(Vt,Math.sign(Vt)*De(be(Vt),we(0,Math.sign(Vt)*Fn)),L(1.65,1.19,io(Do,En)))}const Go=o&&D.meet?.rub&&D.meet.speed===0?L(.1,.42,be(Z.bearing)):0;Go&&(Vt=Ae(Vt,Math.sign(Z.bearing)*De(be(Z.bearing),.36),Go));const Ra=Xt*kt;p.copy(h.p),p.z+=oe+t*(o?.026:-.029)*(1-ee),p.x*=1-.155*ee+.66*Pt+(o?.166*Z.turnOut:0),p.z-=t*Math.sign(D.yawRate)*Pt*(o?.126-.048*rt:.095),Ro(p,W+Vt).add(he),p.x+=Ra*xe(W+Vt*.5),p.z+=Ra*Ye(W+Vt*.5);const as=Re?1:L(.81,.32,ae)*(1-Zt(-24*H)),gn=Ro(p.clone().sub(te.planted),-W-Vt),nr=L(o?.498:.385,o?.253:.155,be(gn.z));if(gn.x+=t*De(.11+.31*L(1.67,.68,be(D.yawRate)),we(0,.182-t*gn.x))*nr,Ro(gn,W+Vt).add(te.planted),Go){const Do=t*Z.bearing<0;p.set(t*.135,h.p.y,Do?.435:.673),Ro(p,W+Vt).add(he),gn.lerp(p,Go)}if(d.lerp(gn,as),o&&D.toy){const Do=D.toy.x-d.x,En=D.toy.z-d.z,Fn=xe(W+Vt),Ds=Ye(W+Vt),Pa=Do*Fn+En*Ds,Ca=we(0,.29-Pa)*L(.402,.204,be(Do*Ds-En*Fn))*L(-.45,-.17,Pa);d.x-=Fn*Ca,d.z-=Ds*Ca}const is=te.planted,Is=d.x-is.x,Ps=d.z-is.z,La=Kn(Is*Is+Ps*Ps),_a=o?.244:.226;if(La<_a){const Do=_a/we(1e-4,La)-1;d.x+=Is*Do,d.z+=Ps*Do}dt(d),N+=U(W+Vt-N)*as;const Ea=r.distanceTo(d)+.073*be(U(N-F)),sr=De(o?.124:.103,.022+Ea*.118)+.024*Pt+.038*Z.burst;v=Ae(v,sr*L(.001,.008,Ea),as);const rs=L(.037,.957,ae),Fa=rs+.22*rs*(1-rs)*(1-2*rs);c.lerpVectors(r,d,Fa);const Ln=d.x-r.x,_n=d.z-r.z,Cs=is.x-r.x,js=is.z-r.z,cs=Tt((Cs*Ln+js*_n)/we(1e-5,Ln*Ln+_n*_n)),Ia=(Cs-cs*Ln)**2+(js-cs*_n)**2,ar=t*((cs*Ln-Cs)*Ye(W)-(cs*_n-js)*xe(W)),ir=De(.224,we(0,.227-ar))*L(.109,.049,Ia);_=Ae(_,ir,as),v=we(v,.16*L(.061,.017,Ia)),P=F+U(N-F)*Fa}else R&&(c.copy(d),P=N,R=!1),ae=0;const tt=xe(Kt*ae)*(1.19-.42*ae),bt=tt*L(.02,.113,v),Je=L(.009,.103,tt*v),lt=bt*L(.848,.447,ae),wt=L(.604,.795,ae)*L(.97,.828,ae)*L(.035,.089,v),_e=He?Ro(c.clone().sub(he),-W):$;if(!He&&k<1&&(w&&D.mode==="stretch"?k=Q.extend:k=De(1,k+H/.173),_e.addScaledVector(u,1-L(.041,.946,k)),!w||D.mode!=="stretch")){const Re=Z.gatherPads?.041*L(.002,.043,u.length()):.046*L(.011,.086,u.length());_e.y+=Re*xe(Kt*we(0,k))*L(.118,.014,u.y)}if(_e.y+=tt*v,_e.x+=t*.018*tt*L(.007,.04,tt*v),tt){const Re=o?De(.218,we(0,.157-t*_e.x))*L(.15,.68,D.crouch):0,We=De(we(_,Re),we(0,.339-t*_e.x));_e.x+=t*We*tt*tt*(1.82-.82*tt)*L(.006,.06,v)}const ot=He?U(P-W):E*(1-L(0,1,k));if(o&&D.toy&&ae>0){const Re=Ro(D.toy.clone().sub(c),-W),We=io(Re.x,Re.z),rt=we(0,.225-We)*L(.001,.014,tt*v)/we(.001,We);_e.x-=Re.x*rt,_e.z-=Re.z*rt}He&&R&&Be(g.copy(_e));const Yt=o&&D.toy&&t===D.strikeSide&&(D.swat||D.pawLift);if(Yt)_e.y=Ae(_e.y,h.p.y,D.swat)+D.pawLift,_e.x=Ae(_e.x,D.reachX,D.swat),_e.z=Ae(_e.z,D.reachZ,D.swat),x.copy(_e),T=D.pawLift,A=D.swat,z=D.swat>.012||D.pawLift>.004?0:1;else if(z<1){z=De(1,z+H/.19);const Re=.047*xe(Kt*z)*L(.035,.23,_e.distanceTo(x));_e.lerp(x,1-L(0,1,z)),_e.y+=Re}const mt=o&&(t===D.meet?.paw?.side?D.meet.paw:D.meet?.brace);if(mt){const{weight:Re,x:We,y:rt,z:kt}=mt;_e.x=Ae(_e.x,We,Re),_e.y=Ae(_e.y,rt-.727,Re),_e.z=Ae(_e.z,kt,Re),mt.grip&&Object.assign(f,mt.grip)}const Ke=J?.pad?.(o,t);Ke&&(_e.x+=Ke.x??0,_e.y+=Ke.y,_e.z+=Ke.z),o&&(Z.frontPads??=[Te(),Te()],Be(Z.frontPads[t>0?1:0].copy(_e)));const Ot=Yt?1:1-L(0,1,z),_t=Ot*T,pt=L(.15,1.21,D.crouch)*(1-Tt(I+q+Z.waking)),At=o?L(.8,.05,ee+I+q+pt+Z.waking):0,Et=_e.z-h.p.z-oe,ht=e.p.clone().applyMatrix4(O.m);ht.x+=(_e.x-n)*.31*ee*(o?1-.81*pt:1);const wo=L(.001,.119,se)*L(.336,.153,se),so=L(.29,.521,se)*L(.773,.553,se);if(ht.y+=ee*((o?.024:.021)*Ye(un*(se-.35))-.021-.028*wo+.021*so),ht.z+=ee*(Et*(o?.412:.22)+.026*xe(un*(se+.154))),ht.x+=t*(o?.014*I:.011*(I+j)+.023*Z.burst*L(.31,.093,Et)),o){const Re=Zn(D),We=t*Re*Z.seatLoad;ht.y-=Re*(ia+.0135+.011*Z.offerChin)+.008*We,ht.x-=.021*Re*Z.seatLoad,ht.z-=.022*Re*Z.offerChin-.009*We,ht.y+=Q.lift*.22+t*.025*Z.shift+.35*_t,ht.z+=.056*Q.extend+.049*Ot*A+.042*lt,ht.y+=.031*bt+.028*Ee.lift-.012*f.release-.017*f.press,ht.z+=.04*Ne-.024*Oe*Ie}else ht.z-=.058*Q.extend;const Ce=_e.clone(),nt=Ae(Tt(I+j),ke,.51),Io=xe(Kt*ke),xo=o?0:L(.02,.632,re)*(1-ke),jo=o?0:L(.926,.428,re)*L(.077,.757,ke);o?Ce.x+=t*(.011*Ie+.089*Me-.008*ye):Ce.x+=.028*Z.settle+t*(.045*Io-.008*(I+j));const co=(o?.612*Je*lt-.088*wt:Je*bt*(.847-1.09*ae))+(Ke?.roll??0)+(mt?.flex??0),vo=mt?.wrist??co*.619,$e=Tt(I+q+.69*Z.waking);Ce.z+=o?Ae(-.049*Ye(vo)+.115*xe(vo),-.153,$e):Ae(-.08,-.258,nt)-.048*I-.078*ee*tt,Ce.y+=o?Ae(.124*Ye(vo)+.049*xe(vo),.015,$e):Ae(.25,-.005,nt);const Ze=ee*(so-.45*wo);if(o)Ce.x+=t*(.031*(Me-ye)+.023*ce),Ce.z+=.009*Ze-.021*pt*lt,Ce.z+=.052*Me-.043*ye-.073*Q.lift-.28*_t,Ce.z+=ze*(.054*ce+.038*Me),Ce.x+=t*(.016*Xe+.009*Pe),Ce.z+=.11*Xe+.049*Pe,Ce.y-=.023*pt+.21*_t,Ce.x+=t*(.012*pt+(.16-.21*L(.112,.317,t*_e.x))*_t-.008*At),Ce.y+=.007*Ie-.007*ye-.009*ce,Ce.y-=.018*q+.022*I,Ce.z-=(.011+.045*Me)*Ne,Ce.x+=t*(.017-.069*Me)*Ne,Ce.y+=.026*f.curl-.003*f.release-.024*Ee.lift;else{const Re=Zn(D);Ce.x+=t*.024*Re,Ce.z+=.008*Re+.072*xo-.036*jo,Ce.y+=.061*jo+.003*xo,Ce.z+=.139*Q.extend+.053*Ze+.024*bt,Ce.y-=.022*Q.extend+.021*wo*ee+.025*bt}const je=o?ee*L(.018,-.15,t*_e.x)*L(.003,.069,tt*v):0;let it=0;if(ee>.025){const Re=Ro(te.planted.clone().sub(he),-W),We=_e.z-Re.z,rt=L(.199,-.009,t*(_e.x-Re.x))*L(.418,.244,be(We))*L(.025,.46,ee);it=rt*(L(-.158,.158,We)*2-1),o?(Ce.x+=t*(.043*rt+.071*je+.097*pt*L(.027,-.143,t*_e.x)),Ce.z+=.039*it):(Ce.x+=t*(.061*rt+.089*L(.067,-.131,t*_e.x)*L(.025,.48,ee)),Ce.z+=.045*it)}if(J&&o){const Re=L(.628,.428,Ce.distanceTo(ht))*(J.brace??J.focus);ht.y+=.131*Re,ht.x+=t*.061*Re}const Ft=o?.367:.297,xt=o?.356:.363,ft=Ce.clone().sub(ht),Bt=we(1e-4,ft.length()),St=Tt((Ft*Ft-xt*xt+Bt*Bt)/(2*Bt*Bt)),bo=Ft*Ft-St*St*Bt*Bt,ko=Kn(.5*(bo+Kn(bo*bo+16e-6))),mo=Te(0,ft.z,-ft.y).normalize();if(mo.z<0&&!mt?.intercept&&mo.negate(),o){const Re=L(.17,.051,t*Ce.x),We=ee*L(.242,.478,Et)*L(.228,.083,t*_e.x),rt=(.091+.097*L(.07,-.093,t*Ce.x)+.33*We)*pt+(.39+1.27*Re)*_t;mo.applyAxisAngle(ft.clone().normalize(),t*rt)}const It=Sn(ht,Ce,St).addScaledVector(mo,ko*(o?-1:1));It.x+=t*(.019*At+.03*je);const ln=Tt(I+(o?q+.68*Z.waking:j)),So=o?Te(n*(1.2+.159*I),-.611+.063*q,.276+.253*q+.2*q*Q.z-.043*Me+.052*ye):Te(n*1.17+.047*Z.settle,-.322-.119*I+.017*Z.settle*t,-.031+.088*j);if(!o){const Re=Zn(D),We=.58+.42*t*Z.restSide;So.x+=t*(.036+.031*We)*Re,So.z+=(.083+.015*We)*Re,So.y-=(.028+.015*We)*Re}if(So.z+=oe+.034*ce+.017*(Me-ye),So.z-=ze*(.084*ce+.057*Me),o){const Re=L(.11,.86,q)*L(.06,.58,Et);So.lerp(Sn(ht,Ce,.487).add(Te(0,-.021,0)),Re)}if(ee>.001){const Re=L(.112,-.077,t*_e.x);It.x+=t*Re*(o?.108:.079)*L(.011,.35,ee),It.z+=.041*it}o&&(So.z+=.069*Ne,So.y+=.022*Ee.lift);const Fs=o?L(.371,.748,Z.waking)*L(.001,.339,Q.extend):0,et=we(le,Fs)*L(.026,.288,Z.reach);if(It.lerp(So,ln*(1-.34*xo)*(1-et)),It.y=we(It.y,-.61),xo){const Re=It.distanceTo(Ce);It.lerp(Ce,.86*xo*we(0,1-xt/Re))}if(o&&ln<1&&(ee||pt||Ot)){const Re=It.distanceTo(Ce),We=It.distanceTo(ht),rt=_e.z-It.z,kt=Math.atan2(rt,It.y-_e.y),Pt=Math.atan2(_e.z-Ce.z,Ce.y-_e.y),Xt=L(.015,.27,ee+pt+Ot)*(1-ln),mn=L(.107,.312,rt)*Xt*(.43+.19*L(.06,.29,Et)),Vt=Pt+mn*we(0,De(1.32,kt)-Pt),Go=io(Ce.z-_e.z,Ce.y-_e.y);Ce.y=_e.y+Go*Ye(Vt),Ce.z=_e.z-Go*xe(Vt),mn&&(It.sub(Ce).setLength(Re).add(Ce),It.sub(ht).setLength(We).add(ht))}Ge&&(It.z+=.067*ce*(1-.43*Ne)*(1-Oe)),o||(It.x+=t*.031*Io),e.link(ht,It,i),i.link(It,Ce,l),l.link(Ce,_e,h);const Ut=1-Ne,qt=.137*f.release-.074*f.reach+.019*f.press;h.set(_e,To(co+Q.flex+.16*Me*Ut+1.06*_t-.119*ye+qt+.082*Xe,ot+t*(.05+ln*.09)-Z.restSide*(1.06*Me-.197*ye-.3*ce)*Ut-t*(1.05*Xe+.35*Pe),t*((.27*Me-.09*ye-.169*ce)*Ut+.195*Xe)))}return{bones:a,weight:X,solve:B,side:t,fore:o,foot:h,planted:c,knead:f,get seated(){return m===1},get gathered(){return!b&&k===1&&z===1}}}function i1(t){const o=t.geometry,s=p0(o);g0(o);const n=fc(o),a=jc(o),e=o.attributes.position.count,{articulate:i,toeOcclusion:l}=r0(o),h=C=>{const ae=new Uint8Array(e).fill(246);return ae.set(s(C)),l(ae)},f=o.attributes.position,c=o.attributes.normal,r=f.clone(),d=c.clone(),p=f.count,x=Ja(r.array),u=Te(),g=Zo(Te(0,.04,-.31)),m=Zo(Te(0,.04,.04)),y=Zo(Te(0,.04,.41)),w=Zo(Te(0,.24,.586)),k=Zo(Te(0,.417,.692)),z=[-1,1].map(C=>Zo(Te(.193*C,.613,.73))),T=[-1,1].map(C=>Zo(Te(.152*C,.686,.72))),A=[-1,1].flatMap(C=>[Vs(C,!0),Vs(C,!1)]),S=oi(),R=[g,m,y,w,k,...z,...T,...S.bones,...A.flatMap(C=>C.bones)],b=new Uint8Array(p*8),M=new Float32Array(p*8),v=new Uint8Array(p),_=new Float32Array(p*3),E=Te(),P=new Float32Array(p*2);for(let C=0;C<p;C++){const ae=E.fromBufferAttribute(r,C),{x:$,y:Z,z:Q}=ae,me=be($),ge=(tt,bt)=>{if(bt<1e-6)return;const Je=C*8+v[C]++;if(v[C]>8)throw Error("too many skeletal influences");b[Je]=R.indexOf(tt),M[Je]=bt};let re=L(-.44,-.556,Q)*L(.098,.056,me);Z<-.22&&me>.06&&(re=0),Q<-.558&&(re=1),re*=we(L(.046,.115,Z),L(-.478,-.513,Q));const le=re?S.weight(ae,ge,re,P,C):null;let ve=L(.12,-.265,Z)*L(.065,.295,be(Q-.054))*L(.015,.13,me+L(-.25,-.36,Z)*.095);Z<-.36&&(ve=1),ve>0&&A[($>0?2:0)+(Q>.08?0:1)].weight(ae,ge,ve*(1-re));const ke=(1-re)*(1-ve),Fe=L(.547,.76,Q)*L(.44,.311,Z),Ie=L(.273-.094*Fe,.416+.014*Fe,Z+.64*(Q-.611)),Me=L(.043,.281,Z+.67*(Q-.585)),Ge=L(.51,.594,Z+.23*(me-.126))*L(.068,.136,me),Le=L(.02,.39,Q),ye=L(.041,-.307,Q),ce=L(.521,.695,Z+.103*(me-.161))*L(.056,.217,me-.14*(Z-.616))*L(.834,.739,Q-.6*(Z-.605)),ze=L(.635,.734,Z-.13*(me-.187)),Ee=Ie*ke*ce;ge(z[$>0?1:0],Ee*(1-ze)),ge(T[$>0?1:0],Ee*ze),ge(k,(1-ce)*Ie*ke),ge(w,Me*(1-Ie)*ke);const Ne=(1-Me)*(1-Ie)*ke;ge(y,Le*Ne),ge(g,ye*Ne),ge(m,(1-Le-ye)*Ne);const Oe=L(.55,.83,Q)*L(.16,.36,Z),ct=L(.24,.63,Q)*L(.46,.12,Z),Xe=Te($*.32,-.34-.53*L(.25,-.15,Z),-1);Xe.lerp(Te(.21*$,-1,-.24),ct),Xe.lerp(Te(0,-1,.04),ve),Xe.lerp(Te(0,-.37,1),L(-.558,-.678,Z));const Pe=Te($*5.4,(Z-.43)*6.8,-.36).normalize(),Be=L(.41,.53,Z);Pe.lerp(Te($*3.8,Be*1.23-.28,-.63),L(.39,.5,Z));const dt=L(1.98,.96,io((me-.086)/.043,(Z-.468-.19*(me-.086))/.03))*L(.77,.858,Q);Pe.lerp(Te(Math.sign($)*.86,Ae(-.47,.44,L(.43,.5,Z)),-.55),dt);const ut=L(.837,.915,Q)*L(.313,.35,Z)*L(.412,.376,Z);if(ut){const tt=L(.003,.053,me),bt=L(.34,.383,Z+.003*xe(414*$));Pe.lerp(Te(Math.sign($)*(.42+.55*tt),-.71+.46*tt+.41*bt,-.48),ut)}const He=L(.061,.134,me)*L(.323,.399,Z)*L(.47,.419,Z)*L(.71,.817,Q);Pe.lerp(Te(Math.sign($)*.88,.045+1.23*(me-.086),-.89),He),Xe.lerp(Pe,Oe);const qe=me-.19-.19*(Z-.617);Xe.lerp(Te((.16-qe*6)*Math.sign($),.9,-.24),Ge);const Lt=Ri($,Z),vt=_i(Lt,Z,Q,d.getZ(C),Math.sign($)*d.getX(C)),Nt=xe(103*(Z+.39*Lt)+.47*xe($*113+26*Z));if(Xe.lerp(Te(-Math.sign($)*.95,.054+.287*Nt,.49+.12*Nt),L(.08,.61,vt)),Ge){const tt=Li($,Z,Q,d.getZ(C));Xe.lerp(Te(.89*Math.sign($),-.286+.135*Nt,.104),L(.024,.58,tt))}if(Q<-.423&&Q>-.5){const tt=L(.087,.021,io($,Z-.017));Xe.lerp(Te($+.22*(Z-.017),Z-.017-.22*$,-.003).normalize(),tt)}le&&Xe.lerp(le,re),Xe.normalize().toArray(_,3*C)}o.setAttribute("bindPoint",r),a.paint(P),o.setAttribute("coatSite",new Qt(P,2));const F=qc(o,A),N=Gc(r.array,P),U=m0(o,A),X=Nc(o,A),B=Vc(o,A),D=dc(r,n),O=xc(t,n),H=.0068,te=new Dt().makeTranslation(0,H,0),J={m:new Dt},ie=[];for(let C=0;C<p;C++){const ae=be(r.getX(C)),$=r.getY(C),Z=r.getZ(C),Q=L(.451,.399,$)*L(.161,.068,ae),me=L(.237,.298,$)*L(.731,.897,Z),ge=P[2*C]<0?L(.011,.025,P[2*C+1]):1,re=L(.887,.949,Z)*L(.053,.022,ae),le=L(.349,.397,$)*L(.445,.404,$),ve=L(.342,.36,$)*L(.382,.362,$)*L(.018,.006,ae),ke=Q*me*ge*(H+.0028*L(.325,.301,$)+re*(.0036*le-.0037*ve));ke>0&&ie.push({k:3*C,amount:ke})}const ne=Ya(o),oe=Mc(o),ee=Uc(o,S),I=Hc(o,k,g,m,y,A,S),j=512,q=Math.ceil(p/j),G=j*q*4,W=new Float32Array(G*4),he=new Rn(W,j,q*4,wa,kn);function de(C,ae,$){const Z=f.array,Q=c.array,me=$.shape(C),ge=d.array,re=.172*we(0,C.jaw);for(let le=0;le<p;le++){let ve=0,ke=0,Fe=0,Ie=0,Me=0,Ge=0,Le=0,ye=0,ce=0,ze=0,Ee=0,Ne=0;for(let dt=le*8,ut=dt+v[le];dt<ut;dt++){const He=R[b[dt]].m.elements,qe=M[dt];ve+=He[0]*qe,ke+=He[1]*qe,Fe+=He[2]*qe,Ie+=He[4]*qe,Me+=He[5]*qe,Ge+=He[6]*qe,Le+=He[8]*qe,ye+=He[9]*qe,ce+=He[10]*qe,ze+=He[12]*qe,Ee+=He[13]*qe,Ne+=He[14]*qe}const Oe=le*3,ct=le*4;let Xe=me[Oe],Pe=me[Oe+1],Be=me[Oe+2];if(D[le]){const dt=re*D[le],ut=Pe-.369,He=Be-.766;Pe=.369+ut*Ye(dt)-He*xe(dt),Be=.766+He*Ye(dt)+ut*xe(dt)}Z[Oe]=Xe*ve+Pe*Ie+Be*Le+ze,Z[Oe+1]=we($i-.006,Xe*ke+Pe*Me+Be*ye+Ee),Z[Oe+2]=Xe*Fe+Pe*Ge+Be*ce+Ne,Xe=ge[Oe],Pe=ge[Oe+1],Be=ge[Oe+2],Q[Oe]=Xe*ve+Pe*Ie+Be*Le,Q[Oe+1]=Xe*ke+Pe*Me+Be*ye,Q[Oe+2]=Xe*Fe+Pe*Ge+Be*ce,Xe=_[Oe],Pe=_[Oe+1],Be=_[Oe+2],W[ct+2*G]=Xe*ve+Pe*Ie+Be*Le,W[ct+2*G+1]=Xe*ke+Pe*Me+Be*ye,W[ct+2*G+2]=Xe*Fe+Pe*Ge+Be*ce,W[ct+2*G+3]=0}X(C),F(C),B(C),C.meet?.press&&Zc(Z,C),$.brush.press(C),U(W,G,()=>{C.maddie&&C.lie&&N(Z,C.lie,C.motion),oe(C,k),a.pose(C,k);const le=k.m.elements;for(const{k:ve,amount:ke}of ie)Z[ve]+=le[4]*ke,Z[ve+1]+=le[5]*ke,Z[ve+2]+=le[6]*ke},C),J.m.multiplyMatrices(k.m,te),O(C,J),i(C,A,W,G),ee(C,W,G),ae?.apply(!0),I(W),f.needsUpdate=c.needsUpdate=he.needsUpdate=!0}o.boundingSphere=new gi(Te(),2.9);const ue={lastRoot:Te(),lastTime:void 0,shape:x,tail:S,brush:ne};function fe(){const C={lastRoot:Te(),lastTime:void 0,shape:Ja(r.array),legs:A.map($=>Vs($.side,$.fore,$.bones)),tail:oi(S.bones),brush:Ya(o)},ae=A.map($=>$.foot.p.clone());return{brush:C.brush,pose($,Z,Q){for(let me=0;me<A.length;me++)A[me]=C.legs[me],A[me].foot.pos.copy(ae[me]);pe($,Z,Q,C);for(let me=0;me<A.length;me++)ae[me].copy(A[me].foot.pos)}}}function pe(C,ae,$=!0,Z=ue){const{lastRoot:Q,lastTime:me}=Z,{time:ge,sit:re,lie:le,sleep:ve,walk:ke,stretch:Fe,phase:Ie,breath:Me,lift:Ge}=C,Le=C.resident&&me!==void 0&&(ge-me>ae+.05||ge<me||Q.distanceToSquared(C.pos)>.25);if(Le)for(const je of A)Ro(je.planted.copy(je.foot.p),C.heading).add(C.pos);Z.lastTime=ge,Q.copy(C.pos);const ye=C.leap?$c(C.leap):C.defense?Wc(C):C.litter?e0(C):C.meet?.hop?Kc(C.meet.hop):C.meet?.body;u.setScalar(1.05+.114*L(2.3,.5,C.age??5));const ce=C.motion,ze=Ie*un,Ee=ke*xe(ze)*.031,Ne=un*(ce.cycle-.52),Oe=un*(ce.cycle-.28),ct=ke*(1-.45*L(1.4,2.7,ce.cadence)),Xe=ct*Ye(Ne),Pe=ct*Ye(Oe),Be=we(-1,De(1,C.yawRate*.475))*ke,dt=ct*xe(Ne-.52),ut=.032*ce.weight+.034*ce.offset+(C.meet?.tilt||0),He=ce.inspect*(.87+.13*xe(ge*14)),qe=ce.listen*(1-.57*ke),Lt=.088*(1-le)*(1-Fe)*(1-ce.waking),vt=Me*.012,Nt=ce.shimmy,tt=.086*ce.drive-.058*ce.draw+.063*ce.burst-.033*ce.coil+(C.meet?.thrust||0),bt=.045*ce.drive+.021*ce.draw+.033*ce.coil+.091*ce.brake,Je=.045*ce.burst-.074*ce.coil-.012*ce.brake,lt=ce.restSide*Zn(C),wt=C.maddie&&ce.hipLoad||0,_e=ye?.sideStep??0;g.set(Te(_e-.01*lt+.067*Nt+.034*Pe-.04*ce.shift+.052*ce.settle-ut*.52+.022*wt*ce.restSide,.04+Lt*(1-re)+.194*ce.raise-.078*ce.trail-.532*re-.54*le-.019*wt-.113*C.crouch-.017*ce.draw+Je+.018*ct*Ye(2*Oe)+Ge*.115+(ye?.hipY??0),-.31-Mn+re*.201+.076*le-.036*ce.raise-.089*ce.trail+.038*ce.follow-.026*ce.burst-.029*ce.coil+.042*ce.brake+(ye?.hipZ??0)),To((ye?.hipPitch??ye?.pitch??0)+.49*ce.raise-.23*ce.trail-re*.49+Ge*.116,-Ee*1.5-.085*ce.settle-.096*Nt-.019*lt,.014*lt+.092*ce.settle-.92*ut-.126*Nt)),C.meet?.press&&ti(g,C.meet.press.hip);const ot=Zn(C),Yt=ot*L(.48,1.63,be(C.yaw)),mt=Yt*Math.sign(C.yaw),Ke=ce.seatLoad*ot,Ot=ce.offerChin*ot,_t=.082*Ke+.023*ce.pressSide*ot,pt=.018*ot+.054*Ot+.027*be(Ke),At=C.deckTuck||0,Et=C.maddie?L(.86,.998,le)*(1-.64*ve):0,ht=wt*(1-.64*ve),wo=.04+Lt+(ia-.019)*ot+vt-.453*le-.036*ve*le-.297*ce.waking-.379*Fe-.023*ce.brace+.024*ce.arch-.086*He*(1-.24*ot)-.179*C.crouch+.014*ct*Ye(2*Ne)-At*(.036*ot+.013*le)-.052*ht,so=.41+Mn-ni*ot-.049*re-.001*le-.092*Fe-.024*ce.brace+.075*ce.forward+.049*He-At*(.031*ot+.072*le);y.set(Te(_e+.039*Xe-.009*Nt+.055*ce.shift+ut+.019*qe+.04*Be+.017*ce.rollIn+.029*ce.leanOn+_t+.029*mt+.028*ht*ce.restSide,wo+(ye?.chestY??0)-bt+.015*ce.advance+.012*Ot-.023*be(Ke),so+(ye?.chestZ??0)+tt+.029*ce.advance+pt),To((ye?.chestPitch??ye?.pitch??0)+.057*ce.drive-.068*Ot-re*.38-.077*ot+Fe*.66-.12*ce.arch,Ee*1.4-.094*ce.rollIn+.112*qe+.095*Be+.033*Nt+.171*Ke+.142*mt,C.lean*.074-.153*Ke-.059*ce.rollIn-.082*ce.shift-ut+.071*ce.settle-.049*ce.leanOn-.078*Be+.061*dt),Te(1+Me*.025,1+vt,1)),C.meet?.press&&ti(y,C.meet.press.chest);const Ce=Sn(g.pos,y.pos,.48);Ce.y+=ye?.arch??0,Ce.y+=.066*re+.078*ce.arch-.067*ce.raise+.047*le+.036*Ge+.028*wt+.045*C.crouch,Ce.y+=.055*ce.coil-.061*ce.burst+.069*ce.brake,Ce.z-=.019*re+.014*ot,Ce.y-=.032*ot,Ce.x-=.049*ce.settle+.031*Ke+.011*lt+.029*wt*ce.restSide,Ce.y+=.012*ot,Ce.z-=.013*ot,m.set(Ce,To((ye?.pitch??0)-.6*re+.08*ot+.73*Fe-.16*ce.trail+.103*Ge,.062*mt,0),Te(1+vt+.104*re+.051*ot+.104*le,1+vt+.082*re+.047*ot+.187*le,1.26-.205*re-.073*le));const nt=Te(.53*Ee+.086*Be+C.lean*.087+.058*ce.shift+ut+.069*qe,.417+Lt+.041*re-.564*le-.362*ce.waking-.598*ce.bow-.145*He+.036*be(ce.interest)+.036*ce.arch-.263*ve-.23*C.crouch+vt*.79-.024*ke+.022*ke*xe(2*ze)+C.chin*.055+C.nudge*.023,.692+Mn-.102*re+.047*le+.078*ce.waking+.118*ce.reach-.205*ce.bow+.071*ce.forward+.056*He-.045*be(qe)+.031*ve+.042*C.crouch+C.nudge*.043),Io=ot-Yt;nt.y+=(ia+.028)*ot-(.045-.022*ce.interest)*Io,nt.z-=ot*(ni+.046)-.042*Io,nt.y-=.073*Et,nt.z-=.062*Et,nt.x+=.021*ce.restSide*Et,nt.y-=At*(.112*ot+.036*le),nt.z-=At*(.031*ot+.113*le),nt.x+=.009*ce.leanOn+.86*_t+.075*mt,nt.z-=.13*Yt;const xo=L(.052,.475,C.pitch)*Yt;nt.x+=.06*xo*Math.sign(C.yaw),nt.y+=.024*Yt+.065*xo,nt.y-=.014*be(Ke),nt.z+=.86*pt,nt.z+=.014*ce.advance,nt.y-=.63*bt+.009*ce.follow,nt.z+=.78*tt+.024*ce.follow;const jo=(C.drawBack||0)*(1-ce.drive*.31)*(1-le);nt.z-=.065*jo,nt.y-=.021*jo,ce.leadReach&&(nt.z+=.064*ce.leadReach,nt.y+=.032*ce.leadReach);const co=To(C.pitch-(ce.leadPitch||0)-C.chin*.19+.24*ve+.027*Fe+.039*ke*xe(ze*2-.48),C.yaw,-C.lean*.24+C.roll-.136*ce.tilt);ye&&(nt.x+=_e*.86,nt.y+=ye.headY,nt.z+=ye.headZ,co.slerp(To(ye.gaze),ye.focus*(1-(C.stationLook?.weight||0))));const vo=L(.42,.993,ve)*le;if(nt.x+=(C.maddie?-.019:.021)*ce.restSide*vo,nt.y-=(.009+.757*vt)*vo,nt.z-=.023*vo,C.meet?.head){const{head:je,yaw:it,pitch:Ft}=C.meet,xt=C.stationLook?.weight||0,ft=To(Ae(Ft,C.pitch,xt),Ae(it,C.yaw,xt),je.roll),Bt=Te(je.lateral,je.up,je.forward).multiply(u).applyQuaternion(ft);nt.lerp(Te(je.x,je.y-.727,je.z).sub(Bt),je.weight),co.slerp(ft,je.weight)}k.set(nt,co,u),le&&(ce.muzzle??=Te(),Ro(ce.muzzle.set(0,.344+H,.849).applyMatrix4(k.m),C.heading).add(C.pos),ce.muzzle.y+=t.parent?.position.y??.727);const $e=To(C.pitch*.35+.24*ve+.58*Fe-.18*re,C.yaw*.41+.092*mt,-C.lean*.11+.39*C.roll);ye&&$e.slerp(To(.61*ye.pitch+.39*ye.gaze),ye.focus),w.set(Sn(y.pos,nt,.54),$e);for(let je=0;je<2;je++){const it=z[je],Ft=T[je],xt=je?1:-1,ft=C.ears[je],{swivel:Bt,fold:St,bend:bo}=typeof ft=="number"?{swivel:.81*ft,fold:ft,bend:0}:ft,ko=we(0,xt*(ce.leadEar||0)),mo=co.clone().multiply(To(-.068*Bt-.198*St+.083*ko,xt*(Bt+.159*ko),xt*(.12*Bt-.61*St+.074*ko)));ye?.fold&&mo.multiply(To(-.236*ye.fold,xt*.61*ye.fold,-xt*.56*ye.fold)),it.set(it.p.clone().applyMatrix4(k.m),mo,u),Ft.set(Ft.p.clone().applyMatrix4(it.m),mo.multiply(To(-bo*.88-.068*St,0,-xt*(bo+.131*St))),u)}for(const[je,it]of A.entries())it.solve(C,it.fore?y:g,ae,A[je^2],ye,Le);const Ze=le&&ce.lounge?w0(ce,R,S,o,W,G):null;Z.tail.update(g,C,ae,Ze?.pelvis,ye,Le),$?de(C,Ze,Z):(ee(C),Ze?.apply(!1))}function se(C){const{a:ae,b:$,c:Z}=C.face,Q=t.worldToLocal(C.point.clone()),me=Te();lr.getBarycoord(Q,Te().fromBufferAttribute(f,ae),Te().fromBufferAttribute(f,$),Te().fromBufferAttribute(f,Z),me);const ge=le=>Te().fromBufferAttribute(le,ae).multiplyScalar(me.x).addScaledVector(Te().fromBufferAttribute(le,$),me.y).addScaledVector(Te().fromBufferAttribute(le,Z),me.z),re=me.x*P[2*ae]+me.y*P[2*$]+me.z*P[2*Z];return{point:Q,rest:ge(r),tail:re>.5,current:()=>ge(f),normal:()=>ge(c).normalize()}}return{resident:fe,surface:o,brush:ne,lips:n,toeOcclusion:h,texture:he,rows:q,pose:pe,legs:A,tail:S,head:k,hip:g,chest:y,bindHit:se,rest:r,normal:d,strand:_}}const Hs=new WeakMap,ra=144;function b0(t,o){if(Hs.has(t))return Hs.get(t);const s=[],n=new Int32Array(o.count);for(let a=0;a<t.count;a+=ra){const e=Math.min(a+ra,t.count),i=[];for(let l=a;l<e;l++){const h=t.getX(l);n[h]!==a+1&&(n[h]=a+1,i.push(h))}s.push({start:a,vertices:i})}return Hs.set(t,s),s}const Ys=new WeakMap;function k0({coatSite:t,bindPoint:o}){if(Ys.has(t))return Ys.get(t);const s=[[],[]],n=[];for(let e=0;e<t.count;e++)t.getX(e)===-2&&s[o.getX(e)>0?1:0].push(e);for(const[e,i]of s.entries()){const l=i.length,h=(f,c,r)=>e?n.push(f,c,r):n.push(f,r,c);for(let f=0;f<l/2;f++){const c=i[f],r=i[f+1],d=i[l-f-1],p=i[(l-f)%l];r!==d&&h(c,r,d),c!==p&&h(c,d,p)}}const a=new dr(n,1);return Ys.set(t,a),a}function r1(t){const{index:o,attributes:s,boundingSphere:n}=t.geometry,a=s.position,e=b0(o,a).map(({start:d,vertices:p})=>({start:d,vertices:p,box:new xa})),i=new Eo().setIndex(o);i.attributes=s,i.boundingSphere=n;const l=new ro(i,t.material),h=new fr,f=new Dt,c=new at;let r=-1;return(d,p=!1)=>{if(!d.layers.test(t.layers))return;if(r!==a.version){for(const{vertices:g,box:m}of e){m.makeEmpty();for(let y=0;y<g.length;y++)m.expandByPoint(c.fromBufferAttribute(a,g[y]));m.expandByScalar(1e-8)}r=a.version}l.matrixWorld.copy(t.matrixWorld),l.material=t.material,h.copy(d.ray).applyMatrix4(f.copy(t.matrixWorld).invert());const x=[];for(const{start:g,box:m}of e)h.intersectsBox(m)&&(i.setDrawRange(g,ra),l.raycast(d,x));if(p&&(i.setIndex(k0(s)),i.setDrawRange(0,i.index.count),l.raycast(d,x),i.setIndex(o)),!x.length)return;const u=x.sort((g,m)=>g.distance-m.distance)[0];return u.object=t,u}}function c1(t){const o=new pr(t,t,yi);return o.minFilter=o.magFilter=$t,o.compareFunction=mr,new po(t,t,{depthTexture:o,minFilter:no,magFilter:no})}function l1(t){const{sun:o,walls:s}=t,n=t.openings.filter(c=>c.kind==="door"),a=s.filter(c=>c.outer&&c.kind!=="overhead"&&c.kind!=="wall").map(c=>{const{low:r,top:d}=ur(c.kind,c.vertical?c.z1-c.z0:c.x1-c.x0),p=c.vertical?c.z1-c.z0:c.x1-c.x0;return{w:c,low:r,top:d,area:p*(d-r),x:(c.x0+c.x1)*.5,z:(c.z0+c.z1)*.5}}),e=o.position.clone().sub(o.target.position).normalize(),i={sunDepth:{value:null},sunMatrix:{value:o.shadow.matrix},litRoom:{value:0},key:{value:e}};function l(c,r,d){const p=r-c.x,x=d-c.z;for(const u of s){const g=u.vertical?((u.x0+u.x1)*.5-c.x)/p:((u.z0+u.z1)*.5-c.z)/x;if(!(g>0&&g<1-1e-6))continue;const m=u.vertical?c.z+x*g:c.x+p*g;if(u.vertical?m>=u.z0&&m<=u.z1:m>=u.x0&&m<=u.x1)return!1}return!0}function h(c,r,d){const p=c.vertical?d.x:d.z,x=(c.vertical?(c.x0+c.x1)*.5-r.x:(c.z0+c.z1)*.5-r.z)/p;if(!(x>0))return-1;const u=c.vertical?r.z+x*d.z:r.x+x*d.x;return(c.vertical?u>c.z0&&u<c.z1:u>c.x0&&u<c.x1)?x:-1}function f(){const c=new at(0,1,0),r=new at,d=new at,p={value:0},x={...i,skyAxis:{value:c},skyWeight:p};let u=-1/0,g=0;function m(y,w){if(w-u<.033&&w>=u)return g;const k=u>w?1:1-Math.exp(-12*(w-u));u=w;let z=0,T=0;r.set(0,1e-4,0);for(const{w:A,low:S,top:R,area:b,x:M,z:v}of a){d.set(M-y.x,(S+R)*.5-y.y,v-y.z);const _=d.length();if(_>31)continue;const E=Math.abs(A.vertical?d.x:d.z)/_;if(E<.02)continue;const P=h(A,y,e);if(P>0){const N=y.y+P*e.y;N>S&&N<R&&l(y,y.x+P*e.x,y.z+P*e.z)&&!n.some(U=>{const X=h(U,y,e);return X>0&&X<P&&y.y+X*e.y>gr})&&(T=1)}if(!l(y,M,v))continue;const F=E*b/(_*_+.24*b);z+=F,r.addScaledVector(d,F/_)}return c.lerp(r.normalize(),k).normalize(),p.value+=(Math.min(1.15,z*.69)-p.value)*k,g+=(T-g)*k,g}return{uniforms:x,update:m}}return{uniforms:i,daylight:f,refresh(){i.sunDepth.value=o.shadow.map?.depthTexture,i.litRoom.value=+!!i.sunDepth.value}}}const Xi=`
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
`,lo=768;function M0(t,o,s){const n=new Fo,a=new yr,e=new pn(s.z/-s.x,s.y/-s.x),i=new Map,l=new xa;for(const u of o){if(!u.castShadow||u.material.transparent)continue;u.updateWorldMatrix(!0,!1);const g=u.geometry;if(g.boundingBox||g.computeBoundingBox(),l.copy(g.boundingBox).applyMatrix4(u.matrixWorld),l.min.x>-4.05||l.max.y<.1)continue;const m=u.material.alphaTest>0?u.material.map:null;i.has(m)||i.set(m,new jt({uniforms:{slope:{value:e},mask:{value:m}},side:_o,toneMapped:!1,depthWrite:!1,depthTest:!1,vertexShader:`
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
      ${m?"if(texture2D(mask,surface.xy).a<.42)discard;":""}
      gl_FragColor=vec4(0.,0.,0.,1.);
     }`}));const y=new ro(g,i.get(m));y.matrix.copy(u.matrixWorld),y.matrixAutoUpdate=!1,y.frustumCulled=!1,n.add(y)}const h=new po(lo,lo,{depthBuffer:!1}),f=new Uint8Array(lo*lo*4),c=t.getRenderTarget();n.background=new yo(16777215);try{t.setRenderTarget(h),t.render(n,a),t.readRenderTargetPixels(h,0,0,lo,lo,f)}finally{t.setRenderTarget(c),h.dispose();for(const u of i.values())u.dispose()}const r=new Uint8Array(lo*lo),d=new Uint8Array(r.length);for(let u=0;u<r.length;u++)r[u]=f[u*4];const p=(u,g,m)=>{for(let y=0;y<lo;y++){let w=0;const k=y*lo;for(let z=-m;z<lo;z++)w+=u[k+Math.min(lo-1,z+m)],z>m&&(w-=u[k+z-m-1]),z>=0&&(g[y+z*lo]=Math.round(w/(m+1+Math.min(z,m))))}};for(const u of[7,8,8])p(r,d,u),p(d,r,u+3);const x=new Rn(r,lo,lo,Rs);return x.minFilter=x.magFilter=$t,x.needsUpdate=!0,x}function si(t,o,s){const{width:n,height:a,data:e}=t.image,i=Math.min(n-1.001,Math.max(0,n*o-.5)),l=Math.min(a-1.001,Math.max(0,a*s-.5)),h=Math.floor(l)*n+Math.floor(i),f=c=>Vo.lerp(e[c],e[c+1],i%1);return Vo.lerp(f(h),f(h+n),l%1)/255}function z0(t,o){const s=t.windowMap.value;if(!s)return 1;const n=o.z-(o.x+7.96)*2.21/8,a=o.y+(o.x+7.96)*6.26/8,e=(n+5)*.1,i=a*.1,l=t.canopyShift.value,h=si(t.canopyMap.value,e+.1*l.x*(.92+.13*n),i+.1*l.y*(.92+.13*a));return si(s,e,i)*(1-.94*h)}function h1(t,o,s,n){const a=new po(512,512,{type:fo,generateMipmaps:!0,minFilter:rn,magFilter:$t}),e=new Jo(-7,7,7,-7,.01,3);return e.position.y=2,e.up.set(0,0,-1),e.lookAt(0,0,0),e.layers.set(7),t.traverse(i=>{(i.isLight||i.material===o||i.material===s)&&i.layers.enable(7)}),{texture:a.texture,update(i){const l=i.getRenderTarget();try{n.update(i),i.setRenderTarget(a),i.render(t,e)}finally{i.setRenderTarget(l)}}}}const T0=`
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
`,ks=64,ms=384;function A0(t,o=!0){const s=()=>new po(ks,ks,{depthBuffer:!1,type:fo,minFilter:$t,magFilter:$t});let n=s(),a=s();const e={lastRoom:{value:n.texture},thisRoom:{value:a.texture},exposureStep:{value:1}},i=new Fo,l=new Jo(-1,1,1,-1,.1,2),h=new at,f=[];for(let u=0;u<ms;u++){const g=1-(u+.5)*2/ms,m=Math.sqrt(1-g*g),y=u*2.39996323;f.push(Math.cos(y)*m,g,Math.sin(y)*m,0)}const c=new Rn(new Float32Array(f),ms,1,wa,kn);c.needsUpdate=!0;const r=new jt({defines:o?{SUNROOM:1}:{},uniforms:{room:{value:t},at:{value:h},rays:{value:c}},depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
   uniform samplerCube room;
   uniform sampler2D rays;
   uniform vec3 at;
   void main(){
    vec2 st=(gl_FragCoord.xy-.5)/${ks-1}.*2.-1.;
    vec3 n=vec3(st,1.-abs(st.x)-abs(st.y));
    n.xy-=sign(st)*max(0.,-n.z);
    n=normalize(n);
    vec3 sum=vec3(0.);
    float sky=0.,glass=0.,total=0.;
    for(int i=0;i<${ms};i++){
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
   }`}),d=new ro(new wi(2,2),r);d.frustumCulled=!1,i.add(d);let p=-1,x=!1;return{uniforms:e,update(u,g,m){if(m){const y=u.getRenderTarget(),w=n;n=a,a=w,h.copy(m);try{u.setRenderTarget(a),u.render(i,l)}finally{u.setRenderTarget(y)}e.lastRoom.value=n.texture,e.thisRoom.value=a.texture,p>=0&&(x=!0),p=g}e.exposureStep.value=x?Vo.smoothstep(g-p,0,.386):1}}}const Wi=`
uniform sampler2D lastRoom,thisRoom;
uniform float exposureStep;
vec4 irradiance(vec3 n){
 vec2 p=n.xy/max(.0001,dot(abs(n),vec3(1.)));
 if(n.z<0.)p=(1.-abs(p.yx))*mix(vec2(-1.),vec2(1.),step(vec2(0.),p));
 vec2 uv=.5+p*(.5-.5/${ks}.);
 return mix(textureLod(lastRoom,uv,0.),textureLod(thisRoom,uv,0.),exposureStep);
}
`,ca=T0+Wi+`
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
`,Mt=192,Ki=Mt/16;function S0(t,o){const s=new Uint8Array(Mt*Mt*Mt*4),n=new Uint8Array(Mt*Mt*Mt),a=[],e=new at(8,.25,8),i=o.clone().normalize(),l=new at,h=l.clone(),f=l.clone(),c=l.clone();for(const x of t){const{material:u,geometry:g}=x;if(!x.castShadow||u.transparent)continue;x.updateWorldMatrix(!0,!1);const m=g.attributes.position,y=g.index?.array,w=u.vertexColors&&g.attributes.color,k=u.color.clone();u.name.includes("leaves")?k.setRGB(.07,.16,.034):u.name.includes("pot")?k.setRGB(.24,.088,.04):u.name.includes("sofa")||u.name.includes("chair")?k.setRGB(.135,.078,.042):u.name.includes("table")?k.setRGB(.27,.125,.055):u.map&&k.multiply(new yo().fromArray(u.userData.meanAlbedo??[.29,.19,.123]));const z=u.alphaTest>0?86:255,T=(A,S)=>A.fromBufferAttribute(m,y?y[S]:S).applyMatrix4(x.matrixWorld).add(e).multiplyScalar(Ki);for(let A=0,S=y?.length??m.count;A<S;A+=3){T(l,A),T(h,A+1),T(f,A+2),h.sub(l),f.sub(l);const R=c.crossVectors(h,f).normalize().dot(i),b=Math.round(255*(u.side===_o?Math.abs(R):Math.max(0,R))),M=y?y[A]:A,v=z*Math.min(.92,k.r*(w?w.getX(M):1)),_=z*Math.min(.92,k.g*(w?w.getY(M):1)),E=z*Math.min(.92,k.b*(w?w.getZ(M):1)),P=Math.max(1,Math.ceil(1.4*h.length())),F=Math.max(1,Math.ceil(1.4*f.length()));for(let N=0;N<=P;N++){const U=N/P,X=l.x+U*h.x,B=l.y+U*h.y,D=l.z+U*h.z;for(let O=0;O<=(1-U)*F;O++){const H=O/F,te=Math.floor(X+f.x*H),J=Math.floor(B+f.y*H),ie=Math.floor(D+f.z*H);if(te<0||te>=Mt||J<0||J>=Mt||ie<0||ie>=Mt)continue;const ne=4*(te+Mt*(J+Mt*ie));if(!s[ne+3])a.push(ne);else if(n[ne>>2]>b)continue;n[ne>>2]=b,s[ne]=v,s[ne+1]=_,s[ne+2]=E,s[ne+3]=z}}}}const r=i.y/-i.x,d=i.z/-i.x;for(const x of a){const u=x/4%Mt,g=Math.floor(x/(4*Mt))%Mt,m=Math.floor(x/(4*Mt*Mt));let y=n[x>>2]/255;for(let w=2;y>.03&&w<=u;w++){const k=Math.round(g+r*w),z=Math.round(m+d*w);if(k>=Mt||z<0||z>=Mt){y=0;break}const T=s[4*(u-w+Mt*(k+Mt*z))+3];y*=1-T/255}s[x]*=.22+.78*y,s[x+1]*=.22+.68*y,s[x+2]*=.22+.59*y}const p=new xi(s,Mt,Mt,Mt);return p.minFilter=rn,p.magFilter=$t,p.generateMipmaps=!0,p.needsUpdate=!0,p}function R0(){const o=document.createElement("canvas");o.width=o.height=768;const s=o.getContext("2d");let n=9314;const a=()=>(n=Math.imul(n,48271)>>>0)/4294967296;s.scale(768/10,768/10),s.translate(5,0),s.strokeStyle=s.fillStyle="white",s.lineCap="round";function e(r,d,p,x,u){const g=r+x*Math.cos(p),m=d+x*Math.sin(p);if(s.lineWidth=.035*x+.006*u,s.beginPath(),s.moveTo(r,d),s.quadraticCurveTo((r+g)*.5,(d+m)*.5+.091*x,g,m),s.stroke(),u<2)for(let y=0;y<11;y++){const w=a()*2*Math.PI,k=.047+.083*a(),z=.356*Math.sqrt(a());s.beginPath(),s.ellipse(g+z*Math.cos(w),m+z*Math.sin(w),k,k*(.3+.36*a()),w,0,2*Math.PI),s.fill()}u&&(e(g,m,p+.13+.51*a(),x*(.55+.22*a()),u-1),e(g,m,p-.12-.62*a(),x*(.58+.17*a()),u-1))}e(-5.11,4.08,.69,1.58,5),e(-5.12,7.39,.22,1.21,4),e(5.23,3.16,2.41,1.86,5),e(3.51,10.21,-2.18,1.38,5);const i=s.getImageData(0,0,768,768).data,l=new Uint8Array(768*768),h=new Uint8Array(l.length);for(let r=0;r<l.length;r++)l[r]=i[r*4+3];function f(r,d,p){for(let x=0;x<768;x++){const u=x*768;let g=0;for(let m=-p;m<768;m++)g+=r[u+Math.min(m+p,767)],m>p&&(g-=r[u+m-p-1]),m>=0&&(d[x+768*m]=g/(p+1+Math.min(p,m)))}}for(const r of[4,4,5])f(l,h,r),f(h,l,r);const c=new Rn(l,768,768,Rs);return c.minFilter=c.magFilter=$t,c.needsUpdate=!0,c}const ss=`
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
`,L0=ss+`
 varying vec3 chamber;
 uniform highp sampler3D daylight;
 // Accumulate the nearest solid angles first. Each doubling of a cone's
 // diameter spans twice as many voxels across a thin sheet of material.
 vec4 gatherRoom(vec3 p,vec3 axis){
  vec4 light=vec4(0.);
  float radius=1.25;
  for(int i=0;i<6;i++){
   vec3 q=p+axis*radius;
   vec4 cell=textureLod(daylight,q/${Mt}.,max(0.,log2(radius)-1.54));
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
  vec3 coord=(p+vec3(8.,.25,8.))*${Ki}.+n*1.1;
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
`;function f1(t,o,s){const n={windowMap:{value:null},windowReady:{value:0},canopyMap:{value:R0()},canopyShift:{value:new pn}},a=new xi(new Uint8Array(4),1,1,1);a.needsUpdate=!0;const e=[],i=new Set,l={value:a},h=f=>{f.traverse(c=>{if(!c.isMesh||!c.material.isMeshStandardMaterial)return;e.push(c);const r=c.material;if(i.has(r))return;i.add(r);const d=r.onBeforeCompile,p=r.customProgramCacheKey();r.customProgramCacheKey=()=>p+"-room",r.onBeforeCompile=function(x,u){d.call(this,x,u),x.uniforms.daylight=l,Object.assign(x.uniforms,n),x.vertexShader=`varying vec3 chamber;
`+x.vertexShader.replace("#include <project_vertex>",`
     #include <project_vertex>
     chamber=(modelMatrix*vec4(transformed,1.)).xyz;
    `),x.fragmentShader=L0+x.fragmentShader.replace("#include <aomap_fragment>",`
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
    `)}})};for(const f of t.children)h(f);return{register:h,uniforms:n,bake(){l.value=S0(e,o.position),a.dispose(),n.windowMap.value=M0(s,e,o.position),n.windowReady.value=1},wind(f){n.canopyShift.value.set(.98+.041*Math.sin(.46*f)+.018*Math.sin(1.27*f),-.32+.027*Math.sin(f*.63+.24))}}}function _0(t,o){const s=new wr(384,{type:fo,generateMipmaps:!0,minFilter:rn}),n=A0(s.texture),a=new xr(.032,36,s);let e=-1,i=-1;const l=new at(100,100,100),h=new at;return{tex:s.texture,uniforms:n.uniforms,capture(f,c,r){n.update(f,c.time),h.set(0,.474,.83).applyMatrix4(r);const d=o.children.length;if(e>=0&&c.time-e<.45||i===d&&c.time>2.2&&h.distanceToSquared(l)<.57)return;a.position.copy(h);const p=t.visible,x=f.shadowMap.autoUpdate;try{t.visible=!1,f.shadowMap.autoUpdate=!1,a.update(f,o)}finally{t.visible=p,f.shadowMap.autoUpdate=x}n.update(f,c.time,h),e=c.time,i=d,l.copy(h)}}}const E0=`
 centroid varying vec3 at,worldPoint;
 void main(){
  at=position;worldPoint=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(at,1.);
 }`,F0=Wi+`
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
 mat2 yaw=turn(side*gaze.x-${_s-ji}-gaze.z);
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
  float fill=screened*smoothstep(.04,.54,skyWeight)*(1.-.71*smoothstep(.03,.74,beam));
  float luma=dot(color,vec3(.213,.715,.072));
  color=mix(color,vec3(.968,1.,1.032)*luma,.41*fill*pupil);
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
 // A clean tear film returns the brightest window edges. Let
 // the room probe and the turning dome determine their position.
 float contrast=dot(roomRay-.89*low,vec3(.213,.715,.072));
 float paneEdge=smoothstep(.019,.39,contrast);
 vec3 reflectedRoom=mix(roomRay,low,.33*(1.-luminous));
 radiance+=adult*viewSky*((.8+4.6*paneEdge)*reflectedRoom+glass*low);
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
}`,ai=new WeakMap;function I0(t){const o=ai.get(t);if(o){const a=new Eo().setIndex(o.index);for(const[e,i]of Object.entries(o.attributes))a.setAttribute(e,i);return a}const s=new ya(.0515,192,144),n=s.attributes.position;for(let a=0;a<n.count;a++){if(n.getZ(a)<=0)continue;const e=Math.max(0,1-(n.getX(a)**2+n.getY(a)**2)/.0398**2);n.setZ(a,n.getZ(a)+.0034*e*e)}return s.computeVertexNormals(),t&&ai.set(t,s),s}function d1(t,o,s,n,a,e,i=[1,1,1]){const l=I0(a),h=a??_0(t.parent,s),f=[-1,1].map(u=>{const g=new Rn(new Float32Array(514),257,1,va,kn);g.minFilter=g.magFilter=no;const m={...e?.uniforms??n,...h.uniforms,rimTex:{value:g},side:{value:u},nasalShift:{value:0},adult:{value:0},blink:{value:0},dilation:{value:.34},gaze:{value:new at},orient:{value:new mi},irisTone:{value:new at(...i)},irisTex:{value:o},room:{value:h.tex}},y=new jt({uniforms:m,vertexShader:E0,defines:e?{HOUSE:1}:{},fragmentShader:(e?Xi:ss)+F0}),w=new ro(l,y);return w.name="Cornea and anterior chamber",w.position.set(Ma*u,ts,Gn-.0018*u),w.rotation.y=u*_s,w.scale.x=u,w.updateMatrix(),t.add(w),{side:u,ball:w,u:m}}),c=new Dt,r=new at,d=new at;let p=0;function x(u,g,m,y,w=1){h.capture(m,u,g);const k=Math.max(0,Math.min(.1,u.time-p));r.setFromMatrixColumn(g,2).normalize();const z=Math.max(0,e?r.dot(e.uniforms.key.value):-.78*r.x+.618*r.y-.19*r.z);d.set(0,ts,Gn+.051).applyMatrix4(g);const T=e?e.update(d,u.time):z0(n,d),A=Math.max(.23*u.alert,.157*(u.attention??0))+.12*(u.hunt?.load||0),S=Math.max(0,e?e.uniforms.skyWeight.value*r.dot(e.uniforms.skyAxis.value):-.893*r.x+.447*r.y),R=.31*S+(.23+.46*T)*z,b=.418*R/(R+.366),M=u.maddie?.077*R/(.11+R):0,v=Math.min(.9,.491+A*(1-.25*S)+.028*u.pleasure-b-M+.01*u.breath),_=y?1-w:0,E=_?u.gazeX+_*(y.gazeX-u.gazeX):u.gazeX,P=_?u.gazeY+_*(y.gazeY-u.gazeY):u.gazeY;for(const{u:F,side:N,ball:U}of f){F.adult.value=+!!u.maddie;const X=Gn-.0018*N+(u.maddie?Oi:0);U.position.z!==X&&(U.position.z=X,U.updateMatrix()),c.multiplyMatrices(g,U.matrix),r.setFromMatrixColumn(c,2),F.orient.value.setFromMatrix4(c).multiplyScalar(1/r.length());const B=v<F.dilation.value?5.9:2.7;F.dilation.value+=(v-F.dilation.value)*(1-Math.exp(-k*B));const D=oa(u,N);F.blink.value=_?D+_*(oa(y,N)-D):D,F.nasalShift.value=Ni(F.blink.value);const O=F.rimTex.value;for(let H=0;H<=256;H++){const[te,J]=qi(H/128-1,F.blink.value,N,P,u.maddie);O.image.data[H*2]=te,O.image.data[H*2+1]=J}O.needsUpdate=!0,F.gaze.value.set(E*Pi,P*Di(u.track)-Ci,u.vergence??0)}p=u.time}return Object.assign(x,{room:h.uniforms})}function P0(t,o,s,n){const a=o.geometry,e=1536,i=new po(e,e,{type:fo,format:va,minFilter:rn,magFilter:$t,generateMipmaps:!0}),l=new Jo(-1.88,1.88,1.88,-1.88,.1,5.3),h=new Fo;h.background=new yo(16777215);const f=`
  void main(){
   float d=gl_FragCoord.z*2.-1.;
   gl_FragColor=vec4(d,d*d,0.,1.);
  }`;function c(R,b){const M=new jt({uniforms:s,vertexShader:b,fragmentShader:f,side:_o,toneMapped:!1}),v=new ro(R,M);return v.frustumCulled=!1,h.add(v),v}const r="void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";c(t.geometry,r);const d=t.getObjectByName("Tongue curl"),p=c(d.geometry,r);p.matrixAutoUpdate=!1;const x=new Ls;for(const[R,b]of Object.entries(a.attributes))x.setAttribute(R,b);x.setIndex(a.index),x.instanceCount=Math.min(368e3,a.instanceCount);const g=(R=>n.slice(0,n.indexOf(" vec4 view="))+`
    vec4 v=modelViewMatrix*vec4(h,1.);
    vec3 t=mat3(modelViewMatrix)*tangent;
    v.xy+=normalize(vec2(-t.y,t.x)+vec2(.0001))*position.x*${R};
    gl_Position=projectionMatrix*v;
  }`)(".00125*(1.-.8*u)");c(x,g);const m=new Dt,y=new ro(new wi(2,2),new jt({vertexShader:"void main(){gl_Position=vec4(2.,2.,2.,1.);}",fragmentShader:"void main(){discard;}",colorWrite:!1,depthWrite:!1,side:_o}));y.name="Groom shadow",y.frustumCulled=!1,y.castShadow=!0,y.customDepthMaterial=new jt({uniforms:{front:{value:i.texture},fromLight:{value:m}},vertexShader:`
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
   }`}),t.add(y);const w=new po(e,e,{depthBuffer:!1,type:fo,format:wa,magFilter:$t,minFilter:rn,generateMipmaps:!0}),k=new Fo;k.background=new yo(0);const z=new jt({uniforms:s,side:_o,depthWrite:!1,depthTest:!1,blending:ba,blendEquation:vr,blendSrc:An,blendDst:An,transparent:!0,toneMapped:!1,vertexShader:g,fragmentShader:`
    uniform sampler2D opticalMap;
    void main(){
     vec2 uv=gl_FragCoord.xy/vec2(textureSize(opticalMap,0));
     float front=textureLod(opticalMap,uv,0.).x;
     float x=(gl_FragCoord.z*2.-1.-front)*2.6;
     // Integrals of density up to 2, 7, 16 and 38 mm in model units.
     gl_FragColor=clamp((vec4(.0074,.026,.059,.141)-x)/vec4(.0074,.0186,.033,.082),0.,1.);
    }`});z.forceSinglePass=!0;const T=new ro(x,z);T.frustumCulled=!1,k.add(T),s.deepMap={value:w.texture};const A=new Dt,S=new Dt;return s.opticalMap={value:i.texture},s.lightSpace={value:S},R=>{p.visible=d.visible,p.visible&&(p.matrix.copy(d.matrix),p.matrixWorldNeedsUpdate=!0),A.copy(t.parent.matrix).invert(),l.position.copy(s.sun.value).transformDirection(A).multiplyScalar(2.7),l.lookAt(0,0,0),l.updateMatrixWorld(),S.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),m.copy(S).invert();const b=R.getRenderTarget();try{R.setRenderTarget(i),R.render(h,l),R.setRenderTarget(w),R.render(k,l)}finally{R.setRenderTarget(b)}}}const za=`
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
`,No=()=>new at;function C0(t,o){const s=No(),n=No(),a=No(),e=No(),i=No(),l=No(),h=[No(),No(),No()],f=No().set(0,1,0);let c=0,r=1,d=0;const p=t.legs.filter(m=>m.fore),x=[.066,.066,.099];function u(m,y){const w=t.head.m.elements;s.set(w[1],w[5],w[9]),r=s.length(),s.multiplyScalar(1/r),c=(w[13]+.706)/r,d=2;for(let k=0;k<2;k++){const z=p[k].foot;h[k].copy(z.p).add(n.set(0,-.004,.031)).applyMatrix4(z.m).applyMatrix4(y)}if(m.toy){const k=h[d++];k.copy(m.toy).sub(m.pos).applyAxisAngle(f,-m.heading),k.y-=.727,k.applyMatrix4(y)}}function g(m,y,w,k){l.fromBufferAttribute(m,w);const z=k*o;let T=l.dot(s)+c<z?1:0;for(let A=0;A<d;A++)h[A].distanceToSquared(l)<(z+x[A])**2&&(T|=2<<A);if(T)for(let A=0;A<9;A++){let S=12e-6,R=0;for(let v=1;v<=o;v++){if(n.fromBufferAttribute(m,w+2*v),T&1){const _=-(n.dot(s)+c);_>S&&(e.copy(s),S=_,R=v)}for(let _=0;_<d;_++){if(!(T&2<<_))continue;a.subVectors(n,h[_]);const E=x[_]/r-a.length();E>S&&(e.copy(a).normalize(),S=E,R=v)}}if(!R)break;let b=0;for(let v=0;v<R;v++){const _=(v+.5)/R;i.fromBufferAttribute(y,w+2*v),b+=k*_*(2-_)*Math.max(.055,1-i.dot(e)**2)}const M=Math.min(.69,S*1.005/b);n.copy(l);for(let v=0;v<=o;v++){const _=w+2*v,E=Math.min(1,(v+.5)/R);i.fromBufferAttribute(y,_).addScaledVector(e,M*E*(2-E)).normalize();for(let P=_;P<_+2;P++)m.setXYZ(P,n.x,n.y,n.z),y.setXYZ(P,i.x,i.y,i.z);n.addScaledVector(i,k)}}}return{prepare:u,bend:g}}const Es=[];for(const t of[-1,1])for(let o=0;o<4;o++)for(let s=0;s<4;s++){const n=o*4+s+.23*t,a=.03+.0138*s+.0034*(o%2)+.0029*Math.sin(15*n),e=.343+.009*o+.0028*Math.cos(9*n)+(.11+.037*o)*(a-.049)-2.7*(a-.051)**2;Es.push({x:t*a,y:e,row:o,k:s,side:t})}function j0(){const s=new Uint8Array(131072);for(const{x:a,y:e,k:i,row:l}of Es){const h=(a+.128)*2e3,f=(e-.28)*2e3,c=4.9+.48*i+.85*Math.sin(l*13+i+.13*a);for(let r=Math.floor(f)-17;r<=f+17;r++)for(let d=Math.floor(h)-17;d<=h+17;d++){const p=((d+.5-h)**2+.81*(r+.5-f)**2)/(c*c);s[r*512+d]=Math.max(s[r*512+d],Math.round(177*Math.exp(-p)+76*Math.exp(-p*.34)))}}const n=new Rn(s,512,256,Rs);return n.magFilter=n.minFilter=$t,n.needsUpdate=!0,n}function D0(t,o,s,n,a){if(s<.884||o<.321||o>.405||Math.abs(t)>.117)return 1;let e=0,i=0,l=0;for(const h of Es){const f=(t-h.x)*h.side;if(f<-.015||f>.022)continue;const c=o-h.y-(.12+.038*h.row)*f;if(Math.abs(c)>.015)continue;const r=.0039+42e-5*h.k,d=(f/r)**2+(c/.0036)**2,p=Math.exp(-d*1.33),x=Math.exp(-((Math.sqrt(d)-1.42)**2)*2.5),u=Math.exp(-(((f-.003)/.009)**2+(c/.0043)**2));e+=c*195*u,i+=p,l+=x}return n[a]+=.59*Math.sign(t)*e,n[a+2]+=.43*l-.81*i,1-.72*i+.16*l}function N0(t){const o=t.hitTest?null:new ro(t.surface,new vn({side:_o})),s=new br(Te(),Te(0,0,-1)),n=Te(),a=t.surface.attributes.position;return(e,i)=>{s.ray.origin.set(e,i,1.1);const l=e+","+i;let h=t.follicles?.get(l);h||(h=t.hitTest?t.hitTest(s):s.intersectObject(o,!1)[0],t.follicles?.set(l,{face:h.face,barycoord:h.barycoord}));const{a:f,b:c,c:r}=h.face,d=h.barycoord;return(p,x)=>p.fromBufferAttribute(a,f).multiplyScalar(d.x).addScaledVector(n.fromBufferAttribute(a,c),d.y).addScaledVector(n.fromBufferAttribute(a,r),d.z).applyMatrix4(x)}}let xn;function u1(t,o,s={}){const n=[],a=[],e=[],i=N0(o),l=41,h=C0(o,l),f=[-1,1].flatMap(T=>[0,1,2,3].map(A=>({side:T,k:A,row:4,x:T*(.063+.012*A+.006*Ye(A*4.53+T)),y:.528+.006*A+.006*xe(7*A+T)})));for(const{side:T,k:A,row:S,x:R,y:b}of[...Es,...f]){const M=S===4,v=S*4+A,_=xe(v*39.35+T),E=Ye(73*v+.57*T),P=Ye(45.67*v+1.03*T+.27*_),F=M?.099+.019*A+.022*E:(.193+.037*A+.033*_+.034*P)*((T<0?[3,8,13]:[1,7,12]).includes(v)?.61:1),N=M?.37+.28*E:.443-.096*A+.142*E+.062*_,U=M?1.16-.135*A+.16*P:-.321+.187*S+.09*_+.083*E,X=M?.46+.16*E:.29+.128*_+.058*A,B=M?.212+.121*_:.748+.248*E+.193*P+.099*(3-S),D=n.length*2*(l+1);if(n.push({side:T,anchor:i(R,b),length:F,f:D,brow:M,azimuth:N,elevation:U,sweep:X,droop:B,a:_,b:E,c:P}),xn)continue;const O=v===7?.28:(M?.511:.69)+.17*_+.061*P,H=(M?.412:.69+.059*A)+.13*E+.069*P;for(let te=0;te<=l;te++){const J=te/l;for(let ne of[-1,1])a.push(ne,J,O*(.32+.68*L(.014,.147,J)),H*(.65+.35*L(0,.075,J)));const ie=D+te*2;te<l&&e.push(ie,ie+1,ie+2,ie+2,ie+1,ie+3)}}const c=new Eo;xn?c.setIndex(xn.index):(c.setIndex(e),xn={index:c.index,width:new Ss(a,4)});const r=new Qt(new Float32Array(xn.width.count*3),3),d=r.clone();c.setAttribute("position",r),c.setAttribute("axis",d),c.setAttribute("widthColor",xn.width);const p=Object.assign(s,{skull:{value:o.head.m},height:{value:1},maddie:{value:0}}),x=new jt({side:_o,transparent:!0,depthWrite:!0,uniforms:p,defines:s.skyAxis?{HOUSE:1}:{},vertexShader:(s.skyAxis?Xi:za+ss)+`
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
 }`});x.forceSinglePass=!0;const u=new ro(c,x);u.frustumCulled=!1,u.renderOrder=5,t.add(u);const g=new pn,m=new Dt,y=Te();let w=0,k=0,z=-1;return(T,A)=>{m.copy(o.head.m).invert(),h.prepare(T,m);const S=z<0?1:T.time-z;w+=(T.yaw-w)*(1-Zt(-S*15)),k+=(T.pitch-k)*(1-Zt(-S*17)),z=T.time;const R=.34*Math.tanh((w-T.yaw)*2.54),b=.26*Math.tanh((k-T.pitch)*2.61);x.uniforms.maddie.value=T.maddie?1:0,x.uniforms.height.value=A.getDrawingBufferSize(g).y;for(const{side:M,anchor:v,length:_,f:E,brow:P,azimuth:F,elevation:N,sweep:U,droop:X,a:B,b:D,c:O}of n){v(y,m);const H=M<0?T.face.left:T.face.right,te=.363*T.face.reach-.19*T.sleep+.063*T.face.lift-.18*T.annoy+.028*T.breath+.076*T.face.scent,J=(P?.22:1)*(te-.48*H+.11*T.swat),ie=.064*T.chin-.082*T.sleep+.027*xe(T.time*2+B*.4)*T.walk+.12*H,ne=T.maddie&&!P,oe=ne?.234+.115*O-.202*N:0,ee=ne?.044+.036*B+.026*H:0,I=ne?L(-.102,.176,N):0,j=ne?.103+.431*I:0,q=ne?J-(.35+.54*I)*Math.max(0,J):J,G=ne?.84*Math.max(0,F+ee-.421):0,W=F-G,he=N-.147*I,de=_/l;let ue=y.x,fe=y.y,pe=y.z-.0012;for(let se=0;se<=l;se++){const C=se/l,ae=C*C,$=(.012*D+.032*ae)*xe(C*(6.17+2.91*B)+O*4.7),Z=j?j*(.54+.46*L(.008,.185,C)):0,Q=W-Z+ee*(1-1.7*ae)+q-U*(.77*C+.23*ae)+$-M*R*ae,me=he+ee*(1-1.6*C)+ie-X*(.35*C+.65*ae)-oe*C+.63*$+b*ae,ge=M*Ye(me)*Ye(Q),re=xe(me),le=Ye(me)*xe(Q);for(let ve=0;ve<2;ve++)r.setXYZ(E+2*se+ve,ue,fe,pe),d.setXYZ(E+2*se+ve,ge,re,le);ue+=de*ge,fe+=de*re,pe+=de*le}P||h.bend(r,d,E,de)}r.needsUpdate=d.needsUpdate=!0}}function O0(t){const{rest:o,texture:s,rows:n}=t,a=s.image.data,e=n*512*4,{min:i,max:l,floor:h,sqrt:f}=Math,c=[],r=[];for(let A=0;A<o.count;A++){const S=o.getY(A),R=o.getZ(A);R<-.536||(S<-.352&&c.push(4*A),S>-.293&&S<.143&&R<.751&&r.push(4*A))}const d=new Float32Array(4*o.count),p=32,x=p*p,u=new Int32Array(p*x),g=new Int32Array(u.length),m=new Float32Array(c.length*6),y=new Int32Array(c.length),w=16*(x+p+1),k=1/Math.sqrt(183);let z=!1;function T(A){const S=i(1,1.51*l(A.lie,A.sit,A.stretch*.63));if(z&&d.fill(0),z=S>.001,!!z){u.fill(0);for(let R=0;R<c.length;R++){const b=c[R],M=w+h(9*a[b])+p*h(9*a[b+1])+x*h(9*a[b+2]);y[R]=M,u[M]+=6}for(let R=0,b=0;R<u.length;R++)b+=u[R],u[R]=g[R]=b;for(let R=0;R<c.length;R++){const b=c[R],M=u[y[R]]-=6;m[M]=a[b],m[M+1]=a[b+1],m[M+2]=a[b+2],m[M+3]=a[b+e],m[M+4]=a[b+e+1],m[M+5]=a[b+e+2]}for(const R of r){if(a[R+1]>-.14)continue;const b=R+e,M=b+e,v=a[b],_=a[b+1],E=a[b+2],P=a[M],F=a[M+1],N=a[M+2],U=.044-.016*l(0,-o.getY(R/4)*3),X=.645*U-U*(v*P+_*F+E*N),B=a[R]+X*v+U*P,D=a[R+1]+X*_+U*F,O=a[R+2]+X*E+U*N;let H=0,te=0,J=0,ie=1e-4,ne=0,oe=0;const ee=h(9*(B+k)),I=h(9*(D+k))*p,j=h(9*(O+k))*x;for(let he=h(9*(B-k));he<=ee;he++)for(let de=h(9*(D-k))*p;de<=I;de+=p)for(let ue=h(9*(O-k))*x;ue<=j;ue+=x){const fe=w+he+de+ue;for(let pe=u[fe],se=g[fe];pe<se;pe+=6){const C=B-m[pe],ae=D-m[pe+1],$=O-m[pe+2],Z=1-183*(C*C+ae*ae+$*$);if(Z<=0)continue;const Q=m[pe+3],me=m[pe+4],ge=m[pe+5],re=.66-.69*(v*Q+_*me+E*ge),le=C*Q+ae*me+$*ge,ve=1.06+18*le;if(re<=0||ve<=0)continue;const ke=Z*Z*i(1,re,ve);H+=Q*ke,te+=me*ke,J+=ge*ke,ie+=ke,oe+=le*ke,ne=l(ne,ke)}}if(ne===0)continue;const q=i(0,v*H+_*te+E*J),G=i(1,l(0,(.023-oe/ie)*22)),W=.306*S*G*G*(3-2*G)*ne/l(.48*ie,f(H*H+te*te+J*J));H-=.84*q*v,te-=.84*q*_,J-=.84*q*E,d[R]=H*W,d[R+1]=te*W,d[R+2]=J*W}}}return{force:d,update:T}}const la=.023,Ts=96,ha=8,fa=12,ii=`
 const float cell=${la};
 const vec3 box=vec3(${Ts}.,${Ts*2}.,${ha*fa}.);
 const vec2 tiles=vec2(${ha}.,${fa}.);
 vec3 layer(vec3 p){return (p.xzy-vec3(0.,0.,.31))/cell+.5*box;}
 vec2 coord(vec2 base,float slice){
  return (base+vec2(mod(slice,tiles.x),floor(slice/tiles.x)))/tiles;
 }
`;function B0(t,o,s,n,a,e){const i=new po(Ts*ha,Ts*2*fa,{type:fo,depthBuffer:!1,minFilter:$t,magFilter:$t}),l=new po(512,s.rows.value,{type:fo,depthBuffer:!1,minFilter:no,magFilter:no}),h=new Fo,f=new Fo,c=new Jo(-1,1,1,-1,.01,1),r=new Eo,d=new Eo;for(const w in o.attributes)r.setAttribute(w,o.attributes[w]);for(const w of["position","normal"])d.setAttribute(w,t.geometry.attributes[w]);const p=Math.floor(r.attributes.position.count/7);r.setIndex(new Qt(Uint32Array.from({length:p},(w,k)=>k*7),1));const x={depthWrite:!1,depthTest:!1,toneMapped:!1};for(const w of[0,1]){const k=new cn(r,new jt({...x,transparent:!0,blending:ba,blendSrc:An,blendDst:An,uniforms:{...s,worldFromBody:{value:e.matrix},next:{value:w},mass:{value:a/(p*la*la)}},vertexShader:ii+`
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
    }`}));k.frustumCulled=!1,h.add(k)}const u=38,g=Array.from({length:u},(w,k)=>{const z=1-2*(k+.5)/u,T=Math.sqrt(1-z*z),A=k*2.399963+.171;return new at(T*Math.cos(A),z,T*Math.sin(A))}),m=new cn(d,new jt({...x,uniforms:{field:{value:i.texture},dirs:{value:g},worldFromBody:{value:e.matrix}},vertexShader:ii+`
   uniform vec3 dirs[${u}];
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
    for(int i=0;i<${u};i++){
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
    gl_Position=vec4(2.*(id+.5)/vec2(512.,${l.height}.)-1.,0.,1.);
    gl_PointSize=1.;
   }`,fragmentShader:"varying vec4 returned;void main(){gl_FragColor=returned;}"}));m.frustumCulled=!1,f.add(m),s.coatBounce={value:l.texture};const y=new yo;return w=>{const k=w.getRenderTarget(),z=w.getClearAlpha();w.getClearColor(y);try{w.setClearColor(0,0),w.setRenderTarget(i),w.render(h,c),w.setRenderTarget(l),w.render(f,c)}finally{w.setClearColor(y,z),w.setRenderTarget(k)}}}const As=224,da=.0089,ua=16,Zi=`
 const vec3 cells=vec3(${As}.,${As*2}.,${ua**2}.);
 const float pitch=${da};
 vec3 voxel(vec3 p){
  return (p.xzy-vec3(0.,0.,.319))/pitch+cells*.5;
 }
 vec2 tile(float z){
  return vec2(mod(z,16.),floor(z/16.));
 }
`,U0=Zi+`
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
`;function q0(t,o,s,n,a,e){const i=new po(As*ua,As*ua*2,{format:Rs,type:fo,depthBuffer:!1,minFilter:$t,magFilter:$t}),l=new po(2048,Math.ceil(o.instanceCount/2048),{depthBuffer:!1,minFilter:no,magFilter:no}),h=new Jo(-1,1,1,-1,0,1),f=n.slice(0,n.indexOf(" vec4 view=")),c=new Eo;for(const g of["home","tri","bc","gene","lock","part","swath","rate"]){const m=o.attributes[g];m.stride=m.itemSize,c.setAttribute(g,new ka(m,m.stride,0,m.normalized))}c.setAttribute("position",c.getAttribute("home"));const r=(g,m)=>{const y=new Fo;y.background=new yo(0);for(const w of g){const k=new cn(c,new jt({...m,toneMapped:!1,depthTest:!1,depthWrite:!1,uniforms:{...m.uniforms,zSlice:{value:w}}}));k.frustumCulled=!1,y.add(k)}return y},d={...s,toRoom:{value:e.matrix},mass:{value:a/(da*da*o.instanceCount)}},p=r([0,1],{uniforms:d,transparent:!0,blending:ba,blendSrc:An,blendDst:An,vertexShader:Zi+`
   uniform float mass,zSlice;
   varying float amount;
   attribute float rate;
  `+f.replace("float u=position.y;","float u=.014+.98*fract(gene.x*41.631);")+`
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
   }`}),x=r([0],{uniforms:{...d,densityMap:{value:i.texture}},vertexShader:U0+`
   uniform mat4 toRoom;
   varying vec4 illumination;
  `+f.replace("float u=position.y;","float u=.84;").replace(" vec4 origin=readPoint(0);",`
   if(gene.y<=.008){
    gl_Position=vec4(2.,2.,2.,1.);
    gl_PointSize=1.;
    illumination=vec4(1.);
    return;
   }
   vec4 origin=readPoint(0);`)+`
   ivec2 pixel=ivec2(gl_VertexID%2048,gl_VertexID/2048);
   gl_Position=vec4((vec2(pixel)+.5)/vec2(2048.,${l.height}.)*2.-1.,0.,1.);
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
  }`,fragmentShader:"varying vec4 illumination;void main(){gl_FragColor=illumination;}"});s.coatVolume={value:l.texture};const u=B0(t,c,s,f,a,e);return(g,m)=>{const y=g.getRenderTarget();try{(m<0||m===1)&&(g.setRenderTarget(i),g.render(p,h),g.setRenderTarget(l),g.render(x,h)),(m<0||m===3)&&u(g)}finally{g.setRenderTarget(y)}}}function V0(t){const{home:o}=t.attributes,s=t.instanceCount,n=new Uint32Array(1<<19),a=new Float32Array(s),e=new Uint32Array(s);for(let f=0;f<s;f++){const c=Math.floor((o.getX(f)+.5)*64)&63,r=Math.floor((o.getY(f)+1)*32)&63,d=Math.floor((o.getZ(f)+2)*32)&127;e[f]=r<<13|d<<6|c}const i=(f,c)=>{n.fill(0);for(let r=f;r<c;r++)n[e[r]]++;for(let r=0,d=f;r<n.length;r++){const p=n[r];n[r]=d,d+=p}for(let r=f;r<c;r++)a[n[e[r]]++]=r},l=Math.min(s,368e3);i(0,l),i(l,s);const h=new Float32Array(s*4);for(const f of Object.values(t.attributes)){if(!f.isInstancedBufferAttribute)continue;const{array:c,itemSize:r}=f;for(let d=0,p=0;d<s;d++){let x=a[d]*r;for(let u=0;u<r;u++)h[p++]=c[x++]}c.set(h.subarray(0,s*r))}t.setAttribute("rank",new zo(a,1))}const H0="vec3(.147,.053,.049)",Ta=`
${hc}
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
const vec3 lipInterior=${H0};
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
}`;function Y0(t,o,s){const a=Math.ceil(o.instanceCount/2048),e=new po(2048,a,{type:fo,depthBuffer:!1,minFilter:no,magFilter:no}),i=new Ls;i.setAttribute("position",new Ss([0,0,0],3)),i.setAttribute("home",o.getAttribute("home")),i.setAttribute("st",o.getAttribute("st")),i.setAttribute("auricle",o.getAttribute("auricle")),i.instanceCount=o.instanceCount;const l=new jt({uniforms:{maskTex:s.maskTex,follicles:s.follicles,jaw:{value:0},size:{value:new pn(2048,a)}},toneMapped:!1,depthWrite:!1,depthTest:!1,vertexShader:Ta+`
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
   void main(){gl_FragColor=dye;}`}),h=new Fo,f=new Jo,c=new cn(i,l);c.frustumCulled=!1,h.add(c),s.coatAtlas={value:e.texture};let r=!1;return t.domElement.addEventListener("webglcontextrestored",()=>{r=!1}),()=>{if(r)return;const d=t.getRenderTarget();try{t.setRenderTarget(e),t.render(h,f),r=!0}finally{t.setRenderTarget(d)}}}function G0(t){const{rest:o,normal:s}=t;let n=7439637;const a=()=>(n=Math.imul(n,16807)>>>0)/4294967296,e=Array.from({length:128},()=>[]);function i(l,h,f,c,r,d,p){let x=1/0,u=-1;for(let v=0;v<o.count;v++){const _=o.getX(v)-l,E=o.getY(v)-h,P=o.getZ(v)-f,F=_*_+E*E+P*P;F<x&&s.getX(v)*l+s.getY(v)*h>.08&&(x=F,u=v)}if(u<0||x>.009)return;l=o.getX(u),h=o.getY(u),f=o.getZ(u);const g=s.getX(u),m=s.getY(u),y=s.getZ(u),w=-c*m-y,k=-g*w,z=-c-m*w,T=-1-y*w,A=1/Math.hypot(k,z,T),S=(m*T-y*z)*A,R=(y*k-g*T)*A,b=(g*z-m*k)*A,M=(a()-.5)*.66-Math.sign(l)*.344;for(let v=0;v<r;v++){const _=(v-(r-1)*.5)*d,E=_*.038,P=.052*d*(a()-.5)+_*.014,F=f+E*T*A+P*b,N=(.0074+.0061*a())*d,U=d*(.058+.063*a()),X=(a()-.5)*10,B={x:l+E*k*A+P*S,y:h+E*z*A+P*R,z:F,ax:k*A,ay:z*A,az:T*A,bx:S,by:R,bz:b,angle:M+_*.092+.36*(a()-.5),curve:X,span:U,width:N,level:p*(.62+.56*a()),phase:a()*6.283,fork:(v+r)%3},D=l<0?0:64;for(let O=0;O<64;O++){const H=O*.02-.51-F;Math.abs(H)<U*1.21+.018&&e[D+O].push(B)}}}for(const l of[-1,1])i(.146*l,.177,.374+.032*l,.38,5,1.08,.81),i(.201*l,.104,.294-.027*l,.53,4,.9,.84),i(.23*l,.013,.241+.025*l,.87,3,.8,.97),i(.156*l,.184,.146+.025*l,.42,3,.83,.64),i(.209*l,.092,.011+.019*l,.74,4,1.13,.83),i(.211*l,-.017,.097-.021*l,1.06,4,.96,.86),i(.216*l,-.112,-.032+.03*l,.64,3,.81,.76),i(.19*l,.148,-.087-.013*l,.41,2,.85,.59),i(.216*l,.026,-.184+.011*l,.28,4,.95,1.03),i(.207*l,-.105,-.23+.034*l,.97,4,.77,.79),i(.183*l,.136,.531-.01*l,1.36,3,1.13,.81),i(.202*l,.033,.466+.028*l,1.74,4,.91,.73),i(.119*l,.205,.245+.042*l,.24,4,1.03,1.08),i(.143*l,.196,.018-.013*l,.27,3,1.24,.912),i(.205*l,.092,.177+.04*l,.83,5,1.3,.96),i(.205*l,.043,-.112-.034*l,.44,4,1.39,.9),i(.202*l,-.077,.183-.03*l,1.17,5,1.09,.864),i(.203*l,.058,-.286+.025*l,.63,3,1.18,.81),i(.182*l,.117,.415-.034*l,.91,3,1.17,.84);return function(h,f,c,r){if(h.z<-.395||h.z>.69||h.y<-.245||h.y>.309||Math.abs(h.x)<.046)return;const d=e[(h.x<0?0:64)+Math.floor((h.z+.52)*50)];let p=0,x=0,u=0;for(const g of d){const m=h.x-g.x,y=h.y-g.y,w=h.z-g.z,k=(m*m+y*y+w*w)/(g.span*g.span);if(k>1)continue;const z=m*g.bx+y*g.by+w*g.bz,T=m*g.ax+y*g.ay+w*g.az+z*(g.angle+g.curve*z);if(Math.abs(T)>4*g.width)continue;const A=g.phase+87*z,S=(T+.78*f)/g.width+.33*Math.sin(A)+.21*Math.sin(2.31*A),R=g.level*(1-k)**1.47*(.83+.32*Math.sin(z*138-g.phase)),b=S+(g.fork===1?1:-1)*(4.8*z/g.span+.32*g.fork),M=R*Math.exp(-S*S),v=R*Math.exp(-.62*(S+1.62)**2),_=g.fork?R*Math.exp(-b*b):0;p+=.9*v-.92*M-.4*_,x+=2.19*S*M-.35*v+b*_,u+=M*Math.sin(A)+.39*v*Math.cos(A)+.67*_}c[r]=Math.max(-1,Math.min(1,p)),c[r+1]=Math.max(-1,Math.min(1,x)),c[r+2]=Math.max(-1,Math.min(1,u))}}function $0(t){const o=G0(t),s=t.strand,n=t.normal.array,a=new Float32Array(65536*4);let e=85997;for(let z=0;z<a.length;z++)e=Math.imul(1664525,e)+1013904223>>>0,a[z]=e/4294967296-.5;let i=0,l=0,h=0,f=0,c=0,r=0;function d(z,T,A){const S=Math.floor(z),R=Math.floor(T),b=Math.floor(A);let M=5,v=5,_=0;for(let P=0;P<8;P++){const F=S+(P&1),N=R+(P>>1&1),U=b+(P>>2),X=(F*29287+N*8017+U*22067&65535)*4,B=F-z+a[X]*.81,D=N-T+a[X+1]*.81,O=U-A+a[X+2]*.81,H=B*B+D*D+O*O;H<M?(v=M,M=H,_=X,f=B*i+D*l+O*h):H<v&&(v=H)}const E=Math.min(1,Math.sqrt(v)-Math.sqrt(M));c=.95*a[_+3]+.91*E-.29,r=a[_+1]+a[_]*.37}const p=[];function x(z,T,A,S,R,b,M,v,_,E,P=0){const F=1/Math.hypot(S,R,b),N=p.length*9+256;p.push({x:z,y:T,z:A,dx:S*F,dy:R*F,dz:b*F,span:M*.917,depth:v,w:_*.91,curve:E,bank:P,seed:6*a[N],hinge:a[N+2]*.052})}x(-.052,.212,.778,.34,-1,.32,.123,.95,.011,2.36,.042),x(.054,.237,.778,-.22,-1,.44,.118,.79,.009,-1.94,-.136),x(.037,.19,.77,-.36,-1,.21,.111,.95,.012,-1.79,.15),x(-.023,.161,.773,.33,-1,.039,.083,.77,.008,-2.7,.14),x(-.099,.13,.736,-.15,-1,-.32,.098,.69,.011,1.8),x(.079,.137,.742,-.59,-1,.11,.124,.88,.01,-1.92,.071),x(.009,.097,.758,-.34,-1,-.23,.092,.67,.011,-.87,.219);for(const z of[-1,1]){const T=z;x(.156*T,.217+.023*T,.676,.29*T,-1,-.41,.105,.77,.012,2.18,.21),x(.174*T,.173-.019*T,.662,.21*T,-1,-.63,.104,.7,.011,1.28,-.22),x(.186*T,.146-.016*T,.638,.14*T,-1,-.82,.086,.57,.009,-1.13,.13),x(.216*T,.168,.433,.11*T,-.59,-1,.166,.83,.012,1.4),x(.212*T,.126+.02*T,.395,.23*T,-.59,-1,.094,.69,.009,2.7),x(.222*T,.055,.345-.012*T,.13*T,-.24,-1,.124,.63,.013,-.51),x(.232*T,-.02,.386,.11*T,-.12,-1,.106,.72,.011,-1.06),x(.217*T,.183,.236+.019*T,-.24*T,-.78,-1,.146,.52,.016,1.8),x(.209*T,.138,.201,-.33*T,-.69,-1,.098,.5,.011,1.86),x(.187*T,.207,.083,.09*T,-.91,-1,.112,.47,.01,-1.21),x(.211*T,.046,.175+.03*T,.12*T,-.51,-1,.101,.48,.015,-1.32),x(.2*T,-.019,.13,.28*T,-.54,-1,.128,.56,.011,-2.52),x(.196*T,-.043,.066+.021*T,.16*T,-.67,-1,.113,.48,.009,-.91),x(.182*T,-.084,-.048,.19*T,-.39,-1,.152,.78,.014,-2.05,.12),x(.203*T,-.021,-.125,.71*T,-.25,-1,.167,.92,.014,-2.37,.18),x(.219*T,.064,-.184,.17*T,-.47,-1,.096,.68,.009,-1.14),x(.216*T,-.07,-.229,-.11*T,-1,-.29,.106,.49,.012,1.39),x(.2*T,-.173,-.25,-.11*T,-1,-.51,.089,.61,.01,-1.2),x(.24*T,-.096,.487,.26*T,-1,-.05,.105,.7,.011,1.97),x(.215*T,-.155,.423,.21*T,-1,-.21,.081,.53,.009,2.64);for(let A=0;A<31;A++){const S=z===1?0:311,R=S+A*7,b=.077+a[R]*.377,M=.175+a[R+1]*.932,v=T*(.222-.59*b*b);x(v,b,M,a[R+2]*.63,-.56+a[R+3],-1,.056+.057*a[R+4],.39+.38*a[R+5],.008+.005*a[R+6],5*a[R+7])}}const u=Array.from({length:96},()=>[]);for(const z of p)for(let T=0;T<48;T++){const A=T*.03-.52;A>z.z+z.span||A+.03<z.z-z.span||(z.x+z.span>0&&u[T].push(z),z.x-z.span<0&&u[T+48].push(z))}const g=[[-.079,.676,.098,.128,.64],[-.064,.741,.071,.108,.71],[-.049,.693,.112,.087,.83],[-.04,.635,.067,-.049,.65],[-.031,.747,.082,.094,.76],[-.022,.684,.101,.018,.75],[-.008,.725,.113,-.029,.95],[.004,.673,.088,-.103,.55],[.011,.743,.065,.041,.72],[.023,.699,.121,-.091,.8],[.039,.671,.084,-.132,.87],[.047,.743,.077,-.032,.63],[.057,.688,.083,-.142,.95],[.062,.765,.063,-.117,.53],[.079,.724,.082,-.179,.69],[.088,.655,.068,-.279,.58]];function m(z,T,A,S){let R=0,b=0;const M=Math.min(1,(A.y-.516)/.068),v=A.x+.0034*Math.sin(38*A.z+29*A.x)+.0014*Math.sin(89*A.z+117*A.x)+.58*S,_=A.z-.41*(A.y-.612);for(const[E,P,F,N,U]of g){const X=(_-P)/F;if(Math.abs(X)>=1)continue;const B=(v-E-N*(_-P))/.0045;if(Math.abs(B)>3.8)continue;const D=(.93+.24*Math.sin(147*E))*M*U*(1-X*X)**1.36,O=Math.exp(-B*B);R+=D*(.48*Math.exp(-((B-1.41)**2)*.76)-O),b-=D*1.63*B*O}z[T]=Math.max(-.84,Math.min(.78,R)),z[T+1]=.19*R,z[T+2]=Math.max(-.88,Math.min(.88,b))}const y=[[.085,.427,.056,-.044,.69],[.127,.412,.074,.12,.85],[.175,.395,.055,.063,.83],[.101,.377,.061,.087,.67],[.16,.361,.085,.245,.92],[.097,.348,.062,-.046,.65],[.155,.324,.079,.256,.73],[.094,.305,.074,-.029,.48]];function w(z,T,A,S){const R=Math.sign(A.x),b=.79*Math.abs(A.x)+.68*(.918-A.z),M=A.y-.002*R+.001*Math.sin(119*b-38*A.y+R)+.64*S;let v=0,_=0;for(const[E,P,F,N,U]of y){const X=b-E,B=X/F;if(Math.abs(B)>=1)continue;const D=(M-P-N*X-1.24*X*X+.0014*Math.cos(84*b+P*271+R))/.0048;if(Math.abs(D)>4)continue;const O=.274*U*(1-B*B)**1.23*(.77+.28*Math.sin(63*X+230*P+R)),H=Math.exp(-.92*D*D);v+=O*(.86*Math.exp(-.6*(D-1.33)**2)-.93*H),_+=O*D*H*2.4}z[T]=v,z[T+1]=-.24*v,z[T+2]=R*_}function k(z,T,A,S){const{x:R,y:b,z:M}=A;if(b>.516&&Math.abs(R)<.129&&M>.474&&M<.933)return m(z,T,A,S);if(b>.273&&b<.47&&Math.abs(R)>.029&&M>.709)return w(z,T,A,S);if(b<-.325||b>.321||M<-.432||M>.801)return;let v=0,_=0,E=0;for(const P of u[Math.floor((M+.52)/.03)+(R>=0?0:48)]){const F=R-P.x,N=b-P.y,U=M-P.z,X=F*F+N*N+U*U;if(X>=P.span*P.span)continue;const B=F*P.dx+N*P.dy+U*P.dz,D=F*i+N*l+U*h,O=B+P.curve*D*D+P.bank*D+S;if(Math.abs(O)>P.w*4.8)continue;const H=P.seed+D*71,te=.37*Math.sin(H)+.214*Math.sin(181*D+H)+.21*Math.sin(39*D-H*.34),J=O/P.w+te;if(Math.abs(J)>4.2)continue;const ie=P.depth*(1-X/(P.span*P.span))**1.36*(.82+.23*Math.sin(126*D-P.seed)),ne=J+(D-P.hinge)*(3.6+P.seed*1.38)/P.span-1.1;if(Math.abs(ne)<3.8){const j=ie*Math.exp(-ne*ne*.82);v-=.53*j,E+=ne*j}const oe=ie*Math.exp(-J*J*.94),ee=ie*Math.exp(-((J-1.58)**2)*.5);v+=.73*ee-1.07*oe;const I=1.87*J*ie*Math.exp(-.71*J*J);_+=I,E+=I*(P.dx*i+P.dy*l+P.dz*h)}z[T]=Math.min(.94,Math.max(-1,v)),z[T+1]=Math.min(.93,Math.max(-.93,_)),z[T+2]=Math.min(.68,Math.max(-.68,E))}return function(T,A,S,R,b,M,v,_){let E=0,P=0,F=0,N=0,U=0,X=0;for(let he=0;he<3;he++){const de=R[A+he]*3,ue=b[A+he];N+=n[de]*ue,U+=n[de+1]*ue,X+=n[de+2]*ue,E+=s[de]*ue,P+=s[de+1]*ue,F+=s[de+2]*ue}const B=U*F-X*P,D=X*E-N*F,O=N*P-U*E,H=1/Math.sqrt(.019+B*B+D*D+O*O);i=B*H,l=D*H,h=O*H;const te=S.x+.011*Math.sin(21*S.z+15*S.y),J=S.y+.008*Math.cos(31*S.x-16*S.z),ie=S.z+.018*Math.sin(17*S.y+21*S.x+4.7*S.z),ne=Math.max(0,Math.min(1,(.042-M)/.029));d(22*te+72,24*J+61,ie*18.1);const oe=r,ee=c,I=f;d(78*te,92*J,65*ie);const j=f,q=r,G=c;d(183*te,209*J,ie*154),T[A]=(.293*I+.207*j)*(1-ne)+(.206*j+.152*f)*ne,T[A+1]=(.84*oe+.48*q)*(1-ne)+(.66*q+.56*r)*ne,T[A+2]=(.32*ee+.7*G+.41*c)*(1-ne)+(.39*G+.62*c)*ne;const W=.004*oe+.0032*q+.0015*r;k(v,A,S,W),o(S,W,_,A)}}function X0(t,o,s){const i=new po(3072,3072,{format:va,type:fo,generateMipmaps:!0,minFilter:rn,magFilter:$t}),l=new po(512,s,{depthBuffer:!1,minFilter:no,magFilter:no}),h=new Jo(-1,1,1,-1,.1,5),f=new Fo,c=new Fo,r=[],d=[],p=[];for(let m=0;m<16;m++){const y=1-(m+.5)*2/16,w=Math.sqrt(1-y*y),k=m*2.399963+.71,z=new at(Math.cos(k)*w,y,Math.sin(k)*w),T=new Jo(-1.83,1.83,1.83,-1.83,.15,4.85);T.position.copy(z).multiplyScalar(2.5),T.lookAt(0,0,0),T.updateMatrixWorld();const A=new Dt().multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse);d.push(A),p.push(z),r.push(T)}const x=new ro(t.geometry,new jt({side:_o,toneMapped:!1,vertexShader:`void main(){
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`void main(){
    float z=gl_FragCoord.z*2.-1.;
    gl_FragColor=vec4(z,z*z,0.,1.);
  }`}));x.frustumCulled=!1,f.add(x);const u=new Eo;u.setAttribute("position",t.geometry.attributes.position),u.setAttribute("normal",t.geometry.attributes.normal);const g=new cn(u,new jt({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{depthAtlas:{value:i.texture},views:{value:d},dirs:{value:p}},vertexShader:`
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
   void main(){gl_FragColor=access;}`}));return g.frustumCulled=!1,c.add(g),o.hemisphere={value:l.texture},m=>{const y=m.getRenderTarget(),w=m.autoClear,k=m.getClearColor(new yo),z=m.getClearAlpha();try{m.autoClear=!1,i.viewport.set(0,0,4*768,4*768),m.setRenderTarget(i),m.setClearColor(16777215,1),m.clear();for(let T=0;T<16;T++)i.texture.generateMipmaps=T===15,i.viewport.set(T%4*768,Math.floor(T/4)*768,768,768),m.setRenderTarget(i),m.render(f,r[T]);m.setRenderTarget(l),m.clear(),m.render(c,h)}finally{m.setRenderTarget(y),m.setClearColor(k,z),m.autoClear=w}}}const Qi=1.155;function W0(t,o){const s=.398-.005*(t/.029)**2-.0021*Math.exp(-((t/.006)**2)),n=Math.min(1,Math.max(0,(t+.002)/.03)),a=.362+.02*n*n*(3-2*n);return Math.min(o-a,s-o,.0318-t-.39*Math.abs(.39-o))}const K0="mix(vec3(.29,.395,.285),vec3(.515,.552,.421),smoothstep(.373,.388,p.y))",Z0=`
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
 float x=${Qi}*abs(p.x),y=p.y;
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
 return planum(p,N,worldPoint,color,light,vec4(${K0},1.),false);
}
`,Q0=` vec3 comb=guide-n*dot(n,guide);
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
`,Aa=`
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
`,Sa=zi+Ta+za+ss+ca+`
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
${Q0}`,ri=`
 vec3 side=normalize(cross(view.xyz,strand));
 float pixel=-2.*view.z/(screenHeight*projectionMatrix[1][1]);
 float shortCoat=1.-smoothstep(.012,.046,length0);
 float width=mix(.000255,.000155,shortCoat)*(.88+seed*.23+.16*top+.36*down);
 float taper=1.-smoothstep(visibleRoots*.91,visibleRoots,rank);
 float radius=max(width,pixel*.349)*taper*smoothstep(.00009,.00046,length0);
 view.xyz+=side*position.x*radius*(1.-.92*u);
 gl_Position=projectionMatrix*view;
`,J0=`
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
`,el=`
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
`;function tl(t){const o=new Ls,s=new Float32Array(256*21),n=new Uint16Array(256*15);for(let a=0;a<256;a++){s.set(t.attributes.position.array,21*a);for(let e=0;e<15;e++)n[15*a+e]=a*7+t.index.getX(e)}return o.setAttribute("position",new Qt(s,3)),o.setIndex(new Qt(n,1)),o.instanceCount=Math.ceil(t.instanceCount/256),o}const ol=`
 uniform highp sampler2D envelope;
 flat out highp uvec4 knots[4];
`+Sa.replace("vec3 p=origin.xyz;",`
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
  ${Aa}
  ${ri.slice(0,ri.indexOf(" view.xyz+="))}
  vec2 dx=side.xy*radius*(1.-.92*u);
  knots[i]=uvec4(floatBitsToUint(view.xyz),packHalf2x16(dx*1024.));
 }
 ivec2 texel=ivec2(gl_VertexID%2048,gl_VertexID/2048);
 gl_Position=vec4((vec2(texel)+.5)*2./vec2(textureExtent)-1.,0.,1.);
 gl_PointSize=1.;
}
`;function nl(t,o,s,n){const a=Math.ceil(o.instanceCount/2048),e=new po(2048,a,{type:fo,count:4,depthBuffer:!1,minFilter:no,magFilter:no});s.envelope={value:null};const i=new Eo;for(const S of["home","tri","bc","st","gene","ao","rank","lock","part","swath"]){const R=o.getAttribute(S);R.stride=R.itemSize,i.setAttribute(S,new ka(R,R.stride,0,R.normalized))}i.setAttribute("position",i.getAttribute("home"));const l=`
 varying vec3 tones[4];
 `+Sa.replace("centroid varying vec3 tint;","vec3 tint;").replace("float u=position.y;","float u;")+`
 float homeLoft=loft;
 const float knot[4]=float[4](0.,.36,.71,1.);
 for(int i=0;i<4;i++){
  u=knot[i];loft=homeLoft;
  ${Aa}
  ${J0.replaceAll("gl_InstanceID","gl_VertexID")}
  tones[i]=tint;
 }
 ivec2 texel=ivec2(gl_VertexID%2048,gl_VertexID/2048);
 gl_Position=vec4((vec2(texel)+.5)*2./vec2(2048.,${a}.)-1.,0.,1.);
 gl_PointSize=1.;
}`,h=new jt({uniforms:s,vertexShader:l,depthTest:!1,depthWrite:!1,toneMapped:!1,fragmentShader:`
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
 `}),f=new po(2048,a,{type:yi,format:kr,count:4,depthBuffer:!1,minFilter:no,magFilter:no}),c=new Eo;for(const[S,R]of Object.entries(i.attributes))c.setAttribute(S,R);const r=new cn(c,new jt({uniforms:s,vertexShader:ol.replaceAll("textureExtent","2048.,"+a+"."),glslVersion:Mr,fragmentShader:`
   flat in highp uvec4 knots[4];
   layout(location=0) out highp uvec4 a;
   layout(location=1) out highp uvec4 b;
   layout(location=2) out highp uvec4 c;
   layout(location=3) out highp uvec4 d;
   void main(){a=knots[0];b=knots[1];c=knots[2];d=knots[3];}
  `,depthTest:!1,depthWrite:!1,toneMapped:!1}));r.frustumCulled=!1,r.matrixAutoUpdate=!1;const d=new Fo;d.add(r);for(let S=0;S<4;S++)s["knots"+S]={value:f.textures[S]};s.endRoot={value:o.instanceCount};const p=4,x=new Uint32Array(o.instanceCount),u=[[],[]],g=o.getAttribute("home").array;let m=0;const y=[];for(let S=0;S<p;S++){y.push(m);for(let R=S;R<x.length;R+=p)x[m++]=R,g[R*3+1]<-.412&&g[R*3+2]>.306&&u[+(g[R*3]>0)].push(R)}y.push(m);const w=u.map(S=>new Qt(new Uint32Array(S),1)),k=new Qt(x,1);i.setIndex(k);const z=new cn(i,h);z.matrixAutoUpdate=!1,z.frustumCulled=!1;const T=new Fo;T.add(z);for(let S=0;S<4;S++)s["tone"+S]={value:e.textures[S]};let A=-1;return n.domElement.addEventListener("webglcontextrestored",()=>{A=-1}),(S,R,b)=>{t.updateWorldMatrix(!0,!1),z.matrix.copy(t.matrixWorld),z.matrixWorldNeedsUpdate=!0;const M=n.getRenderTarget(),v=n.autoClear;A<0||R>.25?i.setDrawRange(0,o.instanceCount):i.setDrawRange(y[A],y[A+1]-y[A]),A=(A+1)%p;try{r.matrix.copy(z.matrix),r.matrixWorldNeedsUpdate=!0,n.autoClear=!1,n.setRenderTarget(f),n.render(d,S),n.setRenderTarget(e),n.render(T,S);const _=b&&w[+(b>0)];_&&(i.setIndex(_),i.setDrawRange(0,_.count),n.render(T,S))}finally{i.setIndex(k),n.autoClear=v,n.setRenderTarget(M)}}}const sl=`
centroid varying vec3 tint;

void main(){
 gl_FragColor=vec4(tint,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function Wt(t){return t=Math.imul(t^t>>>16,73244475),t=Math.imul(t^t>>>16,73244475),t^t>>>16}const Bo=1/4294967296;function Ji(t){return t=Wt(Wt(Wt(t))),(t>>>0)*Bo>=.36&&(t=Wt(t)),Wt(Wt(Wt(Wt(Wt(t)))))}function al(t,o,s){const{rest:n}=o,a=vc(t.geometry,n);s=o.toeOcclusion?.(s)??s;for(let e=0;e<n.count;e++){const i=L(.734,.815,n.getZ(e))*L(.277,.379,n.getY(e));s[e]=Math.round(Ae(s[e],246,we(i,.91*a[2*e])))}return t.geometry.setAttribute("rootAO",new zr(s,1,!0)),{shell:a,shade:s}}const Gs=[[0,63121471],[446e3,3147826889],[557500,1867014433],[743333,155945356],[892e3,2195149098],[1115e3,527009145],[1338e3,1466408069],[1486666,3367995510],[1672500,3940299837],[1784e3,1883506446]];function il(t){let o=Gs.length-1;for(;o>0&&Gs[o][0]>t;)o--;const[s,n]=Gs[o];let a=Wt(n);for(let e=s;e<t;e++)a=Ji(a);return a}function rl(t,o,s,n,a=0,e=null,i=null){const{rest:l}=o,{shell:h,shade:f}=al(t,o,s),c=$0(o);let r=il(a);const d=t.geometry,p=d.index.array,x=d.attributes.coatSite.array,u=new Ls,g=new Float32Array(2*n),m=new Float32Array(3*n),y=new Float32Array(n),w=new Float32Array(3*n),k=new Float32Array(3*n),z=new Float32Array(n*3),T=new Float32Array(3*n),A=new Float32Array(3*n),S=new Float32Array(2*n),R=new Float32Array(4*n),b=Te(),M=Te(),v=Te(),_=Te();let E=0;const P=new Float32Array(p.length/3),F=P.slice(),N=new Float32Array(n);for(let O=0;O<p.length;O+=3){b.fromBufferAttribute(l,p[O]),M.fromBufferAttribute(l,p[O+1]),v.fromBufferAttribute(l,p[O+2]);const H=be(b.x+M.x+v.x)/3,te=(b.y+M.y+v.y)/3,J=(b.z+M.z+v.z)/3,ie=M.sub(b).cross(v.sub(b)).length(),ne=L(.083,.036,io(H-.088,(te-.474)*1.23))*L(.778,.839,J),oe=L(.176,.314,te)*L(.543,.831,J),I=1+3.25*(L(.53,.595,te)*L(.098,.154,H))+1.1*L(-.53,-.627,te)+1.2*L(-.47,-.59,J)+6.2*oe+16*ne;F[O/3]=1/I,E+=ie*I,P[O/3]=E}const U=new Uint32Array(65536),X=P.length-1;for(let O=0,H=0;O<U.length;O++){const te=O/U.length*E;for(;H<X&&P[H]<te;)H++;U[O]=H}function B(O){const H=O*E;let te=U[Math.floor(O*U.length)];for(;te<X&&P[te]<H;)te++;return te}const D=i?.(l,n,a,N,p,B,r,Ji);for(let O=0;O<n;O++){let H;if(D){const ge=N[O]-a;r=D.state[ge],H=D.choices[ge]>>>6}else H=B((r>>>0)*Bo),N[O]=F[H];const te=H*3;r=Wt(r);let J=(r>>>0)*Bo;r=Wt(r);let ie=(r>>>0)*Bo;J+ie>1&&(J=1-J,ie=1-ie);const ne=O*2;let oe=0,ee=0,I=0;for(let ge=0;ge<3;ge++){let re=p[te+ge],le=ge===0?J:ge===1?ie:1-J-ie;y[O]+=f[re]*le/255,T[3*O+ge]=re,A[3*O+ge]=le;const ve=3*re,ke=l.array;oe+=ke[ve]*le,ee+=ke[ve+1]*le,I+=ke[ve+2]*le,g[ne]+=le*h[2*re],g[ne+1]+=le*h[2*re+1],S[ne]+=le*x[2*re],S[ne+1]+=le*x[2*re+1]}_.set(oe,ee,I),z[3*O]=oe,z[3*O+1]=ee,z[3*O+2]=I;const j=L(-.485,-.57,I)*L(.138,.05,be(oe)),q=L(.623,.87,I)*L(.156,.34,ee),G=L(.49,.613,ee)*L(.074,.143,be(oe)),W=L(.17,.54,I)*L(.845,.639,I)*L(-.345,.126,ee),he=L(-.111,-.498,ee);r=Wt(r);const de=(r>>>0)*Bo<.36;de||(r=Wt(r));const ue=de?-1:((r>>>0)*Bo)**7;let fe=.055+.009*W-.032*he;fe*=1-.077*he*L(-.647,-.543,ee),fe=Ae(fe,.049-.009*S[ne+1],j),fe=Ae(fe,.0095,L(-.558,-.627,ee)*L(.005,.054,I-(I>0?.537:-.405))),I<-.426&&I>-.496&&S[ne]<.1&&(fe*=Ae(.043,1,L(.016,.063,io(oe,(ee-.017)*1.23)))),fe=Ae(fe,.0081,q),fe=Ae(fe,.0175,L(.467,.585,ee)*L(.54,.689,I));const pe=L(.518,.612,ee)*L(.496,.615,I)*L(.151,.073,be(oe));if(fe=Ae(fe,.0215,pe),fe=Ae(fe,.009,G),G>0){const ge=g[ne];fe*=1-.68*ge*L(.002,.022,.225-be(oe));const re=Ri(oe,ee);let le=0,ve=0;for(let Oe=0;Oe<3;Oe++)le+=o.normal.getZ(T[3*O+Oe])*A[3*O+Oe],ve+=o.normal.getX(T[3*O+Oe])*A[3*O+Oe];const ke=L(.652,.693,I)*L(.145,.187,be(oe))*L(-.04,.49,le),Fe=_i(re,ee,I,le,Math.sign(oe)*ve),Ie=ee+.42*re+.005*xe(129*oe+41*ee)+.002*xe(274*oe),Me=Zt(-(((Ie-.586)/.014)**2))+.62*Zt(-(((Ie-.611)/.009)**2))+.81*Zt(-(((Ie-.63)/.013)**2))+.48*Zt(-(((Ie-.658)/.012)**2));fe+=Fe*(.004+Me*(de?.004:.011+.064*ue));const Ge=Li(oe,ee,I,le),Le=xe(101*ee-45*be(oe)+.71*xe(178*ee+22*oe)),ye=L(.02,.06,-re);fe+=Ge*ye*(.726+.106*Le)*(de?.004:.019+.048*ue);const ce=Ie-.59+.18*(be(oe)-.19)+.002*xe(87*oe),ze=ke*L(.212,.18,be(oe))*Zt(-((ce/.009)**2));fe+=ze*(.006+.023*ue);const Ee=ee-.561+.32*(be(oe)-.186)+.003*xe(213*oe+36*ee),Ne=ke*Zt(-((Ee/.013)**2))*L(.134,.2,be(oe));fe+=Ne*(de?.003:.017+.028*ue)}if(I>.505&&ee>-.02){fe=Ae(fe,.019,L(.52,.731,I)*L(.255,.442,ee)*L(.115,.19,be(oe))*(1-G));const ge=L(.704,.874,I)*L(.209,.292,ee)*L(.381,.326,ee);fe=Ae(fe,.014+.004*L(.337,.294,ee),ge);const re=L(.68,.809,I)*L(.93,.853,I)*L(.19,.254,ee)*L(.367,.304,ee);fe*=1-.055*re;const le=L(.514,.707,I)*L(.874,.765,I)*L(.071,.205,ee)*L(.42,.286,ee);fe=Ae(fe,.032,le*.87*(1-.26*re));const ve=L(.505,.701,I)*L(.868,.754,I)*L(-.02,.13,ee)*L(.327,.236,ee);fe=Ae(fe,.041,ve*.82);const ke=L(.038,.117,be(oe))*L(.72,.844,I)*L(.264,.34,ee)*L(.475,.4,ee);fe+=ke*(.0025+.008*ue)}if(I>.765){const ge=be(oe),re=ge*Qi,le=W0(re,ee),ve=L(.389,.401,ee),ke=ve*(63e-5*xe(1203*oe)+32e-5*xe(1901*oe+656*ee));fe*=1-L(-.008,8e-4+.0012*ve,le+ke);const Fe=Co(ge),Ie=ee-Fe,Me=L(.86,.919,I)*L(.409,.372,ee)*L(.309,.342,ee),Ge=.47*xe(989*oe+423*ee)+.31*xe(1807*oe-1408*ee)+.22*xe(3022*oe+2629*ee);fe*=1-Me*(.246-.194*Ge-.255*we(0,ue));const Le=L(.002,-.004,Ie)*L(.043,.016,ge),ye=L(.0039+.0019*Ge+.00242*Le,48e-5+88e-5*Le,be(Ie))*L(.056,.029,ge),ce=L(.0046+86e-5*Ge,.0013,ge)*L(.334,.344,ee)*L(.38,.365,ee);if(fe*=1-.997*L(.869,.913,I)*we(ye,ce),S[ne]<0){const Ee=be(S[ne+1])+41e-5*xe(ee*549+oe*1882)+32e-5*xe(oe*679+I*546)+29e-5*xe(789*oe+927*ee),Ne=L(.466,.485,ee-.147*(ge-.084)),ct=L(.001,.0027,Ee)*L(.0084,.003,Ee)*Ne*(.001+.004*ue)*(.63+.31*xe(962*oe)+.27*xe(ee*653+oe*461));fe=Ae(.0032,fe,L(.001,.013,Ee))*L(53e-5,.0021,Ee)+ct,S[ne]<=-1&&(fe=0)}}c(k,3*O,_,T,A,fe,w,m),fe*=D0(oe,ee,I,k,3*O),r=Wt(r);const se=(r>>>0)*Bo;r=Wt(r);const C=(r>>>0)*Bo,ae=k[3*O+1],Z=.48+.3*L(.01,.059,fe)+.22*j,Q=de?.52+.24*C:.979+Z*(.159*(C-.5)+.192*ue+.116*ae+.219*k[3*O+2]);R[4*O]=se,R[4*O+1]=fe*Q,r=Wt(r);const me=(r>>>0)*Bo;r=Wt(r),R[4*O+2]=(me+(r>>>0)*Bo-1)*.075+.052*ae,R[4*O+3]=ue,D||(r=Wt(r)),e&&(O+1&32767)===0&&e(O+1)}return e&&n%32768&&e(n),u.setAttribute("rate",new zo(N,1)),u.setAttribute("auricle",new zo(g,2)),u.setAttribute("part",new zo(w,3)),u.setAttribute("swath",new zo(m,3)),u.setAttribute("lock",new zo(k,3)),u.setAttribute("ao",new zo(y,1)),u.setAttribute("home",new zo(z,3)),u.setAttribute("tri",new zo(T,3)),u.setAttribute("bc",new zo(A,3)),u.setAttribute("st",new zo(S,2)),u.setAttribute("gene",new zo(R,4)),u.setAttribute("position",new Ss([-1,0,0,1,0,0,-1,.36,0,1,.36,0,-1,.71,0,1,.71,0,0,1,0],3)),u.setIndex([0,1,2,2,1,3,2,3,4,4,3,5,4,5,6]),u.instanceCount=n,{h:u,total:E,groups:D?.groups}}function p1(t,o,s,n,a,e,i){const{rest:l,rows:h,texture:f}=o,c=innerWidth<640?129e4:223e4,{h:r,total:d}=rl(t,o,a,c);V0(r);const p=new jt({vertexShader:el,fragmentShader:sl,side:_o,uniforms:{...s.canopy,...i,floorMap:{value:s.floorProbe.texture},foldState:{value:Te()},jaw:{value:0},maskTex:{value:n},follicles:{value:j0()},frames:{value:f},rows:{value:h},sun:{value:s.sun.position},screenHeight:{value:1},visibleRoots:{value:c}}}),x=new ro(tl(r),p);x.frustumCulled=!1,t.add(x);const u=cc(t,p.uniforms),g=Y0(e,r,p.uniforms),m=X0(t,p.uniforms,h),y=Sa+Aa,w=P0(t,{geometry:r},p.uniforms,y),k=q0(t,r,p.uniforms,y,d*.5,t.parent);t.material=new jt({uniforms:p.uniforms,vertexShader:za+ss+ca+`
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
   }`,fragmentShader:zi+Ta+ca+Z0+`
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
   }`});const z=nl(t,r,p.uniforms,e),T=h*512*4*3,A=f.image.data,S=new Float32Array(l.count*3),R=new Float32Array(l.count*3),b=R.slice(),M=new Float32Array(l.count);for(let X=0;X<l.count;X++){const B=l.getZ(X),D=l.getY(X),O=L(.56,.822,B)*L(.17,.331,D),H=L(-.12,-.61,D);M[X]=(.108+.054*L(-.39,-.68,B))*(1-.97*O)*(1-.89*H)}let v=-1,_=!1;e.domElement.addEventListener("webglcontextrestored",()=>{v=-1});let E=!1;const P=new pn,{delta:F,pull:N}=o.brush,U=O0(o);return function(B,D,O,H){p.uniforms.envelope.value=H,u(),p.uniforms.jaw.value=B.jaw,p.uniforms.foldState.value.set(.63*B.lie+.42*B.sit-.26*B.stretch,.3+.25*B.sit+.24*B.lie+.42*B.sleep+.46*B.pitch-.3*B.chin,.47*B.yaw),p.uniforms.screenHeight.value=e.getDrawingBufferSize(P).y;const te=O.position.distanceTo(t.parent.position);p.uniforms.visibleRoots.value=Math.round(c*Ae(1,.74,L(5.5,8.5,te)));const J=B.contact?.current(),ie=1/we(1e-8,F.lengthSq()),ne=B.contact?.pressure??1,oe=48-14*ne,ee=Zt(-D*24),I=Zt(-D*3.9),j=Zt(-D*24),q=Zt(-D*11),G=1/we(.005,D);U.update(B);const W=t.parent.matrix.elements;for(let ue=0;ue<l.count;ue++){const fe=ue*4,pe=ue*3,se=fe+T;let C=0,ae=0,$=0,Z=0;if(J){ae=A[fe]-J.x,$=A[fe+1]-J.y,Z=A[fe+2]-J.z;const Ee=De(1,we(0,-(ae*F.x+$*F.y+Z*F.z)*ie));ae+=Ee*F.x,$+=Ee*F.y,Z+=Ee*F.z;const Ne=ae*ae+$*$+Z*Z;if(Ne*oe<1){const Oe=fe+h*512*4,ct=A[Oe]*ae+A[Oe+1]*$+A[Oe+2]*Z,Xe=1-L(.03,.089,ct);C=we(0,1-oe*Ne)*(1-.24*Ee)*Xe*ne}}const Q=A[fe],me=A[fe+2],ge=W[0]*Q+W[8]*me+W[12],re=A[fe+1],le=W[2]*Q+W[10]*me+W[14],ve=(ge-R[pe])*G-b[pe],ke=(re-R[pe+1])*G-b[pe+1],Fe=(le-R[pe+2])*G-b[pe+2];R[pe]=ge,R[pe+1]=re,R[pe+2]=le,E&&(b[pe]+=ve*(1-q),b[pe+1]+=ke*(1-q),b[pe+2]+=Fe*(1-q));const Ie=E?-M[ue]*(1-C)/Math.sqrt(1+.42*(ve*ve+ke*ke+Fe*Fe)):0,Me=(ve*W[0]+Fe*W[2])*Ie,Ge=ke*Ie,Le=(ve*W[8]+Fe*W[10])*Ie,ye=we(C*C,A[se+3]*I),ce=C?24:Ae(24,4.8,De(1,ye*2.72)),ze=C?ee:ye>1e-4?Zt(-ce*D):j;for(let Ee=0;Ee<3;Ee++){const Ne=(Ee===0?Me:Ee===1?Ge:Le)+U.force[fe+Ee]+C*C*((Ee===0?N.x+ae*6.6:Ee===1?N.y+$*6.6:N.z+Z*6.6)-A[fe+h*512*4+Ee]*.584),Oe=A[se+Ee]-Ne,ct=S[pe+Ee]+Oe*ce;A[se+Ee]=Ne+(Oe+ct*D)*ze,S[pe+Ee]=(S[pe+Ee]-ct*D*ce)*ze}A[se+3]=ye}E=!0,g();const he=B.motion.paws[B.motion.restSide>0?2:0].knead?.unfold,de=he>.65;(v<=0||de&&!_)&&m(e),_=de,w(e),k(e,v),v=(v+1)%4,z(O,D,he!=null?B.motion.restSide:0)}}class m1 extends Tr{constructor(o){super(o),this.type=fo}parse(o){const i=function(S,R){switch(S){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(R||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(R||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(R||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(R||""))}},r=function(S,R,b){R=R||1024;let v=S.pos,_=-1,E=0,P="",F=String.fromCharCode.apply(null,new Uint16Array(S.subarray(v,v+128)));for(;0>(_=F.indexOf(`
`))&&E<R&&v<S.byteLength;)P+=F,E+=F.length,v+=128,F+=String.fromCharCode.apply(null,new Uint16Array(S.subarray(v,v+128)));return-1<_?(S.pos+=E+_+1,P+F.slice(0,_)):!1},d=function(S){const R=/^#\?(\S+)/,b=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,M=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,v=/^\s*FORMAT=(\S+)\s*$/,_=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,E={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let P,F;for((S.pos>=S.byteLength||!(P=r(S)))&&i(1,"no header found"),(F=P.match(R))||i(3,"bad initial token"),E.valid|=1,E.programtype=F[1],E.string+=P+`
`;P=r(S),P!==!1;){if(E.string+=P+`
`,P.charAt(0)==="#"){E.comments+=P+`
`;continue}if((F=P.match(b))&&(E.gamma=parseFloat(F[1])),(F=P.match(M))&&(E.exposure=parseFloat(F[1])),(F=P.match(v))&&(E.valid|=2,E.format=F[1]),(F=P.match(_))&&(E.valid|=4,E.height=parseInt(F[1],10),E.width=parseInt(F[2],10)),E.valid&2&&E.valid&4)break}return E.valid&2||i(3,"missing format specifier"),E.valid&4||i(3,"missing image size specifier"),E},p=function(S,R,b){const M=R;if(M<8||M>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);M!==(S[2]<<8|S[3])&&i(3,"wrong scanline width");const v=new Uint8Array(4*R*b);v.length||i(4,"unable to allocate buffer space");let _=0,E=0;const P=4*M,F=new Uint8Array(4),N=new Uint8Array(P);let U=b;for(;U>0&&E<S.byteLength;){E+4>S.byteLength&&i(1),F[0]=S[E++],F[1]=S[E++],F[2]=S[E++],F[3]=S[E++],(F[0]!=2||F[1]!=2||(F[2]<<8|F[3])!=M)&&i(3,"bad rgbe scanline format");let X=0,B;for(;X<P&&E<S.byteLength;){B=S[E++];const O=B>128;if(O&&(B-=128),(B===0||X+B>P)&&i(3,"bad scanline data"),O){const H=S[E++];for(let te=0;te<B;te++)N[X++]=H}else N.set(S.subarray(E,E+B),X),X+=B,E+=B}const D=M;for(let O=0;O<D;O++){let H=0;v[_]=N[O+H],H+=M,v[_+1]=N[O+H],H+=M,v[_+2]=N[O+H],H+=M,v[_+3]=N[O+H],_+=4}U--}return v},x=function(S,R,b,M){const v=S[R+3],_=Math.pow(2,v-128)/255;b[M+0]=S[R+0]*_,b[M+1]=S[R+1]*_,b[M+2]=S[R+2]*_,b[M+3]=1},u=function(S,R,b,M){const v=S[R+3],_=Math.pow(2,v-128)/255;b[M+0]=ls.toHalfFloat(Math.min(S[R+0]*_,65504)),b[M+1]=ls.toHalfFloat(Math.min(S[R+1]*_,65504)),b[M+2]=ls.toHalfFloat(Math.min(S[R+2]*_,65504)),b[M+3]=ls.toHalfFloat(1)},g=new Uint8Array(o);g.pos=0;const m=d(g),y=m.width,w=m.height,k=p(g.subarray(g.pos),y,w);let z,T,A;switch(this.type){case kn:A=k.length/4;const S=new Float32Array(A*4);for(let b=0;b<A;b++)x(k,b*4,S,b*4);z=S,T=kn;break;case fo:A=k.length/4;const R=new Uint16Array(A*4);for(let b=0;b<A;b++)u(k,b*4,R,b*4);z=R,T=fo;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:w,data:z,header:m.string,gamma:m.gamma,exposure:m.exposure,type:T}}setDataType(o){return this.type=o,this}load(o,s,n,a){function e(i,l){switch(i.type){case kn:case fo:i.colorSpace=Ho,i.minFilter=$t,i.magFilter=$t,i.generateMipmaps=!1,i.flipY=!0;break}s&&s(i,l)}return super.load(o,e,n,a)}}class g1 extends Ar{constructor(o){super(o),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(s){return new dl(s)}),this.register(function(s){return new ul(s)}),this.register(function(s){return new kl(s)}),this.register(function(s){return new Ml(s)}),this.register(function(s){return new zl(s)}),this.register(function(s){return new ml(s)}),this.register(function(s){return new gl(s)}),this.register(function(s){return new yl(s)}),this.register(function(s){return new wl(s)}),this.register(function(s){return new fl(s)}),this.register(function(s){return new xl(s)}),this.register(function(s){return new pl(s)}),this.register(function(s){return new bl(s)}),this.register(function(s){return new vl(s)}),this.register(function(s){return new ll(s)}),this.register(function(s){return new Tl(s)}),this.register(function(s){return new Al(s)})}load(o,s,n,a){const e=this;let i;if(this.resourcePath!=="")i=this.resourcePath;else if(this.path!==""){const f=qn.extractUrlBase(o);i=qn.resolveURL(f,this.path)}else i=qn.extractUrlBase(o);this.manager.itemStart(o);const l=function(f){a?a(f):console.error(f),e.manager.itemError(o),e.manager.itemEnd(o)},h=new ga(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(o,function(f){try{e.parse(f,i,function(c){s(c),e.manager.itemEnd(o)},l)}catch(c){l(c)}},n,l)}setDRACOLoader(o){return this.dracoLoader=o,this}setKTX2Loader(o){return this.ktx2Loader=o,this}setMeshoptDecoder(o){return this.meshoptDecoder=o,this}register(o){return this.pluginCallbacks.indexOf(o)===-1&&this.pluginCallbacks.push(o),this}unregister(o){return this.pluginCallbacks.indexOf(o)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(o),1),this}parse(o,s,n,a){let e;const i={},l={},h=new TextDecoder;if(typeof o=="string")e=JSON.parse(o);else if(o instanceof ArrayBuffer)if(h.decode(new Uint8Array(o,0,4))===er){try{i[st.KHR_BINARY_GLTF]=new Sl(o)}catch(r){a&&a(r);return}e=JSON.parse(i[st.KHR_BINARY_GLTF].content)}else e=JSON.parse(h.decode(o));else e=o;if(e.asset===void 0||e.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const f=new Bl(e,{path:s||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){const r=this.pluginCallbacks[c](f);r.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[r.name]=r,i[r.name]=!0}if(e.extensionsUsed)for(let c=0;c<e.extensionsUsed.length;++c){const r=e.extensionsUsed[c],d=e.extensionsRequired||[];switch(r){case st.KHR_MATERIALS_UNLIT:i[r]=new hl;break;case st.KHR_DRACO_MESH_COMPRESSION:i[r]=new Rl(e,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:i[r]=new Ll;break;case st.KHR_MESH_QUANTIZATION:i[r]=new _l;break;default:d.indexOf(r)>=0&&l[r]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+r+'".')}}f.setExtensions(i),f.setPlugins(l),f.parse(n,a)}parseAsync(o,s){const n=this;return new Promise(function(a,e){n.parse(o,s,a,e)})}}function cl(){let t={};return{get:function(o){return t[o]},add:function(o,s){t[o]=s},remove:function(o){delete t[o]},removeAll:function(){t={}}}}const st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class ll{constructor(o){this.parser=o,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const o=this.parser,s=this.parser.json.nodes||[];for(let n=0,a=s.length;n<a;n++){const e=s[n];e.extensions&&e.extensions[this.name]&&e.extensions[this.name].light!==void 0&&o._addNodeRef(this.cache,e.extensions[this.name].light)}}_loadLight(o){const s=this.parser,n="light:"+o;let a=s.cache.get(n);if(a)return a;const e=s.json,h=((e.extensions&&e.extensions[this.name]||{}).lights||[])[o];let f;const c=new yo(16777215);h.color!==void 0&&c.setRGB(h.color[0],h.color[1],h.color[2],Ho);const r=h.range!==void 0?h.range:0;switch(h.type){case"directional":f=new Lr(c),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new Rr(c),f.distance=r;break;case"spot":f=new Sr(c),f.distance=r,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,f.angle=h.spot.outerConeAngle,f.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return f.position.set(0,0,0),Uo(f,h),h.intensity!==void 0&&(f.intensity=h.intensity),f.name=s.createUniqueName(h.name||"light_"+o),a=Promise.resolve(f),s.cache.add(n,a),a}getDependency(o,s){if(o==="light")return this._loadLight(s)}createNodeAttachment(o){const s=this,n=this.parser,e=n.json.nodes[o],l=(e.extensions&&e.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(h){return n._getNodeRef(s.cache,l,h)})}}class hl{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return vn}extendParams(o,s,n){const a=[];o.color=new yo(1,1,1),o.opacity=1;const e=s.pbrMetallicRoughness;if(e){if(Array.isArray(e.baseColorFactor)){const i=e.baseColorFactor;o.color.setRGB(i[0],i[1],i[2],Ho),o.opacity=i[3]}e.baseColorTexture!==void 0&&a.push(n.assignTexture(o,"map",e.baseColorTexture,Tn))}return Promise.all(a)}}class fl{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(o,s){const a=this.parser.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=a.extensions[this.name].emissiveStrength;return e!==void 0&&(s.emissiveIntensity=e),Promise.resolve()}}class dl{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Yo}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];if(i.clearcoatFactor!==void 0&&(s.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&e.push(n.assignTexture(s,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(s.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&e.push(n.assignTexture(s,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(e.push(n.assignTexture(s,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const l=i.clearcoatNormalTexture.scale;s.clearcoatNormalScale=new pn(l,l)}return Promise.all(e)}}class ul{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Yo}extendMaterialParams(o,s){const a=this.parser.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=a.extensions[this.name];return s.dispersion=e.dispersion!==void 0?e.dispersion:0,Promise.resolve()}}class pl{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Yo}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return i.iridescenceFactor!==void 0&&(s.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&e.push(n.assignTexture(s,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(s.iridescenceIOR=i.iridescenceIor),s.iridescenceThicknessRange===void 0&&(s.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&e.push(n.assignTexture(s,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(e)}}class ml{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Yo}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[];s.sheenColor=new yo(0,0,0),s.sheenRoughness=0,s.sheen=1;const i=a.extensions[this.name];if(i.sheenColorFactor!==void 0){const l=i.sheenColorFactor;s.sheenColor.setRGB(l[0],l[1],l[2],Ho)}return i.sheenRoughnessFactor!==void 0&&(s.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&e.push(n.assignTexture(s,"sheenColorMap",i.sheenColorTexture,Tn)),i.sheenRoughnessTexture!==void 0&&e.push(n.assignTexture(s,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(e)}}class gl{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Yo}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return i.transmissionFactor!==void 0&&(s.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&e.push(n.assignTexture(s,"transmissionMap",i.transmissionTexture)),Promise.all(e)}}class yl{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Yo}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];s.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&e.push(n.assignTexture(s,"thicknessMap",i.thicknessTexture)),s.attenuationDistance=i.attenuationDistance||1/0;const l=i.attenuationColor||[1,1,1];return s.attenuationColor=new yo().setRGB(l[0],l[1],l[2],Ho),Promise.all(e)}}class wl{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_IOR}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Yo}extendMaterialParams(o,s){const a=this.parser.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=a.extensions[this.name];return s.ior=e.ior!==void 0?e.ior:1.5,Promise.resolve()}}class xl{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Yo}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];s.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&e.push(n.assignTexture(s,"specularIntensityMap",i.specularTexture));const l=i.specularColorFactor||[1,1,1];return s.specularColor=new yo().setRGB(l[0],l[1],l[2],Ho),i.specularColorTexture!==void 0&&e.push(n.assignTexture(s,"specularColorMap",i.specularColorTexture,Tn)),Promise.all(e)}}class vl{constructor(o){this.parser=o,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Yo}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return s.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&e.push(n.assignTexture(s,"bumpMap",i.bumpTexture)),Promise.all(e)}}class bl{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Yo}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return i.anisotropyStrength!==void 0&&(s.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(s.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&e.push(n.assignTexture(s,"anisotropyMap",i.anisotropyTexture)),Promise.all(e)}}class kl{constructor(o){this.parser=o,this.name=st.KHR_TEXTURE_BASISU}loadTexture(o){const s=this.parser,n=s.json,a=n.textures[o];if(!a.extensions||!a.extensions[this.name])return null;const e=a.extensions[this.name],i=s.options.ktx2Loader;if(!i){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return s.loadTextureImage(o,e.source,i)}}class Ml{constructor(o){this.parser=o,this.name=st.EXT_TEXTURE_WEBP}loadTexture(o){const s=this.name,n=this.parser,a=n.json,e=a.textures[o];if(!e.extensions||!e.extensions[s])return null;const i=e.extensions[s],l=a.images[i.source];let h=n.textureLoader;if(l.uri){const f=n.options.manager.getHandler(l.uri);f!==null&&(h=f)}return n.loadTextureImage(o,i.source,h)}}class zl{constructor(o){this.parser=o,this.name=st.EXT_TEXTURE_AVIF}loadTexture(o){const s=this.name,n=this.parser,a=n.json,e=a.textures[o];if(!e.extensions||!e.extensions[s])return null;const i=e.extensions[s],l=a.images[i.source];let h=n.textureLoader;if(l.uri){const f=n.options.manager.getHandler(l.uri);f!==null&&(h=f)}return n.loadTextureImage(o,i.source,h)}}class Tl{constructor(o){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=o}loadBufferView(o){const s=this.parser.json,n=s.bufferViews[o];if(n.extensions&&n.extensions[this.name]){const a=n.extensions[this.name],e=this.parser.getDependency("buffer",a.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return e.then(function(l){const h=a.byteOffset||0,f=a.byteLength||0,c=a.count,r=a.byteStride,d=new Uint8Array(l,h,f);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(c,r,d,a.mode,a.filter).then(function(p){return p.buffer}):i.ready.then(function(){const p=new ArrayBuffer(c*r);return i.decodeGltfBuffer(new Uint8Array(p),c,r,d,a.mode,a.filter),p})})}else return null}}class Al{constructor(o){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=o}createNodeMesh(o){const s=this.parser.json,n=s.nodes[o];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const a=s.meshes[n.mesh];for(const f of a.primitives)if(f.mode!==Lo.TRIANGLES&&f.mode!==Lo.TRIANGLE_STRIP&&f.mode!==Lo.TRIANGLE_FAN&&f.mode!==void 0)return null;const i=n.extensions[this.name].attributes,l=[],h={};for(const f in i)l.push(this.parser.getDependency("accessor",i[f]).then(c=>(h[f]=c,h[f])));return l.length<1?null:(l.push(this.parser.createNodeMesh(o)),Promise.all(l).then(f=>{const c=f.pop(),r=c.isGroup?c.children:[c],d=f[0].count,p=[];for(const x of r){const u=new Dt,g=new at,m=new ns,y=new at(1,1,1),w=new _r(x.geometry,x.material,d);for(let k=0;k<d;k++)h.TRANSLATION&&g.fromBufferAttribute(h.TRANSLATION,k),h.ROTATION&&m.fromBufferAttribute(h.ROTATION,k),h.SCALE&&y.fromBufferAttribute(h.SCALE,k),w.setMatrixAt(k,u.compose(g,m,y));for(const k in h)if(k==="_COLOR_0"){const z=h[k];w.instanceColor=new zo(z.array,z.itemSize,z.normalized)}else k!=="TRANSLATION"&&k!=="ROTATION"&&k!=="SCALE"&&x.geometry.setAttribute(k,h[k]);vi.prototype.copy.call(w,x),this.parser.assignFinalMaterial(w),p.push(w)}return c.isGroup?(c.clear(),c.add(...p),c):p[0]}))}}const er="glTF",jn=12,ci={JSON:1313821514,BIN:5130562};class Sl{constructor(o){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;const s=new DataView(o,0,jn),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(o.slice(0,4))),version:s.getUint32(4,!0),length:s.getUint32(8,!0)},this.header.magic!==er)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-jn,e=new DataView(o,jn);let i=0;for(;i<a;){const l=e.getUint32(i,!0);i+=4;const h=e.getUint32(i,!0);if(i+=4,h===ci.JSON){const f=new Uint8Array(o,jn+i,l);this.content=n.decode(f)}else if(h===ci.BIN){const f=jn+i;this.body=o.slice(f,f+l)}i+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Rl{constructor(o,s){if(!s)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=o,this.dracoLoader=s,this.dracoLoader.preload()}decodePrimitive(o,s){const n=this.json,a=this.dracoLoader,e=o.extensions[this.name].bufferView,i=o.extensions[this.name].attributes,l={},h={},f={};for(const c in i){const r=pa[c]||c.toLowerCase();l[r]=i[c]}for(const c in o.attributes){const r=pa[c]||c.toLowerCase();if(i[c]!==void 0){const d=n.accessors[o.attributes[c]],p=zn[d.componentType];f[r]=p.name,h[r]=d.normalized===!0}}return s.getDependency("bufferView",e).then(function(c){return new Promise(function(r,d){a.decodeDracoFile(c,function(p){for(const x in p.attributes){const u=p.attributes[x],g=h[x];g!==void 0&&(u.normalized=g)}r(p)},l,f,Ho,d)})})}}class Ll{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(o,s){return(s.texCoord===void 0||s.texCoord===o.channel)&&s.offset===void 0&&s.rotation===void 0&&s.scale===void 0||(o=o.clone(),s.texCoord!==void 0&&(o.channel=s.texCoord),s.offset!==void 0&&o.offset.fromArray(s.offset),s.rotation!==void 0&&(o.rotation=s.rotation),s.scale!==void 0&&o.repeat.fromArray(s.scale),o.needsUpdate=!0),o}}class _l{constructor(){this.name=st.KHR_MESH_QUANTIZATION}}class tr extends Qr{constructor(o,s,n,a){super(o,s,n,a)}copySampleValue_(o){const s=this.resultBuffer,n=this.sampleValues,a=this.valueSize,e=o*a*3+a;for(let i=0;i!==a;i++)s[i]=n[e+i];return s}interpolate_(o,s,n,a){const e=this.resultBuffer,i=this.sampleValues,l=this.valueSize,h=l*2,f=l*3,c=a-s,r=(n-s)/c,d=r*r,p=d*r,x=o*f,u=x-f,g=-2*p+3*d,m=p-d,y=1-g,w=m-d+r;for(let k=0;k!==l;k++){const z=i[u+k+l],T=i[u+k+h]*c,A=i[x+k+l],S=i[x+k]*c;e[k]=y*z+w*T+g*A+m*S}return e}}const El=new ns;class Fl extends tr{interpolate_(o,s,n,a){const e=super.interpolate_(o,s,n,a);return El.fromArray(e).normalize().toArray(e),e}}const Lo={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},zn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},li={9728:no,9729:$t,9984:jr,9985:Cr,9986:Pr,9987:rn},hi={33071:Nr,33648:Dr,10497:Zs},$s={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},pa={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},en={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Il={CUBICSPLINE:void 0,LINEAR:ki,STEP:Kr},Xs={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Pl(t){return t.DefaultMaterial===void 0&&(t.DefaultMaterial=new bi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zr})),t.DefaultMaterial}function hn(t,o,s){for(const n in s.extensions)t[n]===void 0&&(o.userData.gltfExtensions=o.userData.gltfExtensions||{},o.userData.gltfExtensions[n]=s.extensions[n])}function Uo(t,o){o.extras!==void 0&&(typeof o.extras=="object"?Object.assign(t.userData,o.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+o.extras))}function Cl(t,o,s){let n=!1,a=!1,e=!1;for(let f=0,c=o.length;f<c;f++){const r=o[f];if(r.POSITION!==void 0&&(n=!0),r.NORMAL!==void 0&&(a=!0),r.COLOR_0!==void 0&&(e=!0),n&&a&&e)break}if(!n&&!a&&!e)return Promise.resolve(t);const i=[],l=[],h=[];for(let f=0,c=o.length;f<c;f++){const r=o[f];if(n){const d=r.POSITION!==void 0?s.getDependency("accessor",r.POSITION):t.attributes.position;i.push(d)}if(a){const d=r.NORMAL!==void 0?s.getDependency("accessor",r.NORMAL):t.attributes.normal;l.push(d)}if(e){const d=r.COLOR_0!==void 0?s.getDependency("accessor",r.COLOR_0):t.attributes.color;h.push(d)}}return Promise.all([Promise.all(i),Promise.all(l),Promise.all(h)]).then(function(f){const c=f[0],r=f[1],d=f[2];return n&&(t.morphAttributes.position=c),a&&(t.morphAttributes.normal=r),e&&(t.morphAttributes.color=d),t.morphTargetsRelative=!0,t})}function jl(t,o){if(t.updateMorphTargets(),o.weights!==void 0)for(let s=0,n=o.weights.length;s<n;s++)t.morphTargetInfluences[s]=o.weights[s];if(o.extras&&Array.isArray(o.extras.targetNames)){const s=o.extras.targetNames;if(t.morphTargetInfluences.length===s.length){t.morphTargetDictionary={};for(let n=0,a=s.length;n<a;n++)t.morphTargetDictionary[s[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Dl(t){let o;const s=t.extensions&&t.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(s?o="draco:"+s.bufferView+":"+s.indices+":"+Ws(s.attributes):o=t.indices+":"+Ws(t.attributes)+":"+t.mode,t.targets!==void 0)for(let n=0,a=t.targets.length;n<a;n++)o+=":"+Ws(t.targets[n]);return o}function Ws(t){let o="";const s=Object.keys(t).sort();for(let n=0,a=s.length;n<a;n++)o+=s[n]+":"+t[s[n]]+";";return o}function ma(t){switch(t){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Nl(t){return t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?"image/jpeg":t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?"image/webp":t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ol=new Dt;class Bl{constructor(o={},s={}){this.json=o,this.extensions={},this.plugins={},this.options=s,this.cache=new cl,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,a=-1,e=!1,i=-1;if(typeof navigator<"u"){const l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;const h=l.match(/Version\/(\d+)/);a=n&&h?parseInt(h[1],10):-1,e=l.indexOf("Firefox")>-1,i=e?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&a<17||e&&i<98?this.textureLoader=new Er(this.options.manager):this.textureLoader=new Fr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ga(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(o){this.extensions=o}setPlugins(o){this.plugins=o}parse(o,s){const n=this,a=this.json,e=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(i){return i._markDefs&&i._markDefs()}),Promise.all(this._invokeAll(function(i){return i.beforeRoot&&i.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(i){const l={scene:i[0][a.scene||0],scenes:i[0],animations:i[1],cameras:i[2],asset:a.asset,parser:n,userData:{}};return hn(e,l,a),Uo(l,a),Promise.all(n._invokeAll(function(h){return h.afterRoot&&h.afterRoot(l)})).then(function(){for(const h of l.scenes)h.updateMatrixWorld();o(l)})}).catch(s)}_markDefs(){const o=this.json.nodes||[],s=this.json.skins||[],n=this.json.meshes||[];for(let a=0,e=s.length;a<e;a++){const i=s[a].joints;for(let l=0,h=i.length;l<h;l++)o[i[l]].isBone=!0}for(let a=0,e=o.length;a<e;a++){const i=o[a];i.mesh!==void 0&&(this._addNodeRef(this.meshCache,i.mesh),i.skin!==void 0&&(n[i.mesh].isSkinnedMesh=!0)),i.camera!==void 0&&this._addNodeRef(this.cameraCache,i.camera)}}_addNodeRef(o,s){s!==void 0&&(o.refs[s]===void 0&&(o.refs[s]=o.uses[s]=0),o.refs[s]++)}_getNodeRef(o,s,n){if(o.refs[s]<=1)return n;const a=n.clone(),e=(i,l)=>{const h=this.associations.get(i);h!=null&&this.associations.set(l,h);for(const[f,c]of i.children.entries())e(c,l.children[f])};return e(n,a),a.name+="_instance_"+o.uses[s]++,a}_invokeOne(o){const s=Object.values(this.plugins);s.push(this);for(let n=0;n<s.length;n++){const a=o(s[n]);if(a)return a}return null}_invokeAll(o){const s=Object.values(this.plugins);s.unshift(this);const n=[];for(let a=0;a<s.length;a++){const e=o(s[a]);e&&n.push(e)}return n}getDependency(o,s){const n=o+":"+s;let a=this.cache.get(n);if(!a){switch(o){case"scene":a=this.loadScene(s);break;case"node":a=this._invokeOne(function(e){return e.loadNode&&e.loadNode(s)});break;case"mesh":a=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(s)});break;case"accessor":a=this.loadAccessor(s);break;case"bufferView":a=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(s)});break;case"buffer":a=this.loadBuffer(s);break;case"material":a=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(s)});break;case"texture":a=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(s)});break;case"skin":a=this.loadSkin(s);break;case"animation":a=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(s)});break;case"camera":a=this.loadCamera(s);break;default:if(a=this._invokeOne(function(e){return e!=this&&e.getDependency&&e.getDependency(o,s)}),!a)throw new Error("Unknown type: "+o);break}this.cache.add(n,a)}return a}getDependencies(o){let s=this.cache.get(o);if(!s){const n=this,a=this.json[o+(o==="mesh"?"es":"s")]||[];s=Promise.all(a.map(function(e,i){return n.getDependency(o,i)})),this.cache.add(o,s)}return s}loadBuffer(o){const s=this.json.buffers[o],n=this.fileLoader;if(s.type&&s.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+s.type+" buffer type is not supported.");if(s.uri===void 0&&o===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(e,i){n.load(qn.resolveURL(s.uri,a.path),e,void 0,function(){i(new Error('THREE.GLTFLoader: Failed to load buffer "'+s.uri+'".'))})})}loadBufferView(o){const s=this.json.bufferViews[o];return this.getDependency("buffer",s.buffer).then(function(n){const a=s.byteLength||0,e=s.byteOffset||0;return n.slice(e,e+a)})}loadAccessor(o){const s=this,n=this.json,a=this.json.accessors[o];if(a.bufferView===void 0&&a.sparse===void 0){const i=$s[a.type],l=zn[a.componentType],h=a.normalized===!0,f=new l(a.count*i);return Promise.resolve(new Qt(f,i,h))}const e=[];return a.bufferView!==void 0?e.push(this.getDependency("bufferView",a.bufferView)):e.push(null),a.sparse!==void 0&&(e.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),e.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(e).then(function(i){const l=i[0],h=$s[a.type],f=zn[a.componentType],c=f.BYTES_PER_ELEMENT,r=c*h,d=a.byteOffset||0,p=a.bufferView!==void 0?n.bufferViews[a.bufferView].byteStride:void 0,x=a.normalized===!0;let u,g;if(p&&p!==r){const m=Math.floor(d/p),y="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+m+":"+a.count;let w=s.cache.get(y);w||(u=new f(l,m*p,a.count*p/c),w=new Ir(u,p/c),s.cache.add(y,w)),g=new ka(w,h,d%p/c,x)}else l===null?u=new f(a.count*h):u=new f(l,d,a.count*h),g=new Qt(u,h,x);if(a.sparse!==void 0){const m=$s.SCALAR,y=zn[a.sparse.indices.componentType],w=a.sparse.indices.byteOffset||0,k=a.sparse.values.byteOffset||0,z=new y(i[1],w,a.sparse.count*m),T=new f(i[2],k,a.sparse.count*h);l!==null&&(g=new Qt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,S=z.length;A<S;A++){const R=z[A];if(g.setX(R,T[A*h]),h>=2&&g.setY(R,T[A*h+1]),h>=3&&g.setZ(R,T[A*h+2]),h>=4&&g.setW(R,T[A*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=x}return g})}loadTexture(o){const s=this.json,n=this.options,e=s.textures[o].source,i=s.images[e];let l=this.textureLoader;if(i.uri){const h=n.manager.getHandler(i.uri);h!==null&&(l=h)}return this.loadTextureImage(o,e,l)}loadTextureImage(o,s,n){const a=this,e=this.json,i=e.textures[o],l=e.images[s],h=(l.uri||l.bufferView)+":"+i.sampler;if(this.textureCache[h])return this.textureCache[h];const f=this.loadImageSource(s,n).then(function(c){c.flipY=!1,c.name=i.name||l.name||"",c.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(c.name=l.uri);const d=(e.samplers||{})[i.sampler]||{};return c.magFilter=li[d.magFilter]||$t,c.minFilter=li[d.minFilter]||rn,c.wrapS=hi[d.wrapS]||Zs,c.wrapT=hi[d.wrapT]||Zs,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==no&&c.minFilter!==$t,a.associations.set(c,{textures:o}),c}).catch(function(){return null});return this.textureCache[h]=f,f}loadImageSource(o,s){const n=this,a=this.json,e=this.options;if(this.sourceCache[o]!==void 0)return this.sourceCache[o].then(r=>r.clone());const i=a.images[o],l=self.URL||self.webkitURL;let h=i.uri||"",f=!1;if(i.bufferView!==void 0)h=n.getDependency("bufferView",i.bufferView).then(function(r){f=!0;const d=new Blob([r],{type:i.mimeType});return h=l.createObjectURL(d),h});else if(i.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+o+" is missing URI and bufferView");const c=Promise.resolve(h).then(function(r){return new Promise(function(d,p){let x=d;s.isImageBitmapLoader===!0&&(x=function(u){const g=new Ks(u);g.needsUpdate=!0,d(g)}),s.load(qn.resolveURL(r,e.path),x,void 0,p)})}).then(function(r){return f===!0&&l.revokeObjectURL(h),Uo(r,i),r.userData.mimeType=i.mimeType||Nl(i.uri),r}).catch(function(r){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),r});return this.sourceCache[o]=c,c}assignTexture(o,s,n,a){const e=this;return this.getDependency("texture",n.index).then(function(i){if(!i)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(i=i.clone(),i.channel=n.texCoord),e.extensions[st.KHR_TEXTURE_TRANSFORM]){const l=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(l){const h=e.associations.get(i);i=e.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(i,l),e.associations.set(i,h)}}return a!==void 0&&(i.colorSpace=a),o[s]=i,i})}assignFinalMaterial(o){const s=o.geometry;let n=o.material;const a=s.attributes.tangent===void 0,e=s.attributes.color!==void 0,i=s.attributes.normal===void 0;if(o.isPoints){const l="PointsMaterial:"+n.uuid;let h=this.cache.get(l);h||(h=new Or,Ns.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,h.sizeAttenuation=!1,this.cache.add(l,h)),n=h}else if(o.isLine){const l="LineBasicMaterial:"+n.uuid;let h=this.cache.get(l);h||(h=new Br,Ns.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,this.cache.add(l,h)),n=h}if(a||e||i){let l="ClonedMaterial:"+n.uuid+":";a&&(l+="derivative-tangents:"),e&&(l+="vertex-colors:"),i&&(l+="flat-shading:");let h=this.cache.get(l);h||(h=n.clone(),e&&(h.vertexColors=!0),i&&(h.flatShading=!0),a&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(l,h),this.associations.set(h,this.associations.get(n))),n=h}o.material=n}getMaterialType(){return bi}loadMaterial(o){const s=this,n=this.json,a=this.extensions,e=n.materials[o];let i;const l={},h=e.extensions||{},f=[];if(h[st.KHR_MATERIALS_UNLIT]){const r=a[st.KHR_MATERIALS_UNLIT];i=r.getMaterialType(),f.push(r.extendParams(l,e,s))}else{const r=e.pbrMetallicRoughness||{};if(l.color=new yo(1,1,1),l.opacity=1,Array.isArray(r.baseColorFactor)){const d=r.baseColorFactor;l.color.setRGB(d[0],d[1],d[2],Ho),l.opacity=d[3]}r.baseColorTexture!==void 0&&f.push(s.assignTexture(l,"map",r.baseColorTexture,Tn)),l.metalness=r.metallicFactor!==void 0?r.metallicFactor:1,l.roughness=r.roughnessFactor!==void 0?r.roughnessFactor:1,r.metallicRoughnessTexture!==void 0&&(f.push(s.assignTexture(l,"metalnessMap",r.metallicRoughnessTexture)),f.push(s.assignTexture(l,"roughnessMap",r.metallicRoughnessTexture))),i=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(o)}),f.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(o,l)})))}e.doubleSided===!0&&(l.side=_o);const c=e.alphaMode||Xs.OPAQUE;if(c===Xs.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,c===Xs.MASK&&(l.alphaTest=e.alphaCutoff!==void 0?e.alphaCutoff:.5)),e.normalTexture!==void 0&&i!==vn&&(f.push(s.assignTexture(l,"normalMap",e.normalTexture)),l.normalScale=new pn(1,1),e.normalTexture.scale!==void 0)){const r=e.normalTexture.scale;l.normalScale.set(r,r)}if(e.occlusionTexture!==void 0&&i!==vn&&(f.push(s.assignTexture(l,"aoMap",e.occlusionTexture)),e.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=e.occlusionTexture.strength)),e.emissiveFactor!==void 0&&i!==vn){const r=e.emissiveFactor;l.emissive=new yo().setRGB(r[0],r[1],r[2],Ho)}return e.emissiveTexture!==void 0&&i!==vn&&f.push(s.assignTexture(l,"emissiveMap",e.emissiveTexture,Tn)),Promise.all(f).then(function(){const r=new i(l);return e.name&&(r.name=e.name),Uo(r,e),s.associations.set(r,{materials:o}),e.extensions&&hn(a,r,e),r})}createUniqueName(o){const s=Ur.sanitizeNodeName(o||"");return s in this.nodeNamesUsed?s+"_"+ ++this.nodeNamesUsed[s]:(this.nodeNamesUsed[s]=0,s)}loadGeometries(o){const s=this,n=this.extensions,a=this.primitiveCache;function e(l){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,s).then(function(h){return fi(h,l,s)})}const i=[];for(let l=0,h=o.length;l<h;l++){const f=o[l],c=Dl(f),r=a[c];if(r)i.push(r.promise);else{let d;f.extensions&&f.extensions[st.KHR_DRACO_MESH_COMPRESSION]?d=e(f):d=fi(new Eo,f,s),a[c]={primitive:f,promise:d},i.push(d)}}return Promise.all(i)}loadMesh(o){const s=this,n=this.json,a=this.extensions,e=n.meshes[o],i=e.primitives,l=[];for(let h=0,f=i.length;h<f;h++){const c=i[h].material===void 0?Pl(this.cache):this.getDependency("material",i[h].material);l.push(c)}return l.push(s.loadGeometries(i)),Promise.all(l).then(function(h){const f=h.slice(0,h.length-1),c=h[h.length-1],r=[];for(let p=0,x=c.length;p<x;p++){const u=c[p],g=i[p];let m;const y=f[p];if(g.mode===Lo.TRIANGLES||g.mode===Lo.TRIANGLE_STRIP||g.mode===Lo.TRIANGLE_FAN||g.mode===void 0)m=e.isSkinnedMesh===!0?new qr(u,y):new ro(u,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Lo.TRIANGLE_STRIP?m.geometry=ja(m.geometry,Jr):g.mode===Lo.TRIANGLE_FAN&&(m.geometry=ja(m.geometry,ec));else if(g.mode===Lo.LINES)m=new Vr(u,y);else if(g.mode===Lo.LINE_STRIP)m=new Hr(u,y);else if(g.mode===Lo.LINE_LOOP)m=new Yr(u,y);else if(g.mode===Lo.POINTS)m=new cn(u,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&jl(m,e),m.name=s.createUniqueName(e.name||"mesh_"+o),Uo(m,e),g.extensions&&hn(a,m,g),s.assignFinalMaterial(m),r.push(m)}for(let p=0,x=r.length;p<x;p++)s.associations.set(r[p],{meshes:o,primitives:p});if(r.length===1)return e.extensions&&hn(a,r[0],e),r[0];const d=new ws;e.extensions&&hn(a,d,e),s.associations.set(d,{meshes:o});for(let p=0,x=r.length;p<x;p++)d.add(r[p]);return d})}loadCamera(o){let s;const n=this.json.cameras[o],a=n[n.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?s=new Gr(Vo.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):n.type==="orthographic"&&(s=new Jo(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),n.name&&(s.name=this.createUniqueName(n.name)),Uo(s,n),Promise.resolve(s)}loadSkin(o){const s=this.json.skins[o],n=[];for(let a=0,e=s.joints.length;a<e;a++)n.push(this._loadNodeShallow(s.joints[a]));return s.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",s.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(a){const e=a.pop(),i=a,l=[],h=[];for(let f=0,c=i.length;f<c;f++){const r=i[f];if(r){l.push(r);const d=new Dt;e!==null&&d.fromArray(e.array,f*16),h.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',s.joints[f])}return new $r(l,h)})}loadAnimation(o){const s=this.json,n=this,a=s.animations[o],e=a.name?a.name:"animation_"+o,i=[],l=[],h=[],f=[],c=[];for(let r=0,d=a.channels.length;r<d;r++){const p=a.channels[r],x=a.samplers[p.sampler],u=p.target,g=u.node,m=a.parameters!==void 0?a.parameters[x.input]:x.input,y=a.parameters!==void 0?a.parameters[x.output]:x.output;u.node!==void 0&&(i.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",m)),h.push(this.getDependency("accessor",y)),f.push(x),c.push(u))}return Promise.all([Promise.all(i),Promise.all(l),Promise.all(h),Promise.all(f),Promise.all(c)]).then(function(r){const d=r[0],p=r[1],x=r[2],u=r[3],g=r[4],m=[];for(let w=0,k=d.length;w<k;w++){const z=d[w],T=p[w],A=x[w],S=u[w],R=g[w];if(z===void 0)continue;z.updateMatrix&&z.updateMatrix();const b=n._createAnimationTracks(z,T,A,S,R);if(b)for(let M=0;M<b.length;M++)m.push(b[M])}const y=new Xr(e,void 0,m);return Uo(y,a),y})}createNodeMesh(o){const s=this.json,n=this,a=s.nodes[o];return a.mesh===void 0?null:n.getDependency("mesh",a.mesh).then(function(e){const i=n._getNodeRef(n.meshCache,a.mesh,e);return a.weights!==void 0&&i.traverse(function(l){if(l.isMesh)for(let h=0,f=a.weights.length;h<f;h++)l.morphTargetInfluences[h]=a.weights[h]}),i})}loadNode(o){const s=this.json,n=this,a=s.nodes[o],e=n._loadNodeShallow(o),i=[],l=a.children||[];for(let f=0,c=l.length;f<c;f++)i.push(n.getDependency("node",l[f]));const h=a.skin===void 0?Promise.resolve(null):n.getDependency("skin",a.skin);return Promise.all([e,Promise.all(i),h]).then(function(f){const c=f[0],r=f[1],d=f[2];d!==null&&c.traverse(function(p){p.isSkinnedMesh&&p.bind(d,Ol)});for(let p=0,x=r.length;p<x;p++)c.add(r[p]);return c})}_loadNodeShallow(o){const s=this.json,n=this.extensions,a=this;if(this.nodeCache[o]!==void 0)return this.nodeCache[o];const e=s.nodes[o],i=e.name?a.createUniqueName(e.name):"",l=[],h=a._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(o)});return h&&l.push(h),e.camera!==void 0&&l.push(a.getDependency("camera",e.camera).then(function(f){return a._getNodeRef(a.cameraCache,e.camera,f)})),a._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(o)}).forEach(function(f){l.push(f)}),this.nodeCache[o]=Promise.all(l).then(function(f){let c;if(e.isBone===!0?c=new Wr:f.length>1?c=new ws:f.length===1?c=f[0]:c=new vi,c!==f[0])for(let r=0,d=f.length;r<d;r++)c.add(f[r]);if(e.name&&(c.userData.name=e.name,c.name=i),Uo(c,e),e.extensions&&hn(n,c,e),e.matrix!==void 0){const r=new Dt;r.fromArray(e.matrix),c.applyMatrix4(r)}else e.translation!==void 0&&c.position.fromArray(e.translation),e.rotation!==void 0&&c.quaternion.fromArray(e.rotation),e.scale!==void 0&&c.scale.fromArray(e.scale);if(!a.associations.has(c))a.associations.set(c,{});else if(e.mesh!==void 0&&a.meshCache.refs[e.mesh]>1){const r=a.associations.get(c);a.associations.set(c,{...r})}return a.associations.get(c).nodes=o,c}),this.nodeCache[o]}loadScene(o){const s=this.extensions,n=this.json.scenes[o],a=this,e=new ws;n.name&&(e.name=a.createUniqueName(n.name)),Uo(e,n),n.extensions&&hn(s,e,n);const i=n.nodes||[],l=[];for(let h=0,f=i.length;h<f;h++)l.push(a.getDependency("node",i[h]));return Promise.all(l).then(function(h){for(let c=0,r=h.length;c<r;c++)e.add(h[c]);const f=c=>{const r=new Map;for(const[d,p]of a.associations)(d instanceof Ns||d instanceof Ks)&&r.set(d,p);return c.traverse(d=>{const p=a.associations.get(d);p!=null&&r.set(d,p)}),r};return a.associations=f(e),e})}_createAnimationTracks(o,s,n,a,e){const i=[],l=o.name?o.name:o.uuid,h=[];en[e.path]===en.weights?o.traverse(function(d){d.morphTargetInfluences&&h.push(d.name?d.name:d.uuid)}):h.push(l);let f;switch(en[e.path]){case en.weights:f=Na;break;case en.rotation:f=Oa;break;case en.translation:case en.scale:f=Da;break;default:switch(n.itemSize){case 1:f=Na;break;case 2:case 3:default:f=Da;break}break}const c=a.interpolation!==void 0?Il[a.interpolation]:ki,r=this._getArrayFromAccessor(n);for(let d=0,p=h.length;d<p;d++){const x=new f(h[d]+"."+en[e.path],s.array,r,c);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),i.push(x)}return i}_getArrayFromAccessor(o){let s=o.array;if(o.normalized){const n=ma(s.constructor),a=new Float32Array(s.length);for(let e=0,i=s.length;e<i;e++)a[e]=s[e]*n;s=a}return s}_createCubicSplineTrackInterpolant(o){o.createInterpolant=function(n){const a=this instanceof Oa?Fl:tr;return new a(this.times,this.values,this.getValueSize()/3,n)},o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Ul(t,o,s){const n=o.attributes,a=new xa;if(n.POSITION!==void 0){const l=s.json.accessors[n.POSITION],h=l.min,f=l.max;if(h!==void 0&&f!==void 0){if(a.set(new at(h[0],h[1],h[2]),new at(f[0],f[1],f[2])),l.normalized){const c=ma(zn[l.componentType]);a.min.multiplyScalar(c),a.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const e=o.targets;if(e!==void 0){const l=new at,h=new at;for(let f=0,c=e.length;f<c;f++){const r=e[f];if(r.POSITION!==void 0){const d=s.json.accessors[r.POSITION],p=d.min,x=d.max;if(p!==void 0&&x!==void 0){if(h.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),h.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),h.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),d.normalized){const u=ma(zn[d.componentType]);h.multiplyScalar(u)}l.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(l)}t.boundingBox=a;const i=new gi;a.getCenter(i.center),i.radius=a.min.distanceTo(a.max)/2,t.boundingSphere=i}function fi(t,o,s){const n=o.attributes,a=[];function e(i,l){return s.getDependency("accessor",i).then(function(h){t.setAttribute(l,h)})}for(const i in n){const l=pa[i]||i.toLowerCase();l in t.attributes||a.push(e(n[i],l))}if(o.indices!==void 0&&!t.index){const i=s.getDependency("accessor",o.indices).then(function(l){t.setIndex(l)});a.push(i)}return Ba.workingColorSpace!==Ho&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ba.workingColorSpace}" not supported.`),Uo(t,o),Ul(t,o,s),Promise.all(a).then(function(){return o.targets!==void 0?Cl(t,o.targets,s):t})}const Ue=(t,o,s)=>{const n=Math.min(1,Math.max(0,(s-t)/(o-t)));return n*n*(3-2*n)},gs=()=>Math.random()<.5?-1:1;function ql(t,o){const s=o.paws[0].knead={},n=o.paws[2].knead={};let a=[],e=-1,i=-1,l=0,h=0;function f(c,r,d,p){const x=r===0?.89:r===e?.85:r%2?.967:1,u=p*x,g=(z,T,A,S)=>Ue(z,T,d)*Ue(S,A,d);c.reach=u*g(.052,.268,.389,.584),c.press=u*g(.354,.768,1.065,1.53);const m=r>1?1:0,y=r+2<=e?1:0,w=(z,T,A,S,R,b,M)=>p*(z+(T-z)*Ue(S,R,d)-(T-A)*Ue(b,M,d));c.curl=p*.71*m*Ue(.285,0,d)+w(0,x,.71*y,1.039,1.59,1.805,2),c.release=u*g(1.415,1.658,1.729,1.997),c.lift=w(.745*m,x,0,.015,.166,.229,.443)+p*y*.745*Ue(1.421,1.978,d)+.58*c.release*(1-y);const k=!r&&t.maddie&&!t.deckTuck&&p>0&&d<.91;c.unfold=k?Ue(.01,.545,d)*Ue(0,.81,u):void 0,c.ahead=w(.51*m,x,.51*y,k?.093:.057,k?.723:.368,1.521,1.924),k&&(c.lift=u*g(.008,.212,.481,.756),c.reach=u*g(.084,.367,.492,.718),c.press=u*g(.646,.895,1.065,1.53))}return f(s,0,0,0),f(n,0,0,0),(c,r,d)=>{const p=t.time;r&&(h=p+.39);const x=t.mode==="lie"&&t.lie>.94&&t.sleep<.18&&!t.toy&&t.annoy<.24;if(!a.length&&x&&r&&d&&p>l&&t.pleasure>.394){i=o.restSide,e=3+Math.floor(4*Math.random());const y=.438+.113*Math.random();a.push(p);for(let w=0;w<=e+1;w++)a.push(a[w]+y*(.96+.165*Math.random()+(w===e?.156:0)))}let u=0,g=0;if(a.length){let y=0;for(;y<a.length-2&&p>a[y+1];)y++;const w=Math.min(1,(p-a[y])/(a[y+1]-a[y]));!y&&t.maddie&&!t.deckTuck&&t.mode==="stand"?e=0:(!x||p>h)&&(e=Math.min(e,y+1));const k=Ue(.72,.952,t.lie)*Ue(.47,.188,t.sleep)*Ue(.44,.236,t.annoy),z=y%2?-i:i;for(let T=0;T<2;T++){const A=y-T,S=(T?-z:z)>0?n:s;A<0||A>e||(f(S,A,w+T,k),S===s?u=k:g=k)}(p>=a[e+2]||!k)&&(a=[],l=p+.727+Math.random()*1.452)}u||f(s,0,0,0),g||f(n,0,0,0);const m=(y,w,k)=>o[y]+=(w-o[y])*(1-Math.exp(-c*k));m("leanOn",n.press-s.press+.31*(s.lift-n.lift),11.8),m("advance",n.ahead+s.ahead,7.48),t.knead+=(Math.max(u,g)-t.knead)*(1-Math.exp(-c*9))}}function Vl(t){const o=t.padLimit??x0,s=t.padLimit?o-.548:3.46,n=t.motion={bearing:0,turnOut:0,cycle:0,backStep:0,bowTurn:0,gatherPads:!1,lineUp:0,leadYaw:0,cadence:1,gait:0,pivot:0,brace:0,lead:1,waking:0,shift:0,arch:0,reach:0,raise:0,bow:0,squint:0,forward:0,tilt:0,trail:0,listen:0,inspect:0,settle:0,pressSide:0,offerChin:0,seatLoad:0,tuckIn:0,lounge:0,unweight:0,leanOn:0,advance:0,tip:0,interest:0,weight:0,carry:0,restSide:1,offset:0,shimmy:0,runOut:0,gallop:0,coil:0,burst:0,brake:0,draw:0,drive:0,follow:0,rollIn:0},a=n.paws=Array.from({length:4},()=>({z:0,lift:0,flex:0,extend:0,fromRest:0,remaining:0}));let e=null,i=1,l=0,h=.49,f=.04,c=.49,r=0,d=0,p=0,x=0,u=0,g=0,m=0,y=.446,w=null;function k(ne){r=t.lie,d=t.time,e=t.time+Math.max(n.gait?1.3:0,.47*Math.max(t.sit,t.walk,.8*t.lie)+.32*t.sleep),i=.895+.112*Math.random(),m=.493+.19*r+.21*t.sleep+.28*(Math.random()-.5),y=.555+.046*Math.random()+.079*r,h=.485+.026*Math.random(),f=.031+.026*Math.random();const oe=t.heading+t.yawRate/12,ee=Math.sin(oe),I=Math.cos(oe),j=(W,he,de)=>Math.abs(he)<.001?10:(o-.175*Math.abs(de)-Math.sign(he)*W)/Math.abs(he),q=Math.min(j(t.pos.x,ee,I),j(t.pos.z,I,ee))-t.step/14,G=v0+h+.195+f-q;if(p=G>.015?Math.min(1.13,G+.043):0,x=0,!p&&ne&&Math.max(Math.abs(t.pos.x),Math.abs(t.pos.z))<2.03&&n.reach<.04){const W=Math.atan2(ne.x-t.pos.x,ne.z-t.pos.z)-oe,he=Math.atan2(Math.sin(W),Math.cos(W)),de=Math.abs(he)<.055?n.restSide:Math.sign(he),ue=.854-Math.abs(he)+.054*(Math.random()-.5);ue>.203&&(x=-de*ue,g=t.time+Math.max(n.gait?1.493:.155,.606*t.sit+.984*t.lie+.23*t.sleep),u=.396+.437*ue,e=g+u+.538)}return p&&(g=Math.max(e,t.time+.77*t.sit+1.16*t.lie+.24*t.sleep),u=.39+.86*p,e=g+u+.655),c=h,l=0,w=null,t.stretch<.1&&(n.lead=x?-Math.sign(x):r>.65?n.restSide:gs()),e+(3.94+m)/i}function z(ne){if(!w){const W=Math.max(n.bow,n.reach,n.trail,n.waking),he=a[0].lift>a[2].lift?-1:a[2].lift>0?1:n.lead,de=n.waking>0&&n.waking<=.497?-n.restSide:he;w={progress:0,load:.49*W,duration:.176+.392*W,first:de,from:{...n},stretch:t.stretch,pads:a.map(ue=>({...ue}))}}const oe=w;oe.progress=Math.min(1,oe.progress+ne/oe.duration);const ee=oe.progress,I=1-Ue(.08,.965,ee);for(const W of["bow","arch","brace","raise","reach","tilt","shift","squint","waking","forward","trail"])n[W]=oe.from[W]*I;t.stretch=oe.stretch*I;const j=.107*oe.stretch,q=.085*oe.stretch,G=oe.from.waking;if(G>0&&oe.from.reach>0){const W=G>.497?.497:0;n.wristFold=(G-W)*Ue(.441+j,0,ee)+W*Ue(.939,.492+q,ee)}for(let W=0;W<4;W++){const he=oe.pads[W],de=a[W],ue=(W<2?-1:1)===oe.first,fe=W%2===0?ue:!ue,pe=W%2===0,se=fe?ee:ee-(pe?.492+q:.43),C=fe?j:-q,ae=1-Ue(.037,pe?.407+C:.519,se),$=pe?.449+C:.556,Z=Math.abs(he.z)+.241*he.remaining,Q=pe?Ue(0,.29,Z):Ue(.025,.58,Z),me=se>=$?0:Math.sin(Math.PI*Ue(0,$,se))*Q;de.z=he.z*ae,de.extend=he.extend*ae,de.fromRest=he.fromRest*ae,de.remaining=he.remaining*ae,de.flex=he.flex*ae+.24*me;const ge=pe?Math.max(.72*Ue(.05,.68,G),.55*he.fromRest):0;de.lift=he.lift*ae+.111*me*(1-ge)}ee===1&&(e=null,w=null)}function T(ne){if(n.backStep=n.bowTurn=n.lineUp=n.leadYaw=0,n.gatherPads=!1,n.wristFold=null,t.mode!=="stretch"){e!==null&&z(ne);return}if(x&&t.time<e+.881){const se=C=>Ue(g,g+u,C);n.bowTurn=x*(se(t.time)-se(t.time-ne))/ne,n.leadYaw=.736*x*(1-se(t.time)),n.lineUp=Ue(g-.31,g+.059,t.time)*(1-Ue(e+.473,e+.881,t.time))}if(p&&t.time>=g&&t.time<e){const se=C=>Ue(g,g+u,C);n.backStep=-p*(se(t.time)-se(t.time-ne))/ne}const oe=(t.time-e)*i,ee=oe-m*Ue(1.22,2.156+m,oe),I=(se,C)=>Ue(se,C,ee),j=(se,C,ae,$)=>I(se,C)*(1-I(ae,$)),q=Ue(0,.21,t.time-d),G=(se,C,ae)=>{const $=se[C]+(ae-se[C])*q;se[C]=Math.abs($)<1e-5?0:$},W=(se,C)=>G(n,se,C);if(ee<2.06){const se=(C,ae)=>Math.abs(ae)<.001?h:(s-Math.sign(ae)*C)/Math.abs(ae);c=Math.max(0,Math.min(h,se(t.pos.x,Math.sin(t.heading)),se(t.pos.z,Math.cos(t.heading))))}const he=c*I(2.06,3.12),ue=Math.max(Math.abs(t.pos.x+Math.sin(t.heading)*(he-l)),Math.abs(t.pos.z+Math.cos(t.heading)*(he-l)))<s+.01?he-l:0;t.pos.x+=Math.sin(t.heading)*ue,t.pos.z+=Math.cos(t.heading)*ue,l=he;const fe=j(0,.21,.42,.67),pe=j(.4,.65,.89,1.16);W("shift",n.lead*(-fe+pe+.52*j(1,1.38,1.55,1.9)-.46*j(1.56,1.9,1.99,2.23)-.72*j(2.25,2.65,3.28,3.75))),W("brace",j(.25,.7,.89,1.295)*.47+j(1.28,1.61,1.79,2.19)+.19*j(2.29,2.61,2.73,3.01)),W("arch",j(.04,.32,.41,.86)*.34+j(2.39,3.16,3.2,3.86)),W("reach",j(.08,.86,2.63,3.3)),W("raise",j(.136,1.462,1.964,3.457)),W("bow",j(.18,1.38,2.014,3.12)-.051*j(1.415,1.685,1.727,1.963)),W("waking",p||x?0:r*(1-t.lie)*(1-I(.23,1.175))),W("squint",j(.66,1.18,2.2,2.72)),W("forward",.311*j(1.326,1.733,1.845,2.184)+j(1.73,2.47,2.72,3.42)+.22*r*j(1.29,1.49,1.54,1.8)),W("tilt",n.lead*j(.57,1.39,2.19,2.81)),W("trail",j(2.39,2.99,3.2,3.81)),G(t,"stretch",j(.158,1.23,2.066,3.007));for(let se=0;se<4;se++){const C=a[se],ae=se%2===0,$=(se<2?-1:1)===n.lead;if(ae){const Z=$?0:y,Q=I(.157+Z,.589+Z),me=j(.089+Z,.301+Z,.339+Z,.64+Z),ge=h+.195+($?f:-f),re=$?2.228:2.761,le=I(re+.051,re+.428),ve=j(re,re+.195,re+.239,re+.496);G(C,"z",Q*ge-he-(ge-c)*le);const ke=1-r*(.42-.149*Ue(.13,.53,Q));G(C,"lift",me*($?.107:.088)*ke+(.035+.101*(ge-c))*ve),G(C,"flex",me*.29-j(.33+Z,.47+Z,.529+Z,.65+Z)*.157+ve*.178),G(C,"extend",Q*(1-le)),C.fromRest=x||p?0:Ue(.55,.9,r)*Ue(.268,.457,n.reach)*(1-I(1.29,1.58)),C.remaining=C.fromRest*(1-C.extend)}else{const Z=$?.68:0,Q=j(2.43+Z,2.66+Z,2.74+Z,2.998+Z),me=$?j(2.974,3.11,3.17,3.36):0;G(C,"z",c*I(2.504+Z,2.936+Z)-he),G(C,"lift",.112*Q+.057*me),G(C,"flex",Q*.4+.64*me),G(C,"extend",$?n.trail:0)}}}let A=-1/0,S=1,R=1/0,b="stand",M=0,v=0,_=0,E=0,P=0,F=1.1,N=2.1,U=.7,X=.5,B=2.84,D=0,O=0,H=.64;const te=()=>t.lie+t.sit+Math.max(t.stretch,n.reach,n.waking,n.trail,w?.load||0);function J(ne){const oe=Math.abs(t.step),ee=Math.abs(t.yawRate);n.pivot+=(Ue(.35,1.62,ee)-n.pivot)*(1-Math.exp(-ne*8));const I=(oe>.038||ee>.017||Math.abs(t.targetStep)>.065)&&te()<.37;if(I&&!n.gait){const de=n.turnOut?n.bearing:t.yawRate;n.cycle=(de>0?.5:0)+(ee>.046?.198:0)*(1-n.turnOut)+.18*n.turnOut,t.hunt&&n.coil>.52&&ee<.35&&(n.cycle=t.strikeSide>0?.284:.784)}const j=(t.hunt?.chase||0)*Ue(.12,1.67,Math.max(oe,.74*t.targetStep));n.runOut=t.hunt?j*Ue(1.23,2.88,oe):Math.max(0,n.runOut-3.73*ne),t.pace+=t.hunt?j*(.48+.656*Ue(.29,2.82,oe)):n.runOut*1.06;const q=t.hunt?.speed>3.5||t.meet?.speed>3.5?Math.max(oe,.87*Math.abs(t.targetStep))/(t.scale||1):0,G=Ue(3.1,4.67,q);n.gallop+=Math.max(-ne*3.1,Math.min(ne*6,G-n.gallop)),G&&(t.pace=Math.max(t.pace,Math.min(5.75,q*.714)));const W=ee*1.315,he=1.65*Ue(.39,.082,oe+.53*ee);if(n.cadence=Math.max(t.pace,Math.min(2.46,W),he),n.gait=I?1.52:Math.max(0,n.gait-ne*n.cadence),t.mode==="stretch"&&x&&t.time>g+u){n.gatherPads=t.time<e+.57;const de=Math.max(0,e-t.time);n.gait=Math.min(n.gait,de*1.49)}n.gait&&(n.cycle=(n.cycle+ne*n.cadence)%1)}function ie(ne,oe,ee,I){const j=t.time,q=t.mode==="lie"||t.mode==="nap",G=q||t.mode==="sit";if(b!==t.mode){if(t.maddie&&b==="lie"&&t.lie>.96&&t.sleep<.05&&(t.mode==="stand"||t.mode==="walk")){A=j,R=1/0;const Ee=t.yaw+.32*t.gazeX;S=Math.abs(Ee)>.031?Math.sign(Ee):n.restSide}b=t.mode;const ce=G&&n.gait?.57:0,ze=G&&q?0:.19*t.sleep+.087*t.lie;_=j+ce+ze,v=t.lie,M=t.sit+v,G&&M<.12&&n.waking<.025&&(n.restSide=gs(),H=.65+.34*Math.random())}const W=j-_,he=Ue(.04+(q?.36*(1-M):0),q?1.29:.729,W),de=Ue(G?.042:.26*v,G?.978:.726+.229*v,W),ue=M+((G?1:0)-M)*de;t.lie=Math.min(ue,v+((q?1:0)-v)*he),t.sit=ue-t.lie;const fe=(ce,ze,Ee)=>n[ce]+=(ze-n[ce])*(1-Math.exp(-ne*Ee)),pe=t.toy?Ue(.6,.049,t.lie+t.sit+t.stretch):0,se=t.meet?.crouch??pe*(t.crouch+.45*t.walk+.18);if(E+=(se-E)*(1-Math.exp(-ne*(se>E?15:8))),t.crouch=E,t.hunt?.wind)P=Math.max(-11,Math.min(11,(t.wiggle-n.shimmy)/ne)),n.shimmy=t.wiggle;else if(n.shimmy||P){const ze=Math.exp(-21*ne),Ee=P+21*n.shimmy;n.shimmy=(n.shimmy+Ee*ne)*ze,P=(P-21*Ee*ne)*ze,Math.abs(n.shimmy)+Math.abs(P)<1e-4&&(n.shimmy=P=0)}const C=t.hunt,ae=C?.launch||0,$=(C?.chase||0)*Ue(.035,.63,t.step-t.targetStep)*Ue(.44,1.26,t.step);fe("coil",C?.coil||0,26),fe("burst",ae,ae>n.burst?25:11),fe("brake",$,$>n.brake?25:9);const Z=pe*(C?.kind==="pat"?.46:C?.kind==="hook"?.84:1),Q=Z*(.29*t.swat+.71*(C?.stroke||0)),me=Z*(.49*(C?.wind||0)+.74*(C?.load||0)*(1-t.swat));fe("draw",me,16),fe("drive",Q,Q>n.drive?25:10.8),fe("follow",n.drive-.52*n.draw,9.4),fe("rollIn",(t.strikeSide||0)*Q,21);const ge=(1-t.walk)*(1-n.reach)*(1-t.sleep)*Math.max(0,1-E);j>B&&(B=j+2.05+Math.random()*4.7,D=gs()*(.3+.7*Math.random())),j>F&&(F=j+2.18+Math.random()*4.6,O=Math.random()*1.12-.54),j>N+U&&(N=j+.72+Math.random()*4.91,U=.42+Math.random()*.58,X=gs()*(.42+Math.random()*.69));const re=Ue(0,1,(j-N)/U);n.tip=X*Math.sin(re*Math.PI*2.7)*Math.sin(re*Math.PI),fe("carry",O*(1-pe)+.36*t.yawRate*pe,1.61),fe("settle",n.restSide*H*t.lie,3.8);const le=t.maddie?.49*Ue(.68,.99,t.lie):0;if(t.maddie&&(n.hindBrace=n.restSide,n.hipLoad??=0,fe("hipLoad",Ue(.83,.997,t.lie),q?7.8:21),n.hipLoad=Math.min(n.hipLoad,Ue(.71,.89,t.lie)),A!==-1/0)){(t.elevation>.001||t.meet||t.deckTuck>.005||t.leap||t.stationLook||t.litter||t.defense||t.hunt||t.toy||t.contact||t.stretch>.005||t.swat>.005||G)&&R===1/0&&(R=j);const ze=Math.min(j,R)-A,Ee=Ue(.135,0,j-R);n.leadEar=S*Ee*Ue(0,.102,ze)*Ue(.344,.14,ze),n.leadPitch=.086*Ee*Ue(.039,.185,ze)*Ue(.565,.211,ze),n.leadReach=Ee*Ue(.046,.234,ze)*Ue(.721,.328,ze),(!Ee||ze>.721)&&(A=-1/0)}fe("tuckIn",le+(1-le)*Ue(.018,.93,t.sleep),4.82),n.lounge=t.lie*Ue(.089,.36,t.lie)*(.755+.307*n.tuckIn+.082*(H-.64)),n.unweight=t.maddie?0:.031*Math.sin(Math.PI*t.lie)+.014*t.lie*Math.sin(Math.PI*n.tuckIn);const ve=-(t.strikeSide||0)*pe*Math.min(1,t.swat+t.pawLift*5+(t.hunt?.load||0)*.64);fe("weight",D*ge*(1-t.lie)+ve,ve?14:3.5);const ke=Ue(.76,.99,t.sit)*ge,Fe=ke*(1-t.annoy),Ie=Fe*t.lean,Me=Fe*(.68*t.chin+.32*t.nudge);fe("pressSide",Ie,Math.abs(Ie)>Math.abs(n.pressSide)?9:4.6),fe("offerChin",Me,Me>n.offerChin?7.1:4.4);const Ge=ke*(.61*n.pressSide+.24*n.listen+.385*n.restSide*H+.254*n.weight);fe("seatLoad",Ge,5.4),fe("interest",oe*ge,7.5);const Le=(.27*t.walk+.59*I)*(1-pe)*(1-t.sleep)*(1-t.lie);fe("inspect",Math.min(1,ee*ge+pe*(.51+.28*E+.17*(t.hunt?.stroke||0))+Le),pe?11:6.9),fe("listen",t.yaw*(1-t.sleep),4.11);const ye=(ce,ze)=>Math.sin(Math.PI*Ue(ze,ze+.48,ce));n.offset=n.restSide*(ye(ue,0)-ye(ue,.49)+ye(t.lie,0)-ye(t.lie,.49))}return{begin:k,bow:T,body:ie,folded:te,stepCycle:J,knead:ql(t,n)}}const Un=(t,o,s,n)=>Ae(t,o,1-Zt(-s*n)),on=t=>Math.atan2(xe(t),Ye(t)),gt=(t,o)=>Ae(t,o,Math.random()),Hl="juniper-v3-bond";function Yl(t){const{x:o,y:s,z:n}=t.rest;return t.tail?"tail":s<-.3?"paws":s>.54?be(o)>.075&&n>.6&&n<.79?"ears":"cheek":n>.82&&s<.395||be(o)<.08&&n>.75&&s>.18&&s<.3?"chin":n>.59?s>.2?"cheek":"chest":n<-.22&&s>.07?"rump":n>.375+.19*be(o)&&s<.14+.35*(n-.62)?"chest":s<-.122&&n<.293&&n>-.238?"belly":"back"}const Ms=.057,Gl=.147,$l=.075,ys=t=>Math.atan2(-t.y,io(t.x,t.z))+Math.asin(De(.2,Ms/t.range));function Xl(t){const o=Te(),s=Te(),n=Te(),a=Te(),e=[Te(-7.8,2.7,3.2),Te(-6.5,1.8,-2.91),Te(-4.8,1,-5.7),Te(.8,1.7,-6),Te(5.5,1.25,2.7),Te(-4,.42,6.6),Te(6.61,.57,-3.86),Te(.6,2.16,6.7),Te(3.46,.06,3.6),Te(-1.8,.06,2.65)],i={yaw:0,pitch:0,roll:0};let l=!0,h=gt(3.9,6.1),f=-10,c=-10,r=0,d=!1,p=0,x=gt(1.2,2.13),u=-10,g=0,m=0,y=0,w=-10;function k(S,R){const b=t.traits.scale||1,M=(S.x-t.pos.x)/b,v=(S.z-t.pos.z)/b,_=Ye(t.heading),E=xe(t.heading),P=M*_-v*E-(R?.x??0),F=M*E+v*_-(R?.z??.805),N=(S.y-(t.elevation||0))/b-.727-(R?.y??.505),U=io(P,F),X=Math.atan2(P,Ae(we(.27,F),F,L(.28,.68,U)));return{x:P,y:N,z:F,yaw:X,pitch:Math.atan2(Ms-N,we(.12,U)),range:io(N,U)}}function z(S,R,b,M,v){const _=t.time;_<=v||M?o.copy(S):o.lerp(S,1-Zt(-12*v)),(!b||M)&&(c=-1,h=we(h,_+2.34));const E=k(o,R);let P=!1;if(_>h){const H=e.filter(te=>{const J=k(te,R),ie=io(J.yaw-t.yaw,J.pitch-t.pitch);return be(J.yaw)<1.24&&ie>.36&&ie<1.51});if(d=H.length===0||Math.random()<.26,d){const te=gt(-.51,.51)+t.yaw*.39,J=gt(1.52,2.24),ie=Ye(t.heading),ne=xe(t.heading);s.set(t.pos.x+te*ie+J*ne,.035,t.pos.z+J*ie-te*ne)}else s.copy(H[Math.floor(Math.random()*H.length)]);n.copy(s),d?(n.x+=.19*Ye(t.heading),n.z-=.19*xe(t.heading)):(n.y+=gt(.27,.84),n.z+=gt(-.43,.54)),P=!0,f=_,r=gt(.061,.144),c=_+gt(1.22,2.95),h=c+gt(2.8,6.4),p=gt(.31,.94)*-Math.sign(k(s,R).yaw)}const F=_<c,N=_-f,U=c-_,X=L(.65,.98,t.sit)*(1-L(.11,.52,E.pitch));l=be(E.yaw)<(l?1.68+.82*X:1.42+.85*X)||M;const B=l;if(!b||!B||F||M)u=-1,x=we(x,_+.59);else if(_>x&&t.blink<.49){const H=be(E.yaw)>.58?-Math.sign(E.yaw):Math.random()<.5?-1:1;g=H*gt(.046,.174),m=gt(-.029,.214),y=H*gt(.17,.54),w=_,u=_+gt(.51,1.39),x=u+gt(1.37,3.04)}const D=_<u;if(D){const H=L(.253,.331,_-w)*L(.05,.294,u-_),te=L(4.4,1.1,E.range);E.yaw+=g*(.76+.42*te-.36*H),E.pitch+=m*(.77+.43*te-.24*H)}return F&&a.lerpVectors(s,n,L(.61,d?1.39:.77,N)),{aim:F?k(a,R):B?E:{yaw:0,pitch:.13},cue:P,active:F,person:B,hold:F&&N<r||D&&_-w<.079,interest:F?p*L(.13,.53,N)*L(0,.41,U):_<u?y:0,inspect:F&&d?L(.15,.72,N)*L(0,.46,U):0}}function T(S,R,b,M){const v=t[S]-R,_=(S==="yaw"?6.4:5.5)*(t.toy||t.walk>.05?1:.58+.42*t.alert),E=we(-_*2.18/b,De(_*2.18/b,v)),P=i[S]+b*E,F=Zt(-b*M);i[S]=(i[S]-b*P*M)*F,t[S]+=(E+P*M)*F-E}function A(S,R,b,M,v,_,E){const P=t.motion,F=t.sleep,N=L(.52,1.16,b),U=L(.68,.986,t.sit)*(1-L(.09,.54,b)),X=1.117-.39*N+.971*U,B=_||E||t.walk>.03?0:P.interest*(1-F),D=we(-X,De(X,R*.94-.044*B)),O=E&&_?L(.38,.88,b)*(1-L(.08,.67,t.lie+t.sit)):0;t.track=Un(t.track??0,O,15,S),t.drawBack=Un(t.drawBack??0,O*L(.7,1.27,b),8.6,S);const H=t.track*(.12+.044*(t.hunt?.wind||0)),te=we(-.485,De(E?1.202-.108*t.track:_?.829:.721,b*.94-.039*be(B)-H)),J=t.toy?22:13+6*t.alert-2.3*t.nudge,ie=t.walk*.039*xe(un*t.phase*2-.48);M||(T("yaw",Ae(D,.29*P.settle,F),J,S),T("pitch",Ae(te-.6*ie+.009*t.breath,.042,F),J*.87,S));const ne=U*L(.81,1.91,be(t.yaw))*Math.sign(t.yaw),oe=.155*P.interest-.144*P.settle*F+.054*P.weight+.03*P.listen-.182*ne;T("roll",oe-.035*t.yawRate+.026*t.alert,10.3,S);const ee=(1-F)*(1-L(.75,1,t.blink)),I=(se,C,ae)=>t[se]=Un(t[se],ee*we(-1,De(1,C/ae)),39,S);let j=R-t.yaw,q=b-t.pitch-ie+(P.leadPitch||0);if(!_&&v>0&&!E){const se=v*Ye(b);_={x:se*xe(R),y:Ms-v*xe(b),z:se*Ye(R)}}let W=0;if(_){const{x:se,y:C,z:ae}=_,$=t.pitch+ie-(P.leadPitch||0)-t.chin*.19+.24*t.sleep+.027*t.stretch,Z=t.roll-.24*t.lean-.136*P.tilt,Q=se*Ye(t.yaw)-ae*xe(t.yaw),me=se*xe(t.yaw)+ae*Ye(t.yaw),ge=C*Ye($)+me*xe($),re=Q*Ye(Z)+ge*xe(Z),le=ge*Ye(Z)-Q*xe(Z)-Ms,ve=me*Ye($)-C*xe($)-Gl,ke=L(.018,.127,ve);W=ke,j=Ae(j,Math.atan2(re,we(.096,ve)),ke),q=Ae(q,Math.atan2(-le,we(.096,io(re,ve))),ke),v=io(re,le,ve)}I("gazeX",j,Pi);const he=we(t.track,W);I("gazeY",q+Ci*he,Di(t.track));const de=Math.atan2($l,we(.05,v)),ue=ji*he,fe=v>0?De(.093+.03*t.track,de):0,pe=ue+fe*(1-.65*L(.47,.985,be(t.gazeX)));t.vergence=Un(t.vergence,pe*(1-F),18,S)}return{notice:z,locate:k,turn:A}}function Wl(t){const o=[-1,1].map(i=>({side:i,pose:{swivel:0,fold:.06,bend:0},speed:{swivel:0,fold:0,bend:0},at:-1,duration:1,power:0}));t.ears=o.map(i=>i.pose);function s(i,l,h,f,c){const r=i.pose[l]-h,d=i.speed[l],p=d+f*r,x=Zt(-f*c);i.speed[l]=(d-f*p*c)*x,i.pose[l]=h+(r+p*c)*x}let n=-10,a=0;function e(i){if(!i)return a=0,0;const l=i.x-t.pos.x,h=i.z-t.pos.z,f=-(l*i.vx+h*i.vz)/we(.1,io(l,h));if(t.time-n>5&&f>1){const r=L(1,5,f),d=t.bond*.01,{curiosity:p,sensitivity:x}=t.traits,u=on(Math.atan2(l,h)-t.heading-t.yaw),g=be(u)>.025?Math.sign(u):t.motion.restSide;n=t.time+.143-.061*r-.056*x+.064*d,a=g*(.19+.143*r+.117*x+.07*p-.092*d)}const c=t.time-n;return(f<-.22||c<0&&f<.45)&&(a=0),a*L(0,.095,c)*L(.63,.23,c)}return(i,l,h,f,c,r,d,p)=>{const x=t.time,u=t.contact?.rest,g=e(p);if(l){const m=o[(be(h)>.15?h:t.motion.restSide)>0?1:0],y=Tt(be(h));m.at=x,m.power=.075+.464*y,m.duration=.32+.34*y}for(const m of o){const y=(x-m.at)/m.duration,w=m.power*L(0,.17,y)*L(1,.38,y),k=f&&c===m.side,z=k&&u&&t.zone==="ears"?L(.532,.665,u.y)*L(.065,.138,u.x*m.side)*L(.857,.784,u.z):0,T=z*.59+(k&&t.zone==="cheek"?.087:0),A=t.sleep*(1-.28*m.side*t.motion.restSide),S=we(d*.55,t.annoy*.76)*(k?1:.94),R=De(.81,.067*(1-r)+.145*A+we(S,T)),b=we(-.5,De(1,h*m.side)),M=f?0:.54*b*(1-t.sleep),v=k&&t.zone==="back"?.31:0,_=-.055-.065*r+.07*m.side*t.motion.listen+.26*A,E=we(M,w,v,z*.29,S*.66,g*m.side),P=we(-.17,De(.54,_+E+.36*De(0,M)));s(m,"swivel",P,P>m.pose.swivel?32:15,i),s(m,"fold",R,R>m.pose.fold?25:13,i);const F=.033*R+.121*z-.012*m.speed.fold-.009*m.speed.swivel;s(m,"bend",F,30,i)}return g?be(g)*t.traits.curiosity*L(.07,.22,x-n):0}}function y1(t,o=Hl,s=3.46){let n=0;try{n=Tt((+localStorage.getItem(o)||0)/100)*100}catch{}const a={curiosity:.84,confidence:.71,sociability:.82,sensitivity:.57,preferences:{tail:-.88,paws:-.22,belly:-.53,chest:.66,chin:1,ears:.85,cheek:1,rump:.7,back:.58}},e={time:0,mode:"stand",heading:0,pos:Te(),targetStep:0,step:0,pace:1.17,phase:0,sit:0,lie:0,sleep:0,stretch:0,walk:0,chin:0,jaw:0,lick:0,lickSide:1,lean:0,nudge:0,lift:0,alert:0,attention:0,soften:0,pleasure:0,annoy:0,roll:0,yaw:0,pitch:0,blink:0,ears:[],gazeX:0,gazeY:0,track:0,drawBack:0,vergence:0,yawRate:0,tailFlick:0,knead:0,breath:0,bond:n,traits:a,zone:"",swat:0,wiggle:0,crouch:0,pawLift:0,hunt:null,toy:null,look:null,label:"Taking it all in",purr:0,contact:null,strikeSide:void 0,reachX:void 0,reachZ:void 0};let i=gt(10,15),l=gt(1.4,2.6),h=.431,f=-10,c=!1,r=-20,d=-20,p=-20,x=0,u=0,g=null,m=0,y=1/0,w=-20,k=-20,z=!1,T=1,A=!1,S=.965,R=2.93,b=-10,M=0,v=0,_=0,E=null,P=null,F,N="stand",U=0,X="stand",B=0,D=1,O=-10,H=0,te=-10,J=Math.floor(n),ie=0,ne=0;const oe=Te(),ee=_c(e);s>3.46&&(e.padLimit=s+.548);const I=Vl(e),j=Xl(e),q=Wl(e);for(const se of[e,e.motion,e.face,...e.motion.paws])for(const[C,ae]of Object.entries(se))Number.isInteger(ae)&&(se[C]=.5,se[C]=ae);function G(se,C,ae="stand"){if(se==="stretch"&&e.mode===se)return;const $=e.time;if(y=1/0,F=null,U=$,b=-10,_=0,E=se==="sit"&&e.hunt?.watch?{ball:e.toy,until:$+.51+.21*e.hunt.rest}:null,se==="play"?(c=!1,e.purr=0):(e.toy=e.hunt=null,e.swat=e.wiggle=e.crouch=e.pawLift=0),se==="walk"){T=gt(.79,1.11),F=C||Te(gt(-2.82,2.82),0,gt(-2.7,2.7)),!C&&F.distanceTo(e.pos)<1.72&&(F=e.pos.clone().negate().add(Te(.95,0,.5))),F.x=we(-s,De(s,F.x)),F.z=we(-s,De(s,F.z));const Z=F.x-e.pos.x,Q=F.z-e.pos.z;M=on(Math.atan2(Z,Q)-e.heading),v=.51*L(.15,.92,e.walk)*L(1.96,.57,be(M)),N=ae,B=1}se==="stretch"?(X=ae,i=I.begin(ae==="stand"?P:null)):i=$+(se==="nap"?gt(38,64):se==="lie"?gt(20,32):gt(11,23)),e.mode=se}function W(se){const C=Te(se.x,0,se.z).sub(e.pos),ae=C.length();ae>2.5?G("walk",e.pos.clone().addScaledVector(C,1-1.68/ae),"sit"):ae>1.28?G("walk",e.pos.clone().addScaledVector(C,.56/ae),"sit"):G("sit"),E=null,te=e.time,B=1,A=!0,e.annoy*=.55}function he(se,C){if(e.contact=se,!se){g&&u>.64&&e.pleasure>.41&&e.annoy<.17&&e.zone==="cheek"&&(l=e.time+gt(.52,.83),h=gt(1.1,1.57),z=!0),g&&m>1.27&&e.pleasure>.57&&e.annoy<.1&&e.time-w>12&&(e.zone==="cheek"||e.zone==="chin")&&e.time-d<.37&&(y=e.time+.232,e.lickSide=D),g=null,e.time-r>.6&&(u=0,H=0);return}y=1/0;const ae=se.rest,$=Yl(se),Z=g?De(.24,g.distanceTo(ae)):0,Q=Z/we(C,.01),me=g&&$==="back"&&ae.z>g.z+.009&&ae.z-g.z>Z*.6,ge=a.preferences[$];if(e.time-r>.22&&(p=e.time,x=0,m=0),x||(ie=e.yaw,ne=e.pitch,D=be(ae.x)>.028?Math.sign(ae.x):Math.sign(e.yaw)||1),(!g||oe.distanceToSquared(ae)>.005**2)&&(oe.copy(ae),d=e.time,p=e.time),x+=C,x>=.2-1e-6&&(k=e.time),(e.mode==="walk"||e.mode==="play")&&x>.18&&e.annoy<.48&&e.time-O>1&&G("stand"),ge>0&&Q<5&&e.time-d<.33&&(c=!0,u+=C,$==="chin"||$==="cheek"?m+=C:m=0,e.bond=De(100,e.bond+C*(.5+Z*15)*ge),Math.floor(e.bond)>J)){J=Math.floor(e.bond);try{localStorage.setItem(o,J.toFixed(0))}catch{}}e.zone=$;const re=we(0,ge),le=C*(e.time-d<.26?1:.12);e.pleasure=Tt(e.pleasure+re*le*.85),H=we(0,H+(me?Z*1.8:-C*.38)),H>.33&&e.time-O>1.2&&(O=e.time,H=0,e.annoy=Tt(e.annoy+.21)),e.annoy=Tt(e.annoy+le*(-De(0,ge)*.81+(Q>6?.12:0))-.16*re*C),e.annoy>.78&&e.mode!=="walk"&&(G("walk",e.pos.clone().multiplyScalar(-.6).add(Te(-Math.sign(ae.x||1)*1.63,0,.45)),"sit"),O=e.time),be(ae.x)>.078&&(D=Math.sign(ae.x)),g=ae.clone()}function de(se,C=0){const ae=be(e.yawRate),$=we(0,be(se)-C*ae);return L(1.65,.16,$)*(1-.7*L(.46,1.74,ae-C*3))}function ue(se,C,ae,$){return De(C+ae*L(.54,2.47,be(se)),be(se)*$)}function fe(se,C){return L(3.38,2.76,we(be(e.pos.x),be(e.pos.z)))*L(.45,1.39,be(C))*be(se)*.12}function pe(se,C,ae,$=0,Z=null){const Q=e.time+=se;P=C,e.contact&&(r=Q);const me=Q-r,ge=me<.1,re=e.zone==="cheek"||e.zone==="ears"||e.zone==="chin",le=me<.24&&a.preferences[e.zone]>0,ve=L(.33,.06,Q-d),ke=u>.48&&le,Fe=($e,Ze,je)=>e[$e]=Un(e[$e],Ze,je,se);e.contact&&e.mode==="nap"&&d>U&&ve>0&&x>.84&&G("lie"),me<.48&&e.mode!=="walk"&&e.mode!=="stretch"&&(i=we(i,Q+6)),Q>=i&&e.mode!=="walk"&&(!e.resident||e.mode==="stretch")&&(e.mode==="stretch"?G(X):e.mode==="lie"?G(Math.random()>.55?"nap":"stretch",null,"walk"):e.mode==="nap"?G("stretch",null,"walk"):e.mode==="sit"?G(Math.random()<.6?"lie":"walk",null,"lie"):e.mode==="stand"&&G(Math.random()<.54?"sit":"walk",null,"sit"));const Ie=Q-U;I.bow(se);const Me=e.motion,Ge=!e.toy&&!F&&e.mode!=="stretch"&&e.mode!=="nap"&&e.sleep<.2;(!Ge||$>.03||e.walk>.12)&&(y=1/0),Q>=y&&(w=y,y=1/0);const Le=(Q-w)/.531;e.lick=Le>0&&Le<1?Le:0,e.jaw=we($,.49*L(0,.237,Le)*L(1,.754,Le));const ye=Q-(e.look?.time??-10),ce=Ge&&ye<1.14&&me>.32?j.locate(e.look.p,ae):null,ze=ce&&be(ce.yaw)<1.47&&e.look.time>r+.16;E&&(ge||ze||Q>=E.until)&&(E=null);const Ee=Ge&&!E&&Ie>.8&&Q>b&&me>.65&&!ze,Ne=j.notice(C,ae,Ee,Q-te<2.47,se),Oe=Q<b&&!ze&&me>.63,ct=Oe?L(0,.62,b-Q):_,Xe=ze?L(.83,.37,ce.range)*L(.08,.49,ye)*L(1.12,.68,ye):0;I.body(se,Ne.interest-(ze?.57*ce.yaw*Xe:0),Ne.inspect+(ze?.52*L(-.14,.47,ce.pitch)*Xe:0),ct),Fe("sleep",e.mode==="nap"?L(.95,2.8,Ie):0,e.mode==="nap"?2.6:5);let{yaw:Pe,pitch:Be}=Ne.aim,dt=(Ge||Q-te<2.47)&&!Oe&&!E?Ne.aim.range:0,ut=null;Oe&&(Pe=Ae(Pe,M*.09,ct),Be=Ae(Be,.49,ct));let He=0,qe=0,Lt=0;const vt=I.folded();if(Me.bearing=Me.turnOut=0,F){let $e=F.clone().sub(e.pos),Ze=$e.length();const je=on(Math.atan2($e.x,$e.z)-e.heading);if(Ze<.09)G(N),Q-te>3&&e.mode!=="sit"&&e.annoy<.32&&(b=Q+gt(.83,1.36));else{Me.bearing=je,Me.turnOut=L(.07,.377,be(je))*L(1.93,1.41,be(M))*(1-v/.51);const it=L(Ae(.38,.175,Me.turnOut),.04,vt)*L(.18,.52,Ie+v);qe=Math.sign(je)*ue(je,1.59,.63,3.59)*it;const Ft=De(1.61*T*(e.stride??1),Ze*3.75),xt=L(.2,.89,Ze)*fe(qe,je);if(He=Ft*de(je)*it+xt,Lt=Ft*de(je,.244)*L(.057,.403,Ie+v)*L(.48,.07,vt)+xt,Q-te>2.47)_=L(1.8,.33,Ze)*L(.85,.26,be(je)),Pe=je*.87+.09*M*_,Be=.223+.26*_+.073*L(.81,.12,Ie);else{const ft=Q-te,St=L(.76,1.09,ft)*L(1.87,1.33,ft)*it*L(.075,.325,Ze)*L(1.65,.31,be(je));Be=Ae(Be,.34+.1*L(1.63,.41,Ze),St*.77),Pe=Ae(Pe,je*.84-.109*Me.restSide,St*.75)}}}const Nt=e.toy||E?.ball;if(Nt){const $e=Nt.clone().sub(e.pos),Ze=io($e.x,$e.z),je=on(Math.atan2($e.x,$e.z)-e.heading);if(e.toy){const ft=e.hunt,Bt=ft.drive*L(.48,.06,vt)*(1-L(.05,.42,e.swat)),St=je-ft.line*L(2.02,1.09,Ze);if(qe=Math.sign(St)*ue(St,1.65,.71,3.81)*Bt*L(.044,.29,be(St)),Ze<ft.reach-.05||Ze>ft.reach+.024){const bo=De(ft.speed,we(-.57,(Ze-ft.reach)*(4.1+2.61*ft.chase)))*Bt,ko=L(ft.reach+.081,ft.reach+.71,Ze)*fe(qe,St);He=bo*de(St)+ko,Lt=bo*de(St,.244)+ko}if(ft.invited&&!ft.kind&&!ft.watch&&Q<ft.go+.22){const bo=L(.035,.16,Ie)*L(.62,.94,e.yaw*Math.sign(je)),ko=L(.77,1.13,be(je))*L(1.94,1.49,be(je)),mo=1.55*bo*ko*L(.81,1.08,Ze)*L(.23,.04,vt);mo>be(qe)&&(qe=Math.sign(St)*mo)}(!ft.watch||e.swat>.07)&&(B=1)}const it=j.locate(Nt,ae),Ft=L(1.44,.8,be(on(it.yaw-e.yaw))),xt=we(L(1.72,.74,be(je)),Ft*L(1.89,1.52,be(je)));Pe=Ae(je*.65,it.yaw,xt),Be=Ae(.39,ys(it),xt),xt>.65&&(ut=it)}if((E||e.mode==="nap")&&Me.frontPads){const $e=E?e.strikeSide:-Me.restSide,Ze=E?.55:.71,je=Me.frontPads[$e>0?1:0],it=Te(je.x+Ze*xe(e.heading),.05,je.z+Ze*Ye(e.heading));if(E){const Ft=L(.088,.429,Ie);it.lerp(E.ball,1-Ft*.53),Ne.person&&it.lerp(C,L(.229,0,E.until-Q)),ut=j.locate(it,ae),Pe=ut.yaw,Be=ys(ut)}else{const Ft=L(.36,1.41,Ie),xt=j.locate(it,ae);Pe=Ae(Pe,xt.yaw,Ft*.73),Be=Ae(Be,ys(xt),Ft*.8),dt=Ae(Ne.aim.range||0,xt.range,Ft)}}if(Me.bowTurn&&(qe=Me.bowTurn,He=.162*be(qe)),Me.lineUp&&(Pe=Ae(Pe,Me.leadYaw,Me.lineUp),Be=Ae(Be,.46,Me.lineUp)),Me.backStep&&(He=Me.backStep,Pe=0,Be=.38),e.meet){const $e=on(e.meet.heading-e.heading),Ze=L(.46,.05,vt);Me.bearing=$e,Me.turnOut=L(.12,.68,be($e)),qe=we(-3.3,De(3.3,$e*4.8))*Ze,He=e.meet.speed*Ze*L(1.16,.22,be($e)),Lt=0}if(e.targetStep=Lt||He,!e.toy&&Me.runOut&&(qe*=L(.52,.025,Me.runOut)),e.perchTurn!=null?(e.yawRate=e.perchTurn,e.perchTurn=null):Fe("yawRate",qe,12),e.heading=on(e.heading+e.yawRate*se),Me.backStep)e.step=Me.backStep;else{const $e=e.hunt?.chase||0;Fe("step",He,He<e.step?14+3*$e:6.4+6*$e)}e.pos.x+=xe(e.heading)*e.step*se,e.pos.z+=Ye(e.heading)*e.step*se,Me.backStep&&(e.pos.x=we(-s,De(s,e.pos.x)),e.pos.z=we(-s,De(s,e.pos.z))),e.pace=.938+.587*Tt(be(e.step)/1.7)+.122*Tt(be(e.yawRate))+.027*xe(Q*2.9),Fe("walk",Tt(be(e.step)*2+be(e.yawRate)*.63),9),I.stepCycle(se),e.phase=Me.cycle,t.rotation.y=e.heading,t.position.x=e.pos.x,t.position.z=e.pos.z,e.pleasure=we(0,e.pleasure-se*(ge?.04:.119)),e.annoy=we(0,e.annoy-se*(ge?.02:.136)),B=we(0,B-se*.67);const tt=L(1.12,.41,Q-O);Fe("alert",we(B,tt,e.annoy),9),ze&&(Pe=ce.yaw,Be=Ae(ce.pitch,ys(ce),L(.185,.29,ce.range)),ut=ce);const bt=Ne.cue||A||(e.toy||F)&&Ie<=se+1e-5,Je=Z&&Ge&&!ge&&Q-k>3.3&&!ze&&!e.meet&&!e.defense&&!e.stationLook&&!e.hunt&&Q-te>2.47&&B<.13&&tt<.1&&e.annoy<.15&&e.walk<.12,lt=q(se,bt,on(Pe-e.yaw),ge,D,B,tt,Je?Z:null);A=!1,bt&&(f=Q);const wt=L(1.32,.197,Q-f),_e=e.hunt?e.hunt.watch?.58:.8+.2*e.hunt.wind:0,ot=ze?.44+.41*Xe:Ne.active?.24:0,Yt=we(wt,ot,lt,_e,be(Me.interest)*.69,e.alert);Fe("attention",Yt*(1-e.sleep),Yt>e.attention?18:3.4),Q>l+h&&(l=Q+gt(2.1,5.8),z=Ee&&Ne.person&&(e.lie>.7||e.pleasure>.44)&&Math.random()<.47,h=z?gt(.98,1.52):gt(.369,.462));const mt=_e||e.walk>.41||e.alert>.48||e.sleep>.47||wt>.53;mt&&z&&Q>=l&&(e.soften=e.blink,z=!1,h=.398,l=Q+1.62),mt&&Q-l<se&&(l=we(l,Q+.72));const Ke=(Q-l)/h,Ot=z?.4*L(0,.18,Ke)*L(.49,.238,Ke)+L(.27,.49,Ke)*L(1,.643,Ke):L(0,.234,Ke)*L(1,.552,Ke),_t=Q-p,pt=re&&u>.36&&e.annoy<.22?L(.26,.82,_t)*L(1.62,.95,_t)*L(.72,.19,me):0,At=re&&le?L(.08,.62,x)*L(1.22,.66,x):0,Et=re?Tt((le?.19+ve*.41:0)+pt*.77+At*.43):0;Fe("nudge",Et,6),Fe("lean",Et*D*(e.zone==="chin"?.22:1),8),Fe("chin",e.zone==="chin"?L(.84,.34,me):.18*Et+.54*At+.37*pt,7),Fe("lift",le&&e.zone==="rump"?(.55+.45*ve)*(1-e.lie-e.sit):0,5.6),I.knead(se,le&&ve>.14,ke&&tt<.1),Fe("purr",c?(.85+.15*e.bond/100)*e.pleasure*(1-e.annoy)*(1-tt):0,2.4);const ht=(1-e.sleep)*(.039*e.sit+e.lie*(.096+.027*xe(.94*Q)-.016*e.breath))*(1-.88*e.attention),so=L(.5,.087,e.attention)*L(.23,.91,Ie)*(.062*e.sit+.087*e.lie)*L(1.27,3.6,Q-f),Ce=L(.83,.18,me),nt=.29*L(.09,.43,Le)*L(.91,.5,Le)+.157*e.pleasure+Et*.87+(ke?.18:0)+ht+.22*e.pleasure*Ce+so,Io=e.mode==="nap"?we(e.sleep,L(.89,2.42,Ie)):e.sleep,xo=we(Io,Tt(we(nt,Me.squint*1.03))*(1-e.alert)*(1-.75*e.walk));Fe("soften",xo,xo>e.soften?14:mt?16:8.4),e.blink=e.soften+(1-e.soften)*Ot,S+=se*(1+.41*e.walk+.22*e.alert)/R,S>=1&&(S-=1,R=gt(2.59,3.22)),e.breath=2*L(0,.39,S)*L(.954,.39,S)-1+e.purr*.06*xe(Q*42);const jo=e.hunt?(e.strikeSide||0)*(.65*e.hunt.wind-.47*e.hunt.stroke):0;e.tailFlick=.53*tt*xe(Q*13)+.68*e.annoy*xe(Q*8)+jo+Me.tip*(1-.87*e.sleep);const co=L(.62,.11,me);if(co>0){let $e=ie,Ze=ne;if(re){const je=e.zone==="ears",it=e.zone==="chin";$e-=D*(it?.051:je?.18:.19+.24*At+.13*pt),Ze+=je?.157:it?-.125:-.097*Et}else if(e.zone==="chest"){const je=L(.092,.67,x);Ze-=je*(.089+.048*ve),$e*=1-.31*je}else e.zone==="paws"?($e=D*.36,Ze=.68):($e=Ae(ie,D*1.19,e.zone==="back"?.36:.78),Ze=Ae(ne,.22,.51));Pe=Ae(Pe,$e,co),Be=Ae(Be,Ze,co)}if(tt>.2&&(Pe=D*.96,Be=.1),Pe=Ae(Pe,.11*Me.tilt,Me.reach),Be=Ae(Be,.28-.146*Me.forward-.072*Me.brace,Me.bow),(co>.12||tt>.2||Me.bow>.1||Me.lineUp>.1)&&(ut=null,dt=0),e.meet){const $e=e.meet;if(Pe=$e.yaw,Be=$e.pitch,ut=null,dt=0,e.blink=we(e.blink,$e.blink||0),e.lick=$e.lick||0,$e.lick&&(e.jaw=we(e.jaw,.48*L(.03,.28,$e.lick)*L(.95,.61,$e.lick))),e.tailFlick+=$e.flick||0,$e.fold)for(const Ze of e.ears)Ze.fold=we(Ze.fold,$e.fold)}if(e.stationLook){const{side:$e,weight:Ze,yaw:je}=e.stationLook;Pe=Ae(Pe,je,Ze),Be=Ae(Be,-.08,Ze);const it=e.ears[$e>0?1:0];it.swivel=we(it.swivel,.55*Ze),ut=null,dt=0}j.turn(se,Pe,Be,!e.defense&&!e.stationLook&&Ne.hold,dt,ut,Nt),ee(se,Xe);const vo=e.contact&&e.zone==="chest"&&le&&x>.33&&ve>0&&e.annoy<.22;e.label=e.annoy>.55?"Needs a little space":tt>.25?"On alert":e.toy?e.hunt.watch?"Watching the yarn":e.hunt.stroke>.91?"Got it!":e.walk>.5?"Chasing the yarn":"Ready to pounce":e.mode==="walk"?"Exploring":e.sleep>.71?"Fast asleep":e.mode==="stretch"?"Big stretch":pt>.23?"Asking for more":e.lift>.29?"Arching her back":e.chin>.54?"Chin scratches":e.knead>.45?"Making biscuits":e.purr>.25?"Purring":vo?"Chest rubs":e.mode==="nap"?"Drifting off":e.mode==="lie"?"Lounging":e.mode==="sit"?"Sitting pretty":Ne.active?"Listening":"Taking it all in"}return Object.assign(e,{mode:"lie",lie:1,yaw:.93,pitch:-.269,roll:.045}),e.motion.listen=e.yaw,{s:e,tick:pe,act:G,call:W,touch:he}}async function Kl(t,o,s=new DecompressionStream("deflate")){const n=await(typeof t=="string"?fetch(t):t);if(!n?.ok||!n.body)throw Error("Missing packed asset");const a=n.body.pipeThrough(s).getReader(),e=new Uint8Array(o);let i=0;for(;;){const{value:l,done:h}=await a.read();if(h)break;if(i+l.length>e.length)throw await a.cancel(),Error("Oversized packed asset");e.set(l,i),i+=l.length}if(i!==e.length)throw Error("Incomplete packed asset");return e}async function w1(t,o){const s=document.getElementById("mesh-start"),n=s?.mesh;if(!n)return t.loadAsync(o);delete s.mesh;const a=t.manager;a.itemStart(o);try{const e=await n;if(!e)throw Error("Invalid packed mesh");const i=new Uint8Array(e.length);let l=0;for(let h=0;h<4;h++)for(let f=h;f<i.length;f+=4)i[f]=e[l++]+(f<12?0:i[f-12]);return await t.parseAsync(i.buffer,o.slice(0,o.lastIndexOf("/")+1))}catch{return await t.loadAsync(o)}finally{a.itemEnd(o)}}async function Zl(){const t=await Kl("/cat-home-simulator/assets/sound/purr.bin",1109804),o=t.length/2,s=new Uint8Array(t.length);let n=0,a=0,e=0,i=0,l=0;for(let h=0;h<o;h++){const f=t[h]|t[h+o]<<8;n=n+(f>>>1^-(f&1))&65535,a=a+n&65535,e=e+a&65535,i=i+e&65535,l=l+i&65535,s[2*h]=l,s[2*h+1]=l>>>8}if(s[0]!==82||s[1]!==73||s[2]!==70||s[3]!==70)throw Error("Invalid recording");return s.buffer}const di=10**(-31.6/20);function Ql(t,o){let s,n;return(a,e=!1)=>{if(!a){s&&!s.paused&&s.pause(),n&&(n.gain.cancelScheduledValues(t.currentTime),n.gain.setValueAtTime(0,t.currentTime));return}if(!s){if(!e)return;const i=document.getElementById("loading");if(i&&(!i.classList.contains("ready")||getComputedStyle(i).visibility!=="hidden"))return;s=new Audio,s.preload="none",s.loop=!0,n=t.createGain(),n.gain.value=0;const l=t.createDynamicsCompressor();l.threshold.value=-21,l.knee.value=5,l.ratio.value=2.5,l.attack.value=.002,l.release.value=.125,t.createMediaElementSource(s).connect(l).connect(n).connect(o),s.addEventListener("seeked",()=>{s.currentTime<.3&&!s.paused&&(n.gain.setValueAtTime(0,t.currentTime),n.gain.setTargetAtTime(di,t.currentTime,.52))}),s.addEventListener("playing",()=>{s.paused||n.gain.setTargetAtTime(di,t.currentTime,.52)}),s.src="/cat-home-simulator/assets/quiet-room.mp3"}s.paused&&s.play().catch(()=>{})}}const Jl='<a href="./credits/">Credits</a>',e1={play:"M19 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM4 6q7 3 8 12M6 4q7 3 9 12M5 14l4-4M12 8l4-4m-2 7 4-4M10 18q3 4 7 2t5 0",call:"M4 11c1-4 3-5 6-5l3-3 1 4q3 1 3 4l3 1-2 3h-4l-3 6H5V11zm14-5 2-2m0 5 2-1",walk:"M7 9c-3 0-4-7-1-7s4 7 1 7zm10 5c3 0 4-7 1-7s-4 7-1 7zM6 12h3v3H6zm9 5h3v3h-3z",sit:"M8 19h9v-8l-4-3-1-5-3 3-5-1 1 6c3 1 3 4 3 8Zm4 0v-5m5 5c6 2 5-5 3-6",lie:"M3 18h17c3-6-2-9-8-7L9 8 5 9 2 7l1 8 5 1 2-2m0 4h8",stretch:"m2 18 6-1 5-10c2-3 5-1 6 2l1 9h-4l-2-5-5 5H2Zm17-9q4-2 2-5M5 14l-2-3 5 1",nap:"M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12ZM14 5h6l-6 6h6",focus:"M2 8V3h6m8 0h6v5m0 8v5h-6m-8 0H2v-5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0",mute:"M4 9h4l5-4v14l-5-4H4zm13 1 5 5m0-5-5 5",audio:"M3 9h4l5-4v14l-5-4H3zm13 0q3 3 0 6m3-9q6 6 0 12",help:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 5 2.3Q12 12 12 14m0 3v.2"},ui=t=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+e1[t]+'"/></svg>';function x1(t,o,s,n,a){const e=d=>document.getElementById(d);function i(d,p,x,u){let g=document.createElement("button");return g.innerHTML=ui(p)+(d==="actions"?"<span>"+x+"</span>":""),g.title=x,g.setAttribute("aria-label",x),g.onclick=m=>u(g,m),g.id=p,e(d).append(g),g}let l=e("guide");l.innerHTML="<strong>In the sunroom</strong>"+[["Stroke Maddie","Move over her fur"],["Orbit","Drag the room"],["Zoom","Scroll or pinch"],["Walk around","W A S D"],["Pan","Right-drag"],["Move up or down","E / Q"],["Send her over","Double-tap the rug"],["Find Maddie","Space"]].map(([d,p])=>"<div>"+d+"<kbd>"+p+"</kbd></div>").join("")+'<a href="./">Back to the house</a>'+Jl,t.robot||i("options","focus","Find Maddie",o);const h=i("options","audio","Sound",(d,p)=>{n.toggle(p),c()});let f;function c(){f=n.on,h.innerHTML=ui(f?"audio":"mute"),h.title=f?"Mute sound":"Turn on sound",h.setAttribute("aria-label",h.title)}if(c(),i("options","help","Controls",d=>{l.hidden=!l.hidden,d.setAttribute("aria-pressed",!l.hidden)}),document.addEventListener("pointerdown",d=>{d.target.closest("#guide,#help")||(l.hidden=!0,e("help").setAttribute("aria-pressed",!1))}),!t.robot){i("actions","call","Call",()=>{s(),n.reply(t.s)}),i("actions","play","Play",a);for(let[d,p]of Object.entries({walk:"Walk",sit:"Sit",lie:"Lie down",stretch:"Stretch",nap:"Nap"}))i("actions",d,p,()=>{t.act(t.s.mode===d?"stand":d),o(!1)})}let r="";return()=>{f!==n.on&&c();const d=t.s;if(d.label!==e("state").textContent&&(e("state").textContent=d.label),!t.robot&&d.mode!==r){for(const p of e("actions").children)p.setAttribute("aria-pressed",p.id===d.mode);r=d.mode}}}const or=["purr","greeting","fur1","fur2","fur3","paw1","paw2","paw3","tap","roll"];function t1(t){const o=s=>fetch("/cat-home-simulator/assets/sound/"+s+".wav").then(n=>{if(!n.ok)throw Error("Missing recording "+s);return n.arrayBuffer()});return or.map(s=>(t&&s==="purr"&&typeof DecompressionStream=="function"?Zl().catch(()=>o(s)):o(s)).catch(a=>(console.error(a),null)))}function v1(t,o){let s,n,a=tc(),e,i,l,h,f,c,r,d=-20;const p={};let x,u,g,m=0,y=-1,w=-1,k=-1,z=0,T=!1,A=-1;const S=new Map;let R=1,b=0;const M=new Float32Array(4);function v(O,H){const te=e.currentTime;H.gain.setTargetAtTime(0,te,.009),O.stop(te+.05)}function _(){x&&(v(x.voice,x.amp),x=null)}function E(O,H,te,J,ie,ne){const oe=O.contact?.rest;if(oe&&g?m+=Math.min(.1,oe.distanceTo(g)):m=0,g=oe,m>.032&&O.time-y>.31){const I=Math.min(1,m*4.2);R=(R+1+ +(Math.random()<.5))%3,D("fur"+(R+1),J*(.13+.07*I),0,.88+.3*I),y=O.time,m=0}for(let I=0;I<4;I++){const j=H[I],q=j.foot.pos.y-j.foot.p.y;if(M[I]=Math.max(M[I],q),M[I]>.044&&q<.012){const G=Math.min(1,M[I]/.146)*(j.fore?1:.64);if(M[I]=0,O.time-w<.08)continue;b=(b+1+ +(Math.random()<.5))%3,D("paw"+(b+1),J*(.008+G*(.014+.029*Math.min(1,Math.abs(O.step)))),0,.9+Math.random()*.21),w=O.time}}if(T&&O.mode!=="play")for(const[I,{name:j,amp:q}]of S)j==="tap"&&v(I,q);T=O.mode==="play",k!==te.tap&&(k=te.tap,_(),T&&k>=ne&&D("tap",ie*(.038+.094*te.force),0,.81+te.force*.14+.17*Math.random()));const ee=T?te.rolling:0;if(ee<.035){_();return}if(ee>.04&&!x&&u){const I=e.createBufferSource(),j=e.createGain();I.buffer=u,I.connect(j),j.gain.value=0,j.connect(f),I.onended=()=>{I.disconnect(),j.disconnect()},x={voice:I,amp:j,rate:.91+.17*Math.random()},I.start()}if(x){const I=e.currentTime,j=Math.min(1,ee*.62);x.voice.playbackRate.setTargetAtTime(x.rate*(.74+j*.42),I,.06),x.amp.gain.setTargetAtTime(ie*.047*j,I,.034)}}const P=o??t1(t);function F(){e=nc(),i=e.createGain(),i.gain.value=0,i.connect(e.destination),l=e.createStereoPanner(),l.connect(i),f=e.createStereoPanner();const O=e.createBiquadFilter();O.type="lowpass",O.frequency.value=2750,O.Q.value=-3,f.connect(O),O.connect(i),h=e.createBiquadFilter(),h.type="lowpass",h.frequency.value=1640,h.Q.value=-3,h.connect(l),or.forEach((H,te)=>{p[H]=P[te].then(J=>J&&e.decodeAudioData(J))}),t&&(s=t({ctx:e,bus:i,audio:p,note:D,fade:v}),n=Ql(e,i)),p.purr.then(H=>{r=H}).catch(console.error),p.roll.then(H=>{u=H}).catch(console.error),X(),e.addEventListener("statechange",()=>{e.state==="running"&&X()})}function N(){c&&(v(c.voice,c.amp),c=null)}function U(O,H){const te=e.currentTime;if(H<.002){if(!c)return;if(H=0,te-c.last>.86){N();return}}if(!c){if(!r)return;const J=e.createBufferSource(),ie=e.createGain();J.buffer=r,J.loop=!0,ie.gain.value=0,J.connect(ie),ie.connect(l),J.onended=()=>{J.disconnect(),ie.disconnect()},J.start(0,O%r.duration),c={voice:J,amp:ie,last:te,level:0}}H>0&&(c.last=te),Math.abs(H-c.level)>5e-4&&(c.amp.gain.setTargetAtTime(H,te,.12),c.level=H)}function X(){if(!e)return;const O=e.currentTime,H=a&&!document.hidden;if(i.gain.setTargetAtTime(H?1:0,O,.018),n?.(H),!H){z++,A=-1,s?.reset(),N(),_();for(const[te,{amp:J}]of S)v(te,J);S.clear(),g=null,M.fill(0)}}function B(O){!a||document.hidden||(e||F(),e.state!=="running"&&e.resume().catch(console.error),O?.isTrusted&&(O.type!=="pointerdown"||O.pointerType!=="touch")&&n?.(!0,!0))}function D(O,H,te=0,J=1,ie,ne){if(!e||!p[O])return;const oe=e.currentTime+te,ee=z;p[O].then(I=>{if(!I||!a||document.hidden||ee!==z||e.currentTime-oe>.6||!ie&&O==="tap"&&!T)return;if(!ie&&(O==="tap"||O==="greeting")){for(const W of S.values())if(W.name===O)return}const j=e.createBufferSource(),q=e.createGain();j.buffer=I,j.playbackRate.value=J,q.gain.value=H,j.connect(q),q.connect(ie??(O==="tap"?f:O.startsWith("paw")?h:l)),S.set(j,{amp:q,name:O}),j.onended=()=>{S.delete(j),j.disconnect(),q.disconnect()};const G=Math.max(oe,e.currentTime);j.start(G),ne?.(G),!ie&&O==="greeting"&&(A=G)}).catch(console.error)}for(const O of["pointerdown","touchend","keydown","click"])window.addEventListener(O,H=>{H.target.closest?.("#audio")||B(H)},!0);return document.addEventListener("visibilitychange",()=>{!document.hidden&&e&&B(),X()}),a&&F(),{get on(){return a},get audible(){return a&&e?.state==="running"},get jaw(){if(A<0||!a||!e||e.state!=="running")return 0;const O=e.currentTime-A;if(O<-.054||O>.359)return 0;const H=Math.min(1,(O+.054)/.178,(.359-O)/.235);return H*H*(3-2*H)},toggle(O){a=!a;try{localStorage.setItem(oc,a?"on":"off")}catch{}a&&(B(O),t||D("greeting",.54,.045)),X()},reply(O){if(!(!a||document.hidden||O.annoy>.42)){if(s)return s.reply(O);O.time-d<8||(d=O.time,D("greeting",.54,.18))}},updateRoom(){a&&!document.hidden&&e?.state==="running"&&s?.update()},update(O,H,te,J,ie,ne){if(!e||!a||document.hidden)return;const oe=e.currentTime,ee=Math.max(1,-H.z),I=Math.max(1,-ie.z);e.state==="running"&&E(O,te,J,Math.min(1,3.9/ee),Math.min(1,3.9/I),ne),f.pan.setTargetAtTime(Math.max(-.78,Math.min(.78,ie.x*1.55/I)),oe,.045);const j=O.contact&&O.traits.preferences[O.zone]>0?Math.min(.4,.22+O.pleasure*.4):0,q=O.mode==="nap"?.135*O.sleep:0,G=Math.min(.94,.87*O.purr+j+q)*Math.min(1,3.9/ee);O.mode==="play"?N():e.state==="running"&&U(O.time,G);const W=Math.max(-.72,Math.min(.72,H.x/ee*1.4));l.pan.setTargetAtTime(W,oe,.08)}}}export{Jc as A,a1 as B,K0 as C,al as D,j0 as E,Y0 as F,g1 as G,m1 as H,Ta as I,Z0 as J,Q0 as K,Aa as L,H0 as M,Wi as N,Xi as O,Kt as P,w1 as Q,l1 as R,xc as S,A0 as T,t1 as U,Te as V,Jl as W,Tt as a,xe as b,De as c,Ye as d,Zt as e,d1 as f,Gn as g,ts as h,Ma as i,Ae as j,be as k,f1 as l,we as m,h1 as n,s1 as o,i1 as p,y1 as q,p1 as r,L as s,un as t,v1 as u,x1 as v,u1 as w,r1 as x,Kl as y,c1 as z};
