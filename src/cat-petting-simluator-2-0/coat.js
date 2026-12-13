import {tailColor} from './tails.js?v=c6a5470deaeb'
// Coordinates in the animal's rest frame, 1536 x 1024, measured at the skin.
const rig = `
uniform vec4 view; // clip-space scale and translation
uniform vec2 response;
uniform vec4 body; // inhale, arch, neck tilt, fluff
uniform vec4 limbs; // ears, left and right forelegs
uniform vec4 head; // nuzzle displacement, nose twitch, alertness
uniform sampler2D wake;
uniform float night;
const vec2 size=vec2(1536,1024);
float bell(vec2 v){return exp(-dot(v,v));}
vec2 project(vec2 p){return p*view.xy+view.zw;}
vec2 pose(vec2 p,vec3 comb){
  vec2 a=p-vec2(436.,586.);
  float face=1.-smoothstep(.58,1.18,length(a/vec2(477,355)));
  float chest=bell((p-vec2(926,427))/vec2(490,480));
  float lift=body.x*14.+body.y*35.;
  vec2 q=p+vec2((p.x-835.)*.019*body.x,-lift*(1.-p.y/1024.))*chest;
  q.y+=(p.y-545.)*body.w*.13*chest;
  // Weight shifts toward the planted front legs while the pelvis lifts.
  float rump=smoothstep(730.,1390.,p.x)*response.x;
  q.y-=rump*(102.+55.*sin(p.y*.003))*(1.-.74*smoothstep(510.,855.,p.y));
  q.x-=rump*37.;
  // Rotation about the jaw reveals more of the white throat.
  float chin=response.y*face;
  q.y-=chin*(18.+34.*bell((a-vec2(0,105))/vec2(240,149)));
  q.x+=chin*a.x*.027;
  q+=face*(head.xy+body.z*vec2(-a.y,a.x));
  q.y+=head.z*bell((a-vec2(0,102))/vec2(62,60));
  vec2 ear=vec2(abs(a.x)-246.,a.y+240.);
  float lobe=bell(ear/vec2(135,155));
  float flick=(a.x<0.?limbs.x:limbs.y)*lobe;
  q+=vec2(sign(a.x)*46.,48.)*flick;
  q+=vec2(-23.,45.)*limbs.z*bell((p-vec2(247,926))/vec2(130,107));
  q+=vec2(10.,46.)*limbs.w*bell((p-vec2(422,937))/vec2(121,111));
  q+=(comb.xy*10.+vec2(0.,13.*comb.z))*(1.-face*.72);
  return project(q);
}
`
const skinVS = `#version 300 es
precision highp float;precision highp sampler2D;
layout(location=0) in vec2 root;
out vec2 uv;
out vec3 brush;
`+rig+`
void main(){
 uv=root/size;
 brush=texture(wake,uv).rgb*2.-1.;
 gl_Position=vec4(pose(root,brush),0.,1.);
}`
const skinFS = `#version 300 es
precision highp float;precision highp sampler2D;
in vec2 uv;
in vec3 brush;
out vec4 frag;
uniform sampler2D coat;
uniform vec3 eyes;
uniform float dilation;
uniform float night;


uniform sampler2D gaze;
// We sample the actual coat at several depths through a moving field
// of locks. A strand's tip has a much longer lever than its root.
uniform sampler2D grain;
uniform sampler2D wake;
vec3 fiber(vec2 p,vec3 natural,vec3 w){
 vec2 a=p-vec2(435.,580.);
 float mask=smoothstep(.53,1.,length(a/vec2(331.,313.)));
 float activity=min(1.,length(w.xy)*1.58+w.z);
 if(mask*activity<.006)return natural;
 vec2 flow=normalize(mix(normalize(a+vec2(.01)),normalize(vec2(920.,p.y-146.)),smoothstep(622.,900.,p.x)));
 vec2 normal=vec2(-flow.y,flow.x);
 vec2 across=vec2(dot(w.xy,flow),dot(w.xy,normal));
 float lift=max(0.,-across.x);
 vec2 d=mask*(w.xy*vec2(39.,34.)+normal*lift*10.);
 vec2 dim=vec2(1536,1024);
 vec2 root=p-d*.14;
 // Read locally varying highlights from long coherent, tapered clumps.
 vec3 field=textureLod(grain,(root-20.*w.xy)/512.,0.).rgb-.5;
 float sway=field.g*10.+field.r*2.;
 vec2 tip=p-d*(.84+field.g*.42)-normal*activity*sway;
 vec3 curl=textureLod(grain,tip/512.,0.).rgb-.5;
 vec2 front=tip-normal*(curl.b*3.+curl.r*1.6)*activity;
 vec4 fiberColor=textureLod(coat,front/dim,.47);
 vec3 guard=mix(natural,fiberColor.rgb,smoothstep(.64,.99,fiberColor.a));
 vec3 under=textureLod(coat,root/dim,.25).rgb;
 vec4 midTex=textureLod(coat,(p-d*.45-normal*sway*.35)/dim,.32);
 vec3 mid=mix(natural,midTex.rgb,smoothstep(.65,.99,midTex.a));
 vec3 color=mix(under,mid,.52+field.g*.46);
 color=mix(color,guard,clamp(.45+curl.r*.54+curl.g*.51,.08,.93));
 // Comb marks catch the light across the grain. A parted ridge darkens
 // the roots on the far side, then relaxes as its neighbours spring back.
 vec3 other=textureLod(wake,(p+vec2(13.,9.))/dim,0.).rgb*2.-1.;
 float rim=clamp(dot(w.xy-other.xy,vec2(1.,.83)),-.31,.31);
 float light=.10*across.x-.063*across.y+rim*.29-.145*w.z;
 color*=1.+light+activity*(curl.r*.095+curl.g*.14+field.b*.069);
 color+=vec3(1.,.78,.52)*(.066*lift+.048*abs(across.y))*max(.0,.62+curl.r);
 return mix(natural,color,mask*smoothstep(.0,.24,activity));
}
vec3 peek(vec2 p,vec3 c){
  float left=1.-step(435.,p.x);
  vec2 center=mix(vec2(544.,578.),vec2(333.,571.),left);
  vec2 e=p-center;
  float dist=length(e/vec2(104.,84.));
  if(dist>1.)return c;
  // A continuous eyeball sits behind two curved lids. The open texture
  // is sampled at the same location throughout the blink.
  float h=eyes.z;
  float x=e.x*(left*2.-1.);
  float lash=mix(.7+.0016*x*x+.248*x,1.+.35*x+.00135*x*x,left);
  float span=pow(max(0.,1.-x*x/3220.),.78);
  float up=span*(35.+.16*x)*h;
  float low=span*(30.-.14*x)*h;
  float d=e.y-lash;
  float opening=min(d+up,low-d);
  vec2 lid=p;
  lid.y+=mix(up,-low,smoothstep(-1.,1.,d))*(1.-smoothstep(30.,80.,abs(d)));
  vec3 skin=textureLod(coat,lid/vec2(1536,1024),.12).rgb;
  vec2 src=p;
  float iris=1.-smoothstep(.35,1.,length((src-center)/vec2(49.,38.)));
  src-=eyes.xy*vec2(11.,8.)*iris;
  vec2 delta=src-center+vec2(0.,6.);
  src-=delta*(.41*dilation+.18*night)*(1.-smoothstep(9.,41.,length(delta)));
  vec3 eye=textureLod(gaze,(src-vec2(200.,464.))/vec2(480.,224.),.28).rgb;
  float mask=1.-smoothstep(.64,1.,dist);
  vec3 aperture=mix(skin,eye,smoothstep(-1.4,1.4,opening));
  aperture*=1.-.46*exp(-abs(opening)*.48)*span;
  vec3 composite=mix(aperture,eye,smoothstep(.52,.93,h));
  return mix(c,composite,smoothstep(.01,.1,h)*mask);
}
void main(){
 vec2 p=uv*vec2(1536,1024);
 vec4 c=texture(coat,uv,-.45);
 if(eyes.z>.01)c.rgb=peek(p,c.rgb);
 c.rgb=fiber(p,c.rgb,brush);
 frag=c;
}`
const handVS=`#version 300 es
precision highp float;
layout(location=0) in vec2 root;
uniform vec4 view;
uniform vec4 palm;
uniform vec4 curl;
uniform vec4 light;
uniform float elbow;
out vec2 uv;
out float shade;
vec2 rotate(vec2 p,float a){return mat2(cos(a),sin(a),-sin(a),cos(a))*p;}
void main(){
 uv=root/vec2(1536,1024);
 vec2 p=uv*vec2(724,2172);
 float finger=(p.x-360.)/80.;
 float thumb=1.-smoothstep(203.,259.,p.x);
 float joint=1.-smoothstep(45.+110.*thumb,298.+130.*thumb,p.y);
 float digit=floor(finger)+smoothstep(.21,.79,fract(finger));
 float grip=min(.94,curl.x+curl.y*(.52+.45*sin(curl.z*14.+digit*1.15)));
 float bone=mix(286.,402.,thumb);
 grip*=1.-.5*thumb;
 float flex=grip*joint;
 float raised=sin(flex*1.18);
 float tip=max(0.,bone-p.y);
 float side=sin(finger*1.7+curl.z*3.4);
 // Project two equal phalanges. Both foreshorten monotonically toward
 // their knuckle so the mesh never doubles back at a bent fingertip.
 p.y+=min(116.,tip)*(1.-cos(.62*grip))+max(0.,tip-116.)*(1.-cos(1.02*grip))+joint*side*4.;
 p.x+=joint*(finger*(9.-grip*17.)+side*5.)+raised*thumb*34.;
 float scale=.79-.026*curl.w;
 // Preserve knuckle spacing. Rotate the palm about the wrist, then the
 // forearm about the fingertip target. The cuff follows the forearm.
 float wrist=1.-smoothstep(397.,643.,p.y);
 vec2 anchor=vec2(363.,539.);
 vec2 pad=vec2(357.,79.+curl.x*44.);
 vec2 rel=rotate(p-anchor,palm.w*wrist)-rotate(pad-anchor,palm.w);
 // A fixed forearm leads into an elbow, then the upper arm leaves
 // the frame. Wrap the knit around an arc at the outside of the joint.
 float d=p.y-1380.;
 float arc=clamp(d+220.,0.,440.);
 float k=elbow/440.;
 float bend=arc*k;
 vec2 tangent=vec2(-sin(bend),cos(bend));
 vec2 curve=vec2((cos(bend)-1.)/k,sin(bend)/k);
 float above=max(0.,d-220.);
 float along=above*(1.+light.z);
 rel+=curve+along*tangent-vec2(0.,arc+above);
 float thickness=(p.x-360.)*(1.+.15*smoothstep(0.,420.,d));
 rel+=rotate(vec2(thickness,0.),bend)-vec2(p.x-360.,0.);
 float crease=exp(-pow(abs(d)*.006,2.))*smoothstep(-135.,179.,p.x-360.);
 vec2 pos=palm.xy+rotate(rel*scale,palm.z);
 float height=1.-curl.w*.68+smoothstep(150.,730.,p.y);
 pos+=light.x*vec2(17.,27.)*height;
 shade=1.-crease*(.10+.06*sin(d*.064))-.19*raised+.06*sin(finger)*joint-.066*curl.w;
 gl_Position=vec4(pos*view.xy+view.zw,0.,1.);
}`
const handFS=`#version 300 es
precision highp float;precision highp sampler2D;
in vec2 uv;
in float shade;
uniform sampler2D coat;
uniform vec4 light;
out vec4 frag;
void main(){
 vec4 c=textureLod(coat,uv,light.x>0.?5.:light.w);
 frag=light.x>0.?vec4(.12,.048,.009,c.a*.39*light.y):vec4(c.rgb*shade,c.a*light.y);
}`
const tailVS=`#version 300 es
precision highp float;precision highp sampler2D;
layout(location=0) in vec4 point;
uniform vec4 view;
out vec2 uv;
void main(){gl_Position=vec4(point.xy*view.xy+view.zw,0.,1.);uv=point.zw;}`
const tailFS=`#version 300 es
precision highp float;precision highp sampler2D;
uniform sampler2D coat;
uniform float coatId;
${tailColor}
in vec2 uv;
out vec4 frag;
void main(){
 vec4 c=textureLod(coat,uv,1.17);
 if(c.a<.055)discard;
 float bend=smoothstep(.22,.77,uv.x);
 c.rgb*=mix(.73,.90,bend)+bend*(uv.y-.5)*1.04;
 c.a*=smoothstep(0.,.014,uv.x)*(1.-smoothstep(.986,1.,uv.x));
 c.rgb=tintTail(c.rgb,uv,coatId);
 frag=c;
}`

