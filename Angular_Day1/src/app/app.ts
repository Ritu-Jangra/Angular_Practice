import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeDetails } from './employee-details/employee-details';
import { ClientManagement } from './client-management/client-management';
import { MovieDashboard } from './movie-dashboard/movie-dashboard';
import { CricketDashboard } from './cricket-dashboard/cricket-dashboard';
import { MovieCollectionManagement } from './movie-collection-management/movie-collection-management';
import { AnotherMovieDashboard } from './another-movie-dashboard/another-movie-dashboard';
import { CricketPlayerManagement } from './cricket-player-management/cricket-player-management';
import { ProductDetails } from './product-details/product-details';

@Component({
  imports: [RouterOutlet, EmployeeDetails,
     ClientManagement, MovieDashboard, CricketDashboard,
     MovieCollectionManagement, AnotherMovieDashboard,
     CricketPlayerManagement, ProductDetails],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Angular_Day1');
  selectedComponent = signal<string>('');

  loadComponent(component: string) {
    this.selectedComponent.set(component);
  }
}
