(() => {
  const flag = `
    <g stroke-linejoin="round">
      <path d="M224 94L224 53" fill="none" stroke="#4c3541" stroke-width="2"/>
      <circle cx="224" cy="53" r="2.2" fill="#e8a24d" stroke="#6d4118"/>
      <path d="M223.5 57C204 46 196 66 170 58L166 85C190 94 204 73 223.5 84Z" fill="#ffeedd"/>
      <path d="M223.5 57Q215 52 205 55L204 82Q214 79 223.5 84Z" fill="#2043b8"/>
      <path d="M187 59Q179 61 170 58L166 85Q174 88 184 86Z" fill="#ee2d26"/>
      <path d="M223 59C205 48 194 68 171 60L170.5 64C191 70 208 50 223 60Z" fill="#fff9d4" opacity=".58"/>
      <path d="M223.5 73C206 56 186 92 167 76L166 85C190 94 204 73 223.5 84Z" fill="#481948" opacity=".23"/>
      <path d="M223.5 57C204 46 196 66 170 58L166 85C190 94 204 73 223.5 84Z" fill="none" stroke="#482934" stroke-width="1.5"/>
    </g>`;

  const licensePlate = `
    <g stroke-linejoin="round">
      <rect x="60" y="555" width="73" height="23" rx="4" fill="#521522" opacity=".65"/>
      <rect x="60" y="553" width="72" height="22" rx="2.4" fill="#fff7df" stroke="#251c26" stroke-width="2.3"/>
      <path d="M61 555H69V573H61ZM123 555H131V573H123Z" fill="#2a5cae"/>
      <path d="M61 571L131 566V573H61Z" fill="#523960" opacity=".19"/>
      <path d="M72 558L75 569L78 558M81 559V568H85V559ZM89 564H92M95 559H99V568H95ZM102 561L104 559V568M108 564H111M115 559H120L117 569" stroke="#302838" stroke-width="2.1" fill="none"/>
      <circle cx="65" cy="560" r="1.8" fill="#f1d04b"/>
      <circle cx="127" cy="560" r="1.8" fill="#e2eeff"/>
      <path d="M64 573L79 553H86L71 573Z" fill="#fff" opacity=".28"/>
    </g>`;

  const sign = `
    <g transform="translate(612 365) rotate(-5)" stroke-linejoin="round">
      <path d="M-31-12L0-38L31-12" stroke="#452011" stroke-width="2.8" fill="none"/>
      <path d="M-31-13L0-39L31-13" stroke="#fff3bc" stroke-width=".7" fill="none"/>
      <circle cy="-38" r="3" fill="#ffbc47" stroke="#64321c" stroke-width="1.4"/>
      <ellipse cx="2" cy="4" rx="44" ry="23" fill="#251327" opacity=".45"/>
      <ellipse rx="44" ry="23" fill="#ae5525" stroke="#321514" stroke-width="2"/>
      <ellipse cy="-1" rx="43" ry="21" fill="#fff6c7" stroke="#e6a243" stroke-width="2"/>
      <ellipse cy="0" rx="41" ry="19" fill="#f9d996"/>
      <ellipse cy="1" rx="39" ry="17.5" fill="#ffedb7"/>
      <circle cx="-33" r="2" fill="#a65f29"/>
      <circle cx="33" r="2" fill="#a65f29"/>
      <path d="M-24 10C-26-3-15-14 0-14S26-3 24 10Q22 15 14 10Q0 0-14 10Q-22 15-24 10Z" fill="#ad4617" stroke="#642c15" stroke-width="1.6"/>
      <path d="M-24 5Q-18-14 0-13Q16-13 24 5Q-2-5-24 5Z" fill="#f79421"/>
      <path d="M-15-10L-11 8M-2-14L-2 4M10-12L9 6M19-6L16 10" fill="none" stroke="#8a3210" stroke-width="1.8"/>
      <path d="M-11-8Q-9-11-5-11M1-11L6-10M12-8L15-6" fill="none" stroke="#ffe455" stroke-width="2" stroke-linecap="round"/>
    </g>`;

  const bow = (light, base, dark) => `
    <g transform="translate(972 482) rotate(8)" stroke="#411f1a" stroke-linejoin="round">
      <path d="M-28 0L4-1Q29-7 55-27L58-14Q43 1 31 3Q33 31 5 14L-1 11Q-29 34-28 0Z" fill="#601524" opacity=".44" stroke="none"/>
      <path d="M-29-13C-15-2 23-9 64-35L68-23Q33-2 5 3L-24 2Z" fill="${dark}" stroke-width="1.7"/>
      <path d="M28-12Q46-20 64-33L64-31Q41-15 29-10Z" fill="${light}" stroke="none"/>
      <path d="M-1-6Q-16-17-27-17Q-34-13-31 1Q-30 16-25 18Q-15 18 0 6Q21 18 30 16Q38 14 36-10Q34-21 29-20Q19-20 2-6Z" fill="${base}" stroke-width="2"/>
      <path d="M-30 2Q-24 18-5 3L-10 13Q-26 22-28 13ZM7 3Q28 13 35-4Q37 9 31 14Q23 18 7 9ZM-20-5Q-8-2-5 1L-21 1Z M8-2Q13-7 24-8L10 1Z" fill="${dark}" stroke="none"/>
      <path d="M-29-10Q-28-20-12-10Q-22-12-29-7ZM11-8Q29-26 33-12Q24-16 11-6Z" fill="${light}" stroke="none"/>
      <rect x="-6" y="-8" width="15" height="16" rx="4" stroke-width="1.8" fill="${dark}"/>
      <rect x="-5" y="-7" width="12" height="11" rx="3" fill="${base}" stroke="none"/>
      <path d="M-4-3L-2-6H4L-1-4Z" fill="${light}" stroke="none"/>
      <path d="M-27-12L-24-13M23-15L28-15" fill="none" stroke="#fffbe5" stroke-width="1.5" stroke-linecap="round"/>
    </g>`;

  const chocolate = `
    <g stroke-linecap="round" fill="none">
      <path d="M704 640Q721 640 722 661M713 623Q734 623 738 659M727 611Q745 615 752 640Q755 651 752 659M744 607Q775 618 766 656M766 619Q787 622 782 657" stroke="#4b1c0f" stroke-width="7.5"/>
      <path d="M704 639Q721 640 722 662M713 622Q734 623 738 659M727 610Q745 614 752 640Q755 651 752 657M744 606Q775 618 766 655M766 618Q787 622 782 656" stroke="#7d321f" stroke-width="4.5"/>
      <path d="M704 638Q711 637 718 647M714 621Q724 621 730 631M729 609Q740 613 743 621M744 605Q752 605 757 612M766 617Q772 616 777 622" stroke="#ffbf87" stroke-width="1.9"/>
      <path d="M752 607L755 610M741 618L743 620M729 630L731 633" stroke="#fff6de" stroke-width="1.5"/>
    </g>`;
  window.scenes.paris = {
    name: '巴黎午后',
    spots: [
      {x:195,y:72,r:42,label:'塔顶旗帜',a:flag,b:''},
      {x:96,y:565,r:43,label:'汽车车牌',a:'',b:licensePlate},
      {x:612,y:361,r:51,label:'门上的招牌',a:sign,b:''},
      {x:991,y:480,r:60,label:'猫咪领结',a:bow('#85fff0','#10b9ac','#07576b'),b:bow('#ffc7aa','#f53532','#93132a')},
      {x:744,y:635,r:55,label:'可颂上的巧克力',a:'',b:chocolate},
    ],
  };
})();
