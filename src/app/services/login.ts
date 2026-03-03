import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../models/usuario';
import { Rol } from '../models/rol';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  private URL_USUARIOS = 'http://localhost:8080/api/usuarios';
  private URL_ROLES = 'http://localhost:8080/api/roles';

  constructor(private http: HttpClient) {}

  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.URL_USUARIOS);
  }

  addUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(this.URL_USUARIOS, usuario);
  }

  getRoles(): Observable<Rol[]> {
    return this.http.get<Rol[]>(this.URL_ROLES);
  }
}