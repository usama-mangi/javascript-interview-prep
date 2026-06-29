# Interview Prep — Topic Content TODO

**Total topics:** 308  
**Hand-crafted (✅):** 69  
**Auto-generated (⏳):** 239 — need replacement with high-quality content

> **How to use:** Pick a topic from the list below, craft the content following the [Section Instructions](#section-instructions), and insert it into `js/data.js` at the location specified in [Insertion Guide](#insertion-guide).

---

## Section Instructions

Each topic must be added using the `topic()` helper with exactly these 7 fields. Below are detailed requirements for each field.

---

### 0. `tldr` — TL;DR (string)
- 2–3 sentences, dense with facts
- Perfect for quick revision before an interview
- No fluff, no padding — maximum signal

### 1. `nonTechnical` — Non-Technical Definition (string)
- Analogy a non-programmer can understand
- 2–4 sentences
- NO tech jargon. Relate it to real life (kitchen, office, library, restaurant, etc.)

### 2. `technical` — Technical Deep Dive (HTML string)
- 5–8 paragraphs mixing `<p>` and `<ul>`/`<li>` tags
- Cover:
  - What it is (formal definition)
  - How it works internally (step by step)
  - Key sub-concepts / types / variants
  - Edge cases and gotchas
  - How it interacts with other parts of the system
- End with an **Interview Answer** callout — a single paragraph the candidate can recite verbatim in an interview. This goes in the `interviewAnswer` field below, NOT in `technical`.

### 3. `interviewAnswer` — Interview Answer (string)
- Single paragraph, starts with `"`
- Self-contained, professional tone, ~3–6 sentences
- Should sound impressive when spoken aloud in an interview
- Covers: what it is, how it works, why it matters, when to use it

### 4. `interviewQA` — 10 Interview Questions (array of `{q, a}`)

| Rule | Detail |
|------|--------|
| **Quantity** | Exactly 10 |
| **Question quality** | NOT generic ("What is X?"). Ask about edge cases, comparisons, "what is logged", "how would you fix", "why does this happen". |
| **Answer quality** | 2–4 sentences. Precise, technical, shows depth. Should satisfy an experienced interviewer. |
| **Hardest questions** | Include 2–3 that separate juniors from seniors (e.g., performance implications, memory leaks, internal mechanics). |

### 5. `graph` — Visual Graph (string)
- Set to `"default"` unless the topic has a dedicated SVG in `generateGraphSVG()`
- Currently supported custom graphs: `"execution-context"`, `"call-stack"`, `"memory-heap"`, `"event-loop"`, `"micro-macro-task"`, `"hoisting"`

### 6. `codeSnippets` — Code Examples (array of `{title, code}`)

| Rule | Detail |
|------|--------|
| **Quantity** | 3–4 snippets |
| **First snippet** | Basic usage / fundamental example |
| **Middle snippets** | Real-world patterns, edge cases, advanced usage |
| **Last snippet** | Production-grade pattern or a "trap" to watch out for |
| **Code style** | Use `//` comments in the code for explanation. Each snippet should be standalone. |
| **⚠️ IMPORTANT** | If your example code uses **template literals** with `${...}` or backticks inside a code string, you MUST either: (a) wrap the outer string in **single quotes** with explicit `\n` for newlines, or (b) **escape** inner backticks as `\`` and `$` as `\$`. Otherwise JavaScript will interpret the inner `${...}` as template interpolation of the outer string. |
| **Safe pattern** | If the example has no backticks or `${}`, use backtick template literal for the outer string. If it does, use single quotes: `code: 'line1\nline2\nfetch("/api/" + id)\n'` |

### 7. `mcqs` — 10 MCQ Assessment Questions (array of `{q, opts, ans}`)

| Rule | Detail |
|------|--------|
| **Quantity** | Exactly 10 |
| **Question style** | Application-first. NOT "What is X". Instead: "What is logged?", "What happens when?", "Which pattern solves this problem?", "Find the bug", "Order the steps". |
| **Options** | Exactly 4 strings. Include plausible distractors (wrong answers that sound reasonable to someone who only half-understands). |
| **Answer (`ans`)** | 0-indexed index of the correct option (0, 1, 2, or 3) |
| **Difficulty spread** | 3 easy, 4 medium, 3 hard |

---

## Data Structure (for reference)

```js
TOPIC_DATA["Topic Name"] = topic({
  tldr: "string",
  nonTechnical: "string",
  technical: `<p>HTML string with <code>tags</code></p>`,
  interviewAnswer: '"string starting with quote"',
  interviewQA: [
    { q: "Question?", a: "Answer." },
    // ... 10 items
  ],
  graph: "default",
  codeSnippets: [
    { title: "Title", code: `code` },
    // ... 3-4 items
  ],
  mcqs: [
    { q: "Question?", opts: ["A", "B", "C", "D"], ans: 0 },
    // ... 10 items
  ]
});
```

The `topic()` helper is defined at the top of `data.js` — it just fills in defaults. Pass all fields directly.

---

## Insertion Guide

**File:** `js/data.js`  
**Line 2062** — right before this line:

```js
// Generate remaining JavaScript topics
const JAVASCRIPT_TOPICS = DOMAINS[0].topics;
```

Insert the new `TOPIC_DATA["Topic Name"] = topic({...});` entry on the line **before** this comment block.

After inserting, validate with:

```bash
node -c js/data.js
```

If there are syntax errors, fix them and re-validate. Then refresh the browser to see the topic live.

---

## Verification

After adding a topic, check:
1. Open `http://localhost:8080/#Topic%20Name` in the browser
2. All 6 sections render correctly (use the section nav tabs)
3. TLDR shows, non-technical shows, technical shows with interview answer box
4. 10 interview Q&A items are present (click to expand)
5. Graph renders
6. Code tabs work and copy button works
7. All 10 MCQs can be submitted and scored
8. Run `node -c js/data.js` — no syntax errors

---

## Topic Status Legend

| Status | Meaning |
|--------|---------|
| ✅ | Hand-crafted content complete |
| ⏳ | Currently auto-generated — needs replacement |
| 📝 | In progress |

---

## 🟩 JavaScript (60 topics) — 9 ✅ 51 ⏳

| # | Topic | Status |
|---|-------|--------|
| 1 | Execution Context | ✅ |
| 2 | Call Stack | ✅ |
| 3 | Memory Heap | ✅ |
| 4 | Event Loop | ✅ |
| 5 | Micro Task Queue | ✅ |
| 6 | Macro Task Queue | ✅ |
| 7 | Hoisting | ✅ |
| 8 | Temporal Dead Zone | ✅ |
| 9 | Scope | ✅ |
| 10 | Lexical Scope | ✅ |
| 11 | Closures | ✅ |
| 12 | Prototype | ✅ |
| 13 | Prototype Chain | ✅ |
| 14 | this Keyword | ✅ |
| 15 | bind() | ✅ |
| 16 | call() | ✅ |
| 17 | apply() | ✅ |
| 18 | Currying | ✅ |
| 19 | Debouncing | ✅ |
| 20 | Throttling | ✅ |
| 21 | Event Delegation | ✅ |
| 22 | Promise | ✅ |
| 23 | Promise Chaining | ✅ |
| 24 | Promise.all | ✅ |
| 25 | Promise.allSettled | ✅ |
| 26 | Promise.race | ✅ |
| 27 | Promise.any | ✅ |
| 28 | Async Await | ✅ |
| 29 | Async vs Promise | ✅ |
| 30 | Fetch API | ✅ |
| 31 | AbortController | ✅ |
| 32 | Error Handling | ✅ |
| 33 | try catch finally | ✅ |
| 34 | Local Storage | ✅ |
| 35 | Session Storage | ✅ |
| 36 | Cookies | ✅ |
| 37 | JSON | ✅ |
| 38 | Shallow Copy | ✅ |
| 39 | Deep Copy | ✅ |
| 40 | Spread Operator | ✅ |
| 41 | Rest Operator | ✅ |
| 42 | Destructuring | ✅ |
| 43 | Modules | ✅ |
| 44 | ES6 Features | ✅ |
| 45 | var vs let vs const | ✅ |
| 46 | Arrow Functions | ✅ |
| 47 | Higher Order Functions | ✅ |
| 48 | map() | ✅ |
| 49 | filter() | ✅ |
| 50 | reduce() | ✅ |
| 51 | forEach() | ✅ |
| 52 | find() | ✅ |
| 53 | some() | ✅ |
| 54 | every() | ✅ |
| 55 | Generator Functions | ✅ |
| 56 | Iterators | ✅ |
| 57 | WeakMap | ✅ |
| 58 | WeakSet | ✅ |
| 59 | Symbol | ✅ |
| 60 | Garbage Collection | ✅ |

---

## 🔵 React (39 topics) — 0 ✅ 39 ⏳

| # | Topic | Status |
|---|-------|--------|
| 1 | SPA Architecture | ⏳ |
| 2 | Virtual DOM | ⏳ |
| 3 | React Fiber | ⏳ |
| 4 | Reconciliation | ⏳ |
| 5 | JSX | ⏳ |
| 6 | Functional Components | ⏳ |
| 7 | Component Lifecycle | ⏳ |
| 8 | Props | ⏳ |
| 9 | State | ⏳ |
| 10 | Controlled Components | ⏳ |
| 11 | Uncontrolled Components | ⏳ |
| 12 | Lifting State Up | ⏳ |
| 13 | Prop Drilling | ⏳ |
| 14 | Context API | ⏳ |
| 15 | Redux | ⏳ |
| 16 | Redux Toolkit | ⏳ |
| 17 | React Query | ⏳ |
| 18 | Custom Hooks | ⏳ |
| 19 | useState | ⏳ |
| 20 | useEffect | ⏳ |
| 21 | useLayoutEffect | ⏳ |
| 22 | useMemo | ⏳ |
| 23 | useCallback | ⏳ |
| 24 | useRef | ⏳ |
| 25 | useReducer | ⏳ |
| 26 | React.memo | ⏳ |
| 27 | Lazy Loading | ⏳ |
| 28 | Code Splitting | ⏳ |
| 29 | Suspense | ⏳ |
| 30 | Error Boundaries | ⏳ |
| 31 | Portal | ⏳ |
| 32 | Forward Ref | ⏳ |
| 33 | React Rendering Cycle | ⏳ |
| 34 | Hydration | ⏳ |
| 35 | React Performance Optimization | ⏳ |
| 36 | Form Handling | ⏳ |
| 37 | React Router | ⏳ |
| 38 | Protected Routes | ⏳ |
| 39 | State Management Patterns | ⏳ |

---

## 🟠 Next.js (18 topics) — 0 ✅ 18 ⏳

| # | Topic | Status |
|---|-------|--------|
| 1 | App Router | ⏳ |
| 2 | Pages Router | ⏳ |
| 3 | SSR | ⏳ |
| 4 | CSR | ⏳ |
| 5 | SSG | ⏳ |
| 6 | ISR | ⏳ |
| 7 | Metadata API | ⏳ |
| 8 | Route Handlers | ⏳ |
| 9 | Server Components | ⏳ |
| 10 | Client Components | ⏳ |
| 11 | Dynamic Routes | ⏳ |
| 12 | Middleware | ⏳ |
| 13 | Server Actions | ⏳ |
| 14 | Image Optimization | ⏳ |
| 15 | Caching | ⏳ |
| 16 | Streaming | ⏳ |
| 17 | Authentication in Next.js | ⏳ |
| 18 | Deployment on Vercel | ⏳ |

---

## 🟢 Node.js (17 topics) — 0 ✅ 17 ⏳

| # | Topic | Status |
|---|-------|--------|
| 1 | Node Runtime | ⏳ |
| 2 | Event Driven Architecture | ⏳ |
| 3 | Event Loop | ⏳ |
| 4 | Streams | ⏳ |
| 5 | Buffers | ⏳ |
| 6 | File System Module | ⏳ |
| 7 | Path Module | ⏳ |
| 8 | OS Module | ⏳ |
| 9 | Cluster Module | ⏳ |
| 10 | Child Processes | ⏳ |
| 11 | Worker Threads | ⏳ |
| 12 | Process Object | ⏳ |
| 13 | Environment Variables | ⏳ |
| 14 | CommonJS | ⏳ |
| 15 | ES Modules | ⏳ |
| 16 | npm | ⏳ |
| 17 | Package Management | ⏳ |

---

## 🟡 Express.js (15 topics) — 0 ✅ 15 ⏳

| # | Topic | Status |
|---|-------|--------|
| 1 | Express Architecture | ⏳ |
| 2 | Routing | ⏳ |
| 3 | Middleware | ⏳ |
| 4 | Custom Middleware | ⏳ |
| 5 | Error Handling Middleware | ⏳ |
| 6 | Authentication Middleware | ⏳ |
| 7 | REST API Development | ⏳ |
| 8 | Request Lifecycle | ⏳ |
| 9 | Validation | ⏳ |
| 10 | Rate Limiting | ⏳ |
| 11 | Helmet | ⏳ |
| 12 | CORS | ⏳ |
| 13 | Cookie Parser | ⏳ |
| 14 | Morgan | ⏳ |
| 15 | API Versioning | ⏳ |

---

## 🟤 MongoDB (25 topics) — 0 ✅ 25 ⏳

| # | Topic | Status |
|---|-------|--------|
| 1 | Documents | ⏳ |
| 2 | Collections | ⏳ |
| 3 | BSON | ⏳ |
| 4 | CRUD Operations | ⏳ |
| 5 | find | ⏳ |
| 6 | findOne | ⏳ |
| 7 | insertOne | ⏳ |
| 8 | updateOne | ⏳ |
| 9 | deleteOne | ⏳ |
| 10 | Aggregation Pipeline | ⏳ |
| 11 | Match | ⏳ |
| 12 | Group | ⏳ |
| 13 | Project | ⏳ |
| 14 | Lookup | ⏳ |
| 15 | Sort | ⏳ |
| 16 | Skip | ⏳ |
| 17 | Limit | ⏳ |
| 18 | Indexing | ⏳ |
| 19 | Compound Index | ⏳ |
| 20 | Text Index | ⏳ |
| 21 | Atlas | ⏳ |
| 22 | Transactions | ⏳ |
| 23 | Schema Design | ⏳ |
| 24 | Embedding vs Referencing | ⏳ |
| 25 | Mongoose | ⏳ |

---

## 🔴 SQL & PostgreSQL (21 topics) — 0 ✅ 21 ⏳

| # | Topic | Status |
|---|-------|--------|
| 1 | SELECT | ⏳ |
| 2 | WHERE | ⏳ |
| 3 | ORDER BY | ⏳ |
| 4 | GROUP BY | ⏳ |
| 5 | HAVING | ⏳ |
| 6 | LIMIT | ⏳ |
| 7 | CASE | ⏳ |
| 8 | INNER JOIN | ⏳ |
| 9 | LEFT JOIN | ⏳ |
| 10 | RIGHT JOIN | ⏳ |
| 11 | FULL JOIN | ⏳ |
| 12 | SELF JOIN | ⏳ |
| 13 | UNION | ⏳ |
| 14 | Subqueries | ⏳ |
| 15 | CTE | ⏳ |
| 16 | Window Functions | ⏳ |
| 17 | Indexing | ⏳ |
| 18 | ACID Properties | ⏳ |
| 19 | Transactions | ⏳ |
| 20 | Normalization | ⏳ |
| 21 | Database Design | ⏳ |

---

## 🟣 Authentication & Security (18 topics) — 0 ✅ 18 ⏳

| # | Topic | Status |
|---|-------|--------|
| 1 | Authentication | ⏳ |
| 2 | Authorization | ⏳ |
| 3 | JWT | ⏳ |
| 4 | OAuth 2.0 | ⏳ |
| 5 | Refresh Tokens | ⏳ |
| 6 | Access Tokens | ⏳ |
| 7 | Session Authentication | ⏳ |
| 8 | RBAC | ⏳ |
| 9 | Multi Tenant Security | ⏳ |
| 10 | Password Hashing | ⏳ |
| 11 | bcrypt | ⏳ |
| 12 | CSRF | ⏳ |
| 13 | XSS | ⏳ |
| 14 | SQL Injection | ⏳ |
| 15 | NoSQL Injection | ⏳ |
| 16 | HTTPS | ⏳ |
| 17 | CORS | ⏳ |
| 18 | OWASP Top 10 | ⏳ |

---

## ⚫ Git & GitHub (14 topics) — 0 ✅ 14 ⏳

| # | Topic | Status |
|---|-------|--------|
| 1 | git init | ⏳ |
| 2 | git add | ⏳ |
| 3 | git commit | ⏳ |
| 4 | git push | ⏳ |
| 5 | git pull | ⏳ |
| 6 | git fetch | ⏳ |
| 7 | git merge | ⏳ |
| 8 | git rebase | ⏳ |
| 9 | git stash | ⏳ |
| 10 | git cherry-pick | ⏳ |
| 11 | Merge Conflicts | ⏳ |
| 12 | Branching Strategy | ⏳ |
| 13 | Pull Requests | ⏳ |
| 14 | Code Reviews | ⏳ |

---

## ⚪ DevOps & CI/CD (21 topics) — 0 ✅ 21 ⏳

| # | Topic | Status |
|---|-------|--------|
| 1 | CI/CD | ⏳ |
| 2 | GitHub Actions | ⏳ |
| 3 | Build Pipeline | ⏳ |
| 4 | Deployment Pipeline | ⏳ |
| 5 | Environment Variables | ⏳ |
| 6 | Docker | ⏳ |
| 7 | Dockerfile | ⏳ |
| 8 | Docker Compose | ⏳ |
| 9 | Docker Volumes | ⏳ |
| 10 | Docker Networks | ⏳ |
| 11 | Containerization | ⏳ |
| 12 | Kubernetes | ⏳ |
| 13 | Pods | ⏳ |
| 14 | Deployments | ⏳ |
| 15 | Services | ⏳ |
| 16 | ConfigMaps | ⏳ |
| 17 | Secrets | ⏳ |
| 18 | Ingress | ⏳ |
| 19 | Horizontal Scaling | ⏳ |
| 20 | Load Balancer | ⏳ |
| 21 | Nginx | ⏳ |

---

## 🔵 Redis (7 topics) — 0 ✅ 7 ⏳

| # | Topic | Status |
|---|-------|--------|
| 1 | Redis Basics | ⏳ |
| 2 | Caching | ⏳ |
| 3 | TTL | ⏳ |
| 4 | Pub/Sub | ⏳ |
| 5 | Session Storage | ⏳ |
| 6 | Distributed Cache | ⏳ |
| 7 | Rate Limiting | ⏳ |

---

## 🟢 System Design (12 topics) — 0 ✅ 12 ⏳

| # | Topic | Status |
|---|-------|--------|
| 1 | Scalability | ⏳ |
| 2 | Load Balancer | ⏳ |
| 3 | Caching | ⏳ |
| 4 | CDN | ⏳ |
| 5 | Database Sharding | ⏳ |
| 6 | Replication | ⏳ |
| 7 | Message Queue | ⏳ |
| 8 | Monolith | ⏳ |
| 9 | Microservices | ⏳ |
| 10 | API Gateway | ⏳ |
| 11 | CAP Theorem | ⏳ |
| 12 | Consistency Models | ⏳ |

---

## 🟣 DSA (25 topics) — 0 ✅ 25 ⏳

| # | Topic | Status |
|---|-------|--------|
| 1 | Time Complexity | ⏳ |
| 2 | Space Complexity | ⏳ |
| 3 | Big O | ⏳ |
| 4 | Arrays | ⏳ |
| 5 | Strings | ⏳ |
| 6 | Hash Maps | ⏳ |
| 7 | Hash Sets | ⏳ |
| 8 | Linked Lists | ⏳ |
| 9 | Stacks | ⏳ |
| 10 | Queues | ⏳ |
| 11 | Trees | ⏳ |
| 12 | Binary Trees | ⏳ |
| 13 | BST | ⏳ |
| 14 | Heaps | ⏳ |
| 15 | Graphs | ⏳ |
| 16 | BFS | ⏳ |
| 17 | DFS | ⏳ |
| 18 | Recursion | ⏳ |
| 19 | Backtracking | ⏳ |
| 20 | Dynamic Programming | ⏳ |
| 21 | Greedy Algorithms | ⏳ |
| 22 | Sliding Window | ⏳ |
| 23 | Two Pointers | ⏳ |
| 24 | Binary Search | ⏳ |
| 25 | Sorting Algorithms | ⏳ |

---

## ⚪ CS Fundamentals (16 topics) — 0 ✅ 16 ⏳

| # | Topic | Status |
|---|-------|--------|
| 1 | OOP Principles | ⏳ |
| 2 | SOLID Principles | ⏳ |
| 3 | Design Patterns | ⏳ |
| 4 | HTTP | ⏳ |
| 5 | HTTPS | ⏳ |
| 6 | DNS | ⏳ |
| 7 | TCP | ⏳ |
| 8 | UDP | ⏳ |
| 9 | WebSockets | ⏳ |
| 10 | REST | ⏳ |
| 11 | GraphQL | ⏳ |
| 12 | Operating Systems Basics | ⏳ |
| 13 | Process vs Thread | ⏳ |
| 14 | Concurrency | ⏳ |
| 15 | Deadlock | ⏳ |
| 16 | Memory Management | ⏳ |

---

## Summary

| Domain | Total | ✅ Hand-crafted | ⏳ Auto-generated |
|--------|-------|----------------|-------------------|
| JavaScript | 60 | 60 | 0 |
| React | 39 | 0 | 39 |
| Next.js | 18 | 0 | 18 |
| Node.js | 17 | 0 | 17 |
| Express.js | 15 | 0 | 15 |
| MongoDB | 25 | 0 | 25 |
| SQL & PostgreSQL | 21 | 0 | 21 |
| Auth & Security | 18 | 0 | 18 |
| Git & GitHub | 14 | 0 | 14 |
| DevOps & CI/CD | 21 | 0 | 21 |
| Redis | 7 | 0 | 7 |
| System Design | 12 | 0 | 12 |
| DSA | 25 | 0 | 25 |
| CS Fundamentals | 16 | 0 | 16 |
| **Total** | **308** | **9** | **299** |
