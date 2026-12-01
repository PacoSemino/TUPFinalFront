import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserModifiedRequest } from '../../interfaces/user';
import { email, form, FormField, required } from '@angular/forms/signals';
import { UsersService } from '../../services/users';

@Component({
  selector: 'app-panel-usuarios',
  imports: [FormField, RouterLink],
  templateUrl: './panel-usuarios.html',
  styleUrl: './panel-usuarios.scss',
})
export class PanelUsuariosComponent {
  mensaje = signal('');

  usersService = inject(UsersService);
  router = inject(Router);

  userModel = signal<UserModifiedRequest>({
    email: '',
    nombre: '',
    apellido: '',
  });


  async ngOnInit() {
     const data = await this.usersService.getMe();
    this.userModel.set(data);
  }

  formUserModifed = form(this.userModel, (data) => {
    required(data.nombre);
    required(data.apellido);
    required(data.email);
    email(data.email);
  });

  async delete(): Promise<boolean> {
    return await this.usersService.delete();
  }

  async modify(data: UserModifiedRequest): Promise<boolean> {
    return await this.usersService.modify(data);
  }

  async onsubmit(event: Event) {
    event.preventDefault();

    if (this.formUserModifed().invalid()) return;

    const result = await this.modify(this.userModel());

    if (result) {
      this.mensaje.set('Usuario modificado correctamente');
    } else {
      this.mensaje.set('Error al modificar usuario');
    }
  }

  async ondelete() {
    if (!confirm('¿Deseás eliminar el usuario?')) return;

    const result = await this.delete();

    if (result) {
      this.mensaje.set('Usuario eliminado correctamente');
    } else {
      this.mensaje.set('Error al eliminar usuario');
    }
  } 
}
