import { View, Text, Pressable, StyleSheet } from 'react-native';
import type { GameState } from '../../shared/types/game';
import { TurnClockLifeStrip } from './TurnClockLifeStrip';
import { PLAYER_NAMES } from '../../shared/utils/constants';
import { formatDuration, formatGameTime } from '../../shared/utils/formatTime';

type Props = {
  state: GameState;
  currentTurnMs: number;
  gameTimeMs: number;
  onIncrement: (index: number) => void;
  onDecrement: (index: number) => void;
  onPassTurn: () => void;
  onPassBack: () => void;
  onPause: () => void;
  onSettingsPress: () => void;
};

function getStripDistribution(playerCount: number) {
  switch (playerCount) {
    case 2:
      return { top: [1], bottom: [0] };
    case 3:
      return { top: [2], bottom: [0, 1] };
    case 4:
      return { top: [2, 3], bottom: [0, 1] };
    case 5:
      return { top: [2, 3, 4], bottom: [0, 1] };
    case 6:
    default:
      return { top: [3, 4, 5], bottom: [0, 1, 2] };
  }
}

export function TurnClockLayout({
  state,
  currentTurnMs,
  gameTimeMs,
  onIncrement,
  onDecrement,
  onPassTurn,
  onPassBack,
  onPause,
  onSettingsPress,
}: Props) {
  const { players, currentPlayerIndex, gameTurn } = state;
  const strips = getStripDistribution(state.config.playerCount);

  const renderStrips = (indices: number[], rotation: number) => (
    <View style={styles.stripRow}>
      {indices.map(i => (
        <TurnClockLifeStrip
          key={i}
          player={players[i]}
          playerIndex={i}
          rotation={rotation}
          onIncrement={() => onIncrement(i)}
          onDecrement={() => onDecrement(i)}
          isCurrentPlayer={i === currentPlayerIndex}
        />
      ))}
    </View>
  );

  return (
    <View className="flex-1 bg-white">
      {/* Top life strips (180°) */}
      {renderStrips(strips.top, 180)}

      {/* Center: 3-column timer area */}
      <View className="flex-1 flex-row">
        {/* Left column: info + settings */}
        <View className="flex-1 justify-between p-4">
          <View>
            <View className="flex-row justify-between mb-2">
              <View>
                <Text className="text-secondary text-xs">Game Turn</Text>
                <Text className="text-primary text-lg font-semibold">
                  {gameTurn}
                </Text>
              </View>
              <View>
                <Text className="text-secondary text-xs">Game Time</Text>
                <Text className="text-primary text-lg font-semibold">
                  {formatGameTime(gameTimeMs)}
                </Text>
              </View>
            </View>
          </View>
          <View>
            <Pressable onPress={onSettingsPress} className="mb-3">
              <Text className="text-secondary text-3xl">⚙</Text>
            </Pressable>
            <Pressable onPress={onPassBack}>
              <Text className="text-secondary text-sm">&larr; Pass Back</Text>
            </Pressable>
          </View>
        </View>

        {/* Center column: player name + Pass Turn */}
        <View className="flex-1 items-center justify-center">
          <View className="border-2 border-primary rounded-xl px-8 py-5 items-center">
            <Text className="text-primary text-xl font-bold mb-2">
              {PLAYER_NAMES[currentPlayerIndex]}
            </Text>
            <Pressable onPress={onPassTurn}>
              <Text className="text-primary text-4xl font-bold">Pass Turn</Text>
            </Pressable>
          </View>
        </View>

        {/* Right column: pause + timer */}
        <View className="flex-1 items-end justify-between p-4">
          <Pressable onPress={onPause}>
            <Text className="text-secondary text-sm font-semibold">
              {state.isPaused ? 'Resume ▶' : 'Pause ‖'}
            </Text>
          </Pressable>
          <Text className="text-primary font-bold" style={styles.timerText}>
            {formatDuration(currentTurnMs)}
          </Text>
        </View>
      </View>

      {/* Bottom life strips (0°) */}
      {renderStrips(strips.bottom, 0)}
    </View>
  );
}

const styles = StyleSheet.create({
  stripRow: {
    height: 60,
    flexDirection: 'row',
  },
  timerText: {
    fontSize: 64,
    fontVariant: ['tabular-nums'],
    lineHeight: 70,
  },
});
