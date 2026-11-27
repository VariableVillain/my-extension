# Modern Dashboard New Tab

A visually rich new tab extension that replaces the browser new tab with a modern dashboard. It blends productivity widgets with a dynamic, animated UI.

Author: Bhagabat Mahapatra

## Project Details

- Extension type: New tab override (Manifest V3)
- Tech stack: HTML, CSS, JavaScript
- Entry point: `index.html`
- Manifest: `manifest.json`

## Features

- New tab dashboard UI with glassmorphism styling, dark/light modes, and animated cosmic backdrop
- Hue-sorted 23-theme color wheel with live hover preview, keyboard accessibility, and persistence
- Live clock, greeting, date, daily tab/search counters, and 12h/24h + seconds toggles
- Multi-engine search bar (Google, DuckDuckGo, Bing, Perplexity, YouTube), `!bang` shortcuts, `/` or `Ctrl+K` focus, and accurate URL/localhost detection
- Pinned Quick Links / Speed Dial row seeded from Top Sites with add/remove support
- Bookmarks sidebar with live search filter, persistent folder expansion, Chrome local `_favicon/` support, and hover tooltips
- Weather widget powered by `wttr.in` with caching, °C/°F toggle, custom city support, and offline fallback state
- Inspiration quote widget (ZenQuotes with Quotable & offline fallbacks), caching, refresh, and copy-to-clipboard
- Persistent Focus Timer (25m Focus / 5m / 15m presets) synced across tabs with tab-title countdown, Web Audio chime, and opt-in notifications
- Workspace widget with persistent Tasks checklist and Notes scratchpad
- Settings panel for widgets, clock display, weather, bookmarks behavior, and reduced motion

## Permissions and External Services

- `bookmarks` permission to read browser bookmarks
- `favicon` permission to load cached site favicons locally
- `topSites` permission to seed default quick links
- Quote API: `https://zenquotes.io` and fallback `https://api.quotable.io`
- Weather API: `https://wttr.in`
- Favicon fallback: `https://icons.duckduckgo.com`

## Install (Load Unpacked)

1. Open `chrome://extensions/` (or `edge://extensions/`).
2. Enable Developer mode.
3. Click Load unpacked and select this folder.
4. Open a new tab to see the dashboard.

## Project Structure

```
my-extension/
- index.html
- manifest.json
- script.js
- styles.css
- README.md
```

## Screenshots

Dark theme:
![Dark theme](image.png)

Light theme:
![Light theme](image-1.png)

## Credits

Created and maintained by Bhagabat Mahapatra.
