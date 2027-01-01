// European competitions and international football: fields, groups, brackets and everything that shows them.
// Loaded before app.js, so nothing here runs until the career page asks for it.

// ---------- shared helpers ----------
const ROUND_KEYS = ['po', 'r32', 'r16', 'qf', 'sf', 'f'];
const ROUND_NAME = { po: 'Knockout play-off', r32: 'Round of 32', r16: 'Round of 16', qf: 'Quarter-final', sf: 'Semi-final', f: 'Final' };
const ROUND_SHORT = { po: 'Play-off', r32: 'R32', r16: 'R16', qf: 'Quarters', sf: 'Semis', f: 'Final' };
const blankRow = () => ({ p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 });
const aggregate = t => t.s.reduce((x, [a, b]) => [x[0] + a, x[1] + b], [0, 0]);
const themeOf = comp => comp === 'Champions League' ? 'ucl' : comp === 'Europa League' ? 'uel' : comp === 'Conference League' ? 'uecl'
  : comp === 'World Cup' ? 'wc' : Object.values(CONFED_CUP).includes(comp) ? 'cont' : /^Nations League/.test(comp || '') ? 'nl' : '';

// national sides flatten out at the top: the gulf to a minnow is huge, but nobody averages fifteen a game
const natGulf = d => 1.6 * Math.tanh(d / 1.6);
// cup ties between clubs of different levels are lopsided, but rarely a rout
const cupGulf = d => 1.1 * Math.tanh(d / 1.1);
function simScore(sa, sb, adv, nations) {
  let d = (sa - sb) / 10 + adv;
  d = nations ? natGulf(d) : cupGulf(d);
  return [poisson(1.32 * Math.exp(d * .85) + .15), poisson(1.32 * Math.exp(-d * .85))];
}
function shootout() {
  const w = Math.random() < .5, lo = ri(2, 4), hi = lo + (lo >= 4 ? 1 : ri(1, 2));
  return w ? [hi, lo] : [lo, hi];
}
function settleTie(t) {
  const [a, b] = aggregate(t);
  if (a === b) t.pens = t.pens || shootout();
  t.w = a > b || (a === b && t.pens[0] > t.pens[1]) ? t.a : t.b;
}
// winners move into the next round; a play-off winner meets the seeded side waiting for it
function feedNext(bk, k) {
  const keys = ROUND_KEYS.filter(x => bk[x]), nk = keys[keys.indexOf(k) + 1];
  if (!nk) return;
  bk[k].forEach((t, i) => { if (k === 'po') bk[nk][i].b = t.w; else bk[nk][i >> 1][i % 2 ? 'b' : 'a'] = t.w; });
}
const emptyTies = n => Array.from({ length: n }, () => ({ a: null, b: null, s: [], w: null }));
const myTie = (bk, k, me) => bk && bk[k] ? bk[k].find(t => t.a === me || t.b === me) : null;

// ---------- Europe: who qualifies ----------
const EURO = {
  ucl: { name: 'Champions League', games: 8 },
  uel: { name: 'Europa League', games: 8 },
  uecl: { name: 'Conference League', games: 6 },
};
const euroLeague = l => (LEAGUES[l] || {}).region === 'UEFA' && tierOf(l) === 1 && !SECOND_TIER.includes(l);
let euroSlotMemo = null;
// places per league, always adding up to 36 clubs in each competition
function euroSlots() {
  if (euroSlotMemo) return euroSlotMemo;
  const fixed = { 'Premier League': [5, 2, 1], 'La Liga': [5, 2, 1], 'Serie A': [4, 2, 1], 'Bundesliga': [4, 2, 1], 'Ligue 1': [4, 2, 1], 'Primeira Liga': [2, 1, 1], 'Eredivisie': [2, 1, 1] };
  const leagues = Object.keys(LEAGUES).filter(euroLeague).sort((a, b) => LEAGUE_RANK.indexOf(a) - LEAGUE_RANK.indexOf(b));
  const out = {};
  let extra = 0;
  leagues.forEach(l => { out[l] = fixed[l] ? fixed[l].slice() : extra++ < 10 ? [1, 1, 1] : [0, 1, 1]; });
  [0, 1, 2].forEach(c => {
    let total = leagues.reduce((s, l) => s + out[l][c], 0);
    for (let i = 0; total < 36; i++) { const l = leagues[i % leagues.length]; out[l][c]++; total++; }
    for (let i = leagues.length - 1; total > 36; i--) { const l = leagues[(i + leagues.length * 9) % leagues.length]; if (out[l][c]) { out[l][c]--; total--; } }
  });
  return euroSlotMemo = out;
}
// Where a league finish puts a club next year. Only European top flights send anyone.
function europeanSpot(league, rank) {
  if (!euroLeague(league)) return null;
  const [a, b, c] = euroSlots()[league];
  return rank <= a ? EURO.ucl.name : rank <= a + b ? EURO.uel.name : rank <= a + b + c ? EURO.uecl.name : null;
}
// Places belong to clubs, not to you: move to a club that missed out and you miss out too
function setQualifiers(league, table, cupWinner) {
  P.orders = {};
  const field = { ucl: [], uel: [], uecl: [] };
  Object.keys(euroSlots()).forEach(l => {
    const order = l === league && table ? table.map(r => r.name)
      : CLUBS.filter(c => c.league === l).map(c => [c.str + rnd(-4, 4), c.name]).sort((x, y) => y[0] - x[0]).map(x => x[1]);
    P.orders[l] = order;
    order.forEach((n, i) => { const s = europeanSpot(l, i + 1), k = s && Object.keys(EURO).find(x => EURO[x].name === s); if (k) field[k].push(n); });
  });
  // leagues with fewer clubs than places leave gaps, so the best of the rest come in
  const taken = new Set(Object.values(field).flat());
  const spare = CLUBS.filter(c => euroLeague(c.league) && !taken.has(c.name)).sort((a, b) => b.str - a.str);
  Object.values(field).forEach(f => { while (f.length < 36 && spare.length) f.push(spare.shift().name); });
  // a domestic cup is worth a Europa League place
  const cw = cupWinner && clubByName(cupWinner);
  if (cw && euroLeague(cw.league) && !field.ucl.includes(cupWinner) && !field.uel.includes(cupWinner)) {
    const low = field.uel.slice().sort((a, b) => clubByName(a).str - clubByName(b).str)[0];
    field.uel[field.uel.indexOf(low)] = cupWinner;
    const j = field.uecl.indexOf(cupWinner);
    if (j >= 0) field.uecl[j] = low;
  }
  P.euroField = field;
}
const euroKeyOf = name => P.euroField ? Object.keys(EURO).find(k => P.euroField[k].includes(name)) || null : null;
const euroCompOf = name => { const k = euroKeyOf(name); return k ? EURO[k].name : null; };

// ---------- Europe: the season ----------
function drawComp(key) {
  const teams = P.euroField[key].map(n => ({ name: n, str: clubByName(n).str })), lg = Object.fromEntries(teams.map(t => [t.name, clubByName(t.name).league]));
  const games = EURO[key].games;
  let best = null, low = 1e9;
  for (let i = 0; i < 40 && low > 2; i++) {                 // keep clubs from the same country apart where we can
    const rounds = roundRobin(teams.map(t => t.name)).slice(0, games);
    const clash = rounds.flat().filter(([a, b]) => lg[a] === lg[b]).length;
    if (clash < low) { low = clash; best = rounds; }
  }
  const homes = {};
  const md = best.map(r => r.map(([a, b]) => {
    const swap = (homes[a] || 0) > (homes[b] || 0) || ((homes[a] || 0) === (homes[b] || 0) && Math.random() < .5);
    const [h, w] = swap ? [b, a] : [a, b];
    homes[h] = (homes[h] || 0) + 1;
    return [h, w];
  }));
  return { key, comp: EURO[key].name, games, teams, md, idx: 0, T: Object.fromEntries(teams.map(t => [t.name, blankRow()])),
    results: [], rounds: [], bk: null, pts: 0, phasePos: null, done: false, won: false, exit: null };
}
const strIn = (E, n) => (E.teams.find(t => t.name === n) || { str: 70 }).str;

