import { useState, useEffect } from "react";
import MovieForm from "./components/MovieForm";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";
import type { Movie, NewMovie } from "./types";

const defaultMovies: Movie[] = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    director: "Christopher Nolan",
    description:
      "Un braqueur qui se specialise dans l'extraction de secrets a partir de reves.",
    rating: 5,
    reviews: ["Chef-d'oeuvre du cinema moderne"],
  },
  {
    id: 2,
    title: "Interstellar",
    year: 2014,
    director: "Christopher Nolan",
    description: "Une equipe d'astronautes voyage a travers un trou de ver.",
    rating: 4,
    reviews: [],
  },
];

export default function App() {
  // ✅ Initialize state correctly (NO effect needed)
  const [movies, setMovies] = useState<Movie[]>(() => {
    const savedMovies = localStorage.getItem("movies");
    return savedMovies ? JSON.parse(savedMovies) : defaultMovies;
  });

  const [searchTerm, setSearchTerm] = useState<string>("");

  // ✅ Effect is ONLY for syncing to localStorage
  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  const handleAddMovie = (movieData: NewMovie) => {
    const newMovie: Movie = {
      id: Date.now(),
      ...movieData,
      rating: 0,
      reviews: [],
    };
    setMovies((prev) => [newMovie, ...prev]);
    alert("Film ajoute avec succes!");
  };

  const handleAddReview = (movieId: number, review: string) => {
    setMovies((prev) =>
      prev.map((movie) =>
        movie.id === movieId
          ? { ...movie, reviews: [...movie.reviews, review] }
          : movie
      )
    );
  };

  const handleRateMovie = (movieId: number, rating: number) => {
    setMovies((prev) =>
      prev.map((movie) => (movie.id === movieId ? { ...movie, rating } : movie))
    );
  };

  const handleDeleteMovie = (movieId: number) => {
    if (window.confirm("Etes-vous sur de vouloir supprimer ce film?")) {
      setMovies((prev) => prev.filter((movie) => movie.id !== movieId));
    }
  };

  const handleEditMovie = (movieId: number, updatedMovie: Partial<Movie>) => {
    setMovies((prev) =>
      prev.map((movie) =>
        movie.id === movieId ? { ...movie, ...updatedMovie } : movie
      )
    );
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      movie.director.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <h1>CineReview - Critique Cinematographique</h1>

      <div className="w-11/12 max-w-7lx mx-auto flex items-center justify-center pb-20">
        <MovieForm onAddMovie={handleAddMovie} />
      </div>

      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <div style={{ color: "white", marginBottom: "10px" }}>
        {filteredMovies.length} film{filteredMovies.length !== 1 ? "s" : ""}{" "}
        trouve{filteredMovies.length !== 1 ? "s" : ""}
      </div>

      <MovieList
        movies={filteredMovies}
        onAddReview={handleAddReview}
        onRateMovie={handleRateMovie}
        onDeleteMovie={handleDeleteMovie}
        onEditMovie={handleEditMovie}
      />
    </div>
  );
}
