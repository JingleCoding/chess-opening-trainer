import type { Opening, GameMode, PlayerColor } from '../../types/opening';

interface Props {
  opening: Opening;
  playerColor: PlayerColor;
  onSelect: (mode: GameMode) => void;
  onBack: () => void;
}

const MODES: { id: GameMode; label: string; icon: string; description: string }[] = [
  {
    id: 'learn',
    label: 'Learn',
    icon: '📖',
    description: 'Walk through the opening line step by step with explanations.',
  },
  {
    id: 'quiz',
    label: 'Practice',
    icon: '🎯',
    description: 'Play through the opening with live feedback on every move.',
  },
  {
    id: 'freeplay',
    label: 'Free Play',
    icon: '♟',
    description: 'Play a full game against the computer.',
  },
];

export default function ModePicker({ opening, playerColor, onSelect, onBack }: Props) {
  return (
    <div className="min-h-screen flex flex-col items-center bg-[#1a1a2e] p-8">
      <div className="w-full max-w-xl">
        <button
          onClick={onBack}
          className="mb-6 text-slate-400 hover:text-white flex items-center gap-2 transition-colors"
        >
          ← Back
        </button>

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-1">{opening.name}</h2>
          <p className="text-slate-400">
            Playing as <span className="text-blue-400 font-medium capitalize">{playerColor}</span>
            {' · '}
            <span className="font-mono text-slate-500">{opening.eco}</span>
          </p>
        </div>

        <h3 className="text-lg font-semibold text-slate-300 mb-4">Select a mode</h3>

        <div className="grid gap-4">
          {MODES.map(mode => (
            <button
              key={mode.id}
              onClick={() => onSelect(mode.id)}
              className="group flex items-center gap-5 bg-[#1e2030] hover:bg-[#252840] border border-slate-700 hover:border-blue-500 rounded-xl p-5 transition-all duration-150 text-left w-full"
            >
              <span className="text-3xl w-10 text-center">{mode.icon}</span>
              <div>
                <p className="text-white font-semibold text-base mb-0.5">{mode.label}</p>
                <p className="text-slate-400 text-sm">{mode.description}</p>
              </div>
              <span className="ml-auto text-slate-600 group-hover:text-blue-400 text-xl shrink-0 transition-colors">→</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
