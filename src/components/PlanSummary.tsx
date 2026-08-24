import React from 'react';
import {
  Film,
  Calendar,
  UtensilsCrossed,
  Wine,
  Heart,
  Edit3,
  Ticket,
  Sparkles,
  Clock,
  Loader2,
} from 'lucide-react';
import type { DateNightPlan } from '../types/plan';
import { getImageUrl } from '../services/tmdb';
import { formatFullDate, formatRuntime, getReleaseStatus } from '../utils/date';

interface PlanSummaryProps {
  plan: DateNightPlan;
  onChangeMessage: (message: string) => void;
  onConfirm: () => void;
  onEdit: () => void;
  isSubmitting?: boolean;
}

export const PlanSummary: React.FC<PlanSummaryProps> = ({
  plan,
  onChangeMessage,
  onConfirm,
  onEdit,
  isSubmitting = false,
}) => {
  const { movies, datePlan, food, drink, romanticMessage } = plan;
  const formattedDate = formatFullDate(datePlan.date);

  // Total runtime calculation
  const totalRuntimeMinutes = movies.reduce((acc, m) => acc + (m.runtime || 0), 0);

  // Formatted list of food items
  const foodList = food.selected.map((item) => {
    if (item === 'Otra opción' && food.otherFood.trim()) {
      return `${food.otherFood.trim()} (Otra)`;
    }
    return item;
  });

  return (
    <section className="space-y-8 max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-wider mb-1">
          <Ticket className="w-3.5 h-3.5" />
          <span>Paso 4 de 4</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display text-white tracking-tight">
          ¡Nuestro plan está listo! ❤️
        </h2>
        <p className="text-sm sm:text-base text-slate-300">
          Revisá los detalles de la entrada antes de confirmar nuestra cita.
        </p>
      </div>

      {/* Ticket Container */}
      <div className="ticket-container overflow-hidden p-6 sm:p-8">
        {/* Ticket Header */}
        <div className="flex items-center justify-between pb-4 border-b border-rose-500/20">
          <div className="flex items-center gap-2">
            <Ticket className="w-6 h-6 text-rose-400" />
            <span className="font-display font-bold text-base sm:text-lg text-white tracking-wider">
              CINEMA DATE NIGHT PASS
            </span>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-rose-950/80 text-rose-300 border border-rose-500/40">
            VIP MARATÓN
          </span>
        </div>

        {/* Selected Movies Section */}
        <div className="py-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-rose-300 text-xs font-bold uppercase tracking-wider">
              <Film className="w-4 h-4 text-rose-400" />
              <span>{movies.length === 1 ? 'Película seleccionada' : `Maratón: ${movies.length} películas`}</span>
            </div>

            {totalRuntimeMinutes > 0 && (
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3 text-rose-400" />
                <span>Tiempo total: {formatRuntime(totalRuntimeMinutes)}</span>
              </span>
            )}
          </div>

          <div className="space-y-3">
            {movies.map((movie) => {
              const posterUrl = getImageUrl(movie.posterPath, 'w500');
              const releaseStatus = getReleaseStatus(movie.releaseDate);

              return (
                <div
                  key={movie.id}
                  className="flex items-center gap-4 p-3 rounded-2xl bg-slate-900/80 border border-slate-800"
                >
                  {/* Poster thumbnail */}
                  <div className="w-14 h-20 rounded-xl overflow-hidden bg-slate-950 border border-rose-500/20 shadow-md shrink-0">
                    {posterUrl ? (
                      <img
                        src={posterUrl}
                        alt={movie.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-1 text-center bg-slate-950">
                        <Film className="w-4 h-4 text-rose-400 mb-0.5" />
                        <span className="text-[8px] text-slate-400">Sin foto</span>
                      </div>
                    )}
                  </div>

                  {/* Movie Info */}
                  <div className="flex-1 min-w-0 text-left space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        {movie.genre}
                      </span>
                      <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-purple-950/70 border border-purple-500/40 text-purple-300">
                        {releaseStatus.label}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {formatRuntime(movie.runtime)}
                      </span>
                    </div>

                    <h4 className="text-sm sm:text-base font-bold font-display text-white truncate">
                      {movie.title}
                    </h4>

                    {movie.overview && (
                      <p className="text-xs text-slate-400 line-clamp-1">
                        {movie.overview}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Perforated ticket line with circles */}
        <div className="ticket-divider" />

        {/* Plan Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2 text-left">
          {/* Date */}
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-400 text-xs font-semibold uppercase tracking-wider">
              <Calendar className="w-4 h-4" />
              <span>Fecha de la cita</span>
            </div>
            <p className="text-base font-bold text-white">
              {formattedDate}
            </p>
          </div>

          {/* Drink */}
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-400 text-xs font-semibold uppercase tracking-wider">
              <Wine className="w-4 h-4" />
              <span>Bebida</span>
            </div>
            <p className="text-base font-bold text-white">
              {drink.type}
            </p>
            {drink.detail && (
              <p className="text-xs text-slate-300">
                Detalle: <span className="text-rose-300 font-medium">{drink.detail}</span>
              </p>
            )}
          </div>

          {/* Food (spans 2 cols on tablet+) */}
          <div className="sm:col-span-2 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 text-xs font-semibold uppercase tracking-wider">
              <UtensilsCrossed className="w-4 h-4" />
              <span>Menú elegido</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {foodList.map((item, index) => (
                <span
                  key={index}
                  className="px-3 py-1 rounded-xl bg-slate-800/90 border border-slate-700 text-xs font-medium text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>

            {food.notes && food.notes.trim() && (
              <p className="text-xs text-slate-400 pt-1 border-t border-slate-800">
                <span className="text-rose-400 font-semibold">Aclaración:</span> {food.notes}
              </p>
            )}
          </div>
        </div>

        {/* Romantic Message Box */}
        <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-2 text-left">
          <label
            htmlFor="romanticMessage"
            className="block text-xs font-semibold text-rose-300 uppercase tracking-wider flex items-center gap-1.5"
          >
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
            <span>Mensaje para vos</span>
          </label>
          <textarea
            id="romanticMessage"
            rows={3}
            value={romanticMessage}
            onChange={(e) => onChangeMessage(e.target.value)}
            placeholder="Escribí un mensajito especial..."
            className="w-full px-4 py-3 rounded-2xl bg-slate-900/90 border border-rose-500/30 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 resize-none font-serif leading-relaxed"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <button
          type="button"
          onClick={onEdit}
          disabled={isSubmitting}
          className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Edit3 className="w-4 h-4" />
          <span>Editar plan</span>
        </button>

        <button
          type="button"
          onClick={onConfirm}
          disabled={isSubmitting}
          className="w-full sm:flex-1 py-4 px-8 rounded-2xl bg-gradient-to-r from-rose-600 via-rose-500 to-rose-600 hover:from-rose-500 hover:to-rose-400 text-white font-bold text-base transition-all duration-300 shadow-xl shadow-rose-600/40 hover:shadow-rose-500/60 transform hover:-translate-y-0.5 flex items-center justify-center gap-3 disabled:opacity-75 disabled:cursor-wait"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin text-white" />
              <span>Confirmando y notificando…</span>
            </>
          ) : (
            <>
              <Heart className="w-5 h-5 fill-white animate-pulse" />
              <span>Confirmar nuestra cita</span>
              <Sparkles className="w-4 h-4 text-rose-200" />
            </>
          )}
        </button>
      </div>
    </section>
  );
};
