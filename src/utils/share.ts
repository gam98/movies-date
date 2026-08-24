import { toPng } from 'html-to-image';
import type { DateNightPlan } from '../types/plan';
import { formatFullDate } from './date';

/**
 * Formats the plan into an attractive text message with emojis
 */
export function formatPlanSummaryText(plan: DateNightPlan): string {
  const formattedDate = formatFullDate(plan.datePlan.date);
  const movieTitles = plan.movies.map((m) => `${m.title} (${m.genre})`).join(', ');

  const foods = plan.food.selected
    .map((f) => (f === 'Otra opción' && plan.food.otherFood.trim() ? plan.food.otherFood.trim() : f))
    .join(', ');

  const drink = `${plan.drink.type}${plan.drink.detail ? ` (${plan.drink.detail})` : ''}`;

  let text = `🍿🎬 *NUESTRO PLAN DE PELÍCULAS Y MARATÓN* ❤️✨\n\n`;
  text += `🎬 *${plan.movies.length === 1 ? 'Película' : 'Películas'}*: ${movieTitles}\n`;
  text += `📅 *Fecha*: ${formattedDate}\n`;
  text += `🍕 *Menú*: ${foods}${plan.food.notes ? ` *(Notas: ${plan.food.notes})*` : ''}\n`;
  text += `🍷 *Bebida*: ${drink}\n\n`;

  if (plan.romanticMessage?.trim()) {
    text += `💌 *Mensaje*: "${plan.romanticMessage.trim()}"\n\n`;
  }

  text += `¡Todo listo para nuestra cita! 🥰🎟️`;

  return text;
}

/**
 * Generates a direct WhatsApp share URL
 */
export function getWhatsAppShareUrl(plan: DateNightPlan): string {
  const text = formatPlanSummaryText(plan);
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
}

/**
 * Captures an HTML element and triggers a download as a PNG image
 */
export async function downloadElementAsImage(
  element: HTMLElement,
  filename = 'invitacion-cine-cita.png'
): Promise<void> {
  try {
    const dataUrl = await toPng(element, {
      quality: 0.95,
      pixelRatio: 2, // High resolution for crisp text & images
      cacheBust: true,
      backgroundColor: '#030712', // slate-950
    });

    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error('Error generating image from DOM:', error);
    throw new Error('No se pudo generar la imagen de la invitación.');
  }
}

/**
 * Shares the invitation using the native Web Share API or falls back to WhatsApp
 */
export async function sharePlan(
  plan: DateNightPlan
): Promise<{ success: boolean; method: 'web-share' | 'whatsapp' }> {
  const text = formatPlanSummaryText(plan);

  if (navigator.share) {
    try {
      // If Web Share API is available, try sharing
      await navigator.share({
        title: '🍿 Invitación: Noche de Películas ❤️',
        text,
      });
      return { success: true, method: 'web-share' };
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') {
        // User cancelled share dialog
        return { success: false, method: 'web-share' };
      }
      // If share failed, fall through to WhatsApp
    }
  }

  // Fallback to direct WhatsApp link
  const waUrl = getWhatsAppShareUrl(plan);
  window.open(waUrl, '_blank', 'noopener,noreferrer');
  return { success: true, method: 'whatsapp' };
}
