import { useState, useCallback } from 'react';
import { View, StatusBar, useWindowDimensions } from 'react-native';
import {
  useRoute,
  useNavigation,
  CommonActions,
  useFocusEffect,
} from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import Orientation from 'react-native-orientation-locker';
import type { RootStackParamList } from '../../navigation/types';
import { useGameState } from '../../shared/hooks/useGameState';
import { useTimer } from '../../shared/hooks/useTimer';
import { getGridLayout } from '../../shared/utils/layout';
import { NoTimerLayout } from './NoTimerLayout';
import { TurnClockLayout } from './TurnClockLayout';
import { PauseOverlay } from './PauseOverlay';

type Route = RouteProp<RootStackParamList, 'Gameplay'>;

export function GameplayScreen() {
  const route = useRoute<Route>();
  const navigation = useNavigation();
  const { config } = route.params;
  const { width, height } = useWindowDimensions();
  const {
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
  } = useGameState(config);

  const { currentTurnMs, gameTimeMs } = useTimer(state);

  const [showPause, setShowPause] = useState(false);
  const [choosingFirstPlayer, setChoosingFirstPlayer] = useState(
    config.trackTurns,
  );

  // Determine expected orientation for this layout
  const expectedOrientation = config.trackTurns
    ? 'landscape'
    : getGridLayout(config.playerCount).orientation;

  // Check if the current window dimensions already match expected orientation
  const isOrientationReady =
    expectedOrientation === 'landscape' ? width > height : height >= width;

  useFocusEffect(
    useCallback(() => {
      // Delay orientation lock until screen is focused (after nav animation)
      const timer = setTimeout(() => {
        if (expectedOrientation === 'landscape') {
          Orientation.lockToLandscapeLeft();
        } else {
          Orientation.lockToPortrait();
        }
      }, 100);

      return () => {
        clearTimeout(timer);
        Orientation.lockToPortrait();
      };
    }, [expectedOrientation]),
  );

  const handleSettingsPress = useCallback(() => {
    if (config.trackTurns && !state.isPaused) {
      pause();
    }
    setShowPause(true);
  }, [config.trackTurns, state.isPaused, pause]);

  const handleResume = useCallback(() => {
    setShowPause(false);
    if (config.trackTurns && state.isPaused) {
      resume();
    }
  }, [config.trackTurns, state.isPaused, resume]);

  const handleRestart = useCallback(() => {
    setShowPause(false);
    restart();
    if (config.trackTurns) {
      setChoosingFirstPlayer(true);
    }
  }, [config.trackTurns, restart]);

  const handleEndGame = useCallback(() => {
    setShowPause(false);
    navigation.dispatch(
      CommonActions.reset({ index: 0, routes: [{ name: 'Home' }] }),
    );
  }, [navigation]);

  const handleQuit = useCallback(() => {
    navigation.dispatch(
      CommonActions.reset({ index: 0, routes: [{ name: 'Home' }] }),
    );
  }, [navigation]);

  const handleSelectFirstPlayer = useCallback(
    (playerIndex: number) => {
      setFirstPlayer(playerIndex);
      setChoosingFirstPlayer(false);
    },
    [setFirstPlayer],
  );

  const handlePause = useCallback(() => {
    if (state.isPaused) {
      resume();
    } else {
      pause();
    }
  }, [state.isPaused, pause, resume]);

  // Wait for orientation to match before rendering content to avoid flicker
  if (!isOrientationReady) {
    return (
      <View className="flex-1 bg-black">
        <StatusBar hidden />
      </View>
    );
  }

  // Turn Clock: first-player overlay on no-timer grid, then switch to clock layout
  if (config.trackTurns && choosingFirstPlayer) {
    return (
      <View className="flex-1 bg-black">
        <StatusBar hidden />
        <NoTimerLayout
          players={state.players}
          onIncrement={incrementLife}
          onDecrement={decrementLife}
          onColorChange={setPlayerColor}
          onSettingsPress={handleSettingsPress}
          firstPlayerOverlay
          onSelectFirstPlayer={handleSelectFirstPlayer}
          trackCommanderDamage={config.trackCommanderDamage}
          trackTurns={config.trackTurns}
          onSetCommanderDamageDealt={setCommanderDamageDealt}
          onSetCommanderDamageTaken={setCommanderDamageTaken}
        />
      </View>
    );
  }

  if (config.trackTurns) {
    return (
      <View className="flex-1 bg-black">
        <StatusBar hidden />
        <TurnClockLayout
          state={state}
          currentTurnMs={currentTurnMs}
          gameTimeMs={gameTimeMs}
          onIncrement={incrementLife}
          onDecrement={decrementLife}
          onPassTurn={passTurn}
          onPassBack={passBack}
          onPause={handlePause}
          onSettingsPress={handleSettingsPress}
        />
        {showPause && (
          <PauseOverlay
            onResume={handleResume}
            onRestart={handleRestart}
            onEndGame={handleEndGame}
            onQuit={handleQuit}
          />
        )}
      </View>
    );
  }

  // No-timer mode
  return (
    <View className="flex-1 bg-black">
      <StatusBar hidden />
      <NoTimerLayout
        players={state.players}
        onIncrement={incrementLife}
        onDecrement={decrementLife}
        onColorChange={setPlayerColor}
        onSettingsPress={handleSettingsPress}
        trackCommanderDamage={config.trackCommanderDamage}
        onSetCommanderDamageDealt={setCommanderDamageDealt}
        onSetCommanderDamageTaken={setCommanderDamageTaken}
      />
      {showPause && (
        <PauseOverlay
          onResume={handleResume}
          onRestart={handleRestart}
          onEndGame={handleEndGame}
          onQuit={handleQuit}
        />
      )}
    </View>
  );
}
