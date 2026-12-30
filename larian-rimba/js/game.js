'use strict';
/* Larian Rimba Geometri — enjin permainan (Canvas 2D, perspektif 3 lorong) */
const PAUTAN_DUNIA='../'; // GANTI dengan alamat halaman Dunia Permainan anda (cth. '../dunia-permainan.html'). Jika pemain datang dari halaman itu, butang akan kembali ke sana secara automatik.
const $=i=>document.getElementById(i),R=Math.random,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const ZN=['Lembah Bentuk 3D','Hutan Prisma','Laluan Poligon','Sungai Simetri','Rimba Bentangan'];
const KES={mudah:{v:.85,d:.7},sederhana:{v:1,d:1},mencabar:{v:1.2,d:1.35}};
let SET={kes:'sederhana',v:1,d:1,g:1,snd:true,touch:'auto',latih:false,av:'lelaki',nama:''};
try{Object.assign(SET,JSON.parse(localStorage.getItem('argeo_set')||'{}'))}catch(e){}
const simpan=()=>{try{localStorage.setItem('argeo_set',JSON.stringify(SET))}catch(e){}};
const rek=k=>{try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return[]}};
/* ---------- Bunyi (Web Audio) ---------- */
let AC=null;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function tn(f,d,ty,v,f2,dl){if(!SET.snd)return;const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+(dl||0);o.type=ty||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.03)}
const SFX={koin:()=>tn(880,.1,'triangle',.1,1320),lompat:()=>tn(300,.2,'sine',.12,640),lorong:()=>tn(520,.07,'triangle',.06,380),hentak:()=>tn(160,.25,'sawtooth',.07,70),
 betul:()=>[523,659,784,1047].forEach((f,i)=>tn(f,.18,'triangle',.1,0,i*.1)),
 beruang:()=>{tn(420,.12,'triangle',.08,520);tn(520,.14,'triangle',.08,380,.12)},
 salah:()=>{tn(330,.2,'sine',.1,220);tn(260,.25,'sine',.1,180,.18)},menang:()=>[523,659,784,659,784,1047,1319].forEach((f,i)=>tn(f,.26,'triangle',.11,0,i*.15))};
/* ---------- Aset ---------- */
const IM={},SPR={lelaki:[],perempuan:[]},BR=[];
const OB=['batu','kayu','semak','lopak','akar','dahan','kura','landak','ular','arnab'];
const OS={batu:{w:.95,t:'t'},kayu:{w:1,t:'l'},semak:{w:.95,t:'t'},lopak:{w:1,t:'l'},akar:{w:.9,t:'l'},dahan:{w:1.05,t:'s'},kura:{w:.7,t:'l',a:1},landak:{w:.65,t:'l',a:1},ular:{w:.55,t:'l',a:1},arnab:{w:.8,t:'l',a:2}};
const PILIH=['batu','semak','kayu','kayu','lopak','akar','dahan','kura','landak','ular','arnab'];
const muatImg=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(i);i.src='assets/img/'+s});
async function muatSemua(){const T=[],add=(k,s)=>T.push(muatImg(s).then(i=>IM[k]=i));
 for(let i=1;i<=5;i++){add('zon'+i,'bg/zon'+i+'.jpg');add('g'+i,'gerbang/g'+i+'.png')}
 add('penamat','gerbang/penamat.png');OB.forEach(o=>add(o,'halangan/'+o+'.png'));['peneroka','pakar','juara'].forEach(l=>add(l,'lencana/'+l+'.png'));
 for(let i=0;i<8;i++)T.push(muatImg('beruang/f'+i+'.png').then(m=>BR[i]=m));
 ['lelaki','perempuan'].forEach(a=>{for(let i=0;i<12;i++)T.push(muatImg('sprite_'+a+'/f'+i+'.png').then(m=>SPR[a][i]=m))});await Promise.all(T)}
