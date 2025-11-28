import { useParams, useHistory } from "react-router-dom";
import { useGetMovieDetailsQuery } from "../../redux/services/movieApi.service";
import { Star, Clock, Film, Heart } from "lucide-react";
import { useState, useEffect } from "react";
import "./single.css";

const Single = () => {
  const { id } = useParams<{ id: any }>();
  const history: any = useHistory();

  const { data: movie, isLoading, isError } = useGetMovieDetailsQuery(id!);

  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favs: number[] = JSON.parse(
      localStorage.getItem("favourites") || "[]"
    );
    setIsFavorite(favs.includes(Number(id)));
  }, [id]);

  const toggleFavorite = () => {
    const favs: number[] = JSON.parse(
      localStorage.getItem("favourites") || "[]"
    );

    if (isFavorite) {
      const updated = favs.filter((favId) => favId !== Number(id));
      localStorage.setItem("favourites", JSON.stringify(updated));
      setIsFavorite(false);
    } else {
      favs.push(Number(id));
      localStorage.setItem("favourites", JSON.stringify(favs));
      setIsFavorite(true);
    }
  };

  if (isLoading)
    return (
      <div className="loading-buffer">
        <div className="spinner"></div>
        <p>Loading movie details...</p>
      </div>
    );

  if (isError || !movie) return <p className="error">Movie not found.</p>;

  return (
    <div
      className="movie-detail-page"
      style={{
        backgroundImage: `linear-gradient(
            rgba(0, 0, 0, 0.7),
            rgba(0, 0, 0, 0.7)
          ),
          url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
      }}
    >
      <div className="movie-detail-container">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="movie-detail-poster"
        />

        <div className="movie-detail-info">
          <div className="title-row">
            <h1>{movie.title}</h1>

            <button className="fav-btn" onClick={toggleFavorite}>
              <Heart
                size={26}
                color={isFavorite ? "red" : "white"}
                fill={isFavorite ? "red" : "none"}
              />
            </button>
          </div>

          <div className="movie-detail-meta">
            <span>
              <Star className="icon" /> {movie.vote_average.toFixed(1)}
            </span>
            <span>
              <Clock className="icon" /> {movie.runtime || "N/A"} min
            </span>
            <span>
              <Film className="icon" /> {movie.release_date?.slice(0, 4)}
            </span>
          </div>

          <p className="movie-detail-overview">{movie.overview}</p>

          <button className="back-btn" onClick={() => history.push("/")}>
            ← Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default Single;
