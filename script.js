// ==================== Theme Toggle ====================
function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "dark";
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
  }

  document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    const currentTheme = document.body.classList.contains("light-mode")
      ? "light"
      : "dark";
    localStorage.setItem("theme", currentTheme);
  });
}

// ==================== Stats Tracking ====================
function initStats() {
  // Get today's date as key
  const today = new Date().toDateString();
  const statsKey = `stats_${today}`;

  // Load or initialize stats
  let stats = JSON.parse(
    localStorage.getItem(statsKey) || '{"tabs": 0, "searches": 0}'
  );

  // Increment tabs opened
  stats.tabs++;
  localStorage.setItem(statsKey, JSON.stringify(stats));

  // Update display
  document.getElementById("tabsOpened").textContent = stats.tabs;
  document.getElementById("searchesMade").textContent = stats.searches;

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
  document.getElementById("searchesMade").textContent = stats.searches;
}

// ==================== Weather Widget ====================
async function fetchWeather() {
  const weatherTemp = document.getElementById("weatherTemp");
  const weatherDesc = document.getElementById("weatherDesc");
  const weatherLocation = document.getElementById("weatherLocation");

  try {
    // Using a free weather API that doesn't require API key
    const response = await fetch("https://wttr.in/?format=j1");

    if (!response.ok) throw new Error("Weather fetch failed");

    const data = await response.json();
    const current = data.current_condition[0];
    const location = data.nearest_area[0];

    weatherTemp.textContent = `${current.temp_C}°C`;
    weatherDesc.textContent = current.weatherDesc[0].value;
    weatherLocation.textContent = `📍 ${location.areaName[0].value}`;
  } catch (error) {
    console.error("Error fetching weather:", error);
    weatherTemp.textContent = "22°C";
    weatherDesc.textContent = "Pleasant";
    weatherLocation.textContent = "📍 Your Location";
  }
}

// ==================== Focus Timer ====================
let timerInterval = null;
let timerSeconds = 25 * 60; // 25 minutes in seconds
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
      // Start timer
      isTimerRunning = true;
      startBtn.textContent = "Pause";
      timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
          timerSeconds--;
          updateTimerDisplay();
        } else {
          // Timer finished
          clearInterval(timerInterval);
          isTimerRunning = false;
          startBtn.textContent = "Start";
          // Optional: Play notification sound or show alert
          new Notification("Focus Timer", { body: "Time is up! Great work!" });
        }
      }, 1000);
    } else {
      // Pause timer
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
function updateClock() {
  const now = new Date();

  // Update clock
  const rawHours = now.getHours();
  const hours12 = rawHours % 12 || 12; // Convert 0 -> 12 for midnight
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  const ampm = rawHours >= 12 ? "PM" : "AM";
  document.getElementById(
    "clock"
  ).textContent = `${hours12}:${minutes}:${seconds} ${ampm}`;

  // Update date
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

  document.getElementById("greeting").textContent = greeting;
}

// ==================== Motivational Quote ====================
async function fetchQuote() {
  const quoteText = document.getElementById("quoteText");
  const quoteAuthor = document.getElementById("quoteAuthor");

  try {
    const response = await fetch("https://api.quotable.io/quotes/random");

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();
    const quote = Array.isArray(data) ? data[0] : data;

    quoteText.textContent = `"${quote.content}"`;
    quoteAuthor.textContent = `— ${quote.author}`;
  } catch (error) {
    console.error("Error fetching quote:", error);
    // Fallback quotes array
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

  return a;
}

function processBookmarks(bookmarkNodes, container, depth = 0) {
  if (depth > 3) return; // Allow more depth for nested folders

  bookmarkNodes.forEach((node) => {
    if (node.url) {
      // It's a bookmark
      container.appendChild(createBookmarkElement(node));
    } else if (node.children && node.children.length > 0) {
      // It's a folder with children
      if (node.title && depth >= 0) {
        // Show all folders including root folders
        const folderDiv = document.createElement("div");
        folderDiv.className = "bookmark-folder";

        const folderTitle = document.createElement("div");
        folderTitle.className = "folder-title";
        folderTitle.textContent = node.title;
        folderTitle.style.cursor = "pointer";

        const folderContent = document.createElement("div");
        folderContent.className = "bookmarks-container";
        folderContent.style.display = "block"; // Show by default

        // Add click to toggle folder
        folderTitle.addEventListener("click", () => {
          if (folderContent.style.display === "none") {
            folderContent.style.display = "block";
            folderTitle.style.opacity = "1";
          } else {
            folderContent.style.display = "none";
            folderTitle.style.opacity = "0.6";
          }
        });

        folderDiv.appendChild(folderTitle);
        folderDiv.appendChild(folderContent);
        container.appendChild(folderDiv);

        // Recursively process children
        processBookmarks(node.children, folderContent, depth + 1);
      } else if (!node.title) {
        // Root node without title, process children directly
        processBookmarks(node.children, container, depth);
      }
    }
  });
}

async function loadBookmarks() {
  const container = document.getElementById("bookmarksContainer");

  // Add a small delay to ensure Chrome APIs are ready
  setTimeout(() => {
    try {
      // Check if chrome.bookmarks API is available
      if (typeof chrome === "undefined" || !chrome.bookmarks) {
        console.warn("Bookmarks API not available");
        container.innerHTML =
          '<div class="loading">Bookmarks unavailable</div>';
        return;
      }

      chrome.bookmarks.getTree((bookmarkTree) => {
        if (chrome.runtime.lastError) {
          console.error("Bookmark error:", chrome.runtime.lastError);
          container.innerHTML =
            '<div class="loading">Unable to load bookmarks</div>';
          return;
        }

        container.innerHTML = "";
        processBookmarks(bookmarkTree, container);

        // If no bookmarks found
        if (container.children.length === 0) {
          container.innerHTML = '<div class="loading">No bookmarks found</div>';
        }
      });
    } catch (error) {
      console.error("Error loading bookmarks:", error);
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
      // Increment search count
      incrementSearchCount();

      // Check if it looks like a URL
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

// ==================== Initialization ====================
function init() {
  // Initialize theme
  initTheme();

  // Initialize stats
  initStats();

  // Update clock immediately and every second
  updateClock();
  setInterval(updateClock, 1000);

  // Update greeting
  updateGreeting();

  // Fetch quote
  fetchQuote();

  // Fetch weather
  fetchWeather();

  // Initialize timer
  initTimer();

  // Load bookmarks
  loadBookmarks();

  // Setup search handler
  document
    .getElementById("searchInput")
    .addEventListener("keypress", handleSearch);

  // Focus search input
  document.getElementById("searchInput").focus();

  // Request notification permission for timer
  if ("Notification" in window && Notification.permission === "default") {
    Notification.requestPermission();
  }
}

// Start the app when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
