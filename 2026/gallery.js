const palette=[["#283141","#3B5D85","#575D69","#69758C","#7B8796","#9B9DA3","#C1BDC1","#D7D2D3"],["#2A1F2A","#4D384B","#5B4753","#97666A","#9A7D83","#AE9BA0","#C4BFC9","#CBAEAF"],["#202222","#453D43","#605C5F","#807984","#916F6B","#A79FA0","#D5BBB3","#DCDAD6"],["#53362B","#5F5C66","#727489","#A15F5D","#B38084","#BE6564","#D3B8B8","#DAA19F"],["#2A2523","#53564E","#6F9C93","#887968","#A18B76","#A9A298","#D6C0AC","#E1DEDD"],["#3C2930","#6B535D","#8F6B72","#8F797F","#967985","#AD9CA1","#CBB3B3","#D8D6DB"],["#1F1D22","#4D3335","#5D5D64","#777A84","#8D6B65","#9E999F","#C4B7B8","#DAD5DA"],["#272127","#473846","#635661","#8C7078","#907392","#A89CA1","#CEB5B8","#E0D8D4"],["#2C2625","#493D38","#665A58","#847C83","#89766D","#9C8778","#A49BA0","#C1B6B4"],["#272423","#4F3D35","#605650","#906B57","#A28C76","#B0ABA4","#C5BDB4","#CCCED0"],["#232733","#5A5C67","#6E758E","#7A85A3","#908273","#9B9BA6","#BEBBBD","#E4E5E8"],["#3D2E2F","#BC433B","#CA3427","#CE897A","#D4625C","#DAA0A6","#DBB4BB","#F2E0E6"],["#201E1E","#3D3C40","#636161","#677888","#758998","#8D796F","#969597","#D2D1D3"],["#161617","#3C3E43","#555657","#797B83","#7F8188","#9D9FA3","#BDBDC1","#C9C9CA"]]
const $=s=>document.getElementById(s),num=i=>String(i+1).padStart(2,'0')
palette.push(['#221F1E','#433D3D','#615C59','#8B776F','#A08779','#A8A39D','#D7BCAB','#E6DBD0'])
palette.push(['#221A1A','#4A3836','#665959','#887671','#8F8180','#A39A9D','#C4B9B9','#D1CEDA'])
const names=['Blue Hour','Camellia','Porcelain','Bloom','Jade','Rose Garden','Silver Edge','Violet','Dorohedoro I','Dorohedoro II','Dorohedoro III','Dorohedoro IV','Two Sailors','Night Watch','EVA','Dorohedoro I · 4_1']
const tones=palette.map((p,i)=>p[[1,3,6,5,2,2,0,4,5,1,3,2,4,1,5,2][i]])
const wall=$('wall'),detail=$('detail'),stage=$('stage'),big=$('big'),params=new URLSearchParams(location.search)
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
let mode='grid',order=names.map((n,i)=>i),chosen=[],selecting=false,current=0,timer,timeout,topZ=1
function message(s){clearTimeout(timeout);$('hint').hidden=false;$('hint').textContent=s;timeout=setTimeout(()=>$('hint').hidden=true,2400)}
const cards=names.map((name,i)=>{
 const el=document.createElement('button');el.className='tile';el.style.background=tones[i];el.setAttribute('aria-label',name)
 el.innerHTML='<img draggable="false" src="'+num(i)+'s.webp" alt="'+name+'"><em>'+num(i)+'</em>'
 el.firstChild.style.objectPosition=(i===12?'82%':'50%')+' '+(i===13?'10%':'24%')
 wall.append(el)
 let drag,moved=false
 el.onpointerdown=e=>{moved=false;if(mode!=='scatter'||selecting)return
 let r=el.getBoundingClientRect(),b=wall.getBoundingClientRect();drag=[e.clientX,e.clientY,r.left-b.left,r.top-b.top];el.setPointerCapture(e.pointerId);el.style.zIndex=++topZ;el.style.transition='none'}
 el.onpointermove=e=>{if(!drag)return;let dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(Math.hypot(dx,dy)<5&&!moved)return;moved=true
 el.style.transform='translate('+clamp(drag[2]+dx,0,wall.clientWidth-el.offsetWidth)+'px,'+clamp(drag[3]+dy,0,wall.clientHeight-el.offsetHeight)+'px)'}
 el.onpointerup=el.onpointercancel=()=>{drag=null;el.style.transition=''}
 el.onclick=()=>{if(!moved)selecting?toggle(i):show(i)}
 return el
})
function clamp(x,a,b){return Math.min(b,Math.max(a,x))}
// Group by the painted subject rather than the backdrop: charcoal, blue, violet, rose, vermilion and earth.
const toneSequence=[6,13,4,12,0,10,7,5,1,3,11,2,14,8,15,9]
function byTone(list){
 const selected=new Set(list)
 return toneSequence.filter(id=>selected.has(id))
}
function layout(m){
 palettePrint.hidden=m!=='colors'||selecting
 mode=m;const W=wall.clientWidth,H=wall.clientHeight,phone=W<700,g=phone?4:7
 const rows=m==='colors'?(phone?[8,8]:[16]):phone?[3,3,4,3,3]:[6,5,5]
 const sorted=m==='colors'?byTone(names.map((_,i)=>i)):order
 let k=0
 rows.forEach((count,r)=>{
 let h=(H+g)/rows.length-g,w=(W+g)/count-g
 for(let c=0;c<count;c++){
 const i=sorted[k++],el=cards[i],loose=m==='scatter',sw=m==='colors'
 let x=c*(w+g),y=r*(h+g),ww=w,hh=h
 if(!phone&&r===2&&!sw&&i!==undefined&&sorted[12]===12){const widths=[.17,.32,.17,.17,.17];ww=widths[c]*(W+g)-g;x=widths.slice(0,c).reduce((a,b)=>a+b,0)*(W+g)}
 if(loose){ww=Math.min(ww*1.04,h*.92);hh=h*.99;x+=(w-ww)/2+(Math.random()-.5)*w*.25;y+=(Math.random()-.5)*h*.23}
 Object.assign(el.style,{width:ww+'px',height:hh+'px',transform:'translate('+x+'px,'+y+'px) rotate('+(loose?Math.random()*20-10:0)+'deg)',touchAction:loose?'none':'manipulation',zIndex:'',border:loose?'4px solid #fff':'none'})
 el.classList.toggle('swatch',sw);el.lastChild.textContent=num(i)+(sw?'   '+tones[i]:'')
 }})
 for(let key of ['grid','scatter','colors'])$(key).classList.toggle('active',key===m)
}
for(let m of ['grid','scatter','colors'])$(m).onclick=()=>{layout(m);if(m!=='grid')message(m==='colors'?'点击色块查看对应作品':'拖动照片自由排列，轻点放大')}
const shuffleWall=()=>{for(let j=order.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[order[k],order[j]]=[order[j],order[k]]}layout(mode==='colors'?'grid':mode)}
const sortMenu=document.createElement('select')
sortMenu.setAttribute('aria-label','作品墙排序')
sortMenu.innerHTML='<option disabled value="">排序</option><option value="color">按色系</option><option value="reverse">倒序</option><option value="mix">随机重排</option><option value="reset">恢复原序</option>'
sortMenu.value=''
const mixButton=$('mix')
mixButton.textContent='排序 ▾'
mixButton.style.position='relative'
const sortLabel=document.createElement('label')
sortLabel.style.cssText='position:relative;display:flex;align-items:center;cursor:pointer'
mixButton.replaceWith(sortLabel)
const sortText=document.createElement('span')
sortText.textContent='排序 ▾'
sortText.style.cssText='padding:0 clamp(6px,2vw,14px);font-size:12px'
sortMenu.style.cssText='position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:16px'
sortLabel.append(sortText,sortMenu)
sortMenu.onfocus=()=>sortText.style.color='#ff876f'
sortMenu.onblur=()=>sortText.style.color=''
sortMenu.onchange=()=>{
 const op=sortMenu.value
 sortMenu.value=''
 if(op==='mix'){shuffleWall();return}
 order=op==='color'?byTone(order):op==='reverse'?order.slice().reverse():names.map((_,i)=>i)
 layout('grid')
 message(op==='color'?'已按作品主色排列':op==='reverse'?'已倒序':'已恢复原序')
}
window.onresize=()=>layout(mode)
function update(){
 cards.forEach((el,i)=>{el.classList.toggle('chosen',chosen.includes(i));el.dataset.order=chosen.indexOf(i)+1})
 $('make').textContent='生成海报 · '+chosen.length+'/'+names.length;$('make').disabled=!chosen.length||rendering
 $('add').textContent=chosen.includes(current)?'已选 ✓':'+ 选片';$('pick').textContent='选片'+(chosen.length?' '+chosen.length:'')
}
function toggle(i){if(chosen.includes(i))chosen=chosen.filter(x=>x!==i);else chosen.push(i);update()}
function choose(v){selecting=v;$('tools').hidden=v;$('chooser').hidden=!v;if(v){layout('grid');message('选 1–'+names.length+' 张，预览时可调整顺序')}update()}
$('pick').onclick=()=>choose(true);$('cancel').onclick=()=>choose(false);$('clear').onclick=()=>{chosen=[];update()}
let scale=1,dx=0,dy=0,points=new Map(),start,dist
function zoom(s=1,x=0,y=0){scale=clamp(s,1,5);dx=clamp(x,-stage.clientWidth*(scale-1)/2,stage.clientWidth*(scale-1)/2);dy=clamp(y,-stage.clientHeight*(scale-1)/2,stage.clientHeight*(scale-1)/2);big.style.transform='translate('+dx+'px,'+dy+'px) scale('+scale+')'}
function show(i){
 current=(i+names.length)%names.length;i=current
 const entering=!detail.open;if(entering)detail.showModal()
 zoom();big.src=num(i)+'.webp';big.alt=names[i]
 if(!reduce){const a=cards[i].getBoundingClientRect(),b=stage.getBoundingClientRect()
 big.animate([entering?{transform:'translate('+(a.left+a.width/2-b.width/2)+'px,'+(a.top+a.height/2-b.height/2)+'px) scale('+a.height/b.height+')',opacity:.35}:{opacity:.2},{opacity:1,transform:'none'}],{duration:entering?420:260,easing:'ease-out'})}
 $('number').textContent=num(i)+' / '+names.length;$('title').textContent=names[i]
 $('strip').replaceChildren(...[0,2,4,5,7].map(n=>{let b=document.createElement('button'),color=palette[i][n];b.style.background=color;b.title='相近色作品 '+color;b.setAttribute('aria-label',b.title);b.onclick=()=>{stop();const rgb=c=>c.slice(1).match(/../g).map(x=>parseInt(x,16)),diff=c=>rgb(c).reduce((s,x,j)=>s+(x-rgb(color)[j])**2,0);show(tones.map((c,j)=>j).filter(j=>j!==i).sort((a,b)=>diff(tones[a])-diff(tones[b]))[0])};return b}))
 update()
}
function stop(){clearInterval(timer);timer=null;$('pause').hidden=true;$('add').hidden=false}
function step(d){stop();show(order[(order.indexOf(current)+d+order.length)%order.length])}
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);$('add').onclick=()=>toggle(current)
$('close').onclick=retract;detail.onclose=()=>{stop();points.clear()}
$('play').onclick=()=>{show(order[0]);$('pause').hidden=false;$('add').hidden=true;timer=setInterval(()=>current===order.at(-1)?detail.close():show(order[order.indexOf(current)+1]),3300)}
$('pause').onclick=stop
document.onkeydown=e=>{if(detail.open&&['ArrowLeft','ArrowRight'].includes(e.key))step(e.key==='ArrowLeft'?-1:1)}
stage.ondblclick=e=>{stop();scale>1?zoom():zoom(2.3,stage.clientWidth/2-e.clientX,stage.clientHeight/2-e.clientY)}
function distance(){let [a,b]=points.values();return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
stage.onpointerdown=e=>{stop();stage.setPointerCapture(e.pointerId);points.set(e.pointerId,e);start=[e.clientX,e.clientY,dx,dy];if(points.size===2){dist=distance()/scale;start=null}}
stage.onpointermove=e=>{if(!points.has(e.pointerId))return;points.set(e.pointerId,e);if(points.size===2&&dist)zoom(distance()/dist,dx,dy);else if(start&&scale>1)zoom(scale,start[2]+e.clientX-start[0],start[3]+e.clientY-start[1])}
stage.onpointerup=e=>{points.delete(e.pointerId);if(!start||scale>1)return;let x=e.clientX-start[0],y=e.clientY-start[1];start=null;if(Math.abs(x)>50&&Math.abs(x)>Math.abs(y))step(x<0?1:-1);else if(y>75)retract()}
stage.onpointercancel=()=>{start=null;points.clear()}
const extras=document.createElement('style')
extras.textContent=`
body{overflow-x:hidden}#wall{isolation:isolate}
#printTools{margin:0 auto 10px;max-width:520px}
.options{display:flex;align-items:center;gap:6px;justify-content:space-between;margin:8px 0}
.options label{display:flex;align-items:center;gap:6px;font-size:12px;color:#ccc;white-space:nowrap}
.options select{font:14px sans-serif;background:#29292c;color:white;border:1px solid #ffffff25;border-radius:10px;padding:9px;max-width:32vw}
#printTools .stripOption{justify-content:flex-end;margin:0 0 8px}
#showStrip{width:17px;height:17px;accent-color:#ff856f;margin:0}
#sorting{border:1px solid #ffffff29;border-radius:15px;background:#222225;text-align:left;padding:0 14px}
#sorting summary{cursor:pointer;padding:11px 0}
#sorting button{padding:6px}
#toneBar{display:flex;flex:1;height:12px;overflow:hidden;border-radius:4px}
#toneBar i{flex:1}
#sorting #toneSort{background:#f7f4ee;color:#1a1816;border-radius:8px;padding:8px 12px}
#sorting #undoSort{color:#ff957e}
#thumbs{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}
#thumbs button{aspect-ratio:3/4;background-size:cover;background-position:center 25%;border-radius:5px;text-align:left;color:white;text-shadow:0 1px 4px black;font:bold 12px monospace}
#thumbs [aria-pressed=true]{outline:3px solid tomato}
#poster:has(details[open]) #result{max-height:33svh}
#poster #result{max-height:48svh}#poster #note{font-size:12px}
#sea{position:fixed;inset:0;background:radial-gradient(ellipse at 50% -15%,#2f515b,#09151e 48%,#060809 90%);pointer-events:none;opacity:0;z-index:1}
#sea i{position:absolute;width:3px;height:3px;border-radius:50%;background:#cde8ef;opacity:.45}
#wall{z-index:2}
#palettePrint{position:fixed;bottom:calc(79px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);background:#181819ef;padding:9px 18px;border-radius:24px;z-index:4}
@media(max-width:400px){nav button{padding:12px 8px}#chooser button{padding:12px 10px}.options select{padding:7px 3px}}
@media(max-width:350px){nav button,#chooser button{padding:10px 6px;font-size:11px}}
`
document.head.append(extras)
const all=document.createElement('button')
all.textContent='全选';all.onclick=()=>{chosen=order.slice();update()}
$('clear').before(all)
const palettePrint=document.createElement('button')
palettePrint.id='palettePrint';palettePrint.hidden=true;palettePrint.textContent='生成年度色卡 ↗'
wall.after(palettePrint)
palettePrint.onclick=()=>{chosen=byTone(names.map((_,i)=>i));styleMode='palette';choose(true);poster()}
function dive(){
 if(reduce)return
 const sea=document.createElement('div');sea.id='sea';wall.before(sea)
 for(let i=0;i<42;i++){
 const dot=document.createElement('i');dot.style.left=Math.random()*100+'%';dot.style.top=Math.random()*100+'%';sea.append(dot)
 dot.animate([{transform:'translateY(20vh)'},{transform:'translateY(-90vh)'}],{duration:1800+Math.random()*1800})
 }
 sea.animate([{opacity:1},{opacity:1,offset:.48},{opacity:0}],{duration:3000}).onfinish=()=>sea.remove()
}
function retract(){
 stop()
 if(reduce){detail.close();return}
 const a=cards[current].getBoundingClientRect(),b=stage.getBoundingClientRect()
 const anim=big.animate([{opacity:1},{transform:'translate('+(a.left+a.width/2-b.width/2)+'px,'+(a.top+a.height/2-b.height/2)+'px) scale('+a.height/b.height+')',opacity:.2}],{duration:250,easing:'ease-in'})
 anim.onfinish=()=>detail.close()
}
// Width and height are integer multiples of the same unit at every resolution.
const formats={
 '4:5':[900,1350],'3:4':[1150,1740],'2:3':[1620,2450],'9:16':[330,500],
 '1:1':[4000,6000],
 '5:4':[900,1350],'4:3':[1150,1740],'3:2':[1620,2450],'16:9':[330,500]
}
function dimensions(key,quality){
 const [a,b]=key.split(':').map(Number)
 const unit=quality===undefined?1440/Math.min(a,b):formats[key][quality]
 return [a*unit,b*unit]
}
const formatOptions=['竖版','方形','横版'].map((name,j)=>{
 const options=Object.keys(formats).filter(key=>{const [w,h]=dimensions(key);return Math.sign(w-h)===j-1})
 return '<optgroup label="'+name+'">'+options.map(key=>'<option value="'+key+'">'+key+'</option>').join('')+'</optgroup>'
}).join('')
let ratio=Object.hasOwn(formats,params.get('ratio'))?params.get('ratio'):'4:5'
let styleMode=['auto','hero','fit','palette'].includes(params.get('layout'))?params.get('layout'):'auto'
let showStrip=params.get('strip')!=='0'
let rendering=false,revision=0
// Choose rows to minimize cropping while maintaining the user's order.
function arrange(aspects,x,y,w,h){
 const count=aspects.length,gap=12
 let rows=[count],best=Infinity
 for(let k=1;k<=count;k++){
 const base=Math.floor(count/k),extra=count%k
 for(let shift=0;shift<k;shift++){
 const candidate=Array.from({length:k},(_,i)=>base+Number((i+shift)%k<extra))
 let index=0,cost=0
 for(const n of candidate){
 const ar=((w+gap)/n-gap)/((h+gap)/k-gap)
 for(const a of aspects.slice(index,index+n))cost+=Math.abs(Math.log(ar/a))**1.45
 index+=n
 }
 if(cost<best){best=cost;rows=candidate}
 }}
 let boxes=[],index=0,top=y
 const weights=rows.map(n=>{const a=aspects.slice(index,index+n);index+=n;return (1/a.reduce((s,v)=>s+v,0))**.45})
 index=0
 rows.forEach((n,r)=>{
 const height=(h-gap*(rows.length-1))*weights[r]/weights.reduce((a,b)=>a+b)
 const widths=aspects.slice(index,index+n).map(a=>a**.55)
 let left=x
 for(let j=0;j<n;j++){
 const width=(w-gap*(n-1))*widths[j]/widths.reduce((a,b)=>a+b)
 boxes.push([left,top,width,height]);left+=width+gap;index++
 }
 top+=height+gap
 })
 return boxes
}
function boxesFor(aspects,W,H,layout){
 const n=aspects.length,w=W-100,h=H-380
 if(n===1)return [[50,190,w,h]]
 if(n===3&&H===1800&&layout==='auto')return [[50,190,808,1420],[870,190,520,704],[870,906,520,704]]
 if(layout!=='hero')return arrange(aspects,50,190,w,h)
 if(W>H){
 const main=Math.round(w*(n===2?.56:n===3?.46:n<=6?.36:.28))
 return [[50,190,main,h],...arrange(aspects.slice(1),62+main,190,w-main-12,h)]
 }
 if(H<=1800&&n<=6){
 const main=n===2?825:n===3?808:670
 return [[50,190,main,h],...arrange(aspects.slice(1),62+main,190,w-main-12,h)]
 }
 let large=Math.round(h*(n<4?.59:n<8?.46:.35))
 return [[50,190,w,large],...arrange(aspects.slice(1),50,202+large,w,h-large-12)]
}
// Store the focal point in image coordinates. Zoom is relative to cover, 0 means contain.
const crops=new Map()
for(const item of (params.get('crop')||'').split('~').slice(0,names.length)){
 if(!/^\d{2}:\d{1,4}:\d{1,4}:\d{1,4}$/.test(item))continue
 const [n,z,x,y]=item.split(':').map(Number)
 if(n>=1&&n<=names.length&&z<=2500&&x<=1000&&y<=1000)crops.set(n-1,{z:z/1000,x:x/1000,y:y/1000})
}
function frameGeometry(im,w,h,id,fit,crop){
 const iw=im.naturalWidth,ih=im.naturalHeight
 const cover=Math.max(w/iw,h/ih),min=Math.min(w/iw,h/ih)/cover
 const z=crop?Math.max(min,crop.z):fit?min:1
 const scale=z*cover,sw=iw*scale,sh=ih*scale
 const focusY=[.18,.19,.21,.23,.28,.35,.2,.21,.19,.16,.25,.35,.45,.25,.23,.22][id]
 const offset=(box,size,pos)=>size<=box?(box-size)/2:clamp(pos,box-size,0)
 const dx=offset(w,sw,crop?w/2-sw*crop.x:(w-sw)*(id===12?.79:.5))
 const dy=offset(h,sh,crop?h/2-sh*crop.y:h*.29-sh*focusY)
 return {scale,dx,dy,min,sw,sh,z,x:(w/2-dx)/sw,y:(h/2-dy)/sh}
}
function drawPhoto(ctx,im,box,id,fit,crop){
 const [x,y,w,h]=box
 const g=frameGeometry(im,w,h,id,fit,crop)
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip()
 ctx.fillStyle='#eae7e1';ctx.fillRect(x,y,w,h)
 ctx.translate(x+g.dx,y+g.dy);ctx.scale(g.scale,g.scale)
 ctx.drawImage(im,0,0);ctx.restore()
 return g
}
function defaultFit(im,count,W,H){
 return styleMode==='fit'||(count===1&&W>H&&im.naturalWidth<im.naturalHeight)
}
function openFrame(im,box,id,fit,apply){
 const modal=$('framer'),view=$('frameCanvas'),zoom=$('frameZoom')
 const [,,w,h]=box,k=1200/Math.max(w,h)
 view.width=Math.round(w*k);view.height=Math.round(h*k)
 const ctx=view.getContext('2d')
 ctx.scale(view.width/w,view.height/h)
 let draft=crops.get(id),g,drag
 function redraw(){
  g=drawPhoto(ctx,im,[0,0,w,h],id,fit,draft)
  zoom.min=g.min;zoom.value=g.z
  $('framePercent').textContent=Math.round(g.z*100)+'%'
 }
 function move(origin,dx,dy){
  draft={z:origin.z,x:origin.x-dx/origin.sw,y:origin.y-dy/origin.sh}
  redraw()
 }
 view.onpointerdown=e=>{
  if(!e.isPrimary)return
  view.setPointerCapture(e.pointerId)
  drag={g,x:e.clientX,y:e.clientY,r:view.getBoundingClientRect()}
 }
 view.onpointermove=e=>{
  if(drag&&e.isPrimary)move(drag.g,(e.clientX-drag.x)*w/drag.r.width,(e.clientY-drag.y)*h/drag.r.height)
 }
 view.onlostpointercapture=view.onpointercancel=view.onpointerup=e=>{if(e.isPrimary)drag=null}
 view.onkeydown=e=>{
  const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key]
  if(d){e.preventDefault();move(g,d[0]*w/100,d[1]*h/100)}
 }
 zoom.oninput=()=>{const z=Number(zoom.value);draft={z:z<=g.min+.0001?0:z,x:g.x,y:g.y};redraw()}
 $('frameTitle').textContent='单图微调 · '+num(id)
 $('frameFit').onclick=()=>{draft={z:0,x:.5,y:.5};redraw()}
 $('frameFill').onclick=()=>{draft={z:1,x:g.x,y:g.y};redraw()}
 $('frameReset').onclick=()=>{draft=undefined;redraw()}
 $('frameCancel').onclick=()=>modal.close()
 $('frameDone').onclick=()=>{
  if(draft)crops.set(id,{z:draft.z,x:g.x,y:g.y})
  else crops.delete(id)
  modal.close();apply()
 }
 redraw();modal.showModal()
}
function paintGrid(canvas,ids,imgs){
 const [W,H]=dimensions(ratio),ctx=canvas.getContext('2d')
 canvas.width=W;canvas.height=H
 ctx.fillStyle='#f7f4ee';ctx.fillRect(0,0,W,H)
 const boxes=boxesFor(imgs.map(im=>im.naturalWidth/im.naturalHeight),W,H,styleMode)
 imgs.forEach((im,j)=>drawCell(ctx,im,j,ids,boxes,W,H))
}
function drawCell(ctx,im,j,ids,boxes,W,H){
 let [x,y,w,h]=boxes[j],id=ids[j]
 if(styleMode==='palette'){
 ctx.fillStyle=tones[id];ctx.fillRect(x,y,w,h)
 const size=Math.min(32,w/7,h/5)
 ctx.fillStyle='white';ctx.font='bold '+size+'px monospace';ctx.fillText(num(id),x+16,y+size+12)
 ctx.font=size+'px monospace';ctx.fillText(tones[id],x+16,y+h-18,w-32)
 }else{
 drawPhoto(ctx,im,boxes[j],id,defaultFit(im,ids.length,W,H),crops.get(id))
 }
 if(!showStrip)return
 ctx.fillStyle=tones[id];ctx.fillRect(50+j*(W-100)/ids.length,H-166,Math.ceil((W-100)/ids.length),20)
}

