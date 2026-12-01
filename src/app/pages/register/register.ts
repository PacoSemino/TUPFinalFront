import { Component, inject, signal } from '@angular/core';
import { RegisterRequest } from '../../interfaces/auth';
import { email, form, FormField, minLength, required } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  imports: [RouterLink, FormField],
  templateUrl: './register.html',
  styleUrl: '../login/auth.scss',
})
export class RegisterComponent {
  mensaje = signal('');
  authService = inject(AuthService);
  router = inject(Router);

  registerModel = signal<RegisterRequest>({
    email: '',
    nombre: '',
    apellido: '',
    password: '',
    confirmPassword: '',
    nombreRestaurante: '',
  });

  formRegister = form(this.registerModel, (data) => {
    required(data.nombre);
    required(data.apellido);
    required(data.email);
    email(data.email);
    required(data.password);
    minLength(data.password, 6);
    required(data.confirmPassword);
    minLength(data.confirmPassword, 6);
    required(data.nombreRestaurante);
  });

  redirectToLogin() {
    this.router.navigate(['/login']);
  }

  async register(data: RegisterRequest): Promise<boolean> {
    return await this.authService.register(data);
  }

  async onsubmit(event: Event) {
    event.preventDefault();

    if (this.formRegister().invalid()) return;

    const result = await this.register(this.registerModel());

    if (result) {
      this.redirectToLogin();
    } else {
      this.mensaje.set('Error en el registro');
    }
  }
}
