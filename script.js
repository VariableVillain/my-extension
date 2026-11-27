// ==================== Settings State ====================
const DEFAULT_SETTINGS = {
  use24h: false,
  showSeconds: true,
  showGreeting: true,
  showStats: true,
  reduceMotion: false,
  bookmarkNewTab: false,
  useFahrenheit: false,
  weatherCity: "",
  searchEngine: "google",
  widgets: {
    quickLinks: true,
    weather: true,
    timer: true,
    quote: true,
    tasks: true,
  },
};

let settings = loadSettings();

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem("dashboardSettings") || "{}");
    return {
      ...DEFAULT_SETTINGS,
      ...saved,
      widgets: {
        ...DEFAULT_SETTINGS.widgets,
        ...(saved.widgets || {}),
      },
    };
  } catch {
    return { ...DEFAULT_SETTINGS, widgets: { ...DEFAULT_SETTINGS.widgets } };
  }
}

function saveSettings() {
  localStorage.setItem("dashboardSettings", JSON.stringify(settings));
}

function applySettingsToUI() {
  document.body.classList.toggle("reduce-motion", Boolean(settings.reduceMotion));

  const greetingEl = document.getElementById("greeting");
  if (greetingEl) greetingEl.hidden = !settings.showGreeting;

  const statsEl = document.getElementById("dailyStats");
  if (statsEl) statsEl.hidden = !settings.showStats;

  const quickLinksEl = document.getElementById("quickLinksSection");
  if (quickLinksEl) quickLinksEl.hidden = !settings.widgets.quickLinks;

  const widgetMap = {
    weather: settings.widgets.weather,
    timer: settings.widgets.timer,
    quote: settings.widgets.quote,
    tasks: settings.widgets.tasks,
  };
  Object.entries(widgetMap).forEach(([key, visible]) => {
    const el = document.querySelector(`.widget[data-widget="${key}"]`);
    if (el) el.hidden = !visible;
  });

  // Sync checkboxes in settings panel
  const checkboxBindings = [
    ["setting24h", settings.use24h],
    ["settingSeconds", settings.showSeconds],
    ["settingGreeting", settings.showGreeting],
    ["settingStats", settings.showStats],
    ["settingReduceMotion", settings.reduceMotion],
    ["settingBookmarkNewTab", settings.bookmarkNewTab],
    ["settingFahrenheit", settings.useFahrenheit],
    ["settingShowQuickLinks", settings.widgets.quickLinks],
    ["settingShowWeather", settings.widgets.weather],
    ["settingShowTimer", settings.widgets.timer],
    ["settingShowQuote", settings.widgets.quote],
    ["settingShowTasks", settings.widgets.tasks],
  ];
  checkboxBindings.forEach(([id, value]) => {
    const el = document.getElementById(id);
    if (el) el.checked = Boolean(value);
  });

  const cityInput = document.getElementById("settingWeatherCity");
  if (cityInput) cityInput.value = settings.weatherCity || "";
}

// ==================== Popover Panel Manager ====================
function closeAllPopovers(exceptId = null) {
  const panels = [
    ["colorPickerPanel", "colorPickerToggle"],
    ["settingsPanel", "settingsToggle"],
  ];
  panels.forEach(([panelId, toggleId]) => {
    if (panelId === exceptId) return;
    document.getElementById(panelId)?.classList.remove("active");
    const btn = document.getElementById(toggleId);
    if (btn) {
      btn.classList.remove("active");
      btn.setAttribute("aria-expanded", "false");
    }
  });

  if (exceptId !== "searchEngineMenu") {
    document.getElementById("searchEngineMenu")?.classList.remove("open");
    document
      .getElementById("searchEngineBtn")
      ?.setAttribute("aria-expanded", "false");
  }

  if (exceptId !== "quickLinkPopover") {
    const qlPop = document.getElementById("quickLinkPopover");
    if (qlPop) qlPop.hidden = true;
  }
}

function togglePopoverPanel(panelId, toggleId) {
  const panel = document.getElementById(panelId);
  const toggle = document.getElementById(toggleId);
  if (!panel || !toggle) return;

  const willOpen = !panel.classList.contains("active");
  closeAllPopovers(willOpen ? panelId : null);
  panel.classList.toggle("active", willOpen);
  toggle.classList.toggle("active", willOpen);
  toggle.setAttribute("aria-expanded", String(willOpen));
}

// ==================== Theme ====================
function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "dark";
  const savedColor = localStorage.getItem("colorTheme") || "purple";

  document.body.classList.toggle("light-mode", savedTheme === "light");
  document.body.setAttribute("data-color-theme", savedColor);

  document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    const currentTheme = document.body.classList.contains("light-mode")
      ? "light"
      : "dark";
    localStorage.setItem("theme", currentTheme);
  });
}

