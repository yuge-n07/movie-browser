import type { MovieSummary } from "../types/tmdb";
import { posterUrl } from "../utils/tmdb";

export function MovieCard({ movie, onClick }: { movie: MovieSummary; onClick: () => void }) {
  const poster = posterUrl(movie.poster_path, "w342");
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "—";

  return (
    <button
      onClick={onClick}
      className="group flex flex-col overflow-hidden rounded-xl border border-edge bg-panel2 text-left transition hover:border-accent"
    >
      <div className="aspect-[2/3] w-full bg-panel">
        {poster ? (
          <img src={poster} alt={movie.title} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-3xl text-slate-600">🎬</div>
        )}
      </div>
      <div className="p-2.5">
        <p className="line-clamp-1 text-sm font-semibold text-white">{movie.title}</p>
        <div className="mt-1 flex items-center justify-between text-xs text-slate-400">
          <span>{year}</span>
          {movie.vote_average > 0 && (
            <span className="flex items-center gap-1 text-gold">★ {movie.vote_average.toFixed(1)}</span>
          )}
        </div>
      </div>
    </button>
  );
}
