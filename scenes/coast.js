window.scenes.coast = {
  name: '海风小镇',
  spots: [
    {
      x: 752, y: 96, r: 47, label: '天上的海鸥',
      a: `<g transform="translate(752 96) rotate(8)" stroke-linejoin="round">
        <path fill="#fffff9" stroke="#466687" stroke-width="1.1" d="M-37 -15L-15 -11Q-11 -10 1 3Q9 -7 15 -7L37 -4L15 -2Q10 0 6 8L10 9Q6 14 -3 11L-7 9L-3 7Q-9 -3 -17 -6Z"/>
        <path fill="#b2c1cd" d="M-29 -12L-15 -9L-1 5L-4 6L-15 -6ZM3 5L14 -4L29 -4L15 -2L7 7Z"/>
        <path fill="#203748" d="M-37 -15L-23 -12L-20 -8ZM22 -6L37 -4L22 -3Z"/>
        <path fill="#82899b" d="M-4 8Q3 11 9 9Q5 15 -4 10Z"/>
        <circle fill="#fff" cx="0" cy="7" r="3.3"/><circle fill="#303c54" cx="-2" cy="6" r=".8"/>
        <path fill="#f89d29" d="M-3 6L-8 8H-2Z"/>
      </g>`,
      b: ''
    },
    {
      x: 221, y: 348, r: 37, label: '窗台上的花盆',
      a: '',
      b: `<g transform="translate(222 348) rotate(6)">
        <path fill="#943d31" opacity=".48" d="M-21 -2L19 0L15 20L-13 18Z"/>
        <path fill="#bb5224" stroke="#461f19" stroke-width="1.8" d="M-17 1H17L13 14Q3 17 -14 13Z"/>
        <path fill="#f58b38" d="M-9 11L-12 3L13 5L12 12Z"/>
        <path fill="#efe099" d="M-5 9H9V11H-4Z"/>
        <path fill="#f18232" stroke="#551f16" stroke-width="1.3" d="M-19 0Q-9 -2 18 1L17 6Q9 7 -18 5Z"/>
        <path fill="#1a451d" d="M-16 1Q-25 6 -21 -8L-16 -9Q-17 -20 -5 -16Q2 -26 10 -17Q20 -20 15 -11Q28 -13 21 -3Q22 11 15 8L11 2L7 5L3 0L-4 4L-13 0L-18 11Z"/>
        <path fill="#83ad08" d="M-14 1L-18 -7L-10 -5L-12 -12L-7 -6L-5 -1ZM4 2L0 -2L4 -7L11 0L14 -9L19 4L13 2L8 5Z"/>
        ${[[-16,-9],[-9,-16],[-6,-6],[2,-12],[10,-16],[16,-8],[8,-4]].map(([x,y])=>`<g transform="translate(${x} ${y})">
          <path fill="#ae0b03" d="M-5 3C-8 -3 -3 -7 2 -5Q8 -3 6 3Q5 6 1 5L-1 4Q-4 6 -5 3Z"/>
          <path fill="#ff2607" d="M-6 -1Q-6 -6 -1 -5Q4 -8 5 -2L2 2L0 1L-4 2Z"/>
          <path fill="#ff9a18" d="M-4 -3L0 -4L-2 -2L2 -2L1 0H-2Z"/>
        </g>`).join('')}
      </g>`
    },
    {
      x: 963, y: 257, r: 36, label: '灯塔的圆窗',
      a: `<g transform="translate(963 257)">
        <circle cx="-2" cy="2" r="17" fill="#941618"/>
        <circle r="15.8" fill="#fffcdf" stroke="#702615" stroke-width="1.6"/>
        <path fill="#d1afa1" d="M-7 14A16 16 0 0 1 2 -16L2 -11L-8 7L4 12Z"/>
        <circle r="11.8" fill="#2e1b14"/>
        <circle cx="1" cy="1.7" r="9.6" fill="#12437a"/>
        <path fill="#087ab8" d="M0 -7H5L0 10H-6Z"/>
        <path fill="#a1dbef" d="M2 -8H4L-2 9H-4Z"/>
        <path fill="none" stroke="#ffeccc" stroke-width="1.4" d="M1 -9V10M-9 1H10"/>
      </g>`,
      b: ''
    },
    {
      x: 578, y: 444, r: 37, label: '船帆上的星星',
      a: '',
      b: `<g transform="translate(578 444) skewX(-11) rotate(5)" stroke-linejoin="round">
        <path stroke="#b7301e" stroke-width="1.5" fill="#ef4325" d="M0 -23L6 -7L23 -6L10 5L14 21L0 12L-14 21L-10 5L-23 -6L-6 -7Z"/>
        <path fill="#ff7448" d="M0 -21L0 0L-20 -5L-5 -6ZM1 0L12 18L10 5L20 -5Z"/>
      </g>`
    },
    {
      x: 1066, y: 580, r: 44, label: '花丛里的蝴蝶',
      a: `<g transform="translate(1066 580) rotate(-25)" stroke="#3d1b2b" stroke-linejoin="round">
        <path stroke-width="2" fill="#fa6f06" d="M0 8C-15 23 -31 11 -18 2Q-31 -1 -32 -21Q-31 -30 -16 -20Q-5 -16 0 1Q6 -23 30 -22Q34 -9 18 3Q26 16 13 17Q7 15 0 8Z"/>
        <path stroke-width="1.3" fill="#ffc321" d="M-1 4L-24 -16L-7 -8L-2 -1ZM1 2L11 -10L26 -17L13 -2ZM2 5Q18 2 13 12ZM-3 4Q-13 15 -16 6Z"/>
        <path d="M0 8Q-2 -9 7 -12M0 6Q0 -6 -5 -9" fill="none" stroke-width="1.7"/>
        <ellipse rx="2.5" ry="8" cy="2" fill="#291c1b"/>
        <path stroke="#fff6bc" stroke-width="2.6" stroke-linecap="round" d="M-28 -18l1 4M-24 -8l1 2M27 -18l-2 4M23 -11l-2 3"/>
      </g>`,
      b: ''
    }
  ]
};
