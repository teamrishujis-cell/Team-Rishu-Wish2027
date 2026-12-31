import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ParticleCanvas, { type SceneMode } from './components/ParticleCanvas';
import IntroSlide from './components/slides/IntroSlide';
import DirectorSlide from './components/slides/DirectorSlide';
import PortalSlide from './components/slides/PortalSlide';
import CountdownSlide from './components/slides/CountdownSlide';
import CelebrationSlide from './components/slides/CelebrationSlide';
import TechFunSlide from './components/slides/TechFunSlide';
import MemoryKeeperSlide from './components/slides/MemoryKeeperSlide';
import FinaleSlide from './components/slides/FinaleSlide';
import ShareModal from './components/ShareModal';
import MusicPlayer from './components/MusicPlayer';
import { cinematicAudio } from './lib/audio';
import { pickRandomPoem, type NamePoem } from './lib/poetry';
import { pickRandomQuote, type PersonalQuote } from './lib/quotes';
import { sanitizeRecipientName } from './lib/share';
import { assetUrl } from './lib/assets';

const SWARNIM_LOGO = assetUrl('/assets/aistudio/WhatsApp_Image_2026-11-23_at_10.59.51_PM_d3bc2254.jpeg');

const SLIDE_ORDER: SceneMode[] = [
  'intro',
  'director',
  'portal',
  'countdown',
  'celebration',
  'techfun',
  'memories',
  'finale',
];

const NAV_ITEMS: { id: SceneMode; label: string }[] = [
  { id: 'intro', label: 'Intro' },
  { id: 'director', label: 'Director' },
  { id: 'portal', label: 'Personalise' },
  { id: 'celebration', label: 'Poetry' },
  { id: 'techfun', label: 'AI & Quiz' },
  { id: 'memories', label: 'Card Studio' },
  { id: 'finale', label: 'About' },
];

