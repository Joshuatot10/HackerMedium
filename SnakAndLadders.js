function quickestWayUp(ladders, snakes) {
    const board = new Array(101).fill(0).map((_, i) => i);

    for (let [start, end] of ladders) board[start] = end;
    for (let [start, end] of snakes) board[start] = end;

    const visited = new Array(101).fill(false);
    const queue = [];

    queue.push([1, 0]);
    visited[1] = true;

    while (queue.length > 0) {
        const [pos, moves] = queue.shift();

        if (pos === 100) return moves;

        for (let roll = 1; roll <= 6; roll++) {
            let next = pos + roll;
            if (next > 100) continue;

            next = board[next]; 
            if (!visited[next]) {
                visited[next] = true;
                queue.push([next, moves + 1]);
            }
        }
    }

    return -1;
}