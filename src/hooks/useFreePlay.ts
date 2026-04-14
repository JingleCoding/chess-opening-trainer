import { useState, useCallback, useEffect, useRef } from 'react';
import { Chess } from 'chess.js';
import type { PlayerColor } from '../types/opening';
import { pickHeuristicMove } from '../utils/heuristicBot';

type GameStatus = 'playing' | 'checkmate' | 'stalemate' | 'draw';

interface FreePlayState {
  chess: Chess;
  position: string;
  isPlayerTurn: boolean;
  status: GameStatus;
  winner: 'player' | 'bot' | null;
  moveHistory: string[];
}

export function useFreePlay(playerColor: PlayerColor) {
  const makeInitialState = useCallback((): FreePlayState => {
    const chess = new Chess();
    const isPlayerTurn = playerColor === 'white';
    return {
      chess,
      position: chess.fen(),
      isPlayerTurn,
      status: 'playing',
      winner: null,
      moveHistory: [],
    };
  }, [playerColor]);

  const [state, setState] = useState<FreePlayState>(makeInitialState);
  const botTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const checkGameOver = (chess: Chess): { status: GameStatus; winner: 'player' | 'bot' | null } => {
    if (chess.isCheckmate()) {
      // The side that just moved (not whose turn it is) won
      const loserColor = chess.turn(); // whose turn it is = who lost
      const winner = loserColor === (playerColor === 'white' ? 'w' : 'b') ? 'bot' : 'player';
      return { status: 'checkmate', winner };
    }
    if (chess.isStalemate()) return { status: 'stalemate', winner: null };
    if (chess.isDraw()) return { status: 'draw', winner: null };
    return { status: 'playing', winner: null };
  };

  // Bot's turn
  useEffect(() => {
    if (state.isPlayerTurn || state.status !== 'playing') return;

    botTimerRef.current = setTimeout(() => {
      setState(prev => {
        if (prev.isPlayerTurn || prev.status !== 'playing') return prev;
        const move = pickHeuristicMove(prev.chess);
        if (!move) return { ...prev, status: 'draw', winner: null };

        const newChess = new Chess(prev.chess.fen());
        newChess.move(move.san);
        const { status, winner } = checkGameOver(newChess);

        return {
          ...prev,
          chess: newChess,
          position: newChess.fen(),
          isPlayerTurn: true,
          status,
          winner,
          moveHistory: [...prev.moveHistory, move.san],
        };
      });
    }, 400);

    return () => {
      if (botTimerRef.current) clearTimeout(botTimerRef.current);
    };
  }, [state.isPlayerTurn, state.status]);

  const onDrop = useCallback((sourceSquare: string, targetSquare: string): boolean => {
    if (!state.isPlayerTurn || state.status !== 'playing') return false;

    const newChess = new Chess(state.chess.fen());
    let moveResult;
    try {
      moveResult = newChess.move({ from: sourceSquare, to: targetSquare, promotion: 'q' });
    } catch {
      return false;
    }
    if (!moveResult) return false;

    const { status, winner } = checkGameOver(newChess);
    setState(prev => ({
      ...prev,
      chess: newChess,
      position: newChess.fen(),
      isPlayerTurn: false,
      status,
      winner,
      moveHistory: [...prev.moveHistory, moveResult!.san],
    }));
    return true;
  }, [state]);

  const reset = useCallback(() => {
    if (botTimerRef.current) clearTimeout(botTimerRef.current);
    setState(makeInitialState());
  }, [makeInitialState]);

  const resign = useCallback(() => {
    if (botTimerRef.current) clearTimeout(botTimerRef.current);
    setState(prev => ({ ...prev, status: 'checkmate', winner: 'bot' }));
  }, []);

  return {
    position: state.position,
    isPlayerTurn: state.isPlayerTurn,
    status: state.status,
    winner: state.winner,
    moveHistory: state.moveHistory,
    onDrop,
    reset,
    resign,
  };
}
