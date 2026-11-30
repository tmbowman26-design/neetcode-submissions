class Solution:
    def hasDuplicate(self, nums: List[int]) -> bool:
        nonDupes = set(nums)
        return len(nonDupes) != len(nums)
        
        