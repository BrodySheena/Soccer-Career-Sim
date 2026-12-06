// ---------- helpers ----------
const $ = s => document.querySelector(s);
const rnd = (a, b) => Math.random() * (b - a) + a;
const ri = (a, b) => Math.floor(rnd(a, b + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const shuffle = arr => arr.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ord = n => n + (['th', 'st', 'nd', 'rd'][(n % 100 - 20) % 10] || ['th', 'st', 'nd', 'rd'][n % 100] || 'th');
const seasonLabel = y => `${y}/${String(y + 1).slice(2)}`;
const money = v => v >= 1 ? `€${v.toFixed(v >= 10 ? 0 : 1)}M` : `€${Math.round(v * 1000)}K`;

// ---------- data ----------
const POS = {
  GK:  { label: 'Goalkeeper', g: 0, a: .005, cs: true },
  LB:  { label: 'Left-back', g: .04, a: .15, cs: true },
  CB:  { label: 'Centre-back', g: .05, a: .03, cs: true },
  RB:  { label: 'Right-back', g: .04, a: .15, cs: true },
  CDM: { label: 'Defensive Mid', g: .05, a: .09 },
  CM:  { label: 'Central Mid', g: .11, a: .2 },
  CAM: { label: 'Attacking Mid', g: .25, a: .32 },
  LM:  { label: 'Left Mid', g: .14, a: .24 },
  RM:  { label: 'Right Mid', g: .14, a: .24 },
  LW:  { label: 'Left Wing', g: .33, a: .28 },
  RW:  { label: 'Right Wing', g: .33, a: .28 },
  CF:  { label: 'Centre Forward', g: .45, a: .24 },
  ST:  { label: 'Striker', g: .55, a: .17 },
};

const LEAGUES = {
  'Premier League': { cup: 'FA Cup', region: 'UEFA' },
  'La Liga': { cup: 'Copa del Rey', region: 'UEFA' },
  'Bundesliga': { cup: 'DFB-Pokal', region: 'UEFA' },
  'Serie A': { cup: 'Coppa Italia', region: 'UEFA' },
  'Ligue 1': { cup: 'Coupe de France', region: 'UEFA' },
  'Primeira Liga': { cup: 'Taça de Portugal', region: 'UEFA' },
  'Eredivisie': { cup: 'KNVB Cup', region: 'UEFA' },
  'Scottish Premiership': { cup: 'Scottish Cup', region: 'UEFA' },
  'Süper Lig': { cup: 'Turkish Cup', region: 'UEFA' },
  'Belgian Pro League': { cup: 'Belgian Cup', region: 'UEFA' },
  'Austrian Bundesliga': { cup: 'Austrian Cup', region: 'UEFA' },
  'Championship': { cup: 'FA Cup', region: null },
  '2. Bundesliga': { cup: 'DFB-Pokal', region: null },
  'MLS': { cup: 'U.S. Open Cup', region: 'CONCACAF' },
  'Saudi Pro League': { cup: "King's Cup", region: 'AFC' },
  'Argentine Primera': { cup: 'Copa Argentina', region: 'CONMEBOL' },
  'Brasileirão': { cup: 'Copa do Brasil', region: 'CONMEBOL' },
};
const CONTINENTAL = { UEFA: 'Champions League', CONMEBOL: 'Copa Libertadores', AFC: 'AFC Champions League', CONCACAF: 'CONCACAF Champions Cup' };
const CONFED_CUP = { UEFA: 'Euros', CONMEBOL: 'Copa América', CAF: 'AFCON', AFC: 'Asian Cup', CONCACAF: 'Gold Cup', OFC: 'OFC Nations Cup' };

const CLUBS = [
  ['Real Madrid', 'La Liga', 92], ['Barcelona', 'La Liga', 89], ['Atlético Madrid', 'La Liga', 85], ['Villarreal', 'La Liga', 79], ['Real Betis', 'La Liga', 77], ['Real Sociedad', 'La Liga', 76], ['Sevilla', 'La Liga', 75],
  ['Manchester City', 'Premier League', 91], ['Liverpool', 'Premier League', 91], ['Arsenal', 'Premier League', 90], ['Chelsea', 'Premier League', 85], ['Manchester United', 'Premier League', 83], ['Newcastle', 'Premier League', 83], ['Tottenham', 'Premier League', 82], ['Aston Villa', 'Premier League', 82], ['Brighton', 'Premier League', 78], ['Crystal Palace', 'Premier League', 77], ['West Ham', 'Premier League', 75], ['Sunderland', 'Premier League', 72],
  ['Bayern Munich', 'Bundesliga', 90], ['Bayer Leverkusen', 'Bundesliga', 84], ['Borussia Dortmund', 'Bundesliga', 84], ['RB Leipzig', 'Bundesliga', 82], ['Eintracht Frankfurt', 'Bundesliga', 79], ['Stuttgart', 'Bundesliga', 79], ['Hamburger SV', 'Bundesliga', 70],
  ['Inter', 'Serie A', 87], ['Napoli', 'Serie A', 85], ['AC Milan', 'Serie A', 84], ['Juventus', 'Serie A', 84], ['Atalanta', 'Serie A', 82], ['Roma', 'Serie A', 80], ['Lazio', 'Serie A', 78],
  ['Paris Saint-Germain', 'Ligue 1', 89], ['Monaco', 'Ligue 1', 80], ['Marseille', 'Ligue 1', 79], ['Lille', 'Ligue 1', 77], ['Lyon', 'Ligue 1', 77],
  ['Benfica', 'Primeira Liga', 80], ['Porto', 'Primeira Liga', 80], ['Sporting CP', 'Primeira Liga', 80], ['Braga', 'Primeira Liga', 74],
  ['PSV', 'Eredivisie', 78], ['Ajax', 'Eredivisie', 77], ['Feyenoord', 'Eredivisie', 77], ['AZ Alkmaar', 'Eredivisie', 73],
  ['Celtic', 'Scottish Premiership', 73], ['Rangers', 'Scottish Premiership', 71], ['Aberdeen', 'Scottish Premiership', 64],
  ['Galatasaray', 'Süper Lig', 77], ['Fenerbahçe', 'Süper Lig', 76], ['Beşiktaş', 'Süper Lig', 73],
  ['Club Brugge', 'Belgian Pro League', 74], ['Anderlecht', 'Belgian Pro League', 70], ['Genk', 'Belgian Pro League', 70],
  ['RB Salzburg', 'Austrian Bundesliga', 73], ['Sturm Graz', 'Austrian Bundesliga', 68], ['Rapid Wien', 'Austrian Bundesliga', 66],
  ['Southampton', 'Championship', 69], ['Ipswich Town', 'Championship', 69], ['Middlesbrough', 'Championship', 67], ['Coventry City', 'Championship', 67], ['Norwich City', 'Championship', 66], ['Stoke City', 'Championship', 64],
  ['Schalke 04', '2. Bundesliga', 66], ['Hertha Berlin', '2. Bundesliga', 65], ['Kaiserslautern', '2. Bundesliga', 64],
  ['Inter Miami', 'MLS', 71], ['LAFC', 'MLS', 70], ['LA Galaxy', 'MLS', 69], ['Columbus Crew', 'MLS', 68], ['Seattle Sounders', 'MLS', 67],
  ['Al Hilal', 'Saudi Pro League', 77], ['Al Nassr', 'Saudi Pro League', 76], ['Al Ittihad', 'Saudi Pro League', 75],
  ['River Plate', 'Argentine Primera', 73], ['Boca Juniors', 'Argentine Primera', 72], ['Racing Club', 'Argentine Primera', 70],
  ['Flamengo', 'Brasileirão', 75], ['Palmeiras', 'Brasileirão', 75], ['Botafogo', 'Brasileirão', 72], ['Santos', 'Brasileirão', 68],
].map(([name, league, str]) => ({ name, league, str }));

const FLAG_OVERRIDE = {
  England: '\u{1F3F4}\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}',
  Scotland: '\u{1F3F4}\u{E0067}\u{E0062}\u{E0073}\u{E0063}\u{E0074}\u{E007F}',
  Wales: '\u{1F3F4}\u{E0067}\u{E0062}\u{E0077}\u{E006C}\u{E0073}\u{E007F}',
  'Northern Ireland': '\u{1F1EC}\u{1F1E7}',
};
const flagOf = (name, cc) => FLAG_OVERRIDE[name] ||
  String.fromCodePoint(...[...cc.toUpperCase()].map(ch => 127397 + ch.charCodeAt(0)));

// Every FIFA member association (211), with a rough strength rating.
const NATIONS = [
  // UEFA
  ['Albania',70,'UEFA','al'],['Andorra',54,'UEFA','ad'],['Armenia',65,'UEFA','am'],['Austria',78,'UEFA','at'],['Azerbaijan',63,'UEFA','az'],['Belarus',65,'UEFA','by'],['Belgium',81,'UEFA','be'],['Bosnia and Herzegovina',72,'UEFA','ba'],['Bulgaria',67,'UEFA','bg'],['Croatia',82,'UEFA','hr'],['Cyprus',64,'UEFA','cy'],['Czechia',75,'UEFA','cz'],['Denmark',79,'UEFA','dk'],['England',87,'UEFA','gb'],['Estonia',61,'UEFA','ee'],['Faroe Islands',59,'UEFA','fo'],['Finland',69,'UEFA','fi'],['France',89,'UEFA','fr'],['Georgia',71,'UEFA','ge'],['Germany',85,'UEFA','de'],['Gibraltar',52,'UEFA','gi'],['Greece',74,'UEFA','gr'],['Hungary',75,'UEFA','hu'],['Iceland',70,'UEFA','is'],['Israel',68,'UEFA','il'],['Italy',83,'UEFA','it'],['Kazakhstan',63,'UEFA','kz'],['Kosovo',67,'UEFA','xk'],['Latvia',61,'UEFA','lv'],['Liechtenstein',52,'UEFA','li'],['Lithuania',61,'UEFA','lt'],['Luxembourg',65,'UEFA','lu'],['Malta',57,'UEFA','mt'],['Moldova',59,'UEFA','md'],['Montenegro',68,'UEFA','me'],['Netherlands',85,'UEFA','nl'],['North Macedonia',70,'UEFA','mk'],['Northern Ireland',67,'UEFA','gb'],['Norway',78,'UEFA','no'],['Poland',75,'UEFA','pl'],['Portugal',86,'UEFA','pt'],['Republic of Ireland',71,'UEFA','ie'],['Romania',72,'UEFA','ro'],['Russia',72,'UEFA','ru'],['San Marino',48,'UEFA','sm'],['Scotland',73,'UEFA','gb'],['Serbia',76,'UEFA','rs'],['Slovakia',73,'UEFA','sk'],['Slovenia',72,'UEFA','si'],['Spain',89,'UEFA','es'],['Sweden',76,'UEFA','se'],['Switzerland',79,'UEFA','ch'],['Turkey',78,'UEFA','tr'],['Ukraine',76,'UEFA','ua'],['Wales',74,'UEFA','gb'],
  // CONMEBOL
  ['Argentina',88,'CONMEBOL','ar'],['Bolivia',68,'CONMEBOL','bo'],['Brazil',87,'CONMEBOL','br'],['Chile',72,'CONMEBOL','cl'],['Colombia',80,'CONMEBOL','co'],['Ecuador',77,'CONMEBOL','ec'],['Paraguay',74,'CONMEBOL','py'],['Peru',73,'CONMEBOL','pe'],['Uruguay',80,'CONMEBOL','uy'],['Venezuela',72,'CONMEBOL','ve'],
  // CONCACAF
  ['Anguilla',46,'CONCACAF','ai'],['Antigua and Barbuda',56,'CONCACAF','ag'],['Aruba',52,'CONCACAF','aw'],['Bahamas',51,'CONCACAF','bs'],['Barbados',55,'CONCACAF','bb'],['Belize',55,'CONCACAF','bz'],['Bermuda',57,'CONCACAF','bm'],['British Virgin Islands',48,'CONCACAF','vg'],['Canada',75,'CONCACAF','ca'],['Cayman Islands',50,'CONCACAF','ky'],['Costa Rica',68,'CONCACAF','cr'],['Cuba',60,'CONCACAF','cu'],['Curaçao',63,'CONCACAF','cw'],['Dominica',52,'CONCACAF','dm'],['Dominican Republic',61,'CONCACAF','do'],['El Salvador',63,'CONCACAF','sv'],['Grenada',56,'CONCACAF','gd'],['Guatemala',63,'CONCACAF','gt'],['Guyana',59,'CONCACAF','gy'],['Haiti',64,'CONCACAF','ht'],['Honduras',65,'CONCACAF','hn'],['Jamaica',66,'CONCACAF','jm'],['Mexico',77,'CONCACAF','mx'],['Montserrat',50,'CONCACAF','ms'],['Nicaragua',60,'CONCACAF','ni'],['Panama',72,'CONCACAF','pa'],['Puerto Rico',56,'CONCACAF','pr'],['Saint Kitts and Nevis',56,'CONCACAF','kn'],['Saint Lucia',54,'CONCACAF','lc'],['Saint Vincent and the Grenadines',54,'CONCACAF','vc'],['Suriname',62,'CONCACAF','sr'],['Trinidad and Tobago',63,'CONCACAF','tt'],['Turks and Caicos Islands',48,'CONCACAF','tc'],['US Virgin Islands',47,'CONCACAF','vi'],['USA',77,'CONCACAF','us'],
  // CAF
  ['Algeria',76,'CAF','dz'],['Angola',68,'CAF','ao'],['Benin',67,'CAF','bj'],['Botswana',61,'CAF','bw'],['Burkina Faso',71,'CAF','bf'],['Burundi',62,'CAF','bi'],['Cameroon',73,'CAF','cm'],['Cape Verde',70,'CAF','cv'],['Central African Republic',60,'CAF','cf'],['Chad',56,'CAF','td'],['Comoros',64,'CAF','km'],['Congo',65,'CAF','cg'],['DR Congo',72,'CAF','cd'],['Djibouti',52,'CAF','dj'],['Egypt',76,'CAF','eg'],['Equatorial Guinea',67,'CAF','gq'],['Eritrea',53,'CAF','er'],['Eswatini',57,'CAF','sz'],['Ethiopia',61,'CAF','et'],['Gabon',68,'CAF','ga'],['Gambia',67,'CAF','gm'],['Ghana',72,'CAF','gh'],['Guinea',70,'CAF','gn'],['Guinea-Bissau',65,'CAF','gw'],['Ivory Coast',76,'CAF','ci'],['Kenya',65,'CAF','ke'],['Lesotho',59,'CAF','ls'],['Liberia',60,'CAF','lr'],['Libya',64,'CAF','ly'],['Madagascar',66,'CAF','mg'],['Malawi',63,'CAF','mw'],['Mali',74,'CAF','ml'],['Mauritania',64,'CAF','mr'],['Mauritius',54,'CAF','mu'],['Morocco',81,'CAF','ma'],['Mozambique',66,'CAF','mz'],['Namibia',65,'CAF','na'],['Niger',62,'CAF','ne'],['Nigeria',76,'CAF','ng'],['Rwanda',62,'CAF','rw'],['São Tomé and Príncipe',53,'CAF','st'],['Senegal',78,'CAF','sn'],['Seychelles',52,'CAF','sc'],['Sierra Leone',63,'CAF','sl'],['Somalia',53,'CAF','so'],['South Africa',71,'CAF','za'],['South Sudan',55,'CAF','ss'],['Sudan',64,'CAF','sd'],['Tanzania',65,'CAF','tz'],['Togo',64,'CAF','tg'],['Tunisia',74,'CAF','tn'],['Uganda',67,'CAF','ug'],['Zambia',68,'CAF','zm'],['Zimbabwe',64,'CAF','zw'],
  // AFC
  ['Afghanistan',56,'AFC','af'],['Australia',74,'AFC','au'],['Bahrain',65,'AFC','bh'],['Bangladesh',53,'AFC','bd'],['Bhutan',49,'AFC','bt'],['Brunei',50,'AFC','bn'],['Cambodia',53,'AFC','kh'],['China',65,'AFC','cn'],['Chinese Taipei',55,'AFC','tw'],['Guam',50,'AFC','gu'],['Hong Kong',59,'AFC','hk'],['India',61,'AFC','in'],['Indonesia',61,'AFC','id'],['Iran',77,'AFC','ir'],['Iraq',70,'AFC','iq'],['Japan',79,'AFC','jp'],['Jordan',69,'AFC','jo'],['Kuwait',60,'AFC','kw'],['Kyrgyzstan',63,'AFC','kg'],['Laos',52,'AFC','la'],['Lebanon',62,'AFC','lb'],['Macau',49,'AFC','mo'],['Malaysia',60,'AFC','my'],['Maldives',55,'AFC','mv'],['Mongolia',52,'AFC','mn'],['Myanmar',57,'AFC','mm'],['Nepal',54,'AFC','np'],['North Korea',63,'AFC','kp'],['Oman',67,'AFC','om'],['Pakistan',51,'AFC','pk'],['Palestine',64,'AFC','ps'],['Philippines',58,'AFC','ph'],['Qatar',71,'AFC','qa'],['Saudi Arabia',71,'AFC','sa'],['Singapore',57,'AFC','sg'],['South Korea',76,'AFC','kr'],['Sri Lanka',51,'AFC','lk'],['Syria',65,'AFC','sy'],['Tajikistan',62,'AFC','tj'],['Thailand',62,'AFC','th'],['Timor-Leste',48,'AFC','tl'],['Turkmenistan',59,'AFC','tm'],['United Arab Emirates',69,'AFC','ae'],['Uzbekistan',71,'AFC','uz'],['Vietnam',63,'AFC','vn'],['Yemen',55,'AFC','ye'],
  // OFC
  ['American Samoa',44,'OFC','as'],['Cook Islands',46,'OFC','ck'],['Fiji',57,'OFC','fj'],['New Caledonia',56,'OFC','nc'],['New Zealand',68,'OFC','nz'],['Papua New Guinea',53,'OFC','pg'],['Samoa',48,'OFC','ws'],['Solomon Islands',55,'OFC','sb'],['Tahiti',55,'OFC','pf'],['Tonga',46,'OFC','to'],['Vanuatu',53,'OFC','vu'],
].map(([name, str, confed, cc]) => ({ name, str, confed, flag: flagOf(name, cc) }));


// ---------- club badges ----------
// Looks for logos/<club-slug>.png; falls back to an initials badge.
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const initials = name => {
  const words = name.replace(/[^A-Za-zÀ-ÿ ]/g, '').split(' ').filter(Boolean);
  return (words.length === 1 ? words[0][0] : words[0][0] + words[1][0]).toUpperCase();
};
// Club colours: [primary, secondary?]. One colour = solid circle, two = split circle.
const CLUB_COLORS = {
  'Real Madrid': ['#FFFFFF', '#FEBE10'], 'Barcelona': ['#A50044', '#004D98'], 'Atlético Madrid': ['#CB3524', '#FFFFFF'], 'Villarreal': ['#FFE667', '#005187'], 'Real Betis': ['#00954C', '#FFFFFF'], 'Real Sociedad': ['#0067B1', '#FFFFFF'], 'Sevilla': ['#FFFFFF', '#D71920'],
  'Manchester City': ['#6CABDD', '#FFFFFF'], 'Liverpool': ['#C8102E'], 'Arsenal': ['#EF0107', '#FFFFFF'], 'Chelsea': ['#034694'], 'Manchester United': ['#DA291C', '#000000'], 'Newcastle': ['#241F20', '#FFFFFF'], 'Tottenham': ['#FFFFFF', '#132257'], 'Aston Villa': ['#670E36', '#95BFE5'], 'Brighton': ['#0057B8', '#FFFFFF'], 'Crystal Palace': ['#1B458F', '#C4122E'], 'West Ham': ['#7A263A', '#1BB1E7'], 'Sunderland': ['#EB172B', '#FFFFFF'],
  'Bayern Munich': ['#DC052D', '#FFFFFF'], 'Bayer Leverkusen': ['#E32221', '#000000'], 'Borussia Dortmund': ['#FDE100', '#000000'], 'RB Leipzig': ['#FFFFFF', '#DD0741'], 'Eintracht Frankfurt': ['#000000', '#E1000F'], 'Stuttgart': ['#FFFFFF', '#E32219'], 'Hamburger SV': ['#0A3F86', '#FFFFFF'],
  'Inter': ['#0068A8', '#000000'], 'Napoli': ['#12A0D7'], 'AC Milan': ['#FB090B', '#000000'], 'Juventus': ['#000000', '#FFFFFF'], 'Atalanta': ['#1E71B8', '#000000'], 'Roma': ['#8E1F2F', '#F0BC42'], 'Lazio': ['#87D8F7', '#FFFFFF'],
  'Paris Saint-Germain': ['#004170', '#DA291C'], 'Monaco': ['#E7112B', '#FFFFFF'], 'Marseille': ['#FFFFFF', '#2FAEE0'], 'Lille': ['#E01E13', '#24215B'], 'Lyon': ['#FFFFFF', '#1D3C8F'],
  'Benfica': ['#E83030', '#FFFFFF'], 'Porto': ['#00428C', '#FFFFFF'], 'Sporting CP': ['#008057', '#FFFFFF'], 'Braga': ['#E03A3E', '#FFFFFF'],
  'PSV': ['#ED1C24', '#FFFFFF'], 'Ajax': ['#FFFFFF', '#D2122E'], 'Feyenoord': ['#E30613', '#FFFFFF'], 'AZ Alkmaar': ['#E10014', '#FFFFFF'],
  'Celtic': ['#018749', '#FFFFFF'], 'Rangers': ['#1B458F', '#FFFFFF'], 'Aberdeen': ['#E2001A'],
  'Galatasaray': ['#A90432', '#FDB912'], 'Fenerbahçe': ['#FFED00', '#163962'], 'Beşiktaş': ['#000000', '#FFFFFF'],
  'Club Brugge': ['#0067CE', '#000000'], 'Anderlecht': ['#4F2D7F', '#FFFFFF'], 'Genk': ['#0054A6', '#FFFFFF'],
  'RB Salzburg': ['#FFFFFF', '#D00434'], 'Sturm Graz': ['#000000', '#FFFFFF'], 'Rapid Wien': ['#00843D', '#FFFFFF'],
  'Southampton': ['#D71920', '#FFFFFF'], 'Ipswich Town': ['#0044A9', '#FFFFFF'], 'Middlesbrough': ['#E11B22', '#FFFFFF'], 'Coventry City': ['#59CBE8', '#FFFFFF'], 'Norwich City': ['#FFF200', '#00A650'], 'Stoke City': ['#E03A3E', '#FFFFFF'],
  'Schalke 04': ['#004D9D', '#FFFFFF'], 'Hertha Berlin': ['#005CA9', '#FFFFFF'], 'Kaiserslautern': ['#E2001A', '#FFFFFF'],
  'Inter Miami': ['#F7B5CD', '#231F20'], 'LAFC': ['#000000', '#C39E6D'], 'LA Galaxy': ['#00245D', '#FFD200'], 'Columbus Crew': ['#FEDD00', '#000000'], 'Seattle Sounders': ['#5D9741', '#005595'],
  'Al Hilal': ['#0D4EA6', '#FFFFFF'], 'Al Nassr': ['#FFD700', '#1E3A8A'], 'Al Ittihad': ['#FFD100', '#000000'],
  'River Plate': ['#FFFFFF', '#E30613'], 'Boca Juniors': ['#103F79', '#F3B229'], 'Racing Club': ['#6CACE4', '#FFFFFF'],
  'Flamengo': ['#C4161C', '#000000'], 'Palmeiras': ['#006437', '#FFFFFF'], 'Botafogo': ['#000000', '#FFFFFF'], 'Santos': ['#FFFFFF', '#000000'],
};
const clubByName = name => CLUBS.find(c => c.name === name);
function badge(club, cls = '') {
  if (!club) return '';
  const [c1, c2] = CLUB_COLORS[club.name] || ['#334155'];
  const bg = c2 ? `linear-gradient(90deg, ${c1} 50%, ${c2} 50%)` : c1;
  return `<span class="badge ${cls}" style="background:${bg}"><span class="ini">${initials(club.name)}</span><img src="logos/${slug(club.name)}.png" alt="" onerror="this.remove()"></span>`;
}

// ---------- state ----------
let P = null;
let chosenPos = 'ST';
let chosenNation = NATIONS.find(n => n.name === 'USA');

// ---------- setup ----------
function initSetup() {
  renderNationPicker();
  $('#positions').innerHTML = Object.entries(POS)
    .map(([k, v]) => `<button class="pos-btn ${k === chosenPos ? 'active' : ''}" data-pos="${k}">${k}<small>${v.label}</small></button>`).join('');
  $('#positions').onclick = e => {
    const b = e.target.closest('.pos-btn'); if (!b) return;
    chosenPos = b.dataset.pos;
    document.querySelectorAll('.pos-btn').forEach(x => x.classList.toggle('active', x === b));
  };
  $('#start').onclick = startCareer;
  $('#leaguesBtn').onclick = openLeagues;
  $('#leaguesClose').onclick = closeLeagues;
  $('#leaguesModal').onclick = e => { if (e.target.id === 'leaguesModal') closeLeagues(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLeagues(); });
  document.addEventListener('click', e => {
    if (!e.target.closest('#nationPicker')) closeNationList();
  });
}

function renderNationPicker() {
  const sorted = [...NATIONS].sort((a, b) => a.name.localeCompare(b.name));
  $('#nationPicker').innerHTML = `
    <button type="button" class="dd-toggle" id="nationToggle" aria-haspopup="listbox" aria-expanded="false">
      <span class="dd-value"><span class="flag">${chosenNation.flag}</span>${esc(chosenNation.name)}</span>
      <span class="dd-arrow">\u25be</span>
    </button>
    <div class="dd-list" id="nationList" hidden>
      <div class="dd-search"><input id="nationSearch" type="text" placeholder="Search countries..." autocomplete="off"></div>
      <div class="dd-opts" id="nationOpts" role="listbox">
        ${sorted.map(n => `<button type="button" class="dd-opt ${n.name === chosenNation.name ? 'sel' : ''}" role="option" data-nation="${esc(n.name)}"><span class="flag">${n.flag}</span>${esc(n.name)}</button>`).join('')}
      </div>
      <p class="dd-empty" hidden>No countries match.</p>
    </div>`;
  $('#nationToggle').onclick = e => { e.stopPropagation(); toggleNationList(); };
  $('#nationOpts').onclick = e => {
    const o = e.target.closest('.dd-opt'); if (!o) return;
    chosenNation = NATIONS.find(n => n.name === o.dataset.nation);
    renderNationPicker();
  };
  $('#nationSearch').oninput = e => filterNations(e.target.value);
}

function filterNations(q) {
  const term = q.trim().toLowerCase();
  let shown = 0;
  document.querySelectorAll('#nationOpts .dd-opt').forEach(o => {
    const hit = o.dataset.nation.toLowerCase().includes(term);
    o.hidden = !hit;
    if (hit) shown++;
  });
  $('#nationList').querySelector('.dd-empty').hidden = shown > 0;
}

function toggleNationList() {
  const list = $('#nationList'), t = $('#nationToggle');
  const open = list.hidden;
  list.hidden = !open;
  t.setAttribute('aria-expanded', String(open));
  t.classList.toggle('open', open);
  if (open) {
    const inp = $('#nationSearch');
    inp.value = ''; filterNations('');
    const s = list.querySelector('.sel'); if (s) s.scrollIntoView({ block: 'center' });
    inp.focus();
  }
}

function closeNationList() {
  const list = $('#nationList'); if (!list || list.hidden) return;
  list.hidden = true;
  $('#nationToggle').setAttribute('aria-expanded', 'false');
  $('#nationToggle').classList.remove('open');
}

const LEAGUE_COUNTRY = {
  'Premier League': 'England', 'Championship': 'England', 'La Liga': 'Spain', 'Bundesliga': 'Germany', '2. Bundesliga': 'Germany',
  'Serie A': 'Italy', 'Ligue 1': 'France', 'Primeira Liga': 'Portugal', 'Eredivisie': 'Netherlands', 'Scottish Premiership': 'Scotland',
  'Süper Lig': 'Turkey', 'Belgian Pro League': 'Belgium', 'Austrian Bundesliga': 'Austria', 'MLS': 'USA', 'Saudi Pro League': 'Saudi Arabia',
  'Argentine Primera': 'Argentina', 'Brasileirão': 'Brazil',
};
const SECOND_TIER = ['Championship', '2. Bundesliga'];
// League strength order, based on Opta Power Rankings league standings.
const LEAGUE_RANK = ['Premier League', 'La Liga', 'Serie A', 'Bundesliga', 'Ligue 1', 'Primeira Liga', 'Brasileirão', 'Belgian Pro League', 'Eredivisie',
  'Championship', 'Argentine Primera', 'Süper Lig', 'Austrian Bundesliga', 'MLS', '2. Bundesliga', 'Scottish Premiership', 'Saudi Pro League'];
const flagFor = country => (NATIONS.find(n => n.name === country) || {}).flag || '';

function openLeagues() {
  const groups = {};
  const rank = name => LEAGUE_RANK.indexOf(name) + 1;
  const avg = name => -rank(name);
  Object.keys(LEAGUES).forEach(name => (groups[LEAGUE_COUNTRY[name]] = groups[LEAGUE_COUNTRY[name]] || []).push(name));
  const best = country => Math.max(...groups[country].map(avg));
  $('#leaguesList').innerHTML = Object.keys(groups).sort((a, b) => best(b) - best(a)).map(country => {
    const flag = flagFor(country);
    const names = groups[country].sort((a, b) => avg(b) - avg(a));
    return `<div class="lg-region"><h3><span class="flag">${flag}</span>${country}</h3>
      ${names.map(n => {
        const clubs = CLUBS.filter(c => c.league === n).sort((a, b) => b.str - a.str);
        const tier = SECOND_TIER.includes(n) ? '2nd division' : 'Top division';
        return `<details class="lg"><summary><strong><span class="flag">${flag}</span>${n}</strong><span>${tier} · ${clubs.length} clubs · #${rank(n)}</span></summary>
          <ul>${clubs.map(c => `<li><span class="club-cell">${badge(c)}${c.name}</span><b>${c.str}</b></li>`).join('')}</ul></details>`;
      }).join('')}
    </div>`;
  }).join('');
  $('#leaguesModal').hidden = false;
}

function closeLeagues() { const m = $('#leaguesModal'); if (m) m.hidden = true; }

function startCareer() {
  const params = new URLSearchParams({
    name: $('#name').value.trim() || 'Unknown Prospect',
    nation: chosenNation.name,
    pos: chosenPos,
  });
  $('#start').disabled = true;
  const setup = $('#setup');
  setup.classList.add('page-exit');
  setup.addEventListener('animationend', () => { location.href = 'career.html?' + params; }, { once: true });
}

function initCareer() {
  const q = new URLSearchParams(location.search);
  const nation = NATIONS.find(n => n.name === q.get('nation'));
  const pos = q.get('pos');
  if (!nation || !POS[pos]) { location.replace('index.html'); return; }
  const pot = clamp(ri(70, 80) + (Math.random() < .5 ? ri(0, 16) : 0), 70, 96);
  P = {
    name: (q.get('name') || '').trim().slice(0, 30) || 'Unknown Prospect',
    nation, pos, age: 17, year: 2026,
    ovr: ri(56, 64), pot, peak: 0,
    club: pick(CLUBS.filter(c => c.str >= 64 && c.str <= 73)),
    seasons: [], trophies: {}, offers: [], note: null,
    totals: { apps: 0, goals: 0, assists: 0, cs: 0, caps: 0, intlGoals: 0 },
  };
  P.peak = P.ovr;
  render();
  $('#career').classList.add('page-enter');
}

// ---------- simulation ----------
function leagueRank(club, teamStr) {
  const mine = teamStr + rnd(-6, 6);
  return 1 + CLUBS.filter(x => x.league === club.league && x !== club).filter(x => x.str + rnd(-6, 6) > mine).length;
}

function value() {
  const af = P.age <= 21 ? 1.5 : P.age <= 25 ? 1.25 : P.age <= 29 ? 1 : P.age <= 32 ? .6 : .3;
  return Math.max(.1, Math.pow(1.165, P.ovr - 60) * 1.1 * af);
}

function simSeason() {
  const c = P.club, pos = POS[P.pos], L = LEAGUES[c.league], R = L.region;
  const ev = [], honours = [];
  const win = t => { honours.push(t); P.trophies[t] = (P.trophies[t] || 0) + 1; };
  if (P.note) { ev.push(P.note); P.note = null; }

  // playing time
  const gap = P.ovr - c.str;
  let role, apps;
  if (gap >= -3) { role = 'Starter'; apps = ri(34, 50); }
  else if (gap >= -9) { role = 'Rotation'; apps = ri(16, 30); }
  else { role = 'Bench'; apps = ri(3, 14); }

  if (Math.random() < .13) {
    const lost = Math.round(apps * rnd(.25, .55)); apps -= lost;
    ev.push(`🤕 Injury ruled you out for ${lost} matches.`);
    if (Math.random() < .25) { P.ovr = Math.max(40, P.ovr - 2); ev.push('⚠️ It was a serious one — your rating dropped by 2.'); }
  }

  // stats
  const q = clamp((P.ovr - 50) / 38, .15, 1.4) * (.8 + (c.str - 65) / 90);
  const goals = Math.round(apps * pos.g * q * rnd(.7, 1.3));
  const assists = Math.round(apps * pos.a * q * rnd(.7, 1.3));
  const cs = pos.cs ? Math.round(apps * clamp((c.str - 55) / 70, .1, .6) * rnd(.8, 1.2)) : 0;
  const per = (goals + assists) / Math.max(apps, 1);
  const avg = +clamp(6.2 + (P.ovr - 68) / 20 + per * .8 + (pos.cs ? cs / Math.max(apps, 1) * .8 : 0) + rnd(-.2, .2), 5.5, 9.4).toFixed(2);
  const teamStr = c.str + (role === 'Starter' ? clamp(gap, -3, 12) * .3 : 0);

  // league
  const rank = leagueRank(c, teamStr);
  if (rank === 1) { win(c.league); ev.push(`🏆 Won the ${c.league}!`); }
  else ev.push(`📊 Finished ${ord(rank)} in the ${c.league}.`);

  // domestic cup
  if (Math.random() < clamp((teamStr - 62) / 90, .03, .33)) { win(L.cup); ev.push(`🏆 Lifted the ${L.cup}!`); }

  // continental
  let contWon = false;
  if (R && (R !== 'UEFA' || teamStr >= 76)) {
    const comp = CONTINENTAL[R];
    const pool = CLUBS.filter(x => x !== c && LEAGUES[x.league].region === R && (R !== 'UEFA' || x.str >= 76));
    const me = teamStr + rnd(-7, 7);
    const best = Math.max(...pool.map(x => x.str + rnd(-7, 7)));
    if (me > best) { win(comp); contWon = true; ev.push(`🌟 Won the ${comp}!`); }
    else ev.push(`${comp}: knocked out in the ${['group stage', 'round of 16', 'quarter-finals', 'semi-finals', 'final'][clamp(Math.floor((me - best + 16) / 4), 0, 4)]}.`);
  }

  // international
  const n = P.nation, endYear = P.year + 1;
  let caps = 0, ig = 0, intlWon = null;
  if (P.age >= 18 && P.ovr >= n.str - 8) {
    if (!P.debut) { P.debut = true; ev.push(`🎽 Earned your first senior cap for ${n.name}!`); }
    caps = ri(5, 10);
    const t = endYear % 4 === 2 ? 'World Cup' : endYear % 4 === 0 ? CONFED_CUP[n.confed] : null;
    if (t) {
      caps += ri(3, 7);
      const pool = NATIONS.filter(x => x !== n && (t === 'World Cup' || x.confed === n.confed));
      const me = n.str + (P.ovr - n.str) * .2 + rnd(-7, 7);
      const best = Math.max(...pool.map(x => x.str + rnd(-7, 7)));
      if (me > best) { win(t); intlWon = t; ev.push(`🌍 Won the ${endYear} ${t} with ${n.name}!`); }
      else ev.push(`${endYear} ${t}: ${n.name} went out before lifting the trophy.`);
    }
    ig = Math.round(caps * pos.g * .8 * q * rnd(.5, 1.4));
  }

  // individual awards
  const bd = P.ovr + (goals + assists) * .3 + cs * .25 + (rank === 1 && R ? 5 : 0)
    + (contWon ? (R === 'UEFA' ? 10 : 3) : 0) + (intlWon === 'World Cup' ? 12 : intlWon ? 6 : 0) + rnd(-4, 4);
  if (P.ovr >= 85 && bd >= 118) { win("Ballon d'Or"); ev.push("🥇 You won the Ballon d'Or!"); }
  else if (P.ovr >= 82 && bd >= 105) ev.push("🎖️ Ballon d'Or nominee — finished in the top 10.");
  if (P.age <= 21 && P.ovr >= 78 && avg >= 7.2 && !P.trophies['Golden Boy']) { win('Golden Boy'); ev.push('✨ Named Golden Boy — best young player in the world.'); }
  if (goals >= 27 && R === 'UEFA') { win('Golden Boot'); ev.push(`👟 League top scorer with ${goals} goals!`); }

  // record
  const t = P.totals;
  t.apps += apps; t.goals += goals; t.assists += assists; t.cs += cs; t.caps += caps; t.intlGoals += ig;
  const ovrBefore = P.ovr;

  // progression
  let grow;
  if (P.age <= 20) grow = ri(2, 7);
  else if (P.age <= 23) grow = ri(1, 5);
  else if (P.age <= 27) grow = ri(-1, 3);
  else if (P.age <= 30) grow = ri(-2, 1);
  else if (P.age <= 33) grow = ri(-4, 0);
  else grow = ri(-6, -2);
  if (role === 'Starter' && P.age <= 24) grow += 1;
  if (role === 'Bench' && P.age <= 23) grow -= 1;
  if (grow > 0) grow = Math.min(grow, Math.max(0, P.pot - P.ovr));
  P.ovr = clamp(P.ovr + grow, 40, 99);
  P.peak = Math.max(P.peak, P.ovr);

  P.seasons.push({ label: seasonLabel(P.year), age: P.age, club: c.name, role, ovr: ovrBefore, change: P.ovr - ovrBefore, apps, goals, assists, cs, avg, caps, ig, honours, events: ev });

  P.age++; P.year++;
  P.forcedRetire = P.age >= 40 || (P.age >= 34 && P.ovr < 64);
  P.offers = P.forcedRetire ? [] : genOffers(avg);
  render();
}

function genOffers(avg) {
  if (Math.random() < .2) return [];
  const lo = P.ovr - 7, hi = P.ovr + (avg >= 7.4 ? 6 : 3);
  let pool = CLUBS.filter(c => c !== P.club && c.str >= lo && c.str <= hi);
  if (P.age >= 31) pool = pool.concat(CLUBS.filter(c => c !== P.club && ['MLS', 'Saudi Pro League'].includes(c.league)));
  pool = [...new Set(shuffle(pool))].slice(0, ri(1, 3));
  return pool.map(club => ({ club, fee: P.age >= 33 ? 0 : value() * rnd(.85, 1.35) }));
}

function takeOffer(i) {
  const o = P.offers[i];
  P.note = `✍️ Signed for ${o.club.name}${o.fee ? ` in a ${money(o.fee)} transfer` : ' on a free transfer'}.`;
  P.club = o.club;
  simSeason();
}

function retire() {
  P.retired = true;
  render();
}

// ---------- rendering ----------
function potLabel() {
  const p = P.pot;
  return p >= 90 ? '★★★★★' : p >= 85 ? '★★★★' : p >= 80 ? '★★★' : p >= 75 ? '★★' : '★';
}

function render() {
  const c = P.club, pos = POS[P.pos], t = P.totals;
  $('#playerCard').innerHTML = `
    <div class="ovr">${P.ovr}</div><div class="pos-tag">${P.pos}</div>
    <h2>${esc(P.name)}</h2>
    <div class="meta"><span class="flag">${P.nation.flag}</span>${P.nation.name} · Age ${P.age}</div>
    <dl>
      <div><dt>Club</dt><dd>${P.retired ? 'Retired' : `<span class="club-cell">${badge(c)}${c.name}</span>`}</dd></div>
      <div><dt>League</dt><dd>${P.retired ? '—' : c.league}</dd></div>
      <div><dt>Potential</dt><dd>${potLabel()}</dd></div>
      <div><dt>Market value</dt><dd>${P.retired ? '—' : money(value())}</dd></div>
      <div><dt>Appearances</dt><dd>${t.apps}</dd></div>
      <div><dt>Goals / Assists</dt><dd>${t.goals} / ${t.assists}</dd></div>
      ${pos.cs ? `<div><dt>Clean sheets</dt><dd>${t.cs}</dd></div>` : ''}
      <div><dt>Caps (goals)</dt><dd>${t.caps} (${t.intlGoals})</dd></div>
    </dl>`;

  renderPanel();
  renderTrophies();
  renderHistory();
  if (P.retired) renderEnding();
}

function renderPanel() {
  const p = $('#seasonPanel'), pos = POS[P.pos];
  if (P.retired) { p.innerHTML = '<h3>Career over</h3><p class="muted">Thanks for playing.</p>'; return; }
  const last = P.seasons[P.seasons.length - 1];
  let html = '';
  if (last) {
    const ch = last.change > 0 ? `<b class="up">+${last.change}</b>` : last.change < 0 ? `<b class="down">${last.change}</b>` : '<b>0</b>';
    html += `<h3>${last.label} · ${last.club} <span class="muted">(${last.role})</span></h3>
      <div class="tiles">
        <div class="tile"><b>${last.apps}</b><span>Apps</span></div>
        <div class="tile"><b>${last.goals}</b><span>Goals</span></div>
        <div class="tile"><b>${last.assists}</b><span>Assists</span></div>
        ${pos.cs ? `<div class="tile"><b>${last.cs}</b><span>Clean sheets</span></div>` : ''}
        <div class="tile"><b>${last.avg}</b><span>Avg rating</span></div>
        <div class="tile">${ch}<span>OVR change</span></div>
      </div>
      <ul class="events">${last.events.map(e => `<li>${e}</li>`).join('')}</ul>`;
  } else {
    html += `<h3>Welcome to ${P.club.name}</h3>
      <p class="muted">You're a 17-year-old ${pos.label.toLowerCase()} from ${P.nation.name}, just signed to your first pro contract in the ${P.club.league}. Every season you'll play, develop, and decide where your career goes next.</p>`;
  }

  html += `<div class="next"><h4>${seasonLabel(P.year)} season · Age ${P.age}</h4>`;
  if (P.forcedRetire) {
    html += `<p class="muted">Your body is telling you it's time. No clubs are calling anymore.</p>
      <div class="actions"><button id="retireBtn" class="primary">Retire</button></div>`;
  } else {
    if (P.offers.length) {
      html += `<p class="muted">Transfer offers on the table:</p><div class="offers">${P.offers.map((o, i) => `
        <button class="offer" data-i="${i}"><strong class="club-cell">${badge(o.club)}${o.club.name}</strong><span>${o.club.league} · Team rating ${o.club.str}</span>
        <span>${o.fee ? `Fee: ${money(o.fee)}` : 'Free transfer'}</span><em>Sign & play season →</em></button>`).join('')}</div>`;
    } else if (last) {
      html += '<p class="muted">No transfer offers this summer.</p>';
    }
    html += `<div class="actions"><button id="simBtn" class="primary">${last ? `Stay at ${P.club.name} & play season` : 'Kick off first season'}</button>
      ${P.age >= 30 ? '<button id="retireBtn" class="ghost">Retire</button>' : ''}</div>`;
  }
  html += '</div>';
  p.innerHTML = html;

  const sim = $('#simBtn'); if (sim) sim.onclick = simSeason;
  const ret = $('#retireBtn'); if (ret) ret.onclick = retire;
  p.querySelectorAll('.offer').forEach(b => b.onclick = () => takeOffer(+b.dataset.i));
}

function renderTrophies() {
  const entries = Object.entries(P.trophies).sort((a, b) => b[1] - a[1]);
  $('#trophies').innerHTML = entries.length
    ? entries.map(([n, c]) => `<div class="trophy"><span class="count">${c}×</span>${n}</div>`).join('')
    : '<p class="muted">No trophies yet.</p>';
}

function renderHistory() {
  const cs = POS[P.pos].cs;
  const rows = P.seasons.map(s => `<tr><td>${s.label}</td><td>${s.age}</td><td><span class="club-cell">${badge(clubByName(s.club))}${s.club}</span></td><td>${s.ovr}</td><td>${s.apps}</td><td>${s.goals}</td><td>${s.assists}</td>${cs ? `<td>${s.cs}</td>` : ''}<td>${s.avg}</td><td>${s.caps}</td><td class="hon">${s.honours.join(', ')}</td></tr>`).join('');
  $('#history').innerHTML = `<thead><tr><th>Season</th><th>Age</th><th>Club</th><th>OVR</th><th>Apps</th><th>G</th><th>A</th>${cs ? '<th>CS</th>' : ''}<th>Avg</th><th>Caps</th><th>Honours</th></tr></thead>
    <tbody>${rows || `<tr><td colspan="11" class="muted">No seasons played yet.</td></tr>`}</tbody>`;
}

function renderEnding() {
  const t = P.totals, bd = P.trophies["Ballon d'Or"] || 0;
  const trophyCount = Object.entries(P.trophies).filter(([n]) => !['Golden Boy', 'Golden Boot', "Ballon d'Or"].includes(n)).reduce((s, [, c]) => s + c, 0);
  const legacy = bd >= 2 || P.peak >= 92 ? 'All-Time Great' : bd >= 1 || P.peak >= 87 ? 'World Class Legend' : P.peak >= 82 ? 'Top-Flight Star' : P.peak >= 75 ? 'Solid Professional' : 'Journeyman';
  const clubs = [...new Set(P.seasons.map(s => s.club))];
  const e = $('#ending');
  e.hidden = false;
  e.innerHTML = `<p class="muted">${esc(P.name)} retired at ${P.age} after ${P.seasons.length} seasons</p>
    <div class="legacy">${legacy}</div>
    <p class="muted">Clubs: ${clubs.join(' → ')}</p>
    <div class="tiles">
      <div class="tile"><b>${P.peak}</b><span>Peak OVR</span></div>
      <div class="tile"><b>${t.apps}</b><span>Apps</span></div>
      <div class="tile"><b>${t.goals}</b><span>Goals</span></div>
      <div class="tile"><b>${t.assists}</b><span>Assists</span></div>
      <div class="tile"><b>${t.caps}</b><span>Caps</span></div>
      <div class="tile"><b>${trophyCount}</b><span>Team trophies</span></div>
      <div class="tile"><b>${bd}</b><span>Ballon d'Ors</span></div>
    </div>
    <button class="primary" onclick="location.href='index.html'">Start a new career</button>`;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

if ($('#setup')) initSetup(); else initCareer();
