import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AnotherMovieDashboard } from './another-movie-dashboard';

describe('AnotherMovieDashboard', () => {
  let component: AnotherMovieDashboard;
  let fixture: ComponentFixture<AnotherMovieDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnotherMovieDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(AnotherMovieDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
