class Solution:
    def shipWithinDays(self, weights: List[int], days: int) -> int:
        left = max(weights)
        right = sum(weights)
        
        currentCapacity = 0
        while left <= right:
            capacity = (left + right) // 2
            load = 0
            currentDays = 1
            for weight in weights:
                if (load + weight) <= capacity:
                    load += weight
                else:
                    load = weight
                    currentDays += 1
            if currentDays <= days:
                currentCapacity = capacity
                right = capacity - 1
            else:
                left = capacity + 1
        return currentCapacity


