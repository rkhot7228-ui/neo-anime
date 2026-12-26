import {
  Bookmark,
  Calendar,
  Compass,
  Film,
  Headphones,
  Home,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Shuffle,
  Wand2,
} from 'lucide-react';
import type { UILanguage } from '../types/anime';
import { UI_TRANSLATIONS } from '../utils/i18n';

export type ActivePage = 'home' | 'suggest' | 'trailers' | 'search' | 'schedule' | 'watchlist' | 'player';

interface SidebarProps {
  activePage: ActivePage;
  collapsed: boolean;
  uiLang: UILanguage;
  mobileOpen: boolean;
  onSelectPage: (page: ActivePage) => void;
  onToggleCollapse: () => void;
  onRandomAnime: () => void;
  onOpenSettings: () => void;
  onCloseMobile: () => void;
}

export function Sidebar({
  activePage,
  collapsed,
  uiLang,
  mobileOpen,
  onSelectPage,
  onToggleCollapse,
  onRandomAnime,
  onOpenSettings,
  onCloseMobile,
}: SidebarProps) {
  const t = UI_TRANSLATIONS[uiLang];

  const navItems: Array<{
    id: ActivePage;
    label: string;
    icon: typeof Home;
  }> = [
    { id: 'home', label: t.home, icon: Home },
    { id: 'suggest', label: t.forYou, icon: Wand2 },
    { id: 'trailers', label: t.trailers, icon: Film },
    { id: 'search', label: t.search, icon: Compass },
    { id: 'schedule', label: t.schedule, icon: Calendar },
    { id: 'watchlist', label: t.watchlist, icon: Bookmark },
    { id: 'player', label: t.player, icon: Headphones },
  ];

  const handleNav = (page: ActivePage) => {
    onSelectPage(page);
    onCloseMobile();
  };

  return (
    <>
      {/* Desktop Liquid Glass Sidebar */}
      <aside
        className="liquid-glass desktop-sidebar"
        style={{
          width: collapsed ? 72 : 196,
          margin: '12px 0 18px 12px',
          borderRadius: 18,
          padding: '14px 10px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 82,
          height: 'calc(100vh - 98px)',
          transition: 'width 0.2s ease',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                title={item.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 11,
                  padding: '10px 12px',
                  borderRadius: 12,
                  border: active
                    ? '1px solid rgba(var(--accent-rgb), 0.45)'
                    : '1px solid transparent',
                  background: active
                    ? 'rgba(var(--accent-rgb), 0.14)'
                    : 'transparent',
                  color: active ? 'var(--accent)' : 'var(--text-secondary)',
                  fontWeight: active ? 600 : 500,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  transition: 'all 0.15s ease',
                }}
              >
                <Icon size={18} />
                {!collapsed && <span>{item.label}</span>}
              </button>
            );
          })}

          <button
            type="button"
            onClick={onRandomAnime}
            title="Random Anime"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 11,
              padding: '10px 12px',
              borderRadius: 12,
              border: '1px solid transparent',
              background: 'transparent',
              color: 'var(--text-secondary)',
              fontSize: '0.88rem',
              cursor: 'pointer',
              justifyContent: collapsed ? 'center' : 'flex-start',
            }}
          >
            <Shuffle size={18} />
            {!collapsed && <span>Random</span>}
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <button
            type="button"
            onClick={onOpenSettings}
            title={t.settings}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 11,
              padding: '10px 12px',
              borderRadius: 12,
              border: '1px solid transparent',
              background: 'transparent',
              color: 'var(--text-secondary)',
              fontSize: '0.88rem',
              cursor: 'pointer',
              justifyContent: collapsed ? 'center' : 'flex-start',
            }}
          >
            <Settings size={18} />
            {!collapsed && <span>{t.settings}</span>}
          </button>

          <button
            type="button"
            onClick={onToggleCollapse}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 11,
              padding: '10px 12px',
              borderRadius: 12,
              border: '1px solid transparent',
              background: 'rgba(255,255,255,0.03)',
              color: 'var(--text-muted)',
              fontSize: '0.82rem',
              cursor: 'pointer',
              justifyContent: collapsed ? 'center' : 'flex-start',
            }}
          >
            {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 55,
            background: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(6px)',
          }}
        >
          <div
            className="liquid-glass"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 240,
              height: '100%',
              padding: '84px 14px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '11px 14px',
                    borderRadius: 12,
                    border: active
                      ? '1px solid rgba(var(--accent-rgb), 0.45)'
                      : '1px solid transparent',
                    background: active ? 'rgba(var(--accent-rgb), 0.14)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--text-primary)',
                    fontSize: '0.92rem',
                    cursor: 'pointer',
                  }}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                onRandomAnime();
                onCloseMobile();
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '11px 14px',
                borderRadius: 12,
                border: 'none',
                background: 'transparent',
                color: 'var(--text-primary)',
                fontSize: '0.92rem',
                cursor: 'pointer',
              }}
            >
              <Shuffle size={18} />
              <span>Random</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenSettings();
                onCloseMobile();
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '11px 14px',
                borderRadius: 12,
                border: 'none',
                background: 'transparent',
                color: 'var(--text-primary)',
                fontSize: '0.92rem',
                cursor: 'pointer',
              }}
            >
              <Settings size={18} />
              <span>{t.settings}</span>
            </button>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="liquid-glass mobile-bottom-nav"
        style={{
          position: 'fixed',
          bottom: 10,
          left: 12,
          right: 12,
          height: 60,
          borderRadius: 16,
          zIndex: 40,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          padding: '0 6px',
        }}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              style={{
                background: 'none',
                border: 'none',
                color: active ? 'var(--accent)' : 'var(--text-secondary)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 3,
                fontSize: '0.68rem',
                fontWeight: active ? 700 : 500,
                cursor: 'pointer',
              }}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
