/* Original vector art: one equine head, dressed in five coats. */
const Art = (() => {
  const HEAD = 'M22 345C30 262 44 176 88 112C98 92 116 78 138 76C172 78 197 104 217 142C232 170 262 190 277 214C289 236 281 262 256 267C232 271 212 256 190 243C176 235 166 236 163 250C160 284 174 318 190 345Z';
  const EAR = 'M104 96C92 62 98 32 116 12C134 34 142 60 136 86Z';
  const LONG = 'M104 96C84 52 88 8 108 -22C132 8 144 52 136 86Z';
  const MANE = 'M112 62C84 66 80 84 70 92C56 100 58 118 48 128C34 138 38 158 28 170C16 184 22 204 14 216C2 234 10 252 4 268C-4 290 4 320 0 345L40 345C44 262 62 170 120 100Z';
  const NECK = ['M-10 318Q80 268 200 330', 'M0 278Q84 226 186 286', 'M10 238Q88 186 176 246', 'M24 200Q92 152 170 214', 'M40 164Q100 122 164 184'];
  const FACE = ['M66 126Q118 108 150 172', 'M92 92Q142 100 166 160', 'M126 70Q166 100 186 148', 'M196 104Q190 138 172 176', 'M222 138Q208 168 186 196', 'M246 168Q228 192 204 216'];
  const COATS = {
    horse: ['#a4502b', '#5a2417', '#3a140f', []],
    donkey: ['#a9a3ad', '#5f5866', '#4a4350', [], LONG],
    zorse: ['#d99a5b', '#6b3420', '#4a2015', NECK],
    zebra: ['#fffdf8', '#1b1020', '#1b1020', [...NECK, ...FACE]],
    golden: ['#fff1b8', '#d98a00', '#8a4b00', [...NECK, ...FACE]],
  };
  let uid = 0;
  function head(id, cls = '') {
    const [base, dark, muzzle, stripes, ear = EAR] = COATS[id], c = 'c' + ++uid;
    return `<svg class="${cls}" viewBox="-12 -26 306 371" aria-hidden="true"><clipPath id="${c}"><path d="${HEAD}"/></clipPath>
      <path d="${MANE}" fill="${dark}"/><path d="${ear}" fill="${base}"/><path d="${ear}" fill="${dark}" transform="translate(48 24) scale(.6)"/>
      <path d="${HEAD}" fill="${base}"/><g clip-path="url(#${c})">
      ${stripes.map((d, i) => `<path d="${d}" fill="none" stroke="${dark}" stroke-width="${i < 5 ? 19 : 11}" stroke-linecap="round"/>`).join('')}
      <path d="M234 178C250 190 300 190 300 280L214 280C222 248 218 214 234 178Z" fill="${muzzle}"/>
      <path d="M163 250C140 270 150 320 170 350L210 350L200 240Z" fill="#1b1020" opacity=".16"/></g>
      <ellipse cx="166" cy="134" rx="13" ry="10" fill="${id === 'zebra' ? '#fffdf8' : base}"/><circle cx="168" cy="134" r="8.5" fill="#1b1020"/><circle cx="171" cy="131" r="2.8" fill="#fff"/>
      <ellipse cx="263" cy="224" rx="6" ry="4" fill="#000" opacity=".55"/></svg>`;
  }
  return { head };
})();