const COINS=['kubus','kuboid','prisma','silinder','kon','sfera'].map(t=>koin(t,128));
/* ---------- Kamera 3 lorong (selaras dengan lukisan latar) ---------- */
const CAM={vx:745,vy:14,ry:1087,lw:725},SP=.62,Z0=10,LS=1.12,UNIT=395;
let W=1,H=1,K=1;const cv=$('c'),cx=cv.getContext('2d');
const ip=document.documentElement.classList.contains('geoIP');
let ox=0,ky=1;
const sOf=d=>SP*Z0/Math.max(1.5,Z0+d),Y=s=>(CAM.vy+s*(CAM.ry-CAM.vy))*(ip?ky:K),X=(l,s)=>(CAM.vx+l*LS*CAM.lw*s)*K+ox,LW=s=>CAM.lw*s*K;
function resize(){const sw=Math.min(innerWidth,innerHeight*16/9),st=$('stage');st.style.width=sw+'px';st.style.height=sw*9/16+'px';st.style.fontSize=sw/64+'px';
 const dpr=Math.min(window.devicePixelRatio||1,1.5);cv.width=W=Math.round(sw*dpr);cv.height=H=Math.round(sw*(innerHeight>innerWidth&&document.documentElement.classList.contains("mobileGeo")?950/1446:9/16)*dpr);K=W/1446;
 if(ip){
   W=cv.width=Math.round(cv.clientWidth*dpr);H=cv.height=Math.round(cv.clientHeight*dpr);
   const tall=H>W;
   K=tall?W/1270:Math.min(W/1446,H/780);
   ky=H/(tall?973:890);
   ox=(W-1446*K)/2;
 }}
if(ip)new ResizeObserver(resize).observe(cv);
/* ---------- Keadaan permainan ---------- */
let G=null;
const base=()=>14*KES[SET.kes].v*SET.v*(1+.02*(G?G.gates:0));
const gapD=()=>(12+R()*3)*14*KES[SET.kes].v*SET.v*SET.g;
function nova(){G={state:'run',P:0,cv:0,lx:0,tl:0,bx:0,jy:0,jv:0,sl:0,sq:0,dir:0,dirT:0,bear:.8,hearts:3,inv:0,hitT:0,shake:0,score:0,coins:0,hits:0,gates:0,correct:0,items:[],pt:[],t:0,runT:0,boost:0,bpend:false,zone:0,zprev:0,zf:1,gateD:0,gateSp:false,fin:null,finT:0,fence:0,log:[],nsp:24,pf:[-1,0,1],cur:null,saved:false,seg0:0,ot:0,shown:false};G.gateD=gapD()}
function coinPush(D,l,h,ty){if(D>0)G.items.push({k:'c',D,l,h,ty:ty||0})}
function fila(D){
 const dens=KES[SET.kes].d*SET.d,n=(G.gates>0||G.nsp>40)&&R()<.32*dens?2:1;let free;
 if(n===2){const cs=[-1,0,1].filter(c=>G.pf.some(f=>Math.abs(f-c)<=1));free=[cs[Math.floor(R()*cs.length)]]}else{const o=Math.floor(R()*3)-1;free=[-1,0,1].filter(x=>x!==o)}
 G.pf=free;
 [-1,0,1].forEach(l=>{if(free.indexOf(l)<0){const nm=PILIH[Math.floor(R()*PILIH.length)];G.items.push({k:'o',n:nm,D,l,ph:R()*6});
  if(OS[nm].t==='l'&&R()<.4)[-2,-1,0,1,2].forEach((o,i)=>coinPush(D+o,l,[.5,.8,.9,.8,.5][i],i))}});
 const nx=D+Math.max(11,(15+R()*4)/dens),a=D+4,len=nx-D-8,r=R(),c1=[-1,0,1][Math.floor(R()*3)],ty=Math.floor(R()*6);
 if(r<.35){for(let i=0;i<5;i++)coinPush(a+i*Math.min(2.2,len/4),c1,0,ty)}
 else if(r<.6){const c2=c1<=0?c1+1:c1-1;for(let i=0;i<5;i++)coinPush(a+i*len/4,i%2?c2:c1,0,ty)}
 else if(r<.8){for(let i=0;i<6;i++)coinPush(a+i*len/5,c1,Math.sin(Math.PI*i/5)*.9,ty)}
 else{[-1,0,1].forEach(l=>{coinPush(a,l,0,ty);coinPush(a+2.4,l,0,ty)})}
 G.nsp=nx}
/* ---------- Kawalan ---------- */
function act(a){const g=G;if(!g||g.state!=='run')return;
 if(a==='L'&&g.tl>-1){g.tl--;g.dir=-1;g.dirT=.3;SFX.lorong()}
 else if(a==='R'&&g.tl<1){g.tl++;g.dir=1;g.dirT=.3;SFX.lorong()}
 else if(a==='J'&&g.jy<=.01){g.sl=0;g.jv=6.4;g.jy=.001;SFX.lompat()}
 else if(a==='D'){if(g.jy>.02){g.jv=-14;g.sq=.5}else g.sl=.7}}
