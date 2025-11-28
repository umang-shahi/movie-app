import CommonContent from "../../shared-components/content/content";
import CommonFooter from "../../shared-components/footer/footer";
import MovieList from "../../shared-components/movie/movie";
import "./home.css";

interface CommonHomeProps {
  searchQuery: string;
}

const CommonHome: React.FC<CommonHomeProps> = ({ searchQuery }) => {
  return (
    <div className="main-home">
      <CommonContent />
      <MovieList searchQuery={searchQuery} />
      <CommonFooter />
    </div>
  );
};

export default CommonHome;
