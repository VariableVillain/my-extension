// ==================== Particles Animation ====================
function initParticles() {
  const canvas = document.getElementById("particlesCanvas");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const particleCount = 50;

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = Math.random() * 0.5 - 0.25;
      this.speedY = Math.random() * 0.5 - 0.25;
      this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x > canvas.width) this.x = 0;
      if (this.x < 0) this.x = canvas.width;
      if (this.y > canvas.height) this.y = 0;
      if (this.y < 0) this.y = canvas.height;
    }

    draw() {
      ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle) => {
      particle.update();
      particle.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();

  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// ==================== Cursor Glow Effect ====================
function initCursorGlow() {
  const cursorGlow = document.getElementById("cursorGlow");

  document.addEventListener("mousemove", (e) => {
    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";
  });
}

// ==================== Theme Toggle ====================
function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "dark";
  const savedColor = localStorage.getItem("colorTheme") || "purple";

  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
  }

  document.body.setAttribute("data-color-theme", savedColor);

  document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    const currentTheme = document.body.classList.contains("light-mode")
      ? "light"
      : "dark";
    localStorage.setItem("theme", currentTheme);
  });
}

// ==================== Color Theme Picker ====================
function initColorPicker() {
  const pickerToggle = document.getElementById("colorPickerToggle");
  const pickerPanel = document.getElementById("colorPickerPanel");
  const colorWheel = document.getElementById("colorWheel");
  const selectedColorName = document.getElementById("selectedColorName");

  // Define color themes with their data
  const themes = [
    {
      name: "Purple",
      key: "purple",
      startColor: "#6366f1",
      endColor: "#818cf8",
      angle: 270,
    },
    {
      name: "Indigo",
      key: "indigo",
      startColor: "#4f46e5",
      endColor: "#6366f1",
      angle: 285,
    },
    {
      name: "Violet",
      key: "violet",
      startColor: "#7c3aed",
      endColor: "#a78bfa",
      angle: 300,
    },
    {
      name: "Fuchsia",
      key: "fuchsia",
      startColor: "#d946ef",
      endColor: "#e879f9",
      angle: 315,
    },
    {
      name: "Pink",
      key: "pink",
      startColor: "#ec4899",
      endColor: "#f472b6",
      angle: 330,
    },
    {
      name: "Rose",
      key: "rose",
      startColor: "#f43f5e",
      endColor: "#fb7185",
      angle: 345,
    },
    {
      name: "Red",
      key: "red",
      startColor: "#ef4444",
      endColor: "#f87171",
      angle: 0,
    },
    {
      name: "Orange",
      key: "orange",
      startColor: "#f59e0b",
      endColor: "#fbbf24",
      angle: 30,
    },
    {
      name: "Amber",
      key: "amber",
      startColor: "#f59e0b",
      endColor: "#fbbf24",
      angle: 45,
    },
    {
      name: "Lime",
      key: "lime",
      startColor: "#84cc16",
      endColor: "#a3e635",
      angle: 75,
    },
    {
      name: "Green",
      key: "green",
      startColor: "#10b981",
      endColor: "#34d399",
      angle: 120,
    },
    {
      name: "Emerald",
      key: "emerald",
      startColor: "#059669",
      endColor: "#10b981",
      angle: 135,
    },
    {
      name: "Teal",
      key: "teal",
      startColor: "#14b8a6",
      endColor: "#2dd4bf",
      angle: 165,
    },
    {
      name: "Cyan",
      key: "cyan",
      startColor: "#06b6d4",
      endColor: "#22d3ee",
      angle: 180,
    },
    {
      name: "Sky",
      key: "sky",
      startColor: "#0ea5e9",
      endColor: "#38bdf8",
      angle: 195,
    },
    {
      name: "Blue",
      key: "blue",
      startColor: "#3b82f6",
      endColor: "#60a5fa",
      angle: 225,
    },
    {
      name: "Yellow",
      key: "yellow",
      startColor: "#facc15",
      endColor: "#fde047",
      angle: 60,
    },
    {
      name: "Mint",
      key: "mint",
      startColor: "#22c55e",
      endColor: "#86efac",
      angle: 150,
    },
    {
      name: "Aqua",
      key: "aqua",
      startColor: "#22d3ee",
      endColor: "#67e8f9",
      angle: 195,
    },
    {
      name: "Coral",
      key: "coral",
      startColor: "#fb7185",
      endColor: "#fdba74",
      angle: 15,
    },
    {
      name: "Gold",
      key: "gold",
      startColor: "#f59e0b",
      endColor: "#fcd34d",
      angle: 45,
    },
    {
      name: "Slate",
      key: "slate",
      startColor: "#64748b",
      endColor: "#94a3b8",
      angle: 250,
    },
    {
      name: "Grape",
      key: "grape",
      startColor: "#9333ea",
      endColor: "#c084fc",
      angle: 310,
    },
  ];

  // Store the original theme for hover preview
  let originalTheme = document.body.getAttribute("data-color-theme");
  let isPreviewingColor = false;

  // Create color wheel segments
  function createColorWheel() {
    const centerX = 150;
    const centerY = 150;
    const outerRadius = 140;
    const innerRadius = 70;
    const segmentCount = themes.length;
    const anglePerSegment = (2 * Math.PI) / segmentCount;

    colorWheel.innerHTML = "";

    // Create defs element for gradients
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    colorWheel.appendChild(defs);

    themes.forEach((theme, index) => {
      const startAngle = index * anglePerSegment - Math.PI / 2;
      const endAngle = (index + 1) * anglePerSegment - Math.PI / 2;

      // Create path for each segment
      const x1 = centerX + innerRadius * Math.cos(startAngle);
      const y1 = centerY + innerRadius * Math.sin(startAngle);
      const x2 = centerX + outerRadius * Math.cos(startAngle);
      const y2 = centerY + outerRadius * Math.sin(startAngle);
      const x3 = centerX + outerRadius * Math.cos(endAngle);
      const y3 = centerY + outerRadius * Math.sin(endAngle);
      const x4 = centerX + innerRadius * Math.cos(endAngle);
      const y4 = centerY + innerRadius * Math.sin(endAngle);

      const path = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "path",
      );
      const pathData = `
        M ${x1} ${y1}
        L ${x2} ${y2}
        A ${outerRadius} ${outerRadius} 0 0 1 ${x3} ${y3}
        L ${x4} ${y4}
        A ${innerRadius} ${innerRadius} 0 0 0 ${x1} ${y1}
        Z
      `;

      path.setAttribute("d", pathData);
      path.setAttribute("fill", `url(#gradient-${theme.key})`);
      path.setAttribute("data-theme", theme.key);
      path.setAttribute("data-theme-name", theme.name);
      path.style.cursor = "pointer";

      // Create gradient for this segment
      const gradient = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "linearGradient",
      );
      gradient.setAttribute("id", `gradient-${theme.key}`);
      gradient.setAttribute("x1", "0%");
      gradient.setAttribute("y1", "0%");
      gradient.setAttribute("x2", "100%");
      gradient.setAttribute("y2", "100%");

      const stop1 = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "stop",
      );
      stop1.setAttribute("offset", "0%");
      stop1.setAttribute("stop-color", theme.startColor);

      const stop2 = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "stop",
      );
      stop2.setAttribute("offset", "100%");
      stop2.setAttribute("stop-color", theme.endColor);

      gradient.appendChild(stop1);
      gradient.appendChild(stop2);
      defs.appendChild(gradient);

      // Add hover handler for live preview
      path.addEventListener("mouseenter", () => {
        isPreviewingColor = true;
        document.body.setAttribute("data-color-theme", theme.key);
        selectedColorName.textContent = theme.name;
      });

      // Add mouse leave handler to restore original color
      path.addEventListener("mouseleave", () => {
        isPreviewingColor = false;
        document.body.setAttribute("data-color-theme", originalTheme);
        const originalThemeObj = themes.find((t) => t.key === originalTheme);
        selectedColorName.textContent = originalThemeObj?.name || "Theme";
      });

      // Add click handler to confirm selection
      path.addEventListener("click", () => {
        // Remove active class from all paths
        colorWheel
          .querySelectorAll("path")
          .forEach((p) => p.classList.remove("active"));
        path.classList.add("active");

        // Update theme and save as original
        document.body.setAttribute("data-color-theme", theme.key);
        originalTheme = theme.key;
        localStorage.setItem("colorTheme", theme.key);
        selectedColorName.textContent = theme.name;
        isPreviewingColor = false;
      });

      // Check if this is the current theme
      const currentTheme = document.body.getAttribute("data-color-theme");
      if (currentTheme === theme.key) {
        path.classList.add("active");
        selectedColorName.textContent = theme.name;
        originalTheme = theme.key;
      }

      colorWheel.appendChild(path);
    });
  }

  createColorWheel();

  // Toggle panel
  pickerToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    pickerPanel.classList.toggle("active");
    const backgroundPanel = document.getElementById("backgroundPanel");
    if (backgroundPanel) backgroundPanel.classList.remove("active");
  });

  document.addEventListener("click", (e) => {
    if (!pickerPanel.contains(e.target) && !pickerToggle.contains(e.target)) {
      pickerPanel.classList.remove("active");
    }
  });
}

