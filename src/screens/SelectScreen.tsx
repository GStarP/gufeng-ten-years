import type { Game } from "../state/useGame";
import { YEARS } from "../types";
import YearAxis from "../components/YearAxis";
import SongCard from "../components/SongCard";
import SelectionBar from "../components/SelectionBar";

interface Props {
  game: Game;
}
export default function SelectScreen({ game }: Props) {
  const { state, select, advance, jumpTo, songs } = game;
  const year = state.currentYear;
  const list = songs[String(year)] ?? [];
  const selectedIndex = state.selections[year];
  const pickedSong = selectedIndex !== undefined ? list[selectedIndex] : null;
  const allDone = YEARS.every((y) => state.selections[y] !== undefined);
  const canAdvance = selectedIndex !== undefined;

  return (
    <div className="app-frame select-layout">
      <YearAxis
        years={YEARS}
        current={year}
        selectedYears={state.selections}
        onJump={jumpTo}
      />
      <SelectionBar
        picked={
          pickedSong
            ? {
                title: pickedSong.title,
                artist: pickedSong.artist,
                cover: pickedSong.cover,
              }
            : null
        }
        disabled={!canAdvance}
        advanceLabel={allDone ? "完成" : "继续"}
        onAdvance={advance}
      />
      <div className="song-grid" key={year}>
        {list.map((song, i) => (
          <SongCard
            key={i}
            song={song}
            selected={i === selectedIndex}
            onSelect={() => select(year, i)}
          />
        ))}
      </div>
    </div>
  );
}
