import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  IonContent, IonHeader, IonTitle, IonToolbar,
  IonList, IonItem, IonInput, IonSelect,
  IonSelectOption, IonCheckbox, IonButton,
  IonLabel, IonDatetime, IonDatetimeButton,
  IonModal, IonNote, ToastController
} from '@ionic/angular/standalone';

import { Sala, SalasService } from '../services/salas.service';

@Component({
  selector: 'app-reserva',
  templateUrl: './reserva.page.html',
  styleUrls: ['./reserva.page.scss'],
  standalone: true,
  imports: [
    FormsModule,
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonList, IonItem, IonInput, IonSelect,
    IonSelectOption, IonCheckbox, IonButton,
    IonLabel, IonDatetime, IonDatetimeButton,
    IonModal, IonNote
  ]
})
export class ReservaPage implements OnInit {

  salas: readonly Sala[] = [];
  salaSeleccionada: Sala | undefined;

  correo = '';
  asistentes = 1;
  salaId = '';
  proyector = false;

  correoValido = false;
  correoTocado = false;

  fecha = '';
  fechaMinima = '';

  constructor(
    private salasService: SalasService,
    private toastController: ToastController
  ) { }

  ngOnInit() {
    this.salas = this.salasService.getSalas();

    let manana = new Date();
    manana.setDate(manana.getDate() + 1);

    this.fechaMinima = manana.toLocaleDateString('sv-SE');
    this.fecha = this.fechaMinima;
  }

  validarCorreo(valor: string | null | undefined) {
    this.correoTocado = true;
    this.correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor || '');
  }

  cambiarSala(id: string) {
    this.salaSeleccionada = this.salasService.getSala(id);
  }

  get formularioValido(): boolean {
    return this.correoValido &&
      this.salaSeleccionada !== undefined &&
      Number.isInteger(this.asistentes) &&
      this.asistentes >= 1 &&
      this.asistentes <= 60 &&
      this.asistentes <= this.salaSeleccionada.aforo &&
      this.fecha >= this.fechaMinima;
  }

  async reservar() {
    if (!this.formularioValido || !this.salaSeleccionada) {
      return;
    }

    const toast = await this.toastController.create({
      message: `Reserva confirmada: ${this.salaSeleccionada.nombre} para ${this.asistentes} personas`,
      duration: 2000,
      position: 'bottom'
    });

    await toast.present();

    this.reiniciarFormulario();
  }

  reiniciarFormulario() {
    this.correo = '';
    this.asistentes = 1;
    this.salaId = '';
    this.salaSeleccionada = undefined;
    this.proyector = false;
    this.correoValido = false;
    this.correoTocado = false;
    this.fecha = this.fechaMinima;
  }
}