function europeCalendar(add) {
  [2, 5, 8, 11, 14, 17, 19, 21].forEach((after, i) => add(after, { t: 'E', k: 'md', i }));
  [['po', 23, 24], ['r16', 26, 27], ['qf', 30, 31], ['sf', 33, 34]].forEach(([k, x, y]) => { add(x, { t: 'E', k, leg: 0 }); add(y, { t: 'E', k, leg: 1 }); });
  add(37, { t: 'E', k: 'f', leg: 0 });
}
// your next European match at this point of the calendar, if you have one
function euroFixture(S, e) {
  const E = S.euro, me = P.club.name;
  if (!E) return null;
  if (e.k === 'md') {
    if (e.i >= E.games) return null;
    const m = E.md[e.i].find(x => x.includes(me));
    return m && { opp: m[0] === me ? m[1] : m[0], home: m[0] === me, what: `${E.comp}, matchday ${e.i + 1} of ${E.games}`, theme: E.key };
  }
  const t = myTie(E.bk, e.k, me);
  if (!t || !t.a || !t.b || t.w) return null;
  const opp = t.a === me ? t.b : t.a;
  if (e.k === 'f') return { opp, home: Math.random() < .5, neutral: true, what: `${E.comp} final`, theme: E.key };
  const home = (t.a === me) === (e.leg === 1);               // the seeded side is at home second
  const [x, y] = aggregate(t), mine = t.a === me ? [x, y] : [y, x];
  return { opp, home, theme: E.key, what: `${E.comp}, ${ROUND_NAME[e.k].toLowerCase()} ${e.leg ? `second leg, ${mine[0]}-${mine[1]} so far` : 'first leg'}` };
}
function stepEurope(E, e, res) {
  const me = P.club.name;
  if (e.k === 'md') {
    if (e.i >= E.games) return;
    E.md[e.i].forEach(([h, a]) => {
      const mine = res && (h === me || a === me);
      const [x, y] = mine ? (h === me ? [res.gf, res.ga] : [res.ga, res.gf]) : simScore(strIn(E, h), strIn(E, a), .12);
      recordResult(E.T, h, a, x, y);
      if (mine) E.results.push({ opp: h === me ? a : h, gf: res.gf, ga: res.ga, home: h === me });
    });
    E.idx = e.i + 1;
    if (E.T[me]) E.pts = E.T[me].pts;
    if (E.idx === E.games) finishPhase(E);
    return;
  }
  if (!E.bk) return;
  const last = e.k === 'f' || e.leg === 1;
  E.bk[e.k].forEach(t => {
    const mine = res && (t.a === me || t.b === me);
    const adv = e.k === 'f' ? 0 : e.leg ? .12 : -.12;
    t.s.push(mine ? (t.a === me ? [res.gf, res.ga] : [res.ga, res.gf]) : simScore(strIn(E, t.a), strIn(E, t.b), adv));
    if (last) settleTie(t);
  });
  if (!last) return;
  feedNext(E.bk, e.k);
  const t = myTie(E.bk, e.k, me);
  if (t) {
    const opp = t.a === me ? t.b : t.a, [x, y] = aggregate(t), ag = t.a === me ? `${x}-${y}` : `${y}-${x}`;
    const pens = t.pens ? ' on penalties' : '', through = t.w === me;
    E.rounds.push(`${through ? 'Beat' : 'Lost to'} ${opp} ${ag}${pens} in the ${ROUND_NAME[e.k].toLowerCase()}`);
    if (P.cur.last) P.cur.last.notes.push(e.k === 'f' ? (through ? `🏆 You've won the ${E.comp}${pens}!` : `🥈 Beaten in the ${E.comp} final${pens}.`)
      : through ? `🎟️ Through ${ag} on aggregate${pens}.` : `❌ Out of the ${E.comp}, ${ag} on aggregate${pens}.`);
    if (!through) { E.done = true; E.exit = ROUND_NAME[e.k].toLowerCase(); } else if (e.k === 'f') { E.done = true; E.won = true; }
  }
  if (e.k === 'f') E.champion = E.bk.f[0].w;
}
function finishPhase(E) {
  const st = sortTable(E.T), n = i => st[i - 1].name, me = P.club.name;
  E.phasePos = st.findIndex(r => r.name === me) + 1 || null;
  if (E.phasePos > 24) { E.done = true; E.exit = 'league phase'; }
  // top eight wait in the last sixteen, 9th to 24th play off to join them
  const pair = (x, y) => shuffle([x, y]);
  const [s1, s2] = [pair(1, 2), pair(3, 4)], [s3, s4] = [pair(5, 6), pair(7, 8)];
  const [u1, u2] = [pair(15, 16), pair(13, 14)], [u3, u4] = [pair(11, 12), pair(9, 10)];
  const [v1, v2] = [pair(17, 18), pair(19, 20)], [v3, v4] = [pair(21, 22), pair(23, 24)];
  const order = [0, 1].flatMap(h => [[s1[h], u1[h], v1[h]], [s4[h], u4[h], v4[h]], [s3[h], u3[h], v3[h]], [s2[h], u2[h], v2[h]]]);
  E.bk = { po: order.map(([, u, v]) => ({ a: n(u), b: n(v), s: [], w: null })), r16: order.map(([s]) => ({ a: n(s), b: null, s: [], w: null })),
    qf: emptyTies(4), sf: emptyTies(2), f: emptyTies(1) };
}
function playEurope(S, e) {
  const fx = euroFixture(S, e);
  if (S.euroBoot && fx) tickBoot(S.euroBoot, 1.7);
  const res = fx ? playerMatch(fx.opp, strIn(S.euro, fx.opp), fx.home, S.euro.comp, { neutral: fx.neutral, theme: fx.theme }) : null;
  Object.values(S.comps).forEach(E => stepEurope(E, e, E === S.euro ? res : null));
}

