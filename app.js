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
const money = v => v >= 1 ? `€${v.toFixed(1)}M` : v >= .01 ? `€${Math.round(v * 1000)}K` : `€${Math.round(v * 1e6).toLocaleString()}`;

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
  'Liga MX': { cup: 'Leagues Cup', region: 'CONCACAF' },
  'J1 League': { cup: "Emperor's Cup", region: 'AFC' },
  'K League 1': { cup: 'Korea Cup', region: 'AFC' },
  'Ekstraklasa': { cup: 'Polish Cup', region: 'UEFA' },
  'Serie B': { cup: 'Coppa Italia', region: null },
  'Segunda División': { cup: 'Copa del Rey', region: null },
  'Ligue 2': { cup: 'Coupe de France', region: null },
  'Eerste Divisie': { cup: 'KNVB Cup', region: null },
  'Liga Portugal 2': { cup: 'Taça de Portugal', region: null },
  'Challenger Pro League': { cup: 'Belgian Cup', region: null },
  'Scottish Championship': { cup: 'Scottish Cup', region: null },
  'NCAA Division I': { cup: 'College Cup', region: null, college: true },
  'Swiss Super League': { cup: 'Swiss Cup', region: 'UEFA' },
  'Greek Super League': { cup: 'Greek Cup', region: 'UEFA' },
  'Danish Superliga': { cup: 'Danish Cup', region: 'UEFA' },
  'Eliteserien': { cup: 'Norwegian Cup', region: 'UEFA' },
  'Czech First League': { cup: 'Czech Cup', region: 'UEFA' },
  'Croatian HNL': { cup: 'Croatian Cup', region: 'UEFA' },
  'Chinese Super League': { cup: 'Chinese FA Cup', region: 'AFC' },
  'A-League Men': { cup: 'Australia Cup', region: 'AFC' },
  'Qatar Stars League': { cup: 'Emir Cup', region: 'AFC' },
  'Ukrainian Premier League': { cup: 'Ukrainian Cup', region: 'UEFA' },
  'Hungarian NB I': { cup: 'Magyar Kupa', region: 'UEFA' },
  'Veikkausliiga': { cup: 'Finnish Cup', region: 'UEFA' },
  'Categoría Primera A': { cup: 'Copa Colombia', region: 'CONMEBOL' },
  'League One': { cup: 'FA Cup', region: null },
  '3. Liga': { cup: 'DFB-Pokal', region: null },
  'Brasileirão Série B': { cup: 'Copa do Brasil', region: null },
  'Primera Nacional': { cup: 'Copa Argentina', region: null },
  'Botola Pro': { cup: 'Moroccan Throne Cup', region: 'CAF' },
  'Egyptian Premier League': { cup: 'Egypt Cup', region: 'CAF' },
  'Betway Premiership': { cup: 'Nedbank Cup', region: 'CAF' },
  'Uruguayan Primera División': { cup: 'Copa Uruguay', region: 'CONMEBOL' },
  'Chilean Primera División': { cup: 'Copa Chile', region: 'CONMEBOL' },
  'Slovak Super Liga': { cup: 'Slovak Cup', region: 'UEFA' },
  'TFF 1. Lig': { cup: 'Turkish Cup', region: null },
  'Austrian 2. Liga': { cup: 'Austrian Cup', region: null },
  'Super League 2': { cup: 'Greek Cup', region: null },
  'Allsvenskan': { cup: 'Svenska Cupen', region: 'UEFA' },
  'Liga I': { cup: 'Cupa României', region: 'UEFA' },
  'Serbian SuperLiga': { cup: 'Serbian Cup', region: 'UEFA' },
  'League Two': { cup: 'FA Cup', region: null },
  'Primera Federación G1': { cup: 'Copa del Rey', region: null },
  'Primera Federación G2': { cup: 'Copa del Rey', region: null },
  'Serie C Girone C': { cup: 'Coppa Italia Serie C', region: null },
  'Ligue 3': { cup: 'Coupe de France', region: null },
  'Liga 3': { cup: 'Taça de Portugal', region: null },
  'Scottish League One': { cup: 'Scottish Cup', region: null },
  'Brasileirão Série C': { cup: 'Copa do Brasil', region: null },
  'USL Championship': { cup: 'U.S. Open Cup', region: null },
  'Liga de Expansión MX': { cup: 'Copa MX', region: null },
  'J2 League': { cup: 'Emperor\'s Cup', region: null },
  'J3 League': { cup: 'Emperor\'s Cup', region: null },
  'K League 2': { cup: 'Korea Cup', region: null },
  'China League One': { cup: 'Chinese FA Cup', region: null },
  'Saudi First Division': { cup: 'King\'s Cup', region: null },
  'I liga': { cup: 'Polish Cup', region: null },
  'Swiss Challenge League': { cup: 'Swiss Cup', region: null },
  'Danish 1st Division': { cup: 'Danish Cup', region: null },
  'Norwegian First Division': { cup: 'Norwegian Cup', region: null },
  'Superettan': { cup: 'Svenska Cupen', region: null },
  'Czech National League': { cup: 'Czech Cup', region: null },
  'Croatian First League': { cup: 'Croatian Cup', region: null },
  'Serbian First League': { cup: 'Serbian Cup', region: null },
  'Liga II': { cup: 'Cupa României', region: null },
  'Hungarian NB II': { cup: 'Magyar Kupa', region: null },
  'Slovak 2. Liga': { cup: 'Slovak Cup', region: null },
  'Ukrainian First League': { cup: 'Ukrainian Cup', region: null },
  'Ykkösliiga': { cup: 'Finnish Cup', region: null },
  'Categoría Primera B': { cup: 'Copa Colombia', region: null },
  'Primera B de Chile': { cup: 'Copa Chile', region: null },
};

const CONFED_CUP = { UEFA: 'Euros', CONMEBOL: 'Copa América', CAF: 'AFCON', AFC: 'Asian Cup', CONCACAF: 'Gold Cup', OFC: 'OFC Nations Cup' };

// Every club in each league, 2026/27 season: [name, team overall (EA FC scale), primary colour, secondary colour?]
const CLUB_DATA = {
  "Premier League": [["Arsenal", 84, "#EF0107", "#FFFFFF"], ["Liverpool", 84, "#C8102E"], ["Manchester City", 84, "#6CABDD", "#FFFFFF"], ["Chelsea", 81, "#034694"], ["Newcastle", 79, "#241F20", "#FFFFFF"], ["Aston Villa", 79, "#670E36", "#95BFE5"], ["Manchester United", 79, "#DA291C", "#000000"], ["Tottenham", 78, "#FFFFFF", "#132257"], ["Brighton", 77, "#0057B8", "#FFFFFF"], ["Crystal Palace", 76, "#1B458F", "#C4122E"], ["Nottingham Forest", 76, "#DD0000", "#FFFFFF"], ["Bournemouth", 76, "#DA291C", "#000000"], ["Brentford", 76, "#E30613", "#FFFFFF"], ["Fulham", 75, "#FFFFFF", "#000000"], ["Everton", 75, "#003399", "#FFFFFF"], ["Leeds United", 73, "#FFFFFF", "#1D428A"], ["Sunderland", 73, "#EB172B", "#FFFFFF"], ["Coventry City", 72, "#59CBE8", "#FFFFFF"], ["Ipswich Town", 72, "#0044A9", "#FFFFFF"], ["Hull City", 71, "#F5A12D", "#000000"]],
  "Championship": [["West Ham", 73, "#7A263A", "#1BB1E7"], ["Wolves", 72, "#FDB913", "#231F20"], ["Burnley", 71, "#6C1D45", "#99D6EA"], ["Southampton", 70, "#D71920", "#FFFFFF"], ["Middlesbrough", 69, "#E11B22", "#FFFFFF"], ["Sheffield United", 69, "#EE2737", "#FFFFFF"], ["West Brom", 69, "#122F67", "#FFFFFF"], ["Norwich City", 68, "#FFF200", "#00A650"], ["Wrexham", 68, "#C8102E", "#FFFFFF"], ["Birmingham City", 68, "#0000FF", "#FFFFFF"], ["Millwall", 67, "#001D5E", "#FFFFFF"], ["Watford", 67, "#FBEE23", "#ED2127"], ["Bristol City", 67, "#E21836", "#FFFFFF"], ["Blackburn Rovers", 67, "#009EE0", "#FFFFFF"], ["Preston North End", 67, "#FFFFFF", "#00205B"], ["QPR", 67, "#1D5BA4", "#FFFFFF"], ["Swansea City", 67, "#FFFFFF", "#121212"], ["Stoke City", 66, "#E03A3E", "#FFFFFF"], ["Derby County", 66, "#FFFFFF", "#000000"], ["Portsmouth", 66, "#001489", "#FFFFFF"], ["Charlton Athletic", 65, "#D4021D", "#FFFFFF"], ["Cardiff City", 65, "#0070B5", "#FFFFFF"], ["Bolton Wanderers", 65, "#FFFFFF", "#263C7E"], ["Lincoln City", 65, "#E30613", "#FFFFFF"]],
  "La Liga": [["Real Madrid", 85, "#FFFFFF", "#FEBE10"], ["Barcelona", 84, "#A50044", "#004D98"], ["Atlético Madrid", 80, "#CB3524", "#FFFFFF"], ["Villarreal", 77, "#FFE667", "#005187"], ["Athletic Club", 77, "#EE2523", "#FFFFFF"], ["Real Betis", 76, "#00954C", "#FFFFFF"], ["Real Sociedad", 75, "#0067B1", "#FFFFFF"], ["Celta Vigo", 74, "#8AC3EE", "#FFFFFF"], ["Sevilla", 73, "#FFFFFF", "#D71920"], ["Valencia", 73, "#FFFFFF", "#000000"], ["Osasuna", 73, "#D91A21", "#0A346F"], ["Rayo Vallecano", 73, "#FFFFFF", "#E53027"], ["Getafe", 72, "#005999", "#FFFFFF"], ["Espanyol", 72, "#007FC8", "#FFFFFF"], ["Alavés", 71, "#0761AF", "#FFFFFF"], ["Elche", 71, "#FFFFFF", "#05642C"], ["Levante", 71, "#B4053F", "#004D98"], ["Deportivo La Coruña", 71, "#0047AB", "#FFFFFF"], ["Málaga", 70, "#0080C6", "#FFFFFF"], ["Racing Santander", 70, "#FFFFFF", "#00843D"]],
  "Bundesliga": [["Bayern Munich", 84, "#DC052D", "#FFFFFF"], ["Bayer Leverkusen", 80, "#E32221", "#000000"], ["Borussia Dortmund", 80, "#FDE100", "#000000"], ["RB Leipzig", 78, "#FFFFFF", "#DD0741"], ["Stuttgart", 77, "#FFFFFF", "#E32219"], ["Eintracht Frankfurt", 76, "#000000", "#E1000F"], ["Freiburg", 75, "#E2001A", "#FFFFFF"], ["Hoffenheim", 75, "#1961B5", "#FFFFFF"], ["Mainz", 73, "#C3141E", "#FFFFFF"], ["Borussia Mönchengladbach", 73, "#FFFFFF", "#00A650"], ["Werder Bremen", 73, "#1D9053", "#FFFFFF"], ["Augsburg", 73, "#BA3733", "#46714D"], ["Union Berlin", 73, "#EB1923", "#FFFFFF"], ["Köln", 72, "#FFFFFF", "#ED1C24"], ["Hamburger SV", 72, "#0A3F86", "#FFFFFF"], ["Schalke 04", 71, "#004D9D", "#FFFFFF"], ["Paderborn", 70, "#005CA9", "#000000"], ["Elversberg", 69, "#000000", "#FFFFFF"]],
  "2. Bundesliga": [["Wolfsburg", 71, "#65B32E", "#FFFFFF"], ["St. Pauli", 70, "#624839", "#FFFFFF"], ["Heidenheim", 69, "#E2001A", "#003B79"], ["Hannover 96", 69, "#C0002B", "#000000"], ["Hertha Berlin", 68, "#005CA9", "#FFFFFF"], ["Kaiserslautern", 67, "#E2001A", "#FFFFFF"], ["Nürnberg", 67, "#AA1124", "#000000"], ["Darmstadt", 67, "#004E9E", "#FFFFFF"], ["Bochum", 67, "#005CA9", "#FFFFFF"], ["Karlsruher SC", 67, "#00468C", "#FFFFFF"], ["Holstein Kiel", 67, "#005CA9", "#E3001B"], ["Magdeburg", 67, "#005CA9", "#FFFFFF"], ["Greuther Fürth", 66, "#009933", "#FFFFFF"], ["Arminia Bielefeld", 66, "#004E95", "#000000"], ["Dynamo Dresden", 66, "#FFE500", "#000000"], ["Eintracht Braunschweig", 65, "#FFE500", "#0E59A0"], ["Osnabrück", 65, "#5B2C83", "#FFFFFF"], ["Energie Cottbus", 65, "#E2001A", "#FFFFFF"]],
  "Serie A": [["Inter", 82, "#0068A8", "#000000"], ["Napoli", 80, "#12A0D7"], ["AC Milan", 80, "#FB090B", "#000000"], ["Juventus", 80, "#000000", "#FFFFFF"], ["Roma", 78, "#8E1F2F", "#F0BC42"], ["Como", 78, "#0D3F7A", "#FFFFFF"], ["Atalanta", 78, "#1E71B8", "#000000"], ["Lazio", 76, "#87D8F7", "#FFFFFF"], ["Bologna", 76, "#A21C26", "#1A2F48"], ["Fiorentina", 75, "#482E92", "#FFFFFF"], ["Torino", 73, "#8A1E03", "#FFFFFF"], ["Udinese", 73, "#000000", "#FFFFFF"], ["Genoa", 72, "#A61E2D", "#002D62"], ["Sassuolo", 72, "#00A752", "#000000"], ["Cagliari", 71, "#AA1B2D", "#002350"], ["Parma", 71, "#FFD200", "#1B4094"], ["Lecce", 71, "#FFD700", "#DA291C"], ["Venezia", 71, "#000000", "#F68B1F"], ["Frosinone", 70, "#FFE500", "#1A3D8F"], ["Monza", 70, "#E2001A", "#FFFFFF"]],
  "Ligue 1": [["Paris Saint-Germain", 83, "#004170", "#DA291C"], ["Marseille", 77, "#FFFFFF", "#2FAEE0"], ["Monaco", 77, "#E7112B", "#FFFFFF"], ["Lille", 76, "#E01E13", "#24215B"], ["Lens", 76, "#FFD100", "#E2001A"], ["Lyon", 76, "#FFFFFF", "#1D3C8F"], ["Strasbourg", 75, "#009FE3", "#FFFFFF"], ["Nice", 74, "#E2001A", "#000000"], ["Rennes", 74, "#E2001A", "#000000"], ["Brest", 73, "#E2001A", "#FFFFFF"], ["Toulouse", 73, "#5B2C83", "#FFFFFF"], ["Paris FC", 72, "#002E5D", "#FFFFFF"], ["Auxerre", 71, "#FFFFFF", "#0055A4"], ["Angers", 71, "#000000", "#FFFFFF"], ["Le Havre", 71, "#2E9FD9", "#002F6C"], ["Lorient", 71, "#FF7F00", "#000000"], ["Troyes", 70, "#005BAC", "#FFFFFF"], ["Le Mans", 69, "#E2001A", "#FFD100"]],
  "Primeira Liga": [["Benfica", 78, "#E83030", "#FFFFFF"], ["Porto", 78, "#00428C", "#FFFFFF"], ["Sporting CP", 78, "#008057", "#FFFFFF"], ["Braga", 74, "#E03A3E", "#FFFFFF"], ["Vitória Guimarães", 71, "#FFFFFF", "#000000"], ["Famalicão", 71, "#13284B", "#FFFFFF"], ["Gil Vicente", 70, "#E2001A", "#002D72"], ["Santa Clara", 69, "#E2001A", "#FFFFFF"], ["Moreirense", 69, "#006F3C", "#FFFFFF"], ["Rio Ave", 69, "#00813A", "#FFFFFF"], ["Estoril", 69, "#FFE500", "#0055A4"], ["Casa Pia", 68, "#000000", "#FFFFFF"], ["Arouca", 68, "#FFE500", "#003B7C"], ["Estrela Amadora", 67, "#E2001A", "#00813A"], ["Alverca", 67, "#E2001A", "#FFFFFF"], ["Nacional", 67, "#000000", "#FFFFFF"], ["Marítimo", 67, "#E2001A", "#00813A"], ["Académico de Viseu", 66, "#000000", "#FFFFFF"]],
  "Eredivisie": [["PSV", 76, "#ED1C24", "#FFFFFF"], ["Ajax", 76, "#FFFFFF", "#D2122E"], ["Feyenoord", 76, "#E30613", "#FFFFFF"], ["AZ Alkmaar", 73, "#E10014", "#FFFFFF"], ["Twente", 72, "#E2001A", "#FFFFFF"], ["Utrecht", 72, "#E2001A", "#FFFFFF"], ["NEC", 71, "#E2001A", "#00843D"], ["Go Ahead Eagles", 70, "#E2001A", "#FFE500"], ["Heerenveen", 69, "#005CA9", "#FFFFFF"], ["Sparta Rotterdam", 69, "#E2001A", "#FFFFFF"], ["Groningen", 69, "#00843D", "#FFFFFF"], ["Fortuna Sittard", 68, "#FFE500", "#00843D"], ["PEC Zwolle", 68, "#005CA9", "#FFFFFF"], ["ADO Den Haag", 67, "#FFE500", "#00843D"], ["Excelsior", 67, "#E2001A", "#000000"], ["Telstar", 66, "#FFFFFF", "#E2001A"], ["Cambuur", 66, "#FFE500", "#005CA9"], ["Willem II", 66, "#E2001A", "#002D72"]],
  "Scottish Premiership": [["Celtic", 73, "#018749", "#FFFFFF"], ["Rangers", 71, "#1B458F", "#FFFFFF"], ["Hearts", 69, "#8D1B3D", "#FFFFFF"], ["Hibernian", 68, "#005C2E", "#FFFFFF"], ["Aberdeen", 67, "#E2001A"], ["Motherwell", 66, "#FFB81C", "#7A1E2C"], ["Dundee United", 66, "#F47920", "#000000"], ["Falkirk", 65, "#002D62", "#FFFFFF"], ["Kilmarnock", 65, "#005CA9", "#FFFFFF"], ["St Mirren", 65, "#000000", "#FFFFFF"], ["Dundee", 64, "#002D62", "#FFFFFF"], ["St Johnstone", 63, "#005CA9", "#FFFFFF"]],
  "Süper Lig": [["Galatasaray", 76, "#A90432", "#FDB912"], ["Fenerbahçe", 76, "#FFED00", "#163962"], ["Beşiktaş", 73, "#000000", "#FFFFFF"], ["Trabzonspor", 73, "#7A1E3D", "#4FB1E5"], ["Başakşehir", 71, "#F37021", "#002D62"], ["Samsunspor", 71, "#E2001A", "#FFFFFF"], ["Göztepe", 70, "#FFE500", "#E2001A"], ["Kasımpaşa", 69, "#003D7C", "#FFFFFF"], ["Eyüpspor", 69, "#5B2C83", "#FFE500"], ["Alanyaspor", 69, "#F37021", "#00843D"], ["Konyaspor", 68, "#00843D", "#FFFFFF"], ["Gaziantep", 68, "#E2001A", "#000000"], ["Rizespor", 68, "#00843D", "#005CA9"], ["Kocaelispor", 68, "#00843D", "#000000"], ["Gençlerbirliği", 67, "#E2001A", "#000000"], ["Erzurumspor", 67, "#005CA9", "#FFFFFF"], ["Amedspor", 67, "#E2001A", "#00843D"], ["Çorum", 66, "#E2001A", "#000000"]],
  "Belgian Pro League": [["Club Brugge", 74, "#0067CE", "#000000"], ["Union SG", 73, "#FFE500", "#005CA9"], ["Anderlecht", 71, "#4F2D7F", "#FFFFFF"], ["Gent", 71, "#005CA9", "#FFFFFF"], ["Genk", 71, "#0054A6", "#FFFFFF"], ["Antwerp", 70, "#E2001A", "#FFFFFF"], ["Standard Liège", 69, "#E2001A", "#FFFFFF"], ["Mechelen", 69, "#FFE500", "#E2001A"], ["Sint-Truiden", 69, "#FFE500", "#005CA9"], ["Westerlo", 68, "#FFE500", "#005CA9"], ["Charleroi", 68, "#000000", "#FFFFFF"], ["OH Leuven", 67, "#00843D", "#FFFFFF"], ["Cercle Brugge", 67, "#00843D", "#000000"], ["Zulte Waregem", 67, "#E2001A", "#00843D"], ["La Louvière", 66, "#00843D", "#FFFFFF"], ["Beveren", 66, "#FFE500", "#005CA9"], ["Kortrijk", 66, "#E2001A", "#FFFFFF"], ["Lommel", 65, "#00843D", "#FFFFFF"]],
  "Austrian Bundesliga": [["RB Salzburg", 73, "#FFFFFF", "#D00434"], ["Sturm Graz", 71, "#000000", "#FFFFFF"], ["Rapid Wien", 69, "#00843D", "#FFFFFF"], ["Austria Wien", 69, "#5B2C83", "#FFFFFF"], ["LASK", 69, "#000000", "#FFFFFF"], ["Wolfsberger AC", 68, "#000000", "#FFFFFF"], ["Hartberg", 67, "#005CA9", "#FFFFFF"], ["Grazer AK", 66, "#E2001A", "#FFFFFF"], ["SV Ried", 66, "#000000", "#00843D"], ["Altach", 65, "#000000", "#FFE500"], ["WSG Tirol", 65, "#00843D", "#FFFFFF"], ["Austria Lustenau", 65, "#00843D", "#FFFFFF"]],
  "MLS": [["Inter Miami", 71, "#F7B5CD", "#231F20"], ["LAFC", 71, "#000000", "#C39E6D"], ["Columbus Crew", 69, "#FEDD00", "#000000"], ["FC Cincinnati", 69, "#F05323", "#263B80"], ["Philadelphia Union", 69, "#071B2C", "#B19B69"], ["Vancouver Whitecaps", 69, "#00245E", "#9DC2EA"], ["LA Galaxy", 69, "#00245D", "#FFD200"], ["Seattle Sounders", 69, "#5D9741", "#005595"], ["San Diego FC", 69, "#00205B", "#F0C68C"], ["Minnesota United", 68, "#8CD2F4", "#231F20"], ["Nashville SC", 68, "#ECE83A", "#1F1646"], ["Orlando City", 68, "#633492", "#FFFFFF"], ["Charlotte FC", 67, "#1A85C8", "#000000"], ["New York City FC", 67, "#6CACE4", "#041E42"], ["New York Red Bulls", 67, "#ED1E36", "#FFFFFF"], ["Atlanta United", 67, "#80000A", "#000000"], ["Portland Timbers", 67, "#004812", "#D69A00"], ["Chicago Fire", 67, "#AF2626", "#141946"], ["Austin FC", 67, "#00B140", "#000000"], ["Houston Dynamo", 67, "#F68712", "#101820"], ["Real Salt Lake", 67, "#B30838", "#013A81"], ["Colorado Rapids", 67, "#960A2C", "#9CC3E5"], ["FC Dallas", 67, "#E81F3E", "#2A4076"], ["D.C. United", 66, "#000000", "#EF3E42"], ["New England Revolution", 66, "#0A2240", "#CE0E2D"], ["San Jose Earthquakes", 66, "#0067B1", "#000000"], ["Sporting Kansas City", 66, "#93B1D7", "#002F65"], ["St. Louis City", 66, "#DD004A", "#0A1E2C"], ["Toronto FC", 66, "#B81137", "#455560"], ["CF Montréal", 65, "#000000", "#0033A1"]],
  "Saudi Pro League": [["Al Hilal", 76, "#0D4EA6", "#FFFFFF"], ["Al Nassr", 75, "#FFD700", "#1E3A8A"], ["Al Ittihad", 74, "#FFD100", "#000000"], ["Al Ahli", 74, "#00843D", "#FFFFFF"], ["Al Qadsiah", 72, "#E2001A", "#FFE500"], ["Al Ettifaq", 71, "#00843D", "#E2001A"], ["Neom", 70, "#000000", "#C9A227"], ["Al Taawoun", 69, "#FFE500", "#005CA9"], ["Al Shabab", 69, "#FFFFFF", "#000000"], ["Al Fateh", 68, "#005CA9", "#FFFFFF"], ["Al Khaleej", 68, "#FFE500", "#00843D"], ["Al Kholood", 67, "#E2001A", "#FFFFFF"], ["Al Fayha", 67, "#F37021", "#005CA9"], ["Al Hazem", 67, "#E2001A", "#000000"], ["Al Riyadh", 67, "#E2001A", "#000000"], ["Abha", 67, "#00843D", "#FFFFFF"], ["Al Faisaly", 66, "#E2001A", "#FFFFFF"], ["Al Diriyah", 65, "#5B2C83", "#FFFFFF"]],
  "Argentine Primera": [["River Plate", 73, "#FFFFFF", "#E30613"], ["Boca Juniors", 72, "#103F79", "#F3B229"], ["Racing Club", 71, "#6CACE4", "#FFFFFF"], ["Vélez Sarsfield", 70, "#FFFFFF", "#0A3D91"], ["Estudiantes", 70, "#E2001A", "#FFFFFF"], ["Talleres", 69, "#002D62", "#FFFFFF"], ["Independiente", 69, "#E2001A"], ["Argentinos Juniors", 69, "#E2001A", "#FFFFFF"], ["Rosario Central", 69, "#005CA9", "#FFE500"], ["Lanús", 69, "#8A1538", "#FFFFFF"], ["San Lorenzo", 69, "#005CA9", "#E2001A"], ["Huracán", 69, "#FFFFFF", "#E2001A"], ["Belgrano", 68, "#6CACE4", "#FFFFFF"], ["Newell's Old Boys", 68, "#E2001A", "#000000"], ["Tigre", 68, "#005CA9", "#E2001A"], ["Defensa y Justicia", 68, "#00843D", "#FFE500"], ["Platense", 67, "#FFFFFF", "#5C3A21"], ["Unión", 67, "#E2001A", "#FFFFFF"], ["Instituto", 67, "#E2001A", "#FFFFFF"], ["Gimnasia La Plata", 67, "#FFFFFF", "#003B7C"], ["Barracas Central", 67, "#E2001A", "#FFFFFF"], ["Banfield", 67, "#00843D", "#FFFFFF"], ["Atlético Tucumán", 67, "#6CACE4", "#FFFFFF"], ["Central Córdoba", 67, "#000000", "#FFFFFF"], ["Independiente Rivadavia", 67, "#005CA9", "#FFFFFF"], ["Sarmiento", 66, "#00843D", "#FFFFFF"], ["Aldosivi", 66, "#FFE500", "#00843D"], ["Deportivo Riestra", 66, "#000000", "#FFFFFF"], ["Gimnasia Mendoza", 65, "#000000", "#FFFFFF"], ["Estudiantes Río Cuarto", 65, "#005CA9", "#FFFFFF"]],
  "Brasileirão": [["Flamengo", 74, "#C4161C", "#000000"], ["Palmeiras", 74, "#006437", "#FFFFFF"], ["Cruzeiro", 72, "#003DA5", "#FFFFFF"], ["Botafogo", 71, "#000000", "#FFFFFF"], ["Fluminense", 71, "#7A1E3D", "#00843D"], ["São Paulo", 71, "#FFFFFF", "#E2001A"], ["Atlético Mineiro", 71, "#000000", "#FFFFFF"], ["Internacional", 71, "#E2001A", "#FFFFFF"], ["Grêmio", 71, "#0D80BF", "#000000"], ["Corinthians", 71, "#FFFFFF", "#000000"], ["Bahia", 71, "#005CA9", "#E2001A"], ["Vasco da Gama", 70, "#000000", "#FFFFFF"], ["Mirassol", 69, "#FFE500", "#00843D"], ["Red Bull Bragantino", 69, "#FFFFFF", "#E2001A"], ["Santos", 69, "#FFFFFF", "#000000"], ["Athletico Paranaense", 69, "#E2001A", "#000000"], ["Vitória", 68, "#E2001A", "#000000"], ["Coritiba", 68, "#00843D", "#FFFFFF"], ["Chapecoense", 67, "#00843D", "#FFFFFF"], ["Remo", 67, "#002D62", "#FFFFFF"]],
  "Liga MX": [["Monterrey", 72, "#002D72", "#FFFFFF"], ["Tigres UANL", 72, "#FDB913", "#002D72"], ["América", 72, "#FFE500", "#1A2B5E"], ["Cruz Azul", 71, "#003DA5", "#FFFFFF"], ["Toluca", 71, "#C8102E", "#FFFFFF"], ["Guadalajara", 70, "#C8102E", "#FFFFFF"], ["Pachuca", 70, "#002D72", "#FFFFFF"], ["Pumas UNAM", 69, "#002D72", "#C5A44E"], ["León", 69, "#006341", "#FFFFFF"], ["Santos Laguna", 67, "#00843D", "#FFFFFF"], ["Atlas", 67, "#C8102E", "#000000"], ["Tijuana", 67, "#C8102E", "#000000"], ["FC Juárez", 67, "#00A651", "#000000"], ["Necaxa", 67, "#C8102E", "#FFFFFF"], ["Atlético San Luis", 67, "#C8102E", "#FFFFFF"], ["Querétaro", 66, "#002D72", "#000000"], ["Puebla", 66, "#FFFFFF", "#003DA5"], ["Atlante", 65, "#00205B", "#C8102E"]],
  "J1 League": [["Kashima Antlers", 68, "#B5121B", "#00205B"], ["Vissel Kobe", 68, "#8A1538", "#FFFFFF"], ["Sanfrecce Hiroshima", 68, "#5B2C83", "#FFFFFF"], ["Machida Zelvia", 67, "#002D72", "#FFFFFF"], ["Kashiwa Reysol", 67, "#FFE500", "#000000"], ["Kawasaki Frontale", 67, "#6CACE4", "#000000"], ["Urawa Red Diamonds", 67, "#E60012", "#000000"], ["Yokohama F. Marinos", 66, "#003DA5", "#FFFFFF"], ["Gamba Osaka", 66, "#003DA5", "#000000"], ["Kyoto Sanga", 66, "#5B2C83", "#FFFFFF"], ["FC Tokyo", 66, "#002D72", "#E60012"], ["Cerezo Osaka", 65, "#E4007F", "#002D72"], ["Nagoya Grampus", 65, "#E60012", "#FFFFFF"], ["Avispa Fukuoka", 64, "#002D72", "#C0C0C0"], ["Shimizu S-Pulse", 64, "#F37021", "#FFFFFF"], ["Tokyo Verdy", 64, "#00843D", "#FFFFFF"], ["Fagiano Okayama", 63, "#C8102E", "#FFFFFF"], ["V-Varen Nagasaki", 63, "#F37021", "#002D72"], ["JEF United Chiba", 63, "#FFE500", "#00843D"], ["Mito HollyHock", 62, "#002D72", "#FFFFFF"]],
  "K League 1": [["Jeonbuk Hyundai Motors", 67, "#00843D", "#FFFFFF"], ["Ulsan HD", 66, "#003DA5", "#FFE500"], ["FC Seoul", 66, "#C8102E", "#000000"], ["Pohang Steelers", 65, "#E60012", "#000000"], ["Gangwon FC", 64, "#F37021", "#00843D"], ["Daejeon Hana Citizen", 64, "#5B2C83", "#00843D"], ["Gwangju FC", 63, "#FFE500", "#E60012"], ["Jeju SK", 63, "#F37021", "#FFFFFF"], ["FC Anyang", 63, "#5B2C83", "#FFFFFF"], ["Gimcheon Sangmu", 63, "#E60012", "#002D72"], ["Incheon United", 63, "#003DA5", "#000000"], ["Bucheon FC 1995", 62, "#E60012", "#FFFFFF"]],
  "Ekstraklasa": [["Lech Poznań", 67, "#003DA5", "#FFFFFF"], ["Legia Warsaw", 67, "#FFFFFF", "#00843D"], ["Raków Częstochowa", 67, "#C8102E", "#002D72"], ["Jagiellonia Białystok", 66, "#FFE500", "#E60012"], ["Pogoń Szczecin", 65, "#002D72", "#8A1538"], ["Widzew Łódź", 64, "#E60012", "#FFFFFF"], ["Górnik Zabrze", 64, "#003DA5", "#E60012"], ["Piast Gliwice", 64, "#002D72", "#E60012"], ["Zagłębie Lubin", 63, "#F37021", "#00843D"], ["GKS Katowice", 63, "#FFE500", "#00843D"], ["Cracovia", 63, "#E60012", "#FFFFFF"], ["Wisła Kraków", 63, "#E60012", "#FFFFFF"], ["Korona Kielce", 62, "#FFE500", "#E60012"], ["Motor Lublin", 62, "#FFE500", "#003DA5"], ["Radomiak Radom", 62, "#00843D", "#FFFFFF"], ["Wisła Płock", 62, "#003DA5", "#FFFFFF"], ["Śląsk Wrocław", 62, "#00843D", "#FFFFFF"], ["Wieczysta Kraków", 61, "#FFE500", "#000000"]],
  "Serie B": [["Cremonese", 68, "#C8102E", "#A6A6A6"], ["Hellas Verona", 68, "#FFE500", "#002D72"], ["Pisa", 67, "#002D72", "#000000"], ["Palermo", 67, "#F4B6C2", "#000000"], ["Sampdoria", 66, "#003DA5", "#FFFFFF"], ["Empoli", 66, "#003DA5", "#FFFFFF"], ["Catanzaro", 65, "#FFE500", "#C8102E"], ["Modena", 65, "#FFE500", "#002D72"], ["Cesena", 64, "#FFFFFF", "#000000"], ["Südtirol", 64, "#E60012", "#FFFFFF"], ["Padova", 64, "#FFFFFF", "#C8102E"], ["Mantova", 64, "#FFFFFF", "#C8102E"], ["Juve Stabia", 63, "#FFE500", "#003DA5"], ["Carrarese", 63, "#FFE500", "#003DA5"], ["Avellino", 63, "#00843D", "#FFFFFF"], ["Vicenza", 63, "#C8102E", "#FFFFFF"], ["Benevento", 63, "#FFE500", "#C8102E"], ["Virtus Entella", 62, "#6CACE4", "#FFFFFF"], ["Ascoli", 62, "#000000", "#FFFFFF"], ["Arezzo", 62, "#8A1538", "#FFFFFF"]],
  "Segunda División": [["Real Oviedo", 65, "#003DA5", "#FFFFFF"], ["Mallorca", 65, "#C8102E", "#000000"], ["Girona", 65, "#C8102E", "#FFFFFF"], ["Las Palmas", 65, "#FFE500", "#003DA5"], ["Almería", 64, "#C8102E", "#FFFFFF"], ["Sporting Gijón", 64, "#C8102E", "#FFFFFF"], ["Cádiz", 64, "#FFE500", "#003DA5"], ["Granada", 64, "#C8102E", "#FFFFFF"], ["Eibar", 64, "#C8102E", "#003DA5"], ["Leganés", 64, "#003DA5", "#FFFFFF"], ["Burgos", 63, "#FFFFFF", "#000000"], ["Albacete", 63, "#FFFFFF", "#C8102E"], ["Castellón", 63, "#000000", "#C8102E"], ["Córdoba", 63, "#00843D", "#FFFFFF"], ["Real Valladolid", 63, "#5B2C83", "#FFFFFF"], ["Tenerife", 63, "#FFFFFF", "#003DA5"], ["Real Sociedad B", 62, "#003DA5", "#FFFFFF"], ["Andorra", 62, "#FFE500", "#C8102E"], ["Ceuta", 62, "#000000", "#FFFFFF"], ["Eldense", 62, "#003DA5", "#8A1538"], ["Sabadell", 62, "#003DA5", "#FFFFFF"], ["Celta Fortuna", 62, "#6CACE4", "#FFFFFF"]],
  "Ligue 2": [["Nantes", 66, "#FFE500", "#00843D"], ["Saint-Étienne", 66, "#00843D", "#FFFFFF"], ["Metz", 65, "#8A1538", "#FFFFFF"], ["Reims", 65, "#C8102E", "#FFFFFF"], ["Montpellier", 65, "#003DA5", "#F37021"], ["Guingamp", 64, "#C8102E", "#000000"], ["Dunkerque", 64, "#003DA5", "#C8102E"], ["Clermont Foot", 64, "#C8102E", "#003DA5"], ["Red Star", 63, "#00843D", "#FFFFFF"], ["Grenoble", 63, "#003DA5", "#FFFFFF"], ["Rodez", 63, "#C8102E", "#FFFFFF"], ["Annecy", 63, "#C8102E", "#FFFFFF"], ["Nancy", 63, "#C8102E", "#FFFFFF"], ["Pau", 63, "#FFE500", "#003DA5"], ["Laval", 62, "#FFE500", "#000000"], ["Boulogne", 62, "#C8102E", "#000000"], ["Sochaux", 62, "#FFE500", "#003DA5"], ["Dijon", 62, "#C8102E", "#FFFFFF"]],
  "Eerste Divisie": [["Heracles Almelo", 63, "#000000", "#FFFFFF"], ["NAC Breda", 63, "#FFE500", "#000000"], ["Volendam", 63, "#F37021", "#FFFFFF"], ["RKC Waalwijk", 63, "#FFE500", "#003DA5"], ["Almere City", 62, "#C8102E", "#000000"], ["De Graafschap", 62, "#003DA5", "#FFFFFF"], ["Roda JC", 62, "#FFE500", "#000000"], ["Emmen", 62, "#C8102E", "#FFFFFF"], ["Den Bosch", 61, "#003DA5", "#FFFFFF"], ["Dordrecht", 61, "#00843D", "#FFFFFF"], ["FC Eindhoven", 61, "#003DA5", "#C8102E"], ["Helmond Sport", 61, "#C8102E", "#000000"], ["TOP Oss", 61, "#C8102E", "#000000"], ["MVV Maastricht", 61, "#C8102E", "#FFFFFF"], ["Jong Ajax", 62, "#FFFFFF", "#D2122E"], ["Jong PSV", 62, "#ED1C24", "#FFFFFF"], ["Jong AZ", 61, "#E10014", "#FFFFFF"], ["Jong Utrecht", 61, "#C8102E", "#FFFFFF"], ["Vitesse", 61, "#FFE500", "#000000"], ["Jong Feyenoord", 61, "#E30613", "#FFFFFF"]],
  "Liga Portugal 2": [["Torreense", 64, "#00843D", "#FFFFFF"], ["Tondela", 64, "#FFE500", "#000000"], ["AFS", 63, "#FFE500", "#000000"], ["Chaves", 63, "#C8102E", "#003DA5"], ["Portimonense", 63, "#000000", "#FFFFFF"], ["Académica", 63, "#000000", "#FFFFFF"], ["Farense", 63, "#FFFFFF", "#000000"], ["Penafiel", 63, "#C8102E", "#FFE500"], ["Vizela", 62, "#C8102E", "#FFFFFF"], ["Leixões", 62, "#C8102E", "#FFFFFF"], ["Feirense", 62, "#003DA5", "#FFFFFF"], ["Felgueiras", 62, "#003DA5", "#FFFFFF"], ["Amarante", 61, "#C8102E", "#000000"], ["Lusitânia Lourosa", 61, "#FFE500", "#000000"], ["União de Leiria", 62, "#003DA5", "#FFFFFF"], ["Porto B", 63, "#00428C", "#FFFFFF"], ["Benfica B", 63, "#E83030", "#FFFFFF"], ["Sporting CP B", 63, "#008057", "#FFFFFF"]],
  "Challenger Pro League": [["Dender", 62, "#FFE500", "#000000"], ["Lokeren", 62, "#FFE500", "#000000"], ["Beerschot", 62, "#5B2C83", "#FFFFFF"], ["Seraing", 62, "#C8102E", "#00843D"], ["Patro Eisden", 62, "#FFE500", "#003DA5"], ["Lierse", 61, "#FFE500", "#000000"], ["Francs Borains", 61, "#00843D", "#FFFFFF"], ["Eupen", 61, "#000000", "#C8102E"], ["Virton", 61, "#FFE500", "#000000"], ["Hasselt", 61, "#00843D", "#FFFFFF"], ["RWDM", 61, "#FFFFFF", "#000000"], ["Jong Genk", 61, "#0054A6", "#FFFFFF"], ["RSCA Futures", 61, "#4F2D7F", "#FFFFFF"], ["Club NXT", 61, "#0067CE", "#000000"], ["Jong Gent", 61, "#005CA9", "#FFFFFF"]],
  "Scottish Championship": [["Livingston", 61, "#FFE500", "#000000"], ["Partick Thistle", 61, "#C8102E", "#FFE500"], ["Dunfermline", 61, "#000000", "#FFFFFF"], ["Raith Rovers", 60, "#003DA5", "#FFFFFF"], ["Ayr United", 60, "#000000", "#FFFFFF"], ["Greenock Morton", 60, "#003DA5", "#FFFFFF"], ["Arbroath", 60, "#8A1538", "#FFFFFF"], ["Inverness CT", 60, "#003DA5", "#C8102E"], ["Queen's Park", 59, "#000000", "#FFFFFF"], ["Stenhousemuir", 59, "#C8102E", "#FFFFFF"]],
  "NCAA Division I": [["Georgetown", 64, "#002147", "#8A8B8C"], ["SMU", 64, "#C8102E", "#002F6C"], ["Clemson", 63, "#F66733", "#522D80"], ["Indiana", 63, "#990000", "#FFFFFF"], ["Akron", 63, "#041E42", "#A89968"], ["Washington", 63, "#4B2E83", "#B7A57A"], ["North Carolina", 63, "#7BAFD4", "#FFFFFF"], ["Notre Dame", 62, "#0C2340", "#C99700"], ["Stanford", 62, "#8C1515", "#FFFFFF"], ["Creighton", 62, "#0000FF", "#FFFFFF"], ["Ohio State", 62, "#BB0000", "#666666"], ["Duke", 62, "#003087", "#FFFFFF"], ["Maryland", 62, "#E03A3E", "#FFD520"], ["Wake Forest", 62, "#9E7E38", "#000000"], ["Virginia", 62, "#232D4B", "#F84C1E"], ["NC State", 61, "#CC0000", "#FFFFFF"], ["Florida State", 61, "#782F40", "#CEB888"], ["Vanderbilt", 61, "#866D4B", "#000000"], ["South Carolina", 61, "#73000A", "#000000"], ["UCLA", 61, "#2D68C4", "#F2A900"]],
  "Swiss Super League": [["Young Boys", 70, "#FFE500", "#000000"], ["Basel", 70, "#C8102E", "#003DA5"], ["Servette", 68, "#8A1538", "#FFFFFF"], ["Thun", 68, "#C8102E", "#FFFFFF"], ["Lugano", 67, "#000000", "#FFFFFF"], ["St. Gallen", 67, "#00843D", "#FFFFFF"], ["Zürich", 66, "#003DA5", "#FFFFFF"], ["Luzern", 66, "#003DA5", "#FFFFFF"], ["Lausanne", 66, "#003DA5", "#FFFFFF"], ["Sion", 65, "#C8102E", "#FFFFFF"], ["Grasshoppers", 65, "#003DA5", "#FFFFFF"], ["Vaduz", 64, "#C8102E", "#FFFFFF"]],
  "Greek Super League": [["Olympiacos", 73, "#C8102E", "#FFFFFF"], ["PAOK", 71, "#000000", "#FFFFFF"], ["AEK Athens", 70, "#FFE500", "#000000"], ["Panathinaikos", 70, "#00843D", "#FFFFFF"], ["Aris", 67, "#FFE500", "#000000"], ["Asteras Tripolis", 65, "#FFE500", "#003DA5"], ["Atromitos", 64, "#003DA5", "#FFFFFF"], ["Volos", 64, "#C8102E", "#003DA5"], ["OFI Crete", 64, "#000000", "#FFFFFF"], ["Panserraikos", 63, "#C8102E", "#FFFFFF"], ["Lamia", 63, "#00843D", "#FFFFFF"], ["Levadiakos", 63, "#00843D", "#FFE500"], ["Kallithea", 62, "#C8102E", "#FFFFFF"], ["Panetolikos", 62, "#FFE500", "#003DA5"]],
  "Danish Superliga": [["Copenhagen", 70, "#FFFFFF", "#003DA5"], ["Midtjylland", 69, "#000000", "#C8102E"], ["Brøndby", 68, "#FFE500", "#003DA5"], ["Nordsjælland", 67, "#FFE500", "#C8102E"], ["AGF", 66, "#FFFFFF", "#003DA5"], ["Silkeborg", 65, "#C8102E", "#FFFFFF"], ["Randers", 65, "#003DA5", "#FFFFFF"], ["Viborg", 64, "#00843D", "#FFFFFF"], ["Lyngby", 64, "#003DA5", "#FFE500"], ["OB", 64, "#003DA5", "#FFFFFF"], ["Sønderjyske", 63, "#003DA5", "#FFE500"], ["Horsens", 62, "#FFE500", "#000000"]],
  "Eliteserien": [["Bodø/Glimt", 70, "#FFE500", "#000000"], ["Brann", 67, "#C8102E", "#FFFFFF"], ["Molde", 67, "#003DA5", "#FFFFFF"], ["Rosenborg", 66, "#000000", "#FFFFFF"], ["Viking", 65, "#003DA5", "#FFFFFF"], ["Lillestrøm", 64, "#FFE500", "#000000"], ["Tromsø", 64, "#C8102E", "#FFFFFF"], ["Vålerenga", 64, "#003DA5", "#C8102E"], ["Sarpsborg 08", 63, "#003DA5", "#FFFFFF"], ["Fredrikstad", 63, "#C8102E", "#FFFFFF"], ["KFUM Oslo", 62, "#003DA5", "#FFE500"], ["Kristiansund", 62, "#003DA5", "#FFFFFF"], ["HamKam", 61, "#00843D", "#FFFFFF"], ["Sandefjord", 61, "#003DA5", "#FFFFFF"], ["Start", 61, "#FFE500", "#000000"], ["Aalesund", 61, "#F37021", "#003DA5"]],
  "Czech First League": [["Slavia Prague", 70, "#C8102E", "#FFFFFF"], ["Sparta Prague", 70, "#8A1538", "#FFE500"], ["Viktoria Plzeň", 68, "#C8102E", "#003DA5"], ["Baník Ostrava", 65, "#003DA5", "#FFFFFF"], ["Slovan Liberec", 64, "#003DA5", "#FFFFFF"], ["Sigma Olomouc", 64, "#003DA5", "#FFFFFF"], ["Mladá Boleslav", 64, "#003DA5", "#FFFFFF"], ["Jablonec", 64, "#00843D", "#FFE500"], ["Teplice", 63, "#FFE500", "#003DA5"], ["Hradec Králové", 63, "#000000", "#FFFFFF"], ["Slovácko", 63, "#003DA5", "#FFE500"], ["Bohemians 1905", 63, "#00843D", "#FFFFFF"], ["Pardubice", 62, "#C8102E", "#FFFFFF"], ["Karviná", 62, "#00843D", "#FFFFFF"], ["Zbrojovka Brno", 62, "#C8102E", "#FFFFFF"], ["Zlín", 61, "#FFE500", "#003DA5"]],
  "TFF 1. Lig": [["Bodrum", 65, "#00843D", "#FFFFFF"], ["Çaykur Rizespor", 65, "#00843D", "#003DA5"], ["Sivasspor", 65, "#D2122E", "#FFFFFF"], ["Boluspor", 64, "#C8102E", "#FFFFFF"], ["Sakaryaspor", 64, "#00843D", "#000000"], ["Keçiörengücü", 63, "#C8102E", "#FFFFFF"], ["Manisa FK", 63, "#000000", "#FFE500"], ["Ümraniyespor", 63, "#C8102E", "#FFFFFF"], ["Pendikspor", 63, "#C8102E", "#FFFFFF"], ["Adana Demirspor", 62, "#003DA5", "#FFFFFF"], ["Şanlıurfaspor", 62, "#00843D", "#FFE500"], ["Amed SK", 62, "#C8102E", "#00843D"], ["Hatayspor", 62, "#C8102E", "#FFFFFF"], ["Bandırmaspor", 61, "#C8102E", "#FFFFFF"], ["Esenler Erokspor", 61, "#003DA5", "#FFFFFF"], ["Iğdır FK", 60, "#00843D", "#FFFFFF"], ["Serikspor", 60, "#C8102E", "#FFE500"], ["Adanaspor", 60, "#FFA500", "#FFFFFF"]],
  "Austrian 2. Liga": [["First Vienna", 63, "#003DA5", "#FFE500"], ["Admira Wacker", 63, "#000000", "#FFFFFF"], ["St. Pölten", 63, "#FFE500", "#003DA5"], ["Kapfenberger SV", 62, "#003DA5", "#FFFFFF"], ["Horn", 62, "#00843D", "#FFFFFF"], ["Amstetten", 62, "#000000", "#FFE500"], ["Liefering", 62, "#C8102E", "#FFFFFF"], ["Stripfing", 61, "#003DA5", "#FFFFFF"], ["Sturm Graz II", 61, "#000000", "#FFFFFF"], ["Rapid Wien II", 61, "#00843D", "#FFFFFF"], ["Bregenz", 60, "#C8102E", "#FFFFFF"], ["Hertha Wels", 60, "#00843D", "#FFFFFF"], ["Leoben", 60, "#003DA5", "#FFFFFF"], ["Voitsberg", 59, "#C8102E", "#000000"], ["Lafnitz", 59, "#FFE500", "#000000"], ["Sankt Anna", 59, "#00843D", "#FFE500"]],
  "Super League 2": [["Kifisia", 62, "#00843D", "#FFFFFF"], ["Niki Volos", 61, "#003DA5", "#FFFFFF"], ["Ilioupoli", 61, "#C8102E", "#FFFFFF"], ["Makedonikos", 61, "#003DA5", "#FFE500"], ["Chania", 60, "#000000", "#FFE500"], ["Kalamata", 60, "#000000", "#FFFFFF"], ["Panionios", 60, "#003DA5", "#C8102E"], ["Iraklis", 60, "#003DA5", "#FFFFFF"], ["Episkopi", 59, "#C8102E", "#FFFFFF"], ["Egaleo", 59, "#003DA5", "#FFFFFF"], ["Marko", 59, "#00843D", "#FFFFFF"], ["Aiolikos", 58, "#003DA5", "#FFFFFF"], ["Olympiacos B", 58, "#C8102E", "#FFFFFF"], ["PAOK B", 58, "#000000", "#FFFFFF"], ["AEL", 58, "#00843D", "#FFFFFF"], ["Diagoras", 57, "#003DA5", "#FFFFFF"]],
  "Allsvenskan": [["Malmö FF", 70, "#0099D8", "#FFFFFF"], ["Djurgården", 68, "#003DA5", "#FFFFFF"], ["Hammarby", 68, "#00843D", "#FFFFFF"], ["AIK", 67, "#000000", "#FFE500"], ["Elfsborg", 67, "#FFE500", "#000000"], ["Häcken", 67, "#FFE500", "#000000"], ["IFK Göteborg", 66, "#003DA5", "#FFFFFF"], ["Mjällby", 66, "#FFE500", "#000000"], ["Sirius", 64, "#003DA5", "#FFFFFF"], ["Halmstad", 64, "#003DA5", "#FFFFFF"], ["GAIS", 64, "#00843D", "#FFFFFF"], ["Brommapojkarna", 63, "#C8102E", "#000000"], ["Degerfors", 63, "#C8102E", "#FFFFFF"], ["Kalmar FF", 63, "#C8102E", "#FFFFFF"], ["Västerås SK", 62, "#00843D", "#FFFFFF"], ["Örgryte", 62, "#C8102E", "#003DA5"]],
  "Liga I": [["FCSB", 68, "#C8102E", "#003DA5"], ["CFR Cluj", 67, "#C8102E", "#FFFFFF"], ["Universitatea Craiova", 67, "#003DA5", "#FFFFFF"], ["Universitatea Cluj", 66, "#000000", "#FFFFFF"], ["Rapid București", 65, "#7B1FA2", "#FFFFFF"], ["Farul Constanța", 64, "#003DA5", "#FFE500"], ["Sepsi OSK", 64, "#000000", "#C8102E"], ["Dinamo București", 64, "#C8102E", "#FFFFFF"], ["Botoșani", 63, "#C8102E", "#FFE500"], ["UTA Arad", 63, "#C8102E", "#FFFFFF"], ["Petrolul Ploiești", 63, "#FFE500", "#003DA5"], ["Oțelul Galați", 62, "#C8102E", "#FFFFFF"], ["Argeș Pitești", 62, "#5B2C83", "#FFFFFF"], ["Corvinul Hunedoara", 61, "#6CACE4", "#FFFFFF"], ["Voluntari", 61, "#003DA5", "#FFFFFF"], ["Csíkszereda", 60, "#C8102E", "#000000"]],
  "Serbian SuperLiga": [["Red Star Belgrade", 71, "#C8102E", "#FFFFFF"], ["Partizan", 68, "#000000", "#FFFFFF"], ["Vojvodina", 65, "#C8102E", "#FFFFFF"], ["Čukarički", 64, "#003DA5", "#FFFFFF"], ["Radnički 1923", 63, "#C8102E", "#FFFFFF"], ["Novi Pazar", 62, "#00843D", "#FFFFFF"], ["Mladost Lučani", 62, "#00843D", "#FFFFFF"], ["IMT", 62, "#6CACE4", "#FFFFFF"], ["Radnik Surdulica", 61, "#C8102E", "#000000"], ["Železničar Pančevo", 61, "#003DA5", "#FFFFFF"], ["Radnički Niš", 61, "#C8102E", "#FFFFFF"], ["OFK Beograd", 60, "#003DA5", "#C8102E"], ["Mačva Šabac", 59, "#C8102E", "#000000"], ["Zemun", 59, "#003DA5", "#00843D"]],
  "Chinese Super League": [["Shanghai Port", 66, "#C8102E", "#FFFFFF"], ["Shanghai Shenhua", 65, "#003DA5", "#FFFFFF"], ["Beijing Guoan", 65, "#00843D", "#FFFFFF"], ["Shandong Taishan", 65, "#FF6600", "#FFFFFF"], ["Chengdu Rongcheng", 64, "#C8102E", "#FFE500"], ["Zhejiang FC", 63, "#00843D", "#FFFFFF"], ["Tianjin Jinmen Tiger", 63, "#003DA5", "#FFFFFF"], ["Wuhan Three Towns", 63, "#C8102E", "#000000"], ["Henan FC", 62, "#C8102E", "#FFFFFF"], ["Qingdao Hainiu", 62, "#FFE500", "#000000"], ["Dalian Yingbo", 61, "#003DA5", "#FFFFFF"], ["Qingdao West Coast", 60, "#C8102E", "#003DA5"], ["Yunnan Yukun", 60, "#00843D", "#FFE500"], ["Shenzhen Peng City", 60, "#C8102E", "#FFFFFF"], ["Chongqing Tonglianglong", 60, "#C8102E", "#FFE500"], ["Liaoning Tieren", 60, "#C8102E", "#000000"]],
  "A-League Men": [["Melbourne City", 65, "#7BB3E0", "#FFFFFF"], ["Sydney FC", 65, "#87CEEB", "#003DA5"], ["Melbourne Victory", 64, "#003DA5", "#FFFFFF"], ["Western Sydney Wanderers", 64, "#C8102E", "#000000"], ["Adelaide United", 63, "#C8102E", "#000000"], ["Central Coast Mariners", 63, "#FFE500", "#003DA5"], ["Auckland FC", 63, "#003DA5", "#000000"], ["Macarthur FC", 62, "#000000", "#C8102E"], ["Brisbane Roar", 62, "#FF6600", "#000000"], ["Wellington Phoenix", 62, "#FFE500", "#000000"], ["Perth Glory", 61, "#5B2C83", "#FFFFFF"], ["Newcastle Jets", 61, "#C8102E", "#003DA5"], ["Western United", 61, "#00843D", "#FFE500"]],
  "Qatar Stars League": [["Al Sadd", 66, "#FFFFFF", "#000000"], ["Al Duhail", 66, "#C8102E", "#000000"], ["Al Rayyan", 64, "#C8102E", "#FFFFFF"], ["Al Gharafa", 64, "#000000", "#FFE500"], ["Al Arabi", 63, "#C8102E", "#FFFFFF"], ["Al Wakrah", 62, "#003DA5", "#FFFFFF"], ["Umm Salal", 62, "#FF6600", "#000000"], ["Qatar SC", 62, "#C8102E", "#FFE500"], ["Al Shamal", 61, "#00843D", "#FFFFFF"], ["Al Ahli Doha", 61, "#006633", "#FFFFFF"], ["Al Khor", 60, "#003DA5", "#FFE500"], ["Al Shahania", 60, "#00843D", "#000000"]],
  "Ukrainian Premier League": [["Shakhtar Donetsk", 71, "#FF6600", "#000000"], ["Dynamo Kyiv", 70, "#FFFFFF", "#005CA9"], ["Zorya Luhansk", 65, "#000000", "#FFFFFF"], ["Kryvbas", 64, "#C8102E", "#FFFFFF"], ["Polissya Zhytomyr", 64, "#00843D", "#FFFFFF"], ["Veres Rivne", 63, "#C8102E", "#003DA5"], ["Kolos Kovalivka", 63, "#FFE500", "#00843D"], ["LNZ Cherkasy", 62, "#003DA5", "#FFE500"], ["Metalist 1925", 62, "#FFE500", "#003DA5"], ["Obolon Kyiv", 61, "#00843D", "#FFE500"], ["Karpaty Lviv", 61, "#00843D", "#FFFFFF"], ["Chornomorets", 61, "#003DA5", "#FFFFFF"], ["Epicentr", 61, "#003DA5", "#F37021"], ["Bukovyna Chernivtsi", 61, "#FFE500", "#000000"], ["Livyi Bereh", 60, "#000000", "#FFE500"], ["Kudrivka", 60, "#00843D", "#FFFFFF"]],
  "Hungarian NB I": [["Ferencváros", 66, "#00843D", "#FFFFFF"], ["Puskás Akadémia", 64, "#003DA5", "#FFE500"], ["Debrecen", 63, "#C8102E", "#FFFFFF"], ["Paksi FC", 62, "#00843D", "#FFE500"], ["Újpest", 62, "#5B2C83", "#FFFFFF"], ["MTK Budapest", 62, "#003DA5", "#FFFFFF"], ["Kisvárda", 61, "#FFE500", "#003DA5"], ["Zalaegerszeg", 61, "#003DA5", "#FFFFFF"], ["Honvéd", 61, "#C8102E", "#000000"], ["Nyíregyháza", 60, "#FFE500", "#003DA5"], ["Győr ETO", 60, "#00843D", "#FFFFFF"], ["Vasas", 60, "#C8102E", "#003DA5"]],
  "Veikkausliiga": [["KuPS", 62, "#FFE500", "#000000"], ["HJK Helsinki", 62, "#003DA5", "#FFFFFF"], ["Inter Turku", 61, "#003DA5", "#FFFFFF"], ["Ilves", 61, "#00843D", "#FFE500"], ["SJK", 61, "#000000", "#FFE500"], ["VPS", 60, "#C8102E", "#FFFFFF"], ["IFK Mariehamn", 59, "#C8102E", "#FFE500"], ["Gnistan", 59, "#00843D", "#FFFFFF"], ["AC Oulu", 59, "#003DA5", "#FFFFFF"], ["Lahti", 58, "#C8102E", "#FFE500"], ["Jaro", 58, "#003DA5", "#FFE500"], ["TPS", 58, "#000000", "#FFFFFF"]],
  "Categoría Primera A": [["Atlético Nacional", 68, "#00843D", "#FFFFFF"], ["Millonarios", 67, "#003DA5", "#FFFFFF"], ["América de Cali", 66, "#C8102E", "#FFFFFF"], ["Junior", 66, "#C8102E", "#FFE500"], ["Deportivo Cali", 65, "#00843D", "#FFFFFF"], ["Independiente Medellín", 65, "#C8102E", "#003DA5"], ["Santa Fe", 65, "#C8102E", "#FFFFFF"], ["Deportes Tolima", 64, "#FFE500", "#C8102E"], ["Once Caldas", 64, "#FFFFFF", "#000000"], ["Bucaramanga", 63, "#FFE500", "#00843D"], ["Águilas Doradas", 63, "#FFE500", "#000000"], ["Pereira", 63, "#C8102E", "#FFE500"], ["Deportivo Pasto", 63, "#C8102E", "#003DA5"], ["Internacional de Bogotá", 63, "#002D62", "#FFFFFF"], ["Alianza FC", 62, "#C8102E", "#FFFFFF"], ["Llaneros", 62, "#FFE500", "#00843D"], ["Cúcuta Deportivo", 62, "#C8102E", "#000000"], ["Fortaleza CEIF", 61, "#FFE500", "#003DA5"], ["Jaguares", 61, "#6CACE4", "#00843D"], ["Boyacá Chicó", 60, "#003DA5", "#FFFFFF"]],
  "League One": [["Leicester City", 67, "#003090", "#FDBE11"], ["Sheffield Wednesday", 65, "#0066B2", "#FFFFFF"], ["Oxford United", 64, "#FFE500", "#001A4D"], ["Huddersfield Town", 64, "#003DA5", "#FFFFFF"], ["Reading", 64, "#003DA5", "#FFFFFF"], ["Luton Town", 64, "#F78F1E", "#002D62"], ["Barnsley", 63, "#C8102E", "#FFFFFF"], ["Wigan Athletic", 63, "#003DA5", "#FFFFFF"], ["Blackpool", 63, "#FF6600", "#FFFFFF"], ["Plymouth Argyle", 63, "#003A26", "#FFFFFF"], ["Bradford City", 63, "#8A1538", "#FFE500"], ["Wycombe Wanderers", 63, "#002D62", "#6CACE4"], ["Peterborough United", 62, "#003DA5", "#FFFFFF"], ["Stockport County", 62, "#003DA5", "#FFFFFF"], ["Milton Keynes Dons", 62, "#FFFFFF", "#000000"], ["Leyton Orient", 62, "#C8102E", "#FFFFFF"], ["Stevenage", 62, "#C8102E", "#FFFFFF"], ["Mansfield Town", 61, "#FFE500", "#003DA5"], ["Notts County", 61, "#000000", "#FFFFFF"], ["AFC Wimbledon", 61, "#003DA5", "#FFE500"], ["Cambridge United", 61, "#FFE500", "#000000"], ["Doncaster Rovers", 61, "#C8102E", "#FFFFFF"], ["Burton Albion", 60, "#FFE500", "#000000"], ["Bromley", 60, "#000000", "#FFFFFF"]],
  "3. Liga": [["1860 Munich", 64, "#005CA9", "#FFFFFF"], ["Fortuna Düsseldorf", 65, "#DA291C", "#FFFFFF"], ["Rot-Weiss Essen", 63, "#C8102E", "#FFFFFF"], ["Saarbrücken", 63, "#003DA5", "#000000"], ["Preußen Münster", 64, "#005A36", "#000000"], ["MSV Duisburg", 62, "#0068B4", "#FFFFFF"], ["Erzgebirge Aue", 62, "#5B2C83", "#FFFFFF"], ["Viktoria Köln", 62, "#C8102E", "#FFFFFF"], ["Waldhof Mannheim", 62, "#003DA5", "#FFFFFF"], ["Ingolstadt", 61, "#C8102E", "#000000"], ["Hansa Rostock", 61, "#003DA5", "#FFFFFF"], ["Verl", 61, "#003DA5", "#FFFFFF"], ["SSV Ulm", 61, "#000000", "#FFFFFF"], ["Wehen Wiesbaden", 60, "#C8102E", "#000000"], ["Havelse", 59, "#003DA5", "#FFFFFF"], ["Schweinfurt", 59, "#00843D", "#FFFFFF"]],
  "Brasileirão Série B": [["Fortaleza", 67, "#006CB5", "#ED1C24"], ["Sport Recife", 66, "#D50032", "#000000"], ["Goiás", 66, "#00843D", "#FFFFFF"], ["Ceará", 66, "#000000", "#FFFFFF"], ["Atlético Goianiense", 66, "#C8102E", "#000000"], ["Avaí", 65, "#003DA5", "#FFFFFF"], ["Juventude", 65, "#007A33", "#FFFFFF"], ["Novorizontino", 65, "#FFE500", "#003DA5"], ["América Mineiro", 65, "#00843D", "#000000"], ["Criciúma", 64, "#FFE500", "#000000"], ["Cuiabá", 64, "#00843D", "#FFD100"], ["Vila Nova", 64, "#C8102E", "#FFFFFF"], ["CRB", 64, "#C8102E", "#FFFFFF"], ["Operário", 63, "#00843D", "#FFFFFF"], ["Ponte Preta", 63, "#FFFFFF", "#000000"], ["Náutico", 63, "#C8102E", "#FFFFFF"], ["Athletic MG", 62, "#000000", "#FFFFFF"], ["Botafogo-SP", 62, "#C8102E", "#FFFFFF"], ["Londrina", 62, "#6CACE4", "#FFFFFF"], ["São Bernardo", 62, "#FFE500", "#000000"]],
  "Primera Nacional": [["Godoy Cruz", 64, "#00529F", "#FFFFFF"], ["Chacarita Juniors", 63, "#C8102E", "#000000"], ["San Martín Tucumán", 63, "#C8102E", "#FFFFFF"], ["Colón", 63, "#C8102E", "#000000"], ["Ferro Carril Oeste", 62, "#00843D", "#FFFFFF"], ["All Boys", 62, "#FFFFFF", "#000000"], ["Almirante Brown", 62, "#FFE500", "#000000"], ["Deportivo Morón", 62, "#C8102E", "#FFFFFF"], ["Quilmes", 61, "#FFFFFF", "#003DA5"], ["San Martín San Juan", 62, "#006A4E", "#000000"], ["Temperley", 61, "#00A0DC", "#FFFFFF"], ["Nueva Chicago", 61, "#00843D", "#000000"], ["Atlanta", 60, "#FFE500", "#003DA5"], ["Defensores de Belgrano", 60, "#C8102E", "#000000"], ["Los Andes", 60, "#C8102E", "#FFFFFF"], ["Agropecuario", 60, "#00843D", "#FFE500"]],
  "Botola Pro": [["Raja Casablanca", 67, "#00843D", "#FFFFFF"], ["Wydad Casablanca", 67, "#C8102E", "#FFFFFF"], ["RS Berkane", 66, "#FF6600", "#FFFFFF"], ["FAR Rabat", 65, "#C8102E", "#FFFFFF"], ["Maghreb Fes", 64, "#C8102E", "#FFE500"], ["Olympic Safi", 63, "#003DA5", "#FFFFFF"], ["Hassania Agadir", 63, "#C8102E", "#000000"], ["FUS Rabat", 63, "#000000", "#FFFFFF"], ["Moghreb Tétouan", 62, "#C8102E", "#FFFFFF"], ["Difaâ El Jadidi", 62, "#C8102E", "#000000"], ["Chabab Mohammedia", 62, "#00843D", "#FFE500"], ["Union Touarga", 61, "#00843D", "#FFFFFF"], ["Renaissance Zemamra", 61, "#FFE500", "#003DA5"], ["Ittihad Tanger", 61, "#C8102E", "#FFFFFF"]],
  "Egyptian Premier League": [["Al Ahly", 70, "#C8102E", "#FFFFFF"], ["Zamalek", 69, "#FFFFFF", "#C8102E"], ["Pyramids FC", 68, "#003DA5", "#FFFFFF"], ["Future FC", 65, "#C8102E", "#000000"], ["Al Masry", 65, "#00843D", "#FFFFFF"], ["Ismaily", 64, "#FFE500", "#000000"], ["ZED FC", 64, "#003DA5", "#FFFFFF"], ["Ceramica Cleopatra", 63, "#C8102E", "#FFE500"], ["Modern Sport", 63, "#003DA5", "#FFE500"], ["National Bank", 63, "#00843D", "#FFFFFF"], ["Pharco", 62, "#003DA5", "#FFFFFF"], ["Smouha", 62, "#FFE500", "#003DA5"], ["El Gouna", 62, "#003DA5", "#FFE500"], ["Baladiyat El Mahalla", 61, "#00843D", "#FFFFFF"]],
  "Betway Premiership": [["Mamelodi Sundowns", 68, "#FFE500", "#003DA5"], ["Orlando Pirates", 66, "#000000", "#FFFFFF"], ["Kaizer Chiefs", 65, "#FFE500", "#000000"], ["Stellenbosch", 64, "#C8102E", "#FFFFFF"], ["SuperSport United", 64, "#003DA5", "#FFFFFF"], ["Sekhukhune United", 63, "#C8102E", "#FFE500"], ["Richards Bay", 62, "#FFE500", "#000000"], ["Golden Arrows", 62, "#00843D", "#FFE500"], ["Polokwane City", 62, "#C8102E", "#FFFFFF"], ["AmaZulu", 62, "#00843D", "#FFFFFF"], ["Chippa United", 61, "#C8102E", "#000000"], ["Magesi FC", 60, "#003DA5", "#FFE500"], ["Marumo Gallants", 60, "#FFE500", "#00843D"], ["Durban City", 60, "#003DA5", "#FFFFFF"]],
  "Uruguayan Primera División": [["Peñarol", 66, "#FFE500", "#000000"], ["Nacional Montevideo", 66, "#FFFFFF", "#003DA5"], ["Liverpool FC Montevideo", 64, "#000000", "#003DA5"], ["Defensor Sporting", 63, "#5B2C83", "#FFFFFF"], ["Montevideo City Torque", 63, "#7BB3E0", "#FFFFFF"], ["Danubio", 62, "#FFE500", "#000000"], ["Boston River", 62, "#C8102E", "#FFFFFF"], ["Racing Montevideo", 62, "#003DA5", "#FFFFFF"], ["Cerro Largo", 61, "#00843D", "#FFFFFF"], ["Progreso", 61, "#C8102E", "#FFFFFF"], ["River Plate Montevideo", 61, "#C8102E", "#FFFFFF"], ["Plaza Colonia", 60, "#FFE500", "#003DA5"], ["Miramar Misiones", 60, "#00843D", "#FFFFFF"], ["Juventud", 60, "#003DA5", "#FFE500"]],
  "Chilean Primera División": [["Colo-Colo", 66, "#FFFFFF", "#000000"], ["Universidad de Chile", 65, "#003DA5", "#FFFFFF"], ["Universidad Católica", 65, "#FFFFFF", "#003DA5"], ["Cobresal", 63, "#FF6600", "#FFFFFF"], ["Palestino", 63, "#00843D", "#C8102E"], ["Huachipato", 63, "#003DA5", "#000000"], ["O'Higgins", 62, "#003DA5", "#FFFFFF"], ["Audax Italiano", 62, "#00843D", "#FFFFFF"], ["Coquimbo Unido", 62, "#FFE500", "#000000"], ["Ñublense", 61, "#C8102E", "#003DA5"], ["Everton de Viña", 61, "#003DA5", "#FFE500"], ["La Serena", 60, "#C8102E", "#FFFFFF"], ["Deportes Concepción", 60, "#5B2C83", "#FFFFFF"], ["Universidad de Concepción", 60, "#FFE500", "#003DA5"]],
  "Slovak Super Liga": [["Slovan Bratislava", 65, "#003DA5", "#FFFFFF"], ["Spartak Trnava", 63, "#C8102E", "#000000"], ["Dunajská Streda", 63, "#FFE500", "#003DA5"], ["Žilina", 63, "#FFE500", "#00843D"], ["Košice", 62, "#FFFFFF", "#C8102E"], ["Ružomberok", 62, "#C8102E", "#FFFFFF"], ["Podbrezová", 61, "#00843D", "#FFFFFF"], ["Michalovce", 61, "#003DA5", "#FFE500"], ["Trenčín", 61, "#C8102E", "#000000"], ["Skalica", 60, "#00843D", "#FFE500"], ["Komárno", 60, "#003DA5", "#FFFFFF"], ["Dukla Banská Bystrica", 60, "#C8102E", "#FFFFFF"]],
  "Croatian HNL": [["Dinamo Zagreb", 70, "#003DA5", "#FFFFFF"], ["Hajduk Split", 68, "#FFFFFF", "#003DA5"], ["Rijeka", 67, "#FFFFFF", "#003DA5"], ["Osijek", 65, "#003DA5", "#FFFFFF"], ["Varaždin", 63, "#FFFFFF", "#003DA5"], ["Slaven Belupo", 62, "#003DA5", "#FFE500"], ["Lokomotiva", 62, "#003DA5", "#FFFFFF"], ["Istra 1961", 62, "#00843D", "#FFE500"], ["Gorica", 61, "#C8102E", "#FFFFFF"], ["Rudeš", 59, "#003DA5", "#FFE500"]],
  "League Two": [["Barnet", 61, "#F37021", "#000000"], ["Salford City", 61, "#C8102E", "#FFFFFF"], ["Chesterfield", 61, "#003DA5", "#FFFFFF"], ["Rotherham United", 61, "#C8102E", "#FFFFFF"], ["Walsall", 60, "#C8102E", "#FFFFFF"], ["Grimsby Town", 60, "#000000", "#FFFFFF"], ["Gillingham", 60, "#003DA5", "#FFFFFF"], ["Bristol Rovers", 60, "#003DA5", "#FFFFFF"], ["Swindon Town", 60, "#C8102E", "#FFFFFF"], ["Northampton Town", 60, "#7B1FA2", "#FFFFFF"], ["Exeter City", 60, "#C8102E", "#FFFFFF"], ["York City", 60, "#C8102E", "#002D62"], ["Port Vale", 60, "#FFFFFF", "#000000"], ["Shrewsbury Town", 59, "#003DA5", "#FFE500"], ["Cheltenham Town", 59, "#C8102E", "#FFFFFF"], ["Crewe Alexandra", 59, "#C8102E", "#FFFFFF"], ["Tranmere Rovers", 59, "#FFFFFF", "#003DA5"], ["Fleetwood Town", 59, "#C8102E", "#FFFFFF"], ["Colchester United", 59, "#003DA5", "#FFFFFF"], ["Oldham Athletic", 59, "#003DA5", "#FFFFFF"], ["Rochdale", 58, "#003DA5", "#000000"], ["Accrington Stanley", 58, "#C8102E", "#FFFFFF"], ["Crawley Town", 58, "#C8102E", "#FFFFFF"], ["Newport County", 57, "#FFE500", "#000000"]],
  "Primera Federación G1": [["Mirandés", 62, "#C8102E", "#000000"], ["Cultural Leonesa", 62, "#C8102E", "#FFFFFF"], ["Racing Ferrol", 62, "#00843D", "#FFFFFF"], ["Ponferradina", 61, "#003DA5", "#FFFFFF"], ["Lugo", 61, "#C8102E", "#FFFFFF"], ["Pontevedra", 60, "#8A1538", "#FFFFFF"], ["Real Avilés", 60, "#003DA5", "#FFFFFF"], ["UD Logroñés", 60, "#C8102E", "#FFFFFF"], ["Mérida", 60, "#FFFFFF", "#000000"], ["Zamora", 60, "#C8102E", "#FFFFFF"], ["Bilbao Athletic", 60, "#C8102E", "#FFFFFF"], ["Extremadura", 59, "#003DA5", "#8A1538"], ["Cacereño", 59, "#00843D", "#FFFFFF"], ["Barakaldo", 59, "#FFE500", "#000000"], ["Real Unión", 59, "#FFFFFF", "#000000"], ["Unionistas", 59, "#FFFFFF", "#000000"], ["Deportivo Fabril", 59, "#003DA5", "#FFFFFF"], ["Coria", 58, "#6CACE4", "#FFFFFF"], ["Arenas", 58, "#C8102E", "#000000"], ["UD Ourense", 58, "#003DA5", "#C8102E"]],
  "Primera Federación G2": [["Zaragoza", 63, "#FFFFFF", "#003DA5"], ["Huesca", 62, "#003DA5", "#C8102E"], ["Murcia", 62, "#C8102E", "#FFFFFF"], ["Ibiza", 62, "#6CACE4", "#FFFFFF"], ["Cartagena", 62, "#FFFFFF", "#000000"], ["Real Madrid Castilla", 62, "#FFFFFF", "#5B2C83"], ["Villarreal B", 61, "#FFE500", "#003DA5"], ["Alcorcón", 61, "#FFE500", "#003DA5"], ["Hércules", 61, "#003DA5", "#FFFFFF"], ["Gimnàstic", 61, "#8A1538", "#FFFFFF"], ["Atlético Madrileño", 61, "#C8102E", "#FFFFFF"], ["Antequera", 60, "#00843D", "#FFFFFF"], ["Algeciras", 60, "#C8102E", "#FFFFFF"], ["Jaén", 59, "#FFFFFF", "#5B2C83"], ["Europa", 59, "#FFFFFF", "#003DA5"], ["Juventud Torremolinos", 59, "#00843D", "#FFFFFF"], ["Rayo Majadahonda", 59, "#FFFFFF", "#C8102E"], ["Teruel", 59, "#C8102E", "#003DA5"], ["Sant Andreu", 58, "#FFE500", "#C8102E"], ["Águilas", 58, "#003DA5", "#FFFFFF"]],
  "Serie C Girone C": [["Bari", 64, "#FFFFFF", "#C8102E"], ["Catania", 64, "#C8102E", "#6CACE4"], ["Salernitana", 63, "#8A1538", "#FFFFFF"], ["Cosenza", 62, "#C8102E", "#003DA5"], ["Crotone", 62, "#C8102E", "#003DA5"], ["Casertana", 61, "#C8102E", "#003DA5"], ["Audace Cerignola", 61, "#FFE500", "#003DA5"], ["Inter U23", 61, "#003DA5", "#000000"], ["Foggia", 60, "#C8102E", "#000000"], ["Monopoli", 60, "#00843D", "#FFFFFF"], ["Potenza", 60, "#C8102E", "#003DA5"], ["Casarano", 60, "#C8102E", "#003DA5"], ["Cavese", 59, "#003DA5", "#FFFFFF"], ["Giugliano", 59, "#FFE500", "#003DA5"], ["Picerno", 59, "#C8102E", "#003DA5"], ["Sorrento", 59, "#C8102E", "#000000"], ["Altamura", 59, "#FFFFFF", "#C8102E"], ["Scafatese", 59, "#FFE500", "#003DA5"], ["Savoia", 58, "#FFFFFF", "#000000"], ["Barletta", 58, "#FFFFFF", "#C8102E"]],
  "Ligue 3": [["Caen", 62, "#003DA5", "#C8102E"], ["Amiens", 62, "#FFFFFF", "#000000"], ["Bastia", 62, "#003DA5", "#FFFFFF"], ["Valenciennes", 61, "#C8102E", "#FFFFFF"], ["Rouen", 61, "#C8102E", "#FFFFFF"], ["Orléans", 60, "#FFE500", "#C8102E"], ["Fleury", 60, "#003DA5", "#FFFFFF"], ["Versailles", 60, "#003DA5", "#FFFFFF"], ["Concarneau", 60, "#003DA5", "#C8102E"], ["Quevilly-Rouen", 60, "#C8102E", "#FFE500"], ["Villefranche", 60, "#003DA5", "#FFFFFF"], ["Cannes", 60, "#C8102E", "#FFFFFF"], ["Bourg-en-Bresse", 59, "#FFFFFF", "#003DA5"], ["Aubagne", 59, "#FFE500", "#003DA5"], ["Le Puy", 59, "#003DA5", "#FFE500"], ["Paris 13 Atlético", 59, "#002D62", "#6CACE4"], ["Thionville", 58, "#002D62", "#FFE500"], ["La Roche-sur-Yon", 57, "#FFE500", "#003DA5"]],
  "Liga 3": [["Paços de Ferreira", 61, "#FFE500", "#00843D"], ["Oliveirense", 60, "#C8102E", "#003DA5"], ["Belenenses", 60, "#003DA5", "#FFFFFF"], ["Varzim", 60, "#000000", "#FFFFFF"], ["Trofense", 59, "#C8102E", "#003DA5"], ["Mafra", 59, "#00843D", "#FFE500"], ["Atlético CP", 59, "#FFE500", "#003DA5"], ["Fafe", 59, "#FFE500", "#000000"], ["Vitória Guimarães B", 59, "#FFFFFF", "#000000"], ["Sporting da Covilhã", 59, "#00843D", "#FFFFFF"], ["Paredes", 58, "#003DA5", "#FFFFFF"], ["São João de Ver", 58, "#C8102E", "#003DA5"], ["União de Santarém", 58, "#C8102E", "#FFFFFF"], ["Caldas", 58, "#000000", "#FFFFFF"], ["Lusitano de Évora", 58, "#00843D", "#FFFFFF"], ["Marco 09", 57, "#003DA5", "#FFFFFF"], ["Leça", 57, "#00843D", "#FFFFFF"], ["Vianense", 57, "#003DA5", "#FFFFFF"], ["Louletano", 57, "#003DA5", "#FFFFFF"], ["Vitória de Sernache", 56, "#C8102E", "#FFFFFF"]],
  "Scottish League One": [["Ross County", 61, "#002D62", "#C8102E"], ["Hamilton Academical", 59, "#C8102E", "#FFFFFF"], ["Airdrieonians", 59, "#FFFFFF", "#C8102E"], ["Queen of the South", 57, "#003DA5", "#FFFFFF"], ["Alloa Athletic", 57, "#FFE500", "#000000"], ["East Kilbride", 56, "#003DA5", "#FFE500"], ["Montrose", 56, "#003DA5", "#FFFFFF"], ["East Fife", 56, "#000000", "#FFE500"], ["Cove Rangers", 56, "#003DA5", "#FFFFFF"], ["Peterhead", 55, "#003DA5", "#FFFFFF"]],
  "Brasileirão Série C": [["Paysandu", 63, "#003DA5", "#FFFFFF"], ["Guarani", 62, "#00843D", "#FFFFFF"], ["Amazonas", 62, "#00843D", "#FFE500"], ["Volta Redonda", 61, "#FFE500", "#000000"], ["Ferroviária", 61, "#C8102E", "#FFFFFF"], ["Santa Cruz", 61, "#C8102E", "#000000"], ["Botafogo-PB", 61, "#000000", "#FFFFFF"], ["Ituano", 61, "#C8102E", "#000000"], ["Figueirense", 60, "#000000", "#FFFFFF"], ["Brusque", 60, "#FFE500", "#00843D"], ["Maringá", 60, "#003DA5", "#C8102E"], ["Caxias", 60, "#8A1538", "#003DA5"], ["Ypiranga", 60, "#FFE500", "#00843D"], ["Inter de Limeira", 60, "#000000", "#FFFFFF"], ["Floresta", 59, "#00843D", "#FFFFFF"], ["Confiança", 59, "#003DA5", "#FFFFFF"], ["Anápolis", 58, "#C8102E", "#FFFFFF"], ["Itabaiana", 58, "#003DA5", "#C8102E"], ["Maranhão", 58, "#8A1538", "#FFFFFF"], ["Barra FC", 58, "#003DA5", "#FFE500"]],
  "USL Championship": [["Louisville City", 64, "#5B2C83", "#FFE500"], ["Charleston Battery", 64, "#000000", "#FFE500"], ["Tampa Bay Rowdies", 64, "#00843D", "#FFE500"], ["Sacramento Republic", 64, "#8A1538", "#FFFFFF"], ["Pittsburgh Riverhounds", 63, "#000000", "#FFE500"], ["Detroit City", 62, "#8A1538", "#FFE500"], ["New Mexico United", 62, "#000000", "#FFE500"], ["FC Tulsa", 62, "#002D62", "#B4975A"], ["San Antonio FC", 62, "#000000", "#C8102E"], ["Orange County SC", 62, "#F37021", "#000000"], ["Phoenix Rising", 62, "#C8102E", "#000000"], ["Colorado Springs Switchbacks", 62, "#003DA5", "#000000"], ["Rhode Island FC", 62, "#002D62", "#FFE500"], ["El Paso Locomotive", 61, "#002D62", "#6CACE4"], ["Indy Eleven", 61, "#003DA5", "#C8102E"], ["Hartford Athletic", 61, "#00843D", "#003DA5"], ["Lexington SC", 61, "#00843D", "#000000"], ["Las Vegas Lights", 60, "#FFE500", "#F4A6C0"], ["Oakland Roots", 60, "#000000", "#00843D"], ["Loudoun United", 60, "#C8102E", "#FFFFFF"], ["Miami FC", 60, "#F37021", "#003DA5"], ["Birmingham Legion", 59, "#000000", "#B4975A"], ["Monterey Bay", 59, "#6CACE4", "#002D62"], ["Brooklyn FC", 59, "#000000", "#6CACE4"], ["Sporting Jacksonville", 58, "#002D62", "#00A3AD"]],
  "Liga de Expansión MX": [["Atlético Morelia", 62, "#FFE500", "#C8102E"], ["Atlético La Paz", 61, "#003DA5", "#FFFFFF"], ["Leones Negros", 61, "#000000", "#C8102E"], ["Cancún FC", 61, "#6CACE4", "#002D62"], ["Tapatío", 61, "#C8102E", "#003DA5"], ["Jaiba Brava", 61, "#6CACE4", "#FFFFFF"], ["Piratas", 60, "#C8102E", "#000000"], ["Venados", 60, "#00843D", "#FFE500"], ["Mineros de Zacatecas", 60, "#C8102E", "#FFFFFF"], ["Tepatitlán", 60, "#C8102E", "#FFFFFF"], ["Correcaminos", 59, "#F37021", "#003DA5"], ["Tlaxcala", 59, "#C8102E", "#FFFFFF"], ["Alebrijes de Oaxaca", 59, "#F37021", "#000000"], ["Dorados de Sinaloa", 58, "#B4975A", "#000000"], ["Alacranes de Durango", 58, "#C8102E", "#000000"], ["Cruz Azul Hidalgo", 58, "#003DA5", "#FFFFFF"]],
  "J2 League": [["Consadole Sapporo", 63, "#C8102E", "#000000"], ["RB Omiya Ardija", 63, "#F37021", "#002D62"], ["Yokohama FC", 63, "#6CACE4", "#FFFFFF"], ["Shonan Bellmare", 63, "#7AC143", "#003DA5"], ["Albirex Niigata", 63, "#F37021", "#003DA5"], ["Vegalta Sendai", 62, "#FFE500", "#003DA5"], ["Júbilo Iwata", 62, "#6CACE4", "#FFFFFF"], ["Tokushima Vortis", 62, "#003DA5", "#00843D"], ["Sagan Tosu", 62, "#6CACE4", "#F4A6C0"], ["Montedio Yamagata", 61, "#003DA5", "#FFFFFF"], ["Ventforet Kofu", 61, "#003DA5", "#C8102E"], ["Iwaki FC", 61, "#C8102E", "#002D62"], ["Oita Trinita", 60, "#003DA5", "#FFE500"], ["FC Imabari", 60, "#FFE500", "#003DA5"], ["Blaublitz Akita", 60, "#003DA5", "#FFFFFF"], ["Kataller Toyama", 59, "#003DA5", "#C8102E"], ["Fujieda MYFC", 59, "#5B2C83", "#FFFFFF"], ["Tegevajaro Miyazaki", 59, "#FFFFFF", "#000000"], ["Tochigi City", 59, "#002D62", "#C8102E"], ["Vanraure Hachinohe", 58, "#00843D", "#FFFFFF"]],
  "J3 League": [["Renofa Yamaguchi", 59, "#F37021", "#000000"], ["Ehime FC", 59, "#F37021", "#002D62"], ["Roasso Kumamoto", 59, "#C8102E", "#FFFFFF"], ["Tochigi SC", 58, "#FFE500", "#003DA5"], ["Matsumoto Yamaga", 58, "#00843D", "#FFFFFF"], ["Zweigen Kanazawa", 58, "#C8102E", "#FFFFFF"], ["FC Osaka", 58, "#6CACE4", "#FFFFFF"], ["Kagoshima United", 58, "#002D62", "#FFFFFF"], ["Fukushima United", 57, "#C8102E", "#FFFFFF"], ["Thespa Gunma", 57, "#002D62", "#FFE500"], ["SC Sagamihara", 57, "#00843D", "#000000"], ["Nagano Parceiro", 57, "#F37021", "#002D62"], ["FC Gifu", 57, "#00843D", "#FFFFFF"], ["Nara Club", 57, "#002D62", "#C8102E"], ["Gainare Tottori", 57, "#00843D", "#FFFFFF"], ["Kochi United", 57, "#C8102E", "#FFFFFF"], ["Giravanz Kitakyushu", 57, "#FFE500", "#C8102E"], ["FC Ryukyu", 57, "#8A1538", "#FFE500"], ["Reilac Shiga", 56, "#003DA5", "#FFFFFF"], ["Kamatamare Sanuki", 56, "#6CACE4", "#FFFFFF"]],
  "K League 2": [["Suwon Samsung Bluewings", 63, "#003DA5", "#C8102E"], ["Suwon FC", 62, "#002D62", "#C8102E"], ["Seoul E-Land", 62, "#002D62", "#FFFFFF"], ["Daegu FC", 62, "#6CACE4", "#FFFFFF"], ["Busan IPark", 61, "#C8102E", "#FFFFFF"], ["Chungnam Asan", 60, "#003DA5", "#FFE500"], ["Gimpo FC", 60, "#00843D", "#002D62"], ["Seongnam FC", 60, "#000000", "#FFFFFF"], ["Jeonnam Dragons", 60, "#FFE500", "#000000"], ["Gyeongnam FC", 59, "#C8102E", "#000000"], ["Hwaseong FC", 59, "#F37021", "#002D62"], ["Yongin FC", 58, "#C8102E", "#002D62"], ["Chungbuk Cheongju", 58, "#002D62", "#C8102E"], ["Cheonan City", 58, "#6CACE4", "#002D62"], ["Paju Frontier", 57, "#002D62", "#003DA5"], ["Ansan Greeners", 56, "#00843D", "#FFFFFF"], ["Gimhae FC", 56, "#C8102E", "#FFE500"]],
  "China League One": [["Changchun Yatai", 60, "#00843D", "#FFFFFF"], ["Guangdong GZ-Power", 60, "#003DA5", "#FFFFFF"], ["Nantong Zhiyun", 59, "#003DA5", "#FFE500"], ["Shaanxi Union", 59, "#C8102E", "#FFFFFF"], ["Guangxi Hengchen", 58, "#00843D", "#FFFFFF"], ["Shenzhen Juniors", 58, "#6CACE4", "#FFFFFF"], ["Yanbian Longding", 58, "#C8102E", "#FFFFFF"], ["Shijiazhuang Gongfu", 58, "#C8102E", "#003DA5"], ["Meizhou Hakka", 57, "#FFE500", "#C8102E"], ["Wuxi Wugo", 57, "#003DA5", "#FFFFFF"], ["Dalian K'un City", 57, "#6CACE4", "#003DA5"], ["Nanjing City", 57, "#C8102E", "#002D62"], ["Suzhou Dongwu", 57, "#C8102E", "#000000"], ["Ningbo", 56, "#003DA5", "#FFE500"], ["Dingnan United", 56, "#FFE500", "#C8102E"], ["Foshan Nanshi", 55, "#C8102E", "#FFE500"]],
  "Saudi First Division": [["Damac", 64, "#C8102E", "#FFE500"], ["Al Okhdood", 64, "#6CACE4", "#FFFFFF"], ["Al Ula", 63, "#00A3AD", "#000000"], ["Al Raed", 63, "#C8102E", "#000000"], ["Al Najma", 62, "#00843D", "#FFFFFF"], ["Al Wehda", 62, "#C8102E", "#FFFFFF"], ["Al Orobah", 62, "#FFE500", "#00843D"], ["Al Tai", 61, "#C8102E", "#FFFFFF"], ["Al Jabalain", 61, "#6CACE4", "#FFFFFF"], ["Al Adalah", 60, "#C8102E", "#FFE500"], ["Al Zulfi", 59, "#003DA5", "#FFFFFF"], ["Al Bukiryah", 59, "#00843D", "#FFFFFF"], ["Jeddah", 59, "#003DA5", "#00843D"], ["Al Jandal", 59, "#FFE500", "#003DA5"], ["Al Anwar", 58, "#00843D", "#FFE500"]],
  "I liga": [["Lechia Gdańsk", 62, "#00843D", "#FFFFFF"], ["Polonia Warsaw", 61, "#000000", "#FFFFFF"], ["ŁKS Łódź", 61, "#FFFFFF", "#C8102E"], ["Termalica Nieciecza", 61, "#F37021", "#003DA5"], ["Ruch Chorzów", 61, "#003DA5", "#FFFFFF"], ["Arka Gdynia", 61, "#FFE500", "#003DA5"], ["Miedź Legnica", 60, "#00843D", "#003DA5"], ["Stal Mielec", 60, "#FFFFFF", "#003DA5"], ["Puszcza Niepołomice", 60, "#00843D", "#FFE500"], ["Stal Rzeszów", 59, "#003DA5", "#FFFFFF"], ["Chrobry Głogów", 59, "#F37021", "#000000"], ["Pogoń Grodzisk Mazowiecki", 59, "#00843D", "#FFFFFF"], ["Odra Opole", 59, "#003DA5", "#C8102E"], ["Polonia Bytom", 59, "#003DA5", "#C8102E"], ["Warta Poznań", 58, "#00843D", "#FFFFFF"], ["Pogoń Siedlce", 58, "#FFFFFF", "#003DA5"], ["Podbeskidzie", 58, "#C8102E", "#003DA5"], ["Unia Skierniewice", 56, "#FFE500", "#00843D"]],
  "Swiss Challenge League": [["Winterthur", 63, "#C8102E", "#FFFFFF"], ["Yverdon", 63, "#00843D", "#FFE500"], ["Aarau", 62, "#FFFFFF", "#000000"], ["Lausanne-Ouchy", 61, "#003DA5", "#FFFFFF"], ["Neuchâtel Xamax", 60, "#C8102E", "#000000"], ["Wil", 59, "#000000", "#FFFFFF"], ["Étoile Carouge", 59, "#6CACE4", "#8A1538"], ["Kriens", 58, "#00843D", "#FFFFFF"], ["Rapperswil-Jona", 58, "#C8102E", "#FFFFFF"], ["Stade Nyonnais", 58, "#FFE500", "#000000"]],
  "Danish 1st Division": [["Vejle", 63, "#C8102E", "#FFFFFF"], ["AaB", 62, "#C8102E", "#FFFFFF"], ["Esbjerg", 61, "#003DA5", "#FFFFFF"], ["Fredericia", 61, "#C8102E", "#FFFFFF"], ["Hvidovre", 61, "#C8102E", "#003DA5"], ["Hillerød", 60, "#F37021", "#003DA5"], ["Kolding", 59, "#003DA5", "#FFFFFF"], ["Hobro", 59, "#FFE500", "#003DA5"], ["Aarhus Fremad", 59, "#FFE500", "#000000"], ["HB Køge", 59, "#003DA5", "#000000"], ["AB Gladsaxe", 58, "#00843D", "#FFFFFF"], ["Vendsyssel", 58, "#003DA5", "#FFFFFF"]],
  "Norwegian First Division": [["Strømsgodset", 63, "#003DA5", "#FFFFFF"], ["Haugesund", 62, "#FFFFFF", "#003DA5"], ["Stabæk", 61, "#003DA5", "#000000"], ["Bryne", 61, "#C8102E", "#FFFFFF"], ["Kongsvinger", 60, "#C8102E", "#FFFFFF"], ["Odd", 60, "#000000", "#FFFFFF"], ["Egersund", 60, "#FFE500", "#000000"], ["Ranheim", 58, "#003DA5", "#FFFFFF"], ["Lyn", 58, "#FFFFFF", "#C8102E"], ["Sogndal", 58, "#FFFFFF", "#000000"], ["Hødd", 57, "#003DA5", "#FFFFFF"], ["Moss", 57, "#FFE500", "#000000"], ["Sandnes Ulf", 57, "#6CACE4", "#FFFFFF"], ["Strømmen", 56, "#C8102E", "#FFFFFF"], ["Åsane", 56, "#F37021", "#FFFFFF"], ["Raufoss", 56, "#FFE500", "#000000"]],
  "Superettan": [["Norrköping", 64, "#003DA5", "#FFFFFF"], ["Östers IF", 62, "#C8102E", "#FFFFFF"], ["Värnamo", 61, "#C8102E", "#FFFFFF"], ["Falkenberg", 60, "#FFE500", "#FFFFFF"], ["Varberg", 60, "#00843D", "#000000"], ["Landskrona BoIS", 60, "#000000", "#FFFFFF"], ["Helsingborg", 60, "#C8102E", "#003DA5"], ["Östersund", 59, "#C8102E", "#000000"], ["Sandviken", 59, "#000000", "#FFFFFF"], ["Oddevold", 59, "#003DA5", "#FFFFFF"], ["Nordic United", 58, "#002D62", "#FFE500"], ["Brage", 58, "#00843D", "#FFFFFF"], ["Örebro SK", 58, "#000000", "#FFFFFF"], ["Norrby", 57, "#003DA5", "#FFFFFF"], ["GIF Sundsvall", 57, "#003DA5", "#FFFFFF"], ["Ljungskile", 56, "#00843D", "#FFE500"]],
  "Czech National League": [["Dukla Prague", 61, "#FFE500", "#8A1538"], ["Artis Brno", 60, "#000000", "#C8102E"], ["Táborsko", 59, "#003DA5", "#FFE500"], ["Vysočina Jihlava", 58, "#FFE500", "#003DA5"], ["Viktoria Žižkov", 58, "#C8102E", "#FFFFFF"], ["Opava", 58, "#FFE500", "#003DA5"], ["Slavia Prague B", 58, "#C8102E", "#FFFFFF"], ["Příbram", 57, "#00843D", "#000000"], ["Prostějov", 57, "#003DA5", "#FFFFFF"], ["Hanácká Slavia Kroměříž", 57, "#C8102E", "#FFFFFF"], ["Baník Ostrava B", 57, "#003DA5", "#FFFFFF"], ["Třinec", 56, "#C8102E", "#FFFFFF"], ["Ústí nad Labem", 56, "#FFFFFF", "#C8102E"], ["Vlašim", 56, "#003DA5", "#FFFFFF"], ["Kladno", 55, "#003DA5", "#FFFFFF"], ["Arsenal Česká Lípa", 55, "#C8102E", "#FFE500"]],
  "Croatian First League": [["Vukovar 1991", 60, "#003DA5", "#FFFFFF"], ["Cibalia", 58, "#003DA5", "#FFFFFF"], ["Sesvete", 57, "#C8102E", "#FFFFFF"], ["Dugopolje", 57, "#003DA5", "#C8102E"], ["Dubrava", 57, "#003DA5", "#FFE500"], ["BSK Bijelo Brdo", 56, "#003DA5", "#FFFFFF"], ["Karlovac 1919", 56, "#6CACE4", "#FFFFFF"], ["Opatija", 56, "#003DA5", "#FFFFFF"], ["Orijent", 56, "#C8102E", "#FFFFFF"], ["Hrvace", 56, "#00843D", "#FFFFFF"], ["Croatia Zmijavci", 55, "#C8102E", "#003DA5"]],
  "Serbian First League": [["TSC Bačka Topola", 62, "#003DA5", "#FFFFFF"], ["Javor Ivanjica", 60, "#00843D", "#FFE500"], ["Spartak Subotica", 60, "#003DA5", "#FFFFFF"], ["Napredak", 59, "#C8102E", "#FFFFFF"], ["Jedinstvo", 58, "#C8102E", "#FFFFFF"], ["Voždovac", 59, "#C8102E", "#003DA5"], ["Borac 1926", 58, "#C8102E", "#FFFFFF"], ["Smederevo 1924", 58, "#003DA5", "#FFFFFF"], ["Metalac", 57, "#003DA5", "#C8102E"], ["OFK Vršac", 57, "#00843D", "#FFFFFF"], ["Dubočica", 57, "#003DA5", "#FFFFFF"], ["Loznica", 57, "#00843D", "#FFFFFF"], ["Grafičar", 57, "#C8102E", "#FFFFFF"], ["Bor 1919", 56, "#000000", "#F37021"], ["Proleter 023", 56, "#C8102E", "#FFFFFF"], ["Teleoptik", 56, "#000000", "#FFFFFF"]],
  "Liga II": [["Steaua București", 61, "#C8102E", "#003DA5"], ["Unirea Slobozia", 60, "#00843D", "#FFFFFF"], ["Metaloglobus", 59, "#003DA5", "#FFFFFF"], ["Chindia Târgoviște", 59, "#C8102E", "#003DA5"], ["ASA Târgu Mureș", 59, "#003DA5", "#C8102E"], ["Bihor Oradea", 59, "#C8102E", "#003DA5"], ["Reșița", 59, "#C8102E", "#000000"], ["Politehnica Timișoara", 59, "#5B2C83", "#FFFFFF"], ["Slatina", 58, "#003DA5", "#FFFFFF"], ["Concordia Chiajna", 58, "#003DA5", "#C8102E"], ["Șelimbăr", 58, "#FFE500", "#003DA5"], ["Metalul Buzău", 58, "#C8102E", "#FFE500"], ["Bacău", 57, "#C8102E", "#003DA5"], ["Gloria Bistrița", 57, "#003DA5", "#FFFFFF"], ["Afumați", 57, "#003DA5", "#FFE500"], ["Dumbrăvița", 57, "#00843D", "#FFFFFF"], ["Olimpia Satu Mare", 57, "#C8102E", "#FFFFFF"], ["Cetatea Suceava", 56, "#FFE500", "#003DA5"], ["Râmnicu Vâlcea", 56, "#C8102E", "#003DA5"], ["Ștefănești", 56, "#003DA5", "#FFE500"], ["Popești-Leordeni", 56, "#FFE500", "#C8102E"]],
  "Hungarian NB II": [["Fehérvár", 60, "#C8102E", "#003DA5"], ["Diósgyőr", 60, "#C8102E", "#FFFFFF"], ["Kecskemét", 59, "#5B2C83", "#FFFFFF"], ["Mezőkövesd", 59, "#FFE500", "#003DA5"], ["Kazincbarcika", 58, "#003DA5", "#FFE500"], ["Csákvár", 58, "#003DA5", "#C8102E"], ["Gyirmót", 58, "#FFE500", "#003DA5"], ["Szeged-Csanád", 58, "#003DA5", "#FFFFFF"], ["BVSC-Zugló", 57, "#003DA5", "#FFE500"], ["Kozármisleny", 57, "#00843D", "#FFFFFF"], ["Soroksár", 57, "#C8102E", "#FFFFFF"], ["Szentlőrinc", 56, "#00843D", "#FFFFFF"], ["Ajka", 56, "#C8102E", "#FFFFFF"], ["Tiszakécske", 56, "#6CACE4", "#FFFFFF"], ["Nagykanizsa", 56, "#003DA5", "#C8102E"], ["Karcag", 55, "#C8102E", "#000000"]],
  "Slovak 2. Liga": [["Prešov", 59, "#C8102E", "#003DA5"], ["Petržalka", 58, "#000000", "#FFFFFF"], ["Zlaté Moravce", 58, "#FFE500", "#000000"], ["Liptovský Mikuláš", 57, "#C8102E", "#FFFFFF"], ["Považská Bystrica", 57, "#003DA5", "#FFFFFF"], ["Šamorín", 57, "#003DA5", "#FFFFFF"], ["Pohronie", 57, "#C8102E", "#000000"], ["Slovan Bratislava B", 57, "#6CACE4", "#FFFFFF"], ["Žilina B", 57, "#FFE500", "#00843D"], ["Zvolen", 56, "#00843D", "#FFFFFF"], ["Inter Bratislava", 56, "#FFE500", "#000000"], ["Malženice", 56, "#C8102E", "#003DA5"], ["Lehota pod Vtáčnikom", 55, "#003DA5", "#FFFFFF"], ["Humenné", 55, "#00843D", "#FFE500"], ["Galanta", 54, "#003DA5", "#FFFFFF"], ["Bytča", 54, "#00843D", "#FFFFFF"]],
  "Ukrainian First League": [["Oleksandriya", 62, "#FFE500", "#000000"], ["SC Poltava", 59, "#00843D", "#FFFFFF"], ["Metalist Kharkiv", 58, "#FFE500", "#003DA5"], ["Viktoriya Sumy", 58, "#C8102E", "#FFFFFF"], ["Inhulets", 58, "#003DA5", "#C8102E"], ["Ahrobiznes", 57, "#00843D", "#FFE500"], ["Prykarpattia", 57, "#003DA5", "#00843D"], ["Nyva Ternopil", 57, "#00843D", "#FFE500"], ["Kulykiv-Bilka", 57, "#003DA5", "#FFE500"], ["UCSA Tarasivka", 57, "#003DA5", "#FFFFFF"], ["Feniks-Mariupol", 56, "#F37021", "#000000"], ["FC Chernihiv", 56, "#000000", "#FFE500"], ["Probiy Horodenka", 56, "#C8102E", "#00843D"], ["Lokomotyv Kyiv", 55, "#C8102E", "#FFFFFF"], ["Kolos-2", 55, "#FFE500", "#000000"], ["Polissya-2", 55, "#00843D", "#FFE500"]],
  "Ykkösliiga": [["KTP", 58, "#003DA5", "#FFFFFF"], ["Haka", 58, "#C8102E", "#000000"], ["PK-35", 57, "#C8102E", "#000000"], ["JIPPO", 56, "#003DA5", "#000000"], ["EIF", 56, "#003DA5", "#FFFFFF"], ["JäPS", 55, "#003DA5", "#FFFFFF"], ["KäPa", 55, "#6CACE4", "#FFFFFF"], ["MP", 55, "#003DA5", "#FFFFFF"], ["Klubi 04", 55, "#003DA5", "#FFFFFF"], ["SJK Akatemia", 54, "#000000", "#FFFFFF"]],
  "Categoría Primera B": [["Envigado", 61, "#FF6600", "#000000"], ["Unión Magdalena", 60, "#003DA5", "#C8102E"], ["Real Cartagena", 60, "#FFE500", "#00843D"], ["Deportes Quindío", 60, "#00843D", "#FFE500"], ["Patriotas", 59, "#C8102E", "#003DA5"], ["Tigres", 58, "#F37021", "#000000"], ["Internacional de Palmira", 58, "#C8102E", "#003DA5"], ["Barranquilla FC", 58, "#C8102E", "#FFFFFF"], ["Bogotá FC", 58, "#FFE500", "#C8102E"], ["Orsomarso", 57, "#00843D", "#FFFFFF"], ["Boca Juniors de Cali", 57, "#003DA5", "#FFE500"], ["Real Cundinamarca", 57, "#00843D", "#FFE500"], ["Itagüí Leones", 57, "#FFE500", "#003DA5"], ["Atlético Cali", 57, "#C8102E", "#003DA5"], ["Independiente Yumbo", 57, "#C8102E", "#FFFFFF"], ["Real Santander", 56, "#00843D", "#C8102E"]],
  "Primera B de Chile": [["Unión Española", 60, "#C8102E", "#FFFFFF"], ["Deportes Iquique", 60, "#C8102E", "#FFE500"], ["Cobreloa", 60, "#F37021", "#FFFFFF"], ["Santiago Wanderers", 60, "#00843D", "#FFFFFF"], ["San Luis", 59, "#FFE500", "#000000"], ["Magallanes", 59, "#6CACE4", "#FFFFFF"], ["Deportes Antofagasta", 59, "#6CACE4", "#FFFFFF"], ["Deportes Copiapó", 59, "#C8102E", "#FFFFFF"], ["Deportes Recoleta", 58, "#FFE500", "#003DA5"], ["San Marcos de Arica", 58, "#003DA5", "#FFFFFF"], ["Deportes Temuco", 58, "#00843D", "#FFFFFF"], ["Curicó Unido", 58, "#C8102E", "#FFFFFF"], ["Rangers de Talca", 58, "#C8102E", "#000000"], ["Deportes Puerto Montt", 57, "#00843D", "#FFFFFF"], ["Deportes Santa Cruz", 57, "#003DA5", "#C8102E"], ["Unión San Felipe", 57, "#C8102E", "#FFFFFF"]]
};
const CLUBS = Object.entries(CLUB_DATA).flatMap(([league, list]) => list.map(([name, str]) => ({ name, league, str })));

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
const CLUB_COLORS = Object.fromEntries(Object.values(CLUB_DATA).flat().map(([name, , c1, c2]) => [name, c2 ? [c1, c2] : [c1]]));
const clubByName = name => CLUBS.find(c => c.name === name);
const hash = s => { let h = 2166136261; for (const ch of s) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; return Math.imul(h, 2246822507) >>> 0; };
const toRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const shade = (h, t) => '#' + toRgb(h).map(v => Math.round(t < 0 ? v * (1 + t) : v + (255 - v) * t).toString(16).padStart(2, '0')).join('');
const bright = h => { const [r, g, b] = toRgb(h); return (r * .299 + g * .587 + b * .114) / 255; };

// Every club gets its own original crest, built from its colours: a shield shape, a pattern and an emblem picked by its name
const SHIELDS = [
  'M4 4H44V30C44 43 34 50 24 54C14 50 4 43 4 30Z',
  'M24 2C31 6 38 7 45 6V29C45 43 35 50 24 54C13 50 3 43 3 29V6C10 7 17 6 24 2Z',
  'M4 7C11 7 17 6 24 3C31 6 37 7 44 7C42 13 46 20 45 28C44 42 34 48 24 54C14 48 4 42 3 28C2 20 6 13 4 7Z',
  'M24 5.5A21.5 21.5 0 1 1 23.990 5.5Z',
  'M5 3H43L46 15V35L24 54L2 35V15Z',
  'M4 4H44V38C44 47 34 47 24 54C14 47 4 47 4 38Z',
];
const PATTERNS = {
  plain: () => '',
  halves: b => `<path d="M24 0H50V56H24Z" fill="${b}"/>`,
  stripes: b => `<path d="M7 0H13V56H7ZM20.5 0H27.5V56H20.5ZM35 0H41V56H35Z" fill="${b}"/>`,
  hoops: b => `<path d="M0 16H50V24H0ZM0 32H50V40H0ZM0 48H50V56H0Z" fill="${b}"/>`,
  sash: b => `<path d="M0 8L50 50V34L8 0H0Z" fill="${b}"/>`,
  chevron: b => `<path d="M0 44L24 26L48 44V56H40L24 42L8 56H0Z" fill="${b}"/>`,
  quarters: b => `<path d="M24 0H50V28H24ZM0 28H24V56H0Z" fill="${b}"/>`,
  pale: b => `<path d="M15 0H33V56H15Z" fill="${b}"/>`,
};
const EMBLEMS = [
  'M24 0L26.4 6.8H33.5L27.8 11L30 18L24 13.8L18 18L20.2 11L14.5 6.8H21.6Z',                      // star
  'M13 16L11 4L18 9.5L24 2L30 9.5L37 4L35 16Z',                                                   // crown
  'M14 17V3H18V6H22V3H26V6H30V3H34V17H27V12A3 3 0 0 0 21 12V17Z',                                      // tower
  'M24 1C29 6 31 9 31 12.5A7 7 0 0 1 17 12.5C17 9 20 8 20 5C22 6 23 8 24 1Z',                         // flame
  'M8 17L18 4L23 10L27 6L40 17Z',                                                                    // peaks
  'M10 5C14 1 18 9 24 5C30 1 34 9 38 5V9C34 13 30 5 24 9C18 13 14 5 10 9ZM10 12C14 8 18 16 24 12C30 8 34 16 38 12V16C34 20 30 12 24 16C18 20 14 12 10 16Z', // waves
  'M27 0L16 10H23L20 18L32 7H25Z',                                                                   // bolt
  'M24 2A8 8 0 1 1 23.990 2ZM24 6L20.5 8.5L21.8 12.5H26.2L27.5 8.5Z',                           // ball
];
const crestParts = {};
function crestOf(name) {
  if (crestParts[name]) return crestParts[name];
  const h = hash(name), [c1, c2 = shade(c1, bright(c1) > .5 ? -.55 : .7)] = CLUB_COLORS[name] || ['#334155'];
  const pats = Object.keys(PATTERNS);
  const dark = shade(bright(c1) <= bright(c2) ? c1 : c2, -.25), light0 = bright(c1) > bright(c2) ? c1 : c2;
  const light = bright(light0) - bright(dark) < .38 ? '#ffffff' : light0;
  return crestParts[name] = { c1, c2, dark, light, shape: h % SHIELDS.length, pat: pats[(h >>> 4) % pats.length], emblem: EMBLEMS[(h >>> 9) % EMBLEMS.length], plate: (h >>> 14) % 3 };
}
let svgId = 0;
function crest(name) {
  const k = crestOf(name), id = 'c' + (++svgId), s = SHIELDS[k.shape], ini = initials(name);
  const text = (y, size, fill) => `<text x="24" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" font-weight="800">${ini}</text>`;
  // three ways to lay a crest out: emblem over a name band, name in the chief, or a roundel on the pattern
  const face = k.plate === 0
    ? `<path d="M0 27H50V44H0Z" fill="${k.dark}"/><path d="M0 26H50V27.6H0ZM0 43.4H50V45H0Z" fill="${k.light}"/><g transform="translate(24 6.500) scale(.95) translate(-24 0)"><path d="${k.emblem}" fill="${k.light}" stroke="${k.dark}" stroke-width="2.2" paint-order="stroke" fill-rule="evenodd"/></g>${text(41, 17, k.light)}`
    : k.plate === 1
      ? `<path d="M0 0H50V23H0Z" fill="${k.dark}"/><path d="M0 22H50V23.6H0Z" fill="${k.light}"/>${text(19.5, 15.5, k.light)}<g transform="translate(24 28) scale(1.05) translate(-24 0)"><path d="${k.emblem}" fill="${k.light}" stroke="${k.dark}" stroke-width="2.2" paint-order="stroke" fill-rule="evenodd"/></g>`
      : `<circle cx="24" cy="27" r="14.5" fill="${k.dark}" stroke="${k.light}" stroke-width="1.8"/>${text(33.2, 17.5, k.light)}`;
  return `<svg viewBox="0 0 48 56" aria-hidden="true"><defs><clipPath id="${id}"><path d="${s}"/></clipPath></defs>
    <g clip-path="url(#${id})"><path d="M0 0H50V56H0Z" fill="${k.c1}"/>${PATTERNS[k.pat](k.c2)}${face}<path d="M24 0H50V56H24Z" fill="#000" opacity=".1"/></g>
    <path d="${s}" fill="none" stroke="${k.light}" stroke-width="4"/><path d="${s}" fill="none" stroke="${k.dark}" stroke-width="1.6"/></svg>`;
}
// your own image in logos/ still wins; clubs without one are only looked up once
const noLogo = new Set();
function badge(club, cls = '') {
  if (!club) return '';
  const file = slug(club.name);
  return `<span class="badge ${cls}">${crest(club.name)}${noLogo.has(file) ? '' : `<img src="logos/${file}.png" alt="" onload="this.previousElementSibling.style.visibility='hidden'" onerror="noLogo.add('${file}');this.remove()">`}</span>`;
}

// ---------- drawn kit, trophies and stadium ----------
const SHIRT_NO = { GK: 1, RB: 2, LB: 3, CB: 5, CDM: 6, RM: 7, RW: 7, CM: 8, ST: 9, CF: 9, CAM: 10, LW: 11, LM: 11 };
function jersey(club, name, no) {
  const k = club ? crestOf(club.name) : { c1: '#8a8a8a', c2: '#5a5a5a', dark: '#222', light: '#fff', pat: 'plain' }, id = 'j' + (++svgId);
  const gk = no === 1, body = gk ? '#2f6f4f' : k.c1, trim = gk ? '#1d4633' : k.c2;
  const ink = !gk && k.pat === 'plain' && bright(k.c1) > .6 ? '#111' : '#fff', edge = ink === '#fff' ? '#111' : '#fff';
  const last = (name || '').trim().split(' ').slice(-1)[0].toUpperCase().slice(0, 12);
  const shape = 'M34 7C39 14 61 14 66 7L97 24L87 48L77 42V98H23V42L13 48L3 24Z';
  return `<svg class="jersey" viewBox="0 0 100 102" aria-hidden="true"><defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs>
    <g clip-path="url(#${id})"><path d="M0 0H100V102H0Z" fill="${body}"/>${gk || k.pat === 'plain' ? '' : `<g transform="translate(23 6) scale(1.125 1.700)">${PATTERNS[k.pat](trim)}</g>`}
      <path d="M0 0H23V60H0ZM77 0H100V60H77Z" fill="${trim}"/><path d="M77 42V102H64C70 82 72 62 77 42ZM23 42V102H31C28 82 27 62 23 42Z" fill="#000" opacity=".16"/>
      <path d="M34 7C39 14 61 14 66 7L70 9C62 20 38 20 30 9Z" fill="${edge === '#111' ? k.light : k.dark}"/></g>
    <path d="${shape}" fill="none" stroke="#000" stroke-opacity=".45" stroke-width="1.2"/>
    <g fill="${ink}" stroke="${edge}" stroke-width="2.6" paint-order="stroke" text-anchor="middle" font-weight="800" stroke-linejoin="round">
      ${last ? `<text x="50" y="36" font-size="11.5" ${last.length > 6 ? 'textLength="48" lengthAdjust="spacingAndGlyphs"' : ''}>${esc(last)}</text>` : ''}<text x="50" y="${last ? 77 : 70}" font-size="42">${no}</text></g></svg>`;
}

const METAL = { gold: ['#fff3b8', '#e2b53a', '#8a6414'], silver: ['#ffffff', '#b9c0c7', '#666e76'], bronze: ['#ffdcb5', '#c07c43', '#6b3d18'] };
const TROPHY_ART = {
  cup: 'M18 8H46C46 28 42 38 35 42V52H40V58H24V52H29V42C22 38 18 28 18 8ZM18 12H8C8 26 14 32 22 33L21 28C16 27 13 23 13 17H18ZM46 12H56C56 26 50 32 42 33L43 28C48 27 51 23 51 17H46Z',
  league: 'M16 16H48C48 34 43 42 35 45V53H41V58H23V53H29V45C21 42 16 34 16 16ZM14 9L19 13L25 6L32 12L39 6L45 13L50 9L48 16H16Z',
  tall: 'M24 5H40L42 9H22ZM23 11H41C46 24 38 32 36 40L37 52H42V58H22V52H27L28 40C26 32 18 24 23 11ZM22 14C10 14 9 30 27 33L26 29C16 27 15 19 21 18ZM42 14C54 14 55 30 37 33L38 29C48 27 49 19 43 18Z',
  globe: 'M32 5A15 15 0 1 1 31.990 5ZM27 36H37L40 52H42V58H22V52H24Z',
  ball: 'M32 5A19 19 0 1 1 31.990 5ZM22 45H42L47 58H17Z',
  boot: 'M13 17C17 21 23 20 27 15C31 22 37 25.5 45 27.5C53 29.5 57 33 57 40H14C10 33 11 25 13 17ZM15 40H21L20 45H16ZM25 40H31L30 45H26ZM40 40H46L45 45H41ZM50 40H56L55 45H51ZM30 40H38L40 52H44V58H22V52H28Z',
  star: 'M32 5L38.5 20.5L55 22L42.5 33L46 49.5L32 41L18 49.5L21.5 33L9 22L25.5 20.5ZM20 52H44V58H20Z',
  shield: 'M12 8H52V30C52 44 42 52 32 58C22 52 12 44 12 30Z',
};
const TROPHY_LINES = {
  cup: 'M23 13C23 24 25 31 28 35', league: 'M22 21C22 30 24 36 28 39M16 20H48', tall: 'M27 15C24 23 28 30 31 36', shield: 'M32 14L35.5 23H45L37.5 28.5L40 38L32 32.5L24 38L26.5 28.5L19 23H28.5Z',
  globe: 'M17 20H47M20 11.5H44M20 28.5H44M32 5C22 12 22 28 32 35C42 28 42 12 32 5', ball: 'M32 16L25 21L27.5 29H36.5L39 21ZM32 16V6M25 21L15 17M27.5 29L21 39M36.5 29L43 39M39 21L49 17',
  boot: 'M28 19L23.5 22.5M31.5 22.5L27.5 26.5M35.5 25L31.5 29.5M13 35C24 38 40 36 57 36.5', star: '',
};
function trophyArt(kind, metal = 'gold') {
  if (kind === 'medal') {
    const m = METAL[metal], id = 't' + (++svgId);
    return `<svg class="tro" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${m[0]}"/><stop offset=".45" stop-color="${m[1]}"/><stop offset="1" stop-color="${m[2]}"/></linearGradient></defs>
      <path d="M18 4H30L36 26H26ZM46 4H34L28 26H38Z" fill="#c4473d"/><path d="M22 4H26L33 26H29Z" fill="#fff"/><circle cx="32" cy="41" r="18" fill="url(#${id})" stroke="${m[2]}"/><path d="M32 30L35.2 37.3L43 38L37 43.2L38.9 51L32 46.8L25.1 51L27 43.2L21 38L28.8 37.3Z" fill="${m[2]}" opacity=".7"/></svg>`;
  }
  const m = METAL[metal], id = 't' + (++svgId);
  return `<svg class="tro" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="${m[2]}"/><stop offset=".22" stop-color="${m[1]}"/><stop offset=".4" stop-color="${m[0]}"/><stop offset=".62" stop-color="${m[1]}"/><stop offset="1" stop-color="${m[2]}"/></linearGradient></defs>
    <path d="${TROPHY_ART[kind]}" fill="url(#${id})" stroke="${m[2]}" stroke-width=".8" fill-rule="evenodd"/><path d="${TROPHY_LINES[kind]}" fill="none" stroke="${m[2]}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/><path d="M15 58H49V62H15Z" fill="#111" stroke="#3a3a3a" stroke-width=".6"/></svg>`;
}
// which trophy stands for which honour
function trophyFor(name) {
  if (name === "Ballon d'Or") return trophyArt('ball');
  if (/Golden Boot/.test(name)) return trophyArt('boot', /European/.test(name) ? 'silver' : 'gold');
  if (/MVP/.test(name)) return trophyArt('medal');
  if (name === 'Golden Boy') return trophyArt('star');
  if (name === 'World Cup') return trophyArt('globe');
  if (Object.values(CONFED_CUP).includes(name)) return trophyArt('globe', 'silver');
  if (name === 'Champions League') return trophyArt('tall', 'silver');
  if (name === 'Europa League') return trophyArt('tall', 'bronze');
  if (/^Promotion/.test(name)) return trophyArt('shield', 'silver');
  if (/U18|Youth/.test(name)) return trophyArt('cup', 'bronze');
  if (LEAGUES[name]) return trophyArt('league', SECOND_TIER.includes(name) ? 'silver' : 'gold');
  return trophyArt('cup', 'silver');
}
const cabinet = entries => `<div class="cabinet">${entries.map(([n, c]) => `<div class="cab">${trophyFor(n)}<b>${c > 1 ? `${c} x ` : ''}${esc(n)}</b></div>`).join('')}</div>`;

// a stand full of supporters in the home side's colours
const stands = {};
function stand(club, plain) {
  const name = club ? club.name : '';
  if (plain) { stand(club); return stands[name + '|svg']; }
  if (stands[name]) return stands[name];
  const k = club ? crestOf(name) : { c1: '#555', c2: '#888' };
  let h = hash(name || 'x'), out = '';
  const next = () => { h = Math.imul(h ^ (h >>> 13), 1540483477) >>> 0; h ^= h >>> 15; return (h >>> 0) / 4294967296; };
  const kit = [k.c1, k.c1, k.c1, k.c2, k.c2, '#3b3b3b', '#565656', '#262626'], skin = ['#e3b58f', '#c48a5f', '#8a5a3a', '#f0cba8'];
  for (let y = 0; y < 7; y++) for (let x = 0; x < 34; x++) {
    const cx = x * 9 + (y % 2 ? 4.5 : 0) + next() * 2, cy = 13 + y * 11 + next() * 2, c = kit[Math.floor(next() * kit.length)];
    out += `<path d="M${(cx - 3.8).toFixed(1)} ${(cy + 9).toFixed(1)}V${(cy + 5).toFixed(1)}Q${cx.toFixed(1)} ${(cy + 1).toFixed(1)} ${(cx + 3.8).toFixed(1)} ${(cy + 5).toFixed(1)}V${(cy + 9).toFixed(1)}Z" fill="${c}"/><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.2" fill="${skin[Math.floor(next() * 4)]}"/>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="306" height="92" viewBox="0 0 306 92"><rect width="306" height="92" fill="#141414"/>${out}</svg>`;
  stands[name + '|svg'] = 'url(data:image/svg+xml,' + encodeURIComponent(svg).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29') + ')';
  return stands[name] = `background-image:linear-gradient(rgba(0,0,0,.55),rgba(0,0,0,.05) 60%,rgba(0,0,0,.35)),url(data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29')})`;
}

// a club's two colours as CSS variables, for kits and stripes
const kitVars = club => { const [a, b] = (club && CLUB_COLORS[club.name]) || ['#3a3a3a']; return `--c1:${a};--c2:${b || a}`; };
const teamSide = (name, cls) => { const c = clubByName(name); return `<div class="sb-team ${cls}" style="${kitVars(c)}">${badge(c, 'big')}<span>${esc(name)}</span></div>`; };
function scoreboard(L, home, away, top) {
  const [h, a] = L.home ? [P.club.name, L.opp] : [L.opp, P.club.name];
  return `<div class="scoreboard"><div class="sb-top">${top}</div>
    ${teamSide(h, 'home')}<div class="sb-score"><b>${home}</b><i></i><b>${away}</b></div>${teamSide(a, 'away')}</div>`;
}

// ---------- squads ----------
const FIRST = ['Luca','Mateo','Noah','Liam','Ethan','Diego','Hugo','Marco','Tobias','Jonas','Rafael','Andre','Kai','Felix','Mohamed','Youssef','Amir','Ibrahim','Samuel','Daniel','Oliver','Thomas','Lucas','Nico','Pablo','Sergio','Javier','Mario','Enzo','Theo','Jude','Harvey','Callum','Reece','Finn','Alfie','Dylan','Jack','Leo','Milos','Nikola','Stefan','Pavel','Jakub','Viktor','Ante','Mirko','Takumi','Sota','Min-jun','Ji-ho','Santiago','Bruno','Tiago','Joao','Emre','Arda','Kerem','Bram','Sven','Ruben','Lars','Magnus','Erik','Mikkel','Sean','Ryan','Cole','Tyler','Brandon'];
const LAST = ['Rossi','Moretti','Bianchi','Silva','Santos','Costa','Fernandes','Garcia','Lopez','Torres','Morales','Herrera','Muller','Schmidt','Wagner','Becker','Hoffmann','Dubois','Martin','Bernard','Lefevre','Girard','Novak','Horvat','Petrovic','Jankovic','Kowalski','Nowak','Lewandowicz','Yilmaz','Demir','Kaya','Ozturk','Van Dijk','De Vries','Bakker','Visser','Jansen','Andersen','Nielsen','Larsen','Johansson','Lindqvist','Walsh','Murphy','Byrne','Kelly','Doyle','Hughes','Barnes','Carter','Fletcher','Hayes','Brooks','Reid','Adeyemi','Okafor','Mensah','Diallo','Traore','Keita','Toure','Haddad','Nakamura','Tanaka','Yamamoto','Park','Kim','Mendoza','Rivas'];
const FORMATION = { GK: 3, RB: 2, CB: 4, LB: 2, CDM: 2, CM: 3, CAM: 2, RW: 2, LW: 2, RM: 1, LM: 1, CF: 1, ST: 3 };

function buildSquad(club, youth) {
  const base = club.str - (youth ? 22 : 0);
  const used = new Set();
  const list = [];
  Object.entries(FORMATION).forEach(([pos, n]) => {
    for (let i = 0; i < n; i++) {
      let name;
      do { name = `${pick(FIRST)} ${pick(LAST)}`; } while (used.has(name));
      used.add(name);
      const depth = i === 0 ? ri(0, 4) : i === 1 ? ri(-4, 1) : ri(-9, -3);
      list.push({ name, pos, age: youth ? ri(15, 18) : ri(18, 35), ovr: clamp(base + depth, 40, 94) });
    }
  });
  return list;
}

const TRAITS = {
  poacher: { label: 'Poacher', note: 'lives on the shoulder — 15% more goals', g: 1.15 },
  playmaker: { label: 'Playmaker', note: 'sees the pass — 20% more assists', a: 1.2 },
  setpiece: { label: 'Dead-Ball Specialist', note: 'takes the free kicks and penalties', g: 1.08, a: 1.1, rate: .12 },
  engine: { label: 'Engine', note: 'never tires — far less fatigue', fit: .55 },
  leader: { label: 'Leader', note: 'drags the team with him — better ratings and selection', rate: .18, sel: 1.5 },
  press: { label: 'Press Monster', note: 'works the front line — rewarded in ratings', rate: .14 },
};
const hasTrait = k => (P.traits || []).includes(k);
const traitMul = f => (P.traits || []).reduce((m, k) => m * (TRAITS[k][f] || 1), 1);
const traitAdd = f => (P.traits || []).reduce((s, k) => s + (TRAITS[k][f] || 0), 0);
function pickTrait(k) {
  if (!TRAITS[k] || !(P.traitPts > 0) || hasTrait(k)) return;
  P.traits = (P.traits || []).concat([k]);
  P.traitPts--;
  render();
}

// Switching position: you keep the attributes, but it takes time to look natural there
const POS_SWITCH = {
  GK: [], CB: ['LB', 'RB', 'CDM'], LB: ['CB', 'LM', 'LWB'], RB: ['CB', 'RM', 'RWB'], LWB: ['LB', 'LM'], RWB: ['RB', 'RM'],
  CDM: ['CB', 'CM'], CM: ['CDM', 'CAM'], CAM: ['CM', 'LW', 'RW', 'CF'], LM: ['LW', 'LB'], RM: ['RW', 'RB'],
  LW: ['LM', 'CAM', 'ST', 'RW'], RW: ['RM', 'CAM', 'ST', 'LW'], CF: ['ST', 'CAM'], ST: ['CF', 'LW', 'RW'],
};
function switchPos(p) {
  if (!POS[p] || p === P.pos) return;
  P.posFrom = P.pos;
  P.pos = p;
  P.posAdapt = 2;
  P.note = `🔄 Retrained as a ${POS[p].label} — it will take a season or two to settle.`;
  render();
}
const adaptPull = () => 1 - clamp(P.posAdapt || 0, 0, 2) * .11;

const MGR_STYLES = [
  { k: 'youth', label: 'trusts youth', note: 'gives young players a run' },
  { k: 'pragmatic', label: 'pragmatic', note: 'picks on merit, nothing more' },
  { k: 'attacking', label: 'attack-minded', note: 'wants goals from everywhere' },
  { k: 'disciplinarian', label: 'a disciplinarian', note: 'has no patience for indiscipline' },
];
function newManager(club) {
  const st = pick(MGR_STYLES);
  return { name: `${pick(FIRST)} ${pick(LAST)}`, style: st.k, label: st.label, note: st.note, years: 0, club: club ? club.name : null };
}
function ensureManager() {
  if (!P.manager || P.manager.club !== (P.club ? P.club.name : null)) P.manager = newManager(P.club);
}

// the squad around you ages, loses players and signs replacements each summer
function evolveSquad() {
  if (!P.squadList || !P.club) return [];
  const out = [];
  P.squadList.forEach(p => {
    p.age++;
    p.ovr = clamp(p.ovr + (p.age <= 23 ? ri(0, 3) : p.age <= 28 ? ri(-1, 1) : p.age <= 32 ? ri(-3, 0) : ri(-5, -1)), 40, 94);
  });
  const leavers = P.squadList.filter(p => p.age >= 36 || (p.age >= 33 && Math.random() < .5) || Math.random() < .09);
  leavers.slice(0, 5).forEach(p => {
    out.push(`${p.name} (${p.pos}, ${p.age})`);
    const i = P.squadList.indexOf(p);
    const base = P.club.str - (P.stage === 'academy' ? 22 : 0);
    P.squadList[i] = { name: `${pick(FIRST)} ${pick(LAST)}`, pos: p.pos, age: P.stage === 'academy' ? ri(15, 18) : ri(18, 29), ovr: clamp(base + ri(-6, 3), 40, 94) };
  });
  return out;
}

// how good the players actually around you are: the best ten, you excluded
function mateAverage() {
  const list = (P.squadList || []).slice().sort((a, b) => b.ovr - a.ovr).slice(0, 10);
  if (!list.length) return P.club ? P.club.str : P.ovr;
  return list.reduce((s, p) => s + p.ovr, 0) / list.length;
}

function squad() {
  const youth = P.stage === 'academy';
  if (!P.squadOf || P.squadOf !== P.club.name + (youth ? '-y' : '')) {
    P.squadOf = P.club.name + (youth ? '-y' : '');
    P.squadList = buildSquad(P.club, youth);
    P.manager = newManager(P.club);
  }
  const me = { name: P.name, pos: P.pos, age: P.age, ovr: P.ovr, you: true };
  return P.squadList.concat([me]).sort((a, b) => b.ovr - a.ovr);
}

// Who in the squad is likely to score / set one up
function pickScorer(forGoal) {
  const list = P.squadList || [];
  const weights = list.map(p => (forGoal ? POS[p.pos].g : POS[p.pos].a) * (1 + (p.ovr - 60) / 40) + .01);
  let r = Math.random() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < list.length; i++) { r -= weights[i]; if (r <= 0) return list[i].name; }
  return list.length ? list[0].name : 'a teammate';
}

// ---------- attributes ----------
const ATTRS = [['pac', 'Pace'], ['sho', 'Shooting'], ['pas', 'Passing'], ['dri', 'Dribbling'], ['def', 'Defending'], ['phy', 'Physical']];
// a keeper's six are different skills entirely
const GK_ATTRS = { pac: 'Speed', sho: 'Kicking', pas: 'Distribution', dri: 'Handling', def: 'Diving', phy: 'Reflexes' };
const GK_SHORT = { pac: 'SPD', sho: 'KIC', pas: 'DIS', dri: 'HAN', def: 'DIV', phy: 'REF' };
const attrName = k => P.pos === 'GK' ? GK_ATTRS[k] : (ATTRS.find(a => a[0] === k) || [, k])[1];
const attrShort = k => P.pos === 'GK' ? GK_SHORT[k] : k.toUpperCase();
// How much each attribute counts towards the overall, by position
const ATTR_W = {
  GK:  { pac: .05, sho: .05, pas: .15, dri: .05, def: .45, phy: .25 },
  LB:  { pac: .20, sho: .05, pas: .18, dri: .12, def: .30, phy: .15 },
  RB:  { pac: .20, sho: .05, pas: .18, dri: .12, def: .30, phy: .15 },
  CB:  { pac: .10, sho: .03, pas: .12, dri: .05, def: .45, phy: .25 },
  CDM: { pac: .08, sho: .07, pas: .25, dri: .12, def: .30, phy: .18 },
  CM:  { pac: .10, sho: .13, pas: .32, dri: .20, def: .15, phy: .10 },
  CAM: { pac: .12, sho: .20, pas: .30, dri: .25, def: .05, phy: .08 },
  LM:  { pac: .22, sho: .13, pas: .25, dri: .25, def: .08, phy: .07 },
  RM:  { pac: .22, sho: .13, pas: .25, dri: .25, def: .08, phy: .07 },
  LW:  { pac: .26, sho: .22, pas: .16, dri: .28, def: .02, phy: .06 },
  RW:  { pac: .26, sho: .22, pas: .16, dri: .28, def: .02, phy: .06 },
  CF:  { pac: .18, sho: .32, pas: .14, dri: .22, def: .02, phy: .12 },
  ST:  { pac: .20, sho: .40, pas: .08, dri: .16, def: .02, phy: .14 },
};
// Natural shape of a player in each position, before training
const ATTR_BIAS = {
  GK:  { def: 6, phy: 4, pas: -4, sho: -22, dri: -16, pac: -14 },
  LB:  { pac: 6, def: 4, sho: -14, phy: -2 }, RB: { pac: 6, def: 4, sho: -14, phy: -2 },
  CB:  { def: 8, phy: 6, pac: -6, sho: -14, dri: -10 },
  CDM: { def: 6, pas: 2, phy: 4, sho: -8, pac: -4 },
  CM:  { pas: 6, dri: 2, def: -2, pac: -2 },
  CAM: { pas: 6, dri: 6, sho: 2, def: -12 },
  LM:  { pac: 5, dri: 5, def: -8 }, RM: { pac: 5, dri: 5, def: -8 },
  LW:  { pac: 8, dri: 8, sho: 2, def: -16, phy: -6 }, RW: { pac: 8, dri: 8, sho: 2, def: -16, phy: -6 },
  CF:  { sho: 8, dri: 4, def: -16 },
  ST:  { sho: 10, pac: 4, def: -18, pas: -6 },
};

// Output per 90, calibrated to what real top-25 players produce at a given overall:
// an 80-rated striker ~0.5 goals a game, a 90-rated one ~0.7; a 90-rated winger ~0.45 with 0.33 assists.
// Goals and assists per 90 for a player who is exactly average for his league
const GOAL_POS = { ST: .37, CF: .33, LW: .23, RW: .23, CAM: .18, LM: .13, RM: .13, CM: .075, CDM: .035, CB: .035, LB: .02, RB: .02, GK: 0 };
const ASSIST_POS = { ST: .1, CF: .15, LW: .2, RW: .2, CAM: .23, LM: .18, RM: .18, CM: .13, CDM: .06, CB: .015, LB: .11, RB: .11, GK: .002 };
// Everything is judged against the league you play in: every point above its average compounds,
// so the same player runs riot in a weaker league and has to work for it in a stronger one
// (the gain slows once you are eight or more clear, because even the very best get marked out of games)
const standard = (ovr, ref) => { const z = ovr - ref; return clamp(Math.exp(z < 0 ? z / 13 : Math.min(z, 8) / 17 + Math.max(0, z - 8) / 70), .3, 2); };
const goalsPer90 = (ovr, pos, ref) => (GOAL_POS[pos] || 0) * standard(ovr, ref);
const assistsPer90 = (ovr, pos, ref) => (ASSIST_POS[pos] || 0) * standard(ovr, ref);
const leagueAvgOf = league => { const c = CLUBS.filter(x => x.league === league); return c.length ? c.reduce((s, x) => s + x.str, 0) / c.length : 70; };
// what a good season's goals and assists per 90 look like in each role
const outputPar = pos => pos === 'CAM' ? .44 : POS[pos].g >= .25 ? .52 : POS[pos].cs ? .13 : .3;
// Defences double up on a player having a huge year, so totals flatten out instead of running away
const cooling = (n, from, span) => n <= from ? 1 : clamp(1 - (n - from) / span, 0, 1);
const MAX_ASSISTS = 27;

const ovrFrom = (attrs, pos) => Math.round(ATTRS.reduce((s, [k]) => s + attrs[k] * ATTR_W[pos][k], 0));

function initAttrs(target, pos) {
  const a = {};
  ATTRS.forEach(([k]) => { a[k] = clamp(target + (ATTR_BIAS[pos][k] || 0) + ri(-3, 3), 25, 95); });
  for (let i = 0; i < 24; i++) {            // nudge until the weighted overall matches
    const diff = target - ovrFrom(a, pos);
    if (!diff) break;
    ATTRS.forEach(([k]) => { a[k] = clamp(a[k] + Math.sign(diff) * (ATTR_W[pos][k] > .15 ? 1 : 0.4), 25, 95); });
  }
  ATTRS.forEach(([k]) => { a[k] = Math.round(a[k]); });
  return a;
}

function recalcOvr() {
  P.ovr = clamp(ovrFrom(P.attrs, P.pos), 40, 99);
  P.peak = Math.max(P.peak || 0, P.ovr);
}

const attrCap = () => clamp(P.pot + 8, 60, 99);

// Spend one point. Only two attributes can be trained in a single off-season.
// Spend points however you like: any attribute, any amount, and you can take them back
function spendXP(k, n = 1) {
  P.xpSpent = P.xpSpent || {};
  const cap = attrCap();
  let moved = 0;
  while (moved < n && P.xp > 0 && P.attrs[k] < cap) { P.attrs[k]++; P.xp--; moved++; }
  if (moved) { P.xpSpent[k] = (P.xpSpent[k] || 0) + moved; recalcOvr(); render(); }
}

function refundXP(k, n = 1) {
  P.xpSpent = P.xpSpent || {};
  let moved = 0;
  while (moved < n && (P.xpSpent[k] || 0) > 0) { P.attrs[k]--; P.xp++; P.xpSpent[k]--; moved++; }
  if (moved) { recalcOvr(); render(); }
}

// Decline eats away at the attributes that matter least to your game first
function declineAttrs(points) {
  const order = ATTRS.map(([k]) => k).sort((a, b) => ATTR_W[P.pos][a] - ATTR_W[P.pos][b]);
  for (let i = 0; i < points; i++) {
    const k = order[i % order.length];
    P.attrs[k] = Math.max(25, P.attrs[k] - 1);
  }
  recalcOvr();
}

// What last season suggests you should work on
function suggestedAttrs(s) {
  if (!s) return [];
  const per = s.apps ? (s.goals + s.assists) / s.apps : 0;
  const out = [];
  if (POS[P.pos].cs) out.push('def', 'phy');
  if (s.goals >= Math.max(4, s.apps * .25)) out.push('sho');
  if (s.assists >= Math.max(3, s.apps * .15)) out.push('pas');
  if (per > .4) out.push('dri');
  if (s.mins >= 2200) out.push('phy');
  if (!out.length) out.push(POS[P.pos].g >= .3 ? 'sho' : 'pas', 'pac');
  return [...new Set(out)].slice(0, 3);
}

// ---------- state ----------
let P = null;
let chosenPos = 'ST';
let chosenNation = NATIONS.find(n => n.name === 'USA');

// ---------- setup ----------
function initSetup() {
  renderNationPicker();
  const SPOT = { ST: [50, 9], CF: [50, 23], LW: [15, 17], RW: [85, 17], CAM: [50, 37], LM: [15, 44], RM: [85, 44], CM: [50, 51],
    CDM: [50, 65], LB: [15, 73], RB: [85, 73], CB: [50, 79], GK: [50, 92.5] };
  $('#positions').innerHTML = Object.entries(POS)
    .map(([k, v]) => `<button type="button" class="pos-btn ${k === chosenPos ? 'active' : ''}" data-pos="${k}" aria-pressed="${k === chosenPos}" style="left:${SPOT[k][0]}%;top:${SPOT[k][1]}%"><span class="shirt"><s class="kit"></s><span>${k}</span></span><small>${v.label}</small></button>`).join('');
  const total = new Set(Object.values(LEAGUE_COUNTRY)).size;
  $('#worldFacts').innerHTML = [[total, 'countries'], [Object.keys(LEAGUES).length, 'leagues'], [CLUBS.length, 'clubs']]
    .map(([n, t]) => `<div><b>${n}</b> ${t}</div>`).join('');
  $('#positions').onclick = e => {
    const b = e.target.closest('.pos-btn'); if (!b) return;
    chosenPos = b.dataset.pos;
    document.querySelectorAll('.pos-btn').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
  };
  $('#start').onclick = startCareer;
  const so = $('#startOvr');
  if (so) { const show = () => { $('#startOvrVal').textContent = so.value; }; so.oninput = show; show(); }
  $('#name').oninput = e => { e.target.classList.remove('err'); const w = $('#nameWarn'); if (w) w.hidden = true; };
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
    if (matchMedia('(hover: hover)').matches) inp.focus();   // on a phone this would throw the keyboard over the list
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
  'Chinese Super League': 'China', 'A-League Men': 'Australia', 'Qatar Stars League': 'Qatar',
  'Ukrainian Premier League': 'Ukraine', 'Hungarian NB I': 'Hungary', 'Veikkausliiga': 'Finland', 'Categoría Primera A': 'Colombia',
  'League One': 'England', '3. Liga': 'Germany', 'Brasileirão Série B': 'Brazil', 'Primera Nacional': 'Argentina',
  'Botola Pro': 'Morocco', 'Egyptian Premier League': 'Egypt', 'Betway Premiership': 'South Africa',
  'Uruguayan Primera División': 'Uruguay', 'Chilean Primera División': 'Chile', 'Slovak Super Liga': 'Slovakia',
  'TFF 1. Lig': 'Turkey', 'Austrian 2. Liga': 'Austria', 'Super League 2': 'Greece', 'Allsvenskan': 'Sweden', 'Liga I': 'Romania', 'Serbian SuperLiga': 'Serbia',
  'Liga MX': 'Mexico', 'J1 League': 'Japan', 'K League 1': 'South Korea', 'Ekstraklasa': 'Poland', 'Serie B': 'Italy',
  'Segunda División': 'Spain', 'Ligue 2': 'France', 'Eerste Divisie': 'Netherlands', 'Liga Portugal 2': 'Portugal',
  'Challenger Pro League': 'Belgium', 'Scottish Championship': 'Scotland', 'NCAA Division I': 'USA',
  'Swiss Super League': 'Switzerland', 'Greek Super League': 'Greece', 'Danish Superliga': 'Denmark',
  'Eliteserien': 'Norway', 'Czech First League': 'Czechia', 'Croatian HNL': 'Croatia',
  'League Two': 'England',
  'Primera Federación G1': 'Spain',
  'Primera Federación G2': 'Spain',
  'Serie C Girone C': 'Italy',
  'Ligue 3': 'France',
  'Liga 3': 'Portugal',
  'Scottish League One': 'Scotland',
  'Brasileirão Série C': 'Brazil',
  'USL Championship': 'USA',
  'Liga de Expansión MX': 'Mexico',
  'J2 League': 'Japan',
  'J3 League': 'Japan',
  'K League 2': 'South Korea',
  'China League One': 'China',
  'Saudi First Division': 'Saudi Arabia',
  'I liga': 'Poland',
  'Swiss Challenge League': 'Switzerland',
  'Danish 1st Division': 'Denmark',
  'Norwegian First Division': 'Norway',
  'Superettan': 'Sweden',
  'Czech National League': 'Czechia',
  'Croatian First League': 'Croatia',
  'Serbian First League': 'Serbia',
  'Liga II': 'Romania',
  'Hungarian NB II': 'Hungary',
  'Slovak 2. Liga': 'Slovakia',
  'Ukrainian First League': 'Ukraine',
  'Ykkösliiga': 'Finland',
  'Categoría Primera B': 'Colombia',
  'Primera B de Chile': 'Chile',
};
const COLLEGE = 'NCAA Division I';
const SECOND_TIER = ['Championship', '2. Bundesliga', 'Serie B', 'Segunda División', 'Ligue 2', 'Eerste Divisie',
  'Liga Portugal 2', 'Challenger Pro League', 'Scottish Championship', 'TFF 1. Lig', 'Austrian 2. Liga', 'Super League 2',
  'League One', '3. Liga', 'Brasileirão Série B', 'Primera Nacional',
  'League Two', 'Primera Federación G1', 'Primera Federación G2', 'Serie C Girone C', 'Ligue 3', 'Liga 3', 'Scottish League One', 'Brasileirão Série C', 'USL Championship', 'Liga de Expansión MX', 'J2 League', 'J3 League', 'K League 2', 'China League One', 'Saudi First Division', 'I liga', 'Swiss Challenge League', 'Danish 1st Division', 'Norwegian First Division', 'Superettan', 'Czech National League', 'Croatian First League', 'Serbian First League', 'Liga II', 'Hungarian NB II', 'Slovak 2. Liga', 'Ukrainian First League', 'Ykkösliiga', 'Categoría Primera B', 'Primera B de Chile'];   // everything below a top flight
// League strength order, based on Opta Power Rankings league standings.
const LEAGUE_RANK = ['Premier League', 'La Liga', 'Serie A', 'Bundesliga', 'Ligue 1', 'Primeira Liga', 'Brasileirão', 'Belgian Pro League', 'Eredivisie',
  'Championship', 'Argentine Primera', 'Liga MX', 'Süper Lig', 'Austrian Bundesliga', 'J1 League', 'MLS', 'Ekstraklasa', '2. Bundesliga', 'Serie B',
  'Segunda División', 'Greek Super League', 'Swiss Super League', 'Croatian HNL', 'Serbian SuperLiga', 'Czech First League', 'Liga I', 'Allsvenskan',
  'Ukrainian Premier League', 'Categoría Primera A', 'Danish Superliga', 'Eliteserien', 'Egyptian Premier League', 'Botola Pro', 'Hungarian NB I', 'Slovak Super Liga',
  'Uruguayan Primera División', 'Chilean Primera División', 'Betway Premiership', 'Scottish Premiership', 'Veikkausliiga', 'Ligue 2', 'Saudi Pro League', 'Qatar Stars League', 'K League 1', 'Chinese Super League', 'A-League Men',
  'Liga Portugal 2', 'Eerste Divisie', 'Brasileirão Série B', 'Primera Nacional', 'TFF 1. Lig', 'Austrian 2. Liga', 'League One', '3. Liga', 'J2 League', 'Saudi First Division', 'Challenger Pro League', 'USL Championship', 'Primera Federación G2', 'Primera Federación G1', 'Serie C Girone C', 'Brasileirão Série C', 'Danish 1st Division', 'Swiss Challenge League', 'Liga de Expansión MX', 'Ligue 3', 'League Two', 'I liga', 'Superettan', 'K League 2', 'Scottish Championship', 'Super League 2', 'Norwegian First Division', 'Categoría Primera B', 'Primera B de Chile', 'Liga 3', 'Czech National League', 'Liga II', 'Serbian First League', 'Hungarian NB II', 'J3 League', 'China League One', 'Croatian First League', 'Ukrainian First League', 'Scottish League One', 'Slovak 2. Liga', 'Ykkösliiga', 'NCAA Division I'];
const THIRD_TIER = ['League One', '3. Liga', 'Primera Federación G1', 'Primera Federación G2', 'Serie C Girone C', 'Ligue 3', 'Liga 3', 'Scottish League One', 'Brasileirão Série C', 'J3 League'];
const tierOf = l => l === 'League Two' ? 4 : THIRD_TIER.includes(l) ? 3 : SECOND_TIER.includes(l) ? 2 : 1;
const divisionOf = l => ['Top division', '2nd division', '3rd division', '4th division'][tierOf(l) - 1];
const isCollege = club => club && club.league === COLLEGE;
// what the board expects of your club this season, from its standing in the division
function clubTarget(club) {
  if (!club || isCollege(club)) return null;
  const rivals = CLUBS.filter(c => c.league === club.league).sort((a, b) => b.str - a.str);
  const n = rivals.length || 20;
  const seed = rivals.findIndex(c => c.name === club.name) + 1 || Math.round(n / 2);
  if (seed <= 2) return { text: 'win the league', place: 1 };
  if (seed <= 4) return { text: 'finish in the top four', place: 4 };
  if (seed <= Math.ceil(n * .35)) return { text: 'qualify for Europe', place: Math.ceil(n * .3) };
  if (seed <= Math.ceil(n * .7)) return { text: 'finish mid-table', place: Math.ceil(n * .6) };
  return { text: 'stay up', place: n - 3 };
}
// a plausible nationality for a generated player: mostly local, sometimes an import
const BIG_EXPORTERS = ['Brazil', 'Argentina', 'France', 'Spain', 'Portugal', 'England', 'Germany', 'Italy', 'Netherlands', 'Belgium',
  'Croatia', 'Serbia', 'Nigeria', 'Senegal', 'Ghana', 'Ivory Coast', 'Morocco', 'Japan', 'South Korea', 'Colombia', 'Uruguay', 'Mexico', 'USA', 'Sweden', 'Denmark', 'Norway'];
function fakeNation(club) {
  const home = LEAGUE_COUNTRY[club && club.league];
  if (home && Math.random() < .58) return home;
  return pick(BIG_EXPORTERS);
}
const flagFor = country => (NATIONS.find(n => n.name === country) || {}).flag || '';
const natFlag = country => country ? `<span class="cer-flag" title="${esc(country)}">${flagFor(country)}</span>` : '';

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
        const tier = n === COLLEGE ? 'College (ages 18-21)' : divisionOf(n);
        return `<details class="lg"><summary><strong><span class="flag">${flag}</span>${n}</strong><span>${tier} · ${clubs.length} clubs</span></summary>
          <ul>${clubs.map(c => `<li><span class="club-cell">${badge(c)}${c.name}</span><b>${c.str}</b></li>`).join('')}</ul></details>`;
      }).join('')}
    </div>`;
  }).join('');
  $('#leaguesModal').hidden = false;
}

function closeLeagues() { const m = $('#leaguesModal'); if (m) m.hidden = true; }

function startCareer() {
  const nameInput = $('#name'), typed = nameInput.value.trim();
  if (!typed) {
    nameInput.classList.add('err');
    const warn = $('#nameWarn');
    if (warn) warn.hidden = false;
    nameInput.focus();
    return;
  }
  const params = new URLSearchParams({
    ovr: $('#startOvr') ? $('#startOvr').value : 52,
    name: typed,
    nation: chosenNation.name,
    pos: chosenPos,
  });
  $('#start').disabled = true;
  const setup = $('#setup');
  setup.classList.add('page-exit');
  setup.addEventListener('animationend', () => { location.href = 'career.html?' + params; }, { once: true });
}

function wireTabs() {
  const bar = document.querySelector('.tabs'); if (!bar) return;
  bar.onclick = e => {
    const b = e.target.closest('.tab'); if (!b) return;
    document.querySelectorAll('.tab').forEach(x => x.classList.toggle('on', x === b));
    ['table', 'europe', 'boot', 'history', 'stats', 'trophies'].forEach(k => {
      const pane = $(k === 'table' ? '#tableCard' : k === 'europe' ? '#euroPane' : k === 'boot' ? '#bootPane' : k === 'history' ? '#historyPane' : k === 'stats' ? '#statsPane' : '#trophyPane');
      if (pane) pane.hidden = b.dataset.tab !== k;
    });
  };
}

// Phones show one half of the page at a time: the season, or the table and stats
function showView(v) {
  document.body.dataset.view = v;
  document.querySelectorAll('#phoneNav button').forEach(b => b.classList.toggle('on', b.dataset.view === v));
}
function wirePhoneNav() {
  const nav = $('#phoneNav'); if (!nav) return;
  showView('season');
  nav.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    showView(b.dataset.view);
    window.scrollTo(0, 0);
  };
}
// When the season moves on, bring the new screen to the top on a phone instead of leaving you mid-scroll
let lastStep = null;
function followPanel() {
  const step = [P.stage, P.club && P.club.name, P.seasons.length, P.cur ? `${P.cur.round}${P.cur.live ? 'live' : ''}` : ''].join('|');
  const moved = lastStep !== null && lastStep !== step;
  lastStep = step;
  if (!moved || P.retired || !matchMedia('(max-width: 600px)').matches) return;
  showView('season');
  $('#seasonPanel').scrollIntoView({ block: 'start' });
}

function wireAwardModal() {
  const m = $('#awardModal'); if (!m) return;
  $('#awardClose').onclick = closeAwards;
  m.onclick = e => { if (e.target.id === 'awardModal') closeAwards(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAwards(); });
}

function wireClubModal() {
  const m = $('#clubModal'); if (!m) return;
  $('#clubClose').onclick = closeClub;
  m.onclick = e => { if (e.target.id === 'clubModal') closeClub(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeClub(); });
}

function initCareer() {
  const q = new URLSearchParams(location.search);
  const nation = NATIONS.find(n => n.name === q.get('nation'));
  const pos = q.get('pos');
  if (!nation || !POS[pos]) { location.replace('index.html'); return; }
  const startOvr = clamp(parseInt(q.get('ovr'), 10) || 52, 40, 70);
  const pot = clamp(Math.max(ri(70, 80) + (Math.random() < .5 ? ri(0, 16) : 0), startOvr + ri(8, 22)), 70, 96);
  P = {
    name: (q.get('name') || '').trim().slice(0, 30) || 'Unknown Prospect',
    nation, pos, age: 15, year: 2026,
    ovr: startOvr, pot, peak: 0,
    club: null, stage: 'academy-pick',
    seasons: [], trophies: {}, offers: [], note: null, college: false, collegeYears: 0, wentPro: false, contract: 0,
    totals: { apps: 0, mins: 0, goals: 0, assists: 0, cs: 0, caps: 0, intlGoals: 0, motm: 0, yel: 0, red: 0, earned: 0 },
  };
  P.attrs = initAttrs(P.ovr, P.pos);
  P.xp = 0; P.xpSpent = {};
  recalcOvr();
  P.peak = P.ovr;
  P.offers = genAcademyOffers();
  wirePhoneNav();
  wireClubModal();
  wireAwardModal();
  wireTabs();
  render();
  $('#career').classList.add('page-enter');
}

// ---------- simulation ----------
function leagueRank(club, teamStr) {
  const mine = teamStr + rnd(-6, 6);
  return 1 + CLUBS.filter(x => x.league === club.league && x !== club).filter(x => x.str + rnd(-6, 6) > mine).length;
}

// Weekly wage: driven by your rating and the club's standing. Academy and college are unpaid.
// Real-world wage anchors (£/€ per week for a player at a club of matching standing)
const WAGE_CURVE = [[45, 400], [55, 2000], [62, 7000], [68, 18000], [73, 38000], [78, 72000], [82, 120000], [86, 185000], [90, 280000], [94, 400000]];
// What an average player earns per week in each league, in euros
const LEAGUE_PAY = {
  'Premier League': 78000, 'La Liga': 34000, 'Serie A': 36000, 'Bundesliga': 32000, 'Ligue 1': 24000,
  'Primeira Liga': 8000, 'Eredivisie': 9000, 'Scottish Premiership': 4500, 'Süper Lig': 13000, 'Belgian Pro League': 7500,
  'Austrian Bundesliga': 4500, 'Championship': 14500, '2. Bundesliga': 7500, 'MLS': 8500, 'Saudi Pro League': 22000,
  'Argentine Primera': 3300, 'Brasileirão': 12000, 'Liga MX': 9000, 'J1 League': 4500, 'K League 1': 3500,
  'Ekstraklasa': 2900, 'Serie B': 6000, 'Segunda División': 5500, 'Ligue 2': 4500, 'Eerste Divisie': 1300,
  'Liga Portugal 2': 1200, 'Challenger Pro League': 1400, 'Scottish Championship': 900, 'Swiss Super League': 5800, 'Greek Super League': 5000,
  'Danish Superliga': 4700, 'Eliteserien': 2100, 'Czech First League': 2900, 'Croatian HNL': 2900, 'Chinese Super League': 4500,
  'A-League Men': 2200, 'Qatar Stars League': 8000, 'Ukrainian Premier League': 2200, 'Hungarian NB I': 3000, 'Veikkausliiga': 600,
  'Categoría Primera A': 1700, 'League One': 5000, '3. Liga': 2500, 'Brasileirão Série B': 3000, 'Primera Nacional': 900,
  'Botola Pro': 1200, 'Egyptian Premier League': 2500, 'Betway Premiership': 2200, 'Uruguayan Primera División': 1000, 'Chilean Primera División': 2000,
  'Slovak Super Liga': 1300, 'TFF 1. Lig': 3000, 'Austrian 2. Liga': 900, 'Super League 2': 600, 'Allsvenskan': 1650,
  'Liga I': 1800, 'Serbian SuperLiga': 1300, 'League Two': 2600, 'Primera Federación G1': 1000, 'Primera Federación G2': 1100,
  'Serie C Girone C': 1300, 'Ligue 3': 900, 'Liga 3': 500, 'Scottish League One': 300, 'Brasileirão Série C': 700,
  'USL Championship': 1000, 'Liga de Expansión MX': 1000, 'J2 League': 1100, 'J3 League': 500, 'K League 2': 1600,
  'China League One': 1300, 'Saudi First Division': 3000, 'I liga': 1100, 'Swiss Challenge League': 1400, 'Danish 1st Division': 900,
  'Norwegian First Division': 800, 'Superettan': 650, 'Czech National League': 600, 'Croatian First League': 450, 'Serbian First League': 350,
  'Liga II': 600, 'Hungarian NB II': 800, 'Slovak 2. Liga': 400, 'Ukrainian First League': 400, 'Ykkösliiga': 300,
  'Categoría Primera B': 450, 'Primera B de Chile': 700,
};
const LEAGUE_LEVEL = Object.fromEntries(Object.entries(CLUB_DATA).map(([l, cs]) => [l, cs.reduce((s, c) => s + c[1], 0) / cs.length]));
function wageBase(ovr) {
  const C = WAGE_CURVE;
  if (ovr <= C[0][0]) return C[0][1] * Math.pow(1.12, ovr - C[0][0]);
  if (ovr >= C[C.length - 1][0]) return C[C.length - 1][1] * Math.pow(1.12, ovr - C[C.length - 1][0]);
  const i = C.findIndex(p => p[0] > ovr) - 1;
  const [x0, y0] = C[i], [x1, y1] = C[i + 1];
  return y0 * Math.pow(y1 / y0, (ovr - x0) / (x1 - x0));   // smooth between anchors
}
function wageAt(club, ovr = P.ovr) {
  if (!club || isCollege(club)) return 0;
  const clubF = str => clamp(0.5 + (str - 58) / 45, .4, 1.2), level = LEAGUE_LEVEL[club.league];
  const edge = wageBase(ovr) / wageBase(level);
  const w = LEAGUE_PAY[club.league] * (edge > 1 ? Math.pow(edge, .9) : edge) * clubF(club.str) / clubF(level);
  return w < 1000 ? Math.max(100, Math.round(w / 10) * 10) : Math.round(w / 100) * 100;
}
function wage(club = P.club) {
  if (P.stage === 'academy' || !club || isCollege(club)) return 0;
  // you earn exactly what you signed for until the deal ends or you sign a new one (your parent club pays it while you are on loan)
  if (P.loan && P.deal && P.deal.club === P.loan.parent.name) return P.deal.wage;
  if (P.deal && P.deal.club === club.name) return P.deal.wage;
  if (club !== P.club) return wageAt(club);
  P.deal = { club: club.name, wage: wageAt(club) };
  return P.deal.wage;
}
// the summer the current deal runs out
const dealEnds = () => P.year + Math.max(0, P.contract || 0);
// Better players and bigger clubs sign longer deals
const dealLength = club => clamp(2 + (P.ovr >= club.str ? 1 : 0) + (P.age <= 24 ? 1 : 0) + (P.age >= 32 ? -1 : 0), 2, 4);
const cash = v => v >= 1e6 ? `€${(v / 1e6).toFixed(1)}M` : v >= 1e4 ? `€${Math.round(v / 1000)}K` : `€${Math.round(v).toLocaleString()}`;

// Market value in millions: rating drives it, age and remaining potential swing it hard
function value() {
  if (isCollege(P.club) || P.stage === 'academy') return 0;
  const base = 0.046 * Math.pow(1.215, P.ovr - 50);
  const age = P.age;
  const ageF = age <= 20 ? 1.55 : age <= 23 ? 1.4 : age <= 26 ? 1.15 : age <= 28 ? 1 : age <= 30 ? .75
    : age <= 32 ? .5 : age <= 34 ? .28 : .12;
  const upside = age <= 24 ? 1 + clamp(P.pot - P.ovr, 0, 20) * .025 : 1;
  const contractF = P.contract >= 3 ? 1.1 : P.contract <= 0 ? .55 : P.contract === 1 ? .8 : 1;
  return Math.max(.02, base * ageF * upside * contractF);
}

// ---------- academy ----------
const homeLeagues = () => Object.keys(LEAGUES).filter(l => LEAGUE_COUNTRY[l] === P.nation.name);

// Six academy offers after summer trials. Talent sets the level; home-country clubs first,
// mixing top and lower divisions, then clubs from the same region if needed.
function genAcademyOffers() {
  const home = homeLeagues().filter(l => l !== COLLEGE);
  const target = 64 + (P.pot - 70) * 0.75 - (home.length ? 0 : 3);
  const notCollege = c => !isCollege(c);
  const near = (list, w = 7) => list.filter(c => notCollege(c) && Math.abs(c.str - target) <= w);

  // Players from a country with league football in the game only get offers from home clubs.
  if (home.length) {
    const homeClubs = CLUBS.filter(c => home.includes(c.league));
    let pool = near(homeClubs);
    // Widen the level band until there are six home clubs to choose from
    for (let w = 10; pool.length < 6 && w <= 40; w += 6) pool = near(homeClubs, w);
    if (pool.length < 6) pool = homeClubs.filter(notCollege);
    const top = shuffle(pool.filter(c => !SECOND_TIER.includes(c.league)));
    const low = shuffle(pool.filter(c => SECOND_TIER.includes(c.league)));
    let picked = top.length >= 2 && low.length >= 2 ? top.slice(0, 3).concat(low.slice(0, 3)) : shuffle(pool).slice(0, 6);
    return picked.slice(0, 6).sort((a, b) => b.str - a.str).map(club => ({ club }));
  }

  // No league from the player's country: offers come from clubs in their confederation, then anywhere.
  const region = { UEFA: 'UEFA', CONMEBOL: 'CONMEBOL', CONCACAF: 'CONCACAF', AFC: 'AFC' }[P.nation.confed] || 'UEFA';
  let pool = shuffle(near(CLUBS.filter(c => (LEAGUES[c.league].region || 'UEFA') === region)));
  if (pool.length < 6) pool = pool.concat(shuffle(CLUBS.filter(c => notCollege(c) && !pool.includes(c))).slice(0, 6 - pool.length));
  return pool.slice(0, 6).sort((a, b) => b.str - a.str).map(club => ({ club }));
}


function joinAcademy(i) {
  P.squadOf = null;
  P.club = P.offers[i].club;
  P.stage = 'academy';
  P.offers = [];
  P.note = `🎓 Joined the ${P.club.name} academy.`;
  render();
  celebrate({ kind: 'academy', club: P.club });
}

// turning pro: a proper three-year deal at a fixed wage
function firstDeal(c) {
  P.contract = 3;
  P.deal = { club: c.name, wage: wageAt(c) };
  P.justSigned = { kind: 'pro', club: c, years: 3, wage: P.deal.wage };
}

function finishAcademy(stats) {
  const c = P.club, pos = POS[P.pos], ev = [], honours = [];
  const win = t => { honours.push(t); P.trophies[t] = (P.trophies[t] || 0) + 1; };
  if (P.note) { ev.push(P.note); P.note = null; }

  const { apps, goals, assists, cs, avg, rank, mins } = stats;
  if (stats.injuries) ev.push('🤕 Picked up an injury during the season.');
  if (rank === 1) { win('U18 League'); ev.push(`🏆 Won the academy league with ${c.name}!`); }
  if (c.str >= 75 && Math.random() < .12) { win('Youth Cup'); ev.push('🏆 Lifted the Youth Cup!'); }

  const ovrBefore = P.ovr;
  let grow = ri(3, 7) + (avg >= 7.3 ? 1 : 0) + (mins >= 1200 ? 1 : mins < 400 ? -1 : 0);
  grow = Math.max(0, Math.min(grow, Math.max(0, P.pot - P.ovr)));
  const pts = grow * 2;
  P.xp = (P.xp || 0) + pts; P.xpSpent = {};

  const ty = P.totals;
  ty.apps += apps; ty.mins += mins; ty.goals += goals; ty.assists += assists; ty.cs += cs;
  ty.motm += stats.motm; ty.yel += stats.yel; ty.red += stats.red;
  recalcOvr();
  const prevOvr = P.seasons.length ? P.seasons[P.seasons.length - 1].ovr : P.ovr;
  P.seasons.push({ saves: stats.saves, conceded: stats.conceded, hat: stats.hat, leagueGoals: stats.leagueGoals, value: +value().toFixed(1), valueStart: stats.valueStart, label: seasonLabel(P.year), age: P.age, club: c.name, youth: true, role: 'Academy', ovr: P.ovr, change: P.ovr - prevOvr, apps, starts: stats.starts, mins, goals, assists, cs, shots: stats.shots, yel: stats.yel, red: stats.red, motm: stats.motm, avg, caps: 0, ig: 0, honours, events: ev, table: stats.table });
  P.age++; P.year++;

  // A big academy can poach a standout youngster
  if (P.stage === 'academy' && P.age < 18 && avg >= 7.1) {
    // only clubs running a bigger academy come in: top-flight sides at home, never a lower-division club
    const topFlight = x => !SECOND_TIER.includes(x.league);
    const better = CLUBS.filter(x => !isCollege(x) && topFlight(x) && x.str >= c.str + 4 && x.str <= c.str + 16
      && LEAGUE_COUNTRY[x.league] === LEAGUE_COUNTRY[c.league]);
    const pool = better.length ? better : CLUBS.filter(x => !isCollege(x) && topFlight(x)
      && x.str >= c.str + 4 && x.str <= c.str + 14 && LEAGUE_COUNTRY[x.league] === LEAGUE_COUNTRY[c.league]);
    const picks = shuffle(pool).slice(0, ri(1, 3)).map(club => ({ club, fee: 0, academy: true, years: 0, wage: 0 }));
    if (picks.length) {
      P.offers = picks;
      ev.push(`👀 Scouts were watching — ${picks.length} bigger academ${picks.length === 1 ? 'y has' : 'ies have'} made you an offer.`);
    }
  }

  // Early promotion is for the freak talent only: a dominant full season, already close to first-team level.
  // Everyone else finishes their time in the academy and turns pro at 18.
  const first = P.age <= 16;
  const bar = (POS[P.pos].g >= .25 ? 8.3 : P.pos === 'GK' ? 7.1 : POS[P.pos].cs ? 7.6 : 7.8) + (first ? .15 : 0);
  const ready = P.age < 18 && mins >= 1300 && avg >= bar && P.ovr >= c.str - (first ? 9 : 8);
  if (ready && Math.random() < (first ? .35 : .5)) {
    P.stage = 'senior';
    P.squadOf = null;
    P.wentPro = true;
    firstDeal(c);
    resetTrust(c, false);
    ev.push(`📈 Promoted to the ${c.name} first team at just ${P.age}!`);
  } else if (P.age >= 18) {
    P.stage = 'senior';
    P.squadOf = null;
    resetTrust(c, false);
    if (P.ovr >= c.str - 20) {
      P.wentPro = true;
      firstDeal(c);
      ev.push(`📈 Turned 18 and signed your first pro contract with ${c.name}: ${P.contract} years on €${P.deal.wage.toLocaleString()}/wk.`);
    } else {
      ev.push(`📄 ${c.name} released you at 18. Time to find a new club.`);
      let offers = genOffers(avg);
      if (!offers.length) offers = [...CLUBS].filter(x => x !== c).sort((a, b) => a.str - b.str).slice(0, 3).map(club => withTerms({ club }));
      P.offers = offers.map(o => ({ ...o, fee: 0 })).concat(collegeOffers(avg));
      P.released = true;
    }
  }
  render();
  if (P.justSigned) { const s = P.justSigned; P.justSigned = null; celebrate(s); }
}

function renderAcademyPick(p) {
  const home = homeLeagues().length;
  p.innerHTML = `<h3>Summer trials · Age 15</h3>
    <p class="muted">You spent the summer on trial at academies${home ? ` across ${esc(P.nation.name)}` : ' abroad'}, playing in front of scouts. Six clubs liked what they saw and offered you a place. You'll train and play youth football there until 18 — perform well and you could be promoted to the first team early.</p>
    <div class="offers">${P.offers.map((o, i) => `
      <button class="offer" data-i="${i}" style="${kitVars(o.club)}"><strong class="club-cell">${badge(o.club)}${o.club.name} Academy</strong>${jersey(o.club, P.name, SHIRT_NO[P.pos])}
      <span><span class="flag">${flagFor(LEAGUE_COUNTRY[o.club.league])}</span>${o.club.league}</span>
      <span>${divisionOf(o.club.league)}</span><em>Join academy</em></button>`).join('')}</div>`;
  p.querySelectorAll('.offer').forEach(b => b.onclick = () => joinAcademy(+b.dataset.i));
}

// ---------- formations ----------
const FORMATIONS = {
  '4-3-3':   [['GK'], ['LB', 'CB', 'CB', 'RB'], ['CM', 'CM', 'CM'], ['LW', 'ST', 'RW']],
  '4-2-3-1': [['GK'], ['LB', 'CB', 'CB', 'RB'], ['CDM', 'CDM'], ['LM', 'CAM', 'RM'], ['ST']],
  '4-4-2':   [['GK'], ['LB', 'CB', 'CB', 'RB'], ['LM', 'CM', 'CM', 'RM'], ['ST', 'ST']],
  '3-5-2':   [['GK'], ['CB', 'CB', 'CB'], ['LM', 'CM', 'CDM', 'CM', 'RM'], ['CF', 'ST']],
  '5-3-2':   [['GK'], ['LB', 'CB', 'CB', 'CB', 'RB'], ['CM', 'CDM', 'CM'], ['CF', 'ST']],
  '4-1-4-1': [['GK'], ['LB', 'CB', 'CB', 'RB'], ['CDM'], ['LW', 'CM', 'CM', 'RW'], ['ST']],
};
const FORM_NAMES = Object.keys(FORMATIONS);
const hashOf = s => [...s].reduce((h, ch) => (h * 33 + ch.charCodeAt(0)) % 9973, 7);

// The club's usual shape; if you're starting, pick one that has a slot for your position
function formationFor(club, includePos) {
  const base = FORM_NAMES[hashOf(club.name) % FORM_NAMES.length];
  if (!includePos || FORMATIONS[base].flat().includes(includePos)) return base;
  const fit = FORM_NAMES.filter(f => FORMATIONS[f].flat().includes(includePos));
  return fit.length ? fit[hashOf(club.name) % fit.length] : base;
}

// Pick the starting XI: best available player for each slot, with you in your own slot
function buildXI(formation, youStart) {
  const rows = FORMATIONS[formation];
  const avail = (P.squadList || []).slice().sort((a, b) => b.ovr - a.ovr);
  const taken = new Set();
  let mePlaced = !youStart;
  return rows.map(row => row.map(slot => {
    if (!mePlaced && slot === P.pos) { mePlaced = true; return { name: P.name, pos: P.pos, ovr: P.ovr, you: true, slot }; }
    let p = avail.find(x => !taken.has(x.name) && x.pos === slot);
    if (!p) p = avail.find(x => !taken.has(x.name) && POS[x.pos].cs === POS[slot].cs);
    if (!p) p = avail.find(x => !taken.has(x.name));
    if (!p) return { name: '—', pos: slot, ovr: 0, slot };
    taken.add(p.name);
    return { ...p, slot, outOfPos: p.pos !== slot };
  }));
}

// ---------- match-by-match seasons ----------
const SEASON_LENGTH = { youth: 25, senior: 38 };
let viewSeason = null; // which past season's table is shown

function simSeason() { startSeason(); }

function startSeason() {
  const c = P.club, youth = P.stage === 'academy', off = youth ? 22 : 0;
  const teams = CLUBS.filter(x => x.league === c.league).map(x => ({ name: x.name, str: x.str - off }));
  const teamStr = c.str - off;
  const gap = P.ovr - teamStr;
  squad();
  const valueStart = isCollege(P.club) || P.stage === 'academy' ? 0 : value();
  const rounds = buildSchedule(teams.map(t => t.name), youth ? SEASON_LENGTH.youth : SEASON_LENGTH.senior);
  const euro = !youth && P.euro && !isCollege(c) ? drawEurope(P.euro, c) : null;
  const euroSlots = euro ? [2, 5, 8, 11, 14, 17, 20, 23] : [];
  const cup = youth || isCollege(c) ? null : drawCup(c);
  const cupSlots = cup ? [4, 9, 16, 22, 28, 34] : [];
  const calendar = [];
  rounds.forEach((r, i) => {
    calendar.push({ t: 'L', i });
    if (euroSlots.includes(i)) calendar.push({ t: 'E' });
    if (cupSlots.includes(i)) calendar.push({ t: 'C' });
  });
  P.cur = {
    leagueAvg: teams.reduce((s, t) => s + t.str, 0) / teams.length,
    valueStart, euro, cup, calendar,
    youth, gap, teamStr, teams, role: roleFor(gap, youth),
    mateAvg: mateAverage(),
    rounds,
    round: 0,
    table: Object.fromEntries(teams.map(t => [t.name, { p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 }])),
    hat: 0, leagueGoals: 0, euroGoals: 0, euroApps: 0, euroAssists: 0,
    boot: makeBootField(c.league), euroBoot: euro ? makeBootField(TOP5[0], 10).concat(makeBootField(TOP5[1], 6)) : null,
    apps: 0, starts: 0, mins: 0, goals: 0, assists: 0, cs: 0, shots: 0, yel: 0, red: 0, motm: 0,
    ratings: [], injured: 0, injuries: 0, suspended: 0, last: null, form: [],
    fatigue: 0, run: 0, yelRun: 0, pform: [], injLog: [],
  };
  P.interest = [];
  viewSeason = null;
  render();
}

// ---------- domestic cup: a six-round knockout alongside the league ----------
const CUP_ROUNDS = ['third round', 'fourth round', 'fifth round', 'quarter-final', 'semi-final', 'final'];
function drawCup(club) {
  const country = LEAGUE_COUNTRY[club.league];
  const home = CLUBS.filter(x => x !== club && !isCollege(x) && LEAGUE_COUNTRY[x.league] === country);
  const pool = home.length >= 6 ? home : CLUBS.filter(x => x !== club && !isCollege(x));
  const weak = pool.slice().sort((a, b) => a.str - b.str);
  const strong = pool.slice().sort((a, b) => b.str - a.str);
  const ties = CUP_ROUNDS.map((stage, i) => {
    // early rounds draw lower-division sides, the late rounds the country's best
    const band = i <= 1 ? shuffle(weak.slice(0, Math.max(6, Math.ceil(weak.length * .5))))
      : i <= 3 ? shuffle(pool) : shuffle(strong.slice(0, Math.max(5, Math.ceil(strong.length * .3))));
    return { stage, name: (band[0] || pool[0]).name, home: i === 5 ? true : Math.random() < .5 };
  });
  // no club twice in the same run
  const seen = new Set();
  ties.forEach(t => { if (seen.has(t.name)) { const alt = shuffle(pool).find(x => !seen.has(x.name)); if (alt) t.name = alt.name; } seen.add(t.name); });
  return { comp: LEAGUES[club.league].cup, idx: 0, ties, log: [], done: false, won: false, exit: null };
}

const roleFor = (gap, youth) => youth ? 'Academy' : gap >= 1 ? 'Key player' : gap >= -4 ? 'Starter' : gap >= -9 ? 'Rotation' : gap >= -15 ? 'Squad player' : 'Fringe';

// Double round-robin, then trimmed or extended so the player always gets the same number of matchdays
function buildSchedule(names, target) {
  const base = roundRobin(names);
  let rounds = base.slice();
  while (rounds.length < target) rounds = rounds.concat(shuffle(base.slice()));
  return rounds.slice(0, target);
}

function roundRobin(names) {
  const t = shuffle(names); if (t.length % 2) t.push(null);
  const n = t.length, half = [];
  for (let r = 0; r < n - 1; r++) {
    const round = [];
    for (let i = 0; i < n / 2; i++) {
      const a = t[i], b = t[n - 1 - i];
      if (a && b) round.push(r % 2 ? [b, a] : [a, b]);
    }
    half.push(round);
    t.splice(1, 0, t.pop());
  }
  return half.concat(half.map(r => r.map(([x, y]) => [y, x])));
}

function poisson(l) { let k = 0, p = 1; const L = Math.exp(-l); do { k++; p *= Math.random(); } while (p > L); return k - 1; }

function recordResult(T, h, a, gh, ga) {
  const H = T[h], A = T[a];
  H.p++; A.p++; H.gf += gh; H.ga += ga; A.gf += ga; A.ga += gh;
  if (gh > ga) { H.w++; A.l++; H.pts += 3; } else if (gh < ga) { A.w++; H.l++; A.pts += 3; } else { H.d++; A.d++; H.pts++; A.pts++; }
}

const sortTable = T => Object.entries(T).map(([name, r]) => ({ name, ...r }))
  .sort((x, y) => y.pts - x.pts || (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf || x.name.localeCompare(y.name));

// How likely the manager is to pick you, based on how your rating compares to the team's
// recent personal form: the rolling average of your last five ratings
function formPull(S) {
  const f = (S && S.pform) || [];
  if (f.length < 2) return 0;
  const avg = f.reduce((a, b) => a + b, 0) / f.length;
  return clamp((avg - 6.9) * 2.4, -3.5, 3.5);
}
const formLabel = S => {
  const p = formPull(S);
  return p >= 2.2 ? 'On fire' : p >= .8 ? 'In form' : p > -.8 ? 'Steady' : p > -2.2 ? 'Off colour' : 'Struggling';
};

function selectionOdds(gap, youth, S) {
  const sig = x => 1 / (1 + Math.exp(-x));
  const trust = youth ? 0 : ((P.trust == null ? 55 : P.trust) - 55) / 9;   // ±5 rating points of pull
  const tired = S ? -clamp((S.fatigue || 0) / 26, 0, 2.6) : 0;             // tired legs get rested
  const g = gap + trust + (S ? formPull(S) * .7 : 0) + tired + traitAdd('sel') + (P.captain ? 2 : 0) - clamp(P.posAdapt || 0, 0, 2) * 1.2;
  const start = clamp(0.03 + 0.95 * sig((g + (youth ? 8 : 4)) / 3), 0.01, 0.96);
  const sub = clamp(0.10 + 0.42 * sig((g + (youth ? 14 : 9)) / 4), 0.06, 0.55);
  return { start, sub };
}

// ---------- one fixture, from your point of view ----------
function playerMatch(oppName, oppStr, home, comp) {
  const S = P.cur, me = P.club.name, pos = POS[P.pos];
  const myStr = S.teamStr;
  const leagueAvg = S.leagueAvg;
  const odds = selectionOdds(S.gap, S.youth, S);
  let status = 'bench', mins = 0;
  if (S.injured > 0) { S.injured--; status = 'injured'; S.fatigue = Math.max(0, (S.fatigue || 0) - 14); }
  else if (S.suspended > 0) { S.suspended--; status = 'suspended'; S.fatigue = Math.max(0, (S.fatigue || 0) - 10); }
  else {
    const r = Math.random();
    // a heavy run of games means more substitutions and more rest days
    const worn = clamp((S.fatigue || 0) / 30, 0, 1);
    if (r < odds.start) { status = 'start'; mins = Math.random() < .28 + worn * .34 ? ri(52, 84) : 90; }
    else if (r < odds.start + odds.sub) { status = 'sub'; mins = ri(7, 35); }
  }
  S.fatigue = clamp((S.fatigue || 0) + (mins ? mins / 9 * (1 - traitAdd('fit')) : 0) - (mins ? 0 : 5), 0, 40);
  S.run = status === 'start' ? (S.run || 0) + 1 : 0;
  const boost = status === 'start' ? clamp(S.gap, -4, 10) * .22 + clamp(P.ovr - (S.mateAvg == null ? myStr : S.mateAvg), 0, 14) * .18 : 0;
  const d = ((myStr + boost) - oppStr) / 10 + (home ? .12 : -.12);
  const lam = 1.32 * Math.exp(d * .85) + .22;             // goals your side is expected to score
  const gf = poisson(lam), ga = poisson(1.32 * Math.exp(-d * .85));

  const share = mins / 90;
  // the level you are up against: your league, or somewhere in between when a cup or Europe brings a different class of side
  const ref = comp ? (leagueAvg + oppStr) / 2 : leagueAvg;
  // more chances fall your way when your side is on top
  const flow = clamp(Math.pow(lam / 1.54, .3), .8, 1.18);
  // being clearly better than your own team-mates puts the ball at your feet more often
  // (a squad's best ten average a couple of points above the club rating, so level with them is no edge at all)
  const mates = (S.mateAvg == null ? myStr + 2.2 : S.mateAvg) - 2.2;
  const edgePull = clamp(1 + (P.ovr - mates) / 80, .88, 1.12);
  const shoBoost = P.attrs ? clamp(P.attrs.sho / Math.max(P.ovr, 1), .92, 1.04) : 1;
  const pasBoost = P.attrs ? clamp(P.attrs.pas / Math.max(P.ovr, 1), .92, 1.04) : 1;
  // chance that any given goal of yours is scored (or set up) by you
  const expected = Math.max(lam, .8);
  const gMul = clamp(flow * edgePull * shoBoost * traitMul('g'), .5, 1.6) * adaptPull() * cooling(S.goals, 16, 38);
  const aMul = clamp(flow * edgePull * pasBoost * traitMul('a'), .5, 1.6) * adaptPull() * cooling(S.assists, 8, 20);
  const gShare = clamp(goalsPer90(P.ovr, P.pos, ref) * gMul / expected, 0, .65);
  const aShare = clamp(assistsPer90(P.ovr, P.pos, ref) * aMul / expected, 0, .45);

  const events = [];
  const minute = () => ri(status === 'sub' ? 90 - mins + 1 : 1, status === 'start' ? mins : 90);

  const formation = formationFor(P.club, status === 'start' ? P.pos : null);
  const xi = buildXI(formation, status === 'start');
  const flat = xi.flat();
  flat.forEach(pl => { pl.g = 0; pl.as = 0; pl.yel = 0; pl.red = 0; pl.off = null; pl.goalMins = []; pl.assistMins = []; });
  // off the bench you are not in the eleven, but you can still score
  const mePl = flat.find(pl => pl.you) || (mins > 0 ? { name: P.name, pos: P.pos, ovr: P.ovr, you: true, g: 0, as: 0, yel: 0, red: 0, goalMins: [], assistMins: [] } : null);
  const outfield = flat.filter(pl => pl.pos !== 'GK' && !pl.you);
  const cap = [...flat].filter(pl => pl.pos !== 'GK').sort((x, y) => y.ovr - x.ovr)[0];
  if (cap) cap.captain = true;
  if (mePl && mins < 90) mePl.off = mins;
  shuffle(outfield).slice(0, ri(2, 3)).forEach(pl => { pl.off = ri(58, 86); });

  const onAt = (pl, m) => pl.you
    ? (status === 'start' ? m <= mins : m >= 90 - mins)
    : (pl.off == null || m <= pl.off);
  const weighted = (m, key) => {
    const live = flat.filter(pl => !pl.you && onAt(pl, m));
    const w = live.map(pl => POS[pl.pos][key] * (1 + (pl.ovr - 60) / 40) + .01);
    let r = Math.random() * w.reduce((x, y) => x + y, 0);
    for (let i = 0; i < live.length; i++) { r -= w[i]; if (r <= 0) return live[i]; }
    return live[0] || flat[0];
  };

  for (let i = 0; i < gf; i++) {
    const m = ri(1, 90);
    const youOn = mins > 0 && onAt({ you: true }, m);
    const x = Math.random();
    let scorer, assist = null;
    if (youOn && mePl && x < gShare) {
      scorer = mePl;
      if (Math.random() < .6) assist = weighted(m, 'a');
    } else if (youOn && mePl && x < gShare + aShare && S.assists + mePl.as < MAX_ASSISTS) {
      scorer = weighted(m, 'g');
      assist = mePl;
    } else {
      scorer = weighted(m, 'g');
      if (Math.random() < .6) { const t = weighted(m, 'a'); if (t !== scorer) assist = t; }
    }
    scorer.g++; scorer.goalMins.push(m);
    if (assist) { assist.as++; assist.assistMins.push(m); }
    const nm = pl => pl.you ? '<b>You</b>' : esc(pl.name);
    events.push({ m, kind: 'goal', side: 'us', me: scorer.you || (assist && assist.you),
      text: `⚽ ${nm(scorer)} score${scorer.you ? '' : 's'}${assist ? ` — assist ${nm(assist)}` : ''}` });
  }
  for (let i = 0; i < ga; i++) events.push({ m: ri(1, 90), kind: 'goal', side: 'them', text: `⚽ Goal for ${oppName}` });

  let g = mePl ? mePl.g : 0, as = mePl ? mePl.as : 0, shots = 0, yel = 0, red = 0, saves = 0;
  const played = mins > 0;
  if (played) {
    shots = g + poisson(clamp(goalsPer90(P.ovr, P.pos, ref) * 6 * share, 0, 5));
    if (P.pos === 'GK') {
      // shots faced, then how many you keep out
      const faced = ga + poisson(clamp(2.4 + (oppStr - myStr) / 9, .6, 7) * share);
      const skill = P.attrs ? clamp((P.attrs.def + P.attrs.phy + P.attrs.dri) / 3 / Math.max(P.ovr, 1), .85, 1.15) : 1;
      saves = Math.max(0, Math.round((faced - ga) * skill));
      S.saves = (S.saves || 0) + saves;
      S.faced = (S.faced || 0) + faced;
      S.conceded = (S.conceded || 0) + ga;
      shots = 0;
    }
    if (Math.random() < (POS[P.pos].cs || P.pos === 'CDM' ? .16 : .09) * share * 1.6) {
      yel = 1; if (mePl) { mePl.yel = 1; mePl.yelAt = minute(); }
      events.push({ m: mePl ? mePl.yelAt : minute(), kind: 'card', side: 'us', text: '🟨 <b>You</b> are booked', me: true });
    }
    if (Math.random() < .0022 * share * 2) {
      red = 1; S.suspended = ri(1, 3);
      if (mePl) { mePl.red = 1; mePl.redAt = minute(); }
      events.push({ m: mePl ? mePl.redAt : minute(), kind: 'card', side: 'us', text: `🟥 <b>You</b> are sent off — ${S.suspended} match ban`, me: true });
    }
  }
  shuffle(outfield).slice(0, ri(0, 2)).forEach(pl => { pl.yel = 1; pl.yelAt = ri(10, 88); });

  if (!played && status === 'bench') nudgeTrust(P.age < 20 ? -.12 : -.6);   // nobody holds it against a teenager
  const cs = !!POS[P.pos].cs && ga === 0 && mins >= 60;
  let rating = null, motm = false;
  if (played) {
    if (P.pos === 'GK') {
      // a keeper is judged on what he keeps out, not on goals
      rating = 6.2 + clamp((P.ovr - leagueAvg) / 16, -.8, .7)
        + saves * .22 + (cs ? .75 : 0) - Math.max(0, ga - 1) * .3
        + (gf > ga ? .15 : gf < ga ? -.2 : 0) - yel * .25 - red * 1.8
        + traitAdd('rate') + (P.captain ? .1 : 0) + rnd(-.3, .3);
      // a quiet afternoon with nothing to do is a 6-point-something, however good you are
      if (saves <= 3 && !cs) rating = Math.min(rating, 6.6);
      else if (saves <= 3) rating = Math.min(rating, 7.1);
      if (mins < 25) rating = 6.5 + (rating - 6.5) * .45;
      rating = +clamp(rating, 4.3, 10).toFixed(1);
    } else {
    rating = 6.62 + (POS[P.pos].cs ? clamp((P.ovr - leagueAvg) / 24, -.8, .5) : clamp((P.ovr - leagueAvg) / 18, -.6, .7))
      + (g ? 1.0 + (g - 1) * .8 : 0) + as * .62 + (cs ? .5 : 0)
      + (gf > ga ? .2 : gf < ga ? -.2 : 0) - yel * .2 - red * 1.6
      + (POS[P.pos].cs ? .1 - Math.max(0, ga - 1) * .25 : 0) + rnd(-.45, .4)
      + formPull(S) * .07 + traitAdd('rate') + (P.captain ? .1 : 0) - clamp(P.posAdapt || 0, 0, 2) * .12;
    // a quiet game is a quiet game, however good you are
    // a forward who didn't score or create anything had a quiet afternoon, however highly rated he is
    if (!g && !as && !POS[P.pos].cs) {
      const att = POS[P.pos].g >= .25;
      rating -= att ? .2 : .1;
      rating = Math.min(rating, att ? 6.9 : 7.15);
    }
    if (mins < 25) rating = 6.5 + (rating - 6.5) * .45;
    rating = +clamp(rating, 4.3, 10).toFixed(1);
    }
    motm = rating >= (P.pos === 'GK' ? 7.9 : 8.2) && mins >= 60 && gf >= ga;
    S.apps++; S.mins += mins; S.goals += g; S.assists += as; S.shots += shots;
    if (g >= 3) S.hat = (S.hat || 0) + 1;
    const isCup = S.cup && comp === S.cup.comp;
    if (isCup) { S.cupGoals = (S.cupGoals || 0) + g; S.cupApps = (S.cupApps || 0) + 1; S.cupAssists = (S.cupAssists || 0) + as; }
    else if (comp) { S.euroGoals = (S.euroGoals || 0) + g; S.euroApps = (S.euroApps || 0) + 1; S.euroAssists = (S.euroAssists || 0) + as; }
    else { S.leagueGoals = (S.leagueGoals || 0) + g; }
    S.yel += yel; S.red += red; if (cs) S.cs++; if (status === 'start') S.starts++;
    if (motm) S.motm++;
    S.ratings.push(rating);
    // injury risk rises with minutes, fatigue and age, and falls with physicality
    const phyGuard = P.attrs ? clamp(P.attrs.phy / Math.max(P.ovr, 1), .85, 1.15) : 1;
    const risk = .0075 * (.45 + share) * (1 + (S.fatigue || 0) / 34) * (1 + Math.max(0, P.age - 29) * .12) / phyGuard;
    if (Math.random() < risk) {
      const roll = Math.random();
      const out = roll < .55 ? ri(1, 3) : roll < .88 ? ri(4, 9) : ri(12, 26);
      S.injured = out; S.injuries++;
      (S.injLog = S.injLog || []).push(out);
      S.fatigue = 0;
      events.push({ m: minute(), kind: 'inj', side: 'us', text: `🤕 <b>You</b> limp off — out for about ${out} match${out > 1 ? 'es' : ''}`, me: true });
    }
    // five bookings in a season earns a one-match ban
    if (yel) { S.yelRun = (S.yelRun || 0) + 1; if (S.yelRun % 5 === 0) { S.suspended = Math.max(S.suspended, 1); events.push({ m: minute(), kind: 'card', side: 'us', text: '🟨 Fifth booking of the season — one-match ban', me: true }); } }
    S.pform.push(rating); if (S.pform.length > 5) S.pform.shift();
    const mg = P.manager || {};
    nudgeTrust(clamp((rating - 6.95) * 1.8, -4.5, 3.2) + g * 1.1 + as * .6 - red * 6
      - (mg.style === 'disciplinarian' ? (yel * .8 + red * 3) : 0)
      + (mg.style === 'youth' && P.age <= 22 ? .7 : 0)
      + (mg.style === 'attacking' ? (g + as) * .4 : 0));
  }

  flat.forEach(pl => {
    const bump = (pl.g ? 1.2 + (pl.g - 1) * 1.0 : 0) + pl.as * .75 - pl.yel * .25 - pl.red * 1.6;
    const base = pl.you && rating != null
      ? rating - bump
      : clamp(6.45 + (pl.ovr - leagueAvg) / 16 + (gf > ga ? .25 : gf < ga ? -.3 : 0)
          + (pl.pos === 'GK' || POS[pl.pos].cs ? (ga === 0 ? .4 : -Math.max(0, ga - 1) * .22) : 0) + rnd(-.5, .55), 4.5, 8.4);
    pl.base = +base.toFixed(2);
    pl.rating = +clamp(base + bump, 4.2, 10).toFixed(1);
    pl.played = pl.you ? played : true;
  });
  const best = flat.filter(pl => pl.played).sort((x, y) => y.rating - x.rating)[0];
  if (best) best.motm = true;

  const tot = P.totals, notes = [];
  if (g >= 3) notes.push(`🎩 A hat-trick! The ${me} fans are chanting your name.`);
  else if (g === 2) notes.push('⚡ Two goals — your best display in a while.');
  if (motm) notes.push('🏅 You were named man of the match.');
  if (red) notes.push('😤 An early bath leaves your manager fuming.');
  else if (rating >= 8 && !motm) notes.push('👏 A standout performance.');
  else if (rating != null && rating < 5.5 && mins >= 60) notes.push('😬 A rough afternoon — the manager was not impressed.');
  const careerGoals = tot.goals + S.goals, careerApps = tot.apps + S.apps;
  [10, 25, 50, 100, 150, 200].forEach(n => { if (careerGoals === n) notes.push(`🎯 Career goal number ${n}.`); });
  [50, 100, 200, 300, 400].forEach(n => { if (careerApps === n) notes.push(`📅 Career appearance number ${n}.`); });

  S.last = { opp: oppName, home, gf, ga, status, mins, g, as, shots, yel, red, cs, motm, rating,
    md: S.round + 1, comp, notes, formation, xi,
    events: events.sort((x, y) => x.m - y.m), ...matchStats(myStr, oppStr, gf, ga) };
  S.form.push(gf > ga ? 'W' : gf < ga ? 'L' : 'D');
  if (S.form.length > 6) S.form.shift();
  return { gf, ga };
}

// ---------- manager trust ----------
// How much the manager rates you right now: it moves with performances and drives selection.
const trustLabel = t => t >= 80 ? 'Untouchable' : t >= 65 ? 'Trusted' : t >= 45 ? 'In the mix' : t >= 28 ? 'On the fringes' : 'Out of favour';
function resetTrust(club, paidFee) {
  const edge = P.ovr - (club ? club.str : P.ovr);
  P.trust = clamp(52 + edge * 2.2 + (paidFee ? 8 : 0) + (P.roleProm ? 18 : 0), 20, 92);
  P.trustFloor = P.roleProm ? 62 : 0;
}
function nudgeTrust(d) { P.trust = clamp((P.trust == null ? 55 : P.trust) + d, Math.max(5, P.trustFloor || 0), 99); }

// ---------- golden boot races ----------
// A field of rival scorers whose goals tick along with the season
function makeBootField(league, n = 14) {
  const avg = leagueAvgOf(league);
  return shuffle(CLUBS.filter(c => c.league === league)).slice(0, n).map(c => {
    const ovr = clamp(c.str + ri(2, 9), 55, 94);
    const pos = pick(['ST', 'ST', 'CF', 'LW', 'RW', 'CAM']);
    return { name: `${pick(FIRST)} ${pick(LAST)}`, nat: fakeNation(c), club: c.name, pos, goals: 0,
      rate: goalsPer90(ovr, pos, avg) * rnd(.75, 1.25) };
  });
}
function tickBoot(list, boost = .92) {
  list.forEach(s => { if (Math.random() < s.rate * boost) s.goals++; });
}
function bootBoard(list, mine) {
  return list.concat(mine ? [mine] : []).sort((a, b) => b.goals - a.goals).slice(0, 12);
}

// ---------- the season calendar: league fixtures with European nights slotted in ----------
function playOne() {
  const S = P.cur, me = P.club.name;
  updateInterest();
  const entry = S.calendar[S.round];
  if (!entry) { S.round++; return; }

  if (entry.t === 'C') {
    const C = S.cup;
    if (!C || C.done) { S.round++; return; }
    const fx = C.ties[C.idx];
    const oppClub = clubByName(fx.name) || { str: 70 };
    const res = playerMatch(fx.name, oppClub.str, fx.home, C.comp);
    const through = res.gf > res.ga || (res.gf === res.ga && Math.random() < .5);
    C.log.push(`${through ? 'beat' : 'lost to'} ${fx.name} in the ${fx.stage}`);
    if (!through) {
      C.done = true; C.exit = fx.stage;
      S.calendar = S.calendar.filter((x, i) => i <= S.round || x.t !== 'C');
    } else if (fx.stage === 'final') { C.done = true; C.won = true; }
    C.idx++;
    S.round++;
    return;
  }

  if (entry.t === 'E') {
    if (S.euroBoot) tickBoot(S.euroBoot, 1.7);   // fewer European nights, so each one counts for more
    const E = S.euro;
    const fx = E.idx < 8 ? E.opps[E.idx] : E.ko[E.idx - 8];
    const oppClub = clubByName(fx.name) || { str: 76 };
    const res = playerMatch(fx.name, oppClub.str, fx.home, E.comp);
    if (E.idx < 8) {
      E.pts += res.gf > res.ga ? 3 : res.gf === res.ga ? 1 : 0;
      E.gd += res.gf - res.ga;
      E.results.push({ opp: fx.name, gf: res.gf, ga: res.ga, home: fx.home });
      E.idx++;
      if (E.idx === 8) finishLeaguePhase(E);
    } else {
      const through = res.gf > res.ga || (res.gf === res.ga && Math.random() < .5);
      E.rounds.push(`${through ? 'beat' : 'lost to'} ${fx.name} in the ${fx.stage.toLowerCase()}`);
      if (!through) {
        E.done = true; E.exit = fx.stage.toLowerCase();
        S.calendar = S.calendar.filter((x, i) => i <= S.round || x.t !== 'E');
      } else if (fx.stage === 'Final') {
        E.done = true; E.won = true;
      }
      E.idx++;
    }
    S.round++;
    return;
  }

  tickBoot(S.boot);
  const strOf = Object.fromEntries(S.teams.map(t => [t.name, t.str]));
  const round = S.rounds[entry.i];
  const mineFx = round.find(([h, a]) => h === me || a === me);
  let myRes = null;
  if (mineFx) {
    const home = mineFx[0] === me, opp = home ? mineFx[1] : mineFx[0];
    myRes = playerMatch(opp, strOf[opp], home, null);
    recordResult(S.table, mineFx[0], mineFx[1], home ? myRes.gf : myRes.ga, home ? myRes.ga : myRes.gf);
  }
  round.forEach(([h, a]) => {
    if (mineFx && (h === me || a === me)) return;
    const d = (strOf[h] - strOf[a]) / 10 + .12;
    recordResult(S.table, h, a, poisson(1.32 * Math.exp(d * .85) + .22), poisson(1.32 * Math.exp(-d * .85)));
  });
  S.round++;
}

// ---------- European draw and league phase ----------
function drawEurope(comp, club) {
  const cut = comp === 'Champions League' ? 76 : 70;
  const inEurope = x => x !== club && (LEAGUES[x.league].region || '') === 'UEFA' && !SECOND_TIER.includes(x.league);
  // the Champions League takes the continent's best; the Europa League the tier below
  let pool = comp === 'Champions League'
    ? CLUBS.filter(x => inEurope(x) && x.str >= 73)
    : CLUBS.filter(x => inEurope(x) && x.str >= 68 && x.str < 80);
  if (pool.length < 20) pool = CLUBS.filter(x => inEurope(x) && x.str >= cut - 8);
  const field = shuffle(pool).slice(0, 35);
  const opps = shuffle(field).slice(0, 8).map((o, i) => ({ name: o.name, home: i % 2 === 0 }));
  return { comp, cut, field: field.map(f => ({ name: f.name, str: f.str })), opps, idx: 0, pts: 0, gd: 0,
    results: [], rounds: [], ko: [], done: false, phasePos: null, stage: 'League phase' };
}

function finishLeaguePhase(E) {
  const rivals = E.field.map(x => ({ name: x.name, pts: Math.round(clamp(11 + (x.str - E.cut) * .6 + rnd(-7, 7), 0, 24)) }));
  E.standings = rivals.concat([{ name: P.club.name, pts: E.pts, you: true }])
    .sort((a, b) => b.pts - a.pts || (a.you ? -1 : 1));
  E.phasePos = E.standings.findIndex(r => r.you) + 1;
  if (E.phasePos > 24) { E.done = true; E.exit = 'league phase'; return; }
  const stages = E.phasePos <= 8
    ? ['Round of 16', 'Quarter-final', 'Semi-final', 'Final']
    : ['Knockout play-off', 'Round of 16', 'Quarter-final', 'Semi-final', 'Final'];
  const seeded = E.field.slice().sort((a, b) => b.str - a.str);
  const depth = [16, 12, 8, 5, 3];
  const used = new Set();
  E.ko = stages.map((stage, i) => {
    const n = depth[Math.max(0, depth.length - stages.length + i)];
    const avail = seeded.slice(0, Math.max(n, used.size + 1)).filter(x => !used.has(x.name));
    const opp = pick(avail.length ? avail : seeded.filter(x => !used.has(x.name))) || seeded[0];
    used.add(opp.name);
    return { stage, name: opp.name, home: i % 2 === 1 };
  });
  E.stage = 'Knockouts';
  // spread the knockout ties through the rest of the season
  const S = P.cur, remain = S.calendar.length - S.round;
  const step = Math.max(1, Math.floor(remain / (stages.length + 1)));
  stages.forEach((s, k) => S.calendar.splice(Math.min(S.calendar.length, S.round + step * (k + 1) + k), 0, { t: 'E' }));
}

// Team-level match stats, so the scoreline has some texture around it
function matchStats(mine, theirs, gf, ga) {
  const poss = Math.round(clamp(50 + (mine - theirs) * 1.6 + rnd(-7, 7), 28, 72));
  const sh = [gf + poisson(6 + (poss - 50) / 7), ga + poisson(6 - (poss - 50) / 7)].map(v => Math.max(v, 1));
  return {
    poss,
    shots: sh,
    sot: [gf + poisson(2.1), ga + poisson(2.1)].map((v, i) =>
      clamp(v, [gf, ga][i], Math.max([gf, ga][i], Math.round(sh[i] * 0.55)))),
  };
}

const SPEEDS = { 1: 90, 2: 45, 4: 20, 0: 0 };
let playTimer = null;

function stopClock() { if (playTimer) { clearInterval(playTimer); playTimer = null; } if (P.cur) P.cur.live = null; }

function playMatch() {
  stopClock();
  playOne();
  renderProfile();
  const S = P.cur;
  const ms = SPEEDS[P.speed == null ? 2 : P.speed];
  if (!ms || !S.last) return afterMatch();
  S.live = { min: 0 };
  render();
  runClock(ms);
}

function runClock(ms) {
  const S = P.cur;
  playTimer = setInterval(() => {
    if (!P.cur || !P.cur.live) return stopClock();
    S.live.min += 1;
    if (S.live.min > 92) { stopClock(); afterMatch(); } else { renderPanel(); renderProfile(); }
  }, ms);
}

function afterMatch() {
  if (P.cur.round >= P.cur.calendar.length) finishSeason(); else render();
}

function setSpeed(v) {
  P.speed = v;
  if (P.cur && P.cur.live) {            // changes the match being watched, not just the next one
    if (!SPEEDS[v]) { stopClock(); return afterMatch(); }
    clearInterval(playTimer);           // not stopClock(): that ends the match
    runClock(SPEEDS[v]);
  }
  renderPanel();
}
function simRest() { stopClock(); while (P.cur.round < P.cur.calendar.length) playOne(); finishSeason(); }
// Play up to the halfway point of the season and stop there
function simHalf() {
  stopClock();
  const half = Math.floor(P.cur.calendar.length / 2);
  while (P.cur.round < half) playOne();
  render();
}

function finishSeason() {
  const S = P.cur; P.cur = null;
  const table = sortTable(S.table);
  const rank = table.findIndex(r => r.name === P.club.name) + 1;
  let avg = S.ratings.length ? +(S.ratings.reduce((a, b) => a + b, 0) / S.ratings.length).toFixed(2) : 0;
  // the same numbers in fewer games is the better season: judge output against the minutes it came in
  if (avg && S.mins >= 900 && P.pos !== 'GK') {
    const par = outputPar(P.pos);   // expected goals+assists per 90
    const rate = (S.goals + S.assists) / Math.max(1, S.mins / 90);
    avg = +clamp(avg + clamp((rate - par) * .5, -.3, .3), 4.3, 9.9).toFixed(2);
  }
  const stats = {
    apps: S.apps, starts: S.starts, mins: S.mins, goals: S.goals, assists: S.assists, cs: S.cs,
    shots: S.shots, yel: S.yel, red: S.red, motm: S.motm, avg, rank, role: S.role,
    injuries: S.injuries, table, valueStart: S.valueStart, euro: S.euro,
    saves: S.saves || 0, faced: S.faced || 0, conceded: S.conceded || 0,
    hat: S.hat || 0, leagueGoals: S.leagueGoals || 0, euroGoals: S.euroGoals || 0, euroApps: S.euroApps || 0, euroAssists: S.euroAssists || 0,
    cup: S.cup, cupGoals: S.cupGoals || 0, cupApps: S.cupApps || 0, cupAssists: S.cupAssists || 0,
    boot: bootBoard(S.boot, { name: P.name, club: P.club.name, pos: P.pos, goals: S.leagueGoals || 0, you: true }),
    euroBoot: S.euroBoot ? bootBoard(S.euroBoot, { name: P.name, club: P.club.name, pos: P.pos, goals: S.euroGoals || 0, you: true }) : null,
  };
  if (S.youth) finishAcademy(stats); else finishSenior(stats);
}

const ratingClass = (r, motm) => motm ? 'motm' : r >= 7 ? 'hi' : r >= 6 ? 'mid' : 'lo';

// Live rating: form builds through the match, goals and cards land when they happen
function liveRating(pl, min) {
  if (!pl.played) return null;
  const t = clamp(min / 90, 0, 1);
  let r = 6.5 + ((pl.base == null ? pl.rating : pl.base) - 6.5) * t;
  const gs = (pl.goalMins || []).filter(m => m <= min).length;
  r += gs ? 1.2 + (gs - 1) * 1.0 : 0;
  r += (pl.assistMins || []).filter(m => m <= min).length * .75;
  if (pl.yel && min >= (pl.yelAt || 0)) r -= .25;
  if (pl.red && min >= (pl.redAt || 0)) r -= 1.3;
  return +clamp(r, 4.2, 10).toFixed(1);
}

function pitchHTML(L, min) {
  if (!L || !L.xi) return '';
  const full = min == null || min >= 90;
  const at = full ? 90 : min;
  const flat = L.xi.flat();
  const liveBest = flat.filter(pl => pl.played).map(pl => ({ pl, r: liveRating(pl, at) }))
    .sort((x, y) => y.r - x.r)[0];
  const rows = L.xi.slice().reverse(); // forwards at the top, keeper at the bottom
  return `<div class="pitch" style="${kitVars(P.club)}">
    <div class="pitch-tag">${L.formation}</div>
    ${rows.map(row => `<div class="pl-row">${row.map(pl => {
      const r = liveRating(pl, at);
      const isMotm = liveBest && liveBest.pl === pl && r >= 7;
      const g = (pl.goalMins || []).filter(m => m <= at).length, as = (pl.assistMins || []).filter(m => m <= at).length;
      const off = pl.off != null && (full || min >= pl.off);
      const yel = pl.yel && (full || min >= (pl.yelAt || 0));
      const red = pl.red && (full || min >= (pl.redAt || 0));
      return `<div class="pl ${pl.you ? 'you' : ''}">
        ${off ? `<div class="sub-off">${pl.off}'</div>` : '<div class="sub-off empty"></div>'}
        <div class="shirt ${pl.slot === 'GK' ? 'gk' : ''}"><s class="kit"></s><span>${pl.slot}</span>${pl.captain ? '<u>C</u>' : ''}
          ${r != null ? `<i class="${ratingClass(r, isMotm)}">${r.toFixed(1)}</i>` : ''}
          ${g || as || yel || red ? `<em>${'⚽'.repeat(Math.min(g, 3))}${as ? '👟' : ''}${red ? '🟥' : yel ? '🟨' : ''}</em>` : ''}
        </div>
        <div class="pl-name">${esc((pl.name || '').split(' ').slice(-1)[0])}</div>
      </div>`;
    }).join('')}</div>`).join('')}
  </div>`;
}

// A running summary of your European campaign
function euroBox(E) {
  if (!E) return '';
  const played = Math.min(E.idx, 8);
  const head = `🇪🇺 <b>${E.comp}</b>`;
  if (E.idx < 8) {
    const form = E.results.map(r => r.gf > r.ga ? 'W' : r.gf < r.ga ? 'D' === '' ? 'D' : (r.gf === r.ga ? 'D' : 'L') : 'D').join('');
    return `<p class="euro-box">${head} · league phase ${played}/8 · <b>${E.pts} pts</b>${form ? ` · ${form}` : ''}</p>`;
  }
  const line = E.done
    ? (E.won ? `🏆 Champions! Won the ${E.comp}.` : `Out at the ${E.exit}.`)
    : `${ord(E.phasePos)} of 36 after the league phase · ${E.ko[E.idx - 8] ? `${E.ko[E.idx - 8].stage} next` : 'knockouts'}`;
  return `<p class="euro-box">${head} · ${E.pts} pts · ${line}</p>`;
}

// Team stats, scaled to how far the match has run
function liveStats(L, min) {
  const t = clamp(min / 90, 0, 1);
  const sh = L.shots.map(v => Math.round(v * t)), sot = L.sot.map(v => Math.round(v * t));
  const poss = Math.round(50 + (L.poss - 50) * Math.min(1, t * 2.2));
  return `<div class="mstats">
    <div><b>${L.home ? poss : 100 - poss}%</b><span>Possession</span><b>${L.home ? 100 - poss : poss}%</b></div>
    <div><b>${L.home ? sh[0] : sh[1]}</b><span>Shots</span><b>${L.home ? sh[1] : sh[0]}</b></div>
    <div><b>${L.home ? sot[0] : sot[1]}</b><span>On target</span><b>${L.home ? sot[1] : sot[0]}</b></div>
  </div>`;
}

function renderMatchday(p) {
  const S = P.cur, pos = POS[P.pos], L = S.last, total = S.rounds.length;
  const name = P.club.name + (S.youth ? ' Academy' : '');
  const avg = S.ratings.length ? (S.ratings.reduce((a, b) => a + b, 0) / S.ratings.length).toFixed(2) : '—';
  const odds = selectionOdds(S.gap, S.youth, S);
  const tbl = sortTable(S.table);
  const posOf = n => tbl.findIndex(r => r.name === n) + 1;
  const spd = P.speed == null ? 2 : P.speed;
  const speedBar = `<div class="speeds">${[[1, '1×'], [2, '2×'], [4, '4×'], [0, 'Instant']]
    .map(([v, t]) => `<button class="sp ${spd === v ? 'on' : ''}" data-sp="${v}">${t}</button>`).join('')}</div>`;

  // ---- live match in progress ----
  if (S.live && L) {
    const shown = L.events.filter(e => e.m <= S.live.min);
    const us = shown.filter(e => e.kind === 'goal' && e.side === 'us').length;
    const them = shown.filter(e => e.kind === 'goal' && e.side === 'them').length;
    const clock = Math.min(S.live.min, 90);
    const fresh = clock < 90 ? shown.filter(e => e.kind === 'goal' && clock - e.m <= 5).pop() : null;
    const scoredBy = fresh && clubByName(fresh.side === 'us' ? P.club.name : L.opp);
    return void (p.innerHTML = `${scoreboard(L, L.home ? us : them, L.home ? them : us, fresh ? `<span class="goal-flash" style="${kitVars(scoredBy)}">GOAL</span><span class="clock">${clock}'</span>` : `<span>${L.comp || P.club.league}</span><span class="clock">${clock >= 90 ? 'Full time' : `${clock}'`}</span>`)}
      <div class="live-bar">
        <div class="muted">${L.status === 'start' ? `You started · on for ${Math.min(clock, L.mins)}'` : L.status === 'sub' ? (clock >= 90 - L.mins ? `You came on (${Math.max(0, clock - (90 - L.mins))}' played)` : 'You are on the bench') : L.status === 'injured' ? '🤕 Out injured' : L.status === 'suspended' ? '🚫 Suspended' : 'Unused substitute'}</div>${speedBar}
      </div>
      <div class="match-grid">${pitchHTML(L, clock)}<div>${liveStats(L, clock)}
      ${shown.length ? `<ul class="timeline">${shown.map(e => `<li class="tl-${e.me ? 'me' : e.side}"><span>${e.m}'</span>${e.text}</li>`).join('')}</ul>` : '<p class="muted">No goals yet.</p>'}</div></div>`) || wireSpeeds(p);
  }

  // ---- between matches ----
  const nextEntry = S.calendar[S.round];
  const nextEuro = nextEntry && nextEntry.t === 'E';
  const nextFx = !nextEuro && nextEntry && S.rounds[nextEntry.i]
    ? S.rounds[nextEntry.i].find(([h, a]) => h === P.club.name || a === P.club.name) : null;
  const myPos = posOf(P.club.name), myRow = tbl.find(r => r.name === P.club.name);
  const leader = tbl[0], gapTop = leader.pts - myRow.pts, down = tbl[tbl.length - 3];
  const race = S.round < 3 ? '' : myPos === 1 ? `<p class="race">🥇 Top of the league by ${myRow.pts - tbl[1].pts} point${myRow.pts - tbl[1].pts === 1 ? '' : 's'}.</p>`
    : myPos <= 4 ? `<p class="race">🔥 ${ord(myPos)} place — ${gapTop} point${gapTop === 1 ? '' : 's'} behind ${leader.name}.</p>`
    : myPos >= tbl.length - 2 ? `<p class="race">⚠️ ${ord(myPos)} and in the drop zone with ${Math.max(0, total - myRow.p)} to play.</p>`
    : `<p class="race">${ord(myPos)} in the table · ${gapTop} behind ${leader.name} · ${Math.max(0, myRow.pts - down.pts)} clear of trouble.</p>`;
  // the next fixture, whichever competition it is in
  let fx = null;
  if (nextEuro && S.euro) {
    const E = S.euro, t = E.idx < 8 ? E.opps[E.idx] : E.ko[E.idx - 8];
    if (t) fx = { opp: t.name, home: t.home, what: `${E.comp}, ${E.idx < 8 ? `league phase game ${E.idx + 1} of 8` : t.stage.toLowerCase()}` };
  } else if (nextEntry && nextEntry.t === 'C' && S.cup && !S.cup.done) {
    const t = S.cup.ties[S.cup.idx];
    fx = { opp: t.name, home: t.home, what: `${S.cup.comp}, ${t.stage}` };
  } else if (nextFx) {
    const home = nextFx[0] === P.club.name, opp = home ? nextFx[1] : nextFx[0];
    fx = { opp, home, what: `${P.club.league}, ${ord(myPos)} v ${ord(posOf(opp))}` };
  }

  let match = `<p class="muted">Kick-off is here. You're rated ${P.ovr} against a squad rated ${Math.round(S.teamStr)} — the manager sees you as ${{ Academy: 'an academy prospect', Rotation: 'a rotation player', Fringe: 'a fringe player' }[S.role] || `a ${S.role.toLowerCase()}`}.</p>`;
  if (L) {
    const res = L.gf > L.ga ? 'W' : L.gf < L.ga ? 'L' : 'D';
    const you = L.status === 'injured' ? '🤕 Out injured' : L.status === 'suspended' ? '🚫 Suspended'
      : L.status === 'bench' ? 'Unused substitute'
      : `${L.status === 'start' ? 'Started' : 'Substitute'} · ${L.mins}' · Rating <b>${L.rating}</b>${L.motm ? ' · 🏅 MOTM' : ''}`;
    const line = [L.g && `⚽ ${L.g}`, L.as && `🅰️ ${L.as}`, L.cs && '🧱 Clean sheet', L.yel && '🟨', L.red && '🟥'].filter(Boolean).join(' · ');
    match = `${scoreboard(L, L.home ? L.gf : L.ga, L.home ? L.ga : L.gf, `<span>${L.comp || P.club.league}</span><span class="res res-${res}">${res === 'W' ? 'Won' : res === 'L' ? 'Lost' : 'Drawn'}</span>`)}
      <p class="you-line"><b>${you}</b>${line ? `<span>${line}</span>` : ''}</p>
      <div class="match-grid">${pitchHTML(L, null)}<div>
      <div class="mstats">
        <div><b>${L.home ? L.poss : 100 - L.poss}%</b><span>Possession</span><b>${L.home ? 100 - L.poss : L.poss}%</b></div>
        <div><b>${L.home ? L.shots[0] : L.shots[1]}</b><span>Shots</span><b>${L.home ? L.shots[1] : L.shots[0]}</b></div>
        <div><b>${L.home ? L.sot[0] : L.sot[1]}</b><span>On target</span><b>${L.home ? L.sot[1] : L.sot[0]}</b></div>
      </div>
      ${L.events.length ? `<ul class="timeline">${L.events.map(e => `<li class="tl-${e.me ? 'me' : e.side}"><span>${e.m}'</span>${e.text}</li>`).join('')}</ul>` : ''}
      ${(L.notes || []).length ? `<ul class="events">${L.notes.map(n => `<li>${n}</li>`).join('')}</ul>` : ''}</div></div>`;
  }

  const m = P.manager, tgt = clubTarget(P.club), cal = S.calendar.length;
  const fit = Math.round(100 - clamp((S.fatigue || 0) / 40, 0, 1) * 32);
  const info = [
    tgt && !S.youth && ['Board target', tgt.text],
    m && !S.youth && ['Manager', `${esc(m.name)}, who ${m.note}`],
    S.cup && [S.cup.comp, S.cup.won ? 'Winners 🏆' : S.cup.done ? `Out in the ${S.cup.exit}` : `Into the ${CUP_ROUNDS[Math.min(S.cup.idx, 5)]}`],
    (P.interest || []).length && ['Scouts watching', P.interest.map(x => esc(x.name)).join(', ')],
  ].filter(Boolean);
  p.innerHTML = `<div class="panel-head"><h3>${name}</h3><span>${seasonLabel(P.year)}, match ${Math.min(S.round + 1, cal)} of ${cal}${S.youth ? '' : `, ${S.role.toLowerCase()}`}</span></div>
    <div class="fixture">
      ${fx ? `<div class="stadium" style="${stand(clubByName(fx.home ? P.club.name : fx.opp))}"></div>` : ''}
      ${fx ? `<div class="fx-what">${fx.what}</div>
      <div class="fx-teams">${teamSide(fx.home ? P.club.name : fx.opp, 'home')}<i>v</i>${teamSide(fx.home ? fx.opp : P.club.name, 'away')}</div>` : ''}
      <div class="actions"><button id="nextBtn" class="primary">Play next match</button>
        ${S.round < Math.floor(cal / 2) ? '<button id="halfBtn" class="ghost">Sim to mid-season</button>' : ''}
        <button id="restBtn" class="ghost">Sim to end of season</button>
        <button id="clubBtn" class="ghost">Squad &amp; club</button></div>
      <div class="match-speed"><span class="muted">Match speed</span>${speedBar}</div>
    </div>
    <div class="status">
      <div><span>Form</span><b class="form-run">${S.form.length ? S.form.map(f => `<i class="res-${f}">${f}</i>`).join('') : 'No games yet'}</b></div>
      <div><span>Your form</span><b>${formLabel(S)}</b></div>
      <div><span>Fitness</span><b>${S.injured ? `Injured, ${S.injured} left` : S.suspended ? `Banned, ${S.suspended} left` : `${fit}%`}</b><em style="--w:${S.injured ? 0 : fit}%"></em></div>
      <div><span>Chance of starting</span><b>${S.injured || S.suspended ? 'Out' : `${Math.round(odds.start * 100)}%`}</b><em style="--w:${S.injured || S.suspended ? 0 : Math.round(odds.start * 100)}%"></em></div>
    </div>
    ${match}
    <div class="tiles">
      <div class="tile"><b>${S.apps}</b><span>Apps (${S.starts} starts)</span></div>
      <div class="tile"><b>${S.mins.toLocaleString()}</b><span>Minutes</span></div>
      <div class="tile"><b>${S.goals}</b><span>Goals</span></div>
      <div class="tile"><b>${S.assists}</b><span>Assists</span></div>
      ${pos.cs ? `<div class="tile"><b>${S.cs}</b><span>Clean sheets</span></div>` : ''}
      <div class="tile"><b>${avg}</b><span>Avg rating</span></div>
      <div class="tile"><b>${S.motm}</b><span>Man of the match</span></div>
    </div>
    ${race}
    ${euroBox(S.euro)}
    ${info.length ? `<dl class="info">${info.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}`;
  $('#nextBtn').onclick = playMatch;
  const hb = $('#halfBtn'); if (hb) hb.onclick = simHalf;
  $('#restBtn').onclick = simRest;
  $('#clubBtn').onclick = openClub;
  wireSpeeds(p);
}

function wireSpeeds(p) {
  // a live match redraws many times a second, so act on the press itself: a tap would lose its button before it ended
  const live = P.cur && P.cur.live;
  p.querySelectorAll('.sp').forEach(b => b[live ? 'onpointerdown' : 'onclick'] = () => setSpeed(+b.dataset.sp));
}

function renderEurope() {
  const box = $('#euroPane'); if (!box) return;
  const past = viewSeason != null ? P.seasons[viewSeason] : P.seasons[P.seasons.length - 1];
  const E = P.cur && P.cur.euro ? P.cur.euro : null;
  const hist = !E && past && past.euro ? past.euro : null;
  if (!E && !hist) { box.innerHTML = '<p class="muted">No European football this season. Finish high enough in the league to qualify.</p>'; return; }
  if (!E) {
    box.innerHTML = `<h4>${hist.comp} · ${past.label}</h4>
      <p class="muted">${hist.pts} pts in the league phase${hist.phasePos ? `, ${ord(hist.phasePos)} of 36` : ''}.</p>
      ${hist.rounds && hist.rounds.length ? `<ul class="events">${hist.rounds.map(r => `<li>${r}</li>`).join('')}</ul>` : ''}
      <p class="${hist.won ? 'euro-win' : 'muted'}">${hist.won ? `🏆 Won the ${hist.comp}!` : `Out at the ${hist.exit || 'league phase'}.`}</p>`;
    return;
  }
  const standings = E.standings || null;
  const rows = standings
    ? standings.map((r, i) => `<tr class="${r.you ? 'me' : ''} ${i < 8 ? 'z-ucl' : i < 24 ? 'z-uel' : ''}"><td>${i + 1}</td><td><span class="club-cell">${badge(clubByName(r.name))}${r.name}</span></td><td><b>${r.pts}</b></td></tr>`).join('')
    : '';
  box.innerHTML = `<h4>🇪🇺 ${E.comp}</h4>
    <p class="muted">League phase · ${Math.min(E.idx, 8)} of 8 played · <b>${E.pts} pts</b>${E.phasePos ? ` · ${ord(E.phasePos)} of 36` : ''}</p>
    ${E.results.length ? `<div class="euro-res">${E.results.map(r => `<div class="${r.gf > r.ga ? 'w' : r.gf < r.ga ? 'l' : 'd'}"><span>${r.home ? 'H' : 'A'}</span>${r.opp}<b>${r.gf}–${r.ga}</b></div>`).join('')}</div>` : '<p class="muted">Fixtures drawn — first game to come.</p>'}
    ${!E.results.length ? `<div class="euro-res">${E.opps.map(o => `<div><span>${o.home ? 'H' : 'A'}</span>${o.name}<b>–</b></div>`).join('')}</div>` : ''}
    ${standings ? `<h4>League phase table</h4><div class="lt-wrap"><table class="lt"><thead><tr><th>#</th><th>Club</th><th>Pts</th></tr></thead><tbody>${rows}</tbody></table></div>
      <div class="lt-key"><span><i class="k-ucl"></i>Straight to the round of 16</span><span><i class="k-uel"></i>Knockout play-off</span></div>` : ''}
    ${E.ko && E.ko.length ? `<h4>Knockout bracket</h4><div class="bracket">${E.ko.map((k, i) => {
      const res = E.rounds[i];
      const done = res != null;
      const wonTie = done && res.startsWith('beat');
      return `<div class="br ${done ? (wonTie ? 'win' : 'out') : 'todo'}"><span>${k.stage}</span><b>${k.home ? 'vs' : 'at'} ${k.name}</b><em>${done ? (wonTie ? 'through' : 'eliminated') : 'to play'}</em></div>`;
    }).join('')}</div>` : ''}
    ${E.won ? `<p class="euro-win">🏆 Champions of Europe!</p>` : ''}`;
}

function renderBoot() {
  const box = $('#bootPane'); if (!box) return;
  const S = P.cur;
  const past = viewSeason != null ? P.seasons[viewSeason] : P.seasons[P.seasons.length - 1];
  const league = S ? bootBoard(S.boot, { name: P.name, club: P.club.name, goals: S.leagueGoals || 0, you: true }) : past && past.boot;
  const euro = S ? (S.euroBoot ? bootBoard(S.euroBoot, { name: P.name, club: P.club.name, goals: S.euroGoals || 0, you: true }) : null) : past && past.euroBoot;
  if (!league) { box.innerHTML = '<p class="muted">The race starts with your first senior season.</p>'; return; }
  const list = (arr, title) => `<h4>${title}</h4><div class="boot-list">${arr.map((s, i) => `
    <div class="boot ${s.you ? 'me' : ''}"><span class="b-n">${i + 1}</span>
      <span class="b-who"><b>${esc(s.name)}</b><small>${s.club}</small></span><span class="b-g">${s.goals}</span></div>`).join('')}</div>`;
  box.innerHTML = list(league, `👟 ${S ? P.club.league : (clubByName(past.club) || {}).league || 'League'} golden boot`)
    + (euro ? list(euro, '👟 European golden boot') : '');
}

function renderStats() {
  const box = $('#statsPane'); if (!box) return;
  const S = P.seasons;
  if (!S.length) { box.innerHTML = '<p class="muted">Play a season and your numbers will build up here.</p>'; return; }
  const sum = (arr, k) => arr.reduce((a, s) => a + (s[k] || 0), 0);
  const senior = S.filter(s => !s.youth);
  const t = P.totals;
  const per90 = (v) => t.mins ? (v / t.mins * 90).toFixed(2) : '0.00';
  const ratedSeasons = senior.filter(s => s.avg);
  const careerAvg = ratedSeasons.length ? (ratedSeasons.reduce((a, s) => a + s.avg * s.apps, 0) / Math.max(1, sum(ratedSeasons, 'apps'))).toFixed(2) : '—';

  // per club
  const clubs = {};
  S.forEach(s => {
    const k = s.club + (s.youth ? ' (academy)' : '');
    clubs[k] = clubs[k] || { apps: 0, goals: 0, assists: 0, mins: 0, seasons: 0, name: s.club };
    const c = clubs[k];
    c.apps += s.apps; c.goals += s.goals; c.assists += s.assists; c.mins += s.mins || 0; c.seasons++;
  });
  const clubRows = Object.entries(clubs).sort((a, b) => b[1].apps - a[1].apps).map(([k, c]) => `
    <div class="st-row"><span class="club-cell">${badge(clubByName(c.name))}${k}</span>
      <small>${c.seasons} season${c.seasons > 1 ? 's' : ''} · ${c.apps} apps</small>
      <b>${c.goals}G ${c.assists}A</b></div>`).join('');

  // by competition
  const leagueG = sum(S, 'leagueGoals'), euroG = sum(senior, 'euroGoals'), euroA = sum(senior, 'euroAssists'), euroApps = sum(senior, 'euroApps');
  const cupG = sum(senior, 'cupGoals'), cupA = sum(senior, 'cupAssists'), cupApps = sum(senior, 'cupApps');
  const comps = [
    ['League', t.apps - euroApps - cupApps, leagueG, t.assists - euroA - cupA],
    ['Domestic cup', cupApps, cupG, cupA],
    ['Europe', euroApps, euroG, euroA],
    ['International', t.caps, t.intlGoals, '—'],
  ];

  // best seasons
  const best = senior.slice().sort((a, b) => (b.goals + b.assists) - (a.goals + a.assists)).slice(0, 3);
  const bestRated = ratedSeasons.slice().sort((a, b) => b.avg - a.avg)[0];

  box.innerHTML = `
    <h4>Career</h4>
    <div class="st-grid">
      <div><span>Apps</span><b>${t.apps}</b></div>
      <div><span>Minutes</span><b>${t.mins.toLocaleString()}</b></div>
      <div><span>Goals</span><b>${t.goals}</b></div>
      <div><span>Assists</span><b>${t.assists}</b></div>
      <div><span>G+A per 90</span><b>${per90(t.goals + t.assists)}</b></div>
      <div><span>Avg rating</span><b>${careerAvg}</b></div>
      <div><span>Hat-tricks</span><b>${sum(S, 'hat')}</b></div>
      <div><span>MOTM</span><b>${t.motm}</b></div>
      ${P.pos === 'GK' ? `<div><span>Saves</span><b>${t.saves || 0}</b></div>
      <div><span>Clean sheets</span><b>${t.cs}</b></div>` : ''}
      <div><span>Cards</span><b>${t.yel}🟨 ${t.red}🟥</b></div>
      <div><span>Caps (goals)</span><b>${t.caps} (${t.intlGoals})</b></div>
      <div><span>Trophies</span><b>${Object.values(P.trophies).reduce((a, b) => a + b, 0)}</b></div>
      <div><span>Earned</span><b>${cash(t.earned)}</b></div>
    </div>
    <h4>By competition</h4>
    <div class="st-table">${comps.map(([n, a, g, as]) => `<div class="st-row"><span>${n}</span><small>${a} apps</small><b>${g}G ${as === '—' ? '' : as + 'A'}</b></div>`).join('')}</div>
    <h4>By club</h4>
    <div class="st-table">${clubRows}</div>
    <h4>Best seasons</h4>
    <div class="st-table">${best.map(s => `<div class="st-row"><span>${s.label}</span><small>${s.club} · ${s.apps} apps · ${s.avg || '—'} avg</small><b>${s.goals}G ${s.assists}A</b></div>`).join('')}
      ${bestRated ? `<div class="st-row"><span>Best rated</span><small>${bestRated.label} · ${bestRated.club}</small><b>${bestRated.avg}</b></div>` : ''}</div>`;
}

function renderTable() {
  const box = $('#tableCard'); if (!box) return;
  const past = viewSeason != null ? P.seasons[viewSeason] : P.seasons[P.seasons.length - 1];
  const rows = P.cur ? sortTable(P.cur.table) : past && past.table;
  if (!rows) { box.innerHTML = '<h3>League table</h3><p class="muted">The table appears once your first season kicks off.</p>'; return; }
  const youth = P.cur ? P.cur.youth : past.youth;
  const mine = P.cur ? P.club.name : past.club;
  const title = P.cur ? `${P.club.league}${youth ? ' · Academy' : ''} — Matchday ${P.cur.round}` : `${past.label} final table${youth ? ' · Academy' : ''}`;
  const league = P.cur ? P.club.league : (clubByName(past.club) || {}).league;
  const zone = i => {
    if (youth || !league) return '';
    const spot = europeanSpot(league, i + 1);
    if (spot === 'Champions League') return 'ucl';
    if (spot === 'Europa League') return 'uel';
    const links = Object.values(TIERS), up = links.find(t => t[1] === league);
    if (up && i < up[2]) return 'pro';
    if (i >= rows.length - links.filter(t => t[0] === league).reduce((s, t) => s + t[2], 0)) return 'rel';
    return '';
  };
  const hasZone = k => rows.some((r, i) => zone(i) === k);
  box.innerHTML = `<h3>League table</h3><p class="muted">${title}</p>
    <div class="lt-wrap"><table class="lt"><thead><tr><th>#</th><th>Club</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GD</th><th>Pts</th></tr></thead><tbody>
    ${rows.map((r, i) => `<tr class="${r.name === mine ? 'me' : ''} z-${zone(i)}"><td>${i + 1}</td><td><span class="club-cell">${badge(clubByName(r.name))}${r.name}</span></td><td>${r.p}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td><td>${r.gf - r.ga > 0 ? '+' : ''}${r.gf - r.ga}</td><td><b>${r.pts}</b></td></tr>`).join('')}
    </tbody></table></div>
    <div class="lt-key">
      ${hasZone('ucl') ? '<span><i class="k-ucl"></i>Champions League</span>' : ''}
      ${hasZone('uel') ? '<span><i class="k-uel"></i>Europa League</span>' : ''}
      ${hasZone('pro') ? '<span><i class="k-pro"></i>Promotion</span>' : ''}
      ${hasZone('rel') ? '<span><i class="k-rel"></i>Relegation</span>' : ''}
    </div>
    ${P.seasons.some(s => s.table) ? '<p class="muted small">Open a season in the Career tab to see its final table.</p>' : ''}`;
}

function finishSenior(stats) {
  const c = P.club, pos = POS[P.pos], L = LEAGUES[c.league], R = L.region;
  const ev = [], honours = [];
  const win = t => { honours.push(t); P.trophies[t] = (P.trophies[t] || 0) + 1; };
  if (P.note) { ev.push(P.note); P.note = null; }

  // season stats come from the matches you played
  let { apps, goals, assists, cs, avg, rank, role, mins } = stats;
  const gap = P.ovr - c.str;
  if (wage()) ev.push(`💰 Earned ${cash(wage() * 52)} in wages this season (${cash(wage())}/wk).`);
  const tgt = clubTarget(c);
  if (tgt && stats.rank) {
    const met = stats.rank <= tgt.place;
    ev.push(`${met ? '✅' : '❌'} The board asked the club to ${tgt.text} — ${ord(stats.rank)} ${met ? 'delivered it' : 'fell short'}.`);
    nudgeTrust(met ? 4 : -5);
  }
  // captaincy: earned with standing in the dressing room
  const wasCap = P.captain;
  P.captain = !P.loan && (P.trust || 55) >= 75 && (P.clubYears || 0) >= 1 && P.ovr >= c.str - 1 && P.age >= 22;
  if (P.captain && !wasCap) ev.push(`🧢 Named ${c.name} captain.`);
  else if (!P.captain && wasCap) ev.push('🧢 Lost the captaincy.');
  if (P.posAdapt > 0) P.posAdapt--;
  if ((P.age === 21 || P.age === 26) && !P.traitGiven?.[P.age]) {
    P.traitGiven = { ...(P.traitGiven || {}), [P.age]: true };
    P.traitPts = (P.traitPts || 0) + 1;
    ev.push('⭐ You can pick a new playing trait.');
  }
  const C = stats.cup;
  if (C) {
    if (C.won) { win(C.comp); ev.push(`🏆 Won the ${C.comp}!`); nudgeTrust(5); }
    else if (C.exit) ev.push(`🥈 ${C.comp}: knocked out in the ${C.exit}${C.log.length > 1 ? ` after ${C.log.length - 1} round${C.log.length === 2 ? '' : 's'} won` : ''}.`);
  }
  if (stats.injuries) {
    ev.push('🤕 Injuries kept you out for a spell this season.');
    if (Math.random() < .25) { P.ovr = Math.max(40, P.ovr - 2); ev.push('⚠️ It was a serious one — your rating dropped by 2.'); }
  }
  // managers come and go, and a new one judges you from scratch
  ensureManager();
  P.manager.years++;
  const missed = tgt && stats.rank ? stats.rank > tgt.place : false;
  const sackOdds = clamp((missed ? .34 : .06) + (P.manager.years >= 4 ? .16 : 0), 0, .7);
  if (Math.random() < sackOdds) {
    const old = P.manager.name;
    P.manager = newManager(c);
    const before = P.trust == null ? 55 : P.trust;
    P.trust = clamp(48 + (P.ovr - c.str) * 1.6 + (P.captain ? 6 : 0), 22, 80);
    ev.push(`👔 ${old} was sacked. ${P.manager.name} takes over — ${P.manager.note}.`);
  }
  const q = clamp((P.ovr - 50) / 38, .15, 1.4) * (.8 + (c.str - 65) / 90);
  const teamStr = c.str + (role === 'Starter' ? clamp(gap, -3, 12) * .3 : 0);

  // league
  if (rank === 1) { win(c.league); ev.push(`🏆 Won the ${c.league}!`); }
  else ev.push(`📊 Finished ${ord(rank)} in the ${c.league}.`);


  // ---- Europe ----
  const bootTop = (stats.boot || [])[0];
  if (bootTop && bootTop.you) { win(`${c.league} Golden Boot`); ev.push(`👟 Golden Boot — top scorer in the ${c.league} with ${bootTop.goals}.`); }
  const eBootTop = (stats.euroBoot || [])[0];
  if (eBootTop && eBootTop.you) { win('European Golden Boot'); ev.push(`👟 You were Europe's top scorer with ${eBootTop.goals}.`); }

  let contWon = false;
  const e = stats.euro;
  if (e) {
    const label = e.phasePos ? `${e.comp}: ${e.pts} pts in the league phase, ${ord(e.phasePos)} of 36` : `${e.comp}: ${e.pts} pts`;
    if (e.won) { win(e.comp); contWon = true; ev.push(`🌟 ${label} — and you won the ${e.comp}!`); }
    else if (e.exit === 'league phase') ev.push(`🇪🇺 ${label} — eliminated before the knockouts.`);
    else if (e.exit) ev.push(`🇪🇺 ${label} — out at the ${e.exit}.`);
    else ev.push(`🇪🇺 ${label}.`);
  }
  // next season's qualification
  const spot = europeanSpot(c.league, rank);
  P.euro = spot;
  if (spot) ev.push(`🎟️ ${ord(rank)} place means ${spot} football next season.`);

  // ---- international football ----
  const n = P.nation, endYear = P.year + 1;
  let caps = 0, ig = 0, intlWon = null, intlRun = null;
  const calledUp = P.age >= 18 && P.ovr >= n.str - 10;
  if (calledUp) {
    if (!P.debut) { P.debut = true; ev.push(`🎽 Earned your first senior cap for ${n.name}!`); }
    const t = endYear % 4 === 2 ? 'World Cup' : endYear % 4 === 0 ? CONFED_CUP[n.confed] : null;
    caps = ri(6, 10);                                   // qualifiers and friendlies
    ig = Math.round(caps * goalsPer90(P.ovr, P.pos, 74) * rnd(.6, 1.3));
    if (t) {
      const run = simTournament(t, n);
      intlRun = run;
      caps += run.games;
      ig += Math.round(run.games * goalsPer90(P.ovr, P.pos, 76) * rnd(.6, 1.4));
      if (run.won) { win(t); intlWon = t; ev.push(`🌍 ${n.name} won the ${endYear} ${t} — you're a champion!`); }
      else ev.push(`🌍 ${endYear} ${t} with ${n.name}: out in the ${run.exit}.`);
    }
    if (caps) ev.push(`🎽 ${caps} caps for ${n.name} this year${ig ? `, ${ig} goal${ig === 1 ? '' : 's'}` : ''}.`);
  } else if (P.age >= 18 && P.ovr >= n.str - 16) {
  }

  // ---- individual awards ----
  const myTrophies = {
    league: rank === 1, ucl: contWon && e && e.comp === 'Champions League',
    uel: contWon && e && e.comp === 'Europa League', cup: honours.includes(L.cup),
    world: intlWon === 'World Cup', intl: !!intlWon && intlWon !== 'World Cup',
  };
  const meEntry = apps >= 8 ? { name: P.name, nat: P.nation, club: c.name, league: c.league, pos: P.pos, apps, goals, assists, rating: avg, trophies: myTrophies, you: true } : null;
  const mvpBoard = leagueMVP(c.league, stats.table, meEntry);
  const mvp = mvpBoard[0];
  if (mvp.you) { win(`${c.league} MVP`); ev.push(`🏅 You were voted ${c.league} MVP!`); }

  let bdBoard = null, bdRank = null;
  if (!isCollege(c)) {
    bdBoard = ballonDor(meEntry && inEurope(c) ? meEntry : null, rank, stats.table.length,
      { club: c.name, league: c.league, champion: (stats.table[0] || {}).name, cupYear: endYear % 4 === 2 ? 'World Cup' : endYear % 4 === 0 ? 'continental' : null });
    bdRank = bdBoard.findIndex(x => x.you) + 1;
    if (bdRank === 1) { win("Ballon d'Or"); ev.push("🥇 You won the Ballon d'Or!"); }
    else if (bdRank) ev.push(`🎖️ Finished ${ord(bdRank)} in the Ballon d'Or.`);
  }
  if (P.age <= 21 && P.ovr >= 78 && avg >= 7.2 && !P.trophies['Golden Boy']) { win('Golden Boy'); ev.push('✨ Named Golden Boy — best young player in the world.'); }
  if (goals >= 27 && R === 'UEFA') { win('Golden Boot'); ev.push(`👟 League top scorer with ${goals} goals!`); }

  // record
  const t = P.totals;
  ({ apps, goals, assists, mins } = stats);
  t.apps += apps; t.mins += mins; t.goals += goals; t.assists += assists; t.cs += cs; t.caps += caps; t.intlGoals += ig;
  t.motm += stats.motm; t.yel += stats.yel; t.red += stats.red; t.saves = (t.saves || 0) + (stats.saves || 0);
  const paid = wage() * 52; t.earned += paid;
  if (P.pendingBonus) { t.earned += P.pendingBonus; P.pendingBonus = 0; }
  const ovrBefore = P.ovr;

  // progression
  let grow;
  if (P.age <= 19) grow = ri(2, 7);
  else if (P.age <= 22) grow = ri(1, 6);
  else if (P.age <= 25) grow = ri(0, 4);
  else if (P.age <= 28) grow = ri(-1, 2);
  else if (P.age <= 31) grow = ri(-3, 1);
  else if (P.age <= 33) grow = ri(-5, 0);
  else grow = ri(-7, -2);
  // game time is what turns talent into overall
  if (P.age <= 25 && mins >= 2200) grow += 2;
  else if (P.age <= 25 && mins >= 1400) grow += 1;
  if (P.age >= 20 && P.age <= 24 && mins < 600) grow -= 2;
  if (avg >= 7.6) grow += 2; else if (avg >= 7.2) grow += 1; else if (avg && avg < 6.5 && P.age >= 20) grow -= 1;
  if (P.age <= 24 && c && c.str >= P.ovr + 6) grow += 1;   // training with better players pulls you up
  if ((stats.injuries || 0) >= 2) grow -= 1;
  if (grow < 0) {
    declineAttrs(-grow * 2);
  }
  // You always train, even past your peak — just less of it
  const room = Math.max(0, P.pot - P.ovr);
  const pts = grow > 0 ? Math.min(grow, room) * 2 + 1 : ri(2, 4) + (avg >= 7 ? 2 : 0);
  P.xp = (P.xp || 0) + pts; P.xpSpent = {};

  recalcOvr();
  const prevOvr = P.seasons.length ? P.seasons[P.seasons.length - 1].ovr : P.ovr;
  P.seasons.push({ saves: stats.saves, conceded: stats.conceded, hat: stats.hat, leagueGoals: stats.leagueGoals, cupRun: stats.cup && { comp: stats.cup.comp, won: stats.cup.won, exit: stats.cup.exit, log: stats.cup.log }, cupGoals: stats.cupGoals, cupApps: stats.cupApps, cupAssists: stats.cupAssists, euroGoals: stats.euroGoals, euroApps: stats.euroApps, euroAssists: stats.euroAssists, intl: intlRun && { comp: endYear % 4 === 2 ? 'World Cup' : CONFED_CUP[n.confed], nation: n.name, won: intlRun.won, exit: intlRun.exit, log: intlRun.log }, boot: stats.boot, euroBoot: stats.euroBoot, euro: stats.euro && { comp: stats.euro.comp, pts: stats.euro.pts, phasePos: stats.euro.phasePos, won: stats.euro.won, exit: stats.euro.exit, rounds: stats.euro.rounds }, mvp, mvpBoard: mvpBoard.slice(0, 10), tos: buildTOS(mvpBoard, c), value: +value().toFixed(1), bdBoard, bdRank, valueStart: stats.valueStart, label: seasonLabel(P.year), age: P.age, club: c.name, role, ovr: P.ovr, change: P.ovr - prevOvr, apps, starts: stats.starts, mins, goals, assists, cs, shots: stats.shots, yel: stats.yel, red: stats.red, motm: stats.motm, avg, caps, ig, honours, events: ev, table: stats.table });

  P.clubYears = (P.clubYears || 0) + 1;
  const gone = evolveSquad();

  if (isCollege(c)) {
    P.collegeYears = (P.collegeYears || 0) + 1;
    const done = P.collegeYears >= 4 || P.age >= 22;
    if (done) {
      ev.push(`🎓 ${P.collegeYears === 4 ? 'Finished your four years' : 'Aged out'} at ${c.name}. Time to turn pro.`);
      P.college = false;
      P.leavingCollege = true;
    }
  }
  P.age++; P.year++;
  P.forcedRetire = P.age >= 40 || (P.age >= 34 && P.ovr < 64);
  P.reqDone = false; P.reqMsg = null;
  P.trust = clamp((P.trust == null ? 55 : P.trust) * .72 + 58 * .28, Math.max(5, P.trustFloor || 0), 95);
  if (P.loan) {
    const parent = P.loan.parent;
    P.loan = null;
    P.contract = P.loanContract || 1;   // the season on loan is counted off with everyone else's below
    P.club = parent;
    P.squadOf = null;
    P.note = `↩️ Loan over — back at ${parent.name}.`;
  }
  if (!isCollege(c)) {
    const before = c.league;
    const moves = applyPromotionRelegation(c.league, stats.table);
    if (c.league !== before) {
      ev.push(tierOf(c.league) > tierOf(before)
        ? `⬇️ ${c.name} were relegated to the ${c.league}.`
        : `⬆️ ${c.name} won promotion to the ${c.league}!`);
      if (tierOf(c.league) < tierOf(before)) win(`Promotion to the ${c.league}`);
    }
    const mine = moves.find(m => m.country === LEAGUE_COUNTRY[before]);
  }

  if (!P.loan && !isCollege(c)) P.contract = Math.max(0, (P.contract || 1) - 1);

  const payNow = wage(P.club);
  // ---- a bad season can cost you your contract ----
  if (!P.loan && !isCollege(c) && !P.forcedRetire && apps >= 10) {
    const attacker = pos.g >= .25;
    const dryUp = attacker && apps >= 18 && goals <= 1;
    const poorForm = avg > 0 && avg < 6.2;
    const frozenOut = mins < 350 && P.age >= 21;
    const trust = P.trust == null ? 55 : P.trust;
    let risk = dryUp || poorForm ? .75 : frozenOut ? .5 : 0;
    // clubs give youngsters time: a teenager still finding his feet is almost never let go
    const at = P.seasons[P.seasons.length - 1].age;
    const patience = at < 20 ? .08 : at <= 21 ? .35 : at <= 23 ? .7 : 1;
    risk = clamp(risk * patience * (trust >= 70 ? .35 : trust >= 50 ? .7 : 1.15), 0, .9);
    if (risk && Math.random() < risk) {
      const why = dryUp ? `just ${goals} goal${goals === 1 ? '' : 's'} all season` : poorForm ? `a ${avg} average rating` : 'barely featuring';
      ev.push(`📄 ${c.name} tore up your contract after ${why}. You're a free agent.`);
      P.released = true;
      P.offers = [];
    }
  }

  if (P.released) {
    let pool = CLUBS.filter(x => x !== c && !isCollege(x) && x.str >= P.ovr - 12 && x.str <= P.ovr + 1);
    if (pool.length < 3) pool = CLUBS.filter(x => x !== c && !isCollege(x) && x.str <= P.ovr + 3);
    P.offers = shuffle(pool).slice(0, 3).map(club => withTerms({ club, fee: 0 })).concat(collegeOffers(avg));
  } else if (P.leavingCollege) {
    P.leavingCollege = false;
    P.club = null;
    let pro = genOffers(avg);
    if (!pro.length) pro = shuffle(CLUBS.filter(c => !isCollege(c) && Math.abs(c.str - P.ovr) <= 6)).slice(0, 3).map(club => withTerms({ club, fee: 0 }));
    P.offers = pro;
    P.mustMove = true;
  } else {
    P.offers = P.forcedRetire ? [] : genOffers(avg).concat(collegeOffers(avg));
    // contract up: the club either offers fresh terms or lets you walk
    const own = P.club;   // back from a loan, it is your own club that talks terms
    if (!P.forcedRetire && !P.loan && !isCollege(c) && P.contract <= 0) {
      const keen = P.seasons[P.seasons.length - 1].age < 20 || (P.trust || 55) >= 45 && (avg >= 6.4 || P.ovr >= own.str - 4);
      if (keen) {
        // Saudi and American clubs keep paying their big names big money when the deal is renewed
        const again = PAYDAY_LEAGUES.includes(own.league) ? Math.max(wageAt(own), Math.round(wage(own) * .8 / 100) * 100) : wageAt(own);
        P.offers = [withTerms({ club: own, fee: 0, renewal: true, wage: again })].concat(P.offers);
        P.expiring = true;
      } else {
        ev.push(`📄 Your contract at ${own.name} expired and they chose not to renew.`);
        P.released = true;
        let pool = CLUBS.filter(x => x !== own && !isCollege(x) && x.str >= P.ovr - 12 && x.str <= P.ovr + 1);
        if (pool.length < 3) pool = CLUBS.filter(x => x !== own && !isCollege(x) && x.str <= P.ovr + 3);
        P.offers = shuffle(pool).slice(0, 3).map(club => withTerms({ club, fee: 0 })).concat(collegeOffers(avg));
      }
    } else if (!P.forcedRetire && !P.loan && !isCollege(c) && P.contract <= 2 && (P.trust || 55) >= 45 && avg >= 6.8 && wageAt(own) >= wage(own) * 1.3) {
      // you have outgrown your wage, so the club wants to tie you down on better terms
      P.offers = [withTerms({ club: own, fee: 0, renewal: true, early: true, years: P.contract + 2, wage: wageAt(own) })].concat(P.offers);
    }
  }
  if (P.forcedRetire) P.released = false;
  else if (!isCollege(c)) {
    const last = P.offers.findIndex(o => o.renewal) + 1;
    P.offers.splice(last, 0, ...paydayOffers(P.club || c, payNow));
  }
  render();
  // the ceremony rolls straight after the final whistle of the season
  if (typeof setTimeout === 'function') setTimeout(() => openCeremony(P.seasons.length - 1), 350);
}

// ---------- NCAA Division I ----------
// Amateur college soccer: ages 18-21, max 4 years, no wages or market value.
// Americans who haven't turned pro get the most offers; foreign players get fewer.
function collegeOffers(avg) {
  if (P.collegeYears >= 4 || P.age < 18 || P.age > 21) return [];
  const usa = P.nation.name === 'USA';
  // Most offers: an American who hasn't turned pro yet. Fewest: a foreign player already signed pro.
  const n = P.college ? 1 : usa ? (P.wentPro ? 1 : ri(3, 5)) : (P.wentPro ? 0 : ri(1, 2));
  if (!n) return [];
  const pool = CLUBS.filter(c => isCollege(c) && c !== P.club && Math.abs(c.str - (58 + (P.ovr - 55) * .35)) <= 6);
  return shuffle(pool.length ? pool : CLUBS.filter(c => isCollege(c) && c !== P.club))
    .slice(0, n).map(club => ({ club, fee: 0, college: true, years: Math.max(1, 4 - (P.collegeYears || 0)), wage: 0 }));
}

// Three offers every summer, pitched at the level your season earned
// where the club is in its own league, in a line
function clubProject(club) {
  if (!club || isCollege(club)) return null;
  const t = clubTarget(club);
  const spot = europeanSpot(club.league, 1) ? '' : '';
  const squad = CLUBS.filter(x => x.league === club.league).sort((a, b) => b.str - a.str);
  const seed = squad.findIndex(x => x.name === club.name) + 1;
  const edge = P.ovr - club.str;
  const role = edge >= 4 ? 'you would be their best player' : edge >= 0 ? 'you would walk straight into the side'
    : edge >= -5 ? 'you would fight for a starting place' : edge >= -10 ? 'a squad role to begin with' : 'one for the future there';
  return `${ord(seed)} strongest in the league · ${t ? t.text : 'no stated target'} · ${role}${spot}`;
}

// a fee that dwarfs what the selling club is used to is a club-record move
const recordFee = (club, fee) => fee > 0 && fee >= Math.max(18, (club.str - 62) * 2.4);

const withTerms = o => ({ ...o, years: o.years || dealLength(o.club), wage: o.wage != null ? o.wage : wageAt(o.club) });

// How loudly your last season speaks to other clubs
// Clubs send scouts while the season is running, and interest builds with form
function updateInterest() {
  const S = P.cur; if (!S || S.youth || isCollege(P.club)) return;
  if (S.round % 7 || S.apps < 4) return;
  const form = S.ratings.length ? S.ratings.reduce((a, b) => a + b, 0) / S.ratings.length : 6.8;
  const rate = (S.goals + S.assists) / Math.max(1, S.mins / 90);
  const par = outputPar(P.pos);
  const heat = (form - 6.95) * 4 + (rate - par) * 6;
  if (heat < 1.2) return;
  const band = clamp(P.ovr + heat, P.ovr - 2, P.ovr + 5);
  const cand = CLUBS.filter(x => x !== P.club && !isCollege(x) && Math.abs(x.str - band) <= 6
    && !(P.interest || []).some(y => y.name === x.name));
  const got = shuffle(cand)[0];
  if (!got) return;
  P.interest = (P.interest || []).concat([{ name: got.name, league: got.league, str: got.str }]).slice(-5);
}

function marketStanding(avg) {
  const s = P.seasons.filter(x => !x.youth).slice(-2);
  const last = s[s.length - 1] || { goals: 0, assists: 0, apps: 1, mins: 900, honours: [] };
  const par = outputPar(P.pos);
  const rate = (last.goals + last.assists) / Math.max(1, (last.mins || 900) / 90);
  const output = clamp((rate - par) * 7, -3, 6);                       // goals and assists per 90
  const rating = clamp(((avg || last.avg || 6.8) - 6.9) * 4.5, -3, 6); // how you were rated
  const silver = (last.honours || []).length * .7
    + (P.trophies["Ballon d'Or"] ? 4 : 0) + (P.trophies['Golden Boy'] ? 1.5 : 0);
  const caps = clamp((P.totals.caps || 0) / 12, 0, 2);
  const minutes = (last.mins || 0) >= 1800 ? 1 : (last.mins || 0) < 700 ? -2.5 : 0;
  const ageAdj = P.age >= 34 ? -8 : P.age >= 32 ? -5 : P.age >= 30 ? -2 : P.age <= 23 ? 1.5 : 0;
  return { pull: output + rating + Math.min(silver, 6) + caps + minutes + ageAdj, output, rating, last };
}

// The last big contract: from 32 on, clubs in Saudi Arabia and MLS offer several times what you earn now
const PAYDAY_LEAGUES = ['Saudi Pro League', 'MLS'];
function paydayOffers(from, payNow) {
  if (P.age < 32 || !P.club || PAYDAY_LEAGUES.includes(from.league) || P.loan) return [];
  const made = PAYDAY_LEAGUES.map(league => {
    const pool = CLUBS.filter(c => c.league === league).sort((a, b) => b.str - a.str).slice(0, 8);
    return pick(pool);
  });
  // one of the two always calls; a big name hears from both
  const both = P.peak >= 80 || Math.random() < .45;
  return (both ? made : [pick(made)]).filter(Boolean).map(club => {
    const times = +rnd(4, 5).toFixed(1);
    return withTerms({ club, fee: 0, years: 2, payday: times, wage: Math.round(payNow * times / 100) * 100,
      project: clubProject(club), bonus: Math.round(payNow * ri(10, 30)) });
  });
}

function genOffers(avg, n = 3) {
  const st = marketStanding(avg);
  const form = clamp(st.pull, -6, 11);             // a standout season gets you looked at by far better clubs
  const ageAdj = P.age >= 33 ? -6 : P.age >= 30 ? -2 : 0;
  const centre = P.ovr + form + ageAdj;
  const near = w => CLUBS.filter(c => c !== P.club && !isCollege(c) && Math.abs(c.str - centre) <= w);
  let pool = near(5);
  for (let w = 8; pool.length < n && w <= 20; w += 5) pool = near(w);
  if (P.age >= 32 && P.club && !PAYDAY_LEAGUES.includes(P.club.league)) pool = pool.filter(c => !PAYDAY_LEAGUES.includes(c.league));   // they come in separately, with bigger money
  // Moving up a weaker league into a far stronger one happens through its mid-table clubs, not its giants
  const myRank = LEAGUE_RANK.indexOf(P.club ? P.club.league : '');
  pool = pool.filter(club => {
    const jump = myRank < 0 ? 0 : myRank - LEAGUE_RANK.indexOf(club.league);
    if (jump <= (myRank > 45 ? 10 : 4)) return true;   // the lower divisions sit much closer together
    const rivals = CLUBS.filter(x => x.league === club.league).sort((a, b) => b.str - a.str);
    const seed = rivals.findIndex(x => x.name === club.name) + 1;
    // a genuinely outstanding season opens the door to that league's best, not just its mid-table
    if (st.pull >= 7 && club.str <= P.ovr + 5) return true;
    return seed > Math.ceil(rivals.length * .35) && club.str <= P.ovr + 1;
  });
  // if the step-up rule emptied the market, mid-table clubs nearer your own level still come in
  if (!pool.length) pool = CLUBS.filter(club => {
    if (club === P.club || isCollege(club)) return false;
    if (Math.abs(club.str - P.ovr) > 6) return false;
    const rivals = CLUBS.filter(x => x.league === club.league).sort((a, b) => b.str - a.str);
    const seed = rivals.findIndex(x => x.name === club.name) + 1;
    return seed > Math.ceil(rivals.length * .25);
  });

  // clubs that scouted you all season are first through the door
  const watchers = (P.interest || []).map(x => clubByName(x.name)).filter(x => x && x !== P.club && pool.includes(x));
  pool = [...new Set(shuffle(watchers).concat(shuffle(pool)))];
  if (!pool.length) return [];
  // a late bid from above your level, for a season that turned heads
  const out = pool.slice(0, n);
  if (st.pull >= 5 && P.age <= 31 && Math.random() < clamp(.18 + st.pull * .04, .18, .6)) {
    const big = shuffle(CLUBS.filter(x => x !== P.club && !isCollege(x) && x.str >= P.ovr + 3 && x.str <= P.ovr + 9
      && !out.includes(x) && LEAGUE_RANK.indexOf(x.league) <= Math.max(0, myRank)))[0];
    if (big) { out.unshift(big); P.lateBid = big.name; }
  }
  // the biggest clubs only bid when the season warranted it, and they pay a premium for it
  return out.slice(0, n + 1).map(club => withTerms({
    club,
    fee: P.age >= 33 ? 0 : value() * rnd(.85, 1.35) * (club.str >= P.ovr + 3 ? 1.25 : 1),
    project: clubProject(club),
    bonus: Math.round(wageAt(club) * ri(6, 26)),
    // your club can knock back a bid unless you have a clause or have asked to go
    blocked: !P.clause && !P.reqDone && !P.released && !P.expiring && !P.loan && P.contract >= 1
      && Math.random() < clamp(.42 - (P.ovr - P.club.str) * .04 + (P.age >= 30 ? -.15 : 0), .05, .55),
  }));
}

// How much weight you carry at the table
function leverage(o) {
  const edge = P.ovr - o.club.str;
  const last = P.seasons[P.seasons.length - 1] || { avg: 6.8, goals: 0, apps: 1 };
  return clamp(.42 + edge * .035 + (last.avg - 6.9) * .3 + (P.age <= 26 ? .07 : P.age >= 32 ? -.14 : 0)
    + (P.released ? -.18 : 0) + ((P.trust || 55) >= 70 && o.renewal ? .1 : 0), .08, .92);
}

const ASKS = [
  { k: 'wage', label: 'Higher wages', detail: '+25% a week', cost: .14 },
  { k: 'years', label: 'Longer deal', detail: '+1 year', cost: .07 },
  { k: 'clause', label: 'Release clause', detail: 'lets you leave for a set fee', cost: .2 },
  { k: 'role', label: 'Starting role promise', detail: 'the manager backs you from day one', cost: .22 },
];

function openNegotiation(i) {
  P.nego = { i, want: {}, done: false, replies: null };
  render();
}
function toggleAsk(k) { if (!P.nego || P.nego.done) return; P.nego.want[k] = !P.nego.want[k]; render(); }
function cancelNego() { P.nego = null; render(); }

function submitDemands() {
  const N = P.nego, o = P.offers[N.i];
  const asked = ASKS.filter(a => N.want[a.k]);
  const lev = leverage(o);
  const replies = asked.map(a => {
    const chance = clamp(lev - a.cost - (asked.length - 1) * .06, .05, .95);
    return { ...a, ok: Math.random() < chance };
  });
  N.replies = replies; N.done = true;
  // push too hard and the offer can come off the table
  const refused = replies.filter(r => !r.ok).length;
  if (refused >= 2 && Math.random() < .22) {
    N.pulled = true;
    P.offers = P.offers.filter((x, k) => k !== N.i);
  } else {
    const won = {};
    replies.filter(r => r.ok).forEach(r => { won[r.k] = true; });
    if (won.wage) o.wage = Math.round(o.wage * 1.25 / 100) * 100;
    if (won.years) o.years += 1;
    if (won.clause) o.clause = Math.round(value() * rnd(1.6, 2.4) * 1e6);
    if (won.role) o.roleProm = true;
    o.negotiated = true;
  }
  render();
}

function takeOffer(i) {
  const o = P.offers[i];
  if (o && o.blocked) {
    P.reqMsg = `🚫 ${P.club.name} turned down ${o.club.name}'s bid. Request a transfer from the squad screen if you want the move.`;
    openClub();
    return;
  }
  const from = P.club;
  P.nego = null;
  P.clause = o.clause || 0;
  P.squadOf = null;
  if (!o.renewal) { P.clubYears = 0; P.captain = false; P.manager = null; }
  P.interest = []; P.lateBid = null;
  if (o.bonus && !o.loan && !o.college && !o.academy) P.pendingBonus = o.bonus;
  if (o.academy) {
    P.note = `🎓 Switched academies — you're now with ${o.club.name}.`;
    P.club = o.club; P.squadOf = null; P.released = false; P.mustMove = false; P.offers = [];
    simSeason();
    return celebrate({ kind: 'academy', club: o.club, from });
  }
  if (o.loan) {
    P.loan = { parent: P.club };
    P.loanContract = P.contract;
    P.note = `🔁 Joined ${o.club.name} on a season-long loan from ${P.club.name}.`;
  } else if (o.college) {
    P.college = true;
    P.contract = o.years || 4;
    P.note = `🎓 Committed to ${o.club.name} on a scholarship — amateur, no wages.`;
  } else {
    P.college = false;
    if (P.age >= 18) P.wentPro = true;
    P.loan = null;
    P.contract = o.years || 3;
    P.note = o.renewal ? `✍️ Signed a new ${o.years}-year deal with ${o.club.name} on €${o.wage.toLocaleString()}/wk.` : `✍️ Signed for ${o.club.name}${o.fee ? ` in a ${money(o.fee)} transfer` : ' on a free transfer'}.`;
  }
  if (!o.loan) P.deal = o.college ? null : { club: o.club.name, wage: o.wage };
  P.club = o.club;
  P.roleProm = !!o.roleProm;
  if (o.renewal) P.trustFloor = o.roleProm ? 62 : 0;   // a new deal does not wipe out what the manager thinks of you
  else resetTrust(o.club, !!o.fee);
  P.released = false;
  P.mustMove = false;
  P.expiring = false;
  simSeason();
  celebrate({ kind: o.loan ? 'loan' : o.college ? 'college' : o.renewal ? 'renewal' : 'transfer', club: o.club, from, years: o.years, wage: o.wage, fee: o.fee, bonus: o.bonus, clause: o.clause });
}
// the signing scene lives in signing.js
function celebrate(s) { if (typeof showSigning === 'function') showSigning(s); }

function retire() {
  P.retired = true;
  render();
}

// ---------- Europe: Champions League & Europa League (36-team league phase) ----------
const TOP5 = ['Premier League', 'La Liga', 'Serie A', 'Bundesliga', 'Ligue 1'];

// Where this season's finish puts you next year
function europeanSpot(league, rank) {
  if (SECOND_TIER.includes(league) || (LEAGUES[league].region || '') !== 'UEFA') return null;
  if (TOP5.includes(league)) return rank <= 4 ? 'Champions League' : rank <= 6 ? 'Europa League' : null;
  return rank === 1 ? 'Champions League' : rank <= 3 ? 'Europa League' : null;
}

// ---------- promotion & relegation ----------
const TIERS = {
  England: ['Premier League', 'Championship', 3], Germany: ['Bundesliga', '2. Bundesliga', 3],
  Italy: ['Serie A', 'Serie B', 3], Spain: ['La Liga', 'Segunda División', 3],
  France: ['Ligue 1', 'Ligue 2', 2], Netherlands: ['Eredivisie', 'Eerste Divisie', 2],
  Portugal: ['Primeira Liga', 'Liga Portugal 2', 2], Belgium: ['Belgian Pro League', 'Challenger Pro League', 2],
  Scotland: ['Scottish Premiership', 'Scottish Championship', 1],
  Turkey: ['Süper Lig', 'TFF 1. Lig', 3], Austria: ['Austrian Bundesliga', 'Austrian 2. Liga', 2],
  Greece: ['Greek Super League', 'Super League 2', 2],
  Brazil: ['Brasileirão', 'Brasileirão Série B', 4], Argentina: ['Argentine Primera', 'Primera Nacional', 2],
  'England tier 3': ['Championship', 'League One', 3], 'Germany tier 3': ['2. Bundesliga', '3. Liga', 3],
  'England tier 4': ['League One', 'League Two', 4],
  'Spain tier 3': ['Segunda División', 'Primera Federación G1', 2], 'Spain tier 3 (2)': ['Segunda División', 'Primera Federación G2', 2],
  'Italy tier 3': ['Serie B', 'Serie C Girone C', 3], 'France tier 3': ['Ligue 2', 'Ligue 3', 2],
  'Portugal tier 3': ['Liga Portugal 2', 'Liga 3', 2], 'Scotland tier 3': ['Scottish Championship', 'Scottish League One', 1],
  'Brazil tier 3': ['Brasileirão Série B', 'Brasileirão Série C', 4],
  Japan: ['J1 League', 'J2 League', 3], 'Japan tier 3': ['J2 League', 'J3 League', 3], 'South Korea': ['K League 1', 'K League 2', 2],
  China: ['Chinese Super League', 'China League One', 2], 'Saudi Arabia': ['Saudi Pro League', 'Saudi First Division', 3],
  Poland: ['Ekstraklasa', 'I liga', 3], Switzerland: ['Swiss Super League', 'Swiss Challenge League', 1],
  Denmark: ['Danish Superliga', 'Danish 1st Division', 2], Norway: ['Eliteserien', 'Norwegian First Division', 2],
  Sweden: ['Allsvenskan', 'Superettan', 2], Czechia: ['Czech First League', 'Czech National League', 1],
  Croatia: ['Croatian HNL', 'Croatian First League', 1], Serbia: ['Serbian SuperLiga', 'Serbian First League', 2],
  Romania: ['Liga I', 'Liga II', 2], Hungary: ['Hungarian NB I', 'Hungarian NB II', 2], Slovakia: ['Slovak Super Liga', 'Slovak 2. Liga', 1],
  Ukraine: ['Ukrainian Premier League', 'Ukrainian First League', 2], Finland: ['Veikkausliiga', 'Ykkösliiga', 1],
  Colombia: ['Categoría Primera A', 'Categoría Primera B', 2], Chile: ['Chilean Primera División', 'Primera B de Chile', 2],
};

// reserve sides can play in the lower divisions but never reach a top flight
const RESERVE = /^Jong |^RSCA Futures$|^Club NXT$|^Inter U23$|^Klubi 04$|^Celta Fortuna$|^Bilbao Athletic$|^Atlético Madrileño$|^Deportivo Fabril$|^Tapatío$|Akatemia$|Castilla$|-2$| B$/;
// Swap clubs between a country's two divisions at the end of the season
function applyPromotionRelegation(playerLeague, playerTable) {
  const moves = [];
  const moved = new Set();   // a club only moves one division per summer
  Object.entries(TIERS).forEach(([country, [top, low, n]]) => {
    const topClubs = CLUBS.filter(c => c.league === top && !moved.has(c.name));
    const lowClubs = CLUBS.filter(c => c.league === low && !moved.has(c.name));
    if (topClubs.length <= n || lowClubs.length <= n) return;
    // the player's own division uses the real table; the other is judged on strength and luck
    const order = league => league === playerLeague && playerTable
      ? playerTable.map(r => clubByName(r.name)).filter(c => c && !moved.has(c.name))
      : (league === top ? topClubs : lowClubs).slice().sort((a, b) => (b.str + rnd(-5, 5)) - (a.str + rnd(-5, 5)));
    const down = order(top).slice(-n);
    const up = order(low).filter(c => tierOf(top) > 1 || !RESERVE.test(c.name)).slice(0, n);
    down.forEach(c => { c.league = low; moved.add(c.name); });
    up.forEach(c => { c.league = top; moved.add(c.name); });
    moves.push({ country, up: up.map(c => c.name), down: down.map(c => c.name) });
  });
  return moves;
}

// ---------- international tournaments ----------
function simTournament(name, nation) {
  const worldwide = name === 'World Cup';
  const field = NATIONS.filter(x => x !== nation && (worldwide || x.confed === nation.confed))
    .sort((a, b) => b.str - a.str).slice(0, worldwide ? 47 : 23);
  const me = nation.str + (P.ovr - nation.str) * .15;
  const log = [];
  let games = 0;
  // group stage
  let pts = 0;
  shuffle(field).slice(0, 3).forEach(opp => {
    games++;
    const d = (me - opp.str) / 8;
    const gf = poisson(1.25 * Math.exp(d * .8) + .2), ga = poisson(1.25 * Math.exp(-d * .8));
    pts += gf > ga ? 3 : gf === ga ? 1 : 0;
    log.push(`${nation.name} ${gf}–${ga} ${opp.name}`);
  });
  if (pts < 4) return { games, log, exit: 'group stage', won: false, pts };
  const stages = worldwide ? ['round of 32', 'round of 16', 'quarter-final', 'semi-final', 'final']
    : ['round of 16', 'quarter-final', 'semi-final', 'final'];
  const seeded = field.slice().sort((a, b) => b.str - a.str);
  const used = new Set();
  for (let si = 0; si < stages.length; si++) {
    const stage = stages[si];
    games++;
    // the deeper you go, the better the opposition
    const depth = Math.max(2, Math.round(seeded.length / Math.pow(2, si + 1)));
    const opp = pick(seeded.slice(0, depth).filter(x => !used.has(x.name))) || pick(seeded.filter(x => !used.has(x.name))) || seeded[0];
    used.add(opp.name);
    const d = (me - opp.str) / 8;
    const gf = poisson(1.1 * Math.exp(d * .8) + .2), ga = poisson(1.1 * Math.exp(-d * .8));
    const through = gf > ga || (gf === ga && Math.random() < .5);
    log.push(`${stage}: ${nation.name} ${gf}–${ga} ${opp.name}${gf === ga ? ' (pens)' : ''}`);
    if (!through) return { games, log, exit: stage, won: false, pts };
    if (stage === 'final') return { games, log, exit: null, won: true, pts };
  }
  return { games, log, exit: 'final', won: false, pts };
}

// ---------- end-of-season awards ----------
const AWARD_POS = ['ST', 'ST', 'CF', 'LW', 'RW', 'CAM', 'CM', 'CM', 'CDM', 'CB', 'CB', 'LB', 'RB', 'GK'];

// A rival worth voting for: better clubs and better finishes produce better seasons
function fakeStar(club, rank = 6, teams = 20, who = {}) {
  const pos = who.pos || pick(AWARD_POS);
  const ovr = who.ovr || clamp(club.str + ri(1, 9), 55, 94);
  const apps = who.apps || ri(27, 36);
  const mins90 = apps * rnd(.82, .97);
  const teamPull = clamp(1.2 - rank / teams * .5, .75, 1.2), ref = leagueAvgOf(club.league);
  const goals = Math.max(0, Math.round(goalsPer90(ovr, pos, ref) * mins90 * teamPull * (who.form || 1) * rnd(.7, 1.2)));
  const assists = Math.max(0, Math.round(assistsPer90(ovr, pos, ref) * mins90 * teamPull * (who.form || 1) * rnd(.65, 1.25)));
  const rating = +clamp(6.45 + (ovr - club.str) / 16 + ((goals * 1.2 + assists * .75) / apps)
    + (POS[pos].cs ? .3 : 0) + rnd(-.2, .25), 6, 9.2).toFixed(2);
  const won = who.trophies || {
    league: rank === 1 && Math.random() < .9,
    ucl: club.str >= 80 && Math.random() < .07,
    uel: club.str >= 72 && club.str < 84 && Math.random() < .05,
    cup: Math.random() < .14,
    intl: Math.random() < .05,
  };
  return { name: who.name || `${pick(FIRST)} ${pick(LAST)}`, nat: who.nat || fakeNation(club), club: club.name, league: club.league, pos, ovr, apps, goals, assists, rating, trophies: won };
}

// Silverware is what separates a great season from a Ballon d'Or season
const TROPHY_WEIGHT = { league: 16, ucl: 26, uel: 10, cup: 5, world: 22, intl: 11 };
const trophyPoints = t => (t.league ? TROPHY_WEIGHT.league : 0) + (t.ucl ? TROPHY_WEIGHT.ucl : 0)
  + (t.uel ? TROPHY_WEIGHT.uel : 0) + (t.cup ? TROPHY_WEIGHT.cup : 0)
  + (t.world ? TROPHY_WEIGHT.world : 0) + (t.intl ? TROPHY_WEIGHT.intl : 0);

const awardScore = (c, rank, teams) =>
  c.goals * 1.0 + c.assists * .72 + (c.rating - 6.5) * 20 + clamp(1 - (rank - 1) / Math.max(teams - 1, 1), 0, 1) * 10
  + (POS[c.pos].cs ? 6 : 0) + trophyPoints(c.trophies || {});

// League MVP: your season against the best of the rest
function leagueMVP(leagueName, table, meEntry) {
  const teams = table.length;
  const rankOf = n => table.findIndex(r => r.name === n) + 1 || teams;
  const cut = Math.max(5, Math.ceil(teams / 2.5));
  const field = CLUBS.filter(c => c.league === leagueName && rankOf(c.name) <= cut)
    .flatMap(c => [fakeStar(c, rankOf(c.name), teams), fakeStar(c, rankOf(c.name), teams)]);
  const all = (meEntry ? [meEntry] : []).concat(field)
    .map(c => ({ ...c, score: awardScore(c, rankOf(c.club), teams) }))
    .sort((a, b) => b.score - a.score);
  return all;
}

// Ballon d'Or: the best 25 seasons on the planet
// The Ballon d'Or is decided in Europe — play elsewhere and you are not on the ballot
const inEurope = club => !!club && (LEAGUES[club.league] || {}).region === 'UEFA';
// The generation you are up against: a handful of superstars who are there every year, age and get replaced
const topEurope = n => CLUBS.filter(c => !isCollege(c) && inEurope(c)).sort((a, b) => b.str - a.str).slice(0, n);
const weighted = (list, w) => { let r = Math.random() * list.reduce((s, x) => s + w(x), 0); for (const x of list) { r -= w(x); if (r <= 0) return x; } return list[0]; };
function newRival(age) {
  const club = weighted(topEurope(10), c => Math.max(1, c.str - 76));
  return { name: `${pick(FIRST)} ${pick(LAST)}`, nat: pick(BIG_EXPORTERS), pos: pick(['ST', 'ST', 'LW', 'RW', 'CF', 'CAM', 'CAM', 'CM']), age, best: ri(90, 96), club: club.name };
}
const rivalOvr = r => Math.round(r.best - Math.max(0, 23 - r.age) * 1.6 - Math.max(0, r.age - 31) * 1.8);
function ageRivals() {
  if (!P.rivals) P.rivals = Array.from({ length: 11 }, () => newRival(ri(19, 32)));
  P.rivals.forEach((r, i) => {
    r.age++;
    if (r.age > 36 || rivalOvr(r) < 84) P.rivals[i] = newRival(ri(18, 21));
    else if (Math.random() < .12 || !inEurope(clubByName(r.club))) r.club = newRival(20).club;
  });
}
// Doing it in one of the big leagues counts for more than doing it in a small one
const leagueWeight = league => clamp(.4 + (leagueAvgOf(league) - 63) / 13 * .6, .4, 1);

function ballonDor(meEntry, meRank, meTeams, ctx = {}) {
  ageRivals();
  const past = P.seasons.filter(s => !s.youth).slice(-2);
  let repeat = 0;   // wins in a row coming into this season
  while (repeat < past.length && past[past.length - 1 - repeat].bdRank === 1) repeat++;
  const top = topEurope(12), mine = meEntry ? meEntry.trophies : {};
  // one set of winners for the whole continent, so silverware lines up from player to player
  const champion = {};
  [...new Set(topEurope(40).map(c => c.league))].forEach(l => {
    champion[l] = l === ctx.league ? ctx.champion : weighted(CLUBS.filter(c => c.league === l).sort((a, b) => b.str - a.str).slice(0, 4), c => Math.pow(1.35, c.str - 75)).name;
  });
  const others = list => list.filter(c => c.name !== ctx.club);
  const ucl = mine.ucl ? ctx.club : weighted(others(top), c => Math.pow(1.2, c.str - 78)).name;
  const uel = mine.uel ? ctx.club : pick(others(topEurope(32).slice(10))).name;
  const nation = mine.world || mine.intl ? P.nation.name : ctx.cupYear ? weighted(NATIONS.slice().sort((a, b) => b.str - a.str).slice(0, 10), n => Math.max(1, n.str - 76)).name : null;
  const silver = (club, nat) => ({ league: champion[club.league] === club.name, ucl: ucl === club.name, uel: uel === club.name, cup: Math.random() < .2,
    world: ctx.cupYear === 'World Cup' && nat === nation, intl: !!ctx.cupYear && ctx.cupYear !== 'World Cup' && nat === nation });
  const star = (club, who) => {
    const nat = who.nat || fakeNation(club), trophies = silver(club, nat), rank = trophies.league ? 1 : ri(2, 5);
    const s = fakeStar(club, rank, 20, { ...who, nat, trophies, apps: ri(38, 50) });
    s.rating = +clamp(s.rating + .25 + (trophies.league ? .1 : 0), 6, 9).toFixed(2);
    return { ...s, rank };
  };
  const field = P.rivals.map(r => star(clubByName(r.club), { name: r.name, nat: r.nat, pos: r.pos, ovr: rivalOvr(r), form: rnd(.82, 1.25) })).map(s => ({ ...s, rival: true }))
    .concat(top.concat(topEurope(34)).map(c => star(c, {})));
  return (meEntry ? [{ ...meEntry, you: true, rank: meRank }] : []).concat(field)
    .map(c => {
      const w = leagueWeight(c.league), t = c.trophies || {};
      const total = awardScore({ ...c, trophies: { ...t, league: false } }, c.rank, c.you ? meTeams : 20);
      return { ...c, score: total * w + (t.league ? TROPHY_WEIGHT.league * w : 0) + (1 - w) * trophyPoints({ ...t, league: false })
        // voters lean towards established superstars, and get tired of handing it to the same man
        + clamp(((c.you ? P.ovr : c.ovr) - 86) * 1.1, -9, 8) + (c.rival ? 3 : 0) - (c.you ? repeat * 6 : 0) + rnd(-5, 5) };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 25);
}

let ceremonyStep = 0, ceremonySeason = null;

function openCeremony(i) {
  ceremonySeason = i; ceremonyStep = 0;
  $('#awardModal').hidden = false;
  renderCeremony();
}

// best XI of the player's league, picked at the end of the season and stored
const TOS_LINE = p => p === 'GK' ? 'GK' : ['CB', 'LB', 'RB', 'LWB', 'RWB'].includes(p) ? 'DEF' : ['ST', 'CF', 'LW', 'RW'].includes(p) ? 'ATT' : 'MID';
function buildTOS(board, club) {
  const pool = board.slice(0, 40).map(p => ({ name: p.name, nat: p.you ? P.nation : p.nat, pos: p.pos, goals: p.goals, assists: p.assists, you: !!p.you, score: p.score }));
  const take = (line, n) => pool.filter(p => TOS_LINE(p.pos) === line).slice(0, n);
  const gk = take('GK', 1);
  if (!gk.length) { const k = fakeStar(club, 1, 20); gk.push({ name: k.name, nat: k.nat, pos: 'GK', goals: 0, assists: 0, you: false }); }
  const LINE_POS = { DEF: ['CB', 'CB', 'LB', 'RB'], MID: ['CDM', 'CM', 'CAM'], ATT: ['LW', 'ST', 'RW'] };
  const fill = (line, n) => {
    const got = take(line, n);
    while (got.length < n) {
      const k = fakeStar(club, 1, 20);
      got.push({ name: k.name, nat: k.nat, pos: LINE_POS[line][got.length % LINE_POS[line].length], goals: ri(0, line === 'ATT' ? 14 : 4), assists: ri(0, line === 'DEF' ? 5 : 9), you: false });
    }
    return got;
  };
  const xi = [{ line: 'GK', players: gk }, { line: 'DEF', players: fill('DEF', 4) },
    { line: 'MID', players: fill('MID', 3) }, { line: 'ATT', players: fill('ATT', 3) }];
  return { lines: xi, inXI: xi.some(l => l.players.some(p => p.you)) };
}
function teamOfSeason(s) { return s.tos || null; }

function ceremonySlides(s) {
  const champ = (s.table || [])[0];
  const slides = [];
  slides.push({
    tag: 'Champions', icon: champ && champ.name === s.club ? '🏆' : '🥇',
    title: champ ? `${champ.name}` : 'Season over',
    sub: champ ? `${(clubByName(s.club) || {}).league || ''} champions with ${champ.pts} points` : '',
    note: `You finished ${ord((s.table || []).findIndex(r => r.name === s.club) + 1)} with ${s.club}.`,
    gold: champ && champ.name === s.club,
  });
  if (s.boot && s.boot[0]) {
    const b = s.boot[0];
    slides.push({ tag: 'Golden Boot', icon: '👟', title: `${natFlag(b.you ? P.nation : b.nat)}${b.you ? esc(P.name) + ' — you!' : esc(b.name)}`,
      sub: `${b.goals} league goals for ${b.club}`, gold: b.you,
      list: s.boot.slice(0, 10).map((x, i2) => ({ n: i2 + 1, name: x.you ? P.name : x.name, nat: x.you ? P.nation : x.nat, sub: x.club, val: x.goals, you: x.you })) });
  }
  if (s.euroBoot && s.euroBoot[0]) {
    const b = s.euroBoot[0];
    slides.push({ tag: 'European Golden Boot', icon: '🌍', title: `${natFlag(b.you ? P.nation : b.nat)}${b.you ? esc(P.name) + ' — you!' : esc(b.name)}`,
      sub: `${b.goals} goals in Europe`, gold: b.you,
      list: s.euroBoot.slice(0, 10).map((x, i2) => ({ n: i2 + 1, name: x.you ? P.name : x.name, nat: x.you ? P.nation : x.nat, sub: x.club, val: x.goals, you: x.you })) });
  }
  if (s.mvp) {
    slides.push({ tag: 'League MVP', icon: '🏅', title: `${natFlag(s.mvp.you ? P.nation : s.mvp.nat)}${s.mvp.you ? esc(P.name) + ' — you!' : esc(s.mvp.name)}`,
      sub: `${s.mvp.club} · ${s.mvp.goals}G ${s.mvp.assists}A · ${(+s.mvp.rating).toFixed(2)} avg`, gold: s.mvp.you,
      list: (s.mvpBoard || []).slice(0, 10).map((x, i2) => ({ n: i2 + 1, name: x.you ? P.name : x.name, nat: x.you ? P.nation : x.nat, sub: `${x.club} · ${x.goals}G ${x.assists}A`, val: (+x.rating).toFixed(2), you: x.you })) });
  }
  if (s.intl) {
    slides.push({ tag: 'International', icon: s.intl.won ? '🌍' : '🎽', gold: s.intl.won,
      title: s.intl.won ? `${s.intl.nation} — world beaters` : `${s.intl.nation} at the ${s.intl.comp}`,
      sub: s.intl.won ? `You won the ${s.intl.comp}` : `Out in the ${s.intl.exit}`,
      note: `${s.caps} caps and ${s.ig} goals for your country this year.`,
      lines: s.intl.log });
  }
  const tos = teamOfSeason(s);
  if (tos) {
    slides.push({ tag: 'Team of the Season', icon: '⭐', gold: tos.inXI,
      title: tos.inXI ? 'You made the Team of the Season' : 'Team of the Season',
      sub: `${(clubByName(s.club) || {}).league || ''} best eleven`,
      xi: tos.lines });
  }
  if (s.bdBoard && s.bdBoard.length) {
    const w = s.bdBoard[0];
    slides.push({ tag: "Ballon d'Or", icon: '🥇', title: `${natFlag(w.you ? P.nation : w.nat)}${w.you ? esc(P.name) + ' — you!' : esc(w.name)}`,
      sub: `${w.club} · ${w.goals}G ${w.assists}A · ${(+w.rating).toFixed(2)} avg`, gold: w.you,
      note: s.bdRank ? `You finished ${ord(s.bdRank)} of 25.` : 'You missed the shortlist this year.',
      list: s.bdBoard.slice(0, 25).map((x, i2) => ({ n: i2 + 1, name: x.you ? P.name : x.name, nat: x.you ? P.nation : x.nat, sub: `${x.club} · ${x.goals}G ${x.assists}A`, val: (+x.rating).toFixed(2), you: x.you })) });
  }
  slides.push({ tag: 'Your season', icon: '📋', title: `${natFlag(P.nation)}${esc(P.name)}`,
    sub: `${s.club} · age ${s.age} · ${s.label}`,
    review: [
      ['Apps', s.apps], ['Minutes', (s.mins || 0).toLocaleString()], ['Goals', s.goals], ['Assists', s.assists],
      ['Avg rating', s.avg || '—'], ['MOTM', s.motm || 0], ['Hat-tricks', s.hat || 0],
      ['Cards', `${s.yel || 0}🟨 ${s.red || 0}🟥`],
      ['Value', money(s.value || s.valueStart || 0)], ['Value change', `${(s.value || 0) >= (s.valueStart || 0) ? '+' : ''}${money(Math.abs((s.value || 0) - (s.valueStart || 0)))}`],
      ['Overall', `${s.ovr}${s.change ? ` (${s.change > 0 ? '+' : ''}${s.change})` : ''}`], ['Trophies', (s.honours || []).length],
    ] });
  return slides;
}

const CEREMONY_ART = {
  Champions: s => trophyFor((clubByName(s.club) || {}).league),
  'Golden Boot': () => trophyFor('Golden Boot'), 'European Golden Boot': () => trophyFor('European Golden Boot'),
  'League MVP': () => trophyFor('MVP'), International: s => s.intl.won ? trophyFor(s.intl.comp) : trophyArt('globe', 'bronze'),
  'Team of the Season': () => trophyArt('star'), "Ballon d'Or": () => trophyFor("Ballon d'Or"),
  'Your season': s => jersey(clubByName(s.club), P.name, SHIRT_NO[P.pos]),
};
function renderCeremony() {
  const s = P.seasons[ceremonySeason]; if (!s) return;
  const slides = ceremonySlides(s);
  const i = clamp(ceremonyStep, 0, slides.length - 1);
  const sl = slides[i];
  const top3 = (sl.list || []).slice(0, 3);
  const rest = (sl.list || []).slice(3);
  const podium = top3.length === 3 ? `<div class="podium">
    ${[1, 0, 2].map(k => {
      const r = top3[k];
      return `<div class="pod p${k + 1} ${r.you ? 'me' : ''}">
        <div class="pod-name">${natFlag(r.nat)}${esc(r.name.split(' ').slice(-1)[0])}</div>
        <div class="pod-val">${r.val}</div>
        <div class="pod-bar"><span>${r.n}</span></div>
      </div>`;
    }).join('')}
  </div>` : '';
  $('#awardBody').innerHTML = `
    <div class="cer ${sl.gold ? 'gold' : ''}">
      ${sl.gold ? `<div class="confetti">${Array.from({ length: 18 }, (_, k) =>
        `<i style="left:${(k * 5.5 + 2).toFixed(0)}%;animation-delay:${(k % 6) * .18}s;background:${['#ffd34d', '#f0a848', '#4caf7d', '#2f6fe4', '#e05252', '#ffffff'][k % 6]}"></i>`).join('')}</div>` : ''}
      <div class="cer-dots">${slides.map((x, k) => `<i class="${k === i ? 'on' : ''}" data-go="${k}"></i>`).join('')}</div>
      <div class="cer-tag">${s.label} · ${sl.tag}</div>
      <div class="cer-stage">
        <div class="cer-icon">${CEREMONY_ART[sl.tag] ? CEREMONY_ART[sl.tag](s) : sl.icon}</div>
        <h2 class="cer-title">${sl.title}</h2>
        ${sl.sub ? `<p class="cer-sub">${sl.sub}</p>` : ''}
        ${sl.note ? `<p class="cer-note">${sl.note}</p>` : ''}
      </div>
      ${podium}
      ${sl.xi ? `<div class="ts-xi">${sl.xi.map(l => `<div class="ts-line">${l.players.map(p => `<div class="ts-p ${p.you ? 'me' : ''}">${natFlag(p.you ? P.nation : p.nat)}${esc(p.you ? P.name.split(' ').slice(-1)[0] : p.name.split(' ').slice(-1)[0])}<small>${p.pos} · ${p.goals}G ${p.assists}A</small></div>`).join('')}</div>`).join('')}</div>` : ''}
      ${sl.review ? `<div class="rv-grid">${sl.review.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>` : ''}
      ${sl.lines ? `<ul class="events cer-lines">${sl.lines.map(l => `<li>${l}</li>`).join('')}</ul>` : ''}
      ${rest.length ? `<div class="cer-list">${rest.map(r => `<div class="${r.you ? 'me' : ''}"><span>${r.n}</span><b>${natFlag(r.nat)}${esc(r.name)}</b><small>${esc(r.sub)}</small><u>${r.val}</u></div>`).join('')}</div>` : ''}
      <div class="actions">
        ${i > 0 ? '<button id="cerPrev" class="ghost">Back</button>' : ''}
        <button id="cerNext" class="primary">${i < slides.length - 1 ? 'Next award' : 'Close ceremony'}</button>
      </div>
    </div>`;
  $('#awardBody').querySelectorAll('.cer-dots i').forEach(d => d.onclick = () => { ceremonyStep = +d.dataset.go; renderCeremony(); });
  const nx = $('#cerNext'); if (nx) nx.onclick = () => { if (i < slides.length - 1) { ceremonyStep = i + 1; renderCeremony(); } else closeAwards(); };
  const pv = $('#cerPrev'); if (pv) pv.onclick = () => { ceremonyStep = i - 1; renderCeremony(); };
}

function openAwards(i) {
  const s = P.seasons[i]; if (!s) return;
  const row = (e, n) => `<div class="aw-row ${e.you ? 'me' : ''}"><span class="aw-n">${n}</span>
    <span class="aw-who"><b>${esc(e.name)}</b><small>${e.club} · ${e.pos}</small></span>
    <span class="aw-s">${e.apps}</span><span class="aw-s">${e.goals}</span><span class="aw-s">${e.assists}</span>
    <span class="aw-r ${e.rating >= 7 ? 'hi' : e.rating >= 6 ? 'mid' : 'lo'}">${(+e.rating).toFixed(2)}</span></div>`;
  $('#awardBody').innerHTML = `<h3 class="aw-h">${s.label} · ${s.club}</h3>
    ${s.mvp ? `<div class="aw-mvp">🏅 <b>${s.mvp.league || ''} MVP</b> — ${esc(s.mvp.name)} (${s.mvp.club}), ${s.mvp.goals}G ${s.mvp.assists}A, ${(+s.mvp.rating).toFixed(2)} avg${s.mvp.you ? ' — that\'s you!' : ''}</div>` : ''}
    ${s.mvpBoard ? `<h4>League MVP voting</h4><div class="aw-head"><span class="aw-n">#</span><span class="aw-who">Player</span><span class="aw-s">Ap</span><span class="aw-s">⚽</span><span class="aw-s">👟</span><span class="aw-r">Avg</span></div>
      ${s.mvpBoard.map((e, i2) => row(e, i2 + 1)).join('')}` : ''}
    ${s.bdBoard ? `<h4>Ballon d'Or top 25${s.bdRank ? ` · you finished ${ord(s.bdRank)}` : ''}</h4>
      <div class="aw-head"><span class="aw-n">#</span><span class="aw-who">Player</span><span class="aw-s">Ap</span><span class="aw-s">⚽</span><span class="aw-s">👟</span><span class="aw-r">Avg</span></div>
      ${s.bdBoard.map((e, i2) => row(e, i2 + 1)).join('')}` : '<p class="muted">No Ballon d\'Or shortlist for this season.</p>'}`;
  $('#awardModal').hidden = false;
}
function closeAwards() { const m = $('#awardModal'); if (m) m.hidden = true; }

// ---------- club menu: squad, transfer and loan requests ----------
function openClub() { $('#clubModal').hidden = false; renderClub(); }
function closeClub() { const m = $('#clubModal'); if (m) m.hidden = true; }

function canRequest() { return !P.cur && P.stage === 'senior' && !isCollege(P.club) && !P.retired && !P.mustMove; }

function renderClub() {
  const box = $('#clubBody'); if (!box) return;
  const list = squad(), youth = P.stage === 'academy';
  const rank = list.findIndex(p => p.you) + 1;
  const avg = Math.round(list.slice(0, 11).reduce((s, p) => s + p.ovr, 0) / 11);
  const order = Object.keys(POS);
  const byPos = order.map(pos => [pos, list.filter(p => p.pos === pos)]).filter(([, v]) => v.length);
  let req = '';
  if (canRequest()) {
    const loanOk = P.age <= 23 || (P.seasons.at(-1) || {}).mins < 1400;
    req = `<div class="req">
      <h4>Speak to the club</h4>
      ${P.reqMsg ? `<p class="req-msg">${P.reqMsg}</p>` : '<p class="muted">Ask to move on, or to go out on loan for more game time.</p>'}
      <div class="actions">
        <button id="reqTransfer" class="primary" ${P.reqDone ? 'disabled' : ''}>Request a transfer</button>
        <button id="reqLoan" class="ghost" ${P.reqDone || !loanOk ? 'disabled' : ''}>Request a loan</button>
      </div>
      ${!loanOk ? '<p class="muted small">Loans are for younger players or anyone short of minutes.</p>' : ''}
      ${P.loan ? `<p class="muted small">On loan from ${P.loan.parent.name} — you return at the end of the season.</p>` : ''}
    </div>`;
  } else if (P.loan) {
    req = `<p class="muted">On loan from ${P.loan.parent.name}.</p>`;
  }
  box.innerHTML = `<p class="muted"><span class="club-cell">${badge(P.club)}${P.club.name}${youth ? ' Academy' : ''}</span> · ${youth ? 'Academy squad' : P.club.league}
    · first XI rated ${avg} · you are the ${ord(rank)} best rated player here</p>
    ${P.manager ? `<p class="muted">Manager: <b>${esc(P.manager.name)}</b> — ${P.manager.note}${P.captain ? ' · you are captain' : ''}</p>` : ''}
    ${P.traitPts > 0 && !P.cur ? `<div class="req" id="traitPick"><h4>Pick a playing trait</h4>
      <div class="nego-row">${Object.entries(TRAITS).filter(([k]) => !hasTrait(k)).map(([k, v]) => `<button class="small-btn" data-k="${k}"><b>${v.label}</b> — ${v.note}</button>`).join('')}</div></div>` : ''}
    ${(P.traits || []).length ? `<p class="muted small">Traits: ${(P.traits || []).map(k => `<b>${TRAITS[k].label}</b>`).join(', ')}</p>` : ''}
    ${canRequest() && (POS_SWITCH[P.pos] || []).length ? `<div class="req" id="posSwitch"><h4>Change position</h4>
      <p class="muted small">You keep your attributes, but expect a dip for a season or two while you learn the role.</p>
      <div class="nego-row">${POS_SWITCH[P.pos].map(p => `<button class="small-btn" data-p="${p}">${p} — ${POS[p].label}</button>`).join('')}</div></div>` : ''}
    ${P.posAdapt ? `<p class="muted small">🔄 Still adapting to ${POS[P.pos].label}${P.posFrom ? ` after moving from ${P.posFrom}` : ''}.</p>` : ''}
    ${byPos.map(([pos, v]) => `<div class="sq-group"><h4>${POS[pos].label}</h4>
      ${v.map(p => `<div class="sq-row ${p.you ? 'me' : ''}"><span class="sq-pos">${p.pos}</span><span class="sq-name">${esc(p.name)}${p.you ? ' (you)' : ''}</span><span class="muted">${p.age}</span><b>${p.ovr}</b></div>`).join('')}
    </div>`).join('')}
    ${req}`;
  const tr = $('#traitPick'); if (tr) tr.querySelectorAll('button').forEach(b => b.onclick = () => pickTrait(b.dataset.k));
  const sp = $('#posSwitch'); if (sp) sp.querySelectorAll('button').forEach(b => b.onclick = () => switchPos(b.dataset.p));
  const t = $('#reqTransfer'); if (t) t.onclick = requestTransfer;
  const l = $('#reqLoan'); if (l) l.onclick = requestLoan;
}

function requestTransfer() {
  const last = P.seasons.at(-1) || { avg: 6.8 };
  // a release clause means the club cannot stand in your way
  const chance = P.clause ? 1 : clamp(.3 + (P.ovr - P.club.str) * .05 + (last.avg - 6.9) * .35, .08, .92);
  P.reqDone = true;
  if (Math.random() < chance) {
    let pool = CLUBS.filter(c => c !== P.club && !isCollege(c) && c.str >= P.ovr - 5 && c.str <= P.ovr + 7);
    if (pool.length < 3) pool = pool.concat(CLUBS.filter(c => c !== P.club && !isCollege(c) && Math.abs(c.str - P.ovr) <= 12));
    const offers = shuffle([...new Set(pool)]).slice(0, 3).map(club => withTerms({ club, fee: value() * rnd(.9, 1.4) }));
    P.offers = offers.concat(P.offers.filter(o => o.college));
    P.reqMsg = `✅ ${P.club.name} agreed to let you go. ${offers.length} clubs have come in — pick one on your season screen, or stay put.`;
  } else {
    P.reqMsg = `❌ ${P.club.name} turned down your transfer request. You're staying for now.`;
  }
  render(); renderClub();
}

function requestLoan() {
  P.reqDone = true;
  // clubs are far happier to send a teenager out for experience than a senior squad member
  const young = P.age <= 19 ? .2 : P.age <= 21 ? .14 : P.age <= 23 ? .07 : P.age >= 29 ? -.12 : 0;
  const chance = clamp(.75 - (P.ovr - P.club.str) * .04 + young, .2, .96);
  if (Math.random() < chance) {
    const region = LEAGUES[P.club.league].region || 'UEFA';
    const country = LEAGUE_COUNTRY[P.club.league];
    const base = CLUBS.filter(c => c !== P.club && !isCollege(c) && c.str >= P.ovr - 10 && c.str <= P.ovr + 2);
    // Loans stay close to home: same country first, then the same continent
    let pool = base.filter(c => LEAGUE_COUNTRY[c.league] === country);
    if (pool.length < 3) pool = pool.concat(shuffle(base.filter(c => !pool.includes(c) && (LEAGUES[c.league].region || 'UEFA') === region)));
    if (pool.length < 3) pool = pool.concat(shuffle(base.filter(c => !pool.includes(c))));
    if (!pool.length) pool = CLUBS.filter(c => !isCollege(c) && c.str < P.club.str);
    P.offers = shuffle(pool).slice(0, 3).map(club => ({ club, fee: 0, loan: true, years: 1, wage: wageAt(club) }));
    P.reqMsg = `✅ ${P.club.name} agreed to a loan. ${P.offers.length} clubs want you for the season — pick one on your season screen.`;
  } else {
    P.reqMsg = `❌ ${P.club.name} want to keep you in the squad this season.`;
  }
  render(); renderClub();
}

// ---------- rendering ----------

function renderProfile() {
  const el = $('#playerCard'); if (!el) return;
  if (!P.attrs) { P.attrs = initAttrs(P.ovr, P.pos); }
  const c = P.club, pos = POS[P.pos], t = P.totals;
  const live = P.cur;
  const sApps = live ? live.apps : 0, sGoals = live ? live.goals : 0, sAs = live ? live.assists : 0, sMins = live ? live.mins : 0;
  const chip = (k, v) => `<div class="pb-stat"><span>${k}</span><b>${v}</b></div>`;
  const rec = suggestedAttrs(P.seasons[P.seasons.length - 1]);
  const where = P.retired ? 'Retired' : !c ? 'Unsigned'
    : `<span class="club-cell">${badge(c)}${c.name}${P.stage === 'academy' ? ' Academy' : isCollege(c) ? ` · college yr ${P.collegeYears + 1}/4` : ''}</span>`
      + (P.stage === 'academy' || isCollege(c) ? '' : ` · ${c.league}`);
  el.innerHTML = `
    <div class="pb-id">
      <div class="ovr-card" style="${kitVars(c)}"><b>${P.ovr}</b><span>${P.pos}</span></div>
      ${jersey(c, P.name, SHIRT_NO[P.pos])}
      <div class="pb-who">
        <h2>${esc(P.name)}</h2>
        <div class="meta"><span class="flag">${P.nation.flag}</span>${P.nation.name} · Age ${P.age} · ${where}</div>
      </div>
    </div>
    <div class="pb-attrs">${ATTRS.map(([k]) =>
      `<div class="at ${rec.includes(k) ? 'rec' : ''}"><b class="${P.attrs[k] >= 80 ? 'v-hi' : P.attrs[k] >= 65 ? 'v-mid' : 'v-lo'}">${P.attrs[k]}</b><span>${attrName(k)}</span></div>`).join('')}</div>
    <div class="pb-stats">
      ${chip('Value', P.retired ? '—' : isCollege(c) || P.stage === 'academy' ? 'Amateur' : cash(value() * 1e6))}
      ${chip('Wage', P.retired ? '—' : wage() ? `€${wage().toLocaleString()}/wk` : 'Unpaid')}
      ${P.clause && !P.retired && P.stage !== 'academy' ? chip('Clause', cash(P.clause)) : ''}
      ${chip('Manager', P.retired || P.stage === 'academy' || !c ? '—' : `${trustLabel(P.trust == null ? 55 : P.trust)}`)}
      ${P.captain && !P.retired ? chip('Role', 'Captain') : ''}
      ${(P.traits || []).length ? chip('Traits', (P.traits || []).map(k => TRAITS[k].label).join(', ')) : ''}
      ${chip('Contract', P.retired || !c || P.stage === 'academy' ? '—' : P.loan ? 'On loan' : P.contract > 0 ? `Until ${dealEnds()} (${P.contract} yr${P.contract === 1 ? '' : 's'})` : 'Expired')}
      ${chip('Earned', cash(t.earned))}
      ${chip('Apps', t.apps + sApps)}
      ${chip('Minutes', (t.mins + sMins).toLocaleString())}
      ${chip('Goals', t.goals + sGoals)}
      ${chip('Assists', t.assists + sAs)}
      ${pos.cs ? chip('Clean sheets', t.cs + (live ? live.cs : 0)) : ''}
      ${chip('MOTM', t.motm + (live ? live.motm : 0))}
      ${chip('Caps', `${t.caps} (${t.intlGoals})`)}
    </div>`;
}

function render() {
  renderProfile();
  renderPanel();
  renderTable();
  renderEurope();
  renderBoot();
  renderStats();
  renderTrophies();
  renderHistory();
  if (P.retired) renderEnding();
  followPanel();
}

function renderPanel() {
  // the big-money offers are quoted against what you earn right now, so they move if training raises your wage
  if (!P.cur) P.offers.forEach(o => { if (o.payday && !o.negotiated) o.wage = Math.round(wage() * o.payday / 100) * 100; });
  const p = $('#seasonPanel'), pos = POS[P.pos];
  if (P.retired) { p.innerHTML = '<h3>Career over</h3><p class="muted">Thanks for playing.</p>'; return; }
  if (P.stage === 'academy-pick') { renderAcademyPick(p); return; }
  if (P.cur) { renderMatchday(p); return; }
  const last = P.seasons[P.seasons.length - 1];
  let html = '';
  if (last) {
    const ch = last.change > 0 ? `<b class="up">+${last.change}</b>` : last.change < 0 ? `<b class="down">${last.change}</b>` : '<b>0</b>';
    html += `<h3>${last.label} · ${last.club}${last.youth ? ' Academy' : ''} <span class="muted">(${last.role})</span></h3>
      <div class="tiles">
        <div class="tile"><b>${last.apps}</b><span>Apps (${last.starts} st)</span></div>
        <div class="tile"><b>${last.mins}</b><span>Minutes</span></div>
        <div class="tile"><b>${last.goals}</b><span>Goals</span></div>
        <div class="tile"><b>${last.assists}</b><span>Assists</span></div>
        ${pos.cs ? `<div class="tile"><b>${last.cs}</b><span>Clean sheets</span></div>` : ''}
        <div class="tile"><b>${last.avg}</b><span>Avg rating</span></div>
        <div class="tile">${ch}<span>OVR change</span></div>
      </div>
      <ul class="events">${last.events.map(e => `<li>${e}</li>`).join('')}</ul>`;
  } else {
    html += `<h3>Welcome to ${P.club.name}</h3>
      <p class="muted">You're a ${P.age}-year-old ${pos.label.toLowerCase()} from ${P.nation.name} and you've just joined the ${P.club.name} academy. Earn your first pro contract, then decide each season where your career goes next.</p>`;
  }

  if ((P.xp > 0 || Object.values(P.xpSpent || {}).some(v => v)) && P.attrs) {
    const rec = suggestedAttrs(last);
    const spent = P.xpSpent || {};
    const used = Object.values(spent).reduce((x, y) => x + y, 0);
    html += `<div class="train"><h4>🧠 Training · <b class="xp">${P.xp}</b> point${P.xp === 1 ? '' : 's'} left</h4>
      <p class="muted">Spread them however you like — one attribute or all six.${rec.length ? ` Last season points to <b>${rec.map(k => attrName(k)).join('</b>, <b>')}</b>.` : ''}</p>
      <div class="train-grid">${ATTRS.map(([k, label0]) => { const label = attrName(k);
        const maxed = P.attrs[k] >= attrCap();
        return `<div class="tr ${rec.includes(k) ? 'rec' : ''} ${spent[k] ? 'on' : ''}">
          <div class="tr-top"><span>${label}</span><b>${P.attrs[k]}${spent[k] ? ` <u>+${spent[k]}</u>` : ''}</b></div>
          <div class="tr-btns">
            <button class="xb" data-at="${k}" data-n="-1" ${spent[k] ? '' : 'disabled'}>−</button>
            <button class="xb" data-at="${k}" data-n="1" ${maxed || !P.xp ? 'disabled' : ''}>+1</button>
            <button class="xb" data-at="${k}" data-n="5" ${maxed || !P.xp ? 'disabled' : ''}>+5</button>
            <button class="xb" data-at="${k}" data-n="99" ${maxed || !P.xp ? 'disabled' : ''}>Max</button>
          </div>
          ${maxed ? '<small class="muted">At your ceiling</small>' : ''}
        </div>`;
      }).join('')}</div>
      ${used ? `<div class="actions"><button id="resetXp" class="ghost">Undo all (${used})</button></div>` : ''}
    </div>`;
  }

  if (last && (last.mvp && last.mvp.you || last.bdRank)) {
    const won = last.mvp && last.mvp.you, bd = last.bdRank;
    const gold = won || bd === 1;
    html += `<div class="award-pop ${gold ? 'gold' : 'silver'}">
      <div class="shine"></div>
      <div class="trophy">${bd === 1 ? trophyFor("Ballon d'Or") : won ? trophyFor('MVP') : trophyArt('ball', 'silver')}</div>
      <div class="award-txt">
        <h3>${bd === 1 ? "Ballon d'Or winner!" : won ? `${last.club ? LEAGUE_COUNTRY[(clubByName(last.club) || {}).league] || '' : ''} League MVP` : `${ord(bd)} in the Ballon d'Or`}</h3>
        <p>${last.label} · ${last.goals} goals, ${last.assists} assists, ${last.avg} average rating${won && bd ? ` · ${ord(bd)} in the Ballon d'Or` : ''}</p>
      </div>
      <button id="awardBtn" class="primary">🎬 Open the awards ceremony</button>
    </div>`;
  } else if (last && (last.bdBoard || last.mvpBoard)) {
    html += `<div class="actions"><button id="awardBtn" class="ghost">🎬 ${last.label} awards ceremony</button></div>`;
  }

  if (P.nego && P.offers[P.nego.i]) {
    const o = P.offers[P.nego.i], N = P.nego, lev = Math.round(leverage(o) * 100);
    html += `<div class="train nego"><h4>🤝 Talks with ${o.club.name}</h4>
      <p class="muted">On the table: <b>€${o.wage.toLocaleString()}/wk</b> over ${o.years} years. Your standing in these talks: <b>${lev}%</b>.</p>
      ${!N.done ? `<div class="train-grid">${ASKS.map(a => `
        <button class="tr ${N.want[a.k] ? 'on' : ''}" data-ask="${a.k}">
          <div class="tr-top"><span>${a.label}</span><b>${N.want[a.k] ? '✓' : '+'}</b></div>
          <small class="muted">${a.detail}</small></button>`).join('')}</div>
        <div class="actions"><button id="negoGo" class="primary">Put your demands to them</button>
        <button id="negoX" class="ghost">Never mind</button></div>`
      : `<ul class="events">${(N.replies || []).map(r => `<li>${r.ok ? '✅' : '❌'} ${r.label} — ${r.ok ? 'agreed' : 'refused'}</li>`).join('') || '<li>You asked for nothing extra.</li>'}</ul>
        ${N.pulled ? `<p class="req-msg">😠 ${o.club.name} walked away from the table.</p>`
          : `<p class="req-msg">Final terms: <b>€${o.wage.toLocaleString()}/wk</b> · ${o.years} years${o.clause ? ` · release clause ${cash(o.clause)}` : ''}${o.roleProm ? ' · starting role promised' : ''}</p>`}
        <div class="actions">${N.pulled ? '' : `<button id="negoSign" class="primary">Sign for ${o.club.name}</button>`}
        <button id="negoX" class="ghost">${N.pulled ? 'Back to the offers' : 'Think about it'}</button></div>`}
    </div>`;
  }

  html += `<div class="next"><h4>${seasonLabel(P.year)} season · Age ${P.age}</h4>`;
  if (P.stage === 'senior' && !isCollege(P.club) && !P.expiring && !P.released && !P.mustMove && !P.forcedRetire && P.contract > 0) html += `<p class="muted">Your contract: <b>€${wage().toLocaleString()}/wk</b> until summer ${dealEnds()}. It stays the same until you sign a new one.</p>`;
  if (P.expiring && !P.released) html += '<p class="muted">⏳ Your contract has run out — renew with your club or sign elsewhere.</p>';
  if (P.stage === 'academy') {
    if (P.offers.length) {
      html += `<p class="muted">Bigger academies want to sign you:</p><div class="offers">${P.offers.map((o, i) => `
        <button class="offer" data-i="${i}"><strong class="club-cell">${badge(o.club)}${o.club.name}</strong>
        <span><span class="flag">${flagFor(LEAGUE_COUNTRY[o.club.league])}</span>${o.club.league} · Team rating ${o.club.str}</span>
        <span class="terms">Academy scholarship</span><em>Switch academy</em></button>`).join('')}</div>`;
    }
    html += `<p class="muted">You're in the ${P.club.name} academy. Impress and you could be promoted to the first team before you turn 18.</p>
      <div class="actions"><button id="simBtn" class="primary">Play season at ${P.club.name} Academy</button>
        <button id="clubBtn" class="ghost">Squad &amp; club</button></div>`;
  } else if (P.forcedRetire) {
    html += `<p class="muted">Your body is telling you it's time. No clubs are calling anymore.</p>
      <div class="actions"><button id="retireBtn" class="primary">Retire</button></div>`;
  } else {
    if (P.mustMove) {
      html += `<p class="muted">Your college eligibility is over — pick your first professional club:</p>`;
    } else if (P.released) {
      html += `<p class="muted">You're without a club. Pick one of these to get your career back on track:</p>`;
    }
    if (P.offers.length) {
      const kind = P.offers.some(o => o.loan) ? 'Loan clubs interested in you:' : 'Offers on the table — sign for one, or stay where you are:';
      html += `<p class="muted">${P.mustMove || P.released ? '' : kind}</p><div class="offers">${P.offers.map((o, i) => `
        <button class="offer" data-i="${i}" style="${kitVars(o.club)}"><strong class="club-cell">${badge(o.club)}${o.club.name}${o.renewal ? ` <u class="tag">${o.early ? 'new deal' : 'renewal'}</u>` : ''}</strong>${o.college ? '' : jersey(o.club, P.name, SHIRT_NO[P.pos])}${o.payday ? `<u class="payday">${o.payday.toFixed(1)}x your current wage</u>` : ''}
        <span><span class="flag">${flagFor(LEAGUE_COUNTRY[o.club.league])}</span>${o.club.league} · Team rating ${o.club.str}</span>
        <span class="terms">${o.academy ? 'Academy scholarship' : o.loan ? 'Season-long loan · wage covered' : o.college
            ? 'Scholarship · amateur, no wage'
            : `<b>€${o.wage.toLocaleString()}/wk</b> fixed for ${o.years} years, until ${P.year + o.years}${o.fee ? ` · fee ${money(o.fee)}` : ' · free transfer'}`}</span>
        ${o.project ? `<span class="terms muted">${o.project}</span>` : ''}
        ${o.bonus && !o.loan && !o.college && !o.academy ? `<span class="terms">Signing bonus ${cash(o.bonus)}</span>` : ''}
        ${o.fee && recordFee(o.club, o.fee) ? '<span class="terms">Club record fee</span>' : ''}
        ${o.blocked ? `<span class="terms warn">${esc(P.club.name)} rejected the bid — ask for a transfer to force it through</span>` : ''}
        ${o.clause ? `<span class="terms">Release clause ${cash(o.clause)}</span>` : ''}
        ${o.roleProm ? '<span class="terms">Guaranteed starting role</span>' : ''}
        <em>${o.renewal ? 'Sign new contract' : o.academy ? 'Join academy' : o.loan ? 'Join on loan' : o.college ? 'Commit & play season' : 'Sign & play season'}</em></button>`).join('')}</div>
        ${P.offers.some(o => !o.college && !o.academy && !o.loan) ? `<div class="nego-row">${P.offers.map((o, i) =>
          !o.college && !o.academy && !o.loan ? `<button class="ghost small-btn" data-neg="${i}">Negotiate with ${o.club.name}</button>` : '').join('')}</div>` : ''}`;
    } else if (last) {
      html += '<p class="muted">No transfer offers this summer.</p>';
    }
    html += `<div class="actions">${P.mustMove ? '' : `${P.expiring ? '' : `<button id="simBtn" class="primary">${last ? `Stay at ${P.club.name}${isCollege(P.club) ? ` (yr ${P.collegeYears + 1}/4)` : ''}${P.loan ? ' (on loan)' : ''} & play season` : 'Kick off first season'}</button>`}`}
      <button id="clubBtn" class="ghost">Squad &amp; club</button>
      ${P.age >= 30 ? '<button id="retireBtn" class="ghost">Retire</button>' : ''}</div>`;
  }
  html += '</div>';
  p.innerHTML = html;

  const sim = $('#simBtn'); if (sim) { if (P.released || P.mustMove) sim.remove(); else sim.onclick = simSeason; }
  p.querySelectorAll('.xb').forEach(b => b.onclick = () => {
    const n = +b.dataset.n;
    n < 0 ? refundXP(b.dataset.at, 1) : spendXP(b.dataset.at, n);
  });
  const rx = $('#resetXp'); if (rx) rx.onclick = () => { Object.keys(P.xpSpent || {}).forEach(k => refundXP(k, 99)); };
  const ab = $('#awardBtn'); if (ab) ab.onclick = () => openCeremony(P.seasons.length - 1);
  const cb = $('#clubBtn'); if (cb) cb.onclick = openClub;
  const ret = $('#retireBtn'); if (ret) ret.onclick = retire;
  p.querySelectorAll('.offer').forEach(b => b.onclick = () => takeOffer(+b.dataset.i));
  p.querySelectorAll('[data-neg]').forEach(b => b.onclick = () => openNegotiation(+b.dataset.neg));
  p.querySelectorAll('[data-ask]').forEach(b => b.onclick = () => toggleAsk(b.dataset.ask));
  const ng = $('#negoGo'); if (ng) ng.onclick = submitDemands;
  const nx = $('#negoX'); if (nx) nx.onclick = cancelNego;
  const ns = $('#negoSign'); if (ns) ns.onclick = () => takeOffer(P.nego.i);
}

function renderTrophies() {
  const entries = Object.entries(P.trophies).sort((a, b) => b[1] - a[1]);
  $('#trophies').innerHTML = entries.length
    ? cabinet(entries)
    : '<p class="muted">No trophies yet.</p>';
}

let openSeason = null;

function renderHistory() {
  const cs = POS[P.pos].cs;
  const rowClass = r => r >= 7 ? 'hi' : r >= 6 ? 'mid' : 'lo';
  const rows = P.seasons.map((s, i) => i).reverse().map(i => {
    const s = P.seasons[i], open = openSeason === i;
    const season = `${s.label.split('/')[0]}/${+s.label.split('/')[0] + 1}`;
    return `<div class="sr ${open ? 'open' : ''}">
      <button class="sr-main" data-s="${i}">
        <span class="sr-badge">${badge(clubByName(s.club))}</span>
        <span class="sr-club"><b>${s.club}${s.youth ? ' U18' : ''}</b><small>${season}${isColl(s) ? ' · college' : ''}</small></span>
        <span class="sr-caret">${open ? '▴' : '▾'}</span>
        <span class="sr-n">${s.apps}</span>
        <span class="sr-n">${s.goals}</span>
        <span class="sr-n">${s.assists}</span>
        <span class="sr-rate ${rowClass(s.avg)}">${s.avg ? s.avg.toFixed(2) : '—'}</span>
      </button>
      ${open ? `<div class="sr-more">
        <div class="sr-grid">
          <div><span>Minutes</span><b>${(s.mins || 0).toLocaleString()}</b></div>
          <div><span>Starts</span><b>${s.starts || 0}</b></div>
          <div><span>MOTM</span><b>${s.motm || 0}</b></div>
          ${cs ? `<div><span>Clean sheets</span><b>${s.cs || 0}</b></div>` : ''}
          <div><span>Overall</span><b>${s.ovr}${s.change ? ` <u class="${s.change > 0 ? 'up' : 'down'}">${s.change > 0 ? '+' : ''}${s.change}</u>` : ''}</b></div>
          <div><span>Age</span><b>${s.age}</b></div>
          <div><span>Caps</span><b>${s.caps || 0}</b></div>
          <div><span>Cards</span><b>${s.yel || 0}🟨 ${s.red || 0}🟥</b></div>
          <div class="wide"><span>Value at kick-off</span><b>${s.valueStart ? cash(s.valueStart * 1e6) : 'Amateur season'}</b></div>
        </div>
        ${s.honours.length ? `<div class="sr-hon">🏆 ${s.honours.join(' · ')}</div>` : ''}
        ${s.mvp ? `<div class="sr-hon">🏅 MVP: ${s.mvp.you ? 'you' : `${esc(s.mvp.name)} (${s.mvp.club})`}${s.bdRank ? ` · Ballon d'Or ${ord(s.bdRank)}` : ''}</div>` : ''}
        <div class="sr-btns">
          ${s.table ? `<button class="ghost sr-tbl" data-t="${i}">League table</button>` : ''}
          ${s.bdBoard || s.mvpBoard ? `<button class="ghost sr-aw" data-a="${i}">Awards</button>` : ''}
          ${s.table ? `<button class="ghost sr-cer" data-c="${i}">Ceremony</button>` : ''}
        </div>
      </div>` : ''}
    </div>`;
  }).join('');
  $('#history').innerHTML = `<div class="sr-head"><span>Senior &amp; youth career</span><i>Apps</i><i>⚽</i><i>👟</i><i>★</i></div>${rows || '<p class="muted">No seasons played yet.</p>'}`;
  $('#history').querySelectorAll('.sr-main').forEach(b => b.onclick = () => {
    openSeason = openSeason === +b.dataset.s ? null : +b.dataset.s;
    renderHistory();
  });
  $('#history').querySelectorAll('.sr-aw').forEach(b => b.onclick = () => openAwards(+b.dataset.a));
  $('#history').querySelectorAll('.sr-cer').forEach(b => b.onclick = () => openCeremony(+b.dataset.c));
  $('#history').querySelectorAll('.sr-tbl').forEach(b => b.onclick = () => {
    viewSeason = +b.dataset.t;
    renderTable();
    document.querySelectorAll('.tab').forEach(x => x.classList.toggle('on', x.dataset.tab === 'table'));
    ['#euroPane', '#bootPane', '#historyPane', '#statsPane', '#trophyPane'].forEach(s => { if ($(s)) $(s).hidden = true; });
    $('#tableCard').hidden = false;
  });
}

const isColl = s => { const c = clubByName(s.club); return c && isCollege(c) && !s.youth; };

function renderEnding() {
  const t = P.totals, bd = P.trophies["Ballon d'Or"] || 0;
  const AWARDS = ['Golden Boy', 'Golden Boot', "Ballon d'Or", 'League MVP'];
  const trophyCount = Object.entries(P.trophies).filter(([n]) => !AWARDS.includes(n)).reduce((s, [, c]) => s + c, 0);
  const legacy = bd >= 2 || P.peak >= 92 ? 'All-Time Great' : bd >= 1 || P.peak >= 87 ? 'World Class Legend' : P.peak >= 82 ? 'Top-Flight Star' : P.peak >= 75 ? 'Solid Professional' : 'Journeyman';
  const senior = P.seasons.filter(s => !s.youth);
  const rated = senior.filter(s => s.avg);
  const careerAvg = rated.length ? (rated.reduce((a, s) => a + s.avg * s.apps, 0) / Math.max(1, rated.reduce((a, s) => a + s.apps, 0))).toFixed(2) : '—';
  const per90 = t.mins ? ((t.goals + t.assists) / t.mins * 90).toFixed(2) : '0.00';

  // spells at each club, in order
  const spells = [];
  P.seasons.forEach(s => {
    const last = spells[spells.length - 1];
    if (last && last.club === s.club && last.youth === !!s.youth) { last.to = s.label; last.apps += s.apps; last.goals += s.goals; last.assists += s.assists; }
    else spells.push({ club: s.club, youth: !!s.youth, from: s.label, to: s.label, apps: s.apps, goals: s.goals, assists: s.assists });
  });
  const yearOf = l => (l || '').slice(0, 4);
  const best = senior.slice().sort((a, b) => (b.goals + b.assists) - (a.goals + a.assists))[0];
  const trophies = Object.entries(P.trophies).filter(([n]) => !AWARDS.includes(n)).sort((a, b) => b[1] - a[1]);
  const awards = AWARDS.map(n => [n, P.trophies[n] || 0]).filter(([, c]) => c > 0);

  const e = $('#ending');
  e.hidden = false;
  e.innerHTML = `<p class="muted">${esc(P.name)} ${flagFor(P.nation.name)} · ${POS[P.pos].label} · retired at ${P.age} after ${P.seasons.length} seasons</p>
    ${jersey(clubByName(P.seasons.length ? P.seasons[P.seasons.length - 1].club : ''), P.name, SHIRT_NO[P.pos])}
    <div class="legacy">${legacy}</div>
    <div class="tiles">
      <div class="tile"><b>${P.peak}</b><span>Peak OVR</span></div>
      <div class="tile"><b>${t.apps}</b><span>Apps</span></div>
      <div class="tile"><b>${t.goals}</b><span>Goals</span></div>
      <div class="tile"><b>${t.assists}</b><span>Assists</span></div>
      <div class="tile"><b>${per90}</b><span>G+A per 90</span></div>
      <div class="tile"><b>${careerAvg}</b><span>Avg rating</span></div>
      <div class="tile"><b>${t.mins.toLocaleString()}</b><span>Minutes</span></div>
      <div class="tile"><b>${t.motm}</b><span>MOTM</span></div>
      <div class="tile"><b>${t.caps} (${t.intlGoals})</b><span>Caps (goals)</span></div>
      <div class="tile"><b>${trophyCount}</b><span>Team trophies</span></div>
      <div class="tile"><b>${bd}</b><span>Ballon d'Ors</span></div>
      <div class="tile"><b>${cash(t.earned)}</b><span>Earned</span></div>
    </div>
    <h4 class="end-h">Clubs</h4>
    <div class="st-table">${spells.map(s => `<div class="st-row"><span class="club-cell">${badge(clubByName(s.club))}${esc(s.club)}${s.youth ? ' (academy)' : ''}</span>
      <small>${yearOf(s.from)}${s.from === s.to ? '' : '–' + (+yearOf(s.to) + 1)} · ${s.apps} apps</small><b>${s.goals}G ${s.assists}A</b></div>`).join('')}</div>
    ${trophies.length || awards.length ? `<h4 class="end-h">Trophy cabinet</h4>${cabinet(trophies.concat(awards))}` : ''}
    ${best ? `<h4 class="end-h">Best season</h4><div class="st-table"><div class="st-row"><span>${best.label}</span>
      <small>${esc(best.club)} · ${best.apps} apps · ${best.avg || '—'} avg</small><b>${best.goals}G ${best.assists}A</b></div></div>` : ''}
    <button class="primary" onclick="location.href='index.html'">Start a new career</button>`;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

if ($('#setup')) initSetup(); else initCareer();
