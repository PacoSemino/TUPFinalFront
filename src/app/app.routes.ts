import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { loginGuard } from './guards/login-guard-guard';
import { RegisterComponent } from './pages/register/register';

export const routes: Routes = [
    {
        path: "login",
        component: LoginComponent,
        canActivate: [loginGuard]
    },
    {
        path: "register",
        component: RegisterComponent,
        canActivate: [loginGuard]
    },
];
