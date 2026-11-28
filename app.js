const films = [
  { id: "perfect-days", title: "Perfect Days", year: 2023, director: "Wim Wenders", genre: "Drama", runtime: 124, image: "photo-1470252649378-9c29740c9fa8", tone: "#465b49", synopsis: "Hirayama finds quiet beauty in the rituals of his carefully structured life in Tokyo. A gentle portrait of attention, routine, and the small things that make a day feel whole." },
  { id: "past-lives", title: "Past Lives", year: 2023, director: "Celine Song", genre: "Romance", runtime: 105, image: "photo-1518837695005-2083093ee35b", tone: "#41677a", synopsis: "Two deeply connected childhood friends are wrested apart after one family emigrates from South Korea. Decades later, a week together asks what might have been, and what is." },
  { id: "aftersun", title: "Aftersun", year: 2022, director: "Charlotte Wells", genre: "Drama", runtime: 102, image: "photo-1500530855697-b586d89ba3ee", tone: "#d08651", synopsis: "On a sun-soaked holiday, eleven-year-old Sophie watches her father with the curiosity of a child and the hindsight of an adult. Memory fills in what the camera cannot." },
  { id: "in-the-mood-for-love", title: "In the Mood for Love", year: 2000, director: "Wong Kar-wai", genre: "Romance", runtime: 98, image: "photo-1519608487953-e999c86e7455", tone: "#773d35", synopsis: "In 1960s Hong Kong, two neighbors discover their spouses are having an affair. In the space left by betrayal, an unexpected intimacy takes shape." },
  { id: "moonlight", title: "Moonlight", year: 2016, director: "Barry Jenkins", genre: "Drama", runtime: 111, image: "photo-1518837695005-2083093ee35b", tone: "#285273", synopsis: "Across three chapters of one life, a young man in Miami searches for tenderness, belonging, and the courage to become himself." },
  { id: "grand-budapest", title: "The Grand Budapest Hotel", year: 2014, director: "Wes Anderson", genre: "Comedy", runtime: 99, image: "photo-1518709268805-4e9042af9f23", tone: "#c96d70", synopsis: "A legendary concierge and his young protégé become entangled in a stolen painting, a family fortune, and a changing continent." },
  { id: "portrait-of-a-lady-on-fire", title: "Portrait of a Lady on Fire", year: 2019, director: "Celine Sciamma", genre: "Romance", runtime: 122, image: "photo-1470770841072-f978cf4d019e", tone: "#667a71", synopsis: "On an isolated island in Brittany, an artist is commissioned to paint the portrait of a young woman who refuses to sit for it." },
  { id: "dune-two", title: "Dune: Part Two", year: 2024, director: "Denis Villeneuve", genre: "Sci-Fi", runtime: 166, image: "photo-1509316785289-025f5b846b35", tone: "#c8874c", synopsis: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family." },
  { id: "the-fall", title: "The Fall", year: 2006, director: "Tarsem Singh", genre: "Adventure", runtime: 117, image: "photo-1470252649378-9c29740c9fa8", tone: "#b67c55", synopsis: "In a hospital in 1920s Los Angeles, a stuntman tells a fantastical story to a little girl, and the line between story and reality begins to blur." },
  { id: "before-sunrise", title: "Before Sunrise", year: 1995, director: "Richard Linklater", genre: "Romance", runtime: 101, image: "photo-1500530855697-b586d89ba3ee", tone: "#9c7356", synopsis: "A young American and a French student meet on a train and spend one night wandering Vienna, talking about everything and nothing." },
  { id: "the-wild-robot", title: "The Wild Robot", year: 2024, director: "Chris Sanders", genre: "Animation", runtime: 102, image: "photo-1441974231531-c6227db76b6e", tone: "#63816b", synopsis: "A robot becomes stranded on an uninhabited island and builds an unlikely community with the animals who call it home." },
  { id: "fallen-angels", title: "Fallen Angels", year: 1995, director: "Wong Kar-wai", genre: "Crime", runtime: 99, image: "photo-1519608487953-e999c86e7455", tone: "#684151", synopsis: "Two disconnected stories unfold in neon-lit Hong Kong, following a hitman and the people orbiting his lonely life." }
];

const seedState = {
  watched: {
    "perfect-days": { rating: 5, date: "2026-10-28", review: "A small reminder to pay attention. Let the light in." },
    "past-lives": { rating: 4.5, date: "2026-10-24", review: "The ache of almost, held so gently." },
    aftersun: { rating: 4.5, date: "2026-10-19", review: "Memory is a room you keep walking back into." },
    "in-the-mood-for-love": { rating: 5, date: "2026-10-13", review: "Every frame feels like a secret." },
    moonlight: { rating: 4, date: "2026-10-08", review: "A film that makes softness feel radical." },
    "grand-budapest": { rating: 4, date: "2026-10-02", review: "A lovely, precise little world." }
  },
  watchlist: ["portrait-of-a-lady-on-fire", "dune-two", "the-fall"]
};

const accountsStorageKey = "watchnest-accounts-v1";
const authSessionKey = "watchnest-session-user-v1";
let storageKey = "screenlog-state-v1";
let state = loadState();
let currentView = "calendar";
let currentFilter = "all";
let searchTerm = "";
let sortMode = "recent";
let calendarDate = getLatestWatchedMonth();
let activeFilmId = null;
let draftRating = 0;
let toastTimeout;
let authMode = "login";

const grid = document.querySelector("#film-grid");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#film-dialog");
const dialogContent = document.querySelector("#dialog-content");
const toast = document.querySelector("#toast");
const authScreen = document.querySelector("#auth-screen");
const appShell = document.querySelector("#app-shell");
const imageUrl = (image, width = 520) => `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=85`;

function getLatestWatchedMonth() {
  const latestWatchedDate = Object.values(state.watched)
    .map((entry) => entry.date)
    .filter((date) => /^\d{4}-\d{2}-\d{2}$/.test(date || ""))
    .sort()
    .at(-1);
  return latestWatchedDate
    ? new Date(Number(latestWatchedDate.slice(0, 4)), Number(latestWatchedDate.slice(5, 7)) - 1, 1)
    : new Date(new Date().getFullYear(), new Date().getMonth(), 1);
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && saved.watched && Array.isArray(saved.watchlist)) return saved;
  } catch { /* Start with the sample diary if storage is unavailable. */ }
  return structuredClone(seedState);
}

