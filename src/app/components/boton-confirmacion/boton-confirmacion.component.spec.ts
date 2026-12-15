import {
  ComponentFixture, TestBed, fakeAsync, tick
} from '@angular/core/testing';

import { provideIonicAngular } from '@ionic/angular/standalone';

import { BotonConfirmacionComponent }
  from './boton-confirmacion.component';

describe('BotonConfirmacionComponent', () => {

  let component: BotonConfirmacionComponent;
  let fixture: ComponentFixture<BotonConfirmacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotonConfirmacionComponent],
      providers: [provideIonicAngular()]
    }).compileComponents();

    fixture = TestBed.createComponent(BotonConfirmacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('Estado inicial en reposo', () => {
    expect(component.estado).toBe('reposo');
    expect(fixture.nativeElement.textContent).toContain('Aceptar');
  });

  it('Un clic cambia el estado', () => {
    spyOn(component.estadoCambio, 'emit');

    let boton = fixture.nativeElement.querySelector('ion-button');

    boton.click();
    fixture.detectChanges();

    expect(component.estado).toBe('confirmando');
    expect(boton.textContent).toContain('¿Seguro?');
    expect(component.estadoCambio.emit)
      .toHaveBeenCalledWith('confirmando');
  });

  it('Dos clics confirman la accion', () => {
    spyOn(component.confirmado, 'emit');

    let boton = fixture.nativeElement.querySelector('ion-button');

    boton.click();
    fixture.detectChanges();

    boton.click();
    fixture.detectChanges();

    expect(component.confirmado.emit).toHaveBeenCalledTimes(1);
    expect(component.estado).toBe('reposo');
  });

  it('Cancela al terminar el tiempo', fakeAsync(() => {
    spyOn(component.cancelado, 'emit');

    let boton = fixture.nativeElement.querySelector('ion-button');

    boton.click();

    tick(component.tiempoEspera);
    fixture.detectChanges();

    expect(component.cancelado.emit).toHaveBeenCalledTimes(1);
    expect(component.estado).toBe('reposo');
  }));

  it('No funciona si esta deshabilitado', () => {
    component.disabled = true;
    fixture.detectChanges();

    let boton = fixture.nativeElement.querySelector('ion-button');

    boton.click();

    expect(component.estado).toBe('reposo');
  });
});