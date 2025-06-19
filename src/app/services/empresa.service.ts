import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Empresa {
  id?: number;
  nombre: string;
  telefono: string;
  direccion: string;
  logo: string;
}

@Injectable({
  providedIn: 'root'
})
export class EmpresaService {
  private apiUrl = 'http://localhost:3000/empresa';
  constructor(private http: HttpClient) { }

  get(): Observable<Empresa> {
    return this.http.get<Empresa>(this.apiUrl);
  }

  create(empresa: Empresa): Observable<any> {
    return this.http.post(this.apiUrl, empresa);
  }

  update(id: number, empresa: Empresa): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, empresa);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  createWithFile(formData: FormData): Observable<any> {
  return this.http.post(this.apiUrl, formData);
}

updateWithFile(id: number, formData: FormData): Observable<any> {
  return this.http.put(`${this.apiUrl}/${id}`, formData);
}
}