function persist() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { showToast("Your changes could not be saved in this browser."); }
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

function formatStars(rating) {
  if (!rating) return '<span class="rating-empty">Not rated</span>';
  const full = Math.floor(rating);
  const half = rating % 1 ? "½" : "";
  return `<span aria-label="${rating} out of 5 stars">${"★".repeat(full)}${half}</span>`;
}

function visibleFilms() {
  let list;
  if (currentView === "watchlist") list = films.filter((film) => state.watchlist.includes(film.id));
  else if (currentView === "films") list = films.filter((film) => !state.watched[film.id] && !state.watchlist.includes(film.id));
  else list = films.filter((film) => state.watched[film.id]);

  if (currentView === "diary") {
    if (currentFilter === "rated") list = list.filter((film) => state.watched[film.id]?.rating);
    if (currentFilter === "reviewed") list = list.filter((film) => state.watched[film.id]?.review?.trim());
  }
  if (searchTerm) {
    const query = searchTerm.toLowerCase();
    list = list.filter((film) => `${film.title} ${film.director} ${film.genre} ${film.year}`.toLowerCase().includes(query));
  }
  if (sortMode === "title") list.sort((a, b) => a.title.localeCompare(b.title));
  else if (sortMode === "rating") list.sort((a, b) => (state.watched[b.id]?.rating || 0) - (state.watched[a.id]?.rating || 0));
  else if (currentView === "diary") list.sort((a, b) => (state.watched[b.id]?.date || "").localeCompare(state.watched[a.id]?.date || ""));
  return list;
}

