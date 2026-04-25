import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SocioService { // Cambiamos el nombre a SocioService por estándar
  private apiUrl = 'http://localhost:8080/api/socios';

  constructor(private http: HttpClient) {}

  getSocios(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}