import React, { useEffect, useState, useRef } from 'react';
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
  Download,
  Loader2,
  Ticket,
  MessageCircle,
} from 'lucide-react';
import type { DateNightPlan } from '../types/plan';
import { formatFullDate, formatRuntime } from '../utils/date';
import { getImageUrl } from '../services/tmdb';
import { downloadElementAsImage, sharePlan, formatPlanSummaryText } from '../utils/share';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: DateNightPlan;
  lambdaMessage?: string | null;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({
  isOpen,
  onClose,
  plan,
  lambdaMessage,
}) => {
  const [copied, setCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const ticketRef = useRef<HTMLDivElement>(null);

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
    const text = formatPlanSummaryText(plan);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback
    }
  };

  const handleDownloadImage = async () => {
    if (!ticketRef.current || isExporting) return;
    try {
      setIsExporting(true);
      await downloadElementAsImage(ticketRef.current, `invitacion-cita-cine-${plan.datePlan.date || '2026'}.png`);
    } catch (err) {
      console.error('Error generating invitation image:', err);
      alert('Hubo un error al generar la imagen. Intentá copiar el texto o compartir por WhatsApp.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleShareWhatsApp = async () => {
    if (isSharing) return;
    try {
      setIsSharing(true);
      await sharePlan(plan);
    } finally {
      setIsSharing(false);
    }
  };

  const formattedDate = formatFullDate(plan.datePlan.date);
  const totalRuntimeMinutes = plan.movies.reduce((acc, m) => acc + (m.runtime || 0), 0);

  const foods = plan.food.selected
    .map((f) => (f === 'Otra opción' && plan.food.otherFood.trim() ? plan.food.otherFood.trim() : f))
    .join(', ');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
    >
      <div className="relative w-full max-w-xl glass-panel rounded-3xl p-5 sm:p-7 border border-rose-500/50 shadow-2xl overflow-hidden text-center space-y-5 max-h-[92vh] overflow-y-auto">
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

        {/* Header Icon & Title */}
        <div className="space-y-2">
          <div className="relative mx-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-rose-600 to-rose-400 flex items-center justify-center text-white shadow-xl shadow-rose-600/50 animate-bounce">
            <Heart className="w-8 h-8 sm:w-10 sm:h-10 fill-white animate-pulse" />
            <Sparkles className="absolute -top-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 text-amber-300 animate-spin" />
          </div>

          <h2
            id="success-title"
            className="text-2xl sm:text-3xl font-extrabold font-display text-white tracking-tight"
          >
            ¡Cita confirmada! 🎉
          </h2>
          <p className="text-sm sm:text-base text-rose-300 font-medium leading-relaxed">
            Preparate para un gran día y maratón de películas juntos 🍿🎬❤️
          </p>

          {lambdaMessage && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 text-xs font-medium">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>{lambdaMessage}</span>
            </div>
          )}
        </div>

        {/* Printable / Downloadable Ticket Card */}
        <div
          ref={ticketRef}
          id="invitation-ticket-export"
          className="p-5 sm:p-6 rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-950 border-2 border-rose-500/40 text-left space-y-4 shadow-2xl relative overflow-hidden"
        >
          {/* Ticket Header */}
          <div className="flex items-center justify-between pb-3 border-b border-rose-500/20">
            <div className="flex items-center gap-2">
              <Ticket className="w-5 h-5 text-rose-400 shrink-0" />
              <span className="font-display font-black text-sm sm:text-base text-white tracking-wider">
                CINEMA DATE PASS
              </span>
            </div>
            <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded bg-rose-950/90 text-rose-300 border border-rose-500/40">
              VIP 2026
            </span>
          </div>

          {/* Movies List */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-rose-400 uppercase tracking-wider">
              <div className="flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5" />
                <span>{plan.movies.length === 1 ? 'Película elegida' : `Maratón (${plan.movies.length} películas)`}</span>
              </div>
              {totalRuntimeMinutes > 0 && (
                <span className="text-[11px] text-slate-400 font-normal">{formatRuntime(totalRuntimeMinutes)}</span>
              )}
            </div>

            <div className="space-y-2">
              {plan.movies.map((m) => {
                const poster = getImageUrl(m.posterPath, 'w200');
                return (
                  <div
                    key={m.id}
                    className="flex items-center gap-3 p-2.5 rounded-2xl bg-slate-950/70 border border-slate-800"
                  >
                    {poster ? (
                      <img
                        src={poster}
                        alt={m.title}
                        crossOrigin="anonymous"
                        className="w-10 h-14 object-cover rounded-lg shrink-0 border border-rose-500/20"
                      />
                    ) : (
                      <div className="w-10 h-14 rounded-lg bg-slate-900 flex items-center justify-center shrink-0 border border-slate-800">
                        <Film className="w-4 h-4 text-rose-400" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300">
                          {m.genre}
                        </span>
                        <span className="text-[10px] text-slate-400">{formatRuntime(m.runtime)}</span>
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-white truncate">{m.title}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Grid Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
              <div className="flex items-center gap-1.5 text-rose-400 font-semibold">
                <Calendar className="w-3.5 h-3.5 shrink-0" />
                <span>Fecha</span>
              </div>
              <p className="text-white font-medium">{formattedDate}</p>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
              <div className="flex items-center gap-1.5 text-rose-400 font-semibold">
                <Wine className="w-3.5 h-3.5 shrink-0" />
                <span>Bebida</span>
              </div>
              <p className="text-white font-medium truncate">
                {plan.drink.type} {plan.drink.detail ? `(${plan.drink.detail})` : ''}
              </p>
            </div>

            <div className="sm:col-span-2 p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
              <div className="flex items-center gap-1.5 text-rose-400 font-semibold">
                <UtensilsCrossed className="w-3.5 h-3.5 shrink-0" />
                <span>Menú</span>
              </div>
              <p className="text-white font-medium">{foods || 'Comida a elección'}</p>
              {plan.food.notes && (
                <p className="text-[11px] text-slate-400 italic">Nota: {plan.food.notes}</p>
              )}
            </div>
          </div>

          {/* Romantic message note */}
          {plan.romanticMessage && (
            <div className="pt-2 border-t border-rose-500/20">
              <p className="text-xs text-rose-200 italic font-serif leading-relaxed text-center">
                "{plan.romanticMessage}"
              </p>
            </div>
          )}

          {/* Bottom Barcode Decorative */}
          <div className="pt-2 flex items-center justify-between border-t border-slate-800 text-[10px] text-slate-400 font-mono">
            <span>PASS #2026-DATE-VIP</span>
            <span>CINEMA MARATHON</span>
          </div>
        </div>

        {/* Action Sharing Buttons Grid */}
        <div className="space-y-2.5 pt-1">
          {/* WhatsApp Primary Share Button */}
          <button
            type="button"
            onClick={handleShareWhatsApp}
            disabled={isSharing}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white text-sm font-bold transition shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
          >
            <MessageCircle className="w-5 h-5 fill-white" />
            <span>Compartir por WhatsApp</span>
          </button>

          {/* Download Image and Copy Text Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleDownloadImage}
              disabled={isExporting}
              className="py-3 px-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 shadow-md"
            >
              {isExporting ? (
                <>
                  <Loader2 className="w-4 h-4 text-rose-400 animate-spin" />
                  <span>Generando imagen…</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-rose-400" />
                  <span>Guardar como Imagen</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopySummary}
              className="py-3 px-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 shadow-md"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">¡Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-rose-400" />
                  <span>Copiar invitación</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 text-xs text-slate-400 hover:text-white transition"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
