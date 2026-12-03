export type Language = 'ru' | 'en';
export type GameId = 'gwent' | 'planet' | 'throne' | 'azul' | 'farm';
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
    id: 'throne', url: 'https://throne.gubanov.site/',
    title: { ru: 'Игра престолов', en: 'A Game of Thrones' },
    genre: { ru: 'Стратегия и дипломатия', en: 'Strategy & diplomacy' },
    description: {
      ru: 'Большие дома, хрупкие союзы и слишком мало доверия. Вестерос ждёт того, кто займёт Железный трон.',
      en: 'Great houses, fragile alliances, and very little trust. Westeros awaits the one who will claim the Iron Throne.',
    },
    coverTitle: 'THRONES', coverSubtitle: 'EVERY ALLIANCE HAS A PRICE', mark: 'III',
  },
  {
    id: 'azul', url: 'https://azul.gubanov.site/',
    title: { ru: 'Азул', en: 'Azul' },
    genre: { ru: 'Керамическая мозаика', en: 'Tile drafting' },
    description: {
      ru: 'Выбирай плитки с фабрик и собирай мозаику. Сыграй спокойную партию с ботом или позови друзей за общий стол.',
      en: 'Draft tiles from the factories and build your mosaic. Play a quiet game against a bot or invite friends to the table.',
    },
    coverTitle: 'AZUL', coverSubtitle: 'A MOSAIC IN THE MAKING', mark: 'IV',
  },
  {
    id: 'farm', url: 'https://farm.gubanov.site/',
    title: { ru: 'Ферма «Мидоубрук»', en: 'Meadowbrook Farm' },
    genre: { ru: 'Уютная ферма', en: 'Cozy farming' },
    description: {
      ru: 'Выращивай урожай, обустраивай свою ферму и заглядывай в гости к соседям с подарками. Каждый играет в своём темпе.',
      en: 'Grow crops, make the farm your own, and bring gifts when you visit the neighbors. Take it at your own pace.',
    },
    coverTitle: 'MEADOWBROOK', coverSubtitle: 'A FARM OF YOUR OWN', mark: 'V',
  },
];

const ru = {
  brand: 'Игровая деда', room: 'Личная игровая комната',
  title: 'Вечер свободен.', subtitle: 'Ход — за тобой.',
  intro: 'Любимые настолки и уютная ферма. Всё готово к спокойному вечеру.',
  collection: 'Коллекция / 2026', carousel: 'Выбор игры',
  choose: 'Выбрать', selected: 'Выбрана', previous: 'Предыдущая игра', next: 'Следующая игра',
  hint: 'Выбирай игру стрелками', mobileHint: 'Свайпни или нажми на стрелку', play: 'Начать партию',
  browser: 'Прямо в браузере', noInstall: 'Без установки',
  author: 'Собрал дед',
  madeWith: 'Код, настолки и немного свободного времени.', language: 'Язык',
  skip: 'К выбору игры', seo: 'Игровая деда — твой следующий ход',
};

export const copy: Record<Language, typeof ru> = {
  ru,
  en: {
    brand: 'Grandpa’s Game Room', room: 'A personal game room',
    title: 'An evening off.', subtitle: 'Your move.',
    intro: 'Tabletop favourites and a cozy farm. Everything’s set for a quiet evening.',
    collection: 'The collection / 2026', carousel: 'Choose a game',
    choose: 'Select', selected: 'Selected', previous: 'Previous game', next: 'Next game',
    hint: 'Use the arrows to choose a game', mobileHint: 'Swipe or tap an arrow', play: 'Let’s play',
    browser: 'In your browser', noInstall: 'No downloads',
    author: 'Made by grandpa',
    madeWith: 'Code, board games, and a little spare time.', language: 'Language',
    skip: 'Skip to game selection', seo: 'Grandpa’s Game Room — your next move',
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
