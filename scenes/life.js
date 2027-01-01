(() => {
  const scenes = window.scenes;
  // Positions are measured on the individual 768 × 512 tiles before trimming.
  function at(x, y, r, label, a, b = '') {
    const cx = (x - 2) * 1200 / 764, cy = (y - 2) * 800 / 508;
    const draw = body => body ? `<g transform="translate(${cx} ${cy}) scale(1.57)"
      stroke="#572b26" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">${body}</g>` : '';
    return { x:cx, y:cy, r:r * 1.57, label, a:draw(a), b:draw(b) };
  }
  const star = (color, border = '#94422d') => `<path fill="${color}" stroke="${border}" d="M0-18L5-6L18-5L8 4L11 17L0 10L-11 17L-8 4L-18-5L-5-6Z"/>
    <path d="M0-15V0L-15-4L-4-5ZM2 1L9 14L7 4L15-3Z" fill="#fff" opacity=".43" stroke="none"/>`;
  const heart = color => `<path d="M0 15Q-24-1-13-12Q-5-17 0-8Q7-18 14-11Q23-1 0 15Z" fill="${color}" stroke="#872339"/>
    <path d="M-10-6Q-9-9-6-9" fill="none" stroke="#fff" stroke-width="3"/>`;
  const flower = (color = '#ff5776', core = '#ffc122') =>
    [0,72,144,216,288].map(t => `<ellipse transform="rotate(${t})" cy="-10" rx="7" ry="10" fill="${color}" stroke="#923328"/>
      <path transform="rotate(${t})" fill="none" stroke="white" stroke-width="2" opacity=".66" d="M-3-14Q-2-17 1-17"/>`).join('') +
    `<circle r="7" fill="${core}"/><circle r="2.2" cx="-2" cy="-2" fill="#fff" stroke="none"/>`;
  const bow = (fill = '#ee1731', dark = '#941136') => `<g transform="rotate(-7)">
    <path fill="${fill}" d="M-3 2L-19 24L-10 21L-6 27L2 7L10 25L14 19L23 19L4 1Z"/>
    <path fill="${fill}" d="M-3-4Q-25-22-23-6Q-27 18-6 9L2 4Q27 19 24-4Q24-20 3-5Z"/>
    <path d="M-20-6Q-16 0-5-1L-13 6L-3 3L1 6L15 3L7 0L21-7L2-4Z" fill="${dark}" stroke="none"/>
    <rect x="-5" y="-6" width="11" height="13" rx="4" fill="${fill}"/>
    <path d="M-19-9l6 1M-2-3h4M10-6l8-3" fill="none" stroke="#ffffff" opacity=".6" stroke-width="2.3"/></g>`;
  const bird = (color = '#3299d8') => `<g>
    <path d="M0 11L-1 17L3 18M7 11L9 17H13" fill="none"/>
    <path d="M-13 4L-27-1L-15 12Q13 23 17-2Q16-19 4-16Q-3-14-4-8Z" fill="${color}"/>
    <path fill="#ffefbb" stroke="none" d="M-8 10Q9 20 16-3Q7 3 4-1Z"/>
    <path fill="#174881" d="M-2-5L-19 6Q0 11 1-1Z"/>
    <path fill="#ffad14" d="M16-8L24-5L16-3Z"/>
    <circle cx="10" cy="-9" r="2.7" fill="#2b1b26"/>
    <circle cx="10.5" cy="-10" r="1.2" stroke="none" fill="#fff"/></g>`;
  const wings = color => `<g transform="rotate(24)">
    <path d="M0 5C-7 22-23 12-13 5Q-25-1-21-15Q-5-15 0 2Q8-17 22-15Q27-2 13 5Q21 19 0 5Z" fill="${color}" stroke="#31223d" stroke-width="2"/>
    <path d="M0 2L-17-11L-5 2L-14 3L-3 5L-10 11M0 3L16-9L5 2L13 3L3 5L9 10" stroke="#853521" fill="#fff39a"/>
    <path d="M-6-10Q0-5 0 2Q0-6 7-10" fill="none"/><ellipse cy="3" rx="2" ry="7" fill="#321833"/>
    <path d="M-18-10l1 4M18-10l-1 4" stroke="#fff" stroke-width="2.7"/></g>`;
  const face = `<g fill="#46202b" stroke="none"><ellipse cx="-9" cy="-5" rx="2.7" ry="4"/><ellipse cx="9" cy="-5" rx="2.7" ry="4"/>
    <path d="M-8 4Q0 17 8 4" stroke="#46202b" stroke-width="3" fill="none"/>
    <circle cx="-14" r="3" cy="2" fill="#fe7667"/><circle cx="14" r="3" cy="2" fill="#fe7667"/></g>`;
  const ball = color => `<ellipse cx="1" cy="19" rx="24" ry="5" fill="#4c1e36" opacity=".36" stroke="none"/>
    <circle r="21" fill="#fff7dd"/><path fill="${color}" d="M-20-6Q-6-11-5-20Q9-24 16-14Q1-14-6-8Q-12 6-6 20Q-21 16-20-6ZM-6-8Q9-7 20 5L14 15Q6-3-6-8Z"/>
    <path d="M-20 2Q-3 21 20 1Q16 20 0 21Q-18 18-20 2" stroke="none" opacity=".26" fill="#7a4265"/>
    <ellipse cx="-7" cy="-12" rx="5" ry="3.5" fill="white" stroke="none"/>`;
  const clock = `<circle cy="2" r="22" fill="#64341d"/><circle r="22" fill="#ffc04a"/><circle r="18" fill="#fff9d9"/>
    <path d="M0-14v2M14 0h-2M0 14v-2M-14 0h2M-7-6L0 0L8-10" stroke-width="2.3" fill="none"/><circle r="2.4" fill="#ac160d"/>`;
  const bee = `<g transform="rotate(20)">
    <path fill="#defbff" d="M-4-3Q-18-21-4-19Q4-19 3-6Q16-21 18-11Q18-4 7-3Z"/>
    <path d="M-15-3L-20-10M-10-4L-8-11"/><ellipse cy="5" rx="18" ry="11" fill="#ffcf16"/>
    <path fill="#372134" d="M-5-5Q-1 2-5 15L1 16Q6 5 1-6ZM9-4Q13 6 8 15L14 11L14-1Z"/>
    <circle cx="-12" cy="3" r="2"/><path d="M-16 8L-12 9" stroke="#e74720" stroke-width="2"/></g>`;
  const mug = (color = '#fcf5cf') => `<ellipse cy="16" rx="22" ry="5" fill="#59383c" stroke="none" opacity=".43"/>
    <path d="M14-6Q35-9 20 6L13 9" fill="none" stroke-width="6"/><path d="M14-6Q35-9 20 6L13 9" fill="none" stroke="${color}" stroke-width="3.5"/>
    <path d="M-17-11L-14 12Q0 21 14 12L17-11Z" fill="${color}"/><ellipse cy="-11" rx="17" ry="5" fill="#fff"/><ellipse cy="-10" rx="14" ry="3.3" fill="#61301a"/>
    <path d="M-12-3L-10 8" stroke="#fff" fill="none" stroke-width="3"/>
    <g transform="translate(2 3) scale(.44)">${heart('#f74138')}</g>`;
  const leaf = `<g transform="rotate(33)"><path d="M0 17L-5 9L-19 8L-13 2L-22-6L-12-7L-14-15L-5-9L0-21L6-8L15-14L13-5L22-5L14 3L19 8L5 10Z" fill="#ff8120" stroke="#913014"/>
    <path d="M0 22V-13M0 4L-14-4M0 5L13-4" stroke="#ae3e13" fill="none" stroke-width="2"/><path fill="#ffd349" stroke="none" d="M-2-12V1L-11-5L-6-4Z"/></g>`;
  const fish = (color, shade) => `<path fill="${color}" d="M-11-3L-24-12Q-21 1-25 11L-10 5Q3 18 23 1Q11-17-11-3Z" stroke="#032454"/>
    <path fill="${shade}" stroke="#09375a" d="M2-9Q-2-16-10-13L-9-5L6-8ZM2 2L-8 9L-5 0ZM-11-4Q-4-1-10 5L-6 8L-3-7Z"/>
    <circle fill="#fff" cx="14" cy="-2" r="3.6"/><circle cx="15" cy="-2" r="1.7" fill="#181a41"/>
    <path stroke="#fff" d="M-1-5L6-6" stroke-width="2.4"/>`;
  const note = `<path fill="#1d3048" d="M-13 7V-14L15-20V9C14 20-6 19 1 9Q3 5 11 6V-10L-9-6V10C-12 25-32 15-20 8Z" stroke="white" stroke-width="1.5"/>`;

  scenes.fair = {name:'缤纷乐园',spots:[
    at(339,115,24,'太阳的笑脸',face),
    at(714,106,26,'气球上的爱心','',heart('#fff3c2')),
    at(65,223,31,'路灯下的路标',`<path fill="#ffcd42" d="M-23-11H11L26 0L11 11H-23Z" stroke-width="2"/><path d="M-14 0H13L5-7M13 0L5 7" stroke-width="3" fill="none"/>`),
    at(166,305,32,'长椅上的小鸟',bird(),bird('#ff4835')),
    at(399,436,32,'地上的彩球','',ball('#0986e0')),
    at(663,360,23,'巧克力冰淇淋',`<path d="M-12 11Q-18 6-11 1Q-14-6-6-8Q-7-13 0-17Q0-10 7-9Q14-5 10 0Q18 4 13 11Q-1 17-12 11Z" fill="#82c6fc"/>
        <path d="M-7-4Q2 0 8-4M-10 3Q0 8 11 2M-9 9L2 11" stroke-width="3" stroke="#efffff" fill="none"/>`),
    at(501,361,23,'花盆上的蝴蝶结','',`<g transform="scale(.73)">${bow()}</g>`)
  ]};
  scenes.toys = {name:'玩具王国',spots:[
    at(641,110,27,'窗边的鸟儿','',bird()),
    at(317,233,26,'足球的花纹',star('#2a2e46','#0e1c42')),
    at(411,357,21,'机器人的心','',heart('#eb2439')),
    at(118,344,30,'小熊的领结',bow('#26cbdf','#1680a6')),
    at(671,411,27,'木马上的星星',star('#ffca22')),
    at(169,145,22,'小屋上的钟',`<g transform="scale(.7)">${clock}</g>`),
    at(384,470,20,'积木上的图案','',`<g transform="scale(.66)">${flower('#fff')}</g>`)
  ]};
  scenes.kitchen = {name:'烘焙时光',spots:[
    at(58,175,27,'向日葵上的蜜蜂',bee),
    at(168,207,21,'红杯子上的花','',`<g transform="scale(.7)">${flower('white')}</g>`),
    at(408,132,29,'窗外的小鸟',bird('#e99024')),
    at(566,136,27,'墙上的挂钟','',clock),
    at(697,234,20,'锅上的星星',`<g transform="scale(.76)">${star('#fff6cf')}</g>`),
    at(227,405,22,'画了笑脸的鸡蛋','',`<g transform="rotate(9) scale(.86)">${face}</g>`),
    at(502,307,24,'抽屉的拉手',`<path d="M-20-5L19-4V6L-20 5Z" fill="#d3985e" stroke="none"/>
      <path d="M-13-3Q-2 14 14-3" fill="none" stroke-width="4"/><circle cx="-13" cy="-3" r="4" fill="#f4aa44"/><circle cx="14" cy="-3" r="4" fill="#f4aa44"/>`)
  ]};
  scenes.library = {name:'秋日书房',spots:[
    at(112,217,23,'台灯下的流苏',`<path d="M0-20V4" fill="none" stroke-width="2"/><path d="M0 0L-9 17Q-1 22 8 17L4 0Z" fill="#ef2b21"/><circle cy="0" r="5" fill="#ffcd25"/>`),
    at(334,94,30,'梯子上的鸟儿','',bird('#f4ac24')),
    at(457,264,29,'靠垫的心形刺绣',heart('#c82520')),
    at(665,103,28,'窗上的枫叶','',leaf),
    at(550,386,28,'猫咪的蝴蝶结',`<g transform="rotate(-22) scale(.82)">${bow()}</g>`),
    at(231,393,29,'书上的蝴蝶','',wings('#2dbaef')),
    at(77,97,25,'书架上的相框',`<rect x="-17" y="-20" width="34" height="40" rx="3" fill="#c5771b"/><rect x="-13" y="-16" width="26" height="31" fill="#f8e0bd"/><g transform="scale(.56)">${flower()}</g>`)
  ]};

  scenes.flowers = {name:'街角花店',spots:[
    at(157,182,29,'花藤上的蝴蝶',wings('#ffc929'),wings('#9872ff')),
    at(369,69,26,'遮阳棚上的花朵','',flower('#fffef0')),
    at(592,211,32,'花环的缎带',`<g transform="scale(1.07)">${bow('#67d5f2','#1577b7')}</g>`),
    at(135,354,22,'自行车后座的尾灯',`<rect x="-16" y="-10" width="32" height="20" rx="7" fill="#34364c"/>
      <rect x="-13" y="-7" width="26" height="14" rx="5" fill="#ff2020"/><path d="M-9-3H4" stroke="#ffd3bf" stroke-width="3"/>`),
    at(359,455,28,'地上的落叶','',leaf),
    at(481,306,26,'花丛里的蜜蜂',bee),
    at(719,445,24,'陶盆上的雕花','',flower('#fff5b8','#5d361b'))
  ]};
  const hat = `<path d="M-22 10H21Q28 13 19 16H-19Q-29 13-22 10Z" fill="#d58f32"/>
    <path d="M-15 10L-12-10Q-3-17 12-11L16 10Z" fill="#ffc94d"/>
    <path d="M-14 4L15 3L16 10H-15Z" fill="#e83926"/><path d="M-7-9L5-10" stroke="#ffec9f" stroke-width="3"/>`;
  scenes.market = {name:'果园集市',spots:[
    at(130,279,27,'橙子上的蝴蝶','',wings('#297ec2')),
    at(265,190,26,'秤盘的指针',`<circle r="19" fill="#fcf6e4" stroke="none"/>
      <path d="M11-12L1 5L-5 0Z" fill="#c3140b"/><circle r="4" fill="#48352e"/>`),
    at(385,112,28,'遮阳伞上的小鸟',bird()),
    at(677,179,32,'小货车上的行李',`<rect x="-23" y="-6" width="47" height="20" rx="4" fill="#d07822"/>
      <path d="M-6-6V-13H7V-6M-13-5V13M13-5V13" stroke-width="3" fill="none"/><path d="M-8-2H8" stroke="#ffdc5b" stroke-width="2.5"/>`),
    at(616,354,26,'木箱上的标志','',heart('#d43134')),
    at(348,395,28,'草莓上的小蜜蜂',bee),
    at(464,469,30,'桌布上的蝴蝶结','',bow('#36b8ee','#146988'))
  ]};
  scenes.aquarium = {name:'海底隧道',spots:[
    at(170,92,27,'鲨鱼身上的花纹',`<path d="M-17-13L-11 8M-5-16L1 4M6-19L12 2" stroke="#164679" fill="none" stroke-width="6"/>`),
    at(508,102,30,'蓝色鱼群里的小鱼','',fish('#ff7823','#fff')),
    at(69,292,26,'珊瑚上的海星',star('#ff7426','#942c2c')),
    at(328,189,26,'海龟吐出的泡泡',`<g stroke="#c0fdff" stroke-width="2" fill="#8ee9fb" fill-opacity=".42">
      <circle cx="-10" cy="-11" r="9"/><circle cx="6" cy="9" r="11"/><circle cx="13" cy="-11" r="4"/><path d="M2 6l2-2M-14-12l1-2"/></g>`),
    at(569,245,31,'隧道上方的小鱼',fish('#fadb2e','#f55135'),fish('#b57aff','#442e93')),
    at(196,380,30,'长椅上的帽子','',hat),
    at(473,425,27,'地面的方向箭头',`<path fill="#d3ffff" opacity=".9" stroke="#125db0" d="M-19 10L4-7H-6L16-14L15 2L10-3L-8 13Z"/>`)
  ]};
  scenes.music = {name:'音乐阁楼',spots:[
    at(128,147,25,'绿萝上的蝴蝶','',wings('#ffd741')),
    at(295,146,24,'画中的月亮',`<circle r="16" fill="#fff9bb" stroke="#c59555"/><path fill="#ffdb72" stroke="none" d="M-8-13Q-12 9 14 4Q2 25-14 6Q-20-6-8-13"/>`),
    at(555,75,30,'窗外的飞鸟',`<path d="M-25 4Q-13 0 0 10Q11-6 24-7L9 2L1 14L-12 7Z" fill="#393259"/>
      <path d="M-7-11Q1-13 7-9Q11-17 21-18L7-6Z" fill="#393259"/>`),
    at(122,262,20,'音箱里的音符',`<g transform="scale(.73)">${note}</g>`),
    at(362,300,28,'琴凳上的杯子','',mug('#aef6ff')),
    at(608,342,28,'鼓面上的星星',star('#ffb61c')),
    at(517,440,29,'地毯上的球','',ball('#ce2461'))
  ]};

  // These two optional details per original illustration make every location
  // playable at the higher difficulties without moving old save coordinates.
  function more(key, spots) {
    for (const {x,y,r,label,a,b} of spots) {
      const markup = s => s ? `<g transform="translate(${x} ${y}) scale(1.7)" stroke="#52252a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${s}</g>` : '';
      scenes[key].spots.push({x,y,r,label,a:markup(a),b:markup(b)});
    }
  }
  more('coast', [
    {x:127, y:548, r:47, label:'花丛里的蜜蜂', b:bee},
    {x:818, y:626, r:51, label:'海面上的救生圈', a:`<g transform="scale(1 .64)">
      <ellipse cy="7" rx="25" ry="22" fill="#025273" opacity=".6" stroke="none"/>
      <circle r="18" stroke="#852520" stroke-width="15" fill="none"/>
      <circle r="18" stroke="#fffbe6" stroke-width="12" fill="none"/>
      <circle r="18" stroke="#f7391f" stroke-width="12" stroke-dasharray="14.14" fill="none"/></g>
      <path d="M-29 14H-8M4 17L25 16" stroke="#c6ffff" stroke-width="2.4"/>`}
  ]);
  more('sakura', [
    {x:442, y:422, r:48, label:'屋檐下的风铃',a:`<path d="M0-23V-12M0 6V19"/><path fill="#e64f31" d="M-13 6Q-11-13 0-12Q12-12 13 6Z"/>
      <rect x="-14" y="4" width="28" height="4" rx="2" fill="#ffca43"/><path d="M0 15L-3 25L6 23L4 14Z" fill="#78d6ef"/>`},
    {x:834,y:520,r:48,label:'栏杆上的小鸟',b:bird('#ff9142')}
  ]);
  more('alps', [
    {x:1004,y:153,r:50,label:'山间的飞鸟',a:`<path d="M-24-7Q-8-6 0 1Q13-11 26-5L11-2L1 9L-9 0Z" fill="#193956" stroke="#253447"/>`},
    {x:797,y:701,r:52,label:'草地上的球',b:ball('#ff4934')}
  ]);
  more('paris', [
    {x:920,y:176,r:47,label:'遮阳棚上的装饰',a:flower('#fffde8')},
    {x:335,y:722,r:50,label:'人行道的落叶',b:leaf}
  ]);
  more('river', [
    {x:354,y:242,r:48,label:'柳枝上的蝴蝶',a:wings('#ffad29')},
    {x:585,y:615,r:50,label:'水上的花灯',b:`<path d="M-23 6L24 6L16 17H-16Z" fill="#e67831"/>
      <path d="M-18 6L-15-13H14L18 6Z" fill="#fff39c"/><path d="M-11 5L-6-6H9L11 5" fill="#ffb036" stroke="none"/>
      <path d="M-12 20H8M-3 24H11" stroke="#ffc95c" stroke-width="2.6"/>`}
  ]);
  more('snow', [
    {x:627,y:568,r:50,label:'雪地里的彩球',a:ball('#e3273a')},
    {x:872,y:305,r:50,label:'屋檐的星星',b:star('#ffe521')}
  ]);
})();

