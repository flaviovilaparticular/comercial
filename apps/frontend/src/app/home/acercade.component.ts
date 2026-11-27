import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-acercade',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './acercade.component.html',
    styleUrls: ['./acercade.component.css']
})
export class AcercadeComponent {

    empresa = {
        nombre: 'Comercial Compra Venta',
        eslogan: 'Todo lo que tu obra, campo o hogar necesita, en un solo lugar.',
        anioFundacion: 2012,
        ubicacion: 'Neuquén Capital y Alto Valle',
        historiaP1: 'Nacimos en 2012 como un pequeño emprendimiento familiar dedicado a la provisión de insumos básicos para el hogar y la construcción. Con esfuerzo, atención personalizada y compromiso con cada cliente, fuimos ampliando nuestro depósito y catálogo hasta convertirnos en un referente de confianza en la región.',
        historiaP2: 'Hoy combinamos la calidez del trato directo en mostrador con herramientas digitales modernas para agilizar presupuestos, controlar nuestro stock en tiempo real y garantizar entregas rápidas tanto a consumidores finales como a empresas y contratistas.'
    };

    metricas = [
        { valor: '+14', etiqueta: 'Años de trayectoria', icono: 'bi-calendar-check' },
        { valor: '+3.500', etiqueta: 'Productos en stock', icono: 'bi-box-seam' },
        { valor: '+1.200', etiqueta: 'Clientes activos', icono: 'bi-people' },
        { valor: '24 hs', etiqueta: 'Entregas en zona', icono: 'bi-truck' }
    ];

    pilares = [
        {
            titulo: 'Atención Personalizada',
            descripcion: 'Asesoramiento técnico real en mostrador para que lleves exactamente lo que necesitás sin gastar de más.',
            icono: 'bi-chat-heart'
        },
        {
            titulo: 'Stock Permanente',
            descripcion: 'Gestión sistematizada de inventario para asegurarte disponibilidad inmediata en líneas de alta rotación.',
            icono: 'bi-clipboard-check'
        },
        {
            titulo: 'Precios Competitivos',
            descripcion: 'Compra directa a fabricantes y distribuidores mayoristas para ofrecerte el mejor valor del mercado.',
            icono: 'bi-tags'
        },
        {
            titulo: 'Cuentas Corrientes',
            descripcion: 'Facilidades de pago y seguimiento transparente para clientes habituales, obras y comercios.',
            icono: 'bi-journal-text'
        }
    ];

    equipo = [
        {
            nombre: 'Carlos Méndez',
            cargo: 'Fundador y Dirección General',
            descripcion: 'Más de 20 años de experiencia en el rubro comercial y relación con proveedores.',
            icono: 'bi-person-badge'
        },
        {
            nombre: 'Laura Gómez',
            cargo: 'Administración y Cuentas Corrientes',
            descripcion: 'Encargada de facturación, presupuestos empresariales y atención a clientes.',
            icono: 'bi-calculator'
        },
        {
            nombre: 'Martín Sosa',
            cargo: 'Logística y Depósito',
            descripcion: 'Coordinación de stock, recepción de mercadería y despacho de pedidos.',
            icono: 'bi-truck'
        }
    ];
}