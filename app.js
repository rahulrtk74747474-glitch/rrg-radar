const NIFTY_50 = [
  "ADANIENT",
  "ADANIPORTS",
  "APOLLOHOSP",
  "ASIANPAINT",
  "AXISBANK",
  "BAJAJ-AUTO",
  "BAJFINANCE",
  "BAJAJFINSV",
  "BEL",
  "BHARTIARTL",
  "CIPLA",
  "COALINDIA",
  "DRREDDY",
  "EICHERMOT",
  "GRASIM",
  "HCLTECH",
  "HDFCBANK",
  "HDFCLIFE",
  "HINDALCO",
  "HINDUNILVR",
  "ICICIBANK",
  "INDIGO",
  "INFY",
  "ITC",
  "JIOFIN",
  "JSWSTEEL",
  "KOTAKBANK",
  "LT",
  "M&M",
  "MARUTI",
  "MAXHEALTH",
  "NESTLEIND",
  "NTPC",
  "ONGC",
  "POWERGRID",
  "RELIANCE",
  "SBILIFE",
  "SHRIRAMFIN",
  "SBIN",
  "SUNPHARMA",
  "TATACONSUM",
  "TATAMOTORS",
  "TATASTEEL",
  "TCS",
  "TECHM",
  "TITAN",
  "TRENT",
  "ULTRACEMCO",
  "WIPRO",
  "ETERNAL"
];

const BANK_NIFTY = [
  "AUBANK",
  "AXISBANK",
  "BANDHANBNK",
  "BANKBARODA",
  "CANBK",
  "FEDERALBNK",
  "HDFCBANK",
  "ICICIBANK",
  "IDFCFIRSTB",
  "KOTAKBANK",
  "PNB",
  "SBIN"
];

const MIDCAP_150 = [
  "360ONE",
  "3MINDIA",
  "ABBOTINDIA",
  "ABCAPITAL",
  "ACC",
  "AIAENG",
  "AJANTPHARM",
  "ALKEM",
  "APARINDS",
  "APLAPOLLO",
  "APOLLOTYRE",
  "ASHOKLEY",
  "ASTRAL",
  "ATGL",
  "AUBANK",
  "AUROPHARMA",
  "BALKRISIND",
  "BANDHANBNK",
  "BANKBARODA",
  "BATAINDIA",
  "BAYERCROP",
  "BDL",
  "BHARATFORG",
  "BHEL",
  "BIOCON",
  "BOSCHLTD",
  "CANBK",
  "CGPOWER",
  "CHOLAFIN",
  "CLEAN",
  "COFORGE",
  "COLPAL",
  "CONCOR",
  "COROMANDEL",
  "CUMMINSIND",
  "DALBHARAT",
  "DEEPAKNTR",
  "DELHIVERY",
  "DIXON",
  "DMART",
  "ESCORTS",
  "EXIDEIND",
  "FACT",
  "FEDERALBNK",
  "FORTIS",
  "GICRE",
  "GLAND",
  "GMRINFRA",
  "GODREJCP",
  "GODREJPROP",
  "GUJGASLTD",
  "HDFCAMC",
  "HINDPETRO",
  "HINDZINC",
  "HUDCO",
  "IDFCFIRSTB",
  "IGL",
  "INDHOTEL",
  "INDIANB",
  "INDUSTOWER",
  "IRB",
  "IRCTC",
  "IREDA",
  "JINDALSTEL",
  "JSWENERGY",
  "JUBLFOOD",
  "KALYANKJIL",
  "KEI",
  "KPITTECH",
  "LALPATHLAB",
  "LICHSGFIN",
  "LTF",
  "LUPIN",
  "MANKIND",
  "MARICO",
  "MFSL",
  "MPHASIS",
  "MRF",
  "MUTHOOTFIN",
  "NAM-INDIA",
  "NATIONALUM",
  "NAUKRI",
  "NHPC",
  "NMDC",
  "OBEROIRLTY",
  "OFSS",
  "PAGEIND",
  "PATANJALI",
  "PERSISTENT",
  "PETRONET",
  "PHOENIXLTD",
  "PIIND",
  "POLICYBZR",
  "POLYCAB",
  "POWERINDIA",
  "PRESTIGE",
  "SAIL",
  "SBICARD",
  "SHREECEM",
  "SJVN",
  "SOLARINDS",
  "SONACOMS",
  "SRF",
  "SUNTV",
  "SUPREMEIND",
  "SUZLON",
  "SYNGENE",
  "TATACHEM",
  "TATACOMM",
  "TATAELXSI",
  "TATAPOWER",
  "TORNTPHARM",
  "TORNTPOWER",
  "TVSMOTOR",
  "UBL",
  "UNIONBANK",
  "UPL",
  "VBL",
  "VEDL",
  "VOLTAS",
  "YESBANK",
  "ZYDUSLIFE",
  "ABFRL",
  "ADANIGREEN",
  "ADANIPOWER",
  "AFFLE",
  "ANGELONE",
  "APLLTD",
  "ARE&M",
  "ASTERDM",
  "BAJAJHLDNG",
  "BSE",
  "CARBORUNIV",
  "CENTRALBK",
  "CESC",
  "CROMPTON",
  "CYIENT",
  "DEVYANI",
  "EMAMILTD",
  "ENDURANCE",
  "ENGINERSIN",
  "FINCABLES",
  "FIVESTAR",
  "FLUOROCHEM",
  "GLAXO",
  "GLENMARK",
  "GRINDWELL",
  "HONAUT",
  "IEX",
  "IPCALAB",
  "JBCHEPHARM",
  "KAYNES",
  "KFINTECH",
  "LAURUSLABS",
  "MAHABANK",
  "MAZDOCK",
  "METROPOLIS",
  "MOTILALOFS",
  "MSUMI",
  "NATCOPHARM",
  "NIACL",
  "OIL",
  "PAYTM",
  "PEL",
  "POONAWALLA",
  "RAMCOCEM",
  "RECLTD",
  "RVNL",
  "SCHAEFFLER",
  "SONATSOFTW",
  "STARHEALTH",
  "TATAINVEST",
  "TIINDIA",
  "UNOMINDA",
  "WHIRLPOOL",
  "ZEEL"
];

