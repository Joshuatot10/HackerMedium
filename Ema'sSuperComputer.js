function twoPluses(grid) {
  const R = grid.length;
  const C = grid[0].length.split ? grid[0].length : grid[0].length;
  grid = grid.map(row => row.split(''));

  const getCells = (r, c, size) => {
    const cells = new Set();
    cells.add(`${r},${c}`);
    for (let i = 1; i <= size; i++) {
      cells.add(`${r+i},${c}`);
      cells.add(`${r-i},${c}`);
      cells.add(`${r},${c+i}`);
      cells.add(`${r},${c-i}`);
    }
    return cells;
  };
  const pluses = [];
  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) {
      if (grid[r][c] === 'G') {
        let size = 0;
        while (
          r - size >= 0 &&
          r + size < R &&
          c - size >= 0 &&
          c + size < C &&
          grid[r - size][c] === 'G' &&
          grid[r + size][c] === 'G' &&
          grid[r][c - size] === 'G' &&
          grid[r][c + size] === 'G'
        ) {
          pluses.push({ r, c, size, area: 4 * size + 1, cells: getCells(r, c, size) });
          size++;
        }
      }
    }
  }
  let maxProduct = 0;
  for (let i = 0; i < pluses.length; i++) {
    for (let j = i + 1; j < pluses.length; j++) {
      const a = pluses[i];
      const b = pluses[j];
      const overlap = [...a.cells].some(cell => b.cells.has(cell));
      if (!overlap) {
        const product = a.area * b.area;
        if (product > maxProduct) maxProduct = product;
      }
    }
  }

  return maxProduct;
}
