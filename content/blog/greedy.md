---
title: "Greedy"
date: "2026-04-12"
excerpt: "Learn when local optimal choices lead to global optimal answers and how to justify greedy solutions in interviews."
tags: ["Greedy", "Algorithms", "DSA"]
keywords: ["greedy algorithm", "jump game", "interval scheduling", "interview greedy problems", "Striver A2Z greedy"]
readTime: "8 min read"
---

-----------------------------------
TOPIC NAME: Greedy
-----------------------------------

## 1. ABOUT THE TOPIC
- Greedy algorithms make the best local choice at each step with the hope of reaching a global optimum.
- This topic matters because many scheduling, interval, and optimization problems become simple once the greedy insight is found.
- In interviews, the hardest part is usually proving why a local choice is safe.

## 2. KEY CONCEPTS
- Local Optimal Choice: The best immediate move.
- Global Optimal Result: The best final answer overall.
- Sorting for Greedy: Many greedy problems become clear after sorting by end time, start time, or value.
- Feasibility vs Optimality: Some greedy solutions only check reachability, while others maximize or minimize something.

## 3. COMMON PATTERNS
- Interval Scheduling: Sort by end time and pick compatible intervals.
- Reachability Greedy: Track the farthest index or range you can reach.
- Resource Matching: Pair the smallest valid resources to avoid waste.
- Greedy with Sorting: Sort first, then commit to the best safe move repeatedly.

## 4. COMPLEXITY GUIDE
- Greedy solutions are often `O(n)` or `O(n log n)` depending on whether sorting is needed.
- Space can often stay `O(1)` or `O(n)` depending on output requirements.
- Correctness explanation is as important as asymptotic complexity here.

## 5. QUESTIONS (WITH LINKS)
### EASY:
- Assign Cookies  
  Link: https://leetcode.com/problems/assign-cookies/

### MEDIUM:
- Jump Game  
  Link: https://leetcode.com/problems/jump-game/

- Jump Game II  
  Link: https://leetcode.com/problems/jump-game-ii/

- Non-overlapping Intervals  
  Link: https://leetcode.com/problems/non-overlapping-intervals/

### HARD:
- Candy  
  Link: https://leetcode.com/problems/candy/

## 6. INTERVIEW TIPS
- Explain why taking the current best choice does not block a better future answer.
- Sorting criteria matters a lot, so justify it clearly.
- If greedy feels shaky, compare it with DP mentally to verify the structure.

## 7. PRACTICE STRATEGY
- Start with simple pairing and reachability problems.
- Then solve interval scheduling questions.
- Move to harder greedy proofs like candy distribution and chain optimizations.

## 8. BLOG SEO META
- Title: Greedy Algorithms in DSA | Patterns, Proof Ideas, and Questions
- Description: Learn greedy algorithms for interviews with jump game, interval scheduling, and local-vs-global optimization patterns.
- Keywords: greedy DSA, jump game, interval scheduling, candy problem, greedy interview questions