export default function App() {
  const initialSharedName = useMemo(() => {
    if (typeof window === 'undefined') return '';
    const params = new URLSearchParams(window.location.search);
    return sanitizeRecipientName(params.get('to') || '');
  }, []);

  const [mode, setMode] = useState<SceneMode>('intro');
  const [recipientName, setRecipientName] = useState<string>(initialSharedName);
  const [poem, setPoem] = useState<NamePoem>(() =>
    pickRandomPoem(initialSharedName || 'Friend')
  );
  const [quote, setQuote] = useState<PersonalQuote>(() =>
    pickRandomQuote(initialSharedName || 'Friend')
  );

  const [burstKey, setBurstKey] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const effectiveName = recipientName || 'Friend';
  const currentIndex = SLIDE_ORDER.indexOf(mode);

  const triggerBurst = useCallback(() => {
    setBurstKey((k) => k + 1);
  }, []);

  const handleShufflePoem = useCallback(() => {
    setPoem((prev) => pickRandomPoem(effectiveName, prev.title));
    cinematicAudio.playChime(523.25, 0.25);
  }, [effectiveName]);

  const handleShuffleQuote = useCallback(() => {
    setQuote((prev) => pickRandomQuote(effectiveName, prev.id));
    cinematicAudio.playChime(587.33, 0.22);
  }, [effectiveName]);

  const goToMode = useCallback(
    (target: SceneMode) => {
      if ((target === 'countdown' || target === 'celebration') && !recipientName) {
        setMode('portal');
        return;
      }
      setMode(target);
      if (target === 'celebration' || target === 'finale') {
        triggerBurst();
      }
      if (target === 'director' || target === 'techfun' || target === 'memories') {
        cinematicAudio.playChime(440, 0.22);
      }
    },
    [recipientName, triggerBurst]
  );

  const handleEnterFromIntro = useCallback(() => {
    cinematicAudio.playChime(523.25, 0.36);
    setMode('director');
  }, []);

  const handleContinueFromDirector = useCallback(() => {
    cinematicAudio.playChime(523.25, 0.3);
    if (recipientName) {
      setMode('countdown');
    } else {
      setMode('portal');
    }
  }, [recipientName]);

  const handleSubmitName = useCallback((name: string) => {
    setRecipientName(name);
    setPoem(pickRandomPoem(name));
    setQuote(pickRandomQuote(name));
    cinematicAudio.playChime(587.33, 0.42);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('to', name);
      window.history.replaceState({}, '', url.toString());
    }
    setMode('countdown');
  }, []);

  const handleCreateAnother = useCallback(() => {
    setRecipientName('');
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('to');
      window.history.replaceState({}, '', url.toString());
    }
    setMode('portal');
  }, []);

  const handleCountdownComplete = useCallback(() => {
    setMode('celebration');
    triggerBurst();
  }, [triggerBurst]);

  const handleSendNoteToMemories = useCallback((noteText: string, mood: string) => {
    if (noteText.trim()) {
      setQuote({
        id: `custom-${Date.now()}`,
        text: noteText.trim().slice(0, 150),
        theme: mood || '2027 Reflection',
      });
    }
    setMode('memories');
  }, []);

  const handlePrev = useCallback(() => {
    if (currentIndex <= 0) return;
    if (mode === 'celebration') {
      setMode('portal');
      return;
    }
    setMode(SLIDE_ORDER[currentIndex - 1]);
  }, [currentIndex, mode]);

  const handleNext = useCallback(() => {
    if (currentIndex >= SLIDE_ORDER.length - 1) return;
    if (mode === 'intro') {
      handleEnterFromIntro();
      return;
    }
    if (mode === 'director') {
      handleContinueFromDirector();
      return;
    }
    if (mode === 'portal') {
      if (recipientName) setMode('countdown');
      return;
    }
    goToMode(SLIDE_ORDER[currentIndex + 1]);
  }, [currentIndex, goToMode, handleContinueFromDirector, handleEnterFromIntro, mode, recipientName]);

  const handleToggleMusic = () => {
    const enabled = cinematicAudio.toggle();
    setSoundOn(enabled);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (shareOpen) {
        if (e.key === 'Escape') setShareOpen(false);
        return;
      }
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.key === 'ArrowRight') handleNext();
      else if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, shareOpen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (shareOpen) return;
    const target = e.target as HTMLElement | null;
    if (target && target.closest('input, textarea, select, button, blockquote')) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (shareOpen || touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const interactiveBursts = mode === 'celebration' || mode === 'finale';
  const showNextArrow = mode !== 'finale' && !(mode === 'portal' && !recipientName);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative min-h-dvh w-full overflow-hidden bg-[#050505] text-white"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <ParticleCanvas
          mode={mode}
          burstKey={burstKey}
          interactiveBursts={interactiveBursts}
        />

        {/* Clean 3-Zone Top Bar with Official Swarnim Inotecs Logo */}
        <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between gap-4 bg-gradient-to-b from-[#050505]/92 via-[#050505]/55 to-transparent px-4 sm:px-8">
          <button
            type="button"
            onClick={() => setMode('intro')}
            className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7E7B0] cursor-pointer"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#D4AF37]/40 bg-white p-0.5">
              <img
                src={SWARNIM_LOGO}
                alt="Swarnim Inotecs logo"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-display text-sm font-semibold tracking-[0.18em] text-white/95 transition-colors hover:text-[#F7E7B0] sm:text-base">
              SWARNIM INOTECS
            </span>
          </button>

          <nav
            aria-label="Experience chapters"
            className="hidden items-center gap-5 xl:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                mode === item.id || (mode === 'countdown' && item.id === 'celebration');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToMode(item.id)}
                  className={`relative whitespace-nowrap shrink-0 py-1 text-xs font-medium tracking-[0.12em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7E7B0] cursor-pointer ${
                    isActive ? 'text-[#F7E7B0]' : 'text-white/55 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-[#F7E7B0] to-transparent"
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <MusicPlayer soundOn={soundOn} onTogglePlay={handleToggleMusic} />
        </header>

        <main className="relative z-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {mode === 'intro' && (
                <IntroSlide
                  onEnter={handleEnterFromIntro}
                  prefilledName={recipientName || undefined}
                />
              )}

              {mode === 'director' && (
                <DirectorSlide onNext={handleContinueFromDirector} />
              )}

              {mode === 'portal' && (
                <PortalSlide
                  initialName={recipientName}
                  onSubmitName={handleSubmitName}
                />
              )}

              {mode === 'countdown' && (
                <CountdownSlide
                  name={effectiveName}
                  onComplete={handleCountdownComplete}
                  onBurst={triggerBurst}
                />
              )}

              {mode === 'celebration' && (
                <CelebrationSlide
                  name={effectiveName}
                  poem={poem}
                  quote={quote}
                  onShufflePoem={handleShufflePoem}
                  onShuffleQuote={handleShuffleQuote}
                  onSaveQuoteToMemories={handleSendNoteToMemories}
                  onNext={() => goToMode('techfun')}
                  onCelebrateBurst={triggerBurst}
                />
              )}

              {mode === 'techfun' && (
                <TechFunSlide
                  name={effectiveName}
                  onNext={() => goToMode('memories')}
                  onSendVibeToMemories={handleSendNoteToMemories}
                />
              )}

              {mode === 'memories' && (
                <MemoryKeeperSlide
                  defaultName={effectiveName}
                  quote={quote}
                  onNameChange={(next) => setRecipientName(next)}
                  onShuffleQuote={handleShuffleQuote}
                  onNext={() => goToMode('finale')}
                />
              )}

              {mode === 'finale' && (
                <FinaleSlide
                  name={effectiveName}
                  onShare={() => setShareOpen(true)}
                  onCreateAnother={handleCreateAnother}
                  onReplayCelebration={() => setMode('countdown')}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="fixed inset-x-0 bottom-0 z-40 flex h-14 items-center justify-between bg-gradient-to-t from-[#050505]/92 via-[#050505]/50 to-transparent px-4 sm:px-8">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentIndex <= 0}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111318]/55 text-white/75 backdrop-blur-md transition-colors hover:border-[#D4AF37]/50 hover:text-[#F7E7B0] disabled:pointer-events-none disabled:opacity-20 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            className="flex items-center gap-1.5"
            aria-label={`Slide ${currentIndex + 1} of ${SLIDE_ORDER.length}`}
          >
            {SLIDE_ORDER.map((step, idx) => {
              const active = idx === currentIndex;
              const visited = idx < currentIndex;
              return (
                <button
                  key={step}
                  type="button"
                  onClick={() => goToMode(step)}
                  aria-label={`Go to ${step} slide`}
                  className="group flex h-8 items-center px-0.5 cursor-pointer"
                >
                  <span
                    className={`block h-[2px] rounded-full transition-all duration-300 ${
                      active
                        ? 'w-7 bg-[#F7E7B0]'
                        : visited
                          ? 'w-4 bg-[#D4AF37]/60 group-hover:bg-[#F7E7B0]'
                          : 'w-3 bg-white/20 group-hover:bg-white/45'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            disabled={!showNextArrow}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111318]/55 text-white/75 backdrop-blur-md transition-colors hover:border-[#D4AF37]/50 hover:text-[#F7E7B0] disabled:pointer-events-none disabled:opacity-20 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </footer>

        <ShareModal
          open={shareOpen}
          onClose={() => setShareOpen(false)}
          name={effectiveName}
          poem={poem}
          quote={quote}
        />
      </div>
    </MotionConfig>
  );
}
