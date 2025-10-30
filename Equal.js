'use strict';

const fs = require('fs');
process.stdin.resume();
process.stdin.setEncoding('utf-8');

let inputString = '';
let currentLine = 0;

process.stdin.on('data', function(inputStdin) {
  inputString += inputStdin;
});

process.stdin.on('end', function() {
  inputString = inputString.split('\n');
  main();
});

function readLine() {
  return inputString[currentLine++];
}
function evenForest(t_nodes, t_edges, t_from, t_to) {
  const graph = Array.from({ length: t_nodes + 1 }, () => []);

  for (let i = 0; i < t_edges; i++) {
    const u = t_from[i];
    const v = t_to[i];
    graph[u].push(v);
    graph[v].push(u);
  }

  let removableEdges = 0;

  function dfs(node, parent) {
    let subtreeSize = 1;
    for (const child of graph[node]) {
      if (child !== parent) {
        const childSize = dfs(child, node);
        if (childSize % 2 === 0) {
          removableEdges++;
        } else {
          subtreeSize += childSize;
        }
      }
    }

    return subtreeSize;
  }

  dfs(1, -1); 
  return removableEdges;
}

function main() {
  const ws = fs.createWriteStream(process.env.OUTPUT_PATH);

  const tNodesEdges = readLine().split(' ');
  const tNodes = parseInt(tNodesEdges[0], 10);
  const tEdges = parseInt(tNodesEdges[1], 10);

  const tFrom = [];
  const tTo = [];

  for (let i = 0; i < tEdges; i++) {
    const edge = readLine().split(' ');
    tFrom.push(parseInt(edge[0], 10));
    tTo.push(parseInt(edge[1], 10));
  }

  const res = evenForest(tNodes, tEdges, tFrom, tTo);
  ws.write(res + '\n');
  ws.end();
}
