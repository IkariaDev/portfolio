import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const distIndexPath = path.join(distDir, 'index.html');
const ssrDir = path.join(rootDir, 'dist-ssr');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

const SITE = 'https://ilias.ikaria.dev';
const buildDate = new Date().toISOString().slice(0, 10);

// Template einmal einlesen – es dient für alle Routen als Grundlage.
const template = fs.readFileSync(distIndexPath, 'utf-8');
if (!template.includes('<!--ssr-outlet-->')) {
  throw new Error('Could not find <!--ssr-outlet--> placeholder in dist/index.html');
}

const { render } = await import(pathToFileURL(ssrEntryPath).href);
const { pages } = await import(pathToFileURL(path.join(rootDir, 'src', 'content', 'pages.js')).href);

// ---- Helfer -----------------------------------------------------------

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function replaceTag(html, regex, replacement) {
  if (!regex.test(html)) throw new Error(`Tag not found: ${regex}`);
  return html.replace(regex, replacement);
}

function setMeta(html, attr, key, value) {
  const re = new RegExp(`<meta ${attr}="${key}" content="[^"]*"\\s*/>`);
  return replaceTag(html, re, `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`);
}

function applyHead(html, page, isHome) {
  const url = `${SITE}${page.path}`;
  let out = html;

  out = replaceTag(out, /<title>[^<]*<\/title>/, `<title>${escapeHtml(page.title)}</title>`);
  out = setMeta(out, 'name', 'description', page.description);
  out = setMeta(out, 'property', 'og:title', page.title);
  out = setMeta(out, 'property', 'og:description', page.description);
  out = setMeta(out, 'property', 'og:url', url);
  out = setMeta(out, 'name', 'twitter:title', page.title);
  out = setMeta(out, 'name', 'twitter:description', page.description);
  out = setMeta(out, 'name', 'twitter:url', url);
  out = replaceTag(out, /<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${url}" />`);

  if (page.image) {
    out = setMeta(out, 'property', 'og:image', `${SITE}${page.image}`);
    out = setMeta(out, 'name', 'twitter:image', `${SITE}${page.image}`);
  }

  // JSON-LD: Startseite behält ihren Graphen, Unterseiten bekommen einen eigenen
  if (!isHome) {
    const graph = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${SITE}/#website`,
          url: `${SITE}/`,
          name: 'Ilias Kapusta Portfolio',
          inLanguage: 'de-AT',
          publisher: { '@id': `${SITE}/#person` }
        },
        {
          '@type': 'Person',
          '@id': `${SITE}/#person`,
          name: 'Ilias Kapusta',
          alternateName: ['IkariaDev'],
          url: `${SITE}/`,
          jobTitle: 'Entwickler & Creator',
          sameAs: ['https://github.com/IkariaDev', 'https://www.youtube.com/@ikariagames']
        },
        {
          '@type': page.section === 'blog' ? 'BlogPosting' : 'WebPage',
          '@id': `${url}#article`,
          url,
          headline: page.h1,
          name: page.title,
          description: page.description,
          datePublished: page.date,
          dateModified: buildDate,
          inLanguage: 'de-AT',
          author: { '@id': `${SITE}/#person` },
          publisher: { '@id': `${SITE}/#person` },
          isPartOf: { '@id': `${SITE}/#website` },
          mainEntityOfPage: url,
          keywords: (page.tags || []).join(', '),
          ...(page.hero ? { image: `${SITE}${page.hero}` } : {})
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${url}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Startseite', item: `${SITE}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: page.section === 'blog' ? 'Notizen' : 'Projekte',
              item: `${SITE}/#${page.section === 'blog' ? 'about' : 'projects'}`
            },
            { '@type': 'ListItem', position: 3, name: page.title, item: url }
          ]
        }
      ]
    };
    out = replaceTag(
      out,
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">\n${JSON.stringify(graph, null, 2)}\n    </script>`
    );
  }

  return out.replaceAll('@@BUILD_DATE@@', buildDate);
}

function writeRoute(routePath, html) {
  const relative = routePath === '/' ? 'index.html' : path.join(routePath.replace(/^\//, ''), 'index.html');
  const target = path.join(distDir, relative);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html, 'utf-8');
  return path.relative(distDir, target);
}

// ---- Rendern ---------------------------------------------------------

const homePage = {
  path: '/',
  title: 'Ilias Kapusta | Portfolio aus Niederösterreich, Österreich',
  description:
    'Offizielles Portfolio von Ilias Kapusta aus Niederösterreich, Österreich. Einblicke in Webentwicklung, App-Prototypen, Server-Hosting und Medienprojekte.',
  image: '/images/opengraph-preview.png'
};

const all = [homePage, ...pages.map((p) => ({ ...p, image: p.hero || homePage.image }))];
const written = [];

for (const page of all) {
  const isHome = page.path === '/';
  const appHtml = render(page.path);
  if (!appHtml || appHtml.length < 500) {
    throw new Error(`Rendering of ${page.path} produced almost no HTML (${appHtml?.length} bytes)`);
  }
  const withContent = template.replace('<!--ssr-outlet-->', appHtml);
  const withHead = applyHead(withContent, page, isHome);
  if (withHead.includes('@@BUILD_DATE@@') || withHead.includes('<!--ssr-outlet-->')) {
    throw new Error(`Placeholders were not replaced for ${page.path}`);
  }
  written.push(writeRoute(page.path, withHead));
}

// ---- Sitemap --------------------------------------------------------

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all
  .map(
    (p) => `  <url>
    <loc>${SITE}${p.path}</loc>
    <lastmod>${buildDate}</lastmod>
    <changefreq>${p.path === '/' ? 'monthly' : 'yearly'}</changefreq>
    <priority>${p.path === '/' ? '1.0' : '0.7'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf-8');

// ---- 404 für GitHub Pages -------------------------------------------
// Eigene, schlanke Seite statt einer Kopie der Startseite (vermeidet Soft-404).

const notFound = `<!doctype html>
<html lang="de-AT">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>Seite nicht gefunden | Ilias Kapusta</title>
    <style>
      :root { color-scheme: dark; }
      body {
        margin: 0; min-height: 100vh; display: grid; place-items: center;
        background: #121212; color: #f0f0f0;
        font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
        text-align: center; padding: 24px;
      }
      p.kicker { font-size: 12px; letter-spacing: .18em; text-transform: uppercase; color: rgba(240,240,240,.5); margin: 0 0 14px; }
      h1 { font-size: clamp(32px, 7vw, 64px); margin: 0 0 12px; text-transform: uppercase; letter-spacing: -.01em; }
      p.lead { color: rgba(240,240,240,.65); margin: 0 0 28px; }
      a { display: inline-block; background: #e0f11f; color: #121212; text-decoration: none;
          font-weight: 700; padding: 12px 24px; border-radius: 999px; }
    </style>
  </head>
  <body>
    <main>
      <p class="kicker">404</p>
      <h1>Seite nicht gefunden</h1>
      <p class="lead">Diese Adresse gibt es nicht (mehr).</p>
      <a href="/">Zur Startseite</a>
    </main>
  </body>
</html>
`;
fs.writeFileSync(path.join(distDir, '404.html'), notFound, 'utf-8');

fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`Pre-rendered ${written.length} routes (build date ${buildDate}):`);
written.forEach((f) => console.log(`  dist/${f.split(path.sep).join('/')}`));
