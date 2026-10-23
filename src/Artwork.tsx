import { For, Match, Switch } from 'solid-js';
import type { GameId } from './data';

export default function Artwork(props: { game: GameId }) {
  const id = (name: string) => `${props.game}-${name}`;
  const paint = (name: string) => `url(#${id(name)})`;
  return (
    <svg class="cover-artwork" viewBox="0 0 300 410" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={id('sky')} cx=".5" cy=".5" r=".65">
          <stop stop-color={props.game === 'gwent' ? '#4d5d3a' : props.game === 'planet' ? '#304459' : '#702d20'} />
          <stop offset="1" stop-color={props.game === 'gwent' ? '#162c22' : props.game === 'planet' ? '#101e2c' : '#2c1917'} />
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
      </Switch>
      <path d="M77 365h146m-125 5h104" stroke="#d3c193" stroke-opacity=".4" />
      <path d="m150 377 3 4-3 4-3-4 3-4Z" fill="#e0d2ac" />
    </svg>
  );
}
