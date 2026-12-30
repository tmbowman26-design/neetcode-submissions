class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const anagrams = new Map<string, string[]>();
        for (const str of strs) {
            const count = new Array(26).fill(0);
            for (const char of str) {
                count[char.charCodeAt(0) - 'a'.charCodeAt(0)]++;
            }
            const key = count.join(',');
            if (anagrams.has(key)) {
                anagrams.get(key)!.push(str);
            } else {
                anagrams.set(key, [str]);
            }
        }
        return [...anagrams.values()];
    }
}
