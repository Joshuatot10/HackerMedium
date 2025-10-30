'use strict';

const fs = require('fs');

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

const MOD = 1000000007n;
let prefix = [];
let fact = [];
let invFact = [];

function modPow(base, exp) {
    base = BigInt(base) % MOD;
    exp = BigInt(exp);
    let res = 1n;
    while (exp > 0n) {
        if (exp & 1n) res = (res * base) % MOD;
        base = (base * base) % MOD;
        exp >>= 1n;
    }
    return res;
}

function modInverse(a) {
    return modPow(a, MOD - 2n);
}

function initialize(s) {
    const n = s.length;
    const m = 26;

    prefix = Array.from({ length: n + 1 }, () => new Array(m).fill(0));

    for (let i = 1; i <= n; i++) {
        const idx = s.charCodeAt(i - 1) - 97;
        for (let j = 0; j < m; j++) {
            prefix[i][j] = prefix[i - 1][j];
        }
        prefix[i][idx]++;
    }

    fact = new Array(n + 1);
    invFact = new Array(n + 1);
    fact[0] = 1n;
    for (let i = 1; i <= n; i++) {
        fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
    }

    invFact[n] = modInverse(fact[n]);
    for (let i = n - 1; i >= 0; i--) {
        invFact[i] = (invFact[i + 1] * BigInt(i + 1)) % MOD;
    }
}
function answerQuery(l, r) {
    const count = new Array(26).fill(0);
    for (let i = 0; i < 26; i++) {
        count[i] = prefix[r][i] - prefix[l - 1][i];
    }

    let halfSum = 0;
    let oddCount = 0;

    for (let i = 0; i < 26; i++) {
        halfSum += Math.floor(count[i] / 2);
        if (count[i] % 2 === 1) oddCount++;
    }

    let numerator = fact[halfSum];
    let denominator = 1n;

    for (let i = 0; i < 26; i++) {
        const pairs = Math.floor(count[i] / 2);
        denominator = (denominator * fact[pairs]) % MOD;
    }

    let result = (numerator * modInverse(denominator)) % MOD;
    if (oddCount > 0) result = (result * BigInt(oddCount)) % MOD;

    return Number(result);
}

function main() {
    const ws = fs.createWriteStream(process.env.OUTPUT_PATH);

    const s = readLine().trim();
    initialize(s);

    const q = parseInt(readLine().trim(), 10);
    for (let qItr = 0; qItr < q; qItr++) {
        const [l, r] = readLine().trim().split(' ').map(Number);
        const result = answerQuery(l, r);
        ws.write(result + '\n');
    }

    ws.end();
}
