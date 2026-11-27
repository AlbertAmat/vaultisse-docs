# Clientes y grupos

![La página de Clientes](/screenshots/customers.png)

> **Consejo:** Los clientes son solo nombres que tú mantienes. Si la persona ya pertenece a tu biblioteca como [miembro](./sharing-and-roles#prestar-un-libro-a-un-miembro-de-la-biblioteca), no hace falta añadirla aquí — aparece sola en la lista de prestatarios. Las cuentas Borrower y Solo lectura no ven esta página.

La página de **Clientes** gestiona a las personas que pueden pedir libros prestados y te permite organizarlas en grupos (por ejemplo, por clase, curso o departamento). Esta página — junto con [Préstamos](./lending-and-returns) — solo aparece una vez que activas **Préstamos** en [Configuración](./settings#funciones).

## Pestaña Clientes

Cada cliente aparece como su propia tarjeta, con su **nombre**, el **grupo** al que pertenece (o "Sin grupo") y cuántos **libros** tiene actualmente en préstamo.

- Haz clic en **Añadir** para crear un nuevo cliente.
- Usa el icono ✏️ para editar un cliente, o 🗑️ para eliminarlo (con confirmación).
- Haz clic en la flecha de expandir de la fila para mostrar los **libros prestados** de ese cliente debajo.

![El diálogo Añadir cliente](/screenshots/customer-dialog.png)

> **Nota:** Si tu cuenta está registrada como institución pública, el diálogo de añadir/editar cliente te advierte que no introduzcas datos personales sensibles — usa un código de estudiante o un identificador que solo tú puedas reconocer, en lugar de un nombre completo.

## Pestaña Grupos

Cambia a la pestaña **Grupos** para gestionar los grupos de clientes. Todo cliente sin grupo aparece bajo un contenedor integrado llamado **Sin grupo**, para que nadie quede oculto nunca.

![La pestaña Grupos, con cada grupo y su número de clientes](/screenshots/customer-groups.png)

Para cada grupo puedes ver su **nombre**, **descripción** y **número total de clientes**, y:

- Haz clic en **Añadir** para crear un nuevo grupo.
- Expande un grupo para ver y gestionar sus **miembros**.
- ✏️ edita o 🗑️ elimina un grupo (eliminarlo no elimina a sus clientes — simplemente quedan sin asignar).

![El diálogo Añadir grupo](/screenshots/customer-group-dialog.png)

### Mover clientes entre grupos

Dentro de un grupo expandido, puedes mover clientes de dos formas:

- **Arrastra y suelta** la fila de un cliente sobre otro grupo para moverlo allí al instante.
- **Selecciona varios clientes** con las casillas de verificación, elige un grupo de destino en el desplegable **Mover a grupo** y haz clic en **Mover** para reubicarlos todos a la vez.

También puedes quitar a un solo cliente de un grupo con el icono ✕ junto a su nombre, lo que lo devuelve a **Sin grupo**.

## Carnés de biblioteca {#carnes}

Cada cliente puede tener un carné con su foto, nombre, grupo, fecha de alta, hasta dos líneas propias y un código de barras que lo identifica.

### Configurar el carné

Haz clic en **Configurar carné**. Rellena los dos campos opcionales, cada uno con etiqueta y valor (por ejemplo *Escuela:* y su nombre, o *Curso:* y *2026*), y elige una imagen de fondo (PNG o JPG, hasta 4 MB). La vista previa de la derecha se actualiza al escribir. Se aplica a todos los carnés de la biblioteca.

![Configuración del carné: campos a la izquierda y vista previa a la derecha](/screenshots/card-setup.png)

### El carné de un cliente

Haz clic en el icono de carné de la fila para añadir su **fotografía**, cambiar la fecha **Socio desde** y **Descargar carné (PDF)** en tamaño tarjeta, listo para imprimir.

![El carné de un cliente](/screenshots/customer-card.png)

> **Consejo:** Imprime un carné y pruébalo con tu lector o cámara antes de imprimir toda una clase.

> **Nota:** Las bibliotecas de instituciones públicas no pueden guardar fotos de clientes, y sus carnés no tienen espacio para foto.

A los clientes que ya existían se les pone la fecha de su primer préstamo registrado.

### Escanear un carné

Haz clic en **Escanear carné** y escanéalo (con un lector o la cámara) o escribe su código. Verás lo que tiene **prestado actualmente** y su **historial de préstamos**. Escanea la etiqueta de un libro para prestárselo al momento, o usa **Devolver** junto a un préstamo. Así solo se pueden prestar ejemplares disponibles.

![Un carné escaneado, con los libros prestados](/screenshots/scan-card.png)

![El historial de préstamos del mismo cliente](/screenshots/scan-card-history.png)

## Prestar libros a un cliente

Para ver o gestionar lo que un cliente tiene actualmente en préstamo, expande su fila en la pestaña **Clientes**. Para asignar o devolver ejemplares, consulta [Préstamos y devoluciones](./lending-and-returns).
