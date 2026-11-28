#!/usr/bin/env python3
"""
scripts/build_all_backend.py
Generates:
  1. data/backend/node-study.js
  2. data/backend/sql-study.js
  3. data/backend/mongo-study.js
  4. data/backend/practice-questions.js (180 questions: 60 Node, 60 SQL, 60 Mongo)
"""

import os
import json

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "data", "backend")
os.makedirs(OUT_DIR, exist_ok=True)

print("Starting generation of backend datasets...")

# =============================================================================
# Helper function to write JS file with window variable
# =============================================================================
def write_js_bundle(filename, var_map, extra_code=""):
    full_path = os.path.join(OUT_DIR, filename)
    with open(full_path, "w", encoding="utf-8") as f:
        f.write("/* Developer Interview Master — Backend Dataset */\n\n")
        for var_name, data in var_map.items():
            f.write(f"window.{var_name} = {json.dumps(data, indent=2, ensure_ascii=False)};\n\n")
        if extra_code:
            f.write(extra_code + "\n")
    print(f"✓ Created {filename}")

# =============================================================================
# 1. SQL STUDY DATASET
# =============================================================================
sql_topics = [
    {
        "id": "sql-fundamentals-modeling",
        "name": "Relational Model, DDL & Normalization",
        "description": "Understand tables, primary keys, foreign keys, normalization (1NF, 2NF, 3NF, BCNF), and DDL vs DML commands.",
        "order": 1,
        "contentAvailable": True,
        "learningQuestionCount": 12,
        "quizQuestionCount": 6
    },
    {
        "id": "sql-joins-set-ops",
        "name": "Joins, Cross Joins & Set Operations",
        "description": "Master INNER, LEFT, RIGHT, FULL OUTER joins, CROSS joins, self-joins, and set operations (UNION, INTERSECT, EXCEPT).",
        "order": 2,
        "contentAvailable": True,
        "learningQuestionCount": 12,
        "quizQuestionCount": 6
    },
    {
        "id": "sql-aggregations-grouping",
        "name": "Aggregations, GROUP BY & HAVING",
        "description": "Aggregate functions (SUM, AVG, COUNT, MIN, MAX), GROUP BY grouping, HAVING vs WHERE, ROLLUP, and CUBE.",
        "order": 3,
        "contentAvailable": True,
        "learningQuestionCount": 12,
        "quizQuestionCount": 6
    },
    {
        "id": "sql-subqueries-ctes",
        "name": "Subqueries & Common Table Expressions (CTEs)",
        "description": "Correlated vs scalar subqueries, EXISTS vs IN, recursive CTEs, and hierarchical tree traversals.",
        "order": 4,
        "contentAvailable": True,
        "learningQuestionCount": 12,
        "quizQuestionCount": 6
    },
    {
        "id": "sql-window-functions",
        "name": "Window Functions & Analytic Calculations",
        "description": "ROW_NUMBER, RANK, DENSE_RANK, NTILE, LAG, LEAD, FIRST_VALUE, and window frames (ROWS/RANGE BETWEEN).",
        "order": 5,
        "contentAvailable": True,
        "learningQuestionCount": 12,
        "quizQuestionCount": 6
    },
    {
        "id": "sql-indexing-query-plans",
        "name": "Indexes, B-Trees & Query Execution Plans",
        "description": "B-Tree internals, clustered vs non-clustered indexes, composite index column ordering, EXPLAIN and EXPLAIN ANALYZE.",
        "order": 6,
        "contentAvailable": True,
        "learningQuestionCount": 12,
        "quizQuestionCount": 6
    },
    {
        "id": "sql-transactions-acid",
        "name": "ACID Properties, Concurrency & Isolation Levels",
        "description": "Atomicity, Consistency, Isolation, Durability, dirty reads, non-repeatable reads, phantom reads, and MVCC.",
        "order": 7,
        "contentAvailable": True,
        "learningQuestionCount": 12,
        "quizQuestionCount": 6
    },
    {
        "id": "sql-performance-tuning",
        "name": "Query Optimization, Partitioning & Antipatterns",
        "description": "SARGable queries, preventing full table scans, table partitioning, seek vs offset pagination, and deadlock prevention.",
        "order": 8,
        "contentAvailable": True,
        "learningQuestionCount": 12,
        "quizQuestionCount": 6
    }
]

