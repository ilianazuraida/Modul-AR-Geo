'use strict';
/* ================= Konfigurasi ================= */
const H=540,GROUND=470,HUB_URL='../dunia-permainan.html';
function viewWidth(){const box=document.querySelector('#game');return Math.round(H*Math.min(4,Math.max(1.25,box.clientWidth/Math.max(1,box.clientHeight))))}
let W=viewWidth();
const DPR=window.devicePixelRatio||1,COARSE=matchMedia('(pointer:coarse)').matches;
const S=Math.min(COARSE?2:2.5,Math.max(1,Math.round(Math.min(window.innerWidth,window.innerHeight*16/9)*DPR/W*2)/2));
let OFFX=W*(S-1)/2,OFFY=H*(S-1)/2;   // HUB_URL: alamat Dunia Permainan (kosong = kembali ke menu)
const CH={tegar:{w:226,h:162,nama:'Peneroka Lelaki'},puteri:{w:213,h:161,nama:'Peneroka Perempuan'},comel:{w:247,h:146}};

/* ===== Sprite resolusi tinggi: dipotong daripada helaian asal (4344px) semasa dimuat ===== */
const HI_SRC={tegar:'img/peneroka1.png',puteri:'img/peneroka0.png'},HI_EL={tegar:'hdT',puteri:'hdP'};let HI_LOG=[];
const HI_BOX={"tegar": {"idle": [[0.1269, 0.01639, 0.18397, 0.30055], [0.21615, 0.01639, 0.27322, 0.30055], [0.30601, 0.01639, 0.36308, 0.30055], [0.39526, 0.01639, 0.45234, 0.29872]], "wave": [[0.62659, 0.01639, 0.68731, 0.29872], [0.71888, 0.01639, 0.78081, 0.28597], [0.8136, 0.01639, 0.87492, 0.28597], [0.90589, 0.02186, 0.97328, 0.29872]], "run": [[0.14268, 0.34973, 0.20401, 0.61749], [0.24408, 0.34973, 0.30783, 0.6102], [0.34791, 0.34973, 0.41287, 0.58834], [0.45537, 0.34973, 0.51852, 0.60291], [0.55677, 0.34973, 0.62356, 0.61384], [0.66667, 0.34973, 0.72799, 0.61384], [0.77474, 0.34973, 0.83485, 0.61384], [0.87735, 0.34973, 0.93928, 0.61566]], "jump": [[0.13236, 0.71949, 0.20097, 0.96539], [0.22587, 0.68852, 0.29205, 0.96175], [0.31451, 0.65392, 0.37583, 0.90893], [0.39891, 0.65392, 0.45902, 0.92896]], "land": [[0.64359, 0.6867, 0.70553, 0.96721], [0.73649, 0.69581, 0.80024, 0.96539], [0.83182, 0.6867, 0.89496, 0.96721]]}, "puteri": {"idle": [[0.12143, 0.01639, 0.18276, 0.29872], [0.21251, 0.01639, 0.27322, 0.29872], [0.30176, 0.01639, 0.36308, 0.29872], [0.39101, 0.01639, 0.45234, 0.29872]], "wave": [[0.62113, 0.01457, 0.68731, 0.2969], [0.71342, 0.01275, 0.78203, 0.2714], [0.80996, 0.01275, 0.87675, 0.2714], [0.90407, 0.02368, 0.97511, 0.29872]], "run": [[0.13783, 0.34973, 0.20219, 0.61749], [0.24165, 0.34973, 0.30662, 0.60838], [0.34669, 0.34973, 0.41226, 0.5847], [0.45477, 0.34973, 0.51791, 0.6102], [0.55616, 0.34973, 0.62356, 0.61384], [0.66424, 0.34973, 0.72738, 0.61384], [0.77049, 0.34973, 0.83303, 0.61566], [0.87553, 0.34973, 0.93868, 0.61384]], "jump": [[0.12933, 0.71038, 0.1949, 0.96721], [0.22404, 0.6867, 0.2878, 0.95811], [0.30783, 0.65574, 0.37462, 0.91257], [0.39587, 0.65574, 0.45841, 0.9326]], "land": [[0.63874, 0.68852, 0.7031, 0.96721], [0.73345, 0.69217, 0.79781, 0.96539], [0.82999, 0.6867, 0.89314, 0.96721]]}};
const HI={};
function hiLoad(src){return new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=()=>no(new Error('img '+String(src).slice(0,40)));im.src=src;});}
function hiSheet(k){const el=document.getElementById(HI_EL[k]);return new Promise((ok,no)=>{const done=()=>{if(el.naturalWidth>1500)ok(el);else no(new Error('kecil '+el.naturalWidth));};if(el.complete)done();else{el.onload=done;el.onerror=()=>no(new Error('tak jumpa'));}});}
function hiFrame(img,b){
  const iw=img.width,ih=img.height,pad=Math.round(iw/549*1.5);
  const x0=Math.max(0,Math.floor(b[0]*iw)-pad),y0=Math.max(0,Math.floor(b[1]*ih)-pad),x1=Math.min(iw,Math.ceil(b[2]*iw)+pad),y1=Math.min(ih,Math.ceil(b[3]*ih)+pad);
  const w=x1-x0,h=y1-y0,c=document.createElement('canvas');c.width=w;c.height=h;const cx=c.getContext('2d',{willReadFrequently:true});cx.drawImage(img,x0,y0,w,h,0,0,w,h);
  const id=cx.getImageData(0,0,w,h),d=id.data,N=w*h,bg=new Uint8Array(N),st=[];
  const near=i=>{const r=d[i*4],g=d[i*4+1],b=d[i*4+2],mn=Math.min(r,g,b);return mn>=222&&Math.max(r,g,b)-mn<34;};
  const push=i=>{if(!bg[i]&&near(i)){bg[i]=1;st.push(i);}};
  for(let x=0;x<w;x++){push(x);push((h-1)*w+x);}for(let y=0;y<h;y++){push(y*w);push(y*w+w-1);}
  while(st.length){const i=st.pop(),x=i%w;if(x>0)push(i-1);if(x<w-1)push(i+1);if(i>=w)push(i-w);if(i<N-w)push(i+w);}
  // komponen terbesar sahaja (buang tulisan dan garisan panel)
  const lab=new Int32Array(N),areas=[0];let n=0;
  for(let s=0;s<N;s++){if(bg[s]||lab[s])continue;n++;let a=0;lab[s]=n;st.push(s);
    while(st.length){const i=st.pop();a++;const x=i%w,y=(i/w)|0;
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=w||yy>=h)continue;const j=yy*w+xx;if(!bg[j]&&!lab[j]){lab[j]=n;st.push(j);}}}
    areas.push(a);}
  let big=0;for(let i=1;i<=n;i++)if(areas[i]>big)big=areas[i];
  let minX=w,minY=h,maxX=0,maxY=0;
  for(let i=0;i<N;i++){const keep=!bg[i]&&lab[i]&&areas[lab[i]]>=big*.04;
    if(keep){const x=i%w,y=(i/w)|0;if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y;
      let edge=false;if(x>0&&bg[i-1])edge=true;else if(x<w-1&&bg[i+1])edge=true;else if(y>0&&bg[i-w])edge=true;else if(y<h-1&&bg[i+w])edge=true;
      d[i*4+3]=edge?190:255;}else d[i*4+3]=0;}
  cx.putImageData(id,0,0);
  return {c,x:minX,y:minY,w:maxX-minX+1,h:maxY-minY+1};
}
async function hiBuild(k){
  let img;try{img=await hiSheet(k);}catch(e1){HI_LOG.push(k+': '+e1.message);img=await hiLoad(HI_SRC[k]);if(img.width<1500)throw new Error('kecil '+img.width);}HI_LOG.push(k+': HD '+img.width+'px');const frames={};let mw=0,mh=0;
  for(const a in HI_BOX[k]){frames[a]=HI_BOX[k][a].map(b=>hiFrame(img,b));frames[a].forEach(f=>{mw=Math.max(mw,f.w);mh=Math.max(mh,f.h);});}
  const sc=300/mh,W=Math.ceil(mw*sc)+8,H=Math.ceil(mh*sc)+6,out={};
  for(const a in frames){const fr=frames[a],cv=document.createElement('canvas');cv.width=W*fr.length;cv.height=H;const cx=cv.getContext('2d');cx.imageSmoothingQuality='high';
    fr.forEach((f,i)=>{const dw=f.w*sc,dh=f.h*sc;cx.drawImage(f.c,f.x,f.y,f.w,f.h,i*W+(W-dw)/2,H-dh-3,dw,dh);});
    out[a]=await hiLoad(cv.toDataURL('image/png'));}
  return {W,H,imgs:out};
}
const HIREADY=Promise.race([
  (async()=>{try{for(const k of Object.keys(HI_SRC)){HI[k]=await hiBuild(k);}}catch(e){HI_LOG.push('GAGAL '+e.message);console.warn('Sprite HD tidak dimuat, guna versi biasa',e);for(const k in HI)if(!HI[k]||!HI[k].imgs)delete HI[k];}})(),
  new Promise(r=>setTimeout(r,9000))]);
