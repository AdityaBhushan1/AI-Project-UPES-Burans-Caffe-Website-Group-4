/**
 * make-images.mjs — Burans Cafe
 * Hand-authored SVG for every menu item, in the house palette.
 * Run: npm run images
 */
import { mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUT = resolve(__dirname, '../public/images/menu')
try { rmSync(OUT, { recursive: true, force: true }) } catch {}
mkdirSync(OUT, { recursive: true })

const C = {
  bistre: '#210100',
  ink: '#1c0f0b',
  ink2: '#2a1913',
  gold: '#E6A341',
  butter: '#FECE79',
  red: '#B14A36',
  garnet: '#8C0902',
  bloom: '#c2563f',
  cream: '#f5ead7',
  beige: '#f3e7d2',
  sand: '#c9b493',
  taupe: '#a89070',
  umber: '#7d6449',
  brown: '#6b4526',
  brownD: '#3d2615',
  leaf: '#5d7a45',
  pista: '#9cb377',
  steel: '#cdd2d6',
  steelD: '#8f969d',
  milk: '#efe2c8',
  choc: '#3a2116',
}

const frame = (label, bg1, bg2, inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="400" height="500" role="img" aria-label="${label}">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></linearGradient>
<radialGradient id="gl" cx=".5" cy=".34" r=".62"><stop offset="0" stop-color="${C.butter}" stop-opacity=".14"/><stop offset="1" stop-color="${C.butter}" stop-opacity="0"/></radialGradient>
</defs>
<rect width="400" height="500" fill="url(#bg)"/>
<rect width="400" height="500" fill="url(#gl)"/>
<g opacity=".08" fill="${C.beige}"><circle cx="50" cy="58" r="3"/><circle cx="350" cy="86" r="3"/><circle cx="62" cy="440" r="3"/><circle cx="338" cy="412" r="3"/></g>
${inner}
</svg>`

const steam = (x, y, o = 0.4) =>
  `<g opacity="${o}" stroke="${C.beige}" stroke-width="5" fill="none" stroke-linecap="round">
<path d="M${x - 26} ${y} c-10 -20 10 -30 0 -50 c-8 -16 4 -24 0 -36"/>
<path d="M${x} ${y - 10} c-10 -22 10 -32 0 -54 c-8 -18 4 -26 0 -38"/>
<path d="M${x + 26} ${y} c-10 -20 10 -30 0 -50 c-8 -16 4 -24 0 -36"/></g>`

const shadow = (rx = 100) =>
  `<ellipse cx="200" cy="408" rx="${rx}" ry="24" fill="${C.bistre}" opacity=".45"/>`

/* a glass tumbler of chai */
const chaiGlass = (fill, cap = C.milk) => `${steam(200, 164)}
${shadow(82)}
<path d="M152 210 L164 392 H236 L248 210 Z" fill="${C.beige}" opacity=".13"/>
<path d="M158 244 L169 388 H231 L242 244 Z" fill="${fill}"/>
<ellipse cx="200" cy="244" rx="42" ry="10" fill="${cap}" opacity=".85"/>
<path d="M152 210 L164 392 H236 L248 210 Z" fill="none" stroke="${C.beige}" stroke-width="4" opacity=".55"/>
<path d="M163 228 L173 378" stroke="#ffffff" stroke-width="6" opacity=".28" stroke-linecap="round"/>`

/* tall glass for the buransh line */
const tallGlass = (f1, f2, extra = '') => `${shadow(88)}
<path d="M146 142 L158 394 H242 L254 142 Z" fill="${C.beige}" opacity=".12"/>
<defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient></defs>
<path d="M152 182 L163 390 H237 L248 182 Z" fill="url(#tg)"/>
<path d="M146 142 L158 394 H242 L254 142 Z" fill="none" stroke="${C.beige}" stroke-width="4" opacity=".55"/>
<path d="M159 164 L169 378" stroke="#ffffff" stroke-width="7" opacity=".3" stroke-linecap="round"/>
${extra}`

/* a mug */
const mug = (fill, top = C.milk) => `${steam(192, 150)}
${shadow(96)}
<path d="M262 232 q46 6 46 44 q0 40 -48 44" stroke="${C.steelD}" stroke-width="10" fill="none"/>
<path d="M112 216 H268 V318 q0 46 -46 46 H158 q-46 0 -46 -46 Z" fill="${C.cream}"/>
<path d="M112 216 H190 V364 H158 q-46 0 -46 -46 Z" fill="#ffffff" opacity=".35"/>
<ellipse cx="190" cy="216" rx="78" ry="17" fill="${C.sand}"/>
<ellipse cx="190" cy="217" rx="68" ry="14" fill="${fill}"/>
<ellipse cx="190" cy="215" rx="52" ry="10" fill="${top}" opacity=".85"/>`

/* a thali plate */
const plate = () => `${shadow(130)}
<ellipse cx="200" cy="336" rx="148" ry="54" fill="${C.steelD}"/>
<ellipse cx="200" cy="328" rx="148" ry="54" fill="${C.steel}"/>
<ellipse cx="200" cy="328" rx="120" ry="42" fill="#e6eaed"/>`

/* round flatbread */
const bread = (cx, cy, r, base, top) =>
  `<ellipse cx="${cx}" cy="${cy + 6}" rx="${r}" ry="${r * 0.36}" fill="${C.brownD}" opacity=".6"/>
<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.36}" fill="${base}"/>
<g fill="${top}" opacity=".85"><ellipse cx="${cx - r * 0.4}" cy="${cy - 4}" rx="${r * 0.16}" ry="5"/><ellipse cx="${cx + r * 0.22}" cy="${cy + 3}" rx="${r * 0.2}" ry="6"/><ellipse cx="${cx - r * 0.05}" cy="${cy - 9}" rx="${r * 0.14}" ry="4"/></g>`

const items = {
  /* ---- chai ---- */
  'adrak-ilaichi-chai': frame('Adrak ilaichi chai', '#33200f', C.ink,
    chaiGlass('#c0884c') +
    `<g fill="${C.pista}"><ellipse cx="304" cy="358" rx="13" ry="9" transform="rotate(-18 304 358)"/><ellipse cx="328" cy="370" rx="13" ry="9" transform="rotate(14 328 370)"/></g>
     <path d="M72 356 q18 -22 40 -6 q-14 22 -40 6Z" fill="${C.taupe}"/>`),
  'buransh-chai': frame('Buransh chai', '#2e1310', C.ink,
    chaiGlass('#9e3a2c', '#e7c0b2') +
    `<g fill="${C.bloom}"><ellipse cx="306" cy="350" rx="20" ry="11" transform="rotate(-24 306 350)"/><ellipse cx="318" cy="366" rx="18" ry="10" transform="rotate(18 318 366)"/><circle cx="312" cy="358" r="5" fill="${C.butter}"/></g>`),
  kahwa: frame('Kahwa', '#33260f', C.ink, `${steam(200, 176)}
${shadow(92)}
<path d="M136 250 H264 V314 q0 40 -40 40 H176 q-40 0 -40 -40 Z" fill="${C.cream}"/>
<path d="M136 250 H200 V354 H176 q-40 0 -40 -40 Z" fill="#ffffff" opacity=".3"/>
<ellipse cx="200" cy="250" rx="64" ry="15" fill="${C.sand}"/>
<ellipse cx="200" cy="251" rx="54" ry="12" fill="#c98f2e"/>
<g fill="${C.garnet}"><rect x="186" y="244" width="3" height="13" rx="1.5" transform="rotate(18 186 244)"/><rect x="208" y="246" width="3" height="12" rx="1.5" transform="rotate(-22 208 246)"/></g>
<g fill="${C.beige}"><ellipse cx="176" cy="250" rx="9" ry="5" transform="rotate(-20 176 250)"/><ellipse cx="222" cy="252" rx="9" ry="5" transform="rotate(15 222 252)"/></g>
<ellipse cx="200" cy="378" rx="60" ry="14" fill="${C.steelD}"/><ellipse cx="200" cy="374" rx="60" ry="14" fill="${C.steel}"/>`),
  'masala-chai': frame('Masala chai', '#331f10', C.ink,
    chaiGlass('#b8793f') +
    `<g fill="${C.garnet}"><circle cx="86" cy="352" r="7"/><circle cx="104" cy="364" r="7"/></g>
     <g fill="${C.umber}"><rect x="298" y="348" width="5" height="18" rx="2.5" transform="rotate(22 298 348)"/><rect x="318" y="358" width="5" height="18" rx="2.5" transform="rotate(-16 318 358)"/></g>`),
  'tulsi-honey-chai': frame('Tulsi honey chai', '#2b2d14', C.ink,
    chaiGlass('#a8862c', '#e9d79a') +
    `<g fill="${C.leaf}"><ellipse cx="302" cy="348" rx="16" ry="9" transform="rotate(-28 302 348)"/><ellipse cx="322" cy="364" rx="16" ry="9" transform="rotate(20 322 364)"/></g>
     <path d="M74 340 q14 26 0 34 q-14 -8 0 -34Z" fill="${C.butter}"/>`),
  'gud-ki-chai': frame('Gud ki chai', '#2f1d0d', C.ink,
    chaiGlass('#9c6a34') +
    `<rect x="286" y="336" width="46" height="30" rx="4" fill="#8a5620"/><rect x="286" y="336" width="46" height="10" rx="4" fill="#a9702c"/>`),

  /* ---- buransh ---- */
  'buransh-juice': frame('Buransh juice', '#2c0f0c', C.ink,
    tallGlass('#c2563f', '#7a0a06',
      `<ellipse cx="200" cy="182" rx="48" ry="12" fill="#d96a52"/>
       <g fill="${C.bloom}"><ellipse cx="300" cy="344" rx="22" ry="12" transform="rotate(-22 300 344)"/><ellipse cx="316" cy="362" rx="20" ry="11" transform="rotate(16 316 362)"/><circle cx="308" cy="354" r="6" fill="${C.butter}"/></g>`)),
  'buransh-iced-tea': frame('Buransh iced tea', '#2a120e', C.ink,
    tallGlass('#a83f2e', '#5c0d08',
      `<g fill="#ffffff" opacity=".42"><rect x="170" y="208" width="36" height="34" rx="6"/><rect x="200" y="252" width="34" height="32" rx="6"/><rect x="168" y="290" width="32" height="30" rx="6"/></g>
       <g fill="${C.leaf}"><ellipse cx="214" cy="174" rx="18" ry="10" transform="rotate(-18 214 174)"/></g>`)),
  'buransh-soda': frame('Buransh soda', '#2a151a', C.ink,
    tallGlass('#c05a44', '#8C0902',
      `<g fill="#ffffff" opacity=".5"><circle cx="180" cy="240" r="5"/><circle cx="210" cy="268" r="4"/><circle cx="192" cy="300" r="5"/><circle cx="220" cy="330" r="4"/><circle cx="178" cy="344" r="3"/></g>
       <path d="M246 168 l22 -14 v26 Z" fill="${C.pista}"/>`)),

  /* ---- coffee ---- */
  'pahadi-coffee': frame('Pahadi coffee', '#2c1a10', C.ink, mug('#5a3418', '#c08b4e')),
  'walnut-mocha': frame('Walnut mocha', '#2d1c12', C.ink,
    mug('#3f2315', '#b9884c') +
    `<g fill="${C.umber}"><ellipse cx="312" cy="386" rx="20" ry="16"/><path d="M298 386 q14 -12 28 0 q-14 12 -28 0Z" fill="${C.taupe}"/></g>`),
  'hot-chocolate': frame('Hot chocolate', '#2a1710', C.ink,
    mug(C.choc, '#8a5a35') +
    `<g fill="${C.cream}" opacity=".9"><circle cx="168" cy="212" r="9"/><circle cx="196" cy="208" r="11"/><circle cx="222" cy="213" r="8"/></g>`),
  'cold-coffee': frame('Cold coffee', '#241611', C.ink,
    tallGlass('#c9a06a', '#4a2a15',
      `<ellipse cx="200" cy="182" rx="48" ry="14" fill="#e3caa4"/>
       <ellipse cx="200" cy="176" rx="40" ry="11" fill="#f0dfc0"/>
       <rect x="238" y="120" width="7" height="90" rx="3.5" fill="${C.red}" transform="rotate(12 238 120)"/>`)),

  /* ---- plates ---- */
  'aloo-paratha': frame('Aloo paratha', '#2e2013', C.ink,
    plate() + bread(186, 306, 96, '#d9a959', C.butter) +
    `<rect x="270" y="272" width="52" height="30" rx="5" fill="${C.milk}"/>
     <ellipse cx="296" cy="272" rx="26" ry="8" fill="#ffffff" opacity=".8"/>
     <circle cx="104" cy="290" r="22" fill="${C.garnet}"/><ellipse cx="104" cy="285" rx="22" ry="17" fill="${C.red}"/>`),
  'paneer-paratha': frame('Paneer paratha', '#2d2215', C.ink,
    plate() + bread(196, 302, 100, '#e0b062', C.cream) +
    `<g fill="${C.pista}"><ellipse cx="176" cy="292" rx="12" ry="5"/><ellipse cx="224" cy="308" rx="12" ry="5"/></g>`),
  'aloo-ke-gutke': frame('Aloo ke gutke', '#31210f', C.ink,
    plate() +
    `<g>
      <circle cx="168" cy="300" r="30" fill="#c98a2e"/><circle cx="168" cy="294" r="30" fill="${C.gold}"/>
      <circle cx="226" cy="312" r="26" fill="#c98a2e"/><circle cx="226" cy="307" r="26" fill="#e8ae52"/>
      <circle cx="196" cy="270" r="24" fill="#c98a2e"/><circle cx="196" cy="265" r="24" fill="#f0bc63"/>
     </g>
     <g fill="${C.garnet}"><path d="M150 330 q16 -8 30 2 q-16 8 -30 -2Z"/><path d="M226 264 q16 -8 30 2 q-16 8 -30 -2Z"/></g>
     <g fill="${C.leaf}"><ellipse cx="244" cy="274" rx="12" ry="5" transform="rotate(-24 244 274)"/></g>`),
  'madua-roti': frame('Madua roti', '#2a1d12', C.ink,
    plate() + bread(190, 300, 98, '#6d5138', '#8d6c49') +
    `<circle cx="196" cy="292" r="14" fill="${C.butter}" opacity=".85"/>
     <ellipse cx="300" cy="300" rx="34" ry="22" fill="#4a3320"/><ellipse cx="300" cy="294" rx="34" ry="22" fill="#6b4b2c"/>`),
  'pahadi-maggi': frame('Pahadi maggi', '#33260f', C.ink, `${steam(200, 200, 0.3)}
${shadow(120)}
<ellipse cx="200" cy="348" rx="130" ry="44" fill="${C.steelD}"/>
<ellipse cx="200" cy="340" rx="130" ry="44" fill="${C.steel}"/>
<ellipse cx="200" cy="336" rx="108" ry="35" fill="#8a5a18"/>
<g stroke="${C.gold}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".95">
<path d="M120 330 q40 -22 84 -6 q42 16 78 -6"/><path d="M126 344 q44 18 88 0 q40 -16 68 4"/><path d="M134 318 q40 10 78 -6 q36 -14 66 4"/></g>
<g fill="${C.leaf}"><ellipse cx="168" cy="322" rx="11" ry="5"/><ellipse cx="238" cy="340" rx="11" ry="5"/></g>
<path d="M250 312 q18 -6 30 6 q-18 8 -30 -6Z" fill="#5f8a35"/>
<rect x="168" y="300" width="30" height="18" rx="3" fill="${C.butter}"/>`),
  'bun-omelette': frame('Bun omelette', '#33240f', C.ink,
    plate() +
    `<ellipse cx="182" cy="300" rx="86" ry="40" fill="#e8c063"/>
     <ellipse cx="182" cy="294" rx="86" ry="40" fill="${C.butter}"/>
     <g fill="${C.gold}" opacity=".75"><ellipse cx="156" cy="288" rx="18" ry="9"/><ellipse cx="210" cy="300" rx="16" ry="8"/></g>
     <g fill="${C.leaf}"><ellipse cx="188" cy="280" rx="10" ry="4"/></g>
     <path d="M258 320 q0 -54 46 -54 q46 0 46 54 Z" fill="#a9703a"/>
     <path d="M258 320 q0 -48 46 -48 q46 0 46 48 Z" fill="#c98f4e"/>`),

  /* ---- bakery ---- */
  'walnut-brownie': frame('Walnut brownie', '#2a1a12', C.ink, `${shadow(104)}
<rect x="112" y="248" width="176" height="122" rx="7" fill="#2b160d"/>
<rect x="112" y="248" width="176" height="26" rx="7" fill="#4a2a19"/>
<g fill="#5d3721" opacity=".9"><circle cx="152" cy="262" r="7"/><circle cx="212" cy="258" r="6"/><circle cx="256" cy="266" r="7"/></g>
<g fill="${C.umber}">
<ellipse cx="164" cy="238" rx="26" ry="20"/><path d="M146 238 q18 -16 36 0 q-18 16 -36 0Z" fill="${C.taupe}"/>
<ellipse cx="240" cy="232" rx="22" ry="17"/><path d="M225 232 q15 -13 30 0 q-15 13 -30 0Z" fill="${C.taupe}"/></g>
<g fill="${C.cream}" opacity=".9"><circle cx="184" cy="250" r="2.6"/><circle cx="228" cy="252" r="2.2"/><circle cx="206" cy="244" r="2.4"/></g>`),
  'apple-crumble': frame('Apple crumble', '#332310', C.ink, `${steam(200, 208, 0.26)}
${shadow(100)}
<path d="M118 260 L134 372 q2 16 20 16 H246 q18 0 20 -16 L282 260 Z" fill="#8c5a2e"/>
<path d="M118 260 L134 372 q2 16 20 16 H190 V260 Z" fill="#a06b38" opacity=".7"/>
<ellipse cx="200" cy="260" rx="82" ry="22" fill="#c98a3e"/>
<g fill="${C.butter}"><circle cx="168" cy="256" r="10"/><circle cx="196" cy="250" r="12"/><circle cx="226" cy="258" r="10"/><circle cx="184" cy="266" r="8"/><circle cx="214" cy="266" r="9"/></g>
<g fill="${C.gold}" opacity=".85"><circle cx="152" cy="262" r="7"/><circle cx="244" cy="262" r="7"/></g>`),
  'atta-biscuit': frame('Atta biscuit', '#2e2314', C.ink, `${shadow(104)}
<g>
<circle cx="152" cy="300" r="62" fill="#9c6f36"/><circle cx="152" cy="292" r="62" fill="#c89a52"/>
<circle cx="152" cy="292" r="48" fill="none" stroke="#a87c3e" stroke-width="3" opacity=".8"/>
<g fill="#9c6f36" opacity=".8"><circle cx="152" cy="266" r="4"/><circle cx="176" cy="292" r="4"/><circle cx="152" cy="318" r="4"/><circle cx="128" cy="292" r="4"/></g>
</g>
<g>
<circle cx="252" cy="326" r="52" fill="#9c6f36"/><circle cx="252" cy="320" r="52" fill="#d3a55c"/>
<circle cx="252" cy="320" r="40" fill="none" stroke="#a87c3e" stroke-width="3" opacity=".8"/>
</g>`),
  'bal-mithai': frame('Bal mithai', '#2a1a12', C.ink, `${shadow(96)}
<g>
<rect x="118" y="272" width="86" height="86" rx="6" fill="#2b160d"/>
<rect x="118" y="272" width="86" height="20" rx="6" fill="#43220f"/>
<rect x="196" y="252" width="86" height="86" rx="6" fill="#33190e"/>
<rect x="196" y="252" width="86" height="20" rx="6" fill="#4d2712"/>
</g>
<g fill="${C.cream}">
<circle cx="134" cy="270" r="7"/><circle cx="152" cy="266" r="7"/><circle cx="172" cy="268" r="7"/><circle cx="190" cy="272" r="6"/>
<circle cx="212" cy="250" r="7"/><circle cx="232" cy="246" r="7"/><circle cx="252" cy="248" r="7"/><circle cx="270" cy="252" r="6"/>
<circle cx="143" cy="258" r="6"/><circle cx="163" cy="256" r="6"/><circle cx="222" cy="238" r="6"/><circle cx="243" cy="236" r="6"/>
</g>`),
  singori: frame('Singori', '#24270f', C.ink, `${shadow(92)}
<path d="M200 214 L272 356 q-72 34 -144 0 Z" fill="#3f5a2c"/>
<path d="M200 214 L272 356 q-36 17 -72 17 Z" fill="${C.leaf}"/>
<path d="M200 226 L254 342 q-54 24 -108 0 Z" fill="#7d9a5a" opacity=".45"/>
<ellipse cx="200" cy="356" rx="72" ry="20" fill="#4a6633"/>
<ellipse cx="200" cy="350" rx="58" ry="15" fill="${C.milk}"/>
<g fill="${C.butter}"><circle cx="182" cy="348" r="4"/><circle cx="208" cy="345" r="4"/><circle cx="220" cy="352" r="3"/></g>`),
}

for (const [name, svg] of Object.entries(items)) {
  writeFileSync(resolve(OUT, `${name}.svg`), svg.replace(/\n\s*\n/g, '\n'), 'utf8')
}

/* ---- favicon: a burans bloom ---- */
const fav = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<rect width="64" height="64" rx="12" fill="${C.bistre}"/>
<g fill="${C.garnet}">
<ellipse cx="32" cy="22" rx="9" ry="6"/><ellipse cx="23" cy="30" rx="9" ry="6" transform="rotate(-40 23 30)"/>
<ellipse cx="41" cy="30" rx="9" ry="6" transform="rotate(40 41 30)"/><ellipse cx="27" cy="40" rx="8" ry="5.5" transform="rotate(-72 27 40)"/>
<ellipse cx="37" cy="40" rx="8" ry="5.5" transform="rotate(72 37 40)"/>
</g>
<circle cx="32" cy="32" r="5" fill="${C.butter}"/>
<path d="M32 44 v12" stroke="${C.leaf}" stroke-width="3" stroke-linecap="round"/>
</svg>`
mkdirSync(resolve(__dirname, '../public/images'), { recursive: true })
writeFileSync(resolve(__dirname, '../public/images/favicon.svg'), fav, 'utf8')

console.log(`wrote ${Object.keys(items).length} illustrations + favicon`)
