import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Observer } from 'rxjs';
import { Descuento } from '../models/descuento.model';

@Injectable({
  providedIn: 'root'
})
export class DescuentoService {
  private apiUrl = 'http://localhost:3000/descuentos';

  constructor(private http: HttpClient) { }

  getDescuentos(): Observable<Descuento[]>{
    return this.http.get<Descuento[]>(this.apiUrl);
  }

  createDescuento(descuento: Descuento): Observable<any>{
    return this.http.post(this.apiUrl, descuento);
  }

  updateDescuento(id: number, descuento: Descuento): Observable<any>{
    return this.http.put(`${this.apiUrl}/${id}`, descuento);
  }

  deleteDescuento(id: number): Observable<any>{
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