function initParticlesAndCursor() {
  const canvas = document.getElementById("particlesCanvas");
  const cursorGlow = document.getElementById("cursorGlow");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let particles = [];
  let rafId = null;

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  const count = Math.min(45, Math.floor(window.innerWidth / 34));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.6 + 0.5,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    a: Math.random() * 0.45 + 0.15,
  }));

  const shouldAnimate = () => {
    const reduced =
      settings.reduceMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return !reduced && !document.hidden;
  };

  const step = () => {
    if (!shouldAnimate()) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      rafId = null;
      return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isLight = document.body.classList.contains("light-mode");
    const color = isLight ? "79, 70, 229" : "226, 232, 240";

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color}, ${p.a})`;
      ctx.fill();
    }

    rafId = requestAnimationFrame(step);
  };

  const startLoop = () => {
    if (!rafId && shouldAnimate()) {
      rafId = requestAnimationFrame(step);
    }
  };

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) startLoop();
  });

  startLoop();

  if (cursorGlow) {
    window.addEventListener("mousemove", (e) => {
      if (settings.reduceMotion) {
        cursorGlow.style.opacity = "0";
        return;
      }
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
      cursorGlow.style.opacity = document.body.classList.contains("light-mode")
        ? "0.35"
        : "0.7";
    });

    document.addEventListener("mouseleave", () => {
      cursorGlow.style.opacity = "0";
    });
  }
}

// ==================== Color Theme Picker ====================
function initColorPicker() {
  const pickerToggle = document.getElementById("colorPickerToggle");
  const colorWheel = document.getElementById("colorWheel");
  const selectedColorName = document.getElementById("selectedColorName");

  // Sorted cleanly around the hue wheel
  const themes = [
    { name: "Red", key: "red", startColor: "#ef4444", endColor: "#f87171", angle: 0 },
    { name: "Coral", key: "coral", startColor: "#fb7185", endColor: "#fdba74", angle: 14 },
    { name: "Orange", key: "orange", startColor: "#f97316", endColor: "#fb923c", angle: 26 },
    { name: "Amber", key: "amber", startColor: "#f59e0b", endColor: "#fbbf24", angle: 38 },
    { name: "Gold", key: "gold", startColor: "#eab308", endColor: "#fcd34d", angle: 48 },
    { name: "Yellow", key: "yellow", startColor: "#facc15", endColor: "#fde047", angle: 58 },
    { name: "Lime", key: "lime", startColor: "#84cc16", endColor: "#a3e635", angle: 82 },
    { name: "Mint", key: "mint", startColor: "#22c55e", endColor: "#86efac", angle: 120 },
    { name: "Green", key: "green", startColor: "#10b981", endColor: "#34d399", angle: 145 },
    { name: "Emerald", key: "emerald", startColor: "#059669", endColor: "#10b981", angle: 160 },
    { name: "Teal", key: "teal", startColor: "#14b8a6", endColor: "#2dd4bf", angle: 174 },
    { name: "Cyan", key: "cyan", startColor: "#06b6d4", endColor: "#22d3ee", angle: 188 },
    { name: "Aqua", key: "aqua", startColor: "#22d3ee", endColor: "#67e8f9", angle: 196 },
    { name: "Sky", key: "sky", startColor: "#0ea5e9", endColor: "#38bdf8", angle: 204 },
    { name: "Blue", key: "blue", startColor: "#3b82f6", endColor: "#60a5fa", angle: 220 },
    { name: "Slate", key: "slate", startColor: "#64748b", endColor: "#94a3b8", angle: 236 },
    { name: "Indigo", key: "indigo", startColor: "#4f46e5", endColor: "#6366f1", angle: 252 },
    { name: "Purple", key: "purple", startColor: "#6366f1", endColor: "#818cf8", angle: 264 },
    { name: "Violet", key: "violet", startColor: "#7c3aed", endColor: "#a78bfa", angle: 276 },
    { name: "Grape", key: "grape", startColor: "#9333ea", endColor: "#c084fc", angle: 292 },
    { name: "Fuchsia", key: "fuchsia", startColor: "#d946ef", endColor: "#e879f9", angle: 310 },
    { name: "Pink", key: "pink", startColor: "#ec4899", endColor: "#f472b6", angle: 330 },
    { name: "Rose", key: "rose", startColor: "#f43f5e", endColor: "#fb7185", angle: 348 },
  ].sort((a, b) => a.angle - b.angle);

  let originalTheme = document.body.getAttribute("data-color-theme") || "purple";

  const previewTheme = (theme) => {
    document.body.setAttribute("data-color-theme", theme.key);
    selectedColorName.textContent = theme.name;
  };

  const restoreOriginalTheme = () => {
    document.body.setAttribute("data-color-theme", originalTheme);
    const originalObj = themes.find((t) => t.key === originalTheme);
    selectedColorName.textContent = originalObj?.name || "Theme";
  };

  const selectTheme = (theme, path) => {
    colorWheel.querySelectorAll("path").forEach((p) => p.classList.remove("active"));
    path.classList.add("active");
    document.body.setAttribute("data-color-theme", theme.key);
    originalTheme = theme.key;
    localStorage.setItem("colorTheme", theme.key);
    selectedColorName.textContent = theme.name;
  };

  function createColorWheel() {
    const centerX = 150;
    const centerY = 150;
    const outerRadius = 140;
    const innerRadius = 70;
    const anglePerSegment = (2 * Math.PI) / themes.length;

    colorWheel.innerHTML = "";
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    colorWheel.appendChild(defs);

    themes.forEach((theme, index) => {
      const startAngle = index * anglePerSegment - Math.PI / 2;
      const endAngle = (index + 1) * anglePerSegment - Math.PI / 2;

      const x1 = centerX + innerRadius * Math.cos(startAngle);
      const y1 = centerY + innerRadius * Math.sin(startAngle);
      const x2 = centerX + outerRadius * Math.cos(startAngle);
      const y2 = centerY + outerRadius * Math.sin(startAngle);
      const x3 = centerX + outerRadius * Math.cos(endAngle);
      const y3 = centerY + outerRadius * Math.sin(endAngle);
      const x4 = centerX + innerRadius * Math.cos(endAngle);
      const y4 = centerY + innerRadius * Math.sin(endAngle);

      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute(
        "d",
        `M ${x1} ${y1} L ${x2} ${y2} A ${outerRadius} ${outerRadius} 0 0 1 ${x3} ${y3} L ${x4} ${y4} A ${innerRadius} ${innerRadius} 0 0 0 ${x1} ${y1} Z`
      );
      path.setAttribute("fill", `url(#gradient-${theme.key})`);
      path.setAttribute("data-theme", theme.key);
      path.setAttribute("tabindex", "0");
      path.setAttribute("role", "button");
      path.setAttribute("aria-label", `${theme.name} theme`);
      path.style.cursor = "pointer";

      const gradient = document.createElementNS("http://www.w3.org/2000/svg", "linearGradient");
      gradient.setAttribute("id", `gradient-${theme.key}`);
      gradient.setAttribute("x1", "0%");
      gradient.setAttribute("y1", "0%");
      gradient.setAttribute("x2", "100%");
      gradient.setAttribute("y2", "100%");

      const stop1 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
      stop1.setAttribute("offset", "0%");
      stop1.setAttribute("stop-color", theme.startColor);

      const stop2 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
      stop2.setAttribute("offset", "100%");
      stop2.setAttribute("stop-color", theme.endColor);

      gradient.appendChild(stop1);
      gradient.appendChild(stop2);
      defs.appendChild(gradient);

      path.addEventListener("mouseenter", () => previewTheme(theme));
      path.addEventListener("focus", () => previewTheme(theme));
      path.addEventListener("mouseleave", restoreOriginalTheme);
      path.addEventListener("blur", restoreOriginalTheme);
      path.addEventListener("click", () => selectTheme(theme, path));
      path.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectTheme(theme, path);
        }
      });

      if (originalTheme === theme.key) {
        path.classList.add("active");
        selectedColorName.textContent = theme.name;
      }

      colorWheel.appendChild(path);
    });
  }

  createColorWheel();

  pickerToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePopoverPanel("colorPickerPanel", "colorPickerToggle");
  });
}

