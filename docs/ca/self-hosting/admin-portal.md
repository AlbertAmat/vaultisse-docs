# Portal d'administració

![La pàgina de resum del portal d'administració](/screenshots/admin-overview.png)

El portal d'administració és una consola web opcional per a qui **gestiona** un servidor Vaultisse. Serveix per administrar comptes i paràmetres sense editar `.env`, o per tenir cura de molts comptes sense poder llegir-ne les biblioteques. Va arribar a la [v1.3.9](../../releases#v1-3-9).

Està **desactivat per defecte**. Mentre ho està, no s'obre cap port addicional i el servidor es configura només amb `.env`.

::: warning No el publiqueu a internet
Es pot exposar, però recomanem no fer-ho. Obriu-lo al mateix servidor, per una VPN o per un túnel SSH:

```bash
ssh -L 3001:127.0.0.1:3001 el-vostre-servidor
```

Després aneu a `http://localhost:3001`.
:::

## Activar-lo

1. Si vau instal·lar abans de la v1.3.9, baixeu el nou `docker-compose.yml`, que publica el port d'administració (només a `127.0.0.1`). Conserveu els canvis que hàgiu fet al vostre.
2. Afegiu a `.env`:

   ```bash
   ADMIN_ENABLED=true
   ADMIN_URL=http://localhost:3001        # l'adreça des d'on l'obrireu
   SETTINGS_ENCRYPTION_KEY=               # openssl rand -hex 32
   ```

3. Apliqueu-ho amb `docker compose up -d`.
4. Executeu `docker compose logs app`. La primera vegada mostra el correu del primer administrador (`admin@vaultisse.local`) i una contrasenya generada. Només surt **una vegada**.
5. Inicieu sessió, configureu la verificació en dos passos (obligatòria, deseu els codis de reserva) i trieu la vostra contrasenya.

Després, una guia us porta pel correu, el registre, les claus d'API i les alertes. Tots els passos es poden saltar.

## Què podeu fer

![Cerca i filtre de comptes](/screenshots/admin-accounts.png)

La consola és en anglès.

| Àrea | Per a què serveix |
|---|---|
| Paràmetres | Correu, registre i aprovació, inici de sessió únic, claus d'API, límits de pujada, comptes inactius. Els canvis s'apliquen sense reiniciar. |
| Comptes i biblioteques | Aprovar, desactivar, tancar sessions, restablir la verificació en dos passos, suspendre o esborrar després d'un termini de gràcia que es pot cancel·lar. |
| Plans i quotes | Límits de llibres, membres i emmagatzematge per biblioteca. No hi ha facturació. |
| Comunicació | Avisos a l'aplicació, mode de manteniment només de lectura i correus als usuaris. |
| Seguretat i registres | Accessos fallits, adreces blocades, sessions obertes, mapa d'accessos, correus enviats i registre d'auditoria. |
| Compliment | Sol·licituds de dades, conservació de dades i registres per preparar una revisió ISO/IEC 27001 o RGPD. No certifica res. |
| Sistema | Versió i actualitzacions, estat de la base de dades i tasques en segon pla. |

Mostra qui té compte, quines biblioteques hi ha i quant ocupen. **Mai** no mostra els llibres, lectors o préstecs d'una biblioteca, i no es pot «entrar com» un usuari. Un administrador sí que pot baixar les dades del compte d'una persona per respondre una sol·licitud de dades.

## Paràmetres i `.env`

![Paràmetres editats al portal d'administració](/screenshots/admin-settings.png)

En cada paràmetre, el que s'ha desat al portal té prioritat sobre la variable d'entorn, i aquesta sobre el valor per defecte. **Use env** treu una anul·lació. En desactivar el portal torna a manar `.env`; el que s'ha desat es conserva per a la propera vegada.

La connexió a la base de dades, els ports, `JWT_SECRET` i les variables `ADMIN_*` només es defineixen a `.env`. No canvieu `SETTINGS_ENCRYPTION_KEY`: amb una altra clau caldria tornar a escriure les contrasenyes i claus desades.

## Variables d'administració

| Variable | Per defecte | Què fa |
|---|---|---|
| `ADMIN_ENABLED` | `false` | Activa el portal. |
| `ADMIN_PORT` | `3001` | El seu port. |
| `ADMIN_URL` | buit | L'adreça des d'on l'obriu. Es rebutgen les peticions d'altres orígens. |
| `ADMIN_ALLOWED_IPS` | buit | Les úniques adreces de client que hi poden accedir, separades per comes. |
| `SETTINGS_ENCRYPTION_KEY` | derivada de `JWT_SECRET` | Xifra els secrets desats al portal. |

## Si us quedeu fora

Restabliu la contrasenya i la verificació en dos passos d'un administrador des del servidor:

```bash
docker compose exec -it app node index.js admin:reset --email vos@exemple.com
```

Les contrasenyes d'administrador caduquen cada 60 dies per defecte. Es canvia a **Settings > Admin portal**.

La referència completa, inclosa la manera de protegir-lo, és a la [documentació del portal a GitHub](https://github.com/AlbertAmat/vaultisse/blob/main/docs/ADMIN.md) (en anglès).
