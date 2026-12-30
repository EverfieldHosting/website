import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BUTTON_STYLES,
  COMPONENT_TYPES,
  DISCORD_FLAGS,
  EVERFIELD,
  buildEverfieldComponents,
  buildEverfieldMessage,
} from './embed-v2.js';

const ALLOWED_TYPES = new Set(Object.values(COMPONENT_TYPES));

function walk(components, visit, depth = 0) {
  for (const component of components) {
    visit(component, depth);
    if (Array.isArray(component.components)) walk(component.components, visit, depth + 1);
    // Accessories (Thumbnail, Button) are components too, just nested under `accessory`.
    if (component.accessory) walk([component.accessory], visit, depth + 1);
  }
}

test('message sets IS_COMPONENTS_V2 and omits legacy message fields', () => {
  const message = buildEverfieldMessage();

  assert.equal(message.flags, 32768);
  assert.equal(message.flags & DISCORD_FLAGS.IS_COMPONENTS_V2, DISCORD_FLAGS.IS_COMPONENTS_V2);
  for (const forbidden of ['content', 'embeds', 'poll', 'sticker_ids', 'components_v2']) {
    assert.equal(forbidden in message, false, `unexpected legacy field: ${forbidden}`);
  }
});

test('container uses Everfield accent color and contains the expected components', () => {
  const message = buildEverfieldMessage();
  const [container] = message.components;

  assert.equal(container.type, COMPONENT_TYPES.CONTAINER);
  assert.equal(container.accent_color, EVERFIELD.accentColor);
  assert.equal(container.accent_color.toString(16), '9be36f');

  const types = new Set();
  walk(message.components, (component) => types.add(component.type));

  for (const required of [
    COMPONENT_TYPES.CONTAINER,
    COMPONENT_TYPES.SECTION,
    COMPONENT_TYPES.TEXT_DISPLAY,
    COMPONENT_TYPES.THUMBNAIL,
    COMPONENT_TYPES.MEDIA_GALLERY,
    COMPONENT_TYPES.SEPARATOR,
    COMPONENT_TYPES.BUTTON,
  ]) {
    assert.ok(types.has(required), `missing component type ${required}`);
  }

  // Action Rows are not allowed alongside IS_COMPONENTS_V2.
  assert.equal(types.has(1), false);
});

test('every component is a valid V2 type and every URL is absolute HTTPS', () => {
  const message = buildEverfieldMessage();
  const urls = [];

  walk(message.components, (component) => {
    assert.ok(ALLOWED_TYPES.has(component.type), `unexpected component type ${component.type}`);

    if (component.media?.url) urls.push(component.media.url);
    if (component.accessory?.media?.url) urls.push(component.accessory.media.url);
    if (component.accessory?.url) urls.push(component.accessory.url);
    for (const item of component.items ?? []) {
      if (item.media?.url) urls.push(item.media.url);
    }

    if (component.type === COMPONENT_TYPES.SECTION) {
      assert.ok(component.components.length >= 1 && component.components.length <= 3);
      for (const child of component.components) {
        assert.equal(child.type, COMPONENT_TYPES.TEXT_DISPLAY);
      }
      assert.ok(
        [COMPONENT_TYPES.BUTTON, COMPONENT_TYPES.THUMBNAIL].includes(component.accessory?.type),
      );
    }

    if (component.type === COMPONENT_TYPES.BUTTON) {
      assert.equal(component.style, BUTTON_STYLES.LINK);
      assert.ok(component.label.length >= 1);
    }

    if (component.type === COMPONENT_TYPES.TEXT_DISPLAY) {
      assert.ok(component.content.length >= 1 && component.content.length <= 4000);
    }

    if (component.type === COMPONENT_TYPES.SEPARATOR) {
      assert.ok([true, false].includes(component.divider));
      assert.ok([1, 2].includes(component.spacing));
    }
  });

  assert.ok(urls.length >= 4);
  for (const url of urls) {
    assert.match(url, /^https:\/\/[^\s]+$/, `not an absolute HTTPS URL: ${url}`);
  }

  assert.ok(urls.includes('https://everfields.xyz/og-image.png'));
  assert.ok(urls.includes('https://everfields.xyz/discord-icon.png'));
  assert.ok(urls.includes(EVERFIELD.panelUrl));
  assert.ok(urls.includes(EVERFIELD.discordUrl));
});

test('site URL override is normalized and used for hosted media', () => {
  const components = buildEverfieldComponents({ siteUrl: 'https://staging.everfields.xyz///' });
  const urls = [];
  walk(components, (component) => {
    if (component.media?.url) urls.push(component.media.url);
    if (component.accessory?.media?.url) urls.push(component.accessory.media.url);
    for (const item of component.items ?? []) {
      if (item.media?.url) urls.push(item.media.url);
    }
  });

  assert.deepEqual([...new Set(urls)].sort(), [
    'https://staging.everfields.xyz/discord-icon.png',
    'https://staging.everfields.xyz/og-image.png',
  ]);
});
