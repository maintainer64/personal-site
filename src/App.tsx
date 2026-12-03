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
    document.title = text().seo;
    document.querySelector('meta[name="description"]')?.setAttribute('content', text().intro);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', text().seo);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', text().intro);
    const url = new URL(location.href);
    url.searchParams.set('lang', language());
    url.searchParams.set('game', game().id);
    history.replaceState(null, '', url);
  });

  const onKeyDown: JSX.EventHandler<HTMLElement, KeyboardEvent> = event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      select(event.key === 'Home' ? 0 : games.length - 1);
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

  onMount(() => { reducedMotion = matchMedia('(prefers-reduced-motion: reduce)'); });
  onCleanup(() => cancelAnimationFrame(animationFrame));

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
        <span class="header-caption"><span class="status-dot" />{text().room}</span>
        <div class="languages" role="group" aria-label={text().language}>
          <For each={['ru', 'en'] as const}>{locale => <button lang={locale} aria-pressed={language() === locale} onClick={() => changeLanguage(locale)}>{locale.toUpperCase()}</button>}</For>
        </div>
      </header>

      <main class="frame">
        <div class="intro">
          <div><p class="eyebrow">{text().collection}</p><h1>{text().title}<br /><span>{text().subtitle}</span></h1></div>
          <p class="intro-description">{text().intro}<span class="intro-signature">by gubanov<span aria-hidden="true">↙</span></span></p>
        </div>

        <section class="collection" id="collection" aria-label={text().carousel} aria-describedby="carousel-hint" aria-roledescription={language() === 'ru' ? 'карусель' : 'carousel'} onKeyDown={onKeyDown}>
          <div class="carousel-controls">
            <span class="interaction-hint" id="carousel-hint"><svg viewBox="0 0 24 16" aria-hidden="true"><path d="m5 4-4 4 4 4m14-8 4 4-4 4M1 8h22" fill="none" stroke="currentColor" /></svg><span class="desktop-hint">{text().hint}</span><span class="mobile-hint">{text().mobileHint}</span></span>
            <span class="counter"><span>0{active() + 1}</span> / 0{games.length}</span>
            <span class="keyboard-hint" aria-hidden="true"><kbd>←</kbd><kbd>→</kbd></span>
          </div>
          <div class="carousel-viewport">
            <div class="stage" ref={stage} onPointerMove={onPointerMove} onPointerLeave={resetTilt} onPointerCancel={resetTilt} onPointerDown={event => { if (event.isPrimary && event.button === 0) down = { x: event.clientX, y: event.clientY, pointer: event.pointerId }; }} onPointerUp={onPointerUp}>
              <div class="room-watermark" aria-hidden="true">ONE MORE ROUND</div>
              <div class="stage-floor" aria-hidden="true"><div class="floor-ring" /><div class="floor-ring second-ring" /></div>
              <div class="carousel-world">
                <For each={games}>{(item, index) => {
                  const offset = () => positionFrom(index(), active());
                  return (
                    <button
                      class="game-position"
                      classList={{ 'is-active': offset() === 0, 'is-distant': Math.abs(offset()) > 1 }}
                      data-game={item.id}
                      style={{ '--offset': offset(), '--distance': Math.abs(offset()), '--stack-order': 3 - Math.abs(offset()) } as JSX.CSSProperties}
                      aria-label={`${offset() === 0 ? text().selected : text().choose}: ${item.title[language()]}`}
                      aria-pressed={offset() === 0}
                      tabIndex={Math.abs(offset()) > 1 ? -1 : undefined}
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
                      <span class="selection-caption"><span class="selection-dot" />{item.title[language()]}</span>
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

          <div class="game-detail" aria-live="polite" aria-atomic="true">
            <div class="detail-title"><span class="eyebrow">{game().genre[language()]}</span><h2>{game().title[language()]}</h2></div>
            <p class="detail-description">{game().description[language()]}</p>
            <div class="play-area"><a class="play-button" href={game().url}><span>{text().play}</span><Arrow /></a><span class="play-note"><span class="status-dot" />{text().browser}<span class="note-divider">/</span>{text().noInstall}</span></div>
          </div>

          <div class="game-index" role="group" aria-label={text().carousel}>
            <For each={games}>{(item, index) => <button classList={{ chosen: index() === active() }} onClick={() => select(index())} aria-pressed={index() === active()}><span class="index-number">0{index() + 1}</span><span>{item.title[language()]}</span><span class="index-symbol" aria-hidden="true">{index() === active() ? '↗' : '+'}</span></button>}</For>
          </div>
        </section>
      </main>

      <footer class="footer frame"><div><span>{text().author}</span><span class="footer-note">{text().madeWith}</span></div><div class="footer-links"><a href="https://github.com/maintainer64">GitHub ↗</a></div></footer>
    </div>
  );
}
