import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-clientes',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './clientes.component.html',
    styleUrls: ['./clientes.component.css']
})
export class ClientesComponent {

    encabezado = {
        titulo: 'Quienes nos eligen',
        subtitulo: 'Acompañamos el crecimiento de comercios, profesionales, obras y productores de toda la región con abastecimiento ágil y cuentas corrientes a medida.'
    };

    rubros = [
        { nombre: 'Construcción y Obras', icono: 'bi-bricks', cantidad: '+320 empresas y contratistas' },
        { nombre: 'Agro y Chacras', icono: 'bi-tree', cantidad: '+280 productores rurales' },
        { nombre: 'Talleres e Industria', icono: 'bi-gear-wide-connected', cantidad: '+190 talleres activos' },
        { nombre: 'Comercios y Reventa', icono: 'bi-shop-window', cantidad: '+410 locales abastecidos' }
    ];

    clientesDestacados = [
        {
            nombre: 'Constructora Valle Sur S.R.L.',
            rubro: 'Obra Civil y Vivienda',
            localidad: 'Neuquén Capital',
            desde: 'Cliente desde 2018',
            detalle: 'Provisión continua de materiales, herramientas y gestión de cuenta corriente por obra.',
            icono: 'bi-building'
        },
        {
            nombre: 'Chacra Los Álamos',
            rubro: 'Producción Frutícola',
            localidad: 'Cipolletti',
            desde: 'Cliente desde 2016',
            detalle: 'Abastecimiento de insumos rurales, riego, alambrados y entregas programadas en campo.',
            icono: 'bi-sun'
        },
        {
            nombre: 'Metalúrgica Patagonia',
            rubro: 'Industria y Mantenimiento',
            localidad: 'Plottier',
            desde: 'Cliente desde 2020',
            detalle: 'Compra mayorista de consumibles, bulonería industrial y reposición semanal garantizada.',
            icono: 'bi-tools'
        },
        {
            nombre: 'Estudio Arq. Fernández & Asoc.',
            rubro: 'Arquitectura y Dirección',
            localidad: 'Neuquén Capital',
            desde: 'Cliente desde 2019',
            detalle: 'Presupuestos rápidos en el día y coordinación de entregas directas en cada proyecto.',
            icono: 'bi-rulers'
        },
        {
            nombre: 'Transporte Río Limay',
            rubro: 'Logística y Flota',
            localidad: 'Centenario',
            desde: 'Cliente desde 2021',
            detalle: 'Insumos de mantenimiento preventivo, lubricantes y equipamiento para taller propio.',
            icono: 'bi-truck'
        },
        {
            nombre: 'Autoservicio El Trébol',
            rubro: 'Comercio Minorista',
            localidad: 'Fernández Oro',
            desde: 'Cliente desde 2017',
            detalle: 'Reposición periódica de mercadería con listas de precios actualizadas y facturación ágil.',
            icono: 'bi-cart-check'
        }
    ];

    testimonios = [
        {
            texto: 'Trabajar con cuenta corriente organizada y tener presupuestos en minutos nos ahorra horas todas las semanas en cada obra.',
            autor: 'Ing. Roberto Morales',
            empresa: 'Constructora Valle Sur S.R.L.'
        },
        {
            texto: 'Siempre tienen stock de lo que necesitamos y cumplen con los horarios de entrega. Para nosotros son un socio clave.',
            autor: 'Mariana Pellegrini',
            empresa: 'Chacra Los Álamos'
        },
        {
            texto: 'La atención en mostrador y la claridad en cada remito y factura hacen que sea muy fácil llevar nuestras compras al día.',
            autor: 'Diego Contreras',
            empresa: 'Metalúrgica Patagonia'
        }
    ];
}