// ==================== Settings Panel ====================
function initSettingsPanel() {
  const toggle = document.getElementById("settingsToggle");

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePopoverPanel("settingsPanel", "settingsToggle");
  });

  const bindToggle = (id, setter) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("change", () => {
      setter(el.checked);
      saveSettings();
      applySettingsToUI();
    });
  };

  bindToggle("setting24h", (v) => {
    settings.use24h = v;
    updateClock();
  });
  bindToggle("settingSeconds", (v) => {
    settings.showSeconds = v;
    updateClock();
  });
  bindToggle("settingGreeting", (v) => {
    settings.showGreeting = v;
  });
  bindToggle("settingStats", (v) => {
    settings.showStats = v;
  });
  bindToggle("settingReduceMotion", (v) => {
    settings.reduceMotion = v;
  });
  bindToggle("settingBookmarkNewTab", (v) => {
    settings.bookmarkNewTab = v;
    updateBookmarkTargets();
  });
  bindToggle("settingFahrenheit", (v) => {
    settings.useFahrenheit = v;
    fetchWeather(true);
  });
  bindToggle("settingShowQuickLinks", (v) => {
    settings.widgets.quickLinks = v;
  });
  bindToggle("settingShowWeather", (v) => {
    settings.widgets.weather = v;
  });
  bindToggle("settingShowTimer", (v) => {
    settings.widgets.timer = v;
  });
  bindToggle("settingShowQuote", (v) => {
    settings.widgets.quote = v;
  });
  bindToggle("settingShowTasks", (v) => {
    settings.widgets.tasks = v;
  });

  const cityInput = document.getElementById("settingWeatherCity");
  const applyCityBtn = document.getElementById("saveWeatherCityBtn");
  const applyCity = () => {
    settings.weatherCity = cityInput.value.trim();
    saveSettings();
    fetchWeather(true);
  };
  applyCityBtn?.addEventListener("click", applyCity);
  cityInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") applyCity();
  });

  const notifBtn = document.getElementById("enableNotifBtn");
  if (notifBtn) {
    const syncNotifLabel = () => {
      if (!("Notification" in window)) {
        notifBtn.textContent = "Notifications Unsupported";
        notifBtn.disabled = true;
      } else if (Notification.permission === "granted") {
        notifBtn.textContent = "Timer Notifications Enabled";
      } else if (Notification.permission === "denied") {
        notifBtn.textContent = "Notifications Blocked in Browser";
      } else {
        notifBtn.textContent = "Enable Timer Notifications";
      }
    };
    syncNotifLabel();

    notifBtn.addEventListener("click", async () => {
      if ("Notification" in window && Notification.permission === "default") {
        await Notification.requestPermission();
        syncNotifLabel();
      }
    });
  }

  applySettingsToUI();
}

// ==================== Clock, Greeting & Stats ====================
function updateGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
}

function updateClock() {
  const now = new Date();
  const greetingEl = document.getElementById("greeting");
  if (greetingEl) greetingEl.textContent = updateGreeting();

  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  let timeText = "";
  if (settings.use24h) {
    const h24 = String(hours).padStart(2, "0");
    timeText = settings.showSeconds ? `${h24}:${minutes}:${seconds}` : `${h24}:${minutes}`;
  } else {
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    const h12 = String(hours).padStart(2, "0");
    timeText = settings.showSeconds
      ? `${h12}:${minutes}:${seconds} ${ampm}`
      : `${h12}:${minutes} ${ampm}`;
  }

  document.getElementById("clock").textContent = timeText;
  document.getElementById("date").textContent = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function pruneOldStatsKeys(todayKey) {
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const key = localStorage.key(i);
    if (key && key.startsWith("stats_") && key !== todayKey) {
      localStorage.removeItem(key);
    }
  }
}

function initStats() {
  const statsKey = `stats_${new Date().toDateString()}`;
  pruneOldStatsKeys(statsKey);

  const stats = JSON.parse(
    localStorage.getItem(statsKey) || '{"tabs": 0, "searches": 0}'
  );
  stats.tabs++;
  localStorage.setItem(statsKey, JSON.stringify(stats));

  const tabsEl = document.getElementById("tabsOpened");
  const searchesEl = document.getElementById("searchesMade");
  if (tabsEl) tabsEl.textContent = stats.tabs;
  if (searchesEl) searchesEl.textContent = stats.searches;
}

function incrementSearchCount() {
  const statsKey = `stats_${new Date().toDateString()}`;
  const stats = JSON.parse(
    localStorage.getItem(statsKey) || '{"tabs": 0, "searches": 0}'
  );
  stats.searches++;
  localStorage.setItem(statsKey, JSON.stringify(stats));
  const searchesEl = document.getElementById("searchesMade");
  if (searchesEl) searchesEl.textContent = stats.searches;
}

// ==================== Search ====================
const SEARCH_ENGINES = {
  google: { name: "Google", url: "https://www.google.com/search?q=" },
  duckduckgo: { name: "DuckDuckGo", url: "https://duckduckgo.com/?q=" },
  bing: { name: "Bing", url: "https://www.bing.com/search?q=" },
  perplexity: { name: "Perplexity", url: "https://www.perplexity.ai/search?q=" },
  youtube: { name: "YouTube", url: "https://www.youtube.com/results?search_query=" },
};

const SEARCH_BANGS = {
  "!g": "https://www.google.com/search?q=",
  "!ddg": "https://duckduckgo.com/?q=",
  "!b": "https://www.bing.com/search?q=",
  "!p": "https://www.perplexity.ai/search?q=",
  "!yt": "https://www.youtube.com/results?search_query=",
  "!gh": "https://github.com/search?q=",
};

