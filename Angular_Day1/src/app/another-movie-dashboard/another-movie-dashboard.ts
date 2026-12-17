
import { Component, inject, signal } from '@angular/core';
import { AnotherMovieService } from '../Services/another-movie-service';
import { IAnotherMovie } from '../Interfaces/IAnotherMovie';

import {
  form,
  FormField,
  max,
  maxLength,
  min,
  minLength,
  required
} from '@angular/forms/signals';

@Component({
  imports: [FormField],
  selector: 'another-movie-dashboard',
  styleUrl: './another-movie-dashboard.css',
  templateUrl: './another-movie-dashboard.html',
})
export class AnotherMovieDashboard {

  anotherMovieService = inject(AnotherMovieService);

  movieModel = signal<IAnotherMovie>({
    movieId: 0,
    movieName: '',
    directorName: '',
    genre: '',
    language: '',
    releaseYear: 0,
    rating: 0,
    ticketPrice: 0,
    duration: 0,
    availableSeats: 0
  });

  movieForm = form(this.movieModel, (item) => {

    required(item.movieName);
    minLength(item.movieName, 3);
    maxLength(item.movieName, 100);

    required(item.directorName);

    required(item.genre);

    required(item.language);

    required(item.releaseYear);
    min(item.releaseYear, 1900);
    max(item.releaseYear, new Date().getFullYear());

    required(item.rating);
    min(item.rating, 1);
    max(item.rating, 10);

    required(item.ticketPrice);
    min(item.ticketPrice, 1);

    required(item.duration);
    min(item.duration, 30);
    max(item.duration, 300);

    required(item.availableSeats);
    min(item.availableSeats, 1);

  });

  onSubmit = (event: Event) => {

    event.preventDefault();

    if (this.movieForm().invalid()) {
      return;
    }

    const movie: IAnotherMovie = {
      ...this.movieModel(),
      movieId: Date.now()
    };

    this.anotherMovieService.addMovie(movie);

    this.movieModel.set({
      movieId: 0,
      movieName: '',
      directorName: '',
      genre: '',
      language: '',
      releaseYear: 0,
      rating: 0,
      ticketPrice: 0,
      duration: 0,
      availableSeats: 0
    });

  };

}