// The artwork for this collection is 756 × 504. Draw in its native coordinates,
// then project the pieces and hit areas together into the game's SVG viewBox.
(() => {
  const add = (id, name, spots) => { window.scenes['dream' + id] = {name, spots}; };
  const u = 1200 / 756;
  function at(x, y, r, label, a, b = '', turn = 0) {
    const place = piece => piece ? `<g transform="scale(${u}) translate(${x} ${y}) rotate(${turn})" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.3" stroke="#412036">${piece}</g>` : '';
    return { x: Math.round(x*u), y: Math.round(y*u), r: Math.round(r*u), label, a: place(a), b: place(b) };
  }
  const p = (d, fill='none', stroke, weight=1.3) => `<path d="${d}" fill="${fill}" ${stroke ? `stroke="${stroke}" stroke-width="${weight}"` : ''}/>`;
  const line = (d, color, w=1.3) => p(d,'none',color,w);
  const shape = (d, color) => p(d,color,'none');
  const oval = (x,y,rx,ry,fill,stroke) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${stroke ? 'stroke="'+stroke+'"' : ''}/>`;
  const dot = (x,y,r,fill,edge='none') => oval(x,y,r,r,fill,edge);
  const scale = (k, draw) => `<g transform="scale(${k})">${draw}</g>`;
  const glow = (color, draw) => `<g style="filter:drop-shadow(0 0 4px ${color})">${draw}</g>`;
  const shadow = (x=0,y=16,r=19) => oval(x,y,r,4,'#40223555','none');
  const white = '#fffcf2', red = '#fc3044', gold = '#ffcc29', mint = '#13e0bb', blue = '#2374df', pink = '#ff80ba';
  const glint = (x,y,r=5) => `<g transform="translate(${x} ${y})">${scale(r/6,shape('M0-6Q0 0 6 0Q0 0 0 6Q0 0-6 0Q0 0 0-6',white))}</g>`;
  const flag = color => line('M-10-20V21','#593533',2.6) + line('M-10-20V21','#ffcd62',1) +
    dot(-10,-20,2.3,gold,'#704130') + p('M-9-17Q-1-21 6-16T23-14L16-8L22-4Q14-1 5-5T-9-4Z',color) +
    line('M-7-15Q-2-18 4-15',white,1.7);
  const birds = (ink='#25385a') => {
    const wings = 'M-23 1Q-18-3-13 2Q-10-5-4-5M-1 11Q6 8 10 13Q12 5 20 4M4-9Q10-12 12-7Q14-14 20-13';
    return line(wings, ink === white ? '#44264299' : '#ffeacaaa', 4.7)+line(wings,ink,3.4);
  };
  const balloon = color => p('M-4 11L-9 1H9L4 11L3 19H-3Z','#b06b28') +
    p('M-4 8C-24-7-12-23 0-23S23-7 4 8Z',color) +
    p('M-2 7C-12-16-3-23 0-23S10-16 2 7Z',white,'#6c313c',.85) +
    line('M-4 9H4M-3 12H3',gold,2.5) + line('M-11-8Q-11-12-9-14',white,2);
  const butterfly = (color, ink='#442055') =>
    p('M0 0C-22-37-29 5-11 2C-23 16-3 22 0 5C3 22 23 16 11 2C29 5 22-37 0 0Z',color,ink,2.1) +
    line('M-6-10Q0-9 0 4Q0-9 6-10',ink) + oval(0,3,2,7,ink,'none') +
    line('M-16-8L-6-1L-14-3M16-8L6-1L14-3M-9 10L-5 5M9 10L5 5',white,2.2);
  const crown = color => p('M-15 10L-20-11L-9-3L0-17L9-3L20-11L15 10Q0 14-15 10Z',color) +
    p('M-15 4Q0 7 15 4V10Q0 14-15 10Z','#e88c23') + dot(-20,-11,2.7,gold,'#813c21') +
    dot(20,-11,2.7,gold,'#813c21') + dot(0,-17,2.7,gold,'#813c21') +
    p('M0-9L5-2L0 3L-5-2Z',red) + line('M-12 7L-3 8',white,2.2);
  const apple = (color=red) => line('M0-7Q1-16 7-19','#643514',2.6) + p('M1-12Q-10-12-12-21Q-3-22 1-12','#88ca25') +
    p('M0-10C-20-20-21 17-6 16Q0 14 6 16C21 17 19-19 0-10Z',color) +
    shape('M-12 7Q0 16 14 0Q10 19 0 13Q-9 18-12 7','#9a17265c') + line('M-10 1Q-9-5-6-6',white,3);
  const flower = (color,center=gold) =>
    p('M-8-10C-8-23 10-23 8-10C21-17 26 1 13 3C25 16 5 23 0 11C-6 23-25 16-13 3C-26 1-21-17-8-10Z', color,'#752441') +
    line('M0-10V0L10-4M-9-4L0 0L-6 10M0 0L6 10','#fff0b7',1.9) + dot(0,0,6,center,'#a5293c') + dot(-2,-2,1.8,white);
  const gem = color => p('M-21-4L-13-14H13L21-4L0 19Z',color) +
    shape('M-19-4L-7-4L0 17ZM6-4L0 17L20-4Z','#3714454a') + line('M-19-4H19M-12-13L-7-4L0 16L7-4L13-13M-7-4L0-13L7-4',white,1.6) + glint(-12,-8);
  const bow = color => p('M-4 2L-12 19L-3 16L0 5L5 19L13 16L3 1Z',color) +
    p('M0-2C-31-28-23 9-16 6L0 3L16 6C23 9 31-28 0-2Z',color) +
    line('M-16-6L-4-3L-12 0M16-6L4-3L12 0','#792545',1.4) + dot(0,-1,5,color,'#632132') +
    line('M-17-10L-12-9M-2-3H1M10-8L16-11',white,1.7);
  const wrapped = color => p('M-10-3L-23-12L-20-4L-24 4L-21 11L-9 4M10-3L23-12L20-4L24 4L21 11L9 4',color) +
    oval(0,0,14,12,color) + p('M-12 5Q0-1-2-12L5-11Q5 0-7 10ZM2 12Q12 4 11-7L14-1Q13 7 2 12',white,'none') +
    line('M-10-3L-8-6',white,2.6);
  const heart = color => p('M0 16C-5 12-25-1-15-12Q-7-19 0-9Q7-19 15-12C25-1 5 12 0 16Z',color) +
    line('M-12-5Q-11-10-7-10',white,2.5);
  const leaf = color => p('M-16 12Q-26-18 21-16Q19 20-16 12Z',color,'#203120') +
    line('M-21 17L12-10M-9 7L-10-6M-4 3L10 2','#446724',2) + line('M-13 0Q-8-10 4-11','#ffe886',2);
  const snail = p('M-17 9L-20-3Q-13-8-10 2L10 9L22 13Q9 17-13 15Z','#ffca53') +
    line('M-18 2L-22-10M-16 1L-12-10','#40212f',2) + dot(-22,-10,2.7,'#291931') + dot(-12,-10,2.7,'#291931') +
    dot(4,0,14,'#e16729','#502037') + line('M-3 11C-18-7 10-21 14-3C17 9-1 11-1 1Q0-5 6-3','#733539',2.4) + glint(-3,-7);

  add('castle', '晴空王城', [
    at(119,137,24,'树上的苹果',apple()),
    at(305,85,28,'山上的热气球',balloon(red),balloon('#743cd9'),9),
    at(524,169,25,'正殿的金冠','',crown(gold)),
    at(657,213,23,'圆塔的拱窗','',p('M-10 14V-4A10 10 0 0 1 10-4V14Z','#282949','#673f3a',2)+line('M-10-2H10M0-13V13','#e8a235',2)+p('M-13 13H13V17H-13Z','#ffedbd')),
    at(162,252,27,'山林前的飞鸟',birds()),
    at(386,382,25,'花田的蝴蝶','',butterfly('#a756ff'),19),
    at(556,450,25,'路上的落叶',leaf('#ffbd18'),'',16)
  ]);
  add('candy', '糖果王国', [
    at(62,180,24,'蝴蝶结的装饰',heart('#2ce3d0'),flower('#f94a6b')),
    at(346,51,28,'飘在空中的糖果',wrapped('#a53fe4'),'',-26),
    at(628,122,27,'冰淇淋的彩糖','',wrapped('#27d8b9'),19),
    at(239,243,22,'蛋糕屋上的心形糖',scale(.87,heart(red))),
    at(549,341,24,'大门的花朵','',flower('#834aff')),
    at(122,434,26,'软糖上的蝴蝶',butterfly('#60e5ff'),'',-18),
    at(396,446,28,'巧克力河里的甜甜圈','',oval(0,4,22,13,'#d8803b')+oval(0,0,22,12,pink)+oval(0,0,8,4,'#8c341d')+line('M-14-5L-11-7M10 4L13 6M-12 6H-8M3-8H8',white,2.8)+line('M-2 8H2M13-5L16-3',mint,2.6),14)
  ]);
  add('mushroom', '蘑菇村庄', [
    at(60,115,25,'树洞',oval(0,0,15,22,'#653721')+oval(1,1,12,17,'#22192a')+line('M-13 12Q-8 20-2 20','#e8984a',2),'',22),
    at(234,156,25,'屋顶的瓢虫','',dot(0,0,16,red,'#3b1f2f')+dot(-5,-13,8,'#321c2d')+line('M-3-7L5 14M-7-15L-15-19M-2-16L1-22','#311925',2)+dot(-8,0,3,'#241831')+dot(-3,8,3,'#241831')+dot(7,-3,3,'#241831')+dot(10,5,2,'#241831')+dot(-7,-15,2,white),-31),
    at(438,106,26,'光柱里的蝴蝶',butterfly(blue),butterfly('#ff8628'),14),
    at(627,98,26,'大蘑菇的旗子',flag('#61e0d4')),
    at(238,341,24,'门上的木心','',heart('#eb3c43')),
    at(424,439,27,'路上的蜗牛',snail),
    at(651,376,29,'栅栏上的花','',flower('#fff6da'),-10)
  ]);
  add('sky', '浮空群岛', [
    at(167,155,25,'气囊的纹章',crown(gold),heart(red),12),
    at(355,74,27,'远处的白鸟','',birds(white)),
    at(610,108,27,'神殿的钟面',dot(0,0,18,'#fff1c4','#75422c')+line('M0-13V0L10 5','#5a3448',3)+dot(0,0,2.7,'#c68729')),
    at(322,237,27,'小岛下的气球','',balloon('#d64e40'),-8),
    at(103,376,30,'云中的风筝',p('M0-20L17-5L0 16L-17-5Z',red)+shape('M0-19V15L16-5Z',gold)+line('M0 16Q-1 26 12 21','#8e3238',2.1)+line('M-15-5H15M0-18V14','#754c49'),'',18),
    at(530,325,27,'树梢旁的旗子','',flag('#ff475b')),
    at(685,428,28,'岩壁的水晶',p('M-19-16L-8-17L-6 1L2-19L11-16L15 6L8 16L3 7L-8 20Z','#7bc7ef',white)+line('M-15-14L-7 12L-6 1M5-15L8 9',white),'')
  ]);


  const comet = glow('#adccff',shape('M-17 7L23-12L-13 10',white)+shape('M-16 6L17-13L-14 7','#ffffffaa')+glint(-14,8,10)+dot(-14,8,2.5,white));
  const porthole = color => dot(0,0,14,'#d3dbec','#171c3a')+dot(0,0,11,color,'#252349')+
    line('M-7 2Q-7-5-2-6',white,2)+dot(4,-4,1.7,white);
  const ufo = color => oval(0,4,17,8,'#465387') + p('M-13 0Q-12-14 0-14Q12-14 13 0Z',color,'#272446') +
    line('M-7-6Q-4-11 1-10',white,2) + oval(0,2,23,5,'#dedcf7') +
    [-13,-5,5,13].map(x=>dot(x,3,2,color,'#29296a')).join('') + glow('#22eeff',oval(0,12,9,2,'#8cffff','none'));
  const pebble = color => shadow(-1,8,21) + p('M-19 7L-10-6L6-12L19 5L9 11L-12 10Z',color,'#333354') +
    shape('M-18 7L-10-5L5-11L-2 2L-3 9L-12 9Z','#28214c99')+line('M2-6L5-8L12-1','#ffeddd',2);
  const gear = color => p('M-5-17H5V-13L10-10L13-12L18-4L14-1V3L18 5L13 13L10 11L5 14V18H-5V14L-10 11L-13 13L-18 5L-14 3V-1L-18-4L-13-12L-10-10L-5-13Z',color,'#22233c') +
    dot(0,0,8,'#303c62','#0e1a3a') + dot(0,0,5,'#33deec') + glint(-2,-2,3);
  const crescent = glow('#ffce71',p('M-4-19A19 19 0 1 0 18 7A18 18 0 0 1-4-19Z','#fff39f',white,1.2)+glint(10,-9,6));
  const fish = color => p('M-14-2Q-19-10-23-10L-22 1L-25 10L-13 5Q4 19 21 2Q4-15-14-2Z',color) +
    p('M-7-5L-4-12L7-8M-7 8L-3 13L4 11',color) + dot(10,0,3,'#151035',white) + dot(11,-1,1,white) +
    line('M2-5Q-2-2 2 7M-5-3Q-9 0-6 6','#fffdcc',3);
  const lily = (color=pink) => oval(0,10,22,5,'#6ea932','#294037') +
    p('M0 10Q-13 6-10-9L-6-6L0-17L6-6L10-9Q13 6 0 10Z',color,'#a6285f') +
    p('M0 10Q-14 13-21-3Q-9-4 0 8Q8-4 21-3Q15 13 0 10Z',color,'#a6285f') +
    line('M-7-6L-1 5L3-5M6 7L14 1M-6 7L-14 1','#fffde0',2);
  const egg = color => shadow(1,17,17) + p('M-14 4C-9-29 10-28 14 4C19 24-17 24-14 4Z',color) +
    dot(-6,-7,4,'#9b5f58')+dot(6,1,5,'#9b5f58')+dot(-7,9,3,'#9b5f58')+line('M-8 1L-5-8',white,2);
  const crack = color => line('M-22-9L-10-3L-2-4L3 2L13 1L23 8M-2-4L-1-12L6-17M13 1L11 8L5 13',color,2.8) +
    line('M-21-7L-10-1L-3-2M4 4L12 3L22 10','#facfc2',1.1);
  const flare = glow('#ff5928',p('M-15 13Q-9-8-18-5Q-7-7-8-24Q5-16 4-7Q11-11 11-17Q20-7 14 9Q9 20-15 13Z','#fa6d1c','#ad2935') +
    shape('M-9 12Q-1 4-4-8L2 0L8-6Q15 15-9 12','#fff16a')+dot(16,-16,2,'#ffc528'));
  const crystals = color => p('M-14 14L-23-4L-20-11L-10-8L-6 7L-9-15L-2-23L5-15L4 4L12-11L20-14L21-4L10 15Z',color,white) +
    line('M-9-15L-3-11L5-15M-3-11L0 13M-23-4L-16-3L-11-8M-16-3L-8 13M20-14L16-5L9 12',white) + glint(-3,-11,5);

  add('moon', '月球基地', [
    at(321,103,27,'远处的飞碟',ufo('#8af7ff'),'',-16),
    at(658,52,29,'流星','',comet),
    at(136,246,26,'温室里的果实','',scale(.88,apple(red))),
    at(399,212,25,'圆顶的舷窗',porthole(blue)),
    at(650,214,22,'火箭侧窗',scale(.84,porthole('#c43735')),scale(.84,porthole('#44deff'))),
    at(242,417,24,'车轮中心的齿轮','',scale(.93,gear(gold))),
    at(539,348,29,'陨石坑里的访客','',line('M0 0V-21','#66d693',2.8)+dot(0,-21,4,'#d4ff5d','#233343')+
      p('M-19 12Q-22-12 0-12Q21-12 19 12Q0 15-19 12Z','#86de46')+
      oval(-8,2,4,6,'#171436')+oval(8,2,4,6,'#171436')+dot(-9,0,1.5,white)+dot(7,0,1.5,white)+line('M-3 7Q0 10 3 7','#161631',1.6))
  ]);
  add('bot', '未来之城', [
    at(141,101,24,'圆顶上的信号灯',line('M0-12V16','#182b4a',4)+dot(0,-10,9,red,'#332340')+glint(-2,-13)),
    at(359,133,21,'高塔的圆窗','',scale(.85,porthole(mint))),
    at(597,80,22,'飞车的标志',scale(.84,gear(gold)),scale(.84,gear('#fe5f6d')),-8),
    at(237,319,23,'机器人的领结','',scale(.83,bow(red)),-10),
    at(428,424,30,'路面的裂纹',crack('#87535d')),
    at(604,301,26,'瀑布前的蝴蝶','',butterfly('#ff7c24'),12),
    at(83,384,23,'花坛的叶子',scale(.9,leaf('#83cf18')),'',-13)
  ]);
  add('dino', '恐龙山谷', [
    at(88,112,22,'棕榈树上的水果','',oval(0,1,14,18,'#ac5928')+line('M-7 12Q-17-6-4-13','#e69533',2)+dot(4,-8,2,'#4f251d')+dot(9,-5,2,'#4f251d')+dot(4,-2,2,'#4f251d'),16),
    at(360,106,26,'远处的飞鸟',birds()),
    at(657,84,27,'火山溅出的火焰','',flare,26),
    at(174,235,25,'蓝恐龙的斑点',dot(-10,0,8,'#1351a7')+dot(4,-11,6,'#17529a')+dot(9,8,7,'#235fa8')),
    at(411,305,25,'草丛里的恐龙蛋','',egg('#fff1b6')),
    at(597,308,25,'三角龙的蝴蝶',butterfly('#9c26d2'),butterfly('#12eada'),-20),
    at(347,395,28,'水面的荷花',lily(white))
  ]);
  add('dragon', '火山宝藏', [
    at(92,67,26,'夜空的月牙','',crescent),
    at(336,95,28,'飞溅的岩浆',flare,'',-33),
    at(536,90,25,'小龙的王冠','',crown(gold),8),
    at(669,196,27,'翅膀的斑纹',dot(-11,6,7,'#b42c33')+dot(1,-10,5,'#b42c33')+dot(12,2,6,'#b42c33')),
    at(466,369,27,'金币堆里的宝石',gem('#e22858'),gem('#1792f3'),-16),
    at(242,336,27,'岩石边的龙蛋','',egg('#fca234')),
    at(626,446,31,'山岩上的水晶',crystals('#62c9ff'))
  ]);


  const anchor = line('M0-8V18M-11-5H11M-17 5Q-13 17 0 18Q15 16 17 5M-20 11L-17 4L-10 9M10 9L17 4L20 11','#1e2953',4) +
    dot(0,-14,6,'none','#1e2953') + dot(0,-14,5,'none','#1e2953') + dot(0,-14,4,'none','#1e2953');
  const star = color => p('M-5-6L0-20L6-6L21-5L9 4L12 19L0 10L-14 18L-10 3L-21-5Z',color,'#69404b') +
    line('M0-14V1L15-4M-13-3L0 1L-9 12M1 1L9 12','#ffefac',2.6) + dot(0,1,3,white);
  const bubbles = [[-8,12,9],[7,-2,7],[-3,-15,5],[9,-21,3]].map(([x,y,r]) =>
    dot(x,y,r,'#73e9ff55','#adf7ff') + dot(x-r*.4,y-r*.4,r/4,white)).join('');
  const shell = color => p('M-5 15Q-29 1-20-9Q-15-15-12-12Q-8-18-3-15Q1-20 6-14Q14-16 15-10Q34-5 6 15Z',color,'#944568') +
    line('M-14-9L-3 13L-5-11M0 13L5-10M1 13L15-7','#fff0d5',2) +
    p('M-7 12H7L8 16H-8Z','#fff3c6','#92486d');
  const jelly = color => glow('#73e2ff',line('M-10 1Q-16 9-10 13Q-6 18-10 21M-3-2Q4 10-2 18M10 1Q17 10 11 14Q6 16 9 22','#ffe5ee',2.2)+
    p('M-17 1C-16-23 16-23 17 1Q12 8 6 3Q0 9-5 3Q-10 8-17 1Z',color,'#fff0ef')+line('M-10-5Q-8-10-3-11',white,2.6)+dot(6,-4,2,white));
  const crystalBall = color => dot(0,0,15,color,'#584070') + line('M-10-2Q-8-11-1-10M6 10L10 6',white,3) + glint(-2,-7,4);
  const potion = color => p('M-6-18H6V-5C19 0 18 17 10 19H-10C-18 17-19 0-6-5Z','#e8ebff6e','#ffeaee') +
    p('M-12 3Q-3-1 12 3Q16 13 9 17H-9Q-16 14-12 3Z',color,'#5d377a') + oval(0,3,12,2.3,color,'#ffdaea') +
    p('M-7-22H7L5-14H-5Z','#c98542','#59312a') + line('M-8-12H8M-9 7V12',white,2.2);
  const key = dot(-11,0,8,'none','#854122')+dot(-11,0,7,'none','#ffd346')+dot(-11,0,6,'none','#ffd346')+
    dot(-11,0,5,'none','#ffd346') + p('M-6-3H22V7H17V2H13V7H8V2H-6Z',gold,'#80462c')+line('M-3-1H18',white)+glint(-15,-6,4);
  const bookMark = p('M-6-26H6V21L0 14L-6 21Z',red,'#82142d') + line('M-3-19V12M3-20V12',gold,1.1);
  const charm = glow('#ffb940',line('M-17-17Q-11-9 0-7Q10-10 16-16','#ffe78b',2.8)+
    p('M-10 7Q-8 5-8 2A8 8 0 0 1 8 2Q8 5 11 7V11H-10Z',gold,'#8b410c')+ dot(0,13,3,'#ffac1b','#8b410c')+line('M-7 7H8M-4 2Q-4-2-1-3',white,2));
  const stool = color => glow('#52e7fc',p('M-3-2H3L6 16H-6Z','#b2dfff','#213050') +
    p('M-21 1C-15-24 16-24 21 1Q0 5-21 1Z',color,'#a9eeff')+dot(-9,-6,3,white)+dot(1,-11,3,white)+dot(10,-6,2.4,white));

  add('pirates', '寻宝海湾', [
    at(243,198,26,'主帆上的船锚',anchor,'',7),
    at(367,49,28,'海鸥群','',birds()),
    at(699,119,26,'树上的椰子',oval(0,1,16,19,'#ae5c22')+line('M-9 10Q-19-3-6-14','#f2a343',2.4)+dot(3,-10,2,'#40202f')+dot(9,-5,2,'#40202f')+dot(3,-2,2,'#40202f'),'',-14),
    at(75,255,23,'船尾的舷窗','',porthole('#22c9df')),
    at(467,358,28,'浅滩上的石头','',pebble('#b1896a'),-8),
    at(328,457,26,'沙滩上的贝壳',shell(pink),'',16),
    at(631,342,26,'箱子里的宝石',gem('#25d999'),gem('#b549f7'),11)
  ]);
  add('palace', '深海宫殿', [
    at(201,96,28,'鱼群旁的小鱼',fish('#ff6d16'),fish('#eb4cae'),18),
    at(360,64,28,'宫殿上方的气泡','',bubbles),
    at(628,125,26,'塔楼前的小水母',jelly('#fe7faf')),
    at(485,202,25,'贝壳上的珍珠','',crystalBall('#fcf3ed')),
    at(95,327,25,'珊瑚上的海星','',star('#fc9770'),-23),
    at(370,389,28,'台阶前的游鱼',fish(gold),'',-8),
    at(639,398,27,'珊瑚旁的彩贝','',shell('#61f4ed'),23)
  ]);
  add('magic', '魔药工坊', [
    at(131,93,27,'吊着的金钥匙',dot(-20,0,4,'#6e3626','#f8b53c')+key,'',84),
    at(359,147,25,'蒸汽里的魔法星星','',glow('#ffac37',star(gold)),13),
    at(591,94,25,'窗外的月牙',crescent),
    at(60,341,26,'水晶的颜色',crystals('#23ebd0'),crystals('#fac855')),
    at(230,326,26,'书架上的药瓶','',potion(red)),
    at(544,432,29,'书里的红丝带','',bookMark,8),
    at(648,244,29,'水晶球里的气泡',bubbles)
  ]);
  add('woods', '月光秘林', [
    at(113,126,27,'树上的夜光蘑菇',stool('#218cff')),
    at(276,97,26,'枝头的发光蝴蝶','',glow('#ff63dd',butterfly('#ff84d5','#fcecff')),-14),
    at(413,191,28,'林间的飞鸟',birds(white)),
    at(547,166,27,'白鹿的铃铛','',charm,-24),
    at(202,362,26,'小路旁的花',flower('#ff7ae3'),flower('#dbff89')),
    at(377,422,27,'池水中的荷花','',glow('#74f5ff',lily('#57deff'))),
    at(667,355,27,'水面的发光蝴蝶',glow('#eff970',butterfly('#ffd31a',white)),'',22)
  ]);
})();
