# Privacy Policy — RepoSift

**Last updated:** April 3, 2026

## Overview

RepoSift is a Chrome extension that helps you build GitHub search queries visually. It operates entirely within your browser and does not collect, transmit, or store any user data externally.

## Data Collection

RepoSift does **not** collect any of the following:

- Personal information (name, email, address)
- Authentication credentials
- Browsing history
- Financial information
- Location data
- Health information
- User activity or analytics

## Data Storage

RepoSift uses Chrome's local storage API (`chrome.storage.local`) to save:

- **Saved search templates** — search filter configurations you explicitly save
- **Search history** — your 50 most recent search queries

This data is stored **locally on your device only** and is never transmitted to any server. You can clear this data at any time by removing the extension.

## Permissions

| Permission | Purpose |
|---|---|
| `sidePanel` | Renders the extension UI as a Chrome side panel |
| `storage` | Saves search templates and history locally |
| `activeTab` | Detects when you're on a GitHub page to pre-fill context |
| `tabs` | Opens search results in a new tab |
| `https://github.com/*` | Content script reads current repo context |

## Third-Party Services

RepoSift does **not** communicate with any third-party services, APIs, or analytics platforms. All functionality runs locally in your browser.

## Data Sharing

We do not sell, transfer, or share any user data with third parties.

## Changes

If this privacy policy changes, the updated version will be posted here with a new "Last updated" date.

## Contact

For questions about this privacy policy, open an issue at [github.com/nuuxcode/reposift/issues](https://github.com/nuuxcode/reposift/issues).