const SECTOR_GROUPS = {
  "Nifty Auto": [
    "M&M",
    "MARUTI",
    "TATAMOTORS",
    "BAJAJ-AUTO",
    "EICHERMOT",
    "TVSMOTOR",
    "ASHOKLEY",
    "BALKRISIND",
    "APOLLOTYRE",
    "BHARATFORG"
  ],
  "Nifty Bank": BANK_NIFTY,
  "Nifty Financial Services": [
    "BAJFINANCE",
    "BAJAJFINSV",
    "HDFCLIFE",
    "JIOFIN",
    "SBILIFE",
    "SHRIRAMFIN",
    "CHOLAFIN",
    "MUTHOOTFIN",
    "SBICARD",
    "HDFCAMC"
  ],
  "Nifty FMCG": [
    "HINDUNILVR",
    "ITC",
    "NESTLEIND",
    "TATACONSUM",
    "MARICO",
    "COLPAL",
    "UBL",
    "GODREJCP",
    "PATANJALI",
    "EMAMILTD"
  ],
  "Nifty IT": ["TCS", "INFY", "HCLTECH", "WIPRO", "TECHM", "PERSISTENT", "COFORGE", "MPHASIS", "OFSS", "LTIM"],
  "Nifty Metal": ["TATASTEEL", "HINDALCO", "JSWSTEEL", "JINDALSTEL", "VEDL", "SAIL", "NMDC", "NATIONALUM", "HINDZINC", "APLAPOLLO"],
  "Nifty Pharma": [
    "SUNPHARMA",
    "CIPLA",
    "DRREDDY",
    "LUPIN",
    "AUROPHARMA",
    "ALKEM",
    "TORNTPHARM",
    "ZYDUSLIFE",
    "BIOCON",
    "MANKIND"
  ],
  "Nifty Energy": ["RELIANCE", "ONGC", "NTPC", "POWERGRID", "COALINDIA", "TATAPOWER", "ADANIGREEN", "ADANIPOWER", "NHPC", "OIL"],
  "Nifty Realty": ["DLF", "GODREJPROP", "OBEROIRLTY", "PHOENIXLTD", "PRESTIGE", "BRIGADE", "SOBHA", "LODHA", "IRB", "CESC"],
  "Nifty Consumer": [
    "ASIANPAINT",
    "TITAN",
    "TRENT",
    "VBL",
    "JUBLFOOD",
    "BATAINDIA",
    "PAGEIND",
    "DIXON",
    "CROMPTON",
    "VOLTAS"
  ],
  "Nifty Healthcare": [
    "APOLLOHOSP",
    "MAXHEALTH",
    "FORTIS",
    "LALPATHLAB",
    "METROPOLIS",
    "ABBOTINDIA",
    "GLAND",
    "SYNGENE",
    "GLAXO",
    "AJANTPHARM"
  ],
  "Nifty Infrastructure": [
    "LT",
    "ADANIPORTS",
    "GMRINFRA",
    "CONCOR",
    "RVNL",
    "IRCTC",
    "HUDCO",
    "BDL",
    "BHEL",
    "ENGINERSIN"
  ]
};