// ---------- national teams ----------
// home kits: [main, trim, pattern]
const NAT_KIT = {
  Argentina: ['#75aadb', '#ffffff', 'stripes'], Brazil: ['#ffdc02', '#009c3b'], France: ['#1f2f7a', '#e1000f'], England: ['#ffffff', '#1b2a5c'], Spain: ['#c60b1e', '#ffc400'],
  Germany: ['#ffffff', '#111111'], Italy: ['#1f6fd0', '#ffffff'], Portugal: ['#b5122b', '#046a38'], Netherlands: ['#ff6a13', '#1b2a5c'], Belgium: ['#d21034', '#111111'],
  Croatia: ['#e2231a', '#ffffff', 'quarters'], Uruguay: ['#62b5e5', '#111111'], Colombia: ['#fcd116', '#1b3a8c'], Mexico: ['#006847', '#ffffff'], USA: ['#ffffff', '#1b2a5c'], Canada: ['#d52b1e', '#ffffff'],
  Morocco: ['#c1272d', '#006233'], Senegal: ['#ffffff', '#00853f'], Nigeria: ['#00a859', '#ffffff'], 'Ivory Coast': ['#ff8200', '#ffffff'], Ghana: ['#ffffff', '#111111'], Cameroon: ['#007a5e', '#ce1126'],
  Egypt: ['#ce1126', '#111111'], Algeria: ['#ffffff', '#006233'], Tunisia: ['#e70013', '#ffffff'], Mali: ['#fcd116', '#14b53a'], 'South Africa': ['#ffb81c', '#007749'], 'DR Congo': ['#1f8fe0', '#f7d618'],
  Japan: ['#1b2f8f', '#ffffff'], 'South Korea': ['#e03a3e', '#111111'], Iran: ['#ffffff', '#da0000'], Australia: ['#ffcd00', '#00843d'], 'Saudi Arabia': ['#006c35', '#ffffff'], Qatar: ['#8a1538', '#ffffff'],
  Iraq: ['#007a3d', '#ffffff'], Uzbekistan: ['#1eb5e5', '#ffffff'], Jordan: ['#ffffff', '#ce1126'], China: ['#de2910', '#ffde00'], India: ['#1f6fd0', '#ff9933'],
  Switzerland: ['#d52b1e', '#ffffff'], Austria: ['#ed2939', '#ffffff'], Denmark: ['#c8102e', '#ffffff'], Sweden: ['#fecc02', '#006aa7'], Norway: ['#ba0c2f', '#1b2a5c'], Poland: ['#ffffff', '#dc143c'],
  Turkey: ['#e30a17', '#ffffff'], Ukraine: ['#ffd700', '#0057b7'], Scotland: ['#1b2a5c', '#ffffff'], Wales: ['#d30731', '#00b140'], 'Republic of Ireland': ['#169b62', '#ff883e'], 'Northern Ireland': ['#0b6e3c', '#ffffff'],
  Czechia: ['#d7141a', '#11457e'], Slovakia: ['#1b4f9c', '#ffffff'], Slovenia: ['#ffffff', '#1f9fd8'], Serbia: ['#c6363c', '#1b2a5c'], Hungary: ['#ce2939', '#477050'], Romania: ['#fcd116', '#ce1126'],
  Greece: ['#0d5eaf', '#ffffff', 'hoops'], Albania: ['#e41e20', '#111111'], Georgia: ['#ffffff', '#ff0000'], Iceland: ['#1b4f9c', '#dc1e35'], Finland: ['#ffffff', '#003580'], Russia: ['#b5122b', '#ffffff'],
  'Bosnia and Herzegovina': ['#1b3a8c', '#fecb00'], Kosovo: ['#244aa5', '#d0a650'], 'North Macedonia': ['#d20000', '#ffe600'], Montenegro: ['#c40308', '#d3ae3b'], Bulgaria: ['#ffffff', '#00966e'], Israel: ['#1f6fd0', '#ffffff'],
  Chile: ['#d52b1e', '#1b3a8c'], Peru: ['#ffffff', '#d91023', 'sash'], Ecuador: ['#ffdd00', '#034ea2'], Paraguay: ['#d52b1e', '#ffffff', 'stripes'], Venezuela: ['#7b1e3a', '#ffffff'], Bolivia: ['#007a33', '#ffffff'],
  'Costa Rica': ['#ce1126', '#1b2a5c'], Panama: ['#da121a', '#1b3a8c'], Jamaica: ['#fed100', '#009b3a'], Honduras: ['#ffffff', '#1f8fd0'], 'New Zealand': ['#ffffff', '#111111'], 'Cape Verde': ['#1b3a8c', '#cf2027'],
  'Burkina Faso': ['#009e49', '#ef2b2d'], Guinea: ['#ce1126', '#fcd116'], Zambia: ['#ef7d00', '#198a00'], Angola: ['#cc092f', '#111111'],
};
const NAT_CODE = { Netherlands: 'NED', Spain: 'ESP', Germany: 'GER', Switzerland: 'SUI', 'Ivory Coast': 'CIV', 'South Korea': 'KOR', 'North Korea': 'PRK', 'South Africa': 'RSA', 'Saudi Arabia': 'KSA', Croatia: 'CRO', Portugal: 'POR',
  'New Zealand': 'NZL', 'DR Congo': 'COD', 'Costa Rica': 'CRC', Algeria: 'ALG', Japan: 'JPN', Iran: 'IRN', Iraq: 'IRQ', Greece: 'GRE', Denmark: 'DEN', Slovakia: 'SVK', Slovenia: 'SVN', Austria: 'AUT', Australia: 'AUS', 'Cape Verde': 'CPV',
  'Republic of Ireland': 'IRL', 'Northern Ireland': 'NIR', 'Bosnia and Herzegovina': 'BIH', 'North Macedonia': 'MKD', Montenegro: 'MNE', Paraguay: 'PAR', Nigeria: 'NGA', Niger: 'NIG', Uruguay: 'URU', 'United Arab Emirates': 'UAE', Bulgaria: 'BUL',
  Romania: 'ROU', Guinea: 'GUI', 'Guinea-Bissau': 'GNB', 'Equatorial Guinea': 'EQG', 'Burkina Faso': 'BFA', Lithuania: 'LTU', Latvia: 'LVA', Jamaica: 'JAM', 'El Salvador': 'SLV', 'Trinidad and Tobago': 'TRI', 'San Marino': 'SMR', Malaysia: 'MAS',
  'Solomon Islands': 'SOL', 'New Caledonia': 'NCL', 'Papua New Guinea': 'PNG', Mauritania: 'MTN', Mauritius: 'MRI', Oman: 'OMA', Haiti: 'HAI', Honduras: 'HON', Turkey: 'TUR' };
const CLUB_CODE = { 'Paris Saint-Germain': 'PSG', 'Borussia Dortmund': 'BVB', 'Bayern Munich': 'BAY', 'Manchester United': 'MUN', 'Manchester City': 'MCI', 'Inter Milan': 'INT', Inter: 'INT', 'AC Milan': 'MIL', Milan: 'MIL', 'Atlético Madrid': 'ATM',
  'Real Madrid': 'RMA', 'RB Leipzig': 'RBL', 'Bayer Leverkusen': 'B04', 'PSV Eindhoven': 'PSV', PSV: 'PSV', 'Sporting CP': 'SCP', 'West Ham United': 'WHU', 'Newcastle United': 'NEW', 'Tottenham Hotspur': 'TOT', 'AS Roma': 'ROM' };
const nationByName = n => NATIONS.find(x => x.name === n);
const natTeams = {};
function natTeam(name) {
  const n = nationByName(name);
  if (!n) return null;
  if (natTeams[name]) return natTeams[name];
  const plain = [['#c8102e', '#ffffff'], ['#00843d', '#ffffff'], ['#fcd116', '#00843d'], ['#1b3a8c', '#ffffff'], ['#ffffff', '#c8102e'], ['#1f8fd0', '#ffffff']];
  const k = NAT_KIT[name] || plain[hash(name) % plain.length];
  CLUB_COLORS[name] = [k[0], k[1]];
  crestOf(name).pat = k[2] || 'plain';
  return natTeams[name] = { name, str: n.str, nation: true, flag: n.flag };
}
const teamOf = name => clubByName(name) || natTeam(name);
function shortCode(name) {
  if (nationByName(name) && !clubByName(name)) return NAT_CODE[name] || slug(name).replace(/-/g, '').slice(0, 3).toUpperCase();
  if (CLUB_CODE[name]) return CLUB_CODE[name];
  const w = slug(name).split('-').filter(x => x.length > 2 && !['afc', 'club', 'the', 'bsc', 'cfr', 'psk', 'hnk', 'gnk', 'msk', 'fsv', 'tsg', 'vfb', 'vfl', 'ogc', 'osc', 'stade', 'real', 'sporting', 'athletic'].includes(x));
  return (w[0] || slug(name)).slice(0, 3).toUpperCase();
}

// your record for your country, built up match by match
const intl = () => P.intl || (P.intl = { caps: 0, starts: 0, mins: 0, goals: 0, assists: 0, motm: 0, cs: 0, saves: 0, yel: 0, red: 0, hat: 0, w: 0, d: 0, l: 0, rated: 0, sum: 0, capt: 0,
  comps: {}, tours: [], recent: [], debut: null, first: null, captain: false, big: null });
const natAvg = r => r.rated ? (r.sum / r.rated).toFixed(2) : '—';
const callUpBar = () => P.nation.str;                         // a country's rating is what it takes to get in
const inNatSquad = () => P.stage === 'senior' && P.age >= 17 && P.ovr >= callUpBar();

function natSquadList() {
  const n = P.nation;
  if (!P.natSquad) P.natSquad = buildSquad({ name: n.name, str: n.str });
  return P.natSquad;
}
function ageNatSquad() {
  if (!P.natSquad) return;
  P.natSquad = P.natSquad.map(p => {
    const age = p.age + 1;
    if (age > 35 || (age > 31 && Math.random() < .35)) return { name: `${pick(FIRST)} ${pick(LAST)}`, pos: p.pos, age: ri(19, 25), ovr: clamp(P.nation.str + ri(-6, 3), 40, 94) };
    return { ...p, age, ovr: clamp(p.ovr + (age <= 24 ? ri(0, 2) : age >= 31 ? ri(-2, 0) : ri(-1, 1)), P.nation.str - 10, 94) };
  });
}
const natMates = () => natSquadList().slice().sort((a, b) => b.ovr - a.ovr).slice(0, 10).reduce((s, p) => s + p.ovr, 0) / 10;
// meeting the bar gets you in the squad; clearing it gets you in the side
function natOdds(S, friendly) {
  const g = P.ovr - P.nation.str + formPull(S) * .6 + Math.min(intl().caps / 25, 2) + (intl().captain ? 4 : 0);
  const start = clamp(.42 + g * .11 - (friendly ? .08 : 0), .25, .96);
  return { start, sub: (1 - start) * .78 };
}

