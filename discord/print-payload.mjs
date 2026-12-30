import { buildEverfieldMessage } from './embed-v2.js';

const siteUrl = process.env.VITE_SITE_URL?.trim() || undefined;
process.stdout.write(`${JSON.stringify(buildEverfieldMessage(siteUrl ? { siteUrl } : undefined), null, 2)}\n`);
