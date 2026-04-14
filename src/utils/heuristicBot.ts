import { Chess, Move } from 'chess.js';

const PIECE_VALUES: Record<string, number> = {
  p: 1, n: 3, b: 3, r: 5, q: 9, k: 0,
};

/** Pick a move for the bot using simple heuristics. */
export function pickHeuristicMove(chess: Chess): Move | null {
  const moves = chess.moves({ verbose: true });
  if (moves.length === 0) return null;

  // 1. Check for checkmate in 1
  for (const move of moves) {
    const temp = new Chess(chess.fen());
    temp.move(move.san);
    if (temp.isCheckmate()) return move;
  }

  // 2. Best capture (MVV-LVA: most valuable victim, least valuable attacker)
  const captures = moves.filter(m => m.captured);
  if (captures.length > 0) {
    captures.sort((a, b) => {
      const victimA = PIECE_VALUES[a.captured!] ?? 0;
      const victimB = PIECE_VALUES[b.captured!] ?? 0;
      const attackerA = PIECE_VALUES[a.piece] ?? 0;
      const attackerB = PIECE_VALUES[b.piece] ?? 0;
      return (victimB - attackerB) - (victimA - attackerA);
    });
    return captures[0];
  }

  // 3. A move that gives check
  const checks = moves.filter(m => {
    const temp = new Chess(chess.fen());
    temp.move(m.san);
    return temp.isCheck();
  });
  if (checks.length > 0) return checks[Math.floor(Math.random() * checks.length)];

  // 4. Random legal move
  return moves[Math.floor(Math.random() * moves.length)];
}
