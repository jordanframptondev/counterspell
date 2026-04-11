import { useState, useRef } from 'react';
import { View, Text, Pressable, Image, StyleSheet } from 'react-native';
import type { Player } from '../../shared/types/game';
import { ColorPickerOverlay } from './ColorPickerOverlay';
import { CommanderDamageOverlay } from './CommanderDamageOverlay';

const swordIcon = require('../../shared/assets/commander_damage_sword.png');
const shieldIcon = require('../../shared/assets/commander_damage_shield.png');

type Props = {
  player: Player;
  playerIndex: number;
  rotation: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onColorChange: (color: string) => void;
  onPress?: () => void;
  overlay?: boolean;
  trackCommanderDamage?: boolean;
  trackTurns?: boolean;
  allPlayers?: Player[];
  onSetCommanderDamageDealt?: (toIndex: number, damage: number) => void;
  onSetCommanderDamageTaken?: (fromIndex: number, damage: number) => void;
  colorButtonCorner?: 'top-right' | 'top-left';
};

function LifeButton({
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
      style={[
        styles.lifeButton,
        pressed ? styles.lifeButtonPressed : styles.lifeButtonDefault,
      ]}
    >
      <Text className="text-white text-2xl font-bold">{label}</Text>
    </Pressable>
  );
}

export function PlayerSquare({
  player,
  playerIndex,
  rotation,
  onIncrement,
  onDecrement,
  onColorChange,
  onPress,
  overlay,
  trackCommanderDamage,
  trackTurns,
  allPlayers,
  onSetCommanderDamageDealt,
  onSetCommanderDamageTaken,
  colorButtonCorner = 'top-right',
}: Props) {
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [commanderOverlayIndex, setCommanderOverlayIndex] = useState<
    number | null
  >(null);

  const opponents =
    trackCommanderDamage && allPlayers
      ? allPlayers.map((_, i) => i).filter(i => i !== playerIndex)
      : [];

  return (
    <View style={[styles.container, { backgroundColor: player.color }]}>
      {/* All content inside the rotated container so positions are player-relative */}
      <View
        style={[
          styles.rotatedContent,
          { transform: [{ rotate: `${rotation}deg` }] },
        ]}
      >
        {/* Commander damage tiles */}
        {opponents.length > 0 && (
          <View style={styles.commanderRow}>
            {opponents.map(oppIdx => {
              const opp = allPlayers![oppIdx];
              const dealt = player.commanderDamageDealt[oppIdx] ?? 0;
              const taken = player.commanderDamageTaken[oppIdx] ?? 0;
              return (
                <Pressable
                  key={oppIdx}
                  onPress={() => setCommanderOverlayIndex(oppIdx)}
                  style={[styles.commanderTile, { backgroundColor: opp.color }]}
                >
                  <Image source={swordIcon} style={styles.tileIconImg} />
                  <Text style={styles.tileValue}>{dealt}</Text>
                  <View style={styles.tileDivider} />
                  <Image source={shieldIcon} style={styles.tileIconImg} />
                  <Text style={styles.tileValue}>{taken}</Text>
                </Pressable>
              );
            })}
          </View>
        )}

        {/* Life buttons */}
        <View style={styles.lifeRow}>
          <LifeButton label="−" onPress={onDecrement} />
          <Text className="text-white text-7xl font-bold">{player.life}</Text>
          <LifeButton label="+" onPress={onIncrement} />
        </View>
      </View>

      {/* Color button — positioned in physical screen space */}
      {!overlay && !showColorPicker && commanderOverlayIndex === null && (
        <Pressable
          onPress={() => setShowColorPicker(true)}
          style={[
            styles.colorButton,
            colorButtonCorner === 'top-left'
              ? { top: 10, left: 10 }
              : { top: 10, right: 10 },
          ]}
        >
          <View style={styles.colorButtonInner} />
        </Pressable>
      )}

      {/* Color picker overlay (in physical space, covers the whole cell) */}
      {showColorPicker && (
        <ColorPickerOverlay
          currentColor={player.color}
          rotation={rotation}
          onSelectColor={color => {
            onColorChange(color);
            setShowColorPicker(false);
          }}
          onClose={() => setShowColorPicker(false)}
        />
      )}

      {/* Commander damage overlay */}
      {commanderOverlayIndex !== null &&
        allPlayers &&
        onSetCommanderDamageDealt &&
        onSetCommanderDamageTaken && (
          <CommanderDamageOverlay
            opponent={allPlayers[commanderOverlayIndex]}
            currentDamageDealt={
              player.commanderDamageDealt[commanderOverlayIndex] ?? 0
            }
            currentDamageTaken={
              player.commanderDamageTaken[commanderOverlayIndex] ?? 0
            }
            rotation={rotation}
            showOpponentName={trackTurns}
            onSetDamageDealt={damage =>
              onSetCommanderDamageDealt(commanderOverlayIndex, damage)
            }
            onSetDamageTaken={damage =>
              onSetCommanderDamageTaken(commanderOverlayIndex, damage)
            }
            onClose={() => setCommanderOverlayIndex(null)}
          />
        )}

      {/* First player overlay */}
      {overlay && (
        <Pressable onPress={onPress} style={styles.firstPlayerOverlay}>
          <View style={{ transform: [{ rotate: `${rotation}deg` }] }}>
            <Text className="text-white text-lg font-semibold">
              Tap to go first
            </Text>
          </View>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  rotatedContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
  commanderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 5,
    marginBottom: 2,
    paddingHorizontal: 4,
  },
  commanderTile: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 30,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.5)',
    paddingHorizontal: 4,
    gap: 2,
  },
  tileDivider: {
    width: 1,
    height: 16,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginHorizontal: 2,
  },
  tileIconImg: {
    width: 10,
    height: 10,
    tintColor: 'rgba(255,255,255,0.9)',
  },
  tileValue: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    minWidth: 10,
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
  lifeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  lifeButton: {
    width: 80,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lifeButtonDefault: {
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  lifeButtonPressed: {
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  colorButton: {
    position: 'absolute',
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: 'rgba(0,0,0,0.3)',
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  firstPlayerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
