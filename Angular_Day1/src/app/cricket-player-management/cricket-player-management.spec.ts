import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CricketPlayerManagement } from './cricket-player-management';

describe('CricketPlayerManagement', () => {
  let component: CricketPlayerManagement;
  let fixture: ComponentFixture<CricketPlayerManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CricketPlayerManagement],
    }).compileComponents();

    fixture = TestBed.createComponent(CricketPlayerManagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
