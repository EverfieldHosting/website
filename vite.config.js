import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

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

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (env.VITE_SITE_URL || DEFAULT_SITE_URL).trim().replace(/\/+$/, '');

  return {
    plugins: [react(), tailwindcss(), siteUrlPlugin(siteUrl)],
  };
});
