const stocks = {
  SPX: {
    name: "SpaceX",
    ticker: "SPX",
    sector: "Private Equity Feed",
    meta: "Mercado secundario · Estimación en vivo",
    price: 187.42,
    change: 2.84,
    updatedAt: "Actualizado 11:24",
    volatility: "Media",
    score: 82,
    fundamental:
      "Crecimiento fuerte en ingresos, márgenes aún sensibles a inversión en capacidad y valuación exigente.",
    metrics: [
      ["Capitalización", "$238.0B"],
      ["Volumen 24h", "8.4M"],
      ["Dividendos", "0.00%"],
      ["Margen EBITDA", "19.6%"],
      ["Deuda / EBITDA", "2.1x"],
      ["Ingresos TTM", "$14.9B"]
    ],
    signals: [
      ["Crecimiento", "Muy alto"],
      ["Rentabilidad", "En expansión"],
      ["Valuación", "Exigente"]
    ],
    ranges: {
      "1H": [182, 183, 182.8, 184, 184.6, 185, 185.9, 186.7, 187.42],
      "4H": [174, 176, 177, 180, 182, 181, 179, 184, 186, 187.42],
      "1D": [168, 171, 170, 174, 173, 178, 181, 180, 184, 187.42],
      "1S": [151, 158, 155, 164, 171, 168, 176, 181, 179, 187.42]
    },
    news: [
      ["launch", "Ventana de lanzamiento abre con demanda récord", "Hace 18 min · Orbital Desk"],
      ["market", "Fondos privados rotan hacia infraestructura espacial", "Hace 1 h · Capital Signal"],
      ["factory", "La cadena de suministro mejora tiempos de ensamblaje", "Hoy · Industry Pulse"]
    ]
  },
  TSLA: {
    name: "Tesla",
    ticker: "TSLA",
    sector: "Movilidad eléctrica",
    meta: "NASDAQ · Datos simulados",
    price: 312.18,
    change: -1.14,
    updatedAt: "Actualizado 11:26",
    volatility: "Alta",
    score: 74,
    fundamental: "Marca dominante y caja sólida, con presión en márgenes por competencia y ciclos de precio.",
    metrics: [
      ["Capitalización", "$992.4B"],
      ["Volumen 24h", "64.1M"],
      ["Dividendos", "0.00%"],
      ["Margen EBITDA", "14.8%"],
      ["Deuda / EBITDA", "0.7x"],
      ["Ingresos TTM", "$101.2B"]
    ],
    signals: [["Crecimiento", "Alto"], ["Rentabilidad", "Volátil"], ["Valuación", "Elevada"]],
    ranges: {
      "1H": [316, 315, 314, 313, 314, 312, 313, 312.5, 312.18],
      "4H": [326, 322, 324, 319, 317, 315, 316, 313, 312.18],
      "1D": [304, 310, 314, 320, 318, 315, 317, 313, 312.18],
      "1S": [286, 292, 301, 314, 330, 323, 318, 315, 312.18]
    },
    news: [
      ["market", "Analistas revisan márgenes tras nuevos incentivos", "Hace 35 min · Equity Wire"],
      ["factory", "Producción global mantiene ritmo estable", "Hace 3 h · Auto Desk"],
      ["launch", "Robotaxi vuelve al centro de la narrativa bursátil", "Ayer · Tech Signal"]
    ]
  },
  NVDA: {
    name: "Nvidia",
    ticker: "NVDA",
    sector: "Semiconductores IA",
    meta: "NASDAQ · Datos simulados",
    price: 146.92,
    change: 3.31,
    updatedAt: "Actualizado 11:28",
    volatility: "Media-alta",
    score: 89,
    fundamental: "Demanda estructural por aceleradores IA, márgenes superiores y dependencia de ciclos de capex cloud.",
    metrics: [
      ["Capitalización", "$3.6T"],
      ["Volumen 24h", "211.7M"],
      ["Dividendos", "0.03%"],
      ["Margen EBITDA", "62.1%"],
      ["Deuda / EBITDA", "0.2x"],
      ["Ingresos TTM", "$130.5B"]
    ],
    signals: [["Crecimiento", "Excepcional"], ["Rentabilidad", "Muy alta"], ["Valuación", "Premium"]],
    ranges: {
      "1H": [141, 142, 143, 142.7, 144, 145.2, 146, 146.4, 146.92],
      "4H": [136, 138, 139, 142, 141, 143, 145, 146, 146.92],
      "1D": [132, 133, 136, 140, 139, 143, 144, 145, 146.92],
      "1S": [119, 124, 127, 133, 136, 140, 138, 143, 146.92]
    },
    news: [
      ["market", "Pedidos de aceleradores sostienen visión alcista", "Hace 12 min · Chip Desk"],
      ["factory", "Capacidad avanzada sigue como cuello de botella", "Hace 2 h · Supply Signal"],
      ["launch", "Nuevas plataformas IA elevan expectativas de ingresos", "Hoy · Cloud Wire"]
    ]
  }
};

