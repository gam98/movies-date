export interface TmdbMovie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  popularity: number;
  original_language: string;
}

export interface TmdbMovieDetails extends TmdbMovie {
  runtime: number | null;
  tagline?: string;
  status?: string;
  genres: { id: number; name: string }[];
}

export interface TmdbDiscoverResponse {
  page: number;
  results: TmdbMovie[];
  total_pages: number;
  total_results: number;
}

export type MovieGenreType = 'Comedia' | 'Terror' | 'Recomendada';
export type MovieTabType = 'Recomendadas' | 'Comedia' | 'Terror';

export const TMDB_GENRES = {
  COMEDY: 35,
  HORROR: 27,
  ROMANCE: 10749,
  ANIMATION: 16,
} as const;
