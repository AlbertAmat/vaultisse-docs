# Préstecs i devolucions

![La pàgina de Préstecs](/screenshots/loans.png)

Vaultisse fa el seguiment dels préstecs a nivell d'un **exemplar** físic concret, no del títol del llibre — així sempre saps exactament quin exemplar té cada client.

## Deixar un exemplar en préstec

![Els exemplars d'un llibre, amb els botons Presta i Retornar](/screenshots/book-stocks-lend.png)

A la pàgina del llibre, cada exemplar **disponible** de la taula d'Estoc té un botó **Presta**.

1. Fes clic a **Presta** a l'exemplar que lliures.
2. Tria la persona a **Prestat a** (escriu per cercar). Si l'exemplar encara no té ubicació, tria'n una.
3. Fes clic a **Presta**.

![El diàleg de préstec, amb una persona triada](/screenshots/lend-dialog.png)

Un exemplar prestat mostra **Prestat a** seguit del nom, i un botó **Retornar** que el recupera amb un clic. Els botons els veu qui pot editar el catàleg, en biblioteques amb els **Préstecs** activats.

També pots prestar des de la [fila d'un client o escanejant el seu carnet](./customers-and-groups#carnets), o editant l'exemplar i posant-ne l'estat a **En préstec** (abans *Reservat*).

Mentre un exemplar està en préstec, apareix:

- A la pàgina del llibre, al seu estat.
- A la fila desplegada del client, a la llista de llibres en préstec.
- Al total de **Llibres en préstec** del [Tauler de control](./dashboard).

## Deixar des de la pàgina de Préstecs {#deixar-des-de-prestecs}

Per lliurar llibres sense obrir-los un per un, fes clic a **Presta un llibre** a la pàgina de **Préstecs**.

1. A **Selecciona un client o escaneja el seu carnet**, escriu un nom o escaneja el [carnet](./customers-and-groups#carnets) del client.
2. A **Cerca un llibre o escaneja la seva etiqueta**, cerca per títol, ISBN o codi d'estoc, o escaneja l'etiqueta. Només hi surten els exemplars disponibles.
3. Afegeix tots els exemplars que calgui. Cadascun entra en una llista, d'on el pots treure.
4. Fes clic a **Presta**.

Si el servidor rebutja un exemplar, es queda a la llista perquè vegis quin és. Aquest diàleg deixa llibres a clients; per deixar-ne a un membre de la biblioteca, fes servir el botó **Presta** de la pàgina del llibre.

## Deixar a un membre de la biblioteca

Un exemplar també es pot deixar en préstec a un **membre de la biblioteca** — algú d'una biblioteca compartida amb el rol Borrower, Normal o Admin — en lloc de a un client. Fes clic a **Presta** a l'exemplar i tria la persona a **Prestat a**: la llista mostra junts els teus clients i els membres que poden agafar llibres. El membre el veurà aleshores a **Els meus préstecs**. Consulta [Compartir una biblioteca i rols](./sharing-and-roles#deixar-un-llibre-a-un-membre-de-la-biblioteca).

## Retornar llibres

Quan un exemplar es retorna, fes servir el botó **Retornar llibres** — disponible al [Tauler de control](./dashboard), a la pàgina de [Clients](./customers-and-groups) i a la pròpia pàgina de Préstecs.

![El diàleg Retornar llibres, escanejant o escrivint un codi d'estoc](/screenshots/return-books-dialog.png)

1. Fes clic a **Retornar llibres** per obrir el diàleg.
2. Per a cada exemplar que es retorna, **escaneja la seva etiqueta de codi de barres** amb la càmera o **escriu el seu codi d'estoc**.
3. A mesura que es reconeix cada codi, apareixen la portada i el títol del llibre a la llista perquè puguis confirmar que estàs retornant l'exemplar correcte.
4. Pots posar a la cua **diversos exemplars** abans d'enviar-los — molt útil quan tornen diversos llibres alhora.
5. Fes clic a **Retornar** per marcar-los tots com a disponibles de nou.

Un cop retornat, l'estat de l'exemplar torna a **Disponible** i queda lliure per tornar-se a deixar en préstec.

## La vista de Préstecs

La pàgina de **Préstecs** et dona una única llista de tots els exemplars actualment en préstec — el seu llibre, qui el té, el seu grup i la data en què es va deixar en préstec.

- Filtra per **Grup** per veure només el que té una classe/departament, o per un interval de dates **Des de**/**Fins a** per veure els préstecs d'un període concret.
- Fes clic a **Retornar** en qualsevol fila per retornar aquell exemplar concret — sense necessitat de saber el seu codi d'estoc.

És la manera més ràpida de saber "què hi ha fora ara mateix, i a qui" sense haver de repassar client per client.

## Exportar un informe de préstecs

Fes clic a **Generar informe**, a la cantonada superior dreta de la pàgina de Préstecs, per exportar un fitxer Excel (.xlsx) amb l'historial de préstecs — incloent-hi els exemplars ja retornats, no només els que estan en préstec ara mateix.

![El diàleg Informe de préstecs](/screenshots/loan-report-dialog.png)

1. Tria una data **Des de** i **Fins a** — obligatòries, ja que l'informe sempre cobreix un interval de dates.
2. Opcionalment, restringeix-lo a un **Grup** o **Client** concret.
3. Fes clic a **Generar informe** per descarregar el fitxer.

Cada fila mostra el llibre, el codi d'estoc, el client, el grup, la data en què es va prestar i la seva data de devolució, o bé **Encara en préstec**.
