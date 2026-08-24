import React, { useState } from 'react';
import {
  Heart,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import type { DateNightPlan, SelectedMovie, DatePlan, FoodSelection, DrinkSelection, StepNumber } from './types/plan';
import { ProgressSteps } from './components/ProgressSteps';
import { MovieSelector } from './components/MovieSelector';
import { DateSelector } from './components/DateSelector';
import { FoodSelector } from './components/FoodSelector';
import { DrinkSelector } from './components/DrinkSelector';
import { PlanSummary } from './components/PlanSummary';
import { SuccessModal } from './components/SuccessModal';
import { validateStep } from './utils/validation';
import { sendInvitationToLambda } from './services/invitationService';

const INITIAL_PLAN: DateNightPlan = {
  movies: [],
  datePlan: {
    date: '',
  },
  food: {
    selected: ['Pizza', 'Pochoclos'],
    otherFood: '',
    notes: '',
  },
  drink: {
    type: 'Gaseosa',
    detail: 'Coca-Cola',
  },
  romanticMessage: 'Me encantaría compartir este plan de películas y maratón con vos ❤️',
};

export const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<StepNumber>(1);
  const [maxStepReached, setMaxStepReached] = useState<StepNumber>(1);
  const [plan, setPlan] = useState<DateNightPlan>(INITIAL_PLAN);
  const [stepError, setStepError] = useState<string | null>(null);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [lambdaMessage, setLambdaMessage] = useState<string | null>(null);

  // Toggle movie selection (Step 1)
  const handleToggleMovie = (movie: SelectedMovie) => {
    setPlan((prev) => {
      const exists = prev.movies.some((m) => m.id === movie.id);
      const updatedMovies = exists
        ? prev.movies.filter((m) => m.id !== movie.id)
        : [...prev.movies, movie];

      return {
        ...prev,
        movies: updatedMovies,
      };
    });
    setStepError(null);
  };

  // Update date plan (Step 2)
  const handleChangeDatePlan = (datePlan: DatePlan) => {
    setPlan((prev) => ({
      ...prev,
      datePlan,
    }));
    setStepError(null);
  };

  // Update food selection (Step 3)
  const handleChangeFood = (food: FoodSelection) => {
    setPlan((prev) => ({
      ...prev,
      food,
    }));
    setStepError(null);
  };

  // Update drink selection (Step 3)
  const handleChangeDrink = (drink: DrinkSelection) => {
    setPlan((prev) => ({
      ...prev,
      drink,
    }));
    setStepError(null);
  };

  // Update romantic message (Step 4)
  const handleChangeMessage = (romanticMessage: string) => {
    setPlan((prev) => ({
      ...prev,
      romanticMessage,
    }));
  };

  // Navigate to previous step
  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setStepError(null);
      setCurrentStep((prev) => (prev - 1) as StepNumber);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Validate and advance to next step
  const handleNextStep = () => {
    const validation = validateStep(currentStep, plan);
    if (!validation.isValid) {
      setStepError(validation.errorMessage || 'Completá los campos requeridos para continuar.');
      return;
    }

    setStepError(null);
    const next = (currentStep + 1) as StepNumber;
    setCurrentStep(next);
    if (next > maxStepReached) {
      setMaxStepReached(next);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Direct step navigation from ProgressSteps
  const handleStepJump = (step: StepNumber) => {
    if (step <= maxStepReached) {
      setStepError(null);
      setCurrentStep(step);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Confirm plan and send to AWS Lambda
  const handleConfirmPlan = async () => {
    const validation = validateStep(4, plan);
    if (!validation.isValid) {
      setStepError(validation.errorMessage || 'Faltan datos para confirmar.');
      return;
    }

    try {
      setIsSubmitting(true);
      setStepError(null);

      const result = await sendInvitationToLambda(plan);

      if (result.ok) {
        setLambdaMessage(result.message || '¡Notificación enviada a Discord!');
      } else {
        // Log error and notify user, but still allow opening modal to save ticket / share on WhatsApp
        console.warn('Lambda notification error:', result.error);
        setLambdaMessage(null);
      }

      setIsSuccessModalOpen(true);
    } catch (err: unknown) {
      console.error('Error during confirmation:', err);
      setIsSuccessModalOpen(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Restart / reset plan
  const handleReset = () => {
    if (window.confirm('¿Querés reiniciar la selección de la cita?')) {
      setPlan(INITIAL_PLAN);
      setCurrentStep(1);
      setMaxStepReached(1);
      setStepError(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-slate-100 selection:bg-rose-500 selection:text-white">
      {/* Top Header / Navigation Bar */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-rose-500/20 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-4 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-tr from-rose-600 to-rose-400 flex items-center justify-center text-white shadow-lg shadow-rose-600/40">
              <Heart className="w-5 h-5 fill-white" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold font-display tracking-tight text-white flex items-center gap-1.5">
                <span>Plan de Películas</span>
                <span className="text-rose-400 text-xs px-2 py-0.5 rounded-full bg-rose-500/10 border border-rose-500/30">
                  2026
                </span>
              </h1>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Invitación especial desde la tarde hasta el otro día
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={handleReset}
                title="Reiniciar plan"
                className="p-2 rounded-xl text-slate-400 hover:text-rose-300 hover:bg-slate-800/60 border border-slate-800 text-xs flex items-center gap-1.5 transition"
              >
                <RotateCcw className="w-4 h-4" />
                <span className="hidden sm:inline">Reiniciar</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Progress Wizard Bar */}
      <div className="w-full bg-slate-950/60 border-b border-slate-800/60 backdrop-blur-md">
        <ProgressSteps
          currentStep={currentStep}
          maxStepReached={maxStepReached}
          onStepClick={handleStepJump}
        />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 sm:py-10 space-y-6">
        {/* Accessible Error Alert Banner */}
        {stepError && (
          <div
            role="alert"
            aria-live="polite"
            className="p-4 rounded-2xl bg-rose-950/80 border border-rose-500/50 text-rose-200 text-sm flex items-center gap-3 shadow-lg shadow-rose-950/50 animate-shake"
          >
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            <span className="font-medium flex-1">{stepError}</span>
            <button
              type="button"
              onClick={() => setStepError(null)}
              className="text-xs underline hover:text-white"
            >
              Cerrar
            </button>
          </div>
        )}

        {/* Step 1: Movie Selection (Multiple Movies Supported) */}
        {currentStep === 1 && (
          <MovieSelector
            selectedMovies={plan.movies}
            onToggleMovie={handleToggleMovie}
          />
        )}

        {/* Step 2: Date in September 2026 */}
        {currentStep === 2 && (
          <DateSelector
            datePlan={plan.datePlan}
            onChangeDatePlan={handleChangeDatePlan}
          />
        )}

        {/* Step 3: Food and Drinks */}
        {currentStep === 3 && (
          <section className="space-y-8 max-w-2xl mx-auto">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Paso 3 de 4</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display text-white tracking-tight">
                Ahora falta lo más importante: ¿qué comemos? 🍿
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Elegí tus comidas y bebidas favoritas para acompañar la función.
              </p>
            </div>

            <FoodSelector
              foodSelection={plan.food}
              onChangeFood={handleChangeFood}
            />

            <DrinkSelector
              drinkSelection={plan.drink}
              onChangeDrink={handleChangeDrink}
            />
          </section>
        )}

        {/* Step 4: Confirmation & Summary */}
        {currentStep === 4 && (
          <PlanSummary
            plan={plan}
            onChangeMessage={handleChangeMessage}
            onConfirm={handleConfirmPlan}
            onEdit={() => setCurrentStep(1)}
            isSubmitting={isSubmitting}
          />
        )}

        {/* Bottom Wizard Navigation Footer (Steps 1, 2, 3) */}
        {currentStep < 4 && (
          <div className="pt-8 flex items-center justify-between gap-4 border-t border-slate-800/80">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handlePreviousStep}
                className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-sm font-semibold transition flex items-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>
            ) : (
              <div />
            )}

            <button
              type="button"
              onClick={handleNextStep}
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white text-sm sm:text-base font-bold transition shadow-lg shadow-rose-600/40 flex items-center gap-2 transform hover:-translate-y-0.5"
            >
              <span>Siguiente paso</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full py-6 mt-12 border-t border-slate-900 bg-slate-950/80 text-center text-xs text-slate-400 space-y-1">
        <p className="flex items-center justify-center gap-1.5 text-slate-400">
          <span>Hecho con</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline animate-pulse" />
          <span>para una cita de películas perfecta</span>
        </p>
        <p className="text-[11px] text-slate-400">
          Películas reales provistas por TMDb API v3 • Estrenos 2026
        </p>
      </footer>

      {/* Success Celebration Modal */}
      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        plan={plan}
        lambdaMessage={lambdaMessage}
      />
    </div>
  );
};

export default App;
