import MoviesItem from "./MoviesItem";
import { Link } from "react-router-dom";

export default function MoviesList({ movies }) {
  return (
    <ul>
      {movies.map((movie) => (
        <Link to={`/movies/${movie.id}`}>
          <MoviesItem title={movie.title}  />
        </Link>
      ))}
    </ul>
  );
}
