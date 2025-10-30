function countSort(arr) {
    const n = arr.length;
    
    let maxNum = 0;
    for (let i = 0; i < n; i++) {
        maxNum = Math.max(maxNum, parseInt(arr[i][0]));
    }
    const buckets = Array.from({ length: maxNum + 1 }, () => []);

    for (let i = 0; i < n; i++) {
        const num = parseInt(arr[i][0]);
        const str = i < n / 2 ? '-' : arr[i][1];
        buckets[num].push(str); 
    }

    const result = [];
    for (let bucket of buckets) {
        result.push(...bucket);
    }

    console.log(result.join(' '));
}