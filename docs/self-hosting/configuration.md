# Configuration reference

Vaultisse is configured with environment variables, set in the `.env` file next to `docker-compose.yml`. After you change `.env`, apply it with:

```bash
docker compose up -d
```

Settings you leave out use the default shown below.

## The essentials

| Variable | Default | What it does |
|---|---|---|
| `JWT_SECRET` | none, **required** | Secret that signs login sessions. Use a long random value: `openssl rand -hex 32`. Changing it signs everyone out. |
| `DB_PASSWORD` | none, **required** | Password for the database. |
| `FRONT_END_URL` | `http://localhost:3000` | The address people type in the browser, including `https://` and no trailing slash. It controls which origins the server accepts, so it must match exactly. |
| `ALLOW_DEV_AUTH` | `false` | Skips login with a fake session. **Never `true`** on a real server. |
| `APP_TAG` | `latest` | Which Vaultisse version to run. Pin it, for example `1.3.5`. |

## Network and ports

| Variable | Default | What it does |
|---|---|---|
| `API_PORT` | `3000` | Port the app listens on, and the port published on the host. |
| `TRUST_PROXY` | `false` | Set `true` **only** when a reverse proxy or tunnel is in front of the app. It makes rate limiting use each visitor's real address. With it on and no proxy, visitors can fake their address. |
| `ALLOW_HTTP` | `false` | Set `true` **only** when the app is reached over plain `http://` on something other than `localhost`, such as `http://192.168.1.50:3000`. Without it browsers rewrite every link to `https://`. Leave `false` whenever HTTPS is in front. |
| `CSP_EXTRA_IMG_SRC` | empty | Extra websites allowed to serve book covers, comma separated, for example `https://covers.example.com`. |
| `CLOUDFLARE_TUNNEL_TOKEN` | empty | Only used with the `cloudflare` profile, see [Reverse proxy & HTTPS](./reverse-proxy#cloudflare-tunnel). |

## Database

| Variable | Default | What it does |
|---|---|---|
| `DB_NAME` | `vaultisse` | Name of the database. |
| `DB_USER` | `postgres` | Database user. |
| `DB_PASSWORD` | none | Database password. |

With the supplied compose file the app always reaches the database as `db` on port 5432 inside the Compose network, whatever `DB_HOST` and `DB_PORT` say. Those two only matter if you run the app outside Docker.

## Accounts and sessions

| Variable | Default | What it does |
|---|---|---|
| `REGISTRATION_ENABLED` | `true` | `false` turns off the registration page and the sign-up link. Nobody can create an account by password. |
| `REGISTRATION_REQUIRES_APPROVAL` | `false` | `true` lets people register but keeps the account disabled until you enable it in the database, see [Installation](./installation#_5-decide-who-else-can-register). |
| `SESSION_TIME` | `3600000` | How long a login lasts without activity, in milliseconds (one hour). Activity renews it. |
| `MAX_SESSION_AGE_DAYS` | `30` | The longest a login can last, even with constant activity. After this people must sign in again. |
| `DEMO_MODE` | `false` | Makes the instance read-only for public demos: only sign-in and browsing work, and SSO is switched off. |

With the optional [admin portal](./admin-portal), many of these settings can also be edited in the browser, and what you save there takes priority over `.env`.

## Email {#email}

Email is optional. With `SMTP_HOST` and `SMTP_FROM` empty, Vaultisse sends nothing.

| Variable | Default | What it does |
|---|---|---|
| `SMTP_HOST` | empty | Your mail server. |
| `SMTP_PORT` | `587` | Its port. |
| `SMTP_SECURE` | `true` on port 465, otherwise `false` | TLS from the start of the connection. |
| `SMTP_REQUIRE_TLS` | `true` when `SMTP_USER` is set | Refuse to send unless the connection can be encrypted. |
| `SMTP_USER` / `SMTP_PASSWORD` | empty | Mail account credentials. |
| `SMTP_FROM` | empty | Sender, for example `Library <library@example.com>`. |

Links in emails point at `FRONT_END_URL`. A half-filled setup stops the server at startup.

With email on:

- **New accounts must verify their address** before they can sign in. The link lasts 24 hours and the sign-in page can resend it. Accounts that already existed, and SSO accounts, count as verified.
- With `REGISTRATION_REQUIRES_APPROVAL=true` an account needs both.
- **Changing your email** takes effect after the new address confirms it.
- **Notifications** are sent when a password changes, two-factor sign-in is turned off, an email change is requested, someone asks to join a library, and when that request is approved or rejected. Emails are in English.
- A registration that was never verified and whose link expired is deleted if someone registers with the same username or email.

![After registering: check your email](/screenshots/register-verify-email.png)

![Signing in before verifying, with the option to resend the link](/screenshots/login-unverified.png)

![The page the emailed link opens](/screenshots/verify-email.png)

## Inactive accounts {#inactive-accounts}

> **Warning:** this permanently deletes accounts, including any library only that account belongs to. Back up first.

| Variable | Default | What it does |
|---|---|---|
| `ACCOUNT_INACTIVITY_DAYS` | empty (never delete) | Delete accounts unused for this many days. |
| `ACCOUNT_DELETION_NOTICE_DAYS` | empty (no warning) | Email a warning this many days ahead. Needs email, and must be smaller than the value above. |

Signing in, using an open session or using the OPDS feed counts as activity. With a notice period, nothing is deleted until that long after a warning the mail server accepted. Without one, accounts already past the limit are deleted at the first check, a minute after startup, then daily.

Never deleted: disabled or unverified accounts, members with books on loan, and the only admin of a shared library. Nothing is deleted in demo mode or with `ALLOW_DEV_AUTH`.

## Single sign-on

All of these are explained, step by step, on [Single sign-on](./single-sign-on).

| Variable | Default | What it does |
|---|---|---|
| `OIDC_ISSUER` | empty | Address of your identity provider. |
| `OIDC_CLIENT_ID` | empty | Client ID from the provider. |
| `OIDC_CLIENT_SECRET` | empty | Client secret from the provider. |
| `OIDC_REDIRECT_URI` | empty | Must be exactly `https://your-address/auth/oidc/callback`. |
| `OIDC_SCOPES` | `openid profile email` | What to ask the provider for. |
| `OIDC_BUTTON_LABEL` | `Sign in with SSO` | Text of the button on the sign-in page. |
| `OIDC_GROUPS_CLAIM` | `groups` | Name of the field that holds a person's groups. Which group opens which vault is set in each vault, not here. |
| `OIDC_PERSONAL_VAULT` | `true` | Give a new SSO user a library of their own on first sign-in. Set to `false` so they see only the vaults their groups give them. |
| `SSO_ONLY` | `false` | Turn off password sign-in and registration, so SSO is the only way in. Ignored unless SSO is on. |

SSO is on only when the first four are all set.

## Uploads and limits

| Variable | Default | What it does |
|---|---|---|
| `MAX_EBOOK_FILE_SIZE_MB` | `10` | Largest ebook file (`.epub`, `.pdf`, `.mobi`, `.azw3`) a person can upload to a book. Raise it for scanned PDFs. |
| `MAX_IMPORT_FILE_SIZE_MB` | `10` | Largest CSV accepted by [Importing books](../importing-books). |
| `MAX_JSON_BODY_PARSE` | `100kb` | Largest request body the API reads. Values such as `500kb` or `1mb` work. |
| `MAX_URLENCODED_BODY_PARSE` | `100kb` | Same, for form-style requests. |

If you put a reverse proxy in front, it may have its own upload limit too. Nginx, for example, stops at `1m` unless you raise `client_max_body_size`.

## Book information lookups

| Variable | Default | What it does |
|---|---|---|
| `GOOGLE_BOOKS_API_KEY` | empty | Optional. Gives you more lookups per day from Google Books. Open Library is tried first and needs no key. |
| `LIBRARYTHING_API_KEY` | empty | Optional. A third place to look for a cover when the first two have none. Free with a LibraryThing account. |

## Logging

| Variable | Default | What it does |
|---|---|---|
| `LOGGER_PATH` | `/app/logs` | Where the log is written inside the container. The `app-logs` volume keeps it. Leave it. |
| `DEBUG_LOGGING` | `false` | Detailed logging, including database queries and names of people and records. Use it briefly while troubleshooting, then turn it off. |
| `LOG_FORMAT` | `json` | One JSON object per line. `text` brings back the older plain lines. |
| `LOG_ACCESS` | `false` | Also log successful requests, not only errors. |
| `LOG_MAX_SIZE_MB` | `50` | Start a new log file at this size. `0` never does. |
| `LOG_MAX_FILES` | `5` | How many old log files to keep. |
| `LOG_FAILED_USERNAMES` | `true` | Write the username typed into a failed sign-in. `false` leaves it out. |

The log records sign-ins and security events, so it holds IP addresses and usernames: treat it as personal data. To send it to a security monitoring system such as Wazuh, ready-made rules are included, see [Logging and SIEM integration](https://github.com/AlbertAmat/vaultisse/blob/main/docs/LOGGING.md).

## A sensible starting file

```ini
APP_TAG=1.3.5
FRONT_END_URL=https://books.example.com
JWT_SECRET=<output of: openssl rand -hex 32>
DB_PASSWORD=<a long random password>
ALLOW_DEV_AUTH=false
TRUST_PROXY=true
REGISTRATION_ENABLED=false
```

This is for a public server behind a reverse proxy where you have already created the accounts you need.
