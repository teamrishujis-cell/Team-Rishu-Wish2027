import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, Brain, Check, Cpu, Lightbulb, RefreshCw, Sparkles, Users } from 'lucide-react';
import MagneticButton from '../MagneticButton';
import { assetUrl } from '../../lib/assets';

const AI_ROBOTICS_IMG = assetUrl('/src/assets/images/ai_robotics_gold_2027_1798740701712.jpg');

interface TechFunSlideProps {
  name: string;
  onNext: () => void;
  onSendVibeToMemories: (vibeText: string, mood: string) => void;
}

interface QuizQuestion {
  id: string;
  question: string;
  options: { label: string; spirit: 'visionary' | 'builder' | 'heart' | 'spark' }[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 'superpower',
    question: 'What is your superpower walking into 2027?',
    options: [
      { label: 'Kindness & Wisdom', spirit: 'heart' },
      { label: 'Bold Curiosity', spirit: 'spark' },
      { label: 'Unstoppable Focus', spirit: 'builder' },
      { label: 'Inspiring Confidence', spirit: 'visionary' },
    ],
  },
  {
    id: 'companion',
    question: 'Pick your dream AI or robotics helper for 2027:',
    options: [
      { label: 'Research & Strategy AI', spirit: 'visionary' },
      { label: 'Helpful Everyday Robot', spirit: 'heart' },
      { label: 'Creative Design & Code Bot', spirit: 'builder' },
      { label: 'Explorer & Imaging Drone', spirit: 'spark' },
    ],
  },
  {
    id: 'goal',
    question: 'What excites you most about the New Year?',
    options: [
      { label: 'Mastering something new', spirit: 'spark' },
      { label: 'Quality time with loved ones', spirit: 'heart' },
      { label: 'Building ambitious ideas', spirit: 'builder' },
      { label: 'Good health & clarity', spirit: 'visionary' },
    ],
  },
  {
    id: 'energy',
    question: 'Choose your 2027 theme energy:',
    options: [
      { label: 'Golden & Bright', spirit: 'visionary' },
      { label: 'Calm & Grounded', spirit: 'heart' },
      { label: 'Inventive & Bold', spirit: 'builder' },
      { label: 'Ready to Soar', spirit: 'spark' },
    ],
  },
];

const SPIRIT_RESULTS = {
  visionary: {
    title: 'The Golden Visionary',
    quote: 'You turn quiet clarity into lasting inspiration for everyone around you.',
    badge: 'Wisdom & Bright Ideas',
  },
  builder: {
    title: 'The Future Architect',
    quote: 'With creativity and discipline, you make tomorrow feel possible today.',
    badge: 'AI & Maker Spirit',
  },
  heart: {
    title: 'The Guiding Light',
    quote: 'Grace, warmth, and thoughtfulness shine brighter wherever you go.',
    badge: 'Warmth & Balance',
  },
  spark: {
    title: 'The Fearless Explorer',
    quote: 'Every thoughtful question you ask opens a brand-new door in 2027.',
    badge: 'Curiosity & Growth',
  },
};

const TECH_HIGHLIGHTS = [
  {
    icon: Brain,
    title: 'Human-First AI',
    desc: 'Intelligent tools that amplify curiosity, clarity, and creativity for everyone.',
  },
  {
    icon: Bot,
    title: 'Purposeful Robotics',
    desc: 'Thoughtful automation designed to assist daily life and turn bold ideas into reality.',
  },
  {
    icon: Lightbulb,
    title: 'Continuous Learning',
    desc: 'Blending future-ready knowledge with timeless values and calm discernment.',
  },
  {
    icon: Users,
    title: 'Shared Progress',
    desc: 'Technology shines brightest when it brings people closer in harmony and pride.',
  },
];

