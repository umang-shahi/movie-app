import { useEffect, useState } from "react";
import "./content.css";

const words = ["Entertainment", "Movies", "Adventure", "Action", "Drama"];

const trailers = [
  {
    url: "https://www.youtube.com/embed/8ugaeA-nMTc?autoplay=1",
    title: "Avengers: Endgame",
    quality: "HD",
    genre: "Action, Adventure",
    year: "2019",
  },
  {
    url: "https://www.youtube.com/embed/TcMBFSGVi1c?autoplay=1",
    title: "Iron Man",
    quality: "HD",
    genre: "Action, Sci-Fi",
    year: "2008",
  },
  {
    url: "https://www.youtube.com/embed/EXeTwQWrcwY?autoplay=1",
    title: "The Dark Knight",
    quality: "HD",
    genre: "Action, Drama",
    year: "2008",
  },
  {
    url: "https://www.youtube.com/embed/6ZfuNTqbHE8?autoplay=1",
    title: "Avengers: Infinity War",
    quality: "HD",
    genre: "Action, Adventure",
    year: "2018",
  },
  {
    url: "https://www.youtube.com/embed/YoHD9XEInc0?autoplay=1",
    title: "Inception",
    quality: "HD",
    genre: "Action, Sci-Fi",
    year: "2010",
  },
];

const CommonContent = () => {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const [showTrailer, setShowTrailer] = useState(false);
  const [currentTrailer, setCurrentTrailer] = useState("");
  const [currentMovie, setCurrentMovie] = useState(trailers[0]);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let speed = isDeleting ? 60 : 120;
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentWord.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
        if (charIndex + 1 === currentWord.length) {
          setTimeout(() => setIsDeleting(true), 1000);
        }
      } else {
        setText(currentWord.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
        if (charIndex === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, wordIndex]);

  const handlePlayTrailer = () => {
    const random = trailers[Math.floor(Math.random() * trailers.length)];
    setCurrentTrailer(random.url);
    setCurrentMovie(random);
    setShowTrailer(true);
  };

  const closeTrailer = () => {
    setShowTrailer(false);
    setCurrentTrailer("");
  };

  return (
    <div className="main-home-content">
      {showTrailer && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.9)",
            zIndex: 2000,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            onClick={closeTrailer}
            style={{
              position: "absolute",
              top: "30px",
              right: "40px",
              fontSize: "30px",
              color: "white",
              cursor: "pointer",
              zIndex: 3000,
            }}
          >
            ✖
          </div>
          <iframe
            width="80%"
            height="70%"
            src={currentTrailer}
            title="Movie Trailer"
            allow="autoplay; encrypted-media"
            allowFullScreen
            style={{ borderRadius: "10px", border: "none" }}
          ></iframe>
        </div>
      )}
      <p className="main-home-content-first">Movie App</p>
      <p className="main-home-content-second">
        Unlimited <span className="main-home-content-second-one">{text}</span>,
      </p>
      <p className="main-home-content-third">Movies, TVs shows, & More.</p>
      <div className="main-home-content-middle">
        <p className="main-home-content-middle-first">{currentMovie.title}</p>
        <p className="main-home-content-middle-second">
          {currentMovie.quality}
        </p>
        <p className="main-home-content-middle-third">{currentMovie.genre}</p>
        <p className="main-home-content-middle-last">{currentMovie.year}</p>
      </div>
      <div className="main-home-content-last">
        <p
          className="main-home-content-middle-last-play"
          onClick={handlePlayTrailer}
        >
          Play Now
        </p>
      </div>
    </div>
  );
};

export default CommonContent;
