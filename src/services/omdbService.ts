import axios from 'axios';
import { Movie, MovieDetails, SearchResponse } from '../types/movie';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = import.meta.env.VITE_OMDB_BASE_URL;

const omdbApi = axios.create({
  baseURL: BASE_URL,
});

export const searchMovies = async (searchTerm: string): Promise<SearchResponse> => {
  try {
    const response = await omdbApi.get('', {
      params: {
        apikey: API_KEY,
        s: searchTerm,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to search movies');
  }
};

export const getMovieDetails = async (imdbId: string): Promise<MovieDetails> => {
  try {
    const response = await omdbApi.get('', {
      params: {
        apikey: API_KEY,
        i: imdbId,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch movie details');
  }
};
