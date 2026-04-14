import type { Opening, OpeningNode } from '../../types/opening';

interface Props {
  opening: Opening;
  currentNode: OpeningNode | null;
  moveNumber?: number;
}

export default function OpeningInfo({ opening, currentNode, moveNumber }: Props) {
  return (
    <div className="bg-[#1e2030] rounded-lg p-4 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-slate-500">{opening.eco}</span>
        {moveNumber !== undefined && (
          <span className="text-xs text-slate-500">Move {moveNumber}</span>
        )}
      </div>
      <h2 className="text-lg font-bold text-white">{opening.name}</h2>
      <p className="text-sm text-slate-400">{opening.description}</p>
      {currentNode?.comment && (
        <div className="mt-2 pt-2 border-t border-slate-700">
          <p className="text-sm text-blue-300 italic">
            <span className="font-semibold not-italic text-blue-400">{currentNode.move}:</span>{' '}
            {currentNode.comment}
          </p>
        </div>
      )}
    </div>
  );
}
