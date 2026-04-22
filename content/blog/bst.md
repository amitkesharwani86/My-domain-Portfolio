---
title: "Binary Search Tree"
date: "2026-04-14"
excerpt: "Learn BST ordering, inorder properties, validation logic, and the interview patterns that build on sorted tree structure."
tags: ["BST", "Trees", "DSA"]
keywords: ["binary search tree", "validate BST", "kth smallest BST", "BST interview questions", "Striver A2Z BST"]
readTime: "8 min read"
---

-----------------------------------
TOPIC NAME: BST
-----------------------------------

## 1. ABOUT THE TOPIC
- A Binary Search Tree is a binary tree where left subtree values are smaller and right subtree values are larger.
- This topic matters because BSTs combine tree structure with sorted ordering.
- In interviews, BST problems check whether you can use ordering smartly instead of treating the tree like a generic binary tree.

## 2. KEY CONCEPTS
- BST Property: Left is smaller, right is larger for every node.
- Inorder Traversal: Produces values in sorted order.
- Range Validation: Helpful for checking whether a tree is a valid BST.
- Successor and Predecessor: Important for search, delete, and order-based problems.

## 3. COMMON PATTERNS
- Inorder Traversal: Use when sorted order matters.
- Range-Based DFS: Use to validate BST constraints.
- Count During Traversal: Use for kth smallest and ranking problems.
- Directed Search: Use BST property to move only one side when possible.

## 4. COMPLEXITY GUIDE
- Search, insert, and delete are `O(h)` where `h` is tree height.
- Balanced BSTs give `O(log n)`, skewed BSTs can degrade to `O(n)`.
- Recursive space is `O(h)`.

## 5. QUESTIONS (WITH LINKS)
### EASY:
- Search in a Binary Search Tree  
  Link: https://leetcode.com/problems/search-in-a-binary-search-tree/

### MEDIUM:
- Validate Binary Search Tree  
  Link: https://leetcode.com/problems/validate-binary-search-tree/

- Kth Smallest Element in a BST  
  Link: https://leetcode.com/problems/kth-smallest-element-in-a-bst/

- Insert into a Binary Search Tree  
  Link: https://leetcode.com/problems/insert-into-a-binary-search-tree/

### HARD:
- Recover Binary Search Tree  
  Link: https://leetcode.com/problems/recover-binary-search-tree/

## 6. INTERVIEW TIPS
- Do not validate a BST by only comparing with immediate children.
- Use long-range constraints or inorder traversal.
- Mention skewed tree complexity if the interviewer asks about performance.

## 7. PRACTICE STRATEGY
- Start with search and inorder traversal.
- Then solve validation and kth smallest.
- Finally move to insertion, deletion, and recovery-style problems.

## 8. BLOG SEO META
- Title: BST in DSA | Ordering, Validation, and Interview Patterns
- Description: Learn binary search tree concepts with inorder traversal, BST validation, kth smallest logic, and directed search patterns.
- Keywords: BST DSA, validate BST, kth smallest BST, binary search tree interview questions