const SYMBOL_NAMES = {
  ADANIENT: "Adani Enterprises",
  ADANIPORTS: "Adani Ports",
  APOLLOHOSP: "Apollo Hospitals",
  ASIANPAINT: "Asian Paints",
  AXISBANK: "Axis Bank",
  "BAJAJ-AUTO": "Bajaj Auto",
  BAJFINANCE: "Bajaj Finance",
  BAJAJFINSV: "Bajaj Finserv",
  BEL: "Bharat Electronics",
  BHARTIARTL: "Bharti Airtel",
  CIPLA: "Cipla",
  COALINDIA: "Coal India",
  DRREDDY: "Dr. Reddy's Labs",
  EICHERMOT: "Eicher Motors",
  ETERNAL: "Eternal",
  GRASIM: "Grasim",
  HCLTECH: "HCLTech",
  HDFCBANK: "HDFC Bank",
  HDFCLIFE: "HDFC Life",
  HINDALCO: "Hindalco",
  HINDUNILVR: "Hindustan Unilever",
  ICICIBANK: "ICICI Bank",
  INDIGO: "InterGlobe Aviation",
  INFY: "Infosys",
  ITC: "ITC",
  JIOFIN: "Jio Financial Services",
  JSWSTEEL: "JSW Steel",
  KOTAKBANK: "Kotak Mahindra Bank",
  LT: "Larsen and Toubro",
  "M&M": "Mahindra and Mahindra",
  MARUTI: "Maruti Suzuki",
  MAXHEALTH: "Max Healthcare",
  NESTLEIND: "Nestle India",
  NTPC: "NTPC",
  ONGC: "ONGC",
  POWERGRID: "Power Grid",
  RELIANCE: "Reliance Industries",
  SBILIFE: "SBI Life",
  SHRIRAMFIN: "Shriram Finance",
  SBIN: "State Bank of India",
  SUNPHARMA: "Sun Pharma",
  TATACONSUM: "Tata Consumer",
  TATAMOTORS: "Tata Motors",
  TATASTEEL: "Tata Steel",
  TCS: "Tata Consultancy Services",
  TECHM: "Tech Mahindra",
  TITAN: "Titan",
  TRENT: "Trent",
  ULTRACEMCO: "UltraTech Cement",
  WIPRO: "Wipro"
};

const TIMEFRAMES = {
  "5m": { label: "5-minute", tail: 20, range: 18, speed: 1.08 },
  "15m": { label: "15-minute", tail: 20, range: 17, speed: 0.96 },
  "1h": { label: "1-hour", tail: 20, range: 16, speed: 0.86 },
  "4h": { label: "4-hour", tail: 20, range: 15, speed: 0.78 },
  daily: { label: "Daily", tail: 20, range: 15, speed: 0.74 },
  weekly: { label: "Weekly", tail: 20, range: 14, speed: 0.7 },
  monthly: { label: "Monthly", tail: 20, range: 12, speed: 0.5 },
  yearly: { label: "Yearly", tail: 20, range: 10, speed: 0.34 }
};

const STORAGE_KEY = "rrgRadar.customSymbols";
const DEFAULT_CUSTOM = ["RELIANCE", "HDFCBANK", "TCS", "INFY", "SBIN", "TATAMOTORS", "ANGELONE"];
const CHART_MIN = 82;
const CHART_MAX = 118;
const SVG = {
  width: 900,
  height: 620,
  left: 70,
  right: 830,
  top: 52,
  bottom: 550
};

