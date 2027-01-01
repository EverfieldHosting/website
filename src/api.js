// Minimal API client for the Everfield backend (Cloudflare Worker).
// Always sends cookies (HttpOnly session) and parses the { ok, ... } envelope.

export const API_BASE =
  (import.meta.env && import.meta.env.VITE_API_URL) || 'https://api.everfields.xyz';

async function parseEnvelope(res) {
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  if (!res.ok) {
    const err = new Error((data && data.message) || `Request failed (${res.status})`);
    err.status = res.status;
    err.code = data && data.error;
    err.details = data && data.details;
    err.data = data;
    throw err;
  }
  return data;
}

export function apiGet(path) {
  return fetch(`${API_BASE}${path}`, {
    method: 'GET',
    credentials: 'include',
    headers: { Accept: 'application/json' },
  }).then(parseEnvelope);
}

export function apiPost(path, body) {
  return fetch(`${API_BASE}${path}`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      // CSRF: backend only accepts POSTs from the site origin.
      Origin: window.location.origin,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  }).then(parseEnvelope);
}

export function loginUrl() {
  return `${API_BASE}/auth/discord`;
}
