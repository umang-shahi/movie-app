import { useHistory } from "react-router-dom";
import "./navbar.css";

const CommonNavbar = () => {
  const history = useHistory();

  const handleHomeOnClick = () => {
    history.push("/");
  };

  const handleMoviesOnClick = () => {
    history.push("/movies");
  };
  return (
    <div className="common-navbar">
      <p>
        <span onClick={handleHomeOnClick}>Home</span>
      </p>
      <p>
        <span onClick={handleMoviesOnClick}>Movies</span>
      </p>
      <p onClick={() => history.push("/favourites")}>Favourites</p>
    </div>
  );
};

export default CommonNavbar;
