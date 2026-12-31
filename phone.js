(()=>{
 const root=document.documentElement, {page,mission}=document.currentScript.dataset
 const phone=matchMedia('(max-width: 599px), (max-height: 540px) and (max-width: 1100px)')
 root.dataset.page=page
 root.dataset.mission=mission
 const tall=matchMedia('(orientation:portrait) and (min-width:600px)')
 const android=/Android|HarmonyOS|HUAWEI|MatePad/i.test(navigator.userAgent)&&Math.min(screen.width,screen.height)>=600
 const ipad=(navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)>=600)||android||/iPad/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1
 if(page==='larian-rimba'&&(navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches||/Android|iPad|iPhone|HarmonyOS|HUAWEI/i.test(navigator.userAgent)))root.classList.add('geoIP')
 const menu=page==='cover'||page==='galeri-interaktif'||page==='makmal-ar'&&mission==='0'
 const set=()=>{
  const portrait=ipad&&tall.matches
  root.classList.toggle('portraitTab',portrait)
  root.classList.toggle('mobileGeo',portrait&&page!=='treasure-hunt'||phone.matches&&!ipad)
  root.classList.toggle('padGeo',ipad&&(!portrait||page==='treasure-hunt'))
 }
 set()
 addEventListener('resize',set)
 phone.addEventListener?phone.addEventListener('change',set):phone.addListener(set)
 addEventListener('DOMContentLoaded',()=>{
 const find=s=>document.querySelector(s)
 const active=()=>root.classList.contains('mobileGeo')
 if(page==='misi-ar-geo'){
  const grid=document.createElement('div')
  grid.className='missionChoices'
  find('main.frame').after(grid)
  for(const stop of document.querySelectorAll('.hotspot[data-stop]')){
   const key=document.createElement('button')
   key.className='btn'
   key.type='button'
   function reflect(){
    key.disabled=stop.disabled||stop.classList.contains('locked')
    key.textContent=stop.getAttribute('aria-label').replace(/^Buka /,'').replace(/ berkunci/i,'')+(key.disabled?' · Berkunci':'')
   }
   new MutationObserver(reflect).observe(stop,{attributes:true,attributeFilter:['disabled','aria-label','class']})
   reflect()
   key.onclick=()=>stop.click()
   grid.append(key)
  }
 }
 const work=find('.workscene')
 if(work){
  const panel=find('.workscene .livepanel'),menu=find('.workscene .menuoverlay')
  function reflow(){
   if(active()){if(panel)work.after(panel);if(menu)work.before(menu)}
   else{if(panel)work.append(panel);if(menu)work.prepend(menu)}
  }
  reflow();addEventListener('resize',reflow);phone.addEventListener?.('change',reflow)
 }
 const run=page==='larian-rimba',island=page==='treasure-hunt'
 const canva=['pemburu-prisma','penjaga-geometri'].includes(page)
 if(canva){
  const frame=find('#frame iframe'),link=find('.actions a'),direct=link.cloneNode(true)
  direct.className='geoDirect'
  const picture=document.createElement('img')
  picture.src=page==='pemburu-prisma'?'pemburu-prisma/thumbnail.webp':'penjaga/thumbnail-baharu.webp'
  picture.alt=frame.title
  direct.replaceChildren(picture)
  const caption=document.createElement('span')
  caption.textContent='Buka permainan ↗'
  direct.append(caption);frame.after(direct)
  if(ipad&&find('#frame+.note'))find('#frame+.note').textContent='Permainan dibuka di Canva. Sambungan internet diperlukan.'
  function external(){
   if(active()||ipad){frame.removeAttribute('src')}
   else if(!frame.hasAttribute('src'))frame.src=frame.dataset.canva
  }
  external();phone.addEventListener?.('change',external)
 }
 const touch=page==='sentuhan-ajaib-geometri'
 const ar=find('#camera iframe')||find('a-scene')
 const game=run||island||canva||touch||/^(detektif-|balloon-pop|hiro|ar-bonus|teroka-|jejak-|misi-jejak|kamera-ar|makmal-marker|jelajah-ar|model3d)/.test(page)
 if((!game&&!(ipad&&menu))||window.self!==window.top)return
 const btn=document.createElement('button')
 btn.type='button';btn.className='geoFull'
 const fs=()=>document.fullscreenElement||document.webkitFullscreenElement
 function label(){
 const text=fs()?'Keluar Skrin Penuh':root.classList.contains('geoMax')?'Kembali':(document.fullscreenEnabled||document.webkitFullscreenEnabled)?'Skrin Penuh':'Paparan Maksimum'
 btn.textContent=text;btn.title=text;btn.setAttribute('aria-label',text)
 }
 function fit(){
  const max=root.classList.toggle('geoMax')
  label()
  const target=run?find('#stage'):touch?find('#app'):island?find('#world'):find('#camera:not([hidden]) iframe')||find('canvas')||find('main')
  if(max&&target)target.scrollIntoView({block:'center'})
  if(!max)window.scrollTo(0,0)
  window.dispatchEvent(new Event('resize'))
 }
 async function toggle(e){
 if(!active()&&!ipad)return
 e.preventDefault();e.stopImmediatePropagation()
 if(fs())return (document.exitFullscreen||document.webkitExitFullscreen).call(document)
 if(root.classList.contains('geoMax'))return fit()
 try{await (root.requestFullscreen||root.webkitRequestFullscreen).call(root)}catch{fit()}
 }
 const existing=(canva||touch)&&find('#full')
 if(existing){existing.addEventListener('click',toggle,true);const original=existing.textContent;const sync=()=>{set();label();existing.textContent=(ipad||active())?btn.textContent:original};addEventListener('resize',sync);document.addEventListener('fullscreenchange',sync);document.addEventListener('webkitfullscreenchange',sync);sync()}
 else{
 btn.addEventListener('click',toggle);label()
 document.addEventListener('fullscreenchange',label);document.addEventListener('webkitfullscreenchange',label)
 const parent=page==='detektif-cabaran-5'?find('header'):run?find('#menu .kn'):island?find('nav'):find('.head')||find('main')||document.body
 if(ipad&&menu){btn.classList.add('padMenu');document.body.append(btn)}
 else if(run||island||parent.matches('.head,header'))parent.append(btn)
 else if(find('a-scene')||!find('main')||page==='balloon-pop'){btn.classList.add('geoFloat');document.body.append(btn)}
 else parent.prepend(btn)
 }
 if(run||island||canva||page==='balloon-pop'){
 const tip=document.createElement('aside');tip.className='geoTip'
 tip.innerHTML='<span>Pusingkan telefon untuk pengalaman bermain yang lebih baik.</span><button type="button">Teruskan</button>'
 tip.querySelector('button').onclick=()=>tip.remove()
 document.body.append(tip)
 if(ipad||!matchMedia('(orientation: portrait)').matches||!phone.matches)tip.remove()
 else matchMedia('(orientation: landscape)').addEventListener?.('change',()=>tip.remove(),{once:true})
 }
 })
})()

