import { defineConfig, type DefaultTheme } from "vitepress";

const APP_URL = "https://vaultisse.com";
const GITHUB_URL = "https://github.com/AlbertAmat/vaultisse";
const SITE_HOSTNAME = "https://docs.vaultisse.com";
const YOUTUBE_URL = "https://www.youtube.com/@Vaultisse/videos";

function sidebarItems(items: [title: string, slug: string][]): DefaultTheme.SidebarItem[] {
    return items.map(([text, slug]) => ({ text, link: `/${slug}` }));
}

// Version, newest first - matches the `{#slug}` anchor on each heading in docs/releases.md.
const RELEASES: [version: string, slug: string][] = [
    ["v1.3.12", "v1-3-12"],
    ["v1.3.11", "v1-3-11"],
    ["v1.3.10", "v1-3-10"],
    ["v1.3.9", "v1-3-9"],
    ["v1.3.8", "v1-3-8"],
    ["v1.3.7-beta.1", "v1-3-7-beta-1"],
    ["v1.3.6", "v1-3-6"],
    ["v1.3.5", "v1-3-5"],
    ["v1.3.4", "v1-3-4"],
    ["v1.3.3", "v1-3-3"],
    ["v1.3.2", "v1-3-2"],
    ["v1.3.1", "v1-3-1"],
    ["v1.3.0", "v1-3-0"],
    ["v1.2.4", "v1-2-4"],
    ["v1.2.3", "v1-2-3"],
    ["v1.2.2", "v1-2-2"],
    ["v1.2.1", "v1-2-1"],
    ["v1.2.0", "v1-2-0"],
    ["v1.1.8", "v1-1-8"],
    ["v1.1.7", "v1-1-7"],
    ["v1.1.6", "v1-1-6"],
    ["v1.1.5", "v1-1-5"],
    ["v1.1.4", "v1-1-4"],
    ["v1.1.3", "v1-1-3"],
    ["v1.1.2", "v1-1-2"],
    ["v1.1.1", "v1-1-1"],
    ["v1.1.0", "v1-1-0"],
];

function releasesSidebar(text: string): DefaultTheme.SidebarItem[] {
    return [{ text, items: RELEASES.map(([version, slug]) => ({ text: version, link: `/releases#${slug}` })) }];
}

const SELF_HOSTING_EN: [string, string][] = [
    ["Overview", "self-hosting/"],
    ["Installation", "self-hosting/installation"],
    ["Configuration reference", "self-hosting/configuration"],
    ["Admin portal", "self-hosting/admin-portal"],
    ["Reverse proxy & HTTPS", "self-hosting/reverse-proxy"],
    ["Single sign-on", "self-hosting/single-sign-on"],
    ["Updating & backups", "self-hosting/updating-and-backups"],
    ["Troubleshooting", "self-hosting/troubleshooting"],
];

const SECTIONS_EN: [string, string][] = [
    ["Getting started", "getting-started"],
    ["Dashboard", "dashboard"],
    ["Searching the library", "searching-the-library"],
    ["Adding books", "adding-books"],
    ["Importing books", "importing-books"],
    ["Book details & stock", "book-details"],
    ["Printing labels", "printing-labels"],
    ["Lending & returns", "lending-and-returns"],
    ["Customers & groups", "customers-and-groups"],
    ["Sharing & roles", "sharing-and-roles"],
    ["Categories & authors", "categories-and-authors"],
    ["Locations", "locations"],
    ["Account settings", "settings"],
];

const SELF_HOSTING_ES: [string, string][] = [
    ["Resumen", "self-hosting/"],
    ["Instalación", "self-hosting/installation"],
    ["Referencia de configuración", "self-hosting/configuration"],
    ["Portal de administración", "self-hosting/admin-portal"],
    ["Proxy inverso y HTTPS", "self-hosting/reverse-proxy"],
    ["Inicio de sesión único", "self-hosting/single-sign-on"],
    ["Actualizaciones y copias de seguridad", "self-hosting/updating-and-backups"],
    ["Solución de problemas", "self-hosting/troubleshooting"],
];

const SECTIONS_ES: [string, string][] = [
    ["Primeros pasos", "getting-started"],
    ["Panel de control", "dashboard"],
    ["Buscar en la biblioteca", "searching-the-library"],
    ["Añadir libros", "adding-books"],
    ["Importar libros", "importing-books"],
    ["Detalles del libro y existencias", "book-details"],
    ["Imprimir etiquetas", "printing-labels"],
    ["Préstamos y devoluciones", "lending-and-returns"],
    ["Clientes y grupos", "customers-and-groups"],
    ["Compartir y roles", "sharing-and-roles"],
    ["Categorías y autores", "categories-and-authors"],
    ["Ubicaciones", "locations"],
    ["Configuración de la cuenta", "settings"],
];

