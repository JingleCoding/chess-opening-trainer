import { Chess } from 'chess.js';
import type { OpeningNode } from '../types/opening';

/** Walk a node list (array of SAN moves from root) and return the matching node, or null. */
export function findNodeByMoves(root: OpeningNode, moves: string[]): OpeningNode | null {
  if (moves.length === 0) return root;
  const next = root.children.find(c => c.move === moves[0]);
  if (!next) return null;
  return findNodeByMoves(next, moves.slice(1));
}

/** Get the main-line path from a node to its deepest main-line descendant. */
export function getMainLine(node: OpeningNode): OpeningNode[] {
  const line: OpeningNode[] = [node];
  let cur = node;
  while (cur.children.length > 0) {
    const main = cur.children.find(c => c.isMainLine) ?? cur.children[0];
    line.push(main);
    cur = main;
  }
  return line;
}

/** Pick a bot move from the current node's children. Weights main line 70% vs variations 30%. */
export function pickBotMove(node: OpeningNode): OpeningNode | null {
  if (node.children.length === 0) return null;
  const mainLine = node.children.filter(c => c.isMainLine);
  const variations = node.children.filter(c => !c.isMainLine);

  if (mainLine.length === 0) return node.children[Math.floor(Math.random() * node.children.length)];
  if (variations.length === 0) return mainLine[Math.floor(Math.random() * mainLine.length)];

  // 70% main line, 30% variation
  if (Math.random() < 0.7) {
    return mainLine[Math.floor(Math.random() * mainLine.length)];
  }
  return variations[Math.floor(Math.random() * variations.length)];
}

/** Validate that all moves in an opening tree are legal using chess.js.
 *  Returns list of invalid move paths (for debugging). */
export function validateOpeningTree(root: OpeningNode, startFen?: string): string[] {
  const errors: string[] = [];

  function walk(node: OpeningNode, chess: Chess, path: string[]) {
    const result = chess.move(node.move);
    if (!result) {
      errors.push([...path, node.move].join(' '));
      return;
    }
    const newPath = [...path, node.move];
    for (const child of node.children) {
      walk(child, new Chess(chess.fen()), newPath);
    }
  }

  const chess = new Chess(startFen);
  for (const child of root.children) {
    walk(child, new Chess(chess.fen()), [root.move]);
  }

  return errors;
}
