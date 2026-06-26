import type { Game } from '../state/useGame'
import { YEARS } from '../types'
import YearAxis from '../components/YearAxis'
import SongCard from '../components/SongCard'
import SelectionBar from '../components/SelectionBar'

interface Props {
  game: Game
}
export default function SelectScreen({ game }: Props) {
  const { state, select, nextYear, finish, jumpTo, songs } = game
  const year = state.currentYear
  const list = songs[String(year)] ?? []
  const selectedIndex = state.selections[year]
  const pickedSong = selectedIndex !== undefined ? list[selectedIndex] : null
  const isLast = year === 2025
  const allDone = YEARS.every((y) => state.selections[y] !== undefined)
  const canAdvance = isLast ? allDone : selectedIndex !== undefined

  return (
    <div className="app-frame">
      <YearAxis years={YEARS} current={year} selectedYears={state.selections} onJump={jumpTo} />
      <div className="song-grid fade-in" key={year}>
        {list.map((song, i) => (
          <SongCard
            key={i}
            song={song}
            selected={i === selectedIndex}
            onSelect={() => select(year, i)}
          />
        ))}
      </div>
      <SelectionBar
        picked={pickedSong ? { title: pickedSong.title, artist: pickedSong.artist } : null}
        isLast={isLast}
        canAdvance={canAdvance}
        onNext={nextYear}
        onFinish={finish}
      />
    </div>
  )
}
