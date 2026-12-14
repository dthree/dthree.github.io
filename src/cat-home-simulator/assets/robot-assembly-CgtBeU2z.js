import{a as E,D as H,B as F,F as G,C as K,ar as N,M as O,at as T,S as V,Z as X,U as Y}from"./BufferGeometryUtils-CgriWSbE.js";function J(h,v="",n="",f={}){const m=new E({vertexColors:!0,side:H,dithering:!0});return m.name=h,m.customProgramCacheKey=()=>h,m.onBeforeCompile=d=>{Object.assign(d.uniforms,f),d.vertexShader=`
   ${f.detail?"uniform float detail;":""}
   attribute vec4 finish;
   varying vec4 layer;
   varying vec3 site;
   uniform vec4 drive;
  `+d.vertexShader.replace("#include <beginnormal_vertex>",`
     #include <beginnormal_vertex>
     vec3 point=position;
     layer=finish;
     site=position;
     ${v}
    `).replace("#include <begin_vertex>","vec3 transformed=point;"),d.fragmentShader=`
   varying vec4 layer;
   varying vec3 site;
   uniform vec4 drive;
  `+d.fragmentShader.replace("#include <emissivemap_fragment>",`
     roughnessFactor=layer.x;
     metalnessFactor=layer.y;
     float lamp=layer.z;
     ${n}
     totalEmissiveRadiance+=diffuseColor.rgb*lamp;
   `)},m}function L(h,v=.7,n=48){const f=[],m=[],d=e=>Math.sign(e)*Math.pow(Math.abs(e),v);for(const[e,[u,l,r,o=0,a=0]]of h.entries())for(let t=0;t<n;t++){const s=t*2*Math.PI/n;if(f.push(o+l*d(Math.cos(s)),u,a+r*d(Math.sin(s))),e){const c=e*n+t,p=e*n+(t+1)%n;m.push(c-n,c,p-n,p-n,c,p)}}const M=(h.length-1)*n;for(let e=2;e<n;e++)m.push(0,e-1,e,M,M+e,M+e-1);const y=new F;return y.setAttribute("position",new G(f,3)),y.setIndex(m),y.computeVertexNormals(),y}function Q(){const h=[];let v=0,n=0;function f(e,u,l=0,r=0,o=0,a=0){const{position:t,normal:s}=e.attributes;h.push({position:t,normal:s,index:e.index?.array,paint:u,x:l,y:r,z:o,part:a}),v+=t.count,n+=e.index?.count??t.count}function m(e,u,l,r,o,a,t,s,c=0,p=2){f(new X(r,o,a,p,t),s,e,u,l,c)}function d(e,u,l,r,o,a,t,s=0,c=12){f(new V(1,c,Math.max(6,c>>1)).scale(r,o,a),t,e,u,l,s)}function M(e,u,l,r,o,a,t=0,s=32){f(new T(r,o,8,s),a,e,u,l,t)}function y(e,u,l){const r=new F,o=new K;function a(g,C){const w=new G(v*C,C);return r.setAttribute(g,w),w.array}const t=a("position",3),s=a("normal",3),c=a("color",3),p=a("finish",4),I=v>65535?Y:N;r.setIndex(new I(n,1));const A=r.index.array;let b=0,z=0;for(const{position:g,normal:C,index:w,paint:_,x:U,y:$,z:j,part:D}of h){const[P,R,Z,k=0]=_;o.setHex(P),s.set(C.array,b*3);for(let i=0,x=b*3,S=b*4;i<g.count;i++,x+=3,S+=4)t[x]=U+g.getX(i),t[x+1]=$+g.getY(i),t[x+2]=j+g.getZ(i),c[x]=o.r,c[x+1]=o.g,c[x+2]=o.b,p[S]=R,p[S+1]=Z,p[S+2]=k,p[S+3]=D;if(w)for(let i=0;i<w.length;i++)A[z++]=b+w[i];else for(let i=0;i<g.count;i++)A[z++]=b+i;b+=g.count}r.computeBoundingSphere();const B=new O(r,l);return B.name=u,B.receiveShadow=!0,e.add(B),B}return{add:f,capsule:m,bead:d,ring:M,mesh:y,get count(){return n}}}export{Q as a,J as f,L as s};