// ==================== Background Effects ====================
function initBackgroundEffects() {
  const backgroundToggle = document.getElementById("backgroundToggle");
  const backgroundPanel = document.getElementById("backgroundPanel");
  const backgroundOptions = document.getElementById("backgroundOptions");
  const backgroundLive = document.getElementById("backgroundLive");

  if (!backgroundToggle || !backgroundPanel || !backgroundOptions) return;

  const savedEffect = localStorage.getItem("bgEffect") || "aurora";
  document.body.setAttribute("data-bg-effect", savedEffect);

  let originalEffect = savedEffect;
  let isPreviewing = false;

  const setActiveOption = (effect) => {
    backgroundOptions
      .querySelectorAll(".background-option")
      .forEach((btn) => btn.classList.remove("active"));
    const activeBtn = backgroundOptions.querySelector(
      `[data-bg-effect="${effect}"]`,
    );
    if (activeBtn) activeBtn.classList.add("active");

    if (backgroundLive) {
      const name =
        activeBtn?.getAttribute("data-bg-name") ||
        activeBtn?.textContent?.trim() ||
        "Background Effects";
      backgroundLive.textContent = name;
    }
  };

  setActiveOption(savedEffect);

  const previewEffect = (effect, name) => {
    if (!effect) return;
    isPreviewing = true;
    document.body.setAttribute("data-bg-effect", effect);
    if (backgroundLive && name) backgroundLive.textContent = name;
  };

  const restoreEffect = () => {
    if (!isPreviewing) return;
    document.body.setAttribute("data-bg-effect", originalEffect);
    isPreviewing = false;
    setActiveOption(originalEffect);
  };

  backgroundToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    backgroundPanel.classList.toggle("active");
    const colorPanel = document.getElementById("colorPickerPanel");
    if (colorPanel) colorPanel.classList.remove("active");
  });

  backgroundOptions.addEventListener("click", (e) => {
    const button = e.target.closest(".background-option");
    if (!button) return;
    const effect = button.getAttribute("data-bg-effect");
    const name = button.getAttribute("data-bg-name");
    if (!effect) return;
    document.body.setAttribute("data-bg-effect", effect);
    localStorage.setItem("bgEffect", effect);
    originalEffect = effect;
    isPreviewing = false;
    setActiveOption(effect);
    if (backgroundLive && name) backgroundLive.textContent = name;
  });

  backgroundOptions.addEventListener("mouseover", (e) => {
    const button = e.target.closest(".background-option");
    if (!button) return;
    const effect = button.getAttribute("data-bg-effect");
    const name = button.getAttribute("data-bg-name");
    previewEffect(effect, name);
  });

  backgroundOptions.addEventListener("mouseleave", () => {
    restoreEffect();
  });

  document.addEventListener("click", (e) => {
    if (
      !backgroundPanel.contains(e.target) &&
      !backgroundToggle.contains(e.target)
    ) {
      backgroundPanel.classList.remove("active");
      restoreEffect();
    }
  });
}

