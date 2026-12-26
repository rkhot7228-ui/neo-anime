import type { ReactNode } from 'react';

export interface AppIconDef {
  id: string;
  name: string;
  themeColor: string;
  svgString: string;
  render: (size?: number) => ReactNode;
}

export const APP_ICONS: AppIconDef[] = [
  {
    id: 'neon-prism',
    name: 'Neon Prism',
    themeColor: '#a3e635',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#06070a"/><rect x="2" y="2" width="60" height="60" rx="14" fill="none" stroke="#a3e635" stroke-width="2.5"/><path d="M18 46L32 16L46 46H38.5L32 31.5L25.5 46H18Z" fill="#a3e635"/></svg>`,
    render: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <rect width="64" height="64" rx="16" fill="#06070a" />
        <rect x="2" y="2" width="60" height="60" rx="14" stroke="#a3e635" strokeWidth="3" />
        <path d="M18 46L32 16L46 46H38.5L32 31.5L25.5 46H18Z" fill="#a3e635" />
      </svg>
    ),
  },
  {
    id: 'liquid-glass',
    name: 'Liquid Glass',
    themeColor: '#e2e8f0',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.45"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0.2"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="#0f172a"/><rect x="2" y="2" width="60" height="60" rx="14" fill="url(#lg)" stroke="#ffffff" stroke-opacity="0.5" stroke-width="2"/><circle cx="32" cy="32" r="14" fill="#ffffff" fill-opacity="0.85"/></svg>`,
    render: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <rect width="64" height="64" rx="16" fill="#0f172a" />
        <rect x="2" y="2" width="60" height="60" rx="14" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.55)" strokeWidth="2.5" />
        <circle cx="32" cy="32" r="13" fill="rgba(255,255,255,0.88)" />
      </svg>
    ),
  },
  {
    id: 'frost-crystal',
    name: 'Frost Crystal',
    themeColor: '#38bdf8',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#04101a"/><rect x="2" y="2" width="60" height="60" rx="14" fill="none" stroke="#38bdf8" stroke-width="2.5"/><path d="M32 12V52M14 22L50 42M50 22L14 42" stroke="#bae6fd" stroke-width="4" stroke-linecap="round"/></svg>`,
    render: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <rect width="64" height="64" rx="16" fill="#04101a" />
        <rect x="2" y="2" width="60" height="60" rx="14" stroke="#38bdf8" strokeWidth="3" />
        <path d="M32 12V52M14 22L50 42M50 22L14 42" stroke="#bae6fd" strokeWidth="4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'sakura-bloom',
    name: 'Sakura Bloom',
    themeColor: '#f472b6',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#180814"/><rect x="2" y="2" width="60" height="60" rx="14" fill="none" stroke="#f472b6" stroke-width="2.5"/><circle cx="32" cy="22" r="8" fill="#f472b6"/><circle cx="42" cy="30" r="8" fill="#f472b6"/><circle cx="38" cy="42" r="8" fill="#f472b6"/><circle cx="26" cy="42" r="8" fill="#f472b6"/><circle cx="22" cy="30" r="8" fill="#f472b6"/><circle cx="32" cy="32" r="5" fill="#fdf2f8"/></svg>`,
    render: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <rect width="64" height="64" rx="16" fill="#180814" />
        <rect x="2" y="2" width="60" height="60" rx="14" stroke="#f472b6" strokeWidth="3" />
        <circle cx="32" cy="21" r="7.5" fill="#f472b6" />
        <circle cx="42" cy="30" r="7.5" fill="#f472b6" />
        <circle cx="38" cy="42" r="7.5" fill="#f472b6" />
        <circle cx="26" cy="42" r="7.5" fill="#f472b6" />
        <circle cx="22" cy="30" r="7.5" fill="#f472b6" />
        <circle cx="32" cy="32" r="4.5" fill="#fdf2f8" />
      </svg>
    ),
  },
  {
    id: 'mecha-core',
    name: 'Mecha Core',
    themeColor: '#6366f1',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#090918"/><polygon points="32,10 52,22 52,42 32,54 12,42 12,22" fill="none" stroke="#818cf8" stroke-width="3.5"/><polygon points="32,20 42,32 32,44 22,32" fill="#6366f1"/></svg>`,
    render: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <rect width="64" height="64" rx="16" fill="#090918" />
        <polygon points="32,10 52,22 52,42 32,54 12,42 12,22" stroke="#818cf8" strokeWidth="3.5" />
        <polygon points="32,20 42,32 32,44 22,32" fill="#6366f1" />
      </svg>
    ),
  },
  {
    id: 'crimson-oni',
    name: 'Crimson Oni',
    themeColor: '#ef4444',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#180608"/><rect x="2" y="2" width="60" height="60" rx="14" fill="none" stroke="#ef4444" stroke-width="2.5"/><path d="M18 18L26 30L18 46M46 18L38 30L46 46" stroke="#ef4444" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    render: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <rect width="64" height="64" rx="16" fill="#180608" />
        <rect x="2" y="2" width="60" height="60" rx="14" stroke="#ef4444" strokeWidth="3" />
        <path d="M18 18L26 30L18 46M46 18L38 30L46 46" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'solar-eclipse',
    name: 'Solar Eclipse',
    themeColor: '#f59e0b',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#120c04"/><circle cx="32" cy="32" r="18" fill="#f59e0b"/><circle cx="37" cy="29" r="14" fill="#120c04"/></svg>`,
    render: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <rect width="64" height="64" rx="16" fill="#120c04" />
        <circle cx="32" cy="32" r="18" fill="#f59e0b" />
        <circle cx="37" cy="29" r="14" fill="#120c04" />
      </svg>
    ),
  },
  {
    id: 'midnight-torii',
    name: 'Midnight Torii',
    themeColor: '#fb7185',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0c0812"/><path d="M14 20H50M18 28H46M23 20V48M41 20V48" stroke="#fb7185" stroke-width="4.5" stroke-linecap="round"/></svg>`,
    render: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <rect width="64" height="64" rx="16" fill="#0c0812" />
        <path d="M14 20H50M18 28H46M23 20V48M41 20V48" stroke="#fb7185" strokeWidth="4.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'pixel-arcade',
    name: 'Pixel Arcade',
    themeColor: '#22c55e',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#05140b"/><rect x="16" y="16" width="10" height="10" fill="#22c55e"/><rect x="38" y="16" width="10" height="10" fill="#22c55e"/><rect x="26" y="26" width="12" height="12" fill="#4ade80"/><rect x="16" y="38" width="10" height="10" fill="#22c55e"/><rect x="38" y="38" width="10" height="10" fill="#22c55e"/></svg>`,
    render: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <rect width="64" height="64" rx="12" fill="#05140b" />
        <rect x="16" y="16" width="10" height="10" fill="#22c55e" />
        <rect x="38" y="16" width="10" height="10" fill="#22c55e" />
        <rect x="26" y="26" width="12" height="12" fill="#4ade80" />
        <rect x="16" y="38" width="10" height="10" fill="#22c55e" />
        <rect x="38" y="38" width="10" height="10" fill="#22c55e" />
      </svg>
    ),
  },
  {
    id: 'holo-star',
    name: 'Holo Star',
    themeColor: '#facc15',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0c0a14"/><path d="M32 10L37 27L54 32L37 37L32 54L27 37L10 32L27 27Z" fill="#facc15"/></svg>`,
    render: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <rect width="64" height="64" rx="16" fill="#0c0a14" />
        <path d="M32 10L37 27L54 32L37 37L32 54L27 37L10 32L27 27Z" fill="#facc15" />
      </svg>
    ),
  },
  {
    id: 'cyber-katana',
    name: 'Cyber Katana',
    themeColor: '#2dd4bf',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#041214"/><path d="M16 48L48 16" stroke="#2dd4bf" stroke-width="5" stroke-linecap="round"/><path d="M22 34L30 42" stroke="#99f6e4" stroke-width="4" stroke-linecap="round"/></svg>`,
    render: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <rect width="64" height="64" rx="16" fill="#041214" />
        <path d="M16 48L48 16" stroke="#2dd4bf" strokeWidth="5" strokeLinecap="round" />
        <path d="M22 34L30 42" stroke="#99f6e4" strokeWidth="4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'minimal-mono',
    name: 'Minimal Mono',
    themeColor: '#f8fafc',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#f8fafc"/><text x="32" y="42" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="30" fill="#06070a">N</text></svg>`,
    render: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <rect width="64" height="64" rx="16" fill="#f8fafc" />
        <path d="M21 46V18H27L41 37V18H46V46H40L26 27V46H21Z" fill="#06070a" />
      </svg>
    ),
  },
];

export function getAppIcon(id?: string): AppIconDef {
  return APP_ICONS.find((i) => i.id === id) ?? APP_ICONS[0];
}

export function applyFavicon(iconId: string) {
  const icon = getAppIcon(iconId);
  const link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
  if (link) {
    link.href = `data:image/svg+xml,${encodeURIComponent(icon.svgString)}`;
  }
}
