import{aQ as ya,aq as cr,ao as Zs,a3 as An,V as at,d as Dt,s as Jt,B as Fo,c as jt,D as Eo,M as co,z as mi,aE as gi,G as xs,S as wa,o as Ho,p as lr,F as Rs,t as Ln,R as xa,aN as Mn,aF as yi,aR as hr,Q as ss,E as fr,a4 as va,m as dr,U as ur,ak as pr,q as mr,al as wi,v as $t,aS as gr,W as mo,N as so,ab as yr,b as Io,aT as wr,l as mn,C as wo,f as Ls,L as cn,H as uo,O as en,P as xi,aD as vi,e as ba,aO as xr,aP as vr,aM as _s,aU as Sn,aV as br,aW as ka,aj as bn,a8 as kr,Y as ln,aL as To,aX as Ma,aY as Mr,aZ as zr,a_ as Tr,a$ as Ar,aC as hs,aB as Yo,b0 as Sr,b1 as Vn,b2 as Go,b3 as Rr,b4 as Lr,a2 as _r,aH as Er,aJ as bi,a0 as Fr,ap as Ir,b5 as Pr,b6 as Cr,b7 as jr,b8 as Dr,u as Qs,b9 as Nr,ba as Or,bb as Br,bc as Os,bd as Ur,a as ki,be as qr,bf as Vr,bg as Da,bh as Hr,bi as Yr,bj as Gr,h as $r,bk as Xr,bl as Wr,bm as Kr,bn as Zr,bo as Mi,bp as Na,bq as Oa,br as Ba,bs as Ua,g as Qr,bt as Jr,bu as ec,bv as tc}from"./BufferGeometryUtils-CgriWSbE.js";import{s as oc,b as nc,d as sc}from"./load-progress-BQzUl-4T.js";const zi=typeof createImageBitmap=="function",ac=zi?new ya().setResponseType("blob"):new cr;async function i1(t,o=new Zs,s,n){o.flipY=!1,o.colorSpace=An,o.anisotropy=8;async function a(e){const i=await ac.loadAsync(e,c=>{c.total>0&&s?.(t,.95*Math.min(1,c.loaded/c.total))});return zi?createImageBitmap(i,{premultiplyAlpha:"none",colorSpaceConversion:"none"}):i}try{o.image=await a(t)}catch(e){if(!n)throw e;o.image=await a(n)}return o.needsUpdate=!0,s?.(t,1),o}const{min:Js,max:an,cos:ic,sin:Bs,PI:fs,abs:vs,sqrt:qa}=Math,dn=64,fo=64;function Rt(t,o,s){const n=Js(1,an(0,(s-t)/(o-t)));return n*n*(3-2*n)}const Va=new WeakMap;let ds;function rc(t){const{position:o,bindPoint:s}=t.geometry.attributes,n=new at;let a=Va.get(s);if(!a){a=[];for(let c=0;c<s.count;c++)vs(s.getX(c))<.067&&s.getY(c)>.311&&s.getY(c)<.444&&s.getZ(c)>.895&&a.push(c);Va.set(s,a)}const e=65,i=new Float32Array(e*e);return{trace(c){i.fill(.89);for(const h of a){n.fromBufferAttribute(o,h).applyMatrix4(c);const d=32+n.x*500,l=(n.y-.305)*500;for(let r=an(0,Math.floor(l)-2);r<=Js(e-1,l+2.5);r++){const f=n.z-42e-5*(r-l)**2;for(let p=an(0,Math.floor(d)-2);p<=Js(e-1,d+2.5);p++){const w=r*e+p;i[w]=an(i[w],f-42e-5*(p-d)**2)}}}},depth(c,h){const d=32+c*500,l=(h-.305)*500;if(d<0||d>=e-1||l<0||l>=e-1)return .89;const r=Math.floor(d),f=Math.floor(l),p=f*e+r,w=d-r,m=l-f;return((1-w)*i[p]+w*i[p+1])*(1-m)+((1-w)*i[p+e]+w*i[p+e+1])*m}}}function cc(t,o){const s=fo*(dn+1),n=b=>b<.782?b:.782+.218*Bs(.5*fs*(b-.782)/.218),a=new Jt(new Float32Array(s*3),3),e=new Fo;if(ds)e.setIndex(ds.index);else{const b=new Jt(new Float32Array(s*2),2),z=[];for(let T=0;T<=dn;T++)for(let A=0;A<fo;A++){const S=T*fo+A,L=T*fo+(A+1)%fo;b.setXY(S,A*2*fs/fo,n(T/dn)),T<dn&&z.push(S,S+fo,L,L,S+fo,L+fo)}e.setIndex(z),ds={uv:b,index:e.index}}e.setAttribute("position",a),e.setAttribute("uv",ds.uv);const i=new Jt(new Float32Array(s*3),3);i.needsUpdate=!0,e.setAttribute("normal",i);const c=new jt({side:Eo,vertexShader:`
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
   }`}),h=new co(e,c);h.name="Tongue curl",h.frustumCulled=!1,h.visible=!1,t.add(h);const d=o.reduce((b,z)=>vs(b.x)<vs(z.x)?b:z),l=t.geometry.attributes.position,r=rc(t),f=new Dt,p=new at,w=new at,m=new mi(Array.from({length:7},()=>new at)),y=new at,u=new at,g=new at,x=new at;return(b,z)=>{const T=b.lick??0;if(h.visible=T>0&&T<1,!h.visible)return;f.copy(z.m).invert(),r.trace(f),p.fromBufferAttribute(l,d.base).applyMatrix4(f),w.fromBufferAttribute(l,d.top).applyMatrix4(f);const A=.51*p.y+.49*w.y,S=b.maddie&&!b.meet?.lick,L=b.lickSide??1,k=L*(S?Rt(.252,.736,T)*.038-.006:Rt(.303,.768,T)*.039-.008),M=.396-.017*Rt(.55,.846,T),v=m.points;if(v[0].set(0,A,.909),S){const F=Rt(.5,.81,T);v[1].set(.02*k,A,.925),v[2].set(.046*k,A+.001,.937),v[3].set(.117*k,A+.007,.949),v[4].set(.4*k,.362-.001*F,.963-.002*F),v[5].set(.719*k,.377-.009*F,.978-.009*F),v[6].set(k,M-.003,.976-.014*F)}else v[1].set(0,A,.938),v[2].set(.13*k,A-8e-4,.947),v[3].set(.36*k,A+.002,.958+.001*Rt(.525,.78,T)),v[4].set(.57*k,.349,.956+.002*Rt(.513,.79,T)),v[5].set(.84*k,.363,.965-.006*Rt(.52,.787,T)),v[6].set(k,M,.969-.014*Rt(.49,.81,T));if(b.meet?.lick){const F=Rt(.35,.78,T);v[3].set(.002,A-.003,.963),v[4].set(.004,A-.008,.983),v[5].set(.005,A-.018+.012*F,1.009),v[6].set(.006,A-.034+.027*F,1.058-.011*F)}m.updateArcLengths();const _=S?Rt(.064,.491,T)*Rt(.933,.536,T):Rt(.041,.476,T)*Rt(.938,.54,T),E=.12+.88*_,P=S?Rt(.23,.68,_):0;for(let F=0;F<=dn;F++){const D=n(F/dn),U=E*D;m.getPointAt(U,y),m.getTangentAt(U,u),x.set(1,0,0).addScaledVector(u,-u.x).normalize(),g.crossVectors(u,x);const X=an(0,(D-.782)/.218),B=qa(an(0,1-X*X)),N=P*Rt(.25,.76,D),O=(.012+.0052*Rt(.3,.84,D)+.0028*N)*B,H=(.00455+.00123*Bs(fs*D)+56e-5*N)*B;for(let te=0;te<fo;te++){const J=te*2*fs/fo,ie=Bs(J),ne=ie*O,oe=H*ic(J)+B*(.00177*ie*ie-66e-5*Math.exp(-54*ie*ie)+.0016*N*ie*L),ee=y.x+x.x*ne,I=y.y+x.y*ne,j=y.z+x.z*ne,q=j+g.z*oe;if(S){const fe=ee+g.x*oe,pe=I+g.y*oe,se=r.depth(fe,pe)+.0015+.0028*Rt(.372,.353,pe)-q,C=Rt(.331,.345,pe)*Rt(.922,.937,q),ae=.34*(se+qa(se*se+.004*.004));a.setXYZ(F*fo+te,fe,pe,q+C*ae);continue}const $=r.depth(ee,I),W=an(0,$+.0046*B-j),he=Rt(.331,.344,I)*Rt(.18,.47,U),de=.001+.004*Rt(.015,.033,vs(ee))+.0042*Rt(.37,.343,I),ue=an(.91*W,$+de-q);a.setXYZ(F*fo+te,ee+g.x*oe,I+g.y*oe,q+he*ue)}}a.needsUpdate=!0,e.computeVertexNormals(),h.matrixAutoUpdate=!1,h.matrix.copy(z.m),h.matrixWorldNeedsUpdate=!0}}function lc(t,o){const s=t.getObjectByName("Tongue curl"),n=s.geometry.attributes.position,a=Array.from({length:7},()=>new at),e=new Dt,i=new at;return o.lickPath={value:a},o.intoMouth={value:e},o.licking={value:!1},()=>{if(o.licking.value=s.visible,!!s.visible){s.updateWorldMatrix(!0,!1),e.copy(s.matrixWorld).invert();for(let c=0;c<7;c++){const h=Math.round((.28+.11*c)*dn)*fo;a[c].fromBufferAttribute(n,h).lerp(i.fromBufferAttribute(n,h+fo/2),.5)}}}}const Ti=`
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
`,{abs:no,sin:Ha,min:Jn,max:hc,exp:bs}=Math;function io(t,o,s){const n=hc(0,Jn(1,(s-t)/(o-t)));return n*n*(3-2*n)}const Ai=.3453,Si=.0187,Ri=.0098;function jo(t){return Ai-Si*io(-.012,.046,t)+Ri*io(.033,.077,t)}const fc=`
 float lipAt(float x){
  return ${Ai}-${Si}*smoothstep(-.012,.046,x)+${Ri}*smoothstep(.033,.077,x);
 }
`;function dc(t){const o=t.attributes.position,s=t.index.array,n=o.count,a=new Float64Array(n),e=[],i=new Map,c=[],h=[];for(let l=0;l<n;l++){const r=no(o.getX(l)),f=o.getY(l)-jo(r);a[l]=f,no(f)<195e-6&&r<.071&&o.getZ(l)>.843&&(a[l]=f<0?-195e-6:195e-6,o.setY(l,jo(r)+a[l]))}function d(l,r){if(a[l]<0==a[r]<0||o.getZ(l)<.843||o.getZ(r)<.843)return null;l>r&&([l,r]=[r,l]);let f=0,p=1;for(let u=0;u<18;u++){const g=(f+p)*.5;o.getY(l)*(1-g)+o.getY(r)*g-jo(no(o.getX(l)*(1-g)+o.getX(r)*g))<0==a[l]<0?f=g:p=g}const w=(f+p)*.5,m=o.getX(l)*(1-w)+o.getX(r)*w;if(no(m)>.066)return null;const y=l*n+r;if(!i.has(y)){const u=n+c.length*2,g={i:l,j:r,t:w,x:m,top:u,base:u+1,id:c.length};i.set(y,g),c.push(g)}return i.get(y)}for(let l=0;l<s.length;l+=3){const r=s[l],f=s[l+1],p=s[l+2];let w=d(r,f),m=d(f,p),y=d(p,r);if(!w&&!m&&!y){e.push(r,f,p);continue}let u=r,g=f,x=p;if(!w&&m||m&&y?(u=f,g=p,x=r,w=m,m=y):y&&(u=p,g=r,x=f,m=w,w=y),!m){e.push(u,w.top,x,w.top,g,x);continue}const b=a[u]>=0,z=b?w.top:w.base,T=b?m.top:m.base;e.push(u,z,x,z,T,x,b?w.base:w.top,g,b?m.base:m.top),h.push(w.id,m.id)}if(!h.length)throw Error("Missing lip edge");for(const[l,r]of Object.entries(t.attributes)){const f=r.itemSize,p=new Float32Array((n+2*c.length)*f);p.set(r.array);for(const{i:w,j:m,t:y,x:u,top:g,base:x}of c){for(let b=0;b<f;b++){const z=p[w*f+b]*(1-y)+p[m*f+b]*y;p[g*f+b]=p[x*f+b]=z}if(l==="position"){const b=Jn(no(a[w]),no(a[m])),z=Jn(13e-5,.22*b)*io(.061,.035,no(u));p[g*3+1]=jo(no(u))+z,p[x*3+1]=jo(no(u))-z}}t.setAttribute(l,new Jt(p,f))}return t.setIndex(e),t.computeVertexNormals(),{pairs:c,segments:h}}function uc(t,o){const s=new Float32Array(t.count);for(let n=0;n<t.count;n++){const a=t.getZ(n),e=no(t.getX(n)),i=t.getY(n);if(a<.72||i<.162||i>=jo(e))continue;const c=jo(e)-i,h=io(.054,.01,e-.42*c),d=1-.164*io(.026,.066,e);s[n]=io(.741,.894,a)*h*d*io(.176,.278,i)}for(const{top:n}of o.pairs)s[n]=0;return s}const Us=new Map;function pc(t,o){const s=t*(o?2:1);if(Us.has(s))return Us.get(s);const n=new wa(1,24,24),a=n.attributes.position;for(let e=0;e<a.count;e++){const i=a.getY(e),c=(1-i)*.5,h=o?1-.48*c-.17*c*c:.782+.056*c,d=o?c*c*(.61-.1*t):.11*c,l=o?c:c+.98*c*c*(1-c);a.setXYZ(e,a.getX(e)*h-t*d,-l,a.getZ(e)*h-(o?.91:.18)*c*c)}return n.computeVertexNormals(),Us.set(s,n),n}function mc(t,o){const s=new xs;s.name="Teeth",s.matrixAutoUpdate=!1,t.add(s);const n=new jt({uniforms:{open:{value:0}},vertexShader:`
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
   }`}),a=t.geometry.attributes.bindPoint;for(const e of[-1,1])for(let i=0;i<4;i++){const c=i===3,h=e*(c?.0264+4e-4*e:.00281+i*.00581),d=pc(e,c),l=new co(d,n),r=c?.00425:.00321;l.scale.set(r,1,r),s.add(l);const f=o.reduce((w,m)=>no(w.x-h)<no(m.x-h)?w:m).top,p=l.position.fromBufferAttribute(a,f);p.x=h,p.z-=c?.0093:.0075,p.y+=.0049,l.scale.y=c?.01245+27e-5*e:.00738+156e-6*i}return(e,i)=>{n.uniforms.open.value=e.jaw,s.visible=e.jaw>.045,s.visible&&(s.matrix.copy(i.m),s.matrixWorldNeedsUpdate=!0)}}let gc;function yc(){const t=new wa(1,96,60),o=t.attributes.position;for(let s=0;s<o.count;s++){const n=o.getX(s),a=o.getY(s),e=o.getZ(s),i=io(.21,1,e),c=bs(-((n/.122)**2)),h=.0021*n*n-.00139*c+.0035*i+93e-5*n;o.setXYZ(s,n*.0299*(1+.11*i),a*.0178+h,.038*e)}return t.computeVertexNormals(),t}function wc(t,o){const s=gc??=yc(),n=new jt({uniforms:{opening:{value:0}},vertexShader:`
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
   }`}),a=new co(s,n);a.matrixAutoUpdate=!1,a.name="Tongue",t.add(a);const e=o.reduce((l,r)=>no(l.x)<no(r.x)?l:r).base,i=new at,c=new at,h=new Dt,d=new gi;return(l,r)=>{const f=l.jaw;if(a.visible=f>.07,!a.visible)return;n.uniforms.opening.value=f,c.fromBufferAttribute(t.geometry.attributes.position,e);const p=io(.23,.92,f);i.set(.0013*p,-.0049-.0027*p,-.048+.0068*p),h.makeScale(.91+.09*p,f,.97),a.matrix.multiplyMatrices(r.m,h),a.matrix.setPosition(c.add(i.applyMatrix3(d.setFromMatrix4(r.m)))),a.matrixWorldNeedsUpdate=!0}}const Ya=new WeakMap;function xc(t,o){const s=o+1,n=new Float64Array(s),a=new Float64Array(s),e=new Float64Array(s),i=new Float64Array(s),c=new Float64Array(t.length),h=new Float64Array(t.length*s),d=new Float64Array(s),l=new Float64Array(s),r=new Float64Array(s);for(let f=0;f<s;f++){const p=f/o,w=Jn(p,1-p);d[f]=io(.43,.76,p),l[f]=97e-5*Ha(p*Math.PI*2),r[f]=bs(-(((p-.095)/.05)**2)),n[f]=p+(.975-p)*d[f]*io(1,.9,p),e[f]=io(.019,.226,w),a[f]=.00126*Ha(Jn(1,w/.085)*Math.PI),i[f]=io(.52,.21,p)}for(const{x:f,id:p}of t){c[p]=io(.061,.013,no(f));const w=bs(-((f/.023)**2)),m=bs(-(((no(f)-.027)/.0054)**2)),y=io(.052,.036,no(f)),u=.0016+.0014*m-27e-5*w*Math.cos(f*1025);for(let g=0;g<s;g++){const x=r[g]*y;h[p*s+g]=l[g]+.0045*w*d[g]*e[g]+x*u}}return{along:n,roll:a,wall:e,fold:i,width:c,height:h}}function vc(t,o){const{pairs:s,segments:n}=o,a=wc(t,s),e=mc(t,s),i=cc(t,s),c=t.geometry.attributes.position.array,h=new Fo,d=72,l=d+1,r=new Jt(new Float32Array(s.length*l*3),3);let f=Ya.get(o);if(f)h.setIndex(f.index);else{const z=[],T=new Jt(new Float32Array(s.length*l*2),2);for(const{x:A,id:S}of s)for(let L=0;L<=d;L++)T.setXY(S*l+L,A,L/d);for(let A=0;A<n.length;A+=2)for(let S=0;S<d;S++){const L=n[A]*l+S,k=n[A+1]*l+S;z.push(L,k,k+1,L,k+1,L+1)}h.setIndex(z),f={uv:T,index:h.index,profile:xc(s,d)},Ya.set(o,f)}h.setAttribute("position",r),h.setAttribute("uv",f.uv);const p=new jt({side:Eo,uniforms:{open:{value:0}},vertexShader:`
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
   }`}),w=new co(h,p);w.name="Inner lip and tongue",w.frustumCulled=!1,t.add(w);const{along:m,roll:y,wall:u,fold:g,width:x,height:b}=f.profile;return(z,T)=>{const A=T.m.elements;a(z,T),e(z,T),i(z,T);const S=z.jaw;p.uniforms.open.value=S;const L=.004+.046*S,k=.004*io(.51,.19,S);for(const{id:M,top:v,base:_}of s){const E=v*3,P=_*3,F=x[M],D=S*F,U=c[E],X=c[E+1],B=c[E+2],N=c[P],O=c[P+1],H=c[P+2];for(let te=0,J=M*l;te<l;te++,J++){const ie=m[te],ne=1-ie,oe=F*(y[te]-L*u[te]),ee=-F*(k*g[te]*u[te])-D*b[J];r.setXYZ(J,U*ne+N*ie+A[8]*oe+A[4]*ee,X*ne+O*ie+A[9]*oe+A[5]*ee,B*ne+H*ie+A[10]*oe+A[6]*ee)}}r.needsUpdate=!0}}const Li=(t,o)=>Math.abs(t)-.218-.174*(o-.648);function _i(t,o,s,n){const a=(i,c,h)=>Ho.smoothstep(h,i,c),e=Math.abs(t)-.142-.475*(o-.606)+.003*Math.sin(121*o+27*t);return a(-.031,-.007,e)*(1-a(.006,.022,e))*a(.557,.603,o)*(1-a(.664,.704,o))*a(.65,.703,s)*a(.015,.39,n)*(1-a(.751,.783,s))}function Ei(t,o,s,n,a){const e=(i,c,h)=>Ho.smoothstep(h,i,c);return e(-.037,-.011,t)*(1-e(.003,.016,t))*e(.536,.58,o)*(1-e(.646,.71,o))*e(.637,.684,s)*e(-.19,.35,n)*(1-e(.2,.64,a))}function bc(t,o){const{min:s,max:n,abs:a,ceil:e,floor:i,exp:c}=Math,h=(u,g,x)=>Ho.smoothstep(u,g,x),d=new Float32Array(2*o.count),l=384,r=new Float32Array(o.count),f=new Float32Array(o.count),p=o.array,w=new Float32Array(2*l*l).fill(2),m=new Float32Array(2*l*l);for(let u=0;u<o.count;u++)r[u]=(a(o.getX(u))-.23*(o.getZ(u)-.7)-.052)*l/.238,f[u]=(o.getY(u)-.507)*l/.257;const y=t.index.array;for(let u=0;u<y.length;u+=3){const g=y[u],x=y[u+1],b=y[u+2];if(f[g]<-32||p[3*g+2]<.42)continue;const z=p[3*g]<0?l*l:0,T=r[x]-r[g],A=f[x]-f[g],S=r[b]-r[g],L=f[b]-f[g],k=T*L-A*S;if(a(k)<1e-8)continue;const M=n(0,e(s(r[g],r[x],r[b]))),v=s(l-1,i(n(r[g],r[x],r[b]))),_=s(l-1,i(n(f[g],f[x],f[b])));for(let E=n(0,e(s(f[g],f[x],f[b])));E<=_;E++)for(let P=M;P<=v;P++){const F=((P-r[g])*L-(E-f[g])*S)/k,D=(T*(E-f[g])-A*(P-r[g]))/k;if(F<0||D<0||F+D>1)continue;const U=p[3*g+2]*(1-F-D)+p[3*x+2]*F+p[3*b+2]*D,X=z+E*l+P;w[X]=s(w[X],U),m[X]=n(m[X],U)}}for(let u=0;u<o.count;u++){if(r[u]<4||r[u]>l-5||f[u]<4||f[u]>l-5||o.getZ(u)<.55)continue;const g=(p[3*u]<0?l*l:0)+Math.round(f[u])*l+Math.round(r[u]);let x=0,b=0,z=0;for(let S=-4;S<=4;S+=2)for(let L=-4;L<=4;L+=2){const k=g+S*l+L,M=m[k]-w[k];if(M<.001)continue;const v=1/(1+.21*(S*S+L*L));b+=v*h((o.getZ(u)-w[k])/M,.21,.89),x+=v*M,z+=v}if(!z)continue;const T=x/z,A=h(o.getY(u),.531,.582)*h(a(o.getX(u)),.087,.145);d[2*u]=A*b/z*(1-h(T,.057,.105)),d[2*u+1]=A*c(-T*34)}return t.setAttribute("auricle",new Jt(d,2)),d}function kc(t){const{position:o}=t.attributes,s=t.index.array,{abs:n,round:a}=Math,e=new Map,i=new Int32Array(o.count).fill(-1),c=(r,f,p)=>Ho.smoothstep(p,r,f);for(let r=0;r<o.count;r++){const f=o.getX(r),p=n(f),w=o.getY(r),m=o.getZ(r);if(p<.065||w<.39||w>.785||m<.45||m>.92)continue;const y=a(f*1e5)+","+a(w*1e5)+","+a(m*1e5),u=e.get(y);if(u){u.clones.push(r),i[r]=u.id;continue}const g=w+.27*(p-.19)-.12*(m-.689),x=c(.462,.527,w)*(1-c(.556,.603,g)),b=c(.125,.177,p)*c(.583,.645,m)*(1-c(.702,.782,m)),z=c(.626,.69,w)*c(.099,.155,p);e.set(y,{id:r,clones:[r],weight:x*b+.37*z,edges:new Set}),i[r]=r}const h=new Map;for(const r of e.values())r.weight>0&&h.set(r.id,r);for(let r=0;r<s.length;r++){const f=h.get(i[s[r]]);if(f)for(let p=0;p<3;p++){const w=i[s[r-r%3+p]];w>=0&&w!==f.id&&f.edges.add(w*3)}}const d=o.array,l=new Float32Array(d.length);for(let r=0;r<34;r++){for(const{id:f,edges:p,weight:w}of h.values()){const m=f*3;let y=0,u=0,g=0;for(const z of p)y+=d[z],u+=d[z+1],g+=d[z+2];const x=.61*w,b=x/p.size;l[m]=(1-x)*d[m]+b*y,l[m+1]=(1-x)*d[m+1]+b*u,l[m+2]=(1-x)*d[m+2]+b*g}for(const{id:f}of h.values()){const p=f*3;d[p]=l[p],d[p+1]=l[p+1],d[p+2]=l[p+2]}}for(const{id:r,clones:f}of h.values())for(const p of f)p!==r&&o.copyAt(p,o,r)}function ea(t,o,s=!1){const n=o.length;let a=0;for(const f of o)a+=f.ring.length;const e=new Int32Array(a),i=new Int32Array(n),c=new Int32Array(n),h=new Int32Array(n),d=new Int32Array(n),l=new Float64Array(n),r=new Float32Array(t.length);o=[...o].sort((f,p)=>(f.ring.length!==6)-(p.ring.length!==6));for(let f=0,p=0;f<n;f++){const w=o[f].ring;e.set(w,p),i[f]=p+=w.length}return f=>{let p=0,w=0;for(let u=0;u<n;u++){const g=o[u];if(!g.mix)continue;const x=u?i[u-1]:0;c[p]=x,i[u]-x===6&&w++,h[p]=g.k,l[p]=g.mix/(i[u]-x),d[p++]=i[u]}if(!p)return;let m=t,y=r;y.set(m);for(let u=0;u<f;u++){for(let x=0;x<w;x++){const b=h[x],z=m[b],T=m[b+1],A=m[b+2],S=c[x],L=e[S],k=e[S+1],M=e[S+2],v=e[S+3],_=e[S+4],E=e[S+5],P=m[L]-z+(m[k]-z)+(m[M]-z)+(m[v]-z)+(m[_]-z)+(m[E]-z),F=m[L+1]-T+(m[k+1]-T)+(m[M+1]-T)+(m[v+1]-T)+(m[_+1]-T)+(m[E+1]-T),D=m[L+2]-A+(m[k+2]-A)+(m[M+2]-A)+(m[v+2]-A)+(m[_+2]-A)+(m[E+2]-A),U=l[x];y[b]=z+(s?Math.fround(P*U):P*U),y[b+1]=T+(s?Math.fround(F*U):F*U),y[b+2]=A+(s?Math.fround(D*U):D*U)}for(let x=w;x<p;x++){const b=h[x],z=m[b],T=m[b+1],A=m[b+2];let S=0,L=0,k=0;for(let v=c[x],_=d[x];v<_;v++){const E=e[v];S+=m[E]-z,L+=m[E+1]-T,k+=m[E+2]-A}const M=l[x];y[b]=z+(s?Math.fround(S*M):S*M),y[b+1]=T+(s?Math.fround(L*M):L*M),y[b+2]=A+(s?Math.fround(k*M):k*M)}const g=m;m=y,y=g}m!==t&&t.set(m)}}const{abs:Xo,min:Mc}=Math,Qe=(t,o,s)=>Ho.smoothstep(s,t,o);function zc(t){const{position:o,bindPoint:s}=t.attributes,n=o.count,a=t.index.array,e=new Map,i=new Int32Array(n),c=[],h=[];for(let g=0;g<n;g++){const x=s.getX(g),b=s.getY(g),z=s.getZ(g);if(b<-.189||b>.576||z<.174||z>.818)continue;const T=[x,b,z].map(A=>Math.round(A*1e5)).join();if(e.has(T))h.push(g*3,3*e.get(T));else{e.set(T,g);const A=Qe(.282,.473,z)*(1-Qe(.627,.789,z))*Qe(.006,.158,b)*(1-Qe(.452,.548,b)),S=Qe(.477,.639,z)*(1-Qe(.737,.795+.022*Qe(.028,.099,Xo(x)),z))*Qe(.045,.122,b)*(1-Qe(.271,.425,b)),L=Qe(.508,.64,z)*(1-Qe(.707,.751,z))*Qe(-.041,.018,b)*(1-Qe(.082,.226,b))*Qe(.058,.12,Xo(x)),k=Qe(.187,.242,Xo(x))*Qe(.412,.489,z)*(1-Qe(.535,.619,z))*Qe(-.159,-.088,b)*(1-Qe(-.032,.051,b)),M=Qe(.566,.679,z)*(1-Qe(.741,.814,z))*Qe(-.128,-.06,b)*(1-Qe(.057,.152,b));c[g]={k:g*3,mix:0,back:A,front:S,bow:L,arm:k,low:M,x,neighbors:new Set}}i[g]=e.get(T)}for(let g=0;g<a.length;g++){const x=a[g],b=a[g%3===2?g-2:g+1],z=i[x]||x,T=i[b]||b;z!==T&&(c[z]?.neighbors.add(T*3),c[T]?.neighbors.add(z*3))}const d=c.filter(g=>g.back+g.front+g.bow+g.low+g.arm>.006&&g.neighbors.size>=3);for(const g of d)g.ring=Int32Array.from(g.neighbors);const l=o.array,r=c.filter(({k:g,ring:x})=>x&&s.array[g+1]<.154&&s.array[g+2]>.54),f=[],p=[],w=new Dt;for(let g=0;g<n;g++){const x=s.getX(g),b=s.getY(g),z=s.getZ(g),T=Xo(x),A=Qe(.525,.697,z)*(1-Qe(.779,.839,z))*Qe(-.165,-.008,b)*(1-Qe(.217,.292+.16*T,b));A>1e-4&&p.push({k:3*g,weight:A,x})}const m=(g,x)=>Math.exp(-((g/x)**2));c.forEach(({k:g,x})=>{const b=s.array[g+1],z=s.array[g+2],T=Qe(.625,.744,z)*(1-Qe(.796,.879,z))*Qe(.104,.228,b)*(1-Qe(.335,.381,b));if(T<.001)return;const A=Math.hypot(x,z-.589),S=x/A,L=(z-.589)/A,k=b-.25*(.79-z)-.0055*Math.sin(28*x+17*z),M=k-.246-.019*S*S-.021*S,v=k-.156+.045*Math.sin(11*x-.09),_=Qe(.047,.154,Xo(x)),E=.0071*m(M-.03,.033)-.0081*m(M,.016),P=.0084*m(M+.032,.028)-.0057*m(v,.014),F=T*(.33+.13*Math.sin(39*x)+.57*_);f.push({k:g,side:S,forward:L,rise:F*E,drop:F*P})});const y=ea(l,d,!0),u=ea(l,r,!0);return(g,x)=>{const b=Qe(.051,.95,Xo(g.yaw)),z=Qe(.03,.32,g.pitch),T=g.sleep*g.lie,A=Qe(1.06,1.76,Xo(g.yaw));for(const v of d){const E=(.27+.94*Qe(-.07,.14,v.x*Math.sign(g.yaw)))*b+1.21*T+.17*g.lie+.71*g.stretch+A*.61;v.mix=.58*Mc(1,v.arm*.91*g.lie+v.back*E+(v.bow+.78*v.low)*g.stretch+v.front*(.64*b+z*.54+.87*T+.66*A))}y(34);const S=x.m.elements,L=.19+.58*z+.24*T+.19*g.lie-.34*g.chin;for(const{k:v,side:_,forward:E,rise:P,drop:F}of f){const D=Ho.clamp(L+_*g.yaw*.71,0,1.24)*(1-.87*Qe(.76,1.12,_*g.yaw)),U=P*(.07+.71*D)+F*(.76*D),X=U*_,B=U*E,N=-.34*U;l[v]+=S[0]*X+S[4]*N+S[8]*B,l[v+1]+=S[1]*X+S[5]*N+S[9]*B,l[v+2]+=S[2]*X+S[6]*N+S[10]*B}const k=Qe(.492,.939,g.pitch),M=Qe(.79,1.12,Xo(g.yaw))*Qe(.17,.47,g.pitch);if(k+M>0){const v=w.copy(x.m).invert().elements;for(const{k:_,weight:E,x:P}of p){const F=l[_],D=l[_+1],U=l[_+2],X=v[0]*F+v[4]*D+v[8]*U+v[12],B=v[1]*F+v[5]*D+v[9]*U+v[13],N=v[2]*F+v[6]*D+v[10]*U+v[14],O=.242+2.16*X*X+.199*(N-.8)-g.jaw*.026,H=B-O,te=.5*(H+Math.sqrt(H*H+16e-5)),J=M*Qe(.021,.115,P*Math.sign(g.yaw)),ie=E*te*Math.max(k,J)*Qe(.653,.776,N)*(1-Qe(.143,.214,Xo(X)))*(1-Qe(.892,1.013,N));l[_]-=S[4]*ie,l[_+1]-=S[5]*ie,l[_+2]-=S[6]*ie}if(k>0){for(const _ of r)_.mix=.54*_.low*k;u(12)}}for(let v=0;v<h.length;v+=2){const _=h[v],E=h[v+1];l[_]=l[E],l[_+1]=l[E+1],l[_+2]=l[E+2]}}}const{max:Nn,min:ta,exp:us,sqrt:Tc}=Math;function Pn(t,o,s){const n=ta(1,Nn(0,(s-t)/(o-t)));return n*n*(3-2*n)}function Ga(t){const{position:o,normal:s,coatSite:n,bindPoint:a}=t.attributes,e=o.array,i=s.array,c=new Float32Array(e.length),h=new Float32Array(e.length),d=[];for(let u=0;u<o.count;u++){const g=a.getY(u),x=a.getZ(u),z=(1-Pn(.17,.33,g)*Pn(.496,.746,x))*(1-Pn(-.12,-.39,g))*(1-Pn(-.395,-.494,x))*(1-Pn(.291,.412,g));n.getX(u)===0&&z>.001&&d.push({k:3*u,compliance:z})}const l=new at,r=new at;let f=null,p=0,w=-10,m=0;function y(u){const g=Nn(.001,ta(.16,u.time-p));if(p=u.time,!u.contact&&p-w>1.26){l.setScalar(0),r.setScalar(0),f=null;return}const x=u.contact?.current(),b=f?.current(),z=b&&x&&b.distanceToSquared(x)<.09&&f.rest.distanceToSquared(u.contact.rest)<.105;z?l.subVectors(x,b):l.setScalar(0),x?(f||(m=p-g),w=p,z?r.lerp(l.clone().multiplyScalar(.63/g).clampLength(0,1),1-us(-g*23)):r.setScalar(0)):r.multiplyScalar(us(-g*12)),f=u.contact;const T=1/Nn(1e-9,l.lengthSq()),S=(u.contact?.pressure??1)*(1-us(-17*Nn(0,p-m)));for(const{k:L,compliance:k}of d){let M=0,v=0,_=0,E=0;if(x){const D=e[L]-x.x,U=e[L+1]-x.y,X=e[L+2]-x.z,B=ta(1,Nn(0,-(D*l.x+U*l.y+X*l.z)*T)),N=D+l.x*B,O=U+l.y*B,H=X+l.z*B,te=(N*N+O*O+H*H)*33;if(te<1){const J=i[L],ie=i[L+1],ne=i[L+2],oe=1/Tc(J*J+ie*ie+ne*ne+1e-9);E=(1-te)**2*k*S*(1-.47*B);const ee=-(r.x*J+r.y*ie+r.z*ne)*oe,I=(.079*te-.025+.031*ee)*oe;M=E*(I*J+.031*r.x),v=E*(I*ie+.031*r.y),_=E*(I*ne+.031*r.z)}}const P=E>0?32:16,F=us(-g*P);for(let D=L;D<L+3;D++){const U=D===L?M:D===L+1?v:_,X=c[D]-U,B=h[D]+P*X;c[D]=U+(X+g*B)*F,h[D]=(h[D]-g*P*B)*F,e[D]+=c[D]}}}return{press:y,delta:l,pull:r}}const{min:ks,max:On,floor:wn,exp:Ac}=Math,$a=.003,to=67,Sc=to*to,Rc=.35,sn=12,Xa=Float32Array.from({length:2*sn+1},(t,o)=>Ac(-.5*((o-sn)/4.72)**2));function xn(t,o,s){const n=ks(1,On(0,(s-t)/(o-t)));return n*n*(3-2*n)}function Lc(t){const{position:o,bindPoint:s,coatSite:n}=t.attributes,a=o.array,e=t.index.array,i=new Dt,c=new Float32Array(a.length),h=new Float32Array(o.count),d=to*(to+2*sn),l=new Float32Array(d),r=new Float32Array(d),f=new Float32Array(d),p=new Float32Array(d),w=to+2*sn,m=new Float32Array(Sc);function y(g,x,b,z,T,A,S,L,k){for(let M=A;M<=S;M++){const v=M*w;for(let _=L;_<=k;_++){const E=_*w+M+sn;let P=0,F=0;for(let D=0;D<Xa.length;D++){const U=Xa[D],X=v+_+D;P+=g[X]*U,F+=x[X]*U}T?b[_*to+M]=P/On(.001,F):(b[E]=P,z[E]=F)}}}const u=[];for(const g of[-1,1]){const x=new Set,b=[],z=[];for(let T=0;T<e.length;T+=3){const A=e[T];if(!(s.getX(A)*g<-.012||s.getX(A)*g>.202||s.getY(A)<.345||s.getY(A)>.538||s.getZ(A)<.744))for(let S=T;S<T+3;S++)x.add(e[S]),b.push(e[S]*3)}for(const T of x){const A=g*s.getX(T),S=s.getY(T),L=n.getX(T)<0?xn(.003,.016,n.getY(T)):1,k=xn(.016,.047,A)*xn(.166,.128,A)*xn(.374,.41,S)*xn(.479,.444,S)*xn(.787,.848,s.getZ(T));k*L>0&&z.push({k:T*3,influence:k*L})}u.push({side:g,ids:Int32Array.from(x,T=>3*T),tri:Int32Array.from(b),move:z})}return g=>{const x=g.m.elements,b=i.copy(g.m).invert().elements;for(const{side:z,ids:T,tri:A,move:S}of u){for(const _ of T){const E=a[_],P=a[_+1],F=a[_+2];c[_]=z*(b[0]*E+b[4]*P+b[8]*F+b[12])/$a,c[_+1]=(b[1]*E+b[5]*P+b[9]*F+b[13]-Rc)/$a,c[_+2]=b[2]*E+b[6]*P+b[10]*F+b[14]}l.fill(0),r.fill(0),h.fill(0);for(let _=0;_<A.length;_+=3){const E=A[_],P=A[_+1],F=A[_+2],D=c[E],U=c[E+1],X=c[P]-D,B=c[P+1]-U,N=c[F]-D,O=c[F+1]-U,H=z*(X*O-N*B);H<=0||(h[E/3]+=H,h[P/3]+=H,h[F/3]+=H)}for(const _ of T){const E=c[_],P=c[_+1],F=c[_+2],D=wn(E),U=wn(P),X=E-D,B=P-U;if(D<0||U<0||D>=to-1||U>=to-1)continue;const N=h[_/3],O=D+U*w+sn,H=N*(1-X),te=N*X,J=H*(1-B),ie=te*(1-B),ne=H*B,oe=te*B;l[O]+=J*F,r[O]+=J,l[O+1]+=ie*F,r[O+1]+=ie,l[O+w]+=ne*F,r[O+w]+=ne,l[O+w+1]+=oe*F,r[O+w+1]+=oe}let L=to,k=0,M=to,v=0;for(const{k:_}of S){const E=wn(c[_]),P=wn(c[_+1]);E<0||P<0||E>=to-1||P>=to-1||(L=ks(L,E),k=On(k,E+1),M=ks(M,P),v=On(v,P+1))}y(l,r,f,p,!1,On(0,M-sn),ks(to-1,v+sn),L,k),y(f,p,m,null,!0,L,k,M,v);for(const{k:_,influence:E}of S){const P=c[_],F=c[_+1],D=wn(P),U=wn(F),X=P-D,B=F-U,N=D+U*to;if(D<0||U<0||D>=to-1||U>=to-1)continue;const O=(m[N]*(1-X)+m[N+1]*X)*(1-B)+(m[N+to]*(1-X)+m[N+to+1]*X)*B,H=.96*E*(O-c[_+2]);a[_]+=x[8]*H,a[_+1]+=x[9]*H,a[_+2]+=x[10]*H}}}}const{abs:Wa,exp:Fi,max:es,min:oa,sign:_c}=Math,Gt=(t,o)=>Fi(-((t/o)**2));function zt(t,o,s){const n=oa(1,es(0,(s-t)/(o-t)));return n*n*(3-2*n)}function Ec(t){const o=t.face={left:0,right:0,scent:0,reach:0,lift:0};let s=-1;return function(a,e){const{motion:i,contact:c}=t,h=c?.rest,d=h?zt(.601,.818,h.z)*zt(.241,.311,h.y)*zt(.546,.403,h.y)*(c.pressure??1):0,l=h?2*zt(-.064,.064,h.x)-1:0,r=es(i.inspect,e)*(1-t.sleep);r>.13&&s<0&&(s=t.time),r<.035&&(s=-1);const f=s<0?-2:t.time-s,p=r*(Gt(f-.179,.088)+.87*Gt(f-.477,.105)+.43*Gt(f-.974,.143)),w=t.hunt?.41+.41*t.hunt.wind+.32*t.hunt.stroke:0,m=es(w,t.attention*.37+.58*t.alert,.69*r+.36*p),y=t.pleasure*(1-t.annoy),u=.29*zt(.05,.38,t.lick)*zt(.88,.52,t.lick)+.35*y+.55*t.nudge+.42*t.chin+.22*t.blink*(1-t.sleep),g=(x,b,z)=>{o[x]+=(b-o[x])*(1-Fi(-z*a))};g("left",d*(1-l)*.5,d?19:9),g("right",d*(1+l)*.5,d?19:9),g("scent",p,24),g("reach",oa(1,m)*(1-t.annoy)*(1-t.sleep),m>o.reach?16:6),g("lift",oa(1,u),11)}}function Fc(t){const{position:o,bindPoint:s,coatSite:n}=t.attributes,a=[];for(let i=0;i<s.count;i++){const c=s.getX(i),h=s.getY(i),d=s.getZ(i),l=Wa(c);if(h<.268||h>.614||d<.655)continue;const f=(n.getX(i)<0?zt(.003,.022,Wa(n.getY(i))):1)*zt(.655,.792,d),p=1-.94*zt(.365,.44,h)*zt(.178,.117,l),w=f*p*Gt(h-.397,.06)*Gt(l-.125,.056),m=f*Gt(h-.529-.05*l,.032)*Gt(l-.089,.061),y=Gt(h-.382,.013)*Gt(l-.018,.014)*zt(.912,.949,d),u=f*p*zt(.001,.035,l)*Gt(l-.053,.051)*Gt(h-.355-.123*l,.036)*zt(.81,.916,d),g=f*Gt(h-.337,.021)*Gt(l-.05,.038)*zt(.814,.913,d),x=zt(.818,.924,d)*Gt(h-.351-.061*l,.032),b=x*Gt(l-.066,.033)*zt(.012,.055,l),z=x*Gt(l-.048,.04)*zt(.002,.028,l),T=f*p*Gt(l-.141,.063)*Gt(h-.372,.046),A=f*zt(.268,.298,h)*zt(.347,.317,h)*zt(.809,.905,d),S=f*zt(.905,.969,d)*zt(.35,.376,h)*zt(.434,.397,h),L=f*Gt(h-.474,.052)*Gt(l-.171,.038);w+m+y+u+g+L+b+z+T+A+S<.001||a.push({k:3*i,side:_c(c),tip:S,chin:A,corner:b,pad:z,masseter:T,cheek:w,brow:m,nose:y,muzzle:u,lip:g,temple:L})}const e=o.array;return(i,c)=>{const h=c.m.elements,d=i.face,l=i.attention??0,r=d.reach+.091*i.breath-.23*i.sleep,f=d.scent+.35*i.breath+.35*i.jaw,p=i.maddie?zt(.4,.02,i.jaw):0,w=p*zt(.24,1,d.lift);for(const{k:m,side:y,tip:u,chin:g,corner:x,pad:b,masseter:z,cheek:T,brow:A,nose:S,muzzle:L,lip:k,temple:M}of a){const v=y<0?d.left:d.right,_=i.blink*(.32+.53*i.pleasure+.15*(i.soften??0))+.42*v,E=d.lift+.23*_+.063*i.breath,P=es(i.alert,l)*(.77+.23*y*i.gazeX)-.38*i.annoy-.23*i.gazeY,F=1-.74*es(i.jaw,d.scent)-.61*r,D=.0048*E+.0068*v-9e-4*F+8e-4*y*(1-i.jaw)-.0062*w-.0077*v*p,U=y*((-.0043*r+.004*E-.008*v)*L+.0034*i.jaw*k+(.0023*_-.014*v)*T+.00165*f*S-.0036*_*M+(.0017*F+.0028*E-.0048*v)*z+(.0016*F-.0022*r)*b),X=(.0073*E+.0061*v)*T+.0044*_*M+(.0048*P-.0055*_)*A+(.0067*E+.0023*r+.0033*v+.0026*i.jaw)*L+.0018*f*S+(.0038*E+.0022*v-.002*r)*k+D*x-.001*F*b-8e-4*u+.0047*g,B=(.0033*_+.0014*i.breath-.009*v)*T+(.009*r-.0038*E-.0032*v)*L+.0015*f*S+.0017*_*A-.0024*i.jaw*k+(.0014*F-.007*v)*z+.0012*F*b-.0035*x-.0061*u-.008*g;e[m]+=h[0]*U+h[4]*X+h[8]*B,e[m+1]+=h[1]*U+h[5]*X+h[9]*B,e[m+2]+=h[2]*U+h[6]*X+h[10]*B}}}const{PI:ts,sin:rn,cos:Ii,min:un,max:po,abs:Hn,sqrt:kn,atan2:Ic,hypot:Pi,exp:Zo}=Math,Ci=.248,ji=.022,Di=.104,Ni=(t=0)=>.202+.146*t,Es=.119,Oi=t=>.00307*(1-yt(.14,.944,t)),Cn=2*ts,Pc=.061,Cc=.052,Yn=Ii(Es),Gn=rn(Es);function yt(t,o,s){const n=po(0,un(1,(s-t)/(o-t)));return n*n*(3-2*n)}const yo=(t,o,s)=>t+(o-t)*s,Bi=.0042,$n=.8317,za=.0758,os=.4715;function na(t,o){const s=po(-.6,t.gazeY),n=po(t.alert,t.attention??0),a=o<0?t.face?.left:t.face?.right,e=(t.lie??0)*(.073+.052*(1-n))*(1-(t.track??0)*.78),c=(1-n)*(1-(t.track??0))*(1-(t.walk??0))*(.073*(t.sit??0)+.119*(t.lie??0))*(1+.145*o),h=(t.lids??0)*(1-.87*n)*(1-.9*(t.track??0)),d=e+.082*(1-n)+.046*s+.025*o*t.gazeX+.132*(a??0),l=t.soften??0,r=po(0,.39-d-(1-d)*l),f=t.maddie?(.091+.038*s)*(1-.84*(t.track??0))*(1-.79*t.alert)*(1-.76*(t.walk??0))*(1-.42*n):0,p=d+un(c+h+f,r);return t.blink>.97?1:un(1,po(0,p+(1-p)*t.blink*(1+.012*o)))}function sa(t,o){const s=po(0,1-((t+.748)/.52)**2)**2,n=po(0,1-t*t);return kn(n)*(o?.0049*s+.0011*n:-66e-5*s)}const Ui=(t,o)=>(.003+.0102*yt(.16,.51,t))*(1-yt(.61,.9,t))*(1-.13*o);function qi(t,o,s){const n=yt(.15,.43,t)*(1-yt(.5,.8,t));return .0052*yt(-.16,-.913,o)*yt(.58,.16,t)+(.0048+.0026*s)*n}function Vi(t,o,s,n=0,a=!1){const e=po(0,1-t*t),i=Zo(-((t+.857)**2)*54),c=yt(.36,.018,o)*(.47-.53*n),h=yt(.016,.29,o)*(1-yt(.52,.86,o)),l=(.00808+58e-5*s-o*(.00447+22e-5*s)-57e-5*c-.00161*h)*t-.0014*e+96e-5*e*t-.00263*i*(1-o)*kn(e)+48e-5*e*rn(6.3*t+s),r=1-o*.27*Hn(t)**4,f=yt(.41,.97,t),p=(.0306+.00501*c)*e**(.661-.105*f-.158*c)*(1-.083*t-.042*t*t-.03*i+.026*s+.035*f),w=Zo(-((t+.588)**2)*19),m=(.0256+.00197*c*(1-.66*f))*e**(.499+.192*o-.036*c*(1-.77*f))*(1+.082*t-.081*t*t-.135*i-.031*s-.065*w)+48e-5*e*rn(6.7*t+.4*s),y=-n*e*(1-o)**1.42,u=l+.0038*y-m*(1-o**1.19)*r,g=l+.0067*y+p*(1-o**1.22)*r-.00417*h*e*t;if(a){const x=Ui(o,s)*t;return[u+(1-o)*(sa(t,!1)+x),g+(1-o)*(sa(t,!0)+x+qi(o,n,s)*e)]}return[u,g]}function Ka(t,o,s,n,a){const{side:e,ca:i,sa:c,bx:h,by:d,bz:l,f:r,roll:f}=t,p=c>=0,w=.0388*i-Oi(o),m=Vi(i,o,e,a)[p?1:0],y=Zo(-((i+.94)**2)*33),u=yt(.015,.54,-c)*(1-.69*o),g=Zo(-(((i+.58)/.44)**2)),x=p?18e-5:25e-5*(1+rn(8.7*i+.52*e))+u*(76e-5+57e-5*g),b=(53e-5+.00235*y+x)*(1-o),z=yo(w,h,r)-i*b*f,T=yt(.72,1,o),A=(p?.00131:93e-5)*c*T*(1-f*f)*(1-r)**4,S=69e-5*c*y*f*f*T*(1-yt(.84,1,o)),L=yo(m,d,r)-c*b*f+A+S,k=z*z+L*L,M=Pi(z-w,L-m),v=kn(po(1e-6,.0515**2-k))+.0034*po(0,1-k/.0398**2)**2,_=yo(.046+6e-4*i,l,r)+.002*c*(1-r),E=p?1:.64,F=.00149+.00244*yt(0,.0046,M)+.00112*y,D=v+F-_,U=.5*(D+kn(D*D+24e-6)),X=_+U*(1-yt(.45,1,r)),B=yt(-.5,.87,i),N=.009+.0027*B+9e-4*rn(5.7*i+e),O=Zo(-(((M-N)/.0056)**2)),H=E*(.0034*Zo(-(((M-.0046)/.0048)**2))-.00125*O)*(p?1:.34+.36*B),te=p?(.0029+.0036*yt(.03,.83,c))*(.38+.62*yt(-1,-.23,i))*rn(ts*r):.0028*rn(ts*r),J=yt(.02,.54,-c),ie=w*w+m*m,ne=kn(.0515**2-ie)+.0034*po(0,1-ie/.0398**2)**2+.00149+.00112*y,oe=r*(1-.75*(1-r)**2),ee=yo(ne,l,oe),I=v+.00156-ee,j=ee+.5*(I+kn(I*I+38e-7)),q=yo(v+F,j,yt(0,.0036,M));let $=yo(v+F,X,yt(0,.015,M));$=yo($,q,J)+(1-yt(.43,.92,r))*H*.51+te+62e-5*c*T*(1-f)*Zo(-M/.009)-(.00242+.00176*y)*f*f;const W=Zo(-(((M-.0036)/.0049)**2)),he=Zo(-(((M-.012-.003*g)/.008)**2));$+=u*(1-f*f)*(.00197+.00154*g)*W;const de=(.0012+.0027*g)*he*(1-yt(.41,.86,r));$-=u*de*yt(91e-5,.0062,$-v),f===1&&($=yo($,v+48e-5,T)),s[n]=e*(za+Yn*z+Gn*$),s[n+1]=os+L,s[n+2]=$n-.0018*e+Yn*$-Gn*z}function jc(t){const{position:o,bindPoint:s,coatSite:n}=t.attributes,a=[],e=c=>po(0,1-c*c)**2;for(let c=0;c<s.count;c++){const h=s.getX(c),d=Hn(h),l=s.getY(c),r=s.getZ(c);if(l<.36||l>.61||r<.747||d>.213)continue;const f=n.getX(c)<0?yt(.002,.016,n.getY(c)):1,p=n.getX(c)<0?Bi*(1-yt(.006,.028,n.getY(c))):0,w=e((d-.139)/.068)*e((l-.476)/.057)*yt(.101,.128,d),m=e((d-.032)/.046)*e((l-.464)/.065),y=e((d-.096)/.084)*e((l-.512-.061*d)/.033),u=e((d-.105)/.093)*e((l-.543)/.052),g=e((d-.102)/.068)*e((l-.43)/.044),x=f*yt(.747,.829,r),b=p+x*(-.018*w+.012*m+.001*y-.01*u+.001*g);(b||g||y)&&a.push(3*c,b,x*y,x*g,h<0?-1:1)}const i=o.array;return(c,h)=>{const d=c.blink,l=c.gazeY;for(let r=0;r<a.length;r+=5){const f=a[r],p=a[r+2],w=a[r+3],y=a[r+4]*c.gazeX,u=-(.0028*d+.0027*l-.0017*y)*p+.0049*d*w,g=a[r+1]+.0015*l*p+.0035*d*w;i[f]+=h[4]*u+h[8]*g,i[f+1]+=h[5]*u+h[9]*g,i[f+2]+=h[6]*u+h[10]*g}}}function Dc(t){const o=t.attributes.position,s=o.count,n=Array.from(o.array);let a=t.index.array;const e=[],i=[],c=[],h=new Map,d=[];for(let m=0;m<s;m++){const y=[o.getX(m),o.getY(m),o.getZ(m)].map(u=>Math.round(u*1e5)).join();h.has(y)||h.set(y,m),d[m]=h.get(y)}for(const m of[-1,1]){const y=[];for(let M=0;M<s;M++){const v=o.getX(M)*m-za,_=o.getZ(M)-$n+.0018*m,E=Yn*v-Gn*_,P=o.getY(M)-os,F=Gn*v+Yn*_,D=E/Pc,U=(P-E*.111)/Cc;y.push({x:E,y:P,z:F,u:D,v:U,a:(Ic(U,D)+Cn)%Cn,inside:D*D+U*U<1&&o.getZ(M)>.756})}const u=[],g=new Map,x=(M,v)=>{const _=d[M],E=d[v];g.delete(E*s+_)||g.set(_*s+E,_)};for(let M=0;M<a.length;M+=3){const v=a[M],_=a[M+1],E=a[M+2];if(v>=s||_>=s||E>=s||!(y[v].inside||y[_].inside||y[E].inside)){u.push(v,_,E);continue}x(v,_),x(_,E),x(E,v)}const b=Array.from(g.values()).sort((M,v)=>y[M].a-y[v].a);if(b.length<12||new Set(b).size!==b.length)throw Error("Unexpected orbital boundary");c.push(...b);const T=Array.from({length:168},(M,v)=>Cn*v/168).filter(M=>b.every(v=>Hn(M-y[v].a)>.006||M===0||M===ts));T.push(...b.map(M=>y[M].a));for(const M of[...T])M>0&&M!==ts&&!T.some(v=>Hn(v-(Cn-M))<1e-8)&&T.push(Cn-M);T.sort((M,v)=>M-v);const A=4,S=21+A,L=[];for(const M of T){let v=b.findIndex(ie=>y[ie].a>=M);v<0&&(v=0);const _=b[(v+b.length-1)%b.length],E=b[v],P=y[_],F=y[E],D=Ii(M),U=rn(M),X=P.u*U-P.v*D,B=F.u*U-F.v*D,N=po(0,un(1,X/(X-B))),O=yo(P.x,F.x,N),H=yo(P.y,F.y,N),te=yo(P.z,F.z,N),J=[];for(let ie=0;ie<S;ie++){const ne=po(0,ie-A)/(S-A),oe=.44*ne+.56*ne*ne,ee=po(0,1-ie/A),I={side:m,ca:D,sa:U,bx:O,by:H,bz:te,f:oe,roll:ee},j=n.length/3;Ka(I,0,n,3*j),e.push(I),J.push(j);const q=J[un(ie,A)]*3,$=Pi(n[j*3]-n[q],n[j*3+1]-n[q+1],n[j*3+2]-n[q+2]);i.push(oe-1-ee,$+1e-4)}L.push(J)}const k=(M,v,_)=>m>0?u.push(M,v,_):u.push(M,_,v);for(let M=0;M<L.length;M++){const v=L[M],_=L[(M+1)%L.length];for(let E=0;E<S-1;E++)k(v[E],v[E+1],_[E]),k(v[E+1],_[E+1],_[E])}for(let M=0;M<b.length;M++){const v=b[M],_=b[(M+1)%b.length],E=T.indexOf(y[v].a),F=(T.indexOf(y[_].a)-E+L.length)%L.length,D=S-1;for(let U=0;U<F;U++){const X=L[(E+U)%L.length],B=L[(E+U+1)%L.length];k(X[D],U<F/2?v:_,B[D]),U===Math.ceil(F/2)-1&&k(v,_,B[D])}}a=u}for(const[m,y]of Object.entries(t.attributes)){const u=y.itemSize,g=new Float32Array(n.length/3*u);g.set(m==="position"?n:y.array),t.setAttribute(m,new Jt(g,u))}t.setIndex(a),t.computeVertexNormals();let l,r,f,p;const w=[-1,0,1].map(m=>Array.from({length:17},(y,u)=>{const g=new Float32Array(e.length*3);for(let x=0;x<e.length;x++)Ka(e[x],u/16,g,3*x,m);return g}));return{start:s,paint:m=>{m.set(i,2*s);for(const y of c)m[2*y+1]=.035},pose(m,y){const u=t.attributes.position.array,g=y.m.elements;if(m.maddie&&!p){p=new Float32Array(e.length*3);for(let x=0;x<e.length;x++){const{ca:b,sa:z,f:T}=e[x],A=1-yt(.02,.54,T);p[3*x]=sa(b,z>=0)*A,p[3*x+1]=b*A,p[3*x+2]=z<0?0:(1-b*b)*A}}for(let x of[-1,1]){const b=na(m,x)*16,z=un(15,Math.floor(b)),T=b-z,A=m.maddie?1-b/16:0,S=A?Ui(b/16,x):0,L=A?qi(b/16,m.gazeY,x):0,k=un(1,Hn(m.gazeY)),M=m.gazeY<0?0:2,v=w[1][z],_=w[1][z+1],E=w[M][z],P=w[M][z+1],F=D=>yo(yo(v[D],_[D],T),yo(E[D],P[D],T),k);for(let D=0;D<e.length;D++){if(e[D].side!==x)continue;const U=D*3,X=U+3*s;let B=F(U),N=F(U+1),O=F(U+2);if(A){const H=A*(p[U]+S*p[U+1]+L*p[U+2]),te=-27*H*(N-os+.5*H);B+=x*Gn*te,N+=H,O+=Yn*te}u[X]=g[0]*B+g[4]*N+g[8]*O+g[12],u[X+1]=g[1]*B+g[5]*N+g[9]*O+g[13],u[X+2]=g[2]*B+g[6]*N+g[10]*O+g[14]}}l??=Fc(t),l(m,y),r??=Lc(t),r(y),m.maddie&&(f??=jc(t),f(m,g))}}}const{abs:Ko,min:Xn,max:Ct}=Math;function V(t,o,s){const n=Ct(0,Xn(1,(s-t)/(o-t)));return n*n*(3-2*n)}const on=(t,o,s)=>t+(o-t)*s;function Nc(t){const[,o,s,n]=t.bones,a=o.pos,e=s.pos,i=n.pos.clone(),c=n.m.elements;i.x+=c[8]*.068,i.z+=c[10]*.068;function h(r,f,p,w){const m=f.x-r.x,y=f.z-r.z,u=1/Ct(1e-4,m*m+y*y);return(g,x)=>{const b=g-r.x,z=x-r.z,T=Ct(0,Xn(1,(b*m+z*y)*u)),A=(b-m*T)**2+(z-y*T)**2,S=Ct(0,1-A/(p*p));return-.763+(on(r.y,f.y,T)+w+.763)*S}}const d=h(e,i,.172,.139);if(!t.fore)return d;const l=h(a,e,.19,.152);return(r,f)=>Ct(l(r,f),d(r,f))}function Za(t){const[o,,s]=t.bones;return V(.448,.216,o.pos.y-s.pos.y)*V(-.412,-.654,s.pos.y)}function Qa(t){return V(.187,.068,Ko(t.x))*V(-.539,-.424,t.y)}function Oc(t,o){const{position:s,bindPoint:n,coatSite:a}=t.attributes,e=s.array,i=[],c=[],h=[],d=[],l=[[],[]],r=[[],[]],f=[[],[]],p=[],w=[],m=[[],[]];for(let u=0;u<s.count;u++){const g=n.getX(u),x=n.getY(u),b=n.getZ(u),z=g>0?1:-1,T=3*u,A=Ko(g),S=V(-.491,-.584,x)*V(.419,.542,b);S&&w.push({k:T,pad:S});const L=V(.059,-.092,x)*V(-.586,-.498,x)*V(.253,.382,b)*V(.009,.086,A);if(L){const Z=(.083-x)/.618,Q=.47-.031*V(.083,-.22,x)+.049*V(-.22,-.535,x),me=b-Q,ye=2*(.51-Math.sqrt((.5-Z)**2+.01));f[z>0?1:0].push({k:T,arm:L,u:Z,progress:Z+.234*(1-Z)**2,rounded:ye,depth:me,lateral:g-z*.138})}const k=V(.143,-.093,x)*V(-.318,-.215,x)*V(.303,.517,b)*V(.744,.601,b),M=V(.027,-.14,x)*V(-.312,-.217,x)*V(.082,.241,b)*V(.489,.394,b)*V(.124,.035,A),v=V(.142,-.011,x)*V(-.336,-.226,x)*V(-.041,.146,b)*V(.452,.318,b)*V(.004,.074,A);k+v+M>0&&p.push({k:T,side:z,z:b,keel:k,underarm:v,armpit:M,sag:V(.103,.007,A),center:V(.198,.018,A)});const _=V(-.05,.119,x)*V(.445,.334,x)*V(.096,.236,b)*V(.57,.41,b)*V(.013,.103,A);_&&l[z>0?1:0].push({k:T,blade:_,dorsal:V(.12,.324,x),offset:b-.46+.42*x});const E=V(.241,.376,b)*V(.792,.68,b)*V(.248,.115,x)*V(-.583,-.478,x);if(E){const Z=V(.083,.24,A),Q=V(-.026,-.233,x)*V(-.5,-.295,x)*V(.024,.098,A),me=V(-.272,-.395,x)*V(-.554,-.449,x)*V(.017,.076,A),ye=V(-.091,-.244,x)*V(-.432,-.277,x)*V(.431,.537,b)*V(.026,.104,A),re=V(.12,.018,Ko(b-.371-.15*x))*V(.182,.031,x)*V(-.323,-.194,x)*Z,le=V(.34,.547,b),ve=V(.025,.123,A)*V(.209,.064,x)*V(-.237,-.11,x),ke=V(.507,.616,b)*V(.231,.057,x)*V(-.326,-.167,x),Ie=ke*V(.107,.003,Ko(A-.142-.458*x)),Pe=ke*V(.109,.005,Ko(A-.202-.148*x)),Me=Z*V(.454,.556,b)*V(.171,.01,x)*V(-.399,-.135,x),Ge=ke*V(.139,.018,A),Le=le*V(.238,-.081,x)*V(-.254,-.137,x)*V(.228,.042,A),ge=le*V(.014,.11,x)*V(.243,.145,x)*V(.218,.071,A);m[z>0?1:0].push({k:T,sleeve:E,outer:Z,elbow:Q,tendon:me,extensor:ye,seam:re,bib:Le,throat:ge,shoulder:ve,furrow:Ie,shoulderCap:Pe,outerArm:Me,breast:Ge,front:le})}const P=V(.16,-.097,x)*V(-.449,-.292,x)*V(-.472,-.306,b)*V(.663,.495,b);if(P){const Z=V(-.26,.417,b),Q=V(.008,.114,A),me=V(.092,.032,A)*V(.088,-.092,b),ye=V(.12,.201,A),re=V(-.28,-.188,x)*V(.024,-.104,x);r[z>0?1:0].push({k:T,y:x,z:b,forward:Z,center:Q,medial:me,flank:ye,belly:re,compress:P})}const F=V(-.173,.026,x)*V(.296,.135,x)*V(.36,.655,b),D=V(.193,.396,x)*V(.543,.367,x)*V(-.126,.589,b)*V(.742,.566,b),U=V(-.067,-.195,x)*V(-.272,-.213,x)*V(.029,-.139,b)*V(-.263,-.167,b);if(F+D+U>0&&d.push({k:T,tuck:F,scruff:D,groin:U}),x<-.375&&x>-.656&&b<-.27&&b>-.55){const Z=V(-.375,-.449,x)*V(-.619,-.548,x-.174*(b+.405)),Q=Ct(0,Xn(1,(-.438-x)/.227)),me=b+.466-.052*Q*Q;c.push({k:T,side:z,blend:Z,u:Q,depth:me})}if(x<-.464||x>.325||b>.727||b<-.555)continue;const X=V(.325,.224,x)*V(-.555,-.455,b)*V(.727,.59,b)*(1-a.getX(u)),B=X*V(-.072,.147,x)*V(.149,-.266,b),N=X*V(-.051,.133,x)*V(-.447,-.232,b)*V(.13,-.154,b),H=V(.047,.138,x)*V(-.495,-.31,b)*(.048*V(.051,.301,x)*V(.149,-.224,b)-.59*(.158*B+.055*N)),te=V(.079,.256,x)*V(-.466,-.276,b)*V(.067,-.144,b),J=X*V(.003,.022,A)*V(.105,.071,A)*V(-.325,-.218,x)*V(-.075,-.168,x)*V(-.175,-.291,b),ie=X*V(-.299,-.435,b)*V(.134,-.06,x)*V(-.257,-.125,x),ne=X*V(-.21,-.436,b)*V(.127,-.115,x)*V(-.394,-.226,x),oe=X*V(-.297,-.103,x)*V(.199,.05,x)*V(.045,-.209,b),ee=X*V(.15,-.133,b)*V(-.432,-.252,b)*V(-.235,-.046,x)*V(.239,.14,x),I=V(.045,.174,A),j=V(-.453,-.365,x)*V(.235,.031,x)*V(-.064,-.234,b)*V(.011,.082,A+V(-.19,-.279,x)*.07);if(j>0){const Z=V(-.192,-.443,x),Q=V(.037,-.21,x)*(1-Z),me=I*V(.12,-.061,x)*V(-.419,-.248,x)*V(-.49,-.302,b)*V(-.115,-.255,b);h.push({k:T,side:z,x:g,y:x,z:b,leg:j*(1-a.getX(u)),shin:Z,knee:Q,glute:me})}const q=X*V(.015,-.098,x)*V(-.34,-.208,x),$=q*V(.184,.335,b),W=V(.141,-.044,x)*V(-.193,-.105,x)*V(.354,.489,b)*V(.768,.61,b),he=V(.021,-.098,x)*V(-.319,-.184,x)*V(.22,.414,b)*V(.648,.559,b)*V(.027,.144,A),de=q*V(.186,.012,b),ue=X*V(.041,.225,x)*V(.04,-.284,b),fe=V(-.239,-.506,b),pe=X*V(-.303,-.223,x)*V(.091,-.114,x)*V(-.322,-.133,b)*V(.213,.045,b)*V(.133,.202,A),se=X*V(.153,.01,x)*V(-.365,-.217,x)*V(-.56,-.329,b)*V(.143,-.024,b)*V(.01,.07,A),C=X*V(.079,-.07,x)*V(-.25,-.168,x)*V(.097,.253,b)*V(.493,.315,b)*V(.062,.147,A),ae=X*V(.114,-.066,x)*V(-.233,-.156,x)*V(.319,.492,b)*V(.741,.618,b)*V(.042,.147,A),G=X*V(.115,-.036,x)*V(-.252,-.089,x)*V(.437,.633,b);B+ne+oe+de+$+W+he+ee+J+ie+N+ue+pe+G+se+C+ae>0&&i.push({k:T,side:z,outer:I,ridge:H,curve:te,crest:B,roll:oe,flank:de,bib:W,hollow:he,breast:$,seat:ne,barrel:ee,medial:J,rump:ie,loin:N,cap:ue,fold:pe,apron:G,slope:fe,shelf:ae,axilla:C,waist:se,bindZ:b})}function y(u){const g=V(.14,.99,u.stretch);if(g)for(const{k:E,tuck:P,scruff:F,groin:D}of d)e[E+1]+=g*(.107*P+.091*F+.064*D),e[E+2]-=g*(.127*F-.025*P);const x=V(.014,.42,u.crouch)*V(.63,.079,u.stretch+u.lie),b=V(.435,.011,u.lie+u.stretch+u.motion.waking)*(1-x);if(u.walk>.001||b)for(let E=0;E<2;E++){const{foot:P,bones:F,side:D}=o[2*E],U=2*V(-.34,.35,P.pos.z-F[0].pos.z-.067)-1,X=V(.109,.008,P.pos.y-P.p.y),B=b*(.48+.23*D*u.motion.weight);for(const{k:N,blade:O,dorsal:H,offset:te}of l[E]){const J=V(.16,.009,Ko(te+.059*U)),ie=O*u.walk;e[N]+=D*O*(u.walk*(.008+.012*X)+B*.018)*J,e[N+1]+=H*(ie*((.012+.023*X)*J-.009*(1-X))+O*B*.017*J),e[N+2]-=ie*H*U*.019}}const z=Ct(u.walk,V(.23,1.22,u.motion.gait)*V(.39,.073,u.sit+u.lie+u.stretch));if(z>.001)for(let E=0;E<2;E++){const P=o[2*E].bones[1].pos,F=o[2*E+1].bones[1].pos,D=V(.896,.302,P.z-F.z),U=V(.465,.215,P.z),X=V(-.167,-.04,F.y)*V(-.412,-.212,F.z);for(const{k:B,y:N,z:O,forward:H,center:te,medial:J,flank:ie,belly:ne,compress:oe}of r[E]){const ee=z*oe*Ct(J,.87*D,.94*X*(1-H),.89*U*H),I=on(-.113,on(F.z+.28,P.z-.439,H),1-J),j=on(.023,on(F.y+.199,P.y+.22,H),1-J);e[B]+=(E?1:-1)*ee*te*(.029+.013*J-.012*ie+.036*H*(1-ie)),e[B+1]+=ee*(N+.025+.51*j+.043*ne*(1-ie)-e[B+1]),e[B+2]+=ee*(O+I*.61-e[B+2])}}const T=V(.145,.264,o[2].bones[2].pos.x-o[0].bones[2].pos.x);if(b)for(let E=0;E<2;E++){const{bones:P,foot:F,side:D}=o[2*E],U=V(.115,.009,F.pos.y-F.p.y),X=V(.003,.033,D*(P[1].pos.x-P[2].pos.x)),B=V(.021,.125,(P[0].pos.z+P[2].pos.z)*.5-P[1].pos.z),N=2*V(-.231,.242,F.pos.z-P[0].pos.z-.068)-1,O=V(.079,.814,u.sit),H=(1-z)*T,te=N*z,J=D*u.motion.weight,ie=1-U;for(const{k:ne,sleeve:oe,outer:ee,elbow:I,tendon:j,extensor:q,seam:$,bib:W,throat:he,shoulder:de,furrow:ue,shoulderCap:fe,outerArm:pe,breast:se,front:C}of m[E]){const ae=oe*b;e[ne]+=D*ae*(-H*(.011+.011*X*U+.013*ee)*I+.004*T*j-.026*$-.006*ee*de-(.017-.004*J)*pe),e[ne+1]+=ae*(-W*(.005+.003*O)+.014*se+de*(.021*ie+.012*N-.011*U)),e[ne+2]+=ae*(fe*(.013+.025*te+.021*ie)-(.032-.008*ie)*ue-.021*se),e[ne+2]+=ae*(-.014*W-.006*he+.018*j*(1-C)+.021*q*B)}}const A=Ct(x,.76*V(.06,.5,u.motion.waking)),S=V(.08,.65,u.stretch);if(A||S)for(let E=0;E<2;E++){const P=o[2*E].bones,F=P[0].pos,D=P[1].pos,U=P[2].pos,X=U.x-F.x,B=U.y-F.y,N=U.z-F.z,O=Ct(.001,Math.hypot(B,N)),H=Ct(A,.398*S*V(.026,.195,N))*V(.659,.428,O);if(H<=0)continue;const te=o[2*E].side*.068*V(.304,.09,D.z);for(const{k:J,arm:ie,u:ne,progress:oe,rounded:ee,depth:I,lateral:j}of f[E]){const q=ie*H,$=F.x+X*ne+(D.x-F.x-.5*X+te)*ee+j,W=F.z+N*oe+(D.z-F.z-.5*N)*ee-1.19*I*B/O,he=F.y+B*oe+(D.y-F.y-.5*B)*ee+1.19*I*N/O;e[J]+=q*($-e[J]),e[J+1]+=q*(he-e[J+1]),e[J+2]+=q*(W-e[J+2])}}const L=V(.298,.576,o[2].foot.pos.x-o[0].foot.pos.x),k=Ct(Qa(o[0].bones[2].pos),Qa(o[2].bones[2].pos)),M=V(.012,-.149,Xn(-o[0].foot.pos.x,o[2].foot.pos.x)),v=(.26+.74*L)*(1-k)*(1-M),_=Ct(M,V(.326,.118,Xn(o[0].bones[1].pos.z,o[2].bones[1].pos.z)));if(x||u.sit)for(const{k:E,side:P,z:F,keel:D,underarm:U,armpit:X,sag:B,center:N}of p){const O=o[P>0?2:0].bones[1].pos,H=V(.55,.403,O.z)*V(.13,.89,u.sit);e[E]-=P*U*x*.007;const te=.031+(.061-.108*B)*v-(.054+.076*L-.082*k)*N,J=.027*N+L*(.041*N-.021)-.036*v*(1-B);e[E+1]+=x*(.023*U+.068*X*_+te*D),e[E+2]+=x*(J*D+U*(F*Ct(.31,O.z/.479)-e[E+2])),e[E+2]+=U*H*(O.z-.228-.039*b+.433*F-e[E+2])}}return u=>{y(u);const g=u.sit+u.lie,x=V(.013,.62,u.motion.waking);if(g+x<.001)return;const b=x*V(.22,.607,u.motion.reach),z=V(.14,.98,g),T=V(.15,.97,u.lie),A=T*V(.84,.998,u.sleep);if(A)for(const{k:_,pad:E}of w)e[_+1]-=.0012*A*E*V(-.69,-.62,e[_+1])*V(.158,.079,Ko(e[_]));const S=V(.59,.996,g),L=S*V(.11,.88,u.sit),k=L&&[L*Za(o[1]),L*Za(o[3])];for(const{k:_,side:E,x:P,y:F,z:D,leg:U,shin:X,knee:B,glute:N}of h){const[O,H,te]=o[E>0?3:1].bones,J=U*z,ie=O.pos,ne=H.pos,oe=te.pos,ee=D+.3+.167*X,I=P-E*.143,j=L*B*V(-.198,-.32,D),q=j*Ct(0,ne.z-oe.z-.221),$=ie.x*(1-X-B)+ne.x*B-E*.035*j+oe.x*X+I+.009*E*N,W=ie.y+.662*F+.064+.051*B+.159*ee,he=ie.z*(1-B-X)+ne.z*B-q+oe.z*X+ee-(.084+.053*T)*B;e[_]+=J*($-e[_]),e[_+1]+=J*(on(W,oe.y+.88*(F+.439),X)-e[_+1]),e[_+2]+=J*(he-e[_+2])}for(const{k:_,side:E,blend:P,u:F,depth:D}of c){const[,,U,X]=o[E>0?3:1].bones,B=U.pos,N=X.pos,O=z*P,H=on(B.y,N.y,F)+D*1.08-.008,te=on(B.z,N.z,F);e[_+1]+=(H-e[_+1])*O,e[_+2]+=(te-e[_+2])*O}const M=o.map(Nc),v=x*V(.132,.355,g)*V(.94,.651,g);for(const{k:_,side:E,outer:P,ridge:F,curve:D,crest:U,roll:X,flank:B,bib:N,hollow:O,breast:H,seat:te,barrel:J,medial:ie,rump:ne,loin:oe,cap:ee,fold:I,apron:j,slope:q,shelf:$,axilla:W,waist:he,bindZ:de}of i){const ue=e[_],fe=e[_+1],pe=e[_+2],se=E===1?2:0,C=o[se+1].bones[1].pos,ae=V(-.082,.073,pe-C.z-.56*(fe-C.y)),G=B*P*z*ae*V(.247,.082,pe-C.z),Z=z&&B?Ct(M[1](ue,pe),M[3](ue,pe)):0,Q=(T||x)&&H?Ct(M[0](ue,pe),M[2](ue,pe)):0,me=te*S,ye=o[se+1].bones[2].pos,re=V(.045,-.079,pe-ye.z);e[_]+=E*(P*X*z*.031-.018*G+.027*P*me+.023*J*P*z),e[_]+=z*ie*(E*(.049-.012*T)+.014*u.motion.settle-e[_]),e[_+1]+=.044*G+(.158*z-.031*T)*U-.02*X*S*P-me*(.043+.223*re),e[_+1]+=L*F,e[_+2]-=L*D*.054,e[_+1]+=oe*(.055*z-.035*T)-S*ne*re*(.145-.061*T),e[_+1]+=ee*(.012*z-.012*T-(.048*z+.057*T)*q),e[_+2]-=ee*.024*z*(1-q);const le=I*S*(.85+.15*u.motion.settle*E);e[_]+=E*le*(.038+.042*T),e[_+1]-=le*(.074+.083*T);const ve=he*v;e[_+2]+=ve*(de+.061-e[_+2]),e[_+1]+=ve*V(-.277,-.427,de)*.43*(n.array[_+1]+o[se+1].bones[0].pos.y-e[_+1]);const{ahead:ke=0,lift:Ie=0,release:Pe=0}=o[se].knead,Me=Ct(Ie,Pe);e[_+2]+=.65*(T+Me*.22)*W*(de+.043+.114*ke-e[_+2]);const Ge=o[se^2].knead.lift||0,Le=Ct(Ie,Ge*(1-P));e[_+1]+=Le*.063*j+.034*Ie*$,e[_]-=.009*E*Ie*$;const ge=T*j*P;e[_]-=E*ge*.023,e[_+2]-=ge*.024,e[_+1]-=T*(N*(.144-.08*u.sleep-.018*P)-(.022+.019*u.sleep)*O),e[_+1]+=.044*ge+.047*b*N+.048*ke*$;const ce=Q+.014*x+.032*ge+(.048*ke+.052*Ie)*$;if(e[_+1]+=z*B*Ct(0,Z+.012*T-e[_+1])+Ct(T,x)*H*Ct(0,ce-e[_+1]),e[_+1]-=.038*T*B*V(-.155,.02,pe)*V(.255,.013,pe),e[_+1]+=.072*ne*z*(1-S),e[_]+=E*.062*T*(1-T)*ie*V(-.181,-.262,n.array[_+1]),e[_+2]+=.018*G-.037*X*S-.04*me,L&&de<.062){const ze=e[_+1]-ye.y,Ee=e[_+2]-ye.z,Oe=E*(e[_]-ye.x),Be=1-a.getX(_/3),lt=L*Be*V(.062,-.128,de)*V(.052,.194,Oe),Xe=V(-.177,.187,Ee),je=lt*V(.079,.275,ze)*V(.628,.332,ze);e[_+2]+=je*Xe*.342*(C.z-ye.z);const Ue=lt*V(-.087,.115,ze)*V(.446,.124,ze);e[_]-=E*Ue*(.019+.061*Xe),e[_+1]-=Ue*(.114-.045*Xe);const dt=k[se/2]*Be*V(.021,-.154,de),He=dt*V(.15,.21,Ko(n.array[_]))*V(-.449,-.365,de)*V(.021,.099,Oe)*V(.389,.111,ze)*V(-.062,.068,ze),Ve=V(.272,.05,Ee);e[_]+=E*He*(.021-.046*V(.092,.154,Oe)),e[_+1]-=He*(.029+.151*Ve),e[_+2]+=He*(.033-.065*Ve);const vt=dt*V(.077,.135,Oe)*V(.132,.265,ze)*V(.547,.365,ze)*V(.193,.039,Ko(e[_+2]-C.z));e[_]+=E*vt*.023,e[_+2]+=vt*.026}}}}const{abs:Bc,min:Uc,max:ns,sqrt:aa}=Math;function Bo(t,o,s){const n=Uc(1,ns(0,(s-t)/(o-t)));return n*n*(3-2*n)}function ps(t,o,s){const n=Bc(t),e=.101*(Bo(.143,-.051,s)*Bo(-.363,-.163,s)*Bo(.151,.254,n))*Bo(.016,.233,o)*Bo(.815,.349,o),i=Bo(-.739,-.623,s)*Bo(-.296,-.443,s)*Bo(.262,.075,n),c=.885*ns(0,o),h=ns(0,.927*(s+.674)),d=.5*(c+h-aa((c-h)*(c-h)+.018*c*h));return e-i*d*Bo(.834,.387,o)}function qc(t,o){const{position:s,normal:n,bindPoint:a,coatSite:e}=t.attributes,i=s.array,c=n.array,h=[];for(let d=0;d<s.count;d++)a.getZ(d)<.298&&e.getY(d)<.417&&h.push(d);return(d,l,r)=>{const f=Bo(.634,.997,d.sit);if(!f)return;const p=o.bones;let w=p[7].pos,m=w.x,y=w.y,u=w.z;for(let x=6;x>=0;x--){const{pos:b,m:z}=p[x],T=b.x-m,A=b.y-y,S=b.z-u;m=b.x,y=b.y,u=b.z;const L=A+f*(.014/18-A),k=T*T+S*S,M=aa(ns(0,1+(A*A-L*L)/ns(k,1e-10)));b.set(w.x+M*T,w.y+L,w.z+M*S),z.elements[12]+=b.x-m,z.elements[13]+=b.y-y,z.elements[14]+=b.z-u,w=b}if(!l)return;const g=.001;for(let x=0;x<h.length;x++){const b=h[x],z=b*3,T=b*4,A=i[z],S=i[z+1]+.711,L=i[z+2];if(L>=.143||L<=-.739||S>=.834||S<=0)continue;const k=ps(A,S,L);if(!k)continue;const M=f*(ps(A+g,S,L)-k)/g,v=1+f*(ps(A,S+g,L)-k)/g,_=f*(ps(A,S,L+g)-k)/g;l[T+1]=i[z+1]+=f*k;const E=T+2*r;l[E+1]=M*l[E]+v*l[E+1]+_*l[E+2];const P=c[z+1]/v,F=c[z]-M*P,D=c[z+2]-_*P,U=1/aa(F*F+P*P+D*D+1e-20);l[T+r]=c[z]=F*U,l[T+r+1]=c[z+1]=P*U,l[T+r+2]=c[z+2]=D*U}}}function Vc(t,o){const{position:s,bindPoint:n,coatSite:a}=t.attributes,e=s.array,i=[[],[]],c=[],{min:h,max:d,abs:l,exp:r}=Math;function f(w,m,y){const u=h(1,d(0,(y-w)/(m-w)));return u*u*(3-2*u)}const p=(w,m)=>r(-(w*w)/(m*m));for(let w=0;w<s.count;w++){const m=n.getX(w),y=n.getY(w),u=n.getZ(w),g=l(m),x=f(-.415,-.266,u)*f(.022,-.117,u)*f(.063,.226,y);x&&c.push({k:3*w+1,drop:x*(.037*p(g-.153,.068)-.022*p(g,.117))});const b=f(.065,-.047,u)*f(.206,.078,y)*f(-.598,-.53,y)*(1-a.getX(w));if(!b)continue;const z=f(.103,.21,g),T=f(.172,.049,g),A=p(u+.038,.166)*p(y+.197,.117)*T,S=p(u+.286-.164*y,.143)*p(y+.08,.203)*z,L=p(u+.087-.062*y,.11)*p(y+.019,.205)*z,k=p(u+.179,.142)*p(y+.218,.119)*f(.025,.129,g),M=p(y+.341,.086)*f(-.455,-.284,u),v=p(y+.211,.134)*f(-.314,-.454,u)*f(.081,.14,g),_=p(y+.337,.067)*f(-.39,-.476,u),E=p(y+.427,.067)*f(-.413,-.528,u),P=p(y+.494,.066)*f(-.492,-.418,u),F=p(y+.494,.077)*(g-.143),D=1.34*m*p(m,.069)*f(.002,-.108,y)*f(-.342,-.186,y)*f(-.436,-.354,u)*f(-.116,-.229,u),U=z*p(u+.335,.152)*p(y+.196,.133)*(f(-.271,-.124,y)-.5),X=p(y+.252,.129)*p(u+.443,.082)*p(g-.113,.073)*f(.018,.079,g)*(g-.103),B=p(u+.441,.084)*p(g-.106,.091)*p(y+.214,.117)*(y+.217);i[m>0?1:0].push({k:3*w,limb:b,popliteal:B,crease:U,inward:X,inner:D,belly:A,muscle:S,fold:L,knee:k,shin:M,calf:v,tendon:_,heel:E,ankle:P,shaft:F})}return w=>{const m=f(.385,.941,w.sit),y=f(.46,.994,w.sit+w.lie),u=f(.267,.911,w.lie);if(u)for(const{k:g,drop:x}of c)e[g]-=u*x;for(let g=0;g<2;g++){const{side:x,bones:b}=o[g*2+1],[z,T,A,S]=b,L=f(.059,.246,A.pos.y-S.pos.y),k=f(.089,.004,S.pos.y-S.p.y),M=f(-.1,.219,T.pos.z-z.pos.z),v=z.pos.y-A.pos.y,_=f(.636,.43,v),E=f(.17,.497,v)*(1-y),P=f(.49,.363,v)*f(.267,.063,z.pos.z-A.pos.z)*(1-y),F=E+.54*m,D=u*.111,U=.84*_;for(const{k:X,limb:B,popliteal:N,crease:O,inward:H,inner:te,belly:J,muscle:ie,fold:ne,knee:oe,shin:ee,calf:I,tendon:j,heel:q,ankle:$,shaft:W}of i[g]){const he=B*E,de=B*L,ue=B*F,se=B*m*f(.095,.186,x*e[X])*f(-.61,-.443,e[X+1])*f(-.075,-.336,e[X+1])*f(-.306,-.047,e[X+2])*f(.2,-.053,e[X+2]);e[X]+=he*te+x*(.035*se+ue*(.005*(1+_)*ie-.019*ne+.009*oe)+de*(U*H+.006*I-.075*W)),e[X+1]+=.38*B*P*N+.018*se+he*(.027*J-.023*oe-.014*ie)+de*(.012*ee+.006*q)+B*D*O,e[X+2]+=he*((.041-.015*M)*oe+.006*J-.008*ee)+.072*se+de*((.015+.006*M)*q-.005*I+.018*j+(.003+.004*k)*$)}}}}function Se(t,o,s){const n=Math.max(0,Math.min(1,(s-t)/(o-t)));return n*n*(3-2*n)}const Ja=t=>Se(.116,.01,t.pos.y-t.p.y);function Hc(t,o){const{bindPoint:s,position:n}=t.attributes,a=n.array,e=[],i=[[],[]],c=[[],[]];for(let h=0;h<s.count;h++){const d=s.getX(h),l=s.getY(h),r=s.getZ(h),f=Math.abs(d),p=Se(.019,.312,r)*Se(.664,.391,r)*Se(.06,.315,l)*Se(.47,.369,l),m=Se(-.136,.217,l)*Se(.436,.201,l)*Se(.117,.431,r)*Se(.82,.596,r)*Se(.055,.221,f),y=Se(.569,.724,r)*Se(.846,.773,r)*Se(-.101,.019,l)*Se(.31,.149,l);p+m+y>.001&&e.push({k:3*h,back:p,capeSide:m,breast:y,side:d<0?-1:1});const u=Se(.014,.057,f)*Se(.156,.094,f)*Se(.321,.444,r)*Se(.618,.528,r)*Se(-.097,-.213,l)*Se(-.512,-.361,l),g=Se(-.035,.257,r)*Se(.893,.685,r)*Se(.406,.173,l)*Se(-.375,-.163,l);if(g||u){const L=Se(-.302,-.114,l)*Se(.214,.055,l),k=Se(.478,.661,r)*Se(.202,.008,f),M=f-.12-.206*l,v=Se(.46,.633,r)*Se(.124,.009,Math.abs(M))*L,_=Se(.328,.545,r)*Se(.085,.199,f)*L,E=Se(-.105,.126,l)*Se(.668,.475,r)*Se(.016,.153,f),P=r+.376*l-.454,F=Se(.194,.024,f),D=Se(.108,.221,f)*Se(.235,.456,r)*Se(.683,.568,r);c[d>0?1:0].push({k:3*h,slide:u,w:g,x:d,y:l,sternum:k,groove:v,deltoid:_,blade:E,rail:P,h:L,medial:F,lateral:D})}if(l>.11||l<-.478||r<.162||r>.732)continue;const x=Se(.091,.202,f),b=x*Se(.064,-.118,l)*Se(-.35,-.215,l)*Se(.216,.392,r)*Se(.674,.546,r),z=Se(-.072,-.215,l)*Se(-.435,-.254,l)*Se(.263,.398,r)*Se(.579,.469,r),T=Se(.026,.089,f)*Se(.166,.109,f)*Se(-.101,-.188,l)*Se(-.303,-.239,l)*Se(.198,.303,r)*Se(.405,.334,r),A=Se(.026,.089,f)*Se(.151,.112,f)*Se(-.101,-.188,l)*Se(-.303,-.239,l)*Se(.198,.303,r)*Se(.389,.337,r),S=Se(.05,-.124,l)*Se(-.3,-.19,l)*Se(.338,.564,r)*Se(.732,.604,r);b+z+S+T+A>0&&i[d>0?1:0].push({k:3*h,edge:b,elbow:z,outer:z*x,underarm:T,sling:A,keel:S,center:S*Se(.133,.012,f)})}return h=>{const d=Se(.064,.49,h.lie)*Se(1,.795,h.lie),l=Se(.034,.599,h.crouch)*Se(.65,.058,h.lie+h.stretch),r=Se(.775,.127,h.lie)*Se(.453,.042,h.stretch+h.motion.waking);if(r+d+l<=0)return;const f=Se(.16,.98,h.sit)*r;if(f)for(const{k:p,back:w,capeSide:m,breast:y,side:u}of e){const g=u*h.motion.seatLoad,x=.019*w+.011*m;a[p]-=u*f*m*(.016-.002*g),a[p+1]-=f*(x+.006*y+.011*m*g),a[p+2]+=f*(.038*w+.019*y+.013*m)}for(let p=0;p<2;p++){const{side:w,foot:m,bones:y}=o[2*p],u=Ja(m),g=u-Ja(o[2-2*p].foot),x=Se(.67,.362,y[0].pos.distanceTo(y[2].pos)),b=Se(.039,.127,w*(y[1].pos.x-y[2].pos.x)),z=l*(.29+.71*x);if(r){const T=y[0].pos,A=y[1].pos,S=y[2].pos,L=o[2-2*p].bones[0].pos,k=2*Se(-.298,.298,.86*(T.z-L.z)+.35*(S.z-T.z)+.42*(A.z-T.z+.14))-1,M=Se(-.012,.092,A.y-S.y-.16)*u,v=Se(.59,.31,T.y-S.y)*Se(.176,.29,T.z-A.z),_=w*g*(.035-.012*h.walk),E=Se(.029,.771,h.crouch+.66*d),P=E*Se(.367,.152,A.y-S.y)*Se(.108,.258,S.z-A.z);for(const{k:F,slide:D,w:U,x:X,y:B,sternum:N,groove:O,deltoid:H,blade:te,rail:J,h:ie,medial:ne,lateral:oe}of c[p]){const ee=r*P*D*(Se(-.205,-.381,B)-.06);a[F]-=w*.004*ee,a[F+1]-=.043*ee,a[F+2]+=.053*ee;const I=U*r,j=v*oe,q=te*Se(.163,.005,Math.abs(J-.071*k)),$=.053*k-.012*g,W=E*(.021+.021*M);a[F]+=I*(_*(.53+.47*ne)+w*(.018*j+q*(.018+.012*u)-.009*O-.014*H*E)),a[F+1]+=I*(-_*X*.76+q*(.035*M+.015*u)+H*(.043*k-.017*g)*(1-j)+j*.053*(2*Se(-.168,.136,B)-1)+N*(W*ie-.013*E)),a[F+2]+=I*($*(.68*te+H)*(1-j)-(.056*E+.019)*N*ie-(.026+.024*E+.013*g)*O+.021*E*H)}}for(const{k:T,edge:A,elbow:S,outer:L,underarm:k,sling:M,keel:v,center:_}of i[p]){const E=Se(.39,.539,a[T+2]),P=Se(.21,.94,h.sit)*r*M;a[T+2]-=P*(.038+.028*Math.abs(h.motion.seatLoad)+.016*h.motion.offerChin),a[T]-=w*.019*P,a[T]-=w*(d*(.022*A+.008*L-.013*g*v)+z*(.031*A+.007*b*L)),a[T+1]+=d*((.056+.013*(1-u))*A+.05*v-.072*_)+z*(.021*A+.011*L)+.026*v*l,a[T+2]+=d*(-.017*k+.007*_+.033*L*(1-E)-.032*E*(v+.41*A))+z*((.026*S+.018*L)*(1-E)-.016*E*A)}}}}function Yc(t,o,s,n,a,e,i){const c=[],h=(z,T)=>c.push([z.pos,T]);h(o,.207),h(a,.245),h(n,.244),h(s,.241);for(const z of e)h(z.bones[1],z.fore?.093:.138),h(z.bones[2],.058),h(z.foot,.084);for(let z=4;z<i.bones.length;z+=3)h(i.bones[z],.068);const{position:d,normal:l}=t.attributes,r=d.count,f=new Jt(new Float32Array(r),1).setUsage(lr);t.setAttribute("skyAccess",f);const p=d.array,w=l.array,m=new Map,y=t.attributes.bindPoint.array;for(let z=0;z<r;z++){const T=z*3,A=[0,1,2].map(S=>Math.floor(y[T+S]*7)).join();m.has(A)||m.set(A,[]),m.get(A).push(z)}const u=new Int32Array(r),g=new Int32Array(m.size);let x=0,b=0;for(const z of m.values())u.set(z,b),g[x++]=b+=z.length;return z=>{const T=f.array;T.fill(0);for(let A=0,S=0;A<g.length;A++){const L=g[A];let k=1/0,M=1/0,v=1/0,_=-1/0,E=-1/0,P=-1/0;for(let F=S;F<L;F++){const D=u[F]*3,U=p[D],X=p[D+1],B=p[D+2];k=Math.min(k,U),M=Math.min(M,X),v=Math.min(v,B),_=Math.max(_,U),E=Math.max(E,X),P=Math.max(P,B)}for(let F=0;F<c.length;F++){const D=c[F],{x:U,y:X,z:B}=D[0],N=D[1],O=N*N,H=O*14,te=N*.35,J=Math.max(0,k-U,U-_),ie=Math.max(0,M-X,X-E),ne=Math.max(0,v-B,B-P);if(!(J*J+ie*ie+ne*ne>=H))for(let oe=S;oe<L;oe++){const ee=u[oe],I=ee*3,j=U-p[I],q=X-p[I+1],$=B-p[I+2],W=j*j+q*q+$*$;if(W>=H)continue;const he=w[I]*j+w[I+1]*q+w[I+2]*$+te;if(he<=0)continue;const de=Math.max(W,.66*O),ue=Math.max(0,Math.min(1,O/de)-1/14);T[ee]+=ue*Math.min(1,he/Math.sqrt(de))}}S=L}for(let A=0;A<r;A++)z[A*4+3]=f.array[A]=.137+.863*Math.exp(-1.46*f.array[A]);f.needsUpdate=!0}}function eo(t){const o=Math.max(0,1-t*t);return o*o}function Gc(t){for(let o=0;o<t.length;o+=3){const s=t[o],n=Math.abs(s),a=t[o+1],e=t[o+2];if(a<.091||a>.457||e<.661||n>.21)continue;const i=eo((n-.063)/.057)*eo((a-.364)/.036)*eo((e-.951)/.092),c=eo((n-.125)/.084)*eo((a-.337)/.11)*eo((e-.833)/.17),h=eo(n/.078)*eo((a-.295)/.031)*eo((e-.924)/.112),d=eo((n-.078)/.078)*eo((a-.308)/.086)*eo((e-.844)/.137),l=eo(n/.132)*eo((a-.279)/.097)*eo((e-.843)/.094),r=eo(n/.148)*eo((a-.258)/.163)*eo((e-.79)/.092);t[o]+=Math.sign(s)*(.005*i+.014*c+.053*n*h+.015*d),t[o+1]-=.0015*i+.009*c+.0035*h+.034*l+.007*d,t[o+2]+=.019*i+.013*c+.0115*h+.009*r+.006*d}}function Fe(t,o,s){const n=Math.max(0,Math.min(1,(s-t)/(o-t)));return n*n*(3-2*n)}function $c(t,o){let s,n,a;return(e,i,c)=>{const h=Fe(.42,.973,i);if(!h)return;if(!s){s=[],n=[],a=[];for(let r=0,f=0;r<t.length;r+=3,f+=2){if(o[f]>0)continue;const p=t[r],w=t[r+1],m=t[r+2];if(m>.13&&m<.68){const x=Math.abs(p),b=Fe(.13,.387,m)*Fe(.68,.459,m)*Fe(.015,.167,w)*Fe(.481,.365,w),T=Fe(.186,.359,m)*Fe(.663,.546,m)*Fe(-.038,-.191,w)*Fe(-.316,-.224,w)*Fe(.178,.057,x);(b||T)&&n.push(r,b,p,T)}if(m>.492&&m<.817&&w>-.229&&w<.175){const b=Fe(.492,.622,m)*Fe(.817,.726,m)*Fe(-.229,-.122,w)*Fe(.175,.036,w)*Fe(.209,.102,Math.abs(p));b&&a.push(r,p,b)}const y=Fe(-.088,-.297,m)*Fe(-.524,-.391,m),u=Fe(.046,.165,Math.abs(p))*Fe(-.159,.031,w),g=Fe(-.133,-.365,m)*Fe(-.472,-.39,m)*Fe(.095,.231,w);(y*u||g)&&s.push(r,y*u,Math.sign(p),g)}}const d=h*(c.hipLoad||0);if(d)for(let r=0;r<n.length;r+=4){const f=n[r],p=n[r+2];if(n[r+1]){const w=d*n[r+1]*(.72+.28*Fe(-.12,.114,p*c.restSide));e[f]+=.156*w*p,e[f+1]+=.046*w}else{const w=d*n[r+3]*Fe(.705,.564,e[f+2])*Fe(.177,.043,Math.abs(e[f]));e[f+1]-=.066*w*Fe(-.708,-.605,e[f+1])}}const l=c.paws?.[c.restSide>0?2:0]?.knead;if(l?.unfold!=null){const r=.056*h*l.lift*Fe(.668,.28,l.ahead);if(r)for(let f=0;f<a.length;f+=3){const p=a[f+1]*c.restSide;e[a[f]+1]+=r*a[f+2]*Fe(-.149,-.041,p)}}for(let r=0;r<s.length;r+=4){const f=s[r],p=s[r+2],w=e[f+1],m=s[r+1]*h*Fe(-.634,-.463,w),y=Fe(-.516,-.23,w),u=m*y*(1-y)*4;e[f]+=p*.016*u,e[f+1]+=m*(.017-.046*y)-h*.042*s[r+3]}}}function Wt(t){const o=Math.max(0,1-t*t);return o*o}function Xc(t,o,s,n,a,e,i,c,h){if(e>.913||a<-.553||a>.337)return!1;const d=Math.abs(n),l=e+2.22*n*n,r=Wt((l-.792)/.085)*Wt((a-.229+.45*n*n)/.079)*Wt(n/.211),f=Wt((l-.85)/.063)*Wt((a-.294)/.036)*Wt(n/.144),p=Wt((a-.1-1.76*n*n)/.18)*Wt((e-.664)/.163)*Fe(.33,.22,a),w=Wt((a-.018-.89*n*n)/.226)*Wt((l-.73)/.152)*Wt(n/.184)*Fe(.855,.783,e),m=1-Fe(.179,.136,d)*Fe(.459,.389,e)*Fe(-.116,-.179,a),y=m*Wt((e-.462)/.214)*Wt((a+.057)/.31)*Fe(.108,.232,d),u=m*Wt((e-.478)/.175)*Wt((a+.36)/.192)*Fe(.025,.078,d),g=Wt((e-.62)/.157)*Wt((a+.064)/.229),x=g*Wt((d-.159)/.119),b=g*Wt(n/.141);if(r+f+p+w+y+u+x+b<=0)return!1;const z=r+f+p+w>0||e>.66;return(z?t:o).push(s,h[s],h[s+1],e,i,c,Math.sign(n)*(-.031*y+.211*(d-.132)*u),-.017*y-.026*b,.165*(e-.477)*u-.024*x+.021*b),z&&t.push(n*(.093*p-.164*r),-.012*p-.013*w-.009*f+.006*r,.015*w+.011*p-.046*r+.009*f),!0}function ei(t){let o,s,n,a,e,i,c,h,d;function l(r){const f=Fe(.16,.97,Math.min(1,(r.lie||0)+.68*(r.sit||0))),p=Fe(.53,.06,(r.lie||0)+(r.stretch||0)),w=Fe(.12,.68,r.chin||0),m=p*Fe(.65,.31,r.pitch??0)*Fe(1.39,1.01,Math.abs(r.yaw??0)-.29*w),y=f!==e||p!==h;if(y)for(let u=0;u<c.length;u+=9){const g=c[u];o[g]=c[u+1]+c[u+4]*f+c[u+6]*p,o[g+1]=c[u+2]+c[u+5]*f+c[u+7]*p,o[g+2]=c[u+3]+c[u+8]*p}if(y||m!==d){for(let u=0;u<i.length;u+=12){const g=i[u];o[g]=i[u+1]+i[u+4]*f+i[u+6]*p+i[u+9]*m,o[g+1]=i[u+2]+i[u+5]*f+i[u+7]*p+i[u+10]*m,o[g+2]=i[u+3]+i[u+8]*p+i[u+11]*m}h=p,d=m}if(f!==e){for(let g=0;g<n.length;g+=5){const x=n[g];o[x]=n[g+1]+n[g+3]*f,o[x+1]=n[g+2]+n[g+4]*f}const u=1-Fe(0,.56,f);if(u)for(let g=0;g<a.length;g+=3){const x=a[g];o[x]+=a[g+1]*u,o[x+1]-=a[g+2]*u}e=f}return o}return r=>{const{age:f=5,build:p=0,maddie:w=!1}=r;if(!w&&!p&&f===5)return t;if(s?.age===f&&s.build===p&&s.maddie===w)return w?l(r):o;s={age:f,build:p,maddie:w},e=void 0;const m=w?[]:null,y=w?[]:null,u=w?[]:null,g=w?[]:null;o??=new Float32Array(t.length);const x=Fe(2.3,.5,f),b=Fe(7,14,f);for(let z=0;z<t.length;z+=3){const T=t[z],A=t[z+1],S=t[z+2],L=Fe(-.55,-.34,S)*Fe(.715,.398,S)*Fe(-.39,-.123,A)*Fe(.457,.247,A),k=Fe(.479,.132,Math.abs(S+.041)),M=Fe(.293,.055,A),v=Fe(.072,-.229,A)*k,_=(.148+.148*k)*p-.051*b+.031*x;if(o[z]=T*(1+L*_*(.76+.24*M)),o[z+1]=A+L*(.026*p*(1-M)-v*(.079*p+.036*b+.019*x)),o[z+2]=S,!w)continue;let E=0,P=0;if(L>0){const F=Fe(.25,-.24,S),D=Fe(.11,.47,S),U=L*(.75+.25*M);if(o[z]+=U*T*(.063+.049*F+.012*D),o[z+1]+=L*(.018*(1-M)-.027*v),S>-.267&&S<.248&&A>-.305&&A<.245){const X=Fe(-.267,-.084,S)*Fe(.248,.006,S)*Fe(-.07,.036,A)*Fe(.245,.026,A),B=Fe(-.131,.019,S)*Fe(.22,.053,S)*Fe(-.305,-.197,A)*Fe(.032,-.197,A);(X||B)&&y.push(z,.102*T*X,.041*B*Fe(.22,.084,Math.abs(T)))}E=T*U*(.102+.144*F+.052*D),P=L*((.032+.029*D)*(1-M)+.026*F-.004*v)}S>.248&&Xc(u,g,z,T,A,S,E,P,o)||L>0&&m.push(z,o[z],o[z+1],E,P)}if(w){Gc(o),c=new Float32Array(g),i=new Float32Array(u);for(let z=0;z<i.length;z+=12){const T=i[z];!i[z+4]&&!i[z+5]&&(i[z+1]=o[T],i[z+2]=o[T+1]),i[z+3]=o[T+2]}return n=new Float32Array(m),a=new Float32Array(y),l(r)}return o}}function oo(t,o,s){const n=Math.max(0,Math.min(1,(s-t)/(o-t)));return n*n*(3-2*n)}function Wc({phase:t,u:o,rise:s,span:n,lip:a=.5,pressure:e=1,soft:i=0,transfer:c=!1}){const h=o+(t==="load"?-1:t==="land"?1:0),d=(F,D,U,X)=>oo(F,D,h)*oo(X,U,h),l=oo(-.6,1.5,s),r=.72+.28*oo(.7,3,Math.hypot(n,s)),f=c?oo(1.2,.1,Math.abs(s)):0,p=d(-1,-.51,1.15,2),w=.06*d(-.41,-.01,.035,.218),m=e*d(.74,1.16,1.16,1.75),y=.016*e*d(1.42,1.75,1.75,2),u=d(-1,-.42,-.42,0)*r*(.72+.28*e),g=d(-.36,.025,.11,.5)*l,x=d(-.24,.2,.43,.92),b=d(.02,.31,.55,.96)*(1-l),z=d(.48,.86,1,1.42),T=d(1,1.29,1.29,1.91)*(1.1-.24*l)*r*e,A=d(1.13,1.49,1.49,2)*r*e,S=d(.21,.56,.71,1.28),L=d(0,.2,.23,.56),k=-.211*u+.032*g+(.033+.037*l)*L+.11*S+.075*b+.109*z-.16*A+.56*y,M=-.163*u+.217*g+.099*x-.132*b-.017*z-.149*T+y,v=.052*u-.035*g+.06*S+.056*T,_=Math.atan2(k-M,.946),E=-.124*u+w+.043*x+.081*m,P=.236*(k-M)**2+.041*S;return{focus:p,hipY:k,chestY:M,pitch:_,arch:v,hipZ:E+P,chestZ:E-P,gaze:-.245*g+.27*b+.18*z+.073*T+.26*(1-l)*u,headY:M-.054*u-.042*b+.078*T,headZ:E-P+.075*x+.084*b+.043*z,tail:.17-.43*g-.35*x+.42*b+.36*z+.21*T+.5*oo(-2.2,-3.45,s)*d(.17,.51,.99,1.52),curl:.66*u+.39*g-.48*z-.62*T,pad(F,D){const U=D>0?.048:0;if(F){const O=l*oo(.57,.31,a-.88/n),H=d(-.34+U,.04,.34+.16*l,.86+U),te=d(-.2+.4*O,.28+.24*O,.61,.952+U),J=d(-.33+U,-.045,.01+.13*O,.32+.12*O);return{y:(.229+.175*l-.064*f)*H+.043*J,z:(.328+.052*f+D*.032)*te+.05*J,roll:.55*J-.164*te}}const X=1.29+.081*i+U,B=d(.21+U,.57,.74,X);return{y:.225*d(0,.185,.48,X)+.118*B,z:-.25*L+.17*B,roll:.65*L+.31*B}}}}function Kc(t){const{u:o,intensity:s}=t.defense,n=oo(0,.12,o)*oo(.91,.41,o)*(.45+.55*s),a=oo(.47,.025,t.sit+t.lie+t.walk+t.stretch+t.motion.waking+t.crouch),e=oo(0,.22,o)*oo(.98,.48,o)*a,i=oo(.5,.84,s),c=oo(.09,.36,o)*oo(.87,.47,o)*a*i,h=oo(.03,.16,o)*oo(.32,.16,o)*a*i,d=e*(.68+.32*s)*(1-.83*i),l=-.99*c,r=.067*d-.077*h-.045*c,f=-.078*c-.041*h,p=r-.946*Math.sin(l)-.051*d,w=f+.946*(Math.cos(l)-1)-.059*d;return{focus:n,brace:e,fold:.76*n,hipY:r,chestY:p,hipZ:f,chestZ:w,pitch:l,arch:.21*d+.06*c,hipPitch:-.24*d-.59*c,chestPitch:.24*d-1.04*c,headY:p-.113*d+.027*c+.029*n,headZ:w-.046*d-.125*c-.019*n,gaze:.12+.19*c,tail:.94-.74*c,curl:-.76,pad(m,y){if(m)return{y:p*c+(.196+.042*y)*c+.93*c*(1-c),z:w+.355*c+.059*y*c+.059*d+.041*h,roll:.42*c}}}}function Zc(t){const o=t.defense;if(!o.kind)return Kc(t);const{kind:s,side:n,intensity:a,flinch:e,response:i,rear:c}=o,h=Math.max(0,1-t.sit-t.lie),d=e*(.25+.75*a),l=(s==="arch"||s==="warn"?i:0)*h,f=(s==="sniff"?i:0)*(.6+.4*Math.cos(o.u*29)),p=l*(s==="arch"?1:.64),w=o.tuck||0,m=Math.min(0,-w+.061*l+.068*d),y=(c?.054:-.068)*d,u=.064*d+.036*l-.041*f,g=f*(1-2.3*w),x=y-.066*l+.078*g+.44*m;return{focus:0,gaze:0,pitch:0,tail:0,curl:0,sideStep:-n*.043*d*h,hipY:.064*p+.035*d*h,hipZ:y*.67,chestY:u,chestZ:x,arch:.135*p+.064*d*h,hipPitch:-.139*p,chestPitch:.13*p,headY:u+.035*d-.062*f+.036*l,headZ:x-.046*d+.038*g+.56*m}}function Qc({u:t,side:o}){const s=(f,p)=>{const w=Math.min(1,Math.max(0,(t-f)/(p-f)));return w*w*(3-2*w)},n=(f,p,w,m)=>s(f,p)*s(m,w),a=n(0,.12,.12,.24),e=n(.69,.84,.84,1),i=n(.18,.455,.48,.77),c=n(.125,.45,.51,.72),h=n(0,.225,.72,1),d=.19*o*i,l=.196*i-.105*a-.069*e,r=.154*c-.12*a-.086*e;return{focus:h,hipY:l,chestY:r,sideStep:d,arch:.136*h,hipPitch:-.24*i,chestPitch:.27*i,pitch:l-r,headY:r-.049*i,headZ:-.076*h,gaze:.097,fold:.43*h,tail:1.35,curl:-.64,pad(f,p){const w=(f?0:.058)+(p===o?0:.033),m=n(.163+w,.414+w,.454+w,.717+w);return{x:(.173*o+.044*p)*m,y:(f?.24:.266)*m,z:(f?.045:-.05)*m,roll:(f?.42:.22)*m}}}}function Jc(t,o){const{hub:s}=o.meet.press;if(!s)return;const n=o.scale,a=Math.cos(o.heading),e=Math.sin(o.heading),i=s.x/n-o.pos.x,c=s.z/n-o.pos.z,h=i*a-c*e,d=s.y/n-.727,l=i*e+c*a,r=.018/n,f=.545/n,p=f+.044+r;for(let w=0;w<t.length;w+=3){if(t[w+1]<-.411||t[w+1]>.31||t[w]*h<=0)continue;const m=t[w]-h,y=t[w+1]-d,u=t[w+2]-l,g=m*m+y*y+u*u;if(g>=p*p)continue;const x=f+.013+.029*Math.min(1,Math.max(0,.33-2.8*t[w+2])),b=x+r;if(g>=b*b)continue;const z=Math.sqrt(g),T=(x+r*r/(r+b-z)-z)/z;t[w]+=m*T,t[w+1]+=y*T,t[w+2]+=u*T}}const{sin:qs,PI:Vs,min:Hi,max:e0}=Math;function Vo(t,o,s){const n=Hi(1,e0(0,(s-t)/(o-t)));return n*n*(3-2*n)}function t0(t,o){const s=t*o,n=Math.floor(s),a=s-n,e=Vo(.01,.31,a)*Vo(.55,.35,a),i=Vo(.44,.55,a)*Vo(.93,.73,a),c=Vo(.54,.83,a);return{i:n,lift:e,press:i,pull:c,t:a,progress:Hi(1,(n+c)/o)}}function o0(t){const{stage:o,u:s,strokes:n,side:a}=t.litter,e=(S,L,k,M)=>Vo(S,L,s)*Vo(M,k,s),i=o==="sniff"?e(0,.31,.76,1):0,c=o==="dig"||o==="cover",{i:h,lift:d,press:l,pull:r,t:f}=t0(s,n),p=c?e(0,.11,.87,1):0,w=a*(h%2?-1:1),m=o==="squat"?e(0,.24,.78,1):0,y=o==="squat"?e(.28,.48,.54,.69):0,u=o==="shake"?e(.02,.27,.69,.98):0,g=i*qs(s*Vs*6),x=p*(.084*d-.058*r*Vo(1,.83,f)),b=.021*i+.049*p-.275*m-.02*y,z=-.343*i-.214*p-.05*l*p-.081*m-.027*u,T=Math.atan2(b-z,.946);return{focus:i+p+m+u,hipY:b,chestY:z,pitch:T,hipPitch:T-.183*m,chestPitch:T+.13*m,arch:.119*m+.031*y+.038*i+.064*p,hipZ:.105*m+.36*x,chestZ:.043*i+.071*p+x-.014*m,headY:z-.389*i-.032*g-.177*p+.065*m-.029*y,headZ:.038*i+.066*p+.75*x-.05*m,gaze:.16+.83*i+.42*p+.056*g+.068*l*p-.14*m,tail:.63+.72*m+.17*y+.16*p+.65*u,curl:.14-.91*m+.18*y+.44*i-.94*u+.13*p*qs(f*2*Vs),fold:.22*y+.11*p,pad(S,L){if(!S)return{y:0,z:(.156-.038*L)*m};if(o==="shake"&&L===a){const v=qs(Vs*s*8);return{y:u*(.159+.033*v),z:u*(.093+.066*v),roll:u*(.3-.42*v)}}if(!c||L!==w)return;const k=Vo(.1,.43,f)-r,M=r*Vo(1,.84,f);return{y:.198*d-.028*l+.049*M,z:.318*k-.132*M,roll:.62*d-.19*k+.37*M}}}}const{min:Bn,max:So,sqrt:ms,sin:Ts,cos:Wn,abs:Kn}=Math,jn=2.53;function n0(t,o,s,n){const a=t.brain.s,e=a.pos,i=t.visit?.seat,c=t.visit?.jump?.from,h=[Wn(a.heading),Ts(a.heading)];for(const l of n){if(l.x0-e.x>jn||e.x-l.x1>jn||l.z0-e.z>jn||e.z-l.z1>jn)continue;const r=i?.o===l?i:c?.o===l?c:null,f=(r&&(a.leap||a.elevation)?r.y:l.height??20)-(a.elevation||0);f>.08&&h.push(l.x0-e.x,l.z0-e.z,l.x1-e.x,l.z1-e.z,f,0)}function d(l,r,f){const p=l.x-e.x,w=l.z-e.z;p*p+w*w<(jn+r)**2&&h.push(p,w,p,w,f,r)}a.elevation||(d(s,.54,1.35),s.cleaner&&i?.kind!=="cleaner"&&d(s.cleaner,.69,.32));for(const l of o){if(l===t||Kn(l.brain.s.elevation-a.elevation)>1.55)continue;const{pos:r,heading:f}=l.brain.s;if(Kn(r.x-e.x)>3.73||Kn(r.z-e.z)>3.73)continue;const p=.4*Ts(f),w=.4*Wn(f);d({x:r.x-p,z:r.z-w},.42,1.24),d({x:r.x+p,z:r.z+w},.43,1.44)}return h.length>2?h:null}function s0(t,o,s,n){const a=t.tailBounds,e=a[0],i=a[1],c=e*o.x+i*o.z,h=e*o.z-i*o.x;let d=e*s.x+i*s.z,l=e*s.z-i*s.x,r=!1;for(let f=2;f<a.length;f+=6){const p=o.y+.727-a[f+4]-.085;if(p>.31)continue;const w=c-Bn(a[f+2],So(a[f],c)),m=h-Bn(a[f+3],So(a[f+1],h)),y=a[f+5]+.098,u=w*w+m*m;if(u>=(y+.31)**2||u<1e-10)continue;const g=ms(u),x=w/g,b=m/g,z=So(0,g-y,p),T=-(d*x+l*b),A=Bn(z/n,ms(z/.31));if(T<=A)continue;const S=l*x-d*b,L=ms(So(0,1-A*A)),k=(T**2-A**2)*(.82-.65*t.sit)**2,M=Bn(L,s.y+(L-s.y)*k/(k+S**2)),v=(S<0?-1:1)*ms(So(0,L*L-M*M));d=-x*A-b*v,l=-b*A+x*v,s.y=M,r=!0}r&&(s.x=d*e-l*i,s.z=l*e+d*i)}const Un=t=>Bn(1,So(0,t));function Wo(t,o,s){const n=Un((s-t)/(o-t));return n*n*(3-2*n)}function r1(t,o,s,n,a){const e=t.brain.s,i=e.time,c=t.mood,h=e.traits;e.tailBounds=n0(t,o,s,n);const d=t.tailBeat??={at:-9,next:0,side:Wn(c.phase)>0?1:-1,strength:0,alert:!1,handled:!1,interest:0,lift:0,low:0,angry:!1},l=e.deckTuck||0,r=(1-Wo(.28,.91,e.sleep))*(1-l),f=e.hunt?.wind||0,p=Wo(1.6,3.5,e.step)*e.walk,w=So(c.tension,.82*c.grudge,t.path?.reason==="retreat"?.74:0,-(e.meet?.tail||0)*2.4),m=e.defense,y=m&&(m.kind==="arch"||m.kind==="warn"),u=m?m.intensity*(m.kind?So((m.rear?.86:.62)*m.flinch,y?m.response:0):1):0,g=So(e.annoy,c.irritation,.85*(e.meet?.fold||0)),x=Wo(.24,.76,w)*(1-.2*h.confidence),b=t.summonedUntil>i||t.visit?.seat?.kind==="rub"||e.meet?.rub,z=So(e.pleasure,.85*e.purr,e.lift,e.rubLift||0),T=Un(So(e.attention,e.motion.inspect,t.gardenUntil>i?1:0))*(.56+.44*h.curiosity),A=So(+!!b,.94*z,Un((e.meet?.tail||0)*1.46)),S=r*A*(1-x)*(1-Wo(.14,.58,g))*(1-p),L=m&&!d.alert,k=!!e.contact&&e.zone==="tail";(L||k&&!d.handled&&i>d.at+.63||g>.24&&(!d.angry||i>=d.next))&&(d.at=i,d.strength=L?.23+.56*m.intensity+.2*(m.rear?1:0):So(k?.72:0,Wo(.08,.8,g)),d.next=i+1.18+1.86*h.patience+.26*Wn(c.phase+i),d.side=L&&m.side?-m.side:-d.side),d.angry=g>.17,d.alert=!!m,d.handled=k;const M=(i-d.at)*(.88+.24*h.activity),v=d.side*r*((y?.65*m.response:0)+d.strength*(Wo(0,.14,M)*Wo(.46,.19,M)-.72*Wo(.2,.46,M)*Wo(.91,.5,M))),_=(F,D,U)=>F+(D-F)*(1-Math.exp(-a*U));d.lift=_(d.lift,S,S>d.lift?6.2:3.7),d.low=_(d.low,x,4.2),d.interest=_(d.interest,T*r,5.2);const E=(e.motion.tip*(.55+.49*h.activity)+(e.strikeSide||0)*(.85*f-.53*(e.hunt?.stroke||0))+(e.meet?.flick||0))*r,P=Un(d.interest+.4*e.alert)*(1-d.low);if(e.tailCue={high:d.lift,low:d.low,lash:v,flick:E,alarm:u,flight:p,carry:.07+.19*h.confidence+.23*P+.07*e.walk,curl:r*Un(.61*Kn(E)+.82*Kn(v)+.37*P+.71*d.lift+.5*f),side:Ts(c.phase)*(.24+.19*h.curiosity)},d.roller){const F=d.roller,D=F.x-e.pos.x,U=F.z-e.pos.z,X=Wn(e.heading)/e.scale,B=Ts(e.heading)/e.scale;e.tailCue.roll={x:X*D-B*U,z:X*U+B*D,vx:X*F.vx-B*F.vz,vz:X*F.vz+B*F.vx},d.roller=null}}const{min:a0,max:i0}=Math;function Yi(t,o){const s=t.attributes.position.count,n=t.attributes.position.array;let a=t.index.array;const e=Array.from(n),i=[];for(let d=0;d<2;d++){let p=function(m,y){const u=m*3,g=y*3;if(!o(e,u,g,d))return 0;const x=a0(m,y)*f+i0(m,y);if(r.has(x))return r.get(x);const b=e.length/3;r.set(x,b),i.push(m,y);for(let z=0;z<3;z++)e.push(.5*(e[u+z]+e[g+z]));return b},w=function(m,y,u,g,x){x?l.push(m,g,u,g,x,u,g,y,x):l.push(m,g,u,g,y,u)};const l=[],r=new Map,f=e.length/3;for(let m=0;m<a.length;m+=3){const y=a[m],u=a[m+1],g=a[m+2],x=p(y,u),b=p(u,g),z=p(g,y);x&&b&&z?l.push(y,x,z,x,u,b,z,b,g,x,b,z):x&&!z?w(y,u,g,x,b):b&&!x?w(u,g,y,b,z):z&&!b?w(g,y,u,z,x):l.push(y,u,g)}a=l}const c=e.length/3;function h(d,l){for(let r=0;r<i.length;r+=2){const f=l*i[r],p=l*i[r+1],w=(s+r/2)*l;for(let m=0;m<l;m++)d[w+m]=.5*(d[f+m]+d[p+m])}}for(const[d,l]of Object.entries(t.attributes)){const r=l.itemSize,f=new Float32Array(c*r);f.set(l.array),h(f,r),t.setAttribute(d,new Rs(f,r))}return t.setIndex(a),d=>{const l=new Uint8Array(c);return l.set(d),h(l,1),l}}const{abs:Jo,exp:r0,min:Gi,max:ia}=Math;function Co(t,o,s){const n=Gi(1,ia(0,(s-t)/(o-t)));return n*n*(3-2*n)}const $i=t=>t-(t>0?.537:-.405);function c0(t,o,s,n){const a=.5*(t[o+1]+t[s+1]);if(a>-.584||$i(.5*(t[o+2]+t[s+2]))<.022||Jo(t[o]-t[s])<.004&&Jo(t[o+1]-t[s+1])<.009&&Jo(t[o+2]-t[s+2])<.009)return!1;if(n){const e=Jo(.5*(t[o]+t[s]));if(a<-.707||Jo(e-(t[o+2]>0?.136:.145))>.054||Jo(t[o]-t[s])<.0048)return!1}return!0}function l0(t){const o=Yi(t,c0),{position:s,normal:n}=t.attributes,a=[[],[],[],[]];for(let c=0;c<s.count;c++){const h=s.getX(c),d=s.getY(c),l=s.getZ(c),r=$i(l),f=l>0,p=Math.sign(h),w=Co(.009,.072,r)*Co(-.581,-.644,d);if(!w)continue;const m=Co(.028,.094,r),y=(Jo(h)-(f?.136:.145)+.0025*m)/(.0285+.009*m),u=y-Gi(1,ia(-1,Math.round(y))),g=r0(-36*u*u),x=(1-g)*Co(2.06,1.53,Jo(y)),b=Co(1.51,.68,Jo(y+.09)),z=.9-.12*y,T=Co(-.661,-.617,d)*Co(.102,.06,r),A=Co(-.69,-.628,d),S=Co(-.672,-.709,d),L={i:c,weight:w,crease:g,dome:x,top:A,bias:z,x:p*(y-.096*Math.sin(2*Math.PI*y)),y:(.003*x*z-.007*g-.009*m)*A+.003*S*g+.003*x*T,z:(.005*x*z+.011*b-.006*g)*(.34+.66*m),tilt:-p*u*g*4.4,curl:(.72+b*.28)*m,roll:m*(.5*b-.21*y)};a[(h>0?2:0)+(f?0:1)].push(L)}function e(c){const h=o(c);for(const d of a)for(const l of d)h[l.i]*=1-.47*l.crease*l.weight;return h}function i(c,h,d,l){const r=s.array,f=n.array;for(let p=0;p<4;p++){const w=h[p],m=w.foot,y=m.m.elements,u=Co(.067,.002,m.pos.y-m.p.y),g=c.motion.paws[p].extend*u,x=u*(1-u)*4,b=u*(w.fore?1-c.lie*.51:1-.58*(c.sit+c.lie)),z=w.fore?c.motion.seatLoad*w.side*c.sit*u:0,T=.0022*b+.008*g-.004*(1-u)+.0024*z,A=w.fore?c.lie*Co(-.17,-.62,w.side*y[8])*(1-c.sleep):0,S=.38*A*w.side,L=Math.cos(S)-1,k=Math.sin(S),{reach:M,press:v,curl:_}=w.knead;for(const E of a[p]){const P=E.i,F=P*3,D=P*4,U=E.weight,X=A*E.top*(.018*E.dome-.004*E.crease),B=U*E.x*(T+.003*A+.008*M+.004*v-.004*_),N=U*(E.y+X-.011*(1-u)*E.curl-.006*b-.0021*z+.002*g*E.dome-.013*x*E.roll+(.013*M-.018*_)*E.curl-.006*v),O=U*(E.z-.008*(1-u)*E.curl+.005*g*E.dome+(.019*M+.009*v-.026*_)*E.curl*E.bias),H=r[F]-m.pos.x,te=r[F+2]-m.pos.z;d[D]=r[F]+=y[0]*B+y[4]*N+y[8]*O+U*(L*H+k*te),d[D+1]=r[F+1]=ia(-.714,r[F+1]+y[1]*B+y[5]*N+y[9]*O),d[D+2]=r[F+2]+=y[2]*B+y[6]*N+y[10]*O+U*(L*te-k*H);const J=E.tilt*U,ie=f[F]+y[0]*J+U*(L*f[F]+k*f[F+2]),ne=f[F+1]+y[1]*J,oe=f[F+2]+y[2]*J+U*(L*f[F+2]-k*f[F]),ee=1/Math.sqrt(ie*ie+ne*ne+oe*oe+1e-14);d[D+l]=f[F]=ie*ee,d[D+l+1]=f[F+1]=ne*ee,d[D+l+2]=f[F+2]=oe*ee}}}return{toeOcclusion:e,articulate:i}}const{abs:Ht,exp:h0,max:f0,min:d0,sign:u0}=Math;function Y(t,o,s){const n=f0(0,d0(1,(s-t)/(o-t)));return n*n*(3-2*n)}const K=(t,o)=>h0(-((t/o)**2));function p0(t,o,s){const n=Ht(t),a=K(n-.018,.013)*K(o-.39,.01),e=.378+.009*Y(.004,.022,n),i=K(o-e,.009)*K(n,.033),c=K(o-.387-.23*n,.0064)*K(n-.02,.018),h=o-.379-.496*(n-.014)+.003*K(n-.014,.003),d=K(n-.015,.0063)*K(o-.38,.0054),l=K(h,.0019)*Y(.009,.014,n)*Y(.032,.021,n),r=K(n,.0019+.001*Y(.35,.396,o))*K(o-.364,.028),f=K(o-.413,.019)*K(t,.041),p=K(o-.382,.013)*K(n,.014),w=K(o-.371,.007)*K(n-.014,.007),m=.976-.018*(t/.032)**2+.0042*i+.0032*c+.0013*a-.0026*r+.0059*p-.0041*w,y=Y(.037,.025,n)*Y(.352,.374,o)*Y(.417,.397,o);return s+(m-s)*y-.0075*f-.007*d-.0039*l}function m0(t){for(let o=0;o<t.count;o++){const s=t.getX(o),n=t.getY(o),a=t.getZ(o);if(n<.22||a<.42)continue;const e=Ht(s),i=u0(s),c=Y(.076,.18,e)*Y(.488,.71,a),h=K(n-.414+.21*(a-.795),.057),d=K(n-.503,.071)*K(a-.761,.126),l=K(n-.364,.068)*K(a-.728,.103),r=K(n-.328,.046)*K(a-.708,.103),f=K(n-.544,.043)*K(a-.715,.094),p=c*(.014*h+.016*d+.015*l-.003*r+.001*f),w=K(e-.075,.074)*K(n-.522-.045*e,.034)*Y(.704,.84,a),m=K(e,.041)*K(n-.481,.047)*Y(.787,.854,a),y=K(e,.029)*K(n-.441,.031)*Y(.814,.917,a),u=K(e-.052,.033)*K(n-.366,.029)*Y(.86,.923,a),g=K(n-.401+.19*(e-.082),.017)*K(e-.093,.045)*Y(.784,.881,a),x=K(n-.31,.032)*Y(.108,.034,e)*Y(.79,.91,a),b=K(n-.333+.117*e,.008)*K(e-.045,.047)*Y(.86,.916,a),z=Y(.572,.726,n)*Y(.084,.148,e),T=K(e-.199,.038)*Y(.633,.712,n),A=K(a-.755,.083)*K(n-.58,.084)*Y(.13,.18,e),S=K(e-.087,.035)*K(n-.366,.042)*Y(.784,.875,a),L=K(n-.327,.08)*K(a-.763,.116)*Y(.082,.193,e);let k=s+i*(.009*S-.006*L-.004*c*h+p+.003*w+(-.002+.002*i)*z-.003*A),M=n+.002*L+.004*c*h+.003*w+.006*u+.005*x+(-.008+.003*i)*z+.002*T,v=a+.004*w-.006*m-.008*y+.001*u-.006*g-.005*x-.0021*b;if(v+=.012*S-.006*u+.0028*x+.011*c*h*Y(.671,.817,a)+.011*z,M>.506&&e>.083){const et=Y(.518,.624,M)*Y(.087,.155,e),Ut=M-.592+.47*(e-.209)-.003*i,qt=K(e-.214-.07*(M-.616),.014),Re=K(e-.188-.21*(M-.625),.039),We=K(Ut,.0057)-.62*K(Ut+.009,.0054),ct=Y(.647,.693,v)*Y(.82,.741,v),kt=K(M-.581,.038)*Y(.17,.209,e),Pt=e-.148-.54*(M-.599),Xt=K(Pt+.009,.013)*K(v-.747,.04);k+=i*(et*(.16*(e-.196)+.006*qt-.006*Xt)-.004*kt*We),v+=ct*Y(.516,.565,M)*(.007*We*qt-.011*Re*K(M-.595,.036)+.007*Xt+.0028*qt+.004*K(Pt-.025,.006)*K(M-.65,.037)),M+=.005*et-.009*kt+.002*i*qt*et}const _=Y(.105,.193,e)*Y(.53,.702,a)*Y(.894,.815,a);k+=i*_*(-.012*K(n-.432,.054)+.003*K(n-.365,.048)),v-=.006*K(n-.431,.034)*K(e-.166,.047)*Y(.748,.814,a);const E=Y(.356,.293,n)*Y(.783,.875,a);if(v-=.011*E,M+=.005*E,v-=.005*K(n-.553,.068)*Y(.149,.051,e)*Y(.744,.856,a),a>.914&&e<.066&&n>.32&&n<.44&&(v=p0(k,M,v)),n<.445&&a>.766){const et=Math.hypot(k*1.09,v-.789),Ut=.157+.016*K(n-.367,.033)-.019*K(n-.321,.021),Re=1+.85*(Y(.033,.081,e)*Y(.144,.102,e)*Y(.79,.881,a)*Y(.327,.351,n)*Y(.424,.373,n))*(Ut/et-1);k*=Re,v=.789+(v-.789)*Re;const We=jo(e),ct=K(M-We,.005)*Y(.086,.049,e)*Y(.872,.925,a),kt=K(k,.004)*K(M-.355,.017)*Y(.909,.947,a);v-=.003*ct+.0027*kt,v+=.002*K(e-.026,.021)*K(M-.348,.012)*Y(.907,.944,a),M+=.0028*K(M-.319,.018)*Y(.099,.031,e)*Y(.841,.914,a)}const P=Y(.813,.944,v),F=P*Y(.052,.024,e)*Y(.348,.384,M)*Y(.451,.413,M),D=K(M-.316,.03)*Y(.108,.031,e)*Y(.783,.907,v),U=K(M-.36,.041)*K(e-.061,.032)*Y(.806,.894,v);v+=.011*D-P*(.004+.009*Y(.331,.377,M))+.004*U,k=k*(1-.099*F)+i*.004*U;const X=K(M-.273,.055)*Y(.581,.708,v)*Y(.911,.81,v),B=Y(.751,.848,v)*Y(.12,.05,e)*K(M-.299,.025);M-=.001*X+.005*B,v+=.006*B+.004*X,k+=.007*i*X*Y(.038,.139,e);const N=Y(.062,.168,e)*Y(.573,.748,a)*K(n-.356,.072);k-=i*.003*N,v-=.004*N*Y(.68,.824,a);const O=K(e-.033,.026)*K(n-.366,.026)*Y(.886,.932,a);if(v+=.002*O,M+=.006*K(M-.336,.026)*K(e-.073,.046)*Y(.831,.921,v),v>.733&&M>.304&&M<.45){const et=Math.atan2(Ht(k),v-.762),Ut=Y(.315,.536,et)*Y(1.59,1.235,et)*Y(.304,.344,M)*Y(.45,.4,M)*Y(.737,.824,v),qt=Y(.245,1.17,et),Re=K(M-.368,.038),We=.16+.022*Re-.011*Y(.35,.321,M),ct=.15+.042*Y(.326,.466,M),kt=We*(1-qt)+ct*qt+.002*K(et-.61,.23)*Re,Pt=Math.hypot(k,v-.762),Xt=.955*Ut*(kt/Pt-1);k+=Xt*k,v+=Xt*(v-.762)}const H=Y(.024,.087,e)*Y(.174,.118,e)*K(M-.324,.035)*Y(.745,.873,v);M-=.005*H,v+=.006*H;const te=Y(.792,.966,v)*Y(.122,.045,e);v+=te*(.005*K(M-.305,.032)-.0038*K(M-.396,.038)),M-=.0036*K(M-.389,.038)*te,k+=i*(.006*K(M-.369,.043)*K(v-.791,.058)-.004*K(M-.495,.06)*K(v-.747,.081))*Y(.088,.176,e),v+=.0055*K(M-.377,.053)*K(e-.125,.041)*Y(.744,.831,v);const J=Y(.672,.746,M)*Y(.12,.183,e),ie=.221+.11*(M-.715);k+=i*(.303*(ie-Ht(k))-.003)*J,M+=J*(.006-.003*i+.006*K(e-.215,.024)),v-=J*(.006+.28*(v-.75));const ne=Y(.21,.266,n)*Y(.353,.29,M)*Y(.634,.801,v)*Y(.923,.844,v),oe=K(M-.269-.15*e,.04)*ne;v-=.012*oe,k-=.008*i*oe*Y(.017,.144,e);const ee=K(M-.311,.032)*Y(.795,.881,v)*Y(.139,.054,e);M-=.0035*ee,v+=.0024*ee,k+=i*.005*ee*Y(.023,.067,e);const I=K(e-.048,.036)*K(M-.36,.026)*Y(.85,.928,v),j=K(e-.09,.04)*K(M-.381,.03)*Y(.82,.905,v);v+=.0078*I-.0086*j,M+=.0026*I,k+=i*.003*I;const q=K(M-.405,.051)*Y(.087,.184,e)*Y(.625,.796,v);k+=i*.004*q;const $=Y(.789,.855,v)*Y(.411,.457,M)*Y(.599,.548,M),he=.887-.37*(M-.48)+.005*K(M-.463,.03)+.009*K(M-.545,.034)-.009*(e/.071)**2;v+=(he-v)*$*Y(.065,.021,e)*.78;const de=Y(.127,.188,e)*Y(.533,.654,v)*Y(.831,.69,v),ue=K(M-.327+.15*(v-.728),.034);k+=i*de*(.005*K(M-.39,.05)-.009*ue);const fe=Y(.215,.284,n)*Y(.357,.302,n)*Y(.658,.797,v)*Y(.92,.843,v);M-=.0038*fe,v-=.003*fe*K(M-.263,.033);const pe=Y(.893,.954,v)*K(M-.387,.019)*K(k,.035);if(v+=.0135*pe,v-=.0031*K(M-.358,.013)*Y(.887,.947,v)*Y(.085,.02,e),M>.513&&e>.095){const et=Ht(k),Ut=M-.615,qt=Y(.562,.605,v)*Y(.83,.747,v)*Y(.513,.572,M)*Y(.735,.698,M),Re=qt*Y(.109,.156,et)*Y(.245,.224,et),We=.217+.124*Ut+.005*K(Ut+.011,.009),ct=M-.594+.54*(et-.193)-.002*i-.002*Math.sin(76*et),kt=K(ct,.0064)*Y(.143,.188,et),Pt=K(ct+.011,.0045)*Y(.169,.197,et),Xt=et-.167-.302*Ut+.006*Math.sin(71*Ut+1.5*i),gn=K(Xt,.0067)*Y(.58,.627,M)*Y(.68,.639,M),Vt=K(Xt-.66*(M-.623),.0057)*K(M-.646,.029),$o=K(et-.186-.15*Ut,.027)*K(M-.581,.016);v+=Re*(.0091*kt-.0042*Pt-.0068*$o+.0058*gn+.0039*Vt),v+=qt*Y(.178,.214,et)*(.008*K(et-We,.0068)-.004*K(et-We+.009,.006)),k+=i*qt*Y(.115,.202,et)*(.005*Y(.638,.71,M)-.004*K(ct+.009,.011))}if(v>.784&&M>.291&&M<.441){const et=Math.atan2(Ht(k),v-.767),Ut=Y(.039,.42,et)*Y(1.28,.71,et),qt=Y(.797,.878,v)*Y(.291,.32,M)*Y(.441,.399,M),Re=M-.362+.004*Math.sin(et*6.5),We=Math.hypot((et-.244)/.488,Re/.034),ct=.0028*K(We,1.06)-.0022*K(We-1.12,.45),kt=.0017*K(M-.338-.019*Y(.46,.76,et),.008),Pt=(ct-kt)*qt*Ut;k+=i*Math.sin(et)*Pt,v+=Math.cos(et)*Pt}const se=Y(.107,.185,e)*Y(.533,.703,v)*Y(.91,.836,v),C=K(M-.368+.115*(v-.729),.082),ae=K(M-.502,.058);k+=i*se*(.008*ae-.003*C),M+=.0037*C*se;const G=Y(.603,.718,v)*Y(.904,.829,v)*Y(.148,.066,e);M+=.0058*G*Y(.539,.607,M)*K(k,.068),v+=.0045*Y(.815,.888,v)*K(M-.448,.03)*K(e-.026,.034);const Z=Y(.528,.636,M)*Y(.07,.149,e)*Y(.53,.644,v),Q=Y(.63,.708,M),me=K(M-.665,.052),ye=K(M-.602,.038),re=Ht(k)-.183-.255*(M-.61),le=K(re,.037)*K(M-.619+.19*re,.044),ve=K(re-.048,.014),ke=K(re+.034,.013)*K(M-.638,.051),Ie=K(M-.606+.49*re-.004*i,.008)*K(re-.005,.035),Pe=Y(.541,.618,M)*Y(.598,.661,v),Me=(.0049-.002*i)*Q+.0097*me*Math.tanh((e-.192)/.044);k+=i*Z*(Me-.004*ye-.0027*ve+.0042*ke),v+=Z*(.003*Q-.009*me*Y(.192,.238,e))+Pe*(.008*ke+.011*ve-.021*le+.009*Ie),M+=Z*(.002*Q+.0048*me*Y(.166,.213,e)-.0042*ye),M-=Z*(.003+.005*i)*Q;const Ge=Y(.617,.701,M)*Y(.206,.146,e);M+=.014*Ge*Z,k-=i*.008*Z*Q*Y(.192,.251,e),M+=.006*Y(.511,.614,M)*K(e-.092,.054)*K(v-.692,.083);const Le=Ht(k),ge=Y(.83,.923,v),ce=M-jo(Le),ze=K(ce-.023,.021)*Y(-.001,.009,ce)*Y(.394,.375,M),Ee=.0024*K(Le-.041,.036)-.0053*K(Le,.017)-.0034*K(Le-.08,.035),Oe=Y(.001,-.024,ce)*Y(.254,.305,M)*Y(.12,.035,Le);v+=ge*(ze*Ee-.0081*Oe),k+=i*ge*ze*(.0028*K(Le-.037,.016)-.0031*K(Le-.089,.018)),M+=ge*ze*.0058*K(Le-.075,.021);const Be=Y(.687,.787,v)*Y(.952,.876,v)*K(Le-.135,.058);k+=i*.0098*Be*K(M-.342,.054),v+=.009*Be*K(M-.375,.069),v+=ge*K(Le,.034)*(.0048*K(M-.372,.012)-.0053*K(M-.403,.015));const lt=K(M-.554+.063*(Le-.071),.059)*Y(.671,.811,v);v+=lt*(.0042*K(Le-.077,.064)-.001*K(Le,.037)),v+=Y(.753,.878,v)*Y(.065,.02,Le)*(.0092*K(M-.481,.04)+.0043*K(M-.423,.022));const Xe=Y(.718,.829,v)*Y(.983,.913,v)*Y(.143,.052,Le);M-=.004*Xe*K(M-.294,.041),v+=.006*K(M-.313,.042)*Y(.763,.909,v)*Y(.117,.048,Le);const je=Y(.056,.129,Le)*Y(.578,.736,v),Ue=K(M-.339+.072*(v-.764),.052);M-=.009*Ue*je,v+=.009*Ue*je*Y(.65,.782,v)*Y(.934,.83,v);const dt=Y(.215,.289,M)*Y(.369,.317,M)*Y(.658,.808,v);M+=dt*(.002+.0015*K(Le,.089)),v+=dt*(.0025*K(v-.823,.048)-.0041*Y(.85,.921,v));const ut=Y(.014,.053,Le)*Y(.124,.065,Le)*Y(.818,.913,v),He=K(M-.357-.075*Le,.028)*ut;k+=i*.005*He,v-=.0067*He,v-=.0046*K(M-.354,.024)*Y(.896,.943,v)*Y(.012,.033,Le);const Ve=M-.304-.139*Le,Lt=Y(.7,.826,v)*Y(.921,.847,v)*Y(.214,.271,M),vt=Y(.331,.305,M)*Y(.146,.042,Le),Nt=K(v-.916,.043)*K(M-.307,.024);M+=Lt*(.011*K(Ve+.028,.052)+.005*K(Ve-.006,.041)),v-=Lt*.012*K(Ve+.046,.067),M-=vt*Nt*.0039,v+=vt*Nt*.0031,k-=i*Y(.09,.187,Le)*K(v-.768,.099)*K(M-.354,.058)*.011;const tt=Y(.124,.207,Le)*K(v-.682,.074),bt=M+.28*(Le-.189)+.002*i;k-=i*tt*(.023*K(bt-.513,.057)+.004*K(bt-.55,.049)),k+=i*tt*.003*K(bt-.576,.018);const Je=Y(.112,.17,Le)*Y(.612,.682,v)*Y(.812,.708,v);v+=Je*(.024*K(bt-.538,.047)+.011*K(Le-.158,.037)*K(bt-.57,.035));const it=Y(.128,.193,Le)*Y(.59,.689,v)*Y(.796,.717,v);v+=it*(.012*K(bt-.558,.022)-.014*K(bt-.59,.025)),M-=.009*it*K(bt-.558,.065)*Y(.157,.217,Le);const wt=Y(.569,.757,M)*Y(.112,.215,Le);if(k-=i*.012*wt,M+=.009*wt,v>.907&&M>.322&&M<.435){const et=Ht(k)*1.106,Ut=Y(.91,.953,v)*Y(.423,.405,M)*Y(.347,.364,M),qt=M-.3794-.32*(et-.014)+36e-5*i,Re=K(et-.015,.0053)*K(qt,.00385),We=K(et-.019,.0103),ct=K(qt-.005,.0037)-.52*K(qt,.00175);v+=Ut*(.0029*We*ct-.0056*Re+.0019*K(qt+.0047,.0026)*K(et-.013,.0065)),v-=Ut*.0011*K(et,.0017)*K(M-.376,.014);const kt=M-jo(Ht(k)),Pt=Y(.9,.928,v)*Y(.078,.03,et)*Y(.36,.35,M);v+=Pt*(.0018*K(kt-.006,.0048)-.0019*K(kt,.003))}const _e=Y(.089,.19,Ht(k))*Y(.513,.693,v),ot=K(M-.379+.077*(v-.738),.069);k-=i*_e*(.014*ot+.003*K(M-.457,.04)),M+=_e*.006*K(M-.338,.046);const Yt=Y(.78,.904,v)*Y(.031,.062,Ht(k)),mt=M-.365+.083*(Ht(k)-.065);v+=Yt*(.0023*K(mt,.03)*K(Ht(k)-.062,.04)-.0024*K(mt-.038,.019)*K(Ht(k)-.081,.044)),M-=.0045*Y(.328,.298,M)*Y(.782,.903,v)*Y(.1,.056,Ht(k));const Ke=Ht(k),Ot=v-.734,_t=Math.atan2(Ke,Ot),pt=Y(.366,.421,M),At=Y(.39,.879,_t)*Y(2.71,1.94,_t),ht=Y(.302,.352,M)*Y(.457+.048*At,.398+.029*At,M)*Y(.049,.125,Ke)*Y(.561,.674,v),xo=.192+.0032*pt-.051*Y(.419,.29,M)+.0052*K(M-.367,.036)*Y(.456,.421,M),ao=.197-.029*pt-.027*Y(.363,.297,M),De=Math.hypot(Ke/xo,Ot/ao),nt=.85*ht*(1/Math.max(.5,De)-1);k*=1+nt,v+=Ot*nt;const Po=M-.401-.28*(Ke-.115)-.007*i,vo=1-Y(.398,.435,M)*Y(.182,.146,Ke),Do=Y(.013,.099,Ke)*Y(.224,.182,Ke)*Y(.61,.78,v)*vo,lo=K(Po,.029),bo=K(Po+.051,.032),$e=K(Po+.093,.049),Ze=Y(.05,.189,Ke);k+=i*Do*Ze*(.0046*lo-.0039*bo-.003*$e),v+=Do*(.005*lo-.004*bo-.002*$e)*(1-.73*Ze);const Ne=Y(.105,.171,Ke)*Y(.604,.721,v)*Y(.838,.784,v),rt=M-.414+.133*(v-.774);k+=i*Ne*(.0071*K(rt,.052)-.005*K(rt-.082,.049));const Ft=Y(.815,.892,v)*Y(.411,.436,M)*Y(.547,.493,M);v+=Ft*.0078*K(Ke,.023)*Y(.029,.014,Ke);const xt=Y(.541,.649,M)*Y(.083,.156,Ht(k)),ft=Y(.671,.736,M)*Y(.105,.173,Ke),Bt=Ht(k)-.179-.36*(M-.619),St=M-.586+.24*Bt-.003*i,ko=K(Bt,.029)*K(St-.004,.024),Mo=K(Bt-.049,.018),go=K(St,.0063)*Mo,It=K(St+.0094,.0084)*Mo,hn=Y(.517,.554,M)*Y(.569,.674,v),Ro=xt*(.134+.019*i);k+=i*(Ro*(.689-v)+.014*xt-.074*ft*(Ke-.209)+hn*(.008*It-.007*go)),v+=Ro*Bt+hn*(.017*It-.012*go-.012*ko),M+=xt*(.006+.001*i)-.016*ft*Y(.219,.135,Ke)+.003*It;const Is=K(Ht(k)-.122,.056);M-=Y(.601,.682,M)*Y(.06,.119,Ht(k))*(.006+.024*Is),k+=i*.01*ft,t.setXYZ(o,k,M,v)}}function g0(t){return Yi(t,(o,s,n)=>{const a=(o[s+1]+o[n+1])*.5;if(a<.28||a>.425&&a<.538)return!1;const e=Math.abs(o[s]+o[n])*.5,i=(o[s+2]+o[n+2])*.5,c=a>.538&&e>.104&&i>.6,h=a<.425&&e<.104&&i>.867;return(c||h)&&Math.hypot(o[s]-o[n],o[s+1]-o[n+1],o[s+2]-o[n+2])>(c?.0048:e<.047?.0014:.003)})}function y0(t,o){const{position:s,normal:n,bindPoint:a}=t.attributes,e=a.array,i=s.count,c=t.index.array,h=new Int32Array(i),d=new Map,l=new Set,r=[],f=[];for(let I=0;I<i;I++){const j=I*3;if(t.attributes.coatSite.getX(I)<0){h[I]=j;continue}const q=Math.round(e[j]*1e5)+","+Math.round(e[j+1]*1e5)+","+Math.round(e[j+2]*1e5);d.has(q)||d.set(q,j),h[I]=d.get(q)}const p=Int32Array.from(c,I=>h[I]);for(let I=0;I<p.length;I++){const j=p[I],q=p[I%3===2?I-2:I+1],$=Math.min(j,q)*i*3+Math.max(j,q);if(l.has($)||j===q)continue;l.add($);const W=Math.hypot(e[j]-e[q],e[j+1]-e[q+1],e[j+2]-e[q+2]);r.push(j,q),f.push(W*1.27+6e-4)}const w=new Int32Array(r),m=new Float32Array(f),y=new Float32Array(i*3),u=new Float32Array(i*3);for(let I=0;I<m.length;I++){const j=(m[I]-6e-4)/1.27;y[w[2*I]]+=j,y[w[2*I+1]]+=j}function g(I){u.fill(0);for(let j=0;j<w.length;j+=2){const q=w[j],$=w[j+1],W=I[q]-I[$],he=I[q+1]-I[$+1],de=I[q+2]-I[$+2],ue=Math.sqrt(W*W+he*he+de*de);u[q]+=ue,u[$]+=ue}}function x(){T.fill(0);for(let I=0;I<w.length;I+=2){const j=w[I],q=w[I+1];T[j]+=u[q],T[q]+=u[j]}}function b(I){g(I);for(let j=0;j<v.length;j++){const q=v[j];u[q]=k(.037,.285,1-u[q]/Math.max(.001,y[q]))}x();for(let j=0;j<v.length;j++){const q=v[j];u[q]=.4*u[q]+.6*T[q]/Math.max(1,A[q])}}const z=new Float32Array(i*3),T=new Float32Array(i*3),A=new Float32Array(i*3),S=new Float32Array(i),L=new Float32Array(i);for(const I of w)A[I]++;function k(I,j,q){const $=Math.max(0,Math.min(1,(q-I)/(j-I)));return $*$*(3-2*$)}for(let I=0;I<i;I++){const j=Math.abs(e[3*I]),q=e[3*I+1],$=e[3*I+2],W=k(-.19,-.53,q),he=k(.52,.74,$)*k(.13,.32,q),de=k(-.485,-.566,$-.042*k(.005,.142,q))*k(.118,.07,j),ue=k(.904,.77,$)*k(.55,.43,q)*k(.118,.184,j),fe=k(.02,.5,$)*k(-.41,.01,q),pe=k(-.53,-.26,$)*k(.48,.07,$),se=k(-.29,-.01,$)*k(.37,.09,$),C=(.024+.021*pe-.019*se-.012*fe)*(1-W)+.005*W,ae=k(-.343,-.463,$)*k(-.52,-.486,$)*k(-.292,-.104,q)*k(.176,.071,q),G=Math.exp(-(((j-.113)/.097)**2+((q+.021)/.156)**2)),Z=Math.exp(-((j/.043)**2));S[I]=ae*(.033*G-.02*Z)+((C*(1-he)+.007*ue*he)*(1-de)+.004*de)*k(-.719,-.64,q),L[I]=.91*k(.236,.111,q)*k(-.156,-.022,q)*k(-.556,-.516,$)*k(-.399,-.483,$)*k(.171,.091,j)*k(.001,.045,e[3*I]),S[I]*=1-k(.472,.558,q)*k(.51,.651,$)}const M=[];for(let I=0;I<i;I++)h[I]===3*I&&M.push(I*3);const v=new Int32Array(M);function _(){for(let I=0;I<3;I++){T.fill(0);for(let j=0;j<w.length;j+=2){const q=w[j],$=w[j+1];T[q]+=z[$],T[q+1]+=z[$+1],T[q+2]+=z[$+2],T[$]+=z[q],T[$+1]+=z[q+1],T[$+2]+=z[q+2]}for(let j=0;j<v.length;j++){const q=v[j],$=A[q]*.68,W=T[q]+$*z[q],he=T[q+1]+$*z[q+1],de=T[q+2]+$*z[q+2],ue=1/Math.sqrt(W*W+he*he+de*de+1e-20);z[q]=W*ue,z[q+1]=he*ue,z[q+2]=de*ue}}}const E=[],P=new Map;for(const I of v){const j=e[I+1],q=e[I+2];if(j<-.707||j>.506||q<-.738||q>.771)continue;const $=k(-.63,-.543,j)*k(.24,.086,j),W=$*k(.122,.325,q)*k(.716,.632,q),he=k(.103,.184,Math.abs(e[I]))*k(-.279,-.103,j)*k(.26,.132,j)*k(-.182,-.012,q)*k(.431,.254,q),de=$*k(.073,-.094,q)*k(-.536,-.44,q)+.106*k(-.738,-.642,q)*k(-.493,-.57,q),ue=k(.156,.264,j)*k(.506,.417,j)*k(.191,.39,q)*k(.693,.589,q),fe=k(-.063,.028,j)*k(.284,.174,j)*k(.427,.597,q)*k(.771,.709,q),pe=$*k(-.557,-.425,q)*k(.718,.624,q)*k(-.521,-.347,j),se=k(-.483,-.61,j)*k(-.707,-.657,j)*(q>.09?k(.54,.473,q):k(-.401,-.472,q));if(W+de+ue+fe+pe+se+he>0){const C=[];P.set(I,C);const ae=W*k(-.074,-.184,j)*k(-.392,-.254,j)*k(.654,.502,q),G={k:I,ribs:he,fore:W,rear:de,nape:ue,collar:fe,moving:pe,cuff:se,elbow:ae,ring:C,mix:0};E.push(G)}}for(let I=0;I<w.length;I+=2){const j=w[I],q=w[I+1];P.get(j)?.push(q),P.get(q)?.push(j)}const F=ea(s.array,E),D=[],U=[];for(const{k:I,cuff:j}of E){const q=Math.abs(e[I]),$=e[I+1],W=e[I+2],he=e[I]>0?1:-1;if(W>.09){const de=k(.291,.409,W)*k(-.246,-.368,$)*k(-.634,-.578,$),ue=k(-.252,-.323,$)*k(-.432,-.341,$)*k(.409,.531,W),fe=k(.103,.211,q)*k(.312,.478,W)*k(.717,.568,W)*k(.149,-.035,$)*k(-.251,-.124,$),pe=k(.026,.126,q)*k(.278,.187,q)*k(.469,.626,W)*k(.763,.693,W),se=k(.147,-.021,$)*k(-.234,-.104,$),C=k(.077,.203,q),ae=k(-.17,-.256,$),G=k(-.46,-.32,$),Z=k(.26,.433,W),Q=k(.237,.362,W),me=k(.53,.396,W),ye=k(-.034,-.152,$),re=k(-.292,-.218,$);(j||de||ue||fe||pe*se||C*ae*G*Z||Q*me*ye*re)&&D.push({k:I,x:q,side:he,cuff:j,wrist:de,fold:ue,drape:fe,roll:pe,hinge:se,crook:C,arm:ae,pit:G,tip:Z,chest:Q,back:me,upper:ye,lower:re,elbow:k(-.531,-.373,$),lean:.057-.018*k(.522,.614,W),reach:k(.52,.373,W),taper:k(-.336,-.505,$)})}else{const de=(1-t.attributes.coatSite.getX(I/3))*k(-.235,-.408,W)*k(-.27,-.103,$)*k(.113,-.006,$),ue=k(-.001,-.16,W)*k(-.56,-.461,W)*k(.044,.175,q),fe=k(-.331,-.162,$)*k(.077,-.042,$),pe=k(-.092,-.152,W)*k(-.309,-.217,W)*k(-.34,-.244,$)*k(-.066,-.134,$),se=k(.051,.117,q)*k(.18,.128,q)*k(-.413,-.49,W),C=k(.006,.049,q)*k(.139,.077,q)*k(-.082,-.267,W)*k(-.529,-.44,W),ae=k(-.173,-.259,$)*k(-.424,-.343,$);(j||de||ue||pe||se||C*ae)&&U.push({k:I,x:q,side:he,cuff:j,seat:de,skirt:ue,glute:fe,lap:pe,hollow:se,inner:C,shin:ae,edge:k(.25,.139,q),leg:k(-.391,-.244,$),knee:2*k(-.243,-.146,$)-1,rim:k(-.328,-.159,W),hip:k(-.13,-.016,$)})}}function X(I,j){const q=k(.054,.582,j.lie+.74*j.stretch),$=re=>k(.523,.391,re.bones[0].pos.y-re.bones[2].pos.y),W=Math.max(k(.054,.566,j.lie+j.sit),$(o[1]),$(o[3])),he=k(.59,.996,j.lie+j.sit),de=k(.19,.96,j.stretch),ue=k(.3,.96,j.sleep),fe=k(.008,.956,j.walk),pe=k(.24,.76,j.sit)*(1-k(.895,.998,j.sit)),se=k(.21,.78,j.crouch)*Math.max($(o[0]),$(o[2])),C=fe+k(.003,.218,j.motion.bow)+.687*pe+se,ae=1-k(.016,.56,j.lie+j.stretch+j.motion.waking),G=ae*k(.057,.615,j.sit),Z=q||W||C;for(const re of E){const le=re.fore*q+re.rear*W+re.nape*de+re.collar*ue+re.moving*C+re.ribs*G+.58*re.cuff*he+re.elbow*ae;re.mix=Z||re.elbow?.66*Math.min(1,le):0}if(F(16),!q&&!W)return;const Q=k(.26,1,j.lie),me=k(.71,.995,j.lie)*(1-k(.024,.623,j.sleep))*(1-k(.006,.47,j.knead)),ye=.024*Q+.141*de*(1-de);if(ye||ue)for(const re of D){const{k:le,side:ve,x:ke}=re,Ie=k(-.457,-.665,I[le+1]),Pe=re.cuff*Q;I[le+1]-=Pe*k(-.578,-.666,I[le+1])*.038,I[le]+=ve*Pe*(ke-.14)*.099;const Me=k(-.552,-.662,I[le+1]);I[le+1]-=ye*re.fold;const Ge=Q*re.drape,Le=ve===j.motion.restSide;I[le]+=ve*Ge*(Le?.001:.022),I[le+1]-=Ge*(Le?.015:re.lean),Le&&me&&(I[le+1]-=.031*me*re.roll*re.hinge);const ge=Q*re.crook*re.arm*re.pit*re.tip;I[le]-=ve*ge*(Le?.006:.008),I[le+2]+=ge*.015*re.reach,I[le+1]-=ge*.012,I[le+1]-=.013*ue*re.chest*re.back*re.upper*re.lower,I[le+1]-=Ie*(re.wrist*Q*(.033*Me+.026*re.elbow)),I[le]+=ve*re.wrist*Q*(ke-.138)*.26*re.taper}for(const re of U){const{k:le,side:ve,x:ke,skirt:Ie}=re;if(he||Q||ue){const Me=k(-.457,-.665,I[le+1]),Ge=re.cuff*he;I[le+1]-=Ge*k(-.578,-.666,I[le+1])*.045,I[le]+=ve*Ge*(ke-.14)*.099;const Le=o[ve>0?3:1].bones[2].pos,ge=k(.011,-.097,I[le+2]-Le.z);I[le+1]-=Me*(re.seat*he*ge*re.edge*(.078-.038*Q));const ce=k(-.268,-.548,I[le+1])*re.leg,ze=k(.008,.074,ve*(I[le]-Le.x)),Ee=k(-.82,.68,ve*j.motion.settle),Oe=k(.085,.151,ve*(I[le]-Le.x));I[le]+=(.016*Q+.009*ue)*ve*re.glute*Ie*ze*re.rim,I[le+1]-=ce*he*Ie*((.031+.039*Ee)*Q*ze+(.021+.061*Q)*Oe);const Be=k(.276,.377,ve*I[le])*k(-.469,-.636,I[le+1]);I[le]-=ve*Q*Be*Ie*.021}I[le+2]+=(.011*ue+.004*Q)*re.lap*re.knee,I[le+2]+=Q*re.hollow*re.hip*.019;const Pe=k(.32,.85,ve*j.motion.settle);I[le]+=ve*W*(.036*(1-he)+he*(.012+.018*Q+.022*Pe))*re.shin*re.inner}}const B=32,N=new Uint8Array(Math.ceil(m.length/B)),O=Array.from({length:i},()=>[]);for(let I=0;I<w.length;I++){const j=O[w[I]/3],q=Math.floor(I/(2*B));(!j.length||j[j.length-1]!==q)&&j.push(q)}const H=new Int32Array(i*3),te=new Int32Array(w.length);for(let I=0,j=0;I<i;I++)H[I*3]=j,te.set(O[I],j),H[I*3+1]=j+=O[I].length;function J(I){N.fill(1);for(let j=0;j<6;j++){const q=j%2?-1:1;for(let $=q>0?0:N.length-1;$>=0&&$<N.length;$+=q){if(!N[$])continue;N[$]=0;const W=$*B,he=Math.min(m.length,W+B);for(let de=q>0?W:he-1;de>=W&&de<he;de+=q){const ue=w[de*2],fe=w[de*2+1],pe=I[ue]-I[fe],se=I[ue+1]-I[fe+1],C=I[ue+2]-I[fe+2],ae=pe*pe+se*se+C*C,G=m[de];if(ae<=G*G)continue;const Z=.49*(1-G/Math.sqrt(ae));I[ue]-=pe*Z,I[ue+1]-=se*Z,I[ue+2]-=C*Z,I[fe]+=pe*Z,I[fe+1]+=se*Z,I[fe+2]+=C*Z;for(let Q=H[ue],me=H[ue+1];Q<me;Q++)N[te[Q]]=1;for(let Q=H[fe],me=H[fe+1];Q<me;Q++)N[te[Q]]=1}}}}function ie(I){z.fill(0);for(let j=0;j<p.length;j+=3){const q=p[j],$=p[j+1],W=p[j+2],he=I[$]-I[q],de=I[$+1]-I[q+1],ue=I[$+2]-I[q+2],fe=I[W]-I[q],pe=I[W+1]-I[q+1],se=I[W+2]-I[q+2],C=de*se-ue*pe,ae=ue*fe-he*se,G=he*pe-de*fe;z[q]+=C,z[q+1]+=ae,z[q+2]+=G,z[$]+=C,z[$+1]+=ae,z[$+2]+=G,z[W]+=C,z[W+1]+=ae,z[W+2]+=G}}function ne(){for(let I=0;I<v.length;I++){const j=v[I],q=z[j],$=z[j+1],W=z[j+2],he=1/Math.sqrt(q*q+$*$+W*W+1e-20);z[j]=q*he,z[j+1]=$*he,z[j+2]=W*he}}function oe(I,j){const q=k(.06,.51,j.sit+j.lie);for(let $=0;$<v.length;$++){const W=v[$],he=S[W/3]*(1-q*L[W/3])*(1-.53*u[W]*k(.208,.015,e[W+1]));I[W]+=z[W]*he,I[W+1]=Math.max(-.714,I[W+1]+z[W+1]*he),I[W+2]+=z[W+2]*he}}function ee(I,j,q,$){for(let W=0;W<i;W++){const he=W*3,de=h[W],ue=W*4;q[ue]=I[he]=I[de],q[ue+1]=I[he+1]=I[de+1],q[ue+2]=I[he+2]=I[de+2],q[ue+$+3]=u[de],q[ue+$]=j[he]=z[de],q[ue+$+1]=j[he+1]=z[de+1],q[ue+$+2]=j[he+2]=z[de+2]}}return function(j,q,$,W){const he=s.array;J(he),X(he,W),$(),b(he),ie(he),ne(),_(),oe(he,W),ee(he,n.array,j,q)}}function w0(t){const o=t.attributes.position,s=t.index.array,n=new Map,a=[],e=new Map,i=[];for(let h=0;h<o.count;h++){const d=o.getX(h),l=o.getY(h),r=o.getZ(h),f=[d,l,r].map(p=>Math.round(p*1e5)).join("/");if(!n.has(f)){n.set(f,h);const p=Math.hypot((d-.109)/.042,(l-.356)/.044,(r-.912)/.057);p<1&&(e.set(h,new Set),i.push([h,.59*Math.min(1,(1-p)*3.3)]))}a.push(n.get(f))}for(let h=0;h<s.length;h+=3)for(let d=0;d<3;d++){const l=a[s[h+d]],r=a[s[h+(d+1)%3]];e.get(l)?.add(r),e.get(r)?.add(l)}for(let h=0;h<26;h++){const d=o.array.slice();for(const[l,r]of i){const f=e.get(l);for(let p=0;p<3;p++){let w=0;for(const m of f)w+=d[3*m+p];o.array[3*l+p]+=r*(w/f.size-d[3*l+p])}}}for(let h=0;h<a.length;h++)e.has(a[h])&&o.copyAt(h,o,a[h]);const c=(h,d,l)=>{let r=Math.max(0,Math.min(1,(l-h)/(d-h)));return r*r*(3-2*r)};for(let h=0;h<o.count;h++){const d=o.getX(h),l=o.getY(h),r=o.getZ(h),f=Math.abs(d);if(l<-.12&&r>-.56){const N=r>.1,O=c(-.12,-.32,l)*c(-.632,-.544,l)*c(.016,.071,f)*c(.09,.21,Math.abs(r-.08)),H=N?.432+.055*c(-.182,-.491,l):-.282-.177*c(-.2,-.44,l),te=d-Math.sign(d)*(N?.138:.143),ie=c(.085,.008,Math.abs(l-(N?-.514:-.435))),ne=c(-.28,-.42,l)*c(-.614,-.551,l),oe=c(-.213,-.294,l)*c(-.385,-.309,l),ee=c(-.504,-.568,l)*c(-.654,-.582,l),I=.095+.084*ne-.047*ie-.058*oe+.076*ee,q=c(.012,-.05,r-H)*(N?.007*oe-.004*ne:.014*ie-.009*ne),$=c(.016,-.052,r-H)*ee;o.setXYZ(h,d-I*te*O,l+.004*$,r-((I-.015)*(r-H)+q)*O+.005*$)}if(r<.495||l<.17)continue;const p=c(.495,.702,r)*c(.17,.295,l),w=c(.445,.31,l)*c(.028,.139,f),m=c(.894,.948,r)*c(.31,.373,l)*c(.53,.404,l),y=c(.51,.588,l)*c(.657,.577,l)*c(.163,.05,f)*c(.65,.81,r),u=c(.53,.687,l)*c(.07,.14,f),g=c(.351,.281,l)*c(.734,.894,r),x=c(.285,.411,l)*c(.475,.41,l)*c(.121,.192,f),b=c(.861,.918,r)*c(.46,.33,l),z=c(.092,.191,f)*c(.434,.324,l),T=c(.808,.921,r)*c(.106,.019,f)*c(.504,.413,l)*c(.338,.399,l),A=c(.424,.346,l)*c(.728,.903,r),S=f-.174-.21*(l-.611),L=.717+.605*(l-.615)-.41*S,M=c(-.044,-.001,r-L)*c(.091,.039,r-L)*c(.531,.59,l)*c(.717,.668,l)*c(.106,.157,f),v=Math.exp(-((S/.046)**2)),_=Math.exp(-(((S-.045+.12*(l-.613))/.012)**2)),E=l-.594+.24*S,P=Math.exp(-((E/.011)**2))+.6*Math.exp(-(((E-.03-.55*S)/.009)**2)),F=Math.exp(-(((S+.03-.16*(l-.61))/.009)**2)),D=Math.exp(-(((S-.005)/.026)**2+((E-.014)/.012)**2)),U=c(.071,.036,f)*c(.894,.929,r)*Math.exp(-(((l-.331+.118*f)/.005)**2)),X=Math.exp(-(((f-.046)/.035)**2+((l-.356-.17*f)/.022)**2))*c(.88,.924,r),B=M*(-.021*v+.015*_+.012*P+.015*F-.009*D)+.006*X-.0048*U;o.setXYZ(h,d*(1+p*(-.077*w-.091*z+.025*x+.034*u-.145*m)),l+.009*g+.017*u+.003*y+.004*m+.003*A,r+.007*m+.013*b-.001*g+.012*y-.012*u+.005*T+B)}m0(o),kc(t)}const Ae=(t=0,o=0,s=0)=>new at(t,o,s),{sin:xe,cos:Ye,PI:Zt,abs:be,max:we,min:Ce,exp:Qt,sqrt:Zn,hypot:ro}=Math,pn=Zt*2,Tt=t=>we(0,Ce(1,t)),Te=(t,o,s)=>t+(o-t)*s;function R(t,o,s){let n=Tt((s-t)/(o-t));return n*n*(3-2*n)}const Xi=-.711,ti=Ae(1),Lo=(t,o)=>t.applyAxisAngle(Ae(0,1),o),Ao=(t=0,o=0,s=0)=>new ss().setFromEuler(new fr(t,o,s,"YXZ")),Rn=(t,o,s)=>t.clone().lerp(o,s),x0=(t,o)=>new ss().setFromUnitVectors(t.clone().normalize(),o.clone().normalize()),zn=.113,zo=18;function Qo(t){const o=new Dt,s=t.clone();return{p:t,m:o,pos:s,set(n,a=Ao(),e=Ae(1,1,1)){s.copy(n),o.compose(n,a,e);const i=o.elements;for(let c=0;c<3;c++)i[c+12]-=i[c]*t.x+i[c+4]*t.y+i[c+8]*t.z},link(n,a,e){const i=e.p.clone().sub(t),c=a.clone().sub(n),h=x0(i,c);this.set(n,h);const d=i.clone().normalize(),l=c.length()/i.length()-1,r=d.clone().applyQuaternion(h).multiplyScalar(l),f=new Dt().set(r.x*d.x,r.x*d.y,r.x*d.z,-r.x*d.dot(t),r.y*d.x,r.y*d.y,r.y*d.z,-r.y*d.dot(t),r.z*d.x,r.z*d.y,r.z*d.z,-r.z*d.dot(t),0,0,0,0);for(let p=0;p<16;p++)o.elements[p]+=f.elements[p]}}}function oi(t,{x:o,weight:s}){const n=(o-t.pos.x)*s;t.pos.x+=n,t.m.elements[12]+=n}function v0(t,o,s,n,a,e){const d=.587/t.lounge,l=Ye(t.lounge),r=xe(t.lounge),f={c:l,s:r,dx:d*(1-l)+-.206*r,dz:.381-d*r- -.206*l},p={},w=t.hindBrace?R(.055,.532,t.lounge):0,m=t.hindBrace?R(.561,.888,t.lounge):0,y=w&&.048*xe(Zt*w),u=m&&.047*xe(Zt*m),g=w&&.823*R(.09,.91,w),x=m&&.823*R(.09,.91,m);function b(S,L=t.lounge){if(S<=-.206&&L===t.lounge)return f;const k=L===t.lounge?d:.587/L;S=we(-.206,S);const M=(.381-S)/k;return p.c=Ye(M),p.s=xe(M),p.dx=k*(1-p.c)+S*p.s,p.dz=.381-k*p.s-S*p.c,p}const z=t.lounge*(.017+.023*t.tuckIn),T=(S,L)=>t.unweight*R(-.361,-.105,S)*R(.241,.067,S)*R(-.319,-.604,L)-z*R(-.458,-.165,S)*R(.372,.078,S)*R(-.561,-.074,L);function A(S){for(const P of o){const F=P.pos,D=P.m.elements,U=s.bones.includes(P)?-.206-1:F.z;if(U>=.381)continue;const X=t.hindBrace&&U>-.206-1&&P.p.z<.04?R(-.205,-.549,P.p.y):0,B=X&&P.p.x*t.hindBrace>0,N=X?Te(t.lounge,B?g:x,X):t.lounge;if(!N)continue;const{c:O,s:H,dx:te,dz:J}=b(U,N),ie=Te(T(U,F.y),B?y:u,X);F.set(O*F.x-H*F.z+te,F.y+ie,H*F.x+O*F.z+J);for(let ne=0;ne<16;ne+=4){const oe=D[ne],ee=D[ne+2];D[ne]=oe*O-ee*H,D[ne+2]=oe*H+ee*O}D[12]+=te,D[13]+=ie,D[14]+=J}if(!S)return;const{position:L,normal:k,coatSite:M,bindPoint:v}=n.attributes,_=L.array,E=k.array;for(let P=0;P<L.count;P++){const F=P*3,D=P*4,U=_[F],X=_[F+2],B=M.array[P*2]>0?-.206-1:X;if(B>=.381)continue;const N=t.hindBrace&&B>-.206-1&&v.array[F+2]<.04?R(-.205,-.549,v.array[F+1]):0,O=N&&v.array[F]*t.hindBrace>0,H=N?Te(t.lounge,O?g:x,N):t.lounge;if(!H)continue;const{c:te,s:J,dx:ie,dz:ne}=b(B,H);a[D]=_[F]=te*U-J*X+ie,a[D+1]=_[F+1]+=Te(T(B,_[F+1]),O?y:u,N),a[D+2]=_[F+2]=J*U+te*X+ne;const oe=1-U/(H===t.lounge?d:.587/H)*R(-.206,-.206+.117,B)*R(.381,.381-.117,B),ee=E[F],I=E[F+2]/oe,j=D+2*e;a[j+3]=1-oe,a[D+e]=E[F]=te*ee-J*I,a[D+e+2]=E[F+2]=J*ee+te*I;const q=a[j],$=a[j+2]*oe;a[j]=te*q-J*$,a[j+2]=J*q+te*$}}return{pelvis:f,apply:A}}function ni(t){const o=new mi([[-.427,.183],[-.552,.116],[-.584,-.018],[-.616,-.132],[-.686,-.257],[-.803,-.317],[-.877,-.306],[-.934,-.269]].map(([m,y])=>Ae(0,y,m))),s=t??Array.from({length:zo+1},(m,y)=>Qo(o.getPointAt(y/zo))),n=s.map((m,y)=>o.getTangentAt(y/zo)),a=()=>({value:0,velocity:0}),e=s.map(()=>({bend:a(),turn:a(),wrap:a()}));function i(m,y,u,g){f&&(m.value=y,m.velocity=0);const x=m.value-y,b=m.velocity+u*x,z=Qt(-u*g);return m.value=y+(x+b*g)*z,m.velocity=(m.velocity-b*u*g)*z,m.value}function c(m,y,u,g,x){let b=1/0,z=0;for(let A=0;A<zo;A++){const S=s[A].p,L=s[A+1].p,k=L.clone().sub(S),M=Tt(m.clone().sub(S).dot(k)/k.lengthSq()),v=Rn(S,L,M),_=m.distanceToSquared(v);_<b&&(z=A+M,b=_)}g[2*x]=u,g[2*x+1]=z/zo;const T=Ce(zo-1,Math.floor(z));return y(s[T],u*(1-z+T)),y(s[T+1],u*(z-T)),Rn(n[T],n[T+1],z-T)}const h=a(),d=a(),l=a();let r=0,f=!0,p=-1;function w(m,y,u,g,x,b){b&&(f=!0,p=-1);const{sit:z,lie:T,sleep:A,walk:S,alert:L,pleasure:k,annoy:M,lift:v,yawRate:_}=y,E=y.defense?.kind==="warn"?y.defense:null,P=E?.response||0,F=E?.rear?(.68+.32*R(.52,2.1,be(E.turn)))*(1-P)*R(0,.12,E.u)*R(1,.83,E.u):0,D=y.tailCue,U=D?D.flick:y.tailFlick,X=D?.18:1;r+=u*(1.55+1.45*S+1.9*M);const B=Tt(z+T),N=k*.32+v*.38,O=(y.meet?.tail||0)+(y.rubLift||0),H=(D?D.carry+.22*N-.32*D.low-.17*M:.26+S*.073+N+L*.087)-.39*y.crouch+.11*y.motion.arch+.214*y.motion.carry+(D&&O>0?.17:1)*O,te=Te(Tt(H),.427,y.motion.raise)*(1-B),J=R(.08,.814,y.crouch),ie=3.345+.159*Ye(.71*r),ne=y.hunt?y.hunt.wind+.26*y.hunt.load-.38*y.hunt.stroke:0,oe=we(-1.87,Ce(1.87,_)),ee=i(h,oe,10.31,u),I=be(ee)*.53,j=y.toy&&y.hunt,q=j?j.kind?y.strikeSide:Math.sign(j.line||0):0,$=i(d,-(q||0)*(.38+.48*Tt(ne)),4.94,u),W=i(l,(D?D.curl:R(.078,.74,be(U))*(1-A))*B,16,u),he=y.time-p,de=he<.423?R(0,.098,he)*R(.423,.173,he):0,ue=z>.72?7:de||D?.roll?9:zo+1,fe=pn*(y.motion.cycle-.28);let pe=s[0].p.clone().applyMatrix4(m.m);const se=Ae(1),C=Ae();for(let ae=0;ae<=zo;ae++){const G=ae/zo,Z=e[ae],Q=R(.6-.14*y.motion.raise,1,G),me=1/(.022+.413*G*G*(1+.27*y.motion.waking)),ye=Te(B,i(Z.wrap,B,me,u),.86),re=we(0,ye-B),le=1-ye,ve=R(.015,.221,B-ye)*R(.411,.908,G),ke=X*(.14*xe(.93*r-G*3.7)+.071*Ye(.47*r-G*4.5)),Ie=.16*Ye(6.77*G+.35)-.113+.36*R(.73,1,G),Pe=-.32+te*1.98+(.56-te*.8)*Ye(5*G)-Q*(.24+te*1.34)+(1-R(.37,.83,te))*Ie+ke*G+.27*S*(1-.74*Q),Me=.68+.061*y.crouch+.076*xe(.86*r-1.7*G),Ge=.022+.245*S+.57*te-Me*xe(ie*G)+.133*Q+.45*ke*G,Le=(.157*z-.365)*(1-R(.158,.424,G))-.154+.11*Q-.46*z*(1-R(.045,.285,G));let ge=Te(Te(Pe,Ge,J),Le,ye)+X*(.1+.14*M)*xe(r-G*4)*G*(1-.8*B);ge-=(1.27-.37*y.motion.waking)*re*(.46+xe(Zt*G));const ce=(D?D.side:.21)+y.motion.carry+X*.63*xe(r*.65-G*2)*(.32+G*.61);let ze=Te(ce*(1-.42*J)*(1-.47*I),.098+R(.035,.537+.023*z,G)*3.161+.312*Q+.12*y.motion.settle*R(.45,.89,G)+.105*Q*Ye(.739*r)*(1-A),ye);if(g&&(ze-=y.motion.lounge*R(.095,.755,G)*(.4+.42*Q)),ze+=y.motion.shimmy*.29*(1-G),ze+=X*(.17*xe(r*1.3-G*3)*G*(1-.95*B)+Q*.22*xe(r*2-G*5)*(1-A)*(1-.68*B)),ge+=X*(Q*.12*xe(r*1.8)*(1-A)+M*.25*xe(r*3-5*G)),D){const Je=D.high*le*(1-J),it=1.105+.71*R(.06,.61,G)+1.14*R(.575,.98,G);ge=Te(ge,it,Je),ze+=Je*(.32*D.side+(D.side<0?-1:1)*.94*R(.23,.85,G));const wt=D.low*le*(1-D.flight);ge=Te(ge,-.31-.65*xe(Zt*G)+.49*Q,wt),ze=Te(ze,(D.side<0?-1:1)*(.27+1.67*R(.18,.97,G)),wt),ge=Te(ge,.12-.17*xe(Zt*G)+.33*Q,le*D.flight),ze*=1-.65*D.flight,ze+=le*U*R(.42,.96,G),ge+=le*(.78*D.curl*(1-.82*Je)+.21*U)*R(.48,.99,G),ze-=ye*R(.38,.85,G)*(.84*W+.26*be(U))}else ze+=Q*U*(1-.8*A),ge+=Q*.26*U;ze-=.13*re*xe(Zt*G);const Ee=Ye(fe+.69-.92*G),Oe=le*S*(1-.76*J);ze+=le*G*(.217+.287*G)*(oe*.63+ee*.37)*(1-.51*J)-.137*Oe*Ee,ze+=le*J*$*(.11+.607*xe(2.39*G)),ge+=le*J*$*$*.37*Q,ge+=.25*Oe*(Ye(4.88*G+.19*xe(.7*r))-.142*Ee),ge+=le*J*ne*(.59*Q-.127*xe(Zt*G)),ge+=le*(.36*y.motion.coil*Q-.18*y.motion.burst*xe(Zt*G)+.25*y.motion.brake*(1-G));const Be=y.motion.raise*(1-B)*Tt(1-1.11*re),lt=Tt(Be+1.374*(G-.48)*Be*(1-Be)),Xe=1.035+2.62*R(.014,.995,G)+.12*xe(r-.7*G);if(ge=Te(ge,Xe,lt),ge-=1.48*Q*re*xe(Zt*y.motion.raise)*(1-B),ze=Te(ze,.19*y.motion.lead+.22*xe(r-1.81*G)+.14*U,lt),ze+=y.motion.lead*.39*xe(Zt*Be)*G,y.meet?.hook&&(ze+=y.meet.hook*R(.33,.95,G)),x&&(ge=Te(ge,x.tail+(.325+x.curl)*G*G,x.focus),ze*=1-.86*x.focus),D){const Je=le*(y.leap||y.deckTuck?0:1);if(ge=Te(ge,.79+.66*xe(2.46*G)-.24*Q,Je*D.alarm),ze+=Je*D.lash*(.21+1.24*R(.05,.86,G)),F&&(ze-=E.side*Je*F*(.76+.52*R(.15,.8,G))),P){const it=Je*P;ge=Te(ge,.23-1.13*R(.26,.88,G),.96*it),ze-=E.side*it*(.63+.24*R(.24,.87,G))}ge+=.92*W*R(.52,.97,G)}const je=1-R(.008,.213,G);ge-=je*(.87*we(0,ge-.31)+.19*Ce(0,ge+.28)),ze*=1-.72*je*(1-B),ge+=.547*ve+.344*Q*W;const Ue=25-15*G;if(y.maddie&&T&&!y.leap&&!y.deckTuck){const Je=R(.14,.92,T),it=-.54-.4*R(0,.18,G);ge=Te(ge,Ce(ge,it),Je*(1-R(.3,.5,G))),ze-=.5*re*R(0,.62,T)*R(.2,.54,G)}const dt=i(Z.bend,ge,Ue,u),ut=R(.061,.48,B-ye)*R(.12,.58,G),He=i(Z.turn,ze,Ue*(1-.35*ut),u);C.set(xe(He)*Ye(dt),xe(dt),-Ye(He)*Ye(dt));const Ve=ae<2?.056:.084,Lt=Xi+.069-.014*G-.004*B,vt=D?R(.41,.74,G)*R(.02,.48,W):0,Nt=R(.63,.99,B)*R(.235,.45,G)*(1-vt);if(C.y=Te(C.y,Ce(C.y,we(-.5,(Lt-pe.y)/Ve+.006)),Nt*(1-.92*Q*W)*(1-.977*ve)),G>.314&&pe.z>-.667&&pe.y<m.pos.y+.27){const Je=R(-.08,.35,pe.z),it=R(.073,-.324,pe.z),wt=.319-.061*Je+B*(.034+.052*it-.016*Je)+.029*y.motion.settle,_e=Math.sign(pe.x||1),ot=R(-.667,-.555,pe.z),Yt=Ce(.77,(wt-be(pe.x))/Ve);C.x+=_e*ot*we(0,Yt-_e*C.x)}if(C.normalize(),g&&G>.625){const{c:Je,s:it,dx:wt,dz:_e}=g,ot=wt+Je*pe.x-it*pe.z,Yt=_e+it*pe.x+Je*pe.z,mt=Je*C.x-it*C.z,Ke=it*C.x+Je*C.z,Ot=(.34-ot)/Ve;let _t=Ot;for(let At=1;At<zo-ae;At++)_t=we(_t,Ot/(1+At)-.093*At);const pt=_t-mt;if(Yt>-.03&&pt>-.16&&Ke>-.56){const At=R(.08,.336,it)*R(-.03,.17,Yt)*R(-.56,.11,Ke),Et=ro(mt,Ke),ht=pt>.16?pt:(pt+.16)**2/.64,xo=Math.asin(we(-1,Ce(.72,(mt+ht)/we(.001,Et)))),ao=Te(Math.atan2(mt,Ke),xo,At);C.x=Et*(xe(ao)*Je+Ye(ao)*it),C.z=Et*(Ye(ao)*Je-xe(ao)*it)}}if(pe.y<Lt+.352){let Je=(Lt-pe.y)/Ve;for(let _e=1;_e<=Ce(6,zo-ae);_e++){const ot=.01344*_e*(_e+1)*.5;Je=we(Je,(Lt-.014*_e/zo-pe.y-ot)/(Ve+.084*_e))}const it=.29*(1-R(.57,.96,B)),wt=it-be(C.y-Je);if(wt>0&&(Je=we(Je,C.y)+wt*wt/(4*it)),C.y<Je){C.y=Ce(1,Je);const _e=Zn((1-C.y*C.y)/we(1e-5,C.x**2+C.z**2));C.x*=_e,C.z*=_e}}if(ae>=ue){const Je=R(.72,.992,z)*(1-vt);if(C.y=Te(C.y,we(-.54,Ce(.54,(Lt-pe.y)/Ve)),Je),ae===10&&D?.roll&&!f&&he>.65){const{x:wt,z:_e,vx:ot,vz:Yt}=D.roll,mt=.112;let Ke=pe.x-wt-ot*mt,Ot=pe.z-_e-Yt*mt,_t=pe.y+.727;for(let pt=ae;pt<zo;pt++){const{value:At,velocity:Et}=e[pt].turn,ht=At+Et*(pt===ae?mt:mt+u),xo=z>.72?0:e[pt].bend.value,ao=Ve*Ye(xo);if(Ke+=xe(ht)*ao,Ot-=Ye(ht)*ao,_t+=Ve*xe(xo),pt>=13&&_t<.33&&Ke*Ke+Ot*Ot<(z>.72?.14:.174)**2){p=y.time;break}}}if(de&&ae>=9){const wt=R(7.35,10.2,ae)*(1-.99*R(12,16,ae))*de;C.y=we(C.y,Te(Ce(.95,C.y+.455*wt),.692*wt,R(.62,.82,z)))}const it=Zn((1-C.y*C.y)/we(1e-10,C.x**2+C.z**2));C.x*=it,C.z*=it}y.tailBounds&&s0(y,pe,C,Ve),se.addScaledVector(C,-se.dot(C)).normalize();const tt=new Dt().makeBasis(ti,ti.clone().cross(n[ae]),n[ae].clone().negate()),bt=new Dt().makeBasis(se,se.clone().cross(C),C.clone().negate());s[ae].set(pe,new ss().setFromRotationMatrix(bt.multiply(tt.transpose()))),pe.addScaledVector(C,Ve)}f=!1}return{weight:c,update:w,bones:s}}const b0=4.008,k0=.537+zn,ra=.048,si=.252,Qn=t=>R(.298,.987,t.sit);function Hs(t,o,s){const n=t*(o?.138:.143),a=s??(o?[[.47,.083],[.439,-.22],[.488,-.535],[.537,-.647]]:[[-.325,.068],[-.28,-.199],[-.469,-.435],[-.405,-.645]]).map(([N,O])=>Qo(Ae(n,O,N))),[e,i,c,h]=a,d={reach:0,press:0,curl:0,release:0},l=h.p.clone(),r=h.p.clone(),f=h.p.clone(),p=Ae(),w=Ae(),m=Ae(),y=Ae();let u=0,g=0,x=!1,b=1,z=1,T=0,A=0,S=0,L=!1,k=!1,M=0,v=0,_=0,E=0,P=0,F=0,D=0;const U=N=>Math.atan2(xe(N),Ye(N));function X(N,O,H){const te=R(o?-.145:-.093,o?-.298:-.3,N.y),J=R(o?-.463:-.328,o?-.582:-.49,N.y),ie=R(-.558,-.646,N.y-.24*(N.z-(o?.537:-.405)));O(e,H*(1-te)),O(i,H*(te-J)),O(c,H*(J-ie)),O(h,H*ie)}function B(N,O,H,te,J,ie){const ne=N.padLimit??4.008,oe=o?zn:-zn,{walk:ee,lie:I,sit:j,stretch:q,step:$,heading:W,pos:he}=N;ie&&(k=L=!1,b=z=1,E=0,u=o&&N.mode==="sit"&&j>.8?1:0);const{cycle:de,cadence:ue}=N.motion,fe=N.motion.gallop||0,pe=(t===1?0:.5)+(o?.23+.226*fe:0),se=(de-pe+2)%1,C=(o?.611:.599)-.041*N.motion.pivot-.024*R(.7,1.7,be($))-.224*fe;let ae=0;const G=h.p.clone();G.z+=oe;const Z=N.motion,Q=Z.paws[(t>0?2:0)+(o?0:1)],me=t===Z.restSide?.465:0,ye=me&&u?.088*u*R(.451,.652,I)*R(.936,.652,I):0,re=o?Ce(1,I+(Z.wristFold??Z.waking)+ye):I+j,le=Q.fromRest||0,ve=R(me+.044,me+.485,re),ke=Te(ve,1,le),Ie=R(me,me+.529,re),Pe=o?(1-le)*ve*(1-Q.extend)+(Q.remaining||0):ke,Me=o&&t===Z.restSide?Pe:0;G.z+=t*(o?.026:-.029)*(1-ke)*(o?1-Q.extend:1),G.z+=Q.z+(o?Pe*.298-.209*Me:ke*.454),o&&(G.x-=Z.restSide*(.024*Pe+.061*Me));const Ge=o&&N.maddie&&!N.deckTuck,Le=Ge?0:R(.014,.687,N.sleep),ge=Me*Le,ce=o?Pe-Me:0;G.z+=.158*ge+.042*(Me-ge)-.032*ce;const ze=o&&N.deckTuck||0;G.z-=ze*(.218*ce+.112*Me+.046*u*(1-ke)),G.x-=t*(.024*ce+.026*ge),G.y+=Me*.029*xe(Zt*Le),G.x+=t*Q.extend*(o?.027:0),G.y+=Q.lift,G.x+=t*(o?.032*Pe:.031*ke),G.y+=(o?.077*(1-le):.061)*xe(Zt*Ie);const Ee=Q.knead,Oe=Ee?.ahead||0,Be=Ge?R(.28,.652,Z.waking):0,lt=Ge?R(.51,1,Me)*(1-(Ee?.unfold??R(0,.81,Oe))):0,Xe=lt*(1-Be),je=Ge?ce*(1-Oe):0;if(Ge&&(G.y+=.034*lt*xe(Zt*Be),G.z-=.112*Xe+.055*je,G.z+=.086*Me*Oe*(1-Oe),G.x-=t*(.014*Xe+.006*je)),o){const Re=t===Z.restSide,We=N.mode==="nap"||N.mode==="lie",ct=te.foot.pos.y-te.foot.p.y<.001,kt=!Q.lift&&!Q.extend&&h.pos.y-h.p.y<.001,Pt=N.mode==="sit"&&(Re||te.seated)&&j>(Re?.385:.667)&&ct&&kt;if(ke===1&&!le?u=N.mode==="sit"?1:0:Pt||u&&(We||N.mode==="sit")?u=Ce(1,u+H/.176):!We&&N.mode!=="sit"&&j<(Re?.771:.992)&&(u=we(0,u-H/.173)),u){const Xt=R(.087,.913,u)*(1-ke);G.z-=(.205+(Re?.027:-.019))*Xt,G.x-=t*(Re?.015:.004)*Xt,G.y+=.062*xe(Zt*R(0,1,u))*(1-ke)}Object.assign(d,Ee),G.x+=t*(.043*Me-.019*ce)*Oe,G.y+=.064*Ee.lift-.004*d.press,G.z+=(.113+.104*Me)*Oe}const Ue=Re=>Lo(Re,W).add(he),dt=Re=>(Re.x=we(-ne,Ce(ne,Re.x)),Re.z=we(-ne,Ce(ne,Re.z)),Re),ut=o&&N.toy&&N.hunt?.kind==="hook"&&t===-N.strikeSide&&(N.hunt.load||N.swat||N.pawLift||!Z.gait&&!te.gathered),He=!N.leap&&!u&&(Z.gait>0||ut&&k)&&Ie<.017&&Z.reach<.018&&Q.lift<1e-4;if(ie&&He){const Re=C*.5-Ce(se,C);G.z+=we(-.44,Ce(.44,$*Re/we(1,ue)))}if(!He||!k){G.x=we(.061,Ce(.446,G.x*t))*t;const Re=Ye(W),We=xe(W),ct=(Pt,Xt)=>be(Xt)<.001?2:(ne-Math.sign(Xt)*Pt)/be(Xt),kt=G.z>=0?1:-1;G.z=kt*Ce(be(G.z),ct(he.x+Re*G.x,kt*We),ct(he.z-We*G.x,kt*Re))}if(k&&!He&&(m.copy(L?y:l).sub(he),Lo(m,-W).sub(G),E=U(P-W),x=o&&Z.gatherPads,b=Z.gatherPads&&!o&&t===Z.lead?-1.16:0),!He)l.copy(Ue(G.clone())),P=W,k=!1,L=!1;else if(!k){const Re=Ue(G.clone());(ie||l.distanceToSquared(Re)>.008||l.y>h.p.y+.001)&&(l.copy(dt(Re)),P=W),l.y=h.p.y,k=!0}const Ve=Lo(l.clone().sub(he),-W),vt=t*Ve.x<-.016||t*Ve.x>.385||Ve.z<h.p.z+oe-.393||be(U(W-P))>.485?Ce(.505,C):C,Nt=o?ut:N.mode==="walk"&&re>=.019;if(He&&se>Ce(.48,C)&&(L||!Nt&&se>=vt&&(ie||se<.777)&&Z.gait>.395)){const Re=!L;Re&&(L=!0,g=0,M=ie?vt:we(vt,se-H*ue),r.copy(l),F=P),ut&&(g+=H*we(0,6.82-ue/(1-M))),ae=Tt((se-M)/(1-M)+g),Re||N.mode==="play"||N.mode==="stretch"?S=N.targetStep:S+=we(-H*26,Ce(H*26,N.targetStep-S));const We=R(.33,1.25,be(S)),ct=o&&t*N.yawRate<0&&!J&&!N.meet&&!N.toy&&!N.elevation&&(N.mode==="walk"||N.mode==="sit")?R(.55,1.44,be(N.yawRate))*R(.98,.44,be($)):0,kt=(1-se+(.485-.31*ct)*C)/Te(ue,we(1.34,N.pace),We),Pt=R(.14,1.68,be(N.yawRate))*(1-We*.53),Xt=Te($,S,.68-.48*Z.turnOut),gn=Math.sign(Z.bearing)*Ce(.69,be(Z.bearing)*1.06,kt*.82*we(be(N.yawRate),1.28));let Vt=Te(we(-.68,Ce(.68,N.yawRate*Ce(kt,.52-.27*We))),gn,Z.turnOut);if(o&&N.toy&&N.hunt){const No=N.toy.x-he.x,Fn=N.toy.z-he.z,In=U(Math.atan2(No,Fn)-W);Vt=Te(Vt,Math.sign(Vt)*Ce(be(Vt),we(0,Math.sign(Vt)*In)),R(1.65,1.19,ro(No,Fn)))}const $o=o&&N.meet?.rub&&N.meet.speed===0?R(.1,.42,be(Z.bearing)):0;$o&&(Vt=Te(Vt,Math.sign(Z.bearing)*Ce(be(Z.bearing),.36),$o));const La=Xt*kt;p.copy(h.p),p.z+=oe+t*(o?.026:-.029)*(1-ee),p.x*=1-.155*ee+.66*Pt+(o?.166*Z.turnOut:0),p.z-=t*Math.sign(N.yawRate)*Pt*(o?.126-.048*ct:.095),Lo(p,W+Vt).add(he),p.x+=La*xe(W+Vt*.5),p.z+=La*Ye(W+Vt*.5);const is=Re?1:R(.81,.32,ae)*(1-Qt(-24*H)),yn=Lo(p.clone().sub(te.planted),-W-Vt),sr=R(o?.498:.385,o?.253:.155,be(yn.z));if(yn.x+=t*Ce(.11+.31*R(1.67,.68,be(N.yawRate)),we(0,.182-t*yn.x))*sr,Lo(yn,W+Vt).add(te.planted),$o){const No=t*Z.bearing<0;p.set(t*.135,h.p.y,No?.435:.673),Lo(p,W+Vt).add(he),yn.lerp(p,$o)}if(f.lerp(yn,is),o&&N.toy){const No=N.toy.x-f.x,Fn=N.toy.z-f.z,In=xe(W+Vt),Ns=Ye(W+Vt),Ca=No*In+Fn*Ns,ja=we(0,.29-Ca)*R(.402,.204,be(No*Ns-Fn*In))*R(-.45,-.17,Ca);f.x-=In*ja,f.z-=Ns*ja}const rs=te.planted,Ps=f.x-rs.x,Cs=f.z-rs.z,_a=Zn(Ps*Ps+Cs*Cs),Ea=o?.244:.226;if(_a<Ea){const No=Ea/we(1e-4,_a)-1;f.x+=Ps*No,f.z+=Cs*No}dt(f),D+=U(W+Vt-D)*is;const Fa=r.distanceTo(f)+.073*be(U(D-F)),ar=Ce(o?.124:.103,.022+Fa*.118)+.024*Pt+.038*Z.burst;v=Te(v,ar*R(.001,.008,Fa),is);const cs=R(.037,.957,ae),Ia=cs+.22*cs*(1-cs)*(1-2*cs);l.lerpVectors(r,f,Ia);const _n=f.x-r.x,En=f.z-r.z,js=rs.x-r.x,Ds=rs.z-r.z,ls=Tt((js*_n+Ds*En)/we(1e-5,_n*_n+En*En)),Pa=(js-ls*_n)**2+(Ds-ls*En)**2,ir=t*((ls*_n-js)*Ye(W)-(ls*En-Ds)*xe(W)),rr=Ce(.224,we(0,.227-ir))*R(.109,.049,Pa);_=Te(_,rr,is),v=we(v,.16*R(.061,.017,Pa)),P=F+U(D-F)*Ia}else L&&(l.copy(f),P=D,L=!1),ae=0;const tt=xe(Zt*ae)*(1.19-.42*ae),bt=tt*R(.02,.113,v),Je=R(.009,.103,tt*v),it=bt*R(.848,.447,ae),wt=R(.604,.795,ae)*R(.97,.828,ae)*R(.035,.089,v),_e=He?Lo(l.clone().sub(he),-W):G;if(!He&&b<1&&(x&&N.mode==="stretch"?b=Q.extend:b=Ce(1,b+H/.173),_e.addScaledVector(m,1-R(.041,.946,b)),!x||N.mode!=="stretch")){const Re=Z.gatherPads?.041*R(.002,.043,m.length()):.046*R(.011,.086,m.length());_e.y+=Re*xe(Zt*we(0,b))*R(.118,.014,m.y)}if(_e.y+=tt*v,_e.x+=t*.018*tt*R(.007,.04,tt*v),tt){const Re=o?Ce(.218,we(0,.157-t*_e.x))*R(.15,.68,N.crouch):0,We=Ce(we(_,Re),we(0,.339-t*_e.x));_e.x+=t*We*tt*tt*(1.82-.82*tt)*R(.006,.06,v)}const ot=He?U(P-W):E*(1-R(0,1,b));if(o&&N.toy&&ae>0){const Re=Lo(N.toy.clone().sub(l),-W),We=ro(Re.x,Re.z),ct=we(0,.225-We)*R(.001,.014,tt*v)/we(.001,We);_e.x-=Re.x*ct,_e.z-=Re.z*ct}He&&L&&Ue(y.copy(_e));const Yt=o&&N.toy&&t===N.strikeSide&&(N.swat||N.pawLift);if(Yt)_e.y=Te(_e.y,h.p.y,N.swat)+N.pawLift,_e.x=Te(_e.x,N.reachX,N.swat),_e.z=Te(_e.z,N.reachZ,N.swat),w.copy(_e),T=N.pawLift,A=N.swat,z=N.swat>.012||N.pawLift>.004?0:1;else if(z<1){z=Ce(1,z+H/.19);const Re=.047*xe(Zt*z)*R(.035,.23,_e.distanceTo(w));_e.lerp(w,1-R(0,1,z)),_e.y+=Re}const mt=o&&(t===N.meet?.paw?.side?N.meet.paw:N.meet?.brace);if(mt){const{weight:Re,x:We,y:ct,z:kt}=mt;_e.x=Te(_e.x,We,Re),_e.y=Te(_e.y,ct-.727,Re),_e.z=Te(_e.z,kt,Re),mt.grip&&Object.assign(d,mt.grip)}const Ke=J?.pad?.(o,t);Ke&&(_e.x+=Ke.x??0,_e.y+=Ke.y,_e.z+=Ke.z),o&&(Z.frontPads??=[Ae(),Ae()],Ue(Z.frontPads[t>0?1:0].copy(_e)));const Ot=Yt?1:1-R(0,1,z),_t=Ot*T,pt=R(.15,1.21,N.crouch)*(1-Tt(I+q+Z.waking)),At=o?R(.8,.05,ee+I+q+pt+Z.waking):0,Et=_e.z-h.p.z-oe,ht=e.p.clone().applyMatrix4(O.m);ht.x+=(_e.x-n)*.31*ee*(o?1-.81*pt:1);const xo=R(.001,.119,se)*R(.336,.153,se),ao=R(.29,.521,se)*R(.773,.553,se);if(ht.y+=ee*((o?.024:.021)*Ye(pn*(se-.35))-.021-.028*xo+.021*ao),ht.z+=ee*(Et*(o?.412:.22)+.026*xe(pn*(se+.154))),ht.x+=t*(o?.014*I:.011*(I+j)+.023*Z.burst*R(.31,.093,Et)),o){const Re=Qn(N),We=t*Re*Z.seatLoad;ht.y-=Re*(ra+.0135+.011*Z.offerChin)+.008*We,ht.x-=.021*Re*Z.seatLoad,ht.z-=.022*Re*Z.offerChin-.009*We,ht.y+=Q.lift*.22+t*.025*Z.shift+.35*_t,ht.z+=.056*Q.extend+.049*Ot*A+.042*it,ht.y+=.031*bt+.028*Ee.lift-.012*d.release-.017*d.press,ht.z+=.04*Oe-.024*Be*Pe}else ht.z-=.058*Q.extend;const De=_e.clone(),nt=Te(Tt(I+j),ke,.51),Po=xe(Zt*ke),vo=o?0:R(.02,.632,re)*(1-ke),Do=o?0:R(.926,.428,re)*R(.077,.757,ke);o?De.x+=t*(.011*Pe+.089*Me-.008*ge):De.x+=.028*Z.settle+t*(.045*Po-.008*(I+j));const lo=(o?.612*Je*it-.088*wt:Je*bt*(.847-1.09*ae))+(Ke?.roll??0)+(mt?.flex??0),bo=mt?.wrist??lo*.619,$e=Tt(I+q+.69*Z.waking);De.z+=o?Te(-.049*Ye(bo)+.115*xe(bo),-.153,$e):Te(-.08,-.258,nt)-.048*I-.078*ee*tt,De.y+=o?Te(.124*Ye(bo)+.049*xe(bo),.015,$e):Te(.25,-.005,nt);const Ze=ee*(ao-.45*xo);if(o)De.x+=t*(.031*(Me-ge)+.023*ce),De.z+=.009*Ze-.021*pt*it,De.z+=.052*Me-.043*ge-.073*Q.lift-.28*_t,De.z+=ze*(.054*ce+.038*Me),De.x+=t*(.016*Xe+.009*je),De.z+=.11*Xe+.049*je,De.y-=.023*pt+.21*_t,De.x+=t*(.012*pt+(.16-.21*R(.112,.317,t*_e.x))*_t-.008*At),De.y+=.007*Pe-.007*ge-.009*ce,De.y-=.018*q+.022*I,De.z-=(.011+.045*Me)*Oe,De.x+=t*(.017-.069*Me)*Oe,De.y+=.026*d.curl-.003*d.release-.024*Ee.lift;else{const Re=Qn(N);De.x+=t*.024*Re,De.z+=.008*Re+.072*vo-.036*Do,De.y+=.061*Do+.003*vo,De.z+=.139*Q.extend+.053*Ze+.024*bt,De.y-=.022*Q.extend+.021*xo*ee+.025*bt}const Ne=o?ee*R(.018,-.15,t*_e.x)*R(.003,.069,tt*v):0;let rt=0;if(ee>.025){const Re=Lo(te.planted.clone().sub(he),-W),We=_e.z-Re.z,ct=R(.199,-.009,t*(_e.x-Re.x))*R(.418,.244,be(We))*R(.025,.46,ee);rt=ct*(R(-.158,.158,We)*2-1),o?(De.x+=t*(.043*ct+.071*Ne+.097*pt*R(.027,-.143,t*_e.x)),De.z+=.039*rt):(De.x+=t*(.061*ct+.089*R(.067,-.131,t*_e.x)*R(.025,.48,ee)),De.z+=.045*rt)}if(J&&o){const Re=R(.628,.428,De.distanceTo(ht))*(J.brace??J.focus);ht.y+=.131*Re,ht.x+=t*.061*Re}const Ft=o?.367:.297,xt=o?.356:.363,ft=De.clone().sub(ht),Bt=we(1e-4,ft.length()),St=Tt((Ft*Ft-xt*xt+Bt*Bt)/(2*Bt*Bt)),ko=Ft*Ft-St*St*Bt*Bt,Mo=Zn(.5*(ko+Zn(ko*ko+16e-6))),go=Ae(0,ft.z,-ft.y).normalize();if(go.z<0&&!mt?.intercept&&go.negate(),o){const Re=R(.17,.051,t*De.x),We=ee*R(.242,.478,Et)*R(.228,.083,t*_e.x),ct=(.091+.097*R(.07,-.093,t*De.x)+.33*We)*pt+(.39+1.27*Re)*_t;go.applyAxisAngle(ft.clone().normalize(),t*ct)}const It=Rn(ht,De,St).addScaledVector(go,Mo*(o?-1:1));It.x+=t*(.019*At+.03*Ne);const hn=Tt(I+(o?q+.68*Z.waking:j)),Ro=o?Ae(n*(1.2+.159*I),-.611+.063*q,.276+.253*q+.2*q*Q.z-.043*Me+.052*ge):Ae(n*1.17+.047*Z.settle,-.322-.119*I+.017*Z.settle*t,-.031+.088*j);if(!o){const Re=Qn(N),We=.58+.42*t*Z.restSide;Ro.x+=t*(.036+.031*We)*Re,Ro.z+=(.083+.015*We)*Re,Ro.y-=(.028+.015*We)*Re}if(Ro.z+=oe+.034*ce+.017*(Me-ge),Ro.z-=ze*(.084*ce+.057*Me),o){const Re=R(.11,.86,q)*R(.06,.58,Et);Ro.lerp(Rn(ht,De,.487).add(Ae(0,-.021,0)),Re)}if(ee>.001){const Re=R(.112,-.077,t*_e.x);It.x+=t*Re*(o?.108:.079)*R(.011,.35,ee),It.z+=.041*rt}o&&(Ro.z+=.069*Oe,Ro.y+=.022*Ee.lift);const Is=o?R(.371,.748,Z.waking)*R(.001,.339,Q.extend):0,et=we(le,Is)*R(.026,.288,Z.reach);if(It.lerp(Ro,hn*(1-.34*vo)*(1-et)),It.y=we(It.y,-.61),vo){const Re=It.distanceTo(De);It.lerp(De,.86*vo*we(0,1-xt/Re))}if(o&&hn<1&&(ee||pt||Ot)){const Re=It.distanceTo(De),We=It.distanceTo(ht),ct=_e.z-It.z,kt=Math.atan2(ct,It.y-_e.y),Pt=Math.atan2(_e.z-De.z,De.y-_e.y),Xt=R(.015,.27,ee+pt+Ot)*(1-hn),gn=R(.107,.312,ct)*Xt*(.43+.19*R(.06,.29,Et)),Vt=Pt+gn*we(0,Ce(1.32,kt)-Pt),$o=ro(De.z-_e.z,De.y-_e.y);De.y=_e.y+$o*Ye(Vt),De.z=_e.z-$o*xe(Vt),gn&&(It.sub(De).setLength(Re).add(De),It.sub(ht).setLength(We).add(ht))}Ge&&(It.z+=.067*ce*(1-.43*Oe)*(1-Be)),o||(It.x+=t*.031*Po),e.link(ht,It,i),i.link(It,De,c),c.link(De,_e,h);const Ut=1-Oe,qt=.137*d.release-.074*d.reach+.019*d.press;h.set(_e,Ao(lo+Q.flex+.16*Me*Ut+1.06*_t-.119*ge+qt+.082*Xe,ot+t*(.05+hn*.09)-Z.restSide*(1.06*Me-.197*ge-.3*ce)*Ut-t*(1.05*Xe+.35*je),t*((.27*Me-.09*ge-.169*ce)*Ut+.195*Xe)))}return{bones:a,weight:X,solve:B,side:t,fore:o,foot:h,planted:l,knead:d,get seated(){return u===1},get gathered(){return!k&&b===1&&z===1}}}function c1(t){const o=t.geometry,s=g0(o);w0(o);const n=dc(o),a=Dc(o),e=o.attributes.position.count,{articulate:i,toeOcclusion:c}=l0(o),h=C=>{const ae=new Uint8Array(e).fill(246);return ae.set(s(C)),c(ae)},d=o.attributes.position,l=o.attributes.normal,r=d.clone(),f=l.clone(),p=d.count,w=ei(r.array),m=Ae(),y=Qo(Ae(0,.04,-.31)),u=Qo(Ae(0,.04,.04)),g=Qo(Ae(0,.04,.41)),x=Qo(Ae(0,.24,.586)),b=Qo(Ae(0,.417,.692)),z=[-1,1].map(C=>Qo(Ae(.193*C,.613,.73))),T=[-1,1].map(C=>Qo(Ae(.152*C,.686,.72))),A=[-1,1].flatMap(C=>[Hs(C,!0),Hs(C,!1)]),S=ni(),L=[y,u,g,x,b,...z,...T,...S.bones,...A.flatMap(C=>C.bones)],k=new Uint8Array(p*8),M=new Float32Array(p*8),v=new Uint8Array(p),_=new Float32Array(p*3),E=Ae(),P=new Float32Array(p*2);for(let C=0;C<p;C++){const ae=E.fromBufferAttribute(r,C),{x:G,y:Z,z:Q}=ae,me=be(G),ye=(tt,bt)=>{if(bt<1e-6)return;const Je=C*8+v[C]++;if(v[C]>8)throw Error("too many skeletal influences");k[Je]=L.indexOf(tt),M[Je]=bt};let re=R(-.44,-.556,Q)*R(.098,.056,me);Z<-.22&&me>.06&&(re=0),Q<-.558&&(re=1),re*=we(R(.046,.115,Z),R(-.478,-.513,Q));const le=re?S.weight(ae,ye,re,P,C):null;let ve=R(.12,-.265,Z)*R(.065,.295,be(Q-.054))*R(.015,.13,me+R(-.25,-.36,Z)*.095);Z<-.36&&(ve=1),ve>0&&A[(G>0?2:0)+(Q>.08?0:1)].weight(ae,ye,ve*(1-re));const ke=(1-re)*(1-ve),Ie=R(.547,.76,Q)*R(.44,.311,Z),Pe=R(.273-.094*Ie,.416+.014*Ie,Z+.64*(Q-.611)),Me=R(.043,.281,Z+.67*(Q-.585)),Ge=R(.51,.594,Z+.23*(me-.126))*R(.068,.136,me),Le=R(.02,.39,Q),ge=R(.041,-.307,Q),ce=R(.521,.695,Z+.103*(me-.161))*R(.056,.217,me-.14*(Z-.616))*R(.834,.739,Q-.6*(Z-.605)),ze=R(.635,.734,Z-.13*(me-.187)),Ee=Pe*ke*ce;ye(z[G>0?1:0],Ee*(1-ze)),ye(T[G>0?1:0],Ee*ze),ye(b,(1-ce)*Pe*ke),ye(x,Me*(1-Pe)*ke);const Oe=(1-Me)*(1-Pe)*ke;ye(g,Le*Oe),ye(y,ge*Oe),ye(u,(1-Le-ge)*Oe);const Be=R(.55,.83,Q)*R(.16,.36,Z),lt=R(.24,.63,Q)*R(.46,.12,Z),Xe=Ae(G*.32,-.34-.53*R(.25,-.15,Z),-1);Xe.lerp(Ae(.21*G,-1,-.24),lt),Xe.lerp(Ae(0,-1,.04),ve),Xe.lerp(Ae(0,-.37,1),R(-.558,-.678,Z));const je=Ae(G*5.4,(Z-.43)*6.8,-.36).normalize(),Ue=R(.41,.53,Z);je.lerp(Ae(G*3.8,Ue*1.23-.28,-.63),R(.39,.5,Z));const dt=R(1.98,.96,ro((me-.086)/.043,(Z-.468-.19*(me-.086))/.03))*R(.77,.858,Q);je.lerp(Ae(Math.sign(G)*.86,Te(-.47,.44,R(.43,.5,Z)),-.55),dt);const ut=R(.837,.915,Q)*R(.313,.35,Z)*R(.412,.376,Z);if(ut){const tt=R(.003,.053,me),bt=R(.34,.383,Z+.003*xe(414*G));je.lerp(Ae(Math.sign(G)*(.42+.55*tt),-.71+.46*tt+.41*bt,-.48),ut)}const He=R(.061,.134,me)*R(.323,.399,Z)*R(.47,.419,Z)*R(.71,.817,Q);je.lerp(Ae(Math.sign(G)*.88,.045+1.23*(me-.086),-.89),He),Xe.lerp(je,Be);const Ve=me-.19-.19*(Z-.617);Xe.lerp(Ae((.16-Ve*6)*Math.sign(G),.9,-.24),Ge);const Lt=Li(G,Z),vt=Ei(Lt,Z,Q,f.getZ(C),Math.sign(G)*f.getX(C)),Nt=xe(103*(Z+.39*Lt)+.47*xe(G*113+26*Z));if(Xe.lerp(Ae(-Math.sign(G)*.95,.054+.287*Nt,.49+.12*Nt),R(.08,.61,vt)),Ge){const tt=_i(G,Z,Q,f.getZ(C));Xe.lerp(Ae(.89*Math.sign(G),-.286+.135*Nt,.104),R(.024,.58,tt))}if(Q<-.423&&Q>-.5){const tt=R(.087,.021,ro(G,Z-.017));Xe.lerp(Ae(G+.22*(Z-.017),Z-.017-.22*G,-.003).normalize(),tt)}le&&Xe.lerp(le,re),Xe.normalize().toArray(_,3*C)}o.setAttribute("bindPoint",r),a.paint(P),o.setAttribute("coatSite",new Jt(P,2));const F=Vc(o,A),D=$c(r.array,P),U=y0(o,A),X=Oc(o,A),B=Hc(o,A),N=uc(r,n),O=vc(t,n),H=.0068,te=new Dt().makeTranslation(0,H,0),J={m:new Dt},ie=[];for(let C=0;C<p;C++){const ae=be(r.getX(C)),G=r.getY(C),Z=r.getZ(C),Q=R(.451,.399,G)*R(.161,.068,ae),me=R(.237,.298,G)*R(.731,.897,Z),ye=P[2*C]<0?R(.011,.025,P[2*C+1]):1,re=R(.887,.949,Z)*R(.053,.022,ae),le=R(.349,.397,G)*R(.445,.404,G),ve=R(.342,.36,G)*R(.382,.362,G)*R(.018,.006,ae),ke=Q*me*ye*(H+.0028*R(.325,.301,G)+re*(.0036*le-.0037*ve));ke>0&&ie.push({k:3*C,amount:ke})}const ne=Ga(o),oe=zc(o),ee=qc(o,S),I=Yc(o,b,y,u,g,A,S),j=512,q=Math.ceil(p/j),$=j*q*4,W=new Float32Array($*4),he=new Ln(W,j,q*4,xa,Mn);function de(C,ae,G){const Z=d.array,Q=l.array,me=G.shape(C),ye=f.array,re=.172*we(0,C.jaw);for(let le=0;le<p;le++){let ve=0,ke=0,Ie=0,Pe=0,Me=0,Ge=0,Le=0,ge=0,ce=0,ze=0,Ee=0,Oe=0;for(let dt=le*8,ut=dt+v[le];dt<ut;dt++){const He=L[k[dt]].m.elements,Ve=M[dt];ve+=He[0]*Ve,ke+=He[1]*Ve,Ie+=He[2]*Ve,Pe+=He[4]*Ve,Me+=He[5]*Ve,Ge+=He[6]*Ve,Le+=He[8]*Ve,ge+=He[9]*Ve,ce+=He[10]*Ve,ze+=He[12]*Ve,Ee+=He[13]*Ve,Oe+=He[14]*Ve}const Be=le*3,lt=le*4;let Xe=me[Be],je=me[Be+1],Ue=me[Be+2];if(N[le]){const dt=re*N[le],ut=je-.369,He=Ue-.766;je=.369+ut*Ye(dt)-He*xe(dt),Ue=.766+He*Ye(dt)+ut*xe(dt)}Z[Be]=Xe*ve+je*Pe+Ue*Le+ze,Z[Be+1]=we(Xi-.006,Xe*ke+je*Me+Ue*ge+Ee),Z[Be+2]=Xe*Ie+je*Ge+Ue*ce+Oe,Xe=ye[Be],je=ye[Be+1],Ue=ye[Be+2],Q[Be]=Xe*ve+je*Pe+Ue*Le,Q[Be+1]=Xe*ke+je*Me+Ue*ge,Q[Be+2]=Xe*Ie+je*Ge+Ue*ce,Xe=_[Be],je=_[Be+1],Ue=_[Be+2],W[lt+2*$]=Xe*ve+je*Pe+Ue*Le,W[lt+2*$+1]=Xe*ke+je*Me+Ue*ge,W[lt+2*$+2]=Xe*Ie+je*Ge+Ue*ce,W[lt+2*$+3]=0}X(C),F(C),B(C),C.meet?.press&&Jc(Z,C),G.brush.press(C),U(W,$,()=>{C.maddie&&C.lie&&D(Z,C.lie,C.motion),oe(C,b),a.pose(C,b);const le=b.m.elements;for(const{k:ve,amount:ke}of ie)Z[ve]+=le[4]*ke,Z[ve+1]+=le[5]*ke,Z[ve+2]+=le[6]*ke},C),J.m.multiplyMatrices(b.m,te),O(C,J),i(C,A,W,$),ee(C,W,$),ae?.apply(!0),I(W),d.needsUpdate=l.needsUpdate=he.needsUpdate=!0}o.boundingSphere=new yi(Ae(),2.9);const ue={lastRoot:Ae(),lastTime:void 0,shape:w,tail:S,brush:ne};function fe(){const C={lastRoot:Ae(),lastTime:void 0,shape:ei(r.array),legs:A.map(G=>Hs(G.side,G.fore,G.bones)),tail:ni(S.bones),brush:Ga(o)},ae=A.map(G=>G.foot.p.clone());return{brush:C.brush,pose(G,Z,Q){for(let me=0;me<A.length;me++)A[me]=C.legs[me],A[me].foot.pos.copy(ae[me]);pe(G,Z,Q,C);for(let me=0;me<A.length;me++)ae[me].copy(A[me].foot.pos)}}}function pe(C,ae,G=!0,Z=ue){const{lastRoot:Q,lastTime:me}=Z,{time:ye,sit:re,lie:le,sleep:ve,walk:ke,stretch:Ie,phase:Pe,breath:Me,lift:Ge}=C,Le=C.resident&&me!==void 0&&(ye-me>ae+.05||ye<me||Q.distanceToSquared(C.pos)>.25);if(Le)for(const Ne of A)Lo(Ne.planted.copy(Ne.foot.p),C.heading).add(C.pos);Z.lastTime=ye,Q.copy(C.pos);const ge=C.leap?Wc(C.leap):C.defense?Zc(C):C.litter?o0(C):C.meet?.hop?Qc(C.meet.hop):C.meet?.body;m.setScalar(1.05+.114*R(2.3,.5,C.age??5));const ce=C.motion,ze=Pe*pn,Ee=ke*xe(ze)*.031,Oe=pn*(ce.cycle-.52),Be=pn*(ce.cycle-.28),lt=ke*(1-.45*R(1.4,2.7,ce.cadence)),Xe=lt*Ye(Oe),je=lt*Ye(Be),Ue=we(-1,Ce(1,C.yawRate*.475))*ke,dt=lt*xe(Oe-.52),ut=.032*ce.weight+.034*ce.offset+(C.meet?.tilt||0),He=ce.inspect*(.87+.13*xe(ye*14)),Ve=ce.listen*(1-.57*ke),Lt=.088*(1-le)*(1-Ie)*(1-ce.waking),vt=Me*.012,Nt=ce.shimmy,tt=.086*ce.drive-.058*ce.draw+.063*ce.burst-.033*ce.coil+(C.meet?.thrust||0),bt=.045*ce.drive+.021*ce.draw+.033*ce.coil+.091*ce.brake,Je=.045*ce.burst-.074*ce.coil-.012*ce.brake,it=ce.restSide*Qn(C),wt=C.maddie&&ce.hipLoad||0,_e=ge?.sideStep??0;y.set(Ae(_e-.01*it+.067*Nt+.034*je-.04*ce.shift+.052*ce.settle-ut*.52+.022*wt*ce.restSide,.04+Lt*(1-re)+.194*ce.raise-.078*ce.trail-.532*re-.54*le-.019*wt-.113*C.crouch-.017*ce.draw+Je+.018*lt*Ye(2*Be)+Ge*.115+(ge?.hipY??0),-.31-zn+re*.201+.076*le-.036*ce.raise-.089*ce.trail+.038*ce.follow-.026*ce.burst-.029*ce.coil+.042*ce.brake+(ge?.hipZ??0)),Ao((ge?.hipPitch??ge?.pitch??0)+.49*ce.raise-.23*ce.trail-re*.49+Ge*.116,-Ee*1.5-.085*ce.settle-.096*Nt-.019*it,.014*it+.092*ce.settle-.92*ut-.126*Nt)),C.meet?.press&&oi(y,C.meet.press.hip);const ot=Qn(C),Yt=ot*R(.48,1.63,be(C.yaw)),mt=Yt*Math.sign(C.yaw),Ke=ce.seatLoad*ot,Ot=ce.offerChin*ot,_t=.082*Ke+.023*ce.pressSide*ot,pt=.018*ot+.054*Ot+.027*be(Ke),At=C.deckTuck||0,Et=C.maddie?R(.86,.998,le)*(1-.64*ve):0,ht=wt*(1-.64*ve),xo=.04+Lt+(ra-.019)*ot+vt-.453*le-.036*ve*le-.297*ce.waking-.379*Ie-.023*ce.brace+.024*ce.arch-.086*He*(1-.24*ot)-.179*C.crouch+.014*lt*Ye(2*Oe)-At*(.036*ot+.013*le)-.052*ht,ao=.41+zn-si*ot-.049*re-.001*le-.092*Ie-.024*ce.brace+.075*ce.forward+.049*He-At*(.031*ot+.072*le);g.set(Ae(_e+.039*Xe-.009*Nt+.055*ce.shift+ut+.019*Ve+.04*Ue+.017*ce.rollIn+.029*ce.leanOn+_t+.029*mt+.028*ht*ce.restSide,xo+(ge?.chestY??0)-bt+.015*ce.advance+.012*Ot-.023*be(Ke),ao+(ge?.chestZ??0)+tt+.029*ce.advance+pt),Ao((ge?.chestPitch??ge?.pitch??0)+.057*ce.drive-.068*Ot-re*.38-.077*ot+Ie*.66-.12*ce.arch,Ee*1.4-.094*ce.rollIn+.112*Ve+.095*Ue+.033*Nt+.171*Ke+.142*mt,C.lean*.074-.153*Ke-.059*ce.rollIn-.082*ce.shift-ut+.071*ce.settle-.049*ce.leanOn-.078*Ue+.061*dt),Ae(1+Me*.025,1+vt,1)),C.meet?.press&&oi(g,C.meet.press.chest);const De=Rn(y.pos,g.pos,.48);De.y+=ge?.arch??0,De.y+=.066*re+.078*ce.arch-.067*ce.raise+.047*le+.036*Ge+.028*wt+.045*C.crouch,De.y+=.055*ce.coil-.061*ce.burst+.069*ce.brake,De.z-=.019*re+.014*ot,De.y-=.032*ot,De.x-=.049*ce.settle+.031*Ke+.011*it+.029*wt*ce.restSide,De.y+=.012*ot,De.z-=.013*ot,u.set(De,Ao((ge?.pitch??0)-.6*re+.08*ot+.73*Ie-.16*ce.trail+.103*Ge,.062*mt,0),Ae(1+vt+.104*re+.051*ot+.104*le,1+vt+.082*re+.047*ot+.187*le,1.26-.205*re-.073*le));const nt=Ae(.53*Ee+.086*Ue+C.lean*.087+.058*ce.shift+ut+.069*Ve,.417+Lt+.041*re-.564*le-.362*ce.waking-.598*ce.bow-.145*He+.036*be(ce.interest)+.036*ce.arch-.263*ve-.23*C.crouch+vt*.79-.024*ke+.022*ke*xe(2*ze)+C.chin*.055+C.nudge*.023,.692+zn-.102*re+.047*le+.078*ce.waking+.118*ce.reach-.205*ce.bow+.071*ce.forward+.056*He-.045*be(Ve)+.031*ve+.042*C.crouch+C.nudge*.043),Po=ot-Yt;nt.y+=(ra+.028)*ot-(.045-.022*ce.interest)*Po,nt.z-=ot*(si+.046)-.042*Po,nt.y-=.073*Et,nt.z-=.062*Et,nt.x+=.021*ce.restSide*Et,nt.y-=At*(.112*ot+.036*le),nt.z-=At*(.031*ot+.113*le),nt.x+=.009*ce.leanOn+.86*_t+.075*mt,nt.z-=.13*Yt;const vo=R(.052,.475,C.pitch)*Yt;nt.x+=.06*vo*Math.sign(C.yaw),nt.y+=.024*Yt+.065*vo,nt.y-=.014*be(Ke),nt.z+=.86*pt,nt.z+=.014*ce.advance,nt.y-=.63*bt+.009*ce.follow,nt.z+=.78*tt+.024*ce.follow;const Do=(C.drawBack||0)*(1-ce.drive*.31)*(1-le);nt.z-=.065*Do,nt.y-=.021*Do,ce.leadReach&&(nt.z+=.064*ce.leadReach,nt.y+=.032*ce.leadReach);const lo=Ao(C.pitch-(ce.leadPitch||0)-C.chin*.19+.24*ve+.027*Ie+.039*ke*xe(ze*2-.48),C.yaw,-C.lean*.24+C.roll-.136*ce.tilt);ge&&(nt.x+=_e*.86,nt.y+=ge.headY,nt.z+=ge.headZ,lo.slerp(Ao(ge.gaze),ge.focus*(1-(C.stationLook?.weight||0))));const bo=R(.42,.993,ve)*le;if(nt.x+=(C.maddie?-.019:.021)*ce.restSide*bo,nt.y-=(.009+.757*vt)*bo,nt.z-=.023*bo,C.meet?.head){const{head:Ne,yaw:rt,pitch:Ft}=C.meet,xt=C.stationLook?.weight||0,ft=Ao(Te(Ft,C.pitch,xt),Te(rt,C.yaw,xt),Ne.roll),Bt=Ae(Ne.lateral,Ne.up,Ne.forward).multiply(m).applyQuaternion(ft);nt.lerp(Ae(Ne.x,Ne.y-.727,Ne.z).sub(Bt),Ne.weight),lo.slerp(ft,Ne.weight)}b.set(nt,lo,m),le&&(ce.muzzle??=Ae(),Lo(ce.muzzle.set(0,.344+H,.849).applyMatrix4(b.m),C.heading).add(C.pos),ce.muzzle.y+=t.parent?.position.y??.727);const $e=Ao(C.pitch*.35+.24*ve+.58*Ie-.18*re,C.yaw*.41+.092*mt,-C.lean*.11+.39*C.roll);ge&&$e.slerp(Ao(.61*ge.pitch+.39*ge.gaze),ge.focus),x.set(Rn(g.pos,nt,.54),$e);for(let Ne=0;Ne<2;Ne++){const rt=z[Ne],Ft=T[Ne],xt=Ne?1:-1,ft=C.ears[Ne],{swivel:Bt,fold:St,bend:ko}=typeof ft=="number"?{swivel:.81*ft,fold:ft,bend:0}:ft,Mo=we(0,xt*(ce.leadEar||0)),go=lo.clone().multiply(Ao(-.068*Bt-.198*St+.083*Mo,xt*(Bt+.159*Mo),xt*(.12*Bt-.61*St+.074*Mo)));ge?.fold&&go.multiply(Ao(-.236*ge.fold,xt*.61*ge.fold,-xt*.56*ge.fold)),rt.set(rt.p.clone().applyMatrix4(b.m),go,m),Ft.set(Ft.p.clone().applyMatrix4(rt.m),go.multiply(Ao(-ko*.88-.068*St,0,-xt*(ko+.131*St))),m)}for(const[Ne,rt]of A.entries())rt.solve(C,rt.fore?g:y,ae,A[Ne^2],ge,Le);const Ze=le&&ce.lounge?v0(ce,L,S,o,W,$):null;Z.tail.update(y,C,ae,Ze?.pelvis,ge,Le),G?de(C,Ze,Z):(ee(C),Ze?.apply(!1))}function se(C){const{a:ae,b:G,c:Z}=C.face,Q=t.worldToLocal(C.point.clone()),me=Ae();hr.getBarycoord(Q,Ae().fromBufferAttribute(d,ae),Ae().fromBufferAttribute(d,G),Ae().fromBufferAttribute(d,Z),me);const ye=le=>Ae().fromBufferAttribute(le,ae).multiplyScalar(me.x).addScaledVector(Ae().fromBufferAttribute(le,G),me.y).addScaledVector(Ae().fromBufferAttribute(le,Z),me.z),re=me.x*P[2*ae]+me.y*P[2*G]+me.z*P[2*Z];return{point:Q,rest:ye(r),tail:re>.5,current:()=>ye(d),normal:()=>ye(l).normalize()}}return{resident:fe,surface:o,brush:ne,lips:n,toeOcclusion:h,texture:he,rows:q,pose:pe,legs:A,tail:S,head:b,hip:y,chest:g,bindHit:se,rest:r,normal:f,strand:_}}const Ys=new WeakMap,ca=144;function M0(t,o){if(Ys.has(t))return Ys.get(t);const s=[],n=new Int32Array(o.count);for(let a=0;a<t.count;a+=ca){const e=Math.min(a+ca,t.count),i=[];for(let c=a;c<e;c++){const h=t.getX(c);n[h]!==a+1&&(n[h]=a+1,i.push(h))}s.push({start:a,vertices:i})}return Ys.set(t,s),s}const Gs=new WeakMap;function z0({coatSite:t,bindPoint:o}){if(Gs.has(t))return Gs.get(t);const s=[[],[]],n=[];for(let e=0;e<t.count;e++)t.getX(e)===-2&&s[o.getX(e)>0?1:0].push(e);for(const[e,i]of s.entries()){const c=i.length,h=(d,l,r)=>e?n.push(d,l,r):n.push(d,r,l);for(let d=0;d<c/2;d++){const l=i[d],r=i[d+1],f=i[c-d-1],p=i[(c-d)%c];r!==f&&h(l,r,f),l!==p&&h(l,f,p)}}const a=new ur(n,1);return Gs.set(t,a),a}function l1(t){const{index:o,attributes:s,boundingSphere:n}=t.geometry,a=s.position,e=M0(o,a).map(({start:f,vertices:p})=>({start:f,vertices:p,box:new va})),i=new Fo().setIndex(o);i.attributes=s,i.boundingSphere=n;const c=new co(i,t.material),h=new dr,d=new Dt,l=new at;let r=-1;return(f,p=!1)=>{if(!f.layers.test(t.layers))return;if(r!==a.version){for(const{vertices:y,box:u}of e){u.makeEmpty();for(let g=0;g<y.length;g++)u.expandByPoint(l.fromBufferAttribute(a,y[g]));u.expandByScalar(1e-8)}r=a.version}c.matrixWorld.copy(t.matrixWorld),c.material=t.material,h.copy(f.ray).applyMatrix4(d.copy(t.matrixWorld).invert());const w=[];for(const{start:y,box:u}of e)h.intersectsBox(u)&&(i.setDrawRange(y,ca),c.raycast(f,w));if(p&&(i.setIndex(z0(s)),i.setDrawRange(0,i.index.count),c.raycast(f,w),i.setIndex(o)),!w.length)return;const m=w.sort((y,u)=>y.distance-u.distance)[0];return m.object=t,m}}function h1(t){const o=new mr(t,t,wi);return o.minFilter=o.magFilter=$t,o.compareFunction=gr,new mo(t,t,{depthTexture:o,minFilter:so,magFilter:so})}function f1(t){const{sun:o,walls:s}=t,n=t.openings.filter(l=>l.kind==="door"),a=s.filter(l=>l.outer&&l.kind!=="overhead"&&l.kind!=="wall").map(l=>{const{low:r,top:f}=pr(l.kind,l.vertical?l.z1-l.z0:l.x1-l.x0),p=l.vertical?l.z1-l.z0:l.x1-l.x0;return{w:l,low:r,top:f,area:p*(f-r),x:(l.x0+l.x1)*.5,z:(l.z0+l.z1)*.5}}),e=o.position.clone().sub(o.target.position).normalize(),i={sunDepth:{value:null},sunMatrix:{value:o.shadow.matrix},litRoom:{value:0},key:{value:e}};function c(l,r,f){const p=r-l.x,w=f-l.z;for(const m of s){const y=m.vertical?((m.x0+m.x1)*.5-l.x)/p:((m.z0+m.z1)*.5-l.z)/w;if(!(y>0&&y<1-1e-6))continue;const u=m.vertical?l.z+w*y:l.x+p*y;if(m.vertical?u>=m.z0&&u<=m.z1:u>=m.x0&&u<=m.x1)return!1}return!0}function h(l,r,f){const p=l.vertical?f.x:f.z,w=(l.vertical?(l.x0+l.x1)*.5-r.x:(l.z0+l.z1)*.5-r.z)/p;if(!(w>0))return-1;const m=l.vertical?r.z+w*f.z:r.x+w*f.x;return(l.vertical?m>l.z0&&m<l.z1:m>l.x0&&m<l.x1)?w:-1}function d(){const l=new at(0,1,0),r=new at,f=new at,p={value:0},w={...i,skyAxis:{value:l},skyWeight:p};let m=-1/0,y=0;function u(g,x){if(x-m<.033&&x>=m)return y;const b=m>x?1:1-Math.exp(-12*(x-m));m=x;let z=0,T=0;r.set(0,1e-4,0);for(const{w:A,low:S,top:L,area:k,x:M,z:v}of a){f.set(M-g.x,(S+L)*.5-g.y,v-g.z);const _=f.length();if(_>31)continue;const E=Math.abs(A.vertical?f.x:f.z)/_;if(E<.02)continue;const P=h(A,g,e);if(P>0){const D=g.y+P*e.y;D>S&&D<L&&c(g,g.x+P*e.x,g.z+P*e.z)&&!n.some(U=>{const X=h(U,g,e);return X>0&&X<P&&g.y+X*e.y>yr})&&(T=1)}if(!c(g,M,v))continue;const F=E*k/(_*_+.24*k);z+=F,r.addScaledVector(f,F/_)}return l.lerp(r.normalize(),b).normalize(),p.value+=(Math.min(1.15,z*.69)-p.value)*b,y+=(T-y)*b,y}return{uniforms:w,update:u}}return{uniforms:i,daylight:d,refresh(){i.sunDepth.value=o.shadow.map?.depthTexture,i.litRoom.value=+!!i.sunDepth.value}}}const Wi=`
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
`,ho=768;function T0(t,o,s){const n=new Io,a=new wr,e=new mn(s.z/-s.x,s.y/-s.x),i=new Map,c=new va;for(const m of o){if(!m.castShadow||m.material.transparent)continue;m.updateWorldMatrix(!0,!1);const y=m.geometry;if(y.boundingBox||y.computeBoundingBox(),c.copy(y.boundingBox).applyMatrix4(m.matrixWorld),c.min.x>-4.05||c.max.y<.1)continue;const u=m.material.alphaTest>0?m.material.map:null;i.has(u)||i.set(u,new jt({uniforms:{slope:{value:e},mask:{value:u}},side:Eo,toneMapped:!1,depthWrite:!1,depthTest:!1,vertexShader:`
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
     }`}));const g=new co(y,i.get(u));g.matrix.copy(m.matrixWorld),g.matrixAutoUpdate=!1,g.frustumCulled=!1,n.add(g)}const h=new mo(ho,ho,{depthBuffer:!1}),d=new Uint8Array(ho*ho*4),l=t.getRenderTarget();n.background=new wo(16777215);try{t.setRenderTarget(h),t.render(n,a),t.readRenderTargetPixels(h,0,0,ho,ho,d)}finally{t.setRenderTarget(l),h.dispose();for(const m of i.values())m.dispose()}const r=new Uint8Array(ho*ho),f=new Uint8Array(r.length);for(let m=0;m<r.length;m++)r[m]=d[m*4];const p=(m,y,u)=>{for(let g=0;g<ho;g++){let x=0;const b=g*ho;for(let z=-u;z<ho;z++)x+=m[b+Math.min(ho-1,z+u)],z>u&&(x-=m[b+z-u-1]),z>=0&&(y[g+z*ho]=Math.round(x/(u+1+Math.min(z,u))))}};for(const m of[7,8,8])p(r,f,m),p(f,r,m+3);const w=new Ln(r,ho,ho,Ls);return w.minFilter=w.magFilter=$t,w.needsUpdate=!0,w}function ai(t,o,s){const{width:n,height:a,data:e}=t.image,i=Math.min(n-1.001,Math.max(0,n*o-.5)),c=Math.min(a-1.001,Math.max(0,a*s-.5)),h=Math.floor(c)*n+Math.floor(i),d=l=>Ho.lerp(e[l],e[l+1],i%1);return Ho.lerp(d(h),d(h+n),c%1)/255}function A0(t,o){const s=t.windowMap.value;if(!s)return 1;const n=o.z-(o.x+7.96)*2.21/8,a=o.y+(o.x+7.96)*6.26/8,e=(n+5)*.1,i=a*.1,c=t.canopyShift.value,h=ai(t.canopyMap.value,e+.1*c.x*(.92+.13*n),i+.1*c.y*(.92+.13*a));return ai(s,e,i)*(1-.94*h)}function d1(t,o,s,n){const a=new mo(512,512,{type:uo,generateMipmaps:!0,minFilter:cn,magFilter:$t}),e=new en(-7,7,7,-7,.01,3);return e.position.y=2,e.up.set(0,0,-1),e.lookAt(0,0,0),e.layers.set(7),t.traverse(i=>{(i.isLight||i.material===o||i.material===s)&&i.layers.enable(7)}),{texture:a.texture,update(i){const c=i.getRenderTarget();try{n.update(i),i.setRenderTarget(a),i.render(t,e)}finally{i.setRenderTarget(c)}}}}const S0=`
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
`,Ms=64,gs=384;function R0(t,o=!0){const s=()=>new mo(Ms,Ms,{depthBuffer:!1,type:uo,minFilter:$t,magFilter:$t});let n=s(),a=s();const e={lastRoom:{value:n.texture},thisRoom:{value:a.texture},exposureStep:{value:1}},i=new Io,c=new en(-1,1,1,-1,.1,2),h=new at,d=[];for(let m=0;m<gs;m++){const y=1-(m+.5)*2/gs,u=Math.sqrt(1-y*y),g=m*2.39996323;d.push(Math.cos(g)*u,y,Math.sin(g)*u,0)}const l=new Ln(new Float32Array(d),gs,1,xa,Mn);l.needsUpdate=!0;const r=new jt({defines:o?{SUNROOM:1}:{},uniforms:{room:{value:t},at:{value:h},rays:{value:l}},depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
   uniform samplerCube room;
   uniform sampler2D rays;
   uniform vec3 at;
   void main(){
    vec2 st=(gl_FragCoord.xy-.5)/${Ms-1}.*2.-1.;
    vec3 n=vec3(st,1.-abs(st.x)-abs(st.y));
    n.xy-=sign(st)*max(0.,-n.z);
    n=normalize(n);
    vec3 sum=vec3(0.);
    float sky=0.,glass=0.,total=0.;
    for(int i=0;i<${gs};i++){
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
   }`}),f=new co(new xi(2,2),r);f.frustumCulled=!1,i.add(f);let p=-1,w=!1;return{uniforms:e,update(m,y,u){if(u){const g=m.getRenderTarget(),x=n;n=a,a=x,h.copy(u);try{m.setRenderTarget(a),m.render(i,c)}finally{m.setRenderTarget(g)}e.lastRoom.value=n.texture,e.thisRoom.value=a.texture,p>=0&&(w=!0),p=y}e.exposureStep.value=w?Ho.smoothstep(y-p,0,.386):1}}}const Ki=`
uniform sampler2D lastRoom,thisRoom;
uniform float exposureStep;
vec4 irradiance(vec3 n){
 vec2 p=n.xy/max(.0001,dot(abs(n),vec3(1.)));
 if(n.z<0.)p=(1.-abs(p.yx))*mix(vec2(-1.),vec2(1.),step(vec2(0.),p));
 vec2 uv=.5+p*(.5-.5/${Ms}.);
 return mix(textureLod(lastRoom,uv,0.),textureLod(thisRoom,uv,0.),exposureStep);
}
`,la=S0+Ki+`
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
`,Mt=192,Zi=Mt/16;function L0(t,o){const s=new Uint8Array(Mt*Mt*Mt*4),n=new Uint8Array(Mt*Mt*Mt),a=[],e=new at(8,.25,8),i=o.clone().normalize(),c=new at,h=c.clone(),d=c.clone(),l=c.clone();for(const w of t){const{material:m,geometry:y}=w;if(!w.castShadow||m.transparent)continue;w.updateWorldMatrix(!0,!1);const u=y.attributes.position,g=y.index?.array,x=m.vertexColors&&y.attributes.color,b=m.color.clone();m.name.includes("leaves")?b.setRGB(.07,.16,.034):m.name.includes("pot")?b.setRGB(.24,.088,.04):m.name.includes("sofa")||m.name.includes("chair")?b.setRGB(.135,.078,.042):m.name.includes("table")?b.setRGB(.27,.125,.055):m.map&&b.multiply(new wo().fromArray(m.userData.meanAlbedo??[.29,.19,.123]));const z=m.alphaTest>0?86:255,T=(A,S)=>A.fromBufferAttribute(u,g?g[S]:S).applyMatrix4(w.matrixWorld).add(e).multiplyScalar(Zi);for(let A=0,S=g?.length??u.count;A<S;A+=3){T(c,A),T(h,A+1),T(d,A+2),h.sub(c),d.sub(c);const L=l.crossVectors(h,d).normalize().dot(i),k=Math.round(255*(m.side===Eo?Math.abs(L):Math.max(0,L))),M=g?g[A]:A,v=z*Math.min(.92,b.r*(x?x.getX(M):1)),_=z*Math.min(.92,b.g*(x?x.getY(M):1)),E=z*Math.min(.92,b.b*(x?x.getZ(M):1)),P=Math.max(1,Math.ceil(1.4*h.length())),F=Math.max(1,Math.ceil(1.4*d.length()));for(let D=0;D<=P;D++){const U=D/P,X=c.x+U*h.x,B=c.y+U*h.y,N=c.z+U*h.z;for(let O=0;O<=(1-U)*F;O++){const H=O/F,te=Math.floor(X+d.x*H),J=Math.floor(B+d.y*H),ie=Math.floor(N+d.z*H);if(te<0||te>=Mt||J<0||J>=Mt||ie<0||ie>=Mt)continue;const ne=4*(te+Mt*(J+Mt*ie));if(!s[ne+3])a.push(ne);else if(n[ne>>2]>k)continue;n[ne>>2]=k,s[ne]=v,s[ne+1]=_,s[ne+2]=E,s[ne+3]=z}}}}const r=i.y/-i.x,f=i.z/-i.x;for(const w of a){const m=w/4%Mt,y=Math.floor(w/(4*Mt))%Mt,u=Math.floor(w/(4*Mt*Mt));let g=n[w>>2]/255;for(let x=2;g>.03&&x<=m;x++){const b=Math.round(y+r*x),z=Math.round(u+f*x);if(b>=Mt||z<0||z>=Mt){g=0;break}const T=s[4*(m-x+Mt*(b+Mt*z))+3];g*=1-T/255}s[w]*=.22+.78*g,s[w+1]*=.22+.68*g,s[w+2]*=.22+.59*g}const p=new vi(s,Mt,Mt,Mt);return p.minFilter=cn,p.magFilter=$t,p.generateMipmaps=!0,p.needsUpdate=!0,p}function _0(){const o=document.createElement("canvas");o.width=o.height=768;const s=o.getContext("2d");let n=9314;const a=()=>(n=Math.imul(n,48271)>>>0)/4294967296;s.scale(768/10,768/10),s.translate(5,0),s.strokeStyle=s.fillStyle="white",s.lineCap="round";function e(r,f,p,w,m){const y=r+w*Math.cos(p),u=f+w*Math.sin(p);if(s.lineWidth=.035*w+.006*m,s.beginPath(),s.moveTo(r,f),s.quadraticCurveTo((r+y)*.5,(f+u)*.5+.091*w,y,u),s.stroke(),m<2)for(let g=0;g<11;g++){const x=a()*2*Math.PI,b=.047+.083*a(),z=.356*Math.sqrt(a());s.beginPath(),s.ellipse(y+z*Math.cos(x),u+z*Math.sin(x),b,b*(.3+.36*a()),x,0,2*Math.PI),s.fill()}m&&(e(y,u,p+.13+.51*a(),w*(.55+.22*a()),m-1),e(y,u,p-.12-.62*a(),w*(.58+.17*a()),m-1))}e(-5.11,4.08,.69,1.58,5),e(-5.12,7.39,.22,1.21,4),e(5.23,3.16,2.41,1.86,5),e(3.51,10.21,-2.18,1.38,5);const i=s.getImageData(0,0,768,768).data,c=new Uint8Array(768*768),h=new Uint8Array(c.length);for(let r=0;r<c.length;r++)c[r]=i[r*4+3];function d(r,f,p){for(let w=0;w<768;w++){const m=w*768;let y=0;for(let u=-p;u<768;u++)y+=r[m+Math.min(u+p,767)],u>p&&(y-=r[m+u-p-1]),u>=0&&(f[w+768*u]=y/(p+1+Math.min(p,u)))}}for(const r of[4,4,5])d(c,h,r),d(h,c,r);const l=new Ln(c,768,768,Ls);return l.minFilter=l.magFilter=$t,l.needsUpdate=!0,l}const as=`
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
`,E0=as+`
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
  vec3 coord=(p+vec3(8.,.25,8.))*${Zi}.+n*1.1;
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
`;function u1(t,o,s){const n={windowMap:{value:null},windowReady:{value:0},canopyMap:{value:_0()},canopyShift:{value:new mn}},a=new vi(new Uint8Array(4),1,1,1);a.needsUpdate=!0;const e=[],i=new Set,c={value:a},h=d=>{d.traverse(l=>{if(!l.isMesh||!l.material.isMeshStandardMaterial)return;e.push(l);const r=l.material;if(i.has(r))return;i.add(r);const f=r.onBeforeCompile,p=r.customProgramCacheKey();r.customProgramCacheKey=()=>p+"-room",r.onBeforeCompile=function(w,m){f.call(this,w,m),w.uniforms.daylight=c,Object.assign(w.uniforms,n),w.vertexShader=`varying vec3 chamber;
`+w.vertexShader.replace("#include <project_vertex>",`
     #include <project_vertex>
     chamber=(modelMatrix*vec4(transformed,1.)).xyz;
    `),w.fragmentShader=E0+w.fragmentShader.replace("#include <aomap_fragment>",`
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
    `)}})};for(const d of t.children)h(d);return{register:h,uniforms:n,bake(){c.value=L0(e,o.position),a.dispose(),n.windowMap.value=T0(s,e,o.position),n.windowReady.value=1},wind(d){n.canopyShift.value.set(.98+.041*Math.sin(.46*d)+.018*Math.sin(1.27*d),-.32+.027*Math.sin(d*.63+.24))}}}function F0(t,o){const s=new xr(384,{type:uo,generateMipmaps:!0,minFilter:cn}),n=R0(s.texture),a=new vr(.032,36,s);let e=-1,i=-1;const c=new at(100,100,100),h=new at;return{tex:s.texture,uniforms:n.uniforms,capture(d,l,r){n.update(d,l.time),h.set(0,.474,.83).applyMatrix4(r);const f=o.children.length;if(e>=0&&l.time-e<.45||i===f&&l.time>2.2&&h.distanceToSquared(c)<.57)return;a.position.copy(h);const p=t.visible,w=d.shadowMap.autoUpdate;try{t.visible=!1,d.shadowMap.autoUpdate=!1,a.update(d,o)}finally{t.visible=p,d.shadowMap.autoUpdate=w}n.update(d,l.time,h),e=l.time,i=f,c.copy(h)}}}const I0=`
 centroid varying vec3 at,worldPoint;
 void main(){
  at=position;worldPoint=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(at,1.);
 }`,P0=Ki+`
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
 mat2 yaw=turn(side*gaze.x-${Es-Di}-gaze.z);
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
}`,ii=new WeakMap;function C0(t){const o=ii.get(t);if(o){const a=new Fo().setIndex(o.index);for(const[e,i]of Object.entries(o.attributes))a.setAttribute(e,i);return a}const s=new wa(.0515,192,144),n=s.attributes.position;for(let a=0;a<n.count;a++){if(n.getZ(a)<=0)continue;const e=Math.max(0,1-(n.getX(a)**2+n.getY(a)**2)/.0398**2);n.setZ(a,n.getZ(a)+.0034*e*e)}return s.computeVertexNormals(),t&&ii.set(t,s),s}function p1(t,o,s,n,a,e,i=[1,1,1]){const c=C0(a),h=a??F0(t.parent,s),d=[-1,1].map(m=>{const y=new Ln(new Float32Array(514),257,1,ba,Mn);y.minFilter=y.magFilter=so;const u={...e?.uniforms??n,...h.uniforms,rimTex:{value:y},side:{value:m},nasalShift:{value:0},adult:{value:0},blink:{value:0},dilation:{value:.34},gaze:{value:new at},orient:{value:new gi},irisTone:{value:new at(...i)},irisTex:{value:o},room:{value:h.tex}},g=new jt({uniforms:u,vertexShader:I0,defines:e?{HOUSE:1}:{},fragmentShader:(e?Wi:as)+P0}),x=new co(c,g);return x.name="Cornea and anterior chamber",x.position.set(za*m,os,$n-.0018*m),x.rotation.y=m*Es,x.scale.x=m,x.updateMatrix(),t.add(x),{side:m,ball:x,u}}),l=new Dt,r=new at,f=new at;let p=0;function w(m,y,u,g,x=1){h.capture(u,m,y);const b=Math.max(0,Math.min(.1,m.time-p));r.setFromMatrixColumn(y,2).normalize();const z=Math.max(0,e?r.dot(e.uniforms.key.value):-.78*r.x+.618*r.y-.19*r.z);f.set(0,os,$n+.051).applyMatrix4(y);const T=e?e.update(f,m.time):A0(n,f),A=Math.max(.23*m.alert,.157*(m.attention??0))+.12*(m.hunt?.load||0),S=Math.max(0,e?e.uniforms.skyWeight.value*r.dot(e.uniforms.skyAxis.value):-.893*r.x+.447*r.y),L=.31*S+(.23+.46*T)*z,k=.418*L/(L+.366),M=m.maddie?.077*L/(.11+L):0,v=Math.min(.9,.491+A*(1-.25*S)+.028*m.pleasure-k-M+.01*m.breath),_=g?1-x:0,E=_?m.gazeX+_*(g.gazeX-m.gazeX):m.gazeX,P=_?m.gazeY+_*(g.gazeY-m.gazeY):m.gazeY;for(const{u:F,side:D,ball:U}of d){F.adult.value=+!!m.maddie;const X=$n-.0018*D+(m.maddie?Bi:0);U.position.z!==X&&(U.position.z=X,U.updateMatrix()),l.multiplyMatrices(y,U.matrix),r.setFromMatrixColumn(l,2),F.orient.value.setFromMatrix4(l).multiplyScalar(1/r.length());const B=v<F.dilation.value?5.9:2.7;F.dilation.value+=(v-F.dilation.value)*(1-Math.exp(-b*B));const N=na(m,D);F.blink.value=_?N+_*(na(g,D)-N):N,F.nasalShift.value=Oi(F.blink.value);const O=F.rimTex.value;for(let H=0;H<=256;H++){const[te,J]=Vi(H/128-1,F.blink.value,D,P,m.maddie);O.image.data[H*2]=te,O.image.data[H*2+1]=J}O.needsUpdate=!0,F.gaze.value.set(E*Ci,P*Ni(m.track)-ji,m.vergence??0)}p=m.time}return Object.assign(w,{room:h.uniforms})}function j0(t,o,s,n){const a=o.geometry,e=1536,i=new mo(e,e,{type:uo,format:ba,minFilter:cn,magFilter:$t,generateMipmaps:!0}),c=new en(-1.88,1.88,1.88,-1.88,.1,5.3),h=new Io;h.background=new wo(16777215);const d=`
  void main(){
   float d=gl_FragCoord.z*2.-1.;
   gl_FragColor=vec4(d,d*d,0.,1.);
  }`;function l(L,k){const M=new jt({uniforms:s,vertexShader:k,fragmentShader:d,side:Eo,toneMapped:!1}),v=new co(L,M);return v.frustumCulled=!1,h.add(v),v}const r="void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";l(t.geometry,r);const f=t.getObjectByName("Tongue curl"),p=l(f.geometry,r);p.matrixAutoUpdate=!1;const w=new _s;for(const[L,k]of Object.entries(a.attributes))w.setAttribute(L,k);w.setIndex(a.index),w.instanceCount=Math.min(368e3,a.instanceCount);const y=(L=>n.slice(0,n.indexOf(" vec4 view="))+`
    vec4 v=modelViewMatrix*vec4(h,1.);
    vec3 t=mat3(modelViewMatrix)*tangent;
    v.xy+=normalize(vec2(-t.y,t.x)+vec2(.0001))*position.x*${L};
    gl_Position=projectionMatrix*v;
  }`)(".00125*(1.-.8*u)");l(w,y);const u=new Dt,g=new co(new xi(2,2),new jt({vertexShader:"void main(){gl_Position=vec4(2.,2.,2.,1.);}",fragmentShader:"void main(){discard;}",colorWrite:!1,depthWrite:!1,side:Eo}));g.name="Groom shadow",g.frustumCulled=!1,g.castShadow=!0,g.customDepthMaterial=new jt({uniforms:{front:{value:i.texture},fromLight:{value:u}},vertexShader:`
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
   }`}),t.add(g);const x=new mo(e,e,{depthBuffer:!1,type:uo,format:xa,magFilter:$t,minFilter:cn,generateMipmaps:!0}),b=new Io;b.background=new wo(0);const z=new jt({uniforms:s,side:Eo,depthWrite:!1,depthTest:!1,blending:ka,blendEquation:br,blendSrc:Sn,blendDst:Sn,transparent:!0,toneMapped:!1,vertexShader:y,fragmentShader:`
    uniform sampler2D opticalMap;
    void main(){
     vec2 uv=gl_FragCoord.xy/vec2(textureSize(opticalMap,0));
     float front=textureLod(opticalMap,uv,0.).x;
     float x=(gl_FragCoord.z*2.-1.-front)*2.6;
     // Integrals of density up to 2, 7, 16 and 38 mm in model units.
     gl_FragColor=clamp((vec4(.0074,.026,.059,.141)-x)/vec4(.0074,.0186,.033,.082),0.,1.);
    }`});z.forceSinglePass=!0;const T=new co(w,z);T.frustumCulled=!1,b.add(T),s.deepMap={value:x.texture};const A=new Dt,S=new Dt;return s.opticalMap={value:i.texture},s.lightSpace={value:S},L=>{p.visible=f.visible,p.visible&&(p.matrix.copy(f.matrix),p.matrixWorldNeedsUpdate=!0),A.copy(t.parent.matrix).invert(),c.position.copy(s.sun.value).transformDirection(A).multiplyScalar(2.7),c.lookAt(0,0,0),c.updateMatrixWorld(),S.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),u.copy(S).invert();const k=L.getRenderTarget();try{L.setRenderTarget(i),L.render(h,c),L.setRenderTarget(x),L.render(b,c)}finally{L.setRenderTarget(k)}}}const Ta=`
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
`,Oo=()=>new at;function D0(t,o){const s=Oo(),n=Oo(),a=Oo(),e=Oo(),i=Oo(),c=Oo(),h=[Oo(),Oo(),Oo()],d=Oo().set(0,1,0);let l=0,r=1,f=0;const p=t.legs.filter(u=>u.fore),w=[.066,.066,.099];function m(u,g){const x=t.head.m.elements;s.set(x[1],x[5],x[9]),r=s.length(),s.multiplyScalar(1/r),l=(x[13]+.706)/r,f=2;for(let b=0;b<2;b++){const z=p[b].foot;h[b].copy(z.p).add(n.set(0,-.004,.031)).applyMatrix4(z.m).applyMatrix4(g)}if(u.toy){const b=h[f++];b.copy(u.toy).sub(u.pos).applyAxisAngle(d,-u.heading),b.y-=.727,b.applyMatrix4(g)}}function y(u,g,x,b){c.fromBufferAttribute(u,x);const z=b*o;let T=c.dot(s)+l<z?1:0;for(let A=0;A<f;A++)h[A].distanceToSquared(c)<(z+w[A])**2&&(T|=2<<A);if(T)for(let A=0;A<9;A++){let S=12e-6,L=0;for(let v=1;v<=o;v++){if(n.fromBufferAttribute(u,x+2*v),T&1){const _=-(n.dot(s)+l);_>S&&(e.copy(s),S=_,L=v)}for(let _=0;_<f;_++){if(!(T&2<<_))continue;a.subVectors(n,h[_]);const E=w[_]/r-a.length();E>S&&(e.copy(a).normalize(),S=E,L=v)}}if(!L)break;let k=0;for(let v=0;v<L;v++){const _=(v+.5)/L;i.fromBufferAttribute(g,x+2*v),k+=b*_*(2-_)*Math.max(.055,1-i.dot(e)**2)}const M=Math.min(.69,S*1.005/k);n.copy(c);for(let v=0;v<=o;v++){const _=x+2*v,E=Math.min(1,(v+.5)/L);i.fromBufferAttribute(g,_).addScaledVector(e,M*E*(2-E)).normalize();for(let P=_;P<_+2;P++)u.setXYZ(P,n.x,n.y,n.z),g.setXYZ(P,i.x,i.y,i.z);n.addScaledVector(i,b)}}}return{prepare:m,bend:y}}const Fs=[];for(const t of[-1,1])for(let o=0;o<4;o++)for(let s=0;s<4;s++){const n=o*4+s+.23*t,a=.03+.0138*s+.0034*(o%2)+.0029*Math.sin(15*n),e=.343+.009*o+.0028*Math.cos(9*n)+(.11+.037*o)*(a-.049)-2.7*(a-.051)**2;Fs.push({x:t*a,y:e,row:o,k:s,side:t})}function N0(){const s=new Uint8Array(131072);for(const{x:a,y:e,k:i,row:c}of Fs){const h=(a+.128)*2e3,d=(e-.28)*2e3,l=4.9+.48*i+.85*Math.sin(c*13+i+.13*a);for(let r=Math.floor(d)-17;r<=d+17;r++)for(let f=Math.floor(h)-17;f<=h+17;f++){const p=((f+.5-h)**2+.81*(r+.5-d)**2)/(l*l);s[r*512+f]=Math.max(s[r*512+f],Math.round(177*Math.exp(-p)+76*Math.exp(-p*.34)))}}const n=new Ln(s,512,256,Ls);return n.magFilter=n.minFilter=$t,n.needsUpdate=!0,n}function O0(t,o,s,n,a){if(s<.884||o<.321||o>.405||Math.abs(t)>.117)return 1;let e=0,i=0,c=0;for(const h of Fs){const d=(t-h.x)*h.side;if(d<-.015||d>.022)continue;const l=o-h.y-(.12+.038*h.row)*d;if(Math.abs(l)>.015)continue;const r=.0039+42e-5*h.k,f=(d/r)**2+(l/.0036)**2,p=Math.exp(-f*1.33),w=Math.exp(-((Math.sqrt(f)-1.42)**2)*2.5),m=Math.exp(-(((d-.003)/.009)**2+(l/.0043)**2));e+=l*195*m,i+=p,c+=w}return n[a]+=.59*Math.sign(t)*e,n[a+2]+=.43*c-.81*i,1-.72*i+.16*c}function B0(t){const o=t.hitTest?null:new co(t.surface,new bn({side:Eo})),s=new kr(Ae(),Ae(0,0,-1)),n=Ae(),a=t.surface.attributes.position;return(e,i)=>{s.ray.origin.set(e,i,1.1);const c=e+","+i;let h=t.follicles?.get(c);h||(h=t.hitTest?t.hitTest(s):s.intersectObject(o,!1)[0],t.follicles?.set(c,{face:h.face,barycoord:h.barycoord}));const{a:d,b:l,c:r}=h.face,f=h.barycoord;return(p,w)=>p.fromBufferAttribute(a,d).multiplyScalar(f.x).addScaledVector(n.fromBufferAttribute(a,l),f.y).addScaledVector(n.fromBufferAttribute(a,r),f.z).applyMatrix4(w)}}let vn;function m1(t,o,s={}){const n=[],a=[],e=[],i=B0(o),c=41,h=D0(o,c),d=[-1,1].flatMap(T=>[0,1,2,3].map(A=>({side:T,k:A,row:4,x:T*(.063+.012*A+.006*Ye(A*4.53+T)),y:.528+.006*A+.006*xe(7*A+T)})));for(const{side:T,k:A,row:S,x:L,y:k}of[...Fs,...d]){const M=S===4,v=S*4+A,_=xe(v*39.35+T),E=Ye(73*v+.57*T),P=Ye(45.67*v+1.03*T+.27*_),F=M?.099+.019*A+.022*E:(.193+.037*A+.033*_+.034*P)*((T<0?[3,8,13]:[1,7,12]).includes(v)?.61:1),D=M?.37+.28*E:.443-.096*A+.142*E+.062*_,U=M?1.16-.135*A+.16*P:-.321+.187*S+.09*_+.083*E,X=M?.46+.16*E:.29+.128*_+.058*A,B=M?.212+.121*_:.748+.248*E+.193*P+.099*(3-S),N=n.length*2*(c+1);if(n.push({side:T,anchor:i(L,k),length:F,f:N,brow:M,azimuth:D,elevation:U,sweep:X,droop:B,a:_,b:E,c:P}),vn)continue;const O=v===7?.28:(M?.511:.69)+.17*_+.061*P,H=(M?.412:.69+.059*A)+.13*E+.069*P;for(let te=0;te<=c;te++){const J=te/c;for(let ne of[-1,1])a.push(ne,J,O*(.32+.68*R(.014,.147,J)),H*(.65+.35*R(0,.075,J)));const ie=N+te*2;te<c&&e.push(ie,ie+1,ie+2,ie+2,ie+1,ie+3)}}const l=new Fo;vn?l.setIndex(vn.index):(l.setIndex(e),vn={index:l.index,width:new Rs(a,4)});const r=new Jt(new Float32Array(vn.width.count*3),3),f=r.clone();l.setAttribute("position",r),l.setAttribute("axis",f),l.setAttribute("widthColor",vn.width);const p=Object.assign(s,{skull:{value:o.head.m},height:{value:1},maddie:{value:0}}),w=new jt({side:Eo,transparent:!0,depthWrite:!0,uniforms:p,defines:s.skyAxis?{HOUSE:1}:{},vertexShader:(s.skyAxis?Wi:Ta+as)+`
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
 }`});w.forceSinglePass=!0;const m=new co(l,w);m.frustumCulled=!1,m.renderOrder=5,t.add(m);const y=new mn,u=new Dt,g=Ae();let x=0,b=0,z=-1;return(T,A)=>{u.copy(o.head.m).invert(),h.prepare(T,u);const S=z<0?1:T.time-z;x+=(T.yaw-x)*(1-Qt(-S*15)),b+=(T.pitch-b)*(1-Qt(-S*17)),z=T.time;const L=.34*Math.tanh((x-T.yaw)*2.54),k=.26*Math.tanh((b-T.pitch)*2.61);w.uniforms.maddie.value=T.maddie?1:0,w.uniforms.height.value=A.getDrawingBufferSize(y).y;for(const{side:M,anchor:v,length:_,f:E,brow:P,azimuth:F,elevation:D,sweep:U,droop:X,a:B,b:N,c:O}of n){v(g,u);const H=M<0?T.face.left:T.face.right,te=.363*T.face.reach-.19*T.sleep+.063*T.face.lift-.18*T.annoy+.028*T.breath+.076*T.face.scent,J=(P?.22:1)*(te-.48*H+.11*T.swat),ie=.064*T.chin-.082*T.sleep+.027*xe(T.time*2+B*.4)*T.walk+.12*H,ne=T.maddie&&!P,oe=ne?.234+.115*O-.202*D:0,ee=ne?.044+.036*B+.026*H:0,I=ne?R(-.102,.176,D):0,j=ne?.103+.431*I:0,q=ne?J-(.35+.54*I)*Math.max(0,J):J,$=ne?.84*Math.max(0,F+ee-.421):0,W=F-$,he=D-.147*I,de=_/c;let ue=g.x,fe=g.y,pe=g.z-.0012;for(let se=0;se<=c;se++){const C=se/c,ae=C*C,G=(.012*N+.032*ae)*xe(C*(6.17+2.91*B)+O*4.7),Z=j?j*(.54+.46*R(.008,.185,C)):0,Q=W-Z+ee*(1-1.7*ae)+q-U*(.77*C+.23*ae)+G-M*L*ae,me=he+ee*(1-1.6*C)+ie-X*(.35*C+.65*ae)-oe*C+.63*G+k*ae,ye=M*Ye(me)*Ye(Q),re=xe(me),le=Ye(me)*xe(Q);for(let ve=0;ve<2;ve++)r.setXYZ(E+2*se+ve,ue,fe,pe),f.setXYZ(E+2*se+ve,ye,re,le);ue+=de*ye,fe+=de*re,pe+=de*le}P||h.bend(r,f,E,de)}r.needsUpdate=f.needsUpdate=!0}}function U0(t){const{rest:o,texture:s,rows:n}=t,a=s.image.data,e=n*512*4,{min:i,max:c,floor:h,sqrt:d}=Math,l=[],r=[];for(let A=0;A<o.count;A++){const S=o.getY(A),L=o.getZ(A);L<-.536||(S<-.352&&l.push(4*A),S>-.293&&S<.143&&L<.751&&r.push(4*A))}const f=new Float32Array(4*o.count),p=32,w=p*p,m=new Int32Array(p*w),y=new Int32Array(m.length),u=new Float32Array(l.length*6),g=new Int32Array(l.length),x=16*(w+p+1),b=1/Math.sqrt(183);let z=!1;function T(A){const S=i(1,1.51*c(A.lie,A.sit,A.stretch*.63));if(z&&f.fill(0),z=S>.001,!!z){m.fill(0);for(let L=0;L<l.length;L++){const k=l[L],M=x+h(9*a[k])+p*h(9*a[k+1])+w*h(9*a[k+2]);g[L]=M,m[M]+=6}for(let L=0,k=0;L<m.length;L++)k+=m[L],m[L]=y[L]=k;for(let L=0;L<l.length;L++){const k=l[L],M=m[g[L]]-=6;u[M]=a[k],u[M+1]=a[k+1],u[M+2]=a[k+2],u[M+3]=a[k+e],u[M+4]=a[k+e+1],u[M+5]=a[k+e+2]}for(const L of r){if(a[L+1]>-.14)continue;const k=L+e,M=k+e,v=a[k],_=a[k+1],E=a[k+2],P=a[M],F=a[M+1],D=a[M+2],U=.044-.016*c(0,-o.getY(L/4)*3),X=.645*U-U*(v*P+_*F+E*D),B=a[L]+X*v+U*P,N=a[L+1]+X*_+U*F,O=a[L+2]+X*E+U*D;let H=0,te=0,J=0,ie=1e-4,ne=0,oe=0;const ee=h(9*(B+b)),I=h(9*(N+b))*p,j=h(9*(O+b))*w;for(let he=h(9*(B-b));he<=ee;he++)for(let de=h(9*(N-b))*p;de<=I;de+=p)for(let ue=h(9*(O-b))*w;ue<=j;ue+=w){const fe=x+he+de+ue;for(let pe=m[fe],se=y[fe];pe<se;pe+=6){const C=B-u[pe],ae=N-u[pe+1],G=O-u[pe+2],Z=1-183*(C*C+ae*ae+G*G);if(Z<=0)continue;const Q=u[pe+3],me=u[pe+4],ye=u[pe+5],re=.66-.69*(v*Q+_*me+E*ye),le=C*Q+ae*me+G*ye,ve=1.06+18*le;if(re<=0||ve<=0)continue;const ke=Z*Z*i(1,re,ve);H+=Q*ke,te+=me*ke,J+=ye*ke,ie+=ke,oe+=le*ke,ne=c(ne,ke)}}if(ne===0)continue;const q=i(0,v*H+_*te+E*J),$=i(1,c(0,(.023-oe/ie)*22)),W=.306*S*$*$*(3-2*$)*ne/c(.48*ie,d(H*H+te*te+J*J));H-=.84*q*v,te-=.84*q*_,J-=.84*q*E,f[L]=H*W,f[L+1]=te*W,f[L+2]=J*W}}}return{force:f,update:T}}const ha=.023,As=96,fa=8,da=12,ri=`
 const float cell=${ha};
 const vec3 box=vec3(${As}.,${As*2}.,${fa*da}.);
 const vec2 tiles=vec2(${fa}.,${da}.);
 vec3 layer(vec3 p){return (p.xzy-vec3(0.,0.,.31))/cell+.5*box;}
 vec2 coord(vec2 base,float slice){
  return (base+vec2(mod(slice,tiles.x),floor(slice/tiles.x)))/tiles;
 }
`;function q0(t,o,s,n,a,e){const i=new mo(As*fa,As*2*da,{type:uo,depthBuffer:!1,minFilter:$t,magFilter:$t}),c=new mo(512,s.rows.value,{type:uo,depthBuffer:!1,minFilter:so,magFilter:so}),h=new Io,d=new Io,l=new en(-1,1,1,-1,.01,1),r=new Fo,f=new Fo;for(const x in o.attributes)r.setAttribute(x,o.attributes[x]);for(const x of["position","normal"])f.setAttribute(x,t.geometry.attributes[x]);const p=Math.floor(r.attributes.position.count/7);r.setIndex(new Jt(Uint32Array.from({length:p},(x,b)=>b*7),1));const w={depthWrite:!1,depthTest:!1,toneMapped:!1};for(const x of[0,1]){const b=new ln(r,new jt({...w,transparent:!0,blending:ka,blendSrc:Sn,blendDst:Sn,uniforms:{...s,worldFromBody:{value:e.matrix},next:{value:x},mass:{value:a/(p*ha*ha)}},vertexShader:ri+`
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
    }`}));b.frustumCulled=!1,h.add(b)}const m=38,y=Array.from({length:m},(x,b)=>{const z=1-2*(b+.5)/m,T=Math.sqrt(1-z*z),A=b*2.399963+.171;return new at(T*Math.cos(A),z,T*Math.sin(A))}),u=new ln(f,new jt({...w,uniforms:{field:{value:i.texture},dirs:{value:y},worldFromBody:{value:e.matrix}},vertexShader:ri+`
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
   }`,fragmentShader:"varying vec4 returned;void main(){gl_FragColor=returned;}"}));u.frustumCulled=!1,d.add(u),s.coatBounce={value:c.texture};const g=new wo;return x=>{const b=x.getRenderTarget(),z=x.getClearAlpha();x.getClearColor(g);try{x.setClearColor(0,0),x.setRenderTarget(i),x.render(h,l),x.setRenderTarget(c),x.render(d,l)}finally{x.setClearColor(g,z),x.setRenderTarget(b)}}}const Ss=224,ua=.0089,pa=16,Qi=`
 const vec3 cells=vec3(${Ss}.,${Ss*2}.,${pa**2}.);
 const float pitch=${ua};
 vec3 voxel(vec3 p){
  return (p.xzy-vec3(0.,0.,.319))/pitch+cells*.5;
 }
 vec2 tile(float z){
  return vec2(mod(z,16.),floor(z/16.));
 }
`,V0=Qi+`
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
`;function H0(t,o,s,n,a,e){const i=new mo(Ss*pa,Ss*pa*2,{format:Ls,type:uo,depthBuffer:!1,minFilter:$t,magFilter:$t}),c=new mo(2048,Math.ceil(o.instanceCount/2048),{depthBuffer:!1,minFilter:so,magFilter:so}),h=new en(-1,1,1,-1,0,1),d=n.slice(0,n.indexOf(" vec4 view=")),l=new Fo;for(const y of["home","tri","bc","gene","lock","part","swath","rate"]){const u=o.attributes[y];u.stride=u.itemSize,l.setAttribute(y,new Ma(u,u.stride,0,u.normalized))}l.setAttribute("position",l.getAttribute("home"));const r=(y,u)=>{const g=new Io;g.background=new wo(0);for(const x of y){const b=new ln(l,new jt({...u,toneMapped:!1,depthTest:!1,depthWrite:!1,uniforms:{...u.uniforms,zSlice:{value:x}}}));b.frustumCulled=!1,g.add(b)}return g},f={...s,toRoom:{value:e.matrix},mass:{value:a/(ua*ua*o.instanceCount)}},p=r([0,1],{uniforms:f,transparent:!0,blending:ka,blendSrc:Sn,blendDst:Sn,vertexShader:Qi+`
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
   }`}),w=r([0],{uniforms:{...f,densityMap:{value:i.texture}},vertexShader:V0+`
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
  }`,fragmentShader:"varying vec4 illumination;void main(){gl_FragColor=illumination;}"});s.coatVolume={value:c.texture};const m=q0(t,l,s,d,a,e);return(y,u)=>{const g=y.getRenderTarget();try{(u<0||u===1)&&(y.setRenderTarget(i),y.render(p,h),y.setRenderTarget(c),y.render(w,h)),(u<0||u===3)&&m(y)}finally{y.setRenderTarget(g)}}}function Y0(t){const{home:o}=t.attributes,s=t.instanceCount,n=new Uint32Array(1<<19),a=new Float32Array(s),e=new Uint32Array(s);for(let d=0;d<s;d++){const l=Math.floor((o.getX(d)+.5)*64)&63,r=Math.floor((o.getY(d)+1)*32)&63,f=Math.floor((o.getZ(d)+2)*32)&127;e[d]=r<<13|f<<6|l}const i=(d,l)=>{n.fill(0);for(let r=d;r<l;r++)n[e[r]]++;for(let r=0,f=d;r<n.length;r++){const p=n[r];n[r]=f,f+=p}for(let r=d;r<l;r++)a[n[e[r]]++]=r},c=Math.min(s,368e3);i(0,c),i(c,s);const h=new Float32Array(s*4);for(const d of Object.values(t.attributes)){if(!d.isInstancedBufferAttribute)continue;const{array:l,itemSize:r}=d;for(let f=0,p=0;f<s;f++){let w=a[f]*r;for(let m=0;m<r;m++)h[p++]=l[w++]}l.set(h.subarray(0,s*r))}t.setAttribute("rank",new To(a,1))}const G0="vec3(.147,.053,.049)",Aa=`
${fc}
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
const vec3 lipInterior=${G0};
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
}`;function $0(t,o,s){const a=Math.ceil(o.instanceCount/2048),e=new mo(2048,a,{type:uo,depthBuffer:!1,minFilter:so,magFilter:so}),i=new _s;i.setAttribute("position",new Rs([0,0,0],3)),i.setAttribute("home",o.getAttribute("home")),i.setAttribute("st",o.getAttribute("st")),i.setAttribute("auricle",o.getAttribute("auricle")),i.instanceCount=o.instanceCount;const c=new jt({uniforms:{maskTex:s.maskTex,follicles:s.follicles,jaw:{value:0},size:{value:new mn(2048,a)}},toneMapped:!1,depthWrite:!1,depthTest:!1,vertexShader:Aa+`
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
   void main(){gl_FragColor=dye;}`}),h=new Io,d=new en,l=new ln(i,c);l.frustumCulled=!1,h.add(l),s.coatAtlas={value:e.texture};let r=!1;return t.domElement.addEventListener("webglcontextrestored",()=>{r=!1}),()=>{if(r)return;const f=t.getRenderTarget();try{t.setRenderTarget(e),t.render(h,d),r=!0}finally{t.setRenderTarget(f)}}}function X0(t){const{rest:o,normal:s}=t;let n=7439637;const a=()=>(n=Math.imul(n,16807)>>>0)/4294967296,e=Array.from({length:128},()=>[]);function i(c,h,d,l,r,f,p){let w=1/0,m=-1;for(let v=0;v<o.count;v++){const _=o.getX(v)-c,E=o.getY(v)-h,P=o.getZ(v)-d,F=_*_+E*E+P*P;F<w&&s.getX(v)*c+s.getY(v)*h>.08&&(w=F,m=v)}if(m<0||w>.009)return;c=o.getX(m),h=o.getY(m),d=o.getZ(m);const y=s.getX(m),u=s.getY(m),g=s.getZ(m),x=-l*u-g,b=-y*x,z=-l-u*x,T=-1-g*x,A=1/Math.hypot(b,z,T),S=(u*T-g*z)*A,L=(g*b-y*T)*A,k=(y*z-u*b)*A,M=(a()-.5)*.66-Math.sign(c)*.344;for(let v=0;v<r;v++){const _=(v-(r-1)*.5)*f,E=_*.038,P=.052*f*(a()-.5)+_*.014,F=d+E*T*A+P*k,D=(.0074+.0061*a())*f,U=f*(.058+.063*a()),X=(a()-.5)*10,B={x:c+E*b*A+P*S,y:h+E*z*A+P*L,z:F,ax:b*A,ay:z*A,az:T*A,bx:S,by:L,bz:k,angle:M+_*.092+.36*(a()-.5),curve:X,span:U,width:D,level:p*(.62+.56*a()),phase:a()*6.283,fork:(v+r)%3},N=c<0?0:64;for(let O=0;O<64;O++){const H=O*.02-.51-F;Math.abs(H)<U*1.21+.018&&e[N+O].push(B)}}}for(const c of[-1,1])i(.146*c,.177,.374+.032*c,.38,5,1.08,.81),i(.201*c,.104,.294-.027*c,.53,4,.9,.84),i(.23*c,.013,.241+.025*c,.87,3,.8,.97),i(.156*c,.184,.146+.025*c,.42,3,.83,.64),i(.209*c,.092,.011+.019*c,.74,4,1.13,.83),i(.211*c,-.017,.097-.021*c,1.06,4,.96,.86),i(.216*c,-.112,-.032+.03*c,.64,3,.81,.76),i(.19*c,.148,-.087-.013*c,.41,2,.85,.59),i(.216*c,.026,-.184+.011*c,.28,4,.95,1.03),i(.207*c,-.105,-.23+.034*c,.97,4,.77,.79),i(.183*c,.136,.531-.01*c,1.36,3,1.13,.81),i(.202*c,.033,.466+.028*c,1.74,4,.91,.73),i(.119*c,.205,.245+.042*c,.24,4,1.03,1.08),i(.143*c,.196,.018-.013*c,.27,3,1.24,.912),i(.205*c,.092,.177+.04*c,.83,5,1.3,.96),i(.205*c,.043,-.112-.034*c,.44,4,1.39,.9),i(.202*c,-.077,.183-.03*c,1.17,5,1.09,.864),i(.203*c,.058,-.286+.025*c,.63,3,1.18,.81),i(.182*c,.117,.415-.034*c,.91,3,1.17,.84);return function(h,d,l,r){if(h.z<-.395||h.z>.69||h.y<-.245||h.y>.309||Math.abs(h.x)<.046)return;const f=e[(h.x<0?0:64)+Math.floor((h.z+.52)*50)];let p=0,w=0,m=0;for(const y of f){const u=h.x-y.x,g=h.y-y.y,x=h.z-y.z,b=(u*u+g*g+x*x)/(y.span*y.span);if(b>1)continue;const z=u*y.bx+g*y.by+x*y.bz,T=u*y.ax+g*y.ay+x*y.az+z*(y.angle+y.curve*z);if(Math.abs(T)>4*y.width)continue;const A=y.phase+87*z,S=(T+.78*d)/y.width+.33*Math.sin(A)+.21*Math.sin(2.31*A),L=y.level*(1-b)**1.47*(.83+.32*Math.sin(z*138-y.phase)),k=S+(y.fork===1?1:-1)*(4.8*z/y.span+.32*y.fork),M=L*Math.exp(-S*S),v=L*Math.exp(-.62*(S+1.62)**2),_=y.fork?L*Math.exp(-k*k):0;p+=.9*v-.92*M-.4*_,w+=2.19*S*M-.35*v+k*_,m+=M*Math.sin(A)+.39*v*Math.cos(A)+.67*_}l[r]=Math.max(-1,Math.min(1,p)),l[r+1]=Math.max(-1,Math.min(1,w)),l[r+2]=Math.max(-1,Math.min(1,m))}}function W0(t){const o=X0(t),s=t.strand,n=t.normal.array,a=new Float32Array(65536*4);let e=85997;for(let z=0;z<a.length;z++)e=Math.imul(1664525,e)+1013904223>>>0,a[z]=e/4294967296-.5;let i=0,c=0,h=0,d=0,l=0,r=0;function f(z,T,A){const S=Math.floor(z),L=Math.floor(T),k=Math.floor(A);let M=5,v=5,_=0;for(let P=0;P<8;P++){const F=S+(P&1),D=L+(P>>1&1),U=k+(P>>2),X=(F*29287+D*8017+U*22067&65535)*4,B=F-z+a[X]*.81,N=D-T+a[X+1]*.81,O=U-A+a[X+2]*.81,H=B*B+N*N+O*O;H<M?(v=M,M=H,_=X,d=B*i+N*c+O*h):H<v&&(v=H)}const E=Math.min(1,Math.sqrt(v)-Math.sqrt(M));l=.95*a[_+3]+.91*E-.29,r=a[_+1]+a[_]*.37}const p=[];function w(z,T,A,S,L,k,M,v,_,E,P=0){const F=1/Math.hypot(S,L,k),D=p.length*9+256;p.push({x:z,y:T,z:A,dx:S*F,dy:L*F,dz:k*F,span:M*.917,depth:v,w:_*.91,curve:E,bank:P,seed:6*a[D],hinge:a[D+2]*.052})}w(-.052,.212,.778,.34,-1,.32,.123,.95,.011,2.36,.042),w(.054,.237,.778,-.22,-1,.44,.118,.79,.009,-1.94,-.136),w(.037,.19,.77,-.36,-1,.21,.111,.95,.012,-1.79,.15),w(-.023,.161,.773,.33,-1,.039,.083,.77,.008,-2.7,.14),w(-.099,.13,.736,-.15,-1,-.32,.098,.69,.011,1.8),w(.079,.137,.742,-.59,-1,.11,.124,.88,.01,-1.92,.071),w(.009,.097,.758,-.34,-1,-.23,.092,.67,.011,-.87,.219);for(const z of[-1,1]){const T=z;w(.156*T,.217+.023*T,.676,.29*T,-1,-.41,.105,.77,.012,2.18,.21),w(.174*T,.173-.019*T,.662,.21*T,-1,-.63,.104,.7,.011,1.28,-.22),w(.186*T,.146-.016*T,.638,.14*T,-1,-.82,.086,.57,.009,-1.13,.13),w(.216*T,.168,.433,.11*T,-.59,-1,.166,.83,.012,1.4),w(.212*T,.126+.02*T,.395,.23*T,-.59,-1,.094,.69,.009,2.7),w(.222*T,.055,.345-.012*T,.13*T,-.24,-1,.124,.63,.013,-.51),w(.232*T,-.02,.386,.11*T,-.12,-1,.106,.72,.011,-1.06),w(.217*T,.183,.236+.019*T,-.24*T,-.78,-1,.146,.52,.016,1.8),w(.209*T,.138,.201,-.33*T,-.69,-1,.098,.5,.011,1.86),w(.187*T,.207,.083,.09*T,-.91,-1,.112,.47,.01,-1.21),w(.211*T,.046,.175+.03*T,.12*T,-.51,-1,.101,.48,.015,-1.32),w(.2*T,-.019,.13,.28*T,-.54,-1,.128,.56,.011,-2.52),w(.196*T,-.043,.066+.021*T,.16*T,-.67,-1,.113,.48,.009,-.91),w(.182*T,-.084,-.048,.19*T,-.39,-1,.152,.78,.014,-2.05,.12),w(.203*T,-.021,-.125,.71*T,-.25,-1,.167,.92,.014,-2.37,.18),w(.219*T,.064,-.184,.17*T,-.47,-1,.096,.68,.009,-1.14),w(.216*T,-.07,-.229,-.11*T,-1,-.29,.106,.49,.012,1.39),w(.2*T,-.173,-.25,-.11*T,-1,-.51,.089,.61,.01,-1.2),w(.24*T,-.096,.487,.26*T,-1,-.05,.105,.7,.011,1.97),w(.215*T,-.155,.423,.21*T,-1,-.21,.081,.53,.009,2.64);for(let A=0;A<31;A++){const S=z===1?0:311,L=S+A*7,k=.077+a[L]*.377,M=.175+a[L+1]*.932,v=T*(.222-.59*k*k);w(v,k,M,a[L+2]*.63,-.56+a[L+3],-1,.056+.057*a[L+4],.39+.38*a[L+5],.008+.005*a[L+6],5*a[L+7])}}const m=Array.from({length:96},()=>[]);for(const z of p)for(let T=0;T<48;T++){const A=T*.03-.52;A>z.z+z.span||A+.03<z.z-z.span||(z.x+z.span>0&&m[T].push(z),z.x-z.span<0&&m[T+48].push(z))}const y=[[-.079,.676,.098,.128,.64],[-.064,.741,.071,.108,.71],[-.049,.693,.112,.087,.83],[-.04,.635,.067,-.049,.65],[-.031,.747,.082,.094,.76],[-.022,.684,.101,.018,.75],[-.008,.725,.113,-.029,.95],[.004,.673,.088,-.103,.55],[.011,.743,.065,.041,.72],[.023,.699,.121,-.091,.8],[.039,.671,.084,-.132,.87],[.047,.743,.077,-.032,.63],[.057,.688,.083,-.142,.95],[.062,.765,.063,-.117,.53],[.079,.724,.082,-.179,.69],[.088,.655,.068,-.279,.58]];function u(z,T,A,S){let L=0,k=0;const M=Math.min(1,(A.y-.516)/.068),v=A.x+.0034*Math.sin(38*A.z+29*A.x)+.0014*Math.sin(89*A.z+117*A.x)+.58*S,_=A.z-.41*(A.y-.612);for(const[E,P,F,D,U]of y){const X=(_-P)/F;if(Math.abs(X)>=1)continue;const B=(v-E-D*(_-P))/.0045;if(Math.abs(B)>3.8)continue;const N=(.93+.24*Math.sin(147*E))*M*U*(1-X*X)**1.36,O=Math.exp(-B*B);L+=N*(.48*Math.exp(-((B-1.41)**2)*.76)-O),k-=N*1.63*B*O}z[T]=Math.max(-.84,Math.min(.78,L)),z[T+1]=.19*L,z[T+2]=Math.max(-.88,Math.min(.88,k))}const g=[[.085,.427,.056,-.044,.69],[.127,.412,.074,.12,.85],[.175,.395,.055,.063,.83],[.101,.377,.061,.087,.67],[.16,.361,.085,.245,.92],[.097,.348,.062,-.046,.65],[.155,.324,.079,.256,.73],[.094,.305,.074,-.029,.48]];function x(z,T,A,S){const L=Math.sign(A.x),k=.79*Math.abs(A.x)+.68*(.918-A.z),M=A.y-.002*L+.001*Math.sin(119*k-38*A.y+L)+.64*S;let v=0,_=0;for(const[E,P,F,D,U]of g){const X=k-E,B=X/F;if(Math.abs(B)>=1)continue;const N=(M-P-D*X-1.24*X*X+.0014*Math.cos(84*k+P*271+L))/.0048;if(Math.abs(N)>4)continue;const O=.274*U*(1-B*B)**1.23*(.77+.28*Math.sin(63*X+230*P+L)),H=Math.exp(-.92*N*N);v+=O*(.86*Math.exp(-.6*(N-1.33)**2)-.93*H),_+=O*N*H*2.4}z[T]=v,z[T+1]=-.24*v,z[T+2]=L*_}function b(z,T,A,S){const{x:L,y:k,z:M}=A;if(k>.516&&Math.abs(L)<.129&&M>.474&&M<.933)return u(z,T,A,S);if(k>.273&&k<.47&&Math.abs(L)>.029&&M>.709)return x(z,T,A,S);if(k<-.325||k>.321||M<-.432||M>.801)return;let v=0,_=0,E=0;for(const P of m[Math.floor((M+.52)/.03)+(L>=0?0:48)]){const F=L-P.x,D=k-P.y,U=M-P.z,X=F*F+D*D+U*U;if(X>=P.span*P.span)continue;const B=F*P.dx+D*P.dy+U*P.dz,N=F*i+D*c+U*h,O=B+P.curve*N*N+P.bank*N+S;if(Math.abs(O)>P.w*4.8)continue;const H=P.seed+N*71,te=.37*Math.sin(H)+.214*Math.sin(181*N+H)+.21*Math.sin(39*N-H*.34),J=O/P.w+te;if(Math.abs(J)>4.2)continue;const ie=P.depth*(1-X/(P.span*P.span))**1.36*(.82+.23*Math.sin(126*N-P.seed)),ne=J+(N-P.hinge)*(3.6+P.seed*1.38)/P.span-1.1;if(Math.abs(ne)<3.8){const j=ie*Math.exp(-ne*ne*.82);v-=.53*j,E+=ne*j}const oe=ie*Math.exp(-J*J*.94),ee=ie*Math.exp(-((J-1.58)**2)*.5);v+=.73*ee-1.07*oe;const I=1.87*J*ie*Math.exp(-.71*J*J);_+=I,E+=I*(P.dx*i+P.dy*c+P.dz*h)}z[T]=Math.min(.94,Math.max(-1,v)),z[T+1]=Math.min(.93,Math.max(-.93,_)),z[T+2]=Math.min(.68,Math.max(-.68,E))}return function(T,A,S,L,k,M,v,_){let E=0,P=0,F=0,D=0,U=0,X=0;for(let he=0;he<3;he++){const de=L[A+he]*3,ue=k[A+he];D+=n[de]*ue,U+=n[de+1]*ue,X+=n[de+2]*ue,E+=s[de]*ue,P+=s[de+1]*ue,F+=s[de+2]*ue}const B=U*F-X*P,N=X*E-D*F,O=D*P-U*E,H=1/Math.sqrt(.019+B*B+N*N+O*O);i=B*H,c=N*H,h=O*H;const te=S.x+.011*Math.sin(21*S.z+15*S.y),J=S.y+.008*Math.cos(31*S.x-16*S.z),ie=S.z+.018*Math.sin(17*S.y+21*S.x+4.7*S.z),ne=Math.max(0,Math.min(1,(.042-M)/.029));f(22*te+72,24*J+61,ie*18.1);const oe=r,ee=l,I=d;f(78*te,92*J,65*ie);const j=d,q=r,$=l;f(183*te,209*J,ie*154),T[A]=(.293*I+.207*j)*(1-ne)+(.206*j+.152*d)*ne,T[A+1]=(.84*oe+.48*q)*(1-ne)+(.66*q+.56*r)*ne,T[A+2]=(.32*ee+.7*$+.41*l)*(1-ne)+(.39*$+.62*l)*ne;const W=.004*oe+.0032*q+.0015*r;b(v,A,S,W),o(S,W,_,A)}}function K0(t,o,s){const i=new mo(3072,3072,{format:ba,type:uo,generateMipmaps:!0,minFilter:cn,magFilter:$t}),c=new mo(512,s,{depthBuffer:!1,minFilter:so,magFilter:so}),h=new en(-1,1,1,-1,.1,5),d=new Io,l=new Io,r=[],f=[],p=[];for(let u=0;u<16;u++){const g=1-(u+.5)*2/16,x=Math.sqrt(1-g*g),b=u*2.399963+.71,z=new at(Math.cos(b)*x,g,Math.sin(b)*x),T=new en(-1.83,1.83,1.83,-1.83,.15,4.85);T.position.copy(z).multiplyScalar(2.5),T.lookAt(0,0,0),T.updateMatrixWorld();const A=new Dt().multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse);f.push(A),p.push(z),r.push(T)}const w=new co(t.geometry,new jt({side:Eo,toneMapped:!1,vertexShader:`void main(){
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`void main(){
    float z=gl_FragCoord.z*2.-1.;
    gl_FragColor=vec4(z,z*z,0.,1.);
  }`}));w.frustumCulled=!1,d.add(w);const m=new Fo;m.setAttribute("position",t.geometry.attributes.position),m.setAttribute("normal",t.geometry.attributes.normal);const y=new ln(m,new jt({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{depthAtlas:{value:i.texture},views:{value:f},dirs:{value:p}},vertexShader:`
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
   void main(){gl_FragColor=access;}`}));return y.frustumCulled=!1,l.add(y),o.hemisphere={value:c.texture},u=>{const g=u.getRenderTarget(),x=u.autoClear,b=u.getClearColor(new wo),z=u.getClearAlpha();try{u.autoClear=!1,i.viewport.set(0,0,4*768,4*768),u.setRenderTarget(i),u.setClearColor(16777215,1),u.clear();for(let T=0;T<16;T++)i.texture.generateMipmaps=T===15,i.viewport.set(T%4*768,Math.floor(T/4)*768,768,768),u.setRenderTarget(i),u.render(d,r[T]);u.setRenderTarget(c),u.clear(),u.render(l,h)}finally{u.setRenderTarget(g),u.setClearColor(b,z),u.autoClear=x}}}const Ji=1.155;function Z0(t,o){const s=.398-.005*(t/.029)**2-.0021*Math.exp(-((t/.006)**2)),n=Math.min(1,Math.max(0,(t+.002)/.03)),a=.362+.02*n*n*(3-2*n);return Math.min(o-a,s-o,.0318-t-.39*Math.abs(.39-o))}const Q0="mix(vec3(.29,.395,.285),vec3(.515,.552,.421),smoothstep(.373,.388,p.y))",J0=`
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
 float x=${Ji}*abs(p.x),y=p.y;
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
 return planum(p,N,worldPoint,color,light,vec4(${Q0},1.),false);
}
`,el=` vec3 comb=guide-n*dot(n,guide);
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
`,Sa=`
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
`,Ra=Ti+Aa+Ta+as+la+`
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
${el}`,ci=`
 vec3 side=normalize(cross(view.xyz,strand));
 float pixel=-2.*view.z/(screenHeight*projectionMatrix[1][1]);
 float shortCoat=1.-smoothstep(.012,.046,length0);
 float width=mix(.000255,.000155,shortCoat)*(.88+seed*.23+.16*top+.36*down);
 float taper=1.-smoothstep(visibleRoots*.91,visibleRoots,rank);
 float radius=max(width,pixel*.349)*taper*smoothstep(.00009,.00046,length0);
 view.xyz+=side*position.x*radius*(1.-.92*u);
 gl_Position=projectionMatrix*view;
`,tl=`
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
`,ol=`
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
`;function nl(t){const o=new _s,s=new Float32Array(256*21),n=new Uint16Array(256*15);for(let a=0;a<256;a++){s.set(t.attributes.position.array,21*a);for(let e=0;e<15;e++)n[15*a+e]=a*7+t.index.getX(e)}return o.setAttribute("position",new Jt(s,3)),o.setIndex(new Jt(n,1)),o.instanceCount=Math.ceil(t.instanceCount/256),o}const sl=`
 uniform highp sampler2D envelope;
 flat out highp uvec4 knots[4];
`+Ra.replace("vec3 p=origin.xyz;",`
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
  ${Sa}
  ${ci.slice(0,ci.indexOf(" view.xyz+="))}
  vec2 dx=side.xy*radius*(1.-.92*u);
  knots[i]=uvec4(floatBitsToUint(view.xyz),packHalf2x16(dx*1024.));
 }
 ivec2 texel=ivec2(gl_VertexID%2048,gl_VertexID/2048);
 gl_Position=vec4((vec2(texel)+.5)*2./vec2(textureExtent)-1.,0.,1.);
 gl_PointSize=1.;
}
`;function al(t,o,s,n){const a=Math.ceil(o.instanceCount/2048),e=new mo(2048,a,{type:uo,count:4,depthBuffer:!1,minFilter:so,magFilter:so});s.envelope={value:null};const i=new Fo;for(const S of["home","tri","bc","st","gene","ao","rank","lock","part","swath"]){const L=o.getAttribute(S);L.stride=L.itemSize,i.setAttribute(S,new Ma(L,L.stride,0,L.normalized))}i.setAttribute("position",i.getAttribute("home"));const c=`
 varying vec3 tones[4];
 `+Ra.replace("centroid varying vec3 tint;","vec3 tint;").replace("float u=position.y;","float u;")+`
 float homeLoft=loft;
 const float knot[4]=float[4](0.,.36,.71,1.);
 for(int i=0;i<4;i++){
  u=knot[i];loft=homeLoft;
  ${Sa}
  ${tl.replaceAll("gl_InstanceID","gl_VertexID")}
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
 `}),d=new mo(2048,a,{type:wi,format:Mr,count:4,depthBuffer:!1,minFilter:so,magFilter:so}),l=new Fo;for(const[S,L]of Object.entries(i.attributes))l.setAttribute(S,L);const r=new ln(l,new jt({uniforms:s,vertexShader:sl.replaceAll("textureExtent","2048.,"+a+"."),glslVersion:zr,fragmentShader:`
   flat in highp uvec4 knots[4];
   layout(location=0) out highp uvec4 a;
   layout(location=1) out highp uvec4 b;
   layout(location=2) out highp uvec4 c;
   layout(location=3) out highp uvec4 d;
   void main(){a=knots[0];b=knots[1];c=knots[2];d=knots[3];}
  `,depthTest:!1,depthWrite:!1,toneMapped:!1}));r.frustumCulled=!1,r.matrixAutoUpdate=!1;const f=new Io;f.add(r);for(let S=0;S<4;S++)s["knots"+S]={value:d.textures[S]};s.endRoot={value:o.instanceCount};const p=4,w=new Uint32Array(o.instanceCount),m=[[],[]],y=o.getAttribute("home").array;let u=0;const g=[];for(let S=0;S<p;S++){g.push(u);for(let L=S;L<w.length;L+=p)w[u++]=L,y[L*3+1]<-.412&&y[L*3+2]>.306&&m[+(y[L*3]>0)].push(L)}g.push(u);const x=m.map(S=>new Jt(new Uint32Array(S),1)),b=new Jt(w,1);i.setIndex(b);const z=new ln(i,h);z.matrixAutoUpdate=!1,z.frustumCulled=!1;const T=new Io;T.add(z);for(let S=0;S<4;S++)s["tone"+S]={value:e.textures[S]};let A=-1;return n.domElement.addEventListener("webglcontextrestored",()=>{A=-1}),(S,L,k)=>{t.updateWorldMatrix(!0,!1),z.matrix.copy(t.matrixWorld),z.matrixWorldNeedsUpdate=!0;const M=n.getRenderTarget(),v=n.autoClear;A<0||L>.25?i.setDrawRange(0,o.instanceCount):i.setDrawRange(g[A],g[A+1]-g[A]),A=(A+1)%p;try{r.matrix.copy(z.matrix),r.matrixWorldNeedsUpdate=!0,n.autoClear=!1,n.setRenderTarget(d),n.render(f,S),n.setRenderTarget(e),n.render(T,S);const _=k&&x[+(k>0)];_&&(i.setIndex(_),i.setDrawRange(0,_.count),n.render(T,S))}finally{i.setIndex(b),n.autoClear=v,n.setRenderTarget(M)}}}const il=`
centroid varying vec3 tint;

void main(){
 gl_FragColor=vec4(tint,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function Kt(t){return t=Math.imul(t^t>>>16,73244475),t=Math.imul(t^t>>>16,73244475),t^t>>>16}const Uo=1/4294967296;function er(t){return t=Kt(Kt(Kt(t))),(t>>>0)*Uo>=.36&&(t=Kt(t)),Kt(Kt(Kt(Kt(Kt(t)))))}function rl(t,o,s){const{rest:n}=o,a=bc(t.geometry,n);s=o.toeOcclusion?.(s)??s;for(let e=0;e<n.count;e++){const i=R(.734,.815,n.getZ(e))*R(.277,.379,n.getY(e));s[e]=Math.round(Te(s[e],246,we(i,.91*a[2*e])))}return t.geometry.setAttribute("rootAO",new Tr(s,1,!0)),{shell:a,shade:s}}const $s=[[0,63121471],[446e3,3147826889],[557500,1867014433],[743333,155945356],[892e3,2195149098],[1115e3,527009145],[1338e3,1466408069],[1486666,3367995510],[1672500,3940299837],[1784e3,1883506446]];function cl(t){let o=$s.length-1;for(;o>0&&$s[o][0]>t;)o--;const[s,n]=$s[o];let a=Kt(n);for(let e=s;e<t;e++)a=er(a);return a}function ll(t,o,s,n,a=0,e=null,i=null){const{rest:c}=o,{shell:h,shade:d}=rl(t,o,s),l=W0(o);let r=cl(a);const f=t.geometry,p=f.index.array,w=f.attributes.coatSite.array,m=new _s,y=new Float32Array(2*n),u=new Float32Array(3*n),g=new Float32Array(n),x=new Float32Array(3*n),b=new Float32Array(3*n),z=new Float32Array(n*3),T=new Float32Array(3*n),A=new Float32Array(3*n),S=new Float32Array(2*n),L=new Float32Array(4*n),k=Ae(),M=Ae(),v=Ae(),_=Ae();let E=0;const P=new Float32Array(p.length/3),F=P.slice(),D=new Float32Array(n);for(let O=0;O<p.length;O+=3){k.fromBufferAttribute(c,p[O]),M.fromBufferAttribute(c,p[O+1]),v.fromBufferAttribute(c,p[O+2]);const H=be(k.x+M.x+v.x)/3,te=(k.y+M.y+v.y)/3,J=(k.z+M.z+v.z)/3,ie=M.sub(k).cross(v.sub(k)).length(),ne=R(.083,.036,ro(H-.088,(te-.474)*1.23))*R(.778,.839,J),oe=R(.176,.314,te)*R(.543,.831,J),I=1+3.25*(R(.53,.595,te)*R(.098,.154,H))+1.1*R(-.53,-.627,te)+1.2*R(-.47,-.59,J)+6.2*oe+16*ne;F[O/3]=1/I,E+=ie*I,P[O/3]=E}const U=new Uint32Array(65536),X=P.length-1;for(let O=0,H=0;O<U.length;O++){const te=O/U.length*E;for(;H<X&&P[H]<te;)H++;U[O]=H}function B(O){const H=O*E;let te=U[Math.floor(O*U.length)];for(;te<X&&P[te]<H;)te++;return te}const N=i?.(c,n,a,D,p,B,r,er);for(let O=0;O<n;O++){let H;if(N){const ye=D[O]-a;r=N.state[ye],H=N.choices[ye]>>>6}else H=B((r>>>0)*Uo),D[O]=F[H];const te=H*3;r=Kt(r);let J=(r>>>0)*Uo;r=Kt(r);let ie=(r>>>0)*Uo;J+ie>1&&(J=1-J,ie=1-ie);const ne=O*2;let oe=0,ee=0,I=0;for(let ye=0;ye<3;ye++){let re=p[te+ye],le=ye===0?J:ye===1?ie:1-J-ie;g[O]+=d[re]*le/255,T[3*O+ye]=re,A[3*O+ye]=le;const ve=3*re,ke=c.array;oe+=ke[ve]*le,ee+=ke[ve+1]*le,I+=ke[ve+2]*le,y[ne]+=le*h[2*re],y[ne+1]+=le*h[2*re+1],S[ne]+=le*w[2*re],S[ne+1]+=le*w[2*re+1]}_.set(oe,ee,I),z[3*O]=oe,z[3*O+1]=ee,z[3*O+2]=I;const j=R(-.485,-.57,I)*R(.138,.05,be(oe)),q=R(.623,.87,I)*R(.156,.34,ee),$=R(.49,.613,ee)*R(.074,.143,be(oe)),W=R(.17,.54,I)*R(.845,.639,I)*R(-.345,.126,ee),he=R(-.111,-.498,ee);r=Kt(r);const de=(r>>>0)*Uo<.36;de||(r=Kt(r));const ue=de?-1:((r>>>0)*Uo)**7;let fe=.055+.009*W-.032*he;fe*=1-.077*he*R(-.647,-.543,ee),fe=Te(fe,.049-.009*S[ne+1],j),fe=Te(fe,.0095,R(-.558,-.627,ee)*R(.005,.054,I-(I>0?.537:-.405))),I<-.426&&I>-.496&&S[ne]<.1&&(fe*=Te(.043,1,R(.016,.063,ro(oe,(ee-.017)*1.23)))),fe=Te(fe,.0081,q),fe=Te(fe,.0175,R(.467,.585,ee)*R(.54,.689,I));const pe=R(.518,.612,ee)*R(.496,.615,I)*R(.151,.073,be(oe));if(fe=Te(fe,.0215,pe),fe=Te(fe,.009,$),$>0){const ye=y[ne];fe*=1-.68*ye*R(.002,.022,.225-be(oe));const re=Li(oe,ee);let le=0,ve=0;for(let Be=0;Be<3;Be++)le+=o.normal.getZ(T[3*O+Be])*A[3*O+Be],ve+=o.normal.getX(T[3*O+Be])*A[3*O+Be];const ke=R(.652,.693,I)*R(.145,.187,be(oe))*R(-.04,.49,le),Ie=Ei(re,ee,I,le,Math.sign(oe)*ve),Pe=ee+.42*re+.005*xe(129*oe+41*ee)+.002*xe(274*oe),Me=Qt(-(((Pe-.586)/.014)**2))+.62*Qt(-(((Pe-.611)/.009)**2))+.81*Qt(-(((Pe-.63)/.013)**2))+.48*Qt(-(((Pe-.658)/.012)**2));fe+=Ie*(.004+Me*(de?.004:.011+.064*ue));const Ge=_i(oe,ee,I,le),Le=xe(101*ee-45*be(oe)+.71*xe(178*ee+22*oe)),ge=R(.02,.06,-re);fe+=Ge*ge*(.726+.106*Le)*(de?.004:.019+.048*ue);const ce=Pe-.59+.18*(be(oe)-.19)+.002*xe(87*oe),ze=ke*R(.212,.18,be(oe))*Qt(-((ce/.009)**2));fe+=ze*(.006+.023*ue);const Ee=ee-.561+.32*(be(oe)-.186)+.003*xe(213*oe+36*ee),Oe=ke*Qt(-((Ee/.013)**2))*R(.134,.2,be(oe));fe+=Oe*(de?.003:.017+.028*ue)}if(I>.505&&ee>-.02){fe=Te(fe,.019,R(.52,.731,I)*R(.255,.442,ee)*R(.115,.19,be(oe))*(1-$));const ye=R(.704,.874,I)*R(.209,.292,ee)*R(.381,.326,ee);fe=Te(fe,.014+.004*R(.337,.294,ee),ye);const re=R(.68,.809,I)*R(.93,.853,I)*R(.19,.254,ee)*R(.367,.304,ee);fe*=1-.055*re;const le=R(.514,.707,I)*R(.874,.765,I)*R(.071,.205,ee)*R(.42,.286,ee);fe=Te(fe,.032,le*.87*(1-.26*re));const ve=R(.505,.701,I)*R(.868,.754,I)*R(-.02,.13,ee)*R(.327,.236,ee);fe=Te(fe,.041,ve*.82);const ke=R(.038,.117,be(oe))*R(.72,.844,I)*R(.264,.34,ee)*R(.475,.4,ee);fe+=ke*(.0025+.008*ue)}if(I>.765){const ye=be(oe),re=ye*Ji,le=Z0(re,ee),ve=R(.389,.401,ee),ke=ve*(63e-5*xe(1203*oe)+32e-5*xe(1901*oe+656*ee));fe*=1-R(-.008,8e-4+.0012*ve,le+ke);const Ie=jo(ye),Pe=ee-Ie,Me=R(.86,.919,I)*R(.409,.372,ee)*R(.309,.342,ee),Ge=.47*xe(989*oe+423*ee)+.31*xe(1807*oe-1408*ee)+.22*xe(3022*oe+2629*ee);fe*=1-Me*(.246-.194*Ge-.255*we(0,ue));const Le=R(.002,-.004,Pe)*R(.043,.016,ye),ge=R(.0039+.0019*Ge+.00242*Le,48e-5+88e-5*Le,be(Pe))*R(.056,.029,ye),ce=R(.0046+86e-5*Ge,.0013,ye)*R(.334,.344,ee)*R(.38,.365,ee);if(fe*=1-.997*R(.869,.913,I)*we(ge,ce),S[ne]<0){const Ee=be(S[ne+1])+41e-5*xe(ee*549+oe*1882)+32e-5*xe(oe*679+I*546)+29e-5*xe(789*oe+927*ee),Oe=R(.466,.485,ee-.147*(ye-.084)),lt=R(.001,.0027,Ee)*R(.0084,.003,Ee)*Oe*(.001+.004*ue)*(.63+.31*xe(962*oe)+.27*xe(ee*653+oe*461));fe=Te(.0032,fe,R(.001,.013,Ee))*R(53e-5,.0021,Ee)+lt,S[ne]<=-1&&(fe=0)}}l(b,3*O,_,T,A,fe,x,u),fe*=O0(oe,ee,I,b,3*O),r=Kt(r);const se=(r>>>0)*Uo;r=Kt(r);const C=(r>>>0)*Uo,ae=b[3*O+1],Z=.48+.3*R(.01,.059,fe)+.22*j,Q=de?.52+.24*C:.979+Z*(.159*(C-.5)+.192*ue+.116*ae+.219*b[3*O+2]);L[4*O]=se,L[4*O+1]=fe*Q,r=Kt(r);const me=(r>>>0)*Uo;r=Kt(r),L[4*O+2]=(me+(r>>>0)*Uo-1)*.075+.052*ae,L[4*O+3]=ue,N||(r=Kt(r)),e&&(O+1&32767)===0&&e(O+1)}return e&&n%32768&&e(n),m.setAttribute("rate",new To(D,1)),m.setAttribute("auricle",new To(y,2)),m.setAttribute("part",new To(x,3)),m.setAttribute("swath",new To(u,3)),m.setAttribute("lock",new To(b,3)),m.setAttribute("ao",new To(g,1)),m.setAttribute("home",new To(z,3)),m.setAttribute("tri",new To(T,3)),m.setAttribute("bc",new To(A,3)),m.setAttribute("st",new To(S,2)),m.setAttribute("gene",new To(L,4)),m.setAttribute("position",new Rs([-1,0,0,1,0,0,-1,.36,0,1,.36,0,-1,.71,0,1,.71,0,0,1,0],3)),m.setIndex([0,1,2,2,1,3,2,3,4,4,3,5,4,5,6]),m.instanceCount=n,{h:m,total:E,groups:N?.groups}}function g1(t,o,s,n,a,e,i){const{rest:c,rows:h,texture:d}=o,l=innerWidth<640?129e4:223e4,{h:r,total:f}=ll(t,o,a,l);Y0(r);const p=new jt({vertexShader:ol,fragmentShader:il,side:Eo,uniforms:{...s.canopy,...i,floorMap:{value:s.floorProbe.texture},foldState:{value:Ae()},jaw:{value:0},maskTex:{value:n},follicles:{value:N0()},frames:{value:d},rows:{value:h},sun:{value:s.sun.position},screenHeight:{value:1},visibleRoots:{value:l}}}),w=new co(nl(r),p);w.frustumCulled=!1,t.add(w);const m=lc(t,p.uniforms),y=$0(e,r,p.uniforms),u=K0(t,p.uniforms,h),g=Ra+Sa,x=j0(t,{geometry:r},p.uniforms,g),b=H0(t,r,p.uniforms,g,f*.5,t.parent);t.material=new jt({uniforms:p.uniforms,vertexShader:Ta+as+la+`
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
   }`,fragmentShader:Ti+Aa+la+J0+`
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
   }`});const z=al(t,r,p.uniforms,e),T=h*512*4*3,A=d.image.data,S=new Float32Array(c.count*3),L=new Float32Array(c.count*3),k=L.slice(),M=new Float32Array(c.count);for(let X=0;X<c.count;X++){const B=c.getZ(X),N=c.getY(X),O=R(.56,.822,B)*R(.17,.331,N),H=R(-.12,-.61,N);M[X]=(.108+.054*R(-.39,-.68,B))*(1-.97*O)*(1-.89*H)}let v=-1,_=!1;e.domElement.addEventListener("webglcontextrestored",()=>{v=-1});let E=!1;const P=new mn,{delta:F,pull:D}=o.brush,U=U0(o);return function(B,N,O,H){p.uniforms.envelope.value=H,m(),p.uniforms.jaw.value=B.jaw,p.uniforms.foldState.value.set(.63*B.lie+.42*B.sit-.26*B.stretch,.3+.25*B.sit+.24*B.lie+.42*B.sleep+.46*B.pitch-.3*B.chin,.47*B.yaw),p.uniforms.screenHeight.value=e.getDrawingBufferSize(P).y;const te=O.position.distanceTo(t.parent.position);p.uniforms.visibleRoots.value=Math.round(l*Te(1,.74,R(5.5,8.5,te)));const J=B.contact?.current(),ie=1/we(1e-8,F.lengthSq()),ne=B.contact?.pressure??1,oe=48-14*ne,ee=Qt(-N*24),I=Qt(-N*3.9),j=Qt(-N*24),q=Qt(-N*11),$=1/we(.005,N);U.update(B);const W=t.parent.matrix.elements;for(let ue=0;ue<c.count;ue++){const fe=ue*4,pe=ue*3,se=fe+T;let C=0,ae=0,G=0,Z=0;if(J){ae=A[fe]-J.x,G=A[fe+1]-J.y,Z=A[fe+2]-J.z;const Ee=Ce(1,we(0,-(ae*F.x+G*F.y+Z*F.z)*ie));ae+=Ee*F.x,G+=Ee*F.y,Z+=Ee*F.z;const Oe=ae*ae+G*G+Z*Z;if(Oe*oe<1){const Be=fe+h*512*4,lt=A[Be]*ae+A[Be+1]*G+A[Be+2]*Z,Xe=1-R(.03,.089,lt);C=we(0,1-oe*Oe)*(1-.24*Ee)*Xe*ne}}const Q=A[fe],me=A[fe+2],ye=W[0]*Q+W[8]*me+W[12],re=A[fe+1],le=W[2]*Q+W[10]*me+W[14],ve=(ye-L[pe])*$-k[pe],ke=(re-L[pe+1])*$-k[pe+1],Ie=(le-L[pe+2])*$-k[pe+2];L[pe]=ye,L[pe+1]=re,L[pe+2]=le,E&&(k[pe]+=ve*(1-q),k[pe+1]+=ke*(1-q),k[pe+2]+=Ie*(1-q));const Pe=E?-M[ue]*(1-C)/Math.sqrt(1+.42*(ve*ve+ke*ke+Ie*Ie)):0,Me=(ve*W[0]+Ie*W[2])*Pe,Ge=ke*Pe,Le=(ve*W[8]+Ie*W[10])*Pe,ge=we(C*C,A[se+3]*I),ce=C?24:Te(24,4.8,Ce(1,ge*2.72)),ze=C?ee:ge>1e-4?Qt(-ce*N):j;for(let Ee=0;Ee<3;Ee++){const Oe=(Ee===0?Me:Ee===1?Ge:Le)+U.force[fe+Ee]+C*C*((Ee===0?D.x+ae*6.6:Ee===1?D.y+G*6.6:D.z+Z*6.6)-A[fe+h*512*4+Ee]*.584),Be=A[se+Ee]-Oe,lt=S[pe+Ee]+Be*ce;A[se+Ee]=Oe+(Be+lt*N)*ze,S[pe+Ee]=(S[pe+Ee]-lt*N*ce)*ze}A[se+3]=ge}E=!0,y();const he=B.motion.paws[B.motion.restSide>0?2:0].knead?.unfold,de=he>.65;(v<=0||de&&!_)&&u(e),_=de,x(e),b(e,v),v=(v+1)%4,z(O,N,he!=null?B.motion.restSide:0)}}class y1 extends Ar{constructor(o){super(o),this.type=uo}parse(o){const i=function(S,L){switch(S){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(L||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(L||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(L||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(L||""))}},r=function(S,L,k){L=L||1024;let v=S.pos,_=-1,E=0,P="",F=String.fromCharCode.apply(null,new Uint16Array(S.subarray(v,v+128)));for(;0>(_=F.indexOf(`
`))&&E<L&&v<S.byteLength;)P+=F,E+=F.length,v+=128,F+=String.fromCharCode.apply(null,new Uint16Array(S.subarray(v,v+128)));return-1<_?(S.pos+=E+_+1,P+F.slice(0,_)):!1},f=function(S){const L=/^#\?(\S+)/,k=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,M=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,v=/^\s*FORMAT=(\S+)\s*$/,_=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,E={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let P,F;for((S.pos>=S.byteLength||!(P=r(S)))&&i(1,"no header found"),(F=P.match(L))||i(3,"bad initial token"),E.valid|=1,E.programtype=F[1],E.string+=P+`
`;P=r(S),P!==!1;){if(E.string+=P+`
`,P.charAt(0)==="#"){E.comments+=P+`
`;continue}if((F=P.match(k))&&(E.gamma=parseFloat(F[1])),(F=P.match(M))&&(E.exposure=parseFloat(F[1])),(F=P.match(v))&&(E.valid|=2,E.format=F[1]),(F=P.match(_))&&(E.valid|=4,E.height=parseInt(F[1],10),E.width=parseInt(F[2],10)),E.valid&2&&E.valid&4)break}return E.valid&2||i(3,"missing format specifier"),E.valid&4||i(3,"missing image size specifier"),E},p=function(S,L,k){const M=L;if(M<8||M>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);M!==(S[2]<<8|S[3])&&i(3,"wrong scanline width");const v=new Uint8Array(4*L*k);v.length||i(4,"unable to allocate buffer space");let _=0,E=0;const P=4*M,F=new Uint8Array(4),D=new Uint8Array(P);let U=k;for(;U>0&&E<S.byteLength;){E+4>S.byteLength&&i(1),F[0]=S[E++],F[1]=S[E++],F[2]=S[E++],F[3]=S[E++],(F[0]!=2||F[1]!=2||(F[2]<<8|F[3])!=M)&&i(3,"bad rgbe scanline format");let X=0,B;for(;X<P&&E<S.byteLength;){B=S[E++];const O=B>128;if(O&&(B-=128),(B===0||X+B>P)&&i(3,"bad scanline data"),O){const H=S[E++];for(let te=0;te<B;te++)D[X++]=H}else D.set(S.subarray(E,E+B),X),X+=B,E+=B}const N=M;for(let O=0;O<N;O++){let H=0;v[_]=D[O+H],H+=M,v[_+1]=D[O+H],H+=M,v[_+2]=D[O+H],H+=M,v[_+3]=D[O+H],_+=4}U--}return v},w=function(S,L,k,M){const v=S[L+3],_=Math.pow(2,v-128)/255;k[M+0]=S[L+0]*_,k[M+1]=S[L+1]*_,k[M+2]=S[L+2]*_,k[M+3]=1},m=function(S,L,k,M){const v=S[L+3],_=Math.pow(2,v-128)/255;k[M+0]=hs.toHalfFloat(Math.min(S[L+0]*_,65504)),k[M+1]=hs.toHalfFloat(Math.min(S[L+1]*_,65504)),k[M+2]=hs.toHalfFloat(Math.min(S[L+2]*_,65504)),k[M+3]=hs.toHalfFloat(1)},y=new Uint8Array(o);y.pos=0;const u=f(y),g=u.width,x=u.height,b=p(y.subarray(y.pos),g,x);let z,T,A;switch(this.type){case Mn:A=b.length/4;const S=new Float32Array(A*4);for(let k=0;k<A;k++)w(b,k*4,S,k*4);z=S,T=Mn;break;case uo:A=b.length/4;const L=new Uint16Array(A*4);for(let k=0;k<A;k++)m(b,k*4,L,k*4);z=L,T=uo;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:g,height:x,data:z,header:u.string,gamma:u.gamma,exposure:u.exposure,type:T}}setDataType(o){return this.type=o,this}load(o,s,n,a){function e(i,c){switch(i.type){case Mn:case uo:i.colorSpace=Yo,i.minFilter=$t,i.magFilter=$t,i.generateMipmaps=!1,i.flipY=!0;break}s&&s(i,c)}return super.load(o,e,n,a)}}class w1 extends Sr{constructor(o){super(o),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(s){return new pl(s)}),this.register(function(s){return new ml(s)}),this.register(function(s){return new zl(s)}),this.register(function(s){return new Tl(s)}),this.register(function(s){return new Al(s)}),this.register(function(s){return new yl(s)}),this.register(function(s){return new wl(s)}),this.register(function(s){return new xl(s)}),this.register(function(s){return new vl(s)}),this.register(function(s){return new ul(s)}),this.register(function(s){return new bl(s)}),this.register(function(s){return new gl(s)}),this.register(function(s){return new Ml(s)}),this.register(function(s){return new kl(s)}),this.register(function(s){return new fl(s)}),this.register(function(s){return new Sl(s)}),this.register(function(s){return new Rl(s)})}load(o,s,n,a){const e=this;let i;if(this.resourcePath!=="")i=this.resourcePath;else if(this.path!==""){const d=Vn.extractUrlBase(o);i=Vn.resolveURL(d,this.path)}else i=Vn.extractUrlBase(o);this.manager.itemStart(o);const c=function(d){a?a(d):console.error(d),e.manager.itemError(o),e.manager.itemEnd(o)},h=new ya(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(o,function(d){try{e.parse(d,i,function(l){s(l),e.manager.itemEnd(o)},c)}catch(l){c(l)}},n,c)}setDRACOLoader(o){return this.dracoLoader=o,this}setKTX2Loader(o){return this.ktx2Loader=o,this}setMeshoptDecoder(o){return this.meshoptDecoder=o,this}register(o){return this.pluginCallbacks.indexOf(o)===-1&&this.pluginCallbacks.push(o),this}unregister(o){return this.pluginCallbacks.indexOf(o)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(o),1),this}parse(o,s,n,a){let e;const i={},c={},h=new TextDecoder;if(typeof o=="string")e=JSON.parse(o);else if(o instanceof ArrayBuffer)if(h.decode(new Uint8Array(o,0,4))===tr){try{i[st.KHR_BINARY_GLTF]=new Ll(o)}catch(r){a&&a(r);return}e=JSON.parse(i[st.KHR_BINARY_GLTF].content)}else e=JSON.parse(h.decode(o));else e=o;if(e.asset===void 0||e.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const d=new ql(e,{path:s||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});d.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){const r=this.pluginCallbacks[l](d);r.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[r.name]=r,i[r.name]=!0}if(e.extensionsUsed)for(let l=0;l<e.extensionsUsed.length;++l){const r=e.extensionsUsed[l],f=e.extensionsRequired||[];switch(r){case st.KHR_MATERIALS_UNLIT:i[r]=new dl;break;case st.KHR_DRACO_MESH_COMPRESSION:i[r]=new _l(e,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:i[r]=new El;break;case st.KHR_MESH_QUANTIZATION:i[r]=new Fl;break;default:f.indexOf(r)>=0&&c[r]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+r+'".')}}d.setExtensions(i),d.setPlugins(c),d.parse(n,a)}parseAsync(o,s){const n=this;return new Promise(function(a,e){n.parse(o,s,a,e)})}}function hl(){let t={};return{get:function(o){return t[o]},add:function(o,s){t[o]=s},remove:function(o){delete t[o]},removeAll:function(){t={}}}}const st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class fl{constructor(o){this.parser=o,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const o=this.parser,s=this.parser.json.nodes||[];for(let n=0,a=s.length;n<a;n++){const e=s[n];e.extensions&&e.extensions[this.name]&&e.extensions[this.name].light!==void 0&&o._addNodeRef(this.cache,e.extensions[this.name].light)}}_loadLight(o){const s=this.parser,n="light:"+o;let a=s.cache.get(n);if(a)return a;const e=s.json,h=((e.extensions&&e.extensions[this.name]||{}).lights||[])[o];let d;const l=new wo(16777215);h.color!==void 0&&l.setRGB(h.color[0],h.color[1],h.color[2],Yo);const r=h.range!==void 0?h.range:0;switch(h.type){case"directional":d=new _r(l),d.target.position.set(0,0,-1),d.add(d.target);break;case"point":d=new Lr(l),d.distance=r;break;case"spot":d=new Rr(l),d.distance=r,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,d.angle=h.spot.outerConeAngle,d.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,d.target.position.set(0,0,-1),d.add(d.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return d.position.set(0,0,0),qo(d,h),h.intensity!==void 0&&(d.intensity=h.intensity),d.name=s.createUniqueName(h.name||"light_"+o),a=Promise.resolve(d),s.cache.add(n,a),a}getDependency(o,s){if(o==="light")return this._loadLight(s)}createNodeAttachment(o){const s=this,n=this.parser,e=n.json.nodes[o],c=(e.extensions&&e.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(h){return n._getNodeRef(s.cache,c,h)})}}class dl{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return bn}extendParams(o,s,n){const a=[];o.color=new wo(1,1,1),o.opacity=1;const e=s.pbrMetallicRoughness;if(e){if(Array.isArray(e.baseColorFactor)){const i=e.baseColorFactor;o.color.setRGB(i[0],i[1],i[2],Yo),o.opacity=i[3]}e.baseColorTexture!==void 0&&a.push(n.assignTexture(o,"map",e.baseColorTexture,An))}return Promise.all(a)}}class ul{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(o,s){const a=this.parser.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=a.extensions[this.name].emissiveStrength;return e!==void 0&&(s.emissiveIntensity=e),Promise.resolve()}}class pl{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Go}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];if(i.clearcoatFactor!==void 0&&(s.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&e.push(n.assignTexture(s,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(s.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&e.push(n.assignTexture(s,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(e.push(n.assignTexture(s,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const c=i.clearcoatNormalTexture.scale;s.clearcoatNormalScale=new mn(c,c)}return Promise.all(e)}}class ml{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Go}extendMaterialParams(o,s){const a=this.parser.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=a.extensions[this.name];return s.dispersion=e.dispersion!==void 0?e.dispersion:0,Promise.resolve()}}class gl{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Go}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return i.iridescenceFactor!==void 0&&(s.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&e.push(n.assignTexture(s,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(s.iridescenceIOR=i.iridescenceIor),s.iridescenceThicknessRange===void 0&&(s.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&e.push(n.assignTexture(s,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(e)}}class yl{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Go}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[];s.sheenColor=new wo(0,0,0),s.sheenRoughness=0,s.sheen=1;const i=a.extensions[this.name];if(i.sheenColorFactor!==void 0){const c=i.sheenColorFactor;s.sheenColor.setRGB(c[0],c[1],c[2],Yo)}return i.sheenRoughnessFactor!==void 0&&(s.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&e.push(n.assignTexture(s,"sheenColorMap",i.sheenColorTexture,An)),i.sheenRoughnessTexture!==void 0&&e.push(n.assignTexture(s,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(e)}}class wl{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Go}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return i.transmissionFactor!==void 0&&(s.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&e.push(n.assignTexture(s,"transmissionMap",i.transmissionTexture)),Promise.all(e)}}class xl{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Go}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];s.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&e.push(n.assignTexture(s,"thicknessMap",i.thicknessTexture)),s.attenuationDistance=i.attenuationDistance||1/0;const c=i.attenuationColor||[1,1,1];return s.attenuationColor=new wo().setRGB(c[0],c[1],c[2],Yo),Promise.all(e)}}class vl{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_IOR}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Go}extendMaterialParams(o,s){const a=this.parser.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=a.extensions[this.name];return s.ior=e.ior!==void 0?e.ior:1.5,Promise.resolve()}}class bl{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Go}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];s.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&e.push(n.assignTexture(s,"specularIntensityMap",i.specularTexture));const c=i.specularColorFactor||[1,1,1];return s.specularColor=new wo().setRGB(c[0],c[1],c[2],Yo),i.specularColorTexture!==void 0&&e.push(n.assignTexture(s,"specularColorMap",i.specularColorTexture,An)),Promise.all(e)}}class kl{constructor(o){this.parser=o,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Go}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return s.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&e.push(n.assignTexture(s,"bumpMap",i.bumpTexture)),Promise.all(e)}}class Ml{constructor(o){this.parser=o,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(o){const n=this.parser.json.materials[o];return!n.extensions||!n.extensions[this.name]?null:Go}extendMaterialParams(o,s){const n=this.parser,a=n.json.materials[o];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const e=[],i=a.extensions[this.name];return i.anisotropyStrength!==void 0&&(s.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(s.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&e.push(n.assignTexture(s,"anisotropyMap",i.anisotropyTexture)),Promise.all(e)}}class zl{constructor(o){this.parser=o,this.name=st.KHR_TEXTURE_BASISU}loadTexture(o){const s=this.parser,n=s.json,a=n.textures[o];if(!a.extensions||!a.extensions[this.name])return null;const e=a.extensions[this.name],i=s.options.ktx2Loader;if(!i){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return s.loadTextureImage(o,e.source,i)}}class Tl{constructor(o){this.parser=o,this.name=st.EXT_TEXTURE_WEBP}loadTexture(o){const s=this.name,n=this.parser,a=n.json,e=a.textures[o];if(!e.extensions||!e.extensions[s])return null;const i=e.extensions[s],c=a.images[i.source];let h=n.textureLoader;if(c.uri){const d=n.options.manager.getHandler(c.uri);d!==null&&(h=d)}return n.loadTextureImage(o,i.source,h)}}class Al{constructor(o){this.parser=o,this.name=st.EXT_TEXTURE_AVIF}loadTexture(o){const s=this.name,n=this.parser,a=n.json,e=a.textures[o];if(!e.extensions||!e.extensions[s])return null;const i=e.extensions[s],c=a.images[i.source];let h=n.textureLoader;if(c.uri){const d=n.options.manager.getHandler(c.uri);d!==null&&(h=d)}return n.loadTextureImage(o,i.source,h)}}class Sl{constructor(o){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=o}loadBufferView(o){const s=this.parser.json,n=s.bufferViews[o];if(n.extensions&&n.extensions[this.name]){const a=n.extensions[this.name],e=this.parser.getDependency("buffer",a.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return e.then(function(c){const h=a.byteOffset||0,d=a.byteLength||0,l=a.count,r=a.byteStride,f=new Uint8Array(c,h,d);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(l,r,f,a.mode,a.filter).then(function(p){return p.buffer}):i.ready.then(function(){const p=new ArrayBuffer(l*r);return i.decodeGltfBuffer(new Uint8Array(p),l,r,f,a.mode,a.filter),p})})}else return null}}class Rl{constructor(o){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=o}createNodeMesh(o){const s=this.parser.json,n=s.nodes[o];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const a=s.meshes[n.mesh];for(const d of a.primitives)if(d.mode!==_o.TRIANGLES&&d.mode!==_o.TRIANGLE_STRIP&&d.mode!==_o.TRIANGLE_FAN&&d.mode!==void 0)return null;const i=n.extensions[this.name].attributes,c=[],h={};for(const d in i)c.push(this.parser.getDependency("accessor",i[d]).then(l=>(h[d]=l,h[d])));return c.length<1?null:(c.push(this.parser.createNodeMesh(o)),Promise.all(c).then(d=>{const l=d.pop(),r=l.isGroup?l.children:[l],f=d[0].count,p=[];for(const w of r){const m=new Dt,y=new at,u=new ss,g=new at(1,1,1),x=new Er(w.geometry,w.material,f);for(let b=0;b<f;b++)h.TRANSLATION&&y.fromBufferAttribute(h.TRANSLATION,b),h.ROTATION&&u.fromBufferAttribute(h.ROTATION,b),h.SCALE&&g.fromBufferAttribute(h.SCALE,b),x.setMatrixAt(b,m.compose(y,u,g));for(const b in h)if(b==="_COLOR_0"){const z=h[b];x.instanceColor=new To(z.array,z.itemSize,z.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&w.geometry.setAttribute(b,h[b]);bi.prototype.copy.call(x,w),this.parser.assignFinalMaterial(x),p.push(x)}return l.isGroup?(l.clear(),l.add(...p),l):p[0]}))}}const tr="glTF",Dn=12,li={JSON:1313821514,BIN:5130562};class Ll{constructor(o){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;const s=new DataView(o,0,Dn),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(o.slice(0,4))),version:s.getUint32(4,!0),length:s.getUint32(8,!0)},this.header.magic!==tr)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-Dn,e=new DataView(o,Dn);let i=0;for(;i<a;){const c=e.getUint32(i,!0);i+=4;const h=e.getUint32(i,!0);if(i+=4,h===li.JSON){const d=new Uint8Array(o,Dn+i,c);this.content=n.decode(d)}else if(h===li.BIN){const d=Dn+i;this.body=o.slice(d,d+c)}i+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class _l{constructor(o,s){if(!s)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=o,this.dracoLoader=s,this.dracoLoader.preload()}decodePrimitive(o,s){const n=this.json,a=this.dracoLoader,e=o.extensions[this.name].bufferView,i=o.extensions[this.name].attributes,c={},h={},d={};for(const l in i){const r=ma[l]||l.toLowerCase();c[r]=i[l]}for(const l in o.attributes){const r=ma[l]||l.toLowerCase();if(i[l]!==void 0){const f=n.accessors[o.attributes[l]],p=Tn[f.componentType];d[r]=p.name,h[r]=f.normalized===!0}}return s.getDependency("bufferView",e).then(function(l){return new Promise(function(r,f){a.decodeDracoFile(l,function(p){for(const w in p.attributes){const m=p.attributes[w],y=h[w];y!==void 0&&(m.normalized=y)}r(p)},c,d,Yo,f)})})}}class El{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(o,s){return(s.texCoord===void 0||s.texCoord===o.channel)&&s.offset===void 0&&s.rotation===void 0&&s.scale===void 0||(o=o.clone(),s.texCoord!==void 0&&(o.channel=s.texCoord),s.offset!==void 0&&o.offset.fromArray(s.offset),s.rotation!==void 0&&(o.rotation=s.rotation),s.scale!==void 0&&o.repeat.fromArray(s.scale),o.needsUpdate=!0),o}}class Fl{constructor(){this.name=st.KHR_MESH_QUANTIZATION}}class or extends Jr{constructor(o,s,n,a){super(o,s,n,a)}copySampleValue_(o){const s=this.resultBuffer,n=this.sampleValues,a=this.valueSize,e=o*a*3+a;for(let i=0;i!==a;i++)s[i]=n[e+i];return s}interpolate_(o,s,n,a){const e=this.resultBuffer,i=this.sampleValues,c=this.valueSize,h=c*2,d=c*3,l=a-s,r=(n-s)/l,f=r*r,p=f*r,w=o*d,m=w-d,y=-2*p+3*f,u=p-f,g=1-y,x=u-f+r;for(let b=0;b!==c;b++){const z=i[m+b+c],T=i[m+b+h]*l,A=i[w+b+c],S=i[w+b]*l;e[b]=g*z+x*T+y*A+u*S}return e}}const Il=new ss;class Pl extends or{interpolate_(o,s,n,a){const e=super.interpolate_(o,s,n,a);return Il.fromArray(e).normalize().toArray(e),e}}const _o={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Tn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hi={9728:so,9729:$t,9984:Dr,9985:jr,9986:Cr,9987:cn},fi={33071:Or,33648:Nr,10497:Qs},Xs={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ma={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},tn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Cl={CUBICSPLINE:void 0,LINEAR:Mi,STEP:Zr},Ws={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function jl(t){return t.DefaultMaterial===void 0&&(t.DefaultMaterial=new ki({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qr})),t.DefaultMaterial}function fn(t,o,s){for(const n in s.extensions)t[n]===void 0&&(o.userData.gltfExtensions=o.userData.gltfExtensions||{},o.userData.gltfExtensions[n]=s.extensions[n])}function qo(t,o){o.extras!==void 0&&(typeof o.extras=="object"?Object.assign(t.userData,o.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+o.extras))}function Dl(t,o,s){let n=!1,a=!1,e=!1;for(let d=0,l=o.length;d<l;d++){const r=o[d];if(r.POSITION!==void 0&&(n=!0),r.NORMAL!==void 0&&(a=!0),r.COLOR_0!==void 0&&(e=!0),n&&a&&e)break}if(!n&&!a&&!e)return Promise.resolve(t);const i=[],c=[],h=[];for(let d=0,l=o.length;d<l;d++){const r=o[d];if(n){const f=r.POSITION!==void 0?s.getDependency("accessor",r.POSITION):t.attributes.position;i.push(f)}if(a){const f=r.NORMAL!==void 0?s.getDependency("accessor",r.NORMAL):t.attributes.normal;c.push(f)}if(e){const f=r.COLOR_0!==void 0?s.getDependency("accessor",r.COLOR_0):t.attributes.color;h.push(f)}}return Promise.all([Promise.all(i),Promise.all(c),Promise.all(h)]).then(function(d){const l=d[0],r=d[1],f=d[2];return n&&(t.morphAttributes.position=l),a&&(t.morphAttributes.normal=r),e&&(t.morphAttributes.color=f),t.morphTargetsRelative=!0,t})}function Nl(t,o){if(t.updateMorphTargets(),o.weights!==void 0)for(let s=0,n=o.weights.length;s<n;s++)t.morphTargetInfluences[s]=o.weights[s];if(o.extras&&Array.isArray(o.extras.targetNames)){const s=o.extras.targetNames;if(t.morphTargetInfluences.length===s.length){t.morphTargetDictionary={};for(let n=0,a=s.length;n<a;n++)t.morphTargetDictionary[s[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ol(t){let o;const s=t.extensions&&t.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(s?o="draco:"+s.bufferView+":"+s.indices+":"+Ks(s.attributes):o=t.indices+":"+Ks(t.attributes)+":"+t.mode,t.targets!==void 0)for(let n=0,a=t.targets.length;n<a;n++)o+=":"+Ks(t.targets[n]);return o}function Ks(t){let o="";const s=Object.keys(t).sort();for(let n=0,a=s.length;n<a;n++)o+=s[n]+":"+t[s[n]]+";";return o}function ga(t){switch(t){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Bl(t){return t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?"image/jpeg":t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?"image/webp":t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ul=new Dt;class ql{constructor(o={},s={}){this.json=o,this.extensions={},this.plugins={},this.options=s,this.cache=new hl,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,a=-1,e=!1,i=-1;if(typeof navigator<"u"){const c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;const h=c.match(/Version\/(\d+)/);a=n&&h?parseInt(h[1],10):-1,e=c.indexOf("Firefox")>-1,i=e?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&a<17||e&&i<98?this.textureLoader=new Fr(this.options.manager):this.textureLoader=new Ir(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ya(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(o){this.extensions=o}setPlugins(o){this.plugins=o}parse(o,s){const n=this,a=this.json,e=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(i){return i._markDefs&&i._markDefs()}),Promise.all(this._invokeAll(function(i){return i.beforeRoot&&i.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(i){const c={scene:i[0][a.scene||0],scenes:i[0],animations:i[1],cameras:i[2],asset:a.asset,parser:n,userData:{}};return fn(e,c,a),qo(c,a),Promise.all(n._invokeAll(function(h){return h.afterRoot&&h.afterRoot(c)})).then(function(){for(const h of c.scenes)h.updateMatrixWorld();o(c)})}).catch(s)}_markDefs(){const o=this.json.nodes||[],s=this.json.skins||[],n=this.json.meshes||[];for(let a=0,e=s.length;a<e;a++){const i=s[a].joints;for(let c=0,h=i.length;c<h;c++)o[i[c]].isBone=!0}for(let a=0,e=o.length;a<e;a++){const i=o[a];i.mesh!==void 0&&(this._addNodeRef(this.meshCache,i.mesh),i.skin!==void 0&&(n[i.mesh].isSkinnedMesh=!0)),i.camera!==void 0&&this._addNodeRef(this.cameraCache,i.camera)}}_addNodeRef(o,s){s!==void 0&&(o.refs[s]===void 0&&(o.refs[s]=o.uses[s]=0),o.refs[s]++)}_getNodeRef(o,s,n){if(o.refs[s]<=1)return n;const a=n.clone(),e=(i,c)=>{const h=this.associations.get(i);h!=null&&this.associations.set(c,h);for(const[d,l]of i.children.entries())e(l,c.children[d])};return e(n,a),a.name+="_instance_"+o.uses[s]++,a}_invokeOne(o){const s=Object.values(this.plugins);s.push(this);for(let n=0;n<s.length;n++){const a=o(s[n]);if(a)return a}return null}_invokeAll(o){const s=Object.values(this.plugins);s.unshift(this);const n=[];for(let a=0;a<s.length;a++){const e=o(s[a]);e&&n.push(e)}return n}getDependency(o,s){const n=o+":"+s;let a=this.cache.get(n);if(!a){switch(o){case"scene":a=this.loadScene(s);break;case"node":a=this._invokeOne(function(e){return e.loadNode&&e.loadNode(s)});break;case"mesh":a=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(s)});break;case"accessor":a=this.loadAccessor(s);break;case"bufferView":a=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(s)});break;case"buffer":a=this.loadBuffer(s);break;case"material":a=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(s)});break;case"texture":a=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(s)});break;case"skin":a=this.loadSkin(s);break;case"animation":a=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(s)});break;case"camera":a=this.loadCamera(s);break;default:if(a=this._invokeOne(function(e){return e!=this&&e.getDependency&&e.getDependency(o,s)}),!a)throw new Error("Unknown type: "+o);break}this.cache.add(n,a)}return a}getDependencies(o){let s=this.cache.get(o);if(!s){const n=this,a=this.json[o+(o==="mesh"?"es":"s")]||[];s=Promise.all(a.map(function(e,i){return n.getDependency(o,i)})),this.cache.add(o,s)}return s}loadBuffer(o){const s=this.json.buffers[o],n=this.fileLoader;if(s.type&&s.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+s.type+" buffer type is not supported.");if(s.uri===void 0&&o===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(e,i){n.load(Vn.resolveURL(s.uri,a.path),e,void 0,function(){i(new Error('THREE.GLTFLoader: Failed to load buffer "'+s.uri+'".'))})})}loadBufferView(o){const s=this.json.bufferViews[o];return this.getDependency("buffer",s.buffer).then(function(n){const a=s.byteLength||0,e=s.byteOffset||0;return n.slice(e,e+a)})}loadAccessor(o){const s=this,n=this.json,a=this.json.accessors[o];if(a.bufferView===void 0&&a.sparse===void 0){const i=Xs[a.type],c=Tn[a.componentType],h=a.normalized===!0,d=new c(a.count*i);return Promise.resolve(new Jt(d,i,h))}const e=[];return a.bufferView!==void 0?e.push(this.getDependency("bufferView",a.bufferView)):e.push(null),a.sparse!==void 0&&(e.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),e.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(e).then(function(i){const c=i[0],h=Xs[a.type],d=Tn[a.componentType],l=d.BYTES_PER_ELEMENT,r=l*h,f=a.byteOffset||0,p=a.bufferView!==void 0?n.bufferViews[a.bufferView].byteStride:void 0,w=a.normalized===!0;let m,y;if(p&&p!==r){const u=Math.floor(f/p),g="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+u+":"+a.count;let x=s.cache.get(g);x||(m=new d(c,u*p,a.count*p/l),x=new Pr(m,p/l),s.cache.add(g,x)),y=new Ma(x,h,f%p/l,w)}else c===null?m=new d(a.count*h):m=new d(c,f,a.count*h),y=new Jt(m,h,w);if(a.sparse!==void 0){const u=Xs.SCALAR,g=Tn[a.sparse.indices.componentType],x=a.sparse.indices.byteOffset||0,b=a.sparse.values.byteOffset||0,z=new g(i[1],x,a.sparse.count*u),T=new d(i[2],b,a.sparse.count*h);c!==null&&(y=new Jt(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let A=0,S=z.length;A<S;A++){const L=z[A];if(y.setX(L,T[A*h]),h>=2&&y.setY(L,T[A*h+1]),h>=3&&y.setZ(L,T[A*h+2]),h>=4&&y.setW(L,T[A*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=w}return y})}loadTexture(o){const s=this.json,n=this.options,e=s.textures[o].source,i=s.images[e];let c=this.textureLoader;if(i.uri){const h=n.manager.getHandler(i.uri);h!==null&&(c=h)}return this.loadTextureImage(o,e,c)}loadTextureImage(o,s,n){const a=this,e=this.json,i=e.textures[o],c=e.images[s],h=(c.uri||c.bufferView)+":"+i.sampler;if(this.textureCache[h])return this.textureCache[h];const d=this.loadImageSource(s,n).then(function(l){l.flipY=!1,l.name=i.name||c.name||"",l.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(l.name=c.uri);const f=(e.samplers||{})[i.sampler]||{};return l.magFilter=hi[f.magFilter]||$t,l.minFilter=hi[f.minFilter]||cn,l.wrapS=fi[f.wrapS]||Qs,l.wrapT=fi[f.wrapT]||Qs,l.generateMipmaps=!l.isCompressedTexture&&l.minFilter!==so&&l.minFilter!==$t,a.associations.set(l,{textures:o}),l}).catch(function(){return null});return this.textureCache[h]=d,d}loadImageSource(o,s){const n=this,a=this.json,e=this.options;if(this.sourceCache[o]!==void 0)return this.sourceCache[o].then(r=>r.clone());const i=a.images[o],c=self.URL||self.webkitURL;let h=i.uri||"",d=!1;if(i.bufferView!==void 0)h=n.getDependency("bufferView",i.bufferView).then(function(r){d=!0;const f=new Blob([r],{type:i.mimeType});return h=c.createObjectURL(f),h});else if(i.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+o+" is missing URI and bufferView");const l=Promise.resolve(h).then(function(r){return new Promise(function(f,p){let w=f;s.isImageBitmapLoader===!0&&(w=function(m){const y=new Zs(m);y.needsUpdate=!0,f(y)}),s.load(Vn.resolveURL(r,e.path),w,void 0,p)})}).then(function(r){return d===!0&&c.revokeObjectURL(h),qo(r,i),r.userData.mimeType=i.mimeType||Bl(i.uri),r}).catch(function(r){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),r});return this.sourceCache[o]=l,l}assignTexture(o,s,n,a){const e=this;return this.getDependency("texture",n.index).then(function(i){if(!i)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(i=i.clone(),i.channel=n.texCoord),e.extensions[st.KHR_TEXTURE_TRANSFORM]){const c=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(c){const h=e.associations.get(i);i=e.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(i,c),e.associations.set(i,h)}}return a!==void 0&&(i.colorSpace=a),o[s]=i,i})}assignFinalMaterial(o){const s=o.geometry;let n=o.material;const a=s.attributes.tangent===void 0,e=s.attributes.color!==void 0,i=s.attributes.normal===void 0;if(o.isPoints){const c="PointsMaterial:"+n.uuid;let h=this.cache.get(c);h||(h=new Br,Os.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,h.sizeAttenuation=!1,this.cache.add(c,h)),n=h}else if(o.isLine){const c="LineBasicMaterial:"+n.uuid;let h=this.cache.get(c);h||(h=new Ur,Os.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,this.cache.add(c,h)),n=h}if(a||e||i){let c="ClonedMaterial:"+n.uuid+":";a&&(c+="derivative-tangents:"),e&&(c+="vertex-colors:"),i&&(c+="flat-shading:");let h=this.cache.get(c);h||(h=n.clone(),e&&(h.vertexColors=!0),i&&(h.flatShading=!0),a&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(c,h),this.associations.set(h,this.associations.get(n))),n=h}o.material=n}getMaterialType(){return ki}loadMaterial(o){const s=this,n=this.json,a=this.extensions,e=n.materials[o];let i;const c={},h=e.extensions||{},d=[];if(h[st.KHR_MATERIALS_UNLIT]){const r=a[st.KHR_MATERIALS_UNLIT];i=r.getMaterialType(),d.push(r.extendParams(c,e,s))}else{const r=e.pbrMetallicRoughness||{};if(c.color=new wo(1,1,1),c.opacity=1,Array.isArray(r.baseColorFactor)){const f=r.baseColorFactor;c.color.setRGB(f[0],f[1],f[2],Yo),c.opacity=f[3]}r.baseColorTexture!==void 0&&d.push(s.assignTexture(c,"map",r.baseColorTexture,An)),c.metalness=r.metallicFactor!==void 0?r.metallicFactor:1,c.roughness=r.roughnessFactor!==void 0?r.roughnessFactor:1,r.metallicRoughnessTexture!==void 0&&(d.push(s.assignTexture(c,"metalnessMap",r.metallicRoughnessTexture)),d.push(s.assignTexture(c,"roughnessMap",r.metallicRoughnessTexture))),i=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(o)}),d.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(o,c)})))}e.doubleSided===!0&&(c.side=Eo);const l=e.alphaMode||Ws.OPAQUE;if(l===Ws.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,l===Ws.MASK&&(c.alphaTest=e.alphaCutoff!==void 0?e.alphaCutoff:.5)),e.normalTexture!==void 0&&i!==bn&&(d.push(s.assignTexture(c,"normalMap",e.normalTexture)),c.normalScale=new mn(1,1),e.normalTexture.scale!==void 0)){const r=e.normalTexture.scale;c.normalScale.set(r,r)}if(e.occlusionTexture!==void 0&&i!==bn&&(d.push(s.assignTexture(c,"aoMap",e.occlusionTexture)),e.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=e.occlusionTexture.strength)),e.emissiveFactor!==void 0&&i!==bn){const r=e.emissiveFactor;c.emissive=new wo().setRGB(r[0],r[1],r[2],Yo)}return e.emissiveTexture!==void 0&&i!==bn&&d.push(s.assignTexture(c,"emissiveMap",e.emissiveTexture,An)),Promise.all(d).then(function(){const r=new i(c);return e.name&&(r.name=e.name),qo(r,e),s.associations.set(r,{materials:o}),e.extensions&&fn(a,r,e),r})}createUniqueName(o){const s=qr.sanitizeNodeName(o||"");return s in this.nodeNamesUsed?s+"_"+ ++this.nodeNamesUsed[s]:(this.nodeNamesUsed[s]=0,s)}loadGeometries(o){const s=this,n=this.extensions,a=this.primitiveCache;function e(c){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,s).then(function(h){return di(h,c,s)})}const i=[];for(let c=0,h=o.length;c<h;c++){const d=o[c],l=Ol(d),r=a[l];if(r)i.push(r.promise);else{let f;d.extensions&&d.extensions[st.KHR_DRACO_MESH_COMPRESSION]?f=e(d):f=di(new Fo,d,s),a[l]={primitive:d,promise:f},i.push(f)}}return Promise.all(i)}loadMesh(o){const s=this,n=this.json,a=this.extensions,e=n.meshes[o],i=e.primitives,c=[];for(let h=0,d=i.length;h<d;h++){const l=i[h].material===void 0?jl(this.cache):this.getDependency("material",i[h].material);c.push(l)}return c.push(s.loadGeometries(i)),Promise.all(c).then(function(h){const d=h.slice(0,h.length-1),l=h[h.length-1],r=[];for(let p=0,w=l.length;p<w;p++){const m=l[p],y=i[p];let u;const g=d[p];if(y.mode===_o.TRIANGLES||y.mode===_o.TRIANGLE_STRIP||y.mode===_o.TRIANGLE_FAN||y.mode===void 0)u=e.isSkinnedMesh===!0?new Vr(m,g):new co(m,g),u.isSkinnedMesh===!0&&u.normalizeSkinWeights(),y.mode===_o.TRIANGLE_STRIP?u.geometry=Da(u.geometry,ec):y.mode===_o.TRIANGLE_FAN&&(u.geometry=Da(u.geometry,tc));else if(y.mode===_o.LINES)u=new Hr(m,g);else if(y.mode===_o.LINE_STRIP)u=new Yr(m,g);else if(y.mode===_o.LINE_LOOP)u=new Gr(m,g);else if(y.mode===_o.POINTS)u=new ln(m,g);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(u.geometry.morphAttributes).length>0&&Nl(u,e),u.name=s.createUniqueName(e.name||"mesh_"+o),qo(u,e),y.extensions&&fn(a,u,y),s.assignFinalMaterial(u),r.push(u)}for(let p=0,w=r.length;p<w;p++)s.associations.set(r[p],{meshes:o,primitives:p});if(r.length===1)return e.extensions&&fn(a,r[0],e),r[0];const f=new xs;e.extensions&&fn(a,f,e),s.associations.set(f,{meshes:o});for(let p=0,w=r.length;p<w;p++)f.add(r[p]);return f})}loadCamera(o){let s;const n=this.json.cameras[o],a=n[n.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?s=new $r(Ho.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):n.type==="orthographic"&&(s=new en(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),n.name&&(s.name=this.createUniqueName(n.name)),qo(s,n),Promise.resolve(s)}loadSkin(o){const s=this.json.skins[o],n=[];for(let a=0,e=s.joints.length;a<e;a++)n.push(this._loadNodeShallow(s.joints[a]));return s.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",s.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(a){const e=a.pop(),i=a,c=[],h=[];for(let d=0,l=i.length;d<l;d++){const r=i[d];if(r){c.push(r);const f=new Dt;e!==null&&f.fromArray(e.array,d*16),h.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',s.joints[d])}return new Xr(c,h)})}loadAnimation(o){const s=this.json,n=this,a=s.animations[o],e=a.name?a.name:"animation_"+o,i=[],c=[],h=[],d=[],l=[];for(let r=0,f=a.channels.length;r<f;r++){const p=a.channels[r],w=a.samplers[p.sampler],m=p.target,y=m.node,u=a.parameters!==void 0?a.parameters[w.input]:w.input,g=a.parameters!==void 0?a.parameters[w.output]:w.output;m.node!==void 0&&(i.push(this.getDependency("node",y)),c.push(this.getDependency("accessor",u)),h.push(this.getDependency("accessor",g)),d.push(w),l.push(m))}return Promise.all([Promise.all(i),Promise.all(c),Promise.all(h),Promise.all(d),Promise.all(l)]).then(function(r){const f=r[0],p=r[1],w=r[2],m=r[3],y=r[4],u=[];for(let x=0,b=f.length;x<b;x++){const z=f[x],T=p[x],A=w[x],S=m[x],L=y[x];if(z===void 0)continue;z.updateMatrix&&z.updateMatrix();const k=n._createAnimationTracks(z,T,A,S,L);if(k)for(let M=0;M<k.length;M++)u.push(k[M])}const g=new Wr(e,void 0,u);return qo(g,a),g})}createNodeMesh(o){const s=this.json,n=this,a=s.nodes[o];return a.mesh===void 0?null:n.getDependency("mesh",a.mesh).then(function(e){const i=n._getNodeRef(n.meshCache,a.mesh,e);return a.weights!==void 0&&i.traverse(function(c){if(c.isMesh)for(let h=0,d=a.weights.length;h<d;h++)c.morphTargetInfluences[h]=a.weights[h]}),i})}loadNode(o){const s=this.json,n=this,a=s.nodes[o],e=n._loadNodeShallow(o),i=[],c=a.children||[];for(let d=0,l=c.length;d<l;d++)i.push(n.getDependency("node",c[d]));const h=a.skin===void 0?Promise.resolve(null):n.getDependency("skin",a.skin);return Promise.all([e,Promise.all(i),h]).then(function(d){const l=d[0],r=d[1],f=d[2];f!==null&&l.traverse(function(p){p.isSkinnedMesh&&p.bind(f,Ul)});for(let p=0,w=r.length;p<w;p++)l.add(r[p]);return l})}_loadNodeShallow(o){const s=this.json,n=this.extensions,a=this;if(this.nodeCache[o]!==void 0)return this.nodeCache[o];const e=s.nodes[o],i=e.name?a.createUniqueName(e.name):"",c=[],h=a._invokeOne(function(d){return d.createNodeMesh&&d.createNodeMesh(o)});return h&&c.push(h),e.camera!==void 0&&c.push(a.getDependency("camera",e.camera).then(function(d){return a._getNodeRef(a.cameraCache,e.camera,d)})),a._invokeAll(function(d){return d.createNodeAttachment&&d.createNodeAttachment(o)}).forEach(function(d){c.push(d)}),this.nodeCache[o]=Promise.all(c).then(function(d){let l;if(e.isBone===!0?l=new Kr:d.length>1?l=new xs:d.length===1?l=d[0]:l=new bi,l!==d[0])for(let r=0,f=d.length;r<f;r++)l.add(d[r]);if(e.name&&(l.userData.name=e.name,l.name=i),qo(l,e),e.extensions&&fn(n,l,e),e.matrix!==void 0){const r=new Dt;r.fromArray(e.matrix),l.applyMatrix4(r)}else e.translation!==void 0&&l.position.fromArray(e.translation),e.rotation!==void 0&&l.quaternion.fromArray(e.rotation),e.scale!==void 0&&l.scale.fromArray(e.scale);if(!a.associations.has(l))a.associations.set(l,{});else if(e.mesh!==void 0&&a.meshCache.refs[e.mesh]>1){const r=a.associations.get(l);a.associations.set(l,{...r})}return a.associations.get(l).nodes=o,l}),this.nodeCache[o]}loadScene(o){const s=this.extensions,n=this.json.scenes[o],a=this,e=new xs;n.name&&(e.name=a.createUniqueName(n.name)),qo(e,n),n.extensions&&fn(s,e,n);const i=n.nodes||[],c=[];for(let h=0,d=i.length;h<d;h++)c.push(a.getDependency("node",i[h]));return Promise.all(c).then(function(h){for(let l=0,r=h.length;l<r;l++)e.add(h[l]);const d=l=>{const r=new Map;for(const[f,p]of a.associations)(f instanceof Os||f instanceof Zs)&&r.set(f,p);return l.traverse(f=>{const p=a.associations.get(f);p!=null&&r.set(f,p)}),r};return a.associations=d(e),e})}_createAnimationTracks(o,s,n,a,e){const i=[],c=o.name?o.name:o.uuid,h=[];tn[e.path]===tn.weights?o.traverse(function(f){f.morphTargetInfluences&&h.push(f.name?f.name:f.uuid)}):h.push(c);let d;switch(tn[e.path]){case tn.weights:d=Oa;break;case tn.rotation:d=Ba;break;case tn.translation:case tn.scale:d=Na;break;default:switch(n.itemSize){case 1:d=Oa;break;case 2:case 3:default:d=Na;break}break}const l=a.interpolation!==void 0?Cl[a.interpolation]:Mi,r=this._getArrayFromAccessor(n);for(let f=0,p=h.length;f<p;f++){const w=new d(h[f]+"."+tn[e.path],s.array,r,l);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(w),i.push(w)}return i}_getArrayFromAccessor(o){let s=o.array;if(o.normalized){const n=ga(s.constructor),a=new Float32Array(s.length);for(let e=0,i=s.length;e<i;e++)a[e]=s[e]*n;s=a}return s}_createCubicSplineTrackInterpolant(o){o.createInterpolant=function(n){const a=this instanceof Ba?Pl:or;return new a(this.times,this.values,this.getValueSize()/3,n)},o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Vl(t,o,s){const n=o.attributes,a=new va;if(n.POSITION!==void 0){const c=s.json.accessors[n.POSITION],h=c.min,d=c.max;if(h!==void 0&&d!==void 0){if(a.set(new at(h[0],h[1],h[2]),new at(d[0],d[1],d[2])),c.normalized){const l=ga(Tn[c.componentType]);a.min.multiplyScalar(l),a.max.multiplyScalar(l)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const e=o.targets;if(e!==void 0){const c=new at,h=new at;for(let d=0,l=e.length;d<l;d++){const r=e[d];if(r.POSITION!==void 0){const f=s.json.accessors[r.POSITION],p=f.min,w=f.max;if(p!==void 0&&w!==void 0){if(h.setX(Math.max(Math.abs(p[0]),Math.abs(w[0]))),h.setY(Math.max(Math.abs(p[1]),Math.abs(w[1]))),h.setZ(Math.max(Math.abs(p[2]),Math.abs(w[2]))),f.normalized){const m=ga(Tn[f.componentType]);h.multiplyScalar(m)}c.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(c)}t.boundingBox=a;const i=new yi;a.getCenter(i.center),i.radius=a.min.distanceTo(a.max)/2,t.boundingSphere=i}function di(t,o,s){const n=o.attributes,a=[];function e(i,c){return s.getDependency("accessor",i).then(function(h){t.setAttribute(c,h)})}for(const i in n){const c=ma[i]||i.toLowerCase();c in t.attributes||a.push(e(n[i],c))}if(o.indices!==void 0&&!t.index){const i=s.getDependency("accessor",o.indices).then(function(c){t.setIndex(c)});a.push(i)}return Ua.workingColorSpace!==Yo&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ua.workingColorSpace}" not supported.`),qo(t,o),Vl(t,o,s),Promise.all(a).then(function(){return o.targets!==void 0?Dl(t,o.targets,s):t})}const qe=(t,o,s)=>{const n=Math.min(1,Math.max(0,(s-t)/(o-t)));return n*n*(3-2*n)},ys=()=>Math.random()<.5?-1:1;function Hl(t,o){const s=o.paws[0].knead={},n=o.paws[2].knead={};let a=[],e=-1,i=-1,c=0,h=0;function d(l,r,f,p){const w=r===0?.89:r===e?.85:r%2?.967:1,m=p*w,y=(z,T,A,S)=>qe(z,T,f)*qe(S,A,f);l.reach=m*y(.052,.268,.389,.584),l.press=m*y(.354,.768,1.065,1.53);const u=r>1?1:0,g=r+2<=e?1:0,x=(z,T,A,S,L,k,M)=>p*(z+(T-z)*qe(S,L,f)-(T-A)*qe(k,M,f));l.curl=p*.71*u*qe(.285,0,f)+x(0,w,.71*g,1.039,1.59,1.805,2),l.release=m*y(1.415,1.658,1.729,1.997),l.lift=x(.745*u,w,0,.015,.166,.229,.443)+p*g*.745*qe(1.421,1.978,f)+.58*l.release*(1-g);const b=!r&&t.maddie&&!t.deckTuck&&p>0&&f<.91;l.unfold=b?qe(.01,.545,f)*qe(0,.81,m):void 0,l.ahead=x(.51*u,w,.51*g,b?.093:.057,b?.723:.368,1.521,1.924),b&&(l.lift=m*y(.008,.212,.481,.756),l.reach=m*y(.084,.367,.492,.718),l.press=m*y(.646,.895,1.065,1.53))}return d(s,0,0,0),d(n,0,0,0),(l,r,f)=>{const p=t.time;r&&(h=p+.39);const w=t.mode==="lie"&&t.lie>.94&&t.sleep<.18&&!t.toy&&t.annoy<.24;if(!a.length&&w&&r&&f&&p>c&&t.pleasure>.394){i=o.restSide,e=3+Math.floor(4*Math.random());const g=.438+.113*Math.random();a.push(p);for(let x=0;x<=e+1;x++)a.push(a[x]+g*(.96+.165*Math.random()+(x===e?.156:0)))}let m=0,y=0;if(a.length){let g=0;for(;g<a.length-2&&p>a[g+1];)g++;const x=Math.min(1,(p-a[g])/(a[g+1]-a[g]));!g&&t.maddie&&!t.deckTuck&&t.mode==="stand"?e=0:(!w||p>h)&&(e=Math.min(e,g+1));const b=qe(.72,.952,t.lie)*qe(.47,.188,t.sleep)*qe(.44,.236,t.annoy),z=g%2?-i:i;for(let T=0;T<2;T++){const A=g-T,S=(T?-z:z)>0?n:s;A<0||A>e||(d(S,A,x+T,b),S===s?m=b:y=b)}(p>=a[e+2]||!b)&&(a=[],c=p+.727+Math.random()*1.452)}m||d(s,0,0,0),y||d(n,0,0,0);const u=(g,x,b)=>o[g]+=(x-o[g])*(1-Math.exp(-l*b));u("leanOn",n.press-s.press+.31*(s.lift-n.lift),11.8),u("advance",n.ahead+s.ahead,7.48),t.knead+=(Math.max(m,y)-t.knead)*(1-Math.exp(-l*9))}}function Yl(t){const o=t.padLimit??b0,s=t.padLimit?o-.548:3.46,n=t.motion={bearing:0,turnOut:0,cycle:0,backStep:0,bowTurn:0,gatherPads:!1,lineUp:0,leadYaw:0,cadence:1,gait:0,pivot:0,brace:0,lead:1,waking:0,shift:0,arch:0,reach:0,raise:0,bow:0,squint:0,forward:0,tilt:0,trail:0,listen:0,inspect:0,settle:0,pressSide:0,offerChin:0,seatLoad:0,tuckIn:0,lounge:0,unweight:0,leanOn:0,advance:0,tip:0,interest:0,weight:0,carry:0,restSide:1,offset:0,shimmy:0,runOut:0,gallop:0,coil:0,burst:0,brake:0,draw:0,drive:0,follow:0,rollIn:0},a=n.paws=Array.from({length:4},()=>({z:0,lift:0,flex:0,extend:0,fromRest:0,remaining:0}));let e=null,i=1,c=0,h=.49,d=.04,l=.49,r=0,f=0,p=0,w=0,m=0,y=0,u=0,g=.446,x=null;function b(ne){r=t.lie,f=t.time,e=t.time+Math.max(n.gait?1.3:0,.47*Math.max(t.sit,t.walk,.8*t.lie)+.32*t.sleep),i=.895+.112*Math.random(),u=.493+.19*r+.21*t.sleep+.28*(Math.random()-.5),g=.555+.046*Math.random()+.079*r,h=.485+.026*Math.random(),d=.031+.026*Math.random();const oe=t.heading+t.yawRate/12,ee=Math.sin(oe),I=Math.cos(oe),j=(W,he,de)=>Math.abs(he)<.001?10:(o-.175*Math.abs(de)-Math.sign(he)*W)/Math.abs(he),q=Math.min(j(t.pos.x,ee,I),j(t.pos.z,I,ee))-t.step/14,$=k0+h+.195+d-q;if(p=$>.015?Math.min(1.13,$+.043):0,w=0,!p&&ne&&Math.max(Math.abs(t.pos.x),Math.abs(t.pos.z))<2.03&&n.reach<.04){const W=Math.atan2(ne.x-t.pos.x,ne.z-t.pos.z)-oe,he=Math.atan2(Math.sin(W),Math.cos(W)),de=Math.abs(he)<.055?n.restSide:Math.sign(he),ue=.854-Math.abs(he)+.054*(Math.random()-.5);ue>.203&&(w=-de*ue,y=t.time+Math.max(n.gait?1.493:.155,.606*t.sit+.984*t.lie+.23*t.sleep),m=.396+.437*ue,e=y+m+.538)}return p&&(y=Math.max(e,t.time+.77*t.sit+1.16*t.lie+.24*t.sleep),m=.39+.86*p,e=y+m+.655),l=h,c=0,x=null,t.stretch<.1&&(n.lead=w?-Math.sign(w):r>.65?n.restSide:ys()),e+(3.94+u)/i}function z(ne){if(!x){const W=Math.max(n.bow,n.reach,n.trail,n.waking),he=a[0].lift>a[2].lift?-1:a[2].lift>0?1:n.lead,de=n.waking>0&&n.waking<=.497?-n.restSide:he;x={progress:0,load:.49*W,duration:.176+.392*W,first:de,from:{...n},stretch:t.stretch,pads:a.map(ue=>({...ue}))}}const oe=x;oe.progress=Math.min(1,oe.progress+ne/oe.duration);const ee=oe.progress,I=1-qe(.08,.965,ee);for(const W of["bow","arch","brace","raise","reach","tilt","shift","squint","waking","forward","trail"])n[W]=oe.from[W]*I;t.stretch=oe.stretch*I;const j=.107*oe.stretch,q=.085*oe.stretch,$=oe.from.waking;if($>0&&oe.from.reach>0){const W=$>.497?.497:0;n.wristFold=($-W)*qe(.441+j,0,ee)+W*qe(.939,.492+q,ee)}for(let W=0;W<4;W++){const he=oe.pads[W],de=a[W],ue=(W<2?-1:1)===oe.first,fe=W%2===0?ue:!ue,pe=W%2===0,se=fe?ee:ee-(pe?.492+q:.43),C=fe?j:-q,ae=1-qe(.037,pe?.407+C:.519,se),G=pe?.449+C:.556,Z=Math.abs(he.z)+.241*he.remaining,Q=pe?qe(0,.29,Z):qe(.025,.58,Z),me=se>=G?0:Math.sin(Math.PI*qe(0,G,se))*Q;de.z=he.z*ae,de.extend=he.extend*ae,de.fromRest=he.fromRest*ae,de.remaining=he.remaining*ae,de.flex=he.flex*ae+.24*me;const ye=pe?Math.max(.72*qe(.05,.68,$),.55*he.fromRest):0;de.lift=he.lift*ae+.111*me*(1-ye)}ee===1&&(e=null,x=null)}function T(ne){if(n.backStep=n.bowTurn=n.lineUp=n.leadYaw=0,n.gatherPads=!1,n.wristFold=null,t.mode!=="stretch"){e!==null&&z(ne);return}if(w&&t.time<e+.881){const se=C=>qe(y,y+m,C);n.bowTurn=w*(se(t.time)-se(t.time-ne))/ne,n.leadYaw=.736*w*(1-se(t.time)),n.lineUp=qe(y-.31,y+.059,t.time)*(1-qe(e+.473,e+.881,t.time))}if(p&&t.time>=y&&t.time<e){const se=C=>qe(y,y+m,C);n.backStep=-p*(se(t.time)-se(t.time-ne))/ne}const oe=(t.time-e)*i,ee=oe-u*qe(1.22,2.156+u,oe),I=(se,C)=>qe(se,C,ee),j=(se,C,ae,G)=>I(se,C)*(1-I(ae,G)),q=qe(0,.21,t.time-f),$=(se,C,ae)=>{const G=se[C]+(ae-se[C])*q;se[C]=Math.abs(G)<1e-5?0:G},W=(se,C)=>$(n,se,C);if(ee<2.06){const se=(C,ae)=>Math.abs(ae)<.001?h:(s-Math.sign(ae)*C)/Math.abs(ae);l=Math.max(0,Math.min(h,se(t.pos.x,Math.sin(t.heading)),se(t.pos.z,Math.cos(t.heading))))}const he=l*I(2.06,3.12),ue=Math.max(Math.abs(t.pos.x+Math.sin(t.heading)*(he-c)),Math.abs(t.pos.z+Math.cos(t.heading)*(he-c)))<s+.01?he-c:0;t.pos.x+=Math.sin(t.heading)*ue,t.pos.z+=Math.cos(t.heading)*ue,c=he;const fe=j(0,.21,.42,.67),pe=j(.4,.65,.89,1.16);W("shift",n.lead*(-fe+pe+.52*j(1,1.38,1.55,1.9)-.46*j(1.56,1.9,1.99,2.23)-.72*j(2.25,2.65,3.28,3.75))),W("brace",j(.25,.7,.89,1.295)*.47+j(1.28,1.61,1.79,2.19)+.19*j(2.29,2.61,2.73,3.01)),W("arch",j(.04,.32,.41,.86)*.34+j(2.39,3.16,3.2,3.86)),W("reach",j(.08,.86,2.63,3.3)),W("raise",j(.136,1.462,1.964,3.457)),W("bow",j(.18,1.38,2.014,3.12)-.051*j(1.415,1.685,1.727,1.963)),W("waking",p||w?0:r*(1-t.lie)*(1-I(.23,1.175))),W("squint",j(.66,1.18,2.2,2.72)),W("forward",.311*j(1.326,1.733,1.845,2.184)+j(1.73,2.47,2.72,3.42)+.22*r*j(1.29,1.49,1.54,1.8)),W("tilt",n.lead*j(.57,1.39,2.19,2.81)),W("trail",j(2.39,2.99,3.2,3.81)),$(t,"stretch",j(.158,1.23,2.066,3.007));for(let se=0;se<4;se++){const C=a[se],ae=se%2===0,G=(se<2?-1:1)===n.lead;if(ae){const Z=G?0:g,Q=I(.157+Z,.589+Z),me=j(.089+Z,.301+Z,.339+Z,.64+Z),ye=h+.195+(G?d:-d),re=G?2.228:2.761,le=I(re+.051,re+.428),ve=j(re,re+.195,re+.239,re+.496);$(C,"z",Q*ye-he-(ye-l)*le);const ke=1-r*(.42-.149*qe(.13,.53,Q));$(C,"lift",me*(G?.107:.088)*ke+(.035+.101*(ye-l))*ve),$(C,"flex",me*.29-j(.33+Z,.47+Z,.529+Z,.65+Z)*.157+ve*.178),$(C,"extend",Q*(1-le)),C.fromRest=w||p?0:qe(.55,.9,r)*qe(.268,.457,n.reach)*(1-I(1.29,1.58)),C.remaining=C.fromRest*(1-C.extend)}else{const Z=G?.68:0,Q=j(2.43+Z,2.66+Z,2.74+Z,2.998+Z),me=G?j(2.974,3.11,3.17,3.36):0;$(C,"z",l*I(2.504+Z,2.936+Z)-he),$(C,"lift",.112*Q+.057*me),$(C,"flex",Q*.4+.64*me),$(C,"extend",G?n.trail:0)}}}let A=-1/0,S=1,L=1/0,k="stand",M=0,v=0,_=0,E=0,P=0,F=1.1,D=2.1,U=.7,X=.5,B=2.84,N=0,O=0,H=.64;const te=()=>t.lie+t.sit+Math.max(t.stretch,n.reach,n.waking,n.trail,x?.load||0);function J(ne){const oe=Math.abs(t.step),ee=Math.abs(t.yawRate);n.pivot+=(qe(.35,1.62,ee)-n.pivot)*(1-Math.exp(-ne*8));const I=(oe>.038||ee>.017||Math.abs(t.targetStep)>.065)&&te()<.37;if(I&&!n.gait){const de=n.turnOut?n.bearing:t.yawRate;n.cycle=(de>0?.5:0)+(ee>.046?.198:0)*(1-n.turnOut)+.18*n.turnOut,t.hunt&&n.coil>.52&&ee<.35&&(n.cycle=t.strikeSide>0?.284:.784)}const j=(t.hunt?.chase||0)*qe(.12,1.67,Math.max(oe,.74*t.targetStep));n.runOut=t.hunt?j*qe(1.23,2.88,oe):Math.max(0,n.runOut-3.73*ne),t.pace+=t.hunt?j*(.48+.656*qe(.29,2.82,oe)):n.runOut*1.06;const q=t.hunt?.speed>3.5||t.meet?.speed>3.5?Math.max(oe,.87*Math.abs(t.targetStep))/(t.scale||1):0,$=qe(3.1,4.67,q);n.gallop+=Math.max(-ne*3.1,Math.min(ne*6,$-n.gallop)),$&&(t.pace=Math.max(t.pace,Math.min(5.75,q*.714)));const W=ee*1.315,he=1.65*qe(.39,.082,oe+.53*ee);if(n.cadence=Math.max(t.pace,Math.min(2.46,W),he),n.gait=I?1.52:Math.max(0,n.gait-ne*n.cadence),t.mode==="stretch"&&w&&t.time>y+m){n.gatherPads=t.time<e+.57;const de=Math.max(0,e-t.time);n.gait=Math.min(n.gait,de*1.49)}n.gait&&(n.cycle=(n.cycle+ne*n.cadence)%1)}function ie(ne,oe,ee,I){const j=t.time,q=t.mode==="lie"||t.mode==="nap",$=q||t.mode==="sit";if(k!==t.mode){if(t.maddie&&k==="lie"&&t.lie>.96&&t.sleep<.05&&(t.mode==="stand"||t.mode==="walk")){A=j,L=1/0;const Ee=t.yaw+.32*t.gazeX;S=Math.abs(Ee)>.031?Math.sign(Ee):n.restSide}k=t.mode;const ce=$&&n.gait?.57:0,ze=$&&q?0:.19*t.sleep+.087*t.lie;_=j+ce+ze,v=t.lie,M=t.sit+v,$&&M<.12&&n.waking<.025&&(n.restSide=ys(),H=.65+.34*Math.random())}const W=j-_,he=qe(.04+(q?.36*(1-M):0),q?1.29:.729,W),de=qe($?.042:.26*v,$?.978:.726+.229*v,W),ue=M+(($?1:0)-M)*de;t.lie=Math.min(ue,v+((q?1:0)-v)*he),t.sit=ue-t.lie;const fe=(ce,ze,Ee)=>n[ce]+=(ze-n[ce])*(1-Math.exp(-ne*Ee)),pe=t.toy?qe(.6,.049,t.lie+t.sit+t.stretch):0,se=t.meet?.crouch??pe*(t.crouch+.45*t.walk+.18);if(E+=(se-E)*(1-Math.exp(-ne*(se>E?15:8))),t.crouch=E,t.hunt?.wind)P=Math.max(-11,Math.min(11,(t.wiggle-n.shimmy)/ne)),n.shimmy=t.wiggle;else if(n.shimmy||P){const ze=Math.exp(-21*ne),Ee=P+21*n.shimmy;n.shimmy=(n.shimmy+Ee*ne)*ze,P=(P-21*Ee*ne)*ze,Math.abs(n.shimmy)+Math.abs(P)<1e-4&&(n.shimmy=P=0)}const C=t.hunt,ae=C?.launch||0,G=(C?.chase||0)*qe(.035,.63,t.step-t.targetStep)*qe(.44,1.26,t.step);fe("coil",C?.coil||0,26),fe("burst",ae,ae>n.burst?25:11),fe("brake",G,G>n.brake?25:9);const Z=pe*(C?.kind==="pat"?.46:C?.kind==="hook"?.84:1),Q=Z*(.29*t.swat+.71*(C?.stroke||0)),me=Z*(.49*(C?.wind||0)+.74*(C?.load||0)*(1-t.swat));fe("draw",me,16),fe("drive",Q,Q>n.drive?25:10.8),fe("follow",n.drive-.52*n.draw,9.4),fe("rollIn",(t.strikeSide||0)*Q,21);const ye=(1-t.walk)*(1-n.reach)*(1-t.sleep)*Math.max(0,1-E);j>B&&(B=j+2.05+Math.random()*4.7,N=ys()*(.3+.7*Math.random())),j>F&&(F=j+2.18+Math.random()*4.6,O=Math.random()*1.12-.54),j>D+U&&(D=j+.72+Math.random()*4.91,U=.42+Math.random()*.58,X=ys()*(.42+Math.random()*.69));const re=qe(0,1,(j-D)/U);n.tip=X*Math.sin(re*Math.PI*2.7)*Math.sin(re*Math.PI),fe("carry",O*(1-pe)+.36*t.yawRate*pe,1.61),fe("settle",n.restSide*H*t.lie,3.8);const le=t.maddie?.49*qe(.68,.99,t.lie):0;if(t.maddie&&(n.hindBrace=n.restSide,n.hipLoad??=0,fe("hipLoad",qe(.83,.997,t.lie),q?7.8:21),n.hipLoad=Math.min(n.hipLoad,qe(.71,.89,t.lie)),A!==-1/0)){(t.elevation>.001||t.meet||t.deckTuck>.005||t.leap||t.stationLook||t.litter||t.defense||t.hunt||t.toy||t.contact||t.stretch>.005||t.swat>.005||$)&&L===1/0&&(L=j);const ze=Math.min(j,L)-A,Ee=qe(.135,0,j-L);n.leadEar=S*Ee*qe(0,.102,ze)*qe(.344,.14,ze),n.leadPitch=.086*Ee*qe(.039,.185,ze)*qe(.565,.211,ze),n.leadReach=Ee*qe(.046,.234,ze)*qe(.721,.328,ze),(!Ee||ze>.721)&&(A=-1/0)}fe("tuckIn",le+(1-le)*qe(.018,.93,t.sleep),4.82),n.lounge=t.lie*qe(.089,.36,t.lie)*(.755+.307*n.tuckIn+.082*(H-.64)),n.unweight=t.maddie?0:.031*Math.sin(Math.PI*t.lie)+.014*t.lie*Math.sin(Math.PI*n.tuckIn);const ve=-(t.strikeSide||0)*pe*Math.min(1,t.swat+t.pawLift*5+(t.hunt?.load||0)*.64);fe("weight",N*ye*(1-t.lie)+ve,ve?14:3.5);const ke=qe(.76,.99,t.sit)*ye,Ie=ke*(1-t.annoy),Pe=Ie*t.lean,Me=Ie*(.68*t.chin+.32*t.nudge);fe("pressSide",Pe,Math.abs(Pe)>Math.abs(n.pressSide)?9:4.6),fe("offerChin",Me,Me>n.offerChin?7.1:4.4);const Ge=ke*(.61*n.pressSide+.24*n.listen+.385*n.restSide*H+.254*n.weight);fe("seatLoad",Ge,5.4),fe("interest",oe*ye,7.5);const Le=(.27*t.walk+.59*I)*(1-pe)*(1-t.sleep)*(1-t.lie);fe("inspect",Math.min(1,ee*ye+pe*(.51+.28*E+.17*(t.hunt?.stroke||0))+Le),pe?11:6.9),fe("listen",t.yaw*(1-t.sleep),4.11);const ge=(ce,ze)=>Math.sin(Math.PI*qe(ze,ze+.48,ce));n.offset=n.restSide*(ge(ue,0)-ge(ue,.49)+ge(t.lie,0)-ge(t.lie,.49))}return{begin:b,bow:T,body:ie,folded:te,stepCycle:J,knead:Hl(t,n)}}const qn=(t,o,s,n)=>Te(t,o,1-Qt(-s*n)),nn=t=>Math.atan2(xe(t),Ye(t)),gt=(t,o)=>Te(t,o,Math.random()),Gl="juniper-v3-bond";function $l(t){const{x:o,y:s,z:n}=t.rest;return t.tail?"tail":s<-.3?"paws":s>.54?be(o)>.075&&n>.6&&n<.79?"ears":"cheek":n>.82&&s<.395||be(o)<.08&&n>.75&&s>.18&&s<.3?"chin":n>.59?s>.2?"cheek":"chest":n<-.22&&s>.07?"rump":n>.375+.19*be(o)&&s<.14+.35*(n-.62)?"chest":s<-.122&&n<.293&&n>-.238?"belly":"back"}const zs=.057,Xl=.147,Wl=.075,ws=t=>Math.atan2(-t.y,ro(t.x,t.z))+Math.asin(Ce(.2,zs/t.range));function Kl(t){const o=Ae(),s=Ae(),n=Ae(),a=Ae(),e=[Ae(-7.8,2.7,3.2),Ae(-6.5,1.8,-2.91),Ae(-4.8,1,-5.7),Ae(.8,1.7,-6),Ae(5.5,1.25,2.7),Ae(-4,.42,6.6),Ae(6.61,.57,-3.86),Ae(.6,2.16,6.7),Ae(3.46,.06,3.6),Ae(-1.8,.06,2.65)],i={yaw:0,pitch:0,roll:0};let c=!0,h=gt(3.9,6.1),d=-10,l=-10,r=0,f=!1,p=0,w=gt(1.2,2.13),m=-10,y=0,u=0,g=0,x=-10;function b(S,L){const k=t.traits.scale||1,M=(S.x-t.pos.x)/k,v=(S.z-t.pos.z)/k,_=Ye(t.heading),E=xe(t.heading),P=M*_-v*E-(L?.x??0),F=M*E+v*_-(L?.z??.805),D=(S.y-(t.elevation||0))/k-.727-(L?.y??.505),U=ro(P,F),X=Math.atan2(P,Te(we(.27,F),F,R(.28,.68,U)));return{x:P,y:D,z:F,yaw:X,pitch:Math.atan2(zs-D,we(.12,U)),range:ro(D,U)}}function z(S,L,k,M,v){const _=t.time;_<=v||M?o.copy(S):o.lerp(S,1-Qt(-12*v)),(!k||M)&&(l=-1,h=we(h,_+2.34));const E=b(o,L);let P=!1;if(_>h){const H=e.filter(te=>{const J=b(te,L),ie=ro(J.yaw-t.yaw,J.pitch-t.pitch);return be(J.yaw)<1.24&&ie>.36&&ie<1.51});if(f=H.length===0||Math.random()<.26,f){const te=gt(-.51,.51)+t.yaw*.39,J=gt(1.52,2.24),ie=Ye(t.heading),ne=xe(t.heading);s.set(t.pos.x+te*ie+J*ne,.035,t.pos.z+J*ie-te*ne)}else s.copy(H[Math.floor(Math.random()*H.length)]);n.copy(s),f?(n.x+=.19*Ye(t.heading),n.z-=.19*xe(t.heading)):(n.y+=gt(.27,.84),n.z+=gt(-.43,.54)),P=!0,d=_,r=gt(.061,.144),l=_+gt(1.22,2.95),h=l+gt(2.8,6.4),p=gt(.31,.94)*-Math.sign(b(s,L).yaw)}const F=_<l,D=_-d,U=l-_,X=R(.65,.98,t.sit)*(1-R(.11,.52,E.pitch));c=be(E.yaw)<(c?1.68+.82*X:1.42+.85*X)||M;const B=c;if(!k||!B||F||M)m=-1,w=we(w,_+.59);else if(_>w&&t.blink<.49){const H=be(E.yaw)>.58?-Math.sign(E.yaw):Math.random()<.5?-1:1;y=H*gt(.046,.174),u=gt(-.029,.214),g=H*gt(.17,.54),x=_,m=_+gt(.51,1.39),w=m+gt(1.37,3.04)}const N=_<m;if(N){const H=R(.253,.331,_-x)*R(.05,.294,m-_),te=R(4.4,1.1,E.range);E.yaw+=y*(.76+.42*te-.36*H),E.pitch+=u*(.77+.43*te-.24*H)}return F&&a.lerpVectors(s,n,R(.61,f?1.39:.77,D)),{aim:F?b(a,L):B?E:{yaw:0,pitch:.13},cue:P,active:F,person:B,hold:F&&D<r||N&&_-x<.079,interest:F?p*R(.13,.53,D)*R(0,.41,U):_<m?g:0,inspect:F&&f?R(.15,.72,D)*R(0,.46,U):0}}function T(S,L,k,M){const v=t[S]-L,_=(S==="yaw"?6.4:5.5)*(t.toy||t.walk>.05?1:.58+.42*t.alert),E=we(-_*2.18/k,Ce(_*2.18/k,v)),P=i[S]+k*E,F=Qt(-k*M);i[S]=(i[S]-k*P*M)*F,t[S]+=(E+P*M)*F-E}function A(S,L,k,M,v,_,E){const P=t.motion,F=t.sleep,D=R(.52,1.16,k),U=R(.68,.986,t.sit)*(1-R(.09,.54,k)),X=1.117-.39*D+.971*U,B=_||E||t.walk>.03?0:P.interest*(1-F),N=we(-X,Ce(X,L*.94-.044*B)),O=E&&_?R(.38,.88,k)*(1-R(.08,.67,t.lie+t.sit)):0;t.track=qn(t.track??0,O,15,S),t.drawBack=qn(t.drawBack??0,O*R(.7,1.27,k),8.6,S);const H=t.track*(.12+.044*(t.hunt?.wind||0)),te=we(-.485,Ce(E?1.202-.108*t.track:_?.829:.721,k*.94-.039*be(B)-H)),J=t.toy?22:13+6*t.alert-2.3*t.nudge,ie=t.walk*.039*xe(pn*t.phase*2-.48);M||(T("yaw",Te(N,.29*P.settle,F),J,S),T("pitch",Te(te-.6*ie+.009*t.breath,.042,F),J*.87,S));const ne=U*R(.81,1.91,be(t.yaw))*Math.sign(t.yaw),oe=.155*P.interest-.144*P.settle*F+.054*P.weight+.03*P.listen-.182*ne;T("roll",oe-.035*t.yawRate+.026*t.alert,10.3,S);const ee=(1-F)*(1-R(.75,1,t.blink)),I=(se,C,ae)=>t[se]=qn(t[se],ee*we(-1,Ce(1,C/ae)),39,S);let j=L-t.yaw,q=k-t.pitch-ie+(P.leadPitch||0);if(!_&&v>0&&!E){const se=v*Ye(k);_={x:se*xe(L),y:zs-v*xe(k),z:se*Ye(L)}}let W=0;if(_){const{x:se,y:C,z:ae}=_,G=t.pitch+ie-(P.leadPitch||0)-t.chin*.19+.24*t.sleep+.027*t.stretch,Z=t.roll-.24*t.lean-.136*P.tilt,Q=se*Ye(t.yaw)-ae*xe(t.yaw),me=se*xe(t.yaw)+ae*Ye(t.yaw),ye=C*Ye(G)+me*xe(G),re=Q*Ye(Z)+ye*xe(Z),le=ye*Ye(Z)-Q*xe(Z)-zs,ve=me*Ye(G)-C*xe(G)-Xl,ke=R(.018,.127,ve);W=ke,j=Te(j,Math.atan2(re,we(.096,ve)),ke),q=Te(q,Math.atan2(-le,we(.096,ro(re,ve))),ke),v=ro(re,le,ve)}I("gazeX",j,Ci);const he=we(t.track,W);I("gazeY",q+ji*he,Ni(t.track));const de=Math.atan2(Wl,we(.05,v)),ue=Di*he,fe=v>0?Ce(.093+.03*t.track,de):0,pe=ue+fe*(1-.65*R(.47,.985,be(t.gazeX)));t.vergence=qn(t.vergence,pe*(1-F),18,S)}return{notice:z,locate:b,turn:A}}function Zl(t){const o=[-1,1].map(i=>({side:i,pose:{swivel:0,fold:.06,bend:0},speed:{swivel:0,fold:0,bend:0},at:-1,duration:1,power:0}));t.ears=o.map(i=>i.pose);function s(i,c,h,d,l){const r=i.pose[c]-h,f=i.speed[c],p=f+d*r,w=Qt(-d*l);i.speed[c]=(f-d*p*l)*w,i.pose[c]=h+(r+p*l)*w}let n=-10,a=0;function e(i){if(!i)return a=0,0;const c=i.x-t.pos.x,h=i.z-t.pos.z,d=-(c*i.vx+h*i.vz)/we(.1,ro(c,h));if(t.time-n>5&&d>1){const r=R(1,5,d),f=t.bond*.01,{curiosity:p,sensitivity:w}=t.traits,m=nn(Math.atan2(c,h)-t.heading-t.yaw),y=be(m)>.025?Math.sign(m):t.motion.restSide;n=t.time+.143-.061*r-.056*w+.064*f,a=y*(.19+.143*r+.117*w+.07*p-.092*f)}const l=t.time-n;return(d<-.22||l<0&&d<.45)&&(a=0),a*R(0,.095,l)*R(.63,.23,l)}return(i,c,h,d,l,r,f,p)=>{const w=t.time,m=t.contact?.rest,y=e(p);if(c){const u=o[(be(h)>.15?h:t.motion.restSide)>0?1:0],g=Tt(be(h));u.at=w,u.power=.075+.464*g,u.duration=.32+.34*g}for(const u of o){const g=(w-u.at)/u.duration,x=u.power*R(0,.17,g)*R(1,.38,g),b=d&&l===u.side,z=b&&m&&t.zone==="ears"?R(.532,.665,m.y)*R(.065,.138,m.x*u.side)*R(.857,.784,m.z):0,T=z*.59+(b&&t.zone==="cheek"?.087:0),A=t.sleep*(1-.28*u.side*t.motion.restSide),S=we(f*.55,t.annoy*.76)*(b?1:.94),L=Ce(.81,.067*(1-r)+.145*A+we(S,T)),k=we(-.5,Ce(1,h*u.side)),M=d?0:.54*k*(1-t.sleep),v=b&&t.zone==="back"?.31:0,_=-.055-.065*r+.07*u.side*t.motion.listen+.26*A,E=we(M,x,v,z*.29,S*.66,y*u.side),P=we(-.17,Ce(.54,_+E+.36*Ce(0,M)));s(u,"swivel",P,P>u.pose.swivel?32:15,i),s(u,"fold",L,L>u.pose.fold?25:13,i);const F=.033*L+.121*z-.012*u.speed.fold-.009*u.speed.swivel;s(u,"bend",F,30,i)}return y?be(y)*t.traits.curiosity*R(.07,.22,w-n):0}}function x1(t,o=Gl,s=3.46){let n=0;try{n=Tt((+localStorage.getItem(o)||0)/100)*100}catch{}const a={curiosity:.84,confidence:.71,sociability:.82,sensitivity:.57,preferences:{tail:-.88,paws:-.22,belly:-.53,chest:.66,chin:1,ears:.85,cheek:1,rump:.7,back:.58}},e={time:0,mode:"stand",heading:0,pos:Ae(),targetStep:0,step:0,pace:1.17,phase:0,sit:0,lie:0,sleep:0,stretch:0,walk:0,chin:0,jaw:0,lick:0,lickSide:1,lean:0,nudge:0,lift:0,alert:0,attention:0,soften:0,pleasure:0,annoy:0,roll:0,yaw:0,pitch:0,blink:0,ears:[],gazeX:0,gazeY:0,track:0,drawBack:0,vergence:0,yawRate:0,tailFlick:0,knead:0,breath:0,bond:n,traits:a,zone:"",swat:0,wiggle:0,crouch:0,pawLift:0,hunt:null,toy:null,look:null,label:"Taking it all in",purr:0,contact:null,strikeSide:void 0,reachX:void 0,reachZ:void 0};let i=gt(10,15),c=gt(1.4,2.6),h=.431,d=-10,l=!1,r=-20,f=-20,p=-20,w=0,m=0,y=null,u=0,g=1/0,x=-20,b=-20,z=!1,T=1,A=!1,S=.965,L=2.93,k=-10,M=0,v=0,_=0,E=null,P=null,F,D="stand",U=0,X="stand",B=0,N=1,O=-10,H=0,te=-10,J=Math.floor(n),ie=0,ne=0;const oe=Ae(),ee=Ec(e);s>3.46&&(e.padLimit=s+.548);const I=Yl(e),j=Kl(e),q=Zl(e);for(const se of[e,e.motion,e.face,...e.motion.paws])for(const[C,ae]of Object.entries(se))Number.isInteger(ae)&&(se[C]=.5,se[C]=ae);function $(se,C,ae="stand"){if(se==="stretch"&&e.mode===se)return;const G=e.time;if(g=1/0,F=null,U=G,k=-10,_=0,E=se==="sit"&&e.hunt?.watch?{ball:e.toy,until:G+.51+.21*e.hunt.rest}:null,se==="play"?(l=!1,e.purr=0):(e.toy=e.hunt=null,e.swat=e.wiggle=e.crouch=e.pawLift=0),se==="walk"){T=gt(.79,1.11),F=C||Ae(gt(-2.82,2.82),0,gt(-2.7,2.7)),!C&&F.distanceTo(e.pos)<1.72&&(F=e.pos.clone().negate().add(Ae(.95,0,.5))),F.x=we(-s,Ce(s,F.x)),F.z=we(-s,Ce(s,F.z));const Z=F.x-e.pos.x,Q=F.z-e.pos.z;M=nn(Math.atan2(Z,Q)-e.heading),v=.51*R(.15,.92,e.walk)*R(1.96,.57,be(M)),D=ae,B=1}se==="stretch"?(X=ae,i=I.begin(ae==="stand"?P:null)):i=G+(se==="nap"?gt(38,64):se==="lie"?gt(20,32):gt(11,23)),e.mode=se}function W(se){const C=Ae(se.x,0,se.z).sub(e.pos),ae=C.length();ae>2.5?$("walk",e.pos.clone().addScaledVector(C,1-1.68/ae),"sit"):ae>1.28?$("walk",e.pos.clone().addScaledVector(C,.56/ae),"sit"):$("sit"),E=null,te=e.time,B=1,A=!0,e.annoy*=.55}function he(se,C){if(e.contact=se,!se){y&&m>.64&&e.pleasure>.41&&e.annoy<.17&&e.zone==="cheek"&&(c=e.time+gt(.52,.83),h=gt(1.1,1.57),z=!0),y&&u>1.27&&e.pleasure>.57&&e.annoy<.1&&e.time-x>12&&(e.zone==="cheek"||e.zone==="chin")&&e.time-f<.37&&(g=e.time+.232,e.lickSide=N),y=null,e.time-r>.6&&(m=0,H=0);return}g=1/0;const ae=se.rest,G=$l(se),Z=y?Ce(.24,y.distanceTo(ae)):0,Q=Z/we(C,.01),me=y&&G==="back"&&ae.z>y.z+.009&&ae.z-y.z>Z*.6,ye=a.preferences[G];if(e.time-r>.22&&(p=e.time,w=0,u=0),w||(ie=e.yaw,ne=e.pitch,N=be(ae.x)>.028?Math.sign(ae.x):Math.sign(e.yaw)||1),(!y||oe.distanceToSquared(ae)>.005**2)&&(oe.copy(ae),f=e.time,p=e.time),w+=C,w>=.2-1e-6&&(b=e.time),(e.mode==="walk"||e.mode==="play")&&w>.18&&e.annoy<.48&&e.time-O>1&&$("stand"),ye>0&&Q<5&&e.time-f<.33&&(l=!0,m+=C,G==="chin"||G==="cheek"?u+=C:u=0,e.bond=Ce(100,e.bond+C*(.5+Z*15)*ye),Math.floor(e.bond)>J)){J=Math.floor(e.bond);try{localStorage.setItem(o,J.toFixed(0))}catch{}}e.zone=G;const re=we(0,ye),le=C*(e.time-f<.26?1:.12);e.pleasure=Tt(e.pleasure+re*le*.85),H=we(0,H+(me?Z*1.8:-C*.38)),H>.33&&e.time-O>1.2&&(O=e.time,H=0,e.annoy=Tt(e.annoy+.21)),e.annoy=Tt(e.annoy+le*(-Ce(0,ye)*.81+(Q>6?.12:0))-.16*re*C),e.annoy>.78&&e.mode!=="walk"&&($("walk",e.pos.clone().multiplyScalar(-.6).add(Ae(-Math.sign(ae.x||1)*1.63,0,.45)),"sit"),O=e.time),be(ae.x)>.078&&(N=Math.sign(ae.x)),y=ae.clone()}function de(se,C=0){const ae=be(e.yawRate),G=we(0,be(se)-C*ae);return R(1.65,.16,G)*(1-.7*R(.46,1.74,ae-C*3))}function ue(se,C,ae,G){return Ce(C+ae*R(.54,2.47,be(se)),be(se)*G)}function fe(se,C){return R(3.38,2.76,we(be(e.pos.x),be(e.pos.z)))*R(.45,1.39,be(C))*be(se)*.12}function pe(se,C,ae,G=0,Z=null){const Q=e.time+=se;P=C,e.contact&&(r=Q);const me=Q-r,ye=me<.1,re=e.zone==="cheek"||e.zone==="ears"||e.zone==="chin",le=me<.24&&a.preferences[e.zone]>0,ve=R(.33,.06,Q-f),ke=m>.48&&le,Ie=($e,Ze,Ne)=>e[$e]=qn(e[$e],Ze,Ne,se);e.contact&&e.mode==="nap"&&f>U&&ve>0&&w>.84&&$("lie"),me<.48&&e.mode!=="walk"&&e.mode!=="stretch"&&(i=we(i,Q+6)),Q>=i&&e.mode!=="walk"&&(!e.resident||e.mode==="stretch")&&(e.mode==="stretch"?$(X):e.mode==="lie"?$(Math.random()>.55?"nap":"stretch",null,"walk"):e.mode==="nap"?$("stretch",null,"walk"):e.mode==="sit"?$(Math.random()<.6?"lie":"walk",null,"lie"):e.mode==="stand"&&$(Math.random()<.54?"sit":"walk",null,"sit"));const Pe=Q-U;I.bow(se);const Me=e.motion,Ge=!e.toy&&!F&&e.mode!=="stretch"&&e.mode!=="nap"&&e.sleep<.2;(!Ge||G>.03||e.walk>.12)&&(g=1/0),Q>=g&&(x=g,g=1/0);const Le=(Q-x)/.531;e.lick=Le>0&&Le<1?Le:0,e.jaw=we(G,.49*R(0,.237,Le)*R(1,.754,Le));const ge=Q-(e.look?.time??-10),ce=Ge&&ge<1.14&&me>.32?j.locate(e.look.p,ae):null,ze=ce&&be(ce.yaw)<1.47&&e.look.time>r+.16;E&&(ye||ze||Q>=E.until)&&(E=null);const Ee=Ge&&!E&&Pe>.8&&Q>k&&me>.65&&!ze,Oe=j.notice(C,ae,Ee,Q-te<2.47,se),Be=Q<k&&!ze&&me>.63,lt=Be?R(0,.62,k-Q):_,Xe=ze?R(.83,.37,ce.range)*R(.08,.49,ge)*R(1.12,.68,ge):0;I.body(se,Oe.interest-(ze?.57*ce.yaw*Xe:0),Oe.inspect+(ze?.52*R(-.14,.47,ce.pitch)*Xe:0),lt),Ie("sleep",e.mode==="nap"?R(.95,2.8,Pe):0,e.mode==="nap"?2.6:5);let{yaw:je,pitch:Ue}=Oe.aim,dt=(Ge||Q-te<2.47)&&!Be&&!E?Oe.aim.range:0,ut=null;Be&&(je=Te(je,M*.09,lt),Ue=Te(Ue,.49,lt));let He=0,Ve=0,Lt=0;const vt=I.folded();if(Me.bearing=Me.turnOut=0,F){let $e=F.clone().sub(e.pos),Ze=$e.length();const Ne=nn(Math.atan2($e.x,$e.z)-e.heading);if(Ze<.09)$(D),Q-te>3&&e.mode!=="sit"&&e.annoy<.32&&(k=Q+gt(.83,1.36));else{Me.bearing=Ne,Me.turnOut=R(.07,.377,be(Ne))*R(1.93,1.41,be(M))*(1-v/.51);const rt=R(Te(.38,.175,Me.turnOut),.04,vt)*R(.18,.52,Pe+v);Ve=Math.sign(Ne)*ue(Ne,1.59,.63,3.59)*rt;const Ft=Ce(1.61*T*(e.stride??1),Ze*3.75),xt=R(.2,.89,Ze)*fe(Ve,Ne);if(He=Ft*de(Ne)*rt+xt,Lt=Ft*de(Ne,.244)*R(.057,.403,Pe+v)*R(.48,.07,vt)+xt,Q-te>2.47)_=R(1.8,.33,Ze)*R(.85,.26,be(Ne)),je=Ne*.87+.09*M*_,Ue=.223+.26*_+.073*R(.81,.12,Pe);else{const ft=Q-te,St=R(.76,1.09,ft)*R(1.87,1.33,ft)*rt*R(.075,.325,Ze)*R(1.65,.31,be(Ne));Ue=Te(Ue,.34+.1*R(1.63,.41,Ze),St*.77),je=Te(je,Ne*.84-.109*Me.restSide,St*.75)}}}const Nt=e.toy||E?.ball;if(Nt){const $e=Nt.clone().sub(e.pos),Ze=ro($e.x,$e.z),Ne=nn(Math.atan2($e.x,$e.z)-e.heading);if(e.toy){const ft=e.hunt,Bt=ft.drive*R(.48,.06,vt)*(1-R(.05,.42,e.swat)),St=Ne-ft.line*R(2.02,1.09,Ze);if(Ve=Math.sign(St)*ue(St,1.65,.71,3.81)*Bt*R(.044,.29,be(St)),Ze<ft.reach-.05||Ze>ft.reach+.024){const ko=Ce(ft.speed,we(-.57,(Ze-ft.reach)*(4.1+2.61*ft.chase)))*Bt,Mo=R(ft.reach+.081,ft.reach+.71,Ze)*fe(Ve,St);He=ko*de(St)+Mo,Lt=ko*de(St,.244)+Mo}if(ft.invited&&!ft.kind&&!ft.watch&&Q<ft.go+.22){const ko=R(.035,.16,Pe)*R(.62,.94,e.yaw*Math.sign(Ne)),Mo=R(.77,1.13,be(Ne))*R(1.94,1.49,be(Ne)),go=1.55*ko*Mo*R(.81,1.08,Ze)*R(.23,.04,vt);go>be(Ve)&&(Ve=Math.sign(St)*go)}(!ft.watch||e.swat>.07)&&(B=1)}const rt=j.locate(Nt,ae),Ft=R(1.44,.8,be(nn(rt.yaw-e.yaw))),xt=we(R(1.72,.74,be(Ne)),Ft*R(1.89,1.52,be(Ne)));je=Te(Ne*.65,rt.yaw,xt),Ue=Te(.39,ws(rt),xt),xt>.65&&(ut=rt)}if((E||e.mode==="nap")&&Me.frontPads){const $e=E?e.strikeSide:-Me.restSide,Ze=E?.55:.71,Ne=Me.frontPads[$e>0?1:0],rt=Ae(Ne.x+Ze*xe(e.heading),.05,Ne.z+Ze*Ye(e.heading));if(E){const Ft=R(.088,.429,Pe);rt.lerp(E.ball,1-Ft*.53),Oe.person&&rt.lerp(C,R(.229,0,E.until-Q)),ut=j.locate(rt,ae),je=ut.yaw,Ue=ws(ut)}else{const Ft=R(.36,1.41,Pe),xt=j.locate(rt,ae);je=Te(je,xt.yaw,Ft*.73),Ue=Te(Ue,ws(xt),Ft*.8),dt=Te(Oe.aim.range||0,xt.range,Ft)}}if(Me.bowTurn&&(Ve=Me.bowTurn,He=.162*be(Ve)),Me.lineUp&&(je=Te(je,Me.leadYaw,Me.lineUp),Ue=Te(Ue,.46,Me.lineUp)),Me.backStep&&(He=Me.backStep,je=0,Ue=.38),e.meet){const $e=nn(e.meet.heading-e.heading),Ze=R(.46,.05,vt);Me.bearing=$e,Me.turnOut=R(.12,.68,be($e)),Ve=we(-3.3,Ce(3.3,$e*4.8))*Ze,He=e.meet.speed*Ze*R(1.16,.22,be($e)),Lt=0}if(e.targetStep=Lt||He,!e.toy&&Me.runOut&&(Ve*=R(.52,.025,Me.runOut)),e.perchTurn!=null?(e.yawRate=e.perchTurn,e.perchTurn=null):Ie("yawRate",Ve,12),e.heading=nn(e.heading+e.yawRate*se),Me.backStep)e.step=Me.backStep;else{const $e=e.hunt?.chase||0;Ie("step",He,He<e.step?14+3*$e:6.4+6*$e)}e.pos.x+=xe(e.heading)*e.step*se,e.pos.z+=Ye(e.heading)*e.step*se,Me.backStep&&(e.pos.x=we(-s,Ce(s,e.pos.x)),e.pos.z=we(-s,Ce(s,e.pos.z))),e.pace=.938+.587*Tt(be(e.step)/1.7)+.122*Tt(be(e.yawRate))+.027*xe(Q*2.9),Ie("walk",Tt(be(e.step)*2+be(e.yawRate)*.63),9),I.stepCycle(se),e.phase=Me.cycle,t.rotation.y=e.heading,t.position.x=e.pos.x,t.position.z=e.pos.z,e.pleasure=we(0,e.pleasure-se*(ye?.04:.119)),e.annoy=we(0,e.annoy-se*(ye?.02:.136)),B=we(0,B-se*.67);const tt=R(1.12,.41,Q-O);Ie("alert",we(B,tt,e.annoy),9),ze&&(je=ce.yaw,Ue=Te(ce.pitch,ws(ce),R(.185,.29,ce.range)),ut=ce);const bt=Oe.cue||A||(e.toy||F)&&Pe<=se+1e-5,Je=Z&&Ge&&!ye&&Q-b>3.3&&!ze&&!e.meet&&!e.defense&&!e.stationLook&&!e.hunt&&Q-te>2.47&&B<.13&&tt<.1&&e.annoy<.15&&e.walk<.12,it=q(se,bt,nn(je-e.yaw),ye,N,B,tt,Je?Z:null);A=!1,bt&&(d=Q);const wt=R(1.32,.197,Q-d),_e=e.hunt?e.hunt.watch?.58:.8+.2*e.hunt.wind:0,ot=ze?.44+.41*Xe:Oe.active?.24:0,Yt=we(wt,ot,it,_e,be(Me.interest)*.69,e.alert);Ie("attention",Yt*(1-e.sleep),Yt>e.attention?18:3.4),Q>c+h&&(c=Q+gt(2.1,5.8),z=Ee&&Oe.person&&(e.lie>.7||e.pleasure>.44)&&Math.random()<.47,h=z?gt(.98,1.52):gt(.369,.462));const mt=_e||e.walk>.41||e.alert>.48||e.sleep>.47||wt>.53;mt&&z&&Q>=c&&(e.soften=e.blink,z=!1,h=.398,c=Q+1.62),mt&&Q-c<se&&(c=we(c,Q+.72));const Ke=(Q-c)/h,Ot=z?.4*R(0,.18,Ke)*R(.49,.238,Ke)+R(.27,.49,Ke)*R(1,.643,Ke):R(0,.234,Ke)*R(1,.552,Ke),_t=Q-p,pt=re&&m>.36&&e.annoy<.22?R(.26,.82,_t)*R(1.62,.95,_t)*R(.72,.19,me):0,At=re&&le?R(.08,.62,w)*R(1.22,.66,w):0,Et=re?Tt((le?.19+ve*.41:0)+pt*.77+At*.43):0;Ie("nudge",Et,6),Ie("lean",Et*N*(e.zone==="chin"?.22:1),8),Ie("chin",e.zone==="chin"?R(.84,.34,me):.18*Et+.54*At+.37*pt,7),Ie("lift",le&&e.zone==="rump"?(.55+.45*ve)*(1-e.lie-e.sit):0,5.6),I.knead(se,le&&ve>.14,ke&&tt<.1),Ie("purr",l?(.85+.15*e.bond/100)*e.pleasure*(1-e.annoy)*(1-tt):0,2.4);const ht=(1-e.sleep)*(.039*e.sit+e.lie*(.096+.027*xe(.94*Q)-.016*e.breath))*(1-.88*e.attention),ao=R(.5,.087,e.attention)*R(.23,.91,Pe)*(.062*e.sit+.087*e.lie)*R(1.27,3.6,Q-d),De=R(.83,.18,me),nt=.29*R(.09,.43,Le)*R(.91,.5,Le)+.157*e.pleasure+Et*.87+(ke?.18:0)+ht+.22*e.pleasure*De+ao,Po=e.mode==="nap"?we(e.sleep,R(.89,2.42,Pe)):e.sleep,vo=we(Po,Tt(we(nt,Me.squint*1.03))*(1-e.alert)*(1-.75*e.walk));Ie("soften",vo,vo>e.soften?14:mt?16:8.4),e.blink=e.soften+(1-e.soften)*Ot,S+=se*(1+.41*e.walk+.22*e.alert)/L,S>=1&&(S-=1,L=gt(2.59,3.22)),e.breath=2*R(0,.39,S)*R(.954,.39,S)-1+e.purr*.06*xe(Q*42);const Do=e.hunt?(e.strikeSide||0)*(.65*e.hunt.wind-.47*e.hunt.stroke):0;e.tailFlick=.53*tt*xe(Q*13)+.68*e.annoy*xe(Q*8)+Do+Me.tip*(1-.87*e.sleep);const lo=R(.62,.11,me);if(lo>0){let $e=ie,Ze=ne;if(re){const Ne=e.zone==="ears",rt=e.zone==="chin";$e-=N*(rt?.051:Ne?.18:.19+.24*At+.13*pt),Ze+=Ne?.157:rt?-.125:-.097*Et}else if(e.zone==="chest"){const Ne=R(.092,.67,w);Ze-=Ne*(.089+.048*ve),$e*=1-.31*Ne}else e.zone==="paws"?($e=N*.36,Ze=.68):($e=Te(ie,N*1.19,e.zone==="back"?.36:.78),Ze=Te(ne,.22,.51));je=Te(je,$e,lo),Ue=Te(Ue,Ze,lo)}if(tt>.2&&(je=N*.96,Ue=.1),je=Te(je,.11*Me.tilt,Me.reach),Ue=Te(Ue,.28-.146*Me.forward-.072*Me.brace,Me.bow),(lo>.12||tt>.2||Me.bow>.1||Me.lineUp>.1)&&(ut=null,dt=0),e.meet){const $e=e.meet;if(je=$e.yaw,Ue=$e.pitch,ut=null,dt=0,e.blink=we(e.blink,$e.blink||0),e.lick=$e.lick||0,$e.lick&&(e.jaw=we(e.jaw,.48*R(.03,.28,$e.lick)*R(.95,.61,$e.lick))),e.tailFlick+=$e.flick||0,$e.fold)for(const Ze of e.ears)Ze.fold=we(Ze.fold,$e.fold)}if(e.stationLook){const{side:$e,weight:Ze,yaw:Ne}=e.stationLook;je=Te(je,Ne,Ze),Ue=Te(Ue,-.08,Ze);const rt=e.ears[$e>0?1:0];rt.swivel=we(rt.swivel,.55*Ze),ut=null,dt=0}j.turn(se,je,Ue,!e.defense&&!e.stationLook&&Oe.hold,dt,ut,Nt),ee(se,Xe);const bo=e.contact&&e.zone==="chest"&&le&&w>.33&&ve>0&&e.annoy<.22;e.label=e.annoy>.55?"Needs a little space":tt>.25?"On alert":e.toy?e.hunt.watch?"Watching the yarn":e.hunt.stroke>.91?"Got it!":e.walk>.5?"Chasing the yarn":"Ready to pounce":e.mode==="walk"?"Exploring":e.sleep>.71?"Fast asleep":e.mode==="stretch"?"Big stretch":pt>.23?"Asking for more":e.lift>.29?"Arching her back":e.chin>.54?"Chin scratches":e.knead>.45?"Making biscuits":e.purr>.25?"Purring":bo?"Chest rubs":e.mode==="nap"?"Drifting off":e.mode==="lie"?"Lounging":e.mode==="sit"?"Sitting pretty":Oe.active?"Listening":"Taking it all in"}return Object.assign(e,{mode:"lie",lie:1,yaw:.93,pitch:-.269,roll:.045}),e.motion.listen=e.yaw,{s:e,tick:pe,act:$,call:W,touch:he}}async function Ql(t,o,s=new DecompressionStream("deflate")){const n=await(typeof t=="string"?fetch(t):t);if(!n?.ok||!n.body)throw Error("Missing packed asset");const a=n.body.pipeThrough(s).getReader(),e=new Uint8Array(o);let i=0;for(;;){const{value:c,done:h}=await a.read();if(h)break;if(i+c.length>e.length)throw await a.cancel(),Error("Oversized packed asset");e.set(c,i),i+=c.length}if(i!==e.length)throw Error("Incomplete packed asset");return e}async function v1(t,o){const s=document.getElementById("mesh-start"),n=s?.mesh;if(!n)return t.loadAsync(o);delete s.mesh;const a=t.manager;a.itemStart(o);try{const e=await n;if(!e)throw Error("Invalid packed mesh");const i=new Uint8Array(e.length);let c=0;for(let h=0;h<4;h++)for(let d=h;d<i.length;d+=4)i[d]=e[c++]+(d<12?0:i[d-12]);return await t.parseAsync(i.buffer,o.slice(0,o.lastIndexOf("/")+1))}catch{return await t.loadAsync(o)}finally{a.itemEnd(o)}}async function Jl(){const t=await Ql("/cat-home-simulator/assets/sound/purr.bin",1109804),o=t.length/2,s=new Uint8Array(t.length);let n=0,a=0,e=0,i=0,c=0;for(let h=0;h<o;h++){const d=t[h]|t[h+o]<<8;n=n+(d>>>1^-(d&1))&65535,a=a+n&65535,e=e+a&65535,i=i+e&65535,c=c+i&65535,s[2*h]=c,s[2*h+1]=c>>>8}if(s[0]!==82||s[1]!==73||s[2]!==70||s[3]!==70)throw Error("Invalid recording");return s.buffer}const ui=10**(-31.6/20);function e1(t,o){let s,n;return(a,e=!1)=>{if(!a){s&&!s.paused&&s.pause(),n&&(n.gain.cancelScheduledValues(t.currentTime),n.gain.setValueAtTime(0,t.currentTime));return}if(!s){if(!e)return;const i=document.getElementById("loading");if(i&&(!i.classList.contains("ready")||getComputedStyle(i).visibility!=="hidden"))return;s=new Audio,s.preload="none",s.loop=!0,n=t.createGain(),n.gain.value=0;const c=t.createDynamicsCompressor();c.threshold.value=-21,c.knee.value=5,c.ratio.value=2.5,c.attack.value=.002,c.release.value=.125,t.createMediaElementSource(s).connect(c).connect(n).connect(o),s.addEventListener("seeked",()=>{s.currentTime<.3&&!s.paused&&(n.gain.setValueAtTime(0,t.currentTime),n.gain.setTargetAtTime(ui,t.currentTime,.52))}),s.addEventListener("playing",()=>{s.paused||n.gain.setTargetAtTime(ui,t.currentTime,.52)}),s.src="/cat-home-simulator/assets/quiet-room.mp3"}s.paused&&s.play().catch(()=>{})}}const t1='<a href="./credits/">Credits</a>',o1={play:"M19 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM4 6q7 3 8 12M6 4q7 3 9 12M5 14l4-4M12 8l4-4m-2 7 4-4M10 18q3 4 7 2t5 0",call:"M4 11c1-4 3-5 6-5l3-3 1 4q3 1 3 4l3 1-2 3h-4l-3 6H5V11zm14-5 2-2m0 5 2-1",walk:"M7 9c-3 0-4-7-1-7s4 7 1 7zm10 5c3 0 4-7 1-7s-4 7-1 7zM6 12h3v3H6zm9 5h3v3h-3z",sit:"M8 19h9v-8l-4-3-1-5-3 3-5-1 1 6c3 1 3 4 3 8Zm4 0v-5m5 5c6 2 5-5 3-6",lie:"M3 18h17c3-6-2-9-8-7L9 8 5 9 2 7l1 8 5 1 2-2m0 4h8",stretch:"m2 18 6-1 5-10c2-3 5-1 6 2l1 9h-4l-2-5-5 5H2Zm17-9q4-2 2-5M5 14l-2-3 5 1",nap:"M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12ZM14 5h6l-6 6h6",focus:"M2 8V3h6m8 0h6v5m0 8v5h-6m-8 0H2v-5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0",mute:"M4 9h4l5-4v14l-5-4H4zm13 1 5 5m0-5-5 5",audio:"M3 9h4l5-4v14l-5-4H3zm13 0q3 3 0 6m3-9q6 6 0 12",help:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 5 2.3Q12 12 12 14m0 3v.2"},pi=t=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+o1[t]+'"/></svg>';function b1(t,o,s,n,a){const e=f=>document.getElementById(f);function i(f,p,w,m){let y=document.createElement("button");return y.innerHTML=pi(p)+(f==="actions"?"<span>"+w+"</span>":""),y.title=w,y.setAttribute("aria-label",w),y.onclick=u=>m(y,u),y.id=p,e(f).append(y),y}let c=e("guide");c.innerHTML="<strong>In the sunroom</strong>"+[["Stroke Maddie","Move over her fur"],["Orbit","Drag the room"],["Zoom","Scroll or pinch"],["Walk around","W A S D"],["Pan","Right-drag"],["Move up or down","E / Q"],["Send her over","Double-tap the rug"],["Find Maddie","Space"]].map(([f,p])=>"<div>"+f+"<kbd>"+p+"</kbd></div>").join("")+'<a href="./">Back to the house</a>'+t1,t.robot||i("options","focus","Find Maddie",o);const h=i("options","audio","Sound",(f,p)=>{n.toggle(p),l()});let d;function l(){d=n.on,h.innerHTML=pi(d?"audio":"mute"),h.title=d?"Mute sound":"Turn on sound",h.setAttribute("aria-label",h.title)}if(l(),i("options","help","Controls",f=>{c.hidden=!c.hidden,f.setAttribute("aria-pressed",!c.hidden)}),document.addEventListener("pointerdown",f=>{f.target.closest("#guide,#help")||(c.hidden=!0,e("help").setAttribute("aria-pressed",!1))}),!t.robot){i("actions","call","Call",()=>{s(),n.reply(t.s)}),i("actions","play","Play",a);for(let[f,p]of Object.entries({walk:"Walk",sit:"Sit",lie:"Lie down",stretch:"Stretch",nap:"Nap"}))i("actions",f,p,()=>{t.act(t.s.mode===f?"stand":f),o(!1)})}let r="";return()=>{d!==n.on&&l();const f=t.s;if(f.label!==e("state").textContent&&(e("state").textContent=f.label),!t.robot&&f.mode!==r){for(const p of e("actions").children)p.setAttribute("aria-pressed",p.id===f.mode);r=f.mode}}}const nr=["purr","greeting","fur1","fur2","fur3","paw1","paw2","paw3","tap","roll"];function n1(t){const o=s=>fetch("/cat-home-simulator/assets/sound/"+s+".wav").then(n=>{if(!n.ok)throw Error("Missing recording "+s);return n.arrayBuffer()});return nr.map(s=>(t&&s==="purr"&&typeof DecompressionStream=="function"?Jl().catch(()=>o(s)):o(s)).catch(a=>(console.error(a),null)))}function k1(t,o){let s,n,a=oc(),e,i,c,h,d,l,r,f=-20;const p={};let w,m,y,u=0,g=-1,x=-1,b=-1,z=0,T=!1,A=-1;const S=new Map;let L=1,k=0;const M=new Float32Array(4);function v(O,H){const te=e.currentTime;H.gain.setTargetAtTime(0,te,.009),O.stop(te+.05)}function _(){w&&(v(w.voice,w.amp),w=null)}function E(O,H,te,J,ie,ne){const oe=O.contact?.rest;if(oe&&y?u+=Math.min(.1,oe.distanceTo(y)):u=0,y=oe,u>.032&&O.time-g>.31){const I=Math.min(1,u*4.2);L=(L+1+ +(Math.random()<.5))%3,N("fur"+(L+1),J*(.13+.07*I),0,.88+.3*I),g=O.time,u=0}for(let I=0;I<4;I++){const j=H[I],q=j.foot.pos.y-j.foot.p.y;if(M[I]=Math.max(M[I],q),M[I]>.044&&q<.012){const $=Math.min(1,M[I]/.146)*(j.fore?1:.64);if(M[I]=0,O.time-x<.08)continue;k=(k+1+ +(Math.random()<.5))%3,N("paw"+(k+1),J*(.008+$*(.014+.029*Math.min(1,Math.abs(O.step)))),0,.9+Math.random()*.21),x=O.time}}if(T&&O.mode!=="play")for(const[I,{name:j,amp:q}]of S)j==="tap"&&v(I,q);T=O.mode==="play",b!==te.tap&&(b=te.tap,_(),T&&b>=ne&&N("tap",ie*(.038+.094*te.force),0,.81+te.force*.14+.17*Math.random()));const ee=T?te.rolling:0;if(ee<.035){_();return}if(ee>.04&&!w&&m){const I=e.createBufferSource(),j=e.createGain();I.buffer=m,I.connect(j),j.gain.value=0,j.connect(d),I.onended=()=>{I.disconnect(),j.disconnect()},w={voice:I,amp:j,rate:.91+.17*Math.random()},I.start()}if(w){const I=e.currentTime,j=Math.min(1,ee*.62);w.voice.playbackRate.setTargetAtTime(w.rate*(.74+j*.42),I,.06),w.amp.gain.setTargetAtTime(ie*.047*j,I,.034)}}const P=o??n1(t);function F(){e=sc(),i=e.createGain(),i.gain.value=0,i.connect(e.destination),c=e.createStereoPanner(),c.connect(i),d=e.createStereoPanner();const O=e.createBiquadFilter();O.type="lowpass",O.frequency.value=2750,O.Q.value=-3,d.connect(O),O.connect(i),h=e.createBiquadFilter(),h.type="lowpass",h.frequency.value=1640,h.Q.value=-3,h.connect(c),nr.forEach((H,te)=>{p[H]=P[te].then(J=>J&&e.decodeAudioData(J))}),t&&(s=t({ctx:e,bus:i,audio:p,note:N,fade:v}),n=e1(e,i)),p.purr.then(H=>{r=H}).catch(console.error),p.roll.then(H=>{m=H}).catch(console.error),X(),e.addEventListener("statechange",()=>{e.state==="running"&&X()})}function D(){l&&(v(l.voice,l.amp),l=null)}function U(O,H){const te=e.currentTime;if(H<.002){if(!l)return;if(H=0,te-l.last>.86){D();return}}if(!l){if(!r)return;const J=e.createBufferSource(),ie=e.createGain();J.buffer=r,J.loop=!0,ie.gain.value=0,J.connect(ie),ie.connect(c),J.onended=()=>{J.disconnect(),ie.disconnect()},J.start(0,O%r.duration),l={voice:J,amp:ie,last:te,level:0}}H>0&&(l.last=te),Math.abs(H-l.level)>5e-4&&(l.amp.gain.setTargetAtTime(H,te,.12),l.level=H)}function X(){if(!e)return;const O=e.currentTime,H=a&&!document.hidden;if(i.gain.setTargetAtTime(H?1:0,O,.018),n?.(H),!H){z++,A=-1,s?.reset(),D(),_();for(const[te,{amp:J}]of S)v(te,J);S.clear(),y=null,M.fill(0)}}function B(O){!a||document.hidden||(e||F(),e.state!=="running"&&e.resume().catch(console.error),O?.isTrusted&&(O.type!=="pointerdown"||O.pointerType!=="touch")&&n?.(!0,!0))}function N(O,H,te=0,J=1,ie,ne){if(!e||!p[O])return;const oe=e.currentTime+te,ee=z;p[O].then(I=>{if(!I||!a||document.hidden||ee!==z||e.currentTime-oe>.6||!ie&&O==="tap"&&!T)return;if(!ie&&(O==="tap"||O==="greeting")){for(const W of S.values())if(W.name===O)return}const j=e.createBufferSource(),q=e.createGain();j.buffer=I,j.playbackRate.value=J,q.gain.value=H,j.connect(q),q.connect(ie??(O==="tap"?d:O.startsWith("paw")?h:c)),S.set(j,{amp:q,name:O}),j.onended=()=>{S.delete(j),j.disconnect(),q.disconnect()};const $=Math.max(oe,e.currentTime);j.start($),ne?.($),!ie&&O==="greeting"&&(A=$)}).catch(console.error)}for(const O of["pointerdown","touchend","keydown","click"])window.addEventListener(O,H=>{H.target.closest?.("#audio")||B(H)},!0);return document.addEventListener("visibilitychange",()=>{!document.hidden&&e&&B(),X()}),a&&F(),{get on(){return a},get audible(){return a&&e?.state==="running"},get jaw(){if(A<0||!a||!e||e.state!=="running")return 0;const O=e.currentTime-A;if(O<-.054||O>.359)return 0;const H=Math.min(1,(O+.054)/.178,(.359-O)/.235);return H*H*(3-2*H)},toggle(O){a=!a;try{localStorage.setItem(nc,a?"on":"off")}catch{}a&&(B(O),t||N("greeting",.54,.045)),X()},reply(O){if(!(!a||document.hidden||O.annoy>.42)){if(s)return s.reply(O);O.time-f<8||(f=O.time,N("greeting",.54,.18))}},updateRoom(){a&&!document.hidden&&e?.state==="running"&&s?.update()},update(O,H,te,J,ie,ne){if(!e||!a||document.hidden)return;const oe=e.currentTime,ee=Math.max(1,-H.z),I=Math.max(1,-ie.z);e.state==="running"&&E(O,te,J,Math.min(1,3.9/ee),Math.min(1,3.9/I),ne),d.pan.setTargetAtTime(Math.max(-.78,Math.min(.78,ie.x*1.55/I)),oe,.045);const j=O.contact&&O.traits.preferences[O.zone]>0?Math.min(.4,.22+O.pleasure*.4):0,q=O.mode==="nap"?.135*O.sleep:0,$=Math.min(.94,.87*O.purr+j+q)*Math.min(1,3.9/ee);O.mode==="play"?D():e.state==="running"&&U(O.time,$);const W=Math.max(-.72,Math.min(.72,H.x/ee*1.4));c.pan.setTargetAtTime(W,oe,.08)}}}export{t0 as A,r1 as B,Q0 as C,rl as D,N0 as E,$0 as F,w1 as G,y1 as H,Aa as I,J0 as J,el as K,Sa as L,G0 as M,Ki as N,Wi as O,Zt as P,v1 as Q,f1 as R,vc as S,R0 as T,n1 as U,Ae as V,t1 as W,Tt as a,xe as b,Ce as c,Ye as d,Qt as e,p1 as f,$n as g,os as h,za as i,Te as j,be as k,u1 as l,we as m,d1 as n,i1 as o,c1 as p,x1 as q,g1 as r,R as s,pn as t,k1 as u,b1 as v,m1 as w,l1 as x,Ql as y,h1 as z};
