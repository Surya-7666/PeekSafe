# PeekSafe — Privacy Blur Shield

**PeekSafe** is a lightweight, 100% local-first browser extension that protects your screen privacy from shoulder surfing by blurring sensitive messages, contact names, profile photos, media previews, and active text input boxes across popular messaging and email web apps.

---

## Supported Platforms

- **WhatsApp Web** (`web.whatsapp.com`)
- **Telegram Web** (`web.telegram.org`)
- **Instagram DMs & Feed** (`instagram.com`)
- **Gmail** (`mail.google.com`)
- **Outlook Web** (`outlook.live.com` & `outlook.office.com`)

---

## Key Features

- **Granular Element Blurring:** Toggle blur independently for chat lists, message bubbles, contact names, profile pictures, media previews, and active typing boxes.
- **Hover-to-Reveal & Hold-to-Peek:** Hover over an element or hold `Ctrl` to temporarily unblur specific messages without exposing your entire screen.
- **Instant Panic Curtain (`Alt + Z`):** Immediately cover your entire browser viewport with a clean privacy curtain when someone walks behind you.
- **Custom Blur Intensity:** Adjust blur strength smoothly from subtle obfuscation to full privacy lock.
- **Zero-Server Architecture:** Runs entirely inside your browser with zero external network requests.

---

## Manual Installation (GitHub Releases)

1. Download the latest `PeekSafe-v1.0.0.zip` from the [Releases](https://github.com/Surya-7666/PeekSafe/releases) page and extract the folder.
2. Open Chrome, Edge, or Brave and go to `chrome://extensions` (or `edge://extensions`).
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the extracted `PeekSafe` folder.
5. Pin **PeekSafe** to your toolbar and open WhatsApp Web, Telegram Web, Instagram, Gmail, or Outlook.

---

## Tech Stack

- **Frontend & Popup UI:** React 19, TypeScript, Vite, Tailwind CSS v4
- **Extension Architecture:** Chrome Manifest V3, CRXJS Vite Plugin

---

## Privacy Policy

**Last Updated:** December 2026

PeekSafe ("the Extension") is built with a strict local-first privacy architecture:

- **Zero Data Collection:** PeekSafe does not collect, read, store, log, or transmit any personal data, messages, contacts, browsing history, or page content to any external server.
- **Local-Only Execution:** All visual blurring (CSS/DOM styling) runs 100% locally inside your browser on supported domains (`web.whatsapp.com`, `web.telegram.org`, `instagram.com`, `mail.google.com`, and `outlook.live.com` / `outlook.office.com`).
- **Local Settings Storage:** Extension preferences (enabled sites, element blur toggles, blur intensity, and panic curtain shortcut state) are stored exclusively in your browser's local storage (`chrome.storage.local`) and never leave your device.
- **No Third-Party Sharing:** PeekSafe does not use analytics, trackers, ads, or third-party SDKs, and never sells or transfers user data.
- **Contact:** For privacy questions or support, open an issue at [https://github.com/Surya-7666/PeekSafe/issues](https://github.com/Surya-7666/PeekSafe/issues).

---

## Author

Developed by **Surya Perumal Jeyapandi** — [GitHub](https://github.com/Surya-7666)
