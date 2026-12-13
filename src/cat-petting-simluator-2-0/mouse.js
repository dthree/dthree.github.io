import {drawMouse} from './critter.js?v=c78b819af2dc'

const clamp=x=>Math.min(1,Math.max(0,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const mix=(a,b,k)=>a+(b-a)*k
let next=12+Math.random()*10, mouse, requested=false
window.addEventListener('keydown',e=>{
  if(e.key?.toLowerCase()!=='m'||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.repeat||e.defaultPrevented)return
  if(e.target.isContentEditable||e.target.closest?.('input,select,textarea,[role="textbox"]'))return
  requested=true
})

export function visit(s,dt,reduced){
  const t=s.time
  if(requested||(!reduced&&!mouse&&t>=next)){
    mouse={start:t,dir:Math.random()<.5?1:-1,stop:535+Math.random()*245,phase:0,manual:requested}
    requested=false
    next=t+44+Math.random()*36
  }
  const m=mouse
  if(!m||t-m.start>5.84||reduced&&!m.manual){
    s.watch=0;s.mouseX=435;s.mouseY=1055;mouse=null;return
  }
  const age=t-m.start
  const floor=(s.floor??s.height-86)
  const size=Math.max(.85,Math.min(1.58,.77/s.scale))
  const side=136*size
  const left=-s.left/s.scale-side,right=(s.width-s.left)/s.scale+side
  const a=m.dir>0?left:right,b=m.dir>0?right:left
  const u=clamp(age/2.1),v=clamp((age-3.47)/1.38)
  // Brake hard at the paws and accelerate straight past the far edge.
  const x=mix(mix(a,m.stop,u+u*u-u*u*u),b,v*v*(2-v))
  const run=1-smooth((age-1.84)/.26)+smooth((age-3.47)/.23)
  const sniff=smooth((age-2.04)/.16)*(1-smooth((age-3.16)/.24))
  const crouch=smooth((age-3.17)/.17)*(1-smooth((age-3.42)/.17))
  m.phase+=dt*run*(age<2.1?27:38)
  s.mouseX=x+m.dir*(sniff*size*3*Math.sin(t*13)-crouch*9)
  s.mouseY=Math.min(1062+12*Math.sin(x*.007)+run*2*Math.sin(m.phase*2),(floor-s.top-4)/s.scale-size*25)
  Object.assign(m,{run,sniff,size,crouch,visible:age<4.85})
  s.watch=smooth(age/.24)*(1-smooth((age-5.21)/.63))
  const k=s.watch,dx=s.mouseX-435,dy=s.mouseY-580,d=Math.hypot(dx,dy)||1
  const turn=dx/d
  s.alert=mix(s.alert,1,k);s.glare*=1-k
  s.earL=mix(s.earL,-.86-.09*turn,k)
  s.earR=mix(s.earR,-.86+.09*turn,k)
  s.lookX=mix(s.lookX,turn,k);s.lookY=mix(s.lookY,.3+.7*dy/d,k)
  s.tilt=mix(s.tilt,.104*turn,k);s.lean=mix(s.lean,38*turn,k)
}
export function drawVisitor(s,ctx){
  if(!mouse?.visible)return
  const {size,dir,phase,run,sniff,crouch}=mouse
  ctx.save()
  ctx.translate(s.left+s.scale*s.mouseX,s.top+s.scale*s.mouseY)
  ctx.scale(dir*size*s.scale*(1-.09*crouch),size*s.scale*(1-.15*crouch))
  ctx.rotate(.073*dir*Math.cos(s.mouseX*.007)*run-.22*sniff)
  drawMouse(ctx,phase,run,sniff,s.time,s.night)
  ctx.restore()
}
