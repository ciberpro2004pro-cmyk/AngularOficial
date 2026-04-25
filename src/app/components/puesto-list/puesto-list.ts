import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PuestoService } from '../../services/puesto.service';

@Component({
  selector: 'app-puesto-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './puesto-list.html',
  styleUrl: './puesto-list.css'
})
export class PuestoList implements OnInit {
  puestos: any[] = [];

  constructor(private puestoService: PuestoService) {}

  ngOnInit(): void {
    this.puestoService.getPuestos().subscribe({
      next: (data) => {
        console.log('Puestos recibidos:', data); // Esto debe salir en la consola
        this.puestos = data;
      },
      error: (err) => console.error('Error al cargar puestos:', err)
    });
  }
}