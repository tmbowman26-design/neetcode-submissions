class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        if (s1.length > s2.length) return false;

        const windowSize = s1.length;
        const stringOne = new Array(26).fill(0);
        const stringTwo = new Array(26).fill(0);
        for (let i = 0; i < windowSize; i++) {
            stringOne[s1[i].charCodeAt(0) - 'a'.charCodeAt(0)]++;
            stringTwo[s2[i].charCodeAt(0) - 'a'.charCodeAt(0)]++;
        }
        const keyOne = stringOne.join(',')
        let keyTwo = stringTwo.join(',')
        if (keyOne === keyTwo) return true;

        for (let right = windowSize; right < s2.length; right++) {
           stringTwo[s2[right].charCodeAt(0) - 'a'.charCodeAt(0)]++;
           stringTwo[s2[right - windowSize].charCodeAt(0) - 'a'.charCodeAt(0)]--;  
           keyTwo = stringTwo.join(',');
           if (keyOne === keyTwo) return true;
        }

        return false;

    }
}
