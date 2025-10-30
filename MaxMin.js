function maxMin(k, arr) {
    arr.sort((a, b) => a - b);

    let minUnfairness = Infinity;
    for (let i = 0; i + k - 1 < arr.length; i++) {
        const currentUnfairness = arr[i + k - 1] - arr[i];
        if (currentUnfairness < minUnfairness) {
            minUnfairness = currentUnfairness;
        }
    }

    return minUnfairness;
}