const KEYS={ArrowLeft:'L',a:'L',A:'L',ArrowRight:'R',d:'R',D:'R',ArrowUp:'J',w:'J',W:'J',' ':'J',ArrowDown:'D',s:'D',S:'D'};
addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='p'||e.key==='P'){if(G&&document.activeElement.tagName!=='INPUT'){G.state==='run'?jeda():G.state==='pause'&&sambung()}return}
 const a=KEYS[e.key];if(a&&G&&G.state==='run'){e.preventDefault();act(a)}else if(e.key===' '&&document.activeElement.tagName!=='INPUT')e.preventDefault()});
let sw=null;const stg=$('stage');
stg.addEventListener('pointerdown',e=>{if(e.target.closest('button,input,select'))return;sw=[e.clientX,e.clientY]});
stg.addEventListener('pointerup',e=>{if(!sw)return;const dx=e.clientX-sw[0],dy=e.clientY-sw[1];sw=null;if(Math.max(Math.abs(dx),Math.abs(dy))<28)return;
 act(Math.abs(dx)>Math.abs(dy)?(dx<0?'L':'R'):(dy<0?'J':'D'))});
document.querySelectorAll('#pad button').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();ac();act(b.dataset.a)}));
/* ---------- Kemas kini ---------- */
function upd(dt){const g=G;g.t+=dt;g.inv=Math.max(0,g.inv-dt);g.hitT=Math.max(0,g.hitT-dt);g.shake=Math.max(0,g.shake-dt);g.dirT=Math.max(0,g.dirT-dt);g.zf=Math.min(1,g.zf+dt/1.5);
 g.bx+=(g.lx-g.bx)*cl(dt*4,0,1);g.lx+=(g.tl-g.lx)*cl(dt*14,0,1);
 if(g.jy>0||g.jv>0){g.jv-=18*dt;g.jy+=g.jv*dt;if(g.jy<=0){g.jy=0;g.jv=0;if(g.sq>0){g.sl=.7;g.sq=0}}}
 g.sq=Math.max(0,g.sq-dt);g.sl=Math.max(0,g.sl-dt);
 if(g.state==='run'){
  g.runT+=dt;if(g.boost>0){g.boost-=dt;if(g.boost<=0){g.boost=0;g.inv=Math.max(g.inv,.6)}}
  g.bear=Math.min(1,g.bear+dt*.02);
  let tv=base()*(g.boost>0?1.5:1)*(.3+.7*Math.min(1,g.runT/1.2));
  const gt=g.items.find(i=>i.k==='g'&&!i.ans);
  if(gt){const d=gt.D-g.P;tv*=cl((d-13)/9,.06,1);if(d<=13.15){g.cv=0;bukaKuiz(gt);return}}
  g.cv+=(tv-g.cv)*Math.min(1,dt*4);g.P+=g.cv*dt;g.score+=g.cv*dt*.2;
  if(g.gates<5&&!g.gateSp&&g.gateD-g.P<=36){g.items.push({k:'g',D:g.gateD,i:g.gates,ans:false});g.gateSp=true}
  if(g.gates<5)while(g.nsp<g.P+36&&g.nsp<g.gateD-14)fila(g.nsp);
  for(const it of g.items){const d=it.D-g.P;
   if(it.k==='o'&&!it.chk&&d<.35&&d>-1.2){it.chk=1;if(Math.abs(g.lx-it.l)<.62){const o=OS[it.n];const ok=o.t==='l'?g.jy>.4:o.t==='s'?g.sl>0:false;if(!ok)kena(it)}}
   else if(it.k==='c'&&!it.got&&Math.abs(d)<.8&&Math.abs(g.lx-it.l)<.6&&Math.abs(g.jy-it.h)<.75){it.got=1;g.coins++;g.score+=10;SFX.koin();for(let i=0;i<4;i++)g.pt.push({t:'y',x:X(g.lx,SP),y:Y(SP)-UNIT*SP*K*.3,vx:(R()-.5)*160*K,vy:-R()*140*K,l:0,m:.5,c:'#ffd95a',sz:5*K,r:R()*6})}
   else if(it.k==='f'&&d<=-.3&&g.state==='run'){g.state='fin';g.finT=0;SFX.menang();confeti()}}
  g.items=g.items.filter(i=>!i.got&&i.D-g.P>-9);
  if(g.boost>0)for(let i=0;i<2;i++)trail();
 }else if(g.state==='fin'){g.cv*=Math.pow(.03,dt);g.P+=g.cv*dt;g.finT+=dt;g.fence=Math.min(1,g.fence+dt/1.1);if(g.finT>3&&!g.shown){g.shown=true;menang()}}
 else if(g.state==='over'){g.cv*=Math.pow(.02,dt);g.P+=g.cv*dt;g.ot+=dt;if(g.ot>1.3&&!g.shown){g.shown=true;tamat()}}
 g.pt=g.pt.filter(p=>{p.l+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=dt*4;return p.l<p.m});}
