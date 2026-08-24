import type { DateNightPlan, LambdaInvitationPayload, InvitationApiResponse } from '../types/plan';
import { formatFullDate } from '../utils/date';
import { getImageUrl } from './tmdb';

const LAMBDA_API_URL = import.meta.env.VITE_LAMBDA_API_URL || '';

/**
 * Transforms DateNightPlan into the structured payload expected by the AWS Lambda
 */
export function buildLambdaPayload(plan: DateNightPlan): LambdaInvitationPayload {
  const formattedDate = formatFullDate(plan.datePlan.date);

  const formattedFoods = plan.food.selected.map((item) => {
    if (item === 'Otra opción' && plan.food.otherFood.trim()) {
      return `${plan.food.otherFood.trim()} (Otra)`;
    }
    return item;
  });

  const firstPoster = plan.movies[0]?.posterPath
    ? getImageUrl(plan.movies[0].posterPath, 'w500')
    : null;

  return {
    movies: plan.movies.map((m) => ({
      id: m.id,
      title: m.title,
      genre: m.genre,
      runtime: m.runtime,
      posterUrl: getImageUrl(m.posterPath, 'w500'),
    })),
    date: plan.datePlan.date,
    formattedDate,
    food: formattedFoods,
    foodNotes: plan.food.notes?.trim() || '',
    drink: {
      type: plan.drink.type,
      detail: plan.drink.detail?.trim() || '',
    },
    romanticMessage: plan.romanticMessage?.trim() || '',
    posterUrl: firstPoster,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Sends the invitation plan to AWS Lambda to notify Discord
 */
export async function sendInvitationToLambda(plan: DateNightPlan): Promise<InvitationApiResponse> {
  const payload = buildLambdaPayload(plan);

  if (!LAMBDA_API_URL) {
    console.warn(
      '⚠️ VITE_LAMBDA_API_URL no está configurada en .env. El plan continuará localmente sin llamada remota a Lambda.'
    );
    return {
      ok: true,
      message: 'Plan confirmado localmente (sin Lambda configurada)',
    };
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000); // 12s timeout

    const response = await fetch(LAMBDA_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        ok: false,
        error: errorData.error || `Error del servidor (${response.status})`,
      };
    }

    const data = await response.json().catch(() => ({ ok: true }));
    return {
      ok: true,
      message: data.message || 'Invitación enviada correctamente',
    };
  } catch (error: unknown) {
    console.error('Error enviando la invitación a AWS Lambda:', error);
    const isAbort = error instanceof Error && error.name === 'AbortError';
    return {
      ok: false,
      error: isAbort
        ? 'El servidor tardó demasiado en responder.'
        : error instanceof Error
        ? error.message
        : 'Error de conexión al enviar la invitación.',
    };
  }
}
