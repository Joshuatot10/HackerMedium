
function organizingContainers(container) {
    const n = container.length;
    
    const containerCapacity = new Array(n).fill(0); 
    const ballTypeCount = new Array(n).fill(0); 

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            containerCapacity[i] += container[i][j];
            ballTypeCount[j] += container[i][j];
        }
    }
    containerCapacity.sort((a, b) => a - b);
    ballTypeCount.sort((a, b) => a - b);

    for (let i = 0; i < n; i++) {
        if (containerCapacity[i] !== ballTypeCount[i]) {
            return "Impossible";
        }
    }

    return "Possible";
}