import { Component, inject, signal } from '@angular/core';
import { LoginRequest } from '../../interfaces/auth';
import { form, FormField, required } from '@angular/forms/signals';
import { AuthService } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormField],
  templateUrl: './login.html',
  styleUrl: './auth.scss',
})
export class LoginComponent {

  authService = inject(AuthService);
  router = inject(Router);

  loginModel = signal<LoginRequest>({
    email: '',
    password: ''
  });

  formLogin = form(this.loginModel, data => {
    required(data.email);
    required(data.password);
  });

  redirectToDashboard() {
    this.router.navigate(['/panel']);
  }

  async login(data: LoginRequest): Promise<boolean> {
    return await this.authService.login(data);
  }

  async onsubmit(event: Event) {
    event.preventDefault();

    if (this.formLogin().invalid()) return;

    const result = await this.login(this.loginModel());

    if (result) {
      alert('Inicio de sesión exitoso');
      this.redirectToDashboard();
    } else {
      alert('Credenciales incorrectas o error de conexión');
    }
  }
  
}
