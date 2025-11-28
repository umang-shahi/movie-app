import { Clock, Star, Heart } from "lucide-react";
import { useState, useEffect } from "react";
import "./movie.css";

interface MovieCardProps {
  movieId: number;
  image: string;
  title: string;
  year: string;
  time: string;
  rating: string;
  onCardClick?: () => void;
}

const MovieCard = ({
  movieId,
  image,
  title,
  year,
  time,
  rating,
  onCardClick,
}: MovieCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favs: number[] = JSON.parse(
      localStorage.getItem("favourites") || "[]"
    );
    setIsFavorite(favs.includes(movieId));
  }, [movieId]);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    const favs: number[] = JSON.parse(
      localStorage.getItem("favourites") || "[]"
    );

    if (isFavorite) {
      const updated = favs.filter((id) => id !== movieId);
      localStorage.setItem("favourites", JSON.stringify(updated));
      setIsFavorite(false);
    } else {
      favs.push(movieId);
      localStorage.setItem("favourites", JSON.stringify(favs));
      setIsFavorite(true);
    }
  };

  return (
    <div className="movie-card" onClick={onCardClick}>
      <div className="favorite-icon" onClick={toggleFavorite}>
        <Heart
          size={22}
          fill={isFavorite ? "#ccff00" : "transparent"}
          color={isFavorite ? "#ccff00" : "#ffffff"}
        />
      </div>

      <img src={image} alt={title} className="movie-card-image" />

      <div className="movie-card-info">
        <h3>{title}</h3>
        <span className="movie-card-year">{year}</span>

        <div className="movie-card-meta">
          <span className="movie-badge">HD</span>

          <span className="movie-meta-item">
            <Clock className="movie-icon" /> {time}
          </span>

          <span className="movie-meta-item">
            <Star className="movie-icon star-icon" /> {rating}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
