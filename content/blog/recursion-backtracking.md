---
title: "Recursion & Backtracking"
date: "2026-04-16"
excerpt: "Learn recursive thinking, state space exploration, and backtracking templates for combinations, permutations, and search problems."
tags: ["Recursion", "Backtracking", "DSA"]
keywords: ["recursion patterns", "backtracking template", "subsets", "permutations", "Striver A2Z recursion"]
readTime: "10 min read"
---

-----------------------------------
TOPIC NAME: Recursion & Backtracking
-----------------------------------

## 1. ABOUT THE TOPIC
- Recursion solves a problem by reducing it into smaller versions of itself.
- Backtracking is recursion plus decision-making, where you try a choice, explore it, and undo it if needed.
- In interviews, this topic is common for subset generation, path exploration, permutations, constraint search, and board problems.

## 2. KEY CONCEPTS
- Base Case: Defines when recursion stops.
- Recursive Hypothesis: Trust that smaller subproblems are solved correctly.
- State: The current path, index, or chosen elements.
- Backtrack Step: Undo the latest choice before trying the next option.
- Decision Tree: A useful mental model for recursive branching.

## 3. COMMON PATTERNS
- Pick or Not Pick: Use for subsets and combination-style questions.
- For Loop + Recursive Call: Use when each level chooses one of many available options.
- Backtrack with Visited Array: Use for permutations.
- Constraint Checking: Use in N-Queens, Sudoku, and board search to prune early.

## 4. COMPLEXITY GUIDE
- Recursion and backtracking often have exponential time because they explore many branches.
- Pruning can reduce practical runtime dramatically.
- Space includes recursion depth and any path storage.

## 5. QUESTIONS (WITH LINKS)
### EASY:
- Fibonacci Number  
  Link: https://leetcode.com/problems/fibonacci-number/

### MEDIUM:
- Subsets  
  Link: https://leetcode.com/problems/subsets/

- Permutations  
  Link: https://leetcode.com/problems/permutations/

- Combination Sum  
  Link: https://leetcode.com/problems/combination-sum/

- Letter Combinations of a Phone Number  
  Link: https://leetcode.com/problems/letter-combinations-of-a-phone-number/

### HARD:
- N-Queens  
  Link: https://leetcode.com/problems/n-queens/

- Palindrome Partitioning II  
  Link: https://leetcode.com/problems/palindrome-partitioning-ii/

## 6. INTERVIEW TIPS
- Say the recursive state and base case before writing code.
- Keep function parameters minimal but sufficient.
- In backtracking, always show where you add a choice and where you remove it.
- Prune invalid branches early to improve clarity and performance.

## 7. PRACTICE STRATEGY
- Start with simple recursion like factorial or Fibonacci.
- Then move to subsets and combinations.
- After that, practice permutations and board problems with pruning.

## 8. BLOG SEO META
- Title: Recursion and Backtracking in DSA | Templates, Patterns, and Questions
- Description: Learn recursion and backtracking with subsets, permutations, combination sum, N-Queens, and interview-friendly templates.
- Keywords: recursion DSA, backtracking template, subsets, permutations, combination sum, N queens
