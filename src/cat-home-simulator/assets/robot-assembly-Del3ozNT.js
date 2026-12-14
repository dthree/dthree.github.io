import{a as G,D as _,C as z,B as M,F as S,M as A,an as I,S as Z,Z as $}from"./BufferGeometryUtils-DTkeXRHz.js";function D(m,v="",t="",p={}){const a=new G({vertexColors:!0,side:_,dithering:!0});return a.name=m,a.customProgramCacheKey=()=>m,a.onBeforeCompile=c=>{Object.assign(c.uniforms,p),c.vertexShader=`
   ${p.detail?"uniform float detail;":""}
   attribute vec4 finish;
   varying vec4 layer;
   varying vec3 site;
   uniform vec4 drive;
  `+c.vertexShader.replace("#include <beginnormal_vertex>",`
     #include <beginnormal_vertex>
     vec3 point=position;
     layer=finish;
     site=position;
     ${v}
    `).replace("#include <begin_vertex>","vec3 transformed=point;"),c.fragmentShader=`
   varying vec4 layer;
   varying vec3 site;
   uniform vec4 drive;
  `+c.fragmentShader.replace("#include <emissivemap_fragment>",`
     roughnessFactor=layer.x;
     metalnessFactor=layer.y;
     float lamp=layer.z;
     ${t}
     totalEmissiveRadiance+=diffuseColor.rgb*lamp;
   `)},a}function P(m,v=.7,t=48){const p=[],a=[],c=o=>Math.sign(o)*Math.pow(Math.abs(o),v);for(const[o,[x,b,l,u=0,f=0]]of m.entries())for(let e=0;e<t;e++){const n=e*2*Math.PI/t;if(p.push(u+b*c(Math.cos(n)),x,f+l*c(Math.sin(n))),o){const r=o*t+e,s=o*t+(e+1)%t;a.push(r-t,r,s-t,s-t,r,s)}}const d=(m.length-1)*t;for(let o=2;o<t;o++)a.push(0,o-1,o,d,d+o,d+o-1);const y=new M;return y.setAttribute("position",new S(p,3)),y.setIndex(a),y.computeVertexNormals(),y}function R(){const m=[],v=[],t=[],p=[],a=[],c=new z;function d(l,u,f=0,e=0,n=0,r=0){const s=m.length/3,{position:h,normal:g}=l.attributes,[w,B,C,F=0]=u;c.setHex(w);for(let i=0;i<h.count;i++)m.push(f+h.getX(i),e+h.getY(i),n+h.getZ(i)),v.push(g.getX(i),g.getY(i),g.getZ(i)),t.push(c.r,c.g,c.b),p.push(B,C,F,r);if(l.index)for(const i of l.index.array)a.push(s+i);else for(let i=0;i<h.count;i++)a.push(s+i)}function y(l,u,f,e,n,r,s,h,g=0,w=2){d(new $(e,n,r,w,s),h,l,u,f,g)}function o(l,u,f,e,n,r,s,h=0,g=12){d(new Z(1,g,Math.max(6,g>>1)).scale(e,n,r),s,l,u,f,h)}function x(l,u,f,e,n,r,s=0,h=32){d(new I(e,n,8,h),r,l,u,f,s)}function b(l,u,f){const e=new M;e.setIndex(a);for(const[r,s]of[["position",m],["normal",v],["color",t],["finish",p]])e.setAttribute(r,new S(s,r==="finish"?4:3));e.computeBoundingSphere();const n=new A(e,f);return n.name=u,n.receiveShadow=!0,l.add(n),n}return{add:d,capsule:y,bead:o,ring:x,mesh:b,get count(){return a.length}}}export{R as a,D as f,P as s};
