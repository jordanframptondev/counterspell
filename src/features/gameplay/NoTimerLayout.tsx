import {
  View,
  Pressable,
  Text,
  useWindowDimensions,
  StyleSheet,
} from 'react-native';
import type { Player } from '../../shared/types/game';
import { PlayerSquare } from './PlayerSquare';
import { getGridLayout } from '../../shared/utils/layout';
import type { GridCell } from '../../shared/utils/layout';

type Props = {
  players: Player[];
  onIncrement: (index: number) => void;
  onDecrement: (index: number) => void;
  onColorChange: (index: number, color: string) => void;
  onSettingsPress: () => void;
  firstPlayerOverlay?: boolean;
  onSelectFirstPlayer?: (index: number) => void;
  trackCommanderDamage?: boolean;
  trackTurns?: boolean;
  onSetCommanderDamageDealt?: (
    playerIndex: number,
    toIndex: number,
    damage: number,
  ) => void;
  onSetCommanderDamageTaken?: (
    playerIndex: number,
    fromIndex: number,
    damage: number,
  ) => void;
};

export function NoTimerLayout({
  players,
  onIncrement,
  onDecrement,
  onColorChange,
  onSettingsPress,
  firstPlayerOverlay,
  onSelectFirstPlayer,
  trackCommanderDamage,
  trackTurns,
  onSetCommanderDamageDealt,
  onSetCommanderDamageTaken,
}: Props) {
  const { width, height } = useWindowDimensions();
  const layout = getGridLayout(players.length);

  const totalWeight = layout.rowWeights.reduce((a, b) => a + b, 0);
  const cellWidth = width / layout.cols;

  const grid: (GridCell | null)[][] = Array.from({ length: layout.rows }, () =>
    Array(layout.cols).fill(null),
  );
  for (const cell of layout.cells) {
    for (let c = cell.col; c < cell.col + cell.colSpan; c++) {
      grid[cell.row][c] = cell;
    }
  }

  return (
    <View className="flex-1" style={{ width, height }}>
      {Array.from({ length: layout.rows }, (_, row) => {
        const rowHeight = (layout.rowWeights[row] / totalWeight) * height;

        const rowCells: (GridCell & { isEmpty?: boolean })[] = [];
        const seen = new Set<number>();
        for (let col = 0; col < layout.cols; col++) {
          const cell = grid[row][col];
          if (cell && !seen.has(cell.playerIndex)) {
            seen.add(cell.playerIndex);
            rowCells.push(cell);
          } else if (!cell) {
            rowCells.push({
              playerIndex: -1,
              rotation: 0,
              row,
              col,
              colSpan: 1,
              isEmpty: true,
            });
          }
        }

        return (
          <View key={row} className="flex-row" style={{ height: rowHeight }}>
            {rowCells.map((cell, idx) => {
              const w = cellWidth * cell.colSpan;

              if (cell.playerIndex === -1) {
                return (
                  <View
                    key={`empty-${idx}`}
                    style={[styles.emptyCell, { width: w, height: rowHeight }]}
                  />
                );
              }

              const player = players[cell.playerIndex];

              return (
                <View
                  key={cell.playerIndex}
                  style={[styles.playerCell, { width: w, height: rowHeight }]}
                >
                  <PlayerSquare
                    player={player}
                    playerIndex={cell.playerIndex}
                    rotation={cell.rotation}
                    onIncrement={() => onIncrement(cell.playerIndex)}
                    onDecrement={() => onDecrement(cell.playerIndex)}
                    onColorChange={color =>
                      onColorChange(cell.playerIndex, color)
                    }
                    onPress={
                      firstPlayerOverlay && onSelectFirstPlayer
                        ? () => onSelectFirstPlayer(cell.playerIndex)
                        : undefined
                    }
                    overlay={firstPlayerOverlay}
                    trackCommanderDamage={trackCommanderDamage}
                    trackTurns={trackTurns}
                    colorButtonCorner={
                      cell.col === 1 ? 'top-left' : 'top-right'
                    }
                    allPlayers={trackCommanderDamage ? players : undefined}
                    onSetCommanderDamageDealt={
                      trackCommanderDamage && onSetCommanderDamageDealt
                        ? (toIndex, damage) =>
                            onSetCommanderDamageDealt(
                              cell.playerIndex,
                              toIndex,
                              damage,
                            )
                        : undefined
                    }
                    onSetCommanderDamageTaken={
                      trackCommanderDamage && onSetCommanderDamageTaken
                        ? (fromIndex, damage) =>
                            onSetCommanderDamageTaken(
                              cell.playerIndex,
                              fromIndex,
                              damage,
                            )
                        : undefined
                    }
                  />
                </View>
              );
            })}
          </View>
        );
      })}

      {!firstPlayerOverlay && (
        <Pressable
          className="absolute bg-black/70 rounded-full w-10 h-10 items-center justify-center"
          style={[
            styles.settingsButton,
            { left: width / 2 - 20, top: height / 2 - 20 },
          ]}
          onPress={onSettingsPress}
        >
          <Text className="text-white text-lg">⚙</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  emptyCell: {
    backgroundColor: '#1A1A1A',
  },
  playerCell: {
    borderWidth: 2.5,
    borderColor: '#000000',
  },
  settingsButton: {
    zIndex: 10,
  },
});
