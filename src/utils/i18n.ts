import type { AnimeMedia, TitleLanguage, UILanguage, WatchStatus } from '../types/anime';

export const UI_TRANSLATIONS: Record<
  UILanguage,
  {
    home: string;
    forYou: string;
    trailers: string;
    search: string;
    schedule: string;
    watchlist: string;
    player: string;
    settings: string;
    searchPlaceholder: string;
    myWatchlist: string;
    snowMode: string;
    airingNow: string;
    topRated: string;
    upcoming: string;
    topTrending: string;
    continueWatching: string;
    watchByVibe: string;
    surpriseMe: string;
    helpMeChoose: string;
    watchTrailer: string;
    addToWatchlist: string;
    inWatchlist: string;
    details: string;
    suggestTitle: string;
    suggestSubtitle: string;
    suggestedForYou: string;
    trailerTheater: string;
    nextTrailer: string;
    upNextTrailers: string;
    weeklySchedule: string;
    exploreAll: string;
    soundBoostTitle: string;
    statuses: Record<WatchStatus, string>;
  }
> = {
  en: {
    home: 'Home',
    forYou: 'For You',
    trailers: 'Trailers',
    search: 'Search',
    schedule: 'Schedule',
    watchlist: 'Watchlist',
    player: '1080p Boost',
    settings: 'Settings',
    searchPlaceholder: 'Search anime, genres, studios...',
    myWatchlist: 'My Watchlist',
    snowMode: 'Snow Mode',
    airingNow: 'Latest & Airing',
    topRated: 'Top Rated',
    upcoming: 'Upcoming',
    topTrending: 'Top Trending',
    continueWatching: 'Continue Watching',
    watchByVibe: 'Watch by Vibe',
    surpriseMe: 'Surprise Me',
    helpMeChoose: 'Help Me Choose',
    watchTrailer: 'Watch Trailer',
    addToWatchlist: '+ Watchlist',
    inWatchlist: 'In Watchlist',
    details: 'Details',
    suggestTitle: 'What Should I Watch Next?',
    suggestSubtitle:
      'Pick your mood, time, and preference—we will suggest the best anime for you with reasons and instant 1080p trailers.',
    suggestedForYou: 'Suggested for You',
    trailerTheater: '1080p Trailer Theater',
    nextTrailer: 'Next Trailer',
    upNextTrailers: 'Up Next Trailers',
    weeklySchedule: 'Weekly Airing Schedule',
    exploreAll: 'Explore All Anime',
    soundBoostTitle: '1080p Local Player + Sound Quality Boost',
    statuses: {
      watching: 'Watching',
      completed: 'Completed',
      plan_to_watch: 'Plan to Watch',
      on_hold: 'On Hold',
      dropped: 'Dropped',
    },
  },
  ja: {
    home: 'ホーム',
    forYou: 'おすすめ',
    trailers: '予告編',
    search: '検索',
    schedule: '放送予定',
    watchlist: 'マイリスト',
    player: '1080p 再生',
    settings: '設定',
    searchPlaceholder: 'アニメ・ジャンル・スタジオを検索...',
    myWatchlist: 'マイリスト',
    snowMode: 'スノーモード',
    airingNow: '放送中・最新',
    topRated: '高評価',
    upcoming: '放送予定',
    topTrending: 'トレンド',
    continueWatching: '視聴中',
    watchByVibe: '気分で選ぶ',
    surpriseMe: 'おまかせ',
    helpMeChoose: 'おすすめ診断',
    watchTrailer: '予告編を見る',
    addToWatchlist: '+ リストに追加',
    inWatchlist: 'リスト済み',
    details: '詳細',
    suggestTitle: '次は何を観る？',
    suggestSubtitle:
      '気分や話数、好みに合わせて、理由付きでぴったりのアニメと1080p予告編を提案します。',
    suggestedForYou: 'あなたへのおすすめ',
    trailerTheater: '1080p 予告編シアター',
    nextTrailer: '次の予告編',
    upNextTrailers: '次の予告編一覧',
    weeklySchedule: '週間放送スケジュール',
    exploreAll: 'すべてのアニメを探す',
    soundBoostTitle: '1080p ローカル再生 + サウンドブースト',
    statuses: {
      watching: '視聴中',
      completed: '視聴済み',
      plan_to_watch: '見たい',
      on_hold: '一時停止',
      dropped: '視聴中止',
    },
  },
  hi: {
    home: 'होम',
    forYou: 'आपके लिए',
    trailers: 'ट्रेलर',
    search: 'खोजें',
    schedule: 'शेड्यूल',
    watchlist: 'वॉचलिस्ट',
    player: '1080p बूस्ट',
    settings: 'सेटिंग्स',
    searchPlaceholder: 'एनीमे, जॉनर, स्टूडियो खोजें...',
    myWatchlist: 'मेरी वॉचलिस्ट',
    snowMode: 'स्नो मोड',
    airingNow: 'नवीनतम और जारी',
    topRated: 'शीर्ष रेटेड',
    upcoming: 'आगामी',
    topTrending: 'टॉप ट्रेंडिंग',
    continueWatching: 'देखना जारी रखें',
    watchByVibe: 'मूड के अनुसार',
    surpriseMe: 'सरप्राइज़',
    helpMeChoose: 'चुनने में मदद करें',
    watchTrailer: 'ट्रेलर देखें',
    addToWatchlist: '+ वॉचलिस्ट',
    inWatchlist: 'वॉचलिस्ट में है',
    details: 'विवरण',
    suggestTitle: 'आगे कौन सा एनीमे देखें?',
    suggestSubtitle:
      'अपना मूड, समय और पसंद चुनें—हम कारण और 1080p ट्रेलर के साथ बेहतरीन एनीमे सुझाएंगे।',
    suggestedForYou: 'आपके लिए सुझाव',
    trailerTheater: '1080p ट्रेलर थिएटर',
    nextTrailer: 'अगला ट्रेलर',
    upNextTrailers: 'आगे के ट्रेलर',
    weeklySchedule: 'साप्ताहिक प्रसारण शेड्यूल',
    exploreAll: 'सभी एनीमे खोजें',
    soundBoostTitle: '1080p लोकल प्लेयर + साउंड क्वालिटी बूस्ट',
    statuses: {
      watching: 'देख रहे हैं',
      completed: 'पूरा हुआ',
      plan_to_watch: 'देखने की योजना',
      on_hold: 'रोका हुआ',
      dropped: 'छोड़ा हुआ',
    },
  },
  es: {
    home: 'Inicio',
    forYou: 'Para Ti',
    trailers: 'Tráilers',
    search: 'Buscar',
    schedule: 'Horario',
    watchlist: 'Mi Lista',
    player: '1080p Boost',
    settings: 'Ajustes',
    searchPlaceholder: 'Buscar anime, géneros, estudios...',
    myWatchlist: 'Mi Lista',
    snowMode: 'Modo Nieve',
    airingNow: 'En Emisión',
    topRated: 'Mejor Valorados',
    upcoming: 'Próximos',
    topTrending: 'Tendencias',
    continueWatching: 'Seguir Viendo',
    watchByVibe: 'Por Vibra',
    surpriseMe: 'Sorpréndeme',
    helpMeChoose: 'Ayúdame a Elegir',
    watchTrailer: 'Ver Tráiler',
    addToWatchlist: '+ Mi Lista',
    inWatchlist: 'En Mi Lista',
    details: 'Detalles',
    suggestTitle: '¿Qué Anime Ver Ahora?',
    suggestSubtitle:
      'Elige tu estado de ánimo, duración y preferencia para recibir recomendaciones personalizadas con tráilers 1080p.',
    suggestedForYou: 'Sugeridos para Ti',
    trailerTheater: 'Cine de Tráilers 1080p',
    nextTrailer: 'Siguiente Tráiler',
    upNextTrailers: 'Próximos Tráilers',
    weeklySchedule: 'Horario Semanal',
    exploreAll: 'Explorar Todo el Anime',
    soundBoostTitle: 'Reproductor Local 1080p + Mejora de Sonido',
    statuses: {
      watching: 'Viendo',
      completed: 'Completado',
      plan_to_watch: 'Por Ver',
      on_hold: 'En Pausa',
      dropped: 'Abandonado',
    },
  },
};

export function getAnimeTitle(anime: AnimeMedia, lang: TitleLanguage): string {
  if (lang === 'en') {
    return anime.title.english || anime.title.romaji;
  }
  return anime.title.romaji || anime.title.english || 'Unknown';
}

export function formatScore(score: number | null): string {
  if (!score) return '0.0';
  return (score / 10).toFixed(1);
}

export function formatCountdown(secondsUntil?: number | null): string {
  if (!secondsUntil || secondsUntil <= 0) return 'Aired';
  const days = Math.floor(secondsUntil / 86400);
  const hours = Math.floor((secondsUntil % 86400) / 3600);
  const mins = Math.floor((secondsUntil % 3600) / 60);
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${mins}m`;
  return `${mins}m`;
}