const ANIMS={idle:[4,6],run:[8,13],jump:[4,8],land:[3,9],wave:[4,7]};
const THEME=[{far:'far0',mid:'mid0',ground:'g'},{far:'far1',mid:'mid1',ground:'g'},{far:'far2',mid:'mid2',ground:'s'}];
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem('pp_'+k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem('pp_'+k,JSON.stringify(v));}catch(e){}}};
const G={name:store.get('name',''),char:store.get('char','tegar'),muted:store.get('muted',false),level:0,prof:null};
const R={}; // keadaan larian peringkat semasa
const T={left:false,right:false,jump:false};
let scene=null,game=null,quizOpen=false;
const nm=()=>G.name||'Peneroka';
function loadProfile(){ G.prof=store.get('prof_'+G.name.toLowerCase(),null)||{unlocked:1,stars:{},best:0,badges:{}}; }
function saveProfile(){ store.set('prof_'+G.name.toLowerCase(),G.prof); }
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};

/* ================= Bunyi (Web Audio) ================= */

const Music=(()=>{
 const T=[ // [semitone shift, bpm, melody, bass] ; melody/bass: 4 bars x 8 eighth-steps (midi, 0=rest)
  [0,128],[0,150],[5,138],[-2,160]];
 const MEL=[72,0,76,79,0,76,72,0, 74,0,77,81,0,77,74,0, 76,0,79,83,0,79,76,74, 72,0,0,67,69,71,72,0];
 const BAS=[48,0,55,0,48,0,55,0, 50,0,57,0,50,0,57,0, 52,0,59,0,52,0,59,0, 43,0,50,0,43,0,55,0];
 const hz=m=>440*Math.pow(2,(m-69)/12);
 let ac=null,mg=null,timer=null,step=0,next=0,track=0,want=-1;
 function init(a){if(ac===a)return;ac=a;mg=a.createGain();mg.gain.value=1;mg.connect(a.destination);}
 function note(m,t,d,type,v){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=hz(m);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(mg);o.start(t);o.stop(t+d+.02);}
 function tick(){
  if(!ac||G.muted||document.hidden||ac.state!=='running'){next=0;return;}
  let duck=1;try{if(quizOpen)duck=.35;}catch(e){}
  mg.gain.setTargetAtTime(duck*(want===0?.75:1),ac.currentTime,.2);
  const [sh,bpm]=T[track],sd=60/bpm/2;
  if(!next||next<ac.currentTime-.3)next=ac.currentTime+.05;
  while(next<ac.currentTime+.25){
   const i=step%32,m=MEL[i],b=BAS[i];
   if(m)note(m+sh,next,sd*1.7,'square',.085);
   if(b)note(b+sh,next,sd*1.9,'triangle',.22);
   if(i%2===0)note(i%4===0?36:96,next,.05,'square',.02);
   if(i%8===4&&want!==0)note(MEL[(i+3)%32]?MEL[(i+3)%32]+sh+12:84+sh,next+sd*.5,sd*.6,'square',.035);
   step++;next+=sd;
  }
 }
 return{play(k){want=k;track=k;step=0;next=0;if(!timer)timer=setInterval(tick,60);},attach(a){init(a);},stop(){clearInterval(timer);timer=null;},sync(){next=0;}};
})();
const Snd=(()=>{let ac=null;
  function ctx(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();Music.attach(ac);}catch(e){}return ac;}
  function tone(f,d,type='sine',v=.12,s=0){if(G.muted)return;const a=ctx();if(!a)return;const t=a.currentTime+s,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d);}
  return{unlock:ctx,music:k=>Music.play(k),sync:()=>Music.sync(),jump(){tone(420,.14,'triangle');tone(640,.12,'triangle',.1,.06);},collect(){tone(660,.1);tone(880,.1,'sine',.1,.08);tone(1100,.16,'sine',.1,.16);},
   bump(){tone(180,.12,'square',.08);tone(120,.12,'square',.08,.05);},bad(){tone(220,.2,'square',.06);tone(160,.25,'square',.06,.1);},hurt(){tone(200,.3,'sawtooth',.07);},
   stomp(){tone(300,.08,'triangle',.12);tone(500,.12,'triangle',.1,.06);},shield(){[400,600,800].forEach((f,i)=>tone(f,.15,'sine',.1,i*.07));},
   win(){[523,659,784,1046].forEach((f,i)=>tone(f,.22,'triangle',.12,i*.12));},click(){tone(500,.06,'triangle',.08);},flag(){[440,554,659].forEach((f,i)=>tone(f,.18,'triangle',.1,i*.1));}};
})();
const speak=()=>{};
let comelTimer=null;
function say(text,ms=4200){$('comelText').textContent=text;$('comel').classList.remove('hidden');clearTimeout(comelTimer);comelTimer=setTimeout(()=>$('comel').classList.add('hidden'),ms);speak(text);}

/* ================= Tekstur janaan kecil ================= */
function mk(sc,key,w,h,fn,hi){if(sc.textures.exists(key))return;const k=hi?S:1;const t=sc.textures.createCanvas(key,Math.round(w*k),Math.round(h*k));const c=t.getContext();if(hi){c.scale(k,k);c.imageSmoothingQuality='high';}fn(c,w,h);t.refresh();}
function makeTextures(sc){
  mk(sc,'spark',12,12,c=>{c.fillStyle='#fff6b0';c.beginPath();c.arc(6,6,5,0,7);c.fill();});
  mk(sc,'bubble',120,120,c=>{c.strokeStyle='rgba(120,200,255,.95)';c.lineWidth=5;c.fillStyle='rgba(170,225,255,.28)';c.beginPath();c.arc(60,60,54,0,7);c.fill();c.stroke();});
  mk(sc,'zzz',40,24,c=>{c.fillStyle='#4a2c14';c.font='bold 20px Jua, sans-serif';c.fillText('zZ',2,20);});
  const gi=sc.textures.get('i_ground').getSourceImage(),sw=170,sh=gi.height;
  mk(sc,'gt_g',sw,160,(c,w,h)=>{const gr=c.createLinearGradient(0,sh*.5,0,h);gr.addColorStop(0,'#b98348');gr.addColorStop(1,'#8f5a2c');c.fillStyle=gr;c.fillRect(0,sh*.5,w,h);c.fillStyle='rgba(70,35,10,.15)';for(let i=0;i<10;i++){c.beginPath();c.ellipse((i*43)%w,sh+10+(i*29)%(h-sh-10),8,4,0,0,7);c.fill();}c.drawImage(gi,100,0,sw,sh,0,0,sw,sh);},true);
  const mi=sc.textures.get('i_mossy').getSourceImage();
  mk(sc,'gt_s',sw,160,(c,w,h)=>{const gr=c.createLinearGradient(0,40,0,h);gr.addColorStop(0,'#a9a4c4');gr.addColorStop(1,'#7e789f');c.fillStyle=gr;c.fillRect(0,40,w,h);c.strokeStyle='rgba(60,55,90,.35)';c.lineWidth=2;for(let y=60;y<h;y+=40){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();for(let x=((y/40)%2)*42;x<w;x+=85){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+40);c.stroke();}}c.drawImage(mi,0,0,mi.width,48,0,0,w,56);},true);
}

