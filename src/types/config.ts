export interface PeekSafeConfig {
  enabled: boolean;
  panicBlur: boolean;
  blurIntensity: number;
  blurNames: boolean;
  blurPreviews: boolean;
  blurMessages: boolean;
  blurMedia: boolean;
  blurInput: boolean;
  platforms: {
    whatsapp: boolean;
    telegram: boolean;
    instagram: boolean;
    gmail: boolean;
    outlook: boolean;
  };
}

export const DEFAULT_CONFIG: PeekSafeConfig = {
  enabled: true,
  panicBlur: false,
  blurIntensity: 6,
  blurNames: true,
  blurPreviews: true,
  blurMessages: true,
  blurMedia: true,
  blurInput: true,
  platforms: {
    whatsapp: true,
    telegram: true,
    instagram: true,
    gmail: true,
    outlook: true,
  },
};