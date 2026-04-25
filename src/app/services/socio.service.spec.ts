import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { SocioService } from './socio.service'; // Importación corregida

describe('SocioService', () => {
  let service: SocioService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      // Agregamos HttpClient para que la prueba no falle al inyectar el servicio
      providers: [
        SocioService,
        provideHttpClient()
      ]
    });
    service = TestBed.inject(SocioService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});