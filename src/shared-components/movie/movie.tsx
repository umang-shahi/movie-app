import { useState, useEffect } from "react";
import MovieCard from "./movieCard";
import {
  useGetTopRatedMoviesQuery,
  useSearchMoviesQuery,
  useDiscoverByGenreQuery,
} from "../../redux/services/movieApi.service";
import Pagination from "../pagination/pagination";
import { useHistory, useLocation } from "react-router-dom";
import FilterDropdown from "../filter/filterDropDown";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { useDispatch } from "react-redux";
import { setFilters } from "../../redux/slices/filterSlice";

interface MovieListProps {
  searchQuery?: string;
}

const MovieList = ({ searchQuery = "" }: MovieListProps) => {
  const history = useHistory();
  const dispatch = useDispatch();
  const location = useLocation();

  const filters = useSelector((state: RootState) => state.filters);

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters.genre, searchQuery]);

  const {
    data: topRatedData,
    isLoading: isTopLoading,
    isError: isTopError,
  } = useGetTopRatedMoviesQuery({ page: currentPage });

  const {
    data: searchData,
    isLoading: isSearchLoading,
    isError: isSearchError,
  } = useSearchMoviesQuery(
    { query: searchQuery, page: currentPage },
    { skip: !searchQuery }
  );
  const {
    data: discoverData,
    isLoading: isDiscoverLoading,
    isError: isDiscoverError,
  } = useDiscoverByGenreQuery(
    { genre: filters.genre, page: currentPage },
    { skip: !filters.genre }
  );

  let movies: any[] = [];
  let totalPages = 1;

  if (filters.genre) {
    movies = discoverData?.results || [];
    totalPages = discoverData?.total_pages || 1;
  } else if (searchQuery) {
    movies = searchData?.results || [];
    totalPages = searchData?.total_pages || 1;
  } else {
    movies = topRatedData?.results || [];
    totalPages = topRatedData?.total_pages || 1;
  }
  if (isDiscoverLoading || isSearchLoading || isTopLoading) {
    return <p>Loading movies...</p>;
  }

  if (isDiscoverError || isSearchError || isTopError) {
    return <p>Error loading movies.</p>;
  }

  const containerClass =
    location.pathname === "/movies"
      ? "movie-list-container-main"
      : "movie-list-container";

  return (
    <div className={containerClass}>
      <div
        className={
          location.pathname === "/movies"
            ? "movie-list-container-first-main"
            : "movie-list-container-first"
        }
      >
        <p className="movie-list-container-first-title">
          {filters.genre === "28"
            ? `Action Movies`
            : filters.genre === "18"
            ? `Drama Movies`
            : filters.genre === "35"
            ? `Comedy Movies`
            : filters.genre === "27"
            ? `Horror Movies`
            : searchQuery
            ? `${searchQuery}`
            : location.pathname === "/movies"
            ? "All Movies"
            : "Latest Movies"}
        </p>

        <div className={"movie-list-container-first-content"}>
          <FilterDropdown
            onFilterChange={(newFilters: any) =>
              dispatch(setFilters(newFilters))
            }
          />{" "}
        </div>
      </div>

      <div className="movie-grid-5">
        {movies.map((movie: any) => (
          <MovieCard
            key={movie.id}
            movieId={movie.id}
            image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            title={movie.title}
            year={movie.release_date?.slice(0, 4)}
            time="N/A"
            rating={movie.vote_average}
            onCardClick={() => history.push(`/movie/${movie.id}`)}
          />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(page) => setCurrentPage(page)}
      />
    </div>
  );
};

export default MovieList;