function initSearch() {
  const searchInput = document.getElementById("searchInput");
  const engineBtn = document.getElementById("searchEngineBtn");
  const engineLabel = document.getElementById("searchEngineLabel");
  const engineMenu = document.getElementById("searchEngineMenu");
  const options = engineMenu.querySelectorAll(".engine-option");

  const applyEngine = (key) => {
    const engine = SEARCH_ENGINES[key] || SEARCH_ENGINES.google;
    settings.searchEngine = key in SEARCH_ENGINES ? key : "google";
    saveSettings();
    engineLabel.textContent = engine.name;
    searchInput.placeholder = `Search ${engine.name} or type a URL`;
    options.forEach((opt) => {
      opt.classList.toggle("active", opt.dataset.engine === settings.searchEngine);
    });
  };

  applyEngine(settings.searchEngine);

  engineBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const willOpen = !engineMenu.classList.contains("open");
    closeAllPopovers(willOpen ? "searchEngineMenu" : null);
    engineMenu.classList.toggle("open", willOpen);
    engineBtn.setAttribute("aria-expanded", String(willOpen));
  });

  options.forEach((opt) => {
    opt.addEventListener("click", () => {
      applyEngine(opt.dataset.engine);
      engineMenu.classList.remove("open");
      engineBtn.setAttribute("aria-expanded", "false");
      searchInput.focus();
    });
  });

  searchInput.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const raw = searchInput.value.trim();
    if (!raw) return;

    incrementSearchCount();

    // Check bang prefix (e.g., "!yt lo-fi beats")
    const bangMatch = raw.match(/^(!\w+)\s+(.+)$/);
    if (bangMatch && SEARCH_BANGS[bangMatch[1].toLowerCase()]) {
      const bangUrl = SEARCH_BANGS[bangMatch[1].toLowerCase()];
      window.location.href = `${bangUrl}${encodeURIComponent(bangMatch[2])}`;
      return;
    }

    const fullUrlPattern = /^https?:\/\/\S+$/i;
    const localOrIpPattern =
      /^(?:localhost|\d{1,3}(?:\.\d{1,3}){3})(?::\d+)?(?:\/\S*)?$/i;
    const domainPattern =
      /^(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?(?:\/\S*)?$/i;

    if (fullUrlPattern.test(raw)) {
      window.location.href = raw;
    } else if (localOrIpPattern.test(raw)) {
      window.location.href = `http://${raw}`;
    } else if (domainPattern.test(raw)) {
      window.location.href = `https://${raw}`;
    } else {
      const engine = SEARCH_ENGINES[settings.searchEngine] || SEARCH_ENGINES.google;
      window.location.href = `${engine.url}${encodeURIComponent(raw)}`;
    }
  });

  // "/" or Ctrl/Cmd+K focuses the search bar
  document.addEventListener("keydown", (e) => {
    const activeTag = document.activeElement?.tagName;
    const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA";

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    } else if (e.key === "/" && !isTyping) {
      e.preventDefault();
      searchInput.focus();
    }
  });
}

// ==================== Quote Widget ====================
const FALLBACK_QUOTES = [
  { text: "Simplicity is about subtracting the obvious and adding the meaningful.", author: "John Maeda" },
  { text: "Focus is a matter of deciding what things you are not going to do.", author: "John Carmack" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Well done is better than well said.", author: "Benjamin Franklin" },
  { text: "Small daily improvements over time lead to stunning results.", author: "Robin Sharma" },
];

async function fetchWithTimeout(url, timeoutMs = 5500) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timeoutId);
  }
}

function renderQuote(text, author) {
  document.getElementById("quoteText").textContent = `"${text}"`;
  document.getElementById("quoteAuthor").textContent = `\u2014 ${author || "Unknown"}`;
}

async function fetchQuote(forceRefresh = false) {
  const cacheKey = "quoteCache";
  const ttlMs = 6 * 60 * 60 * 1000;

  if (!forceRefresh) {
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey) || "null");
      if (cached && Date.now() - cached.timestamp < ttlMs && cached.text) {
        renderQuote(cached.text, cached.author);
        return;
      }
    } catch {
      // ignore malformed cache
    }
  }

  let result = null;
  try {
    const data = await fetchWithTimeout("https://zenquotes.io/api/random");
    const quote = Array.isArray(data) ? data[0] : data;
    if (quote?.q) result = { text: quote.q, author: quote.a };
  } catch {
    try {
      const data = await fetchWithTimeout("https://api.quotable.io/random");
      if (data?.content) result = { text: data.content, author: data.author };
    } catch {
      result = FALLBACK_QUOTES[Math.floor(Math.random() * FALLBACK_QUOTES.length)];
    }
  }

  if (result) {
    renderQuote(result.text, result.author);
    localStorage.setItem(
      cacheKey,
      JSON.stringify({ ...result, timestamp: Date.now() })
    );
  }
}

function initQuoteWidget() {
  fetchQuote(false);

  document.getElementById("quoteRefreshBtn")?.addEventListener("click", () => {
    fetchQuote(true);
  });

  const copyBtn = document.getElementById("quoteCopyBtn");
  copyBtn?.addEventListener("click", async () => {
    const q = document.getElementById("quoteText")?.textContent || "";
    const a = document.getElementById("quoteAuthor")?.textContent || "";
    try {
      await navigator.clipboard.writeText(`${q} ${a}`.trim());
      copyBtn.title = "Copied!";
      setTimeout(() => {
        copyBtn.title = "Copy quote";
      }, 1500);
    } catch {
      // clipboard unavailable
    }
  });
}

// ==================== Weather Widget ====================
function renderWeather(data) {
  const tempEl = document.getElementById("weatherTemp");
  const descEl = document.getElementById("weatherDesc");
  const metaEl = document.getElementById("weatherMeta");

  const tempVal = settings.useFahrenheit ? data.tempF : data.tempC;
  const feelsVal = settings.useFahrenheit ? data.feelsF : data.feelsC;
  const unit = settings.useFahrenheit ? "°F" : "°C";

  tempEl.textContent = `${tempVal}${unit}`;
  descEl.textContent = data.desc;
  const parts = [];
  if (data.city) parts.push(data.city);
  if (feelsVal !== undefined) parts.push(`Feels ${feelsVal}${unit}`);
  if (data.humidity !== undefined) parts.push(`${data.humidity}% humidity`);
  metaEl.textContent = parts.join(" · ");
}

async function fetchWeather(forceRefresh = false) {
  const tempEl = document.getElementById("weatherTemp");
  const descEl = document.getElementById("weatherDesc");
  const metaEl = document.getElementById("weatherMeta");
  const city = (settings.weatherCity || "").trim();
  const cacheKey = "weatherCache";
  const ttlMs = 20 * 60 * 1000;

  if (!forceRefresh) {
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey) || "null");
      if (
        cached &&
        cached.queryCity === city &&
        Date.now() - cached.timestamp < ttlMs
      ) {
        renderWeather(cached);
        return;
      }
    } catch {
      // ignore malformed cache
    }
  }

  try {
    const endpoint = city
      ? `https://wttr.in/${encodeURIComponent(city)}?format=j1`
      : "https://wttr.in/?format=j1";
    const data = await fetchWithTimeout(endpoint, 6000);
    const current = data?.current_condition?.[0];
    if (!current) throw new Error("Missing weather data");

    const area = data?.nearest_area?.[0]?.areaName?.[0]?.value || city;
    const payload = {
      queryCity: city,
      city: area,
      tempC: current.temp_C,
      tempF: current.temp_F,
      feelsC: current.FeelsLikeC,
      feelsF: current.FeelsLikeF,
      humidity: current.humidity,
      desc: current.weatherDesc?.[0]?.value || "Clear",
      timestamp: Date.now(),
    };

    localStorage.setItem(cacheKey, JSON.stringify(payload));
    renderWeather(payload);
  } catch {
    tempEl.textContent = "--°";
    descEl.textContent = "Weather unavailable";
    metaEl.textContent = "Offline or timed out — click refresh";
  }
}

