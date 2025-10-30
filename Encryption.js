function encryption(s) {
  s = s.replace(/\s+/g, '');
  const L = s.length;

  const rows = Math.floor(Math.sqrt(L));
  const cols = Math.ceil(Math.sqrt(L));
  const numRows = (rows * cols < L) ? rows + 1 : rows;

  const grid = [];
  for (let i = 0; i < L; i += cols) {
    grid.push(s.slice(i, i + cols));
  }

  const result = [];
  for (let c = 0; c < cols; c++) {
    let word = '';
    for (let r = 0; r < grid.length; r++) {
      if (grid[r][c]) word += grid[r][c];
    }
    result.push(word);
  }
  return result.join(' ');
}
