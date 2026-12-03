import { DEFAULT_CONFIG, type PeekSafeConfig } from '../types/config';

type PlatformKey = keyof PeekSafeConfig['platforms'];

function detectPlatform(hostname: string): PlatformKey | null {
  if (hostname.includes('whatsapp.com')) return 'whatsapp';
  if (hostname.includes('telegram.org')) return 'telegram';
  if (hostname.includes('instagram.com')) return 'instagram';
  if (hostname.includes('mail.google.com')) return 'gmail';
  if (hostname.includes('outlook.')) return 'outlook';
  return null;
}

function applyClasses(cfg: PeekSafeConfig): void {
  const root = document.documentElement;
  const platform = detectPlatform(window.location.hostname);

  const isSupportedChat = Boolean(platform && cfg.platforms[platform]);
  const isGlobalPanic = cfg.enabled && cfg.panicBlur;

  if (!cfg.enabled || (!isSupportedChat && !isGlobalPanic)) {
    root.classList.remove(
      'peeksafe-on',
      'peeksafe-panic',
      'ps-names',
      'ps-previews',
      'ps-messages',
      'ps-media',
      'ps-input'
    );
    return;
  }

  root.style.setProperty('--ps-blur', `${cfg.blurIntensity}px`);
  root.classList.add('peeksafe-on');
  root.classList.toggle('peeksafe-panic', cfg.panicBlur);

  // Apply chat/message redaction layers only on enabled messaging apps
  root.classList.toggle('ps-names', isSupportedChat && cfg.blurNames);
  root.classList.toggle('ps-previews', isSupportedChat && cfg.blurPreviews);
  root.classList.toggle('ps-messages', isSupportedChat && cfg.blurMessages);
  root.classList.toggle('ps-media', isSupportedChat && cfg.blurMedia);
  root.classList.toggle('ps-input', isSupportedChat && cfg.blurInput);
}

// Apply immediately with defaults before async storage resolves to prevent an initial flash
applyClasses(DEFAULT_CONFIG);

chrome.storage.sync.get('peeksafeConfig', (res) => {
  const saved = res.peeksafeConfig as Partial<PeekSafeConfig> | undefined;
  if (saved) {
    applyClasses({
      ...DEFAULT_CONFIG,
      ...saved,
      platforms: {
        ...DEFAULT_CONFIG.platforms,
        ...(saved.platforms || {}),
      },
    });
  }
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'sync' && changes.peeksafeConfig?.newValue) {
    const updated = changes.peeksafeConfig.newValue as Partial<PeekSafeConfig>;
    applyClasses({
      ...DEFAULT_CONFIG,
      ...updated,
      platforms: {
        ...DEFAULT_CONFIG.platforms,
        ...(updated.platforms || {}),
      },
    });
  }
});

// Hold Ctrl to temporarily peek at your typed message box
window.addEventListener('keydown', (e) => {
  if (e.key === 'Control') {
    document.documentElement.classList.remove('ps-input');
  }
});

window.addEventListener('keyup', (e) => {
  if (e.key === 'Control') {
    chrome.storage.sync.get('peeksafeConfig', (res) => {
      const saved = res.peeksafeConfig as Partial<PeekSafeConfig> | undefined;
      const platform = detectPlatform(window.location.hostname);
      const isSupportedChat = Boolean(
        platform && (saved?.platforms?.[platform] ?? DEFAULT_CONFIG.platforms[platform])
      );
      const isEnabled = saved?.enabled ?? DEFAULT_CONFIG.enabled;
      const shouldBlur = saved?.blurInput ?? DEFAULT_CONFIG.blurInput;

      if (isEnabled && isSupportedChat && shouldBlur) {
        document.documentElement.classList.add('ps-input');
      }
    });
  }
});