 function surfaceArea(A){
 
 const H = A.length;       
    const W = A[0].length;    
    let area = 0;

    for (let i = 0; i < H; i++) {
        for (let j = 0; j < W; j++) {
            const height = A[i][j];

            area += 2;

            const up = i > 0 ? A[i - 1][j] : 0;
            const down = i < H - 1 ? A[i + 1][j] : 0;
            const left = j > 0 ? A[i][j - 1] : 0;
            const right = j < W - 1 ? A[i][j + 1] : 0;

            area += Math.max(height - up, 0);
            area += Math.max(height - down, 0);
            area += Math.max(height - left, 0);
            area += Math.max(height - right, 0);
        }
    }

    return area;
}