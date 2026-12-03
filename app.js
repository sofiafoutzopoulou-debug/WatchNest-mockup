const films = [
  { id: "perfect-days", title: "Perfect Days", year: 2023, director: "Wim Wenders", genre: "Drama", runtime: 124, cover: "covers/perfect-days.svg", tone: "#465b49", trailer: "QzZBbX5A1FA", synopsis: "Hirayama finds quiet beauty in the rituals of his carefully structured life in Tokyo. A gentle portrait of attention, routine, and the small things that make a day feel whole." },
  { id: "past-lives", title: "Past Lives", year: 2023, director: "Celine Song", genre: "Romance", runtime: 105, cover: "covers/past-lives.svg", tone: "#41677a", trailer: "kA244xewjcI", synopsis: "Two deeply connected childhood friends are wrested apart after one family emigrates from South Korea. Decades later, a week together asks what might have been, and what is." },
  { id: "aftersun", title: "Aftersun", year: 2022, director: "Charlotte Wells", genre: "Drama", runtime: 102, cover: "covers/aftersun.svg", tone: "#d08651", trailer: "vXKcWRu8K_U", synopsis: "On a sun-soaked holiday, eleven-year-old Sophie watches her father with the curiosity of a child and the hindsight of an adult. Memory fills in what the camera cannot." },
  { id: "in-the-mood-for-love", title: "In the Mood for Love", year: 2000, director: "Wong Kar-wai", genre: "Romance", runtime: 98, cover: "covers/in-the-mood-for-love.svg", tone: "#773d35", trailer: "m8GuedsQnWQ", synopsis: "In 1960s Hong Kong, two neighbors discover their spouses are having an affair. In the space left by betrayal, an unexpected intimacy takes shape." },
  { id: "moonlight", title: "Moonlight", year: 2016, director: "Barry Jenkins", genre: "Drama", runtime: 111, cover: "covers/moonlight.svg", tone: "#285273", trailer: "9NJj12tJzqc", synopsis: "Across three chapters of one life, a young man in Miami searches for tenderness, belonging, and the courage to become himself." },
  { id: "grand-budapest", title: "The Grand Budapest Hotel", year: 2014, director: "Wes Anderson", genre: "Comedy", runtime: 99, cover: "covers/grand-budapest.svg", tone: "#c96d70", trailer: "1Fg5iWmQjwk", synopsis: "A legendary concierge and his young protégé become entangled in a stolen painting, a family fortune, and a changing continent." },
  { id: "portrait-of-a-lady-on-fire", title: "Portrait of a Lady on Fire", year: 2019, director: "Celine Sciamma", genre: "Romance", runtime: 122, cover: "covers/portrait-of-a-lady-on-fire.svg", tone: "#667a71", trailer: "R-fQPTwma9o", synopsis: "On an isolated island in Brittany, an artist is commissioned to paint the portrait of a young woman who refuses to sit for it." },
  { id: "dune-two", title: "Dune: Part Two", year: 2024, director: "Denis Villeneuve", genre: "Sci-Fi", runtime: 166, cover: "covers/dune-two.svg", tone: "#c8874c", trailer: "Way9Dexny3w", synopsis: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family." },
  { id: "the-fall", title: "The Fall", year: 2006, director: "Tarsem Singh", genre: "Adventure", runtime: 117, cover: "covers/the-fall.svg", tone: "#b67c55", trailer: "OTn5XUFP_iA", synopsis: "In a hospital in 1920s Los Angeles, a stuntman tells a fantastical story to a little girl, and the line between story and reality begins to blur." },
  { id: "before-sunrise", title: "Before Sunrise", year: 1995, director: "Richard Linklater", genre: "Romance", runtime: 101, cover: "covers/before-sunrise.svg", tone: "#9c7356", trailer: "6MUcuqbGTxc", synopsis: "A young American and a French student meet on a train and spend one night wandering Vienna, talking about everything and nothing." },
  { id: "the-wild-robot", title: "The Wild Robot", year: 2024, director: "Chris Sanders", genre: "Animation", runtime: 102, cover: "covers/the-wild-robot.svg", tone: "#63816b", trailer: "67vbA5ZJdKQ", synopsis: "A robot becomes stranded on an uninhabited island and builds an unlikely community with the animals who call it home." },
  { id: "fallen-angels", title: "Fallen Angels", year: 1995, director: "Wong Kar-wai", genre: "Crime", runtime: 99, cover: "covers/fallen-angels.svg", tone: "#684151", trailer: "uxaT19BlH0M", synopsis: "Two disconnected stories unfold in neon-lit Hong Kong, following a hitman and the people orbiting his lonely life." }
];

const filmCast = {
  "perfect-days": ["Koji Yakusho", "Tokio Emoto", "Aoi Yamada", "Min Tanaka"],
  "past-lives": ["Greta Lee", "Teo Yoo", "John Magaro"],
  aftersun: ["Paul Mescal", "Frankie Corio", "Celia Rowlson-Hall", "Sally Messham"],
  "in-the-mood-for-love": ["Tony Leung Chiu-wai", "Maggie Cheung", "Rebecca Pan", "Lai Chen"],
  moonlight: ["Trevante Rhodes", "André Holland", "Janelle Monáe", "Ashton Sanders", "Alex Hibbert", "Mahershala Ali", "Naomie Harris"],
  "grand-budapest": ["Ralph Fiennes", "Tony Revolori", "F. Murray Abraham", "Adrien Brody", "Willem Dafoe", "Saoirse Ronan", "Jeff Goldblum", "Bill Murray", "Edward Norton"],
  "portrait-of-a-lady-on-fire": ["Noémie Merlant", "Adèle Haenel", "Luàna Bajrami", "Valeria Golino"],
  "dune-two": ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson", "Javier Bardem", "Austin Butler", "Florence Pugh", "Josh Brolin", "Christopher Walken", "Dave Bautista"],
  "the-fall": ["Lee Pace", "Catinca Untaru", "Justine Waddell", "Daniel Caltagirone", "Leo Bill", "Robin Smith"],
  "before-sunrise": ["Ethan Hawke", "Julie Delpy", "Andrea Eckert", "Hanno Pöschl", "Erni Mangold"],
  "the-wild-robot": ["Lupita Nyong'o", "Pedro Pascal", "Kit Connor", "Bill Nighy", "Stephanie Hsu", "Mark Hamill", "Matt Berry", "Ving Rhames", "Catherine O'Hara"],
  "fallen-angels": ["Leon Lai", "Michelle Reis", "Takeshi Kaneshiro", "Charlie Yeung", "Karen Mok"]
};
const actorWikipediaPages = {
  "Catinca Untaru": "https://ro.wikipedia.org/wiki/Catinca_Untaru"
};
const actorWikipediaUrl = (actor) => actorWikipediaPages[actor] || `https://en.wikipedia.org/wiki/${encodeURIComponent(actor.replace(/ /g, "_"))}`;

const criticReviews = {
  "perfect-days": [
    { summary: "Finds spiritual weight in a cleaner’s careful routine, treating daily gestures as a quiet form of attention.", publication: "RogerEbert.com", url: "https://news.google.com/rss/articles/CBMickFVX3lxTE5Wa0NqS0lsd2FNelNWRVA3U3lGZUpEemY0aGd4WFZnd2NtVVlGcEhGR2dhNnhTYVMyOUVuc0Y1STZGb1ZiY3EtWGN1bE9JV2FmUXVVOTFSNGc0S09pQl85TUxwWlJrMnRSUlRiSGF6UlBlUQ?oc=5" },
    { summary: "Frames Hirayama’s habits as a fragile refuge, where small pleasures coexist with loneliness and social change.", publication: "The New York Times", url: "https://news.google.com/rss/articles/CBMidEFVX3lxTE1hZFptSVJEMFNHbGhMUTEyLWVfdDJRZGNXMExFV05YNzN3NDJDMU5uLWZZZWR2YUtQaDl4Wm9iVG5JWTlJY2s4TUdJTkxEVkJacllxMWluc3VFdEdiXzZxSGoySzJwenBKTE8zekZWcnFYWHpu?oc=5" }
  ],
  "past-lives": [
    { summary: "Reads Nora’s reunion through choices and imagined alternate lives, letting time and migration shape the romance.", publication: "The New York Times", url: "https://news.google.com/rss/articles/CBMickFVX3lxTE4ySDNscjNBUWpzM1RqNDAzYm1nNzBrbDBHQlg0S0Z5bzZBTUFoZWMwaGFzNF9RZVhPSjVJVXc4cUhIYzN5RWxuZmJCb3BwOTl0VmREMGdpWnJuRWtZZU9KUElhUjhfY3A2TnZaeThPSmRfQQ?oc=5" },
    { summary: "Highlights the film’s aching restraint, turning a reunion into a reflection on love, identity, and time.", publication: "NPR", url: "https://news.google.com/rss/articles/CBMigwFBVV95cUxPeU1Ob0Q3b3JheE1tZFhKTlBuSzJFcF91Um9ZMWZyU2tjZTNhQkJYM0N2M3pyQVh0MXJJZmVYYUkxanNqVTQ3dmNfX2FiOUtiaGlhdkdOS19hOUkxZjhoTFFON3JQSzJ5ZWxkQTFPdWE3VENiWmpmZWFEbXNTZU83aFRlRQ?oc=5" }
  ],
  aftersun: [
    { summary: "Sees a daughter’s memory as the film’s form, allowing tenderness and unease to surface gradually.", publication: "The New York Times", url: "https://news.google.com/rss/articles/CBMib0FVX3lxTE5JYjNaUlZZMTZ5WXlyWkpDay1fcWprWEoxRlN4aFFVTlFQdUNaR1hRZ1I5b25RdVM2cEVTc25sdDFWYzJockp5VDNTVGNGNmI5QnljQi1TZkFYS0hkcVRlN21RM1pjYTN5Zm0zcFYybw?oc=5" },
    { summary: "Praises Charlotte Wells’s delicate portrait of a father and daughter, and the emotional mystery between them.", publication: "RogerEbert.com", url: "https://news.google.com/rss/articles/CBMibkFVX3lxTE0wZnIxZzFpNXdUSTFSR0FGcy1tN2pRTk9fYTdVcXRvVEZFWjBmRlR4cGc4UHpsWjNzQ01PS09Ueld3X1RLVzl4ZWlyWnNDaWRveEhuRURnMmpiZU9vbkpqbm1YeFdkMEVnQWlyX293?oc=5" }
  ],
  "in-the-mood-for-love": [
    { summary: "Notes how controlled framing, color, and repetition make desire feel intimate yet unreachable.", publication: "Deep Focus Review", url: "https://news.google.com/rss/articles/CBMic0FVX3lxTFB4NmxJNkJ1SC1YSkRTTE1RZTc5cUpFeWI4QnBnZ2dObHRFMTBUSzFVRjNRWTFpYnNzVXdaOGtINGRJY2VFWlR5RTNNT2FqRFIzLVdteTV1LUVyY0R5NXpkdkY0OC1faUFtSVdKYXlPTkhkZ2s?oc=5" },
    { summary: "Emphasizes the film’s hypnotic mood, using restraint and recurring motifs instead of a conventional romantic payoff.", publication: "Reelviews", url: "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE96MnBjN0xmNGxSbWdPN29NTW1hSHlXamQ0aHZBeEc5RzVyY2ZQdlFnVXRISkdnYzhRX2JoSnRJVDFUQ1FMc3BmOVlWTHVfR2JlVFlOeGhsR0hkaE80czkxbFN5WXZ4Y3c?oc=5" }
  ],
  moonlight: [
    { summary: "Celebrates a visually lyrical coming-of-age portrait that gives its central character room for vulnerability.", publication: "RogerEbert.com", url: "https://news.google.com/rss/articles/CBMiXkFVX3lxTE5pU29UZjdqT01ReEhFV1J1RFpNbWVUaWhuZS1nUHF6WHhkRWt1RlpadTB1cENXRmlYNnQyS3hFTFd0MTB3cjhYVFQ1MlF5U1BILXVyd3lUUENqTGFDMEE?oc=5" },
    { summary: "Sees the film as a tender story of love and identity, shaped by community and the passage of time.", publication: "The Guardian", url: "https://news.google.com/rss/articles/CBMie0FVX3lxTE1ORTRJbUVnZzdpUVRKamxkT0dPV2RaNUtJNDVNcUVOdW0yd2lMaldRM0o2emNZcUNubmxBUFNfMUxnWnZmaGFSWHd0QWtxVU90VUVGYkpIcXVTR19jbEpEUE5qeDVvWktxdTRMcFFzWjRxcTRzV1lzbUhZWQ?oc=5" }
  ],
  "grand-budapest": [
    { summary: "Admires the playful construction and precise performances, while noting the melancholy beneath the comic adventure.", publication: "RogerEbert.com", url: "https://news.google.com/rss/articles/CBMickFVX3lxTE92Ujg1TVFZdWNqMFRKUTQ2LVBZQjVkWk4zRUdEMVBqb0VPYmJWZ0paLXlvNktTem5wWXV1cFI1dEhUcTdjaHZEdjU0T05PZ0dUak5jSWRaZ3pYSklPaDh6R0k4SC1GNUdRYjROQ2ZiMXRBUQ?oc=5" },
    { summary: "Highlights the elaborate storybook design and wit, with a bittersweet note running through the confection.", publication: "The Guardian", url: "https://news.google.com/rss/articles/CBMikwFBVV95cUxONllCYmR2c2J3MkRqSlRzQU41UktGejFGX3JEY2tHSkdLbDB6OFNJOU1XWGFRUVRwTUFEaW50VlY3cTNtOHlSRnRtMi1OXzNOWHlGNVNlUDRZYXp5QjB5MUdCTXpVZWNBRy1PQVJsVEtxUDM5Q3A4T053dTBIYTlOT2RHY21zR2VRTU55UldReU12SFE?oc=5" }
  ],
  "portrait-of-a-lady-on-fire": [
    { summary: "Focuses on the women’s gaze and mutual attention, finding romance in observation rather than possession.", publication: "The Guardian", url: "https://news.google.com/rss/articles/CBMimAFBVV95cUxQMjMzWVJZNUxWVTQwUmtSMThtVGxwb0F3OElRUG1qS2wtZngwaFdjN2ZCdk1MYmdaYzl5M0ZqVEdHc2hCdjE3ZUNfU0JLWFc5RWtMZVROTVNlT0pZNlYwNmNNS0RjdzBiUFBFUFp5ZENzMkdFTG83dkpWN3JQalktRXA4T2tVbUMxamxVT3NDTGpyLWhMbHNaVQ?oc=5" },
    { summary: "Praises the visual composition as an intimate record of desire, memory, and artistic creation.", publication: "The New York Times", url: "https://news.google.com/rss/articles/CBMihwFBVV95cUxQdERyMWF3bHF2QThkS3N6aTNfa2dpUE9VTUh0QzZjOElRSkI1Q2hqMGZyd0lkek10Yjg2RHlvb0VxQXRIeGFtSjNZMGpjaDBOcEJ2NXZZc0ZkMHRKTTdMcUJPREltMF9TN2g1dGFlY1hoeDdUdFAyS0xwTHBlbVBQQXB2cjBTNVU?oc=5" }
  ],
  "dune-two": [
    { summary: "Sees the sequel expand into monumental spectacle while deepening its unease about power and prophecy.", publication: "The New York Times", url: "https://news.google.com/rss/articles/CBMidkFVX3lxTE1KOFNkM1VBbGJhZGJJaUNCQnBqZUh6TFQ4QjRxdlZsNXdrYWlmSlBUX3RPcFpvTERRV2FNdDlHTzF0TU1JTkZYZlVLS2lMT2hkQ3dDRVdzN05hcjE0VElDR3I1ZmVXY2xEaC1rVVFNUlh4Vko5TVE?oc=5" },
    { summary: "Credits Villeneuve with making the desert epic exhilarating and visually coherent without losing its character stakes.", publication: "RogerEbert.com", url: "https://news.google.com/rss/articles/CBMidEFVX3lxTE1oSzcyVGdqRkJtRjFVTjNHaUUtd1l2MGk2WmxfbFIyYmRodmhGcEhWaFRXQ3A3MWNLYldnN1pQWXhXaUF2VzhveHRFVDBIeERCM1VqeFBQUzh2TlVsWnUxZkUyZTVMbWNLdFBZSWhKWGp0S0NK?oc=5" }
  ],
  "the-fall": [
    { summary: "Treats the film’s extravagant imagery as a fairy tale shaped by the fragile bond between storyteller and child.", publication: "Deep Focus Review", url: "https://news.google.com/rss/articles/CBMiXkFVX3lxTE5wWjNkZmFDX2VfVFZRQm1DOGZDamI1bzJvT1YtS29OcW1iOGxxQkpGeFlobGJFTk00VzBhMjlwbnFSRXA1bHVFZ254bWhkdnc2cGJuaGJtWVFJb21KalE?oc=5" },
    { summary: "Finds visual invention at the center of the fable, weighing its spectacle against the emotional frame story.", publication: "RogerEbert.com", url: "https://news.google.com/rss/articles/CBMiY0FVX3lxTE1ISWVNbWVxQk4zVDNyeGFubTVUZ2tkWWl6TldZNHBvME9pZThIQnFnYmxqejBLWmQtNjNZMWlHVWd2Ykp3TTNEdFczWERwOXZ4c254TjhpUkJmMEFtZFBwbTlPZw?oc=5" }
  ],
  "before-sunrise": [
    { summary: "Values its unhurried conversations, challenging romantic convention by letting connection emerge through ordinary talk.", publication: "The Guardian", url: "https://news.google.com/rss/articles/CBMirAFBVV95cUxOR3Z0QTVpSl9OTUo4enZOUE1ZVFhYTF93MTVVWVdpa3VlUVp6czY5dTZ1UmI4WW1Md0o0Mi1aZ2dwMWtWZ2hySDZQVGVwNXluYkpxemFTRGJ3SEk1ejZDMk5wVkd3WVI1Z1dudFBxaEFKYWpzdnVPNGFSNFlqZWlBVm1WRjVhT01pZkpPZlJZdWdnTG83MG0zTXBmMm0wNDlsNjFKallwNWc3MmJz?oc=5" },
    { summary: "Notes how the film balances poetic possibility with everyday detail during one improvised night in Vienna.", publication: "BFI", url: "https://news.google.com/rss/articles/CBMiwgFBVV95cUxQQTZ1dWtYQU5nbnBwM21RUzhuSmJ4a3IzYVFTemxoUUVxZmx0TjZJN3lPbVZ0aDRBTGstY2lfUVZPOUptcUdHakRiTWt4RXZGN01uRmN6ZGtRVDRIaVJMT29UcTVKRnJnWlVxcWxvZUVjWERMYUpWVGEtSmNUNF9TWjU3dC1kY1JQRVZ5SUhTUVk3NU9wUWlBVVY2TUNWUmR6b19La0pVVkZVeGM1c1QtZERkVThDQWJpZTlKTGowaEZHdw?oc=5" }
  ],
  "the-wild-robot": [
    { summary: "Finds wonder in the robot’s adaptation to nature, combining animated spectacle with a tender story of belonging.", publication: "The New York Times", url: "https://news.google.com/rss/articles/CBMid0FVX3lxTFBscEZaVmRBQjZ6a0Z6NlVSUktlS0Q4cTBTR1FzakRHaTN6STM2bE55SXFDM1NzdHJBdTNsSk1SNnJFd25JSmEyTDl6eHBTWnduUjNuZEZDS2JFS1R0TjBYcy1LWmdTMUp2d3RWZ182ODBqaVo0dEFr?oc=5" },
    { summary: "Praises the film’s emotional clarity and visual warmth as it builds an unlikely family across species.", publication: "RogerEbert.com", url: "https://news.google.com/rss/articles/CBMiXkFVX3lxTE5OQ3VTSklWdWY3QlkxVHRKanhFMlc0bHVURTBhdEJqck1Ld0l1cktFVkZxRy16ZUpiRUd1VGl0Zkk4eUdyNXNjc3RGMEprQUhacXBWT2E3TThyNnVaT3c?oc=5" }
  ],
  "fallen-angels": [
    { summary: "Reads Wong’s nocturnal city as a study of lonely people orbiting one another without quite connecting.", publication: "RogerEbert.com", url: "https://news.google.com/rss/articles/CBMiY0FVX3lxTFBpY09Cd0x5blV5LXo0Sm0yWEtvYl9ydzBlaVJhYVFkVHk1bEd1NGE1YUtxVXZLaWFlX2xNTDA2MlIxUm1iVUtrcTdwT2FNTVpNQkozcmp5eWpQTmxyRXdsVWNjcw?oc=5" },
    { summary: "Highlights the restless visual blur and urban alienation that turn the fragmented stories into a distinctive mood.", publication: "Slant Magazine", url: "https://news.google.com/rss/articles/CBMijwFBVV95cUxPYVZwLTE2S2hjY01Fa0x5cjFTRW1EcmRBVGdKbmVTT0RGWG9pc1hQRXdqdmg5c1hIUmVrUUpuODlKQ01CeW02T1oyWGpEX0FUVEVKMFdKRG5lTWlZemVSbWRzZEhrVHVwS0xIcENhMGVjQjdsM0ZFeHJVY2VDWXZTTXJVNk9ha2w3aF81NERSRQ?oc=5" }
  ]
};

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
const lastUsernameStorageKey = "watchnest-last-username-v1";
let storageKey = "screenlog-state-v1";
let state = loadState();
restoreCatalogFilms();
let currentView = "diary";
let currentFilter = "all";
let searchTerm = "";
let sortMode = "recent";
let calendarDate = getLatestWatchedMonth();
let diaryMode = "book";
let diaryBookPage = 0;
let diaryBookDirection = "next";
let activeFilmId = null;
let draftRating = 0;
let toastTimeout;
let authMode = "login";
let movieSearchTimeout;
let movieSearchRequest = 0;
let watchlistMood = null;
let watchlistRecommendationId = null;

const watchlistMoods = [
  { id: "uplifting", label: "I want a lift", genres: ["Animation", "Comedy", "Adventure"] },
  { id: "thoughtful", label: "Something thoughtful", genres: ["Drama"] },
  { id: "romantic", label: "A little romance", genres: ["Romance"] },
  { id: "adventurous", label: "Ready for an adventure", genres: ["Adventure", "Sci-Fi"] },
  { id: "mysterious", label: "A little mystery", genres: ["Crime"] }
];

const grid = document.querySelector("#film-grid");
const diaryBook = document.querySelector("#diary-book-view");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#film-dialog");
const dialogContent = document.querySelector("#dialog-content");
const toast = document.querySelector("#toast");
const authScreen = document.querySelector("#auth-screen");
const appShell = document.querySelector("#app-shell");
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

function restoreCatalogFilms() {
  state.catalog = state.catalog && typeof state.catalog === "object" ? state.catalog : {};
  Object.values(state.catalog).forEach((film) => {
    if (film?.id && film.title && !films.some((item) => item.id === film.id)) films.push(film);
  });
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
  if (currentView === "watchlist") list = films.filter((film) => state.watchlist.includes(film.id) && film.id !== watchlistRecommendationId);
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
  const criticNotes = (criticReviews[film.id] || []).map((review) => `<p class="critic-review">${escapeHtml(review.summary)}<span>— ${escapeHtml(review.critic)}, <a href="${escapeHtml(review.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(review.publication)}</a></span></p>`).join("");
  const watchedDate = entry?.date
    ? new Intl.DateTimeFormat("en", { month: "short", day: "2-digit", year: "numeric" }).format(new Date(`${entry.date}T12:00:00`))
    : null;
  const diaryMeta = entry
    ? `<div class="diary-entry-meta"><span class="diary-entry-label">WATCHED</span><time datetime="${escapeHtml(entry.date)}">${watchedDate}</time></div>
       ${entry.review?.trim() ? `<p class="diary-note">“${escapeHtml(entry.review.trim())}”</p>` : '<p class="diary-note diary-note-empty">No note yet</p>'}`
    : "";
  return `<article class="film-card" style="animation-delay:${Math.min(index * 35, 245)}ms">
    <div class="poster-wrap" data-open-film="${film.id}" tabindex="0" role="button" aria-label="Open ${escapeHtml(film.title)} details">
      <img class="poster-image" src="${film.cover}" alt="Original cover art for ${escapeHtml(film.title)}" loading="lazy" style="background-color:${film.tone}" />
      <span class="poster-year">${film.year}</span>
      <span class="poster-title">${escapeHtml(film.title)}</span>
      <span class="poster-actions">
        <button class="poster-action ${isSaved ? "is-saved" : ""}" data-toggle-watchlist="${film.id}" aria-label="${isSaved ? "Remove from" : "Add to"} watchlist" title="${isSaved ? "Remove from" : "Add to"} watchlist">${isSaved ? "✓" : "+"}</button>
      </span>
    </div>
    <div class="card-meta"><div><p class="card-title">${escapeHtml(film.title)}</p><p class="card-director">${escapeHtml(film.director)} · ${film.year}</p></div>${entry ? `<span class="rating-stars">${formatStars(entry.rating)}</span>` : ""}</div>
    ${diaryMeta}
    ${criticNotes ? `<section class="critic-notes" aria-label="Critic reviews for ${escapeHtml(film.title)}"><p class="critic-notes-heading">CRITIC NOTES</p>${criticNotes}</section>` : ""}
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
  document.querySelector(".cinema-banner").hidden = currentView !== "diary";
  document.querySelector("#filter-row").hidden = currentView !== "diary";
  const diaryModeButton = document.querySelector("#diary-mode-toggle");
  diaryModeButton.innerHTML = diaryMode === "book"
    ? 'View entries <span aria-hidden="true">↗</span>'
    : 'Flip through films <span aria-hidden="true">↗</span>';
  document.querySelector(".sort-control").hidden = currentView === "calendar";
  document.querySelector("#calendar-view").hidden = currentView !== "calendar";
  diaryBook.hidden = currentView !== "diary" || diaryMode !== "book";
  grid.hidden = currentView === "calendar" || (currentView === "diary" && diaryMode === "book");
  const visible = visibleFilms();
  grid.innerHTML = currentView === "films" ? renderFilmCategories(visible) : visible.map(renderCard).join("");
  emptyState.hidden = currentView === "calendar"
    || (currentView === "diary" && diaryMode === "book")
    || (currentView === "watchlist" && Boolean(watchlistRecommendationId))
    || visible.length > 0;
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
  if (currentView === "diary" && diaryMode === "book") renderMovieBook(visible, diaryBook);
  renderWatchlistMoodRecommendation();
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
  const calendarGrid = document.querySelector("#calendar-grid");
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
      ? ` style="--month-image:url('${monthFilms[0].cover}')"`
      : "";
    const watchedCount = monthEntriesFor(year, month).length;
    return `<section class="year-calendar-month${monthFilms.length ? " has-viewings" : ""}" aria-label="${monthTitle} ${year}"${monthFilmImage}>
      <h3>${monthTitle}<span class="year-calendar-month-count">${watchedCount} ${watchedCount === 1 ? "movie" : "movies"}</span></h3>
      <div class="year-calendar-weekdays">${weekdays.map((day) => `<span>${day}</span>`).join("")}</div>
      <div class="year-calendar-dates">${weeks.join("")}</div>
    </section>`;
  });
  calendarGrid.innerHTML = months.join("");
}

function renderMovieBook(bookFilms, bookContainer) {
  diaryBookPage = Math.min(diaryBookPage, Math.max(bookFilms.length - 1, 0));
  if (!bookFilms.length) {
    bookContainer.innerHTML = `<div class="movie-book-empty"><p class="eyebrow">A QUIET PAGE</p><h3>No viewings to show</h3><p>${searchTerm ? "Try another search to find a film in your diary." : "Log a film and it will find a place in your viewing diary."}</p></div>`;
    return;
  }

  const film = bookFilms[diaryBookPage];
  const entry = state.watched[film.id];
  const dateIsValid = /^\d{4}-\d{2}-\d{2}$/.test(entry.date || "");
  const watchedDate = dateIsValid
    ? new Intl.DateTimeFormat("en", { month: "long", day: "numeric", year: "numeric" }).format(new Date(`${entry.date}T12:00:00`))
    : "Date not set";
  const rating = entry.rating ? formatStars(entry.rating) : '<span class="rating-empty">Not rated yet</span>';
  const note = entry.review?.trim() ? `<blockquote class="movie-book-note">“${escapeHtml(entry.review.trim())}”</blockquote>` : '<p class="movie-book-no-note">No note for this viewing.</p>';
  const pageNumber = String(diaryBookPage + 1).padStart(2, "0");
  const pageTotal = String(bookFilms.length).padStart(2, "0");

  bookContainer.innerHTML = `<div class="movie-book">
    <article class="movie-book-page turn-${diaryBookDirection}" aria-label="Viewing ${diaryBookPage + 1} of ${bookFilms.length}" aria-live="polite">
      <div class="movie-book-photo"><img src="${escapeHtml(film.cover)}" alt="Cover art for ${escapeHtml(film.title)}" /></div>
      <div class="movie-book-copy">
        <p class="movie-book-page-label">FILM DIARY <span>${pageNumber} / ${pageTotal}</span></p>
        <button class="movie-book-title" type="button" data-open-film="${film.id}">${escapeHtml(film.title)}</button>
        <p class="movie-book-film-meta">${film.year || ""}${film.year && film.director !== "Catalog title" ? " · " : ""}${film.director === "Catalog title" ? "" : escapeHtml(film.director)}</p>
        <div class="movie-book-details">
          <div class="movie-book-detail"><span>WATCHED ON</span><time${dateIsValid ? ` datetime="${escapeHtml(entry.date)}"` : ""}>${watchedDate}</time></div>
          <div class="movie-book-detail"><span>MY RATING</span><strong class="rating-stars">${rating}</strong></div>
        </div>
        ${note}
        <button class="movie-book-edit" type="button" data-open-film="${film.id}">Revisit this entry <span aria-hidden="true">↗</span></button>
      </div>
    </article>
    <nav class="movie-book-controls" aria-label="Movie diary pages">
      <button class="movie-book-step" type="button" data-diary-book-step="-1" aria-label="Previous movie" aria-keyshortcuts="ArrowLeft" ${diaryBookPage === 0 ? "disabled" : ""}><span aria-hidden="true">←</span> Previous</button>
      <span class="movie-book-count" aria-live="polite">Page ${diaryBookPage + 1} of ${bookFilms.length}</span>
      <button class="movie-book-step" type="button" data-diary-book-step="1" aria-label="Next movie" aria-keyshortcuts="ArrowRight" ${diaryBookPage === bookFilms.length - 1 ? "disabled" : ""}>Next <span aria-hidden="true">→</span></button>
    </nav>
  </div>`;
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
  target.innerHTML = preview.length ? preview.map((film) => `<div class="preview-row"><img src="${film.cover}" alt="" loading="lazy" /><div class="preview-copy" data-open-film="${film.id}" tabindex="0" role="button" aria-label="Open ${escapeHtml(film.title)} details"><strong>${escapeHtml(film.title)}</strong><span>${film.year} · ${escapeHtml(film.genre)}</span></div><button class="preview-remove" data-toggle-watchlist="${film.id}" aria-label="Remove ${escapeHtml(film.title)} from watchlist">×</button></div>`).join("") : '<p class="card-director">Your watchlist is clear. Add a film for later.</p>';
}

function chooseWatchlistFilm(moodId) {
  const mood = watchlistMoods.find((item) => item.id === moodId);
  if (!mood) return null;
  const matchingFilms = films.filter((film) => mood.genres.includes(film.genre));
  const matchingWatchlist = matchingFilms.filter((film) => state.watchlist.includes(film.id) && !state.watched[film.id]);
  const unwatchedFilms = matchingFilms.filter((film) => !state.watched[film.id]);
  const choices = matchingWatchlist.length
    ? matchingWatchlist
    : unwatchedFilms.length
      ? unwatchedFilms
      : matchingFilms;
  return choices.length ? choices[Math.floor(Math.random() * choices.length)] : null;
}

function renderWatchlistMoodRecommendation() {
  const section = document.querySelector("#mood-recommendation");
  section.hidden = currentView !== "watchlist" || !watchlistMood;
  if (section.hidden) return;

  const mood = watchlistMoods.find((item) => item.id === watchlistMood);
  const film = films.find((item) => item.id === watchlistRecommendationId);
  if (!film) {
    section.innerHTML = `<div class="mood-recommendation-empty"><p class="eyebrow">YOUR MOOD PICK</p><h2>Nothing in the collection fits that mood just yet.</h2><button class="mood-change-button" type="button" data-start-mood-checkin>Choose another mood</button></div>`;
    return;
  }

  const alreadyWatched = Boolean(state.watched[film.id]);
  const alreadySaved = state.watchlist.includes(film.id);
  const action = alreadySaved
    ? `<div class="mood-film-actions"><button class="mood-film-action" type="button" data-open-film="${film.id}">View film <span aria-hidden="true">↗</span></button><button class="mood-film-remove" type="button" data-toggle-watchlist="${film.id}">Remove from watchlist</button></div>`
    : alreadyWatched
      ? `<button class="mood-film-action" type="button" data-open-film="${film.id}">Revisit this film <span aria-hidden="true">↗</span></button>`
      : `<button class="mood-film-action" type="button" data-add-mood-recommendation="${film.id}">＋ Add to watchlist</button>`;
  section.innerHTML = `<div class="mood-recommendation-art"><img src="${escapeHtml(film.cover)}" alt="Poster for ${escapeHtml(film.title)}" /></div>
    <div class="mood-recommendation-body">
      <div class="mood-recommendation-topline"><p class="eyebrow">YOUR MOOD PICK <span>·</span> ${escapeHtml(mood.label)}</p><button class="mood-change-button" type="button" data-start-mood-checkin>Change mood</button></div>
      <h2>${escapeHtml(film.title)}</h2>
      <p class="mood-film-meta">${film.year || ""}${film.year ? " · " : ""}${escapeHtml(film.genre)}${film.director && film.director !== "Catalog title" ? ` · ${escapeHtml(film.director)}` : ""}</p>
      <p class="mood-film-synopsis">${escapeHtml(film.synopsis || "A film picked to fit the mood you shared.")}</p>
      ${action}
    </div>`;
}

function openWatchlistMoodDialog() {
  activeFilmId = null;
  dialogContent.innerHTML = `<div class="dialog-hero mood-dialog-hero" style="background:var(--green)"><p class="eyebrow">A QUICK MOOD CHECK-IN</p><h2 id="dialog-title">What are you in the mood for today?</h2></div>
    <div class="dialog-body">
      <form class="mood-picker-form" id="watchlist-mood-form">
        <fieldset class="mood-choice-group">
          <legend>Pick the feeling you want from a film.</legend>
          ${watchlistMoods.map((mood) => `<label class="mood-choice"><input type="radio" name="mood" value="${mood.id}" required /><span>${escapeHtml(mood.label)}</span></label>`).join("")}
        </fieldset>
        <button class="save-button" type="submit">Find my film <span aria-hidden="true">→</span></button>
      </form>
    </div>`;
  dialog.showModal();
  dialog.querySelector('input[name="mood"]').focus();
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
        <img src="${film.cover}" alt="" loading="lazy" />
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

function runMovieSearch(query, year) {
  clearTimeout(movieSearchTimeout);
  const requestId = ++movieSearchRequest;
  const status = document.querySelector("#movie-search-status");
  const results = document.querySelector("#movie-search-results");
  if (!status || !results) return;

  status.innerHTML = '<span class="movie-search-loading">Searching…</span>';
  results.innerHTML = "";

  movieSearchTimeout = setTimeout(async () => {
    if (requestId !== movieSearchRequest) return;
    try {
      const normalizedQuery = query.trim().toLocaleLowerCase();
      const normalizedYear = year.trim();
      let catalogError = "";
      let matches = films.filter((film) => {
        const matchesTitle = !normalizedQuery
          || `${film.title} ${film.director} ${film.genre}`.toLocaleLowerCase().includes(normalizedQuery);
        const matchesYear = !normalizedYear || String(film.year) === normalizedYear;
        return matchesTitle && matchesYear;
      });

      if (normalizedQuery) {
        const params = new URLSearchParams({ q: query.trim() });
        if (normalizedYear) params.set("year", normalizedYear);
        try {
          const response = await fetch(`/api/movies/search?${params}`, { headers: { Accept: "application/json" } });
          const payload = await response.json();
          if (!response.ok) throw new Error(payload.error || "The movie catalog is unavailable.");
          const catalogIds = new Set(matches.map((film) => film.id));
          payload.results.forEach((movie) => {
            if (catalogIds.has(movie.id)) return;
            const duplicateBuiltIn = films.some((film) =>
              film.title.toLocaleLowerCase() === String(movie.title).toLocaleLowerCase()
              && (!movie.year || film.year === movie.year));
            if (duplicateBuiltIn) return;
            const catalogFilm = {
              id: movie.id,
              title: movie.title,
              year: movie.year || 0,
              director: "Catalog title",
              genre: "Film",
              runtime: 0,
              cover: movie.poster || "covers/perfect-days.svg",
              poster: movie.poster,
              tone: "#465b49",
              trailer: "",
              synopsis: "An available title from the full movie catalog. Add it to your personal diary.",
            };
            films.push(catalogFilm);
            catalogIds.add(movie.id);
            matches.push(catalogFilm);
          });
        } catch (error) {
          if (error.message !== "Failed to fetch") {
            catalogError = "The full movie catalog is unavailable right now. You can still search and log films from this collection.";
          } else {
            throw error;
          }
        }
      }

      if (!matches.length) {
        if (catalogError) {
          status.textContent = "Full catalog search unavailable";
          results.innerHTML = `<p class="movie-search-error">${escapeHtml(catalogError)}</p>`;
          return;
        }
        status.textContent = "No movies found";
        results.innerHTML = `<p class="movie-search-empty">No matches for${normalizedQuery ? ` “${escapeHtml(query.trim())}”` : " this search"}${normalizedYear ? ` in ${escapeHtml(normalizedYear)}` : ""}. Try another title or year.</p>`;
        return;
      }

      status.textContent = catalogError
        ? `${matches.length} local ${matches.length === 1 ? "match" : "matches"} · full catalog search unavailable`
        : `${matches.length} ${matches.length === 1 ? "movie" : "movies"} found`;
      results.innerHTML = `${catalogError ? `<p class="movie-search-error">${escapeHtml(catalogError)}</p>` : ""}${matches.map((film) => {
        const alreadyInDiary = Boolean(state.watched[film.id]);
        return `<article class="movie-search-result">
          ${film.poster === null ? '<span class="movie-search-poster-placeholder" aria-hidden="true">✳</span>' : `<img src="${escapeHtml(film.poster || film.cover)}" alt="${escapeHtml(film.title)} poster" loading="lazy" />`}
          <div class="movie-search-copy">
            <h3>${escapeHtml(film.title)}</h3>
            <p>${film.year || "Year unavailable"}${film.director ? ` · ${escapeHtml(film.director)}` : ""}</p>
          </div>
          ${alreadyInDiary
            ? '<button class="movie-search-add is-added" type="button" disabled aria-label="Already in diary">Already added</button>'
            : `<button class="movie-search-add" type="button" data-add-search-film="${escapeHtml(film.id)}" aria-label="Add ${escapeHtml(film.title)} to diary">Add to diary</button>`}
        </article>`;
      }).join("")}`;
    } catch (error) {
      console.error("WatchNest movie search failed:", error);
      status.textContent = "Search unavailable";
      results.innerHTML = '<p class="movie-search-error">The full movie catalog is unavailable right now. You can still search and log films from this collection.</p>';
    }
  }, normalizedQueryDelay(query));
}

function normalizedQueryDelay(query) {
  return query.trim().length ? 220 : 40;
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
  try {
    localStorage.setItem(lastUsernameStorageKey, username);
  } catch (error) {
    console.error("WatchNest could not remember the username in this browser:", error);
    showToast("Your username could not be remembered in this browser.");
  }
  storageKey = `screenlog-state-v1:${username}`;
  state = loadState();
  restoreCatalogFilms();
  watchlistMood = null;
  watchlistRecommendationId = null;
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
  const cast = (filmCast[film.id] || []).map((actor) => `<li><a href="${escapeHtml(actorWikipediaUrl(actor))}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(actor)} on Wikipedia in a new tab">${escapeHtml(actor)}</a></li>`).join("");
  const entry = state.watched[id];
  draftRating = entry?.rating || 0;
  const isLogging = mode === "log";
  dialogContent.innerHTML = `<div class="dialog-hero" style="${film.cover.startsWith("http") ? `background-image:url('${escapeHtml(film.cover)}')` : `background-image:url('${film.cover}')`}"><p class="eyebrow">${film.year ? film.year : "Catalog title"} <span>•</span> ${escapeHtml(film.genre.toUpperCase())}</p><h2 id="dialog-title">${escapeHtml(film.title)}</h2></div>
    <div class="dialog-body">${film.trailer ? `<div class="film-trailer"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(film.trailer)}?rel=0" title="${escapeHtml(film.title)} trailer" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>` : ""}<div class="film-facts"><span>${escapeHtml(film.director)}</span>${film.runtime ? `<span>${film.runtime} min</span>` : ""}<span>${escapeHtml(film.genre)}</span></div><p class="film-summary">${escapeHtml(film.synopsis)}</p>
    ${cast ? `<section class="film-cast" aria-labelledby="film-cast-heading"><h3 id="film-cast-heading">Cast</h3><ul>${cast}</ul></section>` : ""}
    <form class="dialog-form" id="film-form">
      ${!isLogging && !entry ? `<div class="wide"><button class="save-button" type="button" id="start-log-button">＋ Log this film</button></div>` : `<label>Watched on<input name="date" type="date" value="${escapeHtml(entry?.date || new Date().toISOString().slice(0, 10))}" /></label>
      <label>Your rating<button class="dialog-rating" type="button" aria-label="Choose a rating from 1 to 5 stars">${[1, 2, 3, 4, 5].map((star) => `<span data-rating="${star}" class="${draftRating >= star ? "is-rated" : ""}">★</span>`).join("")}</button></label>
      <label class="wide">A note for later<textarea name="review" maxlength="500" placeholder="What stayed with you?">${escapeHtml(entry?.review || "")}</textarea></label>
      <div class="dialog-actions">${entry ? '<button class="remove-button" type="button" id="remove-entry-button">Remove diary entry</button>' : "<span></span>"}<button class="save-button" type="submit">${entry ? "Save changes" : "Add to diary"}</button></div>`}
    </form></div>`;
  dialog.showModal();
}

function openAddFilmDialog() {
  dialogContent.innerHTML = `<div class="dialog-hero movie-search-hero" style="background:var(--green);min-height:145px;padding-top:51px"><p class="eyebrow">MAKE IT A MEMORY</p><h2 id="dialog-title">Log a film</h2></div>
    <div class="dialog-body">
      <form class="movie-search-form" id="movie-search-form" role="search">
        <label for="movie-search-input">Search for a movie</label>
        <div class="movie-search-controls">
          <input id="movie-search-input" name="query" type="search" autocomplete="off" placeholder="Title, for example Perfect Days" aria-describedby="movie-search-status" />
          <label class="movie-year-field" for="movie-search-year">Release year
            <input id="movie-search-year" name="year" type="search" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="Any" aria-label="Release year" />
          </label>
        </div>
      </form>
      <div class="movie-search-status" id="movie-search-status" role="status" aria-live="polite"></div>
      <div class="movie-search-results" id="movie-search-results" aria-label="Movie search results"></div>
    </div>`;
  activeFilmId = null;
  dialog.showModal();

  const searchInput = document.querySelector("#movie-search-input");
  const yearInput = document.querySelector("#movie-search-year");
  const runSearch = () => runMovieSearch(searchInput.value, yearInput.value);
  searchInput.addEventListener("input", runSearch);
  yearInput.addEventListener("input", runSearch);
  searchInput.focus();
  runMovieSearch("", "");
}

document.addEventListener("click", (event) => {
  const diaryModeButton = event.target.closest("[data-diary-mode]");
  if (diaryModeButton) {
    diaryMode = diaryMode === "book" ? "entries" : "book";
    diaryBookPage = 0;
    render();
    return;
  }
  const bookStepButton = event.target.closest("[data-diary-book-step]");
  if (bookStepButton) {
    diaryBookPage += Number(bookStepButton.dataset.diaryBookStep);
    diaryBookDirection = Number(bookStepButton.dataset.diaryBookStep) > 0 ? "next" : "previous";
    render();
    return;
  }
  const calendarButton = event.target.closest("[data-calendar-year-offset]");
  if (calendarButton) {
    calendarDate.setFullYear(calendarDate.getFullYear() + Number(calendarButton.dataset.calendarYearOffset));
    render();
    return;
  }
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    if (viewButton.dataset.view === "watchlist") {
      openWatchlistMoodDialog();
      return;
    }
    currentView = viewButton.dataset.view;
    currentFilter = "all";
    document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("is-selected", chip.dataset.filter === "all"));
    render();
    return;
  }
  const filterButton = event.target.closest("[data-filter]");
  if (filterButton) {
    currentFilter = filterButton.dataset.filter;
    diaryBookPage = 0;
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
  const moodRecommendationButton = event.target.closest("[data-add-mood-recommendation]");
  if (moodRecommendationButton) {
    const id = moodRecommendationButton.dataset.addMoodRecommendation;
    if (!state.watchlist.includes(id)) {
      state.watchlist.unshift(id);
      persist();
      render();
      showToast(`${films.find((film) => film.id === id).title} added to your watchlist`);
    }
    return;
  }
  if (event.target.closest("[data-start-mood-checkin]")) {
    openWatchlistMoodDialog();
    return;
  }
  const poster = event.target.closest("[data-open-film]");
  if (poster) renderFilmDialog(poster.dataset.openFilm);
  const addSearchResult = event.target.closest("[data-add-search-film]");
  if (addSearchResult) {
    const id = addSearchResult.dataset.addSearchFilm;
    if (state.watched[id]) {
      showToast("This movie is already in your diary");
      return;
    }
    renderFilmDialog(id, "log");
    return;
  }
  if (event.target.closest("#add-film-button, #empty-add-button")) openAddFilmDialog();
  if (event.target.closest("#watchlist-shortcut")) {
    openWatchlistMoodDialog();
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
  if (event.target.id === "watchlist-mood-form") {
    event.preventDefault();
    const mood = new FormData(event.target).get("mood");
    const recommendation = chooseWatchlistFilm(mood);
    watchlistMood = mood;
    watchlistRecommendationId = recommendation?.id || null;
    currentView = "watchlist";
    currentFilter = "all";
    document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("is-selected", chip.dataset.filter === "all"));
    dialog.close();
    render();
    return;
  }
  if (event.target.id === "movie-search-form") {
    event.preventDefault();
    const formData = new FormData(event.target);
    runMovieSearch(formData.get("query"), formData.get("year"));
    return;
  }
  if (event.target.id === "choose-film-form") {
    event.preventDefault();
    renderFilmDialog(new FormData(event.target).get("film"), "log");
    return;
  }
  if (event.target.id === "film-form") {
    event.preventDefault();
    const formData = new FormData(event.target);
    const watchedDate = formData.get("date");
    const film = films.find((item) => item.id === activeFilmId);
    if (activeFilmId.startsWith("tmdb-")) state.catalog[activeFilmId] = film;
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
  diaryBookPage = 0;
  render();
});
document.querySelector("#sort-select").addEventListener("change", (event) => {
  sortMode = event.target.value;
  diaryBookPage = 0;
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
  if (currentView === "diary" && diaryMode === "book" && !dialog.open
    && !["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName)) {
    const direction = event.key === "ArrowRight" ? "1" : event.key === "ArrowLeft" ? "-1" : "";
    const pageButton = direction && document.querySelector(`[data-diary-book-step="${direction}"]:not(:disabled)`);
    if (pageButton) {
      event.preventDefault();
      pageButton.click();
      return;
    }
  }
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    document.querySelector("#search-input").focus();
  }
  if (event.key === "Enter" && event.target.matches("[data-open-film][role='button']")) renderFilmDialog(event.target.dataset.openFilm);
});

try {
  document.querySelector("#auth-form [name='username']").value = localStorage.getItem(lastUsernameStorageKey) || "";
  const sessionUsername = sessionStorage.getItem(authSessionKey);
  if (sessionUsername && readAccounts()[sessionUsername]) enterApp(sessionUsername);
} catch (error) {
  console.error("WatchNest could not restore the browser session:", error);
}