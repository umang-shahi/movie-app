import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const movieApi = createApi({
  reducerPath: "movieApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://api.themoviedb.org/3/",
  }),
  endpoints: (builder) => ({
    getTopRatedMovies: builder.query<any, { page?: number }>({
      query: ({ page = 1 }) =>
        `movie/top_rated?api_key=${process.env.REACT_APP_API_KEY}&language=en-US&page=${page}`,
    }),

    getMovieDetails: builder.query<any, number>({
      query: (id) =>
        `movie/${id}?api_key=${process.env.REACT_APP_API_KEY}&language=en-US`,
    }),
    searchMovies: builder.query<any, { query: string; page?: number }>({
      query: ({ query, page = 1 }) =>
        `search/movie?api_key=${process.env.REACT_APP_API_KEY}&language=en-US&query=${query}&page=${page}`,
    }),
    discoverByGenre: builder.query<any, { genre: string; page?: number }>({
      query: ({ genre, page = 1 }) =>
        `discover/movie?api_key=${process.env.REACT_APP_API_KEY}&language=en-US&page=${page}&with_genres=${genre}`,
    }),
  }),
});

export const {
  useGetTopRatedMoviesQuery,
  useGetMovieDetailsQuery,
  useSearchMoviesQuery,
  useDiscoverByGenreQuery,
} = movieApi;
