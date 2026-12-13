# Afegir llibres

![El diàleg per afegir un llibre per ISBN](/screenshots/add-book-dialog.png)

Hi ha dues maneres d'afegir un nou títol al teu catàleg, totes dues disponibles des del botó **Afegir llibre** a la pàgina de [Biblioteca](./searching-the-library).

## Afegir per ISBN (recomanat)

Aquesta és la manera més ràpida de catalogar un llibre: Vaultisse cerca la informació del llibre per tu.

1. Fes clic a la fletxa al costat de **Afegir llibre** i tria **Afegir llibre manualment** — o fes clic directament a **Afegir llibre** per obrir el diàleg d'ISBN.
2. Introdueix l'ISBN **escrivint-lo** al camp, o fes clic a la icona de codi de barres per **escanejar-lo amb la càmera**.
3. Prem Retorn per afegir-lo a la llista — pots posar a la cua **diversos ISBN alhora** abans d'enviar-los, cosa molt útil quan arriba un lot de novetats.
4. Opcionalment, tria una **ubicació** — si en selecciones una, es crea automàticament un exemplar físic (estoc) en aquesta ubicació tan bon punt es trobi el llibre.
5. Fes clic a **Afegir**. Vaultisse obté automàticament les dades del llibre (títol, portada, descripció, autors...).

Mentre es processa cada ISBN, en veuràs l'estat al costat a la llista:

- Una icona de càrrega mentre s'està cercant.
- Un check verd un cop s'ha afegit correctament.
- Una icona d'avís si no s'ha trobat cap llibre per a aquest ISBN.
- Una icona d'error si alguna cosa ha anat malament.

> **Consell:** Vaultisse cerca l'ISBN automàticament fent servir bases de dades de llibres en línia, i prova fonts addicionals per ordre si la primera no té el llibre o la seva portada. Si tot i així no es pot trobar un codi, sempre pots afegir aquest títol [manualment](#add-manually) — o [cercar-ne la portada més endavant](./book-details#finding-a-cover-online), un cop el llibre ja existeixi.

## Afegir manualment {#add-manually}

Fes servir aquesta opció quan un llibre no tingui ISBN, o quan la cerca automàtica no l'hagi trobat.

![El diàleg Afegir llibre manualment](/screenshots/add-book-manually.png)

1. Tria **Afegir llibre manualment** al menú **Afegir llibre**.
2. Opcionalment, arrossega i deixa anar una **imatge de portada**.
3. Omple el **nom** (obligatori), una **descripció** i l'**ISBN** si en tens un.
4. Opcionalment, tria una **ubicació** — ve preseleccionada amb la teva [ubicació per defecte](./locations#default-location) si n'has definit una; buida el camp per afegir el llibre sense cap exemplar.
5. Fes clic a **Afegir**. Aniràs directament a la [pàgina de detalls](./book-details) del nou llibre per completar la resta — categoria, idioma, format, autors i exemplars físics.

Si la biblioteca ja té un llibre amb aquest ISBN, Vaultisse t'avisa i no l'afegeix.

Sigui quin sigui el mètode, un cop creat el llibre acabaràs a la seva pàgina de detalls, a punt per afegir estoc i imprimir etiquetes.
