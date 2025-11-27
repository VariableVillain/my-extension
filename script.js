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
  const colorThemes = document.querySelectorAll(".color-theme");

  pickerToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    pickerPanel.classList.toggle("active");
  });

  document.addEventListener("click", (e) => {
    if (!pickerPanel.contains(e.target) && !pickerToggle.contains(e.target)) {
      pickerPanel.classList.remove("active");
    }
  });

  colorThemes.forEach((theme) => {
    const colorName = theme.getAttribute("data-theme");

    if (document.body.getAttribute("data-color-theme") === colorName) {
      theme.classList.add("active");
    }

    theme.addEventListener("click", () => {
      colorThemes.forEach((t) => t.classList.remove("active"));
      theme.classList.add("active");
      document.body.setAttribute("data-color-theme", colorName);
      localStorage.setItem("colorTheme", colorName);
    });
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

  document.getElementById(
    "clock"
  ).textContent = `${hours}:${minutes}:${seconds} ${ampm}`;

  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  document.getElementById("date").textContent = now.toLocaleDateString(
    "en-US",
    options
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

  try {
    const response = await fetch("https://api.quotable.io/quotes/random");

    if (!response.ok) throw new Error("Network response was not ok");

    const data = await response.json();
    const quote = Array.isArray(data) ? data[0] : data;

    quoteText.textContent = `"${quote.content}"`;
    quoteAuthor.textContent = `— ${quote.author}`;
  } catch (error) {
    const fallbackQuotes = [
      {
        content: "The best way to predict the future is to create it.",
        author: "Peter Drucker",
      },
      {
        content:
          "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        author: "Winston Churchill",
      },
      {
        content: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt",
      },
      {
        content: "The only way to do great work is to love what you do.",
        author: "Steve Jobs",
      },
      {
        content: "In the middle of difficulty lies opportunity.",
        author: "Albert Einstein",
      },
    ];
    const randomQuote =
      fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
    quoteText.textContent = `"${randomQuote.content}"`;
    quoteAuthor.textContent = `— ${randomQuote.author}`;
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
    localStorage.getItem(statsKey) || '{"tabs": 0, "searches": 0}'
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
    localStorage.getItem(statsKey) || '{"tabs": 0, "searches": 0}'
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
    minutes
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
    return `https://www.google.com/s2/favicons?domain=${urlObj.hostname}&sz=32`;
  } catch (e) {
    return 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/></svg>';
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
    this.style.display = "none";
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
          query
        )}`;
      }
    }
  }
}

// ==================== Smooth Scrolling ====================
function enableSmoothScroll() {
  document.querySelectorAll(".sidebar, .widgets-section").forEach((element) => {
    element.style.scrollBehavior = "smooth";
  });
}

// ==================== Initialization ====================
function init() {
  initParticles();
  initCursorGlow();
  initTheme();
  initColorPicker();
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
    .addEventListener("keypress", handleSearch);
  document.getElementById("searchInput").focus();

  if ("Notification" in window && Notification.permission === "default") {
    Notification.requestPermission();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
