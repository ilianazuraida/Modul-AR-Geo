'use strict';
/* Larian Rimba Geometri: bank soalan (50 soalan, 10 setiap gerbang) + lukisan bentuk geometri */
const COL={kubus:'#a77be0',kuboid:'#5a9be8',prisma:'#f06aa6',silinder:'#7cc85a',kon:'#f5a03c',sfera:'#4a86e8',piramid:'#ec7a96'};
const sh=(h,f)=>{const n=parseInt(h.slice(1),16);return'rgb('+[n>>16,n>>8&255,n&255].map(v=>Math.min(255,Math.round(v*f))).join(',')+')'};
function lukisBentuk(c,t,x,y,r){
  const f=COL[t];c.save();c.translate(x,y);c.scale(r,r);c.lineWidth=.05;c.lineJoin='round';
  const P=(p,col)=>{c.beginPath();p.forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0],q[1]));c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='rgba(60,35,20,.6)';c.stroke()};
  if(t=='kubus'){P([[-.6,-.25],[.2,-.25],[.2,.55],[-.6,.55]],f);P([[-.6,-.25],[-.2,-.6],[.6,-.6],[.2,-.25]],sh(f,1.2));P([[.2,-.25],[.6,-.6],[.6,.2],[.2,.55]],sh(f,.75))}
  else if(t=='kuboid'){P([[-.85,-.15],[.35,-.15],[.35,.5],[-.85,.5]],f);P([[-.85,-.15],[-.45,-.5],[.75,-.5],[.35,-.15]],sh(f,1.2));P([[.35,-.15],[.75,-.5],[.75,.15],[.35,.5]],sh(f,.75))}
  else if(t=='prisma'){P([[-.7,.5],[-.1,-.4],[.2,-.6],[-.4,.3]],sh(f,1.2));P([[-.1,-.4],[.5,.5],[.8,.3],[.2,-.6]],sh(f,.75));P([[-.7,.5],[-.1,-.4],[.5,.5]],f)}
  else if(t=='silinder'){c.fillStyle=f;c.beginPath();c.ellipse(0,.4,.5,.2,0,0,7);c.fill();c.fillRect(-.5,-.4,1,.8);c.beginPath();c.ellipse(0,.4,.5,.2,0,0,3.15);c.fillStyle=f;c.fill();c.stroke();c.beginPath();c.moveTo(-.5,-.4);c.lineTo(-.5,.4);c.moveTo(.5,-.4);c.lineTo(.5,.4);c.stroke();c.beginPath();c.ellipse(0,-.4,.5,.2,0,0,7);c.fillStyle=sh(f,1.25);c.fill();c.stroke()}
  else if(t=='kon'){c.beginPath();c.ellipse(0,.4,.55,.2,0,0,7);c.fillStyle=sh(f,.85);c.fill();c.stroke();P([[-.55,.4],[0,-.65],[.55,.4]],f);c.beginPath();c.ellipse(0,.4,.55,.2,0,0,3.15);c.fillStyle=f;c.fill();c.stroke()}
  else if(t=='sfera'){const g=c.createRadialGradient(-.2,-.25,.05,0,0,.65);g.addColorStop(0,sh(f,1.5));g.addColorStop(1,sh(f,.85));c.beginPath();c.arc(0,0,.62,0,7);c.fillStyle=g;c.fill();c.stroke()}
  else{P([[-.7,.4],[.1,.55],[0,-.6]],sh(f,1.15));P([[.1,.55],[.7,.25],[0,-.6]],sh(f,.8))}
  c.restore()}
function koin(t,n){const k=document.createElement('canvas');k.width=k.height=n;const c=k.getContext('2d'),m=n/2;
  const g=c.createRadialGradient(m*.8,m*.7,n*.05,m,m,m);g.addColorStop(0,'#ffe98a');g.addColorStop(1,'#f0a320');
  c.beginPath();c.arc(m,m,m-2,0,7);c.fillStyle=g;c.fill();c.lineWidth=n*.07;c.strokeStyle='#d58a12';c.stroke();
  c.beginPath();c.arc(m,m,m*.78,0,7);c.lineWidth=n*.025;c.strokeStyle='rgba(180,110,10,.55)';c.stroke();
  lukisBentuk(c,t,m,m,m*.62);return k}
