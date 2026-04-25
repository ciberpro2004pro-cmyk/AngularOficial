import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  usuario = '';
  password = '';
  errorVisible = false;

  constructor(private authService: AuthService, private router: Router) {}

  iniciarSesion() {
    this.authService.login(this.usuario, this.password).subscribe({
      // En login.ts, dentro de iniciarSesion()
      next: (response) => {
      console.log('Login exitoso', response);
      this.errorVisible = false;
  // Navega directamente a la ruta hija
  this.router.navigate(['/dashboard/socios']); 
},
      error: (err) => {
        // Si el backend responde error (Status 401)
        console.error('Error en el login:', err);
        this.errorVisible = true;
      }
    });
  }
}