/* ================= Adegan Permainan ================= */
class Play extends Phaser.Scene{
  constructor(){super('play');}
  preload(){
    const L=this.load;
    ['far0','far1','far2'].forEach(k=>L.image('i_'+k,`img/${k}.jpg`));
    ['mid0','mid1','mid2','ground','isle1','plank','stone2','mossy','bridge','mystery','tick','kristal','hati','perisai','bintang','peti','flag0','flag1','finish','castle','sikon','sipiramid','bola'].forEach(k=>L.image('i_'+k,`img/${k}.png`));
    ['tegar','puteri','comel'].forEach(k=>{const h=HI[k];if(h&&h.imgs&&!CH[k].hd){CH[k].r=h.H/CH[k].h;CH[k].w=h.W;CH[k].h=h.H;CH[k].hd=1;}
      Object.keys(ANIMS).forEach(a=>{const key=`${k}_${a}`;if(this.textures.exists(key))return;if(h&&h.imgs&&CH[k].hd)this.textures.addSpriteSheet(key,h.imgs[a],{frameWidth:CH[k].w,frameHeight:CH[k].h});else L.spritesheet(key,`img/${k}_${a}.png`,{frameWidth:CH[k].w,frameHeight:CH[k].h});});});
  }
  create(){
    scene=this;const lv=LEVELS[G.level],th=THEME[lv.tema];
    if(!this.anims.exists('tegar_idle'))['tegar','puteri','comel'].forEach(k=>Object.keys(ANIMS).forEach(a=>this.anims.create({key:`${k}_${a}`,frames:this.anims.generateFrameNumbers(`${k}_${a}`),frameRate:ANIMS[a][1],repeat:(a==='jump'||a==='land')?0:-1})));
    makeTextures(this);
    this.cameras.main.setBackgroundColor('#bfe3f5').setZoom(S).setBounds(-390,0,lv.panjang+780,H);this.par=[];this.physics.world.setBounds(0,-600,lv.panjang,H+1200);
    this.physics.world.setBoundsCollision(true,true,false,false);
    /* --- latar berlapis (parallax, tanpa cermin/regangan) --- */
    const farTex=this.textures.get('i_'+th.far).getSourceImage();const fs=Math.max((2160+lv.panjang*.07)/farTex.width,(H+60)/farTex.height);
    this.par.push({o:this.add.image(0,0,'i_'+th.far).setOrigin(0,1).setScale(fs).setScrollFactor(0).setDepth(-30),bx:0,by:H+10,f:.07});
    const mTex=this.textures.get('i_'+th.mid).getSourceImage();
    const layer=(f,hh,y,alpha,tint,depth)=>{const sc=hh/mTex.height,ww=mTex.width*sc;for(let x=-40;x<2160+lv.panjang*f+ww;x+=ww-30){const m=this.add.image(x,0,'i_'+th.mid).setOrigin(0,1).setScale(sc).setScrollFactor(0).setAlpha(alpha).setDepth(depth);if(tint)m.setTint(tint);this.par.push({o:m,bx:x,by:y,f});}};
    layer(.2,200,GROUND-20,.55,0xd6e8ff,-25);   // lapisan jauh berkabus
    layer(.4,250,GROUND+4,1,0,-20);              // lapisan tengah
    const placePar=()=>{const sx=this.cameras.main.scrollX;this.par.forEach(p=>{p.o.x=p.bx-p.f*Math.max(0,sx+OFFX)+OFFX;p.o.y=p.by+OFFY;});};
    placePar();this.cameras.main.on('cameraprerender',placePar);
    /* --- dunia --- */
    this.solid=this.physics.add.staticGroup();
    this.add.rectangle(0,GROUND+36,lv.panjang,H,0x4aa8d8,.6).setOrigin(0).setDepth(-5);
    for (const edge of [-390,lv.panjang]) this.add.tileSprite(edge,GROUND-16,390,170,'gt_'+th.ground).setOrigin(0,0).setDepth(0).setTileScale(1/S,1/S);
    lv.tanah.forEach(([x,w])=>{this.add.tileSprite(x,GROUND-16,w,170,'gt_'+th.ground).setOrigin(0,0).setDepth(0).setTileScale(1/S,1/S);const z=this.add.zone(x+w/2,GROUND+120,w,240);this.physics.add.existing(z,true);this.solid.add(z);});
    const oneWay=(x,y,w)=>{const z=this.add.zone(x+w/2,y+8,w,16);this.physics.add.existing(z,true);z.body.checkCollision.down=false;z.body.checkCollision.left=false;z.body.checkCollision.right=false;this.solid.add(z);};
    lv.platform.forEach(([x,y,w,t],i)=>{let key,off;if(t==='g'){key='i_isle1';off=.2;}else if(t==='w'){key='i_plank';off=.2;}else{key=i%2?'i_stone2':'i_mossy';off=.22;}
      const im=this.add.image(x-6,0,key).setOrigin(0,0);const sc=(w+12)/im.width;im.setScale(sc).setDepth(1);im.y=y-off*im.displayHeight;oneWay(x,y,w);});
    lv.jambatan.forEach(([x,y,w])=>{const n=Math.round(w/150);const bw=w/n;for(let i=0;i<n;i++){const im=this.add.image(x+i*bw,0,'i_bridge').setOrigin(0,0);const sc=bw/im.width;im.setScale(sc).setDepth(1);im.y=y-.56*im.displayHeight;}oneWay(x,y,w);});
    /* --- blok misteri --- */
    this.blocks=this.physics.add.staticGroup();
    const bl=lv.blok.slice().sort((a,b)=>a[0]-b[0]);
    bl.forEach(([x,y],i)=>{const b=this.blocks.create(x,y,R.solved.has(i)?'i_tick':'i_mystery');b.setDisplaySize(58,58).setDepth(3).refreshBody();b.idx=i;b.solved=R.solved.has(i);b.busy=false;});
    /* --- barang --- */
    this.pick=this.physics.add.group({allowGravity:false,immovable:true});let n=0;
    const addItem=(x,y,key,kind,size)=>{const id='p'+(n++);if(R.got.has(id))return;const e=this.pick.create(x,y,'i_'+key);e.setScale(size/Math.max(e.width,e.height)).setDepth(2);e.kind=kind;e.pid=id;e.body.setSize(e.width*.9,e.height*.9);this.tweens.add({targets:e,y:y-7,duration:800+(n%5)*90,yoyo:true,repeat:-1,ease:'Sine.inOut'});return e;};
    for (const edge of [-390,lv.panjang]) this.add.tileSprite(edge,GROUND-16,390,170,'gt_'+th.ground).setOrigin(0,0).setDepth(0).setTileScale(1/S,1/S);
    lv.tanah.forEach(([x,w])=>{for(let gx=x+170;gx<x+w-130;gx+=240)addItem(gx,GROUND-48,'kristal','gem',42);});
    lv.platform.forEach(([x,y,w],i)=>{ if(i%2===0) addItem(x+w/2,y-46,'kristal','gem',42); });
    const pl=lv.platform;
    addItem(pl[2][0]+pl[2][2]/2,pl[2][1]-100,'hati','heart',40);
    addItem(pl[Math.floor(pl.length*.62)][0]+pl[Math.floor(pl.length*.62)][2]/2,pl[Math.floor(pl.length*.62)][1]-100,'perisai','shield',48);
    addItem(pl[Math.floor(pl.length*.35)][0]+pl[Math.floor(pl.length*.35)][2]/2,pl[Math.floor(pl.length*.35)][1]-100,'bintang','star',46);
    addItem(pl[pl.length-1][0]+pl[pl.length-1][2]/2,pl[pl.length-1][1]-100,'bintang','star',46);
    /* peti misteri */
    this.chest=this.add.image(lv.peti,GROUND+4,'i_peti').setOrigin(.5,1).setDepth(2);this.chest.setScale(70/this.chest.width);this.physics.add.existing(this.chest,true);this.chest.opened=R.chestOpen;if(R.chestOpen)this.chest.setTint(0x999999);
    /* --- penggangu --- */
    this.foes=this.physics.add.group({allowGravity:false,immovable:true});
    lv.musuh.forEach(([x,r,t])=>{const e=this.foes.create(x,GROUND+4,'i_'+t).setOrigin(.5,1);e.setScale(70/e.height).setDepth(3);e.body.setSize(e.width*.7,e.height*.72).setOffset(e.width*.15,e.height*.26);
      e.tw=this.tweens.add({targets:e,x:x+r,duration:r*16,yoyo:true,repeat:-1,ease:'Sine.inOut',onYoyo:()=>e.setFlipX(true),onRepeat:()=>e.setFlipX(false)});
      e.wob=this.tweens.add({targets:e,angle:{from:-4,to:4},duration:320,yoyo:true,repeat:-1});e.frozen=false;});
    /* --- checkpoint & garis penamat --- */
    this.cp=this.physics.add.staticImage(lv.cp,GROUND+6,R.cpOn?'i_flag1':'i_flag0').setOrigin(.5,1).setDepth(1).setScale(.9);this.cp.refreshBody();this.cpActive=R.cpOn;
    if(lv.tema===2)this.add.image(lv.tamat+130,GROUND+8,'i_castle').setOrigin(.5,1).setScale(1.25).setDepth(0);
    this.fin=this.physics.add.staticImage(lv.tamat,GROUND+6,'i_finish').setOrigin(.5,1).setDepth(1).setScale(1);this.fin.refreshBody();
    this.add.text(lv.tamat,GROUND-190,'TAMAT',{fontFamily:'Jua',fontSize:'22px',color:'#fff',backgroundColor:'#c4561a',padding:{x:10,y:2}}).setOrigin(.5).setDepth(1);
    /* --- pemain & Comel --- */
    const ck=G.char,sx=R.cp?R.cp.x:80,sy=R.cp?R.cp.y:GROUND-4;
    this.hero=this.physics.add.sprite(sx,sy,`${ck}_idle`).setOrigin(.5,1).setScale(.6/(CH[ck].r||1)).setDepth(5);
    {const r=CH[ck].r||1;this.hero.body.setSize(62*r,140*r).setOffset((CH[ck].w-62*r)/2,CH[ck].h-146*r);}this.hero.body.setMaxVelocity(235,900).setGravityY(900);
    this.pet=this.add.sprite(sx-40,sy,'comel_idle').setOrigin(.5,1).setScale(.38).setDepth(4);this.pet.play('comel_idle');this.hero.play(`${ck}_idle`);
    this.bubble=this.add.image(0,0,'bubble').setDepth(6).setVisible(false).setScale(.7);
    this.physics.add.collider(this.hero,this.solid);
    this.physics.add.collider(this.hero,this.blocks,(h,b)=>{if(h.body.touching.up&&b.body.touching.down)this.hitBlock(b);});
    this.physics.add.overlap(this.hero,this.pick,(h,e)=>this.take(e));
    this.physics.add.overlap(this.hero,this.foes,(h,e)=>this.touchFoe(e));
    this.physics.add.overlap(this.hero,this.cp,()=>this.reachCp());
    this.physics.add.overlap(this.hero,this.fin,()=>this.reachFin());
    this.physics.add.overlap(this.hero,this.chest,()=>this.openChest());
    this.cameras.main.startFollow(this.hero,true,.09,.09,-90,0);
    this.cur=this.input.keyboard.createCursorKeys();this.keys=this.input.keyboard.addKeys('A,D,W,SPACE');
    this.lastGround=0;this.buf=-999;this.jumpHeld=false;this.inv=0;this.shieldUntil=0;this.done=false;this.dead=false;this.trail=[];this.trailT=0;this.wasAir=false;this.happyUntil=0;
    R.hearts=3;hud();$('hud').classList.remove('hidden');$('touch').classList.remove('hidden');
    $('hudLevel').textContent=`Peringkat ${lv.id}: ${lv.nama}`;
    say(R.cp?`Teruskan dari bendera, ${nm()}!`:(G.level===0&&!store.get('tutor',false)?`Hai ${nm()}! Lari dan lompat. Lompat dari bawah untuk kena Blok Misteri!`:`${nm()}, cari 5 Blok Misteri dan sampai ke garisan tamat!`),6000);store.set('tutor',true);
  }
  take(e){if(!e.active)return;const k=e.kind;R.got.add(e.pid);Snd.collect();this.sparkle(e.x,e.y);
    if(k==='gem'){R.crystals++;R.score+=10;}
    else if(k==='heart'){if(R.hearts<3){R.hearts++;say('Hati bertambah! Bagus!',2200);}else R.score+=20;}
    else if(k==='shield'){this.shieldUntil=this.time.now+6000;Snd.shield();say('Perisai Prisma! Awak selamat selama 6 saat.',2600);}
    else if(k==='star'){R.score+=50;say('Bintang Bonus! +50 markah.',2200);}
    e.destroy();hud();}
  sparkle(x,y){const em=this.add.particles(x,y,'spark',{speed:{min:50,max:140},lifespan:480,scale:{start:1,end:0},quantity:12,emitting:false});em.setDepth(9);em.explode(12);this.time.delayedCall(700,()=>em.destroy());}
  hitBlock(b){if(b.solved||b.busy||quizOpen||this.done)return;b.busy=true;Snd.bump();
    this.tweens.add({targets:b,y:b.y-14,duration:90,yoyo:true,onUpdate:()=>b.refreshBody()});
    const c=this.add.image(b.x,b.y-34,'i_kristal').setScale(34/this.textures.get('i_kristal').getSourceImage().height).setDepth(8);
    this.tweens.add({targets:c,y:b.y-92,alpha:{from:1,to:.2},duration:650,onComplete:()=>c.destroy()});
    this.time.delayedCall(420,()=>{quizOpen=true;this.scene.pause();T.left=T.right=T.jump=false;showQuestion(b.idx,res=>{quizOpen=false;
      if(res){b.solved=true;b.setTexture('i_tick').setDisplaySize(58,58);R.solved.add(b.idx);R.score+=100;R.crystals++;R.first+=res==='first'?1:0;Snd.collect();this.happyUntil=this.time.now+1800;hud();this.scene.resume();say(`Hebat, ${nm()}! Cabaran ${b.idx+1} selesai.`,3200);}
      else{this.scene.resume();say('Tak apa. Awak boleh sentuh blok itu semula.',3000);}
      b.busy=false;});});}
  touchFoe(e){if(e.frozen||this.done||this.dead)return;const h=this.hero;
    if(h.body.velocity.y>40&&h.body.bottom<e.body.top+30){h.setVelocityY(-400);Snd.stomp();e.frozen=true;e.tw.pause();e.wob.pause();e.setTint(0x8fa3ff);R.score+=15;
      const z=this.add.image(e.x,e.y-e.displayHeight-8,'zzz').setDepth(8);this.time.delayedCall(3000,()=>{z.destroy();if(e.active){e.frozen=false;e.clearTint();e.tw.resume();e.wob.resume();}});hud();return;}
    this.hurt();}
  hurt(){const t=this.time.now;if(t<this.inv||t<this.shieldUntil||this.done||this.dead)return;
    this.inv=t+2000;R.hearts--;R.lost++;Snd.hurt();hud();this.hero.setVelocity(this.hero.flipX?200:-200,-280);
    this.tweens.add({targets:this.hero,alpha:.35,duration:120,yoyo:true,repeat:7,onComplete:()=>this.hero.setAlpha(1)});
    if(R.hearts<=0){this.dead=true;say(`Tak apa ${nm()}! Comel bawa awak ke bendera terakhir.`,3000);this.time.delayedCall(900,()=>{this.scene.restart();});}
    else say(`Aduh! Lompat atas penggangu itu, ${nm()}!`,2800);}
  reachCp(){if(this.cpActive)return;this.cpActive=true;R.cpOn=true;R.cp={x:this.cp.x,y:GROUND-4};this.cp.setTexture('i_flag1');R.hearts=3;Snd.flag();hud();say('Checkpoint! Hati dipulihkan dan kemajuan disimpan.',3200);}
  openChest(){const c=this.chest;if(c.opened)return;if(R.solved.size<3){if(!this.chestWarn||this.time.now>this.chestWarn){this.chestWarn=this.time.now+3500;say('Peti ini terkunci. Selesaikan 3 Blok Misteri dahulu!',3200);}return;}
    c.opened=true;R.chestOpen=true;c.setTint(0xbbbbbb);R.score+=100;this.shieldUntil=this.time.now+6000;Snd.win();this.sparkle(c.x,c.y-30);say('Peti Misteri terbuka! +100 markah dan Perisai Prisma.',3500);hud();}
  reachFin(){if(this.done||this.dead)return;
    if(R.solved.size<5){if(!this.finWarn||this.time.now>this.finWarn){this.finWarn=this.time.now+3500;say(`Masih ada ${5-R.solved.size} Blok Misteri belum diselesaikan. Cari lagi, ${nm()}!`,3800);}return;}
    this.done=true;this.hero.setVelocity(0,0).setAccelerationX(0);this.hero.play(`${G.char}_wave`);Snd.win();this.time.delayedCall(1100,()=>{this.scene.pause();showWin();});}
  update(time){
    if(this.done||this.dead)return;
    const h=this.hero,b=h.body,k=this.cur,kk=this.keys,lv=LEVELS[G.level],ck=G.char;
    const L=k.left.isDown||kk.A.isDown||T.left,Rt=k.right.isDown||kk.D.isDown||T.right,J=k.up.isDown||kk.W.isDown||kk.SPACE.isDown||T.jump;
    if(J&&!this.jumpHeld)this.buf=time;this.jumpHeld=J;
    const onG=b.blocked.down||b.touching.down;if(onG){this.lastGround=time;if(this.wasAir){this.landUntil=time+180;}}this.wasAir=!onG;
    if(L&&!Rt){b.setAccelerationX(-1300);h.flipX=true;}else if(Rt&&!L){b.setAccelerationX(1300);h.flipX=false;}else{b.setAccelerationX(0);b.setVelocityX(b.velocity.x*(onG?.82:.96));if(Math.abs(b.velocity.x)<8)b.setVelocityX(0);}
    if(time-this.buf<140&&time-this.lastGround<110&&b.velocity.y>-20){b.setVelocityY(-570);this.buf=-999;this.lastGround=-999;Snd.jump();}
    if(!J&&b.velocity.y<-220)b.setVelocityY(b.velocity.y*.9);   // lompatan boleh dipendekkan
    let a=!onG?'jump':(Math.abs(b.velocity.x)>30?'run':'idle');if(onG&&this.landUntil>time)a='land';if(time<this.happyUntil&&onG&&a==='idle')a='wave';
    if(h.anims.currentAnim.key!==`${ck}_${a}`)h.play(`${ck}_${a}`,true);
    if(onG&&time>this.trailT){this.trailT=time+160;this.trail.push({x:h.x,y:h.y});if(this.trail.length>9)this.trail.shift();}
    // Comel
    const tx=h.x+(h.flipX?58:-58);this.pet.x+=(tx-this.pet.x)*.09;this.pet.y+=(h.y-this.pet.y)*.14;
    const mv=Math.abs(tx-this.pet.x)>14,air=Math.abs(this.pet.y-h.y)>14;const pa=air?'comel_jump':(mv?'comel_run':(time<this.happyUntil?'comel_wave':'comel_idle'));if(this.pet.anims.currentAnim.key!==pa)this.pet.play(pa,true);this.pet.flipX=h.flipX;
    // perisai
    if(time<this.shieldUntil){this.bubble.setVisible(true).setPosition(h.x,h.y-40).setAlpha(this.shieldUntil-time<1500?(Math.floor(time/120)%2?1:.3):1);}else this.bubble.setVisible(false);
    // jatuh ke jurang: pulih tanpa hilang hati
    if(h.y>H+90){const p=this.trail.length>6?this.trail[this.trail.length-7]:(this.trail[0]||{x:R.cp?R.cp.x:80,y:GROUND-4});h.setPosition(p.x,p.y-6);b.setVelocity(0,0);say('Oops! Comel tarik awak naik semula.',2400);}
    if(h.x<20)h.x=20;if(h.x>lv.panjang-20)h.x=lv.panjang-20;
  }
}

