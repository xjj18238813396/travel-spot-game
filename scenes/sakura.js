(() => {
  const swallows = `
    <g transform="translate(42 -3)" fill="#213456" stroke="#213456" stroke-linejoin="round">
      <path d="M707 86q13-5 29 6q4-4 8-1q6-14 22-21q-9 8-11 16l-9 9q-1 4-9 5l-5 10l-1-8l-9 3l10-8q-10-9-25-11Z"/>
      <path fill="#fff6df" stroke="none" d="M736 97l9-3q-2 5-9 3Z"/>
      <path d="M709 112q11-1 18 5l5-1q5-8 14-10l-12 13l-7 3l-4 5v-4l-5 1l6-5Z"/>
    </g>`;

  const plainLantern = `
    <g stroke-linecap="round">
      <path d="M143 290Q166 285 186 292Q197 312 187 342Q169 335 140 340Z" fill="#ff4f35"/>
      <path fill="#ff6d4e" d="M154 290Q170 289 182 292L186 297Q168 293 154 290Z"/>
      <path fill="#ff593e" d="M147 296Q170 291 188 297Q195 315 189 326Q175 317 147 323Z"/>
      <path fill="#ff3926" d="M142 326Q165 324 189 330L187 342Q169 335 140 340Z"/>
      <path d="M146 289Q169 286 186 292M146 296Q166 293 191 299M145 303Q170 300 193 305M145 310Q169 307 194 312M145 318Q169 315 195 319M144 326Q171 323 193 327M143 333Q170 330 192 334M141 340Q169 337 189 341" stroke="#bd2317" stroke-opacity=".65" stroke-width="1" fill="none"/>
      <path d="M165 276Q189 304 176 349" stroke="#b72613" stroke-opacity=".7" stroke-width="1.3" fill="none"/>
    </g>`;

  const limes = `
    <g stroke-linejoin="round">
      <path d="M142 542Q139 529 152 524Q166 521 171 535Q172 547 155 550Q145 547 142 542Z" fill="#8fb118" stroke="#704418" stroke-width="1.25"/>
      <path d="M145 540Q147 526 155 526Q165 527 167 536Q161 540 161 546Q149 546 145 540Z" fill="#bdda2e"/>
      <path d="M150 527Q151 524 155 527L158 527L154 529Z" fill="#596207"/>
      <ellipse cx="161" cy="531" rx="2.5" ry="1.5" fill="#fffda7" transform="rotate(32 161 531)"/>
      <path d="M166 545Q169 532 184 533Q198 535 196 548Q192 561 179 560Q177 554 168 553Z" fill="#839e14" stroke="#6e4712" stroke-width="1.25"/>
      <path d="M169 547Q171 534 182 534Q198 536 193 548Q185 554 176 552Z" fill="#b9df27"/>
      <path d="M171 542Q180 534 186 536Q176 530 171 542Z" fill="#dbf644"/>
      <path d="M182 548q3 1 7-1M175 539l3-2" stroke="#d3ed45" stroke-width="1.5"/>
      <ellipse cx="188" cy="539" rx="2.7" ry="1.4" fill="#fffdd6" transform="rotate(34 188 539)"/>
      <circle cx="185" cy="542" r="1" fill="#fffdd6"/>
    </g>`;

  const lanternOff = `
    <g stroke="#57402a" stroke-width="1.2" fill="#403436">
      <path d="M1088 489L1102 488V523L1088 522ZM1115 488H1146V523H1115Z"/>
      <path d="M1090 491L1101 490V521L1090 520ZM1117 490H1145V521H1117Z" fill="#71615a"/>
      <path d="M1090 491L1101 490V495L1090 501ZM1117 490H1145L1117 508Z" fill="#514448" stroke="none"/>
      <path d="M1093 489V522M1097 489V522M1088 502H1102M1088 510H1102M1127 488V523M1134 488V523M1115 502H1146M1115 510H1146" fill="none" stroke-width="2"/>
      <path d="M1094 489V522M1098 489V522M1088 503H1102M1088 511H1102M1128 488V523M1135 488V523M1115 503H1146M1115 511H1146" stroke="#c99f73" fill="none" stroke-width=".8"/>
    </g>`;

  const cat = (tail) => `
    <g transform="translate(576 607)" stroke="#553425" stroke-width="1.8" stroke-linejoin="round">
      <path d="M-25 28L1 19L35 21L67 26L47 30L63 32L26 37L0 33L-24 33Z" fill="#35347b" opacity=".42" stroke="none"/>
      <path d="M-12-21Q-20-11-19 0Q-36 12-28 26Q-25 31-14 29Q-10 33 7 32Q17 32 20 28Q32 30 31 17Q33 9 20 0Q16-14 12-21Z" fill="#fff5dc"/>
      <path d="M-8-21Q-16 4-6 7Q6 13 15 5L19-1Q21 9 29 12Q22 21 17 23Q5 28-11 25Q-24 26-30 17Q-27 31-14 28Q-3 34 19 27Q33 29 30 15L20 1Q16-14 12-21Z" fill="#c19c90" stroke="none"/>
      <path d="M-11-18L-15-2Q-12 13 1 13Q14 13 16 0L10-18Z" fill="#f9952e" stroke="none"/>
      <path d="M-15-3Q-9-1-2-3Q-7 2-14 2ZM15 2Q9 4 3 3Q8 7 13 7Z" fill="#bc5620" stroke="none"/>
      <path d="M-17-21L-15-15Q-2-9 15-15L16-21Z" fill="#cd2433"/>
      <path d="M-24-27Q-27-31-23-41L-22-58Q-19-62-9-50Q-3-52 8-51Q16-59 20-58L23-41Q29-28 20-24Q18-19 6-18Q-9-15-20-23Z" fill="#ffa43d"/>
      <path d="M-21-45L-21-55L-14-49ZM13-50L18-56L20-47Z" fill="#ffc5a1" stroke="none"/>
      <path d="M-10-49Q-8-42-5-40L-5-50M-2-50L0-36L3-50M7-50L7-41L11-52M-23-39L-14-35L-23-35ZM23-38L13-35L23-34Z" fill="#c95d1a" stroke="none"/>
      <path d="M-24-32Q-19-30-13-30Q-8-25 1-25Q12-29 16-34L21-42Q29-24 14-21Q4-16-10-19Q-22-22-24-32Z" fill="#cf6521" stroke="none"/>
      <path d="M-21-28Q-17-29-12-25Q-5-21 5-23Q17-24 23-29Q17-16-3-19Q-15-19-21-28Z" fill="#fff2d4" stroke="none"/>
      <path d="M-22-31L-32-32M-21-28L-29-26M21-31L32-33M22-28L30-27" fill="none" stroke-width="1.1"/>
      <g transform="scale(${tail} 1)">
        <path d="M4 32Q22 49 48 37Q62 28 55 16L29 22Z" fill="#35347b" opacity=".28" stroke="none"/>
        <path d="M-2 29Q-1 23 9 25Q37 29 38 11Q38 2 46 3Q58 5 50 25Q45 41 15 38Q-2 38-2 29Z" fill="#f49430"/>
        <path d="M0 29Q1 36 16 34Q42 36 47 26Q42 38 17 37Q-1 37 0 29Z" fill="#b44a1d" stroke="none"/>
        <path d="M15 26L18 33L20 26ZM25 25L30 33L29 24ZM34 21L43 27L37 18ZM39 13L49 14L39 9Z" fill="#bf5417" stroke="none"/>
        <path d="M39 10Q41 2 47 4Q52 5 51 12Q45 10 39 10Z" fill="#fff2da" stroke="none"/>
      </g>
    </g>`;

  window.scenes.sakura = {
    name: '樱花小径',
    spots: [
      {x:777,y:94,r:45,label:'飞燕',a:swallows,b:''},
      {x:167,y:314,r:43,label:'灯笼花纹',a:'',b:plainLantern},
      {x:169,y:542,r:37,label:'篮中水果',a:limes,b:''},
      {x:576,y:630,r:60,label:'猫尾巴',a:cat(1),b:cat(-1)},
      {x:1117,y:506,r:42,label:'石灯',a:'',b:lanternOff},
    ],
  };
})();
