# Portal de administración

![La página de resumen del portal de administración](/screenshots/admin-overview.png)

El portal de administración es una consola web opcional para quien **gestiona** un servidor Vaultisse. Sirve para administrar cuentas y ajustes sin editar `.env`, o para cuidar de muchas cuentas sin poder leer sus bibliotecas. Llegó en la [v1.3.9](../../releases#v1-3-9).

Está **desactivado por defecto**. Mientras lo está, no se abre ningún puerto adicional y el servidor se configura solo con `.env`.

::: warning No lo publiques en internet
Se puede exponer, pero recomendamos no hacerlo. Ábrelo en el propio servidor, por una VPN o por un túnel SSH:

```bash
ssh -L 3001:127.0.0.1:3001 tu-servidor
```

Después entra en `http://localhost:3001`.
:::

## Activarlo

1. Si instalaste antes de la v1.3.9, descarga el nuevo `docker-compose.yml`, que publica el puerto de administración (solo en `127.0.0.1`). Conserva los cambios que hayas hecho en el tuyo.
2. Añade a `.env`:

   ```bash
   ADMIN_ENABLED=true
   ADMIN_URL=http://localhost:3001        # la dirección desde la que lo abrirás
   SETTINGS_ENCRYPTION_KEY=               # openssl rand -hex 32
   ```

3. Aplícalo con `docker compose up -d`.
4. Ejecuta `docker compose logs app`. La primera vez muestra el correo del primer administrador (`admin@vaultisse.local`) y una contraseña generada. Solo aparece **una vez**.
5. Inicia sesión, configura la verificación en dos pasos (obligatoria, guarda los códigos de respaldo) y elige tu propia contraseña.

Después, una guía te lleva por el correo, el registro, las claves de API y las alertas. Todos los pasos se pueden saltar.

## Qué puedes hacer

![Búsqueda y filtrado de cuentas](/screenshots/admin-accounts.png)

La consola está en inglés.

| Área | Para qué sirve |
|---|---|
| Ajustes | Correo, registro y aprobación, inicio de sesión único, claves de API, límites de subida, cuentas inactivas. Los cambios se aplican sin reiniciar. |
| Cuentas y bibliotecas | Aprobar, desactivar, cerrar sesiones, restablecer la verificación en dos pasos, suspender o borrar tras un plazo de gracia cancelable. |
| Planes y cuotas | Límites de libros, miembros y almacenamiento por biblioteca. No hay facturación. |
| Comunicación | Avisos en la aplicación, modo de mantenimiento de solo lectura y correos a los usuarios. |
| Seguridad y registros | Accesos fallidos, direcciones bloqueadas, sesiones abiertas, mapa de accesos, correos enviados y registro de auditoría. |
| Cumplimiento | Solicitudes de datos, conservación de datos y registros para preparar una revisión ISO/IEC 27001 o RGPD. No certifica nada. |
| Sistema | Versión y actualizaciones, estado de la base de datos y tareas en segundo plano. |

Muestra quién tiene cuenta, qué bibliotecas existen y cuánto ocupan. **Nunca** muestra los libros, lectores o préstamos de una biblioteca, y no se puede «entrar como» un usuario. Un administrador sí puede descargar los datos de la cuenta de una persona para responder a una solicitud de datos.

## Ajustes y `.env`

![Ajustes editados en el portal de administración](/screenshots/admin-settings.png)

En cada ajuste, lo guardado en el portal tiene prioridad sobre la variable de entorno, y esta sobre el valor por defecto. **Use env** quita una anulación. Al desactivar el portal vuelve a mandar `.env`; lo guardado se conserva para la próxima vez.

La conexión a la base de datos, los puertos, `JWT_SECRET` y las variables `ADMIN_*` solo se definen en `.env`. No cambies `SETTINGS_ENCRYPTION_KEY`: con otra clave habría que volver a escribir las contraseñas y claves guardadas.

## Variables de administración

| Variable | Por defecto | Qué hace |
|---|---|---|
| `ADMIN_ENABLED` | `false` | Activa el portal. |
| `ADMIN_PORT` | `3001` | Su puerto. |
| `ADMIN_URL` | vacío | La dirección desde la que lo abres. Se rechazan las peticiones de otros orígenes. |
| `ADMIN_ALLOWED_IPS` | vacío | Las únicas direcciones de cliente que pueden acceder, separadas por comas. |
| `SETTINGS_ENCRYPTION_KEY` | derivada de `JWT_SECRET` | Cifra los secretos guardados en el portal. |

## Si te quedas fuera

Restablece la contraseña y la verificación en dos pasos de un administrador desde el servidor:

```bash
docker compose exec -it app node index.js admin:reset --email tu@ejemplo.com
```

Las contraseñas de administrador caducan cada 60 días por defecto. Se cambia en **Settings > Admin portal**.

La referencia completa, incluida la forma de protegerlo, está en la [documentación del portal en GitHub](https://github.com/AlbertAmat/vaultisse/blob/main/docs/ADMIN.md) (en inglés).
