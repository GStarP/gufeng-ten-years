import { useGame } from './state/useGame'
import HomeScreen from './screens/HomeScreen'
import SelectScreen from './screens/SelectScreen'
import NameScreen from './screens/NameScreen'
import ResultScreen from './screens/ResultScreen'
import DevConsole from './components/DevConsole'

export default function App() {
  const game = useGame()
  return (
    <>
      <div className="app-frame">
        {game.state.screen === 'home' && <HomeScreen onStart={game.start} />}
        {game.state.screen === 'select' && <SelectScreen game={game} />}
        {game.state.screen === 'name' && <NameScreen game={game} />}
        {game.state.screen === 'result' && <ResultScreen game={game} />}
      </div>
      <DevConsole game={game} />
    </>
  )
}
