import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { MovieCollectionService } from '../../Services/movie-collection-service';
import { IMovieCollection } from '../../Interfaces/IMovieCollection';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'add-movie',
  styleUrl: './add-movie.css',
  templateUrl: './add-movie.html',
})
export class AddMovie {
  private fb = inject(FormBuilder);
  private movieService = inject(MovieCollectionService);

  movieForm = this.fb.group({
    movieName: ['', [
      Validators.required,
      Validators.minLength(3)
    ]],

    director: ['', Validators.required],

    genre: ['', Validators.required],

    releaseYear: [null as number | null, [
      Validators.required,
      Validators.min(1888),
      Validators.max(new Date().getFullYear())
    ]],

    rating: [null as number | null, [
      Validators.required,
      Validators.min(1),
      Validators.max(10)
    ]],

    available: [null as boolean | null, Validators.required]
  });

  submitMovie(): void {

    if (this.movieForm.invalid) {
      this.movieForm.markAllAsTouched();
      return;
    }

    const formValue = this.movieForm.getRawValue();

    const movie: IMovieCollection = {
      movieId: Date.now(),
      movieName: formValue.movieName!,
      director: formValue.director!,
      genre: formValue.genre!,
      releaseYear: formValue.releaseYear!,
      rating: formValue.rating!,
      available: formValue.available!
    };

    this.movieService.addMovie(movie);

    alert('Movie added successfully!');

    this.movieForm.reset();
  }
}
