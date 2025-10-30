function sherlockAndAnagrams(s) {
    const map = new Map();
    let result = 0;

    for (let i = 0; i < s.length; i++) {
        let freq = new Array(26).fill(0); 

        for (let j = i; j < s.length; j++) {
            const index = s.charCodeAt(j) - 97;
            freq[index]++;
            const key = freq.join('#');
            map.set(key, (map.get(key) || 0) + 1);
        }
    }

    for (const count of map.values()) {
        if (count > 1) {
            result += (count * (count - 1)) / 2;
        }
    }

    return result;
}
