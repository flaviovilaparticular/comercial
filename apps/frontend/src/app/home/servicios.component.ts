import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-servicios',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './servicios.component.html',
    styleUrls: ['./servicios.component.css']
})
export class ServiciosComponent {

    encabezado = {
        titulo: 'Soluciones ágiles para tu compra y abastecimiento',
        subtitulo: 'Diseñamos cada servicio para que ahorres tiempo, tengas stock disponible cuando lo necesitás y manejes tus compras con total claridad.'
    };

    serviciosPrincipales = [
        {
            titulo: 'Venta Mayorista y Minorista',
            badge: 'Stock permanente',
            descripcion: 'Amplio catálogo de productos con precios escalonados por volumen para comercios, empresas y clientes particulares.',
            beneficios: [
                'Listas de precios actualizadas y transparentes',
                'Bonificaciones por cantidad y compra periódica',
                'Control de stock en tiempo real'
            ],
            icono: 'bi-boxes'
        },
        {
            titulo: 'Presupuestos y Cotizaciones a Medida',
            badge: 'Respuesta rápida',
            descripcion: 'Armamos presupuestos detallados por rubro, obra o proyecto para que evalúes costos sin sorpresas.',
            beneficios: [
                'Detalle claro por ítem, unidad y subtotal',
                'Seguimiento de cotizaciones aprobadas',
                'Facilidad para convertir presupuesto en pedido'
            ],
            icono: 'bi-file-earmark-spreadsheet'
        },
        {
            titulo: 'Cuentas Corrientes y Financiación',
            badge: 'Clientes habituales',
            descripcion: 'Operá con cuenta corriente habilitada, consultá saldos y registrá pagos y comprobantes de forma ordenada.',
            beneficios: [
                'Historial completo de movimientos y remitos',
                'Condiciones adaptadas a tu ciclo de cobro',
                'Estado de cuenta claro en todo momento'
            ],
            icono: 'bi-journal-check'
        },
        {
            titulo: 'Logística y Entregas Programadas',
            badge: 'Zona y depósito',
            descripcion: 'Coordinamos retiro en depósito o envío directo a tu local, obra o chacra según lo que te resulte más práctico.',
            beneficios: [
                'Entregas programadas en días y franjas acordadas',
                'Preparación ágil de pedidos para retiro rápido',
                'Trazabilidad de remitos y entregas'
            ],
            icono: 'bi-truck'
        },
        {
            titulo: 'Asesoramiento Técnico y Comercial',
            badge: 'Atención directa',
            descripcion: 'Te ayudamos a elegir el producto o alternativa más conveniente según el uso real que le vas a dar.',
            beneficios: [
                'Trato directo sin vueltas ni bots',
                'Recomendaciones según rendimiento y costo',
                'Acompañamiento postventa'
            ],
            icono: 'bi-headset'
        },
        {
            titulo: 'Abastecimiento Continuo para Empresas',
            badge: 'Contratos / Reposición',
            descripcion: 'Esquemas de reposición periódica pensados para mantener tu operación sin cortes de insumos críticos.',
            beneficios: [
                'Prioridad en líneas de alta rotación',
                'Facturación consolidada según acuerdo',
                'Un solo canal para compras y consultas'
            ],
            icono: 'bi-arrow-repeat'
        }
    ];

    pasosTrabajo = [
        {
            numero: '01',
            titulo: 'Nos contás qué necesitás',
            descripcion: 'Por teléfono, en el local o desde el formulario de contacto nos indicás productos, cantidades o rubros.'
        },
        {
            numero: '02',
            titulo: 'Recibís tu propuesta',
            descripcion: 'Preparamos el presupuesto o confirmamos disponibilidad, precios y opciones de entrega o cuenta corriente.'
        },
        {
            numero: '03',
            titulo: 'Preparamos y entregamos',
            descripcion: 'Registramos el movimiento, armamos el pedido con control de stock y coordinamos retiro o envío.'
        },
        {
            numero: '04',
            titulo: 'Seguimiento transparente',
            descripcion: 'Mantenemos al día tus comprobantes, entregas y saldos para que trabajes con tranquilidad.'
        }
    ];
}