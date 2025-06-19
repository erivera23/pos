import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private api = 'http://localhost:3000'; // Cambia si tu server tiene otro puerto
  rol = '';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<any> {
    return this.http.post(`${this.api}/login`, { username, password });
  }

  getrol(): string {
  const session = localStorage.getItem('username');

    if(session){
      const user = JSON.parse(session);
      this.rol = user.rol;
    }

  return this.rol;
}
}
