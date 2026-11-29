class Solution:
    def minEatingSpeed(self, piles: List[int], h: int) -> int:
        left = 1 # lowest eating speed
        right = max(piles) # highest eating speed (largest number in array)
        minSpeed = 0 # best working speed so far
        # while the left value is less than or equal to the highest value
        while left <= right:
            # get the middle speed to test which is left + right / 2 rounded down
            middle = (left + right) // 2
            currentHours = 0 # hours at this speed start fresh
            # loop through the piles array
            for pile in piles:
                hours = -(-pile // middle) # hours needed for this pile
                currentHours += hours # add to the total hours
            if currentHours <= h: # finishes in time: speed works
                minSpeed = middle # save it
                right = middle - 1 # try slower
            else: # too slow
                left = middle + 1 # try faster
        return minSpeed
            
            
            
        