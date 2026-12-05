import { jsonResponse } from '../_lib/coral.js';

export async function onRequestGet() {
  return jsonResponse({
    ok: true,
    service: 'coral-fish-guide',
    database: 'general-db',
    status: 'ok',
    timestamp: Date.now(),
  });
}
