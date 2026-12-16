import { Component, signal } from '@angular/core';
import { AddMovie } from './add-movie/add-movie';
import { MovieList } from './movie-list/movie-list';

@Component({
  imports: [AddMovie, MovieList],
  selector: 'movie-collection-management',
  styleUrl: './movie-collection-management.css',
  templateUrl: './movie-collection-management.html',
})
export class MovieCollectionManagement {
  selectedComponent = signal<string>('');

  loadComponent(component: string) {
    this.selectedComponent.set(component);
  }
}