function initWeatherWidget() {
  fetchWeather(false);
  document.getElementById("weatherRefreshBtn")?.addEventListener("click", () => {
    fetchWeather(true);
  });
}

// ==================== Focus Timer (Persistent) ====================
const TIMER_MODES = {
  focus: 25 * 60,
  short: 5 * 60,
  long: 15 * 60,
};

const TIMER_STORAGE_KEY = "focusTimerState";
let timerInterval = null;
let timerState = loadTimerState();

function loadTimerState() {
  try {
    const saved = JSON.parse(localStorage.getItem(TIMER_STORAGE_KEY) || "null");
    if (saved && typeof saved.remainingSeconds === "number") {
      return saved;
    }
  } catch {
    // ignore
  }
  return {
    mode: "focus",
    remainingSeconds: TIMER_MODES.focus,
    isRunning: false,
    endTime: null,
  };
}

function saveTimerState() {
  localStorage.setItem(TIMER_STORAGE_KEY, JSON.stringify(timerState));
}

function playTimerChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const start = ctx.currentTime + idx * 0.14;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.42);
    });
  } catch {
    // ignore audio restrictions
  }
}

function renderTimerUI() {
  const display = document.getElementById("timerDisplay");
  const startBtn = document.getElementById("timerStart");
  if (!display || !startBtn) return;

  const mins = Math.floor(timerState.remainingSeconds / 60);
  const secs = timerState.remainingSeconds % 60;
  const formatted = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  display.textContent = formatted;

  document.querySelectorAll(".timer-preset").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mode === timerState.mode);
  });

  if (timerState.isRunning) {
    startBtn.textContent = "Pause";
    document.title = `${formatted} • Focus`;
  } else {
    const defaultDuration = TIMER_MODES[timerState.mode] || TIMER_MODES.focus;
    startBtn.textContent =
      timerState.remainingSeconds < defaultDuration && timerState.remainingSeconds > 0
        ? "Resume"
        : "Start";
    document.title = "New Tab";
  }
}

function tickTimer() {
  if (!timerState.isRunning || !timerState.endTime) return;
  const remaining = Math.max(0, Math.ceil((timerState.endTime - Date.now()) / 1000));
  timerState.remainingSeconds = remaining;

  if (remaining <= 0) {
    clearInterval(timerInterval);
    timerInterval = null;
    timerState.isRunning = false;
    timerState.endTime = null;
    timerState.remainingSeconds = TIMER_MODES[timerState.mode] || TIMER_MODES.focus;
    saveTimerState();
    renderTimerUI();
    playTimerChime();

    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("Focus Timer", { body: "Time is up! Great work!" });
    }
    return;
  }

  renderTimerUI();
}

function initTimer() {
  const startBtn = document.getElementById("timerStart");
  const resetBtn = document.getElementById("timerReset");

  const ensureTicking = () => {
    if (timerInterval) clearInterval(timerInterval);
    if (timerState.isRunning) {
      tickTimer();
      timerInterval = setInterval(tickTimer, 500);
    }
  };

  startBtn.addEventListener("click", () => {
    if (!timerState.isRunning) {
      timerState.isRunning = true;
      timerState.endTime = Date.now() + timerState.remainingSeconds * 1000;
      saveTimerState();
      ensureTicking();
    } else {
      clearInterval(timerInterval);
      timerInterval = null;
      timerState.remainingSeconds = Math.max(
        0,
        Math.ceil((timerState.endTime - Date.now()) / 1000)
      );
      timerState.isRunning = false;
      timerState.endTime = null;
      saveTimerState();
      renderTimerUI();
    }
  });

  resetBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timerState.isRunning = false;
    timerState.endTime = null;
    timerState.remainingSeconds = TIMER_MODES[timerState.mode] || TIMER_MODES.focus;
    saveTimerState();
    renderTimerUI();
  });

  document.querySelectorAll(".timer-preset").forEach((btn) => {
    btn.addEventListener("click", () => {
      clearInterval(timerInterval);
      timerInterval = null;
      const mode = btn.dataset.mode;
      timerState = {
        mode,
        remainingSeconds: TIMER_MODES[mode] || TIMER_MODES.focus,
        isRunning: false,
        endTime: null,
      };
      saveTimerState();
      renderTimerUI();
    });
  });

  window.addEventListener("storage", (e) => {
    if (e.key === TIMER_STORAGE_KEY) {
      timerState = loadTimerState();
      renderTimerUI();
      ensureTicking();
    }
  });

  renderTimerUI();
  ensureTicking();
}

