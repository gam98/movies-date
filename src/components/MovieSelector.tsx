import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Smile,
  Ghost,
  ChevronDown,
  Sparkles,
  Film,
  Check,
  X,
  Search,
  Star,
  Heart,
} from 'lucide-react';
import type { SelectedMovie } from '../types/plan';
import type { MovieGenreType, MovieTabType, TmdbMovie } from '../types/tmdb';
import {
  GENRES,
  getMoviesByGenre,
  getRecommendedMovies,
  searchMovies,
  getMovieDetails,
  TmdbError,
} from '../services/tmdb';
import { MovieCard } from './MovieCard';
import { MovieSkeleton } from './MovieSkeleton';
import { ErrorState } from './ErrorState';
import { EmptyMovieState } from './EmptyMovieState';

interface MovieSelectorProps {
  selectedMovies: SelectedMovie[];
  onToggleMovie: (movie: SelectedMovie) => void;
}

export const MovieSelector: React.FC<MovieSelectorProps> = ({
  selectedMovies,
  onToggleMovie,
}) => {
  const [activeTab, setActiveTab] = useState<MovieTabType>('Recomendadas');
  const [yearFilter, setYearFilter] = useState<number>(2026);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [appliedSearch, setAppliedSearch] = useState<string>('');

  const [movies, setMovies] = useState<SelectedMovie[]>([]);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isTokenError, setIsTokenError] = useState<boolean>(false);

  const isFirstLoad = useRef(true);

  // Enrich raw TMDb movies with exact runtime details
  const enrichMoviesWithDetails = async (
    rawMovies: TmdbMovie[],
    fallbackGenre: MovieGenreType
  ): Promise<SelectedMovie[]> => {
    return Promise.all(
      rawMovies.map(async (m) => {
        let runtime: number | null = null;
        let backdropPath = m.backdrop_path;
        let detectedGenre: MovieGenreType = fallbackGenre;

        if (m.genre_ids?.includes(GENRES.HORROR)) {
          detectedGenre = 'Terror';
        } else if (m.genre_ids?.includes(GENRES.COMEDY)) {
          detectedGenre = 'Comedia';
        } else if (fallbackGenre === 'Recomendada') {
          detectedGenre = 'Recomendada';
        }

        try {
          const details = await getMovieDetails(m.id);
          runtime = details.runtime || null;
          if (details.backdrop_path) backdropPath = details.backdrop_path;
          if (details.genres?.some((g) => g.id === GENRES.HORROR)) {
            detectedGenre = 'Terror';
          } else if (details.genres?.some((g) => g.id === GENRES.COMEDY)) {
            detectedGenre = 'Comedia';
          }
        } catch {
          runtime = null;
        }

        return {
          id: m.id,
          title: m.title,
          posterPath: m.poster_path,
          backdropPath,
          overview: m.overview || '',
          releaseDate: m.release_date || '',
          runtime,
          voteAverage: m.vote_average || 0,
          voteCount: m.vote_count || 0,
          genre: detectedGenre,
        };
      })
    );
  };

  // Main loader function
  const loadMovies = useCallback(
    async (
      tab: MovieTabType,
      targetPage: number = 1,
      targetYear: number = 2026,
      query: string = '',
      append: boolean = false
    ) => {
      if (append) {
        setIsLoadingMore(true);
      } else {
        setIsLoading(true);
      }
      setError(null);
      setIsTokenError(false);

      try {
        let data: { movies: TmdbMovie[]; totalPages: number; totalResults: number };
        let fallbackGenre: MovieGenreType = 'Comedia';

        if (query.trim()) {
          // Perform search
          data = await searchMovies(query.trim(), targetPage);
          fallbackGenre = 'Comedia';
        } else if (tab === 'Recomendadas') {
          // Fetch curated recommendations
          data = await getRecommendedMovies(targetPage);
          fallbackGenre = 'Recomendada';
        } else {
          // Discover by specific genre & year
          const genreId = tab === 'Comedia' ? GENRES.COMEDY : GENRES.HORROR;
          data = await getMoviesByGenre(genreId, targetPage, targetYear);
          fallbackGenre = tab;
        }

        const enriched = await enrichMoviesWithDetails(data.movies, fallbackGenre);

        setTotalPages(data.totalPages);
        setPage(targetPage);

        if (append) {
          setMovies((prev) => [...prev, ...enriched]);
        } else {
          setMovies(enriched);
        }
      } catch (err: unknown) {
        if (err instanceof TmdbError) {
          setError(err.message);
          setIsTokenError(err.statusCode === 401);
        } else {
          setError('Ocurrió un error inesperado al consultar TMDb.');
        }
      } finally {
        setIsLoading(false);
        setIsLoadingMore(false);
      }
    },
    []
  );

  // Load on tab, year, or appliedSearch change
  useEffect(() => {
    loadMovies(activeTab, 1, yearFilter, appliedSearch, false);
    isFirstLoad.current = false;
  }, [activeTab, yearFilter, appliedSearch, loadMovies]);

  // Handle Search submit
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedSearch(searchQuery.trim());
  };

  // Clear search
  const handleClearSearch = () => {
    setSearchQuery('');
    setAppliedSearch('');
  };

  const handleTabChange = (tab: MovieTabType) => {
    if (appliedSearch) {
      setAppliedSearch('');
      setSearchQuery('');
    }
    if (tab === activeTab && !appliedSearch) return;
    setActiveTab(tab);
    setYearFilter(2026);
  };

  const handleLoadMore = () => {
    if (page < totalPages && !isLoadingMore) {
      loadMovies(activeTab, page + 1, yearFilter, appliedSearch, true);
    }
  };

  const handleShowRecentMovies = () => {
    setYearFilter(2025);
  };

  const isMovieSelected = (id: number) => {
    return selectedMovies.some((m) => m.id === id);
  };

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2 max-w-xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-wider mb-1">
          <Film className="w-3.5 h-3.5" />
          <span>Paso 1 de 4</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display text-white tracking-tight">
          ¿Hacemos maratón de pelis juntos? 🎬❤️
        </h2>
        <p className="text-sm sm:text-base text-slate-300">
          Elegí todas las películas que quieras para compartir desde la tarde hasta el otro día.
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-xl mx-auto">
        <form
          onSubmit={handleSearchSubmit}
          className="relative flex items-center gap-2"
        >
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4 text-rose-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar película por título (ej.: Shrek, Scream, Intensamente...)"
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-slate-900/90 border border-slate-800 focus:border-rose-500 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/40 shadow-inner transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="submit"
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white font-semibold text-sm transition shadow-md shadow-rose-600/30 flex items-center gap-1.5 shrink-0"
          >
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">Buscar</span>
          </button>
        </form>
      </div>

      {/* Search Result Banner or Tabs */}
      {appliedSearch ? (
        <div className="max-w-xl mx-auto glass-card rounded-2xl p-3.5 px-4 flex items-center justify-between gap-3 border border-rose-500/30 animate-fadeIn">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-200 truncate">
            <Sparkles className="w-4 h-4 text-rose-400 shrink-0" />
            <span className="truncate">
              Resultados para: <strong className="text-white">"{appliedSearch}"</strong>
            </span>
          </div>

          <button
            type="button"
            onClick={handleClearSearch}
            className="text-xs text-rose-300 hover:text-white underline font-medium shrink-0 ml-2"
          >
            Volver a recomendadas
          </button>
        </div>
      ) : (
        /* Tabs: Recomendadas / Comedia / Terror */
        <div className="flex justify-center items-center gap-2">
          <div
            role="tablist"
            aria-label="Filtrar películas por categoría"
            className="glass-card p-1.5 rounded-2xl flex flex-wrap justify-center items-center gap-1.5 sm:gap-2 border border-slate-800/80"
          >
            {/* Recomendadas Tab */}
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'Recomendadas'}
              onClick={() => handleTabChange('Recomendadas')}
              className={`flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeTab === 'Recomendadas'
                  ? 'bg-gradient-to-r from-amber-500 via-rose-500 to-rose-600 text-white shadow-lg shadow-rose-600/40 ring-1 ring-amber-300/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
              <span>Recomendadas</span>
            </button>

            {/* Comedia Tab */}
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'Comedia'}
              onClick={() => handleTabChange('Comedia')}
              className={`flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeTab === 'Comedia'
                  ? 'bg-gradient-to-r from-rose-600 to-rose-500 text-white shadow-lg shadow-rose-600/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Smile className="w-4 h-4" />
              <span>Comedia</span>
            </button>

            {/* Terror Tab */}
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'Terror'}
              onClick={() => handleTabChange('Terror')}
              className={`flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeTab === 'Terror'
                  ? 'bg-gradient-to-r from-purple-600 to-rose-600 text-white shadow-lg shadow-purple-600/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Ghost className="w-4 h-4" />
              <span>Terror</span>
            </button>
          </div>
        </div>
      )}

      {/* Recommended Section Context Banner */}
      {!appliedSearch && activeTab === 'Recomendadas' && (
        <div className="max-w-xl mx-auto glass-card rounded-2xl p-3 px-4 flex items-center justify-between text-xs text-rose-300 border border-rose-500/30">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-rose-400 fill-rose-400 shrink-0" />
            <span>Selección especial de películas ideales para ver juntos</span>
          </div>
          <span className="text-[11px] text-slate-400 hidden sm:inline">
            Mejor valoradas
          </span>
        </div>
      )}

      {/* Alternative Year Banner (for Comedia / Terror tabs) */}
      {!appliedSearch && activeTab !== 'Recomendadas' && yearFilter !== 2026 && (
        <div className="max-w-xl mx-auto glass-card rounded-xl p-3 px-4 flex items-center justify-between text-xs text-amber-300 border border-amber-500/30">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Mostrando estrenos de {yearFilter} (modo alternativo)</span>
          </div>
          <button
            type="button"
            onClick={() => setYearFilter(2026)}
            className="underline hover:text-white font-medium ml-2"
          >
            Volver a 2026
          </button>
        </div>
      )}

      {/* Selected Movies Marathon Banner */}
      {selectedMovies.length > 0 && (
        <div className="max-w-2xl mx-auto glass-panel rounded-2xl p-4 border border-rose-500/50 shadow-lg shadow-rose-950/40 space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-rose-600/20 text-rose-400 flex items-center justify-center shrink-0 border border-rose-500/40">
                <Check className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-rose-300 uppercase tracking-wider">
                {selectedMovies.length === 1
                  ? '1 película elegida'
                  : `${selectedMovies.length} películas para la maratón`}
              </span>
            </div>

            <span className="text-xs text-slate-400 font-medium">
              Podés sumar de recomendadas, categorías o buscar por nombre
            </span>
          </div>

          {/* Chips of chosen movies */}
          <div className="flex flex-wrap gap-2 pt-1">
            {selectedMovies.map((m) => (
              <span
                key={m.id}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-rose-950/80 border border-rose-500/40 text-xs font-semibold text-white shadow-sm"
              >
                <span>{m.title}</span>
                <button
                  type="button"
                  onClick={() => onToggleMovie(m)}
                  title={`Quitar ${m.title}`}
                  className="p-0.5 rounded-full hover:bg-rose-800 text-rose-300 hover:text-white transition"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="min-h-[300px]">
        {/* Loading State */}
        {isLoading ? (
          <div
            aria-live="polite"
            aria-busy="true"
            className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
          >
            <MovieSkeleton />
            <MovieSkeleton />
            <MovieSkeleton />
            <MovieSkeleton />
          </div>
        ) : error ? (
          /* Error State */
          <ErrorState
            message={error}
            isTokenError={isTokenError}
            onRetry={() => loadMovies(activeTab, 1, yearFilter, appliedSearch, false)}
          />
        ) : movies.length === 0 ? (
          /* Empty State */
          appliedSearch ? (
            <div className="glass-card rounded-2xl p-8 text-center max-w-lg mx-auto my-6 border border-slate-800 space-y-4">
              <Search className="w-10 h-10 text-rose-400 mx-auto opacity-75" />
              <h3 className="text-lg font-bold font-display text-white">
                No se encontraron películas para "{appliedSearch}"
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Intentá con otro título o volvé a la selección de recomendadas.
              </p>
              <button
                type="button"
                onClick={handleClearSearch}
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shadow-md transition"
              >
                Limpiar búsqueda
              </button>
            </div>
          ) : (
            <EmptyMovieState
              genre={activeTab === 'Recomendadas' ? 'Comedia' : activeTab}
              year={yearFilter}
              onRetry={() => loadMovies(activeTab, 1, 2026, '', false)}
              onShowRecentMovies={handleShowRecentMovies}
            />
          )
        ) : (
          /* Movies Grid */
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  isSelected={isMovieSelected(movie.id)}
                  onToggleSelect={onToggleMovie}
                />
              ))}
            </div>

            {/* Load More Button */}
            {page < totalPages && (
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={handleLoadMore}
                  disabled={isLoadingMore}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700 hover:border-rose-500/40 text-sm font-semibold transition duration-200 disabled:opacity-50 shadow-md"
                >
                  {isLoadingMore ? (
                    <>
                      <div className="w-4 h-4 border-2 border-rose-500 border-t-transparent rounded-full animate-spin" />
                      <span>Cargando más películas...</span>
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-4 h-4 text-rose-400" />
                      <span>Cargar más películas ({page} de {totalPages})</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
