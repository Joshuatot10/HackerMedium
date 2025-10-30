'use strict';

process.stdin.resume();
process.stdin.setEncoding('utf-8');

let inputString = '';
let currentLine = 0;

process.stdin.on('data', function (inputStdin) {
  inputString += inputStdin;
});

process.stdin.on('end', function () {
  inputString = inputString.split('\n');
  main();
});

function readLine() {
  return inputString[currentLine++];
}

function getCost(gNodes, gFrom, gTo, gWeight) {
  // Build adjacency list
  const graph = Array.from({ length: gNodes + 1 }, () => []);
  for (let i = 0; i < gFrom.length; i++) {
    const u = gFrom[i];
    const v = gTo[i];
    const w = gWeight[i];
    graph[u].push([v, w]);
    graph[v].push([u, w]);
  }

  const dist = Array(gNodes + 1).fill(Infinity);
  const visited = Array(gNodes + 1).fill(false);
  dist[1] = 0;

  const pq = new MinHeap();
  pq.push([0, 1]);

  while (!pq.isEmpty()) {
    const [currentCost, u] = pq.pop();
    if (visited[u]) continue;
    visited[u] = true;

    for (const [v, w] of graph[u]) {
      const extra = Math.max(0, w - currentCost);
      const newCost = currentCost + extra;
      if (newCost < dist[v]) {
        dist[v] = newCost;
        pq.push([newCost, v]);
      }
    }
  }

  if (dist[gNodes] === Infinity) console.log("NO PATH EXISTS");
  else console.log(dist[gNodes]);
}
class MinHeap {
  constructor() {
    this.heap = [];
  }

  push(val) {
    this.heap.push(val);
    this._bubbleUp();
  }

  pop() {
    if (this.heap.length === 1) return this.heap.pop();
    const min = this.heap[0];
    this.heap[0] = this.heap.pop();
    this._sinkDown();
    return min;
  }

  isEmpty() {
    return this.heap.length === 0;
  }

  _bubbleUp() {
    let idx = this.heap.length - 1;
    const element = this.heap[idx];
    while (idx > 0) {
      const parentIdx = Math.floor((idx - 1) / 2);
      const parent = this.heap[parentIdx];
      if (element[0] >= parent[0]) break;
      this.heap[parentIdx] = element;
      this.heap[idx] = parent;
      idx = parentIdx;
    }
  }

  _sinkDown() {
    let idx = 0;
    const length = this.heap.length;
    const element = this.heap[0];

    while (true) {
      let leftIdx = 2 * idx + 1;
      let rightIdx = 2 * idx + 2;
      let swap = null;

      if (leftIdx < length && this.heap[leftIdx][0] < element[0]) {
        swap = leftIdx;
      }
      if (
        rightIdx < length &&
        this.heap[rightIdx][0] < (swap === null ? element[0] : this.heap[leftIdx][0])
      ) {
        swap = rightIdx;
      }
      if (swap === null) break;
      this.heap[idx] = this.heap[swap];
      this.heap[swap] = element;
      idx = swap;
    }
  }
}

function main() {
  const [gNodes, gEdges] = readLine().trim().split(' ').map(Number);

  const gFrom = [];
  const gTo = [];
  const gWeight = [];

  for (let i = 0; i < gEdges; i++) {
    const [from, to, w] = readLine().trim().split(' ').map(Number);
    gFrom.push(from);
    gTo.push(to);
    gWeight.push(w);
  }

  getCost(gNodes, gFrom, gTo, gWeight);
}
