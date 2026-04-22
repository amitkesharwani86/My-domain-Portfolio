---
title: "Heap"
date: "2026-04-13"
excerpt: "Understand heaps, priority queues, and top-k problem solving for interview questions that need efficient repeated minimum or maximum access."
tags: ["Heap", "Priority Queue", "DSA"]
keywords: ["heap data structure", "priority queue", "top k frequent elements", "kth largest element", "Striver A2Z heap"]
readTime: "8 min read"
---

-----------------------------------
TOPIC NAME: Heap
-----------------------------------

## 1. ABOUT THE TOPIC
- A heap is a complete binary tree usually implemented with an array, designed for fast access to the minimum or maximum element.
- This topic is important because it powers priority queues and solves top-k and streaming problems efficiently.
- In interviews, heaps are used when repeated extreme-value access is needed without fully sorting the data.

## 2. KEY CONCEPTS
- Min Heap vs Max Heap: Decide whether you need smallest-first or largest-first behavior.
- Top K Problems: Keep only the best `k` elements while scanning.
- Heapify: Build a heap efficiently from existing data.
- Streaming Data: Heaps help maintain dynamic order as new values arrive.

## 3. COMMON PATTERNS
- Fixed-Size Heap: Use when you only care about top `k`.
- Two Heaps: Use for median-of-stream style problems.
- Priority Queue on Pairs: Use when each item has a score or priority.
- Heap + Frequency Map: Common in top-k frequent problems.

## 4. COMPLEXITY GUIDE
- Push and pop are usually `O(log n)`.
- Peek is `O(1)`.
- Building a heap from an array can be `O(n)`.
- A fixed-size heap often reduces full sorting from `O(n log n)` to `O(n log k)`.

## 5. QUESTIONS (WITH LINKS)
### EASY:
- Last Stone Weight  
  Link: https://leetcode.com/problems/last-stone-weight/

### MEDIUM:
- Kth Largest Element in an Array  
  Link: https://leetcode.com/problems/kth-largest-element-in-an-array/

- Top K Frequent Elements  
  Link: https://leetcode.com/problems/top-k-frequent-elements/

- Find K Closest Elements  
  Link: https://leetcode.com/problems/find-k-closest-elements/

### HARD:
- Find Median from Data Stream  
  Link: https://leetcode.com/problems/find-median-from-data-stream/

## 6. INTERVIEW TIPS
- Ask if you need sorted output or only the top `k` set.
- Choose min heap for keeping best `k` largest values and max heap for repeated largest extraction.
- Mention quickselect if the question only asks for kth element once.

## 7. PRACTICE STRATEGY
- Start with heap basics and one-element extraction problems.
- Then solve top-k frequent and kth largest.
- Finish with two-heap streaming and harder priority scheduling problems.

## 8. BLOG SEO META
- Title: Heap in DSA | Priority Queue, Top K, and Streaming Problems
- Description: Learn heap and priority queue patterns for top-k, kth largest, and streaming interview questions.
- Keywords: heap DSA, priority queue, top k frequent elements, kth largest element, two heaps
