import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { LEGAL_DOCUMENTS } from './src/content/legal.js';

export const DEFAULT_SITE_URL = 'https://everfields.xyz';

/**
 * Replaces the %SITE_URL% placeholder in index.html with the public origin of
 * the site so canonical and Open Graph URLs are always absolute.
 */
function siteUrlPlugin(siteUrl) {
  return {
    name: 'everfield-site-url',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace(/%SITE_URL%/g, siteUrl);
      },
    },
  };
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function applyRouteMeta(html, siteUrl, { title, description, path }) {
  const url = `${siteUrl}${path}`;
  const safeTitle = escapeHtml(title);
  const safeDescription = escapeHtml(description);

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${safeDescription}" />`,
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${url}" />`,
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${safeDescription}" />`,
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${url}" />`,
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${safeDescription}" />`,
    );
}

/**
 * Emits static HTML entry points for the legal routes so crawlers and link
 * previews receive the correct title, description, canonical, and Open Graph
 * tags before client-side JavaScript runs.
 */
function routeMetaPlugin(siteUrl) {
  const routes = [
    { dir: 'terms', doc: LEGAL_DOCUMENTS.terms },
    { dir: 'privacy', doc: LEGAL_DOCUMENTS.privacy },
    { dir: 'legal', doc: LEGAL_DOCUMENTS.privacy },
    { dir: path.join('legal', 'terms'), doc: LEGAL_DOCUMENTS.terms },
    { dir: path.join('legal', 'privacy'), doc: LEGAL_DOCUMENTS.privacy },
  ];

  return {
    name: 'everfield-route-meta',
    apply: 'build',
    closeBundle() {
      const outDir = path.resolve(process.cwd(), 'dist');
      const indexPath = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const baseHtml = fs.readFileSync(indexPath, 'utf8');

      for (const { dir, doc } of routes) {
        const html = applyRouteMeta(baseHtml, siteUrl, {
          title: `${doc.label} — Everfield`,
          description: doc.description,
          path: doc.path,
        });
        const targetDir = path.join(outDir, dir);
        fs.mkdirSync(targetDir, { recursive: true });
        fs.writeFileSync(path.join(targetDir, 'index.html'), html);
        fs.writeFileSync(path.join(outDir, `${dir}.html`), html);
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (env.VITE_SITE_URL || DEFAULT_SITE_URL).trim().replace(/\/+$/, '');

  return {
    plugins: [react(), tailwindcss(), siteUrlPlugin(siteUrl), routeMetaPlugin(siteUrl)],
  };
});
