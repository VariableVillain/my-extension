# Modern Dashboard New Tab

A visually rich new tab extension that replaces the browser new tab with a modern dashboard. It blends productivity widgets with a dynamic, animated UI.

Author: Bhagabat Mahapatra

## Project Details

- Extension type: New tab override (Manifest V3)
- Tech stack: HTML, CSS, JavaScript
- Entry point: `index.html`
- Manifest: `manifest.json`

## Features

- New tab dashboard UI with glassmorphism styling and animated background
- Live clock and date
- Fast search box with URL detection and Google search fallback
- Bookmarks sidebar with folders and hover tooltips
- Weather widget powered by `wttr.in`
- Inspiration quote widget (ZenQuotes with Quotable fallback)
- Focus timer (25-minute Pomodoro) with pause and reset
- Theme toggle (light/dark) with persistent preference
- Color theme picker with live preview and persistence
- Particle background and cursor glow effects

## Permissions and External Services

- `bookmarks` permission to read browser bookmarks
- Quote API: `https://zenquotes.io` and fallback `https://api.quotable.io`
- Weather API: `https://wttr.in`
- Favicons: `https://icons.duckduckgo.com`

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
