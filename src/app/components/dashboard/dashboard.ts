import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { SocioService } from '../../services/socio.service'; // Asegúrate de que la ruta sea correcta

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  // Variables para las estadísticas
  sociosActivos = 0;
  puestosLibres = 0;
  totalDeuda = 0;

  constructor(private router: Router, private socioService: SocioService) {}

  ngOnInit(): void {
  // Pedimos los socios al servicio para actualizar el contador del dashboard
  this.socioService.getSocios().subscribe(data => {
    this.sociosActivos = data.length; 
  });
}

  actualizarContadores() {
    // Obtenemos el total de socios de tu BD real
    this.socioService.getSocios().subscribe({
      next: (data) => {
        this.sociosActivos = data.length; // Ahora dirá "2" si hay dos en la BD
      },
      error: (err) => console.error('Error al contar socios:', err)
    });

    // Estos los dejamos fijos por ahora o puedes crear servicios para ellos
    this.puestosLibres = 12;
    this.totalDeuda = 1500;
  }

  irA(ruta: string) {
    // Usamos rutas relativas para que funcionen dentro del dashboard
    this.router.navigate(['/dashboard' + ruta]);
  }

  salir() {
    this.router.navigate(['/login']);
  }
}