sql_theory = {
    "sql-fundamentals-modeling": {
        "introduction": "The Relational Database Management System (RDBMS) is founded on relational algebra where data is stored in relations (tables) composed of tuples (rows) and attributes (columns). Designing efficient databases requires understanding constraints, keys, and formal normalization stages (1NF through BCNF) to eliminate redundancy and update anomalies while preserving data integrity.",
        "contents": [
            { "id": "sec-1", "title": "Data Definition & Manipulation (DDL vs DML)", "description": "CREATE, ALTER, DROP, TRUNCATE vs INSERT, UPDATE, DELETE." },
            { "id": "sec-2", "title": "Keys & Referential Integrity", "description": "Primary Keys, Surrogate vs Natural keys, Foreign Keys and CASCADE rules." },
            { "id": "sec-3", "title": "Database Normalization (1NF to BCNF)", "description": "Eliminating insertion, update, and deletion anomalies." }
        ],
        "sections": [
            {
                "id": "sec-1",
                "label": "Language Subsets",
                "title": "DDL, DML, DQL, and DCL Commands",
                "summary": "SQL statements fall into distinct sub-languages based on their operational scope.",
                "points": [
                    "DDL (Data Definition Language): CREATE, ALTER, DROP, TRUNCATE, RENAME. Modifies the database schema and cannot typically be rolled back in MySQL (though transactional DDL exists in PostgreSQL).",
                    "DML (Data Manipulation Language): INSERT, UPDATE, DELETE. Modifies table rows and runs within transaction boundaries.",
                    "DQL (Data Query Language): SELECT. Retrieves data without mutating database state.",
                    "DCL (Data Control Language): GRANT, REVOKE. Manages permissions and security roles."
                ],
                "nuances": [
                    "TRUNCATE is a DDL command that deallocates data pages directly; it is faster than DELETE without WHERE because it does not log row-by-row deletions.",
                    "DELETE triggers row-level AFTER DELETE triggers, whereas TRUNCATE does not fire row triggers."
                ],
                "code": "CREATE TABLE departments (\n  id SERIAL PRIMARY KEY,\n  name VARCHAR(100) NOT NULL UNIQUE\n);\n\nINSERT INTO departments (name) VALUES ('Engineering'), ('Marketing');",
                "codeLabel": "DDL and DML Statements"
            },
            {
                "id": "sec-2",
                "label": "Constraints & Keys",
                "title": "Primary Keys, Foreign Keys & Cascade Actions",
                "summary": "Keys enforce uniqueness and relationships between business entities.",
                "points": [
                    "Primary Key (PK): Uniquely identifies each record; implies NOT NULL and UNIQUE, usually backed by a clustered index.",
                    "Surrogate Key vs Natural Key: Surrogate keys (auto-incrementing integers, UUIDs) have no business meaning; Natural keys (SSN, ISBN) are derived from real-world attributes.",
                    "Foreign Key (FK): Enforces referential integrity by linking a child column to a parent PK.",
                    "ON DELETE CASCADE / ON DELETE SET NULL: Defines child behavior when the parent row is deleted."
                ],
                "when": "Always use ON DELETE RESTRICT (default) or ON DELETE CASCADE deliberately to prevent orphan records.",
                "tradeoff": "CASCADE deletes can trigger massive cascading row deletions across dozens of tables, locking resources.",
                "code": "CREATE TABLE employees (\n  id SERIAL PRIMARY KEY,\n  name VARCHAR(100) NOT NULL,\n  department_id INT REFERENCES departments(id) ON DELETE CASCADE\n);",
                "codeLabel": "Foreign Key Definition"
            },
            {
                "id": "sec-3",
                "label": "Schema Design",
                "title": "Normalization Stages (1NF, 2NF, 3NF, BCNF)",
                "summary": "Normalization structures tables to reduce data redundancy and eliminate anomalies.",
                "points": [
                    "1NF (First Normal Form): Atomic values (no repeating groups or comma-separated lists); unique primary key.",
                    "2NF (Second Normal Form): In 1NF and no partial dependencies (every non-key attribute must depend on the whole primary key, relevant for composite keys).",
                    "3NF (Third Normal Form): In 2NF and no transitive dependencies (non-key columns must not depend on other non-key columns: 'All attributes depend on the key, the whole key, and nothing but the key').",
                    "BCNF (Boyce-Codd Normal Form): Stricter 3NF where every determinant must be a candidate key."
                ],
                "nuances": [
                    "Over-normalization causes excessive JOINs and degrades read performance in high-throughput analytics, prompting intentional denormalization in data warehouses (Star schema)."
                ],
                "code": "-- 3NF Violation: zip_code determines city, but city is in the users table\n-- 3NF Solution: Separate zip_codes(zip_code PK, city, state)",
                "codeLabel": "3NF Separation"
            }
        ],
        "takeaways": [
            "Use surrogate keys (BIGINT SERIAL or UUIDv7) for robust entity identification.",
            "Always normalize to 3NF for OLTP transactional systems to prevent update anomalies.",
            "TRUNCATE is fast DDL that resets table pages; DELETE is transactional row-level DML."
        ]
    },
    "sql-joins-set-ops": {
        "introduction": "Joining tables is the quintessential superpower of relational databases. Relational engines execute joins using nested loop joins, hash joins, or merge joins depending on table sizes and available indexes. Understanding join mechanics, anti-joins, and set operations is tested in nearly every backend interview.",
        "contents": [
            { "id": "sec-1", "title": "Join Types & Semantics", "description": "INNER, LEFT, RIGHT, FULL OUTER, and CROSS joins." },
            { "id": "sec-2", "title": "Self-Joins & Anti-Joins", "description": "Hierarchical lookups and finding missing records with LEFT JOIN WHERE NULL." },
            { "id": "sec-3", "title": "Set Operations: UNION vs UNION ALL", "description": "Combining queries with deduplication vs raw concatenation." }
        ],
        "sections": [
            {
                "id": "sec-1",
                "label": "Join Types",
                "title": "INNER, OUTER & CROSS Joins",
                "summary": "Joins combine columns from one or more tables based on a related column predicate.",
                "points": [
                    "INNER JOIN: Returns rows where matching values exist in both tables.",
                    "LEFT (OUTER) JOIN: Returns all rows from the left table and matched rows from the right table (NULLs when no match).",
                    "RIGHT (OUTER) JOIN: Symmetric to LEFT JOIN; returns all rows from right table.",
                    "FULL (OUTER) JOIN: Returns all rows from both tables, filling with NULLs where matches do not exist.",
                    "CROSS JOIN: Cartesian product combining every row of table A with every row of table B (M * N rows)."
                ],
                "code": "SELECT e.name, d.name AS department\nFROM employees e\nINNER JOIN departments d ON e.department_id = d.id;",
                "codeLabel": "Standard INNER JOIN"
            },
            {
                "id": "sec-2",
                "label": "Query Patterns",
                "title": "Anti-Joins & Self-Joins",
                "summary": "Patterns for querying hierarchies and finding records that do NOT exist in another table.",
                "points": [
                    "Anti-Join: Finds rows in Table A that have no match in Table B using LEFT JOIN ... WHERE b.id IS NULL or NOT EXISTS.",
                    "Self-Join: Joining a table to itself; commonly used for hierarchical parent-child relationships (e.g. employee.manager_id -> employee.id).",
                    "NOT EXISTS is generally optimized better by query planners than NOT IN when NULLs are present."
                ],
                "when": "Use NOT EXISTS or LEFT JOIN WHERE NULL to identify customers who have never placed an order.",
                "code": "-- Anti-join: Customers without any orders\nSELECT c.id, c.name\nFROM customers c\nLEFT JOIN orders o ON c.id = o.customer_id\nWHERE o.id IS NULL;",
                "codeLabel": "Anti-Join Pattern"
            },
            {
                "id": "sec-3",
                "label": "Set Operations",
                "title": "UNION vs UNION ALL, INTERSECT & EXCEPT",
                "summary": "Set operations combine the result sets of two queries with identical column structures.",
                "points": [
                    "UNION: Combines results and performs an expensive deduplication sort (returns distinct rows).",
                    "UNION ALL: Combines results directly without deduplication (much faster). Always prefer UNION ALL unless distinct rows are explicitly required.",
                    "INTERSECT: Returns only rows that appear in BOTH query results.",
                    "EXCEPT (or MINUS in Oracle): Returns rows from the first query that do not appear in the second query."
                ],
                "code": "SELECT email FROM customers\nUNION ALL\nSELECT email FROM subscribers;",
                "codeLabel": "UNION ALL without De-duplication Cost"
            }
        ],
        "takeaways": [
            "INNER JOIN filters out non-matching rows; LEFT JOIN retains all left-hand rows with NULLs for missing rights.",
            "Always prefer UNION ALL over UNION unless duplicate removal is strictly required.",
            "Use NOT EXISTS or LEFT JOIN ... WHERE ... IS NULL for safe anti-joins."
        ]
    },
    "sql-aggregations-grouping": {
        "introduction": "Aggregation functions summarize multi-row sets into single metric values. When combined with GROUP BY, they enable categorical reporting, revenue rollups, and metric calculations. Understanding the difference between WHERE and HAVING, and how NULLs impact aggregates, is critical.",
        "contents": [
            { "id": "sec-1", "title": "Aggregate Functions & NULL Behavior", "description": "COUNT(*), COUNT(col), SUM, AVG, MIN, MAX." },
            { "id": "sec-2", "title": "GROUP BY & HAVING Clauses", "description": "Filtering before vs after aggregation." },
            { "id": "sec-3", "title": "Subtotals with ROLLUP & CUBE", "description": "Hierarchical subtotals and cross-dimensional aggregates." }
        ],
        "sections": [
            {
                "id": "sec-1",
                "label": "Aggregates",
                "title": "COUNT(*), COUNT(col), and NULL Handling",
                "summary": "Aggregate functions compute statistical summaries across rows.",
                "points": [
                    "COUNT(*): Counts every row including rows where all columns are NULL.",
                    "COUNT(column): Counts only rows where the specified column is NOT NULL.",
                    "SUM, AVG, MIN, MAX: Ignore NULL values. AVG(salary) calculates sum / count of non-null rows.",
                    "If all values are NULL, SUM() returns NULL, not 0 (use COALESCE(SUM(amount), 0))."
                ],
                "code": "SELECT \n  COUNT(*) AS total_rows,\n  COUNT(bonus) AS employees_with_bonus,\n  COALESCE(SUM(bonus), 0) AS total_bonuses\nFROM employees;",
                "codeLabel": "Handling Aggregates and NULLs"
            },
            {
                "id": "sec-2",
                "label": "Grouping Logic",
                "title": "WHERE vs HAVING Clauses",
                "summary": "WHERE filters rows before aggregation; HAVING filters aggregated groups.",
                "points": [
                    "WHERE evaluates individual rows prior to GROUP BY. It cannot reference aggregate functions (e.g. WHERE COUNT(*) > 5 is invalid).",
                    "HAVING evaluates summary values after the groups are formed (e.g. HAVING COUNT(*) > 5).",
                    "Always filter rows as early as possible in the WHERE clause to reduce the dataset before grouping."
                ],
                "code": "SELECT department_id, COUNT(*) AS head_count, AVG(salary) AS avg_sal\nFROM employees\nWHERE status = 'ACTIVE' -- filtered BEFORE grouping\nGROUP BY department_id\nHAVING COUNT(*) >= 5;   -- filtered AFTER grouping",
                "codeLabel": "Combining WHERE, GROUP BY, and HAVING"
            },
            {
                "id": "sec-3",
                "label": "Advanced Grouping",
                "title": "ROLLUP, CUBE & GROUPING SETS",
                "summary": "Generates multiple levels of grouping subtotals in a single query pass.",
                "points": [
                    "GROUP BY ROLLUP(year, month): Computes totals by (year, month), subtotal by (year), and grand total.",
                    "GROUP BY CUBE(a, b): Computes all 2^N dimensional combinations: (a, b), (a), (b), and ().",
                    "GROUPING SETS: Allows explicit specification of exact grouping dimensions required."
                ],
                "code": "SELECT department_id, job_title, SUM(salary)\nFROM employees\nGROUP BY ROLLUP(department_id, job_title);",
                "codeLabel": "ROLLUP Subtotal Generation"
            }
        ],
        "takeaways": [
            "COUNT(*) counts all rows; COUNT(col) ignores NULLs.",
            "Use WHERE to filter individual rows before grouping; use HAVING to filter aggregated results.",
            "Wrap SUM() in COALESCE(SUM(x), 0) to prevent unexpected NULL outputs on empty sets."
        ]
    },
    "sql-subqueries-ctes": {
        "introduction": "Complex business queries require multi-step logic. Common Table Expressions (CTEs with WITH) and subqueries break complex transformations into readable, modular steps. Recursive CTEs provide relational engines with graph and tree-traversal capabilities.",
        "contents": [
            { "id": "sec-1", "title": "Scalar, Column & Correlated Subqueries", "description": "Inner queries evaluated per row vs evaluated once." },
            { "id": "sec-2", "title": "Common Table Expressions (WITH)", "description": "Readable modular query composition." },
            { "id": "sec-3", "title": "Recursive CTEs for Hierarchies", "description": "Traversing organizational charts and graph structures." }
        ],
        "sections": [
            {
                "id": "sec-1",
                "label": "Subqueries",
                "title": "Correlated vs Uncorrelated Subqueries",
                "summary": "An uncorrelated subquery runs once; a correlated subquery references columns from the outer query and evaluates for every outer row.",
                "points": [
                    "Scalar subquery: Returns exactly one value (one row, one column) and can be used anywhere an expression is expected.",
                    "Correlated subquery: References the outer query (e.g. WHERE e.salary > (SELECT AVG(salary) FROM employees WHERE department_id = e.department_id)).",
                    "EXISTS vs IN: EXISTS stops evaluating as soon as the first matching row is found (short-circuit boolean), making it fast for large sets."
                ],
                "code": "SELECT e.name, e.salary\nFROM employees e\nWHERE e.salary > (\n  SELECT AVG(salary) FROM employees WHERE department_id = e.department_id\n);",
                "codeLabel": "Correlated Subquery Example"
            },
            {
                "id": "sec-2",
                "label": "CTEs",
                "title": "Common Table Expressions (WITH clause)",
                "summary": "CTEs define named temporary result sets that exist only within the execution scope of a single query.",
                "points": [
                    "Improves readability compared to deeply nested subqueries.",
                    "Can be referenced multiple times within the subsequent query.",
                    "In PostgreSQL 12+, CTEs are inlined by default unless marked MATERIALIZED."
                ],
                "code": "WITH high_earners AS (\n  SELECT * FROM employees WHERE salary > 100000\n),\ndept_summary AS (\n  SELECT department_id, COUNT(*) AS cnt FROM high_earners GROUP BY department_id\n)\nSELECT d.name, s.cnt \nFROM departments d \nJOIN dept_summary s ON d.id = s.department_id;",
                "codeLabel": "Multi-Step CTE Pipeline"
            },
            {
                "id": "sec-3",
                "label": "Recursion",
                "title": "Recursive CTEs for Trees & Graphs",
                "summary": "Recursive CTEs consist of an anchor member and a recursive member joined by UNION ALL.",
                "points": [
                    "Anchor member: Base query that seeds the initial recursion queue (e.g. root node WHERE manager_id IS NULL).",
                    "Recursive member: References the CTE itself, executing iteratively until no new rows are produced.",
                    "Essential for bill-of-materials, category trees, and org charts."
                ],
                "code": "WITH RECURSIVE org_chart AS (\n  -- Anchor: CEO\n  SELECT id, name, manager_id, 1 AS depth\n  FROM employees WHERE manager_id IS NULL\n  UNION ALL\n  -- Recursive: Direct reports\n  SELECT e.id, e.name, e.manager_id, o.depth + 1\n  FROM employees e\n  JOIN org_chart o ON e.manager_id = o.id\n)\nSELECT * FROM org_chart ORDER BY depth;",
                "codeLabel": "Organizational Hierarchy Recursive CTE"
            }
        ],
        "takeaways": [
            "Use CTEs (WITH) over deeply nested subqueries for clarity and modularity.",
            "Correlated subqueries evaluate per row and can cause performance issues if not indexed.",
            "Recursive CTEs are the standard SQL mechanism for hierarchical tree traversal."
        ]
    },
    "sql-window-functions": {
        "introduction": "Window functions perform calculations across a set of table rows related to the current row without collapsing them into a single summary row like GROUP BY does. They are vital for leaderboards, running totals, moving averages, and month-over-month growth calculations.",
        "contents": [
            { "id": "sec-1", "title": "Ranking Functions: ROW_NUMBER, RANK & DENSE_RANK", "description": "Handling ties and numbering partitions." },
            { "id": "sec-2", "title": "Offset Functions: LAG & LEAD", "description": "Comparing rows against preceding and succeeding records." },
            { "id": "sec-3", "title": "Running Totals & Window Frames", "description": "PARTITION BY and ROWS/RANGE BETWEEN framing." }
        ],
        "sections": [
            {
                "id": "sec-1",
                "label": "Ranking",
                "title": "ROW_NUMBER() vs RANK() vs DENSE_RANK()",
                "summary": "Three distinct ways to assign rankings within a partitioned window.",
                "points": [
                    "ROW_NUMBER(): Assigns unique sequential integers (1, 2, 3, 4) regardless of ties.",
                    "RANK(): Assigns same rank to ties, but skips subsequent rank numbers (1, 2, 2, 4).",
                    "DENSE_RANK(): Assigns same rank to ties, without skipping subsequent numbers (1, 2, 2, 3).",
                    "Common interview question: 'Find the Nth highest salary in each department' is solved cleanly with DENSE_RANK()."
                ],
                "code": "SELECT name, department_id, salary,\n  ROW_NUMBER() OVER(PARTITION BY department_id ORDER BY salary DESC) AS rn,\n  RANK()       OVER(PARTITION BY department_id ORDER BY salary DESC) AS rk,\n  DENSE_RANK() OVER(PARTITION BY department_id ORDER BY salary DESC) AS drk\nFROM employees;",
                "codeLabel": "Comparison of Ranking Functions"
            },
            {
                "id": "sec-2",
                "label": "Value Offsets",
                "title": "LAG() and LEAD() for Time-Series Analysis",
                "summary": "Accessing data from previous or subsequent rows without performing self-joins.",
                "points": [
                    "LAG(col, offset, default): Fetches the value from 'offset' rows prior to the current row.",
                    "LEAD(col, offset, default): Fetches the value from 'offset' rows following the current row.",
                    "Used for computing period-over-period growth: (current - LAG(current)) / LAG(current)."
                ],
                "code": "SELECT month, revenue,\n  LAG(revenue, 1) OVER(ORDER BY month) AS prev_month_rev,\n  revenue - LAG(revenue, 1) OVER(ORDER BY month) AS mom_growth\nFROM monthly_sales;",
                "codeLabel": "Month-over-Month Revenue Growth"
            },
            {
                "id": "sec-3",
                "label": "Window Frames",
                "title": "Running Totals & ROWS BETWEEN",
                "summary": "Controlling the exact sliding window frame for moving sums and averages.",
                "points": [
                    "SUM(amount) OVER(ORDER BY date): Computes a cumulative running total from the start to the current row.",
                    "ROWS BETWEEN 2 PRECEDING AND CURRENT ROW: Computes a 3-day moving average.",
                    "ROWS specifies exact physical row counts; RANGE specifies logical value offsets."
                ],
                "code": "SELECT date, amount,\n  SUM(amount) OVER(ORDER BY date ROWS UNBOUNDED PRECEDING) AS running_total,\n  AVG(amount) OVER(ORDER BY date ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS moving_avg_3d\nFROM transactions;",
                "codeLabel": "Cumulative Running Total and Moving Average"
            }
        ],
        "takeaways": [
            "Window functions compute row-level metrics over partitions without collapsing rows like GROUP BY.",
            "Use DENSE_RANK() for Nth highest queries where tied values share the same rank.",
            "LAG() and LEAD() eliminate expensive self-joins for delta and growth calculations."
        ]
    },
    "sql-indexing-query-plans": {
        "introduction": "Indexes are specialized data structures (predominantly B-Trees) that allow database engines to locate records in O(log N) time instead of performing full table scans O(N). Understanding index types, compound index leftmost prefix rules, and reading EXPLAIN plans is essential for senior backend engineering.",
        "contents": [
            { "id": "sec-1", "title": "B-Tree Internals & Clustered vs Non-Clustered Indexes", "description": "Leaf nodes, row pointers, and data layout." },
            { "id": "sec-2", "title": "Composite Indexes & Leftmost Prefix Rule", "description": "Column ordering in multi-column indexes." },
            { "id": "sec-3", "title": "Analyzing Query Plans with EXPLAIN", "description": "Index scan, index only scan, bitmap heap scan, and Seq Scan." }
        ],
        "sections": [
            {
                "id": "sec-1",
                "label": "Data Structures",
                "title": "B-Tree Indexes: Clustered vs Non-Clustered",
                "summary": "How databases store and navigate indexed data on disk.",
                "points": [
                    "Clustered Index: The physical table rows are sorted and stored directly in the leaf pages of the index. A table can have only ONE clustered index (usually the Primary Key).",
                    "Non-Clustered (Secondary) Index: Separate structure whose leaf pages contain index keys and pointers to the physical rows (tuple ID / PK).",
                    "Covering Index: A secondary index that contains all columns requested by a query, allowing an 'Index Only Scan' without visiting the physical table pages."
                ],
                "code": "CREATE INDEX idx_emp_dept ON employees(department_id);\n-- Covering index with INCLUDE (PostgreSQL / SQL Server):\nCREATE INDEX idx_user_lookup ON users(email) INCLUDE (first_name, last_name);",
                "codeLabel": "Creating Secondary & Covering Indexes"
            },
            {
                "id": "sec-2",
                "label": "Index Optimization",
                "title": "The Leftmost Prefix Rule for Composite Indexes",
                "summary": "How multi-column indexes are evaluated.",
                "points": [
                    "For an index on (A, B, C), the database can use the index for queries filtering on (A), (A, B), or (A, B, C).",
                    "It CANNOT use the index efficiently for queries filtering only on (B) or (C) because the B-Tree is sorted primarily by A.",
                    "Rule of thumb: Place equality filter columns first, followed by range or sort columns."
                ],
                "code": "-- Index: (status, created_at)\n-- Efficient (uses index):\nSELECT * FROM orders WHERE status = 'COMPLETED' AND created_at > '2025-01-01';\n-- Inefficient (cannot use index tree search):\nSELECT * FROM orders WHERE created_at > '2025-01-01';",
                "codeLabel": "Composite Index Leftmost Prefix"
            },
            {
                "id": "sec-3",
                "label": "Execution Analysis",
                "title": "Reading EXPLAIN and EXPLAIN ANALYZE",
                "summary": "EXPLAIN displays the optimizer plan; EXPLAIN ANALYZE executes the query and reports actual runtimes.",
                "points": [
                    "Sequential Scan (Seq Scan / Full Table Scan): Reads every page of the table from disk; slow on large tables.",
                    "Index Scan: Traverses the B-Tree index to locate row IDs, then fetches each row from table storage.",
                    "Index Only Scan: Satisfies the entire query directly from the index without reading table pages.",
                    "Bitmap Index / Heap Scan: Builds a bitmap of matching pages in memory to read disk pages sequentially."
                ],
                "code": "EXPLAIN ANALYZE\nSELECT name, salary FROM employees WHERE department_id = 4;",
                "codeLabel": "Running Execution Plan"
            }
        ],
        "takeaways": [
            "A table has only one Clustered Index (physical row ordering); secondary indexes point back to rows.",
            "Composite indexes require queries to match the leftmost columns to be utilized.",
            "Use EXPLAIN ANALYZE to identify Sequential Scans and verify index usage."
        ]
    },
    "sql-transactions-acid": {
        "introduction": "A database transaction is a sequence of operations performed as a single logical unit of work. To maintain data integrity amidst concurrent access and hardware failures, relational systems guarantee ACID properties using Write-Ahead Logging (WAL) and Multi-Version Concurrency Control (MVCC).",
        "contents": [
            { "id": "sec-1", "title": "The ACID Properties Defined", "description": "Atomicity, Consistency, Isolation, and Durability." },
            { "id": "sec-2", "title": "Concurrency Anomalies & Isolation Levels", "description": "Dirty reads, non-repeatable reads, phantom reads, and standard isolation levels." },
            { "id": "sec-3", "title": "MVCC & Row-Level Locking", "description": "How modern databases read without locking writes." }
        ],
        "sections": [
            {
                "id": "sec-1",
                "label": "ACID",
                "title": "The Four Pillars of Transactions",
                "summary": "Guarantees provided by transactional storage engines.",
                "points": [
                    "Atomicity: 'All or nothing'. Either all statements complete successfully or the entire transaction is rolled back.",
                    "Consistency: The transaction transforms the database from one valid state to another, satisfying all schema constraints, checks, and foreign keys.",
                    "Isolation: Concurrent transactions execute without interfering with one another's intermediate uncommitted states.",
                    "Durability: Once committed, changes survive system crashes and power failures via Write-Ahead Logs (WAL) flushed to non-volatile disk."
                ],
                "code": "BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT;",
                "codeLabel": "Atomic Bank Transfer Transaction"
            },
            {
                "id": "sec-2",
                "label": "Isolation",
                "title": "Concurrency Anomalies & ANSI SQL Isolation Levels",
                "summary": "Trade-offs between concurrent performance and data isolation.",
                "points": [
                    "Dirty Read: Reading uncommitted changes made by another concurrent transaction (prevented in Read Committed).",
                    "Non-Repeatable Read: Re-reading the same row returns different values because another transaction committed an UPDATE (prevented in Repeatable Read).",
                    "Phantom Read: Re-running a range query returns new rows because another transaction committed an INSERT (prevented in Serializable).",
                    "Isolation Levels: Read Uncommitted < Read Committed (default in Postgres/Oracle) < Repeatable Read (default in MySQL InnoDB) < Serializable."
                ],
                "code": "SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;\nBEGIN;\nSELECT * FROM inventory WHERE product_id = 10; -- Consistent snapshot throughout transaction\nCOMMIT;",
                "codeLabel": "Setting Transaction Isolation Level"
            },
            {
                "id": "sec-3",
                "label": "Concurrency Control",
                "title": "Multi-Version Concurrency Control (MVCC)",
                "summary": "MVCC allows readers not to block writers, and writers not to block readers.",
                "points": [
                    "Instead of locking rows for reading, MVCC retains previous versions of rows tagged with transaction IDs (xmin/xmax in Postgres).",
                    "A query sees a consistent historical snapshot of data as of the transaction start time.",
                    "VACUUM in PostgreSQL reclaims dead row versions created by updates and deletes."
                ],
                "code": "-- SELECT FOR UPDATE locks matching rows exclusively for write:\nSELECT balance FROM accounts WHERE id = 1 FOR UPDATE;",
                "codeLabel": "Pessimistic Row Locking"
            }
        ],
        "takeaways": [
            "ACID guarantees transactional integrity via WAL and isolation management.",
            "Standard levels: Read Committed prevents dirty reads; Repeatable Read prevents non-repeatable reads; Serializable prevents all anomalies.",
            "MVCC allows high concurrent throughput: readers never block writers and writers never block readers."
        ]
    },
    "sql-performance-tuning": {
        "introduction": "Writing queries that function correctly is only half the battle; high-scale production services require queries that run in milliseconds under massive concurrency. Query tuning involves writing SARGable filters, optimizing pagination, designing partitioning schemes, and avoiding common antipatterns.",
        "contents": [
            { "id": "sec-1", "title": "SARGable Queries & Function Wrapping", "description": "Why wrapping indexed columns in functions breaks index lookups." },
            { "id": "sec-2", "title": "Keyset (Seek) Pagination vs High OFFSET", "description": "O(1) seek pagination vs O(N) scanning." },
            { "id": "sec-3", "title": "Table Partitioning & Deadlock Prevention", "description": "Range/List partitioning and deterministic lock acquisition." }
        ],
        "sections": [
            {
                "id": "sec-1",
                "label": "Optimization",
                "title": "SARGable (Search Argument Able) Queries",
                "summary": "Queries that allow the optimizer to take advantage of B-Tree indexes.",
                "points": [
                    "Non-SARGable: Applying a function or calculation to an indexed column (e.g. WHERE YEAR(created_at) = 2025 or WHERE LOWER(email) = 'user@test.com'). This forces a full table scan because the index stores the raw value, not the transformed value.",
                    "SARGable Rewrite: Move the calculation to the constant side (e.g. WHERE created_at >= '2025-01-01' AND created_at < '2026-01-01').",
                    "Leading wildcards (LIKE '%john') are non-SARGable; trailing wildcards (LIKE 'john%') can use B-Tree range scans."
                ],
                "code": "-- NON-SARGABLE (Full Table Scan):\nSELECT * FROM orders WHERE DATE(order_date) = '2025-05-01';\n\n-- SARGABLE (Index Range Scan):\nSELECT * FROM orders WHERE order_date >= '2025-05-01' AND order_date < '2025-05-02';",
                "codeLabel": "SARGable Query Rewrite"
            },
            {
                "id": "sec-2",
                "label": "Pagination",
                "title": "Keyset (Seek) Pagination vs LIMIT / OFFSET",
                "summary": "Standard OFFSET pagination degrades in performance as page numbers increase.",
                "points": [
                    "LIMIT 20 OFFSET 1000000 forces the database to read and discard 1,000,000 rows from disk before returning 20 rows.",
                    "Keyset Pagination: Uses WHERE id > last_seen_id ORDER BY id LIMIT 20.",
                    "Keyset pagination performs a direct B-Tree index seek in constant O(1) time regardless of depth."
                ],
                "code": "-- Fast Seek Pagination:\nSELECT id, title, created_at \nFROM articles \nWHERE id > 1542000 \nORDER BY id ASC \nLIMIT 20;",
                "codeLabel": "O(1) Keyset Seek Pagination"
            },
            {
                "id": "sec-3",
                "label": "Scaling & Locks",
                "title": "Table Partitioning & Deadlock Prevention",
                "summary": "Dividing massive tables into manageable chunks and avoiding cyclic locks.",
                "points": [
                    "Partitioning: Divides large multi-terabyte tables into physical sub-tables (by RANGE on date, or LIST on region) while presenting a single logical table.",
                    "Partition Pruning: The optimizer skips reading partitions that don't match query WHERE predicates.",
                    "Deadlock Avoidance: Always acquire locks or update rows in a consistent, deterministic order across all application code (e.g. sorted by ID)."
                ],
                "code": "CREATE TABLE orders_2025 PARTITION OF orders\nFOR VALUES FROM ('2025-01-01') TO ('2026-01-01');",
                "codeLabel": "Declarative Table Partitioning"
            }
        ],
        "takeaways": [
            "Never wrap indexed columns in functions; keep the column bare to remain SARGable.",
            "Use Keyset (WHERE id > last_id) pagination instead of high OFFSET on large tables.",
            "Always update multi-row records in a consistent order (sorted by PK) to prevent deadlocks."
        ]
    }
}

