import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { MUSIC_TRACKS, cinematicAudio, type MusicTrack } from '../lib/audio';

interface MusicPlayerProps {
  soundOn: boolean;
  onTogglePlay: () => void;
}

export default function MusicPlayer({ soundOn, onTogglePlay }: MusicPlayerProps) {
  const [open, setOpen] = useState(false);
  const [track, setTrack] = useState<MusicTrack['id']>(cinematicAudio.getTrack());
  const [volume, setVolume] = useState(cinematicAudio.getVolume());

  const handleSelectTrack = (id: MusicTrack['id']) => {
    setTrack(id);
    cinematicAudio.setTrack(id);
    if (!soundOn) {
      onTogglePlay();
    }
  };

  const handleVolumeChange = (next: number) => {
    setVolume(next);
    cinematicAudio.setVolume(next);
  };

  return (
    <div className="relative shrink-0">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={soundOn ? 'Pause celebration music' : 'Play celebration music'}
          aria-pressed={soundOn}
          className="inline-flex h-9 items-center gap-2 whitespace-nowrap shrink-0 rounded-full border border-[#D4AF37]/30 bg-[#111318]/65 px-3 text-xs font-medium tracking-[0.08em] text-[#F7E7B0] backdrop-blur-md transition-colors hover:border-[#F7E7B0] hover:bg-[#D4AF37]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7E7B0] cursor-pointer"
        >
          {soundOn ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          <span className="hidden sm:inline">{soundOn ? 'Music On' : 'Play Music'}</span>
        </button>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Open music track selector"
          aria-expanded={open}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#111318]/65 text-white/75 backdrop-blur-md transition-colors hover:border-[#D4AF37]/50 hover:text-[#F7E7B0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7E7B0] cursor-pointer"
        >
          <Music2 className="h-4 w-4" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="glass-obsidian absolute right-0 top-12 z-50 w-64 rounded-2xl p-4"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium tracking-[0.14em] text-[#D4AF37]">
                Soundtrack
              </p>
              <button
                type="button"
                onClick={onTogglePlay}
                className="text-xs font-medium text-[#F7E7B0] hover:underline cursor-pointer"
              >
                {soundOn ? 'Pause' : 'Play'}
              </button>
            </div>

            <div className="mt-3 space-y-1.5">
              {MUSIC_TRACKS.map((t) => {
                const active = track === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectTrack(t.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#D4AF37]/20 text-[#F7E7B0] border border-[#D4AF37]/40'
                        : 'border border-transparent text-white/75 hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-medium">{t.name}</p>
                      <p className="text-[11px] text-white/45">{t.mood}</p>
                    </div>
                    {active && soundOn && (
                      <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#F7E7B0]" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex items-center gap-2.5 border-t border-white/10 pt-3">
              {soundOn ? (
                <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#F7E7B0]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 shrink-0 text-white/45" />
              )}
              <input
                type="range"
                min={0.05}
                max={1}
                step={0.05}
                value={volume}
                aria-label="Music volume"
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#D4AF37]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
