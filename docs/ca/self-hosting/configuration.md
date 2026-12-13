# Referència de configuració

Vaultisse es configura amb variables d'entorn, definides al fitxer `.env` al costat de `docker-compose.yml`. Després de canviar `.env`, apliqueu-ho amb:

```bash
docker compose up -d
```

Els paràmetres que ometeu fan servir el valor per defecte que s'indica a sota.

## L'essencial {#the-essentials}

| Variable | Per defecte | Què fa |
|---|---|---|
| `JWT_SECRET` | cap, **obligatori** | Secret que signa les sessions. Feu servir un valor llarg i aleatori: `openssl rand -hex 32`. Canviar-lo tanca la sessió de tothom. |
| `DB_PASSWORD` | cap, **obligatori** | Contrasenya de la base de dades. |
| `FRONT_END_URL` | `http://localhost:3000` | L'adreça que la gent escriu al navegador, amb `https://` i sense barra final. Controla quins orígens accepta el servidor, així que ha de coincidir exactament. |
| `ALLOW_DEV_AUTH` | `false` | Se salta l'inici de sessió amb una sessió falsa. **Mai `true`** en un servidor real. |
| `APP_TAG` | `latest` | Quina versió de Vaultisse s'executa. Fixeu-la, per exemple `1.3.5`. |

## Xarxa i ports {#network-and-ports}

