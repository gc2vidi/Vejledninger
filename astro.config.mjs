import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import AutoImport from 'astro-auto-import';
import mermaid from 'astro-mermaid';

const isProduction = process.env.NODE_ENV === "production";
const basePath = isProduction ? "/Vejledninger" : "/";
const withBase = (path) => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return basePath === '/' ? normalizedPath : `${basePath}${normalizedPath}`;
};

const rewriteInternalRootLinks = (base) => () => {
  const normalizedBase = base === "/" ? "" : base.replace(/\/$/, "");

  return (tree) => {
    const walk = (node) => {
      if (!node || typeof node !== "object") return;

      if (node.type === "element" && node.tagName === "a") {
        const href = node.properties?.href;
        if (
          typeof href === "string" &&
          href.startsWith("/") &&
          !href.startsWith("//") &&
          !href.startsWith(`${normalizedBase}/`) &&
          normalizedBase
        ) {
          node.properties.href = `${normalizedBase}${href}`;
        }
      }

      if (Array.isArray(node.children)) {
        for (const child of node.children) walk(child);
      }
    };

    walk(tree);
  };
};


// https://astro.build/config
export default defineConfig({
  site: "https://gc2vidi.github.io",
  base: basePath,
  markdown: {
    rehypePlugins: [rewriteInternalRootLinks(basePath)],
  },
  integrations: [
    mermaid({
      autoTheme: true,
    }),
    starlight({
      title: "GC2/Vidi",
      // Define language
      locales: {
        root: {
          label: "Dansk",
          lang: "da",
        },      },
      favicon: 'favicon.ico',
      head: [
        {
          tag: 'link',
          attrs: {
            rel: 'apple-touch-icon',
            sizes: '180x180',
            href: withBase('apple-touch-icon.png'),
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'icon',
            type: 'image/png',
            sizes: '32x32',
            href: withBase('favicon-32x32.png'),
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'icon',
            type: 'image/svg+xml',
            href: withBase('icon.svg'),
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'manifest',
            href: withBase('manifest.webmanifest'),
          },
        },
      ],
      // Set last updated
      lastUpdated: true,
      // Set logo
      logo: {
        src: './src/assets/logo-gc2-vidi.svg',
        alt: 'GC2/Vidi Brugergruppen',
      },
      social: {
        github: 'https://github.com/gc2vidi',
      },
      // Set custom style
      customCss: ["./src/styles/style.css"],
      // Define sidebar
      sidebar: [
        {
          label: "Vidi",
          items: [
            {
              label: "Hvad er Vidi?",
              link: "/vidi",
            },
            {
              label: "Værktøjslinjen",
              collapsed: false,
              autogenerate: {
                directory: "vidi/vaerktojslinjen",
              },
            },
            {
              label: "Vidi-menuen",
              collapsed: false,
              autogenerate: {
                directory: "vidi/vidi-menuen",
              },
            },
            {
              label: "Extensions",
              collapsed: true,
              autogenerate: {
                directory: "vidi/extensions",
              },
            },
            {
              label: "Hvis noget ikke virker",
              link: "/vidi/hvis-noget-ikke-virker",
            },
          ],
        },
        {
          label: "GC2",
          items: [
            {
              label: "Hvad er GC2?",
              link: "/gc2",
            },
            {
              label: "Log ind og kontrolcenter",
              link: "/gc2/log-ind-og-dashboard",
            },
            {
              label: "Brugere og adgang",
              link: "/gc2/brugere-og-adgang",
            },
            {
              label: "Skemaindstillinger",
              collapsed: false,
              items: [
                { label: "Oversigt", link: "/gc2/skemaindstillinger" },
                {
                  label: "Database",
                  collapsed: false,
                  items: [
                    { label: "Oversigt", link: "/gc2/skemaindstillinger/database" },
                    { label: "Opret og importer lag", link: "/gc2/skemaindstillinger/database/opret-og-importer-lag" },
                    { label: "Lagets grundindstillinger", link: "/gc2/skemaindstillinger/database/lagets-grundindstillinger" },
                    { label: "Tabelstruktur, data og felter", link: "/gc2/skemaindstillinger/database/tabelstruktur-data-og-felter" },
                    { label: "Privilegier og authentication", link: "/gc2/skemaindstillinger/database/privilegier-og-authentication" },
                    { label: "Editerbare lag", link: "/gc2/skemaindstillinger/database/editerbare-lag" },
                    { label: "Avancerede lagindstillinger", link: "/gc2/skemaindstillinger/database/avancerede-lagindstillinger" },
                    { label: "Søgeindeks", link: "/gc2/skemaindstillinger/database/soegeindeks" },
                    { label: "Tjenester og API", link: "/gc2/skemaindstillinger/database/tjenester-og-api" },
                    { label: "Tags", link: "/gc2/skemaindstillinger/database/tags" },
                    { label: "Meta", link: "/gc2/skemaindstillinger/database/meta" },
                  ],
                },
                {
                  label: "Kort",
                  collapsed: true,
                  items: [
                    { label: "Oversigt", link: "/gc2/skemaindstillinger/kort" },
                    { label: "Lagtræ og kortvisning", link: "/gc2/skemaindstillinger/kort/lagtrae-og-kortvisning" },
                    {
                      label: "Styling",
                      collapsed: false,
                      items: [
                        { label: "Sådan virker styling", link: "/gc2/skemaindstillinger/kort/styling" },
                        { label: "Class wizard", link: "/gc2/skemaindstillinger/kort/class-wizard" },
                        { label: "Klasser og udtryk", link: "/gc2/skemaindstillinger/kort/klasser-og-udtryk" },
                        { label: "Symboler", link: "/gc2/skemaindstillinger/kort/symboler" },
                        { label: "SVG- og billedsymboler", link: "/gc2/skemaindstillinger/kort/svg-og-billedsymboler" },
                        { label: "Labels", link: "/gc2/skemaindstillinger/kort/labels" },
                        { label: "QML-styling fra QGIS", link: "/gc2/skemaindstillinger/kort/qml-og-qgis-styling" },
                      ],
                    },
                    { label: "Lagindstillinger", link: "/gc2/skemaindstillinger/kort/lagindstillinger" },
                    { label: "Tile cache", link: "/gc2/skemaindstillinger/kort/tile-cache" },
                    { label: "Signaturforklaring", link: "/gc2/skemaindstillinger/kort/signaturforklaring" },
                    { label: "Redigering i kortet", link: "/gc2/skemaindstillinger/kort/redigering-i-kortet" },
                  ],
                },
                {
                  label: "Workflow",
                  collapsed: true,
                  items: [
                    { label: "Workflow", link: "/gc2/skemaindstillinger/workflow" },
                    { label: "Versionering", link: "/gc2/skemaindstillinger/workflow/versionering" },
                    { label: "Slå workflow til", link: "/gc2/skemaindstillinger/workflow/slaa-workflow-til" },
                    { label: "Roller og rettigheder", link: "/gc2/skemaindstillinger/workflow/roller-og-rettigheder" },
                    { label: "Godkend ændringer", link: "/gc2/skemaindstillinger/workflow/godkend-aendringer" },
                    { label: "Hvem kan se kladder?", link: "/gc2/skemaindstillinger/workflow/hvem-kan-se-kladder" },
                  ],
                },
                {
                  label: "Scheduler",
                  collapsed: true,
                  items: [
                    { label: "Scheduler", link: "/gc2/skemaindstillinger/scheduler" },
                    { label: "Opret et job", link: "/gc2/skemaindstillinger/scheduler/opret-et-job" },
                    { label: "Datakilder", link: "/gc2/skemaindstillinger/scheduler/datakilder" },
                    { label: "Sådan opdateres tabellen", link: "/gc2/skemaindstillinger/scheduler/saadan-opdateres-tabellen" },
                    { label: "Overvågning og fejlsøgning", link: "/gc2/skemaindstillinger/scheduler/overvaagning-og-fejlsoegning" },
                  ],
                },
              ],
            },
            {
              label: "Konfigurationer",
              collapsed: true,
              items: [
                { label: "Introduktion", link: "/gc2/konfigurationer" },
                { label: "Alle indstillinger", link: "/gc2/konfigurationer/alle-indstillinger" },
              ],
            },
            {
              label: "Teknik og drift",
              collapsed: true,
              items: [
                { label: "Installation og opstart", link: "/gc2/installation-og-opstart" },
                {
                  label: "Teknisk arkitektur og lagvisning",
                  collapsed: true,
                  items: [
                    { label: "Teknisk arkitektur", link: "/gc2/teknisk-arkitektur-og-lagvisning" },
                    { label: "Lagtyper i Vidi", link: "/gc2/teknisk-arkitektur-og-lagvisning/lagtyper-i-vidi" },
                    { label: "Tjenester", link: "/gc2/teknisk-arkitektur-og-lagvisning/tjenester" },
                    { label: "Konfiguration, filer og cache", link: "/gc2/teknisk-arkitektur-og-lagvisning/konfiguration-filer-og-cache" },
                  ],
                },
                {
                  label: "QGIS og eksterne datakilder",
                  collapsed: true,
                  items: [
                    { label: "Oversigt", link: "/gc2/qgis-og-eksterne-datakilder" },
                    { label: "Ret data i QGIS med WFS", link: "/gc2/qgis-og-eksterne-datakilder/ret-data-med-wfs" },
                    { label: "Vis lag i QGIS", link: "/gc2/qgis-og-eksterne-datakilder/vis-lag-i-qgis" },
                    { label: "Direkte adgang til databasen", link: "/gc2/qgis-og-eksterne-datakilder/direkte-adgang-til-databasen" },
                  ],
                },
                { label: "Serverkonfiguration", link: "/gc2/serverkonfiguration" },
                { label: "GC2's API'er", link: "/gc2/api" },
                { label: "Admin-drift og fejlsøgning", link: "/gc2/admin-drift-og-fejlsoegning" },
              ],
            },
          ],
        },
        {
          label: "Bidrag til dokumentationen",
          link: "/bidrag",
        },
      ],
      components: {
        Head: './src/components/Head.astro',
      },
    }),
    AutoImport({
      imports: [
        // Add global components:
        './src/components/Ref.astro',
         './src/components/MenuPath.astro',
         './src/components/Key.astro',
         './src/components/MediaPlaceholder.astro',
         './src/components/Figure.astro',
         './src/components/UiIcon.astro',
      ],
    }),
  ],
});
