import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';

beforeEach(() => {
  history.replaceState(null, '', '/');
  localStorage.clear();
  document.head.innerHTML = '<meta name="description"><meta property="og:title"><meta property="og:description">';
  window.matchMedia = vi.fn().mockReturnValue({ matches: false });
  // jsdom has no PointerEvent constructor; retain the standard pointer fields.
  class TestPointerEvent extends MouseEvent {
    readonly pointerId: number;
    readonly isPrimary: boolean;
    constructor(type: string, init: PointerEventInit = {}) {
      super(type, init);
      this.pointerId = init.pointerId ?? 1;
      this.isPrimary = init.isPrimary ?? true;
    }
  }
  vi.stubGlobal('PointerEvent', TestPointerEvent);
});

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

const playLink = () => screen.getByRole('link', { name: 'Начать партию' });

describe('game room', () => {
  it('opens in Russian with Gwent and the correct game destination', () => {
    render(() => <App />);
    expect(document.documentElement.lang).toBe('ru');
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Гвинт');
    expect(playLink().getAttribute('href')).toBe('https://gwent.gubanov.site/');
  });

  it('cycles all three games in both directions, updating the link and URL', () => {
    render(() => <App />);
    const next = screen.getByRole('button', { name: 'Следующая игра' });
    fireEvent.click(next);
    expect(playLink().getAttribute('href')).toBe('https://puzzle-planet.gubanov.site/');
    expect(new URL(location.href).searchParams.get('game')).toBe('planet');
    fireEvent.click(next);
    expect(playLink().getAttribute('href')).toBe('https://unbrewed.gubanov.site/');
    expect(new URL(location.href).searchParams.get('game')).toBe('unbrewed');
    fireEvent.click(next);
    expect(playLink().getAttribute('href')).toBe('https://gwent.gubanov.site/');
    fireEvent.click(screen.getByRole('button', { name: 'Предыдущая игра' }));
    expect(playLink().getAttribute('href')).toBe('https://unbrewed.gubanov.site/');
  });

  it('supports arrow keys, Home and End from the focused game box', () => {
    render(() => <App />);
    const box = screen.getByRole('button', { name: 'Выбрана: Гвинт' });
    box.focus();
    fireEvent.keyDown(box, { key: 'ArrowRight' });
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Поиск планеты X');
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Выбрана: Поиск планеты X' }));
    fireEvent.keyDown(document.activeElement!, { key: 'End' });
    expect(playLink().getAttribute('href')).toBe('https://unbrewed.gubanov.site/');
    fireEvent.keyDown(document.activeElement!, { key: 'Home' });
    expect(playLink().getAttribute('href')).toBe('https://gwent.gubanov.site/');
    fireEvent.keyDown(document.activeElement!, { key: 'ArrowLeft' });
    expect(playLink().getAttribute('href')).toBe('https://unbrewed.gubanov.site/');
  });

  it('accepts arrow keys before the first click and leaves browser shortcuts alone', () => {
    render(() => <App />);
    fireEvent.keyDown(document.body, { key: 'ArrowRight' });
    fireEvent.keyDown(document.body, { key: 'ArrowLeft', altKey: true });
    expect(playLink().getAttribute('href')).toBe('https://puzzle-planet.gubanov.site/');
  });

  it('selects Unbrewed from the carousel and preserves its link in English', () => {
    render(() => <App />);
    const button = screen.getByRole('button', { name: 'Выбрать: Unbrewed 3D' });
    fireEvent.click(button);
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(playLink().getAttribute('href')).toBe('https://unbrewed.gubanov.site/');
    expect(new URL(location.href).searchParams.get('game')).toBe('unbrewed');
    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(screen.getByRole('button', { name: 'Selected: Unbrewed 3D' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('link', { name: 'Let’s play' }).getAttribute('href')).toBe('https://unbrewed.gubanov.site/');
  });

  it('offers three game boxes and two arrows without a second game selector', () => {
    render(() => <App />);
    const carousel = screen.getByRole('region', { name: 'Выбор игры' });
    expect(carousel.querySelectorAll('button')).toHaveLength(5);
    expect(screen.getAllByRole('button', { name: /^Выбрать: / })).toHaveLength(2);
    expect(screen.getAllByRole('button', { name: /^Выбрана: / })).toHaveLength(1);
  });

  it('translates the selected game, saves language, and retains the selection', () => {
    render(() => <App />);
    fireEvent.click(screen.getByRole('button', { name: 'Следующая игра' }));
    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe('Grandpa’s Game Room');
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('The Search for Planet X');
    expect(screen.getByRole('link', { name: 'Let’s play' }).getAttribute('href')).toBe('https://puzzle-planet.gubanov.site/');
    expect(localStorage.getItem('game-room-language')).toBe('en');
    expect(new URL(location.href).searchParams.get('game')).toBe('planet');
    expect(new URL(location.href).searchParams.get('lang')).toBe('en');
  });

  it('opens a shared game link and gives its language priority over storage', () => {
    localStorage.setItem('game-room-language', 'ru');
    history.replaceState(null, '', '/?lang=en&game=unbrewed');
    render(() => <App />);
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Unbrewed 3D');
    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByRole('link', { name: 'Let’s play' }).getAttribute('href')).toBe('https://unbrewed.gubanov.site/');
  });

  it('continues to work if browser storage is blocked or URL values are invalid', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('Blocked'); });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Blocked'); });
    history.replaceState(null, '', '/?lang=invalid&game=invalid');
    render(() => <App />);
    expect(playLink().getAttribute('href')).toBe('https://gwent.gubanov.site/');
    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(document.documentElement.lang).toBe('en');
  });

  it('changes games on a horizontal swipe and preserves vertical scrolling', () => {
    const { container } = render(() => <App />);
    const stage = container.querySelector('.stage')!;
    fireEvent.pointerDown(stage, { pointerId: 1, isPrimary: true, button: 0, clientX: 250, clientY: 100 });
    fireEvent.pointerUp(stage, { pointerId: 1, clientX: 90, clientY: 110 });
    expect(playLink().getAttribute('href')).toBe('https://puzzle-planet.gubanov.site/');
    fireEvent.pointerDown(stage, { pointerId: 2, isPrimary: true, button: 0, clientX: 100, clientY: 100 });
    fireEvent.pointerUp(stage, { pointerId: 2, clientX: 110, clientY: 260 });
    expect(playLink().getAttribute('href')).toBe('https://puzzle-planet.gubanov.site/');
  });
});
