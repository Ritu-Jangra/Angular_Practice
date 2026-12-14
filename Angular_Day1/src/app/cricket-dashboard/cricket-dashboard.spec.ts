import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CricketDashboard } from './cricket-dashboard';

describe('CricketDashboard', () => {
  let component: CricketDashboard;
  let fixture: ComponentFixture<CricketDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CricketDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(CricketDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