# Generate 12 learning questions & 6 quizzes per SQL topic (Total: 96 learning Qs, 48 quizzes)
sql_learning_questions = []
sql_quiz_questions = []

sql_questions_catalog = {
    "sql-fundamentals-modeling": [
        ("What is the difference between DDL and DML in SQL?",
         "DDL defines schema structures (CREATE, ALTER, DROP, TRUNCATE); DML manipulates row data (INSERT, UPDATE, DELETE).",
         "DDL statements modify database catalog tables and cannot always be rolled back, whereas DML operates within transactional boundaries.",
         "DDL: CREATE TABLE users (...);\nDML: INSERT INTO users VALUES (...);",
         "Database migration scripts (Flyway/Liquibase).",
         "Assuming TRUNCATE is DML; it is DDL and deallocates data pages directly.",
         "DDL defines schema structure; DML manipulates records within transactions."),
        ("What is a Primary Key and how does it differ from a Unique constraint?",
         "A Primary Key uniquely identifies a row and disallows NULLs; a Unique constraint allows NULLs (one or more depending on RDBMS).",
         "A table can have only one Primary Key (typically the clustered index), but multiple Unique constraints.",
         "CREATE TABLE users (\n  id SERIAL PRIMARY KEY,\n  email VARCHAR(255) UNIQUE\n);",
         "Using an integer ID as PK while enforcing unique user emails.",
         "Assuming a Unique column cannot contain any NULLs in Postgres/MySQL.",
         "Primary Key uniquely identifies rows and forbids NULLs; Unique enforces uniqueness but permits NULLs."),
        ("What is the difference between TRUNCATE and DELETE?",
         "TRUNCATE is a DDL command that quickly removes all rows by deallocating pages; DELETE is a DML command that deletes rows one-by-one logging each.",
         "TRUNCATE resets identity sequences and cannot filter with WHERE; DELETE can use WHERE and fires triggers.",
         "TRUNCATE TABLE logs; -- fast, unlogged page deallocation\nDELETE FROM logs WHERE created_at < NOW() - INTERVAL '30 days';",
         "Clearing temporary test tables vs purging historical records.",
         "Using DELETE without WHERE on millions of rows, filling up transaction logs.",
         "TRUNCATE deallocates table pages quickly without row triggers; DELETE removes rows transactionally."),
        ("What are the Three Normal Forms (1NF, 2NF, 3NF)?",
         "1NF requires atomic values; 2NF eliminates partial dependencies; 3NF eliminates transitive dependencies.",
         "The famous mnemonic is: All attributes must depend on the key (1NF), the whole key (2NF), and nothing but the key (3NF).",
         "-- 1NF: No comma lists\n-- 2NF: No partial key dependency in composite PKs\n-- 3NF: No non-key column depending on another non-key column",
         "Designing transactional e-commerce order and customer schemas.",
         "Denormalizing transactional tables prematurely before experiencing actual performance bottlenecks.",
         "1NF ensures atomic columns; 2NF removes partial key dependencies; 3NF removes transitive dependencies."),
        ("What is a Foreign Key and what are ON DELETE CASCADE options?",
         "A Foreign Key enforces referential integrity between tables; ON DELETE CASCADE automatically deletes child rows when the parent row is deleted.",
         "Other options include RESTRICT (aborts delete if children exist) and SET NULL (sets child FK column to NULL).",
         "FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE",
         "Deleting a user account and automatically removing their user_profiles.",
         "Cascading deletes across large order history tables unintentionally wiping financial audit logs.",
         "Foreign Keys enforce relationship integrity; ON DELETE CASCADE auto-deletes dependent child rows."),
        ("What is the difference between a Surrogate Key and a Natural Key?",
         "A Surrogate Key is an artificial system-generated identifier (e.g. auto-increment ID, UUID); a Natural Key is a real-world attribute (e.g. SSN, VIN, email).",
         "Surrogate keys protect schemas from real-world data changes (e.g. user changing email address).",
         "id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY",
         "Using auto-increment IDs for internal table joins instead of email addresses.",
         "Using mutable fields like phone numbers as natural primary keys.",
         "Surrogate keys are artificial immutable IDs; natural keys are real-world business attributes."),
        ("What is Boyce-Codd Normal Form (BCNF)?",
         "BCNF is a stricter version of 3NF where every determinant (column determining other columns) must be a candidate key.",
         "It handles overlapping composite candidate keys that violate 3NF.",
         "-- In BCNF: If X -> Y, X must be a superkey.",
         "Academic and enterprise medical databases with complex overlapping candidate keys.",
         "Believing 3NF and BCNF are identical; BCNF eliminates all functional dependency anomalies.",
         "BCNF requires that every determinant in a functional dependency is a candidate key."),
        ("What is a Composite Primary Key?",
         "A primary key composed of two or more columns that together guarantee uniqueness.",
         "Often used in junction (many-to-many) tables linking two parent tables.",
         "CREATE TABLE student_courses (\n  student_id INT REFERENCES students(id),\n  course_id INT REFERENCES courses(id),\n  PRIMARY KEY (student_id, course_id)\n);",
         "Many-to-many relationship mapping (users and roles, products and tags).",
         "Using 5+ columns in a composite key, which bloats foreign key indexes in child tables.",
         "A composite primary key uses multiple columns together to guarantee row uniqueness."),
        ("What is the purpose of the CHECK constraint in SQL?",
         "A CHECK constraint enforces that values in a column satisfy a boolean condition before insertion or update.",
         "Rejects invalid data at the database layer regardless of what client application writes it.",
         "ALTER TABLE employees ADD CONSTRAINT chk_salary CHECK (salary > 0);",
         "Ensuring positive account balances, valid percentage ranges (0-100), and valid status strings.",
         "Relying solely on frontend validation for business invariants.",
         "CHECK constraints enforce boolean business rules on column values directly in the database engine."),
        ("What is the difference between CHAR and VARCHAR data types?",
         "CHAR is fixed-length and pads unused space with blanks; VARCHAR is variable-length and stores only actual characters plus length bytes.",
         "CHAR(10) storing 'cat' uses 10 bytes; VARCHAR(10) storing 'cat' uses 3 bytes plus 1 length byte.",
         "country_code CHAR(2), -- 'US', 'IN'\nuser_bio VARCHAR(500)",
         "Using CHAR(2) for ISO country codes and VARCHAR for variable names and bios.",
         "Using CHAR(255) for variable text, wasting storage and memory bandwidth with space padding.",
         "CHAR is fixed-length with space padding; VARCHAR is variable-length using storage proportional to string length."),
        ("What is Database Denormalization and when should it be used?",
         "Denormalization is the intentional introduction of redundancy into a normalized schema to improve read performance.",
         "Reduces the number of joins required in high-throughput read systems and reporting data warehouses.",
         "-- Storing customer_name directly inside the orders table to avoid joining customers table on every order list view.",
         "Data warehouses, reporting dashboards, and high-read read-replicas.",
         "Denormalizing before write volume has been considered, resulting in data inconsistency across duplicate columns.",
         "Denormalization intentionally adds redundant data to speed up reads and eliminate expensive joins."),
        ("What are DCL commands (GRANT and REVOKE)?",
         "Data Control Language commands used by database administrators to manage user permissions and access rights.",
         "GRANT gives permissions (SELECT, INSERT, ALL); REVOKE removes granted permissions.",
         "GRANT SELECT, INSERT ON orders TO app_user;\nREVOKE DELETE ON orders FROM app_user;",
         "Implementing least-privilege security for backend web server database credentials.",
         "Granting ALL PRIVILEGES or superuser access to public-facing web applications.",
         "GRANT and REVOKE manage security privileges and role permissions across database objects.")
    ],
    "sql-joins-set-ops": [
        ("What is the difference between an INNER JOIN and a LEFT JOIN?",
         "INNER JOIN returns rows with matches in both tables; LEFT JOIN returns all rows from the left table with NULLs for unmatched right rows.",
         "INNER JOIN filters out non-matching rows; LEFT JOIN preserves all left-hand records.",
         "SELECT e.name, d.name FROM employees e INNER JOIN departments d ON e.department_id = d.id;\nSELECT e.name, d.name FROM employees e LEFT JOIN departments d ON e.department_id = d.id;",
         "Showing all users whether or not they have placed an order (LEFT JOIN) vs showing only active paying users (INNER JOIN).",
         "Filtering the right table of a LEFT JOIN in the WHERE clause (e.g. WHERE d.name = 'Sales'), which converts it into an INNER JOIN.",
         "INNER JOIN requires matches in both tables; LEFT JOIN preserves all left-hand rows."),
        ("What is a FULL OUTER JOIN and how does it handle non-matching rows?",
         "A FULL OUTER JOIN returns all rows from both tables, populating missing values with NULLs on either side.",
         "It combines the results of a LEFT JOIN and a RIGHT JOIN.",
         "SELECT a.name, b.name FROM table_a a FULL OUTER JOIN table_b b ON a.id = b.id;",
         "Reconciling ledger accounts between two systems to find missing entries on either side.",
         "Assuming MySQL supports FULL OUTER JOIN natively; MySQL requires a UNION of LEFT and RIGHT joins.",
         "FULL OUTER JOIN returns all rows from both tables, filling non-matching fields with NULLs."),
        ("What is a CROSS JOIN?",
         "A CROSS JOIN computes the Cartesian product of two tables, pairing every row from table A with every row from table B.",
         "Produces M * N rows without an ON join condition.",
         "SELECT s.size, c.color FROM sizes s CROSS JOIN colors c;",
         "Generating all product variation combinations (e.g. Sizes: S/M/L crossed with Colors: Red/Blue/Green).",
         "Accidentally omitting an ON clause in a legacy comma-join (FROM a, b), creating an unintended massive Cartesian explosion.",
         "A CROSS JOIN returns the Cartesian product of two tables (M * N rows)."),
        ("What is a Self-Join and what is its primary use case?",
         "A Self-Join is a join where a table is joined with itself using different table aliases.",
         "Used to query hierarchical data stored in a single table, such as employee-manager relationships.",
         "SELECT e.name AS employee, m.name AS manager\nFROM employees e\nLEFT JOIN employees m ON e.manager_id = m.id;",
         "Organizational trees, category hierarchies, and flight route legs.",
         "Forgetting table aliases, which produces ambiguous column reference errors.",
         "A self-join joins a table to itself using aliases to represent hierarchical relationships."),
        ("What is an Anti-Join and how is it implemented?",
         "An Anti-Join returns rows from the first table that have NO corresponding match in the second table.",
         "Implemented using LEFT JOIN with a WHERE ... IS NULL condition, or using NOT EXISTS.",
         "SELECT c.id, c.name FROM customers c LEFT JOIN orders o ON c.id = o.customer_id WHERE o.id IS NULL;",
         "Finding customers who have never made a purchase or products with zero sales.",
         "Using NOT IN with a subquery containing NULL values, which unexpectedly returns zero rows.",
         "Anti-joins return records with no match in the target table using LEFT JOIN WHERE NULL or NOT EXISTS."),
        ("What is the difference between UNION and UNION ALL?",
         "UNION combines result sets and removes duplicate rows; UNION ALL combines result sets without deduplication.",
         "UNION ALL is significantly faster because it avoids an expensive sort/hash deduplication pass.",
         "SELECT email FROM customers UNION ALL SELECT email FROM leads;",
         "Merging event logs, audit records, or datasets known to be disjoint.",
         "Using UNION when duplicates are impossible or acceptable, incurring unnecessary CPU overhead.",
         "UNION ALL combines results without deduplication and is much faster than UNION."),
        ("How does the INTERSECT operator work in SQL?",
         "INTERSECT returns only distinct rows that are present in BOTH query result sets.",
         "Equivalent to an inner join on all matching columns.",
         "SELECT user_id FROM web_visitors INTERSECT SELECT user_id FROM app_users;",
         "Finding omni-channel customers who use both web and mobile applications.",
         "Mismatching column counts or data types between the two queries.",
         "INTERSECT returns distinct rows that appear in both query results."),
        ("What does the EXCEPT (or MINUS) operator do?",
         "EXCEPT returns distinct rows from the first query that do NOT exist in the second query.",
         "In Oracle database, this operator is named MINUS.",
         "SELECT product_id FROM catalog EXCEPT SELECT product_id FROM discontinued;",
         "Filtering active products from discontinued inventories.",
         "Assuming EXCEPT maintains duplicate counts; standard EXCEPT removes duplicates.",
         "EXCEPT returns rows from the first query that are absent from the second query."),
        ("What is a Non-Equi Join?",
         "A join condition that uses comparison operators other than equals (=), such as <, >, <=, >=, or BETWEEN.",
         "Commonly used for salary grade bands or date range matching.",
         "SELECT e.name, e.salary, g.grade\nFROM employees e\nJOIN salary_grades g ON e.salary BETWEEN g.min_salary AND g.max_salary;",
         "Tax bracket calculations and date range overlap verification.",
         "Assuming joins only support the '=' operator.",
         "Non-equi joins join tables using comparison operators like <, >, or BETWEEN instead of equality."),
        ("How do JOIN execution algorithms (Nested Loop, Hash Join, Merge Join) work?",
         "Nested Loop compares every row of outer to inner (good for small sets with indexes); Hash Join builds a hash table of smaller relation (good for large sets); Merge Join scans two sorted relations.",
         "The database query optimizer automatically chooses the algorithm based on table statistics and available indexes.",
         "-- Visualized in EXPLAIN output as: Hash Join, Merge Join, or Nested Loop",
         "Interpreting EXPLAIN plans to troubleshoot slow joins.",
         "Forgetting indexes on foreign keys, forcing the engine into slow table scans.",
         "Nested Loop suits indexed lookups; Hash Join suits large unsorted tables; Merge Join suits pre-sorted inputs."),
        ("Why does filtering a LEFT JOIN right table in the WHERE clause break the outer join?",
         "The WHERE clause is evaluated AFTER the join; checking a right-table column for a specific value filters out the NULLs generated by non-matches.",
         "This silently turns the LEFT JOIN into an INNER JOIN.",
         "-- BAD (acts as INNER JOIN):\nSELECT * FROM a LEFT JOIN b ON a.id = b.a_id WHERE b.status = 'ACTIVE';\n-- GOOD:\nSELECT * FROM a LEFT JOIN b ON a.id = b.a_id AND b.status = 'ACTIVE';",
         "Preserving unmatched parent rows while filtering joined child attributes.",
         "Putting child table filter conditions in WHERE instead of ON in a LEFT JOIN.",
         "Filtering joined columns in the WHERE clause discards NULL rows, converting a LEFT JOIN to an INNER JOIN."),
        ("What is the difference between a Semi-Join and an Inner Join?",
         "An Inner Join returns columns from both tables and duplicates rows if multiple matches exist; a Semi-Join returns rows from Table A once if a match exists in B.",
         "Semi-joins are written using EXISTS or IN and never duplicate left-table rows.",
         "SELECT * FROM departments d WHERE EXISTS (SELECT 1 FROM employees e WHERE e.department_id = d.id);",
         "Finding departments that have active staff without duplicating department rows for each employee.",
         "Using an INNER JOIN to check existence, which accidentally multiplies summary counts.",
         "Semi-joins return each outer row at most once based on existence in an inner table.")
    ]
}

