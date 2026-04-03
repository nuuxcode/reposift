# RepoSift — Chrome Web Store Listing

Copy-paste guide for filling out the Chrome Web Store Developer Dashboard.

---

## Fiche Play Store

### Description

```
RepoSift — Sift through GitHub. Find what matters.

Open source moves fast. Tools blow up overnight. By the time you find them, everyone else already has. GitHub has 100M+ repositories, but finding the right ones means typing cryptic search syntax like:

stars:>=100 created:>2026-03-01 language:python fork:only archived:false

Nobody remembers all that. GitHub's Advanced Search page is a wall of 30+ fields you have to scroll through. Most developers don't even know qualifiers like good-first-issues:>2 or pushed:> exist.

RepoSift fixes this. It's a Chrome side panel that turns GitHub search into visual controls.

WHAT YOU GET:

→ Visual Query Builder
  - Date filters with quick presets: Today, 1 day, 7 days, 14 days, 30 days, 90 days
  - Stars & Forks with one-click buttons: 10, 50, 100, 500, 1k
  - Searchable language dropdown (48 languages)
  - License, Owner/Org, Topics filters
  - Advanced: forks, archived, visibility, search-in, repo size
  - Sort by stars, forks, updated, help-wanted

→ Live Query Preview
  Watch the GitHub search syntax build in real-time as you click. Copy with one click.

→ Discovery Presets (one-click)
  - Trending Today: repos created today, 10+ stars
  - Trending This Week: created this week, 50+ stars
  - New & Popular: last 30 days, 100+ stars
  - Hidden Gems: 10-100 stars, actively maintained
  - Active OSS: 500+ stars, pushed this week

→ Saved Searches
  Save any filter combination with a custom name. Synced across all your devices.

→ Search History
  Last 50 searches saved with timestamps. One-click to re-run.

→ Keyboard Shortcut
  Cmd+Shift+G (Mac) / Ctrl+Shift+G (Windows/Linux)

HOW IT WORKS:
1. Click the RepoSift icon or press Cmd+Shift+G
2. Set your filters using dropdowns and buttons
3. Watch the query preview update live
4. Click "Search on GitHub" — done

NO API tokens needed. NO rate limits. RepoSift simply builds search URLs and navigates to GitHub. Your data stays local.

PRIVACY:
- No data collection
- No analytics
- No server calls
- Saved searches stored locally via Chrome Sync
- 100% open source: https://github.com/nuuxcode/reposift

Built for developers who want to stay ahead of what's shipping.
```

### Categorie

```
Developer Tools
```

### Langue

```
English
```

---

## Elements graphiques

All files are in the `store-assets/` folder.

| Field | File | Size |
|-------|------|------|
| Icone du magasin | `icon-128-store.png` | 128 x 128 px |
| Captures d'ecran (required, at least 1) | `screenshot-1280x800.png` | 1280 x 800 px |
| Petite image promotionnelle | `promo-440x280.png` | 440 x 280 px |
| Image promotionnelle en haut de page | `hero-1400x560.png` | 1400 x 560 px |

---

## Champs supplementaires

### URL de la page d'accueil

```
https://github.com/nuuxcode/reposift
```

### URL de l'assistance

```
https://github.com/nuuxcode/reposift/issues
```

### Contenu reserve aux adultes

```
OFF (disabled)
```

---

## Confidentialite (Privacy tab)

### Single purpose description

```
Build GitHub search queries visually using filters, date presets, and saved searches.
```

### Permission justifications

| Permission | Justification |
|------------|---------------|
| `sidePanel` | Displays the RepoSift query builder UI in a side panel |
| `storage` | Saves user's search presets and search history locally |
| `activeTab` | Reads the current tab URL to detect GitHub search pages |
| `tabs` | Navigates the active tab to GitHub search results |

### Host permission justification

| Host | Justification |
|------|---------------|
| `https://github.com/*` | Navigates to GitHub search results with the constructed query |

### Data usage disclosures

- [x] I do not sell or transfer user data to third parties
- [x] I do not use or transfer user data for purposes unrelated to the item's core functionality
- [x] I do not use or transfer user data to determine creditworthiness or for lending purposes

---

## Distribution tab

### Visibility

```
Public
```

### Distribution

```
All regions
```
