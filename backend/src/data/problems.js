const problems = [
  {
    id: "1",
    title: "Two Sum",
    difficulty: "Easy",
    description:
      "Given an array of integers nums and a target, return indices of two numbers such that they add up to target.",
    starterCode: `function twoSum(nums, target) {
  // Write your code here
  
}`,
    example: {
      input: "nums = [2,7,11,15], target = 9",
      output: "[0,1]",
    },
  },

  {
    id: "2",
    title: "Valid Parentheses",
    difficulty: "Easy",
    description:
      "Given a string containing brackets, determine if the input string is valid.",
    starterCode: `function isValid(s) {
  // Write your code here
  
}`,
    example: {
      input: 's = "()[]{}"',
      output: "true",
    },
  },

  {
    id: "3",
    title: "Maximum Subarray",
    difficulty: "Easy",
    description:
      "Find the contiguous subarray which has the largest sum.",
    starterCode: `function maxSubArray(nums) {
  // Write your code here
  
}`,
    example: {
      input: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
      output: "6",
    },
  },

  {
    id: "4",
    title: "Binary Search",
    difficulty: "Easy",
    description:
      "Given a sorted array and target value, return index using binary search.",
    starterCode: `function binarySearch(nums, target) {
  // Write your code here
  
}`,
    example: {
      input: "nums = [-1,0,3,5,9,12], target = 9",
      output: "4",
    },
  },

  {
    id: "5",
    title: "Reverse String",
    difficulty: "Easy",
    description: "Write a function that reverses a string.",
    starterCode: `function reverseString(s) {
  // Write your code here
  
}`,
    example: {
      input: 's = "hello"',
      output: '"olleh"',
    },
  },

  {
    id: "6",
    title: "Climbing Stairs",
    difficulty: "Easy",
    description:
      "Each time you can climb 1 or 2 steps. Return number of distinct ways.",
    starterCode: `function climbStairs(n) {
  // Write your code here
  
}`,
    example: {
      input: "n = 3",
      output: "3",
    },
  },

  {
    id: "7",
    title: "Longest Substring Without Repeating",
    difficulty: "Medium",
    description:
      "Find the length of the longest substring without repeating characters.",
    starterCode: `function lengthOfLongestSubstring(s) {
  // Write your code here
  
}`,
    example: {
      input: 's = "abcabcbb"',
      output: "3",
    },
  },

  {
    id: "8",
    title: "Add Two Numbers",
    difficulty: "Medium",
    description:
      "You are given two non-empty linked lists representing two non-negative integers.",
    starterCode: `function addTwoNumbers(l1, l2) {
  // Write your code here
  
}`,
    example: {
      input: "l1 = [2,4,3], l2 = [5,6,4]",
      output: "[7,0,8]",
    },
  },

  {
    id: "9",
    title: "Group Anagrams",
    difficulty: "Medium",
    description:
      "Given an array of strings, group the anagrams together.",
    starterCode: `function groupAnagrams(strs) {
  // Write your code here
  
}`,
    example: {
      input: '["eat","tea","tan","ate","nat","bat"]',
      output: '[["eat","tea","ate"],["tan","nat"],["bat"]]',
    },
  },

  {
    id: "10",
    title: "Coin Change",
    difficulty: "Medium",
    description:
      "Find the minimum number of coins needed to make up a given amount.",
    starterCode: `function coinChange(coins, amount) {
  // Write your code here
  
}`,
    example: {
      input: "coins = [1,2,5], amount = 11",
      output: "3",
    },
  },

  {
    id: "11",
    title: "Number of Islands",
    difficulty: "Medium",
    description:
      "Given a grid of 1s and 0s, count the number of islands.",
    starterCode: `function numIslands(grid) {
  // Write your code here
  
}`,
    example: {
      input: "grid = 2D array",
      output: "3",
    },
  },

  {
    id: "12",
    title: "Kth Largest Element",
    difficulty: "Medium",
    description:
      "Find the kth largest element in an array.",
    starterCode: `function findKthLargest(nums, k) {
  // Write your code here
  
}`,
    example: {
      input: "nums = [3,2,1,5,6,4], k = 2",
      output: "5",
    },
  },

  {
    id: "13",
    title: "Course Schedule",
    difficulty: "Medium",
    description:
      "Determine if you can finish all courses given prerequisites.",
    starterCode: `function canFinish(numCourses, prerequisites) {
  // Write your code here
  
}`,
    example: {
      input: "numCourses = 2, prerequisites = [[1,0]]",
      output: "true",
    },
  },

  {
    id: "14",
    title: "Merge Intervals",
    difficulty: "Medium",
    description: "Merge all overlapping intervals.",
    starterCode: `function mergeIntervals(intervals) {
  // Write your code here
  
}`,
    example: {
      input: "[[1,3],[2,6],[8,10]]",
      output: "[[1,6],[8,10]]",
    },
  },

  {
    id: "15",
    title: "LRU Cache",
    difficulty: "Hard",
    description:
      "Design a data structure that follows the LRU cache policy.",
    starterCode: `class LRUCache {
  constructor(capacity) {
    
  }
}`,
    example: {
      input: "operations sequence",
      output: "cache results",
    },
  },

  {
    id: "16",
    title: "Median of Two Sorted Arrays",
    difficulty: "Hard",
    description: "Find the median of two sorted arrays.",
    starterCode: `function findMedianSortedArrays(nums1, nums2) {
  // Write your code here
  
}`,
    example: {
      input: "nums1=[1,3], nums2=[2]",
      output: "2",
    },
  },

  {
    id: "17",
    title: "Trapping Rain Water",
    difficulty: "Hard",
    description:
      "Compute how much water it can trap after raining.",
    starterCode: `function trapRainWater(height) {
  // Write your code here
  
}`,
    example: {
      input: "height = [0,1,0,2,1,0,1,3]",
      output: "6",
    },
  },

  {
    id: "18",
    title: "Word Search",
    difficulty: "Medium",
    description: "Check if a word exists in the board.",
    starterCode: `function exist(board, word) {
  // Write your code here
  
}`,
    example: {
      input: "board = 2D array, word = 'ABCCED'",
      output: "true",
    },
  },

  {
    id: "19",
    title: "Best Time to Buy Stock",
    difficulty: "Easy",
    description:
      "Find the maximum profit you can achieve.",
    starterCode: `function maxProfit(prices) {
  // Write your code here
  
}`,
    example: {
      input: "prices = [7,1,5,3,6,4]",
      output: "5",
    },
  },

  {
    id: "20",
    title: "Palindrome Number",
    difficulty: "Easy",
    description:
      "Determine whether an integer is a palindrome.",
    starterCode: `function isPalindrome(x) {
  // Write your code here
  
}`,
    example: {
      input: "x = 121",
      output: "true",
    },
  },
];

export default problems;
