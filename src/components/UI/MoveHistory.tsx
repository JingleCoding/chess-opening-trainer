interface Props {
  moves: string[];
}

export default function MoveHistory({ moves }: Props) {
  const pairs: [string, string?][] = [];
  for (let i = 0; i < moves.length; i += 2) {
    pairs.push([moves[i], moves[i + 1]]);
  }

  return (
    <div className="bg-[#1e2030] rounded-lg p-3 h-full overflow-y-auto">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Moves</h3>
      {pairs.length === 0 ? (
        <p className="text-slate-500 text-sm">No moves yet.</p>
      ) : (
        <div className="space-y-0.5">
          {pairs.map(([white, black], i) => (
            <div key={i} className="flex text-sm font-mono">
              <span className="text-slate-500 w-7 shrink-0">{i + 1}.</span>
              <span className="text-slate-200 w-16">{white}</span>
              <span className="text-slate-200">{black ?? ''}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
