import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Calendar, Clock, Film, Award, Globe, Users } from 'lucide-react';
import { getMovieDetails } from '../services/omdbService';
import { MovieDetails } from '../types/movie';

const MovieDetailsPage: React.FC = () => {
  const { imdbId } = useParams<{ imdbId: string }>();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      if (!imdbId) {
        setError('Movie ID is required');
        setIsLoading(false);
        return;
      }

      try {
        const movieDetails = await getMovieDetails(imdbId);
        setMovie(movieDetails);
      } catch (err) {
        setError('Failed to load movie details');
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovieDetails();
  }, [imdbId]);

  const handleGoBack = () => {
    navigate('/dashboard');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Film className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            {error || 'Movie not found'}
          </h2>
          <button
            onClick={handleGoBack}
            className="btn-primary"
          >
            Go Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={handleGoBack}
            className="flex items-center text-gray-600 hover:text-primary-600 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Dashboard
          </button>
        </div>
      </div>

      {/* Movie Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="md:flex">
            {/* Movie Poster */}
            <div className="md:w-1/3">
              {movie.Poster !== 'N/A' ? (
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-96 bg-gray-300 flex items-center justify-center">
                  <Film className="h-24 w-24 text-gray-400" />
                </div>
              )}
            </div>

            {/* Movie Information */}
            <div className="md:w-2/3 p-8">
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {movie.Title}
                </h1>
                
                <div className="flex items-center space-x-4 text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Calendar className="h-5 w-5 mr-1" />
                    <span>{movie.Released}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 mr-1" />
                    <span>{movie.Runtime}</span>
                  </div>
                  <div className="flex items-center">
                    <Globe className="h-5 w-5 mr-1" />
                    <span>{movie.Country}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 mb-6">
                  {movie.imdbRating !== 'N/A' && (
                    <div className="flex items-center bg-yellow-100 px-3 py-1 rounded-full">
                      <Star className="h-5 w-5 text-yellow-600 mr-1" />
                      <span className="text-yellow-800 font-semibold">
                        {movie.imdbRating}/10
                      </span>
                    </div>
                  )}
                  
                  <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                    {movie.Type}
                  </span>
                  
                  {movie.Year && (
                    <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                      {movie.Year}
                    </span>
                  )}
                </div>
              </div>

              {/* Plot */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Plot</h3>
                <p className="text-gray-700 leading-relaxed">
                  {movie.Plot}
                </p>
              </div>

              {/* Additional Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Details</h3>
                  <div className="space-y-2">
                    <div className="flex">
                      <span className="font-medium text-gray-600 w-24">Genre:</span>
                      <span className="text-gray-900">{movie.Genre}</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium text-gray-600 w-24">Director:</span>
                      <span className="text-gray-900">{movie.Director}</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium text-gray-600 w-24">Language:</span>
                      <span className="text-gray-900">{movie.Language}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Cast & Crew</h3>
                  <div className="space-y-2">
                    <div className="flex">
                      <span className="font-medium text-gray-600 w-24">Actors:</span>
                      <span className="text-gray-900">{movie.Actors}</span>
                    </div>
                    {movie.Awards !== 'N/A' && (
                      <div className="flex items-start">
                        <span className="font-medium text-gray-600 w-24">Awards:</span>
                        <span className="text-gray-900">{movie.Awards}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex space-x-4">
                <button
                  onClick={handleGoBack}
                  className="btn-secondary"
                >
                  Back to Search
                </button>
                <a
                  href={`https://www.imdb.com/title/${movie.imdbID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  View on IMDb
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailsPage;
