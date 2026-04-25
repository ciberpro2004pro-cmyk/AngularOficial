import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth/login';

  constructor(private http: HttpClient) { }

  login(user: string, pass: string): Observable<any> {
    // Mandamos 'username' y 'password' tal cual los espera tu UsuarioController.java
    return this.http.post(this.apiUrl, { 
      username: user, 
      password: pass 
    });
  }
}