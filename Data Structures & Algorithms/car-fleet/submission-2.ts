class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target: number, position: number[], speed: number[]): number {
        const stack: number[] = [];
        const pairs = position.map((values, i) => [values, speed[i]]);
        pairs.sort((a, b) => b[0] - a[0]);
        for (const [pos, spd] of pairs) {
            const time = (target - pos) / spd;
            if (stack.length === 0 || time > stack[stack.length - 1]) {
                stack.push(time);
            }
            
        }
        return stack.length;
    }
}
