function getMinimumCost(k, c) {
    c.sort((a, b) => b - a);

    let totalCost = 0;
    for (let i = 0; i < c.length; i++) {
        totalCost += (Math.floor(i / k) + 1) * c[i];
    }

    return totalCost;
}
