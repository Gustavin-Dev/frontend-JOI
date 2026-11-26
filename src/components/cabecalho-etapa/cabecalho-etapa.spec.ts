import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CabecalhoEtapaComponent } from './cabecalho-etapa';

describe('CabecalhoEtapaComponent', () => {
  let component: CabecalhoEtapaComponent;
  let fixture: ComponentFixture<CabecalhoEtapaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CabecalhoEtapaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CabecalhoEtapaComponent);
    fixture.componentRef.setInput('titulo', 'Idioma');
    fixture.componentRef.setInput('subtitulo', 'Escolha um idioma');
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
