import MovieCard from "./MovieCard";

import type { Movie } from "../types";

// props
interface IProps {
  movies: Movie[];
  onAddReview: (movieId: number, review: string) => void;
  onRateMovie: (movieId: number, rating: number) => void;
  onDeleteMovie: (movieId: number) => void;
}

function MovieList({
  movies,
  onAddReview,
  onRateMovie,
  onDeleteMovie,
}: IProps) {
  if (movies.length === 0) {
    return (
      <div className="no-movies">Aucun film pour le moment. Ajoutez-en un!</div>
    );
  }

  return (
    <div className="movies-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onAddReview={onAddReview}
          onRateMovie={onRateMovie}
          onDeleteMovie={onDeleteMovie}
        />
      ))}
    </div>
  );
}

export default MovieList;
