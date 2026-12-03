import { For, Match, Switch } from 'solid-js';
import type { GameId } from './data';

const skyColors: Record<GameId, readonly [string, string]> = {
  gwent: ['#4d5d3a', '#162c22'],
  planet: ['#304459', '#101e2c'],
  throne: ['#702d20', '#2c1917'],
  azul: ['#426486', '#13243d'],
  farm: ['#795d39', '#26291c'],
};

const ceramic = [
  { x: 81, y: 147, fill: '#cedddd', ink: '#315782' },
  { x: 155, y: 147, fill: '#315d88', ink: '#dbdfce' },
  { x: 81, y: 221, fill: '#4d7293', ink: '#e2d8b8' },
  { x: 155, y: 221, fill: '#d9d5bf', ink: '#284e74' },
];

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
        <Match when={props.game === 'throne'}>
          <circle cx="150" cy="211" r="85" stroke="#d1a279" stroke-opacity=".2" />
          <path d="M71 319V180a79 79 0 0 1 158 0v139m-147 0V180a68 68 0 0 1 136 0v139" stroke="#c69a6c" stroke-opacity=".25" />
          <For each={[-4, -3, -2, -1, 0, 1, 2, 3, 4]}>{i => <g transform={`rotate(${i * 7} 150 307)`}><path d={`m147 ${124 + Math.abs(i) * 9} 3-16 3 16 2 173h-10l2-173Z`} fill={paint('steel')} opacity={.43 + (4 - Math.abs(i)) * .08} /><path d="M141 270h18v4h-18z" fill="#9b8159" /></g>}</For>
          <path d="m102 263 48-25 48 25v45l-48 24-48-24v-45Z" fill="#281c17" stroke="#a88b59" /><path d="m112 270 38-20 38 20v31l-38 19-38-19v-31Z" fill="#5c3623" stroke="#a88b59" stroke-opacity=".5" />
          <path d="m120 271 16 11 14-25 14 25 16-11-9 31h-42l-9-31Z" fill={paint('gold')} /><path d="M128 305h44" stroke="#d3b983" stroke-width="3" /><path d="m147 282 3-5 3 5-3 5-3-5Z" fill="#59351e" />
          <path d="M100 329h100v9H100zm-15 12h130v8H85z" fill="#89724f" /><path d="M110 352h80" stroke="#b39266" stroke-opacity=".5" />
          <path d="m42 289 12-39 12 39m168-70 12-39 12 39" stroke="#bd6540" stroke-opacity=".4" /><circle cx="54" cy="248" r="3" fill="#e3994e" /><circle cx="246" cy="178" r="3" fill="#e3994e" />
          <circle cx="54" cy="248" r="9" fill="#e67e3a" opacity=".4" filter={paint('glow')} /><circle cx="246" cy="178" r="9" fill="#e67e3a" opacity=".4" filter={paint('glow')} />
        </Match>
        <Match when={props.game === 'azul'}>
          <circle cx="150" cy="218" r="102" stroke="#b7d2e0" stroke-opacity=".32" />
          <circle cx="150" cy="218" r="112" stroke="#b7d2e0" stroke-opacity=".18" stroke-dasharray="1 5" />
          <circle cx="150" cy="218" r="78" fill="#8dbbe3" opacity=".25" filter={paint('glow')} />
          <g transform="rotate(-12 150 218)">
            <For each={ceramic}>{tile => <g transform={`translate(${tile.x} ${tile.y})`}>
              <rect x="1" y="5" width="64" height="64" rx="7" fill="#142435" />
              <rect width="64" height="64" rx="7" fill={tile.fill} stroke="#ede3c7" stroke-opacity=".7" />
              <rect x="5" y="5" width="54" height="54" rx="5" stroke={tile.ink} stroke-opacity=".58" />
              <path d="M32 10c4 13 13 18 22 22-11 3-17 10-22 22-5-12-11-19-22-22 9-4 18-9 22-22Z" stroke={tile.ink} stroke-width="1.6" />
              <path d="M32 32c-12 0-17-13-10-17 6-3 9 7 10 17Zm0 0c0-12 13-17 17-10 3 6-7 9-17 10Zm0 0c12 0 17 13 10 17-6 3-9-7-10-17Zm0 0c0 12-13 17-17 10-3-6 7-9 17-10Z" fill={tile.ink} />
              <circle cx="32" cy="32" r="2.6" fill={tile.fill} />
            </g>}</For>
          </g>
          <path d="m47 160 5 7-5 7-5-7Zm206 103 5 7-5 7-5-7ZM74 306l3 4-3 4-3-4Zm149-185 3 4-3 4-3-4Z" fill="#bcd4de" />
        </Match>
        <Match when={props.game === 'farm'}>
          <circle cx="150" cy="215" r="102" stroke="#e1c48a" stroke-opacity=".3" />
          <circle cx="150" cy="215" r="113" stroke="#e1c48a" stroke-opacity=".16" stroke-dasharray="1 5" />
          <circle cx="190" cy="169" r="34" fill="#e9bd74" opacity=".2" filter={paint('glow')} />
          <circle cx="190" cy="169" r="26" fill="#dbba77" />
          <path d="M36 227c37-43 68-48 100-17 25-22 64-40 128-5v82H36Z" fill="#626747" />
          <path d="M35 250c61-32 104-43 140-16 34-12 57-9 90 9v45l-115 51L35 283Z" fill="#878457" />
          <path d="M35 277c62-21 87-21 117-13 38-18 77-9 113 0v23l-115 52L35 283Z" fill="#725d39" />
          <path d="M50 282c42-14 69-15 95-9m-77 18c39-13 65-12 90-7m-74 15c38-11 60-9 92-4m-74 13c38-7 61-7 90-4m-74 12c35-6 66-3 90-2" stroke="#c9a568" stroke-width="1.4" stroke-opacity=".62" />
          <path d="m99 227 43-16 37 17v34l-37 18-43-17Z" fill="#826445" stroke="#bc9d66" />
          <path d="m142 211 37 17v34l-37 18Z" fill="#bd905c" />
          <path d="m89 228 27-40 44-16 31 56-12 6-26-43-31 44Z" fill="#963f32" stroke="#d29166" />
          <path d="m116 188 44-16-7 19-31 44-33-7Z" fill="#b0674b" />
          <path d="m154 244 16-7v19l-16 8Z" fill="#523b2b" />
          <path d="m110 237 11 5v9l-11-5Zm19 8 9 4v9l-9-4Z" fill="#f1ce7d" />
          <path d="M64 258v-35m158 50v-40m17 35v-24" stroke="#684c36" stroke-width="3" />
          <path d="M52 234c-2-12 4-20 12-22 8 1 15 9 13 18-3 12-21 17-25 4Zm154 13c-1-15 8-24 16-24 9 1 16 11 13 21-5 13-23 16-29 3Zm23 9c-2-8 3-15 10-15 6 0 11 5 10 12-3 9-16 12-20 3Z" fill="#4a5f3d" stroke="#958650" />
          <path d="M56 159c5-4 10-4 15 0 6-4 11-4 16-1m136 34c4-3 8-3 12 0 5-3 9-3 13-1" stroke="#ead4a7" stroke-linecap="round" stroke-opacity=".75" />
        </Match>
      </Switch>
      <path d="M77 365h146m-125 5h104" stroke="#d3c193" stroke-opacity=".4" />
      <path d="m150 377 3 4-3 4-3-4 3-4Z" fill="#e0d2ac" />
    </svg>
  );
}
