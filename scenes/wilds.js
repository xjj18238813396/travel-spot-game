(() => {
  // Placement uses coordinates on the original 768 × 512 tiles, trimmed by 3px and 2px.
  function spot(x, y, label, left, right = '', r = 46, tilt = 0, size = 1) {
    x = Math.round((x - 3) / .635);
    y = Math.round((y - 2) / .635);
    const place = art => art && `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${size})" stroke-linecap="round" stroke-linejoin="round">${art}</g>`;
    return {x, y, r, label, a: place(left), b: place(right)};
  }

  const both = draw => [1, -1].map(s => `<g transform="scale(${s} 1)">${draw}</g>`).join('');
  const shadow = '<ellipse cx="3" cy="23" rx="30" ry="6" fill="#40210f" opacity=".38"/>';
  const pink = '#ff5c93', red = '#f83a27', blue = '#2fa4ff', lemon = '#ffdb30', cream = '#fffde0', mint = '#68d8aa';
  const butterfly = c => `
    ${both(`<path d="M-1-3C11-29 39-36 35-17Q33-5 20 0C34 12 15 33 1 12Z" fill="#301526" stroke="#1e1122" stroke-width="1.5"/>
      <path d="M2 3Q7-17 29-23Q29-6 2 3M4 6Q27-3 18 14Q11 24 4 6" fill="${c}"/>
      <path d="M5-1L25-12M4 7L15 12M1-5Q6-16 13-16" stroke="#33191e" stroke-width="2" fill="none"/>
      <path d="M9-5Q16-16 25-17L22-14Z" fill="white" opacity=".67"/>
      <g fill="white"><circle cx="32" cy="-21" r="1.7"/><circle cx="29" cy="-12" r="1.7"/><circle cx="22" cy="9" r="1.6"/></g>`)}
    <ellipse cy="4" rx="3" ry="15" fill="#230d24"/><circle cy="-8" r="4" fill="#260a1d"/>`;
  const dragonfly = `
    ${both(`<path fill="#e3ffff" stroke="#244769" stroke-width="2.3" d="M1-8Q31-27 39-20Q48-10 2-5Q46-6 31 6Q26 10 2-3Z"/>
      <path stroke="#78c6dd" fill="none" d="M6-8L33-17M5-5L30 2"/>`)}
    <path d="M0-10V24" stroke="#204457" stroke-width="7"/>
    <path d="M-1-8V22" stroke="#12dff8" stroke-width="3" stroke-dasharray="5 3"/>
    <circle cy="-12" r="6" fill="#15619e" stroke="#13365c" stroke-width="2"/><circle cx="-1" cy="-14" r="2" fill="white"/>`;
  const bee = `<g stroke="#4d2616" stroke-width="2.1">
    <path d="M-3 4Q-33-4-29-15Q-25-22-15-15Q-24-31-11-30Q3-28-3 4" fill="#f1ffff"/>
    <path d="M-23 2L-35 5L-21 12" fill="#52200c"/>
    <ellipse cx="-5" cy="5" rx="23" ry="15" fill="#ffce27"/>
    <path d="M-18-6Q-25 6-18 16M-4-8Q-13 4-5 18" stroke-width="6" fill="none"/>
    <circle cx="16" cy="3" r="13" fill="#ffb023"/>
    <path d="M15-10Q15-19 9-19M20-9Q23-16 28-16" fill="none"/>
    <circle cx="19" r="3" fill="#26101c"/><circle cx="18" cy="-1" r="1.5" fill="#fff" stroke="none"/>
    <path d="M-13-3L-7-6" stroke="#fff9b5" stroke-width="3"/></g>`;
  const flower = (c, edge='#b13f20') => `<g>
    ${Array.from({length: 8}, (_, i)=>`<g transform="rotate(${45*i})">
      <path d="M0 0Q-19-25-3-30C9-34 16-19 0 0Z" fill="${c}" stroke="${edge}" stroke-width="1.3"/>
      <path d="M0-7L-3-22L3-12" fill="#ff9347" opacity=".64"/><path d="M-6-23Q-6-27-1-28" fill="none" stroke="white" stroke-width="2" opacity=".65"/></g>`).join('')}
    <circle r="10" fill="#ffac1c" stroke="#a53a01" stroke-width="2"/><ellipse cx="-2" cy="-4" rx="6" ry="3" fill="#fff561"/>
    <path d="M-5 3L-2 5M4 3L6 1" stroke="#db6911" stroke-width="3"/></g>`;
  const berry = (c=red) => `<g stroke="#62200f" stroke-width="2">
    <path d="M-1-12C-40-30-35 31-6 29Q0 27 7 29C27 34 42-24-1-12Z" fill="${c}"/>
    <path d="M-25 8Q3 32 24-2Q22 27 6 27Q0 24-7 27Q-20 26-25 8" fill="#891910" opacity=".48" stroke="none"/>
    <path d="M-1-9Q-3-25-10-30" fill="none" stroke-width="5"/>
    <path d="M-2-15Q-1-33 22-31Q18-18-2-15" fill="#a1d715" stroke="#27410e"/>
    <path d="M-19 1Q-18-6-12-6" stroke="#fff3bc" stroke-width="5" fill="none"/></g>`;
  const ladybug = `<g stroke="#261625" stroke-width="2.5">
    <ellipse cy="-13" rx="13" ry="12" fill="#2b2127"/><path d="M-12-11L-25-18M13-12L24-20M16 7L27 4M16 14L25 23M-17 15L-21 24M-19 3L-26 7"/>
    <ellipse cy="5" rx="21" ry="22" fill="#ef3419"/><path d="M0-15L0 24"/>
    ${both('<circle cx="10" cy="-3" r="3.5"/><circle cx="11" cy="12" r="4"/>')}
    <ellipse cx="-11" cy="-8" rx="6" ry="3" fill="white" stroke="none" opacity=".8"/></g>`;
  const cap = c => `${shadow}<g stroke="#5f3218" stroke-width="2">
    <path d="M-8 1L-13 20Q-13 28 1 27Q14 27 13 20L7 1Z" fill="#f4d496"/>
    <path d="M-2 7L-5 22" stroke="#fff2cb" stroke-width="6"/>
    <ellipse rx="29" ry="7" fill="#ffbf74"/>
    <path d="M-31 0Q-24-30 0-31Q22-31 31 0Q1 7-31 0Z" fill="${c}"/>
    <g fill="#fff3d9" stroke="none"><ellipse cx="-14" cy="-12" rx="5" ry="6"/><ellipse cx="1" cy="-24" rx="7" ry="4"/><circle cx="9" cy="-8" r="5"/></g></g>`;
  const bow = c => `
    ${both(`<path d="M3 3L6 27L14 20L23 22L11 0Z" fill="${c}" stroke="#77122b" stroke-width="2"/>
      <path d="M1-4Q35-30 31-12Q30-9 32 8Q32 22 1 4Z" fill="${c}" stroke="#6b2633" stroke-width="2.4"/>
      <path d="M5 0L23-9L16 0L24 8Z" fill="#a92148" opacity=".6"/><path d="M16-11L25-16" stroke="white" stroke-width="3" opacity=".6"/>`)}
    <rect x="-8" y="-8" rx="4" width="16" height="16" fill="${c}" stroke="#6b2633" stroke-width="2"/>`;
  const bird = (c=blue) => `<g stroke="#332128" stroke-width="2.2">
    <path d="M-8 13L-9 25L-5 26M5 15V25L12 26M-12 9L-35 2L-25 16H-11" fill="${c}"/>
    <path d="M-20 6Q-18-6-6-10C-6-37 26-33 26-14Q26-7 18-5Q21 20 0 20Q-18 20-20 6Z" fill="${c}"/>
    <path d="M-9 15Q3 10 5-4Q11 1 16-4Q17 21-9 15" fill="#fff5d0" stroke="none"/>
    <path d="M0-3Q-6-9-23 9Q-5 16 0-3" fill="${c}"/>
    <path d="M-16 7L-5 1M5-22L11-24" stroke="#fff" stroke-opacity=".65" stroke-width="3"/>
    <circle cx="15" cy="-15" r="3"/><path d="M24-14L35-10L24-8Z" fill="#ffb123"/></g>`;
  const gulls = `<g fill="#292c42">
    <path d="M-40-7Q-17-8-11 4Q-2-9 19-10Q0-5-11 14Q-24-3-40-7Z"/>
    <path d="M3-17Q14-22 23-13Q28-22 44-24Q28-17 23-6Q15-13 3-17Z"/></g>`;
  const sail = c => `<g stroke="#254159" stroke-width="2">
    <path d="M-33 24H29M-17 28H17" stroke="white" stroke-width="3"/>
    <path d="M-31 13H33L20 22H-22Z" fill="#faefda"/>
    <path d="M-27 16H25" stroke="#de4727" stroke-width="3"/>
    <path d="M-2-36V13M2-25Q18-13 24 8H2Z" fill="white"/><path d="M-6-31Q-26-13-27 8H-6Z" fill="${c}"/>
    <path d="M-23-5H-8L-8-12H-20Z" fill="#fff5da" stroke="none"/></g>`;
  const fish = (c=lemon) => `<g stroke="#11385d" stroke-width="2.3">
    <path d="M-22-5L-42-16Q-38 3-42 17L-19 8M-15-12Q-16-30 9-20L11-8M-13 12Q-7 28 14 16" fill="${c}"/>
    <path d="M-28 1C-18-22 21-27 33-1C20 21-15 26-28 1Z" fill="${c}"/>
    <path d="M-22 4Q2 15 26 3Q4 27-22 4" fill="#fffce0" stroke="none"/>
    <path d="M-9-13Q-15 0-8 13M3-15Q-3-2 4 13" fill="none" stroke="#245195" stroke-width="5"/>
    <circle cx="18" cy="-4" r="6" fill="white"/><circle cx="20" cy="-4" r="3"/>
    <path d="M23 3Q26 5 29 2M-21-3L-17-7" fill="none"/></g>`;
  const bubbles = `<g stroke="#c3ffff" stroke-width="2" fill="#aae8ff" fill-opacity=".33">
    <circle cx="-10" cy="10" r="15"/><circle cx="11" cy="-19" r="10"/><circle cx="17" cy="2" r="4"/>
    <path d="M-20 8Q-19 1-12 1M5-19Q6-24 10-24" stroke="white" stroke-width="4" fill="none"/></g>`;
  const shell = c => `${shadow}<g stroke="#873e34" stroke-width="2">
    <path d="M0 24C-31 13-41-10-29-12Q-28-24-16-20Q-8-32 3-24Q13-31 20-19Q30-20 30-10Q43 5 0 24Z" fill="${c}"/>
    <path d="M-26-10Q-20 2-4 18M-15-18L-1 19M2-22L1 16M19-17L4 17M28-9L7 16" stroke="#fffde7" stroke-width="4" fill="none"/>
    <path d="M-12 24L-9 18L6 18L12 24Z" fill="#ffba94"/></g>`;
  const starfish = c => `<path d="M0-33Q4-34 10-10L33-7Q40-5 17 10Q27 42 14 30L0 19L-18 31Q-26 37-16 9Q-48-12-29-7L-9-11Z" fill="${c}" stroke="#923323" stroke-width="2.1"/>
    ${[0,72,144,216,288].map(a=>`<path transform="rotate(${a})" d="M0-4V-24" stroke="#fff198" stroke-width="4" stroke-dasharray=".6 4"/>`).join('')}`;
  const flag = c => `<path d="M-18 30L-18-29" stroke="#5c2b20" stroke-width="4"/>
    <circle cx="-18" cy="-29" r="4" fill="#ffb925" stroke="#671e11" stroke-width="1.8"/>
    <path d="M-16-26C4-38 8-16 28-24Q14-9 16 0Q-4-7-16 1Z" stroke="#722117" stroke-width="2" fill="${c}"/>
    <path d="M-12-22Q-2-26 5-20" stroke="#fff5c8" fill="none" stroke-width="3"/>`;
  const knot = `<ellipse rx="19" ry="30" fill="#713c1e" stroke="#43210c" stroke-width="2"/>
    <ellipse rx="12" ry="22" fill="#bd7530" stroke="#4e240c" stroke-width="2"/>
    <ellipse rx="7" ry="14" fill="#472615"/><path d="M-19 30Q-26 21-24 2" stroke="#e18830" stroke-width="3" fill="none"/>`;


  const pocket = c => `<path d="M-26-23H25V18L-2 30L-26 14Z" fill="${c}" stroke="#3f2316" stroke-width="3"/>
    <path d="M-20-18H20V15L-2 24L-20 11Z" stroke="#fff2c8" stroke-width="2.3" stroke-dasharray="4 5" fill="none"/>
    <path d="M-26-14H25" stroke="#3f261b" stroke-width="3"/>
    <circle cy="-12" r="3" fill="#ecaf60" stroke="#3b2111" stroke-width="2"/>`;
  const bell = `<path d="M-11-29L-3-8L9-8L13-28" fill="#a5210d" stroke="#431815" stroke-width="2"/>
    <circle cy="18" r="10" fill="#a8580c" stroke="#503216" stroke-width="2"/>
    <path d="M-22 16Q-15 6-15-4Q-15-19 0-19Q15-19 15-4Q16 7 22 16Q0 23-22 16Z" fill="#ffbd1d" stroke="#693015" stroke-width="2.5"/>
    <path d="M-13 10H13M-8-3L-9 3" stroke="#fff68a" stroke-width="5"/>`;
  const roundWindow = `<circle r="27" fill="#fff4d6" stroke="#4a1e12" stroke-width="3"/>
    <circle r="21" fill="#24445f" stroke="#662916" stroke-width="2"/>
    <path d="M-17-2L-8-15L4-17L-15 10M4 11L14-6L14 2L8 14" fill="#8cd4ff"/>
    <path d="M0 21V-21M-21 0H21" stroke="#fff4d6" stroke-width="5"/>`;
  const sprig = c => `<g stroke="#15523d" stroke-width="2">
    <path d="M0 35C-31 18-38-8-31-19C-29-25-12-9-6 9C-14-28 4-44 8-36Q19-15 4 13C20-23 39-28 30-4Q23 21 0 35Z" fill="${c}"/>
    <path d="M0 30L-25-6M-1 29L4-27M2 31L24-6" fill="none" stroke="#b4ef5f" stroke-width="3"/></g>`;

  window.scenes.wildcamp = {
    name: '湖畔露营',
    spots: [
      spot(68, 88, '树干上的树结', knot, '', 41, 18),
      spot(59, 240, '帐篷的小窗', '', roundWindow, 37, -15, .91),
      spot(133, 423, '背包的口袋', pocket('#ef8e26'), pocket('#3460ac'), 40, -6, .87),
      spot(347, 231, '椅背上的小鸟', bird(lemon), '', 45),
      spot(462, 60, '山间的飞鸟', '', gulls, 47, 6),
      spot(641, 216, '湖上的小帆船', sail(red), sail(lemon), 42, 0, .94),
      spot(592, 398, '草地上的蘑菇', '', cap(red), 48, -8)
    ]
  };

  window.scenes.wildfarm = {
    name: '苹果农场',
    spots: [
      spot(110, 61, '苹果的颜色', berry(lemon), berry(red), 43, 13),
      spot(424, 192, '谷仓的小圆窗', '', roundWindow, 35, 0, .66),
      spot(596, 67, '飞过风车的小鸟', gulls, '', 42, 9, .88),
      spot(170, 282, '奶牛的铃铛', '', bell, 37, 11, .8),
      spot(307, 345, '母鸡的蝴蝶结', bow(pink), '', 35, -14, .8),
      spot(531, 294, '草地上的蜜蜂', '', bee, 43, -16),
      spot(685, 411, '向日葵上的瓢虫', ladybug, '', 41, 25)
    ]
  };

  window.scenes.wildbeach = {
    name: '椰林沙滩',
    spots: [
      spot(161, 46, '椰树上的鸟', bird(red), bird(blue), 46, 12),
      spot(108, 321, '花丛里的蝴蝶', '', butterfly(lemon), 49, -22),
      spot(403, 83, '天空中的海鸥', gulls, '', 49, 10),
      spot(512, 205, '海上的帆船', '', sail(red), 47, 0, 1.1),
      spot(640, 65, '遮阳伞上的海星', starfish(pink), '', 45, 17, .93),
      spot(251, 382, '沙堡的贝壳', '', shell('#ff966a'), 36, -10, .72),
      spot(543, 452, '太阳镜旁的海星', starfish(red), starfish(blue), 42, -16, .97)
    ]
  };

  window.scenes.wildreef = {
    name: '珊瑚秘境',
    spots: [
      spot(182, 52, '鱼群旁的水泡', '', bubbles, 48, 15, 1.2),
      spot(79, 266, '珊瑚上的海星', starfish(lemon), '', 46, -9, 1.1),
      spot(393, 250, '小丑鱼身边的鱼儿', fish(lemon), fish(pink), 52, 9, 1.1),
      spot(550, 97, '龟壳上的花纹', '', `<path d="M-31-14L-17-28L16-24L34 4L19 24L-17 18Z" fill="#638147" stroke="#ffedb2" stroke-width="3"/>
        <path d="M-18-22L22 16L4-12L23 1L13-19Z" fill="#e6b546"/>`, 43, 5),
      spot(713, 208, '海草旁的泡泡', bubbles, '', 41, -10),
      spot(238, 422, '珊瑚里的贝壳', '', shell('#ff966a'), 44, 14),
      spot(457, 440, '沙地里的海草', sprig('#11b89e'), '', 48, -13)
    ]
  };

  const balloon = c => `<g stroke="#4c2521" stroke-width="2">
    <path d="M-9 17L-5 31H5L9 17" fill="none"/>
    <path d="M-6 29H6L4 36H-4Z" fill="#9c5223"/>
    <path d="M-7 22C-11 11-26 6-26-10C-26-44 26-44 26-10C26 6 11 11 7 22Z" fill="${c}"/>
    <path d="M-5 20C-21-7-18-34 0-34S20-2 5 20Z" fill="#fffae6" stroke-width="1.2"/>
    <path d="M-3 20Q-10-32 0-33Q10-32 3 20Z" fill="${c}" stroke-width="1.3"/>
    <path d="M18-21Q35 4 6 21L-6 20L-13 10Q12 13 18-21" fill="#9b3d19" stroke="none" opacity=".27"/>
    <path d="M-2-25L-3-15" stroke="white" stroke-width="3" opacity=".72"/></g>`;
  const rock = `${shadow}<path d="M-34 16L-25-7L-9-18L14-12L31 2L35 16L16 23L-12 21Z" fill="#aa6f51" stroke="#593222" stroke-width="2"/>
    <path d="M-23-7L-11 4L7 6L19-4L-8-16Z" fill="#ffc78a"/>
    <path d="M10 6L21-2L32 14L14 20L-11 19Z" fill="#88514a"/>
    <path d="M-20-7L-8-11L3-9" stroke="#ffe5bf" stroke-width="3" fill="none"/>`;
  const lotus = `<ellipse cy="19" rx="39" ry="8" fill="#176766"/><ellipse cy="16" rx="39" ry="7" fill="#abe32d" stroke="#2c5738" stroke-width="2"/>
    ${[-60,-30,0,30,60].map(t=>`<path transform="rotate(${t} 0 8)" d="M0 13Q-20-1 0-25Q18-1 0 13" fill="#fff4ee" stroke="#d72d79" stroke-width="2.1"/>`).join('')}
    <path d="M-26-3Q-8-4 0 9Q11-4 26-3Q15 20 0 14Q-16 19-26-3" fill="#ff7faf" stroke="#b72459" stroke-width="2"/>
    <ellipse rx="7" ry="4" fill="#ffb622"/>`;
  const star = c => `<path d="M0-27L8-8L29-6L13 9L17 28L0 18L-17 28L-13 9L-29-6L-8-8Z" fill="${c}" stroke="#54251a" stroke-width="2"/>
    <path d="M0-25V3L-24-5L-7-6ZM0 3L13 10L15 25Z" fill="#ffffcf" opacity=".6"/>`;
  const stripe = c => `<path d="M-22-18L17-21Q10 2 24 21L-16 17Q-26 1-22-18Z" fill="${c}" stroke="#402018" stroke-width="2.5"/>
    <path d="M-18-14L11-15L10-8L-17-6Z" fill="white" opacity=".5"/>`;

  window.scenes.wilddesert = {
    name: '峡谷公路',
    spots: [
      spot(93, 70, '仙人掌的花', flower(pink), '', 42, 13),
      spot(252, 154, '峡谷里的飞鸟', '', gulls, 47, -9),
      spot(374, 312, '车门的星星', star(lemon), star(red), 39, 0, .88),
      spot(419, 190, '行李上的小旗', '', flag(red), 45),
      spot(557, 48, '峡谷上的热气球', balloon('#ff7520'), '', 46, 4),
      spot(671, 287, '花丛里的蜜蜂', '', bee, 41, -16),
      spot(215, 466, '路边的石头', rock, '', 44)
    ]
  };

  window.scenes.wildfalls = {
    name: '雨林飞瀑',
    spots: [
      spot(58, 218, '叶片上的瓢虫', ladybug, '', 38, -35),
      spot(125, 371, '木槿花旁的蜜蜂', '', bee, 44, -25),
      spot(312, 92, '树上的果子', berry('#ff8d13'), berry(red), 44, 8),
      spot(419, 241, '瀑布前的蜻蜓', '', dragonfly, 51, -25),
      spot(617, 71, '巨嘴鸟喙上的条纹', stripe('#272041'), '', 34, -10, .6),
      spot(679, 383, '花上的蝴蝶', butterfly(lemon), butterfly(blue), 47, 23),
      spot(391, 434, '水面上的荷花', lotus, '', 49)
    ]
  };

  window.scenes.wildplain = {
    name: '草原落日',
    spots: [
      spot(104, 173, '树下的飞鸟', '', gulls, 46, 4),
      spot(218, 161, '长颈鹿背上的小鸟', bird(red), bird(blue), 39, 0, .78),
      spot(395, 77, '树梢的果实', '', berry('#f89418'), 41, -18, .83),
      spot(621, 82, '远山上的热气球', balloon(red), '', 46, 7),
      spot(520, 394, '池塘边的蜻蜓', '', dragonfly, 48, 24),
      spot(347, 311, '草地里的岩石', rock, '', 51, 0, 1.15),
      spot(92, 367, '花丛里的蝴蝶', butterfly(lemon), '', 48, -16)
    ]
  };

  window.scenes.wildfield = {
    name: '薰衣花田',
    spots: [
      spot(125, 89, '树枝下的果实', '', berry('#ff8127'), 44, 8),
      spot(364, 54, '远处的热气球', balloon(pink), balloon(blue), 48, -4),
      spot(526, 163, '屋顶上的小鸟', bird(lemon), '', 42, -5, .8),
      spot(636, 282, '窗台的花', '', flower(red), 35, 12, .79),
      spot(217, 347, '车篮上的蝴蝶结', bow(red), '', 45, 4),
      spot(403, 271, '花田里的蜜蜂', bee, '', 47, -17, 1.08),
      spot(578, 422, '花丛里的蝴蝶', '', butterfly(lemon), 49, 15, 1.09)
    ]
  };

  const hat = c => `<path d="M-30 10Q-27-25-4-24Q19-24 29 8Z" fill="${c}" stroke="#3c142d" stroke-width="2.4"/>
    <circle cx="-5" cy="-26" r="9" fill="#fff" stroke="#3c2947" stroke-width="2"/>
    <path d="M-25 1Q-5-6 24 1" fill="none" stroke="#fffede" stroke-width="5"/>
    <path d="M-32 7Q-5-1 31 7L32 21Q-6 15-32 20Z" fill="${c}" stroke="#3c142d" stroke-width="2.5"/>
    <path d="M-26 10V16M-18 9V15M-10 8V14M-2 8V14M6 8V14M14 9V15M22 10V16" stroke="#7c1530" stroke-width="3" opacity=".5"/>`;
  const tracks = [-1,1].map(s => `<g transform="translate(${s*15} ${-s*12}) skewX(-18) scale(.87 .8)">
    <path d="M-10 12L-13-9L-6-5L0-15L7-6L13-9L9 12Z" fill="#89b5eb" stroke="#d6e4f9" stroke-width="2"/>
    <path d="M-11-6L-10 8L-8-1L-5-2Z" fill="#4e8dbf"/></g>`).join('');
  const floe = `<path d="M-35 2L-21-14L4-16L30-8L38 8L26 13L-27 13Z" fill="#87d8ff" stroke="#f2fffe" stroke-width="2"/>
    <path d="M-33 2L-19-13L5-16L30-8L26-3L3-1L-7 5Z" fill="#fff"/>
    <path d="M17 2L26-4L29 10H21Z" fill="#339dde"/><path d="M-42 15H39M-22 19H15" stroke="#f4ffff" stroke-width="3"/>`;
  const maple = c => `<path d="M0 17L-25 20L-22 12L-35-1L-19-5L-21-16L-7-10L1-35L11-9L24-17L19-1L36 0L24 12L27 21L3 16L3 29L-1 28Z" fill="${c}" stroke="#8d2b0f" stroke-width="2"/>
    <path d="M0 21V-26M0 14L-22 6M0 14L25 6M0 5L16-10M0 5L-13-8" stroke="#be3009" stroke-width="2"/>`;
  const duck = `<ellipse cx="2" cy="20" rx="38" ry="6" fill="#48798e" opacity=".6"/>
    <path d="M-23 0C-38-18-12-39 1-22Q7-15 3-5Q16 3 30-9Q35 12 18 20Q-12 26-25 15Q-30 6-23 0" fill="#ffcf27" stroke="#a44519" stroke-width="2.1"/>
    <path d="M-32-14L-20-10L-21-5L-37-6Z" fill="#ff6c15" stroke="#93340c" stroke-width="2"/>
    <path d="M-7 11Q8 6 19 6Q10 21-7 11" fill="#ffef67" stroke="#e28715" stroke-width="2"/>
    <circle cx="-14" cy="-15" r="3" fill="#462622"/><path d="M-35 20L-17 23L14 22L35 19" stroke="#ecfffe" stroke-width="3" fill="none"/>`;
  const towel = `<path d="M-31 1Q-32-10-23-13L20-15Q27-14 26-9Q35-6 30 9L-23 16Q-33 14-31 1" fill="#f7fdff" stroke="#6c6066" stroke-width="2"/>
    <path d="M-23 3L26-3M-27-4L-23-9L-6-11" stroke="#c1cfe1" stroke-width="4" fill="none"/>
    <path d="M11-14L15-4M17-2L21 10" stroke="#48a1be" stroke-width="4"/>`;

  window.scenes.wildpanda = {
    name: '竹林熊猫',
    spots: [
      spot(90, 102, '竹竿上的瓢虫', '', ladybug, 39, 18),
      spot(213, 185, '熊猫耳边的花', flower(pink), flower(lemon), 40, 14, .83),
      spot(401, 212, '竹林间的蝴蝶', butterfly(blue), '', 52, 27),
      spot(631, 193, '熊猫背上的小鸟', '', bird(lemon), 42, 0, .86),
      spot(492, 442, '溪水上方的蜻蜓', dragonfly, '', 51, -23),
      spot(685, 399, '溪边的蘑菇', '', cap(red), 44, 6),
      spot(174, 304, '熊猫手上的蝴蝶结', bow(red), '', 42, -16, .93)
    ]
  };

  window.scenes.wildpolar = {
    name: '极地企鹅',
    spots: [
      spot(87, 94, '冰崖上的小旗', flag(red), '', 48, -8),
      spot(297, 95, '山顶的海鸟', '', gulls, 49, -12),
      spot(361, 257, '小企鹅帽子的颜色', hat(red), hat(blue), 43, -5),
      spot(477, 289, '大企鹅的领结', '', bow(pink), 44, 9),
      spot(597, 240, '海里的小鱼', fish(lemon), '', 45, -22, .92),
      spot(681, 409, '海上的浮冰', '', floe, 48),
      spot(188, 461, '雪地上的脚印', tracks, '', 39, 31)
    ]
  };

  window.scenes.wildfox = {
    name: '秋日狐窝',
    spots: [
      spot(78, 199, '树干上的树结', '', knot, 42, 13),
      spot(228, 107, '树枝上的小鸟', bird(blue), '', 43, 0, .87),
      spot(366, 370, '狐狸脚边的蘑菇', cap(red), cap(lemon), 44, -14, .93),
      spot(197, 425, '树桩上的瓢虫', '', ladybug, 39, -21, .91),
      spot(519, 245, '飘落的枫叶', maple('#ff5725'), '', 45, -12),
      spot(661, 127, '树梢的果子', '', berry(red), 47, 12),
      spot(577, 357, '小狐狸的蝴蝶结', bow(pink), '', 38, 12, .83)
    ]
  };

  window.scenes.wildbath = {
    name: '雪猴温泉',
    spots: [
      spot(95, 148, '竹筒上的小鸟', '', bird(red), 45),
      spot(175, 301, '出水口的枫叶', maple(red), '', 41, 32, .8),
      spot(274, 227, '猴子头顶的毛巾', '', towel, 44, -8, 1.16),
      spot(478, 118, '松树前的飞鸟', gulls, '', 48, -10),
      spot(681, 122, '灯笼上的小鸟', bird(lemon), bird(blue), 42, 0, .9),
      spot(574, 258, '大猴子头上的花', flower(pink), '', 42, 12, .92),
      spot(299, 411, '温泉里的小黄鸭', '', duck, 47)
    ]
  };
})();
