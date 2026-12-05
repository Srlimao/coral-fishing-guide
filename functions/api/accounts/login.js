import {
  APP_ID,
  SHARED_USER_ID,
  computeSessionToken,
  hashPassword,
  jsonResponse,
  normalizeUsername,
  safeEqual,
  safeParseJson,
  sanitizeAccount,
} from '../../_lib/coral.js';

const COLLECTION = 'coral_fish_accounts';

export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return jsonResponse({ ok: false, error: 'Invalid JSON request body' }, 400);
    }

    const cleanUsername = normalizeUsername(body.username);
    const password = String(body.password || '');

    if (!cleanUsername || !password) {
      return jsonResponse({ ok: false, error: 'Please enter both username and password' }, 400);
    }

    const recordKey = `account_${cleanUsername}`;
    const row = await env.DB.prepare(
      `SELECT data FROM app_records
       WHERE app_id = ?1 AND user_id = ?2 AND collection = ?3 AND record_key = ?4`
    )
      .bind(APP_ID, SHARED_USER_ID, COLLECTION, recordKey)
      .first();

    if (!row) {
      return jsonResponse(
        { ok: false, error: 'Account not found. Please check your username or register.' },
        404
      );
    }

    const accountDoc = safeParseJson(row.data);
    if (!accountDoc || !accountDoc.passwordHash || !accountDoc.salt) {
      return jsonResponse({ ok: false, error: 'Corrupted account data on server' }, 500);
    }

    const computedHash = await hashPassword(password, accountDoc.salt);
    if (!safeEqual(computedHash, accountDoc.passwordHash)) {
      return jsonResponse({ ok: false, error: 'Incorrect password. Please try again.' }, 401);
    }

    const token = await computeSessionToken(cleanUsername, accountDoc.passwordHash, env);
    return jsonResponse({ ok: true, account: sanitizeAccount(accountDoc), token });
  } catch (err) {
    return jsonResponse({ ok: false, error: err?.message || 'Login error' }, 500);
  }
}
