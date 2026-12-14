import{aL as na,aM as Ni,aG as Ns,a3 as mn,V as nt,d as Lt,s as Yt,B as To,c as Rt,D as wo,M as Wt,z as Za,S as sa,aN as Qa,G as ss,o as Fo,p as Oi,F as xs,t as xn,R as aa,aH as dn,aI as Ja,aO as Bi,Q as Vn,E as qi,a4 as ia,m as Ui,q as Vi,ak as ei,v as Ct,aP as Hi,W as to,N as Ht,aj as Yi,ab as Gi,b as vo,aQ as $i,l as sn,C as co,f as ws,L as Zo,H as eo,O as Ho,P as ti,ax as oi,e as ra,aJ as Xi,aK as Wi,aE as vs,aR as gn,aS as Ki,aT as ca,ai as fn,a8 as Zi,Y as Qo,aD as ho,aU as la,aV as Qi,aW as Ji,aX as er,aY as tr,aw as Kn,av as Po,aZ as or,a_ as In,a$ as Io,b0 as nr,b1 as sr,a2 as ar,az as ir,aB as ni,a0 as rr,b2 as cr,b3 as lr,b4 as hr,b5 as fr,b6 as dr,u as Os,b7 as ur,b8 as pr,b9 as mr,ba as _s,bb as gr,a as si,bc as yr,bd as xr,be as Ma,bf as wr,bg as vr,bh as br,h as kr,bi as Mr,bj as zr,bk as Tr,bl as Ar,bm as ai,bn as za,bo as Ta,bp as Aa,bq as Sa,g as Sr,br as Rr,bs as Lr,bt as _r}from"./BufferGeometryUtils-DTkeXRHz.js";const ii=typeof createImageBitmap=="function",Er=ii?new na().setResponseType("blob"):new Ni;async function vl(o,t=new Ns,s){t.flipY=!1,t.colorSpace=mn,t.anisotropy=8;const n=await Er.loadAsync(o,a=>{a.total>0&&s?.(o,.95*Math.min(1,a.loaded/a.total))});return t.image=ii?await createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none"}):n,t.needsUpdate=!0,s?.(o,1),t}const{min:Bs,max:Wo,cos:Fr,sin:Es,PI:Zn,abs:as,sqrt:Pr}=Math,tn=64,ao=64;function so(o,t,s){const n=Bs(1,Wo(0,(s-o)/(t-o)));return n*n*(3-2*n)}function Ir(o){const{position:t,bindPoint:s}=o.geometry.attributes,n=[],a=new nt;for(let l=0;l<s.count;l++)as(s.getX(l))<.067&&s.getY(l)>.311&&s.getY(l)<.444&&s.getZ(l)>.895&&n.push(l);const e=65,i=new Float32Array(e*e);return{trace(l){i.fill(.89);for(const h of n){a.fromBufferAttribute(t,h).applyMatrix4(l);const d=32+a.x*500,r=(a.y-.305)*500;for(let c=Wo(0,Math.floor(r)-2);c<=Bs(e-1,r+2.5);c++){const f=a.z-42e-5*(c-r)**2;for(let m=Wo(0,Math.floor(d)-2);m<=Bs(e-1,d+2.5);m++){const g=c*e+m;i[g]=Wo(i[g],f-42e-5*(m-d)**2)}}}},depth(l,h){const d=32+l*500,r=(h-.305)*500;if(d<0||d>=e-1||r<0||r>=e-1)return .89;const c=Math.floor(d),f=Math.floor(r),m=f*e+c,g=d-c,p=r-f;return((1-g)*i[m]+g*i[m+1])*(1-p)+((1-g)*i[m+e]+g*i[m+e+1])*p}}}function Cr(o,t){const s=ao*(tn+1),n=z=>z<.782?z:.782+.218*Es(.5*Zn*(z-.782)/.218),a=new Yt(new Float32Array(s*3),3),e=new Yt(new Float32Array(s*2),2),i=[];for(let z=0;z<=tn;z++)for(let T=0;T<ao;T++){const A=z*ao+T,L=z*ao+(T+1)%ao;e.setXY(A,T*2*Zn/ao,n(z/tn)),z<tn&&i.push(A,A+ao,L,L,A+ao,L+ao)}const l=new To;l.setIndex(i),l.setAttribute("position",a),l.setAttribute("uv",e),l.computeVertexNormals();const h=new Rt({side:wo,vertexShader:`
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
   }`}),d=new Wt(l,h);d.name="Tongue curl",d.frustumCulled=!1,d.visible=!1,o.add(d);const r=t.reduce((z,T)=>as(z.x)<as(T.x)?z:T),c=o.geometry.attributes.position,f=Ir(o),m=new Lt,g=new nt,p=new nt,v=new Za(Array.from({length:7},()=>new nt)),u=new nt,x=new nt,w=new nt,b=new nt;return(z,T)=>{const A=z.lick??0;if(d.visible=A>0&&A<1,!d.visible)return;m.copy(T.m).invert(),f.trace(m),g.fromBufferAttribute(c,r.base).applyMatrix4(m),p.fromBufferAttribute(c,r.top).applyMatrix4(m);const L=.51*g.y+.49*p.y,S=(z.lickSide??1)*(so(.303,.768,A)*.039-.008),y=.396-.017*so(.55,.846,A),k=v.points;if(k[0].set(0,L,.909),k[1].set(0,L,.938),k[2].set(.13*S,L-8e-4,.947),k[3].set(.36*S,L+.002,.958+.001*so(.525,.78,A)),k[4].set(.57*S,.349,.956+.002*so(.513,.79,A)),k[5].set(.84*S,.363,.965-.006*so(.52,.787,A)),k[6].set(S,y,.969-.014*so(.49,.81,A)),z.meet?.lick){const _=so(.35,.78,A);k[3].set(.002,L-.003,.963),k[4].set(.004,L-.008,.983),k[5].set(.005,L-.018+.012*_,1.009),k[6].set(.006,L-.034+.027*_,1.058-.011*_)}v.updateArcLengths();const R=.12+.88*(so(.041,.476,A)*so(.938,.54,A));for(let _=0;_<=tn;_++){const F=n(_/tn),P=R*F;v.getPointAt(P,u),v.getTangentAt(P,x),b.set(1,0,0).addScaledVector(x,-x.x).normalize(),w.crossVectors(x,b);const H=Wo(0,(F-.782)/.218),Y=Pr(Wo(0,1-H*H)),N=(.012+.0052*so(.3,.84,F))*Y,j=(.00455+.00123*Es(Zn*F))*Y;for(let Z=0;Z<ao;Z++){const ee=Z*2*Zn/ao,q=Es(ee),K=q*N,J=j*Fr(ee)+Y*(.00177*q*q-66e-5*Math.exp(-54*q*q)),oe=u.x+b.x*K,te=u.y+b.y*K,Q=u.z+b.z*K,re=Q+w.z*J,I=f.depth(oe,te),D=Wo(0,I+.0046*Y-Q),C=so(.331,.344,te)*so(.18,.47,P),V=.001+.004*so(.015,.033,as(oe))+.0042*so(.37,.343,te),$=Wo(.91*D,I+V-re);a.setXYZ(_*ao+Z,oe+w.x*J,te+w.y*J,re+C*$)}}a.needsUpdate=!0,l.computeVertexNormals(),d.matrixAutoUpdate=!1,d.matrix.copy(T.m),d.matrixWorldNeedsUpdate=!0}}function jr(o,t){const s=o.getObjectByName("Tongue curl"),n=s.geometry.attributes.position,a=Array.from({length:7},()=>new nt),e=new Lt,i=new nt;return t.lickPath={value:a},t.intoMouth={value:e},t.licking={value:!1},()=>{if(t.licking.value=s.visible,!!s.visible){s.updateWorldMatrix(!0,!1),e.copy(s.matrixWorld).invert();for(let l=0;l<7;l++){const h=Math.round((.28+.11*l)*tn)*ao;a[l].fromBufferAttribute(n,h).lerp(i.fromBufferAttribute(n,h+ao/2),.5)}}}}const ri=`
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
`,{abs:Ut,sin:Ra,min:On,max:Dr,exp:is}=Math;function Xt(o,t,s){const n=Dr(0,On(1,(s-o)/(t-o)));return n*n*(3-2*n)}const ci=.3453,li=.0187,hi=.0098;function zo(o){return ci-li*Xt(-.012,.046,o)+hi*Xt(.033,.077,o)}const Nr=`
 float lipAt(float x){
  return ${ci}-${li}*smoothstep(-.012,.046,x)+${hi}*smoothstep(.033,.077,x);
 }
`;function Or(o){const t=o.attributes.position,s=o.index.array,n=t.count,a=new Float64Array(n),e=[],i=new Map,l=[],h=[];for(let r=0;r<n;r++){const c=Ut(t.getX(r)),f=t.getY(r)-zo(c);a[r]=f,Ut(f)<195e-6&&c<.071&&t.getZ(r)>.843&&(a[r]=f<0?-195e-6:195e-6,t.setY(r,zo(c)+a[r]))}function d(r,c){if(a[r]<0==a[c]<0||t.getZ(r)<.843||t.getZ(c)<.843)return null;r>c&&([r,c]=[c,r]);let f=0,m=1;for(let u=0;u<18;u++){const x=(f+m)*.5;t.getY(r)*(1-x)+t.getY(c)*x-zo(Ut(t.getX(r)*(1-x)+t.getX(c)*x))<0==a[r]<0?f=x:m=x}const g=(f+m)*.5,p=t.getX(r)*(1-g)+t.getX(c)*g;if(Ut(p)>.066)return null;const v=r*n+c;if(!i.has(v)){const u=n+l.length*2,x={i:r,j:c,t:g,x:p,top:u,base:u+1,id:l.length};i.set(v,x),l.push(x)}return i.get(v)}for(let r=0;r<s.length;r+=3){const c=s[r],f=s[r+1],m=s[r+2];let g=d(c,f),p=d(f,m),v=d(m,c);if(!g&&!p&&!v){e.push(c,f,m);continue}let u=c,x=f,w=m;if(!g&&p||p&&v?(u=f,x=m,w=c,g=p,p=v):v&&(u=m,x=c,w=f,p=g,g=v),!p){e.push(u,g.top,w,g.top,x,w);continue}const b=a[u]>=0,z=b?g.top:g.base,T=b?p.top:p.base;e.push(u,z,w,z,T,w,b?g.base:g.top,x,b?p.base:p.top),h.push(g.id,p.id)}if(!h.length)throw Error("Missing lip edge");for(const[r,c]of Object.entries(o.attributes)){const f=c.itemSize,m=new Float32Array((n+2*l.length)*f);m.set(c.array);for(const{i:g,j:p,t:v,x:u,top:x,base:w}of l){for(let b=0;b<f;b++){const z=m[g*f+b]*(1-v)+m[p*f+b]*v;m[x*f+b]=m[w*f+b]=z}if(r==="position"){const b=On(Ut(a[g]),Ut(a[p])),z=On(13e-5,.22*b)*Xt(.061,.035,Ut(u));m[x*3+1]=zo(Ut(u))+z,m[w*3+1]=zo(Ut(u))-z}}o.setAttribute(r,new Yt(m,f))}return o.setIndex(e),o.computeVertexNormals(),{pairs:l,segments:h}}function Br(o,t){const s=new Float32Array(o.count);for(let n=0;n<o.count;n++){const a=o.getZ(n),e=Ut(o.getX(n)),i=o.getY(n);if(a<.72||i<.162||i>=zo(e))continue;const l=zo(e)-i,h=Xt(.054,.01,e-.42*l),d=1-.164*Xt(.026,.066,e);s[n]=Xt(.741,.894,a)*h*d*Xt(.176,.278,i)}for(const{top:n}of t.pairs)s[n]=0;return s}function qr(o,t){const s=new ss;s.name="Teeth",s.matrixAutoUpdate=!1,o.add(s);const n=new Rt({uniforms:{open:{value:0}},vertexShader:`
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
   }`}),a=o.geometry.attributes.bindPoint;for(const e of[-1,1])for(let i=0;i<4;i++){const l=i===3,h=e*(l?.0264+4e-4*e:.00281+i*.00581),d=new sa(1,24,24),r=d.attributes.position;for(let p=0;p<r.count;p++){const v=r.getY(p),u=(1-v)*.5,x=l?1-.48*u-.17*u*u:.782+.056*u,w=l?u*u*(.61-.1*e):.11*u,b=l?u:u+.98*u*u*(1-u);r.setXYZ(p,r.getX(p)*x-e*w,-b,r.getZ(p)*x-(l?.91:.18)*u*u)}d.computeVertexNormals();const c=new Wt(d,n),f=l?.00425:.00321;c.scale.set(f,1,f),s.add(c);const m=t.reduce((p,v)=>Ut(p.x-h)<Ut(v.x-h)?p:v).top,g=c.position.fromBufferAttribute(a,m);g.x=h,g.z-=l?.0093:.0075,g.y+=.0049,c.scale.y=l?.01245+27e-5*e:.00738+156e-6*i}return(e,i)=>{n.uniforms.open.value=e.jaw,s.visible=e.jaw>.045,s.visible&&(s.matrix.copy(i.m),s.matrixWorldNeedsUpdate=!0)}}function Ur(o,t){const s=new sa(1,96,60),n=s.attributes.position;for(let c=0;c<n.count;c++){const f=n.getX(c),m=n.getY(c),g=n.getZ(c),p=Xt(.21,1,g),v=is(-((f/.122)**2)),u=.0021*f*f-.00139*v+.0035*p+93e-5*f;n.setXYZ(c,f*.0299*(1+.11*p),m*.0178+u,.038*g)}s.computeVertexNormals();const a=new Rt({uniforms:{opening:{value:0}},vertexShader:`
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
   }`}),e=new Wt(s,a);e.matrixAutoUpdate=!1,e.name="Tongue",o.add(e);const i=t.reduce((c,f)=>Ut(c.x)<Ut(f.x)?c:f).base,l=new nt,h=new nt,d=new Lt,r=new Qa;return(c,f)=>{const m=c.jaw;if(e.visible=m>.07,!e.visible)return;a.uniforms.opening.value=m,h.fromBufferAttribute(o.geometry.attributes.position,i);const g=Xt(.23,.92,m);l.set(.0013*g,-.0049-.0027*g,-.048+.0068*g),d.makeScale(.91+.09*g,m,.97),e.matrix.multiplyMatrices(f.m,d),e.matrix.setPosition(h.add(l.applyMatrix3(r.setFromMatrix4(f.m)))),e.matrixWorldNeedsUpdate=!0}}function Vr(o,t){const{pairs:s,segments:n}=t,a=Ur(o,s),e=qr(o,s),i=Cr(o,s),l=o.geometry.attributes.position.array,h=new To,d=[],r=72,c=r+1,f=new Yt(new Float32Array(s.length*c*3),3),m=new Yt(new Float32Array(s.length*c*2),2);for(const{x:v,id:u}of s)for(let x=0;x<=r;x++)m.setXY(u*c+x,v,x/r);for(let v=0;v<n.length;v+=2)for(let u=0;u<r;u++){const x=n[v]*c+u,w=n[v+1]*c+u;d.push(x,w,w+1,x,w+1,x+1)}h.setAttribute("position",f),h.setAttribute("uv",m),h.setIndex(d);const g=new Rt({side:wo,uniforms:{open:{value:0}},vertexShader:`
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
   }`}),p=new Wt(h,g);return p.name="Inner lip and tongue",p.frustumCulled=!1,o.add(p),(v,u)=>{const x=u.m.elements;a(v,u),e(v,u),i(v,u),g.uniforms.open.value=v.jaw;for(const{id:w,x:b,top:z,base:T}of s){const A=z*3,L=T*3,S=Xt(.061,.013,Ut(b));for(let y=0;y<c;y++){const k=y/r,M=On(k,1-k),R=Xt(.43,.76,k),_=k+(.975-k)*R*Xt(1,.9,k),F=is(-((b/.023)**2)),P=Xt(.019,.226,M),H=Ra(On(1,M/.085)*Math.PI),Y=S*(.00126*H-(.004+.046*v.jaw)*P),N=is(-(((k-.095)/.05)**2))*Xt(.052,.036,Ut(b)),j=is(-(((Ut(b)-.027)/.0054)**2)),Z=N*(.0016+.0014*j-27e-5*F*Math.cos(b*1025)),ee=.004*Xt(.51,.19,v.jaw)*Xt(.52,.21,k)*P,q=-S*ee-v.jaw*S*(97e-5*Ra(k*Math.PI*2)+.0045*F*R*P+Z);f.setXYZ(w*c+y,l[A]*(1-_)+l[L]*_+x[8]*Y+x[4]*q,l[A+1]*(1-_)+l[L+1]*_+x[9]*Y+x[5]*q,l[A+2]*(1-_)+l[L+2]*_+x[10]*Y+x[6]*q)}}f.needsUpdate=!0}}const fi=(o,t)=>Math.abs(o)-.218-.174*(t-.648);function di(o,t,s,n){const a=(i,l,h)=>Fo.smoothstep(h,i,l),e=Math.abs(o)-.142-.475*(t-.606)+.003*Math.sin(121*t+27*o);return a(-.031,-.007,e)*(1-a(.006,.022,e))*a(.557,.603,t)*(1-a(.664,.704,t))*a(.65,.703,s)*a(.015,.39,n)*(1-a(.751,.783,s))}function ui(o,t,s,n,a){const e=(i,l,h)=>Fo.smoothstep(h,i,l);return e(-.037,-.011,o)*(1-e(.003,.016,o))*e(.536,.58,t)*(1-e(.646,.71,t))*e(.637,.684,s)*e(-.19,.35,n)*(1-e(.2,.64,a))}function Hr(o,t){const{min:s,max:n,abs:a,ceil:e,floor:i,exp:l}=Math,h=(u,x,w)=>Fo.smoothstep(u,x,w),d=new Float32Array(2*t.count),r=384,c=new Float32Array(t.count),f=new Float32Array(t.count),m=t.array,g=new Float32Array(2*r*r).fill(2),p=new Float32Array(2*r*r);for(let u=0;u<t.count;u++)c[u]=(a(t.getX(u))-.23*(t.getZ(u)-.7)-.052)*r/.238,f[u]=(t.getY(u)-.507)*r/.257;const v=o.index.array;for(let u=0;u<v.length;u+=3){const x=v[u],w=v[u+1],b=v[u+2];if(f[x]<-32||m[3*x+2]<.42)continue;const z=m[3*x]<0?r*r:0,T=c[w]-c[x],A=f[w]-f[x],L=c[b]-c[x],S=f[b]-f[x],y=T*S-A*L;if(a(y)<1e-8)continue;const k=n(0,e(s(c[x],c[w],c[b]))),M=s(r-1,i(n(c[x],c[w],c[b]))),R=s(r-1,i(n(f[x],f[w],f[b])));for(let _=n(0,e(s(f[x],f[w],f[b])));_<=R;_++)for(let F=k;F<=M;F++){const P=((F-c[x])*S-(_-f[x])*L)/y,H=(T*(_-f[x])-A*(F-c[x]))/y;if(P<0||H<0||P+H>1)continue;const Y=m[3*x+2]*(1-P-H)+m[3*w+2]*P+m[3*b+2]*H,N=z+_*r+F;g[N]=s(g[N],Y),p[N]=n(p[N],Y)}}for(let u=0;u<t.count;u++){if(c[u]<4||c[u]>r-5||f[u]<4||f[u]>r-5||t.getZ(u)<.55)continue;const x=(m[3*u]<0?r*r:0)+Math.round(f[u])*r+Math.round(c[u]);let w=0,b=0,z=0;for(let L=-4;L<=4;L+=2)for(let S=-4;S<=4;S+=2){const y=x+L*r+S,k=p[y]-g[y];if(k<.001)continue;const M=1/(1+.21*(L*L+S*S));b+=M*h((t.getZ(u)-g[y])/k,.21,.89),w+=M*k,z+=M}if(!z)continue;const T=w/z,A=h(t.getY(u),.531,.582)*h(a(t.getX(u)),.087,.145);d[2*u]=A*b/z*(1-h(T,.057,.105)),d[2*u+1]=A*l(-T*34)}return o.setAttribute("auricle",new Yt(d,2)),d}function Yr(o){const{position:t}=o.attributes,s=o.index.array,{abs:n,round:a}=Math,e=new Map,i=new Int32Array(t.count).fill(-1),l=(c,f,m)=>Fo.smoothstep(m,c,f);for(let c=0;c<t.count;c++){const f=t.getX(c),m=n(f),g=t.getY(c),p=t.getZ(c);if(m<.065||g<.39||g>.785||p<.45||p>.92)continue;const v=a(f*1e5)+","+a(g*1e5)+","+a(p*1e5),u=e.get(v);if(u){u.clones.push(c),i[c]=u.id;continue}const x=g+.27*(m-.19)-.12*(p-.689),w=l(.462,.527,g)*(1-l(.556,.603,x)),b=l(.125,.177,m)*l(.583,.645,p)*(1-l(.702,.782,p)),z=l(.626,.69,g)*l(.099,.155,m);e.set(v,{id:c,clones:[c],weight:w*b+.37*z,edges:new Set}),i[c]=c}const h=new Map;for(const c of e.values())c.weight>0&&h.set(c.id,c);for(let c=0;c<s.length;c++){const f=h.get(i[s[c]]);if(f)for(let m=0;m<3;m++){const g=i[s[c-c%3+m]];g>=0&&g!==f.id&&f.edges.add(g*3)}}const d=t.array,r=new Float32Array(d.length);for(let c=0;c<34;c++){for(const{id:f,edges:m,weight:g}of h.values()){const p=f*3;let v=0,u=0,x=0;for(const z of m)v+=d[z],u+=d[z+1],x+=d[z+2];const w=.61*g,b=w/m.size;r[p]=(1-w)*d[p]+b*v,r[p+1]=(1-w)*d[p+1]+b*u,r[p+2]=(1-w)*d[p+2]+b*x}for(const{id:f}of h.values()){const m=f*3;d[m]=r[m],d[m+1]=r[m+1],d[m+2]=r[m+2]}}for(const{id:c,clones:f}of h.values())for(const m of f)m!==c&&t.copyAt(m,t,c)}function qs(o,t,s=!1){const n=t.length;let a=0;for(const f of t)a+=f.ring.length;const e=new Int32Array(a),i=new Int32Array(n),l=new Int32Array(n),h=new Int32Array(n),d=new Int32Array(n),r=new Float64Array(n),c=new Float32Array(o.length);t=[...t].sort((f,m)=>(f.ring.length!==6)-(m.ring.length!==6));for(let f=0,m=0;f<n;f++){const g=t[f].ring;e.set(g,m),i[f]=m+=g.length}return f=>{let m=0,g=0;for(let u=0;u<n;u++){const x=t[u];if(!x.mix)continue;const w=u?i[u-1]:0;l[m]=w,i[u]-w===6&&g++,h[m]=x.k,r[m]=x.mix/(i[u]-w),d[m++]=i[u]}if(!m)return;let p=o,v=c;v.set(p);for(let u=0;u<f;u++){for(let w=0;w<g;w++){const b=h[w],z=p[b],T=p[b+1],A=p[b+2],L=l[w],S=e[L],y=e[L+1],k=e[L+2],M=e[L+3],R=e[L+4],_=e[L+5],F=p[S]-z+(p[y]-z)+(p[k]-z)+(p[M]-z)+(p[R]-z)+(p[_]-z),P=p[S+1]-T+(p[y+1]-T)+(p[k+1]-T)+(p[M+1]-T)+(p[R+1]-T)+(p[_+1]-T),H=p[S+2]-A+(p[y+2]-A)+(p[k+2]-A)+(p[M+2]-A)+(p[R+2]-A)+(p[_+2]-A),Y=r[w];v[b]=z+(s?Math.fround(F*Y):F*Y),v[b+1]=T+(s?Math.fround(P*Y):P*Y),v[b+2]=A+(s?Math.fround(H*Y):H*Y)}for(let w=g;w<m;w++){const b=h[w],z=p[b],T=p[b+1],A=p[b+2];let L=0,S=0,y=0;for(let M=l[w],R=d[w];M<R;M++){const _=e[M];L+=p[_]-z,S+=p[_+1]-T,y+=p[_+2]-A}const k=r[w];v[b]=z+(s?Math.fround(L*k):L*k),v[b+1]=T+(s?Math.fround(S*k):S*k),v[b+2]=A+(s?Math.fround(y*k):y*k)}const x=p;p=v,v=x}p!==o&&o.set(p)}}const{abs:Do,min:Gr}=Math,He=(o,t,s)=>Fo.smoothstep(s,o,t);function $r(o){const{position:t,bindPoint:s}=o.attributes,n=t.count,a=o.index.array,e=new Map,i=new Int32Array(n),l=[],h=[];for(let x=0;x<n;x++){const w=s.getX(x),b=s.getY(x),z=s.getZ(x);if(b<-.189||b>.576||z<.174||z>.818)continue;const T=[w,b,z].map(A=>Math.round(A*1e5)).join();if(e.has(T))h.push(x*3,3*e.get(T));else{e.set(T,x);const A=He(.282,.473,z)*(1-He(.627,.789,z))*He(.006,.158,b)*(1-He(.452,.548,b)),L=He(.477,.639,z)*(1-He(.737,.795+.022*He(.028,.099,Do(w)),z))*He(.045,.122,b)*(1-He(.271,.425,b)),S=He(.508,.64,z)*(1-He(.707,.751,z))*He(-.041,.018,b)*(1-He(.082,.226,b))*He(.058,.12,Do(w)),y=He(.187,.242,Do(w))*He(.412,.489,z)*(1-He(.535,.619,z))*He(-.159,-.088,b)*(1-He(-.032,.051,b)),k=He(.566,.679,z)*(1-He(.741,.814,z))*He(-.128,-.06,b)*(1-He(.057,.152,b));l[x]={k:x*3,mix:0,back:A,front:L,bow:S,arm:y,low:k,x:w,neighbors:new Set}}i[x]=e.get(T)}for(let x=0;x<a.length;x++){const w=a[x],b=a[x%3===2?x-2:x+1],z=i[w]||w,T=i[b]||b;z!==T&&(l[z]?.neighbors.add(T*3),l[T]?.neighbors.add(z*3))}const d=l.filter(x=>x.back+x.front+x.bow+x.low+x.arm>.006&&x.neighbors.size>=3);for(const x of d)x.ring=Int32Array.from(x.neighbors);const r=t.array,c=l.filter(({k:x,ring:w})=>w&&s.array[x+1]<.154&&s.array[x+2]>.54),f=[],m=[],g=new Lt;for(let x=0;x<n;x++){const w=s.getX(x),b=s.getY(x),z=s.getZ(x),T=Do(w),A=He(.525,.697,z)*(1-He(.779,.839,z))*He(-.165,-.008,b)*(1-He(.217,.292+.16*T,b));A>1e-4&&m.push({k:3*x,weight:A,x:w})}const p=(x,w)=>Math.exp(-((x/w)**2));l.forEach(({k:x,x:w})=>{const b=s.array[x+1],z=s.array[x+2],T=He(.625,.744,z)*(1-He(.796,.879,z))*He(.104,.228,b)*(1-He(.335,.381,b));if(T<.001)return;const A=Math.hypot(w,z-.589),L=w/A,S=(z-.589)/A,y=b-.25*(.79-z)-.0055*Math.sin(28*w+17*z),k=y-.246-.019*L*L-.021*L,M=y-.156+.045*Math.sin(11*w-.09),R=He(.047,.154,Do(w)),_=.0071*p(k-.03,.033)-.0081*p(k,.016),F=.0084*p(k+.032,.028)-.0057*p(M,.014),P=T*(.33+.13*Math.sin(39*w)+.57*R);f.push({k:x,side:L,forward:S,rise:P*_,drop:P*F})});const v=qs(r,d,!0),u=qs(r,c,!0);return(x,w)=>{const b=He(.051,.95,Do(x.yaw)),z=He(.03,.32,x.pitch),T=x.sleep*x.lie,A=He(1.06,1.76,Do(x.yaw));for(const M of d){const _=(.27+.94*He(-.07,.14,M.x*Math.sign(x.yaw)))*b+1.21*T+.17*x.lie+.71*x.stretch+A*.61;M.mix=.58*Gr(1,M.arm*.91*x.lie+M.back*_+(M.bow+.78*M.low)*x.stretch+M.front*(.64*b+z*.54+.87*T+.66*A))}v(34);const L=w.m.elements,S=.19+.58*z+.24*T+.19*x.lie-.34*x.chin;for(const{k:M,side:R,forward:_,rise:F,drop:P}of f){const H=Fo.clamp(S+R*x.yaw*.71,0,1.24)*(1-.87*He(.76,1.12,R*x.yaw)),Y=F*(.07+.71*H)+P*(.76*H),N=Y*R,j=Y*_,Z=-.34*Y;r[M]+=L[0]*N+L[4]*Z+L[8]*j,r[M+1]+=L[1]*N+L[5]*Z+L[9]*j,r[M+2]+=L[2]*N+L[6]*Z+L[10]*j}const y=He(.492,.939,x.pitch),k=He(.79,1.12,Do(x.yaw))*He(.17,.47,x.pitch);if(y+k>0){const M=g.copy(w.m).invert().elements;for(const{k:R,weight:_,x:F}of m){const P=r[R],H=r[R+1],Y=r[R+2],N=M[0]*P+M[4]*H+M[8]*Y+M[12],j=M[1]*P+M[5]*H+M[9]*Y+M[13],Z=M[2]*P+M[6]*H+M[10]*Y+M[14],ee=.242+2.16*N*N+.199*(Z-.8)-x.jaw*.026,q=j-ee,K=.5*(q+Math.sqrt(q*q+16e-5)),J=k*He(.021,.115,F*Math.sign(x.yaw)),oe=_*K*Math.max(y,J)*He(.653,.776,Z)*(1-He(.143,.214,Do(N)))*(1-He(.892,1.013,Z));r[R]-=L[4]*oe,r[R+1]-=L[5]*oe,r[R+2]-=L[6]*oe}if(y>0){for(const R of c)R.mix=.54*R.low*y;u(12)}}for(let M=0;M<h.length;M+=2){const R=h[M],_=h[M+1];r[R]=r[_],r[R+1]=r[_+1],r[R+2]=r[_+2]}}}const{max:Rn,min:Us,exp:Qn,sqrt:Xr}=Math;function zn(o,t,s){const n=Us(1,Rn(0,(s-o)/(t-o)));return n*n*(3-2*n)}function La(o){const{position:t,normal:s,coatSite:n,bindPoint:a}=o.attributes,e=t.array,i=s.array,l=new Float32Array(e.length),h=new Float32Array(e.length),d=[];for(let u=0;u<t.count;u++){const x=a.getY(u),w=a.getZ(u),z=(1-zn(.17,.33,x)*zn(.496,.746,w))*(1-zn(-.12,-.39,x))*(1-zn(-.395,-.494,w))*(1-zn(.291,.412,x));n.getX(u)===0&&z>.001&&d.push({k:3*u,compliance:z})}const r=new nt,c=new nt;let f=null,m=0,g=-10,p=0;function v(u){const x=Rn(.001,Us(.16,u.time-m));if(m=u.time,!u.contact&&m-g>1.26){r.setScalar(0),c.setScalar(0),f=null;return}const w=u.contact?.current(),b=f?.current(),z=b&&w&&b.distanceToSquared(w)<.09&&f.rest.distanceToSquared(u.contact.rest)<.105;z?r.subVectors(w,b):r.setScalar(0),w?(f||(p=m-x),g=m,z?c.lerp(r.clone().multiplyScalar(.63/x).clampLength(0,1),1-Qn(-x*23)):c.setScalar(0)):c.multiplyScalar(Qn(-x*12)),f=u.contact;const T=1/Rn(1e-9,r.lengthSq()),L=(u.contact?.pressure??1)*(1-Qn(-17*Rn(0,m-p)));for(const{k:S,compliance:y}of d){let k=0,M=0,R=0,_=0;if(w){const H=e[S]-w.x,Y=e[S+1]-w.y,N=e[S+2]-w.z,j=Us(1,Rn(0,-(H*r.x+Y*r.y+N*r.z)*T)),Z=H+r.x*j,ee=Y+r.y*j,q=N+r.z*j,K=(Z*Z+ee*ee+q*q)*33;if(K<1){const J=i[S],oe=i[S+1],te=i[S+2],Q=1/Xr(J*J+oe*oe+te*te+1e-9);_=(1-K)**2*y*L*(1-.47*j);const re=-(c.x*J+c.y*oe+c.z*te)*Q,I=(.079*K-.025+.031*re)*Q;k=_*(I*J+.031*c.x),M=_*(I*oe+.031*c.y),R=_*(I*te+.031*c.z)}}const F=_>0?32:16,P=Qn(-x*F);for(let H=S;H<S+3;H++){const Y=H===S?k:H===S+1?M:R,N=l[H]-Y,j=h[H]+F*N;l[H]=Y+(N+x*j)*P,h[H]=(h[H]-x*F*j)*P,e[H]+=l[H]}}}return{press:v,delta:r,pull:c}}const{min:rs,max:Ln,floor:cn,exp:Wr}=Math,_a=.003,Bt=67,Kr=Bt*Bt,Zr=.35,Xo=12,Ea=Float32Array.from({length:2*Xo+1},(o,t)=>Wr(-.5*((t-Xo)/4.72)**2));function ln(o,t,s){const n=rs(1,Ln(0,(s-o)/(t-o)));return n*n*(3-2*n)}function Qr(o){const{position:t,bindPoint:s,coatSite:n}=o.attributes,a=t.array,e=o.index.array,i=new Lt,l=new Float32Array(a.length),h=new Float32Array(t.count),d=Bt*(Bt+2*Xo),r=new Float32Array(d),c=new Float32Array(d),f=new Float32Array(d),m=new Float32Array(d),g=Bt+2*Xo,p=new Float32Array(Kr);function v(x,w,b,z,T,A,L,S,y){for(let k=A;k<=L;k++){const M=k*g;for(let R=S;R<=y;R++){const _=R*g+k+Xo;let F=0,P=0;for(let H=0;H<Ea.length;H++){const Y=Ea[H],N=M+R+H;F+=x[N]*Y,P+=w[N]*Y}T?b[R*Bt+k]=F/Ln(.001,P):(b[_]=F,z[_]=P)}}}const u=[];for(const x of[-1,1]){const w=new Set,b=[],z=[];for(let T=0;T<e.length;T+=3){const A=e[T];if(!(s.getX(A)*x<-.012||s.getX(A)*x>.202||s.getY(A)<.345||s.getY(A)>.538||s.getZ(A)<.744))for(let L=T;L<T+3;L++)w.add(e[L]),b.push(e[L]*3)}for(const T of w){const A=x*s.getX(T),L=s.getY(T),S=n.getX(T)<0?ln(.003,.016,n.getY(T)):1,y=ln(.016,.047,A)*ln(.166,.128,A)*ln(.374,.41,L)*ln(.479,.444,L)*ln(.787,.848,s.getZ(T));y*S>0&&z.push({k:T*3,influence:y*S})}u.push({side:x,ids:Int32Array.from(w,T=>3*T),tri:Int32Array.from(b),move:z})}return x=>{const w=x.m.elements,b=i.copy(x.m).invert().elements;for(const{side:z,ids:T,tri:A,move:L}of u){for(const R of T){const _=a[R],F=a[R+1],P=a[R+2];l[R]=z*(b[0]*_+b[4]*F+b[8]*P+b[12])/_a,l[R+1]=(b[1]*_+b[5]*F+b[9]*P+b[13]-Zr)/_a,l[R+2]=b[2]*_+b[6]*F+b[10]*P+b[14]}r.fill(0),c.fill(0),h.fill(0);for(let R=0;R<A.length;R+=3){const _=A[R],F=A[R+1],P=A[R+2],H=l[_],Y=l[_+1],N=l[F]-H,j=l[F+1]-Y,Z=l[P]-H,ee=l[P+1]-Y,q=z*(N*ee-Z*j);q<=0||(h[_/3]+=q,h[F/3]+=q,h[P/3]+=q)}for(const R of T){const _=l[R],F=l[R+1],P=l[R+2],H=cn(_),Y=cn(F),N=_-H,j=F-Y;if(H<0||Y<0||H>=Bt-1||Y>=Bt-1)continue;const Z=h[R/3],ee=H+Y*g+Xo,q=Z*(1-N),K=Z*N,J=q*(1-j),oe=K*(1-j),te=q*j,Q=K*j;r[ee]+=J*P,c[ee]+=J,r[ee+1]+=oe*P,c[ee+1]+=oe,r[ee+g]+=te*P,c[ee+g]+=te,r[ee+g+1]+=Q*P,c[ee+g+1]+=Q}let S=Bt,y=0,k=Bt,M=0;for(const{k:R}of L){const _=cn(l[R]),F=cn(l[R+1]);_<0||F<0||_>=Bt-1||F>=Bt-1||(S=rs(S,_),y=Ln(y,_+1),k=rs(k,F),M=Ln(M,F+1))}v(r,c,f,m,!1,Ln(0,k-Xo),rs(Bt-1,M+Xo),S,y),v(f,m,p,null,!0,S,y,k,M);for(const{k:R,influence:_}of L){const F=l[R],P=l[R+1],H=cn(F),Y=cn(P),N=F-H,j=P-Y,Z=H+Y*Bt;if(H<0||Y<0||H>=Bt-1||Y>=Bt-1)continue;const ee=(p[Z]*(1-N)+p[Z+1]*N)*(1-j)+(p[Z+Bt]*(1-N)+p[Z+Bt+1]*N)*j,q=.96*_*(ee-l[R+2]);a[R]+=w[8]*q,a[R+1]+=w[9]*q,a[R+2]+=w[10]*q}}}}const{abs:Fa,exp:pi,max:Bn,min:Vs,sign:Jr}=Math,It=(o,t)=>pi(-((o/t)**2));function zt(o,t,s){const n=Vs(1,Bn(0,(s-o)/(t-o)));return n*n*(3-2*n)}function ec(o){const t=o.face={left:0,right:0,scent:0,reach:0,lift:0};let s=-1;return function(a,e){const{motion:i,contact:l}=o,h=l?.rest,d=h?zt(.601,.818,h.z)*zt(.241,.311,h.y)*zt(.546,.403,h.y)*(l.pressure??1):0,r=h?2*zt(-.064,.064,h.x)-1:0,c=Bn(i.inspect,e)*(1-o.sleep);c>.13&&s<0&&(s=o.time),c<.035&&(s=-1);const f=s<0?-2:o.time-s,m=c*(It(f-.179,.088)+.87*It(f-.477,.105)+.43*It(f-.974,.143)),g=o.hunt?.41+.41*o.hunt.wind+.32*o.hunt.stroke:0,p=Bn(g,o.attention*.37+.58*o.alert,.69*c+.36*m),v=o.pleasure*(1-o.annoy),u=.29*zt(.05,.38,o.lick)*zt(.88,.52,o.lick)+.35*v+.55*o.nudge+.42*o.chin+.22*o.blink*(1-o.sleep),x=(w,b,z)=>{t[w]+=(b-t[w])*(1-pi(-z*a))};x("left",d*(1-r)*.5,d?19:9),x("right",d*(1+r)*.5,d?19:9),x("scent",m,24),x("reach",Vs(1,p)*(1-o.annoy)*(1-o.sleep),p>t.reach?16:6),x("lift",Vs(1,u),11)}}function tc(o){const{position:t,bindPoint:s,coatSite:n}=o.attributes,a=[];for(let i=0;i<s.count;i++){const l=s.getX(i),h=s.getY(i),d=s.getZ(i),r=Fa(l);if(h<.268||h>.614||d<.655)continue;const f=(n.getX(i)<0?zt(.003,.022,Fa(n.getY(i))):1)*zt(.655,.792,d),m=1-.94*zt(.365,.44,h)*zt(.178,.117,r),g=f*m*It(h-.397,.06)*It(r-.125,.056),p=f*It(h-.529-.05*r,.032)*It(r-.089,.061),v=It(h-.382,.013)*It(r-.018,.014)*zt(.912,.949,d),u=f*m*zt(.001,.035,r)*It(r-.053,.051)*It(h-.355-.123*r,.036)*zt(.81,.916,d),x=f*It(h-.337,.021)*It(r-.05,.038)*zt(.814,.913,d),w=zt(.818,.924,d)*It(h-.351-.061*r,.032),b=w*It(r-.066,.033)*zt(.012,.055,r),z=w*It(r-.048,.04)*zt(.002,.028,r),T=f*m*It(r-.141,.063)*It(h-.372,.046),A=f*zt(.268,.298,h)*zt(.347,.317,h)*zt(.809,.905,d),L=f*zt(.905,.969,d)*zt(.35,.376,h)*zt(.434,.397,h),S=f*It(h-.474,.052)*It(r-.171,.038);g+p+v+u+x+S+b+z+T+A+L<.001||a.push({k:3*i,side:Jr(l),tip:L,chin:A,corner:b,pad:z,masseter:T,cheek:g,brow:p,nose:v,muzzle:u,lip:x,temple:S})}const e=t.array;return(i,l)=>{const h=l.m.elements,d=i.face,r=i.attention??0,c=d.reach+.091*i.breath-.23*i.sleep,f=d.scent+.35*i.breath+.35*i.jaw;for(const{k:m,side:g,tip:p,chin:v,corner:u,pad:x,masseter:w,cheek:b,brow:z,nose:T,muzzle:A,lip:L,temple:S}of a){const y=g<0?d.left:d.right,k=i.blink*(.32+.53*i.pleasure+.15*(i.soften??0))+.42*y,M=d.lift+.23*k+.063*i.breath,R=Bn(i.alert,r)*(.77+.23*g*i.gazeX)-.38*i.annoy-.23*i.gazeY,_=1-.74*Bn(i.jaw,d.scent)-.61*c,F=.0048*M+.0068*y-9e-4*_+8e-4*g*(1-i.jaw),P=g*((-.0043*c+.004*M-.008*y)*A+.0034*i.jaw*L+(.0023*k-.014*y)*b+.00165*f*T-.0036*k*S+(.0017*_+.0028*M-.0048*y)*w+(.0016*_-.0022*c)*x),H=(.0073*M+.0061*y)*b+.0044*k*S+(.0048*R-.0055*k)*z+(.0067*M+.0023*c+.0033*y+.0026*i.jaw)*A+.0018*f*T+(.0038*M+.0022*y-.002*c)*L+F*u-.001*_*x-8e-4*p+.0047*v,Y=(.0033*k+.0014*i.breath-.009*y)*b+(.009*c-.0038*M-.0032*y)*A+.0015*f*T+.0017*k*z-.0024*i.jaw*L+(.0014*_-.007*y)*w+.0012*_*x-.0035*u-.0061*p-.008*v;e[m]+=h[0]*P+h[4]*H+h[8]*Y,e[m+1]+=h[1]*P+h[5]*H+h[9]*Y,e[m+2]+=h[2]*P+h[6]*H+h[10]*Y}}}const{PI:qn,sin:Ko,cos:mi,min:on,max:xo,abs:cs,sqrt:_n,atan2:oc,hypot:gi,exp:qo}=Math,yi=.248,xi=.022,wi=.104,vi=(o=0)=>.202+.146*o,bs=.119,bi=o=>.00307*(1-jt(.14,.944,o)),Tn=2*qn,nc=.061,sc=.052,fs=mi(bs),ds=Ko(bs);function jt(o,t,s){const n=xo(0,on(1,(s-o)/(t-o)));return n*n*(3-2*n)}const io=(o,t,s)=>o+(t-o)*s,us=.8317,ha=.0758,ps=.4715;function Hs(o,t){const s=xo(-.6,o.gazeY),n=xo(o.alert,o.attention??0),a=t<0?o.face?.left:o.face?.right,e=(o.lie??0)*(.073+.052*(1-n))*(1-(o.track??0)*.78),l=(1-n)*(1-(o.track??0))*(1-(o.walk??0))*(.073*(o.sit??0)+.119*(o.lie??0))*(1+.145*t),h=(o.lids??0)*(1-.87*n)*(1-.9*(o.track??0)),d=e+.082*(1-n)+.046*s+.025*t*o.gazeX+.132*(a??0),r=o.soften??0,c=xo(0,.39-d-(1-d)*r),f=d+on(l+h,c);return o.blink>.97?1:on(1,xo(0,f+(1-f)*o.blink*(1+.012*t)))}function ki(o,t,s,n=0){const a=xo(0,1-o*o),e=qo(-((o+.857)**2)*54),i=jt(.36,.018,t)*(.47-.53*n),l=jt(.016,.29,t)*(1-jt(.52,.86,t)),d=(.00808+58e-5*s-t*(.00447+22e-5*s)-57e-5*i-.00161*l)*o-.0014*a+96e-5*a*o-.00263*e*(1-t)*_n(a)+48e-5*a*Ko(6.3*o+s),r=1-t*.27*cs(o)**4,c=jt(.41,.97,o),f=(.0306+.00501*i)*a**(.661-.105*c-.158*i)*(1-.083*o-.042*o*o-.03*e+.026*s+.035*c),m=qo(-((o+.588)**2)*19),g=(.0256+.00197*i*(1-.66*c))*a**(.499+.192*t-.036*i*(1-.77*c))*(1+.082*o-.081*o*o-.135*e-.031*s-.065*m)+48e-5*a*Ko(6.7*o+.4*s),p=-n*a*(1-t)**1.42,v=d+.0038*p-g*(1-t**1.19)*r,u=d+.0067*p+f*(1-t**1.22)*r-.00417*l*a*o;return[v,u]}function Pa(o,t,s,n,a){const{side:e,ca:i,sa:l,bx:h,by:d,bz:r,f:c,roll:f}=o,m=l>=0,g=.0388*i-bi(t),p=ki(i,t,e,a)[m?1:0],v=qo(-((i+.94)**2)*33),u=jt(.015,.54,-l)*(1-.69*t),x=qo(-(((i+.58)/.44)**2)),w=m?18e-5:25e-5*(1+Ko(8.7*i+.52*e))+u*(76e-5+57e-5*x),b=(53e-5+.00235*v+w)*(1-t),z=io(g,h,c)-i*b*f,T=jt(.72,1,t),A=(m?.00131:93e-5)*l*T*(1-f*f)*(1-c)**4,L=69e-5*l*v*f*f*T*(1-jt(.84,1,t)),S=io(p,d,c)-l*b*f+A+L,y=z*z+S*S,k=gi(z-g,S-p),M=_n(xo(1e-6,.0515**2-y))+.0034*xo(0,1-y/.0398**2)**2,R=io(.046+6e-4*i,r,c)+.002*l*(1-c),_=m?1:.64,P=.00149+.00244*jt(0,.0046,k)+.00112*v,H=M+P-R,Y=.5*(H+_n(H*H+24e-6)),N=R+Y*(1-jt(.45,1,c)),j=jt(-.5,.87,i),Z=.009+.0027*j+9e-4*Ko(5.7*i+e),ee=qo(-(((k-Z)/.0056)**2)),q=_*(.0034*qo(-(((k-.0046)/.0048)**2))-.00125*ee)*(m?1:.34+.36*j),K=m?(.0029+.0036*jt(.03,.83,l))*(.38+.62*jt(-1,-.23,i))*Ko(qn*c):.0028*Ko(qn*c),J=jt(.02,.54,-l),oe=g*g+p*p,te=_n(.0515**2-oe)+.0034*xo(0,1-oe/.0398**2)**2+.00149+.00112*v,Q=c*(1-.75*(1-c)**2),re=io(te,r,Q),I=M+.00156-re,D=re+.5*(I+_n(I*I+38e-7)),C=io(M+P,D,jt(0,.0036,k));let V=io(M+P,N,jt(0,.015,k));V=io(V,C,J)+(1-jt(.43,.92,c))*q*.51+K+62e-5*l*T*(1-f)*qo(-k/.009)-(.00242+.00176*v)*f*f;const $=qo(-(((k-.0036)/.0049)**2)),ce=qo(-(((k-.012-.003*x)/.008)**2));V+=u*(1-f*f)*(.00197+.00154*x)*$;const X=(.0012+.0027*x)*ce*(1-jt(.41,.86,c));V-=u*X*jt(91e-5,.0062,V-M),f===1&&(V=io(V,M+48e-5,T)),s[n]=e*(ha+fs*z+ds*V),s[n+1]=ps+S,s[n+2]=us-.0018*e+fs*V-ds*z}function ac(o){const t=o.attributes.position,s=t.count,n=Array.from(t.array);let a=o.index.array;const e=[],i=[],l=[],h=new Map,d=[];for(let m=0;m<s;m++){const g=[t.getX(m),t.getY(m),t.getZ(m)].map(p=>Math.round(p*1e5)).join();h.has(g)||h.set(g,m),d[m]=h.get(g)}for(const m of[-1,1]){const g=[];for(let S=0;S<s;S++){const y=t.getX(S)*m-ha,k=t.getZ(S)-us+.0018*m,M=fs*y-ds*k,R=t.getY(S)-ps,_=ds*y+fs*k,F=M/nc,P=(R-M*.111)/sc;g.push({x:M,y:R,z:_,u:F,v:P,a:(oc(P,F)+Tn)%Tn,inside:F*F+P*P<1&&t.getZ(S)>.756})}const p=[],v=new Map,u=(S,y)=>{const k=d[S],M=d[y];v.delete(M*s+k)||v.set(k*s+M,k)};for(let S=0;S<a.length;S+=3){const y=a[S],k=a[S+1],M=a[S+2];if(y>=s||k>=s||M>=s||!(g[y].inside||g[k].inside||g[M].inside)){p.push(y,k,M);continue}u(y,k),u(k,M),u(M,y)}const x=Array.from(v.values()).sort((S,y)=>g[S].a-g[y].a);if(x.length<12||new Set(x).size!==x.length)throw Error("Unexpected orbital boundary");l.push(...x);const b=Array.from({length:168},(S,y)=>Tn*y/168).filter(S=>x.every(y=>cs(S-g[y].a)>.006||S===0||S===qn));b.push(...x.map(S=>g[S].a));for(const S of[...b])S>0&&S!==qn&&!b.some(y=>cs(y-(Tn-S))<1e-8)&&b.push(Tn-S);b.sort((S,y)=>S-y);const z=4,T=21+z,A=[];for(const S of b){let y=x.findIndex(K=>g[K].a>=S);y<0&&(y=0);const k=x[(y+x.length-1)%x.length],M=x[y],R=g[k],_=g[M],F=mi(S),P=Ko(S),H=R.u*P-R.v*F,Y=_.u*P-_.v*F,N=xo(0,on(1,H/(H-Y))),j=io(R.x,_.x,N),Z=io(R.y,_.y,N),ee=io(R.z,_.z,N),q=[];for(let K=0;K<T;K++){const J=xo(0,K-z)/(T-z),oe=.44*J+.56*J*J,te=xo(0,1-K/z),Q={side:m,ca:F,sa:P,bx:j,by:Z,bz:ee,f:oe,roll:te},re=n.length/3;Pa(Q,0,n,3*re),e.push(Q),q.push(re);const I=q[on(K,z)]*3,D=gi(n[re*3]-n[I],n[re*3+1]-n[I+1],n[re*3+2]-n[I+2]);i.push(oe-1-te,D+1e-4)}A.push(q)}const L=(S,y,k)=>m>0?p.push(S,y,k):p.push(S,k,y);for(let S=0;S<A.length;S++){const y=A[S],k=A[(S+1)%A.length];for(let M=0;M<T-1;M++)L(y[M],y[M+1],k[M]),L(y[M+1],k[M+1],k[M])}for(let S=0;S<x.length;S++){const y=x[S],k=x[(S+1)%x.length],M=b.indexOf(g[y].a),_=(b.indexOf(g[k].a)-M+A.length)%A.length,F=T-1;for(let P=0;P<_;P++){const H=A[(M+P)%A.length],Y=A[(M+P+1)%A.length];L(H[F],P<_/2?y:k,Y[F]),P===Math.ceil(_/2)-1&&L(y,k,Y[F])}}a=p}for(const[m,g]of Object.entries(o.attributes)){const p=g.itemSize,v=new Float32Array(n.length/3*p);v.set(m==="position"?n:g.array),o.setAttribute(m,new Yt(v,p))}o.setIndex(a),o.computeVertexNormals();let r,c;const f=[-1,0,1].map(m=>Array.from({length:17},(g,p)=>{const v=new Float32Array(e.length*3);for(let u=0;u<e.length;u++)Pa(e[u],p/16,v,3*u,m);return v}));return{start:s,paint:m=>{m.set(i,2*s);for(const g of l)m[2*g+1]=.035},pose(m,g){const p=o.attributes.position.array,v=g.m.elements;for(let u of[-1,1]){const x=Hs(m,u)*16,w=on(15,Math.floor(x)),b=x-w,z=on(1,cs(m.gazeY)),T=m.gazeY<0?0:2,A=f[1][w],L=f[1][w+1],S=f[T][w],y=f[T][w+1],k=M=>io(io(A[M],L[M],b),io(S[M],y[M],b),z);for(let M=0;M<e.length;M++){if(e[M].side!==u)continue;const R=M*3,_=R+3*s,F=k(R),P=k(R+1),H=k(R+2);p[_]=v[0]*F+v[4]*P+v[8]*H+v[12],p[_+1]=v[1]*F+v[5]*P+v[9]*H+v[13],p[_+2]=v[2]*F+v[6]*P+v[10]*H+v[14]}}r??=tc(o),r(m,g),c??=Qr(o),c(g)}}}const{abs:Bo,min:Cn,max:St}=Math;function B(o,t,s){const n=St(0,Cn(1,(s-o)/(t-o)));return n*n*(3-2*n)}const $o=(o,t,s)=>o+(t-o)*s;function ic(o){const[,t,s,n]=o.bones,a=t.pos,e=s.pos,i=n.pos.clone(),l=n.m.elements;i.x+=l[8]*.068,i.z+=l[10]*.068;function h(c,f,m,g){const p=f.x-c.x,v=f.z-c.z,u=1/St(1e-4,p*p+v*v);return(x,w)=>{const b=x-c.x,z=w-c.z,T=St(0,Cn(1,(b*p+z*v)*u)),A=(b-p*T)**2+(z-v*T)**2,L=St(0,1-A/(m*m));return-.763+($o(c.y,f.y,T)+g+.763)*L}}const d=h(e,i,.172,.139);if(!o.fore)return d;const r=h(a,e,.19,.152);return(c,f)=>St(r(c,f),d(c,f))}function Ia(o){const[t,,s]=o.bones;return B(.448,.216,t.pos.y-s.pos.y)*B(-.412,-.654,s.pos.y)}function Ca(o){return B(.187,.068,Bo(o.x))*B(-.539,-.424,o.y)}function rc(o,t){const{position:s,bindPoint:n,coatSite:a}=o.attributes,e=s.array,i=[],l=[],h=[],d=[],r=[[],[]],c=[[],[]],f=[[],[]],m=[],g=[],p=[[],[]];for(let u=0;u<s.count;u++){const x=n.getX(u),w=n.getY(u),b=n.getZ(u),z=x>0?1:-1,T=3*u,A=Bo(x),L=B(-.491,-.584,w)*B(.419,.542,b);L&&g.push({k:T,pad:L});const S=B(.059,-.092,w)*B(-.586,-.498,w)*B(.253,.382,b)*B(.009,.086,A);if(S){const fe=(.083-w)/.618,ue=.47-.031*B(.083,-.22,w)+.049*B(-.22,-.535,w),ze=b-ue,ve=2*(.51-Math.sqrt((.5-fe)**2+.01));f[z>0?1:0].push({k:T,arm:S,u:fe,progress:fe+.234*(1-fe)**2,rounded:ve,depth:ze,lateral:x-z*.138})}const y=B(.143,-.093,w)*B(-.318,-.215,w)*B(.303,.517,b)*B(.744,.601,b),k=B(.027,-.14,w)*B(-.312,-.217,w)*B(.082,.241,b)*B(.489,.394,b)*B(.124,.035,A),M=B(.142,-.011,w)*B(-.336,-.226,w)*B(-.041,.146,b)*B(.452,.318,b)*B(.004,.074,A);y+M+k>0&&m.push({k:T,side:z,z:b,keel:y,underarm:M,armpit:k,sag:B(.103,.007,A),center:B(.198,.018,A)});const R=B(-.05,.119,w)*B(.445,.334,w)*B(.096,.236,b)*B(.57,.41,b)*B(.013,.103,A);R&&r[z>0?1:0].push({k:T,blade:R,dorsal:B(.12,.324,w),offset:b-.46+.42*w});const _=B(.241,.376,b)*B(.792,.68,b)*B(.248,.115,w)*B(-.583,-.478,w);if(_){const fe=B(.083,.24,A),ue=B(-.026,-.233,w)*B(-.5,-.295,w)*B(.024,.098,A),ze=B(-.272,-.395,w)*B(-.554,-.449,w)*B(.017,.076,A),ve=B(-.091,-.244,w)*B(-.432,-.277,w)*B(.431,.537,b)*B(.026,.104,A),he=B(.12,.018,Bo(b-.371-.15*w))*B(.182,.031,w)*B(-.323,-.194,w)*fe,ge=B(.34,.547,b),de=B(.025,.123,A)*B(.209,.064,w)*B(-.237,-.11,w),Se=B(.507,.616,b)*B(.231,.057,w)*B(-.326,-.167,w),ye=Se*B(.107,.003,Bo(A-.142-.458*w)),Fe=Se*B(.109,.005,Bo(A-.202-.148*w)),De=fe*B(.454,.556,b)*B(.171,.01,w)*B(-.399,-.135,w),Ce=Se*B(.139,.018,A),pe=ge*B(.238,-.081,w)*B(-.254,-.137,w)*B(.228,.042,A),se=ge*B(.014,.11,w)*B(.243,.145,w)*B(.218,.071,A);p[z>0?1:0].push({k:T,sleeve:_,outer:fe,elbow:ue,tendon:ze,extensor:ve,seam:he,bib:pe,throat:se,shoulder:de,furrow:ye,shoulderCap:Fe,outerArm:De,breast:Ce,front:ge})}const F=B(.16,-.097,w)*B(-.449,-.292,w)*B(-.472,-.306,b)*B(.663,.495,b);if(F){const fe=B(-.26,.417,b),ue=B(.008,.114,A),ze=B(.092,.032,A)*B(.088,-.092,b),ve=B(.12,.201,A),he=B(-.28,-.188,w)*B(.024,-.104,w);c[z>0?1:0].push({k:T,y:w,z:b,forward:fe,center:ue,medial:ze,flank:ve,belly:he,compress:F})}const P=B(-.173,.026,w)*B(.296,.135,w)*B(.36,.655,b),H=B(.193,.396,w)*B(.543,.367,w)*B(-.126,.589,b)*B(.742,.566,b),Y=B(-.067,-.195,w)*B(-.272,-.213,w)*B(.029,-.139,b)*B(-.263,-.167,b);if(P+H+Y>0&&d.push({k:T,tuck:P,scruff:H,groin:Y}),w<-.375&&w>-.656&&b<-.27&&b>-.55){const fe=B(-.375,-.449,w)*B(-.619,-.548,w-.174*(b+.405)),ue=St(0,Cn(1,(-.438-w)/.227)),ze=b+.466-.052*ue*ue;l.push({k:T,side:z,blend:fe,u:ue,depth:ze})}if(w<-.464||w>.325||b>.727||b<-.555)continue;const N=B(.325,.224,w)*B(-.555,-.455,b)*B(.727,.59,b)*(1-a.getX(u)),j=N*B(-.072,.147,w)*B(.149,-.266,b),Z=N*B(-.051,.133,w)*B(-.447,-.232,b)*B(.13,-.154,b),q=B(.047,.138,w)*B(-.495,-.31,b)*(.048*B(.051,.301,w)*B(.149,-.224,b)-.59*(.158*j+.055*Z)),K=B(.079,.256,w)*B(-.466,-.276,b)*B(.067,-.144,b),J=N*B(.003,.022,A)*B(.105,.071,A)*B(-.325,-.218,w)*B(-.075,-.168,w)*B(-.175,-.291,b),oe=N*B(-.299,-.435,b)*B(.134,-.06,w)*B(-.257,-.125,w),te=N*B(-.21,-.436,b)*B(.127,-.115,w)*B(-.394,-.226,w),Q=N*B(-.297,-.103,w)*B(.199,.05,w)*B(.045,-.209,b),re=N*B(.15,-.133,b)*B(-.432,-.252,b)*B(-.235,-.046,w)*B(.239,.14,w),I=B(.045,.174,A),D=B(-.453,-.365,w)*B(.235,.031,w)*B(-.064,-.234,b)*B(.011,.082,A+B(-.19,-.279,w)*.07);if(D>0){const fe=B(-.192,-.443,w),ue=B(.037,-.21,w)*(1-fe),ze=I*B(.12,-.061,w)*B(-.419,-.248,w)*B(-.49,-.302,b)*B(-.115,-.255,b);h.push({k:T,side:z,x,y:w,z:b,leg:D*(1-a.getX(u)),shin:fe,knee:ue,glute:ze})}const C=N*B(.015,-.098,w)*B(-.34,-.208,w),V=C*B(.184,.335,b),$=B(.141,-.044,w)*B(-.193,-.105,w)*B(.354,.489,b)*B(.768,.61,b),ce=B(.021,-.098,w)*B(-.319,-.184,w)*B(.22,.414,b)*B(.648,.559,b)*B(.027,.144,A),X=C*B(.186,.012,b),ae=N*B(.041,.225,w)*B(.04,-.284,b),me=B(-.239,-.506,b),le=N*B(-.303,-.223,w)*B(.091,-.114,w)*B(-.322,-.133,b)*B(.213,.045,b)*B(.133,.202,A),O=N*B(.153,.01,w)*B(-.365,-.217,w)*B(-.56,-.329,b)*B(.143,-.024,b)*B(.01,.07,A),ie=N*B(.079,-.07,w)*B(-.25,-.168,w)*B(.097,.253,b)*B(.493,.315,b)*B(.062,.147,A),ne=N*B(.114,-.066,w)*B(-.233,-.156,w)*B(.319,.492,b)*B(.741,.618,b)*B(.042,.147,A),W=N*B(.115,-.036,w)*B(-.252,-.089,w)*B(.437,.633,b);j+te+Q+X+V+$+ce+re+J+oe+Z+ae+le+W+O+ie+ne>0&&i.push({k:T,side:z,outer:I,ridge:q,curve:K,crest:j,roll:Q,flank:X,bib:$,hollow:ce,breast:V,seat:te,barrel:re,medial:J,rump:oe,loin:Z,cap:ae,fold:le,apron:W,slope:me,shelf:ne,axilla:ie,waist:O,bindZ:b})}function v(u){const x=B(.14,.99,u.stretch);if(x)for(const{k:_,tuck:F,scruff:P,groin:H}of d)e[_+1]+=x*(.107*F+.091*P+.064*H),e[_+2]-=x*(.127*P-.025*F);const w=B(.014,.42,u.crouch)*B(.63,.079,u.stretch+u.lie),b=B(.435,.011,u.lie+u.stretch+u.motion.waking)*(1-w);if(u.walk>.001||b)for(let _=0;_<2;_++){const{foot:F,bones:P,side:H}=t[2*_],Y=2*B(-.34,.35,F.pos.z-P[0].pos.z-.067)-1,N=B(.109,.008,F.pos.y-F.p.y),j=b*(.48+.23*H*u.motion.weight);for(const{k:Z,blade:ee,dorsal:q,offset:K}of r[_]){const J=B(.16,.009,Bo(K+.059*Y)),oe=ee*u.walk;e[Z]+=H*ee*(u.walk*(.008+.012*N)+j*.018)*J,e[Z+1]+=q*(oe*((.012+.023*N)*J-.009*(1-N))+ee*j*.017*J),e[Z+2]-=oe*q*Y*.019}}const z=St(u.walk,B(.23,1.22,u.motion.gait)*B(.39,.073,u.sit+u.lie+u.stretch));if(z>.001)for(let _=0;_<2;_++){const F=t[2*_].bones[1].pos,P=t[2*_+1].bones[1].pos,H=B(.896,.302,F.z-P.z),Y=B(.465,.215,F.z),N=B(-.167,-.04,P.y)*B(-.412,-.212,P.z);for(const{k:j,y:Z,z:ee,forward:q,center:K,medial:J,flank:oe,belly:te,compress:Q}of c[_]){const re=z*Q*St(J,.87*H,.94*N*(1-q),.89*Y*q),I=$o(-.113,$o(P.z+.28,F.z-.439,q),1-J),D=$o(.023,$o(P.y+.199,F.y+.22,q),1-J);e[j]+=(_?1:-1)*re*K*(.029+.013*J-.012*oe+.036*q*(1-oe)),e[j+1]+=re*(Z+.025+.51*D+.043*te*(1-oe)-e[j+1]),e[j+2]+=re*(ee+I*.61-e[j+2])}}const T=B(.145,.264,t[2].bones[2].pos.x-t[0].bones[2].pos.x);if(b)for(let _=0;_<2;_++){const{bones:F,foot:P,side:H}=t[2*_],Y=B(.115,.009,P.pos.y-P.p.y),N=B(.003,.033,H*(F[1].pos.x-F[2].pos.x)),j=B(.021,.125,(F[0].pos.z+F[2].pos.z)*.5-F[1].pos.z),Z=2*B(-.231,.242,P.pos.z-F[0].pos.z-.068)-1,ee=B(.079,.814,u.sit),q=(1-z)*T,K=Z*z,J=H*u.motion.weight,oe=1-Y;for(const{k:te,sleeve:Q,outer:re,elbow:I,tendon:D,extensor:C,seam:V,bib:$,throat:ce,shoulder:X,furrow:ae,shoulderCap:me,outerArm:le,breast:O,front:ie}of p[_]){const ne=Q*b;e[te]+=H*ne*(-q*(.011+.011*N*Y+.013*re)*I+.004*T*D-.026*V-.006*re*X-(.017-.004*J)*le),e[te+1]+=ne*(-$*(.005+.003*ee)+.014*O+X*(.021*oe+.012*Z-.011*Y)),e[te+2]+=ne*(me*(.013+.025*K+.021*oe)-(.032-.008*oe)*ae-.021*O),e[te+2]+=ne*(-.014*$-.006*ce+.018*D*(1-ie)+.021*C*j)}}const A=St(w,.76*B(.06,.5,u.motion.waking)),L=B(.08,.65,u.stretch);if(A||L)for(let _=0;_<2;_++){const F=t[2*_].bones,P=F[0].pos,H=F[1].pos,Y=F[2].pos,N=Y.x-P.x,j=Y.y-P.y,Z=Y.z-P.z,ee=St(.001,Math.hypot(j,Z)),q=St(A,.398*L*B(.026,.195,Z))*B(.659,.428,ee);if(q<=0)continue;const K=t[2*_].side*.068*B(.304,.09,H.z);for(const{k:J,arm:oe,u:te,progress:Q,rounded:re,depth:I,lateral:D}of f[_]){const C=oe*q,V=P.x+N*te+(H.x-P.x-.5*N+K)*re+D,$=P.z+Z*Q+(H.z-P.z-.5*Z)*re-1.19*I*j/ee,ce=P.y+j*Q+(H.y-P.y-.5*j)*re+1.19*I*Z/ee;e[J]+=C*(V-e[J]),e[J+1]+=C*(ce-e[J+1]),e[J+2]+=C*($-e[J+2])}}const S=B(.298,.576,t[2].foot.pos.x-t[0].foot.pos.x),y=St(Ca(t[0].bones[2].pos),Ca(t[2].bones[2].pos)),k=B(.012,-.149,Cn(-t[0].foot.pos.x,t[2].foot.pos.x)),M=(.26+.74*S)*(1-y)*(1-k),R=St(k,B(.326,.118,Cn(t[0].bones[1].pos.z,t[2].bones[1].pos.z)));if(w||u.sit)for(const{k:_,side:F,z:P,keel:H,underarm:Y,armpit:N,sag:j,center:Z}of m){const ee=t[F>0?2:0].bones[1].pos,q=B(.55,.403,ee.z)*B(.13,.89,u.sit);e[_]-=F*Y*w*.007;const K=.031+(.061-.108*j)*M-(.054+.076*S-.082*y)*Z,J=.027*Z+S*(.041*Z-.021)-.036*M*(1-j);e[_+1]+=w*(.023*Y+.068*N*R+K*H),e[_+2]+=w*(J*H+Y*(P*St(.31,ee.z/.479)-e[_+2])),e[_+2]+=Y*q*(ee.z-.228-.039*b+.433*P-e[_+2])}}return u=>{v(u);const x=u.sit+u.lie,w=B(.013,.62,u.motion.waking);if(x+w<.001)return;const b=w*B(.22,.607,u.motion.reach),z=B(.14,.98,x),T=B(.15,.97,u.lie),A=T*B(.84,.998,u.sleep);if(A)for(const{k:R,pad:_}of g)e[R+1]-=.0012*A*_*B(-.69,-.62,e[R+1])*B(.158,.079,Bo(e[R]));const L=B(.59,.996,x),S=L*B(.11,.88,u.sit),y=S&&[S*Ia(t[1]),S*Ia(t[3])];for(const{k:R,side:_,x:F,y:P,z:H,leg:Y,shin:N,knee:j,glute:Z}of h){const[ee,q,K]=t[_>0?3:1].bones,J=Y*z,oe=ee.pos,te=q.pos,Q=K.pos,re=H+.3+.167*N,I=F-_*.143,D=S*j*B(-.198,-.32,H),C=D*St(0,te.z-Q.z-.221),V=oe.x*(1-N-j)+te.x*j-_*.035*D+Q.x*N+I+.009*_*Z,$=oe.y+.662*P+.064+.051*j+.159*re,ce=oe.z*(1-j-N)+te.z*j-C+Q.z*N+re-(.084+.053*T)*j;e[R]+=J*(V-e[R]),e[R+1]+=J*($o($,Q.y+.88*(P+.439),N)-e[R+1]),e[R+2]+=J*(ce-e[R+2])}for(const{k:R,side:_,blend:F,u:P,depth:H}of l){const[,,Y,N]=t[_>0?3:1].bones,j=Y.pos,Z=N.pos,ee=z*F,q=$o(j.y,Z.y,P)+H*1.08-.008,K=$o(j.z,Z.z,P);e[R+1]+=(q-e[R+1])*ee,e[R+2]+=(K-e[R+2])*ee}const k=t.map(ic),M=w*B(.132,.355,x)*B(.94,.651,x);for(const{k:R,side:_,outer:F,ridge:P,curve:H,crest:Y,roll:N,flank:j,bib:Z,hollow:ee,breast:q,seat:K,barrel:J,medial:oe,rump:te,loin:Q,cap:re,fold:I,apron:D,slope:C,shelf:V,axilla:$,waist:ce,bindZ:X}of i){const ae=e[R],me=e[R+1],le=e[R+2],O=_===1?2:0,ie=t[O+1].bones[1].pos,ne=B(-.082,.073,le-ie.z-.56*(me-ie.y)),W=j*F*z*ne*B(.247,.082,le-ie.z),fe=z&&j?St(k[1](ae,le),k[3](ae,le)):0,ue=(T||w)&&q?St(k[0](ae,le),k[2](ae,le)):0,ze=K*L,ve=t[O+1].bones[2].pos,he=B(.045,-.079,le-ve.z);e[R]+=_*(F*N*z*.031-.018*W+.027*F*ze+.023*J*F*z),e[R]+=z*oe*(_*(.049-.012*T)+.014*u.motion.settle-e[R]),e[R+1]+=.044*W+(.158*z-.031*T)*Y-.02*N*L*F-ze*(.043+.223*he),e[R+1]+=S*P,e[R+2]-=S*H*.054,e[R+1]+=Q*(.055*z-.035*T)-L*te*he*(.145-.061*T),e[R+1]+=re*(.012*z-.012*T-(.048*z+.057*T)*C),e[R+2]-=re*.024*z*(1-C);const ge=I*L*(.85+.15*u.motion.settle*_);e[R]+=_*ge*(.038+.042*T),e[R+1]-=ge*(.074+.083*T);const de=ce*M;e[R+2]+=de*(X+.061-e[R+2]),e[R+1]+=de*B(-.277,-.427,X)*.43*(n.array[R+1]+t[O+1].bones[0].pos.y-e[R+1]);const{ahead:Se=0,lift:ye=0,release:Fe=0}=t[O].knead,De=St(ye,Fe);e[R+2]+=.65*(T+De*.22)*$*(X+.043+.114*Se-e[R+2]);const Ce=t[O^2].knead.lift||0,pe=St(ye,Ce*(1-F));e[R+1]+=pe*.063*D+.034*ye*V,e[R]-=.009*_*ye*V;const se=T*D*F;e[R]-=_*se*.023,e[R+2]-=se*.024,e[R+1]-=T*(Z*(.144-.08*u.sleep-.018*F)-(.022+.019*u.sleep)*ee),e[R+1]+=.044*se+.047*b*Z+.048*Se*V;const et=ue+.014*w+.032*se+(.048*Se+.052*ye)*V;if(e[R+1]+=z*j*St(0,fe+.012*T-e[R+1])+St(T,w)*q*St(0,et-e[R+1]),e[R+1]-=.038*T*j*B(-.155,.02,le)*B(.255,.013,le),e[R+1]+=.072*te*z*(1-L),e[R]+=_*.062*T*(1-T)*oe*B(-.181,-.262,n.array[R+1]),e[R+2]+=.018*W-.037*N*L-.04*ze,S&&X<.062){const Ie=e[R+1]-ve.y,Ue=e[R+2]-ve.z,Ve=_*(e[R]-ve.x),tt=1-a.getX(R/3),Le=S*tt*B(.062,-.128,X)*B(.052,.194,Ve),_e=B(-.177,.187,Ue),$e=Le*B(.079,.275,Ie)*B(.628,.332,Ie);e[R+2]+=$e*_e*.342*(ie.z-ve.z);const it=Le*B(-.087,.115,Ie)*B(.446,.124,Ie);e[R]-=_*it*(.019+.061*_e),e[R+1]-=it*(.114-.045*_e);const We=y[O/2]*tt*B(.021,-.154,X),Pe=We*B(.15,.21,Bo(n.array[R]))*B(-.449,-.365,X)*B(.021,.099,Ve)*B(.389,.111,Ie)*B(-.062,.068,Ie),Ke=B(.272,.05,Ue);e[R]+=_*Pe*(.021-.046*B(.092,.154,Ve)),e[R+1]-=Pe*(.029+.151*Ke),e[R+2]+=Pe*(.033-.065*Ke);const Ne=We*B(.077,.135,Ve)*B(.132,.265,Ie)*B(.547,.365,Ie)*B(.193,.039,Bo(e[R+2]-ie.z));e[R]+=_*Ne*.023,e[R+2]+=Ne*.026}}}}const{abs:cc,min:lc,max:Un,sqrt:Ys}=Math;function Lo(o,t,s){const n=lc(1,Un(0,(s-o)/(t-o)));return n*n*(3-2*n)}function Jn(o,t,s){const n=cc(o),e=.101*(Lo(.143,-.051,s)*Lo(-.363,-.163,s)*Lo(.151,.254,n))*Lo(.016,.233,t)*Lo(.815,.349,t),i=Lo(-.739,-.623,s)*Lo(-.296,-.443,s)*Lo(.262,.075,n),l=.885*Un(0,t),h=Un(0,.927*(s+.674)),d=.5*(l+h-Ys((l-h)*(l-h)+.018*l*h));return e-i*d*Lo(.834,.387,t)}function hc(o,t){const{position:s,normal:n,bindPoint:a,coatSite:e}=o.attributes,i=s.array,l=n.array,h=[];for(let d=0;d<s.count;d++)a.getZ(d)<.298&&e.getY(d)<.417&&h.push(d);return(d,r,c)=>{const f=Lo(.634,.997,d.sit);if(!f)return;const m=t.bones;let g=m[7].pos,p=g.x,v=g.y,u=g.z;for(let w=6;w>=0;w--){const{pos:b,m:z}=m[w],T=b.x-p,A=b.y-v,L=b.z-u;p=b.x,v=b.y,u=b.z;const S=A+f*(.014/18-A),y=T*T+L*L,k=Ys(Un(0,1+(A*A-S*S)/Un(y,1e-10)));b.set(g.x+k*T,g.y+S,g.z+k*L),z.elements[12]+=b.x-p,z.elements[13]+=b.y-v,z.elements[14]+=b.z-u,g=b}if(!r)return;const x=.001;for(let w=0;w<h.length;w++){const b=h[w],z=b*3,T=b*4,A=i[z],L=i[z+1]+.711,S=i[z+2];if(S>=.143||S<=-.739||L>=.834||L<=0)continue;const y=Jn(A,L,S);if(!y)continue;const k=f*(Jn(A+x,L,S)-y)/x,M=1+f*(Jn(A,L+x,S)-y)/x,R=f*(Jn(A,L,S+x)-y)/x;r[T+1]=i[z+1]+=f*y;const _=T+2*c;r[_+1]=k*r[_]+M*r[_+1]+R*r[_+2];const F=l[z+1]/M,P=l[z]-k*F,H=l[z+2]-R*F,Y=1/Ys(P*P+F*F+H*H+1e-20);r[T+c]=l[z]=P*Y,r[T+c+1]=l[z+1]=F*Y,r[T+c+2]=l[z+2]=H*Y}}}function fc(o,t){const{position:s,bindPoint:n,coatSite:a}=o.attributes,e=s.array,i=[[],[]],l=[],{min:h,max:d,abs:r,exp:c}=Math;function f(g,p,v){const u=h(1,d(0,(v-g)/(p-g)));return u*u*(3-2*u)}const m=(g,p)=>c(-(g*g)/(p*p));for(let g=0;g<s.count;g++){const p=n.getX(g),v=n.getY(g),u=n.getZ(g),x=r(p),w=f(-.415,-.266,u)*f(.022,-.117,u)*f(.063,.226,v);w&&l.push({k:3*g+1,drop:w*(.037*m(x-.153,.068)-.022*m(x,.117))});const b=f(.065,-.047,u)*f(.206,.078,v)*f(-.598,-.53,v)*(1-a.getX(g));if(!b)continue;const z=f(.103,.21,x),T=f(.172,.049,x),A=m(u+.038,.166)*m(v+.197,.117)*T,L=m(u+.286-.164*v,.143)*m(v+.08,.203)*z,S=m(u+.087-.062*v,.11)*m(v+.019,.205)*z,y=m(u+.179,.142)*m(v+.218,.119)*f(.025,.129,x),k=m(v+.341,.086)*f(-.455,-.284,u),M=m(v+.211,.134)*f(-.314,-.454,u)*f(.081,.14,x),R=m(v+.337,.067)*f(-.39,-.476,u),_=m(v+.427,.067)*f(-.413,-.528,u),F=m(v+.494,.066)*f(-.492,-.418,u),P=m(v+.494,.077)*(x-.143),H=1.34*p*m(p,.069)*f(.002,-.108,v)*f(-.342,-.186,v)*f(-.436,-.354,u)*f(-.116,-.229,u),Y=z*m(u+.335,.152)*m(v+.196,.133)*(f(-.271,-.124,v)-.5),N=m(v+.252,.129)*m(u+.443,.082)*m(x-.113,.073)*f(.018,.079,x)*(x-.103),j=m(u+.441,.084)*m(x-.106,.091)*m(v+.214,.117)*(v+.217);i[p>0?1:0].push({k:3*g,limb:b,popliteal:j,crease:Y,inward:N,inner:H,belly:A,muscle:L,fold:S,knee:y,shin:k,calf:M,tendon:R,heel:_,ankle:F,shaft:P})}return g=>{const p=f(.385,.941,g.sit),v=f(.46,.994,g.sit+g.lie),u=f(.267,.911,g.lie);if(u)for(const{k:x,drop:w}of l)e[x]-=u*w;for(let x=0;x<2;x++){const{side:w,bones:b}=t[x*2+1],[z,T,A,L]=b,S=f(.059,.246,A.pos.y-L.pos.y),y=f(.089,.004,L.pos.y-L.p.y),k=f(-.1,.219,T.pos.z-z.pos.z),M=z.pos.y-A.pos.y,R=f(.636,.43,M),_=f(.17,.497,M)*(1-v),F=f(.49,.363,M)*f(.267,.063,z.pos.z-A.pos.z)*(1-v),P=_+.54*p,H=u*.111,Y=.84*R;for(const{k:N,limb:j,popliteal:Z,crease:ee,inward:q,inner:K,belly:J,muscle:oe,fold:te,knee:Q,shin:re,calf:I,tendon:D,heel:C,ankle:V,shaft:$}of i[x]){const ce=j*_,X=j*S,ae=j*P,O=j*p*f(.095,.186,w*e[N])*f(-.61,-.443,e[N+1])*f(-.075,-.336,e[N+1])*f(-.306,-.047,e[N+2])*f(.2,-.053,e[N+2]);e[N]+=ce*K+w*(.035*O+ae*(.005*(1+R)*oe-.019*te+.009*Q)+X*(Y*q+.006*I-.075*$)),e[N+1]+=.38*j*F*Z+.018*O+ce*(.027*J-.023*Q-.014*oe)+X*(.012*re+.006*C)+j*H*ee,e[N+2]+=ce*((.041-.015*k)*Q+.006*J-.008*re)+.072*O+X*((.015+.006*k)*C-.005*I+.018*D+(.003+.004*y)*V)}}}}function ke(o,t,s){const n=Math.max(0,Math.min(1,(s-o)/(t-o)));return n*n*(3-2*n)}const ja=o=>ke(.116,.01,o.pos.y-o.p.y);function dc(o,t){const{bindPoint:s,position:n}=o.attributes,a=n.array,e=[],i=[[],[]],l=[[],[]];for(let h=0;h<s.count;h++){const d=s.getX(h),r=s.getY(h),c=s.getZ(h),f=Math.abs(d),m=ke(.019,.312,c)*ke(.664,.391,c)*ke(.06,.315,r)*ke(.47,.369,r),p=ke(-.136,.217,r)*ke(.436,.201,r)*ke(.117,.431,c)*ke(.82,.596,c)*ke(.055,.221,f),v=ke(.569,.724,c)*ke(.846,.773,c)*ke(-.101,.019,r)*ke(.31,.149,r);m+p+v>.001&&e.push({k:3*h,back:m,capeSide:p,breast:v,side:d<0?-1:1});const u=ke(.014,.057,f)*ke(.156,.094,f)*ke(.321,.444,c)*ke(.618,.528,c)*ke(-.097,-.213,r)*ke(-.512,-.361,r),x=ke(-.035,.257,c)*ke(.893,.685,c)*ke(.406,.173,r)*ke(-.375,-.163,r);if(x||u){const S=ke(-.302,-.114,r)*ke(.214,.055,r),y=ke(.478,.661,c)*ke(.202,.008,f),k=f-.12-.206*r,M=ke(.46,.633,c)*ke(.124,.009,Math.abs(k))*S,R=ke(.328,.545,c)*ke(.085,.199,f)*S,_=ke(-.105,.126,r)*ke(.668,.475,c)*ke(.016,.153,f),F=c+.376*r-.454,P=ke(.194,.024,f),H=ke(.108,.221,f)*ke(.235,.456,c)*ke(.683,.568,c);l[d>0?1:0].push({k:3*h,slide:u,w:x,x:d,y:r,sternum:y,groove:M,deltoid:R,blade:_,rail:F,h:S,medial:P,lateral:H})}if(r>.11||r<-.478||c<.162||c>.732)continue;const w=ke(.091,.202,f),b=w*ke(.064,-.118,r)*ke(-.35,-.215,r)*ke(.216,.392,c)*ke(.674,.546,c),z=ke(-.072,-.215,r)*ke(-.435,-.254,r)*ke(.263,.398,c)*ke(.579,.469,c),T=ke(.026,.089,f)*ke(.166,.109,f)*ke(-.101,-.188,r)*ke(-.303,-.239,r)*ke(.198,.303,c)*ke(.405,.334,c),A=ke(.026,.089,f)*ke(.151,.112,f)*ke(-.101,-.188,r)*ke(-.303,-.239,r)*ke(.198,.303,c)*ke(.389,.337,c),L=ke(.05,-.124,r)*ke(-.3,-.19,r)*ke(.338,.564,c)*ke(.732,.604,c);b+z+L+T+A>0&&i[d>0?1:0].push({k:3*h,edge:b,elbow:z,outer:z*w,underarm:T,sling:A,keel:L,center:L*ke(.133,.012,f)})}return h=>{const d=ke(.064,.49,h.lie)*ke(1,.795,h.lie),r=ke(.034,.599,h.crouch)*ke(.65,.058,h.lie+h.stretch),c=ke(.775,.127,h.lie)*ke(.453,.042,h.stretch+h.motion.waking);if(c+d+r<=0)return;const f=ke(.16,.98,h.sit)*c;if(f)for(const{k:m,back:g,capeSide:p,breast:v,side:u}of e){const x=u*h.motion.seatLoad,w=.019*g+.011*p;a[m]-=u*f*p*(.016-.002*x),a[m+1]-=f*(w+.006*v+.011*p*x),a[m+2]+=f*(.038*g+.019*v+.013*p)}for(let m=0;m<2;m++){const{side:g,foot:p,bones:v}=t[2*m],u=ja(p),x=u-ja(t[2-2*m].foot),w=ke(.67,.362,v[0].pos.distanceTo(v[2].pos)),b=ke(.039,.127,g*(v[1].pos.x-v[2].pos.x)),z=r*(.29+.71*w);if(c){const T=v[0].pos,A=v[1].pos,L=v[2].pos,S=t[2-2*m].bones[0].pos,y=2*ke(-.298,.298,.86*(T.z-S.z)+.35*(L.z-T.z)+.42*(A.z-T.z+.14))-1,k=ke(-.012,.092,A.y-L.y-.16)*u,M=ke(.59,.31,T.y-L.y)*ke(.176,.29,T.z-A.z),R=g*x*(.035-.012*h.walk),_=ke(.029,.771,h.crouch+.66*d),F=_*ke(.367,.152,A.y-L.y)*ke(.108,.258,L.z-A.z);for(const{k:P,slide:H,w:Y,x:N,y:j,sternum:Z,groove:ee,deltoid:q,blade:K,rail:J,h:oe,medial:te,lateral:Q}of l[m]){const re=c*F*H*(ke(-.205,-.381,j)-.06);a[P]-=g*.004*re,a[P+1]-=.043*re,a[P+2]+=.053*re;const I=Y*c,D=M*Q,C=K*ke(.163,.005,Math.abs(J-.071*y)),V=.053*y-.012*x,$=_*(.021+.021*k);a[P]+=I*(R*(.53+.47*te)+g*(.018*D+C*(.018+.012*u)-.009*ee-.014*q*_)),a[P+1]+=I*(-R*N*.76+C*(.035*k+.015*u)+q*(.043*y-.017*x)*(1-D)+D*.053*(2*ke(-.168,.136,j)-1)+Z*($*oe-.013*_)),a[P+2]+=I*(V*(.68*K+q)*(1-D)-(.056*_+.019)*Z*oe-(.026+.024*_+.013*x)*ee+.021*_*q)}}for(const{k:T,edge:A,elbow:L,outer:S,underarm:y,sling:k,keel:M,center:R}of i[m]){const _=ke(.39,.539,a[T+2]),F=ke(.21,.94,h.sit)*c*k;a[T+2]-=F*(.038+.028*Math.abs(h.motion.seatLoad)+.016*h.motion.offerChin),a[T]-=g*.019*F,a[T]-=g*(d*(.022*A+.008*S-.013*x*M)+z*(.031*A+.007*b*S)),a[T+1]+=d*((.056+.013*(1-u))*A+.05*M-.072*R)+z*(.021*A+.011*S)+.026*M*r,a[T+2]+=d*(-.017*y+.007*R+.033*S*(1-_)-.032*_*(M+.41*A))+z*((.026*L+.018*S)*(1-_)-.016*_*A)}}}}function uc(o,t,s,n,a,e,i){const l=[],h=(z,T)=>l.push([z.pos,T]);h(t,.207),h(a,.245),h(n,.244),h(s,.241);for(const z of e)h(z.bones[1],z.fore?.093:.138),h(z.bones[2],.058),h(z.foot,.084);for(let z=4;z<i.bones.length;z+=3)h(i.bones[z],.068);const{position:d,normal:r}=o.attributes,c=d.count,f=new Yt(new Float32Array(c),1).setUsage(Oi);o.setAttribute("skyAccess",f);const m=d.array,g=r.array,p=new Map,v=o.attributes.bindPoint.array;for(let z=0;z<c;z++){const T=z*3,A=[0,1,2].map(L=>Math.floor(v[T+L]*7)).join();p.has(A)||p.set(A,[]),p.get(A).push(z)}const u=new Int32Array(c),x=new Int32Array(p.size);let w=0,b=0;for(const z of p.values())u.set(z,b),x[w++]=b+=z.length;return z=>{const T=f.array;T.fill(0);for(let A=0,L=0;A<x.length;A++){const S=x[A];let y=1/0,k=1/0,M=1/0,R=-1/0,_=-1/0,F=-1/0;for(let P=L;P<S;P++){const H=u[P]*3,Y=m[H],N=m[H+1],j=m[H+2];y=Math.min(y,Y),k=Math.min(k,N),M=Math.min(M,j),R=Math.max(R,Y),_=Math.max(_,N),F=Math.max(F,j)}for(let P=0;P<l.length;P++){const H=l[P],{x:Y,y:N,z:j}=H[0],Z=H[1],ee=Z*Z,q=ee*14,K=Z*.35,J=Math.max(0,y-Y,Y-R),oe=Math.max(0,k-N,N-_),te=Math.max(0,M-j,j-F);if(!(J*J+oe*oe+te*te>=q))for(let Q=L;Q<S;Q++){const re=u[Q],I=re*3,D=Y-m[I],C=N-m[I+1],V=j-m[I+2],$=D*D+C*C+V*V;if($>=q)continue;const ce=g[I]*D+g[I+1]*C+g[I+2]*V+K;if(ce<=0)continue;const X=Math.max($,.66*ee),ae=Math.max(0,Math.min(1,ee/X)-1/14);T[re]+=ae*Math.min(1,ce/Math.sqrt(X))}}L=S}for(let A=0;A<c;A++)z[A*4+3]=f.array[A]=.137+.863*Math.exp(-1.46*f.array[A]);f.needsUpdate=!0}}function No(o){const t=Math.max(0,1-o*o);return t*t}function pc(o){for(let t=0;t<o.length;t+=3){const s=o[t],n=Math.abs(s),a=o[t+1],e=o[t+2];if(a<.231||a>.423||e<.665||n>.202)continue;const i=No((n-.063)/.057)*No((a-.364)/.036)*No((e-.951)/.092),l=No((n-.125)/.077)*No((a-.336)/.085)*No((e-.83)/.165),h=No(n/.078)*No((a-.295)/.031)*No((e-.924)/.112);o[t]+=Math.sign(s)*(.004*i+.009*l+.053*n*h),o[t+1]-=.0015*i+.009*l+.0065*h,o[t+2]+=.014*i+.01*l+.0115*h}}function go(o,t,s){const n=Math.max(0,Math.min(1,(s-o)/(t-o)));return n*n*(3-2*n)}function Da(o){let t,s,n,a;function e(i){const l=go(.16,.97,Math.min(1,(i.lie||0)+.68*(i.sit||0)));if(l!==a){for(let h=0;h<n.length;h+=5){const d=n[h];t[d]=n[h+1]+n[h+3]*l,t[d+1]=n[h+2]+n[h+4]*l}a=l}return t}return i=>{const{age:l=5,build:h=0,maddie:d=!1}=i;if(!d&&!h&&l===5)return o;if(s?.age===l&&s.build===h&&s.maddie===d)return d?e(i):t;s={age:l,build:h,maddie:d},a=void 0;const r=d?[]:null;t??=new Float32Array(o.length);const c=go(2.3,.5,l),f=go(7,14,l);for(let m=0;m<o.length;m+=3){const g=o[m],p=o[m+1],v=o[m+2],u=go(-.55,-.34,v)*go(.715,.398,v)*go(-.39,-.123,p)*go(.457,.247,p),x=go(.479,.132,Math.abs(v+.041)),w=go(.293,.055,p),b=go(.072,-.229,p)*x,z=(.148+.148*x)*h-.051*f+.031*c;if(t[m]=g*(1+u*z*(.76+.24*w)),t[m+1]=p+u*(.026*h*(1-w)-b*(.079*h+.036*f+.019*c)),t[m+2]=v,d&&u>0){const T=go(.25,-.24,v),A=go(.11,.47,v),L=u*(.75+.25*w);t[m]+=L*g*(.063+.049*T+.012*A),t[m+1]+=u*(.018*(1-w)-.027*b),r.push(m,t[m],t[m+1],g*L*(.084+.11*T+.045*A),u*(.061*(1-w)+.028*T-.012*b))}}return d?(pc(t),n=new Float32Array(r),e(i)):t}}function qt(o,t,s){const n=Math.max(0,Math.min(1,(s-o)/(t-o)));return n*n*(3-2*n)}function mc({phase:o,u:t,rise:s,span:n,lip:a=.5,pressure:e=1,soft:i=0,transfer:l=!1}){const h=t+(o==="load"?-1:o==="land"?1:0),d=(P,H,Y,N)=>qt(P,H,h)*qt(N,Y,h),r=qt(-.6,1.5,s),c=.72+.28*qt(.7,3,Math.hypot(n,s)),f=l?qt(1.2,.1,Math.abs(s)):0,m=d(-1,-.51,1.15,2),g=.06*d(-.41,-.01,.035,.218),p=e*d(.74,1.16,1.16,1.75),v=.016*e*d(1.42,1.75,1.75,2),u=d(-1,-.42,-.42,0)*c*(.72+.28*e),x=d(-.36,.025,.11,.5)*r,w=d(-.24,.2,.43,.92),b=d(.02,.31,.55,.96)*(1-r),z=d(.48,.86,1,1.42),T=d(1,1.29,1.29,1.91)*(1.1-.24*r)*c*e,A=d(1.13,1.49,1.49,2)*c*e,L=d(.21,.56,.71,1.28),S=d(0,.2,.23,.56),y=-.211*u+.032*x+(.033+.037*r)*S+.11*L+.075*b+.109*z-.16*A+.56*v,k=-.163*u+.217*x+.099*w-.132*b-.017*z-.149*T+v,M=.052*u-.035*x+.06*L+.056*T,R=Math.atan2(y-k,.946),_=-.124*u+g+.043*w+.081*p,F=.236*(y-k)**2+.041*L;return{focus:m,hipY:y,chestY:k,pitch:R,arch:M,hipZ:_+F,chestZ:_-F,gaze:-.245*x+.27*b+.18*z+.073*T+.26*(1-r)*u,headY:k-.054*u-.042*b+.078*T,headZ:_-F+.075*w+.084*b+.043*z,tail:.17-.43*x-.35*w+.42*b+.36*z+.21*T+.5*qt(-2.2,-3.45,s)*d(.17,.51,.99,1.52),curl:.66*u+.39*x-.48*z-.62*T,pad(P,H){const Y=H>0?.048:0;if(P){const ee=r*qt(.57,.31,a-.88/n),q=d(-.34+Y,.04,.34+.16*r,.86+Y),K=d(-.2+.4*ee,.28+.24*ee,.61,.952+Y),J=d(-.33+Y,-.045,.01+.13*ee,.32+.12*ee);return{y:(.229+.175*r-.064*f)*q+.043*J,z:(.328+.052*f+H*.032)*K+.05*J,roll:.55*J-.164*K}}const N=1.29+.081*i+Y,j=d(.21+Y,.57,.74,N);return{y:.225*d(0,.185,.48,N)+.118*j,z:-.25*S+.17*j,roll:.65*S+.31*j}}}}function gc(o){const{u:t,intensity:s}=o.defense,n=qt(0,.12,t)*qt(.91,.41,t)*(.45+.55*s),a=qt(.47,.025,o.sit+o.lie+o.walk+o.stretch+o.motion.waking+o.crouch),e=qt(0,.22,t)*qt(.98,.48,t)*a,i=qt(.5,.84,s),l=qt(.09,.36,t)*qt(.87,.47,t)*a*i,h=qt(.03,.16,t)*qt(.32,.16,t)*a*i,d=e*(.68+.32*s)*(1-.83*i),r=-.99*l,c=.067*d-.077*h-.045*l,f=-.078*l-.041*h,m=c-.946*Math.sin(r)-.051*d,g=f+.946*(Math.cos(r)-1)-.059*d;return{focus:n,brace:e,fold:.76*n,hipY:c,chestY:m,hipZ:f,chestZ:g,pitch:r,arch:.21*d+.06*l,hipPitch:-.24*d-.59*l,chestPitch:.24*d-1.04*l,headY:m-.113*d+.027*l+.029*n,headZ:g-.046*d-.125*l-.019*n,gaze:.12+.19*l,tail:.94-.74*l,curl:-.76,pad(p,v){if(p)return{y:m*l+(.196+.042*v)*l+.93*l*(1-l),z:g+.355*l+.059*v*l+.059*d+.041*h,roll:.42*l}}}}function yc(o){const t=o.defense;if(!t.kind)return gc(o);const{kind:s,side:n,intensity:a,flinch:e,response:i,rear:l}=t,h=Math.max(0,1-o.sit-o.lie),d=e*(.25+.75*a),r=(s==="arch"||s==="warn"?i:0)*h,f=(s==="sniff"?i:0)*(.6+.4*Math.cos(t.u*29)),m=r*(s==="arch"?1:.64),g=(l?.054:-.068)*d,p=.064*d+.036*r-.041*f,v=g-.066*r+.078*f;return{focus:0,gaze:0,pitch:0,tail:0,curl:0,sideStep:-n*.043*d*h,hipY:.064*m+.035*d*h,hipZ:g*.67,chestY:p,chestZ:v,arch:.135*m+.064*d*h,hipPitch:-.139*m,chestPitch:.13*m,headY:p+.035*d-.062*f+.036*r,headZ:v-.046*d+.038*f}}function xc({u:o,side:t}){const s=(f,m)=>{const g=Math.min(1,Math.max(0,(o-f)/(m-f)));return g*g*(3-2*g)},n=(f,m,g,p)=>s(f,m)*s(p,g),a=n(0,.12,.12,.24),e=n(.69,.84,.84,1),i=n(.18,.455,.48,.77),l=n(.125,.45,.51,.72),h=n(0,.225,.72,1),d=.19*t*i,r=.196*i-.105*a-.069*e,c=.154*l-.12*a-.086*e;return{focus:h,hipY:r,chestY:c,sideStep:d,arch:.136*h,hipPitch:-.24*i,chestPitch:.27*i,pitch:r-c,headY:c-.049*i,headZ:-.076*h,gaze:.097,fold:.43*h,tail:1.35,curl:-.64,pad(f,m){const g=(f?0:.058)+(m===t?0:.033),p=n(.163+g,.414+g,.454+g,.717+g);return{x:(.173*t+.044*m)*p,y:(f?.24:.266)*p,z:(f?.045:-.05)*p,roll:(f?.42:.22)*p}}}}function wc(o,t){const{hub:s}=t.meet.press;if(!s)return;const n=t.scale,a=Math.cos(t.heading),e=Math.sin(t.heading),i=s.x/n-t.pos.x,l=s.z/n-t.pos.z,h=i*a-l*e,d=s.y/n-.727,r=i*e+l*a,c=.018/n,f=.545/n,m=f+.044+c;for(let g=0;g<o.length;g+=3){if(o[g+1]<-.411||o[g+1]>.31||o[g]*h<=0)continue;const p=o[g]-h,v=o[g+1]-d,u=o[g+2]-r,x=p*p+v*v+u*u;if(x>=m*m)continue;const w=f+.013+.029*Math.min(1,Math.max(0,.33-2.8*o[g+2])),b=w+c;if(x>=b*b)continue;const z=Math.sqrt(x),T=(w+c*c/(c+b-z)-z)/z;o[g]+=p*T,o[g+1]+=v*T,o[g+2]+=u*T}}const{sin:Fs,PI:Ps,min:Mi,max:vc}=Math;function Eo(o,t,s){const n=Mi(1,vc(0,(s-o)/(t-o)));return n*n*(3-2*n)}function bc(o,t){const s=o*t,n=Math.floor(s),a=s-n,e=Eo(.01,.31,a)*Eo(.55,.35,a),i=Eo(.44,.55,a)*Eo(.93,.73,a),l=Eo(.54,.83,a);return{i:n,lift:e,press:i,pull:l,t:a,progress:Mi(1,(n+l)/t)}}function kc(o){const{stage:t,u:s,strokes:n,side:a}=o.litter,e=(L,S,y,k)=>Eo(L,S,s)*Eo(k,y,s),i=t==="sniff"?e(0,.31,.76,1):0,l=t==="dig"||t==="cover",{i:h,lift:d,press:r,pull:c,t:f}=bc(s,n),m=l?e(0,.11,.87,1):0,g=a*(h%2?-1:1),p=t==="squat"?e(0,.24,.78,1):0,v=t==="squat"?e(.28,.48,.54,.69):0,u=t==="shake"?e(.02,.27,.69,.98):0,x=i*Fs(s*Ps*6),w=m*(.084*d-.058*c*Eo(1,.83,f)),b=.021*i+.049*m-.275*p-.02*v,z=-.343*i-.214*m-.05*r*m-.081*p-.027*u,T=Math.atan2(b-z,.946);return{focus:i+m+p+u,hipY:b,chestY:z,pitch:T,hipPitch:T-.183*p,chestPitch:T+.13*p,arch:.119*p+.031*v+.038*i+.064*m,hipZ:.105*p+.36*w,chestZ:.043*i+.071*m+w-.014*p,headY:z-.389*i-.032*x-.177*m+.065*p-.029*v,headZ:.038*i+.066*m+.75*w-.05*p,gaze:.16+.83*i+.42*m+.056*x+.068*r*m-.14*p,tail:.63+.72*p+.17*v+.16*m+.65*u,curl:.14-.91*p+.18*v+.44*i-.94*u+.13*m*Fs(f*2*Ps),fold:.22*v+.11*m,pad(L,S){if(!L)return{y:0,z:(.156-.038*S)*p};if(t==="shake"&&S===a){const M=Fs(Ps*s*8);return{y:u*(.159+.033*M),z:u*(.093+.066*M),roll:u*(.3-.42*M)}}if(!l||S!==g)return;const y=Eo(.1,.43,f)-c,k=c*Eo(1,.84,f);return{y:.198*d-.028*r+.049*k,z:.318*y-.132*k,roll:.62*d-.19*y+.37*k}}}}const{min:En,max:uo,sqrt:es,sin:Gs,cos:ms,abs:jn}=Math,An=2.53;function Mc(o,t,s,n){const a=o.brain.s,e=a.pos,i=o.visit?.seat,l=o.visit?.jump?.from,h=[ms(a.heading),Gs(a.heading)];for(const r of n){if(r.x0-e.x>An||e.x-r.x1>An||r.z0-e.z>An||e.z-r.z1>An)continue;const c=i?.o===r?i:l?.o===r?l:null,f=(c&&(a.leap||a.elevation)?c.y:r.height??20)-(a.elevation||0);f>.08&&h.push(r.x0-e.x,r.z0-e.z,r.x1-e.x,r.z1-e.z,f,0)}function d(r,c,f){const m=r.x-e.x,g=r.z-e.z;m*m+g*g<(An+c)**2&&h.push(m,g,m,g,f,c)}a.elevation||(d(s,.54,1.35),s.cleaner&&i?.kind!=="cleaner"&&d(s.cleaner,.69,.32));for(const r of t){if(r===o||jn(r.brain.s.elevation-a.elevation)>1.55)continue;const{pos:c,heading:f}=r.brain.s;if(jn(c.x-e.x)>3.73||jn(c.z-e.z)>3.73)continue;const m=.4*Gs(f),g=.4*ms(f);d({x:c.x-m,z:c.z-g},.42,1.24),d({x:c.x+m,z:c.z+g},.43,1.44)}return h.length>2?h:null}function zc(o,t,s,n){const a=o.tailBounds,e=a[0],i=a[1],l=e*t.x+i*t.z,h=e*t.z-i*t.x;let d=e*s.x+i*s.z,r=e*s.z-i*s.x,c=!1;for(let f=2;f<a.length;f+=6){const m=t.y+.727-a[f+4]-.085;if(m>.31)continue;const g=l-En(a[f+2],uo(a[f],l)),p=h-En(a[f+3],uo(a[f+1],h)),v=a[f+5]+.098,u=g*g+p*p;if(u>=(v+.31)**2||u<1e-10)continue;const x=es(u),w=g/x,b=p/x,z=uo(0,x-v,m),T=-(d*w+r*b),A=En(z/n,es(z/.31));if(T<=A)continue;const L=r*w-d*b,S=es(uo(0,1-A*A)),y=(T**2-A**2)*(.82-.65*o.sit)**2,k=En(S,s.y+(S-s.y)*y/(y+L**2)),M=(L<0?-1:1)*es(uo(0,S*S-k*k));d=-w*A-b*M,r=-b*A+w*M,s.y=k,c=!0}c&&(s.x=d*e-r*i,s.z=r*e+d*i)}const Fn=o=>En(1,uo(0,o));function Oo(o,t,s){const n=Fn((s-o)/(t-o));return n*n*(3-2*n)}function bl(o,t,s,n,a){const e=o.brain.s,i=e.time,l=o.mood,h=e.traits;e.tailBounds=Mc(o,t,s,n);const d=o.tailBeat??={at:-9,next:0,side:ms(l.phase)>0?1:-1,strength:0,alert:!1,handled:!1,interest:0,lift:0,low:0,angry:!1},r=e.deckTuck||0,c=(1-Oo(.28,.91,e.sleep))*(1-r),f=e.hunt?.wind||0,m=Oo(1.6,3.5,e.step)*e.walk,g=uo(l.tension,.82*l.grudge,o.path?.reason==="retreat"?.74:0,-(e.meet?.tail||0)*2.4),p=e.defense,v=p&&(p.kind==="arch"||p.kind==="warn"),u=p?p.intensity*(p.kind?uo((p.rear?.86:.62)*p.flinch,v?p.response:0):1):0,x=uo(e.annoy,l.irritation,.85*(e.meet?.fold||0)),w=Oo(.24,.76,g)*(1-.2*h.confidence),b=o.summonedUntil>i||o.visit?.seat?.kind==="rub"||e.meet?.rub,z=uo(e.pleasure,.85*e.purr,e.lift,e.rubLift||0),T=Fn(uo(e.attention,e.motion.inspect,o.gardenUntil>i?1:0))*(.56+.44*h.curiosity),A=uo(+!!b,.94*z,Fn((e.meet?.tail||0)*1.46)),L=c*A*(1-w)*(1-Oo(.14,.58,x))*(1-m),S=p&&!d.alert,y=!!e.contact&&e.zone==="tail";(S||y&&!d.handled&&i>d.at+.63||x>.24&&(!d.angry||i>=d.next))&&(d.at=i,d.strength=S?.23+.56*p.intensity+.2*(p.rear?1:0):uo(y?.72:0,Oo(.08,.8,x)),d.next=i+1.18+1.86*h.patience+.26*ms(l.phase+i),d.side=S&&p.side?-p.side:-d.side),d.angry=x>.17,d.alert=!!p,d.handled=y;const k=(i-d.at)*(.88+.24*h.activity),M=d.side*c*((v?.65*p.response:0)+d.strength*(Oo(0,.14,k)*Oo(.46,.19,k)-.72*Oo(.2,.46,k)*Oo(.91,.5,k))),R=(P,H,Y)=>P+(H-P)*(1-Math.exp(-a*Y));d.lift=R(d.lift,L,L>d.lift?6.2:3.7),d.low=R(d.low,w,4.2),d.interest=R(d.interest,T*c,5.2);const _=(e.motion.tip*(.55+.49*h.activity)+(e.strikeSide||0)*(.85*f-.53*(e.hunt?.stroke||0))+(e.meet?.flick||0))*c,F=Fn(d.interest+.4*e.alert)*(1-d.low);e.tailCue={high:d.lift,low:d.low,lash:M,flick:_,alarm:u,flight:m,carry:.07+.19*h.confidence+.23*F+.07*e.walk,curl:c*Fn(.61*jn(_)+.82*jn(M)+.37*F+.71*d.lift+.5*f),side:Gs(l.phase)*(.24+.19*h.curiosity)}}const{min:Tc,max:Ac}=Math;function zi(o,t){const s=o.attributes.position.count,n=o.attributes.position.array;let a=o.index.array;const e=Array.from(n),i=[];for(let d=0;d<2;d++){let m=function(p,v){const u=p*3,x=v*3;if(!t(e,u,x,d))return 0;const w=Tc(p,v)*f+Ac(p,v);if(c.has(w))return c.get(w);const b=e.length/3;c.set(w,b),i.push(p,v);for(let z=0;z<3;z++)e.push(.5*(e[u+z]+e[x+z]));return b},g=function(p,v,u,x,w){w?r.push(p,x,u,x,w,u,x,v,w):r.push(p,x,u,x,v,u)};const r=[],c=new Map,f=e.length/3;for(let p=0;p<a.length;p+=3){const v=a[p],u=a[p+1],x=a[p+2],w=m(v,u),b=m(u,x),z=m(x,v);w&&b&&z?r.push(v,w,z,w,u,b,z,b,x,w,b,z):w&&!z?g(v,u,x,w,b):b&&!w?g(u,x,v,b,z):z&&!b?g(x,v,u,z,w):r.push(v,u,x)}a=r}const l=e.length/3;function h(d,r){for(let c=0;c<i.length;c+=2){const f=r*i[c],m=r*i[c+1],g=(s+c/2)*r;for(let p=0;p<r;p++)d[g+p]=.5*(d[f+p]+d[m+p])}}for(const[d,r]of Object.entries(o.attributes)){const c=r.itemSize,f=new Float32Array(l*c);f.set(r.array),h(f,c),o.setAttribute(d,new xs(f,c))}return o.setIndex(a),d=>{const r=new Uint8Array(l);return r.set(d),h(r,1),r}}const{abs:Vo,exp:Sc,min:Ti,max:$s}=Math;function bo(o,t,s){const n=Ti(1,$s(0,(s-o)/(t-o)));return n*n*(3-2*n)}const Ai=o=>o-(o>0?.537:-.405);function Rc(o,t,s,n){const a=.5*(o[t+1]+o[s+1]);if(a>-.584||Ai(.5*(o[t+2]+o[s+2]))<.022||Vo(o[t]-o[s])<.004&&Vo(o[t+1]-o[s+1])<.009&&Vo(o[t+2]-o[s+2])<.009)return!1;if(n){const e=Vo(.5*(o[t]+o[s]));if(a<-.707||Vo(e-(o[t+2]>0?.136:.145))>.054||Vo(o[t]-o[s])<.0048)return!1}return!0}function Lc(o){const t=zi(o,Rc),{position:s,normal:n}=o.attributes,a=[[],[],[],[]];for(let l=0;l<s.count;l++){const h=s.getX(l),d=s.getY(l),r=s.getZ(l),c=Ai(r),f=r>0,m=Math.sign(h),g=bo(.009,.072,c)*bo(-.581,-.644,d);if(!g)continue;const p=bo(.028,.094,c),v=(Vo(h)-(f?.136:.145)+.0025*p)/(.0285+.009*p),u=v-Ti(1,$s(-1,Math.round(v))),x=Sc(-36*u*u),w=(1-x)*bo(2.06,1.53,Vo(v)),b=bo(1.51,.68,Vo(v+.09)),z=.9-.12*v,T=bo(-.661,-.617,d)*bo(.102,.06,c),A=bo(-.69,-.628,d),L=bo(-.672,-.709,d),S={i:l,weight:g,crease:x,dome:w,top:A,bias:z,x:m*(v-.096*Math.sin(2*Math.PI*v)),y:(.003*w*z-.007*x-.009*p)*A+.003*L*x+.003*w*T,z:(.005*w*z+.011*b-.006*x)*(.34+.66*p),tilt:-m*u*x*4.4,curl:(.72+b*.28)*p,roll:p*(.5*b-.21*v)};a[(h>0?2:0)+(f?0:1)].push(S)}function e(l){const h=t(l);for(const d of a)for(const r of d)h[r.i]*=1-.47*r.crease*r.weight;return h}function i(l,h,d,r){const c=s.array,f=n.array;for(let m=0;m<4;m++){const g=h[m],p=g.foot,v=p.m.elements,u=bo(.067,.002,p.pos.y-p.p.y),x=l.motion.paws[m].extend*u,w=u*(1-u)*4,b=u*(g.fore?1-l.lie*.51:1-.58*(l.sit+l.lie)),z=g.fore?l.motion.seatLoad*g.side*l.sit*u:0,T=.0022*b+.008*x-.004*(1-u)+.0024*z,A=g.fore?l.lie*bo(-.17,-.62,g.side*v[8])*(1-l.sleep):0,L=.38*A*g.side,S=Math.cos(L)-1,y=Math.sin(L),{reach:k,press:M,curl:R}=g.knead;for(const _ of a[m]){const F=_.i,P=F*3,H=F*4,Y=_.weight,N=A*_.top*(.018*_.dome-.004*_.crease),j=Y*_.x*(T+.003*A+.008*k+.004*M-.004*R),Z=Y*(_.y+N-.011*(1-u)*_.curl-.006*b-.0021*z+.002*x*_.dome-.013*w*_.roll+(.013*k-.018*R)*_.curl-.006*M),ee=Y*(_.z-.008*(1-u)*_.curl+.005*x*_.dome+(.019*k+.009*M-.026*R)*_.curl*_.bias),q=c[P]-p.pos.x,K=c[P+2]-p.pos.z;d[H]=c[P]+=v[0]*j+v[4]*Z+v[8]*ee+Y*(S*q+y*K),d[H+1]=c[P+1]=$s(-.714,c[P+1]+v[1]*j+v[5]*Z+v[9]*ee),d[H+2]=c[P+2]+=v[2]*j+v[6]*Z+v[10]*ee+Y*(S*K-y*q);const J=_.tilt*Y,oe=f[P]+v[0]*J+Y*(S*f[P]+y*f[P+2]),te=f[P+1]+v[1]*J,Q=f[P+2]+v[2]*J+Y*(S*f[P+2]-y*f[P]),re=1/Math.sqrt(oe*oe+te*te+Q*Q+1e-14);d[H+r]=f[P]=oe*re,d[H+r+1]=f[P+1]=te*re,d[H+r+2]=f[P+2]=Q*re}}}return{toeOcclusion:e,articulate:i}}const{abs:Ft,exp:_c,max:Ec,min:Fc,sign:Pc}=Math;function U(o,t,s){const n=Ec(0,Fc(1,(s-o)/(t-o)));return n*n*(3-2*n)}const G=(o,t)=>_c(-((o/t)**2));function Ic(o,t,s){const n=Ft(o),a=G(n-.018,.013)*G(t-.39,.01),e=.378+.009*U(.004,.022,n),i=G(t-e,.009)*G(n,.033),l=G(t-.387-.23*n,.0064)*G(n-.02,.018),h=t-.379-.496*(n-.014)+.003*G(n-.014,.003),d=G(n-.015,.0063)*G(t-.38,.0054),r=G(h,.0019)*U(.009,.014,n)*U(.032,.021,n),c=G(n,.0019+.001*U(.35,.396,t))*G(t-.364,.028),f=G(t-.413,.019)*G(o,.041),m=G(t-.382,.013)*G(n,.014),g=G(t-.371,.007)*G(n-.014,.007),p=.976-.018*(o/.032)**2+.0042*i+.0032*l+.0013*a-.0026*c+.0059*m-.0041*g,v=U(.037,.025,n)*U(.352,.374,t)*U(.417,.397,t);return s+(p-s)*v-.0075*f-.007*d-.0039*r}function Cc(o){for(let t=0;t<o.count;t++){const s=o.getX(t),n=o.getY(t),a=o.getZ(t);if(n<.22||a<.42)continue;const e=Ft(s),i=Pc(s),l=U(.076,.18,e)*U(.488,.71,a),h=G(n-.414+.21*(a-.795),.057),d=G(n-.503,.071)*G(a-.761,.126),r=G(n-.364,.068)*G(a-.728,.103),c=G(n-.328,.046)*G(a-.708,.103),f=G(n-.544,.043)*G(a-.715,.094),m=l*(.014*h+.016*d+.015*r-.003*c+.001*f),g=G(e-.075,.074)*G(n-.522-.045*e,.034)*U(.704,.84,a),p=G(e,.041)*G(n-.481,.047)*U(.787,.854,a),v=G(e,.029)*G(n-.441,.031)*U(.814,.917,a),u=G(e-.052,.033)*G(n-.366,.029)*U(.86,.923,a),x=G(n-.401+.19*(e-.082),.017)*G(e-.093,.045)*U(.784,.881,a),w=G(n-.31,.032)*U(.108,.034,e)*U(.79,.91,a),b=G(n-.333+.117*e,.008)*G(e-.045,.047)*U(.86,.916,a),z=U(.572,.726,n)*U(.084,.148,e),T=G(e-.199,.038)*U(.633,.712,n),A=G(a-.755,.083)*G(n-.58,.084)*U(.13,.18,e),L=G(e-.087,.035)*G(n-.366,.042)*U(.784,.875,a),S=G(n-.327,.08)*G(a-.763,.116)*U(.082,.193,e);let y=s+i*(.009*L-.006*S-.004*l*h+m+.003*g+(-.002+.002*i)*z-.003*A),k=n+.002*S+.004*l*h+.003*g+.006*u+.005*w+(-.008+.003*i)*z+.002*T,M=a+.004*g-.006*p-.008*v+.001*u-.006*x-.005*w-.0021*b;if(M+=.012*L-.006*u+.0028*w+.011*l*h*U(.671,.817,a)+.011*z,k>.506&&e>.083){const Qe=U(.518,.624,k)*U(.087,.155,e),Me=k-.592+.47*(e-.209)-.003*i,Be=G(e-.214-.07*(k-.616),.014),at=G(e-.188-.21*(k-.625),.039),pt=G(Me,.0057)-.62*G(Me+.009,.0054),At=U(.647,.693,M)*U(.82,.741,M),wt=G(k-.581,.038)*U(.17,.209,e),Mt=e-.148-.54*(k-.599),no=G(Mt+.009,.013)*G(M-.747,.04);y+=i*(Qe*(.16*(e-.196)+.006*Be-.006*no)-.004*wt*pt),M+=At*U(.516,.565,k)*(.007*pt*Be-.011*at*G(k-.595,.036)+.007*no+.0028*Be+.004*G(Mt-.025,.006)*G(k-.65,.037)),k+=.005*Qe-.009*wt+.002*i*Be*Qe}const R=U(.105,.193,e)*U(.53,.702,a)*U(.894,.815,a);y+=i*R*(-.012*G(n-.432,.054)+.003*G(n-.365,.048)),M-=.006*G(n-.431,.034)*G(e-.166,.047)*U(.748,.814,a);const _=U(.356,.293,n)*U(.783,.875,a);if(M-=.011*_,k+=.005*_,M-=.005*G(n-.553,.068)*U(.149,.051,e)*U(.744,.856,a),a>.914&&e<.066&&n>.32&&n<.44&&(M=Ic(y,k,M)),n<.445&&a>.766){const Qe=Math.hypot(y*1.09,M-.789),Me=.157+.016*G(n-.367,.033)-.019*G(n-.321,.021),at=1+.85*(U(.033,.081,e)*U(.144,.102,e)*U(.79,.881,a)*U(.327,.351,n)*U(.424,.373,n))*(Me/Qe-1);y*=at,M=.789+(M-.789)*at;const pt=zo(e),At=G(k-pt,.005)*U(.086,.049,e)*U(.872,.925,a),wt=G(y,.004)*G(k-.355,.017)*U(.909,.947,a);M-=.003*At+.0027*wt,M+=.002*G(e-.026,.021)*G(k-.348,.012)*U(.907,.944,a),k+=.0028*G(k-.319,.018)*U(.099,.031,e)*U(.841,.914,a)}const F=U(.813,.944,M),P=F*U(.052,.024,e)*U(.348,.384,k)*U(.451,.413,k),H=G(k-.316,.03)*U(.108,.031,e)*U(.783,.907,M),Y=G(k-.36,.041)*G(e-.061,.032)*U(.806,.894,M);M+=.011*H-F*(.004+.009*U(.331,.377,k))+.004*Y,y=y*(1-.099*P)+i*.004*Y;const N=G(k-.273,.055)*U(.581,.708,M)*U(.911,.81,M),j=U(.751,.848,M)*U(.12,.05,e)*G(k-.299,.025);k-=.001*N+.005*j,M+=.006*j+.004*N,y+=.007*i*N*U(.038,.139,e);const Z=U(.062,.168,e)*U(.573,.748,a)*G(n-.356,.072);y-=i*.003*Z,M-=.004*Z*U(.68,.824,a);const ee=G(e-.033,.026)*G(n-.366,.026)*U(.886,.932,a);if(M+=.002*ee,k+=.006*G(k-.336,.026)*G(e-.073,.046)*U(.831,.921,M),M>.733&&k>.304&&k<.45){const Qe=Math.atan2(Ft(y),M-.762),Me=U(.315,.536,Qe)*U(1.59,1.235,Qe)*U(.304,.344,k)*U(.45,.4,k)*U(.737,.824,M),Be=U(.245,1.17,Qe),at=G(k-.368,.038),pt=.16+.022*at-.011*U(.35,.321,k),At=.15+.042*U(.326,.466,k),wt=pt*(1-Be)+At*Be+.002*G(Qe-.61,.23)*at,Mt=Math.hypot(y,M-.762),no=.955*Me*(wt/Mt-1);y+=no*y,M+=no*(M-.762)}const q=U(.024,.087,e)*U(.174,.118,e)*G(k-.324,.035)*U(.745,.873,M);k-=.005*q,M+=.006*q;const K=U(.792,.966,M)*U(.122,.045,e);M+=K*(.005*G(k-.305,.032)-.0038*G(k-.396,.038)),k-=.0036*G(k-.389,.038)*K,y+=i*(.006*G(k-.369,.043)*G(M-.791,.058)-.004*G(k-.495,.06)*G(M-.747,.081))*U(.088,.176,e),M+=.0055*G(k-.377,.053)*G(e-.125,.041)*U(.744,.831,M);const J=U(.672,.746,k)*U(.12,.183,e),oe=.221+.11*(k-.715);y+=i*(.303*(oe-Ft(y))-.003)*J,k+=J*(.006-.003*i+.006*G(e-.215,.024)),M-=J*(.006+.28*(M-.75));const te=U(.21,.266,n)*U(.353,.29,k)*U(.634,.801,M)*U(.923,.844,M),Q=G(k-.269-.15*e,.04)*te;M-=.012*Q,y-=.008*i*Q*U(.017,.144,e);const re=G(k-.311,.032)*U(.795,.881,M)*U(.139,.054,e);k-=.0035*re,M+=.0024*re,y+=i*.005*re*U(.023,.067,e);const I=G(e-.048,.036)*G(k-.36,.026)*U(.85,.928,M),D=G(e-.09,.04)*G(k-.381,.03)*U(.82,.905,M);M+=.0078*I-.0086*D,k+=.0026*I,y+=i*.003*I;const C=G(k-.405,.051)*U(.087,.184,e)*U(.625,.796,M);y+=i*.004*C;const V=U(.789,.855,M)*U(.411,.457,k)*U(.599,.548,k),ce=.887-.37*(k-.48)+.005*G(k-.463,.03)+.009*G(k-.545,.034)-.009*(e/.071)**2;M+=(ce-M)*V*U(.065,.021,e)*.78;const X=U(.127,.188,e)*U(.533,.654,M)*U(.831,.69,M),ae=G(k-.327+.15*(M-.728),.034);y+=i*X*(.005*G(k-.39,.05)-.009*ae);const me=U(.215,.284,n)*U(.357,.302,n)*U(.658,.797,M)*U(.92,.843,M);k-=.0038*me,M-=.003*me*G(k-.263,.033);const le=U(.893,.954,M)*G(k-.387,.019)*G(y,.035);if(M+=.0135*le,M-=.0031*G(k-.358,.013)*U(.887,.947,M)*U(.085,.02,e),k>.513&&e>.095){const Qe=Ft(y),Me=k-.615,Be=U(.562,.605,M)*U(.83,.747,M)*U(.513,.572,k)*U(.735,.698,k),at=Be*U(.109,.156,Qe)*U(.245,.224,Qe),pt=.217+.124*Me+.005*G(Me+.011,.009),At=k-.594+.54*(Qe-.193)-.002*i-.002*Math.sin(76*Qe),wt=G(At,.0064)*U(.143,.188,Qe),Mt=G(At+.011,.0045)*U(.169,.197,Qe),no=Qe-.167-.302*Me+.006*Math.sin(71*Me+1.5*i),jo=G(no,.0067)*U(.58,.627,k)*U(.68,.639,k),rn=G(no-.66*(k-.623),.0057)*G(k-.646,.029),Ms=G(Qe-.186-.15*Me,.027)*G(k-.581,.016);M+=at*(.0091*wt-.0042*Mt-.0068*Ms+.0058*jo+.0039*rn),M+=Be*U(.178,.214,Qe)*(.008*G(Qe-pt,.0068)-.004*G(Qe-pt+.009,.006)),y+=i*Be*U(.115,.202,Qe)*(.005*U(.638,.71,k)-.004*G(At+.009,.011))}if(M>.784&&k>.291&&k<.441){const Qe=Math.atan2(Ft(y),M-.767),Me=U(.039,.42,Qe)*U(1.28,.71,Qe),Be=U(.797,.878,M)*U(.291,.32,k)*U(.441,.399,k),at=k-.362+.004*Math.sin(Qe*6.5),pt=Math.hypot((Qe-.244)/.488,at/.034),At=.0028*G(pt,1.06)-.0022*G(pt-1.12,.45),wt=.0017*G(k-.338-.019*U(.46,.76,Qe),.008),Mt=(At-wt)*Be*Me;y+=i*Math.sin(Qe)*Mt,M+=Math.cos(Qe)*Mt}const O=U(.107,.185,e)*U(.533,.703,M)*U(.91,.836,M),ie=G(k-.368+.115*(M-.729),.082),ne=G(k-.502,.058);y+=i*O*(.008*ne-.003*ie),k+=.0037*ie*O;const W=U(.603,.718,M)*U(.904,.829,M)*U(.148,.066,e);k+=.0058*W*U(.539,.607,k)*G(y,.068),M+=.0045*U(.815,.888,M)*G(k-.448,.03)*G(e-.026,.034);const fe=U(.528,.636,k)*U(.07,.149,e)*U(.53,.644,M),ue=U(.63,.708,k),ze=G(k-.665,.052),ve=G(k-.602,.038),he=Ft(y)-.183-.255*(k-.61),ge=G(he,.037)*G(k-.619+.19*he,.044),de=G(he-.048,.014),Se=G(he+.034,.013)*G(k-.638,.051),ye=G(k-.606+.49*he-.004*i,.008)*G(he-.005,.035),Fe=U(.541,.618,k)*U(.598,.661,M),De=(.0049-.002*i)*ue+.0097*ze*Math.tanh((e-.192)/.044);y+=i*fe*(De-.004*ve-.0027*de+.0042*Se),M+=fe*(.003*ue-.009*ze*U(.192,.238,e))+Fe*(.008*Se+.011*de-.021*ge+.009*ye),k+=fe*(.002*ue+.0048*ze*U(.166,.213,e)-.0042*ve),k-=fe*(.003+.005*i)*ue;const Ce=U(.617,.701,k)*U(.206,.146,e);k+=.014*Ce*fe,y-=i*.008*fe*ue*U(.192,.251,e),k+=.006*U(.511,.614,k)*G(e-.092,.054)*G(M-.692,.083);const pe=Ft(y),se=U(.83,.923,M),et=k-zo(pe),Ie=G(et-.023,.021)*U(-.001,.009,et)*U(.394,.375,k),Ue=.0024*G(pe-.041,.036)-.0053*G(pe,.017)-.0034*G(pe-.08,.035),Ve=U(.001,-.024,et)*U(.254,.305,k)*U(.12,.035,pe);M+=se*(Ie*Ue-.0081*Ve),y+=i*se*Ie*(.0028*G(pe-.037,.016)-.0031*G(pe-.089,.018)),k+=se*Ie*.0058*G(pe-.075,.021);const tt=U(.687,.787,M)*U(.952,.876,M)*G(pe-.135,.058);y+=i*.0098*tt*G(k-.342,.054),M+=.009*tt*G(k-.375,.069),M+=se*G(pe,.034)*(.0048*G(k-.372,.012)-.0053*G(k-.403,.015));const Le=G(k-.554+.063*(pe-.071),.059)*U(.671,.811,M);M+=Le*(.0042*G(pe-.077,.064)-.001*G(pe,.037)),M+=U(.753,.878,M)*U(.065,.02,pe)*(.0092*G(k-.481,.04)+.0043*G(k-.423,.022));const _e=U(.718,.829,M)*U(.983,.913,M)*U(.143,.052,pe);k-=.004*_e*G(k-.294,.041),M+=.006*G(k-.313,.042)*U(.763,.909,M)*U(.117,.048,pe);const $e=U(.056,.129,pe)*U(.578,.736,M),it=G(k-.339+.072*(M-.764),.052);k-=.009*it*$e,M+=.009*it*$e*U(.65,.782,M)*U(.934,.83,M);const We=U(.215,.289,k)*U(.369,.317,k)*U(.658,.808,M);k+=We*(.002+.0015*G(pe,.089)),M+=We*(.0025*G(M-.823,.048)-.0041*U(.85,.921,M));const Xe=U(.014,.053,pe)*U(.124,.065,pe)*U(.818,.913,M),Pe=G(k-.357-.075*pe,.028)*Xe;y+=i*.005*Pe,M-=.0067*Pe,M-=.0046*G(k-.354,.024)*U(.896,.943,M)*U(.012,.033,pe);const Ke=k-.304-.139*pe,ct=U(.7,.826,M)*U(.921,.847,M)*U(.214,.271,k),Ne=U(.331,.305,k)*U(.146,.042,pe),ft=G(M-.916,.043)*G(k-.307,.024);k+=ct*(.011*G(Ke+.028,.052)+.005*G(Ke-.006,.041)),M-=ct*.012*G(Ke+.046,.067),k-=Ne*ft*.0039,M+=Ne*ft*.0031,y-=i*U(.09,.187,pe)*G(M-.768,.099)*G(k-.354,.058)*.011;const _t=U(.124,.207,pe)*G(M-.682,.074),gt=k+.28*(pe-.189)+.002*i;y-=i*_t*(.023*G(gt-.513,.057)+.004*G(gt-.55,.049)),y+=i*_t*.003*G(gt-.576,.018);const Kt=U(.112,.17,pe)*U(.612,.682,M)*U(.812,.708,M);M+=Kt*(.024*G(gt-.538,.047)+.011*G(pe-.158,.037)*G(gt-.57,.035));const Ee=U(.128,.193,pe)*U(.59,.689,M)*U(.796,.717,M);M+=Ee*(.012*G(gt-.558,.022)-.014*G(gt-.59,.025)),k-=.009*Ee*G(gt-.558,.065)*U(.157,.217,pe);const st=U(.569,.757,k)*U(.112,.215,pe);if(y-=i*.012*st,k+=.009*st,M>.907&&k>.322&&k<.435){const Qe=Ft(y)*1.106,Me=U(.91,.953,M)*U(.423,.405,k)*U(.347,.364,k),Be=k-.3794-.32*(Qe-.014)+36e-5*i,at=G(Qe-.015,.0053)*G(Be,.00385),pt=G(Qe-.019,.0103),At=G(Be-.005,.0037)-.52*G(Be,.00175);M+=Me*(.0029*pt*At-.0056*at+.0019*G(Be+.0047,.0026)*G(Qe-.013,.0065)),M-=Me*.0011*G(Qe,.0017)*G(k-.376,.014);const wt=k-zo(Ft(y)),Mt=U(.9,.928,M)*U(.078,.03,Qe)*U(.36,.35,k);M+=Mt*(.0018*G(wt-.006,.0048)-.0019*G(wt,.003))}const bt=U(.089,.19,Ft(y))*U(.513,.693,M),xt=G(k-.379+.077*(M-.738),.069);y-=i*bt*(.014*xt+.003*G(k-.457,.04)),k+=bt*.006*G(k-.338,.046);const Tt=U(.78,.904,M)*U(.031,.062,Ft(y)),Nt=k-.365+.083*(Ft(y)-.065);M+=Tt*(.0023*G(Nt,.03)*G(Ft(y)-.062,.04)-.0024*G(Nt-.038,.019)*G(Ft(y)-.081,.044)),k-=.0045*U(.328,.298,k)*U(.782,.903,M)*U(.1,.056,Ft(y));const lt=Ft(y),mt=M-.734,po=Math.atan2(lt,mt),oo=U(.366,.421,k),dt=U(.39,.879,po)*U(2.71,1.94,po),Gt=U(.302,.352,k)*U(.457+.048*dt,.398+.029*dt,k)*U(.049,.125,lt)*U(.561,.674,M),Re=.192+.0032*oo-.051*U(.419,.29,k)+.0052*G(k-.367,.036)*U(.456,.421,k),Ao=.197-.029*oo-.027*U(.363,.297,k),Co=Math.hypot(lt/Re,mt/Ao),$t=.85*Gt*(1/Math.max(.5,Co)-1);y*=1+$t,M+=mt*$t;const Oe=k-.401-.28*(lt-.115)-.007*i,Ge=1-U(.398,.435,k)*U(.182,.146,lt),Je=U(.013,.099,lt)*U(.224,.182,lt)*U(.61,.78,M)*Ge,ut=G(Oe,.029),Ze=G(Oe+.051,.032),rt=G(Oe+.093,.049),Ot=U(.05,.189,lt);y+=i*Je*Ot*(.0046*ut-.0039*Ze-.003*rt),M+=Je*(.005*ut-.004*Ze-.002*rt)*(1-.73*Ot);const kt=U(.105,.171,lt)*U(.604,.721,M)*U(.838,.784,M),Pt=k-.414+.133*(M-.774);y+=i*kt*(.0071*G(Pt,.052)-.005*G(Pt-.082,.049));const Zt=U(.815,.892,M)*U(.411,.436,k)*U(.547,.493,k);M+=Zt*.0078*G(lt,.023)*U(.029,.014,lt);const Qt=U(.541,.649,k)*U(.083,.156,Ft(y)),So=U(.671,.736,k)*U(.105,.173,lt),mo=Ft(y)-.179-.36*(k-.619),wn=k-.586+.24*mo-.003*i,an=G(mo,.029)*G(wn-.004,.024),Et=G(mo-.049,.018),Jo=G(wn,.0063)*Et,lo=G(wn+.0094,.0084)*Et,Yn=U(.517,.554,k)*U(.569,.674,M),Gn=Qt*(.134+.019*i);y+=i*(Gn*(.689-M)+.014*Qt-.074*So*(lt-.209)+Yn*(.008*lo-.007*Jo)),M+=Gn*mo+Yn*(.017*lo-.012*Jo-.012*an),k+=Qt*(.006+.001*i)-.016*So*U(.219,.135,lt)+.003*lo;const vn=G(Ft(y)-.122,.056);k-=U(.601,.682,k)*U(.06,.119,Ft(y))*(.006+.024*vn),y+=i*.01*So,o.setXYZ(t,y,k,M)}}function jc(o){return zi(o,(t,s,n)=>{const a=(t[s+1]+t[n+1])*.5;if(a<.28||a>.425&&a<.538)return!1;const e=Math.abs(t[s]+t[n])*.5,i=(t[s+2]+t[n+2])*.5,l=a>.538&&e>.104&&i>.6,h=a<.425&&e<.104&&i>.867;return(l||h)&&Math.hypot(t[s]-t[n],t[s+1]-t[n+1],t[s+2]-t[n+2])>(l?.0048:e<.047?.0014:.003)})}function Dc(o,t){const{position:s,normal:n,bindPoint:a}=o.attributes,e=a.array,i=s.count,l=o.index.array,h=new Int32Array(i),d=new Map,r=new Set,c=[],f=[];for(let I=0;I<i;I++){const D=I*3;if(o.attributes.coatSite.getX(I)<0){h[I]=D;continue}const C=Math.round(e[D]*1e5)+","+Math.round(e[D+1]*1e5)+","+Math.round(e[D+2]*1e5);d.has(C)||d.set(C,D),h[I]=d.get(C)}const m=Int32Array.from(l,I=>h[I]);for(let I=0;I<m.length;I++){const D=m[I],C=m[I%3===2?I-2:I+1],V=Math.min(D,C)*i*3+Math.max(D,C);if(r.has(V)||D===C)continue;r.add(V);const $=Math.hypot(e[D]-e[C],e[D+1]-e[C+1],e[D+2]-e[C+2]);c.push(D,C),f.push($*1.27+6e-4)}const g=new Int32Array(c),p=new Float32Array(f),v=new Float32Array(i*3),u=new Float32Array(i*3);for(let I=0;I<p.length;I++){const D=(p[I]-6e-4)/1.27;v[g[2*I]]+=D,v[g[2*I+1]]+=D}function x(I){u.fill(0);for(let D=0;D<g.length;D+=2){const C=g[D],V=g[D+1],$=I[C]-I[V],ce=I[C+1]-I[V+1],X=I[C+2]-I[V+2],ae=Math.sqrt($*$+ce*ce+X*X);u[C]+=ae,u[V]+=ae}}function w(){T.fill(0);for(let I=0;I<g.length;I+=2){const D=g[I],C=g[I+1];T[D]+=u[C],T[C]+=u[D]}}function b(I){x(I);for(let D=0;D<M.length;D++){const C=M[D];u[C]=y(.037,.285,1-u[C]/Math.max(.001,v[C]))}w();for(let D=0;D<M.length;D++){const C=M[D];u[C]=.4*u[C]+.6*T[C]/Math.max(1,A[C])}}const z=new Float32Array(i*3),T=new Float32Array(i*3),A=new Float32Array(i*3),L=new Float32Array(i),S=new Float32Array(i);for(const I of g)A[I]++;function y(I,D,C){const V=Math.max(0,Math.min(1,(C-I)/(D-I)));return V*V*(3-2*V)}for(let I=0;I<i;I++){const D=Math.abs(e[3*I]),C=e[3*I+1],V=e[3*I+2],$=y(-.19,-.53,C),ce=y(.52,.74,V)*y(.13,.32,C),X=y(-.485,-.566,V-.042*y(.005,.142,C))*y(.118,.07,D),ae=y(.904,.77,V)*y(.55,.43,C)*y(.118,.184,D),me=y(.02,.5,V)*y(-.41,.01,C),le=y(-.53,-.26,V)*y(.48,.07,V),O=y(-.29,-.01,V)*y(.37,.09,V),ie=(.024+.021*le-.019*O-.012*me)*(1-$)+.005*$,ne=y(-.343,-.463,V)*y(-.52,-.486,V)*y(-.292,-.104,C)*y(.176,.071,C),W=Math.exp(-(((D-.113)/.097)**2+((C+.021)/.156)**2)),fe=Math.exp(-((D/.043)**2));L[I]=ne*(.033*W-.02*fe)+((ie*(1-ce)+.007*ae*ce)*(1-X)+.004*X)*y(-.719,-.64,C),S[I]=.91*y(.236,.111,C)*y(-.156,-.022,C)*y(-.556,-.516,V)*y(-.399,-.483,V)*y(.171,.091,D)*y(.001,.045,e[3*I]),L[I]*=1-y(.472,.558,C)*y(.51,.651,V)}const k=[];for(let I=0;I<i;I++)h[I]===3*I&&k.push(I*3);const M=new Int32Array(k);function R(){for(let I=0;I<3;I++){T.fill(0);for(let D=0;D<g.length;D+=2){const C=g[D],V=g[D+1];T[C]+=z[V],T[C+1]+=z[V+1],T[C+2]+=z[V+2],T[V]+=z[C],T[V+1]+=z[C+1],T[V+2]+=z[C+2]}for(let D=0;D<M.length;D++){const C=M[D],V=A[C]*.68,$=T[C]+V*z[C],ce=T[C+1]+V*z[C+1],X=T[C+2]+V*z[C+2],ae=1/Math.sqrt($*$+ce*ce+X*X+1e-20);z[C]=$*ae,z[C+1]=ce*ae,z[C+2]=X*ae}}}const _=[],F=new Map;for(const I of M){const D=e[I+1],C=e[I+2];if(D<-.707||D>.506||C<-.738||C>.771)continue;const V=y(-.63,-.543,D)*y(.24,.086,D),$=V*y(.122,.325,C)*y(.716,.632,C),ce=y(.103,.184,Math.abs(e[I]))*y(-.279,-.103,D)*y(.26,.132,D)*y(-.182,-.012,C)*y(.431,.254,C),X=V*y(.073,-.094,C)*y(-.536,-.44,C)+.106*y(-.738,-.642,C)*y(-.493,-.57,C),ae=y(.156,.264,D)*y(.506,.417,D)*y(.191,.39,C)*y(.693,.589,C),me=y(-.063,.028,D)*y(.284,.174,D)*y(.427,.597,C)*y(.771,.709,C),le=V*y(-.557,-.425,C)*y(.718,.624,C)*y(-.521,-.347,D),O=y(-.483,-.61,D)*y(-.707,-.657,D)*(C>.09?y(.54,.473,C):y(-.401,-.472,C));if($+X+ae+me+le+O+ce>0){const ie=[];F.set(I,ie);const ne=$*y(-.074,-.184,D)*y(-.392,-.254,D)*y(.654,.502,C),W={k:I,ribs:ce,fore:$,rear:X,nape:ae,collar:me,moving:le,cuff:O,elbow:ne,ring:ie,mix:0};_.push(W)}}for(let I=0;I<g.length;I+=2){const D=g[I],C=g[I+1];F.get(D)?.push(C),F.get(C)?.push(D)}const P=qs(s.array,_),H=[],Y=[];for(const{k:I,cuff:D}of _){const C=Math.abs(e[I]),V=e[I+1],$=e[I+2],ce=e[I]>0?1:-1;if($>.09){const X=y(.291,.409,$)*y(-.246,-.368,V)*y(-.634,-.578,V),ae=y(-.252,-.323,V)*y(-.432,-.341,V)*y(.409,.531,$),me=y(.103,.211,C)*y(.312,.478,$)*y(.717,.568,$)*y(.149,-.035,V)*y(-.251,-.124,V),le=y(.026,.126,C)*y(.278,.187,C)*y(.469,.626,$)*y(.763,.693,$),O=y(.147,-.021,V)*y(-.234,-.104,V),ie=y(.077,.203,C),ne=y(-.17,-.256,V),W=y(-.46,-.32,V),fe=y(.26,.433,$),ue=y(.237,.362,$),ze=y(.53,.396,$),ve=y(-.034,-.152,V),he=y(-.292,-.218,V);(D||X||ae||me||le*O||ie*ne*W*fe||ue*ze*ve*he)&&H.push({k:I,x:C,side:ce,cuff:D,wrist:X,fold:ae,drape:me,roll:le,hinge:O,crook:ie,arm:ne,pit:W,tip:fe,chest:ue,back:ze,upper:ve,lower:he,elbow:y(-.531,-.373,V),lean:.057-.018*y(.522,.614,$),reach:y(.52,.373,$),taper:y(-.336,-.505,V)})}else{const X=(1-o.attributes.coatSite.getX(I/3))*y(-.235,-.408,$)*y(-.27,-.103,V)*y(.113,-.006,V),ae=y(-.001,-.16,$)*y(-.56,-.461,$)*y(.044,.175,C),me=y(-.331,-.162,V)*y(.077,-.042,V),le=y(-.092,-.152,$)*y(-.309,-.217,$)*y(-.34,-.244,V)*y(-.066,-.134,V),O=y(.051,.117,C)*y(.18,.128,C)*y(-.413,-.49,$),ie=y(.006,.049,C)*y(.139,.077,C)*y(-.082,-.267,$)*y(-.529,-.44,$),ne=y(-.173,-.259,V)*y(-.424,-.343,V);(D||X||ae||le||O||ie*ne)&&Y.push({k:I,x:C,side:ce,cuff:D,seat:X,skirt:ae,glute:me,lap:le,hollow:O,inner:ie,shin:ne,edge:y(.25,.139,C),leg:y(-.391,-.244,V),knee:2*y(-.243,-.146,V)-1,rim:y(-.328,-.159,$),hip:y(-.13,-.016,V)})}}function N(I,D){const C=y(.054,.582,D.lie+.74*D.stretch),V=he=>y(.523,.391,he.bones[0].pos.y-he.bones[2].pos.y),$=Math.max(y(.054,.566,D.lie+D.sit),V(t[1]),V(t[3])),ce=y(.59,.996,D.lie+D.sit),X=y(.19,.96,D.stretch),ae=y(.3,.96,D.sleep),me=y(.008,.956,D.walk),le=y(.24,.76,D.sit)*(1-y(.895,.998,D.sit)),O=y(.21,.78,D.crouch)*Math.max(V(t[0]),V(t[2])),ie=me+y(.003,.218,D.motion.bow)+.687*le+O,ne=1-y(.016,.56,D.lie+D.stretch+D.motion.waking),W=ne*y(.057,.615,D.sit),fe=C||$||ie;for(const he of _){const ge=he.fore*C+he.rear*$+he.nape*X+he.collar*ae+he.moving*ie+he.ribs*W+.58*he.cuff*ce+he.elbow*ne;he.mix=fe||he.elbow?.66*Math.min(1,ge):0}if(P(16),!C&&!$)return;const ue=y(.26,1,D.lie),ze=y(.71,.995,D.lie)*(1-y(.024,.623,D.sleep))*(1-y(.006,.47,D.knead)),ve=.024*ue+.141*X*(1-X);if(ve||ae)for(const he of H){const{k:ge,side:de,x:Se}=he,ye=y(-.457,-.665,I[ge+1]),Fe=he.cuff*ue;I[ge+1]-=Fe*y(-.578,-.666,I[ge+1])*.038,I[ge]+=de*Fe*(Se-.14)*.099;const De=y(-.552,-.662,I[ge+1]);I[ge+1]-=ve*he.fold;const Ce=ue*he.drape,pe=de===D.motion.restSide;I[ge]+=de*Ce*(pe?.001:.022),I[ge+1]-=Ce*(pe?.015:he.lean),pe&&ze&&(I[ge+1]-=.031*ze*he.roll*he.hinge);const se=ue*he.crook*he.arm*he.pit*he.tip;I[ge]-=de*se*(pe?.006:.008),I[ge+2]+=se*.015*he.reach,I[ge+1]-=se*.012,I[ge+1]-=.013*ae*he.chest*he.back*he.upper*he.lower,I[ge+1]-=ye*(he.wrist*ue*(.033*De+.026*he.elbow)),I[ge]+=de*he.wrist*ue*(Se-.138)*.26*he.taper}for(const he of Y){const{k:ge,side:de,x:Se,skirt:ye}=he;if(ce||ue||ae){const De=y(-.457,-.665,I[ge+1]),Ce=he.cuff*ce;I[ge+1]-=Ce*y(-.578,-.666,I[ge+1])*.045,I[ge]+=de*Ce*(Se-.14)*.099;const pe=t[de>0?3:1].bones[2].pos,se=y(.011,-.097,I[ge+2]-pe.z);I[ge+1]-=De*(he.seat*ce*se*he.edge*(.078-.038*ue));const et=y(-.268,-.548,I[ge+1])*he.leg,Ie=y(.008,.074,de*(I[ge]-pe.x)),Ue=y(-.82,.68,de*D.motion.settle),Ve=y(.085,.151,de*(I[ge]-pe.x));I[ge]+=(.016*ue+.009*ae)*de*he.glute*ye*Ie*he.rim,I[ge+1]-=et*ce*ye*((.031+.039*Ue)*ue*Ie+(.021+.061*ue)*Ve);const tt=y(.276,.377,de*I[ge])*y(-.469,-.636,I[ge+1]);I[ge]-=de*ue*tt*ye*.021}I[ge+2]+=(.011*ae+.004*ue)*he.lap*he.knee,I[ge+2]+=ue*he.hollow*he.hip*.019;const Fe=y(.32,.85,de*D.motion.settle);I[ge]+=de*$*(.036*(1-ce)+ce*(.012+.018*ue+.022*Fe))*he.shin*he.inner}}const j=32,Z=new Uint8Array(Math.ceil(p.length/j)),ee=Array.from({length:i},()=>[]);for(let I=0;I<g.length;I++){const D=ee[g[I]/3],C=Math.floor(I/(2*j));(!D.length||D[D.length-1]!==C)&&D.push(C)}const q=new Int32Array(i*3),K=new Int32Array(g.length);for(let I=0,D=0;I<i;I++)q[I*3]=D,K.set(ee[I],D),q[I*3+1]=D+=ee[I].length;function J(I){Z.fill(1);for(let D=0;D<6;D++){const C=D%2?-1:1;for(let V=C>0?0:Z.length-1;V>=0&&V<Z.length;V+=C){if(!Z[V])continue;Z[V]=0;const $=V*j,ce=Math.min(p.length,$+j);for(let X=C>0?$:ce-1;X>=$&&X<ce;X+=C){const ae=g[X*2],me=g[X*2+1],le=I[ae]-I[me],O=I[ae+1]-I[me+1],ie=I[ae+2]-I[me+2],ne=le*le+O*O+ie*ie,W=p[X];if(ne<=W*W)continue;const fe=.49*(1-W/Math.sqrt(ne));I[ae]-=le*fe,I[ae+1]-=O*fe,I[ae+2]-=ie*fe,I[me]+=le*fe,I[me+1]+=O*fe,I[me+2]+=ie*fe;for(let ue=q[ae],ze=q[ae+1];ue<ze;ue++)Z[K[ue]]=1;for(let ue=q[me],ze=q[me+1];ue<ze;ue++)Z[K[ue]]=1}}}}function oe(I){z.fill(0);for(let D=0;D<m.length;D+=3){const C=m[D],V=m[D+1],$=m[D+2],ce=I[V]-I[C],X=I[V+1]-I[C+1],ae=I[V+2]-I[C+2],me=I[$]-I[C],le=I[$+1]-I[C+1],O=I[$+2]-I[C+2],ie=X*O-ae*le,ne=ae*me-ce*O,W=ce*le-X*me;z[C]+=ie,z[C+1]+=ne,z[C+2]+=W,z[V]+=ie,z[V+1]+=ne,z[V+2]+=W,z[$]+=ie,z[$+1]+=ne,z[$+2]+=W}}function te(){for(let I=0;I<M.length;I++){const D=M[I],C=z[D],V=z[D+1],$=z[D+2],ce=1/Math.sqrt(C*C+V*V+$*$+1e-20);z[D]=C*ce,z[D+1]=V*ce,z[D+2]=$*ce}}function Q(I,D){const C=y(.06,.51,D.sit+D.lie);for(let V=0;V<M.length;V++){const $=M[V],ce=L[$/3]*(1-C*S[$/3])*(1-.53*u[$]*y(.208,.015,e[$+1]));I[$]+=z[$]*ce,I[$+1]=Math.max(-.714,I[$+1]+z[$+1]*ce),I[$+2]+=z[$+2]*ce}}function re(I,D,C,V){for(let $=0;$<i;$++){const ce=$*3,X=h[$],ae=$*4;C[ae]=I[ce]=I[X],C[ae+1]=I[ce+1]=I[X+1],C[ae+2]=I[ce+2]=I[X+2],C[ae+V+3]=u[X],C[ae+V]=D[ce]=z[X],C[ae+V+1]=D[ce+1]=z[X+1],C[ae+V+2]=D[ce+2]=z[X+2]}}return function(D,C,V,$){const ce=s.array;J(ce),N(ce,$),V(),b(ce),oe(ce),te(),R(),Q(ce,$),re(ce,n.array,D,C)}}function Nc(o){const t=o.attributes.position,s=o.index.array,n=new Map,a=[],e=new Map,i=[];for(let h=0;h<t.count;h++){const d=t.getX(h),r=t.getY(h),c=t.getZ(h),f=[d,r,c].map(m=>Math.round(m*1e5)).join("/");if(!n.has(f)){n.set(f,h);const m=Math.hypot((d-.109)/.042,(r-.356)/.044,(c-.912)/.057);m<1&&(e.set(h,new Set),i.push([h,.59*Math.min(1,(1-m)*3.3)]))}a.push(n.get(f))}for(let h=0;h<s.length;h+=3)for(let d=0;d<3;d++){const r=a[s[h+d]],c=a[s[h+(d+1)%3]];e.get(r)?.add(c),e.get(c)?.add(r)}for(let h=0;h<26;h++){const d=t.array.slice();for(const[r,c]of i){const f=e.get(r);for(let m=0;m<3;m++){let g=0;for(const p of f)g+=d[3*p+m];t.array[3*r+m]+=c*(g/f.size-d[3*r+m])}}}for(let h=0;h<a.length;h++)e.has(a[h])&&t.copyAt(h,t,a[h]);const l=(h,d,r)=>{let c=Math.max(0,Math.min(1,(r-h)/(d-h)));return c*c*(3-2*c)};for(let h=0;h<t.count;h++){const d=t.getX(h),r=t.getY(h),c=t.getZ(h),f=Math.abs(d);if(r<-.12&&c>-.56){const Z=c>.1,ee=l(-.12,-.32,r)*l(-.632,-.544,r)*l(.016,.071,f)*l(.09,.21,Math.abs(c-.08)),q=Z?.432+.055*l(-.182,-.491,r):-.282-.177*l(-.2,-.44,r),K=d-Math.sign(d)*(Z?.138:.143),oe=l(.085,.008,Math.abs(r-(Z?-.514:-.435))),te=l(-.28,-.42,r)*l(-.614,-.551,r),Q=l(-.213,-.294,r)*l(-.385,-.309,r),re=l(-.504,-.568,r)*l(-.654,-.582,r),I=.095+.084*te-.047*oe-.058*Q+.076*re,C=l(.012,-.05,c-q)*(Z?.007*Q-.004*te:.014*oe-.009*te),V=l(.016,-.052,c-q)*re;t.setXYZ(h,d-I*K*ee,r+.004*V,c-((I-.015)*(c-q)+C)*ee+.005*V)}if(c<.495||r<.17)continue;const m=l(.495,.702,c)*l(.17,.295,r),g=l(.445,.31,r)*l(.028,.139,f),p=l(.894,.948,c)*l(.31,.373,r)*l(.53,.404,r),v=l(.51,.588,r)*l(.657,.577,r)*l(.163,.05,f)*l(.65,.81,c),u=l(.53,.687,r)*l(.07,.14,f),x=l(.351,.281,r)*l(.734,.894,c),w=l(.285,.411,r)*l(.475,.41,r)*l(.121,.192,f),b=l(.861,.918,c)*l(.46,.33,r),z=l(.092,.191,f)*l(.434,.324,r),T=l(.808,.921,c)*l(.106,.019,f)*l(.504,.413,r)*l(.338,.399,r),A=l(.424,.346,r)*l(.728,.903,c),L=f-.174-.21*(r-.611),S=.717+.605*(r-.615)-.41*L,k=l(-.044,-.001,c-S)*l(.091,.039,c-S)*l(.531,.59,r)*l(.717,.668,r)*l(.106,.157,f),M=Math.exp(-((L/.046)**2)),R=Math.exp(-(((L-.045+.12*(r-.613))/.012)**2)),_=r-.594+.24*L,F=Math.exp(-((_/.011)**2))+.6*Math.exp(-(((_-.03-.55*L)/.009)**2)),P=Math.exp(-(((L+.03-.16*(r-.61))/.009)**2)),H=Math.exp(-(((L-.005)/.026)**2+((_-.014)/.012)**2)),Y=l(.071,.036,f)*l(.894,.929,c)*Math.exp(-(((r-.331+.118*f)/.005)**2)),N=Math.exp(-(((f-.046)/.035)**2+((r-.356-.17*f)/.022)**2))*l(.88,.924,c),j=k*(-.021*M+.015*R+.012*F+.015*P-.009*H)+.006*N-.0048*Y;t.setXYZ(h,d*(1+m*(-.077*g-.091*z+.025*w+.034*u-.145*p)),r+.009*x+.017*u+.003*v+.004*p+.003*A,c+.007*p+.013*b-.001*x+.012*v-.012*u+.005*T+j)}Cc(t),Yr(o)}const be=(o=0,t=0,s=0)=>new nt(o,t,s),{sin:we,cos:qe,PI:Vt,abs:Te,max:xe,min:je,exp:Dt,sqrt:Dn,hypot:ro}=Math,nn=Vt*2,vt=o=>xe(0,je(1,o)),Ae=(o,t,s)=>o+(t-o)*s;function E(o,t,s){let n=vt((s-o)/(t-o));return n*n*(3-2*n)}const Si=-.711,Na=be(1),Mo=(o,t)=>o.applyAxisAngle(be(0,1),t),fo=(o=0,t=0,s=0)=>new Vn().setFromEuler(new qi(o,t,s,"YXZ")),yn=(o,t,s)=>o.clone().lerp(t,s),Oc=(o,t)=>new Vn().setFromUnitVectors(o.clone().normalize(),t.clone().normalize()),un=.113,ko=18;function Uo(o){const t=new Lt,s=o.clone();return{p:o,m:t,pos:s,set(n,a=fo(),e=be(1,1,1)){s.copy(n),t.compose(n,a,e);const i=t.elements;for(let l=0;l<3;l++)i[l+12]-=i[l]*o.x+i[l+4]*o.y+i[l+8]*o.z},link(n,a,e){const i=e.p.clone().sub(o),l=a.clone().sub(n),h=Oc(i,l);this.set(n,h);const d=i.clone().normalize(),r=l.length()/i.length()-1,c=d.clone().applyQuaternion(h).multiplyScalar(r),f=new Lt().set(c.x*d.x,c.x*d.y,c.x*d.z,-c.x*d.dot(o),c.y*d.x,c.y*d.y,c.y*d.z,-c.y*d.dot(o),c.z*d.x,c.z*d.y,c.z*d.z,-c.z*d.dot(o),0,0,0,0);for(let m=0;m<16;m++)t.elements[m]+=f.elements[m]}}}function Oa(o,{x:t,weight:s}){const n=(t-o.pos.x)*s;o.pos.x+=n,o.m.elements[12]+=n}function Bc(o,t,s,n,a,e){const d=.587/o.lounge,r=qe(o.lounge),c=we(o.lounge),f={c:r,s:c,dx:d*(1-r)+-.206*c,dz:.381-d*c- -.206*r},m={};function g(x){if(x<=-.206)return f;const w=(.381-x)/d;return m.c=qe(w),m.s=we(w),m.dx=d*(1-m.c)+x*m.s,m.dz=.381-d*m.s-x*m.c,m}const p=o.lounge*(.017+.023*o.tuckIn),v=(x,w)=>o.unweight*E(-.361,-.105,x)*E(.241,.067,x)*E(-.319,-.604,w)-p*E(-.458,-.165,x)*E(.372,.078,x)*E(-.561,-.074,w);function u(x){for(const L of t){const S=L.pos,y=L.m.elements,k=s.bones.includes(L)?-.206-1:S.z;if(k>=.381)continue;const{c:M,s:R,dx:_,dz:F}=g(k),P=v(k,S.y);S.set(M*S.x-R*S.z+_,S.y+P,R*S.x+M*S.z+F);for(let H=0;H<16;H+=4){const Y=y[H],N=y[H+2];y[H]=Y*M-N*R,y[H+2]=Y*R+N*M}y[12]+=_,y[13]+=P,y[14]+=F}if(!x)return;const{position:w,normal:b,coatSite:z}=n.attributes,T=w.array,A=b.array;for(let L=0;L<w.count;L++){const S=L*3,y=L*4,k=T[S],M=T[S+2],R=z.array[L*2]>0?-.206-1:M;if(R>=.381)continue;const{c:_,s:F,dx:P,dz:H}=g(R);a[y]=T[S]=_*k-F*M+P,a[y+1]=T[S+1]+=v(R,T[S+1]),a[y+2]=T[S+2]=F*k+_*M+H;const Y=1-k/d*E(-.206,-.206+.117,R)*E(.381,.381-.117,R),N=A[S],j=A[S+2]/Y,Z=y+2*e;a[Z+3]=1-Y,a[y+e]=A[S]=_*N-F*j,a[y+e+2]=A[S+2]=F*N+_*j;const ee=a[Z],q=a[Z+2]*Y;a[Z]=_*ee-F*q,a[Z+2]=F*ee+_*q}}return{pelvis:f,apply:u}}function Ba(o){const t=new Za([[-.427,.183],[-.552,.116],[-.584,-.018],[-.616,-.132],[-.686,-.257],[-.803,-.317],[-.877,-.306],[-.934,-.269]].map(([g,p])=>be(0,p,g))),s=o??Array.from({length:ko+1},(g,p)=>Uo(t.getPointAt(p/ko))),n=s.map((g,p)=>t.getTangentAt(p/ko)),a=()=>({value:0,velocity:0}),e=s.map(()=>({bend:a(),turn:a(),wrap:a()}));function i(g,p,v,u){f&&(g.value=p,g.velocity=0);const x=g.value-p,w=g.velocity+v*x,b=Dt(-v*u);return g.value=p+(x+w*u)*b,g.velocity=(g.velocity-w*v*u)*b,g.value}function l(g,p,v,u,x){let w=1/0,b=0;for(let T=0;T<ko;T++){const A=s[T].p,L=s[T+1].p,S=L.clone().sub(A),y=vt(g.clone().sub(A).dot(S)/S.lengthSq()),k=yn(A,L,y),M=g.distanceToSquared(k);M<w&&(b=T+y,w=M)}u[2*x]=v,u[2*x+1]=b/ko;const z=je(ko-1,Math.floor(b));return p(s[z],v*(1-b+z)),p(s[z+1],v*(b-z)),yn(n[z],n[z+1],b-z)}const h=a(),d=a(),r=a();let c=0,f=!0;function m(g,p,v,u,x,w){w&&(f=!0);const{sit:b,lie:z,sleep:T,walk:A,alert:L,pleasure:S,annoy:y,lift:k,yawRate:M}=p,R=p.tailCue,_=R?R.flick:p.tailFlick,F=R?.18:1;c+=v*(1.55+1.45*A+1.9*y);const P=vt(b+z),H=S*.32+k*.38,Y=(p.meet?.tail||0)+(p.rubLift||0),N=(R?R.carry+.22*H-.32*R.low-.17*y:.26+A*.073+H+L*.087)-.39*p.crouch+.11*p.motion.arch+.214*p.motion.carry+(R&&Y>0?.17:1)*Y,j=Ae(vt(N),.427,p.motion.raise)*(1-P),Z=E(.08,.814,p.crouch),ee=3.345+.159*qe(.71*c),q=p.hunt?p.hunt.wind+.26*p.hunt.load-.38*p.hunt.stroke:0,K=xe(-1.87,je(1.87,M)),J=i(h,K,10.31,v),oe=Te(J)*.53,te=p.toy&&p.hunt,Q=te?te.kind?p.strikeSide:Math.sign(te.line||0):0,re=i(d,-(Q||0)*(.38+.48*vt(q)),4.94,v),I=i(r,(R?R.curl:E(.078,.74,Te(_))*(1-T))*P,16,v),D=nn*(p.motion.cycle-.28);let C=s[0].p.clone().applyMatrix4(g.m);const V=be(1),$=be();for(let ce=0;ce<=ko;ce++){const X=ce/ko,ae=e[ce],me=E(.6-.14*p.motion.raise,1,X),le=1/(.022+.413*X*X*(1+.27*p.motion.waking)),O=Ae(P,i(ae.wrap,P,le,v),.86),ie=xe(0,O-P),ne=1-O,W=E(.015,.221,P-O)*E(.411,.908,X),fe=F*(.14*we(.93*c-X*3.7)+.071*qe(.47*c-X*4.5)),ue=.16*qe(6.77*X+.35)-.113+.36*E(.73,1,X),ze=-.32+j*1.98+(.56-j*.8)*qe(5*X)-me*(.24+j*1.34)+(1-E(.37,.83,j))*ue+fe*X+.27*A*(1-.74*me),ve=.68+.061*p.crouch+.076*we(.86*c-1.7*X),he=.022+.245*A+.57*j-ve*we(ee*X)+.133*me+.45*fe*X,ge=(.157*b-.365)*(1-E(.158,.424,X))-.154+.11*me-.46*b*(1-E(.045,.285,X));let de=Ae(Ae(ze,he,Z),ge,O)+F*(.1+.14*y)*we(c-X*4)*X*(1-.8*P);de-=(1.27-.37*p.motion.waking)*ie*(.46+we(Vt*X));const Se=(R?R.side:.21)+p.motion.carry+F*.63*we(c*.65-X*2)*(.32+X*.61);let ye=Ae(Se*(1-.42*Z)*(1-.47*oe),.098+E(.035,.537+.023*b,X)*3.161+.312*me+.12*p.motion.settle*E(.45,.89,X)+.105*me*qe(.739*c)*(1-T),O);if(u&&(ye-=p.motion.lounge*E(.095,.755,X)*(.4+.42*me)),ye+=p.motion.shimmy*.29*(1-X),ye+=F*(.17*we(c*1.3-X*3)*X*(1-.95*P)+me*.22*we(c*2-X*5)*(1-T)*(1-.68*P)),de+=F*(me*.12*we(c*1.8)*(1-T)+y*.25*we(c*3-5*X)),R){const Pe=R.high*ne*(1-Z),Ke=1.105+.71*E(.06,.61,X)+1.14*E(.575,.98,X);de=Ae(de,Ke,Pe),ye+=Pe*(.32*R.side+(R.side<0?-1:1)*.94*E(.23,.85,X));const ct=R.low*ne*(1-R.flight);de=Ae(de,-.31-.65*we(Vt*X)+.49*me,ct),ye=Ae(ye,(R.side<0?-1:1)*(.27+1.67*E(.18,.97,X)),ct),de=Ae(de,.12-.17*we(Vt*X)+.33*me,ne*R.flight),ye*=1-.65*R.flight,ye+=ne*_*E(.42,.96,X),de+=ne*(.78*R.curl*(1-.82*Pe)+.21*_)*E(.48,.99,X),ye-=O*E(.38,.85,X)*(.84*I+.26*Te(_))}else ye+=me*_*(1-.8*T),de+=me*.26*_;ye-=.13*ie*we(Vt*X);const Fe=qe(D+.69-.92*X),De=ne*A*(1-.76*Z);ye+=ne*X*(.217+.287*X)*(K*.63+J*.37)*(1-.51*Z)-.137*De*Fe,ye+=ne*Z*re*(.11+.607*we(2.39*X)),de+=ne*Z*re*re*.37*me,de+=.25*De*(qe(4.88*X+.19*we(.7*c))-.142*Fe),de+=ne*Z*q*(.59*me-.127*we(Vt*X)),de+=ne*(.36*p.motion.coil*me-.18*p.motion.burst*we(Vt*X)+.25*p.motion.brake*(1-X));const Ce=p.motion.raise*(1-P)*vt(1-1.11*ie),pe=vt(Ce+1.374*(X-.48)*Ce*(1-Ce)),se=1.035+2.62*E(.014,.995,X)+.12*we(c-.7*X);if(de=Ae(de,se,pe),de-=1.48*me*ie*we(Vt*p.motion.raise)*(1-P),ye=Ae(ye,.19*p.motion.lead+.22*we(c-1.81*X)+.14*_,pe),ye+=p.motion.lead*.39*we(Vt*Ce)*X,p.meet?.hook&&(ye+=p.meet.hook*E(.33,.95,X)),x&&(de=Ae(de,x.tail+(.325+x.curl)*X*X,x.focus),ye*=1-.86*x.focus),R){const Pe=ne*(p.leap||p.deckTuck?0:1);de=Ae(de,.79+.66*we(2.46*X)-.24*me,Pe*R.alarm),ye+=Pe*R.lash*(.21+1.24*E(.05,.86,X)),de+=.92*I*E(.52,.97,X)}const et=1-E(.008,.213,X);de-=et*(.87*xe(0,de-.31)+.19*je(0,de+.28)),ye*=1-.72*et*(1-P),de+=.547*W+.344*me*I;const Ie=25-15*X,Ue=i(ae.bend,de,Ie,v),Ve=E(.061,.48,P-O)*E(.12,.58,X),tt=i(ae.turn,ye,Ie*(1-.35*Ve),v);$.set(we(tt)*qe(Ue),we(Ue),-qe(tt)*qe(Ue));const Le=ce<2?.056:.084,_e=Si+.069-.014*X-.004*P,$e=R?E(.41,.74,X)*E(.02,.48,I):0,it=E(.63,.99,P)*E(.235,.45,X)*(1-$e);if($.y=Ae($.y,je($.y,xe(-.5,(_e-C.y)/Le+.006)),it*(1-.92*me*I)*(1-.977*W)),X>.314&&C.z>-.667&&C.y<g.pos.y+.27){const Pe=E(-.08,.35,C.z),Ke=E(.073,-.324,C.z),ct=.319-.061*Pe+P*(.034+.052*Ke-.016*Pe)+.029*p.motion.settle,Ne=Math.sign(C.x||1),ft=E(-.667,-.555,C.z),_t=je(.77,(ct-Te(C.x))/Le);$.x+=Ne*ft*xe(0,_t-Ne*$.x)}if($.normalize(),u&&X>.625){const{c:Pe,s:Ke,dx:ct,dz:Ne}=u,ft=ct+Pe*C.x-Ke*C.z,_t=Ne+Ke*C.x+Pe*C.z,gt=Pe*$.x-Ke*$.z,Kt=Ke*$.x+Pe*$.z,Ee=(.34-ft)/Le;let st=Ee;for(let xt=1;xt<ko-ce;xt++)st=xe(st,Ee/(1+xt)-.093*xt);const bt=st-gt;if(_t>-.03&&bt>-.16&&Kt>-.56){const xt=E(.08,.336,Ke)*E(-.03,.17,_t)*E(-.56,.11,Kt),Tt=ro(gt,Kt),Nt=bt>.16?bt:(bt+.16)**2/.64,lt=Math.asin(xe(-1,je(.72,(gt+Nt)/xe(.001,Tt)))),mt=Ae(Math.atan2(gt,Kt),lt,xt);$.x=Tt*(we(mt)*Pe+qe(mt)*Ke),$.z=Tt*(qe(mt)*Pe-we(mt)*Ke)}}if(C.y<_e+.352){let Pe=(_e-C.y)/Le;for(let Ne=1;Ne<=je(6,ko-ce);Ne++){const ft=.01344*Ne*(Ne+1)*.5;Pe=xe(Pe,(_e-.014*Ne/ko-C.y-ft)/(Le+.084*Ne))}const Ke=.29*(1-E(.57,.96,P)),ct=Ke-Te($.y-Pe);if(ct>0&&(Pe=xe(Pe,$.y)+ct*ct/(4*Ke)),$.y<Pe){$.y=je(1,Pe);const Ne=Dn((1-$.y*$.y)/xe(1e-5,$.x**2+$.z**2));$.x*=Ne,$.z*=Ne}}if(b>.72&&ce>=7){const Pe=E(.72,.992,b)*(1-$e);$.y=Ae($.y,xe(-.54,je(.54,(_e-C.y)/Le)),Pe);const Ke=Dn((1-$.y*$.y)/xe(1e-10,$.x**2+$.z**2));$.x*=Ke,$.z*=Ke}p.tailBounds&&zc(p,C,$,Le),V.addScaledVector($,-V.dot($)).normalize();const We=new Lt().makeBasis(Na,Na.clone().cross(n[ce]),n[ce].clone().negate()),Xe=new Lt().makeBasis(V,V.clone().cross($),$.clone().negate());s[ce].set(C,new Vn().setFromRotationMatrix(Xe.multiply(We.transpose()))),C.addScaledVector($,Le)}f=!1}return{weight:l,update:m,bones:s}}const qc=4.008,Uc=.537+un,Xs=.048,qa=.252,Nn=o=>E(.298,.987,o.sit);function Is(o,t,s){const n=o*(t?.138:.143),a=s??(t?[[.47,.083],[.439,-.22],[.488,-.535],[.537,-.647]]:[[-.325,.068],[-.28,-.199],[-.469,-.435],[-.405,-.645]]).map(([j,Z])=>Uo(be(n,Z,j))),[e,i,l,h]=a,d={reach:0,press:0,curl:0,release:0},r=h.p.clone(),c=h.p.clone(),f=h.p.clone(),m=be(),g=be(),p=be(),v=be();let u=0,x=!1,w=1,b=1,z=0,T=0,A=0,L=!1,S=!1,y=0,k=0,M=0,R=0,_=0,F=0,P=0;const H=j=>Math.atan2(we(j),qe(j));function Y(j,Z,ee){const q=E(t?-.145:-.093,t?-.298:-.3,j.y),K=E(t?-.463:-.328,t?-.582:-.49,j.y),J=E(-.558,-.646,j.y-.24*(j.z-(t?.537:-.405)));Z(e,ee*(1-q)),Z(i,ee*(q-K)),Z(l,ee*(K-J)),Z(h,ee*J)}function N(j,Z,ee,q,K,J){const oe=j.padLimit??4.008,te=t?un:-un,{walk:Q,lie:re,sit:I,stretch:D,step:C,heading:V,pos:$}=j;J&&(S=L=!1,w=b=1,R=0,u=t&&j.mode==="sit"&&I>.8?1:0);const{cycle:ce,cadence:X}=j.motion,ae=j.motion.gallop||0,me=(o===1?0:.5)+(t?.23+.226*ae:0),le=(ce-me+2)%1,O=(t?.611:.599)-.041*j.motion.pivot-.024*E(.7,1.7,Te(C))-.224*ae;let ie=0;const ne=h.p.clone();ne.z+=te;const W=j.motion,fe=W.paws[(o>0?2:0)+(t?0:1)],ue=o===W.restSide?.465:0,ze=ue&&u?.088*u*E(.451,.652,re)*E(.936,.652,re):0,ve=t?je(1,re+(W.wristFold??W.waking)+ze):re+I,he=fe.fromRest||0,ge=E(ue+.044,ue+.485,ve),de=Ae(ge,1,he),Se=E(ue,ue+.529,ve),ye=t?(1-he)*ge*(1-fe.extend)+(fe.remaining||0):de,Fe=t&&o===W.restSide?ye:0;ne.z+=o*(t?.026:-.029)*(1-de)*(t?1-fe.extend:1),ne.z+=fe.z+(t?ye*.298-.209*Fe:de*.454),t&&(ne.x-=W.restSide*(.024*ye+.061*Fe));const De=t&&j.maddie&&!j.deckTuck,Ce=De?0:E(.014,.687,j.sleep),pe=Fe*Ce,se=t?ye-Fe:0;ne.z+=.158*pe+.042*(Fe-pe)-.032*se;const et=t&&j.deckTuck||0;ne.z-=et*(.218*se+.112*Fe+.046*u*(1-de)),ne.x-=o*(.024*se+.026*pe),ne.y+=Fe*.029*we(Vt*Ce),ne.x+=o*fe.extend*(t?.027:0),ne.y+=fe.lift,ne.x+=o*(t?.032*ye:.031*de),ne.y+=(t?.077*(1-he):.061)*we(Vt*Se);const Ie=fe.knead,Ue=Ie?.ahead||0,Ve=De?E(.28,.652,W.waking):0,tt=De?E(.51,1,Fe)*(1-E(0,.81,Ue)):0,Le=tt*(1-Ve),_e=De?se*(1-Ue):0;if(De&&(ne.y+=.034*tt*we(Vt*Ve),ne.z-=.112*Le+.055*_e,ne.z+=.086*Fe*Ue*(1-Ue),ne.x-=o*(.014*Le+.006*_e)),t){const Me=o===W.restSide,Be=j.mode==="nap"||j.mode==="lie",at=q.foot.pos.y-q.foot.p.y<.001,pt=!fe.lift&&!fe.extend&&h.pos.y-h.p.y<.001,At=j.mode==="sit"&&I>(Me?.385:.667)&&at&&pt;if(de===1&&!he?u=j.mode==="sit"?1:0:At||u&&(Be||j.mode==="sit")?u=je(1,u+ee/.176):!Be&&j.mode!=="sit"&&I<(Me?.771:.992)&&(u=xe(0,u-ee/.173)),u){const wt=E(.087,.913,u)*(1-de);ne.z-=(.205+(Me?.027:-.019))*wt,ne.x-=o*(Me?.015:.004)*wt,ne.y+=.062*we(Vt*E(0,1,u))*(1-de)}Object.assign(d,Ie),ne.x+=o*(.043*Fe-.019*se)*Ue,ne.y+=.064*Ie.lift-.004*d.press,ne.z+=(.113+.104*Fe)*Ue}const $e=Me=>Mo(Me,V).add($),it=Me=>(Me.x=xe(-oe,je(oe,Me.x)),Me.z=xe(-oe,je(oe,Me.z)),Me),We=!j.leap&&!u&&W.gait>0&&Se<.017&&W.reach<.018&&fe.lift<1e-4;if(J&&We){const Me=O*.5-je(le,O);ne.z+=xe(-.44,je(.44,C*Me/xe(1,X)))}if(!We||!S){ne.x=xe(.061,je(.446,ne.x*o))*o;const Me=qe(V),Be=we(V),at=(At,wt)=>Te(wt)<.001?2:(oe-Math.sign(wt)*At)/Te(wt),pt=ne.z>=0?1:-1;ne.z=pt*je(Te(ne.z),at($.x+Me*ne.x,pt*Be),at($.z-Be*ne.x,pt*Me))}if(S&&!We&&(p.copy(L?v:r).sub($),Mo(p,-V).sub(ne),R=H(_-V),x=t&&W.gatherPads,w=W.gatherPads&&!t&&o===W.lead?-1.16:0),!We)r.copy($e(ne.clone())),_=V,S=!1,L=!1;else if(!S){const Me=$e(ne.clone());(J||r.distanceToSquared(Me)>.008||r.y>h.p.y+.001)&&(r.copy(it(Me)),_=V),r.y=h.p.y,S=!0}const Xe=Mo(r.clone().sub($),-V),Ke=o*Xe.x<-.016||o*Xe.x>.385||Xe.z<h.p.z+te-.393||Te(H(V-_))>.485?je(.505,O):O,ct=!t&&j.mode==="walk"&&ve>=.019;if(We&&le>je(.48,O)&&(L||!ct&&le>=Ke&&(J||le<.777)&&W.gait>.395)){const Me=!L;Me&&(L=!0,y=J?Ke:xe(Ke,le-ee*X),c.copy(r),F=_),ie=vt((le-y)/(1-y)),Me||j.mode==="play"||j.mode==="stretch"?A=j.targetStep:A+=xe(-ee*26,je(ee*26,j.targetStep-A));const Be=E(.33,1.25,Te(A)),at=(1-le+.485*O)/Ae(X,xe(1.34,j.pace),Be),pt=E(.14,1.68,Te(j.yawRate))*(1-Be*.53),At=Ae(C,A,.68-.48*W.turnOut),wt=Math.sign(W.bearing)*je(.69,Te(W.bearing)*1.06,at*.82*xe(Te(j.yawRate),1.28)),Mt=Ae(xe(-.68,je(.68,j.yawRate*je(at,.52-.27*Be))),wt,W.turnOut),no=At*at;m.copy(h.p),m.z+=te+o*(t?.026:-.029)*(1-Q),m.x*=1-.155*Q+.66*pt+(t?.166*W.turnOut:0),m.z-=o*Math.sign(j.yawRate)*pt*(t?.126:.095),Mo(m,V+Mt).add($),m.x+=no*we(V+Mt*.5),m.z+=no*qe(V+Mt*.5);const jo=Me?1:E(.81,.32,ie)*(1-Dt(-24*ee)),rn=Mo(m.clone().sub(q.planted),-V-Mt),Ms=E(t?.498:.385,t?.253:.155,Te(rn.z));if(rn.x+=o*je(.11+.31*E(1.67,.68,Te(j.yawRate)),xe(0,.182-o*rn.x))*Ms,f.lerp(Mo(rn,V+Mt).add(q.planted),jo),t&&j.toy){const Mn=j.toy.x-f.x,va=j.toy.z-f.z,Rs=we(V+Mt),Ls=qe(V+Mt),ba=Mn*Rs+va*Ls,ka=xe(0,.29-ba)*E(.402,.204,Te(Mn*Ls-va*Rs))*E(-.45,-.17,ba);f.x-=Rs*ka,f.z-=Ls*ka}const $n=q.planted,zs=f.x-$n.x,Ts=f.z-$n.z,ma=Dn(zs*zs+Ts*Ts),ga=t?.244:.226;if(ma<ga){const Mn=ga/xe(1e-4,ma)-1;f.x+=zs*Mn,f.z+=Ts*Mn}it(f),P+=H(V+Mt-P)*jo;const ya=c.distanceTo(f)+.073*Te(H(P-F)),Ci=je(t?.124:.103,.022+ya*.118)+.024*pt+.038*W.burst;k=Ae(k,Ci*E(.001,.008,ya),jo);const Xn=E(.037,.957,ie),xa=Xn+.22*Xn*(1-Xn)*(1-2*Xn);r.lerpVectors(c,f,xa);const bn=f.x-c.x,kn=f.z-c.z,As=$n.x-c.x,Ss=$n.z-c.z,Wn=vt((As*bn+Ss*kn)/xe(1e-5,bn*bn+kn*kn)),wa=(As-Wn*bn)**2+(Ss-Wn*kn)**2,ji=o*((Wn*bn-As)*qe(V)-(Wn*kn-Ss)*we(V)),Di=je(.224,xe(0,.227-ji))*E(.109,.049,wa);M=Ae(M,Di,jo),k=xe(k,.16*E(.061,.017,wa)),_=F+H(P-F)*xa}else L&&(r.copy(f),_=P,L=!1),ie=0;const Ne=we(Vt*ie)*(1.19-.42*ie),ft=Ne*E(.02,.113,k),_t=E(.009,.103,Ne*k),gt=ft*E(.848,.447,ie),Kt=E(.604,.795,ie)*E(.97,.828,ie)*E(.035,.089,k),Ee=We?Mo(r.clone().sub($),-V):ne;if(!We&&w<1&&(x&&j.mode==="stretch"?w=fe.extend:w=je(1,w+ee/.173),Ee.addScaledVector(p,1-E(.041,.946,w)),!x||j.mode!=="stretch")){const Me=W.gatherPads?.041*E(.002,.043,p.length()):.046*E(.011,.086,p.length());Ee.y+=Me*we(Vt*xe(0,w))*E(.118,.014,p.y)}if(Ee.y+=Ne*k,Ee.x+=o*.018*Ne*E(.007,.04,Ne*k),Ne){const Me=t?je(.218,xe(0,.157-o*Ee.x))*E(.15,.68,j.crouch):0,Be=je(xe(M,Me),xe(0,.339-o*Ee.x));Ee.x+=o*Be*Ne*Ne*(1.82-.82*Ne)*E(.006,.06,k)}const st=We?H(_-V):R*(1-E(0,1,w));if(t&&j.toy&&ie>0){const Me=Mo(j.toy.clone().sub(r),-V),Be=ro(Me.x,Me.z),at=xe(0,.225-Be)*E(.001,.014,Ne*k)/xe(.001,Be);Ee.x-=Me.x*at,Ee.z-=Me.z*at}We&&L&&$e(v.copy(Ee));const bt=t&&j.toy&&o===j.strikeSide&&(j.swat||j.pawLift);if(bt)Ee.y=Ae(Ee.y,h.p.y,j.swat)+j.pawLift,Ee.x=Ae(Ee.x,j.reachX,j.swat),Ee.z=Ae(Ee.z,j.reachZ,j.swat),g.copy(Ee),z=j.pawLift,T=j.swat,b=j.swat>.012||j.pawLift>.004?0:1;else if(b<1){b=je(1,b+ee/.19);const Me=.047*we(Vt*b)*E(.035,.23,Ee.distanceTo(g));Ee.lerp(g,1-E(0,1,b)),Ee.y+=Me}const xt=t&&(o===j.meet?.paw?.side?j.meet.paw:j.meet?.brace);if(xt){const{weight:Me,x:Be,y:at,z:pt}=xt;Ee.x=Ae(Ee.x,Be,Me),Ee.y=Ae(Ee.y,at-.727,Me),Ee.z=Ae(Ee.z,pt,Me),xt.grip&&Object.assign(d,xt.grip)}const Tt=K?.pad?.(t,o);Tt&&(Ee.x+=Tt.x??0,Ee.y+=Tt.y,Ee.z+=Tt.z),t&&(W.frontPads??=[be(),be()],$e(W.frontPads[o>0?1:0].copy(Ee)));const Nt=bt?1:1-E(0,1,b),lt=Nt*z,mt=E(.15,1.21,j.crouch)*(1-vt(re+D+W.waking)),po=t?E(.8,.05,Q+re+D+mt+W.waking):0,oo=Ee.z-h.p.z-te,dt=e.p.clone().applyMatrix4(Z.m);dt.x+=(Ee.x-n)*.31*Q*(t?1-.81*mt:1);const Yo=E(.001,.119,le)*E(.336,.153,le),Gt=E(.29,.521,le)*E(.773,.553,le);if(dt.y+=Q*((t?.024:.021)*qe(nn*(le-.35))-.021-.028*Yo+.021*Gt),dt.z+=Q*(oo*(t?.412:.22)+.026*we(nn*(le+.154))),dt.x+=o*(t?.014*re:.011*(re+I)+.023*W.burst*E(.31,.093,oo)),t){const Me=Nn(j),Be=o*Me*W.seatLoad;dt.y-=Me*(Xs+.0135+.011*W.offerChin)+.008*Be,dt.x-=.021*Me*W.seatLoad,dt.z-=.022*Me*W.offerChin-.009*Be,dt.y+=fe.lift*.22+o*.025*W.shift+.35*lt,dt.z+=.056*fe.extend+.049*Nt*T+.042*gt,dt.y+=.031*ft+.028*Ie.lift-.012*d.release-.017*d.press,dt.z+=.04*Ue-.024*Ve*ye}else dt.z-=.058*fe.extend;const Re=Ee.clone(),Ao=Ae(vt(re+I),de,.51),Co=we(Vt*de),$t=t?0:E(.02,.632,ve)*(1-de),Oe=t?0:E(.926,.428,ve)*E(.077,.757,de);t?Re.x+=o*(.011*ye+.089*Fe-.008*pe):Re.x+=.028*W.settle+o*(.045*Co-.008*(re+I));const Ge=(t?.612*_t*gt-.088*Kt:_t*ft*(.847-1.09*ie))+(Tt?.roll??0)+(xt?.flex??0),Je=xt?.wrist??Ge*.619,ut=vt(re+D+.69*W.waking);Re.z+=t?Ae(-.049*qe(Je)+.115*we(Je),-.153,ut):Ae(-.08,-.258,Ao)-.048*re-.078*Q*Ne,Re.y+=t?Ae(.124*qe(Je)+.049*we(Je),.015,ut):Ae(.25,-.005,Ao);const Ze=Q*(Gt-.45*Yo);if(t)Re.x+=o*(.031*(Fe-pe)+.023*se),Re.z+=.009*Ze-.021*mt*gt,Re.z+=.052*Fe-.043*pe-.073*fe.lift-.28*lt,Re.z+=et*(.054*se+.038*Fe),Re.x+=o*(.016*Le+.009*_e),Re.z+=.11*Le+.049*_e,Re.y-=.023*mt+.21*lt,Re.x+=o*(.012*mt+(.16-.21*E(.112,.317,o*Ee.x))*lt-.008*po),Re.y+=.007*ye-.007*pe-.009*se,Re.y-=.018*D+.022*re,Re.z-=(.011+.045*Fe)*Ue,Re.x+=o*(.017-.069*Fe)*Ue,Re.y+=.026*d.curl-.003*d.release-.024*Ie.lift;else{const Me=Nn(j);Re.x+=o*.024*Me,Re.z+=.008*Me+.072*$t-.036*Oe,Re.y+=.061*Oe+.003*$t,Re.z+=.139*fe.extend+.053*Ze+.024*ft,Re.y-=.022*fe.extend+.021*Yo*Q+.025*ft}const rt=t?Q*E(.018,-.15,o*Ee.x)*E(.003,.069,Ne*k):0;let Ot=0;if(Q>.025){const Me=Mo(q.planted.clone().sub($),-V),Be=Ee.z-Me.z,at=E(.199,-.009,o*(Ee.x-Me.x))*E(.418,.244,Te(Be))*E(.025,.46,Q);Ot=at*(E(-.158,.158,Be)*2-1),t?(Re.x+=o*(.043*at+.071*rt+.097*mt*E(.027,-.143,o*Ee.x)),Re.z+=.039*Ot):(Re.x+=o*(.061*at+.089*E(.067,-.131,o*Ee.x)*E(.025,.48,Q)),Re.z+=.045*Ot)}if(K&&t){const Me=E(.628,.428,Re.distanceTo(dt))*(K.brace??K.focus);dt.y+=.131*Me,dt.x+=o*.061*Me}const kt=t?.367:.297,Pt=t?.356:.363,Zt=Re.clone().sub(dt),Qt=xe(1e-4,Zt.length()),So=vt((kt*kt-Pt*Pt+Qt*Qt)/(2*Qt*Qt)),mo=kt*kt-So*So*Qt*Qt,wn=Dn(.5*(mo+Dn(mo*mo+16e-6))),an=be(0,Zt.z,-Zt.y).normalize();if(an.z<0&&!xt?.intercept&&an.negate(),t){const Me=E(.17,.051,o*Re.x),Be=Q*E(.242,.478,oo)*E(.228,.083,o*Ee.x),at=(.091+.097*E(.07,-.093,o*Re.x)+.33*Be)*mt+(.39+1.27*Me)*lt;an.applyAxisAngle(Zt.clone().normalize(),o*at)}const Et=yn(dt,Re,So).addScaledVector(an,wn*(t?-1:1));Et.x+=o*(.019*po+.03*rt);const Jo=vt(re+(t?D+.68*W.waking:I)),lo=t?be(n*(1.2+.159*re),-.611+.063*D,.276+.253*D+.2*D*fe.z-.043*Fe+.052*pe):be(n*1.17+.047*W.settle,-.322-.119*re+.017*W.settle*o,-.031+.088*I);if(!t){const Me=Nn(j),Be=.58+.42*o*W.restSide;lo.x+=o*(.036+.031*Be)*Me,lo.z+=(.083+.015*Be)*Me,lo.y-=(.028+.015*Be)*Me}if(lo.z+=te+.034*se+.017*(Fe-pe),lo.z-=et*(.084*se+.057*Fe),t){const Me=E(.11,.86,D)*E(.06,.58,oo);lo.lerp(yn(dt,Re,.487).add(be(0,-.021,0)),Me)}if(Q>.001){const Me=E(.112,-.077,o*Ee.x);Et.x+=o*Me*(t?.108:.079)*E(.011,.35,Q),Et.z+=.041*Ot}t&&(lo.z+=.069*Ue,lo.y+=.022*Ie.lift);const Yn=t?E(.371,.748,W.waking)*E(.001,.339,fe.extend):0,Gn=xe(he,Yn)*E(.026,.288,W.reach);if(Et.lerp(lo,Jo*(1-.34*$t)*(1-Gn)),Et.y=xe(Et.y,-.61),$t){const Me=Et.distanceTo(Re);Et.lerp(Re,.86*$t*xe(0,1-Pt/Me))}if(t&&Jo<1&&(Q||mt||Nt)){const Me=Et.distanceTo(Re),Be=Et.distanceTo(dt),at=Ee.z-Et.z,pt=Math.atan2(at,Et.y-Ee.y),At=Math.atan2(Ee.z-Re.z,Re.y-Ee.y),wt=E(.015,.27,Q+mt+Nt)*(1-Jo),Mt=E(.107,.312,at)*wt*(.43+.19*E(.06,.29,oo)),no=At+Mt*xe(0,je(1.32,pt)-At),jo=ro(Re.z-Ee.z,Re.y-Ee.y);Re.y=Ee.y+jo*qe(no),Re.z=Ee.z-jo*we(no),Mt&&(Et.sub(Re).setLength(Me).add(Re),Et.sub(dt).setLength(Be).add(dt))}De&&(Et.z+=.067*se*(1-.43*Ue)*(1-Ve)),t||(Et.x+=o*.031*Co),e.link(dt,Et,i),i.link(Et,Re,l),l.link(Re,Ee,h);const vn=1-Ue,Qe=.137*d.release-.074*d.reach+.019*d.press;h.set(Ee,fo(Ge+fe.flex+.16*Fe*vn+1.06*lt-.119*pe+Qe+.082*Le,st+o*(.05+Jo*.09)-W.restSide*(1.06*Fe-.197*pe-.3*se)*vn-o*(1.05*Le+.35*_e),o*((.27*Fe-.09*pe-.169*se)*vn+.195*Le)))}return{bones:a,weight:Y,solve:N,side:o,fore:t,foot:h,planted:r,knead:d}}function kl(o){const t=o.geometry,s=jc(t);Nc(t);const n=Or(t),a=ac(t),e=t.attributes.position.count,{articulate:i,toeOcclusion:l}=Lc(t),h=O=>{const ie=new Uint8Array(e).fill(246);return ie.set(s(O)),l(ie)},d=t.attributes.position,r=t.attributes.normal,c=d.clone(),f=r.clone(),m=d.count,g=Da(c.array),p=be(),v=Uo(be(0,.04,-.31)),u=Uo(be(0,.04,.04)),x=Uo(be(0,.04,.41)),w=Uo(be(0,.24,.586)),b=Uo(be(0,.417,.692)),z=[-1,1].map(O=>Uo(be(.193*O,.613,.73))),T=[-1,1].map(O=>Uo(be(.152*O,.686,.72))),A=[-1,1].flatMap(O=>[Is(O,!0),Is(O,!1)]),L=Ba(),S=[v,u,x,w,b,...z,...T,...L.bones,...A.flatMap(O=>O.bones)],y=new Uint8Array(m*8),k=new Float32Array(m*8),M=new Uint8Array(m),R=new Float32Array(m*3),_=be(),F=new Float32Array(m*2);for(let O=0;O<m;O++){const ie=_.fromBufferAttribute(c,O),{x:ne,y:W,z:fe}=ie,ue=Te(ne),ze=(ft,_t)=>{if(_t<1e-6)return;const gt=O*8+M[O]++;if(M[O]>8)throw Error("too many skeletal influences");y[gt]=S.indexOf(ft),k[gt]=_t};let ve=E(-.44,-.556,fe)*E(.098,.056,ue);W<-.22&&ue>.06&&(ve=0),fe<-.558&&(ve=1),ve*=xe(E(.046,.115,W),E(-.478,-.513,fe));const he=ve?L.weight(ie,ze,ve,F,O):null;let ge=E(.12,-.265,W)*E(.065,.295,Te(fe-.054))*E(.015,.13,ue+E(-.25,-.36,W)*.095);W<-.36&&(ge=1),ge>0&&A[(ne>0?2:0)+(fe>.08?0:1)].weight(ie,ze,ge*(1-ve));const de=(1-ve)*(1-ge),Se=E(.547,.76,fe)*E(.44,.311,W),ye=E(.273-.094*Se,.416+.014*Se,W+.64*(fe-.611)),Fe=E(.043,.281,W+.67*(fe-.585)),De=E(.51,.594,W+.23*(ue-.126))*E(.068,.136,ue),Ce=E(.02,.39,fe),pe=E(.041,-.307,fe),se=E(.521,.695,W+.103*(ue-.161))*E(.056,.217,ue-.14*(W-.616))*E(.834,.739,fe-.6*(W-.605)),et=E(.635,.734,W-.13*(ue-.187)),Ie=ye*de*se;ze(z[ne>0?1:0],Ie*(1-et)),ze(T[ne>0?1:0],Ie*et),ze(b,(1-se)*ye*de),ze(w,Fe*(1-ye)*de);const Ue=(1-Fe)*(1-ye)*de;ze(x,Ce*Ue),ze(v,pe*Ue),ze(u,(1-Ce-pe)*Ue);const Ve=E(.55,.83,fe)*E(.16,.36,W),tt=E(.24,.63,fe)*E(.46,.12,W),Le=be(ne*.32,-.34-.53*E(.25,-.15,W),-1);Le.lerp(be(.21*ne,-1,-.24),tt),Le.lerp(be(0,-1,.04),ge),Le.lerp(be(0,-.37,1),E(-.558,-.678,W));const _e=be(ne*5.4,(W-.43)*6.8,-.36).normalize(),$e=E(.41,.53,W);_e.lerp(be(ne*3.8,$e*1.23-.28,-.63),E(.39,.5,W));const it=E(1.98,.96,ro((ue-.086)/.043,(W-.468-.19*(ue-.086))/.03))*E(.77,.858,fe);_e.lerp(be(Math.sign(ne)*.86,Ae(-.47,.44,E(.43,.5,W)),-.55),it);const We=E(.837,.915,fe)*E(.313,.35,W)*E(.412,.376,W);if(We){const ft=E(.003,.053,ue),_t=E(.34,.383,W+.003*we(414*ne));_e.lerp(be(Math.sign(ne)*(.42+.55*ft),-.71+.46*ft+.41*_t,-.48),We)}const Xe=E(.061,.134,ue)*E(.323,.399,W)*E(.47,.419,W)*E(.71,.817,fe);_e.lerp(be(Math.sign(ne)*.88,.045+1.23*(ue-.086),-.89),Xe),Le.lerp(_e,Ve);const Pe=ue-.19-.19*(W-.617);Le.lerp(be((.16-Pe*6)*Math.sign(ne),.9,-.24),De);const Ke=fi(ne,W),ct=ui(Ke,W,fe,f.getZ(O),Math.sign(ne)*f.getX(O)),Ne=we(103*(W+.39*Ke)+.47*we(ne*113+26*W));if(Le.lerp(be(-Math.sign(ne)*.95,.054+.287*Ne,.49+.12*Ne),E(.08,.61,ct)),De){const ft=di(ne,W,fe,f.getZ(O));Le.lerp(be(.89*Math.sign(ne),-.286+.135*Ne,.104),E(.024,.58,ft))}if(fe<-.423&&fe>-.5){const ft=E(.087,.021,ro(ne,W-.017));Le.lerp(be(ne+.22*(W-.017),W-.017-.22*ne,-.003).normalize(),ft)}he&&Le.lerp(he,ve),Le.normalize().toArray(R,3*O)}t.setAttribute("bindPoint",c),a.paint(F),t.setAttribute("coatSite",new Yt(F,2));const P=fc(t,A),H=Dc(t,A),Y=rc(t,A),N=dc(t,A),j=Br(c,n),Z=Vr(o,n),ee=.0068,q=new Lt().makeTranslation(0,ee,0),K={m:new Lt},J=[];for(let O=0;O<m;O++){const ie=Te(c.getX(O)),ne=c.getY(O),W=c.getZ(O),fe=E(.451,.399,ne)*E(.161,.068,ie),ue=E(.237,.298,ne)*E(.731,.897,W),ze=F[2*O]<0?E(.011,.025,F[2*O+1]):1,ve=E(.887,.949,W)*E(.053,.022,ie),he=E(.349,.397,ne)*E(.445,.404,ne),ge=E(.342,.36,ne)*E(.382,.362,ne)*E(.018,.006,ie),de=fe*ue*ze*(ee+.0028*E(.325,.301,ne)+ve*(.0036*he-.0037*ge));de>0&&J.push({k:3*O,amount:de})}const oe=La(t),te=$r(t),Q=hc(t,L),re=uc(t,b,v,u,x,A,L),I=512,D=Math.ceil(m/I),C=I*D*4,V=new Float32Array(C*4),$=new xn(V,I,D*4,aa,dn);function ce(O,ie,ne){const W=d.array,fe=r.array,ue=ne.shape(O),ze=f.array,ve=.172*xe(0,O.jaw);for(let he=0;he<m;he++){let ge=0,de=0,Se=0,ye=0,Fe=0,De=0,Ce=0,pe=0,se=0,et=0,Ie=0,Ue=0;for(let it=he*8,We=it+M[he];it<We;it++){const Xe=S[y[it]].m.elements,Pe=k[it];ge+=Xe[0]*Pe,de+=Xe[1]*Pe,Se+=Xe[2]*Pe,ye+=Xe[4]*Pe,Fe+=Xe[5]*Pe,De+=Xe[6]*Pe,Ce+=Xe[8]*Pe,pe+=Xe[9]*Pe,se+=Xe[10]*Pe,et+=Xe[12]*Pe,Ie+=Xe[13]*Pe,Ue+=Xe[14]*Pe}const Ve=he*3,tt=he*4;let Le=ue[Ve],_e=ue[Ve+1],$e=ue[Ve+2];if(j[he]){const it=ve*j[he],We=_e-.369,Xe=$e-.766;_e=.369+We*qe(it)-Xe*we(it),$e=.766+Xe*qe(it)+We*we(it)}W[Ve]=Le*ge+_e*ye+$e*Ce+et,W[Ve+1]=xe(Si-.006,Le*de+_e*Fe+$e*pe+Ie),W[Ve+2]=Le*Se+_e*De+$e*se+Ue,Le=ze[Ve],_e=ze[Ve+1],$e=ze[Ve+2],fe[Ve]=Le*ge+_e*ye+$e*Ce,fe[Ve+1]=Le*de+_e*Fe+$e*pe,fe[Ve+2]=Le*Se+_e*De+$e*se,Le=R[Ve],_e=R[Ve+1],$e=R[Ve+2],V[tt+2*C]=Le*ge+_e*ye+$e*Ce,V[tt+2*C+1]=Le*de+_e*Fe+$e*pe,V[tt+2*C+2]=Le*Se+_e*De+$e*se,V[tt+2*C+3]=0}Y(O),P(O),N(O),O.meet?.press&&wc(W,O),ne.brush.press(O),H(V,C,()=>{te(O,b),a.pose(O,b);const he=b.m.elements;for(const{k:ge,amount:de}of J)W[ge]+=he[4]*de,W[ge+1]+=he[5]*de,W[ge+2]+=he[6]*de},O),K.m.multiplyMatrices(b.m,q),Z(O,K),i(O,A,V,C),Q(O,V,C),ie?.apply(!0),re(V),d.needsUpdate=r.needsUpdate=$.needsUpdate=!0}t.boundingSphere=new Ja(be(),2.9);const X={lastRoot:be(),lastTime:void 0,shape:g,tail:L,brush:oe};function ae(){const O={lastRoot:be(),lastTime:void 0,shape:Da(c.array),legs:A.map(ne=>Is(ne.side,ne.fore,ne.bones)),tail:Ba(L.bones),brush:La(t)},ie=A.map(ne=>ne.foot.p.clone());return{brush:O.brush,pose(ne,W,fe){for(let ue=0;ue<A.length;ue++)A[ue]=O.legs[ue],A[ue].foot.pos.copy(ie[ue]);me(ne,W,fe,O);for(let ue=0;ue<A.length;ue++)ie[ue].copy(A[ue].foot.pos)}}}function me(O,ie,ne=!0,W=X){const{lastRoot:fe,lastTime:ue}=W,{time:ze,sit:ve,lie:he,sleep:ge,walk:de,stretch:Se,phase:ye,breath:Fe,lift:De}=O,Ce=O.resident&&ue!==void 0&&(ze-ue>ie+.05||ze<ue||fe.distanceToSquared(O.pos)>.25);if(Ce)for(const Ze of A)Mo(Ze.planted.copy(Ze.foot.p),O.heading).add(O.pos);W.lastTime=ze,fe.copy(O.pos);const pe=O.leap?mc(O.leap):O.defense?yc(O):O.litter?kc(O):O.meet?.hop?xc(O.meet.hop):O.meet?.body;p.setScalar(1.05+.114*E(2.3,.5,O.age??5));const se=O.motion,et=ye*nn,Ie=de*we(et)*.031,Ue=nn*(se.cycle-.52),Ve=nn*(se.cycle-.28),tt=de*(1-.45*E(1.4,2.7,se.cadence)),Le=tt*qe(Ue),_e=tt*qe(Ve),$e=xe(-1,je(1,O.yawRate*.475))*de,it=tt*we(Ue-.52),We=.032*se.weight+.034*se.offset+(O.meet?.tilt||0),Xe=se.inspect*(.87+.13*we(ze*14)),Pe=se.listen*(1-.57*de),Ke=.088*(1-he)*(1-Se)*(1-se.waking),ct=Fe*.012,Ne=se.shimmy,ft=.086*se.drive-.058*se.draw+.063*se.burst-.033*se.coil+(O.meet?.thrust||0),_t=.045*se.drive+.021*se.draw+.033*se.coil+.091*se.brake,gt=.045*se.burst-.074*se.coil-.012*se.brake,Kt=se.restSide*Nn(O),Ee=pe?.sideStep??0;v.set(be(Ee-.01*Kt+.067*Ne+.034*_e-.04*se.shift+.052*se.settle-We*.52,.04+Ke*(1-ve)+.194*se.raise-.078*se.trail-.532*ve-.54*he-.113*O.crouch-.017*se.draw+gt+.018*tt*qe(2*Ve)+De*.115+(pe?.hipY??0),-.31-un+ve*.201+.076*he-.036*se.raise-.089*se.trail+.038*se.follow-.026*se.burst-.029*se.coil+.042*se.brake+(pe?.hipZ??0)),fo((pe?.hipPitch??pe?.pitch??0)+.49*se.raise-.23*se.trail-ve*.49+De*.116,-Ie*1.5-.085*se.settle-.096*Ne-.019*Kt,.014*Kt+.092*se.settle-.92*We-.126*Ne)),O.meet?.press&&Oa(v,O.meet.press.hip);const st=Nn(O),bt=st*E(.48,1.63,Te(O.yaw)),xt=bt*Math.sign(O.yaw),Tt=se.seatLoad*st,Nt=se.offerChin*st,lt=.082*Tt+.023*se.pressSide*st,mt=.018*st+.054*Nt+.027*Te(Tt),po=O.deckTuck||0,oo=O.maddie?E(.86,.998,he)*(1-.64*ge):0,dt=.04+Ke+(Xs-.019)*st+ct-.453*he-.036*ge*he-.297*se.waking-.379*Se-.023*se.brace+.024*se.arch-.086*Xe*(1-.24*st)-.179*O.crouch+.014*tt*qe(2*Ue)-po*(.036*st+.013*he)-.032*oo,Yo=.41+un-qa*st-.049*ve-.001*he-.092*Se-.024*se.brace+.075*se.forward+.049*Xe-po*(.031*st+.072*he);x.set(be(Ee+.039*Le-.009*Ne+.055*se.shift+We+.019*Pe+.04*$e+.017*se.rollIn+.029*se.leanOn+lt+.029*xt,dt+(pe?.chestY??0)-_t+.015*se.advance+.012*Nt-.023*Te(Tt),Yo+(pe?.chestZ??0)+ft+.029*se.advance+mt),fo((pe?.chestPitch??pe?.pitch??0)+.057*se.drive-.068*Nt-ve*.38-.077*st+Se*.66-.12*se.arch,Ie*1.4-.094*se.rollIn+.112*Pe+.095*$e+.033*Ne+.171*Tt+.142*xt,O.lean*.074-.153*Tt-.059*se.rollIn-.082*se.shift-We+.071*se.settle-.049*se.leanOn-.078*$e+.061*it),be(1+Fe*.025,1+ct,1)),O.meet?.press&&Oa(x,O.meet.press.chest);const Gt=yn(v.pos,x.pos,.48);Gt.y+=pe?.arch??0,Gt.y+=.066*ve+.078*se.arch-.067*se.raise+.047*he+.036*De+.045*O.crouch,Gt.y+=.055*se.coil-.061*se.burst+.069*se.brake,Gt.z-=.019*ve+.014*st,Gt.y-=.032*st,Gt.x-=.049*se.settle+.031*Tt+.011*Kt,Gt.y+=.012*st,Gt.z-=.013*st,u.set(Gt,fo((pe?.pitch??0)-.6*ve+.08*st+.73*Se-.16*se.trail+.103*De,.062*xt,0),be(1+ct+.104*ve+.051*st+.104*he,1+ct+.082*ve+.047*st+.187*he,1.26-.205*ve-.073*he));const Re=be(.53*Ie+.086*$e+O.lean*.087+.058*se.shift+We+.069*Pe,.417+Ke+.041*ve-.564*he-.362*se.waking-.598*se.bow-.145*Xe+.036*Te(se.interest)+.036*se.arch-.263*ge-.23*O.crouch+ct*.79-.024*de+.022*de*we(2*et)+O.chin*.055+O.nudge*.023,.692+un-.102*ve+.047*he+.078*se.waking+.118*se.reach-.205*se.bow+.071*se.forward+.056*Xe-.045*Te(Pe)+.031*ge+.042*O.crouch+O.nudge*.043),Ao=st-bt;Re.y+=(Xs+.028)*st-(.045-.022*se.interest)*Ao,Re.z-=st*(qa+.046)-.042*Ao,Re.y-=.073*oo,Re.z-=.062*oo,Re.x+=.021*se.restSide*oo,Re.y-=po*(.112*st+.036*he),Re.z-=po*(.031*st+.113*he),Re.x+=.009*se.leanOn+.86*lt+.075*xt,Re.z-=.13*bt;const Co=E(.052,.475,O.pitch)*bt;Re.x+=.06*Co*Math.sign(O.yaw),Re.y+=.024*bt+.065*Co,Re.y-=.014*Te(Tt),Re.z+=.86*mt,Re.z+=.014*se.advance,Re.y-=.63*_t+.009*se.follow,Re.z+=.78*ft+.024*se.follow;const $t=(O.drawBack||0)*(1-se.drive*.31)*(1-he);Re.z-=.065*$t,Re.y-=.021*$t;const Oe=fo(O.pitch-O.chin*.19+.24*ge+.027*Se+.039*de*we(et*2-.48),O.yaw,-O.lean*.24+O.roll-.136*se.tilt);pe&&(Re.x+=Ee*.86,Re.y+=pe.headY,Re.z+=pe.headZ,Oe.slerp(fo(pe.gaze),pe.focus*(1-(O.stationLook?.weight||0))));const Ge=E(.42,.993,ge)*he;if(Re.x+=(O.maddie?-.019:.021)*se.restSide*Ge,Re.y-=(.009+.757*ct)*Ge,Re.z-=.023*Ge,O.meet?.head){const{head:Ze,yaw:rt,pitch:Ot}=O.meet,kt=O.stationLook?.weight||0,Pt=fo(Ae(Ot,O.pitch,kt),Ae(rt,O.yaw,kt),Ze.roll),Zt=be(Ze.lateral,Ze.up,Ze.forward).multiply(p).applyQuaternion(Pt);Re.lerp(be(Ze.x,Ze.y-.727,Ze.z).sub(Zt),Ze.weight),Oe.slerp(Pt,Ze.weight)}b.set(Re,Oe,p),he&&(se.muzzle??=be(),Mo(se.muzzle.set(0,.344+ee,.849).applyMatrix4(b.m),O.heading).add(O.pos),se.muzzle.y+=o.parent?.position.y??.727);const Je=fo(O.pitch*.35+.24*ge+.58*Se-.18*ve,O.yaw*.41+.092*xt,-O.lean*.11+.39*O.roll);pe&&Je.slerp(fo(.61*pe.pitch+.39*pe.gaze),pe.focus),w.set(yn(x.pos,Re,.54),Je);for(let Ze=0;Ze<2;Ze++){const rt=z[Ze],Ot=T[Ze],kt=Ze?1:-1,Pt=O.ears[Ze],{swivel:Zt,fold:Qt,bend:So}=typeof Pt=="number"?{swivel:.81*Pt,fold:Pt,bend:0}:Pt,mo=Oe.clone().multiply(fo(-.068*Zt-.198*Qt,kt*Zt,kt*(.12*Zt-.61*Qt)));pe?.fold&&mo.multiply(fo(-.236*pe.fold,kt*.61*pe.fold,-kt*.56*pe.fold)),rt.set(rt.p.clone().applyMatrix4(b.m),mo,p),Ot.set(Ot.p.clone().applyMatrix4(rt.m),mo.multiply(fo(-So*.88-.068*Qt,0,-kt*(So+.131*Qt))),p)}for(const[Ze,rt]of A.entries())rt.solve(O,rt.fore?x:v,ie,A[Ze^2],pe,Ce);const ut=he&&se.lounge?Bc(se,S,L,t,V,C):null;W.tail.update(v,O,ie,ut?.pelvis,pe,Ce),ne?ce(O,ut,W):(Q(O),ut?.apply(!1))}function le(O){const{a:ie,b:ne,c:W}=O.face,fe=o.worldToLocal(O.point.clone()),ue=be();Bi.getBarycoord(fe,be().fromBufferAttribute(d,ie),be().fromBufferAttribute(d,ne),be().fromBufferAttribute(d,W),ue);const ze=he=>be().fromBufferAttribute(he,ie).multiplyScalar(ue.x).addScaledVector(be().fromBufferAttribute(he,ne),ue.y).addScaledVector(be().fromBufferAttribute(he,W),ue.z),ve=ue.x*F[2*ie]+ue.y*F[2*ne]+ue.z*F[2*W];return{point:fe,rest:ze(c),tail:ve>.5,current:()=>ze(d),normal:()=>ze(r).normalize()}}return{resident:ae,surface:t,brush:oe,lips:n,toeOcclusion:h,texture:$,rows:D,pose:me,legs:A,tail:L,head:b,hip:v,chest:x,bindHit:le,rest:c,normal:f,strand:R}}function Ml(o){const{index:t,attributes:s,boundingSphere:n}=o.geometry,a=s.position,e=144,i=[],l=new Int32Array(a.count);for(let g=0;g<t.count;g+=e){const p=Math.min(g+e,t.count),v=[];for(let u=g;u<p;u++){const x=t.getX(u);l[x]!==g+1&&(l[x]=g+1,v.push(x))}i.push({start:g,vertices:v,box:new ia})}const h=new To().setIndex(t);h.attributes=s,h.boundingSphere=n;const d=new Wt(h,o.material),r=new Ui,c=new Lt,f=new nt;let m=-1;return g=>{if(!g.layers.test(o.layers))return;if(m!==a.version){for(const{vertices:u,box:x}of i){x.makeEmpty();for(let w=0;w<u.length;w++)x.expandByPoint(f.fromBufferAttribute(a,u[w]));x.expandByScalar(1e-8)}m=a.version}d.matrixWorld.copy(o.matrixWorld),d.material=o.material,r.copy(g.ray).applyMatrix4(c.copy(o.matrixWorld).invert());const p=[];for(const{start:u,box:x}of i)r.intersectsBox(x)&&(h.setDrawRange(u,e),d.raycast(g,p));if(!p.length)return;const v=p.sort((u,x)=>u.distance-x.distance)[0];return v.object=o,v}}function zl(o){const t=new Vi(o,o,ei);return t.minFilter=t.magFilter=Ct,t.compareFunction=Hi,new to(o,o,{depthTexture:t,minFilter:Ht,magFilter:Ht})}function Tl(o){const{sun:t,walls:s}=o,n=o.openings.filter(r=>r.kind==="door"),a=s.filter(r=>r.outer&&r.kind!=="overhead"&&r.kind!=="wall").map(r=>{const{low:c,top:f}=Yi(r.kind,r.vertical?r.z1-r.z0:r.x1-r.x0),m=r.vertical?r.z1-r.z0:r.x1-r.x0;return{w:r,low:c,top:f,area:m*(f-c),x:(r.x0+r.x1)*.5,z:(r.z0+r.z1)*.5}}),e=t.position.clone().sub(t.target.position).normalize(),i={sunDepth:{value:null},sunMatrix:{value:t.shadow.matrix},litRoom:{value:0},key:{value:e}};function l(r,c,f){const m=c-r.x,g=f-r.z;for(const p of s){const v=p.vertical?((p.x0+p.x1)*.5-r.x)/m:((p.z0+p.z1)*.5-r.z)/g;if(!(v>0&&v<1-1e-6))continue;const u=p.vertical?r.z+g*v:r.x+m*v;if(p.vertical?u>=p.z0&&u<=p.z1:u>=p.x0&&u<=p.x1)return!1}return!0}function h(r,c,f){const m=r.vertical?f.x:f.z,g=(r.vertical?(r.x0+r.x1)*.5-c.x:(r.z0+r.z1)*.5-c.z)/m;if(!(g>0))return-1;const p=r.vertical?c.z+g*f.z:c.x+g*f.x;return(r.vertical?p>r.z0&&p<r.z1:p>r.x0&&p<r.x1)?g:-1}function d(){const r=new nt(0,1,0),c=new nt,f=new nt,m={value:0},g={...i,skyAxis:{value:r},skyWeight:m};let p=-1/0,v=0;function u(x,w){if(w-p<.033&&w>=p)return v;const b=p>w?1:1-Math.exp(-12*(w-p));p=w;let z=0,T=0;c.set(0,1e-4,0);for(const{w:A,low:L,top:S,area:y,x:k,z:M}of a){f.set(k-x.x,(L+S)*.5-x.y,M-x.z);const R=f.length();if(R>31)continue;const _=Math.abs(A.vertical?f.x:f.z)/R;if(_<.02)continue;const F=h(A,x,e);if(F>0){const H=x.y+F*e.y;H>L&&H<S&&l(x,x.x+F*e.x,x.z+F*e.z)&&!n.some(Y=>{const N=h(Y,x,e);return N>0&&N<F&&x.y+N*e.y>Gi})&&(T=1)}if(!l(x,k,M))continue;const P=_*y/(R*R+.24*y);z+=P,c.addScaledVector(f,P/R)}return r.lerp(c.normalize(),b).normalize(),m.value+=(Math.min(1.15,z*.69)-m.value)*b,v+=(T-v)*b,v}return{uniforms:g,update:u}}return{uniforms:i,daylight:d,refresh(){i.sunDepth.value=t.shadow.map?.depthTexture,i.litRoom.value=+!!i.sunDepth.value}}}const Ri=`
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
`,Jt=768;function Vc(o,t,s){const n=new vo,a=new $i,e=new sn(s.z/-s.x,s.y/-s.x),i=new Map,l=new ia;for(const p of t){if(!p.castShadow||p.material.transparent)continue;p.updateWorldMatrix(!0,!1);const v=p.geometry;if(v.boundingBox||v.computeBoundingBox(),l.copy(v.boundingBox).applyMatrix4(p.matrixWorld),l.min.x>-4.05||l.max.y<.1)continue;const u=p.material.alphaTest>0?p.material.map:null;i.has(u)||i.set(u,new Rt({uniforms:{slope:{value:e},mask:{value:u}},side:wo,toneMapped:!1,depthWrite:!1,depthTest:!1,vertexShader:`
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
      ${u?"if(texture2D(mask,surface.xy).a<.42)discard;":""}
      gl_FragColor=vec4(0.,0.,0.,1.);
     }`}));const x=new Wt(v,i.get(u));x.matrix.copy(p.matrixWorld),x.matrixAutoUpdate=!1,x.frustumCulled=!1,n.add(x)}const h=new to(Jt,Jt,{depthBuffer:!1}),d=new Uint8Array(Jt*Jt*4),r=o.getRenderTarget();n.background=new co(16777215);try{o.setRenderTarget(h),o.render(n,a),o.readRenderTargetPixels(h,0,0,Jt,Jt,d)}finally{o.setRenderTarget(r),h.dispose();for(const p of i.values())p.dispose()}const c=new Uint8Array(Jt*Jt),f=new Uint8Array(c.length);for(let p=0;p<c.length;p++)c[p]=d[p*4];const m=(p,v,u)=>{for(let x=0;x<Jt;x++){let w=0;const b=x*Jt;for(let z=-u;z<Jt;z++)w+=p[b+Math.min(Jt-1,z+u)],z>u&&(w-=p[b+z-u-1]),z>=0&&(v[x+z*Jt]=Math.round(w/(u+1+Math.min(z,u))))}};for(const p of[7,8,8])m(c,f,p),m(f,c,p+3);const g=new xn(c,Jt,Jt,ws);return g.minFilter=g.magFilter=Ct,g.needsUpdate=!0,g}function Ua(o,t,s){const{width:n,height:a,data:e}=o.image,i=Math.min(n-1.001,Math.max(0,n*t-.5)),l=Math.min(a-1.001,Math.max(0,a*s-.5)),h=Math.floor(l)*n+Math.floor(i),d=r=>Fo.lerp(e[r],e[r+1],i%1);return Fo.lerp(d(h),d(h+n),l%1)/255}function Hc(o,t){const s=o.windowMap.value;if(!s)return 1;const n=t.z-(t.x+7.96)*2.21/8,a=t.y+(t.x+7.96)*6.26/8,e=(n+5)*.1,i=a*.1,l=o.canopyShift.value,h=Ua(o.canopyMap.value,e+.1*l.x*(.92+.13*n),i+.1*l.y*(.92+.13*a));return Ua(s,e,i)*(1-.94*h)}function Al(o,t,s,n){const a=new to(512,512,{type:eo,generateMipmaps:!0,minFilter:Zo,magFilter:Ct}),e=new Ho(-7,7,7,-7,.01,3);return e.position.y=2,e.up.set(0,0,-1),e.lookAt(0,0,0),e.layers.set(7),o.traverse(i=>{(i.isLight||i.material===t||i.material===s)&&i.layers.enable(7)}),{texture:a.texture,update(i){const l=i.getRenderTarget();try{n.update(i),i.setRenderTarget(a),i.render(o,e)}finally{i.setRenderTarget(l)}}}}const Yc=`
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
`,ls=64,ts=384;function Gc(o,t=!0){const s=()=>new to(ls,ls,{depthBuffer:!1,type:eo,minFilter:Ct,magFilter:Ct});let n=s(),a=s();const e={lastRoom:{value:n.texture},thisRoom:{value:a.texture},exposureStep:{value:1}},i=new vo,l=new Ho(-1,1,1,-1,.1,2),h=new nt,d=[];for(let p=0;p<ts;p++){const v=1-(p+.5)*2/ts,u=Math.sqrt(1-v*v),x=p*2.39996323;d.push(Math.cos(x)*u,v,Math.sin(x)*u,0)}const r=new xn(new Float32Array(d),ts,1,aa,dn);r.needsUpdate=!0;const c=new Rt({defines:t?{SUNROOM:1}:{},uniforms:{room:{value:o},at:{value:h},rays:{value:r}},depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
   uniform samplerCube room;
   uniform sampler2D rays;
   uniform vec3 at;
   void main(){
    vec2 st=(gl_FragCoord.xy-.5)/${ls-1}.*2.-1.;
    vec3 n=vec3(st,1.-abs(st.x)-abs(st.y));
    n.xy-=sign(st)*max(0.,-n.z);
    n=normalize(n);
    vec3 sum=vec3(0.);
    float sky=0.,glass=0.,total=0.;
    for(int i=0;i<${ts};i++){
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
   }`}),f=new Wt(new ti(2,2),c);f.frustumCulled=!1,i.add(f);let m=-1,g=!1;return{uniforms:e,update(p,v,u){if(u){const x=p.getRenderTarget(),w=n;n=a,a=w,h.copy(u);try{p.setRenderTarget(a),p.render(i,l)}finally{p.setRenderTarget(x)}e.lastRoom.value=n.texture,e.thisRoom.value=a.texture,m>=0&&(g=!0),m=v}e.exposureStep.value=g?Fo.smoothstep(v-m,0,.386):1}}}const Li=`
uniform sampler2D lastRoom,thisRoom;
uniform float exposureStep;
vec4 irradiance(vec3 n){
 vec2 p=n.xy/max(.0001,dot(abs(n),vec3(1.)));
 if(n.z<0.)p=(1.-abs(p.yx))*mix(vec2(-1.),vec2(1.),step(vec2(0.),p));
 vec2 uv=.5+p*(.5-.5/${ls}.);
 return mix(textureLod(lastRoom,uv,0.),textureLod(thisRoom,uv,0.),exposureStep);
}
`,Ws=Yc+Li+`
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
`,yt=192,_i=yt/16;function $c(o,t){const s=new Uint8Array(yt*yt*yt*4),n=new Uint8Array(yt*yt*yt),a=[],e=new nt(8,.25,8),i=t.clone().normalize(),l=new nt,h=l.clone(),d=l.clone(),r=l.clone();for(const g of o){const{material:p,geometry:v}=g;if(!g.castShadow||p.transparent)continue;g.updateWorldMatrix(!0,!1);const u=v.attributes.position,x=v.index?.array,w=p.vertexColors&&v.attributes.color,b=p.color.clone();p.name.includes("leaves")?b.setRGB(.07,.16,.034):p.name.includes("pot")?b.setRGB(.24,.088,.04):p.name.includes("sofa")||p.name.includes("chair")?b.setRGB(.135,.078,.042):p.name.includes("table")?b.setRGB(.27,.125,.055):p.map&&b.multiply(new co().fromArray(p.userData.meanAlbedo??[.29,.19,.123]));const z=p.alphaTest>0?86:255,T=(A,L)=>A.fromBufferAttribute(u,x?x[L]:L).applyMatrix4(g.matrixWorld).add(e).multiplyScalar(_i);for(let A=0,L=x?.length??u.count;A<L;A+=3){T(l,A),T(h,A+1),T(d,A+2),h.sub(l),d.sub(l);const S=r.crossVectors(h,d).normalize().dot(i),y=Math.round(255*(p.side===wo?Math.abs(S):Math.max(0,S))),k=x?x[A]:A,M=z*Math.min(.92,b.r*(w?w.getX(k):1)),R=z*Math.min(.92,b.g*(w?w.getY(k):1)),_=z*Math.min(.92,b.b*(w?w.getZ(k):1)),F=Math.max(1,Math.ceil(1.4*h.length())),P=Math.max(1,Math.ceil(1.4*d.length()));for(let H=0;H<=F;H++){const Y=H/F,N=l.x+Y*h.x,j=l.y+Y*h.y,Z=l.z+Y*h.z;for(let ee=0;ee<=(1-Y)*P;ee++){const q=ee/P,K=Math.floor(N+d.x*q),J=Math.floor(j+d.y*q),oe=Math.floor(Z+d.z*q);if(K<0||K>=yt||J<0||J>=yt||oe<0||oe>=yt)continue;const te=4*(K+yt*(J+yt*oe));if(!s[te+3])a.push(te);else if(n[te>>2]>y)continue;n[te>>2]=y,s[te]=M,s[te+1]=R,s[te+2]=_,s[te+3]=z}}}}const c=i.y/-i.x,f=i.z/-i.x;for(const g of a){const p=g/4%yt,v=Math.floor(g/(4*yt))%yt,u=Math.floor(g/(4*yt*yt));let x=n[g>>2]/255;for(let w=2;x>.03&&w<=p;w++){const b=Math.round(v+c*w),z=Math.round(u+f*w);if(b>=yt||z<0||z>=yt){x=0;break}const T=s[4*(p-w+yt*(b+yt*z))+3];x*=1-T/255}s[g]*=.22+.78*x,s[g+1]*=.22+.68*x,s[g+2]*=.22+.59*x}const m=new oi(s,yt,yt,yt);return m.minFilter=Zo,m.magFilter=Ct,m.generateMipmaps=!0,m.needsUpdate=!0,m}function Xc(){const t=document.createElement("canvas");t.width=t.height=768;const s=t.getContext("2d");let n=9314;const a=()=>(n=Math.imul(n,48271)>>>0)/4294967296;s.scale(768/10,768/10),s.translate(5,0),s.strokeStyle=s.fillStyle="white",s.lineCap="round";function e(c,f,m,g,p){const v=c+g*Math.cos(m),u=f+g*Math.sin(m);if(s.lineWidth=.035*g+.006*p,s.beginPath(),s.moveTo(c,f),s.quadraticCurveTo((c+v)*.5,(f+u)*.5+.091*g,v,u),s.stroke(),p<2)for(let x=0;x<11;x++){const w=a()*2*Math.PI,b=.047+.083*a(),z=.356*Math.sqrt(a());s.beginPath(),s.ellipse(v+z*Math.cos(w),u+z*Math.sin(w),b,b*(.3+.36*a()),w,0,2*Math.PI),s.fill()}p&&(e(v,u,m+.13+.51*a(),g*(.55+.22*a()),p-1),e(v,u,m-.12-.62*a(),g*(.58+.17*a()),p-1))}e(-5.11,4.08,.69,1.58,5),e(-5.12,7.39,.22,1.21,4),e(5.23,3.16,2.41,1.86,5),e(3.51,10.21,-2.18,1.38,5);const i=s.getImageData(0,0,768,768).data,l=new Uint8Array(768*768),h=new Uint8Array(l.length);for(let c=0;c<l.length;c++)l[c]=i[c*4+3];function d(c,f,m){for(let g=0;g<768;g++){const p=g*768;let v=0;for(let u=-m;u<768;u++)v+=c[p+Math.min(u+m,767)],u>m&&(v-=c[p+u-m-1]),u>=0&&(f[g+768*u]=v/(m+1+Math.min(m,u)))}}for(const c of[4,4,5])d(l,h,c),d(h,l,c);const r=new xn(l,768,768,ws);return r.minFilter=r.magFilter=Ct,r.needsUpdate=!0,r}const Hn=`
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
`,Wc=Hn+`
 varying vec3 chamber;
 uniform highp sampler3D daylight;
 // Accumulate the nearest solid angles first. Each doubling of a cone's
 // diameter spans twice as many voxels across a thin sheet of material.
 vec4 gatherRoom(vec3 p,vec3 axis){
  vec4 light=vec4(0.);
  float radius=1.25;
  for(int i=0;i<6;i++){
   vec3 q=p+axis*radius;
   vec4 cell=textureLod(daylight,q/${yt}.,max(0.,log2(radius)-1.54));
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
  vec3 coord=(p+vec3(8.,.25,8.))*${_i}.+n*1.1;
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
`;function Sl(o,t,s){const n={windowMap:{value:null},windowReady:{value:0},canopyMap:{value:Xc()},canopyShift:{value:new sn}},a=new oi(new Uint8Array(4),1,1,1);a.needsUpdate=!0;const e=[],i=new Set,l={value:a},h=d=>{d.traverse(r=>{if(!r.isMesh||!r.material.isMeshStandardMaterial)return;e.push(r);const c=r.material;if(i.has(c))return;i.add(c);const f=c.onBeforeCompile,m=c.customProgramCacheKey();c.customProgramCacheKey=()=>m+"-room",c.onBeforeCompile=function(g,p){f.call(this,g,p),g.uniforms.daylight=l,Object.assign(g.uniforms,n),g.vertexShader=`varying vec3 chamber;
`+g.vertexShader.replace("#include <project_vertex>",`
     #include <project_vertex>
     chamber=(modelMatrix*vec4(transformed,1.)).xyz;
    `),g.fragmentShader=Wc+g.fragmentShader.replace("#include <aomap_fragment>",`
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
    `)}})};for(const d of o.children)h(d);return{register:h,uniforms:n,bake(){l.value=$c(e,t.position),a.dispose(),n.windowMap.value=Vc(s,e,t.position),n.windowReady.value=1},wind(d){n.canopyShift.value.set(.98+.041*Math.sin(.46*d)+.018*Math.sin(1.27*d),-.32+.027*Math.sin(d*.63+.24))}}}function Kc(o,t){const s=new Xi(384,{type:eo,generateMipmaps:!0,minFilter:Zo}),n=Gc(s.texture),a=new Wi(.032,36,s);let e=-1,i=-1;const l=new nt(100,100,100),h=new nt;return{tex:s.texture,uniforms:n.uniforms,capture(d,r,c){n.update(d,r.time),h.set(0,.474,.83).applyMatrix4(c);const f=t.children.length;if(e>=0&&r.time-e<.45||i===f&&r.time>2.2&&h.distanceToSquared(l)<.57)return;a.position.copy(h);const m=o.visible,g=d.shadowMap.autoUpdate;try{o.visible=!1,d.shadowMap.autoUpdate=!1,a.update(d,t)}finally{o.visible=m,d.shadowMap.autoUpdate=g}n.update(d,r.time,h),e=r.time,i=f,l.copy(h)}}}const Zc=`
 centroid varying vec3 at,worldPoint;
 void main(){
  at=position;worldPoint=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(at,1.);
 }`,Qc=Li+`
uniform float side,blink,dilation;
uniform vec3 gaze,irisTone;
uniform sampler2D irisTex;
uniform samplerCube room;
uniform mat3 orient;

centroid varying vec3 at,worldPoint;
uniform highp sampler2D rimTex;
uniform float nasalShift;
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
 mat2 yaw=turn(side*gaze.x-${bs-wi}-gaze.z);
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
 tint*=1.-.79*smoothstep(.0296,.0384,radius);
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
 float limbalShade=1.-.49*limbus;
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
}`;function Rl(o,t,s,n,a,e,i=[1,1,1]){const l=new sa(.0515,192,144),h=l.attributes.position;for(let v=0;v<h.count;v++){if(h.getZ(v)<=0)continue;const u=Math.max(0,1-(h.getX(v)**2+h.getY(v)**2)/.0398**2);h.setZ(v,h.getZ(v)+.0034*u*u)}l.computeVertexNormals();const d=a??Kc(o.parent,s),r=[-1,1].map(v=>{const u=new xn(new Float32Array(514),257,1,ra,dn);u.minFilter=u.magFilter=Ht;const x={...e?.uniforms??n,...d.uniforms,rimTex:{value:u},side:{value:v},nasalShift:{value:0},blink:{value:0},dilation:{value:.34},gaze:{value:new nt},orient:{value:new Qa},irisTone:{value:new nt(...i)},irisTex:{value:t},room:{value:d.tex}},w=new Rt({uniforms:x,vertexShader:Zc,defines:e?{HOUSE:1}:{},fragmentShader:(e?Ri:Hn)+Qc}),b=new Wt(l,w);return b.name="Cornea and anterior chamber",b.position.set(ha*v,ps,us-.0018*v),b.rotation.y=v*bs,b.scale.x=v,b.updateMatrix(),o.add(b),{side:v,ball:b,u:x}}),c=new Lt,f=new nt,m=new nt;let g=0;function p(v,u,x,w,b=1){d.capture(x,v,u);const z=Math.max(0,Math.min(.1,v.time-g));f.setFromMatrixColumn(u,2).normalize();const T=Math.max(0,e?f.dot(e.uniforms.key.value):-.78*f.x+.618*f.y-.19*f.z);m.set(0,ps,us+.051).applyMatrix4(u);const A=e?e.update(m,v.time):Hc(n,m),L=Math.max(.23*v.alert,.157*(v.attention??0))+.12*(v.hunt?.load||0),S=Math.max(0,e?e.uniforms.skyWeight.value*f.dot(e.uniforms.skyAxis.value):-.893*f.x+.447*f.y),y=.31*S+(.23+.46*A)*T,k=.418*y/(y+.366),M=Math.min(.9,.491+L*(1-.25*S)+.028*v.pleasure-k+.01*v.breath),R=w?1-b:0,_=R?v.gazeX+R*(w.gazeX-v.gazeX):v.gazeX,F=R?v.gazeY+R*(w.gazeY-v.gazeY):v.gazeY;for(const{u:P,side:H,ball:Y}of r){c.multiplyMatrices(u,Y.matrix),f.setFromMatrixColumn(c,2),P.orient.value.setFromMatrix4(c).multiplyScalar(1/f.length());const N=M<P.dilation.value?5.9:2.7;P.dilation.value+=(M-P.dilation.value)*(1-Math.exp(-z*N));const j=Hs(v,H);P.blink.value=R?j+R*(Hs(w,H)-j):j,P.nasalShift.value=bi(P.blink.value);const Z=P.rimTex.value;for(let ee=0;ee<=256;ee++){const[q,K]=ki(ee/128-1,P.blink.value,H,F);Z.image.data[ee*2]=q,Z.image.data[ee*2+1]=K}Z.needsUpdate=!0,P.gaze.value.set(_*yi,F*vi(v.track)-xi,v.vergence??0)}g=v.time}return Object.assign(p,{room:d.uniforms})}function Jc(o,t,s,n){const a=t.geometry,e=1536,i=new to(e,e,{type:eo,format:ra,minFilter:Zo,magFilter:Ct,generateMipmaps:!0}),l=new Ho(-1.88,1.88,1.88,-1.88,.1,5.3),h=new vo;h.background=new co(16777215);const d=`
  void main(){
   float d=gl_FragCoord.z*2.-1.;
   gl_FragColor=vec4(d,d*d,0.,1.);
  }`;function r(S,y){const k=new Rt({uniforms:s,vertexShader:y,fragmentShader:d,side:wo,toneMapped:!1}),M=new Wt(S,k);return M.frustumCulled=!1,h.add(M),M}const c="void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";r(o.geometry,c);const f=o.getObjectByName("Tongue curl"),m=r(f.geometry,c);m.matrixAutoUpdate=!1;const g=new vs;for(const[S,y]of Object.entries(a.attributes))g.setAttribute(S,y);g.setIndex(a.index),g.instanceCount=Math.min(368e3,a.instanceCount);const v=(S=>n.slice(0,n.indexOf(" vec4 view="))+`
    vec4 v=modelViewMatrix*vec4(h,1.);
    vec3 t=mat3(modelViewMatrix)*tangent;
    v.xy+=normalize(vec2(-t.y,t.x)+vec2(.0001))*position.x*${S};
    gl_Position=projectionMatrix*v;
  }`)(".00125*(1.-.8*u)");r(g,v);const u=new Lt,x=new Wt(new ti(2,2),new Rt({vertexShader:"void main(){gl_Position=vec4(2.,2.,2.,1.);}",fragmentShader:"void main(){discard;}",colorWrite:!1,depthWrite:!1,side:wo}));x.name="Groom shadow",x.frustumCulled=!1,x.castShadow=!0,x.customDepthMaterial=new Rt({uniforms:{front:{value:i.texture},fromLight:{value:u}},vertexShader:`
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
   }`}),o.add(x);const w=new to(e,e,{depthBuffer:!1,type:eo,format:aa,magFilter:Ct,minFilter:Zo,generateMipmaps:!0}),b=new vo;b.background=new co(0);const z=new Rt({uniforms:s,side:wo,depthWrite:!1,depthTest:!1,blending:ca,blendEquation:Ki,blendSrc:gn,blendDst:gn,transparent:!0,toneMapped:!1,vertexShader:v,fragmentShader:`
    uniform sampler2D opticalMap;
    void main(){
     vec2 uv=gl_FragCoord.xy/vec2(textureSize(opticalMap,0));
     float front=textureLod(opticalMap,uv,0.).x;
     float x=(gl_FragCoord.z*2.-1.-front)*2.6;
     // Integrals of density up to 2, 7, 16 and 38 mm in model units.
     gl_FragColor=clamp((vec4(.0074,.026,.059,.141)-x)/vec4(.0074,.0186,.033,.082),0.,1.);
    }`});z.forceSinglePass=!0;const T=new Wt(g,z);T.frustumCulled=!1,b.add(T),s.deepMap={value:w.texture};const A=new Lt,L=new Lt;return s.opticalMap={value:i.texture},s.lightSpace={value:L},S=>{m.visible=f.visible,m.visible&&(m.matrix.copy(f.matrix),m.matrixWorldNeedsUpdate=!0),A.copy(o.parent.matrix).invert(),l.position.copy(s.sun.value).transformDirection(A).multiplyScalar(2.7),l.lookAt(0,0,0),l.updateMatrixWorld(),L.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),u.copy(L).invert();const y=S.getRenderTarget();try{S.setRenderTarget(i),S.render(h,l),S.setRenderTarget(w),S.render(b,l)}finally{S.setRenderTarget(y)}}}const fa=`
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
`,Ro=()=>new nt;function e0(o,t){const s=Ro(),n=Ro(),a=Ro(),e=Ro(),i=Ro(),l=Ro(),h=[Ro(),Ro(),Ro()],d=Ro().set(0,1,0);let r=0,c=1,f=0;const m=o.legs.filter(u=>u.fore),g=[.066,.066,.099];function p(u,x){const w=o.head.m.elements;s.set(w[1],w[5],w[9]),c=s.length(),s.multiplyScalar(1/c),r=(w[13]+.706)/c,f=2;for(let b=0;b<2;b++){const z=m[b].foot;h[b].copy(z.p).add(n.set(0,-.004,.031)).applyMatrix4(z.m).applyMatrix4(x)}if(u.toy){const b=h[f++];b.copy(u.toy).sub(u.pos).applyAxisAngle(d,-u.heading),b.y-=.727,b.applyMatrix4(x)}}function v(u,x,w,b){l.fromBufferAttribute(u,w);const z=b*t;let T=l.dot(s)+r<z?1:0;for(let A=0;A<f;A++)h[A].distanceToSquared(l)<(z+g[A])**2&&(T|=2<<A);if(T)for(let A=0;A<9;A++){let L=12e-6,S=0;for(let M=1;M<=t;M++){if(n.fromBufferAttribute(u,w+2*M),T&1){const R=-(n.dot(s)+r);R>L&&(e.copy(s),L=R,S=M)}for(let R=0;R<f;R++){if(!(T&2<<R))continue;a.subVectors(n,h[R]);const _=g[R]/c-a.length();_>L&&(e.copy(a).normalize(),L=_,S=M)}}if(!S)break;let y=0;for(let M=0;M<S;M++){const R=(M+.5)/S;i.fromBufferAttribute(x,w+2*M),y+=b*R*(2-R)*Math.max(.055,1-i.dot(e)**2)}const k=Math.min(.69,L*1.005/y);n.copy(l);for(let M=0;M<=t;M++){const R=w+2*M,_=Math.min(1,(M+.5)/S);i.fromBufferAttribute(x,R).addScaledVector(e,k*_*(2-_)).normalize();for(let F=R;F<R+2;F++)u.setXYZ(F,n.x,n.y,n.z),x.setXYZ(F,i.x,i.y,i.z);n.addScaledVector(i,b)}}}return{prepare:p,bend:v}}const ks=[];for(const o of[-1,1])for(let t=0;t<4;t++)for(let s=0;s<4;s++){const n=t*4+s+.23*o,a=.03+.0138*s+.0034*(t%2)+.0029*Math.sin(15*n),e=.343+.009*t+.0028*Math.cos(9*n)+(.11+.037*t)*(a-.049)-2.7*(a-.051)**2;ks.push({x:o*a,y:e,row:t,k:s,side:o})}function t0(){const s=new Uint8Array(131072);for(const{x:a,y:e,k:i,row:l}of ks){const h=(a+.128)*2e3,d=(e-.28)*2e3,r=4.9+.48*i+.85*Math.sin(l*13+i+.13*a);for(let c=Math.floor(d)-17;c<=d+17;c++)for(let f=Math.floor(h)-17;f<=h+17;f++){const m=((f+.5-h)**2+.81*(c+.5-d)**2)/(r*r);s[c*512+f]=Math.max(s[c*512+f],Math.round(177*Math.exp(-m)+76*Math.exp(-m*.34)))}}const n=new xn(s,512,256,ws);return n.magFilter=n.minFilter=Ct,n.needsUpdate=!0,n}function o0(o,t,s,n,a){if(s<.884||t<.321||t>.405||Math.abs(o)>.117)return 1;let e=0,i=0,l=0;for(const h of ks){const d=(o-h.x)*h.side;if(d<-.015||d>.022)continue;const r=t-h.y-(.12+.038*h.row)*d;if(Math.abs(r)>.015)continue;const c=.0039+42e-5*h.k,f=(d/c)**2+(r/.0036)**2,m=Math.exp(-f*1.33),g=Math.exp(-((Math.sqrt(f)-1.42)**2)*2.5),p=Math.exp(-(((d-.003)/.009)**2+(r/.0043)**2));e+=r*195*p,i+=m,l+=g}return n[a]+=.59*Math.sign(o)*e,n[a+2]+=.43*l-.81*i,1-.72*i+.16*l}function n0(o){const t=new Wt(o.surface,new fn({side:wo})),s=new Zi(be(),be(0,0,-1)),n=be(),a=o.surface.attributes.position;return(e,i)=>{s.ray.origin.set(e,i,1.1);const l=e+","+i;let h=o.follicles?.get(l);h||(h=s.intersectObject(t,!1)[0],o.follicles?.set(l,{face:h.face,barycoord:h.barycoord}));const{a:d,b:r,c}=h.face,f=h.barycoord;return(m,g)=>m.fromBufferAttribute(a,d).multiplyScalar(f.x).addScaledVector(n.fromBufferAttribute(a,r),f.y).addScaledVector(n.fromBufferAttribute(a,c),f.z).applyMatrix4(g)}}function Ll(o,t,s={}){const n=[],a=[],e=[],i=n0(t),l=41,h=e0(t,l),d=[-1,1].flatMap(T=>[0,1,2,3].map(A=>({side:T,k:A,row:4,x:T*(.063+.012*A+.006*qe(A*4.53+T)),y:.528+.006*A+.006*we(7*A+T)})));for(const{side:T,k:A,row:L,x:S,y}of[...ks,...d]){const k=L===4,M=L*4+A,R=we(M*39.35+T),_=qe(73*M+.57*T),F=qe(45.67*M+1.03*T+.27*R),P=k?.099+.019*A+.022*_:(.193+.037*A+.033*R+.034*F)*((T<0?[3,8,13]:[1,7,12]).includes(M)?.61:1),H=k?.37+.28*_:.443-.096*A+.142*_+.062*R,Y=k?1.16-.135*A+.16*F:-.321+.187*L+.09*R+.083*_,N=k?.46+.16*_:.29+.128*R+.058*A,j=k?.212+.121*R:.748+.248*_+.193*F+.099*(3-L),Z=a.length/4;n.push({side:T,anchor:i(S,y),length:P,f:Z,brow:k,azimuth:H,elevation:Y,sweep:N,droop:j,a:R,b:_,c:F});const ee=M===7?.28:(k?.511:.69)+.17*R+.061*F,q=(k?.412:.69+.059*A)+.13*_+.069*F;for(let K=0;K<=l;K++){const J=K/l;for(let te of[-1,1])a.push(te,J,ee*(.32+.68*E(.014,.147,J)),q*(.65+.35*E(0,.075,J)));const oe=Z+K*2;K<l&&e.push(oe,oe+1,oe+2,oe+2,oe+1,oe+3)}}const r=new To;r.setIndex(e);const c=new Yt(new Float32Array(a.length/4*3),3),f=c.clone();r.setAttribute("position",c),r.setAttribute("axis",f),r.setAttribute("widthColor",new xs(a,4));const m=Object.assign(s,{skull:{value:t.head.m},height:{value:1},maddie:{value:0}}),g=new Rt({side:wo,transparent:!0,depthWrite:!0,uniforms:m,defines:s.skyAxis?{HOUSE:1}:{},vertexShader:(s.skyAxis?Ri:fa+Hn)+`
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
   radius*=1.+.36*maddie;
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
   reflected+=maddie*vec3(.91,.96,1.)*(.22*sheen+.46*satin+.83*pane);
   tint=widthColor.z*(reflected+lit);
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
 }`});g.forceSinglePass=!0;const p=new Wt(r,g);p.frustumCulled=!1,p.renderOrder=5,o.add(p);const v=new sn,u=new Lt,x=be();let w=0,b=0,z=-1;return(T,A)=>{u.copy(t.head.m).invert(),h.prepare(T,u);const L=z<0?1:T.time-z;w+=(T.yaw-w)*(1-Dt(-L*15)),b+=(T.pitch-b)*(1-Dt(-L*17)),z=T.time,g.uniforms.maddie.value=T.maddie?1:0,g.uniforms.height.value=A.getDrawingBufferSize(v).y;for(const{side:S,anchor:y,length:k,f:M,brow:R,azimuth:_,elevation:F,sweep:P,droop:H,a:Y,b:N,c:j}of n){y(x,u);const Z=S<0?T.face.left:T.face.right,ee=.363*T.face.reach-.19*T.sleep+.063*T.face.lift-.18*T.annoy+.028*T.breath+.076*T.face.scent,q=(R?.22:1)*(ee-.48*Z+.11*T.swat),K=.064*T.chin-.082*T.sleep+.027*we(T.time*2+Y*.4)*T.walk+.12*Z,J=T.maddie&&!R?.19+.075*j-.138*F:0,oe=k/l;let te=x.x,Q=x.y,re=x.z-.0012;for(let I=0;I<=l;I++){const D=I/l,C=D*D,V=(.012*N+.032*C)*we(D*(6.17+2.91*Y)+j*4.7),$=_+q-P*(.77*D+.23*C)+V-S*.34*Math.tanh((w-T.yaw)*2.54)*C,ce=F+K-H*(.35*D+.65*C)-J*D+.63*V+.26*Math.tanh((b-T.pitch)*2.61)*C,X=S*qe(ce)*qe($),ae=we(ce),me=qe(ce)*we($);for(let le=0;le<2;le++)c.setXYZ(M+2*I+le,te,Q,re),f.setXYZ(M+2*I+le,X,ae,me);te+=oe*X,Q+=oe*ae,re+=oe*me}R||h.bend(c,f,M,oe)}c.needsUpdate=f.needsUpdate=!0}}function s0(o){const{rest:t,texture:s,rows:n}=o,a=s.image.data,e=n*512*4,{min:i,max:l,floor:h,sqrt:d}=Math,r=[],c=[];for(let A=0;A<t.count;A++){const L=t.getY(A),S=t.getZ(A);S<-.536||(L<-.352&&r.push(4*A),L>-.293&&L<.143&&S<.751&&c.push(4*A))}const f=new Float32Array(4*t.count),m=32,g=m*m,p=new Int32Array(m*g),v=new Int32Array(p.length),u=new Float32Array(r.length*6),x=new Int32Array(r.length),w=16*(g+m+1),b=1/Math.sqrt(183);let z=!1;function T(A){const L=i(1,1.51*l(A.lie,A.sit,A.stretch*.63));if(z&&f.fill(0),z=L>.001,!!z){p.fill(0);for(let S=0;S<r.length;S++){const y=r[S],k=w+h(9*a[y])+m*h(9*a[y+1])+g*h(9*a[y+2]);x[S]=k,p[k]+=6}for(let S=0,y=0;S<p.length;S++)y+=p[S],p[S]=v[S]=y;for(let S=0;S<r.length;S++){const y=r[S],k=p[x[S]]-=6;u[k]=a[y],u[k+1]=a[y+1],u[k+2]=a[y+2],u[k+3]=a[y+e],u[k+4]=a[y+e+1],u[k+5]=a[y+e+2]}for(const S of c){if(a[S+1]>-.14)continue;const y=S+e,k=y+e,M=a[y],R=a[y+1],_=a[y+2],F=a[k],P=a[k+1],H=a[k+2],Y=.044-.016*l(0,-t.getY(S/4)*3),N=.645*Y-Y*(M*F+R*P+_*H),j=a[S]+N*M+Y*F,Z=a[S+1]+N*R+Y*P,ee=a[S+2]+N*_+Y*H;let q=0,K=0,J=0,oe=1e-4,te=0,Q=0;const re=h(9*(j+b)),I=h(9*(Z+b))*m,D=h(9*(ee+b))*g;for(let ce=h(9*(j-b));ce<=re;ce++)for(let X=h(9*(Z-b))*m;X<=I;X+=m)for(let ae=h(9*(ee-b))*g;ae<=D;ae+=g){const me=w+ce+X+ae;for(let le=p[me],O=v[me];le<O;le+=6){const ie=j-u[le],ne=Z-u[le+1],W=ee-u[le+2],fe=1-183*(ie*ie+ne*ne+W*W);if(fe<=0)continue;const ue=u[le+3],ze=u[le+4],ve=u[le+5],he=.66-.69*(M*ue+R*ze+_*ve),ge=ie*ue+ne*ze+W*ve,de=1.06+18*ge;if(he<=0||de<=0)continue;const Se=fe*fe*i(1,he,de);q+=ue*Se,K+=ze*Se,J+=ve*Se,oe+=Se,Q+=ge*Se,te=l(te,Se)}}if(te===0)continue;const C=i(0,M*q+R*K+_*J),V=i(1,l(0,(.023-Q/oe)*22)),$=.306*L*V*V*(3-2*V)*te/l(.48*oe,d(q*q+K*K+J*J));q-=.84*C*M,K-=.84*C*R,J-=.84*C*_,f[S]=q*$,f[S+1]=K*$,f[S+2]=J*$}}}return{force:f,update:T}}const Ks=.023,gs=96,Zs=8,Qs=12,Va=`
 const float cell=${Ks};
 const vec3 box=vec3(${gs}.,${gs*2}.,${Zs*Qs}.);
 const vec2 tiles=vec2(${Zs}.,${Qs}.);
 vec3 layer(vec3 p){return (p.xzy-vec3(0.,0.,.31))/cell+.5*box;}
 vec2 coord(vec2 base,float slice){
  return (base+vec2(mod(slice,tiles.x),floor(slice/tiles.x)))/tiles;
 }
`;function a0(o,t,s,n,a,e){const i=new to(gs*Zs,gs*2*Qs,{type:eo,depthBuffer:!1,minFilter:Ct,magFilter:Ct}),l=new to(512,s.rows.value,{type:eo,depthBuffer:!1,minFilter:Ht,magFilter:Ht}),h=new vo,d=new vo,r=new Ho(-1,1,1,-1,.01,1),c=new To,f=new To;for(const w in t.attributes)c.setAttribute(w,t.attributes[w]);for(const w of["position","normal"])f.setAttribute(w,o.geometry.attributes[w]);const m=Math.floor(c.attributes.position.count/7);c.setIndex(new Yt(Uint32Array.from({length:m},(w,b)=>b*7),1));const g={depthWrite:!1,depthTest:!1,toneMapped:!1};for(const w of[0,1]){const b=new Qo(c,new Rt({...g,transparent:!0,blending:ca,blendSrc:gn,blendDst:gn,uniforms:{...s,worldFromBody:{value:e.matrix},next:{value:w},mass:{value:a/(m*Ks*Ks)}},vertexShader:Va+`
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
    }`}));b.frustumCulled=!1,h.add(b)}const p=38,v=Array.from({length:p},(w,b)=>{const z=1-2*(b+.5)/p,T=Math.sqrt(1-z*z),A=b*2.399963+.171;return new nt(T*Math.cos(A),z,T*Math.sin(A))}),u=new Qo(f,new Rt({...g,uniforms:{field:{value:i.texture},dirs:{value:v},worldFromBody:{value:e.matrix}},vertexShader:Va+`
   uniform vec3 dirs[${p}];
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
    for(int i=0;i<${p};i++){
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
   }`,fragmentShader:"varying vec4 returned;void main(){gl_FragColor=returned;}"}));u.frustumCulled=!1,d.add(u),s.coatBounce={value:l.texture};const x=new co;return w=>{const b=w.getRenderTarget(),z=w.getClearAlpha();w.getClearColor(x);try{w.setClearColor(0,0),w.setRenderTarget(i),w.render(h,r),w.setRenderTarget(l),w.render(d,r)}finally{w.setClearColor(x,z),w.setRenderTarget(b)}}}const ys=224,Js=.0089,ea=16,Ei=`
 const vec3 cells=vec3(${ys}.,${ys*2}.,${ea**2}.);
 const float pitch=${Js};
 vec3 voxel(vec3 p){
  return (p.xzy-vec3(0.,0.,.319))/pitch+cells*.5;
 }
 vec2 tile(float z){
  return vec2(mod(z,16.),floor(z/16.));
 }
`,i0=Ei+`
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
`;function r0(o,t,s,n,a,e){const i=new to(ys*ea,ys*ea*2,{format:ws,type:eo,depthBuffer:!1,minFilter:Ct,magFilter:Ct}),l=new to(2048,Math.ceil(t.instanceCount/2048),{depthBuffer:!1,minFilter:Ht,magFilter:Ht}),h=new Ho(-1,1,1,-1,0,1),d=n.slice(0,n.indexOf(" vec4 view=")),r=new To;for(const v of["home","tri","bc","gene","lock","part","swath","rate"]){const u=t.attributes[v];u.stride=u.itemSize,r.setAttribute(v,new la(u,u.stride,0,u.normalized))}r.setAttribute("position",r.getAttribute("home"));const c=(v,u)=>{const x=new vo;x.background=new co(0);for(const w of v){const b=new Qo(r,new Rt({...u,toneMapped:!1,depthTest:!1,depthWrite:!1,uniforms:{...u.uniforms,zSlice:{value:w}}}));b.frustumCulled=!1,x.add(b)}return x},f={...s,toRoom:{value:e.matrix},mass:{value:a/(Js*Js*t.instanceCount)}},m=c([0,1],{uniforms:f,transparent:!0,blending:ca,blendSrc:gn,blendDst:gn,vertexShader:Ei+`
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
   }`}),g=c([0],{uniforms:{...f,densityMap:{value:i.texture}},vertexShader:i0+`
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
  }`,fragmentShader:"varying vec4 illumination;void main(){gl_FragColor=illumination;}"});s.coatVolume={value:l.texture};const p=a0(o,r,s,d,a,e);return(v,u)=>{const x=v.getRenderTarget();try{(u<0||u===1)&&(v.setRenderTarget(i),v.render(m,h),v.setRenderTarget(l),v.render(g,h)),(u<0||u===3)&&p(v)}finally{v.setRenderTarget(x)}}}function c0(o){const{home:t}=o.attributes,s=o.instanceCount,n=new Uint32Array(1<<19),a=new Float32Array(s),e=new Uint32Array(s);for(let d=0;d<s;d++){const r=Math.floor((t.getX(d)+.5)*64)&63,c=Math.floor((t.getY(d)+1)*32)&63,f=Math.floor((t.getZ(d)+2)*32)&127;e[d]=c<<13|f<<6|r}const i=(d,r)=>{n.fill(0);for(let c=d;c<r;c++)n[e[c]]++;for(let c=0,f=d;c<n.length;c++){const m=n[c];n[c]=f,f+=m}for(let c=d;c<r;c++)a[n[e[c]]++]=c},l=Math.min(s,368e3);i(0,l),i(l,s);const h=new Float32Array(s*4);for(const d of Object.values(o.attributes)){if(!d.isInstancedBufferAttribute)continue;const{array:r,itemSize:c}=d;for(let f=0,m=0;f<s;f++){let g=a[f]*c;for(let p=0;p<c;p++)h[m++]=r[g++]}r.set(h.subarray(0,s*c))}o.setAttribute("rank",new ho(a,1))}const l0="vec3(.147,.053,.049)",da=`
${Nr}
uniform sampler2D maskTex,follicles;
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
 vec3 pale=textureLod(maskTex,uv,0.).rgb;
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
const vec3 lipInterior=${l0};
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
 vec3 tex=textureLod(maskTex,vec2(u,v)/1254.,0.).rgb;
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
}`;function h0(o,t,s){const a=Math.ceil(t.instanceCount/2048),e=new to(2048,a,{type:eo,depthBuffer:!1,minFilter:Ht,magFilter:Ht}),i=new vs;i.setAttribute("position",new xs([0,0,0],3)),i.setAttribute("home",t.getAttribute("home")),i.setAttribute("st",t.getAttribute("st")),i.setAttribute("auricle",t.getAttribute("auricle")),i.instanceCount=t.instanceCount;const l=new Rt({uniforms:{maskTex:s.maskTex,follicles:s.follicles,jaw:{value:0},size:{value:new sn(2048,a)}},toneMapped:!1,depthWrite:!1,depthTest:!1,vertexShader:da+`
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
   void main(){gl_FragColor=dye;}`}),h=new vo,d=new Ho,r=new Qo(i,l);r.frustumCulled=!1,h.add(r),s.coatAtlas={value:e.texture};let c=!1;return o.domElement.addEventListener("webglcontextrestored",()=>{c=!1}),()=>{if(c)return;const f=o.getRenderTarget();try{o.setRenderTarget(e),o.render(h,d),c=!0}finally{o.setRenderTarget(f)}}}function f0(o){const{rest:t,normal:s}=o;let n=7439637;const a=()=>(n=Math.imul(n,16807)>>>0)/4294967296,e=Array.from({length:128},()=>[]);function i(l,h,d,r,c,f,m){let g=1/0,p=-1;for(let M=0;M<t.count;M++){const R=t.getX(M)-l,_=t.getY(M)-h,F=t.getZ(M)-d,P=R*R+_*_+F*F;P<g&&s.getX(M)*l+s.getY(M)*h>.08&&(g=P,p=M)}if(p<0||g>.009)return;l=t.getX(p),h=t.getY(p),d=t.getZ(p);const v=s.getX(p),u=s.getY(p),x=s.getZ(p),w=-r*u-x,b=-v*w,z=-r-u*w,T=-1-x*w,A=1/Math.hypot(b,z,T),L=(u*T-x*z)*A,S=(x*b-v*T)*A,y=(v*z-u*b)*A,k=(a()-.5)*.66-Math.sign(l)*.344;for(let M=0;M<c;M++){const R=(M-(c-1)*.5)*f,_=R*.038,F=.052*f*(a()-.5)+R*.014,P=d+_*T*A+F*y,H=(.0074+.0061*a())*f,Y=f*(.058+.063*a()),N=(a()-.5)*10,j={x:l+_*b*A+F*L,y:h+_*z*A+F*S,z:P,ax:b*A,ay:z*A,az:T*A,bx:L,by:S,bz:y,angle:k+R*.092+.36*(a()-.5),curve:N,span:Y,width:H,level:m*(.62+.56*a()),phase:a()*6.283,fork:(M+c)%3},Z=l<0?0:64;for(let ee=0;ee<64;ee++){const q=ee*.02-.51-P;Math.abs(q)<Y*1.21+.018&&e[Z+ee].push(j)}}}for(const l of[-1,1])i(.146*l,.177,.374+.032*l,.38,5,1.08,.81),i(.201*l,.104,.294-.027*l,.53,4,.9,.84),i(.23*l,.013,.241+.025*l,.87,3,.8,.97),i(.156*l,.184,.146+.025*l,.42,3,.83,.64),i(.209*l,.092,.011+.019*l,.74,4,1.13,.83),i(.211*l,-.017,.097-.021*l,1.06,4,.96,.86),i(.216*l,-.112,-.032+.03*l,.64,3,.81,.76),i(.19*l,.148,-.087-.013*l,.41,2,.85,.59),i(.216*l,.026,-.184+.011*l,.28,4,.95,1.03),i(.207*l,-.105,-.23+.034*l,.97,4,.77,.79),i(.183*l,.136,.531-.01*l,1.36,3,1.13,.81),i(.202*l,.033,.466+.028*l,1.74,4,.91,.73),i(.119*l,.205,.245+.042*l,.24,4,1.03,1.08),i(.143*l,.196,.018-.013*l,.27,3,1.24,.912),i(.205*l,.092,.177+.04*l,.83,5,1.3,.96),i(.205*l,.043,-.112-.034*l,.44,4,1.39,.9),i(.202*l,-.077,.183-.03*l,1.17,5,1.09,.864),i(.203*l,.058,-.286+.025*l,.63,3,1.18,.81),i(.182*l,.117,.415-.034*l,.91,3,1.17,.84);return function(h,d,r,c){if(h.z<-.395||h.z>.69||h.y<-.245||h.y>.309||Math.abs(h.x)<.046)return;const f=e[(h.x<0?0:64)+Math.floor((h.z+.52)*50)];let m=0,g=0,p=0;for(const v of f){const u=h.x-v.x,x=h.y-v.y,w=h.z-v.z,b=(u*u+x*x+w*w)/(v.span*v.span);if(b>1)continue;const z=u*v.bx+x*v.by+w*v.bz,T=u*v.ax+x*v.ay+w*v.az+z*(v.angle+v.curve*z);if(Math.abs(T)>4*v.width)continue;const A=v.phase+87*z,L=(T+.78*d)/v.width+.33*Math.sin(A)+.21*Math.sin(2.31*A),S=v.level*(1-b)**1.47*(.83+.32*Math.sin(z*138-v.phase)),y=L+(v.fork===1?1:-1)*(4.8*z/v.span+.32*v.fork),k=S*Math.exp(-L*L),M=S*Math.exp(-.62*(L+1.62)**2),R=v.fork?S*Math.exp(-y*y):0;m+=.9*M-.92*k-.4*R,g+=2.19*L*k-.35*M+y*R,p+=k*Math.sin(A)+.39*M*Math.cos(A)+.67*R}r[c]=Math.max(-1,Math.min(1,m)),r[c+1]=Math.max(-1,Math.min(1,g)),r[c+2]=Math.max(-1,Math.min(1,p))}}function d0(o){const t=f0(o),s=o.strand,n=o.normal.array,a=new Float32Array(65536*4);let e=85997;for(let z=0;z<a.length;z++)e=Math.imul(1664525,e)+1013904223>>>0,a[z]=e/4294967296-.5;let i=0,l=0,h=0,d=0,r=0,c=0;function f(z,T,A){const L=Math.floor(z),S=Math.floor(T),y=Math.floor(A);let k=5,M=5,R=0;for(let F=0;F<8;F++){const P=L+(F&1),H=S+(F>>1&1),Y=y+(F>>2),N=(P*29287+H*8017+Y*22067&65535)*4,j=P-z+a[N]*.81,Z=H-T+a[N+1]*.81,ee=Y-A+a[N+2]*.81,q=j*j+Z*Z+ee*ee;q<k?(M=k,k=q,R=N,d=j*i+Z*l+ee*h):q<M&&(M=q)}const _=Math.min(1,Math.sqrt(M)-Math.sqrt(k));r=.95*a[R+3]+.91*_-.29,c=a[R+1]+a[R]*.37}const m=[];function g(z,T,A,L,S,y,k,M,R,_,F=0){const P=1/Math.hypot(L,S,y),H=m.length*9+256;m.push({x:z,y:T,z:A,dx:L*P,dy:S*P,dz:y*P,span:k*.917,depth:M,w:R*.91,curve:_,bank:F,seed:6*a[H],hinge:a[H+2]*.052})}g(-.052,.212,.778,.34,-1,.32,.123,.95,.011,2.36,.042),g(.054,.237,.778,-.22,-1,.44,.118,.79,.009,-1.94,-.136),g(.037,.19,.77,-.36,-1,.21,.111,.95,.012,-1.79,.15),g(-.023,.161,.773,.33,-1,.039,.083,.77,.008,-2.7,.14),g(-.099,.13,.736,-.15,-1,-.32,.098,.69,.011,1.8),g(.079,.137,.742,-.59,-1,.11,.124,.88,.01,-1.92,.071),g(.009,.097,.758,-.34,-1,-.23,.092,.67,.011,-.87,.219);for(const z of[-1,1]){const T=z;g(.156*T,.217+.023*T,.676,.29*T,-1,-.41,.105,.77,.012,2.18,.21),g(.174*T,.173-.019*T,.662,.21*T,-1,-.63,.104,.7,.011,1.28,-.22),g(.186*T,.146-.016*T,.638,.14*T,-1,-.82,.086,.57,.009,-1.13,.13),g(.216*T,.168,.433,.11*T,-.59,-1,.166,.83,.012,1.4),g(.212*T,.126+.02*T,.395,.23*T,-.59,-1,.094,.69,.009,2.7),g(.222*T,.055,.345-.012*T,.13*T,-.24,-1,.124,.63,.013,-.51),g(.232*T,-.02,.386,.11*T,-.12,-1,.106,.72,.011,-1.06),g(.217*T,.183,.236+.019*T,-.24*T,-.78,-1,.146,.52,.016,1.8),g(.209*T,.138,.201,-.33*T,-.69,-1,.098,.5,.011,1.86),g(.187*T,.207,.083,.09*T,-.91,-1,.112,.47,.01,-1.21),g(.211*T,.046,.175+.03*T,.12*T,-.51,-1,.101,.48,.015,-1.32),g(.2*T,-.019,.13,.28*T,-.54,-1,.128,.56,.011,-2.52),g(.196*T,-.043,.066+.021*T,.16*T,-.67,-1,.113,.48,.009,-.91),g(.182*T,-.084,-.048,.19*T,-.39,-1,.152,.78,.014,-2.05,.12),g(.203*T,-.021,-.125,.71*T,-.25,-1,.167,.92,.014,-2.37,.18),g(.219*T,.064,-.184,.17*T,-.47,-1,.096,.68,.009,-1.14),g(.216*T,-.07,-.229,-.11*T,-1,-.29,.106,.49,.012,1.39),g(.2*T,-.173,-.25,-.11*T,-1,-.51,.089,.61,.01,-1.2),g(.24*T,-.096,.487,.26*T,-1,-.05,.105,.7,.011,1.97),g(.215*T,-.155,.423,.21*T,-1,-.21,.081,.53,.009,2.64);for(let A=0;A<31;A++){const L=z===1?0:311,S=L+A*7,y=.077+a[S]*.377,k=.175+a[S+1]*.932,M=T*(.222-.59*y*y);g(M,y,k,a[S+2]*.63,-.56+a[S+3],-1,.056+.057*a[S+4],.39+.38*a[S+5],.008+.005*a[S+6],5*a[S+7])}}const p=Array.from({length:96},()=>[]);for(const z of m)for(let T=0;T<48;T++){const A=T*.03-.52;A>z.z+z.span||A+.03<z.z-z.span||(z.x+z.span>0&&p[T].push(z),z.x-z.span<0&&p[T+48].push(z))}const v=[[-.079,.676,.098,.128,.64],[-.064,.741,.071,.108,.71],[-.049,.693,.112,.087,.83],[-.04,.635,.067,-.049,.65],[-.031,.747,.082,.094,.76],[-.022,.684,.101,.018,.75],[-.008,.725,.113,-.029,.95],[.004,.673,.088,-.103,.55],[.011,.743,.065,.041,.72],[.023,.699,.121,-.091,.8],[.039,.671,.084,-.132,.87],[.047,.743,.077,-.032,.63],[.057,.688,.083,-.142,.95],[.062,.765,.063,-.117,.53],[.079,.724,.082,-.179,.69],[.088,.655,.068,-.279,.58]];function u(z,T,A,L){let S=0,y=0;const k=Math.min(1,(A.y-.516)/.068),M=A.x+.0034*Math.sin(38*A.z+29*A.x)+.0014*Math.sin(89*A.z+117*A.x)+.58*L,R=A.z-.41*(A.y-.612);for(const[_,F,P,H,Y]of v){const N=(R-F)/P;if(Math.abs(N)>=1)continue;const j=(M-_-H*(R-F))/.0045;if(Math.abs(j)>3.8)continue;const Z=(.93+.24*Math.sin(147*_))*k*Y*(1-N*N)**1.36,ee=Math.exp(-j*j);S+=Z*(.48*Math.exp(-((j-1.41)**2)*.76)-ee),y-=Z*1.63*j*ee}z[T]=Math.max(-.84,Math.min(.78,S)),z[T+1]=.19*S,z[T+2]=Math.max(-.88,Math.min(.88,y))}const x=[[.085,.427,.056,-.044,.69],[.127,.412,.074,.12,.85],[.175,.395,.055,.063,.83],[.101,.377,.061,.087,.67],[.16,.361,.085,.245,.92],[.097,.348,.062,-.046,.65],[.155,.324,.079,.256,.73],[.094,.305,.074,-.029,.48]];function w(z,T,A,L){const S=Math.sign(A.x),y=.79*Math.abs(A.x)+.68*(.918-A.z),k=A.y-.002*S+.001*Math.sin(119*y-38*A.y+S)+.64*L;let M=0,R=0;for(const[_,F,P,H,Y]of x){const N=y-_,j=N/P;if(Math.abs(j)>=1)continue;const Z=(k-F-H*N-1.24*N*N+.0014*Math.cos(84*y+F*271+S))/.0048;if(Math.abs(Z)>4)continue;const ee=.274*Y*(1-j*j)**1.23*(.77+.28*Math.sin(63*N+230*F+S)),q=Math.exp(-.92*Z*Z);M+=ee*(.86*Math.exp(-.6*(Z-1.33)**2)-.93*q),R+=ee*Z*q*2.4}z[T]=M,z[T+1]=-.24*M,z[T+2]=S*R}function b(z,T,A,L){const{x:S,y,z:k}=A;if(y>.516&&Math.abs(S)<.129&&k>.474&&k<.933)return u(z,T,A,L);if(y>.273&&y<.47&&Math.abs(S)>.029&&k>.709)return w(z,T,A,L);if(y<-.325||y>.321||k<-.432||k>.801)return;let M=0,R=0,_=0;for(const F of p[Math.floor((k+.52)/.03)+(S>=0?0:48)]){const P=S-F.x,H=y-F.y,Y=k-F.z,N=P*P+H*H+Y*Y;if(N>=F.span*F.span)continue;const j=P*F.dx+H*F.dy+Y*F.dz,Z=P*i+H*l+Y*h,ee=j+F.curve*Z*Z+F.bank*Z+L;if(Math.abs(ee)>F.w*4.8)continue;const q=F.seed+Z*71,K=.37*Math.sin(q)+.214*Math.sin(181*Z+q)+.21*Math.sin(39*Z-q*.34),J=ee/F.w+K;if(Math.abs(J)>4.2)continue;const oe=F.depth*(1-N/(F.span*F.span))**1.36*(.82+.23*Math.sin(126*Z-F.seed)),te=J+(Z-F.hinge)*(3.6+F.seed*1.38)/F.span-1.1;if(Math.abs(te)<3.8){const D=oe*Math.exp(-te*te*.82);M-=.53*D,_+=te*D}const Q=oe*Math.exp(-J*J*.94),re=oe*Math.exp(-((J-1.58)**2)*.5);M+=.73*re-1.07*Q;const I=1.87*J*oe*Math.exp(-.71*J*J);R+=I,_+=I*(F.dx*i+F.dy*l+F.dz*h)}z[T]=Math.min(.94,Math.max(-1,M)),z[T+1]=Math.min(.93,Math.max(-.93,R)),z[T+2]=Math.min(.68,Math.max(-.68,_))}return function(T,A,L,S,y,k,M,R){let _=0,F=0,P=0,H=0,Y=0,N=0;for(let ce=0;ce<3;ce++){const X=S[A+ce]*3,ae=y[A+ce];H+=n[X]*ae,Y+=n[X+1]*ae,N+=n[X+2]*ae,_+=s[X]*ae,F+=s[X+1]*ae,P+=s[X+2]*ae}const j=Y*P-N*F,Z=N*_-H*P,ee=H*F-Y*_,q=1/Math.sqrt(.019+j*j+Z*Z+ee*ee);i=j*q,l=Z*q,h=ee*q;const K=L.x+.011*Math.sin(21*L.z+15*L.y),J=L.y+.008*Math.cos(31*L.x-16*L.z),oe=L.z+.018*Math.sin(17*L.y+21*L.x+4.7*L.z),te=Math.max(0,Math.min(1,(.042-k)/.029));f(22*K+72,24*J+61,oe*18.1);const Q=c,re=r,I=d;f(78*K,92*J,65*oe);const D=d,C=c,V=r;f(183*K,209*J,oe*154),T[A]=(.293*I+.207*D)*(1-te)+(.206*D+.152*d)*te,T[A+1]=(.84*Q+.48*C)*(1-te)+(.66*C+.56*c)*te,T[A+2]=(.32*re+.7*V+.41*r)*(1-te)+(.39*V+.62*r)*te;const $=.004*Q+.0032*C+.0015*c;b(M,A,L,$),t(L,$,R,A)}}function u0(o,t,s){const i=new to(3072,3072,{format:ra,type:eo,generateMipmaps:!0,minFilter:Zo,magFilter:Ct}),l=new to(512,s,{depthBuffer:!1,minFilter:Ht,magFilter:Ht}),h=new Ho(-1,1,1,-1,.1,5),d=new vo,r=new vo,c=[],f=[],m=[];for(let u=0;u<16;u++){const x=1-(u+.5)*2/16,w=Math.sqrt(1-x*x),b=u*2.399963+.71,z=new nt(Math.cos(b)*w,x,Math.sin(b)*w),T=new Ho(-1.83,1.83,1.83,-1.83,.15,4.85);T.position.copy(z).multiplyScalar(2.5),T.lookAt(0,0,0),T.updateMatrixWorld();const A=new Lt().multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse);f.push(A),m.push(z),c.push(T)}const g=new Wt(o.geometry,new Rt({side:wo,toneMapped:!1,vertexShader:`void main(){
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`void main(){
    float z=gl_FragCoord.z*2.-1.;
    gl_FragColor=vec4(z,z*z,0.,1.);
  }`}));g.frustumCulled=!1,d.add(g);const p=new To;p.setAttribute("position",o.geometry.attributes.position),p.setAttribute("normal",o.geometry.attributes.normal);const v=new Qo(p,new Rt({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{depthAtlas:{value:i.texture},views:{value:f},dirs:{value:m}},vertexShader:`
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
   void main(){gl_FragColor=access;}`}));return v.frustumCulled=!1,r.add(v),t.hemisphere={value:l.texture},u=>{const x=u.getRenderTarget(),w=u.autoClear,b=u.getClearColor(new co),z=u.getClearAlpha();try{u.autoClear=!1,i.viewport.set(0,0,4*768,4*768),u.setRenderTarget(i),u.setClearColor(16777215,1),u.clear();for(let T=0;T<16;T++)i.texture.generateMipmaps=T===15,i.viewport.set(T%4*768,Math.floor(T/4)*768,768,768),u.setRenderTarget(i),u.render(d,c[T]);u.setRenderTarget(l),u.clear(),u.render(r,h)}finally{u.setRenderTarget(x),u.setClearColor(b,z),u.autoClear=w}}}const Fi=1.155;function p0(o,t){const s=.398-.005*(o/.029)**2-.0021*Math.exp(-((o/.006)**2)),n=Math.min(1,Math.max(0,(o+.002)/.03)),a=.362+.02*n*n*(3-2*n);return Math.min(t-a,s-t,.0318-o-.39*Math.abs(.39-t))}const m0="mix(vec3(.29,.395,.285),vec3(.515,.552,.421),smoothstep(.373,.388,p.y))",g0=`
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
vec3 planum(vec3 p,vec3 N,vec3 worldPoint,vec3 color,vec3 light,vec3 pigmentTint){
 float x=${Fi}*abs(p.x),y=p.y;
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
 skin=mix(skin*pigmentTint,vec3(.005,.0019,.0016),smoothstep(.033,.98,dark));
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
 return mix(color,skin,wet);
}
vec3 planum(vec3 p,vec3 N,vec3 worldPoint,vec3 color,vec3 light){
 return planum(p,N,worldPoint,color,light,${m0});
}
`,y0=` vec3 comb=guide-n*dot(n,guide);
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
`,ua=`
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
`,pa=ri+da+fa+Hn+Ws+`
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
${y0}`,Ha=`
 vec3 side=normalize(cross(view.xyz,strand));
 float pixel=-2.*view.z/(screenHeight*projectionMatrix[1][1]);
 float shortCoat=1.-smoothstep(.012,.046,length0);
 float width=mix(.000255,.000155,shortCoat)*(.88+seed*.23+.16*top+.36*down);
 float taper=1.-smoothstep(visibleRoots*.91,visibleRoots,rank);
 float radius=max(width,pixel*.349)*taper*smoothstep(.00009,.00046,length0);
 view.xyz+=side*position.x*radius*(1.-.92*u);
 gl_Position=projectionMatrix*view;
`,x0=`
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
`,w0=`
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
`;function v0(o){const t=new vs,s=new Float32Array(256*21),n=new Uint16Array(256*15);for(let a=0;a<256;a++){s.set(o.attributes.position.array,21*a);for(let e=0;e<15;e++)n[15*a+e]=a*7+o.index.getX(e)}return t.setAttribute("position",new Yt(s,3)),t.setIndex(new Yt(n,1)),t.instanceCount=Math.ceil(o.instanceCount/256),t}const b0=`
 uniform highp sampler2D envelope;
 flat out highp uvec4 knots[4];
`+pa.replace("vec3 p=origin.xyz;",`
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
  ${ua}
  ${Ha.slice(0,Ha.indexOf(" view.xyz+="))}
  vec2 dx=side.xy*radius*(1.-.92*u);
  knots[i]=uvec4(floatBitsToUint(view.xyz),packHalf2x16(dx*1024.));
 }
 ivec2 texel=ivec2(gl_VertexID%2048,gl_VertexID/2048);
 gl_Position=vec4((vec2(texel)+.5)*2./vec2(textureExtent)-1.,0.,1.);
 gl_PointSize=1.;
}
`;function k0(o,t,s,n){const a=Math.ceil(t.instanceCount/2048),e=new to(2048,a,{type:eo,count:4,depthBuffer:!1,minFilter:Ht,magFilter:Ht});s.envelope={value:null};const i=new To;for(const b of["home","tri","bc","st","gene","ao","rank","lock","part","swath"]){const z=t.getAttribute(b);z.stride=z.itemSize,i.setAttribute(b,new la(z,z.stride,0,z.normalized))}i.setAttribute("position",i.getAttribute("home"));const l=`
 varying vec3 tones[4];
 `+pa.replace("centroid varying vec3 tint;","vec3 tint;").replace("float u=position.y;","float u;")+`
 float homeLoft=loft;
 const float knot[4]=float[4](0.,.36,.71,1.);
 for(int i=0;i<4;i++){
  u=knot[i];loft=homeLoft;
  ${ua}
  ${x0.replaceAll("gl_InstanceID","gl_VertexID")}
  tones[i]=tint;
 }
 ivec2 texel=ivec2(gl_VertexID%2048,gl_VertexID/2048);
 gl_Position=vec4((vec2(texel)+.5)*2./vec2(2048.,${a}.)-1.,0.,1.);
 gl_PointSize=1.;
}`,h=new Rt({uniforms:s,vertexShader:l,depthTest:!1,depthWrite:!1,toneMapped:!1,fragmentShader:`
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
 `}),d=new to(2048,a,{type:ei,format:Qi,count:4,depthBuffer:!1,minFilter:Ht,magFilter:Ht}),r=new To;for(const[b,z]of Object.entries(i.attributes))r.setAttribute(b,z);const c=new Qo(r,new Rt({uniforms:s,vertexShader:b0.replaceAll("textureExtent","2048.,"+a+"."),glslVersion:Ji,fragmentShader:`
   flat in highp uvec4 knots[4];
   layout(location=0) out highp uvec4 a;
   layout(location=1) out highp uvec4 b;
   layout(location=2) out highp uvec4 c;
   layout(location=3) out highp uvec4 d;
   void main(){a=knots[0];b=knots[1];c=knots[2];d=knots[3];}
  `,depthTest:!1,depthWrite:!1,toneMapped:!1}));c.frustumCulled=!1,c.matrixAutoUpdate=!1;const f=new vo;f.add(c);for(let b=0;b<4;b++)s["knots"+b]={value:d.textures[b]};s.endRoot={value:t.instanceCount};const m=4,g=new Uint32Array(t.instanceCount);let p=0;const v=[];for(let b=0;b<m;b++){v.push(p);for(let z=b;z<g.length;z+=m)g[p++]=z}v.push(p),i.setIndex(new Yt(g,1));const u=new Qo(i,h);u.matrixAutoUpdate=!1,u.frustumCulled=!1;const x=new vo;x.add(u);for(let b=0;b<4;b++)s["tone"+b]={value:e.textures[b]};let w=-1;return n.domElement.addEventListener("webglcontextrestored",()=>{w=-1}),(b,z)=>{o.updateWorldMatrix(!0,!1),u.matrix.copy(o.matrixWorld),u.matrixWorldNeedsUpdate=!0;const T=n.getRenderTarget(),A=n.autoClear;w<0||z>.25?i.setDrawRange(0,t.instanceCount):i.setDrawRange(v[w],v[w+1]-v[w]),w=(w+1)%m;try{c.matrix.copy(u.matrix),c.matrixWorldNeedsUpdate=!0,n.autoClear=!1,n.setRenderTarget(d),n.render(f,b),n.setRenderTarget(e),n.render(x,b)}finally{n.autoClear=A,n.setRenderTarget(T)}}}const M0=`
centroid varying vec3 tint;

void main(){
 gl_FragColor=vec4(tint,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function z0(o){return()=>(o=Math.imul(o^o>>>16,73244475),o=Math.imul(o^o>>>16,73244475),o=(o^o>>>16)>>>0,o/4294967296)}function T0(o,t,s){const{rest:n}=t,a=Hr(o.geometry,n);s=t.toeOcclusion?.(s)??s;for(let e=0;e<n.count;e++){const i=E(.734,.815,n.getZ(e))*E(.277,.379,n.getY(e));s[e]=Math.round(Ae(s[e],246,xe(i,.91*a[2*e])))}return o.geometry.setAttribute("rootAO",new er(s,1,!0)),{shell:a,shade:s}}function A0(o){const t=z0(63121471);for(let s=0;s<o;s++)t(),t(),t(),t()>=.36&&t(),t(),t(),t(),t();return t}function S0(o,t,s,n,a=0,e=null){const{rest:i}=t,{shell:l,shade:h}=T0(o,t,s),d=d0(t),r=A0(a),c=o.geometry,f=c.index.array,m=c.attributes.coatSite.array,g=new vs,p=new Float32Array(2*n),v=new Float32Array(3*n),u=new Float32Array(n),x=new Float32Array(3*n),w=new Float32Array(3*n),b=new Float32Array(n*3),z=new Float32Array(3*n),T=new Float32Array(3*n),A=new Float32Array(2*n),L=new Float32Array(4*n),S=be(),y=be(),k=be(),M=be();let R=0;const _=new Float32Array(f.length/3),F=_.slice(),P=new Float32Array(n);for(let N=0;N<f.length;N+=3){S.fromBufferAttribute(i,f[N]),y.fromBufferAttribute(i,f[N+1]),k.fromBufferAttribute(i,f[N+2]);const j=Te(S.x+y.x+k.x)/3,Z=(S.y+y.y+k.y)/3,ee=(S.z+y.z+k.z)/3,q=y.sub(S).cross(k.sub(S)).length(),K=E(.083,.036,ro(j-.088,(Z-.474)*1.23))*E(.778,.839,ee),J=E(.176,.314,Z)*E(.543,.831,ee),te=1+3.25*(E(.53,.595,Z)*E(.098,.154,j))+1.1*E(-.53,-.627,Z)+1.2*E(-.47,-.59,ee)+6.2*J+16*K;F[N/3]=1/te,R+=q*te,_[N/3]=R}const H=new Uint32Array(65536),Y=_.length-1;for(let N=0,j=0;N<H.length;N++){const Z=N/H.length*R;for(;j<Y&&_[j]<Z;)j++;H[N]=j}for(let N=0;N<n;N++){const j=r(),Z=j*R;let ee=H[Math.floor(j*H.length)];for(;ee<Y&&_[ee]<Z;)ee++;P[N]=F[ee];const q=ee*3;let K=r(),J=r();K+J>1&&(K=1-K,J=1-J);const oe=N*2;M.setScalar(0);for(let ge=0;ge<3;ge++){let de=f[q+ge],Se=ge===0?K:ge===1?J:1-K-J;u[N]+=h[de]*Se/255,z[3*N+ge]=de,T[3*N+ge]=Se,M.addScaledVector(S.fromBufferAttribute(i,de),Se),p[oe]+=Se*l[2*de],p[oe+1]+=Se*l[2*de+1],A[oe]+=Se*m[2*de],A[oe+1]+=Se*m[2*de+1]}M.toArray(b,3*N);const{x:te,y:Q,z:re}=M,I=E(-.485,-.57,re)*E(.138,.05,Te(te)),D=E(.623,.87,re)*E(.156,.34,Q),C=E(.49,.613,Q)*E(.074,.143,Te(te)),V=E(.17,.54,re)*E(.845,.639,re)*E(-.345,.126,Q),$=E(-.111,-.498,Q),ce=r()<.36,X=ce?-1:r()**7;let ae=.055+.009*V-.032*$;ae*=1-.077*$*E(-.647,-.543,Q),ae=Ae(ae,.049-.009*A[oe+1],I),ae=Ae(ae,.0095,E(-.558,-.627,Q)*E(.005,.054,re-(re>0?.537:-.405))),re<-.426&&re>-.496&&A[oe]<.1&&(ae*=Ae(.043,1,E(.016,.063,ro(te,(Q-.017)*1.23)))),ae=Ae(ae,.0081,D),ae=Ae(ae,.0175,E(.467,.585,Q)*E(.54,.689,re));const me=E(.518,.612,Q)*E(.496,.615,re)*E(.151,.073,Te(te));if(ae=Ae(ae,.0215,me),ae=Ae(ae,.009,C),C>0){const ge=p[oe];ae*=1-.68*ge*E(.002,.022,.225-Te(te));const de=fi(te,Q);let Se=0,ye=0;for(let _e=0;_e<3;_e++)Se+=t.normal.getZ(z[3*N+_e])*T[3*N+_e],ye+=t.normal.getX(z[3*N+_e])*T[3*N+_e];const Fe=E(.652,.693,re)*E(.145,.187,Te(te))*E(-.04,.49,Se),De=ui(de,Q,re,Se,Math.sign(te)*ye),Ce=Q+.42*de+.005*we(129*te+41*Q)+.002*we(274*te),pe=Dt(-(((Ce-.586)/.014)**2))+.62*Dt(-(((Ce-.611)/.009)**2))+.81*Dt(-(((Ce-.63)/.013)**2))+.48*Dt(-(((Ce-.658)/.012)**2));ae+=De*(.004+pe*(ce?.004:.011+.064*X));const se=di(te,Q,re,Se),et=we(101*Q-45*Te(te)+.71*we(178*Q+22*te)),Ie=E(.02,.06,-de);ae+=se*Ie*(.726+.106*et)*(ce?.004:.019+.048*X);const Ue=Ce-.59+.18*(Te(te)-.19)+.002*we(87*te),Ve=Fe*E(.212,.18,Te(te))*Dt(-((Ue/.009)**2));ae+=Ve*(.006+.023*X);const tt=Q-.561+.32*(Te(te)-.186)+.003*we(213*te+36*Q),Le=Fe*Dt(-((tt/.013)**2))*E(.134,.2,Te(te));ae+=Le*(ce?.003:.017+.028*X)}ae=Ae(ae,.019,E(.52,.731,re)*E(.255,.442,Q)*E(.115,.19,Te(te))*(1-C));const le=E(.704,.874,re)*E(.209,.292,Q)*E(.381,.326,Q);ae=Ae(ae,.014+.004*E(.337,.294,Q),le);const O=E(.68,.809,re)*E(.93,.853,re)*E(.19,.254,Q)*E(.367,.304,Q);ae*=1-.055*O;const ie=E(.514,.707,re)*E(.874,.765,re)*E(.071,.205,Q)*E(.42,.286,Q);ae=Ae(ae,.032,ie*.87*(1-.26*O));const ne=E(.505,.701,re)*E(.868,.754,re)*E(-.02,.13,Q)*E(.327,.236,Q);ae=Ae(ae,.041,ne*.82);const W=E(.038,.117,Te(te))*E(.72,.844,re)*E(.264,.34,Q)*E(.475,.4,Q);if(ae+=W*(.0025+.008*X),re>.765){const ge=Te(te),de=ge*Fi,Se=p0(de,Q),ye=E(.389,.401,Q),Fe=ye*(63e-5*we(1203*te)+32e-5*we(1901*te+656*Q));ae*=1-E(-.008,8e-4+.0012*ye,Se+Fe);const De=zo(ge),Ce=Q-De,pe=E(.86,.919,re)*E(.409,.372,Q)*E(.309,.342,Q),se=.47*we(989*te+423*Q)+.31*we(1807*te-1408*Q)+.22*we(3022*te+2629*Q);ae*=1-pe*(.246-.194*se-.255*xe(0,X));const et=E(.002,-.004,Ce)*E(.043,.016,ge),Ie=E(.0039+.0019*se+.00242*et,48e-5+88e-5*et,Te(Ce))*E(.056,.029,ge),Ue=E(.0046+86e-5*se,.0013,ge)*E(.334,.344,Q)*E(.38,.365,Q);if(ae*=1-.997*E(.869,.913,re)*xe(Ie,Ue),A[oe]<0){const tt=Te(A[oe+1])+41e-5*we(Q*549+te*1882)+32e-5*we(te*679+re*546)+29e-5*we(789*te+927*Q),Le=E(.466,.485,Q-.147*(ge-.084)),$e=E(.001,.0027,tt)*E(.0084,.003,tt)*Le*(.001+.004*X)*(.63+.31*we(962*te)+.27*we(Q*653+te*461));ae=Ae(.0032,ae,E(.001,.013,tt))*E(53e-5,.0021,tt)+$e,A[oe]<=-1&&(ae=0)}}d(w,3*N,M,z,T,ae,x,v),ae*=o0(te,Q,re,w,3*N);const fe=r(),ue=w[3*N+1],ve=.48+.3*E(.01,.059,ae)+.22*I,he=ce?.52+.24*r():.979+ve*(.159*(r()-.5)+.192*X+.116*ue+.219*w[3*N+2]);L[4*N]=fe,L[4*N+1]=ae*he,L[4*N+2]=(r()+r()-1)*.075+.052*ue,L[4*N+3]=X,e&&(N+1&32767)===0&&e(N+1)}return e&&n%32768&&e(n),g.setAttribute("rate",new ho(P,1)),g.setAttribute("auricle",new ho(p,2)),g.setAttribute("part",new ho(x,3)),g.setAttribute("swath",new ho(v,3)),g.setAttribute("lock",new ho(w,3)),g.setAttribute("ao",new ho(u,1)),g.setAttribute("home",new ho(b,3)),g.setAttribute("tri",new ho(z,3)),g.setAttribute("bc",new ho(T,3)),g.setAttribute("st",new ho(A,2)),g.setAttribute("gene",new ho(L,4)),g.setAttribute("position",new xs([-1,0,0,1,0,0,-1,.36,0,1,.36,0,-1,.71,0,1,.71,0,0,1,0],3)),g.setIndex([0,1,2,2,1,3,2,3,4,4,3,5,4,5,6]),g.instanceCount=n,{h:g,total:R}}function _l(o,t,s,n,a,e,i){const{rest:l,rows:h,texture:d}=t,r=innerWidth<640?129e4:223e4,{h:c,total:f}=S0(o,t,a,r);c0(c);const m=new Rt({vertexShader:w0,fragmentShader:M0,side:wo,uniforms:{...s.canopy,...i,floorMap:{value:s.floorProbe.texture},foldState:{value:be()},jaw:{value:0},maskTex:{value:n},follicles:{value:t0()},frames:{value:d},rows:{value:h},sun:{value:s.sun.position},screenHeight:{value:1},visibleRoots:{value:r}}}),g=new Wt(v0(c),m);g.frustumCulled=!1,o.add(g);const p=jr(o,m.uniforms),v=h0(e,c,m.uniforms),u=u0(o,m.uniforms,h),x=pa+ua,w=Jc(o,{geometry:c},m.uniforms,x),b=r0(o,c,m.uniforms,x,f*.5,o.parent);o.material=new Rt({uniforms:m.uniforms,vertexShader:fa+Hn+Ws+`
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
   }`,fragmentShader:ri+da+Ws+g0+`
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
   }`});const z=k0(o,c,m.uniforms,e),T=h*512*4*3,A=d.image.data,L=new Float32Array(l.count*3),S=new Float32Array(l.count*3),y=S.slice(),k=new Float32Array(l.count);for(let Y=0;Y<l.count;Y++){const N=l.getZ(Y),j=l.getY(Y),Z=E(.56,.822,N)*E(.17,.331,j),ee=E(-.12,-.61,j);k[Y]=(.108+.054*E(-.39,-.68,N))*(1-.97*Z)*(1-.89*ee)}let M=-1;e.domElement.addEventListener("webglcontextrestored",()=>{M=-1});let R=!1;const _=new sn,{delta:F,pull:P}=t.brush,H=s0(t);return function(N,j,Z,ee){m.uniforms.envelope.value=ee,p(),m.uniforms.jaw.value=N.jaw,m.uniforms.foldState.value.set(.63*N.lie+.42*N.sit-.26*N.stretch,.3+.25*N.sit+.24*N.lie+.42*N.sleep+.46*N.pitch-.3*N.chin,.47*N.yaw),m.uniforms.screenHeight.value=e.getDrawingBufferSize(_).y;const q=Z.position.distanceTo(o.parent.position);m.uniforms.visibleRoots.value=Math.round(r*Ae(1,.74,E(5.5,8.5,q)));const K=N.contact?.current(),J=1/xe(1e-8,F.lengthSq()),oe=N.contact?.pressure??1,te=48-14*oe,Q=Dt(-j*24),re=Dt(-j*3.9),I=Dt(-j*24),D=Dt(-j*11),C=1/xe(.005,j);H.update(N);const V=o.parent.matrix.elements;for(let $=0;$<l.count;$++){const ce=$*4,X=$*3,ae=ce+T;let me=0,le=0,O=0,ie=0;if(K){le=A[ce]-K.x,O=A[ce+1]-K.y,ie=A[ce+2]-K.z;const se=je(1,xe(0,-(le*F.x+O*F.y+ie*F.z)*J));le+=se*F.x,O+=se*F.y,ie+=se*F.z;const et=le*le+O*O+ie*ie;if(et*te<1){const Ie=ce+h*512*4,Ue=A[Ie]*le+A[Ie+1]*O+A[Ie+2]*ie,Ve=1-E(.03,.089,Ue);me=xe(0,1-te*et)*(1-.24*se)*Ve*oe}}const ne=A[ce],W=A[ce+2],fe=V[0]*ne+V[8]*W+V[12],ue=A[ce+1],ze=V[2]*ne+V[10]*W+V[14],ve=(fe-S[X])*C-y[X],he=(ue-S[X+1])*C-y[X+1],ge=(ze-S[X+2])*C-y[X+2];S[X]=fe,S[X+1]=ue,S[X+2]=ze,R&&(y[X]+=ve*(1-D),y[X+1]+=he*(1-D),y[X+2]+=ge*(1-D));const de=R?-k[$]*(1-me)/Math.sqrt(1+.42*(ve*ve+he*he+ge*ge)):0,Se=(ve*V[0]+ge*V[2])*de,ye=he*de,Fe=(ve*V[8]+ge*V[10])*de,De=xe(me*me,A[ae+3]*re),Ce=me?24:Ae(24,4.8,je(1,De*2.72)),pe=me?Q:De>1e-4?Dt(-Ce*j):I;for(let se=0;se<3;se++){const et=(se===0?Se:se===1?ye:Fe)+H.force[ce+se]+me*me*((se===0?P.x+le*6.6:se===1?P.y+O*6.6:P.z+ie*6.6)-A[ce+h*512*4+se]*.584),Ie=A[ae+se]-et,Ue=L[X+se]+Ie*Ce;A[ae+se]=et+(Ie+Ue*j)*pe,L[X+se]=(L[X+se]-Ue*j*Ce)*pe}A[ae+3]=De}R=!0,v(),M<=0&&u(e),w(e),b(e,M),M=(M+1)%4,z(Z,j)}}class El extends tr{constructor(t){super(t),this.type=eo}parse(t){const i=function(L,S){switch(L){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(S||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(S||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(S||""))}},c=function(L,S,y){S=S||1024;let M=L.pos,R=-1,_=0,F="",P=String.fromCharCode.apply(null,new Uint16Array(L.subarray(M,M+128)));for(;0>(R=P.indexOf(`
`))&&_<S&&M<L.byteLength;)F+=P,_+=P.length,M+=128,P+=String.fromCharCode.apply(null,new Uint16Array(L.subarray(M,M+128)));return-1<R?(L.pos+=_+R+1,F+P.slice(0,R)):!1},f=function(L){const S=/^#\?(\S+)/,y=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,k=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,M=/^\s*FORMAT=(\S+)\s*$/,R=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,_={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let F,P;for((L.pos>=L.byteLength||!(F=c(L)))&&i(1,"no header found"),(P=F.match(S))||i(3,"bad initial token"),_.valid|=1,_.programtype=P[1],_.string+=F+`
`;F=c(L),F!==!1;){if(_.string+=F+`
`,F.charAt(0)==="#"){_.comments+=F+`
`;continue}if((P=F.match(y))&&(_.gamma=parseFloat(P[1])),(P=F.match(k))&&(_.exposure=parseFloat(P[1])),(P=F.match(M))&&(_.valid|=2,_.format=P[1]),(P=F.match(R))&&(_.valid|=4,_.height=parseInt(P[1],10),_.width=parseInt(P[2],10)),_.valid&2&&_.valid&4)break}return _.valid&2||i(3,"missing format specifier"),_.valid&4||i(3,"missing image size specifier"),_},m=function(L,S,y){const k=S;if(k<8||k>32767||L[0]!==2||L[1]!==2||L[2]&128)return new Uint8Array(L);k!==(L[2]<<8|L[3])&&i(3,"wrong scanline width");const M=new Uint8Array(4*S*y);M.length||i(4,"unable to allocate buffer space");let R=0,_=0;const F=4*k,P=new Uint8Array(4),H=new Uint8Array(F);let Y=y;for(;Y>0&&_<L.byteLength;){_+4>L.byteLength&&i(1),P[0]=L[_++],P[1]=L[_++],P[2]=L[_++],P[3]=L[_++],(P[0]!=2||P[1]!=2||(P[2]<<8|P[3])!=k)&&i(3,"bad rgbe scanline format");let N=0,j;for(;N<F&&_<L.byteLength;){j=L[_++];const ee=j>128;if(ee&&(j-=128),(j===0||N+j>F)&&i(3,"bad scanline data"),ee){const q=L[_++];for(let K=0;K<j;K++)H[N++]=q}else H.set(L.subarray(_,_+j),N),N+=j,_+=j}const Z=k;for(let ee=0;ee<Z;ee++){let q=0;M[R]=H[ee+q],q+=k,M[R+1]=H[ee+q],q+=k,M[R+2]=H[ee+q],q+=k,M[R+3]=H[ee+q],R+=4}Y--}return M},g=function(L,S,y,k){const M=L[S+3],R=Math.pow(2,M-128)/255;y[k+0]=L[S+0]*R,y[k+1]=L[S+1]*R,y[k+2]=L[S+2]*R,y[k+3]=1},p=function(L,S,y,k){const M=L[S+3],R=Math.pow(2,M-128)/255;y[k+0]=Kn.toHalfFloat(Math.min(L[S+0]*R,65504)),y[k+1]=Kn.toHalfFloat(Math.min(L[S+1]*R,65504)),y[k+2]=Kn.toHalfFloat(Math.min(L[S+2]*R,65504)),y[k+3]=Kn.toHalfFloat(1)},v=new Uint8Array(t);v.pos=0;const u=f(v),x=u.width,w=u.height,b=m(v.subarray(v.pos),x,w);let z,T,A;switch(this.type){case dn:A=b.length/4;const L=new Float32Array(A*4);for(let y=0;y<A;y++)g(b,y*4,L,y*4);z=L,T=dn;break;case eo:A=b.length/4;const S=new Uint16Array(A*4);for(let y=0;y<A;y++)p(b,y*4,S,y*4);z=S,T=eo;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:w,data:z,header:u.string,gamma:u.gamma,exposure:u.exposure,type:T}}setDataType(t){return this.type=t,this}load(t,s,n,a){function e(i,l){switch(i.type){case dn:case eo:i.colorSpace=Po,i.minFilter=Ct,i.magFilter=Ct,i.generateMipmaps=!1,i.flipY=!0;break}s&&s(i,l)}return super.load(t,e,n,a)}}class Fl extends or{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(s){return new F0(s)}),this.register(function(s){return new P0(s)}),this.register(function(s){return new U0(s)}),this.register(function(s){return new V0(s)}),this.register(function(s){return new H0(s)}),this.register(function(s){return new C0(s)}),this.register(function(s){return new j0(s)}),this.register(function(s){return new D0(s)}),this.register(function(s){return new N0(s)}),this.register(function(s){return new E0(s)}),this.register(function(s){return new O0(s)}),this.register(function(s){return new I0(s)}),this.register(function(s){return new q0(s)}),this.register(function(s){return new B0(s)}),this.register(function(s){return new L0(s)}),this.register(function(s){return new Y0(s)}),this.register(function(s){return new G0(s)})}load(t,s,n,a){const e=this;let i;if(this.resourcePath!=="")i=this.resourcePath;else if(this.path!==""){const d=In.extractUrlBase(t);i=In.resolveURL(d,this.path)}else i=In.extractUrlBase(t);this.manager.itemStart(t);const l=function(d){a?a(d):console.error(d),e.manager.itemError(t),e.manager.itemEnd(t)},h=new na(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(t,function(d){try{e.parse(d,i,function(r){s(r),e.manager.itemEnd(t)},l)}catch(r){l(r)}},n,l)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,s,n,a){let e;const i={},l={},h=new TextDecoder;if(typeof t=="string")e=JSON.parse(t);else if(t instanceof ArrayBuffer)if(h.decode(new Uint8Array(t,0,4))===Pi){try{i[ot.KHR_BINARY_GLTF]=new $0(t)}catch(c){a&&a(c);return}e=JSON.parse(i[ot.KHR_BINARY_GLTF].content)}else e=JSON.parse(h.decode(t));else e=t;if(e.asset===void 0||e.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const d=new il(e,{path:s||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});d.fileLoader.setRequestHeader(this.requestHeader);for(let r=0;r<this.pluginCallbacks.length;r++){const c=this.pluginCallbacks[r](d);c.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[c.name]=c,i[c.name]=!0}if(e.extensionsUsed)for(let r=0;r<e.extensionsUsed.length;++r){const c=e.extensionsUsed[r],f=e.extensionsRequired||[];switch(c){case ot.KHR_MATERIALS_UNLIT:i[c]=new _0;break;case ot.KHR_DRACO_MESH_COMPRESSION:i[c]=new X0(e,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:i[c]=new W0;break;case ot.KHR_MESH_QUANTIZATION:i[c]=new K0;break;default:f.indexOf(c)>=0&&l[c]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+c+'".')}}d.setExtensions(i),d.setPlugins(l),d.parse(n,a)}parseAsync(t,s){const n=this;return new Promise(function(a,e){n.parse(t,s,a,e)})}}function R0(){let o={};return{get:function(t){return o[t]},add:function(t,s){o[t]=s},remove:function(t){delete o[t]},removeAll:function(){o={}}}}const ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class L0{constructor(t){this.parser=t,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,s=this.parser.json.nodes||[];for(let n=0,a=s.length;n<a;n++){const e=s[n];e.extensions&&e.extensions[this.name]&&e.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,e.extensions[this.name].light)}}_loadLight(t){const s=this.parser,n="light:"+t;let a=s.cache.get(n);if(a)return a;const e=s.json,h=((e.extensions&&e.extensions[this.name]||{}).lights||[])[t];let d;const r=new co(16777215);h.color!==void 0&&r.setRGB(h.color[0],h.color[1],h.color[2],Po);const c=h.range!==void 0?h.range:0;switch(h.type){case"directional":d=new ar(r),d.target.position.set(0,0,-1),d.add(d.target);break;case"point":d=new sr(r),d.distance=c;break;case"spot":d=new nr(r),d.distance=c,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,d.angle=h.spot.outerConeAngle,d.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,d.target.position.set(0,0,-1),d.add(d.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return d.position.set(0,0,0),_o(d,h),h.intensity!==void 0&&(d.intensity=h.intensity),d.name=s.createUniqueName(h.name||"light_"+t),a=Promise.resolve(d),s.cache.add(n,a),a}getDependency(t,s){if(t==="light")return this._loadLight(s)}createNodeAttachment(t){const s=this,n=this.parser,e=n.json.nodes[t],l=(e.extensions&&e.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(h){return n._getNodeRef(s.cache,l,h)})}}class _0{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return fn}extendParams(t,s,n){const a=[];t.color=new co(1,1,1),t.opacity=1;const e=s.pbrMetallicRoughness;if(e){if(Array.isArray(e.baseColorFactor)){const i=e.baseColorFactor;t.color.setRGB(i[0],i[1],i[2],Po),t.opacity=i[3]}e.baseColorTexture!==void 0&&a.push(n.assignTexture(t,"map",e.baseColorTexture,mn))}return Promise.all(a)}}class E0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,s){const a=this.parser.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=a.extensions[this.name].emissiveStrength;return e!==void 0&&(s.emissiveIntensity=e),Promise.resolve()}}class F0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Io}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];if(i.clearcoatFactor!==void 0&&(s.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&e.push(n.assignTexture(s,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(s.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&e.push(n.assignTexture(s,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(e.push(n.assignTexture(s,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const l=i.clearcoatNormalTexture.scale;s.clearcoatNormalScale=new sn(l,l)}return Promise.all(e)}}class P0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Io}extendMaterialParams(t,s){const a=this.parser.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=a.extensions[this.name];return s.dispersion=e.dispersion!==void 0?e.dispersion:0,Promise.resolve()}}class I0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Io}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return i.iridescenceFactor!==void 0&&(s.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&e.push(n.assignTexture(s,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(s.iridescenceIOR=i.iridescenceIor),s.iridescenceThicknessRange===void 0&&(s.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&e.push(n.assignTexture(s,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(e)}}class C0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Io}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[];s.sheenColor=new co(0,0,0),s.sheenRoughness=0,s.sheen=1;const i=a.extensions[this.name];if(i.sheenColorFactor!==void 0){const l=i.sheenColorFactor;s.sheenColor.setRGB(l[0],l[1],l[2],Po)}return i.sheenRoughnessFactor!==void 0&&(s.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&e.push(n.assignTexture(s,"sheenColorMap",i.sheenColorTexture,mn)),i.sheenRoughnessTexture!==void 0&&e.push(n.assignTexture(s,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(e)}}class j0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Io}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return i.transmissionFactor!==void 0&&(s.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&e.push(n.assignTexture(s,"transmissionMap",i.transmissionTexture)),Promise.all(e)}}class D0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Io}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];s.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&e.push(n.assignTexture(s,"thicknessMap",i.thicknessTexture)),s.attenuationDistance=i.attenuationDistance||1/0;const l=i.attenuationColor||[1,1,1];return s.attenuationColor=new co().setRGB(l[0],l[1],l[2],Po),Promise.all(e)}}class N0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Io}extendMaterialParams(t,s){const a=this.parser.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=a.extensions[this.name];return s.ior=e.ior!==void 0?e.ior:1.5,Promise.resolve()}}class O0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Io}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];s.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&e.push(n.assignTexture(s,"specularIntensityMap",i.specularTexture));const l=i.specularColorFactor||[1,1,1];return s.specularColor=new co().setRGB(l[0],l[1],l[2],Po),i.specularColorTexture!==void 0&&e.push(n.assignTexture(s,"specularColorMap",i.specularColorTexture,mn)),Promise.all(e)}}class B0{constructor(t){this.parser=t,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Io}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return s.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&e.push(n.assignTexture(s,"bumpMap",i.bumpTexture)),Promise.all(e)}}class q0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Io}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return i.anisotropyStrength!==void 0&&(s.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(s.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&e.push(n.assignTexture(s,"anisotropyMap",i.anisotropyTexture)),Promise.all(e)}}class U0{constructor(t){this.parser=t,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(t){const s=this.parser,n=s.json,a=n.textures[t];if(!a.extensions||!a.extensions[this.name])return null;const e=a.extensions[this.name],i=s.options.ktx2Loader;if(!i){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return s.loadTextureImage(t,e.source,i)}}class V0{constructor(t){this.parser=t,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(t){const s=this.name,n=this.parser,a=n.json,e=a.textures[t];if(!e.extensions||!e.extensions[s])return null;const i=e.extensions[s],l=a.images[i.source];let h=n.textureLoader;if(l.uri){const d=n.options.manager.getHandler(l.uri);d!==null&&(h=d)}return n.loadTextureImage(t,i.source,h)}}class H0{constructor(t){this.parser=t,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(t){const s=this.name,n=this.parser,a=n.json,e=a.textures[t];if(!e.extensions||!e.extensions[s])return null;const i=e.extensions[s],l=a.images[i.source];let h=n.textureLoader;if(l.uri){const d=n.options.manager.getHandler(l.uri);d!==null&&(h=d)}return n.loadTextureImage(t,i.source,h)}}class Y0{constructor(t){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const s=this.parser.json,n=s.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const a=n.extensions[this.name],e=this.parser.getDependency("buffer",a.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return e.then(function(l){const h=a.byteOffset||0,d=a.byteLength||0,r=a.count,c=a.byteStride,f=new Uint8Array(l,h,d);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(r,c,f,a.mode,a.filter).then(function(m){return m.buffer}):i.ready.then(function(){const m=new ArrayBuffer(r*c);return i.decodeGltfBuffer(new Uint8Array(m),r,c,f,a.mode,a.filter),m})})}else return null}}class G0{constructor(t){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const s=this.parser.json,n=s.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const a=s.meshes[n.mesh];for(const d of a.primitives)if(d.mode!==yo.TRIANGLES&&d.mode!==yo.TRIANGLE_STRIP&&d.mode!==yo.TRIANGLE_FAN&&d.mode!==void 0)return null;const i=n.extensions[this.name].attributes,l=[],h={};for(const d in i)l.push(this.parser.getDependency("accessor",i[d]).then(r=>(h[d]=r,h[d])));return l.length<1?null:(l.push(this.parser.createNodeMesh(t)),Promise.all(l).then(d=>{const r=d.pop(),c=r.isGroup?r.children:[r],f=d[0].count,m=[];for(const g of c){const p=new Lt,v=new nt,u=new Vn,x=new nt(1,1,1),w=new ir(g.geometry,g.material,f);for(let b=0;b<f;b++)h.TRANSLATION&&v.fromBufferAttribute(h.TRANSLATION,b),h.ROTATION&&u.fromBufferAttribute(h.ROTATION,b),h.SCALE&&x.fromBufferAttribute(h.SCALE,b),w.setMatrixAt(b,p.compose(v,u,x));for(const b in h)if(b==="_COLOR_0"){const z=h[b];w.instanceColor=new ho(z.array,z.itemSize,z.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,h[b]);ni.prototype.copy.call(w,g),this.parser.assignFinalMaterial(w),m.push(w)}return r.isGroup?(r.clear(),r.add(...m),r):m[0]}))}}const Pi="glTF",Sn=12,Ya={JSON:1313821514,BIN:5130562};class $0{constructor(t){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;const s=new DataView(t,0,Sn),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:s.getUint32(4,!0),length:s.getUint32(8,!0)},this.header.magic!==Pi)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-Sn,e=new DataView(t,Sn);let i=0;for(;i<a;){const l=e.getUint32(i,!0);i+=4;const h=e.getUint32(i,!0);if(i+=4,h===Ya.JSON){const d=new Uint8Array(t,Sn+i,l);this.content=n.decode(d)}else if(h===Ya.BIN){const d=Sn+i;this.body=t.slice(d,d+l)}i+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class X0{constructor(t,s){if(!s)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=s,this.dracoLoader.preload()}decodePrimitive(t,s){const n=this.json,a=this.dracoLoader,e=t.extensions[this.name].bufferView,i=t.extensions[this.name].attributes,l={},h={},d={};for(const r in i){const c=ta[r]||r.toLowerCase();l[c]=i[r]}for(const r in t.attributes){const c=ta[r]||r.toLowerCase();if(i[r]!==void 0){const f=n.accessors[t.attributes[r]],m=pn[f.componentType];d[c]=m.name,h[c]=f.normalized===!0}}return s.getDependency("bufferView",e).then(function(r){return new Promise(function(c,f){a.decodeDracoFile(r,function(m){for(const g in m.attributes){const p=m.attributes[g],v=h[g];v!==void 0&&(p.normalized=v)}c(m)},l,d,Po,f)})})}}class W0{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(t,s){return(s.texCoord===void 0||s.texCoord===t.channel)&&s.offset===void 0&&s.rotation===void 0&&s.scale===void 0||(t=t.clone(),s.texCoord!==void 0&&(t.channel=s.texCoord),s.offset!==void 0&&t.offset.fromArray(s.offset),s.rotation!==void 0&&(t.rotation=s.rotation),s.scale!==void 0&&t.repeat.fromArray(s.scale),t.needsUpdate=!0),t}}class K0{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}}class Ii extends Rr{constructor(t,s,n,a){super(t,s,n,a)}copySampleValue_(t){const s=this.resultBuffer,n=this.sampleValues,a=this.valueSize,e=t*a*3+a;for(let i=0;i!==a;i++)s[i]=n[e+i];return s}interpolate_(t,s,n,a){const e=this.resultBuffer,i=this.sampleValues,l=this.valueSize,h=l*2,d=l*3,r=a-s,c=(n-s)/r,f=c*c,m=f*c,g=t*d,p=g-d,v=-2*m+3*f,u=m-f,x=1-v,w=u-f+c;for(let b=0;b!==l;b++){const z=i[p+b+l],T=i[p+b+h]*r,A=i[g+b+l],L=i[g+b]*r;e[b]=x*z+w*T+v*A+u*L}return e}}const Z0=new Vn;class Q0 extends Ii{interpolate_(t,s,n,a){const e=super.interpolate_(t,s,n,a);return Z0.fromArray(e).normalize().toArray(e),e}}const yo={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},pn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ga={9728:Ht,9729:Ct,9984:dr,9985:fr,9986:hr,9987:Zo},$a={33071:pr,33648:ur,10497:Os},Cs={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ta={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Go={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},J0={CUBICSPLINE:void 0,LINEAR:ai,STEP:Ar},js={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function el(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new si({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Sr})),o.DefaultMaterial}function en(o,t,s){for(const n in s.extensions)o[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=s.extensions[n])}function _o(o,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(o.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function tl(o,t,s){let n=!1,a=!1,e=!1;for(let d=0,r=t.length;d<r;d++){const c=t[d];if(c.POSITION!==void 0&&(n=!0),c.NORMAL!==void 0&&(a=!0),c.COLOR_0!==void 0&&(e=!0),n&&a&&e)break}if(!n&&!a&&!e)return Promise.resolve(o);const i=[],l=[],h=[];for(let d=0,r=t.length;d<r;d++){const c=t[d];if(n){const f=c.POSITION!==void 0?s.getDependency("accessor",c.POSITION):o.attributes.position;i.push(f)}if(a){const f=c.NORMAL!==void 0?s.getDependency("accessor",c.NORMAL):o.attributes.normal;l.push(f)}if(e){const f=c.COLOR_0!==void 0?s.getDependency("accessor",c.COLOR_0):o.attributes.color;h.push(f)}}return Promise.all([Promise.all(i),Promise.all(l),Promise.all(h)]).then(function(d){const r=d[0],c=d[1],f=d[2];return n&&(o.morphAttributes.position=r),a&&(o.morphAttributes.normal=c),e&&(o.morphAttributes.color=f),o.morphTargetsRelative=!0,o})}function ol(o,t){if(o.updateMorphTargets(),t.weights!==void 0)for(let s=0,n=t.weights.length;s<n;s++)o.morphTargetInfluences[s]=t.weights[s];if(t.extras&&Array.isArray(t.extras.targetNames)){const s=t.extras.targetNames;if(o.morphTargetInfluences.length===s.length){o.morphTargetDictionary={};for(let n=0,a=s.length;n<a;n++)o.morphTargetDictionary[s[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function nl(o){let t;const s=o.extensions&&o.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(s?t="draco:"+s.bufferView+":"+s.indices+":"+Ds(s.attributes):t=o.indices+":"+Ds(o.attributes)+":"+o.mode,o.targets!==void 0)for(let n=0,a=o.targets.length;n<a;n++)t+=":"+Ds(o.targets[n]);return t}function Ds(o){let t="";const s=Object.keys(o).sort();for(let n=0,a=s.length;n<a;n++)t+=s[n]+":"+o[s[n]]+";";return t}function oa(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function sl(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const al=new Lt;class il{constructor(t={},s={}){this.json=t,this.extensions={},this.plugins={},this.options=s,this.cache=new R0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,a=-1,e=!1,i=-1;if(typeof navigator<"u"){const l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;const h=l.match(/Version\/(\d+)/);a=n&&h?parseInt(h[1],10):-1,e=l.indexOf("Firefox")>-1,i=e?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&a<17||e&&i<98?this.textureLoader=new rr(this.options.manager):this.textureLoader=new cr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new na(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,s){const n=this,a=this.json,e=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(i){return i._markDefs&&i._markDefs()}),Promise.all(this._invokeAll(function(i){return i.beforeRoot&&i.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(i){const l={scene:i[0][a.scene||0],scenes:i[0],animations:i[1],cameras:i[2],asset:a.asset,parser:n,userData:{}};return en(e,l,a),_o(l,a),Promise.all(n._invokeAll(function(h){return h.afterRoot&&h.afterRoot(l)})).then(function(){for(const h of l.scenes)h.updateMatrixWorld();t(l)})}).catch(s)}_markDefs(){const t=this.json.nodes||[],s=this.json.skins||[],n=this.json.meshes||[];for(let a=0,e=s.length;a<e;a++){const i=s[a].joints;for(let l=0,h=i.length;l<h;l++)t[i[l]].isBone=!0}for(let a=0,e=t.length;a<e;a++){const i=t[a];i.mesh!==void 0&&(this._addNodeRef(this.meshCache,i.mesh),i.skin!==void 0&&(n[i.mesh].isSkinnedMesh=!0)),i.camera!==void 0&&this._addNodeRef(this.cameraCache,i.camera)}}_addNodeRef(t,s){s!==void 0&&(t.refs[s]===void 0&&(t.refs[s]=t.uses[s]=0),t.refs[s]++)}_getNodeRef(t,s,n){if(t.refs[s]<=1)return n;const a=n.clone(),e=(i,l)=>{const h=this.associations.get(i);h!=null&&this.associations.set(l,h);for(const[d,r]of i.children.entries())e(r,l.children[d])};return e(n,a),a.name+="_instance_"+t.uses[s]++,a}_invokeOne(t){const s=Object.values(this.plugins);s.push(this);for(let n=0;n<s.length;n++){const a=t(s[n]);if(a)return a}return null}_invokeAll(t){const s=Object.values(this.plugins);s.unshift(this);const n=[];for(let a=0;a<s.length;a++){const e=t(s[a]);e&&n.push(e)}return n}getDependency(t,s){const n=t+":"+s;let a=this.cache.get(n);if(!a){switch(t){case"scene":a=this.loadScene(s);break;case"node":a=this._invokeOne(function(e){return e.loadNode&&e.loadNode(s)});break;case"mesh":a=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(s)});break;case"accessor":a=this.loadAccessor(s);break;case"bufferView":a=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(s)});break;case"buffer":a=this.loadBuffer(s);break;case"material":a=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(s)});break;case"texture":a=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(s)});break;case"skin":a=this.loadSkin(s);break;case"animation":a=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(s)});break;case"camera":a=this.loadCamera(s);break;default:if(a=this._invokeOne(function(e){return e!=this&&e.getDependency&&e.getDependency(t,s)}),!a)throw new Error("Unknown type: "+t);break}this.cache.add(n,a)}return a}getDependencies(t){let s=this.cache.get(t);if(!s){const n=this,a=this.json[t+(t==="mesh"?"es":"s")]||[];s=Promise.all(a.map(function(e,i){return n.getDependency(t,i)})),this.cache.add(t,s)}return s}loadBuffer(t){const s=this.json.buffers[t],n=this.fileLoader;if(s.type&&s.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+s.type+" buffer type is not supported.");if(s.uri===void 0&&t===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(e,i){n.load(In.resolveURL(s.uri,a.path),e,void 0,function(){i(new Error('THREE.GLTFLoader: Failed to load buffer "'+s.uri+'".'))})})}loadBufferView(t){const s=this.json.bufferViews[t];return this.getDependency("buffer",s.buffer).then(function(n){const a=s.byteLength||0,e=s.byteOffset||0;return n.slice(e,e+a)})}loadAccessor(t){const s=this,n=this.json,a=this.json.accessors[t];if(a.bufferView===void 0&&a.sparse===void 0){const i=Cs[a.type],l=pn[a.componentType],h=a.normalized===!0,d=new l(a.count*i);return Promise.resolve(new Yt(d,i,h))}const e=[];return a.bufferView!==void 0?e.push(this.getDependency("bufferView",a.bufferView)):e.push(null),a.sparse!==void 0&&(e.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),e.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(e).then(function(i){const l=i[0],h=Cs[a.type],d=pn[a.componentType],r=d.BYTES_PER_ELEMENT,c=r*h,f=a.byteOffset||0,m=a.bufferView!==void 0?n.bufferViews[a.bufferView].byteStride:void 0,g=a.normalized===!0;let p,v;if(m&&m!==c){const u=Math.floor(f/m),x="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+u+":"+a.count;let w=s.cache.get(x);w||(p=new d(l,u*m,a.count*m/r),w=new lr(p,m/r),s.cache.add(x,w)),v=new la(w,h,f%m/r,g)}else l===null?p=new d(a.count*h):p=new d(l,f,a.count*h),v=new Yt(p,h,g);if(a.sparse!==void 0){const u=Cs.SCALAR,x=pn[a.sparse.indices.componentType],w=a.sparse.indices.byteOffset||0,b=a.sparse.values.byteOffset||0,z=new x(i[1],w,a.sparse.count*u),T=new d(i[2],b,a.sparse.count*h);l!==null&&(v=new Yt(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let A=0,L=z.length;A<L;A++){const S=z[A];if(v.setX(S,T[A*h]),h>=2&&v.setY(S,T[A*h+1]),h>=3&&v.setZ(S,T[A*h+2]),h>=4&&v.setW(S,T[A*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=g}return v})}loadTexture(t){const s=this.json,n=this.options,e=s.textures[t].source,i=s.images[e];let l=this.textureLoader;if(i.uri){const h=n.manager.getHandler(i.uri);h!==null&&(l=h)}return this.loadTextureImage(t,e,l)}loadTextureImage(t,s,n){const a=this,e=this.json,i=e.textures[t],l=e.images[s],h=(l.uri||l.bufferView)+":"+i.sampler;if(this.textureCache[h])return this.textureCache[h];const d=this.loadImageSource(s,n).then(function(r){r.flipY=!1,r.name=i.name||l.name||"",r.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(r.name=l.uri);const f=(e.samplers||{})[i.sampler]||{};return r.magFilter=Ga[f.magFilter]||Ct,r.minFilter=Ga[f.minFilter]||Zo,r.wrapS=$a[f.wrapS]||Os,r.wrapT=$a[f.wrapT]||Os,r.generateMipmaps=!r.isCompressedTexture&&r.minFilter!==Ht&&r.minFilter!==Ct,a.associations.set(r,{textures:t}),r}).catch(function(){return null});return this.textureCache[h]=d,d}loadImageSource(t,s){const n=this,a=this.json,e=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(c=>c.clone());const i=a.images[t],l=self.URL||self.webkitURL;let h=i.uri||"",d=!1;if(i.bufferView!==void 0)h=n.getDependency("bufferView",i.bufferView).then(function(c){d=!0;const f=new Blob([c],{type:i.mimeType});return h=l.createObjectURL(f),h});else if(i.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const r=Promise.resolve(h).then(function(c){return new Promise(function(f,m){let g=f;s.isImageBitmapLoader===!0&&(g=function(p){const v=new Ns(p);v.needsUpdate=!0,f(v)}),s.load(In.resolveURL(c,e.path),g,void 0,m)})}).then(function(c){return d===!0&&l.revokeObjectURL(h),_o(c,i),c.userData.mimeType=i.mimeType||sl(i.uri),c}).catch(function(c){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),c});return this.sourceCache[t]=r,r}assignTexture(t,s,n,a){const e=this;return this.getDependency("texture",n.index).then(function(i){if(!i)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(i=i.clone(),i.channel=n.texCoord),e.extensions[ot.KHR_TEXTURE_TRANSFORM]){const l=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(l){const h=e.associations.get(i);i=e.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(i,l),e.associations.set(i,h)}}return a!==void 0&&(i.colorSpace=a),t[s]=i,i})}assignFinalMaterial(t){const s=t.geometry;let n=t.material;const a=s.attributes.tangent===void 0,e=s.attributes.color!==void 0,i=s.attributes.normal===void 0;if(t.isPoints){const l="PointsMaterial:"+n.uuid;let h=this.cache.get(l);h||(h=new mr,_s.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,h.sizeAttenuation=!1,this.cache.add(l,h)),n=h}else if(t.isLine){const l="LineBasicMaterial:"+n.uuid;let h=this.cache.get(l);h||(h=new gr,_s.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,this.cache.add(l,h)),n=h}if(a||e||i){let l="ClonedMaterial:"+n.uuid+":";a&&(l+="derivative-tangents:"),e&&(l+="vertex-colors:"),i&&(l+="flat-shading:");let h=this.cache.get(l);h||(h=n.clone(),e&&(h.vertexColors=!0),i&&(h.flatShading=!0),a&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(l,h),this.associations.set(h,this.associations.get(n))),n=h}t.material=n}getMaterialType(){return si}loadMaterial(t){const s=this,n=this.json,a=this.extensions,e=n.materials[t];let i;const l={},h=e.extensions||{},d=[];if(h[ot.KHR_MATERIALS_UNLIT]){const c=a[ot.KHR_MATERIALS_UNLIT];i=c.getMaterialType(),d.push(c.extendParams(l,e,s))}else{const c=e.pbrMetallicRoughness||{};if(l.color=new co(1,1,1),l.opacity=1,Array.isArray(c.baseColorFactor)){const f=c.baseColorFactor;l.color.setRGB(f[0],f[1],f[2],Po),l.opacity=f[3]}c.baseColorTexture!==void 0&&d.push(s.assignTexture(l,"map",c.baseColorTexture,mn)),l.metalness=c.metallicFactor!==void 0?c.metallicFactor:1,l.roughness=c.roughnessFactor!==void 0?c.roughnessFactor:1,c.metallicRoughnessTexture!==void 0&&(d.push(s.assignTexture(l,"metalnessMap",c.metallicRoughnessTexture)),d.push(s.assignTexture(l,"roughnessMap",c.metallicRoughnessTexture))),i=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),d.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,l)})))}e.doubleSided===!0&&(l.side=wo);const r=e.alphaMode||js.OPAQUE;if(r===js.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,r===js.MASK&&(l.alphaTest=e.alphaCutoff!==void 0?e.alphaCutoff:.5)),e.normalTexture!==void 0&&i!==fn&&(d.push(s.assignTexture(l,"normalMap",e.normalTexture)),l.normalScale=new sn(1,1),e.normalTexture.scale!==void 0)){const c=e.normalTexture.scale;l.normalScale.set(c,c)}if(e.occlusionTexture!==void 0&&i!==fn&&(d.push(s.assignTexture(l,"aoMap",e.occlusionTexture)),e.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=e.occlusionTexture.strength)),e.emissiveFactor!==void 0&&i!==fn){const c=e.emissiveFactor;l.emissive=new co().setRGB(c[0],c[1],c[2],Po)}return e.emissiveTexture!==void 0&&i!==fn&&d.push(s.assignTexture(l,"emissiveMap",e.emissiveTexture,mn)),Promise.all(d).then(function(){const c=new i(l);return e.name&&(c.name=e.name),_o(c,e),s.associations.set(c,{materials:t}),e.extensions&&en(a,c,e),c})}createUniqueName(t){const s=yr.sanitizeNodeName(t||"");return s in this.nodeNamesUsed?s+"_"+ ++this.nodeNamesUsed[s]:(this.nodeNamesUsed[s]=0,s)}loadGeometries(t){const s=this,n=this.extensions,a=this.primitiveCache;function e(l){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,s).then(function(h){return Xa(h,l,s)})}const i=[];for(let l=0,h=t.length;l<h;l++){const d=t[l],r=nl(d),c=a[r];if(c)i.push(c.promise);else{let f;d.extensions&&d.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=e(d):f=Xa(new To,d,s),a[r]={primitive:d,promise:f},i.push(f)}}return Promise.all(i)}loadMesh(t){const s=this,n=this.json,a=this.extensions,e=n.meshes[t],i=e.primitives,l=[];for(let h=0,d=i.length;h<d;h++){const r=i[h].material===void 0?el(this.cache):this.getDependency("material",i[h].material);l.push(r)}return l.push(s.loadGeometries(i)),Promise.all(l).then(function(h){const d=h.slice(0,h.length-1),r=h[h.length-1],c=[];for(let m=0,g=r.length;m<g;m++){const p=r[m],v=i[m];let u;const x=d[m];if(v.mode===yo.TRIANGLES||v.mode===yo.TRIANGLE_STRIP||v.mode===yo.TRIANGLE_FAN||v.mode===void 0)u=e.isSkinnedMesh===!0?new xr(p,x):new Wt(p,x),u.isSkinnedMesh===!0&&u.normalizeSkinWeights(),v.mode===yo.TRIANGLE_STRIP?u.geometry=Ma(u.geometry,Lr):v.mode===yo.TRIANGLE_FAN&&(u.geometry=Ma(u.geometry,_r));else if(v.mode===yo.LINES)u=new wr(p,x);else if(v.mode===yo.LINE_STRIP)u=new vr(p,x);else if(v.mode===yo.LINE_LOOP)u=new br(p,x);else if(v.mode===yo.POINTS)u=new Qo(p,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(u.geometry.morphAttributes).length>0&&ol(u,e),u.name=s.createUniqueName(e.name||"mesh_"+t),_o(u,e),v.extensions&&en(a,u,v),s.assignFinalMaterial(u),c.push(u)}for(let m=0,g=c.length;m<g;m++)s.associations.set(c[m],{meshes:t,primitives:m});if(c.length===1)return e.extensions&&en(a,c[0],e),c[0];const f=new ss;e.extensions&&en(a,f,e),s.associations.set(f,{meshes:t});for(let m=0,g=c.length;m<g;m++)f.add(c[m]);return f})}loadCamera(t){let s;const n=this.json.cameras[t],a=n[n.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?s=new kr(Fo.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):n.type==="orthographic"&&(s=new Ho(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),n.name&&(s.name=this.createUniqueName(n.name)),_o(s,n),Promise.resolve(s)}loadSkin(t){const s=this.json.skins[t],n=[];for(let a=0,e=s.joints.length;a<e;a++)n.push(this._loadNodeShallow(s.joints[a]));return s.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",s.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(a){const e=a.pop(),i=a,l=[],h=[];for(let d=0,r=i.length;d<r;d++){const c=i[d];if(c){l.push(c);const f=new Lt;e!==null&&f.fromArray(e.array,d*16),h.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',s.joints[d])}return new Mr(l,h)})}loadAnimation(t){const s=this.json,n=this,a=s.animations[t],e=a.name?a.name:"animation_"+t,i=[],l=[],h=[],d=[],r=[];for(let c=0,f=a.channels.length;c<f;c++){const m=a.channels[c],g=a.samplers[m.sampler],p=m.target,v=p.node,u=a.parameters!==void 0?a.parameters[g.input]:g.input,x=a.parameters!==void 0?a.parameters[g.output]:g.output;p.node!==void 0&&(i.push(this.getDependency("node",v)),l.push(this.getDependency("accessor",u)),h.push(this.getDependency("accessor",x)),d.push(g),r.push(p))}return Promise.all([Promise.all(i),Promise.all(l),Promise.all(h),Promise.all(d),Promise.all(r)]).then(function(c){const f=c[0],m=c[1],g=c[2],p=c[3],v=c[4],u=[];for(let w=0,b=f.length;w<b;w++){const z=f[w],T=m[w],A=g[w],L=p[w],S=v[w];if(z===void 0)continue;z.updateMatrix&&z.updateMatrix();const y=n._createAnimationTracks(z,T,A,L,S);if(y)for(let k=0;k<y.length;k++)u.push(y[k])}const x=new zr(e,void 0,u);return _o(x,a),x})}createNodeMesh(t){const s=this.json,n=this,a=s.nodes[t];return a.mesh===void 0?null:n.getDependency("mesh",a.mesh).then(function(e){const i=n._getNodeRef(n.meshCache,a.mesh,e);return a.weights!==void 0&&i.traverse(function(l){if(l.isMesh)for(let h=0,d=a.weights.length;h<d;h++)l.morphTargetInfluences[h]=a.weights[h]}),i})}loadNode(t){const s=this.json,n=this,a=s.nodes[t],e=n._loadNodeShallow(t),i=[],l=a.children||[];for(let d=0,r=l.length;d<r;d++)i.push(n.getDependency("node",l[d]));const h=a.skin===void 0?Promise.resolve(null):n.getDependency("skin",a.skin);return Promise.all([e,Promise.all(i),h]).then(function(d){const r=d[0],c=d[1],f=d[2];f!==null&&r.traverse(function(m){m.isSkinnedMesh&&m.bind(f,al)});for(let m=0,g=c.length;m<g;m++)r.add(c[m]);return r})}_loadNodeShallow(t){const s=this.json,n=this.extensions,a=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const e=s.nodes[t],i=e.name?a.createUniqueName(e.name):"",l=[],h=a._invokeOne(function(d){return d.createNodeMesh&&d.createNodeMesh(t)});return h&&l.push(h),e.camera!==void 0&&l.push(a.getDependency("camera",e.camera).then(function(d){return a._getNodeRef(a.cameraCache,e.camera,d)})),a._invokeAll(function(d){return d.createNodeAttachment&&d.createNodeAttachment(t)}).forEach(function(d){l.push(d)}),this.nodeCache[t]=Promise.all(l).then(function(d){let r;if(e.isBone===!0?r=new Tr:d.length>1?r=new ss:d.length===1?r=d[0]:r=new ni,r!==d[0])for(let c=0,f=d.length;c<f;c++)r.add(d[c]);if(e.name&&(r.userData.name=e.name,r.name=i),_o(r,e),e.extensions&&en(n,r,e),e.matrix!==void 0){const c=new Lt;c.fromArray(e.matrix),r.applyMatrix4(c)}else e.translation!==void 0&&r.position.fromArray(e.translation),e.rotation!==void 0&&r.quaternion.fromArray(e.rotation),e.scale!==void 0&&r.scale.fromArray(e.scale);if(!a.associations.has(r))a.associations.set(r,{});else if(e.mesh!==void 0&&a.meshCache.refs[e.mesh]>1){const c=a.associations.get(r);a.associations.set(r,{...c})}return a.associations.get(r).nodes=t,r}),this.nodeCache[t]}loadScene(t){const s=this.extensions,n=this.json.scenes[t],a=this,e=new ss;n.name&&(e.name=a.createUniqueName(n.name)),_o(e,n),n.extensions&&en(s,e,n);const i=n.nodes||[],l=[];for(let h=0,d=i.length;h<d;h++)l.push(a.getDependency("node",i[h]));return Promise.all(l).then(function(h){for(let r=0,c=h.length;r<c;r++)e.add(h[r]);const d=r=>{const c=new Map;for(const[f,m]of a.associations)(f instanceof _s||f instanceof Ns)&&c.set(f,m);return r.traverse(f=>{const m=a.associations.get(f);m!=null&&c.set(f,m)}),c};return a.associations=d(e),e})}_createAnimationTracks(t,s,n,a,e){const i=[],l=t.name?t.name:t.uuid,h=[];Go[e.path]===Go.weights?t.traverse(function(f){f.morphTargetInfluences&&h.push(f.name?f.name:f.uuid)}):h.push(l);let d;switch(Go[e.path]){case Go.weights:d=Ta;break;case Go.rotation:d=Aa;break;case Go.translation:case Go.scale:d=za;break;default:switch(n.itemSize){case 1:d=Ta;break;case 2:case 3:default:d=za;break}break}const r=a.interpolation!==void 0?J0[a.interpolation]:ai,c=this._getArrayFromAccessor(n);for(let f=0,m=h.length;f<m;f++){const g=new d(h[f]+"."+Go[e.path],s.array,c,r);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),i.push(g)}return i}_getArrayFromAccessor(t){let s=t.array;if(t.normalized){const n=oa(s.constructor),a=new Float32Array(s.length);for(let e=0,i=s.length;e<i;e++)a[e]=s[e]*n;s=a}return s}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const a=this instanceof Aa?Q0:Ii;return new a(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function rl(o,t,s){const n=t.attributes,a=new ia;if(n.POSITION!==void 0){const l=s.json.accessors[n.POSITION],h=l.min,d=l.max;if(h!==void 0&&d!==void 0){if(a.set(new nt(h[0],h[1],h[2]),new nt(d[0],d[1],d[2])),l.normalized){const r=oa(pn[l.componentType]);a.min.multiplyScalar(r),a.max.multiplyScalar(r)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const e=t.targets;if(e!==void 0){const l=new nt,h=new nt;for(let d=0,r=e.length;d<r;d++){const c=e[d];if(c.POSITION!==void 0){const f=s.json.accessors[c.POSITION],m=f.min,g=f.max;if(m!==void 0&&g!==void 0){if(h.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),h.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),h.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),f.normalized){const p=oa(pn[f.componentType]);h.multiplyScalar(p)}l.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(l)}o.boundingBox=a;const i=new Ja;a.getCenter(i.center),i.radius=a.min.distanceTo(a.max)/2,o.boundingSphere=i}function Xa(o,t,s){const n=t.attributes,a=[];function e(i,l){return s.getDependency("accessor",i).then(function(h){o.setAttribute(l,h)})}for(const i in n){const l=ta[i]||i.toLowerCase();l in o.attributes||a.push(e(n[i],l))}if(t.indices!==void 0&&!o.index){const i=s.getDependency("accessor",t.indices).then(function(l){o.setIndex(l)});a.push(i)}return Sa.workingColorSpace!==Po&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Sa.workingColorSpace}" not supported.`),_o(o,t),rl(o,t,s),Promise.all(a).then(function(){return t.targets!==void 0?tl(o,t.targets,s):o})}const Ye=(o,t,s)=>{const n=Math.min(1,Math.max(0,(s-o)/(t-o)));return n*n*(3-2*n)},os=()=>Math.random()<.5?-1:1;function cl(o,t){const s=t.paws[0].knead={},n=t.paws[2].knead={};let a=[],e=-1,i=-1,l=0,h=0;function d(r,c,f,m){const g=c===0?.89:c===e?.85:c%2?.967:1,p=m*g,v=(b,z,T,A)=>Ye(b,z,f)*Ye(A,T,f);r.reach=p*v(.052,.268,.389,.584),r.press=p*v(.354,.768,1.065,1.53);const u=c>1?1:0,x=c+2<=e?1:0,w=(b,z,T,A,L,S,y)=>m*(b+(z-b)*Ye(A,L,f)-(z-T)*Ye(S,y,f));r.curl=m*.71*u*Ye(.285,0,f)+w(0,g,.71*x,1.039,1.59,1.805,2),r.release=p*v(1.415,1.658,1.729,1.997),r.lift=w(.745*u,g,0,.015,.166,.229,.443)+m*x*.745*Ye(1.421,1.978,f)+.58*r.release*(1-x),r.ahead=w(.51*u,g,.51*x,.057,.368,1.521,1.924)}return d(s,0,0,0),d(n,0,0,0),(r,c,f)=>{const m=o.time;c&&(h=m+.39);const g=o.mode==="lie"&&o.lie>.94&&o.sleep<.18&&!o.toy&&o.annoy<.24;if(!a.length&&g&&c&&f&&m>l&&o.pleasure>.394){i=t.restSide,e=3+Math.floor(4*Math.random());const x=.438+.113*Math.random();a.push(m);for(let w=0;w<=e+1;w++)a.push(a[w]+x*(.96+.165*Math.random()+(w===e?.156:0)))}let p=0,v=0;if(a.length){let x=0;for(;x<a.length-2&&m>a[x+1];)x++;const w=Math.min(1,(m-a[x])/(a[x+1]-a[x]));(!g||m>h)&&(e=Math.min(e,x+1));const b=Ye(.72,.952,o.lie)*Ye(.47,.188,o.sleep)*Ye(.44,.236,o.annoy),z=x%2?-i:i;for(let T=0;T<2;T++){const A=x-T,L=(T?-z:z)>0?n:s;A<0||A>e||(d(L,A,w+T,b),L===s?p=b:v=b)}(m>=a[e+2]||!b)&&(a=[],l=m+.727+Math.random()*1.452)}p||d(s,0,0,0),v||d(n,0,0,0);const u=(x,w,b)=>t[x]+=(w-t[x])*(1-Math.exp(-r*b));u("leanOn",n.press-s.press+.31*(s.lift-n.lift),11.8),u("advance",n.ahead+s.ahead,7.48),o.knead+=(Math.max(p,v)-o.knead)*(1-Math.exp(-r*9))}}function ll(o){const t=o.padLimit??qc,s=o.padLimit?t-.548:3.46,n=o.motion={bearing:0,turnOut:0,cycle:0,backStep:0,bowTurn:0,gatherPads:!1,lineUp:0,leadYaw:0,cadence:1,gait:0,pivot:0,brace:0,lead:1,waking:0,shift:0,arch:0,reach:0,raise:0,bow:0,squint:0,forward:0,tilt:0,trail:0,listen:0,inspect:0,settle:0,pressSide:0,offerChin:0,seatLoad:0,tuckIn:0,lounge:0,unweight:0,leanOn:0,advance:0,tip:0,interest:0,weight:0,carry:0,restSide:1,offset:0,shimmy:0,runOut:0,gallop:0,coil:0,burst:0,brake:0,draw:0,drive:0,follow:0,rollIn:0},a=n.paws=Array.from({length:4},()=>({z:0,lift:0,flex:0,extend:0,fromRest:0,remaining:0}));let e=null,i=1,l=0,h=.49,d=.04,r=.49,c=0,f=0,m=0,g=0,p=0,v=0,u=0,x=.446,w=null;function b(K){c=o.lie,f=o.time,e=o.time+Math.max(n.gait?1.3:0,.47*Math.max(o.sit,o.walk,.8*o.lie)+.32*o.sleep),i=.895+.112*Math.random(),u=.493+.19*c+.21*o.sleep+.28*(Math.random()-.5),x=.555+.046*Math.random()+.079*c,h=.485+.026*Math.random(),d=.031+.026*Math.random();const J=o.heading+o.yawRate/12,oe=Math.sin(J),te=Math.cos(J),Q=(D,C,V)=>Math.abs(C)<.001?10:(t-.175*Math.abs(V)-Math.sign(C)*D)/Math.abs(C),re=Math.min(Q(o.pos.x,oe,te),Q(o.pos.z,te,oe))-o.step/14,I=Uc+h+.195+d-re;if(m=I>.015?Math.min(1.13,I+.043):0,g=0,!m&&K&&Math.max(Math.abs(o.pos.x),Math.abs(o.pos.z))<2.03&&n.reach<.04){const D=Math.atan2(K.x-o.pos.x,K.z-o.pos.z)-J,C=Math.atan2(Math.sin(D),Math.cos(D)),V=Math.abs(C)<.055?n.restSide:Math.sign(C),$=.854-Math.abs(C)+.054*(Math.random()-.5);$>.203&&(g=-V*$,v=o.time+Math.max(n.gait?1.493:.155,.606*o.sit+.984*o.lie+.23*o.sleep),p=.396+.437*$,e=v+p+.538)}return m&&(v=Math.max(e,o.time+.77*o.sit+1.16*o.lie+.24*o.sleep),p=.39+.86*m,e=v+p+.655),r=h,l=0,w=null,o.stretch<.1&&(n.lead=g?-Math.sign(g):c>.65?n.restSide:os()),e+(3.94+u)/i}function z(K){if(!w){const D=Math.max(n.bow,n.reach,n.trail,n.waking),C=a[0].lift>a[2].lift?-1:a[2].lift>0?1:n.lead,V=n.waking>0&&n.waking<=.497?-n.restSide:C;w={progress:0,load:.49*D,duration:.176+.392*D,first:V,from:{...n},stretch:o.stretch,pads:a.map($=>({...$}))}}const J=w;J.progress=Math.min(1,J.progress+K/J.duration);const oe=J.progress,te=1-Ye(.08,.965,oe);for(const D of["bow","arch","brace","raise","reach","tilt","shift","squint","waking","forward","trail"])n[D]=J.from[D]*te;o.stretch=J.stretch*te;const Q=.107*J.stretch,re=.085*J.stretch,I=J.from.waking;if(I>0&&J.from.reach>0){const D=I>.497?.497:0;n.wristFold=(I-D)*Ye(.441+Q,0,oe)+D*Ye(.939,.492+re,oe)}for(let D=0;D<4;D++){const C=J.pads[D],V=a[D],$=(D<2?-1:1)===J.first,ce=D%2===0?$:!$,X=D%2===0,ae=ce?oe:oe-(X?.492+re:.43),me=ce?Q:-re,le=1-Ye(.037,X?.407+me:.519,ae),O=X?.449+me:.556,ie=Math.abs(C.z)+.241*C.remaining,ne=X?Ye(0,.29,ie):Ye(.025,.58,ie),W=ae>=O?0:Math.sin(Math.PI*Ye(0,O,ae))*ne;V.z=C.z*le,V.extend=C.extend*le,V.fromRest=C.fromRest*le,V.remaining=C.remaining*le,V.flex=C.flex*le+.24*W;const fe=X?Math.max(.72*Ye(.05,.68,I),.55*C.fromRest):0;V.lift=C.lift*le+.111*W*(1-fe)}oe===1&&(e=null,w=null)}function T(K){if(n.backStep=n.bowTurn=n.lineUp=n.leadYaw=0,n.gatherPads=!1,n.wristFold=null,o.mode!=="stretch"){e!==null&&z(K);return}if(g&&o.time<e+.881){const ae=me=>Ye(v,v+p,me);n.bowTurn=g*(ae(o.time)-ae(o.time-K))/K,n.leadYaw=.736*g*(1-ae(o.time)),n.lineUp=Ye(v-.31,v+.059,o.time)*(1-Ye(e+.473,e+.881,o.time))}if(m&&o.time>=v&&o.time<e){const ae=me=>Ye(v,v+p,me);n.backStep=-m*(ae(o.time)-ae(o.time-K))/K}const J=(o.time-e)*i,oe=J-u*Ye(1.22,2.156+u,J),te=(ae,me)=>Ye(ae,me,oe),Q=(ae,me,le,O)=>te(ae,me)*(1-te(le,O)),re=Ye(0,.21,o.time-f),I=(ae,me,le)=>{const O=ae[me]+(le-ae[me])*re;ae[me]=Math.abs(O)<1e-5?0:O},D=(ae,me)=>I(n,ae,me);if(oe<2.06){const ae=(me,le)=>Math.abs(le)<.001?h:(s-Math.sign(le)*me)/Math.abs(le);r=Math.max(0,Math.min(h,ae(o.pos.x,Math.sin(o.heading)),ae(o.pos.z,Math.cos(o.heading))))}const C=r*te(2.06,3.12),$=Math.max(Math.abs(o.pos.x+Math.sin(o.heading)*(C-l)),Math.abs(o.pos.z+Math.cos(o.heading)*(C-l)))<s+.01?C-l:0;o.pos.x+=Math.sin(o.heading)*$,o.pos.z+=Math.cos(o.heading)*$,l=C;const ce=Q(0,.21,.42,.67),X=Q(.4,.65,.89,1.16);D("shift",n.lead*(-ce+X+.52*Q(1,1.38,1.55,1.9)-.46*Q(1.56,1.9,1.99,2.23)-.72*Q(2.25,2.65,3.28,3.75))),D("brace",Q(.25,.7,.89,1.295)*.47+Q(1.28,1.61,1.79,2.19)+.19*Q(2.29,2.61,2.73,3.01)),D("arch",Q(.04,.32,.41,.86)*.34+Q(2.39,3.16,3.2,3.86)),D("reach",Q(.08,.86,2.63,3.3)),D("raise",Q(.136,1.462,1.964,3.457)),D("bow",Q(.18,1.38,2.014,3.12)-.051*Q(1.415,1.685,1.727,1.963)),D("waking",m||g?0:c*(1-o.lie)*(1-te(.23,1.175))),D("squint",Q(.66,1.18,2.2,2.72)),D("forward",.311*Q(1.326,1.733,1.845,2.184)+Q(1.73,2.47,2.72,3.42)+.22*c*Q(1.29,1.49,1.54,1.8)),D("tilt",n.lead*Q(.57,1.39,2.19,2.81)),D("trail",Q(2.39,2.99,3.2,3.81)),I(o,"stretch",Q(.158,1.23,2.066,3.007));for(let ae=0;ae<4;ae++){const me=a[ae],le=ae%2===0,O=(ae<2?-1:1)===n.lead;if(le){const ie=O?0:x,ne=te(.157+ie,.589+ie),W=Q(.089+ie,.301+ie,.339+ie,.64+ie),fe=h+.195+(O?d:-d),ue=O?2.228:2.761,ze=te(ue+.051,ue+.428),ve=Q(ue,ue+.195,ue+.239,ue+.496);I(me,"z",ne*fe-C-(fe-r)*ze);const he=1-c*(.42-.149*Ye(.13,.53,ne));I(me,"lift",W*(O?.107:.088)*he+(.035+.101*(fe-r))*ve),I(me,"flex",W*.29-Q(.33+ie,.47+ie,.529+ie,.65+ie)*.157+ve*.178),I(me,"extend",ne*(1-ze)),me.fromRest=g||m?0:Ye(.55,.9,c)*Ye(.268,.457,n.reach)*(1-te(1.29,1.58)),me.remaining=me.fromRest*(1-me.extend)}else{const ie=O?.68:0,ne=Q(2.43+ie,2.66+ie,2.74+ie,2.998+ie),W=O?Q(2.974,3.11,3.17,3.36):0;I(me,"z",r*te(2.504+ie,2.936+ie)-C),I(me,"lift",.112*ne+.057*W),I(me,"flex",ne*.4+.64*W),I(me,"extend",O?n.trail:0)}}}let A="stand",L=0,S=0,y=0,k=0,M=0,R=1.1,_=2.1,F=.7,P=.5,H=2.84,Y=0,N=0,j=.64;const Z=()=>o.lie+o.sit+Math.max(o.stretch,n.reach,n.waking,n.trail,w?.load||0);function ee(K){const J=Math.abs(o.step),oe=Math.abs(o.yawRate);n.pivot+=(Ye(.35,1.62,oe)-n.pivot)*(1-Math.exp(-K*8));const te=(J>.038||oe>.017||Math.abs(o.targetStep)>.065)&&Z()<.37;if(te&&!n.gait){const V=n.turnOut?n.bearing:o.yawRate;n.cycle=(V>0?.5:0)+(oe>.046?.198:0)*(1-n.turnOut)+.18*n.turnOut,o.hunt&&n.coil>.52&&oe<.35&&(n.cycle=o.strikeSide>0?.284:.784)}const Q=(o.hunt?.chase||0)*Ye(.12,1.67,Math.max(J,.74*o.targetStep));n.runOut=o.hunt?Q*Ye(1.23,2.88,J):Math.max(0,n.runOut-3.73*K),o.pace+=o.hunt?Q*(.48+.656*Ye(.29,2.82,J)):n.runOut*1.06;const re=o.hunt?.speed>3.5||o.meet?.speed>3.5?Math.max(J,.87*Math.abs(o.targetStep))/(o.scale||1):0,I=Ye(3.1,4.67,re);n.gallop+=Math.max(-K*3.1,Math.min(K*6,I-n.gallop)),I&&(o.pace=Math.max(o.pace,Math.min(5.75,re*.714)));const D=oe*1.315,C=1.65*Ye(.39,.082,J+.53*oe);if(n.cadence=Math.max(o.pace,Math.min(2.46,D),C),n.gait=te?1.52:Math.max(0,n.gait-K*n.cadence),o.mode==="stretch"&&g&&o.time>v+p){n.gatherPads=o.time<e+.57;const V=Math.max(0,e-o.time);n.gait=Math.min(n.gait,V*1.49)}n.gait&&(n.cycle=(n.cycle+K*n.cadence)%1)}function q(K,J,oe,te){const Q=o.time,re=o.mode==="lie"||o.mode==="nap",I=re||o.mode==="sit";if(A!==o.mode){A=o.mode;const Ce=I&&n.gait?.57:0,pe=I&&re?0:.19*o.sleep+.087*o.lie;y=Q+Ce+pe,S=o.lie,L=o.sit+S,I&&L<.12&&n.waking<.025&&(n.restSide=os(),j=.65+.34*Math.random())}const D=Q-y,C=Ye(.04+(re?.36*(1-L):0),re?1.29:.729,D),V=Ye(I?.042:.26*S,I?.978:.726+.229*S,D),$=L+((I?1:0)-L)*V;o.lie=Math.min($,S+((re?1:0)-S)*C),o.sit=$-o.lie;const ce=(Ce,pe,se)=>n[Ce]+=(pe-n[Ce])*(1-Math.exp(-K*se)),X=o.toy?Ye(.6,.049,o.lie+o.sit+o.stretch):0,ae=o.meet?.crouch??X*(o.crouch+.45*o.walk+.18);if(k+=(ae-k)*(1-Math.exp(-K*(ae>k?15:8))),o.crouch=k,o.hunt?.wind)M=Math.max(-11,Math.min(11,(o.wiggle-n.shimmy)/K)),n.shimmy=o.wiggle;else if(n.shimmy||M){const pe=Math.exp(-21*K),se=M+21*n.shimmy;n.shimmy=(n.shimmy+se*K)*pe,M=(M-21*se*K)*pe,Math.abs(n.shimmy)+Math.abs(M)<1e-4&&(n.shimmy=M=0)}const me=o.hunt,le=me?.launch||0,O=(me?.chase||0)*Ye(.035,.63,o.step-o.targetStep)*Ye(.44,1.26,o.step);ce("coil",me?.coil||0,26),ce("burst",le,le>n.burst?25:11),ce("brake",O,O>n.brake?25:9);const ie=X*(me?.kind==="pat"?.46:me?.kind==="hook"?.84:1),ne=ie*(.29*o.swat+.71*(me?.stroke||0)),W=ie*(.49*(me?.wind||0)+.74*(me?.load||0)*(1-o.swat));ce("draw",W,16),ce("drive",ne,ne>n.drive?25:10.8),ce("follow",n.drive-.52*n.draw,9.4),ce("rollIn",(o.strikeSide||0)*ne,21);const fe=(1-o.walk)*(1-n.reach)*(1-o.sleep)*Math.max(0,1-k);Q>H&&(H=Q+2.05+Math.random()*4.7,Y=os()*(.3+.7*Math.random())),Q>R&&(R=Q+2.18+Math.random()*4.6,N=Math.random()*1.12-.54),Q>_+F&&(_=Q+.72+Math.random()*4.91,F=.42+Math.random()*.58,P=os()*(.42+Math.random()*.69));const ue=Ye(0,1,(Q-_)/F);n.tip=P*Math.sin(ue*Math.PI*2.7)*Math.sin(ue*Math.PI),ce("carry",N*(1-X)+.36*o.yawRate*X,1.61),ce("settle",n.restSide*j*o.lie,3.8);const ze=o.maddie?.42*Ye(.67,.98,o.lie):0;ce("tuckIn",ze+(1-ze)*Ye(.018,.93,o.sleep),4.82),n.lounge=o.lie*Ye(.089,.36,o.lie)*(.755+.307*n.tuckIn+.082*(j-.64)),n.unweight=.031*Math.sin(Math.PI*o.lie)+.014*o.lie*Math.sin(Math.PI*n.tuckIn);const ve=-(o.strikeSide||0)*X*Math.min(1,o.swat+o.pawLift*5+(o.hunt?.load||0)*.64);ce("weight",Y*fe*(1-o.lie)+ve,ve?14:3.5);const he=Ye(.76,.99,o.sit)*fe,ge=he*(1-o.annoy),de=ge*o.lean,Se=ge*(.68*o.chin+.32*o.nudge);ce("pressSide",de,Math.abs(de)>Math.abs(n.pressSide)?9:4.6),ce("offerChin",Se,Se>n.offerChin?7.1:4.4);const ye=he*(.61*n.pressSide+.24*n.listen+.385*n.restSide*j+.254*n.weight);ce("seatLoad",ye,5.4),ce("interest",J*fe,7.5);const Fe=(.27*o.walk+.59*te)*(1-X)*(1-o.sleep)*(1-o.lie);ce("inspect",Math.min(1,oe*fe+X*(.51+.28*k+.17*(o.hunt?.stroke||0))+Fe),X?11:6.9),ce("listen",o.yaw*(1-o.sleep),4.11);const De=(Ce,pe)=>Math.sin(Math.PI*Ye(pe,pe+.48,Ce));n.offset=n.restSide*(De($,0)-De($,.49)+De(o.lie,0)-De(o.lie,.49))}return{begin:b,bow:T,body:q,folded:Z,stepCycle:ee,knead:cl(o,n)}}const Pn=(o,t,s,n)=>Ae(o,t,1-Dt(-s*n)),hn=o=>Math.atan2(we(o),qe(o)),ht=(o,t)=>Ae(o,t,Math.random()),hl="juniper-v3-bond";function fl(o){const{x:t,y:s,z:n}=o.rest;return o.tail?"tail":s<-.3?"paws":s>.54?"ears":n>.82&&s<.395?"chin":n>.59&&s>.2?"cheek":n<-.22&&s>.07?"rump":n>.375+.19*Te(t)&&s<.14+.35*(n-.62)?"chest":s<-.122&&n<.293&&n>-.238?"belly":"back"}const hs=.057,dl=.147,ul=.075,ns=o=>Math.atan2(-o.y,ro(o.x,o.z))+Math.asin(je(.2,hs/o.range));function pl(o){const t=be(),s=be(),n=be(),a=be(),e=[be(-7.8,2.7,3.2),be(-6.5,1.8,-2.91),be(-4.8,1,-5.7),be(.8,1.7,-6),be(5.5,1.25,2.7),be(-4,.42,6.6),be(6.61,.57,-3.86),be(.6,2.16,6.7),be(3.46,.06,3.6),be(-1.8,.06,2.65)],i={yaw:0,pitch:0,roll:0};let l=!0,h=ht(3.9,6.1),d=-10,r=-10,c=0,f=!1,m=0,g=ht(1.2,2.13),p=-10,v=0,u=0,x=0,w=-10;function b(L,S){const y=o.traits.scale||1,k=(L.x-o.pos.x)/y,M=(L.z-o.pos.z)/y,R=qe(o.heading),_=we(o.heading),F=k*R-M*_-(S?.x??0),P=k*_+M*R-(S?.z??.805),H=(L.y-(o.elevation||0))/y-.727-(S?.y??.505),Y=ro(F,P),N=Math.atan2(F,Ae(xe(.27,P),P,E(.28,.68,Y)));return{x:F,y:H,z:P,yaw:N,pitch:Math.atan2(hs-H,xe(.12,Y)),range:ro(H,Y)}}function z(L,S,y,k,M){const R=o.time;R<=M||k?t.copy(L):t.lerp(L,1-Dt(-12*M)),(!y||k)&&(r=-1,h=xe(h,R+2.34));const _=b(t,S);let F=!1;if(R>h){const q=e.filter(K=>{const J=b(K,S),oe=ro(J.yaw-o.yaw,J.pitch-o.pitch);return Te(J.yaw)<1.24&&oe>.36&&oe<1.51});if(f=q.length===0||Math.random()<.26,f){const K=ht(-.51,.51)+o.yaw*.39,J=ht(1.52,2.24),oe=qe(o.heading),te=we(o.heading);s.set(o.pos.x+K*oe+J*te,.035,o.pos.z+J*oe-K*te)}else s.copy(q[Math.floor(Math.random()*q.length)]);n.copy(s),f?(n.x+=.19*qe(o.heading),n.z-=.19*we(o.heading)):(n.y+=ht(.27,.84),n.z+=ht(-.43,.54)),F=!0,d=R,c=ht(.061,.144),r=R+ht(1.22,2.95),h=r+ht(2.8,6.4),m=ht(.31,.94)*-Math.sign(b(s,S).yaw)}const P=R<r,H=R-d,Y=r-R,N=E(.65,.98,o.sit)*(1-E(.11,.52,_.pitch));l=Te(_.yaw)<(l?1.68+.82*N:1.42+.85*N)||k;const j=l;if(!y||!j||P||k)p=-1,g=xe(g,R+.59);else if(R>g&&o.blink<.49){const q=Te(_.yaw)>.58?-Math.sign(_.yaw):Math.random()<.5?-1:1;v=q*ht(.046,.174),u=ht(-.029,.214),x=q*ht(.17,.54),w=R,p=R+ht(.51,1.39),g=p+ht(1.37,3.04)}const Z=R<p;if(Z){const q=E(.253,.331,R-w)*E(.05,.294,p-R),K=E(4.4,1.1,_.range);_.yaw+=v*(.76+.42*K-.36*q),_.pitch+=u*(.77+.43*K-.24*q)}return P&&a.lerpVectors(s,n,E(.61,f?1.39:.77,H)),{aim:P?b(a,S):j?_:{yaw:0,pitch:.13},cue:F,active:P,person:j,hold:P&&H<c||Z&&R-w<.079,interest:P?m*E(.13,.53,H)*E(0,.41,Y):R<p?x:0,inspect:P&&f?E(.15,.72,H)*E(0,.46,Y):0}}function T(L,S,y,k){const M=o[L]-S,R=(L==="yaw"?6.4:5.5)*(o.toy||o.walk>.05?1:.58+.42*o.alert),_=xe(-R*2.18/y,je(R*2.18/y,M)),F=i[L]+y*_,P=Dt(-y*k);i[L]=(i[L]-y*F*k)*P,o[L]+=(_+F*k)*P-_}function A(L,S,y,k,M,R,_){const F=o.motion,P=o.sleep,H=E(.52,1.16,y),Y=E(.68,.986,o.sit)*(1-E(.09,.54,y)),N=1.117-.39*H+.971*Y,j=R||_||o.walk>.03?0:F.interest*(1-P),Z=xe(-N,je(N,S*.94-.044*j)),ee=_&&R?E(.38,.88,y)*(1-E(.08,.67,o.lie+o.sit)):0;o.track=Pn(o.track??0,ee,15,L),o.drawBack=Pn(o.drawBack??0,ee*E(.7,1.27,y),8.6,L);const q=o.track*(.12+.044*(o.hunt?.wind||0)),K=xe(-.485,je(_?1.202-.108*o.track:R?.829:.721,y*.94-.039*Te(j)-q)),J=o.toy?22:13+6*o.alert-2.3*o.nudge,oe=o.walk*.039*we(nn*o.phase*2-.48);k||(T("yaw",Ae(Z,.29*F.settle,P),J,L),T("pitch",Ae(K-.6*oe+.009*o.breath,.042,P),J*.87,L));const te=Y*E(.81,1.91,Te(o.yaw))*Math.sign(o.yaw),Q=.155*F.interest-.144*F.settle*P+.054*F.weight+.03*F.listen-.182*te;T("roll",Q-.035*o.yawRate+.026*o.alert,10.3,L);const re=(1-P)*(1-E(.75,1,o.blink)),I=(O,ie,ne)=>o[O]=Pn(o[O],re*xe(-1,je(1,ie/ne)),39,L);let D=S-o.yaw,C=y-o.pitch-oe;if(!R&&M>0&&!_){const O=M*qe(y);R={x:O*we(S),y:hs-M*we(y),z:O*qe(S)}}let $=0;if(R){const{x:O,y:ie,z:ne}=R,W=o.pitch+oe-o.chin*.19+.24*o.sleep+.027*o.stretch,fe=o.roll-.24*o.lean-.136*F.tilt,ue=O*qe(o.yaw)-ne*we(o.yaw),ze=O*we(o.yaw)+ne*qe(o.yaw),ve=ie*qe(W)+ze*we(W),he=ue*qe(fe)+ve*we(fe),ge=ve*qe(fe)-ue*we(fe)-hs,de=ze*qe(W)-ie*we(W)-dl,Se=E(.018,.127,de);$=Se,D=Ae(D,Math.atan2(he,xe(.096,de)),Se),C=Ae(C,Math.atan2(-ge,xe(.096,ro(he,de))),Se),M=ro(he,ge,de)}I("gazeX",D,yi);const ce=xe(o.track,$);I("gazeY",C+xi*ce,vi(o.track));const X=Math.atan2(ul,xe(.05,M)),ae=wi*ce,me=M>0?je(.093+.03*o.track,X):0,le=ae+me*(1-.65*E(.47,.985,Te(o.gazeX)));o.vergence=Pn(o.vergence,le*(1-P),18,L)}return{notice:z,locate:b,turn:A}}function ml(o){const t=[-1,1].map(n=>({side:n,pose:{swivel:0,fold:.06,bend:0},speed:{swivel:0,fold:0,bend:0},at:-1,duration:1,power:0}));o.ears=t.map(n=>n.pose);function s(n,a,e,i,l){const h=n.pose[a]-e,d=n.speed[a],r=d+i*h,c=Dt(-i*l);n.speed[a]=(d-i*r*l)*c,n.pose[a]=e+(h+r*l)*c}return(n,a,e,i,l,h,d)=>{const r=o.time,c=o.contact?.rest;if(a){const f=t[(Te(e)>.15?e:o.motion.restSide)>0?1:0],m=vt(Te(e));f.at=r,f.power=.075+.464*m,f.duration=.32+.34*m}for(const f of t){const m=(r-f.at)/f.duration,g=f.power*E(0,.17,m)*E(1,.38,m),p=i&&l===f.side,v=p&&c&&o.zone==="ears"?E(.532,.665,c.y)*E(.065,.138,c.x*f.side)*E(.857,.784,c.z):0,u=v*.59+(p&&o.zone==="cheek"?.087:0),x=o.sleep*(1-.28*f.side*o.motion.restSide),w=xe(d*.55,o.annoy*.76)*(p?1:.94),b=je(.81,.067*(1-h)+.145*x+xe(w,u)),z=xe(-.5,je(1,e*f.side)),T=i?0:.54*z*(1-o.sleep),A=p&&o.zone==="back"?.31:0,L=-.055-.065*h+.07*f.side*o.motion.listen+.26*x,S=xe(T,g,A,v*.29,w*.66),y=xe(-.17,je(.54,L+S+.36*je(0,T)));s(f,"swivel",y,y>f.pose.swivel?32:15,n),s(f,"fold",b,b>f.pose.fold?25:13,n);const k=.033*b+.121*v-.012*f.speed.fold-.009*f.speed.swivel;s(f,"bend",k,30,n)}}}function Pl(o,t=hl,s=3.46){let n=0;try{n=vt((+localStorage.getItem(t)||0)/100)*100}catch{}const a={curiosity:.84,confidence:.71,sociability:.82,sensitivity:.57,preferences:{tail:-.88,paws:-.22,belly:-.53,chest:.66,chin:1,ears:.85,cheek:1,rump:.7,back:.58}},e={time:0,mode:"stand",heading:0,pos:be(),targetStep:0,step:0,pace:1.17,phase:0,sit:0,lie:0,sleep:0,stretch:0,walk:0,chin:0,jaw:0,lick:0,lickSide:1,lean:0,nudge:0,lift:0,alert:0,attention:0,soften:0,pleasure:0,annoy:0,roll:0,yaw:0,pitch:0,blink:0,ears:[],gazeX:0,gazeY:0,track:0,drawBack:0,vergence:0,yawRate:0,tailFlick:0,knead:0,breath:0,bond:n,traits:a,zone:"",swat:0,wiggle:0,crouch:0,pawLift:0,hunt:null,toy:null,look:null,label:"Taking it all in",purr:0,contact:null,strikeSide:void 0,reachX:void 0,reachZ:void 0};let i=ht(10,15),l=ht(1.4,2.6),h=.431,d=-10,r=!1,c=-20,f=-20,m=-20,g=0,p=0,v=null,u=0,x=1/0,w=-20,b=!1,z=1,T=!1,A=.965,L=2.93,S=-10,y=0,k=0,M=0,R=null,_=null,F,P="stand",H=0,Y="stand",N=0,j=1,Z=-10,ee=0,q=-10,K=Math.floor(n),J=0,oe=0;const te=be(),Q=ec(e);s>3.46&&(e.padLimit=s+.548);const re=ll(e),I=pl(e),D=ml(e);for(const le of[e,e.motion,e.face,...e.motion.paws])for(const[O,ie]of Object.entries(le))Number.isInteger(ie)&&(le[O]=.5,le[O]=ie);function C(le,O,ie="stand"){if(le==="stretch"&&e.mode===le)return;const ne=e.time;if(x=1/0,F=null,H=ne,S=-10,M=0,R=le==="sit"&&e.hunt?.watch?{ball:e.toy,until:ne+.51+.21*e.hunt.rest}:null,le==="play"?(r=!1,e.purr=0):(e.toy=e.hunt=null,e.swat=e.wiggle=e.crouch=e.pawLift=0),le==="walk"){z=ht(.79,1.11),F=O||be(ht(-2.82,2.82),0,ht(-2.7,2.7)),!O&&F.distanceTo(e.pos)<1.72&&(F=e.pos.clone().negate().add(be(.95,0,.5))),F.x=xe(-s,je(s,F.x)),F.z=xe(-s,je(s,F.z));const W=F.x-e.pos.x,fe=F.z-e.pos.z;y=hn(Math.atan2(W,fe)-e.heading),k=.51*E(.15,.92,e.walk)*E(1.96,.57,Te(y)),P=ie,N=1}le==="stretch"?(Y=ie,i=re.begin(ie==="stand"?_:null)):i=ne+(le==="nap"?ht(38,64):le==="lie"?ht(20,32):ht(11,23)),e.mode=le}function V(le){const O=be(le.x,0,le.z).sub(e.pos),ie=O.length();ie>2.5?C("walk",e.pos.clone().addScaledVector(O,1-1.68/ie),"sit"):ie>1.28?C("walk",e.pos.clone().addScaledVector(O,.56/ie),"sit"):C("sit"),R=null,q=e.time,N=1,T=!0,e.annoy*=.55}function $(le,O){if(e.contact=le,!le){v&&p>.64&&e.pleasure>.41&&e.annoy<.17&&e.zone==="cheek"&&(l=e.time+ht(.52,.83),h=ht(1.1,1.57),b=!0),v&&u>1.27&&e.pleasure>.57&&e.annoy<.1&&e.time-w>12&&(e.zone==="cheek"||e.zone==="chin")&&e.time-f<.37&&(x=e.time+.232,e.lickSide=j),v=null,e.time-c>.6&&(p=0,ee=0);return}x=1/0;const ie=le.rest,ne=fl(le),W=v?je(.24,v.distanceTo(ie)):0,fe=W/xe(O,.01),ue=v&&ne==="back"&&ie.z>v.z+.009&&ie.z-v.z>W*.6,ze=a.preferences[ne];if(e.time-c>.22&&(m=e.time,g=0,u=0),g||(J=e.yaw,oe=e.pitch,j=Te(ie.x)>.028?Math.sign(ie.x):Math.sign(e.yaw)||1),(!v||te.distanceToSquared(ie)>.005**2)&&(te.copy(ie),f=e.time,m=e.time),g+=O,(e.mode==="walk"||e.mode==="play")&&g>.18&&e.annoy<.48&&e.time-Z>1&&C("stand"),ze>0&&fe<5&&e.time-f<.33&&(r=!0,p+=O,ne==="chin"||ne==="cheek"?u+=O:u=0,e.bond=je(100,e.bond+O*(.5+W*15)*ze),Math.floor(e.bond)>K)){K=Math.floor(e.bond);try{localStorage.setItem(t,K.toFixed(0))}catch{}}e.zone=ne;const ve=xe(0,ze),he=O*(e.time-f<.26?1:.12);e.pleasure=vt(e.pleasure+ve*he*.85),ee=xe(0,ee+(ue?W*1.8:-O*.38)),ee>.33&&e.time-Z>1.2&&(Z=e.time,ee=0,e.annoy=vt(e.annoy+.21)),e.annoy=vt(e.annoy+he*(-je(0,ze)*.81+(fe>6?.12:0))-.16*ve*O),e.annoy>.78&&e.mode!=="walk"&&(C("walk",e.pos.clone().multiplyScalar(-.6).add(be(-Math.sign(ie.x||1)*1.63,0,.45)),"sit"),Z=e.time),Te(ie.x)>.078&&(j=Math.sign(ie.x)),v=ie.clone()}function ce(le,O=0){const ie=Te(e.yawRate),ne=xe(0,Te(le)-O*ie);return E(1.65,.16,ne)*(1-.7*E(.46,1.74,ie-O*3))}function X(le,O,ie,ne){return je(O+ie*E(.54,2.47,Te(le)),Te(le)*ne)}function ae(le,O){return E(3.38,2.76,xe(Te(e.pos.x),Te(e.pos.z)))*E(.45,1.39,Te(O))*Te(le)*.12}function me(le,O,ie,ne=0){const W=e.time+=le;_=O,e.contact&&(c=W);const fe=W-c,ue=fe<.1,ze=e.zone==="cheek"||e.zone==="ears"||e.zone==="chin",ve=fe<.24&&a.preferences[e.zone]>0,he=E(.33,.06,W-f),ge=p>.48&&ve,de=(Oe,Ge,Je)=>e[Oe]=Pn(e[Oe],Ge,Je,le);e.contact&&e.mode==="nap"&&f>H&&he>0&&g>.84&&C("lie"),fe<.48&&e.mode!=="walk"&&e.mode!=="stretch"&&(i=xe(i,W+6)),W>=i&&e.mode!=="walk"&&(!e.resident||e.mode==="stretch")&&(e.mode==="stretch"?C(Y):e.mode==="lie"?C(Math.random()>.55?"nap":"stretch",null,"walk"):e.mode==="nap"?C("stretch",null,"walk"):e.mode==="sit"?C(Math.random()<.6?"lie":"walk",null,"lie"):e.mode==="stand"&&C(Math.random()<.54?"sit":"walk",null,"sit"));const Se=W-H;re.bow(le);const ye=e.motion,Fe=!e.toy&&!F&&e.mode!=="stretch"&&e.mode!=="nap"&&e.sleep<.2;(!Fe||ne>.03||e.walk>.12)&&(x=1/0),W>=x&&(w=x,x=1/0);const De=(W-w)/.531;e.lick=De>0&&De<1?De:0,e.jaw=xe(ne,.49*E(0,.237,De)*E(1,.754,De));const Ce=W-(e.look?.time??-10),pe=Fe&&Ce<1.14&&fe>.32?I.locate(e.look.p,ie):null,se=pe&&Te(pe.yaw)<1.47&&e.look.time>c+.16;R&&(ue||se||W>=R.until)&&(R=null);const et=Fe&&!R&&Se>.8&&W>S&&fe>.65&&!se,Ie=I.notice(O,ie,et,W-q<2.47,le),Ue=W<S&&!se&&fe>.63,Ve=Ue?E(0,.62,S-W):M,tt=se?E(.83,.37,pe.range)*E(.08,.49,Ce)*E(1.12,.68,Ce):0;re.body(le,Ie.interest-(se?.57*pe.yaw*tt:0),Ie.inspect+(se?.52*E(-.14,.47,pe.pitch)*tt:0),Ve),de("sleep",e.mode==="nap"?E(.95,2.8,Se):0,e.mode==="nap"?2.6:5);let{yaw:Le,pitch:_e}=Ie.aim,$e=(Fe||W-q<2.47)&&!Ue&&!R?Ie.aim.range:0,it=null;Ue&&(Le=Ae(Le,y*.09,Ve),_e=Ae(_e,.49,Ve));let We=0,Xe=0,Pe=0;const Ke=re.folded();if(ye.bearing=ye.turnOut=0,F){let Oe=F.clone().sub(e.pos),Ge=Oe.length();const Je=hn(Math.atan2(Oe.x,Oe.z)-e.heading);if(Ge<.09)C(P),W-q>3&&e.mode!=="sit"&&e.annoy<.32&&(S=W+ht(.83,1.36));else{ye.bearing=Je,ye.turnOut=E(.07,.377,Te(Je))*E(1.93,1.41,Te(y))*(1-k/.51);const ut=E(Ae(.38,.175,ye.turnOut),.04,Ke)*E(.18,.52,Se+k);Xe=Math.sign(Je)*X(Je,1.59,.63,3.59)*ut;const Ze=je(1.61*z*(e.stride??1),Ge*3.75),rt=E(.2,.89,Ge)*ae(Xe,Je);if(We=Ze*ce(Je)*ut+rt,Pe=Ze*ce(Je,.244)*E(.057,.403,Se+k)*E(.48,.07,Ke)+rt,W-q>2.47)M=E(1.8,.33,Ge)*E(.85,.26,Te(Je)),Le=Je*.87+.09*y*M,_e=.223+.26*M+.073*E(.81,.12,Se);else{const Ot=W-q,Pt=E(.76,1.09,Ot)*E(1.87,1.33,Ot)*ut*E(.075,.325,Ge)*E(1.65,.31,Te(Je));_e=Ae(_e,.34+.1*E(1.63,.41,Ge),Pt*.77),Le=Ae(Le,Je*.84-.109*ye.restSide,Pt*.75)}}}const ct=e.toy||R?.ball;if(ct){const Oe=ct.clone().sub(e.pos),Ge=ro(Oe.x,Oe.z),Je=hn(Math.atan2(Oe.x,Oe.z)-e.heading);if(e.toy){const rt=e.hunt,Ot=rt.drive*E(.48,.06,Ke)*(1-E(.05,.42,e.swat)),kt=Je-rt.line*E(2.02,1.09,Ge);if(Xe=Math.sign(kt)*X(kt,1.65,.71,3.81)*Ot*E(.044,.29,Te(kt)),Ge<rt.reach-.05||Ge>rt.reach+.024){const Pt=je(rt.speed,xe(-.57,(Ge-rt.reach)*(4.1+2.61*rt.chase)))*Ot,Zt=E(rt.reach+.081,rt.reach+.71,Ge)*ae(Xe,kt);We=Pt*ce(kt)+Zt,Pe=Pt*ce(kt,.244)+Zt}(!rt.watch||e.swat>.07)&&(N=1)}const ut=I.locate(ct,ie),Ze=E(1.72,.74,Te(Je));Le=Ae(Je*.65,ut.yaw,Ze),_e=Ae(.39,ns(ut),Ze),Ze>.65&&(it=ut)}if((R||e.mode==="nap")&&ye.frontPads){const Oe=R?e.strikeSide:-ye.restSide,Ge=R?.55:.71,Je=ye.frontPads[Oe>0?1:0],ut=be(Je.x+Ge*we(e.heading),.05,Je.z+Ge*qe(e.heading));if(R){const Ze=E(.088,.429,Se);ut.lerp(R.ball,1-Ze*.53),Ie.person&&ut.lerp(O,E(.229,0,R.until-W)),it=I.locate(ut,ie),Le=it.yaw,_e=ns(it)}else{const Ze=E(.36,1.41,Se),rt=I.locate(ut,ie);Le=Ae(Le,rt.yaw,Ze*.73),_e=Ae(_e,ns(rt),Ze*.8),$e=Ae(Ie.aim.range||0,rt.range,Ze)}}if(ye.bowTurn&&(Xe=ye.bowTurn,We=.162*Te(Xe)),ye.lineUp&&(Le=Ae(Le,ye.leadYaw,ye.lineUp),_e=Ae(_e,.46,ye.lineUp)),ye.backStep&&(We=ye.backStep,Le=0,_e=.38),e.meet){const Oe=hn(e.meet.heading-e.heading),Ge=E(.46,.05,Ke);ye.bearing=Oe,ye.turnOut=E(.12,.68,Te(Oe)),Xe=xe(-3.3,je(3.3,Oe*4.8))*Ge,We=e.meet.speed*Ge*E(1.16,.22,Te(Oe)),Pe=0}if(e.targetStep=Pe||We,!e.toy&&ye.runOut&&(Xe*=E(.52,.025,ye.runOut)),e.perchTurn!=null?(e.yawRate=e.perchTurn,e.perchTurn=null):de("yawRate",Xe,12),e.heading=hn(e.heading+e.yawRate*le),ye.backStep)e.step=ye.backStep;else{const Oe=e.hunt?.chase||0;de("step",We,We<e.step?14+3*Oe:6.4+6*Oe)}e.pos.x+=we(e.heading)*e.step*le,e.pos.z+=qe(e.heading)*e.step*le,ye.backStep&&(e.pos.x=xe(-s,je(s,e.pos.x)),e.pos.z=xe(-s,je(s,e.pos.z))),e.pace=.938+.587*vt(Te(e.step)/1.7)+.122*vt(Te(e.yawRate))+.027*we(W*2.9),de("walk",vt(Te(e.step)*2+Te(e.yawRate)*.63),9),re.stepCycle(le),e.phase=ye.cycle,o.rotation.y=e.heading,o.position.x=e.pos.x,o.position.z=e.pos.z,e.pleasure=xe(0,e.pleasure-le*(ue?.04:.119)),e.annoy=xe(0,e.annoy-le*(ue?.02:.136)),N=xe(0,N-le*.67);const Ne=E(1.12,.41,W-Z);de("alert",xe(N,Ne,e.annoy),9),se&&(Le=pe.yaw,_e=Ae(pe.pitch,ns(pe),E(.185,.29,pe.range)),it=pe);const ft=Ie.cue||T||(e.toy||F)&&Se<=le+1e-5;D(le,ft,hn(Le-e.yaw),ue,j,N,Ne),T=!1,ft&&(d=W);const _t=E(1.32,.197,W-d),gt=e.hunt?e.hunt.watch?.58:.8+.2*e.hunt.wind:0,Kt=se?.44+.41*tt:Ie.active?.24:0,Ee=xe(_t,Kt,gt,Te(ye.interest)*.69,e.alert);de("attention",Ee*(1-e.sleep),Ee>e.attention?18:3.4),W>l+h&&(l=W+ht(2.1,5.8),b=et&&Ie.person&&(e.lie>.7||e.pleasure>.44)&&Math.random()<.47,h=b?ht(.98,1.52):ht(.369,.462));const st=gt||e.walk>.41||e.alert>.48||e.sleep>.47||_t>.53;st&&b&&W>=l&&(e.soften=e.blink,b=!1,h=.398,l=W+1.62),st&&W-l<le&&(l=xe(l,W+.72));const bt=(W-l)/h,xt=b?.4*E(0,.18,bt)*E(.49,.238,bt)+E(.27,.49,bt)*E(1,.643,bt):E(0,.234,bt)*E(1,.552,bt),Tt=W-m,Nt=ze&&p>.36&&e.annoy<.22?E(.26,.82,Tt)*E(1.62,.95,Tt)*E(.72,.19,fe):0,lt=ze&&ve?E(.08,.62,g)*E(1.22,.66,g):0,mt=ze?vt((ve?.19+he*.41:0)+Nt*.77+lt*.43):0;de("nudge",mt,6),de("lean",mt*j*(e.zone==="chin"?.22:1),8),de("chin",e.zone==="chin"?E(.84,.34,fe):.18*mt+.54*lt+.37*Nt,7),de("lift",ve&&e.zone==="rump"?(.55+.45*he)*(1-e.lie-e.sit):0,5.6),re.knead(le,ve&&he>.14,ge&&Ne<.1),de("purr",r?(.85+.15*e.bond/100)*e.pleasure*(1-e.annoy)*(1-Ne):0,2.4);const po=(1-e.sleep)*(.039*e.sit+e.lie*(.096+.027*we(.94*W)-.016*e.breath))*(1-.88*e.attention),dt=E(.5,.087,e.attention)*E(.23,.91,Se)*(.062*e.sit+.087*e.lie)*E(1.27,3.6,W-d),Yo=E(.83,.18,fe),Gt=.29*E(.09,.43,De)*E(.91,.5,De)+.157*e.pleasure+mt*.87+(ge?.18:0)+po+.22*e.pleasure*Yo+dt,Re=e.mode==="nap"?xe(e.sleep,E(.89,2.42,Se)):e.sleep,Ao=xe(Re,vt(xe(Gt,ye.squint*1.03))*(1-e.alert)*(1-.75*e.walk));de("soften",Ao,Ao>e.soften?14:st?16:8.4),e.blink=e.soften+(1-e.soften)*xt,A+=le*(1+.41*e.walk+.22*e.alert)/L,A>=1&&(A-=1,L=ht(2.59,3.22)),e.breath=2*E(0,.39,A)*E(.954,.39,A)-1+e.purr*.06*we(W*42);const Co=e.hunt?(e.strikeSide||0)*(.65*e.hunt.wind-.47*e.hunt.stroke):0;e.tailFlick=.53*Ne*we(W*13)+.68*e.annoy*we(W*8)+Co+ye.tip*(1-.87*e.sleep);const $t=E(.62,.11,fe);if($t>0){let Oe=J,Ge=oe;if(ze){const Je=e.zone==="ears",ut=e.zone==="chin";Oe-=j*(ut?.051:Je?.18:.19+.24*lt+.13*Nt),Ge+=Je?.157:ut?-.125:-.097*mt}else if(e.zone==="chest"){const Je=E(.092,.67,g);Ge-=Je*(.089+.048*he),Oe*=1-.31*Je}else e.zone==="paws"?(Oe=j*.36,Ge=.68):(Oe=Ae(J,j*1.19,e.zone==="back"?.36:.78),Ge=Ae(oe,.22,.51));Le=Ae(Le,Oe,$t),_e=Ae(_e,Ge,$t)}if(Ne>.2&&(Le=j*.96,_e=.1),Le=Ae(Le,.11*ye.tilt,ye.reach),_e=Ae(_e,.28-.146*ye.forward-.072*ye.brace,ye.bow),($t>.12||Ne>.2||ye.bow>.1||ye.lineUp>.1)&&(it=null,$e=0),e.meet){const Oe=e.meet;if(Le=Oe.yaw,_e=Oe.pitch,it=null,$e=0,e.blink=xe(e.blink,Oe.blink||0),e.lick=Oe.lick||0,Oe.lick&&(e.jaw=xe(e.jaw,.48*E(.03,.28,Oe.lick)*E(.95,.61,Oe.lick))),e.tailFlick+=Oe.flick||0,Oe.fold)for(const Ge of e.ears)Ge.fold=xe(Ge.fold,Oe.fold)}if(e.stationLook){const{side:Oe,weight:Ge,yaw:Je}=e.stationLook;Le=Ae(Le,Je,Ge),_e=Ae(_e,-.08,Ge);const ut=e.ears[Oe>0?1:0];ut.swivel=xe(ut.swivel,.55*Ge),it=null,$e=0}I.turn(le,Le,_e,!e.defense&&!e.stationLook&&Ie.hold,$e,it,ct),Q(le,tt),e.label=e.annoy>.55?"Needs a little space":Ne>.25?"On alert":e.toy?e.hunt.watch?"Watching the yarn":e.hunt.stroke>.91?"Got it!":e.walk>.5?"Chasing the yarn":"Ready to pounce":e.mode==="walk"?"Exploring":e.sleep>.71?"Fast asleep":e.mode==="stretch"?"Big stretch":Nt>.23?"Asking for more":e.lift>.29?"Arching her back":e.chin>.54?"Chin scratches":e.knead>.45?"Making biscuits":e.purr>.25?"Purring":e.mode==="nap"?"Drifting off":e.mode==="lie"?"Lounging":e.mode==="sit"?"Sitting pretty":Ie.active?"Listening":"Taking it all in"}return Object.assign(e,{mode:"lie",lie:1,yaw:.93,pitch:-.269,roll:.045}),e.motion.listen=e.yaw,{s:e,tick:me,act:C,call:V,touch:$}}const Wa=10**(-31.6/20);function gl(o,t){let s,n;return(a,e=!1)=>{if(!a){s&&!s.paused&&s.pause(),n&&(n.gain.cancelScheduledValues(o.currentTime),n.gain.setValueAtTime(0,o.currentTime));return}if(!s){if(!e)return;const i=document.getElementById("loading");if(i&&(!i.classList.contains("ready")||getComputedStyle(i).visibility!=="hidden"))return;s=new Audio,s.preload="none",s.loop=!0,n=o.createGain(),n.gain.value=0;const l=o.createDynamicsCompressor();l.threshold.value=-21,l.knee.value=5,l.ratio.value=2.5,l.attack.value=.002,l.release.value=.125,o.createMediaElementSource(s).connect(l).connect(n).connect(t),s.addEventListener("seeked",()=>{s.currentTime<.3&&!s.paused&&(n.gain.setValueAtTime(0,o.currentTime),n.gain.setTargetAtTime(Wa,o.currentTime,.52))}),s.addEventListener("playing",()=>{s.paused||n.gain.setTargetAtTime(Wa,o.currentTime,.52)}),s.src="/cat-home-simulator/assets/quiet-room.mp3"}s.paused&&s.play().catch(()=>{})}}const yl='<a href="./credits/">Credits</a>',xl={play:"M19 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM4 6q7 3 8 12M6 4q7 3 9 12M5 14l4-4M12 8l4-4m-2 7 4-4M10 18q3 4 7 2t5 0",call:"M4 11c1-4 3-5 6-5l3-3 1 4q3 1 3 4l3 1-2 3h-4l-3 6H5V11zm14-5 2-2m0 5 2-1",walk:"M7 9c-3 0-4-7-1-7s4 7 1 7zm10 5c3 0 4-7 1-7s-4 7-1 7zM6 12h3v3H6zm9 5h3v3h-3z",sit:"M8 19h9v-8l-4-3-1-5-3 3-5-1 1 6c3 1 3 4 3 8Zm4 0v-5m5 5c6 2 5-5 3-6",lie:"M3 18h17c3-6-2-9-8-7L9 8 5 9 2 7l1 8 5 1 2-2m0 4h8",stretch:"m2 18 6-1 5-10c2-3 5-1 6 2l1 9h-4l-2-5-5 5H2Zm17-9q4-2 2-5M5 14l-2-3 5 1",nap:"M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12ZM14 5h6l-6 6h6",focus:"M2 8V3h6m8 0h6v5m0 8v5h-6m-8 0H2v-5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0",mute:"M4 9h4l5-4v14l-5-4H4zm13 1 5 5m0-5-5 5",audio:"M3 9h4l5-4v14l-5-4H3zm13 0q3 3 0 6m3-9q6 6 0 12",help:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 5 2.3Q12 12 12 14m0 3v.2"},Ka=o=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+xl[o]+'"/></svg>';function Il(o,t,s,n,a){const e=f=>document.getElementById(f);function i(f,m,g,p){let v=document.createElement("button");return v.innerHTML=Ka(m)+(f==="actions"?"<span>"+g+"</span>":""),v.title=g,v.setAttribute("aria-label",g),v.onclick=u=>p(v,u),v.id=m,e(f).append(v),v}let l=e("guide");l.innerHTML="<strong>In the sunroom</strong>"+[["Stroke Maddie","Move over her fur"],["Orbit","Drag the room"],["Zoom","Scroll or pinch"],["Walk around","W A S D"],["Pan","Right-drag"],["Move up or down","E / Q"],["Send her over","Double-tap the rug"],["Find Maddie","Space"]].map(([f,m])=>"<div>"+f+"<kbd>"+m+"</kbd></div>").join("")+'<a href="./">Back to the house</a>'+yl,o.robot||i("options","focus","Find Maddie",t);const h=i("options","audio","Sound",(f,m)=>{n.toggle(m),r()});let d;function r(){d=n.on,h.innerHTML=Ka(d?"audio":"mute"),h.title=d?"Mute sound":"Turn on sound",h.setAttribute("aria-label",h.title)}if(r(),i("options","help","Controls",f=>{l.hidden=!l.hidden,f.setAttribute("aria-pressed",!l.hidden)}),document.addEventListener("pointerdown",f=>{f.target.closest("#guide,#help")||(l.hidden=!0,e("help").setAttribute("aria-pressed",!1))}),!o.robot){i("actions","call","Call",()=>{s(),n.reply(o.s)}),i("actions","play","Play",a);for(let[f,m]of Object.entries({walk:"Walk",sit:"Sit",lie:"Lie down",stretch:"Stretch",nap:"Nap"}))i("actions",f,m,()=>{o.act(o.s.mode===f?"stand":f),t(!1)})}let c="";return()=>{d!==n.on&&r();const f=o.s;if(f.label!==e("state").textContent&&(e("state").textContent=f.label),!o.robot&&f.mode!==c){for(const m of e("actions").children)m.setAttribute("aria-pressed",m.id===f.mode);c=f.mode}}}function Cl(o){let t,s;const n="juniper-v3-sound";let a=!0;try{a=localStorage.getItem(n)!=="off"}catch{}let e,i,l,h,d,r,c,f=-20;const m={},g=["purr","greeting","fur1","fur2","fur3","paw1","paw2","paw3","tap","roll"];let p,v,u,x=0,w=-1,b=-1,z=-1,T=0,A=!1,L=-1;const S=new Map;let y=1,k=0;const M=new Float32Array(4);function R(q,K){const J=e.currentTime;K.gain.setTargetAtTime(0,J,.009),q.stop(J+.05)}function _(){p&&(R(p.voice,p.amp),p=null)}function F(q,K,J,oe,te,Q){const re=q.contact?.rest;if(re&&u?x+=Math.min(.1,re.distanceTo(u)):x=0,u=re,x>.032&&q.time-w>.31){const D=Math.min(1,x*4.2);y=(y+1+ +(Math.random()<.5))%3,ee("fur"+(y+1),oe*(.13+.07*D),0,.88+.3*D),w=q.time,x=0}for(let D=0;D<4;D++){const C=K[D],V=C.foot.pos.y-C.foot.p.y;if(M[D]=Math.max(M[D],V),M[D]>.044&&V<.012){const $=Math.min(1,M[D]/.146)*(C.fore?1:.64);if(M[D]=0,q.time-b<.08)continue;k=(k+1+ +(Math.random()<.5))%3,ee("paw"+(k+1),oe*(.008+$*(.014+.029*Math.min(1,Math.abs(q.step)))),0,.9+Math.random()*.21),b=q.time}}if(A&&q.mode!=="play")for(const[D,{name:C,amp:V}]of S)C==="tap"&&R(D,V);A=q.mode==="play",z!==J.tap&&(z=J.tap,_(),A&&z>=Q&&ee("tap",te*(.038+.094*J.force),0,.81+J.force*.14+.17*Math.random()));const I=A?J.rolling:0;if(I<.035){_();return}if(I>.04&&!p&&v){const D=e.createBufferSource(),C=e.createGain();D.buffer=v,D.connect(C),C.gain.value=0,C.connect(d),D.onended=()=>{D.disconnect(),C.disconnect()},p={voice:D,amp:C,rate:.91+.17*Math.random()},D.start()}if(p){const D=e.currentTime,C=Math.min(1,I*.62);p.voice.playbackRate.setTargetAtTime(p.rate*(.74+C*.42),D,.06),p.amp.gain.setTargetAtTime(te*.047*C,D,.034)}}const P=g.map(q=>fetch("/cat-home-simulator/assets/sound/"+q+".wav").then(K=>{if(!K.ok)throw Error("Missing recording "+q);return K.arrayBuffer()}).catch(K=>(console.error(K),null)));function H(){e=new AudioContext,i=e.createGain(),i.gain.value=0,i.connect(e.destination),l=e.createStereoPanner(),l.connect(i),d=e.createStereoPanner();const q=e.createBiquadFilter();q.type="lowpass",q.frequency.value=2750,q.Q.value=-3,d.connect(q),q.connect(i),h=e.createBiquadFilter(),h.type="lowpass",h.frequency.value=1640,h.Q.value=-3,h.connect(l),g.forEach((K,J)=>{m[K]=P[J].then(oe=>oe&&e.decodeAudioData(oe))}),o&&(t=o({ctx:e,bus:i,audio:m,note:ee,fade:R}),s=gl(e,i)),m.purr.then(K=>{c=K}).catch(console.error),m.roll.then(K=>{v=K}).catch(console.error),j(),e.addEventListener("statechange",()=>{e.state==="running"&&j()})}function Y(){r&&(R(r.voice,r.amp),r=null)}function N(q,K){const J=e.currentTime;if(K<.002){if(!r)return;if(K=0,J-r.last>.86){Y();return}}if(!r){if(!c)return;const oe=e.createBufferSource(),te=e.createGain();oe.buffer=c,oe.loop=!0,te.gain.value=0,oe.connect(te),te.connect(l),oe.onended=()=>{oe.disconnect(),te.disconnect()},oe.start(0,q%c.duration),r={voice:oe,amp:te,last:J,level:0}}K>0&&(r.last=J),Math.abs(K-r.level)>5e-4&&(r.amp.gain.setTargetAtTime(K,J,.12),r.level=K)}function j(){if(!e)return;const q=e.currentTime,K=a&&!document.hidden;if(i.gain.setTargetAtTime(K?1:0,q,.018),s?.(K),!K){T++,L=-1,t?.reset(),Y(),_();for(const[J,{amp:oe}]of S)R(J,oe);S.clear(),u=null,M.fill(0)}}function Z(q){!a||document.hidden||(e||H(),e.state!=="running"&&e.resume().catch(console.error),q?.isTrusted&&(q.type!=="pointerdown"||q.pointerType!=="touch")&&s?.(!0,!0))}function ee(q,K,J=0,oe=1,te,Q){if(!e||!m[q])return;const re=e.currentTime+J,I=T;m[q].then(D=>{if(!D||!a||document.hidden||I!==T||e.currentTime-re>.6||!te&&q==="tap"&&!A)return;if(!te&&(q==="tap"||q==="greeting")){for(const ce of S.values())if(ce.name===q)return}const C=e.createBufferSource(),V=e.createGain();C.buffer=D,C.playbackRate.value=oe,V.gain.value=K,C.connect(V),V.connect(te??(q==="tap"?d:q.startsWith("paw")?h:l)),S.set(C,{amp:V,name:q}),C.onended=()=>{S.delete(C),C.disconnect(),V.disconnect()};const $=Math.max(re,e.currentTime);C.start($),Q?.($),!te&&q==="greeting"&&(L=$)}).catch(console.error)}for(const q of["pointerdown","touchend","keydown","click"])window.addEventListener(q,K=>{K.target.closest?.("#audio")||Z(K)},!0);return document.addEventListener("visibilitychange",()=>{!document.hidden&&e&&Z(),j()}),a&&H(),{get on(){return a},get audible(){return a&&e?.state==="running"},get jaw(){if(L<0||!a||!e||e.state!=="running")return 0;const q=e.currentTime-L;if(q<-.054||q>.359)return 0;const K=Math.min(1,(q+.054)/.178,(.359-q)/.235);return K*K*(3-2*K)},toggle(q){a=!a;try{localStorage.setItem(n,a?"on":"off")}catch{}a&&(Z(q),o||ee("greeting",.54,.045)),j()},reply(q){if(!(!a||document.hidden||q.annoy>.42)){if(t)return t.reply(q);q.time-f<8||(f=q.time,ee("greeting",.54,.18))}},updateRoom(){a&&!document.hidden&&e?.state==="running"&&t?.update()},update(q,K,J,oe,te,Q){if(!e||!a||document.hidden)return;const re=e.currentTime,I=Math.max(1,-K.z),D=Math.max(1,-te.z);e.state==="running"&&F(q,J,oe,Math.min(1,3.9/I),Math.min(1,3.9/D),Q),d.pan.setTargetAtTime(Math.max(-.78,Math.min(.78,te.x*1.55/D)),re,.045);const C=q.contact&&q.traits.preferences[q.zone]>0?Math.min(.4,.22+q.pleasure*.4):0,V=q.mode==="nap"?.135*q.sleep:0,$=Math.min(.94,.87*q.purr+C+V)*Math.min(1,3.9/I);q.mode==="play"?Y():e.state==="running"&&N(q.time,$);const ce=Math.max(-.72,Math.min(.72,K.x/I*1.4));l.pan.setTargetAtTime(ce,re,.08)}}}export{bl as A,m0 as B,T0 as C,t0 as D,h0 as E,da as F,Fl as G,El as H,g0 as I,y0 as J,ua as K,l0 as L,Li as M,Ri as N,Tl as O,Vt as P,Vr as Q,Gc as R,yl as S,be as V,vt as a,we as b,je as c,qe as d,Dt as e,Rl as f,us as g,ps as h,ha as i,Ae as j,Te as k,Sl as l,xe as m,Al as n,vl as o,kl as p,Pl as q,_l as r,E as s,nn as t,Cl as u,Il as v,Ll as w,Ml as x,zl as y,bc as z};
