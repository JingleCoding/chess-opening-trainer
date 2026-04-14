import type { Opening, PlayerColor } from '../../types/opening';
import { ALL_OPENINGS } from '../../data/openings';

interface Props {
  playerColor: PlayerColor;
  onSelect: (opening: Opening) => void;
  onBack: () => void;
}

export default function OpeningSelector({ playerColor, onSelect, onBack }: Props) {
  const filtered = ALL_OPENINGS.filter(
    o => o.forColor === playerColor || o.forColor === 'both'
  );

  return (
    <div className="min-h-screen flex flex-col items-center bg-[#1a1a2e] p-8">
      <div className="w-full max-w-2xl">
        <button
          onClick={onBack}
          className="mb-6 text-slate-400 hover:text-white flex items-center gap-2 transition-colors"
        >
          ← Back
        </button>

        <h2 className="text-3xl font-bold text-white mb-1">Choose an Opening</h2>
        <p className="text-slate-400 mb-8">
          Playing as <span className="text-blue-400 font-medium capitalize">{playerColor}</span>
        </p>

        <div className="grid gap-3">
          {filtered.map(opening => (
            <button
              key={opening.id}
              onClick={() => onSelect(opening)}
              className="group flex items-center justify-between bg-[#1e2030] hover:bg-[#252840] border border-slate-700 hover:border-blue-500 rounded-xl p-4 transition-all duration-150 text-left w-full"
            >
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-white font-semibold text-base">{opening.name}</span>
                  <span className="text-xs font-mono bg-slate-700 text-slate-300 px-2 py-0.5 rounded">{opening.eco}</span>
                </div>
                <p className="text-slate-400 text-sm">{opening.description}</p>
              </div>
              <span className="text-slate-600 group-hover:text-blue-400 text-xl ml-4 shrink-0 transition-colors">→</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