const IKON={};function ikonURL(t){return IKON[t]||(IKON[t]=(()=>{const k=document.createElement('canvas');k.width=k.height=72;lukisBentuk(k.getContext('2d'),t,36,36,32);return k.toDataURL()})())}
function lukisBentang(c,w,h,k){
  const A=[];const R=(x,y,a,b,col)=>A.push([[[x,y],[x+a,y],[x+a,y+b],[x,y+b]],col]);
  if(k=='kubus'){[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]].forEach(p=>R(p[0],p[1],1,1,'#c9a8f0'))}
  else if(k=='kuboid'){R(0,1,1,1.2,'#9cc4f4');R(1,1,2,1.2,'#7fb2ee');R(3,1,1,1.2,'#9cc4f4');R(4,1,2,1.2,'#7fb2ee');R(1,0,2,1,'#b8d6f8');R(1,2.2,2,1,'#b8d6f8')}
  else{R(0,1,1.2,2,'#f7a6c8');R(1.2,1,1.2,2,'#f48db9');R(2.4,1,1.2,2,'#f7a6c8');A.push([[[1.2,1],[2.4,1],[1.8,-.04]],'#fbc8de']);A.push([[[1.2,3],[2.4,3],[1.8,4.04]],'#fbc8de'])}
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;A.forEach(a=>a[0].forEach(p=>{x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}));
  const s=Math.min(w*.9/(x1-x0),h*.9/(y1-y0));c.save();c.translate((w-(x1-x0)*s)/2-x0*s,(h-(y1-y0)*s)/2-y0*s);c.scale(s,s);c.lineWidth=.04;c.strokeStyle='#7a5532';
  A.forEach(a=>{c.beginPath();a[0].forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0],q[1]));c.closePath();c.fillStyle=a[1];c.fill();c.stroke()});c.restore()}
function lukisSimetri(c,w,h,s,ang){
  const r=Math.min(w,h)*.36,a=ang*Math.PI/180,co=Math.cos(a),si=Math.sin(a),T=p=>[w/2+r*(p[0]*co-p[1]*si),h/2+r*(p[0]*si+p[1]*co)];
  const pts=s=='tri'?[[0,-.95],[.8,.75],[-.8,.75]]:[[0,-1],[.6,-.2],[0,.8],[-.6,-.2]];
  c.beginPath();pts.map(T).forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0],q[1]));c.closePath();c.fillStyle=s=='tri'?'#f6a6c6':'#9fd3f2';c.fill();c.lineWidth=3;c.strokeStyle='#7a5532';c.stroke();
  const p=T([0,-1.25]),q=T([0,1.1]);c.setLineDash([9,7]);c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.strokeStyle='#d6402f';c.lineWidth=3.5;c.stroke();c.setLineDash([])}
