# Imprimir etiquetes

![La cua d'impressió, amb una etiqueta a punt per imprimir](/screenshots/print-queue.png)

Cada exemplar físic d'un llibre té un **codi d'estoc** amb codi de barres únic, que imprimeixes en una etiqueta i enganxes al mateix llibre. Escanejar aquesta etiqueta és com l'aplicació reconeix un exemplar concret més endavant — en retornar-lo, moure'l o cercar-lo.

## La cua d'impressió

La icona d'impressora a la part inferior del menú de l'esquerra obre la **cua d'impressió**. Un indicador a la icona mostra quantes etiquetes estan pendents d'imprimir en aquest moment.

## Afegir etiquetes a la cua

Pots posar una etiqueta a la cua d'impressió des de diversos llocs:

- Des de la [taula d'Estoc](./book-details) d'un llibre, fes clic a la icona d'impressora a la fila de qualsevol exemplar per afegir només aquesta etiqueta.
- En afegir un exemplar nou, tria **Afegir i imprimir** per crear-lo i posar la seva etiqueta a la cua en un sol pas.

## Etiquetes encara no impreses

Obre la cua d'impressió i fes clic a **Afegeix les etiquetes no impreses** per posar a la cua tots els exemplars de la biblioteca amb l'etiqueta mai impresa. S'afegeixen de 200 en 200: imprimeix i torna a fer clic per a la resta. En prémer **Imprimir** es desa la data de cada etiqueta del PDF, arribi o no després a una impressora.

Les etiquetes es registren a partir d'aquesta versió, així que al principi tots els exemplars existents compten com a no impresos.

## Imprimir

![El diàleg de la cua d'impressió, amb una etiqueta a punt per imprimir](/screenshots/print-queue-dialog.png)

Obre la cua d'impressió i:

- Fes clic a **Imprimir** per descarregar un PDF a punt per imprimir (una etiqueta per pàgina) amb totes les etiquetes en cua — obre'l i imprimeix-lo des del teu propi visor de PDF.
- Fes clic a **Buidar cua** per eliminar-ho tot sense imprimir.

Cada etiqueta inclou el nom del llibre i un codi de barres escanejable del seu codi d'estoc, a punt per tornar a ser escanejat més endavant amb l'[escàner de codis de barres](./adding-books) integrat a l'aplicació — per exemple, en retornar un llibre o assignar-lo a un client.
