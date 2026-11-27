# Clients i grups

![La pàgina de Clients](/screenshots/customers.png)

> **Consell:** Els clients són només noms que mantens tu. Si la persona ja pertany a la teva biblioteca com a [membre](./sharing-and-roles#deixar-un-llibre-a-un-membre-de-la-biblioteca), no cal afegir-la aquí — apareix sola a la llista de prestataris. Els comptes Borrower i Només lectura no veuen aquesta pàgina.

La pàgina de **Clients** gestiona les persones que poden agafar llibres en préstec, i et permet organitzar-les en grups (per exemple, per classe, curs o departament). Aquesta pàgina — junt amb [Préstecs](./lending-and-returns) — només apareix un cop actives els **Préstecs** a [Configuració](./settings#funcionalitats).

## Pestanya de Clients

Cada client es mostra com una targeta pròpia, amb el seu **nom**, el **grup** a què pertany (o "Sense grup") i quants **llibres** té actualment en préstec.

- Fes clic a **Afegir** per crear un nou client.
- Fes servir la icona ✏️ per editar un client, o 🗑️ per eliminar-ne un (amb confirmació).
- Fes clic a la fletxa d'expandir de la fila per veure els **llibres en préstec** d'aquest client a sota.

![El diàleg Afegir client](/screenshots/customer-dialog.png)

> **Nota:** Si el teu compte està registrat com a institució pública, el diàleg d'afegir/editar client t'avisa de no introduir informació personal sensible — fes servir un codi o identificador d'estudiant que només tu puguis identificar, en lloc del nom complet.

## Pestanya de Grups

Canvia a la pestanya **Grups** per gestionar els grups de clients. Tot client sense grup apareix sota un contenidor integrat de **Sense grup**, de manera que ningú queda mai amagat.

![La pestanya de Grups, amb cada grup i el seu nombre de clients](/screenshots/customer-groups.png)

Per a cada grup pots veure'n el **nom**, la **descripció** i el **nombre total de clients**, i:

- Fes clic a **Afegir** per crear un nou grup.
- Expandeix un grup per veure i gestionar-ne els **membres**.
- ✏️ edita o 🗑️ elimina un grup (eliminar-lo no elimina els seus clients — simplement queden sense assignar).

![El diàleg Afegir grup](/screenshots/customer-group-dialog.png)

### Moure clients entre grups

Dins d'un grup expandit, pots moure clients de dues maneres:

- **Arrossega i deixa anar** la fila d'un client sobre un altre grup per moure'l allà a l'instant.
- **Selecciona diversos clients** amb les caselles de selecció, tria un grup de destinació al desplegable **Moure al grup**, i fes clic a **Moure** per reubicar-los tots alhora.

També pots treure un únic client d'un grup amb la icona ✕ al costat del seu nom, cosa que el retorna a **Sense grup**.

## Carnets de biblioteca {#carnets}

Cada client pot tenir un carnet amb la foto, el nom, el grup, la data d'alta, fins a dues línies pròpies i un codi de barres que l'identifica.

### Configurar el carnet

Fes clic a **Configura el carnet**. Omple els dos camps opcionals, cadascun amb etiqueta i valor (per exemple *Escola:* i el nom, o *Curs:* i *2026*), i tria una imatge de fons (PNG o JPG, fins a 4 MB). La previsualització de la dreta s'actualitza mentre escrius. S'aplica a tots els carnets de la biblioteca.

![Configuració del carnet: camps a l'esquerra i previsualització a la dreta](/screenshots/card-setup.png)

### El carnet d'un client

Fes clic a la icona de carnet de la fila per afegir la **fotografia**, canviar la data **Soci des de** i **Descarrega el carnet (PDF)** en mida targeta, a punt per imprimir.

![El carnet d'un client](/screenshots/customer-card.png)

> **Consell:** Imprimeix un carnet i prova'l amb el lector o la càmera abans d'imprimir tota una classe.

> **Nota:** Les biblioteques d'institucions públiques no poden desar fotos de clients, i els seus carnets no tenen espai per a la foto.

Als clients que ja existien se'ls posa la data del primer préstec registrat.

### Escanejar un carnet

Fes clic a **Escaneja carnet** i escaneja'l (amb un lector o la càmera) o escriu-ne el codi. Veuràs què té **actualment en préstec** i l'**historial de préstecs**. Escaneja l'etiqueta d'un llibre per deixar-l'hi a l'instant, o fes servir **Retornar** al costat d'un préstec. Així només es poden prestar exemplars disponibles.

![Un carnet escanejat, amb els llibres en préstec](/screenshots/scan-card.png)

![L'historial de préstecs del mateix client](/screenshots/scan-card-history.png)

## Deixar llibres en préstec a un client

Per veure o gestionar el que un client té actualment en préstec, expandeix la seva fila a la pestanya **Clients**. Per assignar o retornar exemplars, consulta [Préstecs i devolucions](./lending-and-returns).
