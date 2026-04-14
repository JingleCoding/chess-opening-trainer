import { useQuiz } from '../../hooks/useQuiz';
import type { Opening, PlayerColor } from '../../types/opening';
import ChessBoard from '../Board/ChessBoard';
import OpeningInfo from '../UI/OpeningInfo';
import MoveHistory from '../UI/MoveHistory';
import MoveFeedback from '../UI/MoveFeedback';

interface Props {
  opening: Opening;
  playerColor: PlayerColor;
  onBack: () => void;
}

export default function QuizMode({ opening, playerColor, onBack }: Props) {
  const {
    position, feedback, correctMoves, totalMoves,
    isComplete, moveHistory, isPlayerTurn, onDrop, reset,
  } = useQuiz(opening, playerColor);

  const scorePercent = totalMoves > 0 ? Math.round((correctMoves / totalMoves) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#1a1a2e] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
        <button onClick={onBack} className="text-slate-400 hover:text-white flex items-center gap-2 transition-colors">
          ← Back
        </button>
        <span className="text-slate-300 font-semibold">Practice: {opening.name}</span>
        <button onClick={reset} className="text-slate-400 hover:text-white text-sm transition-colors">
          Restart
        </button>
      </div>

      <div className="flex flex-1 gap-6 p-6 max-w-5xl mx-auto w-full">
        {/* Board */}
        <div className="flex flex-col items-center gap-4" style={{ flex: '0 0 auto' }}>
          <div className="relative" style={{ width: 'min(560px, 80vw)' }}>
            <div className="relative">
              <ChessBoard
                position={position}
                playerColor={playerColor}
                onPieceDrop={onDrop}
                areDraggable={isPlayerTurn && !isComplete}
              />
              <MoveFeedback feedback={feedback} />
            </div>
          </div>

          {/* Turn indicator */}
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
            isComplete
              ? 'bg-purple-900/40 text-purple-300'
              : isPlayerTurn
              ? 'bg-blue-900/40 text-blue-300'
              : 'bg-slate-800 text-slate-400'
          }`}>
            {isComplete
              ? '✓ Opening complete'
              : isPlayerTurn
              ? '🎯 Your turn — find the best move!'
              : '⏳ Opponent thinking...'}
          </div>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-4 flex-1 min-w-0">
          {/* Score */}
          <div className="bg-[#1e2030] rounded-lg p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Score</h3>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold text-white">{scorePercent}%</span>
              <span className="text-slate-400 text-sm mb-1">{correctMoves}/{totalMoves} correct</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  scorePercent >= 80 ? 'bg-green-500' : scorePercent >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${scorePercent}%` }}
              />
            </div>
          </div>

          <OpeningInfo opening={opening} currentNode={null} />

          <div className="flex-1 overflow-hidden">
            <MoveHistory moves={moveHistory} />
          </div>

          {isComplete && (
            <div className="bg-purple-900/30 border border-purple-700 rounded-xl p-4 text-center">
              <p className="text-purple-300 font-semibold text-lg mb-1">Session Complete!</p>
              <p className="text-slate-300 text-sm mb-1">Score: {correctMoves}/{totalMoves} ({scorePercent}%)</p>
              <p className="text-slate-400 text-xs mb-4">
                {scorePercent === 100 ? 'Perfect! You know this opening cold.' :
                 scorePercent >= 80 ? 'Great job! Keep practicing to nail it.' :
                 'Keep at it — the patterns will click!'}
              </p>
              <button
                onClick={reset}
                className="px-4 py-2 bg-purple-700 hover:bg-purple-600 rounded-lg text-white text-sm transition-colors"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
