import MovieCard from "./MovieCard";

import type { Movie } from "../types";

// props
interface IProps {
  movies: Movie[];
  onAddReview: (movieId: number, review: string) => void;
  onRateMovie: (movieId: number, rating: number) => void;
  onDeleteMovie: (movieId: number) => void;
  onEditMovie: (movieId: number, updatedMovie: Partial<Movie>) => void;
}

function MovieList({
  movies,
  onAddReview,
  onRateMovie,
  onDeleteMovie,
  onEditMovie,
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
          onEditMovie={onEditMovie}
        />
      ))}
    </div>
  );
}

export default MovieList;
