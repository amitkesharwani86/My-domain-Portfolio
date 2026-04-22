---
title: "Dynamic Programming"
date: "2026-04-10"
excerpt: "Learn how to convert recursive thinking into optimized dynamic programming with state design, transitions, and interview patterns."
tags: ["Dynamic Programming", "DP", "DSA"]
keywords: ["dynamic programming", "memoization", "tabulation", "LIS", "Striver A2Z DP"]
readTime: "12 min read"
---

-----------------------------------
TOPIC NAME: Dynamic Programming
-----------------------------------

## 1. ABOUT THE TOPIC
- Dynamic Programming solves problems with overlapping subproblems and optimal substructure by storing previously computed answers.
- This topic is important because it appears in many medium and hard interview problems where brute force recursion is too slow.
- In interviews, DP tests your ability to define state, derive transitions, and optimize memory.

## 2. KEY CONCEPTS
- Memoization: Top-down recursion with caching.
- Tabulation: Bottom-up iterative filling of a DP table.
- State Definition: The meaning of `dp[i]` or `dp[i][j]` must be crystal clear.
- Transition: The formula that builds a state from smaller states.
- Base Case: The first known answers that anchor the recurrence.

## 3. COMMON PATTERNS
- 1D DP: Use for climbing stairs, house robber, and linear choices.
- 2D DP: Use for edit distance, grid paths, and string matching.
- Pick or Skip: Common in subsequence and robbery-style problems.
- LIS Style DP: Used when order matters and you want best increasing chain.
- DP on Strings: Use when comparing prefixes or substrings.

## 4. COMPLEXITY GUIDE
- DP usually reduces exponential recursion to polynomial time.
- Space can often be optimized from `O(n)` or `O(n^2)` to smaller rolling states.
- Memoization is easier to derive, while tabulation often gives tighter control.

## 5. QUESTIONS (WITH LINKS)
### EASY:
- Climbing Stairs  
  Link: https://leetcode.com/problems/climbing-stairs/

### MEDIUM:
- House Robber  
  Link: https://leetcode.com/problems/house-robber/

- Unique Paths  
  Link: https://leetcode.com/problems/unique-paths/

- Coin Change  
  Link: https://leetcode.com/problems/coin-change/

- Longest Increasing Subsequence  
  Link: https://leetcode.com/problems/longest-increasing-subsequence/

### HARD:
- Edit Distance  
  Link: https://leetcode.com/problems/edit-distance/

- Burst Balloons  
  Link: https://leetcode.com/problems/burst-balloons/

## 6. INTERVIEW TIPS
- Say the state out loud before writing code.
- If recursion is easy to think about, derive memoization first, then convert to tabulation.
- Base cases and indexing are the two biggest sources of bugs.
- Check whether you need exact value, count of ways, minimum cost, or maximum profit.

## 7. PRACTICE STRATEGY
- Start with one-dimensional DP.
- Then move to grids and subsequences.
- Finish with string DP and interval DP once state design becomes comfortable.

## 8. BLOG SEO META
- Title: Dynamic Programming in DSA | State Design, Transitions, and Interview Questions
- Description: Learn dynamic programming with memoization, tabulation, LIS, edit distance, coin change, and interview-friendly problem patterns.
- Keywords: dynamic programming DSA, memoization, tabulation, house robber, edit distance, LIS
