import { useReducer, useCallback } from 'react';
import type { GameConfig, GameState, Player } from '../types/game';
import { PLAYER_NAMES, PLAYER_COLORS } from '../utils/constants';

type Action =
  | { type: 'INCREMENT_LIFE'; playerIndex: number }
  | { type: 'DECREMENT_LIFE'; playerIndex: number }
  | { type: 'SET_FIRST_PLAYER'; playerIndex: number }
  | { type: 'SET_PLAYER_COLOR'; playerIndex: number; color: string }
  | {
      type: 'SET_COMMANDER_DAMAGE_DEALT';
      playerIndex: number;
      toIndex: number;
      damage: number;
    }
  | {
      type: 'SET_COMMANDER_DAMAGE_TAKEN';
      playerIndex: number;
      fromIndex: number;
      damage: number;
    }
  | { type: 'PASS_TURN' }
  | { type: 'PASS_BACK' }
  | { type: 'PAUSE' }
  | { type: 'RESUME' }
  | { type: 'RESTART' }
  | { type: 'TICK' };

function createPlayers(config: GameConfig): Player[] {
  return Array.from({ length: config.playerCount }, (_, i) => ({
    name: PLAYER_NAMES[i],
    life: config.startingLife,
    turnDurations: [],
    color: PLAYER_COLORS[i] ?? PLAYER_COLORS[0],
    commanderDamageDealt: Array(config.playerCount).fill(0),
    commanderDamageTaken: Array(config.playerCount).fill(0),
  }));
}

function createInitialState(config: GameConfig): GameState {
  return {
    config,
    players: createPlayers(config),
    currentPlayerIndex: 0,
    gameTurn: 1,
    gameStartTime: 0,
    totalPausedTime: 0,
    isPaused: true,
    currentTurnStart: 0,
    pauseStartTime: 0,
    gameStarted: false,
  };
}

function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'INCREMENT_LIFE': {
      const players = state.players.map((p, i) =>
        i === action.playerIndex ? { ...p, life: p.life + 1 } : p,
      );
      return { ...state, players };
    }
    case 'DECREMENT_LIFE': {
      const players = state.players.map((p, i) =>
        i === action.playerIndex ? { ...p, life: p.life - 1 } : p,
      );
      return { ...state, players };
    }
    case 'SET_PLAYER_COLOR': {
      const players = state.players.map((p, i) =>
        i === action.playerIndex ? { ...p, color: action.color } : p,
      );
      return { ...state, players };
    }
    case 'SET_COMMANDER_DAMAGE_DEALT': {
      // Player A dealt X to Player B → also update Player B's taken from A
      const clamped = Math.max(0, action.damage);
      const players = state.players.map((p, i) => {
        if (i === action.playerIndex) {
          const commanderDamageDealt = [...p.commanderDamageDealt];
          commanderDamageDealt[action.toIndex] = clamped;
          return { ...p, commanderDamageDealt };
        }
        if (i === action.toIndex) {
          const commanderDamageTaken = [...p.commanderDamageTaken];
          commanderDamageTaken[action.playerIndex] = clamped;
          return { ...p, commanderDamageTaken };
        }
        return p;
      });
      return { ...state, players };
    }
    case 'SET_COMMANDER_DAMAGE_TAKEN': {
      // Player A took X from Player B → also update Player B's dealt to A
      const clamped = Math.max(0, action.damage);
      const players = state.players.map((p, i) => {
        if (i === action.playerIndex) {
          const commanderDamageTaken = [...p.commanderDamageTaken];
          commanderDamageTaken[action.fromIndex] = clamped;
          return { ...p, commanderDamageTaken };
        }
        if (i === action.fromIndex) {
          const commanderDamageDealt = [...p.commanderDamageDealt];
          commanderDamageDealt[action.playerIndex] = clamped;
          return { ...p, commanderDamageDealt };
        }
        return p;
      });
      return { ...state, players };
    }
    case 'SET_FIRST_PLAYER': {
      const now = Date.now();
      return {
        ...state,
        config: { ...state.config, firstPlayer: action.playerIndex },
        currentPlayerIndex: action.playerIndex,
        gameStartTime: now,
        currentTurnStart: now,
        isPaused: false,
        totalPausedTime: 0,
        pauseStartTime: 0,
        gameStarted: true,
      };
    }
    case 'PASS_TURN': {
      const now = Date.now();
      const turnDuration = now - state.currentTurnStart - state.totalPausedTime;
      const players = state.players.map((p, i) =>
        i === state.currentPlayerIndex
          ? {
              ...p,
              turnDurations: [...p.turnDurations, Math.max(0, turnDuration)],
            }
          : p,
      );
      const nextIndex =
        (state.currentPlayerIndex + 1) % state.config.playerCount;
      const firstPlayer = state.config.firstPlayer ?? 0;
      const gameTurn =
        nextIndex === firstPlayer ? state.gameTurn + 1 : state.gameTurn;
      return {
        ...state,
        players,
        currentPlayerIndex: nextIndex,
        gameTurn,
        currentTurnStart: now,
        totalPausedTime: 0,
        pauseStartTime: 0,
      };
    }
    case 'PASS_BACK': {
      const prevIndex =
        (state.currentPlayerIndex - 1 + state.config.playerCount) %
        state.config.playerCount;
      const prevPlayer = state.players[prevIndex];
      const lastDuration =
        prevPlayer.turnDurations[prevPlayer.turnDurations.length - 1];
      if (lastDuration === undefined) {
        return state;
      }
      const players = state.players.map((p, i) =>
        i === prevIndex
          ? { ...p, turnDurations: p.turnDurations.slice(0, -1) }
          : p,
      );
      const now = Date.now();
      return {
        ...state,
        players,
        currentPlayerIndex: prevIndex,
        currentTurnStart: now - lastDuration,
        totalPausedTime: 0,
      };
    }
    case 'PAUSE': {
      return { ...state, isPaused: true, pauseStartTime: Date.now() };
    }
    case 'RESUME': {
      const pausedDuration = Date.now() - state.pauseStartTime;
      return {
        ...state,
        isPaused: false,
        totalPausedTime: state.totalPausedTime + pausedDuration,
        pauseStartTime: 0,
      };
    }
    case 'RESTART': {
      return createInitialState(state.config);
    }
    default:
      return state;
  }
}