// ==================== Clock & Date ====================
function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours ? hours : 12;
  hours = String(hours).padStart(2, "0");

  document.getElementById("clock").textContent =
    `${hours}:${minutes}:${seconds} ${ampm}`;

  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  document.getElementById("date").textContent = now.toLocaleDateString(
    "en-US",
    options,
  );
}

// ==================== Greeting ====================
function updateGreeting() {
  const hour = new Date().getHours();
  let greeting = "Good Evening";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
  }

  return greeting;
}

// ==================== Quote ====================
async function fetchQuote() {
  const quoteText = document.getElementById("quoteText");
  const quoteAuthor = document.getElementById("quoteAuthor");

  const applyQuote = (text, author) => {
    quoteText.textContent = `"${text}"`;
    quoteAuthor.textContent = `\u2014 ${author || "Unknown"}`;
  };

  const fetchWithTimeout = async (url, timeoutMs = 5000) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error("Network response was not ok");
      return response.json();
    } finally {
      clearTimeout(timeoutId);
    }
  };

  try {
    const data = await fetchWithTimeout("https://zenquotes.io/api/random");
    const quote = Array.isArray(data) ? data[0] : data;
    if (!quote || !quote.q) throw new Error("Quote not found");
    applyQuote(quote.q, quote.a);
  } catch (error) {
    try {
      const data = await fetchWithTimeout("https://api.quotable.io/random");
      if (!data || !data.content) throw new Error("Quote not found");
      applyQuote(data.content, data.author);
    } catch (fallbackError) {
      quoteText.textContent = "Unable to load inspiration right now.";
      quoteAuthor.textContent = "";
    }
  }
}

