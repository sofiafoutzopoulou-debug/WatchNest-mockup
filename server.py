import json
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, quote, urlparse
from urllib.request import Request, urlopen


TMDB_API_URL = "https://api.themoviedb.org/3"


class WatchNestHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/movies/search":
            self.search_movies(parsed)
            return
        super().do_GET()

    def search_movies(self, parsed):
        params = parse_qs(parsed.query)
        query = params.get("q", [""])[0].strip()
        year = params.get("year", [""])[0].strip()
        api_key = os.environ.get("TMDB_API_KEY")

        if not api_key:
            self.send_json(503, {
                "error": "The full movie catalog is unavailable right now.",
            })
            return
        if not query:
            self.send_json(400, {"error": "A movie title is required."})
            return

        search_url = (
            f"{TMDB_API_URL}/search/movie?"
            f"api_key={quote(api_key, safe='')}"
            f"&query={quote(query, safe='')}"
            "&include_adult=false"
        )
        if year.isdigit():
            search_url += f"&year={quote(year, safe='')}"

        try:
            request = Request(search_url, headers={"Accept": "application/json"})
            with urlopen(request, timeout=12) as response:
                payload = json.load(response)
            results = []
            for movie in payload.get("results", []):
                poster_path = movie.get("poster_path")
                release_date = movie.get("release_date") or ""
                release_year = release_date[:4] if len(release_date) >= 4 else ""
                if year and release_year and release_year != year:
                    continue
                results.append({
                    "id": f"tmdb-{movie['id']}",
                    "title": movie.get("title") or movie.get("original_title") or "",
                    "year": int(release_year) if release_year.isdigit() else None,
                    "poster": (
                        f"https://image.tmdb.org/t/p/w342{poster_path}"
                        if poster_path else None
                    ),
                })
            self.send_json(200, {"results": results[:20]})
        except Exception:
            print("TMDB movie catalog request failed.")
            self.send_json(502, {"error": "The external movie catalog could not be reached."})

    def send_json(self, status, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8000"))
    ThreadingHTTPServer(("0.0.0.0", port), WatchNestHandler).serve_forever()
