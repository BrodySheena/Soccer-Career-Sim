// The signing scene: you put pen to paper and, if it is a new club, walk out in front of their supporters.
// Everything is a function of time, so any moment can be drawn on its own (SIGN.seek).
const SIGN = { t: 0, end: 0, raf: 0, seek: null };

const ease = (t, a, b) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
const easeOut = (t, a, b) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return 1 - Math.pow(1 - x, 3); };

// ---------- a signature written from the player's own name ----------
function signaturePaths(name) {
  const words = name.trim().split(/\s+/), first = words[0] || 'P', last = words.length > 1 ? words[words.length - 1] : '';
  let seed = hash(name);
  const j = n => { seed = Math.imul(seed ^ (seed >>> 13), 1540483477) >>> 0; return ((seed >>> 0) / 4294967296 - .5) * n; };
  const f = v => v.toFixed(1), Y = 74;
  // a capital: a tall looping stem, then a bowl whose shape depends on the letter
  const capital = (ch, x) => {
    const k = ch.toUpperCase().charCodeAt(0) % 4, h = 54 + j(8);
    const stem = `M${f(x + 9)} ${f(Y - h + 12)}C${f(x + 2)} ${f(Y - h - 4)} ${f(x + 18)} ${f(Y - h - 8)} ${f(x + 15)} ${f(Y - h + 14)}C${f(x + 12)} ${f(Y - 20)} ${f(x + 6)} ${f(Y + 3)} ${f(x - 2)} ${f(Y - 3)}`;
    const bowl = [
      `C${f(x - 6)} ${f(Y - 14)} ${f(x + 22)} ${f(Y - h - 6)} ${f(x + 33)} ${f(Y - h + 10)}C${f(x + 39)} ${f(Y - h + 24)} ${f(x + 18)} ${f(Y - 27)} ${f(x + 15)} ${f(Y - 27)}C${f(x + 40)} ${f(Y - 30)} ${f(x + 34)} ${f(Y + 4)} ${f(x + 14)} ${f(Y)}C${f(x + 20)} ${f(Y + 4)} ${f(x + 32)} ${f(Y - 2)} ${f(x + 38)} ${f(Y - 7)}`,
      `C${f(x - 8)} ${f(Y - 12)} ${f(x + 10)} ${f(Y - 22)} ${f(x + 24)} ${f(Y - 30)}C${f(x + 40)} ${f(Y - 42)} ${f(x + 34)} ${f(Y - h - 2)} ${f(x + 28)} ${f(Y - h + 10)}C${f(x + 20)} ${f(Y - 28)} ${f(x + 18)} ${f(Y + 2)} ${f(x + 36)} ${f(Y - 6)}`,
      `C${f(x - 10)} ${f(Y - 12)} ${f(x + 26)} ${f(Y - 14)} ${f(x + 28)} ${f(Y - 32)}C${f(x + 28)} ${f(Y - h)} ${f(x + 2)} ${f(Y - 40)} ${f(x + 12)} ${f(Y - 28)}C${f(x + 20)} ${f(Y - 20)} ${f(x + 24)} ${f(Y - 2)} ${f(x + 38)} ${f(Y - 6)}`,
      `C${f(x - 8)} ${f(Y - 14)} ${f(x + 30)} ${f(Y - h)} ${f(x + 36)} ${f(Y - h + 4)}C${f(x + 24)} ${f(Y - h + 6)} ${f(x + 14)} ${f(Y - 22)} ${f(x + 20)} ${f(Y - 6)}C${f(x + 24)} ${f(Y + 3)} ${f(x + 32)} ${f(Y - 3)} ${f(x + 37)} ${f(Y - 8)}`,
    ][k];
    return stem + bowl;
  };
  const run = (letters, x) => {
    let d = '';
    [...letters.toLowerCase()].slice(0, 9).forEach((ch, i) => {
      const a = Math.max(.5, 1 - i * .06), w = 11 + j(3), xh = 17 * a + j(4), y = Y + j(2);
      if ('bdfhklt'.includes(ch)) { const h = 42 * a + j(8); d += `C${f(x + 6)} ${f(y - 12)} ${f(x + 14)} ${f(y - h)} ${f(x + 8)} ${f(y - h)}C${f(x + 2)} ${f(y - h)} ${f(x + 2)} ${f(y)} ${f(x + w)} ${f(y - 2)}`; x += w; }
      else if ('gjpqyz'.includes(ch)) { const g = 26 * a + j(6); d += `C${f(x + 4)} ${f(y - xh)} ${f(x + 10)} ${f(y - xh)} ${f(x + 9)} ${f(y - 2)}C${f(x + 8)} ${f(y + g)} ${f(x - 4)} ${f(y + g)} ${f(x)} ${f(y + 10)}C${f(x + 4)} ${f(y + 2)} ${f(x + 10)} ${f(y)} ${f(x + w + 2)} ${f(y - 5)}`; x += w + 2; }
      else if ('aceosu'.includes(ch)) { d += `C${f(x + 5)} ${f(y - xh * .6)} ${f(x + 12)} ${f(y - xh)} ${f(x + 6)} ${f(y - xh)}C${f(x)} ${f(y - xh)} ${f(x + 1)} ${f(y + 1)} ${f(x + w)} ${f(y - 3)}`; x += w; }
      else { d += `C${f(x + 2)} ${f(y - xh)} ${f(x + 6)} ${f(y - xh - 2)} ${f(x + 6)} ${f(y - 1)}C${f(x + 7)} ${f(y - xh * .8)} ${f(x + 11)} ${f(y - xh)} ${f(x + w + 1)} ${f(y - 2)}`; x += w + 1; }
    });
    return [d, x];
  };
  const out = [];
  let x = 14, d = capital(first[0], x), r;
  if (last) { out.push(d); x += 46; d = capital(last[0], x); r = run(last.slice(1), x + 38); }
  else r = run(first.slice(1), x + 38);
  x = r[1];
  out.push(`${d}${r[0]}C${f(x + 14)} ${f(Y - 14)} ${f(x + 26)} ${f(Y - 12)} ${f(x + 34)} ${f(Y - 17)}`);
  out.push(`M${f(x + 20)} ${f(Y + 12)}C${f(x - 40)} ${f(Y + 9)} ${f(60)} ${f(Y + 17)} ${f(34)} ${f(Y + 21)}C${f(70)} ${f(Y + 18)} ${f(x * .7)} ${f(Y + 16)} ${f(x + 2)} ${f(Y + 22)}`);
  return { paths: out, width: x + 44 };
}