function kena(it){const g=G;if(g.boost>0||g.inv>0)return;it.hit=1;g.hits++;if(!SET.latih)g.hearts--;g.inv=1.5;g.hitT=.45;g.shake=.3;g.bear=Math.max(0,g.bear-.3);SFX.hentak();setTimeout(SFX.beruang,150);
 if(g.hearts<=0){g.state='over';g.ot=0;g.bear=0}}
function trail(){const g=G,x=X(g.lx,SP),y=Y(SP),u=UNIT*SP*K,r=R();
 if(r<.4)g.pt.push({t:'l',x:x+(R()-.5)*u*.5,y:y-u*R()*.6,vx:(R()-.5)*60*K,vy:260*K,l:0,m:.5,c:R()<.5?'#a9cf8c':'#8ec5ee',sz:u*.05,r:R()*6});
 else if(r<.7)g.pt.push({t:'s',x:x+(R()-.5)*u*.7,y:y-u*R()*.8,vx:0,vy:200*K,l:0,m:.5,c:['#f06aa6','#5a9be8','#a77be0'][Math.floor(R()*3)],sz:u*.035,r:R()*6});
 else g.pt.push({t:'z',x:x+(R()-.5)*u*.9,y:y-u*(.3+R()*.7),vx:0,vy:420*K,l:0,m:.3,c:'rgba(140,190,240,.7)',sz:u*.18,r:0})}
function confeti(){const c=['#f5a9c4','#a9d4f5','#b9e6a0','#ffe28a','#cdb8f0'];for(let i=0;i<150;i++)G.pt.push({t:'k',x:R()*W,y:-R()*H*.4,vx:(R()-.5)*80*K,vy:(90+R()*160)*K,l:0,m:4,c:c[i%5],sz:(5+R()*6)*K,r:R()*6})}
/* ---------- Kuiz ---------- */
function bukaKuiz(gt){G.state='quiz';G.cur=gt;const Q=pickQ(gt.i);G.q=Q;G.ans=false;
 $('kJ').textContent='Gerbang '+(gt.i+1)+' – '+ZN[gt.i];$('kS').textContent=Q.s;const kc=$('kC');
 const ki=$('kI');if(Q.i){ki.src='assets/img/kuiz/'+Q.i+'.png';ki.style.display=''}else ki.style.display='none';
 if(Q.d){kc.style.display='';lukisSoal(kc.getContext('2d'),420,220,Q.d)}else kc.style.display='none';
 const ko=$('kO');ko.innerHTML='';ko.classList.toggle('gb',Q.opts.some(o=>o.im));
 Q.opts.forEach(o=>{const b=document.createElement('button');b.className='btn';if(o.im){const im=new Image();im.src='assets/img/kuiz/'+o.im+'.png';im.alt=o.t;im.className='o';b.appendChild(im);b.setAttribute('aria-label',o.t)}else{if(o.ic){const im=new Image();im.src=ikonURL(o.ic);im.alt='';b.appendChild(im)}b.appendChild(document.createTextNode(o.t))}b.onclick=()=>jawab(o,b);ko.appendChild(b)});
 $('kM').textContent='';$('kE').textContent='';$('kT').classList.add('hid');skrin('kuiz')}
function jawab(o,b){if(G.ans)return;G.ans=true;const Q=G.q;[...$('kO').children].forEach((x,i)=>{x.disabled=true;if(Q.opts[i].ok)x.classList.add('ok')});
 if(o.ok){G.coins+=50;G.score+=200;G.correct++;G.bpend=true;$('kM').textContent='Tepat sekali! Kuasa Pecutan diaktifkan!';SFX.betul()}
 else{b.classList.add('no');G.bear=Math.max(0,G.bear-.2);$('kM').textContent='Belum tepat. Mari lihat jawapan yang betul.';SFX.salah()}
 G.log.push({g:G.cur.i+1,s:Q.s,pil:o.t,btul:Q.opts.find(x=>x.ok).t,ok:o.ok,e:Q.e});$('kE').textContent=Q.e;$('kT').classList.remove('hid')}
$('kT').onclick=()=>{const g=G,gt=g.cur;gt.ans=true;g.gates++;g.seg0=g.P;hideAll();g.state='run';
 if(g.bpend){g.boost=5;g.bear=1;g.bpend=false}
 g.nsp=Math.max(g.nsp,gt.D+16);
 if(g.gates<5){g.zprev=g.zone;g.zone=g.gates;g.zf=0;g.gateD=g.P+gapD();g.gateSp=false;toast('Kawasan baharu: '+ZN[g.zone])}
 else{g.fin={D:g.P+130};g.items.push({k:'f',D:g.fin.D});for(let i=0;i<34;i++)coinPush(g.P+16+i*3.2,Math.sin(i*.5),0,i);toast('Lima cabaran selesai! Teruskan ke garisan penamat!')}}