// ---------- an international year ----------
const TOUR = {
  'World Cup': { size: 48, ko: 'r32' }, 'Euros': { size: 24, ko: 'r16' }, 'AFCON': { size: 24, ko: 'r16' }, 'Asian Cup': { size: 24, ko: 'r16' },
  'Copa América': { size: 16, ko: 'qf' }, 'Gold Cup': { size: 16, ko: 'qf' }, 'OFC Nations Cup': { size: 8, ko: 'sf' },
};
const KO_SIZE = { r32: 32, r16: 16, qf: 8, sf: 4 };
const tourIn = year => year % 4 === 2 ? 'World Cup' : year % 4 === 0 ? CONFED_CUP[P.nation.confed] : null;

// one opponent from each of the other strength bands of your confederation
function qualGroup() {
  const me = P.nation, list = NATIONS.filter(x => x.confed === me.confed).sort((a, b) => b.str - a.str);
  const q = Math.ceil(list.length / 4), pots = [0, 1, 2, 3].map(i => list.slice(i * q, (i + 1) * q)).filter(x => x.length);
  const mine = pots.findIndex(x => x.includes(me));
  let bands = [0, 1, 2, 3].filter(i => i !== mine);
  if (P.natSeed && mine > 0) bands = bands.map(i => i === mine - 1 ? mine : i);      // won your last group: a kinder draw
  const used = new Set([me.name]);
  const opp = bands.map(b => { const o = pick((pots[b] || list).filter(x => !used.has(x.name))) || pick(list.filter(x => !used.has(x.name))); used.add(o.name); return o.name; });
  const names = [me.name, ...opp];
  return { names, rounds: roundRobin(names), T: Object.fromEntries(names.map(n => [n, blankRow()])) };
}
function friendlyOpp(N) {
  const me = P.nation;
  const near = NATIONS.filter(x => x !== me && !N.met.has(x.name) && Math.abs(x.str - me.str) <= 9);
  const o = pick(near.length ? near : NATIONS.filter(x => x !== me && !N.met.has(x.name)));
  N.met.add(o.name);
  return o.name;
}
function natSeason() {
  const n = P.nation, year = P.year + 1, cup = tourIn(year), next = cup || null;
  const N = { year, cup, ovr: P.ovr, called: inNatSquad(), apps: 0, starts: 0, mins: 0, goals: 0, assists: 0, motm: 0, cs: 0, shots: 0, yel: 0, red: 0, hat: 0, ratings: [], form: [], suspended: 0, news: [],
    met: new Set([n.name]), fx: [], group: null, groupName: '', qualified: null, tour: null, results: [] };
  const copa = cup === 'Copa América';
  const nl = ['UEFA', 'CONCACAF'].includes(n.confed), ahead = year % 4 === 1 ? 'World Cup' : CONFED_CUP[n.confed];
  const fr = when => ({ kind: 'f', when, comp: 'Friendly', home: Math.random() < .5 });
  if (copa || (!cup && ahead === 'Copa América')) ['September', 'September', 'October', 'November'].forEach(w => N.fx.push(fr(w)));
  else {
    N.group = qualGroup();
    N.groupName = cup ? `${cup} qualifying` : nl ? 'Nations League' : `${ahead} qualifying`;
    ['September', 'September', 'October', 'October', 'November', 'November'].forEach((w, i) => N.fx.push({ kind: 'g', i, when: w, comp: N.groupName }));
    N.group.names.forEach(x => N.met.add(x));
  }
  if (copa) N.qualified = true;
  N.fx.push(cup && !copa ? { kind: 'po', when: 'March', comp: N.groupName } : fr('March'), fr('March'));
  if (!cup) { if (nl) N.fx.push({ kind: 'nl', k: 'sf', when: 'June', comp: 'Nations League finals' }, { kind: 'nl', k: 'f', when: 'June', comp: 'Nations League finals' }); else N.fx.push(fr('June')); }
  else N.fx.push({ ...fr('June'), warm: true }, { ...fr('June'), warm: true });
  N.fx.filter(f => f.kind === 'f').forEach(f => { f.opp = friendlyOpp(N); });
  if (N.called) {
    const I = intl(), was = I.captain;
    I.captain = I.caps >= 30 && P.ovr >= n.str + 2 && P.age >= 24;
    if (I.captain && !was) N.news.push(`🧢 Named ${n.name} captain.`);
  }
  return N;
}
function natCalendar(S, add, push) {
  const slot = { September: 3, October: 7, November: 12, March: 28 };
  S.nat.fx.forEach((f, i) => f.when === 'June' ? push({ t: 'N', i }) : add(slot[f.when], { t: 'N', i }));
  const cup = S.nat.cup;
  if (!cup) return;
  [0, 1, 2].forEach(i => push({ t: 'T', k: 'g', i }));
  ROUND_KEYS.slice(ROUND_KEYS.indexOf(TOUR[cup].ko)).forEach(k => push({ t: 'T', k }));
}
// what you would be playing at this calendar entry, or null if your country isn't playing it or hasn't picked you
function natFixture(S, e) {
  const N = S.nat, me = P.nation.name;
  if (!N || !N.called) return null;
  if (e.t === 'T') {
    const T = N.tour;
    if (!T || !T.names.includes(me)) return null;
    if (e.k === 'g') {
      const g = T.groups.find(x => x.names.includes(me)), m = g.rounds[e.i].find(x => x.includes(me));
      return { opp: m[0] === me ? m[1] : m[0], home: m[0] === me, neutral: true, comp: T.name, what: `${T.year} ${T.name}, group ${g.id} game ${e.i + 1} of 3`, theme: themeOf(T.name) };
    }
    const t = myTie(T.bk, e.k, me);
    return t && !t.w && t.a && t.b ? { opp: t.a === me ? t.b : t.a, home: t.a === me, neutral: true, ko: true, comp: T.name, what: `${T.year} ${T.name}, ${ROUND_NAME[e.k].toLowerCase()}`, theme: themeOf(T.name) } : null;
  }
  const f = N.fx[e.i];
  if (f.kind === 'g') {
    const m = N.group.rounds[f.i].find(x => x.includes(me));
    return { opp: m[0] === me ? m[1] : m[0], home: m[0] === me, comp: f.comp, what: `${f.comp}, game ${f.i + 1} of 6`, theme: themeOf(f.comp) };
  }
  if (!f.opp || (f.warm && !N.qualified)) return null;
  if (f.kind === 'po') return { opp: f.opp, home: f.home, ko: true, comp: f.comp, what: `${f.comp}, play-off`, theme: '' };
  if (f.kind === 'nl') return { opp: f.opp, home: true, neutral: true, ko: true, comp: 'Nations League', what: `Nations League finals, ${ROUND_NAME[f.k].toLowerCase()}`, theme: 'nl' };
  return { opp: f.opp, home: f.home, friendly: true, comp: 'Friendly', what: `International friendly${f.warm ? `, warming up for the ${N.cup}` : ''}`, theme: '' };
}
function playNational(S, e) {
  const fx = natFixture(S, e), N = S.nat, me = P.nation.name;
  let res = null;
  if (fx) {
    res = playerMatch(fx.opp, nationByName(fx.opp).str, fx.home, fx.comp, { nat: true, neutral: fx.neutral, friendly: fx.friendly, theme: fx.theme });
    if (fx.ko && res.gf === res.ga) { res.pens = shootout(); S.last.notes.push(`🥅 ${res.pens[0] > res.pens[1] ? 'Won' : 'Lost'} ${res.pens[0]}-${res.pens[1]} on penalties.`); S.last.pens = res.pens; }
  }
  const won = r => r.gf > r.ga || (!!r.pens && r.pens[0] > r.pens[1]);
  const sim = (opp, adv, ko) => { const [gf, ga] = simScore(P.nation.str, nationByName(opp).str, adv, true); const r = { gf, ga }; if (ko && gf === ga) r.pens = shootout(); return r; };
  if (e.t === 'T') { stepTour(S, e, res); }
  else {
    const f = N.fx[e.i];
    if (f.kind === 'g') {
      const G = N.group;
      G.rounds[f.i].forEach(([h, a]) => {
        const mine = h === me || a === me;
        const [x, y] = mine && res ? (h === me ? [res.gf, res.ga] : [res.ga, res.gf]) : simScore(nationByName(h).str, nationByName(a).str, .15, true);
        recordResult(G.T, h, a, x, y);
        if (mine && !res) res = h === me ? { gf: x, ga: y } : { gf: y, ga: x };
        if (mine) N.results.push({ opp: h === me ? a : h, home: h === me, ...res, comp: f.comp, when: f.when });
      });
      if (f.i === 5) groupDone(N);
    } else if (f.opp && !(f.warm && !N.qualified)) {
      if (!res) res = sim(f.opp, f.kind === 'nl' ? 0 : f.home ? .15 : -.15, f.kind !== 'f');
      N.results.push({ opp: f.opp, home: f.home, ...res, comp: f.kind === 'nl' ? `Nations League ${ROUND_NAME[f.k].toLowerCase()}` : f.kind === 'po' ? `${f.comp} play-off` : f.comp, when: f.when });
      if (f.kind === 'po') {
        N.qualified = won(res);
        N.news.push(N.qualified ? `🎟️ ${me} beat ${f.opp} in the play-off to reach the ${N.year} ${N.cup}.` : `💔 ${me} lost their play-off to ${f.opp} and miss the ${N.year} ${N.cup}.`);
      }
      if (f.kind === 'nl') {
        if (!won(res)) { N.nl = `lost the ${ROUND_NAME[f.k].toLowerCase()}`; }
        else if (f.k === 'sf') { const g = N.fx.find(x => x.k === 'f'); g.opp = pick(finalists(N)); N.met.add(g.opp); }
        else { N.nl = 'won'; N.nlWon = true; }
      }
    }
    // the squads are known by the end of March, so that is when the finals are drawn
    if (N.cup && !N.tour && f.when === 'March' && N.fx[e.i + 1] && N.fx[e.i + 1].when === 'June') N.tour = drawTour(N);
  }
}
const finalists = N => NATIONS.filter(x => x.confed === P.nation.confed && !N.met.has(x.name)).sort((a, b) => b.str - a.str).slice(0, 7).map(x => x.name);
function groupDone(N) {
  const me = P.nation.name, pos = sortTable(N.group.T).findIndex(r => r.name === me) + 1;
  N.group.pos = pos;
  P.natSeed = pos === 1;
  const po = N.fx.find(f => f.kind === 'po');
  if (N.cup) {
    const world = N.cup === 'World Cup', ofc = world && P.nation.confed === 'OFC';
    const direct = ofc ? 0 : world ? 1 : 2, chance = direct + 1;
    if (pos <= direct) {
      N.qualified = true;
      N.news.push(`🎟️ ${me} finished ${ord(pos)} in qualifying and are going to the ${N.year} ${N.cup}.`);
    } else if (pos === chance) {
      const near = NATIONS.filter(x => x.name !== me && !N.met.has(x.name) && (ofc || x.confed === P.nation.confed) && Math.abs(x.str - P.nation.str) <= 8);
      const o = pick(near.length ? near : NATIONS.filter(x => !N.met.has(x.name)));
      N.met.add(o.name);
      Object.assign(po, { opp: o.name, home: Math.random() < .5 });
    } else { N.qualified = false; N.news.push(`💔 ${me} finished ${ord(pos)} in qualifying and miss the ${N.year} ${N.cup}.`); }
    if (!po.opp) Object.assign(po, { kind: 'f', comp: 'Friendly', home: Math.random() < .5, opp: friendlyOpp(N) });
  } else if (N.groupName === 'Nations League') {
    const sf = N.fx.find(f => f.kind === 'nl');
    if (pos === 1) { sf.opp = pick(finalists(N)); N.met.add(sf.opp); N.news.push(`🎟️ ${me} won their Nations League group and reached the finals.`); }
    else N.nl = `finished ${ord(pos)} in the group`;
  }
}