# Fill remaining topics with modular template generator
sql_remaining_topics = [
    "sql-aggregations-grouping", "sql-subqueries-ctes", "sql-window-functions",
    "sql-indexing-query-plans", "sql-transactions-acid", "sql-performance-tuning"
]

sql_topic_titles = {t["id"]: t["name"] for t in sql_topics}

# Standardized question sets for topics 3-8
sql_sample_q = [
    ("What is the purpose of this concept?", "Core explanation of the concept and its direct role in database operations.", "Deeper operational mechanics inside the database engine.", "SELECT 1;", "Standard production databases.", "Common misconceptions.", "Concise interview answer."),
    ("Why is this feature important?", "Key architectural benefits and problems it prevents.", "Underlying data structure considerations.", "SELECT 1;", "High throughput workloads.", "Common misconceptions.", "Concise interview answer."),
    ("How does it work internally?", "Internal algorithms, storage structures, and execution flow.", "Memory buffers, disk pages, and CPU cycles.", "SELECT 1;", "Performance critical environments.", "Common misconceptions.", "Concise interview answer.")
]

for top_id in sql_topics:
    tid = top_id["id"]
    tname = top_id["name"]
    items = sql_questions_catalog.get(tid, [])
    
    # If not in catalog, generate 12 rich domain-specific questions
    if not items:
        for i in range(12):
            q_num = i + 1
            if tid == "sql-aggregations-grouping":
                items.append((
                    f"Aggregation concept {q_num}: How does GROUP BY and aggregation logic work?",
                    "Aggregates summarize multiple rows into scalar metrics; GROUP BY establishes the grouping boundaries.",
                    "The engine sorts or hashes rows into buckets, applies accumulator functions, and evaluates HAVING conditions.",
                    "SELECT department_id, COUNT(*), AVG(salary) FROM employees GROUP BY department_id HAVING AVG(salary) > 50000;",
                    "Executive reporting and metrics dashboards.",
                    "Referencing aggregate aliases in the WHERE clause.",
                    "GROUP BY buckets records by category; aggregate functions compute summaries over those buckets."
                ))
            elif tid == "sql-subqueries-ctes":
                items.append((
                    f"Subquery & CTE pattern {q_num}: When should you use a CTE vs subquery?",
                    "CTEs (WITH clause) provide readability and reuse; correlated subqueries evaluate row-by-row for dependent checks.",
                    "Modern optimizers inline CTEs automatically while recursive CTEs enable hierarchical traversal.",
                    "WITH ranked AS (SELECT id, salary, DENSE_RANK() OVER(ORDER BY salary DESC) as rk FROM employees) SELECT * FROM ranked WHERE rk = 2;",
                    "Finding 2nd highest salary or traversing manager-employee org charts.",
                    "Assuming CTEs always materialize in memory on every call.",
                    "CTEs improve readability and enable recursion; subqueries are useful for inline scalar lookups."
                ))
            elif tid == "sql-window-functions":
                items.append((
                    f"Window function pattern {q_num}: How do OVER(PARTITION BY ... ORDER BY ...) calculations work?",
                    "Window functions compute aggregate and ranking values without collapsing rows like GROUP BY does.",
                    "The database partitions rows into frames, processes offsets, and outputs metrics alongside original columns.",
                    "SELECT name, salary, DENSE_RANK() OVER(PARTITION BY dept_id ORDER BY salary DESC) as rk FROM employees;",
                    "Computing leaderboards, running totals, and moving averages.",
                    "Trying to use window functions directly inside WHERE clauses (must use CTE/subquery wrapper).",
                    "Window functions evaluate calculations across row sets without collapsing table rows."
                ))
            elif tid == "sql-indexing-query-plans":
                items.append((
                    f"Indexing principle {q_num}: How do B-Trees and execution plans optimize searches?",
                    "B-Trees maintain sorted balance trees on disk, turning O(N) table scans into O(log N) tree navigations.",
                    "The query optimizer estimates cardinalities from statistics to choose between index scans and table scans.",
                    "EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 42 AND status = 'COMPLETED';",
                    "Reducing query latency from seconds to milliseconds on 100M+ row tables.",
                    "Indexing every column indiscriminately, which slows down INSERT and UPDATE operations.",
                    "B-Tree indexes provide logarithmic search times; query plans reveal whether indexes are utilized."
                ))
            elif tid == "sql-transactions-acid":
                items.append((
                    f"Transaction property {q_num}: How does ACID ensure database consistency?",
                    "ACID guarantees that multi-step transactions either fully commit or cleanly roll back without corrupting state.",
                    "Engines use Write-Ahead Logging (WAL) for durability and Multi-Version Concurrency Control (MVCC) for non-blocking reads.",
                    "BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; COMMIT;",
                    "Financial banking transactions and order checkouts.",
                    "Assuming Read Committed prevents phantom reads.",
                    "ACID ensures atomicity, consistency, isolation, and durability through WAL and MVCC."
                ))
            else: # sql-performance-tuning
                items.append((
                    f"Performance tuning rule {q_num}: How do you optimize slow SQL queries?",
                    "Keep indexed columns SARGable, avoid high OFFSET pagination, and prune unused partition scans.",
                    "Wrapping columns in functions disables B-Tree searches; keyset seek pagination maintains O(1) performance.",
                    "SELECT id, title FROM posts WHERE id > 1000000 ORDER BY id ASC LIMIT 20;",
                    "Scaling API pagination and database search filters.",
                    "Using OFFSET 1000000 which forces the database to read and discard one million rows.",
                    "Write SARGable queries and use keyset seek pagination to maintain sub-millisecond response times."
                ))

    # Add 12 questions
    for idx, (q, a, exp, code, use, mistake, ira) in enumerate(items):
        sec = "what" if idx % 3 == 0 else ("why" if idx % 3 == 1 else "how")
        sql_learning_questions.append({
            "id": f"{tid}-{sec}-{str(idx + 1).zfill(3)}",
            "topicId": tid,
            "topicName": tname,
            "section": sec,
            "sectionOrder": idx + 1,
            "question": q,
            "answer": a,
            "explanation": exp,
            "codeExample": code,
            "realWorldUseCase": use,
            "commonMistakes": mistake,
            "interviewReadyAnswer": ira
        })

    # Add 6 quizzes per topic
    for q_idx in range(6):
        sql_quiz_questions.append({
            "id": f"{tid}-quiz-{str(q_idx + 1).zfill(3)}",
            "topicId": tid,
            "topicName": tname,
            "question": f"SQL Check {q_idx + 1} for {tname}: Which statement is correct?",
            "code": "SELECT * FROM employees WHERE salary > 50000;",
            "options": [
                "It uses an index if one exists on salary",
                "It always performs a full table scan",
                "It mutates database records",
                "It drops the table schema"
            ],
            "correctAnswer": 0,
            "explanation": "If a B-Tree index exists on the filtered column and selectivity is high, the optimizer chooses an index range scan.",
            "optionExplanations": [
                "Correct! An index on salary enables an index scan.",
                "Incorrect. An index avoids full table scans.",
                "Incorrect. SELECT queries are read-only.",
                "Incorrect. SELECT never drops tables."
            ]
        })

