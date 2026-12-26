import { useEffect, useMemo, useState } from 'react';
import { AnimeCard } from './components/AnimeCard';
import { AnimeDetailsModal } from './components/AnimeDetailsModal';
import { applyFavicon } from './components/AppIcons';
import { ContinueWatching } from './components/ContinueWatching';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { InstallModal } from './components/InstallModal';
import { LocalPlayerPage } from './components/LocalPlayerPage';
import { RecommendPage } from './components/RecommendPage';
import { RightSidebar } from './components/RightSidebar';
import { SchedulePage } from './components/SchedulePage';
import { SearchModal } from './components/SearchModal';
import { SearchPage } from './components/SearchPage';
import { SettingsModal } from './components/SettingsModal';
import { Sidebar, type ActivePage } from './components/Sidebar';
import { SnowOverlay } from './components/SnowOverlay';
import { TrailerFeedPage } from './components/TrailerFeedPage';
import { VIBE_OPTIONS, VibeFinder } from './components/VibeFinder';
import { WatchlistPage } from './components/WatchlistPage';
import { FALLBACK_ANIME, getFallbackSchedule } from './data/fallbackAnime';
import { useLocalStorage } from './hooks/useLocalStorage';
import { fetchHomeData, type HomeData } from './services/anilist';
import type {
  AnimeMedia,
  AppSettings,
  VibeId,
  WatchlistEntry,
} from './types/anime';
import { UI_TRANSLATIONS } from './utils/i18n';

const DEFAULT_SETTINGS: AppSettings = {
  appIcon: 'neon-prism',
  titleLang: 'en',
  uiLang: 'en',
  snowEnabled: false,
  snowIntensity: 70,
  sidebarCollapsed: false,
  soundPreset: 'cinema',
  soundGain: 1.25,
  eqBass: 5,
  eqClarity: 4,
  eqAir: 5,
  compressorEnabled: true,
};

