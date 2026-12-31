class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        let left = 0;
        let best = 0; // the longest valid window found so far
        let maxCount = 0; // count of the most common letter inside the current window
        const charCount = new Map<string, number>();
        for (let right = 0; right < s.length; right++) {

            const currentCount = (charCount.get(s[right]) ?? 0) + 1;
            charCount.set(s[right], currentCount); 
            maxCount = Math.max(maxCount, currentCount);
            while (((right - left + 1) - maxCount) > k) {
                const leftCount = (charCount.get(s[left]))! - 1;
                charCount.set(s[left], leftCount);
                left++;
            }
            best = Math.max(best, right - left + 1);
            
        }   
        return best;
    }
}
