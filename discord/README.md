# Everfield Discord integration

Everfield uses two separate Discord mechanisms:

| Purpose | Mechanism | Where |
| --- | --- | --- |
| Link previews when an Everfield URL is pasted in Discord | Open Graph + Twitter Card meta tags | `index.html`, images in `public/` |
| Messages sent by the Everfield bot / webhook | Discord Components V2 (`IS_COMPONENTS_V2`) | `discord/embed-v2.js` |

## 1. Link previews (Open Graph)

Discord's crawler reads the static HTML in `index.html`:

- `og:title`, `og:description`, `og:url`, `og:site_name`, `og:type`, `og:locale`
- `og:image` (`https://everfields.xyz/og-image.png`, 1200×630) with dimensions and alt text
- `twitter:card=summary_large_image` and matching `twitter:*` tags

`%SITE_URL%` is replaced at dev/build time by `vite.config.js` using the
`VITE_SITE_URL` environment variable (default: `https://everfields.xyz`). See
`.env.example`.

## 2. Components V2 messages

There is no bot process in this repository, so nothing sends Discord messages
automatically. `discord/embed-v2.js` is the ready-to-use payload builder for an
existing bot or webhook integration.

```js
import { buildEverfieldMessage } from './discord/embed-v2.js';

await fetch(`https://discord.com/api/v10/channels/${channelId}/messages`, {
  method: 'POST',
  headers: {
    Authorization: `Bot ${process.env.DISCORD_BOT_TOKEN}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(buildEverfieldMessage()),
});
```

The payload:

- sets `flags: 32768` (`1 << 15`, `IS_COMPONENTS_V2`)
- has no legacy `content`, `embeds`, `poll` or `sticker_ids` fields
- uses only Components V2 types: Container, Section, Text Display, Thumbnail,
  Media Gallery, Separator and link Button
- uses the Everfield green (`#9be36f`) as the container accent color
- uses only copy and links from the website (`https://panel.everfields.xyz/`,
  `https://discord.gg/T76DDMyCAg`, `https://everfields.xyz/og-image.png`,
  `https://everfields.xyz/discord-icon.png`)

For webhooks, send the same JSON body to the webhook URL with `?wait=true` if
you need the created message back. Do not add `content` or `embeds` to the
body — Discord rejects legacy fields on Components V2 messages.

### Commands

```bash
npm run discord:payload   # print the JSON payload (uses VITE_SITE_URL if set)
npm test                  # validate the Components V2 payload structure
```
