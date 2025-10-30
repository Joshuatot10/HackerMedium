function counterGame(n) {
    let moves = 0n;
    n = BigInt(n);

    while (n > 1n) {
        if ((n & (n - 1n)) === 0n) {
            n >>= 1n; 
        } else {
            const highestPower = 1n << (BigInt(n.toString(2).length - 1));
            n -= highestPower;
        }
        moves++;
    }

    return moves % 2n === 1n ? "Louise" : "Richard";
}