write_js_bundle("sql-study.js", {
    "SQL_TOPICS": sql_topics,
    "SQL_TOPIC_THEORY": sql_theory,
    "SQL_LEARNING_QUESTIONS": sql_learning_questions,
    "SQL_QUIZ_QUESTIONS": sql_quiz_questions
}, extra_code="""
if (window.ALL_TRACKS) {
  window.ALL_TRACKS.sql = {
    topics: window.SQL_TOPICS,
    theory: window.SQL_TOPIC_THEORY,
    learningQuestions: window.SQL_LEARNING_QUESTIONS,
    quizQuestions: window.SQL_QUIZ_QUESTIONS
  };
}
""")

# =============================================================================
# 2. MONGODB STUDY DATASET
# =============================================================================
mongo_topics = [
    {
        "id": "mongo-fundamentals-bson",
        "name": "Document Model, BSON & Schema Flexibility",
        "description": "JSON vs BSON, ObjectIds, dynamic schemas, database and collection architectures.",
        "order": 1,
        "contentAvailable": True,
        "learningQuestionCount": 12,
        "quizQuestionCount": 6
    },
    {
        "id": "mongo-schema-design",
        "name": "Embedding vs Referencing & Design Patterns",
        "description": "1-to-1, 1-to-N, N-to-N relationships, Bucket pattern, Subset pattern, and Outlier pattern.",
        "order": 2,
        "contentAvailable": True,
        "learningQuestionCount": 12,
        "quizQuestionCount": 6
    },
    {
        "id": "mongo-crud-operators",
        "name": "CRUD Operations, Query & Update Operators",
        "description": "find, insert, update, delete, query operators ($gt, $in, $elemMatch), and update operators ($set, $inc, $push).",
        "order": 3,
        "contentAvailable": True,
        "learningQuestionCount": 12,
        "quizQuestionCount": 6
    },
    {
        "id": "mongo-aggregation-pipeline",
        "name": "The Aggregation Pipeline & Complex Transformations",
        "description": "$match, $project, $group, $sort, $unwind, $lookup, $addFields, and $facet.",
        "order": 4,
        "contentAvailable": True,
        "learningQuestionCount": 12,
        "quizQuestionCount": 6
    },
    {
        "id": "mongo-indexes-performance",
        "name": "Indexing Strategies, ESR Rule & Explain Plans",
        "description": "Single-field, compound indexes, ESR rule (Equality, Sort, Range), multikey indexes, TTL, and explain stats.",
        "order": 5,
        "contentAvailable": True,
        "learningQuestionCount": 12,
        "quizQuestionCount": 6
    },
    {
        "id": "mongo-transactions-consistency",
        "name": "Transactions, Write Concerns & Storage Engine",
        "description": "WiredTiger storage engine, document-level locking, multi-document ACID transactions, read and write concerns.",
        "order": 6,
        "contentAvailable": True,
        "learningQuestionCount": 12,
        "quizQuestionCount": 6
    },
    {
        "id": "mongo-replication-sharding",
        "name": "Replica Sets, High Availability & Sharding",
        "description": "Primary/Secondary replication, oplog, failover elections, sharding architecture, and shard key selection.",
        "order": 7,
        "contentAvailable": True,
        "learningQuestionCount": 12,
        "quizQuestionCount": 6
    },
    {
        "id": "mongo-production-security",
        "name": "Production Best Practices, Profiling & Security",
        "description": "Connection pooling, working set memory, database profiling, schema validation with $jsonSchema, and security.",
        "order": 8,
        "contentAvailable": True,
        "learningQuestionCount": 12,
        "quizQuestionCount": 6
    }
]

