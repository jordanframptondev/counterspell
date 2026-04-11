import { View, Pressable, StyleSheet } from 'react-native';
import { COLOR_PALETTE } from '../../shared/utils/constants';

type Props = {
  currentColor: string;
  rotation: number;
  onSelectColor: (color: string) => void;
  onClose: () => void;
};

export function ColorPickerOverlay({
  currentColor,
  rotation,
  onSelectColor,
  onClose,
}: Props) {
  return (
    <Pressable onPress={onClose} style={styles.backdrop}>
      <Pressable
        onPress={e => e.stopPropagation()}
        style={{ transform: [{ rotate: `${rotation}deg` }] }}
      >
        <View style={styles.grid}>
          {COLOR_PALETTE.map(color => (
            <Pressable
              key={color}
              onPress={() => onSelectColor(color)}
              style={[
                styles.swatch,
                {
                  backgroundColor: color,
                  borderWidth: color === currentColor ? 3 : 0,
                },
              ]}
            />
          ))}
        </View>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    width: 200,
  },
  swatch: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderColor: '#2A2A2A',
  },
});
