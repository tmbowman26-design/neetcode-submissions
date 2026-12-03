class Solution:
    def shipWithinDays(self, weights: List[int], days: int) -> int:
        left = max(weights) # smallest capacity
        right = sum(weights) # largest capacity needed: ships everything in one day
        currentCapacity = 0 # bestr capacity that works so far (the ansert)

        while left <= right:
            capacity = (left + right) // 2 # the capacity to test this iteration
            load = 0 # today's weight on the ship
            currentDays = 1 # starting on day ione
            
            for weight in weights: # load packages in order
                if (load + weight) <= capacity: # if it fits today's capacity
                    load += weight # put it on the ship
                else: # if it doesn't fit
                    load = weight # it goes on tomorrow's ship
                    currentDays += 1 # that's one more day
            if currentDays <= days: # if it shipped in time
                currentCapacity = capacity # save the capicity
                right = capacity - 1 # look for a smaller one
            else: # too many days: capacity is too small
                left = capacity + 1 # look for a bigger capacity
        return currentCapacity # the smallest capacity that worked.


