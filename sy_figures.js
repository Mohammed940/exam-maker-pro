/* أشكال امتحانية احترافية (SVG) — رياضيات / فيزياء / علوم بأسلوب النماذج الرسمية */
'use strict';

function svgData(inner, w = 240, h = 180) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">`
    + `<defs>`
    + `<marker id="arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">`
    + `<path d="M0,0 L7,3.5 L0,7 Z" fill="#111"/>`
    + `</marker>`
    + `</defs>`
    + `<rect width="100%" height="100%" fill="#fff"/>`
    + inner
    + `</svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

const FONT = 'Arial,Tahoma,sans-serif';
const T = (x, y, t, s = 12) =>
  `<text x="${x}" y="${y}" font-size="${s}" font-family="${FONT}" fill="#111">${t}</text>`;
const L = (x1, y1, x2, y2, sw = 1.7) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#111" stroke-width="${sw}"/>`;

/** سهم قائد مرقّم من دائرة الرقم إلى الجزء المشار إليه */
function leader(lx, ly, tx, ty, label) {
  return `<line x1="${lx}" y1="${ly}" x2="${tx}" y2="${ty}" stroke="#111" stroke-width="1.25" marker-end="url(#arr)"/>`
    + `<circle cx="${lx}" cy="${ly}" r="9" fill="#fff" stroke="#111" stroke-width="1.4"/>`
    + `<text x="${lx}" y="${ly + 4}" text-anchor="middle" font-size="11" font-family="${FONT}" font-weight="700">${label}</text>`;
}

/** بُعد برقم بين نقطتين (أسهم مزدوجة + قيمة) */
function dimH(x1, x2, y, value) {
  const mid = (x1 + x2) / 2;
  return L(x1, y - 4, x1, y + 4, 1)
    + L(x2, y - 4, x2, y + 4, 1)
    + L(x1, y, x2, y, 1.2)
    + `<polygon points="${x1},${y} ${x1 + 6},${y - 3} ${x1 + 6},${y + 3}" fill="#111"/>`
    + `<polygon points="${x2},${y} ${x2 - 6},${y - 3} ${x2 - 6},${y + 3}" fill="#111"/>`
    + `<rect x="${mid - 16}" y="${y - 9}" width="32" height="14" fill="#fff"/>`
    + T(mid - 12, y + 3, value, 11);
}

function dimV(x, y1, y2, value) {
  const mid = (y1 + y2) / 2;
  return L(x - 4, y1, x + 4, y1, 1)
    + L(x - 4, y2, x + 4, y2, 1)
    + L(x, y1, x, y2, 1.2)
    + `<polygon points="${x},${y1} ${x - 3},${y1 + 6} ${x + 3},${y1 + 6}" fill="#111"/>`
    + `<polygon points="${x},${y2} ${x - 3},${y2 - 6} ${x + 3},${y2 - 6}" fill="#111"/>`
    + `<rect x="${x - 14}" y="${mid - 7}" width="28" height="14" fill="#fff"/>`
    + T(x - 10, mid + 4, value, 11);
}

