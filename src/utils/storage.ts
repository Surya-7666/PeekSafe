import { DEFAULT_CONFIG, type PeekSafeConfig } from '../types/config';
export async function getConfig(): Promise<PeekSafeConfig> {
  const result = await chrome.storage.sync.get('peeksafeConfig');
  const saved = (result.peeksafeConfig || {}) as Partial<PeekSafeConfig>;

  return {
    ...DEFAULT_CONFIG,
    ...saved,
    platforms: {
      ...DEFAULT_CONFIG.platforms,
      ...(saved.platforms || {}),
    },
  };
}

export async function saveConfig(partial: Partial<PeekSafeConfig>): Promise<PeekSafeConfig> {
  const current = await getConfig();
  const updated: PeekSafeConfig = {
    ...current,
    ...partial,
    platforms: {
      ...current.platforms,
      ...(partial.platforms || {}),
    },
  };
  await chrome.storage.sync.set({ peeksafeConfig: updated });
  return updated;
}