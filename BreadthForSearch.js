function bfs(n, m, edges, s) {
    const graph = Array.from({ length: n + 1 }, () => []);

    for (let [u, v] of edges) {
        graph[u].push(v);
        graph[v].push(u);
    }

    const dist = Array(n + 1).fill(-1);
    dist[s] = 0; 
    const queue = [s];
    while (queue.length > 0) {
        const node = queue.shift();
        for (let neighbor of graph[node]) {
            if (dist[neighbor] === -1) {
                dist[neighbor] = dist[node] + 6; 
                queue.push(neighbor);
            }
        }
    }

    const result = [];
    for (let i = 1; i <= n; i++) {
        if (i !== s) result.push(dist[i]);
    }

    return result;
}
