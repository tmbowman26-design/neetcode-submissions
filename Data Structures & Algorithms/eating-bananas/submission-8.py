class Solution:
    def minEatingSpeed(self, piles: List[int], h: int) -> int:
        left = 1
        right = max(piles)
        minSpeed = 0 # best working speed so far

        while left <= right:
            middleSpeed = (left + right) // 2
            currentHours = 0

            for pile in piles:
                hours = -(-pile // middleSpeed)
                currentHours += hours
            if currentHours <= h: # f inishes in time
                minSpeed = middleSpeed
                right = middleSpeed - 1 # try slower
            else: # too slow
                left = middleSpeed + 1 # try faster
        return minSpeed