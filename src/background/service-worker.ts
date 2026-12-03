import { getConfig, saveConfig } from '../utils/storage';

async function syncBadge(enabled?: boolean): Promise<void> {
  const isEnabled = enabled ?? (await getConfig()).enabled;
  await chrome.action.setBadgeText({ text: isEnabled ? 'ON' : 'OFF' });
  await chrome.action.setBadgeBackgroundColor({
    color: isEnabled ? '#10B981' : '#64748B',
  });
}

chrome.runtime.onInstalled.addListener(() => {
  void syncBadge();
});

chrome.runtime.onStartup.addListener(() => {
  void syncBadge();
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'sync' && changes.peeksafeConfig?.newValue) {
    const next = changes.peeksafeConfig.newValue as { enabled?: boolean };
    if (typeof next.enabled === 'boolean') {
      void syncBadge(next.enabled);
    }
  }
});

chrome.commands.onCommand.addListener(async (command) => {
  const cfg = await getConfig();

  if (command === 'toggle-peeksafe') {
    const updated = await saveConfig({ enabled: !cfg.enabled });
    await syncBadge(updated.enabled);
  }

  if (command === 'toggle-panic') {
    const nextPanic = !cfg.panicBlur;
    const updated = await saveConfig({
      enabled: nextPanic ? true : cfg.enabled,
      panicBlur: nextPanic,
    });
    await syncBadge(updated.enabled);
  }
});