// ---------- the player, seen from behind, facing the crowd ----------
function signingFigure(club, name, no) {
  const k = crestOf(club.name), gk = no === 1, body = gk ? '#2f6f4f' : k.c1, trim = gk ? '#1d4633' : k.c2;
  const plain = gk || k.pat === 'plain', ink = plain && bright(body) > .6 ? '#111' : '#fff', edge = ink === '#fff' ? '#111' : '#fff';
  const last = name.trim().split(/\s+/).pop().toUpperCase().slice(0, 12);
  const shorts = bright(body) > .75 ? (bright(trim) > .75 ? '#1c1c1c' : trim) : bright(trim) > .75 ? trim : shade(body, -.35);
  const torso = 'M35 5C41 12 59 12 65 5L80 12C87 17 86 32 82 46C80 58 79.500 74 81 101C62 106 38 106 19 101C20.500 74 20 58 18 46C14 32 13 17 20 12Z';
  const arm = side => `<g id="sgArm${side}"><path d="M-7.500 0C-8 14 -6.500 30 -5.500 42H5.500C7 30 8 14 7.500 0Z" fill="url(#sgSkin)"/>
      <g id="sgFore${side}"><path d="M-5.600 -2C-7 8 -5 24 -3.700 36H3.700C5.200 24 7 8 5.600 -2Z" fill="url(#sgSkin)"/>
        <path d="M-4 34C-6 39 -5.500 46 -3.500 50C-2.800 52 -1.800 51 -1.600 49L-1.300 52.500C-.8 54 .6 54 .9 52.500L1.300 49.500L2.200 51.500C3 52.500 4 52 4 50.500C5 45 5 39 4 34Z" fill="url(#sgSkin)"/><path d="M${side === 'L' ? '4 38C7 40 7.500 44 6 47L4 45' : '-4 38C-7 40 -7.500 44 -6 47L-4 45'}Z" fill="url(#sgSkin)"/></g>
      <path d="M-10 -5C-12 8 -11 20 -9.500 28C-4 30.500 4 30.500 9.500 28C11 20 12 8 10 -5C6 -11 -6 -11 -10 -5Z" fill="${plain ? (gk ? body : trim) : trim}"/><path d="M-9.700 25.500C-4 28 4 28 9.700 25.500L9.500 28.500C4 31 -4 31 -9.500 28.500Z" fill="${body === trim ? edge : body}"/>
      <path d="M-10 -5C-12 8 -11 20 -9.500 28C-4 30.500 4 30.500 9.500 28C11 20 12 8 10 -5C6 -11 -6 -11 -10 -5Z" fill="url(#sgVol)"/></g>`;
  const leg = side => `<g id="sgLeg${side}"><path d="M-14 0C-15 18 -13 40 -10 54H9.500C12.500 40 14 18 13 0Z" fill="url(#sgSkin)"/><path d="M-7 47C-3 50 3 50 7 47" stroke="#000" stroke-opacity=".22" fill="none" stroke-width="1.200"/>
      <g id="sgShin${side}"><path d="M-10 -3C-12.500 10 -11 24 -7 40L-6 62H6L7 40C11 24 12 10 9.500 -3Z" fill="url(#sgSkin)"/>
        <path d="M-10.600 9C-11 20 -9.500 30 -7 42L-6.200 64H6.200L7 42C9.500 30 11 20 10.400 9C4 11.500 -4 11.500 -10.600 9Z" fill="${body}"/><path d="M-10.800 11C-4 13.500 4 13.500 10.600 11L10.700 15.500C4 18 -4 18 -11 15.500Z" fill="${trim}"/>
        <path d="M-10.600 9C-11 20 -9.500 30 -7 42L-6.200 64H6.200L7 42C9.500 30 11 20 10.400 9C4 11.500 -4 11.500 -10.600 9Z" fill="url(#sgVol)"/>
        <path d="M-7 60C-8.500 66 -9 72 -8 75H8C9 72 8.500 66 7 60C3 62.500 -3 62.500 -7 60Z" fill="#161616"/><path d="M-3 63L-2 73M3 63L2 73" stroke="#fff" stroke-opacity=".75" stroke-width="1.100"/><path d="M-7 75V77.500H-4V75ZM4 75V77.500H7V75Z" fill="#ddd"/></g></g>`;
  return `<svg id="sgFigure" viewBox="-60 -90 220 380" aria-hidden="true"><defs>
      <linearGradient id="sgSkin" x1="0" x2="1"><stop offset="0" stop-color="#8d5f41"/><stop offset=".35" stop-color="#c78f68"/><stop offset=".65" stop-color="#bd855f"/><stop offset="1" stop-color="#7d5238"/></linearGradient>
      <linearGradient id="sgVol" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".42"/><stop offset=".25" stop-color="#000" stop-opacity=".04"/><stop offset=".5" stop-color="#fff" stop-opacity=".1"/><stop offset=".78" stop-color="#000" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
      <radialGradient id="sgHair" cx=".45" cy=".3" r=".8"><stop offset="0" stop-color="#4a372b"/><stop offset="1" stop-color="#1a120d"/></radialGradient>
      <clipPath id="sgTorso"><path d="${torso}"/></clipPath></defs>
    <ellipse id="sgShadow" cx="50" cy="277" rx="46" ry="6.500" fill="#000" opacity=".45"/>
    <g id="sgBody">
      <g transform="translate(36 146)">${leg('L')}</g><g transform="translate(64 146)">${leg('R')}</g>
      <path d="M19 96C17 112 15 134 14 160C24 165 38 165 47 161L50 128L53 161C62 165 76 165 86 160C85 134 83 112 81 96Z" fill="${shorts}"/><path d="M19 96C17 112 15 134 14 160C24 165 38 165 47 161L50 128L53 161C62 165 76 165 86 160C85 134 83 112 81 96Z" fill="url(#sgVol)"/><path d="M50 108V130M22 112C28 118 34 120 40 118M78 112C72 118 66 120 60 118" stroke="#000" stroke-opacity=".25" fill="none"/>
      <g transform="translate(20 20)">${arm('L')}</g><g transform="translate(80 20)">${arm('R')}</g>
      <path d="M41 -10H59L61 8C55 13 45 13 39 8Z" fill="url(#sgSkin)"/>
      <g clip-path="url(#sgTorso)"><path d="M0 0H100V110H0Z" fill="${body}"/>${plain ? '' : `<g transform="translate(17 4) scale(1.375 1.850)">${PATTERNS[k.pat](trim)}</g>`}
        <path d="M33 4C41 13 59 13 67 4L70 7C61 18 39 18 30 7Z" fill="${edge === '#111' ? k.light : k.dark}"/>
        <path d="M0 0H100V110H0Z" fill="url(#sgVol)"/><path d="M24 34C30 52 28 74 24 96M76 34C70 52 72 74 76 96M36 88C44 94 56 94 64 88" stroke="#000" stroke-opacity=".14" stroke-width="2.500" fill="none"/></g>
      <g fill="${ink}" stroke="${edge}" stroke-width="2.200" paint-order="stroke" stroke-linejoin="round" text-anchor="middle" font-weight="800"><text x="50" y="33" font-size="10.500" ${last.length > 6 ? 'textLength="46" lengthAdjust="spacingAndGlyphs"' : ''}>${esc(last)}</text><text x="50" y="76" font-size="42">${no}</text></g>
      <g id="sgHead"><path d="M31.500 -27C28.500 -28 28 -21 31 -17ZM68.500 -27C71.500 -28 72 -21 69 -17Z" fill="#a8714e"/><path d="M33 -24C33 -8 39 1 50 1C61 1 67 -8 67 -24Z" fill="url(#sgSkin)"/>
        <path d="M32.500 -26C30 -46 39 -55.500 50 -55.500C61 -55.500 70 -46 67.500 -26C66.500 -20 63 -15.500 58 -14.500C53 -13 47 -13 42 -14.500C37 -15.500 33.500 -20 32.500 -26Z" fill="url(#sgHair)"/><path d="M34 -21C36 -10 42 -5.500 50 -5.500C58 -5.500 64 -10 66 -21C62 -14 56 -13 50 -13C44 -13 38 -14 34 -21Z" fill="#2a1d15" opacity=".2"/><path d="M42 -2C46 1 54 1 58 -2" stroke="#000" stroke-opacity=".2" fill="none"/><path d="M50 -44C44 -46 40 -40 41 -33M50 -44C56 -47 62 -40 60 -31M50 -44C48 -36 50 -26 47 -17M50 -44C54 -36 54 -26 55 -17M37 -47C34 -38 35 -28 38 -20M63 -47C66 -38 65 -28 62 -20" stroke="#6b5140" stroke-opacity=".35" stroke-width="1.100" fill="none"/></g>
    </g></svg>`;
}