function renderCard(film, index) {
  const entry = state.watched[film.id];
  const isSaved = state.watchlist.includes(film.id);
  const watchedDate = entry?.date
    ? new Intl.DateTimeFormat("en", { month: "short", day: "2-digit", year: "numeric" }).format(new Date(`${entry.date}T12:00:00`))
    : null;
  const diaryMeta = entry
    ? `<div class="diary-entry-meta"><span class="diary-entry-label">WATCHED</span><time datetime="${escapeHtml(entry.date)}">${watchedDate}</time></div>
       ${entry.review?.trim() ? `<p class="diary-note">“${escapeHtml(entry.review.trim())}”</p>` : '<p class="diary-note diary-note-empty">No note yet</p>'}`
    : "";
  return `<article class="film-card" style="animation-delay:${Math.min(index * 35, 245)}ms">
    <div class="poster-wrap" data-open-film="${film.id}" tabindex="0" role="button" aria-label="Open ${escapeHtml(film.title)} details">
      <img class="poster-image" src="${imageUrl(film.image)}" alt="Cinematic landscape for ${escapeHtml(film.title)}" loading="lazy" style="background-color:${film.tone}" />
      <span class="poster-year">${film.year}</span>
      <span class="poster-title">${escapeHtml(film.title)}</span>
      <span class="poster-actions">
        <button class="poster-action ${isSaved ? "is-saved" : ""}" data-toggle-watchlist="${film.id}" aria-label="${isSaved ? "Remove from" : "Add to"} watchlist" title="${isSaved ? "Remove from" : "Add to"} watchlist">${isSaved ? "✓" : "+"}</button>
      </span>
    </div>
    <div class="card-meta"><div><p class="card-title">${escapeHtml(film.title)}</p><p class="card-director">${escapeHtml(film.director)} · ${film.year}</p></div>${entry ? `<span class="rating-stars">${formatStars(entry.rating)}</span>` : ""}</div>
    ${diaryMeta}
  </article>`;
}

function renderFilmCategories(visible) {
  const categories = new Map();
  visible.forEach((film) => {
    const categoryFilms = categories.get(film.genre) || [];
    categoryFilms.push(film);
    categories.set(film.genre, categoryFilms);
  });

  let cardIndex = 0;
  return [...categories.entries()]
    .sort(([first], [second]) => first.localeCompare(second))
    .map(([genre, categoryFilms], categoryIndex) => `<section class="film-category" aria-labelledby="film-category-${categoryIndex}">
      <div class="film-category-heading"><h2 id="film-category-${categoryIndex}">${escapeHtml(genre)}</h2><span>${categoryFilms.length} ${categoryFilms.length === 1 ? "film" : "films"}</span></div>
      <div class="film-category-grid">${categoryFilms.map((film) => renderCard(film, cardIndex++)).join("")}</div>
    </section>`)
    .join("");
}

function render() {
  const titles = { diary: "My film diary", calendar: "My viewing calendar", watchlist: "My watchlist", films: "Discover films" };
  const eyebrow = { diary: "PERSONAL FILM DIARY", calendar: "WATCHED ONE DAY AT A TIME", watchlist: "THE ONES TO COME", films: "NEW TO YOU · BROWSE BY GENRE" };
  document.querySelector("#page-title").innerHTML = `${titles[currentView]}<span class="heading-period">.</span>`;
  document.querySelector("#heading-eyebrow").innerHTML = `${eyebrow[currentView]} <span>•</span> ${calendarDate.getFullYear()}`;
  document.querySelectorAll(".nav-link").forEach((button) => button.classList.toggle("is-active", button.dataset.view === currentView));
  document.querySelector(".page-shell").classList.toggle("is-year-calendar", currentView === "calendar");
  document.querySelector(".page-shell").classList.toggle("is-film-discovery", currentView === "films");
  document.querySelector("#filter-row").hidden = currentView !== "diary";
  document.querySelector(".sort-control").hidden = currentView === "calendar";
  document.querySelector("#calendar-view").hidden = currentView !== "calendar";
  grid.hidden = currentView === "calendar";
  const visible = visibleFilms();
  grid.innerHTML = currentView === "films" ? renderFilmCategories(visible) : visible.map(renderCard).join("");
  emptyState.hidden = currentView === "calendar" || visible.length > 0;
  if (currentView === "films") {
    emptyState.querySelector("h2").textContent = searchTerm ? "No new films found" : "You're all caught up";
    emptyState.querySelector("p").textContent = searchTerm
      ? "Try another search to find a film you haven't watched or saved yet."
      : "Every film in this collection is already in your diary or on your watchlist.";
    emptyState.querySelector(".text-action").hidden = true;
  } else {
    emptyState.querySelector("h2").textContent = "No films here yet";
    emptyState.querySelector("p").textContent = "Try another search, or add a film to your diary.";
    emptyState.querySelector(".text-action").hidden = false;
  }
  document.querySelector("#entry-count").textContent = Object.keys(state.watched).length;
  const monthEntries = Object.values(state.watched).filter((entry) => {
    const [year, month] = (entry.date || "").split("-").map(Number);
    return year === calendarDate.getFullYear() && month === calendarDate.getMonth() + 1;
  });
  document.querySelector("#monthly-watched-count").textContent = String(monthEntries.length).padStart(2, "0");
  document.querySelector("#month-eyebrow").textContent = `YOUR ${new Intl.DateTimeFormat("en", { month: "long" }).format(calendarDate).toUpperCase()}`;
  const daysInMonth = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 0).getDate();
  document.querySelector("#month-stamp").innerHTML = `${monthEntries.length}<span>/</span>${daysInMonth}`;
  const ratings = Object.values(state.watched).map((entry) => entry.rating).filter(Boolean);
  const average = ratings.length ? Math.round((ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length) * 2) / 2 : 0;
  document.querySelector("#average-rating").innerHTML = average ? `${"★".repeat(Math.floor(average))}<i>${average % 1 ? "½" : ""}</i>` : "—";
  renderCalendar();
  renderWatchlistPreview();
  renderRecommendations();
}

