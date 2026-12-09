import { parseImportedProgress } from '../store/progressStore';
import { ProgressState } from '../types';

const DRIVE_FILE_NAME = 'lunde-norsk-progress.json';
const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.file';
const CLIENT_ID_STORAGE_KEY = 'lunde_gdrive_client_id';
const CONNECTED_FLAG_KEY = 'lunde_gdrive_connected';

/**
 * Optional built-in OAuth Client ID (we can bake yours in here once created,
 * so every device gets Google Drive sync automatically without typing anything).
 */
export const DEFAULT_GOOGLE_CLIENT_ID =
  '1040981639737-d8p6opg15jok1c7kmu78uoec7s4otd9f.apps.googleusercontent.com';

interface TokenResponse {
  access_token?: string;
  expires_in?: number;
  error?: string;
}

interface GoogleAccountsOAuth2 {
  initTokenClient: (config: {
    client_id: string;
    scope: string;
    callback: (response: TokenResponse) => void;
    error_callback?: (err: { type?: string }) => void;
  }) => {
    requestAccessToken: (opts?: { prompt?: string }) => void;
  };
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        oauth2?: GoogleAccountsOAuth2;
      };
    };
  }
}

let accessToken: string | null = null;
let tokenExpiresAt = 0;
let gsiPromise: Promise<void> | null = null;

export function getSavedClientId(): string {
  try {
    return localStorage.getItem(CLIENT_ID_STORAGE_KEY) || DEFAULT_GOOGLE_CLIENT_ID;
  } catch {
    return DEFAULT_GOOGLE_CLIENT_ID;
  }
}

export function saveClientId(clientId: string): void {
  try {
    const trimmed = clientId.trim();
    if (trimmed) {
      localStorage.setItem(CLIENT_ID_STORAGE_KEY, trimmed);
    } else {
      localStorage.removeItem(CLIENT_ID_STORAGE_KEY);
    }
  } catch {
    // Ignore
  }
}

export function isDriveConnectedFlag(): boolean {
  try {
    return localStorage.getItem(CONNECTED_FLAG_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setDriveConnectedFlag(connected: boolean): void {
  try {
    if (connected) {
      localStorage.setItem(CONNECTED_FLAG_KEY, 'true');
    } else {
      localStorage.removeItem(CONNECTED_FLAG_KEY);
      accessToken = null;
      tokenExpiresAt = 0;
    }
  } catch {
    // Ignore
  }
}

function loadGsiScript(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('No browser window'));
  }
  if (window.google?.accounts?.oauth2) {
    return Promise.resolve();
  }
  if (gsiPromise) return gsiPromise;

  gsiPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      gsiPromise = null;
      reject(new Error('Could not load Google Sign-In (are you offline?)'));
    };
    document.head.appendChild(script);
  });

  return gsiPromise;
}

export async function ensureAccessToken(
  clientId: string,
  interactive: boolean
): Promise<string> {
  if (accessToken && Date.now() < tokenExpiresAt - 30_000) {
    return accessToken;
  }

  await loadGsiScript();
  const oauth2 = window.google?.accounts?.oauth2;
  if (!oauth2) {
    throw new Error('Google Sign-In is unavailable right now.');
  }

  return new Promise<string>((resolve, reject) => {
    const client = oauth2.initTokenClient({
      client_id: clientId,
      scope: DRIVE_SCOPE,
      callback: (resp) => {
        if (resp.error || !resp.access_token) {
          reject(new Error(resp.error || 'Google sign-in was cancelled.'));
          return;
        }
        accessToken = resp.access_token;
        tokenExpiresAt = Date.now() + (resp.expires_in ?? 3600) * 1000;
        setDriveConnectedFlag(true);
        resolve(resp.access_token);
      },
      error_callback: () => {
        reject(new Error('Google sign-in popup was closed or blocked.'));
      },
    });

    client.requestAccessToken({ prompt: interactive ? 'select_account' : '' });
  });
}

async function findDriveFileId(token: string): Promise<string | null> {
  const q = encodeURIComponent(`name='${DRIVE_FILE_NAME}' and trashed=false`);
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files?spaces=drive&fields=files(id,name,modifiedTime)&q=${q}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  if (!res.ok) {
    throw new Error(`Drive search failed (${res.status})`);
  }
  const data = (await res.json()) as { files?: Array<{ id: string }> };
  return data.files?.[0]?.id ?? null;
}

async function downloadDriveFile(token: string, fileId: string): Promise<ProgressState | null> {
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  if (!res.ok) {
    throw new Error(`Drive download failed (${res.status})`);
  }
  const text = await res.text();
  return parseImportedProgress(text);
}

async function uploadDriveFile(
  token: string,
  state: ProgressState,
  existingFileId: string | null
): Promise<void> {
  const metadata = {
    name: DRIVE_FILE_NAME,
    mimeType: 'application/json',
  };
  const boundary = '-------lunde_norsk_boundary';
  const body =
    `--${boundary}\r\n` +
    `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
    `${JSON.stringify(metadata)}\r\n` +
    `--${boundary}\r\n` +
    `Content-Type: application/json\r\n\r\n` +
    `${JSON.stringify(state, null, 2)}\r\n` +
    `--${boundary}--`;

  const url = existingFileId
    ? `https://www.googleapis.com/upload/drive/v3/files/${existingFileId}?uploadType=multipart`
    : `https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart`;

  const res = await fetch(url, {
    method: existingFileId ? 'PATCH' : 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': `multipart/related; boundary=${boundary}`,
    },
    body,
  });

  if (!res.ok) {
    throw new Error(`Drive upload failed (${res.status})`);
  }
}

export type SyncResult =
  | { action: 'pulled'; state: ProgressState }
  | { action: 'pushed'; state: ProgressState }
  | { action: 'up-to-date'; state: ProgressState };

export async function syncWithGoogleDrive(
  localState: ProgressState,
  clientId: string,
  interactive: boolean
): Promise<SyncResult> {
  const token = await ensureAccessToken(clientId, interactive);
  const fileId = await findDriveFileId(token);

  if (!fileId) {
    await uploadDriveFile(token, localState, null);
    return { action: 'pushed', state: localState };
  }

  const remoteState = await downloadDriveFile(token, fileId);
  if (!remoteState) {
    await uploadDriveFile(token, localState, fileId);
    return { action: 'pushed', state: localState };
  }

  const localTime = Date.parse(localState.updatedAt || '1970-01-01T00:00:00Z') || 0;
  const remoteTime = Date.parse(remoteState.updatedAt || '1970-01-01T00:00:00Z') || 0;

  if (remoteTime > localTime + 1000) {
    return { action: 'pulled', state: remoteState };
  }
  if (localTime > remoteTime + 1000) {
    await uploadDriveFile(token, localState, fileId);
    return { action: 'pushed', state: localState };
  }

  return { action: 'up-to-date', state: localState };
}
