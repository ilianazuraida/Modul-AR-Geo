/* Data peringkat. tanah=[x,lebar]; platform=[x,y,lebar,jenis g|w|s]; jambatan=[x,y,lebar]; blok=[x,y] (disusun ikut x -> Cabaran 1..5);
   musuh=[x,jarak,jenis]; peti=[x]; cp=x checkpoint; tamat=x garis penamat */
const SHAPE_NAMES = {kubus:'Kubus',kuboid:'Kuboid',segitiga:'Prisma segi tiga',piramid:'Piramid',sfera:'Sfera',kon:'Kon'};
const OBJ_NAMES = {o_hadiah:'Kotak hadiah',o_tisu:'Kotak tisu',o_tin:'Tin minuman',o_bola:'Bola sepak',o_topi:'Topi parti',o_khemah:'Khemah',o_dadu:'Dadu',o_buku:'Buku',o_coklat:'Coklat segi tiga',o_bijirin:'Kotak bijirin',o_tin_susu:'Tin susu',o_aiskrim:'Aiskrim kon',o_globe:'Glob',o_blok:'Blok kayu'};
const altOf=k=>SHAPE_NAMES[k]||OBJ_NAMES[k]||'gambar';
const imgOf=k=>SHAPE_NAMES[k]?`img/tile_${k}.png`:`img/tile_${k}.png`;
const Q=(s,o,j,p,extra)=>Object.assign({s,o,j,p},extra||{});
const im=(...k)=>k.map(x=>({img:x}));
const tx=(...k)=>k.map(x=>({txt:x}));
const grp=(...g)=>g.map(x=>({imgs:x}));
const sortQ=(s,items,p)=>({type:'sort',s,items,p});
/* Setiap peringkat ada 5 slot Blok Misteri. Setiap slot ada beberapa varian; satu dipilih rawak setiap kali bermain. Varian pertama = soalan teras. */
const LEVELS = [
{ id:1, nama:'Hutan Bentuk', tema:0, panjang:4300, fokus:'Mengenal pasti bentuk prisma', bonus:'kubus',
  tanah:[[0,900],[1080,680],[1940,820],[2940,1360]],
  platform:[[460,380,170,'g'],[730,310,170,'g'],[930,400,120,'g'],[1300,370,170,'g'],[1560,300,170,'g'],[1790,400,120,'g'],
            [2150,360,170,'w'],[2420,300,170,'g'],[2690,360,170,'w'],[2790,410,120,'g'],[3250,370,170,'s'],[3520,300,170,'s']],
  jambatan:[],
  blok:[[260,350],[820,190],[990,280],[2505,180],[3950,350]],
  musuh:[[1400,160,'bola'],[2350,200,'sikon'],[3400,220,'sipiramid']],
  peti:3150, cp:2050, tamat:4150,
  slot:[
   [Q('Pilih gambar kubus.',im('kubus','kuboid','segitiga'),0,'Kubus ada 6 permukaan segi empat sama. Semua sisinya sama panjang.'),
    Q('Objek harian manakah berbentuk kubus?',im('o_dadu','o_bola','o_topi'),0,'Dadu berbentuk kubus. Enam permukaannya segi empat sama.'),
    Q('Pilih objek yang berbentuk kubus.',im('o_blok','o_tin_susu','o_aiskrim'),0,'Blok kayu ini berbentuk kubus. Semua sisinya sama panjang.')],
   [Q('Pilih gambar kuboid.',im('kuboid','kubus','sfera'),0,'Kuboid ada permukaan segi empat tepat. Rupanya seperti kotak panjang.'),
    Q('Objek manakah berbentuk kuboid?',im('o_buku','o_bola','o_tin_susu'),0,'Buku berbentuk kuboid, iaitu prisma segi empat tepat.'),
    Q('Pilih objek harian yang berbentuk kuboid.',im('o_bijirin','o_aiskrim','o_globe'),0,'Kotak bijirin berbentuk kuboid. Permukaannya segi empat tepat.')],
   [Q('Pilih gambar prisma segi tiga.',im('segitiga','piramid','kon'),0,'Prisma segi tiga ada dua tapak segi tiga yang sama. Piramid ada puncak, jadi bukan prisma.'),
    Q('Objek harian manakah berbentuk prisma segi tiga?',im('o_coklat','o_bola','o_topi'),0,'Coklat ini ada dua tapak segi tiga yang sama, jadi ia prisma segi tiga.'),
    Q('Pilih objek yang berbentuk prisma segi tiga.',im('o_khemah','o_dadu','o_tin_susu'),0,'Khemah ini berbentuk prisma segi tiga. Bahagian depan dan belakangnya segi tiga.')],
   [Q('Padankan bentuk ini dengan namanya yang betul.',tx('Prisma segi empat sama','Prisma segi empat tepat','Prisma segi tiga'),1,'Tapaknya segi empat tepat, jadi namanya prisma segi empat tepat (kuboid).',{ill:'kuboid'}),
    Q('Padankan bentuk ini dengan namanya yang betul.',tx('Prisma segi tiga','Prisma segi empat sama','Prisma segi empat tepat'),0,'Dua tapaknya segi tiga, jadi namanya prisma segi tiga.',{ill:'segitiga'}),
    Q('Buku ini berbentuk apa?',tx('Prisma segi empat tepat','Prisma segi tiga','Sfera'),0,'Buku berbentuk kuboid, iaitu prisma segi empat tepat.',{ill:'o_buku'})],
   [Q('Pilih objek harian yang berbentuk prisma.',im('o_hadiah','o_bola','o_topi'),0,'Kotak hadiah berbentuk kuboid, iaitu sejenis prisma. Bola ialah sfera dan topi parti ialah kon.'),
    Q('Pilih objek harian yang berbentuk prisma.',im('o_tisu','o_globe','o_aiskrim'),0,'Kotak tisu berbentuk kuboid, iaitu prisma. Glob ialah sfera dan aiskrim kon ialah kon.'),
    Q('Pilih objek harian yang berbentuk prisma.',im('o_bijirin','o_bola','o_topi'),0,'Kotak bijirin berbentuk kuboid, iaitu prisma.')]
  ]},
{ id:2, nama:'Jambatan Prisma', tema:1, panjang:4500, fokus:'Membezakan prisma dan bukan prisma', bonus:'segitiga',
  tanah:[[0,800],[1070,630],[1970,600],[2870,1630]],
  platform:[[300,380,170,'s'],[580,320,160,'w'],[1200,390,170,'g'],[1480,330,170,'s'],[2070,390,150,'s'],[2300,320,150,'s'],
            [3000,380,170,'w'],[3280,310,170,'g'],[3560,250,150,'s']],
  jambatan:[[790,470,290],[1690,470,290],[2560,470,320]],
  blok:[[200,350],[660,200],[940,350],[2375,200],[4250,350]],
  musuh:[[1330,180,'sipiramid'],[2300,200,'bola'],[3300,220,'sikon'],[4000,200,'bola']],
  peti:3150, cp:2150, tamat:4350,
  slot:[
   [Q('Pilih bentuk yang merupakan prisma.',im('kuboid','sfera','kon'),0,'Kuboid ialah prisma. Sfera dan kon ada permukaan melengkung.'),
    Q('Pilih kumpulan prisma sahaja.',grp(['kubus','sfera','piramid'],['kubus','kuboid','segitiga'],['sfera','kon','piramid']),1,'Kubus, kuboid dan prisma segi tiga semuanya prisma. Kumpulan lain ada sfera, kon atau piramid.',{grp:1}),
    Q('Objek harian manakah ialah prisma?',im('o_tisu','o_topi','o_bola'),0,'Kotak tisu berbentuk kuboid, iaitu prisma. Topi parti ialah kon dan bola ialah sfera.')],
   [Q('Pilih bentuk yang BUKAN prisma.',im('kubus','segitiga','kon'),2,'Kon ada tapak bulat dan puncak, jadi bukan prisma.'),
    Q('Objek manakah bukan prisma?',im('o_khemah','o_bola','o_hadiah'),1,'Bola berbentuk sfera, jadi bukan prisma. Khemah dan kotak hadiah ialah prisma.'),
    Q('Objek manakah bukan prisma?',im('o_buku','o_bijirin','o_globe'),2,'Glob berbentuk sfera, jadi bukan prisma.'),
    Q('Objek manakah bukan prisma?',im('o_coklat','o_aiskrim','o_tisu'),1,'Aiskrim kon berbentuk kon, jadi bukan prisma.')],
   [Q('Yang mana prisma segi tiga? Hati-hati, piramid bukan prisma!',im('piramid','segitiga','kon'),1,'Prisma segi tiga ada dua tapak segi tiga yang sama. Piramid hanya ada satu tapak dan satu puncak.'),
    Q('Bentuk manakah mempunyai dua tapak segi tiga yang sama saiz dan selari?',im('kubus','piramid','segitiga'),2,'Prisma segi tiga ada dua tapak segi tiga yang sama saiz dan selari.'),
    Q('Khemah ini berbentuk apa?',tx('Prisma segi tiga','Piramid','Kon'),0,'Khemah ini ada dua sisi depan dan belakang berbentuk segi tiga yang sama, jadi ia prisma segi tiga.',{ill:'o_khemah'})],
   [Q('Prisma ada dua tapak yang sama dan selari, disambung oleh permukaan sisi yang rata. Pilih bentuk itu.',im('sfera','kuboid','piramid'),1,'Kuboid ada dua tapak sama dan selari, serta sisi yang rata.'),
    Q('Pilih bentuk yang hanya ada satu tapak dan satu puncak. Bentuk itu bukan prisma.',im('kubus','piramid','kuboid'),1,'Piramid ada satu tapak dan satu puncak, jadi bukan prisma.'),
    Q('Apakah ciri semua prisma?',tx('Dua tapak sama dan selari','Satu puncak runcing','Semua permukaan melengkung'),0,'Semua prisma ada dua tapak yang sama dan selari, disambung oleh permukaan sisi yang rata.')],
   [sortQ('Kelaskan setiap bentuk: prisma atau bukan prisma?',[{img:'kubus',prisma:true},{img:'kon',prisma:false},{img:'segitiga',prisma:true}],'Kubus dan prisma segi tiga ialah prisma. Kon bukan prisma kerana ada puncak dan tapak bulat.'),
    sortQ('Kelaskan setiap objek: prisma atau bukan prisma?',[{img:'o_hadiah',prisma:true},{img:'o_bola',prisma:false},{img:'o_khemah',prisma:true}],'Kotak hadiah dan khemah ialah prisma. Bola ialah sfera, jadi bukan prisma.'),
    sortQ('Kelaskan setiap objek: prisma atau bukan prisma?',[{img:'o_buku',prisma:true},{img:'o_aiskrim',prisma:false},{img:'o_coklat',prisma:true}],'Buku dan coklat segi tiga ialah prisma. Aiskrim kon ialah kon, jadi bukan prisma.'),
    sortQ('Kelaskan setiap bentuk: prisma atau bukan prisma?',[{img:'kuboid',prisma:true},{img:'piramid',prisma:false},{img:'sfera',prisma:false}],'Kuboid ialah prisma. Piramid dan sfera bukan prisma.')]
  ]},
{ id:3, nama:'Istana Ciri-ciri', tema:2, panjang:4700, fokus:'Mengenal pasti ciri-ciri prisma', bonus:'kuboid',
  tanah:[[0,760],[960,620],[1780,640],[2620,560],[3380,1320]],
  platform:[[260,380,170,'s'],[540,320,160,'s'],[820,400,120,'w'],[1100,380,170,'s'],[1380,310,170,'s'],[1620,400,120,'w'],
            [1900,380,170,'g'],[2150,310,160,'s'],[2440,400,120,'w'],[2780,370,170,'s'],[3030,300,160,'s'],[3210,400,120,'w'],
            [3560,370,170,'s'],[3830,300,170,'s'],[4080,230,150,'g']],
  jambatan:[],
  blok:[[180,350],[620,200],[1465,190],[2230,190],[4350,350]],
  musuh:[[1250,160,'sikon'],[2000,220,'bola'],[2850,180,'sipiramid'],[3850,260,'bola']],
  peti:3600, cp:2330, tamat:4550,
  slot:[
   [Q('Berapakah permukaan rata pada sebuah kubus?',tx('4','6','8'),1,'Kubus ada 6 permukaan rata: atas, bawah dan empat sisi.',{ill:'kubus'}),
    Q('Dadu berbentuk kubus. Berapakah permukaan rata pada dadu?',tx('4','6','8'),1,'Dadu ada 6 permukaan rata, satu untuk setiap nombor.',{ill:'o_dadu'}),
    Q('Blok kayu ini berbentuk kubus. Berapakah permukaan ratanya?',tx('6','8','12'),0,'Kubus ada 6 permukaan rata.',{ill:'o_blok'})],
   [Q('Berapakah bucu pada sebuah kuboid?',tx('6','8','12'),1,'Kuboid ada 8 bucu. Bucu ialah titik pertemuan tepi.',{ill:'kuboid'}),
    Q('Buku berbentuk kuboid. Berapakah bucunya?',tx('6','8','12'),1,'Kuboid ada 8 bucu.',{ill:'o_buku'}),
    Q('Kotak bijirin berbentuk kuboid. Berapakah bucunya?',tx('4','8','12'),1,'Kuboid ada 8 bucu, empat di atas dan empat di bawah.',{ill:'o_bijirin'})],
   [Q('Berapakah tepi pada sebuah kubus?',tx('8','10','12'),2,'Kubus ada 12 tepi. Tepi ialah garisan pertemuan dua permukaan.',{ill:'kubus'}),
    Q('Berapakah tepi pada dadu yang berbentuk kubus?',tx('8','10','12'),2,'Kubus ada 12 tepi.',{ill:'o_dadu'}),
    Q('Berapakah tepi pada kotak hadiah yang berbentuk kuboid?',tx('8','12','16'),1,'Kuboid ada 12 tepi.',{ill:'o_hadiah'})],
   [Q('Berapakah permukaan rata pada prisma segi tiga?',tx('4','5','6'),1,'Prisma segi tiga ada 5 permukaan rata: 2 segi tiga dan 3 segi empat tepat.',{ill:'segitiga'}),
    Q('Coklat ini berbentuk prisma segi tiga. Berapakah bucunya?',tx('4','6','9'),1,'Prisma segi tiga ada 6 bucu.',{ill:'o_coklat'}),
    Q('Khemah ini berbentuk prisma segi tiga. Berapakah tepinya?',tx('6','9','12'),1,'Prisma segi tiga ada 9 tepi.',{ill:'o_khemah'})],
   [Q('Saya ada 5 permukaan rata, 6 bucu dan 9 tepi. Siapakah saya?',im('kuboid','segitiga','piramid'),1,'Prisma segi tiga: 5 permukaan rata, 6 bucu dan 9 tepi.'),
    Q('Saya ada 6 permukaan segi empat sama, 8 bucu dan 12 tepi. Siapakah saya?',im('kubus','segitiga','kon'),0,'Kubus: 6 permukaan segi empat sama, 8 bucu dan 12 tepi.'),
    Q('Saya prisma yang ada 6 bucu dan 9 tepi. Siapakah saya?',im('kuboid','segitiga','kubus'),1,'Prisma segi tiga ada 6 bucu dan 9 tepi.')]
  ]}
];
