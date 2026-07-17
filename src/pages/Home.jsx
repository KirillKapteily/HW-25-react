import { useEffect, useState } from "react";
import MoviesList from "../components/MoviesList";
import { getTrendingMovies } from "../api/api";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const response = await getTrendingMovies();
      setMovies(response);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <h1>Trending Today:</h1>
      <MoviesList movies={movies} />
    </section>
  );
}
