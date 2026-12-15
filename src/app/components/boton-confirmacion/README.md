# Botón de confirmación

## Descripción

Componente que necesita dos clics para confirmar una acción.

## Estados

Reposo -> Confirmando -> Reposo

El primer clic solicita la confirmación y el segundo confirma.
Si termina el tiempo de espera, se cancela.

## Entradas

| Propiedad | Tipo | Valor por defecto |
|---|---|---|
| texto | string | Aceptar |
| textoConfirmacion | string | ¿Seguro? |
| tiempoEspera | number | 3000 |
| color | string | primary |
| disabled | boolean | false |

El tiempo mínimo es de 500 ms.

## Salidas

- confirmado: confirma la acción.
- cancelado: cancela la acción.
- estadoCambio: indica el cambio de estado.

## Métodos

- pulsar(): gestiona los clics.
- confirmar(): confirma la acción.
- cancelar(): cancela la acción.

## Ejemplo

```html
<app-boton-confirmacion texto="Borrar" color="danger">
</app-boton-confirmacion>
```

## Teclado

- Tab: seleccionar el botón.
- Enter o Espacio: pulsar el botón.
- Escape: cancelar la acción.