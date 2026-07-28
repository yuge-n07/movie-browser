import { useEffect, useState } from "react";
import type { MovieDetail } from "../types/tmdb";
import { getMovieDetail, pickTrailer, posterUrl } from "../utils/tmdb";

// Points at the user's own local media server, if configured. {id} is
// swapped for the TMDB movie id. Left blank, the Watch button just won't
// render - see .env.example for the format.
const WATCH_MOVIE_URL = import.meta.env.VITE_WATCH_MOVIE_URL as string | undefined;

export function MovieDetailView({ movieId, onBack }: { movieId: number; onBack: () => void }) {
  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    setMovie(null);
    setShowTrailer(false);
    getMovieDetail(movieId)
      .then(setMovie)
      .catch((e) => setError(e.message));
  }, [movieId]);

  if (error) {
    return (
      <div className="p-6">
        <button onClick={onBack} className="mb-4 text-sm text-accent">
          ← Back
        </button>
        <p className="text-red-400">{error}</p>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="p-6">
        <button onClick={onBack} className="mb-4 text-sm text-accent">
          ← Back
        </button>
        <p className="text-slate-400">Loading...</p>
      </div>
    );
  }

  const trailer = pickTrailer(movie.videos.results);
  const poster = posterUrl(movie.poster_path, "w500");
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "—";

  return (
    <div className="pb-8">
      <button onClick={onBack} className="sticky top-0 z-10 w-full bg-[#0b0c10]/95 px-4 py-3 text-left text-sm text-accent backdrop-blur">
        ← Back to search
      </button>

      <div className="px-4">
        <div className="flex gap-4">
          <div className="w-28 shrink-0 overflow-hidden rounded-lg border border-edge sm:w-40">
            {poster ? (
              <img src={poster} alt={movie.title} className="h-full w-full object-cover" />
            ) : (
              <div className="flex aspect-[2/3] items-center justify-center bg-panel2 text-3xl">🎬</div>
            )}
          </div>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-white sm:text-xl">{movie.title}</h1>
            {movie.tagline && <p className="mt-0.5 text-xs italic text-slate-400">{movie.tagline}</p>}
            <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
              <span className="rounded-full bg-panel2 px-2 py-0.5 text-slate-300">{year}</span>
              {movie.runtime ? (
                <span className="rounded-full bg-panel2 px-2 py-0.5 text-slate-300">{movie.runtime} min</span>
              ) : null}
              {movie.vote_average > 0 && (
                <span className="rounded-full bg-panel2 px-2 py-0.5 text-gold">★ {movie.vote_average.toFixed(1)}</span>
              )}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {movie.genres.map((g) => (
                <span key={g.id} className="rounded-full border border-edge px-2 py-0.5 text-[11px] text-slate-400">
                  {g.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {trailer && (
          <div className="mt-4 flex gap-2">
            {showTrailer ? null : (
              <button
                onClick={() => setShowTrailer(true)}
                className="flex-1 rounded-xl bg-accent py-2.5 text-sm font-semibold text-black transition hover:brightness-110"
              >
                ▶ Play Trailer
              </button>
            )}
            {WATCH_MOVIE_URL && (
              <a
                href={WATCH_MOVIE_URL.replace("{id}", String(movie.id))}
                target="_blank"
                rel="noreferrer"
                className={`rounded-xl border border-edge bg-panel2 py-2.5 text-center text-sm font-semibold text-white transition hover:border-accent ${
                  showTrailer ? "flex-1" : "px-4"
                }`}
              >
                🎬 Watch
              </a>
            )}
          </div>
        )}
        {showTrailer && trailer && (
          <div className="mt-3">
            <div className="aspect-video w-full overflow-hidden rounded-xl border border-edge">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
                title="Trailer"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}
        {!trailer && WATCH_MOVIE_URL && (
          <div className="mt-4">
            <a
              href={WATCH_MOVIE_URL.replace("{id}", String(movie.id))}
              target="_blank"
              rel="noreferrer"
              className="block w-full rounded-xl border border-edge bg-panel2 py-2.5 text-center text-sm font-semibold text-white transition hover:border-accent"
            >
              🎬 Watch
            </a>
          </div>
        )}

        <p className="mt-4 text-sm leading-relaxed text-slate-300">{movie.overview}</p>

        {movie.credits.cast.length > 0 && (
          <div className="mt-5">
            <h2 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-400">Cast</h2>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {movie.credits.cast.slice(0, 12).map((c) => {
                const photo = posterUrl(c.profile_path, "w200");
                return (
                  <div key={c.id} className="w-20 shrink-0 text-center">
                    <div className="mx-auto h-20 w-20 overflow-hidden rounded-full border border-edge bg-panel2">
                      {photo ? (
                        <img src={photo} alt={c.name} className="h-full w-full object-cover" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-lg text-slate-600">👤</div>
                      )}
                    </div>
                    <p className="mt-1 line-clamp-1 text-[11px] text-white">{c.name}</p>
                    <p className="line-clamp-1 text-[10px] text-slate-500">{c.character}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
