import { useState } from "react";
import { getSearchMovies } from "../api/api";
import MoviesList from "../components/MoviesList";

export default function Movies() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const searchMovies = async (event) => {
    event.preventDefault();

    setLoading(true);
    try {
      const response = await getSearchMovies(searchQuery);
      setMovies(response);
        setLoading(false);
    } catch (error) {
      console.log(error);
      setErr(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <form onSubmit={searchMovies}>
        <input
          type="text"
          placeholder="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {isLoading && <p>Loading....</p>}
      {movies.length > 0 && <MoviesList movies={movies} />}
    </section>
  );
}
