
import { Injectable, signal, computed } from '@angular/core';
import { IMovie } from '../Interfaces/IMovie';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  // 1. Signal containing an array of movies
  movies = signal<IMovie[]>([
    {
      id: 1,
      name: 'Avengers Endgame',
      rating: 8.4,
      ticketPrice: 250,
      totalSeats: 100,
      bookedSeats: 75
    },
    {
      id: 2,
      name: 'Inception',
      rating: 8.8,
      ticketPrice: 200,
      totalSeats: 120,
      bookedSeats: 45
    },
    {
      id: 3,
      name: 'Interstellar',
      rating: 8.7,
      ticketPrice: 300,
      totalSeats: 150,
      bookedSeats: 90
    },
    {
      id: 4,
      name: 'Joker',
      rating: 7.9,
      ticketPrice: 180,
      totalSeats: 80,
      bookedSeats: 35
    },
    {
      id: 5,
      name: 'Titanic',
      rating: 7.8,
      ticketPrice: 220,
      totalSeats: 100,
      bookedSeats: 60
    }
  ]);

  // 2. Average movie rating
  averageRating = computed(() => {
    const movieList: IMovie[] = this.movies();

    if (movieList.length === 0) {
      return 0;
    }

    const totalRating: number = movieList.reduce(
      (sum: number, movie: IMovie) => sum + movie.rating,
      0
    );

    return totalRating / movieList.length;
  });

  // 3. Total revenue
  totalRevenue = computed(() =>
    this.movies().reduce(
      (total: number, movie: IMovie) =>
        total + movie.ticketPrice * movie.bookedSeats,
      0
    )
  );

  // 4. Total booked seats
  totalBookedSeats = computed(() =>
    this.movies().reduce(
      (total: number, movie: IMovie) =>
        total + movie.bookedSeats,
      0
    )
  );

  // 5. Total available seats
  totalAvailableSeats = computed(() =>
    this.movies().reduce(
      (total: number, movie: IMovie) =>
        total + (movie.totalSeats - movie.bookedSeats),
      0
    )
  );

  // 6. Total number of movies
  totalMovies = computed((): number => this.movies().length);

  // 7. Movies having rating greater than 8
  highRatedMovies = computed(() =>
    this.movies().filter(
      (movie: IMovie) => movie.rating > 8
    )
  );

  // 8. Movies having more than 50 booked seats
  popularMovies = computed(() =>
    this.movies().filter(
      (movie: IMovie) => movie.bookedSeats > 50
    )
  );

  // 9. Movie with highest ticket price
  highestTicketPriceMovie = computed(() =>
    this.movies().reduce<IMovie | null>(
      (highest: IMovie | null, movie: IMovie) =>
        !highest || movie.ticketPrice > highest.ticketPrice
          ? movie
          : highest,
      null
    )
  );

}