let activeUniverse = "sectors";
let activeTimeframe = "weekly";
let selectedSymbol = "";
let customSymbols = readCustomSymbols();

const elements = {
  universeSelect: document.querySelector("#universeSelect"),
  timeframeButtons: document.querySelectorAll("[data-timeframe]"),
  symbolSearch: document.querySelector("#symbolSearch"),
  statsGrid: document.querySelector("#statsGrid"),
  chart: document.querySelector("#rrgChart"),
  chartEyebrow: document.querySelector("#chartEyebrow"),
  chartTitle: document.querySelector("#chartTitle"),
  tableTitle: document.querySelector("#tableTitle"),
  tableBody: document.querySelector("#symbolTableBody"),
  selectedTitle: document.querySelector("#selectedTitle"),
  selectedDetails: document.querySelector("#selectedDetails"),
  sectorDrillButton: document.querySelector("#sectorDrillButton"),
  addToCustomButton: document.querySelector("#addToCustomButton"),
  customEditor: document.querySelector("#customEditor"),
  customSymbolsInput: document.querySelector("#customSymbolsInput"),
  useCustomButton: document.querySelector("#useCustomButton"),
  closeEditorButton: document.querySelector("#closeEditorButton"),
  applyCustomButton: document.querySelector("#applyCustomButton"),
  clearCustomButton: document.querySelector("#clearCustomButton"),
  resetDemoButton: document.querySelector("#resetDemoButton")
};

function uniqueSymbols(symbols) {
  return [...new Set(symbols.map((symbol) => symbol.trim().toUpperCase()).filter(Boolean))];
}

function readCustomSymbols() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    return Array.isArray(stored) && stored.length ? uniqueSymbols(stored) : DEFAULT_CUSTOM;
  } catch {
    return DEFAULT_CUSTOM;
  }
}

function saveCustomSymbols(symbols) {
  customSymbols = uniqueSymbols(symbols);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(customSymbols));
}

function parseSymbols(value) {
  return uniqueSymbols(value.split(/[\s,;]+/));
}

