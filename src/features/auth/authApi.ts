import { CloudAccountDoc, AuthResult, AuthCredentials } from './authTypes';
import { normalizeUsername } from './authCrypto';
import { UserProfile } from '../user-profiles/types';

const TIMEOUT_MS = 8000;

const fetchWithTimeout = async (url: string, options: RequestInit): Promise<Response> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeoutId);
  }
};

export const registerAccount = async (
  creds: AuthCredentials,
  initialProfiles: UserProfile[],
  activeProfileId: string
): Promise<AuthResult> => {
  const cleanUsername = normalizeUsername(creds.username);
  if (cleanUsername.length < 3) {
    return { ok: false, error: 'Username must be at least 3 alphanumeric characters' };
  }
  if (creds.password.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters long' };
  }

  try {
    const res = await fetchWithTimeout('/api/accounts/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        username: cleanUsername,
        password: creds.password,
        profiles: initialProfiles,
        activeProfileId,
      }),
    });

    const data = await res.json().catch(() => null);
    if (res.ok && data?.ok && data.account) {
      return { ok: true, account: data.account, token: data.token };
    }
    return { ok: false, error: data?.error || `Registration failed (HTTP ${res.status})` };
  } catch (err: any) {
    return { ok: false, error: err.message || 'Network error during registration' };
  }
};

export const loginAccount = async (creds: AuthCredentials): Promise<AuthResult> => {
  const cleanUsername = normalizeUsername(creds.username);
  if (!cleanUsername || !creds.password) {
    return { ok: false, error: 'Please enter both username and password' };
  }

  try {
    const res = await fetchWithTimeout('/api/accounts/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        username: cleanUsername,
        password: creds.password,
      }),
    });

    const data = await res.json().catch(() => null);
    if (res.ok && data?.ok && data.account) {
      return { ok: true, account: data.account, token: data.token };
    }
    return { ok: false, error: data?.error || `Login failed (HTTP ${res.status})` };
  } catch (err: any) {
    return { ok: false, error: err.message || 'Network error during login' };
  }
};

export const saveAccountCloudProfiles = async (
  account: CloudAccountDoc,
  profiles: UserProfile[],
  activeProfileId: string,
  token: string = ''
): Promise<boolean> => {
  if (!token) return false;
  try {
    const res = await fetchWithTimeout('/api/accounts/profiles', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        username: account.username,
        profiles,
        activeProfileId,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
};
