---
title: "Segment Tree"
date: "2026-04-08"
excerpt: "Understand range query data structures, segment tree intuition, and when to use prefix sums, Fenwick trees, or segment trees."
tags: ["Segment Tree", "Range Queries", "DSA"]
keywords: ["segment tree", "range sum query", "Fenwick tree", "range queries", "Striver A2Z segment tree"]
readTime: "9 min read"
---

-----------------------------------
TOPIC NAME: Segment Tree
-----------------------------------

## 1. ABOUT THE TOPIC
- A segment tree is a tree-based structure used to answer range queries and updates efficiently.
- This topic matters because plain arrays are weak when both frequent updates and fast range queries are required.
- In interviews, range query problems test whether you know when prefix sums are enough and when a stronger structure is needed.

## 2. KEY CONCEPTS
- Range Query: Ask for sum, minimum, maximum, or count over a subarray.
- Point Update: Change one element and refresh affected segments.
- Segment Tree Nodes: Each node stores information for a range.
- Prefix Sum vs Segment Tree: Prefix sums are great for static arrays, segment trees handle updates better.
- Fenwick Tree: A lighter alternative for some prefix-based queries.

## 3. COMMON PATTERNS
- Static Range Sum: Use prefix sums when there are no updates.
- Dynamic Range Sum: Use segment tree or Fenwick tree when updates matter.
- Divide and Combine: Segment trees split a range and merge child answers.
- Offline Counting: Some advanced problems mix sorting and tree-based counting.

## 4. COMPLEXITY GUIDE
- Building a segment tree is typically `O(n)`.
- Query and update are usually `O(log n)`.
- Memory is often around `4n` in array-based implementations.
- Prefix sums give `O(1)` query but `O(n)` update, so choose based on constraints.

## 5. QUESTIONS (WITH LINKS)
### EASY:
- Range Sum Query - Immutable  
  Link: https://leetcode.com/problems/range-sum-query-immutable/

### MEDIUM:
- Range Sum Query - Mutable  
  Link: https://leetcode.com/problems/range-sum-query-mutable/

- Range Sum Query 2D - Immutable  
  Link: https://leetcode.com/problems/range-sum-query-2d-immutable/

### HARD:
- Count of Smaller Numbers After Self  
  Link: https://leetcode.com/problems/count-of-smaller-numbers-after-self/

## 6. INTERVIEW TIPS
- First ask whether the array changes after queries begin.
- If there are no updates, prefix sums may be simpler and faster to explain.
- Be clear about node range, merge operation, and recursion boundaries.

## 7. PRACTICE STRATEGY
- Start with immutable range sum to understand query modeling.
- Then solve mutable range sum with Fenwick tree or segment tree.
- Finally move to advanced counting or inversion-style problems.

## 8. BLOG SEO META
- Title: Segment Tree in DSA | Range Queries, Updates, and Interview Use Cases
- Description: Learn segment tree concepts for range sum queries, updates, Fenwick tree comparisons, and advanced counting problems.
- Keywords: segment tree DSA, range sum query, Fenwick tree, count of smaller numbers after self