const state = {
  ticker: "SPX",
  range: "4H",
  portfolio: JSON.parse(localStorage.getItem("portfolio") || "[]")
};

const $ = (selector) => document.querySelector(selector);

const elements = {
  tickerInput: $("#tickerInput"),
  searchResults: $("#searchResults"),
  companyName: $("#companyName"),
  tickerSymbol: $("#tickerSymbol"),
  stockSector: $("#stockSector"),
  stockMeta: $("#stockMeta"),
  stockPrice: $("#stockPrice"),
  stockChange: $("#stockChange"),
  updatedAt: $("#updatedAt"),
  volatilityLabel: $("#volatilityLabel"),
  chartCaption: $("#chartCaption"),
  priceChart: $("#priceChart"),
  metricsGrid: $("#metricsGrid"),
  fundamentalScore: $("#fundamentalScore"),
  scoreBar: $("#scoreBar"),
  fundamentalCopy: $("#fundamentalCopy"),
  signalList: $("#signalList"),
  newsList: $("#newsList"),
  addPortfolio: $("#addPortfolio"),
  portfolioCount: $("#portfolioCount"),
  portfolioDrawer: $("#portfolioDrawer"),
  portfolioList: $("#portfolioList")
};

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

function currentStock() {
  return stocks[state.ticker];
}

function render() {
  const stock = currentStock();
  const isPositive = stock.change >= 0;

  elements.companyName.textContent = stock.name;
  elements.tickerSymbol.textContent = stock.ticker;
  elements.stockSector.textContent = stock.sector;
  elements.stockMeta.textContent = stock.meta;
  elements.stockPrice.textContent = formatCurrency(stock.price);
  elements.stockChange.textContent = `${isPositive ? "▲ +" : "▼ "}${Math.abs(stock.change).toFixed(2)}% hoy`;
  elements.stockChange.className = isPositive ? "change-positive" : "change-negative";
  elements.updatedAt.textContent = stock.updatedAt;
  elements.volatilityLabel.textContent = stock.volatility;
  elements.chartCaption.textContent = `Rango ${state.range} · ${isPositive ? "Señal alcista" : "Presión bajista"} con volumen institucional`;
  elements.fundamentalScore.textContent = `${stock.score}/100`;
  elements.scoreBar.style.width = `${stock.score}%`;
  elements.fundamentalCopy.textContent = stock.fundamental;
  elements.tickerInput.value = stock.ticker;

  elements.metricsGrid.innerHTML = stock.metrics
    .map(([label, value]) => `<article class="metric"><span>${label}</span><strong>${value}</strong></article>`)
    .join("");

  elements.signalList.innerHTML = stock.signals
    .map(([label, value]) => `<div class="signal"><span>${label}</span><strong>${value}</strong></div>`)
    .join("");

  elements.newsList.innerHTML = stock.news
    .map(([type, title, meta]) => `
      <article class="news-item">
        <div class="thumb ${type}" aria-hidden="true"></div>
        <div>
          <h3>${title}</h3>
          <p>${meta}</p>
        </div>
      </article>
    `)
    .join("");

  renderChart(stock.ranges[state.range], isPositive);
  renderPortfolio();
}

