import { AppSettings } from '../types';

const SETTINGS_STORAGE_KEY = 'lunde_norsk_settings_v1';

export function createInitialSettings(): AppSettings {
  return {
    version: 1,
    updatedAt: new Date(0).toISOString(),
    geminiApiKey: '',
  };
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return createInitialSettings();
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      version: 1,
      updatedAt:
        typeof parsed.updatedAt === 'string'
          ? parsed.updatedAt
          : new Date().toISOString(),
      geminiApiKey: typeof parsed.geminiApiKey === 'string' ? parsed.geminiApiKey : '',
    };
  } catch {
    return createInitialSettings();
  }
}

export function saveSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage issues
  }
}

export function parseImportedSettings(jsonText: string): AppSettings | null {
  try {
    const parsed = JSON.parse(jsonText) as Partial<AppSettings>;
    if (!parsed || typeof parsed !== 'object' || typeof parsed.version !== 'number') {
      return null;
    }
    return {
      version: 1,
      updatedAt:
        typeof parsed.updatedAt === 'string'
          ? parsed.updatedAt
          : new Date().toISOString(),
      geminiApiKey: typeof parsed.geminiApiKey === 'string' ? parsed.geminiApiKey : '',
    };
  } catch {
    return null;
  }
}
