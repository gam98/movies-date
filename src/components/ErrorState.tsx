import React from 'react';
import { AlertCircle, RefreshCw, KeyRound } from 'lucide-react';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
  isTokenError?: boolean;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message,
  onRetry,
  isTokenError,
}) => {
  return (
    <div
      role="alert"
      aria-live="polite"
      className="glass-card rounded-2xl p-6 sm:p-8 text-center max-w-lg mx-auto my-6 border border-rose-500/30"
    >
      <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-rose-950/80 border border-rose-500/40 flex items-center justify-center text-rose-400">
        {isTokenError ? (
          <KeyRound className="w-7 h-7 animate-pulse" />
        ) : (
          <AlertCircle className="w-7 h-7" />
        )}
      </div>

      <h3 className="text-lg sm:text-xl font-bold font-display text-white mb-2">
        {isTokenError ? 'Falta configurar TMDb API' : 'Hubo un inconveniente al cargar las películas'}
      </h3>

      <p className="text-sm text-slate-300 mb-6 leading-relaxed">
        {message}
      </p>

      {isTokenError && (
        <div className="bg-slate-900/90 rounded-xl p-3 mb-6 text-xs text-left text-slate-300 font-mono border border-slate-800">
          <p className="text-rose-400 font-semibold mb-1">// Agregá tu token en .env:</p>
          <code>VITE_TMDB_ACCESS_TOKEN=tu_token_de_tmdb</code>
        </div>
      )}

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white font-medium text-sm transition shadow-lg shadow-rose-600/30"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Reintentar</span>
        </button>
      )}
    </div>
  );
};
