// The source illustrations have a 768 × 512 logical canvas.
(() => {
  const unit = 1200 / 768;
  function add(key, name, rows) {
    window.scenes['city' + key] = {
      name,
      spots:rows.map(([x,y,r,label,a,b=''])=>{
        const draw = content => content ? `<g transform="scale(${unit}) translate(${x} ${y})" stroke="#40202a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round">${content}</g>` : '';
        return {x:x*unit,y:y*unit,r:r*unit,label,a:draw(a),b:draw(b)};
      }),
    };
  }

  const at = (x,y,content,scale=1,angle=0) =>
    `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${content}</g>`;
  const path = (d,fill='none',stroke=null,width=1.2) =>
    `<path d="${d}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${width}"` : ''}/>`;
  const spot = (x,y,r,fill,stroke='none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}"/>`;
  const ellipse = (x,y,rx,ry,fill,stroke='none') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}"/>`;
  const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const shade = '#38234e55';
  const white = '#fffbe5';
  const blue = '#1d74df';
  const red = '#eb312a';
  const honey = '#ffb51e';
  const turquoise = '#13beb8';
  const birds = (tone='#243154') => path('M-27-5Q-17-8-10 0Q-6-5 4-5Q-8-1-10 5Q-18-4-27-5ZM3 5Q8 2 14 6Q19 0 25 0Q18 5 15 9Q10 5 3 5ZM1-12Q6-14 10-11Q15-15 20-14L10-8Z',tone,tone,.6);
  const plane = `
    <path d="M-26-10L-17-9L-11-3L14-4Q27-4 29 0Q28 4 16 4H-18L-25 1L-20-1Z" fill="#fffbf1"/>
    <path d="M-17-1L-25-10L-18-9L-10-3ZM-10-14H-3L14-4H2ZM1 1H13L-2 16H-9Z" fill="#e72e2a"/>
    <path d="M16-3H22L25-1H16Z" fill="#29619c" stroke="none"/>
    <path d="M-12 0H9" stroke="#183057" stroke-dasharray="1 3" stroke-width="2"/>`;
  const flag = (a,b,c) => `
    <path d="M-18 20V-18" stroke="#462b2e" stroke-width="2.2"/>
    <circle cx="-18" cy="-19" r="2" fill="#ffd231"/>
    <path d="M-18-17C-4-23 7-8 22-15L24 9C12 17-4 2-18 7Z" fill="${b}"/>
    <path d="M-17-16Q-11-19-4-16V7Q-10 5-17 6Z" fill="${a}" stroke="none"/>
    <path d="M9-12Q17-11 21-14L23 9Q18 13 9 10Z" fill="${c}" stroke="none"/>
    <path d="M-16-7C1-13 8 9 23-4L23 5C10 14-6-5-16 1Z" fill="#64334d44" stroke="none"/>`;
  const flower = (color,size=1) => at(0,0,repeat(5,i=>at(0,0,
    path('M0 2Q-9-1-7-10Q-3-15 0-12Q4-15 7-10Q10-3 0 2Z',color,'#5b2535',.8)+
    path('M0-2L-4-8M0-4L2-9','none','#fff9edaa',1),1,i*72))+spot(0,0,4,'#ffd63c','#b45b0b')+spot(-1,-1,1.3,white),size);
  const foliage = `
    <path fill="#598619" stroke="#314518" d="M-18 8Q-27 5-25-4L-15-1L-19-13Q-11-13-6-6L0-18Q8-16 8-8L20-14L17-3L25-4Q26 5 17 6L17 12L-18 10Z"/>
    <path d="M-22-2L-13 4L-19 2ZM-16-11L-11-5L-15-6ZM13-7L18-12L17-6Z" fill="#cff64f" stroke="none"/>`;
  const bouquet = (c1,c2) => foliage + at(-14,-2,flower(c1,.74)) + at(0,-10,flower(c2,.85)) + at(12,-1,flower(c1,.78))+at(1,4,flower(c2,.57));
  const box = (c1,c2) => path('M-22 3H22L18 16H-18Z','#9c4924') + path('M-23 3H23V8H-23Z','#e7944d') + bouquet(c1,c2);
  const butterfly = (color) => `
    <path d="M0-4Q-18-24-20-13Q-23-2-13 1Q-18 11-11 14Q-2 18 0 5Q5 16 13 13Q18 10 13 1Q25-7 18-15Q11-19 0-4Z" fill="${color}" stroke="#2d1f32" stroke-width="2"/>
    <path d="M-18-7L-4-1L-11-12M-14 1L-5 2L-13 7M17-7L4 0L11-11M14 1L4 2L12 8" fill="#632c4b88" stroke="none"/>
    <path d="M-7-11Q-1-9 0-2Q0-9 6-12" fill="none"/>
    <ellipse rx="2" ry="9" fill="#362432"/>
    <path d="M-16-9L-15-11M16-10L15-12M-9 10L-9 8M10 10L9 8" stroke="white" stroke-width="2"/>`;
  const lifeRing = (color) =>
    spot(1,2,15,'none','#392430') + `
      <circle cx="0" cy="0" r="15" fill="none" stroke="#3d1b24" stroke-width="12"/>
      <circle cx="0" cy="0" r="15" fill="none" stroke="#fffdf0" stroke-width="9.5"/>
      <circle cx="0" cy="0" r="15" fill="none" stroke="${color}" stroke-dasharray="13 10.562" stroke-width="9.5"/>
      <path d="M-17-4Q-10-24 11-14" fill="none" stroke="white" stroke-opacity=".65" stroke-width="2"/>`;
  const buoy = c => ellipse(1,16,22,3,'#152b5655') +
    path('M-17 17L-26 16M12 19L27 18M-11 22L8 23M-16 13L-24 12','none','#fffce3',1.4) +
    path('M-13 14L-15 8L-10 2H10L16 8L13 14Q4 18-13 14Z',c) +
    path('M-9 5L-5-10H5L10 5Z',white) + path('M-5-6H5L7 0H-7Z',c,'none') +
    path('M-3-10V-15H3V-10Z',honey) + spot(0,-18,3.8,c,'#642824') + path('M-12 9L-6 10','none',white,2);
  const awning = c=> path('M-19-10H18L28 2V9H-28V2Z',c)
    + path('M-10-9H-4L-6 9H-16ZM4-9H10L16 9H7Z',white,'none')
    + path('M-27 2H27V9H-27Z','#39193444','none');
  const sail = c => path('M0-22V19M-23 16H23L16 22H-16Z',white)
    +path('M-3-14L-4 13H-21ZM3-21L19 13H3Z',c)
    +path('M4-1L10-5L13 1L4 5Z',white,'none')+path('M-27 23H8M11 24H26M-9 27H13','none','#ffffffcf');
  const cushion = c => path('M-22-12Q-10-9 20-12Q18-3 22 11Q4 9-21 12Q-17 4-22-12Z',c)
    +path('M-19-7L-13-2L-11-6L-5-4L2-7L13-2L19-8M-16 7L-7 4L2 7L15 4','none','#ffdb6a',1.5)
    +path('M-20 4Q1 9 21 1V11L-20 12Z',shade,'none');
  const clock = (face,hands) => spot(0,0,14,face,'#57472c') +
    repeat(12,i=>at(0,0,path('M0-13V-11','none',hands,1.6),1,i*30)) +
    path('M-6-4L0 0L6-8','none',hands,2.1)+spot(0,0,1.6,hands);
  const swan = `
    <ellipse cx="1" cy="16" rx="26" ry="4" fill="#15316066" stroke="none"/>
    <path fill="#fff9ed" d="M-24 1Q-16 6-6 4Q5 2 13 9C24 6-1-9 13-18Q18-21 22-14L17-10C14-3 29 5 19 13Q10 21-12 15Z"/>
    <path fill="#abbfdf" stroke="none" d="M-20 6Q0 16 12 13Q-10 20-20 6ZM13-12L18-14L15-10Q13-8 18 1Q9-6 13-12Z"/>
    <path d="M20-15L27-10L19-11Z" fill="#ef6c1f"/>
    <circle cx="17" cy="-15" r="1" fill="#302333"/>
    <path d="M-29 18H-11M-2 19H20M16 15H30" fill="none" stroke="white"/>`;

  add('venice','水城漫游',[
    [476,59,30,'燕群',birds()],
    [647,56,32,'塔顶旗帜','',flag('#009154',white,red)],
    [183,153,31,'阳台花箱',at(0,0,box('#ef212e','#ff85ae'),1,9)],
    [392,203,31,'窗篷',at(0,0,awning('#126f57'),.96,6),''],
    [47,347,25,'救生圈','',lifeRing('#f3661e')],
    [225,397,30,'靠垫',at(0,0,cushion(turquoise),1.08,-7),at(0,0,cushion('#f9901c'),1.08,-7)],
    [651,382,36,'浮标','',buoy(red)],
  ]);
  add('london','泰晤士畔',[
    [332,65,33,'客机',at(0,0,plane,1,-12)],
    [497,130,21,'钟面颜色','',clock('#143f61','#ffe47b')],
    [696,247,34,'电话亭标牌',path('M-30-7H30V7H-30Z',white) + path('M-9-1Q0-9 9-1V3H4V0H-4V3H-9Z','#353344')],
    [193,285,31,'巴士广告','',at(0,0,path('M-27-6H27V6H-27Z','#ffe249') + path('M-21 0H21','none','#ed772c',3),1,4)],
    [99,100,32,'塔顶旗帜',flag('#163873','#163873','#163873') + path('M-16-16L22 8M21-14L-16 6','none',white,3)+path('M-16-6L23-2M3-14L3 8','none',white,6)+path('M-16-6L23-2M3-14L3 8','none',red,3)],
    [211,427,36,'天鹅','',swan],
    [438,415,25,'蝴蝶',at(0,0,butterfly('#ffe62a'),1,-23),at(0,0,butterfly('#37d6fc'),1,-23)],
  ]);
  const cactus = ellipse(3,23,23,3,'#73422955') +
    path('M-6 23V11Q-22 10-21-5Q-22-13-16-13Q-12-13-12-6Q-12 2-6 2V-18Q-2-29 5-19V-1Q11-1 11-9Q15-15 20-9Q21 7 6 9V23Z','#608026')+
    path('M-3 20V-17M-18-8Q-20 5-8 7M13-6Q16 2 7 3','none','#bcd34a',2)+at(-1,-22,flower('#fb443a',.37));
  const pendant = c => path('M-24-13Q0 8 24-13L20-1Q0 16-21-1Z',honey) +
    path('M-18-4Q0 8 18-4','none',c,4) + path('M0 2L9 11L0 21L-9 12Z',c)+spot(-1,9,2,white);
  const palm = path('M-4 24L0-10L3-10L2 24Z','#995222')+
    path('M0-13Q-16-26-22-9Q-11-15-7-11Q-21-8-18 6Q-12-3-5-4Q-10-2-6 8L1-7Q6-3 7 7Q12 1 7-6Q17-1 18 6Q21-6 9-11L24-8Q22-19 8-16L10-25Z','#395c21')+
    path('M-18-13Q-10-18-3-12M5-12L16-13M-16 0L-9-7','none','#9fbc31',1.8);
  const coconuts = repeat(3,i=>at((i-1)*12,i===1?10:-3,ellipse(0,0,10,13,'#97471c','#411d14')+path('M-5 9Q-11-7 2-12Q-6-5-5 9','#ef9c3d','none'),1,(i-1)*20));
  const diamond = (c,bg) => path('M-23-12H23V12H-23Z',bg)+
    repeat(3,i=>at(16*(i-1),0,path('M-8 0L0-10L8 0L0 10Z',c,'#ffcf41',1.6)+spot(0,0,3,bg)));
  const stone = ellipse(1,10,29,4,shade)+path('M-24 10L-20-4L-8-11L8-11L19-5L24 10Z','#bd7046')+
    path('M-24 9L-20-4L-7-11L6-11L16-5L3-3L0 8Z','#ffbf64','none')+
    path('M6-1L16-5L21 6L10 4Z','#864229','none');
  const bell = path('M0-20V-11M-13 12Q-8 8-8-3Q-7-12 0-11Q7-11 8-3Q8 8 13 12Q0 16-13 12Z','#c77b21')+
    path('M-5 8L-3-6L1-7L2 8Z','#ffed8f','none')+ellipse(0,13,12,2,'#5e3526')+spot(0,15,3,honey,'#63442b');
  const windowArch = (c,frame=white) => path('M-13 21V-6C-13-23 13-23 13-6V21Z',frame,'#725b5a')+
    path('M-9 18V-5C-9-19 9-19 9-5V18Z',c,'#493c4a')+
    path('M-8-2H8M0-12V18M-8 8H8','none',frame,2);
  const plaque = (a,b) => spot(0,0,18,a,'#543a23')+
    repeat(8,i=>at(0,0,path('M0-16L4-8L0-4L-4-8Z',b,'none'),1,i*45))+spot(0,0,5,b);
  add('egypt','沙海落日',[
    [397,65,31,'飞鸟','',birds('#603045')],
    [164,234,30,'项链',pendant(turquoise)],
    [647,343,30,'骆驼毯子',at(0,0,diamond('#c32021','#003a87'),1.13,6),at(0,0,diamond('#00a796','#ffdd43'),1.13,6)],
    [490,419,36,'仙人掌','',cactus],
    [259,461,32,'岩石',stone],
    [336,342,32,'棕榈树','',at(0,0,palm,1.12,4)],
    [710,82,30,'椰子',coconuts],
  ]);
  add('greece','爱琴晴日',[
    [549,370,31,'陶罐花束',bouquet('#ff7b21','#ffce16')],
    [208,202,38,'远处帆船','',sail('#ff4c24')],
    [97,282,26,'船帆',path('M-3-18L-15 13H-3ZM2-10L13 12H2Z','#f34a2c','#623938'),''],
    [519,203,28,'教堂窗户','',windowArch('#ffb032')],
    [723,226,25,'门上花饰',at(0,0,plaque(white,blue),.94)],
    [366,283,23,'钟楼的钟','',at(0,0,bell,.83)],
    [345,60,30,'海鸟',birds()],
  ]);
  const glass = color => path('M-27-23L-15 22Q0 18 15 22L27-23Q0-29-27-23Z',color,'#43353e',2)+
    path('M-16-23L-9 19M16-23L9 19','none','#34272a',2.8)+
    path('M-14-21H13L-9 6Z','#fffbe748','none');
  const dragonfly = path('M0-4Q-27-22-24-5Q-20-1-4 0Q-25 1-22 10Q-18 15 0 2Q15 13 22 10Q27 1 4 0Q24-1 25-8Q23-18 0-4Z','#cafbff','#174697')+
    path('M0-11V19','none','#0d3453',5)+path('M0-8V17','none','#1dbdbc',2.4)+spot(0,-9,4,'#136490','#2c3543');
  const moon = spot(0,0,29,'#ffffcf22')+spot(0,0,23,'#fffeed66')+spot(0,0,19,'#fff9cc')+
    spot(-5,-8,5,'#feebad')+spot(4,-3,3,'#fcedb7')+spot(-7,7,2,'#ffedb2');
  const firework = tone => repeat(14,i=>at(0,0,
    path('M0-5Q-2-14 0-23','none',i%2?tone:white,1.9) + spot(0,i%2?-29:-26,1.6,tone),1,i*360/14))
    + spot(0,0,5,white);
  const meteor = path('M-17 11L27-13L5 4Z','#ffe8b1','none')+
    path('M-16-1L-14 8L-5 11L-14 13L-16 22L-19 13L-27 11L-19 8Z',white,'#fed51c',1)+spot(-16,11,4,white);
  const lemons = repeat(6,i=>at([-17,-4,10,18,0,-8][i],[-1,-4,-8,0,5,-13][i],
    ellipse(0,0,8,7,'#ffbf11','#7a421a')+ellipse(-2,-2,4,2,'#ffec56')+spot(-4,-3,1.5,white)));
  const bunting = path('M-34-9Q0 5 34-9','none','#612c29',2)+repeat(5,i=>at(12*(i-2),-2-(i-2)**2,
    path('M-6 0H6L0 18Z',[red,honey,turquoise,'#be1436',honey][i]),1,10-5*i));
  const rug = (c1,c2)=>path('M-28-5L5-14L31 4L-2 16Z',c1)+
    path('M-20-5L5-12L23 3L0 12Z',c2,'#ffd572')+
    path('M-11-1L3-7L14 2L-2 7Z',c1,'#ffdfa2')+spot(1,0,3,white);
  const pigeon = (c,wing) => ellipse(2,17,24,4,shade)+
    path('M-2 17L-3 10M5 18L3 12','none','#b44d30',2)+
    path('M-23 6L-12 2Q-7-4 0-4L3-14Q8-23 15-16Q18-13 14-5Q24 5 9 12Q-2 17-13 10L-24 10Z',c)+
    path('M-15 7Q-4-7 6 1Q5 10-15 7Z',wing)+path('M15-13L21-10L14-9Z','#ed972b')+spot(11,-14,2,'#201930');
  const pennant = c=>path('M-18 20V-19L22-9L-18 1Z',c)+path('M-16-16L11-9L-16-11Z',white,'none');
  const potted = (c1,c2) => path('M-14 3H14L11 21H-11Z','#b45a28')+
    path('M-11 3H1L-1 19H-8Z','#eb9052','none')+path('M-16 2H16V8H-16Z','#e77b43')+at(0,-8,bouquet(c1,c2),.96);
  add('ams','运河秋色',[
    [93,109,38,'街灯','',glass('#66849c')],
    [411,81,32,'燕群',birds()],
    [541,207,33,'窗篷',at(0,0,awning('#f04021'),1,-3)],
    [704,314,31,'游艇旗帜','',pennant('#ee3d17')],
    [401,373,36,'天鹅',swan],
    [222,349,32,'车篮里的花',bouquet('#ffc322','#ff6822'),bouquet('#428bea','#8989fe')],
    [601,433,32,'蜻蜓','',at(0,0,dragonfly,1,-28)],
  ]);
  add('shanghai','浦江暮色',[
    [224,139,34,'流星',meteor],
    [321,74,32,'月亮','',moon],
    [252,352,36,'江上浮标',buoy('#f4a20f')],
    [334,427,26,'护栏救生圈','',lifeRing(red)],
    [118,198,34,'路灯颜色',at(0,0,glass('#ffb326'),.85),at(0,0,glass('#91cfe9'),.85)],
    [448,378,34,'栏杆上的花盆','',potted('#ef3666','#ff8c2f')],
    [547,125,35,'烟花',firework('#ff4343')],
  ]);
  add('marrakech','香料街市',[
    [683,216,27,'门上雕花',plaque('#ea912c','#124567')],
    [391,465,37,'地毯','',rug(red,'#18358d')],
    [79,155,31,'灯笼花色',plaque('#f93323','#fff981'),plaque('#1b85bb',white)],
    [100,313,30,'香料旁的柠檬',lemons],
    [375,237,38,'彩旗','',bunting],
    [539,391,26,'花瓶纹饰',plaque(blue,white),plaque('#df6938',white)],
    [445,47,32,'塔顶飞鸟','',birds()],
  ]);
  add('sydney','歌剧院畔',[
    [94,401,33,'蝴蝶',at(0,0,butterfly('#55b8ee'),1.2,-21)],
    [456,79,34,'飞机','',plane],
    [666,272,32,'船帆条纹',path('M-14-15L2-19L7-8L-14-4ZM-14 10L11 3L17 15L-14 22Z',red,'none')],
    [247,441,33,'鸽子','',pigeon('#c5c4d5','#52546a')],
    [401,345,31,'浮标',buoy('#f24a2b'),buoy('#39d9ab')],
    [148,136,32,'海鸟','',birds()],
    [590,117,31,'桥顶小旗',pennant('#ff693a')],
  ]);

  const cup = (c=white) => ellipse(0,14,24,5,'#fff0d7','#974f30')+
    path('M11-6Q30-15 24 1Q21 9 11 8M-16-8Q-14 14-5 14H6Q14 13 16-8Z',c)+
    ellipse(0,-8,16,6,white,'#613928')+ellipse(0,-7,13,4,'#a45925')+
    path('M-5-6Q-8-11 0-8Q7-11 5-6L0-4Z',white,'none')+path('M-13-2Q-10 9-1 11','none',shade,3);
  const suitcase = (c) => path('M-9-11V-17H9V-11','none','#3e2422',3)+
    path('M-22-13H22V14H-22Z',c)+path('M-21-11H21V-7H-21Z','#fff0b277','none')+
    path('M-13-13V14M13-13V14','none','#643718',4)+
    path('M-13-13V14M13-13V14','none','#e0ad54',2)+spot(0,0,3,honey,'#69341a');
  const lamp = `
    <path fill="#393038" d="M-7 26L-3 20V-3L-11-9L-15-20H15L11-9L3-3V20L7 26Z"/>
    <path fill="#ffdf58" d="M-12-18H12L9-7H-9Z"/>
    <path fill="#5f4435" d="M-18-18L0-29L18-18Z"/>
    <path stroke="#ffd976" d="M-1-1V22"/>`;
  const fish = (c) => ellipse(0,15,24,3,'#34245888')+
    path('M-18 3Q-12-14 8-12L10-21L17-12Q28-10 26-6Q22-1 11-2Q-9-3-10 4L-14 8L-11 13L-24 12L-21 4Z',c)+
    path('M-10 1Q2-9 22-5Q20-1 13-2L4-4L-3 2L-1-3Z','#c9edfc','none')+
    spot(18,-8,1.4,'#0c1632')+
    path('M-25 16H-3M1 17H21M-17 11L-26 4M-14 10L-7 5','none','#fff4e9',1.8);
  const balloon = c => path('M-4 15V23H4V15ZM-6 12C-33-20-9-23 0-23C18-23 27-14 6 12Z',c)+
    path('M0-23Q-14-17-2 11H2Q14-17 0-23Z',white,'#73412b')+
    path('M-5 13L-3 17H3L5 13Z','#754328');
  const darkArch = path('M-15 22V-4Q-13-23 1-20Q15-18 15-3V22Z','#392229')+
    path('M-11 20V-3Q-9-20 3-17Q-4-13-5 0V20Z','#704136','none');
  const crescent = path('M7-21Q-10 2 17 12Q2 27-15 11Q-30-13 7-21Z','#ffe261','#eb922d');
  const neon = (c) => path('M-23 2H24','none',shade,12)+
    repeat(3,i=>at(0,(i-1)*12,path('M-22 0H22','none',c,7)+path('M-21-1H21','none',white,1.9)));
  add('prague','金色电车',[
    [402,85,32,'空中热气球',balloon('#e7353a')],
    [132,83,32,'二楼遮阳篷','',at(0,0,awning('#288347'),1,13)],
    [254,232,22,'钟盘',at(0,0,clock('#173595',white),1.1),at(0,0,clock('#cf2423',honey),1.1)],
    [129,401,28,'咖啡杯',at(0,0,cup(),.8)],
    [418,430,32,'广场鸽子','',pigeon('#a19bb0','#59516f')],
    [624,354,25,'电车车灯','',spot(0,0,15,'#423b43','#e5a519')+spot(0,0,10,'#bc3f1a')+spot(-4,-5,3,white)],
    [505,310,29,'阳台花箱',box('#f66e17','#ffdb32')],
  ]);
  add('rome','罗马夕照',[
    [236,151,31,'暮归飞鸟',birds('#5c2b32')],
    [542,162,30,'拱门','',at(0,0,darkArch,1.04)],
    [208,298,31,'石柱灯',lamp],
    [78,306,27,'花中蝴蝶','',at(0,0,butterfly('#ffc51a'),1,20)],
    [703,332,30,'小车行李',at(0,0,suitcase('#ac5422'),1,-3),at(0,0,suitcase('#ffbe14'),1,-3)],
    [438,435,31,'路面鸽子',pigeon('#9a8d9c','#4c4453')],
    [618,64,32,'旗帜','',flag('#268044',white,'#db302d')],
  ]);
  add('hk','香江夜航',[
    [64,60,27,'夜空月牙',crescent],
    [497,68,34,'烟花','',firework('#ff4d87')],
    [303,132,31,'船顶旗帜',pennant(honey)],
    [135,379,25,'船舷救生圈',lifeRing('#fc7524'),lifeRing('#52ddea')],
    [496,392,31,'跳跃海豚','',fish('#5079ad')],
    [664,321,36,'港口浮标',buoy('#ee443c')],
    [629,141,31,'霓虹灯','',neon('#f143a7')],
  ]);
  add('turkey','晨曦球影',[
    [322,156,31,'热气球',balloon('#21ada4')],
    [618,64,26,'气球花纹',plaque('#f0641d','#fee470'),plaque('#0a5485','#ffe6aa')],
    [111,91,28,'窗前蝴蝶','',at(0,0,butterfly('#ffb00d'),1.1,10)],
    [197,367,31,'抱枕花纹',at(0,0,diamond('#a82726','#195283'),1,-12),at(0,0,diamond('#237244',white),1,-12)],
    [695,219,28,'岩洞窗户','',windowArch('#522a26','#c37c4b')],
    [496,410,30,'桌上水果',lemons.replaceAll('#ffbf11','#da2c19').replaceAll('#ffec56','#ff8263')],
    [361,52,30,'飞鸟','',birds()],
  ]);
})();