/* ================= HUD ================= */
function hud(){
  $('hHearts').innerHTML=[0,1,2].map(i=>`<img src="img/hati.png" alt="" class="${i<R.hearts?'':'off'}">`).join('');
  $('hScore').textContent=R.score;$('hCrys').textContent=R.crystals;$('hBlocks').textContent=`${R.solved.size}/5`;
}
function show(html,cls=''){const s=$('screen');s.classList.remove('menu');s.innerHTML=`<div class="card ${cls}">${html}</div>`;s.classList.add('show');return s;}
function hide(){$('screen').classList.remove('show');$('screen').classList.remove('menu');}
function faceCanvas(k){if(HI[k]&&HI[k].imgs){const h=HI[k],c=document.createElement('canvas');c.width=h.W;c.height=h.H;c.getContext('2d').drawImage(h.imgs.idle,0,0,h.W,h.H,0,0,h.W,h.H);return c;}const c=document.createElement('canvas');c.width=CH[k].w;c.height=CH[k].h;const im=new Image();im.onload=()=>c.getContext('2d').drawImage(im,0,0,CH[k].w,CH[k].h,0,0,CH[k].w,CH[k].h);im.src=`img/${k}_idle.png`;return c;}

/* ================= Menu & aliran ================= */
function menu(){Snd.music(0);
  if(game&&game.scene.getScene('play')&&(game.scene.isActive('play')||game.scene.isPaused('play')))game.scene.stop('play');
  $('hud').classList.add('hidden');$('touch').classList.add('hidden');$('comel').classList.add('hidden');
  const P=G.prof;const sc=show(`<h1>Peneroka Cilik<br>Pemburu Prisma</h1>
   <p class="q">Hai! Siapa nama anda?</p>
   <input id="nameIn" maxlength="14" autocomplete="off" placeholder="Taip nama anda" value="${esc(G.name)}">
   <p class="hint" id="nameHint"></p>
   <p class="q">Pilih peneroka anda:</p>
   <div class="chars">${['tegar','puteri'].map(k=>`<button class="char ${G.char===k?'sel':''}" data-c="${k}"><span class="face" data-k="${k}"></span><br>${CH[k].nama}</button>`).join('')}</div>
   <p class="q">Pilih peringkat:</p>
   <div class="dest">${LEVELS.map((l,i)=>`<button data-l="${i}" ${(!P||i<P.unlocked)?'':'disabled'}>Peringkat ${l.id}<br>${l.nama}<small>${'★'.repeat(P?P.stars[i]||0:0)}${'☆'.repeat(3-(P?P.stars[i]||0:0))}</small></button>`).join('')}</div>
   <p>Markah tertinggi: ${P?P.best:0}</p>`,'wide');
  sc.classList.add('menu');
  const inp=$('nameIn');inp.onkeydown=e=>e.stopPropagation();
  inp.oninput=()=>{G.name=inp.value.trim().slice(0,14);store.set('name',G.name);$('nameHint').textContent='';};
  inp.oninput=(()=>{const update=inp.oninput;return ()=>{update();loadProfile();document.querySelectorAll('[data-l]').forEach((b,i)=>{b.disabled=i>=G.prof.unlocked;b.querySelector('small').textContent='★'.repeat(G.prof.stars[i])+'☆'.repeat(3-(G.prof.stars[i]||0))});document.querySelector('.dest+p').textContent='Markah tertinggi: '+G.prof.best}})();
  document.querySelectorAll('.face').forEach(el=>el.appendChild(faceCanvas(el.dataset.k)));
  document.querySelectorAll('.char').forEach(b=>b.onclick=()=>{Snd.unlock();Snd.click();G.char=b.dataset.c;store.set('char',G.char);document.querySelectorAll('.char').forEach(x=>x.classList.toggle('sel',x===b));});
  document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{Snd.unlock();Snd.click();if(!G.name){$('nameHint').textContent='Taip nama anda dahulu ya!';inp.focus();return;}loadProfile();startLevel(+b.dataset.l);});
}
function newRun(){R.q=LEVELS[G.level].slot.map(v=>v[Math.floor(Math.random()*v.length)]);Object.assign(R,{solved:new Set(),got:new Set(),score:0,crystals:0,hearts:3,lost:0,first:0,cp:null,cpOn:false,chestOpen:false});}
function startLevel(i){G.level=i;Snd.music(i+1);newRun();
  const go=()=>{hide();if(game.scene.getScene('play')&&(game.scene.isActive('play')||game.scene.isPaused('play')))game.scene.stop('play');game.scene.start('play');};
  if(i===0&&!store.get('cards',false)){store.set('cards',true);showCards(go,'Mula Bermain');}else go();}
