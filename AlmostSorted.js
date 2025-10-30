function almostSorted(arr) {
    const n = arr.length;
    const sorted = [...arr].sort((a, b) => a - b);

    if (arr.every((v, i) => v === sorted[i])) {
        console.log("yes");
        return;
    }
    let left = 0;
    let right = n - 1;

    while (left < n && arr[left] === sorted[left]) left++;
    while (right >= 0 && arr[right] === sorted[right]) right--;

    let swapped = [...arr];
    [swapped[left], swapped[right]] = [swapped[right], swapped[left]];

    if (swapped.every((v, i) => v === sorted[i])) {
        console.log("yes");
        console.log(`swap ${left + 1} ${right + 1}`); 
        return;
    }
    let reversed = [...arr];
    const segment = reversed.slice(left, right + 1).reverse();
    reversed.splice(left, right - left + 1, ...segment);

    if (reversed.every((v, i) => v === sorted[i])) {
        console.log("yes");
        console.log(`reverse ${left + 1} ${right + 1}`);
        return;
    }
    console.log("no");
}
