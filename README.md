<div align="center">

# GitHub Search Builder

**Stop memorizing GitHub search syntax. Just click.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-green.svg)](manifest.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue.svg)](tsconfig.json)
[![React](https://img.shields.io/badge/React-19-61dafb.svg)](package.json)

</div>

---

## The Problem

GitHub's search is powerful but painful to use:

- **Cryptic syntax** -- `stars:>=100 created:>2026-03-01 language:python fork:only archived:false` -- who remembers all that?
- **The "Advanced Search" page is a wall of text** -- 30+ fields across 6 sections, no quick presets, no visual feedback, you scroll forever
- **No way to discover what's trending** -- Want repos created today with 50+ stars? You need to manually type date math every single time
- **Hidden qualifiers** -- `good-first-issues:>2`, `help-wanted-issues:>4`, `pushed:>`, `in:readme` -- most developers don't even know these exist
- **Zero search history** -- GitHub doesn't save your complex queries. Close the tab and they're gone

**The open source ecosystem moves fast.** Tools blow up overnight and you only find them weeks later. You shouldn't need to be a search syntax expert to stay on top of what's shipping.

## The Solution

A Chrome side panel that turns GitHub's search syntax into visual controls. Lives right next to the page -- no popups that close, no separate tabs.

<!-- TODO: Add demo GIF here -->
<!-- ![Demo](docs/demo.gif) -->

**Before:** Type `language:python stars:>=100 created:>2026-03-26 pushed:>2026-03-30 archived:false topic:ai` from memory.

**After:** Click Python, click "100" stars, pick "7 days", add "ai" topic. Hit search. Done.

## Features

### Visual Query Builder
- **Date filters** with quick presets (Today, 1 day, 7 days, 14 days, 30 days, 90 days) + exact date + date ranges -- for both `created` and `pushed`
- **Stars & Forks** with one-click presets (10, 50, 100, 500, 1k) and range mode
- **Language** searchable dropdown (48 languages)
- **License** selector (15 licenses from MIT to WTFPL)
- **Owner/Org** filter with user/org toggle
- **Topics** tag input (comma-separated or one at a time)
- **Advanced**: fork filter, archived filter, visibility, search-in (name/description/readme/topics), repo size, good-first-issues, help-wanted-issues
- **Sort by** stars, forks, recently updated, help-wanted + asc/desc order

### Live Query Preview
Real-time syntax-highlighted preview of the constructed GitHub query. Click to copy.

### Built-in Discovery Presets

| Preset | What it finds |
|--------|--------------|
| **Trending Today** | Repos created today, 10+ stars |
| **Trending This Week** | Repos created this week, 50+ stars |
| **New & Popular** | Last 30 days, 100+ stars |
| **Hidden Gems** | 10-100 stars, actively maintained |
| **Active OSS** | 500+ stars, pushed this week |

### Saved Searches
Save any filter combination with a custom name. Synced across devices via Chrome Sync.

### Search History
Auto-saves your last 50 searches with timestamps. One-click re-run.

### Keyboard Shortcut
`Cmd+Shift+G` (Mac) / `Ctrl+Shift+G` (Windows/Linux) to toggle the panel.

## Install

### Chrome Web Store

<!-- TODO: Add Chrome Web Store link when published -->
Coming soon.

### From Source

```bash
git clone https://github.com/YOUR_USERNAME/github-search-builder.git
cd github-search-builder
npm install
npm run build
```

Then:

1. Open `chrome://extensions`
2. Enable **Developer mode** (top right)
3. Click **Load unpacked**
4. Select the `dist/` folder
5. Go to any GitHub page and click the extension icon in the toolbar

The side panel opens on the right. Build your query, hit search.

## Development

```bash
npm install         # install dependencies
npm run build       # build to dist/
npm run dev         # dev server (for UI iteration)
```

After changes, run `npm run build` and reload the extension in `chrome://extensions`.

### Tech Stack

- **React 19** + **TypeScript 5.9** + **Vite 8**
- **Tailwind CSS 4** (GitHub-matching dark theme)
- **Chrome Extension Manifest V3** with Side Panel API
- **chrome.storage.sync** for cross-device saved searches

### Project Structure

```
src/
  sidepanel/              # React side panel app
    components/           # DateFilter, NumberFilter, LanguageSelect, etc.
    hooks/                # useQueryBuilder, useStorage, useGitHubSearch
    utils/                # Query builder logic, languages, licenses, presets
  background/             # Service worker
  content/                # Content script for GitHub pages
```

## How It Works

1. Click the extension icon or press `Cmd+Shift+G`
2. Set filters using dropdowns, buttons, and inputs
3. Watch the query preview update in real-time
4. Click **Search on GitHub** -- navigates to GitHub search results
5. Save queries you use often via the **Saved** tab

No API tokens. No rate limits. The extension just constructs search URLs and navigates to them.

## Roadmap

- [ ] Code search, Issues/PR search, Commit search, User search tabs
- [ ] Reverse-parse: auto-populate filters from current GitHub search URL
- [ ] Export/import saved searches as JSON
- [ ] Firefox and Edge support
- [ ] Trending dashboard across languages
- [ ] Alerts: get notified when new repos match your saved criteria

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines. Issues and PRs are welcome.

## License

[MIT](LICENSE)