// ==================== Weather ====================
async function fetchWeather() {
  const weatherTemp = document.getElementById("weatherTemp");
  const weatherDesc = document.getElementById("weatherDesc");

  try {
    const response = await fetch("https://wttr.in/?format=j1");

    if (!response.ok) throw new Error("Weather fetch failed");

    const data = await response.json();
    const current = data.current_condition[0];

    weatherTemp.textContent = `${current.temp_C}°C`;
    weatherDesc.textContent = current.weatherDesc[0].value;
  } catch (error) {
    weatherTemp.textContent = "22°C";
    weatherDesc.textContent = "Pleasant";
  }
}

// ==================== Stats ====================
function initStats() {
  const today = new Date().toDateString();
  const statsKey = `stats_${today}`;

  let stats = JSON.parse(
    localStorage.getItem(statsKey) || '{"tabs": 0, "searches": 0}',
  );
  stats.tabs++;
  localStorage.setItem(statsKey, JSON.stringify(stats));

  // Safely update display only if elements are present (stats widget may be removed)
  const tabsEl = document.getElementById("tabsOpened");
  const searchesEl = document.getElementById("searchesMade");
  if (tabsEl) tabsEl.textContent = stats.tabs;
  if (searchesEl) searchesEl.textContent = stats.searches;

  return stats;
}

function incrementSearchCount() {
  const today = new Date().toDateString();
  const statsKey = `stats_${today}`;
  let stats = JSON.parse(
    localStorage.getItem(statsKey) || '{"tabs": 0, "searches": 0}',
  );
  stats.searches++;
  localStorage.setItem(statsKey, JSON.stringify(stats));
  const searchesEl = document.getElementById("searchesMade");
  if (searchesEl) searchesEl.textContent = stats.searches;
}

// ==================== Timer ====================
let timerInterval = null;
let timerSeconds = 25 * 60;
let isTimerRunning = false;

