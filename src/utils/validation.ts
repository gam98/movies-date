import type { DateNightPlan, StepNumber } from '../types/plan';

export interface ValidationResult {
  isValid: boolean;
  errorMessage?: string;
}

export function validateStep(step: StepNumber, plan: DateNightPlan): ValidationResult {
  switch (step) {
    case 1:
      if (!plan.movies || plan.movies.length === 0) {
        return {
          isValid: false,
          errorMessage: 'Por favor, elegí al menos una película para continuar.',
        };
      }
      return { isValid: true };

    case 2:
      if (!plan.datePlan.date) {
        return {
          isValid: false,
          errorMessage: 'Por favor, seleccioná un día disponible de septiembre.',
        };
      }
      return { isValid: true };

    case 3:
      if (plan.food.selected.length === 0) {
        return {
          isValid: false,
          errorMessage: 'Por favor, elegí al menos una opción de comida.',
        };
      }

      if (plan.food.selected.includes('Otra opción') && !plan.food.otherFood.trim()) {
        return {
          isValid: false,
          errorMessage: 'Por favor, escribí qué otra comida te gustaría.',
        };
      }

      if (!plan.drink.type) {
        return {
          isValid: false,
          errorMessage: 'Por favor, seleccioná una bebida principal.',
        };
      }

      if (plan.drink.type === 'Gaseosa' && !plan.drink.detail.trim()) {
        return {
          isValid: false,
          errorMessage: 'Por favor, indicá qué gaseosa preferís (ej.: Coca-Cola, Sprite, Pepsi).',
        };
      }

      if (plan.drink.type === 'Otra' && !plan.drink.detail.trim()) {
        return {
          isValid: false,
          errorMessage: 'Por favor, especificá la bebida que te gustaría.',
        };
      }

      return { isValid: true };

    case 4:
      if (!plan.movies || plan.movies.length === 0 || !plan.datePlan.date || plan.food.selected.length === 0 || !plan.drink.type) {
        return {
          isValid: false,
          errorMessage: 'Faltan datos del plan. Por favor, revisá los pasos anteriores.',
        };
      }
      return { isValid: true };

    default:
      return { isValid: true };
  }
}
