function bomberMan(n, grid) {
  if (n === 1) return grid; 
  if (n % 2 === 0) return grid.map(row => 'O'.repeat(row.length)); 

  const R = grid.length;
  const C = grid[0].length;

  const explode = (input) => {
    const exploded = Array.from({ length: R }, () => Array(C).fill('O'));
    for (let r = 0; r < R; r++) {
      for (let c = 0; c < C; c++) {
        if (input[r][c] === 'O') {
          exploded[r][c] = '.';
          if (r > 0) exploded[r - 1][c] = '.';
          if (r < R - 1) exploded[r + 1][c] = '.';
          if (c > 0) exploded[r][c - 1] = '.';
          if (c < C - 1) exploded[r][c + 1] = '.';
        }
      }
    }
    return exploded.map(row => row.join(''));
  };
  const firstExplosion = explode(grid);
  const secondExplosion = explode(firstExplosion);

  if ((n - 3) % 4 === 0) return firstExplosion;
  else return secondExplosion;
}
