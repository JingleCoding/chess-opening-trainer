import { useState } from 'react';
import type { Opening, PlayerColor, GameMode } from './types/opening';
import ColorPicker from './components/Setup/ColorPicker';
import OpeningSelector from './components/Setup/OpeningSelector';
import ModePicker from './components/Setup/ModePicker';
import TeachingMode from './components/Modes/TeachingMode';
import QuizMode from './components/Modes/QuizMode';
import FreePlayMode from './components/Modes/FreePlayMode';

type Screen = 'color' | 'opening' | 'mode' | 'game';

export default function App() {
  const [screen, setScreen] = useState<Screen>('color');
  const [playerColor, setPlayerColor] = useState<PlayerColor>('white');
  const [selectedOpening, setSelectedOpening] = useState<Opening | null>(null);
  const [gameMode, setGameMode] = useState<GameMode>('learn');

  const handleColorSelect = (color: PlayerColor) => {
    setPlayerColor(color);
    setScreen('opening');
  };

  const handleOpeningSelect = (opening: Opening) => {
    setSelectedOpening(opening);
    setScreen('mode');
  };

  const handleModeSelect = (mode: GameMode) => {
    setGameMode(mode);
    setScreen('game');
  };

  if (screen === 'color') {
    return <ColorPicker onSelect={handleColorSelect} />;
  }

  if (screen === 'opening') {
    return (
      <OpeningSelector
        playerColor={playerColor}
        onSelect={handleOpeningSelect}
        onBack={() => setScreen('color')}
      />
    );
  }

  if (screen === 'mode' && selectedOpening) {
    return (
      <ModePicker
        opening={selectedOpening}
        playerColor={playerColor}
        onSelect={handleModeSelect}
        onBack={() => setScreen('opening')}
      />
    );
  }

  if (screen === 'game' && selectedOpening) {
    if (gameMode === 'learn') {
      return (
        <TeachingMode
          opening={selectedOpening}
          playerColor={playerColor}
          onBack={() => setScreen('mode')}
        />
      );
    }
    if (gameMode === 'quiz') {
      return (
        <QuizMode
          opening={selectedOpening}
          playerColor={playerColor}
          onBack={() => setScreen('mode')}
        />
      );
    }
    if (gameMode === 'freeplay') {
      return (
        <FreePlayMode
          playerColor={playerColor}
          onBack={() => setScreen('mode')}
        />
      );
    }
  }

  return <ColorPicker onSelect={handleColorSelect} />;
}
