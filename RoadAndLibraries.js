function roadsAndLibraries(n, c_lib, c_road, cities) {
    if (c_lib <= c_road) {
        return n * c_lib;
    }
    const adj = Array.from({ length: n + 1 }, () => []);
    for (const [u, v] of cities) {
        adj[u].push(v);
        adj[v].push(u);
    }

    const visited = new Array(n + 1).fill(false);
    let totalCost = 0;

    function dfs(city) {
        let count = 1;
        visited[city] = true;

        for (const neighbor of adj[city]) {
            if (!visited[neighbor]) {
                count += dfs(neighbor);
            }
        }

        return count;
    }
    for (let i = 1; i <= n; i++) {
        if (!visited[i]) {
            const componentSize = dfs(i);
            totalCost += c_lib + (componentSize - 1) * c_road;
        }
    }

    return totalCost;
}
