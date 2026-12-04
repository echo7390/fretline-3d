import type { ChartLyric } from '../types/chart';

interface LyricsOverlayProps {
  lyrics: ChartLyric[];
  currentTime: number;
}

export function LyricsOverlay({ lyrics, currentTime }: LyricsOverlayProps) {
  if (!lyrics || lyrics.length === 0) return null;

  // Group words into lines using lineBreak flags or ~6 words per line
  const lines: ChartLyric[][] = [];
  let currentLine: ChartLyric[] = [];
  for (const token of lyrics) {
    currentLine.push(token);
    if (token.lineBreak || currentLine.length >= 6) {
      lines.push(currentLine);
      currentLine = [];
    }
  }
  if (currentLine.length > 0) lines.push(currentLine);

  // Find current active line index
  let activeLineIdx = lines.findIndex((line) => {
    const start = line[0].time - 0.6;
    const end = line[line.length - 1].time + line[line.length - 1].duration + 0.8;
    return currentTime >= start && currentTime <= end;
  });

  if (activeLineIdx === -1) {
    activeLineIdx = lines.findIndex((line) => line[0].time > currentTime);
    if (activeLineIdx === -1) return null;
    if (lines[activeLineIdx][0].time - currentTime > 3.5) return null;
  }

  const visibleLines = lines.slice(activeLineIdx, activeLineIdx + 2);

  return (
    <div className="pointer-events-none select-none max-w-lg">
      <div className="flex flex-col gap-0.5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]">
        {visibleLines.map((line, lIdx) => (
          <div key={lIdx} className="flex flex-wrap gap-x-2 text-xl md:text-2xl font-semibold tracking-tight leading-snug">
            {line.map((word, wIdx) => {
              const isSung =
                currentTime >= word.time &&
                currentTime <= word.time + word.duration + 0.2;
              const isPast = currentTime > word.time + word.duration + 0.2;
              return (
                <span
                  key={`${word.time}-${wIdx}`}
                  className={
                    isSung
                      ? 'text-sky-300 drop-shadow-[0_0_10px_rgba(56,189,248,0.85)]'
                      : isPast
                        ? 'text-slate-300'
                        : 'text-white'
                  }
                >
                  {word.text}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
