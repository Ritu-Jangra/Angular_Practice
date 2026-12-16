import { Service, signal, computed } from '@angular/core';
import { IMovieCollection } from '../Interfaces/IMovieCollection';

@Service()
export class MovieCollectionService {

  // Writable Signal
  private moviesSignal = signal<IMovieCollection[]>([
    {
      movieId: 1,
      movieName: 'Inception',
      director: 'Christopher Nolan',
      genre: 'Sci-Fi',
      releaseYear: 2010,
      rating: 9,
      available: true
    },
    {
      movieId: 2,
      movieName: 'Interstellar',
      director: 'Christopher Nolan',
      genre: 'Sci-Fi',
      releaseYear: 2014,
      rating: 9.5,
      available: true
    },
    {
      movieId: 3,
      movieName: 'Titanic',
      director: 'James Cameron',
      genre: 'Romance',
      releaseYear: 1997,
      rating: 8,
      available: false
    }
  ]);

  // Readonly Signal
  movies = this.moviesSignal.asReadonly();

  // Computed Signal: Total Movies
  totalMovies = computed(() => this.moviesSignal().length);

  // Computed Signal: Available Movies
  availableMovies = computed(() =>
    this.moviesSignal().filter(movie => movie.available).length
  );

  // Computed Signal: Average Rating
  averageRating = computed(() => {
    const movies = this.moviesSignal();

    if (movies.length === 0) {
      return 0;
    }

    const total = movies.reduce(
      (sum, movie) => sum + movie.rating, 0
    );

    return Number((total / movies.length).toFixed(2));
  });

  // Add Movie
  addMovie(movie: IMovieCollection): void {
    this.moviesSignal.update(movies => [
      ...movies,
      movie
    ]);
  }

  // Remove Movie
  removeMovie(movieId: number): void {
    this.moviesSignal.update(movies =>
      movies.filter(movie => movie.movieId !== movieId)
    );
  }

  // Get Movies By Genre
  getMoviesByGenre(genre: string): IMovieCollection[] {
    if (!genre || genre === 'All') {
      return this.moviesSignal();
    }

    return this.moviesSignal().filter(
      movie => movie.genre.toLowerCase() === genre.toLowerCase()
    );
  }
}
