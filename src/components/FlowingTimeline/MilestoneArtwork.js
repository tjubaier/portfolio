import React, { useId } from 'react';

const PALETTES = {
  mathematics: ['#182e2a', '#395a41', '#d7f486'],
  physics: ['#192740', '#314c7c', '#afd4ff'],
  cubing: ['#30233e', '#69465d', '#ffdb84'],
  contest: ['#322437', '#694039', '#ffab92'],
  award: ['#292240', '#554276', '#ddbcff'],
  community: ['#153637', '#28605a', '#93ebcf']
};

function Torus({ color, turn }) {
  const point = (u, v) => {
    const r = 1 + .38 * Math.cos(v);
    const x = r * Math.cos(u), y = r * Math.sin(u), z = .38 * Math.sin(v);
    const a = .75 + turn * .07;
    const yy = y * Math.cos(a) - z * Math.sin(a);
    const zz = y * Math.sin(a) + z * Math.cos(a);
    const xx = x * .94 + zz * .34;
    return [340 + xx * 65, 95 + yy * 57 - zz * 13];
  };
  const line = (fixed, alongU) => Array.from({ length: 73 }, (_, i) => {
    const angle = i / 72 * Math.PI * 2;
    const [x, y] = alongU ? point(angle, fixed) : point(fixed, angle);
    return `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  return <g fill="none" stroke={color}>
    {Array.from({ length: 15 }, (_, i) => <path key={i} d={line(i / 15 * Math.PI * 2, true)} strokeWidth="1.1" opacity=".8" />)}
    {Array.from({ length: 26 }, (_, i) => <path key={i} d={line(i / 26 * Math.PI * 2, false)} strokeWidth=".85" opacity=".62" />)}
  </g>;
}

function Atom({ color, id }) {
  return <g>
    {[0, 60, 120].map((angle, i) => <g key={angle} transform={`rotate(${angle - 18} 340 96)`}>
      <ellipse cx="340" cy="96" rx="65" ry="23" fill="none" stroke={color} strokeWidth="1.7" opacity=".85" />
      <circle cx={i === 0 ? 400 : 290} cy={i === 0 ? 88 : 82} r="4" fill={color} />
    </g>)}
    <circle cx="340" cy="96" r="13" fill={`url(#${id}-shine)`} />
    <circle cx="336" cy="91" r="3" fill={color} opacity=".8" />
  </g>;
}

function Cube({ color }) {
  const faces = [
    [[340, 27], [403, 61], [340, 94], [277, 61]],
    [[277, 61], [340, 94], [340, 158], [277, 125]],
    [[340, 94], [403, 61], [403, 125], [340, 158]]
  ];
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const coords = p => p.join(',');
  return <g stroke={color} strokeWidth="1.6">
    {faces.map((face, i) => <g key={i}>
      <polygon points={face.map(coords).join(' ')} fill={color} fillOpacity={[.36, .16, .25][i]} />
      {[1 / 3, 2 / 3].map(t => <g key={t} opacity=".9">
        <line {...lineProps(mix(face[0], face[1], t), mix(face[3], face[2], t))} />
        <line {...lineProps(mix(face[0], face[3], t), mix(face[1], face[2], t))} />
      </g>)}
    </g>)}
  </g>;
}
function lineProps(a, b) { return { x1: a[0], y1: a[1], x2: b[0], y2: b[1] }; }

function CodeArt({ color }) {
  return <g fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
    <path d="M315 62 L284 95 L315 128 M368 62 L399 95 L368 128 M351 53 L330 138" strokeWidth="5" />
    <path d="M279 142 H308 L320 154 H359 L373 143 H403 M286 49 H305 L318 38 H363 L379 49 H396" strokeWidth="1.2" opacity=".65" />
    {[ [279,142], [403,143], [286,49], [396,49] ].map(([x,y]) => <circle key={x} cx={x} cy={y} r="3" fill={color} />)}
  </g>;
}

function Medal({ color, id }) {
  const star = Array.from({ length: 32 }, (_, i) => {
    const a = i / 32 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 42 : 49;
    return `${340 + Math.cos(a) * r},${79 + Math.sin(a) * r}`;
  }).join(' ');
  return <g stroke={color}>
    <path d="M313 100 L298 155 L318 146 L331 163 L345 108 M347 108 L359 162 L373 147 L391 155 L369 99" fill={color} fillOpacity=".25" strokeWidth="1.5" />
    <polygon points={star} fill={`url(#${id}-shine)`} strokeWidth="1.5" />
    <circle cx="340" cy="79" r="33" fill="#34294c" fillOpacity=".55" strokeWidth="2" />
    <path d="M340 53 L346 71 L365 71 L350 83 L356 101 L340 90 L324 101 L330 83 L315 71 L334 71 Z" fill={color} fillOpacity=".8" />
  </g>;
}

function Network({ color }) {
  const nodes = [[340,92], [299,53], [378,46], [405,104], [367,143], [300,137], [275,92]];
  return <g stroke={color}>
    {nodes.slice(1).map(([x,y], i) => <g key={i} opacity=".8">
      <line x1="340" y1="92" x2={x} y2={y} strokeWidth="1.5" />
      <line x1={x} y1={y} x2={nodes[(i + 1) % 6 + 1][0]} y2={nodes[(i + 1) % 6 + 1][1]} strokeWidth="1" />
    </g>)}
    {nodes.map(([x,y], i) => <g key={i}><circle cx={x} cy={y} r={i ? 8 : 15} fill={color} fillOpacity=".18" /><circle cx={x} cy={y} r={i ? 3 : 6} fill={color} /></g>)}
  </g>;
}

export default function MilestoneArtwork({ category, variant }) {
  const id = `art-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const [dark, mid, light] = PALETTES[category];
  return <svg viewBox="0 0 480 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true" width="100%" height="100%">
    <defs>
      <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={dark} /><stop offset="1" stopColor={mid} /></linearGradient>
      <radialGradient id={`${id}-shine`}><stop stopColor={light} /><stop offset=".38" stopColor={light} /><stop offset="1" stopColor={mid} /></radialGradient>
      <radialGradient id={`${id}-halo`}><stop stopColor={light} stopOpacity=".14" /><stop offset="1" stopColor={light} stopOpacity="0" /></radialGradient>
      <pattern id={`${id}-grid`} width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke={light} strokeOpacity=".1" strokeWidth=".7" /></pattern>
      <linearGradient id={`${id}-fade`}><stop stopColor={dark} stopOpacity=".65" /><stop offset=".55" stopColor={dark} stopOpacity="0" /></linearGradient>
    </defs>
    <rect width="480" height="190" fill={`url(#${id}-bg)`} />
    <rect width="480" height="190" fill={`url(#${id}-grid)`} />
    <ellipse cx="340" cy="96" rx="132" ry="98" fill={`url(#${id}-halo)`} />
    <g fill="none" stroke={light} opacity=".12">
      {[54, 75, 96, 117].map(r => <ellipse key={r} cx="340" cy="95" rx={r} ry={r * .68} transform="rotate(-19 340 95)" />)}
      <path d="M226 95H455 M340 12V178" strokeDasharray="3 5" />
    </g>
    {category === 'mathematics' && <Torus color={light} turn={variant} />}
    {category === 'physics' && <Atom color={light} id={id} />}
    {category === 'cubing' && <Cube color={light} />}
    {category === 'contest' && <CodeArt color={light} />}
    {category === 'award' && <Medal color={light} id={id} />}
    {category === 'community' && <Network color={light} />}
    <rect width="235" height="190" fill={`url(#${id}-fade)`} />
  </svg>;
}
