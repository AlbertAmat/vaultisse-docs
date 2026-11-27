# Impresión de etiquetas

![La cola de impresión, con una etiqueta lista para imprimir](/screenshots/print-queue.png)

Cada ejemplar físico de un libro tiene un **código de stock** único en forma de código de barras, que imprimes en una etiqueta y pegas en el propio libro. Escanear esa etiqueta es cómo la aplicación reconoce más tarde un ejemplar concreto — al devolverlo, moverlo o buscarlo.

## La cola de impresión

El icono de impresora en la parte inferior del menú izquierdo abre la **cola de impresión**. Un indicador en el icono muestra cuántas etiquetas están pendientes de imprimir en este momento.

## Añadir etiquetas a la cola

Puedes poner en cola una etiqueta para imprimir en un par de lugares:

- Desde la [tabla de Stock](./book-details) de un libro, haz clic en el icono de impresora en la fila de cualquier ejemplar para añadir solo esa etiqueta.
- Al añadir un ejemplar nuevo, elige **Añadir e imprimir** para crearlo y poner en cola su etiqueta en un solo paso.

## Etiquetas aún sin imprimir

Abre la cola de impresión y haz clic en **Añadir etiquetas sin imprimir** para poner en cola todos los ejemplares de la biblioteca cuya etiqueta nunca se ha impreso. Se añaden de 200 en 200: imprime y vuelve a hacer clic para el resto. Al pulsar **Imprimir** se guarda la fecha de cada etiqueta del PDF, llegue o no después a una impresora.

Las etiquetas se registran a partir de esta versión, así que al principio todos los ejemplares existentes cuentan como sin imprimir.

## Imprimir

![El diálogo de la cola de impresión, con una etiqueta lista para imprimir](/screenshots/print-queue-dialog.png)

Abre la cola de impresión y:

- Haz clic en **Imprimir** para descargar un PDF listo para imprimir (una etiqueta por página) con todas las etiquetas en cola — ábrelo e imprímelo desde tu propio visor de PDF.
- Haz clic en **Vaciar cola** para eliminarlas todas sin imprimir.

Cada etiqueta incluye el nombre del libro y un código de barras escaneable de su código de stock, listo para volver a escanearse más adelante con el [escáner de código de barras](./adding-books) integrado en la aplicación — por ejemplo, al devolver un libro o al añadirlo a un cliente.