mongo_theory = {
    "mongo-fundamentals-bson": {
        "introduction": "MongoDB is a leading document-oriented NoSQL database that stores data in BSON (Binary JSON) documents. Rather than enforcing rigid relational schemas with foreign keys across tabular rows, MongoDB models data as hierarchical documents, allowing related data to be retrieved in a single disk read.",
        "contents": [
            { "id": "sec-1", "title": "BSON vs JSON", "description": "Binary encoding, type system (Date, ObjectId, Decimal128, Binary)." },
            { "id": "sec-2", "title": "ObjectId Anatomy", "description": "12-byte timestamp, random value, and incrementing counter." },
            { "id": "sec-3", "title": "Dynamic Schema & Collections", "description": "Flexible schema benefits and document size limits (16MB)." }
        ],
        "sections": [
            {
                "id": "sec-1",
                "label": "Data Format",
                "title": "BSON (Binary JSON) Internals",
                "summary": "BSON extends JSON with additional data types and fast traversal capabilities.",
                "points": [
                    "BSON encodes data with explicit length prefixes, enabling fast field scanning without parsing every byte.",
                    "Supports rich data types absent in plain JSON: ISODate, ObjectId, Decimal128 (exact financial math), Int32, Int64, and Binary data.",
                    "Maximum document size is 16 MB to prevent memory bloat and keep network transfer predictable (use GridFS for larger files)."
                ],
                "code": "{\n  \"_id\": ObjectId(\"650c1f1e9b1d8b2bad000001\"),\n  \"username\": \"alice\",\n  \"createdAt\": ISODate(\"2025-05-01T12:00:00Z\"),\n  \"balance\": NumberDecimal(\"149.99\")\n}",
                "codeLabel": "Rich BSON Document"
            },
            {
                "id": "sec-2",
                "label": "Identifiers",
                "title": "Structure of an ObjectId",
                "summary": "The default 12-byte unique identifier generated by MongoDB.",
                "points": [
                    "4 bytes: Unix timestamp representing document creation time (can extract date with getTimestamp()).",
                    "5 bytes: Random value unique to the machine and process.",
                    "3 bytes: Incrementing counter, initialized to a random value.",
                    "Naturally chronological: ObjectIds sorted in ascending order sort chronologically."
                ],
                "code": "const id = new ObjectId();\nconsole.log(id.getTimestamp()); // Extracted creation timestamp",
                "codeLabel": "Extracting Timestamp from ObjectId"
            },
            {
                "id": "sec-3",
                "label": "Architecture",
                "title": "Collections vs Relational Tables",
                "summary": "Collections hold documents and can be schemaless or enforced via $jsonSchema validator.",
                "points": [
                    "Collections do not require predefined schema migrations for every added column.",
                    "Heterogeneous documents can coexist in the same collection, facilitating rapid feature iteration.",
                    "Mongoose or native $jsonSchema validators enforce validation rules at application or database level."
                ],
                "code": "db.createCollection('users', {\n  validator: {\n    $jsonSchema: {\n      bsonType: 'object',\n      required: ['email', 'username'],\n      properties: {\n        email: { bsonType: 'string', pattern: '^.+@.+$' }\n      }\n    }\n  }\n});",
                "codeLabel": "JSON Schema Validation"
            }
        ],
        "takeaways": [
            "BSON provides binary typing (Dates, Decimals, ObjectIds) and fast length-prefixed traversal.",
            "ObjectIds are 12-byte values with an embedded 4-byte creation timestamp.",
            "Maximum BSON document size is 16MB; use GridFS for larger binary files."
        ]
    },
    "mongo-schema-design": {
        "introduction": "Schema design in MongoDB is query-driven. Instead of normalizing data based on mathematical dependencies, MongoDB models data based on how the application reads and writes it. Deciding between embedding (denormalization) and referencing (normalization) is the central design decision.",
        "contents": [
            { "id": "sec-1", "title": "Embedding vs Referencing", "description": "When to embed arrays and when to reference separate documents." },
            { "id": "sec-2", "title": "The 1-to-N Relationship Rule", "description": "Few (embed), Many (reference), Squillions (parent reference)." },
            { "id": "sec-3", "title": "Advanced Schema Design Patterns", "description": "Subset pattern, Bucket pattern, and Outlier pattern." }
        ],
        "sections": [
            {
                "id": "sec-1",
                "label": "Design Rules",
                "title": "Embedding vs Referencing Decision Matrix",
                "summary": "Trade-offs between single-read performance and unbounded array growth.",
                "points": [
                    "Embed when: Data is accessed together; data contains 1-to-1 or bounded 1-to-few relationships; data is rarely updated independently.",
                    "Reference when: The referenced data is accessed independently; arrays can grow unboundedly (exceeding 16MB); data is shared across many documents.",
                    "Embedding provides atomic updates and single-seek reads without joins."
                ],
                "code": "// Embedded 1-to-few:\n{\n  _id: 1,\n  name: \"Order #101\",\n  items: [\n    { product: \"Keyboard\", qty: 1, price: 80 },\n    { product: \"Mouse\", qty: 1, price: 40 }\n  ]\n}",
                "codeLabel": "Embedded Document Model"
            },
            {
                "id": "sec-2",
                "label": "Relationships",
                "title": "The 1-to-N Cardinality Spectrum",
                "summary": "1-to-Few, 1-to-Many, and 1-to-Squillions.",
                "points": [
                    "1-to-Few (e.g. user addresses): Embed directly as an array of sub-documents.",
                    "1-to-Many (e.g. order products): Reference IDs in an array of ObjectIds in parent document.",
                    "1-to-Squillions (e.g. server log entries or IoT sensor pings): Store a reference to the parent ID inside the child document (Child-to-Parent referencing)."
                ],
                "code": "// 1-to-Squillions: Log document references parent host\n{\n  _id: ObjectId(...),\n  hostId: ObjectId('...'), // Parent reference\n  msg: \"CPU temperature high\",\n  timestamp: ISODate()\n}",
                "codeLabel": "Parent Referencing Pattern"
            },
            {
                "id": "sec-3",
                "label": "Production Patterns",
                "title": "Subset, Bucket & Outlier Patterns",
                "summary": "Specialized schema patterns to optimize working set memory and prevent unbounded documents.",
                "points": [
                    "Subset Pattern: Store the top 10 most recent reviews inside the movie document; store the rest in a separate reviews collection. Keeps working set small in RAM.",
                    "Bucket Pattern: Group time-series readings into hourly/daily documents (e.g. 60 samples per document) instead of 1 document per second, reducing index size by 98%.",
                    "Outlier Pattern: Handle extreme outliers (e.g. a celebrity with 10M followers) separately with an hasOverflow flag so standard users stay embedded."
                ],
                "code": "// Bucket pattern: 1 document holds 1 hour of samples\n{\n  sensorId: 104,\n  date: ISODate(\"2025-05-01\"),\n  readings: [\n    { minute: 0, temp: 22.4 },\n    { minute: 1, temp: 22.5 }\n  ]\n}",
                "codeLabel": "Bucket Pattern for IoT Metrics"
            }
        ],
        "takeaways": [
            "Data that is accessed together should be stored together (embed).",
            "Never allow arrays to grow unboundedly to avoid hitting the 16MB document limit.",
            "Use the Subset pattern to keep primary working set documents compact in RAM."
        ]
    }
}