function slug(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function getUniverses() {
  return [
    { id: "sectors", name: "All sectors", type: "sector", symbols: Object.keys(SECTOR_GROUPS) },
    { id: "nifty50", name: "NIFTY 50 stocks", type: "stock", symbols: NIFTY_50 },
    { id: "banknifty", name: "Bank Nifty stocks", type: "stock", symbols: BANK_NIFTY },
    { id: "midcap150", name: "NIFTY Midcap 150 stocks", type: "stock", symbols: MIDCAP_150 },
    ...Object.keys(SECTOR_GROUPS).map((sector) => ({
      id: `sector:${slug(sector)}`,
      sector,
      name: `${sector} stocks`,
      type: "stock",
      symbols: SECTOR_GROUPS[sector]
    })),
    { id: "custom", name: "Custom editable stocks", type: "stock", symbols: customSymbols }
  ];
}

function getUniverse() {
  return getUniverses().find((universe) => universe.id === activeUniverse) || getUniverses()[0];
}

function findSector(symbol) {
  for (const [sector, symbols] of Object.entries(SECTOR_GROUPS)) {
    if (symbols.includes(symbol)) {
      return sector.replace("Nifty ", "");
    }
  }
  if (BANK_NIFTY.includes(symbol)) return "Bank";
  if (NIFTY_50.includes(symbol)) return "NIFTY 50";
  if (MIDCAP_150.includes(symbol)) return "Midcap";
  return "Custom";
}

function displayName(symbol, isSector) {
  if (isSector) return symbol;
  return SYMBOL_NAMES[symbol] || symbol.replaceAll("-", " ").replaceAll("&", " and ");
}

function hashText(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function makeSeries(symbol, timeframe, isSector) {
  const config = TIMEFRAMES[timeframe];
  const seed = hashText(`${symbol}:${timeframe}:${activeUniverse}`);
  const baseAngle = (seed % 628) / 100;
  const baseRadius = 5 + ((seed >> 4) % 900) / 100;
  const driftX = (((seed >> 9) % 2200) - 1100) / 100;
  const driftY = (((seed >> 15) % 2200) - 1100) / 100;
  const scale = isSector ? 0.72 : 1;
  const points = [];

  for (let index = 0; index < config.tail; index += 1) {
    const age = config.tail - index - 1;
    const angle = baseAngle + index * config.speed;
    const pulse = Math.sin(angle * 0.8) * 1.8;
    const rsRatio = 100 + driftX + Math.cos(angle) * baseRadius * scale + (age - config.tail / 2) * 0.28;
    const rsMomentum = 100 + driftY + Math.sin(angle + pulse) * config.range * 0.72 * scale - age * 0.12;

    points.push({
      rsRatio: clamp(rsRatio, CHART_MIN + 1, CHART_MAX - 1),
      rsMomentum: clamp(rsMomentum, CHART_MIN + 1, CHART_MAX - 1)
    });
  }

  return points;
}

function quadrant(point) {
  if (point.rsRatio >= 100 && point.rsMomentum >= 100) return "Leading";
  if (point.rsRatio >= 100 && point.rsMomentum < 100) return "Weakening";
  if (point.rsRatio < 100 && point.rsMomentum < 100) return "Lagging";
  return "Improving";
}

function quadrantClass(name) {
  return name.toLowerCase();
}

function quadrantColor(name) {
  return {
    Leading: "#45d483",
    Weakening: "#f0b84b",
    Lagging: "#ef6777",
    Improving: "#5fa8ff"
  }[name];
}

function toSvgX(value) {
  return SVG.left + ((value - CHART_MIN) / (CHART_MAX - CHART_MIN)) * (SVG.right - SVG.left);
}

function toSvgY(value) {
  return SVG.bottom - ((value - CHART_MIN) / (CHART_MAX - CHART_MIN)) * (SVG.bottom - SVG.top);
}

function historyText(timeframe) {
  return {
    "5m": "20 bars, about 100 minutes",
    "15m": "20 bars, about 5 hours",
    "1h": "20 hourly bars",
    "4h": "20 four-hour bars",
    daily: "20 daily candles",
    weekly: "20 weekly candles",
    monthly: "20 monthly candles",
    yearly: "20 yearly candles"
  }[timeframe];
}

function smoothSvgPath(points) {
  if (points.length < 2) return "";

  const d = [`M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`];

  for (let index = 0; index < points.length - 1; index += 1) {
    const previous = points[index - 1] || points[index];
    const current = points[index];
    const next = points[index + 1];
    const afterNext = points[index + 2] || next;
    const controlOne = {
      x: current.x + (next.x - previous.x) / 6,
      y: current.y + (next.y - previous.y) / 6
    };
    const controlTwo = {
      x: next.x - (afterNext.x - current.x) / 6,
      y: next.y - (afterNext.y - current.y) / 6
    };

    d.push(
      `C ${controlOne.x.toFixed(1)} ${controlOne.y.toFixed(1)}, ${controlTwo.x.toFixed(1)} ${controlTwo.y.toFixed(1)}, ${next.x.toFixed(1)} ${next.y.toFixed(1)}`
    );
  }

  return d.join(" ");
}

function currentItems() {
  const universe = getUniverse();
  const search = elements.symbolSearch.value.trim().toUpperCase();

  return universe.symbols
    .filter((symbol) => !search || symbol.toUpperCase().includes(search) || displayName(symbol, universe.type === "sector").toUpperCase().includes(search))
    .map((symbol) => {
      const isSector = universe.type === "sector";
      const series = makeSeries(symbol, activeTimeframe, isSector);
      const latest = series[series.length - 1];
      return {
        symbol,
        name: displayName(symbol, isSector),
        sector: isSector ? "Sector index" : findSector(symbol),
        isSector,
        series,
        latest,
        quadrant: quadrant(latest)
      };
    });
}

function renderUniverseSelect() {
  elements.universeSelect.innerHTML = getUniverses()
    .map((universe) => `<option value="${universe.id}">${universe.name}</option>`)
    .join("");
  elements.universeSelect.value = activeUniverse;
}

function renderStats(items) {
  const counts = { Leading: 0, Weakening: 0, Lagging: 0, Improving: 0 };
  for (const item of items) counts[item.quadrant] += 1;

  elements.statsGrid.innerHTML = Object.entries(counts)
    .map(
      ([name, count]) => `
        <article class="stat-card">
          <span class="eyebrow">${name}</span>
          <strong>${count}</strong>
          <small>${activeTimeframe} items in this quadrant</small>
        </article>
      `
    )
    .join("");
}

function makeSvg(tag, attrs = {}) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attrs)) {
    node.setAttribute(key, String(value));
  }
  return node;
}

