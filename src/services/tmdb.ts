import type { TmdbMovie, TmdbMovieDetails, TmdbDiscoverResponse } from '../types/tmdb';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
export const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export const GENRES = {
  COMEDY: 35,
  HORROR: 27,
  ROMANCE: 10749,
  ANIMATION: 16,
} as const;

export class TmdbError extends Error {
  statusCode?: number;
  constructor(message: string, statusCode?: number) {
    super(message);
    this.name = 'TmdbError';
    this.statusCode = statusCode;
  }
}

/**
 * Returns authorization headers with the environment access token.
 */
function getHeaders(): HeadersInit {
  const token = import.meta.env.VITE_TMDB_ACCESS_TOKEN;
  
  return {
    Authorization: token ? `Bearer ${token.trim()}` : '',
    'Content-Type': 'application/json',
  };
}

/**
 * Fetches curated recommended movies for date night (popular and top rated).
 */
export async function getRecommendedMovies(
  page: number = 1
): Promise<{ movies: TmdbMovie[]; totalPages: number; totalResults: number }> {
  const token = import.meta.env.VITE_TMDB_ACCESS_TOKEN;
  if (!token) {
    throw new TmdbError('No se ha configurado VITE_TMDB_ACCESS_TOKEN en las variables de entorno.', 401);
  }

  const queryParams = new URLSearchParams({
    language: 'es-AR',
    sort_by: 'popularity.desc',
    include_adult: 'false',
    include_video: 'false',
    'vote_count.gte': '50',
    'vote_average.gte': '6.0',
    with_genres: '35|27',
    page: page.toString(),
  });

  const url = `${TMDB_BASE_URL}/discover/movie?${queryParams.toString()}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: getHeaders(),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new TmdbError('El token de TMDb es inválido o no tiene permisos de lectura.', 401);
      }
      throw new TmdbError(`Error al consultar recomendadas en TMDb (${response.status}): ${response.statusText}`, response.status);
    }

    const data: TmdbDiscoverResponse = await response.json();
    return {
      movies: data.results || [],
      totalPages: data.total_pages || 0,
      totalResults: data.total_results || 0,
    };
  } catch (err: unknown) {
    if (err instanceof TmdbError) {
      throw err;
    }
    throw new TmdbError('No se pudo conectar con TMDb. Comprobá tu conexión a internet.');
  }
}

/**
 * Fetches movies for a given genre and year (default 2026) with pagination.
 */
export async function getMoviesByGenre(
  genreId: number,
  page: number = 1,
  year: number = 2026
): Promise<{ movies: TmdbMovie[]; totalPages: number; totalResults: number }> {
  const token = import.meta.env.VITE_TMDB_ACCESS_TOKEN;
  if (!token) {
    throw new TmdbError('No se ha configurado VITE_TMDB_ACCESS_TOKEN en las variables de entorno.', 401);
  }

  const queryParams = new URLSearchParams({
    language: 'es-AR',
    sort_by: 'popularity.desc',
    include_adult: 'false',
    include_video: 'false',
    primary_release_year: year.toString(),
    with_genres: genreId.toString(),
    page: page.toString(),
  });

  const url = `${TMDB_BASE_URL}/discover/movie?${queryParams.toString()}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: getHeaders(),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new TmdbError('El token de TMDb es inválido o no tiene permisos de lectura.', 401);
      }
      if (response.status === 404) {
        throw new TmdbError('No se encontró el recurso solicitado en TMDb.', 404);
      }
      throw new TmdbError(`Error al consultar TMDb (${response.status}): ${response.statusText}`, response.status);
    }

    const data: TmdbDiscoverResponse = await response.json();
    return {
      movies: data.results || [],
      totalPages: data.total_pages || 0,
      totalResults: data.total_results || 0,
    };
  } catch (err: unknown) {
    if (err instanceof TmdbError) {
      throw err;
    }
    throw new TmdbError('No se pudo conectar con TMDb. Comprobá tu conexión a internet.');
  }
}

/**
 * Searches movies by custom query string.
 */
export async function searchMovies(
  query: string,
  page: number = 1
): Promise<{ movies: TmdbMovie[]; totalPages: number; totalResults: number }> {
  const token = import.meta.env.VITE_TMDB_ACCESS_TOKEN;
  if (!token) {
    throw new TmdbError('No se ha configurado VITE_TMDB_ACCESS_TOKEN en las variables de entorno.', 401);
  }

  const queryParams = new URLSearchParams({
    query: query.trim(),
    language: 'es-AR',
    include_adult: 'false',
    page: page.toString(),
  });

  const url = `${TMDB_BASE_URL}/search/movie?${queryParams.toString()}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: getHeaders(),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new TmdbError('El token de TMDb es inválido o no tiene permisos de lectura.', 401);
      }
      throw new TmdbError(`Error al buscar en TMDb (${response.status}): ${response.statusText}`, response.status);
    }

    const data: TmdbDiscoverResponse = await response.json();
    return {
      movies: data.results || [],
      totalPages: data.total_pages || 0,
      totalResults: data.total_results || 0,
    };
  } catch (err: unknown) {
    if (err instanceof TmdbError) {
      throw err;
    }
    throw new TmdbError('No se pudo conectar con TMDb. Comprobá tu conexión a internet.');
  }
}

/**
 * Fetches details for a specific movie (including runtime).
 */
export async function getMovieDetails(movieId: number): Promise<TmdbMovieDetails> {
  const token = import.meta.env.VITE_TMDB_ACCESS_TOKEN;
  if (!token) {
    throw new TmdbError('No se ha configurado VITE_TMDB_ACCESS_TOKEN en las variables de entorno.', 401);
  }

  const url = `${TMDB_BASE_URL}/movie/${movieId}?language=es-AR`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: getHeaders(),
    });

    if (!response.ok) {
      throw new TmdbError(`Error al obtener detalles de la película (${response.status}).`, response.status);
    }

    const data: TmdbMovieDetails = await response.json();
    return data;
  } catch (err: unknown) {
    if (err instanceof TmdbError) {
      throw err;
    }
    throw new TmdbError('Error de red al consultar detalles de la película.');
  }
}

/**
 * Builds full image URL for posters and backdrops.
 */
export function getImageUrl(path: string | null, size: string = 'w500'): string | null {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}
