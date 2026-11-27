# Portale di amministrazione

![La pagina di riepilogo del portale di amministrazione](/screenshots/admin-overview.png)

Il portale di amministrazione è una console web facoltativa per chi **gestisce** un server Vaultisse. Serve ad amministrare account e impostazioni senza modificare `.env`, o a seguire molti account senza poterne leggere le biblioteche. È arrivato con la [v1.3.9](../../releases#v1-3-9).

È **disattivato per impostazione predefinita**. Finché lo è, non viene aperta alcuna porta aggiuntiva e il server si configura solo con `.env`.

::: warning Non esporlo su internet
Si può esporre, ma consigliamo di non farlo. Aprilo sul server stesso, tramite VPN o con un tunnel SSH:

```bash
ssh -L 3001:127.0.0.1:3001 il-tuo-server
```

Poi vai su `http://localhost:3001`.
:::

## Attivarlo

1. Se hai installato prima della v1.3.9, scarica il nuovo `docker-compose.yml`, che pubblica la porta di amministrazione (solo su `127.0.0.1`). Conserva le modifiche che hai fatto al tuo.
2. Aggiungi a `.env`:

   ```bash
   ADMIN_ENABLED=true
   ADMIN_URL=http://localhost:3001        # l'indirizzo da cui lo aprirai
   SETTINGS_ENCRYPTION_KEY=               # openssl rand -hex 32
   ```

3. Applica con `docker compose up -d`.
4. Esegui `docker compose logs app`. La prima volta mostra l'email del primo amministratore (`admin@vaultisse.local`) e una password generata. Compare **una sola volta**.
5. Accedi, configura la verifica in due passaggi (obbligatoria, salva i codici di riserva) e scegli la tua password.

Poi una guida ti accompagna tra email, registrazione, chiavi API e avvisi. Ogni passaggio si può saltare.

## Cosa puoi fare

![Ricerca e filtro degli account](/screenshots/admin-accounts.png)

La console è in inglese.

| Area | A cosa serve |
|---|---|
| Impostazioni | Email, registrazione e approvazione, single sign-on, chiavi API, limiti di caricamento, account inattivi. Le modifiche si applicano senza riavviare. |
| Account e biblioteche | Approvare, disattivare, chiudere le sessioni, reimpostare la verifica in due passaggi, sospendere o eliminare dopo un periodo di grazia annullabile. |
| Piani e quote | Limiti di libri, membri e spazio per biblioteca. Non c'è fatturazione. |
| Comunicazione | Avvisi nell'app, modalità manutenzione in sola lettura ed email agli utenti. |
| Sicurezza e registri | Accessi falliti, indirizzi bloccati, sessioni aperte, mappa degli accessi, email inviate e registro di controllo. |
| Conformità | Richieste sui dati, conservazione dei dati e registri per preparare una verifica ISO/IEC 27001 o GDPR. Non certifica nulla. |
| Sistema | Versione e aggiornamenti, stato del database e attività in background. |

Mostra chi ha un account, quali biblioteche esistono e quanto occupano. Non mostra **mai** libri, lettori o prestiti di una biblioteca, e non si può «accedere come» un utente. Un amministratore può però scaricare i dati dell'account di una persona per rispondere a una richiesta sui dati.

## Impostazioni e `.env`

![Impostazioni modificate nel portale di amministrazione](/screenshots/admin-settings.png)

Per ogni impostazione, ciò che salvi nel portale prevale sulla variabile d'ambiente, che prevale sul valore predefinito. **Use env** rimuove una sostituzione. Disattivando il portale torna a valere `.env`; ciò che hai salvato resta per la volta successiva.

La connessione al database, le porte, `JWT_SECRET` e le variabili `ADMIN_*` si impostano solo in `.env`. Non cambiare `SETTINGS_ENCRYPTION_KEY`: con un'altra chiave bisogna reinserire password e chiavi salvate.

## Variabili di amministrazione

| Variabile | Predefinito | Cosa fa |
|---|---|---|
| `ADMIN_ENABLED` | `false` | Attiva il portale. |
| `ADMIN_PORT` | `3001` | La sua porta. |
| `ADMIN_URL` | vuoto | L'indirizzo da cui lo apri. Le richieste da altre origini vengono rifiutate. |
| `ADMIN_ALLOWED_IPS` | vuoto | Gli unici indirizzi client che possono raggiungerlo, separati da virgole. |
| `SETTINGS_ENCRYPTION_KEY` | derivata da `JWT_SECRET` | Cifra i segreti salvati nel portale. |

## Se resti fuori

Reimposta dal server la password e la verifica in due passaggi di un amministratore:

```bash
docker compose exec -it app node index.js admin:reset --email tu@esempio.com
```

Le password di amministrazione scadono ogni 60 giorni per impostazione predefinita. Si cambia in **Settings > Admin portal**.

Il riferimento completo, compreso come proteggerlo, è nella [documentazione del portale su GitHub](https://github.com/AlbertAmat/vaultisse/blob/main/docs/ADMIN.md) (in inglese).
