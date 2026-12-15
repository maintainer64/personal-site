export type Language = 'ru' | 'en';
export type GameId = 'gwent' | 'planet' | 'unbrewed';
type Localized<T> = Record<Language, T>;

export interface Game {
  id: GameId;
  url: string;
  title: Localized<string>;
  genre: Localized<string>;
  description: Localized<string>;
  coverTitle: string;
  coverSubtitle: string;
  mark: string;
}

export const games: readonly Game[] = [
  {
    id: 'gwent', url: 'https://gwent.gubanov.site/',
    title: { ru: 'Гвинт', en: 'Gwent' },
    genre: { ru: 'Карточная тактика', en: 'Card tactics' },
    description: {
      ru: 'Две армии. Три раунда. Одна последняя карта, которую стоило приберечь. Гвинт из мира «Ведьмака» — теперь в браузере.',
      en: 'Two armies. Three rounds. One last card you should have saved. Gwent from the world of The Witcher, brought to your browser.',
    },
    coverTitle: 'GWENT', coverSubtitle: 'THE ART OF THE LAST CARD', mark: 'I',
  },
  {
    id: 'planet', url: 'https://puzzle-planet.gubanov.site/',
    title: { ru: 'Поиск планеты X', en: 'The Search for Planet X' },
    genre: { ru: 'Космическая дедукция', en: 'Cosmic deduction' },
    description: {
      ru: 'Космос хранит один секрет. Собирай наблюдения, исключай невозможное и найди планету, которую ещё никто не видел.',
      en: 'The sky is keeping a secret. Gather observations, rule out the impossible, and find the planet no one has seen.',
    },
    coverTitle: 'PLANET X', coverSubtitle: 'THE TRUTH IS OUT THERE', mark: 'II',
  },
  {
    id: 'unbrewed', url: 'https://unbrewed.gubanov.site/',
    title: { ru: 'Unbrewed 3D', en: 'Unbrewed 3D' },
    genre: { ru: 'Тактические дуэли', en: 'Tactical duels' },
    description: {
      ru: 'Сможет ли Робин Гуд одолеть Дракулу? Выбери героя и сыграй с друзьями или ботами в духе Unmatched.',
      en: 'Can Robin Hood outwit Dracula? Pick a hero and take on friends or bots in a battle inspired by Unmatched.',
    },
    coverTitle: 'UNBREWED', coverSubtitle: '3D', mark: 'III',
  },
];

const ru = {
  brand: 'Игровая деда',
  title: 'Вечер свободен.', subtitle: 'Ход — за тобой.',
  hint: 'Листай стрелками', mobileHint: 'Листай свайпом',
  description: 'Гвинт, Поиск планеты X и Unbrewed 3D в браузере.',
  carousel: 'Выбор игры',
  choose: 'Выбрать', selected: 'Выбрана', previous: 'Предыдущая игра', next: 'Следующая игра',
  play: 'Начать партию',
  language: 'Язык',
  skip: 'К выбору игры',
};

export const copy: Record<Language, typeof ru> = {
  ru,
  en: {
    brand: 'Grandpa’s Game Room',
    title: 'An evening off.', subtitle: 'Your move.',
    hint: 'Use the arrow keys', mobileHint: 'Swipe to browse',
    description: 'Play Gwent, The Search for Planet X and Unbrewed 3D in your browser.',
    carousel: 'Choose a game',
    choose: 'Select', selected: 'Selected', previous: 'Previous game', next: 'Next game',
    play: 'Let’s play',
    language: 'Language',
    skip: 'Skip to game selection',
  },
};

export function wrapIndex(index: number): number {
  return ((index % games.length) + games.length) % games.length;
}

export function positionFrom(index: number, active: number): number {
  const position = wrapIndex(index - active);
  return position > games.length / 2 ? position - games.length : position;
}

export function readLanguage(): Language {
  const query = new URLSearchParams(window.location.search).get('lang');
  if (query === 'en' || query === 'ru') return query;
  try {
    const stored = localStorage.getItem('game-room-language');
    if (stored === 'en' || stored === 'ru') return stored;
  } catch { /* A private browser can disable localStorage. */ }
  return 'ru';
}
