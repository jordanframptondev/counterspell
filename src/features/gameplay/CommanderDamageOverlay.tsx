import { useState, useRef } from 'react';
import { View, Text, Pressable, Image, StyleSheet } from 'react-native';
import type { Player } from '../../shared/types/game';

const swordIcon = require('../../shared/assets/commander_damage_sword.png');
const shieldIcon = require('../../shared/assets/commander_damage_shield.png');

type Props = {
  opponent: Player;
  currentDamageDealt: number;
  currentDamageTaken: number;
  rotation: number;
  showOpponentName?: boolean;
  onSetDamageDealt: (damage: number) => void;
  onSetDamageTaken: (damage: number) => void;
  onClose: () => void;
};

function DamageButton({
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
        styles.damageButton,
        pressed ? styles.damageButtonPressed : styles.damageButtonDefault,
      ]}
    >
      <Text style={styles.damageButtonText}>{label}</Text>
    </Pressable>
  );
}

export function CommanderDamageOverlay({
  opponent,
  currentDamageDealt,
  currentDamageTaken,
  rotation,
  showOpponentName,
  onSetDamageDealt,
  onSetDamageTaken,
  onClose,
}: Props) {
  return (
    <View style={styles.overlay}>
      {/* All content rotated to match player perspective */}
      <View
        style={[
          styles.rotatedContent,
          { transform: [{ rotate: `${rotation}deg` }] },
        ]}
      >
        <View style={styles.contentContainer}>
          {/* Opponent color badge */}
          <View
            style={[styles.commanderBadge, { backgroundColor: opponent.color }]}
          >
            <Text style={styles.commanderBadgeText}>Commander</Text>
          </View>

          {showOpponentName && (
            <Text style={styles.opponentName}>{opponent.name}</Text>
          )}

          {/* Dealt & Taken side by side */}
          <View style={styles.countersRow}>
            {/* Damage Dealt */}
            <View style={styles.section}>
              <Image source={swordIcon} style={styles.sectionIconImg} />
              <Text style={styles.sectionTitle}>Dealt</Text>
              <View style={styles.damageControls}>
                <DamageButton
                  label="−"
                  onPress={() => onSetDamageDealt(currentDamageDealt - 1)}
                />
                <Text style={styles.damageValue}>{currentDamageDealt}</Text>
                <DamageButton
                  label="+"
                  onPress={() => onSetDamageDealt(currentDamageDealt + 1)}
                />
              </View>
            </View>

            {/* Divider */}
            <View style={styles.sectionDivider} />

            {/* Damage Taken */}
            <View style={styles.section}>
              <Image source={shieldIcon} style={styles.sectionIconImg} />
              <Text style={styles.sectionTitle}>Taken</Text>
              <View style={styles.damageControls}>
                <DamageButton
                  label="−"
                  onPress={() => onSetDamageTaken(currentDamageTaken - 1)}
                />
                <Text style={styles.damageValue}>{currentDamageTaken}</Text>
                <DamageButton
                  label="+"
                  onPress={() => onSetDamageTaken(currentDamageTaken + 1)}
                />
              </View>
            </View>
          </View>

          {/* Close button */}
          <Pressable onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>close</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.93)',
    overflow: 'hidden',
    zIndex: 30,
  },
  rotatedContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
  },
  contentContainer: {
    alignItems: 'center',
    gap: 8,
    maxWidth: '100%',
  },
  commanderBadge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  commanderBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  opponentName: {
    fontSize: 12,
    color: '#888',
    fontWeight: '500',
  },
  countersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  section: {
    alignItems: 'center',
    gap: 4,
  },
  sectionIconImg: {
    width: 20,
    height: 20,
    tintColor: '#555',
  },
  sectionTitle: {
    fontSize: 10,
    fontWeight: '700',
    color: '#666',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionDivider: {
    width: 1,
    height: 60,
    backgroundColor: 'rgba(0,0,0,0.12)',
  },
  damageControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  damageButton: {
    width: 36,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  damageButtonDefault: {
    backgroundColor: 'rgba(0,0,0,0.08)',
  },
  damageButtonPressed: {
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  damageButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  damageValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A1A1A',
    minWidth: 36,
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
  closeButton: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.08)',
  },
  closeButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1A1A1A',
  },
});
