import { useFreePlay } from '../../hooks/useFreePlay';
import type { PlayerColor } from '../../types/opening';
import ChessBoard from '../Board/ChessBoard';
import MoveHistory from '../UI/MoveHistory';

interface Props {
  playerColor: PlayerColor;
  onBack: () => void;
}

export default function FreePlayMode({ playerColor, onBack }: Props) {
  const {
    position, isPlayerTurn, status, winner, moveHistory, onDrop, reset, resign,
  } = useFreePlay(playerColor);

  const isGameOver = status !== 'playing';

  const statusMessage = (() => {
    if (status === 'checkmate') {
      return winner === 'player' ? '🏆 You win by checkmate!' : '♟ Bot wins by checkmate.';
    }
    if (status === 'stalemate') return '🤝 Draw by stalemate.';
    if (status === 'draw') return '🤝 Draw.';
    return isPlayerTurn ? '🎯 Your turn' : '⏳ Bot thinking...';
  })();

  return (
    <div className="min-h-screen bg-[#1a1a2e] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
        <button onClick={onBack} className="text-slate-400 hover:text-white flex items-center gap-2 transition-colors">
          ← Back
        </button>
        <span className="text-slate-300 font-semibold">Free Play</span>
        <div className="flex gap-3">
          {!isGameOver && (
            <button
              onClick={resign}
              className="text-sm text-red-400 hover:text-red-300 transition-colors"
            >
              Resign
            </button>
          )}
          <button onClick={reset} className="text-sm text-slate-400 hover:text-white transition-colors">
            New Game
          </button>
        </div>
      </div>

      <div className="flex flex-1 gap-6 p-6 max-w-5xl mx-auto w-full">
        {/* Board */}
        <div className="flex flex-col items-center gap-4" style={{ flex: '0 0 auto' }}>
          <div style={{ width: 'min(560px, 80vw)' }}>
            <ChessBoard
              position={position}
              playerColor={playerColor}
              onPieceDrop={onDrop}
              areDraggable={isPlayerTurn && !isGameOver}
            />
          </div>

          <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
            isGameOver
              ? winner === 'player' ? 'bg-green-900/40 text-green-300' : 'bg-red-900/40 text-red-300'
              : isPlayerTurn ? 'bg-blue-900/40 text-blue-300' : 'bg-slate-800 text-slate-400'
          }`}>
            {statusMessage}
          </div>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-4 flex-1 min-w-0">
          <div className="bg-[#1e2030] rounded-lg p-4">
            <h3 className="text-sm font-semibold text-slate-300 mb-1">Free Play</h3>
            <p className="text-slate-400 text-xs">
              Playing as <span className="text-blue-400 capitalize font-medium">{playerColor}</span> against a heuristic bot.
            </p>
          </div>

          <div className="flex-1 overflow-hidden">
            <MoveHistory moves={moveHistory} />
          </div>

          {isGameOver && (
            <div className={`border rounded-xl p-4 text-center ${
              winner === 'player'
                ? 'bg-green-900/30 border-green-700'
                : winner === 'bot'
                ? 'bg-red-900/30 border-red-700'
                : 'bg-slate-800 border-slate-700'
            }`}>
              <p className={`font-semibold text-lg mb-2 ${
                winner === 'player' ? 'text-green-400' :
                winner === 'bot' ? 'text-red-400' : 'text-slate-300'
              }`}>
                {statusMessage}
              </p>
              <button
                onClick={reset}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white text-sm transition-colors"
              >
                Play Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
