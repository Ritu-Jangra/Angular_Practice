import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MovieCollectionManagement } from './movie-collection-management';

describe('MovieCollectionManagement', () => {
  let component: MovieCollectionManagement;
  let fixture: ComponentFixture<MovieCollectionManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieCollectionManagement],
    }).compileComponents();

    fixture = TestBed.createComponent(MovieCollectionManagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
