import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AuthGuard } from './guards/auth.guard';
import { LayoutComponent } from './components/layout/layout.component';
import { ProductosComponent } from './components/productos/productos.component';

export const routes: Routes = [
    {path: '', redirectTo: 'login', pathMatch:'full'},
    {path: 'login', component: LoginComponent},
    {
        path: 'dashboard',
        component: LayoutComponent,
        children: [
            {path: 'productos', component: ProductosComponent}
        ],
        canActivate: [AuthGuard]
    },
    { path: '**', redirectTo: 'login' }
];
