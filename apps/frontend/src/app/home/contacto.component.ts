import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
    selector: 'app-contacto',
    standalone: true,
    imports: [CommonModule, RouterModule, ReactiveFormsModule],
    templateUrl: './contacto.component.html',
    styleUrls: ['./contacto.component.css']
})
export class ContactoComponent {

    encabezado = {
        titulo: 'Hablemos sobre tu pedido o cuenta corriente',
        subtitulo: 'Consultanos por stock, presupuestos, entregas en zona o habilitación de cuenta para empresas y comercios.'
    };

    datosContacto = [
        {
            titulo: 'Teléfono y WhatsApp',
            valor: '+54 299 455-0190',
            detalle: 'Atención directa de lunes a viernes',
            icono: 'bi-telephone-outbound'
        },
        {
            titulo: 'Correo Electrónico',
            valor: 'ventas@comercialcompraventa.com.ar',
            detalle: 'Presupuestos y consultas administrativas',
            icono: 'bi-envelope-at'
        },
        {
            titulo: 'Local y Depósito',
            valor: 'Av. Argentina 1420, Neuquén',
            detalle: 'Retiro de mercadería y atención al público',
            icono: 'bi-geo-alt'
        },
        {
            titulo: 'Horarios de Atención',
            valor: 'Lun a Vie 8:00 a 18:30 · Sáb 8:30 a 13:00',
            detalle: 'Coordinación de entregas en el Alto Valle',
            icono: 'bi-clock'
        }
    ];

    motivosConsulta = [
        'Solicitar presupuesto',
        'Abrir cuenta corriente',
        'Consultar stock o precios',
        'Coordinar entrega / logística',
        'Otra consulta'
    ];

    enviado = false;
    contactoForm: FormGroup;

    constructor(private fb: FormBuilder) {
        this.contactoForm = this.fb.group({
            nombre: ['', [Validators.required, Validators.minLength(2)]],
            empresa: [''],
            telefono: ['', [Validators.required, Validators.minLength(6)]],
            email: ['', [Validators.required, Validators.email]],
            motivo: ['Solicitar presupuesto', Validators.required],
            mensaje: ['', [Validators.required, Validators.minLength(10)]]
        });
    }

    enviarConsulta(): void {
        if (this.contactoForm.invalid) {
            this.contactoForm.markAllAsTouched();
            return;
        }

        // Simulación para demo en video: acá luego conectás tu servicio HTTP hacia Node/Express
        this.enviado = true;
    }

    nuevaConsulta(): void {
        this.enviado = false;
        this.contactoForm.reset({
            motivo: 'Solicitar presupuesto'
        });
    }

    campoInvalido(campo: string): boolean {
        const control = this.contactoForm.get(campo);
        return !!(control && control.invalid && (control.dirty || control.touched));
    }
}