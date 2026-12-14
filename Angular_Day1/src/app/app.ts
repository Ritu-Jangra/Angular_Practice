import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeDetails } from './employee-details/employee-details';
import { ClientManagement } from './client-management/client-management';
import { MovieDashboard } from './movie-dashboard/movie-dashboard';
import { CricketDashboard } from './cricket-dashboard/cricket-dashboard';

@Component({
  imports: [RouterOutlet, EmployeeDetails,
     ClientManagement, MovieDashboard, CricketDashboard],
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
