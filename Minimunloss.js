function minimumLoss(price) {
    const n = price.length;
    const pairs = price.map((p, i) => [p, i]);
    pairs.sort((a, b) => a[0] - b[0]);
    
    let minLoss = Infinity;
    
    for (let i = 1; i < n; i++) {
        const [lowPrice, lowIdx] = pairs[i - 1];
        const [highPrice, highIdx] = pairs[i];
        
        if (highIdx < lowIdx) {
            const loss = highPrice - lowPrice;
            if (loss < minLoss) minLoss = loss;
        }
    }
    
    return minLoss;
}