const SELF_HOSTING_CA: [string, string][] = [
    ["Resum", "self-hosting/"],
    ["Instal·lació", "self-hosting/installation"],
    ["Referència de configuració", "self-hosting/configuration"],
    ["Portal d'administració", "self-hosting/admin-portal"],
    ["Servidor intermediari invers i HTTPS", "self-hosting/reverse-proxy"],
    ["Inici de sessió únic", "self-hosting/single-sign-on"],
    ["Actualitzacions i còpies de seguretat", "self-hosting/updating-and-backups"],
    ["Resolució de problemes", "self-hosting/troubleshooting"],
];

const SECTIONS_CA: [string, string][] = [
    ["Primers passos", "getting-started"],
    ["Tauler de control", "dashboard"],
    ["Cercar a la biblioteca", "searching-the-library"],
    ["Afegir llibres", "adding-books"],
    ["Importar llibres", "importing-books"],
    ["Detalls del llibre i estoc", "book-details"],
    ["Imprimir etiquetes", "printing-labels"],
    ["Préstecs i devolucions", "lending-and-returns"],
    ["Clients i grups", "customers-and-groups"],
    ["Compartir i rols", "sharing-and-roles"],
    ["Categories i autors", "categories-and-authors"],
    ["Ubicacions", "locations"],
    ["Configuració del compte", "settings"],
];

const SELF_HOSTING_IT: [string, string][] = [
    ["Panoramica", "self-hosting/"],
    ["Installazione", "self-hosting/installation"],
    ["Riferimento della configurazione", "self-hosting/configuration"],
    ["Portale di amministrazione", "self-hosting/admin-portal"],
    ["Reverse proxy e HTTPS", "self-hosting/reverse-proxy"],
    ["Single sign-on", "self-hosting/single-sign-on"],
    ["Aggiornamenti e backup", "self-hosting/updating-and-backups"],
    ["Risoluzione dei problemi", "self-hosting/troubleshooting"],
];

const SECTIONS_IT: [string, string][] = [
    ["Per iniziare", "getting-started"],
    ["Dashboard", "dashboard"],
    ["Cercare in biblioteca", "searching-the-library"],
    ["Aggiungere libri", "adding-books"],
    ["Importare libri", "importing-books"],
    ["Dettagli del libro e scorte", "book-details"],
    ["Stampare le etichette", "printing-labels"],
    ["Prestiti e restituzioni", "lending-and-returns"],
    ["Clienti e gruppi", "customers-and-groups"],
    ["Condivisione e ruoli", "sharing-and-roles"],
    ["Categorie e autori", "categories-and-authors"],
    ["Ubicazioni", "locations"],
    ["Impostazioni account", "settings"],
];

const sharedThemeConfig: DefaultTheme.Config = {
    logo: "/favicon.svg",
    socialLinks: [
        { icon: "github", link: GITHUB_URL },
        { icon: "youtube", link: YOUTUBE_URL, ariaLabel: "Vaultisse on YouTube" },
    ],
    search: {
        provider: "local",
        options: {
            locales: {
                root: { translations: { button: { buttonText: "Search", buttonAriaLabel: "Search" } } },
                es: { translations: { button: { buttonText: "Buscar", buttonAriaLabel: "Buscar" } } },
                ca: { translations: { button: { buttonText: "Cerca", buttonAriaLabel: "Cerca" } } },
                it: { translations: { button: { buttonText: "Cerca", buttonAriaLabel: "Cerca" } } },
            },
        },
    },
    footer: {
        message: "Released under the MIT License.",
        copyright: `Copyright © ${new Date().getFullYear()} Vaultisse`,
    },
};

