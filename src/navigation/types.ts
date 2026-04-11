import type { GameConfig } from '../shared/types/game';

export type RootStackParamList = {
  Home: undefined;
  PlayerCount: undefined;
  StartingLife: { playerCount: number };
  TrackTurns: { playerCount: number; startingLife: number };
  TrackCommander: {
    playerCount: number;
    startingLife: number;
    trackTurns: boolean;
  };
  Confirmation: { config: GameConfig };
  Gameplay: { config: GameConfig };
  Settings: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
