import { useState, useEffect } from "react";
import { getMovieId, getCreditsMovies, getReviewsMovies } from "../api/api";
import CastList from "../components/CastList";
import ReviewsList from "../components/ReviewsList";
import BackBtn from "../components/BackBtn";
import { useParams } from "react-router-dom";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState(null);
  const [reviews, setReviews] = useState(null);

  const loadCast = async () => {
    const data = await getCreditsMovies(Number(id));
    console.log("Credits: ", data);
    setCast(data);
  };

  const loadReviews = async () => {
    const data = await getReviewsMovies(Number(id));
    console.log("comments: ", data);
    setReviews(data);
  };

  useEffect(() => {
    const loadMovie = async () => {
      const data = await getMovieId(Number(id));
      console.log("data", data);
      setMovie(data);
    };

    loadMovie();
  }, [id]);

  if (!movie) {
    return <h2>Loading...</h2>;
  }

  console.log("Movie: ", movie);
  console.log("name: ", movie.adult);
  console.log("poster: ", movie.poster_path);
  console.log("gener: ", movie.genres);

  return (
    <>
    <BackBtn/>
    <section>
      <img
        src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
        alt={movie.original_title}
      />
      <h2>{movie.original_title}</h2>
      <h2>Overview</h2>
      <p>{movie.overview}</p>

      <h2>Geners</h2>
      <ul>
        {movie.genres.map((gener) => (
          <li key={gener.id}>{gener.name}</li>
        ))}
      </ul>

      <h2>Additional info</h2>
      <button onClick={() => loadCast()}>Cast</button>
      <button onClick={() => loadReviews()}>Comments</button>

      {cast !== null && <CastList cast={cast} />}
      {reviews !== null && <ReviewsList reviews={reviews} />}
    </section>
    </>
  );
}
