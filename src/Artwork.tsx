import { For, Match, Switch } from 'solid-js';
import type { GameId } from './data';

const skyColors: Record<GameId, readonly [string, string]> = {
  gwent: ['#4d5d3a', '#162c22'],
  planet: ['#304459', '#101e2c'],
  unbrewed: ['#21606a', '#051624'],
};

export default function Artwork(props: { game: GameId }) {
  const id = (name: string) => `${props.game}-${name}`;
  const paint = (name: string) => `url(#${id(name)})`;
  return (
    <svg class="cover-artwork" viewBox="0 0 300 410" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={id('sky')} cx=".5" cy=".5" r=".65">
          <stop stop-color={skyColors[props.game][0]} />
          <stop offset="1" stop-color={skyColors[props.game][1]} />
        </radialGradient>
        <linearGradient id={id('gold')} x1="50" y1="100" x2="240" y2="350" gradientUnits="userSpaceOnUse">
          <stop stop-color="#f2e3b1" /><stop offset=".38" stop-color="#af9868" /><stop offset=".55" stop-color="#f1d6a1" /><stop offset="1" stop-color="#826940" />
        </linearGradient>
        <linearGradient id={id('steel')} x1="125" y1="100" x2="170" y2="280" gradientUnits="userSpaceOnUse">
          <stop stop-color="#e1e3d0" /><stop offset=".48" stop-color="#858f80" /><stop offset=".5" stop-color="#e8e8d9" /><stop offset="1" stop-color="#5f7567" />
        </linearGradient>
        <radialGradient id={id('planet')} cx=".3" cy=".25" r=".8">
          <stop stop-color="#d1e6dc" /><stop offset=".35" stop-color="#7faca9" /><stop offset=".72" stop-color="#345568" /><stop offset="1" stop-color="#142538" />
        </radialGradient>
        <clipPath id={id('sphere')}><circle cx="150" cy="222" r="66" /></clipPath>
        <filter id={id('glow')} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="9" /></filter>
      </defs>
      <path fill={paint('sky')} d="M0 0h300v410H0z" />
      <path d="M14 82V14h68m136 0h68v68m0 246v68h-68m-136 0H14v-68" stroke="#dacb9e" stroke-opacity=".45" />
      <path d="M20 90V20h64m132 0h64v70m0 230v70h-64m-132 0H20v-70" stroke="#dacb9e" stroke-opacity=".17" />
      <Switch>
        <Match when={props.game === 'gwent'}>
          <circle cx="150" cy="202" r="94" stroke="#d6ce9b" stroke-opacity=".17" />
          <circle cx="150" cy="202" r="85" stroke="#d6ce9b" stroke-opacity=".1" stroke-dasharray="1 5" />
          <circle cx="150" cy="185" r="52" fill="#ceb979" opacity=".07" filter={paint('glow')} />
          <path d="m0 302 36-50 19 19 32-57 38 79 29-33 34 29 28-69 39 52 18-12 27 44v106H0Z" fill="#0e201a" opacity=".8" />
          <path d="m0 327 36-26 35 13 41-27 42 36 46-21 43 27 30-19 27 15v85H0Z" fill="#0b1915" />
          <g stroke={paint('gold')} stroke-width="1.4">
            <path d="m98 156 22 9 30-15 30 15 22-9-8 34 10 34-31 31-23 18-23-18-31-31 10-34-8-34Z" fill="#263a2b" />
            <path d="m98 156 34 40 18-14 18 14 34-40-29 18-23-9-23 9-29-18Z" fill="#9e9d73" />
            <path d="m108 196 24 10 18-24 18 24 24-10-19 33-23 27-23-27-19-33Z" fill="#536449" />
            <path d="m132 206 18 11 18-11-10 28-8 10-8-10-10-28Z" fill="#b0af85" />
            <path d="m111 200 19 7-12 7-7-14Zm78 0-19 7 12 7 7-14Z" fill="#ddd4a4" stroke="none" />
            <path d="m143 226 7-4 7 4-7 9-7-9Z" fill="#17281e" stroke="none" />
          </g>
          <g transform="rotate(-30 150 267)"><path d="m147 113 3-15 3 15 5 170-8 15-8-15 5-170Z" fill={paint('steel')} /><path d="M150 115v168" stroke="#f2f2dc" stroke-opacity=".5" /><path d="m126 280 24-6 24 6v7l-24-3-24 3v-7Z" fill={paint('gold')} /><path d="M146 286h8v32h-8z" fill="#8a7853" /><path d="m142 316 8-6 8 6-8 10-8-10Z" fill={paint('gold')} /></g>
          <g transform="rotate(30 150 267)"><path d="m147 113 3-15 3 15 5 170-8 15-8-15 5-170Z" fill={paint('steel')} /><path d="M150 115v168" stroke="#f2f2dc" stroke-opacity=".5" /><path d="m126 280 24-6 24 6v7l-24-3-24 3v-7Z" fill={paint('gold')} /><path d="M146 286h8v32h-8z" fill="#8a7853" /><path d="m142 316 8-6 8 6-8 10-8-10Z" fill={paint('gold')} /></g>
          <path d="m53 145 3 7 7 3-7 3-3 7-3-7-7-3 7-3Zm197 131 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="#d5cb9d" />
        </Match>
        <Match when={props.game === 'planet'}>
          <For each={Array.from({ length: 43 }, (_, i) => i)}>{i => <circle cx={23 + (i * 73) % 254} cy={100 + (i * 47) % 251} r={i % 5 === 0 ? 1.2 : .55} fill="#d5e4dc" opacity={.3 + (i % 4) * .2} />}</For>
          <g stroke="#91bdb9" stroke-opacity=".19"><circle cx="150" cy="222" r="103" /><circle cx="150" cy="222" r="114" stroke-dasharray="1 6" /><path d="M150 103v238M31 222h238" /><path d="m66 138 168 168m0-168L66 306" stroke-dasharray="2 8" /></g>
          <circle cx="150" cy="222" r="73" fill="#94ded3" opacity=".2" filter={paint('glow')} />
          <ellipse cx="150" cy="222" rx="125" ry="34" transform="rotate(-27 150 222)" stroke="#d4c599" stroke-opacity=".6" />
          <circle cx="150" cy="222" r="66" fill={paint('planet')} />
          <g clip-path={paint('sphere')} opacity=".2" stroke="#d0efe3"><path d="M80 192c40-20 92-16 143 12M80 210c40-20 92-16 143 12M80 237c40-20 92-16 143 12M80 255c40-20 92-16 143 12" stroke-width="5" /><ellipse cx="125" cy="217" rx="35" ry="73" transform="rotate(-25 125 217)" /></g>
          <path d="M39 277c11 12 70 1 126-29s103-73 96-82" stroke="#e2cba2" stroke-width="2" />
          <path d="m133 202 34 39m-34 0 34-39" stroke="#e4eee1" stroke-width="1.2" />
          <circle cx="231" cy="146" r="9" fill="#dbcaac" /><circle cx="72" cy="313" r="3" fill="#d5e5d7" />
          <path d="m68 128 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#e1dbbf" />
          <path d="M43 185v-13h13m188 100h13v-13" stroke="#8fbdb9" />
          <text x="39" y="161" fill="#b8d1c9" font-size="5" letter-spacing="1.5">SECTOR 09</text><text x="215" y="297" fill="#b8d1c9" font-size="5" letter-spacing="1">UNKNOWN</text>
        </Match>
        <Match when={props.game === 'unbrewed'}>
          <Raven />
        </Match>
      </Switch>
      <path d="M77 365h146m-125 5h104" stroke="#d3c193" stroke-opacity=".4" />
      <path d="m150 377 3 4-3 4-3-4 3-4Z" fill="#e0d2ac" />
    </svg>
  );
}

