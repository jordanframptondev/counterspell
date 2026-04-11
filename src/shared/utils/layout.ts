export type GridCell = {
  playerIndex: number;
  rotation: number;
  row: number;
  col: number;
  colSpan: number;
};

export type GridLayout = {
  rows: number;
  cols: number;
  cells: GridCell[];
  rowWeights: number[];
  orientation: 'portrait' | 'landscape';
};

export function getGridLayout(playerCount: number): GridLayout {
  switch (playerCount) {
    case 1:
      return {
        rows: 1,
        cols: 1,
        rowWeights: [1],
        orientation: 'portrait',
        cells: [{ playerIndex: 0, rotation: 0, row: 0, col: 0, colSpan: 1 }],
      };

    case 2:
      // Landscape: left/right, facing each other
      return {
        rows: 1,
        cols: 2,
        rowWeights: [1],
        orientation: 'landscape',
        cells: [
          { playerIndex: 0, rotation: 180, row: 0, col: 0, colSpan: 1 },
          { playerIndex: 1, rotation: 0, row: 0, col: 1, colSpan: 1 },
        ],
      };

    case 3:
      // Portrait: 2 tall columns top (~65%), 1 full-width bottom (~35%)
      return {
        rows: 2,
        cols: 2,
        rowWeights: [2, 1],
        orientation: 'portrait',
        cells: [
          { playerIndex: 0, rotation: 90, row: 0, col: 0, colSpan: 1 },
          { playerIndex: 1, rotation: -90, row: 0, col: 1, colSpan: 1 },
          { playerIndex: 2, rotation: 0, row: 1, col: 0, colSpan: 2 },
        ],
      };

    case 4:
      // Landscape: 2x2, top row 180° (facing away), bottom row 0° (facing you)
      return {
        rows: 2,
        cols: 2,
        rowWeights: [1, 1],
        orientation: 'landscape',
        cells: [
          { playerIndex: 2, rotation: 180, row: 0, col: 0, colSpan: 1 },
          { playerIndex: 3, rotation: 180, row: 0, col: 1, colSpan: 1 },
          { playerIndex: 0, rotation: 0, row: 1, col: 0, colSpan: 1 },
          { playerIndex: 1, rotation: 0, row: 1, col: 1, colSpan: 1 },
        ],
      };

    case 5:
      // Portrait: 2x2 top + 1 full-width bottom
      return {
        rows: 3,
        cols: 2,
        rowWeights: [2, 2, 1],
        orientation: 'portrait',
        cells: [
          { playerIndex: 0, rotation: 90, row: 0, col: 0, colSpan: 1 },
          { playerIndex: 1, rotation: -90, row: 0, col: 1, colSpan: 1 },
          { playerIndex: 2, rotation: 90, row: 1, col: 0, colSpan: 1 },
          { playerIndex: 3, rotation: -90, row: 1, col: 1, colSpan: 1 },
          { playerIndex: 4, rotation: 0, row: 2, col: 0, colSpan: 2 },
        ],
      };

    case 6:
    default:
      // Portrait: 3x2 grid, left col 90°, right col -90°
      return {
        rows: 3,
        cols: 2,
        rowWeights: [1, 1, 1],
        orientation: 'portrait',
        cells: [
          { playerIndex: 0, rotation: 90, row: 0, col: 0, colSpan: 1 },
          { playerIndex: 1, rotation: -90, row: 0, col: 1, colSpan: 1 },
          { playerIndex: 2, rotation: 90, row: 1, col: 0, colSpan: 1 },
          { playerIndex: 3, rotation: -90, row: 1, col: 1, colSpan: 1 },
          { playerIndex: 4, rotation: 90, row: 2, col: 0, colSpan: 1 },
          { playerIndex: 5, rotation: -90, row: 2, col: 1, colSpan: 1 },
        ],
      };
  }
}
