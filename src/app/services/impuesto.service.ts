import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Impuesto } from '../models/impuesto.model';

@Injectable({
  providedIn: 'root'
})
export class ImpuestoService {
  private apiUrl = 'http://localhost:3000/impuestos';

  constructor(private http: HttpClient) { }

  getImpuestos(): Observable<Impuesto[]> {
    return this.http.get<Impuesto[]>(this.apiUrl);
  }

  createImpuesto(impuesto: Impuesto): Observable<Impuesto> {
    return this.http.post<Impuesto>(this.apiUrl, impuesto);
  }

  updateImpuesto(id: number, impuesto: Impuesto): Observable<Impuesto> {
    return this.http.put<Impuesto>(`${this.apiUrl}/${id}`, impuesto);
  }

  deleteImpuesto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

}