;(()=>{
 const script=document.currentScript
 if(script.dataset.page!=='misi-ar-geo')return
 const touchMap=navigator.maxTouchPoints>0 || /Android|iPad|iPhone|HarmonyOS|HUAWEI|MatePad/i.test(navigator.userAgent)
 const panorama=new URL('peta-panorama.png',script.src).href
 const bg=new URL('peta-menegak.png',script.src).href
 window.addEventListener('DOMContentLoaded',()=>{
 const el=id=>document.getElementById(id), grid=document.querySelector('.missionChoices')
 if(!grid||grid.children.length!==6)return
 const style=document.createElement('style')
 style.textContent=`
 #riverMap{display:none}
 @media (orientation:portrait), ${touchMap?'all':'(any-pointer:coarse)'}{
 html[data-page=misi-ar-geo] body{padding:0!important;gap:0!important;margin:0!important}
 html[data-page=misi-ar-geo] body>:is(header,main.frame,.controls,.status,.missionChoices){display:none!important}

 #riverMap{display:block;position:fixed;inset:0;overflow:hidden;background:linear-gradient(#fff3d7,#b9df9b 45%,#83bc74);height:100vh;height:100dvh;isolation:isolate;color:#23442b}
 #riverMap *{box-sizing:border-box}
 #riverMap .inner{position:absolute;inset:max(6px,env(safe-area-inset-top)) max(6px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(6px,env(safe-area-inset-left))}
 #riverMap :is(a,button,h1){font:400 clamp(16px,4.6vw,32px)/1.04 GeoTitle,sans-serif;margin:0;text-decoration:none;color:#28462e;display:grid;place-items:center;padding:0;background:linear-gradient(#fffae8,#ffe3ad);border:2px solid #945223;border-radius:24px;box-shadow:inset 0 0 0 2px #fff4ce,0 3px 0 #673318,0 5px 8px #47271c55;min-height:44px;cursor:pointer;touch-action:manipulation}
 #riverMap .bar{display:flex;justify-content:space-between;align-items:center;padding:1%}
 #riverMap .bar :is(a,button){width:clamp(44px,10vw,70px);aspect-ratio:1;border-radius:50%;font-size:clamp(25px,6vw,42px)}
 #riverMap .pop{position:absolute;right:2%;top:11%;z-index:3;background:#fff9e9;border:3px solid #9c612b;border-radius:18px;padding:14px;box-shadow:0 6px 24px #49331366;max-width:96%;font:400 19px GeoTitle,sans-serif;overflow-wrap:anywhere}
 #riverMap .pop button{width:100%;font-size:18px;padding:6px 14px;margin-top:10px}

 #riverMap [hidden]{display:none!important}
 #riverMap .inner{inset:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);display:flex;flex-direction:column}
 #riverMap .bar{padding:5px 8px 8px;gap:4px}
 #riverMap .guide{font:700 clamp(17px,4.7vw,28px)/1.05 GeoText,Gaegu,sans-serif;text-align:center}
 #riverMap .area{position:relative;flex:1;overflow:hidden}
 #riverMap .sheet{box-shadow:0 0 0 3px #72442a,0 0 0 6px #ecbc73,0 0 18px #41221180}
 #riverMap .area{background:repeating-linear-gradient(95deg,#59351815 0 2px,transparent 3px 11px),repeating-linear-gradient(90deg,#a85f30,#ce8c4a 18px,#e6ab62 41px,#7f4527 44px)}
 #riverMap .inner{background:radial-gradient(circle,#f9e29822 1px,transparent 2px) 0 0/14px 14px,linear-gradient(140deg,#124738,#397942 50%,#134338)}
 #riverMap .guide{color:#fff7d9;text-shadow:0 1px 2px #163b22;font-size:clamp(20px,5vw,30px)}
 @media(orientation:portrait){
 #riverMap .area{flex:none;height:min(150vw,calc(100% - clamp(44px,10vw,70px) - 14px))}
 #riverMap .bar{margin:auto 0}
 }
 #riverMap .go{display:none}
 @media(orientation:portrait) and (max-aspect-ratio: 5/9){
 #riverMap .area{height:min(150vw,calc(100% - 137px))}
 #riverMap .go{display:block;margin:auto;padding:10px 20px;font-size:clamp(18px,5vw,26px)}
 }

 #riverMap .sheet{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:center/100% 100% no-repeat}
 #riverMap button[data-n]{position:absolute;background:none;border:0;box-shadow:none;border-radius:12%;transform:translate(-50%,-50%);opacity:1}
 #riverMap button[data-n]:disabled{cursor:default}
 #riverMap button[data-n]:is(:disabled,.here)::after{content:"🔒";position:absolute;top:0;right:0;font-size:clamp(14px,2.7vmin,25px);padding:3px;border-radius:50%;background:#fff4d9;border:2px solid #865129}
 #riverMap button[data-n].here:enabled::after{content:"➜";color:white;background:#095c36;border-color:#ffea8f}
 #riverMap button[data-n]:enabled:is(:active,:focus-visible){outline:4px solid #ffba19;background:#ffe38033}
 #riverMap .pop{top:4px;max-height:96%;overflow:auto}
 @media(orientation:landscape){

 #riverMap .inner{inset:0;background:none}
 #riverMap .area{background:#83c981}
 #riverMap .sheet{box-shadow:none;transform:none}
 #riverMap .sheet .bank{position:absolute;left:0;top:99.9%;width:100%;height:var(--bank);background-image:inherit;background-size:100% max(1000%,var(--depth));background-position:center bottom;transform:scaleY(-1);pointer-events:none}
 #riverMap .bar{position:absolute;inset:max(4px,env(safe-area-inset-top)) max(5px,env(safe-area-inset-right)) auto max(5px,env(safe-area-inset-left));padding:0;pointer-events:none;z-index:2}
 #riverMap .bar :is(a,button){pointer-events:auto;width:clamp(44px,7vh,62px);font-size:28px;border-radius:50%}
 #riverMap .guide{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
 #riverMap .pop{--safe-bottom:env(safe-area-inset-bottom,0px);right:max(6px,env(safe-area-inset-right));top:max(4px,env(safe-area-inset-top));max-height:calc(100% - 10px - env(safe-area-inset-bottom))}
 #riverMap .sheet:before,#riverMap .sheet:after{content:"";position:absolute;top:0;height:100%;width:var(--extra);background-image:inherit;background-size:max(2000%,var(--scene)) 100%;transform:scaleX(-1);pointer-events:none}
 #riverMap .sheet:before{right:99.95%;background-position:left center}
 #riverMap .sheet:after{left:99.95%;background-position:right center}
 #riverMap button[data-n]:after{font-size:clamp(12px,2vmin,20px)!important;padding:2px!important}
 @media(max-height:540px){
 #arGeoMenuOverlay .arGeoSheet{display:grid!important;grid-template-columns:37% 1fr;gap:6px 12px;align-content:start;padding:8px!important;align-items:center}
 #arGeoMenuOverlay .arGeoMenuHead{grid-column:1/-1;flex-wrap:nowrap;gap:5px}
 #arGeoMenuTitle{font-size:clamp(17px,3vw,24px)!important}
 #arGeoMenuOverlay #missionMenuBanner{grid-column:1;grid-row:2;width:100%!important;max-height:26vh;object-fit:contain;margin:0!important}
 #arGeoMenuOverlay .arGeoSheet>p,#arGeoMenuOverlay .arGeoBar{grid-column:1;margin:0;font:700 16px/1.05 GeoText,sans-serif!important}
 #arGeoMenuOverlay #arGeoTiles{grid-column:2;grid-row:2/7;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin:0;gap:5px;align-self:start}
 #arGeoMenuOverlay #arGeoTiles .arGeoTile{min-height:60px;padding:6px;gap:2px;line-height:1.05}
 #arGeoMenuOverlay #arGeoTiles .arGeoTile strong{font-size:17px}
 #arGeoMenuOverlay #arGeoTiles .arGeoTile small{font-size:16px}
 @media(min-height:335px){
 #arGeoMenuOverlay #arGeoTiles{grid-template-columns:1fr;align-self:stretch;grid-auto-rows:minmax(62px,1fr)}
 #arGeoMenuOverlay #arGeoTiles .arGeoTile{padding:6px 12px}
 #arGeoMenuOverlay #arGeoTiles .arGeoTile strong{font-size:19px}
 }
 #arGeoMenuOverlay #arGeoClaim{grid-column:1/-1}
 }
 }
 }
 `
 document.head.append(style)
 const map=document.createElement('div')
 map.id='riverMap'
 map.innerHTML=`<div class="inner"><div class="bar"><a aria-label="Halaman Utama" href="../index.html">←</a><div class="guide" role="status"></div><button aria-label="Menu pemain" aria-expanded="false">☰</button></div>

 <div class="area"><div class="sheet" role="group" aria-label="Peta Pengembaraan AR-Geo"></div></div>
  <button class="go"></button><div class="pop" hidden><div></div><button>Tukar Pemain</button><button>Padam kemajuan</button><button>Tutup</button></div></div>`
 document.body.append(map)
 const q=s=>map.querySelector(s), pop=q('.pop'), toggle=q('.bar button'), guide=q('.guide'), sheet=q('.sheet')
 function menu(on){pop.hidden=!on;toggle.setAttribute('aria-expanded',on);q('.pop div').textContent=el('arGeoGreeting').textContent}
 toggle.onclick=()=>menu(pop.hidden)
 const [change,reset,close]=pop.querySelectorAll('button')
 change.onclick=()=>{menu(false);el('arGeoSwitchProfile')?.click()}
 reset.onclick=()=>{if(confirm('Padam kemajuan pemain ini dan mula semula?')){menu(false);el('reset').click()}}
 close.onclick=()=>menu(false)
 map.addEventListener('click',e=>{if(!pop.hidden&&!pop.contains(e.target)&&e.target!==toggle)menu(false)})
 const names=['Peneroka Bentuk','Detektif Prisma','Penyiasat Prisma','Pereka Poligon','Pakar Simetri','Penakluk Geometri']

 const area=q('.area'), wide=matchMedia('(orientation:landscape)')
 const portrait=[[27,38.5],[73,38.5],[73,60],[27,60],[27,83],[73,83]]
 const buttons=names.map((name,i)=>{
   const key=document.createElement('button'), n=i+1
   key.dataset.n=n
   key.setAttribute('aria-label','Misi '+n+' '+name)
   key.onclick=()=>{if(pop.hidden)grid.children[i].click();else menu(false)}
   sheet.append(key)
   return key
 })

 // Board centres in the two illustrations, in mission order.
 const bank=document.createElement('div')
 bank.className='bank'
 sheet.append(bank)
 const boards=[[604,345],[925,345],[1261,345],[1264,600],[932,600],[590,600]]
 function layout(){
   const landscape=wide.matches
   const width=area.clientWidth,height=area.clientHeight
   if(!width||!height)return
   const bar=getComputedStyle(q('.bar'))
   const inset=Math.max(0,parseFloat(bar.left)||0,parseFloat(bar.right)||0)
   const bottom=parseFloat(getComputedStyle(q('.pop')).getPropertyValue('--safe-bottom'))||0
   // Preserve all landmarks between y=236 and y=714, including the trophy.
   const scale=Math.min(width/1536,(height-bottom)/490,(width-2*inset)/1350,inset>15?(width-2*inset-92)/1290:Infinity)
   const w=landscape?1536*scale:Math.min(width,height*2/3)
   const h=landscape?1024*scale:w*1.5
   const y=Math.min(0,Math.max(height-h,(height-bottom)/2-475*scale))
   Object.assign(sheet.style,{width:w+'px',height:h+'px',left:landscape?(width-w)/2+'px':'',top:landscape?y+'px':'',backgroundImage:'url("'+(landscape?panorama:bg)+'")'})
   sheet.style.setProperty('--extra',Math.max(0,(width-w)/2+1)+'px')
   sheet.style.setProperty('--scene',w+'px')
   sheet.style.setProperty('--bank',Math.max(0,height-h+1)+'px')
   sheet.style.setProperty('--depth',h+'px')
   buttons.forEach((b,i)=>{
     const [cx,cy]=landscape?boards[i]:portrait[i]
     Object.assign(b.style,landscape?{left:cx*scale+'px',top:cy*scale+'px',width:272*scale+'px',height:204*scale+'px'}:{left:cx+'%',top:cy+'%',width:'38%',height:'19%'})
   })
 }
 function update(){
   const moving=el('traveler').classList.contains('walk')
   const next=Array.from(grid.children).filter(b=>!b.disabled).length
   buttons.forEach((b,i)=>{b.disabled=grid.children[i].disabled;b.classList.toggle('here',i+1===next)})
   const go=q('.go')
   go.disabled=moving||!next
   go.textContent=next?'Misi '+next+' · '+names[next-1]+' →':'Pilih misi'
   go.onclick=()=>buttons[next-1]?.click()
   guide.textContent=moving?'Dalam perjalanan…':next?'Tekan Misi '+next:'Pilih misi'
 }
 new MutationObserver(update).observe(grid,{subtree:true,childList:true,attributes:true})
 new MutationObserver(update).observe(el('traveler'),{attributes:true,attributeFilter:['class']})
 window.addEventListener('resize',layout)
 if(window.ResizeObserver){const observer=new ResizeObserver(layout);observer.observe(area);observer.observe(q('.bar'))}
 layout()
 update()
 })
})()
