import { useState, useEffect, useRef } from 'react';
import type { GameState } from '../types/game';

export function useTimer(state: GameState) {
  const [now, setNow] = useState(Date.now());
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!state.isPaused && state.gameStarted) {
      intervalRef.current = setInterval(() => {
        setNow(Date.now());
      }, 100);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [state.isPaused, state.gameStarted]);

  if (!state.gameStarted) {
    return { currentTurnMs: 0, gameTimeMs: 0 };
  }

  const currentTime = state.isPaused ? state.pauseStartTime : now;

  const currentTurnMs =
    currentTime - state.currentTurnStart - state.totalPausedTime;

  const gameTimeMs = currentTime - state.gameStartTime - state.totalPausedTime;

  return {
    currentTurnMs: Math.max(0, currentTurnMs),
    gameTimeMs: Math.max(0, gameTimeMs),
  };
}