function lukisPoligon(c,w,h,n){const r=Math.min(w,h)*.4;c.beginPath();for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n;c[i?'lineTo':'moveTo'](w/2+r*Math.cos(a),h/2+r*Math.sin(a))}c.closePath();c.fillStyle='#bfe3a8';c.fill();c.lineWidth=4;c.strokeStyle='#6a8a4a';c.stroke()}
function lukisSoal(c,w,h,d){c.clearRect(0,0,w,h);if(d[0]=='net')lukisBentang(c,w,h,d[1]);else if(d[0]=='sim')lukisSimetri(c,w,h,d[1],d[2]);else if(d[0]=='pol')lukisPoligon(c,w,h,d[1])}
const sf=a=>{for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const q=(s,o,e,d,i)=>({s,o,e,d:d||null,i});
const PN={5:'Pentagon',6:'Heksagon',7:'Heptagon',8:'Oktagon'};
const SIM=[['tri',0],['tri',90],['tri',45],['tri',135],['kit',0],['kit',90],['kit',45],['kit',135],['tri',180],['kit',270]];
const sim=([s,a])=>()=>{const m=a%180,n=m==0?'Menegak':m==90?'Melintang':'Serong';return q('Garis putus-putus ialah paksi simetri bagi bentuk ini. Apakah arah paksi simetri itu?',[n,...['Menegak','Melintang','Serong'].filter(x=>x!=n)],'Paksi simetri membahagikan bentuk kepada dua bahagian yang sama. Arah garis itu ialah '+n.toLowerCase()+'.',['sim',s,a])};
const BANK=[
 [ q('Berapakah bilangan bucu bagi sebuah kubus?',['8','6','12'],'Kubus mempunyai 8 bucu, 12 tepi dan 6 permukaan rata.'),
   q('Berapakah bilangan tepi bagi sebuah kubus?',['12','8','6'],'Kubus mempunyai 12 tepi yang sama panjang.'),
   q('Berapakah bilangan permukaan rata bagi sebuah kubus?',['6','8','12'],'Kubus mempunyai 6 permukaan rata berbentuk segi empat sama.'),
   q('Kotak tisu dalam gambar berbentuk kuboid. Berapakah bilangan bucu bagi sebuah kuboid?',['8','6','12'],'Kuboid mempunyai 8 bucu.',0,'tisu'),
   q('Berapakah bilangan tepi bagi sebuah kuboid?',['12','6','8'],'Kuboid mempunyai 12 tepi.'),
   q('Berapakah bilangan permukaan rata bagi sebuah kuboid?',['6','4','8'],'Kuboid mempunyai 6 permukaan rata berbentuk segi empat tepat.'),
   q('Berapakah bilangan bucu bagi sebuah prisma segi tiga?',['6','5','9'],'Prisma segi tiga mempunyai 6 bucu, 9 tepi dan 5 permukaan rata.'),
   q('Berapakah bilangan tepi bagi sebuah prisma segi tiga?',['9','6','12'],'Prisma segi tiga mempunyai 9 tepi.'),
   q('Khemah dalam gambar berbentuk prisma segi tiga. Berapakah bilangan permukaan rata bagi sebuah prisma segi tiga?',['5','3','6'],'Prisma segi tiga mempunyai 2 segi tiga dan 3 segi empat tepat, iaitu 5 permukaan rata.',0,'khemah'),
   q('Bentuk manakah mempunyai enam permukaan rata yang semuanya segi empat sama?',['Kubus|kubus','Kuboid|kuboid','Prisma segi tiga|prisma'],'Semua enam permukaan kubus ialah segi empat sama yang sama saiz.'),
   q('Tin dalam gambar berbentuk silinder. Berapakah bilangan permukaan rata bagi sebuah silinder?',['2','1','3'],'Silinder mempunyai 2 permukaan rata berbentuk bulat dan 1 permukaan melengkung.',0,'tin'),
   q('Topi parti dalam gambar berbentuk kon. Berapakah bilangan permukaan rata bagi sebuah kon?',['1','2','0'],'Kon mempunyai 1 permukaan rata (tapak bulat) dan 1 permukaan melengkung.',0,'topi'),
   q('Bola dalam gambar berbentuk sfera. Berapakah bilangan bucu bagi sebuah sfera?',['0','1','2'],'Sfera hanya mempunyai satu permukaan melengkung. Ia tiada bucu dan tiada tepi.',0,'bola')],
 [ q('Antara bentuk berikut, yang manakah bukan prisma?',['Silinder|silinder','Kubus|kubus','Prisma segi tiga|prisma'],'Silinder mempunyai permukaan melengkung, jadi bukan prisma.'),
   q('Antara bentuk berikut, yang manakah ialah prisma?',['Prisma segi tiga|prisma','Kon|kon','Sfera|sfera'],'Prisma mempunyai permukaan rata sahaja. Kon dan sfera mempunyai permukaan melengkung.'),
   q('Antara objek berikut, yang manakah berbentuk prisma?',['#tisu|Kotak tisu','#bola|Bola','#tin|Tin'],'Kotak tisu berbentuk kuboid, iaitu sejenis prisma. Bola ialah sfera dan tin ialah silinder.'),
   q('Antara objek berikut, yang manakah bukan prisma?',['#bola|Bola','#tisu|Kotak tisu','#khemah|Khemah'],'Bola berbentuk sfera. Sfera mempunyai permukaan melengkung, jadi bukan prisma.'),
   q('Prisma mempunyai dua muka hujung yang...',['sama bentuk dan sama saiz','berbeza saiz','berbentuk bulat sahaja'],'Dua muka hujung prisma sama bentuk dan sama saiz, dan dihubungkan oleh muka segi empat.'),
   q('Objek dalam gambar bukan prisma. Mengapakah?',['Kerana ia mempunyai satu puncak dan permukaan melengkung','Kerana ia mempunyai dua muka hujung yang sama','Kerana ia hanya mempunyai permukaan rata'],'Prisma tidak mempunyai puncak atau permukaan melengkung. Objek ini mempunyai satu puncak dan permukaan melengkung.',0,'topi'),
   q('Khemah dalam gambar menyerupai bentuk apa?',['Prisma segi tiga|prisma','Silinder|silinder','Kon|kon'],'Khemah itu menyerupai prisma segi tiga.',0,'khemah'),
   q('Antara bentuk berikut, yang manakah bukan prisma?',['Kon|kon','Kuboid|kuboid','Kubus|kubus'],'Kon mempunyai permukaan melengkung dan satu puncak, jadi bukan prisma.'),
   q('Tin dalam gambar bukan prisma. Mengapakah?',['Kerana tin mempunyai permukaan melengkung','Kerana tin mempunyai banyak bucu','Kerana tin tiada permukaan rata'],'Tin mempunyai permukaan melengkung. Prisma hanya mempunyai permukaan rata.',0,'tin'),
   q('Yang manakah ialah prisma?',['Kuboid|kuboid','Sfera|sfera','Silinder|silinder'],'Kuboid ialah prisma segi empat tepat.'),
   q('Bentuk dalam gambar bukan prisma. Mengapakah?',['Kerana muka sisinya bersegi tiga dan bertemu di satu puncak','Kerana ia mempunyai permukaan melengkung','Kerana ia mempunyai dua muka hujung yang sama'],'Muka sisi prisma ialah segi empat. Bentuk ini mempunyai muka segi tiga yang bertemu di satu puncak, jadi bukan prisma.',0,'piramid')],
 [ q('Poligon yang mempunyai tujuh sisi dikenali sebagai apa?',['Heptagon','Heksagon','Oktagon'],'Hepta bermaksud tujuh. Heptagon mempunyai 7 sisi.'),
   q('Poligon yang mempunyai lima sisi dikenali sebagai apa?',['Pentagon','Heksagon','Oktagon'],'Penta bermaksud lima. Pentagon mempunyai 5 sisi.'),
   q('Poligon yang mempunyai enam sisi dikenali sebagai apa?',['Heksagon','Pentagon','Heptagon'],'Heksa bermaksud enam. Heksagon mempunyai 6 sisi.'),
   q('Poligon yang mempunyai lapan sisi dikenali sebagai apa?',['Oktagon','Heptagon','Pentagon'],'Okta bermaksud lapan. Oktagon mempunyai 8 sisi.'),
   q('Berapakah bilangan bucu bagi sebuah oktagon?',['8','6','10'],'Bilangan bucu poligon sama dengan bilangan sisinya, iaitu 8.'),
   q('Berapakah bilangan bucu bagi sebuah pentagon?',['5','4','6'],'Pentagon mempunyai 5 sisi dan 5 bucu.'),
   q('Berapakah bilangan sisi bagi sebuah heksagon?',['6','5','8'],'Heksagon mempunyai 6 sisi.'),
   q('Apakah ciri poligon sekata?',['Semua sisi sama panjang dan semua sudut sama besar','Sisinya berbeza panjang','Mempunyai satu sisi melengkung'],'Poligon sekata mempunyai sisi sama panjang dan sudut sama besar.'),
   q('Berapakah bilangan bucu bagi sebuah heptagon?',['7','6','8'],'Heptagon mempunyai 7 sisi dan 7 bucu.'),
   ()=>{const n=5+Math.floor(Math.random()*4),o=[5,6,7,8].filter(x=>x!=n);return q('Poligon dalam gambar ialah...',[PN[n],PN[o[0]],PN[o[1]]],'Poligon ini mempunyai '+n+' sisi, jadi namanya '+PN[n]+'.',['pol',n])}],
 SIM.map(sim),
 [ q('Bentangan yang terdiri daripada enam segi empat sama dan boleh dilipat dengan betul akan menghasilkan bentuk apa?',['Kubus','Kuboid bukan kubus','Prisma segi tiga'],'Enam segi empat sama yang dilipat menghasilkan kubus.'),
   q('Berapakah bilangan muka dalam bentangan sebuah kuboid?',['6','4','8'],'Kuboid mempunyai 6 permukaan rata, jadi bentangannya mempunyai 6 muka.'),
   q('Bentangan prisma segi tiga terdiri daripada 2 segi tiga dan berapa segi empat tepat?',['3','2','4'],'Prisma segi tiga mempunyai 2 segi tiga dan 3 segi empat tepat.'),
   q('Bentangan dalam gambar apabila dilipat menghasilkan bentuk apa?',['Kubus','Kuboid bukan kubus','Prisma segi tiga'],'Bentangan ini mempunyai enam segi empat sama yang sama saiz, maka ia menjadi kubus.',['net','kubus']),
   q('Bentangan dalam gambar apabila dilipat menghasilkan bentuk apa?',['Prisma segi tiga','Kubus','Kuboid bukan kubus'],'Dua segi tiga dan tiga segi empat tepat dilipat menjadi prisma segi tiga.',['net','prisma']),
   q('Bentangan dalam gambar apabila dilipat menghasilkan bentuk apa?',['Kuboid bukan kubus','Kubus','Prisma segi tiga'],'Enam segi empat tepat yang tidak semuanya sama saiz menghasilkan kuboid.',['net','kuboid']),
   q('Sebuah kotak hadiah berbentuk kubus dibuka menjadi bentangan. Berapakah bilangan segi empat sama dalam bentangan itu?',['6','8','4'],'Kubus mempunyai 6 permukaan, jadi bentangannya mempunyai 6 segi empat sama.'),
   q('Bentangan yang mempunyai dua segi tiga dan tiga segi empat tepat dilipat menjadi bentuk apa?',['Prisma segi tiga','Kuboid','Kubus'],'Itulah ciri bentangan prisma segi tiga.'),
   q('Sebuah kuboid mempunyai berapa pasang permukaan yang sama saiz?',['3 pasang','2 pasang','6 pasang'],'Permukaan bertentangan kuboid sama saiz. Enam permukaan membentuk 3 pasang.'),
   q('Sebuah kubus mempunyai 12 tepi. Jika setiap tepi 1 cm, berapakah jumlah panjang semua tepi?',['12 cm','6 cm','8 cm'],'12 tepi × 1 cm = 12 cm.'),
   q('Kotak tisu dalam gambar dibuka menjadi bentangan. Berapakah bilangan muka dalam bentangan itu?',['6','4','8'],'Kotak tisu berbentuk kuboid yang mempunyai 6 permukaan rata, jadi bentangannya mempunyai 6 muka.',0,'tisu'),
   q('Khemah dalam gambar dibuka menjadi bentangan. Apakah bentuk muka dalam bentangan itu?',['2 segi tiga dan 3 segi empat tepat','6 segi empat sama','2 bulatan dan 1 segi empat tepat'],'Khemah menyerupai prisma segi tiga. Bentangannya terdiri daripada 2 segi tiga dan 3 segi empat tepat.',0,'khemah'),
   q('Tin dalam gambar dibuka menjadi bentangan. Apakah bentuk muka dalam bentangan itu?',['2 bulatan dan 1 segi empat tepat','6 segi empat sama','2 segi tiga dan 3 segi empat tepat'],'Tin berbentuk silinder. Bentangannya ialah 2 bulatan dan 1 segi empat tepat.',0,'tin')]
];
function pickQ(i){const B=BANK[i];let it=B[Math.floor(Math.random()*B.length)];if(typeof it=='function')it=it();
  return{s:it.s,e:it.e,d:it.d,i:it.i,opts:sf(it.o.map((x,k)=>{if(x[0]=='#'){const p=x.slice(1).split('|');return{t:p[1],im:p[0],ok:k==0}}const p=x.split('|');return{t:p[0],ic:p[1],ok:k==0}}))}}
