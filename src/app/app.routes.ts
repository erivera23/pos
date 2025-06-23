import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AuthGuard } from './guards/auth.guard';
import { LayoutComponent } from './components/layout/layout.component';
import { ProductosComponent } from './components/productos/productos.component';
import { CategoriasComponent } from './components/categorias/categorias.component';
import { ImpuestoComponent } from './components/impuesto/impuesto.component';
import { ClientesComponent } from './components/clientes/clientes.component';
import { MetodoPagoComponent } from './components/metodo-pago/metodo-pago.component';
import { EmpresaComponent } from './components/empresa/empresa.component';
import { VentasComponent } from './components/ventas/ventas.component';
import { DataFiscalComponent } from './components/data-fiscal/data-fiscal.component';
import { DescuentoComponent } from './components/descuento/descuento.component';

export const routes: Routes = [
    {path: '', redirectTo: 'login', pathMatch:'full'},
    {path: 'login', component: LoginComponent},
    {
        path: 'dashboard',
        component: LayoutComponent,
        children: [
            {path: 'productos', component: ProductosComponent},
            {path: 'categorias', component: CategoriasComponent},
            {path: 'impuestos', component: ImpuestoComponent},
            {path: 'clientes', component: ClientesComponent},
            {path: 'metodopago', component: MetodoPagoComponent},
            {path: 'empresa', component: EmpresaComponent},
            {path: 'ventas', component: VentasComponent},
            {path: 'data', component: DataFiscalComponent},
            {path: 'descuentos', component: DescuentoComponent}
        ],
        canActivate: [AuthGuard]
    },
    { path: '**', redirectTo: 'login' }
];
