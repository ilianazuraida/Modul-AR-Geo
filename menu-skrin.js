// Only the three illustrated entry menus load this file.
(() => {
  const root = document.documentElement
  const page = root.dataset.page
  const small = matchMedia('(max-width:599px), (max-height:540px) and (max-width:1100px)')
  const handheld = /iPhone|iPod|iPad|Android|HarmonyOS|MatePad|HUAWEI/i.test(navigator.userAgent)
    || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
    || matchMedia('(pointer:coarse) and (hover:none)').matches
  const original = document.querySelector('main')
  const frame = document.createElement('div')
  frame.id = 'geoScreen'
  frame.setAttribute('role','main')
  frame.setAttribute('aria-label',original.getAttribute('aria-label') || document.title)
  const art = document.createElement('div')
  art.id = 'geoScene'
  frame.append(art)
  const links = Array.from(original.querySelectorAll('a'), source => {
    const a = document.createElement('a')
    a.href = source.getAttribute('href')
    a.setAttribute('aria-label',source.getAttribute('aria-label') || source.textContent)
    return a
  })
  const gallery = page === 'galeri-interaktif'
  const front = page === 'cover'
  const picture = gallery ? 'galeri-v40-art.webp' : 'makmal-ar-v39.png'
  // artwork size, inner safe bounds (left, top, right, bottom) and link rectangles in image pixels
  const tall = ['telefon.png',909,1730,[63,93,846,1638],[[72,1000,750,208],[72,1210,757,206],[67,1419,771,211]]]
  const medium = ['tablet.png',1086,1448,[205,97,881,1363],[[213,847,647,171],[214,1021,650,165],[211,1189,662,168]]]
  const wide = ['panorama.png',2098,749,[407,22,1691,702],[[415,528,393,166],[812,528,400,166],[1215,528,404,166]]]
  const padWide = ['tablet-lebar.png',1448,1086,[34,49,1414,980],[[40,780,442,187],[486,780,450,187],[940,780,456,187]]]
  const lab = [picture,1672,941,[20,7,1652,938],[[81,399,746,218],[828,399,777,218],[81,620,746,228],[828,620,777,228],[20,857,426,79]]]
  const hall = [picture,1672,941,[135,70,1540,837],[[151,253,755,458],[928,291,604,398],[617,738,439,102]]]
  function rect(node,x,y,w,h) {
    Object.assign(node.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})
  }
  function scene(spec,w,h,safe) {
    const [file,iw,ih,[left,top,right,bottom],boxes] = spec
    const [l,t,r,b] = safe
    const scale = Math.min(Math.max(w/iw,h/ih),(w-l-r)/(right-left),(h-t-b)/(bottom-top))
    const W=iw*scale,H=ih*scale
    const X=Math.max(l-left*scale,Math.min(w-r-right*scale,(w-W)/2))
    const Y=Math.max(t-top*scale,Math.min(h-b-bottom*scale,(h-H)/2))
    frame.className='scene'
    art.style.cssText=''
    rect(art,X,Y,W,H)
    art.style.backgroundImage='url('+file+')'
    // Only continue scenery beyond the artwork. Do not scale the buttons independently.
    const edges=[]
    function edge(x,y,width,height,pos,size,flip) {
      if(width<=0 || height<=0)return
      const e=document.createElement('i')
      rect(e,x,y,width,height)
      e.style.backgroundPosition=pos
      e.style.backgroundSize=size
      e.style.transform=flip
      edges.push(e)
    }
    const side=front?'550%':'2600%'
    edge(-X-1,0,X+2,H,'left center','max('+W+'px,'+side+') 100%','scaleX(-1)')
    edge(W-1,0,w-W-X+2,H,'right center','max('+W+'px,'+side+') 100%','scaleX(-1)')
    const ext=front?'2100%':'5600%'
    edge(0,-Y-1,W,Y+2,'center top','100% max('+H+'px,'+ext+')','scaleY(-1)')
    edge(0,H-1,W,h-Y-H+2,'center bottom','100% max('+H+'px,'+ext+')','scaleY(-1)')
    art.replaceChildren(...edges,...links)
    links.forEach((a,i)=>{
      const [x,y,bw,bh]=boxes[i]
      const height=Math.max(44,bh*scale)
      rect(a,x*scale,Math.min(y*scale+(bh*scale-height)/2,h-Y-b-height),bw*scale,height)
    })
  }
  function stack(w,h,safe) {
    frame.className=gallery?'stack hall':'stack lab'
    art.style.cssText=''
    const [l,t,r,b]=safe
    const row=w/h>=1.19
    frame.classList.toggle('row',row)
    // Keep the original cards at their natural aspect ratio, including on small screens.
    const room=h-t-b
    const space=w-l-r
    const size=row?Math.min(space*.475,(room-60)*(gallery?1.1:1.04)):Math.min(space*.96,(room-40)*(gallery?.53:.56))
    art.style.setProperty('--card',Math.max(Math.min(row ? 184 : 285,space*(row?.47:.94)),size)+'px')
    if(row) art.style.setProperty('--banner',Math.min(space,(room-60)*(gallery?.94:1.22))+'px')
    const title=document.createElement('div')
    title.className='illustration'
    links.forEach(a=>a.style.cssText='')
    art.replaceChildren(title,...links)
  }
  // Reflow only the approved laboratory artwork, using its original pixel coordinates.
  function laboratory(w,h,[l,t,r,b]) {
    const row=w>h
    const [file,iw,ih,sky,boxes]=row
      ? ['Makmal-Melintang.jpg',1962,802,301,[[131,302,843,191],[976,302,852,191],[131,496,843,197],[976,496,852,197],[711,706,520,87]]]
      : ['Makmal-Menegak.jpg',910,1729,503,[[28,503,855,262],[28,770,855,262],[28,1037,855,262],[28,1303,855,258],[190,1584,531,95]]]
    const width=w-l-r,height=h-t-b
    const src='url("'+file+'")'
    frame.className='laboratory'
    art.style.cssText=''
    rect(art,0,0,w,h)
    const banner=document.createElement('div')
    banner.className='geoBanner'
    art.replaceChildren(banner,...links)
    const exact=Math.abs(w/h-iw/ih)<.015 && !(l||t||r||b)
    art.className=''
    if(exact){
      art.style.backgroundImage=src
      links.forEach((link,i)=>{
        const [x,y,bw,bh]=boxes[i]
        link.replaceChildren()
        link.style.cssText=''
        const dh=Math.max(44,bh*h/ih)
        rect(link,x*w/iw,Math.min(h-dh,(y+bh/2)*h/ih-dh/2),bw*w/iw,dh)
      })
      return
    }
    const rows=row?2:4
    const margin=Math.max(5,Math.min(width*.025,height*.018))
    const gap=Math.max(3,Math.min(12,height*.012))
    const backH=Math.max(44,Math.min(width*.16,height*(row?.105:.064)))
    const available=height-backH-2*margin-rows*gap
    const ratio=row?4.32:3.28
    const cardW=Math.min((width-2*margin-(row?gap:0))/(row?2:1),ratio*available*(row?.59:.704)/rows)
    const cardH=cardW/ratio
    const heroH=available-rows*cardH
    const broad=row || w>heroH*1.84 && w/h>.58
    const skyHeight=broad?301:sky
    const heroScale=Math.min((heroH+(broad?0:Math.min(t,24)))/skyHeight,width/(broad?772:806))
    const heroW=heroScale*(broad?1962:iw)
    const heroTop=t+Math.min((heroH-skyHeight*heroScale)*.5,heroH-skyHeight*heroScale)
    rect(banner,(w-heroW)/2,heroTop,heroW,skyHeight*heroScale)
    banner.style.backgroundImage=broad?'url("Makmal-Melintang.jpg")':src
    art.className='meadow'
    if(heroW<w-.5)banner.classList.add('inset')
    if(heroTop>1)banner.classList.add('lower')
    art.style.setProperty('--horizon', (heroTop+skyHeight*heroScale)+'px')
    const backW=Math.min(width*.82,backH*5.75)
    links.forEach((link,i)=>{
      const [x,y,bw,bh]=boxes[i]
      const back=i===4
      const cw=back?backW:cardW
      const ch=back?backH:cardH
      const left=l+(width-cw)/2+(!back&&row?(i%2-.5)*(cw+gap):0)
      const top=back?h-b-margin-ch:t+heroH+margin+Math.floor(i/(row?2:1))*(cardH+gap)
      link.style.cssText=''
      rect(link,left,top,cw,ch)
      const patch=document.createElement('span')
      const s=Math.min(cw/bw,ch/bh)
      rect(patch,(cw-bw*s)/2,(ch-bh*s)/2,bw*s,bh*s)
      patch.style.backgroundImage=src
      patch.style.backgroundSize=iw*s+'px '+ih*s+'px'
      patch.style.backgroundPosition=-x*s+'px '+(-y*s)+'px'
      link.replaceChildren(patch)
    })
  }
  let last=''
  function layout() {
    // Some tablets report a desktop browser and a fine primary pointer.
    const tabletMenu = (front || page === 'makmal-ar') && (navigator.maxTouchPoints > 0 || matchMedia('(orientation:portrait)').matches)
    if(!handheld && !small.matches && !tabletMenu) {
      root.classList.remove('geoDevice')
      frame.remove()
      last=''
      return
    }
    root.classList.add('geoDevice')
    if(!frame.isConnected)document.body.prepend(frame)
    const w=frame.clientWidth,h=frame.clientHeight
    const st=getComputedStyle(frame)
    const safe=['Left','Top','Right','Bottom'].map(k=>parseFloat(st['padding'+k])||0)
    const key=[w,h,...safe].join(',')
    if(key===last||!w||!h)return
    last=key
    if(page==="makmal-ar")return laboratory(w,h,safe)
    if(!front && (w/h<1.65 || w/h>1.94 || h<450 || safe.some(v=>v>0)))stack(w,h,safe)
    else scene(front?(w/h<.59?tall:w/h<1.08?medium:w/h<1.65?padWide:wide):gallery?hall:lab,w,h,safe)
  }
  layout()
  addEventListener('resize',layout)
  addEventListener('pageshow',layout)
  if(window.visualViewport)visualViewport.addEventListener('resize',layout)
  if(window.ResizeObserver)new ResizeObserver(layout).observe(frame)
})()
