# Prestiti e restituzioni

![La pagina Prestiti](/screenshots/loans.png)

Vaultisse traccia i prestiti a livello di singola **copia** fisica, non del titolo del libro — così sai sempre esattamente quale copia ha un cliente.

## Prestare una copia

![Le copie di un libro, con i pulsanti per prestare e restituire](/screenshots/book-stocks-lend.png)

Nella pagina del libro, ogni copia **disponibile** nella tabella delle Copie ha un pulsante **Presta**.

1. Clicca su **Presta** sulla copia che stai consegnando.
2. Scegli la persona in **Prestato a** (scrivi per cercare). Se la copia non ha ancora un'ubicazione, scegline una.
3. Clicca su **Presta**.

![La finestra di prestito, con una persona scelta](/screenshots/lend-dialog.png)

Una copia in prestito mostra **Prestato a** seguito dal nome, e un pulsante **Restituisci** che la fa rientrare con un clic. I pulsanti compaiono a chi può modificare il catalogo, nelle biblioteche con **Prestiti** attivo.

Puoi prestare anche dalla [riga di un cliente o scansionando la sua tessera](./customers-and-groups#tessere), oppure modificando la copia e impostandone lo stato su **In prestito** (prima *Prenotato*).

Mentre una copia è in prestito, compare:

- Nella pagina del libro, nel suo stato.
- Nella riga espansa del cliente, nell'elenco dei libri in prestito.
- Nel totale **Libri in prestito** sulla [Dashboard](./dashboard).

## Prestare dalla pagina Prestiti {#prestare-dalla-pagina-prestiti}

Per consegnare dei libri senza aprirli uno alla volta, clicca su **Presta un libro** nella pagina **Prestiti**.

1. In **Seleziona un cliente o scansiona la sua tessera**, scrivi un nome o scansiona la [tessera](./customers-and-groups#tessere) del cliente.
2. In **Cerca un libro o scansiona la sua etichetta**, cerca per titolo, ISBN o codice di stock, oppure scansiona l'etichetta. Compaiono solo le copie disponibili.
3. Aggiungi tutte le copie che ti servono. Ognuna entra in un elenco, da cui puoi toglierla.
4. Clicca su **Presta**.

Se il server rifiuta una copia, resta nell'elenco così vedi qual è. Questa finestra presta ai clienti; per prestare a un membro della biblioteca, usa il pulsante **Presta** nella pagina del libro.

## Prestare a un membro della biblioteca

Una copia può essere prestata anche a un **membro della biblioteca** — qualcuno di una biblioteca condivisa con il ruolo Borrower, Normal o Admin — invece che a un cliente. Clicca su **Presta** sulla copia e scegli la persona in **Prestato a**: l'elenco mostra insieme i tuoi clienti e i membri che possono prendere in prestito. Il membro la vedrà poi in **I miei prestiti**. Vedi [Condividere una biblioteca e ruoli](./sharing-and-roles#prestare-un-libro-a-un-membro-della-biblioteca).

## Restituire i libri

Quando una copia rientra, usa il pulsante **Restituisci libri** — disponibile dalla [Dashboard](./dashboard), dalla pagina [Clienti](./customers-and-groups) e dalla stessa pagina Prestiti.

![La finestra Restituisci libri, con la scansione o la digitazione di un codice di stock](/screenshots/return-books-dialog.png)

1. Clicca su **Restituisci libri** per aprire la finestra.
2. Per ogni copia in rientro, **scansiona la sua etichetta con codice a barre** con la fotocamera oppure **digita il suo codice di stock**.
3. Man mano che ogni codice viene riconosciuto, la copertina e il titolo del libro appaiono nell'elenco così puoi confermare di star restituendo la copia giusta.
4. Puoi accodare **più copie** prima di confermare — comodo quando rientrano più libri contemporaneamente.
5. Clicca su **Restituisci** per segnarle tutte di nuovo come disponibili.

Una volta restituita, lo stato di una copia torna a **Disponibile** ed è di nuovo libera per essere prestata.

## La vista Prestiti

La pagina **Prestiti** mostra un unico elenco di tutte le copie attualmente in prestito — il loro libro, chi le ha, il loro gruppo e la data in cui sono state prestate.

- Filtra per **Gruppo** per vedere solo ciò che ha una classe/dipartimento, oppure per un intervallo di date **Da**/**A** per vedere i prestiti di un periodo specifico.
- Clicca su **Restituisci** su qualsiasi riga per restituire subito quella copia - senza bisogno di conoscerne il codice di stock.

È il modo più rapido per sapere "cosa è fuori in questo momento, e a chi" senza dover controllare cliente per cliente.

## Esportare un report dei prestiti

Clicca su **Genera report**, nell'angolo in alto a destra della pagina Prestiti, per esportare un file Excel (.xlsx) con lo storico dei prestiti — comprese le copie già restituite, non solo quelle attualmente fuori.

![La finestra Report prestiti](/screenshots/loan-report-dialog.png)

1. Scegli una data **Da** e **A** — obbligatorie, dato che il report copre sempre un intervallo di date.
2. Facoltativamente, restringilo a un **Gruppo** o **Cliente** specifico.
3. Clicca su **Genera report** per scaricare il file.

Ogni riga mostra il libro, il codice di stock, il cliente, il gruppo, la data in cui è stato prestato e la sua data di restituzione, oppure **Ancora in prestito**.
