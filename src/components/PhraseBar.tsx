import { useMemo } from 'react';
import type { ChartChord, ChartNote, ChartPhrase } from '../types/chart';

interface PhraseBarProps {
  phrases: ChartPhrase[];
  notes: ChartNote[];
  chords: ChartChord[];
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
}

export function PhraseBar({
  phrases,
  notes,
  chords,
  currentTime,
  duration,
  onSeek,
}: PhraseBarProps) {
  const safeDuration = Math.max(1, duration);
  const progressPct = Math.min(100, Math.max(0, (currentTime / safeDuration) * 100));

  // One bar per song section sits on top of the highway; its height is how many notes
  // (single notes + chord hits) that section holds.
  const noteCounts = useMemo(() => {
    const counts = phrases.map(() => 0);
    const countAt = (time: number) => {
      for (let i = 0; i < phrases.length; i++) {
        const p = phrases[i];
        if (time >= p.startTime && time < p.endTime) {
          counts[i] += 1;
          return;
        }
      }
    };
    for (const n of notes) countAt(n.time);
    for (const c of chords) countAt(c.time);
    return counts;
  }, [phrases, notes, chords]);

  const maxNotes = Math.max(1, ...noteCounts);

  return (
    <div className="pointer-events-auto w-full max-w-[820px] mx-auto px-4 pt-3">
      <div className="relative h-9 bg-[#06121d]/85 border border-sky-300/25 rounded-sm overflow-hidden shadow-lg">
        {/* Segmented section bars: width = section length, height = notes in it */}
        <div className="flex items-end w-full h-full px-[2px] pt-[3px] pb-[4px] gap-[2px]">
          {phrases.map((p, i) => {
            const span = Math.max(0.5, p.endTime - p.startTime);
            const widthPct = (span / safeDuration) * 100;
            const isActive = currentTime >= p.startTime && currentTime < p.endTime;
            const isPassed = currentTime >= p.endTime;
            const barHeightPct = Math.round(16 + (noteCounts[i] / maxNotes) * 82);

            return (
              <button
                key={p.id}
                type="button"
                title={`${p.name} · ${noteCounts[i]} notes (${Math.round(p.startTime)}s)`}
                onClick={() => onSeek(p.startTime)}
                style={{ width: `${widthPct}%` }}
                className="relative h-full flex items-end bg-slate-900/60 hover:bg-slate-800/80 transition-colors cursor-pointer group border-r border-black/40 last:border-r-0"
              >
                <div
                  style={{ height: `${barHeightPct}%` }}
                  className={`w-full transition-colors ${
                    isActive
                      ? 'bg-fuchsia-400 shadow-[0_0_12px_rgba(232,121,249,0.8)]'
                      : isPassed
                        ? 'bg-purple-500/85'
                        : 'bg-purple-600/70 group-hover:bg-purple-500/85'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Bottom amber playback progress line */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-slate-950/90">
          <div
            style={{ width: `${progressPct}%` }}
            className="h-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]"
          />
        </div>
      </div>
    </div>
  );
}
