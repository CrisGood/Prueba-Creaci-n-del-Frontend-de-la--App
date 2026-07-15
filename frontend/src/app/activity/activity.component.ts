import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { ActivityService, UsuarioActividad } from './activity.service';

@Component({
  selector: 'app-activity',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './activity.component.html',
  styleUrls: []
})
export class ActivityComponent implements OnInit {
  actividad: UsuarioActividad | null = null;
  isLoading = true;
  errorMessage = '';

  private readonly activityService = inject(ActivityService);

  ngOnInit(): void {
    this.cargarActividad();
  }

  cargarActividad(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.activityService.getUsuarioActividad('6a5583a5e10b91ffe65412a3').subscribe({
      next: (data) => {
        this.actividad = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'No se pudo cargar la actividad del dispositivo.';
        this.isLoading = false;
      }
    });
  }
}
