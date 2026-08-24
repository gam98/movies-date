import React from 'react';
import { Film, Calendar, Popcorn, HeartHandshake } from 'lucide-react';
import type { StepNumber } from '../types/plan';

interface ProgressStepsProps {
  currentStep: StepNumber;
  onStepClick?: (step: StepNumber) => void;
  maxStepReached: StepNumber;
}

const STEPS = [
  { step: 1, title: 'Película', icon: Film },
  { step: 2, title: 'Fecha', icon: Calendar },
  { step: 3, title: 'Menú', icon: Popcorn },
  { step: 4, title: 'Confirmar', icon: HeartHandshake },
] as const;

export const ProgressSteps: React.FC<ProgressStepsProps> = ({
  currentStep,
  onStepClick,
  maxStepReached,
}) => {
  return (
    <nav aria-label="Progreso de la invitación" className="w-full max-w-xl mx-auto px-2 py-4">
      <ol className="flex items-center justify-between relative">
        {/* Background Connecting Line */}
        <div className="absolute left-6 right-6 top-5 h-0.5 bg-slate-800 -z-0" />
        
        {/* Active Filled Line */}
        <div
          className="absolute left-6 top-5 h-0.5 bg-gradient-to-r from-rose-500 via-purple-500 to-rose-400 transition-all duration-500 ease-out -z-0"
          style={{
            width: `${((Math.min(currentStep, 4) - 1) / (STEPS.length - 1)) * 100}%`,
            maxWidth: 'calc(100% - 48px)',
          }}
        />

        {STEPS.map(({ step, title, icon: Icon }) => {
          const isCompleted = step < currentStep;
          const isCurrent = step === currentStep;
          const isAccessible = step <= maxStepReached;

          return (
            <li key={step} className="flex flex-col items-center relative z-10">
              <button
                type="button"
                onClick={() => isAccessible && onStepClick?.(step as StepNumber)}
                disabled={!isAccessible}
                aria-current={isCurrent ? 'step' : undefined}
                aria-label={`Paso ${step}: ${title}${isCompleted ? ' (Completado)' : isCurrent ? ' (Actual)' : ''}`}
                className={`flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 ${
                  isCurrent
                    ? 'bg-gradient-to-tr from-rose-600 to-rose-400 text-white ring-4 ring-rose-500/30 scale-110 shadow-lg shadow-rose-500/50'
                    : isCompleted
                    ? 'bg-rose-950 border border-rose-500 text-rose-300 hover:bg-rose-900 cursor-pointer'
                    : 'bg-slate-900 border border-slate-700 text-slate-500 cursor-not-allowed'
                }`}
              >
                <Icon className={`w-5 h-5 ${isCurrent ? 'animate-pulse-gentle' : ''}`} />
              </button>
              <span
                className={`mt-2 text-xs font-medium tracking-wide transition-colors duration-200 ${
                  isCurrent
                    ? 'text-rose-400 font-semibold drop-shadow'
                    : isCompleted
                    ? 'text-slate-300'
                    : 'text-slate-500'
                }`}
              >
                {title}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
