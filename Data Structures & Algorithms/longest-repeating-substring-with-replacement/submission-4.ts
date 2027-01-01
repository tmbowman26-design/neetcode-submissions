class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        let left = 0;
        let best = 0; // longest valid window found so far
        let mostCommonChar = 0; // count of the most common character
        const charCount = new Map<string, number>()
        for (let right = 0; right < s.length; right++) {
            const currentCount = (charCount.get(s[right]) ?? 0) + 1; // check the map for the char and add 1 to its count
            charCount.set(s[right], currentCount); // set the value with current count
            mostCommonChar = Math.max(mostCommonChar, currentCount); // calculate most common char
            while (((right - left + 1) - mostCommonChar) > k) { // shrink while the window needs more swaps than k allows
                const leftCount = (charCount.get(s[left]))! - 1; // remove one from the leftCount as the letter is leaving the window
                charCount.set(s[left], leftCount); // update the count in the map
                left++ // move left edge one step making the window smaller
            }
            best = Math.max(best, right - left + 1); // calculate the current longest valid window
        }
        return best; // return the longest valid window
    }
}
