import { Service, signal } from '@angular/core';
import { IAnotherMovie } from '../Interfaces/IAnotherMovie';

@Service()
export class AnotherMovieService {
    private moviesSignal = signal<IAnotherMovie[]>([
        {
            movieId: 1,
            movieName: 'Inception',
            directorName: 'Christopher Nolan',
            genre: 'Sci-Fi',
            language: 'English',
            releaseYear: 2010,
            rating: 8.8,
            ticketPrice: 15.99,
            duration: 148,
            availableSeats: 100
        },
        {
            movieId: 2,
            movieName: 'The Dark Knight',
            directorName: 'Christopher Nolan',
            genre: 'Action',
            language: 'English',
            releaseYear: 2008,
            rating: 9.0,
            ticketPrice: 16.99,
            duration: 152,
            availableSeats: 100
        },
        {
            movieId: 3,
            movieName: 'Interstellar',
            directorName: 'Christopher Nolan',
            genre: 'Sci-Fi',
            language: 'English',
            releaseYear: 2014,
            rating: 8.6,
            ticketPrice: 17.99,
            duration: 169,
            availableSeats: 100
        }
    ]);

    // Readonly Signal
    movies = this.moviesSignal.asReadonly();

    addMovie(movie: IAnotherMovie): void {
        this.moviesSignal.update(movies => [...movies, movie]);
    }

    removeMovie(movieId: number): void {
        this.moviesSignal.update(movies =>
            movies.filter(movie => movie.movieId !== movieId)
        );
    }

    getMoviesByGenre(genre: string): IAnotherMovie[] {
        if (!genre || genre === 'All') {
            return this.moviesSignal();
        }
        return this.moviesSignal().filter(movie => movie.genre === genre);
    }

}