/* Kad Belajar: dua helaian kad (bentuk + contoh harian) */
function showCards(done,label,page=0){
  const pg=[{img:'kad1',t:'Kenali bentuk prisma'},{img:'kad2',t:'Cari bentuk yang sama di sekeliling kita'}][page];
  show(`<div class="plank">Kad Belajar</div><p class="q">${pg.t}</p><img class="kad" src="img/${pg.img}.jpg" alt="Kad bentuk dan objek harian">
   <div class="row">${page>0?'<button class="btn alt" id="kp">Kembali</button>':''}${page<1?'<button class="btn warn" id="kn">Seterusnya</button>':''}<button class="btn" id="kd">${label}</button></div>`,'cards');
  if($('kp'))$('kp').onclick=()=>{Snd.click();showCards(done,label,page-1);};if($('kn'))$('kn').onclick=()=>{Snd.click();showCards(done,label,page+1);};$('kd').onclick=()=>{Snd.click();done();};}
function goHub(){if(HUB_URL){location.href=HUB_URL;}else menu();}

/* ================= Soalan Blok Misteri ================= */
function showQuestion(idx,done){
  const lv=LEVELS[G.level],q=R.q[idx];let tried=false;const bubble=(t,c='')=>`<div class="cm ${c}"><span class="cmface" role="img" aria-label="Comel"></span><span id="cmT">${t}</span></div>`;
  const head=`<div class="plank">Cabaran Geometri ${idx+1}/5</div>`;
  const finish=ok=>{hide();done(ok);};
  speak(q.s);
  if(q.type==='sort'){
    const st=q.items.map(()=>null);
    const draw=()=>{show(`${head}<p class="q big">${q.s}</p><div class="sortlist">${q.items.map((it,i)=>`<div class="srow"><img src="${imgOf(it.img)}" alt="${altOf(it.img)}"><button class="btn ${st[i]===true?'pick':'alt'}" data-i="${i}" data-v="1">Prisma</button><button class="btn ${st[i]===false?'pick':'alt'}" data-i="${i}" data-v="0">Bukan prisma</button></div>`).join('')}</div>
      <div class="row"><button class="btn" id="chk" ${st.includes(null)?'disabled':''}>Semak</button></div>${bubble('Pilih satu jawapan untuk setiap bentuk.')}`,'quiz');
      document.querySelectorAll('.srow .btn').forEach(b=>b.onclick=()=>{Snd.click();st[+b.dataset.i]=b.dataset.v==='1';draw();});
      $('chk').onclick=()=>{const ok=q.items.every((it,i)=>st[i]===it.prisma);
        if(ok){Snd.collect();show(`${head}<p class="q big">Betul semuanya!</p>${bubble(q.p,'good')}<div class="row"><button class="btn" id="go">Teruskan</button></div>`,'quiz');speak(q.p);$('go').onclick=()=>finish(tried?'retry':'first');}
        else{tried=true;Snd.bad();show(`${head}<p class="q big">Hampir!</p>${bubble(q.p,'bad')}<div class="row"><button class="btn" id="re">Cuba lagi</button><button class="btn alt" id="cl">Tutup</button></div>`,'quiz');speak(q.p);$('re').onclick=draw;$('cl').onclick=()=>finish(false);}};};
    draw();return;}
  const rOpt=o=>o.imgs?o.imgs.map(k=>`<img src="img/${k}.png" alt="${altOf(k)}">`).join(''):(o.img?`<img src="${imgOf(o.img)}" alt="${altOf(o.img)}">`:o.txt);
  const cls=(q.o[0].img||q.o[0].imgs)?'imgs'+(q.grp?' grp':''):(q.o.every(o=>o.txt.length<=14)?'short':'');
  const draw=()=>{const opts=shuffle(q.o.map((o,i)=>({o,i})));
    show(`${head}<p class="q big">${q.s}</p>${q.ill?`<img class="ill" src="${imgOf(q.ill)}" alt="${altOf(q.ill)}">`:''}
     <div class="opts ${cls}">${opts.map(({o,i})=>`<button class="btn opt" data-i="${i}">${rOpt(o)}</button>`).join('')}</div>${bubble(tried?`Cuba lagi, ${esc(nm())}. Comel tahu awak boleh!`:`Fikir dahulu, ${esc(nm())}. Awak boleh!`)}`,'quiz');
    document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{Snd.unlock();const i=+b.dataset.i;
      if(i===q.j){Snd.collect();show(`${head}<p class="q big">Betul!</p><div class="opts ${cls}"><div class="btn opt good">${rOpt(q.o[q.j])}</div></div>${bubble(`Tahniah ${esc(nm())}! ${q.p}`,'good')}<div class="row"><button class="btn" id="go">Teruskan</button></div>`,'quiz');speak(`Tahniah ${nm()}! ${q.p}`);$('go').onclick=()=>finish(tried?'retry':'first');}
      else{tried=true;Snd.bad();show(`${head}<p class="q big">Hampir!</p>${bubble(q.p,'bad')}<div class="row"><button class="btn" id="re">Cuba lagi</button><button class="btn alt" id="cl">Tutup</button></div>`,'quiz');speak(q.p);$('re').onclick=draw;$('cl').onclick=()=>finish(false);}});};
  draw();
}

