import { Component, inject } from '@angular/core';
import { MovieService } from '../Services/movie-service';
import { DecimalPipe } from '@angular/common';

@Component({  
  imports: [DecimalPipe],
  selector: 'movie-dashboard',
  styleUrl: './movie-dashboard.css',
  templateUrl: './movie-dashboard.html',
})
export class MovieDashboard {
    movieService = inject(MovieService);
}
