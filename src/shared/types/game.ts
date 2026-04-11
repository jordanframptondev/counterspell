export type GameConfig = {
  playerCount: number;
  startingLife: number;
  trackTurns: boolean;
  trackCommanderDamage: boolean;
  firstPlayer?: number;
};

export type Player = {
  name: string;
  life: number;
  turnDurations: number[];
  color: string;
  commanderDamageDealt: number[]; // damage this player's commander dealt TO each opponent
  commanderDamageTaken: number[]; // damage this player took FROM each opponent's commander
};

export type GameState = {
  config: GameConfig;
  players: Player[];
  currentPlayerIndex: number;
  gameTurn: number;
  gameStartTime: number;
  totalPausedTime: number;
  isPaused: boolean;
  currentTurnStart: number;
  pauseStartTime: number;
  gameStarted: boolean;
};
