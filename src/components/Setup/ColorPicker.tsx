import type { PlayerColor } from '../../types/opening';

interface Props {
  onSelect: (color: PlayerColor) => void;
}

export default function ColorPicker({ onSelect }: Props) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#1a1a2e] p-8">
      <h1 className="text-4xl font-bold text-white mb-2">Chess Opening Trainer</h1>
      <p className="text-slate-400 mb-12 text-lg">Master your openings, one move at a time.</p>

      <h2 className="text-xl font-semibold text-slate-300 mb-6">Play as...</h2>

      <div className="flex gap-6">
        <button
          onClick={() => onSelect('white')}
          className="group flex flex-col items-center gap-4 bg-[#1e2030] hover:bg-[#252840] border-2 border-transparent hover:border-blue-500 rounded-2xl p-8 transition-all duration-200 cursor-pointer w-48"
        >
          <div className="w-20 h-20 rounded-full bg-[#f0d9b5] border-4 border-[#b58863] shadow-lg flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">
            ♔
          </div>
          <span className="text-white font-semibold text-lg">White</span>
          <span className="text-slate-400 text-sm text-center">Move first</span>
        </button>

        <button
          onClick={() => onSelect('black')}
          className="group flex flex-col items-center gap-4 bg-[#1e2030] hover:bg-[#252840] border-2 border-transparent hover:border-blue-500 rounded-2xl p-8 transition-all duration-200 cursor-pointer w-48"
        >
          <div className="w-20 h-20 rounded-full bg-[#b58863] border-4 border-[#7a5833] shadow-lg flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">
            ♚
          </div>
          <span className="text-white font-semibold text-lg">Black</span>
          <span className="text-slate-400 text-sm text-center">Respond to White</span>
        </button>
      </div>
    </div>
  );
}
