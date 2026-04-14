import { useEffect } from 'react';
import type { Opening, PlayerColor } from '../../types/opening';
import { useTeaching } from '../../hooks/useTeaching';
import ChessBoard from '../Board/ChessBoard';
import OpeningInfo from '../UI/OpeningInfo';

interface Props {
  opening: Opening;
  playerColor: PlayerColor;
  onBack: () => void;
}

export default function TeachingMode({ opening, playerColor, onBack }: Props) {
  const {
    position, currentNode, currentIndex, lineLength,
    isPlaying, isComplete, step, play, pause, reset, canGoBack, canGoForward,
  } = useTeaching(opening, playerColor);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step('forward');
      if (e.key === 'ArrowLeft') step('back');
      if (e.key === ' ') { e.preventDefault(); isPlaying ? pause() : play(); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [step, play, pause, isPlaying]);

  return (
    <div className="min-h-screen bg-[#1a1a2e] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
        <button onClick={onBack} className="text-slate-400 hover:text-white flex items-center gap-2 transition-colors">
          ← Back
        </button>
        <span className="text-slate-300 font-semibold">Learn: {opening.name}</span>
        <button onClick={reset} className="text-slate-400 hover:text-white text-sm transition-colors">
          Restart
        </button>
      </div>

      {/* Main content */}
      <div className="flex flex-1 gap-6 p-6 max-w-5xl mx-auto w-full">
        {/* Board */}
        <div className="flex flex-col items-center gap-4" style={{ flex: '0 0 auto' }}>
          <div className="relative" style={{ width: 'min(560px, 80vw)' }}>
            <ChessBoard
              position={position}
              playerColor={playerColor}
              areDraggable={false}
            />
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => step('back')}
              disabled={!canGoBack}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg text-white text-lg transition-colors"
              title="Previous (←)"
            >
              ◀
            </button>

            <button
              onClick={isPlaying ? pause : play}
              disabled={isComplete && !canGoForward}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-30 rounded-lg text-white font-semibold transition-colors min-w-[80px]"
            >
              {isPlaying ? '⏸ Pause' : isComplete ? '✓ Done' : '▶ Play'}
            </button>

            <button
              onClick={() => step('forward')}
              disabled={!canGoForward}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg text-white text-lg transition-colors"
              title="Next (→)"
            >
              ▶
            </button>
          </div>

          <p className="text-xs text-slate-500">Use ← → arrow keys or spacebar to navigate</p>

          {/* Progress bar */}
          <div className="w-full bg-slate-700 rounded-full h-1.5">
            <div
              className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${lineLength > 0 ? ((currentIndex + 1) / lineLength) * 100 : 0}%` }}
            />
          </div>
          <p className="text-xs text-slate-500">
            {currentIndex + 1} / {lineLength} moves
          </p>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-4 flex-1 min-w-0">
          <OpeningInfo
            opening={opening}
            currentNode={currentNode}
            moveNumber={currentIndex >= 0 ? currentIndex + 1 : undefined}
          />

          {isComplete && (
            <div className="bg-green-900/30 border border-green-700 rounded-xl p-4 text-center">
              <p className="text-green-400 font-semibold text-lg mb-2">Line Complete!</p>
              <p className="text-slate-300 text-sm mb-4">
                You've learned the main line. Try the Practice mode to test yourself.
              </p>
              <button
                onClick={reset}
                className="px-4 py-2 bg-green-700 hover:bg-green-600 rounded-lg text-white text-sm transition-colors"
              >
                Review Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
