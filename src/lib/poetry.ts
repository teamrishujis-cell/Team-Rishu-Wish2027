export interface NamePoem {
  title: string;
  lines: [string, string, string, string];
  style: string;
}

const UNIVERSAL_TEMPLATES: ((name: string) => NamePoem)[] = [
  (n) => ({
    title: 'Golden Horizon',
    style: 'New Year Verse',
    lines: [
      `Dear ${n}, a shining sunrise greets your name today,`,
      'With gentle peace and purpose lighting every way.',
      'May 2027 turn your hopes to skies of gold,',
      'And fill each bright tomorrow with joy a hundredfold.',
    ],
  }),
  (n) => ({
    title: 'Sparks of Tomorrow',
    style: 'Future Vision',
    lines: [
      'Across the glowing promise of the year we greet,',
      `Your presence, ${n}, makes every step ahead feel complete.`,
      'Where dreams meet bold invention and thoughtful minds unite,',
      'May every day of 2027 shine purposeful and bright.',
    ],
  }),
  (n) => ({
    title: 'A Song for 2027',
    style: 'Warm Wishes',
    lines: [
      `In ${n}'s story, brand-new chapters softly start,`,
      'Guided by courage, clarity, and a generous heart.',
      'May memories gather warmly like lanterns in the night,',
      'And every quiet milestone turn ordinary hours bright.',
    ],
  }),
  (n) => ({
    title: 'Stars & Wonder',
    style: 'Celebration Verse',
    lines: [
      'A brilliant year awaits ahead, radiant and new,',
      `Every golden wish this evening turns its light toward ${n}.`,
      'Through peaceful mornings, steady leaps, and wisdom richly earned,',
      'May every grace and happiness be warmly, deeply turned.',
    ],
  }),
  (n) => ({
    title: 'Built with Heart',
    style: 'Inspiration',
    lines: [
      'Not every spark is silicon, nor every glow a screen,',
      `The brightest light shines through the grace of souls like ${n}.`,
      'So step into this brand-new year with wonder in your eyes,',
      'And watch your finest, boldest dreams unfold across the skies.',
    ],
  }),
];

const HONORED_TEMPLATES: ((name: string) => NamePoem)[] = [
  (n) => ({
    title: 'Guiding Light',
    style: 'Elevated Verse',
    lines: [
      `With steady poise and clarity, ${n}, you light the way,`,
      'Turning quiet dedication into strength for every day.',
      'May 2027 honour you with peace, delight, and cheer,',
      'And gather proud, rewarding moments all throughout the year.',
    ],
  }),
  (n) => ({
    title: 'Timeless Grace',
    style: 'Respectful Tribute',
    lines: [
      'Long after trends have drifted past and seasons gently turn,',
      `The warmth and insight shared by ${n} stay bright in all we learn.`,
      'May this New Year reward your path with health and calm delight,',
      'And crown each new endeavour with serenity and light.',
    ],
  }),
];

function isQuietHonoree(rawName: string): boolean {
  const tokens = rawName.toLowerCase().split(/[^a-z]+/).filter(Boolean);
  return tokens.includes('mohit') || tokens.includes('divya');
}

export function pickRandomPoem(rawName: string, excludeTitle?: string): NamePoem {
  const name = rawName.trim() || 'Friend';
  const builders = isQuietHonoree(name)
    ? [...HONORED_TEMPLATES, ...UNIVERSAL_TEMPLATES]
    : UNIVERSAL_TEMPLATES;
  const all = builders.map((fn) => fn(name));
  const filtered = excludeTitle ? all.filter((p) => p.title !== excludeTitle) : all;
  const pool = filtered.length > 0 ? filtered : all;
  return pool[Math.floor(Math.random() * pool.length)];
}
