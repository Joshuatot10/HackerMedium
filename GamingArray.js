function gamingArray(arr) {
    let moves = 0;
    let currentMax = -Infinity;

    for (let num of arr) {
        if (num > currentMax) {
            currentMax = num;
            moves++;
        }
    }

    return moves % 2 === 1 ? "BOB" : "ANDY";
}