/* ================= Skrin kemenangan ================= */
function showWin(badge){
  const lv=LEVELS[G.level],P=G.prof;const stars=1+(R.lost<=1?1:0)+(R.first>=4?1:0);
  if(badge===undefined){P.stars[G.level]=Math.max(P.stars[G.level]||0,stars);P.unlocked=Math.max(P.unlocked,Math.min(G.level+2,LEVELS.length));P.best=Math.max(P.best,R.score);saveProfile();R.stars=stars;}
  const has=!!(P.badges&&P.badges[G.level]);const last=G.level===LEVELS.length-1;
  show(`<h1>Tahniah, ${esc(nm())}!</h1><div class="stars">${'★'.repeat(R.stars)}${'☆'.repeat(3-R.stars)}</div>
   <div class="stats"><div><b>${R.score}</b><span>Markah</span></div><div><b>${R.crystals}</b><span>Kristal</span></div><div><b>${R.solved.size}/5</b><span>Cabaran</span></div><div><b>${has?'Ada':'Tiada'}</b><span>Lencana AR</span></div></div>
   ${has?'':'<p>Bilik Bonus AR: terokai prisma dalam 3D dan dapatkan lencana. Pilihan sahaja!</p>'}
   <div class="row">${has?'':'<button class="btn warn" id="bn">Bilik Bonus AR</button>'}${last?'':'<button class="btn" id="nx">Peringkat Seterusnya</button>'}<button class="btn alt" id="rp">Main Semula</button><button class="btn alt" id="hb">Dunia Permainan</button></div>${has?'':'<div class="row"><button class="btn alt small" id="sk">Langkau Bonus</button></div>'}`);
  if($('bn'))$('bn').onclick=()=>openBonus(lv.bonus);if($('sk'))$('sk').onclick=()=>{Snd.click();$('sk').disabled=true;$('sk').textContent='Bonus dilangkau';};
  if($('nx'))$('nx').onclick=()=>startLevel(G.level+1);$('rp').onclick=()=>startLevel(G.level);$('hb').onclick=goHub;
}

