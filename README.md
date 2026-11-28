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
- `covers/` — original SVG cover illustrations for the film catalog

## Run locally

From the project folder, start a local web server:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Purpose

WatchNest is a lightweight personal film journal that combines browsing, memory-keeping, and discovery in one compact app. It is especially suited for users who enjoy tracking mood, ratings, and recommendations in a more visual and reflective way.
