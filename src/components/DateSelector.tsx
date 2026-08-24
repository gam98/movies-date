import React from 'react';
import { Calendar as CalendarIcon, Sparkles } from 'lucide-react';
import type { DatePlan } from '../types/plan';
import { getSeptember2026Calendar, DAYS_OF_WEEK, formatFullDate } from '../utils/date';
import { isDateUnavailable } from '../data/unavailableDates';

interface DateSelectorProps {
  datePlan: DatePlan;
  onChangeDatePlan: (datePlan: DatePlan) => void;
}

export const DateSelector: React.FC<DateSelectorProps> = ({
  datePlan,
  onChangeDatePlan,
}) => {
  const { paddingDays, days } = getSeptember2026Calendar();

  const handleSelectDay = (dateString: string) => {
    if (isDateUnavailable(dateString)) return;
    onChangeDatePlan({
      date: dateString,
    });
  };

  return (
    <section className="space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-wider mb-1">
          <CalendarIcon className="w-3.5 h-3.5" />
          <span>Paso 2 de 4</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display text-white tracking-tight">
          ¿Qué día de septiembre te queda mejor? 📅
        </h2>
        <p className="text-sm sm:text-base text-slate-300">
          Elegí una fecha de septiembre de 2026 para nuestro día de pelis y maratón juntos.
        </p>
      </div>

      {/* Calendar Card */}
      <div className="glass-panel rounded-3xl p-5 sm:p-7 border border-rose-500/20 shadow-2xl space-y-4">
        {/* Month & Year Title */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
              Septiembre 2026
            </h3>
            <p className="text-xs text-rose-400 font-medium">
              Elegí un día disponible en el calendario
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-3 h-3 rounded-full bg-slate-800 border border-rose-500/40" />
              Disponible
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="w-3 h-3 rounded-full bg-slate-900/90 border border-slate-800 opacity-60" />
              Ocupado
            </span>
          </div>
        </div>

        {/* Days of Week Header */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center">
          {DAYS_OF_WEEK.map((day) => (
            <div
              key={day}
              className="text-xs font-bold text-slate-400 uppercase tracking-wider py-1"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2" role="grid" aria-label="Calendario de Septiembre 2026">
          {/* Padding days from previous month */}
          {Array.from({ length: paddingDays }).map((_, index) => (
            <div
              key={`pad-${index}`}
              className="h-11 sm:h-14 rounded-xl opacity-10 bg-slate-900 pointer-events-none"
              aria-hidden="true"
            />
          ))}

          {/* Days of September */}
          {days.map((item) => {
            const isUnavailable = isDateUnavailable(item.dateString);
            const isSelected = datePlan.date === item.dateString;
            const isWeekend = item.dayOfWeek === 5 || item.dayOfWeek === 6;

            return (
              <button
                key={item.dateString}
                type="button"
                role="gridcell"
                aria-selected={isSelected}
                aria-disabled={isUnavailable}
                disabled={isUnavailable}
                onClick={() => handleSelectDay(item.dateString)}
                className={`group relative h-11 sm:h-14 rounded-xl sm:rounded-2xl transition-all duration-200 flex flex-col items-center justify-center font-medium focus:outline-none focus:ring-2 focus:ring-rose-400 ${
                  isSelected
                    ? 'bg-gradient-to-tr from-rose-600 to-rose-500 text-white font-bold shadow-lg shadow-rose-600/50 scale-105 z-10 ring-2 ring-white/30'
                    : isUnavailable
                    ? 'bg-slate-950/50 text-slate-400 border border-slate-900 cursor-not-allowed line-through opacity-40'
                    : 'bg-slate-900/80 hover:bg-rose-950/60 text-slate-200 hover:text-white border border-slate-800/90 hover:border-rose-500/40 hover:scale-105'
                }`}
              >
                <span className="text-sm sm:text-base">{item.dayNumber}</span>
                {isWeekend && !isUnavailable && !isSelected && (
                  <span className="w-1 h-1 rounded-full bg-rose-400/80 mt-0.5" />
                )}
                {isSelected && (
                  <span className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Date Card */}
      <div className="glass-panel rounded-2xl p-5 border border-rose-500/20">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-rose-600/20 border border-rose-500/30 text-rose-400 flex items-center justify-center shrink-0">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-rose-400 uppercase tracking-wider">
                Fecha de nuestra cita
              </p>
              <p className="text-base sm:text-lg font-bold text-white">
                {datePlan.date ? (
                  formatFullDate(datePlan.date)
                ) : (
                  <span className="text-slate-400 font-normal italic">
                    Hacé click en un día del calendario arriba
                  </span>
                )}
              </p>
            </div>
          </div>

          {datePlan.date && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-950/70 border border-rose-500/30 text-rose-300 text-xs font-medium self-stretch sm:self-auto justify-center">
              <Sparkles className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              <span>Día perfecto confirmado</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
