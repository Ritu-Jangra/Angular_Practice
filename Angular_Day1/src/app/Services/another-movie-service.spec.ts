import { TestBed } from '@angular/core/testing';
import { AnotherMovieService } from './another-movie-service';

describe('AnotherMovieService', () => {
  let service: AnotherMovieService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AnotherMovieService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
