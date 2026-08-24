import React from 'react';
import { Film, RefreshCw, Sparkles } from 'lucide-react';
import type { MovieGenreType } from '../types/tmdb';

interface EmptyMovieStateProps {
  genre: MovieGenreType;
  year: number;
  onRetry: () => void;
  onShowRecentMovies: () => void;
}

export const EmptyMovieState: React.FC<EmptyMovieStateProps> = ({
  genre,
  year,
  onRetry,
  onShowRecentMovies,
}) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="glass-card rounded-2xl p-8 sm:p-10 text-center max-w-lg mx-auto my-6 border border-slate-800"
    >
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-rose-400">
        <Film className="w-8 h-8" />
      </div>

      <h3 className="text-xl font-bold font-display text-white mb-2">
        No encontramos estrenos de {genre} para {year}
      </h3>

      <p className="text-sm text-slate-300 mb-6 leading-relaxed">
        TMDb aún no tiene suficientes títulos registrados con estreno confirmado en {year} para este género.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={onShowRecentMovies}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white font-medium text-sm transition shadow-lg shadow-rose-600/30"
        >
          <Sparkles className="w-4 h-4" />
          <span>Ver películas recientes (2025/2024)</span>
        </button>

        <button
          type="button"
          onClick={onRetry}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium border border-slate-700 transition"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Reintentar 2026</span>
        </button>
      </div>
    </div>
  );
};
