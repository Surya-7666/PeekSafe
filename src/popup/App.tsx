import { useEffect, useState } from 'react';
import {
  ShieldCheck,
  ShieldOff,
  EyeOff,
  User,
  MessageSquare,
  AlignLeft,
  Image as ImageIcon,
  PenLine,
} from 'lucide-react';
import { DEFAULT_CONFIG, type PeekSafeConfig } from '../types/config';
import { getConfig, saveConfig } from '../utils/storage';

type PlatformKey = keyof PeekSafeConfig['platforms'];
type TargetKey = 'blurNames' | 'blurPreviews' | 'blurMessages' | 'blurMedia' | 'blurInput';

const PLATFORMS: { key: PlatformKey; label: string }[] = [
  { key: 'whatsapp', label: 'WhatsApp' },
  { key: 'telegram', label: 'Telegram' },
  { key: 'instagram', label: 'Instagram' },
  { key: 'gmail', label: 'Gmail' },
  { key: 'outlook', label: 'Outlook' },
];

const TARGETS: { key: TargetKey; label: string; Icon: typeof User; fullWidth?: boolean }[] = [
  { key: 'blurNames', label: 'Names & Subjects', Icon: User },
  { key: 'blurPreviews', label: 'Chat Previews', Icon: AlignLeft },
  { key: 'blurMessages', label: 'Message Bodies', Icon: MessageSquare },
  { key: 'blurMedia', label: 'Photos & Avatars', Icon: ImageIcon },
  { key: 'blurInput', label: 'Message Box (Typing)', Icon: PenLine, fullWidth: true },
];

