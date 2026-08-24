import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Heart,
  Sparkles,
  Copy,
  Check,
  Calendar,
  Film,
  UtensilsCrossed,
  Wine,
  X,
} from 'lucide-react';
import type { DateNightPlan } from '../types/plan';
import { formatFullDate } from '../utils/date';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: DateNightPlan;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({
  isOpen,
  onClose,
  plan,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Trigger romantic & cinema confetti burst
      try {
        const count = 200;
        const defaults = {
          origin: { y: 0.7 },
        };

        const fire = (particleRatio: number, opts: confetti.Options) => {
          confetti({
            ...defaults,
            ...opts,
            particleCount: Math.floor(count * particleRatio),
          });
        };

        fire(0.25, {
          spread: 26,
          startVelocity: 55,
          colors: ['#f43f5e', '#fb7185', '#fda4af', '#ffffff', '#e11d48'],
        });
        fire(0.2, {
          spread: 60,
          colors: ['#a855f7', '#ec4899', '#f43f5e'],
        });
        fire(0.35, {
          spread: 100,
          decay: 0.91,
          scalar: 0.8,
          colors: ['#ffd700', '#f43f5e', '#ffffff'],
        });
        fire(0.1, {
          spread: 120,
          startVelocity: 25,
          decay: 0.92,
          colors: ['#e11d48', '#be123c', '#881337'],
        });
      } catch (e) {
        console.error('Confetti animation error', e);
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopySummary = async () => {
    const formattedDate = formatFullDate(plan.datePlan.date);
    const movieTitles = plan.movies.map((m) => `${m.title} (${m.genre})`).join(', ');
    const foods = plan.food.selected.map((f) =>
      f === 'Otra opción' && plan.food.otherFood ? plan.food.otherFood : f
    ).join(', ');

    const text = `🍿🎬 NUESTRO PLAN DE PELÍCULAS Y MARATÓN ❤️\n\n` +
      `🎬 ${plan.movies.length === 1 ? 'Película' : 'Películas / Maratón'}: ${movieTitles}\n` +
      `📅 Fecha: ${formattedDate}\n` +
      `🍕 Menú: ${foods}${plan.food.notes ? ` (Notas: ${plan.food.notes})` : ''}\n` +
      `🍷 Bebida: ${plan.drink.type}${plan.drink.detail ? ` (${plan.drink.detail})` : ''}\n\n` +
      `💌 "${plan.romanticMessage}"\n\n` +
      `¡Todo listo para nuestra cita y maratón! 🥰`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
    >
      <div className="relative w-full max-w-lg glass-panel rounded-3xl p-6 sm:p-8 border border-rose-500/50 shadow-2xl overflow-hidden text-center space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Decorative background glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-rose-600/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-600/30 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar modal"
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700/60 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Animated Heart Icon */}
        <div className="relative mx-auto w-20 h-20 rounded-full bg-gradient-to-tr from-rose-600 to-rose-400 flex items-center justify-center text-white shadow-xl shadow-rose-600/50 animate-bounce">
          <Heart className="w-10 h-10 fill-white animate-pulse" />
          <Sparkles className="absolute -top-1 -right-1 w-6 h-6 text-amber-300 animate-spin" />
        </div>

        {/* Title and Romantic Confirmation Text */}
        <div className="space-y-2">
          <h2
            id="success-title"
            className="text-2xl sm:text-3xl font-extrabold font-display text-white"
          >
            ¡Cita confirmada!
          </h2>
          <p className="text-base sm:text-lg text-rose-300 font-medium leading-relaxed">
            Preparate para un gran día y maratón de pelis juntos 🍿🎬❤️
          </p>
        </div>

        {/* Quick Ticket Badge */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-rose-500/30 text-left space-y-2.5 text-xs sm:text-sm">
          <div className="pb-2 border-b border-slate-800 space-y-1">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <Film className="w-4 h-4 shrink-0" />
              <span>{plan.movies.length === 1 ? 'Película' : 'Películas para la función'}</span>
            </div>
            <p className="text-white font-semibold">
              {plan.movies.map((m) => m.title).join(' • ')}
            </p>
          </div>

          <div className="flex items-center gap-2 text-slate-300">
            <Calendar className="w-3.5 h-3.5 text-rose-400 shrink-0" />
            <span>{formatFullDate(plan.datePlan.date)}</span>
          </div>

          <div className="flex items-center gap-2 text-slate-300">
            <UtensilsCrossed className="w-3.5 h-3.5 text-rose-400 shrink-0" />
            <span className="truncate">
              {plan.food.selected.join(', ')}
            </span>
          </div>

          <div className="flex items-center gap-2 text-slate-300">
            <Wine className="w-3.5 h-3.5 text-rose-400 shrink-0" />
            <span>
              {plan.drink.type} {plan.drink.detail ? `(${plan.drink.detail})` : ''}
            </span>
          </div>
        </div>

        {/* Romantic note quote */}
        {plan.romanticMessage && (
          <p className="text-xs sm:text-sm text-slate-300 italic font-serif px-4">
            "{plan.romanticMessage}"
          </p>
        )}

        {/* Modal Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={handleCopySummary}
            className="flex-1 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-sm font-semibold transition flex items-center justify-center gap-2 shadow-md"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400">¡Copiado al portapapeles!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-rose-400" />
                <span>Copiar invitación</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="py-3 px-6 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-bold transition shadow-lg shadow-rose-600/40"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
};