function renderCalendar() {
  const year = calendarDate.getFullYear();
  const filmsByDay = new Map();
  films.forEach((film) => {
    const entry = state.watched[film.id];
    if (!entry || !entry.date) return;
    if (searchTerm && !`${film.title} ${film.director} ${film.genre} ${film.year}`.toLowerCase().includes(searchTerm.toLowerCase())) return;
    const dayFilms = filmsByDay.get(entry.date) || [];
    dayFilms.push(film);
    filmsByDay.set(entry.date, dayFilms);
  });

  document.querySelector("#calendar-month-title").textContent = String(year);
  const watchedThisYear = Object.values(state.watched).filter((entry) => entry.date?.startsWith(`${year}-`)).length;
  document.querySelector("#calendar-summary").textContent = `${watchedThisYear} ${watchedThisYear === 1 ? "film" : "films"} watched this year`;
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = Array.from({ length: 12 }, (_, month) => {
    const monthDate = new Date(year, month, 1);
    const monthTitle = new Intl.DateTimeFormat("en", { month: "long" }).format(monthDate);
    const firstWeekday = monthDate.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];
    for (let index = 0; index < firstWeekday; index += 1) {
      cells.push('<div class="year-calendar-day is-empty" aria-hidden="true"></div>');
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const dayFilms = filmsByDay.get(dateKey) || [];
      const filmButtons = dayFilms.map((film) => `<button class="year-calendar-film" data-open-film="${film.id}" title="${escapeHtml(film.title)}">${escapeHtml(film.title)}</button>`).join("");
      cells.push(`<div class="year-calendar-day${dayFilms.length ? " has-films" : ""}" aria-label="${monthTitle} ${day}${dayFilms.length ? `, ${dayFilms.length} ${dayFilms.length === 1 ? "film" : "films"} watched` : ""}">
        <span>${day}</span>${filmButtons}
      </div>`);
    }
    while (cells.length % 7 !== 0) {
      cells.push('<div class="year-calendar-day is-empty" aria-hidden="true"></div>');
    }
    const weeks = [];
    for (let index = 0; index < cells.length; index += 7) {
      weeks.push(`<div class="year-calendar-week">${cells.slice(index, index + 7).join("")}</div>`);
    }
    const monthFilms = monthEntriesFor(year, month)
      .map((entry) => films.find((film) => state.watched[film.id] === entry))
      .filter(Boolean);
    const monthFilmImage = monthFilms[0]
      ? ` style="--month-image:url('${imageUrl(monthFilms[0].image, 520)}')"`
      : "";
    const watchedCount = monthEntriesFor(year, month).length;
    return `<section class="year-calendar-month${monthFilms.length ? " has-viewings" : ""}" aria-label="${monthTitle} ${year}"${monthFilmImage}>
      <h3>${monthTitle}<span class="year-calendar-month-count">${watchedCount} ${watchedCount === 1 ? "movie" : "movies"}</span></h3>
      <div class="year-calendar-weekdays">${weekdays.map((day) => `<span>${day}</span>`).join("")}</div>
      <div class="year-calendar-dates">${weeks.join("")}</div>
    </section>`;
  });
  document.querySelector("#calendar-grid").innerHTML = months.join("");
}

function monthEntriesFor(year, month) {
  return Object.values(state.watched).filter((entry) => {
    const [entryYear, entryMonth] = (entry.date || "").split("-").map(Number);
    return entryYear === year && entryMonth === month + 1;
  });
}

