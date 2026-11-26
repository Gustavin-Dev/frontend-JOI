import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HologramaFiguraComponent } from './holograma-figura';

describe('HologramaFiguraComponent', () => {
  let component: HologramaFiguraComponent;
  let fixture: ComponentFixture<HologramaFiguraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HologramaFiguraComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HologramaFiguraComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