// ---------- tournament finals ----------
function drawTour(N) {
  const me = P.nation, name = N.cup, { size, ko } = TOUR[name];
  const rank = list => list.map(x => [x.str + rnd(-3.5, 3.5) + (x === me ? (N.qualified ? 99 : -99) : 0), x]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  const from = c => rank(NATIONS.filter(x => x.confed === c));
  let field;
  if (name === 'World Cup') field = Object.entries({ UEFA: 16, CAF: 10, AFC: 8, CONMEBOL: 7, CONCACAF: 6, OFC: 1 }).flatMap(([c, n]) => from(c).slice(0, n));
  else if (name === 'Copa América') field = from('CONMEBOL').concat(from('CONCACAF').slice(0, 6));
  else field = from(me.confed).slice(0, size);
  const sorted = field.slice().sort((a, b) => b.str - a.str), G = size / 4;
  let groups = null;
  for (let tries = 0; tries < 60 && !groups; tries++) {       // spread the continents out at a World Cup
    const g = Array.from({ length: G }, () => []);
    for (let pot = 0; pot < 4; pot++) shuffle(sorted.slice(pot * G, (pot + 1) * G)).forEach((x, i) => g[i].push(x));
    if (name !== 'World Cup' || tries === 59 || g.every(x => ['UEFA', 'CAF', 'AFC', 'CONMEBOL', 'CONCACAF'].every(c => x.filter(y => y.confed === c).length <= 2))) groups = g;
  }
  return { name, year: N.year, ko, names: field.map(x => x.name), bk: null, champion: null, exit: null, apps: 0, goals: 0, assists: 0, sum: 0, rated: 0,
    stars: field.map(x => ({ nat: x.name, name: `${pick(FIRST)} ${pick(LAST)}`, goals: 0 })),
    groups: groups.map((g, i) => ({ id: 'ABCDEFGHIJKL'[i], names: g.map(x => x.name), rounds: roundRobin(g.map(x => x.name)).slice(0, 3), T: Object.fromEntries(g.map(x => [x.name, blankRow()])) })) };
}
function seedOrder(n) { let o = [1, 2]; while (o.length < n) { const m = o.length * 2 + 1; o = o.flatMap(x => [x, m - x]); } return o; }
function stepTour(S, e, res) {
  const N = S.nat, T = N.tour, me = P.nation.name;
  if (!T) return;
  const str = n => nationByName(n).str;
  const note = (n, g) => { const s = T.stars.find(x => x.nat === n); for (let i = 0; i < g; i++) if (Math.random() < .36) s.goals++; };
  const mineOf = (h, a) => res && (h === me || a === me);
  if (e.k === 'g') {
    T.groups.forEach(g => g.rounds[e.i].forEach(([h, a]) => {
      const mine = mineOf(h, a), [x, y] = mine ? (h === me ? [res.gf, res.ga] : [res.ga, res.gf]) : simScore(str(h), str(a), 0, true);
      recordResult(g.T, h, a, x, y);
      if (h !== me || !N.called) note(h, x);
      if (a !== me || !N.called) note(a, y);
      if (h === me || a === me) N.results.push({ opp: h === me ? a : h, home: h === me, gf: h === me ? x : y, ga: h === me ? y : x, comp: `${T.name} group ${g.id}`, when: 'Finals' });
    }));
    if (e.i === 2) knockouts(T, me);
    return;
  }
  if (!T.bk) return;
  T.bk[e.k].forEach(t => {
    const mine = mineOf(t.a, t.b), r = mine ? (t.a === me ? [res.gf, res.ga] : [res.ga, res.gf]) : simScore(str(t.a), str(t.b), 0, true);
    t.s.push(r);
    if (mine && res.pens) t.pens = t.a === me ? res.pens : res.pens.slice().reverse();
    settleTie(t);
    if (t.a !== me || !N.called) note(t.a, r[0]);
    if (t.b !== me || !N.called) note(t.b, r[1]);
    if (t.a === me || t.b === me) {
      const a = t.a === me, pens = t.pens && (a ? t.pens : t.pens.slice().reverse());
      N.results.push({ opp: a ? t.b : t.a, home: a, gf: a ? r[0] : r[1], ga: a ? r[1] : r[0], pens, comp: `${T.name} ${ROUND_NAME[e.k].toLowerCase()}`, when: 'Finals' });
      if (t.w !== me) T.exit = ROUND_NAME[e.k].toLowerCase(); else if (e.k === 'f') T.won = true;
    }
  });
  feedNext(T.bk, e.k);
  if (e.k === 'f') { T.champion = T.bk.f[0].w; T.runnerUp = T.bk.f[0].a === T.champion ? T.bk.f[0].b : T.bk.f[0].a; }
}
function knockouts(T, me) {
  const ranked = T.groups.map(g => sortTable(g.T).map((r, i) => ({ ...r, g: g.id, i })));
  const by = (x, y) => y.pts - x.pts || (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf || Math.random() - .5;
  const size = KO_SIZE[T.ko], top = [0, 1].flatMap(i => ranked.map(g => g[i]).sort(by));
  const list = top.concat(ranked.map(g => g[2]).sort(by)).slice(0, size);
  const o = seedOrder(size), ties = [];
  for (let i = 0; i < size; i += 2) ties.push([list[o[i] - 1], list[o[i + 1] - 1]]);
  ties.forEach((t, i) => {                                    // no rematch of a group game straight away
    if (t[0].g !== t[1].g) return;
    const j = ties.findIndex((u, x) => x !== i && u[0].g !== t[1].g && u[1].g !== t[0].g);
    if (j >= 0) [t[1], ties[j][1]] = [ties[j][1], t[1]];
  });
  T.bk = {};
  let n = size / 2;
  ROUND_KEYS.slice(ROUND_KEYS.indexOf(T.ko)).forEach(k => { T.bk[k] = emptyTies(n); n /= 2; });
  T.bk[T.ko].forEach((t, i) => { t.a = ties[i][0].name; t.b = ties[i][1].name; });
  if (T.names.includes(me) && !list.some(x => x.name === me)) T.exit = 'group stage';
}

// called from playerMatch once a cap has been played
function recordCap(m) {
  const S = P.cur, N = S.nat, I = intl(), T = N.tour && m.comp === N.tour.name ? N.tour : null, n = P.nation.name;
  const r = m.gf > m.ga ? 'w' : m.gf < m.ga ? 'l' : 'd';
  const key = m.friendly ? 'Friendlies' : m.comp;
  const C = I.comps[key] = I.comps[key] || { apps: 0, goals: 0, assists: 0, w: 0, d: 0, l: 0, sum: 0, rated: 0 };
  I.caps++; if (m.start) I.starts++; I.mins += m.mins; I.motm += m.motm ? 1 : 0; I.cs += m.cs ? 1 : 0; I.saves += m.saves; I.yel += m.yel; I.red += m.red; if (m.g >= 3) I.hat++; if (I.captain) I.capt++;
  [I, C, T].filter(Boolean).forEach(x => { x.goals += m.g; x.assists += m.as; x.sum += m.rating; x.rated++; });
  C.apps++; if (T) T.apps++;
  I[r]++; C[r]++;
  P.totals.caps = I.caps; P.totals.intlGoals = I.goals;
  const game = { opp: m.opp, gf: m.gf, ga: m.ga, g: m.g, as: m.as, rating: m.rating, comp: key, year: m.year, age: P.age };
  I.recent.unshift(game); I.recent.length = Math.min(I.recent.length, 10);
  if (m.g && (!I.big || m.g > I.big.g || (m.g === I.big.g && m.rating > I.big.rating))) I.big = game;
  const say = t => { N.news.push(t); m.notes.push(t); };
  if (I.caps === 1) { I.debut = game; say(`🎽 Your ${n} debut, aged ${P.age}, against ${m.opp}.`); }
  if (m.g && !I.first) { I.first = game; say(`⚽ Your first goal for ${n}.`); }
  if ([10, 25, 50, 75, 100, 125, 150].includes(I.caps)) say(`🎽 Cap number ${I.caps} for ${n}.`);
  [10, 25, 50, 75, 100].forEach(x => { if (I.goals >= x && I.goals - m.g < x) say(`⚽ ${x} goals for ${n}.`); });
}
// the scorers' chart at the finals, you included
const tourBoot = T => T.stars.map(s => ({ ...s })).filter(s => s.nat !== P.nation.name || !T.apps)
  .concat(T.apps ? [{ nat: P.nation.name, name: P.name, goals: T.goals, you: true }] : []).sort((a, b) => b.goals - a.goals || (a.you ? -1 : 1)).slice(0, 8);

// everything the season summary needs to know about your year with your country
function natYear(S, win, ev) {
  const N = S.nat, T = N.tour, n = P.nation.name, out = { caps: N.apps, goals: N.goals, run: null, title: null };
  if (!N.called) {
    ev.push(`🎽 No call-up: ${n} pick players rated ${callUpBar()} or better and you were ${N.ovr}.${T && T.champion === n ? ` They won the ${T.year} ${T.name} without you.` : ''}`);
    return out;
  }
  ev.push(...N.news);
  if (N.nlWon) { win('Nations League'); ev.push(`🏆 Won the Nations League with ${n}!`); }
  if (T && T.names.includes(n)) {
    const avg = T.rated ? T.sum / T.rated : 0;
    out.run = { won: !!T.won, exit: T.exit, log: N.results.filter(r => r.when === 'Finals').map(r => `${r.comp.replace(T.name + ' ', '')}: ${n} ${r.gf}–${r.ga} ${r.opp}${r.pens ? ` (${r.pens[0]}-${r.pens[1]} pens)` : ''}`) };
    intl().tours.push({ year: T.year, name: T.name, won: !!T.won, exit: T.exit, apps: T.apps, goals: T.goals, assists: T.assists, avg: avg ? avg.toFixed(2) : '—' });
    if (T.won) { win(T.name); out.title = T.name; ev.push(`🌍 ${n} won the ${T.year} ${T.name} — you're a champion!`); }
    else ev.push(`🌍 ${T.year} ${T.name} with ${n}: out in the ${T.exit}.`);
    const boot = tourBoot(T)[0];
    if (boot && boot.you && T.goals >= 3) { win(`${T.name} Golden Boot`); ev.push(`👟 Top scorer at the ${T.name} with ${T.goals}.`); }
    if (T.apps >= 5 && avg >= 7.7 && ['won', 'final'].includes(T.won ? 'won' : T.exit)) { win(`${T.name} Golden Ball`); ev.push(`🏅 Voted best player at the ${T.name}.`); }
  }
  if (N.apps) ev.push(`🎽 ${N.apps} cap${N.apps === 1 ? '' : 's'} for ${n} this year${N.goals ? `, ${N.goals} goal${N.goals === 1 ? '' : 's'}` : ''}.`);
  return out;
}

// ---------- brackets ----------
function tieHTML(t, me, wide) {
  const side = (n, i) => {
    const ag = t.s.length ? aggregate(t)[i] : '';
    return `<div class="${n && t.w === n ? 'on' : t.w ? 'off' : ''} ${n && n === me ? 'me' : ''}" ${n ? `title="${esc(n)}${t.s.length > 1 ? `, legs ${t.s.map(x => `${x[i]}-${x[1 - i]}`).join(' and ')}` : ''}"` : ''}>${n ? badge(teamOf(n)) : '<span class="badge tbd"></span>'}<span>${n ? esc(wide ? n : shortCode(n)) : ''}</span><b>${ag}${t.pens ? `<sup>${t.pens[i]}</sup>` : ''}</b></div>`;
  };
  return `<div class="bk-t"><div class="bk-card">${side(t.a, 0)}${side(t.b, 1)}</div></div>`;
}
const bracketCol = (k, ties, me, wide, cls = '') => `<div class="bk-col ${k} ${cls}"><h5>${wide && k !== 'po' ? ROUND_NAME[k] : ROUND_SHORT[k]}</h5><div class="bk-ties">${ties.map(t => tieHTML(t, me, wide)).join('')}</div></div>`;
function bracketHTML(bk, me) {
  const keys = ROUND_KEYS.filter(k => bk[k]);
  return `<div class="bk">${keys.map(k => bracketCol(k, bk[k], me)).join('')}</div>`;
}
// the big version: two halves meeting at the trophy
function openBracket(bk, comp, sub, me) {
  const keys = ROUND_KEYS.filter(k => bk[k] && k !== 'f'), half = (k, h) => bk[k].slice(h ? bk[k].length / 2 : 0, h ? undefined : bk[k].length / 2);
  const f = bk.f[0], m = $('#cupModal');
  $('#cupBody').innerHTML = `<div class="cup-full cup-${themeOf(comp)}"><div class="cup-head">${trophyFor(comp)}<div><h3>${esc(comp)}</h3><p>${esc(sub)}</p></div></div>
    <div class="bk wide">${keys.map(k => bracketCol(k, half(k, 0), me, true)).join('')}
      <div class="bk-col f mid"><h5>Final</h5><div class="bk-ties">${trophyFor(comp)}${tieHTML(f, me, true)}${f.w ? `<p class="bk-champ">${esc(f.w)}<span>Champions</span></p>` : ''}</div></div>
      ${keys.slice().reverse().map(k => bracketCol(k, half(k, 1), me, true, 'rev')).join('')}</div></div>`;
  m.hidden = false;
}
function closeBracket() { const m = $('#cupModal'); if (m) m.hidden = true; }

const miniTable = (T, me, zones) => `<div class="lt-wrap"><table class="lt"><thead><tr><th>#</th><th>Team</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GD</th><th>Pts</th></tr></thead><tbody>${sortTable(T).map((r, i) =>
  `<tr class="${r.name === me ? 'me' : ''} ${zones(i)}"><td>${i + 1}</td><td><span class="club-cell">${badge(teamOf(r.name))}${esc(r.name)}</span></td><td>${r.p}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td><td>${r.gf - r.ga > 0 ? '+' : ''}${r.gf - r.ga}</td><td><b>${r.pts}</b></td></tr>`).join('')}</tbody></table></div>`;

// ---------- Europe tab ----------
let euroView = null;
function renderEurope() {
  const box = $('#euroPane'); if (!box) return;
  const past = viewSeason != null && !P.cur ? P.seasons[viewSeason] : P.seasons[P.seasons.length - 1];
  const live = P.cur && P.cur.comps, comps = live ? P.cur.comps : past && past.comps;
  const club = live ? P.club : past && clubByName(past.club);
  if (!comps) { box.innerHTML = '<p class="muted">The Champions League, Europa League and Conference League start with your first senior season.</p>'; return; }
  const mine = live ? P.cur.euro : Object.values(comps).find(E => E.T[club.name]);
  const key = euroView || (mine ? mine.key : 'ucl'), E = comps[key], me = club ? club.name : '';
  const inIt = !!E.T[me], koLive = !!E.bk;
  const away = club && !euroLeague(club.league);
  const status = E.champion ? `${E.champion} won it${live ? '' : ` in ${past.label}`}.` : koLive ? 'Knockout rounds' : E.idx ? `League phase, ${E.idx} of ${E.games} played` : 'League phase, 36 clubs';
  const mineLine = inIt ? (E.won ? 'You are champions of Europe.' : E.done ? `You went out in the ${E.exit}.` : E.phasePos ? `You finished ${ord(E.phasePos)} of 36.` : `${E.pts} points so far.`)
    : away ? `${club.name} play outside Europe, so they can't enter.` : mine ? `You're in the ${mine.comp} this season.` : `${me} didn't qualify this season.`;
  const nextT = live && inIt && !E.done && !E.results.length;
  box.innerHTML = `<div class="cup-tabs">${Object.entries(comps).map(([k, x]) => `<button class="cup-${k} ${k === key ? 'on' : ''}" data-cup="${k}">${x.comp.replace(' League', '')}</button>`).join('')}</div>
    <div class="cup-pane cup-${key}">
      <div class="cup-head">${trophyFor(E.comp)}<div><h3>${E.comp}</h3><p>${esc(status)}</p><p>${esc(mineLine)}</p></div></div>
      ${koLive ? `<h4>Bracket</h4>${bracketHTML(E.bk, me)}<button class="ghost bk-open" data-bk>Open full bracket</button>` : ''}
      ${inIt && E.results.length ? `<h4>Your league phase</h4><div class="euro-res">${E.results.map(r => `<div class="${r.gf > r.ga ? 'w' : r.gf < r.ga ? 'l' : 'd'}"><span>${r.home ? 'H' : 'A'}</span>${esc(r.opp)}<b>${r.gf}–${r.ga}</b></div>`).join('')}</div>` : ''}
      ${nextT ? `<h4>Your fixtures</h4><div class="euro-res">${E.md.map(r => r.find(m => m.includes(me))).map(m => `<div><span>${m[0] === me ? 'H' : 'A'}</span>${esc(m[0] === me ? m[1] : m[0])}<b>–</b></div>`).join('')}</div>` : ''}
      <h4>League phase table</h4>${miniTable(E.T, me, i => i < 8 ? 'z-top' : i < 24 ? 'z-po' : '')}
      <div class="lt-key"><span><i class="k-top"></i>Round of 16</span><span><i class="k-po"></i>Knockout play-off</span></div>
    </div>`;
  box.querySelectorAll('[data-cup]').forEach(b => b.onclick = () => { euroView = b.dataset.cup; renderEurope(); });
  const bb = box.querySelector('[data-bk]'); if (bb) bb.onclick = () => openBracket(E.bk, E.comp, status, me);
}

// ---------- Nation tab ----------
const ratingBar = () => {
  const bar = callUpBar(), ok = P.ovr >= bar;
  return `<div class="nat-bar ${ok ? 'ok' : ''}"><div><span>${esc(P.nation.name)} rating</span><b>${bar}</b></div><div><span>Your overall</span><b>${P.ovr}</b></div>
    <p>${ok ? (P.stage !== 'senior' ? 'You meet the standard. Turn professional and you can be picked.' : P.age < 17 ? 'You meet the standard. You can be picked from 17.' : 'You meet the standard, so you are in the squad.') : `You need ${bar - P.ovr} more to be called up.`}</p></div>`;
};
function renderNation() {
  const box = $('#natPane'); if (!box) return;
  const past = viewSeason != null && !P.cur ? P.seasons[viewSeason] : P.seasons[P.seasons.length - 1];
  const N = P.cur ? P.cur.nat : past && past.nat, n = P.nation, me = n.name, T = N && N.tour;
  const head = `<div class="nat-head">${badge(natTeam(me), 'big')}<div><h3>${esc(me)}</h3><p>${intl().caps} cap${intl().caps === 1 ? '' : 's'}, ${intl().goals} goal${intl().goals === 1 ? '' : 's'}${intl().captain ? ', captain' : ''}</p></div></div>${P.retired ? '' : ratingBar()}`;
  if (!N) { box.innerHTML = head + '<p class="muted">International football starts once you turn professional.</p>'; return; }
  const score = r => `${r.gf}–${r.ga}${r.pens ? ` <small>(${r.pens[0]}-${r.pens[1]}p)</small>` : ''}`;
  let cup = '';
  if (T) {
    const g = T.groups.find(x => x.names.includes(me)), boot = tourBoot(T).filter(s => s.goals);
    const state = T.champion ? `${T.champion} beat ${T.runnerUp} in the final.` : T.bk ? 'Knockout rounds' : 'Group stage';
    cup = `<div class="cup-pane cup-${themeOf(T.name)}"><div class="cup-head">${trophyFor(T.name)}<div><h3>${T.year} ${T.name}</h3><p>${esc(state)}</p>${N.qualified ? '' : `<p>${esc(me)} didn't qualify.</p>`}</div></div>
      ${T.bk ? `<h4>Bracket</h4>${bracketHTML(T.bk, me)}<button class="ghost bk-open" data-bk>Open full bracket</button>` : ''}
      ${g ? `<h4>Group ${g.id}</h4>${miniTable(g.T, me, i => i < 2 ? 'z-top' : i === 2 && T.names.length % 24 === 0 ? 'z-po' : '')}` : ''}
      ${boot.length ? `<h4>Top scorers</h4><div class="boot-list">${boot.slice(0, 5).map((s, i) => `<div class="boot ${s.you ? 'me' : ''}"><span class="b-n">${i + 1}</span><span class="b-who"><b>${esc(s.name)}</b><small>${esc(s.nat)}</small></span><span class="b-g">${s.goals}</span></div>`).join('')}</div>` : ''}
      <details class="nat-groups"><summary>See every group</summary>${T.groups.filter(x => x !== g).map(x => `<h4>Group ${x.id}</h4>${miniTable(x.T, me, i => i < 2 ? 'z-top' : '')}`).join('')}</details></div>`;
  }
  const upcoming = P.cur ? N.fx.filter((f, i) => P.cur.calendar.some((e, j) => j >= P.cur.round && e.t === 'N' && e.i === i) && (f.opp || f.kind === 'g')) : [];
  box.innerHTML = `${head}
    ${P.cur && !N.called ? `<p class="muted">You weren't good enough for this season's squad. Squads are picked at the start of each season.</p>` : ''}
    ${cup}
    ${N.group ? `<h4>${N.groupName}</h4>${miniTable(N.group.T, me, i => i < (N.cup === 'World Cup' || !N.cup ? 1 : 2) ? 'z-top' : N.cup && i === (N.cup === 'World Cup' ? 1 : 2) ? 'z-po' : '')}
      <div class="lt-key"><span><i class="k-top"></i>${N.cup ? 'Qualify' : N.groupName === 'Nations League' ? 'Nations League finals' : 'Top seed in the next draw'}</span>${N.cup ? '<span><i class="k-po"></i>Play-off</span>' : ''}</div>` : ''}
    ${N.results.length ? `<h4>Results</h4><div class="euro-res nat-res">${N.results.slice().reverse().map(r => `<div class="${r.gf > r.ga ? 'w' : r.gf < r.ga ? 'l' : 'd'}">${badge(natTeam(r.opp))}<div>${esc(r.opp)}<small>${esc(r.comp)}</small></div><b>${score(r)}</b></div>`).join('')}</div>` : ''}
    ${upcoming.length ? `<h4>Coming up</h4><div class="euro-res nat-res">${upcoming.map(f => { const o = f.kind === 'g' ? N.group.rounds[f.i].find(m => m.includes(me)).find(x => x !== me) : f.opp;
      return `<div>${badge(natTeam(o))}<div>${esc(o)}<small>${esc(f.comp)}, ${f.when}</small></div><b>–</b></div>`; }).join('')}</div>` : ''}`;
  const bb = box.querySelector('[data-bk]'); if (bb) bb.onclick = () => openBracket(T.bk, T.name, `${T.year}`, me);
}

// ---------- Career tab: club or country ----------
let careerView = 'club';
function careerSwitch() {
  return `<div class="seg"><button data-cv="club" class="${careerView === 'club' ? 'on' : ''}">Club</button><button data-cv="nat" class="${careerView === 'nat' ? 'on' : ''}">International</button></div>`;
}
function wireCareerSwitch() { $('#history').querySelectorAll('[data-cv]').forEach(b => b.onclick = () => { careerView = b.dataset.cv; renderHistory(); }); }
function natCareerHTML() {
  const I = intl(), n = P.nation, per = I.caps ? (I.goals / I.caps).toFixed(2) : '0.00';
  const head = `<div class="nat-head">${badge(natTeam(n.name), 'big')}<div><h3>${esc(n.name)}</h3><p>${I.caps ? `${I.w} won, ${I.d} drawn, ${I.l} lost` : 'Uncapped'}</p></div></div>`;
  if (!I.caps) return `${head}${P.retired ? '<p class="muted">You never played for your country.</p>' : ratingBar()}`;
  const game = g => `${g.gf}–${g.ga} v ${esc(g.opp)}`;
  const rows = P.seasons.filter(s => s.nat && s.nat.called).map(s => ({ label: s.label, N: s.nat })).reverse();
  const honours = Object.entries(P.trophies).filter(([k]) => k === 'World Cup' || k === 'Nations League' || Object.values(CONFED_CUP).some(c => k.startsWith(c)) || /^World Cup/.test(k));
  const keeper = P.pos === 'GK';
  return `${head}
    <div class="st-grid">${[['Caps', I.caps], ['Starts', I.starts], ['Minutes', I.mins.toLocaleString()], keeper ? ['Saves', I.saves] : ['Goals', I.goals], ['Assists', I.assists], keeper ? ['Clean sheets', I.cs] : ['Goals per cap', per],
      ['Avg rating', natAvg(I)], ['MOTM', I.motm], ['Hat-tricks', I.hat], ['Win rate', `${Math.round(I.w / I.caps * 100)}%`], ['Caps as captain', I.capt], ['Cards', `${I.yel}🟨 ${I.red}🟥`]].map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>
    ${honours.length ? `<h4>Honours</h4>${cabinet(honours)}` : ''}
    ${I.tours.length ? `<h4>Tournaments</h4><div class="st-table">${I.tours.slice().reverse().map(t => `<div class="st-row"><span>${t.year} ${t.name}</span><small>${t.won ? 'Winners' : t.exit === 'final' ? 'Runners-up' : `Out in the ${t.exit}`}, ${t.apps} apps, ${t.avg} avg</small><b>${t.goals}G ${t.assists}A</b></div>`).join('')}</div>` : ''}
    <h4>By competition</h4><div class="st-table">${Object.entries(I.comps).sort((a, b) => b[1].apps - a[1].apps).map(([k, c]) => `<div class="st-row"><span>${esc(k)}</span><small>${c.apps} caps, ${c.w}W ${c.d}D ${c.l}L, ${natAvg(c)} avg</small><b>${c.goals}G ${c.assists}A</b></div>`).join('')}</div>
    ${rows.length ? `<h4>By season</h4><div class="st-table">${rows.map(({ label, N }) => `<div class="st-row"><span>${label}</span><small>${N.apps} caps, ${N.starts} starts, ${N.ratings.length ? (N.ratings.reduce((a, b) => a + b, 0) / N.ratings.length).toFixed(2) : '—'} avg</small><b>${N.goals}G ${N.assists}A</b></div>`).join('')}</div>` : ''}
    <h4>Landmarks</h4><div class="st-table">
      <div class="st-row"><span>Debut</span><small>${I.debut.comp}, ${I.debut.year}</small><b>${game(I.debut)}</b></div>
      ${I.first ? `<div class="st-row"><span>First goal</span><small>${I.first.comp}, ${I.first.year}</small><b>${game(I.first)}</b></div>` : ''}
      ${I.big && I.big.g > 1 ? `<div class="st-row"><span>Best haul</span><small>${I.big.g} goals, ${I.big.year}</small><b>${game(I.big)}</b></div>` : ''}</div>
    <h4>Last ${I.recent.length} caps</h4><div class="euro-res nat-res">${I.recent.map(g => `<div class="${g.gf > g.ga ? 'w' : g.gf < g.ga ? 'l' : 'd'}">${badge(natTeam(g.opp))}<div>${esc(g.opp)}<small>${esc(g.comp)}${g.g ? `, ${g.g} goal${g.g > 1 ? 's' : ''}` : ''}${g.as ? `, ${g.as} assist${g.as > 1 ? 's' : ''}` : ''}</small></div><b>${g.gf}–${g.ga} <i class="${ratingClass(g.rating)}">${g.rating.toFixed(1)}</i></b></div>`).join('')}</div>`;
}
