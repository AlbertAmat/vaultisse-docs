# Clienti e gruppi

![La pagina Clienti](/screenshots/customers.png)

> **Suggerimento:** I clienti sono solo nomi che tieni tu. Se la persona fa già parte della tua biblioteca come [membro](./sharing-and-roles#prestare-un-libro-a-un-membro-della-biblioteca), non serve aggiungerla qui — compare da sola nell'elenco dei richiedenti. Gli account Borrower e Sola lettura non vedono questa pagina.

La pagina **Clienti** gestisce le persone che possono prendere in prestito i libri, e ti permette di organizzarle in gruppi (ad esempio per classe, anno o reparto). Questa pagina — insieme a [Prestiti](./lending-and-returns) — compare solo quando **Prestiti** è attivo in [Impostazioni](./settings#funzionalita).

## Scheda Clienti

Ogni cliente è elencato come una propria scheda, con il suo **nome**, il **gruppo** a cui appartiene (o "Nessun gruppo") e quanti **libri** ha attualmente in prestito.

- Clicca su **Aggiungi** per creare un nuovo cliente.
- Usa l'icona ✏️ per modificare un cliente, o 🗑️ per eliminarne uno (con conferma).
- Clicca sulla freccia di espansione della riga per rivelare i **libri presi in prestito** da quel cliente.

![La finestra per aggiungere un cliente](/screenshots/customer-dialog.png)

> **Nota:** se il tuo account è registrato come istituzione pubblica, la finestra per aggiungere/modificare un cliente avvisa di non inserire informazioni personali sensibili — usa un codice studente o un ID che solo tu sai identificare, invece del nome completo.

## Scheda Gruppi

Passa alla scheda **Gruppi** per gestire i gruppi di clienti. Ogni cliente senza gruppo appare sotto il contenitore predefinito **Nessun gruppo**, così nessuno resta mai nascosto.

![La scheda Gruppi, con l'elenco di ogni gruppo e il numero di clienti](/screenshots/customer-groups.png)

Per ogni gruppo puoi vedere il suo **nome**, la **descrizione** e il **numero totale di clienti**, e puoi:

- Cliccare su **Aggiungi** per creare un nuovo gruppo.
- Espandere un gruppo per vedere e gestire i suoi **membri**.
- ✏️ modificare o 🗑️ eliminare un gruppo (l'eliminazione non elimina i suoi clienti — diventano semplicemente non assegnati).

![La finestra per aggiungere un gruppo](/screenshots/customer-group-dialog.png)

### Spostare i clienti tra i gruppi

All'interno di un gruppo espanso, puoi spostare i clienti in due modi:

- **Trascina e rilascia** la riga di un cliente su un altro gruppo per spostarlo lì istantaneamente.
- **Seleziona più clienti** con le caselle di spunta, scegli un gruppo di destinazione dal menu a tendina **Sposta nel gruppo** e clicca su **Sposta** per spostarli tutti insieme.

Puoi anche rimuovere un singolo cliente da un gruppo con l'icona ✕ accanto al suo nome, il che lo riporta a **Nessun gruppo**.

## Tessere della biblioteca {#tessere}

Ogni cliente può avere una tessera con foto, nome, gruppo, data di iscrizione, fino a due righe personalizzate e un codice a barre che lo identifica.

### Impostare la tessera

Clicca su **Imposta tessera**. Compila i due campi facoltativi, ciascuno con etichetta e valore (per esempio *Scuola:* e il nome, o *Anno:* e *2026*), e scegli un'immagine di sfondo (PNG o JPG, fino a 4 MB). L'anteprima a destra si aggiorna mentre scrivi. Vale per tutte le tessere della biblioteca.

![Impostazione della tessera: campi a sinistra e anteprima a destra](/screenshots/card-setup.png)

### La tessera di un cliente

Clicca sull'icona tessera della riga per aggiungere la **fotografia**, cambiare la data **Iscritto dal** e **Scarica tessera (PDF)** in formato carta, pronta da stampare.

![La tessera di un cliente](/screenshots/customer-card.png)

> **Suggerimento:** stampa una tessera e provala con il lettore o la fotocamera prima di stampare un'intera classe.

> **Nota:** le biblioteche delle istituzioni pubbliche non possono salvare foto dei clienti, e le loro tessere non hanno lo spazio per la foto.

Ai clienti già esistenti viene assegnata la data del primo prestito registrato.

### Scansionare una tessera

Clicca su **Scansiona tessera** e scansionala (con un lettore o la fotocamera) o digitane il codice. Vedrai cosa ha **attualmente in prestito** e lo **storico dei prestiti**. Scansiona l'etichetta di un libro per prestarglielo subito, o usa il pulsante di restituzione accanto a un prestito. In questo modo si possono prestare solo copie disponibili.

![Una tessera scansionata, con i libri in prestito](/screenshots/scan-card.png)

![Lo storico dei prestiti dello stesso cliente](/screenshots/scan-card-history.png)

## Prestare a un cliente

Per vedere o gestire cosa ha attualmente in prestito un cliente, espandi la sua riga nella scheda **Clienti**. Per assegnare o restituire copie, vedi [Prestiti e restituzioni](./lending-and-returns).
