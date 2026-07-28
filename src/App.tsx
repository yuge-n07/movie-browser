import { useCallback, useEffect, useState } from "react";
import { MovieCard } from "./components/MovieCard";
import { MovieDetailView } from "./components/MovieDetailView";
import { SearchBar } from "./components/SearchBar";
import type { MovieSummary } from "./types/tmdb";
import { getPopularMovies, searchMovies } from "./utils/tmdb";

export default function App() {
  const [movies, setMovies] = useState<MovieSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [query, setQuery] = useState("");

  const runSearch = useCallback((q: string) => {
    setQuery(q);
    setLoading(true);
    setError(null);
    const fetcher = q ? searchMovies(q) : getPopularMovies();
    fetcher
      .then((res) => setMovies(res.results))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    runSearch("");
  }, [runSearch]);

  if (selectedId != null) {
    return (
      <div className="min-h-full">
        <MovieDetailView movieId={selectedId} onBack={() => setSelectedId(null)} />
      </div>
    );
  }

  return (
    <div className="min-h-full">
      <SearchBar onSearch={runSearch} />

      <div className="px-4 pb-8">
        {!query && <h2 className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-400">Popular</h2>}

        {error && (
          <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">{error}</p>
        )}

        {loading && !error && <p className="mt-6 text-center text-sm text-slate-500">Loading...</p>}

        {!loading && !error && movies.length === 0 && (
          <p className="mt-6 text-center text-sm text-slate-500">No movies found.</p>
        )}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {movies.map((m) => (
            <MovieCard key={m.id} movie={m} onClick={() => setSelectedId(m.id)} />
          ))}
        </div>
      </div>
    </div>
  );
}