export function useGameState(config: GameConfig) {
  const [state, dispatch] = useReducer(reducer, config, createInitialState);

  const incrementLife = useCallback(
    (playerIndex: number) => dispatch({ type: 'INCREMENT_LIFE', playerIndex }),
    [],
  );
  const decrementLife = useCallback(
    (playerIndex: number) => dispatch({ type: 'DECREMENT_LIFE', playerIndex }),
    [],
  );
  const setFirstPlayer = useCallback(
    (playerIndex: number) =>
      dispatch({ type: 'SET_FIRST_PLAYER', playerIndex }),
    [],
  );
  const passTurn = useCallback(() => dispatch({ type: 'PASS_TURN' }), []);
  const passBack = useCallback(() => dispatch({ type: 'PASS_BACK' }), []);
  const pause = useCallback(() => dispatch({ type: 'PAUSE' }), []);
  const resume = useCallback(() => dispatch({ type: 'RESUME' }), []);
  const restart = useCallback(() => dispatch({ type: 'RESTART' }), []);
  const setPlayerColor = useCallback(
    (playerIndex: number, color: string) =>
      dispatch({ type: 'SET_PLAYER_COLOR', playerIndex, color }),
    [],
  );
  const setCommanderDamageDealt = useCallback(
    (playerIndex: number, toIndex: number, damage: number) =>
      dispatch({
        type: 'SET_COMMANDER_DAMAGE_DEALT',
        playerIndex,
        toIndex,
        damage,
      }),
    [],
  );
  const setCommanderDamageTaken = useCallback(
    (playerIndex: number, fromIndex: number, damage: number) =>
      dispatch({
        type: 'SET_COMMANDER_DAMAGE_TAKEN',
        playerIndex,
        fromIndex,
        damage,
      }),
    [],
  );

  return {
    state,
    incrementLife,
    decrementLife,
    setFirstPlayer,
    setPlayerColor,
    setCommanderDamageDealt,
    setCommanderDamageTaken,
    passTurn,
    passBack,
    pause,
    resume,
    restart,
  };
}
