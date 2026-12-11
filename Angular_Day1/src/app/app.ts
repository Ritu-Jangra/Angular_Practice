import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeDetails } from './employee-details/employee-details';
import { ClientManagement } from './client-management/client-management';

@Component({
  imports: [RouterOutlet, EmployeeDetails, ClientManagement],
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