// ==================== Favicons & Quick Links ====================
function getMonogramFallback(title, url) {
  let letter = "?";
  try {
    const clean = (title || new URL(url).hostname.replace(/^www\./, "")).trim();
    if (clean) letter = clean[0].toUpperCase();
  } catch {
    // keep default
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#6366f1"/><text x="12" y="16" text-anchor="middle" font-size="12" font-family="Inter,Arial,sans-serif" font-weight="700" fill="white">${letter}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function getFavicon(url) {
  try {
    const urlObj = new URL(url);
    if (typeof chrome !== "undefined" && chrome.runtime?.id) {
      return `chrome-extension://${chrome.runtime.id}/_favicon/?pageUrl=${encodeURIComponent(
        url
      )}&size=32`;
    }
    return `https://icons.duckduckgo.com/ip3/${urlObj.hostname}.ico`;
  } catch {
    return getMonogramFallback("", url);
  }
}

function createFaviconImg(url, title, className) {
  const img = document.createElement("img");
  img.className = className;
  img.alt = "";
  img.loading = "lazy";
  img.src = getFavicon(url);

  let triedDdg = img.src.includes("icons.duckduckgo.com");
  img.onerror = function () {
    if (!triedDdg) {
      triedDdg = true;
      try {
        const host = new URL(url).hostname;
        this.src = `https://icons.duckduckgo.com/ip3/${host}.ico`;
        return;
      } catch {
        // fall through to monogram
      }
    }
    this.onerror = null;
    this.src = getMonogramFallback(title, url);
  };
  return img;
}

function initQuickLinks() {
  const grid = document.getElementById("quickLinksGrid");
  const popover = document.getElementById("quickLinkPopover");
  const titleInput = document.getElementById("quickLinkTitleInput");
  const urlInput = document.getElementById("quickLinkUrlInput");
  const saveBtn = document.getElementById("saveQuickLinkBtn");
  const cancelBtn = document.getElementById("cancelQuickLinkBtn");

  const DEFAULT_LINKS = [
    { title: "GitHub", url: "https://github.com" },
    { title: "YouTube", url: "https://www.youtube.com" },
    { title: "Gmail", url: "https://mail.google.com" },
    { title: "MDN Docs", url: "https://developer.mozilla.org" },
  ];

  const loadLinks = () => {
    try {
      const saved = JSON.parse(localStorage.getItem("quickLinks") || "null");
      if (Array.isArray(saved)) return saved;
    } catch {
      // ignore
    }
    return null;
  };

  let links = loadLinks();

  const saveLinks = () => {
    localStorage.setItem("quickLinks", JSON.stringify(links));
  };

  const renderLinks = () => {
    grid.innerHTML = "";
    (links || []).forEach((item, index) => {
      const card = document.createElement("a");
      card.className = "quick-link-card";
      card.href = item.url;
      if (settings.bookmarkNewTab) {
        card.target = "_blank";
        card.rel = "noopener noreferrer";
      }

      card.appendChild(createFaviconImg(item.url, item.title, "quick-link-icon"));

      const label = document.createElement("span");
      label.textContent = item.title;
      card.appendChild(label);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "quick-link-remove";
      removeBtn.title = "Remove";
      removeBtn.setAttribute("aria-label", `Remove ${item.title}`);
      removeBtn.textContent = "×";
      removeBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        links.splice(index, 1);
        saveLinks();
        renderLinks();
      });
      card.appendChild(removeBtn);

      grid.appendChild(card);
    });

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "quick-link-add-btn";
    addBtn.textContent = "+ Add";
    addBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeAllPopovers("quickLinkPopover");
      popover.hidden = false;
      titleInput.value = "";
      urlInput.value = "";
      titleInput.focus();
    });
    grid.appendChild(addBtn);
  };

  if (links === null) {
    if (typeof chrome !== "undefined" && chrome.topSites?.get) {
      chrome.topSites.get((sites) => {
        links =
          sites && sites.length > 0
            ? sites.slice(0, 6).map((s) => ({
                title: (s.title || new URL(s.url).hostname).slice(0, 22),
                url: s.url,
              }))
            : [...DEFAULT_LINKS];
        saveLinks();
        renderLinks();
      });
    } else {
      links = [...DEFAULT_LINKS];
      saveLinks();
      renderLinks();
    }
  } else {
    renderLinks();
  }

  const submitQuickLink = () => {
    const title = titleInput.value.trim();
    let url = urlInput.value.trim();
    if (!url) return;
    if (!/^https?:\/\//i.test(url)) url = `https://${url}`;

    try {
      const parsed = new URL(url);
      links.push({
        title: title || parsed.hostname.replace(/^www\./, ""),
        url: parsed.href,
      });
      saveLinks();
      renderLinks();
      popover.hidden = true;
    } catch {
      urlInput.focus();
    }
  };

  saveBtn.addEventListener("click", submitQuickLink);
  cancelBtn.addEventListener("click", () => {
    popover.hidden = true;
  });
  urlInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") submitQuickLink();
  });
}

// ==================== Bookmarks ====================
const EXPANDED_FOLDERS_KEY = "expandedBookmarkFolders";

function getExpandedFolders() {
  try {
    return new Set(JSON.parse(localStorage.getItem(EXPANDED_FOLDERS_KEY) || "[]"));
  } catch {
    return new Set();
  }
}

function saveExpandedFolders(set) {
  localStorage.setItem(EXPANDED_FOLDERS_KEY, JSON.stringify([...set]));
}

function updateBookmarkTargets() {
  document.querySelectorAll(".bookmark-item, .quick-link-card").forEach((a) => {
    if (settings.bookmarkNewTab) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    } else {
      a.removeAttribute("target");
      a.removeAttribute("rel");
    }
  });
}

function createSvgIcon(paths, size = 15, className = "") {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", String(size));
  svg.setAttribute("height", String(size));
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  if (className) svg.setAttribute("class", className);
  svg.innerHTML = paths;
  return svg;
}

function createBookmarkElement(bookmark) {
  const a = document.createElement("a");
  a.href = bookmark.url;
  a.className = "bookmark-item";
  if (settings.bookmarkNewTab) {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }

  a.appendChild(createFaviconImg(bookmark.url, bookmark.title, "bookmark-icon"));

  const title = document.createElement("span");
  title.className = "bookmark-title";
  title.textContent = bookmark.title || bookmark.url;
  a.appendChild(title);

  a.dataset.title = bookmark.title || bookmark.url || "";
  a.dataset.url = bookmark.url || "";
  return a;
}

// Global Bookmark Tooltip
let globalBookmarkTooltip = null;
let activeTooltipAnchor = null;
let tooltipRafId = null;

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function ensureGlobalTooltip() {
  if (globalBookmarkTooltip) return;
  globalBookmarkTooltip = document.createElement("div");
  globalBookmarkTooltip.className = "global-bookmark-tooltip";
  globalBookmarkTooltip.style.display = "none";
  document.body.appendChild(globalBookmarkTooltip);
}

function positionBookmarkTooltip(anchor) {
  if (!globalBookmarkTooltip || globalBookmarkTooltip.style.display === "none") return;
  const rect = anchor.getBoundingClientRect();
  const ttRect = globalBookmarkTooltip.getBoundingClientRect();
  let left = rect.right + 12;
  if (left + ttRect.width > window.innerWidth - 8) {
    left = rect.left - ttRect.width - 12;
  }
  let top = rect.top + (rect.height - ttRect.height) / 2;
  top = Math.max(8, Math.min(top, window.innerHeight - ttRect.height - 8));
  globalBookmarkTooltip.style.left = `${left}px`;
  globalBookmarkTooltip.style.top = `${top}px`;
}

function moveBookmarkTooltip(anchor) {
  if (tooltipRafId) cancelAnimationFrame(tooltipRafId);
  tooltipRafId = requestAnimationFrame(() => {
    tooltipRafId = null;
    positionBookmarkTooltip(anchor);
  });
}

