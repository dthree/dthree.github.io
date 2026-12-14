import{aM as na,aN as Oi,aI as Os,a3 as mn,V as at,d as Ft,s as Kt,B as Mo,c as Et,D as ko,M as Jt,z as Qa,S as sa,aO as Ja,G as as,o as Po,p as Bi,F as ws,t as xn,R as aa,aJ as dn,aA as ei,aP as qi,Q as Hn,E as Ui,a4 as ia,m as Vi,ak as Hi,q as Yi,al as ti,v as Nt,aQ as Gi,W as so,N as Wt,ab as $i,b as zo,aR as Xi,l as sn,C as fo,f as vs,L as Zo,H as no,O as Yo,P as oi,az as ni,e as ra,aK as Wi,aL as Ki,aH as bs,aS as gn,aT as Zi,aU as ca,aj as fn,a8 as Qi,Y as Qo,aG as mo,aV as la,aW as Ji,aX as er,aY as tr,aZ as or,ay as Zn,ax as Io,a_ as nr,a$ as In,b0 as Co,b1 as sr,b2 as ar,a2 as ir,aC as rr,aE as si,a0 as cr,b3 as lr,b4 as hr,b5 as fr,b6 as dr,b7 as ur,u as Bs,b8 as pr,b9 as mr,ba as gr,bb as Es,bc as yr,a as ai,bd as xr,be as wr,bf as Ma,bg as vr,bh as br,bi as kr,h as Mr,bj as zr,bk as Tr,bl as Ar,bm as Sr,bn as ii,bo as za,bp as Ta,bq as Aa,br as Sa,g as Rr,bs as Lr,bt as _r,bu as Er}from"./BufferGeometryUtils-CVHZskXk.js";const ri=typeof createImageBitmap=="function",Fr=ri?new na().setResponseType("blob"):new Oi;async function kl(o,t=new Os,s){t.flipY=!1,t.colorSpace=mn,t.anisotropy=8;const n=await Fr.loadAsync(o,a=>{a.total>0&&s?.(o,.95*Math.min(1,a.loaded/a.total))});return t.image=ri?await createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none"}):n,t.needsUpdate=!0,s?.(o,1),t}const{min:qs,max:Wo,cos:Pr,sin:Fs,PI:Qn,abs:is,sqrt:Ir}=Math,tn=64,co=64;function ro(o,t,s){const n=qs(1,Wo(0,(s-o)/(t-o)));return n*n*(3-2*n)}function Cr(o){const{position:t,bindPoint:s}=o.geometry.attributes,n=[],a=new at;for(let l=0;l<s.count;l++)is(s.getX(l))<.067&&s.getY(l)>.311&&s.getY(l)<.444&&s.getZ(l)>.895&&n.push(l);const e=65,i=new Float32Array(e*e);return{trace(l){i.fill(.89);for(const h of n){a.fromBufferAttribute(t,h).applyMatrix4(l);const d=32+a.x*500,c=(a.y-.305)*500;for(let r=Wo(0,Math.floor(c)-2);r<=qs(e-1,c+2.5);r++){const f=a.z-42e-5*(r-c)**2;for(let p=Wo(0,Math.floor(d)-2);p<=qs(e-1,d+2.5);p++){const v=r*e+p;i[v]=Wo(i[v],f-42e-5*(p-d)**2)}}}},depth(l,h){const d=32+l*500,c=(h-.305)*500;if(d<0||d>=e-1||c<0||c>=e-1)return .89;const r=Math.floor(d),f=Math.floor(c),p=f*e+r,v=d-r,m=c-f;return((1-v)*i[p]+v*i[p+1])*(1-m)+((1-v)*i[p+e]+v*i[p+e+1])*m}}}function jr(o,t){const s=co*(tn+1),n=z=>z<.782?z:.782+.218*Fs(.5*Qn*(z-.782)/.218),a=new Kt(new Float32Array(s*3),3),e=new Kt(new Float32Array(s*2),2),i=[];for(let z=0;z<=tn;z++)for(let T=0;T<co;T++){const A=z*co+T,R=z*co+(T+1)%co;e.setXY(A,T*2*Qn/co,n(z/tn)),z<tn&&i.push(A,A+co,R,R,A+co,R+co)}const l=new Mo;l.setIndex(i),l.setAttribute("position",a),l.setAttribute("uv",e),l.computeVertexNormals();const h=new Et({side:ko,vertexShader:`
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
   }`}),d=new Jt(l,h);d.name="Tongue curl",d.frustumCulled=!1,d.visible=!1,o.add(d);const c=t.reduce((z,T)=>is(z.x)<is(T.x)?z:T),r=o.geometry.attributes.position,f=Cr(o),p=new Ft,v=new at,m=new at,x=new Qa(Array.from({length:7},()=>new at)),u=new at,g=new at,w=new at,k=new at;return(z,T)=>{const A=z.lick??0;if(d.visible=A>0&&A<1,!d.visible)return;p.copy(T.m).invert(),f.trace(p),v.fromBufferAttribute(r,c.base).applyMatrix4(p),m.fromBufferAttribute(r,c.top).applyMatrix4(p);const R=.51*v.y+.49*m.y,S=(z.lickSide??1)*(ro(.303,.768,A)*.039-.008),y=.396-.017*ro(.55,.846,A),b=x.points;if(b[0].set(0,R,.909),b[1].set(0,R,.938),b[2].set(.13*S,R-8e-4,.947),b[3].set(.36*S,R+.002,.958+.001*ro(.525,.78,A)),b[4].set(.57*S,.349,.956+.002*ro(.513,.79,A)),b[5].set(.84*S,.363,.965-.006*ro(.52,.787,A)),b[6].set(S,y,.969-.014*ro(.49,.81,A)),z.meet?.lick){const E=ro(.35,.78,A);b[3].set(.002,R-.003,.963),b[4].set(.004,R-.008,.983),b[5].set(.005,R-.018+.012*E,1.009),b[6].set(.006,R-.034+.027*E,1.058-.011*E)}x.updateArcLengths();const L=.12+.88*(ro(.041,.476,A)*ro(.938,.54,A));for(let E=0;E<=tn;E++){const F=n(E/tn),I=L*F;x.getPointAt(I,u),x.getTangentAt(I,g),k.set(1,0,0).addScaledVector(g,-g.x).normalize(),w.crossVectors(g,k);const O=Wo(0,(F-.782)/.218),G=Ir(Wo(0,1-O*O)),B=(.012+.0052*ro(.3,.84,F))*G,P=(.00455+.00123*Fs(Qn*F))*G;for(let Q=0;Q<co;Q++){const te=Q*2*Qn/co,V=Fs(te),X=V*B,W=P*Pr(te)+G*(.00177*V*V-66e-5*Math.exp(-54*V*V)),ne=u.x+k.x*X,ee=u.y+k.y*X,Z=u.z+k.z*X,re=Z+w.z*W,C=f.depth(ne,ee),j=Wo(0,C+.0046*G-Z),D=ro(.331,.344,ee)*ro(.18,.47,I),Y=.001+.004*ro(.015,.033,is(ne))+.0042*ro(.37,.343,ee),ae=Wo(.91*j,C+Y-re);a.setXYZ(E*co+Q,ne+w.x*W,ee+w.y*W,re+D*ae)}}a.needsUpdate=!0,l.computeVertexNormals(),d.matrixAutoUpdate=!1,d.matrix.copy(T.m),d.matrixWorldNeedsUpdate=!0}}function Dr(o,t){const s=o.getObjectByName("Tongue curl"),n=s.geometry.attributes.position,a=Array.from({length:7},()=>new at),e=new Ft,i=new at;return t.lickPath={value:a},t.intoMouth={value:e},t.licking={value:!1},()=>{if(t.licking.value=s.visible,!!s.visible){s.updateWorldMatrix(!0,!1),e.copy(s.matrixWorld).invert();for(let l=0;l<7;l++){const h=Math.round((.28+.11*l)*tn)*co;a[l].fromBufferAttribute(n,h).lerp(i.fromBufferAttribute(n,h+co/2),.5)}}}}const ci=`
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
`,{abs:$t,sin:Ra,min:Bn,max:Nr,exp:rs}=Math;function Qt(o,t,s){const n=Nr(0,Bn(1,(s-o)/(t-o)));return n*n*(3-2*n)}const li=.3453,hi=.0187,fi=.0098;function So(o){return li-hi*Qt(-.012,.046,o)+fi*Qt(.033,.077,o)}const Or=`
 float lipAt(float x){
  return ${li}-${hi}*smoothstep(-.012,.046,x)+${fi}*smoothstep(.033,.077,x);
 }
`;function Br(o){const t=o.attributes.position,s=o.index.array,n=t.count,a=new Float64Array(n),e=[],i=new Map,l=[],h=[];for(let c=0;c<n;c++){const r=$t(t.getX(c)),f=t.getY(c)-So(r);a[c]=f,$t(f)<195e-6&&r<.071&&t.getZ(c)>.843&&(a[c]=f<0?-195e-6:195e-6,t.setY(c,So(r)+a[c]))}function d(c,r){if(a[c]<0==a[r]<0||t.getZ(c)<.843||t.getZ(r)<.843)return null;c>r&&([c,r]=[r,c]);let f=0,p=1;for(let u=0;u<18;u++){const g=(f+p)*.5;t.getY(c)*(1-g)+t.getY(r)*g-So($t(t.getX(c)*(1-g)+t.getX(r)*g))<0==a[c]<0?f=g:p=g}const v=(f+p)*.5,m=t.getX(c)*(1-v)+t.getX(r)*v;if($t(m)>.066)return null;const x=c*n+r;if(!i.has(x)){const u=n+l.length*2,g={i:c,j:r,t:v,x:m,top:u,base:u+1,id:l.length};i.set(x,g),l.push(g)}return i.get(x)}for(let c=0;c<s.length;c+=3){const r=s[c],f=s[c+1],p=s[c+2];let v=d(r,f),m=d(f,p),x=d(p,r);if(!v&&!m&&!x){e.push(r,f,p);continue}let u=r,g=f,w=p;if(!v&&m||m&&x?(u=f,g=p,w=r,v=m,m=x):x&&(u=p,g=r,w=f,m=v,v=x),!m){e.push(u,v.top,w,v.top,g,w);continue}const k=a[u]>=0,z=k?v.top:v.base,T=k?m.top:m.base;e.push(u,z,w,z,T,w,k?v.base:v.top,g,k?m.base:m.top),h.push(v.id,m.id)}if(!h.length)throw Error("Missing lip edge");for(const[c,r]of Object.entries(o.attributes)){const f=r.itemSize,p=new Float32Array((n+2*l.length)*f);p.set(r.array);for(const{i:v,j:m,t:x,x:u,top:g,base:w}of l){for(let k=0;k<f;k++){const z=p[v*f+k]*(1-x)+p[m*f+k]*x;p[g*f+k]=p[w*f+k]=z}if(c==="position"){const k=Bn($t(a[v]),$t(a[m])),z=Bn(13e-5,.22*k)*Qt(.061,.035,$t(u));p[g*3+1]=So($t(u))+z,p[w*3+1]=So($t(u))-z}}o.setAttribute(c,new Kt(p,f))}return o.setIndex(e),o.computeVertexNormals(),{pairs:l,segments:h}}function qr(o,t){const s=new Float32Array(o.count);for(let n=0;n<o.count;n++){const a=o.getZ(n),e=$t(o.getX(n)),i=o.getY(n);if(a<.72||i<.162||i>=So(e))continue;const l=So(e)-i,h=Qt(.054,.01,e-.42*l),d=1-.164*Qt(.026,.066,e);s[n]=Qt(.741,.894,a)*h*d*Qt(.176,.278,i)}for(const{top:n}of t.pairs)s[n]=0;return s}function Ur(o,t){const s=new as;s.name="Teeth",s.matrixAutoUpdate=!1,o.add(s);const n=new Et({uniforms:{open:{value:0}},vertexShader:`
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
   }`}),a=o.geometry.attributes.bindPoint;for(const e of[-1,1])for(let i=0;i<4;i++){const l=i===3,h=e*(l?.0264+4e-4*e:.00281+i*.00581),d=new sa(1,24,24),c=d.attributes.position;for(let m=0;m<c.count;m++){const x=c.getY(m),u=(1-x)*.5,g=l?1-.48*u-.17*u*u:.782+.056*u,w=l?u*u*(.61-.1*e):.11*u,k=l?u:u+.98*u*u*(1-u);c.setXYZ(m,c.getX(m)*g-e*w,-k,c.getZ(m)*g-(l?.91:.18)*u*u)}d.computeVertexNormals();const r=new Jt(d,n),f=l?.00425:.00321;r.scale.set(f,1,f),s.add(r);const p=t.reduce((m,x)=>$t(m.x-h)<$t(x.x-h)?m:x).top,v=r.position.fromBufferAttribute(a,p);v.x=h,v.z-=l?.0093:.0075,v.y+=.0049,r.scale.y=l?.01245+27e-5*e:.00738+156e-6*i}return(e,i)=>{n.uniforms.open.value=e.jaw,s.visible=e.jaw>.045,s.visible&&(s.matrix.copy(i.m),s.matrixWorldNeedsUpdate=!0)}}function Vr(o,t){const s=new sa(1,96,60),n=s.attributes.position;for(let r=0;r<n.count;r++){const f=n.getX(r),p=n.getY(r),v=n.getZ(r),m=Qt(.21,1,v),x=rs(-((f/.122)**2)),u=.0021*f*f-.00139*x+.0035*m+93e-5*f;n.setXYZ(r,f*.0299*(1+.11*m),p*.0178+u,.038*v)}s.computeVertexNormals();const a=new Et({uniforms:{opening:{value:0}},vertexShader:`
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
   }`}),e=new Jt(s,a);e.matrixAutoUpdate=!1,e.name="Tongue",o.add(e);const i=t.reduce((r,f)=>$t(r.x)<$t(f.x)?r:f).base,l=new at,h=new at,d=new Ft,c=new Ja;return(r,f)=>{const p=r.jaw;if(e.visible=p>.07,!e.visible)return;a.uniforms.opening.value=p,h.fromBufferAttribute(o.geometry.attributes.position,i);const v=Qt(.23,.92,p);l.set(.0013*v,-.0049-.0027*v,-.048+.0068*v),d.makeScale(.91+.09*v,p,.97),e.matrix.multiplyMatrices(f.m,d),e.matrix.setPosition(h.add(l.applyMatrix3(c.setFromMatrix4(f.m)))),e.matrixWorldNeedsUpdate=!0}}function Hr(o,t){const{pairs:s,segments:n}=t,a=Vr(o,s),e=Ur(o,s),i=jr(o,s),l=o.geometry.attributes.position.array,h=new Mo,d=[],c=72,r=c+1,f=new Kt(new Float32Array(s.length*r*3),3),p=new Kt(new Float32Array(s.length*r*2),2);for(const{x,id:u}of s)for(let g=0;g<=c;g++)p.setXY(u*r+g,x,g/c);for(let x=0;x<n.length;x+=2)for(let u=0;u<c;u++){const g=n[x]*r+u,w=n[x+1]*r+u;d.push(g,w,w+1,g,w+1,g+1)}h.setAttribute("position",f),h.setAttribute("uv",p),h.setIndex(d);const v=new Et({side:ko,uniforms:{open:{value:0}},vertexShader:`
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
   }`}),m=new Jt(h,v);return m.name="Inner lip and tongue",m.frustumCulled=!1,o.add(m),(x,u)=>{const g=u.m.elements;a(x,u),e(x,u),i(x,u),v.uniforms.open.value=x.jaw;for(const{id:w,x:k,top:z,base:T}of s){const A=z*3,R=T*3,S=Qt(.061,.013,$t(k));for(let y=0;y<r;y++){const b=y/c,M=Bn(b,1-b),L=Qt(.43,.76,b),E=b+(.975-b)*L*Qt(1,.9,b),F=rs(-((k/.023)**2)),I=Qt(.019,.226,M),O=Ra(Bn(1,M/.085)*Math.PI),G=S*(.00126*O-(.004+.046*x.jaw)*I),B=rs(-(((b-.095)/.05)**2))*Qt(.052,.036,$t(k)),P=rs(-((($t(k)-.027)/.0054)**2)),Q=B*(.0016+.0014*P-27e-5*F*Math.cos(k*1025)),te=.004*Qt(.51,.19,x.jaw)*Qt(.52,.21,b)*I,V=-S*te-x.jaw*S*(97e-5*Ra(b*Math.PI*2)+.0045*F*L*I+Q);f.setXYZ(w*r+y,l[A]*(1-E)+l[R]*E+g[8]*G+g[4]*V,l[A+1]*(1-E)+l[R+1]*E+g[9]*G+g[5]*V,l[A+2]*(1-E)+l[R+2]*E+g[10]*G+g[6]*V)}}f.needsUpdate=!0}}const di=(o,t)=>Math.abs(o)-.218-.174*(t-.648);function ui(o,t,s,n){const a=(i,l,h)=>Po.smoothstep(h,i,l),e=Math.abs(o)-.142-.475*(t-.606)+.003*Math.sin(121*t+27*o);return a(-.031,-.007,e)*(1-a(.006,.022,e))*a(.557,.603,t)*(1-a(.664,.704,t))*a(.65,.703,s)*a(.015,.39,n)*(1-a(.751,.783,s))}function pi(o,t,s,n,a){const e=(i,l,h)=>Po.smoothstep(h,i,l);return e(-.037,-.011,o)*(1-e(.003,.016,o))*e(.536,.58,t)*(1-e(.646,.71,t))*e(.637,.684,s)*e(-.19,.35,n)*(1-e(.2,.64,a))}function Yr(o,t){const{min:s,max:n,abs:a,ceil:e,floor:i,exp:l}=Math,h=(u,g,w)=>Po.smoothstep(u,g,w),d=new Float32Array(2*t.count),c=384,r=new Float32Array(t.count),f=new Float32Array(t.count),p=t.array,v=new Float32Array(2*c*c).fill(2),m=new Float32Array(2*c*c);for(let u=0;u<t.count;u++)r[u]=(a(t.getX(u))-.23*(t.getZ(u)-.7)-.052)*c/.238,f[u]=(t.getY(u)-.507)*c/.257;const x=o.index.array;for(let u=0;u<x.length;u+=3){const g=x[u],w=x[u+1],k=x[u+2];if(f[g]<-32||p[3*g+2]<.42)continue;const z=p[3*g]<0?c*c:0,T=r[w]-r[g],A=f[w]-f[g],R=r[k]-r[g],S=f[k]-f[g],y=T*S-A*R;if(a(y)<1e-8)continue;const b=n(0,e(s(r[g],r[w],r[k]))),M=s(c-1,i(n(r[g],r[w],r[k]))),L=s(c-1,i(n(f[g],f[w],f[k])));for(let E=n(0,e(s(f[g],f[w],f[k])));E<=L;E++)for(let F=b;F<=M;F++){const I=((F-r[g])*S-(E-f[g])*R)/y,O=(T*(E-f[g])-A*(F-r[g]))/y;if(I<0||O<0||I+O>1)continue;const G=p[3*g+2]*(1-I-O)+p[3*w+2]*I+p[3*k+2]*O,B=z+E*c+F;v[B]=s(v[B],G),m[B]=n(m[B],G)}}for(let u=0;u<t.count;u++){if(r[u]<4||r[u]>c-5||f[u]<4||f[u]>c-5||t.getZ(u)<.55)continue;const g=(p[3*u]<0?c*c:0)+Math.round(f[u])*c+Math.round(r[u]);let w=0,k=0,z=0;for(let R=-4;R<=4;R+=2)for(let S=-4;S<=4;S+=2){const y=g+R*c+S,b=m[y]-v[y];if(b<.001)continue;const M=1/(1+.21*(R*R+S*S));k+=M*h((t.getZ(u)-v[y])/b,.21,.89),w+=M*b,z+=M}if(!z)continue;const T=w/z,A=h(t.getY(u),.531,.582)*h(a(t.getX(u)),.087,.145);d[2*u]=A*k/z*(1-h(T,.057,.105)),d[2*u+1]=A*l(-T*34)}return o.setAttribute("auricle",new Kt(d,2)),d}function Gr(o){const{position:t}=o.attributes,s=o.index.array,{abs:n,round:a}=Math,e=new Map,i=new Int32Array(t.count).fill(-1),l=(r,f,p)=>Po.smoothstep(p,r,f);for(let r=0;r<t.count;r++){const f=t.getX(r),p=n(f),v=t.getY(r),m=t.getZ(r);if(p<.065||v<.39||v>.785||m<.45||m>.92)continue;const x=a(f*1e5)+","+a(v*1e5)+","+a(m*1e5),u=e.get(x);if(u){u.clones.push(r),i[r]=u.id;continue}const g=v+.27*(p-.19)-.12*(m-.689),w=l(.462,.527,v)*(1-l(.556,.603,g)),k=l(.125,.177,p)*l(.583,.645,m)*(1-l(.702,.782,m)),z=l(.626,.69,v)*l(.099,.155,p);e.set(x,{id:r,clones:[r],weight:w*k+.37*z,edges:new Set}),i[r]=r}const h=new Map;for(const r of e.values())r.weight>0&&h.set(r.id,r);for(let r=0;r<s.length;r++){const f=h.get(i[s[r]]);if(f)for(let p=0;p<3;p++){const v=i[s[r-r%3+p]];v>=0&&v!==f.id&&f.edges.add(v*3)}}const d=t.array,c=new Float32Array(d.length);for(let r=0;r<34;r++){for(const{id:f,edges:p,weight:v}of h.values()){const m=f*3;let x=0,u=0,g=0;for(const z of p)x+=d[z],u+=d[z+1],g+=d[z+2];const w=.61*v,k=w/p.size;c[m]=(1-w)*d[m]+k*x,c[m+1]=(1-w)*d[m+1]+k*u,c[m+2]=(1-w)*d[m+2]+k*g}for(const{id:f}of h.values()){const p=f*3;d[p]=c[p],d[p+1]=c[p+1],d[p+2]=c[p+2]}}for(const{id:r,clones:f}of h.values())for(const p of f)p!==r&&t.copyAt(p,t,r)}function Us(o,t,s=!1){const n=t.length;let a=0;for(const f of t)a+=f.ring.length;const e=new Int32Array(a),i=new Int32Array(n),l=new Int32Array(n),h=new Int32Array(n),d=new Int32Array(n),c=new Float64Array(n),r=new Float32Array(o.length);t=[...t].sort((f,p)=>(f.ring.length!==6)-(p.ring.length!==6));for(let f=0,p=0;f<n;f++){const v=t[f].ring;e.set(v,p),i[f]=p+=v.length}return f=>{let p=0,v=0;for(let u=0;u<n;u++){const g=t[u];if(!g.mix)continue;const w=u?i[u-1]:0;l[p]=w,i[u]-w===6&&v++,h[p]=g.k,c[p]=g.mix/(i[u]-w),d[p++]=i[u]}if(!p)return;let m=o,x=r;x.set(m);for(let u=0;u<f;u++){for(let w=0;w<v;w++){const k=h[w],z=m[k],T=m[k+1],A=m[k+2],R=l[w],S=e[R],y=e[R+1],b=e[R+2],M=e[R+3],L=e[R+4],E=e[R+5],F=m[S]-z+(m[y]-z)+(m[b]-z)+(m[M]-z)+(m[L]-z)+(m[E]-z),I=m[S+1]-T+(m[y+1]-T)+(m[b+1]-T)+(m[M+1]-T)+(m[L+1]-T)+(m[E+1]-T),O=m[S+2]-A+(m[y+2]-A)+(m[b+2]-A)+(m[M+2]-A)+(m[L+2]-A)+(m[E+2]-A),G=c[w];x[k]=z+(s?Math.fround(F*G):F*G),x[k+1]=T+(s?Math.fround(I*G):I*G),x[k+2]=A+(s?Math.fround(O*G):O*G)}for(let w=v;w<p;w++){const k=h[w],z=m[k],T=m[k+1],A=m[k+2];let R=0,S=0,y=0;for(let M=l[w],L=d[w];M<L;M++){const E=e[M];R+=m[E]-z,S+=m[E+1]-T,y+=m[E+2]-A}const b=c[w];x[k]=z+(s?Math.fround(R*b):R*b),x[k+1]=T+(s?Math.fround(S*b):S*b),x[k+2]=A+(s?Math.fround(y*b):y*b)}const g=m;m=x,x=g}m!==o&&o.set(m)}}const{abs:No,min:$r}=Math,Ve=(o,t,s)=>Po.smoothstep(s,o,t);function Xr(o){const{position:t,bindPoint:s}=o.attributes,n=t.count,a=o.index.array,e=new Map,i=new Int32Array(n),l=[],h=[];for(let g=0;g<n;g++){const w=s.getX(g),k=s.getY(g),z=s.getZ(g);if(k<-.189||k>.576||z<.174||z>.818)continue;const T=[w,k,z].map(A=>Math.round(A*1e5)).join();if(e.has(T))h.push(g*3,3*e.get(T));else{e.set(T,g);const A=Ve(.282,.473,z)*(1-Ve(.627,.789,z))*Ve(.006,.158,k)*(1-Ve(.452,.548,k)),R=Ve(.477,.639,z)*(1-Ve(.737,.795+.022*Ve(.028,.099,No(w)),z))*Ve(.045,.122,k)*(1-Ve(.271,.425,k)),S=Ve(.508,.64,z)*(1-Ve(.707,.751,z))*Ve(-.041,.018,k)*(1-Ve(.082,.226,k))*Ve(.058,.12,No(w)),y=Ve(.187,.242,No(w))*Ve(.412,.489,z)*(1-Ve(.535,.619,z))*Ve(-.159,-.088,k)*(1-Ve(-.032,.051,k)),b=Ve(.566,.679,z)*(1-Ve(.741,.814,z))*Ve(-.128,-.06,k)*(1-Ve(.057,.152,k));l[g]={k:g*3,mix:0,back:A,front:R,bow:S,arm:y,low:b,x:w,neighbors:new Set}}i[g]=e.get(T)}for(let g=0;g<a.length;g++){const w=a[g],k=a[g%3===2?g-2:g+1],z=i[w]||w,T=i[k]||k;z!==T&&(l[z]?.neighbors.add(T*3),l[T]?.neighbors.add(z*3))}const d=l.filter(g=>g.back+g.front+g.bow+g.low+g.arm>.006&&g.neighbors.size>=3);for(const g of d)g.ring=Int32Array.from(g.neighbors);const c=t.array,r=l.filter(({k:g,ring:w})=>w&&s.array[g+1]<.154&&s.array[g+2]>.54),f=[],p=[],v=new Ft;for(let g=0;g<n;g++){const w=s.getX(g),k=s.getY(g),z=s.getZ(g),T=No(w),A=Ve(.525,.697,z)*(1-Ve(.779,.839,z))*Ve(-.165,-.008,k)*(1-Ve(.217,.292+.16*T,k));A>1e-4&&p.push({k:3*g,weight:A,x:w})}const m=(g,w)=>Math.exp(-((g/w)**2));l.forEach(({k:g,x:w})=>{const k=s.array[g+1],z=s.array[g+2],T=Ve(.625,.744,z)*(1-Ve(.796,.879,z))*Ve(.104,.228,k)*(1-Ve(.335,.381,k));if(T<.001)return;const A=Math.hypot(w,z-.589),R=w/A,S=(z-.589)/A,y=k-.25*(.79-z)-.0055*Math.sin(28*w+17*z),b=y-.246-.019*R*R-.021*R,M=y-.156+.045*Math.sin(11*w-.09),L=Ve(.047,.154,No(w)),E=.0071*m(b-.03,.033)-.0081*m(b,.016),F=.0084*m(b+.032,.028)-.0057*m(M,.014),I=T*(.33+.13*Math.sin(39*w)+.57*L);f.push({k:g,side:R,forward:S,rise:I*E,drop:I*F})});const x=Us(c,d,!0),u=Us(c,r,!0);return(g,w)=>{const k=Ve(.051,.95,No(g.yaw)),z=Ve(.03,.32,g.pitch),T=g.sleep*g.lie,A=Ve(1.06,1.76,No(g.yaw));for(const M of d){const E=(.27+.94*Ve(-.07,.14,M.x*Math.sign(g.yaw)))*k+1.21*T+.17*g.lie+.71*g.stretch+A*.61;M.mix=.58*$r(1,M.arm*.91*g.lie+M.back*E+(M.bow+.78*M.low)*g.stretch+M.front*(.64*k+z*.54+.87*T+.66*A))}x(34);const R=w.m.elements,S=.19+.58*z+.24*T+.19*g.lie-.34*g.chin;for(const{k:M,side:L,forward:E,rise:F,drop:I}of f){const O=Po.clamp(S+L*g.yaw*.71,0,1.24)*(1-.87*Ve(.76,1.12,L*g.yaw)),G=F*(.07+.71*O)+I*(.76*O),B=G*L,P=G*E,Q=-.34*G;c[M]+=R[0]*B+R[4]*Q+R[8]*P,c[M+1]+=R[1]*B+R[5]*Q+R[9]*P,c[M+2]+=R[2]*B+R[6]*Q+R[10]*P}const y=Ve(.492,.939,g.pitch),b=Ve(.79,1.12,No(g.yaw))*Ve(.17,.47,g.pitch);if(y+b>0){const M=v.copy(w.m).invert().elements;for(const{k:L,weight:E,x:F}of p){const I=c[L],O=c[L+1],G=c[L+2],B=M[0]*I+M[4]*O+M[8]*G+M[12],P=M[1]*I+M[5]*O+M[9]*G+M[13],Q=M[2]*I+M[6]*O+M[10]*G+M[14],te=.242+2.16*B*B+.199*(Q-.8)-g.jaw*.026,V=P-te,X=.5*(V+Math.sqrt(V*V+16e-5)),W=b*Ve(.021,.115,F*Math.sign(g.yaw)),ne=E*X*Math.max(y,W)*Ve(.653,.776,Q)*(1-Ve(.143,.214,No(B)))*(1-Ve(.892,1.013,Q));c[L]-=R[4]*ne,c[L+1]-=R[5]*ne,c[L+2]-=R[6]*ne}if(y>0){for(const L of r)L.mix=.54*L.low*y;u(12)}}for(let M=0;M<h.length;M+=2){const L=h[M],E=h[M+1];c[L]=c[E],c[L+1]=c[E+1],c[L+2]=c[E+2]}}}const{max:Rn,min:Vs,exp:Jn,sqrt:Wr}=Math;function zn(o,t,s){const n=Vs(1,Rn(0,(s-o)/(t-o)));return n*n*(3-2*n)}function La(o){const{position:t,normal:s,coatSite:n,bindPoint:a}=o.attributes,e=t.array,i=s.array,l=new Float32Array(e.length),h=new Float32Array(e.length),d=[];for(let u=0;u<t.count;u++){const g=a.getY(u),w=a.getZ(u),z=(1-zn(.17,.33,g)*zn(.496,.746,w))*(1-zn(-.12,-.39,g))*(1-zn(-.395,-.494,w))*(1-zn(.291,.412,g));n.getX(u)===0&&z>.001&&d.push({k:3*u,compliance:z})}const c=new at,r=new at;let f=null,p=0,v=-10,m=0;function x(u){const g=Rn(.001,Vs(.16,u.time-p));if(p=u.time,!u.contact&&p-v>1.26){c.setScalar(0),r.setScalar(0),f=null;return}const w=u.contact?.current(),k=f?.current(),z=k&&w&&k.distanceToSquared(w)<.09&&f.rest.distanceToSquared(u.contact.rest)<.105;z?c.subVectors(w,k):c.setScalar(0),w?(f||(m=p-g),v=p,z?r.lerp(c.clone().multiplyScalar(.63/g).clampLength(0,1),1-Jn(-g*23)):r.setScalar(0)):r.multiplyScalar(Jn(-g*12)),f=u.contact;const T=1/Rn(1e-9,c.lengthSq()),R=(u.contact?.pressure??1)*(1-Jn(-17*Rn(0,p-m)));for(const{k:S,compliance:y}of d){let b=0,M=0,L=0,E=0;if(w){const O=e[S]-w.x,G=e[S+1]-w.y,B=e[S+2]-w.z,P=Vs(1,Rn(0,-(O*c.x+G*c.y+B*c.z)*T)),Q=O+c.x*P,te=G+c.y*P,V=B+c.z*P,X=(Q*Q+te*te+V*V)*33;if(X<1){const W=i[S],ne=i[S+1],ee=i[S+2],Z=1/Wr(W*W+ne*ne+ee*ee+1e-9);E=(1-X)**2*y*R*(1-.47*P);const re=-(r.x*W+r.y*ne+r.z*ee)*Z,C=(.079*X-.025+.031*re)*Z;b=E*(C*W+.031*r.x),M=E*(C*ne+.031*r.y),L=E*(C*ee+.031*r.z)}}const F=E>0?32:16,I=Jn(-g*F);for(let O=S;O<S+3;O++){const G=O===S?b:O===S+1?M:L,B=l[O]-G,P=h[O]+F*B;l[O]=G+(B+g*P)*I,h[O]=(h[O]-g*F*P)*I,e[O]+=l[O]}}}return{press:x,delta:c,pull:r}}const{min:cs,max:Ln,floor:cn,exp:Kr}=Math,_a=.003,Yt=67,Zr=Yt*Yt,Qr=.35,Xo=12,Ea=Float32Array.from({length:2*Xo+1},(o,t)=>Kr(-.5*((t-Xo)/4.72)**2));function ln(o,t,s){const n=cs(1,Ln(0,(s-o)/(t-o)));return n*n*(3-2*n)}function Jr(o){const{position:t,bindPoint:s,coatSite:n}=o.attributes,a=t.array,e=o.index.array,i=new Ft,l=new Float32Array(a.length),h=new Float32Array(t.count),d=Yt*(Yt+2*Xo),c=new Float32Array(d),r=new Float32Array(d),f=new Float32Array(d),p=new Float32Array(d),v=Yt+2*Xo,m=new Float32Array(Zr);function x(g,w,k,z,T,A,R,S,y){for(let b=A;b<=R;b++){const M=b*v;for(let L=S;L<=y;L++){const E=L*v+b+Xo;let F=0,I=0;for(let O=0;O<Ea.length;O++){const G=Ea[O],B=M+L+O;F+=g[B]*G,I+=w[B]*G}T?k[L*Yt+b]=F/Ln(.001,I):(k[E]=F,z[E]=I)}}}const u=[];for(const g of[-1,1]){const w=new Set,k=[],z=[];for(let T=0;T<e.length;T+=3){const A=e[T];if(!(s.getX(A)*g<-.012||s.getX(A)*g>.202||s.getY(A)<.345||s.getY(A)>.538||s.getZ(A)<.744))for(let R=T;R<T+3;R++)w.add(e[R]),k.push(e[R]*3)}for(const T of w){const A=g*s.getX(T),R=s.getY(T),S=n.getX(T)<0?ln(.003,.016,n.getY(T)):1,y=ln(.016,.047,A)*ln(.166,.128,A)*ln(.374,.41,R)*ln(.479,.444,R)*ln(.787,.848,s.getZ(T));y*S>0&&z.push({k:T*3,influence:y*S})}u.push({side:g,ids:Int32Array.from(w,T=>3*T),tri:Int32Array.from(k),move:z})}return g=>{const w=g.m.elements,k=i.copy(g.m).invert().elements;for(const{side:z,ids:T,tri:A,move:R}of u){for(const L of T){const E=a[L],F=a[L+1],I=a[L+2];l[L]=z*(k[0]*E+k[4]*F+k[8]*I+k[12])/_a,l[L+1]=(k[1]*E+k[5]*F+k[9]*I+k[13]-Qr)/_a,l[L+2]=k[2]*E+k[6]*F+k[10]*I+k[14]}c.fill(0),r.fill(0),h.fill(0);for(let L=0;L<A.length;L+=3){const E=A[L],F=A[L+1],I=A[L+2],O=l[E],G=l[E+1],B=l[F]-O,P=l[F+1]-G,Q=l[I]-O,te=l[I+1]-G,V=z*(B*te-Q*P);V<=0||(h[E/3]+=V,h[F/3]+=V,h[I/3]+=V)}for(const L of T){const E=l[L],F=l[L+1],I=l[L+2],O=cn(E),G=cn(F),B=E-O,P=F-G;if(O<0||G<0||O>=Yt-1||G>=Yt-1)continue;const Q=h[L/3],te=O+G*v+Xo,V=Q*(1-B),X=Q*B,W=V*(1-P),ne=X*(1-P),ee=V*P,Z=X*P;c[te]+=W*I,r[te]+=W,c[te+1]+=ne*I,r[te+1]+=ne,c[te+v]+=ee*I,r[te+v]+=ee,c[te+v+1]+=Z*I,r[te+v+1]+=Z}let S=Yt,y=0,b=Yt,M=0;for(const{k:L}of R){const E=cn(l[L]),F=cn(l[L+1]);E<0||F<0||E>=Yt-1||F>=Yt-1||(S=cs(S,E),y=Ln(y,E+1),b=cs(b,F),M=Ln(M,F+1))}x(c,r,f,p,!1,Ln(0,b-Xo),cs(Yt-1,M+Xo),S,y),x(f,p,m,null,!0,S,y,b,M);for(const{k:L,influence:E}of R){const F=l[L],I=l[L+1],O=cn(F),G=cn(I),B=F-O,P=I-G,Q=O+G*Yt;if(O<0||G<0||O>=Yt-1||G>=Yt-1)continue;const te=(m[Q]*(1-B)+m[Q+1]*B)*(1-P)+(m[Q+Yt]*(1-B)+m[Q+Yt+1]*B)*P,V=.96*E*(te-l[L+2]);a[L]+=w[8]*V,a[L+1]+=w[9]*V,a[L+2]+=w[10]*V}}}}const{abs:Fa,exp:mi,max:qn,min:Hs,sign:ec}=Math,Dt=(o,t)=>mi(-((o/t)**2));function St(o,t,s){const n=Hs(1,qn(0,(s-o)/(t-o)));return n*n*(3-2*n)}function tc(o){const t=o.face={left:0,right:0,scent:0,reach:0,lift:0};let s=-1;return function(a,e){const{motion:i,contact:l}=o,h=l?.rest,d=h?St(.601,.818,h.z)*St(.241,.311,h.y)*St(.546,.403,h.y)*(l.pressure??1):0,c=h?2*St(-.064,.064,h.x)-1:0,r=qn(i.inspect,e)*(1-o.sleep);r>.13&&s<0&&(s=o.time),r<.035&&(s=-1);const f=s<0?-2:o.time-s,p=r*(Dt(f-.179,.088)+.87*Dt(f-.477,.105)+.43*Dt(f-.974,.143)),v=o.hunt?.41+.41*o.hunt.wind+.32*o.hunt.stroke:0,m=qn(v,o.attention*.37+.58*o.alert,.69*r+.36*p),x=o.pleasure*(1-o.annoy),u=.29*St(.05,.38,o.lick)*St(.88,.52,o.lick)+.35*x+.55*o.nudge+.42*o.chin+.22*o.blink*(1-o.sleep),g=(w,k,z)=>{t[w]+=(k-t[w])*(1-mi(-z*a))};g("left",d*(1-c)*.5,d?19:9),g("right",d*(1+c)*.5,d?19:9),g("scent",p,24),g("reach",Hs(1,m)*(1-o.annoy)*(1-o.sleep),m>t.reach?16:6),g("lift",Hs(1,u),11)}}function oc(o){const{position:t,bindPoint:s,coatSite:n}=o.attributes,a=[];for(let i=0;i<s.count;i++){const l=s.getX(i),h=s.getY(i),d=s.getZ(i),c=Fa(l);if(h<.268||h>.614||d<.655)continue;const f=(n.getX(i)<0?St(.003,.022,Fa(n.getY(i))):1)*St(.655,.792,d),p=1-.94*St(.365,.44,h)*St(.178,.117,c),v=f*p*Dt(h-.397,.06)*Dt(c-.125,.056),m=f*Dt(h-.529-.05*c,.032)*Dt(c-.089,.061),x=Dt(h-.382,.013)*Dt(c-.018,.014)*St(.912,.949,d),u=f*p*St(.001,.035,c)*Dt(c-.053,.051)*Dt(h-.355-.123*c,.036)*St(.81,.916,d),g=f*Dt(h-.337,.021)*Dt(c-.05,.038)*St(.814,.913,d),w=St(.818,.924,d)*Dt(h-.351-.061*c,.032),k=w*Dt(c-.066,.033)*St(.012,.055,c),z=w*Dt(c-.048,.04)*St(.002,.028,c),T=f*p*Dt(c-.141,.063)*Dt(h-.372,.046),A=f*St(.268,.298,h)*St(.347,.317,h)*St(.809,.905,d),R=f*St(.905,.969,d)*St(.35,.376,h)*St(.434,.397,h),S=f*Dt(h-.474,.052)*Dt(c-.171,.038);v+m+x+u+g+S+k+z+T+A+R<.001||a.push({k:3*i,side:ec(l),tip:R,chin:A,corner:k,pad:z,masseter:T,cheek:v,brow:m,nose:x,muzzle:u,lip:g,temple:S})}const e=t.array;return(i,l)=>{const h=l.m.elements,d=i.face,c=i.attention??0,r=d.reach+.091*i.breath-.23*i.sleep,f=d.scent+.35*i.breath+.35*i.jaw;for(const{k:p,side:v,tip:m,chin:x,corner:u,pad:g,masseter:w,cheek:k,brow:z,nose:T,muzzle:A,lip:R,temple:S}of a){const y=v<0?d.left:d.right,b=i.blink*(.32+.53*i.pleasure+.15*(i.soften??0))+.42*y,M=d.lift+.23*b+.063*i.breath,L=qn(i.alert,c)*(.77+.23*v*i.gazeX)-.38*i.annoy-.23*i.gazeY,E=1-.74*qn(i.jaw,d.scent)-.61*r,F=.0048*M+.0068*y-9e-4*E+8e-4*v*(1-i.jaw),I=v*((-.0043*r+.004*M-.008*y)*A+.0034*i.jaw*R+(.0023*b-.014*y)*k+.00165*f*T-.0036*b*S+(.0017*E+.0028*M-.0048*y)*w+(.0016*E-.0022*r)*g),O=(.0073*M+.0061*y)*k+.0044*b*S+(.0048*L-.0055*b)*z+(.0067*M+.0023*r+.0033*y+.0026*i.jaw)*A+.0018*f*T+(.0038*M+.0022*y-.002*r)*R+F*u-.001*E*g-8e-4*m+.0047*x,G=(.0033*b+.0014*i.breath-.009*y)*k+(.009*r-.0038*M-.0032*y)*A+.0015*f*T+.0017*b*z-.0024*i.jaw*R+(.0014*E-.007*y)*w+.0012*E*g-.0035*u-.0061*m-.008*x;e[p]+=h[0]*I+h[4]*O+h[8]*G,e[p+1]+=h[1]*I+h[5]*O+h[9]*G,e[p+2]+=h[2]*I+h[6]*O+h[10]*G}}}const{PI:Un,sin:Ko,cos:gi,min:on,max:bo,abs:ls,sqrt:_n,atan2:nc,hypot:yi,exp:Uo}=Math,xi=.248,wi=.022,vi=.104,bi=(o=0)=>.202+.146*o,ks=.119,ki=o=>.00307*(1-Bt(.14,.944,o)),Tn=2*Un,sc=.061,ac=.052,ds=gi(ks),us=Ko(ks);function Bt(o,t,s){const n=bo(0,on(1,(s-o)/(t-o)));return n*n*(3-2*n)}const lo=(o,t,s)=>o+(t-o)*s,ps=.8317,ha=.0758,ms=.4715;function Ys(o,t){const s=bo(-.6,o.gazeY),n=bo(o.alert,o.attention??0),a=t<0?o.face?.left:o.face?.right,e=(o.lie??0)*(.073+.052*(1-n))*(1-(o.track??0)*.78),l=(1-n)*(1-(o.track??0))*(1-(o.walk??0))*(.073*(o.sit??0)+.119*(o.lie??0))*(1+.145*t),h=(o.lids??0)*(1-.87*n)*(1-.9*(o.track??0)),d=e+.082*(1-n)+.046*s+.025*t*o.gazeX+.132*(a??0),c=o.soften??0,r=bo(0,.39-d-(1-d)*c),f=d+on(l+h,r);return o.blink>.97?1:on(1,bo(0,f+(1-f)*o.blink*(1+.012*t)))}function Mi(o,t,s,n=0){const a=bo(0,1-o*o),e=Uo(-((o+.857)**2)*54),i=Bt(.36,.018,t)*(.47-.53*n),l=Bt(.016,.29,t)*(1-Bt(.52,.86,t)),d=(.00808+58e-5*s-t*(.00447+22e-5*s)-57e-5*i-.00161*l)*o-.0014*a+96e-5*a*o-.00263*e*(1-t)*_n(a)+48e-5*a*Ko(6.3*o+s),c=1-t*.27*ls(o)**4,r=Bt(.41,.97,o),f=(.0306+.00501*i)*a**(.661-.105*r-.158*i)*(1-.083*o-.042*o*o-.03*e+.026*s+.035*r),p=Uo(-((o+.588)**2)*19),v=(.0256+.00197*i*(1-.66*r))*a**(.499+.192*t-.036*i*(1-.77*r))*(1+.082*o-.081*o*o-.135*e-.031*s-.065*p)+48e-5*a*Ko(6.7*o+.4*s),m=-n*a*(1-t)**1.42,x=d+.0038*m-v*(1-t**1.19)*c,u=d+.0067*m+f*(1-t**1.22)*c-.00417*l*a*o;return[x,u]}function Pa(o,t,s,n,a){const{side:e,ca:i,sa:l,bx:h,by:d,bz:c,f:r,roll:f}=o,p=l>=0,v=.0388*i-ki(t),m=Mi(i,t,e,a)[p?1:0],x=Uo(-((i+.94)**2)*33),u=Bt(.015,.54,-l)*(1-.69*t),g=Uo(-(((i+.58)/.44)**2)),w=p?18e-5:25e-5*(1+Ko(8.7*i+.52*e))+u*(76e-5+57e-5*g),k=(53e-5+.00235*x+w)*(1-t),z=lo(v,h,r)-i*k*f,T=Bt(.72,1,t),A=(p?.00131:93e-5)*l*T*(1-f*f)*(1-r)**4,R=69e-5*l*x*f*f*T*(1-Bt(.84,1,t)),S=lo(m,d,r)-l*k*f+A+R,y=z*z+S*S,b=yi(z-v,S-m),M=_n(bo(1e-6,.0515**2-y))+.0034*bo(0,1-y/.0398**2)**2,L=lo(.046+6e-4*i,c,r)+.002*l*(1-r),E=p?1:.64,I=.00149+.00244*Bt(0,.0046,b)+.00112*x,O=M+I-L,G=.5*(O+_n(O*O+24e-6)),B=L+G*(1-Bt(.45,1,r)),P=Bt(-.5,.87,i),Q=.009+.0027*P+9e-4*Ko(5.7*i+e),te=Uo(-(((b-Q)/.0056)**2)),V=E*(.0034*Uo(-(((b-.0046)/.0048)**2))-.00125*te)*(p?1:.34+.36*P),X=p?(.0029+.0036*Bt(.03,.83,l))*(.38+.62*Bt(-1,-.23,i))*Ko(Un*r):.0028*Ko(Un*r),W=Bt(.02,.54,-l),ne=v*v+m*m,ee=_n(.0515**2-ne)+.0034*bo(0,1-ne/.0398**2)**2+.00149+.00112*x,Z=r*(1-.75*(1-r)**2),re=lo(ee,c,Z),C=M+.00156-re,j=re+.5*(C+_n(C*C+38e-7)),D=lo(M+I,j,Bt(0,.0036,b));let Y=lo(M+I,B,Bt(0,.015,b));Y=lo(Y,D,W)+(1-Bt(.43,.92,r))*V*.51+X+62e-5*l*T*(1-f)*Uo(-b/.009)-(.00242+.00176*x)*f*f;const ae=Uo(-(((b-.0036)/.0049)**2)),he=Uo(-(((b-.012-.003*g)/.008)**2));Y+=u*(1-f*f)*(.00197+.00154*g)*ae;const de=(.0012+.0027*g)*he*(1-Bt(.41,.86,r));Y-=u*de*Bt(91e-5,.0062,Y-M),f===1&&(Y=lo(Y,M+48e-5,T)),s[n]=e*(ha+ds*z+us*Y),s[n+1]=ms+S,s[n+2]=ps-.0018*e+ds*Y-us*z}function ic(o){const t=o.attributes.position,s=t.count,n=Array.from(t.array);let a=o.index.array;const e=[],i=[],l=[],h=new Map,d=[];for(let p=0;p<s;p++){const v=[t.getX(p),t.getY(p),t.getZ(p)].map(m=>Math.round(m*1e5)).join();h.has(v)||h.set(v,p),d[p]=h.get(v)}for(const p of[-1,1]){const v=[];for(let S=0;S<s;S++){const y=t.getX(S)*p-ha,b=t.getZ(S)-ps+.0018*p,M=ds*y-us*b,L=t.getY(S)-ms,E=us*y+ds*b,F=M/sc,I=(L-M*.111)/ac;v.push({x:M,y:L,z:E,u:F,v:I,a:(nc(I,F)+Tn)%Tn,inside:F*F+I*I<1&&t.getZ(S)>.756})}const m=[],x=new Map,u=(S,y)=>{const b=d[S],M=d[y];x.delete(M*s+b)||x.set(b*s+M,b)};for(let S=0;S<a.length;S+=3){const y=a[S],b=a[S+1],M=a[S+2];if(y>=s||b>=s||M>=s||!(v[y].inside||v[b].inside||v[M].inside)){m.push(y,b,M);continue}u(y,b),u(b,M),u(M,y)}const g=Array.from(x.values()).sort((S,y)=>v[S].a-v[y].a);if(g.length<12||new Set(g).size!==g.length)throw Error("Unexpected orbital boundary");l.push(...g);const k=Array.from({length:168},(S,y)=>Tn*y/168).filter(S=>g.every(y=>ls(S-v[y].a)>.006||S===0||S===Un));k.push(...g.map(S=>v[S].a));for(const S of[...k])S>0&&S!==Un&&!k.some(y=>ls(y-(Tn-S))<1e-8)&&k.push(Tn-S);k.sort((S,y)=>S-y);const z=4,T=21+z,A=[];for(const S of k){let y=g.findIndex(X=>v[X].a>=S);y<0&&(y=0);const b=g[(y+g.length-1)%g.length],M=g[y],L=v[b],E=v[M],F=gi(S),I=Ko(S),O=L.u*I-L.v*F,G=E.u*I-E.v*F,B=bo(0,on(1,O/(O-G))),P=lo(L.x,E.x,B),Q=lo(L.y,E.y,B),te=lo(L.z,E.z,B),V=[];for(let X=0;X<T;X++){const W=bo(0,X-z)/(T-z),ne=.44*W+.56*W*W,ee=bo(0,1-X/z),Z={side:p,ca:F,sa:I,bx:P,by:Q,bz:te,f:ne,roll:ee},re=n.length/3;Pa(Z,0,n,3*re),e.push(Z),V.push(re);const C=V[on(X,z)]*3,j=yi(n[re*3]-n[C],n[re*3+1]-n[C+1],n[re*3+2]-n[C+2]);i.push(ne-1-ee,j+1e-4)}A.push(V)}const R=(S,y,b)=>p>0?m.push(S,y,b):m.push(S,b,y);for(let S=0;S<A.length;S++){const y=A[S],b=A[(S+1)%A.length];for(let M=0;M<T-1;M++)R(y[M],y[M+1],b[M]),R(y[M+1],b[M+1],b[M])}for(let S=0;S<g.length;S++){const y=g[S],b=g[(S+1)%g.length],M=k.indexOf(v[y].a),E=(k.indexOf(v[b].a)-M+A.length)%A.length,F=T-1;for(let I=0;I<E;I++){const O=A[(M+I)%A.length],G=A[(M+I+1)%A.length];R(O[F],I<E/2?y:b,G[F]),I===Math.ceil(E/2)-1&&R(y,b,G[F])}}a=m}for(const[p,v]of Object.entries(o.attributes)){const m=v.itemSize,x=new Float32Array(n.length/3*m);x.set(p==="position"?n:v.array),o.setAttribute(p,new Kt(x,m))}o.setIndex(a),o.computeVertexNormals();let c,r;const f=[-1,0,1].map(p=>Array.from({length:17},(v,m)=>{const x=new Float32Array(e.length*3);for(let u=0;u<e.length;u++)Pa(e[u],m/16,x,3*u,p);return x}));return{start:s,paint:p=>{p.set(i,2*s);for(const v of l)p[2*v+1]=.035},pose(p,v){const m=o.attributes.position.array,x=v.m.elements;for(let u of[-1,1]){const g=Ys(p,u)*16,w=on(15,Math.floor(g)),k=g-w,z=on(1,ls(p.gazeY)),T=p.gazeY<0?0:2,A=f[1][w],R=f[1][w+1],S=f[T][w],y=f[T][w+1],b=M=>lo(lo(A[M],R[M],k),lo(S[M],y[M],k),z);for(let M=0;M<e.length;M++){if(e[M].side!==u)continue;const L=M*3,E=L+3*s,F=b(L),I=b(L+1),O=b(L+2);m[E]=x[0]*F+x[4]*I+x[8]*O+x[12],m[E+1]=x[1]*F+x[5]*I+x[9]*O+x[13],m[E+2]=x[2]*F+x[6]*I+x[10]*O+x[14]}}c??=oc(o),c(p,v),r??=Jr(o),r(v)}}}const{abs:qo,min:Cn,max:_t}=Math;function q(o,t,s){const n=_t(0,Cn(1,(s-o)/(t-o)));return n*n*(3-2*n)}const $o=(o,t,s)=>o+(t-o)*s;function rc(o){const[,t,s,n]=o.bones,a=t.pos,e=s.pos,i=n.pos.clone(),l=n.m.elements;i.x+=l[8]*.068,i.z+=l[10]*.068;function h(r,f,p,v){const m=f.x-r.x,x=f.z-r.z,u=1/_t(1e-4,m*m+x*x);return(g,w)=>{const k=g-r.x,z=w-r.z,T=_t(0,Cn(1,(k*m+z*x)*u)),A=(k-m*T)**2+(z-x*T)**2,R=_t(0,1-A/(p*p));return-.763+($o(r.y,f.y,T)+v+.763)*R}}const d=h(e,i,.172,.139);if(!o.fore)return d;const c=h(a,e,.19,.152);return(r,f)=>_t(c(r,f),d(r,f))}function Ia(o){const[t,,s]=o.bones;return q(.448,.216,t.pos.y-s.pos.y)*q(-.412,-.654,s.pos.y)}function Ca(o){return q(.187,.068,qo(o.x))*q(-.539,-.424,o.y)}function cc(o,t){const{position:s,bindPoint:n,coatSite:a}=o.attributes,e=s.array,i=[],l=[],h=[],d=[],c=[[],[]],r=[[],[]],f=[[],[]],p=[],v=[],m=[[],[]];for(let u=0;u<s.count;u++){const g=n.getX(u),w=n.getY(u),k=n.getZ(u),z=g>0?1:-1,T=3*u,A=qo(g),R=q(-.491,-.584,w)*q(.419,.542,k);R&&v.push({k:T,pad:R});const S=q(.059,-.092,w)*q(-.586,-.498,w)*q(.253,.382,k)*q(.009,.086,A);if(S){const fe=(.083-w)/.618,ce=.47-.031*q(.083,-.22,w)+.049*q(-.22,-.535,w),ze=k-ce,we=2*(.51-Math.sqrt((.5-fe)**2+.01));f[z>0?1:0].push({k:T,arm:S,u:fe,progress:fe+.234*(1-fe)**2,rounded:we,depth:ze,lateral:g-z*.138})}const y=q(.143,-.093,w)*q(-.318,-.215,w)*q(.303,.517,k)*q(.744,.601,k),b=q(.027,-.14,w)*q(-.312,-.217,w)*q(.082,.241,k)*q(.489,.394,k)*q(.124,.035,A),M=q(.142,-.011,w)*q(-.336,-.226,w)*q(-.041,.146,k)*q(.452,.318,k)*q(.004,.074,A);y+M+b>0&&p.push({k:T,side:z,z:k,keel:y,underarm:M,armpit:b,sag:q(.103,.007,A),center:q(.198,.018,A)});const L=q(-.05,.119,w)*q(.445,.334,w)*q(.096,.236,k)*q(.57,.41,k)*q(.013,.103,A);L&&c[z>0?1:0].push({k:T,blade:L,dorsal:q(.12,.324,w),offset:k-.46+.42*w});const E=q(.241,.376,k)*q(.792,.68,k)*q(.248,.115,w)*q(-.583,-.478,w);if(E){const fe=q(.083,.24,A),ce=q(-.026,-.233,w)*q(-.5,-.295,w)*q(.024,.098,A),ze=q(-.272,-.395,w)*q(-.554,-.449,w)*q(.017,.076,A),we=q(-.091,-.244,w)*q(-.432,-.277,w)*q(.431,.537,k)*q(.026,.104,A),le=q(.12,.018,qo(k-.371-.15*w))*q(.182,.031,w)*q(-.323,-.194,w)*fe,pe=q(.34,.547,k),me=q(.025,.123,A)*q(.209,.064,w)*q(-.237,-.11,w),Le=q(.507,.616,k)*q(.231,.057,w)*q(-.326,-.167,w),Me=Le*q(.107,.003,qo(A-.142-.458*w)),Pe=Le*q(.109,.005,qo(A-.202-.148*w)),je=fe*q(.454,.556,k)*q(.171,.01,w)*q(-.399,-.135,w),Ce=Le*q(.139,.018,A),ue=pe*q(.238,-.081,w)*q(-.254,-.137,w)*q(.228,.042,A),K=pe*q(.014,.11,w)*q(.243,.145,w)*q(.218,.071,A);m[z>0?1:0].push({k:T,sleeve:E,outer:fe,elbow:ce,tendon:ze,extensor:we,seam:le,bib:ue,throat:K,shoulder:me,furrow:Me,shoulderCap:Pe,outerArm:je,breast:Ce,front:pe})}const F=q(.16,-.097,w)*q(-.449,-.292,w)*q(-.472,-.306,k)*q(.663,.495,k);if(F){const fe=q(-.26,.417,k),ce=q(.008,.114,A),ze=q(.092,.032,A)*q(.088,-.092,k),we=q(.12,.201,A),le=q(-.28,-.188,w)*q(.024,-.104,w);r[z>0?1:0].push({k:T,y:w,z:k,forward:fe,center:ce,medial:ze,flank:we,belly:le,compress:F})}const I=q(-.173,.026,w)*q(.296,.135,w)*q(.36,.655,k),O=q(.193,.396,w)*q(.543,.367,w)*q(-.126,.589,k)*q(.742,.566,k),G=q(-.067,-.195,w)*q(-.272,-.213,w)*q(.029,-.139,k)*q(-.263,-.167,k);if(I+O+G>0&&d.push({k:T,tuck:I,scruff:O,groin:G}),w<-.375&&w>-.656&&k<-.27&&k>-.55){const fe=q(-.375,-.449,w)*q(-.619,-.548,w-.174*(k+.405)),ce=_t(0,Cn(1,(-.438-w)/.227)),ze=k+.466-.052*ce*ce;l.push({k:T,side:z,blend:fe,u:ce,depth:ze})}if(w<-.464||w>.325||k>.727||k<-.555)continue;const B=q(.325,.224,w)*q(-.555,-.455,k)*q(.727,.59,k)*(1-a.getX(u)),P=B*q(-.072,.147,w)*q(.149,-.266,k),Q=B*q(-.051,.133,w)*q(-.447,-.232,k)*q(.13,-.154,k),V=q(.047,.138,w)*q(-.495,-.31,k)*(.048*q(.051,.301,w)*q(.149,-.224,k)-.59*(.158*P+.055*Q)),X=q(.079,.256,w)*q(-.466,-.276,k)*q(.067,-.144,k),W=B*q(.003,.022,A)*q(.105,.071,A)*q(-.325,-.218,w)*q(-.075,-.168,w)*q(-.175,-.291,k),ne=B*q(-.299,-.435,k)*q(.134,-.06,w)*q(-.257,-.125,w),ee=B*q(-.21,-.436,k)*q(.127,-.115,w)*q(-.394,-.226,w),Z=B*q(-.297,-.103,w)*q(.199,.05,w)*q(.045,-.209,k),re=B*q(.15,-.133,k)*q(-.432,-.252,k)*q(-.235,-.046,w)*q(.239,.14,w),C=q(.045,.174,A),j=q(-.453,-.365,w)*q(.235,.031,w)*q(-.064,-.234,k)*q(.011,.082,A+q(-.19,-.279,w)*.07);if(j>0){const fe=q(-.192,-.443,w),ce=q(.037,-.21,w)*(1-fe),ze=C*q(.12,-.061,w)*q(-.419,-.248,w)*q(-.49,-.302,k)*q(-.115,-.255,k);h.push({k:T,side:z,x:g,y:w,z:k,leg:j*(1-a.getX(u)),shin:fe,knee:ce,glute:ze})}const D=B*q(.015,-.098,w)*q(-.34,-.208,w),Y=D*q(.184,.335,k),ae=q(.141,-.044,w)*q(-.193,-.105,w)*q(.354,.489,k)*q(.768,.61,k),he=q(.021,-.098,w)*q(-.319,-.184,w)*q(.22,.414,k)*q(.648,.559,k)*q(.027,.144,A),de=D*q(.186,.012,k),ie=B*q(.041,.225,w)*q(.04,-.284,k),ge=q(-.239,-.506,k),se=B*q(-.303,-.223,w)*q(.091,-.114,w)*q(-.322,-.133,k)*q(.213,.045,k)*q(.133,.202,A),U=B*q(.153,.01,w)*q(-.365,-.217,w)*q(-.56,-.329,k)*q(.143,-.024,k)*q(.01,.07,A),J=B*q(.079,-.07,w)*q(-.25,-.168,w)*q(.097,.253,k)*q(.493,.315,k)*q(.062,.147,A),oe=B*q(.114,-.066,w)*q(-.233,-.156,w)*q(.319,.492,k)*q(.741,.618,k)*q(.042,.147,A),N=B*q(.115,-.036,w)*q(-.252,-.089,w)*q(.437,.633,k);P+ee+Z+de+Y+ae+he+re+W+ne+Q+ie+se+N+U+J+oe>0&&i.push({k:T,side:z,outer:C,ridge:V,curve:X,crest:P,roll:Z,flank:de,bib:ae,hollow:he,breast:Y,seat:ee,barrel:re,medial:W,rump:ne,loin:Q,cap:ie,fold:se,apron:N,slope:ge,shelf:oe,axilla:J,waist:U,bindZ:k})}function x(u){const g=q(.14,.99,u.stretch);if(g)for(const{k:E,tuck:F,scruff:I,groin:O}of d)e[E+1]+=g*(.107*F+.091*I+.064*O),e[E+2]-=g*(.127*I-.025*F);const w=q(.014,.42,u.crouch)*q(.63,.079,u.stretch+u.lie),k=q(.435,.011,u.lie+u.stretch+u.motion.waking)*(1-w);if(u.walk>.001||k)for(let E=0;E<2;E++){const{foot:F,bones:I,side:O}=t[2*E],G=2*q(-.34,.35,F.pos.z-I[0].pos.z-.067)-1,B=q(.109,.008,F.pos.y-F.p.y),P=k*(.48+.23*O*u.motion.weight);for(const{k:Q,blade:te,dorsal:V,offset:X}of c[E]){const W=q(.16,.009,qo(X+.059*G)),ne=te*u.walk;e[Q]+=O*te*(u.walk*(.008+.012*B)+P*.018)*W,e[Q+1]+=V*(ne*((.012+.023*B)*W-.009*(1-B))+te*P*.017*W),e[Q+2]-=ne*V*G*.019}}const z=_t(u.walk,q(.23,1.22,u.motion.gait)*q(.39,.073,u.sit+u.lie+u.stretch));if(z>.001)for(let E=0;E<2;E++){const F=t[2*E].bones[1].pos,I=t[2*E+1].bones[1].pos,O=q(.896,.302,F.z-I.z),G=q(.465,.215,F.z),B=q(-.167,-.04,I.y)*q(-.412,-.212,I.z);for(const{k:P,y:Q,z:te,forward:V,center:X,medial:W,flank:ne,belly:ee,compress:Z}of r[E]){const re=z*Z*_t(W,.87*O,.94*B*(1-V),.89*G*V),C=$o(-.113,$o(I.z+.28,F.z-.439,V),1-W),j=$o(.023,$o(I.y+.199,F.y+.22,V),1-W);e[P]+=(E?1:-1)*re*X*(.029+.013*W-.012*ne+.036*V*(1-ne)),e[P+1]+=re*(Q+.025+.51*j+.043*ee*(1-ne)-e[P+1]),e[P+2]+=re*(te+C*.61-e[P+2])}}const T=q(.145,.264,t[2].bones[2].pos.x-t[0].bones[2].pos.x);if(k)for(let E=0;E<2;E++){const{bones:F,foot:I,side:O}=t[2*E],G=q(.115,.009,I.pos.y-I.p.y),B=q(.003,.033,O*(F[1].pos.x-F[2].pos.x)),P=q(.021,.125,(F[0].pos.z+F[2].pos.z)*.5-F[1].pos.z),Q=2*q(-.231,.242,I.pos.z-F[0].pos.z-.068)-1,te=q(.079,.814,u.sit),V=(1-z)*T,X=Q*z,W=O*u.motion.weight,ne=1-G;for(const{k:ee,sleeve:Z,outer:re,elbow:C,tendon:j,extensor:D,seam:Y,bib:ae,throat:he,shoulder:de,furrow:ie,shoulderCap:ge,outerArm:se,breast:U,front:J}of m[E]){const oe=Z*k;e[ee]+=O*oe*(-V*(.011+.011*B*G+.013*re)*C+.004*T*j-.026*Y-.006*re*de-(.017-.004*W)*se),e[ee+1]+=oe*(-ae*(.005+.003*te)+.014*U+de*(.021*ne+.012*Q-.011*G)),e[ee+2]+=oe*(ge*(.013+.025*X+.021*ne)-(.032-.008*ne)*ie-.021*U),e[ee+2]+=oe*(-.014*ae-.006*he+.018*j*(1-J)+.021*D*P)}}const A=_t(w,.76*q(.06,.5,u.motion.waking)),R=q(.08,.65,u.stretch);if(A||R)for(let E=0;E<2;E++){const F=t[2*E].bones,I=F[0].pos,O=F[1].pos,G=F[2].pos,B=G.x-I.x,P=G.y-I.y,Q=G.z-I.z,te=_t(.001,Math.hypot(P,Q)),V=_t(A,.398*R*q(.026,.195,Q))*q(.659,.428,te);if(V<=0)continue;const X=t[2*E].side*.068*q(.304,.09,O.z);for(const{k:W,arm:ne,u:ee,progress:Z,rounded:re,depth:C,lateral:j}of f[E]){const D=ne*V,Y=I.x+B*ee+(O.x-I.x-.5*B+X)*re+j,ae=I.z+Q*Z+(O.z-I.z-.5*Q)*re-1.19*C*P/te,he=I.y+P*Z+(O.y-I.y-.5*P)*re+1.19*C*Q/te;e[W]+=D*(Y-e[W]),e[W+1]+=D*(he-e[W+1]),e[W+2]+=D*(ae-e[W+2])}}const S=q(.298,.576,t[2].foot.pos.x-t[0].foot.pos.x),y=_t(Ca(t[0].bones[2].pos),Ca(t[2].bones[2].pos)),b=q(.012,-.149,Cn(-t[0].foot.pos.x,t[2].foot.pos.x)),M=(.26+.74*S)*(1-y)*(1-b),L=_t(b,q(.326,.118,Cn(t[0].bones[1].pos.z,t[2].bones[1].pos.z)));if(w||u.sit)for(const{k:E,side:F,z:I,keel:O,underarm:G,armpit:B,sag:P,center:Q}of p){const te=t[F>0?2:0].bones[1].pos,V=q(.55,.403,te.z)*q(.13,.89,u.sit);e[E]-=F*G*w*.007;const X=.031+(.061-.108*P)*M-(.054+.076*S-.082*y)*Q,W=.027*Q+S*(.041*Q-.021)-.036*M*(1-P);e[E+1]+=w*(.023*G+.068*B*L+X*O),e[E+2]+=w*(W*O+G*(I*_t(.31,te.z/.479)-e[E+2])),e[E+2]+=G*V*(te.z-.228-.039*k+.433*I-e[E+2])}}return u=>{x(u);const g=u.sit+u.lie,w=q(.013,.62,u.motion.waking);if(g+w<.001)return;const k=w*q(.22,.607,u.motion.reach),z=q(.14,.98,g),T=q(.15,.97,u.lie),A=T*q(.84,.998,u.sleep);if(A)for(const{k:L,pad:E}of v)e[L+1]-=.0012*A*E*q(-.69,-.62,e[L+1])*q(.158,.079,qo(e[L]));const R=q(.59,.996,g),S=R*q(.11,.88,u.sit),y=S&&[S*Ia(t[1]),S*Ia(t[3])];for(const{k:L,side:E,x:F,y:I,z:O,leg:G,shin:B,knee:P,glute:Q}of h){const[te,V,X]=t[E>0?3:1].bones,W=G*z,ne=te.pos,ee=V.pos,Z=X.pos,re=O+.3+.167*B,C=F-E*.143,j=S*P*q(-.198,-.32,O),D=j*_t(0,ee.z-Z.z-.221),Y=ne.x*(1-B-P)+ee.x*P-E*.035*j+Z.x*B+C+.009*E*Q,ae=ne.y+.662*I+.064+.051*P+.159*re,he=ne.z*(1-P-B)+ee.z*P-D+Z.z*B+re-(.084+.053*T)*P;e[L]+=W*(Y-e[L]),e[L+1]+=W*($o(ae,Z.y+.88*(I+.439),B)-e[L+1]),e[L+2]+=W*(he-e[L+2])}for(const{k:L,side:E,blend:F,u:I,depth:O}of l){const[,,G,B]=t[E>0?3:1].bones,P=G.pos,Q=B.pos,te=z*F,V=$o(P.y,Q.y,I)+O*1.08-.008,X=$o(P.z,Q.z,I);e[L+1]+=(V-e[L+1])*te,e[L+2]+=(X-e[L+2])*te}const b=t.map(rc),M=w*q(.132,.355,g)*q(.94,.651,g);for(const{k:L,side:E,outer:F,ridge:I,curve:O,crest:G,roll:B,flank:P,bib:Q,hollow:te,breast:V,seat:X,barrel:W,medial:ne,rump:ee,loin:Z,cap:re,fold:C,apron:j,slope:D,shelf:Y,axilla:ae,waist:he,bindZ:de}of i){const ie=e[L],ge=e[L+1],se=e[L+2],U=E===1?2:0,J=t[U+1].bones[1].pos,oe=q(-.082,.073,se-J.z-.56*(ge-J.y)),N=P*F*z*oe*q(.247,.082,se-J.z),fe=z&&P?_t(b[1](ie,se),b[3](ie,se)):0,ce=(T||w)&&V?_t(b[0](ie,se),b[2](ie,se)):0,ze=X*R,we=t[U+1].bones[2].pos,le=q(.045,-.079,se-we.z);e[L]+=E*(F*B*z*.031-.018*N+.027*F*ze+.023*W*F*z),e[L]+=z*ne*(E*(.049-.012*T)+.014*u.motion.settle-e[L]),e[L+1]+=.044*N+(.158*z-.031*T)*G-.02*B*R*F-ze*(.043+.223*le),e[L+1]+=S*I,e[L+2]-=S*O*.054,e[L+1]+=Z*(.055*z-.035*T)-R*ee*le*(.145-.061*T),e[L+1]+=re*(.012*z-.012*T-(.048*z+.057*T)*D),e[L+2]-=re*.024*z*(1-D);const pe=C*R*(.85+.15*u.motion.settle*E);e[L]+=E*pe*(.038+.042*T),e[L+1]-=pe*(.074+.083*T);const me=he*M;e[L+2]+=me*(de+.061-e[L+2]),e[L+1]+=me*q(-.277,-.427,de)*.43*(n.array[L+1]+t[U+1].bones[0].pos.y-e[L+1]);const{ahead:Le=0,lift:Me=0,release:Pe=0}=t[U].knead,je=_t(Me,Pe);e[L+2]+=.65*(T+je*.22)*ae*(de+.043+.114*Le-e[L+2]);const Ce=t[U^2].knead.lift||0,ue=_t(Me,Ce*(1-F));e[L+1]+=ue*.063*j+.034*Me*Y,e[L]-=.009*E*Me*Y;const K=T*j*F;e[L]-=E*K*.023,e[L+2]-=K*.024,e[L+1]-=T*(Q*(.144-.08*u.sleep-.018*F)-(.022+.019*u.sleep)*te),e[L+1]+=.044*K+.047*k*Q+.048*Le*Y;const ot=ce+.014*w+.032*K+(.048*Le+.052*Me)*Y;if(e[L+1]+=z*P*_t(0,fe+.012*T-e[L+1])+_t(T,w)*V*_t(0,ot-e[L+1]),e[L+1]-=.038*T*P*q(-.155,.02,se)*q(.255,.013,se),e[L+1]+=.072*ee*z*(1-R),e[L]+=E*.062*T*(1-T)*ne*q(-.181,-.262,n.array[L+1]),e[L+2]+=.018*N-.037*B*R-.04*ze,S&&de<.062){const _e=e[L+1]-we.y,qe=e[L+2]-we.z,Ue=E*(e[L]-we.x),We=1-a.getX(L/3),Ee=S*We*q(.062,-.128,de)*q(.052,.194,Ue),Fe=q(-.177,.187,qe),$e=Ee*q(.079,.275,_e)*q(.628,.332,_e);e[L+2]+=$e*Fe*.342*(J.z-we.z);const it=Ee*q(-.087,.115,_e)*q(.446,.124,_e);e[L]-=E*it*(.019+.061*Fe),e[L+1]-=it*(.114-.045*Fe);const Ye=y[U/2]*We*q(.021,-.154,de),ct=Ye*q(.15,.21,qo(n.array[L]))*q(-.449,-.365,de)*q(.021,.099,Ue)*q(.389,.111,_e)*q(-.062,.068,_e),ht=q(.272,.05,qe);e[L]+=E*ct*(.021-.046*q(.092,.154,Ue)),e[L+1]-=ct*(.029+.151*ht),e[L+2]+=ct*(.033-.065*ht);const Ke=Ye*q(.077,.135,Ue)*q(.132,.265,_e)*q(.547,.365,_e)*q(.193,.039,qo(e[L+2]-J.z));e[L]+=E*Ke*.023,e[L+2]+=Ke*.026}}}}const{abs:lc,min:hc,max:Vn,sqrt:Gs}=Math;function _o(o,t,s){const n=hc(1,Vn(0,(s-o)/(t-o)));return n*n*(3-2*n)}function es(o,t,s){const n=lc(o),e=.101*(_o(.143,-.051,s)*_o(-.363,-.163,s)*_o(.151,.254,n))*_o(.016,.233,t)*_o(.815,.349,t),i=_o(-.739,-.623,s)*_o(-.296,-.443,s)*_o(.262,.075,n),l=.885*Vn(0,t),h=Vn(0,.927*(s+.674)),d=.5*(l+h-Gs((l-h)*(l-h)+.018*l*h));return e-i*d*_o(.834,.387,t)}function fc(o,t){const{position:s,normal:n,bindPoint:a,coatSite:e}=o.attributes,i=s.array,l=n.array,h=[];for(let d=0;d<s.count;d++)a.getZ(d)<.298&&e.getY(d)<.417&&h.push(d);return(d,c,r)=>{const f=_o(.634,.997,d.sit);if(!f)return;const p=t.bones;let v=p[7].pos,m=v.x,x=v.y,u=v.z;for(let w=6;w>=0;w--){const{pos:k,m:z}=p[w],T=k.x-m,A=k.y-x,R=k.z-u;m=k.x,x=k.y,u=k.z;const S=A+f*(.014/18-A),y=T*T+R*R,b=Gs(Vn(0,1+(A*A-S*S)/Vn(y,1e-10)));k.set(v.x+b*T,v.y+S,v.z+b*R),z.elements[12]+=k.x-m,z.elements[13]+=k.y-x,z.elements[14]+=k.z-u,v=k}if(!c)return;const g=.001;for(let w=0;w<h.length;w++){const k=h[w],z=k*3,T=k*4,A=i[z],R=i[z+1]+.711,S=i[z+2];if(S>=.143||S<=-.739||R>=.834||R<=0)continue;const y=es(A,R,S);if(!y)continue;const b=f*(es(A+g,R,S)-y)/g,M=1+f*(es(A,R+g,S)-y)/g,L=f*(es(A,R,S+g)-y)/g;c[T+1]=i[z+1]+=f*y;const E=T+2*r;c[E+1]=b*c[E]+M*c[E+1]+L*c[E+2];const F=l[z+1]/M,I=l[z]-b*F,O=l[z+2]-L*F,G=1/Gs(I*I+F*F+O*O+1e-20);c[T+r]=l[z]=I*G,c[T+r+1]=l[z+1]=F*G,c[T+r+2]=l[z+2]=O*G}}}function dc(o,t){const{position:s,bindPoint:n,coatSite:a}=o.attributes,e=s.array,i=[[],[]],l=[],{min:h,max:d,abs:c,exp:r}=Math;function f(v,m,x){const u=h(1,d(0,(x-v)/(m-v)));return u*u*(3-2*u)}const p=(v,m)=>r(-(v*v)/(m*m));for(let v=0;v<s.count;v++){const m=n.getX(v),x=n.getY(v),u=n.getZ(v),g=c(m),w=f(-.415,-.266,u)*f(.022,-.117,u)*f(.063,.226,x);w&&l.push({k:3*v+1,drop:w*(.037*p(g-.153,.068)-.022*p(g,.117))});const k=f(.065,-.047,u)*f(.206,.078,x)*f(-.598,-.53,x)*(1-a.getX(v));if(!k)continue;const z=f(.103,.21,g),T=f(.172,.049,g),A=p(u+.038,.166)*p(x+.197,.117)*T,R=p(u+.286-.164*x,.143)*p(x+.08,.203)*z,S=p(u+.087-.062*x,.11)*p(x+.019,.205)*z,y=p(u+.179,.142)*p(x+.218,.119)*f(.025,.129,g),b=p(x+.341,.086)*f(-.455,-.284,u),M=p(x+.211,.134)*f(-.314,-.454,u)*f(.081,.14,g),L=p(x+.337,.067)*f(-.39,-.476,u),E=p(x+.427,.067)*f(-.413,-.528,u),F=p(x+.494,.066)*f(-.492,-.418,u),I=p(x+.494,.077)*(g-.143),O=1.34*m*p(m,.069)*f(.002,-.108,x)*f(-.342,-.186,x)*f(-.436,-.354,u)*f(-.116,-.229,u),G=z*p(u+.335,.152)*p(x+.196,.133)*(f(-.271,-.124,x)-.5),B=p(x+.252,.129)*p(u+.443,.082)*p(g-.113,.073)*f(.018,.079,g)*(g-.103),P=p(u+.441,.084)*p(g-.106,.091)*p(x+.214,.117)*(x+.217);i[m>0?1:0].push({k:3*v,limb:k,popliteal:P,crease:G,inward:B,inner:O,belly:A,muscle:R,fold:S,knee:y,shin:b,calf:M,tendon:L,heel:E,ankle:F,shaft:I})}return v=>{const m=f(.385,.941,v.sit),x=f(.46,.994,v.sit+v.lie),u=f(.267,.911,v.lie);if(u)for(const{k:g,drop:w}of l)e[g]-=u*w;for(let g=0;g<2;g++){const{side:w,bones:k}=t[g*2+1],[z,T,A,R]=k,S=f(.059,.246,A.pos.y-R.pos.y),y=f(.089,.004,R.pos.y-R.p.y),b=f(-.1,.219,T.pos.z-z.pos.z),M=z.pos.y-A.pos.y,L=f(.636,.43,M),E=f(.17,.497,M)*(1-x),F=f(.49,.363,M)*f(.267,.063,z.pos.z-A.pos.z)*(1-x),I=E+.54*m,O=u*.111,G=.84*L;for(const{k:B,limb:P,popliteal:Q,crease:te,inward:V,inner:X,belly:W,muscle:ne,fold:ee,knee:Z,shin:re,calf:C,tendon:j,heel:D,ankle:Y,shaft:ae}of i[g]){const he=P*E,de=P*S,ie=P*I,U=P*m*f(.095,.186,w*e[B])*f(-.61,-.443,e[B+1])*f(-.075,-.336,e[B+1])*f(-.306,-.047,e[B+2])*f(.2,-.053,e[B+2]);e[B]+=he*X+w*(.035*U+ie*(.005*(1+L)*ne-.019*ee+.009*Z)+de*(G*V+.006*C-.075*ae)),e[B+1]+=.38*P*F*Q+.018*U+he*(.027*W-.023*Z-.014*ne)+de*(.012*re+.006*D)+P*O*te,e[B+2]+=he*((.041-.015*b)*Z+.006*W-.008*re)+.072*U+de*((.015+.006*b)*D-.005*C+.018*j+(.003+.004*y)*Y)}}}}function be(o,t,s){const n=Math.max(0,Math.min(1,(s-o)/(t-o)));return n*n*(3-2*n)}const ja=o=>be(.116,.01,o.pos.y-o.p.y);function uc(o,t){const{bindPoint:s,position:n}=o.attributes,a=n.array,e=[],i=[[],[]],l=[[],[]];for(let h=0;h<s.count;h++){const d=s.getX(h),c=s.getY(h),r=s.getZ(h),f=Math.abs(d),p=be(.019,.312,r)*be(.664,.391,r)*be(.06,.315,c)*be(.47,.369,c),m=be(-.136,.217,c)*be(.436,.201,c)*be(.117,.431,r)*be(.82,.596,r)*be(.055,.221,f),x=be(.569,.724,r)*be(.846,.773,r)*be(-.101,.019,c)*be(.31,.149,c);p+m+x>.001&&e.push({k:3*h,back:p,capeSide:m,breast:x,side:d<0?-1:1});const u=be(.014,.057,f)*be(.156,.094,f)*be(.321,.444,r)*be(.618,.528,r)*be(-.097,-.213,c)*be(-.512,-.361,c),g=be(-.035,.257,r)*be(.893,.685,r)*be(.406,.173,c)*be(-.375,-.163,c);if(g||u){const S=be(-.302,-.114,c)*be(.214,.055,c),y=be(.478,.661,r)*be(.202,.008,f),b=f-.12-.206*c,M=be(.46,.633,r)*be(.124,.009,Math.abs(b))*S,L=be(.328,.545,r)*be(.085,.199,f)*S,E=be(-.105,.126,c)*be(.668,.475,r)*be(.016,.153,f),F=r+.376*c-.454,I=be(.194,.024,f),O=be(.108,.221,f)*be(.235,.456,r)*be(.683,.568,r);l[d>0?1:0].push({k:3*h,slide:u,w:g,x:d,y:c,sternum:y,groove:M,deltoid:L,blade:E,rail:F,h:S,medial:I,lateral:O})}if(c>.11||c<-.478||r<.162||r>.732)continue;const w=be(.091,.202,f),k=w*be(.064,-.118,c)*be(-.35,-.215,c)*be(.216,.392,r)*be(.674,.546,r),z=be(-.072,-.215,c)*be(-.435,-.254,c)*be(.263,.398,r)*be(.579,.469,r),T=be(.026,.089,f)*be(.166,.109,f)*be(-.101,-.188,c)*be(-.303,-.239,c)*be(.198,.303,r)*be(.405,.334,r),A=be(.026,.089,f)*be(.151,.112,f)*be(-.101,-.188,c)*be(-.303,-.239,c)*be(.198,.303,r)*be(.389,.337,r),R=be(.05,-.124,c)*be(-.3,-.19,c)*be(.338,.564,r)*be(.732,.604,r);k+z+R+T+A>0&&i[d>0?1:0].push({k:3*h,edge:k,elbow:z,outer:z*w,underarm:T,sling:A,keel:R,center:R*be(.133,.012,f)})}return h=>{const d=be(.064,.49,h.lie)*be(1,.795,h.lie),c=be(.034,.599,h.crouch)*be(.65,.058,h.lie+h.stretch),r=be(.775,.127,h.lie)*be(.453,.042,h.stretch+h.motion.waking);if(r+d+c<=0)return;const f=be(.16,.98,h.sit)*r;if(f)for(const{k:p,back:v,capeSide:m,breast:x,side:u}of e){const g=u*h.motion.seatLoad,w=.019*v+.011*m;a[p]-=u*f*m*(.016-.002*g),a[p+1]-=f*(w+.006*x+.011*m*g),a[p+2]+=f*(.038*v+.019*x+.013*m)}for(let p=0;p<2;p++){const{side:v,foot:m,bones:x}=t[2*p],u=ja(m),g=u-ja(t[2-2*p].foot),w=be(.67,.362,x[0].pos.distanceTo(x[2].pos)),k=be(.039,.127,v*(x[1].pos.x-x[2].pos.x)),z=c*(.29+.71*w);if(r){const T=x[0].pos,A=x[1].pos,R=x[2].pos,S=t[2-2*p].bones[0].pos,y=2*be(-.298,.298,.86*(T.z-S.z)+.35*(R.z-T.z)+.42*(A.z-T.z+.14))-1,b=be(-.012,.092,A.y-R.y-.16)*u,M=be(.59,.31,T.y-R.y)*be(.176,.29,T.z-A.z),L=v*g*(.035-.012*h.walk),E=be(.029,.771,h.crouch+.66*d),F=E*be(.367,.152,A.y-R.y)*be(.108,.258,R.z-A.z);for(const{k:I,slide:O,w:G,x:B,y:P,sternum:Q,groove:te,deltoid:V,blade:X,rail:W,h:ne,medial:ee,lateral:Z}of l[p]){const re=r*F*O*(be(-.205,-.381,P)-.06);a[I]-=v*.004*re,a[I+1]-=.043*re,a[I+2]+=.053*re;const C=G*r,j=M*Z,D=X*be(.163,.005,Math.abs(W-.071*y)),Y=.053*y-.012*g,ae=E*(.021+.021*b);a[I]+=C*(L*(.53+.47*ee)+v*(.018*j+D*(.018+.012*u)-.009*te-.014*V*E)),a[I+1]+=C*(-L*B*.76+D*(.035*b+.015*u)+V*(.043*y-.017*g)*(1-j)+j*.053*(2*be(-.168,.136,P)-1)+Q*(ae*ne-.013*E)),a[I+2]+=C*(Y*(.68*X+V)*(1-j)-(.056*E+.019)*Q*ne-(.026+.024*E+.013*g)*te+.021*E*V)}}for(const{k:T,edge:A,elbow:R,outer:S,underarm:y,sling:b,keel:M,center:L}of i[p]){const E=be(.39,.539,a[T+2]),F=be(.21,.94,h.sit)*r*b;a[T+2]-=F*(.038+.028*Math.abs(h.motion.seatLoad)+.016*h.motion.offerChin),a[T]-=v*.019*F,a[T]-=v*(d*(.022*A+.008*S-.013*g*M)+z*(.031*A+.007*k*S)),a[T+1]+=d*((.056+.013*(1-u))*A+.05*M-.072*L)+z*(.021*A+.011*S)+.026*M*c,a[T+2]+=d*(-.017*y+.007*L+.033*S*(1-E)-.032*E*(M+.41*A))+z*((.026*R+.018*S)*(1-E)-.016*E*A)}}}}function pc(o,t,s,n,a,e,i){const l=[],h=(z,T)=>l.push([z.pos,T]);h(t,.207),h(a,.245),h(n,.244),h(s,.241);for(const z of e)h(z.bones[1],z.fore?.093:.138),h(z.bones[2],.058),h(z.foot,.084);for(let z=4;z<i.bones.length;z+=3)h(i.bones[z],.068);const{position:d,normal:c}=o.attributes,r=d.count,f=new Kt(new Float32Array(r),1).setUsage(Bi);o.setAttribute("skyAccess",f);const p=d.array,v=c.array,m=new Map,x=o.attributes.bindPoint.array;for(let z=0;z<r;z++){const T=z*3,A=[0,1,2].map(R=>Math.floor(x[T+R]*7)).join();m.has(A)||m.set(A,[]),m.get(A).push(z)}const u=new Int32Array(r),g=new Int32Array(m.size);let w=0,k=0;for(const z of m.values())u.set(z,k),g[w++]=k+=z.length;return z=>{const T=f.array;T.fill(0);for(let A=0,R=0;A<g.length;A++){const S=g[A];let y=1/0,b=1/0,M=1/0,L=-1/0,E=-1/0,F=-1/0;for(let I=R;I<S;I++){const O=u[I]*3,G=p[O],B=p[O+1],P=p[O+2];y=Math.min(y,G),b=Math.min(b,B),M=Math.min(M,P),L=Math.max(L,G),E=Math.max(E,B),F=Math.max(F,P)}for(let I=0;I<l.length;I++){const O=l[I],{x:G,y:B,z:P}=O[0],Q=O[1],te=Q*Q,V=te*14,X=Q*.35,W=Math.max(0,y-G,G-L),ne=Math.max(0,b-B,B-E),ee=Math.max(0,M-P,P-F);if(!(W*W+ne*ne+ee*ee>=V))for(let Z=R;Z<S;Z++){const re=u[Z],C=re*3,j=G-p[C],D=B-p[C+1],Y=P-p[C+2],ae=j*j+D*D+Y*Y;if(ae>=V)continue;const he=v[C]*j+v[C+1]*D+v[C+2]*Y+X;if(he<=0)continue;const de=Math.max(ae,.66*te),ie=Math.max(0,Math.min(1,te/de)-1/14);T[re]+=ie*Math.min(1,he/Math.sqrt(de))}}R=S}for(let A=0;A<r;A++)z[A*4+3]=f.array[A]=.137+.863*Math.exp(-1.46*f.array[A]);f.needsUpdate=!0}}function Oo(o){const t=Math.max(0,1-o*o);return t*t}function mc(o){for(let t=0;t<o.length;t+=3){const s=o[t],n=Math.abs(s),a=o[t+1],e=o[t+2];if(a<.231||a>.423||e<.665||n>.202)continue;const i=Oo((n-.063)/.057)*Oo((a-.364)/.036)*Oo((e-.951)/.092),l=Oo((n-.125)/.077)*Oo((a-.336)/.085)*Oo((e-.83)/.165),h=Oo(n/.078)*Oo((a-.295)/.031)*Oo((e-.924)/.112);o[t]+=Math.sign(s)*(.004*i+.009*l+.053*n*h),o[t+1]-=.0015*i+.009*l+.0065*h,o[t+2]+=.014*i+.01*l+.0115*h}}function wo(o,t,s){const n=Math.max(0,Math.min(1,(s-o)/(t-o)));return n*n*(3-2*n)}function Da(o){let t,s,n,a;function e(i){const l=wo(.16,.97,Math.min(1,(i.lie||0)+.68*(i.sit||0)));if(l!==a){for(let h=0;h<n.length;h+=5){const d=n[h];t[d]=n[h+1]+n[h+3]*l,t[d+1]=n[h+2]+n[h+4]*l}a=l}return t}return i=>{const{age:l=5,build:h=0,maddie:d=!1}=i;if(!d&&!h&&l===5)return o;if(s?.age===l&&s.build===h&&s.maddie===d)return d?e(i):t;s={age:l,build:h,maddie:d},a=void 0;const c=d?[]:null;t??=new Float32Array(o.length);const r=wo(2.3,.5,l),f=wo(7,14,l);for(let p=0;p<o.length;p+=3){const v=o[p],m=o[p+1],x=o[p+2],u=wo(-.55,-.34,x)*wo(.715,.398,x)*wo(-.39,-.123,m)*wo(.457,.247,m),g=wo(.479,.132,Math.abs(x+.041)),w=wo(.293,.055,m),k=wo(.072,-.229,m)*g,z=(.148+.148*g)*h-.051*f+.031*r;if(t[p]=v*(1+u*z*(.76+.24*w)),t[p+1]=m+u*(.026*h*(1-w)-k*(.079*h+.036*f+.019*r)),t[p+2]=x,d&&u>0){const T=wo(.25,-.24,x),A=wo(.11,.47,x),R=u*(.75+.25*w);t[p]+=R*v*(.063+.049*T+.012*A),t[p+1]+=u*(.018*(1-w)-.027*k),c.push(p,t[p],t[p+1],v*R*(.084+.11*T+.045*A),u*(.061*(1-w)+.028*T-.012*k))}}return d?(mc(t),n=new Float32Array(c),e(i)):t}}function Gt(o,t,s){const n=Math.max(0,Math.min(1,(s-o)/(t-o)));return n*n*(3-2*n)}function gc({phase:o,u:t,rise:s,span:n,lip:a=.5,pressure:e=1,soft:i=0,transfer:l=!1}){const h=t+(o==="load"?-1:o==="land"?1:0),d=(I,O,G,B)=>Gt(I,O,h)*Gt(B,G,h),c=Gt(-.6,1.5,s),r=.72+.28*Gt(.7,3,Math.hypot(n,s)),f=l?Gt(1.2,.1,Math.abs(s)):0,p=d(-1,-.51,1.15,2),v=.06*d(-.41,-.01,.035,.218),m=e*d(.74,1.16,1.16,1.75),x=.016*e*d(1.42,1.75,1.75,2),u=d(-1,-.42,-.42,0)*r*(.72+.28*e),g=d(-.36,.025,.11,.5)*c,w=d(-.24,.2,.43,.92),k=d(.02,.31,.55,.96)*(1-c),z=d(.48,.86,1,1.42),T=d(1,1.29,1.29,1.91)*(1.1-.24*c)*r*e,A=d(1.13,1.49,1.49,2)*r*e,R=d(.21,.56,.71,1.28),S=d(0,.2,.23,.56),y=-.211*u+.032*g+(.033+.037*c)*S+.11*R+.075*k+.109*z-.16*A+.56*x,b=-.163*u+.217*g+.099*w-.132*k-.017*z-.149*T+x,M=.052*u-.035*g+.06*R+.056*T,L=Math.atan2(y-b,.946),E=-.124*u+v+.043*w+.081*m,F=.236*(y-b)**2+.041*R;return{focus:p,hipY:y,chestY:b,pitch:L,arch:M,hipZ:E+F,chestZ:E-F,gaze:-.245*g+.27*k+.18*z+.073*T+.26*(1-c)*u,headY:b-.054*u-.042*k+.078*T,headZ:E-F+.075*w+.084*k+.043*z,tail:.17-.43*g-.35*w+.42*k+.36*z+.21*T+.5*Gt(-2.2,-3.45,s)*d(.17,.51,.99,1.52),curl:.66*u+.39*g-.48*z-.62*T,pad(I,O){const G=O>0?.048:0;if(I){const te=c*Gt(.57,.31,a-.88/n),V=d(-.34+G,.04,.34+.16*c,.86+G),X=d(-.2+.4*te,.28+.24*te,.61,.952+G),W=d(-.33+G,-.045,.01+.13*te,.32+.12*te);return{y:(.229+.175*c-.064*f)*V+.043*W,z:(.328+.052*f+O*.032)*X+.05*W,roll:.55*W-.164*X}}const B=1.29+.081*i+G,P=d(.21+G,.57,.74,B);return{y:.225*d(0,.185,.48,B)+.118*P,z:-.25*S+.17*P,roll:.65*S+.31*P}}}}function yc(o){const{u:t,intensity:s}=o.defense,n=Gt(0,.12,t)*Gt(.91,.41,t)*(.45+.55*s),a=Gt(.47,.025,o.sit+o.lie+o.walk+o.stretch+o.motion.waking+o.crouch),e=Gt(0,.22,t)*Gt(.98,.48,t)*a,i=Gt(.5,.84,s),l=Gt(.09,.36,t)*Gt(.87,.47,t)*a*i,h=Gt(.03,.16,t)*Gt(.32,.16,t)*a*i,d=e*(.68+.32*s)*(1-.83*i),c=-.99*l,r=.067*d-.077*h-.045*l,f=-.078*l-.041*h,p=r-.946*Math.sin(c)-.051*d,v=f+.946*(Math.cos(c)-1)-.059*d;return{focus:n,brace:e,fold:.76*n,hipY:r,chestY:p,hipZ:f,chestZ:v,pitch:c,arch:.21*d+.06*l,hipPitch:-.24*d-.59*l,chestPitch:.24*d-1.04*l,headY:p-.113*d+.027*l+.029*n,headZ:v-.046*d-.125*l-.019*n,gaze:.12+.19*l,tail:.94-.74*l,curl:-.76,pad(m,x){if(m)return{y:p*l+(.196+.042*x)*l+.93*l*(1-l),z:v+.355*l+.059*x*l+.059*d+.041*h,roll:.42*l}}}}function xc(o){const t=o.defense;if(!t.kind)return yc(o);const{kind:s,side:n,intensity:a,flinch:e,response:i,rear:l}=t,h=Math.max(0,1-o.sit-o.lie),d=e*(.25+.75*a),c=(s==="arch"||s==="warn"?i:0)*h,f=(s==="sniff"?i:0)*(.6+.4*Math.cos(t.u*29)),p=c*(s==="arch"?1:.64),v=t.tuck||0,m=Math.min(0,-v+.061*c+.068*d),x=(l?.054:-.068)*d,u=.064*d+.036*c-.041*f,g=f*(1-2.3*v),w=x-.066*c+.078*g+.44*m;return{focus:0,gaze:0,pitch:0,tail:0,curl:0,sideStep:-n*.043*d*h,hipY:.064*p+.035*d*h,hipZ:x*.67,chestY:u,chestZ:w,arch:.135*p+.064*d*h,hipPitch:-.139*p,chestPitch:.13*p,headY:u+.035*d-.062*f+.036*c,headZ:w-.046*d+.038*g+.56*m}}function wc({u:o,side:t}){const s=(f,p)=>{const v=Math.min(1,Math.max(0,(o-f)/(p-f)));return v*v*(3-2*v)},n=(f,p,v,m)=>s(f,p)*s(m,v),a=n(0,.12,.12,.24),e=n(.69,.84,.84,1),i=n(.18,.455,.48,.77),l=n(.125,.45,.51,.72),h=n(0,.225,.72,1),d=.19*t*i,c=.196*i-.105*a-.069*e,r=.154*l-.12*a-.086*e;return{focus:h,hipY:c,chestY:r,sideStep:d,arch:.136*h,hipPitch:-.24*i,chestPitch:.27*i,pitch:c-r,headY:r-.049*i,headZ:-.076*h,gaze:.097,fold:.43*h,tail:1.35,curl:-.64,pad(f,p){const v=(f?0:.058)+(p===t?0:.033),m=n(.163+v,.414+v,.454+v,.717+v);return{x:(.173*t+.044*p)*m,y:(f?.24:.266)*m,z:(f?.045:-.05)*m,roll:(f?.42:.22)*m}}}}function vc(o,t){const{hub:s}=t.meet.press;if(!s)return;const n=t.scale,a=Math.cos(t.heading),e=Math.sin(t.heading),i=s.x/n-t.pos.x,l=s.z/n-t.pos.z,h=i*a-l*e,d=s.y/n-.727,c=i*e+l*a,r=.018/n,f=.545/n,p=f+.044+r;for(let v=0;v<o.length;v+=3){if(o[v+1]<-.411||o[v+1]>.31||o[v]*h<=0)continue;const m=o[v]-h,x=o[v+1]-d,u=o[v+2]-c,g=m*m+x*x+u*u;if(g>=p*p)continue;const w=f+.013+.029*Math.min(1,Math.max(0,.33-2.8*o[v+2])),k=w+r;if(g>=k*k)continue;const z=Math.sqrt(g),T=(w+r*r/(r+k-z)-z)/z;o[v]+=m*T,o[v+1]+=x*T,o[v+2]+=u*T}}const{sin:Ps,PI:Is,min:zi,max:bc}=Math;function Fo(o,t,s){const n=zi(1,bc(0,(s-o)/(t-o)));return n*n*(3-2*n)}function kc(o,t){const s=o*t,n=Math.floor(s),a=s-n,e=Fo(.01,.31,a)*Fo(.55,.35,a),i=Fo(.44,.55,a)*Fo(.93,.73,a),l=Fo(.54,.83,a);return{i:n,lift:e,press:i,pull:l,t:a,progress:zi(1,(n+l)/t)}}function Mc(o){const{stage:t,u:s,strokes:n,side:a}=o.litter,e=(R,S,y,b)=>Fo(R,S,s)*Fo(b,y,s),i=t==="sniff"?e(0,.31,.76,1):0,l=t==="dig"||t==="cover",{i:h,lift:d,press:c,pull:r,t:f}=kc(s,n),p=l?e(0,.11,.87,1):0,v=a*(h%2?-1:1),m=t==="squat"?e(0,.24,.78,1):0,x=t==="squat"?e(.28,.48,.54,.69):0,u=t==="shake"?e(.02,.27,.69,.98):0,g=i*Ps(s*Is*6),w=p*(.084*d-.058*r*Fo(1,.83,f)),k=.021*i+.049*p-.275*m-.02*x,z=-.343*i-.214*p-.05*c*p-.081*m-.027*u,T=Math.atan2(k-z,.946);return{focus:i+p+m+u,hipY:k,chestY:z,pitch:T,hipPitch:T-.183*m,chestPitch:T+.13*m,arch:.119*m+.031*x+.038*i+.064*p,hipZ:.105*m+.36*w,chestZ:.043*i+.071*p+w-.014*m,headY:z-.389*i-.032*g-.177*p+.065*m-.029*x,headZ:.038*i+.066*p+.75*w-.05*m,gaze:.16+.83*i+.42*p+.056*g+.068*c*p-.14*m,tail:.63+.72*m+.17*x+.16*p+.65*u,curl:.14-.91*m+.18*x+.44*i-.94*u+.13*p*Ps(f*2*Is),fold:.22*x+.11*p,pad(R,S){if(!R)return{y:0,z:(.156-.038*S)*m};if(t==="shake"&&S===a){const M=Ps(Is*s*8);return{y:u*(.159+.033*M),z:u*(.093+.066*M),roll:u*(.3-.42*M)}}if(!l||S!==v)return;const y=Fo(.1,.43,f)-r,b=r*Fo(1,.84,f);return{y:.198*d-.028*c+.049*b,z:.318*y-.132*b,roll:.62*d-.19*y+.37*b}}}}const{min:En,max:yo,sqrt:ts,sin:gs,cos:jn,abs:Dn}=Math,An=2.53;function zc(o,t,s,n){const a=o.brain.s,e=a.pos,i=o.visit?.seat,l=o.visit?.jump?.from,h=[jn(a.heading),gs(a.heading)];for(const c of n){if(c.x0-e.x>An||e.x-c.x1>An||c.z0-e.z>An||e.z-c.z1>An)continue;const r=i?.o===c?i:l?.o===c?l:null,f=(r&&(a.leap||a.elevation)?r.y:c.height??20)-(a.elevation||0);f>.08&&h.push(c.x0-e.x,c.z0-e.z,c.x1-e.x,c.z1-e.z,f,0)}function d(c,r,f){const p=c.x-e.x,v=c.z-e.z;p*p+v*v<(An+r)**2&&h.push(p,v,p,v,f,r)}a.elevation||(d(s,.54,1.35),s.cleaner&&i?.kind!=="cleaner"&&d(s.cleaner,.69,.32));for(const c of t){if(c===o||Dn(c.brain.s.elevation-a.elevation)>1.55)continue;const{pos:r,heading:f}=c.brain.s;if(Dn(r.x-e.x)>3.73||Dn(r.z-e.z)>3.73)continue;const p=.4*gs(f),v=.4*jn(f);d({x:r.x-p,z:r.z-v},.42,1.24),d({x:r.x+p,z:r.z+v},.43,1.44)}return h.length>2?h:null}function Tc(o,t,s,n){const a=o.tailBounds,e=a[0],i=a[1],l=e*t.x+i*t.z,h=e*t.z-i*t.x;let d=e*s.x+i*s.z,c=e*s.z-i*s.x,r=!1;for(let f=2;f<a.length;f+=6){const p=t.y+.727-a[f+4]-.085;if(p>.31)continue;const v=l-En(a[f+2],yo(a[f],l)),m=h-En(a[f+3],yo(a[f+1],h)),x=a[f+5]+.098,u=v*v+m*m;if(u>=(x+.31)**2||u<1e-10)continue;const g=ts(u),w=v/g,k=m/g,z=yo(0,g-x,p),T=-(d*w+c*k),A=En(z/n,ts(z/.31));if(T<=A)continue;const R=c*w-d*k,S=ts(yo(0,1-A*A)),y=(T**2-A**2)*(.82-.65*o.sit)**2,b=En(S,s.y+(S-s.y)*y/(y+R**2)),M=(R<0?-1:1)*ts(yo(0,S*S-b*b));d=-w*A-k*M,c=-k*A+w*M,s.y=b,r=!0}r&&(s.x=d*e-c*i,s.z=c*e+d*i)}const Fn=o=>En(1,yo(0,o));function Bo(o,t,s){const n=Fn((s-o)/(t-o));return n*n*(3-2*n)}function Ml(o,t,s,n,a){const e=o.brain.s,i=e.time,l=o.mood,h=e.traits;e.tailBounds=zc(o,t,s,n);const d=o.tailBeat??={at:-9,next:0,side:jn(l.phase)>0?1:-1,strength:0,alert:!1,handled:!1,interest:0,lift:0,low:0,angry:!1},c=e.deckTuck||0,r=(1-Bo(.28,.91,e.sleep))*(1-c),f=e.hunt?.wind||0,p=Bo(1.6,3.5,e.step)*e.walk,v=yo(l.tension,.82*l.grudge,o.path?.reason==="retreat"?.74:0,-(e.meet?.tail||0)*2.4),m=e.defense,x=m&&(m.kind==="arch"||m.kind==="warn"),u=m?m.intensity*(m.kind?yo((m.rear?.86:.62)*m.flinch,x?m.response:0):1):0,g=yo(e.annoy,l.irritation,.85*(e.meet?.fold||0)),w=Bo(.24,.76,v)*(1-.2*h.confidence),k=o.summonedUntil>i||o.visit?.seat?.kind==="rub"||e.meet?.rub,z=yo(e.pleasure,.85*e.purr,e.lift,e.rubLift||0),T=Fn(yo(e.attention,e.motion.inspect,o.gardenUntil>i?1:0))*(.56+.44*h.curiosity),A=yo(+!!k,.94*z,Fn((e.meet?.tail||0)*1.46)),R=r*A*(1-w)*(1-Bo(.14,.58,g))*(1-p),S=m&&!d.alert,y=!!e.contact&&e.zone==="tail";(S||y&&!d.handled&&i>d.at+.63||g>.24&&(!d.angry||i>=d.next))&&(d.at=i,d.strength=S?.23+.56*m.intensity+.2*(m.rear?1:0):yo(y?.72:0,Bo(.08,.8,g)),d.next=i+1.18+1.86*h.patience+.26*jn(l.phase+i),d.side=S&&m.side?-m.side:-d.side),d.angry=g>.17,d.alert=!!m,d.handled=y;const b=(i-d.at)*(.88+.24*h.activity),M=d.side*r*((x?.65*m.response:0)+d.strength*(Bo(0,.14,b)*Bo(.46,.19,b)-.72*Bo(.2,.46,b)*Bo(.91,.5,b))),L=(I,O,G)=>I+(O-I)*(1-Math.exp(-a*G));d.lift=L(d.lift,R,R>d.lift?6.2:3.7),d.low=L(d.low,w,4.2),d.interest=L(d.interest,T*r,5.2);const E=(e.motion.tip*(.55+.49*h.activity)+(e.strikeSide||0)*(.85*f-.53*(e.hunt?.stroke||0))+(e.meet?.flick||0))*r,F=Fn(d.interest+.4*e.alert)*(1-d.low);if(e.tailCue={high:d.lift,low:d.low,lash:M,flick:E,alarm:u,flight:p,carry:.07+.19*h.confidence+.23*F+.07*e.walk,curl:r*Fn(.61*Dn(E)+.82*Dn(M)+.37*F+.71*d.lift+.5*f),side:gs(l.phase)*(.24+.19*h.curiosity)},d.roller){const I=d.roller,O=I.x-e.pos.x,G=I.z-e.pos.z,B=jn(e.heading)/e.scale,P=gs(e.heading)/e.scale;e.tailCue.roll={x:B*O-P*G,z:B*G+P*O,vx:B*I.vx-P*I.vz,vz:B*I.vz+P*I.vx},d.roller=null}}const{min:Ac,max:Sc}=Math;function Ti(o,t){const s=o.attributes.position.count,n=o.attributes.position.array;let a=o.index.array;const e=Array.from(n),i=[];for(let d=0;d<2;d++){let p=function(m,x){const u=m*3,g=x*3;if(!t(e,u,g,d))return 0;const w=Ac(m,x)*f+Sc(m,x);if(r.has(w))return r.get(w);const k=e.length/3;r.set(w,k),i.push(m,x);for(let z=0;z<3;z++)e.push(.5*(e[u+z]+e[g+z]));return k},v=function(m,x,u,g,w){w?c.push(m,g,u,g,w,u,g,x,w):c.push(m,g,u,g,x,u)};const c=[],r=new Map,f=e.length/3;for(let m=0;m<a.length;m+=3){const x=a[m],u=a[m+1],g=a[m+2],w=p(x,u),k=p(u,g),z=p(g,x);w&&k&&z?c.push(x,w,z,w,u,k,z,k,g,w,k,z):w&&!z?v(x,u,g,w,k):k&&!w?v(u,g,x,k,z):z&&!k?v(g,x,u,z,w):c.push(x,u,g)}a=c}const l=e.length/3;function h(d,c){for(let r=0;r<i.length;r+=2){const f=c*i[r],p=c*i[r+1],v=(s+r/2)*c;for(let m=0;m<c;m++)d[v+m]=.5*(d[f+m]+d[p+m])}}for(const[d,c]of Object.entries(o.attributes)){const r=c.itemSize,f=new Float32Array(l*r);f.set(c.array),h(f,r),o.setAttribute(d,new ws(f,r))}return o.setIndex(a),d=>{const c=new Uint8Array(l);return c.set(d),h(c,1),c}}const{abs:Ho,exp:Rc,min:Ai,max:$s}=Math;function To(o,t,s){const n=Ai(1,$s(0,(s-o)/(t-o)));return n*n*(3-2*n)}const Si=o=>o-(o>0?.537:-.405);function Lc(o,t,s,n){const a=.5*(o[t+1]+o[s+1]);if(a>-.584||Si(.5*(o[t+2]+o[s+2]))<.022||Ho(o[t]-o[s])<.004&&Ho(o[t+1]-o[s+1])<.009&&Ho(o[t+2]-o[s+2])<.009)return!1;if(n){const e=Ho(.5*(o[t]+o[s]));if(a<-.707||Ho(e-(o[t+2]>0?.136:.145))>.054||Ho(o[t]-o[s])<.0048)return!1}return!0}function _c(o){const t=Ti(o,Lc),{position:s,normal:n}=o.attributes,a=[[],[],[],[]];for(let l=0;l<s.count;l++){const h=s.getX(l),d=s.getY(l),c=s.getZ(l),r=Si(c),f=c>0,p=Math.sign(h),v=To(.009,.072,r)*To(-.581,-.644,d);if(!v)continue;const m=To(.028,.094,r),x=(Ho(h)-(f?.136:.145)+.0025*m)/(.0285+.009*m),u=x-Ai(1,$s(-1,Math.round(x))),g=Rc(-36*u*u),w=(1-g)*To(2.06,1.53,Ho(x)),k=To(1.51,.68,Ho(x+.09)),z=.9-.12*x,T=To(-.661,-.617,d)*To(.102,.06,r),A=To(-.69,-.628,d),R=To(-.672,-.709,d),S={i:l,weight:v,crease:g,dome:w,top:A,bias:z,x:p*(x-.096*Math.sin(2*Math.PI*x)),y:(.003*w*z-.007*g-.009*m)*A+.003*R*g+.003*w*T,z:(.005*w*z+.011*k-.006*g)*(.34+.66*m),tilt:-p*u*g*4.4,curl:(.72+k*.28)*m,roll:m*(.5*k-.21*x)};a[(h>0?2:0)+(f?0:1)].push(S)}function e(l){const h=t(l);for(const d of a)for(const c of d)h[c.i]*=1-.47*c.crease*c.weight;return h}function i(l,h,d,c){const r=s.array,f=n.array;for(let p=0;p<4;p++){const v=h[p],m=v.foot,x=m.m.elements,u=To(.067,.002,m.pos.y-m.p.y),g=l.motion.paws[p].extend*u,w=u*(1-u)*4,k=u*(v.fore?1-l.lie*.51:1-.58*(l.sit+l.lie)),z=v.fore?l.motion.seatLoad*v.side*l.sit*u:0,T=.0022*k+.008*g-.004*(1-u)+.0024*z,A=v.fore?l.lie*To(-.17,-.62,v.side*x[8])*(1-l.sleep):0,R=.38*A*v.side,S=Math.cos(R)-1,y=Math.sin(R),{reach:b,press:M,curl:L}=v.knead;for(const E of a[p]){const F=E.i,I=F*3,O=F*4,G=E.weight,B=A*E.top*(.018*E.dome-.004*E.crease),P=G*E.x*(T+.003*A+.008*b+.004*M-.004*L),Q=G*(E.y+B-.011*(1-u)*E.curl-.006*k-.0021*z+.002*g*E.dome-.013*w*E.roll+(.013*b-.018*L)*E.curl-.006*M),te=G*(E.z-.008*(1-u)*E.curl+.005*g*E.dome+(.019*b+.009*M-.026*L)*E.curl*E.bias),V=r[I]-m.pos.x,X=r[I+2]-m.pos.z;d[O]=r[I]+=x[0]*P+x[4]*Q+x[8]*te+G*(S*V+y*X),d[O+1]=r[I+1]=$s(-.714,r[I+1]+x[1]*P+x[5]*Q+x[9]*te),d[O+2]=r[I+2]+=x[2]*P+x[6]*Q+x[10]*te+G*(S*X-y*V);const W=E.tilt*G,ne=f[I]+x[0]*W+G*(S*f[I]+y*f[I+2]),ee=f[I+1]+x[1]*W,Z=f[I+2]+x[2]*W+G*(S*f[I+2]-y*f[I]),re=1/Math.sqrt(ne*ne+ee*ee+Z*Z+1e-14);d[O+c]=f[I]=ne*re,d[O+c+1]=f[I+1]=ee*re,d[O+c+2]=f[I+2]=Z*re}}}return{toeOcclusion:e,articulate:i}}const{abs:Ct,exp:Ec,max:Fc,min:Pc,sign:Ic}=Math;function H(o,t,s){const n=Fc(0,Pc(1,(s-o)/(t-o)));return n*n*(3-2*n)}const $=(o,t)=>Ec(-((o/t)**2));function Cc(o,t,s){const n=Ct(o),a=$(n-.018,.013)*$(t-.39,.01),e=.378+.009*H(.004,.022,n),i=$(t-e,.009)*$(n,.033),l=$(t-.387-.23*n,.0064)*$(n-.02,.018),h=t-.379-.496*(n-.014)+.003*$(n-.014,.003),d=$(n-.015,.0063)*$(t-.38,.0054),c=$(h,.0019)*H(.009,.014,n)*H(.032,.021,n),r=$(n,.0019+.001*H(.35,.396,t))*$(t-.364,.028),f=$(t-.413,.019)*$(o,.041),p=$(t-.382,.013)*$(n,.014),v=$(t-.371,.007)*$(n-.014,.007),m=.976-.018*(o/.032)**2+.0042*i+.0032*l+.0013*a-.0026*r+.0059*p-.0041*v,x=H(.037,.025,n)*H(.352,.374,t)*H(.417,.397,t);return s+(m-s)*x-.0075*f-.007*d-.0039*c}function jc(o){for(let t=0;t<o.count;t++){const s=o.getX(t),n=o.getY(t),a=o.getZ(t);if(n<.22||a<.42)continue;const e=Ct(s),i=Ic(s),l=H(.076,.18,e)*H(.488,.71,a),h=$(n-.414+.21*(a-.795),.057),d=$(n-.503,.071)*$(a-.761,.126),c=$(n-.364,.068)*$(a-.728,.103),r=$(n-.328,.046)*$(a-.708,.103),f=$(n-.544,.043)*$(a-.715,.094),p=l*(.014*h+.016*d+.015*c-.003*r+.001*f),v=$(e-.075,.074)*$(n-.522-.045*e,.034)*H(.704,.84,a),m=$(e,.041)*$(n-.481,.047)*H(.787,.854,a),x=$(e,.029)*$(n-.441,.031)*H(.814,.917,a),u=$(e-.052,.033)*$(n-.366,.029)*H(.86,.923,a),g=$(n-.401+.19*(e-.082),.017)*$(e-.093,.045)*H(.784,.881,a),w=$(n-.31,.032)*H(.108,.034,e)*H(.79,.91,a),k=$(n-.333+.117*e,.008)*$(e-.045,.047)*H(.86,.916,a),z=H(.572,.726,n)*H(.084,.148,e),T=$(e-.199,.038)*H(.633,.712,n),A=$(a-.755,.083)*$(n-.58,.084)*H(.13,.18,e),R=$(e-.087,.035)*$(n-.366,.042)*H(.784,.875,a),S=$(n-.327,.08)*$(a-.763,.116)*H(.082,.193,e);let y=s+i*(.009*R-.006*S-.004*l*h+p+.003*v+(-.002+.002*i)*z-.003*A),b=n+.002*S+.004*l*h+.003*v+.006*u+.005*w+(-.008+.003*i)*z+.002*T,M=a+.004*v-.006*m-.008*x+.001*u-.006*g-.005*w-.0021*k;if(M+=.012*R-.006*u+.0028*w+.011*l*h*H(.671,.817,a)+.011*z,b>.506&&e>.083){const Qe=H(.518,.624,b)*H(.087,.155,e),ke=b-.592+.47*(e-.209)-.003*i,Oe=$(e-.214-.07*(b-.616),.014),rt=$(e-.188-.21*(b-.625),.039),mt=$(ke,.0057)-.62*$(ke+.009,.0054),Lt=H(.647,.693,M)*H(.82,.741,M),Mt=$(b-.581,.038)*H(.17,.209,e),At=e-.148-.54*(b-.599),io=$(At+.009,.013)*$(M-.747,.04);y+=i*(Qe*(.16*(e-.196)+.006*Oe-.006*io)-.004*Mt*mt),M+=Lt*H(.516,.565,b)*(.007*mt*Oe-.011*rt*$(b-.595,.036)+.007*io+.0028*Oe+.004*$(At-.025,.006)*$(b-.65,.037)),b+=.005*Qe-.009*Mt+.002*i*Oe*Qe}const L=H(.105,.193,e)*H(.53,.702,a)*H(.894,.815,a);y+=i*L*(-.012*$(n-.432,.054)+.003*$(n-.365,.048)),M-=.006*$(n-.431,.034)*$(e-.166,.047)*H(.748,.814,a);const E=H(.356,.293,n)*H(.783,.875,a);if(M-=.011*E,b+=.005*E,M-=.005*$(n-.553,.068)*H(.149,.051,e)*H(.744,.856,a),a>.914&&e<.066&&n>.32&&n<.44&&(M=Cc(y,b,M)),n<.445&&a>.766){const Qe=Math.hypot(y*1.09,M-.789),ke=.157+.016*$(n-.367,.033)-.019*$(n-.321,.021),rt=1+.85*(H(.033,.081,e)*H(.144,.102,e)*H(.79,.881,a)*H(.327,.351,n)*H(.424,.373,n))*(ke/Qe-1);y*=rt,M=.789+(M-.789)*rt;const mt=So(e),Lt=$(b-mt,.005)*H(.086,.049,e)*H(.872,.925,a),Mt=$(y,.004)*$(b-.355,.017)*H(.909,.947,a);M-=.003*Lt+.0027*Mt,M+=.002*$(e-.026,.021)*$(b-.348,.012)*H(.907,.944,a),b+=.0028*$(b-.319,.018)*H(.099,.031,e)*H(.841,.914,a)}const F=H(.813,.944,M),I=F*H(.052,.024,e)*H(.348,.384,b)*H(.451,.413,b),O=$(b-.316,.03)*H(.108,.031,e)*H(.783,.907,M),G=$(b-.36,.041)*$(e-.061,.032)*H(.806,.894,M);M+=.011*O-F*(.004+.009*H(.331,.377,b))+.004*G,y=y*(1-.099*I)+i*.004*G;const B=$(b-.273,.055)*H(.581,.708,M)*H(.911,.81,M),P=H(.751,.848,M)*H(.12,.05,e)*$(b-.299,.025);b-=.001*B+.005*P,M+=.006*P+.004*B,y+=.007*i*B*H(.038,.139,e);const Q=H(.062,.168,e)*H(.573,.748,a)*$(n-.356,.072);y-=i*.003*Q,M-=.004*Q*H(.68,.824,a);const te=$(e-.033,.026)*$(n-.366,.026)*H(.886,.932,a);if(M+=.002*te,b+=.006*$(b-.336,.026)*$(e-.073,.046)*H(.831,.921,M),M>.733&&b>.304&&b<.45){const Qe=Math.atan2(Ct(y),M-.762),ke=H(.315,.536,Qe)*H(1.59,1.235,Qe)*H(.304,.344,b)*H(.45,.4,b)*H(.737,.824,M),Oe=H(.245,1.17,Qe),rt=$(b-.368,.038),mt=.16+.022*rt-.011*H(.35,.321,b),Lt=.15+.042*H(.326,.466,b),Mt=mt*(1-Oe)+Lt*Oe+.002*$(Qe-.61,.23)*rt,At=Math.hypot(y,M-.762),io=.955*ke*(Mt/At-1);y+=io*y,M+=io*(M-.762)}const V=H(.024,.087,e)*H(.174,.118,e)*$(b-.324,.035)*H(.745,.873,M);b-=.005*V,M+=.006*V;const X=H(.792,.966,M)*H(.122,.045,e);M+=X*(.005*$(b-.305,.032)-.0038*$(b-.396,.038)),b-=.0036*$(b-.389,.038)*X,y+=i*(.006*$(b-.369,.043)*$(M-.791,.058)-.004*$(b-.495,.06)*$(M-.747,.081))*H(.088,.176,e),M+=.0055*$(b-.377,.053)*$(e-.125,.041)*H(.744,.831,M);const W=H(.672,.746,b)*H(.12,.183,e),ne=.221+.11*(b-.715);y+=i*(.303*(ne-Ct(y))-.003)*W,b+=W*(.006-.003*i+.006*$(e-.215,.024)),M-=W*(.006+.28*(M-.75));const ee=H(.21,.266,n)*H(.353,.29,b)*H(.634,.801,M)*H(.923,.844,M),Z=$(b-.269-.15*e,.04)*ee;M-=.012*Z,y-=.008*i*Z*H(.017,.144,e);const re=$(b-.311,.032)*H(.795,.881,M)*H(.139,.054,e);b-=.0035*re,M+=.0024*re,y+=i*.005*re*H(.023,.067,e);const C=$(e-.048,.036)*$(b-.36,.026)*H(.85,.928,M),j=$(e-.09,.04)*$(b-.381,.03)*H(.82,.905,M);M+=.0078*C-.0086*j,b+=.0026*C,y+=i*.003*C;const D=$(b-.405,.051)*H(.087,.184,e)*H(.625,.796,M);y+=i*.004*D;const Y=H(.789,.855,M)*H(.411,.457,b)*H(.599,.548,b),he=.887-.37*(b-.48)+.005*$(b-.463,.03)+.009*$(b-.545,.034)-.009*(e/.071)**2;M+=(he-M)*Y*H(.065,.021,e)*.78;const de=H(.127,.188,e)*H(.533,.654,M)*H(.831,.69,M),ie=$(b-.327+.15*(M-.728),.034);y+=i*de*(.005*$(b-.39,.05)-.009*ie);const ge=H(.215,.284,n)*H(.357,.302,n)*H(.658,.797,M)*H(.92,.843,M);b-=.0038*ge,M-=.003*ge*$(b-.263,.033);const se=H(.893,.954,M)*$(b-.387,.019)*$(y,.035);if(M+=.0135*se,M-=.0031*$(b-.358,.013)*H(.887,.947,M)*H(.085,.02,e),b>.513&&e>.095){const Qe=Ct(y),ke=b-.615,Oe=H(.562,.605,M)*H(.83,.747,M)*H(.513,.572,b)*H(.735,.698,b),rt=Oe*H(.109,.156,Qe)*H(.245,.224,Qe),mt=.217+.124*ke+.005*$(ke+.011,.009),Lt=b-.594+.54*(Qe-.193)-.002*i-.002*Math.sin(76*Qe),Mt=$(Lt,.0064)*H(.143,.188,Qe),At=$(Lt+.011,.0045)*H(.169,.197,Qe),io=Qe-.167-.302*ke+.006*Math.sin(71*ke+1.5*i),Do=$(io,.0067)*H(.58,.627,b)*H(.68,.639,b),rn=$(io-.66*(b-.623),.0057)*$(b-.646,.029),zs=$(Qe-.186-.15*ke,.027)*$(b-.581,.016);M+=rt*(.0091*Mt-.0042*At-.0068*zs+.0058*Do+.0039*rn),M+=Oe*H(.178,.214,Qe)*(.008*$(Qe-mt,.0068)-.004*$(Qe-mt+.009,.006)),y+=i*Oe*H(.115,.202,Qe)*(.005*H(.638,.71,b)-.004*$(Lt+.009,.011))}if(M>.784&&b>.291&&b<.441){const Qe=Math.atan2(Ct(y),M-.767),ke=H(.039,.42,Qe)*H(1.28,.71,Qe),Oe=H(.797,.878,M)*H(.291,.32,b)*H(.441,.399,b),rt=b-.362+.004*Math.sin(Qe*6.5),mt=Math.hypot((Qe-.244)/.488,rt/.034),Lt=.0028*$(mt,1.06)-.0022*$(mt-1.12,.45),Mt=.0017*$(b-.338-.019*H(.46,.76,Qe),.008),At=(Lt-Mt)*Oe*ke;y+=i*Math.sin(Qe)*At,M+=Math.cos(Qe)*At}const U=H(.107,.185,e)*H(.533,.703,M)*H(.91,.836,M),J=$(b-.368+.115*(M-.729),.082),oe=$(b-.502,.058);y+=i*U*(.008*oe-.003*J),b+=.0037*J*U;const N=H(.603,.718,M)*H(.904,.829,M)*H(.148,.066,e);b+=.0058*N*H(.539,.607,b)*$(y,.068),M+=.0045*H(.815,.888,M)*$(b-.448,.03)*$(e-.026,.034);const fe=H(.528,.636,b)*H(.07,.149,e)*H(.53,.644,M),ce=H(.63,.708,b),ze=$(b-.665,.052),we=$(b-.602,.038),le=Ct(y)-.183-.255*(b-.61),pe=$(le,.037)*$(b-.619+.19*le,.044),me=$(le-.048,.014),Le=$(le+.034,.013)*$(b-.638,.051),Me=$(b-.606+.49*le-.004*i,.008)*$(le-.005,.035),Pe=H(.541,.618,b)*H(.598,.661,M),je=(.0049-.002*i)*ce+.0097*ze*Math.tanh((e-.192)/.044);y+=i*fe*(je-.004*we-.0027*me+.0042*Le),M+=fe*(.003*ce-.009*ze*H(.192,.238,e))+Pe*(.008*Le+.011*me-.021*pe+.009*Me),b+=fe*(.002*ce+.0048*ze*H(.166,.213,e)-.0042*we),b-=fe*(.003+.005*i)*ce;const Ce=H(.617,.701,b)*H(.206,.146,e);b+=.014*Ce*fe,y-=i*.008*fe*ce*H(.192,.251,e),b+=.006*H(.511,.614,b)*$(e-.092,.054)*$(M-.692,.083);const ue=Ct(y),K=H(.83,.923,M),ot=b-So(ue),_e=$(ot-.023,.021)*H(-.001,.009,ot)*H(.394,.375,b),qe=.0024*$(ue-.041,.036)-.0053*$(ue,.017)-.0034*$(ue-.08,.035),Ue=H(.001,-.024,ot)*H(.254,.305,b)*H(.12,.035,ue);M+=K*(_e*qe-.0081*Ue),y+=i*K*_e*(.0028*$(ue-.037,.016)-.0031*$(ue-.089,.018)),b+=K*_e*.0058*$(ue-.075,.021);const We=H(.687,.787,M)*H(.952,.876,M)*$(ue-.135,.058);y+=i*.0098*We*$(b-.342,.054),M+=.009*We*$(b-.375,.069),M+=K*$(ue,.034)*(.0048*$(b-.372,.012)-.0053*$(b-.403,.015));const Ee=$(b-.554+.063*(ue-.071),.059)*H(.671,.811,M);M+=Ee*(.0042*$(ue-.077,.064)-.001*$(ue,.037)),M+=H(.753,.878,M)*H(.065,.02,ue)*(.0092*$(b-.481,.04)+.0043*$(b-.423,.022));const Fe=H(.718,.829,M)*H(.983,.913,M)*H(.143,.052,ue);b-=.004*Fe*$(b-.294,.041),M+=.006*$(b-.313,.042)*H(.763,.909,M)*H(.117,.048,ue);const $e=H(.056,.129,ue)*H(.578,.736,M),it=$(b-.339+.072*(M-.764),.052);b-=.009*it*$e,M+=.009*it*$e*H(.65,.782,M)*H(.934,.83,M);const Ye=H(.215,.289,b)*H(.369,.317,b)*H(.658,.808,M);b+=Ye*(.002+.0015*$(ue,.089)),M+=Ye*(.0025*$(M-.823,.048)-.0041*H(.85,.921,M));const Xe=H(.014,.053,ue)*H(.124,.065,ue)*H(.818,.913,M),ct=$(b-.357-.075*ue,.028)*Xe;y+=i*.005*ct,M-=.0067*ct,M-=.0046*$(b-.354,.024)*H(.896,.943,M)*H(.012,.033,ue);const ht=b-.304-.139*ue,xt=H(.7,.826,M)*H(.921,.847,M)*H(.214,.271,b),Ke=H(.331,.305,b)*H(.146,.042,ue),wt=$(M-.916,.043)*$(b-.307,.024);b+=xt*(.011*$(ht+.028,.052)+.005*$(ht-.006,.041)),M-=xt*.012*$(ht+.046,.067),b-=Ke*wt*.0039,M+=Ke*wt*.0031,y-=i*H(.09,.187,ue)*$(M-.768,.099)*$(b-.354,.058)*.011;const Ut=H(.124,.207,ue)*$(M-.682,.074),Rt=b+.28*(ue-.189)+.002*i;y-=i*Ut*(.023*$(Rt-.513,.057)+.004*$(Rt-.55,.049)),y+=i*Ut*.003*$(Rt-.576,.018);const Je=H(.112,.17,ue)*H(.612,.682,M)*H(.812,.708,M);M+=Je*(.024*$(Rt-.538,.047)+.011*$(ue-.158,.037)*$(Rt-.57,.035));const Te=H(.128,.193,ue)*H(.59,.689,M)*H(.796,.717,M);M+=Te*(.012*$(Rt-.558,.022)-.014*$(Rt-.59,.025)),b-=.009*Te*$(Rt-.558,.065)*H(.157,.217,ue);const Be=H(.569,.757,b)*H(.112,.215,ue);if(y-=i*.012*Be,b+=.009*Be,M>.907&&b>.322&&b<.435){const Qe=Ct(y)*1.106,ke=H(.91,.953,M)*H(.423,.405,b)*H(.347,.364,b),Oe=b-.3794-.32*(Qe-.014)+36e-5*i,rt=$(Qe-.015,.0053)*$(Oe,.00385),mt=$(Qe-.019,.0103),Lt=$(Oe-.005,.0037)-.52*$(Oe,.00175);M+=ke*(.0029*mt*Lt-.0056*rt+.0019*$(Oe+.0047,.0026)*$(Qe-.013,.0065)),M-=ke*.0011*$(Qe,.0017)*$(b-.376,.014);const Mt=b-So(Ct(y)),At=H(.9,.928,M)*H(.078,.03,Qe)*H(.36,.35,b);M+=At*(.0018*$(Mt-.006,.0048)-.0019*$(Mt,.003))}const lt=H(.089,.19,Ct(y))*H(.513,.693,M),vt=$(b-.379+.077*(M-.738),.069);y-=i*lt*(.014*vt+.003*$(b-.457,.04)),b+=lt*.006*$(b-.338,.046);const bt=H(.78,.904,M)*H(.031,.062,Ct(y)),gt=b-.365+.083*(Ct(y)-.065);M+=bt*(.0023*$(gt,.03)*$(Ct(y)-.062,.04)-.0024*$(gt-.038,.019)*$(Ct(y)-.081,.044)),b-=.0045*H(.328,.298,b)*H(.782,.903,M)*H(.1,.056,Ct(y));const nt=Ct(y),ut=M-.734,Ot=Math.atan2(nt,ut),yt=H(.366,.421,b),tt=H(.39,.879,Ot)*H(2.71,1.94,Ot),Pt=H(.302,.352,b)*H(.457+.048*tt,.398+.029*tt,b)*H(.049,.125,nt)*H(.561,.674,M),Ae=.192+.0032*yt-.051*H(.419,.29,b)+.0052*$(b-.367,.036)*H(.456,.421,b),Vt=.197-.029*yt-.027*H(.363,.297,b),jo=Math.hypot(nt/Ae,ut/Vt),Zt=.85*Pt*(1/Math.max(.5,jo)-1);y*=1+Zt,M+=ut*Zt;const De=b-.401-.28*(nt-.115)-.007*i,Ge=1-H(.398,.435,b)*H(.182,.146,nt),et=H(.013,.099,nt)*H(.224,.182,nt)*H(.61,.78,M)*Ge,pt=$(De,.029),Ze=$(De+.051,.032),ft=$(De+.093,.049),Ht=H(.05,.189,nt);y+=i*et*Ht*(.0046*pt-.0039*Ze-.003*ft),M+=et*(.005*pt-.004*Ze-.002*ft)*(1-.73*Ht);const Tt=H(.105,.171,nt)*H(.604,.721,M)*H(.838,.784,M),jt=b-.414+.133*(M-.774);y+=i*Tt*(.0071*$(jt,.052)-.005*$(jt-.082,.049));const eo=H(.815,.892,M)*H(.411,.436,b)*H(.547,.493,b);M+=eo*.0078*$(nt,.023)*H(.029,.014,nt);const to=H(.541,.649,b)*H(.083,.156,Ct(y)),Ro=H(.671,.736,b)*H(.105,.173,nt),xo=Ct(y)-.179-.36*(b-.619),wn=b-.586+.24*xo-.003*i,an=$(xo,.029)*$(wn-.004,.024),It=$(xo-.049,.018),Jo=$(wn,.0063)*It,uo=$(wn+.0094,.0084)*It,Gn=H(.517,.554,b)*H(.569,.674,M),$n=to*(.134+.019*i);y+=i*($n*(.689-M)+.014*to-.074*Ro*(nt-.209)+Gn*(.008*uo-.007*Jo)),M+=$n*xo+Gn*(.017*uo-.012*Jo-.012*an),b+=to*(.006+.001*i)-.016*Ro*H(.219,.135,nt)+.003*uo;const vn=$(Ct(y)-.122,.056);b-=H(.601,.682,b)*H(.06,.119,Ct(y))*(.006+.024*vn),y+=i*.01*Ro,o.setXYZ(t,y,b,M)}}function Dc(o){return Ti(o,(t,s,n)=>{const a=(t[s+1]+t[n+1])*.5;if(a<.28||a>.425&&a<.538)return!1;const e=Math.abs(t[s]+t[n])*.5,i=(t[s+2]+t[n+2])*.5,l=a>.538&&e>.104&&i>.6,h=a<.425&&e<.104&&i>.867;return(l||h)&&Math.hypot(t[s]-t[n],t[s+1]-t[n+1],t[s+2]-t[n+2])>(l?.0048:e<.047?.0014:.003)})}function Nc(o,t){const{position:s,normal:n,bindPoint:a}=o.attributes,e=a.array,i=s.count,l=o.index.array,h=new Int32Array(i),d=new Map,c=new Set,r=[],f=[];for(let C=0;C<i;C++){const j=C*3;if(o.attributes.coatSite.getX(C)<0){h[C]=j;continue}const D=Math.round(e[j]*1e5)+","+Math.round(e[j+1]*1e5)+","+Math.round(e[j+2]*1e5);d.has(D)||d.set(D,j),h[C]=d.get(D)}const p=Int32Array.from(l,C=>h[C]);for(let C=0;C<p.length;C++){const j=p[C],D=p[C%3===2?C-2:C+1],Y=Math.min(j,D)*i*3+Math.max(j,D);if(c.has(Y)||j===D)continue;c.add(Y);const ae=Math.hypot(e[j]-e[D],e[j+1]-e[D+1],e[j+2]-e[D+2]);r.push(j,D),f.push(ae*1.27+6e-4)}const v=new Int32Array(r),m=new Float32Array(f),x=new Float32Array(i*3),u=new Float32Array(i*3);for(let C=0;C<m.length;C++){const j=(m[C]-6e-4)/1.27;x[v[2*C]]+=j,x[v[2*C+1]]+=j}function g(C){u.fill(0);for(let j=0;j<v.length;j+=2){const D=v[j],Y=v[j+1],ae=C[D]-C[Y],he=C[D+1]-C[Y+1],de=C[D+2]-C[Y+2],ie=Math.sqrt(ae*ae+he*he+de*de);u[D]+=ie,u[Y]+=ie}}function w(){T.fill(0);for(let C=0;C<v.length;C+=2){const j=v[C],D=v[C+1];T[j]+=u[D],T[D]+=u[j]}}function k(C){g(C);for(let j=0;j<M.length;j++){const D=M[j];u[D]=y(.037,.285,1-u[D]/Math.max(.001,x[D]))}w();for(let j=0;j<M.length;j++){const D=M[j];u[D]=.4*u[D]+.6*T[D]/Math.max(1,A[D])}}const z=new Float32Array(i*3),T=new Float32Array(i*3),A=new Float32Array(i*3),R=new Float32Array(i),S=new Float32Array(i);for(const C of v)A[C]++;function y(C,j,D){const Y=Math.max(0,Math.min(1,(D-C)/(j-C)));return Y*Y*(3-2*Y)}for(let C=0;C<i;C++){const j=Math.abs(e[3*C]),D=e[3*C+1],Y=e[3*C+2],ae=y(-.19,-.53,D),he=y(.52,.74,Y)*y(.13,.32,D),de=y(-.485,-.566,Y-.042*y(.005,.142,D))*y(.118,.07,j),ie=y(.904,.77,Y)*y(.55,.43,D)*y(.118,.184,j),ge=y(.02,.5,Y)*y(-.41,.01,D),se=y(-.53,-.26,Y)*y(.48,.07,Y),U=y(-.29,-.01,Y)*y(.37,.09,Y),J=(.024+.021*se-.019*U-.012*ge)*(1-ae)+.005*ae,oe=y(-.343,-.463,Y)*y(-.52,-.486,Y)*y(-.292,-.104,D)*y(.176,.071,D),N=Math.exp(-(((j-.113)/.097)**2+((D+.021)/.156)**2)),fe=Math.exp(-((j/.043)**2));R[C]=oe*(.033*N-.02*fe)+((J*(1-he)+.007*ie*he)*(1-de)+.004*de)*y(-.719,-.64,D),S[C]=.91*y(.236,.111,D)*y(-.156,-.022,D)*y(-.556,-.516,Y)*y(-.399,-.483,Y)*y(.171,.091,j)*y(.001,.045,e[3*C]),R[C]*=1-y(.472,.558,D)*y(.51,.651,Y)}const b=[];for(let C=0;C<i;C++)h[C]===3*C&&b.push(C*3);const M=new Int32Array(b);function L(){for(let C=0;C<3;C++){T.fill(0);for(let j=0;j<v.length;j+=2){const D=v[j],Y=v[j+1];T[D]+=z[Y],T[D+1]+=z[Y+1],T[D+2]+=z[Y+2],T[Y]+=z[D],T[Y+1]+=z[D+1],T[Y+2]+=z[D+2]}for(let j=0;j<M.length;j++){const D=M[j],Y=A[D]*.68,ae=T[D]+Y*z[D],he=T[D+1]+Y*z[D+1],de=T[D+2]+Y*z[D+2],ie=1/Math.sqrt(ae*ae+he*he+de*de+1e-20);z[D]=ae*ie,z[D+1]=he*ie,z[D+2]=de*ie}}}const E=[],F=new Map;for(const C of M){const j=e[C+1],D=e[C+2];if(j<-.707||j>.506||D<-.738||D>.771)continue;const Y=y(-.63,-.543,j)*y(.24,.086,j),ae=Y*y(.122,.325,D)*y(.716,.632,D),he=y(.103,.184,Math.abs(e[C]))*y(-.279,-.103,j)*y(.26,.132,j)*y(-.182,-.012,D)*y(.431,.254,D),de=Y*y(.073,-.094,D)*y(-.536,-.44,D)+.106*y(-.738,-.642,D)*y(-.493,-.57,D),ie=y(.156,.264,j)*y(.506,.417,j)*y(.191,.39,D)*y(.693,.589,D),ge=y(-.063,.028,j)*y(.284,.174,j)*y(.427,.597,D)*y(.771,.709,D),se=Y*y(-.557,-.425,D)*y(.718,.624,D)*y(-.521,-.347,j),U=y(-.483,-.61,j)*y(-.707,-.657,j)*(D>.09?y(.54,.473,D):y(-.401,-.472,D));if(ae+de+ie+ge+se+U+he>0){const J=[];F.set(C,J);const oe=ae*y(-.074,-.184,j)*y(-.392,-.254,j)*y(.654,.502,D),N={k:C,ribs:he,fore:ae,rear:de,nape:ie,collar:ge,moving:se,cuff:U,elbow:oe,ring:J,mix:0};E.push(N)}}for(let C=0;C<v.length;C+=2){const j=v[C],D=v[C+1];F.get(j)?.push(D),F.get(D)?.push(j)}const I=Us(s.array,E),O=[],G=[];for(const{k:C,cuff:j}of E){const D=Math.abs(e[C]),Y=e[C+1],ae=e[C+2],he=e[C]>0?1:-1;if(ae>.09){const de=y(.291,.409,ae)*y(-.246,-.368,Y)*y(-.634,-.578,Y),ie=y(-.252,-.323,Y)*y(-.432,-.341,Y)*y(.409,.531,ae),ge=y(.103,.211,D)*y(.312,.478,ae)*y(.717,.568,ae)*y(.149,-.035,Y)*y(-.251,-.124,Y),se=y(.026,.126,D)*y(.278,.187,D)*y(.469,.626,ae)*y(.763,.693,ae),U=y(.147,-.021,Y)*y(-.234,-.104,Y),J=y(.077,.203,D),oe=y(-.17,-.256,Y),N=y(-.46,-.32,Y),fe=y(.26,.433,ae),ce=y(.237,.362,ae),ze=y(.53,.396,ae),we=y(-.034,-.152,Y),le=y(-.292,-.218,Y);(j||de||ie||ge||se*U||J*oe*N*fe||ce*ze*we*le)&&O.push({k:C,x:D,side:he,cuff:j,wrist:de,fold:ie,drape:ge,roll:se,hinge:U,crook:J,arm:oe,pit:N,tip:fe,chest:ce,back:ze,upper:we,lower:le,elbow:y(-.531,-.373,Y),lean:.057-.018*y(.522,.614,ae),reach:y(.52,.373,ae),taper:y(-.336,-.505,Y)})}else{const de=(1-o.attributes.coatSite.getX(C/3))*y(-.235,-.408,ae)*y(-.27,-.103,Y)*y(.113,-.006,Y),ie=y(-.001,-.16,ae)*y(-.56,-.461,ae)*y(.044,.175,D),ge=y(-.331,-.162,Y)*y(.077,-.042,Y),se=y(-.092,-.152,ae)*y(-.309,-.217,ae)*y(-.34,-.244,Y)*y(-.066,-.134,Y),U=y(.051,.117,D)*y(.18,.128,D)*y(-.413,-.49,ae),J=y(.006,.049,D)*y(.139,.077,D)*y(-.082,-.267,ae)*y(-.529,-.44,ae),oe=y(-.173,-.259,Y)*y(-.424,-.343,Y);(j||de||ie||se||U||J*oe)&&G.push({k:C,x:D,side:he,cuff:j,seat:de,skirt:ie,glute:ge,lap:se,hollow:U,inner:J,shin:oe,edge:y(.25,.139,D),leg:y(-.391,-.244,Y),knee:2*y(-.243,-.146,Y)-1,rim:y(-.328,-.159,ae),hip:y(-.13,-.016,Y)})}}function B(C,j){const D=y(.054,.582,j.lie+.74*j.stretch),Y=le=>y(.523,.391,le.bones[0].pos.y-le.bones[2].pos.y),ae=Math.max(y(.054,.566,j.lie+j.sit),Y(t[1]),Y(t[3])),he=y(.59,.996,j.lie+j.sit),de=y(.19,.96,j.stretch),ie=y(.3,.96,j.sleep),ge=y(.008,.956,j.walk),se=y(.24,.76,j.sit)*(1-y(.895,.998,j.sit)),U=y(.21,.78,j.crouch)*Math.max(Y(t[0]),Y(t[2])),J=ge+y(.003,.218,j.motion.bow)+.687*se+U,oe=1-y(.016,.56,j.lie+j.stretch+j.motion.waking),N=oe*y(.057,.615,j.sit),fe=D||ae||J;for(const le of E){const pe=le.fore*D+le.rear*ae+le.nape*de+le.collar*ie+le.moving*J+le.ribs*N+.58*le.cuff*he+le.elbow*oe;le.mix=fe||le.elbow?.66*Math.min(1,pe):0}if(I(16),!D&&!ae)return;const ce=y(.26,1,j.lie),ze=y(.71,.995,j.lie)*(1-y(.024,.623,j.sleep))*(1-y(.006,.47,j.knead)),we=.024*ce+.141*de*(1-de);if(we||ie)for(const le of O){const{k:pe,side:me,x:Le}=le,Me=y(-.457,-.665,C[pe+1]),Pe=le.cuff*ce;C[pe+1]-=Pe*y(-.578,-.666,C[pe+1])*.038,C[pe]+=me*Pe*(Le-.14)*.099;const je=y(-.552,-.662,C[pe+1]);C[pe+1]-=we*le.fold;const Ce=ce*le.drape,ue=me===j.motion.restSide;C[pe]+=me*Ce*(ue?.001:.022),C[pe+1]-=Ce*(ue?.015:le.lean),ue&&ze&&(C[pe+1]-=.031*ze*le.roll*le.hinge);const K=ce*le.crook*le.arm*le.pit*le.tip;C[pe]-=me*K*(ue?.006:.008),C[pe+2]+=K*.015*le.reach,C[pe+1]-=K*.012,C[pe+1]-=.013*ie*le.chest*le.back*le.upper*le.lower,C[pe+1]-=Me*(le.wrist*ce*(.033*je+.026*le.elbow)),C[pe]+=me*le.wrist*ce*(Le-.138)*.26*le.taper}for(const le of G){const{k:pe,side:me,x:Le,skirt:Me}=le;if(he||ce||ie){const je=y(-.457,-.665,C[pe+1]),Ce=le.cuff*he;C[pe+1]-=Ce*y(-.578,-.666,C[pe+1])*.045,C[pe]+=me*Ce*(Le-.14)*.099;const ue=t[me>0?3:1].bones[2].pos,K=y(.011,-.097,C[pe+2]-ue.z);C[pe+1]-=je*(le.seat*he*K*le.edge*(.078-.038*ce));const ot=y(-.268,-.548,C[pe+1])*le.leg,_e=y(.008,.074,me*(C[pe]-ue.x)),qe=y(-.82,.68,me*j.motion.settle),Ue=y(.085,.151,me*(C[pe]-ue.x));C[pe]+=(.016*ce+.009*ie)*me*le.glute*Me*_e*le.rim,C[pe+1]-=ot*he*Me*((.031+.039*qe)*ce*_e+(.021+.061*ce)*Ue);const We=y(.276,.377,me*C[pe])*y(-.469,-.636,C[pe+1]);C[pe]-=me*ce*We*Me*.021}C[pe+2]+=(.011*ie+.004*ce)*le.lap*le.knee,C[pe+2]+=ce*le.hollow*le.hip*.019;const Pe=y(.32,.85,me*j.motion.settle);C[pe]+=me*ae*(.036*(1-he)+he*(.012+.018*ce+.022*Pe))*le.shin*le.inner}}const P=32,Q=new Uint8Array(Math.ceil(m.length/P)),te=Array.from({length:i},()=>[]);for(let C=0;C<v.length;C++){const j=te[v[C]/3],D=Math.floor(C/(2*P));(!j.length||j[j.length-1]!==D)&&j.push(D)}const V=new Int32Array(i*3),X=new Int32Array(v.length);for(let C=0,j=0;C<i;C++)V[C*3]=j,X.set(te[C],j),V[C*3+1]=j+=te[C].length;function W(C){Q.fill(1);for(let j=0;j<6;j++){const D=j%2?-1:1;for(let Y=D>0?0:Q.length-1;Y>=0&&Y<Q.length;Y+=D){if(!Q[Y])continue;Q[Y]=0;const ae=Y*P,he=Math.min(m.length,ae+P);for(let de=D>0?ae:he-1;de>=ae&&de<he;de+=D){const ie=v[de*2],ge=v[de*2+1],se=C[ie]-C[ge],U=C[ie+1]-C[ge+1],J=C[ie+2]-C[ge+2],oe=se*se+U*U+J*J,N=m[de];if(oe<=N*N)continue;const fe=.49*(1-N/Math.sqrt(oe));C[ie]-=se*fe,C[ie+1]-=U*fe,C[ie+2]-=J*fe,C[ge]+=se*fe,C[ge+1]+=U*fe,C[ge+2]+=J*fe;for(let ce=V[ie],ze=V[ie+1];ce<ze;ce++)Q[X[ce]]=1;for(let ce=V[ge],ze=V[ge+1];ce<ze;ce++)Q[X[ce]]=1}}}}function ne(C){z.fill(0);for(let j=0;j<p.length;j+=3){const D=p[j],Y=p[j+1],ae=p[j+2],he=C[Y]-C[D],de=C[Y+1]-C[D+1],ie=C[Y+2]-C[D+2],ge=C[ae]-C[D],se=C[ae+1]-C[D+1],U=C[ae+2]-C[D+2],J=de*U-ie*se,oe=ie*ge-he*U,N=he*se-de*ge;z[D]+=J,z[D+1]+=oe,z[D+2]+=N,z[Y]+=J,z[Y+1]+=oe,z[Y+2]+=N,z[ae]+=J,z[ae+1]+=oe,z[ae+2]+=N}}function ee(){for(let C=0;C<M.length;C++){const j=M[C],D=z[j],Y=z[j+1],ae=z[j+2],he=1/Math.sqrt(D*D+Y*Y+ae*ae+1e-20);z[j]=D*he,z[j+1]=Y*he,z[j+2]=ae*he}}function Z(C,j){const D=y(.06,.51,j.sit+j.lie);for(let Y=0;Y<M.length;Y++){const ae=M[Y],he=R[ae/3]*(1-D*S[ae/3])*(1-.53*u[ae]*y(.208,.015,e[ae+1]));C[ae]+=z[ae]*he,C[ae+1]=Math.max(-.714,C[ae+1]+z[ae+1]*he),C[ae+2]+=z[ae+2]*he}}function re(C,j,D,Y){for(let ae=0;ae<i;ae++){const he=ae*3,de=h[ae],ie=ae*4;D[ie]=C[he]=C[de],D[ie+1]=C[he+1]=C[de+1],D[ie+2]=C[he+2]=C[de+2],D[ie+Y+3]=u[de],D[ie+Y]=j[he]=z[de],D[ie+Y+1]=j[he+1]=z[de+1],D[ie+Y+2]=j[he+2]=z[de+2]}}return function(j,D,Y,ae){const he=s.array;W(he),B(he,ae),Y(),k(he),ne(he),ee(),L(),Z(he,ae),re(he,n.array,j,D)}}function Oc(o){const t=o.attributes.position,s=o.index.array,n=new Map,a=[],e=new Map,i=[];for(let h=0;h<t.count;h++){const d=t.getX(h),c=t.getY(h),r=t.getZ(h),f=[d,c,r].map(p=>Math.round(p*1e5)).join("/");if(!n.has(f)){n.set(f,h);const p=Math.hypot((d-.109)/.042,(c-.356)/.044,(r-.912)/.057);p<1&&(e.set(h,new Set),i.push([h,.59*Math.min(1,(1-p)*3.3)]))}a.push(n.get(f))}for(let h=0;h<s.length;h+=3)for(let d=0;d<3;d++){const c=a[s[h+d]],r=a[s[h+(d+1)%3]];e.get(c)?.add(r),e.get(r)?.add(c)}for(let h=0;h<26;h++){const d=t.array.slice();for(const[c,r]of i){const f=e.get(c);for(let p=0;p<3;p++){let v=0;for(const m of f)v+=d[3*m+p];t.array[3*c+p]+=r*(v/f.size-d[3*c+p])}}}for(let h=0;h<a.length;h++)e.has(a[h])&&t.copyAt(h,t,a[h]);const l=(h,d,c)=>{let r=Math.max(0,Math.min(1,(c-h)/(d-h)));return r*r*(3-2*r)};for(let h=0;h<t.count;h++){const d=t.getX(h),c=t.getY(h),r=t.getZ(h),f=Math.abs(d);if(c<-.12&&r>-.56){const Q=r>.1,te=l(-.12,-.32,c)*l(-.632,-.544,c)*l(.016,.071,f)*l(.09,.21,Math.abs(r-.08)),V=Q?.432+.055*l(-.182,-.491,c):-.282-.177*l(-.2,-.44,c),X=d-Math.sign(d)*(Q?.138:.143),ne=l(.085,.008,Math.abs(c-(Q?-.514:-.435))),ee=l(-.28,-.42,c)*l(-.614,-.551,c),Z=l(-.213,-.294,c)*l(-.385,-.309,c),re=l(-.504,-.568,c)*l(-.654,-.582,c),C=.095+.084*ee-.047*ne-.058*Z+.076*re,D=l(.012,-.05,r-V)*(Q?.007*Z-.004*ee:.014*ne-.009*ee),Y=l(.016,-.052,r-V)*re;t.setXYZ(h,d-C*X*te,c+.004*Y,r-((C-.015)*(r-V)+D)*te+.005*Y)}if(r<.495||c<.17)continue;const p=l(.495,.702,r)*l(.17,.295,c),v=l(.445,.31,c)*l(.028,.139,f),m=l(.894,.948,r)*l(.31,.373,c)*l(.53,.404,c),x=l(.51,.588,c)*l(.657,.577,c)*l(.163,.05,f)*l(.65,.81,r),u=l(.53,.687,c)*l(.07,.14,f),g=l(.351,.281,c)*l(.734,.894,r),w=l(.285,.411,c)*l(.475,.41,c)*l(.121,.192,f),k=l(.861,.918,r)*l(.46,.33,c),z=l(.092,.191,f)*l(.434,.324,c),T=l(.808,.921,r)*l(.106,.019,f)*l(.504,.413,c)*l(.338,.399,c),A=l(.424,.346,c)*l(.728,.903,r),R=f-.174-.21*(c-.611),S=.717+.605*(c-.615)-.41*R,b=l(-.044,-.001,r-S)*l(.091,.039,r-S)*l(.531,.59,c)*l(.717,.668,c)*l(.106,.157,f),M=Math.exp(-((R/.046)**2)),L=Math.exp(-(((R-.045+.12*(c-.613))/.012)**2)),E=c-.594+.24*R,F=Math.exp(-((E/.011)**2))+.6*Math.exp(-(((E-.03-.55*R)/.009)**2)),I=Math.exp(-(((R+.03-.16*(c-.61))/.009)**2)),O=Math.exp(-(((R-.005)/.026)**2+((E-.014)/.012)**2)),G=l(.071,.036,f)*l(.894,.929,r)*Math.exp(-(((c-.331+.118*f)/.005)**2)),B=Math.exp(-(((f-.046)/.035)**2+((c-.356-.17*f)/.022)**2))*l(.88,.924,r),P=b*(-.021*M+.015*L+.012*F+.015*I-.009*O)+.006*B-.0048*G;t.setXYZ(h,d*(1+p*(-.077*v-.091*z+.025*w+.034*u-.145*m)),c+.009*g+.017*u+.003*x+.004*m+.003*A,r+.007*m+.013*k-.001*g+.012*x-.012*u+.005*T+P)}jc(t),Gr(o)}const ve=(o=0,t=0,s=0)=>new at(o,t,s),{sin:ye,cos:Ne,PI:Xt,abs:Re,max:xe,min:Ie,exp:qt,sqrt:Nn,hypot:ho}=Math,nn=Xt*2,zt=o=>xe(0,Ie(1,o)),Se=(o,t,s)=>o+(t-o)*s;function _(o,t,s){let n=zt((s-o)/(t-o));return n*n*(3-2*n)}const Ri=-.711,Na=ve(1),Ao=(o,t)=>o.applyAxisAngle(ve(0,1),t),go=(o=0,t=0,s=0)=>new Hn().setFromEuler(new Ui(o,t,s,"YXZ")),yn=(o,t,s)=>o.clone().lerp(t,s),Bc=(o,t)=>new Hn().setFromUnitVectors(o.clone().normalize(),t.clone().normalize()),un=.113,po=18;function Vo(o){const t=new Ft,s=o.clone();return{p:o,m:t,pos:s,set(n,a=go(),e=ve(1,1,1)){s.copy(n),t.compose(n,a,e);const i=t.elements;for(let l=0;l<3;l++)i[l+12]-=i[l]*o.x+i[l+4]*o.y+i[l+8]*o.z},link(n,a,e){const i=e.p.clone().sub(o),l=a.clone().sub(n),h=Bc(i,l);this.set(n,h);const d=i.clone().normalize(),c=l.length()/i.length()-1,r=d.clone().applyQuaternion(h).multiplyScalar(c),f=new Ft().set(r.x*d.x,r.x*d.y,r.x*d.z,-r.x*d.dot(o),r.y*d.x,r.y*d.y,r.y*d.z,-r.y*d.dot(o),r.z*d.x,r.z*d.y,r.z*d.z,-r.z*d.dot(o),0,0,0,0);for(let p=0;p<16;p++)t.elements[p]+=f.elements[p]}}}function Oa(o,{x:t,weight:s}){const n=(t-o.pos.x)*s;o.pos.x+=n,o.m.elements[12]+=n}function qc(o,t,s,n,a,e){const d=.587/o.lounge,c=Ne(o.lounge),r=ye(o.lounge),f={c,s:r,dx:d*(1-c)+-.206*r,dz:.381-d*r- -.206*c},p={};function v(g){if(g<=-.206)return f;const w=(.381-g)/d;return p.c=Ne(w),p.s=ye(w),p.dx=d*(1-p.c)+g*p.s,p.dz=.381-d*p.s-g*p.c,p}const m=o.lounge*(.017+.023*o.tuckIn),x=(g,w)=>o.unweight*_(-.361,-.105,g)*_(.241,.067,g)*_(-.319,-.604,w)-m*_(-.458,-.165,g)*_(.372,.078,g)*_(-.561,-.074,w);function u(g){for(const R of t){const S=R.pos,y=R.m.elements,b=s.bones.includes(R)?-.206-1:S.z;if(b>=.381)continue;const{c:M,s:L,dx:E,dz:F}=v(b),I=x(b,S.y);S.set(M*S.x-L*S.z+E,S.y+I,L*S.x+M*S.z+F);for(let O=0;O<16;O+=4){const G=y[O],B=y[O+2];y[O]=G*M-B*L,y[O+2]=G*L+B*M}y[12]+=E,y[13]+=I,y[14]+=F}if(!g)return;const{position:w,normal:k,coatSite:z}=n.attributes,T=w.array,A=k.array;for(let R=0;R<w.count;R++){const S=R*3,y=R*4,b=T[S],M=T[S+2],L=z.array[R*2]>0?-.206-1:M;if(L>=.381)continue;const{c:E,s:F,dx:I,dz:O}=v(L);a[y]=T[S]=E*b-F*M+I,a[y+1]=T[S+1]+=x(L,T[S+1]),a[y+2]=T[S+2]=F*b+E*M+O;const G=1-b/d*_(-.206,-.206+.117,L)*_(.381,.381-.117,L),B=A[S],P=A[S+2]/G,Q=y+2*e;a[Q+3]=1-G,a[y+e]=A[S]=E*B-F*P,a[y+e+2]=A[S+2]=F*B+E*P;const te=a[Q],V=a[Q+2]*G;a[Q]=E*te-F*V,a[Q+2]=F*te+E*V}}return{pelvis:f,apply:u}}function Ba(o){const t=new Qa([[-.427,.183],[-.552,.116],[-.584,-.018],[-.616,-.132],[-.686,-.257],[-.803,-.317],[-.877,-.306],[-.934,-.269]].map(([m,x])=>ve(0,x,m))),s=o??Array.from({length:po+1},(m,x)=>Vo(t.getPointAt(x/po))),n=s.map((m,x)=>t.getTangentAt(x/po)),a=()=>({value:0,velocity:0}),e=s.map(()=>({bend:a(),turn:a(),wrap:a()}));function i(m,x,u,g){f&&(m.value=x,m.velocity=0);const w=m.value-x,k=m.velocity+u*w,z=qt(-u*g);return m.value=x+(w+k*g)*z,m.velocity=(m.velocity-k*u*g)*z,m.value}function l(m,x,u,g,w){let k=1/0,z=0;for(let A=0;A<po;A++){const R=s[A].p,S=s[A+1].p,y=S.clone().sub(R),b=zt(m.clone().sub(R).dot(y)/y.lengthSq()),M=yn(R,S,b),L=m.distanceToSquared(M);L<k&&(z=A+b,k=L)}g[2*w]=u,g[2*w+1]=z/po;const T=Ie(po-1,Math.floor(z));return x(s[T],u*(1-z+T)),x(s[T+1],u*(z-T)),yn(n[T],n[T+1],z-T)}const h=a(),d=a(),c=a();let r=0,f=!0,p=-1;function v(m,x,u,g,w,k){k&&(f=!0,p=-1);const{sit:z,lie:T,sleep:A,walk:R,alert:S,pleasure:y,annoy:b,lift:M,yawRate:L}=x,E=x.defense?.kind==="warn"?x.defense:null,F=E?.response||0,I=E?.rear?(.68+.32*_(.52,2.1,Re(E.turn)))*(1-F)*_(0,.12,E.u)*_(1,.83,E.u):0,O=x.tailCue,G=O?O.flick:x.tailFlick,B=O?.18:1;r+=u*(1.55+1.45*R+1.9*b);const P=zt(z+T),Q=y*.32+M*.38,te=(x.meet?.tail||0)+(x.rubLift||0),V=(O?O.carry+.22*Q-.32*O.low-.17*b:.26+R*.073+Q+S*.087)-.39*x.crouch+.11*x.motion.arch+.214*x.motion.carry+(O&&te>0?.17:1)*te,X=Se(zt(V),.427,x.motion.raise)*(1-P),W=_(.08,.814,x.crouch),ne=3.345+.159*Ne(.71*r),ee=x.hunt?x.hunt.wind+.26*x.hunt.load-.38*x.hunt.stroke:0,Z=xe(-1.87,Ie(1.87,L)),re=i(h,Z,10.31,u),C=Re(re)*.53,j=x.toy&&x.hunt,D=j?j.kind?x.strikeSide:Math.sign(j.line||0):0,Y=i(d,-(D||0)*(.38+.48*zt(ee)),4.94,u),ae=i(c,(O?O.curl:_(.078,.74,Re(G))*(1-A))*P,16,u),he=x.time-p,de=he<.423?_(0,.098,he)*_(.423,.173,he):0,ie=z>.72?7:de||O?.roll?9:po+1,ge=nn*(x.motion.cycle-.28);let se=s[0].p.clone().applyMatrix4(m.m);const U=ve(1),J=ve();for(let oe=0;oe<=po;oe++){const N=oe/po,fe=e[oe],ce=_(.6-.14*x.motion.raise,1,N),ze=1/(.022+.413*N*N*(1+.27*x.motion.waking)),we=Se(P,i(fe.wrap,P,ze,u),.86),le=xe(0,we-P),pe=1-we,me=_(.015,.221,P-we)*_(.411,.908,N),Le=B*(.14*ye(.93*r-N*3.7)+.071*Ne(.47*r-N*4.5)),Me=.16*Ne(6.77*N+.35)-.113+.36*_(.73,1,N),Pe=-.32+X*1.98+(.56-X*.8)*Ne(5*N)-ce*(.24+X*1.34)+(1-_(.37,.83,X))*Me+Le*N+.27*R*(1-.74*ce),je=.68+.061*x.crouch+.076*ye(.86*r-1.7*N),Ce=.022+.245*R+.57*X-je*ye(ne*N)+.133*ce+.45*Le*N,ue=(.157*z-.365)*(1-_(.158,.424,N))-.154+.11*ce-.46*z*(1-_(.045,.285,N));let K=Se(Se(Pe,Ce,W),ue,we)+B*(.1+.14*b)*ye(r-N*4)*N*(1-.8*P);K-=(1.27-.37*x.motion.waking)*le*(.46+ye(Xt*N));const ot=(O?O.side:.21)+x.motion.carry+B*.63*ye(r*.65-N*2)*(.32+N*.61);let _e=Se(ot*(1-.42*W)*(1-.47*C),.098+_(.035,.537+.023*z,N)*3.161+.312*ce+.12*x.motion.settle*_(.45,.89,N)+.105*ce*Ne(.739*r)*(1-A),we);if(g&&(_e-=x.motion.lounge*_(.095,.755,N)*(.4+.42*ce)),_e+=x.motion.shimmy*.29*(1-N),_e+=B*(.17*ye(r*1.3-N*3)*N*(1-.95*P)+ce*.22*ye(r*2-N*5)*(1-A)*(1-.68*P)),K+=B*(ce*.12*ye(r*1.8)*(1-A)+b*.25*ye(r*3-5*N)),O){const Je=O.high*pe*(1-W),Te=1.105+.71*_(.06,.61,N)+1.14*_(.575,.98,N);K=Se(K,Te,Je),_e+=Je*(.32*O.side+(O.side<0?-1:1)*.94*_(.23,.85,N));const Be=O.low*pe*(1-O.flight);K=Se(K,-.31-.65*ye(Xt*N)+.49*ce,Be),_e=Se(_e,(O.side<0?-1:1)*(.27+1.67*_(.18,.97,N)),Be),K=Se(K,.12-.17*ye(Xt*N)+.33*ce,pe*O.flight),_e*=1-.65*O.flight,_e+=pe*G*_(.42,.96,N),K+=pe*(.78*O.curl*(1-.82*Je)+.21*G)*_(.48,.99,N),_e-=we*_(.38,.85,N)*(.84*ae+.26*Re(G))}else _e+=ce*G*(1-.8*A),K+=ce*.26*G;_e-=.13*le*ye(Xt*N);const qe=Ne(ge+.69-.92*N),Ue=pe*R*(1-.76*W);_e+=pe*N*(.217+.287*N)*(Z*.63+re*.37)*(1-.51*W)-.137*Ue*qe,_e+=pe*W*Y*(.11+.607*ye(2.39*N)),K+=pe*W*Y*Y*.37*ce,K+=.25*Ue*(Ne(4.88*N+.19*ye(.7*r))-.142*qe),K+=pe*W*ee*(.59*ce-.127*ye(Xt*N)),K+=pe*(.36*x.motion.coil*ce-.18*x.motion.burst*ye(Xt*N)+.25*x.motion.brake*(1-N));const We=x.motion.raise*(1-P)*zt(1-1.11*le),Ee=zt(We+1.374*(N-.48)*We*(1-We)),Fe=1.035+2.62*_(.014,.995,N)+.12*ye(r-.7*N);if(K=Se(K,Fe,Ee),K-=1.48*ce*le*ye(Xt*x.motion.raise)*(1-P),_e=Se(_e,.19*x.motion.lead+.22*ye(r-1.81*N)+.14*G,Ee),_e+=x.motion.lead*.39*ye(Xt*We)*N,x.meet?.hook&&(_e+=x.meet.hook*_(.33,.95,N)),w&&(K=Se(K,w.tail+(.325+w.curl)*N*N,w.focus),_e*=1-.86*w.focus),O){const Je=pe*(x.leap||x.deckTuck?0:1);if(K=Se(K,.79+.66*ye(2.46*N)-.24*ce,Je*O.alarm),_e+=Je*O.lash*(.21+1.24*_(.05,.86,N)),I&&(_e-=E.side*Je*I*(.76+.52*_(.15,.8,N))),F){const Te=Je*F;K=Se(K,.23-1.13*_(.26,.88,N),.96*Te),_e-=E.side*Te*(.63+.24*_(.24,.87,N))}K+=.92*ae*_(.52,.97,N)}const $e=1-_(.008,.213,N);K-=$e*(.87*xe(0,K-.31)+.19*Ie(0,K+.28)),_e*=1-.72*$e*(1-P),K+=.547*me+.344*ce*ae;const it=25-15*N,Ye=i(fe.bend,K,it,u),Xe=_(.061,.48,P-we)*_(.12,.58,N),ct=i(fe.turn,_e,it*(1-.35*Xe),u);J.set(ye(ct)*Ne(Ye),ye(Ye),-Ne(ct)*Ne(Ye));const ht=oe<2?.056:.084,xt=Ri+.069-.014*N-.004*P,Ke=O?_(.41,.74,N)*_(.02,.48,ae):0,wt=_(.63,.99,P)*_(.235,.45,N)*(1-Ke);if(J.y=Se(J.y,Ie(J.y,xe(-.5,(xt-se.y)/ht+.006)),wt*(1-.92*ce*ae)*(1-.977*me)),N>.314&&se.z>-.667&&se.y<m.pos.y+.27){const Je=_(-.08,.35,se.z),Te=_(.073,-.324,se.z),Be=.319-.061*Je+P*(.034+.052*Te-.016*Je)+.029*x.motion.settle,lt=Math.sign(se.x||1),vt=_(-.667,-.555,se.z),bt=Ie(.77,(Be-Re(se.x))/ht);J.x+=lt*vt*xe(0,bt-lt*J.x)}if(J.normalize(),g&&N>.625){const{c:Je,s:Te,dx:Be,dz:lt}=g,vt=Be+Je*se.x-Te*se.z,bt=lt+Te*se.x+Je*se.z,gt=Je*J.x-Te*J.z,nt=Te*J.x+Je*J.z,ut=(.34-vt)/ht;let Ot=ut;for(let tt=1;tt<po-oe;tt++)Ot=xe(Ot,ut/(1+tt)-.093*tt);const yt=Ot-gt;if(bt>-.03&&yt>-.16&&nt>-.56){const tt=_(.08,.336,Te)*_(-.03,.17,bt)*_(-.56,.11,nt),ao=ho(gt,nt),Pt=yt>.16?yt:(yt+.16)**2/.64,Ae=Math.asin(xe(-1,Ie(.72,(gt+Pt)/xe(.001,ao)))),Vt=Se(Math.atan2(gt,nt),Ae,tt);J.x=ao*(ye(Vt)*Je+Ne(Vt)*Te),J.z=ao*(Ne(Vt)*Je-ye(Vt)*Te)}}if(se.y<xt+.352){let Je=(xt-se.y)/ht;for(let lt=1;lt<=Ie(6,po-oe);lt++){const vt=.01344*lt*(lt+1)*.5;Je=xe(Je,(xt-.014*lt/po-se.y-vt)/(ht+.084*lt))}const Te=.29*(1-_(.57,.96,P)),Be=Te-Re(J.y-Je);if(Be>0&&(Je=xe(Je,J.y)+Be*Be/(4*Te)),J.y<Je){J.y=Ie(1,Je);const lt=Nn((1-J.y*J.y)/xe(1e-5,J.x**2+J.z**2));J.x*=lt,J.z*=lt}}if(oe>=ie){const Je=_(.72,.992,z)*(1-Ke);if(J.y=Se(J.y,xe(-.54,Ie(.54,(xt-se.y)/ht)),Je),oe===10&&O?.roll&&!f&&he>.65){const{x:Be,z:lt,vx:vt,vz:bt}=O.roll,gt=.112;let nt=se.x-Be-vt*gt,ut=se.z-lt-bt*gt,Ot=se.y+.727;for(let yt=oe;yt<po;yt++){const{value:tt,velocity:ao}=e[yt].turn,Pt=tt+ao*(yt===oe?gt:gt+u),Ae=z>.72?0:e[yt].bend.value,Vt=ht*Ne(Ae);if(nt+=ye(Pt)*Vt,ut-=Ne(Pt)*Vt,Ot+=ht*ye(Ae),yt>=13&&Ot<.33&&nt*nt+ut*ut<(z>.72?.14:.174)**2){p=x.time;break}}}if(de&&oe>=9){const Be=_(7.35,10.2,oe)*(1-.99*_(12,16,oe))*de;J.y=xe(J.y,Se(Ie(.95,J.y+.455*Be),.692*Be,_(.62,.82,z)))}const Te=Nn((1-J.y*J.y)/xe(1e-10,J.x**2+J.z**2));J.x*=Te,J.z*=Te}x.tailBounds&&Tc(x,se,J,ht),U.addScaledVector(J,-U.dot(J)).normalize();const Ut=new Ft().makeBasis(Na,Na.clone().cross(n[oe]),n[oe].clone().negate()),Rt=new Ft().makeBasis(U,U.clone().cross(J),J.clone().negate());s[oe].set(se,new Hn().setFromRotationMatrix(Rt.multiply(Ut.transpose()))),se.addScaledVector(J,ht)}f=!1}return{weight:l,update:v,bones:s}}const Uc=4.008,Vc=.537+un,Xs=.048,qa=.252,On=o=>_(.298,.987,o.sit);function Cs(o,t,s){const n=o*(t?.138:.143),a=s??(t?[[.47,.083],[.439,-.22],[.488,-.535],[.537,-.647]]:[[-.325,.068],[-.28,-.199],[-.469,-.435],[-.405,-.645]]).map(([P,Q])=>Vo(ve(n,Q,P))),[e,i,l,h]=a,d={reach:0,press:0,curl:0,release:0},c=h.p.clone(),r=h.p.clone(),f=h.p.clone(),p=ve(),v=ve(),m=ve(),x=ve();let u=0,g=!1,w=1,k=1,z=0,T=0,A=0,R=!1,S=!1,y=0,b=0,M=0,L=0,E=0,F=0,I=0;const O=P=>Math.atan2(ye(P),Ne(P));function G(P,Q,te){const V=_(t?-.145:-.093,t?-.298:-.3,P.y),X=_(t?-.463:-.328,t?-.582:-.49,P.y),W=_(-.558,-.646,P.y-.24*(P.z-(t?.537:-.405)));Q(e,te*(1-V)),Q(i,te*(V-X)),Q(l,te*(X-W)),Q(h,te*W)}function B(P,Q,te,V,X,W){const ne=P.padLimit??4.008,ee=t?un:-un,{walk:Z,lie:re,sit:C,stretch:j,step:D,heading:Y,pos:ae}=P;W&&(S=R=!1,w=k=1,L=0,u=t&&P.mode==="sit"&&C>.8?1:0);const{cycle:he,cadence:de}=P.motion,ie=P.motion.gallop||0,ge=(o===1?0:.5)+(t?.23+.226*ie:0),se=(he-ge+2)%1,U=(t?.611:.599)-.041*P.motion.pivot-.024*_(.7,1.7,Re(D))-.224*ie;let J=0;const oe=h.p.clone();oe.z+=ee;const N=P.motion,fe=N.paws[(o>0?2:0)+(t?0:1)],ce=o===N.restSide?.465:0,ze=ce&&u?.088*u*_(.451,.652,re)*_(.936,.652,re):0,we=t?Ie(1,re+(N.wristFold??N.waking)+ze):re+C,le=fe.fromRest||0,pe=_(ce+.044,ce+.485,we),me=Se(pe,1,le),Le=_(ce,ce+.529,we),Me=t?(1-le)*pe*(1-fe.extend)+(fe.remaining||0):me,Pe=t&&o===N.restSide?Me:0;oe.z+=o*(t?.026:-.029)*(1-me)*(t?1-fe.extend:1),oe.z+=fe.z+(t?Me*.298-.209*Pe:me*.454),t&&(oe.x-=N.restSide*(.024*Me+.061*Pe));const je=t&&P.maddie&&!P.deckTuck,Ce=je?0:_(.014,.687,P.sleep),ue=Pe*Ce,K=t?Me-Pe:0;oe.z+=.158*ue+.042*(Pe-ue)-.032*K;const ot=t&&P.deckTuck||0;oe.z-=ot*(.218*K+.112*Pe+.046*u*(1-me)),oe.x-=o*(.024*K+.026*ue),oe.y+=Pe*.029*ye(Xt*Ce),oe.x+=o*fe.extend*(t?.027:0),oe.y+=fe.lift,oe.x+=o*(t?.032*Me:.031*me),oe.y+=(t?.077*(1-le):.061)*ye(Xt*Le);const _e=fe.knead,qe=_e?.ahead||0,Ue=je?_(.28,.652,N.waking):0,We=je?_(.51,1,Pe)*(1-_(0,.81,qe)):0,Ee=We*(1-Ue),Fe=je?K*(1-qe):0;if(je&&(oe.y+=.034*We*ye(Xt*Ue),oe.z-=.112*Ee+.055*Fe,oe.z+=.086*Pe*qe*(1-qe),oe.x-=o*(.014*Ee+.006*Fe)),t){const ke=o===N.restSide,Oe=P.mode==="nap"||P.mode==="lie",rt=V.foot.pos.y-V.foot.p.y<.001,mt=!fe.lift&&!fe.extend&&h.pos.y-h.p.y<.001,Lt=P.mode==="sit"&&C>(ke?.385:.667)&&rt&&mt;if(me===1&&!le?u=P.mode==="sit"?1:0:Lt||u&&(Oe||P.mode==="sit")?u=Ie(1,u+te/.176):!Oe&&P.mode!=="sit"&&C<(ke?.771:.992)&&(u=xe(0,u-te/.173)),u){const Mt=_(.087,.913,u)*(1-me);oe.z-=(.205+(ke?.027:-.019))*Mt,oe.x-=o*(ke?.015:.004)*Mt,oe.y+=.062*ye(Xt*_(0,1,u))*(1-me)}Object.assign(d,_e),oe.x+=o*(.043*Pe-.019*K)*qe,oe.y+=.064*_e.lift-.004*d.press,oe.z+=(.113+.104*Pe)*qe}const $e=ke=>Ao(ke,Y).add(ae),it=ke=>(ke.x=xe(-ne,Ie(ne,ke.x)),ke.z=xe(-ne,Ie(ne,ke.z)),ke),Ye=!P.leap&&!u&&N.gait>0&&Le<.017&&N.reach<.018&&fe.lift<1e-4;if(W&&Ye){const ke=U*.5-Ie(se,U);oe.z+=xe(-.44,Ie(.44,D*ke/xe(1,de)))}if(!Ye||!S){oe.x=xe(.061,Ie(.446,oe.x*o))*o;const ke=Ne(Y),Oe=ye(Y),rt=(Lt,Mt)=>Re(Mt)<.001?2:(ne-Math.sign(Mt)*Lt)/Re(Mt),mt=oe.z>=0?1:-1;oe.z=mt*Ie(Re(oe.z),rt(ae.x+ke*oe.x,mt*Oe),rt(ae.z-Oe*oe.x,mt*ke))}if(S&&!Ye&&(m.copy(R?x:c).sub(ae),Ao(m,-Y).sub(oe),L=O(E-Y),g=t&&N.gatherPads,w=N.gatherPads&&!t&&o===N.lead?-1.16:0),!Ye)c.copy($e(oe.clone())),E=Y,S=!1,R=!1;else if(!S){const ke=$e(oe.clone());(W||c.distanceToSquared(ke)>.008||c.y>h.p.y+.001)&&(c.copy(it(ke)),E=Y),c.y=h.p.y,S=!0}const Xe=Ao(c.clone().sub(ae),-Y),ht=o*Xe.x<-.016||o*Xe.x>.385||Xe.z<h.p.z+ee-.393||Re(O(Y-E))>.485?Ie(.505,U):U,xt=!t&&P.mode==="walk"&&we>=.019;if(Ye&&se>Ie(.48,U)&&(R||!xt&&se>=ht&&(W||se<.777)&&N.gait>.395)){const ke=!R;ke&&(R=!0,y=W?ht:xe(ht,se-te*de),r.copy(c),F=E),J=zt((se-y)/(1-y)),ke||P.mode==="play"||P.mode==="stretch"?A=P.targetStep:A+=xe(-te*26,Ie(te*26,P.targetStep-A));const Oe=_(.33,1.25,Re(A)),rt=(1-se+.485*U)/Se(de,xe(1.34,P.pace),Oe),mt=_(.14,1.68,Re(P.yawRate))*(1-Oe*.53),Lt=Se(D,A,.68-.48*N.turnOut),Mt=Math.sign(N.bearing)*Ie(.69,Re(N.bearing)*1.06,rt*.82*xe(Re(P.yawRate),1.28)),At=Se(xe(-.68,Ie(.68,P.yawRate*Ie(rt,.52-.27*Oe))),Mt,N.turnOut),io=Lt*rt;p.copy(h.p),p.z+=ee+o*(t?.026:-.029)*(1-Z),p.x*=1-.155*Z+.66*mt+(t?.166*N.turnOut:0),p.z-=o*Math.sign(P.yawRate)*mt*(t?.126:.095),Ao(p,Y+At).add(ae),p.x+=io*ye(Y+At*.5),p.z+=io*Ne(Y+At*.5);const Do=ke?1:_(.81,.32,J)*(1-qt(-24*te)),rn=Ao(p.clone().sub(V.planted),-Y-At),zs=_(t?.498:.385,t?.253:.155,Re(rn.z));if(rn.x+=o*Ie(.11+.31*_(1.67,.68,Re(P.yawRate)),xe(0,.182-o*rn.x))*zs,f.lerp(Ao(rn,Y+At).add(V.planted),Do),t&&P.toy){const Mn=P.toy.x-f.x,va=P.toy.z-f.z,Ls=ye(Y+At),_s=Ne(Y+At),ba=Mn*Ls+va*_s,ka=xe(0,.29-ba)*_(.402,.204,Re(Mn*_s-va*Ls))*_(-.45,-.17,ba);f.x-=Ls*ka,f.z-=_s*ka}const Xn=V.planted,Ts=f.x-Xn.x,As=f.z-Xn.z,ma=Nn(Ts*Ts+As*As),ga=t?.244:.226;if(ma<ga){const Mn=ga/xe(1e-4,ma)-1;f.x+=Ts*Mn,f.z+=As*Mn}it(f),I+=O(Y+At-I)*Do;const ya=r.distanceTo(f)+.073*Re(O(I-F)),ji=Ie(t?.124:.103,.022+ya*.118)+.024*mt+.038*N.burst;b=Se(b,ji*_(.001,.008,ya),Do);const Wn=_(.037,.957,J),xa=Wn+.22*Wn*(1-Wn)*(1-2*Wn);c.lerpVectors(r,f,xa);const bn=f.x-r.x,kn=f.z-r.z,Ss=Xn.x-r.x,Rs=Xn.z-r.z,Kn=zt((Ss*bn+Rs*kn)/xe(1e-5,bn*bn+kn*kn)),wa=(Ss-Kn*bn)**2+(Rs-Kn*kn)**2,Di=o*((Kn*bn-Ss)*Ne(Y)-(Kn*kn-Rs)*ye(Y)),Ni=Ie(.224,xe(0,.227-Di))*_(.109,.049,wa);M=Se(M,Ni,Do),b=xe(b,.16*_(.061,.017,wa)),E=F+O(I-F)*xa}else R&&(c.copy(f),E=I,R=!1),J=0;const Ke=ye(Xt*J)*(1.19-.42*J),wt=Ke*_(.02,.113,b),Ut=_(.009,.103,Ke*b),Rt=wt*_(.848,.447,J),Je=_(.604,.795,J)*_(.97,.828,J)*_(.035,.089,b),Te=Ye?Ao(c.clone().sub(ae),-Y):oe;if(!Ye&&w<1&&(g&&P.mode==="stretch"?w=fe.extend:w=Ie(1,w+te/.173),Te.addScaledVector(m,1-_(.041,.946,w)),!g||P.mode!=="stretch")){const ke=N.gatherPads?.041*_(.002,.043,m.length()):.046*_(.011,.086,m.length());Te.y+=ke*ye(Xt*xe(0,w))*_(.118,.014,m.y)}if(Te.y+=Ke*b,Te.x+=o*.018*Ke*_(.007,.04,Ke*b),Ke){const ke=t?Ie(.218,xe(0,.157-o*Te.x))*_(.15,.68,P.crouch):0,Oe=Ie(xe(M,ke),xe(0,.339-o*Te.x));Te.x+=o*Oe*Ke*Ke*(1.82-.82*Ke)*_(.006,.06,b)}const Be=Ye?O(E-Y):L*(1-_(0,1,w));if(t&&P.toy&&J>0){const ke=Ao(P.toy.clone().sub(c),-Y),Oe=ho(ke.x,ke.z),rt=xe(0,.225-Oe)*_(.001,.014,Ke*b)/xe(.001,Oe);Te.x-=ke.x*rt,Te.z-=ke.z*rt}Ye&&R&&$e(x.copy(Te));const lt=t&&P.toy&&o===P.strikeSide&&(P.swat||P.pawLift);if(lt)Te.y=Se(Te.y,h.p.y,P.swat)+P.pawLift,Te.x=Se(Te.x,P.reachX,P.swat),Te.z=Se(Te.z,P.reachZ,P.swat),v.copy(Te),z=P.pawLift,T=P.swat,k=P.swat>.012||P.pawLift>.004?0:1;else if(k<1){k=Ie(1,k+te/.19);const ke=.047*ye(Xt*k)*_(.035,.23,Te.distanceTo(v));Te.lerp(v,1-_(0,1,k)),Te.y+=ke}const vt=t&&(o===P.meet?.paw?.side?P.meet.paw:P.meet?.brace);if(vt){const{weight:ke,x:Oe,y:rt,z:mt}=vt;Te.x=Se(Te.x,Oe,ke),Te.y=Se(Te.y,rt-.727,ke),Te.z=Se(Te.z,mt,ke),vt.grip&&Object.assign(d,vt.grip)}const bt=X?.pad?.(t,o);bt&&(Te.x+=bt.x??0,Te.y+=bt.y,Te.z+=bt.z),t&&(N.frontPads??=[ve(),ve()],$e(N.frontPads[o>0?1:0].copy(Te)));const gt=lt?1:1-_(0,1,k),nt=gt*z,ut=_(.15,1.21,P.crouch)*(1-zt(re+j+N.waking)),Ot=t?_(.8,.05,Z+re+j+ut+N.waking):0,yt=Te.z-h.p.z-ee,tt=e.p.clone().applyMatrix4(Q.m);tt.x+=(Te.x-n)*.31*Z*(t?1-.81*ut:1);const ao=_(.001,.119,se)*_(.336,.153,se),Pt=_(.29,.521,se)*_(.773,.553,se);if(tt.y+=Z*((t?.024:.021)*Ne(nn*(se-.35))-.021-.028*ao+.021*Pt),tt.z+=Z*(yt*(t?.412:.22)+.026*ye(nn*(se+.154))),tt.x+=o*(t?.014*re:.011*(re+C)+.023*N.burst*_(.31,.093,yt)),t){const ke=On(P),Oe=o*ke*N.seatLoad;tt.y-=ke*(Xs+.0135+.011*N.offerChin)+.008*Oe,tt.x-=.021*ke*N.seatLoad,tt.z-=.022*ke*N.offerChin-.009*Oe,tt.y+=fe.lift*.22+o*.025*N.shift+.35*nt,tt.z+=.056*fe.extend+.049*gt*T+.042*Rt,tt.y+=.031*wt+.028*_e.lift-.012*d.release-.017*d.press,tt.z+=.04*qe-.024*Ue*Me}else tt.z-=.058*fe.extend;const Ae=Te.clone(),Vt=Se(zt(re+C),me,.51),jo=ye(Xt*me),Zt=t?0:_(.02,.632,we)*(1-me),De=t?0:_(.926,.428,we)*_(.077,.757,me);t?Ae.x+=o*(.011*Me+.089*Pe-.008*ue):Ae.x+=.028*N.settle+o*(.045*jo-.008*(re+C));const Ge=(t?.612*Ut*Rt-.088*Je:Ut*wt*(.847-1.09*J))+(bt?.roll??0)+(vt?.flex??0),et=vt?.wrist??Ge*.619,pt=zt(re+j+.69*N.waking);Ae.z+=t?Se(-.049*Ne(et)+.115*ye(et),-.153,pt):Se(-.08,-.258,Vt)-.048*re-.078*Z*Ke,Ae.y+=t?Se(.124*Ne(et)+.049*ye(et),.015,pt):Se(.25,-.005,Vt);const Ze=Z*(Pt-.45*ao);if(t)Ae.x+=o*(.031*(Pe-ue)+.023*K),Ae.z+=.009*Ze-.021*ut*Rt,Ae.z+=.052*Pe-.043*ue-.073*fe.lift-.28*nt,Ae.z+=ot*(.054*K+.038*Pe),Ae.x+=o*(.016*Ee+.009*Fe),Ae.z+=.11*Ee+.049*Fe,Ae.y-=.023*ut+.21*nt,Ae.x+=o*(.012*ut+(.16-.21*_(.112,.317,o*Te.x))*nt-.008*Ot),Ae.y+=.007*Me-.007*ue-.009*K,Ae.y-=.018*j+.022*re,Ae.z-=(.011+.045*Pe)*qe,Ae.x+=o*(.017-.069*Pe)*qe,Ae.y+=.026*d.curl-.003*d.release-.024*_e.lift;else{const ke=On(P);Ae.x+=o*.024*ke,Ae.z+=.008*ke+.072*Zt-.036*De,Ae.y+=.061*De+.003*Zt,Ae.z+=.139*fe.extend+.053*Ze+.024*wt,Ae.y-=.022*fe.extend+.021*ao*Z+.025*wt}const ft=t?Z*_(.018,-.15,o*Te.x)*_(.003,.069,Ke*b):0;let Ht=0;if(Z>.025){const ke=Ao(V.planted.clone().sub(ae),-Y),Oe=Te.z-ke.z,rt=_(.199,-.009,o*(Te.x-ke.x))*_(.418,.244,Re(Oe))*_(.025,.46,Z);Ht=rt*(_(-.158,.158,Oe)*2-1),t?(Ae.x+=o*(.043*rt+.071*ft+.097*ut*_(.027,-.143,o*Te.x)),Ae.z+=.039*Ht):(Ae.x+=o*(.061*rt+.089*_(.067,-.131,o*Te.x)*_(.025,.48,Z)),Ae.z+=.045*Ht)}if(X&&t){const ke=_(.628,.428,Ae.distanceTo(tt))*(X.brace??X.focus);tt.y+=.131*ke,tt.x+=o*.061*ke}const Tt=t?.367:.297,jt=t?.356:.363,eo=Ae.clone().sub(tt),to=xe(1e-4,eo.length()),Ro=zt((Tt*Tt-jt*jt+to*to)/(2*to*to)),xo=Tt*Tt-Ro*Ro*to*to,wn=Nn(.5*(xo+Nn(xo*xo+16e-6))),an=ve(0,eo.z,-eo.y).normalize();if(an.z<0&&!vt?.intercept&&an.negate(),t){const ke=_(.17,.051,o*Ae.x),Oe=Z*_(.242,.478,yt)*_(.228,.083,o*Te.x),rt=(.091+.097*_(.07,-.093,o*Ae.x)+.33*Oe)*ut+(.39+1.27*ke)*nt;an.applyAxisAngle(eo.clone().normalize(),o*rt)}const It=yn(tt,Ae,Ro).addScaledVector(an,wn*(t?-1:1));It.x+=o*(.019*Ot+.03*ft);const Jo=zt(re+(t?j+.68*N.waking:C)),uo=t?ve(n*(1.2+.159*re),-.611+.063*j,.276+.253*j+.2*j*fe.z-.043*Pe+.052*ue):ve(n*1.17+.047*N.settle,-.322-.119*re+.017*N.settle*o,-.031+.088*C);if(!t){const ke=On(P),Oe=.58+.42*o*N.restSide;uo.x+=o*(.036+.031*Oe)*ke,uo.z+=(.083+.015*Oe)*ke,uo.y-=(.028+.015*Oe)*ke}if(uo.z+=ee+.034*K+.017*(Pe-ue),uo.z-=ot*(.084*K+.057*Pe),t){const ke=_(.11,.86,j)*_(.06,.58,yt);uo.lerp(yn(tt,Ae,.487).add(ve(0,-.021,0)),ke)}if(Z>.001){const ke=_(.112,-.077,o*Te.x);It.x+=o*ke*(t?.108:.079)*_(.011,.35,Z),It.z+=.041*Ht}t&&(uo.z+=.069*qe,uo.y+=.022*_e.lift);const Gn=t?_(.371,.748,N.waking)*_(.001,.339,fe.extend):0,$n=xe(le,Gn)*_(.026,.288,N.reach);if(It.lerp(uo,Jo*(1-.34*Zt)*(1-$n)),It.y=xe(It.y,-.61),Zt){const ke=It.distanceTo(Ae);It.lerp(Ae,.86*Zt*xe(0,1-jt/ke))}if(t&&Jo<1&&(Z||ut||gt)){const ke=It.distanceTo(Ae),Oe=It.distanceTo(tt),rt=Te.z-It.z,mt=Math.atan2(rt,It.y-Te.y),Lt=Math.atan2(Te.z-Ae.z,Ae.y-Te.y),Mt=_(.015,.27,Z+ut+gt)*(1-Jo),At=_(.107,.312,rt)*Mt*(.43+.19*_(.06,.29,yt)),io=Lt+At*xe(0,Ie(1.32,mt)-Lt),Do=ho(Ae.z-Te.z,Ae.y-Te.y);Ae.y=Te.y+Do*Ne(io),Ae.z=Te.z-Do*ye(io),At&&(It.sub(Ae).setLength(ke).add(Ae),It.sub(tt).setLength(Oe).add(tt))}je&&(It.z+=.067*K*(1-.43*qe)*(1-Ue)),t||(It.x+=o*.031*jo),e.link(tt,It,i),i.link(It,Ae,l),l.link(Ae,Te,h);const vn=1-qe,Qe=.137*d.release-.074*d.reach+.019*d.press;h.set(Te,go(Ge+fe.flex+.16*Pe*vn+1.06*nt-.119*ue+Qe+.082*Ee,Be+o*(.05+Jo*.09)-N.restSide*(1.06*Pe-.197*ue-.3*K)*vn-o*(1.05*Ee+.35*Fe),o*((.27*Pe-.09*ue-.169*K)*vn+.195*Ee)))}return{bones:a,weight:G,solve:B,side:o,fore:t,foot:h,planted:c,knead:d}}function zl(o){const t=o.geometry,s=Dc(t);Oc(t);const n=Br(t),a=ic(t),e=t.attributes.position.count,{articulate:i,toeOcclusion:l}=_c(t),h=U=>{const J=new Uint8Array(e).fill(246);return J.set(s(U)),l(J)},d=t.attributes.position,c=t.attributes.normal,r=d.clone(),f=c.clone(),p=d.count,v=Da(r.array),m=ve(),x=Vo(ve(0,.04,-.31)),u=Vo(ve(0,.04,.04)),g=Vo(ve(0,.04,.41)),w=Vo(ve(0,.24,.586)),k=Vo(ve(0,.417,.692)),z=[-1,1].map(U=>Vo(ve(.193*U,.613,.73))),T=[-1,1].map(U=>Vo(ve(.152*U,.686,.72))),A=[-1,1].flatMap(U=>[Cs(U,!0),Cs(U,!1)]),R=Ba(),S=[x,u,g,w,k,...z,...T,...R.bones,...A.flatMap(U=>U.bones)],y=new Uint8Array(p*8),b=new Float32Array(p*8),M=new Uint8Array(p),L=new Float32Array(p*3),E=ve(),F=new Float32Array(p*2);for(let U=0;U<p;U++){const J=E.fromBufferAttribute(r,U),{x:oe,y:N,z:fe}=J,ce=Re(oe),ze=(wt,Ut)=>{if(Ut<1e-6)return;const Rt=U*8+M[U]++;if(M[U]>8)throw Error("too many skeletal influences");y[Rt]=S.indexOf(wt),b[Rt]=Ut};let we=_(-.44,-.556,fe)*_(.098,.056,ce);N<-.22&&ce>.06&&(we=0),fe<-.558&&(we=1),we*=xe(_(.046,.115,N),_(-.478,-.513,fe));const le=we?R.weight(J,ze,we,F,U):null;let pe=_(.12,-.265,N)*_(.065,.295,Re(fe-.054))*_(.015,.13,ce+_(-.25,-.36,N)*.095);N<-.36&&(pe=1),pe>0&&A[(oe>0?2:0)+(fe>.08?0:1)].weight(J,ze,pe*(1-we));const me=(1-we)*(1-pe),Le=_(.547,.76,fe)*_(.44,.311,N),Me=_(.273-.094*Le,.416+.014*Le,N+.64*(fe-.611)),Pe=_(.043,.281,N+.67*(fe-.585)),je=_(.51,.594,N+.23*(ce-.126))*_(.068,.136,ce),Ce=_(.02,.39,fe),ue=_(.041,-.307,fe),K=_(.521,.695,N+.103*(ce-.161))*_(.056,.217,ce-.14*(N-.616))*_(.834,.739,fe-.6*(N-.605)),ot=_(.635,.734,N-.13*(ce-.187)),_e=Me*me*K;ze(z[oe>0?1:0],_e*(1-ot)),ze(T[oe>0?1:0],_e*ot),ze(k,(1-K)*Me*me),ze(w,Pe*(1-Me)*me);const qe=(1-Pe)*(1-Me)*me;ze(g,Ce*qe),ze(x,ue*qe),ze(u,(1-Ce-ue)*qe);const Ue=_(.55,.83,fe)*_(.16,.36,N),We=_(.24,.63,fe)*_(.46,.12,N),Ee=ve(oe*.32,-.34-.53*_(.25,-.15,N),-1);Ee.lerp(ve(.21*oe,-1,-.24),We),Ee.lerp(ve(0,-1,.04),pe),Ee.lerp(ve(0,-.37,1),_(-.558,-.678,N));const Fe=ve(oe*5.4,(N-.43)*6.8,-.36).normalize(),$e=_(.41,.53,N);Fe.lerp(ve(oe*3.8,$e*1.23-.28,-.63),_(.39,.5,N));const it=_(1.98,.96,ho((ce-.086)/.043,(N-.468-.19*(ce-.086))/.03))*_(.77,.858,fe);Fe.lerp(ve(Math.sign(oe)*.86,Se(-.47,.44,_(.43,.5,N)),-.55),it);const Ye=_(.837,.915,fe)*_(.313,.35,N)*_(.412,.376,N);if(Ye){const wt=_(.003,.053,ce),Ut=_(.34,.383,N+.003*ye(414*oe));Fe.lerp(ve(Math.sign(oe)*(.42+.55*wt),-.71+.46*wt+.41*Ut,-.48),Ye)}const Xe=_(.061,.134,ce)*_(.323,.399,N)*_(.47,.419,N)*_(.71,.817,fe);Fe.lerp(ve(Math.sign(oe)*.88,.045+1.23*(ce-.086),-.89),Xe),Ee.lerp(Fe,Ue);const ct=ce-.19-.19*(N-.617);Ee.lerp(ve((.16-ct*6)*Math.sign(oe),.9,-.24),je);const ht=di(oe,N),xt=pi(ht,N,fe,f.getZ(U),Math.sign(oe)*f.getX(U)),Ke=ye(103*(N+.39*ht)+.47*ye(oe*113+26*N));if(Ee.lerp(ve(-Math.sign(oe)*.95,.054+.287*Ke,.49+.12*Ke),_(.08,.61,xt)),je){const wt=ui(oe,N,fe,f.getZ(U));Ee.lerp(ve(.89*Math.sign(oe),-.286+.135*Ke,.104),_(.024,.58,wt))}if(fe<-.423&&fe>-.5){const wt=_(.087,.021,ho(oe,N-.017));Ee.lerp(ve(oe+.22*(N-.017),N-.017-.22*oe,-.003).normalize(),wt)}le&&Ee.lerp(le,we),Ee.normalize().toArray(L,3*U)}t.setAttribute("bindPoint",r),a.paint(F),t.setAttribute("coatSite",new Kt(F,2));const I=dc(t,A),O=Nc(t,A),G=cc(t,A),B=uc(t,A),P=qr(r,n),Q=Hr(o,n),te=.0068,V=new Ft().makeTranslation(0,te,0),X={m:new Ft},W=[];for(let U=0;U<p;U++){const J=Re(r.getX(U)),oe=r.getY(U),N=r.getZ(U),fe=_(.451,.399,oe)*_(.161,.068,J),ce=_(.237,.298,oe)*_(.731,.897,N),ze=F[2*U]<0?_(.011,.025,F[2*U+1]):1,we=_(.887,.949,N)*_(.053,.022,J),le=_(.349,.397,oe)*_(.445,.404,oe),pe=_(.342,.36,oe)*_(.382,.362,oe)*_(.018,.006,J),me=fe*ce*ze*(te+.0028*_(.325,.301,oe)+we*(.0036*le-.0037*pe));me>0&&W.push({k:3*U,amount:me})}const ne=La(t),ee=Xr(t),Z=fc(t,R),re=pc(t,k,x,u,g,A,R),C=512,j=Math.ceil(p/C),D=C*j*4,Y=new Float32Array(D*4),ae=new xn(Y,C,j*4,aa,dn);function he(U,J,oe){const N=d.array,fe=c.array,ce=oe.shape(U),ze=f.array,we=.172*xe(0,U.jaw);for(let le=0;le<p;le++){let pe=0,me=0,Le=0,Me=0,Pe=0,je=0,Ce=0,ue=0,K=0,ot=0,_e=0,qe=0;for(let it=le*8,Ye=it+M[le];it<Ye;it++){const Xe=S[y[it]].m.elements,ct=b[it];pe+=Xe[0]*ct,me+=Xe[1]*ct,Le+=Xe[2]*ct,Me+=Xe[4]*ct,Pe+=Xe[5]*ct,je+=Xe[6]*ct,Ce+=Xe[8]*ct,ue+=Xe[9]*ct,K+=Xe[10]*ct,ot+=Xe[12]*ct,_e+=Xe[13]*ct,qe+=Xe[14]*ct}const Ue=le*3,We=le*4;let Ee=ce[Ue],Fe=ce[Ue+1],$e=ce[Ue+2];if(P[le]){const it=we*P[le],Ye=Fe-.369,Xe=$e-.766;Fe=.369+Ye*Ne(it)-Xe*ye(it),$e=.766+Xe*Ne(it)+Ye*ye(it)}N[Ue]=Ee*pe+Fe*Me+$e*Ce+ot,N[Ue+1]=xe(Ri-.006,Ee*me+Fe*Pe+$e*ue+_e),N[Ue+2]=Ee*Le+Fe*je+$e*K+qe,Ee=ze[Ue],Fe=ze[Ue+1],$e=ze[Ue+2],fe[Ue]=Ee*pe+Fe*Me+$e*Ce,fe[Ue+1]=Ee*me+Fe*Pe+$e*ue,fe[Ue+2]=Ee*Le+Fe*je+$e*K,Ee=L[Ue],Fe=L[Ue+1],$e=L[Ue+2],Y[We+2*D]=Ee*pe+Fe*Me+$e*Ce,Y[We+2*D+1]=Ee*me+Fe*Pe+$e*ue,Y[We+2*D+2]=Ee*Le+Fe*je+$e*K,Y[We+2*D+3]=0}G(U),I(U),B(U),U.meet?.press&&vc(N,U),oe.brush.press(U),O(Y,D,()=>{ee(U,k),a.pose(U,k);const le=k.m.elements;for(const{k:pe,amount:me}of W)N[pe]+=le[4]*me,N[pe+1]+=le[5]*me,N[pe+2]+=le[6]*me},U),X.m.multiplyMatrices(k.m,V),Q(U,X),i(U,A,Y,D),Z(U,Y,D),J?.apply(!0),re(Y),d.needsUpdate=c.needsUpdate=ae.needsUpdate=!0}t.boundingSphere=new ei(ve(),2.9);const de={lastRoot:ve(),lastTime:void 0,shape:v,tail:R,brush:ne};function ie(){const U={lastRoot:ve(),lastTime:void 0,shape:Da(r.array),legs:A.map(oe=>Cs(oe.side,oe.fore,oe.bones)),tail:Ba(R.bones),brush:La(t)},J=A.map(oe=>oe.foot.p.clone());return{brush:U.brush,pose(oe,N,fe){for(let ce=0;ce<A.length;ce++)A[ce]=U.legs[ce],A[ce].foot.pos.copy(J[ce]);ge(oe,N,fe,U);for(let ce=0;ce<A.length;ce++)J[ce].copy(A[ce].foot.pos)}}}function ge(U,J,oe=!0,N=de){const{lastRoot:fe,lastTime:ce}=N,{time:ze,sit:we,lie:le,sleep:pe,walk:me,stretch:Le,phase:Me,breath:Pe,lift:je}=U,Ce=U.resident&&ce!==void 0&&(ze-ce>J+.05||ze<ce||fe.distanceToSquared(U.pos)>.25);if(Ce)for(const Ze of A)Ao(Ze.planted.copy(Ze.foot.p),U.heading).add(U.pos);N.lastTime=ze,fe.copy(U.pos);const ue=U.leap?gc(U.leap):U.defense?xc(U):U.litter?Mc(U):U.meet?.hop?wc(U.meet.hop):U.meet?.body;m.setScalar(1.05+.114*_(2.3,.5,U.age??5));const K=U.motion,ot=Me*nn,_e=me*ye(ot)*.031,qe=nn*(K.cycle-.52),Ue=nn*(K.cycle-.28),We=me*(1-.45*_(1.4,2.7,K.cadence)),Ee=We*Ne(qe),Fe=We*Ne(Ue),$e=xe(-1,Ie(1,U.yawRate*.475))*me,it=We*ye(qe-.52),Ye=.032*K.weight+.034*K.offset+(U.meet?.tilt||0),Xe=K.inspect*(.87+.13*ye(ze*14)),ct=K.listen*(1-.57*me),ht=.088*(1-le)*(1-Le)*(1-K.waking),xt=Pe*.012,Ke=K.shimmy,wt=.086*K.drive-.058*K.draw+.063*K.burst-.033*K.coil+(U.meet?.thrust||0),Ut=.045*K.drive+.021*K.draw+.033*K.coil+.091*K.brake,Rt=.045*K.burst-.074*K.coil-.012*K.brake,Je=K.restSide*On(U),Te=ue?.sideStep??0;x.set(ve(Te-.01*Je+.067*Ke+.034*Fe-.04*K.shift+.052*K.settle-Ye*.52,.04+ht*(1-we)+.194*K.raise-.078*K.trail-.532*we-.54*le-.113*U.crouch-.017*K.draw+Rt+.018*We*Ne(2*Ue)+je*.115+(ue?.hipY??0),-.31-un+we*.201+.076*le-.036*K.raise-.089*K.trail+.038*K.follow-.026*K.burst-.029*K.coil+.042*K.brake+(ue?.hipZ??0)),go((ue?.hipPitch??ue?.pitch??0)+.49*K.raise-.23*K.trail-we*.49+je*.116,-_e*1.5-.085*K.settle-.096*Ke-.019*Je,.014*Je+.092*K.settle-.92*Ye-.126*Ke)),U.meet?.press&&Oa(x,U.meet.press.hip);const Be=On(U),lt=Be*_(.48,1.63,Re(U.yaw)),vt=lt*Math.sign(U.yaw),bt=K.seatLoad*Be,gt=K.offerChin*Be,nt=.082*bt+.023*K.pressSide*Be,ut=.018*Be+.054*gt+.027*Re(bt),Ot=U.deckTuck||0,yt=U.maddie?_(.86,.998,le)*(1-.64*pe):0,tt=.04+ht+(Xs-.019)*Be+xt-.453*le-.036*pe*le-.297*K.waking-.379*Le-.023*K.brace+.024*K.arch-.086*Xe*(1-.24*Be)-.179*U.crouch+.014*We*Ne(2*qe)-Ot*(.036*Be+.013*le)-.032*yt,ao=.41+un-qa*Be-.049*we-.001*le-.092*Le-.024*K.brace+.075*K.forward+.049*Xe-Ot*(.031*Be+.072*le);g.set(ve(Te+.039*Ee-.009*Ke+.055*K.shift+Ye+.019*ct+.04*$e+.017*K.rollIn+.029*K.leanOn+nt+.029*vt,tt+(ue?.chestY??0)-Ut+.015*K.advance+.012*gt-.023*Re(bt),ao+(ue?.chestZ??0)+wt+.029*K.advance+ut),go((ue?.chestPitch??ue?.pitch??0)+.057*K.drive-.068*gt-we*.38-.077*Be+Le*.66-.12*K.arch,_e*1.4-.094*K.rollIn+.112*ct+.095*$e+.033*Ke+.171*bt+.142*vt,U.lean*.074-.153*bt-.059*K.rollIn-.082*K.shift-Ye+.071*K.settle-.049*K.leanOn-.078*$e+.061*it),ve(1+Pe*.025,1+xt,1)),U.meet?.press&&Oa(g,U.meet.press.chest);const Pt=yn(x.pos,g.pos,.48);Pt.y+=ue?.arch??0,Pt.y+=.066*we+.078*K.arch-.067*K.raise+.047*le+.036*je+.045*U.crouch,Pt.y+=.055*K.coil-.061*K.burst+.069*K.brake,Pt.z-=.019*we+.014*Be,Pt.y-=.032*Be,Pt.x-=.049*K.settle+.031*bt+.011*Je,Pt.y+=.012*Be,Pt.z-=.013*Be,u.set(Pt,go((ue?.pitch??0)-.6*we+.08*Be+.73*Le-.16*K.trail+.103*je,.062*vt,0),ve(1+xt+.104*we+.051*Be+.104*le,1+xt+.082*we+.047*Be+.187*le,1.26-.205*we-.073*le));const Ae=ve(.53*_e+.086*$e+U.lean*.087+.058*K.shift+Ye+.069*ct,.417+ht+.041*we-.564*le-.362*K.waking-.598*K.bow-.145*Xe+.036*Re(K.interest)+.036*K.arch-.263*pe-.23*U.crouch+xt*.79-.024*me+.022*me*ye(2*ot)+U.chin*.055+U.nudge*.023,.692+un-.102*we+.047*le+.078*K.waking+.118*K.reach-.205*K.bow+.071*K.forward+.056*Xe-.045*Re(ct)+.031*pe+.042*U.crouch+U.nudge*.043),Vt=Be-lt;Ae.y+=(Xs+.028)*Be-(.045-.022*K.interest)*Vt,Ae.z-=Be*(qa+.046)-.042*Vt,Ae.y-=.073*yt,Ae.z-=.062*yt,Ae.x+=.021*K.restSide*yt,Ae.y-=Ot*(.112*Be+.036*le),Ae.z-=Ot*(.031*Be+.113*le),Ae.x+=.009*K.leanOn+.86*nt+.075*vt,Ae.z-=.13*lt;const jo=_(.052,.475,U.pitch)*lt;Ae.x+=.06*jo*Math.sign(U.yaw),Ae.y+=.024*lt+.065*jo,Ae.y-=.014*Re(bt),Ae.z+=.86*ut,Ae.z+=.014*K.advance,Ae.y-=.63*Ut+.009*K.follow,Ae.z+=.78*wt+.024*K.follow;const Zt=(U.drawBack||0)*(1-K.drive*.31)*(1-le);Ae.z-=.065*Zt,Ae.y-=.021*Zt;const De=go(U.pitch-U.chin*.19+.24*pe+.027*Le+.039*me*ye(ot*2-.48),U.yaw,-U.lean*.24+U.roll-.136*K.tilt);ue&&(Ae.x+=Te*.86,Ae.y+=ue.headY,Ae.z+=ue.headZ,De.slerp(go(ue.gaze),ue.focus*(1-(U.stationLook?.weight||0))));const Ge=_(.42,.993,pe)*le;if(Ae.x+=(U.maddie?-.019:.021)*K.restSide*Ge,Ae.y-=(.009+.757*xt)*Ge,Ae.z-=.023*Ge,U.meet?.head){const{head:Ze,yaw:ft,pitch:Ht}=U.meet,Tt=U.stationLook?.weight||0,jt=go(Se(Ht,U.pitch,Tt),Se(ft,U.yaw,Tt),Ze.roll),eo=ve(Ze.lateral,Ze.up,Ze.forward).multiply(m).applyQuaternion(jt);Ae.lerp(ve(Ze.x,Ze.y-.727,Ze.z).sub(eo),Ze.weight),De.slerp(jt,Ze.weight)}k.set(Ae,De,m),le&&(K.muzzle??=ve(),Ao(K.muzzle.set(0,.344+te,.849).applyMatrix4(k.m),U.heading).add(U.pos),K.muzzle.y+=o.parent?.position.y??.727);const et=go(U.pitch*.35+.24*pe+.58*Le-.18*we,U.yaw*.41+.092*vt,-U.lean*.11+.39*U.roll);ue&&et.slerp(go(.61*ue.pitch+.39*ue.gaze),ue.focus),w.set(yn(g.pos,Ae,.54),et);for(let Ze=0;Ze<2;Ze++){const ft=z[Ze],Ht=T[Ze],Tt=Ze?1:-1,jt=U.ears[Ze],{swivel:eo,fold:to,bend:Ro}=typeof jt=="number"?{swivel:.81*jt,fold:jt,bend:0}:jt,xo=De.clone().multiply(go(-.068*eo-.198*to,Tt*eo,Tt*(.12*eo-.61*to)));ue?.fold&&xo.multiply(go(-.236*ue.fold,Tt*.61*ue.fold,-Tt*.56*ue.fold)),ft.set(ft.p.clone().applyMatrix4(k.m),xo,m),Ht.set(Ht.p.clone().applyMatrix4(ft.m),xo.multiply(go(-Ro*.88-.068*to,0,-Tt*(Ro+.131*to))),m)}for(const[Ze,ft]of A.entries())ft.solve(U,ft.fore?g:x,J,A[Ze^2],ue,Ce);const pt=le&&K.lounge?qc(K,S,R,t,Y,D):null;N.tail.update(x,U,J,pt?.pelvis,ue,Ce),oe?he(U,pt,N):(Z(U),pt?.apply(!1))}function se(U){const{a:J,b:oe,c:N}=U.face,fe=o.worldToLocal(U.point.clone()),ce=ve();qi.getBarycoord(fe,ve().fromBufferAttribute(d,J),ve().fromBufferAttribute(d,oe),ve().fromBufferAttribute(d,N),ce);const ze=le=>ve().fromBufferAttribute(le,J).multiplyScalar(ce.x).addScaledVector(ve().fromBufferAttribute(le,oe),ce.y).addScaledVector(ve().fromBufferAttribute(le,N),ce.z),we=ce.x*F[2*J]+ce.y*F[2*oe]+ce.z*F[2*N];return{point:fe,rest:ze(r),tail:we>.5,current:()=>ze(d),normal:()=>ze(c).normalize()}}return{resident:ie,surface:t,brush:ne,lips:n,toeOcclusion:h,texture:ae,rows:j,pose:ge,legs:A,tail:R,head:k,hip:x,chest:g,bindHit:se,rest:r,normal:f,strand:L}}function Tl(o){const{index:t,attributes:s,boundingSphere:n}=o.geometry,a=s.position,e=144,i=[],l=new Int32Array(a.count);for(let v=0;v<t.count;v+=e){const m=Math.min(v+e,t.count),x=[];for(let u=v;u<m;u++){const g=t.getX(u);l[g]!==v+1&&(l[g]=v+1,x.push(g))}i.push({start:v,vertices:x,box:new ia})}const h=new Mo().setIndex(t);h.attributes=s,h.boundingSphere=n;const d=new Jt(h,o.material),c=new Vi,r=new Ft,f=new at;let p=-1;return v=>{if(!v.layers.test(o.layers))return;if(p!==a.version){for(const{vertices:u,box:g}of i){g.makeEmpty();for(let w=0;w<u.length;w++)g.expandByPoint(f.fromBufferAttribute(a,u[w]));g.expandByScalar(1e-8)}p=a.version}d.matrixWorld.copy(o.matrixWorld),d.material=o.material,c.copy(v.ray).applyMatrix4(r.copy(o.matrixWorld).invert());const m=[];for(const{start:u,box:g}of i)c.intersectsBox(g)&&(h.setDrawRange(u,e),d.raycast(v,m));if(!m.length)return;const x=m.sort((u,g)=>u.distance-g.distance)[0];return x.object=o,x}}function Al(o){const t=new Yi(o,o,ti);return t.minFilter=t.magFilter=Nt,t.compareFunction=Gi,new so(o,o,{depthTexture:t,minFilter:Wt,magFilter:Wt})}function Sl(o){const{sun:t,walls:s}=o,n=o.openings.filter(c=>c.kind==="door"),a=s.filter(c=>c.outer&&c.kind!=="overhead"&&c.kind!=="wall").map(c=>{const{low:r,top:f}=Hi(c.kind,c.vertical?c.z1-c.z0:c.x1-c.x0),p=c.vertical?c.z1-c.z0:c.x1-c.x0;return{w:c,low:r,top:f,area:p*(f-r),x:(c.x0+c.x1)*.5,z:(c.z0+c.z1)*.5}}),e=t.position.clone().sub(t.target.position).normalize(),i={sunDepth:{value:null},sunMatrix:{value:t.shadow.matrix},litRoom:{value:0},key:{value:e}};function l(c,r,f){const p=r-c.x,v=f-c.z;for(const m of s){const x=m.vertical?((m.x0+m.x1)*.5-c.x)/p:((m.z0+m.z1)*.5-c.z)/v;if(!(x>0&&x<1-1e-6))continue;const u=m.vertical?c.z+v*x:c.x+p*x;if(m.vertical?u>=m.z0&&u<=m.z1:u>=m.x0&&u<=m.x1)return!1}return!0}function h(c,r,f){const p=c.vertical?f.x:f.z,v=(c.vertical?(c.x0+c.x1)*.5-r.x:(c.z0+c.z1)*.5-r.z)/p;if(!(v>0))return-1;const m=c.vertical?r.z+v*f.z:r.x+v*f.x;return(c.vertical?m>c.z0&&m<c.z1:m>c.x0&&m<c.x1)?v:-1}function d(){const c=new at(0,1,0),r=new at,f=new at,p={value:0},v={...i,skyAxis:{value:c},skyWeight:p};let m=-1/0,x=0;function u(g,w){if(w-m<.033&&w>=m)return x;const k=m>w?1:1-Math.exp(-12*(w-m));m=w;let z=0,T=0;r.set(0,1e-4,0);for(const{w:A,low:R,top:S,area:y,x:b,z:M}of a){f.set(b-g.x,(R+S)*.5-g.y,M-g.z);const L=f.length();if(L>31)continue;const E=Math.abs(A.vertical?f.x:f.z)/L;if(E<.02)continue;const F=h(A,g,e);if(F>0){const O=g.y+F*e.y;O>R&&O<S&&l(g,g.x+F*e.x,g.z+F*e.z)&&!n.some(G=>{const B=h(G,g,e);return B>0&&B<F&&g.y+B*e.y>$i})&&(T=1)}if(!l(g,b,M))continue;const I=E*y/(L*L+.24*y);z+=I,r.addScaledVector(f,I/L)}return c.lerp(r.normalize(),k).normalize(),p.value+=(Math.min(1.15,z*.69)-p.value)*k,x+=(T-x)*k,x}return{uniforms:v,update:u}}return{uniforms:i,daylight:d,refresh(){i.sunDepth.value=t.shadow.map?.depthTexture,i.litRoom.value=+!!i.sunDepth.value}}}const Li=`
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
`,oo=768;function Hc(o,t,s){const n=new zo,a=new Xi,e=new sn(s.z/-s.x,s.y/-s.x),i=new Map,l=new ia;for(const m of t){if(!m.castShadow||m.material.transparent)continue;m.updateWorldMatrix(!0,!1);const x=m.geometry;if(x.boundingBox||x.computeBoundingBox(),l.copy(x.boundingBox).applyMatrix4(m.matrixWorld),l.min.x>-4.05||l.max.y<.1)continue;const u=m.material.alphaTest>0?m.material.map:null;i.has(u)||i.set(u,new Et({uniforms:{slope:{value:e},mask:{value:u}},side:ko,toneMapped:!1,depthWrite:!1,depthTest:!1,vertexShader:`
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
     }`}));const g=new Jt(x,i.get(u));g.matrix.copy(m.matrixWorld),g.matrixAutoUpdate=!1,g.frustumCulled=!1,n.add(g)}const h=new so(oo,oo,{depthBuffer:!1}),d=new Uint8Array(oo*oo*4),c=o.getRenderTarget();n.background=new fo(16777215);try{o.setRenderTarget(h),o.render(n,a),o.readRenderTargetPixels(h,0,0,oo,oo,d)}finally{o.setRenderTarget(c),h.dispose();for(const m of i.values())m.dispose()}const r=new Uint8Array(oo*oo),f=new Uint8Array(r.length);for(let m=0;m<r.length;m++)r[m]=d[m*4];const p=(m,x,u)=>{for(let g=0;g<oo;g++){let w=0;const k=g*oo;for(let z=-u;z<oo;z++)w+=m[k+Math.min(oo-1,z+u)],z>u&&(w-=m[k+z-u-1]),z>=0&&(x[g+z*oo]=Math.round(w/(u+1+Math.min(z,u))))}};for(const m of[7,8,8])p(r,f,m),p(f,r,m+3);const v=new xn(r,oo,oo,vs);return v.minFilter=v.magFilter=Nt,v.needsUpdate=!0,v}function Ua(o,t,s){const{width:n,height:a,data:e}=o.image,i=Math.min(n-1.001,Math.max(0,n*t-.5)),l=Math.min(a-1.001,Math.max(0,a*s-.5)),h=Math.floor(l)*n+Math.floor(i),d=c=>Po.lerp(e[c],e[c+1],i%1);return Po.lerp(d(h),d(h+n),l%1)/255}function Yc(o,t){const s=o.windowMap.value;if(!s)return 1;const n=t.z-(t.x+7.96)*2.21/8,a=t.y+(t.x+7.96)*6.26/8,e=(n+5)*.1,i=a*.1,l=o.canopyShift.value,h=Ua(o.canopyMap.value,e+.1*l.x*(.92+.13*n),i+.1*l.y*(.92+.13*a));return Ua(s,e,i)*(1-.94*h)}function Rl(o,t,s,n){const a=new so(512,512,{type:no,generateMipmaps:!0,minFilter:Zo,magFilter:Nt}),e=new Yo(-7,7,7,-7,.01,3);return e.position.y=2,e.up.set(0,0,-1),e.lookAt(0,0,0),e.layers.set(7),o.traverse(i=>{(i.isLight||i.material===t||i.material===s)&&i.layers.enable(7)}),{texture:a.texture,update(i){const l=i.getRenderTarget();try{n.update(i),i.setRenderTarget(a),i.render(o,e)}finally{i.setRenderTarget(l)}}}}const Gc=`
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
`,hs=64,os=384;function $c(o,t=!0){const s=()=>new so(hs,hs,{depthBuffer:!1,type:no,minFilter:Nt,magFilter:Nt});let n=s(),a=s();const e={lastRoom:{value:n.texture},thisRoom:{value:a.texture},exposureStep:{value:1}},i=new zo,l=new Yo(-1,1,1,-1,.1,2),h=new at,d=[];for(let m=0;m<os;m++){const x=1-(m+.5)*2/os,u=Math.sqrt(1-x*x),g=m*2.39996323;d.push(Math.cos(g)*u,x,Math.sin(g)*u,0)}const c=new xn(new Float32Array(d),os,1,aa,dn);c.needsUpdate=!0;const r=new Et({defines:t?{SUNROOM:1}:{},uniforms:{room:{value:o},at:{value:h},rays:{value:c}},depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
   uniform samplerCube room;
   uniform sampler2D rays;
   uniform vec3 at;
   void main(){
    vec2 st=(gl_FragCoord.xy-.5)/${hs-1}.*2.-1.;
    vec3 n=vec3(st,1.-abs(st.x)-abs(st.y));
    n.xy-=sign(st)*max(0.,-n.z);
    n=normalize(n);
    vec3 sum=vec3(0.);
    float sky=0.,glass=0.,total=0.;
    for(int i=0;i<${os};i++){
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
   }`}),f=new Jt(new oi(2,2),r);f.frustumCulled=!1,i.add(f);let p=-1,v=!1;return{uniforms:e,update(m,x,u){if(u){const g=m.getRenderTarget(),w=n;n=a,a=w,h.copy(u);try{m.setRenderTarget(a),m.render(i,l)}finally{m.setRenderTarget(g)}e.lastRoom.value=n.texture,e.thisRoom.value=a.texture,p>=0&&(v=!0),p=x}e.exposureStep.value=v?Po.smoothstep(x-p,0,.386):1}}}const _i=`
uniform sampler2D lastRoom,thisRoom;
uniform float exposureStep;
vec4 irradiance(vec3 n){
 vec2 p=n.xy/max(.0001,dot(abs(n),vec3(1.)));
 if(n.z<0.)p=(1.-abs(p.yx))*mix(vec2(-1.),vec2(1.),step(vec2(0.),p));
 vec2 uv=.5+p*(.5-.5/${hs}.);
 return mix(textureLod(lastRoom,uv,0.),textureLod(thisRoom,uv,0.),exposureStep);
}
`,Ws=Gc+_i+`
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
`,kt=192,Ei=kt/16;function Xc(o,t){const s=new Uint8Array(kt*kt*kt*4),n=new Uint8Array(kt*kt*kt),a=[],e=new at(8,.25,8),i=t.clone().normalize(),l=new at,h=l.clone(),d=l.clone(),c=l.clone();for(const v of o){const{material:m,geometry:x}=v;if(!v.castShadow||m.transparent)continue;v.updateWorldMatrix(!0,!1);const u=x.attributes.position,g=x.index?.array,w=m.vertexColors&&x.attributes.color,k=m.color.clone();m.name.includes("leaves")?k.setRGB(.07,.16,.034):m.name.includes("pot")?k.setRGB(.24,.088,.04):m.name.includes("sofa")||m.name.includes("chair")?k.setRGB(.135,.078,.042):m.name.includes("table")?k.setRGB(.27,.125,.055):m.map&&k.multiply(new fo().fromArray(m.userData.meanAlbedo??[.29,.19,.123]));const z=m.alphaTest>0?86:255,T=(A,R)=>A.fromBufferAttribute(u,g?g[R]:R).applyMatrix4(v.matrixWorld).add(e).multiplyScalar(Ei);for(let A=0,R=g?.length??u.count;A<R;A+=3){T(l,A),T(h,A+1),T(d,A+2),h.sub(l),d.sub(l);const S=c.crossVectors(h,d).normalize().dot(i),y=Math.round(255*(m.side===ko?Math.abs(S):Math.max(0,S))),b=g?g[A]:A,M=z*Math.min(.92,k.r*(w?w.getX(b):1)),L=z*Math.min(.92,k.g*(w?w.getY(b):1)),E=z*Math.min(.92,k.b*(w?w.getZ(b):1)),F=Math.max(1,Math.ceil(1.4*h.length())),I=Math.max(1,Math.ceil(1.4*d.length()));for(let O=0;O<=F;O++){const G=O/F,B=l.x+G*h.x,P=l.y+G*h.y,Q=l.z+G*h.z;for(let te=0;te<=(1-G)*I;te++){const V=te/I,X=Math.floor(B+d.x*V),W=Math.floor(P+d.y*V),ne=Math.floor(Q+d.z*V);if(X<0||X>=kt||W<0||W>=kt||ne<0||ne>=kt)continue;const ee=4*(X+kt*(W+kt*ne));if(!s[ee+3])a.push(ee);else if(n[ee>>2]>y)continue;n[ee>>2]=y,s[ee]=M,s[ee+1]=L,s[ee+2]=E,s[ee+3]=z}}}}const r=i.y/-i.x,f=i.z/-i.x;for(const v of a){const m=v/4%kt,x=Math.floor(v/(4*kt))%kt,u=Math.floor(v/(4*kt*kt));let g=n[v>>2]/255;for(let w=2;g>.03&&w<=m;w++){const k=Math.round(x+r*w),z=Math.round(u+f*w);if(k>=kt||z<0||z>=kt){g=0;break}const T=s[4*(m-w+kt*(k+kt*z))+3];g*=1-T/255}s[v]*=.22+.78*g,s[v+1]*=.22+.68*g,s[v+2]*=.22+.59*g}const p=new ni(s,kt,kt,kt);return p.minFilter=Zo,p.magFilter=Nt,p.generateMipmaps=!0,p.needsUpdate=!0,p}function Wc(){const t=document.createElement("canvas");t.width=t.height=768;const s=t.getContext("2d");let n=9314;const a=()=>(n=Math.imul(n,48271)>>>0)/4294967296;s.scale(768/10,768/10),s.translate(5,0),s.strokeStyle=s.fillStyle="white",s.lineCap="round";function e(r,f,p,v,m){const x=r+v*Math.cos(p),u=f+v*Math.sin(p);if(s.lineWidth=.035*v+.006*m,s.beginPath(),s.moveTo(r,f),s.quadraticCurveTo((r+x)*.5,(f+u)*.5+.091*v,x,u),s.stroke(),m<2)for(let g=0;g<11;g++){const w=a()*2*Math.PI,k=.047+.083*a(),z=.356*Math.sqrt(a());s.beginPath(),s.ellipse(x+z*Math.cos(w),u+z*Math.sin(w),k,k*(.3+.36*a()),w,0,2*Math.PI),s.fill()}m&&(e(x,u,p+.13+.51*a(),v*(.55+.22*a()),m-1),e(x,u,p-.12-.62*a(),v*(.58+.17*a()),m-1))}e(-5.11,4.08,.69,1.58,5),e(-5.12,7.39,.22,1.21,4),e(5.23,3.16,2.41,1.86,5),e(3.51,10.21,-2.18,1.38,5);const i=s.getImageData(0,0,768,768).data,l=new Uint8Array(768*768),h=new Uint8Array(l.length);for(let r=0;r<l.length;r++)l[r]=i[r*4+3];function d(r,f,p){for(let v=0;v<768;v++){const m=v*768;let x=0;for(let u=-p;u<768;u++)x+=r[m+Math.min(u+p,767)],u>p&&(x-=r[m+u-p-1]),u>=0&&(f[v+768*u]=x/(p+1+Math.min(p,u)))}}for(const r of[4,4,5])d(l,h,r),d(h,l,r);const c=new xn(l,768,768,vs);return c.minFilter=c.magFilter=Nt,c.needsUpdate=!0,c}const Yn=`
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
`,Kc=Yn+`
 varying vec3 chamber;
 uniform highp sampler3D daylight;
 // Accumulate the nearest solid angles first. Each doubling of a cone's
 // diameter spans twice as many voxels across a thin sheet of material.
 vec4 gatherRoom(vec3 p,vec3 axis){
  vec4 light=vec4(0.);
  float radius=1.25;
  for(int i=0;i<6;i++){
   vec3 q=p+axis*radius;
   vec4 cell=textureLod(daylight,q/${kt}.,max(0.,log2(radius)-1.54));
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
  vec3 coord=(p+vec3(8.,.25,8.))*${Ei}.+n*1.1;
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
`;function Ll(o,t,s){const n={windowMap:{value:null},windowReady:{value:0},canopyMap:{value:Wc()},canopyShift:{value:new sn}},a=new ni(new Uint8Array(4),1,1,1);a.needsUpdate=!0;const e=[],i=new Set,l={value:a},h=d=>{d.traverse(c=>{if(!c.isMesh||!c.material.isMeshStandardMaterial)return;e.push(c);const r=c.material;if(i.has(r))return;i.add(r);const f=r.onBeforeCompile,p=r.customProgramCacheKey();r.customProgramCacheKey=()=>p+"-room",r.onBeforeCompile=function(v,m){f.call(this,v,m),v.uniforms.daylight=l,Object.assign(v.uniforms,n),v.vertexShader=`varying vec3 chamber;
`+v.vertexShader.replace("#include <project_vertex>",`
     #include <project_vertex>
     chamber=(modelMatrix*vec4(transformed,1.)).xyz;
    `),v.fragmentShader=Kc+v.fragmentShader.replace("#include <aomap_fragment>",`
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
    `)}})};for(const d of o.children)h(d);return{register:h,uniforms:n,bake(){l.value=Xc(e,t.position),a.dispose(),n.windowMap.value=Hc(s,e,t.position),n.windowReady.value=1},wind(d){n.canopyShift.value.set(.98+.041*Math.sin(.46*d)+.018*Math.sin(1.27*d),-.32+.027*Math.sin(d*.63+.24))}}}function Zc(o,t){const s=new Wi(384,{type:no,generateMipmaps:!0,minFilter:Zo}),n=$c(s.texture),a=new Ki(.032,36,s);let e=-1,i=-1;const l=new at(100,100,100),h=new at;return{tex:s.texture,uniforms:n.uniforms,capture(d,c,r){n.update(d,c.time),h.set(0,.474,.83).applyMatrix4(r);const f=t.children.length;if(e>=0&&c.time-e<.45||i===f&&c.time>2.2&&h.distanceToSquared(l)<.57)return;a.position.copy(h);const p=o.visible,v=d.shadowMap.autoUpdate;try{o.visible=!1,d.shadowMap.autoUpdate=!1,a.update(d,t)}finally{o.visible=p,d.shadowMap.autoUpdate=v}n.update(d,c.time,h),e=c.time,i=f,l.copy(h)}}}const Qc=`
 centroid varying vec3 at,worldPoint;
 void main(){
  at=position;worldPoint=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(at,1.);
 }`,Jc=_i+`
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
 mat2 yaw=turn(side*gaze.x-${ks-vi}-gaze.z);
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
}`,Va=new WeakMap;function e0(o){const t=Va.get(o);if(t){const a=new Mo().setIndex(t.index);for(const[e,i]of Object.entries(t.attributes))a.setAttribute(e,i);return a}const s=new sa(.0515,192,144),n=s.attributes.position;for(let a=0;a<n.count;a++){if(n.getZ(a)<=0)continue;const e=Math.max(0,1-(n.getX(a)**2+n.getY(a)**2)/.0398**2);n.setZ(a,n.getZ(a)+.0034*e*e)}return s.computeVertexNormals(),o&&Va.set(o,s),s}function _l(o,t,s,n,a,e,i=[1,1,1]){const l=e0(a),h=a??Zc(o.parent,s),d=[-1,1].map(m=>{const x=new xn(new Float32Array(514),257,1,ra,dn);x.minFilter=x.magFilter=Wt;const u={...e?.uniforms??n,...h.uniforms,rimTex:{value:x},side:{value:m},nasalShift:{value:0},blink:{value:0},dilation:{value:.34},gaze:{value:new at},orient:{value:new Ja},irisTone:{value:new at(...i)},irisTex:{value:t},room:{value:h.tex}},g=new Et({uniforms:u,vertexShader:Qc,defines:e?{HOUSE:1}:{},fragmentShader:(e?Li:Yn)+Jc}),w=new Jt(l,g);return w.name="Cornea and anterior chamber",w.position.set(ha*m,ms,ps-.0018*m),w.rotation.y=m*ks,w.scale.x=m,w.updateMatrix(),o.add(w),{side:m,ball:w,u}}),c=new Ft,r=new at,f=new at;let p=0;function v(m,x,u,g,w=1){h.capture(u,m,x);const k=Math.max(0,Math.min(.1,m.time-p));r.setFromMatrixColumn(x,2).normalize();const z=Math.max(0,e?r.dot(e.uniforms.key.value):-.78*r.x+.618*r.y-.19*r.z);f.set(0,ms,ps+.051).applyMatrix4(x);const T=e?e.update(f,m.time):Yc(n,f),A=Math.max(.23*m.alert,.157*(m.attention??0))+.12*(m.hunt?.load||0),R=Math.max(0,e?e.uniforms.skyWeight.value*r.dot(e.uniforms.skyAxis.value):-.893*r.x+.447*r.y),S=.31*R+(.23+.46*T)*z,y=.418*S/(S+.366),b=Math.min(.9,.491+A*(1-.25*R)+.028*m.pleasure-y+.01*m.breath),M=g?1-w:0,L=M?m.gazeX+M*(g.gazeX-m.gazeX):m.gazeX,E=M?m.gazeY+M*(g.gazeY-m.gazeY):m.gazeY;for(const{u:F,side:I,ball:O}of d){c.multiplyMatrices(x,O.matrix),r.setFromMatrixColumn(c,2),F.orient.value.setFromMatrix4(c).multiplyScalar(1/r.length());const G=b<F.dilation.value?5.9:2.7;F.dilation.value+=(b-F.dilation.value)*(1-Math.exp(-k*G));const B=Ys(m,I);F.blink.value=M?B+M*(Ys(g,I)-B):B,F.nasalShift.value=ki(F.blink.value);const P=F.rimTex.value;for(let Q=0;Q<=256;Q++){const[te,V]=Mi(Q/128-1,F.blink.value,I,E);P.image.data[Q*2]=te,P.image.data[Q*2+1]=V}P.needsUpdate=!0,F.gaze.value.set(L*xi,E*bi(m.track)-wi,m.vergence??0)}p=m.time}return Object.assign(v,{room:h.uniforms})}function t0(o,t,s,n){const a=t.geometry,e=1536,i=new so(e,e,{type:no,format:ra,minFilter:Zo,magFilter:Nt,generateMipmaps:!0}),l=new Yo(-1.88,1.88,1.88,-1.88,.1,5.3),h=new zo;h.background=new fo(16777215);const d=`
  void main(){
   float d=gl_FragCoord.z*2.-1.;
   gl_FragColor=vec4(d,d*d,0.,1.);
  }`;function c(S,y){const b=new Et({uniforms:s,vertexShader:y,fragmentShader:d,side:ko,toneMapped:!1}),M=new Jt(S,b);return M.frustumCulled=!1,h.add(M),M}const r="void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";c(o.geometry,r);const f=o.getObjectByName("Tongue curl"),p=c(f.geometry,r);p.matrixAutoUpdate=!1;const v=new bs;for(const[S,y]of Object.entries(a.attributes))v.setAttribute(S,y);v.setIndex(a.index),v.instanceCount=Math.min(368e3,a.instanceCount);const x=(S=>n.slice(0,n.indexOf(" vec4 view="))+`
    vec4 v=modelViewMatrix*vec4(h,1.);
    vec3 t=mat3(modelViewMatrix)*tangent;
    v.xy+=normalize(vec2(-t.y,t.x)+vec2(.0001))*position.x*${S};
    gl_Position=projectionMatrix*v;
  }`)(".00125*(1.-.8*u)");c(v,x);const u=new Ft,g=new Jt(new oi(2,2),new Et({vertexShader:"void main(){gl_Position=vec4(2.,2.,2.,1.);}",fragmentShader:"void main(){discard;}",colorWrite:!1,depthWrite:!1,side:ko}));g.name="Groom shadow",g.frustumCulled=!1,g.castShadow=!0,g.customDepthMaterial=new Et({uniforms:{front:{value:i.texture},fromLight:{value:u}},vertexShader:`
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
   }`}),o.add(g);const w=new so(e,e,{depthBuffer:!1,type:no,format:aa,magFilter:Nt,minFilter:Zo,generateMipmaps:!0}),k=new zo;k.background=new fo(0);const z=new Et({uniforms:s,side:ko,depthWrite:!1,depthTest:!1,blending:ca,blendEquation:Zi,blendSrc:gn,blendDst:gn,transparent:!0,toneMapped:!1,vertexShader:x,fragmentShader:`
    uniform sampler2D opticalMap;
    void main(){
     vec2 uv=gl_FragCoord.xy/vec2(textureSize(opticalMap,0));
     float front=textureLod(opticalMap,uv,0.).x;
     float x=(gl_FragCoord.z*2.-1.-front)*2.6;
     // Integrals of density up to 2, 7, 16 and 38 mm in model units.
     gl_FragColor=clamp((vec4(.0074,.026,.059,.141)-x)/vec4(.0074,.0186,.033,.082),0.,1.);
    }`});z.forceSinglePass=!0;const T=new Jt(v,z);T.frustumCulled=!1,k.add(T),s.deepMap={value:w.texture};const A=new Ft,R=new Ft;return s.opticalMap={value:i.texture},s.lightSpace={value:R},S=>{p.visible=f.visible,p.visible&&(p.matrix.copy(f.matrix),p.matrixWorldNeedsUpdate=!0),A.copy(o.parent.matrix).invert(),l.position.copy(s.sun.value).transformDirection(A).multiplyScalar(2.7),l.lookAt(0,0,0),l.updateMatrixWorld(),R.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),u.copy(R).invert();const y=S.getRenderTarget();try{S.setRenderTarget(i),S.render(h,l),S.setRenderTarget(w),S.render(k,l)}finally{S.setRenderTarget(y)}}}const fa=`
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
`,Lo=()=>new at;function o0(o,t){const s=Lo(),n=Lo(),a=Lo(),e=Lo(),i=Lo(),l=Lo(),h=[Lo(),Lo(),Lo()],d=Lo().set(0,1,0);let c=0,r=1,f=0;const p=o.legs.filter(u=>u.fore),v=[.066,.066,.099];function m(u,g){const w=o.head.m.elements;s.set(w[1],w[5],w[9]),r=s.length(),s.multiplyScalar(1/r),c=(w[13]+.706)/r,f=2;for(let k=0;k<2;k++){const z=p[k].foot;h[k].copy(z.p).add(n.set(0,-.004,.031)).applyMatrix4(z.m).applyMatrix4(g)}if(u.toy){const k=h[f++];k.copy(u.toy).sub(u.pos).applyAxisAngle(d,-u.heading),k.y-=.727,k.applyMatrix4(g)}}function x(u,g,w,k){l.fromBufferAttribute(u,w);const z=k*t;let T=l.dot(s)+c<z?1:0;for(let A=0;A<f;A++)h[A].distanceToSquared(l)<(z+v[A])**2&&(T|=2<<A);if(T)for(let A=0;A<9;A++){let R=12e-6,S=0;for(let M=1;M<=t;M++){if(n.fromBufferAttribute(u,w+2*M),T&1){const L=-(n.dot(s)+c);L>R&&(e.copy(s),R=L,S=M)}for(let L=0;L<f;L++){if(!(T&2<<L))continue;a.subVectors(n,h[L]);const E=v[L]/r-a.length();E>R&&(e.copy(a).normalize(),R=E,S=M)}}if(!S)break;let y=0;for(let M=0;M<S;M++){const L=(M+.5)/S;i.fromBufferAttribute(g,w+2*M),y+=k*L*(2-L)*Math.max(.055,1-i.dot(e)**2)}const b=Math.min(.69,R*1.005/y);n.copy(l);for(let M=0;M<=t;M++){const L=w+2*M,E=Math.min(1,(M+.5)/S);i.fromBufferAttribute(g,L).addScaledVector(e,b*E*(2-E)).normalize();for(let F=L;F<L+2;F++)u.setXYZ(F,n.x,n.y,n.z),g.setXYZ(F,i.x,i.y,i.z);n.addScaledVector(i,k)}}}return{prepare:m,bend:x}}const Ms=[];for(const o of[-1,1])for(let t=0;t<4;t++)for(let s=0;s<4;s++){const n=t*4+s+.23*o,a=.03+.0138*s+.0034*(t%2)+.0029*Math.sin(15*n),e=.343+.009*t+.0028*Math.cos(9*n)+(.11+.037*t)*(a-.049)-2.7*(a-.051)**2;Ms.push({x:o*a,y:e,row:t,k:s,side:o})}function n0(){const s=new Uint8Array(131072);for(const{x:a,y:e,k:i,row:l}of Ms){const h=(a+.128)*2e3,d=(e-.28)*2e3,c=4.9+.48*i+.85*Math.sin(l*13+i+.13*a);for(let r=Math.floor(d)-17;r<=d+17;r++)for(let f=Math.floor(h)-17;f<=h+17;f++){const p=((f+.5-h)**2+.81*(r+.5-d)**2)/(c*c);s[r*512+f]=Math.max(s[r*512+f],Math.round(177*Math.exp(-p)+76*Math.exp(-p*.34)))}}const n=new xn(s,512,256,vs);return n.magFilter=n.minFilter=Nt,n.needsUpdate=!0,n}function s0(o,t,s,n,a){if(s<.884||t<.321||t>.405||Math.abs(o)>.117)return 1;let e=0,i=0,l=0;for(const h of Ms){const d=(o-h.x)*h.side;if(d<-.015||d>.022)continue;const c=t-h.y-(.12+.038*h.row)*d;if(Math.abs(c)>.015)continue;const r=.0039+42e-5*h.k,f=(d/r)**2+(c/.0036)**2,p=Math.exp(-f*1.33),v=Math.exp(-((Math.sqrt(f)-1.42)**2)*2.5),m=Math.exp(-(((d-.003)/.009)**2+(c/.0043)**2));e+=c*195*m,i+=p,l+=v}return n[a]+=.59*Math.sign(o)*e,n[a+2]+=.43*l-.81*i,1-.72*i+.16*l}function a0(o){const t=new Jt(o.surface,new fn({side:ko})),s=new Qi(ve(),ve(0,0,-1)),n=ve(),a=o.surface.attributes.position;return(e,i)=>{s.ray.origin.set(e,i,1.1);const l=e+","+i;let h=o.follicles?.get(l);h||(h=s.intersectObject(t,!1)[0],o.follicles?.set(l,{face:h.face,barycoord:h.barycoord}));const{a:d,b:c,c:r}=h.face,f=h.barycoord;return(p,v)=>p.fromBufferAttribute(a,d).multiplyScalar(f.x).addScaledVector(n.fromBufferAttribute(a,c),f.y).addScaledVector(n.fromBufferAttribute(a,r),f.z).applyMatrix4(v)}}function El(o,t,s={}){const n=[],a=[],e=[],i=a0(t),l=41,h=o0(t,l),d=[-1,1].flatMap(T=>[0,1,2,3].map(A=>({side:T,k:A,row:4,x:T*(.063+.012*A+.006*Ne(A*4.53+T)),y:.528+.006*A+.006*ye(7*A+T)})));for(const{side:T,k:A,row:R,x:S,y}of[...Ms,...d]){const b=R===4,M=R*4+A,L=ye(M*39.35+T),E=Ne(73*M+.57*T),F=Ne(45.67*M+1.03*T+.27*L),I=b?.099+.019*A+.022*E:(.193+.037*A+.033*L+.034*F)*((T<0?[3,8,13]:[1,7,12]).includes(M)?.61:1),O=b?.37+.28*E:.443-.096*A+.142*E+.062*L,G=b?1.16-.135*A+.16*F:-.321+.187*R+.09*L+.083*E,B=b?.46+.16*E:.29+.128*L+.058*A,P=b?.212+.121*L:.748+.248*E+.193*F+.099*(3-R),Q=a.length/4;n.push({side:T,anchor:i(S,y),length:I,f:Q,brow:b,azimuth:O,elevation:G,sweep:B,droop:P,a:L,b:E,c:F});const te=M===7?.28:(b?.511:.69)+.17*L+.061*F,V=(b?.412:.69+.059*A)+.13*E+.069*F;for(let X=0;X<=l;X++){const W=X/l;for(let ee of[-1,1])a.push(ee,W,te*(.32+.68*_(.014,.147,W)),V*(.65+.35*_(0,.075,W)));const ne=Q+X*2;X<l&&e.push(ne,ne+1,ne+2,ne+2,ne+1,ne+3)}}const c=new Mo;c.setIndex(e);const r=new Kt(new Float32Array(a.length/4*3),3),f=r.clone();c.setAttribute("position",r),c.setAttribute("axis",f),c.setAttribute("widthColor",new ws(a,4));const p=Object.assign(s,{skull:{value:t.head.m},height:{value:1},maddie:{value:0}}),v=new Et({side:ko,transparent:!0,depthWrite:!0,uniforms:p,defines:s.skyAxis?{HOUSE:1}:{},vertexShader:(s.skyAxis?Li:fa+Yn)+`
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
 }`});v.forceSinglePass=!0;const m=new Jt(c,v);m.frustumCulled=!1,m.renderOrder=5,o.add(m);const x=new sn,u=new Ft,g=ve();let w=0,k=0,z=-1;return(T,A)=>{u.copy(t.head.m).invert(),h.prepare(T,u);const R=z<0?1:T.time-z;w+=(T.yaw-w)*(1-qt(-R*15)),k+=(T.pitch-k)*(1-qt(-R*17)),z=T.time,v.uniforms.maddie.value=T.maddie?1:0,v.uniforms.height.value=A.getDrawingBufferSize(x).y;for(const{side:S,anchor:y,length:b,f:M,brow:L,azimuth:E,elevation:F,sweep:I,droop:O,a:G,b:B,c:P}of n){y(g,u);const Q=S<0?T.face.left:T.face.right,te=.363*T.face.reach-.19*T.sleep+.063*T.face.lift-.18*T.annoy+.028*T.breath+.076*T.face.scent,V=(L?.22:1)*(te-.48*Q+.11*T.swat),X=.064*T.chin-.082*T.sleep+.027*ye(T.time*2+G*.4)*T.walk+.12*Q,W=T.maddie&&!L?.19+.075*P-.138*F:0,ne=b/l;let ee=g.x,Z=g.y,re=g.z-.0012;for(let C=0;C<=l;C++){const j=C/l,D=j*j,Y=(.012*B+.032*D)*ye(j*(6.17+2.91*G)+P*4.7),ae=E+V-I*(.77*j+.23*D)+Y-S*.34*Math.tanh((w-T.yaw)*2.54)*D,he=F+X-O*(.35*j+.65*D)-W*j+.63*Y+.26*Math.tanh((k-T.pitch)*2.61)*D,de=S*Ne(he)*Ne(ae),ie=ye(he),ge=Ne(he)*ye(ae);for(let se=0;se<2;se++)r.setXYZ(M+2*C+se,ee,Z,re),f.setXYZ(M+2*C+se,de,ie,ge);ee+=ne*de,Z+=ne*ie,re+=ne*ge}L||h.bend(r,f,M,ne)}r.needsUpdate=f.needsUpdate=!0}}function i0(o){const{rest:t,texture:s,rows:n}=o,a=s.image.data,e=n*512*4,{min:i,max:l,floor:h,sqrt:d}=Math,c=[],r=[];for(let A=0;A<t.count;A++){const R=t.getY(A),S=t.getZ(A);S<-.536||(R<-.352&&c.push(4*A),R>-.293&&R<.143&&S<.751&&r.push(4*A))}const f=new Float32Array(4*t.count),p=32,v=p*p,m=new Int32Array(p*v),x=new Int32Array(m.length),u=new Float32Array(c.length*6),g=new Int32Array(c.length),w=16*(v+p+1),k=1/Math.sqrt(183);let z=!1;function T(A){const R=i(1,1.51*l(A.lie,A.sit,A.stretch*.63));if(z&&f.fill(0),z=R>.001,!!z){m.fill(0);for(let S=0;S<c.length;S++){const y=c[S],b=w+h(9*a[y])+p*h(9*a[y+1])+v*h(9*a[y+2]);g[S]=b,m[b]+=6}for(let S=0,y=0;S<m.length;S++)y+=m[S],m[S]=x[S]=y;for(let S=0;S<c.length;S++){const y=c[S],b=m[g[S]]-=6;u[b]=a[y],u[b+1]=a[y+1],u[b+2]=a[y+2],u[b+3]=a[y+e],u[b+4]=a[y+e+1],u[b+5]=a[y+e+2]}for(const S of r){if(a[S+1]>-.14)continue;const y=S+e,b=y+e,M=a[y],L=a[y+1],E=a[y+2],F=a[b],I=a[b+1],O=a[b+2],G=.044-.016*l(0,-t.getY(S/4)*3),B=.645*G-G*(M*F+L*I+E*O),P=a[S]+B*M+G*F,Q=a[S+1]+B*L+G*I,te=a[S+2]+B*E+G*O;let V=0,X=0,W=0,ne=1e-4,ee=0,Z=0;const re=h(9*(P+k)),C=h(9*(Q+k))*p,j=h(9*(te+k))*v;for(let he=h(9*(P-k));he<=re;he++)for(let de=h(9*(Q-k))*p;de<=C;de+=p)for(let ie=h(9*(te-k))*v;ie<=j;ie+=v){const ge=w+he+de+ie;for(let se=m[ge],U=x[ge];se<U;se+=6){const J=P-u[se],oe=Q-u[se+1],N=te-u[se+2],fe=1-183*(J*J+oe*oe+N*N);if(fe<=0)continue;const ce=u[se+3],ze=u[se+4],we=u[se+5],le=.66-.69*(M*ce+L*ze+E*we),pe=J*ce+oe*ze+N*we,me=1.06+18*pe;if(le<=0||me<=0)continue;const Le=fe*fe*i(1,le,me);V+=ce*Le,X+=ze*Le,W+=we*Le,ne+=Le,Z+=pe*Le,ee=l(ee,Le)}}if(ee===0)continue;const D=i(0,M*V+L*X+E*W),Y=i(1,l(0,(.023-Z/ne)*22)),ae=.306*R*Y*Y*(3-2*Y)*ee/l(.48*ne,d(V*V+X*X+W*W));V-=.84*D*M,X-=.84*D*L,W-=.84*D*E,f[S]=V*ae,f[S+1]=X*ae,f[S+2]=W*ae}}}return{force:f,update:T}}const Ks=.023,ys=96,Zs=8,Qs=12,Ha=`
 const float cell=${Ks};
 const vec3 box=vec3(${ys}.,${ys*2}.,${Zs*Qs}.);
 const vec2 tiles=vec2(${Zs}.,${Qs}.);
 vec3 layer(vec3 p){return (p.xzy-vec3(0.,0.,.31))/cell+.5*box;}
 vec2 coord(vec2 base,float slice){
  return (base+vec2(mod(slice,tiles.x),floor(slice/tiles.x)))/tiles;
 }
`;function r0(o,t,s,n,a,e){const i=new so(ys*Zs,ys*2*Qs,{type:no,depthBuffer:!1,minFilter:Nt,magFilter:Nt}),l=new so(512,s.rows.value,{type:no,depthBuffer:!1,minFilter:Wt,magFilter:Wt}),h=new zo,d=new zo,c=new Yo(-1,1,1,-1,.01,1),r=new Mo,f=new Mo;for(const w in t.attributes)r.setAttribute(w,t.attributes[w]);for(const w of["position","normal"])f.setAttribute(w,o.geometry.attributes[w]);const p=Math.floor(r.attributes.position.count/7);r.setIndex(new Kt(Uint32Array.from({length:p},(w,k)=>k*7),1));const v={depthWrite:!1,depthTest:!1,toneMapped:!1};for(const w of[0,1]){const k=new Qo(r,new Et({...v,transparent:!0,blending:ca,blendSrc:gn,blendDst:gn,uniforms:{...s,worldFromBody:{value:e.matrix},next:{value:w},mass:{value:a/(p*Ks*Ks)}},vertexShader:Ha+`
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
    }`}));k.frustumCulled=!1,h.add(k)}const m=38,x=Array.from({length:m},(w,k)=>{const z=1-2*(k+.5)/m,T=Math.sqrt(1-z*z),A=k*2.399963+.171;return new at(T*Math.cos(A),z,T*Math.sin(A))}),u=new Qo(f,new Et({...v,uniforms:{field:{value:i.texture},dirs:{value:x},worldFromBody:{value:e.matrix}},vertexShader:Ha+`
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
   }`,fragmentShader:"varying vec4 returned;void main(){gl_FragColor=returned;}"}));u.frustumCulled=!1,d.add(u),s.coatBounce={value:l.texture};const g=new fo;return w=>{const k=w.getRenderTarget(),z=w.getClearAlpha();w.getClearColor(g);try{w.setClearColor(0,0),w.setRenderTarget(i),w.render(h,c),w.setRenderTarget(l),w.render(d,c)}finally{w.setClearColor(g,z),w.setRenderTarget(k)}}}const xs=224,Js=.0089,ea=16,Fi=`
 const vec3 cells=vec3(${xs}.,${xs*2}.,${ea**2}.);
 const float pitch=${Js};
 vec3 voxel(vec3 p){
  return (p.xzy-vec3(0.,0.,.319))/pitch+cells*.5;
 }
 vec2 tile(float z){
  return vec2(mod(z,16.),floor(z/16.));
 }
`,c0=Fi+`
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
`;function l0(o,t,s,n,a,e){const i=new so(xs*ea,xs*ea*2,{format:vs,type:no,depthBuffer:!1,minFilter:Nt,magFilter:Nt}),l=new so(2048,Math.ceil(t.instanceCount/2048),{depthBuffer:!1,minFilter:Wt,magFilter:Wt}),h=new Yo(-1,1,1,-1,0,1),d=n.slice(0,n.indexOf(" vec4 view=")),c=new Mo;for(const x of["home","tri","bc","gene","lock","part","swath","rate"]){const u=t.attributes[x];u.stride=u.itemSize,c.setAttribute(x,new la(u,u.stride,0,u.normalized))}c.setAttribute("position",c.getAttribute("home"));const r=(x,u)=>{const g=new zo;g.background=new fo(0);for(const w of x){const k=new Qo(c,new Et({...u,toneMapped:!1,depthTest:!1,depthWrite:!1,uniforms:{...u.uniforms,zSlice:{value:w}}}));k.frustumCulled=!1,g.add(k)}return g},f={...s,toRoom:{value:e.matrix},mass:{value:a/(Js*Js*t.instanceCount)}},p=r([0,1],{uniforms:f,transparent:!0,blending:ca,blendSrc:gn,blendDst:gn,vertexShader:Fi+`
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
   }`}),v=r([0],{uniforms:{...f,densityMap:{value:i.texture}},vertexShader:c0+`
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
  }`,fragmentShader:"varying vec4 illumination;void main(){gl_FragColor=illumination;}"});s.coatVolume={value:l.texture};const m=r0(o,c,s,d,a,e);return(x,u)=>{const g=x.getRenderTarget();try{(u<0||u===1)&&(x.setRenderTarget(i),x.render(p,h),x.setRenderTarget(l),x.render(v,h)),(u<0||u===3)&&m(x)}finally{x.setRenderTarget(g)}}}function h0(o){const{home:t}=o.attributes,s=o.instanceCount,n=new Uint32Array(1<<19),a=new Float32Array(s),e=new Uint32Array(s);for(let d=0;d<s;d++){const c=Math.floor((t.getX(d)+.5)*64)&63,r=Math.floor((t.getY(d)+1)*32)&63,f=Math.floor((t.getZ(d)+2)*32)&127;e[d]=r<<13|f<<6|c}const i=(d,c)=>{n.fill(0);for(let r=d;r<c;r++)n[e[r]]++;for(let r=0,f=d;r<n.length;r++){const p=n[r];n[r]=f,f+=p}for(let r=d;r<c;r++)a[n[e[r]]++]=r},l=Math.min(s,368e3);i(0,l),i(l,s);const h=new Float32Array(s*4);for(const d of Object.values(o.attributes)){if(!d.isInstancedBufferAttribute)continue;const{array:c,itemSize:r}=d;for(let f=0,p=0;f<s;f++){let v=a[f]*r;for(let m=0;m<r;m++)h[p++]=c[v++]}c.set(h.subarray(0,s*r))}o.setAttribute("rank",new mo(a,1))}const f0="vec3(.147,.053,.049)",da=`
${Or}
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
const vec3 lipInterior=${f0};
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
}`;function d0(o,t,s){const a=Math.ceil(t.instanceCount/2048),e=new so(2048,a,{type:no,depthBuffer:!1,minFilter:Wt,magFilter:Wt}),i=new bs;i.setAttribute("position",new ws([0,0,0],3)),i.setAttribute("home",t.getAttribute("home")),i.setAttribute("st",t.getAttribute("st")),i.setAttribute("auricle",t.getAttribute("auricle")),i.instanceCount=t.instanceCount;const l=new Et({uniforms:{maskTex:s.maskTex,follicles:s.follicles,jaw:{value:0},size:{value:new sn(2048,a)}},toneMapped:!1,depthWrite:!1,depthTest:!1,vertexShader:da+`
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
   void main(){gl_FragColor=dye;}`}),h=new zo,d=new Yo,c=new Qo(i,l);c.frustumCulled=!1,h.add(c),s.coatAtlas={value:e.texture};let r=!1;return o.domElement.addEventListener("webglcontextrestored",()=>{r=!1}),()=>{if(r)return;const f=o.getRenderTarget();try{o.setRenderTarget(e),o.render(h,d),r=!0}finally{o.setRenderTarget(f)}}}function u0(o){const{rest:t,normal:s}=o;let n=7439637;const a=()=>(n=Math.imul(n,16807)>>>0)/4294967296,e=Array.from({length:128},()=>[]);function i(l,h,d,c,r,f,p){let v=1/0,m=-1;for(let M=0;M<t.count;M++){const L=t.getX(M)-l,E=t.getY(M)-h,F=t.getZ(M)-d,I=L*L+E*E+F*F;I<v&&s.getX(M)*l+s.getY(M)*h>.08&&(v=I,m=M)}if(m<0||v>.009)return;l=t.getX(m),h=t.getY(m),d=t.getZ(m);const x=s.getX(m),u=s.getY(m),g=s.getZ(m),w=-c*u-g,k=-x*w,z=-c-u*w,T=-1-g*w,A=1/Math.hypot(k,z,T),R=(u*T-g*z)*A,S=(g*k-x*T)*A,y=(x*z-u*k)*A,b=(a()-.5)*.66-Math.sign(l)*.344;for(let M=0;M<r;M++){const L=(M-(r-1)*.5)*f,E=L*.038,F=.052*f*(a()-.5)+L*.014,I=d+E*T*A+F*y,O=(.0074+.0061*a())*f,G=f*(.058+.063*a()),B=(a()-.5)*10,P={x:l+E*k*A+F*R,y:h+E*z*A+F*S,z:I,ax:k*A,ay:z*A,az:T*A,bx:R,by:S,bz:y,angle:b+L*.092+.36*(a()-.5),curve:B,span:G,width:O,level:p*(.62+.56*a()),phase:a()*6.283,fork:(M+r)%3},Q=l<0?0:64;for(let te=0;te<64;te++){const V=te*.02-.51-I;Math.abs(V)<G*1.21+.018&&e[Q+te].push(P)}}}for(const l of[-1,1])i(.146*l,.177,.374+.032*l,.38,5,1.08,.81),i(.201*l,.104,.294-.027*l,.53,4,.9,.84),i(.23*l,.013,.241+.025*l,.87,3,.8,.97),i(.156*l,.184,.146+.025*l,.42,3,.83,.64),i(.209*l,.092,.011+.019*l,.74,4,1.13,.83),i(.211*l,-.017,.097-.021*l,1.06,4,.96,.86),i(.216*l,-.112,-.032+.03*l,.64,3,.81,.76),i(.19*l,.148,-.087-.013*l,.41,2,.85,.59),i(.216*l,.026,-.184+.011*l,.28,4,.95,1.03),i(.207*l,-.105,-.23+.034*l,.97,4,.77,.79),i(.183*l,.136,.531-.01*l,1.36,3,1.13,.81),i(.202*l,.033,.466+.028*l,1.74,4,.91,.73),i(.119*l,.205,.245+.042*l,.24,4,1.03,1.08),i(.143*l,.196,.018-.013*l,.27,3,1.24,.912),i(.205*l,.092,.177+.04*l,.83,5,1.3,.96),i(.205*l,.043,-.112-.034*l,.44,4,1.39,.9),i(.202*l,-.077,.183-.03*l,1.17,5,1.09,.864),i(.203*l,.058,-.286+.025*l,.63,3,1.18,.81),i(.182*l,.117,.415-.034*l,.91,3,1.17,.84);return function(h,d,c,r){if(h.z<-.395||h.z>.69||h.y<-.245||h.y>.309||Math.abs(h.x)<.046)return;const f=e[(h.x<0?0:64)+Math.floor((h.z+.52)*50)];let p=0,v=0,m=0;for(const x of f){const u=h.x-x.x,g=h.y-x.y,w=h.z-x.z,k=(u*u+g*g+w*w)/(x.span*x.span);if(k>1)continue;const z=u*x.bx+g*x.by+w*x.bz,T=u*x.ax+g*x.ay+w*x.az+z*(x.angle+x.curve*z);if(Math.abs(T)>4*x.width)continue;const A=x.phase+87*z,R=(T+.78*d)/x.width+.33*Math.sin(A)+.21*Math.sin(2.31*A),S=x.level*(1-k)**1.47*(.83+.32*Math.sin(z*138-x.phase)),y=R+(x.fork===1?1:-1)*(4.8*z/x.span+.32*x.fork),b=S*Math.exp(-R*R),M=S*Math.exp(-.62*(R+1.62)**2),L=x.fork?S*Math.exp(-y*y):0;p+=.9*M-.92*b-.4*L,v+=2.19*R*b-.35*M+y*L,m+=b*Math.sin(A)+.39*M*Math.cos(A)+.67*L}c[r]=Math.max(-1,Math.min(1,p)),c[r+1]=Math.max(-1,Math.min(1,v)),c[r+2]=Math.max(-1,Math.min(1,m))}}function p0(o){const t=u0(o),s=o.strand,n=o.normal.array,a=new Float32Array(65536*4);let e=85997;for(let z=0;z<a.length;z++)e=Math.imul(1664525,e)+1013904223>>>0,a[z]=e/4294967296-.5;let i=0,l=0,h=0,d=0,c=0,r=0;function f(z,T,A){const R=Math.floor(z),S=Math.floor(T),y=Math.floor(A);let b=5,M=5,L=0;for(let F=0;F<8;F++){const I=R+(F&1),O=S+(F>>1&1),G=y+(F>>2),B=(I*29287+O*8017+G*22067&65535)*4,P=I-z+a[B]*.81,Q=O-T+a[B+1]*.81,te=G-A+a[B+2]*.81,V=P*P+Q*Q+te*te;V<b?(M=b,b=V,L=B,d=P*i+Q*l+te*h):V<M&&(M=V)}const E=Math.min(1,Math.sqrt(M)-Math.sqrt(b));c=.95*a[L+3]+.91*E-.29,r=a[L+1]+a[L]*.37}const p=[];function v(z,T,A,R,S,y,b,M,L,E,F=0){const I=1/Math.hypot(R,S,y),O=p.length*9+256;p.push({x:z,y:T,z:A,dx:R*I,dy:S*I,dz:y*I,span:b*.917,depth:M,w:L*.91,curve:E,bank:F,seed:6*a[O],hinge:a[O+2]*.052})}v(-.052,.212,.778,.34,-1,.32,.123,.95,.011,2.36,.042),v(.054,.237,.778,-.22,-1,.44,.118,.79,.009,-1.94,-.136),v(.037,.19,.77,-.36,-1,.21,.111,.95,.012,-1.79,.15),v(-.023,.161,.773,.33,-1,.039,.083,.77,.008,-2.7,.14),v(-.099,.13,.736,-.15,-1,-.32,.098,.69,.011,1.8),v(.079,.137,.742,-.59,-1,.11,.124,.88,.01,-1.92,.071),v(.009,.097,.758,-.34,-1,-.23,.092,.67,.011,-.87,.219);for(const z of[-1,1]){const T=z;v(.156*T,.217+.023*T,.676,.29*T,-1,-.41,.105,.77,.012,2.18,.21),v(.174*T,.173-.019*T,.662,.21*T,-1,-.63,.104,.7,.011,1.28,-.22),v(.186*T,.146-.016*T,.638,.14*T,-1,-.82,.086,.57,.009,-1.13,.13),v(.216*T,.168,.433,.11*T,-.59,-1,.166,.83,.012,1.4),v(.212*T,.126+.02*T,.395,.23*T,-.59,-1,.094,.69,.009,2.7),v(.222*T,.055,.345-.012*T,.13*T,-.24,-1,.124,.63,.013,-.51),v(.232*T,-.02,.386,.11*T,-.12,-1,.106,.72,.011,-1.06),v(.217*T,.183,.236+.019*T,-.24*T,-.78,-1,.146,.52,.016,1.8),v(.209*T,.138,.201,-.33*T,-.69,-1,.098,.5,.011,1.86),v(.187*T,.207,.083,.09*T,-.91,-1,.112,.47,.01,-1.21),v(.211*T,.046,.175+.03*T,.12*T,-.51,-1,.101,.48,.015,-1.32),v(.2*T,-.019,.13,.28*T,-.54,-1,.128,.56,.011,-2.52),v(.196*T,-.043,.066+.021*T,.16*T,-.67,-1,.113,.48,.009,-.91),v(.182*T,-.084,-.048,.19*T,-.39,-1,.152,.78,.014,-2.05,.12),v(.203*T,-.021,-.125,.71*T,-.25,-1,.167,.92,.014,-2.37,.18),v(.219*T,.064,-.184,.17*T,-.47,-1,.096,.68,.009,-1.14),v(.216*T,-.07,-.229,-.11*T,-1,-.29,.106,.49,.012,1.39),v(.2*T,-.173,-.25,-.11*T,-1,-.51,.089,.61,.01,-1.2),v(.24*T,-.096,.487,.26*T,-1,-.05,.105,.7,.011,1.97),v(.215*T,-.155,.423,.21*T,-1,-.21,.081,.53,.009,2.64);for(let A=0;A<31;A++){const R=z===1?0:311,S=R+A*7,y=.077+a[S]*.377,b=.175+a[S+1]*.932,M=T*(.222-.59*y*y);v(M,y,b,a[S+2]*.63,-.56+a[S+3],-1,.056+.057*a[S+4],.39+.38*a[S+5],.008+.005*a[S+6],5*a[S+7])}}const m=Array.from({length:96},()=>[]);for(const z of p)for(let T=0;T<48;T++){const A=T*.03-.52;A>z.z+z.span||A+.03<z.z-z.span||(z.x+z.span>0&&m[T].push(z),z.x-z.span<0&&m[T+48].push(z))}const x=[[-.079,.676,.098,.128,.64],[-.064,.741,.071,.108,.71],[-.049,.693,.112,.087,.83],[-.04,.635,.067,-.049,.65],[-.031,.747,.082,.094,.76],[-.022,.684,.101,.018,.75],[-.008,.725,.113,-.029,.95],[.004,.673,.088,-.103,.55],[.011,.743,.065,.041,.72],[.023,.699,.121,-.091,.8],[.039,.671,.084,-.132,.87],[.047,.743,.077,-.032,.63],[.057,.688,.083,-.142,.95],[.062,.765,.063,-.117,.53],[.079,.724,.082,-.179,.69],[.088,.655,.068,-.279,.58]];function u(z,T,A,R){let S=0,y=0;const b=Math.min(1,(A.y-.516)/.068),M=A.x+.0034*Math.sin(38*A.z+29*A.x)+.0014*Math.sin(89*A.z+117*A.x)+.58*R,L=A.z-.41*(A.y-.612);for(const[E,F,I,O,G]of x){const B=(L-F)/I;if(Math.abs(B)>=1)continue;const P=(M-E-O*(L-F))/.0045;if(Math.abs(P)>3.8)continue;const Q=(.93+.24*Math.sin(147*E))*b*G*(1-B*B)**1.36,te=Math.exp(-P*P);S+=Q*(.48*Math.exp(-((P-1.41)**2)*.76)-te),y-=Q*1.63*P*te}z[T]=Math.max(-.84,Math.min(.78,S)),z[T+1]=.19*S,z[T+2]=Math.max(-.88,Math.min(.88,y))}const g=[[.085,.427,.056,-.044,.69],[.127,.412,.074,.12,.85],[.175,.395,.055,.063,.83],[.101,.377,.061,.087,.67],[.16,.361,.085,.245,.92],[.097,.348,.062,-.046,.65],[.155,.324,.079,.256,.73],[.094,.305,.074,-.029,.48]];function w(z,T,A,R){const S=Math.sign(A.x),y=.79*Math.abs(A.x)+.68*(.918-A.z),b=A.y-.002*S+.001*Math.sin(119*y-38*A.y+S)+.64*R;let M=0,L=0;for(const[E,F,I,O,G]of g){const B=y-E,P=B/I;if(Math.abs(P)>=1)continue;const Q=(b-F-O*B-1.24*B*B+.0014*Math.cos(84*y+F*271+S))/.0048;if(Math.abs(Q)>4)continue;const te=.274*G*(1-P*P)**1.23*(.77+.28*Math.sin(63*B+230*F+S)),V=Math.exp(-.92*Q*Q);M+=te*(.86*Math.exp(-.6*(Q-1.33)**2)-.93*V),L+=te*Q*V*2.4}z[T]=M,z[T+1]=-.24*M,z[T+2]=S*L}function k(z,T,A,R){const{x:S,y,z:b}=A;if(y>.516&&Math.abs(S)<.129&&b>.474&&b<.933)return u(z,T,A,R);if(y>.273&&y<.47&&Math.abs(S)>.029&&b>.709)return w(z,T,A,R);if(y<-.325||y>.321||b<-.432||b>.801)return;let M=0,L=0,E=0;for(const F of m[Math.floor((b+.52)/.03)+(S>=0?0:48)]){const I=S-F.x,O=y-F.y,G=b-F.z,B=I*I+O*O+G*G;if(B>=F.span*F.span)continue;const P=I*F.dx+O*F.dy+G*F.dz,Q=I*i+O*l+G*h,te=P+F.curve*Q*Q+F.bank*Q+R;if(Math.abs(te)>F.w*4.8)continue;const V=F.seed+Q*71,X=.37*Math.sin(V)+.214*Math.sin(181*Q+V)+.21*Math.sin(39*Q-V*.34),W=te/F.w+X;if(Math.abs(W)>4.2)continue;const ne=F.depth*(1-B/(F.span*F.span))**1.36*(.82+.23*Math.sin(126*Q-F.seed)),ee=W+(Q-F.hinge)*(3.6+F.seed*1.38)/F.span-1.1;if(Math.abs(ee)<3.8){const j=ne*Math.exp(-ee*ee*.82);M-=.53*j,E+=ee*j}const Z=ne*Math.exp(-W*W*.94),re=ne*Math.exp(-((W-1.58)**2)*.5);M+=.73*re-1.07*Z;const C=1.87*W*ne*Math.exp(-.71*W*W);L+=C,E+=C*(F.dx*i+F.dy*l+F.dz*h)}z[T]=Math.min(.94,Math.max(-1,M)),z[T+1]=Math.min(.93,Math.max(-.93,L)),z[T+2]=Math.min(.68,Math.max(-.68,E))}return function(T,A,R,S,y,b,M,L){let E=0,F=0,I=0,O=0,G=0,B=0;for(let he=0;he<3;he++){const de=S[A+he]*3,ie=y[A+he];O+=n[de]*ie,G+=n[de+1]*ie,B+=n[de+2]*ie,E+=s[de]*ie,F+=s[de+1]*ie,I+=s[de+2]*ie}const P=G*I-B*F,Q=B*E-O*I,te=O*F-G*E,V=1/Math.sqrt(.019+P*P+Q*Q+te*te);i=P*V,l=Q*V,h=te*V;const X=R.x+.011*Math.sin(21*R.z+15*R.y),W=R.y+.008*Math.cos(31*R.x-16*R.z),ne=R.z+.018*Math.sin(17*R.y+21*R.x+4.7*R.z),ee=Math.max(0,Math.min(1,(.042-b)/.029));f(22*X+72,24*W+61,ne*18.1);const Z=r,re=c,C=d;f(78*X,92*W,65*ne);const j=d,D=r,Y=c;f(183*X,209*W,ne*154),T[A]=(.293*C+.207*j)*(1-ee)+(.206*j+.152*d)*ee,T[A+1]=(.84*Z+.48*D)*(1-ee)+(.66*D+.56*r)*ee,T[A+2]=(.32*re+.7*Y+.41*c)*(1-ee)+(.39*Y+.62*c)*ee;const ae=.004*Z+.0032*D+.0015*r;k(M,A,R,ae),t(R,ae,L,A)}}function m0(o,t,s){const i=new so(3072,3072,{format:ra,type:no,generateMipmaps:!0,minFilter:Zo,magFilter:Nt}),l=new so(512,s,{depthBuffer:!1,minFilter:Wt,magFilter:Wt}),h=new Yo(-1,1,1,-1,.1,5),d=new zo,c=new zo,r=[],f=[],p=[];for(let u=0;u<16;u++){const g=1-(u+.5)*2/16,w=Math.sqrt(1-g*g),k=u*2.399963+.71,z=new at(Math.cos(k)*w,g,Math.sin(k)*w),T=new Yo(-1.83,1.83,1.83,-1.83,.15,4.85);T.position.copy(z).multiplyScalar(2.5),T.lookAt(0,0,0),T.updateMatrixWorld();const A=new Ft().multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse);f.push(A),p.push(z),r.push(T)}const v=new Jt(o.geometry,new Et({side:ko,toneMapped:!1,vertexShader:`void main(){
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`void main(){
    float z=gl_FragCoord.z*2.-1.;
    gl_FragColor=vec4(z,z*z,0.,1.);
  }`}));v.frustumCulled=!1,d.add(v);const m=new Mo;m.setAttribute("position",o.geometry.attributes.position),m.setAttribute("normal",o.geometry.attributes.normal);const x=new Qo(m,new Et({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{depthAtlas:{value:i.texture},views:{value:f},dirs:{value:p}},vertexShader:`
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
   void main(){gl_FragColor=access;}`}));return x.frustumCulled=!1,c.add(x),t.hemisphere={value:l.texture},u=>{const g=u.getRenderTarget(),w=u.autoClear,k=u.getClearColor(new fo),z=u.getClearAlpha();try{u.autoClear=!1,i.viewport.set(0,0,4*768,4*768),u.setRenderTarget(i),u.setClearColor(16777215,1),u.clear();for(let T=0;T<16;T++)i.texture.generateMipmaps=T===15,i.viewport.set(T%4*768,Math.floor(T/4)*768,768,768),u.setRenderTarget(i),u.render(d,r[T]);u.setRenderTarget(l),u.clear(),u.render(c,h)}finally{u.setRenderTarget(g),u.setClearColor(k,z),u.autoClear=w}}}const Pi=1.155;function g0(o,t){const s=.398-.005*(o/.029)**2-.0021*Math.exp(-((o/.006)**2)),n=Math.min(1,Math.max(0,(o+.002)/.03)),a=.362+.02*n*n*(3-2*n);return Math.min(t-a,s-t,.0318-o-.39*Math.abs(.39-t))}const y0="mix(vec3(.29,.395,.285),vec3(.515,.552,.421),smoothstep(.373,.388,p.y))",x0=`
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
 float x=${Pi}*abs(p.x),y=p.y;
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
 return planum(p,N,worldPoint,color,light,${y0});
}
`,w0=` vec3 comb=guide-n*dot(n,guide);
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
`,pa=ci+da+fa+Yn+Ws+`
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
${w0}`,Ya=`
 vec3 side=normalize(cross(view.xyz,strand));
 float pixel=-2.*view.z/(screenHeight*projectionMatrix[1][1]);
 float shortCoat=1.-smoothstep(.012,.046,length0);
 float width=mix(.000255,.000155,shortCoat)*(.88+seed*.23+.16*top+.36*down);
 float taper=1.-smoothstep(visibleRoots*.91,visibleRoots,rank);
 float radius=max(width,pixel*.349)*taper*smoothstep(.00009,.00046,length0);
 view.xyz+=side*position.x*radius*(1.-.92*u);
 gl_Position=projectionMatrix*view;
`,v0=`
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
`,b0=`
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
`;function k0(o){const t=new bs,s=new Float32Array(256*21),n=new Uint16Array(256*15);for(let a=0;a<256;a++){s.set(o.attributes.position.array,21*a);for(let e=0;e<15;e++)n[15*a+e]=a*7+o.index.getX(e)}return t.setAttribute("position",new Kt(s,3)),t.setIndex(new Kt(n,1)),t.instanceCount=Math.ceil(o.instanceCount/256),t}const M0=`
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
  ${Ya.slice(0,Ya.indexOf(" view.xyz+="))}
  vec2 dx=side.xy*radius*(1.-.92*u);
  knots[i]=uvec4(floatBitsToUint(view.xyz),packHalf2x16(dx*1024.));
 }
 ivec2 texel=ivec2(gl_VertexID%2048,gl_VertexID/2048);
 gl_Position=vec4((vec2(texel)+.5)*2./vec2(textureExtent)-1.,0.,1.);
 gl_PointSize=1.;
}
`;function z0(o,t,s,n){const a=Math.ceil(t.instanceCount/2048),e=new so(2048,a,{type:no,count:4,depthBuffer:!1,minFilter:Wt,magFilter:Wt});s.envelope={value:null};const i=new Mo;for(const k of["home","tri","bc","st","gene","ao","rank","lock","part","swath"]){const z=t.getAttribute(k);z.stride=z.itemSize,i.setAttribute(k,new la(z,z.stride,0,z.normalized))}i.setAttribute("position",i.getAttribute("home"));const l=`
 varying vec3 tones[4];
 `+pa.replace("centroid varying vec3 tint;","vec3 tint;").replace("float u=position.y;","float u;")+`
 float homeLoft=loft;
 const float knot[4]=float[4](0.,.36,.71,1.);
 for(int i=0;i<4;i++){
  u=knot[i];loft=homeLoft;
  ${ua}
  ${v0.replaceAll("gl_InstanceID","gl_VertexID")}
  tones[i]=tint;
 }
 ivec2 texel=ivec2(gl_VertexID%2048,gl_VertexID/2048);
 gl_Position=vec4((vec2(texel)+.5)*2./vec2(2048.,${a}.)-1.,0.,1.);
 gl_PointSize=1.;
}`,h=new Et({uniforms:s,vertexShader:l,depthTest:!1,depthWrite:!1,toneMapped:!1,fragmentShader:`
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
 `}),d=new so(2048,a,{type:ti,format:Ji,count:4,depthBuffer:!1,minFilter:Wt,magFilter:Wt}),c=new Mo;for(const[k,z]of Object.entries(i.attributes))c.setAttribute(k,z);const r=new Qo(c,new Et({uniforms:s,vertexShader:M0.replaceAll("textureExtent","2048.,"+a+"."),glslVersion:er,fragmentShader:`
   flat in highp uvec4 knots[4];
   layout(location=0) out highp uvec4 a;
   layout(location=1) out highp uvec4 b;
   layout(location=2) out highp uvec4 c;
   layout(location=3) out highp uvec4 d;
   void main(){a=knots[0];b=knots[1];c=knots[2];d=knots[3];}
  `,depthTest:!1,depthWrite:!1,toneMapped:!1}));r.frustumCulled=!1,r.matrixAutoUpdate=!1;const f=new zo;f.add(r);for(let k=0;k<4;k++)s["knots"+k]={value:d.textures[k]};s.endRoot={value:t.instanceCount};const p=4,v=new Uint32Array(t.instanceCount);let m=0;const x=[];for(let k=0;k<p;k++){x.push(m);for(let z=k;z<v.length;z+=p)v[m++]=z}x.push(m),i.setIndex(new Kt(v,1));const u=new Qo(i,h);u.matrixAutoUpdate=!1,u.frustumCulled=!1;const g=new zo;g.add(u);for(let k=0;k<4;k++)s["tone"+k]={value:e.textures[k]};let w=-1;return n.domElement.addEventListener("webglcontextrestored",()=>{w=-1}),(k,z)=>{o.updateWorldMatrix(!0,!1),u.matrix.copy(o.matrixWorld),u.matrixWorldNeedsUpdate=!0;const T=n.getRenderTarget(),A=n.autoClear;w<0||z>.25?i.setDrawRange(0,t.instanceCount):i.setDrawRange(x[w],x[w+1]-x[w]),w=(w+1)%p;try{r.matrix.copy(u.matrix),r.matrixWorldNeedsUpdate=!0,n.autoClear=!1,n.setRenderTarget(d),n.render(f,k),n.setRenderTarget(e),n.render(g,k)}finally{n.autoClear=A,n.setRenderTarget(T)}}}const T0=`
centroid varying vec3 tint;

void main(){
 gl_FragColor=vec4(tint,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function A0(o){return()=>(o=Math.imul(o^o>>>16,73244475),o=Math.imul(o^o>>>16,73244475),o=(o^o>>>16)>>>0,o/4294967296)}function S0(o,t,s){const{rest:n}=t,a=Yr(o.geometry,n);s=t.toeOcclusion?.(s)??s;for(let e=0;e<n.count;e++){const i=_(.734,.815,n.getZ(e))*_(.277,.379,n.getY(e));s[e]=Math.round(Se(s[e],246,xe(i,.91*a[2*e])))}return o.geometry.setAttribute("rootAO",new tr(s,1,!0)),{shell:a,shade:s}}function R0(o){const t=A0(63121471);for(let s=0;s<o;s++)t(),t(),t(),t()>=.36&&t(),t(),t(),t(),t();return t}function L0(o,t,s,n,a=0,e=null){const{rest:i}=t,{shell:l,shade:h}=S0(o,t,s),d=p0(t),c=R0(a),r=o.geometry,f=r.index.array,p=r.attributes.coatSite.array,v=new bs,m=new Float32Array(2*n),x=new Float32Array(3*n),u=new Float32Array(n),g=new Float32Array(3*n),w=new Float32Array(3*n),k=new Float32Array(n*3),z=new Float32Array(3*n),T=new Float32Array(3*n),A=new Float32Array(2*n),R=new Float32Array(4*n),S=ve(),y=ve(),b=ve(),M=ve();let L=0;const E=new Float32Array(f.length/3),F=E.slice(),I=new Float32Array(n);for(let B=0;B<f.length;B+=3){S.fromBufferAttribute(i,f[B]),y.fromBufferAttribute(i,f[B+1]),b.fromBufferAttribute(i,f[B+2]);const P=Re(S.x+y.x+b.x)/3,Q=(S.y+y.y+b.y)/3,te=(S.z+y.z+b.z)/3,V=y.sub(S).cross(b.sub(S)).length(),X=_(.083,.036,ho(P-.088,(Q-.474)*1.23))*_(.778,.839,te),W=_(.176,.314,Q)*_(.543,.831,te),ee=1+3.25*(_(.53,.595,Q)*_(.098,.154,P))+1.1*_(-.53,-.627,Q)+1.2*_(-.47,-.59,te)+6.2*W+16*X;F[B/3]=1/ee,L+=V*ee,E[B/3]=L}const O=new Uint32Array(65536),G=E.length-1;for(let B=0,P=0;B<O.length;B++){const Q=B/O.length*L;for(;P<G&&E[P]<Q;)P++;O[B]=P}for(let B=0;B<n;B++){const P=c(),Q=P*L;let te=O[Math.floor(P*O.length)];for(;te<G&&E[te]<Q;)te++;I[B]=F[te];const V=te*3;let X=c(),W=c();X+W>1&&(X=1-X,W=1-W);const ne=B*2;M.setScalar(0);for(let pe=0;pe<3;pe++){let me=f[V+pe],Le=pe===0?X:pe===1?W:1-X-W;u[B]+=h[me]*Le/255,z[3*B+pe]=me,T[3*B+pe]=Le,M.addScaledVector(S.fromBufferAttribute(i,me),Le),m[ne]+=Le*l[2*me],m[ne+1]+=Le*l[2*me+1],A[ne]+=Le*p[2*me],A[ne+1]+=Le*p[2*me+1]}M.toArray(k,3*B);const{x:ee,y:Z,z:re}=M,C=_(-.485,-.57,re)*_(.138,.05,Re(ee)),j=_(.623,.87,re)*_(.156,.34,Z),D=_(.49,.613,Z)*_(.074,.143,Re(ee)),Y=_(.17,.54,re)*_(.845,.639,re)*_(-.345,.126,Z),ae=_(-.111,-.498,Z),he=c()<.36,de=he?-1:c()**7;let ie=.055+.009*Y-.032*ae;ie*=1-.077*ae*_(-.647,-.543,Z),ie=Se(ie,.049-.009*A[ne+1],C),ie=Se(ie,.0095,_(-.558,-.627,Z)*_(.005,.054,re-(re>0?.537:-.405))),re<-.426&&re>-.496&&A[ne]<.1&&(ie*=Se(.043,1,_(.016,.063,ho(ee,(Z-.017)*1.23)))),ie=Se(ie,.0081,j),ie=Se(ie,.0175,_(.467,.585,Z)*_(.54,.689,re));const ge=_(.518,.612,Z)*_(.496,.615,re)*_(.151,.073,Re(ee));if(ie=Se(ie,.0215,ge),ie=Se(ie,.009,D),D>0){const pe=m[ne];ie*=1-.68*pe*_(.002,.022,.225-Re(ee));const me=di(ee,Z);let Le=0,Me=0;for(let Fe=0;Fe<3;Fe++)Le+=t.normal.getZ(z[3*B+Fe])*T[3*B+Fe],Me+=t.normal.getX(z[3*B+Fe])*T[3*B+Fe];const Pe=_(.652,.693,re)*_(.145,.187,Re(ee))*_(-.04,.49,Le),je=pi(me,Z,re,Le,Math.sign(ee)*Me),Ce=Z+.42*me+.005*ye(129*ee+41*Z)+.002*ye(274*ee),ue=qt(-(((Ce-.586)/.014)**2))+.62*qt(-(((Ce-.611)/.009)**2))+.81*qt(-(((Ce-.63)/.013)**2))+.48*qt(-(((Ce-.658)/.012)**2));ie+=je*(.004+ue*(he?.004:.011+.064*de));const K=ui(ee,Z,re,Le),ot=ye(101*Z-45*Re(ee)+.71*ye(178*Z+22*ee)),_e=_(.02,.06,-me);ie+=K*_e*(.726+.106*ot)*(he?.004:.019+.048*de);const qe=Ce-.59+.18*(Re(ee)-.19)+.002*ye(87*ee),Ue=Pe*_(.212,.18,Re(ee))*qt(-((qe/.009)**2));ie+=Ue*(.006+.023*de);const We=Z-.561+.32*(Re(ee)-.186)+.003*ye(213*ee+36*Z),Ee=Pe*qt(-((We/.013)**2))*_(.134,.2,Re(ee));ie+=Ee*(he?.003:.017+.028*de)}ie=Se(ie,.019,_(.52,.731,re)*_(.255,.442,Z)*_(.115,.19,Re(ee))*(1-D));const se=_(.704,.874,re)*_(.209,.292,Z)*_(.381,.326,Z);ie=Se(ie,.014+.004*_(.337,.294,Z),se);const U=_(.68,.809,re)*_(.93,.853,re)*_(.19,.254,Z)*_(.367,.304,Z);ie*=1-.055*U;const J=_(.514,.707,re)*_(.874,.765,re)*_(.071,.205,Z)*_(.42,.286,Z);ie=Se(ie,.032,J*.87*(1-.26*U));const oe=_(.505,.701,re)*_(.868,.754,re)*_(-.02,.13,Z)*_(.327,.236,Z);ie=Se(ie,.041,oe*.82);const N=_(.038,.117,Re(ee))*_(.72,.844,re)*_(.264,.34,Z)*_(.475,.4,Z);if(ie+=N*(.0025+.008*de),re>.765){const pe=Re(ee),me=pe*Pi,Le=g0(me,Z),Me=_(.389,.401,Z),Pe=Me*(63e-5*ye(1203*ee)+32e-5*ye(1901*ee+656*Z));ie*=1-_(-.008,8e-4+.0012*Me,Le+Pe);const je=So(pe),Ce=Z-je,ue=_(.86,.919,re)*_(.409,.372,Z)*_(.309,.342,Z),K=.47*ye(989*ee+423*Z)+.31*ye(1807*ee-1408*Z)+.22*ye(3022*ee+2629*Z);ie*=1-ue*(.246-.194*K-.255*xe(0,de));const ot=_(.002,-.004,Ce)*_(.043,.016,pe),_e=_(.0039+.0019*K+.00242*ot,48e-5+88e-5*ot,Re(Ce))*_(.056,.029,pe),qe=_(.0046+86e-5*K,.0013,pe)*_(.334,.344,Z)*_(.38,.365,Z);if(ie*=1-.997*_(.869,.913,re)*xe(_e,qe),A[ne]<0){const We=Re(A[ne+1])+41e-5*ye(Z*549+ee*1882)+32e-5*ye(ee*679+re*546)+29e-5*ye(789*ee+927*Z),Ee=_(.466,.485,Z-.147*(pe-.084)),$e=_(.001,.0027,We)*_(.0084,.003,We)*Ee*(.001+.004*de)*(.63+.31*ye(962*ee)+.27*ye(Z*653+ee*461));ie=Se(.0032,ie,_(.001,.013,We))*_(53e-5,.0021,We)+$e,A[ne]<=-1&&(ie=0)}}d(w,3*B,M,z,T,ie,g,x),ie*=s0(ee,Z,re,w,3*B);const fe=c(),ce=w[3*B+1],we=.48+.3*_(.01,.059,ie)+.22*C,le=he?.52+.24*c():.979+we*(.159*(c()-.5)+.192*de+.116*ce+.219*w[3*B+2]);R[4*B]=fe,R[4*B+1]=ie*le,R[4*B+2]=(c()+c()-1)*.075+.052*ce,R[4*B+3]=de,e&&(B+1&32767)===0&&e(B+1)}return e&&n%32768&&e(n),v.setAttribute("rate",new mo(I,1)),v.setAttribute("auricle",new mo(m,2)),v.setAttribute("part",new mo(g,3)),v.setAttribute("swath",new mo(x,3)),v.setAttribute("lock",new mo(w,3)),v.setAttribute("ao",new mo(u,1)),v.setAttribute("home",new mo(k,3)),v.setAttribute("tri",new mo(z,3)),v.setAttribute("bc",new mo(T,3)),v.setAttribute("st",new mo(A,2)),v.setAttribute("gene",new mo(R,4)),v.setAttribute("position",new ws([-1,0,0,1,0,0,-1,.36,0,1,.36,0,-1,.71,0,1,.71,0,0,1,0],3)),v.setIndex([0,1,2,2,1,3,2,3,4,4,3,5,4,5,6]),v.instanceCount=n,{h:v,total:L}}function Fl(o,t,s,n,a,e,i){const{rest:l,rows:h,texture:d}=t,c=innerWidth<640?129e4:223e4,{h:r,total:f}=L0(o,t,a,c);h0(r);const p=new Et({vertexShader:b0,fragmentShader:T0,side:ko,uniforms:{...s.canopy,...i,floorMap:{value:s.floorProbe.texture},foldState:{value:ve()},jaw:{value:0},maskTex:{value:n},follicles:{value:n0()},frames:{value:d},rows:{value:h},sun:{value:s.sun.position},screenHeight:{value:1},visibleRoots:{value:c}}}),v=new Jt(k0(r),p);v.frustumCulled=!1,o.add(v);const m=Dr(o,p.uniforms),x=d0(e,r,p.uniforms),u=m0(o,p.uniforms,h),g=pa+ua,w=t0(o,{geometry:r},p.uniforms,g),k=l0(o,r,p.uniforms,g,f*.5,o.parent);o.material=new Et({uniforms:p.uniforms,vertexShader:fa+Yn+Ws+`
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
   }`,fragmentShader:ci+da+Ws+x0+`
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
   }`});const z=z0(o,r,p.uniforms,e),T=h*512*4*3,A=d.image.data,R=new Float32Array(l.count*3),S=new Float32Array(l.count*3),y=S.slice(),b=new Float32Array(l.count);for(let G=0;G<l.count;G++){const B=l.getZ(G),P=l.getY(G),Q=_(.56,.822,B)*_(.17,.331,P),te=_(-.12,-.61,P);b[G]=(.108+.054*_(-.39,-.68,B))*(1-.97*Q)*(1-.89*te)}let M=-1;e.domElement.addEventListener("webglcontextrestored",()=>{M=-1});let L=!1;const E=new sn,{delta:F,pull:I}=t.brush,O=i0(t);return function(B,P,Q,te){p.uniforms.envelope.value=te,m(),p.uniforms.jaw.value=B.jaw,p.uniforms.foldState.value.set(.63*B.lie+.42*B.sit-.26*B.stretch,.3+.25*B.sit+.24*B.lie+.42*B.sleep+.46*B.pitch-.3*B.chin,.47*B.yaw),p.uniforms.screenHeight.value=e.getDrawingBufferSize(E).y;const V=Q.position.distanceTo(o.parent.position);p.uniforms.visibleRoots.value=Math.round(c*Se(1,.74,_(5.5,8.5,V)));const X=B.contact?.current(),W=1/xe(1e-8,F.lengthSq()),ne=B.contact?.pressure??1,ee=48-14*ne,Z=qt(-P*24),re=qt(-P*3.9),C=qt(-P*24),j=qt(-P*11),D=1/xe(.005,P);O.update(B);const Y=o.parent.matrix.elements;for(let ae=0;ae<l.count;ae++){const he=ae*4,de=ae*3,ie=he+T;let ge=0,se=0,U=0,J=0;if(X){se=A[he]-X.x,U=A[he+1]-X.y,J=A[he+2]-X.z;const K=Ie(1,xe(0,-(se*F.x+U*F.y+J*F.z)*W));se+=K*F.x,U+=K*F.y,J+=K*F.z;const ot=se*se+U*U+J*J;if(ot*ee<1){const _e=he+h*512*4,qe=A[_e]*se+A[_e+1]*U+A[_e+2]*J,Ue=1-_(.03,.089,qe);ge=xe(0,1-ee*ot)*(1-.24*K)*Ue*ne}}const oe=A[he],N=A[he+2],fe=Y[0]*oe+Y[8]*N+Y[12],ce=A[he+1],ze=Y[2]*oe+Y[10]*N+Y[14],we=(fe-S[de])*D-y[de],le=(ce-S[de+1])*D-y[de+1],pe=(ze-S[de+2])*D-y[de+2];S[de]=fe,S[de+1]=ce,S[de+2]=ze,L&&(y[de]+=we*(1-j),y[de+1]+=le*(1-j),y[de+2]+=pe*(1-j));const me=L?-b[ae]*(1-ge)/Math.sqrt(1+.42*(we*we+le*le+pe*pe)):0,Le=(we*Y[0]+pe*Y[2])*me,Me=le*me,Pe=(we*Y[8]+pe*Y[10])*me,je=xe(ge*ge,A[ie+3]*re),Ce=ge?24:Se(24,4.8,Ie(1,je*2.72)),ue=ge?Z:je>1e-4?qt(-Ce*P):C;for(let K=0;K<3;K++){const ot=(K===0?Le:K===1?Me:Pe)+O.force[he+K]+ge*ge*((K===0?I.x+se*6.6:K===1?I.y+U*6.6:I.z+J*6.6)-A[he+h*512*4+K]*.584),_e=A[ie+K]-ot,qe=R[de+K]+_e*Ce;A[ie+K]=ot+(_e+qe*P)*ue,R[de+K]=(R[de+K]-qe*P*Ce)*ue}A[ie+3]=je}L=!0,x(),M<=0&&u(e),w(e),k(e,M),M=(M+1)%4,z(Q,P)}}class Pl extends or{constructor(t){super(t),this.type=no}parse(t){const i=function(R,S){switch(R){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(S||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(S||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(S||""))}},r=function(R,S,y){S=S||1024;let M=R.pos,L=-1,E=0,F="",I=String.fromCharCode.apply(null,new Uint16Array(R.subarray(M,M+128)));for(;0>(L=I.indexOf(`
`))&&E<S&&M<R.byteLength;)F+=I,E+=I.length,M+=128,I+=String.fromCharCode.apply(null,new Uint16Array(R.subarray(M,M+128)));return-1<L?(R.pos+=E+L+1,F+I.slice(0,L)):!1},f=function(R){const S=/^#\?(\S+)/,y=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,b=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,M=/^\s*FORMAT=(\S+)\s*$/,L=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,E={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let F,I;for((R.pos>=R.byteLength||!(F=r(R)))&&i(1,"no header found"),(I=F.match(S))||i(3,"bad initial token"),E.valid|=1,E.programtype=I[1],E.string+=F+`
`;F=r(R),F!==!1;){if(E.string+=F+`
`,F.charAt(0)==="#"){E.comments+=F+`
`;continue}if((I=F.match(y))&&(E.gamma=parseFloat(I[1])),(I=F.match(b))&&(E.exposure=parseFloat(I[1])),(I=F.match(M))&&(E.valid|=2,E.format=I[1]),(I=F.match(L))&&(E.valid|=4,E.height=parseInt(I[1],10),E.width=parseInt(I[2],10)),E.valid&2&&E.valid&4)break}return E.valid&2||i(3,"missing format specifier"),E.valid&4||i(3,"missing image size specifier"),E},p=function(R,S,y){const b=S;if(b<8||b>32767||R[0]!==2||R[1]!==2||R[2]&128)return new Uint8Array(R);b!==(R[2]<<8|R[3])&&i(3,"wrong scanline width");const M=new Uint8Array(4*S*y);M.length||i(4,"unable to allocate buffer space");let L=0,E=0;const F=4*b,I=new Uint8Array(4),O=new Uint8Array(F);let G=y;for(;G>0&&E<R.byteLength;){E+4>R.byteLength&&i(1),I[0]=R[E++],I[1]=R[E++],I[2]=R[E++],I[3]=R[E++],(I[0]!=2||I[1]!=2||(I[2]<<8|I[3])!=b)&&i(3,"bad rgbe scanline format");let B=0,P;for(;B<F&&E<R.byteLength;){P=R[E++];const te=P>128;if(te&&(P-=128),(P===0||B+P>F)&&i(3,"bad scanline data"),te){const V=R[E++];for(let X=0;X<P;X++)O[B++]=V}else O.set(R.subarray(E,E+P),B),B+=P,E+=P}const Q=b;for(let te=0;te<Q;te++){let V=0;M[L]=O[te+V],V+=b,M[L+1]=O[te+V],V+=b,M[L+2]=O[te+V],V+=b,M[L+3]=O[te+V],L+=4}G--}return M},v=function(R,S,y,b){const M=R[S+3],L=Math.pow(2,M-128)/255;y[b+0]=R[S+0]*L,y[b+1]=R[S+1]*L,y[b+2]=R[S+2]*L,y[b+3]=1},m=function(R,S,y,b){const M=R[S+3],L=Math.pow(2,M-128)/255;y[b+0]=Zn.toHalfFloat(Math.min(R[S+0]*L,65504)),y[b+1]=Zn.toHalfFloat(Math.min(R[S+1]*L,65504)),y[b+2]=Zn.toHalfFloat(Math.min(R[S+2]*L,65504)),y[b+3]=Zn.toHalfFloat(1)},x=new Uint8Array(t);x.pos=0;const u=f(x),g=u.width,w=u.height,k=p(x.subarray(x.pos),g,w);let z,T,A;switch(this.type){case dn:A=k.length/4;const R=new Float32Array(A*4);for(let y=0;y<A;y++)v(k,y*4,R,y*4);z=R,T=dn;break;case no:A=k.length/4;const S=new Uint16Array(A*4);for(let y=0;y<A;y++)m(k,y*4,S,y*4);z=S,T=no;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:g,height:w,data:z,header:u.string,gamma:u.gamma,exposure:u.exposure,type:T}}setDataType(t){return this.type=t,this}load(t,s,n,a){function e(i,l){switch(i.type){case dn:case no:i.colorSpace=Io,i.minFilter=Nt,i.magFilter=Nt,i.generateMipmaps=!1,i.flipY=!0;break}s&&s(i,l)}return super.load(t,e,n,a)}}class Il extends nr{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(s){return new I0(s)}),this.register(function(s){return new C0(s)}),this.register(function(s){return new H0(s)}),this.register(function(s){return new Y0(s)}),this.register(function(s){return new G0(s)}),this.register(function(s){return new D0(s)}),this.register(function(s){return new N0(s)}),this.register(function(s){return new O0(s)}),this.register(function(s){return new B0(s)}),this.register(function(s){return new P0(s)}),this.register(function(s){return new q0(s)}),this.register(function(s){return new j0(s)}),this.register(function(s){return new V0(s)}),this.register(function(s){return new U0(s)}),this.register(function(s){return new E0(s)}),this.register(function(s){return new $0(s)}),this.register(function(s){return new X0(s)})}load(t,s,n,a){const e=this;let i;if(this.resourcePath!=="")i=this.resourcePath;else if(this.path!==""){const d=In.extractUrlBase(t);i=In.resolveURL(d,this.path)}else i=In.extractUrlBase(t);this.manager.itemStart(t);const l=function(d){a?a(d):console.error(d),e.manager.itemError(t),e.manager.itemEnd(t)},h=new na(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(t,function(d){try{e.parse(d,i,function(c){s(c),e.manager.itemEnd(t)},l)}catch(c){l(c)}},n,l)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,s,n,a){let e;const i={},l={},h=new TextDecoder;if(typeof t=="string")e=JSON.parse(t);else if(t instanceof ArrayBuffer)if(h.decode(new Uint8Array(t,0,4))===Ii){try{i[st.KHR_BINARY_GLTF]=new W0(t)}catch(r){a&&a(r);return}e=JSON.parse(i[st.KHR_BINARY_GLTF].content)}else e=JSON.parse(h.decode(t));else e=t;if(e.asset===void 0||e.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const d=new cl(e,{path:s||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});d.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){const r=this.pluginCallbacks[c](d);r.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[r.name]=r,i[r.name]=!0}if(e.extensionsUsed)for(let c=0;c<e.extensionsUsed.length;++c){const r=e.extensionsUsed[c],f=e.extensionsRequired||[];switch(r){case st.KHR_MATERIALS_UNLIT:i[r]=new F0;break;case st.KHR_DRACO_MESH_COMPRESSION:i[r]=new K0(e,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:i[r]=new Z0;break;case st.KHR_MESH_QUANTIZATION:i[r]=new Q0;break;default:f.indexOf(r)>=0&&l[r]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+r+'".')}}d.setExtensions(i),d.setPlugins(l),d.parse(n,a)}parseAsync(t,s){const n=this;return new Promise(function(a,e){n.parse(t,s,a,e)})}}function _0(){let o={};return{get:function(t){return o[t]},add:function(t,s){o[t]=s},remove:function(t){delete o[t]},removeAll:function(){o={}}}}const st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class E0{constructor(t){this.parser=t,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,s=this.parser.json.nodes||[];for(let n=0,a=s.length;n<a;n++){const e=s[n];e.extensions&&e.extensions[this.name]&&e.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,e.extensions[this.name].light)}}_loadLight(t){const s=this.parser,n="light:"+t;let a=s.cache.get(n);if(a)return a;const e=s.json,h=((e.extensions&&e.extensions[this.name]||{}).lights||[])[t];let d;const c=new fo(16777215);h.color!==void 0&&c.setRGB(h.color[0],h.color[1],h.color[2],Io);const r=h.range!==void 0?h.range:0;switch(h.type){case"directional":d=new ir(c),d.target.position.set(0,0,-1),d.add(d.target);break;case"point":d=new ar(c),d.distance=r;break;case"spot":d=new sr(c),d.distance=r,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,d.angle=h.spot.outerConeAngle,d.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,d.target.position.set(0,0,-1),d.add(d.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return d.position.set(0,0,0),Eo(d,h),h.intensity!==void 0&&(d.intensity=h.intensity),d.name=s.createUniqueName(h.name||"light_"+t),a=Promise.resolve(d),s.cache.add(n,a),a}getDependency(t,s){if(t==="light")return this._loadLight(s)}createNodeAttachment(t){const s=this,n=this.parser,e=n.json.nodes[t],l=(e.extensions&&e.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(h){return n._getNodeRef(s.cache,l,h)})}}class F0{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return fn}extendParams(t,s,n){const a=[];t.color=new fo(1,1,1),t.opacity=1;const e=s.pbrMetallicRoughness;if(e){if(Array.isArray(e.baseColorFactor)){const i=e.baseColorFactor;t.color.setRGB(i[0],i[1],i[2],Io),t.opacity=i[3]}e.baseColorTexture!==void 0&&a.push(n.assignTexture(t,"map",e.baseColorTexture,mn))}return Promise.all(a)}}class P0{constructor(t){this.parser=t,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,s){const a=this.parser.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=a.extensions[this.name].emissiveStrength;return e!==void 0&&(s.emissiveIntensity=e),Promise.resolve()}}class I0{constructor(t){this.parser=t,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Co}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];if(i.clearcoatFactor!==void 0&&(s.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&e.push(n.assignTexture(s,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(s.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&e.push(n.assignTexture(s,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(e.push(n.assignTexture(s,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const l=i.clearcoatNormalTexture.scale;s.clearcoatNormalScale=new sn(l,l)}return Promise.all(e)}}class C0{constructor(t){this.parser=t,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Co}extendMaterialParams(t,s){const a=this.parser.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=a.extensions[this.name];return s.dispersion=e.dispersion!==void 0?e.dispersion:0,Promise.resolve()}}class j0{constructor(t){this.parser=t,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Co}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return i.iridescenceFactor!==void 0&&(s.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&e.push(n.assignTexture(s,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(s.iridescenceIOR=i.iridescenceIor),s.iridescenceThicknessRange===void 0&&(s.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&e.push(n.assignTexture(s,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(e)}}class D0{constructor(t){this.parser=t,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Co}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[];s.sheenColor=new fo(0,0,0),s.sheenRoughness=0,s.sheen=1;const i=a.extensions[this.name];if(i.sheenColorFactor!==void 0){const l=i.sheenColorFactor;s.sheenColor.setRGB(l[0],l[1],l[2],Io)}return i.sheenRoughnessFactor!==void 0&&(s.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&e.push(n.assignTexture(s,"sheenColorMap",i.sheenColorTexture,mn)),i.sheenRoughnessTexture!==void 0&&e.push(n.assignTexture(s,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(e)}}class N0{constructor(t){this.parser=t,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Co}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return i.transmissionFactor!==void 0&&(s.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&e.push(n.assignTexture(s,"transmissionMap",i.transmissionTexture)),Promise.all(e)}}class O0{constructor(t){this.parser=t,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Co}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];s.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&e.push(n.assignTexture(s,"thicknessMap",i.thicknessTexture)),s.attenuationDistance=i.attenuationDistance||1/0;const l=i.attenuationColor||[1,1,1];return s.attenuationColor=new fo().setRGB(l[0],l[1],l[2],Io),Promise.all(e)}}class B0{constructor(t){this.parser=t,this.name=st.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Co}extendMaterialParams(t,s){const a=this.parser.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=a.extensions[this.name];return s.ior=e.ior!==void 0?e.ior:1.5,Promise.resolve()}}class q0{constructor(t){this.parser=t,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Co}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];s.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&e.push(n.assignTexture(s,"specularIntensityMap",i.specularTexture));const l=i.specularColorFactor||[1,1,1];return s.specularColor=new fo().setRGB(l[0],l[1],l[2],Io),i.specularColorTexture!==void 0&&e.push(n.assignTexture(s,"specularColorMap",i.specularColorTexture,mn)),Promise.all(e)}}class U0{constructor(t){this.parser=t,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Co}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return s.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&e.push(n.assignTexture(s,"bumpMap",i.bumpTexture)),Promise.all(e)}}class V0{constructor(t){this.parser=t,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Co}extendMaterialParams(t,s){const n=this.parser,a=n.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return i.anisotropyStrength!==void 0&&(s.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(s.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&e.push(n.assignTexture(s,"anisotropyMap",i.anisotropyTexture)),Promise.all(e)}}class H0{constructor(t){this.parser=t,this.name=st.KHR_TEXTURE_BASISU}loadTexture(t){const s=this.parser,n=s.json,a=n.textures[t];if(!a.extensions||!a.extensions[this.name])return null;const e=a.extensions[this.name],i=s.options.ktx2Loader;if(!i){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return s.loadTextureImage(t,e.source,i)}}class Y0{constructor(t){this.parser=t,this.name=st.EXT_TEXTURE_WEBP}loadTexture(t){const s=this.name,n=this.parser,a=n.json,e=a.textures[t];if(!e.extensions||!e.extensions[s])return null;const i=e.extensions[s],l=a.images[i.source];let h=n.textureLoader;if(l.uri){const d=n.options.manager.getHandler(l.uri);d!==null&&(h=d)}return n.loadTextureImage(t,i.source,h)}}class G0{constructor(t){this.parser=t,this.name=st.EXT_TEXTURE_AVIF}loadTexture(t){const s=this.name,n=this.parser,a=n.json,e=a.textures[t];if(!e.extensions||!e.extensions[s])return null;const i=e.extensions[s],l=a.images[i.source];let h=n.textureLoader;if(l.uri){const d=n.options.manager.getHandler(l.uri);d!==null&&(h=d)}return n.loadTextureImage(t,i.source,h)}}class $0{constructor(t){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const s=this.parser.json,n=s.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const a=n.extensions[this.name],e=this.parser.getDependency("buffer",a.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return e.then(function(l){const h=a.byteOffset||0,d=a.byteLength||0,c=a.count,r=a.byteStride,f=new Uint8Array(l,h,d);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(c,r,f,a.mode,a.filter).then(function(p){return p.buffer}):i.ready.then(function(){const p=new ArrayBuffer(c*r);return i.decodeGltfBuffer(new Uint8Array(p),c,r,f,a.mode,a.filter),p})})}else return null}}class X0{constructor(t){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const s=this.parser.json,n=s.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const a=s.meshes[n.mesh];for(const d of a.primitives)if(d.mode!==vo.TRIANGLES&&d.mode!==vo.TRIANGLE_STRIP&&d.mode!==vo.TRIANGLE_FAN&&d.mode!==void 0)return null;const i=n.extensions[this.name].attributes,l=[],h={};for(const d in i)l.push(this.parser.getDependency("accessor",i[d]).then(c=>(h[d]=c,h[d])));return l.length<1?null:(l.push(this.parser.createNodeMesh(t)),Promise.all(l).then(d=>{const c=d.pop(),r=c.isGroup?c.children:[c],f=d[0].count,p=[];for(const v of r){const m=new Ft,x=new at,u=new Hn,g=new at(1,1,1),w=new rr(v.geometry,v.material,f);for(let k=0;k<f;k++)h.TRANSLATION&&x.fromBufferAttribute(h.TRANSLATION,k),h.ROTATION&&u.fromBufferAttribute(h.ROTATION,k),h.SCALE&&g.fromBufferAttribute(h.SCALE,k),w.setMatrixAt(k,m.compose(x,u,g));for(const k in h)if(k==="_COLOR_0"){const z=h[k];w.instanceColor=new mo(z.array,z.itemSize,z.normalized)}else k!=="TRANSLATION"&&k!=="ROTATION"&&k!=="SCALE"&&v.geometry.setAttribute(k,h[k]);si.prototype.copy.call(w,v),this.parser.assignFinalMaterial(w),p.push(w)}return c.isGroup?(c.clear(),c.add(...p),c):p[0]}))}}const Ii="glTF",Sn=12,Ga={JSON:1313821514,BIN:5130562};class W0{constructor(t){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;const s=new DataView(t,0,Sn),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:s.getUint32(4,!0),length:s.getUint32(8,!0)},this.header.magic!==Ii)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-Sn,e=new DataView(t,Sn);let i=0;for(;i<a;){const l=e.getUint32(i,!0);i+=4;const h=e.getUint32(i,!0);if(i+=4,h===Ga.JSON){const d=new Uint8Array(t,Sn+i,l);this.content=n.decode(d)}else if(h===Ga.BIN){const d=Sn+i;this.body=t.slice(d,d+l)}i+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class K0{constructor(t,s){if(!s)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=s,this.dracoLoader.preload()}decodePrimitive(t,s){const n=this.json,a=this.dracoLoader,e=t.extensions[this.name].bufferView,i=t.extensions[this.name].attributes,l={},h={},d={};for(const c in i){const r=ta[c]||c.toLowerCase();l[r]=i[c]}for(const c in t.attributes){const r=ta[c]||c.toLowerCase();if(i[c]!==void 0){const f=n.accessors[t.attributes[c]],p=pn[f.componentType];d[r]=p.name,h[r]=f.normalized===!0}}return s.getDependency("bufferView",e).then(function(c){return new Promise(function(r,f){a.decodeDracoFile(c,function(p){for(const v in p.attributes){const m=p.attributes[v],x=h[v];x!==void 0&&(m.normalized=x)}r(p)},l,d,Io,f)})})}}class Z0{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(t,s){return(s.texCoord===void 0||s.texCoord===t.channel)&&s.offset===void 0&&s.rotation===void 0&&s.scale===void 0||(t=t.clone(),s.texCoord!==void 0&&(t.channel=s.texCoord),s.offset!==void 0&&t.offset.fromArray(s.offset),s.rotation!==void 0&&(t.rotation=s.rotation),s.scale!==void 0&&t.repeat.fromArray(s.scale),t.needsUpdate=!0),t}}class Q0{constructor(){this.name=st.KHR_MESH_QUANTIZATION}}class Ci extends Lr{constructor(t,s,n,a){super(t,s,n,a)}copySampleValue_(t){const s=this.resultBuffer,n=this.sampleValues,a=this.valueSize,e=t*a*3+a;for(let i=0;i!==a;i++)s[i]=n[e+i];return s}interpolate_(t,s,n,a){const e=this.resultBuffer,i=this.sampleValues,l=this.valueSize,h=l*2,d=l*3,c=a-s,r=(n-s)/c,f=r*r,p=f*r,v=t*d,m=v-d,x=-2*p+3*f,u=p-f,g=1-x,w=u-f+r;for(let k=0;k!==l;k++){const z=i[m+k+l],T=i[m+k+h]*c,A=i[v+k+l],R=i[v+k]*c;e[k]=g*z+w*T+x*A+u*R}return e}}const J0=new Hn;class el extends Ci{interpolate_(t,s,n,a){const e=super.interpolate_(t,s,n,a);return J0.fromArray(e).normalize().toArray(e),e}}const vo={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},pn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$a={9728:Wt,9729:Nt,9984:ur,9985:dr,9986:fr,9987:Zo},Xa={33071:mr,33648:pr,10497:Bs},js={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ta={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Go={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},tl={CUBICSPLINE:void 0,LINEAR:ii,STEP:Sr},Ds={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ol(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new ai({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Rr})),o.DefaultMaterial}function en(o,t,s){for(const n in s.extensions)o[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=s.extensions[n])}function Eo(o,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(o.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function nl(o,t,s){let n=!1,a=!1,e=!1;for(let d=0,c=t.length;d<c;d++){const r=t[d];if(r.POSITION!==void 0&&(n=!0),r.NORMAL!==void 0&&(a=!0),r.COLOR_0!==void 0&&(e=!0),n&&a&&e)break}if(!n&&!a&&!e)return Promise.resolve(o);const i=[],l=[],h=[];for(let d=0,c=t.length;d<c;d++){const r=t[d];if(n){const f=r.POSITION!==void 0?s.getDependency("accessor",r.POSITION):o.attributes.position;i.push(f)}if(a){const f=r.NORMAL!==void 0?s.getDependency("accessor",r.NORMAL):o.attributes.normal;l.push(f)}if(e){const f=r.COLOR_0!==void 0?s.getDependency("accessor",r.COLOR_0):o.attributes.color;h.push(f)}}return Promise.all([Promise.all(i),Promise.all(l),Promise.all(h)]).then(function(d){const c=d[0],r=d[1],f=d[2];return n&&(o.morphAttributes.position=c),a&&(o.morphAttributes.normal=r),e&&(o.morphAttributes.color=f),o.morphTargetsRelative=!0,o})}function sl(o,t){if(o.updateMorphTargets(),t.weights!==void 0)for(let s=0,n=t.weights.length;s<n;s++)o.morphTargetInfluences[s]=t.weights[s];if(t.extras&&Array.isArray(t.extras.targetNames)){const s=t.extras.targetNames;if(o.morphTargetInfluences.length===s.length){o.morphTargetDictionary={};for(let n=0,a=s.length;n<a;n++)o.morphTargetDictionary[s[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function al(o){let t;const s=o.extensions&&o.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(s?t="draco:"+s.bufferView+":"+s.indices+":"+Ns(s.attributes):t=o.indices+":"+Ns(o.attributes)+":"+o.mode,o.targets!==void 0)for(let n=0,a=o.targets.length;n<a;n++)t+=":"+Ns(o.targets[n]);return t}function Ns(o){let t="";const s=Object.keys(o).sort();for(let n=0,a=s.length;n<a;n++)t+=s[n]+":"+o[s[n]]+";";return t}function oa(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function il(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const rl=new Ft;class cl{constructor(t={},s={}){this.json=t,this.extensions={},this.plugins={},this.options=s,this.cache=new _0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,a=-1,e=!1,i=-1;if(typeof navigator<"u"){const l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;const h=l.match(/Version\/(\d+)/);a=n&&h?parseInt(h[1],10):-1,e=l.indexOf("Firefox")>-1,i=e?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&a<17||e&&i<98?this.textureLoader=new cr(this.options.manager):this.textureLoader=new lr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new na(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,s){const n=this,a=this.json,e=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(i){return i._markDefs&&i._markDefs()}),Promise.all(this._invokeAll(function(i){return i.beforeRoot&&i.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(i){const l={scene:i[0][a.scene||0],scenes:i[0],animations:i[1],cameras:i[2],asset:a.asset,parser:n,userData:{}};return en(e,l,a),Eo(l,a),Promise.all(n._invokeAll(function(h){return h.afterRoot&&h.afterRoot(l)})).then(function(){for(const h of l.scenes)h.updateMatrixWorld();t(l)})}).catch(s)}_markDefs(){const t=this.json.nodes||[],s=this.json.skins||[],n=this.json.meshes||[];for(let a=0,e=s.length;a<e;a++){const i=s[a].joints;for(let l=0,h=i.length;l<h;l++)t[i[l]].isBone=!0}for(let a=0,e=t.length;a<e;a++){const i=t[a];i.mesh!==void 0&&(this._addNodeRef(this.meshCache,i.mesh),i.skin!==void 0&&(n[i.mesh].isSkinnedMesh=!0)),i.camera!==void 0&&this._addNodeRef(this.cameraCache,i.camera)}}_addNodeRef(t,s){s!==void 0&&(t.refs[s]===void 0&&(t.refs[s]=t.uses[s]=0),t.refs[s]++)}_getNodeRef(t,s,n){if(t.refs[s]<=1)return n;const a=n.clone(),e=(i,l)=>{const h=this.associations.get(i);h!=null&&this.associations.set(l,h);for(const[d,c]of i.children.entries())e(c,l.children[d])};return e(n,a),a.name+="_instance_"+t.uses[s]++,a}_invokeOne(t){const s=Object.values(this.plugins);s.push(this);for(let n=0;n<s.length;n++){const a=t(s[n]);if(a)return a}return null}_invokeAll(t){const s=Object.values(this.plugins);s.unshift(this);const n=[];for(let a=0;a<s.length;a++){const e=t(s[a]);e&&n.push(e)}return n}getDependency(t,s){const n=t+":"+s;let a=this.cache.get(n);if(!a){switch(t){case"scene":a=this.loadScene(s);break;case"node":a=this._invokeOne(function(e){return e.loadNode&&e.loadNode(s)});break;case"mesh":a=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(s)});break;case"accessor":a=this.loadAccessor(s);break;case"bufferView":a=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(s)});break;case"buffer":a=this.loadBuffer(s);break;case"material":a=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(s)});break;case"texture":a=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(s)});break;case"skin":a=this.loadSkin(s);break;case"animation":a=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(s)});break;case"camera":a=this.loadCamera(s);break;default:if(a=this._invokeOne(function(e){return e!=this&&e.getDependency&&e.getDependency(t,s)}),!a)throw new Error("Unknown type: "+t);break}this.cache.add(n,a)}return a}getDependencies(t){let s=this.cache.get(t);if(!s){const n=this,a=this.json[t+(t==="mesh"?"es":"s")]||[];s=Promise.all(a.map(function(e,i){return n.getDependency(t,i)})),this.cache.add(t,s)}return s}loadBuffer(t){const s=this.json.buffers[t],n=this.fileLoader;if(s.type&&s.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+s.type+" buffer type is not supported.");if(s.uri===void 0&&t===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(e,i){n.load(In.resolveURL(s.uri,a.path),e,void 0,function(){i(new Error('THREE.GLTFLoader: Failed to load buffer "'+s.uri+'".'))})})}loadBufferView(t){const s=this.json.bufferViews[t];return this.getDependency("buffer",s.buffer).then(function(n){const a=s.byteLength||0,e=s.byteOffset||0;return n.slice(e,e+a)})}loadAccessor(t){const s=this,n=this.json,a=this.json.accessors[t];if(a.bufferView===void 0&&a.sparse===void 0){const i=js[a.type],l=pn[a.componentType],h=a.normalized===!0,d=new l(a.count*i);return Promise.resolve(new Kt(d,i,h))}const e=[];return a.bufferView!==void 0?e.push(this.getDependency("bufferView",a.bufferView)):e.push(null),a.sparse!==void 0&&(e.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),e.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(e).then(function(i){const l=i[0],h=js[a.type],d=pn[a.componentType],c=d.BYTES_PER_ELEMENT,r=c*h,f=a.byteOffset||0,p=a.bufferView!==void 0?n.bufferViews[a.bufferView].byteStride:void 0,v=a.normalized===!0;let m,x;if(p&&p!==r){const u=Math.floor(f/p),g="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+u+":"+a.count;let w=s.cache.get(g);w||(m=new d(l,u*p,a.count*p/c),w=new hr(m,p/c),s.cache.add(g,w)),x=new la(w,h,f%p/c,v)}else l===null?m=new d(a.count*h):m=new d(l,f,a.count*h),x=new Kt(m,h,v);if(a.sparse!==void 0){const u=js.SCALAR,g=pn[a.sparse.indices.componentType],w=a.sparse.indices.byteOffset||0,k=a.sparse.values.byteOffset||0,z=new g(i[1],w,a.sparse.count*u),T=new d(i[2],k,a.sparse.count*h);l!==null&&(x=new Kt(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let A=0,R=z.length;A<R;A++){const S=z[A];if(x.setX(S,T[A*h]),h>=2&&x.setY(S,T[A*h+1]),h>=3&&x.setZ(S,T[A*h+2]),h>=4&&x.setW(S,T[A*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=v}return x})}loadTexture(t){const s=this.json,n=this.options,e=s.textures[t].source,i=s.images[e];let l=this.textureLoader;if(i.uri){const h=n.manager.getHandler(i.uri);h!==null&&(l=h)}return this.loadTextureImage(t,e,l)}loadTextureImage(t,s,n){const a=this,e=this.json,i=e.textures[t],l=e.images[s],h=(l.uri||l.bufferView)+":"+i.sampler;if(this.textureCache[h])return this.textureCache[h];const d=this.loadImageSource(s,n).then(function(c){c.flipY=!1,c.name=i.name||l.name||"",c.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(c.name=l.uri);const f=(e.samplers||{})[i.sampler]||{};return c.magFilter=$a[f.magFilter]||Nt,c.minFilter=$a[f.minFilter]||Zo,c.wrapS=Xa[f.wrapS]||Bs,c.wrapT=Xa[f.wrapT]||Bs,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==Wt&&c.minFilter!==Nt,a.associations.set(c,{textures:t}),c}).catch(function(){return null});return this.textureCache[h]=d,d}loadImageSource(t,s){const n=this,a=this.json,e=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(r=>r.clone());const i=a.images[t],l=self.URL||self.webkitURL;let h=i.uri||"",d=!1;if(i.bufferView!==void 0)h=n.getDependency("bufferView",i.bufferView).then(function(r){d=!0;const f=new Blob([r],{type:i.mimeType});return h=l.createObjectURL(f),h});else if(i.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const c=Promise.resolve(h).then(function(r){return new Promise(function(f,p){let v=f;s.isImageBitmapLoader===!0&&(v=function(m){const x=new Os(m);x.needsUpdate=!0,f(x)}),s.load(In.resolveURL(r,e.path),v,void 0,p)})}).then(function(r){return d===!0&&l.revokeObjectURL(h),Eo(r,i),r.userData.mimeType=i.mimeType||il(i.uri),r}).catch(function(r){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),r});return this.sourceCache[t]=c,c}assignTexture(t,s,n,a){const e=this;return this.getDependency("texture",n.index).then(function(i){if(!i)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(i=i.clone(),i.channel=n.texCoord),e.extensions[st.KHR_TEXTURE_TRANSFORM]){const l=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(l){const h=e.associations.get(i);i=e.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(i,l),e.associations.set(i,h)}}return a!==void 0&&(i.colorSpace=a),t[s]=i,i})}assignFinalMaterial(t){const s=t.geometry;let n=t.material;const a=s.attributes.tangent===void 0,e=s.attributes.color!==void 0,i=s.attributes.normal===void 0;if(t.isPoints){const l="PointsMaterial:"+n.uuid;let h=this.cache.get(l);h||(h=new gr,Es.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,h.sizeAttenuation=!1,this.cache.add(l,h)),n=h}else if(t.isLine){const l="LineBasicMaterial:"+n.uuid;let h=this.cache.get(l);h||(h=new yr,Es.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,this.cache.add(l,h)),n=h}if(a||e||i){let l="ClonedMaterial:"+n.uuid+":";a&&(l+="derivative-tangents:"),e&&(l+="vertex-colors:"),i&&(l+="flat-shading:");let h=this.cache.get(l);h||(h=n.clone(),e&&(h.vertexColors=!0),i&&(h.flatShading=!0),a&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(l,h),this.associations.set(h,this.associations.get(n))),n=h}t.material=n}getMaterialType(){return ai}loadMaterial(t){const s=this,n=this.json,a=this.extensions,e=n.materials[t];let i;const l={},h=e.extensions||{},d=[];if(h[st.KHR_MATERIALS_UNLIT]){const r=a[st.KHR_MATERIALS_UNLIT];i=r.getMaterialType(),d.push(r.extendParams(l,e,s))}else{const r=e.pbrMetallicRoughness||{};if(l.color=new fo(1,1,1),l.opacity=1,Array.isArray(r.baseColorFactor)){const f=r.baseColorFactor;l.color.setRGB(f[0],f[1],f[2],Io),l.opacity=f[3]}r.baseColorTexture!==void 0&&d.push(s.assignTexture(l,"map",r.baseColorTexture,mn)),l.metalness=r.metallicFactor!==void 0?r.metallicFactor:1,l.roughness=r.roughnessFactor!==void 0?r.roughnessFactor:1,r.metallicRoughnessTexture!==void 0&&(d.push(s.assignTexture(l,"metalnessMap",r.metallicRoughnessTexture)),d.push(s.assignTexture(l,"roughnessMap",r.metallicRoughnessTexture))),i=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),d.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,l)})))}e.doubleSided===!0&&(l.side=ko);const c=e.alphaMode||Ds.OPAQUE;if(c===Ds.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,c===Ds.MASK&&(l.alphaTest=e.alphaCutoff!==void 0?e.alphaCutoff:.5)),e.normalTexture!==void 0&&i!==fn&&(d.push(s.assignTexture(l,"normalMap",e.normalTexture)),l.normalScale=new sn(1,1),e.normalTexture.scale!==void 0)){const r=e.normalTexture.scale;l.normalScale.set(r,r)}if(e.occlusionTexture!==void 0&&i!==fn&&(d.push(s.assignTexture(l,"aoMap",e.occlusionTexture)),e.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=e.occlusionTexture.strength)),e.emissiveFactor!==void 0&&i!==fn){const r=e.emissiveFactor;l.emissive=new fo().setRGB(r[0],r[1],r[2],Io)}return e.emissiveTexture!==void 0&&i!==fn&&d.push(s.assignTexture(l,"emissiveMap",e.emissiveTexture,mn)),Promise.all(d).then(function(){const r=new i(l);return e.name&&(r.name=e.name),Eo(r,e),s.associations.set(r,{materials:t}),e.extensions&&en(a,r,e),r})}createUniqueName(t){const s=xr.sanitizeNodeName(t||"");return s in this.nodeNamesUsed?s+"_"+ ++this.nodeNamesUsed[s]:(this.nodeNamesUsed[s]=0,s)}loadGeometries(t){const s=this,n=this.extensions,a=this.primitiveCache;function e(l){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,s).then(function(h){return Wa(h,l,s)})}const i=[];for(let l=0,h=t.length;l<h;l++){const d=t[l],c=al(d),r=a[c];if(r)i.push(r.promise);else{let f;d.extensions&&d.extensions[st.KHR_DRACO_MESH_COMPRESSION]?f=e(d):f=Wa(new Mo,d,s),a[c]={primitive:d,promise:f},i.push(f)}}return Promise.all(i)}loadMesh(t){const s=this,n=this.json,a=this.extensions,e=n.meshes[t],i=e.primitives,l=[];for(let h=0,d=i.length;h<d;h++){const c=i[h].material===void 0?ol(this.cache):this.getDependency("material",i[h].material);l.push(c)}return l.push(s.loadGeometries(i)),Promise.all(l).then(function(h){const d=h.slice(0,h.length-1),c=h[h.length-1],r=[];for(let p=0,v=c.length;p<v;p++){const m=c[p],x=i[p];let u;const g=d[p];if(x.mode===vo.TRIANGLES||x.mode===vo.TRIANGLE_STRIP||x.mode===vo.TRIANGLE_FAN||x.mode===void 0)u=e.isSkinnedMesh===!0?new wr(m,g):new Jt(m,g),u.isSkinnedMesh===!0&&u.normalizeSkinWeights(),x.mode===vo.TRIANGLE_STRIP?u.geometry=Ma(u.geometry,_r):x.mode===vo.TRIANGLE_FAN&&(u.geometry=Ma(u.geometry,Er));else if(x.mode===vo.LINES)u=new vr(m,g);else if(x.mode===vo.LINE_STRIP)u=new br(m,g);else if(x.mode===vo.LINE_LOOP)u=new kr(m,g);else if(x.mode===vo.POINTS)u=new Qo(m,g);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(u.geometry.morphAttributes).length>0&&sl(u,e),u.name=s.createUniqueName(e.name||"mesh_"+t),Eo(u,e),x.extensions&&en(a,u,x),s.assignFinalMaterial(u),r.push(u)}for(let p=0,v=r.length;p<v;p++)s.associations.set(r[p],{meshes:t,primitives:p});if(r.length===1)return e.extensions&&en(a,r[0],e),r[0];const f=new as;e.extensions&&en(a,f,e),s.associations.set(f,{meshes:t});for(let p=0,v=r.length;p<v;p++)f.add(r[p]);return f})}loadCamera(t){let s;const n=this.json.cameras[t],a=n[n.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?s=new Mr(Po.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):n.type==="orthographic"&&(s=new Yo(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),n.name&&(s.name=this.createUniqueName(n.name)),Eo(s,n),Promise.resolve(s)}loadSkin(t){const s=this.json.skins[t],n=[];for(let a=0,e=s.joints.length;a<e;a++)n.push(this._loadNodeShallow(s.joints[a]));return s.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",s.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(a){const e=a.pop(),i=a,l=[],h=[];for(let d=0,c=i.length;d<c;d++){const r=i[d];if(r){l.push(r);const f=new Ft;e!==null&&f.fromArray(e.array,d*16),h.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',s.joints[d])}return new zr(l,h)})}loadAnimation(t){const s=this.json,n=this,a=s.animations[t],e=a.name?a.name:"animation_"+t,i=[],l=[],h=[],d=[],c=[];for(let r=0,f=a.channels.length;r<f;r++){const p=a.channels[r],v=a.samplers[p.sampler],m=p.target,x=m.node,u=a.parameters!==void 0?a.parameters[v.input]:v.input,g=a.parameters!==void 0?a.parameters[v.output]:v.output;m.node!==void 0&&(i.push(this.getDependency("node",x)),l.push(this.getDependency("accessor",u)),h.push(this.getDependency("accessor",g)),d.push(v),c.push(m))}return Promise.all([Promise.all(i),Promise.all(l),Promise.all(h),Promise.all(d),Promise.all(c)]).then(function(r){const f=r[0],p=r[1],v=r[2],m=r[3],x=r[4],u=[];for(let w=0,k=f.length;w<k;w++){const z=f[w],T=p[w],A=v[w],R=m[w],S=x[w];if(z===void 0)continue;z.updateMatrix&&z.updateMatrix();const y=n._createAnimationTracks(z,T,A,R,S);if(y)for(let b=0;b<y.length;b++)u.push(y[b])}const g=new Tr(e,void 0,u);return Eo(g,a),g})}createNodeMesh(t){const s=this.json,n=this,a=s.nodes[t];return a.mesh===void 0?null:n.getDependency("mesh",a.mesh).then(function(e){const i=n._getNodeRef(n.meshCache,a.mesh,e);return a.weights!==void 0&&i.traverse(function(l){if(l.isMesh)for(let h=0,d=a.weights.length;h<d;h++)l.morphTargetInfluences[h]=a.weights[h]}),i})}loadNode(t){const s=this.json,n=this,a=s.nodes[t],e=n._loadNodeShallow(t),i=[],l=a.children||[];for(let d=0,c=l.length;d<c;d++)i.push(n.getDependency("node",l[d]));const h=a.skin===void 0?Promise.resolve(null):n.getDependency("skin",a.skin);return Promise.all([e,Promise.all(i),h]).then(function(d){const c=d[0],r=d[1],f=d[2];f!==null&&c.traverse(function(p){p.isSkinnedMesh&&p.bind(f,rl)});for(let p=0,v=r.length;p<v;p++)c.add(r[p]);return c})}_loadNodeShallow(t){const s=this.json,n=this.extensions,a=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const e=s.nodes[t],i=e.name?a.createUniqueName(e.name):"",l=[],h=a._invokeOne(function(d){return d.createNodeMesh&&d.createNodeMesh(t)});return h&&l.push(h),e.camera!==void 0&&l.push(a.getDependency("camera",e.camera).then(function(d){return a._getNodeRef(a.cameraCache,e.camera,d)})),a._invokeAll(function(d){return d.createNodeAttachment&&d.createNodeAttachment(t)}).forEach(function(d){l.push(d)}),this.nodeCache[t]=Promise.all(l).then(function(d){let c;if(e.isBone===!0?c=new Ar:d.length>1?c=new as:d.length===1?c=d[0]:c=new si,c!==d[0])for(let r=0,f=d.length;r<f;r++)c.add(d[r]);if(e.name&&(c.userData.name=e.name,c.name=i),Eo(c,e),e.extensions&&en(n,c,e),e.matrix!==void 0){const r=new Ft;r.fromArray(e.matrix),c.applyMatrix4(r)}else e.translation!==void 0&&c.position.fromArray(e.translation),e.rotation!==void 0&&c.quaternion.fromArray(e.rotation),e.scale!==void 0&&c.scale.fromArray(e.scale);if(!a.associations.has(c))a.associations.set(c,{});else if(e.mesh!==void 0&&a.meshCache.refs[e.mesh]>1){const r=a.associations.get(c);a.associations.set(c,{...r})}return a.associations.get(c).nodes=t,c}),this.nodeCache[t]}loadScene(t){const s=this.extensions,n=this.json.scenes[t],a=this,e=new as;n.name&&(e.name=a.createUniqueName(n.name)),Eo(e,n),n.extensions&&en(s,e,n);const i=n.nodes||[],l=[];for(let h=0,d=i.length;h<d;h++)l.push(a.getDependency("node",i[h]));return Promise.all(l).then(function(h){for(let c=0,r=h.length;c<r;c++)e.add(h[c]);const d=c=>{const r=new Map;for(const[f,p]of a.associations)(f instanceof Es||f instanceof Os)&&r.set(f,p);return c.traverse(f=>{const p=a.associations.get(f);p!=null&&r.set(f,p)}),r};return a.associations=d(e),e})}_createAnimationTracks(t,s,n,a,e){const i=[],l=t.name?t.name:t.uuid,h=[];Go[e.path]===Go.weights?t.traverse(function(f){f.morphTargetInfluences&&h.push(f.name?f.name:f.uuid)}):h.push(l);let d;switch(Go[e.path]){case Go.weights:d=Ta;break;case Go.rotation:d=Aa;break;case Go.translation:case Go.scale:d=za;break;default:switch(n.itemSize){case 1:d=Ta;break;case 2:case 3:default:d=za;break}break}const c=a.interpolation!==void 0?tl[a.interpolation]:ii,r=this._getArrayFromAccessor(n);for(let f=0,p=h.length;f<p;f++){const v=new d(h[f]+"."+Go[e.path],s.array,r,c);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),i.push(v)}return i}_getArrayFromAccessor(t){let s=t.array;if(t.normalized){const n=oa(s.constructor),a=new Float32Array(s.length);for(let e=0,i=s.length;e<i;e++)a[e]=s[e]*n;s=a}return s}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const a=this instanceof Aa?el:Ci;return new a(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ll(o,t,s){const n=t.attributes,a=new ia;if(n.POSITION!==void 0){const l=s.json.accessors[n.POSITION],h=l.min,d=l.max;if(h!==void 0&&d!==void 0){if(a.set(new at(h[0],h[1],h[2]),new at(d[0],d[1],d[2])),l.normalized){const c=oa(pn[l.componentType]);a.min.multiplyScalar(c),a.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const e=t.targets;if(e!==void 0){const l=new at,h=new at;for(let d=0,c=e.length;d<c;d++){const r=e[d];if(r.POSITION!==void 0){const f=s.json.accessors[r.POSITION],p=f.min,v=f.max;if(p!==void 0&&v!==void 0){if(h.setX(Math.max(Math.abs(p[0]),Math.abs(v[0]))),h.setY(Math.max(Math.abs(p[1]),Math.abs(v[1]))),h.setZ(Math.max(Math.abs(p[2]),Math.abs(v[2]))),f.normalized){const m=oa(pn[f.componentType]);h.multiplyScalar(m)}l.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(l)}o.boundingBox=a;const i=new ei;a.getCenter(i.center),i.radius=a.min.distanceTo(a.max)/2,o.boundingSphere=i}function Wa(o,t,s){const n=t.attributes,a=[];function e(i,l){return s.getDependency("accessor",i).then(function(h){o.setAttribute(l,h)})}for(const i in n){const l=ta[i]||i.toLowerCase();l in o.attributes||a.push(e(n[i],l))}if(t.indices!==void 0&&!o.index){const i=s.getDependency("accessor",t.indices).then(function(l){o.setIndex(l)});a.push(i)}return Sa.workingColorSpace!==Io&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Sa.workingColorSpace}" not supported.`),Eo(o,t),ll(o,t,s),Promise.all(a).then(function(){return t.targets!==void 0?nl(o,t.targets,s):o})}const He=(o,t,s)=>{const n=Math.min(1,Math.max(0,(s-o)/(t-o)));return n*n*(3-2*n)},ns=()=>Math.random()<.5?-1:1;function hl(o,t){const s=t.paws[0].knead={},n=t.paws[2].knead={};let a=[],e=-1,i=-1,l=0,h=0;function d(c,r,f,p){const v=r===0?.89:r===e?.85:r%2?.967:1,m=p*v,x=(k,z,T,A)=>He(k,z,f)*He(A,T,f);c.reach=m*x(.052,.268,.389,.584),c.press=m*x(.354,.768,1.065,1.53);const u=r>1?1:0,g=r+2<=e?1:0,w=(k,z,T,A,R,S,y)=>p*(k+(z-k)*He(A,R,f)-(z-T)*He(S,y,f));c.curl=p*.71*u*He(.285,0,f)+w(0,v,.71*g,1.039,1.59,1.805,2),c.release=m*x(1.415,1.658,1.729,1.997),c.lift=w(.745*u,v,0,.015,.166,.229,.443)+p*g*.745*He(1.421,1.978,f)+.58*c.release*(1-g),c.ahead=w(.51*u,v,.51*g,.057,.368,1.521,1.924)}return d(s,0,0,0),d(n,0,0,0),(c,r,f)=>{const p=o.time;r&&(h=p+.39);const v=o.mode==="lie"&&o.lie>.94&&o.sleep<.18&&!o.toy&&o.annoy<.24;if(!a.length&&v&&r&&f&&p>l&&o.pleasure>.394){i=t.restSide,e=3+Math.floor(4*Math.random());const g=.438+.113*Math.random();a.push(p);for(let w=0;w<=e+1;w++)a.push(a[w]+g*(.96+.165*Math.random()+(w===e?.156:0)))}let m=0,x=0;if(a.length){let g=0;for(;g<a.length-2&&p>a[g+1];)g++;const w=Math.min(1,(p-a[g])/(a[g+1]-a[g]));(!v||p>h)&&(e=Math.min(e,g+1));const k=He(.72,.952,o.lie)*He(.47,.188,o.sleep)*He(.44,.236,o.annoy),z=g%2?-i:i;for(let T=0;T<2;T++){const A=g-T,R=(T?-z:z)>0?n:s;A<0||A>e||(d(R,A,w+T,k),R===s?m=k:x=k)}(p>=a[e+2]||!k)&&(a=[],l=p+.727+Math.random()*1.452)}m||d(s,0,0,0),x||d(n,0,0,0);const u=(g,w,k)=>t[g]+=(w-t[g])*(1-Math.exp(-c*k));u("leanOn",n.press-s.press+.31*(s.lift-n.lift),11.8),u("advance",n.ahead+s.ahead,7.48),o.knead+=(Math.max(m,x)-o.knead)*(1-Math.exp(-c*9))}}function fl(o){const t=o.padLimit??Uc,s=o.padLimit?t-.548:3.46,n=o.motion={bearing:0,turnOut:0,cycle:0,backStep:0,bowTurn:0,gatherPads:!1,lineUp:0,leadYaw:0,cadence:1,gait:0,pivot:0,brace:0,lead:1,waking:0,shift:0,arch:0,reach:0,raise:0,bow:0,squint:0,forward:0,tilt:0,trail:0,listen:0,inspect:0,settle:0,pressSide:0,offerChin:0,seatLoad:0,tuckIn:0,lounge:0,unweight:0,leanOn:0,advance:0,tip:0,interest:0,weight:0,carry:0,restSide:1,offset:0,shimmy:0,runOut:0,gallop:0,coil:0,burst:0,brake:0,draw:0,drive:0,follow:0,rollIn:0},a=n.paws=Array.from({length:4},()=>({z:0,lift:0,flex:0,extend:0,fromRest:0,remaining:0}));let e=null,i=1,l=0,h=.49,d=.04,c=.49,r=0,f=0,p=0,v=0,m=0,x=0,u=0,g=.446,w=null;function k(X){r=o.lie,f=o.time,e=o.time+Math.max(n.gait?1.3:0,.47*Math.max(o.sit,o.walk,.8*o.lie)+.32*o.sleep),i=.895+.112*Math.random(),u=.493+.19*r+.21*o.sleep+.28*(Math.random()-.5),g=.555+.046*Math.random()+.079*r,h=.485+.026*Math.random(),d=.031+.026*Math.random();const W=o.heading+o.yawRate/12,ne=Math.sin(W),ee=Math.cos(W),Z=(j,D,Y)=>Math.abs(D)<.001?10:(t-.175*Math.abs(Y)-Math.sign(D)*j)/Math.abs(D),re=Math.min(Z(o.pos.x,ne,ee),Z(o.pos.z,ee,ne))-o.step/14,C=Vc+h+.195+d-re;if(p=C>.015?Math.min(1.13,C+.043):0,v=0,!p&&X&&Math.max(Math.abs(o.pos.x),Math.abs(o.pos.z))<2.03&&n.reach<.04){const j=Math.atan2(X.x-o.pos.x,X.z-o.pos.z)-W,D=Math.atan2(Math.sin(j),Math.cos(j)),Y=Math.abs(D)<.055?n.restSide:Math.sign(D),ae=.854-Math.abs(D)+.054*(Math.random()-.5);ae>.203&&(v=-Y*ae,x=o.time+Math.max(n.gait?1.493:.155,.606*o.sit+.984*o.lie+.23*o.sleep),m=.396+.437*ae,e=x+m+.538)}return p&&(x=Math.max(e,o.time+.77*o.sit+1.16*o.lie+.24*o.sleep),m=.39+.86*p,e=x+m+.655),c=h,l=0,w=null,o.stretch<.1&&(n.lead=v?-Math.sign(v):r>.65?n.restSide:ns()),e+(3.94+u)/i}function z(X){if(!w){const j=Math.max(n.bow,n.reach,n.trail,n.waking),D=a[0].lift>a[2].lift?-1:a[2].lift>0?1:n.lead,Y=n.waking>0&&n.waking<=.497?-n.restSide:D;w={progress:0,load:.49*j,duration:.176+.392*j,first:Y,from:{...n},stretch:o.stretch,pads:a.map(ae=>({...ae}))}}const W=w;W.progress=Math.min(1,W.progress+X/W.duration);const ne=W.progress,ee=1-He(.08,.965,ne);for(const j of["bow","arch","brace","raise","reach","tilt","shift","squint","waking","forward","trail"])n[j]=W.from[j]*ee;o.stretch=W.stretch*ee;const Z=.107*W.stretch,re=.085*W.stretch,C=W.from.waking;if(C>0&&W.from.reach>0){const j=C>.497?.497:0;n.wristFold=(C-j)*He(.441+Z,0,ne)+j*He(.939,.492+re,ne)}for(let j=0;j<4;j++){const D=W.pads[j],Y=a[j],ae=(j<2?-1:1)===W.first,he=j%2===0?ae:!ae,de=j%2===0,ie=he?ne:ne-(de?.492+re:.43),ge=he?Z:-re,se=1-He(.037,de?.407+ge:.519,ie),U=de?.449+ge:.556,J=Math.abs(D.z)+.241*D.remaining,oe=de?He(0,.29,J):He(.025,.58,J),N=ie>=U?0:Math.sin(Math.PI*He(0,U,ie))*oe;Y.z=D.z*se,Y.extend=D.extend*se,Y.fromRest=D.fromRest*se,Y.remaining=D.remaining*se,Y.flex=D.flex*se+.24*N;const fe=de?Math.max(.72*He(.05,.68,C),.55*D.fromRest):0;Y.lift=D.lift*se+.111*N*(1-fe)}ne===1&&(e=null,w=null)}function T(X){if(n.backStep=n.bowTurn=n.lineUp=n.leadYaw=0,n.gatherPads=!1,n.wristFold=null,o.mode!=="stretch"){e!==null&&z(X);return}if(v&&o.time<e+.881){const ie=ge=>He(x,x+m,ge);n.bowTurn=v*(ie(o.time)-ie(o.time-X))/X,n.leadYaw=.736*v*(1-ie(o.time)),n.lineUp=He(x-.31,x+.059,o.time)*(1-He(e+.473,e+.881,o.time))}if(p&&o.time>=x&&o.time<e){const ie=ge=>He(x,x+m,ge);n.backStep=-p*(ie(o.time)-ie(o.time-X))/X}const W=(o.time-e)*i,ne=W-u*He(1.22,2.156+u,W),ee=(ie,ge)=>He(ie,ge,ne),Z=(ie,ge,se,U)=>ee(ie,ge)*(1-ee(se,U)),re=He(0,.21,o.time-f),C=(ie,ge,se)=>{const U=ie[ge]+(se-ie[ge])*re;ie[ge]=Math.abs(U)<1e-5?0:U},j=(ie,ge)=>C(n,ie,ge);if(ne<2.06){const ie=(ge,se)=>Math.abs(se)<.001?h:(s-Math.sign(se)*ge)/Math.abs(se);c=Math.max(0,Math.min(h,ie(o.pos.x,Math.sin(o.heading)),ie(o.pos.z,Math.cos(o.heading))))}const D=c*ee(2.06,3.12),ae=Math.max(Math.abs(o.pos.x+Math.sin(o.heading)*(D-l)),Math.abs(o.pos.z+Math.cos(o.heading)*(D-l)))<s+.01?D-l:0;o.pos.x+=Math.sin(o.heading)*ae,o.pos.z+=Math.cos(o.heading)*ae,l=D;const he=Z(0,.21,.42,.67),de=Z(.4,.65,.89,1.16);j("shift",n.lead*(-he+de+.52*Z(1,1.38,1.55,1.9)-.46*Z(1.56,1.9,1.99,2.23)-.72*Z(2.25,2.65,3.28,3.75))),j("brace",Z(.25,.7,.89,1.295)*.47+Z(1.28,1.61,1.79,2.19)+.19*Z(2.29,2.61,2.73,3.01)),j("arch",Z(.04,.32,.41,.86)*.34+Z(2.39,3.16,3.2,3.86)),j("reach",Z(.08,.86,2.63,3.3)),j("raise",Z(.136,1.462,1.964,3.457)),j("bow",Z(.18,1.38,2.014,3.12)-.051*Z(1.415,1.685,1.727,1.963)),j("waking",p||v?0:r*(1-o.lie)*(1-ee(.23,1.175))),j("squint",Z(.66,1.18,2.2,2.72)),j("forward",.311*Z(1.326,1.733,1.845,2.184)+Z(1.73,2.47,2.72,3.42)+.22*r*Z(1.29,1.49,1.54,1.8)),j("tilt",n.lead*Z(.57,1.39,2.19,2.81)),j("trail",Z(2.39,2.99,3.2,3.81)),C(o,"stretch",Z(.158,1.23,2.066,3.007));for(let ie=0;ie<4;ie++){const ge=a[ie],se=ie%2===0,U=(ie<2?-1:1)===n.lead;if(se){const J=U?0:g,oe=ee(.157+J,.589+J),N=Z(.089+J,.301+J,.339+J,.64+J),fe=h+.195+(U?d:-d),ce=U?2.228:2.761,ze=ee(ce+.051,ce+.428),we=Z(ce,ce+.195,ce+.239,ce+.496);C(ge,"z",oe*fe-D-(fe-c)*ze);const le=1-r*(.42-.149*He(.13,.53,oe));C(ge,"lift",N*(U?.107:.088)*le+(.035+.101*(fe-c))*we),C(ge,"flex",N*.29-Z(.33+J,.47+J,.529+J,.65+J)*.157+we*.178),C(ge,"extend",oe*(1-ze)),ge.fromRest=v||p?0:He(.55,.9,r)*He(.268,.457,n.reach)*(1-ee(1.29,1.58)),ge.remaining=ge.fromRest*(1-ge.extend)}else{const J=U?.68:0,oe=Z(2.43+J,2.66+J,2.74+J,2.998+J),N=U?Z(2.974,3.11,3.17,3.36):0;C(ge,"z",c*ee(2.504+J,2.936+J)-D),C(ge,"lift",.112*oe+.057*N),C(ge,"flex",oe*.4+.64*N),C(ge,"extend",U?n.trail:0)}}}let A="stand",R=0,S=0,y=0,b=0,M=0,L=1.1,E=2.1,F=.7,I=.5,O=2.84,G=0,B=0,P=.64;const Q=()=>o.lie+o.sit+Math.max(o.stretch,n.reach,n.waking,n.trail,w?.load||0);function te(X){const W=Math.abs(o.step),ne=Math.abs(o.yawRate);n.pivot+=(He(.35,1.62,ne)-n.pivot)*(1-Math.exp(-X*8));const ee=(W>.038||ne>.017||Math.abs(o.targetStep)>.065)&&Q()<.37;if(ee&&!n.gait){const Y=n.turnOut?n.bearing:o.yawRate;n.cycle=(Y>0?.5:0)+(ne>.046?.198:0)*(1-n.turnOut)+.18*n.turnOut,o.hunt&&n.coil>.52&&ne<.35&&(n.cycle=o.strikeSide>0?.284:.784)}const Z=(o.hunt?.chase||0)*He(.12,1.67,Math.max(W,.74*o.targetStep));n.runOut=o.hunt?Z*He(1.23,2.88,W):Math.max(0,n.runOut-3.73*X),o.pace+=o.hunt?Z*(.48+.656*He(.29,2.82,W)):n.runOut*1.06;const re=o.hunt?.speed>3.5||o.meet?.speed>3.5?Math.max(W,.87*Math.abs(o.targetStep))/(o.scale||1):0,C=He(3.1,4.67,re);n.gallop+=Math.max(-X*3.1,Math.min(X*6,C-n.gallop)),C&&(o.pace=Math.max(o.pace,Math.min(5.75,re*.714)));const j=ne*1.315,D=1.65*He(.39,.082,W+.53*ne);if(n.cadence=Math.max(o.pace,Math.min(2.46,j),D),n.gait=ee?1.52:Math.max(0,n.gait-X*n.cadence),o.mode==="stretch"&&v&&o.time>x+m){n.gatherPads=o.time<e+.57;const Y=Math.max(0,e-o.time);n.gait=Math.min(n.gait,Y*1.49)}n.gait&&(n.cycle=(n.cycle+X*n.cadence)%1)}function V(X,W,ne,ee){const Z=o.time,re=o.mode==="lie"||o.mode==="nap",C=re||o.mode==="sit";if(A!==o.mode){A=o.mode;const Ce=C&&n.gait?.57:0,ue=C&&re?0:.19*o.sleep+.087*o.lie;y=Z+Ce+ue,S=o.lie,R=o.sit+S,C&&R<.12&&n.waking<.025&&(n.restSide=ns(),P=.65+.34*Math.random())}const j=Z-y,D=He(.04+(re?.36*(1-R):0),re?1.29:.729,j),Y=He(C?.042:.26*S,C?.978:.726+.229*S,j),ae=R+((C?1:0)-R)*Y;o.lie=Math.min(ae,S+((re?1:0)-S)*D),o.sit=ae-o.lie;const he=(Ce,ue,K)=>n[Ce]+=(ue-n[Ce])*(1-Math.exp(-X*K)),de=o.toy?He(.6,.049,o.lie+o.sit+o.stretch):0,ie=o.meet?.crouch??de*(o.crouch+.45*o.walk+.18);if(b+=(ie-b)*(1-Math.exp(-X*(ie>b?15:8))),o.crouch=b,o.hunt?.wind)M=Math.max(-11,Math.min(11,(o.wiggle-n.shimmy)/X)),n.shimmy=o.wiggle;else if(n.shimmy||M){const ue=Math.exp(-21*X),K=M+21*n.shimmy;n.shimmy=(n.shimmy+K*X)*ue,M=(M-21*K*X)*ue,Math.abs(n.shimmy)+Math.abs(M)<1e-4&&(n.shimmy=M=0)}const ge=o.hunt,se=ge?.launch||0,U=(ge?.chase||0)*He(.035,.63,o.step-o.targetStep)*He(.44,1.26,o.step);he("coil",ge?.coil||0,26),he("burst",se,se>n.burst?25:11),he("brake",U,U>n.brake?25:9);const J=de*(ge?.kind==="pat"?.46:ge?.kind==="hook"?.84:1),oe=J*(.29*o.swat+.71*(ge?.stroke||0)),N=J*(.49*(ge?.wind||0)+.74*(ge?.load||0)*(1-o.swat));he("draw",N,16),he("drive",oe,oe>n.drive?25:10.8),he("follow",n.drive-.52*n.draw,9.4),he("rollIn",(o.strikeSide||0)*oe,21);const fe=(1-o.walk)*(1-n.reach)*(1-o.sleep)*Math.max(0,1-b);Z>O&&(O=Z+2.05+Math.random()*4.7,G=ns()*(.3+.7*Math.random())),Z>L&&(L=Z+2.18+Math.random()*4.6,B=Math.random()*1.12-.54),Z>E+F&&(E=Z+.72+Math.random()*4.91,F=.42+Math.random()*.58,I=ns()*(.42+Math.random()*.69));const ce=He(0,1,(Z-E)/F);n.tip=I*Math.sin(ce*Math.PI*2.7)*Math.sin(ce*Math.PI),he("carry",B*(1-de)+.36*o.yawRate*de,1.61),he("settle",n.restSide*P*o.lie,3.8);const ze=o.maddie?.42*He(.67,.98,o.lie):0;he("tuckIn",ze+(1-ze)*He(.018,.93,o.sleep),4.82),n.lounge=o.lie*He(.089,.36,o.lie)*(.755+.307*n.tuckIn+.082*(P-.64)),n.unweight=.031*Math.sin(Math.PI*o.lie)+.014*o.lie*Math.sin(Math.PI*n.tuckIn);const we=-(o.strikeSide||0)*de*Math.min(1,o.swat+o.pawLift*5+(o.hunt?.load||0)*.64);he("weight",G*fe*(1-o.lie)+we,we?14:3.5);const le=He(.76,.99,o.sit)*fe,pe=le*(1-o.annoy),me=pe*o.lean,Le=pe*(.68*o.chin+.32*o.nudge);he("pressSide",me,Math.abs(me)>Math.abs(n.pressSide)?9:4.6),he("offerChin",Le,Le>n.offerChin?7.1:4.4);const Me=le*(.61*n.pressSide+.24*n.listen+.385*n.restSide*P+.254*n.weight);he("seatLoad",Me,5.4),he("interest",W*fe,7.5);const Pe=(.27*o.walk+.59*ee)*(1-de)*(1-o.sleep)*(1-o.lie);he("inspect",Math.min(1,ne*fe+de*(.51+.28*b+.17*(o.hunt?.stroke||0))+Pe),de?11:6.9),he("listen",o.yaw*(1-o.sleep),4.11);const je=(Ce,ue)=>Math.sin(Math.PI*He(ue,ue+.48,Ce));n.offset=n.restSide*(je(ae,0)-je(ae,.49)+je(o.lie,0)-je(o.lie,.49))}return{begin:k,bow:T,body:V,folded:Q,stepCycle:te,knead:hl(o,n)}}const Pn=(o,t,s,n)=>Se(o,t,1-qt(-s*n)),hn=o=>Math.atan2(ye(o),Ne(o)),dt=(o,t)=>Se(o,t,Math.random()),dl="juniper-v3-bond";function ul(o){const{x:t,y:s,z:n}=o.rest;return o.tail?"tail":s<-.3?"paws":s>.54?"ears":n>.82&&s<.395?"chin":n>.59&&s>.2?"cheek":n<-.22&&s>.07?"rump":n>.375+.19*Re(t)&&s<.14+.35*(n-.62)?"chest":s<-.122&&n<.293&&n>-.238?"belly":"back"}const fs=.057,pl=.147,ml=.075,ss=o=>Math.atan2(-o.y,ho(o.x,o.z))+Math.asin(Ie(.2,fs/o.range));function gl(o){const t=ve(),s=ve(),n=ve(),a=ve(),e=[ve(-7.8,2.7,3.2),ve(-6.5,1.8,-2.91),ve(-4.8,1,-5.7),ve(.8,1.7,-6),ve(5.5,1.25,2.7),ve(-4,.42,6.6),ve(6.61,.57,-3.86),ve(.6,2.16,6.7),ve(3.46,.06,3.6),ve(-1.8,.06,2.65)],i={yaw:0,pitch:0,roll:0};let l=!0,h=dt(3.9,6.1),d=-10,c=-10,r=0,f=!1,p=0,v=dt(1.2,2.13),m=-10,x=0,u=0,g=0,w=-10;function k(R,S){const y=o.traits.scale||1,b=(R.x-o.pos.x)/y,M=(R.z-o.pos.z)/y,L=Ne(o.heading),E=ye(o.heading),F=b*L-M*E-(S?.x??0),I=b*E+M*L-(S?.z??.805),O=(R.y-(o.elevation||0))/y-.727-(S?.y??.505),G=ho(F,I),B=Math.atan2(F,Se(xe(.27,I),I,_(.28,.68,G)));return{x:F,y:O,z:I,yaw:B,pitch:Math.atan2(fs-O,xe(.12,G)),range:ho(O,G)}}function z(R,S,y,b,M){const L=o.time;L<=M||b?t.copy(R):t.lerp(R,1-qt(-12*M)),(!y||b)&&(c=-1,h=xe(h,L+2.34));const E=k(t,S);let F=!1;if(L>h){const V=e.filter(X=>{const W=k(X,S),ne=ho(W.yaw-o.yaw,W.pitch-o.pitch);return Re(W.yaw)<1.24&&ne>.36&&ne<1.51});if(f=V.length===0||Math.random()<.26,f){const X=dt(-.51,.51)+o.yaw*.39,W=dt(1.52,2.24),ne=Ne(o.heading),ee=ye(o.heading);s.set(o.pos.x+X*ne+W*ee,.035,o.pos.z+W*ne-X*ee)}else s.copy(V[Math.floor(Math.random()*V.length)]);n.copy(s),f?(n.x+=.19*Ne(o.heading),n.z-=.19*ye(o.heading)):(n.y+=dt(.27,.84),n.z+=dt(-.43,.54)),F=!0,d=L,r=dt(.061,.144),c=L+dt(1.22,2.95),h=c+dt(2.8,6.4),p=dt(.31,.94)*-Math.sign(k(s,S).yaw)}const I=L<c,O=L-d,G=c-L,B=_(.65,.98,o.sit)*(1-_(.11,.52,E.pitch));l=Re(E.yaw)<(l?1.68+.82*B:1.42+.85*B)||b;const P=l;if(!y||!P||I||b)m=-1,v=xe(v,L+.59);else if(L>v&&o.blink<.49){const V=Re(E.yaw)>.58?-Math.sign(E.yaw):Math.random()<.5?-1:1;x=V*dt(.046,.174),u=dt(-.029,.214),g=V*dt(.17,.54),w=L,m=L+dt(.51,1.39),v=m+dt(1.37,3.04)}const Q=L<m;if(Q){const V=_(.253,.331,L-w)*_(.05,.294,m-L),X=_(4.4,1.1,E.range);E.yaw+=x*(.76+.42*X-.36*V),E.pitch+=u*(.77+.43*X-.24*V)}return I&&a.lerpVectors(s,n,_(.61,f?1.39:.77,O)),{aim:I?k(a,S):P?E:{yaw:0,pitch:.13},cue:F,active:I,person:P,hold:I&&O<r||Q&&L-w<.079,interest:I?p*_(.13,.53,O)*_(0,.41,G):L<m?g:0,inspect:I&&f?_(.15,.72,O)*_(0,.46,G):0}}function T(R,S,y,b){const M=o[R]-S,L=(R==="yaw"?6.4:5.5)*(o.toy||o.walk>.05?1:.58+.42*o.alert),E=xe(-L*2.18/y,Ie(L*2.18/y,M)),F=i[R]+y*E,I=qt(-y*b);i[R]=(i[R]-y*F*b)*I,o[R]+=(E+F*b)*I-E}function A(R,S,y,b,M,L,E){const F=o.motion,I=o.sleep,O=_(.52,1.16,y),G=_(.68,.986,o.sit)*(1-_(.09,.54,y)),B=1.117-.39*O+.971*G,P=L||E||o.walk>.03?0:F.interest*(1-I),Q=xe(-B,Ie(B,S*.94-.044*P)),te=E&&L?_(.38,.88,y)*(1-_(.08,.67,o.lie+o.sit)):0;o.track=Pn(o.track??0,te,15,R),o.drawBack=Pn(o.drawBack??0,te*_(.7,1.27,y),8.6,R);const V=o.track*(.12+.044*(o.hunt?.wind||0)),X=xe(-.485,Ie(E?1.202-.108*o.track:L?.829:.721,y*.94-.039*Re(P)-V)),W=o.toy?22:13+6*o.alert-2.3*o.nudge,ne=o.walk*.039*ye(nn*o.phase*2-.48);b||(T("yaw",Se(Q,.29*F.settle,I),W,R),T("pitch",Se(X-.6*ne+.009*o.breath,.042,I),W*.87,R));const ee=G*_(.81,1.91,Re(o.yaw))*Math.sign(o.yaw),Z=.155*F.interest-.144*F.settle*I+.054*F.weight+.03*F.listen-.182*ee;T("roll",Z-.035*o.yawRate+.026*o.alert,10.3,R);const re=(1-I)*(1-_(.75,1,o.blink)),C=(U,J,oe)=>o[U]=Pn(o[U],re*xe(-1,Ie(1,J/oe)),39,R);let j=S-o.yaw,D=y-o.pitch-ne;if(!L&&M>0&&!E){const U=M*Ne(y);L={x:U*ye(S),y:fs-M*ye(y),z:U*Ne(S)}}let ae=0;if(L){const{x:U,y:J,z:oe}=L,N=o.pitch+ne-o.chin*.19+.24*o.sleep+.027*o.stretch,fe=o.roll-.24*o.lean-.136*F.tilt,ce=U*Ne(o.yaw)-oe*ye(o.yaw),ze=U*ye(o.yaw)+oe*Ne(o.yaw),we=J*Ne(N)+ze*ye(N),le=ce*Ne(fe)+we*ye(fe),pe=we*Ne(fe)-ce*ye(fe)-fs,me=ze*Ne(N)-J*ye(N)-pl,Le=_(.018,.127,me);ae=Le,j=Se(j,Math.atan2(le,xe(.096,me)),Le),D=Se(D,Math.atan2(-pe,xe(.096,ho(le,me))),Le),M=ho(le,pe,me)}C("gazeX",j,xi);const he=xe(o.track,ae);C("gazeY",D+wi*he,bi(o.track));const de=Math.atan2(ml,xe(.05,M)),ie=vi*he,ge=M>0?Ie(.093+.03*o.track,de):0,se=ie+ge*(1-.65*_(.47,.985,Re(o.gazeX)));o.vergence=Pn(o.vergence,se*(1-I),18,R)}return{notice:z,locate:k,turn:A}}function yl(o){const t=[-1,1].map(n=>({side:n,pose:{swivel:0,fold:.06,bend:0},speed:{swivel:0,fold:0,bend:0},at:-1,duration:1,power:0}));o.ears=t.map(n=>n.pose);function s(n,a,e,i,l){const h=n.pose[a]-e,d=n.speed[a],c=d+i*h,r=qt(-i*l);n.speed[a]=(d-i*c*l)*r,n.pose[a]=e+(h+c*l)*r}return(n,a,e,i,l,h,d)=>{const c=o.time,r=o.contact?.rest;if(a){const f=t[(Re(e)>.15?e:o.motion.restSide)>0?1:0],p=zt(Re(e));f.at=c,f.power=.075+.464*p,f.duration=.32+.34*p}for(const f of t){const p=(c-f.at)/f.duration,v=f.power*_(0,.17,p)*_(1,.38,p),m=i&&l===f.side,x=m&&r&&o.zone==="ears"?_(.532,.665,r.y)*_(.065,.138,r.x*f.side)*_(.857,.784,r.z):0,u=x*.59+(m&&o.zone==="cheek"?.087:0),g=o.sleep*(1-.28*f.side*o.motion.restSide),w=xe(d*.55,o.annoy*.76)*(m?1:.94),k=Ie(.81,.067*(1-h)+.145*g+xe(w,u)),z=xe(-.5,Ie(1,e*f.side)),T=i?0:.54*z*(1-o.sleep),A=m&&o.zone==="back"?.31:0,R=-.055-.065*h+.07*f.side*o.motion.listen+.26*g,S=xe(T,v,A,x*.29,w*.66),y=xe(-.17,Ie(.54,R+S+.36*Ie(0,T)));s(f,"swivel",y,y>f.pose.swivel?32:15,n),s(f,"fold",k,k>f.pose.fold?25:13,n);const b=.033*k+.121*x-.012*f.speed.fold-.009*f.speed.swivel;s(f,"bend",b,30,n)}}}function Cl(o,t=dl,s=3.46){let n=0;try{n=zt((+localStorage.getItem(t)||0)/100)*100}catch{}const a={curiosity:.84,confidence:.71,sociability:.82,sensitivity:.57,preferences:{tail:-.88,paws:-.22,belly:-.53,chest:.66,chin:1,ears:.85,cheek:1,rump:.7,back:.58}},e={time:0,mode:"stand",heading:0,pos:ve(),targetStep:0,step:0,pace:1.17,phase:0,sit:0,lie:0,sleep:0,stretch:0,walk:0,chin:0,jaw:0,lick:0,lickSide:1,lean:0,nudge:0,lift:0,alert:0,attention:0,soften:0,pleasure:0,annoy:0,roll:0,yaw:0,pitch:0,blink:0,ears:[],gazeX:0,gazeY:0,track:0,drawBack:0,vergence:0,yawRate:0,tailFlick:0,knead:0,breath:0,bond:n,traits:a,zone:"",swat:0,wiggle:0,crouch:0,pawLift:0,hunt:null,toy:null,look:null,label:"Taking it all in",purr:0,contact:null,strikeSide:void 0,reachX:void 0,reachZ:void 0};let i=dt(10,15),l=dt(1.4,2.6),h=.431,d=-10,c=!1,r=-20,f=-20,p=-20,v=0,m=0,x=null,u=0,g=1/0,w=-20,k=!1,z=1,T=!1,A=.965,R=2.93,S=-10,y=0,b=0,M=0,L=null,E=null,F,I="stand",O=0,G="stand",B=0,P=1,Q=-10,te=0,V=-10,X=Math.floor(n),W=0,ne=0;const ee=ve(),Z=tc(e);s>3.46&&(e.padLimit=s+.548);const re=fl(e),C=gl(e),j=yl(e);for(const se of[e,e.motion,e.face,...e.motion.paws])for(const[U,J]of Object.entries(se))Number.isInteger(J)&&(se[U]=.5,se[U]=J);function D(se,U,J="stand"){if(se==="stretch"&&e.mode===se)return;const oe=e.time;if(g=1/0,F=null,O=oe,S=-10,M=0,L=se==="sit"&&e.hunt?.watch?{ball:e.toy,until:oe+.51+.21*e.hunt.rest}:null,se==="play"?(c=!1,e.purr=0):(e.toy=e.hunt=null,e.swat=e.wiggle=e.crouch=e.pawLift=0),se==="walk"){z=dt(.79,1.11),F=U||ve(dt(-2.82,2.82),0,dt(-2.7,2.7)),!U&&F.distanceTo(e.pos)<1.72&&(F=e.pos.clone().negate().add(ve(.95,0,.5))),F.x=xe(-s,Ie(s,F.x)),F.z=xe(-s,Ie(s,F.z));const N=F.x-e.pos.x,fe=F.z-e.pos.z;y=hn(Math.atan2(N,fe)-e.heading),b=.51*_(.15,.92,e.walk)*_(1.96,.57,Re(y)),I=J,B=1}se==="stretch"?(G=J,i=re.begin(J==="stand"?E:null)):i=oe+(se==="nap"?dt(38,64):se==="lie"?dt(20,32):dt(11,23)),e.mode=se}function Y(se){const U=ve(se.x,0,se.z).sub(e.pos),J=U.length();J>2.5?D("walk",e.pos.clone().addScaledVector(U,1-1.68/J),"sit"):J>1.28?D("walk",e.pos.clone().addScaledVector(U,.56/J),"sit"):D("sit"),L=null,V=e.time,B=1,T=!0,e.annoy*=.55}function ae(se,U){if(e.contact=se,!se){x&&m>.64&&e.pleasure>.41&&e.annoy<.17&&e.zone==="cheek"&&(l=e.time+dt(.52,.83),h=dt(1.1,1.57),k=!0),x&&u>1.27&&e.pleasure>.57&&e.annoy<.1&&e.time-w>12&&(e.zone==="cheek"||e.zone==="chin")&&e.time-f<.37&&(g=e.time+.232,e.lickSide=P),x=null,e.time-r>.6&&(m=0,te=0);return}g=1/0;const J=se.rest,oe=ul(se),N=x?Ie(.24,x.distanceTo(J)):0,fe=N/xe(U,.01),ce=x&&oe==="back"&&J.z>x.z+.009&&J.z-x.z>N*.6,ze=a.preferences[oe];if(e.time-r>.22&&(p=e.time,v=0,u=0),v||(W=e.yaw,ne=e.pitch,P=Re(J.x)>.028?Math.sign(J.x):Math.sign(e.yaw)||1),(!x||ee.distanceToSquared(J)>.005**2)&&(ee.copy(J),f=e.time,p=e.time),v+=U,(e.mode==="walk"||e.mode==="play")&&v>.18&&e.annoy<.48&&e.time-Q>1&&D("stand"),ze>0&&fe<5&&e.time-f<.33&&(c=!0,m+=U,oe==="chin"||oe==="cheek"?u+=U:u=0,e.bond=Ie(100,e.bond+U*(.5+N*15)*ze),Math.floor(e.bond)>X)){X=Math.floor(e.bond);try{localStorage.setItem(t,X.toFixed(0))}catch{}}e.zone=oe;const we=xe(0,ze),le=U*(e.time-f<.26?1:.12);e.pleasure=zt(e.pleasure+we*le*.85),te=xe(0,te+(ce?N*1.8:-U*.38)),te>.33&&e.time-Q>1.2&&(Q=e.time,te=0,e.annoy=zt(e.annoy+.21)),e.annoy=zt(e.annoy+le*(-Ie(0,ze)*.81+(fe>6?.12:0))-.16*we*U),e.annoy>.78&&e.mode!=="walk"&&(D("walk",e.pos.clone().multiplyScalar(-.6).add(ve(-Math.sign(J.x||1)*1.63,0,.45)),"sit"),Q=e.time),Re(J.x)>.078&&(P=Math.sign(J.x)),x=J.clone()}function he(se,U=0){const J=Re(e.yawRate),oe=xe(0,Re(se)-U*J);return _(1.65,.16,oe)*(1-.7*_(.46,1.74,J-U*3))}function de(se,U,J,oe){return Ie(U+J*_(.54,2.47,Re(se)),Re(se)*oe)}function ie(se,U){return _(3.38,2.76,xe(Re(e.pos.x),Re(e.pos.z)))*_(.45,1.39,Re(U))*Re(se)*.12}function ge(se,U,J,oe=0){const N=e.time+=se;E=U,e.contact&&(r=N);const fe=N-r,ce=fe<.1,ze=e.zone==="cheek"||e.zone==="ears"||e.zone==="chin",we=fe<.24&&a.preferences[e.zone]>0,le=_(.33,.06,N-f),pe=m>.48&&we,me=(De,Ge,et)=>e[De]=Pn(e[De],Ge,et,se);e.contact&&e.mode==="nap"&&f>O&&le>0&&v>.84&&D("lie"),fe<.48&&e.mode!=="walk"&&e.mode!=="stretch"&&(i=xe(i,N+6)),N>=i&&e.mode!=="walk"&&(!e.resident||e.mode==="stretch")&&(e.mode==="stretch"?D(G):e.mode==="lie"?D(Math.random()>.55?"nap":"stretch",null,"walk"):e.mode==="nap"?D("stretch",null,"walk"):e.mode==="sit"?D(Math.random()<.6?"lie":"walk",null,"lie"):e.mode==="stand"&&D(Math.random()<.54?"sit":"walk",null,"sit"));const Le=N-O;re.bow(se);const Me=e.motion,Pe=!e.toy&&!F&&e.mode!=="stretch"&&e.mode!=="nap"&&e.sleep<.2;(!Pe||oe>.03||e.walk>.12)&&(g=1/0),N>=g&&(w=g,g=1/0);const je=(N-w)/.531;e.lick=je>0&&je<1?je:0,e.jaw=xe(oe,.49*_(0,.237,je)*_(1,.754,je));const Ce=N-(e.look?.time??-10),ue=Pe&&Ce<1.14&&fe>.32?C.locate(e.look.p,J):null,K=ue&&Re(ue.yaw)<1.47&&e.look.time>r+.16;L&&(ce||K||N>=L.until)&&(L=null);const ot=Pe&&!L&&Le>.8&&N>S&&fe>.65&&!K,_e=C.notice(U,J,ot,N-V<2.47,se),qe=N<S&&!K&&fe>.63,Ue=qe?_(0,.62,S-N):M,We=K?_(.83,.37,ue.range)*_(.08,.49,Ce)*_(1.12,.68,Ce):0;re.body(se,_e.interest-(K?.57*ue.yaw*We:0),_e.inspect+(K?.52*_(-.14,.47,ue.pitch)*We:0),Ue),me("sleep",e.mode==="nap"?_(.95,2.8,Le):0,e.mode==="nap"?2.6:5);let{yaw:Ee,pitch:Fe}=_e.aim,$e=(Pe||N-V<2.47)&&!qe&&!L?_e.aim.range:0,it=null;qe&&(Ee=Se(Ee,y*.09,Ue),Fe=Se(Fe,.49,Ue));let Ye=0,Xe=0,ct=0;const ht=re.folded();if(Me.bearing=Me.turnOut=0,F){let De=F.clone().sub(e.pos),Ge=De.length();const et=hn(Math.atan2(De.x,De.z)-e.heading);if(Ge<.09)D(I),N-V>3&&e.mode!=="sit"&&e.annoy<.32&&(S=N+dt(.83,1.36));else{Me.bearing=et,Me.turnOut=_(.07,.377,Re(et))*_(1.93,1.41,Re(y))*(1-b/.51);const pt=_(Se(.38,.175,Me.turnOut),.04,ht)*_(.18,.52,Le+b);Xe=Math.sign(et)*de(et,1.59,.63,3.59)*pt;const Ze=Ie(1.61*z*(e.stride??1),Ge*3.75),ft=_(.2,.89,Ge)*ie(Xe,et);if(Ye=Ze*he(et)*pt+ft,ct=Ze*he(et,.244)*_(.057,.403,Le+b)*_(.48,.07,ht)+ft,N-V>2.47)M=_(1.8,.33,Ge)*_(.85,.26,Re(et)),Ee=et*.87+.09*y*M,Fe=.223+.26*M+.073*_(.81,.12,Le);else{const Ht=N-V,jt=_(.76,1.09,Ht)*_(1.87,1.33,Ht)*pt*_(.075,.325,Ge)*_(1.65,.31,Re(et));Fe=Se(Fe,.34+.1*_(1.63,.41,Ge),jt*.77),Ee=Se(Ee,et*.84-.109*Me.restSide,jt*.75)}}}const xt=e.toy||L?.ball;if(xt){const De=xt.clone().sub(e.pos),Ge=ho(De.x,De.z),et=hn(Math.atan2(De.x,De.z)-e.heading);if(e.toy){const ft=e.hunt,Ht=ft.drive*_(.48,.06,ht)*(1-_(.05,.42,e.swat)),Tt=et-ft.line*_(2.02,1.09,Ge);if(Xe=Math.sign(Tt)*de(Tt,1.65,.71,3.81)*Ht*_(.044,.29,Re(Tt)),Ge<ft.reach-.05||Ge>ft.reach+.024){const jt=Ie(ft.speed,xe(-.57,(Ge-ft.reach)*(4.1+2.61*ft.chase)))*Ht,eo=_(ft.reach+.081,ft.reach+.71,Ge)*ie(Xe,Tt);Ye=jt*he(Tt)+eo,ct=jt*he(Tt,.244)+eo}(!ft.watch||e.swat>.07)&&(B=1)}const pt=C.locate(xt,J),Ze=_(1.72,.74,Re(et));Ee=Se(et*.65,pt.yaw,Ze),Fe=Se(.39,ss(pt),Ze),Ze>.65&&(it=pt)}if((L||e.mode==="nap")&&Me.frontPads){const De=L?e.strikeSide:-Me.restSide,Ge=L?.55:.71,et=Me.frontPads[De>0?1:0],pt=ve(et.x+Ge*ye(e.heading),.05,et.z+Ge*Ne(e.heading));if(L){const Ze=_(.088,.429,Le);pt.lerp(L.ball,1-Ze*.53),_e.person&&pt.lerp(U,_(.229,0,L.until-N)),it=C.locate(pt,J),Ee=it.yaw,Fe=ss(it)}else{const Ze=_(.36,1.41,Le),ft=C.locate(pt,J);Ee=Se(Ee,ft.yaw,Ze*.73),Fe=Se(Fe,ss(ft),Ze*.8),$e=Se(_e.aim.range||0,ft.range,Ze)}}if(Me.bowTurn&&(Xe=Me.bowTurn,Ye=.162*Re(Xe)),Me.lineUp&&(Ee=Se(Ee,Me.leadYaw,Me.lineUp),Fe=Se(Fe,.46,Me.lineUp)),Me.backStep&&(Ye=Me.backStep,Ee=0,Fe=.38),e.meet){const De=hn(e.meet.heading-e.heading),Ge=_(.46,.05,ht);Me.bearing=De,Me.turnOut=_(.12,.68,Re(De)),Xe=xe(-3.3,Ie(3.3,De*4.8))*Ge,Ye=e.meet.speed*Ge*_(1.16,.22,Re(De)),ct=0}if(e.targetStep=ct||Ye,!e.toy&&Me.runOut&&(Xe*=_(.52,.025,Me.runOut)),e.perchTurn!=null?(e.yawRate=e.perchTurn,e.perchTurn=null):me("yawRate",Xe,12),e.heading=hn(e.heading+e.yawRate*se),Me.backStep)e.step=Me.backStep;else{const De=e.hunt?.chase||0;me("step",Ye,Ye<e.step?14+3*De:6.4+6*De)}e.pos.x+=ye(e.heading)*e.step*se,e.pos.z+=Ne(e.heading)*e.step*se,Me.backStep&&(e.pos.x=xe(-s,Ie(s,e.pos.x)),e.pos.z=xe(-s,Ie(s,e.pos.z))),e.pace=.938+.587*zt(Re(e.step)/1.7)+.122*zt(Re(e.yawRate))+.027*ye(N*2.9),me("walk",zt(Re(e.step)*2+Re(e.yawRate)*.63),9),re.stepCycle(se),e.phase=Me.cycle,o.rotation.y=e.heading,o.position.x=e.pos.x,o.position.z=e.pos.z,e.pleasure=xe(0,e.pleasure-se*(ce?.04:.119)),e.annoy=xe(0,e.annoy-se*(ce?.02:.136)),B=xe(0,B-se*.67);const Ke=_(1.12,.41,N-Q);me("alert",xe(B,Ke,e.annoy),9),K&&(Ee=ue.yaw,Fe=Se(ue.pitch,ss(ue),_(.185,.29,ue.range)),it=ue);const wt=_e.cue||T||(e.toy||F)&&Le<=se+1e-5;j(se,wt,hn(Ee-e.yaw),ce,P,B,Ke),T=!1,wt&&(d=N);const Ut=_(1.32,.197,N-d),Rt=e.hunt?e.hunt.watch?.58:.8+.2*e.hunt.wind:0,Je=K?.44+.41*We:_e.active?.24:0,Te=xe(Ut,Je,Rt,Re(Me.interest)*.69,e.alert);me("attention",Te*(1-e.sleep),Te>e.attention?18:3.4),N>l+h&&(l=N+dt(2.1,5.8),k=ot&&_e.person&&(e.lie>.7||e.pleasure>.44)&&Math.random()<.47,h=k?dt(.98,1.52):dt(.369,.462));const Be=Rt||e.walk>.41||e.alert>.48||e.sleep>.47||Ut>.53;Be&&k&&N>=l&&(e.soften=e.blink,k=!1,h=.398,l=N+1.62),Be&&N-l<se&&(l=xe(l,N+.72));const lt=(N-l)/h,vt=k?.4*_(0,.18,lt)*_(.49,.238,lt)+_(.27,.49,lt)*_(1,.643,lt):_(0,.234,lt)*_(1,.552,lt),bt=N-p,gt=ze&&m>.36&&e.annoy<.22?_(.26,.82,bt)*_(1.62,.95,bt)*_(.72,.19,fe):0,nt=ze&&we?_(.08,.62,v)*_(1.22,.66,v):0,ut=ze?zt((we?.19+le*.41:0)+gt*.77+nt*.43):0;me("nudge",ut,6),me("lean",ut*P*(e.zone==="chin"?.22:1),8),me("chin",e.zone==="chin"?_(.84,.34,fe):.18*ut+.54*nt+.37*gt,7),me("lift",we&&e.zone==="rump"?(.55+.45*le)*(1-e.lie-e.sit):0,5.6),re.knead(se,we&&le>.14,pe&&Ke<.1),me("purr",c?(.85+.15*e.bond/100)*e.pleasure*(1-e.annoy)*(1-Ke):0,2.4);const Ot=(1-e.sleep)*(.039*e.sit+e.lie*(.096+.027*ye(.94*N)-.016*e.breath))*(1-.88*e.attention),tt=_(.5,.087,e.attention)*_(.23,.91,Le)*(.062*e.sit+.087*e.lie)*_(1.27,3.6,N-d),ao=_(.83,.18,fe),Pt=.29*_(.09,.43,je)*_(.91,.5,je)+.157*e.pleasure+ut*.87+(pe?.18:0)+Ot+.22*e.pleasure*ao+tt,Ae=e.mode==="nap"?xe(e.sleep,_(.89,2.42,Le)):e.sleep,Vt=xe(Ae,zt(xe(Pt,Me.squint*1.03))*(1-e.alert)*(1-.75*e.walk));me("soften",Vt,Vt>e.soften?14:Be?16:8.4),e.blink=e.soften+(1-e.soften)*vt,A+=se*(1+.41*e.walk+.22*e.alert)/R,A>=1&&(A-=1,R=dt(2.59,3.22)),e.breath=2*_(0,.39,A)*_(.954,.39,A)-1+e.purr*.06*ye(N*42);const jo=e.hunt?(e.strikeSide||0)*(.65*e.hunt.wind-.47*e.hunt.stroke):0;e.tailFlick=.53*Ke*ye(N*13)+.68*e.annoy*ye(N*8)+jo+Me.tip*(1-.87*e.sleep);const Zt=_(.62,.11,fe);if(Zt>0){let De=W,Ge=ne;if(ze){const et=e.zone==="ears",pt=e.zone==="chin";De-=P*(pt?.051:et?.18:.19+.24*nt+.13*gt),Ge+=et?.157:pt?-.125:-.097*ut}else if(e.zone==="chest"){const et=_(.092,.67,v);Ge-=et*(.089+.048*le),De*=1-.31*et}else e.zone==="paws"?(De=P*.36,Ge=.68):(De=Se(W,P*1.19,e.zone==="back"?.36:.78),Ge=Se(ne,.22,.51));Ee=Se(Ee,De,Zt),Fe=Se(Fe,Ge,Zt)}if(Ke>.2&&(Ee=P*.96,Fe=.1),Ee=Se(Ee,.11*Me.tilt,Me.reach),Fe=Se(Fe,.28-.146*Me.forward-.072*Me.brace,Me.bow),(Zt>.12||Ke>.2||Me.bow>.1||Me.lineUp>.1)&&(it=null,$e=0),e.meet){const De=e.meet;if(Ee=De.yaw,Fe=De.pitch,it=null,$e=0,e.blink=xe(e.blink,De.blink||0),e.lick=De.lick||0,De.lick&&(e.jaw=xe(e.jaw,.48*_(.03,.28,De.lick)*_(.95,.61,De.lick))),e.tailFlick+=De.flick||0,De.fold)for(const Ge of e.ears)Ge.fold=xe(Ge.fold,De.fold)}if(e.stationLook){const{side:De,weight:Ge,yaw:et}=e.stationLook;Ee=Se(Ee,et,Ge),Fe=Se(Fe,-.08,Ge);const pt=e.ears[De>0?1:0];pt.swivel=xe(pt.swivel,.55*Ge),it=null,$e=0}C.turn(se,Ee,Fe,!e.defense&&!e.stationLook&&_e.hold,$e,it,xt),Z(se,We),e.label=e.annoy>.55?"Needs a little space":Ke>.25?"On alert":e.toy?e.hunt.watch?"Watching the yarn":e.hunt.stroke>.91?"Got it!":e.walk>.5?"Chasing the yarn":"Ready to pounce":e.mode==="walk"?"Exploring":e.sleep>.71?"Fast asleep":e.mode==="stretch"?"Big stretch":gt>.23?"Asking for more":e.lift>.29?"Arching her back":e.chin>.54?"Chin scratches":e.knead>.45?"Making biscuits":e.purr>.25?"Purring":e.mode==="nap"?"Drifting off":e.mode==="lie"?"Lounging":e.mode==="sit"?"Sitting pretty":_e.active?"Listening":"Taking it all in"}return Object.assign(e,{mode:"lie",lie:1,yaw:.93,pitch:-.269,roll:.045}),e.motion.listen=e.yaw,{s:e,tick:ge,act:D,call:Y,touch:ae}}const Ka=10**(-31.6/20);function xl(o,t){let s,n;return(a,e=!1)=>{if(!a){s&&!s.paused&&s.pause(),n&&(n.gain.cancelScheduledValues(o.currentTime),n.gain.setValueAtTime(0,o.currentTime));return}if(!s){if(!e)return;const i=document.getElementById("loading");if(i&&(!i.classList.contains("ready")||getComputedStyle(i).visibility!=="hidden"))return;s=new Audio,s.preload="none",s.loop=!0,n=o.createGain(),n.gain.value=0;const l=o.createDynamicsCompressor();l.threshold.value=-21,l.knee.value=5,l.ratio.value=2.5,l.attack.value=.002,l.release.value=.125,o.createMediaElementSource(s).connect(l).connect(n).connect(t),s.addEventListener("seeked",()=>{s.currentTime<.3&&!s.paused&&(n.gain.setValueAtTime(0,o.currentTime),n.gain.setTargetAtTime(Ka,o.currentTime,.52))}),s.addEventListener("playing",()=>{s.paused||n.gain.setTargetAtTime(Ka,o.currentTime,.52)}),s.src="/cat-home-simulator/assets/quiet-room.mp3"}s.paused&&s.play().catch(()=>{})}}const wl='<a href="./credits/">Credits</a>',vl={play:"M19 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM4 6q7 3 8 12M6 4q7 3 9 12M5 14l4-4M12 8l4-4m-2 7 4-4M10 18q3 4 7 2t5 0",call:"M4 11c1-4 3-5 6-5l3-3 1 4q3 1 3 4l3 1-2 3h-4l-3 6H5V11zm14-5 2-2m0 5 2-1",walk:"M7 9c-3 0-4-7-1-7s4 7 1 7zm10 5c3 0 4-7 1-7s-4 7-1 7zM6 12h3v3H6zm9 5h3v3h-3z",sit:"M8 19h9v-8l-4-3-1-5-3 3-5-1 1 6c3 1 3 4 3 8Zm4 0v-5m5 5c6 2 5-5 3-6",lie:"M3 18h17c3-6-2-9-8-7L9 8 5 9 2 7l1 8 5 1 2-2m0 4h8",stretch:"m2 18 6-1 5-10c2-3 5-1 6 2l1 9h-4l-2-5-5 5H2Zm17-9q4-2 2-5M5 14l-2-3 5 1",nap:"M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12ZM14 5h6l-6 6h6",focus:"M2 8V3h6m8 0h6v5m0 8v5h-6m-8 0H2v-5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0",mute:"M4 9h4l5-4v14l-5-4H4zm13 1 5 5m0-5-5 5",audio:"M3 9h4l5-4v14l-5-4H3zm13 0q3 3 0 6m3-9q6 6 0 12",help:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 5 2.3Q12 12 12 14m0 3v.2"},Za=o=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+vl[o]+'"/></svg>';function jl(o,t,s,n,a){const e=f=>document.getElementById(f);function i(f,p,v,m){let x=document.createElement("button");return x.innerHTML=Za(p)+(f==="actions"?"<span>"+v+"</span>":""),x.title=v,x.setAttribute("aria-label",v),x.onclick=u=>m(x,u),x.id=p,e(f).append(x),x}let l=e("guide");l.innerHTML="<strong>In the sunroom</strong>"+[["Stroke Maddie","Move over her fur"],["Orbit","Drag the room"],["Zoom","Scroll or pinch"],["Walk around","W A S D"],["Pan","Right-drag"],["Move up or down","E / Q"],["Send her over","Double-tap the rug"],["Find Maddie","Space"]].map(([f,p])=>"<div>"+f+"<kbd>"+p+"</kbd></div>").join("")+'<a href="./">Back to the house</a>'+wl,o.robot||i("options","focus","Find Maddie",t);const h=i("options","audio","Sound",(f,p)=>{n.toggle(p),c()});let d;function c(){d=n.on,h.innerHTML=Za(d?"audio":"mute"),h.title=d?"Mute sound":"Turn on sound",h.setAttribute("aria-label",h.title)}if(c(),i("options","help","Controls",f=>{l.hidden=!l.hidden,f.setAttribute("aria-pressed",!l.hidden)}),document.addEventListener("pointerdown",f=>{f.target.closest("#guide,#help")||(l.hidden=!0,e("help").setAttribute("aria-pressed",!1))}),!o.robot){i("actions","call","Call",()=>{s(),n.reply(o.s)}),i("actions","play","Play",a);for(let[f,p]of Object.entries({walk:"Walk",sit:"Sit",lie:"Lie down",stretch:"Stretch",nap:"Nap"}))i("actions",f,p,()=>{o.act(o.s.mode===f?"stand":f),t(!1)})}let r="";return()=>{d!==n.on&&c();const f=o.s;if(f.label!==e("state").textContent&&(e("state").textContent=f.label),!o.robot&&f.mode!==r){for(const p of e("actions").children)p.setAttribute("aria-pressed",p.id===f.mode);r=f.mode}}}function Dl(o){let t,s;const n="juniper-v3-sound";let a=!0;try{a=localStorage.getItem(n)!=="off"}catch{}let e,i,l,h,d,c,r,f=-20;const p={},v=["purr","greeting","fur1","fur2","fur3","paw1","paw2","paw3","tap","roll"];let m,x,u,g=0,w=-1,k=-1,z=-1,T=0,A=!1,R=-1;const S=new Map;let y=1,b=0;const M=new Float32Array(4);function L(V,X){const W=e.currentTime;X.gain.setTargetAtTime(0,W,.009),V.stop(W+.05)}function E(){m&&(L(m.voice,m.amp),m=null)}function F(V,X,W,ne,ee,Z){const re=V.contact?.rest;if(re&&u?g+=Math.min(.1,re.distanceTo(u)):g=0,u=re,g>.032&&V.time-w>.31){const j=Math.min(1,g*4.2);y=(y+1+ +(Math.random()<.5))%3,te("fur"+(y+1),ne*(.13+.07*j),0,.88+.3*j),w=V.time,g=0}for(let j=0;j<4;j++){const D=X[j],Y=D.foot.pos.y-D.foot.p.y;if(M[j]=Math.max(M[j],Y),M[j]>.044&&Y<.012){const ae=Math.min(1,M[j]/.146)*(D.fore?1:.64);if(M[j]=0,V.time-k<.08)continue;b=(b+1+ +(Math.random()<.5))%3,te("paw"+(b+1),ne*(.008+ae*(.014+.029*Math.min(1,Math.abs(V.step)))),0,.9+Math.random()*.21),k=V.time}}if(A&&V.mode!=="play")for(const[j,{name:D,amp:Y}]of S)D==="tap"&&L(j,Y);A=V.mode==="play",z!==W.tap&&(z=W.tap,E(),A&&z>=Z&&te("tap",ee*(.038+.094*W.force),0,.81+W.force*.14+.17*Math.random()));const C=A?W.rolling:0;if(C<.035){E();return}if(C>.04&&!m&&x){const j=e.createBufferSource(),D=e.createGain();j.buffer=x,j.connect(D),D.gain.value=0,D.connect(d),j.onended=()=>{j.disconnect(),D.disconnect()},m={voice:j,amp:D,rate:.91+.17*Math.random()},j.start()}if(m){const j=e.currentTime,D=Math.min(1,C*.62);m.voice.playbackRate.setTargetAtTime(m.rate*(.74+D*.42),j,.06),m.amp.gain.setTargetAtTime(ee*.047*D,j,.034)}}const I=v.map(V=>fetch("/cat-home-simulator/assets/sound/"+V+".wav").then(X=>{if(!X.ok)throw Error("Missing recording "+V);return X.arrayBuffer()}).catch(X=>(console.error(X),null)));function O(){e=new AudioContext,i=e.createGain(),i.gain.value=0,i.connect(e.destination),l=e.createStereoPanner(),l.connect(i),d=e.createStereoPanner();const V=e.createBiquadFilter();V.type="lowpass",V.frequency.value=2750,V.Q.value=-3,d.connect(V),V.connect(i),h=e.createBiquadFilter(),h.type="lowpass",h.frequency.value=1640,h.Q.value=-3,h.connect(l),v.forEach((X,W)=>{p[X]=I[W].then(ne=>ne&&e.decodeAudioData(ne))}),o&&(t=o({ctx:e,bus:i,audio:p,note:te,fade:L}),s=xl(e,i)),p.purr.then(X=>{r=X}).catch(console.error),p.roll.then(X=>{x=X}).catch(console.error),P(),e.addEventListener("statechange",()=>{e.state==="running"&&P()})}function G(){c&&(L(c.voice,c.amp),c=null)}function B(V,X){const W=e.currentTime;if(X<.002){if(!c)return;if(X=0,W-c.last>.86){G();return}}if(!c){if(!r)return;const ne=e.createBufferSource(),ee=e.createGain();ne.buffer=r,ne.loop=!0,ee.gain.value=0,ne.connect(ee),ee.connect(l),ne.onended=()=>{ne.disconnect(),ee.disconnect()},ne.start(0,V%r.duration),c={voice:ne,amp:ee,last:W,level:0}}X>0&&(c.last=W),Math.abs(X-c.level)>5e-4&&(c.amp.gain.setTargetAtTime(X,W,.12),c.level=X)}function P(){if(!e)return;const V=e.currentTime,X=a&&!document.hidden;if(i.gain.setTargetAtTime(X?1:0,V,.018),s?.(X),!X){T++,R=-1,t?.reset(),G(),E();for(const[W,{amp:ne}]of S)L(W,ne);S.clear(),u=null,M.fill(0)}}function Q(V){!a||document.hidden||(e||O(),e.state!=="running"&&e.resume().catch(console.error),V?.isTrusted&&(V.type!=="pointerdown"||V.pointerType!=="touch")&&s?.(!0,!0))}function te(V,X,W=0,ne=1,ee,Z){if(!e||!p[V])return;const re=e.currentTime+W,C=T;p[V].then(j=>{if(!j||!a||document.hidden||C!==T||e.currentTime-re>.6||!ee&&V==="tap"&&!A)return;if(!ee&&(V==="tap"||V==="greeting")){for(const he of S.values())if(he.name===V)return}const D=e.createBufferSource(),Y=e.createGain();D.buffer=j,D.playbackRate.value=ne,Y.gain.value=X,D.connect(Y),Y.connect(ee??(V==="tap"?d:V.startsWith("paw")?h:l)),S.set(D,{amp:Y,name:V}),D.onended=()=>{S.delete(D),D.disconnect(),Y.disconnect()};const ae=Math.max(re,e.currentTime);D.start(ae),Z?.(ae),!ee&&V==="greeting"&&(R=ae)}).catch(console.error)}for(const V of["pointerdown","touchend","keydown","click"])window.addEventListener(V,X=>{X.target.closest?.("#audio")||Q(X)},!0);return document.addEventListener("visibilitychange",()=>{!document.hidden&&e&&Q(),P()}),a&&O(),{get on(){return a},get audible(){return a&&e?.state==="running"},get jaw(){if(R<0||!a||!e||e.state!=="running")return 0;const V=e.currentTime-R;if(V<-.054||V>.359)return 0;const X=Math.min(1,(V+.054)/.178,(.359-V)/.235);return X*X*(3-2*X)},toggle(V){a=!a;try{localStorage.setItem(n,a?"on":"off")}catch{}a&&(Q(V),o||te("greeting",.54,.045)),P()},reply(V){if(!(!a||document.hidden||V.annoy>.42)){if(t)return t.reply(V);V.time-f<8||(f=V.time,te("greeting",.54,.18))}},updateRoom(){a&&!document.hidden&&e?.state==="running"&&t?.update()},update(V,X,W,ne,ee,Z){if(!e||!a||document.hidden)return;const re=e.currentTime,C=Math.max(1,-X.z),j=Math.max(1,-ee.z);e.state==="running"&&F(V,W,ne,Math.min(1,3.9/C),Math.min(1,3.9/j),Z),d.pan.setTargetAtTime(Math.max(-.78,Math.min(.78,ee.x*1.55/j)),re,.045);const D=V.contact&&V.traits.preferences[V.zone]>0?Math.min(.4,.22+V.pleasure*.4):0,Y=V.mode==="nap"?.135*V.sleep:0,ae=Math.min(.94,.87*V.purr+D+Y)*Math.min(1,3.9/C);V.mode==="play"?G():e.state==="running"&&B(V.time,ae);const he=Math.max(-.72,Math.min(.72,X.x/C*1.4));l.pan.setTargetAtTime(he,re,.08)}}}export{Ml as A,y0 as B,S0 as C,n0 as D,d0 as E,da as F,Il as G,Pl as H,x0 as I,w0 as J,ua as K,f0 as L,_i as M,Li as N,Sl as O,Xt as P,Hr as Q,$c as R,wl as S,ve as V,zt as a,ye as b,Ie as c,Ne as d,qt as e,_l as f,ps as g,ms as h,ha as i,Se as j,Re as k,Ll as l,xe as m,Rl as n,kl as o,zl as p,Cl as q,Fl as r,_ as s,nn as t,Dl as u,jl as v,El as w,Tl as x,Al as y,kc as z};
