function pylons(k, arr) {
    let n = arr.length;
    let i = 0;         
    let count = 0;     

    while (i < n) {
        let location = Math.min(i + k - 1, n - 1);

        while (location >= i - k + 1 && location >= 0 && arr[location] === 0) {
            location--;
        }

        if (location < 0 || location < i - k + 1) {
            return -1;
        }

        count++;
        i = location + k;
    }

    return count;
}