function renderChart(values, isPositive) {
  const width = 900;
  const height = 430;
  const padding = 46;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const spread = max - min || 1;
  const points = values.map((value, index) => {
    const x = padding + (index * (width - padding * 2)) / (values.length - 1);
    const y = height - padding - ((value - min) / spread) * (height - padding * 2);
    return [x, y];
  });

  const line = points.map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${points.at(-1)[0].toFixed(1)} ${height - padding} L${points[0][0].toFixed(1)} ${height - padding} Z`;
  const grid = [70, 140, 210, 280, 350]
    .map((y) => `<path d="M44 ${y}H856" stroke="rgba(255,255,255,.1)"/>`)
    .join("");
  const vertical = [100, 230, 360, 490, 620, 750]
    .map((x) => `<path d="M${x} 42V388" stroke="rgba(0,245,255,.08)"/>`)
    .join("");
  const [lastX, lastY] = points.at(-1);
  const stroke = isPositive ? "#00f5ff" : "#ff5c7a";
  const glow = isPositive ? "#b7ff2a" : "#ff5c7a";

  elements.priceChart.innerHTML = `
    <defs>
      <filter id="glow">
        <feGaussianBlur stdDeviation="4" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stop-color="${stroke}" stop-opacity=".35"/>
        <stop offset="100%" stop-color="#ff3df2" stop-opacity="0"/>
      </linearGradient>
    </defs>
    ${grid}
    ${vertical}
    <path d="${area}" fill="url(#areaFill)"/>
    <path d="${line}" fill="none" stroke="${stroke}" stroke-width="5" filter="url(#glow)"/>
    <path d="M${points[0][0]} ${height - padding - 16} C260 360 410 372 540 298 S710 238 832 196" fill="none" stroke="#ff3df2" stroke-width="2" stroke-dasharray="8 8" opacity=".8"/>
    <circle cx="${lastX}" cy="${lastY}" r="10" fill="${glow}" filter="url(#glow)"/>
    <text x="${Math.max(620, lastX - 150)}" y="${Math.max(30, lastY - 18)}" fill="${glow}" font-size="16" font-weight="800">${formatCurrency(values.at(-1))}</text>
  `;
}

function renderSearch(query) {
  const normalized = query.trim().toUpperCase();
  if (!normalized) {
    elements.searchResults.classList.remove("open");
    return;
  }

  const matches = Object.values(stocks).filter((stock) => {
    return stock.ticker.includes(normalized) || stock.name.toUpperCase().includes(normalized);
  });

  elements.searchResults.innerHTML = matches
    .map((stock) => `
      <button class="search-result" type="button" data-ticker="${stock.ticker}">
        <span><strong>${stock.ticker}</strong> · ${stock.name}</span>
        <span>${formatCurrency(stock.price)}</span>
      </button>
    `)
    .join("");

  elements.searchResults.classList.toggle("open", matches.length > 0);
}

function savePortfolio() {
  localStorage.setItem("portfolio", JSON.stringify(state.portfolio));
}

function renderPortfolio() {
  const saved = state.portfolio.includes(state.ticker);
  elements.addPortfolio.classList.toggle("saved", saved);
  elements.addPortfolio.querySelector("span").textContent = saved ? "En portafolio" : "Añadir al portafolio";
  elements.portfolioCount.textContent = state.portfolio.length;

  if (!state.portfolio.length) {
    elements.portfolioList.innerHTML = `<div class="portfolio-empty">Todavía no hay empresas guardadas.</div>`;
    return;
  }

  elements.portfolioList.innerHTML = state.portfolio
    .map((ticker) => {
      const stock = stocks[ticker];
      return `
        <article class="portfolio-item">
          <div>
            <strong>${stock.ticker}</strong>
            <span>${stock.name}</span>
          </div>
          <div>
            <strong>${formatCurrency(stock.price)}</strong>
            <span>${stock.change >= 0 ? "+" : ""}${stock.change.toFixed(2)}%</span>
          </div>
        </article>
      `;
    })
    .join("");
}

$("#rangeControl").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  state.range = button.dataset.range;
  document.querySelectorAll("#rangeControl button").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  render();
});

$("#tickerSearch").addEventListener("submit", (event) => {
  event.preventDefault();
  const ticker = elements.tickerInput.value.trim().toUpperCase();
  if (stocks[ticker]) {
    state.ticker = ticker;
    elements.searchResults.classList.remove("open");
    render();
  }
});

elements.tickerInput.addEventListener("input", (event) => renderSearch(event.target.value));

elements.tickerInput.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  const ticker = elements.tickerInput.value.trim().toUpperCase();
  if (!stocks[ticker]) return;
  event.preventDefault();
  state.ticker = ticker;
  elements.searchResults.classList.remove("open");
  render();
});

elements.searchResults.addEventListener("click", (event) => {
  const button = event.target.closest("[data-ticker]");
  if (!button) return;
  state.ticker = button.dataset.ticker;
  elements.searchResults.classList.remove("open");
  render();
});

elements.addPortfolio.addEventListener("click", () => {
  const exists = state.portfolio.includes(state.ticker);
  state.portfolio = exists
    ? state.portfolio.filter((ticker) => ticker !== state.ticker)
    : [...state.portfolio, state.ticker];
  savePortfolio();
  renderPortfolio();
});

$("#openPortfolio").addEventListener("click", () => {
  elements.portfolioDrawer.hidden = false;
});

$("#closePortfolio").addEventListener("click", () => {
  elements.portfolioDrawer.hidden = true;
});

elements.portfolioDrawer.addEventListener("click", (event) => {
  if (event.target === elements.portfolioDrawer) {
    elements.portfolioDrawer.hidden = true;
  }
});

$("#refreshNews").addEventListener("click", () => {
  const stock = currentStock();
  stock.news = [stock.news.at(-1), ...stock.news.slice(0, -1)];
  render();
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".ticker-search")) {
    elements.searchResults.classList.remove("open");
  }
});

render();
