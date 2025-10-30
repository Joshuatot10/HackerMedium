function isValid(s) {
    const freq = {};
    for (let ch of s) {
        freq[ch] = (freq[ch] || 0) + 1;
    }

    const countFreq = {};
    for (let key in freq) {
        const f = freq[key];
        countFreq[f] = (countFreq[f] || 0) + 1;
    }

    const keys = Object.keys(countFreq).map(Number);
    if (keys.length === 1) {
        return "YES";
    }

    if (keys.length > 2) {
        return "NO";
    }

    const [f1, f2] = keys;
    const count1 = countFreq[f1];
    const count2 = countFreq[f2];

    if ((f1 === 1 && countFreq[f1] === 1) || (f2 === 1 && countFreq[f2] === 1)) {
        return "YES";
    }

    if (Math.abs(f1 - f2) === 1 && (countFreq[f1] === 1 || countFreq[f2] === 1)) {
        return "YES";
    }

    return "NO";
}
