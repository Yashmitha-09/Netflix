export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Type: string;
  Poster: string;
}

export interface MovieDetails extends Movie {
  Genre: string;
  Plot: string;
  Director: string;
  Actors: string;
  imdbRating: string;
  Released: string;
  Runtime: string;
  Language: string;
  Country: string;
  Awards: string;
}

export interface SearchResponse {
  Search: Movie[];
  totalResults: string;
  Response: string;
  Error?: string;
}

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  isLoading: boolean;
}
