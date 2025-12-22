# My Extension

A small browser extension built with plain HTML, CSS and JavaScript. This repository contains the minimal files needed to run the extension locally and load it as an unpacked extension in Chromium-based browsers (Chrome, Edge) or Firefox (with minor manifest edits).

**Contents**

- `index.html`: The extension's main HTML file (popup or UI page).
- `manifest.json`: Browser extension manifest describing permissions and entry points.
- `script.js`: JavaScript logic for the extension.
- `styles.css`: Styling for the extension UI.

**Installation (Load Unpacked in Chrome/Edge)**

1. Open your Chromium browser and go to `chrome://extensions/` (or `edge://extensions/`).
2. Enable **Developer mode** (top-right).
3. Click **Load unpacked** and select the `my-extension` folder (the directory that contains `manifest.json`).
4. The extension should now appear in the toolbar. Open the extension UI (popup or page) to verify it works.

**Local Preview (optional)**
If your extension UI page (`index.html`) needs to be tested in a regular browser tab, you can run a simple static server from the project root:

```bash
# Windows (cmd.exe)
python -m http.server 8000
```

Then open `http://localhost:8000/index.html` in your browser.

**Development**

- Edit `script.js`, `styles.css`, and `index.html` as needed.
- After changes, reload the unpacked extension page (`chrome://extensions/`) and click the refresh icon for your extension, or toggle it off and on to reload.

**Project Structure**

```
my-extension/
├─ index.html
├─ manifest.json
├─ script.js
└─ styles.css
```

**Manifest Notes**

- Check `manifest.json` for the extension name, version, and required permissions.
- If the manifest is version 2 and the browser requires v3, update it according to the target browser's docs.

**Troubleshooting**

- If the extension doesn't load: open the extensions page and look for errors flagged under the extension tile.
- If script errors occur: open the browser console in the extension popup or in the background page (via the Extensions page -> "service worker" / "background page").
- Permissions issues: ensure the `manifest.json` lists only the permissions you need.

**Contributing**

- Make edits, test locally by loading unpacked, and submit pull requests if you plan to share or publish this repository.

**License**
This project does not include a license file. Add a `LICENSE` if you intend to open-source this project.

---

If you want, I can also:

- Add a short `README` badge and a `LICENSE` file.
- Open `manifest.json` and extract the extension `name` and `description` into this `README.md` automatically.
- Create a tiny dev script to start a local server and open the popup in a test tab.