function showBookmarkTooltip(anchor) {
  ensureGlobalTooltip();
  activeTooltipAnchor = anchor;
  const title = escapeHtml(anchor.dataset.title || "");
  const url = escapeHtml(anchor.dataset.url || "");
  globalBookmarkTooltip.innerHTML = `<div class="details-title">${title}</div><div class="details-url">${url}</div>`;
  globalBookmarkTooltip.style.display = "block";
  moveBookmarkTooltip(anchor);
}

function hideBookmarkTooltip() {
  if (!globalBookmarkTooltip) return;
  activeTooltipAnchor = null;
  if (tooltipRafId) {
    cancelAnimationFrame(tooltipRafId);
    tooltipRafId = null;
  }
  globalBookmarkTooltip.style.display = "none";
}

function initBookmarkTooltipDelegation() {
  const container = document.getElementById("bookmarksContainer");
  if (!container || container.dataset.tooltipBound === "true") return;
  container.dataset.tooltipBound = "true";

  container.addEventListener("mouseover", (e) => {
    const anchor = e.target.closest(".bookmark-item");
    if (!anchor || !container.contains(anchor)) return;
    if (activeTooltipAnchor !== anchor) showBookmarkTooltip(anchor);
  });

  container.addEventListener("mouseout", (e) => {
    const fromAnchor = e.target.closest(".bookmark-item");
    if (!fromAnchor || fromAnchor !== activeTooltipAnchor) return;
    const toAnchor = e.relatedTarget?.closest?.(".bookmark-item");
    if (toAnchor !== fromAnchor) hideBookmarkTooltip();
  });

  container.addEventListener("scroll", () => {
    if (activeTooltipAnchor) moveBookmarkTooltip(activeTooltipAnchor);
  });

  window.addEventListener("scroll", () => {
    if (activeTooltipAnchor) moveBookmarkTooltip(activeTooltipAnchor);
  });
  window.addEventListener("resize", () => {
    if (activeTooltipAnchor) moveBookmarkTooltip(activeTooltipAnchor);
  });
}

function unwrapBookmarkRoot(tree) {
  let nodes = tree || [];
  while (nodes.length === 1 && !nodes[0].url && nodes[0].children?.length) {
    const single = nodes[0];
    if (!single.title || single.id === "0" || single.title.toLowerCase() === "bookmarks") {
      nodes = single.children;
    } else {
      break;
    }
  }
  return nodes;
}

function filterBookmarkTree(nodes, query) {
  if (!query) return nodes;
  const q = query.toLowerCase();
  const filtered = [];

  for (const node of nodes) {
    if (node.url) {
      const hay = `${node.title || ""} ${node.url}`.toLowerCase();
      if (hay.includes(q)) filtered.push(node);
    } else if (node.children?.length) {
      const matchingChildren = filterBookmarkTree(node.children, query);
      if (matchingChildren.length > 0) {
        filtered.push({ ...node, children: matchingChildren });
      }
    }
  }
  return filtered;
}

function renderBookmarkNodes(nodes, container, expandedSet, isFiltering) {
  nodes.forEach((node) => {
    if (node.url) {
      container.appendChild(createBookmarkElement(node));
      return;
    }

    if (!node.children || node.children.length === 0) return;

    if (!node.title) {
      renderBookmarkNodes(node.children, container, expandedSet, isFiltering);
      return;
    }

    const folderDiv = document.createElement("div");
    folderDiv.className = "bookmark-folder";

    const folderId = node.id || node.title;
    const isExpanded = isFiltering || expandedSet.has(folderId);

    const folderTitle = document.createElement("button");
    folderTitle.type = "button";
    folderTitle.className = `folder-title${isExpanded ? " expanded" : ""}`;

    folderTitle.appendChild(
      createSvgIcon(
        '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"></path>',
        15,
        "folder-icon"
      )
    );

    const label = document.createElement("span");
    label.className = "folder-label";
    label.textContent = node.title;
    folderTitle.appendChild(label);

    folderTitle.appendChild(
      createSvgIcon('<path d="m9 18 6-6-6-6"></path>', 14, "folder-chevron")
    );

    const folderContent = document.createElement("div");
    folderContent.className = `folder-content${isExpanded ? " expanded" : ""}`;

    const folderInner = document.createElement("div");
    folderInner.className = "folder-content-inner";
    folderContent.appendChild(folderInner);

    folderTitle.addEventListener("click", () => {
      const nextExpanded = !folderContent.classList.contains("expanded");
      folderContent.classList.toggle("expanded", nextExpanded);
      folderTitle.classList.toggle("expanded", nextExpanded);

      if (!isFiltering) {
        if (nextExpanded) expandedSet.add(folderId);
        else expandedSet.delete(folderId);
        saveExpandedFolders(expandedSet);
      }

      if (nextExpanded) {
        setTimeout(() => {
          folderDiv.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 180);
      }
    });

    folderDiv.appendChild(folderTitle);
    folderDiv.appendChild(folderContent);
    container.appendChild(folderDiv);

    renderBookmarkNodes(node.children, folderInner, expandedSet, isFiltering);
  });
}

function initBookmarksSmoothScroll(container) {
  if (!container || container.dataset.smoothScrollBound === "true") return;
  container.dataset.smoothScrollBound = "true";

  let targetScroll = container.scrollTop;
  let currentScroll = container.scrollTop;
  let scrollRafId = null;

  const updateEdgeStates = () => {
    const maxScroll = Math.max(0, container.scrollHeight - container.clientHeight);
    const top = container.scrollTop;
    container.classList.toggle("can-scroll-up", top > 4);
    container.classList.toggle("can-scroll-down", maxScroll - top > 4);
  };

  const animateScroll = () => {
    const diff = targetScroll - currentScroll;
    if (Math.abs(diff) < 0.5) {
      container.scrollTop = targetScroll;
      currentScroll = targetScroll;
      scrollRafId = null;
      updateEdgeStates();
      return;
    }

    currentScroll += diff * 0.18;
    container.scrollTop = currentScroll;
    updateEdgeStates();
    scrollRafId = requestAnimationFrame(animateScroll);
  };

  container.addEventListener(
    "wheel",
    (e) => {
      const maxScroll = container.scrollHeight - container.clientHeight;
      if (maxScroll <= 0 || e.ctrlKey) return;

      const reduced =
        settings.reduceMotion ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      // Only intercept vertical wheel events so smooth momentum applies cleanly
      if (Math.abs(e.deltaY) >= Math.abs(e.deltaX) && e.deltaY !== 0) {
        e.preventDefault();
        if (!scrollRafId) {
          currentScroll = container.scrollTop;
          targetScroll = currentScroll;
        }
        const delta =
          e.deltaMode === 1 ? e.deltaY * 28 : e.deltaMode === 2 ? e.deltaY * 160 : e.deltaY;
        targetScroll = Math.max(0, Math.min(maxScroll, targetScroll + delta));
        if (!scrollRafId) {
          scrollRafId = requestAnimationFrame(animateScroll);
        }
      }
    },
    { passive: false }
  );

  container.addEventListener("scroll", () => {
    if (!scrollRafId) {
      currentScroll = container.scrollTop;
      targetScroll = container.scrollTop;
    }
    updateEdgeStates();
  });

  container.addEventListener("transitionend", updateEdgeStates);
  window.addEventListener("resize", updateEdgeStates);

  // Observe dynamic bookmark list changes (filtering, expanding, loading)
  const observer = new MutationObserver(() => {
    requestAnimationFrame(updateEdgeStates);
  });
  observer.observe(container, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["class"],
  });

  requestAnimationFrame(updateEdgeStates);
}

