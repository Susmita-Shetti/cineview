const API_KEY = process.env.TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  genre_ids: number[];
  vote_average: number;
}

interface ApiResponse<T> {
  results: T;
}

async function fetchFromTMDB<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.append('api_key', API_KEY!);
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, value);
  });

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`Failed to fetch from TMDB: ${response.statusText}`);
  }
  return response.json();
}

export const getTrendingMovies = async (): Promise<Movie[]> => {
  const data = await fetchFromTMDB<ApiResponse<Movie[]>>('/trending/movie/week');
  return data.results;
};

export const getPopularMovies = async (): Promise<Movie[]> => {
  const data = await fetchFromTMDB<ApiResponse<Movie[]>>('/movie/popular');
  return data.results;
};

export const getTopRatedMovies = async (): Promise<Movie[]> => {
  const data = await fetchFromTMDB<ApiResponse<Movie[]>>('/movie/top_rated');
  return data.results;
};

export const getUpcomingMovies = async (): Promise<Movie[]> => {
    const data = await fetchFromTMDB<ApiResponse<Movie[]>>('/movie/upcoming');
    return data.results;
};

export const getImageUrl = (path: string | null, size: 'w500' | 'original' = 'w500') => {
  if (!path) {
    return 'https://placehold.co/500x750?text=No+Image';
  }
  return `https://image.tmdb.org/t/p/${size}${path}`;
};
