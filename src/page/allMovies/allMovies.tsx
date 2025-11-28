import MovieList from "../../shared-components/movie/movie";

interface AllMoviesProps {
  searchQuery: string;
}

const AllMovies: React.FC<AllMoviesProps> = ({ searchQuery }) => {
  return (
    <div>
      <MovieList searchQuery={searchQuery} />
    </div>
  );
};

export default AllMovies;
