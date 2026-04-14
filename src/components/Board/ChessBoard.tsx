import { Chessboard } from 'react-chessboard';
import type { Arrow, PieceDropHandlerArgs } from 'react-chessboard';
import type { PlayerColor } from '../../types/opening';

interface Props {
  position: string;
  playerColor: PlayerColor;
  onPieceDrop?: (sourceSquare: string, targetSquare: string) => boolean;
  areDraggable?: boolean;
  arrows?: Arrow[];
  squareStyles?: Record<string, React.CSSProperties>;
}

export default function ChessBoard({
  position,
  playerColor,
  onPieceDrop,
  areDraggable = true,
  arrows = [],
  squareStyles = {},
}: Props) {
  const handleDrop = onPieceDrop
    ? ({ sourceSquare, targetSquare }: PieceDropHandlerArgs) => {
        if (!targetSquare) return false;
        return onPieceDrop(sourceSquare, targetSquare);
      }
    : undefined;

  return (
    <Chessboard
      options={{
        position,
        boardOrientation: playerColor,
        allowDragging: areDraggable,
        boardStyle: {
          borderRadius: '4px',
          boxShadow: '0 4px 24px rgba(0,0,0,0.5)',
        },
        darkSquareStyle: { backgroundColor: '#b58863' },
        lightSquareStyle: { backgroundColor: '#f0d9b5' },
        arrows,
        squareStyles,
        animationDurationInMs: 200,
        onPieceDrop: handleDrop,
      }}
    />
  );
}