function renderWatchlistPreview() {
  const preview = films.filter((film) => state.watchlist.includes(film.id)).slice(0, 3);
  const target = document.querySelector("#watchlist-preview");
  target.innerHTML = preview.length ? preview.map((film) => `<div class="preview-row"><img src="${imageUrl(film.image, 100)}" alt="" loading="lazy" /><div class="preview-copy"><strong>${escapeHtml(film.title)}</strong><span>${film.year} · ${escapeHtml(film.genre)}</span></div><button class="preview-remove" data-toggle-watchlist="${film.id}" aria-label="Remove ${escapeHtml(film.title)} from watchlist">×</button></div>`).join("") : '<p class="card-director">Your watchlist is clear. Add a film for later.</p>';
}

function getRecommendations() {
  const candidates = new Map();
  const watchedFilms = films
    .filter((film) => state.watched[film.id])
    .map((film) => ({ film, entry: state.watched[film.id] }));

  watchedFilms.forEach(({ film: watchedFilm, entry }) => {
    films.forEach((candidate) => {
      if (state.watched[candidate.id] || candidate.genre !== watchedFilm.genre) return;
      const recommendation = candidates.get(candidate.id) || { film: candidate, matches: 0, score: 0, source: null };
      recommendation.matches += 1;
      recommendation.score += entry.rating || 0;
      if (!recommendation.source || (entry.rating || 0) > (recommendation.source.entry.rating || 0)) {
        recommendation.source = { film: watchedFilm, entry };
      }
      candidates.set(candidate.id, recommendation);
    });
  });

  return [...candidates.values()]
    .sort((a, b) => b.matches - a.matches || b.score - a.score || a.film.title.localeCompare(b.film.title))
    .slice(0, 3);
}