/* ---------- Lukisan ---------- */
function zimg(i,a){const m=IM['zon'+(i+1)];if(!m||!m.width)return;cx.globalAlpha=a;
if(ip){
 const x=i===2?-167.6:0,y=i===2?-35.7:0,w=i===2?1805.8:1446,h=i===2?1016:1087;
 const paint=()=>cx.drawImage(m,ox+x*K,y*ky,w*K,h*ky);
 paint();
 // Continue the forest at both edges without changing lane coordinates.
 if(ox>0.5)for(const edge of [ox,W-ox]){
   cx.save();cx.beginPath();cx.rect(edge===ox?0:edge-1,0,ox+1,H);cx.clip();
   cx.translate(2*edge,0);cx.scale(-1,1);paint();cx.restore();
 }
 cx.globalAlpha=1;return;
}
if(i===2)cx.drawImage(m,-167.6*K,-35.7*K,1805.8*K,1016*K);else cx.drawImage(m,0,0,1446*K,1087*K);cx.globalAlpha=1}
function bands(){const sp=8,j0=Math.floor((G.P-4)/sp);
 for(let j=j0;j<j0+8;j++)for(let q=0;q<2;q++){const d=j*sp+q*4-G.P;if(d<-3||d>36)continue;const a=sOf(d),b=sOf(d+3.4);if(a>1.4)continue;
  cx.fillStyle=q?'rgba(255,238,200,.09)':'rgba(140,80,30,.10)';cx.beginPath();cx.moveTo(X(-1.5,a),Y(a));cx.lineTo(X(1.5,a),Y(a));cx.lineTo(X(1.5,b),Y(b));cx.lineTo(X(-1.5,b),Y(b));cx.fill()}}
function shadow(x,y,w,a){cx.fillStyle='rgba(70,45,20,'+a+')';cx.beginPath();cx.ellipse(x,y,w,w*.22,0,0,7);cx.fill()}
function dItem(it){const d=it.D-G.P,s=sOf(d);if(s<.1||d>40)return;const al=cl((s-.12)/.05,0,1),x=X(it.l||0,s),y=Y(s),lw=LW(s),u=UNIT*s*K;cx.globalAlpha=al*(it.hit?.5:1);
 if(it.k==='o'){const m=IM[it.n],o=OS[it.n];if(!m)return;const w=lw*o.w,h=w*m.height/m.width;let by=y,bob=0;if(o.t==='s')by-=u*.42;
  if(o.a===1)bob=Math.abs(Math.sin(G.t*4+it.ph))*u*.03;if(o.a===2)bob=Math.abs(Math.sin(G.t*3+it.ph))*u*.16;
  shadow(x,y,w*.42,.22*cx.globalAlpha);cx.drawImage(m,x-w/2,by-h-bob,w,h)}
 else if(it.k==='c'){const c=COINS[it.ty%6],wd=lw*.36,sx=.55+.45*Math.abs(Math.cos(G.t*3+it.D)),yy=y-u*.16-it.h*u*.42;cx.save();cx.translate(x,yy);cx.scale(sx,1);cx.drawImage(c,-wd/2,-wd/2,wd,wd);cx.restore()}
 else if(it.k==='g'){const m=IM['g'+(it.i+1)],w=lw*3.6,h=w*.42;if(m)cx.drawImage(m,x-w/2,y-h,w,h)}
 else if(it.k==='f'){const m=IM.penamat,w=lw*3.3,h=w*.5;if(G.state==='fin')cx.globalAlpha=Math.max(0,1-G.finT/1.2);if(m)cx.drawImage(m,x-w/2,y-h,w,h);
  if(cx.globalAlpha>0&&d>-.4){cx.globalAlpha=al;cx.fillStyle='#2b3a6b';cx.font=(w*.035)+'px Jua,sans-serif';cx.textAlign='center';cx.fillText('TAMAT – ZON SELAMAT',x,y-h*.14)}}
 cx.globalAlpha=1}