/* ================= Bilik Bonus AR (dimuat apabila dibuka) ================= */
const scriptP={};function loadScript(src){return scriptP[src]||(scriptP[src]=new Promise((res,rej)=>{const e=document.createElement('script');e.src=src;e.onload=res;e.onerror=()=>rej(new Error(src));document.head.appendChild(e);}));}
const THREE_URL='https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js',ORBIT_URL='https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/controls/OrbitControls.js';
const ARJS_URL='https://cdn.jsdelivr.net/gh/AR-js-org/AR.js@3.4.5/three.js/build/ar-threex.js',AR_DATA='https://cdn.jsdelivr.net/gh/AR-js-org/AR.js@3.4.5/data/data/';
function buildPrism(key){
  const grp=new THREE.Group();let geo;
  if(key==='kubus')geo=new THREE.BoxGeometry(1.5,1.5,1.5);else if(key==='kuboid')geo=new THREE.BoxGeometry(2.3,1.2,1.4);else{geo=new THREE.CylinderGeometry(1.0,1.0,2.1,3);geo.rotateZ(Math.PI/2);}
  geo=geo.toNonIndexed();const pos=geo.attributes.position,pal=[[.96,.45,.45],[.3,.7,.95],[.98,.8,.25],[.45,.8,.4],[.7,.5,.95],[.98,.55,.25]];
  const keys={};let nf=0;const A=new THREE.Vector3(),B=new THREE.Vector3(),C=new THREE.Vector3(),N=new THREE.Vector3(),tri=[];
  for(let i=0;i<pos.count;i+=3){A.fromBufferAttribute(pos,i);B.fromBufferAttribute(pos,i+1);C.fromBufferAttribute(pos,i+2);N.subVectors(C,B).cross(A.clone().sub(B)).normalize();const k=N.toArray().map(x=>x.toFixed(2)).join(',');if(!(k in keys))keys[k]=nf++;tri.push(keys[k]);}
  const base=new THREE.Color(0xf0a95a);
  const paint=f=>{const arr=[];tri.forEach(t=>{const c=f?new THREE.Color(...pal[t%pal.length]):base;for(let j=0;j<3;j++)arr.push(c.r,c.g,c.b);});geo.setAttribute('color',new THREE.Float32BufferAttribute(arr,3));};paint(false);
  grp.add(new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.6})));
  const vg=new THREE.Group(),eg=new THREE.Group();vg.visible=eg.visible=false;grp.add(vg,eg);
  const vm=new Map(),v=new THREE.Vector3();for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i);vm.set(v.toArray().map(x=>x.toFixed(2)).join(','),v.clone());}
  vm.forEach(p=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.12,16,12),new THREE.MeshBasicMaterial({color:0xd0262f}));s.position.copy(p);vg.add(s);});
  const eg2=new THREE.EdgesGeometry(geo,1),ep=eg2.attributes.position,seen=new Set();let ec=0;
  for(let i=0;i<ep.count;i+=2){const p=new THREE.Vector3().fromBufferAttribute(ep,i),q=new THREE.Vector3().fromBufferAttribute(ep,i+1);const kk=[p,q].map(x=>x.toArray().map(y=>y.toFixed(2)).join(',')).sort().join('|');if(seen.has(kk))continue;seen.add(kk);ec++;
    const cy=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,p.distanceTo(q),8),new THREE.MeshBasicMaterial({color:0x1d4fd8}));cy.position.copy(p).add(q).multiplyScalar(.5);cy.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),q.clone().sub(p).normalize());eg.add(cy);}
  const info={face:`${nf} permukaan rata`,vert:`${vm.size} bucu`,edge:`${ec} tepi`,none:'Putar dan zum model.'};
  return{group:grp,info,setMode(m){paint(m==='face');geo.attributes.color.needsUpdate=true;vg.visible=m==='vert';eg.visible=m==='edge';}};
}
function openBonus(key){
  const nama=SHAPE_NAMES[key];
  show(`<div class="plank">Bilik Bonus AR: ${nama}</div><p class="q">Pilih cara meneroka. Boleh langkau bila-bila masa.</p>
   <div class="row"><button class="btn warn" id="bcam">Guna Kamera (penanda Hiro)</button><button class="btn" id="b3d">Terokai 3D tanpa Kamera</button></div>
   <p class="small">Kamera diproses dalam pelayar sahaja. Tiada gambar dirakam atau dihantar.</p><div class="row"><button class="btn alt" id="bskip">Langkau Bonus</button></div>`);
  $('bskip').onclick=()=>showWin(false);$('b3d').onclick=()=>explorer(key,false);$('bcam').onclick=()=>explorer(key,true);
}
function explorer(key,useCam){
  const nama=SHAPE_NAMES[key];const seen=new Set();let stop=false,cleanup=()=>{};
  const ui=`<div class="plank">${nama}</div><div id="bonusView"></div><p id="bInfo" class="q">Putar dengan jari dan cubit untuk zum.</p>
   <div class="row"><button class="btn alt" data-m="face">Permukaan</button><button class="btn alt" data-m="vert">Bucu</button><button class="btn alt" data-m="edge">Tepi</button><button class="btn alt" data-m="none">Biasa</button></div>
   <div class="row"><button class="btn" id="bdone">Selesai</button><button class="btn alt" id="bskip">Langkau Bonus</button></div>`;
  show(ui,'bonus'+(useCam?' cam':''));
  const end=(got)=>{stop=true;cleanup();if(got){G.prof.badges[G.level]=true;saveProfile();R.score+=50;}showWin(got);};
  $('bskip').onclick=()=>end(false);$('bdone').onclick=()=>end(seen.size>=3);
  const fail=msg=>{if(useCam){const i=$('bInfo');if(i)i.textContent='Kamera tidak tersedia. Beralih ke mod 3D tanpa kamera.';stop=true;cleanup();setTimeout(()=>explorer(key,false),1400);}else{const i=$('bInfo');if(i)i.textContent='Model 3D tidak dapat dimuat. Tekan Langkau Bonus.';}};
  loadScript(THREE_URL).then(()=>loadScript(ORBIT_URL)).then(()=>useCam?loadScript(ARJS_URL):0).then(()=>{if(stop)return;
    const el=$('bonusView');const w=el.clientWidth,h=el.clientHeight;
    const r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(2,devicePixelRatio));r.setSize(w,h);r.domElement.style.cssText='position:absolute;inset:0;width:100%;height:100%';
    el.style.position='relative';el.appendChild(r.domElement);
    const sc=new THREE.Scene();sc.add(new THREE.AmbientLight(0xffffff,.85));const dl=new THREE.DirectionalLight(0xffffff,.8);dl.position.set(3,5,4);sc.add(dl);
    const model=buildPrism(key);
    let tick;
    document.querySelectorAll('[data-m]').forEach(bt=>bt.onclick=()=>{Snd.click();const m=bt.dataset.m;model.setMode(m);$('bInfo').textContent=model.info[m];if(m!=='none')seen.add(m);
      if(seen.size>=3&&!$('bInfo').dataset.ok){$('bInfo').dataset.ok=1;speak(`Bagus ${nm()}! Awak sudah meneroka semuanya.`);}});
    if(!useCam){
      const cam=new THREE.PerspectiveCamera(40,w/h,.1,50);cam.position.set(3.2,2.6,3.8);sc.add(model.group);
      const ctl=new THREE.OrbitControls(cam,r.domElement);ctl.enableDamping=true;ctl.autoRotate=true;ctl.autoRotateSpeed=1.5;
      tick=()=>{ctl.update();r.render(sc,cam);};cleanup=()=>{r.dispose();};
    }else{
      el.style.background='#222';
      const cam=new THREE.Camera();sc.add(cam);const root=new THREE.Group();sc.add(root);model.group.scale.setScalar(.45);model.group.position.y=.35;root.add(model.group);
      const src=new THREEx.ArToolkitSource({sourceType:'webcam'});
      const ctx=new THREEx.ArToolkitContext({cameraParametersUrl:AR_DATA+'camera_para.dat',detectionMode:'mono'});
      new THREEx.ArMarkerControls(ctx,root,{type:'pattern',patternUrl:AR_DATA+'patt.hiro'});
      let rdy=false;const onR=()=>{try{src.onResizeElement();src.copyElementSizeTo(r.domElement);if(ctx.arController)src.copyElementSizeTo(ctx.arController.canvas);}catch(e){}};
      src.init(()=>{const v=src.domElement;v.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover';el.insertBefore(v,r.domElement);setTimeout(onR,300);ctx.init(()=>{cam.projectionMatrix.copy(ctx.getProjectionMatrix());rdy=true;});},()=>fail());
      // putar & zum dengan jari
      let pts=new Map(),pd=0;el.addEventListener('pointerdown',e=>{pts.set(e.pointerId,e);});el.addEventListener('pointerup',e=>pts.delete(e.pointerId));el.addEventListener('pointercancel',e=>pts.delete(e.pointerId));
      el.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const p=pts.get(e.pointerId);if(pts.size===1){model.group.rotation.y+=(e.clientX-p.clientX)*.012;model.group.rotation.x+=(e.clientY-p.clientY)*.008;}
        pts.set(e.pointerId,e);if(pts.size===2){const [a,b]=[...pts.values()];const d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(pd){const s=THREE.MathUtils.clamp(model.group.scale.x*d/pd,.2,1.2);model.group.scale.setScalar(s);}pd=d;}else pd=0;});
      el.addEventListener('wheel',e=>{e.preventDefault();model.group.scale.setScalar(THREE.MathUtils.clamp(model.group.scale.x*(e.deltaY<0?1.08:.93),.2,1.2));},{passive:false});
      $('bInfo').textContent='Arahkan kamera ke penanda Hiro yang dicetak.';
      tick=()=>{if(rdy&&src.ready)ctx.update(src.domElement);r.render(sc,cam);};
      cleanup=()=>{r.dispose();try{const v=src.domElement;if(v&&v.srcObject)v.srcObject.getTracks().forEach(t=>t.stop());if(v)v.remove();}catch(e){}};
      setTimeout(()=>{if(!stop&&!rdy)fail();},9000);
    }
    (function loop(){if(stop||!document.body.contains(el))return;tick();requestAnimationFrame(loop);})();
  }).catch(fail);
}