export default function TechFunSlide({
  name,
  onNext,
  onSendVibeToMemories,
}: TechFunSlideProps) {
  const [tab, setTab] = useState<'lab' | 'quiz'>('lab');
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const isComplete = answeredCount === QUESTIONS.length;

  const computeSpirit = (): keyof typeof SPIRIT_RESULTS => {
    const counts: Record<keyof typeof SPIRIT_RESULTS, number> = {
      visionary: 0,
      builder: 0,
      heart: 0,
      spark: 0,
    };
    QUESTIONS.forEach((q) => {
      const idx = answers[q.id];
      if (idx !== undefined) {
        counts[q.options[idx].spirit] += 1;
      }
    });
    return (Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ??
      'visionary') as keyof typeof SPIRIT_RESULTS;
  };

  const result = isComplete ? SPIRIT_RESULTS[computeSpirit()] : null;

  const handleShareResultToWall = () => {
    if (!result) return;
    onSendVibeToMemories(result.quote, result.title);
  };

  return (
    <section className="relative flex min-h-dvh w-full items-center justify-center overflow-y-auto bg-[#050505] px-5 py-24 sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(212,175,55,0.12)_0%,transparent_55%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mx-auto w-full max-w-5xl"
      >
        <div className="flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
          <div>
            <p className="text-xs font-medium tracking-[0.26em] text-[#D4AF37]">
              AI · ROBOTICS · INTERACTIVE
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Future Lab 2027
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Explore Future Lab or Interactive Quiz"
            className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/30 bg-[#111318]/80 p-1 backdrop-blur-md"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'lab'}
              onClick={() => setTab('lab')}
              className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold tracking-[0.08em] transition-colors cursor-pointer ${
                tab === 'lab'
                  ? 'bg-gold-metallic text-[#050505]'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Cpu className="h-3.5 w-3.5" />
              AI &amp; Robotics
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'quiz'}
              onClick={() => setTab('quiz')}
              className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold tracking-[0.08em] transition-colors cursor-pointer ${
                tab === 'quiz'
                  ? 'bg-gold-metallic text-[#050505]'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              2027 Quiz
              {answeredCount > 0 && !isComplete && (
                <span className="tabular-nums opacity-80">
                  ({answeredCount}/{QUESTIONS.length})
                </span>
              )}
            </button>
          </div>
        </div>

        {tab === 'lab' ? (
          <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/25 bg-[#0a0a0c] lg:col-span-7">
              <img
                src={AI_ROBOTICS_IMG}
                alt="Robotic hand connecting with a golden holographic neural network"
                referrerPolicy="no-referrer"
                className="h-72 w-full object-cover lg:h-full"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-[#050505]/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-xs font-medium tracking-[0.2em] text-[#F7E7B0]">
                  A Warm Welcome to Everyone
                </p>
                <p className="font-display mt-2 text-xl font-semibold leading-snug text-white sm:text-2xl">
                  Where intelligent technology meets human grace, curiosity, and enduring values.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {TECH_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="glass-obsidian flex items-start gap-4 rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F7E7B0]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/65">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row lg:col-span-12">
              <p className="text-sm text-white/60">
                Take a quick, stylish reflection quiz, <span className="text-[#F7E7B0]">{name}</span>.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <MagneticButton onClick={() => setTab('quiz')}>
                  <Sparkles className="h-4 w-4" />
                  <span>START 2027 QUIZ</span>
                </MagneticButton>
                <MagneticButton variant="ghost" onClick={onNext}>
                  <span>CARD STUDIO</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-7 space-y-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {QUESTIONS.map((q, qIndex) => (
                <div key={q.id} className="glass-obsidian rounded-2xl p-6">
                  <p className="text-xs font-medium tracking-[0.18em] text-[#D4AF37]">
                    Question {qIndex + 1} of {QUESTIONS.length}
                  </p>
                  <h3 className="font-display mt-2 text-lg font-semibold leading-snug text-white">
                    {q.question}
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {q.options.map((opt, idx) => {
                      const selected = answers[q.id] === idx;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                          className={`flex min-h-[46px] items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all duration-150 cursor-pointer ${
                            selected
                              ? 'border-[#F7E7B0] bg-[#D4AF37]/20 text-white shadow-[0_0_24px_rgba(212,175,55,0.22)]'
                              : 'border-white/12 bg-white/[0.03] text-white/75 hover:border-[#D4AF37]/45 hover:text-white'
                          }`}
                        >
                          <span className="leading-tight">{opt.label}</span>
                          {selected && <Check className="h-4 w-4 shrink-0 text-[#F7E7B0]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {result ? (
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="glass-obsidian rounded-3xl border border-[#F7E7B0]/45 p-7 text-center sm:p-9"
              >
                <p className="text-xs font-medium tracking-[0.26em] text-[#D4AF37]">
                  {name.toUpperCase()} · {result.badge.toUpperCase()}
                </p>
                <h3 className="font-display text-gold-metallic mt-3 text-2xl font-bold sm:text-4xl">
                  {result.title}
                </h3>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                  {result.quote}
                </p>
                <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <MagneticButton onClick={handleShareResultToWall} className="w-full sm:w-auto">
                    <span>CREATE GREETING CARD</span>
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                  <MagneticButton
                    variant="ghost"
                    onClick={() => setAnswers({})}
                    className="w-full sm:w-auto"
                  >
                    <RefreshCw className="h-4 w-4" />
                    <span>RETAKE QUIZ</span>
                  </MagneticButton>
                </div>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-between gap-4 pt-1 sm:flex-row">
                <p className="tabular-nums text-sm text-white/60">
                  Answered {answeredCount} of {QUESTIONS.length} — select one choice per card to unlock your 2027 reflection.
                </p>
                <MagneticButton variant="ghost" onClick={onNext}>
                  <span>CONTINUE</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </section>
  );
}