function updateTimerDisplay() {
  const minutes = Math.floor(timerSeconds / 60);
  const seconds = timerSeconds % 60;
  document.getElementById("timerDisplay").textContent = `${String(
    minutes,
  ).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function initTimer() {
  const startBtn = document.getElementById("timerStart");
  const resetBtn = document.getElementById("timerReset");

  startBtn.addEventListener("click", () => {
    if (!isTimerRunning) {
      isTimerRunning = true;
      startBtn.textContent = "Pause";
      timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
          timerSeconds--;
          updateTimerDisplay();
        } else {
          clearInterval(timerInterval);
          isTimerRunning = false;
          startBtn.textContent = "Start";
          if (
            "Notification" in window &&
            Notification.permission === "granted"
          ) {
            new Notification("Focus Timer", {
              body: "Time is up! Great work!",
            });
          }
        }
      }, 1000);
    } else {
      clearInterval(timerInterval);
      isTimerRunning = false;
      startBtn.textContent = "Resume";
    }
  });

  resetBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    isTimerRunning = false;
    timerSeconds = 25 * 60;
    startBtn.textContent = "Start";
    updateTimerDisplay();
  });

  updateTimerDisplay();
}

// ==================== Bookmarks ====================
function getFavicon(url) {
  try {
    const urlObj = new URL(url);
    // Use DuckDuckGo favicon service as primary (more reliable than Google)
    // Returns a default icon if favicon not found
    return `https://icons.duckduckgo.com/ip3/${urlObj.hostname}.ico`;
  } catch (e) {
    // Fallback to encoded SVG icon if URL is invalid
    return 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"%3E%3Ccircle cx="12" cy="12" r="10"/%3E%3Cpath d="M12 6v6l4 2"/%3E%3C/svg%3E';
  }
}

function createBookmarkElement(bookmark) {
  const a = document.createElement("a");
  a.href = bookmark.url;
  a.className = "bookmark-item";
  a.target = "_blank";
  a.rel = "noopener noreferrer";

  const icon = document.createElement("img");
  icon.src = getFavicon(bookmark.url);
  icon.className = "bookmark-icon";
  icon.alt = "";
  icon.onerror = function () {
    // Replace with SVG fallback icon on error instead of hiding
    this.src =
      'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%236366f1" stroke="%236366f1" stroke-width="2"%3E%3Ccircle cx="12" cy="12" r="10"/%3E%3Ctext x="12" y="16" text-anchor="middle" font-size="8" fill="white" font-family="Arial"%3E%3C/text%3E%3C/svg%3E';
    this.style.display = "block";
  };

  const title = document.createElement("span");
  title.className = "bookmark-title";
  title.textContent = bookmark.title || bookmark.url;

  a.appendChild(icon);
  a.appendChild(title);

  // Store data attrs for tooltip usage and attach hover handlers
  a.dataset.title = bookmark.title || bookmark.url || "";
  a.dataset.url = bookmark.url || "";

  a.addEventListener("mouseenter", () => showBookmarkTooltip(a));
  a.addEventListener("mouseleave", () => hideBookmarkTooltip());
  a.addEventListener("mousemove", () => moveBookmarkTooltip(a));

  return a;
}

// ---------------- Global Bookmark Tooltip ----------------
let globalBookmarkTooltip = null;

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

function showBookmarkTooltip(anchor) {
  ensureGlobalTooltip();
  const title = escapeHtml(anchor.dataset.title || "");
  const url = escapeHtml(anchor.dataset.url || "");
  globalBookmarkTooltip.innerHTML = `<div class="details-title">${title}</div><div class="details-url">${url}</div>`;
  globalBookmarkTooltip.style.display = "block";
  globalBookmarkTooltip.style.opacity = "0";

  // Position on next animation frame after content is rendered
  requestAnimationFrame(() => {
    const rect = anchor.getBoundingClientRect();
    const ttRect = globalBookmarkTooltip.getBoundingClientRect();
    // Preferred: right side of the anchor
    let left = rect.right + 12;
    // If not enough room, place to the left
    if (left + ttRect.width > window.innerWidth - 8) {
      left = rect.left - ttRect.width - 12;
    }
    // Vertically center relative to the anchor
    let top = rect.top + (rect.height - ttRect.height) / 2;
    // Clamp to viewport
    top = Math.max(8, Math.min(top, window.innerHeight - ttRect.height - 8));

    globalBookmarkTooltip.style.left = `${left}px`;
    globalBookmarkTooltip.style.top = `${top}px`;
    globalBookmarkTooltip.style.opacity = "1";
  });
}

