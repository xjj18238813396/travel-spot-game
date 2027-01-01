(() => {
  const balloon = (fabric, shade, glint) => `
    <g transform="translate(516 58) rotate(6)" stroke="#483137" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-9 18l4 12h10l4-12M0 20v10" fill="none" stroke-width="1.5"/>
      <path d="M-6 28h12l-2 7q-4 1-8 0Z" fill="#da7e31" stroke-width="1.6"/>
      <path d="M-5 30h8M-4 32h3" stroke="#ffcc73"/>
      <path d="M-8 22C-12 15-25 8-25-8C-25-22-13-31 0-31S25-22 25-8C25 8 12 15 8 22Z" fill="${fabric}" stroke-width="1.8"/>
      <path d="M0-30C13-28 18-19 18-8Q18 6 6 20H-6Q-18 5-18-8Q-18-26 0-30" fill="#fff6c7" stroke-width="1.2"/>
      <path d="M-3 20Q-8 1-8-9Q-8-29 0-30Q8-29 8-9Q8 1 3 20Z" fill="${fabric}" stroke-width="1.3"/>
      <path d="M17-23Q32-4 7 20H-7L-15 10Q17 10 17-23" fill="${shade}" opacity=".38" stroke="none"/>
      <path d="M-4-22q-2 4-1 10M-18-21l-2 4" stroke="${glint}" stroke-width="2.2"/>
      <path d="M-13-18l-1 4" stroke="#fff" stroke-width="3"/>
      <path d="M-8 19Q0 21 8 19L6 23H-6Z" fill="#d37c25" stroke-width="1.3"/>
    </g>`;

  window.scenes.alps = {
    name: '山间列车',
    spots: [
      {
        x: 516, y: 60, r: 45, label: '热气球的颜色',
        a: balloon('#fe4c39', '#a92b20', '#ffa16a'),
        b: balloon('#33c792', '#005774', '#bbffd1')
      },
      {
        x: 159, y: 305, r: 36, label: '阁楼的圆窗',
        a: '',
        b: `<g transform="translate(159 305) skewY(4)" stroke="#431d0d" stroke-linejoin="round">
          <ellipse cy="4" rx="20" ry="21" fill="#3a1b0f" opacity=".65"/>
          <ellipse rx="20" ry="21" fill="#c06a23" stroke-width="2"/>
          <path d="M-18 6Q-20-19 2-19Q13-19 18-7Q10-17-3-14Q-14-11-18 6" fill="#ffb14a" stroke="none"/>
          <ellipse rx="15" ry="16" fill="#391c10" stroke-width="1.5"/>
          <ellipse cy="2" rx="13" ry="13" fill="#5595bb"/>
          <path d="M-11 7L-2-10L5-10L-7 12ZM-5 14L6-7L11-4L1 14Z" fill="#c4eaf9" stroke="none"/>
          <path d="M-2-15H2V-2H14V2H2V15H-2V2H-14V-2H-2Z" fill="#eda94a" stroke-width="1.4"/>
        </g>`
      },
      {
        x: 585, y: 433, r: 37, label: '桥上的盾徽',
        a: `<g transform="translate(585 432)" stroke-linejoin="round">
          <path d="M-18-15L18-15V6Q18 17 1 24Q-18 18-18 6Z" fill="#733e19" opacity=".5"/>
          <path d="M-18-18L18-18V2Q18 14 0 20Q-18 14-18 2Z" fill="#e2ab41" stroke="#703519" stroke-width="1.8"/>
          <path d="M-16-15.5H15M-16-13V1" stroke="#fff4a1" stroke-width="2"/>
          <path d="M-14-14H14V2Q14 11 0 16Q-14 11-14 2Z" fill="#ee3a23" stroke="#992918" stroke-width="1.4"/>
          <path d="M13-12V2Q13 10 0 15Q-6 13-9 10Q9 10 13-12" fill="#b31415"/>
          <path d="M-3-10H3V-4H9V2H3V8H-3V2H-9V-4H-3Z" fill="#fffcee"/>
        </g>`,
        b: ''
      },
      {
        x: 890, y: 536, r: 35, label: '奶牛的花纹',
        a: '',
        b: `<path d="M872 521.65Q882 521.75 896.8 519.9L900 520Q913 527 909 537Q904 545 903 550Q892 563 876 554Q876 547 874 544Q871 536 872 521.65" fill="#fff7e2"/>
          <path d="M872 521.5Q887 521 896.8 519.8" stroke="#552006" stroke-width="1.2" fill="none" stroke-linecap="round"/>
          <path d="M876 555Q894 565 907 547Q900 563 876 560Z" fill="#f2ddc6"/>`
      },
      {
        x: 415, y: 728, r: 42, label: '草丛里的蘑菇',
        a: '',
        b: `<g transform="translate(414 730)" stroke-linejoin="round">
          <ellipse cx="2" cy="18" rx="31" ry="6" fill="#4e7714" opacity=".6"/>
          <g transform="rotate(-9 -8 17)" stroke="#713310" stroke-width="1.8">
            <path d="M-13-5L-18 14Q-18 19-8 19Q1 19 1 14L-5-5Z" fill="#f6d196"/>
            <path d="M-11 2L-14 13Q-12 17-8 15L-8 2Z" fill="#fffbe0" stroke="none"/>
            <ellipse cx="-9" cy="-3" rx="20" ry="5" fill="#f9b95e"/>
            <path d="M-30-3C-30-13-19-25-9-25S12-14 12-3Q-9 2-30-3Z" fill="#e8321e"/>
            <path d="M-28-5Q-24-22-9-23Q-2-23 3-16Q-16-18-20-5Z" fill="#ff6942" stroke="none"/>
            <g fill="#fffce3" stroke="none">
              <ellipse cx="-20" cy="-12" rx="3.3" ry="4.5" transform="rotate(33 -20 -12)"/>
              <ellipse cx="-7" cy="-19" rx="5" ry="3.2"/>
              <circle cx="-4" cy="-8" r="3.6"/>
            </g>
          </g>
          <path d="M10 20L14 7H21L23 19Q16 22 10 20" fill="#ffedbd" stroke="#75350e" stroke-width="1.6"/>
          <path d="M4 9Q8-4 18-4Q27-4 30 9Q18 13 4 9Z" fill="#ff5930" stroke="#863317" stroke-width="1.7"/>
          <circle cx="14" cy="2" r="2.5" fill="#fffcea"/>
          <circle cx="22" cy="5" r="2" fill="#fffcea"/>
          <path d="M-23 22L-29 12L-19 18L-19 11L-13 23M0 23L1 16L5 20L12 13L10 23" fill="#b0db17" stroke="#70980a" stroke-width="1.3"/>
        </g>`
      }
    ]
  };
})();
