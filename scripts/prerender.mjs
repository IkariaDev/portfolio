import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distIndexPath = path.join(rootDir, 'dist', 'index.html');
const ssrDir = path.join(rootDir, 'dist-ssr');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

const template = fs.readFileSync(distIndexPath, 'utf-8');
const { render } = await import(pathToFileURL(ssrEntryPath).href);
const appHtml = render();

if (!template.includes('<!--ssr-outlet-->')) {
  throw new Error('Could not find <!--ssr-outlet--> placeholder in dist/index.html');
}

const finalHtml = template.replace('<!--ssr-outlet-->', appHtml);
const buildDate = new Date().toISOString().slice(0, 10);
const stampedHtml = finalHtml.replaceAll('@@BUILD_DATE@@', buildDate);
fs.writeFileSync(distIndexPath, stampedHtml, 'utf-8');
fs.rmSync(ssrDir, { recursive: true, force: true });

// Sitemap-Lastmod auf das Build-Datum setzen, damit Crawler echte Änderungen sehen
const sitemapPath = path.join(rootDir, 'dist', 'sitemap.xml');
if (fs.existsSync(sitemapPath)) {
  const sitemap = fs.readFileSync(sitemapPath, 'utf-8');
  fs.writeFileSync(
    sitemapPath,
    sitemap.replace(/<lastmod>[^<]+<\/lastmod>/g, `<lastmod>${buildDate}</lastmod>`),
    'utf-8'
  );
}

if (stampedHtml.includes('@@BUILD_DATE@@')) {
  throw new Error('Placeholder @@BUILD_DATE@@ was not replaced');
}

console.log(
  `Pre-rendered dist/index.html (${appHtml.length} bytes of HTML injected, build date ${buildDate})`
);