// A comb cell stores two bending axes, their velocities, the residual set
// left after brushing and the spring compression through the undercoat.
class Guides {
  constructor(){
    this.cells=new Float32Array(128*86*8)
    this.pixels=new Uint8Array(128*86*4)
    this.last=null
  }
  update(s,dt){
    const {vx,vy,contact,tool}=s
    // Map the pads back onto the moving spine, rather than denting the
    // coat where the animal used to be before it leaned into the hand.
    let x=s.x,y=s.y
    const face=Math.max(0,Math.min(1,(800-x)/240))
    x-=s.lean*face
    y-=s.raise*face
    const lift=s.rump*Math.max(0,Math.min(1,(x-760)/570))
    x+=35*lift
    y+=lift*(105+49*Math.sin(y*.003))+s.arch*16*(1-face)
    const angle=tool==='hand'?s.turn+s.wrist:0,sn=Math.sin(angle),cs=Math.cos(angle)
    const brush=tool==='brush',speed=Math.hypot(vx,vy),len=Math.max(speed,395)
    const pull=brush?1.23:.98, drag=brush?.74:.52
    const dx=this.last?this.last.x-x:0,dy=this.last?this.last.y-y:0
    const dist=dx*dx+dy*dy+.01
    this.last=contact?{x,y}:null
    const f=this.cells, p=this.pixels
    const relax=Math.exp(-dt*(brush?.48:.99))
    const h=Math.min(dt,1/24)/3
    for(let i=0,j=0;i<f.length;i+=8,j+=4){
      let a=f[i],b=f[i+1],u=f[i+2],v=f[i+3],c=f[i+4],z=f[i+5]
      let a0=f[i+6]*relax,b0=f[i+7]*relax
      let pressure=0,tx=a0,ty=b0
      if(contact){
        const rx=(i/8%128+.5)*12-x, ry=(Math.floor(i/1024)+.5)*1024/86-y
        const t=Math.max(0,Math.min(1,(rx*dx+ry*dy)/dist))
        const px=rx-t*dx,py=ry-t*dy
        let gx=px*cs+py*sn,gy=py*cs-px*sn
        if(Math.abs(gx)<255&&Math.abs(gy)<260){
          let split=0
          if(brush){
            pressure=Math.exp(-gx*gx/9540-gy*gy/14300)
            split=.21*Math.sin(gx*.24)
          }else{
            // The pads compress together at the palm, then separate at the tips.
            const pad=Math.round(Math.max(-2,Math.min(2,gx/47)))
            const gap=gx-pad*47
            const finger=gy-pad*pad*14+18-s.fingers*58
            const print=Math.exp(-gap*gap/835-finger*finger/1950)
            pressure=Math.min(1,print*.61+.87*Math.exp(-gx*gx/12500-(gy-45)**2/8500))
            split=.33*print*gap/25
          }
          pressure*=.35+.65*s.pressure
          const amount=1-Math.exp(-dt*pressure*24)
          const targetX=pull*vx/len+.40*px/100+split*cs
          const targetY=pull*vy/len+.41*py/100+split*sn
          a0+=amount*(drag*targetX-a0)
          b0+=amount*(drag*targetY-b0)
          tx=a0+(targetX-a0)*pressure
          ty=b0+(targetY-b0)*pressure
        }
      }
      const stiffness=pressure*530+186,friction=17+pressure*14
      for(let k=0;k<3;k++){
        u+=h*((tx-a)*stiffness-u*friction)
        v+=h*((ty-b)*stiffness-v*friction)
        z+=h*((pressure-c)*695-z*35)
        a+=h*u;b+=h*v;c+=h*z
      }
      f[i]=a;f[i+1]=b;f[i+2]=u;f[i+3]=v;f[i+4]=c;f[i+5]=z;f[i+6]=a0;f[i+7]=b0
      p[j]=Math.max(0,Math.min(255,Math.round(127.5+a*108)))
      p[j+1]=Math.max(0,Math.min(255,Math.round(127.5+b*108)))
      p[j+2]=Math.max(0,Math.min(255,Math.round(127.5+c*125)))
    }
  }
}