const PEN = `<svg id="sgPen" viewBox="0 0 60 260" aria-hidden="true"><defs><linearGradient id="sgPenA" x1="0" x2="1"><stop offset="0" stop-color="#0a0a0a"/><stop offset=".3" stop-color="#5a5a5a"/><stop offset=".45" stop-color="#1c1c1c"/><stop offset="1" stop-color="#050505"/></linearGradient><linearGradient id="sgPenB" x1="0" x2="1"><stop offset="0" stop-color="#7d5c14"/><stop offset=".35" stop-color="#fff0b0"/><stop offset=".6" stop-color="#d3a63a"/><stop offset="1" stop-color="#6d4e0e"/></linearGradient></defs>
  <path d="M30 260L23 226H37Z" fill="url(#sgPenB)"/><path d="M30 258V238" stroke="#3a2a06" stroke-width="1.200"/><circle cx="30" cy="237" r="1.700" fill="#3a2a06"/><path d="M22 228C20 210 18 196 18 176H42C42 196 40 210 38 228Z" fill="url(#sgPenA)"/><path d="M17.500 170H42.500V178H17.500Z" fill="url(#sgPenB)"/><path d="M17 170V24C17 8 23 2 30 2C37 2 43 8 43 24V170Z" fill="url(#sgPenA)"/><path d="M17 100H43V106H17Z" fill="url(#sgPenB)"/><path d="M40 28H46V92C46 97 41 97 41 92Z" fill="url(#sgPenB)"/></svg>`;

