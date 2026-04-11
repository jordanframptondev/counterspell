import { useState, useRef } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import type { Player } from '../../shared/types/game';

type Props = {
  player: Player;
  playerIndex: number;
  rotation: number;
  onIncrement: () => void;
  onDecrement: () => void;
  isCurrentPlayer?: boolean;
};

function StripButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  const [pressed, setPressed] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handlePress = () => {
    onPress();
    setPressed(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => setPressed(false), 150);
  };

  return (
    <Pressable
      onPress={handlePress}
      className="w-8 h-8 items-center justify-center rounded bg-white/20"
      style={pressed ? styles.stripButtonPressed : undefined}
    >
      <Text className="text-white text-lg font-bold">{label}</Text>
    </Pressable>
  );
}

export function TurnClockLifeStrip({
  player,
  playerIndex: _playerIndex,
  rotation,
  onIncrement,
  onDecrement,
  isCurrentPlayer,
}: Props) {
  const bgColor = player.color;

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <View
        style={[styles.content, { transform: [{ rotate: `${rotation}deg` }] }]}
      >
        <StripButton label="+" onPress={onIncrement} />
        <Text className="text-white text-2xl font-bold" style={styles.lifeText}>
          {player.life}
        </Text>
        <StripButton label="−" onPress={onDecrement} />
      </View>
      {isCurrentPlayer && (
        <View
          className="absolute inset-0"
          style={styles.currentPlayerBorder}
          pointerEvents="none"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  stripButtonPressed: {
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  container: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#1A1A1A',
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  lifeText: {
    minWidth: 40,
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
  currentPlayerBorder: {
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
});