// Seamless multi-scale clumps. Each layer has an independent length and
// width, from fine filaments to coarse tufts. Built once, no frame noise.
function fibers(){
  let seed=423717
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const map=document.createElement('canvas')
  map.width=map.height=512
  const g=map.getContext('2d')
  g.fillStyle='#191919';g.fillRect(0,0,512,512)
  g.globalCompositeOperation='lighter'
  for(const [count,len,width,ink] of [[8500,43,.91,'#750000'],[880,85,4,'#005600'],[3000,53,1.8,'#000063']]){
    g.strokeStyle=ink;g.lineCap='round'
    for(let i=0;i<count;i++){
      const x=random()*512,y=random()*512,r=len*(.38+.86*random())
      const v=(random()-.5)*.38
      g.lineWidth=width*(.43+random())
      for(let a=0;a>=-512;a-=512)for(let b=0;b>=-512;b-=512){
        g.beginPath();g.moveTo(x+a,y+b)
        g.quadraticCurveTo(x+a+r*.64,y+b+r*(.05+v*.5),x+a+r,y+b+r*(.41+v))
        g.stroke()
      }
    }
  }
  return map
}

export function renderer(canvas,cat,tail,gaze,hand){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:false})
 if(!gl)return simple(canvas,cat,tail,hand)
 function program(v,f){
   const p=gl.createProgram()
   for(const [type,code] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
     const sh=gl.createShader(type)
     gl.shaderSource(sh,code);gl.compileShader(sh)
     if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
     gl.attachShader(p,sh)
   }
   gl.linkProgram(p)
   if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
   gl.useProgram(p)
   const u={}
   for(let name of ['cast','coatId','elbow','dilation','palm','curl','light','grain','response','gaze','wake','view','body','limbs','head','night','eyes'])u[name]=gl.getUniformLocation(p,name)
   gl.uniform1i(u.wake,1);gl.uniform1i(u.gaze,2);gl.uniform1i(u.grain,3)
   return {p,u}
 }
 function texture(img){
   let t=gl.createTexture()
   gl.bindTexture(gl.TEXTURE_2D,t)
   for(let axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,img?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR)
   if(img){
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)
     gl.generateMipmap(gl.TEXTURE_2D)
   }
   return t
 }
 const fingers=program(handVS,handFS)
 const shadowFS=`#version 300 es
 precision highp float;precision highp sampler2D;
 uniform sampler2D coat;
 in vec2 uv;
 out vec4 frag;
 void main(){
   float tight=textureLod(coat,uv,4.1).a;
   float diffuse=textureLod(coat,uv,5.55).a;
   frag=vec4(.19,.085,.026,(tight*.49+diffuse*.26)*smoothstep(.28,.68,uv.y));
 }`
 const foot=program(skinVS,shadowFS),train=program(tailVS,shadowFS)
 const skin=program(skinVS,skinFS),plume=program(tailVS,tailFS)
 const arm=texture(hand)
 let coat=texture(cat)
 const band=texture(tail)
 gl.activeTexture(gl.TEXTURE3);texture(fibers())
 for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.REPEAT)
 gl.activeTexture(gl.TEXTURE2);let eyes=texture(gaze);gl.activeTexture(gl.TEXTURE1);texture()
 gl.activeTexture(gl.TEXTURE0)
 const guides=new Guides()
 function buffer(data){
   const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b)
   gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW)
   return b
 }
 const grid=[]
 for(let y=0;y<1024;y+=8){
   if(y)grid.push(1536,y,0,y)
   for(let x=0;x<=1536;x+=8)grid.push(x,y,x,y+8)
 }
 const mesh=buffer(new Float32Array(grid))
 // Divide the tail across its width as well as along its spine to
 // preserve the nap on the inside and outside of tight bends.
 const ribbon=new Float32Array(101*13*4)
 const index=[]
 for(let i=0;i<100;i++)for(let j=0;j<12;j++){
    const a=i*13+j
    index.push(a,a+1,a+13,a+13,a+1,a+14)
 }
 const strips=gl.createBuffer()
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,strips)
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(index),gl.STATIC_DRAW)
 const curve=buffer(0)
 gl.enableVertexAttribArray(0);gl.enable(gl.BLEND)
 gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
 return (s,dt)=>{
   const {width:w,height:h}=s
   if(s.cat&&cat!==s.cat){
     gl.deleteTexture(coat);gl.deleteTexture(eyes)
     gl.activeTexture(gl.TEXTURE2);eyes=texture(s.gaze)
     gl.activeTexture(gl.TEXTURE0);coat=texture(s.cat);cat=s.cat
     guides.cells.fill(0);guides.last=null
   }
   gl.viewport(0,0,canvas.width,canvas.height)
   gl.clear(gl.COLOR_BUFFER_BIT)
   guides.update(s,dt)
   gl.activeTexture(gl.TEXTURE1)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,128,86,0,gl.RGBA,gl.UNSIGNED_BYTE,guides.pixels)
   gl.activeTexture(gl.TEXTURE0)
   function use({p,u},vertex,n,tex,dx=0,dy=0){
     gl.useProgram(p)
     gl.uniform1f(u.coatId,s.catId);gl.uniform1f(u.elbow,s.elbow)
     gl.uniform4f(u.view,2*s.scale/w,-2*s.scale/h,2*(s.left+dx*s.scale)/w-1,1-2*(s.top+dy*s.scale)/h)
     gl.uniform2f(u.response,s.rump,s.chin)
     gl.uniform4f(u.body,s.breath,s.arch,s.tilt,s.fluff)
     gl.uniform4f(u.limbs,s.earL,s.earR,s.pawL,s.pawR)
     gl.uniform4f(u.head,s.lean,s.raise,s.nose,s.alert)
     gl.uniform3f(u.eyes,s.lookX,s.lookY,s.alert)
     gl.uniform1f(u.night,s.night);gl.uniform1f(u.dilation,s.zoom)
     gl.bindTexture(gl.TEXTURE_2D,tex)
     gl.bindBuffer(gl.ARRAY_BUFFER,vertex)
     gl.vertexAttribPointer(0,n,gl.FLOAT,false,0,0)
   }
   use(plume,curve,4,band)
   for(let i=0,d=0;i<=100;i++)for(let j=0;j<=12;j++){
     const a=i*8,t=j/12,r=s.ribbon
     ribbon[d++]=r[a]+(r[a+4]-r[a])*t
     ribbon[d++]=r[a+1]+(r[a+5]-r[a+1])*t
     ribbon[d++]=i/100;ribbon[d++]=t
   }
   gl.bufferData(gl.ARRAY_BUFFER,ribbon,gl.DYNAMIC_DRAW)
   use(train,curve,4,band,5,9)
   gl.drawElements(gl.TRIANGLES,index.length,gl.UNSIGNED_SHORT,0)
   use(foot,mesh,2,coat,5,10)
   gl.drawArrays(gl.TRIANGLE_STRIP,0,grid.length/2)
   use(plume,curve,4,band)
   gl.drawElements(gl.TRIANGLES,40*72,gl.UNSIGNED_SHORT,0)
   use(skin,mesh,2,coat)
   gl.drawArrays(gl.TRIANGLE_STRIP,0,grid.length/2)
   use(plume,curve,4,band)
   gl.drawElements(gl.TRIANGLES,60*72,gl.UNSIGNED_SHORT,40*72*2)
   // Replay one anonymous stroke from across the bed. Use the same articulated
   // fingers as the local hand, but keep them behind it and away from the controls.
   if(s.peer){
     const age=s.time-s.peer.start
     if(age>2.1||!s.visible){s.peer=null}
     else{
       const [ax,ay,bx,by]=s.peer.points
       const f=Math.min(1,age/2.1),wave=Math.sin(Math.PI*f)
       const t=.5-.5*Math.cos(Math.PI*f)
       const x=ax+(bx-ax)*t+Math.sin(6.28*f)*14
       const y=ay+(by-ay)*t+32*wave-140*(1-wave)
       const either=s.reach>.4?Math.min(1,Math.hypot(x-s.x,y-s.y)/330):1
       const opacity=.45*wave*wave*(.45+.55*either)
       use(fingers,mesh,2,arm)
       const {u}=fingers
       gl.uniform1f(u.elbow,-.52)
       gl.uniform4f(u.palm,x,y,Math.PI+.34-.12*wave,.12*Math.sin(f*7))
       gl.uniform4f(u.curl,.26*wave,.21*wave,age,.48)
       gl.uniform4f(u.light,0,opacity,Math.max(.35,(h/s.scale-1080)/340),Math.max(0,Math.log2(w/(canvas.width*s.scale*.78))))
       gl.drawArrays(gl.TRIANGLE_STRIP,0,grid.length/2)
     }
   }
   if(s.visible&&s.reach>.008){
     use(fingers,mesh,2,arm)
     const {u}=fingers
     gl.uniform4f(u.palm,s.x,s.y+188*(1-s.reach),s.turn,s.wrist)
     gl.uniform4f(u.curl,s.curl,s.fingers,s.time,s.pressure)
     const level=Math.max(0,Math.log2(w/(canvas.width*s.scale*.78)))
     const extra=Math.max(.35,(h/s.scale-1080)/340)
     for(const cast of [1,0]){
       gl.uniform4f(u.light,cast,s.reach,extra,level)
       gl.drawArrays(gl.TRIANGLE_STRIP,0,grid.length/2)
     }
   }
 }
}

// Basic rendering for machines without WebGL 2.
function simple(canvas,cat,tail,hand){
 const c=canvas.getContext('2d')
 return s=>{
   const k=canvas.width/s.width
   c.resetTransform();c.clearRect(0,0,canvas.width,canvas.height)
   c.setTransform(k*s.scale,0,0,k*s.scale,s.left*k,s.top*k)
   function drawTail(start,end){
     for(let i=start;i<end;i++){
       const p=s.path[i],q=s.path[i+1]
       c.save();c.translate(p.x,p.y);c.rotate(Math.atan2(q.y-p.y,q.x-p.x))
       c.drawImage(tail,i*tail.width/100,0,tail.width/100,tail.height,0,-198,Math.hypot(q.y-p.y,q.x-p.x)+4,396)
       c.restore()
     }
   }
   drawTail(0,40)
   c.drawImage(s.cat||cat,s.lean*.4,s.raise*.4-s.breath*8,1536,1024+s.breath*8)
   drawTail(40,100)
   if(s.visible){c.save();c.globalAlpha=s.reach;c.translate(s.x,s.y);c.rotate(s.turn);c.drawImage(hand,-250,-66,500,1500);c.restore()}
 }
}