function showSigning(s) {
  const box = $('#signing');
  if (!box || !box.appendChild || typeof requestAnimationFrame === 'undefined') return;
  cancelAnimationFrame(SIGN.raf);
  const move = s.kind !== 'renewal' && s.kind !== 'pro', club = s.club, k = crestOf(club.name), no = SHIRT_NO[P.pos], until = P.year + (s.years || 1);
  const euro = v => `€${Math.round(v).toLocaleString()}`;
  const title = { loan: 'Loan agreement', college: 'Scholarship agreement', academy: 'Academy scholarship', pro: 'First professional contract' }[s.kind] || 'Player contract';
  const terms = [['Player', esc(P.name)], ['Club', esc(club.name)]].concat(
    s.kind === 'academy' ? [['Role', 'Academy scholar'], ['Term', 'Until the age of 18']]
    : s.kind === 'college' ? [['Term', `${s.years || 4} years`], ['Wage', 'None (amateur)']]
    : s.kind === 'loan' ? [['Term', `One season, until summer ${P.year + 1}`], ['Parent club', esc(s.from ? s.from.name : '')], ['Weekly wage', `${euro(wage())}, unchanged`]]
    : [['Term', `${s.years} years, until summer ${until}`], ['Weekly wage', `${euro(s.wage)}, fixed for the full term`]]
      .concat(s.bonus ? [['Signing bonus', cash(s.bonus)]] : [], s.clause ? [['Release clause', cash(s.clause)]] : []));
  const head = { renewal: `${esc(club.name)} until ${until}`, pro: 'You are a professional', loan: `On loan at ${esc(club.name)}`, academy: `Welcome to the ${esc(club.name)} academy` }[s.kind] || `Welcome to ${esc(club.name)}`;
  const sub = s.kind === 'loan' ? `Back at ${esc(s.from ? s.from.name : '')} next summer` : s.kind === 'academy' || s.kind === 'college' ? (s.from && s.kind === 'academy' ? `Leaving the ${esc(s.from.name)} academy` : esc(club.league))
    : `${euro(s.wage)} a week${s.kind === 'transfer' ? (s.fee ? `, ${money(s.fee)} fee${s.from ? ` from ${esc(s.from.name)}` : ''}` : ', free transfer') : `, fixed until summer ${until}`}`;
  const sig = signaturePaths(P.name), crowd = stand(club, true);
  box.className = move ? 'move' : 'stay';
  box.style.cssText = kitVars(club);
  box.innerHTML = `
    <div class="sg-scene"><div class="sg-world">
      <div class="sg-roof"><i></i><i></i><i></i><i></i></div>
      <div class="sg-tier t2"><div style="background-image:${crowd}"></div><div style="background-image:${crowd}"></div></div>
      <div class="sg-fascia"></div>
      <div class="sg-tier t1"><div style="background-image:${crowd}"></div><div style="background-image:${crowd}"></div></div>
      <div class="sg-boards"><span>${Array.from({ length: 12 }, () => `<b>${esc(club.name)}</b>${crest(club.name)}`).join('')}</span></div>
      <div class="sg-grass"></div></div>
      <div class="sg-fig">${move ? signingFigure(club, P.name, no) : ''}</div>
      <canvas class="sg-fx"></canvas><div class="sg-vig"></div></div>
    <div class="sg-desk"><div class="sg-paper">
      <div class="sg-letter">${crest(club.name)}<div><b>${esc(club.name)}</b><span>${title}</span></div></div>
      <dl>${terms.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
      <p>Both parties agree to the terms set out above, which take effect on signature and hold for the full term.</p>
      <div class="sg-sign"><svg viewBox="0 0 ${Math.max(230, sig.width).toFixed(0)} 104" preserveAspectRatio="xMinYMax meet"><g transform="skewX(-9) translate(14 0)">${sig.paths.map(d => `<path d="${d}"/>`).join('')}</g></svg><span>${esc(P.name)}, player</span></div>
      <div class="sg-seal">${crest(club.name)}</div>${PEN}</div></div>
    <div class="sg-caption"><h2>${head}</h2><p>${sub}</p><button class="primary" id="sgGo">${P.cur ? 'Start the season' : 'Continue'}</button></div>
    <button class="ghost sg-skip" id="sgSkip">Skip</button>`;
  box.hidden = false;
  document.documentElement.style.overflow = 'hidden';

  const q = sel => box.querySelector(sel), paper = q('.sg-paper'), svg = q('.sg-sign svg'), pen = q('#sgPen'), seal = q('.sg-seal'), scene = q('.sg-scene'), world = q('.sg-world'), desk = q('.sg-desk'), cap = q('.sg-caption'), fig = q('.sg-fig');
  const strokes = [...svg.querySelectorAll('path')].map(el => { const len = el.getTotalLength(); el.style.strokeDasharray = `${len} ${len + 9}`; return { el, len }; });
  const total = strokes.reduce((a, b) => a + b.len, 0), penSpan = 1.9;
  let at = 1.25;
  strokes.forEach(st => { st.a = at; st.b = at + Math.max(.22, st.len / total * penSpan); at = st.b + .13; });
  const signed = at, T = { seal: signed + .35, out: signed + 1.35 }, walk = [T.out + .15, T.out + 2.3], cheer = T.out + 2.35;
  SIGN.end = move ? cheer + .9 : signed + 1.1;
  const tiers = [...box.querySelectorAll('.sg-tier > div')], ids = {};
  if (move) ['Body', 'Head', 'Shadow', 'ArmL', 'ArmR', 'ForeL', 'ForeR', 'LegL', 'LegR', 'ShinL', 'ShinR'].forEach(n => { ids[n] = q('#sg' + n); });

  // confetti and camera flashes, seeded so each moment always looks the same
  const cv = q('.sg-fx'), cx = cv.getContext('2d');
  const rand = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const flakes = Array.from({ length: 300 }, (_, i) => ({ x: rand(i), d: rand(i + 500) * 2.2, v: .16 + rand(i + 900) * .13, s: 6 + rand(i + 1300) * 7, w: 2 + rand(i + 1700) * 5, p: rand(i + 2100) * 6.28, c: [k.c1, k.c2, '#ffffff'][i % 3] }));
  const flashes = Array.from({ length: 46 }, (_, i) => ({ x: rand(i + 3000), y: .13 + rand(i + 3300) * .42, at: walk[0] + .5 + rand(i + 3600) * 6 }));

  function draw(t) {
    // ---- the paper ----
    const inn = easeOut(t, 0, .75), out = move ? ease(t, T.out, T.out + .6) : 0, hit = t > T.seal ? Math.exp(-(t - T.seal) * 11) * Math.sin((t - T.seal) * 55) : 0;
    paper.style.transform = `translateY(${(1 - inn) * 115 - out * 125}vh) rotate(${(-1.6 + (1 - inn) * 7 - out * 5 + hit * .5).toFixed(3)}deg) scale(${(1 + ease(t, .7, 1.6) * .035).toFixed(4)})`;
    desk.style.opacity = 1 - ease(t, T.out + .15, T.out + .75) * (move ? 1 : 0);
    desk.style.visibility = move && t > T.out + .8 ? 'hidden' : 'visible';
    // ---- pen and ink ----
    let tip = null;
    strokes.forEach(st => {
      const x = Math.min(1, Math.max(0, (t - st.a) / (st.b - st.a))), p = x + Math.sin(x * Math.PI * 2) * -.045;
      st.el.style.strokeDashoffset = st.len * (1 - p); st.el.style.visibility = t >= st.a ? 'visible' : 'hidden';
      if (t < st.b + .13 && !tip) tip = { st, l: st.len * (t < st.a ? 0 : p), up: t < st.a ? 1 : t > st.b ? (t - st.b) / .13 : 0 };
    });
    if (!tip) tip = { st: strokes[strokes.length - 1], l: strokes[strokes.length - 1].len, up: 1 };
    const pt = tip.st.el.getPointAtLength(tip.l), m = tip.st.el.getScreenCTM(), base = paper.getBoundingClientRect();
    if (m && paper.offsetWidth) {
      // the tip in the paper's own coordinates, which the paper's tilt then carries along
      const sr = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal, sc = Math.min(svg.clientWidth / vb.width, svg.clientHeight / vb.height);
      const x = svg.parentNode.offsetLeft + (pt.x + 14 + pt.y * Math.tan(-9 * Math.PI / 180)) * sc, y = svg.parentNode.offsetTop + svg.clientHeight - (vb.height - pt.y) * sc;
      const come = easeOut(t, .7, 1.2), go = ease(t, signed, signed + .45), lift = tip.up * 5 + (1 - come) * 200 + go * 220;
      pen.style.transform = `translate(${(x - 30 + (1 - come) * 190 + go * 210).toFixed(2)}px,${(y - 260 - lift).toFixed(2)}px) rotate(${(37 + Math.sin(t * 9) * 1.3 + Math.sin(t * 23) * .5).toFixed(2)}deg)`;
      pen.style.opacity = Math.min(come * 1.6, 1) * (1 - go);
      pen.style.filter = `drop-shadow(${(-10 - lift * .12).toFixed(1)}px ${(9 + lift * .14).toFixed(1)}px ${(5 + lift * .08).toFixed(1)}px rgba(0,0,0,.42))`;
    }
    // ---- the club seal ----
    const sl = Math.min(1, Math.max(0, (t - T.seal + .16) / .16));
    seal.style.opacity = sl; seal.style.transform = `rotate(-11deg) scale(${(1 + (1 - sl * sl) * 1.5).toFixed(3)})`;
    // ---- walking out ----
    scene.style.visibility = move && t > T.out ? 'visible' : 'hidden';
    if (move && t > T.out) {
      const w = ease(t, walk[0], walk[1]), stop = ease(t, walk[1] - .45, walk[1]), up = easeOut(t, cheer, cheer + .55), ph = (t - walk[0]) * 7.4, go = 1 - stop;
      world.style.transform = `scale(${(1 + w * .16).toFixed(4)})`;
      const h = 1.22 - w * .22;
      fig.style.transform = `translateX(-50%) translateY(${((1 - ease(t, walk[0], walk[1])) * 9).toFixed(2)}%) scale(${h.toFixed(4)})`;
      const st = Math.sin(ph) * go, bob = Math.abs(Math.cos(ph)) * 3.2 * go;
      const jump = up * Math.max(0, Math.sin((t - cheer - .1) * 5.2)) * Math.exp(-(t - cheer) * .55) * 13;
      ids.Body.setAttribute('transform', `translate(${(st * 1.7).toFixed(2)} ${(-bob - jump).toFixed(2)}) rotate(${(st * 1.1).toFixed(2)} 50 100)`);
      ids.Head.setAttribute('transform', `rotate(${(-st * 1.4 + up * Math.sin((t - cheer) * 1.7) * 7).toFixed(2)} 50 0)`);
      ids.Shadow.setAttribute('rx', (46 - jump * 1.1).toFixed(1)); ids.Shadow.setAttribute('opacity', (.45 - jump * .012).toFixed(3));
      // legs: seen from behind, the trailing foot lifts and the shin shortens
      const leg = (n, v, out2) => {
        const lift = Math.max(0, v), plant = v <= 0 ? bob / 124 : 0;   // the standing foot stays on the grass while the body rises over it
        ids['Leg' + n].setAttribute('transform', `rotate(${(out2 * (2 + up * 3)).toFixed(2)}) scale(1 ${(1 + plant - lift * .03).toFixed(4)})`);
        ids['Shin' + n].setAttribute('transform', `translate(0 53) rotate(${(-out2 * 2.500).toFixed(2)}) scale(1 ${(1 - lift * .34).toFixed(3)})`);
      };
      leg('L', st, 1); leg('R', -st, -1);
      // arms: a natural swing, then both raised to the crowd
      const wave = up * Math.sin((t - cheer) * 6.500) * 6;
      ids.ArmL.setAttribute('transform', `rotate(${(8 + st * 5 + up * 134 + wave).toFixed(2)}) scale(1 ${(1 - Math.abs(st) * .05).toFixed(3)})`);
      ids.ArmR.setAttribute('transform', `rotate(${(-8 + st * 5 - up * 134 + wave).toFixed(2)}) scale(1 ${(1 - Math.abs(st) * .05).toFixed(3)})`);
      ids.ForeL.setAttribute('transform', `translate(0 41) rotate(${(-7 + up * 32 + wave * 1.4).toFixed(2)}) scale(1 ${(1 - Math.max(0, st) * .16).toFixed(3)})`);
      ids.ForeR.setAttribute('transform', `translate(0 41) rotate(${(7 - up * 32 + wave * 1.4).toFixed(2)}) scale(1 ${(1 - Math.max(0, -st) * .16).toFixed(3)})`);
      // the crowd rises as you stop and salute them
      const buzz = 1.5 + up * 6;
      tiers.forEach((el, i) => { el.style.transform = `translateY(${(-Math.abs(Math.sin(t * (4.2 + (i % 2) * .9) + i * 1.3)) * buzz).toFixed(2)}px)`; });
      q('.sg-boards span').style.transform = `translateX(${(-(t - T.out) * 46).toFixed(1)}px)`;
      // confetti and flashes
      const W = scene.clientWidth, H = scene.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
      if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
      cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
      flashes.forEach(fl => {
        const age = ((t - fl.at) % 6 + 6) % 6; if (t < fl.at || age > .22) return;
        const a = 1 - age / .22, r = 26 * a + 8, g = cx.createRadialGradient(fl.x * W, fl.y * H, 0, fl.x * W, fl.y * H, r);
        g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(.18, `rgba(235,243,255,${a * .75})`); g.addColorStop(1, 'rgba(220,235,255,0)');
        cx.fillStyle = g; cx.fillRect(fl.x * W - r, fl.y * H - r, r * 2, r * 2);
      });
      flakes.forEach(fl => {
        const a = t - cheer - .05 - fl.d; if (a < 0) return;
        const y = ((a * fl.v) % 1.12) - .06, x = fl.x + Math.sin(a * 1.6 + fl.p) * .02 + a * .004, turn = Math.cos(a * fl.w + fl.p);
        cx.save(); cx.translate(((x % 1) + 1) % 1 * W, y * H); cx.rotate(fl.p + a * fl.w * .35); cx.scale(1, turn);
        cx.fillStyle = turn > 0 ? fl.c : shade(fl.c, -.3); cx.fillRect(-fl.s / 2, -fl.s * .32, fl.s, fl.s * .64); cx.restore();
      });
    }
    // ---- words ----
    const c = easeOut(t, SIGN.end - .5, SIGN.end);
    cap.style.opacity = c; cap.style.transform = `translateY(${((1 - c) * 16).toFixed(1)}px)`; cap.style.pointerEvents = c > .5 ? 'auto' : 'none';
    q('#sgSkip').hidden = t >= SIGN.end - .4;
  }
  const close = () => { cancelAnimationFrame(SIGN.raf); document.removeEventListener('keydown', keys); box.hidden = true; box.innerHTML = ''; document.documentElement.style.overflow = ''; };
  const keys = e => { if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); if (SIGN.t < SIGN.end) start = performance.now() - SIGN.end * 1000; else close(); } };
  document.addEventListener('keydown', keys);
  q('#sgGo').onclick = close;
  q('#sgSkip').onclick = () => { start = performance.now() - SIGN.end * 1000; };
  let start = performance.now();
  SIGN.seek = t => { cancelAnimationFrame(SIGN.raf); SIGN.t = t; draw(t); };
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return SIGN.seek(SIGN.end);
  const tick = now => { SIGN.t = (now - start) / 1000; draw(SIGN.t); if (move || SIGN.t < SIGN.end + .1) SIGN.raf = requestAnimationFrame(tick); };
  draw(0); SIGN.raf = requestAnimationFrame(tick);
}
