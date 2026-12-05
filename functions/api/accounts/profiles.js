import {
  APP_ID,
  SHARED_USER_ID,
  computeSessionToken,
  jsonResponse,
  normalizeUsername,
  safeEqual,
  safeParseJson,
  sanitizeAccount,
} from '../../_lib/coral.js';

const COLLECTION = 'coral_fish_accounts';

async function handleSync({ request, env }) {
  try {
    const authHeader = request.headers.get('Authorization') || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!token) {
      return jsonResponse({ ok: false, error: 'Authorization Bearer token required' }, 401);
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return jsonResponse({ ok: false, error: 'Invalid JSON request body' }, 400);
    }

    const cleanUsername = normalizeUsername(body.username);
    if (!cleanUsername || !Array.isArray(body.profiles)) {
      return jsonResponse({ ok: false, error: 'Valid username and profiles array are required' }, 400);
    }

    const recordKey = `account_${cleanUsername}`;
    const row = await env.DB.prepare(
      `SELECT data, created_at FROM app_records
       WHERE app_id = ?1 AND user_id = ?2 AND collection = ?3 AND record_key = ?4`
    )
      .bind(APP_ID, SHARED_USER_ID, COLLECTION, recordKey)
      .first();

    if (!row) {
      return jsonResponse({ ok: false, error: 'Account not found' }, 404);
    }

    const existingDoc = safeParseJson(row.data);
    if (!existingDoc || !existingDoc.passwordHash) {
      return jsonResponse({ ok: false, error: 'Corrupted account data on server' }, 500);
    }

    const expectedToken = await computeSessionToken(cleanUsername, existingDoc.passwordHash, env);
    if (!safeEqual(token, expectedToken)) {
      return jsonResponse({ ok: false, error: 'Invalid or expired session token' }, 401);
    }

    const now = Date.now();
    const updatedDoc = {
      ...existingDoc,
      profiles: body.profiles,
      activeProfileId: String(body.activeProfileId || existingDoc.activeProfileId || ''),
      updatedAt: now,
    };

    await env.DB.prepare(
      `UPDATE app_records
       SET data = ?1, updated_at = ?2, updated_by = ?3
       WHERE app_id = ?4 AND user_id = ?5 AND collection = ?6 AND record_key = ?7`
    )
      .bind(JSON.stringify(updatedDoc), now, cleanUsername, APP_ID, SHARED_USER_ID, COLLECTION, recordKey)
      .run();

    return jsonResponse({ ok: true, account: sanitizeAccount(updatedDoc) });
  } catch (err) {
    return jsonResponse({ ok: false, error: err?.message || 'Profile sync error' }, 500);
  }
}

export const onRequestPut = handleSync;
export const onRequestPost = handleSync;