function renderRecommendations() {
  const target = document.querySelector("#recommendations-list");
  const recommendations = getRecommendations();
  target.innerHTML = recommendations.length
    ? recommendations.map(({ film, source }) => `<article class="recommendation-row">
        <img src="${imageUrl(film.image, 120)}" alt="" loading="lazy" />
        <div class="recommendation-copy" data-open-film="${film.id}" tabindex="0" role="button" aria-label="Because you watched ${escapeHtml(source.film.title)}, see ${escapeHtml(film.title)}">
          <span>Because you watched</span>
          <strong>${escapeHtml(source.film.title)}</strong>
          <span class="recommendation-pick">Try ${escapeHtml(film.title)} <span aria-hidden="true">↗</span></span>
        </div>
        <button class="recommendation-add" data-toggle-watchlist="${film.id}" aria-label="Add ${escapeHtml(film.title)} to watchlist" title="Add to watchlist">+</button>
      </article>`).join("")
    : '<p class="recommendation-empty">Log a few films to get recommendations based on what you watch.</p>';
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function readAccounts() {
  const stored = localStorage.getItem(accountsStorageKey);
  if (!stored) return {};
  const accounts = JSON.parse(stored);
  if (!accounts || typeof accounts !== "object" || Array.isArray(accounts)) throw new Error("Saved account data is invalid.");
  return accounts;
}

function passwordHash(password, saltHex) {
  const salt = Uint8Array.from(saltHex.match(/.{2}/g), (byte) => Number.parseInt(byte, 16));
  return crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"])
    .then((key) => crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" }, key, 256))
    .then((bits) => [...new Uint8Array(bits)].map((byte) => byte.toString(16).padStart(2, "0")).join(""));
}

function hashesMatch(first, second) {
  if (first.length !== second.length) return false;
  let difference = 0;
  for (let index = 0; index < first.length; index += 1) difference |= first.charCodeAt(index) ^ second.charCodeAt(index);
  return difference === 0;
}

function enterApp(username) {
  sessionStorage.setItem(authSessionKey, username);
  storageKey = `screenlog-state-v1:${username}`;
  state = loadState();
  calendarDate = getLatestWatchedMonth();
  document.querySelector("#account-name").textContent = username;
  authScreen.hidden = true;
  appShell.hidden = false;
  render();
}

function setAuthMode(mode) {
  authMode = mode;
  const registering = mode === "register";
  document.querySelector("#auth-title").innerHTML = registering
    ? `Make a little room for your films<span class="heading-period">.</span>`
    : `A little space for your film life<span class="heading-period">.</span>`;
  document.querySelector("#auth-submit").innerHTML = `${registering ? "Create account" : "Log in"} <span aria-hidden="true">→</span>`;
  document.querySelector("#auth-form [name='password']").autocomplete = registering ? "new-password" : "current-password";
  document.querySelector("#auth-message").textContent = "";
  document.querySelectorAll("[data-auth-mode]").forEach((button) => {
    const active = button.dataset.authMode === mode;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });
}

async function handleAuthSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const username = new FormData(form).get("username").trim().toLowerCase();
  const password = new FormData(form).get("password");
  const message = document.querySelector("#auth-message");
  message.textContent = "";

  try {
    const accounts = readAccounts();
    if (authMode === "register") {
      if (accounts[username]) {
        message.textContent = "That username already has an account here. Log in instead.";
        return;
      }
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const saltHex = [...salt].map((byte) => byte.toString(16).padStart(2, "0")).join("");
      accounts[username] = { salt: saltHex, passwordHash: await passwordHash(password, saltHex) };
      localStorage.setItem(accountsStorageKey, JSON.stringify(accounts));
    } else {
      const account = accounts[username];
      if (!account || !hashesMatch(await passwordHash(password, account.salt), account.passwordHash)) {
        message.textContent = "That username and password combination wasn’t recognized.";
        return;
      }
    }
    enterApp(username);
  } catch (error) {
    message.textContent = error instanceof DOMException && error.name === "QuotaExceededError"
      ? "There isn’t enough browser storage to create this account."
      : "Account access isn’t available in this browser. Try a modern browser on localhost.";
    console.error("WatchNest account access failed:", error);
  }
}

function toggleWatchlist(id) {
  const film = films.find((item) => item.id === id);
  if (state.watchlist.includes(id)) {
    state.watchlist = state.watchlist.filter((item) => item !== id);
    showToast(`${film.title} removed from your watchlist`);
  } else {
    state.watchlist.unshift(id);
    showToast(`${film.title} added to your watchlist`);
  }
  persist();
  render();
  if (dialog.open && activeFilmId === id) renderFilmDialog(id);
}

function renderFilmDialog(id, mode = "detail") {
  activeFilmId = id;
  const film = films.find((item) => item.id === id);
  const entry = state.watched[id];
  draftRating = entry?.rating || 0;
  const isLogging = mode === "log";
  dialogContent.innerHTML = `<div class="dialog-hero" style="background-image:url('${imageUrl(film.image, 1100)}')"><p class="eyebrow">${film.year} <span>•</span> ${escapeHtml(film.genre.toUpperCase())}</p><h2 id="dialog-title">${escapeHtml(film.title)}</h2></div>
    <div class="dialog-body"><div class="film-facts"><span>${escapeHtml(film.director)}</span><span>${film.runtime} min</span><span>${escapeHtml(film.genre)}</span></div><p class="film-summary">${escapeHtml(film.synopsis)}</p>
    <form class="dialog-form" id="film-form">
      ${!isLogging && !entry ? `<div class="wide"><button class="save-button" type="button" id="start-log-button">＋ Log this film</button></div>` : `<label>Watched on<input name="date" type="date" value="${escapeHtml(entry?.date || new Date().toISOString().slice(0, 10))}" /></label>
      <label>Your rating<button class="dialog-rating" type="button" aria-label="Choose a rating from 1 to 5 stars">${[1, 2, 3, 4, 5].map((star) => `<span data-rating="${star}" class="${draftRating >= star ? "is-rated" : ""}">★</span>`).join("")}</button></label>
      <label class="wide">A note for later<textarea name="review" maxlength="500" placeholder="What stayed with you?">${escapeHtml(entry?.review || "")}</textarea></label>
      <div class="dialog-actions">${entry ? '<button class="remove-button" type="button" id="remove-entry-button">Remove diary entry</button>' : "<span></span>"}<button class="save-button" type="submit">${entry ? "Save changes" : "Add to diary"}</button></div>`}
    </form></div>`;
  dialog.showModal();
}

function openAddFilmDialog() {
  const available = films.filter((film) => !state.watched[film.id]);
  if (!available.length) {
    showToast("You have logged every film in this collection.");
    return;
  }
  dialogContent.innerHTML = `<div class="dialog-hero" style="background:var(--green);min-height:145px;padding-top:51px"><p class="eyebrow">MAKE IT A MEMORY</p><h2 id="dialog-title">Log a film</h2></div><div class="dialog-body"><form class="dialog-form" id="choose-film-form"><label class="wide">Choose a film<select name="film" required>${available.map((film) => `<option value="${film.id}">${escapeHtml(film.title)} (${film.year})</option>`).join("")}</select></label><div class="dialog-actions"><span></span><button class="save-button" type="submit">Continue →</button></div></form></div>`;
  activeFilmId = null;
  dialog.showModal();
}

document.addEventListener("click", (event) => {
  const calendarButton = event.target.closest("[data-calendar-year-offset]");
  if (calendarButton) {
    calendarDate.setFullYear(calendarDate.getFullYear() + Number(calendarButton.dataset.calendarYearOffset));
    render();
    return;
  }
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    currentView = viewButton.dataset.view;
    currentFilter = "all";
    document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("is-selected", chip.dataset.filter === "all"));
    render();
    return;
  }
  const filterButton = event.target.closest("[data-filter]");
  if (filterButton) {
    currentFilter = filterButton.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("is-selected", chip === filterButton));
    render();
    return;
  }
  const toggleButton = event.target.closest("[data-toggle-watchlist]");
  if (toggleButton) {
    event.stopPropagation();
    toggleWatchlist(toggleButton.dataset.toggleWatchlist);
    return;
  }
  const poster = event.target.closest("[data-open-film]");
  if (poster) renderFilmDialog(poster.dataset.openFilm);
  if (event.target.closest("#add-film-button, #empty-add-button")) openAddFilmDialog();
  if (event.target.closest("#watchlist-shortcut")) {
    currentView = "watchlist";
    render();
  }
  if (event.target.closest("#dialog-close")) dialog.close();
  if (event.target.closest("#start-log-button")) renderFilmDialog(activeFilmId, "log");
  if (event.target.closest("#remove-entry-button")) {
    delete state.watched[activeFilmId];
    persist();
    dialog.close();
    render();
    showToast("Diary entry removed");
  }
  const ratingStar = event.target.closest("[data-rating]");
  if (ratingStar) {
    draftRating = Number(ratingStar.dataset.rating);
    document.querySelectorAll("[data-rating]").forEach((star) => star.classList.toggle("is-rated", Number(star.dataset.rating) <= draftRating));
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.id === "choose-film-form") {
    event.preventDefault();
    renderFilmDialog(new FormData(event.target).get("film"), "log");
    return;
  }
  if (event.target.id === "film-form") {
    event.preventDefault();
    const formData = new FormData(event.target);
    const watchedDate = formData.get("date");
    state.watched[activeFilmId] = { rating: draftRating, date: watchedDate, review: formData.get("review").trim() };
    if (/^\d{4}-\d{2}-\d{2}$/.test(watchedDate)) {
      const [year, month] = watchedDate.split("-").map(Number);
      calendarDate = new Date(year, month - 1, 1);
    }
    state.watchlist = state.watchlist.filter((id) => id !== activeFilmId);
    persist();
    dialog.close();
    render();
    showToast("Film added to your diary");
  }
});

document.querySelector("#search-input").addEventListener("input", (event) => {
  searchTerm = event.target.value.trim();
  render();
});
document.querySelector("#sort-select").addEventListener("change", (event) => {
  sortMode = event.target.value;
  render();
});
document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
document.querySelector(".search-box").addEventListener("click", () => document.querySelector("#search-input").focus());
document.querySelector("#auth-form").addEventListener("submit", handleAuthSubmit);
document.querySelectorAll("[data-auth-mode]").forEach((button) => button.addEventListener("click", () => setAuthMode(button.dataset.authMode)));
document.querySelector("#sign-out-button").addEventListener("click", () => {
  sessionStorage.removeItem(authSessionKey);
  appShell.hidden = true;
  authScreen.hidden = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    document.querySelector("#search-input").focus();
  }
  if (event.key === "Enter" && event.target.matches(".poster-wrap[data-open-film]")) renderFilmDialog(event.target.dataset.openFilm);
});

try {
  const sessionUsername = sessionStorage.getItem(authSessionKey);
  if (sessionUsername && readAccounts()[sessionUsername]) enterApp(sessionUsername);
} catch (error) {
  console.error("WatchNest could not restore the browser session:", error);
}