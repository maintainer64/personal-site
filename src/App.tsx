import { createEffect, createMemo, createSignal, For, onCleanup, onMount } from 'solid-js';
import type { JSX } from 'solid-js';
import Artwork from './Artwork';
import { copy, games, positionFrom, readLanguage, wrapIndex } from './data';
import type { Language } from './data';

function Arrow(props: { direction?: 'left' | 'right' }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ transform: props.direction === 'left' ? 'rotate(180deg)' : undefined }}><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>;
}

export default function App() {
  const initialGame = games.findIndex(game => game.id === new URLSearchParams(location.search).get('game'));
  const [language, setLanguage] = createSignal<Language>(readLanguage());
  const [active, setActive] = createSignal(initialGame < 0 ? 0 : initialGame);
  const text = createMemo(() => copy[language()]);
  const game = createMemo(() => games[active()]);
  const select = (index: number) => setActive(wrapIndex(index));
  const move = (direction: number) => select(active() + direction);
  let stage: HTMLDivElement | undefined;
  let down: { x: number; y: number; pointer: number } | undefined;
  let suppressClickUntil = 0;
  let animationFrame = 0;
  let reducedMotion: MediaQueryList | undefined;

  const changeLanguage = (next: Language) => {
    setLanguage(next);
    try { localStorage.setItem('game-room-language', next); } catch { /* Optional preference. */ }
  };

  createEffect(() => {
    document.documentElement.lang = language();
    document.title = text().brand;
    document.querySelector('meta[name="description"]')?.setAttribute('content', text().description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', text().brand);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', text().description);
    const url = new URL(location.href);
    url.searchParams.set('lang', language());
    url.searchParams.set('game', game().id);
    history.replaceState(null, '', url);
  });

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      move(event.key === 'ArrowRight' ? 1 : -1);
    } else if ((event.key === 'Home' || event.key === 'End') && event.target instanceof Element && event.target.closest('#collection')) {
      select(event.key === 'Home' ? 0 : games.length - 1);
    } else {
      return;
    }
    event.preventDefault();
    if (event.target instanceof Element && event.target.matches('.game-position')) {
      stage?.querySelector<HTMLButtonElement>('.is-active')?.focus({ preventScroll: true });
    }
  };

  const onPointerMove: JSX.EventHandler<HTMLDivElement, PointerEvent> = event => {
    if (event.pointerType !== 'mouse' || reducedMotion?.matches || !stage) return;
    const bounds = stage.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    cancelAnimationFrame(animationFrame);
    animationFrame = requestAnimationFrame(() => {
      stage?.style.setProperty('--tilt-x', `${-y * 5}deg`);
      stage?.style.setProperty('--tilt-y', `${x * 8}deg`);
      stage?.style.setProperty('--light-x', `${50 + x * 60}%`);
    });
  };

  const resetTilt = () => {
    cancelAnimationFrame(animationFrame);
    stage?.style.setProperty('--tilt-x', '0deg');
    stage?.style.setProperty('--tilt-y', '0deg');
    stage?.style.setProperty('--light-x', '50%');
    down = undefined;
  };

  const onPointerUp: JSX.EventHandler<HTMLDivElement, PointerEvent> = event => {
    if (!down || down.pointer !== event.pointerId) return;
    const dx = event.clientX - down.x;
    const dy = event.clientY - down.y;
    down = undefined;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      move(dx < 0 ? 1 : -1);
      suppressClickUntil = performance.now() + 350;
    }
  };

  onMount(() => {
    reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    document.addEventListener('keydown', onKeyDown);
  });
  onCleanup(() => {
    cancelAnimationFrame(animationFrame);
    document.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div class="game-room" data-theme={game().id}>
      <a class="skip-link" href="#collection">{text().skip}</a>
      <div class="ambient-light" aria-hidden="true" />
      <div class="room-grain" aria-hidden="true" />
      <header class="header frame">
        <a class="brand" href="/" aria-label={text().brand}>
          <svg class="brand-symbol" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="m20 3 16 9v16l-16 9-16-9V12l16-9Z" stroke="currentColor" /><path d="m4 12 16 9 16-9M20 21v16M12 8l16 9v16" stroke="currentColor" /><circle cx="20" cy="12" r="2" fill="currentColor" /></svg>
          <span>{text().brand}<span class="brand-period">.</span></span>
        </a>
        <a class="github-link" href="https://github.com/maintainer64" aria-label="GitHub">
          GitHub <Arrow />
        </a>
        <div class="languages" role="group" aria-label={text().language}>
          <For each={['ru', 'en'] as const}>{locale => <button lang={locale} aria-pressed={language() === locale} onClick={() => changeLanguage(locale)}>{locale.toUpperCase()}</button>}</For>
        </div>
      </header>

      <main class="frame">
        <div class="intro">
          <h1>{text().title} <span>{text().subtitle}</span></h1>
          <span class="interaction-hint" id="carousel-hint">
            <span class="desktop-hint">{text().hint}<kbd aria-hidden="true">←</kbd><kbd aria-hidden="true">→</kbd></span>
            <span class="mobile-hint">{text().mobileHint} <span aria-hidden="true">↔</span></span>
          </span>
        </div>

        <section class="collection" aria-describedby="carousel-hint" id="collection" aria-label={text().carousel} aria-roledescription={language() === 'ru' ? 'карусель' : 'carousel'}>
          <div class="carousel-viewport">
            <div class="stage" ref={stage} onPointerMove={onPointerMove} onPointerLeave={resetTilt} onPointerCancel={resetTilt} onPointerDown={event => { if (event.isPrimary && event.button === 0) down = { x: event.clientX, y: event.clientY, pointer: event.pointerId }; }} onPointerUp={onPointerUp}>
              <div class="stage-floor" aria-hidden="true" />
              <div class="carousel-world">
                <For each={games}>{(item, index) => {
                  const offset = () => positionFrom(index(), active());
                  const distance = () => Math.abs(offset());
                  return (
                    <button
                      class="game-position"
                      classList={{ 'is-active': offset() === 0 }}
                      data-game={item.id}
                      style={{ '--offset': offset(), '--distance': distance() }}
                      aria-label={`${offset() === 0 ? text().selected : text().choose}: ${item.title[language()]}`}
                      aria-pressed={offset() === 0}
                      onClick={() => { if (performance.now() > suppressClickUntil) select(index()); }}
                    >
                      <span class="box-shadow" />
                      <span class="game-box">
                        <span class="box-spine"><span>DED / {item.mark}</span><span>{item.coverTitle}</span><span>↟</span></span>
                        <span class="box-top" />
                        <span class="box-cover">
                          <Artwork game={item.id} />
                          <span class="cover-series">DED’S COLLECTION <span>{item.mark}</span></span>
                          <span class="cover-heading">{item.coverTitle}</span>
                          <span class="cover-subtitle">{item.coverSubtitle}</span>
                          <span class="cover-edition">BROWSER EDITION <span>✳</span> VOL. 0{index() + 1}</span>
                        </span>
                        <span class="box-edge" />
                      </span>
                    </button>
                  );
                }}</For>
              </div>
            </div>
            <div class="stage-navigation">
              <button class="stage-arrow" type="button" onClick={() => move(-1)} aria-label={text().previous} title={text().previous}><Arrow direction="left" /></button>
              <button class="stage-arrow" type="button" onClick={() => move(1)} aria-label={text().next} title={text().next}><Arrow /></button>
            </div>
          </div>

          <div class="counter" aria-hidden="true">
            <span>0{active() + 1}</span>
            <For each={games}>{(_, index) => <i classList={{ current: index() === active() }} />}</For>
            <span>0{games.length}</span>
          </div>

          <div class="game-detail" aria-live="polite" aria-atomic="true">
            <div class="detail-title"><span class="eyebrow">{game().genre[language()]}</span><h2>{game().title[language()]}</h2></div>
            <p class="detail-description">{game().description[language()]}</p>
            <a class="play-button" href={game().url}><span>{text().play}</span><Arrow /></a>
          </div>
        </section>
      </main>
    </div>
  );
}
