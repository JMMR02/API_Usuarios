import { Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoginService } from '../../services/login';
import { Usuario } from '../../models/usuario';
import { Rol } from '../../models/rol';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit {

  usuarios: Usuario[] = [];
  roles: Rol[] = [];
  formulario!: FormGroup;

  constructor(
    private service: LoginService,
    private fb: FormBuilder,    
  ) {}

  ngOnInit(): void {

    this.formulario = this.fb.group({
      nombreUsuario: ['', Validators.required],
      apellidosUsuario: ['', Validators.required],
      emailUsuario: ['', [Validators.required, Validators.email]],
      userUsuario: ['', Validators.required],
      passUsuario: ['', Validators.required],
      estado: ['ACTIVO', Validators.required],
      fkIdRol: [null, Validators.required]
    });

    this.cargarUsuarios();
    this.cargarRoles();
  }

  cargarUsuarios(): void {
    this.service.getUsuarios().subscribe({
      next: (data) => {
        console.log('USUARIOS:', data);
        this.usuarios = data;        
      },
      error: (err) => {
        console.error('Error cargando usuarios', err);
      }
    });
  }

  cargarRoles(): void {
    this.service.getRoles().subscribe({
      next: (data) => {
        console.log('ROLES:', data);
        this.roles = data;        
      },
      error: (err) => {
        console.error('Error cargando roles', err);
      }
    });
  }

  guardar(): void {

    if (this.formulario.valid) {

      const usuarioEnviar = {
        ...this.formulario.value,
        fkIdRol: {
          idRol: this.formulario.value.fkIdRol
        }
      };

      this.service.addUsuario(usuarioEnviar)
        .subscribe({
          next: () => {

            this.cargarUsuarios();

            this.formulario.reset({
              estado: 'ACTIVO',
              fkIdRol: null
            });
          },
          error: (err) => {
            console.error('Error guardando usuario', err);
          }
        });
    }
  }
}