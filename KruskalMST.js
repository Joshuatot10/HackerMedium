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

/*
 * Complete the 'kruskals' function below.
 *
 * The function is expected to return an INTEGER.
 * The function accepts WEIGHTED_INTEGER_GRAPH g as parameter.
 */

function kruskals(gNodes, gFrom, gTo, gWeight) {
   
    const edges = [];
    for (let i = 0; i < gFrom.length; i++) {
        edges.push([gFrom[i], gTo[i], gWeight[i]]);
    }

    edges.sort((a, b) => {
        if (a[2] !== b[2]) return a[2] - b[2];
        return (a[0] + a[1]) - (b[0] + b[1]);
    });

    const parent = Array(gNodes + 1).fill(0).map((_, i) => i);
    const rank = Array(gNodes + 1).fill(0);

    function find(u) {
        if (parent[u] !== u) parent[u] = find(parent[u]);
        return parent[u];
    }

    function union(u, v) {
        const rootU = find(u);
        const rootV = find(v);
        if (rootU === rootV) return false;
        if (rank[rootU] < rank[rootV]) parent[rootU] = rootV;
        else if (rank[rootU] > rank[rootV]) parent[rootV] = rootU;
        else {
            parent[rootV] = rootU;
            rank[rootU]++;
        }
        return true;
    }
    let totalWeight = 0;
    for (let [u, v, w] of edges) {
        if (union(u, v)) {
            totalWeight += w;
        }
    }

    return totalWeight;
}

function main() {
    const ws = fs.createWriteStream(process.env.OUTPUT_PATH);

    const gNodesEdges = readLine().split(' ');
    const gNodes = parseInt(gNodesEdges[0], 10);
    const gEdges = parseInt(gNodesEdges[1], 10);

    let gFrom = [];
    let gTo = [];
    let gWeight = [];

    for (let i = 0; i < gEdges; i++) {
        const gFromToWeight = readLine().split(' ');
        gFrom.push(parseInt(gFromToWeight[0], 10));
        gTo.push(parseInt(gFromToWeight[1], 10));
        gWeight.push(parseInt(gFromToWeight[2], 10));
    }

    const res = kruskals(gNodes, gFrom, gTo, gWeight);

    ws.write(res + '\n');
    ws.end();
}