function loadBookmarks() {
  const container = document.getElementById("bookmarksContainer");
  const searchInput = document.getElementById("bookmarkSearch");
  const clearBtn = document.getElementById("clearBookmarkSearch");
  const collapseAllBtn = document.getElementById("collapseAllBookmarksBtn");

  initBookmarksSmoothScroll(container);

  let rootNodes = [];

  const render = () => {
    const query = searchInput?.value.trim() || "";
    const isFiltering = query.length > 0;
    if (clearBtn) clearBtn.hidden = !isFiltering;

    const expandedSet = getExpandedFolders();
    const nodesToRender = isFiltering
      ? filterBookmarkTree(rootNodes, query)
      : rootNodes;

    container.innerHTML = "";
    renderBookmarkNodes(nodesToRender, container, expandedSet, isFiltering);

    if (container.children.length === 0) {
      container.innerHTML = isFiltering
        ? '<div class="loading">No matching bookmarks</div>'
        : '<div class="loading">No bookmarks found</div>';
    }
  };

  searchInput?.addEventListener("input", render);
  clearBtn?.addEventListener("click", () => {
    searchInput.value = "";
    render();
    searchInput.focus();
  });

  collapseAllBtn?.addEventListener("click", () => {
    saveExpandedFolders(new Set());
    container
      .querySelectorAll(".folder-content.expanded, .folder-title.expanded")
      .forEach((el) => el.classList.remove("expanded"));
  });

  if (typeof chrome === "undefined" || !chrome.bookmarks) {
    container.innerHTML = '<div class="loading">Bookmarks unavailable</div>';
    return;
  }

  chrome.bookmarks.getTree((bookmarkTree) => {
    if (chrome.runtime.lastError) {
      container.innerHTML = '<div class="loading">Unable to load bookmarks</div>';
      return;
    }
    rootNodes = unwrapBookmarkRoot(bookmarkTree);
    render();
  });
}

// ==================== Tasks & Notes Widget ====================
function initWorkspaceWidget() {
  const tabs = document.querySelectorAll('.widget[data-widget="tasks"] .widget-tab');
  const tasksPane = document.getElementById("tasksPane");
  const notesPane = document.getElementById("notesPane");
  const taskInput = document.getElementById("taskInput");
  const addTaskBtn = document.getElementById("addTaskBtn");
  const taskList = document.getElementById("taskList");
  const scratchpad = document.getElementById("scratchpadInput");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      tasksPane.hidden = target !== "tasks";
      notesPane.hidden = target !== "notes";
    });
  });

  let tasks = [];
  try {
    tasks = JSON.parse(localStorage.getItem("dashboardTasks") || "[]");
  } catch {
    tasks = [];
  }

  const saveTasks = () => {
    localStorage.setItem("dashboardTasks", JSON.stringify(tasks));
  };

  const renderTasks = () => {
    taskList.innerHTML = "";
    if (tasks.length === 0) {
      const empty = document.createElement("li");
      empty.className = "task-empty";
      empty.textContent = "No tasks yet. Add one above.";
      taskList.appendChild(empty);
      return;
    }

    tasks.forEach((task, idx) => {
      const li = document.createElement("li");
      li.className = `task-item${task.done ? " done" : ""}`;

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = Boolean(task.done);
      cb.addEventListener("change", () => {
        tasks[idx].done = cb.checked;
        saveTasks();
        renderTasks();
      });

      const span = document.createElement("span");
      span.className = "task-text";
      span.textContent = task.text;

      const del = document.createElement("button");
      del.type = "button";
      del.className = "task-delete";
      del.setAttribute("aria-label", "Delete task");
      del.textContent = "×";
      del.addEventListener("click", () => {
        tasks.splice(idx, 1);
        saveTasks();
        renderTasks();
      });

      li.appendChild(cb);
      li.appendChild(span);
      li.appendChild(del);
      taskList.appendChild(li);
    });
  };

  const addTask = () => {
    const text = taskInput.value.trim();
    if (!text) return;
    tasks.unshift({ text, done: false });
    taskInput.value = "";
    saveTasks();
    renderTasks();
  };

  addTaskBtn.addEventListener("click", addTask);
  taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTask();
  });
  renderTasks();

  scratchpad.value = localStorage.getItem("dashboardNotes") || "";
  scratchpad.addEventListener("input", () => {
    localStorage.setItem("dashboardNotes", scratchpad.value);
  });
}

// ==================== Global Dismissal ====================
function initGlobalDismissal() {
  document.addEventListener("click", (e) => {
    const insidePopover = [
      "colorPickerPanel",
      "colorPickerToggle",
      "settingsPanel",
      "settingsToggle",
      "searchEngineMenu",
      "searchEngineBtn",
      "quickLinkPopover",
    ].some((id) => document.getElementById(id)?.contains(e.target));

    const clickedAddLink = e.target.closest?.(".quick-link-add-btn");
    if (!insidePopover && !clickedAddLink) {
      closeAllPopovers();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllPopovers();
    }
  });
}

// ==================== Initialization ====================
function init() {
  initTheme();
  initColorPicker();
  initSettingsPanel();
  initStats();
  initParticlesAndCursor();

  updateClock();
  setInterval(updateClock, 1000);

  initSearch();
  initQuickLinks();
  initQuoteWidget();
  initWeatherWidget();
  initTimer();
  initWorkspaceWidget();

  initBookmarkTooltipDelegation();
  loadBookmarks();
  initGlobalDismissal();

  document.getElementById("searchInput").focus();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
