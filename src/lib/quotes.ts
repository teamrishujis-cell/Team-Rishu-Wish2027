export interface PersonalQuote {
  id: string;
  text: string;
  theme: string;
}

const UNIVERSAL_QUOTES: ((name: string) => PersonalQuote)[] = [
  (n) => ({
    id: 'horizon',
    theme: 'Vision & Purpose',
    text: `${n}, may 2027 reward your quiet dedication with extraordinary milestones and lasting peace.`,
  }),
  (n) => ({
    id: 'progress',
    theme: 'Growth',
    text: `Every great tomorrow begins with a single thoughtful step — wishing ${n} a year of bold progress and bright clarity.`,
  }),
  (n) => ({
    id: 'grace',
    theme: 'Wisdom & Grace',
    text: `True brilliance is measured by the warmth we leave behind; may ${n} carry light, confidence, and joy throughout 2027.`,
  }),
  (n) => ({
    id: 'innovation',
    theme: 'Future Craft',
    text: `When curiosity meets discipline, the future unfolds beautifully. Here is to an inspired and rewarding 2027, ${n}.`,
  }),
  (n) => ({
    id: 'gratitude',
    theme: 'Lasting Memories',
    text: `May the memories ${n} gathers in 2027 outshine every challenge and turn ordinary days into treasured stories.`,
  }),
  (n) => ({
    id: 'momentum',
    theme: 'New Chapter',
    text: `A new year is an unwritten masterpiece — may ${n} shape 2027 with courage, integrity, and unmistakable grace.`,
  }),
];

// Quietly tailored dignified blessings (no external role labels shown anywhere on the site)
const HONORED_MENTOR_QUOTES: ((name: string) => PersonalQuote)[] = [
  (n) => ({
    id: 'mentor-light',
    theme: 'Timeless Guidance',
    text: `Some people quietly elevate every room they enter — wishing ${n} a 2027 filled with deep honour, good health, and serene joy.`,
  }),
  (n) => ({
    id: 'mentor-legacy',
    theme: 'Respect & Gratitude',
    text: `Wisdom shared with patience shapes brighter futures. May 2027 return boundless pride, peace, and fulfilment to ${n}.`,
  }),
  (n) => ({
    id: 'mentor-inspiration',
    theme: 'Enduring Influence',
    text: `The strongest foundations are built by calm guidance and unwavering dedication. Wishing ${n} a truly remarkable 2027.`,
  }),
];

function isQuietHonoree(rawName: string): boolean {
  const normalized = rawName.toLowerCase().replace(/\s+/g, ' ').trim();
  const tokens = normalized.split(/[^a-z]+/).filter(Boolean);
  return tokens.includes('mohit') || tokens.includes('divya');
}

export function pickRandomQuote(rawName: string, excludeId?: string): PersonalQuote {
  const name = rawName.trim() || 'Friend';
  const poolBuilders = isQuietHonoree(name)
    ? [...HONORED_MENTOR_QUOTES, ...UNIVERSAL_QUOTES]
    : UNIVERSAL_QUOTES;
  const all = poolBuilders.map((fn) => fn(name));
  const filtered = excludeId ? all.filter((q) => q.id !== excludeId) : all;
  const pool = filtered.length > 0 ? filtered : all;
  return pool[Math.floor(Math.random() * pool.length)];
}
