import type { ChartSong } from '../types/chart';

interface ArrangementTabsProps {
  songs: ChartSong[];
  activeSongId: string;
  onSelectSong: (song: ChartSong) => void;
}

export function ArrangementTabs({ songs, activeSongId, onSelectSong }: ArrangementTabsProps) {
  if (songs.length < 2) return null;

  return (
    <div className="pointer-events-auto mt-2 flex flex-wrap items-center justify-center gap-1.5">
      <span className="text-[10px] uppercase tracking-[0.18em] text-slate-400">Track</span>
      {songs.map((song) => {
        const isActive = song.id === activeSongId;
        return (
          <button
            key={song.id}
            type="button"
            onClick={() => onSelectSong(song)}
            className={`cursor-pointer rounded border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              isActive
                ? 'border-amber-300/70 bg-amber-400/15 text-amber-200'
                : 'border-white/15 bg-[#06121d]/85 text-slate-200 hover:border-sky-400/50 hover:text-white'
            }`}
          >
            {song.arrangement || 'Track'}
          </button>
        );
      })}
    </div>
  );
}
