import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { InformacionFiscal } from '../models/informacionfiscal.model';

@Injectable({
  providedIn: 'root'
})
export class InfoFiscalService {
  private api = 'http://localhost:3000/data';

  constructor(private http: HttpClient) { }

  get() {
    return this.http.get<InformacionFiscal>(this.api);
  }

  create(data: InformacionFiscal) {
    return this.http.post(this.api, data);
  }

  update(id: number, data: InformacionFiscal) {
    return this.http.put(`${this.api}/${id}`, data);
  }
}