const hdSource=i=>names[i]==="EVA"?"EVA.jpg":num(i)+"-hd.jpg"
const fields=['heading','credit','caption','site']
const limits=[30,32,100,48]
const overrides=fields.map((key,i)=>params.has(key)?params.get(key).replace(/[\r\n\t]/g,' ').slice(0,limits[i]):null)
function shareUrl(){
 const q=new URLSearchParams();if(!showStrip)q.set('strip','0');if(ratio!=='4:5')q.set('ratio',ratio);if(styleMode!=='auto')q.set('layout',styleMode)
 const edits=chosen.filter(id=>crops.has(id)).map(id=>{const {z,x,y}=crops.get(id);return [num(id),...[z,x,y].map(v=>Math.round(v*1000))].join(':')})
 if(edits.length)q.set('crop',edits.join('~'))
 fields.forEach((key,i)=>{if(overrides[i]!==null)q.set(key,overrides[i])})
 return location.href.split(/[?#]/)[0]+'?pick='+chosen.map(num).join(',')+(q.size?'&'+q:'')
}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(shareUrl());$('note').textContent='已复制含取景和文字的选片链接'}catch{$('note').textContent=shareUrl()}}
$('back').onclick=()=>$('poster').close()
function editPoster(canvas,ids,imgs){
 const defaults=[styleMode==='palette'?'2026 in Colors':'My Selection','TOMATOFISH / 2026',ids.map(num).join('  /  '),'fish.cyclox.cc/2026']
 const dialog=$('poster')
 if(!$('lettering')){
 const css=document.createElement('style')
 css.textContent=`
 #poster{padding-top:calc(40px + env(safe-area-inset-top));padding-bottom:calc(16px + env(safe-area-inset-bottom))}
 #poster #back{top:calc(3px + env(safe-area-inset-top));right:8px;height:36px;width:36px}
 #poster #result{width:auto;height:auto;object-fit:contain;max-height:46svh;margin:4px auto 12px}
 #poster:has(details[open]) #result{max-height:30svh}
 #lettering{max-width:520px;margin:0 auto 10px;border:1px solid #ffffff29;border-radius:15px;text-align:left;background:#222225}
 #lettering summary{cursor:pointer;padding:12px 16px;font-weight:500}
 #lettering summary span{float:right;font-size:12px;color:#bbb}
 #lettering .inputs{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:0 12px}
 #lettering label{min-width:0;font-size:12px;color:#ccc}
 #lettering input{display:block;margin-top:4px;width:100%;border:1px solid #ffffff2b;padding:9px 8px;font:16px Helvetica,sans-serif;border-radius:8px;background:#141416;color:white}
 #lettering input:focus{outline:1px solid #ff745c}
 #lettering footer{display:flex;align-items:center;justify-content:space-between;padding:4px 12px;color:#bbb;font-size:12px}
 #lettering footer button{color:#ff856f;padding:10px 0}
 #poster #note{overflow-wrap:anywhere}
 @media(max-width:360px){#poster .pill{padding:11px 9px}}
 `
 document.head.append(css)
 const panel=document.createElement('details');panel.id='lettering'
 panel.innerHTML='<summary>编辑页眉和页脚<span>实时预览</span></summary><div class="inputs"></div><footer>留空即可隐藏对应文字<button type="button">恢复默认</button></footer>'
 $('result').after(panel)
 const tools=document.createElement('div')
 tools.id='printTools'
 tools.innerHTML='<div class="options"><label>比例 <select id="ratioChoice">'+formatOptions+'</select></label><label>版式 <select id="layoutChoice"><option value="auto">自动拼排</option><option value="hero">首图突出</option><option value="fit">完整显示</option><option value="palette">色卡海报</option></select></label></div><div class="options stripOption"><button id="frameOpen">单图微调</button><label><input type="checkbox" id="showStrip">显示底部色条</label></div><details id="sorting"><summary>调整顺序</summary><div class="options"><button id="toneSort">按色系</button><span id="toneBar"></span><button id="undoSort">恢复原序</button></div><div id="thumbs"></div><div class="options"><button id="earlier">← 前移</button><button id="reverse">倒序</button><button id="later">后移 →</button></div></details><div class="options"><label>输出 <select id="resolution"><option value="0">高清</option><option value="1">超清</option></select></label><label>格式 <select id="format"><option>JPG</option><option>PNG</option></select></label></div>'
 $('lettering').before(tools)

 ;['页眉 · 标题','页眉 · 署名','页脚 · 作品编号','页脚 · 网址'].forEach((label,i)=>{
 const row=document.createElement('label'),input=document.createElement('input')
 row.textContent=label;input.maxLength=limits[i];input.autocomplete='off';input.placeholder='已隐藏';input.spellcheck=false
 row.append(input);panel.querySelector('.inputs').append(row)
 })
 }
 const panel=$('lettering'),inputs=[...panel.querySelectorAll('input')]
 panel.open=false
 const sort=$('sorting'),thumbs=$('thumbs'),layoutChoice=$('layoutChoice')
 sort.open=false
 sort.ontoggle=()=>{if(sort.open)panel.open=false}
 panel.ontoggle=()=>{if(panel.open)sort.open=false}
 $('ratioChoice').value=ratio;layoutChoice.value=styleMode
 layoutChoice.querySelector('[value=hero]').disabled=ids.length===1
 const initialOrder=ids.slice()
 const imagesById=new Map(ids.map((id,j)=>[id,imgs[j]]))
 function reorder(next){
 const focus=ids[active]
 ids.splice(0,ids.length,...next)
 imgs.splice(0,imgs.length,...next.map(id=>imagesById.get(id)))
 active=ids.indexOf(focus)
 rebuild();refresh()
 }
 $('toneSort').onclick=()=>reorder(byTone(ids))
 $('undoSort').onclick=()=>reorder(initialOrder)
 let active=0
 const preview=$('result'),open=$('frameOpen')
 function frameAt(event){
  if(styleMode==='palette')return
  const [W,H]=dimensions(ratio),r=preview.getBoundingClientRect()
  const boxes=boxesFor(imgs.map(im=>im.naturalWidth/im.naturalHeight),W,H,styleMode)
  if(event){
   const x=(event.clientX-r.left)*W/r.width,y=(event.clientY-r.top)*H/r.height
   const j=boxes.findIndex(([a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h)
   if(j<0)return
   active=j;rebuild()
  }
  const im=imgs[active]
  openFrame(im,boxes[active],ids[active],defaultFit(im,ids.length,W,H),refresh)
 }
 preview.onclick=frameAt
 open.onclick=()=>frameAt()

 function refresh(){
 chosen=ids.slice();update()
 if(overrides[2]===null)inputs[2].value=ids.map(num).join('  /  ')
 defaults[2]=ids.map(num).join('  /  ')
 paintGrid(canvas,ids,imgs);render()
 }
 function rebuild(){
 open.textContent="微调 "+num(ids[active])+" · 可点海报选图"
 $('toneBar').replaceChildren(...ids.map(id=>{const bar=document.createElement('i');bar.style.background=tones[id];return bar}))
 $('undoSort').disabled=initialOrder.every((id,i)=>ids[i]===id)
 $('toneSort').disabled=ids.length<2
 thumbs.replaceChildren(...ids.map((id,j)=>{
 const b=document.createElement('button')
 b.style.backgroundImage='url('+num(id)+'s.webp)';b.textContent=num(id)
 b.setAttribute('aria-label','选择第 '+(j+1)+' 张 '+names[id]);b.setAttribute('aria-pressed',j===active)
 b.onclick=()=>{active=j;rebuild()};return b
 }))
 $('earlier').disabled=active===0;$('later').disabled=active===ids.length-1
 $('reverse').disabled=ids.length===1
 }
 function move(by){
 const next=active+by;if(next<0||next>=ids.length)return
 for(const list of [ids,imgs])[list[active],list[next]]=[list[next],list[active]]
 active=next;rebuild();refresh()
 }
 $('earlier').onclick=()=>move(-1);$('later').onclick=()=>move(1)
 $('reverse').onclick=()=>{ids.reverse();imgs.reverse();active=ids.length-1-active;rebuild();refresh()}
 $('showStrip').checked=showStrip
 $('showStrip').onchange=e=>{showStrip=e.target.checked;refresh()}
 $('ratioChoice').onchange=e=>{ratio=e.target.value;refresh()}
 layoutChoice.onchange=e=>{styleMode=e.target.value;defaults[0]=styleMode==='palette'?'2026 in Colors':'My Selection';if(overrides[0]===null)inputs[0].value=defaults[0];refresh()}
 rebuild()

 let url,epoch=0
 const save=$('save'),note=$('note')
 const outputSize=()=>dimensions(ratio,Number($('resolution').value))
 function invalidate(){
 open.hidden=styleMode==="palette";preview.classList.toggle("editable",!open.hidden)
 epoch++;if(url)URL.revokeObjectURL(url);url=null
 save.removeAttribute('href');save.textContent='生成高清图';save.setAttribute('role','button');save.tabIndex=0
 $('result').src=canvas.toDataURL('image/jpeg',.96)
 const [w,h]=outputSize()
 note.textContent=w+' × '+h+' px · 分享链接包含文字和取景'
 }
 $('resolution').onchange=$('format').onchange=invalidate
 dialog.onclose=()=>{epoch++;if(url)URL.revokeObjectURL(url)}
 save.onkeydown=e=>{if(e.key==='Enter'&&!url){e.preventDefault();save.click()}}
 save.onclick=async e=>{
 if(url)return
 e.preventDefault()
 if(save.dataset.busy==='1')return
 save.dataset.busy='1';save.textContent='处理中…'
 const rev=epoch,output=document.createElement('canvas'),[W,H]=dimensions(ratio),[w,h]=outputSize(),factor=w/W
 const png=$('format').value==='PNG'
 try{
 output.width=w;output.height=h
 const c=output.getContext('2d')
 if(!c)throw Error()
 c.scale(factor,factor);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 c.fillStyle='#f7f4ee';c.fillRect(0,0,W,H)
 const boxes=boxesFor(imgs.map(im=>im.naturalWidth/im.naturalHeight),W,H,styleMode)
 for(let j=0;j<ids.length;j++){
 if(epoch!==rev)return
 note.textContent='正在绘制 '+(j+1)+' / '+ids.length
 const im=new Image()
 if(styleMode!=='palette'){
 im.src=hdSource(ids[j]);await im.decode()
 if(epoch!==rev)return
 }
 drawCell(c,im,j,ids,boxes,W,H)
 im.removeAttribute('src')
 }
 drawText(c)
 note.textContent='正在编码 '+w+' × '+output.height+' px'
 const blob=await new Promise(resolve=>output.toBlob(resolve,png?'image/png':'image/jpeg',.98))
 if(epoch!==rev)return
 if(!blob)throw Error()
 url=URL.createObjectURL(blob)
 save.href=url;save.download='tomatofish-2026-'+w+'x'+output.height+(png?'.png':'.jpg')
 $('result').src=url;save.textContent='保存高清图'
 note.textContent=w+' × '+output.height+' px · '+(blob.size/1048576).toFixed(1)+' MB · 可长按保存'
 }catch{
 if(epoch===rev){save.textContent='重新生成';note.textContent='高清图生成失败，请检查网络或切换至高清 JPG 后重试'}
 }finally{output.width=output.height=1;save.dataset.busy='0'}
 }
 let ctx
 function line(i,x,y,max,size,font,prefix=''){
 const text=inputs[i].value.trim();if(!text)return
 ctx.textAlign=i%2?'right':'left'
 ctx.font=prefix+size+'px '+font
 const fit=Math.min(size,Math.floor(size*max/Math.max(1,ctx.measureText(text).width)))
 ctx.font=prefix+Math.max(16,fit)+'px '+font
 ctx.fillText(text,x,y,max)
 }
 function drawText(context){
 ctx=context
 const [W,H]=dimensions(ratio),extra=W-1440
 ctx.fillStyle='#f7f4ee';ctx.fillRect(0,0,W,190);ctx.fillRect(0,H-144,W,144)
 ctx.fillStyle='#171717'
 line(0,50,132,inputs[1].value.trim()?854+extra:W-100,105,'Georgia,serif','italic ')
 line(1,W-50,119,inputs[0].value.trim()?450:W-100,32,'monospace','bold ')
 line(2,50,H-60,inputs[3].value.trim()?800+extra:W-100,32,'monospace')
 line(3,W-50,H-60,inputs[2].value.trim()?500:W-100,32,'monospace')
 }
 function render(){drawText(canvas.getContext('2d'));invalidate()}
 function sync(){inputs.forEach((input,i)=>input.value=overrides[i]??defaults[i]);render()}
 inputs.forEach((input,i)=>{input.oninput=()=>{overrides[i]=input.value===defaults[i]?null:input.value;render()}})
 panel.querySelector('button').onclick=()=>{overrides.fill(null);sync()}
 sync();dialog.showModal();dialog.scrollTop=0
}
async function poster(){
 const ids=chosen.slice();if(!ids.length||rendering)return
 const rev=++revision;rendering=true;$('make').disabled=true;$('make').textContent='生成中…'
 try{
 const imgs=await Promise.all(ids.map(async i=>{let im=new Image();im.src=num(i)+'.webp';await im.decode();return im}))
 if(rev!==revision||ids.join()!==chosen.join()||!selecting)return
 if(ids.length===1&&styleMode==='hero')styleMode='auto'
 const canvas=document.createElement('canvas');paintGrid(canvas,ids,imgs);editPoster(canvas,ids,imgs)
 }catch{message('图片未能载入，请重新生成')}
 finally{rendering=false;update()}
}
$('make').onclick=poster
function enter(){
 dive()
 $('entry').style.clipPath='circle(0 at 50% 50%)';setTimeout(()=>$('entry').hidden=true,reduce?0:810)
 if(!reduce)cards.forEach((el,i)=>el.animate([{opacity:0,transform:'translate(45vw,90vh) scale(.15) rotate(-15deg)'},{opacity:1,transform:el.style.transform}],{duration:720,delay:i*45,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'}))
}
$('fish').onclick=enter
layout('grid');update()
const incoming=[...new Set((params.get('pick')||'').split(',').filter(t=>/^\d{2}$/.test(t)&&Number(t)>0&&Number(t)<=names.length).map(t=>Number(t)-1))]
if(incoming.length){chosen=incoming;$('entry').hidden=true;choose(true);poster()}else if(params.has('enter')){$('entry').hidden=true;enter()}
