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
fs.writeFileSync(distIndexPath, finalHtml, 'utf-8');
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`Pre-rendered dist/index.html (${appHtml.length} bytes of HTML injected)`);
