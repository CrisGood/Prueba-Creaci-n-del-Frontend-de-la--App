import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UsuarioActividad {
  userId: string;
  registrosUltimas24Horas: number;
  estado: string;
}

@Injectable({
  providedIn: 'root'
})
export class ActivityService {
  private readonly apiUrl = 'http://localhost:3000/api/usuarios/actividad';

  constructor(private http: HttpClient) {}

  getUsuarioActividad(userId: string): Observable<UsuarioActividad> {
    return this.http.get<UsuarioActividad>(this.apiUrl, {
      params: { userId }
    });
  }
}
