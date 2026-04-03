# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability, please report it responsibly:

1. **Do not** open a public issue
2. Email **cv.bouhlaoui@gmail.com** or use [GitHub's private vulnerability reporting](https://github.com/nuuxcode/github-search-builder/security/advisories/new)
3. Include steps to reproduce and potential impact

We will respond within 48 hours and work with you to address the issue.

## Scope

This extension:
- Runs only on `github.com` pages
- Does not collect any user data
- Does not make API calls -- it only constructs URLs
- Stores saved searches locally via `chrome.storage.sync`
- Has no server-side component