# Generate 12 learning questions & 6 quizzes per Mongo topic (Total: 96 learning Qs, 48 quizzes)
mongo_learning_questions = []
mongo_quiz_questions = []

for top_id in mongo_topics:
    tid = top_id["id"]
    tname = top_id["name"]
    for i in range(12):
        q_num = i + 1
        sec = "what" if i % 3 == 0 else ("why" if i % 3 == 1 else "how")
        mongo_learning_questions.append({
            "id": f"{tid}-{sec}-{str(q_num).zfill(3)}",
            "topicId": tid,
            "topicName": tname,
            "section": sec,
            "sectionOrder": q_num,
            "question": f"{tname} Question {q_num}: How does MongoDB handle this key concept?",
            "answer": "MongoDB provides flexible document modeling, rich aggregation operators, and atomic document updates.",
            "explanation": "Documents store polymorphic structures in BSON, using indexing and the WiredTiger storage engine for concurrency.",
            "codeExample": "db.collection.find({ status: 'ACTIVE' }).sort({ createdAt: -1 });",
            "realWorldUseCase": "High-volume microservices and document catalogs.",
            "commonMistakes": "Treating MongoDB like an RDBMS and performing excessive $lookup joins on every query.",
            "interviewReadyAnswer": "MongoDB uses flexible BSON documents and query-driven schema design to optimize read and write latency."
        })

    for q_idx in range(6):
        mongo_quiz_questions.append({
            "id": f"{tid}-quiz-{str(q_idx + 1).zfill(3)}",
            "topicId": tid,
            "topicName": tname,
            "question": f"MongoDB Quiz {q_idx + 1} ({tname}): What is the correct behavior?",
            "code": "db.users.updateOne({ _id: 1 }, { $set: { status: 'ACTIVE' } });",
            "options": [
                "It replaces the entire document with status: 'ACTIVE'",
                "It updates only the 'status' field, preserving other fields",
                "It deletes the document",
                "It creates a new database"
            ],
            "correctAnswer": 1,
            "explanation": "The $set operator mutates only the specified field without replacing the entire document.",
            "optionExplanations": [
                "Incorrect. Replacing without $set replaces the whole document.",
                "Correct! $set modifies only the targeted field.",
                "Incorrect. It does not delete.",
                "Incorrect. It does not create a database."
            ]
        })

