import {
  APP_ID,
  SHARED_USER_ID,
  computeSessionToken,
  generateSalt,
  hashPassword,
  jsonResponse,
  normalizeUsername,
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

    if (cleanUsername.length < 3) {
      return jsonResponse({ ok: false, error: 'Username must be at least 3 alphanumeric characters' }, 400);
    }
    if (password.length < 6) {
      return jsonResponse({ ok: false, error: 'Password must be at least 6 characters long' }, 400);
    }

    const recordKey = `account_${cleanUsername}`;
    const existing = await env.DB.prepare(
      `SELECT 1 FROM app_records
       WHERE app_id = ?1 AND user_id = ?2 AND collection = ?3 AND record_key = ?4`
    )
      .bind(APP_ID, SHARED_USER_ID, COLLECTION, recordKey)
      .first();

    if (existing) {
      return jsonResponse(
        { ok: false, error: 'Username is already taken. Please choose another or log in.' },
        409
      );
    }

    const salt = generateSalt();
    const passwordHash = await hashPassword(password, salt);
    const now = Date.now();

    const accountDoc = {
      username: cleanUsername,
      passwordHash,
      salt,
      createdAt: now,
      updatedAt: now,
      profiles: Array.isArray(body.profiles) ? body.profiles : [],
      activeProfileId: String(body.activeProfileId || ''),
    };

    await env.DB.prepare(
      `INSERT INTO app_records (app_id, user_id, collection, record_key, data, created_at, updated_at, updated_by)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?6, ?7)`
    )
      .bind(APP_ID, SHARED_USER_ID, COLLECTION, recordKey, JSON.stringify(accountDoc), now, cleanUsername)
      .run();

    const token = await computeSessionToken(cleanUsername, passwordHash, env);
    return jsonResponse({ ok: true, account: sanitizeAccount(accountDoc), token }, 201);
  } catch (err) {
    return jsonResponse({ ok: false, error: err?.message || 'Registration error' }, 500);
  }
}