function Raven() {
  return (
    <g>
      <defs>
        <linearGradient id="moon" x2="0" y2="1">
          <stop stop-color="#fff3c8" /><stop offset=".6" stop-color="#f1c17d" /><stop offset="1" stop-color="#bf7749" />
        </linearGradient>
        <linearGradient id="plumage" x1=".24" y1="0" x2=".58" y2="1">
          <stop stop-color="#194452" /><stop offset=".42" stop-color="#061721" /><stop offset="1" stop-color="#040e1b" />
        </linearGradient>
        <path id="compass-point" d="M150 328l-5-6 5-22 5 22Z" fill="url(#unbrewed-gold)" />
      </defs>

      {/* Engraved dial and moon */}
      <g stroke="#f6ce86">
        <circle cx="150" cy="228" r="104" stroke-opacity=".45" />
        <circle cx="150" cy="228" r="96" stroke-width="4" stroke-dasharray="1 4.0265" stroke-opacity=".7" />
        <circle cx="150" cy="228" r="88" stroke-width="1.4" />
        <circle cx="150" cy="228" r="82" fill="url(#moon)" />
        <path d="M150 114v19M36 228h19m190 0h19M69 147l15 15m132 0 15-15M69 309l15-15m132 0 15 15" />
      </g>
      <path d="m150 110 4 13-4 8-4-8Zm-121 118 12-4 13 4-13 4Zm242 0-12-4-13 4 13 4ZM53 149l3 8 7 3-7 2-3 9-2-9-8-2 8-3Zm196 130 2 7 6 2-6 2-2 7-2-7-6-2 6-2Z" fill="#f8d28c" />
      <path d="M71 207h88m-92 9h24m-23 28h108m-103 11h35m-23 23h125" stroke="#ffeabb" stroke-width="2" opacity=".5" />

      {/* Raven in profile */}
      <path fill="url(#plumage)" d="M44 239q-1-30 54-45 12-24 43-27 33-4 56 23l-11-5q20 17 24 37l-7-6 21 43-9-5 32 48-13-7 17 27-56-4 23 17-73-5-38-15 9-12-22 11 18-34-14 8 18-32-6 3 4-23-16-9-52 1-14 11Z" />
      <path fill="#2e5967" d="M96 196q-39 7-50 34 12-13 43-15l25 4-18-12 12 1Z" />
      <path d="M48 230q14-14 43-15l23 4M51 225q9-15 38-23" stroke="#7ba4a0" stroke-width="1.5" />
      <path fill="#040e17" d="M80 209q3-5 11-3l-4 3Zm20-5 32-19 32 2-18 5 16 3-30 14-16 14Z" />
      <path d="M103 194q15-23 47-23l-17 6q29-7 51 5-26-7-51 3l-16 6 7-6Z" fill="#468489" />
      <path d="M119 199q8-10 23-6l-8 9-11 1Z" fill="#ef9321" />
      <circle cx="129" cy="197" r="4" fill="#080f19" /><circle cx="131" cy="195" r="1.75" fill="#fff5d7" />
      <path d="M114 194q12-7 30-5" stroke="#9cc2b8" stroke-width="2" />

      {/* Layers of blue-green barbs catch the moonlight */}
      <path fill="#215061" d="M158 180q29 0 44 31l-25-17 10 15-24-15 13-1Zm-5 20 21 6 28 30-29-17 7 12-30-21 16 3Zm-17 21 30 16 10 20-26-20 6 14-26-21 18 7Zm47 9 27 23 20 33-32-31 3 12Z" />
      <path fill="#123444" d="m113 236 17 10-13 22 5-16-9 5Zm23 12 22 18-7 34-10-33-10 19Zm27 7 16 11 17 39-26-23 6 21Zm22 9 25 17 24 30-30-20 4 12Z" />
      <path d="M159 183q18 3 31 15m-32 5 28 16m-39-5 14 9m-30 7 6 9m47-5 21 22m-32-3 16 24m-54-7-15 28m-3-27-8 11m90-5 28 26" stroke="#50a6a5" stroke-width="1.6" />
      <path d="m185 185 16 22-5-4 20 42-5-4 26 44" stroke="#f4c17f" stroke-width="1.6" />

      {/* Compass rose */}
      <g stroke="url(#unbrewed-gold)">
        <path d="M57 328h186m-175 6h33l11 6h76l11-6h33" />
        <circle cx="150" cy="328" r="20" fill="#071b27" />
        <circle cx="150" cy="328" r="15" stroke-dasharray="1 2" />
      </g>
      <For each={[0, 90, 180, 270]}>{angle => <use href="#compass-point" transform={`rotate(${angle} 150 328)`} />}</For>
      <circle cx="150" cy="328" r="4" fill="#081b27" stroke="#e4bb70" />
    </g>
  );
}
