import { Rol } from './rol';

export interface Usuario {
  idUsuario?: number;
  nombreUsuario: string;
  apellidosUsuario: string;
  emailUsuario: string;
  userUsuario: string;
  passUsuario: string;
  estado: string;
  fkIdRol: Rol;
}