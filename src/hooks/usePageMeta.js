import { useEffect } from 'react';
import { LEGAL_DOCUMENTS } from '../content/legal';

const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://everfields.xyz')
  .trim()
  .replace(/\/+$/, '');

const HOME_TITLE = 'Everfield';
const HOME_DESCRIPTION =
  'Everfield is free game server hosting with a clean control panel, live console and total control. Get your server now.';

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setCanonical(href) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

/**
 * Keeps the document title, description, canonical URL, and social metadata in
 * sync with the active route.
 *
 * @param {'terms' | 'privacy' | null} section
 */
export default function usePageMeta(section) {
  useEffect(() => {
    const doc = section ? LEGAL_DOCUMENTS[section] : null;
    const title = doc ? `${doc.label} — ${HOME_TITLE}` : HOME_TITLE;
    const description = doc ? doc.description : HOME_DESCRIPTION;
    const path = doc ? doc.path : '/';
    const url = `${SITE_URL}${path === '/' ? '/' : path}`;

    document.title = title;

    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setCanonical(url);
  }, [section]);
}
