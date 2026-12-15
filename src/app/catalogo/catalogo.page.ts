import { Component } from '@angular/core';

import {
  IonContent, IonHeader, IonTitle,
  IonToolbar, IonList, IonItem
} from '@ionic/angular/standalone';

import { BotonConfirmacionComponent }
  from '../components/boton-confirmacion/boton-confirmacion.component';

@Component({
  selector: 'app-catalogo',
  templateUrl: './catalogo.page.html',
  styleUrls: ['./catalogo.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle,
    IonToolbar, IonList, IonItem,
    BotonConfirmacionComponent
  ]
})
export class CatalogoPage {

  eventos: string[] = [];

  registrarEvento(ejemplo: string, evento: string) {
    let hora = new Date().toLocaleTimeString();

    this.eventos.unshift(hora + ' - ' + ejemplo + ': ' + evento);
  }
}