function renderChart(items) {
  elements.chart.replaceChildren();

  for (const value of [88, 94, 100, 106, 112]) {
    elements.chart.append(
      makeSvg("line", {
        x1: toSvgX(value),
        y1: SVG.top,
        x2: toSvgX(value),
        y2: SVG.bottom,
        class: value === 100 ? "axis-line" : "grid-line"
      }),
      makeSvg("line", {
        x1: SVG.left,
        y1: toSvgY(value),
        x2: SVG.right,
        y2: toSvgY(value),
        class: value === 100 ? "axis-line" : "grid-line"
      })
    );
  }

  const labels = [
    ["IMPROVING", SVG.left + 36, SVG.top + 34],
    ["LEADING", SVG.right - 172, SVG.top + 34],
    ["LAGGING", SVG.left + 36, SVG.bottom - 20],
    ["WEAKENING", SVG.right - 205, SVG.bottom - 20]
  ];

  for (const [label, x, y] of labels) {
    elements.chart.append(makeSvg("text", { x, y, class: "quadrant-label" }));
    elements.chart.lastChild.textContent = label;
  }

  elements.chart.append(
    makeSvg("text", { x: SVG.right - 118, y: SVG.bottom + 40, fill: "#96a5b8", "font-size": 14 }),
    makeSvg("text", { x: 24, y: SVG.top + 120, fill: "#96a5b8", "font-size": 14, transform: "rotate(-90 24 172)" })
  );
  elements.chart.children[elements.chart.children.length - 2].textContent = "RS-Ratio";
  elements.chart.children[elements.chart.children.length - 1].textContent = "RS-Momentum";

  for (const item of items) {
    const color = quadrantColor(item.quadrant);
    const path = smoothSvgPath(
      item.series.map((point) => ({
        x: toSvgX(point.rsRatio),
        y: toSvgY(point.rsMomentum)
      }))
    );
    elements.chart.append(makeSvg("path", { d: path, class: "tail-line", stroke: color }));

    const latest = item.latest;
    const group = makeSvg("g", { tabindex: 0, role: "button", "aria-label": `Select ${item.symbol}` });
    const circle = makeSvg("circle", {
      cx: toSvgX(latest.rsRatio),
      cy: toSvgY(latest.rsMomentum),
      r: selectedSymbol === item.symbol ? 9 : 7,
      fill: color,
      class: "point"
    });
    const label = makeSvg("text", {
      x: toSvgX(latest.rsRatio) + 10,
      y: toSvgY(latest.rsMomentum) - 8,
      class: "point-label"
    });
    label.textContent = item.symbol.replace("Nifty ", "");
    group.append(circle, label);
    group.addEventListener("click", () => selectSymbol(item.symbol));
    group.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") selectSymbol(item.symbol);
    });
    elements.chart.append(group);
  }
}

function renderTable(items) {
  elements.tableBody.innerHTML = items
    .sort((a, b) => a.symbol.localeCompare(b.symbol))
    .map(
      (item) => `
        <tr data-symbol="${item.symbol}">
          <td><strong>${item.symbol}</strong></td>
          <td>${item.name}</td>
          <td>${item.sector}</td>
          <td>${item.latest.rsRatio.toFixed(2)}</td>
          <td>${item.latest.rsMomentum.toFixed(2)}</td>
          <td><span class="quad-badge ${quadrantClass(item.quadrant)}">${item.quadrant}</span></td>
        </tr>
      `
    )
    .join("");

  elements.tableBody.querySelectorAll("tr").forEach((row) => {
    row.addEventListener("click", () => selectSymbol(row.dataset.symbol));
  });
}

