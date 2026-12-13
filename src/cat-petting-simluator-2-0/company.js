const $=id=>document.getElementById(id)
const now=()=>Date.now()
const number=new Intl.NumberFormat('en',{notation:'compact',maximumFractionDigits:1})
function browserKey(){
  const key='cat-room.key'
  const fresh=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
  try{
    const saved=localStorage.getItem(key)
    if(saved&&/^[0-9a-f]{32}$/.test(saved))return saved
    localStorage.setItem(key,fresh)
  }catch{}
  return fresh
}

export function company(cats,names,s,motion){
  const base=location.hostname==='dthree.github.io'?'https://thesecretsproject.com':'http://127.0.0.1:5173'
  const id=browserKey(),bar=$('company'),picker=$('cats')
  const portraits=cats.map(cat=>picker.querySelector('[data-cat="'+cat+'"]'))
  const labels=portraits.map(p=>p.getAttribute('aria-label'))
  const votes=[$('up'),$('down')],pending=new Map(),contacts=new Map()
  let rooms,inside=false,waiting=false,timer,sortTimer,noticeTimer,retry=0,failures=0,last=0
  let previous,lastPoint=0,lastTouch=0
  const latest=new Map()
  const selected=()=>cats[s.catId]
  function announce(text){
    $('notice').textContent=text
    clearTimeout(noticeTimer)
    noticeTimer=setTimeout(()=>$('notice').textContent='',3200)
  }
  function sort(){
    if(!rooms||inside||picker.contains(document.activeElement))return
    const score=i=>rooms[cats[i]].up-rooms[cats[i]].down
    const order=cats.map((_,i)=>i).sort((a,b)=>score(b)-score(a)||a-b)
    if(order.every((i,j)=>picker.children[j]===portraits[i]))return
    const old=portraits.map(p=>p.offsetLeft)
    for(const i of order)picker.append(portraits[i])
    if(!motion.matches)for(const [i,p] of portraits.entries()){
      const dx=old[i]-p.offsetLeft
      if(dx)p.animate([{translate:dx+'px 0'},{translate:'0 0'}],{duration:330,easing:'ease-out'})
    }
  }
  picker.addEventListener('pointerenter',e=>{inside=e.pointerType!=='touch'})
  picker.addEventListener('pointerleave',()=>{inside=false;clearTimeout(sortTimer);sortTimer=setTimeout(sort,420)})
  picker.addEventListener('focusout',()=>{clearTimeout(sortTimer);sortTimer=setTimeout(sort,420)})
  function paint(){
    if(!rooms)return
    const cat=selected(),name=names[s.catId],room=rooms[cat],count=room.count
    const vote=pending.get(cat)??room.vote
    const narrow=innerWidth<380||innerHeight<=540&&innerWidth<880||count>999||room.up>999||room.down>999
    const label=count===0?name:narrow?count+' petting '+name:count+' '+(count===1?'person':'people')+' petting '+name
    if($('together').textContent!==label)$('together').textContent=label
    $('visitors').classList.toggle('active',count>0)
    $('visitors').title=count+' '+(count===1?'person':'people')+' petted '+name+' in the last 3 minutes'
    votes.forEach((b,i)=>{
      const v=i?-1:1
      const total=(i?room.down:room.up)+Number(vote===v)-Number(room.vote===v)
      b.lastElementChild.textContent=number.format(total)
      b.setAttribute('aria-pressed',vote===v)
      b.dataset.tip=vote===v?'Remove '+(i?'downvote':'upvote'):i?'Downvote':'Upvote'
      b.setAttribute('aria-label',(i?'Downvote ':'Upvote ')+name+', '+total)
    })
    for(const [i,p] of portraits.entries()){
      const r=rooms[cats[i]]
      p.classList.toggle('active',r.count>Number(r.self))
      p.dataset.tip=names[i]+(r.count?' · '+r.count+' petting':'')
      p.setAttribute('aria-label',labels[i]+', '+r.count+' petting, '+r.up+' upvotes, '+r.down+' downvotes')
    }
    bar.hidden=false
  }
  votes.forEach((b,i)=>b.addEventListener('click',()=>{
    if(!rooms)return
    const cat=selected(),v=i?-1:1
    pending.set(cat,(pending.get(cat)??rooms[cat].vote)===v?0:v)
    paint()
    if(!motion.matches)b.firstElementChild.animate([{transform:'translateY(0)'},{transform:'translateY('+(-4*v)+'px)'},{transform:'translateY(0)'}],{duration:260})
    schedule()
  }))
  function nextContact(){
    for(const [cat,p] of contacts){
      if(now()-p.at<7000)return cat
      contacts.delete(cat)
    }
  }
  function schedule(){
    clearTimeout(timer)
    if(document.hidden||waiting)return
    const cat=nextContact()
    let when=last+(now()-lastTouch<18000?5500:24000)
    if(cat)when=Math.min(when,Math.max(last+650,(latest.get(cat)||0)+5200,contacts.get(cat).start+190))
    if(pending.size)when=last+350
    timer=setTimeout(sync,Math.max(0,Math.max(when,retry)-now()))
  }
  async function sync(){
    if(waiting||document.hidden)return
    const cat=pending.keys().next().value??nextContact()??selected()
    const vote=pending.get(cat),stroke=contacts.get(cat)?.stroke
    contacts.delete(cat)
    if(stroke)latest.set(cat,now())
    last=now();waiting=true
    const controller=new AbortController()
    const deadline=setTimeout(()=>controller.abort(),4500)
    try{
      const res=await fetch(base+'/cat-room',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',
        body:JSON.stringify({cat,id,vote,stroke}),signal:controller.signal})
      if(!res.ok)throw Error(String(res.status))
      const data=await res.json()
      if(!cats.every(c=>data.rooms[c]&&Number.isInteger(data.rooms[c].count)))throw Error()
      failures=retry=0
      if(vote===pending.get(cat))pending.delete(cat)
      rooms=data.rooms
      paint();sort()
      if(cat===selected()&&data.peer&&data.rooms[cat].self)showPeer(data.peer)
    }catch(err){
      failures++
      retry=now()+(err.message==='429'?60000:Math.min(90000,4000*2**failures))
      if(pending.size)announce('Couldn’t confirm your vote. Please try again shortly.')
      pending.clear()
      bar.hidden=true;rooms=null
      portraits.forEach((p,i)=>{p.classList.remove('active');p.dataset.tip=names[i];p.setAttribute('aria-label',labels[i])})
    }finally{
      clearTimeout(deadline);waiting=false;schedule()
    }
  }
  let seen=0
  function showPeer([time,points]){
    if(time<=seen||motion.matches||document.hidden||!$('showHand').checked)return
    seen=time
    s.peer={points:points.map(v=>v*24),start:s.time}
  }
  function touch(active){
    if(!active){previous=null;return}
    const at=now()
    lastTouch=at
    if(at-lastPoint<60&&previous)return
    lastPoint=at
    const x=Math.min(64,Math.max(0,Math.round(s.x/24))),y=Math.min(48,Math.max(0,Math.round(s.y/24)))
    const cat=selected(),p=contacts.get(cat)
    if(!previous||at-previous.at>290||Math.hypot(x-previous.x,y-previous.y)>12)previous={x,y,at}
    contacts.set(cat,{at,start:p?.start??at,stroke:[previous.x,previous.y,x,y]})
    if(!p)schedule()
  }
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){contacts.clear();previous=null;s.peer=null}
    else if(now()-last>15000)last=0
    schedule()
  })
  window.addEventListener('resize',paint)
  schedule()
  return {touch,select(){previous=null;s.peer=null;paint()}}
}