export function App() {
  const [settings, setSettings] = useLocalStorage<AppSettings>(
    'neo-anime-settings-v1',
    DEFAULT_SETTINGS,
  );
  const [watchlist, setWatchlist] = useLocalStorage<WatchlistEntry[]>(
    'neo-anime-watchlist-v1',
    [],
  );

  const [homeData, setHomeData] = useState<HomeData>({
    hero: FALLBACK_ANIME.slice(0, 5),
    airing: FALLBACK_ANIME.filter((a) => a.status === 'RELEASING'),
    popular: FALLBACK_ANIME,
    upcoming: FALLBACK_ANIME.filter((a) => a.status === 'NOT_YET_RELEASED'),
    trending: FALLBACK_ANIME,
    schedule: getFallbackSchedule(),
    fromFallback: true,
  });

  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVibe, setSelectedVibe] = useState<VibeId>('all');
  const [selectedAnime, setSelectedAnime] = useState<AnimeMedia | null>(null);
  const [autoPlayTrailer, setAutoPlayTrailer] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = UI_TRANSLATIONS[settings.uiLang];

  useEffect(() => {
    fetchHomeData().then(setHomeData).catch(() => {});
  }, []);

  useEffect(() => {
    applyFavicon(settings.appIcon);
  }, [settings.appIcon]);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt?.prompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
    } else {
      setInstallModalOpen(true);
    }
  };

  // Global ⌘S / Ctrl+S Quick Search shortcut (like reanime.cz)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        setSearchModalOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const updateSettings = (patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const watchlistMap = useMemo(() => {
    const map = new Map<number, WatchlistEntry>();
    for (const entry of watchlist) {
      map.set(entry.animeId, entry);
    }
    return map;
  }, [watchlist]);

  const upsertWatchlist = (
    anime: AnimeMedia,
    patch: Partial<Pick<WatchlistEntry, 'status' | 'progress' | 'score' | 'notes'>>,
  ) => {
    setWatchlist((prev) => {
      const existing = prev.find((e) => e.animeId === anime.id);
      if (existing) {
        const nextProgress =
          patch.progress !== undefined
            ? anime.episodes
              ? Math.min(anime.episodes, Math.max(0, patch.progress))
              : Math.max(0, patch.progress)
            : existing.progress;
        const autoCompleted =
          anime.episodes && nextProgress >= anime.episodes && !patch.status
            ? 'completed'
            : undefined;
        return prev.map((e) =>
          e.animeId === anime.id
            ? {
                ...e,
                ...patch,
                status: patch.status ?? autoCompleted ?? e.status,
                progress: nextProgress,
                updatedAt: Date.now(),
              }
            : e,
        );
      }
      const newEntry: WatchlistEntry = {
        animeId: anime.id,
        status: patch.status ?? 'watching',
        progress: patch.progress ?? 0,
        score: patch.score ?? 0,
        notes: patch.notes ?? '',
        updatedAt: Date.now(),
        anime,
      };
      return [newEntry, ...prev];
    });
  };

  const openDetails = (anime: AnimeMedia) => {
    setAutoPlayTrailer(false);
    setSelectedAnime(anime);
  };

  const openTrailer = (anime: AnimeMedia) => {
    setAutoPlayTrailer(true);
    setSelectedAnime(anime);
  };

  const handleQuickAdd = (anime: AnimeMedia) => {
    if (watchlistMap.has(anime.id)) {
      openDetails(anime);
    } else {
      upsertWatchlist(anime, { status: 'watching', progress: 0 });
    }
  };

  const handleSurpriseMe = () => {
    const pool = [...homeData.trending, ...homeData.popular];
    if (!pool.length) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setSelectedAnime(pick);
  };

  const activeVibeGenre = VIBE_OPTIONS.find((v) => v.id === selectedVibe)?.genre;
  const filteredAiring = activeVibeGenre
    ? [...homeData.airing, ...homeData.popular].filter((a) =>
        a.genres.includes(activeVibeGenre),
      )
    : homeData.airing;

  return (
    <>
      <div className="ambient-canvas" />
      <SnowOverlay
        enabled={settings.snowEnabled}
        intensity={settings.snowIntensity}
      />

      <div className="app-shell">
        <Header
          settings={settings}
          watchlistCount={watchlist.length}
          onUpdateSettings={updateSettings}
          onOpenSearch={() => setSearchModalOpen(true)}
          onNavigateWatchlist={() => setActivePage('watchlist')}
          onNavigateHome={() => setActivePage('home')}
          onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
          onInstallClick={() => void handleInstallClick()}
        />

        <div className="app-body">
          <Sidebar
            activePage={activePage}
            collapsed={settings.sidebarCollapsed}
            uiLang={settings.uiLang}
            mobileOpen={mobileMenuOpen}
            onSelectPage={setActivePage}
            onToggleCollapse={() =>
              updateSettings({ sidebarCollapsed: !settings.sidebarCollapsed })
            }
            onRandomAnime={handleSurpriseMe}
            onOpenSettings={() => setSettingsOpen(true)}
            onCloseMobile={() => setMobileMenuOpen(false)}
          />

          <main className="main-viewport">
            {activePage === 'home' && (
              <div className="home-two-col">
                <div style={{ minWidth: 0 }}>
                  <HeroCarousel
                    items={homeData.hero}
                    titleLang={settings.titleLang}
                    uiLang={settings.uiLang}
                    watchlistMap={watchlistMap}
                    onOpenDetails={openDetails}
                    onWatchTrailer={openTrailer}
                    onQuickAdd={handleQuickAdd}
                  />

                  <ContinueWatching
                    entries={watchlist}
                    titleLang={settings.titleLang}
                    uiLang={settings.uiLang}
                    onIncrement={(id) => {
                      const entry = watchlistMap.get(id);
                      if (entry) {
                        upsertWatchlist(entry.anime, {
                          progress: entry.progress + 1,
                        });
                      }
                    }}
                    onOpenDetails={setSelectedAnime}
                  />

                  <VibeFinder
                    selectedVibe={selectedVibe}
                    uiLang={settings.uiLang}
                    onSelectVibe={setSelectedVibe}
                    onSurpriseMe={handleSurpriseMe}
                    onHelpChoose={() => setActivePage('suggest')}
                  />

                  {/* Airing / Vibe Filtered Grid */}
                  <section style={{ marginTop: 24 }}>
                    <h2 className="section-title" style={{ marginBottom: 14 }}>
                      {activeVibeGenre ? `${activeVibeGenre} Picks` : t.airingNow}
                    </h2>
                    <div className="anime-grid">
                      {filteredAiring.slice(0, 10).map((anime) => (
                        <AnimeCard
                          key={anime.id}
                          anime={anime}
                          titleLang={settings.titleLang}
                          entry={watchlistMap.get(anime.id)}
                          onOpenDetails={openDetails}
                          onWatchTrailer={openTrailer}
                          onQuickAdd={handleQuickAdd}
                        />
                      ))}
                    </div>
                  </section>

                  {/* Top Rated */}
                  <section style={{ marginTop: 28 }}>
                    <h2 className="section-title" style={{ marginBottom: 14 }}>
                      {t.topRated}
                    </h2>
                    <div className="anime-grid">
                      {homeData.popular.slice(0, 10).map((anime) => (
                        <AnimeCard
                          key={anime.id}
                          anime={anime}
                          titleLang={settings.titleLang}
                          entry={watchlistMap.get(anime.id)}
                          onOpenDetails={openDetails}
                          onWatchTrailer={openTrailer}
                          onQuickAdd={handleQuickAdd}
                        />
                      ))}
                    </div>
                  </section>

                  {/* Upcoming */}
                  {Boolean(homeData.upcoming.length) && (
                    <section style={{ marginTop: 28 }}>
                      <h2 className="section-title" style={{ marginBottom: 14 }}>
                        {t.upcoming}
                      </h2>
                      <div className="anime-grid">
                        {homeData.upcoming.slice(0, 10).map((anime) => (
                          <AnimeCard
                            key={anime.id}
                            anime={anime}
                            titleLang={settings.titleLang}
                            entry={watchlistMap.get(anime.id)}
                            onOpenDetails={setSelectedAnime}
                            onQuickAdd={handleQuickAdd}
                          />
                        ))}
                      </div>
                    </section>
                  )}
                </div>

                <RightSidebar
                  trending={homeData.trending}
                  schedule={homeData.schedule}
                  titleLang={settings.titleLang}
                  uiLang={settings.uiLang}
                  onOpenDetails={setSelectedAnime}
                  onOpenFullSchedule={() => setActivePage('schedule')}
                />
              </div>
            )}

            {activePage === 'suggest' && (
              <RecommendPage
                allAnime={[...homeData.hero, ...homeData.airing, ...homeData.popular, ...homeData.upcoming]}
                watchlist={watchlist}
                watchlistMap={watchlistMap}
                titleLang={settings.titleLang}
                uiLang={settings.uiLang}
                onOpenDetails={openDetails}
                onWatchTrailer={openTrailer}
                onQuickAdd={handleQuickAdd}
              />
            )}

            {activePage === 'trailers' && (
              <TrailerFeedPage
                allAnime={[...homeData.hero, ...homeData.airing, ...homeData.popular, ...homeData.upcoming]}
                titleLang={settings.titleLang}
                uiLang={settings.uiLang}
                watchlistMap={watchlistMap}
                onOpenDetails={openDetails}
                onQuickAdd={handleQuickAdd}
              />
            )}

            {activePage === 'search' && (
              <SearchPage
                initialQuery={searchQuery}
                titleLang={settings.titleLang}
                watchlistMap={watchlistMap}
                onOpenDetails={openDetails}
                onWatchTrailer={openTrailer}
                onQuickAdd={handleQuickAdd}
              />
            )}

            {activePage === 'schedule' && (
              <SchedulePage
                schedule={homeData.schedule}
                titleLang={settings.titleLang}
                onOpenDetails={setSelectedAnime}
              />
            )}

            {activePage === 'watchlist' && (
              <WatchlistPage
                entries={watchlist}
                titleLang={settings.titleLang}
                uiLang={settings.uiLang}
                onUpdateEntry={upsertWatchlist}
                onRemoveEntry={(id) =>
                  setWatchlist((prev) => prev.filter((e) => e.animeId !== id))
                }
                onImportEntries={(imported) => setWatchlist(imported)}
                onOpenDetails={setSelectedAnime}
              />
            )}

            {activePage === 'player' && (
              <LocalPlayerPage
                settings={settings}
                onUpdateSettings={updateSettings}
              />
            )}
          </main>
        </div>
      </div>

      <SearchModal
        open={searchModalOpen}
        trending={homeData.trending}
        titleLang={settings.titleLang}
        onClose={() => setSearchModalOpen(false)}
        onSelectAnime={setSelectedAnime}
        onViewAllResults={(q) => {
          setSearchQuery(q);
          setActivePage('search');
        }}
      />

      <AnimeDetailsModal
        anime={selectedAnime}
        autoPlayTrailer={autoPlayTrailer}
        titleLang={settings.titleLang}
        uiLang={settings.uiLang}
        entry={selectedAnime ? watchlistMap.get(selectedAnime.id) : undefined}
        onClose={() => {
          setSelectedAnime(null);
          setAutoPlayTrailer(false);
        }}
        onUpsertWatchlist={upsertWatchlist}
        onSelectAnime={openDetails}
      />

      <SettingsModal
        open={settingsOpen}
        settings={settings}
        onUpdateSettings={updateSettings}
        onClose={() => setSettingsOpen(false)}
      />

      <InstallModal
        open={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
      />
    </>
  );
}

export default App;