function renderSelected(items) {
  const selected = items.find((item) => item.symbol === selectedSymbol) || items[0];
  if (!selected) {
    elements.selectedTitle.textContent = "Nothing selected";
    elements.selectedDetails.innerHTML = "<p>No matching symbols in this view.</p>";
    elements.sectorDrillButton.hidden = true;
    elements.addToCustomButton.hidden = true;
    return;
  }

  selectedSymbol = selected.symbol;
  elements.selectedTitle.textContent = selected.symbol;
  elements.selectedDetails.innerHTML = `
    <div class="metric-row"><span>Name</span><strong>${selected.name}</strong></div>
    <div class="metric-row"><span>Group</span><strong>${selected.sector}</strong></div>
    <div class="metric-row"><span>RS-Ratio</span><strong>${selected.latest.rsRatio.toFixed(2)}</strong></div>
    <div class="metric-row"><span>RS-Momentum</span><strong>${selected.latest.rsMomentum.toFixed(2)}</strong></div>
    <div class="metric-row"><span>Quadrant</span><strong>${selected.quadrant}</strong></div>
    <div class="metric-row"><span>Timeframe</span><strong>${TIMEFRAMES[activeTimeframe].label}</strong></div>
    <div class="metric-row"><span>Past data shown</span><strong>${historyText(activeTimeframe)}</strong></div>
  `;

  elements.sectorDrillButton.hidden = !selected.isSector || !SECTOR_GROUPS[selected.symbol];
  elements.addToCustomButton.hidden = selected.isSector;
}

function render() {
  const universe = getUniverse();
  const items = currentItems();
  const titleSuffix = `${TIMEFRAMES[activeTimeframe].label} view`;

  elements.chartEyebrow.textContent = universe.name;
  elements.chartTitle.textContent = `RRG chart - ${titleSuffix}`;
  elements.tableTitle.textContent = `${universe.name} - ${items.length} items`;

  renderStats(items);
  renderChart(items);
  renderTable(items);
  renderSelected(items);
}

function selectSymbol(symbol) {
  selectedSymbol = symbol;
  render();
}

function openCustomEditor() {
  elements.customSymbolsInput.value = customSymbols.join("\n");
  elements.customEditor.hidden = false;
  elements.customEditor.scrollIntoView({ behavior: "smooth", block: "start" });
}

function wireEvents() {
  elements.universeSelect.addEventListener("change", () => {
    activeUniverse = elements.universeSelect.value;
    selectedSymbol = "";
    render();
  });

  elements.timeframeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeTimeframe = button.dataset.timeframe;
      elements.timeframeButtons.forEach((item) => item.classList.toggle("active", item === button));
      render();
    });
  });

  elements.symbolSearch.addEventListener("input", () => {
    selectedSymbol = "";
    render();
  });

  elements.sectorDrillButton.addEventListener("click", () => {
    if (!selectedSymbol) return;
    activeUniverse = `sector:${slug(selectedSymbol)}`;
    selectedSymbol = "";
    renderUniverseSelect();
    render();
  });

  elements.addToCustomButton.addEventListener("click", () => {
    if (!selectedSymbol || customSymbols.includes(selectedSymbol)) return;
    saveCustomSymbols([...customSymbols, selectedSymbol]);
    renderUniverseSelect();
    openCustomEditor();
  });

  elements.useCustomButton.addEventListener("click", openCustomEditor);
  elements.closeEditorButton.addEventListener("click", () => {
    elements.customEditor.hidden = true;
  });
  elements.applyCustomButton.addEventListener("click", () => {
    const symbols = parseSymbols(elements.customSymbolsInput.value);
    saveCustomSymbols(symbols.length ? symbols : DEFAULT_CUSTOM);
    activeUniverse = "custom";
    selectedSymbol = "";
    renderUniverseSelect();
    elements.customEditor.hidden = true;
    render();
  });
  elements.clearCustomButton.addEventListener("click", () => {
    elements.customSymbolsInput.value = "";
  });
  elements.resetDemoButton.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    customSymbols = DEFAULT_CUSTOM;
    activeUniverse = "sectors";
    activeTimeframe = "weekly";
    selectedSymbol = "";
    elements.symbolSearch.value = "";
    elements.timeframeButtons.forEach((button) => button.classList.toggle("active", button.dataset.timeframe === activeTimeframe));
    renderUniverseSelect();
    render();
  });
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  }
}

renderUniverseSelect();
wireEvents();
render();
registerServiceWorker();
