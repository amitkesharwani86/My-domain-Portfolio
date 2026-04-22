---
title: "Linked List"
date: "2026-04-18"
excerpt: "Learn how to reason about pointers, dummy nodes, and fast-slow techniques to solve linked list problems cleanly."
tags: ["Linked List", "Pointers", "DSA"]
keywords: ["linked list interview questions", "fast slow pointers", "dummy node", "reverse linked list", "Striver A2Z linked list"]
readTime: "9 min read"
---

-----------------------------------
TOPIC NAME: Linked List
-----------------------------------

## 1. ABOUT THE TOPIC
- A linked list stores nodes where each node points to the next one instead of using contiguous memory.
- This topic matters because it teaches pointer manipulation, local state control, and structural thinking.
- In interviews, linked lists are used to test precision, especially around null checks, node rewiring, and cycle logic.

## 2. KEY CONCEPTS
- Node Rewiring: Carefully update next pointers without losing access to the remaining list.
- Dummy Node: Simplifies insertion, deletion, and merge problems near the head.
- Fast and Slow Pointers: Useful for middle node, cycle detection, and split operations.
- Reversal: A core operation that appears directly or as part of bigger problems.

## 3. COMMON PATTERNS
- Iterative Reversal: Use when asked to reverse a list or part of it.
- Fast-Slow Pointer: Use for cycle detection and middle-finding.
- Dummy Node Merge: Use when combining or editing lists with head-edge cases.
- In-place Split and Reconnect: Use in reorder or k-group problems.

## 4. COMPLEXITY GUIDE
- Most linked list traversals are `O(n)` time.
- Extra space can often stay `O(1)` unless recursion is used.
- Pointer mistakes are usually correctness problems, not complexity problems, so clarity matters a lot.

## 5. QUESTIONS (WITH LINKS)
### EASY:
- Reverse Linked List  
  Link: https://leetcode.com/problems/reverse-linked-list/

- Linked List Cycle  
  Link: https://leetcode.com/problems/linked-list-cycle/

- Merge Two Sorted Lists  
  Link: https://leetcode.com/problems/merge-two-sorted-lists/

### MEDIUM:
- Middle of the Linked List  
  Link: https://leetcode.com/problems/middle-of-the-linked-list/

- Remove Nth Node From End of List  
  Link: https://leetcode.com/problems/remove-nth-node-from-end-of-list/

- Reorder List  
  Link: https://leetcode.com/problems/reorder-list/

### HARD:
- Reverse Nodes in k-Group  
  Link: https://leetcode.com/problems/reverse-nodes-in-k-group/

## 6. INTERVIEW TIPS
- Draw the list before changing pointers.
- Save `next` before overwriting it.
- Use dummy nodes when the head may change.
- Test empty list, single node, and two-node cases early.

## 7. PRACTICE STRATEGY
- Start with traversal and reversal.
- Add fast-slow pointer problems.
- Then combine reverse, split, and merge in medium and hard questions.

## 8. BLOG SEO META
- Title: Linked List in DSA | Pointer Patterns and Interview Questions
- Description: Learn linked list problem solving with reversal, dummy nodes, fast-slow pointers, and curated LeetCode practice.
- Keywords: linked list DSA, reverse linked list, linked list cycle, dummy node, fast slow pointer
