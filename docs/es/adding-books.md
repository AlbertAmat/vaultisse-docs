# Añadir libros

![El diálogo para añadir un libro por ISBN](/screenshots/add-book-dialog.png)

Hay dos formas de añadir un nuevo título a tu catálogo, ambas disponibles desde el botón **Añadir libro** en la página de [Biblioteca](./searching-the-library).

## Añadir por ISBN (recomendado)

Esta es la forma más rápida de catalogar un libro: Vaultisse busca la información del libro por ti.

1. Haz clic en la flecha junto a **Añadir libro** y elige **Añadir libro manualmente** — o haz clic directamente en **Añadir libro** para abrir el diálogo de ISBN.
2. Introduce el ISBN **escribiéndolo** en el campo, o haz clic en el icono de código de barras para **escanearlo con tu cámara**.
3. Pulsa Intro para añadirlo a la lista — puedes poner en cola **varios ISBN a la vez** antes de enviarlos, lo cual resulta muy útil al añadir una pila de novedades.
4. Opcionalmente, elige una **ubicación** — si la seleccionas, se crea automáticamente un ejemplar físico (stock) en esa ubicación en cuanto se encuentra el libro.
5. Haz clic en **Añadir**. Vaultisse obtiene automáticamente los datos del libro (título, portada, descripción, autores...).

Mientras se procesa cada ISBN verás su estado junto a él en la lista:

- Un indicador de carga mientras se está buscando.
- Una marca verde en cuanto se ha añadido correctamente.
- Un icono de advertencia si no se ha encontrado ningún libro para ese ISBN.
- Un icono de error si algo ha salido mal.

> **Consejo:** Vaultisse busca el ISBN automáticamente usando bases de datos de libros en línea, probando fuentes adicionales por orden si la primera no tiene el libro o su portada. Si aun así no se encuentra un código, siempre puedes añadir ese título [manualmente](#add-manually) — o [buscar su portada más adelante](./book-details#finding-a-cover-online), una vez el libro ya exista.

## Añadir manualmente {#add-manually}

Usa esta opción cuando un libro no tenga ISBN, o la búsqueda automática no lo haya encontrado.

![El diálogo Añadir libro manualmente](/screenshots/add-book-manually.png)

1. Elige **Añadir libro manualmente** en el menú de **Añadir libro**.
2. Opcionalmente, arrastra y suelta una **imagen de portada**.
3. Rellena el **nombre** (obligatorio), una **descripción** y el **ISBN** si lo tienes.
4. Opcionalmente, elige una **ubicación** — viene preseleccionada con tu [ubicación por defecto](./locations#default-location) si has definido una; vacíala para añadir el libro sin ningún ejemplar.
5. Haz clic en **Añadir**. Se te llevará directamente a la [página de detalle](./book-details) del nuevo libro para completar el resto — categoría, idioma, formato, autores y ejemplares físicos.

Si la biblioteca ya tiene un libro con ese ISBN, Vaultisse te avisa y no lo añade.

En cualquiera de los dos casos, una vez creado el libro llegarás a su página de detalle, lista para añadir stock e imprimir etiquetas.
