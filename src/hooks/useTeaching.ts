import { useState, useCallback, useEffect, useRef } from 'react';
import { Chess } from 'chess.js';
import type { Opening, OpeningNode, PlayerColor } from '../types/opening';
import { getMainLine } from '../utils/openingTree';

interface TeachingState {
  position: string;
  currentIndex: number;
  line: OpeningNode[];
  isPlaying: boolean;
  isComplete: boolean;
}

export function useTeaching(opening: Opening, _playerColor: PlayerColor) {
  const buildLine = useCallback(() => {
    return getMainLine(opening.root);
  }, [opening]);

  const [state, setState] = useState<TeachingState>(() => {
    const line = getMainLine(opening.root);
    return { position: new Chess().fen(), currentIndex: -1, line, isPlaying: false, isComplete: false };
  });

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const getPositionAtIndex = useCallback((line: OpeningNode[], idx: number): string => {
    const chess = new Chess();
    for (let i = 0; i <= idx; i++) {
      chess.move(line[i].move);
    }
    return chess.fen();
  }, []);

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const step = useCallback((direction: 'forward' | 'back') => {
    clearTimer();
    setState(prev => {
      const newIdx = direction === 'forward'
        ? Math.min(prev.currentIndex + 1, prev.line.length - 1)
        : Math.max(prev.currentIndex - 1, -1);

      const position = newIdx === -1 ? new Chess().fen() : getPositionAtIndex(prev.line, newIdx);
      return { ...prev, currentIndex: newIdx, position, isPlaying: false, isComplete: newIdx === prev.line.length - 1 };
    });
  }, [getPositionAtIndex]);

  const play = useCallback(() => {
    setState(prev => ({ ...prev, isPlaying: true }));
  }, []);

  const pause = useCallback(() => {
    clearTimer();
    setState(prev => ({ ...prev, isPlaying: false }));
  }, []);

  const reset = useCallback(() => {
    clearTimer();
    const line = buildLine();
    setState({ position: new Chess().fen(), currentIndex: -1, line, isPlaying: false, isComplete: false });
  }, [buildLine]);

  // Auto-advance when playing
  useEffect(() => {
    if (!state.isPlaying) return;
    if (state.currentIndex >= state.line.length - 1) {
      setState(prev => ({ ...prev, isPlaying: false, isComplete: true }));
      return;
    }
    timerRef.current = setTimeout(() => {
      setState(prev => {
        const newIdx = prev.currentIndex + 1;
        const position = getPositionAtIndex(prev.line, newIdx);
        return { ...prev, currentIndex: newIdx, position };
      });
    }, 800);

    return clearTimer;
  }, [state.isPlaying, state.currentIndex, state.line, getPositionAtIndex]);

  const currentNode = state.currentIndex >= 0 ? state.line[state.currentIndex] : null;

  return {
    position: state.position,
    currentNode,
    currentIndex: state.currentIndex,
    lineLength: state.line.length,
    isPlaying: state.isPlaying,
    isComplete: state.isComplete,
    step,
    play,
    pause,
    reset,
    canGoBack: state.currentIndex > -1,
    canGoForward: state.currentIndex < state.line.length - 1,
  };
}
