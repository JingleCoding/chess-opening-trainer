import { useState, useCallback, useEffect, useRef } from 'react';
import { Chess } from 'chess.js';
import type { Opening, OpeningNode, PlayerColor, FeedbackState } from '../types/opening';
import { pickBotMove } from '../utils/openingTree';

interface QuizState {
  chess: Chess;
  position: string;
  currentNode: OpeningNode;
  isPlayerTurn: boolean;
  feedback: FeedbackState;
  correctMoves: number;
  totalMoves: number;
  isComplete: boolean;
  moveHistory: string[];
}

export function useQuiz(opening: Opening, playerColor: PlayerColor) {
  const opponentColor = playerColor === 'white' ? 'black' : 'white';

  const makeInitialState = useCallback((): QuizState => {
    const chess = new Chess();
    // Wrap opening.root in a virtual parent so that currentNode.children
    // always holds the valid next moves for both colors:
    //   White: player picks from virtualRoot.children → finds root (e4)
    //   Black: bot picks from virtualRoot.children → plays root.move (e4), then player picks from root.children
    const virtualRoot: OpeningNode = {
      move: '',
      isMainLine: true,
      children: [opening.root],
    };
    const isPlayerTurn = playerColor === 'white';
    return {
      chess,
      position: chess.fen(),
      currentNode: virtualRoot,
      isPlayerTurn,
      feedback: { type: null, message: '', hintMoves: [] },
      correctMoves: 0,
      totalMoves: 0,
      isComplete: false,
      moveHistory: [],
    };
  }, [opening, playerColor]);

  const [state, setState] = useState<QuizState>(makeInitialState);
  const botTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearBotTimer = () => {
    if (botTimerRef.current) {
      clearTimeout(botTimerRef.current);
      botTimerRef.current = null;
    }
  };

  // Bot makes a move
  const doBotMove = useCallback((chess: Chess, node: OpeningNode) => {
    const botNode = pickBotMove(node);
    if (!botNode) return { chess, node, done: true };

    const newChess = new Chess(chess.fen());
    const result = newChess.move(botNode.move);
    if (!result) return { chess, node, done: true };

    return { chess: newChess, node: botNode, done: false };
  }, []);

  // If it's the bot's turn at start, trigger bot move
  useEffect(() => {
    if (state.isPlayerTurn || state.isComplete) return;

    botTimerRef.current = setTimeout(() => {
      setState(prev => {
        if (prev.isPlayerTurn || prev.isComplete) return prev;
        const { chess: newChess, node: newNode, done } = doBotMove(prev.chess, prev.currentNode);
        if (done) return { ...prev, isComplete: true };
        return {
          ...prev,
          chess: newChess,
          position: newChess.fen(),
          currentNode: newNode,
          isPlayerTurn: true,
          moveHistory: [...prev.moveHistory, newNode.move],
        };
      });
    }, 600);

    return clearBotTimer;
  }, [state.isPlayerTurn, state.isComplete, doBotMove]);

  // Clear feedback after a delay
  useEffect(() => {
    if (!state.feedback.type) return;
    if (state.feedback.type === 'correct') {
      const t = setTimeout(() => {
        setState(prev => ({ ...prev, feedback: { type: null, message: '', hintMoves: [] } }));
      }, 800);
      return () => clearTimeout(t);
    }
  }, [state.feedback]);

  const onDrop = useCallback((sourceSquare: string, targetSquare: string): boolean => {
    if (!state.isPlayerTurn || state.isComplete) return false;

    // Build a move in SAN to compare against the opening tree
    const testChess = new Chess(state.chess.fen());
    let moveResult;
    try {
      moveResult = testChess.move({ from: sourceSquare, to: targetSquare, promotion: 'q' });
    } catch {
      return false;
    }
    if (!moveResult) return false;

    const san = moveResult.san;
    const matchingChild = state.currentNode.children.find(c => c.move === san);

    if (matchingChild) {
      // Correct move
      setState(prev => {
        const newChess = new Chess(prev.chess.fen());
        newChess.move(san);
        const noMoreMoves = matchingChild.children.length === 0;
        return {
          ...prev,
          chess: newChess,
          position: newChess.fen(),
          currentNode: matchingChild,
          isPlayerTurn: false,
          feedback: { type: 'correct', message: 'Correct!', hintMoves: [] },
          correctMoves: prev.correctMoves + 1,
          totalMoves: prev.totalMoves + 1,
          isComplete: noMoreMoves && matchingChild.children.length === 0,
          moveHistory: [...prev.moveHistory, san],
        };
      });
      return true;
    } else {
      // Wrong move — show hint
      const hintMoves = state.currentNode.children.map(c => c.move);
      setState(prev => ({
        ...prev,
        feedback: {
          type: 'wrong',
          message: `Not in the opening. Try: ${hintMoves.join(' or ')}`,
          hintMoves,
        },
        totalMoves: prev.totalMoves + 1,
      }));

      // Auto-advance after 1.5s showing the correct move
      botTimerRef.current = setTimeout(() => {
        setState(prev => {
          if (!prev.isPlayerTurn) return prev;
          // Play the main-line correct move for the player
          const correctNode = prev.currentNode.children.find(c => c.isMainLine) ?? prev.currentNode.children[0];
          if (!correctNode) return { ...prev, isComplete: true, feedback: { type: null, message: '', hintMoves: [] } };
          const newChess = new Chess(prev.chess.fen());
          newChess.move(correctNode.move);
          return {
            ...prev,
            chess: newChess,
            position: newChess.fen(),
            currentNode: correctNode,
            isPlayerTurn: false,
            feedback: { type: null, message: '', hintMoves: [] },
            moveHistory: [...prev.moveHistory, correctNode.move],
          };
        });
      }, 1500);

      return false;
    }
  }, [state]);

  const reset = useCallback(() => {
    clearBotTimer();
    setState(makeInitialState());
  }, [makeInitialState]);

  return {
    position: state.position,
    feedback: state.feedback,
    correctMoves: state.correctMoves,
    totalMoves: state.totalMoves,
    isComplete: state.isComplete,
    moveHistory: state.moveHistory,
    isPlayerTurn: state.isPlayerTurn,
    onDrop,
    reset,
    opponentColor,
  };
}