/* ================= Mula ================= */
game=new Phaser.Game({type:Phaser.AUTO,parent:'game',width:Math.round(W*S),height:Math.round(H*S),render:{antialias:true,roundPixels:false},backgroundColor:'#bfe3f5',scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},physics:{default:'arcade',arcade:{gravity:{y:0},debug:false}},scene:[],input:{activePointers:3}});
game.scene.add('play',Play,false);
function bindHold(id,key){const b=$(id);const on=e=>{e.preventDefault();T[key]=true;b.classList.add('on');Snd.unlock();};const off=e=>{e.preventDefault();T[key]=false;b.classList.remove('on');};
  b.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(ev=>b.addEventListener(ev,off));b.addEventListener('contextmenu',e=>e.preventDefault());}
bindHold('bL','left');bindHold('bR','right');bindHold('bJ','jump');
const setMuteIcon=()=>{$('btnMute').classList.toggle('off',G.muted);$('btnMute').setAttribute('aria-pressed',G.muted);};setMuteIcon();
$('btnMute').onclick=()=>{G.muted=!G.muted;store.set('muted',G.muted);setMuteIcon();Snd.sync();};
function pauseMenu(){show('<h2>Jeda</h2><div class="row"><button class="btn" id="rs">Sambung</button><button class="btn warn" id="kb">Kad Belajar</button><button class="btn alt" id="rst">Mula Peringkat Semula</button></div>');
  $('rs').onclick=()=>{hide();game.scene.resume('play');};$('rst').onclick=()=>startLevel(G.level);$('kb').onclick=()=>showCards(pauseMenu,'Kembali ke Jeda');}
$('btnPause').onclick=()=>{if(quizOpen||!game.scene.isActive('play'))return;game.scene.pause('play');T.left=T.right=T.jump=false;pauseMenu();};
$('btnHub').onclick=()=>{if(quizOpen)return;if(game.scene.isActive('play'))game.scene.pause('play');T.left=T.right=T.jump=false;
  show(`<h2>Kembali ke Dunia Permainan?</h2><p>Kemajuan peringkat ini akan bermula semula.</p><div class="row"><button class="btn alt" id="stay">Terus Bermain</button><button class="btn" id="leave">Ya, Keluar</button></div>`);
  $('stay').onclick=()=>{hide();game.scene.resume('play');};$('leave').onclick=goHub;};
if(G.name)loadProfile();
HIREADY.then(()=>setTimeout(menu,150));

['pointerdown','touchstart','keydown','click'].forEach(ev=>document.addEventListener(ev,()=>{try{const a=Snd.unlock();if(a&&a.state!=='running'){a.resume&&a.resume();}}catch(e){}},{passive:true,capture:true}));

let previousWidth=0;
function fitWorld(){
 if(!game.isBooted)return;
 if(innerWidth<innerHeight){
   if(game.scene.isActive('play') && !$('screen').classList.contains('show')) $('btnPause').click();
   return;
 }
 const next=viewWidth();
 if(next!==previousWidth){
   previousWidth=W=next; OFFX=W*(S-1)/2;
   game.scale.setGameSize(Math.round(W*S),Math.round(H*S));
 }
 game.scale.refresh();
}
new ResizeObserver(()=>requestAnimationFrame(fitWorld)).observe(document.getElementById('game'));
addEventListener('resize',()=>{T.left=T.right=T.jump=false;document.querySelectorAll('#touch .on').forEach(b=>b.classList.remove('on'));requestAnimationFrame(fitWorld)});
window.visualViewport?.addEventListener('resize',()=>requestAnimationFrame(fitWorld));
addEventListener('orientationchange',()=>setTimeout(fitWorld,300));
setTimeout(fitWorld,180);