/** مكتبة الأشكال بأسهم وأرقام معطيات — أسلوب النماذج الرسمية */
const SY_FIGURE_LIB = {
  right_triangle: {
    label: 'مثلث قائم مع أبعاد',
    subjects: ['الرياضيات'],
    caption: 'الشكل (1)',
    src: svgData(
      `<polygon points="50,140 50,40 175,140" fill="none" stroke="#111" stroke-width="2"/>`
      + `<rect x="50" y="128" width="12" height="12" fill="none" stroke="#111"/>`
      + T(42, 36, 'A', 13) + T(38, 155, 'B', 13) + T(180, 155, 'C', 13)
      + dimV(32, 40, 140, '8')
      + dimH(50, 175, 158, '6')
      + leader(200, 70, 120, 85, '1'),
      230, 175
    )
  },
  triangle_angles: {
    label: 'مثلث بزوايا مرقّمة',
    subjects: ['الرياضيات'],
    caption: 'الشكل (1)',
    src: svgData(
      `<polygon points="120,30 35,145 205,145" fill="none" stroke="#111" stroke-width="2"/>`
      + T(114, 24, 'A', 13) + T(22, 158, 'B', 13) + T(208, 158, 'C', 13)
      + leader(55, 50, 95, 115, '1')
      + leader(185, 50, 145, 115, '2')
      + leader(120, 165, 120, 140, '3')
      + T(48, 70, '50°', 11) + T(175, 70, '60°', 11),
      240, 190
    )
  },
  circle_center: {
    label: 'دائرة ووتر بأبعاد',
    subjects: ['الرياضيات'],
    caption: 'الشكل (1)',
    src: svgData(
      `<circle cx="120" cy="90" r="55" fill="none" stroke="#111" stroke-width="2"/>`
      + `<circle cx="120" cy="90" r="2.5" fill="#111"/>`
      + L(65, 90, 175, 90) + L(120, 90, 120, 50)
      + T(108, 105, 'O', 12) + T(55, 85, 'A', 12) + T(178, 85, 'B', 12)
      + dimH(65, 175, 155, '8')
      + dimV(195, 50, 90, '3')
      + leader(40, 45, 95, 70, '1')
      + leader(210, 40, 150, 55, '2'),
      240, 175
    )
  },
  circle_central: {
    label: 'زاوية مركزية مرقّمة',
    subjects: ['الرياضيات'],
    caption: 'الشكل (1)',
    src: svgData(
      `<circle cx="120" cy="95" r="55" fill="none" stroke="#111" stroke-width="2"/>`
      + `<circle cx="120" cy="95" r="2.5" fill="#111"/>`
      + L(120, 95, 168, 60) + L(120, 95, 168, 130)
      + `<path d="M168 60 A55 55 0 0 1 168 130" fill="none" stroke="#111" stroke-width="1.5" stroke-dasharray="4 3"/>`
      + T(108, 112, 'O', 12) + T(175, 55, 'A', 12) + T(175, 145, 'B', 12)
      + leader(55, 55, 135, 90, '1')
      + leader(210, 95, 168, 95, '2')
      + T(42, 75, '60°', 10),
      240, 175
    )
  },
  pythagoras: {
    label: 'مثلث فيثاغورس بأبعاد',
    subjects: ['الرياضيات'],
    caption: 'الشكل (1)',
    src: svgData(
      `<polygon points="45,145 45,50 165,145" fill="none" stroke="#111" stroke-width="2"/>`
      + `<rect x="45" y="133" width="12" height="12" fill="none" stroke="#111"/>`
      + T(35, 45, 'A', 13) + T(32, 162, 'B', 13) + T(170, 162, 'C', 13)
      + dimV(28, 50, 145, '12')
      + dimH(45, 165, 165, '9')
      + leader(195, 70, 115, 90, '1'),
      230, 185
    )
  },
  coord_line: {
    label: 'مستقيم في معلم بأرقام',
    subjects: ['الرياضيات'],
    caption: 'الشكل (1)',
    src: svgData(
      L(30, 140, 215, 140) + L(55, 160, 55, 25)
      + `<polygon points="215,140 207,136 207,144" fill="#111"/>`
      + `<polygon points="55,25 51,33 59,33" fill="#111"/>`
      + L(55, 120, 180, 55)
      + `<circle cx="95" cy="98" r="3.5" fill="#111"/>`
      + `<circle cx="150" cy="72" r="3.5" fill="#111"/>`
      + T(220, 145, 'x', 12) + T(42, 22, 'y', 12)
      + leader(30, 70, 95, 98, '1')
      + leader(210, 45, 150, 72, '2')
      + T(20, 90, '(2,3)', 10) + T(185, 40, '(5,6)', 10),
      240, 175
    )
  },
  function_graph: {
    label: 'منحني تابع بنقاط مرقّمة',
    subjects: ['الرياضيات'],
    caption: 'الشكل (1)',
    src: svgData(
      L(25, 95, 220, 95) + L(120, 165, 120, 20)
      + `<polygon points="220,95 212,91 212,99" fill="#111"/>`
      + `<polygon points="120,20 116,28 124,28" fill="#111"/>`
      + `<path d="M40 130 C75 150, 95 40, 130 55 S175 130, 205 40" fill="none" stroke="#111" stroke-width="2"/>`
      + `<circle cx="95" cy="78" r="3" fill="#111"/>`
      + `<circle cx="160" cy="95" r="3" fill="#111"/>`
      + T(225, 100, 'x', 12) + T(105, 18, 'y', 12)
      + leader(45, 40, 95, 78, '1')
      + leader(205, 120, 160, 95, '2'),
      245, 180
    )
  },
  parallelogram: {
    label: 'متوازي أضلاع بأبعاد',
    subjects: ['الرياضيات'],
    caption: 'الشكل (1)',
    src: svgData(
      `<polygon points="55,135 170,135 200,55 85,55" fill="none" stroke="#111" stroke-width="2"/>`
      + T(45, 148, 'A', 12) + T(175, 150, 'B', 12) + T(205, 50, 'C', 12) + T(72, 48, 'D', 12)
      + dimH(55, 170, 155, '10')
      + leader(30, 80, 70, 95, '1')
      + leader(220, 100, 185, 95, '2')
      + dimV(40, 55, 135, '6'),
      240, 175
    )
  },
  cylinder: {
    label: 'أسطوانة بأبعاد r و h',
    subjects: ['الرياضيات'],
    caption: 'الشكل (1)',
    src: svgData(
      `<ellipse cx="120" cy="45" rx="48" ry="16" fill="none" stroke="#111" stroke-width="2"/>`
      + L(72, 45, 72, 130) + L(168, 45, 168, 130)
      + `<ellipse cx="120" cy="130" rx="48" ry="16" fill="none" stroke="#111" stroke-width="2"/>`
      + dimV(185, 45, 130, '10')
      + leader(40, 40, 120, 45, '1')
      + leader(40, 100, 72, 90, '2')
      + dimH(72, 168, 155, '6'),
      230, 170
    )
  },
  number_line: {
    label: 'مستقيم أعداد مع نقطة',
    subjects: ['الرياضيات'],
    caption: 'الشكل (1)',
    src: svgData(
      L(25, 90, 215, 90)
      + [45, 80, 115, 150, 185].map((x, i) => L(x, 82, x, 98) + T(x - 4, 118, String(i - 1), 12)).join('')
      + `<circle cx="150" cy="90" r="5" fill="#111"/>`
      + leader(150, 40, 150, 82, '1'),
      240, 140
    )
  },

  circuit_series: {
    label: 'دارة تسلسل بأرقام فقط',
    subjects: ['الفيزياء'],
    caption: 'الشكل (1)',
    src: svgData(
      L(45, 45, 195, 45) + L(195, 45, 195, 130) + L(195, 130, 45, 130) + L(45, 130, 45, 45)
      + `<rect x="95" y="36" width="55" height="18" fill="#fff" stroke="#111" stroke-width="1.7"/>`
      + L(40, 75, 50, 75) + L(43, 68, 43, 82)
      + leader(75, 25, 120, 36, '1')
      + leader(25, 75, 40, 75, '2')
      + leader(220, 90, 195, 90, '3')
      + T(108, 50, '10Ω', 10) + T(12, 92, '20V', 9),
      245, 155
    )
  },
  circuit_parallel: {
    label: 'دارة تفرع بأرقام فقط',
    subjects: ['الفيزياء'],
    caption: 'الشكل (1)',
    src: svgData(
      L(35, 90, 75, 90) + L(75, 45, 75, 135) + L(75, 45, 160, 45) + L(75, 135, 160, 135)
      + L(160, 45, 160, 135) + L(160, 90, 205, 90)
      + `<rect x="100" y="36" width="42" height="16" fill="#fff" stroke="#111"/>`
      + `<rect x="100" y="127" width="42" height="16" fill="#fff" stroke="#111"/>`
      + L(28, 84, 38, 84) + L(31, 78, 31, 90)
      + leader(70, 25, 120, 36, '1')
      + leader(70, 160, 120, 143, '2')
      + leader(20, 70, 28, 84, '3')
      + T(108, 48, '6Ω', 9) + T(108, 139, '3Ω', 9) + T(8, 68, '12V', 9),
      245, 175
    )
  },
  incline_block: {
    label: 'مستوى مائل بأرقام فقط',
    subjects: ['الفيزياء'],
    caption: 'الشكل (1)',
    src: svgData(
      `<polygon points="30,145 210,145 210,50" fill="none" stroke="#111" stroke-width="2"/>`
      + `<rect x="115" y="85" width="36" height="22" transform="rotate(-27 133 96)" fill="#f1f5f9" stroke="#111"/>`
      + L(133, 96, 133, 55) + `<polygon points="133,55 128,65 138,65" fill="#111"/>`
      + L(133, 96, 175, 115) + `<polygon points="175,115 165,110 168,120" fill="#111"/>`
      + leader(55, 50, 100, 100, '1')
      + leader(200, 70, 145, 80, '2')
      + leader(70, 160, 90, 140, '3')
      + T(55, 138, '30°', 10) + T(40, 70, '2 kg', 9),
      245, 175
    )
  },
  pendulum: {
    label: 'نوّاس بأرقام فقط',
    subjects: ['الفيزياء'],
    caption: 'الشكل (1)',
    src: svgData(
      L(50, 28, 190, 28) + L(120, 28, 120, 120)
      + `<circle cx="120" cy="135" r="15" fill="#fff" stroke="#111" stroke-width="2"/>`
      + L(120, 28, 165, 105)
      + `<circle cx="165" cy="115" r="10" fill="none" stroke="#111" stroke-dasharray="3 2"/>`
      + dimV(95, 28, 120, '1m')
      + leader(50, 70, 120, 75, '1')
      + leader(200, 60, 145, 55, '2')
      + leader(60, 150, 120, 135, '3')
      + T(45, 165, '0.5 kg', 9),
      240, 180
    )
  },
  spring_mass: {
    label: 'نابض وكتلة بأرقام فقط',
    subjects: ['الفيزياء'],
    caption: 'الشكل (1)',
    src: svgData(
      L(50, 28, 170, 28)
      + `<path d="M110 28 V42 l12 7 -24 7 24 7 -24 7 24 7 -12 5 V115" fill="none" stroke="#111" stroke-width="1.8"/>`
      + `<rect x="88" y="115" width="44" height="28" fill="#f8fafc" stroke="#111"/>`
      + dimV(175, 28, 115, '4cm')
      + leader(45, 70, 110, 70, '1')
      + leader(45, 145, 110, 130, '2')
      + T(30, 88, '50', 9) + T(30, 160, '0.5', 9),
      230, 170
    )
  },
  forces_vectors: {
    label: 'قوى بأرقام فقط',
    subjects: ['الفيزياء'],
    caption: 'الشكل (1)',
    src: svgData(
      `<circle cx="120" cy="95" r="14" fill="#fff" stroke="#111" stroke-width="2"/>`
      + L(120, 95, 120, 35) + `<polygon points="120,35 115,45 125,45" fill="#111"/>`
      + L(120, 95, 190, 95) + `<polygon points="190,95 180,90 180,100" fill="#111"/>`
      + L(120, 95, 120, 155) + `<polygon points="120,155 115,145 125,145" fill="#111"/>`
      + leader(55, 40, 120, 50, '1')
      + leader(210, 70, 175, 95, '2')
      + leader(55, 155, 120, 140, '3')
      + T(200, 60, '20 N', 9),
      240, 185
    )
  },
  lens_convex: {
    label: 'عدسة بأرقام فقط',
    subjects: ['الفيزياء'],
    caption: 'الشكل (1)',
    src: svgData(
      L(25, 95, 215, 95) + L(120, 25, 120, 165)
      + `<path d="M110 40 Q135 95 110 150 Q85 95 110 40" fill="none" stroke="#111" stroke-width="2"/>`
      + `<circle cx="55" cy="95" r="3.5" fill="#111"/>`
      + `<circle cx="185" cy="95" r="3.5" fill="#111"/>`
      + leader(40, 50, 55, 90, '1')
      + leader(210, 50, 185, 90, '2')
      + leader(160, 30, 120, 70, '3'),
      240, 180
    )
  },
  wave: {
    label: 'موجة بأرقام فقط',
    subjects: ['الفيزياء'],
    caption: 'الشكل (1)',
    src: svgData(
      L(25, 95, 220, 95)
      + `<path d="M25 95 Q50 35 75 95 T125 95 T175 95 T220 95" fill="none" stroke="#111" stroke-width="2"/>`
      + dimH(75, 125, 145, 'λ')
      + dimV(55, 50, 95, 'a')
      + leader(40, 30, 55, 50, '1')
      + leader(160, 160, 100, 145, '2'),
      240, 175
    )
  },

  plant_cell: {
    label: 'خلية نباتية — أرقام فقط',
    subjects: ['العلوم', 'علم الأحياء'],
    caption: 'الشكل (1)',
    src: svgData(
      `<rect x="55" y="40" width="140" height="115" rx="8" fill="none" stroke="#111" stroke-width="2.2"/>`
      + `<rect x="65" y="50" width="120" height="95" rx="6" fill="none" stroke="#111" stroke-width="1.3"/>`
      + `<circle cx="110" cy="100" r="22" fill="none" stroke="#111" stroke-width="1.5"/>`
      + `<circle cx="110" cy="100" r="8" fill="#e2e8f0" stroke="#111"/>`
      + `<ellipse cx="160" cy="70" rx="16" ry="26" fill="none" stroke="#111"/>`
      + leader(28, 55, 55, 55, '1')
      + leader(28, 100, 88, 100, '2')
      + leader(215, 55, 160, 55, '3')
      + leader(215, 140, 180, 140, '4'),
      245, 175
    )
  },
  animal_cell: {
    label: 'خلية حيوانية — أرقام فقط',
    subjects: ['العلوم', 'علم الأحياء'],
    caption: 'الشكل (1)',
    src: svgData(
      `<ellipse cx="125" cy="95" rx="70" ry="55" fill="none" stroke="#111" stroke-width="2"/>`
      + `<circle cx="125" cy="95" r="24" fill="none" stroke="#111" stroke-width="1.5"/>`
      + `<circle cx="125" cy="95" r="9" fill="#e2e8f0" stroke="#111"/>`
      + `<ellipse cx="85" cy="65" rx="12" ry="8" fill="none" stroke="#111"/>`
      + leader(35, 50, 85, 65, '1')
      + leader(35, 100, 101, 95, '2')
      + leader(220, 70, 195, 80, '3')
      + leader(220, 130, 170, 130, '4'),
      250, 175
    )
  },
  thermometer: {
    label: 'ميزان حرارة — أرقام فقط',
    subjects: ['العلوم'],
    caption: 'الشكل (1)',
    src: svgData(
      `<rect x="110" y="30" width="18" height="100" rx="9" fill="none" stroke="#111" stroke-width="2"/>`
      + `<circle cx="119" cy="140" r="18" fill="#fee2e2" stroke="#111" stroke-width="2"/>`
      + `<rect x="114" y="75" width="10" height="55" fill="#ef4444"/>`
      + leader(50, 50, 110, 50, '1')
      + leader(50, 95, 110, 95, '2')
      + leader(185, 140, 137, 140, '3')
      + T(130, 54, '100', 9) + T(130, 98, '20', 9) + T(130, 120, '0', 9),
      220, 175
    )
  },
  states_matter: {
    label: 'حالات المادة — أرقام فقط',
    subjects: ['العلوم', 'الكيمياء'],
    caption: 'الشكل (1)',
    src: svgData(
      `<rect x="25" y="50" width="55" height="85" fill="none" stroke="#111"/>`
      + `<rect x="95" y="50" width="55" height="85" fill="none" stroke="#111"/>`
      + `<rect x="165" y="50" width="55" height="85" fill="none" stroke="#111"/>`
      + [[38, 65], [55, 80], [42, 100], [58, 115]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#111"/>`).join('')
      + [[110, 70], [125, 85], [115, 105], [130, 115]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#111"/>`).join('')
      + [[178, 65], [195, 80], [182, 105], [200, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#111"/>`).join('')
      + leader(52, 25, 52, 50, '1')
      + leader(122, 25, 122, 50, '2')
      + leader(192, 25, 192, 50, '3'),
      245, 155
    )
  },
  food_chain: {
    label: 'سلسلة غذائية — أرقام فقط',
    subjects: ['العلوم', 'علم الأحياء'],
    caption: 'الشكل (1)',
    src: svgData(
      `<rect x="20" y="75" width="50" height="40" rx="4" fill="none" stroke="#111"/>`
      + `<rect x="95" y="75" width="50" height="40" rx="4" fill="none" stroke="#111"/>`
      + `<rect x="170" y="75" width="52" height="40" rx="4" fill="none" stroke="#111"/>`
      + L(70, 95, 95, 95) + L(145, 95, 170, 95)
      + `<polygon points="95,95 88,91 88,99" fill="#111"/><polygon points="170,95 163,91 163,99" fill="#111"/>`
      + leader(45, 35, 45, 75, '1')
      + leader(120, 35, 120, 75, '2')
      + leader(195, 35, 195, 75, '3'),
      245, 140
    )
  },
  water_cycle: {
    label: 'دورة الماء — أرقام فقط',
    subjects: ['العلوم'],
    caption: 'الشكل (1)',
    src: svgData(
      `<path d="M35 135 Q80 115 125 135 T215 135" fill="none" stroke="#111" stroke-width="2"/>`
      + `<path d="M60 120 Q95 55 140 48" fill="none" stroke="#111" stroke-width="1.4" marker-end="url(#arr)"/>`
      + `<ellipse cx="155" cy="42" rx="38" ry="16" fill="none" stroke="#111"/>`
      + `<path d="M175 55 Q190 95 165 130" fill="none" stroke="#111" stroke-width="1.4" marker-end="url(#arr)"/>`
      + leader(40, 50, 75, 85, '1')
      + leader(100, 25, 140, 35, '2')
      + leader(220, 90, 185, 95, '3')
      + leader(80, 160, 100, 135, '4'),
      250, 180
    )
  },
  bar_magnet: {
    label: 'مغناطيس — أرقام فقط',
    subjects: ['الفيزياء'],
    caption: 'الشكل (1)',
    src: svgData(
      `<rect x="70" y="80" width="55" height="32" fill="#fee2e2" stroke="#111"/>`
      + `<rect x="125" y="80" width="55" height="32" fill="#dbeafe" stroke="#111"/>`
      + `<path d="M80 80 Q125 35 170 80" fill="none" stroke="#111" marker-end="url(#arr)"/>`
      + `<path d="M80 112 Q125 155 170 112" fill="none" stroke="#111" marker-end="url(#arr)"/>`
      + leader(40, 50, 90, 80, '1')
      + leader(210, 50, 160, 80, '2')
      + leader(125, 25, 125, 45, '3'),
      245, 175
    )
  }
};

function getFigure(key) {
  return SY_FIGURE_LIB[key] || null;
}

function getFigureSrc(key) {
  return SY_FIGURE_LIB[key]?.src || '';
}

function figureAllowedForSubject(figOrKey, subject) {
  if (!subject) return false;
  const fig = typeof figOrKey === 'string' ? SY_FIGURE_LIB[figOrKey] : figOrKey;
  if (!fig) return false;
  return (fig.subjects || []).includes(subject);
}

function listFiguresForSubject(subject) {
  return Object.keys(SY_FIGURE_LIB)
    .filter((k) => figureAllowedForSubject(k, subject))
    .map((k) => ({ key: k, ...SY_FIGURE_LIB[k] }));
}

/** اقتراح شكل مناسب حسب المادة فقط + محتوى السؤال */
function suggestFigureKey(subject, unitName, questionText) {
  const ar = `${unitName || ''} ${questionText || ''}`;

  if (subject === 'الرياضيات') {
    if (/فيثاغور|ساقي/.test(ar)) return 'pythagoras';
    if (/زاوية مركزية|قوس|محيطي/.test(ar)) return 'circle_central';
    if (/دائرة|وتر/.test(ar)) return 'circle_center';
    if (/تابع|منحني|بيان|مشتق|نهاية|تكامل/.test(ar)) return 'function_graph';
    if (/معلم|إحداثي|ميل المستقيم/.test(ar)) return 'coord_line';
    if (/أسطوان/.test(ar)) return 'cylinder';
    if (/متوازي أضلاع|متوازي/.test(ar)) return 'parallelogram';
    if (/متراجحة|مستقيم أعداد|مجموعة حلول/.test(ar)) return 'number_line';
    if (/مثلث قائم|قائم في/.test(ar)) return 'right_triangle';
    if (/مثلث|زاوية/.test(ar)) return 'triangle_angles';
    return null; // لا شكل افتراضي عشوائي
  }

  if (subject === 'الفيزياء') {
    if (/نوّاس|نواس|اهتز/.test(ar)) return 'pendulum';
    if (/نابض|مرون/.test(ar)) return 'spring_mass';
    if (/مائل|سطح مائل/.test(ar)) return 'incline_block';
    if (/تفرع|على التوازي/.test(ar)) return 'circuit_parallel';
    if (/دارة|مقاوم|تيار|أوم|استطاع|توتر/.test(ar)) return 'circuit_series';
    if (/عدسة|ضوء|بصري/.test(ar)) return 'lens_convex';
    if (/موجة|تواتر|مطال/.test(ar)) return 'wave';
    if (/مغناطيس|حقل مغناط/.test(ar)) return 'bar_magnet';
    if (/قوة|نيوتن|محصلة|شغل|طاقة كامنة|سقوط/.test(ar)) return 'forces_vectors';
    return null;
  }

  if (subject === 'العلوم') {
    if (/نباتي|جدار خلوي|فجوة/.test(ar)) return 'plant_cell';
    if (/خلية|نواة|حيوان/.test(ar)) return 'animal_cell';
    if (/سلسلة غذ|مستهلك|منتج/.test(ar)) return 'food_chain';
    if (/دورة الماء|تبخر|مطر|سحاب/.test(ar)) return 'water_cycle';
    if (/ميزان حرارة|درجة حرارة/.test(ar)) return 'thermometer';
    if (/حالات المادة|صلب|سائل|غاز/.test(ar)) return 'states_matter';
    return null;
  }

  if (subject === 'علم الأحياء') {
    if (/نباتي|جدار|فجوة/.test(ar)) return 'plant_cell';
    if (/خلية|نواة|ميتو|حيوان/.test(ar)) return 'animal_cell';
    if (/سلسلة|غذاء|مستهلك/.test(ar)) return 'food_chain';
    return null;
  }

  if (subject === 'الكيمياء') {
    if (/حالة|صلب|سائل|غاز|مادة/.test(ar)) return 'states_matter';
    return null;
  }

  return null;
}

function stripWrongSubjectFigure(q, subject) {
  if (!q) return q;
  const key = q.figure;
  if (key && !figureAllowedForSubject(key, subject)) {
    const next = { ...q };
    delete next.figure;
    delete next.sideImage;
    delete next.sideCaption;
    return next;
  }
  // إن وُجد sideImage بدون مفتاح، أبقِه فقط للمواد العلمية المسموحة
  if (q.sideImage && key && !figureAllowedForSubject(key, subject)) {
    return { ...q, sideImage: '', sideCaption: '', figure: undefined };
  }
  return q;
}

/**
 * إرفاق شكل واحد فقط لكل سؤال مناسب — حصرياً حسب المادة
 * بدون تداخل أو أشكال من مواد أخرى
 */
function attachFiguresToExamItems(items, subject) {
  if (!Array.isArray(items) || !items.length) return items;
  const figSubjects = new Set(['الرياضيات', 'الفيزياء', 'العلوم', 'علم الأحياء', 'الكيمياء']);
  if (!figSubjects.has(subject)) {
    return items.map((q) => {
      const cleaned = { ...q };
      delete cleaned.sideImage;
      delete cleaned.sideCaption;
      delete cleaned.figure;
      return cleaned;
    });
  }

  let figIndex = 0;
  const used = new Set();
  // شكل واحد للمسائل/الرسم فقط — لا تملأ كل سؤال بشكل
  const preferTypes = new Set(['مسألة', 'رسم']);
  const maxFigures = 4;

  return items.map((raw) => {
    let q = stripWrongSubjectFigure(raw, subject);

    // تنظيف شكل غير مسموح إن وُجد مسبقاً
    if (q.figure && !figureAllowedForSubject(q.figure, subject)) {
      q = { ...q, figure: undefined, sideImage: '', sideCaption: '' };
    }

    // شكل معروف: حدّث المصدر دائماً من المكتبة (أرقام فقط — بدون مسميات قديمة محفوظة)
    if (q.figure && figureAllowedForSubject(q.figure, subject) && SY_FIGURE_LIB[q.figure]) {
      if (!used.has(q.figure)) used.add(q.figure);
      figIndex += 1;
      return {
        ...q,
        figure: q.figure,
        sideImage: SY_FIGURE_LIB[q.figure].src,
        sideCaption: `الشكل (${figIndex})`,
        sideImagePos: 'left',
        sideImageWidth: q.sideImageWidth || '32%'
      };
    }

    if (q.sideImage && !q.figure) {
      // شكل مرفوع يدوياً — أبقِه دون إضافة شكل ثانٍ
      figIndex += 1;
      return { ...q, sideCaption: q.sideCaption || `الشكل (${figIndex})` };
    }

    if (figIndex >= maxFigures) return { ...q, sideImage: q.sideImage || '', figure: q.figure };
    if (!preferTypes.has(q.type)) return { ...q, sideImage: '', sideCaption: '', figure: undefined };
    if (q.figure === false) return q;

    let key = q.figure || suggestFigureKey(subject, q._unitName || '', stripHtmlLite(q.text || ''));
    if (!key || !figureAllowedForSubject(key, subject)) {
      return { ...q, sideImage: '', sideCaption: '', figure: undefined };
    }
    if (used.has(key)) {
      const alt = listFiguresForSubject(subject).find((f) => !used.has(f.key));
      if (!alt) return { ...q, sideImage: '', sideCaption: '', figure: undefined };
      key = alt.key;
    }

    const fig = SY_FIGURE_LIB[key];
    used.add(key);
    figIndex += 1;
    return {
      ...q,
      figure: key,
      sideImage: fig.src,
      sideCaption: `الشكل (${figIndex})`,
      sideImagePos: 'left',
      sideImageWidth: '32%'
    };
  });
}

function stripHtmlLite(h) {
  return String(h || '').replace(/<[^>]+>/g, ' ');
}

/** قائمة للواجهة: دمج مع BUILTIN القديم */
function getBuiltinFigureOptions() {
  return Object.keys(SY_FIGURE_LIB).map((k) => ({
    value: k,
    label: `${SY_FIGURE_LIB[k].label} (${(SY_FIGURE_LIB[k].subjects || []).join('، ')})`
  }));
}

const FIGURE_ALIASES = {
  triangle: 'right_triangle',
  circle: 'circle_center',
  circuit: 'circuit_series',
  incline: 'incline_block'
};

/** هل صورة SVG المحفوظة ما زالت تحمل مسميات عربية (نسخ قديمة)؟ */
function svgDataHasArabicPartNames(dataUrl) {
  if (!dataUrl || !String(dataUrl).includes('image/svg')) return false;
  try {
    const raw = String(dataUrl);
    const payload = raw.includes(',') ? raw.slice(raw.indexOf(',') + 1) : raw;
    const decoded = decodeURIComponent(payload);
    return /ميتوك|سيتوبلازم|غشاء|نبات|أرنب|ثعلب|جدار|فجوة|تبخر|تكاثف|صلب|سائل|غاز|مقاوم|مصباح|بطارية/.test(decoded)
      && /<text[\s\S]*?>[\s\S]*?[\u0600-\u06FF]/.test(decoded);
  } catch {
    return false;
  }
}

/** استبدال شكل قديم بمسميات → النسخة الحالية (أرقام فقط) */
function refreshStaleFigureSrc(q) {
  if (!q) return q;
  const key = q.figure || '';
  if (key && SY_FIGURE_LIB[key]) {
    return { ...q, sideImage: SY_FIGURE_LIB[key].src };
  }
  if (!svgDataHasArabicPartNames(q.sideImage)) return q;
  // تخمين النوع من محتوى SVG القديم
  let guess = '';
  try {
    const raw = String(q.sideImage);
    const payload = raw.includes(',') ? raw.slice(raw.indexOf(',') + 1) : raw;
    const decoded = decodeURIComponent(payload);
    if (/ميتوك|سيتوبلازم|غشاء/.test(decoded) && /ellipse/.test(decoded)) guess = 'animal_cell';
    else if (/جدار|فجوة|نواة/.test(decoded) && /rect/.test(decoded)) guess = 'plant_cell';
    else if (/أرنب|ثعلب|نبات/.test(decoded)) guess = 'food_chain';
    else if (/تبخر|تكاثف|سحاب/.test(decoded)) guess = 'water_cycle';
  } catch {}
  if (guess && SY_FIGURE_LIB[guess]) {
    return { ...q, figure: guess, sideImage: SY_FIGURE_LIB[guess].src, sideCaption: q.sideCaption || 'الشكل (1)' };
  }
  return q;
}

function resolveBuiltinFigureSrc(key) {
  const mapped = FIGURE_ALIASES[key] || key;
  if (SY_FIGURE_LIB[mapped]) return SY_FIGURE_LIB[mapped].src;
  if (SY_FIGURE_LIB[key]) return SY_FIGURE_LIB[key].src;
  if (typeof BUILTIN_FIGURES !== 'undefined' && BUILTIN_FIGURES[key]) return BUILTIN_FIGURES[key];
  return '';
}
