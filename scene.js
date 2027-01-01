// Illustrated scenes. Colours come from CSS variables, so a sky change needs no redraw.
// Each scene has a trail; the traveller moves along it as habits are ticked.
const Scene = (() => {
  const v = n => `var(--${n})`;
  const poly = (pts, f, o = 1) => `<polygon points="${pts}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const path = (d, f, o = 1) => `<path d="${d}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="6" cy="1" rx="24" ry="5" fill="${v('gd')}" opacity=".6"/><path d="M-3-8h6V0h-6z" fill="#7a5547"/>${[[0, 22, 26], [18, 18, 26], [35, 13, 27]].map(([b, w, h]) =>
    `<path d="M0 ${-8 - b - h}Q${w * .45} ${-12 - b} ${w} ${-8 - b}Q0 ${-2 - b} ${-w} ${-8 - b}Q${-w * .45} ${-12 - b} 0 ${-8 - b - h}z" fill="${v('t1')}"/><path d="M0 ${-8 - b - h}Q${w * .45} ${-12 - b} ${w} ${-8 - b}Q${w * .5} ${-4 - b} 0 ${-5 - b}z" fill="${v('t2')}"/>`).join('')}</g>`;
  const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" opacity=".8"><path d="M-60 10Q-62-10-40-10Q-34-34-8-28Q10-46 30-24Q56-26 60 10z" fill="${v('cl')}"/><path d="M-60 10Q-30-2 0 4T60 10z" fill="${v('s2')}" opacity=".5"/></g>`;
  const birds = (x, y) => [[0, 0], [22, -9], [40, 5], [58, -4]].map(([a, b]) => `<path d="M${x + a} ${y + b}q5-5 8 0q4-5 8 0" fill="none" stroke="${v('ink')}" stroke-width="1.8" opacity=".6"/>`).join('');
  const house = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="6" cy="2" rx="56" ry="7" fill="${v('gd')}" opacity=".7"/>
    <path d="M-38 0v-32h52V0z" fill="#c98a63"/><path d="M14 0v-32l16-20 16 20V0z" fill="#a9694c"/><path d="M-38-12h52M-38-22h52" stroke="#a9694c" stroke-width="2"/>
    <path d="M-46-30L-30-56H30L14-30z" fill="${v('roof')}"/><path d="M30-58L10-28h6L30-48l16 20h6z" fill="#fff"/><path d="M-26-56h9v-14h-9z" fill="#8b4f40"/>
    <path d="M-28-24h14v13h-14z" fill="${v('win')}"/><path d="M24-20h12V0H24z" fill="#6d3f35"/><circle cx="30" cy="-31" r="4.500" fill="${v('win')}"/>
    <path d="M-21-76q-10-12 0-22t2-20" fill="none" stroke="${v('cl')}" stroke-width="7" stroke-linecap="round" opacity=".65"/></g>`;
  const sky = () => `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${v('s1')}"/><stop offset=".5" stop-color="${v('s2')}"/><stop offset="1" stop-color="${v('s3')}"/></linearGradient>
    <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${v('g1')}"/><stop offset="1" stop-color="${v('g2')}"/></linearGradient><radialGradient id="gl"><stop offset="0" stop-color="${v('sun')}"/><stop offset="1" stop-color="${v('sun')}" stop-opacity="0"/></radialGradient></defs>
    <rect width="1200" height="700" fill="url(#sk)"/><g class="stars" fill="#fff">${Array.from({length: 46}, (_, i) => `<circle cx="${(i * 263) % 1200}" cy="${(i * 97) % 330}" r="${1 + i % 3 * .6}"/>`).join('')}</g>
    <circle cx="840" cy="210" r="190" fill="url(#gl)" opacity=".75"/><circle cx="840" cy="210" r="38" fill="${v('sun')}"/>
    <g fill="#fff" opacity=".13"><path d="M250 0h120L70 700H-90zM560 0h60L330 700h-80zM1010 0h130L800 700H640z"/></g>${cloud(300, 190, .9)}${cloud(980, 150, 1.2)}${cloud(690, 130, .6)}`;
  const ground = d => path(d, 'url(#gr)');
  const S = {
    mountains: {
      trail: [[470, 560], [505, 530], [468, 498], [528, 462], [498, 424], [560, 388], [548, 346], [590, 312], [612, 258]],
      draw: () => {
        const far = [[-40, 470, 130, 330], [90, 480, 250, 300], [300, 480, 420, 350], [720, 480, 860, 300], [850, 480, 1010, 330], [980, 480, 1130, 290], [1080, 480, 1240, 340]];
        return sky() + birds(700, 250) + far.map(([a, b, x, y]) => { const r = 2 * x - a; return poly(`${a},${b + 70} ${x},${y} ${r},${b + 70}`, v('m1')) + poly(`${x},${y} ${r},${b + 70} ${x + 20},${b + 70} ${x + 26},${y + 90} ${x - 8},${y + 50}`, v('m2')) + poly(`${x},${y} ${x - 32},${y + 42} ${x - 10},${y + 34} ${x + 2},${y + 52} ${x + 14},${y + 34} ${x + 30},${y + 40}`, v('sn'), .8) }).join('') +
          poly('350,580 470,370 520,410 612,250 690,350 730,340 880,580', v('m3')) + poly('612,250 690,350 730,340 880,580 700,580 660,470 680,400 630,360', v('m4')) +
          poly('470,370 440,470 480,580 400,580 350,580', v('m2'), .6) + poly('520,410 560,470 540,580 610,580 600,480 570,420 590,350 612,250', v('m2'), .55) +
          poly('612,250 566,328 590,320 600,346 620,326 640,350 654,328 678,336', v('sn')) + poly('612,250 620,326 640,350 654,328 678,336', v('m1'), .55) + poly('470,370 448,408 466,402 478,416 494,392', v('sn'), .9);
      },
      front: () => path('M0 560Q160 520 330 552T700 556T1200 535V700H0z', v('g1')) + Array.from({length: 26}, (_, i) => i > 9 && i < 15 ? '' : tree(20 + i * 47, 556 - (i * 7) % 11, .5 + (i * 3 % 5) * .05)).join('') +
        ground('M0 590Q260 552 560 584T1200 572V700H0z') + house(770, 610, .95) + [[372, 622, 1.1], [420, 604, .8], [655, 622, .95], [700, 606, .7], [885, 622, 1.05], [940, 604, .7], [140, 625, 1.3], [1060, 625, 1.3]].map(a => tree(...a)).join(''),
      who: () => `<g class="bob"><ellipse cy="1" rx="13" ry="3" fill="${v('m4')}" opacity=".5"/><path d="M-6-9l-1 9M5-9l2 9" stroke="#2b2b55" stroke-width="5" stroke-linecap="round"/><path d="M-14-25h7v15h-7z" fill="#ef8a5b"/><path d="M-9-27Q0-32 9-27l2 19h-22z" fill="#4464c9"/><path d="M8-23l9 7" stroke="#4464c9" stroke-width="5" stroke-linecap="round"/><path d="M18-24L21 1" stroke="#7a5547" stroke-width="2"/><circle cy="-38" r="12" fill="#ffe3d0"/><path d="M-12.500-41Q-11-54 0-54T12.500-41z" fill="#e5577f"/><circle cy="-55" r="4" fill="#fff"/><circle cx="-4" cy="-36" r="1.500" fill="#2b2b55"/><circle cx="4" cy="-36" r="1.500" fill="#2b2b55"/><path d="M-3-31.500q3 2.500 6 0" fill="none" stroke="#2b2b55" stroke-width="1.400"/></g>`
    },
    sea: {
      trail: [[420, 600], [520, 574], [455, 548], [560, 524], [500, 502], [590, 484], [660, 472], [720, 464]],
      draw: () => sky() + birds(480, 270) + path('M0 440Q120 380 240 420T470 440z', v('m1')) + path('M940 440Q1040 370 1200 400V440z', v('m1')) + `<rect y="438" width="1200" height="262" fill="${v('w1')}"/>` + path('M0 500Q150 486 300 500T600 500T900 500T1200 500V700H0z', v('w2')) +
        `<g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5">${Array.from({length: 22}, (_, i) => `<path d="M${(i * 173) % 1180} ${452 + (i * 37) % 130}h${20 + i % 4 * 9}"/>`).join('')}</g>` +
        path('M700 468Q740 412 790 424T880 408T960 468z', v('m3')) + path('M850 468Q860 420 880 408Q930 420 960 468z', v('m4')) + path('M700 468Q740 412 790 424Q770 440 800 450T740 468z', v('g1')) +
        `<path d="M788 424l8-118h28l8 118z" fill="#fff"/><path d="M810 306h14l8 118h-16z" fill="#d9cfe8"/><path d="M794.500 330h31l2 26h-35zM791 380h38l2 24h-42z" fill="#ef6f6c"/><path d="M794 284h32v22h-32z" fill="${v('win')}"/><path d="M788 286l22-24 22 24z" fill="#3a3f85"/>` + tree(900, 424, .5) + tree(880, 420, .4),
      front: () => path('M0 640Q200 590 420 636T820 650T1200 610V700H0z', '#fff', .6) + path('M0 652Q200 604 420 650T820 664T1200 624V700H0z', v('sand')) +
        `<g transform="translate(330 668)"><path d="M0 0L-16-78" stroke="#8b5a4a" stroke-width="4"/><path d="M-74-58Q-52-112-16-106Q34-106 52-82z" fill="#ef6f6c"/><path d="M-52-63Q-40-100-16-106Q-8-94-10-74zM22-78Q14-98-16-106Q36-108 52-82z" fill="#fff"/></g><g transform="translate(930 664)"><circle r="17" cy="-16" fill="#fff"/><path d="M0-33a17 17 0 0 1 14 8L0-16zM-15-8L0-16 1 1a17 17 0 0 1-16-9z" fill="#5f8fe0"/></g>`,
      who: () => `<g class="bob"><path d="M-36 0Q0 8 36 0l-9 15h-44z" fill="#a9694c"/><path d="M0 3L36 0l-9 15H0z" fill="#8b4f40"/><path d="M0 0v-66" stroke="#6d3f35" stroke-width="3.500"/><path d="M3-64Q32-34 31-7H3z" fill="#fff"/><path d="M-3-56Q-26-30-27-7H-3z" fill="#f7b267"/><path d="M0-66l14-5-14-5z" fill="#e5577f"/></g>`
    },
    lavender: {
      trail: [[470, 590], [510, 530], [470, 480], [530, 430], [500, 380], [560, 340], [590, 300], [640, 270]],
      draw: () => sky() + birds(330, 290) + path('M0 480Q180 380 380 440T760 420T1200 440V600H0z', v('m1')) + path('M0 500Q220 430 460 490T900 470T1200 500V620H0z', v('m2')) + path('M0 540Q300 470 640 520T1200 500V640H0z', v('g1')) + house(800, 530, .8) + [[700, 524, .6], [730, 520, .7], [870, 518, .75], [905, 514, .6], [250, 512, .6]].map(a => tree(...a)).join(''),
      front: () => path('M0 560Q300 524 620 552T1200 540V700H0z', v('lv2')) + Array.from({length: 23}, (_, i) => { const x = -500 + i * 100; return `<path d="M${600 + (x - 0) * .32} 548L${x} 700h46L${612 + (x + 20) * .32} 548z" fill="${v('lv1')}"/>` }).join('') + tree(120, 640, 1.4) + tree(1080, 640, 1.4),
      who: () => `<g class="bob"><path d="M-9-22L-22-48M9-22L22-48" stroke="#7a5547" stroke-width="2"/><path d="M0-130C48-130 50-82 22-48H-22C-50-82-48-130 0-130z" fill="#ef8a7a"/><path d="M0-130C22-130 22-82 10-48H-10C-22-82-22-130 0-130z" fill="#ffe08c"/><path d="M0-130C48-130 50-82 22-48H14C36-82 34-120 0-130z" fill="#c95f78" opacity=".55"/><path d="M-11-22h22l-3 20H-8z" fill="#a9694c"/><path d="M-12-24h24v5h-24z" fill="#7a5547"/></g>`
    }
  };
  let el, cur;
  function pos(t, p) { const L = [0]; for (let i = 1; i < t.length; i++) L[i] = L[i - 1] + Math.hypot(t[i][0] - t[i - 1][0], t[i][1] - t[i - 1][1]); const d = p * L.at(-1); let i = 1; while (i < t.length - 1 && L[i] < d) i++; const k = (d - L[i - 1]) / (L[i] - L[i - 1]); return [0, 1].map(j => t[i - 1][j] + (t[i][j] - t[i - 1][j]) * k) }
  return {
    names: {mountains: 'Mountains', sea: 'Seaside', lavender: 'Lavender hills'},
    show(host, kind, p) {
      const s = S[kind] || S.mountains;
      if (cur !== kind) {
        cur = kind; const t = s.trail, e = t.at(-1);
        host.innerHTML = `<svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${s.draw()}<polyline points="${t.map(q => q.join()).join(' ')}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="1 9" stroke-linecap="round" opacity=".9"/><path d="M${e[0]} ${e[1]}v-30" stroke="#6d3f35" stroke-width="2.500"/><path d="M${e[0]} ${e[1] - 30}l20 7-20 7z" fill="#ef5f5f"/>${s.front()}<g class="who">${s.who()}</g></svg>`;
        el = host.querySelector('.who');
      }
      const [x, y] = pos(s.trail, Math.max(0, Math.min(1, p))); el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    }
  };
})();
