import { Routes } from '@angular/router';
import { loginGuard } from './guards/login-guard-guard';
import { authGuardsGuard } from './guards/auth-guards-guard';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { PanelComponent } from './pages/panel/panel';
import { PanelRestauranteComponent } from './pages/panel-restaurante/panel-restaurante';
import { PanelUsuariosComponent } from './pages/panel-usuarios/panel-usuarios';
import { PanelCategoriasComponent } from './pages/panel-categorias/panel-categorias';
import { PanelActionCategoriaComponent } from './pages/panelActionCategoria/panelActionCategoria';
import { PanelProductosComponent } from './pages/panel-productos/panel-productos-component';
import { PanelActionProducto } from './pages/panel-action-producto/panel-action-producto';
import { PanelRestaurantesPublicoComponent } from './pages/panel-restaurantes-publico/panel-restaurantes-publico';
import { PanelMenuPublicoComponent } from './pages/panel-menu-publico/panel-menu-publico';
import { PanelProductosPublicoComponent } from './pages/panel-productos-public/panel-productos-public-component';

export const routes: Routes = [
    { path: '', redirectTo: 'restaurants', pathMatch: 'full' },
    {
        path: 'restaurants',
        component: PanelRestaurantesPublicoComponent,
    },
    {
        path: 'login',
        component: LoginComponent,
        canActivate: [loginGuard],
    },
    {
        path: 'register',
        component: RegisterComponent,
        canActivate: [loginGuard],
    },
    {
        path: 'panel',
        component: PanelComponent,
        canActivate: [authGuardsGuard],
    },
    {
        path: 'panel/restaurants',
        component: PanelRestauranteComponent,
        canActivate: [authGuardsGuard],
    },
    {
        path: 'users',
        component: PanelUsuariosComponent,
        canActivate: [authGuardsGuard],
    },
    {
        path: 'categorias',
        component: PanelCategoriasComponent,
        canActivate: [authGuardsGuard],
    },
    {
        path: 'categorias/crear',
        component: PanelActionCategoriaComponent,
        canActivate: [authGuardsGuard],
    },
    {
        path: 'categorias/:id',
        component: PanelActionCategoriaComponent,
        canActivate: [authGuardsGuard],
    },
    {
        path: 'categorias/:id/productos',
        component: PanelProductosComponent,
        canActivate: [authGuardsGuard],
    },
    {
        path: 'categorias/:id/productos/crear',
        component: PanelActionProducto,
        canActivate: [authGuardsGuard],
    },
    {
        path: 'categorias/:id/productos/:productoId',
        component: PanelActionProducto,
        canActivate: [authGuardsGuard],
    },
    {
        path: 'restaurantes/:id/menu',
        component: PanelMenuPublicoComponent,
    },
    {
        path: 'restaurantes/:id/menu/:productoId',
        component: PanelProductosPublicoComponent,
    },
    { path: '**', redirectTo: 'restaurants' },
];