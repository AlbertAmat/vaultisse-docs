# Préstamos y devoluciones

![La página de Préstamos](/screenshots/loans.png)

Vaultisse registra los préstamos a nivel de **ejemplar** físico individual, no del título del libro — así siempre sabes exactamente qué ejemplar tiene cada cliente.

## Prestar un ejemplar

![Los ejemplares de un libro, con los botones Prestar y Devolver](/screenshots/book-stocks-lend.png)

En la página del libro, cada ejemplar **disponible** de la tabla de Stock tiene un botón **Prestar**.

1. Haz clic en **Prestar** en el ejemplar que vas a entregar.
2. Elige a la persona en **Prestado a** (escribe para buscar). Si el ejemplar aún no tiene ubicación, elige una.
3. Haz clic en **Prestar**.

![El diálogo de préstamo, con una persona elegida](/screenshots/lend-dialog.png)

Un ejemplar prestado muestra **Prestado a** seguido del nombre, y un botón **Devolver** que lo recupera con un clic. Los botones los ven quienes pueden editar el catálogo, en bibliotecas con **Préstamos** activado.

También puedes prestar desde la [fila de un cliente o escaneando su carné](./customers-and-groups#carnes), o editando el ejemplar y poniendo su estado en **Prestado** (antes *Reservado*).

Mientras un ejemplar está prestado, aparece:

- En la página del libro, en su estado.
- En la fila expandida del cliente, en su lista de libros prestados.
- En el total de **Libros prestados** del [Panel de control](./dashboard).

## Prestar desde la página de Préstamos {#prestar-desde-prestamos}

Para entregar libros sin abrirlos uno a uno, haz clic en **Prestar un libro** en la página de **Préstamos**.

1. En **Selecciona un cliente o escanea su carnet**, escribe un nombre o escanea el [carné](./customers-and-groups#carnes) del cliente.
2. En **Busca un libro o escanea su etiqueta**, busca por título, ISBN o código de stock, o escanea la etiqueta. Solo aparecen los ejemplares disponibles.
3. Añade todos los ejemplares que necesites. Cada uno entra en una lista, de la que puedes quitarlo.
4. Haz clic en **Prestar**.

Si el servidor rechaza un ejemplar, se queda en la lista para que veas cuál es. Este diálogo presta a clientes; para prestar a un miembro de la biblioteca, usa el botón **Prestar** de la página del libro.

## Prestar a un miembro de la biblioteca

Un ejemplar también se puede prestar a un **miembro de la biblioteca** — alguien de una biblioteca compartida con el rol Borrower, Normal o Admin — en lugar de a un cliente. Haz clic en **Prestar** en el ejemplar y elige a la persona en **Prestado a**: la lista muestra juntos a tus clientes y a los miembros que pueden pedir prestado. El miembro lo verá entonces en **Mis préstamos**. Consulta [Compartir una biblioteca y roles](./sharing-and-roles#prestar-un-libro-a-un-miembro-de-la-biblioteca).

## Devolver libros

Cuando un ejemplar vuelve, usa el botón **Devolver libros** — disponible en el [Panel de control](./dashboard), en la página de [Clientes](./customers-and-groups) y en la propia página de Préstamos.

![El diálogo Devolver libros, escaneando o escribiendo un código de stock](/screenshots/return-books-dialog.png)

1. Haz clic en **Devolver libros** para abrir el diálogo.
2. Para cada ejemplar que se devuelve, **escanea su etiqueta de código de barras** con la cámara o **escribe su código de stock**.
3. A medida que se reconoce cada código, su portada y título aparecen en la lista para que puedas confirmar que estás devolviendo el ejemplar correcto.
4. Puedes poner en cola **varios ejemplares** antes de enviar — útil cuando vuelven varios libros a la vez.
5. Haz clic en **Devolver** para marcarlos todos como disponibles de nuevo.

Una vez devuelto, el estado de un ejemplar vuelve a **Disponible** y queda libre para volver a prestarse.

## La vista de Préstamos

La página de **Préstamos** te ofrece una única lista de todos los ejemplares actualmente prestados — su libro, quién lo tiene, su grupo y la fecha en que se prestó.

- Filtra por **Grupo** para ver solo lo que tiene una clase/departamento, o por un rango de fechas **Desde**/**Hasta** para ver los préstamos de un periodo concreto.
- Haz clic en **Devolver** en cualquier fila para devolver ese ejemplar en concreto — sin necesidad de saber su código de stock.

Es la forma más rápida de saber "qué hay fuera ahora mismo, y con quién" sin tener que repasar cliente por cliente.

## Exportar un informe de préstamos

Haz clic en **Generar informe**, en la esquina superior derecha de la página de Préstamos, para exportar un archivo Excel (.xlsx) con el historial de préstamos — incluidos los ejemplares ya devueltos, no solo los que están prestados ahora.

![El diálogo Informe de préstamos](/screenshots/loan-report-dialog.png)

1. Elige una fecha **Desde** y **Hasta** — obligatorias, ya que el informe siempre cubre un rango de fechas.
2. Opcionalmente, restríngelo a un **Grupo** o **Cliente** concreto.
3. Haz clic en **Generar informe** para descargar el archivo.

Cada fila muestra el libro, el código de stock, el cliente, el grupo, la fecha en que se prestó y su fecha de devolución, o bien **Aún en préstamo**.
