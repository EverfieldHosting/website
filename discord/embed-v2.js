/**
 * Everfield — Discord Components V2 message builders.
 *
 * These payloads are meant for actual Discord messages sent by a bot or
 * webhook (`POST /channels/{channel.id}/messages` or executing a webhook).
 * Link previews on the website are handled separately by the Open Graph and
 * Twitter meta tags in `index.html`.
 *
 * Components V2 reference:
 * https://discord.com/developers/docs/components/using-message-components
 *
 * A Components V2 message sets `flags: 1 << 15` (IS_COMPONENTS_V2) and must
 * not include legacy `content`, `embeds`, `poll`, `sticker_ids` or `components`
 * that use Action Rows. All copy and links below come from the Everfield site.
 */

export const DISCORD_FLAGS = Object.freeze({
  IS_COMPONENTS_V2: 1 << 15, // 32768
});

export const COMPONENT_TYPES = Object.freeze({
  BUTTON: 2,
  SECTION: 9,
  TEXT_DISPLAY: 10,
  THUMBNAIL: 11,
  MEDIA_GALLERY: 12,
  SEPARATOR: 14,
  CONTAINER: 17,
});

export const BUTTON_STYLES = Object.freeze({
  LINK: 5,
});

export const SEPARATOR_SPACING = Object.freeze({
  SMALL: 1,
  LARGE: 2,
});

/** Brand facts and copy taken from the live Everfield website. */
export const EVERFIELD = Object.freeze({
  name: 'Everfield',
  title: 'Everfield — Free Game Server Hosting',
  tagline: 'Get your server now. Free, forever.',
  description:
    'Everfield is free game server hosting with a clean control panel, live console and total control. Get your server now.',
  siteUrl: 'https://everfields.xyz',
  panelUrl: 'https://panel.everfields.xyz/',
  discordUrl: 'https://discord.gg/T76DDMyCAg',
  accentColor: 0x9be36f, // Everfield green used for "Free, forever."
  images: Object.freeze({
    card: '/og-image.png', // 1200x630 social card
    icon: '/discord-icon.png', // 512x512 raven mark
  }),
});

function normalizeSiteUrl(siteUrl = EVERFIELD.siteUrl) {
  return String(siteUrl).trim().replace(/\/+$/, '');
}

function absoluteUrl(pathOrUrl, siteUrl) {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${siteUrl}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

/**
 * Builds the Components V2 component tree for an Everfield showcase message.
 *
 * @param {{ siteUrl?: string }} [options]
 * @returns {Array<object>} The `components` array for a Discord message.
 */
export function buildEverfieldComponents({ siteUrl = EVERFIELD.siteUrl } = {}) {
  const origin = normalizeSiteUrl(siteUrl);
  const cardUrl = absoluteUrl(EVERFIELD.images.card, origin);
  const iconUrl = absoluteUrl(EVERFIELD.images.icon, origin);

  return [
    {
      type: COMPONENT_TYPES.CONTAINER,
      accent_color: EVERFIELD.accentColor,
      spoiler: false,
      components: [
        // Heading + raven thumbnail
        {
          type: COMPONENT_TYPES.SECTION,
          components: [
            {
              type: COMPONENT_TYPES.TEXT_DISPLAY,
              content: `## Everfield — Free Game Server Hosting\nGet your server now. **Free, forever.**`,
            },
          ],
          accessory: {
            type: COMPONENT_TYPES.THUMBNAIL,
            media: { url: iconUrl },
            description: 'Everfield raven logo',
            spoiler: false,
          },
        },
        // Short description
        {
          type: COMPONENT_TYPES.TEXT_DISPLAY,
          content:
            'Free game server hosting with a clean control panel, live console and total control.',
        },
        // Divider
        {
          type: COMPONENT_TYPES.SEPARATOR,
          divider: true,
          spacing: SEPARATOR_SPACING.LARGE,
        },
        // Link preview card rendered as a media gallery
        {
          type: COMPONENT_TYPES.MEDIA_GALLERY,
          items: [
            {
              media: { url: cardUrl },
              description:
                'Everfield — Get your server now. Free, forever. Free game server hosting with a clean control panel, live console and total control.',
              spoiler: false,
            },
          ],
        },
        {
          type: COMPONENT_TYPES.SEPARATOR,
          divider: true,
          spacing: SEPARATOR_SPACING.SMALL,
        },
        // Panel call to action
        {
          type: COMPONENT_TYPES.SECTION,
          components: [
            {
              type: COMPONENT_TYPES.TEXT_DISPLAY,
              content:
                '**Get your server now.**\nGet your game server in minutes with a clean control panel, live console and total control.',
            },
          ],
          accessory: {
            type: COMPONENT_TYPES.BUTTON,
            style: BUTTON_STYLES.LINK,
            label: 'Open the panel',
            url: EVERFIELD.panelUrl,
          },
        },
        // Community call to action
        {
          type: COMPONENT_TYPES.SECTION,
          components: [
            {
              type: COMPONENT_TYPES.TEXT_DISPLAY,
              content:
                '**Join the community.**\nGet support and connect with Everfield on Discord.',
            },
          ],
          accessory: {
            type: COMPONENT_TYPES.BUTTON,
            style: BUTTON_STYLES.LINK,
            label: 'Join Discord',
            url: EVERFIELD.discordUrl,
          },
        },
      ],
    },
  ];
}

/**
 * Builds a complete message payload for creating/editing a Discord message or
 * executing a webhook with Components V2.
 *
 * @param {{ siteUrl?: string }} [options]
 * @returns {{ flags: number, components: Array<object> }}
 */
export function buildEverfieldMessage({ siteUrl = EVERFIELD.siteUrl } = {}) {
  return {
    flags: DISCORD_FLAGS.IS_COMPONENTS_V2,
    components: buildEverfieldComponents({ siteUrl }),
  };
}

export default buildEverfieldMessage;
