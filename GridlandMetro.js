function gridlandMetro(n, m, k, track) {
    const rowTracks = new Map();
    for (const [r, c1, c2] of track) {
        if (!rowTracks.has(r)) rowTracks.set(r, []);
        rowTracks.get(r).push([c1, c2]);
    }

    let totalCovered = 0n; 

    for (const intervals of rowTracks.values()) {
        intervals.sort((a, b) => a[0] - b[0]);

        let [start, end] = intervals[0];
        for (let i = 1; i < intervals.length; i++) {
            const [c1, c2] = intervals[i];
            if (c1 <= end + 1) {              
                if (c2 > end) end = c2;
            } else {
                
                totalCovered += BigInt(end - start + 1);
                start = c1; end = c2;
            }
        }
        totalCovered += BigInt(end - start + 1);
    }

    const totalCells = BigInt(n) * BigInt(m);
    const lampposts = totalCells - totalCovered;
    if (lampposts <= BigInt(Number.MAX_SAFE_INTEGER)) {
        return Number(lampposts);
    } else {
        return lampposts.toString();
    }
}
