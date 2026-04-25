import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SocioService } from '../../services/socio.service';

@Component({
  selector: 'app-socio-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './socio-list.html', // Nota que aquí quitamos '.component'
  styleUrl: './socio-list.css'      // Y aquí también
})
export class SocioListComponent implements OnInit {
  socios: any[] = [];

  constructor(private socioService: SocioService) {}

ngOnInit(): void {
  this.socioService.getSocios().subscribe({
    next: (data) => {
      console.log('Datos recibidos:', data); // Mira la consola de Chrome (F12)
      this.socios = data;
    },
    error: (err) => {
      console.error('Error al conectar con el backend:', err);
    }
  });
}}