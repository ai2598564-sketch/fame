// The drawn artwork. Each function returns the inside of an SVG.

const TAU = Math.PI * 2;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const dot = (x, y, r, fill, more = "") => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}" ${more}/>`;

// A closed wavy ring, used for ruffles and curls.
function frill(cx, cy, radius, depth, waves, turn = 0) {
  const steps = waves * 10;
  const points = Array.from({ length: steps }, (_, i) => {
    const a = (i / steps) * TAU;
    const r = radius + depth * Math.sin(a * waves + turn) + depth * 0.45 * Math.sin(a * 5 + turn * 2);
    return `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
  });
  return `M${points.join("L")}Z`;
}

function rosette() {
  const tones = ["#d94f00", "#f26a0a", "#ff8a24", "#e85c00", "#ff9c3d", "#f26a0a", "#ffb05a"];
  const layers = tones.map((tone, i) => {
    const r = 470 - i * 43, waves = 19 - i, turn = i * 1.7;
    const folds = range(waves * 2, k => {
      const a = (k / (waves * 2)) * TAU + i * 0.13, outer = r - 12, inner = r - 62;
      return `M${(500 + Math.cos(a) * outer).toFixed(1)} ${(500 + Math.sin(a) * outer).toFixed(1)}L${(500 + Math.cos(a + 0.04) * inner).toFixed(1)} ${(500 + Math.sin(a + 0.04) * inner).toFixed(1)}`;
    });
    return `<path d="${frill(506, 514, r, 13, waves, turn)}" fill="#8f2c00" opacity=".45"/>
      <path d="${frill(500, 500, r, 13, waves, turn)}" fill="${tone}"/>
      <path d="${folds}" stroke="#a83a00" stroke-width="3" stroke-linecap="round" opacity=".4"/>`;
  }).join("");
  const grooves = range(9, i => `<circle cx="500" cy="500" r="${92 + i * 11}" fill="none" stroke="#5b3a5e" stroke-width="1.5"/>`);
  return `<svg viewBox="0 0 1000 1000">${layers}
    <circle cx="500" cy="500" r="192" fill="#2a0f2c"/>${grooves}
    <path d="M500 500L420 326A192 192 0 0 1 500 308ZM500 500L580 674A192 192 0 0 1 500 692Z" fill="#fff" opacity=".13"/>
    <circle cx="500" cy="500" r="74" fill="#2b35c4"/><circle cx="500" cy="500" r="58" fill="none" stroke="#b9abe2" stroke-width="3"/>
    <circle cx="500" cy="500" r="9" fill="#b9abe2"/></svg>`;
}

const ART = {
  group() {
    const singer = (x, y, skin, shade, hair, curl, top) => `
      <path d="${frill(x, y, 78, 5, 17, x)}" fill="${hair}"/>
      ${range(16, i => { const a = i / 16 * TAU; return `<circle cx="${(x + Math.cos(a) * 60).toFixed(1)}" cy="${(y + Math.sin(a) * 60).toFixed(1)}" r="9" fill="none" stroke="${curl}" stroke-width="4"/>`; })}
      <path d="M${x - 78} 400V${y + 150}Q${x - 60} ${y + 104} ${x - 19} ${y + 98}V${y + 40}H${x + 19}V${y + 98}Q${x + 60} ${y + 104} ${x + 78} ${y + 150}V400Z" fill="${skin}"/>
      <path d="M${x - 19} ${y + 56}Q${x} ${y + 76} ${x + 19} ${y + 56}V${y + 70}Q${x} ${y + 88} ${x - 19} ${y + 70}Z" fill="${shade}"/>
      <ellipse cx="${x}" cy="${y + 14}" rx="37" ry="48" fill="${skin}"/>
      <path d="M${x - 25} ${y + 6}q9 9 18 0M${x + 7} ${y + 6}q9 9 18 0" fill="none" stroke="#2a0f2c" stroke-width="4" stroke-linecap="round"/>
      <path d="M${x - 25} ${y - 1}q9 -9 18 0M${x + 7} ${y - 1}q9 -9 18 0" fill="none" stroke="${top}" stroke-width="5" stroke-linecap="round"/>
      <path d="M${x - 12} ${y + 39}q6 -6 12 -1q6 -5 12 1q-12 13 -24 0Z" fill="#c22a55"/>
      <circle cx="${x - 43}" cy="${y + 46}" r="14" fill="none" stroke="#f0c368" stroke-width="5"/>
      <circle cx="${x + 43}" cy="${y + 46}" r="14" fill="none" stroke="#f0c368" stroke-width="5"/>
      <path d="M${x - 78} 400V${y + 176}Q${x} ${y + 118} ${x + 78} ${y + 176}V400Z" fill="${top}"/>`;
    return `<rect width="400" height="400" fill="#f7b1cb"/><circle cx="200" cy="215" r="172" fill="#f26a0a"/>
      ${singer(88, 172, "#8a4b2c", "#6d371d", "#2a0f2c", "#5b2a58", "#b9abe2")}
      ${singer(312, 172, "#a8643c", "#864a28", "#2a0f2c", "#5b2a58", "#b9abe2")}
      ${singer(200, 128, "#6b3820", "#4f2613", "#2b35c4", "#6f79f0", "#ffffff")}`;
  },
  beads() {
    const rows = range(8, r => {
      const w = 78 + r * 13, drop = 52 + r * 27, n = 17 + r * 3;
      return range(n, i => {
        const t = i / (n - 1) * 2 - 1;
        return dot(200 + t * w, 158 + r * 7 + (1 - t * t) * drop, 6.6, r % 3 === 2 ? "#f26a0a" : (i % 5 === 2 ? "#f0c368" : "#ffe9d6"));
      });
    });
    return `<rect width="400" height="400" fill="#b9abe2"/>
      <path d="M0 400V322Q50 262 142 236Q160 226 160 190V60H240V190Q240 226 258 236Q350 262 400 322V400Z" fill="#6b3820"/>
      <path d="M240 60V190Q240 226 258 236Q350 262 400 322V400H330Q320 290 232 240Q212 226 212 60Z" fill="#4f2613"/>
      ${range(5, i => `<rect x="144" y="${82 + i * 17}" width="112" height="13" rx="6.5" fill="${i % 2 ? "#f26a0a" : "#f0c368"}"/>`)}
      ${rows}
      <ellipse cx="200" cy="176" rx="27" ry="32" fill="#f0c368"/><ellipse cx="200" cy="176" rx="17" ry="21" fill="#2b35c4"/><path d="M190 168q4 -9 13 -9" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  },
  garden() {
    const pot = (x, y, s, bloom) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="${frill(0, -34, 30, 5, 9, x)}" fill="#1f6b42"/>${range(7, i => dot(Math.cos(i * 2.4) * (8 + i * 2.6), -36 + Math.sin(i * 2.4) * (8 + i * 2.6), 7, bloom))}
      <path d="M-26 -8H26L18 40H-18Z" fill="#d2622a"/><path d="M4 -8H26L18 40H6Z" fill="#a9461a"/><rect x="-30" y="-14" width="60" height="12" rx="3" fill="#e97a3e"/></g>`;
    return `<rect width="400" height="400" fill="#ffd9a8"/><circle cx="276" cy="92" r="46" fill="#f26a0a"/>
      <rect y="128" width="400" height="60" fill="#2f86b8"/><path d="M228 142h96M246 156h60M262 170h28" stroke="#ffd9a8" stroke-width="5" stroke-linecap="round"/>
      <path d="M0 176Q100 150 200 178T400 172V400H0Z" fill="#4f9d5d"/><path d="M0 230Q80 200 140 226L70 400H0ZM400 226Q320 204 262 226L330 400H400Z" fill="#2f7d4f"/>
      ${range(7, i => { const y = 186 + i * 31, w = 40 + i * 17; return `<rect x="${200 - w}" y="${y}" width="${w * 2}" height="${17 + i}" rx="4" fill="#f3e3cf"/><rect x="${200 - w}" y="${y + 12 + i}" width="${w * 2}" height="9" rx="3" fill="#b99b83"/>`; })}
      <path d="M180 128Q200 116 220 128L250 178L232 186L226 172Q226 250 246 306Q200 320 154 306Q174 250 174 172L168 186L150 178Z" fill="#f58fb5"/>
      <path d="M220 128L250 178L232 186L226 172Q226 250 246 306Q230 312 212 312Q220 220 206 122Z" fill="#dc6b98"/>
      <path d="M186 125L200 164L214 125Z" fill="#6b3820"/><rect x="193" y="104" width="14" height="22" fill="#6b3820"/><circle cx="200" cy="90" r="23" fill="#2a0f2c"/><circle cx="200" cy="64" r="13" fill="#2a0f2c"/>
      ${dot(214, 74, 6, "#fff")}${dot(222, 82, 5, "#fff")}
      ${pot(62, 236, .95, "#fff")}${pot(338, 236, .95, "#f7b1cb")}${pot(44, 338, 1.35, "#ff5f7e")}${pot(356, 338, 1.35, "#ffd24d")}`;
  },
  chandelier() {
    const tier = (y, w, n, drop) => `<path d="M${200 - w} ${y}Q200 ${y + drop} ${200 + w} ${y}" fill="none" stroke="#f0c368" stroke-width="8"/>
      ${range(n, i => { const t = i / (n - 1) * 2 - 1, x = 200 + t * w, by = y + (1 - t * t) * drop / 2; return `<circle cx="${x}" cy="${by - 34}" r="17" fill="#ffd98a" opacity=".35"/><rect x="${x - 4}" y="${by - 24}" width="8" height="24" fill="#fff0d2"/><path d="M${x} ${by - 48}q9 13 0 23q-9 -10 0 -23Z" fill="#fff6dc"/><path d="M${x} ${by + 8}l6 13l-6 13l-6 -13Z" fill="#fff0d2"/><path d="M${x} ${by + 38}l4 9l-4 9l-4 -9Z" fill="#f7b1cb"/>`; })}`;
    return `<rect width="400" height="400" fill="#a8323c"/>
      ${range(4, i => { const r = 196 - i * 40; return `<path d="M${200 - r} 400V${210 - 0}A${r} ${r} 0 0 1 ${200 + r} 210V400Z" fill="${["#8e2632", "#c98a3c", "#7a1f2b", "#5c1420"][i]}"/>`; })}
      <path d="M200 0V120" stroke="#f0c368" stroke-width="6"/>
      <path d="M200 60L120 168M200 60L280 168M200 60L160 160M200 60L240 160" stroke="#ffe3a6" stroke-width="3" stroke-dasharray="1 8" stroke-linecap="round"/>
      <path d="M182 60h36l-8 26h-20Z" fill="#f0c368"/>
      ${tier(158, 78, 5, 34)}${tier(252, 138, 7, 56)}
      <circle cx="200" cy="330" r="15" fill="#f0c368"/><path d="M200 346l9 19l-9 19l-9 -19Z" fill="#fff0d2"/>`;
  },
  mobile() {
    const star = (x, y, s, fill) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -26L7 -8L26 -7L11 5L16 24L0 13L-16 24L-11 5L-26 -7L-7 -8Z" fill="${fill}" stroke="${fill}" stroke-width="8" stroke-linejoin="round"/>`;
    return `<rect width="400" height="400" fill="#2f4fa8"/><circle cx="200" cy="420" r="250" fill="#4a70c8"/><circle cx="200" cy="440" r="180" fill="#7fa6e6"/>
      ${range(18, i => dot((i * 97 + 30) % 400, (i * 53 + 20) % 250, 2.6, "#cfe4ff"))}
      <path d="M200 0V66M70 112Q200 34 330 112M70 112V178M135 80V238M200 66V150M265 80V228M330 112V170" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      ${star(70, 204, 1, "#ffd24d")}${star(330, 196, 1, "#f7b1cb")}
      <path d="M222 148A44 44 0 1 0 236 218A36 36 0 1 1 222 148Z" fill="#fff"/>
      <g fill="#fff"><circle cx="118" cy="262" r="18"/><circle cx="140" cy="252" r="23"/><circle cx="162" cy="264" r="16"/><rect x="104" y="262" width="72" height="18" rx="9"/></g>
      ${star(265, 254, .85, "#f26a0a")}
      <path d="M92 316H308Q306 372 262 372H138Q94 372 92 316Z" fill="#fff"/><path d="M230 316H308Q306 372 262 372H200Q230 356 230 316Z" fill="#d5e3f8"/>
      ${range(12, i => dot(101 + i * 18, 316, 11, i % 2 ? "#f7b1cb" : "#fbd0e0"))}
      <path d="M118 392Q200 362 282 392" stroke="#f0c368" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  },
  dress() {
    const tier = (y, w, tone) => {
      const n = 7, step = w * 2 / n;
      const edge = range(n, i => `q${step / 2} ${i % 2 ? 26 : 34} ${step} 0`);
      return `<path d="M${200 - w * .62} ${y - 62}L${200 - w} ${y}${edge}L${200 + w * .62} ${y - 62}Z" fill="${tone}"/>
        <path d="${range(n - 1, i => `M${200 - w + step * (i + 1)} ${y}L${200 - w * .62 + (step * .62) * (i + 1)} ${y - 52}`)}" stroke="#a83a00" stroke-width="3" opacity=".5"/>`;
    };
    return `<rect width="400" height="400" fill="#b9abe2"/><path d="M130 0H270L400 400H0Z" fill="#fff"/><path d="M200 366m-150 0a150 20 0 1 0 300 0a150 20 0 1 0 -300 0" fill="#d9d1ef"/>
<g transform="translate(16 26) scale(.92)">      <rect x="189" y="58" width="22" height="42" fill="#6b3820"/><ellipse cx="200" cy="48" rx="21" ry="27" fill="#6b3820"/>
      <path d="${frill(200, 34, 34, 4, 12, 1)}" fill="#2a0f2c"/><ellipse cx="200" cy="52" rx="18" ry="22" fill="#6b3820"/>
      <path d="M190 51q4 4 8 0M203 51q4 4 8 0" stroke="#2a0f2c" stroke-width="2.6" fill="none"/><path d="M194 63q6 5 12 0" stroke="#c22a55" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M168 100Q130 130 116 190L146 200L176 130ZM232 100Q270 130 284 190L254 200L224 130Z" fill="#d94f00"/>
      <path d="M116 184q-26 20 -14 42q14 -12 22 4q8 -16 26 -4q4 -20 -4 -34ZM284 184q26 20 14 42q-14 -12 -22 4q-8 -16 -26 -4q-4 -20 4 -34Z" fill="#ff8a24"/>
      <path d="M164 98Q182 92 188 96L200 132L212 96Q218 92 236 98L226 178Q236 220 250 260H150Q164 220 174 178Z" fill="#f26a0a"/>
      <path d="M188 96L200 132L212 96Z" fill="#6b3820"/><path d="M174 176Q200 186 226 176L228 188Q200 198 172 188Z" fill="#d94f00"/>
      ${tier(350, 122, "#d94f00")}${tier(312, 98, "#f26a0a")}${tier(274, 76, "#ff8a24")}</g>`;
  }
};