function dPlayer(){const g=G,s=SP,x=X(g.lx,s),yg=Y(s),u=UNIT*s*K;let f;
 if(g.state==='over'||g.hitT>0)f=10;else if(g.state==='fin')f=11;else if(g.state!=='run')f=0;else if(g.sl>0)f=6;else if(g.jy>.02)f=5;else if(g.boost>0)f=9;else if(g.dirT>0)f=g.dir<0?7:8;else f=1+Math.floor(g.t*10)%4;
 const m=SPR[SET.av][f];if(!m)return;const h=u,w=h*m.width/m.height,yy=yg-g.jy*.4*u;
 shadow(x,yg,w*.3*(1-.4*Math.min(1,g.jy)),.25);
 if(g.boost>0){cx.fillStyle='rgba(150,200,255,'+(.2+.08*Math.sin(g.t*12))+')';cx.beginPath();cx.ellipse(x,yy-h*.45,w*.6,h*.6,0,0,7);cx.fill()}
 if(g.inv>0&&!g.boost&&Math.floor(g.t*14)%2)cx.globalAlpha=.45;cx.drawImage(m,x-w/2,yy-h,w,h);cx.globalAlpha=1}
function dBear(){const g=G;if(!BR[0])return;const bd=1.3+1.1*g.bear,s=sOf(-bd),u=UNIT*s*K,x=X(g.bx,s),y=Y(s);
 const f=g.state==='run'?1+Math.floor(g.t*(g.boost>0?7:10))%6:g.state==='fin'?7:0,m=BR[f]||BR[0],h=u*.62,w=h*m.width/m.height;shadow(x,y,w*.35,.22);cx.drawImage(m,x-w/2,y-h,w,h)}
function dFence(){const g=G,s=.71,y=Y(s),u=UNIT*s*K,h=u*.45,c=X(0,s),xl=X(-1.55,s),xr=X(1.55,s),a=xl+(c-xl)*g.fence,b=xr-(xr-c)*g.fence;
 const leaf=(p,q)=>{if(Math.abs(q-p)<2)return;cx.fillStyle='#c8935a';cx.fillRect(Math.min(p,q),y-h,Math.abs(q-p),h);cx.fillStyle='#9a6a3e';[.2,.55,.85].forEach(r=>cx.fillRect(Math.min(p,q),y-h*r-h*.05,Math.abs(q-p),h*.1));
  cx.strokeStyle='#7a5532';cx.lineWidth=2*K;cx.strokeRect(Math.min(p,q),y-h,Math.abs(q-p),h)};
 leaf(xl,a);leaf(b,xr);cx.fillStyle='#7a5532';cx.fillRect(xl-u*.05,y-h*1.15,u*.1,h*1.15);cx.fillRect(xr-u*.05,y-h*1.15,u*.1,h*1.15)}
function dPart(){G.pt.forEach(p=>{cx.globalAlpha=1-p.l/p.m;cx.fillStyle=cx.strokeStyle=p.c;
 if(p.t==='k'){cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillRect(-p.sz,-p.sz/2,p.sz*2,p.sz);cx.restore()}
 else if(p.t==='l'){cx.beginPath();cx.ellipse(p.x,p.y,p.sz*1.6,p.sz*.8,p.r,0,7);cx.fill()}
 else if(p.t==='s'){cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.lineWidth=2*K;cx.strokeRect(-p.sz,-p.sz,p.sz*2,p.sz*2);cx.restore()}
 else if(p.t==='z'){cx.lineWidth=3*K;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x,p.y+p.sz);cx.stroke()}
 else{cx.beginPath();cx.arc(p.x,p.y,p.sz,0,7);cx.fill()}});cx.globalAlpha=1}
function draw(){cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,W,H);if(!G)return;const g=G;cx.save();
 if(g.shake>0){const m=10*K*g.shake/.3;cx.translate((R()-.5)*m,(R()-.5)*m)}
 zimg(g.zprev,1);if(g.zf<1||g.zprev!==g.zone)zimg(g.zone,g.zf);bands();
 const L=g.items.map(i=>({D:i.D,i}));L.push({D:g.P,p:1});L.push({D:g.P-(1.3+1.1*g.bear),b:1});if(g.fence>0)L.push({D:g.P-1.27,f:1});
 L.sort((a,b)=>b.D-a.D).forEach(o=>o.p?dPlayer():o.b?dBear():o.f?dFence():dItem(o.i));dPart();cx.restore()}
