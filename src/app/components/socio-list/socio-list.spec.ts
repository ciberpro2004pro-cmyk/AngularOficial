import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { SocioListComponent } from './socio-list';

describe('SocioListComponent', () => {
  let component: SocioListComponent;
  let fixture: ComponentFixture<SocioListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // 1. Importamos el componente con su nombre de clase correcto
      imports: [SocioListComponent],
      // 2. Agregamos el proveedor de HttpClient para que la prueba no falle al intentar usar el servicio
      providers: [provideHttpClient()]
    }).compileComponents();

    fixture = TestBed.createComponent(SocioListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // 3. Forzamos la detección de cambios inicial
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});