function moveBookmarkTooltip(anchor) {
  if (!globalBookmarkTooltip || globalBookmarkTooltip.style.display === "none")
    return;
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

function hideBookmarkTooltip() {
  if (!globalBookmarkTooltip) return;
  globalBookmarkTooltip.style.display = "none";
}

function processBookmarks(bookmarkNodes, container, depth = 0) {
  if (depth > 3) return;

  bookmarkNodes.forEach((node) => {
    if (node.url) {
      container.appendChild(createBookmarkElement(node));
    } else if (node.children && node.children.length > 0) {
      if (node.title && depth >= 0) {
        const folderDiv = document.createElement("div");
        folderDiv.className = "bookmark-folder";

        const folderTitle = document.createElement("div");
        folderTitle.className = "folder-title";
        folderTitle.textContent = node.title;

        const folderContent = document.createElement("div");
        folderContent.className = "folder-content";

        folderTitle.addEventListener("click", () => {
          const isExpanded = folderContent.classList.contains("expanded");
          folderContent.classList.toggle("expanded");
          folderTitle.classList.toggle("expanded");
        });

        folderDiv.appendChild(folderTitle);
        folderDiv.appendChild(folderContent);
        container.appendChild(folderDiv);

        processBookmarks(node.children, folderContent, depth + 1);
      } else if (!node.title) {
        processBookmarks(node.children, container, depth);
      }
    }
  });
}

async function loadBookmarks() {
  const container = document.getElementById("bookmarksContainer");

  setTimeout(() => {
    try {
      if (typeof chrome === "undefined" || !chrome.bookmarks) {
        container.innerHTML =
          '<div class="loading">Bookmarks unavailable</div>';
        return;
      }

      chrome.bookmarks.getTree((bookmarkTree) => {
        if (chrome.runtime.lastError) {
          container.innerHTML =
            '<div class="loading">Unable to load bookmarks</div>';
          return;
        }

        container.innerHTML = "";
        processBookmarks(bookmarkTree, container);

        if (container.children.length === 0) {
          container.innerHTML = '<div class="loading">No bookmarks found</div>';
        }
      });
    } catch (error) {
      container.innerHTML =
        '<div class="loading">Unable to load bookmarks</div>';
    }
  }, 100);
}

// ==================== Search ====================
function handleSearch(e) {
  if (e.key === "Enter") {
    const query = e.target.value.trim();
    if (query) {
      incrementSearchCount();

      const urlPattern = /^(https?:\/\/)|(www\.)/i;
      const domainPattern = /^[\w-]+\.[\w-]+/;

      if (urlPattern.test(query)) {
        window.location.href = query.startsWith("http")
          ? query
          : `https://${query}`;
      } else if (domainPattern.test(query)) {
        window.location.href = `https://${query}`;
      } else {
        window.location.href = `https://www.google.com/search?q=${encodeURIComponent(
          query,
        )}`;
      }
    }
  }
}

// ==================== Smooth Scrolling ====================
function enableSmoothScroll() {
  // Avoid smooth scrolling on the bookmarks sidebar to reduce scroll jank.
  document.querySelectorAll(".widgets-section").forEach((element) => {
    element.style.scrollBehavior = "smooth";
  });
}

// ==================== Initialization ====================
function init() {
  initParticles();
  initCursorGlow();
  initTheme();
  initColorPicker();
  initBackgroundEffects();
  initStats();
  enableSmoothScroll();

  updateClock();
  setInterval(updateClock, 1000);

  fetchQuote();
  fetchWeather();
  initTimer();
  loadBookmarks();

  document
    .getElementById("searchInput")
    .addEventListener("keydown", handleSearch);
  document.getElementById("searchInput").focus();
  // Do not auto-request notification permission on load to avoid browser prompts.
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}


