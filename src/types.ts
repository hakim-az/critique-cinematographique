export interface Movie {
  id: number; // number is safer for Date.now()
  title: string;
  year: number;
  director: string;
  description: string;
  rating: number;
  reviews: string[];
}

export type NewMovie = Omit<Movie, "id" | "rating" | "reviews">;
