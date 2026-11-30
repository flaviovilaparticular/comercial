import { Route } from '@angular/router';
import { AcercadeComponent } from './home/acercade.component';

import { LayoutComponent } from './layout/layout.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './users/login/login.component';
import { MenuComponent } from './menu/menu.component';
import { UserAbmComponent } from './user-abm/user-abm.component';
// parametros
import { CentroCostosComponent } from './Parametros/CentroCostos/CentroCostos.component';
import { SucursalesComponent } from './Parametros/Sucursales/Sucursales.component';
import { IndicesComponent } from './Parametros/Indices/indices.component';
import { BancosAbmComponent } from './Parametros/Bancos/Bancos.component';
import { RubrosAbmComponent } from './Parametros/Rubros/rubros.component';
import { MarcasAbmComponent } from './Parametros/Marcas/marcas.component';
import { ListadoMovimientosComponent } from './movimientos/listadoMovimientos.component';

// entidades
import { EntidadesComponent } from './Parametros/Entidades/Entidades.component';

// gestion
import { ProductosComponent } from './gestion/Productos/productos.component';
import { MovimientosComponent } from './movimientos/movimientos.component';



export const appRoutes: Route[] = [
    {
        path: '',
        component: LayoutComponent,
        children: [
            { path: '', redirectTo: 'home', pathMatch: 'full' },
            { path: 'home', component: HomeComponent },
            {
                path: 'acercade',
                loadComponent: () =>
                    import('./home/acercade.component').then(m => m.AcercadeComponent)
            },
            {
                path: 'clientes',
                loadComponent: () => import('./home/clientes.component').then(m => m.ClientesComponent)
            },
            {
                path: 'servicios',
                loadComponent: () => import('./home/servicios.component').then(m => m.ServiciosComponent)
            },
            {
                path: 'contact',
                loadComponent: () => import('./home/contacto.component').then(m => m.ContactoComponent)
            },
            { path: 'login', component: LoginComponent },
            { path: 'menu', component: MenuComponent },
            { path: 'userabm', component: UserAbmComponent },

            {
                path: 'centrocostos',
                children: [
                    { path: '', component: CentroCostosComponent },
                    { path: ':idCentro', component: SucursalesComponent }
                ]
            },

            {
                path: 'movimientos-proveedores',
                component: ListadoMovimientosComponent,
                data: { tipoEntidad: 'Proveedor', titulo: 'Movimientos de Proveedores' }
            },

            { path: 'indices', component: IndicesComponent },
            { path: 'bancos', component: BancosAbmComponent },
            { path: 'rubros', component: RubrosAbmComponent },
            { path: 'marcas', component: MarcasAbmComponent },

            // gestion
            { path: 'productos', component: ProductosComponent },
            { path: 'entidades', component: EntidadesComponent },
            { path: 'movimientos', component: MovimientosComponent },
            { path: 'movimientos/:tipo', component: MovimientosComponent },
        ]

    },
    { path: '**', redirectTo: 'home' }
];
