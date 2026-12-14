import{aL as Js,aM as Ci,aG as Cs,a3 as pn,V as nt,d as St,s as Ut,B as zo,c as At,D as yo,M as Xt,z as Xa,S as ea,aN as Wa,G as ts,o as Eo,p as ji,F as ms,t as xn,R as ta,aH as fn,aI as Ka,aO as Di,Q as On,E as Ni,a4 as oa,m as Oi,q as Bi,ak as Za,v as Ft,aP as qi,W as Jt,N as qt,aj as Ui,ab as Vi,b as wo,aQ as Hi,l as on,C as ro,f as gs,L as Wo,H as Qt,O as Uo,P as Qa,ax as Ja,e as na,aJ as Gi,aK as Yi,aE as xs,aR as mn,aS as $i,aT as sa,ai as hn,a8 as Xi,Y as Ko,aD as ho,aU as aa,aV as Wi,aW as Ki,aX as Zi,aY as Qi,aw as Yn,av as Fo,aZ as Ji,a_ as En,a$ as Po,b0 as er,b1 as tr,a2 as or,az as nr,aB as ei,a0 as sr,b2 as ar,b3 as ir,b4 as rr,b5 as cr,b6 as lr,u as js,b7 as hr,b8 as fr,b9 as dr,ba as Ss,bb as ur,a as ti,bc as pr,bd as mr,be as wa,bf as gr,bg as xr,bh as yr,h as wr,bi as vr,bj as br,bk as kr,bl as Mr,bm as oi,bn as va,bo as ba,bp as ka,bq as Ma,g as zr,br as Tr,bs as Ar,bt as Sr}from"./BufferGeometryUtils-DTkeXRHz.js";const ni=typeof createImageBitmap=="function",Rr=ni?new Js().setResponseType("blob"):new Ci;async function pl(o,t=new Cs,s){t.flipY=!1,t.colorSpace=pn,t.anisotropy=8;const n=await Rr.loadAsync(o,a=>{a.total>0&&s?.(o,.95*Math.min(1,a.loaded/a.total))});return t.image=ni?await createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none"}):n,t.needsUpdate=!0,s?.(o,1),t}const{min:Ds,max:$o,cos:Lr,sin:Rs,PI:$n,abs:os,sqrt:_r}=Math,Jo=64,so=64;function no(o,t,s){const n=Ds(1,$o(0,(s-o)/(t-o)));return n*n*(3-2*n)}function Er(o){const{position:t,bindPoint:s}=o.geometry.attributes,n=[],a=new nt;for(let l=0;l<s.count;l++)os(s.getX(l))<.067&&s.getY(l)>.311&&s.getY(l)<.444&&s.getZ(l)>.895&&n.push(l);const e=65,i=new Float32Array(e*e);return{trace(l){i.fill(.89);for(const h of n){a.fromBufferAttribute(t,h).applyMatrix4(l);const d=32+a.x*500,c=(a.y-.305)*500;for(let r=$o(0,Math.floor(c)-2);r<=Ds(e-1,c+2.5);r++){const f=a.z-42e-5*(r-c)**2;for(let p=$o(0,Math.floor(d)-2);p<=Ds(e-1,d+2.5);p++){const y=r*e+p;i[y]=$o(i[y],f-42e-5*(p-d)**2)}}}},depth(l,h){const d=32+l*500,c=(h-.305)*500;if(d<0||d>=e-1||c<0||c>=e-1)return .89;const r=Math.floor(d),f=Math.floor(c),p=f*e+r,y=d-r,m=c-f;return((1-y)*i[p]+y*i[p+1])*(1-m)+((1-y)*i[p+e]+y*i[p+e+1])*m}}}function Fr(o,t){const s=so*(Jo+1),n=z=>z<.782?z:.782+.218*Rs(.5*$n*(z-.782)/.218),a=new Ut(new Float32Array(s*3),3),e=new Ut(new Float32Array(s*2),2),i=[];for(let z=0;z<=Jo;z++)for(let T=0;T<so;T++){const S=z*so+T,L=z*so+(T+1)%so;e.setXY(S,T*2*$n/so,n(z/Jo)),z<Jo&&i.push(S,S+so,L,L,S+so,L+so)}const l=new zo;l.setIndex(i),l.setAttribute("position",a),l.setAttribute("uv",e),l.computeVertexNormals();const h=new At({side:yo,vertexShader:`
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
   }`}),d=new Xt(l,h);d.name="Tongue curl",d.frustumCulled=!1,d.visible=!1,o.add(d);const c=t.reduce((z,T)=>os(z.x)<os(T.x)?z:T),r=o.geometry.attributes.position,f=Er(o),p=new St,y=new nt,m=new nt,v=new Xa(Array.from({length:7},()=>new nt)),u=new nt,x=new nt,w=new nt,b=new nt;return(z,T)=>{const S=z.lick??0;if(d.visible=S>0&&S<1,!d.visible)return;p.copy(T.m).invert(),f.trace(p),y.fromBufferAttribute(r,c.base).applyMatrix4(p),m.fromBufferAttribute(r,c.top).applyMatrix4(p);const L=.51*y.y+.49*m.y,A=(z.lickSide??1)*(no(.303,.768,S)*.039-.008),g=.396-.017*no(.55,.846,S),k=v.points;if(k[0].set(0,L,.909),k[1].set(0,L,.938),k[2].set(.13*A,L-8e-4,.947),k[3].set(.36*A,L+.002,.958+.001*no(.525,.78,S)),k[4].set(.57*A,.349,.956+.002*no(.513,.79,S)),k[5].set(.84*A,.363,.965-.006*no(.52,.787,S)),k[6].set(A,g,.969-.014*no(.49,.81,S)),z.meet?.lick){const _=no(.35,.78,S);k[3].set(.002,L-.003,.963),k[4].set(.004,L-.008,.983),k[5].set(.005,L-.018+.012*_,1.009),k[6].set(.006,L-.034+.027*_,1.058-.011*_)}v.updateArcLengths();const R=.12+.88*(no(.041,.476,S)*no(.938,.54,S));for(let _=0;_<=Jo;_++){const I=n(_/Jo),C=R*I;v.getPointAt(C,u),v.getTangentAt(C,x),b.set(1,0,0).addScaledVector(x,-x.x).normalize(),w.crossVectors(x,b);const U=$o(0,(I-.782)/.218),G=_r($o(0,1-U*U)),N=(.012+.0052*no(.3,.84,I))*G,D=(.00455+.00123*Rs($n*I))*G;for(let Z=0;Z<so;Z++){const Q=Z*2*$n/so,B=Rs(Q),X=B*N,K=D*Lr(Q)+G*(.00177*B*B-66e-5*Math.exp(-54*B*B)),te=u.x+b.x*X,J=u.y+b.y*X,$=u.z+b.z*X,ie=$+w.z*K,F=f.depth(te,J),j=$o(0,F+.0046*G-$),P=no(.331,.344,J)*no(.18,.47,C),V=.001+.004*no(.015,.033,os(te))+.0042*no(.37,.343,J),ee=$o(.91*j,F+V-ie);a.setXYZ(_*so+Z,te+w.x*K,J+w.y*K,ie+P*ee)}}a.needsUpdate=!0,l.computeVertexNormals(),d.matrixAutoUpdate=!1,d.matrix.copy(T.m),d.matrixWorldNeedsUpdate=!0}}function Pr(o,t){const s=o.getObjectByName("Tongue curl"),n=s.geometry.attributes.position,a=Array.from({length:7},()=>new nt),e=new St,i=new nt;return t.lickPath={value:a},t.intoMouth={value:e},t.licking={value:!1},()=>{if(t.licking.value=s.visible,!!s.visible){s.updateWorldMatrix(!0,!1),e.copy(s.matrixWorld).invert();for(let l=0;l<7;l++){const h=Math.round((.28+.11*l)*Jo)*so;a[l].fromBufferAttribute(n,h).lerp(i.fromBufferAttribute(n,h+so/2),.5)}}}}const si=`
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
`,{abs:Bt,sin:za,min:Cn,max:Ir,exp:ns}=Math;function $t(o,t,s){const n=Ir(0,Cn(1,(s-o)/(t-o)));return n*n*(3-2*n)}const ai=.3453,ii=.0187,ri=.0098;function Mo(o){return ai-ii*$t(-.012,.046,o)+ri*$t(.033,.077,o)}const Cr=`
 float lipAt(float x){
  return ${ai}-${ii}*smoothstep(-.012,.046,x)+${ri}*smoothstep(.033,.077,x);
 }
`;function jr(o){const t=o.attributes.position,s=o.index.array,n=t.count,a=new Float64Array(n),e=[],i=new Map,l=[],h=[];for(let c=0;c<n;c++){const r=Bt(t.getX(c)),f=t.getY(c)-Mo(r);a[c]=f,Bt(f)<195e-6&&r<.071&&t.getZ(c)>.843&&(a[c]=f<0?-195e-6:195e-6,t.setY(c,Mo(r)+a[c]))}function d(c,r){if(a[c]<0==a[r]<0||t.getZ(c)<.843||t.getZ(r)<.843)return null;c>r&&([c,r]=[r,c]);let f=0,p=1;for(let u=0;u<18;u++){const x=(f+p)*.5;t.getY(c)*(1-x)+t.getY(r)*x-Mo(Bt(t.getX(c)*(1-x)+t.getX(r)*x))<0==a[c]<0?f=x:p=x}const y=(f+p)*.5,m=t.getX(c)*(1-y)+t.getX(r)*y;if(Bt(m)>.066)return null;const v=c*n+r;if(!i.has(v)){const u=n+l.length*2,x={i:c,j:r,t:y,x:m,top:u,base:u+1,id:l.length};i.set(v,x),l.push(x)}return i.get(v)}for(let c=0;c<s.length;c+=3){const r=s[c],f=s[c+1],p=s[c+2];let y=d(r,f),m=d(f,p),v=d(p,r);if(!y&&!m&&!v){e.push(r,f,p);continue}let u=r,x=f,w=p;if(!y&&m||m&&v?(u=f,x=p,w=r,y=m,m=v):v&&(u=p,x=r,w=f,m=y,y=v),!m){e.push(u,y.top,w,y.top,x,w);continue}const b=a[u]>=0,z=b?y.top:y.base,T=b?m.top:m.base;e.push(u,z,w,z,T,w,b?y.base:y.top,x,b?m.base:m.top),h.push(y.id,m.id)}if(!h.length)throw Error("Missing lip edge");for(const[c,r]of Object.entries(o.attributes)){const f=r.itemSize,p=new Float32Array((n+2*l.length)*f);p.set(r.array);for(const{i:y,j:m,t:v,x:u,top:x,base:w}of l){for(let b=0;b<f;b++){const z=p[y*f+b]*(1-v)+p[m*f+b]*v;p[x*f+b]=p[w*f+b]=z}if(c==="position"){const b=Cn(Bt(a[y]),Bt(a[m])),z=Cn(13e-5,.22*b)*$t(.061,.035,Bt(u));p[x*3+1]=Mo(Bt(u))+z,p[w*3+1]=Mo(Bt(u))-z}}o.setAttribute(c,new Ut(p,f))}return o.setIndex(e),o.computeVertexNormals(),{pairs:l,segments:h}}function Dr(o,t){const s=new Float32Array(o.count);for(let n=0;n<o.count;n++){const a=o.getZ(n),e=Bt(o.getX(n)),i=o.getY(n);if(a<.72||i<.162||i>=Mo(e))continue;const l=Mo(e)-i,h=$t(.054,.01,e-.42*l),d=1-.164*$t(.026,.066,e);s[n]=$t(.741,.894,a)*h*d*$t(.176,.278,i)}for(const{top:n}of t.pairs)s[n]=0;return s}function Nr(o,t){const s=new ts;s.name="Teeth",s.matrixAutoUpdate=!1,o.add(s);const n=new At({uniforms:{open:{value:0}},vertexShader:`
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
   }`}),a=o.geometry.attributes.bindPoint;for(const e of[-1,1])for(let i=0;i<4;i++){const l=i===3,h=e*(l?.0264+4e-4*e:.00281+i*.00581),d=new ea(1,24,24),c=d.attributes.position;for(let m=0;m<c.count;m++){const v=c.getY(m),u=(1-v)*.5,x=l?1-.48*u-.17*u*u:.782+.056*u,w=l?u*u*(.61-.1*e):.11*u,b=l?u:u+.98*u*u*(1-u);c.setXYZ(m,c.getX(m)*x-e*w,-b,c.getZ(m)*x-(l?.91:.18)*u*u)}d.computeVertexNormals();const r=new Xt(d,n),f=l?.00425:.00321;r.scale.set(f,1,f),s.add(r);const p=t.reduce((m,v)=>Bt(m.x-h)<Bt(v.x-h)?m:v).top,y=r.position.fromBufferAttribute(a,p);y.x=h,y.z-=l?.0093:.0075,y.y+=.0049,r.scale.y=l?.01245+27e-5*e:.00738+156e-6*i}return(e,i)=>{n.uniforms.open.value=e.jaw,s.visible=e.jaw>.045,s.visible&&(s.matrix.copy(i.m),s.matrixWorldNeedsUpdate=!0)}}function Or(o,t){const s=new ea(1,96,60),n=s.attributes.position;for(let r=0;r<n.count;r++){const f=n.getX(r),p=n.getY(r),y=n.getZ(r),m=$t(.21,1,y),v=ns(-((f/.122)**2)),u=.0021*f*f-.00139*v+.0035*m+93e-5*f;n.setXYZ(r,f*.0299*(1+.11*m),p*.0178+u,.038*y)}s.computeVertexNormals();const a=new At({uniforms:{opening:{value:0}},vertexShader:`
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
   }`}),e=new Xt(s,a);e.matrixAutoUpdate=!1,e.name="Tongue",o.add(e);const i=t.reduce((r,f)=>Bt(r.x)<Bt(f.x)?r:f).base,l=new nt,h=new nt,d=new St,c=new Wa;return(r,f)=>{const p=r.jaw;if(e.visible=p>.07,!e.visible)return;a.uniforms.opening.value=p,h.fromBufferAttribute(o.geometry.attributes.position,i);const y=$t(.23,.92,p);l.set(.0013*y,-.0049-.0027*y,-.048+.0068*y),d.makeScale(.91+.09*y,p,.97),e.matrix.multiplyMatrices(f.m,d),e.matrix.setPosition(h.add(l.applyMatrix3(c.setFromMatrix4(f.m)))),e.matrixWorldNeedsUpdate=!0}}function Br(o,t){const{pairs:s,segments:n}=t,a=Or(o,s),e=Nr(o,s),i=Fr(o,s),l=o.geometry.attributes.position.array,h=new zo,d=[],c=72,r=c+1,f=new Ut(new Float32Array(s.length*r*3),3),p=new Ut(new Float32Array(s.length*r*2),2);for(const{x:v,id:u}of s)for(let x=0;x<=c;x++)p.setXY(u*r+x,v,x/c);for(let v=0;v<n.length;v+=2)for(let u=0;u<c;u++){const x=n[v]*r+u,w=n[v+1]*r+u;d.push(x,w,w+1,x,w+1,x+1)}h.setAttribute("position",f),h.setAttribute("uv",p),h.setIndex(d);const y=new At({side:yo,uniforms:{open:{value:0}},vertexShader:`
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
   }`}),m=new Xt(h,y);return m.name="Inner lip and tongue",m.frustumCulled=!1,o.add(m),(v,u)=>{const x=u.m.elements;a(v,u),e(v,u),i(v,u),y.uniforms.open.value=v.jaw;for(const{id:w,x:b,top:z,base:T}of s){const S=z*3,L=T*3,A=$t(.061,.013,Bt(b));for(let g=0;g<r;g++){const k=g/c,M=Cn(k,1-k),R=$t(.43,.76,k),_=k+(.975-k)*R*$t(1,.9,k),I=ns(-((b/.023)**2)),C=$t(.019,.226,M),U=za(Cn(1,M/.085)*Math.PI),G=A*(.00126*U-(.004+.046*v.jaw)*C),N=ns(-(((k-.095)/.05)**2))*$t(.052,.036,Bt(b)),D=ns(-(((Bt(b)-.027)/.0054)**2)),Z=N*(.0016+.0014*D-27e-5*I*Math.cos(b*1025)),Q=.004*$t(.51,.19,v.jaw)*$t(.52,.21,k)*C,B=-A*Q-v.jaw*A*(97e-5*za(k*Math.PI*2)+.0045*I*R*C+Z);f.setXYZ(w*r+g,l[S]*(1-_)+l[L]*_+x[8]*G+x[4]*B,l[S+1]*(1-_)+l[L+1]*_+x[9]*G+x[5]*B,l[S+2]*(1-_)+l[L+2]*_+x[10]*G+x[6]*B)}}f.needsUpdate=!0}}const ci=(o,t)=>Math.abs(o)-.218-.174*(t-.648);function li(o,t,s,n){const a=(i,l,h)=>Eo.smoothstep(h,i,l),e=Math.abs(o)-.142-.475*(t-.606)+.003*Math.sin(121*t+27*o);return a(-.031,-.007,e)*(1-a(.006,.022,e))*a(.557,.603,t)*(1-a(.664,.704,t))*a(.65,.703,s)*a(.015,.39,n)*(1-a(.751,.783,s))}function hi(o,t,s,n,a){const e=(i,l,h)=>Eo.smoothstep(h,i,l);return e(-.037,-.011,o)*(1-e(.003,.016,o))*e(.536,.58,t)*(1-e(.646,.71,t))*e(.637,.684,s)*e(-.19,.35,n)*(1-e(.2,.64,a))}function qr(o,t){const{min:s,max:n,abs:a,ceil:e,floor:i,exp:l}=Math,h=(u,x,w)=>Eo.smoothstep(u,x,w),d=new Float32Array(2*t.count),c=384,r=new Float32Array(t.count),f=new Float32Array(t.count),p=t.array,y=new Float32Array(2*c*c).fill(2),m=new Float32Array(2*c*c);for(let u=0;u<t.count;u++)r[u]=(a(t.getX(u))-.23*(t.getZ(u)-.7)-.052)*c/.238,f[u]=(t.getY(u)-.507)*c/.257;const v=o.index.array;for(let u=0;u<v.length;u+=3){const x=v[u],w=v[u+1],b=v[u+2];if(f[x]<-32||p[3*x+2]<.42)continue;const z=p[3*x]<0?c*c:0,T=r[w]-r[x],S=f[w]-f[x],L=r[b]-r[x],A=f[b]-f[x],g=T*A-S*L;if(a(g)<1e-8)continue;const k=n(0,e(s(r[x],r[w],r[b]))),M=s(c-1,i(n(r[x],r[w],r[b]))),R=s(c-1,i(n(f[x],f[w],f[b])));for(let _=n(0,e(s(f[x],f[w],f[b])));_<=R;_++)for(let I=k;I<=M;I++){const C=((I-r[x])*A-(_-f[x])*L)/g,U=(T*(_-f[x])-S*(I-r[x]))/g;if(C<0||U<0||C+U>1)continue;const G=p[3*x+2]*(1-C-U)+p[3*w+2]*C+p[3*b+2]*U,N=z+_*c+I;y[N]=s(y[N],G),m[N]=n(m[N],G)}}for(let u=0;u<t.count;u++){if(r[u]<4||r[u]>c-5||f[u]<4||f[u]>c-5||t.getZ(u)<.55)continue;const x=(p[3*u]<0?c*c:0)+Math.round(f[u])*c+Math.round(r[u]);let w=0,b=0,z=0;for(let L=-4;L<=4;L+=2)for(let A=-4;A<=4;A+=2){const g=x+L*c+A,k=m[g]-y[g];if(k<.001)continue;const M=1/(1+.21*(L*L+A*A));b+=M*h((t.getZ(u)-y[g])/k,.21,.89),w+=M*k,z+=M}if(!z)continue;const T=w/z,S=h(t.getY(u),.531,.582)*h(a(t.getX(u)),.087,.145);d[2*u]=S*b/z*(1-h(T,.057,.105)),d[2*u+1]=S*l(-T*34)}return o.setAttribute("auricle",new Ut(d,2)),d}function Ur(o){const{position:t}=o.attributes,s=o.index.array,{abs:n,round:a}=Math,e=new Map,i=new Int32Array(t.count).fill(-1),l=(r,f,p)=>Eo.smoothstep(p,r,f);for(let r=0;r<t.count;r++){const f=t.getX(r),p=n(f),y=t.getY(r),m=t.getZ(r);if(p<.065||y<.39||y>.785||m<.45||m>.92)continue;const v=a(f*1e5)+","+a(y*1e5)+","+a(m*1e5),u=e.get(v);if(u){u.clones.push(r),i[r]=u.id;continue}const x=y+.27*(p-.19)-.12*(m-.689),w=l(.462,.527,y)*(1-l(.556,.603,x)),b=l(.125,.177,p)*l(.583,.645,m)*(1-l(.702,.782,m)),z=l(.626,.69,y)*l(.099,.155,p);e.set(v,{id:r,clones:[r],weight:w*b+.37*z,edges:new Set}),i[r]=r}const h=new Map;for(const r of e.values())r.weight>0&&h.set(r.id,r);for(let r=0;r<s.length;r++){const f=h.get(i[s[r]]);if(f)for(let p=0;p<3;p++){const y=i[s[r-r%3+p]];y>=0&&y!==f.id&&f.edges.add(y*3)}}const d=t.array,c=new Float32Array(d.length);for(let r=0;r<34;r++){for(const{id:f,edges:p,weight:y}of h.values()){const m=f*3;let v=0,u=0,x=0;for(const z of p)v+=d[z],u+=d[z+1],x+=d[z+2];const w=.61*y,b=w/p.size;c[m]=(1-w)*d[m]+b*v,c[m+1]=(1-w)*d[m+1]+b*u,c[m+2]=(1-w)*d[m+2]+b*x}for(const{id:f}of h.values()){const p=f*3;d[p]=c[p],d[p+1]=c[p+1],d[p+2]=c[p+2]}}for(const{id:r,clones:f}of h.values())for(const p of f)p!==r&&t.copyAt(p,t,r)}function Ns(o,t,s=!1){const n=t.length;let a=0;for(const f of t)a+=f.ring.length;const e=new Int32Array(a),i=new Int32Array(n),l=new Int32Array(n),h=new Int32Array(n),d=new Int32Array(n),c=new Float64Array(n),r=new Float32Array(o.length);t=[...t].sort((f,p)=>(f.ring.length!==6)-(p.ring.length!==6));for(let f=0,p=0;f<n;f++){const y=t[f].ring;e.set(y,p),i[f]=p+=y.length}return f=>{let p=0,y=0;for(let u=0;u<n;u++){const x=t[u];if(!x.mix)continue;const w=u?i[u-1]:0;l[p]=w,i[u]-w===6&&y++,h[p]=x.k,c[p]=x.mix/(i[u]-w),d[p++]=i[u]}if(!p)return;let m=o,v=r;v.set(m);for(let u=0;u<f;u++){for(let w=0;w<y;w++){const b=h[w],z=m[b],T=m[b+1],S=m[b+2],L=l[w],A=e[L],g=e[L+1],k=e[L+2],M=e[L+3],R=e[L+4],_=e[L+5],I=m[A]-z+(m[g]-z)+(m[k]-z)+(m[M]-z)+(m[R]-z)+(m[_]-z),C=m[A+1]-T+(m[g+1]-T)+(m[k+1]-T)+(m[M+1]-T)+(m[R+1]-T)+(m[_+1]-T),U=m[A+2]-S+(m[g+2]-S)+(m[k+2]-S)+(m[M+2]-S)+(m[R+2]-S)+(m[_+2]-S),G=c[w];v[b]=z+(s?Math.fround(I*G):I*G),v[b+1]=T+(s?Math.fround(C*G):C*G),v[b+2]=S+(s?Math.fround(U*G):U*G)}for(let w=y;w<p;w++){const b=h[w],z=m[b],T=m[b+1],S=m[b+2];let L=0,A=0,g=0;for(let M=l[w],R=d[w];M<R;M++){const _=e[M];L+=m[_]-z,A+=m[_+1]-T,g+=m[_+2]-S}const k=c[w];v[b]=z+(s?Math.fround(L*k):L*k),v[b+1]=T+(s?Math.fround(A*k):A*k),v[b+2]=S+(s?Math.fround(g*k):g*k)}const x=m;m=v,v=x}m!==o&&o.set(m)}}const{abs:jo,min:Vr}=Math,Ge=(o,t,s)=>Eo.smoothstep(s,o,t);function Hr(o){const{position:t,bindPoint:s}=o.attributes,n=t.count,a=o.index.array,e=new Map,i=new Int32Array(n),l=[],h=[];for(let x=0;x<n;x++){const w=s.getX(x),b=s.getY(x),z=s.getZ(x);if(b<-.189||b>.576||z<.174||z>.818)continue;const T=[w,b,z].map(S=>Math.round(S*1e5)).join();if(e.has(T))h.push(x*3,3*e.get(T));else{e.set(T,x);const S=Ge(.282,.473,z)*(1-Ge(.627,.789,z))*Ge(.006,.158,b)*(1-Ge(.452,.548,b)),L=Ge(.477,.639,z)*(1-Ge(.737,.795+.022*Ge(.028,.099,jo(w)),z))*Ge(.045,.122,b)*(1-Ge(.271,.425,b)),A=Ge(.508,.64,z)*(1-Ge(.707,.751,z))*Ge(-.041,.018,b)*(1-Ge(.082,.226,b))*Ge(.058,.12,jo(w)),g=Ge(.187,.242,jo(w))*Ge(.412,.489,z)*(1-Ge(.535,.619,z))*Ge(-.159,-.088,b)*(1-Ge(-.032,.051,b)),k=Ge(.566,.679,z)*(1-Ge(.741,.814,z))*Ge(-.128,-.06,b)*(1-Ge(.057,.152,b));l[x]={k:x*3,mix:0,back:S,front:L,bow:A,arm:g,low:k,x:w,neighbors:new Set}}i[x]=e.get(T)}for(let x=0;x<a.length;x++){const w=a[x],b=a[x%3===2?x-2:x+1],z=i[w]||w,T=i[b]||b;z!==T&&(l[z]?.neighbors.add(T*3),l[T]?.neighbors.add(z*3))}const d=l.filter(x=>x.back+x.front+x.bow+x.low+x.arm>.006&&x.neighbors.size>=3);for(const x of d)x.ring=Int32Array.from(x.neighbors);const c=t.array,r=l.filter(({k:x,ring:w})=>w&&s.array[x+1]<.154&&s.array[x+2]>.54),f=[],p=[],y=new St;for(let x=0;x<n;x++){const w=s.getX(x),b=s.getY(x),z=s.getZ(x),T=jo(w),S=Ge(.525,.697,z)*(1-Ge(.779,.839,z))*Ge(-.165,-.008,b)*(1-Ge(.217,.292+.16*T,b));S>1e-4&&p.push({k:3*x,weight:S,x:w})}const m=(x,w)=>Math.exp(-((x/w)**2));l.forEach(({k:x,x:w})=>{const b=s.array[x+1],z=s.array[x+2],T=Ge(.625,.744,z)*(1-Ge(.796,.879,z))*Ge(.104,.228,b)*(1-Ge(.335,.381,b));if(T<.001)return;const S=Math.hypot(w,z-.589),L=w/S,A=(z-.589)/S,g=b-.25*(.79-z)-.0055*Math.sin(28*w+17*z),k=g-.246-.019*L*L-.021*L,M=g-.156+.045*Math.sin(11*w-.09),R=Ge(.047,.154,jo(w)),_=.0071*m(k-.03,.033)-.0081*m(k,.016),I=.0084*m(k+.032,.028)-.0057*m(M,.014),C=T*(.33+.13*Math.sin(39*w)+.57*R);f.push({k:x,side:L,forward:A,rise:C*_,drop:C*I})});const v=Ns(c,d,!0),u=Ns(c,r,!0);return(x,w)=>{const b=Ge(.051,.95,jo(x.yaw)),z=Ge(.03,.32,x.pitch),T=x.sleep*x.lie,S=Ge(1.06,1.76,jo(x.yaw));for(const M of d){const _=(.27+.94*Ge(-.07,.14,M.x*Math.sign(x.yaw)))*b+1.21*T+.17*x.lie+.71*x.stretch+S*.61;M.mix=.58*Vr(1,M.arm*.91*x.lie+M.back*_+(M.bow+.78*M.low)*x.stretch+M.front*(.64*b+z*.54+.87*T+.66*S))}v(34);const L=w.m.elements,A=.19+.58*z+.24*T+.19*x.lie-.34*x.chin;for(const{k:M,side:R,forward:_,rise:I,drop:C}of f){const U=Eo.clamp(A+R*x.yaw*.71,0,1.24)*(1-.87*Ge(.76,1.12,R*x.yaw)),G=I*(.07+.71*U)+C*(.76*U),N=G*R,D=G*_,Z=-.34*G;c[M]+=L[0]*N+L[4]*Z+L[8]*D,c[M+1]+=L[1]*N+L[5]*Z+L[9]*D,c[M+2]+=L[2]*N+L[6]*Z+L[10]*D}const g=Ge(.492,.939,x.pitch),k=Ge(.79,1.12,jo(x.yaw))*Ge(.17,.47,x.pitch);if(g+k>0){const M=y.copy(w.m).invert().elements;for(const{k:R,weight:_,x:I}of p){const C=c[R],U=c[R+1],G=c[R+2],N=M[0]*C+M[4]*U+M[8]*G+M[12],D=M[1]*C+M[5]*U+M[9]*G+M[13],Z=M[2]*C+M[6]*U+M[10]*G+M[14],Q=.242+2.16*N*N+.199*(Z-.8)-x.jaw*.026,B=D-Q,X=.5*(B+Math.sqrt(B*B+16e-5)),K=k*Ge(.021,.115,I*Math.sign(x.yaw)),te=_*X*Math.max(g,K)*Ge(.653,.776,Z)*(1-Ge(.143,.214,jo(N)))*(1-Ge(.892,1.013,Z));c[R]-=L[4]*te,c[R+1]-=L[5]*te,c[R+2]-=L[6]*te}if(g>0){for(const R of r)R.mix=.54*R.low*g;u(12)}}for(let M=0;M<h.length;M+=2){const R=h[M],_=h[M+1];c[R]=c[_],c[R+1]=c[_+1],c[R+2]=c[_+2]}}}const{max:Sn,min:Os,exp:Xn,sqrt:Gr}=Math;function Mn(o,t,s){const n=Os(1,Sn(0,(s-o)/(t-o)));return n*n*(3-2*n)}function Ta(o){const{position:t,normal:s,coatSite:n,bindPoint:a}=o.attributes,e=t.array,i=s.array,l=new Float32Array(e.length),h=new Float32Array(e.length),d=[];for(let u=0;u<t.count;u++){const x=a.getY(u),w=a.getZ(u),z=(1-Mn(.17,.33,x)*Mn(.496,.746,w))*(1-Mn(-.12,-.39,x))*(1-Mn(-.395,-.494,w))*(1-Mn(.291,.412,x));n.getX(u)===0&&z>.001&&d.push({k:3*u,compliance:z})}const c=new nt,r=new nt;let f=null,p=0,y=-10,m=0;function v(u){const x=Sn(.001,Os(.16,u.time-p));if(p=u.time,!u.contact&&p-y>1.26){c.setScalar(0),r.setScalar(0),f=null;return}const w=u.contact?.current(),b=f?.current(),z=b&&w&&b.distanceToSquared(w)<.09&&f.rest.distanceToSquared(u.contact.rest)<.105;z?c.subVectors(w,b):c.setScalar(0),w?(f||(m=p-x),y=p,z?r.lerp(c.clone().multiplyScalar(.63/x).clampLength(0,1),1-Xn(-x*23)):r.setScalar(0)):r.multiplyScalar(Xn(-x*12)),f=u.contact;const T=1/Sn(1e-9,c.lengthSq()),L=(u.contact?.pressure??1)*(1-Xn(-17*Sn(0,p-m)));for(const{k:A,compliance:g}of d){let k=0,M=0,R=0,_=0;if(w){const U=e[A]-w.x,G=e[A+1]-w.y,N=e[A+2]-w.z,D=Os(1,Sn(0,-(U*c.x+G*c.y+N*c.z)*T)),Z=U+c.x*D,Q=G+c.y*D,B=N+c.z*D,X=(Z*Z+Q*Q+B*B)*33;if(X<1){const K=i[A],te=i[A+1],J=i[A+2],$=1/Gr(K*K+te*te+J*J+1e-9);_=(1-X)**2*g*L*(1-.47*D);const ie=-(r.x*K+r.y*te+r.z*J)*$,F=(.079*X-.025+.031*ie)*$;k=_*(F*K+.031*r.x),M=_*(F*te+.031*r.y),R=_*(F*J+.031*r.z)}}const I=_>0?32:16,C=Xn(-x*I);for(let U=A;U<A+3;U++){const G=U===A?k:U===A+1?M:R,N=l[U]-G,D=h[U]+I*N;l[U]=G+(N+x*D)*C,h[U]=(h[U]-x*I*D)*C,e[U]+=l[U]}}}return{press:v,delta:c,pull:r}}const{min:ss,max:Rn,floor:an,exp:Yr}=Math,Aa=.003,Nt=67,$r=Nt*Nt,Xr=.35,Yo=12,Sa=Float32Array.from({length:2*Yo+1},(o,t)=>Yr(-.5*((t-Yo)/4.72)**2));function rn(o,t,s){const n=ss(1,Rn(0,(s-o)/(t-o)));return n*n*(3-2*n)}function Wr(o){const{position:t,bindPoint:s,coatSite:n}=o.attributes,a=t.array,e=o.index.array,i=new St,l=new Float32Array(a.length),h=new Float32Array(t.count),d=Nt*(Nt+2*Yo),c=new Float32Array(d),r=new Float32Array(d),f=new Float32Array(d),p=new Float32Array(d),y=Nt+2*Yo,m=new Float32Array($r);function v(x,w,b,z,T,S,L,A,g){for(let k=S;k<=L;k++){const M=k*y;for(let R=A;R<=g;R++){const _=R*y+k+Yo;let I=0,C=0;for(let U=0;U<Sa.length;U++){const G=Sa[U],N=M+R+U;I+=x[N]*G,C+=w[N]*G}T?b[R*Nt+k]=I/Rn(.001,C):(b[_]=I,z[_]=C)}}}const u=[];for(const x of[-1,1]){const w=new Set,b=[],z=[];for(let T=0;T<e.length;T+=3){const S=e[T];if(!(s.getX(S)*x<-.012||s.getX(S)*x>.202||s.getY(S)<.345||s.getY(S)>.538||s.getZ(S)<.744))for(let L=T;L<T+3;L++)w.add(e[L]),b.push(e[L]*3)}for(const T of w){const S=x*s.getX(T),L=s.getY(T),A=n.getX(T)<0?rn(.003,.016,n.getY(T)):1,g=rn(.016,.047,S)*rn(.166,.128,S)*rn(.374,.41,L)*rn(.479,.444,L)*rn(.787,.848,s.getZ(T));g*A>0&&z.push({k:T*3,influence:g*A})}u.push({side:x,ids:Int32Array.from(w,T=>3*T),tri:Int32Array.from(b),move:z})}return x=>{const w=x.m.elements,b=i.copy(x.m).invert().elements;for(const{side:z,ids:T,tri:S,move:L}of u){for(const R of T){const _=a[R],I=a[R+1],C=a[R+2];l[R]=z*(b[0]*_+b[4]*I+b[8]*C+b[12])/Aa,l[R+1]=(b[1]*_+b[5]*I+b[9]*C+b[13]-Xr)/Aa,l[R+2]=b[2]*_+b[6]*I+b[10]*C+b[14]}c.fill(0),r.fill(0),h.fill(0);for(let R=0;R<S.length;R+=3){const _=S[R],I=S[R+1],C=S[R+2],U=l[_],G=l[_+1],N=l[I]-U,D=l[I+1]-G,Z=l[C]-U,Q=l[C+1]-G,B=z*(N*Q-Z*D);B<=0||(h[_/3]+=B,h[I/3]+=B,h[C/3]+=B)}for(const R of T){const _=l[R],I=l[R+1],C=l[R+2],U=an(_),G=an(I),N=_-U,D=I-G;if(U<0||G<0||U>=Nt-1||G>=Nt-1)continue;const Z=h[R/3],Q=U+G*y+Yo,B=Z*(1-N),X=Z*N,K=B*(1-D),te=X*(1-D),J=B*D,$=X*D;c[Q]+=K*C,r[Q]+=K,c[Q+1]+=te*C,r[Q+1]+=te,c[Q+y]+=J*C,r[Q+y]+=J,c[Q+y+1]+=$*C,r[Q+y+1]+=$}let A=Nt,g=0,k=Nt,M=0;for(const{k:R}of L){const _=an(l[R]),I=an(l[R+1]);_<0||I<0||_>=Nt-1||I>=Nt-1||(A=ss(A,_),g=Rn(g,_+1),k=ss(k,I),M=Rn(M,I+1))}v(c,r,f,p,!1,Rn(0,k-Yo),ss(Nt-1,M+Yo),A,g),v(f,p,m,null,!0,A,g,k,M);for(const{k:R,influence:_}of L){const I=l[R],C=l[R+1],U=an(I),G=an(C),N=I-U,D=C-G,Z=U+G*Nt;if(U<0||G<0||U>=Nt-1||G>=Nt-1)continue;const Q=(m[Z]*(1-N)+m[Z+1]*N)*(1-D)+(m[Z+Nt]*(1-N)+m[Z+Nt+1]*N)*D,B=.96*_*(Q-l[R+2]);a[R]+=w[8]*B,a[R+1]+=w[9]*B,a[R+2]+=w[10]*B}}}}const{abs:Ra,exp:fi,max:jn,min:Bs,sign:Kr}=Math,Et=(o,t)=>fi(-((o/t)**2));function kt(o,t,s){const n=Bs(1,jn(0,(s-o)/(t-o)));return n*n*(3-2*n)}function Zr(o){const t=o.face={left:0,right:0,scent:0,reach:0,lift:0};let s=-1;return function(a,e){const{motion:i,contact:l}=o,h=l?.rest,d=h?kt(.601,.818,h.z)*kt(.241,.311,h.y)*kt(.546,.403,h.y)*(l.pressure??1):0,c=h?2*kt(-.064,.064,h.x)-1:0,r=jn(i.inspect,e)*(1-o.sleep);r>.13&&s<0&&(s=o.time),r<.035&&(s=-1);const f=s<0?-2:o.time-s,p=r*(Et(f-.179,.088)+.87*Et(f-.477,.105)+.43*Et(f-.974,.143)),y=o.hunt?.41+.41*o.hunt.wind+.32*o.hunt.stroke:0,m=jn(y,o.attention*.37+.58*o.alert,.69*r+.36*p),v=o.pleasure*(1-o.annoy),u=.29*kt(.05,.38,o.lick)*kt(.88,.52,o.lick)+.35*v+.55*o.nudge+.42*o.chin+.22*o.blink*(1-o.sleep),x=(w,b,z)=>{t[w]+=(b-t[w])*(1-fi(-z*a))};x("left",d*(1-c)*.5,d?19:9),x("right",d*(1+c)*.5,d?19:9),x("scent",p,24),x("reach",Bs(1,m)*(1-o.annoy)*(1-o.sleep),m>t.reach?16:6),x("lift",Bs(1,u),11)}}function Qr(o){const{position:t,bindPoint:s,coatSite:n}=o.attributes,a=[];for(let i=0;i<s.count;i++){const l=s.getX(i),h=s.getY(i),d=s.getZ(i),c=Ra(l);if(h<.268||h>.614||d<.655)continue;const f=(n.getX(i)<0?kt(.003,.022,Ra(n.getY(i))):1)*kt(.655,.792,d),p=1-.94*kt(.365,.44,h)*kt(.178,.117,c),y=f*p*Et(h-.397,.06)*Et(c-.125,.056),m=f*Et(h-.529-.05*c,.032)*Et(c-.089,.061),v=Et(h-.382,.013)*Et(c-.018,.014)*kt(.912,.949,d),u=f*p*kt(.001,.035,c)*Et(c-.053,.051)*Et(h-.355-.123*c,.036)*kt(.81,.916,d),x=f*Et(h-.337,.021)*Et(c-.05,.038)*kt(.814,.913,d),w=kt(.818,.924,d)*Et(h-.351-.061*c,.032),b=w*Et(c-.066,.033)*kt(.012,.055,c),z=w*Et(c-.048,.04)*kt(.002,.028,c),T=f*p*Et(c-.141,.063)*Et(h-.372,.046),S=f*kt(.268,.298,h)*kt(.347,.317,h)*kt(.809,.905,d),L=f*kt(.905,.969,d)*kt(.35,.376,h)*kt(.434,.397,h),A=f*Et(h-.474,.052)*Et(c-.171,.038);y+m+v+u+x+A+b+z+T+S+L<.001||a.push({k:3*i,side:Kr(l),tip:L,chin:S,corner:b,pad:z,masseter:T,cheek:y,brow:m,nose:v,muzzle:u,lip:x,temple:A})}const e=t.array;return(i,l)=>{const h=l.m.elements,d=i.face,c=i.attention??0,r=d.reach+.091*i.breath-.23*i.sleep,f=d.scent+.35*i.breath+.35*i.jaw;for(const{k:p,side:y,tip:m,chin:v,corner:u,pad:x,masseter:w,cheek:b,brow:z,nose:T,muzzle:S,lip:L,temple:A}of a){const g=y<0?d.left:d.right,k=i.blink*(.32+.53*i.pleasure+.15*(i.soften??0))+.42*g,M=d.lift+.23*k+.063*i.breath,R=jn(i.alert,c)*(.77+.23*y*i.gazeX)-.38*i.annoy-.23*i.gazeY,_=1-.74*jn(i.jaw,d.scent)-.61*r,I=.0048*M+.0068*g-9e-4*_+8e-4*y*(1-i.jaw),C=y*((-.0043*r+.004*M-.008*g)*S+.0034*i.jaw*L+(.0023*k-.014*g)*b+.00165*f*T-.0036*k*A+(.0017*_+.0028*M-.0048*g)*w+(.0016*_-.0022*r)*x),U=(.0073*M+.0061*g)*b+.0044*k*A+(.0048*R-.0055*k)*z+(.0067*M+.0023*r+.0033*g+.0026*i.jaw)*S+.0018*f*T+(.0038*M+.0022*g-.002*r)*L+I*u-.001*_*x-8e-4*m+.0047*v,G=(.0033*k+.0014*i.breath-.009*g)*b+(.009*r-.0038*M-.0032*g)*S+.0015*f*T+.0017*k*z-.0024*i.jaw*L+(.0014*_-.007*g)*w+.0012*_*x-.0035*u-.0061*m-.008*v;e[p]+=h[0]*C+h[4]*U+h[8]*G,e[p+1]+=h[1]*C+h[5]*U+h[9]*G,e[p+2]+=h[2]*C+h[6]*U+h[10]*G}}}const{PI:Dn,sin:Xo,cos:di,min:en,max:xo,abs:as,sqrt:Ln,atan2:Jr,hypot:ui,exp:Oo}=Math,pi=.248,mi=.022,gi=.104,xi=(o=0)=>.202+.146*o,ys=.119,yi=o=>.00307*(1-It(.14,.944,o)),zn=2*Dn,ec=.061,tc=.052,ls=di(ys),hs=Xo(ys);function It(o,t,s){const n=xo(0,en(1,(s-o)/(t-o)));return n*n*(3-2*n)}const ao=(o,t,s)=>o+(t-o)*s,fs=.8317,ia=.0758,ds=.4715;function qs(o,t){const s=xo(-.6,o.gazeY),n=xo(o.alert,o.attention??0),a=t<0?o.face?.left:o.face?.right,e=(o.lie??0)*(.073+.052*(1-n))*(1-(o.track??0)*.78),l=(1-n)*(1-(o.track??0))*(1-(o.walk??0))*(.073*(o.sit??0)+.119*(o.lie??0))*(1+.145*t),h=(o.lids??0)*(1-.87*n)*(1-.9*(o.track??0)),d=e+.082*(1-n)+.046*s+.025*t*o.gazeX+.132*(a??0),c=o.soften??0,r=xo(0,.39-d-(1-d)*c),f=d+en(l+h,r);return o.blink>.97?1:en(1,xo(0,f+(1-f)*o.blink*(1+.012*t)))}function wi(o,t,s,n=0){const a=xo(0,1-o*o),e=Oo(-((o+.857)**2)*54),i=It(.36,.018,t)*(.47-.53*n),l=It(.016,.29,t)*(1-It(.52,.86,t)),d=(.00808+58e-5*s-t*(.00447+22e-5*s)-57e-5*i-.00161*l)*o-.0014*a+96e-5*a*o-.00263*e*(1-t)*Ln(a)+48e-5*a*Xo(6.3*o+s),c=1-t*.27*as(o)**4,r=It(.41,.97,o),f=(.0306+.00501*i)*a**(.661-.105*r-.158*i)*(1-.083*o-.042*o*o-.03*e+.026*s+.035*r),p=Oo(-((o+.588)**2)*19),y=(.0256+.00197*i*(1-.66*r))*a**(.499+.192*t-.036*i*(1-.77*r))*(1+.082*o-.081*o*o-.135*e-.031*s-.065*p)+48e-5*a*Xo(6.7*o+.4*s),m=-n*a*(1-t)**1.42,v=d+.0038*m-y*(1-t**1.19)*c,u=d+.0067*m+f*(1-t**1.22)*c-.00417*l*a*o;return[v,u]}function La(o,t,s,n,a){const{side:e,ca:i,sa:l,bx:h,by:d,bz:c,f:r,roll:f}=o,p=l>=0,y=.0388*i-yi(t),m=wi(i,t,e,a)[p?1:0],v=Oo(-((i+.94)**2)*33),u=It(.015,.54,-l)*(1-.69*t),x=Oo(-(((i+.58)/.44)**2)),w=p?18e-5:25e-5*(1+Xo(8.7*i+.52*e))+u*(76e-5+57e-5*x),b=(53e-5+.00235*v+w)*(1-t),z=ao(y,h,r)-i*b*f,T=It(.72,1,t),S=(p?.00131:93e-5)*l*T*(1-f*f)*(1-r)**4,L=69e-5*l*v*f*f*T*(1-It(.84,1,t)),A=ao(m,d,r)-l*b*f+S+L,g=z*z+A*A,k=ui(z-y,A-m),M=Ln(xo(1e-6,.0515**2-g))+.0034*xo(0,1-g/.0398**2)**2,R=ao(.046+6e-4*i,c,r)+.002*l*(1-r),_=p?1:.64,C=.00149+.00244*It(0,.0046,k)+.00112*v,U=M+C-R,G=.5*(U+Ln(U*U+24e-6)),N=R+G*(1-It(.45,1,r)),D=It(-.5,.87,i),Z=.009+.0027*D+9e-4*Xo(5.7*i+e),Q=Oo(-(((k-Z)/.0056)**2)),B=_*(.0034*Oo(-(((k-.0046)/.0048)**2))-.00125*Q)*(p?1:.34+.36*D),X=p?(.0029+.0036*It(.03,.83,l))*(.38+.62*It(-1,-.23,i))*Xo(Dn*r):.0028*Xo(Dn*r),K=It(.02,.54,-l),te=y*y+m*m,J=Ln(.0515**2-te)+.0034*xo(0,1-te/.0398**2)**2+.00149+.00112*v,$=r*(1-.75*(1-r)**2),ie=ao(J,c,$),F=M+.00156-ie,j=ie+.5*(F+Ln(F*F+38e-7)),P=ao(M+C,j,It(0,.0036,k));let V=ao(M+C,N,It(0,.015,k));V=ao(V,P,K)+(1-It(.43,.92,r))*B*.51+X+62e-5*l*T*(1-f)*Oo(-k/.009)-(.00242+.00176*v)*f*f;const ee=Oo(-(((k-.0036)/.0049)**2)),le=Oo(-(((k-.012-.003*x)/.008)**2));V+=u*(1-f*f)*(.00197+.00154*x)*ee;const he=(.0012+.0027*x)*le*(1-It(.41,.86,r));V-=u*he*It(91e-5,.0062,V-M),f===1&&(V=ao(V,M+48e-5,T)),s[n]=e*(ia+ls*z+hs*V),s[n+1]=ds+A,s[n+2]=fs-.0018*e+ls*V-hs*z}function oc(o){const t=o.attributes.position,s=t.count,n=Array.from(t.array);let a=o.index.array;const e=[],i=[],l=[],h=new Map,d=[];for(let p=0;p<s;p++){const y=[t.getX(p),t.getY(p),t.getZ(p)].map(m=>Math.round(m*1e5)).join();h.has(y)||h.set(y,p),d[p]=h.get(y)}for(const p of[-1,1]){const y=[];for(let A=0;A<s;A++){const g=t.getX(A)*p-ia,k=t.getZ(A)-fs+.0018*p,M=ls*g-hs*k,R=t.getY(A)-ds,_=hs*g+ls*k,I=M/ec,C=(R-M*.111)/tc;y.push({x:M,y:R,z:_,u:I,v:C,a:(Jr(C,I)+zn)%zn,inside:I*I+C*C<1&&t.getZ(A)>.756})}const m=[],v=new Map,u=(A,g)=>{const k=d[A],M=d[g];v.delete(M*s+k)||v.set(k*s+M,k)};for(let A=0;A<a.length;A+=3){const g=a[A],k=a[A+1],M=a[A+2];if(g>=s||k>=s||M>=s||!(y[g].inside||y[k].inside||y[M].inside)){m.push(g,k,M);continue}u(g,k),u(k,M),u(M,g)}const x=Array.from(v.values()).sort((A,g)=>y[A].a-y[g].a);if(x.length<12||new Set(x).size!==x.length)throw Error("Unexpected orbital boundary");l.push(...x);const b=Array.from({length:168},(A,g)=>zn*g/168).filter(A=>x.every(g=>as(A-y[g].a)>.006||A===0||A===Dn));b.push(...x.map(A=>y[A].a));for(const A of[...b])A>0&&A!==Dn&&!b.some(g=>as(g-(zn-A))<1e-8)&&b.push(zn-A);b.sort((A,g)=>A-g);const z=4,T=21+z,S=[];for(const A of b){let g=x.findIndex(X=>y[X].a>=A);g<0&&(g=0);const k=x[(g+x.length-1)%x.length],M=x[g],R=y[k],_=y[M],I=di(A),C=Xo(A),U=R.u*C-R.v*I,G=_.u*C-_.v*I,N=xo(0,en(1,U/(U-G))),D=ao(R.x,_.x,N),Z=ao(R.y,_.y,N),Q=ao(R.z,_.z,N),B=[];for(let X=0;X<T;X++){const K=xo(0,X-z)/(T-z),te=.44*K+.56*K*K,J=xo(0,1-X/z),$={side:p,ca:I,sa:C,bx:D,by:Z,bz:Q,f:te,roll:J},ie=n.length/3;La($,0,n,3*ie),e.push($),B.push(ie);const F=B[en(X,z)]*3,j=ui(n[ie*3]-n[F],n[ie*3+1]-n[F+1],n[ie*3+2]-n[F+2]);i.push(te-1-J,j+1e-4)}S.push(B)}const L=(A,g,k)=>p>0?m.push(A,g,k):m.push(A,k,g);for(let A=0;A<S.length;A++){const g=S[A],k=S[(A+1)%S.length];for(let M=0;M<T-1;M++)L(g[M],g[M+1],k[M]),L(g[M+1],k[M+1],k[M])}for(let A=0;A<x.length;A++){const g=x[A],k=x[(A+1)%x.length],M=b.indexOf(y[g].a),_=(b.indexOf(y[k].a)-M+S.length)%S.length,I=T-1;for(let C=0;C<_;C++){const U=S[(M+C)%S.length],G=S[(M+C+1)%S.length];L(U[I],C<_/2?g:k,G[I]),C===Math.ceil(_/2)-1&&L(g,k,G[I])}}a=m}for(const[p,y]of Object.entries(o.attributes)){const m=y.itemSize,v=new Float32Array(n.length/3*m);v.set(p==="position"?n:y.array),o.setAttribute(p,new Ut(v,m))}o.setIndex(a),o.computeVertexNormals();let c,r;const f=[-1,0,1].map(p=>Array.from({length:17},(y,m)=>{const v=new Float32Array(e.length*3);for(let u=0;u<e.length;u++)La(e[u],m/16,v,3*u,p);return v}));return{start:s,paint:p=>{p.set(i,2*s);for(const y of l)p[2*y+1]=.035},pose(p,y){const m=o.attributes.position.array,v=y.m.elements;for(let u of[-1,1]){const x=qs(p,u)*16,w=en(15,Math.floor(x)),b=x-w,z=en(1,as(p.gazeY)),T=p.gazeY<0?0:2,S=f[1][w],L=f[1][w+1],A=f[T][w],g=f[T][w+1],k=M=>ao(ao(S[M],L[M],b),ao(A[M],g[M],b),z);for(let M=0;M<e.length;M++){if(e[M].side!==u)continue;const R=M*3,_=R+3*s,I=k(R),C=k(R+1),U=k(R+2);m[_]=v[0]*I+v[4]*C+v[8]*U+v[12],m[_+1]=v[1]*I+v[5]*C+v[9]*U+v[13],m[_+2]=v[2]*I+v[6]*C+v[10]*U+v[14]}}c??=Qr(o),c(p,y),r??=Wr(o),r(y)}}}const{abs:No,min:Fn,max:Tt}=Math;function O(o,t,s){const n=Tt(0,Fn(1,(s-o)/(t-o)));return n*n*(3-2*n)}const Go=(o,t,s)=>o+(t-o)*s;function nc(o){const[,t,s,n]=o.bones,a=t.pos,e=s.pos,i=n.pos.clone(),l=n.m.elements;i.x+=l[8]*.068,i.z+=l[10]*.068;function h(r,f,p,y){const m=f.x-r.x,v=f.z-r.z,u=1/Tt(1e-4,m*m+v*v);return(x,w)=>{const b=x-r.x,z=w-r.z,T=Tt(0,Fn(1,(b*m+z*v)*u)),S=(b-m*T)**2+(z-v*T)**2,L=Tt(0,1-S/(p*p));return-.763+(Go(r.y,f.y,T)+y+.763)*L}}const d=h(e,i,.172,.139);if(!o.fore)return d;const c=h(a,e,.19,.152);return(r,f)=>Tt(c(r,f),d(r,f))}function _a(o){const[t,,s]=o.bones;return O(.448,.216,t.pos.y-s.pos.y)*O(-.412,-.654,s.pos.y)}function Ea(o){return O(.187,.068,No(o.x))*O(-.539,-.424,o.y)}function sc(o,t){const{position:s,bindPoint:n,coatSite:a}=o.attributes,e=s.array,i=[],l=[],h=[],d=[],c=[[],[]],r=[[],[]],f=[[],[]],p=[],y=[],m=[[],[]];for(let u=0;u<s.count;u++){const x=n.getX(u),w=n.getY(u),b=n.getZ(u),z=x>0?1:-1,T=3*u,S=No(x),L=O(-.491,-.584,w)*O(.419,.542,b);L&&y.push({k:T,pad:L});const A=O(.059,-.092,w)*O(-.586,-.498,w)*O(.253,.382,b)*O(.009,.086,S);if(A){const fe=(.083-w)/.618,de=.47-.031*O(.083,-.22,w)+.049*O(-.22,-.535,w),xe=b-de,ve=2*(.51-Math.sqrt((.5-fe)**2+.01));f[z>0?1:0].push({k:T,arm:A,u:fe,progress:fe+.234*(1-fe)**2,rounded:ve,depth:xe,lateral:x-z*.138})}const g=O(.143,-.093,w)*O(-.318,-.215,w)*O(.303,.517,b)*O(.744,.601,b),k=O(.027,-.14,w)*O(-.312,-.217,w)*O(.082,.241,b)*O(.489,.394,b)*O(.124,.035,S),M=O(.142,-.011,w)*O(-.336,-.226,w)*O(-.041,.146,b)*O(.452,.318,b)*O(.004,.074,S);g+M+k>0&&p.push({k:T,side:z,z:b,keel:g,underarm:M,armpit:k,sag:O(.103,.007,S),center:O(.198,.018,S)});const R=O(-.05,.119,w)*O(.445,.334,w)*O(.096,.236,b)*O(.57,.41,b)*O(.013,.103,S);R&&c[z>0?1:0].push({k:T,blade:R,dorsal:O(.12,.324,w),offset:b-.46+.42*w});const _=O(.241,.376,b)*O(.792,.68,b)*O(.248,.115,w)*O(-.583,-.478,w);if(_){const fe=O(.083,.24,S),de=O(-.026,-.233,w)*O(-.5,-.295,w)*O(.024,.098,S),xe=O(-.272,-.395,w)*O(-.554,-.449,w)*O(.017,.076,S),ve=O(-.091,-.244,w)*O(-.432,-.277,w)*O(.431,.537,b)*O(.026,.104,S),ae=O(.12,.018,No(b-.371-.15*w))*O(.182,.031,w)*O(-.323,-.194,w)*fe,pe=O(.34,.547,b),ge=O(.025,.123,S)*O(.209,.064,w)*O(-.237,-.11,w),Ae=O(.507,.616,b)*O(.231,.057,w)*O(-.326,-.167,w),Me=Ae*O(.107,.003,No(S-.142-.458*w)),Pe=Ae*O(.109,.005,No(S-.202-.148*w)),Ce=fe*O(.454,.556,b)*O(.171,.01,w)*O(-.399,-.135,w),je=Ae*O(.139,.018,S),ue=pe*O(.238,-.081,w)*O(-.254,-.137,w)*O(.228,.042,S),ne=pe*O(.014,.11,w)*O(.243,.145,w)*O(.218,.071,S);m[z>0?1:0].push({k:T,sleeve:_,outer:fe,elbow:de,tendon:xe,extensor:ve,seam:ae,bib:ue,throat:ne,shoulder:ge,furrow:Me,shoulderCap:Pe,outerArm:Ce,breast:je,front:pe})}const I=O(.16,-.097,w)*O(-.449,-.292,w)*O(-.472,-.306,b)*O(.663,.495,b);if(I){const fe=O(-.26,.417,b),de=O(.008,.114,S),xe=O(.092,.032,S)*O(.088,-.092,b),ve=O(.12,.201,S),ae=O(-.28,-.188,w)*O(.024,-.104,w);r[z>0?1:0].push({k:T,y:w,z:b,forward:fe,center:de,medial:xe,flank:ve,belly:ae,compress:I})}const C=O(-.173,.026,w)*O(.296,.135,w)*O(.36,.655,b),U=O(.193,.396,w)*O(.543,.367,w)*O(-.126,.589,b)*O(.742,.566,b),G=O(-.067,-.195,w)*O(-.272,-.213,w)*O(.029,-.139,b)*O(-.263,-.167,b);if(C+U+G>0&&d.push({k:T,tuck:C,scruff:U,groin:G}),w<-.375&&w>-.656&&b<-.27&&b>-.55){const fe=O(-.375,-.449,w)*O(-.619,-.548,w-.174*(b+.405)),de=Tt(0,Fn(1,(-.438-w)/.227)),xe=b+.466-.052*de*de;l.push({k:T,side:z,blend:fe,u:de,depth:xe})}if(w<-.464||w>.325||b>.727||b<-.555)continue;const N=O(.325,.224,w)*O(-.555,-.455,b)*O(.727,.59,b)*(1-a.getX(u)),D=N*O(-.072,.147,w)*O(.149,-.266,b),Z=N*O(-.051,.133,w)*O(-.447,-.232,b)*O(.13,-.154,b),B=O(.047,.138,w)*O(-.495,-.31,b)*(.048*O(.051,.301,w)*O(.149,-.224,b)-.59*(.158*D+.055*Z)),X=O(.079,.256,w)*O(-.466,-.276,b)*O(.067,-.144,b),K=N*O(.003,.022,S)*O(.105,.071,S)*O(-.325,-.218,w)*O(-.075,-.168,w)*O(-.175,-.291,b),te=N*O(-.299,-.435,b)*O(.134,-.06,w)*O(-.257,-.125,w),J=N*O(-.21,-.436,b)*O(.127,-.115,w)*O(-.394,-.226,w),$=N*O(-.297,-.103,w)*O(.199,.05,w)*O(.045,-.209,b),ie=N*O(.15,-.133,b)*O(-.432,-.252,b)*O(-.235,-.046,w)*O(.239,.14,w),F=O(.045,.174,S),j=O(-.453,-.365,w)*O(.235,.031,w)*O(-.064,-.234,b)*O(.011,.082,S+O(-.19,-.279,w)*.07);if(j>0){const fe=O(-.192,-.443,w),de=O(.037,-.21,w)*(1-fe),xe=F*O(.12,-.061,w)*O(-.419,-.248,w)*O(-.49,-.302,b)*O(-.115,-.255,b);h.push({k:T,side:z,x,y:w,z:b,leg:j*(1-a.getX(u)),shin:fe,knee:de,glute:xe})}const P=N*O(.015,-.098,w)*O(-.34,-.208,w),V=P*O(.184,.335,b),ee=O(.141,-.044,w)*O(-.193,-.105,w)*O(.354,.489,b)*O(.768,.61,b),le=O(.021,-.098,w)*O(-.319,-.184,w)*O(.22,.414,b)*O(.648,.559,b)*O(.027,.144,S),he=P*O(.186,.012,b),oe=N*O(.041,.225,w)*O(.04,-.284,b),me=O(-.239,-.506,b),ce=N*O(-.303,-.223,w)*O(.091,-.114,w)*O(-.322,-.133,b)*O(.213,.045,b)*O(.133,.202,S),H=N*O(.153,.01,w)*O(-.365,-.217,w)*O(-.56,-.329,b)*O(.143,-.024,b)*O(.01,.07,S),re=N*O(.079,-.07,w)*O(-.25,-.168,w)*O(.097,.253,b)*O(.493,.315,b)*O(.062,.147,S),se=N*O(.114,-.066,w)*O(-.233,-.156,w)*O(.319,.492,b)*O(.741,.618,b)*O(.042,.147,S),W=N*O(.115,-.036,w)*O(-.252,-.089,w)*O(.437,.633,b);D+J+$+he+V+ee+le+ie+K+te+Z+oe+ce+W+H+re+se>0&&i.push({k:T,side:z,outer:F,ridge:B,curve:X,crest:D,roll:$,flank:he,bib:ee,hollow:le,breast:V,seat:J,barrel:ie,medial:K,rump:te,loin:Z,cap:oe,fold:ce,apron:W,slope:me,shelf:se,axilla:re,waist:H,bindZ:b})}function v(u){const x=O(.14,.99,u.stretch);if(x)for(const{k:_,tuck:I,scruff:C,groin:U}of d)e[_+1]+=x*(.107*I+.091*C+.064*U),e[_+2]-=x*(.127*C-.025*I);const w=O(.014,.42,u.crouch)*O(.63,.079,u.stretch+u.lie),b=O(.435,.011,u.lie+u.stretch+u.motion.waking)*(1-w);if(u.walk>.001||b)for(let _=0;_<2;_++){const{foot:I,bones:C,side:U}=t[2*_],G=2*O(-.34,.35,I.pos.z-C[0].pos.z-.067)-1,N=O(.109,.008,I.pos.y-I.p.y),D=b*(.48+.23*U*u.motion.weight);for(const{k:Z,blade:Q,dorsal:B,offset:X}of c[_]){const K=O(.16,.009,No(X+.059*G)),te=Q*u.walk;e[Z]+=U*Q*(u.walk*(.008+.012*N)+D*.018)*K,e[Z+1]+=B*(te*((.012+.023*N)*K-.009*(1-N))+Q*D*.017*K),e[Z+2]-=te*B*G*.019}}const z=Tt(u.walk,O(.23,1.22,u.motion.gait)*O(.39,.073,u.sit+u.lie+u.stretch));if(z>.001)for(let _=0;_<2;_++){const I=t[2*_].bones[1].pos,C=t[2*_+1].bones[1].pos,U=O(.896,.302,I.z-C.z),G=O(.465,.215,I.z),N=O(-.167,-.04,C.y)*O(-.412,-.212,C.z);for(const{k:D,y:Z,z:Q,forward:B,center:X,medial:K,flank:te,belly:J,compress:$}of r[_]){const ie=z*$*Tt(K,.87*U,.94*N*(1-B),.89*G*B),F=Go(-.113,Go(C.z+.28,I.z-.439,B),1-K),j=Go(.023,Go(C.y+.199,I.y+.22,B),1-K);e[D]+=(_?1:-1)*ie*X*(.029+.013*K-.012*te+.036*B*(1-te)),e[D+1]+=ie*(Z+.025+.51*j+.043*J*(1-te)-e[D+1]),e[D+2]+=ie*(Q+F*.61-e[D+2])}}const T=O(.145,.264,t[2].bones[2].pos.x-t[0].bones[2].pos.x);if(b)for(let _=0;_<2;_++){const{bones:I,foot:C,side:U}=t[2*_],G=O(.115,.009,C.pos.y-C.p.y),N=O(.003,.033,U*(I[1].pos.x-I[2].pos.x)),D=O(.021,.125,(I[0].pos.z+I[2].pos.z)*.5-I[1].pos.z),Z=2*O(-.231,.242,C.pos.z-I[0].pos.z-.068)-1,Q=O(.079,.814,u.sit),B=(1-z)*T,X=Z*z,K=U*u.motion.weight,te=1-G;for(const{k:J,sleeve:$,outer:ie,elbow:F,tendon:j,extensor:P,seam:V,bib:ee,throat:le,shoulder:he,furrow:oe,shoulderCap:me,outerArm:ce,breast:H,front:re}of m[_]){const se=$*b;e[J]+=U*se*(-B*(.011+.011*N*G+.013*ie)*F+.004*T*j-.026*V-.006*ie*he-(.017-.004*K)*ce),e[J+1]+=se*(-ee*(.005+.003*Q)+.014*H+he*(.021*te+.012*Z-.011*G)),e[J+2]+=se*(me*(.013+.025*X+.021*te)-(.032-.008*te)*oe-.021*H),e[J+2]+=se*(-.014*ee-.006*le+.018*j*(1-re)+.021*P*D)}}const S=Tt(w,.76*O(.06,.5,u.motion.waking)),L=O(.08,.65,u.stretch);if(S||L)for(let _=0;_<2;_++){const I=t[2*_].bones,C=I[0].pos,U=I[1].pos,G=I[2].pos,N=G.x-C.x,D=G.y-C.y,Z=G.z-C.z,Q=Tt(.001,Math.hypot(D,Z)),B=Tt(S,.398*L*O(.026,.195,Z))*O(.659,.428,Q);if(B<=0)continue;const X=t[2*_].side*.068*O(.304,.09,U.z);for(const{k:K,arm:te,u:J,progress:$,rounded:ie,depth:F,lateral:j}of f[_]){const P=te*B,V=C.x+N*J+(U.x-C.x-.5*N+X)*ie+j,ee=C.z+Z*$+(U.z-C.z-.5*Z)*ie-1.19*F*D/Q,le=C.y+D*$+(U.y-C.y-.5*D)*ie+1.19*F*Z/Q;e[K]+=P*(V-e[K]),e[K+1]+=P*(le-e[K+1]),e[K+2]+=P*(ee-e[K+2])}}const A=O(.298,.576,t[2].foot.pos.x-t[0].foot.pos.x),g=Tt(Ea(t[0].bones[2].pos),Ea(t[2].bones[2].pos)),k=O(.012,-.149,Fn(-t[0].foot.pos.x,t[2].foot.pos.x)),M=(.26+.74*A)*(1-g)*(1-k),R=Tt(k,O(.326,.118,Fn(t[0].bones[1].pos.z,t[2].bones[1].pos.z)));if(w||u.sit)for(const{k:_,side:I,z:C,keel:U,underarm:G,armpit:N,sag:D,center:Z}of p){const Q=t[I>0?2:0].bones[1].pos,B=O(.55,.403,Q.z)*O(.13,.89,u.sit);e[_]-=I*G*w*.007;const X=.031+(.061-.108*D)*M-(.054+.076*A-.082*g)*Z,K=.027*Z+A*(.041*Z-.021)-.036*M*(1-D);e[_+1]+=w*(.023*G+.068*N*R+X*U),e[_+2]+=w*(K*U+G*(C*Tt(.31,Q.z/.479)-e[_+2])),e[_+2]+=G*B*(Q.z-.228-.039*b+.433*C-e[_+2])}}return u=>{v(u);const x=u.sit+u.lie,w=O(.013,.62,u.motion.waking);if(x+w<.001)return;const b=w*O(.22,.607,u.motion.reach),z=O(.14,.98,x),T=O(.15,.97,u.lie),S=T*O(.84,.998,u.sleep);if(S)for(const{k:R,pad:_}of y)e[R+1]-=.0012*S*_*O(-.69,-.62,e[R+1])*O(.158,.079,No(e[R]));const L=O(.59,.996,x),A=L*O(.11,.88,u.sit),g=A&&[A*_a(t[1]),A*_a(t[3])];for(const{k:R,side:_,x:I,y:C,z:U,leg:G,shin:N,knee:D,glute:Z}of h){const[Q,B,X]=t[_>0?3:1].bones,K=G*z,te=Q.pos,J=B.pos,$=X.pos,ie=U+.3+.167*N,F=I-_*.143,j=A*D*O(-.198,-.32,U),P=j*Tt(0,J.z-$.z-.221),V=te.x*(1-N-D)+J.x*D-_*.035*j+$.x*N+F+.009*_*Z,ee=te.y+.662*C+.064+.051*D+.159*ie,le=te.z*(1-D-N)+J.z*D-P+$.z*N+ie-(.084+.053*T)*D;e[R]+=K*(V-e[R]),e[R+1]+=K*(Go(ee,$.y+.88*(C+.439),N)-e[R+1]),e[R+2]+=K*(le-e[R+2])}for(const{k:R,side:_,blend:I,u:C,depth:U}of l){const[,,G,N]=t[_>0?3:1].bones,D=G.pos,Z=N.pos,Q=z*I,B=Go(D.y,Z.y,C)+U*1.08-.008,X=Go(D.z,Z.z,C);e[R+1]+=(B-e[R+1])*Q,e[R+2]+=(X-e[R+2])*Q}const k=t.map(nc),M=w*O(.132,.355,x)*O(.94,.651,x);for(const{k:R,side:_,outer:I,ridge:C,curve:U,crest:G,roll:N,flank:D,bib:Z,hollow:Q,breast:B,seat:X,barrel:K,medial:te,rump:J,loin:$,cap:ie,fold:F,apron:j,slope:P,shelf:V,axilla:ee,waist:le,bindZ:he}of i){const oe=e[R],me=e[R+1],ce=e[R+2],H=_===1?2:0,re=t[H+1].bones[1].pos,se=O(-.082,.073,ce-re.z-.56*(me-re.y)),W=D*I*z*se*O(.247,.082,ce-re.z),fe=z&&D?Tt(k[1](oe,ce),k[3](oe,ce)):0,de=(T||w)&&B?Tt(k[0](oe,ce),k[2](oe,ce)):0,xe=X*L,ve=t[H+1].bones[2].pos,ae=O(.045,-.079,ce-ve.z);e[R]+=_*(I*N*z*.031-.018*W+.027*I*xe+.023*K*I*z),e[R]+=z*te*(_*(.049-.012*T)+.014*u.motion.settle-e[R]),e[R+1]+=.044*W+(.158*z-.031*T)*G-.02*N*L*I-xe*(.043+.223*ae),e[R+1]+=A*C,e[R+2]-=A*U*.054,e[R+1]+=$*(.055*z-.035*T)-L*J*ae*(.145-.061*T),e[R+1]+=ie*(.012*z-.012*T-(.048*z+.057*T)*P),e[R+2]-=ie*.024*z*(1-P);const pe=F*L*(.85+.15*u.motion.settle*_);e[R]+=_*pe*(.038+.042*T),e[R+1]-=pe*(.074+.083*T);const ge=le*M;e[R+2]+=ge*(he+.061-e[R+2]),e[R+1]+=ge*O(-.277,-.427,he)*.43*(n.array[R+1]+t[H+1].bones[0].pos.y-e[R+1]);const{ahead:Ae=0,lift:Me=0,release:Pe=0}=t[H].knead,Ce=Tt(Me,Pe);e[R+2]+=.65*(T+Ce*.22)*ee*(he+.043+.114*Ae-e[R+2]);const je=t[H^2].knead.lift||0,ue=Tt(Me,je*(1-I));e[R+1]+=ue*.063*j+.034*Me*V,e[R]-=.009*_*Me*V;const ne=T*j*I;e[R]-=_*ne*.023,e[R+2]-=ne*.024,e[R+1]-=T*(Z*(.144-.08*u.sleep-.018*I)-(.022+.019*u.sleep)*Q),e[R+1]+=.044*ne+.047*b*Z+.048*Ae*V;const Ze=de+.014*w+.032*ne+(.048*Ae+.052*Me)*V;if(e[R+1]+=z*D*Tt(0,fe+.012*T-e[R+1])+Tt(T,w)*B*Tt(0,Ze-e[R+1]),e[R+1]-=.038*T*D*O(-.155,.02,ce)*O(.255,.013,ce),e[R+1]+=.072*J*z*(1-L),e[R]+=_*.062*T*(1-T)*te*O(-.181,-.262,n.array[R+1]),e[R+2]+=.018*W-.037*N*L-.04*xe,A&&he<.062){const Ee=e[R+1]-ve.y,qe=e[R+2]-ve.z,Ve=_*(e[R]-ve.x),Je=1-a.getX(R/3),_e=A*Je*O(.062,-.128,he)*O(.052,.194,Ve),Te=O(-.177,.187,qe),De=_e*O(.079,.275,Ee)*O(.628,.332,Ee);e[R+2]+=De*Te*.342*(re.z-ve.z);const $e=_e*O(-.087,.115,Ee)*O(.446,.124,Ee);e[R]-=_*$e*(.019+.061*Te),e[R+1]-=$e*(.114-.045*Te);const Ne=g[H/2]*Je*O(.021,-.154,he),et=Ne*O(.15,.21,No(n.array[R]))*O(-.449,-.365,he)*O(.021,.099,Ve)*O(.389,.111,Ee)*O(-.062,.068,Ee),ft=O(.272,.05,qe);e[R]+=_*et*(.021-.046*O(.092,.154,Ve)),e[R+1]-=et*(.029+.151*ft),e[R+2]+=et*(.033-.065*ft);const Xe=Ne*O(.077,.135,Ve)*O(.132,.265,Ee)*O(.547,.365,Ee)*O(.193,.039,No(e[R+2]-re.z));e[R]+=_*Xe*.023,e[R+2]+=Xe*.026}}}}const{abs:ac,min:ic,max:Nn,sqrt:Us}=Math;function Ro(o,t,s){const n=ic(1,Nn(0,(s-o)/(t-o)));return n*n*(3-2*n)}function Wn(o,t,s){const n=ac(o),e=.101*(Ro(.143,-.051,s)*Ro(-.363,-.163,s)*Ro(.151,.254,n))*Ro(.016,.233,t)*Ro(.815,.349,t),i=Ro(-.739,-.623,s)*Ro(-.296,-.443,s)*Ro(.262,.075,n),l=.885*Nn(0,t),h=Nn(0,.927*(s+.674)),d=.5*(l+h-Us((l-h)*(l-h)+.018*l*h));return e-i*d*Ro(.834,.387,t)}function rc(o,t){const{position:s,normal:n,bindPoint:a,coatSite:e}=o.attributes,i=s.array,l=n.array,h=[];for(let d=0;d<s.count;d++)a.getZ(d)<.298&&e.getY(d)<.417&&h.push(d);return(d,c,r)=>{const f=Ro(.634,.997,d.sit);if(!f)return;const p=t.bones;let y=p[7].pos,m=y.x,v=y.y,u=y.z;for(let w=6;w>=0;w--){const{pos:b,m:z}=p[w],T=b.x-m,S=b.y-v,L=b.z-u;m=b.x,v=b.y,u=b.z;const A=S+f*(.014/18-S),g=T*T+L*L,k=Us(Nn(0,1+(S*S-A*A)/Nn(g,1e-10)));b.set(y.x+k*T,y.y+A,y.z+k*L),z.elements[12]+=b.x-m,z.elements[13]+=b.y-v,z.elements[14]+=b.z-u,y=b}if(!c)return;const x=.001;for(let w=0;w<h.length;w++){const b=h[w],z=b*3,T=b*4,S=i[z],L=i[z+1]+.711,A=i[z+2];if(A>=.143||A<=-.739||L>=.834||L<=0)continue;const g=Wn(S,L,A);if(!g)continue;const k=f*(Wn(S+x,L,A)-g)/x,M=1+f*(Wn(S,L+x,A)-g)/x,R=f*(Wn(S,L,A+x)-g)/x;c[T+1]=i[z+1]+=f*g;const _=T+2*r;c[_+1]=k*c[_]+M*c[_+1]+R*c[_+2];const I=l[z+1]/M,C=l[z]-k*I,U=l[z+2]-R*I,G=1/Us(C*C+I*I+U*U+1e-20);c[T+r]=l[z]=C*G,c[T+r+1]=l[z+1]=I*G,c[T+r+2]=l[z+2]=U*G}}}function cc(o,t){const{position:s,bindPoint:n,coatSite:a}=o.attributes,e=s.array,i=[[],[]],l=[],{min:h,max:d,abs:c,exp:r}=Math;function f(y,m,v){const u=h(1,d(0,(v-y)/(m-y)));return u*u*(3-2*u)}const p=(y,m)=>r(-(y*y)/(m*m));for(let y=0;y<s.count;y++){const m=n.getX(y),v=n.getY(y),u=n.getZ(y),x=c(m),w=f(-.415,-.266,u)*f(.022,-.117,u)*f(.063,.226,v);w&&l.push({k:3*y+1,drop:w*(.037*p(x-.153,.068)-.022*p(x,.117))});const b=f(.065,-.047,u)*f(.206,.078,v)*f(-.598,-.53,v)*(1-a.getX(y));if(!b)continue;const z=f(.103,.21,x),T=f(.172,.049,x),S=p(u+.038,.166)*p(v+.197,.117)*T,L=p(u+.286-.164*v,.143)*p(v+.08,.203)*z,A=p(u+.087-.062*v,.11)*p(v+.019,.205)*z,g=p(u+.179,.142)*p(v+.218,.119)*f(.025,.129,x),k=p(v+.341,.086)*f(-.455,-.284,u),M=p(v+.211,.134)*f(-.314,-.454,u)*f(.081,.14,x),R=p(v+.337,.067)*f(-.39,-.476,u),_=p(v+.427,.067)*f(-.413,-.528,u),I=p(v+.494,.066)*f(-.492,-.418,u),C=p(v+.494,.077)*(x-.143),U=1.34*m*p(m,.069)*f(.002,-.108,v)*f(-.342,-.186,v)*f(-.436,-.354,u)*f(-.116,-.229,u),G=z*p(u+.335,.152)*p(v+.196,.133)*(f(-.271,-.124,v)-.5),N=p(v+.252,.129)*p(u+.443,.082)*p(x-.113,.073)*f(.018,.079,x)*(x-.103),D=p(u+.441,.084)*p(x-.106,.091)*p(v+.214,.117)*(v+.217);i[m>0?1:0].push({k:3*y,limb:b,popliteal:D,crease:G,inward:N,inner:U,belly:S,muscle:L,fold:A,knee:g,shin:k,calf:M,tendon:R,heel:_,ankle:I,shaft:C})}return y=>{const m=f(.385,.941,y.sit),v=f(.46,.994,y.sit+y.lie),u=f(.267,.911,y.lie);if(u)for(const{k:x,drop:w}of l)e[x]-=u*w;for(let x=0;x<2;x++){const{side:w,bones:b}=t[x*2+1],[z,T,S,L]=b,A=f(.059,.246,S.pos.y-L.pos.y),g=f(.089,.004,L.pos.y-L.p.y),k=f(-.1,.219,T.pos.z-z.pos.z),M=z.pos.y-S.pos.y,R=f(.636,.43,M),_=f(.17,.497,M)*(1-v),I=f(.49,.363,M)*f(.267,.063,z.pos.z-S.pos.z)*(1-v),C=_+.54*m,U=u*.111,G=.84*R;for(const{k:N,limb:D,popliteal:Z,crease:Q,inward:B,inner:X,belly:K,muscle:te,fold:J,knee:$,shin:ie,calf:F,tendon:j,heel:P,ankle:V,shaft:ee}of i[x]){const le=D*_,he=D*A,oe=D*C,H=D*m*f(.095,.186,w*e[N])*f(-.61,-.443,e[N+1])*f(-.075,-.336,e[N+1])*f(-.306,-.047,e[N+2])*f(.2,-.053,e[N+2]);e[N]+=le*X+w*(.035*H+oe*(.005*(1+R)*te-.019*J+.009*$)+he*(G*B+.006*F-.075*ee)),e[N+1]+=.38*D*I*Z+.018*H+le*(.027*K-.023*$-.014*te)+he*(.012*ie+.006*P)+D*U*Q,e[N+2]+=le*((.041-.015*k)*$+.006*K-.008*ie)+.072*H+he*((.015+.006*k)*P-.005*F+.018*j+(.003+.004*g)*V)}}}}function ke(o,t,s){const n=Math.max(0,Math.min(1,(s-o)/(t-o)));return n*n*(3-2*n)}const Fa=o=>ke(.116,.01,o.pos.y-o.p.y);function lc(o,t){const{bindPoint:s,position:n}=o.attributes,a=n.array,e=[],i=[[],[]],l=[[],[]];for(let h=0;h<s.count;h++){const d=s.getX(h),c=s.getY(h),r=s.getZ(h),f=Math.abs(d),p=ke(.019,.312,r)*ke(.664,.391,r)*ke(.06,.315,c)*ke(.47,.369,c),m=ke(-.136,.217,c)*ke(.436,.201,c)*ke(.117,.431,r)*ke(.82,.596,r)*ke(.055,.221,f),v=ke(.569,.724,r)*ke(.846,.773,r)*ke(-.101,.019,c)*ke(.31,.149,c);p+m+v>.001&&e.push({k:3*h,back:p,capeSide:m,breast:v,side:d<0?-1:1});const u=ke(.014,.057,f)*ke(.156,.094,f)*ke(.321,.444,r)*ke(.618,.528,r)*ke(-.097,-.213,c)*ke(-.512,-.361,c),x=ke(-.035,.257,r)*ke(.893,.685,r)*ke(.406,.173,c)*ke(-.375,-.163,c);if(x||u){const A=ke(-.302,-.114,c)*ke(.214,.055,c),g=ke(.478,.661,r)*ke(.202,.008,f),k=f-.12-.206*c,M=ke(.46,.633,r)*ke(.124,.009,Math.abs(k))*A,R=ke(.328,.545,r)*ke(.085,.199,f)*A,_=ke(-.105,.126,c)*ke(.668,.475,r)*ke(.016,.153,f),I=r+.376*c-.454,C=ke(.194,.024,f),U=ke(.108,.221,f)*ke(.235,.456,r)*ke(.683,.568,r);l[d>0?1:0].push({k:3*h,slide:u,w:x,x:d,y:c,sternum:g,groove:M,deltoid:R,blade:_,rail:I,h:A,medial:C,lateral:U})}if(c>.11||c<-.478||r<.162||r>.732)continue;const w=ke(.091,.202,f),b=w*ke(.064,-.118,c)*ke(-.35,-.215,c)*ke(.216,.392,r)*ke(.674,.546,r),z=ke(-.072,-.215,c)*ke(-.435,-.254,c)*ke(.263,.398,r)*ke(.579,.469,r),T=ke(.026,.089,f)*ke(.166,.109,f)*ke(-.101,-.188,c)*ke(-.303,-.239,c)*ke(.198,.303,r)*ke(.405,.334,r),S=ke(.026,.089,f)*ke(.151,.112,f)*ke(-.101,-.188,c)*ke(-.303,-.239,c)*ke(.198,.303,r)*ke(.389,.337,r),L=ke(.05,-.124,c)*ke(-.3,-.19,c)*ke(.338,.564,r)*ke(.732,.604,r);b+z+L+T+S>0&&i[d>0?1:0].push({k:3*h,edge:b,elbow:z,outer:z*w,underarm:T,sling:S,keel:L,center:L*ke(.133,.012,f)})}return h=>{const d=ke(.064,.49,h.lie)*ke(1,.795,h.lie),c=ke(.034,.599,h.crouch)*ke(.65,.058,h.lie+h.stretch),r=ke(.775,.127,h.lie)*ke(.453,.042,h.stretch+h.motion.waking);if(r+d+c<=0)return;const f=ke(.16,.98,h.sit)*r;if(f)for(const{k:p,back:y,capeSide:m,breast:v,side:u}of e){const x=u*h.motion.seatLoad,w=.019*y+.011*m;a[p]-=u*f*m*(.016-.002*x),a[p+1]-=f*(w+.006*v+.011*m*x),a[p+2]+=f*(.038*y+.019*v+.013*m)}for(let p=0;p<2;p++){const{side:y,foot:m,bones:v}=t[2*p],u=Fa(m),x=u-Fa(t[2-2*p].foot),w=ke(.67,.362,v[0].pos.distanceTo(v[2].pos)),b=ke(.039,.127,y*(v[1].pos.x-v[2].pos.x)),z=c*(.29+.71*w);if(r){const T=v[0].pos,S=v[1].pos,L=v[2].pos,A=t[2-2*p].bones[0].pos,g=2*ke(-.298,.298,.86*(T.z-A.z)+.35*(L.z-T.z)+.42*(S.z-T.z+.14))-1,k=ke(-.012,.092,S.y-L.y-.16)*u,M=ke(.59,.31,T.y-L.y)*ke(.176,.29,T.z-S.z),R=y*x*(.035-.012*h.walk),_=ke(.029,.771,h.crouch+.66*d),I=_*ke(.367,.152,S.y-L.y)*ke(.108,.258,L.z-S.z);for(const{k:C,slide:U,w:G,x:N,y:D,sternum:Z,groove:Q,deltoid:B,blade:X,rail:K,h:te,medial:J,lateral:$}of l[p]){const ie=r*I*U*(ke(-.205,-.381,D)-.06);a[C]-=y*.004*ie,a[C+1]-=.043*ie,a[C+2]+=.053*ie;const F=G*r,j=M*$,P=X*ke(.163,.005,Math.abs(K-.071*g)),V=.053*g-.012*x,ee=_*(.021+.021*k);a[C]+=F*(R*(.53+.47*J)+y*(.018*j+P*(.018+.012*u)-.009*Q-.014*B*_)),a[C+1]+=F*(-R*N*.76+P*(.035*k+.015*u)+B*(.043*g-.017*x)*(1-j)+j*.053*(2*ke(-.168,.136,D)-1)+Z*(ee*te-.013*_)),a[C+2]+=F*(V*(.68*X+B)*(1-j)-(.056*_+.019)*Z*te-(.026+.024*_+.013*x)*Q+.021*_*B)}}for(const{k:T,edge:S,elbow:L,outer:A,underarm:g,sling:k,keel:M,center:R}of i[p]){const _=ke(.39,.539,a[T+2]),I=ke(.21,.94,h.sit)*r*k;a[T+2]-=I*(.038+.028*Math.abs(h.motion.seatLoad)+.016*h.motion.offerChin),a[T]-=y*.019*I,a[T]-=y*(d*(.022*S+.008*A-.013*x*M)+z*(.031*S+.007*b*A)),a[T+1]+=d*((.056+.013*(1-u))*S+.05*M-.072*R)+z*(.021*S+.011*A)+.026*M*c,a[T+2]+=d*(-.017*g+.007*R+.033*A*(1-_)-.032*_*(M+.41*S))+z*((.026*L+.018*A)*(1-_)-.016*_*S)}}}}function hc(o,t,s,n,a,e,i){const l=[],h=(z,T)=>l.push([z.pos,T]);h(t,.207),h(a,.245),h(n,.244),h(s,.241);for(const z of e)h(z.bones[1],z.fore?.093:.138),h(z.bones[2],.058),h(z.foot,.084);for(let z=4;z<i.bones.length;z+=3)h(i.bones[z],.068);const{position:d,normal:c}=o.attributes,r=d.count,f=new Ut(new Float32Array(r),1).setUsage(ji);o.setAttribute("skyAccess",f);const p=d.array,y=c.array,m=new Map,v=o.attributes.bindPoint.array;for(let z=0;z<r;z++){const T=z*3,S=[0,1,2].map(L=>Math.floor(v[T+L]*7)).join();m.has(S)||m.set(S,[]),m.get(S).push(z)}const u=new Int32Array(r),x=new Int32Array(m.size);let w=0,b=0;for(const z of m.values())u.set(z,b),x[w++]=b+=z.length;return z=>{const T=f.array;T.fill(0);for(let S=0,L=0;S<x.length;S++){const A=x[S];let g=1/0,k=1/0,M=1/0,R=-1/0,_=-1/0,I=-1/0;for(let C=L;C<A;C++){const U=u[C]*3,G=p[U],N=p[U+1],D=p[U+2];g=Math.min(g,G),k=Math.min(k,N),M=Math.min(M,D),R=Math.max(R,G),_=Math.max(_,N),I=Math.max(I,D)}for(let C=0;C<l.length;C++){const U=l[C],{x:G,y:N,z:D}=U[0],Z=U[1],Q=Z*Z,B=Q*14,X=Z*.35,K=Math.max(0,g-G,G-R),te=Math.max(0,k-N,N-_),J=Math.max(0,M-D,D-I);if(!(K*K+te*te+J*J>=B))for(let $=L;$<A;$++){const ie=u[$],F=ie*3,j=G-p[F],P=N-p[F+1],V=D-p[F+2],ee=j*j+P*P+V*V;if(ee>=B)continue;const le=y[F]*j+y[F+1]*P+y[F+2]*V+X;if(le<=0)continue;const he=Math.max(ee,.66*Q),oe=Math.max(0,Math.min(1,Q/he)-1/14);T[ie]+=oe*Math.min(1,le/Math.sqrt(he))}}L=A}for(let S=0;S<r;S++)z[S*4+3]=f.array[S]=.137+.863*Math.exp(-1.46*f.array[S]);f.needsUpdate=!0}}function Do(o){const t=Math.max(0,1-o*o);return t*t}function fc(o){for(let t=0;t<o.length;t+=3){const s=o[t],n=Math.abs(s),a=o[t+1],e=o[t+2];if(a<.231||a>.423||e<.665||n>.202)continue;const i=Do((n-.063)/.057)*Do((a-.364)/.036)*Do((e-.951)/.092),l=Do((n-.125)/.077)*Do((a-.336)/.085)*Do((e-.83)/.165),h=Do(n/.078)*Do((a-.295)/.031)*Do((e-.924)/.112);o[t]+=Math.sign(s)*(.004*i+.009*l+.053*n*h),o[t+1]-=.0015*i+.009*l+.0065*h,o[t+2]+=.014*i+.01*l+.0115*h}}function mo(o,t,s){const n=Math.max(0,Math.min(1,(s-o)/(t-o)));return n*n*(3-2*n)}function Pa(o){let t,s,n,a;function e(i){const l=mo(.16,.97,Math.min(1,(i.lie||0)+.68*(i.sit||0)));if(l!==a){for(let h=0;h<n.length;h+=5){const d=n[h];t[d]=n[h+1]+n[h+3]*l,t[d+1]=n[h+2]+n[h+4]*l}a=l}return t}return i=>{const{age:l=5,build:h=0,maddie:d=!1}=i;if(!d&&!h&&l===5)return o;if(s?.age===l&&s.build===h&&s.maddie===d)return d?e(i):t;s={age:l,build:h,maddie:d},a=void 0;const c=d?[]:null;t??=new Float32Array(o.length);const r=mo(2.3,.5,l),f=mo(7,14,l);for(let p=0;p<o.length;p+=3){const y=o[p],m=o[p+1],v=o[p+2],u=mo(-.55,-.34,v)*mo(.715,.398,v)*mo(-.39,-.123,m)*mo(.457,.247,m),x=mo(.479,.132,Math.abs(v+.041)),w=mo(.293,.055,m),b=mo(.072,-.229,m)*x,z=(.148+.148*x)*h-.051*f+.031*r;if(t[p]=y*(1+u*z*(.76+.24*w)),t[p+1]=m+u*(.026*h*(1-w)-b*(.079*h+.036*f+.019*r)),t[p+2]=v,d&&u>0){const T=mo(.25,-.24,v),S=mo(.11,.47,v),L=u*(.75+.25*w);t[p]+=L*y*(.063+.049*T+.012*S),t[p+1]+=u*(.018*(1-w)-.027*b),c.push(p,t[p],t[p+1],y*L*(.084+.11*T+.045*S),u*(.061*(1-w)+.028*T-.012*b))}}return d?(fc(t),n=new Float32Array(c),e(i)):t}}function Ot(o,t,s){const n=Math.max(0,Math.min(1,(s-o)/(t-o)));return n*n*(3-2*n)}function dc({phase:o,u:t,rise:s,span:n,lip:a=.5,pressure:e=1,soft:i=0,transfer:l=!1}){const h=t+(o==="load"?-1:o==="land"?1:0),d=(C,U,G,N)=>Ot(C,U,h)*Ot(N,G,h),c=Ot(-.6,1.5,s),r=.72+.28*Ot(.7,3,Math.hypot(n,s)),f=l?Ot(1.2,.1,Math.abs(s)):0,p=d(-1,-.51,1.15,2),y=.06*d(-.41,-.01,.035,.218),m=e*d(.74,1.16,1.16,1.75),v=.016*e*d(1.42,1.75,1.75,2),u=d(-1,-.42,-.42,0)*r*(.72+.28*e),x=d(-.36,.025,.11,.5)*c,w=d(-.24,.2,.43,.92),b=d(.02,.31,.55,.96)*(1-c),z=d(.48,.86,1,1.42),T=d(1,1.29,1.29,1.91)*(1.1-.24*c)*r*e,S=d(1.13,1.49,1.49,2)*r*e,L=d(.21,.56,.71,1.28),A=d(0,.2,.23,.56),g=-.211*u+.032*x+(.033+.037*c)*A+.11*L+.075*b+.109*z-.16*S+.56*v,k=-.163*u+.217*x+.099*w-.132*b-.017*z-.149*T+v,M=.052*u-.035*x+.06*L+.056*T,R=Math.atan2(g-k,.946),_=-.124*u+y+.043*w+.081*m,I=.236*(g-k)**2+.041*L;return{focus:p,hipY:g,chestY:k,pitch:R,arch:M,hipZ:_+I,chestZ:_-I,gaze:-.245*x+.27*b+.18*z+.073*T+.26*(1-c)*u,headY:k-.054*u-.042*b+.078*T,headZ:_-I+.075*w+.084*b+.043*z,tail:.17-.43*x-.35*w+.42*b+.36*z+.21*T+.5*Ot(-2.2,-3.45,s)*d(.17,.51,.99,1.52),curl:.66*u+.39*x-.48*z-.62*T,pad(C,U){const G=U>0?.048:0;if(C){const Q=c*Ot(.57,.31,a-.88/n),B=d(-.34+G,.04,.34+.16*c,.86+G),X=d(-.2+.4*Q,.28+.24*Q,.61,.952+G),K=d(-.33+G,-.045,.01+.13*Q,.32+.12*Q);return{y:(.229+.175*c-.064*f)*B+.043*K,z:(.328+.052*f+U*.032)*X+.05*K,roll:.55*K-.164*X}}const N=1.29+.081*i+G,D=d(.21+G,.57,.74,N);return{y:.225*d(0,.185,.48,N)+.118*D,z:-.25*A+.17*D,roll:.65*A+.31*D}}}}function uc(o){const{u:t,intensity:s}=o.defense,n=Ot(0,.12,t)*Ot(.91,.41,t)*(.45+.55*s),a=Ot(.47,.025,o.sit+o.lie+o.walk+o.stretch+o.motion.waking+o.crouch),e=Ot(0,.22,t)*Ot(.98,.48,t)*a,i=Ot(.5,.84,s),l=Ot(.09,.36,t)*Ot(.87,.47,t)*a*i,h=Ot(.03,.16,t)*Ot(.32,.16,t)*a*i,d=e*(.68+.32*s)*(1-.83*i),c=-.99*l,r=.067*d-.077*h-.045*l,f=-.078*l-.041*h,p=r-.946*Math.sin(c)-.051*d,y=f+.946*(Math.cos(c)-1)-.059*d;return{focus:n,brace:e,fold:.76*n,hipY:r,chestY:p,hipZ:f,chestZ:y,pitch:c,arch:.21*d+.06*l,hipPitch:-.24*d-.59*l,chestPitch:.24*d-1.04*l,headY:p-.113*d+.027*l+.029*n,headZ:y-.046*d-.125*l-.019*n,gaze:.12+.19*l,tail:.94-.74*l,curl:-.76,pad(m,v){if(m)return{y:p*l+(.196+.042*v)*l+.93*l*(1-l),z:y+.355*l+.059*v*l+.059*d+.041*h,roll:.42*l}}}}function pc({u:o,side:t}){const s=(f,p)=>{const y=Math.min(1,Math.max(0,(o-f)/(p-f)));return y*y*(3-2*y)},n=(f,p,y,m)=>s(f,p)*s(m,y),a=n(0,.12,.12,.24),e=n(.69,.84,.84,1),i=n(.18,.455,.48,.77),l=n(.125,.45,.51,.72),h=n(0,.225,.72,1),d=.19*t*i,c=.196*i-.105*a-.069*e,r=.154*l-.12*a-.086*e;return{focus:h,hipY:c,chestY:r,sideStep:d,arch:.136*h,hipPitch:-.24*i,chestPitch:.27*i,pitch:c-r,headY:r-.049*i,headZ:-.076*h,gaze:.097,fold:.43*h,tail:1.35,curl:-.64,pad(f,p){const y=(f?0:.058)+(p===t?0:.033),m=n(.163+y,.414+y,.454+y,.717+y);return{x:(.173*t+.044*p)*m,y:(f?.24:.266)*m,z:(f?.045:-.05)*m,roll:(f?.42:.22)*m}}}}const{sin:Ls,PI:_s,min:vi,max:mc}=Math;function _o(o,t,s){const n=vi(1,mc(0,(s-o)/(t-o)));return n*n*(3-2*n)}function gc(o,t){const s=o*t,n=Math.floor(s),a=s-n,e=_o(.01,.31,a)*_o(.55,.35,a),i=_o(.44,.55,a)*_o(.93,.73,a),l=_o(.54,.83,a);return{i:n,lift:e,press:i,pull:l,t:a,progress:vi(1,(n+l)/t)}}function xc(o){const{stage:t,u:s,strokes:n,side:a}=o.litter,e=(L,A,g,k)=>_o(L,A,s)*_o(k,g,s),i=t==="sniff"?e(0,.31,.76,1):0,l=t==="dig"||t==="cover",{i:h,lift:d,press:c,pull:r,t:f}=gc(s,n),p=l?e(0,.11,.87,1):0,y=a*(h%2?-1:1),m=t==="squat"?e(0,.24,.78,1):0,v=t==="squat"?e(.28,.48,.54,.69):0,u=t==="shake"?e(.02,.27,.69,.98):0,x=i*Ls(s*_s*6),w=p*(.084*d-.058*r*_o(1,.83,f)),b=.021*i+.049*p-.275*m-.02*v,z=-.343*i-.214*p-.05*c*p-.081*m-.027*u,T=Math.atan2(b-z,.946);return{focus:i+p+m+u,hipY:b,chestY:z,pitch:T,hipPitch:T-.183*m,chestPitch:T+.13*m,arch:.119*m+.031*v+.038*i+.064*p,hipZ:.105*m+.36*w,chestZ:.043*i+.071*p+w-.014*m,headY:z-.389*i-.032*x-.177*p+.065*m-.029*v,headZ:.038*i+.066*p+.75*w-.05*m,gaze:.16+.83*i+.42*p+.056*x+.068*c*p-.14*m,tail:.63+.72*m+.17*v+.16*p+.65*u,curl:.14-.91*m+.18*v+.44*i-.94*u+.13*p*Ls(f*2*_s),fold:.22*v+.11*p,pad(L,A){if(!L)return{y:0,z:(.156-.038*A)*m};if(t==="shake"&&A===a){const M=Ls(_s*s*8);return{y:u*(.159+.033*M),z:u*(.093+.066*M),roll:u*(.3-.42*M)}}if(!l||A!==y)return;const g=_o(.1,.43,f)-r,k=r*_o(1,.84,f);return{y:.198*d-.028*c+.049*k,z:.318*g-.132*k,roll:.62*d-.19*g+.37*k}}}}const{min:Kn,max:cn,sqrt:Zn,sin:Ia,cos:Ca,abs:is}=Math,Tn=2.53;function ml(o,t,s,n){const a=o.brain.s,e=a.pos,i=[Ca(a.heading),Ia(a.heading)];for(const h of n)h.x0-e.x>Tn||e.x-h.x1>Tn||h.z0-e.z>Tn||e.z-h.z1>Tn||h.height<=(a.elevation||0)+.08||i.push(h.x0-e.x,h.z0-e.z,h.x1-e.x,h.z1-e.z,(h.height??20)-(a.elevation||0),0);function l(h,d,c){const r=h.x-e.x,f=h.z-e.z;r*r+f*f<(Tn+d)**2&&i.push(r,f,r,f,c,d)}a.elevation||l(s,.54,1.35);for(const h of t){if(h===o||is(h.brain.s.elevation-a.elevation)>1.55)continue;const{pos:d,heading:c}=h.brain.s;if(is(d.x-e.x)>3.73||is(d.z-e.z)>3.73)continue;const r=.4*Ia(c),f=.4*Ca(c);l({x:d.x-r,z:d.z-f},.42,1.24),l({x:d.x+r,z:d.z+f},.43,1.44)}return i.length>2?i:null}function yc(o,t,s,n){const a=o.tailBounds,e=a[0],i=a[1],l=e*t.x+i*t.z,h=e*t.z-i*t.x;let d=e*s.x+i*s.z,c=e*s.z-i*s.x,r=!1;for(let f=2;f<a.length;f+=6){if(t.y+.727>a[f+4]+.1)continue;const p=l-Kn(a[f+2],cn(a[f],l)),y=h-Kn(a[f+3],cn(a[f+1],h)),m=a[f+5]+.098,v=p*p+y*y;if(v>=(m+.31)**2||v<1e-10)continue;const u=Zn(v),x=p/u,w=y/u,b=cn(0,u-m),z=-(d*x+c*w),T=Kn(b/n,Zn(b/.31));if(z<=T)continue;const S=c*x-d*w,L=Zn(cn(0,1-T*T)),A=(1-o.sit)*cn(0,1-3*is(S)),g=Kn(L,s.y+A*(z-T)),k=(S<0?-1:1)*Zn(cn(0,L*L-g*g));d=-x*T-w*k,c=-w*T+x*k,s.y=g,r=!0}r&&(s.x=d*e-c*i,s.z=c*e+d*i)}const{min:wc,max:vc}=Math;function bi(o,t){const s=o.attributes.position.count,n=o.attributes.position.array;let a=o.index.array;const e=Array.from(n),i=[];for(let d=0;d<2;d++){let p=function(m,v){const u=m*3,x=v*3;if(!t(e,u,x,d))return 0;const w=wc(m,v)*f+vc(m,v);if(r.has(w))return r.get(w);const b=e.length/3;r.set(w,b),i.push(m,v);for(let z=0;z<3;z++)e.push(.5*(e[u+z]+e[x+z]));return b},y=function(m,v,u,x,w){w?c.push(m,x,u,x,w,u,x,v,w):c.push(m,x,u,x,v,u)};const c=[],r=new Map,f=e.length/3;for(let m=0;m<a.length;m+=3){const v=a[m],u=a[m+1],x=a[m+2],w=p(v,u),b=p(u,x),z=p(x,v);w&&b&&z?c.push(v,w,z,w,u,b,z,b,x,w,b,z):w&&!z?y(v,u,x,w,b):b&&!w?y(u,x,v,b,z):z&&!b?y(x,v,u,z,w):c.push(v,u,x)}a=c}const l=e.length/3;function h(d,c){for(let r=0;r<i.length;r+=2){const f=c*i[r],p=c*i[r+1],y=(s+r/2)*c;for(let m=0;m<c;m++)d[y+m]=.5*(d[f+m]+d[p+m])}}for(const[d,c]of Object.entries(o.attributes)){const r=c.itemSize,f=new Float32Array(l*r);f.set(c.array),h(f,r),o.setAttribute(d,new ms(f,r))}return o.setIndex(a),d=>{const c=new Uint8Array(l);return c.set(d),h(c,1),c}}const{abs:qo,exp:bc,min:ki,max:Vs}=Math;function vo(o,t,s){const n=ki(1,Vs(0,(s-o)/(t-o)));return n*n*(3-2*n)}const Mi=o=>o-(o>0?.537:-.405);function kc(o,t,s,n){const a=.5*(o[t+1]+o[s+1]);if(a>-.584||Mi(.5*(o[t+2]+o[s+2]))<.022||qo(o[t]-o[s])<.004&&qo(o[t+1]-o[s+1])<.009&&qo(o[t+2]-o[s+2])<.009)return!1;if(n){const e=qo(.5*(o[t]+o[s]));if(a<-.707||qo(e-(o[t+2]>0?.136:.145))>.054||qo(o[t]-o[s])<.0048)return!1}return!0}function Mc(o){const t=bi(o,kc),{position:s,normal:n}=o.attributes,a=[[],[],[],[]];for(let l=0;l<s.count;l++){const h=s.getX(l),d=s.getY(l),c=s.getZ(l),r=Mi(c),f=c>0,p=Math.sign(h),y=vo(.009,.072,r)*vo(-.581,-.644,d);if(!y)continue;const m=vo(.028,.094,r),v=(qo(h)-(f?.136:.145)+.0025*m)/(.0285+.009*m),u=v-ki(1,Vs(-1,Math.round(v))),x=bc(-36*u*u),w=(1-x)*vo(2.06,1.53,qo(v)),b=vo(1.51,.68,qo(v+.09)),z=.9-.12*v,T=vo(-.661,-.617,d)*vo(.102,.06,r),S=vo(-.69,-.628,d),L=vo(-.672,-.709,d),A={i:l,weight:y,crease:x,dome:w,top:S,bias:z,x:p*(v-.096*Math.sin(2*Math.PI*v)),y:(.003*w*z-.007*x-.009*m)*S+.003*L*x+.003*w*T,z:(.005*w*z+.011*b-.006*x)*(.34+.66*m),tilt:-p*u*x*4.4,curl:(.72+b*.28)*m,roll:m*(.5*b-.21*v)};a[(h>0?2:0)+(f?0:1)].push(A)}function e(l){const h=t(l);for(const d of a)for(const c of d)h[c.i]*=1-.47*c.crease*c.weight;return h}function i(l,h,d,c){const r=s.array,f=n.array;for(let p=0;p<4;p++){const y=h[p],m=y.foot,v=m.m.elements,u=vo(.067,.002,m.pos.y-m.p.y),x=l.motion.paws[p].extend*u,w=u*(1-u)*4,b=u*(y.fore?1-l.lie*.51:1-.58*(l.sit+l.lie)),z=y.fore?l.motion.seatLoad*y.side*l.sit*u:0,T=.0022*b+.008*x-.004*(1-u)+.0024*z,S=y.fore?l.lie*vo(-.17,-.62,y.side*v[8])*(1-l.sleep):0,L=.38*S*y.side,A=Math.cos(L)-1,g=Math.sin(L),{reach:k,press:M,curl:R}=y.knead;for(const _ of a[p]){const I=_.i,C=I*3,U=I*4,G=_.weight,N=S*_.top*(.018*_.dome-.004*_.crease),D=G*_.x*(T+.003*S+.008*k+.004*M-.004*R),Z=G*(_.y+N-.011*(1-u)*_.curl-.006*b-.0021*z+.002*x*_.dome-.013*w*_.roll+(.013*k-.018*R)*_.curl-.006*M),Q=G*(_.z-.008*(1-u)*_.curl+.005*x*_.dome+(.019*k+.009*M-.026*R)*_.curl*_.bias),B=r[C]-m.pos.x,X=r[C+2]-m.pos.z;d[U]=r[C]+=v[0]*D+v[4]*Z+v[8]*Q+G*(A*B+g*X),d[U+1]=r[C+1]=Vs(-.714,r[C+1]+v[1]*D+v[5]*Z+v[9]*Q),d[U+2]=r[C+2]+=v[2]*D+v[6]*Z+v[10]*Q+G*(A*X-g*B);const K=_.tilt*G,te=f[C]+v[0]*K+G*(A*f[C]+g*f[C+2]),J=f[C+1]+v[1]*K,$=f[C+2]+v[2]*K+G*(A*f[C+2]-g*f[C]),ie=1/Math.sqrt(te*te+J*J+$*$+1e-14);d[U+c]=f[C]=te*ie,d[U+c+1]=f[C+1]=J*ie,d[U+c+2]=f[C+2]=$*ie}}}return{toeOcclusion:e,articulate:i}}const{abs:_t,exp:zc,max:Tc,min:Ac,sign:Sc}=Math;function q(o,t,s){const n=Tc(0,Ac(1,(s-o)/(t-o)));return n*n*(3-2*n)}const Y=(o,t)=>zc(-((o/t)**2));function Rc(o,t,s){const n=_t(o),a=Y(n-.018,.013)*Y(t-.39,.01),e=.378+.009*q(.004,.022,n),i=Y(t-e,.009)*Y(n,.033),l=Y(t-.387-.23*n,.0064)*Y(n-.02,.018),h=t-.379-.496*(n-.014)+.003*Y(n-.014,.003),d=Y(n-.015,.0063)*Y(t-.38,.0054),c=Y(h,.0019)*q(.009,.014,n)*q(.032,.021,n),r=Y(n,.0019+.001*q(.35,.396,t))*Y(t-.364,.028),f=Y(t-.413,.019)*Y(o,.041),p=Y(t-.382,.013)*Y(n,.014),y=Y(t-.371,.007)*Y(n-.014,.007),m=.976-.018*(o/.032)**2+.0042*i+.0032*l+.0013*a-.0026*r+.0059*p-.0041*y,v=q(.037,.025,n)*q(.352,.374,t)*q(.417,.397,t);return s+(m-s)*v-.0075*f-.007*d-.0039*c}function Lc(o){for(let t=0;t<o.count;t++){const s=o.getX(t),n=o.getY(t),a=o.getZ(t);if(n<.22||a<.42)continue;const e=_t(s),i=Sc(s),l=q(.076,.18,e)*q(.488,.71,a),h=Y(n-.414+.21*(a-.795),.057),d=Y(n-.503,.071)*Y(a-.761,.126),c=Y(n-.364,.068)*Y(a-.728,.103),r=Y(n-.328,.046)*Y(a-.708,.103),f=Y(n-.544,.043)*Y(a-.715,.094),p=l*(.014*h+.016*d+.015*c-.003*r+.001*f),y=Y(e-.075,.074)*Y(n-.522-.045*e,.034)*q(.704,.84,a),m=Y(e,.041)*Y(n-.481,.047)*q(.787,.854,a),v=Y(e,.029)*Y(n-.441,.031)*q(.814,.917,a),u=Y(e-.052,.033)*Y(n-.366,.029)*q(.86,.923,a),x=Y(n-.401+.19*(e-.082),.017)*Y(e-.093,.045)*q(.784,.881,a),w=Y(n-.31,.032)*q(.108,.034,e)*q(.79,.91,a),b=Y(n-.333+.117*e,.008)*Y(e-.045,.047)*q(.86,.916,a),z=q(.572,.726,n)*q(.084,.148,e),T=Y(e-.199,.038)*q(.633,.712,n),S=Y(a-.755,.083)*Y(n-.58,.084)*q(.13,.18,e),L=Y(e-.087,.035)*Y(n-.366,.042)*q(.784,.875,a),A=Y(n-.327,.08)*Y(a-.763,.116)*q(.082,.193,e);let g=s+i*(.009*L-.006*A-.004*l*h+p+.003*y+(-.002+.002*i)*z-.003*S),k=n+.002*A+.004*l*h+.003*y+.006*u+.005*w+(-.008+.003*i)*z+.002*T,M=a+.004*y-.006*m-.008*v+.001*u-.006*x-.005*w-.0021*b;if(M+=.012*L-.006*u+.0028*w+.011*l*h*q(.671,.817,a)+.011*z,k>.506&&e>.083){const Ke=q(.518,.624,k)*q(.087,.155,e),ze=k-.592+.47*(e-.209)-.003*i,Be=Y(e-.214-.07*(k-.616),.014),st=Y(e-.188-.21*(k-.625),.039),ht=Y(ze,.0057)-.62*Y(ze+.009,.0054),zt=q(.647,.693,M)*q(.82,.741,M),xt=Y(k-.581,.038)*q(.17,.209,e),bt=e-.148-.54*(k-.599),oo=Y(bt+.009,.013)*Y(M-.747,.04);g+=i*(Ke*(.16*(e-.196)+.006*Be-.006*oo)-.004*xt*ht),M+=zt*q(.516,.565,k)*(.007*ht*Be-.011*st*Y(k-.595,.036)+.007*oo+.0028*Be+.004*Y(bt-.025,.006)*Y(k-.65,.037)),k+=.005*Ke-.009*xt+.002*i*Be*Ke}const R=q(.105,.193,e)*q(.53,.702,a)*q(.894,.815,a);g+=i*R*(-.012*Y(n-.432,.054)+.003*Y(n-.365,.048)),M-=.006*Y(n-.431,.034)*Y(e-.166,.047)*q(.748,.814,a);const _=q(.356,.293,n)*q(.783,.875,a);if(M-=.011*_,k+=.005*_,M-=.005*Y(n-.553,.068)*q(.149,.051,e)*q(.744,.856,a),a>.914&&e<.066&&n>.32&&n<.44&&(M=Rc(g,k,M)),n<.445&&a>.766){const Ke=Math.hypot(g*1.09,M-.789),ze=.157+.016*Y(n-.367,.033)-.019*Y(n-.321,.021),st=1+.85*(q(.033,.081,e)*q(.144,.102,e)*q(.79,.881,a)*q(.327,.351,n)*q(.424,.373,n))*(ze/Ke-1);g*=st,M=.789+(M-.789)*st;const ht=Mo(e),zt=Y(k-ht,.005)*q(.086,.049,e)*q(.872,.925,a),xt=Y(g,.004)*Y(k-.355,.017)*q(.909,.947,a);M-=.003*zt+.0027*xt,M+=.002*Y(e-.026,.021)*Y(k-.348,.012)*q(.907,.944,a),k+=.0028*Y(k-.319,.018)*q(.099,.031,e)*q(.841,.914,a)}const I=q(.813,.944,M),C=I*q(.052,.024,e)*q(.348,.384,k)*q(.451,.413,k),U=Y(k-.316,.03)*q(.108,.031,e)*q(.783,.907,M),G=Y(k-.36,.041)*Y(e-.061,.032)*q(.806,.894,M);M+=.011*U-I*(.004+.009*q(.331,.377,k))+.004*G,g=g*(1-.099*C)+i*.004*G;const N=Y(k-.273,.055)*q(.581,.708,M)*q(.911,.81,M),D=q(.751,.848,M)*q(.12,.05,e)*Y(k-.299,.025);k-=.001*N+.005*D,M+=.006*D+.004*N,g+=.007*i*N*q(.038,.139,e);const Z=q(.062,.168,e)*q(.573,.748,a)*Y(n-.356,.072);g-=i*.003*Z,M-=.004*Z*q(.68,.824,a);const Q=Y(e-.033,.026)*Y(n-.366,.026)*q(.886,.932,a);if(M+=.002*Q,k+=.006*Y(k-.336,.026)*Y(e-.073,.046)*q(.831,.921,M),M>.733&&k>.304&&k<.45){const Ke=Math.atan2(_t(g),M-.762),ze=q(.315,.536,Ke)*q(1.59,1.235,Ke)*q(.304,.344,k)*q(.45,.4,k)*q(.737,.824,M),Be=q(.245,1.17,Ke),st=Y(k-.368,.038),ht=.16+.022*st-.011*q(.35,.321,k),zt=.15+.042*q(.326,.466,k),xt=ht*(1-Be)+zt*Be+.002*Y(Ke-.61,.23)*st,bt=Math.hypot(g,M-.762),oo=.955*ze*(xt/bt-1);g+=oo*g,M+=oo*(M-.762)}const B=q(.024,.087,e)*q(.174,.118,e)*Y(k-.324,.035)*q(.745,.873,M);k-=.005*B,M+=.006*B;const X=q(.792,.966,M)*q(.122,.045,e);M+=X*(.005*Y(k-.305,.032)-.0038*Y(k-.396,.038)),k-=.0036*Y(k-.389,.038)*X,g+=i*(.006*Y(k-.369,.043)*Y(M-.791,.058)-.004*Y(k-.495,.06)*Y(M-.747,.081))*q(.088,.176,e),M+=.0055*Y(k-.377,.053)*Y(e-.125,.041)*q(.744,.831,M);const K=q(.672,.746,k)*q(.12,.183,e),te=.221+.11*(k-.715);g+=i*(.303*(te-_t(g))-.003)*K,k+=K*(.006-.003*i+.006*Y(e-.215,.024)),M-=K*(.006+.28*(M-.75));const J=q(.21,.266,n)*q(.353,.29,k)*q(.634,.801,M)*q(.923,.844,M),$=Y(k-.269-.15*e,.04)*J;M-=.012*$,g-=.008*i*$*q(.017,.144,e);const ie=Y(k-.311,.032)*q(.795,.881,M)*q(.139,.054,e);k-=.0035*ie,M+=.0024*ie,g+=i*.005*ie*q(.023,.067,e);const F=Y(e-.048,.036)*Y(k-.36,.026)*q(.85,.928,M),j=Y(e-.09,.04)*Y(k-.381,.03)*q(.82,.905,M);M+=.0078*F-.0086*j,k+=.0026*F,g+=i*.003*F;const P=Y(k-.405,.051)*q(.087,.184,e)*q(.625,.796,M);g+=i*.004*P;const V=q(.789,.855,M)*q(.411,.457,k)*q(.599,.548,k),le=.887-.37*(k-.48)+.005*Y(k-.463,.03)+.009*Y(k-.545,.034)-.009*(e/.071)**2;M+=(le-M)*V*q(.065,.021,e)*.78;const he=q(.127,.188,e)*q(.533,.654,M)*q(.831,.69,M),oe=Y(k-.327+.15*(M-.728),.034);g+=i*he*(.005*Y(k-.39,.05)-.009*oe);const me=q(.215,.284,n)*q(.357,.302,n)*q(.658,.797,M)*q(.92,.843,M);k-=.0038*me,M-=.003*me*Y(k-.263,.033);const ce=q(.893,.954,M)*Y(k-.387,.019)*Y(g,.035);if(M+=.0135*ce,M-=.0031*Y(k-.358,.013)*q(.887,.947,M)*q(.085,.02,e),k>.513&&e>.095){const Ke=_t(g),ze=k-.615,Be=q(.562,.605,M)*q(.83,.747,M)*q(.513,.572,k)*q(.735,.698,k),st=Be*q(.109,.156,Ke)*q(.245,.224,Ke),ht=.217+.124*ze+.005*Y(ze+.011,.009),zt=k-.594+.54*(Ke-.193)-.002*i-.002*Math.sin(76*Ke),xt=Y(zt,.0064)*q(.143,.188,Ke),bt=Y(zt+.011,.0045)*q(.169,.197,Ke),oo=Ke-.167-.302*ze+.006*Math.sin(71*ze+1.5*i),Co=Y(oo,.0067)*q(.58,.627,k)*q(.68,.639,k),sn=Y(oo-.66*(k-.623),.0057)*Y(k-.646,.029),vs=Y(Ke-.186-.15*ze,.027)*Y(k-.581,.016);M+=st*(.0091*xt-.0042*bt-.0068*vs+.0058*Co+.0039*sn),M+=Be*q(.178,.214,Ke)*(.008*Y(Ke-ht,.0068)-.004*Y(Ke-ht+.009,.006)),g+=i*Be*q(.115,.202,Ke)*(.005*q(.638,.71,k)-.004*Y(zt+.009,.011))}if(M>.784&&k>.291&&k<.441){const Ke=Math.atan2(_t(g),M-.767),ze=q(.039,.42,Ke)*q(1.28,.71,Ke),Be=q(.797,.878,M)*q(.291,.32,k)*q(.441,.399,k),st=k-.362+.004*Math.sin(Ke*6.5),ht=Math.hypot((Ke-.244)/.488,st/.034),zt=.0028*Y(ht,1.06)-.0022*Y(ht-1.12,.45),xt=.0017*Y(k-.338-.019*q(.46,.76,Ke),.008),bt=(zt-xt)*Be*ze;g+=i*Math.sin(Ke)*bt,M+=Math.cos(Ke)*bt}const H=q(.107,.185,e)*q(.533,.703,M)*q(.91,.836,M),re=Y(k-.368+.115*(M-.729),.082),se=Y(k-.502,.058);g+=i*H*(.008*se-.003*re),k+=.0037*re*H;const W=q(.603,.718,M)*q(.904,.829,M)*q(.148,.066,e);k+=.0058*W*q(.539,.607,k)*Y(g,.068),M+=.0045*q(.815,.888,M)*Y(k-.448,.03)*Y(e-.026,.034);const fe=q(.528,.636,k)*q(.07,.149,e)*q(.53,.644,M),de=q(.63,.708,k),xe=Y(k-.665,.052),ve=Y(k-.602,.038),ae=_t(g)-.183-.255*(k-.61),pe=Y(ae,.037)*Y(k-.619+.19*ae,.044),ge=Y(ae-.048,.014),Ae=Y(ae+.034,.013)*Y(k-.638,.051),Me=Y(k-.606+.49*ae-.004*i,.008)*Y(ae-.005,.035),Pe=q(.541,.618,k)*q(.598,.661,M),Ce=(.0049-.002*i)*de+.0097*xe*Math.tanh((e-.192)/.044);g+=i*fe*(Ce-.004*ve-.0027*ge+.0042*Ae),M+=fe*(.003*de-.009*xe*q(.192,.238,e))+Pe*(.008*Ae+.011*ge-.021*pe+.009*Me),k+=fe*(.002*de+.0048*xe*q(.166,.213,e)-.0042*ve),k-=fe*(.003+.005*i)*de;const je=q(.617,.701,k)*q(.206,.146,e);k+=.014*je*fe,g-=i*.008*fe*de*q(.192,.251,e),k+=.006*q(.511,.614,k)*Y(e-.092,.054)*Y(M-.692,.083);const ue=_t(g),ne=q(.83,.923,M),Ze=k-Mo(ue),Ee=Y(Ze-.023,.021)*q(-.001,.009,Ze)*q(.394,.375,k),qe=.0024*Y(ue-.041,.036)-.0053*Y(ue,.017)-.0034*Y(ue-.08,.035),Ve=q(.001,-.024,Ze)*q(.254,.305,k)*q(.12,.035,ue);M+=ne*(Ee*qe-.0081*Ve),g+=i*ne*Ee*(.0028*Y(ue-.037,.016)-.0031*Y(ue-.089,.018)),k+=ne*Ee*.0058*Y(ue-.075,.021);const Je=q(.687,.787,M)*q(.952,.876,M)*Y(ue-.135,.058);g+=i*.0098*Je*Y(k-.342,.054),M+=.009*Je*Y(k-.375,.069),M+=ne*Y(ue,.034)*(.0048*Y(k-.372,.012)-.0053*Y(k-.403,.015));const _e=Y(k-.554+.063*(ue-.071),.059)*q(.671,.811,M);M+=_e*(.0042*Y(ue-.077,.064)-.001*Y(ue,.037)),M+=q(.753,.878,M)*q(.065,.02,ue)*(.0092*Y(k-.481,.04)+.0043*Y(k-.423,.022));const Te=q(.718,.829,M)*q(.983,.913,M)*q(.143,.052,ue);k-=.004*Te*Y(k-.294,.041),M+=.006*Y(k-.313,.042)*q(.763,.909,M)*q(.117,.048,ue);const De=q(.056,.129,ue)*q(.578,.736,M),$e=Y(k-.339+.072*(M-.764),.052);k-=.009*$e*De,M+=.009*$e*De*q(.65,.782,M)*q(.934,.83,M);const Ne=q(.215,.289,k)*q(.369,.317,k)*q(.658,.808,M);k+=Ne*(.002+.0015*Y(ue,.089)),M+=Ne*(.0025*Y(M-.823,.048)-.0041*q(.85,.921,M));const He=q(.014,.053,ue)*q(.124,.065,ue)*q(.818,.913,M),et=Y(k-.357-.075*ue,.028)*He;g+=i*.005*et,M-=.0067*et,M-=.0046*Y(k-.354,.024)*q(.896,.943,M)*q(.012,.033,ue);const ft=k-.304-.139*ue,gt=q(.7,.826,M)*q(.921,.847,M)*q(.214,.271,k),Xe=q(.331,.305,k)*q(.146,.042,ue),dt=Y(M-.916,.043)*Y(k-.307,.024);k+=gt*(.011*Y(ft+.028,.052)+.005*Y(ft-.006,.041)),M-=gt*.012*Y(ft+.046,.067),k-=Xe*dt*.0039,M+=Xe*dt*.0031,g-=i*q(.09,.187,ue)*Y(M-.768,.099)*Y(k-.354,.058)*.011;const Rt=q(.124,.207,ue)*Y(M-.682,.074),ut=k+.28*(ue-.189)+.002*i;g-=i*Rt*(.023*Y(ut-.513,.057)+.004*Y(ut-.55,.049)),g+=i*Rt*.003*Y(ut-.576,.018);const eo=q(.112,.17,ue)*q(.612,.682,M)*q(.812,.708,M);M+=eo*(.024*Y(ut-.538,.047)+.011*Y(ue-.158,.037)*Y(ut-.57,.035));const Fe=q(.128,.193,ue)*q(.59,.689,M)*q(.796,.717,M);M+=Fe*(.012*Y(ut-.558,.022)-.014*Y(ut-.59,.025)),k-=.009*Fe*Y(ut-.558,.065)*q(.157,.217,ue);const at=q(.569,.757,k)*q(.112,.215,ue);if(g-=i*.012*at,k+=.009*at,M>.907&&k>.322&&k<.435){const Ke=_t(g)*1.106,ze=q(.91,.953,M)*q(.423,.405,k)*q(.347,.364,k),Be=k-.3794-.32*(Ke-.014)+36e-5*i,st=Y(Ke-.015,.0053)*Y(Be,.00385),ht=Y(Ke-.019,.0103),zt=Y(Be-.005,.0037)-.52*Y(Be,.00175);M+=ze*(.0029*ht*zt-.0056*st+.0019*Y(Be+.0047,.0026)*Y(Ke-.013,.0065)),M-=ze*.0011*Y(Ke,.0017)*Y(k-.376,.014);const xt=k-Mo(_t(g)),bt=q(.9,.928,M)*q(.078,.03,Ke)*q(.36,.35,k);M+=bt*(.0018*Y(xt-.006,.0048)-.0019*Y(xt,.003))}const wt=q(.089,.19,_t(g))*q(.513,.693,M),Vt=Y(k-.379+.077*(M-.738),.069);g-=i*wt*(.014*Vt+.003*Y(k-.457,.04)),k+=wt*.006*Y(k-.338,.046);const jt=q(.78,.904,M)*q(.031,.062,_t(g)),Ht=k-.365+.083*(_t(g)-.065);M+=jt*(.0023*Y(Ht,.03)*Y(_t(g)-.062,.04)-.0024*Y(Ht-.038,.019)*Y(_t(g)-.081,.044)),k-=.0045*q(.328,.298,k)*q(.782,.903,M)*q(.1,.056,_t(g));const lt=_t(g),Mt=M-.734,uo=Math.atan2(lt,Mt),to=q(.366,.421,k),ct=q(.39,.879,uo)*q(2.71,1.94,uo),Gt=q(.302,.352,k)*q(.457+.048*ct,.398+.029*ct,k)*q(.049,.125,lt)*q(.561,.674,M),Re=.192+.0032*to-.051*q(.419,.29,k)+.0052*Y(k-.367,.036)*q(.456,.421,k),To=.197-.029*to-.027*q(.363,.297,k),Io=Math.hypot(lt/Re,Mt/To),Yt=.85*Gt*(1/Math.max(.5,Io)-1);g*=1+Yt,M+=Mt*Yt;const Oe=k-.401-.28*(lt-.115)-.007*i,Qe=1-q(.398,.435,k)*q(.182,.146,lt),tt=q(.013,.099,lt)*q(.224,.182,lt)*q(.61,.78,M)*Qe,pt=Y(Oe,.029),We=Y(Oe+.051,.032),it=Y(Oe+.093,.049),Dt=q(.05,.189,lt);g+=i*tt*Dt*(.0046*pt-.0039*We-.003*it),M+=tt*(.005*pt-.004*We-.002*it)*(1-.73*Dt);const vt=q(.105,.171,lt)*q(.604,.721,M)*q(.838,.784,M),Pt=k-.414+.133*(M-.774);g+=i*vt*(.0071*Y(Pt,.052)-.005*Y(Pt-.082,.049));const co=q(.815,.892,M)*q(.411,.436,k)*q(.547,.493,k);M+=co*.0078*Y(lt,.023)*q(.029,.014,lt);const Wt=q(.541,.649,k)*q(.083,.156,_t(g)),Ao=q(.671,.736,k)*q(.105,.173,lt),po=_t(g)-.179-.36*(k-.619),yn=k-.586+.24*po-.003*i,nn=Y(po,.029)*Y(yn-.004,.024),Lt=Y(po-.049,.018),Zo=Y(yn,.0063)*Lt,lo=Y(yn+.0094,.0084)*Lt,qn=q(.517,.554,k)*q(.569,.674,M),Un=Wt*(.134+.019*i);g+=i*(Un*(.689-M)+.014*Wt-.074*Ao*(lt-.209)+qn*(.008*lo-.007*Zo)),M+=Un*po+qn*(.017*lo-.012*Zo-.012*nn),k+=Wt*(.006+.001*i)-.016*Ao*q(.219,.135,lt)+.003*lo;const wn=Y(_t(g)-.122,.056);k-=q(.601,.682,k)*q(.06,.119,_t(g))*(.006+.024*wn),g+=i*.01*Ao,o.setXYZ(t,g,k,M)}}function _c(o){return bi(o,(t,s,n)=>{const a=(t[s+1]+t[n+1])*.5;if(a<.28||a>.425&&a<.538)return!1;const e=Math.abs(t[s]+t[n])*.5,i=(t[s+2]+t[n+2])*.5,l=a>.538&&e>.104&&i>.6,h=a<.425&&e<.104&&i>.867;return(l||h)&&Math.hypot(t[s]-t[n],t[s+1]-t[n+1],t[s+2]-t[n+2])>(l?.0048:e<.047?.0014:.003)})}function Ec(o,t){const{position:s,normal:n,bindPoint:a}=o.attributes,e=a.array,i=s.count,l=o.index.array,h=new Int32Array(i),d=new Map,c=new Set,r=[],f=[];for(let F=0;F<i;F++){const j=F*3;if(o.attributes.coatSite.getX(F)<0){h[F]=j;continue}const P=Math.round(e[j]*1e5)+","+Math.round(e[j+1]*1e5)+","+Math.round(e[j+2]*1e5);d.has(P)||d.set(P,j),h[F]=d.get(P)}const p=Int32Array.from(l,F=>h[F]);for(let F=0;F<p.length;F++){const j=p[F],P=p[F%3===2?F-2:F+1],V=Math.min(j,P)*i*3+Math.max(j,P);if(c.has(V)||j===P)continue;c.add(V);const ee=Math.hypot(e[j]-e[P],e[j+1]-e[P+1],e[j+2]-e[P+2]);r.push(j,P),f.push(ee*1.27+6e-4)}const y=new Int32Array(r),m=new Float32Array(f),v=new Float32Array(i*3),u=new Float32Array(i*3);for(let F=0;F<m.length;F++){const j=(m[F]-6e-4)/1.27;v[y[2*F]]+=j,v[y[2*F+1]]+=j}function x(F){u.fill(0);for(let j=0;j<y.length;j+=2){const P=y[j],V=y[j+1],ee=F[P]-F[V],le=F[P+1]-F[V+1],he=F[P+2]-F[V+2],oe=Math.sqrt(ee*ee+le*le+he*he);u[P]+=oe,u[V]+=oe}}function w(){T.fill(0);for(let F=0;F<y.length;F+=2){const j=y[F],P=y[F+1];T[j]+=u[P],T[P]+=u[j]}}function b(F){x(F);for(let j=0;j<M.length;j++){const P=M[j];u[P]=g(.037,.285,1-u[P]/Math.max(.001,v[P]))}w();for(let j=0;j<M.length;j++){const P=M[j];u[P]=.4*u[P]+.6*T[P]/Math.max(1,S[P])}}const z=new Float32Array(i*3),T=new Float32Array(i*3),S=new Float32Array(i*3),L=new Float32Array(i),A=new Float32Array(i);for(const F of y)S[F]++;function g(F,j,P){const V=Math.max(0,Math.min(1,(P-F)/(j-F)));return V*V*(3-2*V)}for(let F=0;F<i;F++){const j=Math.abs(e[3*F]),P=e[3*F+1],V=e[3*F+2],ee=g(-.19,-.53,P),le=g(.52,.74,V)*g(.13,.32,P),he=g(-.485,-.566,V-.042*g(.005,.142,P))*g(.118,.07,j),oe=g(.904,.77,V)*g(.55,.43,P)*g(.118,.184,j),me=g(.02,.5,V)*g(-.41,.01,P),ce=g(-.53,-.26,V)*g(.48,.07,V),H=g(-.29,-.01,V)*g(.37,.09,V),re=(.024+.021*ce-.019*H-.012*me)*(1-ee)+.005*ee,se=g(-.343,-.463,V)*g(-.52,-.486,V)*g(-.292,-.104,P)*g(.176,.071,P),W=Math.exp(-(((j-.113)/.097)**2+((P+.021)/.156)**2)),fe=Math.exp(-((j/.043)**2));L[F]=se*(.033*W-.02*fe)+((re*(1-le)+.007*oe*le)*(1-he)+.004*he)*g(-.719,-.64,P),A[F]=.91*g(.236,.111,P)*g(-.156,-.022,P)*g(-.556,-.516,V)*g(-.399,-.483,V)*g(.171,.091,j)*g(.001,.045,e[3*F]),L[F]*=1-g(.472,.558,P)*g(.51,.651,V)}const k=[];for(let F=0;F<i;F++)h[F]===3*F&&k.push(F*3);const M=new Int32Array(k);function R(){for(let F=0;F<3;F++){T.fill(0);for(let j=0;j<y.length;j+=2){const P=y[j],V=y[j+1];T[P]+=z[V],T[P+1]+=z[V+1],T[P+2]+=z[V+2],T[V]+=z[P],T[V+1]+=z[P+1],T[V+2]+=z[P+2]}for(let j=0;j<M.length;j++){const P=M[j],V=S[P]*.68,ee=T[P]+V*z[P],le=T[P+1]+V*z[P+1],he=T[P+2]+V*z[P+2],oe=1/Math.sqrt(ee*ee+le*le+he*he+1e-20);z[P]=ee*oe,z[P+1]=le*oe,z[P+2]=he*oe}}}const _=[],I=new Map;for(const F of M){const j=e[F+1],P=e[F+2];if(j<-.707||j>.506||P<-.738||P>.771)continue;const V=g(-.63,-.543,j)*g(.24,.086,j),ee=V*g(.122,.325,P)*g(.716,.632,P),le=g(.103,.184,Math.abs(e[F]))*g(-.279,-.103,j)*g(.26,.132,j)*g(-.182,-.012,P)*g(.431,.254,P),he=V*g(.073,-.094,P)*g(-.536,-.44,P)+.106*g(-.738,-.642,P)*g(-.493,-.57,P),oe=g(.156,.264,j)*g(.506,.417,j)*g(.191,.39,P)*g(.693,.589,P),me=g(-.063,.028,j)*g(.284,.174,j)*g(.427,.597,P)*g(.771,.709,P),ce=V*g(-.557,-.425,P)*g(.718,.624,P)*g(-.521,-.347,j),H=g(-.483,-.61,j)*g(-.707,-.657,j)*(P>.09?g(.54,.473,P):g(-.401,-.472,P));if(ee+he+oe+me+ce+H+le>0){const re=[];I.set(F,re);const se=ee*g(-.074,-.184,j)*g(-.392,-.254,j)*g(.654,.502,P),W={k:F,ribs:le,fore:ee,rear:he,nape:oe,collar:me,moving:ce,cuff:H,elbow:se,ring:re,mix:0};_.push(W)}}for(let F=0;F<y.length;F+=2){const j=y[F],P=y[F+1];I.get(j)?.push(P),I.get(P)?.push(j)}const C=Ns(s.array,_),U=[],G=[];for(const{k:F,cuff:j}of _){const P=Math.abs(e[F]),V=e[F+1],ee=e[F+2],le=e[F]>0?1:-1;if(ee>.09){const he=g(.291,.409,ee)*g(-.246,-.368,V)*g(-.634,-.578,V),oe=g(-.252,-.323,V)*g(-.432,-.341,V)*g(.409,.531,ee),me=g(.103,.211,P)*g(.312,.478,ee)*g(.717,.568,ee)*g(.149,-.035,V)*g(-.251,-.124,V),ce=g(.026,.126,P)*g(.278,.187,P)*g(.469,.626,ee)*g(.763,.693,ee),H=g(.147,-.021,V)*g(-.234,-.104,V),re=g(.077,.203,P),se=g(-.17,-.256,V),W=g(-.46,-.32,V),fe=g(.26,.433,ee),de=g(.237,.362,ee),xe=g(.53,.396,ee),ve=g(-.034,-.152,V),ae=g(-.292,-.218,V);(j||he||oe||me||ce*H||re*se*W*fe||de*xe*ve*ae)&&U.push({k:F,x:P,side:le,cuff:j,wrist:he,fold:oe,drape:me,roll:ce,hinge:H,crook:re,arm:se,pit:W,tip:fe,chest:de,back:xe,upper:ve,lower:ae,elbow:g(-.531,-.373,V),lean:.057-.018*g(.522,.614,ee),reach:g(.52,.373,ee),taper:g(-.336,-.505,V)})}else{const he=(1-o.attributes.coatSite.getX(F/3))*g(-.235,-.408,ee)*g(-.27,-.103,V)*g(.113,-.006,V),oe=g(-.001,-.16,ee)*g(-.56,-.461,ee)*g(.044,.175,P),me=g(-.331,-.162,V)*g(.077,-.042,V),ce=g(-.092,-.152,ee)*g(-.309,-.217,ee)*g(-.34,-.244,V)*g(-.066,-.134,V),H=g(.051,.117,P)*g(.18,.128,P)*g(-.413,-.49,ee),re=g(.006,.049,P)*g(.139,.077,P)*g(-.082,-.267,ee)*g(-.529,-.44,ee),se=g(-.173,-.259,V)*g(-.424,-.343,V);(j||he||oe||ce||H||re*se)&&G.push({k:F,x:P,side:le,cuff:j,seat:he,skirt:oe,glute:me,lap:ce,hollow:H,inner:re,shin:se,edge:g(.25,.139,P),leg:g(-.391,-.244,V),knee:2*g(-.243,-.146,V)-1,rim:g(-.328,-.159,ee),hip:g(-.13,-.016,V)})}}function N(F,j){const P=g(.054,.582,j.lie+.74*j.stretch),V=ae=>g(.523,.391,ae.bones[0].pos.y-ae.bones[2].pos.y),ee=Math.max(g(.054,.566,j.lie+j.sit),V(t[1]),V(t[3])),le=g(.59,.996,j.lie+j.sit),he=g(.19,.96,j.stretch),oe=g(.3,.96,j.sleep),me=g(.008,.956,j.walk),ce=g(.24,.76,j.sit)*(1-g(.895,.998,j.sit)),H=g(.21,.78,j.crouch)*Math.max(V(t[0]),V(t[2])),re=me+g(.003,.218,j.motion.bow)+.687*ce+H,se=1-g(.016,.56,j.lie+j.stretch+j.motion.waking),W=se*g(.057,.615,j.sit),fe=P||ee||re;for(const ae of _){const pe=ae.fore*P+ae.rear*ee+ae.nape*he+ae.collar*oe+ae.moving*re+ae.ribs*W+.58*ae.cuff*le+ae.elbow*se;ae.mix=fe||ae.elbow?.66*Math.min(1,pe):0}if(C(16),!P&&!ee)return;const de=g(.26,1,j.lie),xe=g(.71,.995,j.lie)*(1-g(.024,.623,j.sleep))*(1-g(.006,.47,j.knead)),ve=.024*de+.141*he*(1-he);if(ve||oe)for(const ae of U){const{k:pe,side:ge,x:Ae}=ae,Me=g(-.457,-.665,F[pe+1]),Pe=ae.cuff*de;F[pe+1]-=Pe*g(-.578,-.666,F[pe+1])*.038,F[pe]+=ge*Pe*(Ae-.14)*.099;const Ce=g(-.552,-.662,F[pe+1]);F[pe+1]-=ve*ae.fold;const je=de*ae.drape,ue=ge===j.motion.restSide;F[pe]+=ge*je*(ue?.001:.022),F[pe+1]-=je*(ue?.015:ae.lean),ue&&xe&&(F[pe+1]-=.031*xe*ae.roll*ae.hinge);const ne=de*ae.crook*ae.arm*ae.pit*ae.tip;F[pe]-=ge*ne*(ue?.006:.008),F[pe+2]+=ne*.015*ae.reach,F[pe+1]-=ne*.012,F[pe+1]-=.013*oe*ae.chest*ae.back*ae.upper*ae.lower,F[pe+1]-=Me*(ae.wrist*de*(.033*Ce+.026*ae.elbow)),F[pe]+=ge*ae.wrist*de*(Ae-.138)*.26*ae.taper}for(const ae of G){const{k:pe,side:ge,x:Ae,skirt:Me}=ae;if(le||de||oe){const Ce=g(-.457,-.665,F[pe+1]),je=ae.cuff*le;F[pe+1]-=je*g(-.578,-.666,F[pe+1])*.045,F[pe]+=ge*je*(Ae-.14)*.099;const ue=t[ge>0?3:1].bones[2].pos,ne=g(.011,-.097,F[pe+2]-ue.z);F[pe+1]-=Ce*(ae.seat*le*ne*ae.edge*(.078-.038*de));const Ze=g(-.268,-.548,F[pe+1])*ae.leg,Ee=g(.008,.074,ge*(F[pe]-ue.x)),qe=g(-.82,.68,ge*j.motion.settle),Ve=g(.085,.151,ge*(F[pe]-ue.x));F[pe]+=(.016*de+.009*oe)*ge*ae.glute*Me*Ee*ae.rim,F[pe+1]-=Ze*le*Me*((.031+.039*qe)*de*Ee+(.021+.061*de)*Ve);const Je=g(.276,.377,ge*F[pe])*g(-.469,-.636,F[pe+1]);F[pe]-=ge*de*Je*Me*.021}F[pe+2]+=(.011*oe+.004*de)*ae.lap*ae.knee,F[pe+2]+=de*ae.hollow*ae.hip*.019;const Pe=g(.32,.85,ge*j.motion.settle);F[pe]+=ge*ee*(.036*(1-le)+le*(.012+.018*de+.022*Pe))*ae.shin*ae.inner}}const D=32,Z=new Uint8Array(Math.ceil(m.length/D)),Q=Array.from({length:i},()=>[]);for(let F=0;F<y.length;F++){const j=Q[y[F]/3],P=Math.floor(F/(2*D));(!j.length||j[j.length-1]!==P)&&j.push(P)}const B=new Int32Array(i*3),X=new Int32Array(y.length);for(let F=0,j=0;F<i;F++)B[F*3]=j,X.set(Q[F],j),B[F*3+1]=j+=Q[F].length;function K(F){Z.fill(1);for(let j=0;j<6;j++){const P=j%2?-1:1;for(let V=P>0?0:Z.length-1;V>=0&&V<Z.length;V+=P){if(!Z[V])continue;Z[V]=0;const ee=V*D,le=Math.min(m.length,ee+D);for(let he=P>0?ee:le-1;he>=ee&&he<le;he+=P){const oe=y[he*2],me=y[he*2+1],ce=F[oe]-F[me],H=F[oe+1]-F[me+1],re=F[oe+2]-F[me+2],se=ce*ce+H*H+re*re,W=m[he];if(se<=W*W)continue;const fe=.49*(1-W/Math.sqrt(se));F[oe]-=ce*fe,F[oe+1]-=H*fe,F[oe+2]-=re*fe,F[me]+=ce*fe,F[me+1]+=H*fe,F[me+2]+=re*fe;for(let de=B[oe],xe=B[oe+1];de<xe;de++)Z[X[de]]=1;for(let de=B[me],xe=B[me+1];de<xe;de++)Z[X[de]]=1}}}}function te(F){z.fill(0);for(let j=0;j<p.length;j+=3){const P=p[j],V=p[j+1],ee=p[j+2],le=F[V]-F[P],he=F[V+1]-F[P+1],oe=F[V+2]-F[P+2],me=F[ee]-F[P],ce=F[ee+1]-F[P+1],H=F[ee+2]-F[P+2],re=he*H-oe*ce,se=oe*me-le*H,W=le*ce-he*me;z[P]+=re,z[P+1]+=se,z[P+2]+=W,z[V]+=re,z[V+1]+=se,z[V+2]+=W,z[ee]+=re,z[ee+1]+=se,z[ee+2]+=W}}function J(){for(let F=0;F<M.length;F++){const j=M[F],P=z[j],V=z[j+1],ee=z[j+2],le=1/Math.sqrt(P*P+V*V+ee*ee+1e-20);z[j]=P*le,z[j+1]=V*le,z[j+2]=ee*le}}function $(F,j){const P=g(.06,.51,j.sit+j.lie);for(let V=0;V<M.length;V++){const ee=M[V],le=L[ee/3]*(1-P*A[ee/3])*(1-.53*u[ee]*g(.208,.015,e[ee+1]));F[ee]+=z[ee]*le,F[ee+1]=Math.max(-.714,F[ee+1]+z[ee+1]*le),F[ee+2]+=z[ee+2]*le}}function ie(F,j,P,V){for(let ee=0;ee<i;ee++){const le=ee*3,he=h[ee],oe=ee*4;P[oe]=F[le]=F[he],P[oe+1]=F[le+1]=F[he+1],P[oe+2]=F[le+2]=F[he+2],P[oe+V+3]=u[he],P[oe+V]=j[le]=z[he],P[oe+V+1]=j[le+1]=z[he+1],P[oe+V+2]=j[le+2]=z[he+2]}}return function(j,P,V,ee){const le=s.array;K(le),N(le,ee),V(),b(le),te(le),J(),R(),$(le,ee),ie(le,n.array,j,P)}}function Fc(o){const t=o.attributes.position,s=o.index.array,n=new Map,a=[],e=new Map,i=[];for(let h=0;h<t.count;h++){const d=t.getX(h),c=t.getY(h),r=t.getZ(h),f=[d,c,r].map(p=>Math.round(p*1e5)).join("/");if(!n.has(f)){n.set(f,h);const p=Math.hypot((d-.109)/.042,(c-.356)/.044,(r-.912)/.057);p<1&&(e.set(h,new Set),i.push([h,.59*Math.min(1,(1-p)*3.3)]))}a.push(n.get(f))}for(let h=0;h<s.length;h+=3)for(let d=0;d<3;d++){const c=a[s[h+d]],r=a[s[h+(d+1)%3]];e.get(c)?.add(r),e.get(r)?.add(c)}for(let h=0;h<26;h++){const d=t.array.slice();for(const[c,r]of i){const f=e.get(c);for(let p=0;p<3;p++){let y=0;for(const m of f)y+=d[3*m+p];t.array[3*c+p]+=r*(y/f.size-d[3*c+p])}}}for(let h=0;h<a.length;h++)e.has(a[h])&&t.copyAt(h,t,a[h]);const l=(h,d,c)=>{let r=Math.max(0,Math.min(1,(c-h)/(d-h)));return r*r*(3-2*r)};for(let h=0;h<t.count;h++){const d=t.getX(h),c=t.getY(h),r=t.getZ(h),f=Math.abs(d);if(c<-.12&&r>-.56){const Z=r>.1,Q=l(-.12,-.32,c)*l(-.632,-.544,c)*l(.016,.071,f)*l(.09,.21,Math.abs(r-.08)),B=Z?.432+.055*l(-.182,-.491,c):-.282-.177*l(-.2,-.44,c),X=d-Math.sign(d)*(Z?.138:.143),te=l(.085,.008,Math.abs(c-(Z?-.514:-.435))),J=l(-.28,-.42,c)*l(-.614,-.551,c),$=l(-.213,-.294,c)*l(-.385,-.309,c),ie=l(-.504,-.568,c)*l(-.654,-.582,c),F=.095+.084*J-.047*te-.058*$+.076*ie,P=l(.012,-.05,r-B)*(Z?.007*$-.004*J:.014*te-.009*J),V=l(.016,-.052,r-B)*ie;t.setXYZ(h,d-F*X*Q,c+.004*V,r-((F-.015)*(r-B)+P)*Q+.005*V)}if(r<.495||c<.17)continue;const p=l(.495,.702,r)*l(.17,.295,c),y=l(.445,.31,c)*l(.028,.139,f),m=l(.894,.948,r)*l(.31,.373,c)*l(.53,.404,c),v=l(.51,.588,c)*l(.657,.577,c)*l(.163,.05,f)*l(.65,.81,r),u=l(.53,.687,c)*l(.07,.14,f),x=l(.351,.281,c)*l(.734,.894,r),w=l(.285,.411,c)*l(.475,.41,c)*l(.121,.192,f),b=l(.861,.918,r)*l(.46,.33,c),z=l(.092,.191,f)*l(.434,.324,c),T=l(.808,.921,r)*l(.106,.019,f)*l(.504,.413,c)*l(.338,.399,c),S=l(.424,.346,c)*l(.728,.903,r),L=f-.174-.21*(c-.611),A=.717+.605*(c-.615)-.41*L,k=l(-.044,-.001,r-A)*l(.091,.039,r-A)*l(.531,.59,c)*l(.717,.668,c)*l(.106,.157,f),M=Math.exp(-((L/.046)**2)),R=Math.exp(-(((L-.045+.12*(c-.613))/.012)**2)),_=c-.594+.24*L,I=Math.exp(-((_/.011)**2))+.6*Math.exp(-(((_-.03-.55*L)/.009)**2)),C=Math.exp(-(((L+.03-.16*(c-.61))/.009)**2)),U=Math.exp(-(((L-.005)/.026)**2+((_-.014)/.012)**2)),G=l(.071,.036,f)*l(.894,.929,r)*Math.exp(-(((c-.331+.118*f)/.005)**2)),N=Math.exp(-(((f-.046)/.035)**2+((c-.356-.17*f)/.022)**2))*l(.88,.924,r),D=k*(-.021*M+.015*R+.012*I+.015*C-.009*U)+.006*N-.0048*G;t.setXYZ(h,d*(1+p*(-.077*y-.091*z+.025*w+.034*u-.145*m)),c+.009*x+.017*u+.003*v+.004*m+.003*S,r+.007*m+.013*b-.001*x+.012*v-.012*u+.005*T+D)}Lc(t),Ur(o)}const be=(o=0,t=0,s=0)=>new nt(o,t,s),{sin:we,cos:Ue,PI:Zt,abs:Se,max:ye,min:Ie,exp:Ct,sqrt:Pn,hypot:io}=Math,tn=Zt*2,yt=o=>ye(0,Ie(1,o)),Le=(o,t,s)=>o+(t-o)*s;function E(o,t,s){let n=yt((s-o)/(t-o));return n*n*(3-2*n)}const zi=-.711,ja=be(1),ko=(o,t)=>o.applyAxisAngle(be(0,1),t),fo=(o=0,t=0,s=0)=>new On().setFromEuler(new Ni(o,t,s,"YXZ")),gn=(o,t,s)=>o.clone().lerp(t,s),Pc=(o,t)=>new On().setFromUnitVectors(o.clone().normalize(),t.clone().normalize()),dn=.113,bo=18;function Bo(o){const t=new St,s=o.clone();return{p:o,m:t,pos:s,set(n,a=fo(),e=be(1,1,1)){s.copy(n),t.compose(n,a,e);const i=t.elements;for(let l=0;l<3;l++)i[l+12]-=i[l]*o.x+i[l+4]*o.y+i[l+8]*o.z},link(n,a,e){const i=e.p.clone().sub(o),l=a.clone().sub(n),h=Pc(i,l);this.set(n,h);const d=i.clone().normalize(),c=l.length()/i.length()-1,r=d.clone().applyQuaternion(h).multiplyScalar(c),f=new St().set(r.x*d.x,r.x*d.y,r.x*d.z,-r.x*d.dot(o),r.y*d.x,r.y*d.y,r.y*d.z,-r.y*d.dot(o),r.z*d.x,r.z*d.y,r.z*d.z,-r.z*d.dot(o),0,0,0,0);for(let p=0;p<16;p++)t.elements[p]+=f.elements[p]}}}function Ic(o,t,s,n,a,e){const d=.587/o.lounge,c=Ue(o.lounge),r=we(o.lounge),f={c,s:r,dx:d*(1-c)+-.206*r,dz:.381-d*r- -.206*c},p={};function y(x){if(x<=-.206)return f;const w=(.381-x)/d;return p.c=Ue(w),p.s=we(w),p.dx=d*(1-p.c)+x*p.s,p.dz=.381-d*p.s-x*p.c,p}const m=o.lounge*(.017+.023*o.tuckIn),v=(x,w)=>o.unweight*E(-.361,-.105,x)*E(.241,.067,x)*E(-.319,-.604,w)-m*E(-.458,-.165,x)*E(.372,.078,x)*E(-.561,-.074,w);function u(x){for(const L of t){const A=L.pos,g=L.m.elements,k=s.bones.includes(L)?-.206-1:A.z;if(k>=.381)continue;const{c:M,s:R,dx:_,dz:I}=y(k),C=v(k,A.y);A.set(M*A.x-R*A.z+_,A.y+C,R*A.x+M*A.z+I);for(let U=0;U<16;U+=4){const G=g[U],N=g[U+2];g[U]=G*M-N*R,g[U+2]=G*R+N*M}g[12]+=_,g[13]+=C,g[14]+=I}if(!x)return;const{position:w,normal:b,coatSite:z}=n.attributes,T=w.array,S=b.array;for(let L=0;L<w.count;L++){const A=L*3,g=L*4,k=T[A],M=T[A+2],R=z.array[L*2]>0?-.206-1:M;if(R>=.381)continue;const{c:_,s:I,dx:C,dz:U}=y(R);a[g]=T[A]=_*k-I*M+C,a[g+1]=T[A+1]+=v(R,T[A+1]),a[g+2]=T[A+2]=I*k+_*M+U;const G=1-k/d*E(-.206,-.206+.117,R)*E(.381,.381-.117,R),N=S[A],D=S[A+2]/G,Z=g+2*e;a[Z+3]=1-G,a[g+e]=S[A]=_*N-I*D,a[g+e+2]=S[A+2]=I*N+_*D;const Q=a[Z],B=a[Z+2]*G;a[Z]=_*Q-I*B,a[Z+2]=I*Q+_*B}}return{pelvis:f,apply:u}}function Da(o){const t=new Xa([[-.427,.183],[-.552,.116],[-.584,-.018],[-.616,-.132],[-.686,-.257],[-.803,-.317],[-.877,-.306],[-.934,-.269]].map(([y,m])=>be(0,m,y))),s=o??Array.from({length:bo+1},(y,m)=>Bo(t.getPointAt(m/bo))),n=s.map((y,m)=>t.getTangentAt(m/bo)),a=()=>({value:0,velocity:0}),e=s.map(()=>({bend:a(),turn:a(),wrap:a()}));function i(y,m,v,u){f&&(y.value=m);const x=y.value-m,w=y.velocity+v*x,b=Ct(-v*u);return y.value=m+(x+w*u)*b,y.velocity=(y.velocity-w*v*u)*b,y.value}function l(y,m,v,u,x){let w=1/0,b=0;for(let T=0;T<bo;T++){const S=s[T].p,L=s[T+1].p,A=L.clone().sub(S),g=yt(y.clone().sub(S).dot(A)/A.lengthSq()),k=gn(S,L,g),M=y.distanceToSquared(k);M<w&&(b=T+g,w=M)}u[2*x]=v,u[2*x+1]=b/bo;const z=Ie(bo-1,Math.floor(b));return m(s[z],v*(1-b+z)),m(s[z+1],v*(b-z)),gn(n[z],n[z+1],b-z)}const h=a(),d=a(),c=a();let r=0,f=!0;function p(y,m,v,u,x){const{sit:w,lie:b,sleep:z,walk:T,alert:S,pleasure:L,annoy:A,lift:g,yawRate:k,tailFlick:M}=m;r+=v*(1.55+1.45*T+1.9*A);const R=yt(w+b),_=L*.32+g*.38,I=.26+T*.073+_+S*.087-.39*m.crouch+.11*m.motion.arch+.214*m.motion.carry+(m.meet?.tail||0),C=Le(yt(I),.427,m.motion.raise)*(1-R),U=E(.08,.814,m.crouch),G=3.345+.159*Ue(.71*r),N=m.hunt?m.hunt.wind+.26*m.hunt.load-.38*m.hunt.stroke:0,D=ye(-1.87,Ie(1.87,k)),Z=i(h,D,10.31,v),Q=Se(Z)*.53,B=m.toy&&m.hunt,X=B?B.kind?m.strikeSide:Math.sign(B.line||0):0,K=i(d,-(X||0)*(.38+.48*yt(N)),4.94,v),te=i(c,E(.078,.74,Se(M))*R*(1-z),13.5,v),J=tn*(m.motion.cycle-.28);let $=s[0].p.clone().applyMatrix4(y.m);const ie=be(1),F=be();for(let j=0;j<=bo;j++){const P=j/bo,V=e[j],ee=E(.6-.14*m.motion.raise,1,P),le=1/(.022+.413*P*P*(1+.27*m.motion.waking)),he=Le(R,i(V.wrap,R,le,v),.86),oe=ye(0,he-R),me=1-he,ce=E(.015,.221,R-he)*E(.411,.908,P),H=.14*we(.93*r-P*3.7)+.071*Ue(.47*r-P*4.5),re=.16*Ue(6.77*P+.35)-.113+.36*E(.73,1,P),se=-.32+C*1.98+(.56-C*.8)*Ue(5*P)-ee*(.24+C*1.34)+(1-E(.37,.83,C))*re+H*P+.27*T*(1-.74*ee),W=.68+.061*m.crouch+.076*we(.86*r-1.7*P),fe=.022+.245*T+.57*C-W*we(G*P)+.133*ee+.45*H*P,de=(.157*w-.365)*(1-E(.158,.424,P))-.154+.11*ee-.46*w*(1-E(.045,.285,P));let xe=Le(Le(se,fe,U),de,he)+(.1+.14*A)*we(r-P*4)*P*(1-.8*R);xe-=(1.27-.37*m.motion.waking)*oe*(.46+we(Zt*P));const ve=.21+m.motion.carry+.63*we(r*.65-P*2)*(.32+P*.61);let ae=Le(ve*(1-.42*U)*(1-.47*Q),.098+E(.035,.537+.023*w,P)*3.161+.312*ee+.12*m.motion.settle*E(.45,.89,P)+.105*ee*Ue(.739*r)*(1-z),he);u&&(ae-=m.motion.lounge*E(.095,.755,P)*(.4+.42*ee)),ae+=m.motion.shimmy*.29*(1-P),ae+=.17*we(r*1.3-P*3)*P*(1-.95*R)+ee*(M*(1-.8*z)+.22*we(r*2-P*5)*(1-z)*(1-.68*R)),xe+=ee*(.12*we(r*1.8)*(1-z)+.26*M)+A*.25*we(r*3-5*P),ae-=.13*oe*we(Zt*P);const pe=Ue(J+.69-.92*P),ge=me*T*(1-.76*U);ae+=me*P*(.217+.287*P)*(D*.63+Z*.37)*(1-.51*U)-.137*ge*pe,ae+=me*U*K*(.11+.607*we(2.39*P)),xe+=me*U*K*K*.37*ee,xe+=.25*ge*(Ue(4.88*P+.19*we(.7*r))-.142*pe),xe+=me*U*N*(.59*ee-.127*we(Zt*P)),xe+=me*(.36*m.motion.coil*ee-.18*m.motion.burst*we(Zt*P)+.25*m.motion.brake*(1-P));const Ae=m.motion.raise*(1-R)*yt(1-1.11*oe),Me=yt(Ae+1.374*(P-.48)*Ae*(1-Ae)),Pe=1.035+2.62*E(.014,.995,P)+.12*we(r-.7*P);xe=Le(xe,Pe,Me),xe-=1.48*ee*oe*we(Zt*m.motion.raise)*(1-R),ae=Le(ae,.19*m.motion.lead+.22*we(r-1.81*P)+.14*M,Me),ae+=m.motion.lead*.39*we(Zt*Ae)*P,x&&(xe=Le(xe,x.tail+(.325+x.curl)*P*P,x.focus),ae*=1-.86*x.focus);const Ce=1-E(.008,.213,P);xe-=Ce*(.87*ye(0,xe-.31)+.19*Ie(0,xe+.28)),ae*=1-.72*Ce*(1-R),xe+=.547*ce+.344*ee*te;const je=25-15*P,ue=i(V.bend,xe,je,v),ne=E(.061,.48,R-he)*E(.12,.58,P),Ze=i(V.turn,ae,je*(1-.35*ne),v);F.set(we(Ze)*Ue(ue),we(ue),-Ue(Ze)*Ue(ue));const Ee=j<2?.056:.084,qe=zi+.069-.014*P-.004*R,Ve=E(.63,.99,R)*E(.235,.45,P);if(F.y=Le(F.y,Ie(F.y,ye(-.5,(qe-$.y)/Ee+.006)),Ve*(1-.92*ee*te)*(1-.977*ce)),P>.314&&$.z>-.667&&$.y<y.pos.y+.27){const Te=E(-.08,.35,$.z),De=E(.073,-.324,$.z),$e=.319-.061*Te+R*(.034+.052*De-.016*Te)+.029*m.motion.settle,Ne=Math.sign($.x||1),He=E(-.667,-.555,$.z),et=Ie(.77,($e-Se($.x))/Ee);F.x+=Ne*He*ye(0,et-Ne*F.x)}if(F.normalize(),u&&P>.625){const{c:Te,s:De,dx:$e,dz:Ne}=u,He=$e+Te*$.x-De*$.z,et=Ne+De*$.x+Te*$.z,ft=Te*F.x-De*F.z,gt=De*F.x+Te*F.z,Xe=(.34-He)/Ee;let dt=Xe;for(let ut=1;ut<bo-j;ut++)dt=ye(dt,Xe/(1+ut)-.093*ut);const Rt=dt-ft;if(et>-.03&&Rt>-.16&&gt>-.56){const ut=E(.08,.336,De)*E(-.03,.17,et)*E(-.56,.11,gt),eo=io(ft,gt),Fe=Rt>.16?Rt:(Rt+.16)**2/.64,at=Math.asin(ye(-1,Ie(.72,(ft+Fe)/ye(.001,eo)))),wt=Le(Math.atan2(ft,gt),at,ut);F.x=eo*(we(wt)*Te+Ue(wt)*De),F.z=eo*(Ue(wt)*Te-we(wt)*De)}}if($.y<qe+.352){let Te=(qe-$.y)/Ee;for(let Ne=1;Ne<=Ie(6,bo-j);Ne++){const He=.01344*Ne*(Ne+1)*.5;Te=ye(Te,(qe-.014*Ne/bo-$.y-He)/(Ee+.084*Ne))}const De=.29*(1-E(.57,.96,R)),$e=De-Se(F.y-Te);if($e>0&&(Te=ye(Te,F.y)+$e*$e/(4*De)),F.y<Te){F.y=Ie(1,Te);const Ne=Pn((1-F.y*F.y)/ye(1e-5,F.x**2+F.z**2));F.x*=Ne,F.z*=Ne}}if(w>.72&&j>=7){const Te=E(.72,.992,w);F.y=Le(F.y,ye(-.54,Ie(.54,(qe-$.y)/Ee)),Te);const De=Pn((1-F.y*F.y)/ye(1e-10,F.x**2+F.z**2));F.x*=De,F.z*=De}m.tailBounds&&yc(m,$,F,Ee),ie.addScaledVector(F,-ie.dot(F)).normalize();const Je=new St().makeBasis(ja,ja.clone().cross(n[j]),n[j].clone().negate()),_e=new St().makeBasis(ie,ie.clone().cross(F),F.clone().negate());s[j].set($,new On().setFromRotationMatrix(_e.multiply(Je.transpose()))),$.addScaledVector(F,Ee)}f=!1}return{weight:l,update:p,bones:s}}const Cc=4.008,jc=.537+dn,Hs=.048,Na=.252,In=o=>E(.298,.987,o.sit);function Es(o,t,s){const n=o*(t?.138:.143),a=s??(t?[[.47,.083],[.439,-.22],[.488,-.535],[.537,-.647]]:[[-.325,.068],[-.28,-.199],[-.469,-.435],[-.405,-.645]]).map(([D,Z])=>Bo(be(n,Z,D))),[e,i,l,h]=a,d={reach:0,press:0,curl:0,release:0},c=h.p.clone(),r=h.p.clone(),f=h.p.clone(),p=be(),y=be(),m=be(),v=be();let u=0,x=!1,w=1,b=1,z=0,T=0,S=0,L=!1,A=!1,g=0,k=0,M=0,R=0,_=0,I=0,C=0;const U=D=>Math.atan2(we(D),Ue(D));function G(D,Z,Q){const B=E(t?-.145:-.093,t?-.298:-.3,D.y),X=E(t?-.463:-.328,t?-.582:-.49,D.y),K=E(-.558,-.646,D.y-.24*(D.z-(t?.537:-.405)));Z(e,Q*(1-B)),Z(i,Q*(B-X)),Z(l,Q*(X-K)),Z(h,Q*K)}function N(D,Z,Q,B,X,K){const te=D.padLimit??4.008,J=t?dn:-dn,{walk:$,lie:ie,sit:F,stretch:j,step:P,heading:V,pos:ee}=D;K&&(A=L=!1,w=b=1,R=0,u=t&&D.mode==="sit"&&F>.8?1:0);const{cycle:le,cadence:he}=D.motion,oe=D.motion.gallop||0,me=(o===1?0:.5)+(t?.23+.226*oe:0),ce=(le-me+2)%1,H=(t?.611:.599)-.041*D.motion.pivot-.024*E(.7,1.7,Se(P))-.224*oe;let re=0;const se=h.p.clone();se.z+=J;const W=D.motion,fe=W.paws[(o>0?2:0)+(t?0:1)],de=o===W.restSide?.465:0,xe=de&&u?.088*u*E(.451,.652,ie)*E(.936,.652,ie):0,ve=t?Ie(1,ie+(W.wristFold??W.waking)+xe):ie+F,ae=fe.fromRest||0,pe=E(de+.044,de+.485,ve),ge=Le(pe,1,ae),Ae=E(de,de+.529,ve),Me=t?(1-ae)*pe*(1-fe.extend)+(fe.remaining||0):ge,Pe=t&&o===W.restSide?Me:0;se.z+=o*(t?.026:-.029)*(1-ge)*(t?1-fe.extend:1),se.z+=fe.z+(t?Me*.298-.209*Pe:ge*.454),t&&(se.x-=W.restSide*(.024*Me+.061*Pe));const Ce=t&&D.maddie&&!D.deckTuck,je=Ce?0:E(.014,.687,D.sleep),ue=Pe*je,ne=t?Me-Pe:0;se.z+=.158*ue+.042*(Pe-ue)-.032*ne;const Ze=t&&D.deckTuck||0;se.z-=Ze*(.218*ne+.112*Pe+.046*u*(1-ge)),se.x-=o*(.024*ne+.026*ue),se.y+=Pe*.029*we(Zt*je),se.x+=o*fe.extend*(t?.027:0),se.y+=fe.lift,se.x+=o*(t?.032*Me:.031*ge),se.y+=(t?.077*(1-ae):.061)*we(Zt*Ae);const Ee=fe.knead,qe=Ee?.ahead||0,Ve=Ce?E(.28,.652,W.waking):0,Je=Ce?E(.51,1,Pe)*(1-E(0,.81,qe)):0,_e=Je*(1-Ve),Te=Ce?ne*(1-qe):0;if(Ce&&(se.y+=.034*Je*we(Zt*Ve),se.z-=.112*_e+.055*Te,se.z+=.086*Pe*qe*(1-qe),se.x-=o*(.014*_e+.006*Te)),t){const ze=o===W.restSide,Be=D.mode==="nap"||D.mode==="lie",st=B.foot.pos.y-B.foot.p.y<.001,ht=!fe.lift&&!fe.extend&&h.pos.y-h.p.y<.001,zt=D.mode==="sit"&&F>(ze?.385:.667)&&st&&ht;if(ge===1&&!ae?u=D.mode==="sit"?1:0:zt||u&&(Be||D.mode==="sit")?u=Ie(1,u+Q/.176):!Be&&D.mode!=="sit"&&F<(ze?.771:.992)&&(u=ye(0,u-Q/.173)),u){const xt=E(.087,.913,u)*(1-ge);se.z-=(.205+(ze?.027:-.019))*xt,se.x-=o*(ze?.015:.004)*xt,se.y+=.062*we(Zt*E(0,1,u))*(1-ge)}Object.assign(d,Ee),se.x+=o*(.043*Pe-.019*ne)*qe,se.y+=.064*Ee.lift-.004*d.press,se.z+=(.113+.104*Pe)*qe}const De=ze=>ko(ze,V).add(ee),$e=ze=>(ze.x=ye(-te,Ie(te,ze.x)),ze.z=ye(-te,Ie(te,ze.z)),ze),Ne=!D.leap&&!u&&W.gait>0&&Ae<.017&&W.reach<.018&&fe.lift<1e-4;if(K&&Ne){const ze=H*.5-Ie(ce,H);se.z+=ye(-.44,Ie(.44,P*ze/ye(1,he)))}if(!Ne||!A){se.x=ye(.061,Ie(.446,se.x*o))*o;const ze=Ue(V),Be=we(V),st=(zt,xt)=>Se(xt)<.001?2:(te-Math.sign(xt)*zt)/Se(xt),ht=se.z>=0?1:-1;se.z=ht*Ie(Se(se.z),st(ee.x+ze*se.x,ht*Be),st(ee.z-Be*se.x,ht*ze))}if(A&&!Ne&&(m.copy(L?v:c).sub(ee),ko(m,-V).sub(se),R=U(_-V),x=t&&W.gatherPads,w=W.gatherPads&&!t&&o===W.lead?-1.16:0),!Ne)c.copy(De(se.clone())),_=V,A=!1,L=!1;else if(!A){const ze=De(se.clone());(K||c.distanceToSquared(ze)>.008||c.y>h.p.y+.001)&&(c.copy($e(ze)),_=V),c.y=h.p.y,A=!0}const He=ko(c.clone().sub(ee),-V),ft=o*He.x<-.016||o*He.x>.385||He.z<h.p.z+J-.393||Se(U(V-_))>.485?Ie(.505,H):H,gt=!t&&D.mode==="walk"&&ve>=.019;if(Ne&&ce>Ie(.48,H)&&(L||!gt&&ce>=ft&&(K||ce<.777)&&W.gait>.395)){const ze=!L;ze&&(L=!0,g=K?ft:ye(ft,ce-Q*he),r.copy(c),I=_),re=yt((ce-g)/(1-g)),ze||D.mode==="play"||D.mode==="stretch"?S=D.targetStep:S+=ye(-Q*26,Ie(Q*26,D.targetStep-S));const Be=E(.33,1.25,Se(S)),st=(1-ce+.485*H)/Le(he,ye(1.34,D.pace),Be),ht=E(.14,1.68,Se(D.yawRate))*(1-Be*.53),zt=Le(P,S,.68-.48*W.turnOut),xt=Math.sign(W.bearing)*Ie(.69,Se(W.bearing)*1.06,st*.82*ye(Se(D.yawRate),1.28)),bt=Le(ye(-.68,Ie(.68,D.yawRate*Ie(st,.52-.27*Be))),xt,W.turnOut),oo=zt*st;p.copy(h.p),p.z+=J+o*(t?.026:-.029)*(1-$),p.x*=1-.155*$+.66*ht+(t?.166*W.turnOut:0),p.z-=o*Math.sign(D.yawRate)*ht*(t?.126:.095),ko(p,V+bt).add(ee),p.x+=oo*we(V+bt*.5),p.z+=oo*Ue(V+bt*.5);const Co=ze?1:E(.81,.32,re)*(1-Ct(-24*Q)),sn=ko(p.clone().sub(B.planted),-V-bt),vs=E(t?.498:.385,t?.253:.155,Se(sn.z));if(sn.x+=o*Ie(.11+.31*E(1.67,.68,Se(D.yawRate)),ye(0,.182-o*sn.x))*vs,f.lerp(ko(sn,V+bt).add(B.planted),Co),t&&D.toy){const kn=D.toy.x-f.x,ga=D.toy.z-f.z,Ts=we(V+bt),As=Ue(V+bt),xa=kn*Ts+ga*As,ya=ye(0,.29-xa)*E(.402,.204,Se(kn*As-ga*Ts))*E(-.45,-.17,xa);f.x-=Ts*ya,f.z-=As*ya}const Vn=B.planted,bs=f.x-Vn.x,ks=f.z-Vn.z,fa=Pn(bs*bs+ks*ks),da=t?.244:.226;if(fa<da){const kn=da/ye(1e-4,fa)-1;f.x+=bs*kn,f.z+=ks*kn}$e(f),C+=U(V+bt-C)*Co;const ua=r.distanceTo(f)+.073*Se(U(C-I)),Fi=Ie(t?.124:.103,.022+ua*.118)+.024*ht+.038*W.burst;k=Le(k,Fi*E(.001,.008,ua),Co);const Hn=E(.037,.957,re),pa=Hn+.22*Hn*(1-Hn)*(1-2*Hn);c.lerpVectors(r,f,pa);const vn=f.x-r.x,bn=f.z-r.z,Ms=Vn.x-r.x,zs=Vn.z-r.z,Gn=yt((Ms*vn+zs*bn)/ye(1e-5,vn*vn+bn*bn)),ma=(Ms-Gn*vn)**2+(zs-Gn*bn)**2,Pi=o*((Gn*vn-Ms)*Ue(V)-(Gn*bn-zs)*we(V)),Ii=Ie(.224,ye(0,.227-Pi))*E(.109,.049,ma);M=Le(M,Ii,Co),k=ye(k,.16*E(.061,.017,ma)),_=I+U(C-I)*pa}else L&&(c.copy(f),_=C,L=!1),re=0;const Xe=we(Zt*re)*(1.19-.42*re),dt=Xe*E(.02,.113,k),Rt=E(.009,.103,Xe*k),ut=dt*E(.848,.447,re),eo=E(.604,.795,re)*E(.97,.828,re)*E(.035,.089,k),Fe=Ne?ko(c.clone().sub(ee),-V):se;if(!Ne&&w<1&&(x&&D.mode==="stretch"?w=fe.extend:w=Ie(1,w+Q/.173),Fe.addScaledVector(m,1-E(.041,.946,w)),!x||D.mode!=="stretch")){const ze=W.gatherPads?.041*E(.002,.043,m.length()):.046*E(.011,.086,m.length());Fe.y+=ze*we(Zt*ye(0,w))*E(.118,.014,m.y)}if(Fe.y+=Xe*k,Fe.x+=o*.018*Xe*E(.007,.04,Xe*k),Xe){const ze=t?Ie(.218,ye(0,.157-o*Fe.x))*E(.15,.68,D.crouch):0,Be=Ie(ye(M,ze),ye(0,.339-o*Fe.x));Fe.x+=o*Be*Xe*Xe*(1.82-.82*Xe)*E(.006,.06,k)}const at=Ne?U(_-V):R*(1-E(0,1,w));if(t&&D.toy&&re>0){const ze=ko(D.toy.clone().sub(c),-V),Be=io(ze.x,ze.z),st=ye(0,.225-Be)*E(.001,.014,Xe*k)/ye(.001,Be);Fe.x-=ze.x*st,Fe.z-=ze.z*st}Ne&&L&&De(v.copy(Fe));const wt=t&&D.toy&&o===D.strikeSide&&(D.swat||D.pawLift);if(wt)Fe.y=Le(Fe.y,h.p.y,D.swat)+D.pawLift,Fe.x=Le(Fe.x,D.reachX,D.swat),Fe.z=Le(Fe.z,D.reachZ,D.swat),y.copy(Fe),z=D.pawLift,T=D.swat,b=D.swat>.012||D.pawLift>.004?0:1;else if(b<1){b=Ie(1,b+Q/.19);const ze=.047*we(Zt*b)*E(.035,.23,Fe.distanceTo(y));Fe.lerp(y,1-E(0,1,b)),Fe.y+=ze}const Vt=t&&(o===D.meet?.paw?.side?D.meet.paw:D.meet?.brace);if(Vt){const{weight:ze,x:Be,y:st,z:ht}=Vt;Fe.x=Le(Fe.x,Be,ze),Fe.y=Le(Fe.y,st-.727,ze),Fe.z=Le(Fe.z,ht,ze),Vt.grip&&Object.assign(d,Vt.grip)}const jt=X?.pad?.(t,o);jt&&(Fe.x+=jt.x??0,Fe.y+=jt.y,Fe.z+=jt.z),t&&(W.frontPads??=[be(),be()],De(W.frontPads[o>0?1:0].copy(Fe)));const Ht=wt?1:1-E(0,1,b),lt=Ht*z,Mt=E(.15,1.21,D.crouch)*(1-yt(ie+j+W.waking)),uo=t?E(.8,.05,$+ie+j+Mt+W.waking):0,to=Fe.z-h.p.z-J,ct=e.p.clone().applyMatrix4(Z.m);ct.x+=(Fe.x-n)*.31*$*(t?1-.81*Mt:1);const Vo=E(.001,.119,ce)*E(.336,.153,ce),Gt=E(.29,.521,ce)*E(.773,.553,ce);if(ct.y+=$*((t?.024:.021)*Ue(tn*(ce-.35))-.021-.028*Vo+.021*Gt),ct.z+=$*(to*(t?.412:.22)+.026*we(tn*(ce+.154))),ct.x+=o*(t?.014*ie:.011*(ie+F)+.023*W.burst*E(.31,.093,to)),t){const ze=In(D),Be=o*ze*W.seatLoad;ct.y-=ze*(Hs+.0135+.011*W.offerChin)+.008*Be,ct.x-=.021*ze*W.seatLoad,ct.z-=.022*ze*W.offerChin-.009*Be,ct.y+=fe.lift*.22+o*.025*W.shift+.35*lt,ct.z+=.056*fe.extend+.049*Ht*T+.042*ut,ct.y+=.031*dt+.028*Ee.lift-.012*d.release-.017*d.press,ct.z+=.04*qe-.024*Ve*Me}else ct.z-=.058*fe.extend;const Re=Fe.clone(),To=Le(yt(ie+F),ge,.51),Io=we(Zt*ge),Yt=t?0:E(.02,.632,ve)*(1-ge),Oe=t?0:E(.926,.428,ve)*E(.077,.757,ge);t?Re.x+=o*(.011*Me+.089*Pe-.008*ue):Re.x+=.028*W.settle+o*(.045*Io-.008*(ie+F));const Qe=(t?.612*Rt*ut-.088*eo:Rt*dt*(.847-1.09*re))+(jt?.roll??0)+(Vt?.flex??0),tt=Vt?.wrist??Qe*.619,pt=yt(ie+j+.69*W.waking);Re.z+=t?Le(-.049*Ue(tt)+.115*we(tt),-.153,pt):Le(-.08,-.258,To)-.048*ie-.078*$*Xe,Re.y+=t?Le(.124*Ue(tt)+.049*we(tt),.015,pt):Le(.25,-.005,To);const We=$*(Gt-.45*Vo);if(t)Re.x+=o*(.031*(Pe-ue)+.023*ne),Re.z+=.009*We-.021*Mt*ut,Re.z+=.052*Pe-.043*ue-.073*fe.lift-.28*lt,Re.z+=Ze*(.054*ne+.038*Pe),Re.x+=o*(.016*_e+.009*Te),Re.z+=.11*_e+.049*Te,Re.y-=.023*Mt+.21*lt,Re.x+=o*(.012*Mt+(.16-.21*E(.112,.317,o*Fe.x))*lt-.008*uo),Re.y+=.007*Me-.007*ue-.009*ne,Re.y-=.018*j+.022*ie,Re.z-=(.011+.045*Pe)*qe,Re.x+=o*(.017-.069*Pe)*qe,Re.y+=.026*d.curl-.003*d.release-.024*Ee.lift;else{const ze=In(D);Re.x+=o*.024*ze,Re.z+=.008*ze+.072*Yt-.036*Oe,Re.y+=.061*Oe+.003*Yt,Re.z+=.139*fe.extend+.053*We+.024*dt,Re.y-=.022*fe.extend+.021*Vo*$+.025*dt}const it=t?$*E(.018,-.15,o*Fe.x)*E(.003,.069,Xe*k):0;let Dt=0;if($>.025){const ze=ko(B.planted.clone().sub(ee),-V),Be=Fe.z-ze.z,st=E(.199,-.009,o*(Fe.x-ze.x))*E(.418,.244,Se(Be))*E(.025,.46,$);Dt=st*(E(-.158,.158,Be)*2-1),t?(Re.x+=o*(.043*st+.071*it+.097*Mt*E(.027,-.143,o*Fe.x)),Re.z+=.039*Dt):(Re.x+=o*(.061*st+.089*E(.067,-.131,o*Fe.x)*E(.025,.48,$)),Re.z+=.045*Dt)}if(X&&t){const ze=E(.628,.428,Re.distanceTo(ct))*(X.brace??X.focus);ct.y+=.131*ze,ct.x+=o*.061*ze}const vt=t?.367:.297,Pt=t?.356:.363,co=Re.clone().sub(ct),Wt=ye(1e-4,co.length()),Ao=yt((vt*vt-Pt*Pt+Wt*Wt)/(2*Wt*Wt)),po=vt*vt-Ao*Ao*Wt*Wt,yn=Pn(.5*(po+Pn(po*po+16e-6))),nn=be(0,co.z,-co.y).normalize();if(nn.z<0&&nn.negate(),t){const ze=E(.17,.051,o*Re.x),Be=$*E(.242,.478,to)*E(.228,.083,o*Fe.x),st=(.091+.097*E(.07,-.093,o*Re.x)+.33*Be)*Mt+(.39+1.27*ze)*lt;nn.applyAxisAngle(co.clone().normalize(),o*st)}const Lt=gn(ct,Re,Ao).addScaledVector(nn,yn*(t?-1:1));Lt.x+=o*(.019*uo+.03*it);const Zo=yt(ie+(t?j+.68*W.waking:F)),lo=t?be(n*(1.2+.159*ie),-.611+.063*j,.276+.253*j+.2*j*fe.z-.043*Pe+.052*ue):be(n*1.17+.047*W.settle,-.322-.119*ie+.017*W.settle*o,-.031+.088*F);if(!t){const ze=In(D),Be=.58+.42*o*W.restSide;lo.x+=o*(.036+.031*Be)*ze,lo.z+=(.083+.015*Be)*ze,lo.y-=(.028+.015*Be)*ze}if(lo.z+=J+.034*ne+.017*(Pe-ue),lo.z-=Ze*(.084*ne+.057*Pe),t){const ze=E(.11,.86,j)*E(.06,.58,to);lo.lerp(gn(ct,Re,.487).add(be(0,-.021,0)),ze)}if($>.001){const ze=E(.112,-.077,o*Fe.x);Lt.x+=o*ze*(t?.108:.079)*E(.011,.35,$),Lt.z+=.041*Dt}t&&(lo.z+=.069*qe,lo.y+=.022*Ee.lift);const qn=t?E(.371,.748,W.waking)*E(.001,.339,fe.extend):0,Un=ye(ae,qn)*E(.026,.288,W.reach);if(Lt.lerp(lo,Zo*(1-.34*Yt)*(1-Un)),Lt.y=ye(Lt.y,-.61),Yt){const ze=Lt.distanceTo(Re);Lt.lerp(Re,.86*Yt*ye(0,1-Pt/ze))}if(t&&Zo<1&&($||Mt||Ht)){const ze=Lt.distanceTo(Re),Be=Lt.distanceTo(ct),st=Fe.z-Lt.z,ht=Math.atan2(st,Lt.y-Fe.y),zt=Math.atan2(Fe.z-Re.z,Re.y-Fe.y),xt=E(.015,.27,$+Mt+Ht)*(1-Zo),bt=E(.107,.312,st)*xt*(.43+.19*E(.06,.29,to)),oo=zt+bt*ye(0,Ie(1.32,ht)-zt),Co=io(Re.z-Fe.z,Re.y-Fe.y);Re.y=Fe.y+Co*Ue(oo),Re.z=Fe.z-Co*we(oo),bt&&(Lt.sub(Re).setLength(ze).add(Re),Lt.sub(ct).setLength(Be).add(ct))}Ce&&(Lt.z+=.067*ne*(1-.43*qe)*(1-Ve)),t||(Lt.x+=o*.031*Io),e.link(ct,Lt,i),i.link(Lt,Re,l),l.link(Re,Fe,h);const wn=1-qe,Ke=.137*d.release-.074*d.reach+.019*d.press;h.set(Fe,fo(Qe+fe.flex+.16*Pe*wn+1.06*lt-.119*ue+Ke+.082*_e,at+o*(.05+Zo*.09)-W.restSide*(1.06*Pe-.197*ue-.3*ne)*wn-o*(1.05*_e+.35*Te),o*((.27*Pe-.09*ue-.169*ne)*wn+.195*_e)))}return{bones:a,weight:G,solve:N,side:o,fore:t,foot:h,planted:c,knead:d}}function gl(o){const t=o.geometry,s=_c(t);Fc(t);const n=jr(t),a=oc(t),e=t.attributes.position.count,{articulate:i,toeOcclusion:l}=Mc(t),h=H=>{const re=new Uint8Array(e).fill(246);return re.set(s(H)),l(re)},d=t.attributes.position,c=t.attributes.normal,r=d.clone(),f=c.clone(),p=d.count,y=Pa(r.array),m=be(),v=Bo(be(0,.04,-.31)),u=Bo(be(0,.04,.04)),x=Bo(be(0,.04,.41)),w=Bo(be(0,.24,.586)),b=Bo(be(0,.417,.692)),z=[-1,1].map(H=>Bo(be(.193*H,.613,.73))),T=[-1,1].map(H=>Bo(be(.152*H,.686,.72))),S=[-1,1].flatMap(H=>[Es(H,!0),Es(H,!1)]),L=Da(),A=[v,u,x,w,b,...z,...T,...L.bones,...S.flatMap(H=>H.bones)],g=new Uint8Array(p*8),k=new Float32Array(p*8),M=new Uint8Array(p),R=new Float32Array(p*3),_=be(),I=new Float32Array(p*2);for(let H=0;H<p;H++){const re=_.fromBufferAttribute(r,H),{x:se,y:W,z:fe}=re,de=Se(se),xe=(dt,Rt)=>{if(Rt<1e-6)return;const ut=H*8+M[H]++;if(M[H]>8)throw Error("too many skeletal influences");g[ut]=A.indexOf(dt),k[ut]=Rt};let ve=E(-.44,-.556,fe)*E(.098,.056,de);W<-.22&&de>.06&&(ve=0),fe<-.558&&(ve=1),ve*=ye(E(.046,.115,W),E(-.478,-.513,fe));const ae=ve?L.weight(re,xe,ve,I,H):null;let pe=E(.12,-.265,W)*E(.065,.295,Se(fe-.054))*E(.015,.13,de+E(-.25,-.36,W)*.095);W<-.36&&(pe=1),pe>0&&S[(se>0?2:0)+(fe>.08?0:1)].weight(re,xe,pe*(1-ve));const ge=(1-ve)*(1-pe),Ae=E(.547,.76,fe)*E(.44,.311,W),Me=E(.273-.094*Ae,.416+.014*Ae,W+.64*(fe-.611)),Pe=E(.043,.281,W+.67*(fe-.585)),Ce=E(.51,.594,W+.23*(de-.126))*E(.068,.136,de),je=E(.02,.39,fe),ue=E(.041,-.307,fe),ne=E(.521,.695,W+.103*(de-.161))*E(.056,.217,de-.14*(W-.616))*E(.834,.739,fe-.6*(W-.605)),Ze=E(.635,.734,W-.13*(de-.187)),Ee=Me*ge*ne;xe(z[se>0?1:0],Ee*(1-Ze)),xe(T[se>0?1:0],Ee*Ze),xe(b,(1-ne)*Me*ge),xe(w,Pe*(1-Me)*ge);const qe=(1-Pe)*(1-Me)*ge;xe(x,je*qe),xe(v,ue*qe),xe(u,(1-je-ue)*qe);const Ve=E(.55,.83,fe)*E(.16,.36,W),Je=E(.24,.63,fe)*E(.46,.12,W),_e=be(se*.32,-.34-.53*E(.25,-.15,W),-1);_e.lerp(be(.21*se,-1,-.24),Je),_e.lerp(be(0,-1,.04),pe),_e.lerp(be(0,-.37,1),E(-.558,-.678,W));const Te=be(se*5.4,(W-.43)*6.8,-.36).normalize(),De=E(.41,.53,W);Te.lerp(be(se*3.8,De*1.23-.28,-.63),E(.39,.5,W));const $e=E(1.98,.96,io((de-.086)/.043,(W-.468-.19*(de-.086))/.03))*E(.77,.858,fe);Te.lerp(be(Math.sign(se)*.86,Le(-.47,.44,E(.43,.5,W)),-.55),$e);const Ne=E(.837,.915,fe)*E(.313,.35,W)*E(.412,.376,W);if(Ne){const dt=E(.003,.053,de),Rt=E(.34,.383,W+.003*we(414*se));Te.lerp(be(Math.sign(se)*(.42+.55*dt),-.71+.46*dt+.41*Rt,-.48),Ne)}const He=E(.061,.134,de)*E(.323,.399,W)*E(.47,.419,W)*E(.71,.817,fe);Te.lerp(be(Math.sign(se)*.88,.045+1.23*(de-.086),-.89),He),_e.lerp(Te,Ve);const et=de-.19-.19*(W-.617);_e.lerp(be((.16-et*6)*Math.sign(se),.9,-.24),Ce);const ft=ci(se,W),gt=hi(ft,W,fe,f.getZ(H),Math.sign(se)*f.getX(H)),Xe=we(103*(W+.39*ft)+.47*we(se*113+26*W));if(_e.lerp(be(-Math.sign(se)*.95,.054+.287*Xe,.49+.12*Xe),E(.08,.61,gt)),Ce){const dt=li(se,W,fe,f.getZ(H));_e.lerp(be(.89*Math.sign(se),-.286+.135*Xe,.104),E(.024,.58,dt))}if(fe<-.423&&fe>-.5){const dt=E(.087,.021,io(se,W-.017));_e.lerp(be(se+.22*(W-.017),W-.017-.22*se,-.003).normalize(),dt)}ae&&_e.lerp(ae,ve),_e.normalize().toArray(R,3*H)}t.setAttribute("bindPoint",r),a.paint(I),t.setAttribute("coatSite",new Ut(I,2));const C=cc(t,S),U=Ec(t,S),G=sc(t,S),N=lc(t,S),D=Dr(r,n),Z=Br(o,n),Q=.0068,B=new St().makeTranslation(0,Q,0),X={m:new St},K=[];for(let H=0;H<p;H++){const re=Se(r.getX(H)),se=r.getY(H),W=r.getZ(H),fe=E(.451,.399,se)*E(.161,.068,re),de=E(.237,.298,se)*E(.731,.897,W),xe=I[2*H]<0?E(.011,.025,I[2*H+1]):1,ve=E(.887,.949,W)*E(.053,.022,re),ae=E(.349,.397,se)*E(.445,.404,se),pe=E(.342,.36,se)*E(.382,.362,se)*E(.018,.006,re),ge=fe*de*xe*(Q+.0028*E(.325,.301,se)+ve*(.0036*ae-.0037*pe));ge>0&&K.push({k:3*H,amount:ge})}const te=Ta(t),J=Hr(t),$=rc(t,L),ie=hc(t,b,v,u,x,S,L),F=512,j=Math.ceil(p/F),P=F*j*4,V=new Float32Array(P*4),ee=new xn(V,F,j*4,ta,fn);function le(H,re,se){const W=d.array,fe=c.array,de=se.shape(H),xe=f.array,ve=.172*ye(0,H.jaw);for(let ae=0;ae<p;ae++){let pe=0,ge=0,Ae=0,Me=0,Pe=0,Ce=0,je=0,ue=0,ne=0,Ze=0,Ee=0,qe=0;for(let $e=ae*8,Ne=$e+M[ae];$e<Ne;$e++){const He=A[g[$e]].m.elements,et=k[$e];pe+=He[0]*et,ge+=He[1]*et,Ae+=He[2]*et,Me+=He[4]*et,Pe+=He[5]*et,Ce+=He[6]*et,je+=He[8]*et,ue+=He[9]*et,ne+=He[10]*et,Ze+=He[12]*et,Ee+=He[13]*et,qe+=He[14]*et}const Ve=ae*3,Je=ae*4;let _e=de[Ve],Te=de[Ve+1],De=de[Ve+2];if(D[ae]){const $e=ve*D[ae],Ne=Te-.369,He=De-.766;Te=.369+Ne*Ue($e)-He*we($e),De=.766+He*Ue($e)+Ne*we($e)}W[Ve]=_e*pe+Te*Me+De*je+Ze,W[Ve+1]=ye(zi-.006,_e*ge+Te*Pe+De*ue+Ee),W[Ve+2]=_e*Ae+Te*Ce+De*ne+qe,_e=xe[Ve],Te=xe[Ve+1],De=xe[Ve+2],fe[Ve]=_e*pe+Te*Me+De*je,fe[Ve+1]=_e*ge+Te*Pe+De*ue,fe[Ve+2]=_e*Ae+Te*Ce+De*ne,_e=R[Ve],Te=R[Ve+1],De=R[Ve+2],V[Je+2*P]=_e*pe+Te*Me+De*je,V[Je+2*P+1]=_e*ge+Te*Pe+De*ue,V[Je+2*P+2]=_e*Ae+Te*Ce+De*ne,V[Je+2*P+3]=0}G(H),C(H),N(H),se.brush.press(H),U(V,P,()=>{J(H,b),a.pose(H,b);const ae=b.m.elements;for(const{k:pe,amount:ge}of K)W[pe]+=ae[4]*ge,W[pe+1]+=ae[5]*ge,W[pe+2]+=ae[6]*ge},H),X.m.multiplyMatrices(b.m,B),Z(H,X),i(H,S,V,P),$(H,V,P),re?.apply(!0),ie(V),d.needsUpdate=c.needsUpdate=ee.needsUpdate=!0}t.boundingSphere=new Ka(be(),2.9);const he={lastRoot:be(),lastTime:void 0,shape:y,tail:L,brush:te};function oe(){const H={lastRoot:be(),lastTime:void 0,shape:Pa(r.array),legs:S.map(se=>Es(se.side,se.fore,se.bones)),tail:Da(L.bones),brush:Ta(t)},re=S.map(se=>se.foot.p.clone());return{brush:H.brush,pose(se,W,fe){for(let de=0;de<S.length;de++)S[de]=H.legs[de],S[de].foot.pos.copy(re[de]);me(se,W,fe,H);for(let de=0;de<S.length;de++)re[de].copy(S[de].foot.pos)}}}function me(H,re,se=!0,W=he){const{lastRoot:fe,lastTime:de}=W,{time:xe,sit:ve,lie:ae,sleep:pe,walk:ge,stretch:Ae,phase:Me,breath:Pe,lift:Ce}=H,je=H.resident&&de!==void 0&&(xe-de>re+.05||xe<de||fe.distanceToSquared(H.pos)>.25);if(je)for(const We of S)ko(We.planted.copy(We.foot.p),H.heading).add(H.pos);W.lastTime=xe,fe.copy(H.pos);const ue=H.leap?dc(H.leap):H.defense?uc(H):H.litter?xc(H):H.meet?.hop?pc(H.meet.hop):H.meet?.body;m.setScalar(1.05+.114*E(2.3,.5,H.age??5));const ne=H.motion,Ze=Me*tn,Ee=ge*we(Ze)*.031,qe=tn*(ne.cycle-.52),Ve=tn*(ne.cycle-.28),Je=ge*(1-.45*E(1.4,2.7,ne.cadence)),_e=Je*Ue(qe),Te=Je*Ue(Ve),De=ye(-1,Ie(1,H.yawRate*.475))*ge,$e=Je*we(qe-.52),Ne=.032*ne.weight+.034*ne.offset+(H.meet?.tilt||0),He=ne.inspect*(.87+.13*we(xe*14)),et=ne.listen*(1-.57*ge),ft=.088*(1-ae)*(1-Ae)*(1-ne.waking),gt=Pe*.012,Xe=ne.shimmy,dt=.086*ne.drive-.058*ne.draw+.063*ne.burst-.033*ne.coil+(H.meet?.thrust||0),Rt=.045*ne.drive+.021*ne.draw+.033*ne.coil+.091*ne.brake,ut=.045*ne.burst-.074*ne.coil-.012*ne.brake,eo=ne.restSide*In(H),Fe=ue?.sideStep??0;v.set(be(Fe-.01*eo+.067*Xe+.034*Te-.04*ne.shift+.052*ne.settle-Ne*.52,.04+ft*(1-ve)+.194*ne.raise-.078*ne.trail-.532*ve-.54*ae-.113*H.crouch-.017*ne.draw+ut+.018*Je*Ue(2*Ve)+Ce*.115+(ue?.hipY??0),-.31-dn+ve*.201+.076*ae-.036*ne.raise-.089*ne.trail+.038*ne.follow-.026*ne.burst-.029*ne.coil+.042*ne.brake+(ue?.hipZ??0)),fo((ue?.hipPitch??ue?.pitch??0)+.49*ne.raise-.23*ne.trail-ve*.49+Ce*.116,-Ee*1.5-.085*ne.settle-.096*Xe-.019*eo,.014*eo+.092*ne.settle-.92*Ne-.126*Xe));const at=In(H),wt=at*E(.48,1.63,Se(H.yaw)),Vt=wt*Math.sign(H.yaw),jt=ne.seatLoad*at,Ht=ne.offerChin*at,lt=.082*jt+.023*ne.pressSide*at,Mt=.018*at+.054*Ht+.027*Se(jt),uo=H.deckTuck||0,to=H.maddie?E(.86,.998,ae)*(1-.64*pe):0,ct=.04+ft+(Hs-.019)*at+gt-.453*ae-.036*pe*ae-.297*ne.waking-.379*Ae-.023*ne.brace+.024*ne.arch-.086*He*(1-.24*at)-.179*H.crouch+.014*Je*Ue(2*qe)-uo*(.036*at+.013*ae)-.032*to,Vo=.41+dn-Na*at-.049*ve-.001*ae-.092*Ae-.024*ne.brace+.075*ne.forward+.049*He-uo*(.031*at+.072*ae);x.set(be(Fe+.039*_e-.009*Xe+.055*ne.shift+Ne+.019*et+.04*De+.017*ne.rollIn+.029*ne.leanOn+lt+.029*Vt,ct+(ue?.chestY??0)-Rt+.015*ne.advance+.012*Ht-.023*Se(jt),Vo+(ue?.chestZ??0)+dt+.029*ne.advance+Mt),fo((ue?.chestPitch??ue?.pitch??0)+.057*ne.drive-.068*Ht-ve*.38-.077*at+Ae*.66-.12*ne.arch,Ee*1.4-.094*ne.rollIn+.112*et+.095*De+.033*Xe+.171*jt+.142*Vt,H.lean*.074-.153*jt-.059*ne.rollIn-.082*ne.shift-Ne+.071*ne.settle-.049*ne.leanOn-.078*De+.061*$e),be(1+Pe*.025,1+gt,1));const Gt=gn(v.pos,x.pos,.48);Gt.y+=ue?.arch??0,Gt.y+=.066*ve+.078*ne.arch-.067*ne.raise+.047*ae+.036*Ce+.045*H.crouch,Gt.y+=.055*ne.coil-.061*ne.burst+.069*ne.brake,Gt.z-=.019*ve+.014*at,Gt.y-=.032*at,Gt.x-=.049*ne.settle+.031*jt+.011*eo,Gt.y+=.012*at,Gt.z-=.013*at,u.set(Gt,fo((ue?.pitch??0)-.6*ve+.08*at+.73*Ae-.16*ne.trail+.103*Ce,.062*Vt,0),be(1+gt+.104*ve+.051*at+.104*ae,1+gt+.082*ve+.047*at+.187*ae,1.26-.205*ve-.073*ae));const Re=be(.53*Ee+.086*De+H.lean*.087+.058*ne.shift+Ne+.069*et,.417+ft+.041*ve-.564*ae-.362*ne.waking-.598*ne.bow-.145*He+.036*Se(ne.interest)+.036*ne.arch-.263*pe-.23*H.crouch+gt*.79-.024*ge+.022*ge*we(2*Ze)+H.chin*.055+H.nudge*.023,.692+dn-.102*ve+.047*ae+.078*ne.waking+.118*ne.reach-.205*ne.bow+.071*ne.forward+.056*He-.045*Se(et)+.031*pe+.042*H.crouch+H.nudge*.043),To=at-wt;Re.y+=(Hs+.028)*at-(.045-.022*ne.interest)*To,Re.z-=at*(Na+.046)-.042*To,Re.y-=.073*to,Re.z-=.062*to,Re.x+=.021*ne.restSide*to,Re.y-=uo*(.112*at+.036*ae),Re.z-=uo*(.031*at+.113*ae),Re.x+=.009*ne.leanOn+.86*lt+.075*Vt,Re.z-=.13*wt;const Io=E(.052,.475,H.pitch)*wt;Re.x+=.06*Io*Math.sign(H.yaw),Re.y+=.024*wt+.065*Io,Re.y-=.014*Se(jt),Re.z+=.86*Mt,Re.z+=.014*ne.advance,Re.y-=.63*Rt+.009*ne.follow,Re.z+=.78*dt+.024*ne.follow;const Yt=(H.drawBack||0)*(1-ne.drive*.31)*(1-ae);Re.z-=.065*Yt,Re.y-=.021*Yt;const Oe=fo(H.pitch-H.chin*.19+.24*pe+.027*Ae+.039*ge*we(Ze*2-.48),H.yaw,-H.lean*.24+H.roll-.136*ne.tilt);ue&&(Re.x+=Fe*.86,Re.y+=ue.headY,Re.z+=ue.headZ,Oe.slerp(fo(ue.gaze),ue.focus));const Qe=E(.42,.993,pe)*ae;if(Re.x+=(H.maddie?-.019:.021)*ne.restSide*Qe,Re.y-=(.009+.757*gt)*Qe,Re.z-=.023*Qe,H.meet?.head){const{head:We,yaw:it,pitch:Dt}=H.meet,vt=fo(Dt,it,We.roll),Pt=be(We.lateral,We.up,We.forward).multiply(m).applyQuaternion(vt);Re.lerp(be(We.x,We.y-.727,We.z).sub(Pt),We.weight),Oe.slerp(vt,We.weight)}b.set(Re,Oe,m),ae&&(ne.muzzle??=be(),ko(ne.muzzle.set(0,.344+Q,.849).applyMatrix4(b.m),H.heading).add(H.pos),ne.muzzle.y+=o.parent?.position.y??.727);const tt=fo(H.pitch*.35+.24*pe+.58*Ae-.18*ve,H.yaw*.41+.092*Vt,-H.lean*.11+.39*H.roll);ue&&tt.slerp(fo(.61*ue.pitch+.39*ue.gaze),ue.focus),w.set(gn(x.pos,Re,.54),tt);for(let We=0;We<2;We++){const it=z[We],Dt=T[We],vt=We?1:-1,Pt=H.ears[We],{swivel:co,fold:Wt,bend:Ao}=typeof Pt=="number"?{swivel:.81*Pt,fold:Pt,bend:0}:Pt,po=Oe.clone().multiply(fo(-.068*co-.198*Wt,vt*co,vt*(.12*co-.61*Wt)));ue?.fold&&po.multiply(fo(-.236*ue.fold,vt*.61*ue.fold,-vt*.56*ue.fold)),it.set(it.p.clone().applyMatrix4(b.m),po,m),Dt.set(Dt.p.clone().applyMatrix4(it.m),po.multiply(fo(-Ao*.88-.068*Wt,0,-vt*(Ao+.131*Wt))),m)}for(const[We,it]of S.entries())it.solve(H,it.fore?x:v,re,S[We^2],ue,je);const pt=ae&&ne.lounge?Ic(ne,A,L,t,V,P):null;W.tail.update(v,H,re,pt?.pelvis,ue),se?le(H,pt,W):($(H),pt?.apply(!1))}function ce(H){const{a:re,b:se,c:W}=H.face,fe=o.worldToLocal(H.point.clone()),de=be();Di.getBarycoord(fe,be().fromBufferAttribute(d,re),be().fromBufferAttribute(d,se),be().fromBufferAttribute(d,W),de);const xe=ae=>be().fromBufferAttribute(ae,re).multiplyScalar(de.x).addScaledVector(be().fromBufferAttribute(ae,se),de.y).addScaledVector(be().fromBufferAttribute(ae,W),de.z),ve=de.x*I[2*re]+de.y*I[2*se]+de.z*I[2*W];return{point:fe,rest:xe(r),tail:ve>.5,current:()=>xe(d),normal:()=>xe(c).normalize()}}return{resident:oe,surface:t,brush:te,lips:n,toeOcclusion:h,texture:ee,rows:j,pose:me,legs:S,tail:L,head:b,hip:v,chest:x,bindHit:ce,rest:r,normal:f,strand:R}}function xl(o){const{index:t,attributes:s,boundingSphere:n}=o.geometry,a=s.position,e=144,i=[],l=new Int32Array(a.count);for(let y=0;y<t.count;y+=e){const m=Math.min(y+e,t.count),v=[];for(let u=y;u<m;u++){const x=t.getX(u);l[x]!==y+1&&(l[x]=y+1,v.push(x))}i.push({start:y,vertices:v,box:new oa})}const h=new zo().setIndex(t);h.attributes=s,h.boundingSphere=n;const d=new Xt(h,o.material),c=new Oi,r=new St,f=new nt;let p=-1;return y=>{if(!y.layers.test(o.layers))return;if(p!==a.version){for(const{vertices:u,box:x}of i){x.makeEmpty();for(let w=0;w<u.length;w++)x.expandByPoint(f.fromBufferAttribute(a,u[w]));x.expandByScalar(1e-8)}p=a.version}d.matrixWorld.copy(o.matrixWorld),d.material=o.material,c.copy(y.ray).applyMatrix4(r.copy(o.matrixWorld).invert());const m=[];for(const{start:u,box:x}of i)c.intersectsBox(x)&&(h.setDrawRange(u,e),d.raycast(y,m));if(!m.length)return;const v=m.sort((u,x)=>u.distance-x.distance)[0];return v.object=o,v}}function yl(o){const t=new Bi(o,o,Za);return t.minFilter=t.magFilter=Ft,t.compareFunction=qi,new Jt(o,o,{depthTexture:t,minFilter:qt,magFilter:qt})}function wl(o){const{sun:t,walls:s}=o,n=o.openings.filter(c=>c.kind==="door"),a=s.filter(c=>c.outer&&c.kind!=="overhead"&&c.kind!=="wall").map(c=>{const{low:r,top:f}=Ui(c.kind,c.vertical?c.z1-c.z0:c.x1-c.x0),p=c.vertical?c.z1-c.z0:c.x1-c.x0;return{w:c,low:r,top:f,area:p*(f-r),x:(c.x0+c.x1)*.5,z:(c.z0+c.z1)*.5}}),e=t.position.clone().sub(t.target.position).normalize(),i={sunDepth:{value:null},sunMatrix:{value:t.shadow.matrix},litRoom:{value:0},key:{value:e}};function l(c,r,f){const p=r-c.x,y=f-c.z;for(const m of s){const v=m.vertical?((m.x0+m.x1)*.5-c.x)/p:((m.z0+m.z1)*.5-c.z)/y;if(!(v>0&&v<1-1e-6))continue;const u=m.vertical?c.z+y*v:c.x+p*v;if(m.vertical?u>=m.z0&&u<=m.z1:u>=m.x0&&u<=m.x1)return!1}return!0}function h(c,r,f){const p=c.vertical?f.x:f.z,y=(c.vertical?(c.x0+c.x1)*.5-r.x:(c.z0+c.z1)*.5-r.z)/p;if(!(y>0))return-1;const m=c.vertical?r.z+y*f.z:r.x+y*f.x;return(c.vertical?m>c.z0&&m<c.z1:m>c.x0&&m<c.x1)?y:-1}function d(){const c=new nt(0,1,0),r=new nt,f=new nt,p={value:0},y={...i,skyAxis:{value:c},skyWeight:p};let m=-1/0,v=0;function u(x,w){if(w-m<.033&&w>=m)return v;const b=m>w?1:1-Math.exp(-12*(w-m));m=w;let z=0,T=0;r.set(0,1e-4,0);for(const{w:S,low:L,top:A,area:g,x:k,z:M}of a){f.set(k-x.x,(L+A)*.5-x.y,M-x.z);const R=f.length();if(R>31)continue;const _=Math.abs(S.vertical?f.x:f.z)/R;if(_<.02)continue;const I=h(S,x,e);if(I>0){const U=x.y+I*e.y;U>L&&U<A&&l(x,x.x+I*e.x,x.z+I*e.z)&&!n.some(G=>{const N=h(G,x,e);return N>0&&N<I&&x.y+N*e.y>Vi})&&(T=1)}if(!l(x,k,M))continue;const C=_*g/(R*R+.24*g);z+=C,r.addScaledVector(f,C/R)}return c.lerp(r.normalize(),b).normalize(),p.value+=(Math.min(1.15,z*.69)-p.value)*b,v+=(T-v)*b,v}return{uniforms:y,update:u}}return{uniforms:i,daylight:d,refresh(){i.sunDepth.value=t.shadow.map?.depthTexture,i.litRoom.value=+!!i.sunDepth.value}}}const Ti=`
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
`,Kt=768;function Dc(o,t,s){const n=new wo,a=new Hi,e=new on(s.z/-s.x,s.y/-s.x),i=new Map,l=new oa;for(const m of t){if(!m.castShadow||m.material.transparent)continue;m.updateWorldMatrix(!0,!1);const v=m.geometry;if(v.boundingBox||v.computeBoundingBox(),l.copy(v.boundingBox).applyMatrix4(m.matrixWorld),l.min.x>-4.05||l.max.y<.1)continue;const u=m.material.alphaTest>0?m.material.map:null;i.has(u)||i.set(u,new At({uniforms:{slope:{value:e},mask:{value:u}},side:yo,toneMapped:!1,depthWrite:!1,depthTest:!1,vertexShader:`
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
     }`}));const x=new Xt(v,i.get(u));x.matrix.copy(m.matrixWorld),x.matrixAutoUpdate=!1,x.frustumCulled=!1,n.add(x)}const h=new Jt(Kt,Kt,{depthBuffer:!1}),d=new Uint8Array(Kt*Kt*4),c=o.getRenderTarget();n.background=new ro(16777215);try{o.setRenderTarget(h),o.render(n,a),o.readRenderTargetPixels(h,0,0,Kt,Kt,d)}finally{o.setRenderTarget(c),h.dispose();for(const m of i.values())m.dispose()}const r=new Uint8Array(Kt*Kt),f=new Uint8Array(r.length);for(let m=0;m<r.length;m++)r[m]=d[m*4];const p=(m,v,u)=>{for(let x=0;x<Kt;x++){let w=0;const b=x*Kt;for(let z=-u;z<Kt;z++)w+=m[b+Math.min(Kt-1,z+u)],z>u&&(w-=m[b+z-u-1]),z>=0&&(v[x+z*Kt]=Math.round(w/(u+1+Math.min(z,u))))}};for(const m of[7,8,8])p(r,f,m),p(f,r,m+3);const y=new xn(r,Kt,Kt,gs);return y.minFilter=y.magFilter=Ft,y.needsUpdate=!0,y}function Oa(o,t,s){const{width:n,height:a,data:e}=o.image,i=Math.min(n-1.001,Math.max(0,n*t-.5)),l=Math.min(a-1.001,Math.max(0,a*s-.5)),h=Math.floor(l)*n+Math.floor(i),d=c=>Eo.lerp(e[c],e[c+1],i%1);return Eo.lerp(d(h),d(h+n),l%1)/255}function Nc(o,t){const s=o.windowMap.value;if(!s)return 1;const n=t.z-(t.x+7.96)*2.21/8,a=t.y+(t.x+7.96)*6.26/8,e=(n+5)*.1,i=a*.1,l=o.canopyShift.value,h=Oa(o.canopyMap.value,e+.1*l.x*(.92+.13*n),i+.1*l.y*(.92+.13*a));return Oa(s,e,i)*(1-.94*h)}function vl(o,t,s,n){const a=new Jt(512,512,{type:Qt,generateMipmaps:!0,minFilter:Wo,magFilter:Ft}),e=new Uo(-7,7,7,-7,.01,3);return e.position.y=2,e.up.set(0,0,-1),e.lookAt(0,0,0),e.layers.set(7),o.traverse(i=>{(i.isLight||i.material===t||i.material===s)&&i.layers.enable(7)}),{texture:a.texture,update(i){const l=i.getRenderTarget();try{n.update(i),i.setRenderTarget(a),i.render(o,e)}finally{i.setRenderTarget(l)}}}}const Oc=`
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
`,rs=64,Qn=384;function Bc(o,t=!0){const s=()=>new Jt(rs,rs,{depthBuffer:!1,type:Qt,minFilter:Ft,magFilter:Ft});let n=s(),a=s();const e={lastRoom:{value:n.texture},thisRoom:{value:a.texture},exposureStep:{value:1}},i=new wo,l=new Uo(-1,1,1,-1,.1,2),h=new nt,d=[];for(let m=0;m<Qn;m++){const v=1-(m+.5)*2/Qn,u=Math.sqrt(1-v*v),x=m*2.39996323;d.push(Math.cos(x)*u,v,Math.sin(x)*u,0)}const c=new xn(new Float32Array(d),Qn,1,ta,fn);c.needsUpdate=!0;const r=new At({defines:t?{SUNROOM:1}:{},uniforms:{room:{value:o},at:{value:h},rays:{value:c}},depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
   uniform samplerCube room;
   uniform sampler2D rays;
   uniform vec3 at;
   void main(){
    vec2 st=(gl_FragCoord.xy-.5)/${rs-1}.*2.-1.;
    vec3 n=vec3(st,1.-abs(st.x)-abs(st.y));
    n.xy-=sign(st)*max(0.,-n.z);
    n=normalize(n);
    vec3 sum=vec3(0.);
    float sky=0.,glass=0.,total=0.;
    for(int i=0;i<${Qn};i++){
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
   }`}),f=new Xt(new Qa(2,2),r);f.frustumCulled=!1,i.add(f);let p=-1,y=!1;return{uniforms:e,update(m,v,u){if(u){const x=m.getRenderTarget(),w=n;n=a,a=w,h.copy(u);try{m.setRenderTarget(a),m.render(i,l)}finally{m.setRenderTarget(x)}e.lastRoom.value=n.texture,e.thisRoom.value=a.texture,p>=0&&(y=!0),p=v}e.exposureStep.value=y?Eo.smoothstep(v-p,0,.386):1}}}const Ai=`
uniform sampler2D lastRoom,thisRoom;
uniform float exposureStep;
vec4 irradiance(vec3 n){
 vec2 p=n.xy/max(.0001,dot(abs(n),vec3(1.)));
 if(n.z<0.)p=(1.-abs(p.yx))*mix(vec2(-1.),vec2(1.),step(vec2(0.),p));
 vec2 uv=.5+p*(.5-.5/${rs}.);
 return mix(textureLod(lastRoom,uv,0.),textureLod(thisRoom,uv,0.),exposureStep);
}
`,Gs=Oc+Ai+`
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
`,mt=192,Si=mt/16;function qc(o,t){const s=new Uint8Array(mt*mt*mt*4),n=new Uint8Array(mt*mt*mt),a=[],e=new nt(8,.25,8),i=t.clone().normalize(),l=new nt,h=l.clone(),d=l.clone(),c=l.clone();for(const y of o){const{material:m,geometry:v}=y;if(!y.castShadow||m.transparent)continue;y.updateWorldMatrix(!0,!1);const u=v.attributes.position,x=v.index?.array,w=m.vertexColors&&v.attributes.color,b=m.color.clone();m.name.includes("leaves")?b.setRGB(.07,.16,.034):m.name.includes("pot")?b.setRGB(.24,.088,.04):m.name.includes("sofa")||m.name.includes("chair")?b.setRGB(.135,.078,.042):m.name.includes("table")?b.setRGB(.27,.125,.055):m.map&&b.multiply(new ro().fromArray(m.userData.meanAlbedo??[.29,.19,.123]));const z=m.alphaTest>0?86:255,T=(S,L)=>S.fromBufferAttribute(u,x?x[L]:L).applyMatrix4(y.matrixWorld).add(e).multiplyScalar(Si);for(let S=0,L=x?.length??u.count;S<L;S+=3){T(l,S),T(h,S+1),T(d,S+2),h.sub(l),d.sub(l);const A=c.crossVectors(h,d).normalize().dot(i),g=Math.round(255*(m.side===yo?Math.abs(A):Math.max(0,A))),k=x?x[S]:S,M=z*Math.min(.92,b.r*(w?w.getX(k):1)),R=z*Math.min(.92,b.g*(w?w.getY(k):1)),_=z*Math.min(.92,b.b*(w?w.getZ(k):1)),I=Math.max(1,Math.ceil(1.4*h.length())),C=Math.max(1,Math.ceil(1.4*d.length()));for(let U=0;U<=I;U++){const G=U/I,N=l.x+G*h.x,D=l.y+G*h.y,Z=l.z+G*h.z;for(let Q=0;Q<=(1-G)*C;Q++){const B=Q/C,X=Math.floor(N+d.x*B),K=Math.floor(D+d.y*B),te=Math.floor(Z+d.z*B);if(X<0||X>=mt||K<0||K>=mt||te<0||te>=mt)continue;const J=4*(X+mt*(K+mt*te));if(!s[J+3])a.push(J);else if(n[J>>2]>g)continue;n[J>>2]=g,s[J]=M,s[J+1]=R,s[J+2]=_,s[J+3]=z}}}}const r=i.y/-i.x,f=i.z/-i.x;for(const y of a){const m=y/4%mt,v=Math.floor(y/(4*mt))%mt,u=Math.floor(y/(4*mt*mt));let x=n[y>>2]/255;for(let w=2;x>.03&&w<=m;w++){const b=Math.round(v+r*w),z=Math.round(u+f*w);if(b>=mt||z<0||z>=mt){x=0;break}const T=s[4*(m-w+mt*(b+mt*z))+3];x*=1-T/255}s[y]*=.22+.78*x,s[y+1]*=.22+.68*x,s[y+2]*=.22+.59*x}const p=new Ja(s,mt,mt,mt);return p.minFilter=Wo,p.magFilter=Ft,p.generateMipmaps=!0,p.needsUpdate=!0,p}function Uc(){const t=document.createElement("canvas");t.width=t.height=768;const s=t.getContext("2d");let n=9314;const a=()=>(n=Math.imul(n,48271)>>>0)/4294967296;s.scale(768/10,768/10),s.translate(5,0),s.strokeStyle=s.fillStyle="white",s.lineCap="round";function e(r,f,p,y,m){const v=r+y*Math.cos(p),u=f+y*Math.sin(p);if(s.lineWidth=.035*y+.006*m,s.beginPath(),s.moveTo(r,f),s.quadraticCurveTo((r+v)*.5,(f+u)*.5+.091*y,v,u),s.stroke(),m<2)for(let x=0;x<11;x++){const w=a()*2*Math.PI,b=.047+.083*a(),z=.356*Math.sqrt(a());s.beginPath(),s.ellipse(v+z*Math.cos(w),u+z*Math.sin(w),b,b*(.3+.36*a()),w,0,2*Math.PI),s.fill()}m&&(e(v,u,p+.13+.51*a(),y*(.55+.22*a()),m-1),e(v,u,p-.12-.62*a(),y*(.58+.17*a()),m-1))}e(-5.11,4.08,.69,1.58,5),e(-5.12,7.39,.22,1.21,4),e(5.23,3.16,2.41,1.86,5),e(3.51,10.21,-2.18,1.38,5);const i=s.getImageData(0,0,768,768).data,l=new Uint8Array(768*768),h=new Uint8Array(l.length);for(let r=0;r<l.length;r++)l[r]=i[r*4+3];function d(r,f,p){for(let y=0;y<768;y++){const m=y*768;let v=0;for(let u=-p;u<768;u++)v+=r[m+Math.min(u+p,767)],u>p&&(v-=r[m+u-p-1]),u>=0&&(f[y+768*u]=v/(p+1+Math.min(p,u)))}}for(const r of[4,4,5])d(l,h,r),d(h,l,r);const c=new xn(l,768,768,gs);return c.minFilter=c.magFilter=Ft,c.needsUpdate=!0,c}const Bn=`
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
`,Vc=Bn+`
 varying vec3 chamber;
 uniform highp sampler3D daylight;
 // Accumulate the nearest solid angles first. Each doubling of a cone's
 // diameter spans twice as many voxels across a thin sheet of material.
 vec4 gatherRoom(vec3 p,vec3 axis){
  vec4 light=vec4(0.);
  float radius=1.25;
  for(int i=0;i<6;i++){
   vec3 q=p+axis*radius;
   vec4 cell=textureLod(daylight,q/${mt}.,max(0.,log2(radius)-1.54));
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
  vec3 coord=(p+vec3(8.,.25,8.))*${Si}.+n*1.1;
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
`;function bl(o,t,s){const n={windowMap:{value:null},windowReady:{value:0},canopyMap:{value:Uc()},canopyShift:{value:new on}},a=new Ja(new Uint8Array(4),1,1,1);a.needsUpdate=!0;const e=[],i=new Set,l={value:a},h=d=>{d.traverse(c=>{if(!c.isMesh||!c.material.isMeshStandardMaterial)return;e.push(c);const r=c.material;if(i.has(r))return;i.add(r);const f=r.onBeforeCompile,p=r.customProgramCacheKey();r.customProgramCacheKey=()=>p+"-room",r.onBeforeCompile=function(y,m){f.call(this,y,m),y.uniforms.daylight=l,Object.assign(y.uniforms,n),y.vertexShader=`varying vec3 chamber;
`+y.vertexShader.replace("#include <project_vertex>",`
     #include <project_vertex>
     chamber=(modelMatrix*vec4(transformed,1.)).xyz;
    `),y.fragmentShader=Vc+y.fragmentShader.replace("#include <aomap_fragment>",`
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
    `)}})};for(const d of o.children)h(d);return{register:h,uniforms:n,bake(){l.value=qc(e,t.position),a.dispose(),n.windowMap.value=Dc(s,e,t.position),n.windowReady.value=1},wind(d){n.canopyShift.value.set(.98+.041*Math.sin(.46*d)+.018*Math.sin(1.27*d),-.32+.027*Math.sin(d*.63+.24))}}}function Hc(o,t){const s=new Gi(384,{type:Qt,generateMipmaps:!0,minFilter:Wo}),n=Bc(s.texture),a=new Yi(.032,36,s);let e=-1,i=-1;const l=new nt(100,100,100),h=new nt;return{tex:s.texture,uniforms:n.uniforms,capture(d,c,r){n.update(d,c.time),h.set(0,.474,.83).applyMatrix4(r);const f=t.children.length;if(e>=0&&c.time-e<.45||i===f&&c.time>2.2&&h.distanceToSquared(l)<.57)return;a.position.copy(h);const p=o.visible,y=d.shadowMap.autoUpdate;try{o.visible=!1,d.shadowMap.autoUpdate=!1,a.update(d,t)}finally{o.visible=p,d.shadowMap.autoUpdate=y}n.update(d,c.time,h),e=c.time,i=f,l.copy(h)}}}const Gc=`
 centroid varying vec3 at,worldPoint;
 void main(){
  at=position;worldPoint=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(at,1.);
 }`,Yc=Ai+`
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
 mat2 yaw=turn(side*gaze.x-${ys-gi}-gaze.z);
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
}`;function kl(o,t,s,n,a,e,i=[1,1,1]){const l=new ea(.0515,192,144),h=l.attributes.position;for(let v=0;v<h.count;v++){if(h.getZ(v)<=0)continue;const u=Math.max(0,1-(h.getX(v)**2+h.getY(v)**2)/.0398**2);h.setZ(v,h.getZ(v)+.0034*u*u)}l.computeVertexNormals();const d=a??Hc(o.parent,s),c=[-1,1].map(v=>{const u=new xn(new Float32Array(514),257,1,na,fn);u.minFilter=u.magFilter=qt;const x={...e?.uniforms??n,...d.uniforms,rimTex:{value:u},side:{value:v},nasalShift:{value:0},blink:{value:0},dilation:{value:.34},gaze:{value:new nt},orient:{value:new Wa},irisTone:{value:new nt(...i)},irisTex:{value:t},room:{value:d.tex}},w=new At({uniforms:x,vertexShader:Gc,defines:e?{HOUSE:1}:{},fragmentShader:(e?Ti:Bn)+Yc}),b=new Xt(l,w);return b.name="Cornea and anterior chamber",b.position.set(ia*v,ds,fs-.0018*v),b.rotation.y=v*ys,b.scale.x=v,b.updateMatrix(),o.add(b),{side:v,ball:b,u:x}}),r=new St,f=new nt,p=new nt;let y=0;function m(v,u,x,w,b=1){d.capture(x,v,u);const z=Math.max(0,Math.min(.1,v.time-y));f.setFromMatrixColumn(u,2).normalize();const T=Math.max(0,e?f.dot(e.uniforms.key.value):-.78*f.x+.618*f.y-.19*f.z);p.set(0,ds,fs+.051).applyMatrix4(u);const S=e?e.update(p,v.time):Nc(n,p),L=Math.max(.23*v.alert,.157*(v.attention??0))+.12*(v.hunt?.load||0),A=Math.max(0,e?e.uniforms.skyWeight.value*f.dot(e.uniforms.skyAxis.value):-.893*f.x+.447*f.y),g=.31*A+(.23+.46*S)*T,k=.418*g/(g+.366),M=Math.min(.9,.491+L*(1-.25*A)+.028*v.pleasure-k+.01*v.breath),R=w?1-b:0,_=R?v.gazeX+R*(w.gazeX-v.gazeX):v.gazeX,I=R?v.gazeY+R*(w.gazeY-v.gazeY):v.gazeY;for(const{u:C,side:U,ball:G}of c){r.multiplyMatrices(u,G.matrix),f.setFromMatrixColumn(r,2),C.orient.value.setFromMatrix4(r).multiplyScalar(1/f.length());const N=M<C.dilation.value?5.9:2.7;C.dilation.value+=(M-C.dilation.value)*(1-Math.exp(-z*N));const D=qs(v,U);C.blink.value=R?D+R*(qs(w,U)-D):D,C.nasalShift.value=yi(C.blink.value);const Z=C.rimTex.value;for(let Q=0;Q<=256;Q++){const[B,X]=wi(Q/128-1,C.blink.value,U,I);Z.image.data[Q*2]=B,Z.image.data[Q*2+1]=X}Z.needsUpdate=!0,C.gaze.value.set(_*pi,I*xi(v.track)-mi,v.vergence??0)}y=v.time}return Object.assign(m,{room:d.uniforms})}function $c(o,t,s,n){const a=t.geometry,e=1536,i=new Jt(e,e,{type:Qt,format:na,minFilter:Wo,magFilter:Ft,generateMipmaps:!0}),l=new Uo(-1.88,1.88,1.88,-1.88,.1,5.3),h=new wo;h.background=new ro(16777215);const d=`
  void main(){
   float d=gl_FragCoord.z*2.-1.;
   gl_FragColor=vec4(d,d*d,0.,1.);
  }`;function c(A,g){const k=new At({uniforms:s,vertexShader:g,fragmentShader:d,side:yo,toneMapped:!1}),M=new Xt(A,k);return M.frustumCulled=!1,h.add(M),M}const r="void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";c(o.geometry,r);const f=o.getObjectByName("Tongue curl"),p=c(f.geometry,r);p.matrixAutoUpdate=!1;const y=new xs;for(const[A,g]of Object.entries(a.attributes))y.setAttribute(A,g);y.setIndex(a.index),y.instanceCount=Math.min(368e3,a.instanceCount);const v=(A=>n.slice(0,n.indexOf(" vec4 view="))+`
    vec4 v=modelViewMatrix*vec4(h,1.);
    vec3 t=mat3(modelViewMatrix)*tangent;
    v.xy+=normalize(vec2(-t.y,t.x)+vec2(.0001))*position.x*${A};
    gl_Position=projectionMatrix*v;
  }`)(".00125*(1.-.8*u)");c(y,v);const u=new St,x=new Xt(new Qa(2,2),new At({vertexShader:"void main(){gl_Position=vec4(2.,2.,2.,1.);}",fragmentShader:"void main(){discard;}",colorWrite:!1,depthWrite:!1,side:yo}));x.name="Groom shadow",x.frustumCulled=!1,x.castShadow=!0,x.customDepthMaterial=new At({uniforms:{front:{value:i.texture},fromLight:{value:u}},vertexShader:`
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
   }`}),o.add(x);const w=new Jt(e,e,{depthBuffer:!1,type:Qt,format:ta,magFilter:Ft,minFilter:Wo,generateMipmaps:!0}),b=new wo;b.background=new ro(0);const z=new At({uniforms:s,side:yo,depthWrite:!1,depthTest:!1,blending:sa,blendEquation:$i,blendSrc:mn,blendDst:mn,transparent:!0,toneMapped:!1,vertexShader:v,fragmentShader:`
    uniform sampler2D opticalMap;
    void main(){
     vec2 uv=gl_FragCoord.xy/vec2(textureSize(opticalMap,0));
     float front=textureLod(opticalMap,uv,0.).x;
     float x=(gl_FragCoord.z*2.-1.-front)*2.6;
     // Integrals of density up to 2, 7, 16 and 38 mm in model units.
     gl_FragColor=clamp((vec4(.0074,.026,.059,.141)-x)/vec4(.0074,.0186,.033,.082),0.,1.);
    }`});z.forceSinglePass=!0;const T=new Xt(y,z);T.frustumCulled=!1,b.add(T),s.deepMap={value:w.texture};const S=new St,L=new St;return s.opticalMap={value:i.texture},s.lightSpace={value:L},A=>{p.visible=f.visible,p.visible&&(p.matrix.copy(f.matrix),p.matrixWorldNeedsUpdate=!0),S.copy(o.parent.matrix).invert(),l.position.copy(s.sun.value).transformDirection(S).multiplyScalar(2.7),l.lookAt(0,0,0),l.updateMatrixWorld(),L.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),u.copy(L).invert();const g=A.getRenderTarget();try{A.setRenderTarget(i),A.render(h,l),A.setRenderTarget(w),A.render(b,l)}finally{A.setRenderTarget(g)}}}const ra=`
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
`,So=()=>new nt;function Xc(o,t){const s=So(),n=So(),a=So(),e=So(),i=So(),l=So(),h=[So(),So(),So()],d=So().set(0,1,0);let c=0,r=1,f=0;const p=o.legs.filter(u=>u.fore),y=[.066,.066,.099];function m(u,x){const w=o.head.m.elements;s.set(w[1],w[5],w[9]),r=s.length(),s.multiplyScalar(1/r),c=(w[13]+.706)/r,f=2;for(let b=0;b<2;b++){const z=p[b].foot;h[b].copy(z.p).add(n.set(0,-.004,.031)).applyMatrix4(z.m).applyMatrix4(x)}if(u.toy){const b=h[f++];b.copy(u.toy).sub(u.pos).applyAxisAngle(d,-u.heading),b.y-=.727,b.applyMatrix4(x)}}function v(u,x,w,b){l.fromBufferAttribute(u,w);const z=b*t;let T=l.dot(s)+c<z?1:0;for(let S=0;S<f;S++)h[S].distanceToSquared(l)<(z+y[S])**2&&(T|=2<<S);if(T)for(let S=0;S<9;S++){let L=12e-6,A=0;for(let M=1;M<=t;M++){if(n.fromBufferAttribute(u,w+2*M),T&1){const R=-(n.dot(s)+c);R>L&&(e.copy(s),L=R,A=M)}for(let R=0;R<f;R++){if(!(T&2<<R))continue;a.subVectors(n,h[R]);const _=y[R]/r-a.length();_>L&&(e.copy(a).normalize(),L=_,A=M)}}if(!A)break;let g=0;for(let M=0;M<A;M++){const R=(M+.5)/A;i.fromBufferAttribute(x,w+2*M),g+=b*R*(2-R)*Math.max(.055,1-i.dot(e)**2)}const k=Math.min(.69,L*1.005/g);n.copy(l);for(let M=0;M<=t;M++){const R=w+2*M,_=Math.min(1,(M+.5)/A);i.fromBufferAttribute(x,R).addScaledVector(e,k*_*(2-_)).normalize();for(let I=R;I<R+2;I++)u.setXYZ(I,n.x,n.y,n.z),x.setXYZ(I,i.x,i.y,i.z);n.addScaledVector(i,b)}}}return{prepare:m,bend:v}}const ws=[];for(const o of[-1,1])for(let t=0;t<4;t++)for(let s=0;s<4;s++){const n=t*4+s+.23*o,a=.03+.0138*s+.0034*(t%2)+.0029*Math.sin(15*n),e=.343+.009*t+.0028*Math.cos(9*n)+(.11+.037*t)*(a-.049)-2.7*(a-.051)**2;ws.push({x:o*a,y:e,row:t,k:s,side:o})}function Wc(){const s=new Uint8Array(131072);for(const{x:a,y:e,k:i,row:l}of ws){const h=(a+.128)*2e3,d=(e-.28)*2e3,c=4.9+.48*i+.85*Math.sin(l*13+i+.13*a);for(let r=Math.floor(d)-17;r<=d+17;r++)for(let f=Math.floor(h)-17;f<=h+17;f++){const p=((f+.5-h)**2+.81*(r+.5-d)**2)/(c*c);s[r*512+f]=Math.max(s[r*512+f],Math.round(177*Math.exp(-p)+76*Math.exp(-p*.34)))}}const n=new xn(s,512,256,gs);return n.magFilter=n.minFilter=Ft,n.needsUpdate=!0,n}function Kc(o,t,s,n,a){if(s<.884||t<.321||t>.405||Math.abs(o)>.117)return 1;let e=0,i=0,l=0;for(const h of ws){const d=(o-h.x)*h.side;if(d<-.015||d>.022)continue;const c=t-h.y-(.12+.038*h.row)*d;if(Math.abs(c)>.015)continue;const r=.0039+42e-5*h.k,f=(d/r)**2+(c/.0036)**2,p=Math.exp(-f*1.33),y=Math.exp(-((Math.sqrt(f)-1.42)**2)*2.5),m=Math.exp(-(((d-.003)/.009)**2+(c/.0043)**2));e+=c*195*m,i+=p,l+=y}return n[a]+=.59*Math.sign(o)*e,n[a+2]+=.43*l-.81*i,1-.72*i+.16*l}function Zc(o){const t=new Xt(o.surface,new hn({side:yo})),s=new Xi(be(),be(0,0,-1)),n=be(),a=o.surface.attributes.position;return(e,i)=>{s.ray.origin.set(e,i,1.1);const l=e+","+i;let h=o.follicles?.get(l);h||(h=s.intersectObject(t,!1)[0],o.follicles?.set(l,{face:h.face,barycoord:h.barycoord}));const{a:d,b:c,c:r}=h.face,f=h.barycoord;return(p,y)=>p.fromBufferAttribute(a,d).multiplyScalar(f.x).addScaledVector(n.fromBufferAttribute(a,c),f.y).addScaledVector(n.fromBufferAttribute(a,r),f.z).applyMatrix4(y)}}function Ml(o,t,s={}){const n=[],a=[],e=[],i=Zc(t),l=41,h=Xc(t,l),d=[-1,1].flatMap(T=>[0,1,2,3].map(S=>({side:T,k:S,row:4,x:T*(.063+.012*S+.006*Ue(S*4.53+T)),y:.528+.006*S+.006*we(7*S+T)})));for(const{side:T,k:S,row:L,x:A,y:g}of[...ws,...d]){const k=L===4,M=L*4+S,R=we(M*39.35+T),_=Ue(73*M+.57*T),I=Ue(45.67*M+1.03*T+.27*R),C=k?.099+.019*S+.022*_:(.193+.037*S+.033*R+.034*I)*((T<0?[3,8,13]:[1,7,12]).includes(M)?.61:1),U=k?.37+.28*_:.443-.096*S+.142*_+.062*R,G=k?1.16-.135*S+.16*I:-.321+.187*L+.09*R+.083*_,N=k?.46+.16*_:.29+.128*R+.058*S,D=k?.212+.121*R:.748+.248*_+.193*I+.099*(3-L),Z=a.length/4;n.push({side:T,anchor:i(A,g),length:C,f:Z,brow:k,azimuth:U,elevation:G,sweep:N,droop:D,a:R,b:_,c:I});const Q=M===7?.28:(k?.511:.69)+.17*R+.061*I,B=(k?.412:.69+.059*S)+.13*_+.069*I;for(let X=0;X<=l;X++){const K=X/l;for(let J of[-1,1])a.push(J,K,Q*(.32+.68*E(.014,.147,K)),B*(.65+.35*E(0,.075,K)));const te=Z+X*2;X<l&&e.push(te,te+1,te+2,te+2,te+1,te+3)}}const c=new zo;c.setIndex(e);const r=new Ut(new Float32Array(a.length/4*3),3),f=r.clone();c.setAttribute("position",r),c.setAttribute("axis",f),c.setAttribute("widthColor",new ms(a,4));const p=Object.assign(s,{skull:{value:t.head.m},height:{value:1},maddie:{value:0}}),y=new At({side:yo,transparent:!0,depthWrite:!0,uniforms:p,defines:s.skyAxis?{HOUSE:1}:{},vertexShader:(s.skyAxis?Ti:ra+Bn)+`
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
 }`});y.forceSinglePass=!0;const m=new Xt(c,y);m.frustumCulled=!1,m.renderOrder=5,o.add(m);const v=new on,u=new St,x=be();let w=0,b=0,z=-1;return(T,S)=>{u.copy(t.head.m).invert(),h.prepare(T,u);const L=z<0?1:T.time-z;w+=(T.yaw-w)*(1-Ct(-L*15)),b+=(T.pitch-b)*(1-Ct(-L*17)),z=T.time,y.uniforms.maddie.value=T.maddie?1:0,y.uniforms.height.value=S.getDrawingBufferSize(v).y;for(const{side:A,anchor:g,length:k,f:M,brow:R,azimuth:_,elevation:I,sweep:C,droop:U,a:G,b:N,c:D}of n){g(x,u);const Z=A<0?T.face.left:T.face.right,Q=.363*T.face.reach-.19*T.sleep+.063*T.face.lift-.18*T.annoy+.028*T.breath+.076*T.face.scent,B=(R?.22:1)*(Q-.48*Z+.11*T.swat),X=.064*T.chin-.082*T.sleep+.027*we(T.time*2+G*.4)*T.walk+.12*Z,K=T.maddie&&!R?.19+.075*D-.138*I:0,te=k/l;let J=x.x,$=x.y,ie=x.z-.0012;for(let F=0;F<=l;F++){const j=F/l,P=j*j,V=(.012*N+.032*P)*we(j*(6.17+2.91*G)+D*4.7),ee=_+B-C*(.77*j+.23*P)+V-A*.34*Math.tanh((w-T.yaw)*2.54)*P,le=I+X-U*(.35*j+.65*P)-K*j+.63*V+.26*Math.tanh((b-T.pitch)*2.61)*P,he=A*Ue(le)*Ue(ee),oe=we(le),me=Ue(le)*we(ee);for(let ce=0;ce<2;ce++)r.setXYZ(M+2*F+ce,J,$,ie),f.setXYZ(M+2*F+ce,he,oe,me);J+=te*he,$+=te*oe,ie+=te*me}R||h.bend(r,f,M,te)}r.needsUpdate=f.needsUpdate=!0}}function Qc(o){const{rest:t,texture:s,rows:n}=o,a=s.image.data,e=n*512*4,{min:i,max:l,floor:h,sqrt:d}=Math,c=[],r=[];for(let S=0;S<t.count;S++){const L=t.getY(S),A=t.getZ(S);A<-.536||(L<-.352&&c.push(4*S),L>-.293&&L<.143&&A<.751&&r.push(4*S))}const f=new Float32Array(4*t.count),p=32,y=p*p,m=new Int32Array(p*y),v=new Int32Array(m.length),u=new Float32Array(c.length*6),x=new Int32Array(c.length),w=16*(y+p+1),b=1/Math.sqrt(183);let z=!1;function T(S){const L=i(1,1.51*l(S.lie,S.sit,S.stretch*.63));if(z&&f.fill(0),z=L>.001,!!z){m.fill(0);for(let A=0;A<c.length;A++){const g=c[A],k=w+h(9*a[g])+p*h(9*a[g+1])+y*h(9*a[g+2]);x[A]=k,m[k]+=6}for(let A=0,g=0;A<m.length;A++)g+=m[A],m[A]=v[A]=g;for(let A=0;A<c.length;A++){const g=c[A],k=m[x[A]]-=6;u[k]=a[g],u[k+1]=a[g+1],u[k+2]=a[g+2],u[k+3]=a[g+e],u[k+4]=a[g+e+1],u[k+5]=a[g+e+2]}for(const A of r){if(a[A+1]>-.14)continue;const g=A+e,k=g+e,M=a[g],R=a[g+1],_=a[g+2],I=a[k],C=a[k+1],U=a[k+2],G=.044-.016*l(0,-t.getY(A/4)*3),N=.645*G-G*(M*I+R*C+_*U),D=a[A]+N*M+G*I,Z=a[A+1]+N*R+G*C,Q=a[A+2]+N*_+G*U;let B=0,X=0,K=0,te=1e-4,J=0,$=0;const ie=h(9*(D+b)),F=h(9*(Z+b))*p,j=h(9*(Q+b))*y;for(let le=h(9*(D-b));le<=ie;le++)for(let he=h(9*(Z-b))*p;he<=F;he+=p)for(let oe=h(9*(Q-b))*y;oe<=j;oe+=y){const me=w+le+he+oe;for(let ce=m[me],H=v[me];ce<H;ce+=6){const re=D-u[ce],se=Z-u[ce+1],W=Q-u[ce+2],fe=1-183*(re*re+se*se+W*W);if(fe<=0)continue;const de=u[ce+3],xe=u[ce+4],ve=u[ce+5],ae=.66-.69*(M*de+R*xe+_*ve),pe=re*de+se*xe+W*ve,ge=1.06+18*pe;if(ae<=0||ge<=0)continue;const Ae=fe*fe*i(1,ae,ge);B+=de*Ae,X+=xe*Ae,K+=ve*Ae,te+=Ae,$+=pe*Ae,J=l(J,Ae)}}if(J===0)continue;const P=i(0,M*B+R*X+_*K),V=i(1,l(0,(.023-$/te)*22)),ee=.306*L*V*V*(3-2*V)*J/l(.48*te,d(B*B+X*X+K*K));B-=.84*P*M,X-=.84*P*R,K-=.84*P*_,f[A]=B*ee,f[A+1]=X*ee,f[A+2]=K*ee}}}return{force:f,update:T}}const Ys=.023,us=96,$s=8,Xs=12,Ba=`
 const float cell=${Ys};
 const vec3 box=vec3(${us}.,${us*2}.,${$s*Xs}.);
 const vec2 tiles=vec2(${$s}.,${Xs}.);
 vec3 layer(vec3 p){return (p.xzy-vec3(0.,0.,.31))/cell+.5*box;}
 vec2 coord(vec2 base,float slice){
  return (base+vec2(mod(slice,tiles.x),floor(slice/tiles.x)))/tiles;
 }
`;function Jc(o,t,s,n,a,e){const i=new Jt(us*$s,us*2*Xs,{type:Qt,depthBuffer:!1,minFilter:Ft,magFilter:Ft}),l=new Jt(512,s.rows.value,{type:Qt,depthBuffer:!1,minFilter:qt,magFilter:qt}),h=new wo,d=new wo,c=new Uo(-1,1,1,-1,.01,1),r=new zo,f=new zo;for(const w in t.attributes)r.setAttribute(w,t.attributes[w]);for(const w of["position","normal"])f.setAttribute(w,o.geometry.attributes[w]);const p=Math.floor(r.attributes.position.count/7);r.setIndex(new Ut(Uint32Array.from({length:p},(w,b)=>b*7),1));const y={depthWrite:!1,depthTest:!1,toneMapped:!1};for(const w of[0,1]){const b=new Ko(r,new At({...y,transparent:!0,blending:sa,blendSrc:mn,blendDst:mn,uniforms:{...s,worldFromBody:{value:e.matrix},next:{value:w},mass:{value:a/(p*Ys*Ys)}},vertexShader:Ba+`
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
    }`}));b.frustumCulled=!1,h.add(b)}const m=38,v=Array.from({length:m},(w,b)=>{const z=1-2*(b+.5)/m,T=Math.sqrt(1-z*z),S=b*2.399963+.171;return new nt(T*Math.cos(S),z,T*Math.sin(S))}),u=new Ko(f,new At({...y,uniforms:{field:{value:i.texture},dirs:{value:v},worldFromBody:{value:e.matrix}},vertexShader:Ba+`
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
    gl_Position=vec4(2.*(id+.5)/vec2(512.,${l.height}.)-1.,0.,1.);
    gl_PointSize=1.;
   }`,fragmentShader:"varying vec4 returned;void main(){gl_FragColor=returned;}"}));u.frustumCulled=!1,d.add(u),s.coatBounce={value:l.texture};const x=new ro;return w=>{const b=w.getRenderTarget(),z=w.getClearAlpha();w.getClearColor(x);try{w.setClearColor(0,0),w.setRenderTarget(i),w.render(h,c),w.setRenderTarget(l),w.render(d,c)}finally{w.setClearColor(x,z),w.setRenderTarget(b)}}}const ps=224,Ws=.0089,Ks=16,Ri=`
 const vec3 cells=vec3(${ps}.,${ps*2}.,${Ks**2}.);
 const float pitch=${Ws};
 vec3 voxel(vec3 p){
  return (p.xzy-vec3(0.,0.,.319))/pitch+cells*.5;
 }
 vec2 tile(float z){
  return vec2(mod(z,16.),floor(z/16.));
 }
`,e0=Ri+`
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
`;function t0(o,t,s,n,a,e){const i=new Jt(ps*Ks,ps*Ks*2,{format:gs,type:Qt,depthBuffer:!1,minFilter:Ft,magFilter:Ft}),l=new Jt(2048,Math.ceil(t.instanceCount/2048),{depthBuffer:!1,minFilter:qt,magFilter:qt}),h=new Uo(-1,1,1,-1,0,1),d=n.slice(0,n.indexOf(" vec4 view=")),c=new zo;for(const v of["home","tri","bc","gene","lock","part","swath","rate"]){const u=t.attributes[v];u.stride=u.itemSize,c.setAttribute(v,new aa(u,u.stride,0,u.normalized))}c.setAttribute("position",c.getAttribute("home"));const r=(v,u)=>{const x=new wo;x.background=new ro(0);for(const w of v){const b=new Ko(c,new At({...u,toneMapped:!1,depthTest:!1,depthWrite:!1,uniforms:{...u.uniforms,zSlice:{value:w}}}));b.frustumCulled=!1,x.add(b)}return x},f={...s,toRoom:{value:e.matrix},mass:{value:a/(Ws*Ws*t.instanceCount)}},p=r([0,1],{uniforms:f,transparent:!0,blending:sa,blendSrc:mn,blendDst:mn,vertexShader:Ri+`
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
   }`}),y=r([0],{uniforms:{...f,densityMap:{value:i.texture}},vertexShader:e0+`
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
  }`,fragmentShader:"varying vec4 illumination;void main(){gl_FragColor=illumination;}"});s.coatVolume={value:l.texture};const m=Jc(o,c,s,d,a,e);return(v,u)=>{const x=v.getRenderTarget();try{(u<0||u===1)&&(v.setRenderTarget(i),v.render(p,h),v.setRenderTarget(l),v.render(y,h)),(u<0||u===3)&&m(v)}finally{v.setRenderTarget(x)}}}function o0(o){const{home:t}=o.attributes,s=o.instanceCount,n=new Uint32Array(1<<19),a=new Float32Array(s),e=new Uint32Array(s);for(let d=0;d<s;d++){const c=Math.floor((t.getX(d)+.5)*64)&63,r=Math.floor((t.getY(d)+1)*32)&63,f=Math.floor((t.getZ(d)+2)*32)&127;e[d]=r<<13|f<<6|c}const i=(d,c)=>{n.fill(0);for(let r=d;r<c;r++)n[e[r]]++;for(let r=0,f=d;r<n.length;r++){const p=n[r];n[r]=f,f+=p}for(let r=d;r<c;r++)a[n[e[r]]++]=r},l=Math.min(s,368e3);i(0,l),i(l,s);const h=new Float32Array(s*4);for(const d of Object.values(o.attributes)){if(!d.isInstancedBufferAttribute)continue;const{array:c,itemSize:r}=d;for(let f=0,p=0;f<s;f++){let y=a[f]*r;for(let m=0;m<r;m++)h[p++]=c[y++]}c.set(h.subarray(0,s*r))}o.setAttribute("rank",new ho(a,1))}const n0="vec3(.147,.053,.049)",ca=`
${Cr}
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
const vec3 lipInterior=${n0};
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
}`;function s0(o,t,s){const a=Math.ceil(t.instanceCount/2048),e=new Jt(2048,a,{type:Qt,depthBuffer:!1,minFilter:qt,magFilter:qt}),i=new xs;i.setAttribute("position",new ms([0,0,0],3)),i.setAttribute("home",t.getAttribute("home")),i.setAttribute("st",t.getAttribute("st")),i.setAttribute("auricle",t.getAttribute("auricle")),i.instanceCount=t.instanceCount;const l=new At({uniforms:{maskTex:s.maskTex,follicles:s.follicles,jaw:{value:0},size:{value:new on(2048,a)}},toneMapped:!1,depthWrite:!1,depthTest:!1,vertexShader:ca+`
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
   void main(){gl_FragColor=dye;}`}),h=new wo,d=new Uo,c=new Ko(i,l);c.frustumCulled=!1,h.add(c),s.coatAtlas={value:e.texture};let r=!1;return o.domElement.addEventListener("webglcontextrestored",()=>{r=!1}),()=>{if(r)return;const f=o.getRenderTarget();try{o.setRenderTarget(e),o.render(h,d),r=!0}finally{o.setRenderTarget(f)}}}function a0(o){const{rest:t,normal:s}=o;let n=7439637;const a=()=>(n=Math.imul(n,16807)>>>0)/4294967296,e=Array.from({length:128},()=>[]);function i(l,h,d,c,r,f,p){let y=1/0,m=-1;for(let M=0;M<t.count;M++){const R=t.getX(M)-l,_=t.getY(M)-h,I=t.getZ(M)-d,C=R*R+_*_+I*I;C<y&&s.getX(M)*l+s.getY(M)*h>.08&&(y=C,m=M)}if(m<0||y>.009)return;l=t.getX(m),h=t.getY(m),d=t.getZ(m);const v=s.getX(m),u=s.getY(m),x=s.getZ(m),w=-c*u-x,b=-v*w,z=-c-u*w,T=-1-x*w,S=1/Math.hypot(b,z,T),L=(u*T-x*z)*S,A=(x*b-v*T)*S,g=(v*z-u*b)*S,k=(a()-.5)*.66-Math.sign(l)*.344;for(let M=0;M<r;M++){const R=(M-(r-1)*.5)*f,_=R*.038,I=.052*f*(a()-.5)+R*.014,C=d+_*T*S+I*g,U=(.0074+.0061*a())*f,G=f*(.058+.063*a()),N=(a()-.5)*10,D={x:l+_*b*S+I*L,y:h+_*z*S+I*A,z:C,ax:b*S,ay:z*S,az:T*S,bx:L,by:A,bz:g,angle:k+R*.092+.36*(a()-.5),curve:N,span:G,width:U,level:p*(.62+.56*a()),phase:a()*6.283,fork:(M+r)%3},Z=l<0?0:64;for(let Q=0;Q<64;Q++){const B=Q*.02-.51-C;Math.abs(B)<G*1.21+.018&&e[Z+Q].push(D)}}}for(const l of[-1,1])i(.146*l,.177,.374+.032*l,.38,5,1.08,.81),i(.201*l,.104,.294-.027*l,.53,4,.9,.84),i(.23*l,.013,.241+.025*l,.87,3,.8,.97),i(.156*l,.184,.146+.025*l,.42,3,.83,.64),i(.209*l,.092,.011+.019*l,.74,4,1.13,.83),i(.211*l,-.017,.097-.021*l,1.06,4,.96,.86),i(.216*l,-.112,-.032+.03*l,.64,3,.81,.76),i(.19*l,.148,-.087-.013*l,.41,2,.85,.59),i(.216*l,.026,-.184+.011*l,.28,4,.95,1.03),i(.207*l,-.105,-.23+.034*l,.97,4,.77,.79),i(.183*l,.136,.531-.01*l,1.36,3,1.13,.81),i(.202*l,.033,.466+.028*l,1.74,4,.91,.73),i(.119*l,.205,.245+.042*l,.24,4,1.03,1.08),i(.143*l,.196,.018-.013*l,.27,3,1.24,.912),i(.205*l,.092,.177+.04*l,.83,5,1.3,.96),i(.205*l,.043,-.112-.034*l,.44,4,1.39,.9),i(.202*l,-.077,.183-.03*l,1.17,5,1.09,.864),i(.203*l,.058,-.286+.025*l,.63,3,1.18,.81),i(.182*l,.117,.415-.034*l,.91,3,1.17,.84);return function(h,d,c,r){if(h.z<-.395||h.z>.69||h.y<-.245||h.y>.309||Math.abs(h.x)<.046)return;const f=e[(h.x<0?0:64)+Math.floor((h.z+.52)*50)];let p=0,y=0,m=0;for(const v of f){const u=h.x-v.x,x=h.y-v.y,w=h.z-v.z,b=(u*u+x*x+w*w)/(v.span*v.span);if(b>1)continue;const z=u*v.bx+x*v.by+w*v.bz,T=u*v.ax+x*v.ay+w*v.az+z*(v.angle+v.curve*z);if(Math.abs(T)>4*v.width)continue;const S=v.phase+87*z,L=(T+.78*d)/v.width+.33*Math.sin(S)+.21*Math.sin(2.31*S),A=v.level*(1-b)**1.47*(.83+.32*Math.sin(z*138-v.phase)),g=L+(v.fork===1?1:-1)*(4.8*z/v.span+.32*v.fork),k=A*Math.exp(-L*L),M=A*Math.exp(-.62*(L+1.62)**2),R=v.fork?A*Math.exp(-g*g):0;p+=.9*M-.92*k-.4*R,y+=2.19*L*k-.35*M+g*R,m+=k*Math.sin(S)+.39*M*Math.cos(S)+.67*R}c[r]=Math.max(-1,Math.min(1,p)),c[r+1]=Math.max(-1,Math.min(1,y)),c[r+2]=Math.max(-1,Math.min(1,m))}}function i0(o){const t=a0(o),s=o.strand,n=o.normal.array,a=new Float32Array(65536*4);let e=85997;for(let z=0;z<a.length;z++)e=Math.imul(1664525,e)+1013904223>>>0,a[z]=e/4294967296-.5;let i=0,l=0,h=0,d=0,c=0,r=0;function f(z,T,S){const L=Math.floor(z),A=Math.floor(T),g=Math.floor(S);let k=5,M=5,R=0;for(let I=0;I<8;I++){const C=L+(I&1),U=A+(I>>1&1),G=g+(I>>2),N=(C*29287+U*8017+G*22067&65535)*4,D=C-z+a[N]*.81,Z=U-T+a[N+1]*.81,Q=G-S+a[N+2]*.81,B=D*D+Z*Z+Q*Q;B<k?(M=k,k=B,R=N,d=D*i+Z*l+Q*h):B<M&&(M=B)}const _=Math.min(1,Math.sqrt(M)-Math.sqrt(k));c=.95*a[R+3]+.91*_-.29,r=a[R+1]+a[R]*.37}const p=[];function y(z,T,S,L,A,g,k,M,R,_,I=0){const C=1/Math.hypot(L,A,g),U=p.length*9+256;p.push({x:z,y:T,z:S,dx:L*C,dy:A*C,dz:g*C,span:k*.917,depth:M,w:R*.91,curve:_,bank:I,seed:6*a[U],hinge:a[U+2]*.052})}y(-.052,.212,.778,.34,-1,.32,.123,.95,.011,2.36,.042),y(.054,.237,.778,-.22,-1,.44,.118,.79,.009,-1.94,-.136),y(.037,.19,.77,-.36,-1,.21,.111,.95,.012,-1.79,.15),y(-.023,.161,.773,.33,-1,.039,.083,.77,.008,-2.7,.14),y(-.099,.13,.736,-.15,-1,-.32,.098,.69,.011,1.8),y(.079,.137,.742,-.59,-1,.11,.124,.88,.01,-1.92,.071),y(.009,.097,.758,-.34,-1,-.23,.092,.67,.011,-.87,.219);for(const z of[-1,1]){const T=z;y(.156*T,.217+.023*T,.676,.29*T,-1,-.41,.105,.77,.012,2.18,.21),y(.174*T,.173-.019*T,.662,.21*T,-1,-.63,.104,.7,.011,1.28,-.22),y(.186*T,.146-.016*T,.638,.14*T,-1,-.82,.086,.57,.009,-1.13,.13),y(.216*T,.168,.433,.11*T,-.59,-1,.166,.83,.012,1.4),y(.212*T,.126+.02*T,.395,.23*T,-.59,-1,.094,.69,.009,2.7),y(.222*T,.055,.345-.012*T,.13*T,-.24,-1,.124,.63,.013,-.51),y(.232*T,-.02,.386,.11*T,-.12,-1,.106,.72,.011,-1.06),y(.217*T,.183,.236+.019*T,-.24*T,-.78,-1,.146,.52,.016,1.8),y(.209*T,.138,.201,-.33*T,-.69,-1,.098,.5,.011,1.86),y(.187*T,.207,.083,.09*T,-.91,-1,.112,.47,.01,-1.21),y(.211*T,.046,.175+.03*T,.12*T,-.51,-1,.101,.48,.015,-1.32),y(.2*T,-.019,.13,.28*T,-.54,-1,.128,.56,.011,-2.52),y(.196*T,-.043,.066+.021*T,.16*T,-.67,-1,.113,.48,.009,-.91),y(.182*T,-.084,-.048,.19*T,-.39,-1,.152,.78,.014,-2.05,.12),y(.203*T,-.021,-.125,.71*T,-.25,-1,.167,.92,.014,-2.37,.18),y(.219*T,.064,-.184,.17*T,-.47,-1,.096,.68,.009,-1.14),y(.216*T,-.07,-.229,-.11*T,-1,-.29,.106,.49,.012,1.39),y(.2*T,-.173,-.25,-.11*T,-1,-.51,.089,.61,.01,-1.2),y(.24*T,-.096,.487,.26*T,-1,-.05,.105,.7,.011,1.97),y(.215*T,-.155,.423,.21*T,-1,-.21,.081,.53,.009,2.64);for(let S=0;S<31;S++){const L=z===1?0:311,A=L+S*7,g=.077+a[A]*.377,k=.175+a[A+1]*.932,M=T*(.222-.59*g*g);y(M,g,k,a[A+2]*.63,-.56+a[A+3],-1,.056+.057*a[A+4],.39+.38*a[A+5],.008+.005*a[A+6],5*a[A+7])}}const m=Array.from({length:96},()=>[]);for(const z of p)for(let T=0;T<48;T++){const S=T*.03-.52;S>z.z+z.span||S+.03<z.z-z.span||(z.x+z.span>0&&m[T].push(z),z.x-z.span<0&&m[T+48].push(z))}const v=[[-.079,.676,.098,.128,.64],[-.064,.741,.071,.108,.71],[-.049,.693,.112,.087,.83],[-.04,.635,.067,-.049,.65],[-.031,.747,.082,.094,.76],[-.022,.684,.101,.018,.75],[-.008,.725,.113,-.029,.95],[.004,.673,.088,-.103,.55],[.011,.743,.065,.041,.72],[.023,.699,.121,-.091,.8],[.039,.671,.084,-.132,.87],[.047,.743,.077,-.032,.63],[.057,.688,.083,-.142,.95],[.062,.765,.063,-.117,.53],[.079,.724,.082,-.179,.69],[.088,.655,.068,-.279,.58]];function u(z,T,S,L){let A=0,g=0;const k=Math.min(1,(S.y-.516)/.068),M=S.x+.0034*Math.sin(38*S.z+29*S.x)+.0014*Math.sin(89*S.z+117*S.x)+.58*L,R=S.z-.41*(S.y-.612);for(const[_,I,C,U,G]of v){const N=(R-I)/C;if(Math.abs(N)>=1)continue;const D=(M-_-U*(R-I))/.0045;if(Math.abs(D)>3.8)continue;const Z=(.93+.24*Math.sin(147*_))*k*G*(1-N*N)**1.36,Q=Math.exp(-D*D);A+=Z*(.48*Math.exp(-((D-1.41)**2)*.76)-Q),g-=Z*1.63*D*Q}z[T]=Math.max(-.84,Math.min(.78,A)),z[T+1]=.19*A,z[T+2]=Math.max(-.88,Math.min(.88,g))}const x=[[.085,.427,.056,-.044,.69],[.127,.412,.074,.12,.85],[.175,.395,.055,.063,.83],[.101,.377,.061,.087,.67],[.16,.361,.085,.245,.92],[.097,.348,.062,-.046,.65],[.155,.324,.079,.256,.73],[.094,.305,.074,-.029,.48]];function w(z,T,S,L){const A=Math.sign(S.x),g=.79*Math.abs(S.x)+.68*(.918-S.z),k=S.y-.002*A+.001*Math.sin(119*g-38*S.y+A)+.64*L;let M=0,R=0;for(const[_,I,C,U,G]of x){const N=g-_,D=N/C;if(Math.abs(D)>=1)continue;const Z=(k-I-U*N-1.24*N*N+.0014*Math.cos(84*g+I*271+A))/.0048;if(Math.abs(Z)>4)continue;const Q=.274*G*(1-D*D)**1.23*(.77+.28*Math.sin(63*N+230*I+A)),B=Math.exp(-.92*Z*Z);M+=Q*(.86*Math.exp(-.6*(Z-1.33)**2)-.93*B),R+=Q*Z*B*2.4}z[T]=M,z[T+1]=-.24*M,z[T+2]=A*R}function b(z,T,S,L){const{x:A,y:g,z:k}=S;if(g>.516&&Math.abs(A)<.129&&k>.474&&k<.933)return u(z,T,S,L);if(g>.273&&g<.47&&Math.abs(A)>.029&&k>.709)return w(z,T,S,L);if(g<-.325||g>.321||k<-.432||k>.801)return;let M=0,R=0,_=0;for(const I of m[Math.floor((k+.52)/.03)+(A>=0?0:48)]){const C=A-I.x,U=g-I.y,G=k-I.z,N=C*C+U*U+G*G;if(N>=I.span*I.span)continue;const D=C*I.dx+U*I.dy+G*I.dz,Z=C*i+U*l+G*h,Q=D+I.curve*Z*Z+I.bank*Z+L;if(Math.abs(Q)>I.w*4.8)continue;const B=I.seed+Z*71,X=.37*Math.sin(B)+.214*Math.sin(181*Z+B)+.21*Math.sin(39*Z-B*.34),K=Q/I.w+X;if(Math.abs(K)>4.2)continue;const te=I.depth*(1-N/(I.span*I.span))**1.36*(.82+.23*Math.sin(126*Z-I.seed)),J=K+(Z-I.hinge)*(3.6+I.seed*1.38)/I.span-1.1;if(Math.abs(J)<3.8){const j=te*Math.exp(-J*J*.82);M-=.53*j,_+=J*j}const $=te*Math.exp(-K*K*.94),ie=te*Math.exp(-((K-1.58)**2)*.5);M+=.73*ie-1.07*$;const F=1.87*K*te*Math.exp(-.71*K*K);R+=F,_+=F*(I.dx*i+I.dy*l+I.dz*h)}z[T]=Math.min(.94,Math.max(-1,M)),z[T+1]=Math.min(.93,Math.max(-.93,R)),z[T+2]=Math.min(.68,Math.max(-.68,_))}return function(T,S,L,A,g,k,M,R){let _=0,I=0,C=0,U=0,G=0,N=0;for(let le=0;le<3;le++){const he=A[S+le]*3,oe=g[S+le];U+=n[he]*oe,G+=n[he+1]*oe,N+=n[he+2]*oe,_+=s[he]*oe,I+=s[he+1]*oe,C+=s[he+2]*oe}const D=G*C-N*I,Z=N*_-U*C,Q=U*I-G*_,B=1/Math.sqrt(.019+D*D+Z*Z+Q*Q);i=D*B,l=Z*B,h=Q*B;const X=L.x+.011*Math.sin(21*L.z+15*L.y),K=L.y+.008*Math.cos(31*L.x-16*L.z),te=L.z+.018*Math.sin(17*L.y+21*L.x+4.7*L.z),J=Math.max(0,Math.min(1,(.042-k)/.029));f(22*X+72,24*K+61,te*18.1);const $=r,ie=c,F=d;f(78*X,92*K,65*te);const j=d,P=r,V=c;f(183*X,209*K,te*154),T[S]=(.293*F+.207*j)*(1-J)+(.206*j+.152*d)*J,T[S+1]=(.84*$+.48*P)*(1-J)+(.66*P+.56*r)*J,T[S+2]=(.32*ie+.7*V+.41*c)*(1-J)+(.39*V+.62*c)*J;const ee=.004*$+.0032*P+.0015*r;b(M,S,L,ee),t(L,ee,R,S)}}function r0(o,t,s){const i=new Jt(3072,3072,{format:na,type:Qt,generateMipmaps:!0,minFilter:Wo,magFilter:Ft}),l=new Jt(512,s,{depthBuffer:!1,minFilter:qt,magFilter:qt}),h=new Uo(-1,1,1,-1,.1,5),d=new wo,c=new wo,r=[],f=[],p=[];for(let u=0;u<16;u++){const x=1-(u+.5)*2/16,w=Math.sqrt(1-x*x),b=u*2.399963+.71,z=new nt(Math.cos(b)*w,x,Math.sin(b)*w),T=new Uo(-1.83,1.83,1.83,-1.83,.15,4.85);T.position.copy(z).multiplyScalar(2.5),T.lookAt(0,0,0),T.updateMatrixWorld();const S=new St().multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse);f.push(S),p.push(z),r.push(T)}const y=new Xt(o.geometry,new At({side:yo,toneMapped:!1,vertexShader:`void main(){
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`void main(){
    float z=gl_FragCoord.z*2.-1.;
    gl_FragColor=vec4(z,z*z,0.,1.);
  }`}));y.frustumCulled=!1,d.add(y);const m=new zo;m.setAttribute("position",o.geometry.attributes.position),m.setAttribute("normal",o.geometry.attributes.normal);const v=new Ko(m,new At({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{depthAtlas:{value:i.texture},views:{value:f},dirs:{value:p}},vertexShader:`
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
   void main(){gl_FragColor=access;}`}));return v.frustumCulled=!1,c.add(v),t.hemisphere={value:l.texture},u=>{const x=u.getRenderTarget(),w=u.autoClear,b=u.getClearColor(new ro),z=u.getClearAlpha();try{u.autoClear=!1,i.viewport.set(0,0,4*768,4*768),u.setRenderTarget(i),u.setClearColor(16777215,1),u.clear();for(let T=0;T<16;T++)i.texture.generateMipmaps=T===15,i.viewport.set(T%4*768,Math.floor(T/4)*768,768,768),u.setRenderTarget(i),u.render(d,r[T]);u.setRenderTarget(l),u.clear(),u.render(c,h)}finally{u.setRenderTarget(x),u.setClearColor(b,z),u.autoClear=w}}}const Li=1.155;function c0(o,t){const s=.398-.005*(o/.029)**2-.0021*Math.exp(-((o/.006)**2)),n=Math.min(1,Math.max(0,(o+.002)/.03)),a=.362+.02*n*n*(3-2*n);return Math.min(t-a,s-t,.0318-o-.39*Math.abs(.39-t))}const l0="mix(vec3(.29,.395,.285),vec3(.515,.552,.421),smoothstep(.373,.388,p.y))",h0=`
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
 float x=${Li}*abs(p.x),y=p.y;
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
 return planum(p,N,worldPoint,color,light,${l0});
}
`,f0=` vec3 comb=guide-n*dot(n,guide);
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
`,la=`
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
`,ha=si+ca+ra+Bn+Gs+`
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
${f0}`,qa=`
 vec3 side=normalize(cross(view.xyz,strand));
 float pixel=-2.*view.z/(screenHeight*projectionMatrix[1][1]);
 float shortCoat=1.-smoothstep(.012,.046,length0);
 float width=mix(.000255,.000155,shortCoat)*(.88+seed*.23+.16*top+.36*down);
 float taper=1.-smoothstep(visibleRoots*.91,visibleRoots,rank);
 float radius=max(width,pixel*.349)*taper*smoothstep(.00009,.00046,length0);
 view.xyz+=side*position.x*radius*(1.-.92*u);
 gl_Position=projectionMatrix*view;
`,d0=`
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
`,u0=`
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
`;function p0(o){const t=new xs,s=new Float32Array(256*21),n=new Uint16Array(256*15);for(let a=0;a<256;a++){s.set(o.attributes.position.array,21*a);for(let e=0;e<15;e++)n[15*a+e]=a*7+o.index.getX(e)}return t.setAttribute("position",new Ut(s,3)),t.setIndex(new Ut(n,1)),t.instanceCount=Math.ceil(o.instanceCount/256),t}const m0=`
 uniform highp sampler2D envelope;
 flat out highp uvec4 knots[4];
`+ha.replace("vec3 p=origin.xyz;",`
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
  ${la}
  ${qa.slice(0,qa.indexOf(" view.xyz+="))}
  vec2 dx=side.xy*radius*(1.-.92*u);
  knots[i]=uvec4(floatBitsToUint(view.xyz),packHalf2x16(dx*1024.));
 }
 ivec2 texel=ivec2(gl_VertexID%2048,gl_VertexID/2048);
 gl_Position=vec4((vec2(texel)+.5)*2./vec2(textureExtent)-1.,0.,1.);
 gl_PointSize=1.;
}
`;function g0(o,t,s,n){const a=Math.ceil(t.instanceCount/2048),e=new Jt(2048,a,{type:Qt,count:4,depthBuffer:!1,minFilter:qt,magFilter:qt});s.envelope={value:null};const i=new zo;for(const b of["home","tri","bc","st","gene","ao","rank","lock","part","swath"]){const z=t.getAttribute(b);z.stride=z.itemSize,i.setAttribute(b,new aa(z,z.stride,0,z.normalized))}i.setAttribute("position",i.getAttribute("home"));const l=`
 varying vec3 tones[4];
 `+ha.replace("centroid varying vec3 tint;","vec3 tint;").replace("float u=position.y;","float u;")+`
 float homeLoft=loft;
 const float knot[4]=float[4](0.,.36,.71,1.);
 for(int i=0;i<4;i++){
  u=knot[i];loft=homeLoft;
  ${la}
  ${d0.replaceAll("gl_InstanceID","gl_VertexID")}
  tones[i]=tint;
 }
 ivec2 texel=ivec2(gl_VertexID%2048,gl_VertexID/2048);
 gl_Position=vec4((vec2(texel)+.5)*2./vec2(2048.,${a}.)-1.,0.,1.);
 gl_PointSize=1.;
}`,h=new At({uniforms:s,vertexShader:l,depthTest:!1,depthWrite:!1,toneMapped:!1,fragmentShader:`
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
 `}),d=new Jt(2048,a,{type:Za,format:Wi,count:4,depthBuffer:!1,minFilter:qt,magFilter:qt}),c=new zo;for(const[b,z]of Object.entries(i.attributes))c.setAttribute(b,z);const r=new Ko(c,new At({uniforms:s,vertexShader:m0.replaceAll("textureExtent","2048.,"+a+"."),glslVersion:Ki,fragmentShader:`
   flat in highp uvec4 knots[4];
   layout(location=0) out highp uvec4 a;
   layout(location=1) out highp uvec4 b;
   layout(location=2) out highp uvec4 c;
   layout(location=3) out highp uvec4 d;
   void main(){a=knots[0];b=knots[1];c=knots[2];d=knots[3];}
  `,depthTest:!1,depthWrite:!1,toneMapped:!1}));r.frustumCulled=!1,r.matrixAutoUpdate=!1;const f=new wo;f.add(r);for(let b=0;b<4;b++)s["knots"+b]={value:d.textures[b]};s.endRoot={value:t.instanceCount};const p=4,y=new Uint32Array(t.instanceCount);let m=0;const v=[];for(let b=0;b<p;b++){v.push(m);for(let z=b;z<y.length;z+=p)y[m++]=z}v.push(m),i.setIndex(new Ut(y,1));const u=new Ko(i,h);u.matrixAutoUpdate=!1,u.frustumCulled=!1;const x=new wo;x.add(u);for(let b=0;b<4;b++)s["tone"+b]={value:e.textures[b]};let w=-1;return n.domElement.addEventListener("webglcontextrestored",()=>{w=-1}),(b,z)=>{o.updateWorldMatrix(!0,!1),u.matrix.copy(o.matrixWorld),u.matrixWorldNeedsUpdate=!0;const T=n.getRenderTarget(),S=n.autoClear;w<0||z>.25?i.setDrawRange(0,t.instanceCount):i.setDrawRange(v[w],v[w+1]-v[w]),w=(w+1)%p;try{r.matrix.copy(u.matrix),r.matrixWorldNeedsUpdate=!0,n.autoClear=!1,n.setRenderTarget(d),n.render(f,b),n.setRenderTarget(e),n.render(x,b)}finally{n.autoClear=S,n.setRenderTarget(T)}}}const x0=`
centroid varying vec3 tint;

void main(){
 gl_FragColor=vec4(tint,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function y0(o){return()=>(o=Math.imul(o^o>>>16,73244475),o=Math.imul(o^o>>>16,73244475),o=(o^o>>>16)>>>0,o/4294967296)}function w0(o,t,s){const{rest:n}=t,a=qr(o.geometry,n);s=t.toeOcclusion?.(s)??s;for(let e=0;e<n.count;e++){const i=E(.734,.815,n.getZ(e))*E(.277,.379,n.getY(e));s[e]=Math.round(Le(s[e],246,ye(i,.91*a[2*e])))}return o.geometry.setAttribute("rootAO",new Zi(s,1,!0)),{shell:a,shade:s}}function v0(o){const t=y0(63121471);for(let s=0;s<o;s++)t(),t(),t(),t()>=.36&&t(),t(),t(),t(),t();return t}function b0(o,t,s,n,a=0,e=null){const{rest:i}=t,{shell:l,shade:h}=w0(o,t,s),d=i0(t),c=v0(a),r=o.geometry,f=r.index.array,p=r.attributes.coatSite.array,y=new xs,m=new Float32Array(2*n),v=new Float32Array(3*n),u=new Float32Array(n),x=new Float32Array(3*n),w=new Float32Array(3*n),b=new Float32Array(n*3),z=new Float32Array(3*n),T=new Float32Array(3*n),S=new Float32Array(2*n),L=new Float32Array(4*n),A=be(),g=be(),k=be(),M=be();let R=0;const _=new Float32Array(f.length/3),I=_.slice(),C=new Float32Array(n);for(let N=0;N<f.length;N+=3){A.fromBufferAttribute(i,f[N]),g.fromBufferAttribute(i,f[N+1]),k.fromBufferAttribute(i,f[N+2]);const D=Se(A.x+g.x+k.x)/3,Z=(A.y+g.y+k.y)/3,Q=(A.z+g.z+k.z)/3,B=g.sub(A).cross(k.sub(A)).length(),X=E(.083,.036,io(D-.088,(Z-.474)*1.23))*E(.778,.839,Q),K=E(.176,.314,Z)*E(.543,.831,Q),J=1+3.25*(E(.53,.595,Z)*E(.098,.154,D))+1.1*E(-.53,-.627,Z)+1.2*E(-.47,-.59,Q)+6.2*K+16*X;I[N/3]=1/J,R+=B*J,_[N/3]=R}const U=new Uint32Array(65536),G=_.length-1;for(let N=0,D=0;N<U.length;N++){const Z=N/U.length*R;for(;D<G&&_[D]<Z;)D++;U[N]=D}for(let N=0;N<n;N++){const D=c(),Z=D*R;let Q=U[Math.floor(D*U.length)];for(;Q<G&&_[Q]<Z;)Q++;C[N]=I[Q];const B=Q*3;let X=c(),K=c();X+K>1&&(X=1-X,K=1-K);const te=N*2;M.setScalar(0);for(let pe=0;pe<3;pe++){let ge=f[B+pe],Ae=pe===0?X:pe===1?K:1-X-K;u[N]+=h[ge]*Ae/255,z[3*N+pe]=ge,T[3*N+pe]=Ae,M.addScaledVector(A.fromBufferAttribute(i,ge),Ae),m[te]+=Ae*l[2*ge],m[te+1]+=Ae*l[2*ge+1],S[te]+=Ae*p[2*ge],S[te+1]+=Ae*p[2*ge+1]}M.toArray(b,3*N);const{x:J,y:$,z:ie}=M,F=E(-.485,-.57,ie)*E(.138,.05,Se(J)),j=E(.623,.87,ie)*E(.156,.34,$),P=E(.49,.613,$)*E(.074,.143,Se(J)),V=E(.17,.54,ie)*E(.845,.639,ie)*E(-.345,.126,$),ee=E(-.111,-.498,$),le=c()<.36,he=le?-1:c()**7;let oe=.055+.009*V-.032*ee;oe*=1-.077*ee*E(-.647,-.543,$),oe=Le(oe,.049-.009*S[te+1],F),oe=Le(oe,.0095,E(-.558,-.627,$)*E(.005,.054,ie-(ie>0?.537:-.405))),ie<-.426&&ie>-.496&&S[te]<.1&&(oe*=Le(.043,1,E(.016,.063,io(J,($-.017)*1.23)))),oe=Le(oe,.0081,j),oe=Le(oe,.0175,E(.467,.585,$)*E(.54,.689,ie));const me=E(.518,.612,$)*E(.496,.615,ie)*E(.151,.073,Se(J));if(oe=Le(oe,.0215,me),oe=Le(oe,.009,P),P>0){const pe=m[te];oe*=1-.68*pe*E(.002,.022,.225-Se(J));const ge=ci(J,$);let Ae=0,Me=0;for(let Te=0;Te<3;Te++)Ae+=t.normal.getZ(z[3*N+Te])*T[3*N+Te],Me+=t.normal.getX(z[3*N+Te])*T[3*N+Te];const Pe=E(.652,.693,ie)*E(.145,.187,Se(J))*E(-.04,.49,Ae),Ce=hi(ge,$,ie,Ae,Math.sign(J)*Me),je=$+.42*ge+.005*we(129*J+41*$)+.002*we(274*J),ue=Ct(-(((je-.586)/.014)**2))+.62*Ct(-(((je-.611)/.009)**2))+.81*Ct(-(((je-.63)/.013)**2))+.48*Ct(-(((je-.658)/.012)**2));oe+=Ce*(.004+ue*(le?.004:.011+.064*he));const ne=li(J,$,ie,Ae),Ze=we(101*$-45*Se(J)+.71*we(178*$+22*J)),Ee=E(.02,.06,-ge);oe+=ne*Ee*(.726+.106*Ze)*(le?.004:.019+.048*he);const qe=je-.59+.18*(Se(J)-.19)+.002*we(87*J),Ve=Pe*E(.212,.18,Se(J))*Ct(-((qe/.009)**2));oe+=Ve*(.006+.023*he);const Je=$-.561+.32*(Se(J)-.186)+.003*we(213*J+36*$),_e=Pe*Ct(-((Je/.013)**2))*E(.134,.2,Se(J));oe+=_e*(le?.003:.017+.028*he)}oe=Le(oe,.019,E(.52,.731,ie)*E(.255,.442,$)*E(.115,.19,Se(J))*(1-P));const ce=E(.704,.874,ie)*E(.209,.292,$)*E(.381,.326,$);oe=Le(oe,.014+.004*E(.337,.294,$),ce);const H=E(.68,.809,ie)*E(.93,.853,ie)*E(.19,.254,$)*E(.367,.304,$);oe*=1-.055*H;const re=E(.514,.707,ie)*E(.874,.765,ie)*E(.071,.205,$)*E(.42,.286,$);oe=Le(oe,.032,re*.87*(1-.26*H));const se=E(.505,.701,ie)*E(.868,.754,ie)*E(-.02,.13,$)*E(.327,.236,$);oe=Le(oe,.041,se*.82);const W=E(.038,.117,Se(J))*E(.72,.844,ie)*E(.264,.34,$)*E(.475,.4,$);if(oe+=W*(.0025+.008*he),ie>.765){const pe=Se(J),ge=pe*Li,Ae=c0(ge,$),Me=E(.389,.401,$),Pe=Me*(63e-5*we(1203*J)+32e-5*we(1901*J+656*$));oe*=1-E(-.008,8e-4+.0012*Me,Ae+Pe);const Ce=Mo(pe),je=$-Ce,ue=E(.86,.919,ie)*E(.409,.372,$)*E(.309,.342,$),ne=.47*we(989*J+423*$)+.31*we(1807*J-1408*$)+.22*we(3022*J+2629*$);oe*=1-ue*(.246-.194*ne-.255*ye(0,he));const Ze=E(.002,-.004,je)*E(.043,.016,pe),Ee=E(.0039+.0019*ne+.00242*Ze,48e-5+88e-5*Ze,Se(je))*E(.056,.029,pe),qe=E(.0046+86e-5*ne,.0013,pe)*E(.334,.344,$)*E(.38,.365,$);if(oe*=1-.997*E(.869,.913,ie)*ye(Ee,qe),S[te]<0){const Je=Se(S[te+1])+41e-5*we($*549+J*1882)+32e-5*we(J*679+ie*546)+29e-5*we(789*J+927*$),_e=E(.466,.485,$-.147*(pe-.084)),De=E(.001,.0027,Je)*E(.0084,.003,Je)*_e*(.001+.004*he)*(.63+.31*we(962*J)+.27*we($*653+J*461));oe=Le(.0032,oe,E(.001,.013,Je))*E(53e-5,.0021,Je)+De,S[te]<=-1&&(oe=0)}}d(w,3*N,M,z,T,oe,x,v),oe*=Kc(J,$,ie,w,3*N);const fe=c(),de=w[3*N+1],ve=.48+.3*E(.01,.059,oe)+.22*F,ae=le?.52+.24*c():.979+ve*(.159*(c()-.5)+.192*he+.116*de+.219*w[3*N+2]);L[4*N]=fe,L[4*N+1]=oe*ae,L[4*N+2]=(c()+c()-1)*.075+.052*de,L[4*N+3]=he,e&&(N+1&32767)===0&&e(N+1)}return e&&n%32768&&e(n),y.setAttribute("rate",new ho(C,1)),y.setAttribute("auricle",new ho(m,2)),y.setAttribute("part",new ho(x,3)),y.setAttribute("swath",new ho(v,3)),y.setAttribute("lock",new ho(w,3)),y.setAttribute("ao",new ho(u,1)),y.setAttribute("home",new ho(b,3)),y.setAttribute("tri",new ho(z,3)),y.setAttribute("bc",new ho(T,3)),y.setAttribute("st",new ho(S,2)),y.setAttribute("gene",new ho(L,4)),y.setAttribute("position",new ms([-1,0,0,1,0,0,-1,.36,0,1,.36,0,-1,.71,0,1,.71,0,0,1,0],3)),y.setIndex([0,1,2,2,1,3,2,3,4,4,3,5,4,5,6]),y.instanceCount=n,{h:y,total:R}}function zl(o,t,s,n,a,e,i){const{rest:l,rows:h,texture:d}=t,c=innerWidth<640?129e4:223e4,{h:r,total:f}=b0(o,t,a,c);o0(r);const p=new At({vertexShader:u0,fragmentShader:x0,side:yo,uniforms:{...s.canopy,...i,floorMap:{value:s.floorProbe.texture},foldState:{value:be()},jaw:{value:0},maskTex:{value:n},follicles:{value:Wc()},frames:{value:d},rows:{value:h},sun:{value:s.sun.position},screenHeight:{value:1},visibleRoots:{value:c}}}),y=new Xt(p0(r),p);y.frustumCulled=!1,o.add(y);const m=Pr(o,p.uniforms),v=s0(e,r,p.uniforms),u=r0(o,p.uniforms,h),x=ha+la,w=$c(o,{geometry:r},p.uniforms,x),b=t0(o,r,p.uniforms,x,f*.5,o.parent);o.material=new At({uniforms:p.uniforms,vertexShader:ra+Bn+Gs+`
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
   }`,fragmentShader:si+ca+Gs+h0+`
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
   }`});const z=g0(o,r,p.uniforms,e),T=h*512*4*3,S=d.image.data,L=new Float32Array(l.count*3),A=new Float32Array(l.count*3),g=A.slice(),k=new Float32Array(l.count);for(let G=0;G<l.count;G++){const N=l.getZ(G),D=l.getY(G),Z=E(.56,.822,N)*E(.17,.331,D),Q=E(-.12,-.61,D);k[G]=(.108+.054*E(-.39,-.68,N))*(1-.97*Z)*(1-.89*Q)}let M=-1;e.domElement.addEventListener("webglcontextrestored",()=>{M=-1});let R=!1;const _=new on,{delta:I,pull:C}=t.brush,U=Qc(t);return function(N,D,Z,Q){p.uniforms.envelope.value=Q,m(),p.uniforms.jaw.value=N.jaw,p.uniforms.foldState.value.set(.63*N.lie+.42*N.sit-.26*N.stretch,.3+.25*N.sit+.24*N.lie+.42*N.sleep+.46*N.pitch-.3*N.chin,.47*N.yaw),p.uniforms.screenHeight.value=e.getDrawingBufferSize(_).y;const B=Z.position.distanceTo(o.parent.position);p.uniforms.visibleRoots.value=Math.round(c*Le(1,.74,E(5.5,8.5,B)));const X=N.contact?.current(),K=1/ye(1e-8,I.lengthSq()),te=N.contact?.pressure??1,J=48-14*te,$=Ct(-D*24),ie=Ct(-D*3.9),F=Ct(-D*24),j=Ct(-D*11),P=1/ye(.005,D);U.update(N);const V=o.parent.matrix.elements;for(let ee=0;ee<l.count;ee++){const le=ee*4,he=ee*3,oe=le+T;let me=0,ce=0,H=0,re=0;if(X){ce=S[le]-X.x,H=S[le+1]-X.y,re=S[le+2]-X.z;const ne=Ie(1,ye(0,-(ce*I.x+H*I.y+re*I.z)*K));ce+=ne*I.x,H+=ne*I.y,re+=ne*I.z;const Ze=ce*ce+H*H+re*re;if(Ze*J<1){const Ee=le+h*512*4,qe=S[Ee]*ce+S[Ee+1]*H+S[Ee+2]*re,Ve=1-E(.03,.089,qe);me=ye(0,1-J*Ze)*(1-.24*ne)*Ve*te}}const se=S[le],W=S[le+2],fe=V[0]*se+V[8]*W+V[12],de=S[le+1],xe=V[2]*se+V[10]*W+V[14],ve=(fe-A[he])*P-g[he],ae=(de-A[he+1])*P-g[he+1],pe=(xe-A[he+2])*P-g[he+2];A[he]=fe,A[he+1]=de,A[he+2]=xe,R&&(g[he]+=ve*(1-j),g[he+1]+=ae*(1-j),g[he+2]+=pe*(1-j));const ge=R?-k[ee]*(1-me)/Math.sqrt(1+.42*(ve*ve+ae*ae+pe*pe)):0,Ae=(ve*V[0]+pe*V[2])*ge,Me=ae*ge,Pe=(ve*V[8]+pe*V[10])*ge,Ce=ye(me*me,S[oe+3]*ie),je=me?24:Le(24,4.8,Ie(1,Ce*2.72)),ue=me?$:Ce>1e-4?Ct(-je*D):F;for(let ne=0;ne<3;ne++){const Ze=(ne===0?Ae:ne===1?Me:Pe)+U.force[le+ne]+me*me*((ne===0?C.x+ce*6.6:ne===1?C.y+H*6.6:C.z+re*6.6)-S[le+h*512*4+ne]*.584),Ee=S[oe+ne]-Ze,qe=L[he+ne]+Ee*je;S[oe+ne]=Ze+(Ee+qe*D)*ue,L[he+ne]=(L[he+ne]-qe*D*je)*ue}S[oe+3]=Ce}R=!0,v(),M<=0&&u(e),w(e),b(e,M),M=(M+1)%4,z(Z,D)}}class Tl extends Qi{constructor(t){super(t),this.type=Qt}parse(t){const i=function(L,A){switch(L){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(A||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(A||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(A||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(A||""))}},r=function(L,A,g){A=A||1024;let M=L.pos,R=-1,_=0,I="",C=String.fromCharCode.apply(null,new Uint16Array(L.subarray(M,M+128)));for(;0>(R=C.indexOf(`
`))&&_<A&&M<L.byteLength;)I+=C,_+=C.length,M+=128,C+=String.fromCharCode.apply(null,new Uint16Array(L.subarray(M,M+128)));return-1<R?(L.pos+=_+R+1,I+C.slice(0,R)):!1},f=function(L){const A=/^#\?(\S+)/,g=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,k=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,M=/^\s*FORMAT=(\S+)\s*$/,R=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,_={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let I,C;for((L.pos>=L.byteLength||!(I=r(L)))&&i(1,"no header found"),(C=I.match(A))||i(3,"bad initial token"),_.valid|=1,_.programtype=C[1],_.string+=I+`
`;I=r(L),I!==!1;){if(_.string+=I+`
`,I.charAt(0)==="#"){_.comments+=I+`
`;continue}if((C=I.match(g))&&(_.gamma=parseFloat(C[1])),(C=I.match(k))&&(_.exposure=parseFloat(C[1])),(C=I.match(M))&&(_.valid|=2,_.format=C[1]),(C=I.match(R))&&(_.valid|=4,_.height=parseInt(C[1],10),_.width=parseInt(C[2],10)),_.valid&2&&_.valid&4)break}return _.valid&2||i(3,"missing format specifier"),_.valid&4||i(3,"missing image size specifier"),_},p=function(L,A,g){const k=A;if(k<8||k>32767||L[0]!==2||L[1]!==2||L[2]&128)return new Uint8Array(L);k!==(L[2]<<8|L[3])&&i(3,"wrong scanline width");const M=new Uint8Array(4*A*g);M.length||i(4,"unable to allocate buffer space");let R=0,_=0;const I=4*k,C=new Uint8Array(4),U=new Uint8Array(I);let G=g;for(;G>0&&_<L.byteLength;){_+4>L.byteLength&&i(1),C[0]=L[_++],C[1]=L[_++],C[2]=L[_++],C[3]=L[_++],(C[0]!=2||C[1]!=2||(C[2]<<8|C[3])!=k)&&i(3,"bad rgbe scanline format");let N=0,D;for(;N<I&&_<L.byteLength;){D=L[_++];const Q=D>128;if(Q&&(D-=128),(D===0||N+D>I)&&i(3,"bad scanline data"),Q){const B=L[_++];for(let X=0;X<D;X++)U[N++]=B}else U.set(L.subarray(_,_+D),N),N+=D,_+=D}const Z=k;for(let Q=0;Q<Z;Q++){let B=0;M[R]=U[Q+B],B+=k,M[R+1]=U[Q+B],B+=k,M[R+2]=U[Q+B],B+=k,M[R+3]=U[Q+B],R+=4}G--}return M},y=function(L,A,g,k){const M=L[A+3],R=Math.pow(2,M-128)/255;g[k+0]=L[A+0]*R,g[k+1]=L[A+1]*R,g[k+2]=L[A+2]*R,g[k+3]=1},m=function(L,A,g,k){const M=L[A+3],R=Math.pow(2,M-128)/255;g[k+0]=Yn.toHalfFloat(Math.min(L[A+0]*R,65504)),g[k+1]=Yn.toHalfFloat(Math.min(L[A+1]*R,65504)),g[k+2]=Yn.toHalfFloat(Math.min(L[A+2]*R,65504)),g[k+3]=Yn.toHalfFloat(1)},v=new Uint8Array(t);v.pos=0;const u=f(v),x=u.width,w=u.height,b=p(v.subarray(v.pos),x,w);let z,T,S;switch(this.type){case fn:S=b.length/4;const L=new Float32Array(S*4);for(let g=0;g<S;g++)y(b,g*4,L,g*4);z=L,T=fn;break;case Qt:S=b.length/4;const A=new Uint16Array(S*4);for(let g=0;g<S;g++)m(b,g*4,A,g*4);z=A,T=Qt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:w,data:z,header:u.string,gamma:u.gamma,exposure:u.exposure,type:T}}setDataType(t){return this.type=t,this}load(t,s,n,a){function e(i,l){switch(i.type){case fn:case Qt:i.colorSpace=Fo,i.minFilter=Ft,i.magFilter=Ft,i.generateMipmaps=!1,i.flipY=!0;break}s&&s(i,l)}return super.load(t,e,n,a)}}class Al extends Ji{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(s){return new A0(s)}),this.register(function(s){return new S0(s)}),this.register(function(s){return new j0(s)}),this.register(function(s){return new D0(s)}),this.register(function(s){return new N0(s)}),this.register(function(s){return new L0(s)}),this.register(function(s){return new _0(s)}),this.register(function(s){return new E0(s)}),this.register(function(s){return new F0(s)}),this.register(function(s){return new T0(s)}),this.register(function(s){return new P0(s)}),this.register(function(s){return new R0(s)}),this.register(function(s){return new C0(s)}),this.register(function(s){return new I0(s)}),this.register(function(s){return new M0(s)}),this.register(function(s){return new O0(s)}),this.register(function(s){return new B0(s)})}load(t,s,n,a){const e=this;let i;if(this.resourcePath!=="")i=this.resourcePath;else if(this.path!==""){const d=En.extractUrlBase(t);i=En.resolveURL(d,this.path)}else i=En.extractUrlBase(t);this.manager.itemStart(t);const l=function(d){a?a(d):console.error(d),e.manager.itemError(t),e.manager.itemEnd(t)},h=new Js(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(t,function(d){try{e.parse(d,i,function(c){s(c),e.manager.itemEnd(t)},l)}catch(c){l(c)}},n,l)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,s,n,a){let e;const i={},l={},h=new TextDecoder;if(typeof t=="string")e=JSON.parse(t);else if(t instanceof ArrayBuffer)if(h.decode(new Uint8Array(t,0,4))===_i){try{i[ot.KHR_BINARY_GLTF]=new q0(t)}catch(r){a&&a(r);return}e=JSON.parse(i[ot.KHR_BINARY_GLTF].content)}else e=JSON.parse(h.decode(t));else e=t;if(e.asset===void 0||e.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const d=new el(e,{path:s||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});d.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){const r=this.pluginCallbacks[c](d);r.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[r.name]=r,i[r.name]=!0}if(e.extensionsUsed)for(let c=0;c<e.extensionsUsed.length;++c){const r=e.extensionsUsed[c],f=e.extensionsRequired||[];switch(r){case ot.KHR_MATERIALS_UNLIT:i[r]=new z0;break;case ot.KHR_DRACO_MESH_COMPRESSION:i[r]=new U0(e,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:i[r]=new V0;break;case ot.KHR_MESH_QUANTIZATION:i[r]=new H0;break;default:f.indexOf(r)>=0&&l[r]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+r+'".')}}d.setExtensions(i),d.setPlugins(l),d.parse(n,a)}parseAsync(t,s){const n=this;return new Promise(function(a,e){n.parse(t,s,a,e)})}}function k0(){let o={};return{get:function(t){return o[t]},add:function(t,s){o[t]=s},remove:function(t){delete o[t]},removeAll:function(){o={}}}}const ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class M0{constructor(t){this.parser=t,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,s=this.parser.json.nodes||[];for(let n=0,a=s.length;n<a;n++){const e=s[n];e.extensions&&e.extensions[this.name]&&e.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,e.extensions[this.name].light)}}_loadLight(t){const s=this.parser,n="light:"+t;let a=s.cache.get(n);if(a)return a;const e=s.json,h=((e.extensions&&e.extensions[this.name]||{}).lights||[])[t];let d;const c=new ro(16777215);h.color!==void 0&&c.setRGB(h.color[0],h.color[1],h.color[2],Fo);const r=h.range!==void 0?h.range:0;switch(h.type){case"directional":d=new or(c),d.target.position.set(0,0,-1),d.add(d.target);break;case"point":d=new tr(c),d.distance=r;break;case"spot":d=new er(c),d.distance=r,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,d.angle=h.spot.outerConeAngle,d.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,d.target.position.set(0,0,-1),d.add(d.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return d.position.set(0,0,0),Lo(d,h),h.intensity!==void 0&&(d.intensity=h.intensity),d.name=s.createUniqueName(h.name||"light_"+t),a=Promise.resolve(d),s.cache.add(n,a),a}getDependency(t,s){if(t==="light")return this._loadLight(s)}createNodeAttachment(t){const s=this,n=this.parser,e=n.json.nodes[t],l=(e.extensions&&e.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(h){return n._getNodeRef(s.cache,l,h)})}}class z0{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return hn}extendParams(t,s,n){const a=[];t.color=new ro(1,1,1),t.opacity=1;const e=s.pbrMetallicRoughness;if(e){if(Array.isArray(e.baseColorFactor)){const i=e.baseColorFactor;t.color.setRGB(i[0],i[1],i[2],Fo),t.opacity=i[3]}e.baseColorTexture!==void 0&&a.push(n.assignTexture(t,"map",e.baseColorTexture,pn))}return Promise.all(a)}}class T0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,s){const a=this.parser.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=a.extensions[this.name].emissiveStrength;return e!==void 0&&(s.emissiveIntensity=e),Promise.resolve()}}class A0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Po}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];if(i.clearcoatFactor!==void 0&&(s.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&e.push(n.assignTexture(s,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(s.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&e.push(n.assignTexture(s,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(e.push(n.assignTexture(s,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const l=i.clearcoatNormalTexture.scale;s.clearcoatNormalScale=new on(l,l)}return Promise.all(e)}}class S0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Po}extendMaterialParams(t,s){const a=this.parser.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=a.extensions[this.name];return s.dispersion=e.dispersion!==void 0?e.dispersion:0,Promise.resolve()}}class R0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Po}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return i.iridescenceFactor!==void 0&&(s.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&e.push(n.assignTexture(s,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(s.iridescenceIOR=i.iridescenceIor),s.iridescenceThicknessRange===void 0&&(s.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&e.push(n.assignTexture(s,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(e)}}class L0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Po}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[];s.sheenColor=new ro(0,0,0),s.sheenRoughness=0,s.sheen=1;const i=a.extensions[this.name];if(i.sheenColorFactor!==void 0){const l=i.sheenColorFactor;s.sheenColor.setRGB(l[0],l[1],l[2],Fo)}return i.sheenRoughnessFactor!==void 0&&(s.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&e.push(n.assignTexture(s,"sheenColorMap",i.sheenColorTexture,pn)),i.sheenRoughnessTexture!==void 0&&e.push(n.assignTexture(s,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(e)}}class _0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Po}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return i.transmissionFactor!==void 0&&(s.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&e.push(n.assignTexture(s,"transmissionMap",i.transmissionTexture)),Promise.all(e)}}class E0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Po}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];s.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&e.push(n.assignTexture(s,"thicknessMap",i.thicknessTexture)),s.attenuationDistance=i.attenuationDistance||1/0;const l=i.attenuationColor||[1,1,1];return s.attenuationColor=new ro().setRGB(l[0],l[1],l[2],Fo),Promise.all(e)}}class F0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Po}extendMaterialParams(t,s){const a=this.parser.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=a.extensions[this.name];return s.ior=e.ior!==void 0?e.ior:1.5,Promise.resolve()}}class P0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Po}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];s.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&e.push(n.assignTexture(s,"specularIntensityMap",i.specularTexture));const l=i.specularColorFactor||[1,1,1];return s.specularColor=new ro().setRGB(l[0],l[1],l[2],Fo),i.specularColorTexture!==void 0&&e.push(n.assignTexture(s,"specularColorMap",i.specularColorTexture,pn)),Promise.all(e)}}class I0{constructor(t){this.parser=t,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Po}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return s.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&e.push(n.assignTexture(s,"bumpMap",i.bumpTexture)),Promise.all(e)}}class C0{constructor(t){this.parser=t,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Po}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return i.anisotropyStrength!==void 0&&(s.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(s.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&e.push(n.assignTexture(s,"anisotropyMap",i.anisotropyTexture)),Promise.all(e)}}class j0{constructor(t){this.parser=t,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(t){const s=this.parser,n=s.json,a=n.textures[t];if(!a.extensions||!a.extensions[this.name])return null;const e=a.extensions[this.name],i=s.options.ktx2Loader;if(!i){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return s.loadTextureImage(t,e.source,i)}}class D0{constructor(t){this.parser=t,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(t){const s=this.name,n=this.parser,a=n.json,e=a.textures[t];if(!e.extensions||!e.extensions[s])return null;const i=e.extensions[s],l=a.images[i.source];let h=n.textureLoader;if(l.uri){const d=n.options.manager.getHandler(l.uri);d!==null&&(h=d)}return n.loadTextureImage(t,i.source,h)}}class N0{constructor(t){this.parser=t,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(t){const s=this.name,n=this.parser,a=n.json,e=a.textures[t];if(!e.extensions||!e.extensions[s])return null;const i=e.extensions[s],l=a.images[i.source];let h=n.textureLoader;if(l.uri){const d=n.options.manager.getHandler(l.uri);d!==null&&(h=d)}return n.loadTextureImage(t,i.source,h)}}class O0{constructor(t){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const s=this.parser.json,n=s.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const a=n.extensions[this.name],e=this.parser.getDependency("buffer",a.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return e.then(function(l){const h=a.byteOffset||0,d=a.byteLength||0,c=a.count,r=a.byteStride,f=new Uint8Array(l,h,d);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(c,r,f,a.mode,a.filter).then(function(p){return p.buffer}):i.ready.then(function(){const p=new ArrayBuffer(c*r);return i.decodeGltfBuffer(new Uint8Array(p),c,r,f,a.mode,a.filter),p})})}else return null}}class B0{constructor(t){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const s=this.parser.json,n=s.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const a=s.meshes[n.mesh];for(const d of a.primitives)if(d.mode!==go.TRIANGLES&&d.mode!==go.TRIANGLE_STRIP&&d.mode!==go.TRIANGLE_FAN&&d.mode!==void 0)return null;const i=n.extensions[this.name].attributes,l=[],h={};for(const d in i)l.push(this.parser.getDependency("accessor",i[d]).then(c=>(h[d]=c,h[d])));return l.length<1?null:(l.push(this.parser.createNodeMesh(t)),Promise.all(l).then(d=>{const c=d.pop(),r=c.isGroup?c.children:[c],f=d[0].count,p=[];for(const y of r){const m=new St,v=new nt,u=new On,x=new nt(1,1,1),w=new nr(y.geometry,y.material,f);for(let b=0;b<f;b++)h.TRANSLATION&&v.fromBufferAttribute(h.TRANSLATION,b),h.ROTATION&&u.fromBufferAttribute(h.ROTATION,b),h.SCALE&&x.fromBufferAttribute(h.SCALE,b),w.setMatrixAt(b,m.compose(v,u,x));for(const b in h)if(b==="_COLOR_0"){const z=h[b];w.instanceColor=new ho(z.array,z.itemSize,z.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&y.geometry.setAttribute(b,h[b]);ei.prototype.copy.call(w,y),this.parser.assignFinalMaterial(w),p.push(w)}return c.isGroup?(c.clear(),c.add(...p),c):p[0]}))}}const _i="glTF",An=12,Ua={JSON:1313821514,BIN:5130562};class q0{constructor(t){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;const s=new DataView(t,0,An),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:s.getUint32(4,!0),length:s.getUint32(8,!0)},this.header.magic!==_i)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-An,e=new DataView(t,An);let i=0;for(;i<a;){const l=e.getUint32(i,!0);i+=4;const h=e.getUint32(i,!0);if(i+=4,h===Ua.JSON){const d=new Uint8Array(t,An+i,l);this.content=n.decode(d)}else if(h===Ua.BIN){const d=An+i;this.body=t.slice(d,d+l)}i+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class U0{constructor(t,s){if(!s)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=s,this.dracoLoader.preload()}decodePrimitive(t,s){const n=this.json,a=this.dracoLoader,e=t.extensions[this.name].bufferView,i=t.extensions[this.name].attributes,l={},h={},d={};for(const c in i){const r=Zs[c]||c.toLowerCase();l[r]=i[c]}for(const c in t.attributes){const r=Zs[c]||c.toLowerCase();if(i[c]!==void 0){const f=n.accessors[t.attributes[c]],p=un[f.componentType];d[r]=p.name,h[r]=f.normalized===!0}}return s.getDependency("bufferView",e).then(function(c){return new Promise(function(r,f){a.decodeDracoFile(c,function(p){for(const y in p.attributes){const m=p.attributes[y],v=h[y];v!==void 0&&(m.normalized=v)}r(p)},l,d,Fo,f)})})}}class V0{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(t,s){return(s.texCoord===void 0||s.texCoord===t.channel)&&s.offset===void 0&&s.rotation===void 0&&s.scale===void 0||(t=t.clone(),s.texCoord!==void 0&&(t.channel=s.texCoord),s.offset!==void 0&&t.offset.fromArray(s.offset),s.rotation!==void 0&&(t.rotation=s.rotation),s.scale!==void 0&&t.repeat.fromArray(s.scale),t.needsUpdate=!0),t}}class H0{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}}class Ei extends Tr{constructor(t,s,n,a){super(t,s,n,a)}copySampleValue_(t){const s=this.resultBuffer,n=this.sampleValues,a=this.valueSize,e=t*a*3+a;for(let i=0;i!==a;i++)s[i]=n[e+i];return s}interpolate_(t,s,n,a){const e=this.resultBuffer,i=this.sampleValues,l=this.valueSize,h=l*2,d=l*3,c=a-s,r=(n-s)/c,f=r*r,p=f*r,y=t*d,m=y-d,v=-2*p+3*f,u=p-f,x=1-v,w=u-f+r;for(let b=0;b!==l;b++){const z=i[m+b+l],T=i[m+b+h]*c,S=i[y+b+l],L=i[y+b]*c;e[b]=x*z+w*T+v*S+u*L}return e}}const G0=new On;class Y0 extends Ei{interpolate_(t,s,n,a){const e=super.interpolate_(t,s,n,a);return G0.fromArray(e).normalize().toArray(e),e}}const go={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},un={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Va={9728:qt,9729:Ft,9984:lr,9985:cr,9986:rr,9987:Wo},Ha={33071:fr,33648:hr,10497:js},Fs={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zs={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ho={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$0={CUBICSPLINE:void 0,LINEAR:oi,STEP:Mr},Ps={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function X0(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new ti({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zr})),o.DefaultMaterial}function Qo(o,t,s){for(const n in s.extensions)o[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=s.extensions[n])}function Lo(o,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(o.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function W0(o,t,s){let n=!1,a=!1,e=!1;for(let d=0,c=t.length;d<c;d++){const r=t[d];if(r.POSITION!==void 0&&(n=!0),r.NORMAL!==void 0&&(a=!0),r.COLOR_0!==void 0&&(e=!0),n&&a&&e)break}if(!n&&!a&&!e)return Promise.resolve(o);const i=[],l=[],h=[];for(let d=0,c=t.length;d<c;d++){const r=t[d];if(n){const f=r.POSITION!==void 0?s.getDependency("accessor",r.POSITION):o.attributes.position;i.push(f)}if(a){const f=r.NORMAL!==void 0?s.getDependency("accessor",r.NORMAL):o.attributes.normal;l.push(f)}if(e){const f=r.COLOR_0!==void 0?s.getDependency("accessor",r.COLOR_0):o.attributes.color;h.push(f)}}return Promise.all([Promise.all(i),Promise.all(l),Promise.all(h)]).then(function(d){const c=d[0],r=d[1],f=d[2];return n&&(o.morphAttributes.position=c),a&&(o.morphAttributes.normal=r),e&&(o.morphAttributes.color=f),o.morphTargetsRelative=!0,o})}function K0(o,t){if(o.updateMorphTargets(),t.weights!==void 0)for(let s=0,n=t.weights.length;s<n;s++)o.morphTargetInfluences[s]=t.weights[s];if(t.extras&&Array.isArray(t.extras.targetNames)){const s=t.extras.targetNames;if(o.morphTargetInfluences.length===s.length){o.morphTargetDictionary={};for(let n=0,a=s.length;n<a;n++)o.morphTargetDictionary[s[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Z0(o){let t;const s=o.extensions&&o.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(s?t="draco:"+s.bufferView+":"+s.indices+":"+Is(s.attributes):t=o.indices+":"+Is(o.attributes)+":"+o.mode,o.targets!==void 0)for(let n=0,a=o.targets.length;n<a;n++)t+=":"+Is(o.targets[n]);return t}function Is(o){let t="";const s=Object.keys(o).sort();for(let n=0,a=s.length;n<a;n++)t+=s[n]+":"+o[s[n]]+";";return t}function Qs(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Q0(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const J0=new St;class el{constructor(t={},s={}){this.json=t,this.extensions={},this.plugins={},this.options=s,this.cache=new k0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,a=-1,e=!1,i=-1;if(typeof navigator<"u"){const l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;const h=l.match(/Version\/(\d+)/);a=n&&h?parseInt(h[1],10):-1,e=l.indexOf("Firefox")>-1,i=e?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&a<17||e&&i<98?this.textureLoader=new sr(this.options.manager):this.textureLoader=new ar(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Js(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,s){const n=this,a=this.json,e=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(i){return i._markDefs&&i._markDefs()}),Promise.all(this._invokeAll(function(i){return i.beforeRoot&&i.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(i){const l={scene:i[0][a.scene||0],scenes:i[0],animations:i[1],cameras:i[2],asset:a.asset,parser:n,userData:{}};return Qo(e,l,a),Lo(l,a),Promise.all(n._invokeAll(function(h){return h.afterRoot&&h.afterRoot(l)})).then(function(){for(const h of l.scenes)h.updateMatrixWorld();t(l)})}).catch(s)}_markDefs(){const t=this.json.nodes||[],s=this.json.skins||[],n=this.json.meshes||[];for(let a=0,e=s.length;a<e;a++){const i=s[a].joints;for(let l=0,h=i.length;l<h;l++)t[i[l]].isBone=!0}for(let a=0,e=t.length;a<e;a++){const i=t[a];i.mesh!==void 0&&(this._addNodeRef(this.meshCache,i.mesh),i.skin!==void 0&&(n[i.mesh].isSkinnedMesh=!0)),i.camera!==void 0&&this._addNodeRef(this.cameraCache,i.camera)}}_addNodeRef(t,s){s!==void 0&&(t.refs[s]===void 0&&(t.refs[s]=t.uses[s]=0),t.refs[s]++)}_getNodeRef(t,s,n){if(t.refs[s]<=1)return n;const a=n.clone(),e=(i,l)=>{const h=this.associations.get(i);h!=null&&this.associations.set(l,h);for(const[d,c]of i.children.entries())e(c,l.children[d])};return e(n,a),a.name+="_instance_"+t.uses[s]++,a}_invokeOne(t){const s=Object.values(this.plugins);s.push(this);for(let n=0;n<s.length;n++){const a=t(s[n]);if(a)return a}return null}_invokeAll(t){const s=Object.values(this.plugins);s.unshift(this);const n=[];for(let a=0;a<s.length;a++){const e=t(s[a]);e&&n.push(e)}return n}getDependency(t,s){const n=t+":"+s;let a=this.cache.get(n);if(!a){switch(t){case"scene":a=this.loadScene(s);break;case"node":a=this._invokeOne(function(e){return e.loadNode&&e.loadNode(s)});break;case"mesh":a=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(s)});break;case"accessor":a=this.loadAccessor(s);break;case"bufferView":a=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(s)});break;case"buffer":a=this.loadBuffer(s);break;case"material":a=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(s)});break;case"texture":a=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(s)});break;case"skin":a=this.loadSkin(s);break;case"animation":a=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(s)});break;case"camera":a=this.loadCamera(s);break;default:if(a=this._invokeOne(function(e){return e!=this&&e.getDependency&&e.getDependency(t,s)}),!a)throw new Error("Unknown type: "+t);break}this.cache.add(n,a)}return a}getDependencies(t){let s=this.cache.get(t);if(!s){const n=this,a=this.json[t+(t==="mesh"?"es":"s")]||[];s=Promise.all(a.map(function(e,i){return n.getDependency(t,i)})),this.cache.add(t,s)}return s}loadBuffer(t){const s=this.json.buffers[t],n=this.fileLoader;if(s.type&&s.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+s.type+" buffer type is not supported.");if(s.uri===void 0&&t===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(e,i){n.load(En.resolveURL(s.uri,a.path),e,void 0,function(){i(new Error('THREE.GLTFLoader: Failed to load buffer "'+s.uri+'".'))})})}loadBufferView(t){const s=this.json.bufferViews[t];return this.getDependency("buffer",s.buffer).then(function(n){const a=s.byteLength||0,e=s.byteOffset||0;return n.slice(e,e+a)})}loadAccessor(t){const s=this,n=this.json,a=this.json.accessors[t];if(a.bufferView===void 0&&a.sparse===void 0){const i=Fs[a.type],l=un[a.componentType],h=a.normalized===!0,d=new l(a.count*i);return Promise.resolve(new Ut(d,i,h))}const e=[];return a.bufferView!==void 0?e.push(this.getDependency("bufferView",a.bufferView)):e.push(null),a.sparse!==void 0&&(e.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),e.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(e).then(function(i){const l=i[0],h=Fs[a.type],d=un[a.componentType],c=d.BYTES_PER_ELEMENT,r=c*h,f=a.byteOffset||0,p=a.bufferView!==void 0?n.bufferViews[a.bufferView].byteStride:void 0,y=a.normalized===!0;let m,v;if(p&&p!==r){const u=Math.floor(f/p),x="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+u+":"+a.count;let w=s.cache.get(x);w||(m=new d(l,u*p,a.count*p/c),w=new ir(m,p/c),s.cache.add(x,w)),v=new aa(w,h,f%p/c,y)}else l===null?m=new d(a.count*h):m=new d(l,f,a.count*h),v=new Ut(m,h,y);if(a.sparse!==void 0){const u=Fs.SCALAR,x=un[a.sparse.indices.componentType],w=a.sparse.indices.byteOffset||0,b=a.sparse.values.byteOffset||0,z=new x(i[1],w,a.sparse.count*u),T=new d(i[2],b,a.sparse.count*h);l!==null&&(v=new Ut(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let S=0,L=z.length;S<L;S++){const A=z[S];if(v.setX(A,T[S*h]),h>=2&&v.setY(A,T[S*h+1]),h>=3&&v.setZ(A,T[S*h+2]),h>=4&&v.setW(A,T[S*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=y}return v})}loadTexture(t){const s=this.json,n=this.options,e=s.textures[t].source,i=s.images[e];let l=this.textureLoader;if(i.uri){const h=n.manager.getHandler(i.uri);h!==null&&(l=h)}return this.loadTextureImage(t,e,l)}loadTextureImage(t,s,n){const a=this,e=this.json,i=e.textures[t],l=e.images[s],h=(l.uri||l.bufferView)+":"+i.sampler;if(this.textureCache[h])return this.textureCache[h];const d=this.loadImageSource(s,n).then(function(c){c.flipY=!1,c.name=i.name||l.name||"",c.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(c.name=l.uri);const f=(e.samplers||{})[i.sampler]||{};return c.magFilter=Va[f.magFilter]||Ft,c.minFilter=Va[f.minFilter]||Wo,c.wrapS=Ha[f.wrapS]||js,c.wrapT=Ha[f.wrapT]||js,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==qt&&c.minFilter!==Ft,a.associations.set(c,{textures:t}),c}).catch(function(){return null});return this.textureCache[h]=d,d}loadImageSource(t,s){const n=this,a=this.json,e=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(r=>r.clone());const i=a.images[t],l=self.URL||self.webkitURL;let h=i.uri||"",d=!1;if(i.bufferView!==void 0)h=n.getDependency("bufferView",i.bufferView).then(function(r){d=!0;const f=new Blob([r],{type:i.mimeType});return h=l.createObjectURL(f),h});else if(i.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const c=Promise.resolve(h).then(function(r){return new Promise(function(f,p){let y=f;s.isImageBitmapLoader===!0&&(y=function(m){const v=new Cs(m);v.needsUpdate=!0,f(v)}),s.load(En.resolveURL(r,e.path),y,void 0,p)})}).then(function(r){return d===!0&&l.revokeObjectURL(h),Lo(r,i),r.userData.mimeType=i.mimeType||Q0(i.uri),r}).catch(function(r){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),r});return this.sourceCache[t]=c,c}assignTexture(t,s,n,a){const e=this;return this.getDependency("texture",n.index).then(function(i){if(!i)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(i=i.clone(),i.channel=n.texCoord),e.extensions[ot.KHR_TEXTURE_TRANSFORM]){const l=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(l){const h=e.associations.get(i);i=e.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(i,l),e.associations.set(i,h)}}return a!==void 0&&(i.colorSpace=a),t[s]=i,i})}assignFinalMaterial(t){const s=t.geometry;let n=t.material;const a=s.attributes.tangent===void 0,e=s.attributes.color!==void 0,i=s.attributes.normal===void 0;if(t.isPoints){const l="PointsMaterial:"+n.uuid;let h=this.cache.get(l);h||(h=new dr,Ss.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,h.sizeAttenuation=!1,this.cache.add(l,h)),n=h}else if(t.isLine){const l="LineBasicMaterial:"+n.uuid;let h=this.cache.get(l);h||(h=new ur,Ss.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,this.cache.add(l,h)),n=h}if(a||e||i){let l="ClonedMaterial:"+n.uuid+":";a&&(l+="derivative-tangents:"),e&&(l+="vertex-colors:"),i&&(l+="flat-shading:");let h=this.cache.get(l);h||(h=n.clone(),e&&(h.vertexColors=!0),i&&(h.flatShading=!0),a&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(l,h),this.associations.set(h,this.associations.get(n))),n=h}t.material=n}getMaterialType(){return ti}loadMaterial(t){const s=this,n=this.json,a=this.extensions,e=n.materials[t];let i;const l={},h=e.extensions||{},d=[];if(h[ot.KHR_MATERIALS_UNLIT]){const r=a[ot.KHR_MATERIALS_UNLIT];i=r.getMaterialType(),d.push(r.extendParams(l,e,s))}else{const r=e.pbrMetallicRoughness||{};if(l.color=new ro(1,1,1),l.opacity=1,Array.isArray(r.baseColorFactor)){const f=r.baseColorFactor;l.color.setRGB(f[0],f[1],f[2],Fo),l.opacity=f[3]}r.baseColorTexture!==void 0&&d.push(s.assignTexture(l,"map",r.baseColorTexture,pn)),l.metalness=r.metallicFactor!==void 0?r.metallicFactor:1,l.roughness=r.roughnessFactor!==void 0?r.roughnessFactor:1,r.metallicRoughnessTexture!==void 0&&(d.push(s.assignTexture(l,"metalnessMap",r.metallicRoughnessTexture)),d.push(s.assignTexture(l,"roughnessMap",r.metallicRoughnessTexture))),i=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),d.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,l)})))}e.doubleSided===!0&&(l.side=yo);const c=e.alphaMode||Ps.OPAQUE;if(c===Ps.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,c===Ps.MASK&&(l.alphaTest=e.alphaCutoff!==void 0?e.alphaCutoff:.5)),e.normalTexture!==void 0&&i!==hn&&(d.push(s.assignTexture(l,"normalMap",e.normalTexture)),l.normalScale=new on(1,1),e.normalTexture.scale!==void 0)){const r=e.normalTexture.scale;l.normalScale.set(r,r)}if(e.occlusionTexture!==void 0&&i!==hn&&(d.push(s.assignTexture(l,"aoMap",e.occlusionTexture)),e.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=e.occlusionTexture.strength)),e.emissiveFactor!==void 0&&i!==hn){const r=e.emissiveFactor;l.emissive=new ro().setRGB(r[0],r[1],r[2],Fo)}return e.emissiveTexture!==void 0&&i!==hn&&d.push(s.assignTexture(l,"emissiveMap",e.emissiveTexture,pn)),Promise.all(d).then(function(){const r=new i(l);return e.name&&(r.name=e.name),Lo(r,e),s.associations.set(r,{materials:t}),e.extensions&&Qo(a,r,e),r})}createUniqueName(t){const s=pr.sanitizeNodeName(t||"");return s in this.nodeNamesUsed?s+"_"+ ++this.nodeNamesUsed[s]:(this.nodeNamesUsed[s]=0,s)}loadGeometries(t){const s=this,n=this.extensions,a=this.primitiveCache;function e(l){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,s).then(function(h){return Ga(h,l,s)})}const i=[];for(let l=0,h=t.length;l<h;l++){const d=t[l],c=Z0(d),r=a[c];if(r)i.push(r.promise);else{let f;d.extensions&&d.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=e(d):f=Ga(new zo,d,s),a[c]={primitive:d,promise:f},i.push(f)}}return Promise.all(i)}loadMesh(t){const s=this,n=this.json,a=this.extensions,e=n.meshes[t],i=e.primitives,l=[];for(let h=0,d=i.length;h<d;h++){const c=i[h].material===void 0?X0(this.cache):this.getDependency("material",i[h].material);l.push(c)}return l.push(s.loadGeometries(i)),Promise.all(l).then(function(h){const d=h.slice(0,h.length-1),c=h[h.length-1],r=[];for(let p=0,y=c.length;p<y;p++){const m=c[p],v=i[p];let u;const x=d[p];if(v.mode===go.TRIANGLES||v.mode===go.TRIANGLE_STRIP||v.mode===go.TRIANGLE_FAN||v.mode===void 0)u=e.isSkinnedMesh===!0?new mr(m,x):new Xt(m,x),u.isSkinnedMesh===!0&&u.normalizeSkinWeights(),v.mode===go.TRIANGLE_STRIP?u.geometry=wa(u.geometry,Ar):v.mode===go.TRIANGLE_FAN&&(u.geometry=wa(u.geometry,Sr));else if(v.mode===go.LINES)u=new gr(m,x);else if(v.mode===go.LINE_STRIP)u=new xr(m,x);else if(v.mode===go.LINE_LOOP)u=new yr(m,x);else if(v.mode===go.POINTS)u=new Ko(m,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(u.geometry.morphAttributes).length>0&&K0(u,e),u.name=s.createUniqueName(e.name||"mesh_"+t),Lo(u,e),v.extensions&&Qo(a,u,v),s.assignFinalMaterial(u),r.push(u)}for(let p=0,y=r.length;p<y;p++)s.associations.set(r[p],{meshes:t,primitives:p});if(r.length===1)return e.extensions&&Qo(a,r[0],e),r[0];const f=new ts;e.extensions&&Qo(a,f,e),s.associations.set(f,{meshes:t});for(let p=0,y=r.length;p<y;p++)f.add(r[p]);return f})}loadCamera(t){let s;const n=this.json.cameras[t],a=n[n.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?s=new wr(Eo.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):n.type==="orthographic"&&(s=new Uo(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),n.name&&(s.name=this.createUniqueName(n.name)),Lo(s,n),Promise.resolve(s)}loadSkin(t){const s=this.json.skins[t],n=[];for(let a=0,e=s.joints.length;a<e;a++)n.push(this._loadNodeShallow(s.joints[a]));return s.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",s.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(a){const e=a.pop(),i=a,l=[],h=[];for(let d=0,c=i.length;d<c;d++){const r=i[d];if(r){l.push(r);const f=new St;e!==null&&f.fromArray(e.array,d*16),h.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',s.joints[d])}return new vr(l,h)})}loadAnimation(t){const s=this.json,n=this,a=s.animations[t],e=a.name?a.name:"animation_"+t,i=[],l=[],h=[],d=[],c=[];for(let r=0,f=a.channels.length;r<f;r++){const p=a.channels[r],y=a.samplers[p.sampler],m=p.target,v=m.node,u=a.parameters!==void 0?a.parameters[y.input]:y.input,x=a.parameters!==void 0?a.parameters[y.output]:y.output;m.node!==void 0&&(i.push(this.getDependency("node",v)),l.push(this.getDependency("accessor",u)),h.push(this.getDependency("accessor",x)),d.push(y),c.push(m))}return Promise.all([Promise.all(i),Promise.all(l),Promise.all(h),Promise.all(d),Promise.all(c)]).then(function(r){const f=r[0],p=r[1],y=r[2],m=r[3],v=r[4],u=[];for(let w=0,b=f.length;w<b;w++){const z=f[w],T=p[w],S=y[w],L=m[w],A=v[w];if(z===void 0)continue;z.updateMatrix&&z.updateMatrix();const g=n._createAnimationTracks(z,T,S,L,A);if(g)for(let k=0;k<g.length;k++)u.push(g[k])}const x=new br(e,void 0,u);return Lo(x,a),x})}createNodeMesh(t){const s=this.json,n=this,a=s.nodes[t];return a.mesh===void 0?null:n.getDependency("mesh",a.mesh).then(function(e){const i=n._getNodeRef(n.meshCache,a.mesh,e);return a.weights!==void 0&&i.traverse(function(l){if(l.isMesh)for(let h=0,d=a.weights.length;h<d;h++)l.morphTargetInfluences[h]=a.weights[h]}),i})}loadNode(t){const s=this.json,n=this,a=s.nodes[t],e=n._loadNodeShallow(t),i=[],l=a.children||[];for(let d=0,c=l.length;d<c;d++)i.push(n.getDependency("node",l[d]));const h=a.skin===void 0?Promise.resolve(null):n.getDependency("skin",a.skin);return Promise.all([e,Promise.all(i),h]).then(function(d){const c=d[0],r=d[1],f=d[2];f!==null&&c.traverse(function(p){p.isSkinnedMesh&&p.bind(f,J0)});for(let p=0,y=r.length;p<y;p++)c.add(r[p]);return c})}_loadNodeShallow(t){const s=this.json,n=this.extensions,a=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const e=s.nodes[t],i=e.name?a.createUniqueName(e.name):"",l=[],h=a._invokeOne(function(d){return d.createNodeMesh&&d.createNodeMesh(t)});return h&&l.push(h),e.camera!==void 0&&l.push(a.getDependency("camera",e.camera).then(function(d){return a._getNodeRef(a.cameraCache,e.camera,d)})),a._invokeAll(function(d){return d.createNodeAttachment&&d.createNodeAttachment(t)}).forEach(function(d){l.push(d)}),this.nodeCache[t]=Promise.all(l).then(function(d){let c;if(e.isBone===!0?c=new kr:d.length>1?c=new ts:d.length===1?c=d[0]:c=new ei,c!==d[0])for(let r=0,f=d.length;r<f;r++)c.add(d[r]);if(e.name&&(c.userData.name=e.name,c.name=i),Lo(c,e),e.extensions&&Qo(n,c,e),e.matrix!==void 0){const r=new St;r.fromArray(e.matrix),c.applyMatrix4(r)}else e.translation!==void 0&&c.position.fromArray(e.translation),e.rotation!==void 0&&c.quaternion.fromArray(e.rotation),e.scale!==void 0&&c.scale.fromArray(e.scale);if(!a.associations.has(c))a.associations.set(c,{});else if(e.mesh!==void 0&&a.meshCache.refs[e.mesh]>1){const r=a.associations.get(c);a.associations.set(c,{...r})}return a.associations.get(c).nodes=t,c}),this.nodeCache[t]}loadScene(t){const s=this.extensions,n=this.json.scenes[t],a=this,e=new ts;n.name&&(e.name=a.createUniqueName(n.name)),Lo(e,n),n.extensions&&Qo(s,e,n);const i=n.nodes||[],l=[];for(let h=0,d=i.length;h<d;h++)l.push(a.getDependency("node",i[h]));return Promise.all(l).then(function(h){for(let c=0,r=h.length;c<r;c++)e.add(h[c]);const d=c=>{const r=new Map;for(const[f,p]of a.associations)(f instanceof Ss||f instanceof Cs)&&r.set(f,p);return c.traverse(f=>{const p=a.associations.get(f);p!=null&&r.set(f,p)}),r};return a.associations=d(e),e})}_createAnimationTracks(t,s,n,a,e){const i=[],l=t.name?t.name:t.uuid,h=[];Ho[e.path]===Ho.weights?t.traverse(function(f){f.morphTargetInfluences&&h.push(f.name?f.name:f.uuid)}):h.push(l);let d;switch(Ho[e.path]){case Ho.weights:d=ba;break;case Ho.rotation:d=ka;break;case Ho.translation:case Ho.scale:d=va;break;default:switch(n.itemSize){case 1:d=ba;break;case 2:case 3:default:d=va;break}break}const c=a.interpolation!==void 0?$0[a.interpolation]:oi,r=this._getArrayFromAccessor(n);for(let f=0,p=h.length;f<p;f++){const y=new d(h[f]+"."+Ho[e.path],s.array,r,c);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),i.push(y)}return i}_getArrayFromAccessor(t){let s=t.array;if(t.normalized){const n=Qs(s.constructor),a=new Float32Array(s.length);for(let e=0,i=s.length;e<i;e++)a[e]=s[e]*n;s=a}return s}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const a=this instanceof ka?Y0:Ei;return new a(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function tl(o,t,s){const n=t.attributes,a=new oa;if(n.POSITION!==void 0){const l=s.json.accessors[n.POSITION],h=l.min,d=l.max;if(h!==void 0&&d!==void 0){if(a.set(new nt(h[0],h[1],h[2]),new nt(d[0],d[1],d[2])),l.normalized){const c=Qs(un[l.componentType]);a.min.multiplyScalar(c),a.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const e=t.targets;if(e!==void 0){const l=new nt,h=new nt;for(let d=0,c=e.length;d<c;d++){const r=e[d];if(r.POSITION!==void 0){const f=s.json.accessors[r.POSITION],p=f.min,y=f.max;if(p!==void 0&&y!==void 0){if(h.setX(Math.max(Math.abs(p[0]),Math.abs(y[0]))),h.setY(Math.max(Math.abs(p[1]),Math.abs(y[1]))),h.setZ(Math.max(Math.abs(p[2]),Math.abs(y[2]))),f.normalized){const m=Qs(un[f.componentType]);h.multiplyScalar(m)}l.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(l)}o.boundingBox=a;const i=new Ka;a.getCenter(i.center),i.radius=a.min.distanceTo(a.max)/2,o.boundingSphere=i}function Ga(o,t,s){const n=t.attributes,a=[];function e(i,l){return s.getDependency("accessor",i).then(function(h){o.setAttribute(l,h)})}for(const i in n){const l=Zs[i]||i.toLowerCase();l in o.attributes||a.push(e(n[i],l))}if(t.indices!==void 0&&!o.index){const i=s.getDependency("accessor",t.indices).then(function(l){o.setIndex(l)});a.push(i)}return Ma.workingColorSpace!==Fo&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ma.workingColorSpace}" not supported.`),Lo(o,t),tl(o,t,s),Promise.all(a).then(function(){return t.targets!==void 0?W0(o,t.targets,s):o})}const Ye=(o,t,s)=>{const n=Math.min(1,Math.max(0,(s-o)/(t-o)));return n*n*(3-2*n)},Jn=()=>Math.random()<.5?-1:1;function ol(o,t){const s=t.paws[0].knead={},n=t.paws[2].knead={};let a=[],e=-1,i=-1,l=0,h=0;function d(c,r,f,p){const y=r===0?.89:r===e?.85:r%2?.967:1,m=p*y,v=(b,z,T,S)=>Ye(b,z,f)*Ye(S,T,f);c.reach=m*v(.052,.268,.389,.584),c.press=m*v(.354,.768,1.065,1.53);const u=r>1?1:0,x=r+2<=e?1:0,w=(b,z,T,S,L,A,g)=>p*(b+(z-b)*Ye(S,L,f)-(z-T)*Ye(A,g,f));c.curl=p*.71*u*Ye(.285,0,f)+w(0,y,.71*x,1.039,1.59,1.805,2),c.release=m*v(1.415,1.658,1.729,1.997),c.lift=w(.745*u,y,0,.015,.166,.229,.443)+p*x*.745*Ye(1.421,1.978,f)+.58*c.release*(1-x),c.ahead=w(.51*u,y,.51*x,.057,.368,1.521,1.924)}return d(s,0,0,0),d(n,0,0,0),(c,r,f)=>{const p=o.time;r&&(h=p+.39);const y=o.mode==="lie"&&o.lie>.94&&o.sleep<.18&&!o.toy&&o.annoy<.24;if(!a.length&&y&&r&&f&&p>l&&o.pleasure>.394){i=t.restSide,e=3+Math.floor(4*Math.random());const x=.438+.113*Math.random();a.push(p);for(let w=0;w<=e+1;w++)a.push(a[w]+x*(.96+.165*Math.random()+(w===e?.156:0)))}let m=0,v=0;if(a.length){let x=0;for(;x<a.length-2&&p>a[x+1];)x++;const w=Math.min(1,(p-a[x])/(a[x+1]-a[x]));(!y||p>h)&&(e=Math.min(e,x+1));const b=Ye(.72,.952,o.lie)*Ye(.47,.188,o.sleep)*Ye(.44,.236,o.annoy),z=x%2?-i:i;for(let T=0;T<2;T++){const S=x-T,L=(T?-z:z)>0?n:s;S<0||S>e||(d(L,S,w+T,b),L===s?m=b:v=b)}(p>=a[e+2]||!b)&&(a=[],l=p+.727+Math.random()*1.452)}m||d(s,0,0,0),v||d(n,0,0,0);const u=(x,w,b)=>t[x]+=(w-t[x])*(1-Math.exp(-c*b));u("leanOn",n.press-s.press+.31*(s.lift-n.lift),11.8),u("advance",n.ahead+s.ahead,7.48),o.knead+=(Math.max(m,v)-o.knead)*(1-Math.exp(-c*9))}}function nl(o){const t=o.padLimit??Cc,s=o.padLimit?t-.548:3.46,n=o.motion={bearing:0,turnOut:0,cycle:0,backStep:0,bowTurn:0,gatherPads:!1,lineUp:0,leadYaw:0,cadence:1,gait:0,pivot:0,brace:0,lead:1,waking:0,shift:0,arch:0,reach:0,raise:0,bow:0,squint:0,forward:0,tilt:0,trail:0,listen:0,inspect:0,settle:0,pressSide:0,offerChin:0,seatLoad:0,tuckIn:0,lounge:0,unweight:0,leanOn:0,advance:0,tip:0,interest:0,weight:0,carry:0,restSide:1,offset:0,shimmy:0,runOut:0,gallop:0,coil:0,burst:0,brake:0,draw:0,drive:0,follow:0,rollIn:0},a=n.paws=Array.from({length:4},()=>({z:0,lift:0,flex:0,extend:0,fromRest:0,remaining:0}));let e=null,i=1,l=0,h=.49,d=.04,c=.49,r=0,f=0,p=0,y=0,m=0,v=0,u=0,x=.446,w=null;function b(X){r=o.lie,f=o.time,e=o.time+Math.max(n.gait?1.3:0,.47*Math.max(o.sit,o.walk,.8*o.lie)+.32*o.sleep),i=.895+.112*Math.random(),u=.493+.19*r+.21*o.sleep+.28*(Math.random()-.5),x=.555+.046*Math.random()+.079*r,h=.485+.026*Math.random(),d=.031+.026*Math.random();const K=o.heading+o.yawRate/12,te=Math.sin(K),J=Math.cos(K),$=(j,P,V)=>Math.abs(P)<.001?10:(t-.175*Math.abs(V)-Math.sign(P)*j)/Math.abs(P),ie=Math.min($(o.pos.x,te,J),$(o.pos.z,J,te))-o.step/14,F=jc+h+.195+d-ie;if(p=F>.015?Math.min(1.13,F+.043):0,y=0,!p&&X&&Math.max(Math.abs(o.pos.x),Math.abs(o.pos.z))<2.03&&n.reach<.04){const j=Math.atan2(X.x-o.pos.x,X.z-o.pos.z)-K,P=Math.atan2(Math.sin(j),Math.cos(j)),V=Math.abs(P)<.055?n.restSide:Math.sign(P),ee=.854-Math.abs(P)+.054*(Math.random()-.5);ee>.203&&(y=-V*ee,v=o.time+Math.max(n.gait?1.493:.155,.606*o.sit+.984*o.lie+.23*o.sleep),m=.396+.437*ee,e=v+m+.538)}return p&&(v=Math.max(e,o.time+.77*o.sit+1.16*o.lie+.24*o.sleep),m=.39+.86*p,e=v+m+.655),c=h,l=0,w=null,o.stretch<.1&&(n.lead=y?-Math.sign(y):r>.65?n.restSide:Jn()),e+(3.94+u)/i}function z(X){if(!w){const j=Math.max(n.bow,n.reach,n.trail,n.waking),P=a[0].lift>a[2].lift?-1:a[2].lift>0?1:n.lead,V=n.waking>0&&n.waking<=.497?-n.restSide:P;w={progress:0,load:.49*j,duration:.176+.392*j,first:V,from:{...n},stretch:o.stretch,pads:a.map(ee=>({...ee}))}}const K=w;K.progress=Math.min(1,K.progress+X/K.duration);const te=K.progress,J=1-Ye(.08,.965,te);for(const j of["bow","arch","brace","raise","reach","tilt","shift","squint","waking","forward","trail"])n[j]=K.from[j]*J;o.stretch=K.stretch*J;const $=.107*K.stretch,ie=.085*K.stretch,F=K.from.waking;if(F>0&&K.from.reach>0){const j=F>.497?.497:0;n.wristFold=(F-j)*Ye(.441+$,0,te)+j*Ye(.939,.492+ie,te)}for(let j=0;j<4;j++){const P=K.pads[j],V=a[j],ee=(j<2?-1:1)===K.first,le=j%2===0?ee:!ee,he=j%2===0,oe=le?te:te-(he?.492+ie:.43),me=le?$:-ie,ce=1-Ye(.037,he?.407+me:.519,oe),H=he?.449+me:.556,re=Math.abs(P.z)+.241*P.remaining,se=he?Ye(0,.29,re):Ye(.025,.58,re),W=oe>=H?0:Math.sin(Math.PI*Ye(0,H,oe))*se;V.z=P.z*ce,V.extend=P.extend*ce,V.fromRest=P.fromRest*ce,V.remaining=P.remaining*ce,V.flex=P.flex*ce+.24*W;const fe=he?Math.max(.72*Ye(.05,.68,F),.55*P.fromRest):0;V.lift=P.lift*ce+.111*W*(1-fe)}te===1&&(e=null,w=null)}function T(X){if(n.backStep=n.bowTurn=n.lineUp=n.leadYaw=0,n.gatherPads=!1,n.wristFold=null,o.mode!=="stretch"){e!==null&&z(X);return}if(y&&o.time<e+.881){const oe=me=>Ye(v,v+m,me);n.bowTurn=y*(oe(o.time)-oe(o.time-X))/X,n.leadYaw=.736*y*(1-oe(o.time)),n.lineUp=Ye(v-.31,v+.059,o.time)*(1-Ye(e+.473,e+.881,o.time))}if(p&&o.time>=v&&o.time<e){const oe=me=>Ye(v,v+m,me);n.backStep=-p*(oe(o.time)-oe(o.time-X))/X}const K=(o.time-e)*i,te=K-u*Ye(1.22,2.156+u,K),J=(oe,me)=>Ye(oe,me,te),$=(oe,me,ce,H)=>J(oe,me)*(1-J(ce,H)),ie=Ye(0,.21,o.time-f),F=(oe,me,ce)=>{const H=oe[me]+(ce-oe[me])*ie;oe[me]=Math.abs(H)<1e-5?0:H},j=(oe,me)=>F(n,oe,me);if(te<2.06){const oe=(me,ce)=>Math.abs(ce)<.001?h:(s-Math.sign(ce)*me)/Math.abs(ce);c=Math.max(0,Math.min(h,oe(o.pos.x,Math.sin(o.heading)),oe(o.pos.z,Math.cos(o.heading))))}const P=c*J(2.06,3.12),ee=Math.max(Math.abs(o.pos.x+Math.sin(o.heading)*(P-l)),Math.abs(o.pos.z+Math.cos(o.heading)*(P-l)))<s+.01?P-l:0;o.pos.x+=Math.sin(o.heading)*ee,o.pos.z+=Math.cos(o.heading)*ee,l=P;const le=$(0,.21,.42,.67),he=$(.4,.65,.89,1.16);j("shift",n.lead*(-le+he+.52*$(1,1.38,1.55,1.9)-.46*$(1.56,1.9,1.99,2.23)-.72*$(2.25,2.65,3.28,3.75))),j("brace",$(.25,.7,.89,1.295)*.47+$(1.28,1.61,1.79,2.19)+.19*$(2.29,2.61,2.73,3.01)),j("arch",$(.04,.32,.41,.86)*.34+$(2.39,3.16,3.2,3.86)),j("reach",$(.08,.86,2.63,3.3)),j("raise",$(.136,1.462,1.964,3.457)),j("bow",$(.18,1.38,2.014,3.12)-.051*$(1.415,1.685,1.727,1.963)),j("waking",p||y?0:r*(1-o.lie)*(1-J(.23,1.175))),j("squint",$(.66,1.18,2.2,2.72)),j("forward",.311*$(1.326,1.733,1.845,2.184)+$(1.73,2.47,2.72,3.42)+.22*r*$(1.29,1.49,1.54,1.8)),j("tilt",n.lead*$(.57,1.39,2.19,2.81)),j("trail",$(2.39,2.99,3.2,3.81)),F(o,"stretch",$(.158,1.23,2.066,3.007));for(let oe=0;oe<4;oe++){const me=a[oe],ce=oe%2===0,H=(oe<2?-1:1)===n.lead;if(ce){const re=H?0:x,se=J(.157+re,.589+re),W=$(.089+re,.301+re,.339+re,.64+re),fe=h+.195+(H?d:-d),de=H?2.228:2.761,xe=J(de+.051,de+.428),ve=$(de,de+.195,de+.239,de+.496);F(me,"z",se*fe-P-(fe-c)*xe);const ae=1-r*(.42-.149*Ye(.13,.53,se));F(me,"lift",W*(H?.107:.088)*ae+(.035+.101*(fe-c))*ve),F(me,"flex",W*.29-$(.33+re,.47+re,.529+re,.65+re)*.157+ve*.178),F(me,"extend",se*(1-xe)),me.fromRest=y||p?0:Ye(.55,.9,r)*Ye(.268,.457,n.reach)*(1-J(1.29,1.58)),me.remaining=me.fromRest*(1-me.extend)}else{const re=H?.68:0,se=$(2.43+re,2.66+re,2.74+re,2.998+re),W=H?$(2.974,3.11,3.17,3.36):0;F(me,"z",c*J(2.504+re,2.936+re)-P),F(me,"lift",.112*se+.057*W),F(me,"flex",se*.4+.64*W),F(me,"extend",H?n.trail:0)}}}let S="stand",L=0,A=0,g=0,k=0,M=0,R=1.1,_=2.1,I=.7,C=.5,U=2.84,G=0,N=0,D=.64;const Z=()=>o.lie+o.sit+Math.max(o.stretch,n.reach,n.waking,n.trail,w?.load||0);function Q(X){const K=Math.abs(o.step),te=Math.abs(o.yawRate);n.pivot+=(Ye(.35,1.62,te)-n.pivot)*(1-Math.exp(-X*8));const J=(K>.038||te>.017||Math.abs(o.targetStep)>.065)&&Z()<.37;if(J&&!n.gait){const V=n.turnOut?n.bearing:o.yawRate;n.cycle=(V>0?.5:0)+(te>.046?.198:0)*(1-n.turnOut)+.18*n.turnOut,o.hunt&&n.coil>.52&&te<.35&&(n.cycle=o.strikeSide>0?.284:.784)}const $=(o.hunt?.chase||0)*Ye(.12,1.67,Math.max(K,.74*o.targetStep));n.runOut=o.hunt?$*Ye(1.23,2.88,K):Math.max(0,n.runOut-3.73*X),o.pace+=o.hunt?$*(.48+.656*Ye(.29,2.82,K)):n.runOut*1.06;const ie=o.hunt?.speed>3.5||o.meet?.speed>3.5?Math.max(K,.87*Math.abs(o.targetStep))/(o.scale||1):0,F=Ye(3.1,4.67,ie);n.gallop+=Math.max(-X*3.1,Math.min(X*6,F-n.gallop)),F&&(o.pace=Math.max(o.pace,Math.min(5.75,ie*.714)));const j=te*1.315,P=1.65*Ye(.39,.082,K+.53*te);if(n.cadence=Math.max(o.pace,Math.min(2.46,j),P),n.gait=J?1.52:Math.max(0,n.gait-X*n.cadence),o.mode==="stretch"&&y&&o.time>v+m){n.gatherPads=o.time<e+.57;const V=Math.max(0,e-o.time);n.gait=Math.min(n.gait,V*1.49)}n.gait&&(n.cycle=(n.cycle+X*n.cadence)%1)}function B(X,K,te,J){const $=o.time,ie=o.mode==="lie"||o.mode==="nap",F=ie||o.mode==="sit";if(S!==o.mode){S=o.mode;const je=F&&n.gait?.57:0,ue=F&&ie?0:.19*o.sleep+.087*o.lie;g=$+je+ue,A=o.lie,L=o.sit+A,F&&L<.12&&n.waking<.025&&(n.restSide=Jn(),D=.65+.34*Math.random())}const j=$-g,P=Ye(.04+(ie?.36*(1-L):0),ie?1.29:.729,j),V=Ye(F?.042:.26*A,F?.978:.726+.229*A,j),ee=L+((F?1:0)-L)*V;o.lie=Math.min(ee,A+((ie?1:0)-A)*P),o.sit=ee-o.lie;const le=(je,ue,ne)=>n[je]+=(ue-n[je])*(1-Math.exp(-X*ne)),he=o.toy?Ye(.6,.049,o.lie+o.sit+o.stretch):0,oe=o.meet?.crouch??he*(o.crouch+.45*o.walk+.18);if(k+=(oe-k)*(1-Math.exp(-X*(oe>k?15:8))),o.crouch=k,o.hunt?.wind)M=Math.max(-11,Math.min(11,(o.wiggle-n.shimmy)/X)),n.shimmy=o.wiggle;else if(n.shimmy||M){const ue=Math.exp(-21*X),ne=M+21*n.shimmy;n.shimmy=(n.shimmy+ne*X)*ue,M=(M-21*ne*X)*ue,Math.abs(n.shimmy)+Math.abs(M)<1e-4&&(n.shimmy=M=0)}const me=o.hunt,ce=me?.launch||0,H=(me?.chase||0)*Ye(.035,.63,o.step-o.targetStep)*Ye(.44,1.26,o.step);le("coil",me?.coil||0,26),le("burst",ce,ce>n.burst?25:11),le("brake",H,H>n.brake?25:9);const re=he*(me?.kind==="pat"?.46:me?.kind==="hook"?.84:1),se=re*(.29*o.swat+.71*(me?.stroke||0)),W=re*(.49*(me?.wind||0)+.74*(me?.load||0)*(1-o.swat));le("draw",W,16),le("drive",se,se>n.drive?25:10.8),le("follow",n.drive-.52*n.draw,9.4),le("rollIn",(o.strikeSide||0)*se,21);const fe=(1-o.walk)*(1-n.reach)*(1-o.sleep)*Math.max(0,1-k);$>U&&(U=$+2.05+Math.random()*4.7,G=Jn()*(.3+.7*Math.random())),$>R&&(R=$+2.18+Math.random()*4.6,N=Math.random()*1.12-.54),$>_+I&&(_=$+.72+Math.random()*4.91,I=.42+Math.random()*.58,C=Jn()*(.42+Math.random()*.69));const de=Ye(0,1,($-_)/I);n.tip=C*Math.sin(de*Math.PI*2.7)*Math.sin(de*Math.PI),le("carry",N*(1-he)+.36*o.yawRate*he,1.61),le("settle",n.restSide*D*o.lie,3.8);const xe=o.maddie?.42*Ye(.67,.98,o.lie):0;le("tuckIn",xe+(1-xe)*Ye(.018,.93,o.sleep),4.82),n.lounge=o.lie*Ye(.089,.36,o.lie)*(.755+.307*n.tuckIn+.082*(D-.64)),n.unweight=.031*Math.sin(Math.PI*o.lie)+.014*o.lie*Math.sin(Math.PI*n.tuckIn);const ve=-(o.strikeSide||0)*he*Math.min(1,o.swat+o.pawLift*5+(o.hunt?.load||0)*.64);le("weight",G*fe*(1-o.lie)+ve,ve?14:3.5);const ae=Ye(.76,.99,o.sit)*fe,pe=ae*(1-o.annoy),ge=pe*o.lean,Ae=pe*(.68*o.chin+.32*o.nudge);le("pressSide",ge,Math.abs(ge)>Math.abs(n.pressSide)?9:4.6),le("offerChin",Ae,Ae>n.offerChin?7.1:4.4);const Me=ae*(.61*n.pressSide+.24*n.listen+.385*n.restSide*D+.254*n.weight);le("seatLoad",Me,5.4),le("interest",K*fe,7.5);const Pe=(.27*o.walk+.59*J)*(1-he)*(1-o.sleep)*(1-o.lie);le("inspect",Math.min(1,te*fe+he*(.51+.28*k+.17*(o.hunt?.stroke||0))+Pe),he?11:6.9),le("listen",o.yaw*(1-o.sleep),4.11);const Ce=(je,ue)=>Math.sin(Math.PI*Ye(ue,ue+.48,je));n.offset=n.restSide*(Ce(ee,0)-Ce(ee,.49)+Ce(o.lie,0)-Ce(o.lie,.49))}return{begin:b,bow:T,body:B,folded:Z,stepCycle:Q,knead:ol(o,n)}}const _n=(o,t,s,n)=>Le(o,t,1-Ct(-s*n)),ln=o=>Math.atan2(we(o),Ue(o)),rt=(o,t)=>Le(o,t,Math.random()),sl="juniper-v3-bond";function al(o){const{x:t,y:s,z:n}=o.rest;return o.tail?"tail":s<-.3?"paws":s>.54?"ears":n>.82&&s<.395?"chin":n>.59&&s>.2?"cheek":n<-.22&&s>.07?"rump":n>.375+.19*Se(t)&&s<.14+.35*(n-.62)?"chest":s<-.122&&n<.293&&n>-.238?"belly":"back"}const cs=.057,il=.147,rl=.075,es=o=>Math.atan2(-o.y,io(o.x,o.z))+Math.asin(Ie(.2,cs/o.range));function cl(o){const t=be(),s=be(),n=be(),a=be(),e=[be(-7.8,2.7,3.2),be(-6.5,1.8,-2.91),be(-4.8,1,-5.7),be(.8,1.7,-6),be(5.5,1.25,2.7),be(-4,.42,6.6),be(6.61,.57,-3.86),be(.6,2.16,6.7),be(3.46,.06,3.6),be(-1.8,.06,2.65)],i={yaw:0,pitch:0,roll:0};let l=!0,h=rt(3.9,6.1),d=-10,c=-10,r=0,f=!1,p=0,y=rt(1.2,2.13),m=-10,v=0,u=0,x=0,w=-10;function b(L,A){const g=o.traits.scale||1,k=(L.x-o.pos.x)/g,M=(L.z-o.pos.z)/g,R=Ue(o.heading),_=we(o.heading),I=k*R-M*_-(A?.x??0),C=k*_+M*R-(A?.z??.805),U=(L.y-(o.elevation||0))/g-.727-(A?.y??.505),G=io(I,C),N=Math.atan2(I,Le(ye(.27,C),C,E(.28,.68,G)));return{x:I,y:U,z:C,yaw:N,pitch:Math.atan2(cs-U,ye(.12,G)),range:io(U,G)}}function z(L,A,g,k,M){const R=o.time;R<=M||k?t.copy(L):t.lerp(L,1-Ct(-12*M)),(!g||k)&&(c=-1,h=ye(h,R+2.34));const _=b(t,A);let I=!1;if(R>h){const B=e.filter(X=>{const K=b(X,A),te=io(K.yaw-o.yaw,K.pitch-o.pitch);return Se(K.yaw)<1.24&&te>.36&&te<1.51});if(f=B.length===0||Math.random()<.26,f){const X=rt(-.51,.51)+o.yaw*.39,K=rt(1.52,2.24),te=Ue(o.heading),J=we(o.heading);s.set(o.pos.x+X*te+K*J,.035,o.pos.z+K*te-X*J)}else s.copy(B[Math.floor(Math.random()*B.length)]);n.copy(s),f?(n.x+=.19*Ue(o.heading),n.z-=.19*we(o.heading)):(n.y+=rt(.27,.84),n.z+=rt(-.43,.54)),I=!0,d=R,r=rt(.061,.144),c=R+rt(1.22,2.95),h=c+rt(2.8,6.4),p=rt(.31,.94)*-Math.sign(b(s,A).yaw)}const C=R<c,U=R-d,G=c-R,N=E(.65,.98,o.sit)*(1-E(.11,.52,_.pitch));l=Se(_.yaw)<(l?1.68+.82*N:1.42+.85*N)||k;const D=l;if(!g||!D||C||k)m=-1,y=ye(y,R+.59);else if(R>y&&o.blink<.49){const B=Se(_.yaw)>.58?-Math.sign(_.yaw):Math.random()<.5?-1:1;v=B*rt(.046,.174),u=rt(-.029,.214),x=B*rt(.17,.54),w=R,m=R+rt(.51,1.39),y=m+rt(1.37,3.04)}const Z=R<m;if(Z){const B=E(.253,.331,R-w)*E(.05,.294,m-R),X=E(4.4,1.1,_.range);_.yaw+=v*(.76+.42*X-.36*B),_.pitch+=u*(.77+.43*X-.24*B)}return C&&a.lerpVectors(s,n,E(.61,f?1.39:.77,U)),{aim:C?b(a,A):D?_:{yaw:0,pitch:.13},cue:I,active:C,person:D,hold:C&&U<r||Z&&R-w<.079,interest:C?p*E(.13,.53,U)*E(0,.41,G):R<m?x:0,inspect:C&&f?E(.15,.72,U)*E(0,.46,G):0}}function T(L,A,g,k){const M=o[L]-A,R=(L==="yaw"?6.4:5.5)*(o.toy||o.walk>.05?1:.58+.42*o.alert),_=ye(-R*2.18/g,Ie(R*2.18/g,M)),I=i[L]+g*_,C=Ct(-g*k);i[L]=(i[L]-g*I*k)*C,o[L]+=(_+I*k)*C-_}function S(L,A,g,k,M,R,_){const I=o.motion,C=o.sleep,U=E(.52,1.16,g),G=E(.68,.986,o.sit)*(1-E(.09,.54,g)),N=1.117-.39*U+.971*G,D=R||_||o.walk>.03?0:I.interest*(1-C),Z=ye(-N,Ie(N,A*.94-.044*D)),Q=_&&R?E(.38,.88,g)*(1-E(.08,.67,o.lie+o.sit)):0;o.track=_n(o.track??0,Q,15,L),o.drawBack=_n(o.drawBack??0,Q*E(.7,1.27,g),8.6,L);const B=o.track*(.12+.044*(o.hunt?.wind||0)),X=ye(-.485,Ie(_?1.202-.108*o.track:R?.829:.721,g*.94-.039*Se(D)-B)),K=o.toy?22:13+6*o.alert-2.3*o.nudge,te=o.walk*.039*we(tn*o.phase*2-.48);k||(T("yaw",Le(Z,.29*I.settle,C),K,L),T("pitch",Le(X-.6*te+.009*o.breath,.042,C),K*.87,L));const J=G*E(.81,1.91,Se(o.yaw))*Math.sign(o.yaw),$=.155*I.interest-.144*I.settle*C+.054*I.weight+.03*I.listen-.182*J;T("roll",$-.035*o.yawRate+.026*o.alert,10.3,L);const ie=(1-C)*(1-E(.75,1,o.blink)),F=(H,re,se)=>o[H]=_n(o[H],ie*ye(-1,Ie(1,re/se)),39,L);let j=A-o.yaw,P=g-o.pitch-te;if(!R&&M>0&&!_){const H=M*Ue(g);R={x:H*we(A),y:cs-M*we(g),z:H*Ue(A)}}let ee=0;if(R){const{x:H,y:re,z:se}=R,W=o.pitch+te-o.chin*.19+.24*o.sleep+.027*o.stretch,fe=o.roll-.24*o.lean-.136*I.tilt,de=H*Ue(o.yaw)-se*we(o.yaw),xe=H*we(o.yaw)+se*Ue(o.yaw),ve=re*Ue(W)+xe*we(W),ae=de*Ue(fe)+ve*we(fe),pe=ve*Ue(fe)-de*we(fe)-cs,ge=xe*Ue(W)-re*we(W)-il,Ae=E(.018,.127,ge);ee=Ae,j=Le(j,Math.atan2(ae,ye(.096,ge)),Ae),P=Le(P,Math.atan2(-pe,ye(.096,io(ae,ge))),Ae),M=io(ae,pe,ge)}F("gazeX",j,pi);const le=ye(o.track,ee);F("gazeY",P+mi*le,xi(o.track));const he=Math.atan2(rl,ye(.05,M)),oe=gi*le,me=M>0?Ie(.093+.03*o.track,he):0,ce=oe+me*(1-.65*E(.47,.985,Se(o.gazeX)));o.vergence=_n(o.vergence,ce*(1-C),18,L)}return{notice:z,locate:b,turn:S}}function ll(o){const t=[-1,1].map(n=>({side:n,pose:{swivel:0,fold:.06,bend:0},speed:{swivel:0,fold:0,bend:0},at:-1,duration:1,power:0}));o.ears=t.map(n=>n.pose);function s(n,a,e,i,l){const h=n.pose[a]-e,d=n.speed[a],c=d+i*h,r=Ct(-i*l);n.speed[a]=(d-i*c*l)*r,n.pose[a]=e+(h+c*l)*r}return(n,a,e,i,l,h,d)=>{const c=o.time,r=o.contact?.rest;if(a){const f=t[(Se(e)>.15?e:o.motion.restSide)>0?1:0],p=yt(Se(e));f.at=c,f.power=.075+.464*p,f.duration=.32+.34*p}for(const f of t){const p=(c-f.at)/f.duration,y=f.power*E(0,.17,p)*E(1,.38,p),m=i&&l===f.side,v=m&&r&&o.zone==="ears"?E(.532,.665,r.y)*E(.065,.138,r.x*f.side)*E(.857,.784,r.z):0,u=v*.59+(m&&o.zone==="cheek"?.087:0),x=o.sleep*(1-.28*f.side*o.motion.restSide),w=ye(d*.55,o.annoy*.76)*(m?1:.94),b=Ie(.81,.067*(1-h)+.145*x+ye(w,u)),z=ye(-.5,Ie(1,e*f.side)),T=i?0:.54*z*(1-o.sleep),S=m&&o.zone==="back"?.31:0,L=-.055-.065*h+.07*f.side*o.motion.listen+.26*x,A=ye(T,y,S,v*.29,w*.66),g=ye(-.17,Ie(.54,L+A+.36*Ie(0,T)));s(f,"swivel",g,g>f.pose.swivel?32:15,n),s(f,"fold",b,b>f.pose.fold?25:13,n);const k=.033*b+.121*v-.012*f.speed.fold-.009*f.speed.swivel;s(f,"bend",k,30,n)}}}function Sl(o,t=sl,s=3.46){let n=0;try{n=yt((+localStorage.getItem(t)||0)/100)*100}catch{}const a={curiosity:.84,confidence:.71,sociability:.82,sensitivity:.57,preferences:{tail:-.88,paws:-.22,belly:-.53,chest:.66,chin:1,ears:.85,cheek:1,rump:.7,back:.58}},e={time:0,mode:"stand",heading:0,pos:be(),targetStep:0,step:0,pace:1.17,phase:0,sit:0,lie:0,sleep:0,stretch:0,walk:0,chin:0,jaw:0,lick:0,lickSide:1,lean:0,nudge:0,lift:0,alert:0,attention:0,soften:0,pleasure:0,annoy:0,roll:0,yaw:0,pitch:0,blink:0,ears:[],gazeX:0,gazeY:0,track:0,drawBack:0,vergence:0,yawRate:0,tailFlick:0,knead:0,breath:0,bond:n,traits:a,zone:"",swat:0,wiggle:0,crouch:0,pawLift:0,hunt:null,toy:null,look:null,label:"Taking it all in",purr:0,contact:null,strikeSide:void 0,reachX:void 0,reachZ:void 0};let i=rt(10,15),l=rt(1.4,2.6),h=.431,d=-10,c=!1,r=-20,f=-20,p=-20,y=0,m=0,v=null,u=0,x=1/0,w=-20,b=!1,z=1,T=!1,S=.965,L=2.93,A=-10,g=0,k=0,M=0,R=null,_=null,I,C="stand",U=0,G="stand",N=0,D=1,Z=-10,Q=0,B=-10,X=Math.floor(n),K=0,te=0;const J=be(),$=Zr(e);s>3.46&&(e.padLimit=s+.548);const ie=nl(e),F=cl(e),j=ll(e);for(const ce of[e,e.motion,e.face,...e.motion.paws])for(const[H,re]of Object.entries(ce))Number.isInteger(re)&&(ce[H]=.5,ce[H]=re);function P(ce,H,re="stand"){if(ce==="stretch"&&e.mode===ce)return;const se=e.time;if(x=1/0,I=null,U=se,A=-10,M=0,R=ce==="sit"&&e.hunt?.watch?{ball:e.toy,until:se+.51+.21*e.hunt.rest}:null,ce==="play"?(c=!1,e.purr=0):(e.toy=e.hunt=null,e.swat=e.wiggle=e.crouch=e.pawLift=0),ce==="walk"){z=rt(.79,1.11),I=H||be(rt(-2.82,2.82),0,rt(-2.7,2.7)),!H&&I.distanceTo(e.pos)<1.72&&(I=e.pos.clone().negate().add(be(.95,0,.5))),I.x=ye(-s,Ie(s,I.x)),I.z=ye(-s,Ie(s,I.z));const W=I.x-e.pos.x,fe=I.z-e.pos.z;g=ln(Math.atan2(W,fe)-e.heading),k=.51*E(.15,.92,e.walk)*E(1.96,.57,Se(g)),C=re,N=1}ce==="stretch"?(G=re,i=ie.begin(re==="stand"?_:null)):i=se+(ce==="nap"?rt(38,64):ce==="lie"?rt(20,32):rt(11,23)),e.mode=ce}function V(ce){const H=be(ce.x,0,ce.z).sub(e.pos),re=H.length();re>2.5?P("walk",e.pos.clone().addScaledVector(H,1-1.68/re),"sit"):re>1.28?P("walk",e.pos.clone().addScaledVector(H,.56/re),"sit"):P("sit"),R=null,B=e.time,N=1,T=!0,e.annoy*=.55}function ee(ce,H){if(e.contact=ce,!ce){v&&m>.64&&e.pleasure>.41&&e.annoy<.17&&e.zone==="cheek"&&(l=e.time+rt(.52,.83),h=rt(1.1,1.57),b=!0),v&&u>1.27&&e.pleasure>.57&&e.annoy<.1&&e.time-w>12&&(e.zone==="cheek"||e.zone==="chin")&&e.time-f<.37&&(x=e.time+.232,e.lickSide=D),v=null,e.time-r>.6&&(m=0,Q=0);return}x=1/0;const re=ce.rest,se=al(ce),W=v?Ie(.24,v.distanceTo(re)):0,fe=W/ye(H,.01),de=v&&se==="back"&&re.z>v.z+.009&&re.z-v.z>W*.6,xe=a.preferences[se];if(e.time-r>.22&&(p=e.time,y=0,u=0),y||(K=e.yaw,te=e.pitch,D=Se(re.x)>.028?Math.sign(re.x):Math.sign(e.yaw)||1),(!v||J.distanceToSquared(re)>.005**2)&&(J.copy(re),f=e.time,p=e.time),y+=H,(e.mode==="walk"||e.mode==="play")&&y>.18&&e.annoy<.48&&e.time-Z>1&&P("stand"),xe>0&&fe<5&&e.time-f<.33&&(c=!0,m+=H,se==="chin"||se==="cheek"?u+=H:u=0,e.bond=Ie(100,e.bond+H*(.5+W*15)*xe),Math.floor(e.bond)>X)){X=Math.floor(e.bond);try{localStorage.setItem(t,X.toFixed(0))}catch{}}e.zone=se;const ve=ye(0,xe),ae=H*(e.time-f<.26?1:.12);e.pleasure=yt(e.pleasure+ve*ae*.85),Q=ye(0,Q+(de?W*1.8:-H*.38)),Q>.33&&e.time-Z>1.2&&(Z=e.time,Q=0,e.annoy=yt(e.annoy+.21)),e.annoy=yt(e.annoy+ae*(-Ie(0,xe)*.81+(fe>6?.12:0))-.16*ve*H),e.annoy>.78&&e.mode!=="walk"&&(P("walk",e.pos.clone().multiplyScalar(-.6).add(be(-Math.sign(re.x||1)*1.63,0,.45)),"sit"),Z=e.time),Se(re.x)>.078&&(D=Math.sign(re.x)),v=re.clone()}function le(ce,H=0){const re=Se(e.yawRate),se=ye(0,Se(ce)-H*re);return E(1.65,.16,se)*(1-.7*E(.46,1.74,re-H*3))}function he(ce,H,re,se){return Ie(H+re*E(.54,2.47,Se(ce)),Se(ce)*se)}function oe(ce,H){return E(3.38,2.76,ye(Se(e.pos.x),Se(e.pos.z)))*E(.45,1.39,Se(H))*Se(ce)*.12}function me(ce,H,re,se=0){const W=e.time+=ce;_=H,e.contact&&(r=W);const fe=W-r,de=fe<.1,xe=e.zone==="cheek"||e.zone==="ears"||e.zone==="chin",ve=fe<.24&&a.preferences[e.zone]>0,ae=E(.33,.06,W-f),pe=m>.48&&ve,ge=(Oe,Qe,tt)=>e[Oe]=_n(e[Oe],Qe,tt,ce);e.contact&&e.mode==="nap"&&f>U&&ae>0&&y>.84&&P("lie"),fe<.48&&e.mode!=="walk"&&e.mode!=="stretch"&&(i=ye(i,W+6)),W>=i&&e.mode!=="walk"&&(!e.resident||e.mode==="stretch")&&(e.mode==="stretch"?P(G):e.mode==="lie"?P(Math.random()>.55?"nap":"stretch",null,"walk"):e.mode==="nap"?P("stretch",null,"walk"):e.mode==="sit"?P(Math.random()<.6?"lie":"walk",null,"lie"):e.mode==="stand"&&P(Math.random()<.54?"sit":"walk",null,"sit"));const Ae=W-U;ie.bow(ce);const Me=e.motion,Pe=!e.toy&&!I&&e.mode!=="stretch"&&e.mode!=="nap"&&e.sleep<.2;(!Pe||se>.03||e.walk>.12)&&(x=1/0),W>=x&&(w=x,x=1/0);const Ce=(W-w)/.531;e.lick=Ce>0&&Ce<1?Ce:0,e.jaw=ye(se,.49*E(0,.237,Ce)*E(1,.754,Ce));const je=W-(e.look?.time??-10),ue=Pe&&je<1.14&&fe>.32?F.locate(e.look.p,re):null,ne=ue&&Se(ue.yaw)<1.47&&e.look.time>r+.16;R&&(de||ne||W>=R.until)&&(R=null);const Ze=Pe&&!R&&Ae>.8&&W>A&&fe>.65&&!ne,Ee=F.notice(H,re,Ze,W-B<2.47,ce),qe=W<A&&!ne&&fe>.63,Ve=qe?E(0,.62,A-W):M,Je=ne?E(.83,.37,ue.range)*E(.08,.49,je)*E(1.12,.68,je):0;ie.body(ce,Ee.interest-(ne?.57*ue.yaw*Je:0),Ee.inspect+(ne?.52*E(-.14,.47,ue.pitch)*Je:0),Ve),ge("sleep",e.mode==="nap"?E(.95,2.8,Ae):0,e.mode==="nap"?2.6:5);let{yaw:_e,pitch:Te}=Ee.aim,De=(Pe||W-B<2.47)&&!qe&&!R?Ee.aim.range:0,$e=null;qe&&(_e=Le(_e,g*.09,Ve),Te=Le(Te,.49,Ve));let Ne=0,He=0,et=0;const ft=ie.folded();if(Me.bearing=Me.turnOut=0,I){let Oe=I.clone().sub(e.pos),Qe=Oe.length();const tt=ln(Math.atan2(Oe.x,Oe.z)-e.heading);if(Qe<.09)P(C),W-B>3&&e.mode!=="sit"&&e.annoy<.32&&(A=W+rt(.83,1.36));else{Me.bearing=tt,Me.turnOut=E(.07,.377,Se(tt))*E(1.93,1.41,Se(g))*(1-k/.51);const pt=E(Le(.38,.175,Me.turnOut),.04,ft)*E(.18,.52,Ae+k);He=Math.sign(tt)*he(tt,1.59,.63,3.59)*pt;const We=Ie(1.61*z*(e.stride??1),Qe*3.75),it=E(.2,.89,Qe)*oe(He,tt);if(Ne=We*le(tt)*pt+it,et=We*le(tt,.244)*E(.057,.403,Ae+k)*E(.48,.07,ft)+it,W-B>2.47)M=E(1.8,.33,Qe)*E(.85,.26,Se(tt)),_e=tt*.87+.09*g*M,Te=.223+.26*M+.073*E(.81,.12,Ae);else{const Dt=W-B,Pt=E(.76,1.09,Dt)*E(1.87,1.33,Dt)*pt*E(.075,.325,Qe)*E(1.65,.31,Se(tt));Te=Le(Te,.34+.1*E(1.63,.41,Qe),Pt*.77),_e=Le(_e,tt*.84-.109*Me.restSide,Pt*.75)}}}const gt=e.toy||R?.ball;if(gt){const Oe=gt.clone().sub(e.pos),Qe=io(Oe.x,Oe.z),tt=ln(Math.atan2(Oe.x,Oe.z)-e.heading);if(e.toy){const it=e.hunt,Dt=it.drive*E(.48,.06,ft)*(1-E(.05,.42,e.swat)),vt=tt-it.line*E(2.02,1.09,Qe);if(He=Math.sign(vt)*he(vt,1.65,.71,3.81)*Dt*E(.044,.29,Se(vt)),Qe<it.reach-.05||Qe>it.reach+.024){const Pt=Ie(it.speed,ye(-.57,(Qe-it.reach)*(4.1+2.61*it.chase)))*Dt,co=E(it.reach+.081,it.reach+.71,Qe)*oe(He,vt);Ne=Pt*le(vt)+co,et=Pt*le(vt,.244)+co}(!it.watch||e.swat>.07)&&(N=1)}const pt=F.locate(gt,re),We=E(1.72,.74,Se(tt));_e=Le(tt*.65,pt.yaw,We),Te=Le(.39,es(pt),We),We>.65&&($e=pt)}if((R||e.mode==="nap")&&Me.frontPads){const Oe=R?e.strikeSide:-Me.restSide,Qe=R?.55:.71,tt=Me.frontPads[Oe>0?1:0],pt=be(tt.x+Qe*we(e.heading),.05,tt.z+Qe*Ue(e.heading));if(R){const We=E(.088,.429,Ae);pt.lerp(R.ball,1-We*.53),Ee.person&&pt.lerp(H,E(.229,0,R.until-W)),$e=F.locate(pt,re),_e=$e.yaw,Te=es($e)}else{const We=E(.36,1.41,Ae),it=F.locate(pt,re);_e=Le(_e,it.yaw,We*.73),Te=Le(Te,es(it),We*.8),De=Le(Ee.aim.range||0,it.range,We)}}if(Me.bowTurn&&(He=Me.bowTurn,Ne=.162*Se(He)),Me.lineUp&&(_e=Le(_e,Me.leadYaw,Me.lineUp),Te=Le(Te,.46,Me.lineUp)),Me.backStep&&(Ne=Me.backStep,_e=0,Te=.38),e.meet){const Oe=ln(e.meet.heading-e.heading),Qe=E(.46,.05,ft);Me.bearing=Oe,Me.turnOut=E(.12,.68,Se(Oe)),He=ye(-3.3,Ie(3.3,Oe*4.8))*Qe,Ne=e.meet.speed*Qe*E(1.16,.22,Se(Oe)),et=0}if(e.targetStep=et||Ne,!e.toy&&Me.runOut&&(He*=E(.52,.025,Me.runOut)),e.perchTurn!=null?(e.yawRate=e.perchTurn,e.perchTurn=null):ge("yawRate",He,12),e.heading=ln(e.heading+e.yawRate*ce),Me.backStep)e.step=Me.backStep;else{const Oe=e.hunt?.chase||0;ge("step",Ne,Ne<e.step?14+3*Oe:6.4+6*Oe)}e.pos.x+=we(e.heading)*e.step*ce,e.pos.z+=Ue(e.heading)*e.step*ce,Me.backStep&&(e.pos.x=ye(-s,Ie(s,e.pos.x)),e.pos.z=ye(-s,Ie(s,e.pos.z))),e.pace=.938+.587*yt(Se(e.step)/1.7)+.122*yt(Se(e.yawRate))+.027*we(W*2.9),ge("walk",yt(Se(e.step)*2+Se(e.yawRate)*.63),9),ie.stepCycle(ce),e.phase=Me.cycle,o.rotation.y=e.heading,o.position.x=e.pos.x,o.position.z=e.pos.z,e.pleasure=ye(0,e.pleasure-ce*(de?.04:.119)),e.annoy=ye(0,e.annoy-ce*(de?.02:.136)),N=ye(0,N-ce*.67);const Xe=E(1.12,.41,W-Z);ge("alert",ye(N,Xe,e.annoy),9),ne&&(_e=ue.yaw,Te=Le(ue.pitch,es(ue),E(.185,.29,ue.range)),$e=ue);const dt=Ee.cue||T||(e.toy||I)&&Ae<=ce+1e-5;j(ce,dt,ln(_e-e.yaw),de,D,N,Xe),T=!1,dt&&(d=W);const Rt=E(1.32,.197,W-d),ut=e.hunt?e.hunt.watch?.58:.8+.2*e.hunt.wind:0,eo=ne?.44+.41*Je:Ee.active?.24:0,Fe=ye(Rt,eo,ut,Se(Me.interest)*.69,e.alert);ge("attention",Fe*(1-e.sleep),Fe>e.attention?18:3.4),W>l+h&&(l=W+rt(2.1,5.8),b=Ze&&Ee.person&&(e.lie>.7||e.pleasure>.44)&&Math.random()<.47,h=b?rt(.98,1.52):rt(.369,.462));const at=ut||e.walk>.41||e.alert>.48||e.sleep>.47||Rt>.53;at&&b&&W>=l&&(e.soften=e.blink,b=!1,h=.398,l=W+1.62),at&&W-l<ce&&(l=ye(l,W+.72));const wt=(W-l)/h,Vt=b?.4*E(0,.18,wt)*E(.49,.238,wt)+E(.27,.49,wt)*E(1,.643,wt):E(0,.234,wt)*E(1,.552,wt),jt=W-p,Ht=xe&&m>.36&&e.annoy<.22?E(.26,.82,jt)*E(1.62,.95,jt)*E(.72,.19,fe):0,lt=xe&&ve?E(.08,.62,y)*E(1.22,.66,y):0,Mt=xe?yt((ve?.19+ae*.41:0)+Ht*.77+lt*.43):0;ge("nudge",Mt,6),ge("lean",Mt*D*(e.zone==="chin"?.22:1),8),ge("chin",e.zone==="chin"?E(.84,.34,fe):.18*Mt+.54*lt+.37*Ht,7),ge("lift",ve&&e.zone==="rump"?(.55+.45*ae)*(1-e.lie-e.sit):0,5.6),ie.knead(ce,ve&&ae>.14,pe&&Xe<.1),ge("purr",c?(.85+.15*e.bond/100)*e.pleasure*(1-e.annoy)*(1-Xe):0,2.4);const uo=(1-e.sleep)*(.039*e.sit+e.lie*(.096+.027*we(.94*W)-.016*e.breath))*(1-.88*e.attention),ct=E(.5,.087,e.attention)*E(.23,.91,Ae)*(.062*e.sit+.087*e.lie)*E(1.27,3.6,W-d),Vo=E(.83,.18,fe),Gt=.29*E(.09,.43,Ce)*E(.91,.5,Ce)+.157*e.pleasure+Mt*.87+(pe?.18:0)+uo+.22*e.pleasure*Vo+ct,Re=e.mode==="nap"?ye(e.sleep,E(.89,2.42,Ae)):e.sleep,To=ye(Re,yt(ye(Gt,Me.squint*1.03))*(1-e.alert)*(1-.75*e.walk));ge("soften",To,To>e.soften?14:at?16:8.4),e.blink=e.soften+(1-e.soften)*Vt,S+=ce*(1+.41*e.walk+.22*e.alert)/L,S>=1&&(S-=1,L=rt(2.59,3.22)),e.breath=2*E(0,.39,S)*E(.954,.39,S)-1+e.purr*.06*we(W*42);const Io=e.hunt?(e.strikeSide||0)*(.65*e.hunt.wind-.47*e.hunt.stroke):0;e.tailFlick=.53*Xe*we(W*13)+.68*e.annoy*we(W*8)+Io+Me.tip*(1-.87*e.sleep);const Yt=E(.62,.11,fe);if(Yt>0){let Oe=K,Qe=te;if(xe){const tt=e.zone==="ears",pt=e.zone==="chin";Oe-=D*(pt?.051:tt?.18:.19+.24*lt+.13*Ht),Qe+=tt?.157:pt?-.125:-.097*Mt}else if(e.zone==="chest"){const tt=E(.092,.67,y);Qe-=tt*(.089+.048*ae),Oe*=1-.31*tt}else e.zone==="paws"?(Oe=D*.36,Qe=.68):(Oe=Le(K,D*1.19,e.zone==="back"?.36:.78),Qe=Le(te,.22,.51));_e=Le(_e,Oe,Yt),Te=Le(Te,Qe,Yt)}if(Xe>.2&&(_e=D*.96,Te=.1),_e=Le(_e,.11*Me.tilt,Me.reach),Te=Le(Te,.28-.146*Me.forward-.072*Me.brace,Me.bow),(Yt>.12||Xe>.2||Me.bow>.1||Me.lineUp>.1)&&($e=null,De=0),e.meet){const Oe=e.meet;if(_e=Oe.yaw,Te=Oe.pitch,$e=null,De=0,e.blink=ye(e.blink,Oe.blink||0),e.lick=Oe.lick||0,Oe.lick&&(e.jaw=ye(e.jaw,.48*E(.03,.28,Oe.lick)*E(.95,.61,Oe.lick))),e.tailFlick+=Oe.flick||0,Oe.fold)for(const Qe of e.ears)Qe.fold=ye(Qe.fold,Oe.fold)}F.turn(ce,_e,Te,Ee.hold,De,$e,gt),$(ce,Je),e.label=e.annoy>.55?"Needs a little space":Xe>.25?"On alert":e.toy?e.hunt.watch?"Watching the yarn":e.hunt.stroke>.91?"Got it!":e.walk>.5?"Chasing the yarn":"Ready to pounce":e.mode==="walk"?"Exploring":e.sleep>.71?"Fast asleep":e.mode==="stretch"?"Big stretch":Ht>.23?"Asking for more":e.lift>.29?"Arching her back":e.chin>.54?"Chin scratches":e.knead>.45?"Making biscuits":e.purr>.25?"Purring":e.mode==="nap"?"Drifting off":e.mode==="lie"?"Lounging":e.mode==="sit"?"Sitting pretty":Ee.active?"Listening":"Taking it all in"}return Object.assign(e,{mode:"lie",lie:1,yaw:.93,pitch:-.269,roll:.045}),e.motion.listen=e.yaw,{s:e,tick:me,act:P,call:V,touch:ee}}const Ya=10**(-31.6/20);function hl(o,t){let s,n;return(a,e=!1)=>{if(!a){s&&!s.paused&&s.pause(),n&&(n.gain.cancelScheduledValues(o.currentTime),n.gain.setValueAtTime(0,o.currentTime));return}if(!s){if(!e)return;const i=document.getElementById("loading");if(i&&(!i.classList.contains("ready")||getComputedStyle(i).visibility!=="hidden"))return;s=new Audio,s.preload="none",s.loop=!0,n=o.createGain(),n.gain.value=0;const l=o.createDynamicsCompressor();l.threshold.value=-21,l.knee.value=5,l.ratio.value=2.5,l.attack.value=.002,l.release.value=.125,o.createMediaElementSource(s).connect(l).connect(n).connect(t),s.addEventListener("seeked",()=>{s.currentTime<.3&&!s.paused&&(n.gain.setValueAtTime(0,o.currentTime),n.gain.setTargetAtTime(Ya,o.currentTime,.52))}),s.addEventListener("playing",()=>{s.paused||n.gain.setTargetAtTime(Ya,o.currentTime,.52)}),s.src="/cat-home-simulator/assets/quiet-room.mp3"}s.paused&&s.play().catch(()=>{})}}const fl='<a href="./credits/">Credits</a>',dl={play:"M19 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM4 6q7 3 8 12M6 4q7 3 9 12M5 14l4-4M12 8l4-4m-2 7 4-4M10 18q3 4 7 2t5 0",call:"M4 11c1-4 3-5 6-5l3-3 1 4q3 1 3 4l3 1-2 3h-4l-3 6H5V11zm14-5 2-2m0 5 2-1",walk:"M7 9c-3 0-4-7-1-7s4 7 1 7zm10 5c3 0 4-7 1-7s-4 7-1 7zM6 12h3v3H6zm9 5h3v3h-3z",sit:"M8 19h9v-8l-4-3-1-5-3 3-5-1 1 6c3 1 3 4 3 8Zm4 0v-5m5 5c6 2 5-5 3-6",lie:"M3 18h17c3-6-2-9-8-7L9 8 5 9 2 7l1 8 5 1 2-2m0 4h8",stretch:"m2 18 6-1 5-10c2-3 5-1 6 2l1 9h-4l-2-5-5 5H2Zm17-9q4-2 2-5M5 14l-2-3 5 1",nap:"M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12ZM14 5h6l-6 6h6",focus:"M2 8V3h6m8 0h6v5m0 8v5h-6m-8 0H2v-5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0",mute:"M4 9h4l5-4v14l-5-4H4zm13 1 5 5m0-5-5 5",audio:"M3 9h4l5-4v14l-5-4H3zm13 0q3 3 0 6m3-9q6 6 0 12",help:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 5 2.3Q12 12 12 14m0 3v.2"},$a=o=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+dl[o]+'"/></svg>';function Rl(o,t,s,n,a){const e=f=>document.getElementById(f);function i(f,p,y,m){let v=document.createElement("button");return v.innerHTML=$a(p)+(f==="actions"?"<span>"+y+"</span>":""),v.title=y,v.setAttribute("aria-label",y),v.onclick=u=>m(v,u),v.id=p,e(f).append(v),v}let l=e("guide");l.innerHTML="<strong>In the sunroom</strong>"+[["Stroke Maddie","Move over her fur"],["Orbit","Drag the room"],["Zoom","Scroll or pinch"],["Walk around","W A S D"],["Pan","Right-drag"],["Move up or down","E / Q"],["Send her over","Double-tap the rug"],["Find Maddie","Space"]].map(([f,p])=>"<div>"+f+"<kbd>"+p+"</kbd></div>").join("")+'<a href="./">Back to the house</a>'+fl,o.robot||i("options","focus","Find Maddie",t);const h=i("options","audio","Sound",(f,p)=>{n.toggle(p),c()});let d;function c(){d=n.on,h.innerHTML=$a(d?"audio":"mute"),h.title=d?"Mute sound":"Turn on sound",h.setAttribute("aria-label",h.title)}if(c(),i("options","help","Controls",f=>{l.hidden=!l.hidden,f.setAttribute("aria-pressed",!l.hidden)}),document.addEventListener("pointerdown",f=>{f.target.closest("#guide,#help")||(l.hidden=!0,e("help").setAttribute("aria-pressed",!1))}),!o.robot){i("actions","call","Call",()=>{s(),n.reply(o.s)}),i("actions","play","Play",a);for(let[f,p]of Object.entries({walk:"Walk",sit:"Sit",lie:"Lie down",stretch:"Stretch",nap:"Nap"}))i("actions",f,p,()=>{o.act(o.s.mode===f?"stand":f),t(!1)})}let r="";return()=>{d!==n.on&&c();const f=o.s;if(f.label!==e("state").textContent&&(e("state").textContent=f.label),!o.robot&&f.mode!==r){for(const p of e("actions").children)p.setAttribute("aria-pressed",p.id===f.mode);r=f.mode}}}function Ll(o){let t,s;const n="juniper-v3-sound";let a=!0;try{a=localStorage.getItem(n)!=="off"}catch{}let e,i,l,h,d,c,r,f=-20;const p={},y=["purr","greeting","fur1","fur2","fur3","paw1","paw2","paw3","tap","roll"];let m,v,u,x=0,w=-1,b=-1,z=-1,T=0,S=!1,L=-1;const A=new Map;let g=1,k=0;const M=new Float32Array(4);function R(B,X){const K=e.currentTime;X.gain.setTargetAtTime(0,K,.009),B.stop(K+.05)}function _(){m&&(R(m.voice,m.amp),m=null)}function I(B,X,K,te,J,$){const ie=B.contact?.rest;if(ie&&u?x+=Math.min(.1,ie.distanceTo(u)):x=0,u=ie,x>.032&&B.time-w>.31){const j=Math.min(1,x*4.2);g=(g+1+ +(Math.random()<.5))%3,Q("fur"+(g+1),te*(.13+.07*j),0,.88+.3*j),w=B.time,x=0}for(let j=0;j<4;j++){const P=X[j],V=P.foot.pos.y-P.foot.p.y;if(M[j]=Math.max(M[j],V),M[j]>.044&&V<.012){const ee=Math.min(1,M[j]/.146)*(P.fore?1:.64);if(M[j]=0,B.time-b<.08)continue;k=(k+1+ +(Math.random()<.5))%3,Q("paw"+(k+1),te*(.008+ee*(.014+.029*Math.min(1,Math.abs(B.step)))),0,.9+Math.random()*.21),b=B.time}}if(S&&B.mode!=="play")for(const[j,{name:P,amp:V}]of A)P==="tap"&&R(j,V);S=B.mode==="play",z!==K.tap&&(z=K.tap,_(),S&&z>=$&&Q("tap",J*(.038+.094*K.force),0,.81+K.force*.14+.17*Math.random()));const F=S?K.rolling:0;if(F<.035){_();return}if(F>.04&&!m&&v){const j=e.createBufferSource(),P=e.createGain();j.buffer=v,j.connect(P),P.gain.value=0,P.connect(d),j.onended=()=>{j.disconnect(),P.disconnect()},m={voice:j,amp:P,rate:.91+.17*Math.random()},j.start()}if(m){const j=e.currentTime,P=Math.min(1,F*.62);m.voice.playbackRate.setTargetAtTime(m.rate*(.74+P*.42),j,.06),m.amp.gain.setTargetAtTime(J*.047*P,j,.034)}}const C=y.map(B=>fetch("/cat-home-simulator/assets/sound/"+B+".wav").then(X=>{if(!X.ok)throw Error("Missing recording "+B);return X.arrayBuffer()}).catch(X=>(console.error(X),null)));function U(){e=new AudioContext,i=e.createGain(),i.gain.value=0,i.connect(e.destination),l=e.createStereoPanner(),l.connect(i),d=e.createStereoPanner();const B=e.createBiquadFilter();B.type="lowpass",B.frequency.value=2750,B.Q.value=-3,d.connect(B),B.connect(i),h=e.createBiquadFilter(),h.type="lowpass",h.frequency.value=1640,h.Q.value=-3,h.connect(l),y.forEach((X,K)=>{p[X]=C[K].then(te=>te&&e.decodeAudioData(te))}),o&&(t=o({ctx:e,bus:i,audio:p,note:Q,fade:R}),s=hl(e,i)),p.purr.then(X=>{r=X}).catch(console.error),p.roll.then(X=>{v=X}).catch(console.error),D(),e.addEventListener("statechange",()=>{e.state==="running"&&D()})}function G(){c&&(R(c.voice,c.amp),c=null)}function N(B,X){const K=e.currentTime;if(X<.002){if(!c)return;if(X=0,K-c.last>.86){G();return}}if(!c){if(!r)return;const te=e.createBufferSource(),J=e.createGain();te.buffer=r,te.loop=!0,J.gain.value=0,te.connect(J),J.connect(l),te.onended=()=>{te.disconnect(),J.disconnect()},te.start(0,B%r.duration),c={voice:te,amp:J,last:K,level:0}}X>0&&(c.last=K),Math.abs(X-c.level)>5e-4&&(c.amp.gain.setTargetAtTime(X,K,.12),c.level=X)}function D(){if(!e)return;const B=e.currentTime,X=a&&!document.hidden;if(i.gain.setTargetAtTime(X?1:0,B,.018),s?.(X),!X){T++,L=-1,t?.reset(),G(),_();for(const[K,{amp:te}]of A)R(K,te);A.clear(),u=null,M.fill(0)}}function Z(B){!a||document.hidden||(e||U(),e.state!=="running"&&e.resume().catch(console.error),B?.isTrusted&&(B.type!=="pointerdown"||B.pointerType!=="touch")&&s?.(!0,!0))}function Q(B,X,K=0,te=1,J,$){if(!e||!p[B])return;const ie=e.currentTime+K,F=T;p[B].then(j=>{if(!j||!a||document.hidden||F!==T||e.currentTime-ie>.6||!J&&B==="tap"&&!S)return;if(!J&&(B==="tap"||B==="greeting")){for(const le of A.values())if(le.name===B)return}const P=e.createBufferSource(),V=e.createGain();P.buffer=j,P.playbackRate.value=te,V.gain.value=X,P.connect(V),V.connect(J??(B==="tap"?d:B.startsWith("paw")?h:l)),A.set(P,{amp:V,name:B}),P.onended=()=>{A.delete(P),P.disconnect(),V.disconnect()};const ee=Math.max(ie,e.currentTime);P.start(ee),$?.(ee),!J&&B==="greeting"&&(L=ee)}).catch(console.error)}for(const B of["pointerdown","touchend","keydown","click"])window.addEventListener(B,X=>{X.target.closest?.("#audio")||Z(X)},!0);return document.addEventListener("visibilitychange",()=>{!document.hidden&&e&&Z(),D()}),a&&U(),{get on(){return a},get audible(){return a&&e?.state==="running"},get jaw(){if(L<0||!a||!e||e.state!=="running")return 0;const B=e.currentTime-L;if(B<-.054||B>.359)return 0;const X=Math.min(1,(B+.054)/.178,(.359-B)/.235);return X*X*(3-2*X)},toggle(B){a=!a;try{localStorage.setItem(n,a?"on":"off")}catch{}a&&(Z(B),o||Q("greeting",.54,.045)),D()},reply(B){if(!(!a||document.hidden||B.annoy>.42)){if(t)return t.reply(B);B.time-f<8||(f=B.time,Q("greeting",.54,.18))}},updateRoom(){a&&!document.hidden&&e?.state==="running"&&t?.update()},update(B,X,K,te,J,$){if(!e||!a||document.hidden)return;const ie=e.currentTime,F=Math.max(1,-X.z),j=Math.max(1,-J.z);e.state==="running"&&I(B,K,te,Math.min(1,3.9/F),Math.min(1,3.9/j),$),d.pan.setTargetAtTime(Math.max(-.78,Math.min(.78,J.x*1.55/j)),ie,.045);const P=B.contact&&B.traits.preferences[B.zone]>0?Math.min(.4,.22+B.pleasure*.4):0,V=B.mode==="nap"?.135*B.sleep:0,ee=Math.min(.94,.87*B.purr+P+V)*Math.min(1,3.9/F);B.mode==="play"?G():e.state==="running"&&N(B.time,ee);const le=Math.max(-.72,Math.min(.72,X.x/F*1.4));l.pan.setTargetAtTime(le,ie,.08)}}}export{ml as A,l0 as B,w0 as C,Wc as D,s0 as E,ca as F,Al as G,Tl as H,h0 as I,f0 as J,la as K,n0 as L,Ai as M,Ti as N,wl as O,Zt as P,Br as Q,Bc as R,fl as S,be as V,yt as a,we as b,Ie as c,Ue as d,Ct as e,kl as f,fs as g,ds as h,ia as i,Le as j,Se as k,bl as l,ye as m,vl as n,pl as o,gl as p,Sl as q,zl as r,E as s,tn as t,Ll as u,Rl as v,Ml as w,xl as x,yl as y,gc as z};
