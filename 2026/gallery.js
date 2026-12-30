const palette=[["#283141","#3B5D85","#575D69","#69758C","#7B8796","#9B9DA3","#C1BDC1","#D7D2D3"],["#2A1F2A","#4D384B","#5B4753","#97666A","#9A7D83","#AE9BA0","#C4BFC9","#CBAEAF"],["#202222","#453D43","#605C5F","#807984","#916F6B","#A79FA0","#D5BBB3","#DCDAD6"],["#53362B","#5F5C66","#727489","#A15F5D","#B38084","#BE6564","#D3B8B8","#DAA19F"],["#2A2523","#53564E","#6F9C93","#887968","#A18B76","#A9A298","#D6C0AC","#E1DEDD"],["#3C2930","#6B535D","#8F6B72","#8F797F","#967985","#AD9CA1","#CBB3B3","#D8D6DB"],["#1F1D22","#4D3335","#5D5D64","#777A84","#8D6B65","#9E999F","#C4B7B8","#DAD5DA"],["#272127","#473846","#635661","#8C7078","#907392","#A89CA1","#CEB5B8","#E0D8D4"],["#2C2625","#493D38","#665A58","#847C83","#89766D","#9C8778","#A49BA0","#C1B6B4"],["#272423","#4F3D35","#605650","#906B57","#A28C76","#B0ABA4","#C5BDB4","#CCCED0"],["#232733","#5A5C67","#6E758E","#7A85A3","#908273","#9B9BA6","#BEBBBD","#E4E5E8"],["#3D2E2F","#BC433B","#CA3427","#CE897A","#D4625C","#DAA0A6","#DBB4BB","#F2E0E6"],["#201E1E","#3D3C40","#636161","#677888","#758998","#8D796F","#969597","#D2D1D3"],["#161617","#3C3E43","#555657","#797B83","#7F8188","#9D9FA3","#BDBDC1","#C9C9CA"]]
const $=s=>document.getElementById(s),num=i=>String(i+1).padStart(2,'0')
const names=['Blue Hour','Camellia','Porcelain','Bloom','Jade','Rose Garden','Silver Edge','Violet','Dorohedoro I','Dorohedoro II','Dorohedoro III','Dorohedoro IV','Two Sailors','Night Watch']
const tones=palette.map((p,i)=>p[[1,3,6,5,2,2,0,4,5,1,3,2,4,1][i]])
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
function layout(m){
 mode=m;const W=wall.clientWidth,H=wall.clientHeight,phone=W<700,g=phone?4:7
 const rows=m==='colors'?(phone?[7,7]:[14]):phone?[3,3,3,3,2]:[5,5,4]
 const sorted=m==='colors'?[6,13,9,8,2,5,1,3,11,7,10,0,12,4]:order
 let k=0
 rows.forEach((count,r)=>{
 let h=(H+g)/rows.length-g,w=(W+g)/count-g
 for(let c=0;c<count;c++){
 const i=sorted[k++],el=cards[i],loose=m==='scatter',sw=m==='colors'
 let x=c*(w+g),y=r*(h+g),ww=w,hh=h
 if(!phone&&r===2&&!sw){const widths=[.2,.2,.4,.2];ww=widths[c]*(W+g)-g;x=widths.slice(0,c).reduce((a,b)=>a+b,0)*(W+g)}
 if(loose){ww=Math.min(ww*1.04,h*.92);hh=h*.99;x+=(w-ww)/2+(Math.random()-.5)*w*.25;y+=(Math.random()-.5)*h*.23}
 Object.assign(el.style,{width:ww+'px',height:hh+'px',transform:'translate('+x+'px,'+y+'px) rotate('+(loose?Math.random()*20-10:0)+'deg)',touchAction:loose?'none':'manipulation',zIndex:'',border:loose?'4px solid #fff':'none'})
 el.classList.toggle('swatch',sw);el.lastChild.textContent=num(i)+(sw?'   '+tones[i]:'')
 }})
 for(let key of ['grid','scatter','colors'])$(key).classList.toggle('active',key===m)
}
for(let m of ['grid','scatter','colors'])$(m).onclick=()=>{layout(m);if(m!=='grid')message(m==='colors'?'点击色块查看对应作品':'拖动照片自由排列，轻点放大')}
$('mix').onclick=()=>{for(let j=13;j>0;j--){let k=Math.floor(Math.random()*(j+1));[order[k],order[j]]=[order[j],order[k]]}layout(mode==='colors'?'grid':mode)}
window.onresize=()=>layout(mode)
function update(){
 cards.forEach((el,i)=>{el.classList.toggle('chosen',chosen.includes(i));el.dataset.order=chosen.indexOf(i)+1})
 $('make').textContent='生成海报 · '+chosen.length+'/6';$('make').disabled=![3,6].includes(chosen.length)
 $('add').textContent=chosen.includes(current)?'已选 ✓':'+ 选片';$('pick').textContent='选片'+(chosen.length?' '+chosen.length:'')
}
function toggle(i){if(chosen.includes(i))chosen=chosen.filter(x=>x!==i);else if(chosen.length<6)chosen.push(i);else{if(detail.open){$('add').textContent='已满 6 张'}else message('最多选择 6 件作品');return}update()}
function choose(v){selecting=v;$('tools').hidden=v;$('chooser').hidden=!v;if(v){layout('grid');message('按顺序选择 3 或 6 件作品')}update()}
$('pick').onclick=()=>choose(true);$('cancel').onclick=()=>choose(false);$('clear').onclick=()=>{chosen=[];update()}
let scale=1,dx=0,dy=0,points=new Map(),start,dist
function zoom(s=1,x=0,y=0){scale=clamp(s,1,5);dx=clamp(x,-stage.clientWidth*(scale-1)/2,stage.clientWidth*(scale-1)/2);dy=clamp(y,-stage.clientHeight*(scale-1)/2,stage.clientHeight*(scale-1)/2);big.style.transform='translate('+dx+'px,'+dy+'px) scale('+scale+')'}
function show(i){
 current=(i+14)%14;i=current
 const entering=!detail.open;if(entering)detail.showModal()
 zoom();big.src=num(i)+'.webp';big.alt=names[i]
 if(!reduce){const a=cards[i].getBoundingClientRect(),b=stage.getBoundingClientRect()
 big.animate([entering?{transform:'translate('+(a.left+a.width/2-b.width/2)+'px,'+(a.top+a.height/2-b.height/2)+'px) scale('+a.height/b.height+')',opacity:.35}:{opacity:.2},{opacity:1,transform:'none'}],{duration:entering?420:260,easing:'ease-out'})}
 $('number').textContent=num(i)+' / 14';$('title').textContent=names[i]
 $('strip').replaceChildren(...[0,2,4,5,7].map(n=>{let b=document.createElement('button'),color=palette[i][n];b.style.background=color;b.title='相近色作品 '+color;b.setAttribute('aria-label',b.title);b.onclick=()=>{stop();const rgb=c=>c.slice(1).match(/../g).map(x=>parseInt(x,16)),diff=c=>rgb(c).reduce((s,x,j)=>s+(x-rgb(color)[j])**2,0);show(tones.map((c,j)=>j).filter(j=>j!==i).sort((a,b)=>diff(tones[a])-diff(tones[b]))[0])};return b}))
 update()
}
function stop(){clearInterval(timer);timer=null;$('pause').hidden=true;$('add').hidden=false}
function step(d){stop();show(current+d)}
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);$('add').onclick=()=>toggle(current)
$('close').onclick=()=>detail.close();detail.onclose=()=>{stop();points.clear()}
$('play').onclick=()=>{show(0);$('pause').hidden=false;$('add').hidden=true;timer=setInterval(()=>current===13?detail.close():show(current+1),3300)}
$('pause').onclick=stop
document.onkeydown=e=>{if(detail.open&&['ArrowLeft','ArrowRight'].includes(e.key))step(e.key==='ArrowLeft'?-1:1)}
stage.ondblclick=e=>{stop();scale>1?zoom():zoom(2.3,stage.clientWidth/2-e.clientX,stage.clientHeight/2-e.clientY)}
function distance(){let [a,b]=points.values();return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
stage.onpointerdown=e=>{stop();stage.setPointerCapture(e.pointerId);points.set(e.pointerId,e);start=[e.clientX,e.clientY,dx,dy];if(points.size===2){dist=distance()/scale;start=null}}
stage.onpointermove=e=>{if(!points.has(e.pointerId))return;points.set(e.pointerId,e);if(points.size===2&&dist)zoom(distance()/dist,dx,dy);else if(start&&scale>1)zoom(scale,start[2]+e.clientX-start[0],start[3]+e.clientY-start[1])}
stage.onpointerup=e=>{points.delete(e.pointerId);if(!start||scale>1)return;let x=e.clientX-start[0],y=e.clientY-start[1];start=null;if(Math.abs(x)>50&&Math.abs(x)>Math.abs(y))step(x<0?1:-1);else if(y>75)detail.close()}
stage.onpointercancel=()=>{start=null;points.clear()}
const fields=['heading','credit','caption','site']
const limits=[30,32,48,48]
const overrides=fields.map((key,i)=>params.has(key)?params.get(key).replace(/[\r\n\t]/g,' ').slice(0,limits[i]):null)
function shareUrl(){
 const q=new URLSearchParams()
 fields.forEach((key,i)=>{if(overrides[i]!==null)q.set(key,overrides[i])})
 return location.href.split(/[?#]/)[0]+'?pick='+chosen.map(num).join(',')+(q.size?'&'+q:'')
}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(shareUrl());$('note').textContent='选片和当前文字的链接已复制'}catch{$('note').textContent=shareUrl()}}
$('back').onclick=()=>$('poster').close()
function editPoster(canvas,ids){
 const defaults=['My Selection','TOMATOFISH / 2026',ids.map(num).join('  /  '),'fish.cyclox.cc/2026']
 const dialog=$('poster')
 if(!$('lettering')){
 const css=document.createElement('style')
 css.textContent=`
 #poster{padding-top:calc(40px + env(safe-area-inset-top));padding-bottom:calc(16px + env(safe-area-inset-bottom))}
 #poster #back{top:calc(3px + env(safe-area-inset-top));right:8px;height:36px;width:36px}
 #poster #result{max-height:62svh;margin:4px auto 12px}
 #poster:has(details[open]) #result{max-height:39svh}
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
 ;['页眉 · 标题','页眉 · 署名','页脚 · 作品编号','页脚 · 网址'].forEach((label,i)=>{
 const row=document.createElement('label'),input=document.createElement('input')
 row.textContent=label;input.maxLength=limits[i];input.autocomplete='off';input.placeholder='已隐藏';input.spellcheck=false
 row.append(input);panel.querySelector('.inputs').append(row)
 })
 }
 const panel=$('lettering'),inputs=[...panel.querySelectorAll('input')]
 panel.open=false
 const ctx=canvas.getContext('2d')
 function line(i,x,y,max,size,font,prefix=''){
 const text=inputs[i].value.trim();if(!text)return
 ctx.textAlign=i%2?'right':'left'
 ctx.font=prefix+size+'px '+font
 const fit=Math.min(size,Math.floor(size*max/Math.max(1,ctx.measureText(text).width)))
 ctx.font=prefix+Math.max(16,fit)+'px '+font
 ctx.fillText(text,x,y,max)
 }
 function render(){
 ctx.fillStyle='#f7f4ee';ctx.fillRect(0,0,1440,190);ctx.fillRect(0,1656,1440,144)
 ctx.fillStyle='#171717'
 line(0,50,132,inputs[1].value.trim()?854:1340,105,'Georgia,serif','italic ')
 line(1,1390,119,inputs[0].value.trim()?450:1340,32,'monospace','bold ')
 line(2,50,1740,inputs[3].value.trim()?800:1340,32,'monospace')
 line(3,1390,1740,inputs[2].value.trim()?500:1340,32,'monospace')
 $('result').src=$('save').href=canvas.toDataURL('image/jpeg',.94)
 $('note').textContent='长按图片可保存 · 分享链接包含当前文字'
 }
 function sync(){inputs.forEach((input,i)=>input.value=overrides[i]??defaults[i]);render()}
 inputs.forEach((input,i)=>{input.oninput=()=>{overrides[i]=input.value===defaults[i]?null:input.value;render()}})
 panel.querySelector('button').onclick=()=>{overrides.fill(null);sync()}
 sync();dialog.showModal();dialog.scrollTop=0
}
async function poster(){
 const ids=chosen.slice();if(![3,6].includes(ids.length))return
 try{
 const imgs=await Promise.all(ids.map(async i=>{let im=new Image();im.src=num(i)+'.webp';await im.decode();return im}))
 const canvas=document.createElement('canvas');canvas.width=1440;canvas.height=1800;const ctx=canvas.getContext('2d')
 ctx.fillStyle='#f7f4ee';ctx.fillRect(0,0,1440,1800)
 const boxes=ids.length===3?[[50,190,808,1420],[870,190,520,704],[870,906,520,704]]:ids.map((_,j)=>[50+j%3*450,190+Math.floor(j/3)*716,438,704])
 imgs.forEach((im,j)=>{let [x,y,w,h]=boxes[j],s=Math.max(w/im.width,h/im.height),sw=w/s,sh=h/s
 ctx.drawImage(im,(im.width-sw)*(ids[j]===12?.79:.5),(im.height-sh)*(ids[j]===13?.1:.23),sw,sh,x,y,w,h)
 ctx.fillStyle=tones[ids[j]];ctx.fillRect(50+j*1340/ids.length,1634,Math.ceil(1340/ids.length),20)})
 editPoster(canvas,ids)
 }catch{message('图片未能载入，请重新生成')}
}
$('make').onclick=poster
function enter(){
 $('entry').style.clipPath='circle(0 at 50% 50%)';setTimeout(()=>$('entry').hidden=true,reduce?0:810)
 if(!reduce)cards.forEach((el,i)=>el.animate([{opacity:0,transform:'translate(45vw,90vh) scale(.15) rotate(-15deg)'},{opacity:1,transform:el.style.transform}],{duration:720,delay:i*45,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'}))
}
$('fish').onclick=enter
layout('grid');update()
const incoming=[...new Set((params.get('pick')||'').split(',').filter(t=>/^(0[1-9]|1[0-4])$/.test(t)).map(t=>Number(t)-1))]
if([3,6].includes(incoming.length)){chosen=incoming;$('entry').hidden=true;choose(true);poster()}else if(params.has('enter')){$('entry').hidden=true;enter()}
