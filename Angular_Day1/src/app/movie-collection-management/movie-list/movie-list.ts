import { Component, inject, computed, signal } from '@angular/core';
import { MovieCollectionService } from '../../Services/movie-collection-service';

@Component({
  imports: [],
  selector: 'movie-list',
  styleUrl: './movie-list.css',
  templateUrl: './movie-list.html',
})
export class MovieList {

  private movieCollectionService = inject(MovieCollectionService);

  // Access Readonly Movie Signal
  movies = this.movieCollectionService.movies;

  // Access Computed Signals
  totalMovies = this.movieCollectionService.totalMovies;

  availableMovies = this.movieCollectionService.availableMovies;

  averageRating = this.movieCollectionService.averageRating;

  // Genre Filter
  selectedGenre = signal('All');

  // Filtered Movies using Computed Signal
  filteredMovies = computed(() => {
    return this.movieCollectionService.getMoviesByGenre(
      this.selectedGenre()
    );
  });

  // Change Genre
  filterByGenre(genre: string): void {
    this.selectedGenre.set(genre);
  }

  // Delete Movie
  deleteMovie(movieId: number): void {
    this.movieCollectionService.removeMovie(movieId);
  }
}