export default function App() {
  const [config, setConfig] = useState<PeekSafeConfig>(DEFAULT_CONFIG);

  useEffect(() => {
    void getConfig().then(setConfig);
  }, []);

  const update = async (partial: Partial<PeekSafeConfig>) => {
    const next = await saveConfig(partial);
    setConfig(next);
  };

  const togglePlatform = async (key: PlatformKey) => {
    await update({
      platforms: {
        ...config.platforms,
        [key]: !config.platforms[key],
      },
    });
  };

  const sliderPercent = ((config.blurIntensity - 2) / (16 - 2)) * 100;

  return (
    <div className="relative p-4 space-y-3.5 select-none">
      {/* Subtle top specular edge line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

      {/* Header + Tactile Hardware Switch */}
      <div className="flex items-center justify-between pt-0.5">
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 rounded-xl glass-panel flex items-center justify-center">
            {config.enabled ? (
              <ShieldCheck className="w-[18px] h-[18px] text-emerald-400" />
            ) : (
              <ShieldOff className="w-[18px] h-[18px] text-zinc-500" />
            )}
            <span
              className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-[#07090D] transition-colors ${
                config.enabled ? 'bg-emerald-400' : 'bg-zinc-600'
              }`}
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-[14px] font-semibold tracking-[-0.01em] text-zinc-100">
                PeekSafe
              </h1>
              <span className="text-[10px] font-medium px-1.5 py-0.2 rounded-md bg-white/[0.06] text-zinc-400 border border-white/[0.07]">
                v1.0
              </span>
            </div>
            <p className="text-[11.5px] text-zinc-400 leading-tight mt-0.5">
              {config.enabled ? 'Live privacy shield active' : 'Protection paused'}
            </p>
          </div>
        </div>

        {/* iOS / macOS Hardware Toggle Pill */}
        <button
          type="button"
          role="switch"
          aria-checked={config.enabled}
          onClick={() => void update({ enabled: !config.enabled })}
          className={`relative w-12 h-7 rounded-full p-1 transition-all duration-200 cursor-pointer border ${
            config.enabled
              ? 'bg-emerald-500/85 border-emerald-400/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_0_16px_rgba(16,185,129,0.28)]'
              : 'bg-white/[0.07] border-white/10 shadow-inner'
          }`}
        >
          <span
            className={`block w-5 h-5 rounded-full bg-white shadow-[0_2px_5px_rgba(0,0,0,0.45)] transition-transform duration-200 ${
              config.enabled ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

    {/* Panic Curtain Card */}
      <button
        type="button"
        onClick={() => void update({ panicBlur: !config.panicBlur })}
        disabled={!config.enabled}
        className={`w-full glass-panel rounded-2xl px-3.5 py-2.5 flex items-center justify-between transition-all cursor-pointer disabled:opacity-40 ${
          config.panicBlur
            ? '!border-amber-400/40 !bg-amber-500/[0.12]'
            : 'hover:border-white/15'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div
            className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-colors ${
              config.panicBlur
                ? 'bg-amber-400/20 border-amber-400/40 text-amber-300'
                : 'bg-white/[0.04] border-white/[0.08] text-zinc-300'
            }`}
          >
            <EyeOff className="w-3.5 h-3.5" />
          </div>
          <div className="text-left">
            <div className="text-[12.5px] font-medium text-zinc-100 leading-tight">
              Panic Screen Curtain
            </div>
            <div className="text-[10.5px] text-zinc-400 leading-tight mt-0.5">
              Instantly frost entire active tab
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <kbd className="px-1.5 py-0.5 rounded bg-white/[0.05] border border-white/[0.09] text-zinc-400 font-mono text-[9.5px]">
            Alt+Z
          </kbd>
          <span
            className={`text-[10.5px] font-medium px-2 py-0.5 rounded-md border transition-colors ${
              config.panicBlur
                ? 'bg-amber-400/20 text-amber-200 border-amber-400/30'
                : 'bg-white/[0.04] text-zinc-400 border-white/[0.08]'
            }`}
          >
            {config.panicBlur ? 'Active' : 'Off'}
          </span>
        </div>
      </button>

      {/* Blur Intensity Glass Module */}
      <div className="glass-panel rounded-2xl p-3.5 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-medium text-zinc-300">
            Gaussian Blur Radius
          </span>
          <span className="text-[11.5px] font-mono tabular-nums px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.08] text-zinc-100">
            {config.blurIntensity}px
          </span>
        </div>
        <input
          type="range"
          min={2}
          max={16}
          value={config.blurIntensity}
          disabled={!config.enabled}
          onChange={(e) => void update({ blurIntensity: Number(e.target.value) })}
          style={{
            background: `linear-gradient(to right, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.85) ${sliderPercent}%, rgba(255,255,255,0.12) ${sliderPercent}%, rgba(255,255,255,0.12) 100%)`,
          }}
          className="w-full glass-slider disabled:opacity-40"
        />
      </div>

      {/* Redaction Layers (Frosted Tiles) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-0.5">
          <span className="text-[11px] font-medium text-zinc-400">
            Redaction Layers
          </span>
          <span className="text-[10.5px] text-zinc-500">
            Hover element to peek
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {TARGETS.map(({ key, label, Icon, fullWidth }) => {
            const active = config[key];
            return (
              <button
                key={key}
                type="button"
                disabled={!config.enabled}
                onClick={() => void update({ [key]: !active })}
                className={`${fullWidth ? 'col-span-2' : ''} rounded-xl px-3 py-2.5 flex items-center justify-between text-left cursor-pointer disabled:opacity-40 ${
                  active ? 'glass-tile-active' : 'glass-tile'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 transition-colors ${
                      active ? 'text-zinc-100' : 'text-zinc-500'
                    }`}
                  />
                  <span
                    className={`text-[12px] truncate transition-colors ${
                      active ? 'text-zinc-100 font-medium' : 'text-zinc-400'
                    }`}
                  >
                    {label}
                  </span>
                </div>
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ml-1.5 transition-all ${
                    active
                      ? 'bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]'
                      : 'bg-white/10'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Protected Environments */}
      <div className="space-y-2">
        <span className="block text-[11px] font-medium text-zinc-400 px-0.5">
          Protected Apps
        </span>
        <div className="flex flex-wrap gap-1.5">
          {PLATFORMS.map(({ key, label }) => {
            const active = config.platforms[key];
            return (
              <button
                key={key}
                type="button"
                disabled={!config.enabled}
                onClick={() => void togglePlatform(key)}
                className={`px-2.5 py-1.5 rounded-lg text-[11.5px] font-medium flex items-center gap-1.5 cursor-pointer disabled:opacity-40 ${
                  active ? 'glass-tile-active text-zinc-100' : 'glass-tile text-zinc-400'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    active ? 'bg-emerald-400' : 'bg-zinc-600'
                  }`}
                />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Minimal Keyboard Shortcut Footer */}
      <div className="pt-2.5 border-t border-white/[0.07] flex items-center justify-between text-[11px] text-zinc-500">
        <span>Quick toggle shortcut</span>
        <div className="flex items-center gap-1">
          <kbd className="px-1.5 py-0.5 rounded bg-white/[0.05] border border-white/[0.09] text-zinc-300 font-mono text-[10px] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            Alt
          </kbd>
          <span>+</span>
          <kbd className="px-1.5 py-0.5 rounded bg-white/[0.05] border border-white/[0.09] text-zinc-300 font-mono text-[10px] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            X
          </kbd>
        </div>
      </div>
    </div>
  );
}