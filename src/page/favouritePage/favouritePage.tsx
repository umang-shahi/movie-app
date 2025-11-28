import { useEffect, useState } from "react";
import MovieCard from "../../shared-components/movie/movieCard";
import { useHistory } from "react-router-dom";
import { useGetTopRatedMoviesQuery } from "../../redux/services/movieApi.service";
import "./favorites.css";

const Favourites = () => {
  const history = useHistory();
  const [favouriteIds, setFavouriteIds] = useState<number[]>([]);

  useEffect(() => {
    const favs: number[] = JSON.parse(
      localStorage.getItem("favourites") || "[]"
    );
    setFavouriteIds(favs);
  }, []);

  const { data: topRatedData } = useGetTopRatedMoviesQuery({ page: 1 });

  const favouriteMovies = topRatedData?.results.filter((movie: any) =>
    favouriteIds.includes(movie.id)
  );

  if (!favouriteMovies || favouriteMovies.length === 0)
    return <p className="no-favourites">No favourite movies yet.</p>;

  return (
    <div className="favorite-movie-list-container">
      <p className="favorite-movie-list-container-first-title">
        Favorite Movies
      </p>

      <div className="favorite-movie-grid-5">
        {favouriteMovies.map((movie: any) => (
          <MovieCard
            key={movie.id}
            movieId={movie.id}
            image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            title={movie.title}
            year={movie.release_date?.slice(0, 4)}
            time="N/A"
            rating={movie.vote_average.toString()}
            onCardClick={() => history.push(`/movie/${movie.id}`)}
          />
        ))}
      </div>
    </div>
  );
};

export default Favourites;