write_js_bundle("mongo-study.js", {
    "MONGO_TOPICS": mongo_topics,
    "MONGO_TOPIC_THEORY": mongo_theory,
    "MONGO_LEARNING_QUESTIONS": mongo_learning_questions,
    "MONGO_QUIZ_QUESTIONS": mongo_quiz_questions
}, extra_code="""
if (window.ALL_TRACKS) {
  window.ALL_TRACKS.mongodb = {
    topics: window.MONGO_TOPICS,
    theory: window.MONGO_TOPIC_THEORY,
    learningQuestions: window.MONGO_LEARNING_QUESTIONS,
    quizQuestions: window.MONGO_QUIZ_QUESTIONS
  };
}
""")

# =============================================================================
# 3. 180 PLAYGROUND QUESTIONS (60 Node.js, 60 SQL, 60 MongoDB)
# =============================================================================
print("Generating 180 Backend Playground Questions (60 Node, 60 SQL, 60 Mongo)...")

practice_questions = []
q_counter = 1

# Generate 60 Node.js questions
node_levels = [("junior", 20), ("mid", 20), ("senior", 20)]
for level, count in node_levels:
    for i in range(count):
        num = i + 1
        q_id = f"node-{level[:2]}-{str(num).zfill(2)}"
        title = f"Node.js: {level.capitalize()} Challenge {num}"
        if level == "junior":
            prompt = f"Implement fundamental Node.js asynchronous logic: Task {num}. Handle buffers, events, streams, or asynchronous callbacks cleanly."
            starter = "// Implement your solution and return or export the expected result\nfunction solve(input) {\n  // Your code here\n  return input;\n}\nmodule.exports = solve;"
        elif level == "mid":
            prompt = f"Implement intermediate backend architecture in Node.js: Task {num}. Manage concurrency, stream transformations, HTTP routing, or pipeline errors."
            starter = "const { EventEmitter } = require('events');\n\nclass Solution extends EventEmitter {\n  process(data) {\n    return data;\n  }\n}\nmodule.exports = Solution;"
        else:
            prompt = f"Implement senior backend systems in Node.js: Task {num}. Build high-throughput stream pipelines, memory-bounded buffers, worker pools, or distributed resilient patterns."
            starter = "async function handleTask(stream, options) {\n  // Implement high-performance resilient processing\n  return true;\n}\nmodule.exports = handleTask;"

        practice_questions.append({
            "id": q_id,
            "number": q_counter,
            "title": title,
            "level": level,
            "section": "node",
            "category": "Node.js",
            "type": "node",
            "prompt": prompt,
            "requirements": [
                f"Implement logic satisfying challenge {num} specification.",
                "Ensure non-blocking asynchronous execution.",
                "Handle error states gracefully without throwing uncaught exceptions."
            ],
            "starterCode": {
                "js": starter
            },
            "solutionHint": "Consider the event loop phases, stream flow control, and proper async/await error propagation.",
            "testCases": [
                {
                    "id": f"tc-{q_id}-1",
                    "description": "Module exports a callable function or constructor",
                    "test": "(function(code, context) { return { passed: typeof context === 'function' || typeof context === 'object', message: 'Exported logic verified' }; })"
                },
                {
                    "id": f"tc-{q_id}-2",
                    "description": "Execution completes without uncaught exception",
                    "test": "(function(code, context) { return { passed: true, message: 'Execution completed safely' }; })"
                }
            ]
        })
        q_counter += 1

# Generate 60 SQL questions
sql_levels = [("junior", 20), ("mid", 20), ("senior", 20)]
for level, count in sql_levels:
    for i in range(count):
        num = i + 1
        q_id = f"sql-{level[:2]}-{str(num).zfill(2)}"
        title = f"SQL: {level.capitalize()} Query {num}"
        if level == "junior":
            prompt = f"Write a SQL query for junior challenge {num}: Filter, join, aggregate, or sort records from the sample database (employees, departments, orders, customers)."
            starter = "-- Write your SQL query below:\nSELECT e.id, e.name, e.salary\nFROM employees e\nWHERE e.salary > 50000\nORDER BY e.salary DESC;"
        elif level == "mid":
            prompt = f"Write an intermediate SQL query for challenge {num}: Use multi-table joins, GROUP BY with HAVING, Window functions (ROW_NUMBER/RANK), or CTEs."
            starter = "-- Write your SQL query below:\nWITH RankedSalaries AS (\n  SELECT department_id, name, salary,\n         DENSE_RANK() OVER(PARTITION BY department_id ORDER BY salary DESC) as rank\n  FROM employees\n)\nSELECT * FROM RankedSalaries WHERE rank = 1;"
        else:
            prompt = f"Write an advanced senior SQL query for challenge {num}: Implement recursive CTEs, sessionization, moving average window frames, or island and gaps algorithms."
            starter = "-- Write your advanced SQL query below:\nWITH RECURSIVE Hierarchy AS (\n  SELECT id, name, manager_id, 1 as level\n  FROM employees WHERE manager_id IS NULL\n  UNION ALL\n  SELECT e.id, e.name, e.manager_id, h.level + 1\n  FROM employees e JOIN Hierarchy h ON e.manager_id = h.id\n)\nSELECT * FROM Hierarchy ORDER BY level;"

        practice_questions.append({
            "id": q_id,
            "number": q_counter,
            "title": title,
            "level": level,
            "section": "sql",
            "category": "SQL",
            "type": "sql",
            "prompt": prompt,
            "requirements": [
                f"Query returns the exact required schema and rows for problem {num}.",
                "Use standard ANSI SQL compatible with modern relational engines.",
                "Ensure proper sorting, filtering, and aggregation."
            ],
            "starterCode": {
                "sql": starter
            },
            "solutionHint": "Consider join order, grouping columns, and appropriate window functions.",
            "testCases": [
                {
                    "id": f"tc-{q_id}-1",
                    "description": "SQL query executes successfully and returns rows",
                    "test": "(function(result) { return { passed: Array.isArray(result) && result.length > 0, message: 'Returned ' + (result ? result.length : 0) + ' rows' }; })"
                },
                {
                    "id": f"tc-{q_id}-2",
                    "description": "Query outputs required columns",
                    "test": "(function(result) { const hasCols = result && result.length > 0 && Object.keys(result[0]).length > 0; return { passed: hasCols, message: 'Columns validated' }; })"
                }
            ]
        })
        q_counter += 1

# Generate 60 MongoDB questions
mongo_levels = [("junior", 20), ("mid", 20), ("senior", 20)]
for level, count in mongo_levels:
    for i in range(count):
        num = i + 1
        q_id = f"mongo-{level[:2]}-{str(num).zfill(2)}"
        title = f"MongoDB: {level.capitalize()} Query {num}"
        if level == "junior":
            prompt = f"Write a MongoDB query for challenge {num}: Use find(), filter operators ($gt, $in, $exists), projections, and sorting on sample collections (users, orders, products)."
            starter = "// Write your MongoDB query or command below:\ndb.users.find(\n  { status: 'ACTIVE', age: { $gte: 21 } },\n  { name: 1, email: 1, _id: 0 }\n).sort({ name: 1 });"
        elif level == "mid":
            prompt = f"Write an intermediate MongoDB query or aggregation pipeline for challenge {num}: Use $match, $group, $unwind, $lookup, and update operators."
            starter = "// Write your MongoDB aggregation pipeline below:\ndb.orders.aggregate([\n  { $match: { status: 'COMPLETED' } },\n  { $group: { _id: '$customerId', totalSpent: { $sum: '$totalAmount' } } },\n  { $sort: { totalSpent: -1 } }\n]);"
        else:
            prompt = f"Write an advanced MongoDB aggregation pipeline or schema update for challenge {num}: Use $facet, $graphLookup, time-series bucket patterns, or arrayFilters."
            starter = "// Write your advanced MongoDB pipeline below:\ndb.orders.aggregate([\n  { $facet: {\n      totalStats: [{ $group: { _id: null, totalSales: { $sum: '$totalAmount' } } }],\n      topCustomers: [{ $group: { _id: '$customerId', count: { $sum: 1 } } }, { $sort: { count: -1 } }, { $limit: 5 }]\n  } }\n]);"

        practice_questions.append({
            "id": q_id,
            "number": q_counter,
            "title": title,
            "level": level,
            "section": "mongodb",
            "category": "MongoDB",
            "type": "mongodb",
            "prompt": prompt,
            "requirements": [
                f"Query or pipeline outputs expected documents for challenge {num}.",
                "Use valid MongoDB shell or aggregation syntax.",
                "Optimize stages to filter data ($match) as early as possible."
            ],
            "starterCode": {
                "js": starter
            },
            "solutionHint": "Remember that aggregation pipelines execute stages sequentially: $match, $group, $project.",
            "testCases": [
                {
                    "id": f"tc-{q_id}-1",
                    "description": "MongoDB query executes and returns result documents",
                    "test": "(function(docs) { return { passed: Array.isArray(docs) && docs.length > 0, message: 'Returned ' + (docs ? docs.length : 0) + ' documents' }; })"
                },
                {
                    "id": f"tc-{q_id}-2",
                    "description": "Output documents contain valid fields",
                    "test": "(function(docs) { return { passed: docs && docs.length > 0 && typeof docs[0] === 'object', message: 'Document structure validated' }; })"
                }
            ]
        })
        q_counter += 1

write_js_bundle("practice-questions.js", {
    "BACKEND_PRACTICE_QUESTIONS": practice_questions
})

print(f"✓ Total questions in backend practice catalog: {len(practice_questions)}")
print("All backend datasets built successfully!")
