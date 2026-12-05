import { APP_ID, SHARED_USER_ID, jsonResponse, safeParseJson } from '../../_lib/coral.js';

const COLLECTION = 'coral_fish_users';

export async function onRequest({ request, env, params }) {
  try {
    const idParts = Array.isArray(params.id)
      ? params.id
      : params.id
      ? [params.id]
      : [];
    const profileId = idParts.length > 0 ? decodeURIComponent(idParts.join('/')) : null;
    const method = request.method;
    const url = new URL(request.url);

    // LIST PROFILES
    if (!profileId && method === 'GET') {
      const limit = Math.min(Math.max(parseInt(url.searchParams.get('limit') || '50', 10) || 50, 1), 200);
      const offset = Math.max(parseInt(url.searchParams.get('offset') || '0', 10) || 0, 0);

      const rows = await env.DB.prepare(
        `SELECT record_key, data, updated_at
         FROM app_records
         WHERE app_id = ?1 AND user_id = ?2 AND collection = ?3
         ORDER BY updated_at DESC LIMIT ?4 OFFSET ?5`
      )
        .bind(APP_ID, SHARED_USER_ID, COLLECTION, limit, offset)
        .all();

      const results = (rows.results || []).map((r) => ({
        key: r.record_key,
        id: r.record_key,
        data: safeParseJson(r.data),
        updatedAt: r.updated_at,
      }));

      return jsonResponse({
        ok: true,
        collection: COLLECTION,
        count: results.length,
        results,
      });
    }

    // GET SINGLE PROFILE
    if (profileId && method === 'GET') {
      const row = await env.DB.prepare(
        `SELECT record_key, data, updated_at
         FROM app_records
         WHERE app_id = ?1 AND user_id = ?2 AND collection = ?3 AND record_key = ?4`
      )
        .bind(APP_ID, SHARED_USER_ID, COLLECTION, profileId)
        .first();

      if (!row) {
        return jsonResponse({ ok: false, error: 'Profile not found' }, 404);
      }

      return jsonResponse({
        ok: true,
        id: row.record_key,
        key: row.record_key,
        data: safeParseJson(row.data),
        updatedAt: row.updated_at,
      });
    }

    // UPSERT SINGLE PROFILE
    if (profileId && (method === 'PUT' || method === 'POST')) {
      const body = await request.json().catch(() => undefined);
      if (body === undefined) {
        return jsonResponse({ ok: false, error: 'Request body must be valid JSON' }, 400);
      }

      const now = Date.now();
      await env.DB.prepare(
        `INSERT INTO app_records (app_id, user_id, collection, record_key, data, created_at, updated_at, updated_by)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?6, 'coral_pages_fn')
         ON CONFLICT(app_id, user_id, collection, record_key)
         DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at, updated_by = excluded.updated_by`
      )
        .bind(APP_ID, SHARED_USER_ID, COLLECTION, profileId, JSON.stringify(body), now)
        .run();

      return jsonResponse({ ok: true, id: profileId, data: body, updatedAt: now });
    }

    // DELETE SINGLE PROFILE
    if (profileId && method === 'DELETE') {
      await env.DB.prepare(
        `DELETE FROM app_records
         WHERE app_id = ?1 AND user_id = ?2 AND collection = ?3 AND record_key = ?4`
      )
        .bind(APP_ID, SHARED_USER_ID, COLLECTION, profileId)
        .run();

      return jsonResponse({ ok: true, id: profileId, deleted: true });
    }

    return jsonResponse({ ok: false, error: 'Method not supported' }, 405);
  } catch (err) {
    return jsonResponse({ ok: false, error: err?.message || 'Profile API error' }, 500);
  }
}