export default defineConfig({
    title: "Vaultisse Docs",
    description: "End-user documentation for Vaultisse, the open-source book collection manager.",
    cleanUrls: true,
    lastUpdated: true,
    sitemap: { hostname: SITE_HOSTNAME },
    head: [
        ["link", { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
        ["link", { rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
        ["meta", { property: "og:type", content: "website" }],
        ["meta", { property: "og:site_name", content: "Vaultisse Docs" }],
        ["link", { rel: "preconnect", href: "https://fonts.googleapis.com" }],
        ["link", { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" }],
        [
            "link",
            {
                rel: "stylesheet",
                href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
            },
        ],
    ],
    themeConfig: sharedThemeConfig,

    locales: {
        root: {
            label: "English",
            lang: "en",
            link: "/",
            title: "Vaultisse Docs",
            description: "End-user documentation for Vaultisse, the open-source book collection manager.",
            themeConfig: {
                nav: [
                    { text: "Guide", link: "/getting-started" },
                    { text: "Self-hosting", link: "/self-hosting/" },
                    { text: "Releases", link: "/releases" },
                    { text: "Videos", link: YOUTUBE_URL },
                    { text: "Vaultisse app", link: APP_URL },
                ],
                sidebar: {
                    "/releases": releasesSidebar("Releases"),
                    "/self-hosting/": [{ text: "Self-hosting", items: sidebarItems(SELF_HOSTING_EN) }],
                    "/": [{ text: "Documentation", items: sidebarItems(SECTIONS_EN) }],
                },
                outlineTitle: "On this page",
                docFooter: { prev: "Previous page", next: "Next page" },
                darkModeSwitchLabel: "Appearance",
                returnToTopLabel: "Return to top",
                sidebarMenuLabel: "Menu",
                lastUpdatedText: "Last updated",
            },
        },
        es: {
            label: "Español",
            lang: "es",
            link: "/es/",
            title: "Documentación de Vaultisse",
            description: "Documentación para usuarios de Vaultisse, el gestor de colecciones de libros de código abierto.",
            themeConfig: {
                nav: [
                    { text: "Guía", link: "/es/getting-started" },
                    { text: "Autoalojamiento", link: "/es/self-hosting/" },
                    { text: "Vídeos", link: YOUTUBE_URL },
                    { text: "Aplicación Vaultisse", link: APP_URL },
                ],
                sidebar: {
                    "/es/self-hosting/": [{ text: "Autoalojamiento", items: sidebarItems(SELF_HOSTING_ES) }],
                    "/es/": [{ text: "Documentación", items: sidebarItems(SECTIONS_ES) }],
                },
                outlineTitle: "En esta página",
                docFooter: { prev: "Página anterior", next: "Página siguiente" },
                darkModeSwitchLabel: "Apariencia",
                returnToTopLabel: "Volver arriba",
                sidebarMenuLabel: "Menú",
                lastUpdatedText: "Última actualización",
            },
        },
        ca: {
            label: "Català",
            lang: "ca",
            link: "/ca/",
            title: "Documentació de Vaultisse",
            description: "Documentació per a usuaris de Vaultisse, el gestor de col·leccions de llibres de codi obert.",
            themeConfig: {
                nav: [
                    { text: "Guia", link: "/ca/getting-started" },
                    { text: "Autoallotjament", link: "/ca/self-hosting/" },
                    { text: "Vídeos", link: YOUTUBE_URL },
                    { text: "Aplicació Vaultisse", link: APP_URL },
                ],
                sidebar: {
                    "/ca/self-hosting/": [{ text: "Autoallotjament", items: sidebarItems(SELF_HOSTING_CA) }],
                    "/ca/": [{ text: "Documentació", items: sidebarItems(SECTIONS_CA) }],
                },
                outlineTitle: "En aquesta pàgina",
                docFooter: { prev: "Pàgina anterior", next: "Pàgina següent" },
                darkModeSwitchLabel: "Aparença",
                returnToTopLabel: "Torna a dalt",
                sidebarMenuLabel: "Menú",
                lastUpdatedText: "Darrera actualització",
            },
        },
        it: {
            label: "Italiano",
            lang: "it",
            link: "/it/",
            title: "Documentazione di Vaultisse",
            description: "Documentazione per gli utenti di Vaultisse, il gestionale open source per collezioni di libri.",
            themeConfig: {
                nav: [
                    { text: "Guida", link: "/it/getting-started" },
                    { text: "Auto-hosting", link: "/it/self-hosting/" },
                    { text: "Video", link: YOUTUBE_URL },
                    { text: "App Vaultisse", link: APP_URL },
                ],
                sidebar: {
                    "/it/self-hosting/": [{ text: "Auto-hosting", items: sidebarItems(SELF_HOSTING_IT) }],
                    "/it/": [{ text: "Documentazione", items: sidebarItems(SECTIONS_IT) }],
                },
                outlineTitle: "In questa pagina",
                docFooter: { prev: "Pagina precedente", next: "Pagina successiva" },
                darkModeSwitchLabel: "Aspetto",
                returnToTopLabel: "Torna su",
                sidebarMenuLabel: "Menu",
                lastUpdatedText: "Ultimo aggiornamento",
            },
        },
    },
});
