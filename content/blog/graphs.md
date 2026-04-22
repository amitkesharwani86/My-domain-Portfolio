---
title: "Graphs"
date: "2026-04-11"
excerpt: "Master graph traversal, connectivity, cycle detection, and shortest-path thinking for one of the most interview-heavy DSA topics."
tags: ["Graphs", "BFS", "DFS"]
keywords: ["graph algorithms", "BFS", "DFS", "topological sort", "Striver A2Z graphs"]
readTime: "11 min read"
---

-----------------------------------
TOPIC NAME: Graphs
-----------------------------------

## 1. ABOUT THE TOPIC
- Graphs model relationships between entities using nodes and edges.
- This topic is important because many real systems like networks, dependencies, maps, and social graphs are naturally represented this way.
- In interviews, graphs test traversal, cycle detection, connectivity, shortest path intuition, and representation choices.

## 2. KEY CONCEPTS
- Adjacency List: The most common graph representation for sparse graphs.
- BFS: Good for shortest path in unweighted graphs and level-based expansion.
- DFS: Good for exploring components, cycles, and recursive structure.
- Directed vs Undirected Graph: Changes cycle logic and traversal interpretation.
- Topological Sort: Applies to DAG dependency problems.
- Weighted Graphs: Need algorithms like Dijkstra instead of plain BFS.

## 3. COMMON PATTERNS
- BFS Component Traversal: Use for islands, shortest steps, and spreading processes.
- DFS Marking: Use for visited tracking and component counting.
- Topological Sort: Use when prerequisites or dependency ordering matter.
- Dijkstra with Heap: Use for minimum distance in non-negative weighted graphs.

## 4. COMPLEXITY GUIDE
- BFS and DFS are usually `O(V + E)`.
- Space includes visited structure plus queue or recursion stack.
- Shortest path with Dijkstra is typically `O((V + E) log V)` using a heap.

## 5. QUESTIONS (WITH LINKS)
### EASY:
- Find if Path Exists in Graph  
  Link: https://leetcode.com/problems/find-if-path-exists-in-graph/

### MEDIUM:
- Number of Islands  
  Link: https://leetcode.com/problems/number-of-islands/

- Course Schedule  
  Link: https://leetcode.com/problems/course-schedule/

- Clone Graph  
  Link: https://leetcode.com/problems/clone-graph/

- Rotting Oranges  
  Link: https://leetcode.com/problems/rotting-oranges/

### HARD:
- Network Delay Time  
  Link: https://leetcode.com/problems/network-delay-time/

- Alien Dictionary  
  Link: https://leetcode.com/problems/alien-dictionary/

## 6. INTERVIEW TIPS
- First identify whether the problem is graph-based even if the input is a matrix or word list.
- State the representation you will use before coding.
- In cycle problems, clarify whether the graph is directed or undirected.
- Resetting visited incorrectly is a very common bug.

## 7. PRACTICE STRATEGY
- Start with graph representation, BFS, DFS, and component counting.
- Then learn cycle detection and topological sort.
- Finish with shortest path and weighted graph questions.

## 8. BLOG SEO META
- Title: Graphs in DSA | BFS, DFS, Topological Sort, and Shortest Paths
- Description: Learn graph algorithms for interviews with number of islands, course schedule, BFS, DFS, Dijkstra, and dependency ordering.
- Keywords: graphs DSA, BFS DFS graphs, course schedule, number of islands, network delay time
