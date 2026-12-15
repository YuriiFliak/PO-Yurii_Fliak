# Botón de confirmación

## Propósito

Este componente sirve para evitar que el usuario realice una acción por error.

## Funcionamiento

Al pulsar el botón aparece el texto "¿Seguro?".
Si se pulsa otra vez, se confirma la acción.
Si pasan 3 segundos o se pulsa Escape, se cancela.

## Estados

reposo → confirmando → reposo

## Entradas

- texto: texto inicial (Aceptar).
- textoConfirmacion: texto de confirmación (¿Seguro?).
- tiempoEspera: tiempo de espera (3000 ms, mínimo 500).
- color: color del botón (primary).
- disabled: desactiva el botón (false).

## Salidas

- confirmado: avisa cuando se confirma.
- cancelado: avisa cuando se cancela.
- estadoCambio: avisa cuando cambia el estado.

## Métodos

- pulsar(): cambia el estado o confirma.
- confirmar(): confirma la acción.
- cancelar(): cancela la acción.

## Ejemplo de uso

<app-boton-confirmacion texto="Reservar">
</app-boton-confirmacion>

## Teclado

La tecla Escape permite cancelar la confirmación.
