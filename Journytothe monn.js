function journeyToMoon(n, astronaut) {
    const adj = Array.from({ length: n }, () => []);
    for (const [a, b] of astronaut) {
        adj[a].push(b);
        adj[b].push(a);
    }
    const visited = new Array(n).fill(false);
    const componentSizes = [];
    function dfs(node) {
        const stack = [node];
        let size = 0;
        visited[node] = true;

        while (stack.length) {
            const current = stack.pop();
            size++;
            for (const neighbor of adj[current]) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    stack.push(neighbor);
                }
            }
        }

        return size;
    }
    for (let i = 0; i < n; i++) {
        if (!visited[i]) {
            const size = dfs(i);
            componentSizes.push(size);
        }
    }

    let totalPairs = (n * (n - 1)) / 2;
    for (const size of componentSizes) {
        totalPairs -= (size * (size - 1)) / 2;
    }

    return totalPairs;
}
