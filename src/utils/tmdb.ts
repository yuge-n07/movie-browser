import type { MovieDetail, SearchResponse } from "../types/tmdb";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY as string | undefined;

// Discord Activities are served from https://<client_id>.discordsays.com.
// From that origin, requests to /tmdb-api/* and /tmdb-img/* get proxied by
// Discord's edge (per the URL Mappings configured in the Developer Portal)
// straight to api.themoviedb.org and image.tmdb.org. Outside Discord (a
// plain browser tab, e.g. testing on GitHub Pages directly), we just hit
// TMDB's real domains as normal.
//
// We build these URLs ourselves rather than relying on the SDK's
// patchUrlMappings fetch-patching, which has had documented edge cases -
// this way there's no monkey-patching involved, just a plain relative URL
// that Discord's own proxy handles the same way it would for any request.
const isDiscordActivity = window.location.hostname.endsWith(".discordsays.com");

const BASE_URL = isDiscordActivity ? "/tmdb-api/3" : "https://api.themoviedb.org/3";
export const IMG_BASE = isDiscordActivity ? "/tmdb-img/t/p/" : "https://image.tmdb.org/t/p/";

function assertKey() {
  if (!API_KEY) {
    throw new Error(
      "Missing TMDB API key. Set VITE_TMDB_API_KEY in client/.env (get a free key at themoviedb.org/settings/api)."
    );
  }
}

export async function searchMovies(query: string, page = 1): Promise<SearchResponse> {
  assertKey();
  const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}&include_adult=false`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`TMDB search failed (${res.status})`);
  return res.json();
}

export async function getPopularMovies(page = 1): Promise<SearchResponse> {
  assertKey();
  const url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`TMDB popular fetch failed (${res.status})`);
  return res.json();
}

export async function getMovieDetail(id: number): Promise<MovieDetail> {
  assertKey();
  const url = `${BASE_URL}/movie/${id}?api_key=${API_KEY}&append_to_response=credits,videos`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`TMDB detail fetch failed (${res.status})`);
  return res.json();
}

export function posterUrl(path: string | null, size: "w200" | "w342" | "w500" = "w342"): string | null {
  return path ? `${IMG_BASE}${size}${path}` : null;
}

export function pickTrailer(videos: { key: string; site: string; type: string; official: boolean }[]) {
  const yt = videos.filter((v) => v.site === "YouTube");
  return (
    yt.find((v) => v.type === "Trailer" && v.official) ??
    yt.find((v) => v.type === "Trailer") ??
    yt.find((v) => v.type === "Teaser") ??
    yt[0] ??
    null
  );
}
