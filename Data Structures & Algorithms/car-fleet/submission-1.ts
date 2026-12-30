class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target: number, position: number[], speed: number[]): number {
        const stack: number[] = [];
        const pairs = position.map((value, i) => [value, speed[i]]);
        pairs.sort((x, y) => y[0] - x[0]);
        for (const [pos, spd] of pairs) {
            const time = (target - pos) / spd;
            if (stack.length === 0 || time > stack[stack.length - 1]) {
                stack.push(time);
            }
        }
        return stack.length;
    }
}
