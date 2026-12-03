# WatchNest

WatchNest is a cinematic diary and watchlist app designed for film lovers who want to keep track of what they’ve watched, rate favorites, and plan what to watch next. The interface presents a warm, editorial-style experience inspired by film journals and mood boards.

## Overview

This app lets users:

- log films they have watched
- add ratings and personal notes
- browse their film diary by month and year
- sort entries by recency, title, or rating
- search the catalog quickly
- build and manage a watchlist
- discover recommendations based on previously watched films

## Features

- Diary view with searchable film entries
- Rating system using star-based scoring
- Personal review notes for each watched film
- Brief, linked critic-review paraphrases beneath film cards
- Embedded trailer player in every film's detail dialog
- Principal cast list in film details, linked to actor biographies on Wikipedia
- Original illustrated cover art for every catalog film
- Calendar-style overview of films by date
- Watchlist management for upcoming titles
- Recommendation panel based on viewing history
- Responsive layout for desktop and mobile screens

## Project structure

- `index.html` — app layout and content structure
- `styles.css` — visual styling and responsive design
- `app.js` — app logic, film data, rendering, filtering, and interactions
- `server.py` — static app server and server-side TMDB search proxy
- `covers/` — original SVG cover illustrations for the film catalog

## Run locally

TMDB setup is optional. The app, diary, and built-in movie collection work without an API key; full-catalog search is available when TMDB is configured. Diary entries remain separate and are only created when you choose a search result and submit its viewing details.

To run without a TMDB key, start the app server from the project folder:

```bash
python3 server.py
```

Then open `http://localhost:8000`. Without TMDB configured, you can still search and log movies from the built-in collection.

### Configure TMDB movie search

1. Create a TMDB account at [themoviedb.org](https://www.themoviedb.org/).
2. Request an API key from **Account Settings → API**. The server expects the TMDB API Key (v3 auth), not a browser-side token.
3. Configure the key as the server environment variable `TMDB_API_KEY`:

   **Local development:** in a terminal, from the project folder, set the variable to your key and start the server:

```bash
export TMDB_API_KEY="paste-your-TMDB-v3-key-here"
python3 server.py
```

   **GitHub Codespaces:** in GitHub, open **Settings → Secrets and variables → Codespaces**, choose **New repository secret**, name it `TMDB_API_KEY`, paste the key as its value, and save. Ensure the secret is available to this repository. Stop and restart the Codespace so the secret is injected into its environment, then start or restart the **Show WatchNest app** task. Adding a Codespaces secret does not expose it in the repository or browser code.

   **GitHub Actions/deployment:** this repository currently has no GitHub Actions workflows or deployment configuration. If you add one, save the value as an encrypted repository or environment secret named `TMDB_API_KEY`, then map that secret to the server process environment; never put the value in workflow files or frontend variables.

The app server reads `TMDB_API_KEY` from its environment and proxies searches to TMDB; it does not send the key to the browser. Search setup errors explain the missing configuration without displaying credentials.

Then open:

```text
http://localhost:8000
```

## Purpose

WatchNest is a lightweight personal film journal that combines browsing, memory-keeping, and discovery in one compact app. It is especially suited for users who enjoy tracking mood, ratings, and recommendations in a more visual and reflective way.