/* ---------- HUD ---------- */
const cache={};const setT=(id,v,html)=>{if(cache[id]!==v){cache[id]=v;$(id)[html?'innerHTML':'textContent']=v}};
function hud(){const g=G;setT('hS',String(Math.round(g.score)).padStart(6,'0'));setT('hC',String(g.coins));setT('hG','Gerbang Geometri: '+g.gates+'/5');
 setT('hH','♥'.repeat(Math.max(0,g.hearts))+'<span class="x">'+'♥'.repeat(3-Math.max(0,g.hearts))+'</span>',1);
 $('bB').style.width=Math.round(g.bear*100)+'%';$('bK').style.width=Math.round(g.boost/5*100)+'%';
 let p;if(g.gates<5)p=(g.gates+cl((g.P-g.seg0)/Math.max(1,g.gateD-g.seg0),0,1))/5*.85;else p=.85+.15*cl((g.P-g.seg0)/Math.max(1,(g.fin?g.fin.D:1)-g.seg0),0,1);$('bP').style.width=Math.round(p*100)+'%'}
let tt=0;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}
/* ---------- Skrin ---------- */
const hideAll=()=>document.querySelectorAll('.skrin').forEach(s=>s.classList.remove('on'));
function skrin(id){hideAll();$(id).classList.add('on')}
const touchOn=()=>SET.touch==='1'||(SET.touch==='auto'&&('ontouchstart' in window||navigator.maxTouchPoints>0));
function mula(){ac();nova();$('hud').classList.remove('hid');$('hL').classList.toggle('hid',!SET.latih);$('pad').classList.toggle('hid',!touchOn());hideAll();for(const k in cache)delete cache[k]}
function jeda(){if(!G||G.state!=='run')return;G.state='pause';$('jBunyi').textContent='Bunyi: '+(SET.snd?'Hidup':'Senyap');skrin('jeda')}
function sambung(){if(G&&G.state==='pause'){G.state='run';hideAll()}}
function keMenu(){G=null;$('hud').classList.add('hid');skrin('menu')}
const fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
function simpanRek(){if(G.saved)return false;G.saved=true;const k=SET.latih?'argeo_lat':'argeo_biasa',a=rek(k);
 a.push({n:SET.nama||'Peneroka',s:Math.round(G.score),qc:G.correct,qn:G.log.length,c:G.coins,k:SET.kes,d:new Date().toLocaleDateString('ms-MY'),t:G.gates>=5&&G.state!=='over'});
 a.sort((x,y)=>y.s-x.s);try{localStorage.setItem(k,JSON.stringify(a.slice(0,10)))}catch(e){}return true}
function tamat(){$('hud').classList.add('hid');simpanRek();G.back='tamat';
 $('tSt').innerHTML='<b>Markah sementara:</b> '+Math.round(G.score)+'<br><b>Syiling terkumpul:</b> '+G.coins+'<br><b>Gerbang selesai:</b> '+G.gates+' daripada 5<br><b>Jawapan betul:</b> '+G.correct+' daripada '+G.log.length+' soalan dijawab';skrin('tamat')}
function menang(){$('hud').classList.add('hid');G.back='menang';const pc=Math.round(G.correct/5*100),l=G.correct>=5?'juara':G.correct>=3?'pakar':'peneroka';
 const nm={juara:'Juara Rimba Geometri',pakar:'Pakar Geometri',peneroka:'Peneroka Rimba'}[l];
 if(IM[l])$('mLen').src=IM[l].src;
 $('mSt').innerHTML='<b>Lencana:</b> '+nm+'<br><b>Markah akhir:</b> '+Math.round(G.score)+'<br><b>Jumlah syiling:</b> '+G.coins+'<br><b>Jawapan betul:</b> '+G.correct+' daripada 5<br><b>Peratus kuiz:</b> '+pc+'%<br><b>Hati berbaki:</b> '+G.hearts+'<br><b>Tempoh larian:</b> '+fmt(G.runT)+'<br><b>Halangan dilanggar:</b> '+G.hits;
 $('mSimpan').disabled=false;$('mSimpan').textContent='Simpan Pencapaian';skrin('menang')}
function semak(){const s=$('sL');s.innerHTML='';if(!G.log.length)s.textContent='Belum ada soalan dijawab.';
 G.log.forEach(r=>{const d=document.createElement('div');d.innerHTML='<b>Gerbang '+r.g+':</b> '+r.s+'<br>Jawapan anda: '+r.pil+(r.ok?' ✔':' ✘ — Jawapan betul: '+r.btul)+'<br><i>'+r.e+'</i>';s.appendChild(d)});skrin('semak')}
