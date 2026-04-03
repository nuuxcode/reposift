<div align="center">

# RepoSift

**Sift through GitHub. Find what matters.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Chrome MV3](https://img.shields.io/badge/Chrome-Manifest_V3-4285F4.svg)](manifest.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6.svg)](tsconfig.json)
[![React](https://img.shields.io/badge/React-19-61dafb.svg)](package.json)

**A Chrome side panel that turns GitHub's cryptic search syntax into visual controls.**

</div>

---

## The Problem

GitHub has 100M+ repositories. Finding what you need is painful:

- **Cryptic syntax** -- `stars:>=100 created:>2026-03-01 language:python fork:only archived:false` -- who remembers all that?
- **The Advanced Search page is a wall** -- 30+ fields, 6 scrollable sections, no presets, no visual feedback
- **No way to spot what's trending** -- "Show me repos created today with 50+ stars" requires manual date math every time
- **Hidden qualifiers** -- `good-first-issues:>2`, `help-wanted-issues:>4`, `pushed:>`, `in:readme` -- most devs don't know these exist
- **No search history** -- GitHub doesn't save complex queries. Close the tab, they're gone

**Open source moves fast.** Tools blow up overnight. You find them weeks late. You shouldn't need to be a syntax expert to stay ahead.

## The Solution

A side panel that lives next to GitHub. No popups that close. No separate tabs.

**Before:** Type `language:python stars:>=100 created:>2026-03-26 topic:ai` from memory.

**After:** Click Python. Click 100 stars. Pick "7 days". Add "ai" topic. Search.

## Features

### Visual Query Builder
- **Date filters** -- quick presets (Today, 1d, 7d, 14d, 30d, 90d) + exact date + ranges, for both `created` and `pushed`
- **Stars & Forks** -- one-click presets (10, 50, 100, 500, 1k) + range mode
- **Language** -- searchable dropdown (48 languages)
- **License** -- 15 licenses (MIT to WTFPL)
- **Owner/Org** -- text input with user/org toggle
- **Topics** -- tag input, comma-separated
- **Advanced** -- fork filter, archived, visibility, search-in (name/description/readme/topics), repo size, good-first-issues, help-wanted
- **Sort** -- stars, forks, updated, help-wanted + asc/desc

### Live Query Preview
Syntax-highlighted preview updates as you type. Click to copy.

### Discovery Presets

| Preset | What it finds |
|--------|--------------|
| **Trending Today** | Created today, 10+ stars |
| **Trending This Week** | Created this week, 50+ stars |
| **New & Popular** | Last 30 days, 100+ stars |
| **Hidden Gems** | 10-100 stars, actively maintained |
| **Active OSS** | 500+ stars, pushed this week |

### Saved Searches
Save filter combos with custom names. Synced across devices.

### Search History
Last 50 searches with timestamps. One-click re-run.

### Keyboard Shortcut
`Cmd+Shift+G` (Mac) / `Ctrl+Shift+G` (Windows/Linux)

## Install

### Chrome Web Store

Coming soon.

### From Source

```bash
git clone https://github.com/nuuxcode/reposift.git
cd reposift
npm install
npm run build
```

Then:

1. Open `chrome://extensions`
2. Enable **Developer mode** (top right)
3. Click **Load unpacked**
4. Select the `dist/` folder
5. Go to any GitHub page, click the extension icon

Side panel opens. Sift. Search. Done.

## Development

```bash
npm install         # dependencies
npm run build       # build to dist/
npm run dev         # dev server
```

After changes: `npm run build`, then reload in `chrome://extensions`.

### Tech Stack

- **React 19** + **TypeScript 5.9** + **Vite 8**
- **Tailwind CSS 4** (GitHub-matching dark theme)
- **Chrome Manifest V3** with Side Panel API
- **chrome.storage.sync** for cross-device sync

### Project Structure

```
src/
  sidepanel/              # React side panel app
    components/           # DateFilter, NumberFilter, LanguageSelect, etc.
    hooks/                # useQueryBuilder, useStorage, useGitHubSearch
    utils/                # Query builder, languages, licenses, presets
  background/             # Service worker
  content/                # Content script for GitHub pages
```

## How It Works

1. Click the extension icon or press `Cmd+Shift+G`
2. Set filters visually
3. Watch the query preview update live
4. Click **Search on GitHub**
5. Save queries via the **Saved** tab

No API tokens. No rate limits. RepoSift constructs URLs and navigates to GitHub search.

## Roadmap

- [ ] Code search, Issues/PR, Commits, Users tabs
- [ ] Reverse-parse: auto-populate from current GitHub search URL
- [ ] Export/import saved searches
- [ ] Firefox and Edge support
- [ ] Trending dashboard across languages
- [ ] Alerts when new repos match saved criteria

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Issues and PRs welcome.

## License

[MIT](LICENSE)
