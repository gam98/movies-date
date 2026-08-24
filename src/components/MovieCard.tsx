import React from 'react';
import { Star, Clock, Calendar, Check, Film, Sparkles, Plus, Minus } from 'lucide-react';
import type { SelectedMovie } from '../types/plan';
import { getImageUrl } from '../services/tmdb';
import { formatRuntime, getReleaseStatus } from '../utils/date';

interface MovieCardProps {
  movie: SelectedMovie;
  isSelected: boolean;
  onToggleSelect: (movie: SelectedMovie) => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  isSelected,
  onToggleSelect,
}) => {
  const posterUrl = getImageUrl(movie.posterPath, 'w500');
  const releaseStatus = getReleaseStatus(movie.releaseDate);
  const runtimeFormatted = formatRuntime(movie.runtime);
  const year = movie.releaseDate ? movie.releaseDate.split('-')[0] : '2026';

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggleSelect(movie);
    }
  };

  return (
    <article
      tabIndex={0}
      role="checkbox"
      aria-checked={isSelected}
      aria-label={`Película ${movie.title}. ${isSelected ? 'Seleccionada actualmente. Presiona para quitar.' : 'Presiona para seleccionar.'}`}
      onClick={() => onToggleSelect(movie)}
      onKeyDown={handleKeyDown}
      className={`group relative rounded-2xl overflow-hidden text-left cursor-pointer transition-all duration-300 transform flex flex-col sm:flex-row focus:outline-none focus:ring-2 focus:ring-rose-400 focus:ring-offset-2 focus:ring-offset-slate-950 ${
        isSelected
          ? 'glass-card-selected ring-2 ring-rose-500 shadow-xl shadow-rose-950/60 scale-[1.01]'
          : 'glass-card hover:border-rose-500/40 hover:bg-slate-800/80 hover:scale-[1.005]'
      }`}
    >
      {/* Selection Glow Badge */}
      {isSelected && (
        <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-bold tracking-wide shadow-lg shadow-rose-600/50 animate-pulse-gentle">
          <Check className="w-3.5 h-3.5" />
          <span>Elegida</span>
        </div>
      )}

      {/* Poster Image / Elegant Placeholder */}
      <div className="relative w-full sm:w-40 sm:min-w-[160px] h-60 sm:h-auto bg-slate-900 shrink-0 overflow-hidden">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={`Póster de ${movie.title}`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              const target = e.currentTarget;
              target.style.display = 'none';
              if (target.parentElement) {
                target.parentElement.classList.add('flex', 'items-center', 'justify-center');
              }
            }}
          />
        ) : (
          <div className="w-full h-full min-h-[180px] bg-gradient-to-br from-slate-900 via-rose-950/40 to-slate-950 flex flex-col items-center justify-center p-4 text-center">
            <Film className="w-10 h-10 text-rose-400/60 mb-2" />
            <span className="text-xs text-slate-300 font-medium line-clamp-2">
              {movie.title}
            </span>
            <span className="text-[10px] text-slate-400 mt-1">Sin póster oficial</span>
          </div>
        )}
        
        {/* Subtle poster gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent sm:hidden" />
      </div>

      {/* Movie Details Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-2">
          {/* Status & Genre Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                releaseStatus.isUpcoming
                  ? 'bg-purple-950/70 border-purple-500/40 text-purple-300'
                  : 'bg-emerald-950/70 border-emerald-500/40 text-emerald-300'
              }`}
            >
              {releaseStatus.label}
            </span>

            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
              {movie.genre}
            </span>

            <span className="text-xs text-slate-400 font-medium">
              {year}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-lg sm:text-xl font-bold font-display text-white group-hover:text-rose-300 transition-colors line-clamp-1">
            {movie.title}
          </h3>

          {/* Metadata Row: Score, Release Date, Runtime */}
          <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-slate-300">
            {movie.voteAverage > 0 ? (
              <div className="flex items-center gap-1 text-amber-400 font-medium">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>{movie.voteAverage.toFixed(1)}</span>
                {movie.voteCount > 0 && (
                  <span className="text-slate-400 text-[10px]">({movie.voteCount})</span>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-1 text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-rose-400/80" />
                <span>Nuevo estreno</span>
              </div>
            )}

            <div className="flex items-center gap-1 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-rose-400/80" />
              <span>{runtimeFormatted}</span>
            </div>

            {movie.releaseDate && (
              <div className="flex items-center gap-1 text-slate-400">
                <Calendar className="w-3.5 h-3.5 text-rose-400/80" />
                <span>{releaseStatus.formattedDate}</span>
              </div>
            )}
          </div>

          {/* Overview */}
          <p className="text-xs sm:text-sm text-slate-300/90 line-clamp-3 leading-relaxed">
            {movie.overview && movie.overview.trim().length > 0
              ? movie.overview
              : 'Sin sinopsis disponible todavía.'}
          </p>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSelect(movie);
            }}
            className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
              isSelected
                ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-600/30'
                : 'bg-slate-800/90 hover:bg-rose-600/80 text-slate-200 hover:text-white border border-slate-700 hover:border-rose-500/50'
            }`}
          >
            {isSelected ? (
              <>
                <Minus className="w-4 h-4" />
                <span>Quitar de la cita</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 text-rose-400" />
                <span>Agregar a la cita</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
