import {
  Component, Input, Output, EventEmitter,
  HostListener, OnDestroy
} from '@angular/core';

import { IonButton } from '@ionic/angular/standalone';


@Component({
  selector: 'app-boton-confirmacion',
  templateUrl: './boton-confirmacion.component.html',
  styleUrls: ['./boton-confirmacion.component.scss'],
  standalone: true,
  imports: [IonButton]
})
export class BotonConfirmacionComponent implements OnDestroy {

  
  @Input() texto = 'Aceptar';

 
  @Input() textoConfirmacion = '¿Seguro?';

  
  @Input() color = 'primary';

  
  @Input() disabled = false;

  private tiempo = 3000;


  @Input()
  set tiempoEspera(valor: number) {
    this.tiempo = Math.max(500, valor);
  }

  get tiempoEspera() {
    return this.tiempo;
  }

 
  @Output() confirmado = new EventEmitter<void>();

  
  @Output() cancelado = new EventEmitter<void>();

  @Output() estadoCambio =
    new EventEmitter<'reposo' | 'confirmando'>();

  private estadoActual: 'reposo' | 'confirmando' = 'reposo';

  private temporizador?: ReturnType<typeof setTimeout>;

 
  get estado() {
    return this.estadoActual;
  }

  
  pulsar() {
    if (this.disabled) {
      return;
    }

    if (this.estado === 'reposo') {
      this.cambiarEstado('confirmando');

      this.temporizador = setTimeout(() => {
        this.cancelar();
      }, this.tiempoEspera);

    } else {
      this.confirmar();
    }
  }

  confirmar() {
    if (this.estado === 'confirmando' && !this.disabled) {
      clearTimeout(this.temporizador);
      this.cambiarEstado('reposo');
      this.confirmado.emit();
    }
  }


  cancelar() {
    if (this.estado === 'confirmando') {
      clearTimeout(this.temporizador);
      this.cambiarEstado('reposo');
      this.cancelado.emit();
    }
  }


  private cambiarEstado(estado: 'reposo' | 'confirmando') {
    this.estadoActual = estado;
    this.estadoCambio.emit(estado);
  }

  
  @HostListener('keydown.escape')
  pulsarEscape() {
    this.cancelar();
  }


  ngOnDestroy() {
    clearTimeout(this.temporizador);
  }
}