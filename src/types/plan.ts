import type { MovieGenreType } from './tmdb';

export type SelectedMovie = {
  id: number;
  title: string;
  posterPath: string | null;
  backdropPath: string | null;
  overview: string;
  releaseDate: string;
  runtime: number | null;
  voteAverage: number;
  voteCount: number;
  genre: MovieGenreType;
};

export type DatePlan = {
  date: string; // YYYY-MM-DD format
};

export type FoodSelection = {
  selected: string[];
  otherFood: string;
  notes: string;
};

export type DrinkSelection = {
  type: string;
  detail: string;
};

export type DateNightPlan = {
  movies: SelectedMovie[];
  datePlan: DatePlan;
  food: FoodSelection;
  drink: DrinkSelection;
  romanticMessage: string;
};

export type StepNumber = 1 | 2 | 3 | 4;
