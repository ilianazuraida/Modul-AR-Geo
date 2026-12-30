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
