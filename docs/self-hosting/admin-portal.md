# Admin portal

![The overview page of the admin portal](/screenshots/admin-overview.png)

The admin portal is an optional web console for whoever **runs** a Vaultisse server. Use it to manage accounts and settings without editing `.env`, or to look after many accounts without being able to read their libraries. It arrived in [v1.3.9](../releases#v1-3-9).

It is **off by default**. While it is off, no extra port is opened and the server is configured by `.env` alone.

::: warning Don't put it on the internet
It can be exposed, but we recommend you don't. Open it on the server itself, over a VPN or through an SSH tunnel:

```bash
ssh -L 3001:127.0.0.1:3001 your-server
```

Then go to `http://localhost:3001`.
:::

## Turn it on

1. If you installed before v1.3.9, download the new `docker-compose.yml`, which publishes the admin port (on `127.0.0.1` only). Keep any changes you made to yours.
2. Add to `.env`:

   ```bash
   ADMIN_ENABLED=true
   ADMIN_URL=http://localhost:3001        # the address you will open it at
   SETTINGS_ENCRYPTION_KEY=               # openssl rand -hex 32
   ```

3. Apply it with `docker compose up -d`.
4. Run `docker compose logs app`. The first time, it prints the first admin's email (`admin@vaultisse.local`) and a generated password. It is shown **once**.
5. Sign in, set up two-factor authentication (mandatory, save the backup codes) and choose your own password.

A setup guide then walks you through email, registration, API keys and alerts. Every step can be skipped.

## What you can do

![Searching and filtering accounts](/screenshots/admin-accounts.png)

| Area | What it is for |
|---|---|
| Settings | Email, registration and approval, single sign-on, API keys, upload limits, inactive accounts. Changes apply without a restart. |
| Accounts and vaults | Approve, disable, sign out, reset two-factor, suspend, or delete after a grace period that can be cancelled. |
| Plans and quotas | Limits on books, members and storage per vault. There is no billing. |
| Communication | Banners in the app, a read-only maintenance mode and emails to users. |
| Security and logs | Failed sign-ins, blocked addresses, live sessions, sign-in map, emails sent and an audit trail. |
| Compliance | Data requests, data retention and records that help prepare an ISO/IEC 27001 or GDPR review. It certifies nothing. |
| System | Version and updates, database health and background jobs. |

The console is in English. It shows who has an account, which vaults exist and how big they are. It **never** shows a library's books, borrowers or loans, and there is no "sign in as this user". An admin can download a person's own account data to answer a data request.

## Settings and `.env`

![Settings edited in the admin portal](/screenshots/admin-settings.png)

For each setting, what you save in the portal wins over the environment variable, which wins over the default. **Use env** removes one override. Turning the portal off makes `.env` apply again; what you saved is kept for next time.

The database connection, ports, `JWT_SECRET` and the `ADMIN_*` variables can only be set in `.env`. Keep `SETTINGS_ENCRYPTION_KEY` stable: with another key, the saved passwords and keys must be typed in again.

## Admin variables

| Variable | Default | What it does |
|---|---|---|
| `ADMIN_ENABLED` | `false` | Runs the portal. |
| `ADMIN_PORT` | `3001` | Its port. |
| `ADMIN_URL` | empty | The address you open it at. Requests from other origins are refused. |
| `ADMIN_ALLOWED_IPS` | empty | The only client addresses allowed to reach it, comma separated. |
| `SETTINGS_ENCRYPTION_KEY` | derived from `JWT_SECRET` | Encrypts the secrets saved in the portal. |

## Locked out

Reset an admin's password and two-factor from the server:

```bash
docker compose exec -it app node index.js admin:reset --email you@example.com
```

Admin passwords expire every 60 days by default. Change that in **Settings > Admin portal**.

The full reference, including how to secure it, is in the [admin portal documentation on GitHub](https://github.com/AlbertAmat/vaultisse/blob/main/docs/ADMIN.md).