function jadual(k){const a=rek(k),t=$('jadual');$('tB').classList.toggle('on2',k==='argeo_biasa');$('tL').classList.toggle('on2',k==='argeo_lat');
 t.innerHTML=a.length?'<table><tr><th>#</th><th>Nama</th><th>Markah</th><th>Kuiz</th><th>Syiling</th><th>Tahap</th><th>Tarikh</th><th>Status</th></tr>'+a.map((r,i)=>'<tr><td>'+(i+1)+'</td><td>'+r.n.replace(/</g,'&lt;')+'</td><td>'+r.s+'</td><td>'+r.qc+'/'+r.qn+'</td><td>'+r.c+'</td><td>'+r.k+'</td><td>'+r.d+'</td><td>'+(r.t?'Tamat':'Belum tamat')+'</td></tr>').join('')+'</table>':'<p>Belum ada rekod.</p>'}
/* ---------- Pengikatan butang ---------- */
document.querySelectorAll('[data-ke]').forEach(b=>b.onclick=()=>{simpan();skrin(b.dataset.ke)});
$('mMula').onclick=mula;$('mAv').onclick=()=>{pilAv();skrin('avatar')};$('mCara').onclick=()=>skrin('cara');$('mCapai').onclick=()=>{jadual('argeo_biasa');skrin('capai')};
$('mDunia').onclick=$('mKembali').onclick=()=>{location.href='../dunia-permainan.html'};
$('tB').onclick=()=>jadual('argeo_biasa');$('tL').onclick=()=>jadual('argeo_lat');
$('mGuru').onclick=()=>{$('gKes').value=SET.kes;$('gV').value=SET.v;$('gD').value=SET.d;$('gG').value=SET.g;$('gS').value=SET.snd?'1':'0';$('gT').value=SET.touch==='auto'?'auto':SET.touch;$('gL').value=SET.latih?'1':'0';$('gPadam').textContent='Padam Semua Rekod';skrin('guru')};
[['gKes','kes'],['gV','v',1],['gD','d',1],['gG','g',1]].forEach(([i,k,n])=>$(i).onchange=e=>{SET[k]=n?+e.target.value:e.target.value;simpan()});
$('gS').onchange=e=>{SET.snd=e.target.value==='1';simpan()};$('gT').onchange=e=>{SET.touch=e.target.value;simpan()};$('gL').onchange=e=>{SET.latih=e.target.value==='1';simpan()};
$('gPadam').onclick=()=>{if($('gPadam').dataset.s){try{localStorage.removeItem('argeo_biasa');localStorage.removeItem('argeo_lat')}catch(e){}$('gPadam').textContent='Rekod dipadam';delete $('gPadam').dataset.s;toast('Semua rekod telah dipadam.')}else{$('gPadam').dataset.s=1;$('gPadam').textContent='Tekan sekali lagi untuk padam'}};
function pilAv(){document.querySelectorAll('.kad').forEach(k=>k.classList.toggle('sel',k.dataset.av===SET.av));$('nama').value=SET.nama}
document.querySelectorAll('.kad').forEach(k=>k.onclick=()=>{SET.av=k.dataset.av;pilAv();simpan()});$('nama').oninput=e=>{SET.nama=e.target.value.trim();simpan()};
$('bJeda').onclick=jeda;$('jSam').onclick=sambung;$('jMain').onclick=mula;$('jMenu').onclick=keMenu;
const bunyi=()=>{SET.snd=!SET.snd;simpan();$('bBunyi').textContent=SET.snd?'♪':'✕';$('jBunyi').textContent='Bunyi: '+(SET.snd?'Hidup':'Senyap')};
$('bBunyi').onclick=bunyi;$('jBunyi').onclick=bunyi;
$('tCuba').onclick=mula;$('tMenu').onclick=keMenu;$('tSemak').onclick=semak;$('mMain').onclick=mula;$('mSemak').onclick=semak;$('sTutup').onclick=()=>skrin(G&&G.back||'menu');
$('mSimpan').onclick=()=>{if(simpanRek())toast('Pencapaian disimpan.');$('mSimpan').disabled=true;$('mSimpan').textContent='Telah Disimpan'};
document.addEventListener('visibilitychange',()=>{if(document.hidden)jeda()});addEventListener('resize',resize);
/* ---------- Gelung utama (satu gelung sahaja) ---------- */
let last=performance.now();
function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!G){cx.clearRect(0,0,W,H);return}
 if(G.state==='run'||G.state==='fin'||G.state==='over')upd(dt);draw();hud()}
resize();$('bBunyi').textContent=SET.snd?'♪':'✕';$('hCi').src=COINS[0].toDataURL();
$('mMula').disabled=true;$('mMula').textContent='Memuatkan...';
muatSemua().then(()=>{['piramid','tisu','khemah','tin','topi','bola'].forEach(n=>{new Image().src='assets/img/kuiz/'+n+'.png'});$('mMula').disabled=false;$('mMula').textContent='Mula Berlari'});
requestAnimationFrame(loop);
