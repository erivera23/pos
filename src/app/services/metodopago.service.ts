import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MetodoPago } from '../models/metodopago.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MetodopagoService {
  private apiUrl = 'http://localhost:3000/metodopago';
  constructor(private http: HttpClient) { }

  getAll(): Observable<MetodoPago[]> {
    return this.http.get<MetodoPago[]>(this.apiUrl);
  }

  create(metodo: MetodoPago): Observable<any> {
    return this.http.post(this.apiUrl, metodo);
  }

  update(id: number, metodo: MetodoPago): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, metodo);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}