| Variable | Per defecte | Què fa |
|---|---|---|
| `API_PORT` | `3000` | Port en què escolta l'aplicació, i port publicat al host. |
| `TRUST_PROXY` | `false` | Poseu `true` **només** quan hi hagi un servidor intermediari invers o un túnel davant de l'aplicació. Fa que la limitació d'intents faci servir l'adreça real de cada visitant. Activat i sense intermediari, els visitants poden falsejar la seva adreça. |
| `ALLOW_HTTP` | `false` | Poseu `true` **només** quan s'accedeixi a l'aplicació per `http://` pla en alguna cosa diferent de `localhost`, com `http://192.168.1.50:3000`. Sense això els navegadors reescriuen tots els enllaços a `https://`. Deixeu-lo en `false` sempre que hi hagi HTTPS davant. |
| `CSP_EXTRA_IMG_SRC` | buit | Llocs web addicionals autoritzats a servir cobertes de llibres, separats per comes, per exemple `https://covers.example.com`. |
| `CLOUDFLARE_TUNNEL_TOKEN` | buit | Només es fa servir amb el perfil `cloudflare`, consulteu [Servidor intermediari invers i HTTPS](./reverse-proxy#cloudflare-tunnel). |

## Base de dades {#database}

| Variable | Per defecte | Què fa |
|---|---|---|
| `DB_NAME` | `vaultisse` | Nom de la base de dades. |
| `DB_USER` | `postgres` | Usuari de la base de dades. |
| `DB_PASSWORD` | cap | Contrasenya de la base de dades. |

Amb el fitxer compose inclòs, l'aplicació sempre arriba a la base de dades com a `db` pel port 5432 dins de la xarxa de Compose, digui el que digui `DB_HOST` i `DB_PORT`. Aquests dos només importen si executeu l'aplicació fora de Docker.

## Comptes i sessions {#accounts-and-sessions}

| Variable | Per defecte | Què fa |
|---|---|---|
| `REGISTRATION_ENABLED` | `true` | `false` desactiva la pàgina de registre i l'enllaç d'alta. Ningú pot crear un compte amb contrasenya. |
| `REGISTRATION_REQUIRES_APPROVAL` | `false` | `true` permet registrar-se, però manté el compte desactivat fins que l'habiliteu a la base de dades, consulteu [Instal·lació](./installation#decide-who-else-can-register). |
| `SESSION_TIME` | `3600000` | Quant dura una sessió sense activitat, en mil·lisegons (una hora). L'activitat la renova. |
| `MAX_SESSION_AGE_DAYS` | `30` | El màxim que pot durar una sessió, fins i tot amb activitat constant. Passat aquest temps cal tornar a iniciar sessió. |
| `DEMO_MODE` | `false` | Deixa la instància en només lectura per a demostracions públiques: només funcionen l'inici de sessió i la consulta, i l'SSO es desactiva. |

Amb el [portal d'administració](./admin-portal), que és opcional, molts d'aquests paràmetres també s'editen al navegador, i el que hi deseu té prioritat sobre `.env`.

## Correu {#email}

El correu és opcional. Amb `SMTP_HOST` i `SMTP_FROM` buits, Vaultisse no envia res.

| Variable | Per defecte | Què fa |
|---|---|---|
| `SMTP_HOST` | buit | El servidor de correu. |
| `SMTP_PORT` | `587` | El port. |
| `SMTP_SECURE` | `true` al port 465, si no `false` | TLS des de l'inici de la connexió. |
| `SMTP_REQUIRE_TLS` | `true` si hi ha `SMTP_USER` | No enviar si la connexió no es pot xifrar. |
| `SMTP_USER` / `SMTP_PASSWORD` | buit | Credencials del compte de correu. |
| `SMTP_FROM` | buit | Remitent, per exemple `Biblioteca <library@example.com>`. |

Els enllaços dels correus apunten a `FRONT_END_URL`. Una configuració a mitges impedeix que el servidor arrenqui.

Amb el correu activat:

- **Els comptes nous han de verificar l'adreça** abans de poder entrar. L'enllaç dura 24 hores i la pàgina d'inici de sessió permet reenviar-lo. Els comptes que ja existien i els d'SSO compten com a verificats.
- Amb `REGISTRATION_REQUIRES_APPROVAL=true` el compte necessita totes dues coses.
- **El canvi de correu** s'aplica quan la nova adreça el confirma.
- **S'envien avisos** en canviar la contrasenya, desactivar la verificació en dos passos, demanar un canvi de correu, quan algú demana unir-se a una biblioteca i quan s'aprova o es rebutja. Els correus són en anglès.
- Un registre mai verificat i amb l'enllaç caducat s'elimina si algú es registra amb el mateix usuari o correu.

![Després de registrar-se: revisa el correu](/screenshots/register-verify-email.png)

![Inici de sessió abans de verificar, amb l'opció de reenviar l'enllaç](/screenshots/login-unverified.png)

![La pàgina que obre l'enllaç del correu](/screenshots/verify-email.png)

## Comptes inactius {#inactive-accounts}

> **Atenció:** això elimina comptes de manera permanent, inclosa qualsevol biblioteca que només pertanyi a aquell compte. Fes abans una còpia de seguretat.

| Variable | Per defecte | Què fa |
|---|---|---|
| `ACCOUNT_INACTIVITY_DAYS` | buit (no esborrar mai) | Elimina els comptes sense ús durant aquests dies. |
| `ACCOUNT_DELETION_NOTICE_DAYS` | buit (sense avís) | Envia un avís amb aquesta antelació. Necessita correu i ha de ser menor que el valor anterior. |

Iniciar sessió, fer servir una sessió oberta o el catàleg OPDS compta com a activitat. Amb avís, no s'esborra res fins que passa aquest termini des d'un avís acceptat pel servidor de correu. Sense avís, els comptes que ja superen el límit s'esborren a la primera revisió, un minut després d'arrencar, i després cada dia.

No s'esborren mai: comptes desactivats o sense verificar, membres amb llibres en préstec ni l'únic administrador d'una biblioteca compartida. No s'esborra res en mode demo ni amb `ALLOW_DEV_AUTH`.

## Inici de sessió únic {#single-sign-on}

Tot això s'explica pas a pas a [Inici de sessió únic](./single-sign-on).

| Variable | Per defecte | Què fa |
|---|---|---|
| `OIDC_ISSUER` | buit | Adreça del vostre proveïdor d'identitat. |
| `OIDC_CLIENT_ID` | buit | ID de client del proveïdor. |
| `OIDC_CLIENT_SECRET` | buit | Secret de client del proveïdor. |
| `OIDC_REDIRECT_URI` | buit | Ha de ser exactament `https://la-vostra-adreca/auth/oidc/callback`. |
| `OIDC_SCOPES` | `openid profile email` | Què demanar al proveïdor. |
| `OIDC_BUTTON_LABEL` | `Sign in with SSO` | Text del botó de la pàgina d'inici de sessió. |
| `OIDC_GROUPS_CLAIM` | `groups` | Nom del camp que conté els grups d'una persona. Quin grup obre quina biblioteca es defineix a cada biblioteca, no aquí. |
| `OIDC_PERSONAL_VAULT` | `true` | Dona a una persona nova amb SSO una biblioteca pròpia en el primer inici de sessió. Poseu `false` perquè vegi només les biblioteques que li donen els seus grups. |
| `SSO_ONLY` | `false` | Desactiva l'inici de sessió amb contrasenya i el registre, perquè l'SSO sigui l'única via. S'ignora si l'SSO no està activat. |

L'SSO només és actiu quan els quatre primers estan definits.

## Pujades i límits {#uploads-and-limits}

| Variable | Per defecte | Què fa |
|---|---|---|
| `MAX_EBOOK_FILE_SIZE_MB` | `10` | L'ebook més gran (`.epub`, `.pdf`, `.mobi`, `.azw3`) que es pot pujar a un llibre. Augmenteu-lo per a PDF escanejats. |
| `MAX_IMPORT_FILE_SIZE_MB` | `10` | El CSV més gran que accepta [Importar llibres](../importing-books). |
| `MAX_JSON_BODY_PARSE` | `100kb` | El cos de petició més gran que llegeix l'API. Valen valors com `500kb` o `1mb`. |
| `MAX_URLENCODED_BODY_PARSE` | `100kb` | El mateix, per a peticions tipus formulari. |

Si poseu un servidor intermediari invers davant, pot tenir el seu propi límit de pujada. Nginx, per exemple, s'atura a `1m` tret que augmenteu `client_max_body_size`.

## Consulta d'informació de llibres {#book-information-lookups}

| Variable | Per defecte | Què fa |
|---|---|---|
| `GOOGLE_BOOKS_API_KEY` | buit | Opcional. Us dona més consultes diàries a Google Books. Open Library es prova primer i no necessita clau. |
| `LIBRARYTHING_API_KEY` | buit | Opcional. Un tercer lloc on buscar una coberta quan els dos primers no en tenen. Gratuït amb un compte de LibraryThing. |

## Registres {#logging}

| Variable | Per defecte | Què fa |
|---|---|---|
| `LOGGER_PATH` | `/app/logs` | On s'escriu el registre dins del contenidor. El volum `app-logs` el conserva. Deixeu-ho. |
| `DEBUG_LOGGING` | `false` | Registre detallat, amb consultes a la base de dades i noms de persones i registres. Feu-lo servir breument en resoldre problemes i després desactiveu-lo. |
| `LOG_FORMAT` | `json` | Un objecte JSON per línia. `text` recupera les línies de text d'abans. |
| `LOG_ACCESS` | `false` | Registrar també les peticions correctes, no només els errors. |
| `LOG_MAX_SIZE_MB` | `50` | Començar un fitxer nou en arribar a aquesta mida. `0` no ho fa mai. |
| `LOG_MAX_FILES` | `5` | Quants fitxers antics es conserven. |
| `LOG_FAILED_USERNAMES` | `true` | Anotar el nom d'usuari escrit en un inici de sessió fallit. `false` l'omet. |

El registre anota els inicis de sessió i els esdeveniments de seguretat, de manera que conté adreces IP i noms d'usuari: tracteu-lo com a dades personals. Per enviar-lo a un sistema de monitoratge de seguretat com Wazuh hi ha regles a punt, vegeu [Registres i integració amb SIEM](https://github.com/AlbertAmat/vaultisse/blob/main/docs/LOGGING.md) (en anglès).

## Un fitxer de partida raonable {#a-sensible-starting-file}

```ini
APP_TAG=1.3.5
FRONT_END_URL=https://books.example.com
JWT_SECRET=<sortida de: openssl rand -hex 32>
DB_PASSWORD=<una contrasenya llarga i aleatòria>
ALLOW_DEV_AUTH=false
TRUST_PROXY=true
REGISTRATION_ENABLED=false
```

És per a un servidor públic darrere d'un servidor intermediari invers, on ja heu creat els comptes que necessiteu.
