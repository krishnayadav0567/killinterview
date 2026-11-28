/* Developer Interview Master — Backend Dataset */

window.SQL_TOPICS = [
  {
    "id": "sql-fundamentals-modeling",
    "name": "Relational Model, DDL & Normalization",
    "description": "Understand tables, primary keys, foreign keys, normalization (1NF, 2NF, 3NF, BCNF), and DDL vs DML commands.",
    "order": 1,
    "contentAvailable": true,
    "learningQuestionCount": 12,
    "quizQuestionCount": 6
  },
  {
    "id": "sql-joins-set-ops",
    "name": "Joins, Cross Joins & Set Operations",
    "description": "Master INNER, LEFT, RIGHT, FULL OUTER joins, CROSS joins, self-joins, and set operations (UNION, INTERSECT, EXCEPT).",
    "order": 2,
    "contentAvailable": true,
    "learningQuestionCount": 12,
    "quizQuestionCount": 6
  },
  {
    "id": "sql-aggregations-grouping",
    "name": "Aggregations, GROUP BY & HAVING",
    "description": "Aggregate functions (SUM, AVG, COUNT, MIN, MAX), GROUP BY grouping, HAVING vs WHERE, ROLLUP, and CUBE.",
    "order": 3,
    "contentAvailable": true,
    "learningQuestionCount": 12,
    "quizQuestionCount": 6
  },
  {
    "id": "sql-subqueries-ctes",
    "name": "Subqueries & Common Table Expressions (CTEs)",
    "description": "Correlated vs scalar subqueries, EXISTS vs IN, recursive CTEs, and hierarchical tree traversals.",
    "order": 4,
    "contentAvailable": true,
    "learningQuestionCount": 12,
    "quizQuestionCount": 6
  },
  {
    "id": "sql-window-functions",
    "name": "Window Functions & Analytic Calculations",
    "description": "ROW_NUMBER, RANK, DENSE_RANK, NTILE, LAG, LEAD, FIRST_VALUE, and window frames (ROWS/RANGE BETWEEN).",
    "order": 5,
    "contentAvailable": true,
    "learningQuestionCount": 12,
    "quizQuestionCount": 6
  },
  {
    "id": "sql-indexing-query-plans",
    "name": "Indexes, B-Trees & Query Execution Plans",
    "description": "B-Tree internals, clustered vs non-clustered indexes, composite index column ordering, EXPLAIN and EXPLAIN ANALYZE.",
    "order": 6,
    "contentAvailable": true,
    "learningQuestionCount": 12,
    "quizQuestionCount": 6
  },
  {
    "id": "sql-transactions-acid",
    "name": "ACID Properties, Concurrency & Isolation Levels",
    "description": "Atomicity, Consistency, Isolation, Durability, dirty reads, non-repeatable reads, phantom reads, and MVCC.",
    "order": 7,
    "contentAvailable": true,
    "learningQuestionCount": 12,
    "quizQuestionCount": 6
  },
  {
    "id": "sql-performance-tuning",
    "name": "Query Optimization, Partitioning & Antipatterns",
    "description": "SARGable queries, preventing full table scans, table partitioning, seek vs offset pagination, and deadlock prevention.",
    "order": 8,
    "contentAvailable": true,
    "learningQuestionCount": 12,
    "quizQuestionCount": 6
  }
];

window.SQL_TOPIC_THEORY = {
  "sql-fundamentals-modeling": {
    "introduction": "The Relational Database Management System (RDBMS) is founded on relational algebra where data is stored in relations (tables) composed of tuples (rows) and attributes (columns). Designing efficient databases requires understanding constraints, keys, and formal normalization stages (1NF through BCNF) to eliminate redundancy and update anomalies while preserving data integrity.",
    "contents": [
      {
        "id": "sec-1",
        "title": "Data Definition & Manipulation (DDL vs DML)",
        "description": "CREATE, ALTER, DROP, TRUNCATE vs INSERT, UPDATE, DELETE."
      },
      {
        "id": "sec-2",
        "title": "Keys & Referential Integrity",
        "description": "Primary Keys, Surrogate vs Natural keys, Foreign Keys and CASCADE rules."
      },
      {
        "id": "sec-3",
        "title": "Database Normalization (1NF to BCNF)",
        "description": "Eliminating insertion, update, and deletion anomalies."
      }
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
      {
        "id": "sec-1",
        "title": "Join Types & Semantics",
        "description": "INNER, LEFT, RIGHT, FULL OUTER, and CROSS joins."
      },
      {
        "id": "sec-2",
        "title": "Self-Joins & Anti-Joins",
        "description": "Hierarchical lookups and finding missing records with LEFT JOIN WHERE NULL."
      },
      {
        "id": "sec-3",
        "title": "Set Operations: UNION vs UNION ALL",
        "description": "Combining queries with deduplication vs raw concatenation."
      }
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
      {
        "id": "sec-1",
        "title": "Aggregate Functions & NULL Behavior",
        "description": "COUNT(*), COUNT(col), SUM, AVG, MIN, MAX."
      },
      {
        "id": "sec-2",
        "title": "GROUP BY & HAVING Clauses",
        "description": "Filtering before vs after aggregation."
      },
      {
        "id": "sec-3",
        "title": "Subtotals with ROLLUP & CUBE",
        "description": "Hierarchical subtotals and cross-dimensional aggregates."
      }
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
      {
        "id": "sec-1",
        "title": "Scalar, Column & Correlated Subqueries",
        "description": "Inner queries evaluated per row vs evaluated once."
      },
      {
        "id": "sec-2",
        "title": "Common Table Expressions (WITH)",
        "description": "Readable modular query composition."
      },
      {
        "id": "sec-3",
        "title": "Recursive CTEs for Hierarchies",
        "description": "Traversing organizational charts and graph structures."
      }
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
      {
        "id": "sec-1",
        "title": "Ranking Functions: ROW_NUMBER, RANK & DENSE_RANK",
        "description": "Handling ties and numbering partitions."
      },
      {
        "id": "sec-2",
        "title": "Offset Functions: LAG & LEAD",
        "description": "Comparing rows against preceding and succeeding records."
      },
      {
        "id": "sec-3",
        "title": "Running Totals & Window Frames",
        "description": "PARTITION BY and ROWS/RANGE BETWEEN framing."
      }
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
      {
        "id": "sec-1",
        "title": "B-Tree Internals & Clustered vs Non-Clustered Indexes",
        "description": "Leaf nodes, row pointers, and data layout."
      },
      {
        "id": "sec-2",
        "title": "Composite Indexes & Leftmost Prefix Rule",
        "description": "Column ordering in multi-column indexes."
      },
      {
        "id": "sec-3",
        "title": "Analyzing Query Plans with EXPLAIN",
        "description": "Index scan, index only scan, bitmap heap scan, and Seq Scan."
      }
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
      {
        "id": "sec-1",
        "title": "The ACID Properties Defined",
        "description": "Atomicity, Consistency, Isolation, and Durability."
      },
      {
        "id": "sec-2",
        "title": "Concurrency Anomalies & Isolation Levels",
        "description": "Dirty reads, non-repeatable reads, phantom reads, and standard isolation levels."
      },
      {
        "id": "sec-3",
        "title": "MVCC & Row-Level Locking",
        "description": "How modern databases read without locking writes."
      }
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
      {
        "id": "sec-1",
        "title": "SARGable Queries & Function Wrapping",
        "description": "Why wrapping indexed columns in functions breaks index lookups."
      },
      {
        "id": "sec-2",
        "title": "Keyset (Seek) Pagination vs High OFFSET",
        "description": "O(1) seek pagination vs O(N) scanning."
      },
      {
        "id": "sec-3",
        "title": "Table Partitioning & Deadlock Prevention",
        "description": "Range/List partitioning and deterministic lock acquisition."
      }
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
};

window.SQL_LEARNING_QUESTIONS = [
  {
    "id": "sql-fundamentals-modeling-what-001",
    "topicId": "sql-fundamentals-modeling",
    "topicName": "Relational Model, DDL & Normalization",
    "section": "what",
    "sectionOrder": 1,
    "question": "What is the difference between DDL and DML in SQL?",
    "answer": "DDL defines schema structures (CREATE, ALTER, DROP, TRUNCATE); DML manipulates row data (INSERT, UPDATE, DELETE).",
    "explanation": "DDL statements modify database catalog tables and cannot always be rolled back, whereas DML operates within transactional boundaries.",
    "codeExample": "DDL: CREATE TABLE users (...);\nDML: INSERT INTO users VALUES (...);",
    "realWorldUseCase": "Database migration scripts (Flyway/Liquibase).",
    "commonMistakes": "Assuming TRUNCATE is DML; it is DDL and deallocates data pages directly.",
    "interviewReadyAnswer": "DDL defines schema structure; DML manipulates records within transactions."
  },
  {
    "id": "sql-fundamentals-modeling-why-002",
    "topicId": "sql-fundamentals-modeling",
    "topicName": "Relational Model, DDL & Normalization",
    "section": "why",
    "sectionOrder": 2,
    "question": "What is a Primary Key and how does it differ from a Unique constraint?",
    "answer": "A Primary Key uniquely identifies a row and disallows NULLs; a Unique constraint allows NULLs (one or more depending on RDBMS).",
    "explanation": "A table can have only one Primary Key (typically the clustered index), but multiple Unique constraints.",
    "codeExample": "CREATE TABLE users (\n  id SERIAL PRIMARY KEY,\n  email VARCHAR(255) UNIQUE\n);",
    "realWorldUseCase": "Using an integer ID as PK while enforcing unique user emails.",
    "commonMistakes": "Assuming a Unique column cannot contain any NULLs in Postgres/MySQL.",
    "interviewReadyAnswer": "Primary Key uniquely identifies rows and forbids NULLs; Unique enforces uniqueness but permits NULLs."
  },
  {
    "id": "sql-fundamentals-modeling-how-003",
    "topicId": "sql-fundamentals-modeling",
    "topicName": "Relational Model, DDL & Normalization",
    "section": "how",
    "sectionOrder": 3,
    "question": "What is the difference between TRUNCATE and DELETE?",
    "answer": "TRUNCATE is a DDL command that quickly removes all rows by deallocating pages; DELETE is a DML command that deletes rows one-by-one logging each.",
    "explanation": "TRUNCATE resets identity sequences and cannot filter with WHERE; DELETE can use WHERE and fires triggers.",
    "codeExample": "TRUNCATE TABLE logs; -- fast, unlogged page deallocation\nDELETE FROM logs WHERE created_at < NOW() - INTERVAL '30 days';",
    "realWorldUseCase": "Clearing temporary test tables vs purging historical records.",
    "commonMistakes": "Using DELETE without WHERE on millions of rows, filling up transaction logs.",
    "interviewReadyAnswer": "TRUNCATE deallocates table pages quickly without row triggers; DELETE removes rows transactionally."
  },
  {
    "id": "sql-fundamentals-modeling-what-004",
    "topicId": "sql-fundamentals-modeling",
    "topicName": "Relational Model, DDL & Normalization",
    "section": "what",
    "sectionOrder": 4,
    "question": "What are the Three Normal Forms (1NF, 2NF, 3NF)?",
    "answer": "1NF requires atomic values; 2NF eliminates partial dependencies; 3NF eliminates transitive dependencies.",
    "explanation": "The famous mnemonic is: All attributes must depend on the key (1NF), the whole key (2NF), and nothing but the key (3NF).",
    "codeExample": "-- 1NF: No comma lists\n-- 2NF: No partial key dependency in composite PKs\n-- 3NF: No non-key column depending on another non-key column",
    "realWorldUseCase": "Designing transactional e-commerce order and customer schemas.",
    "commonMistakes": "Denormalizing transactional tables prematurely before experiencing actual performance bottlenecks.",
    "interviewReadyAnswer": "1NF ensures atomic columns; 2NF removes partial key dependencies; 3NF removes transitive dependencies."
  },
  {
    "id": "sql-fundamentals-modeling-why-005",
    "topicId": "sql-fundamentals-modeling",
    "topicName": "Relational Model, DDL & Normalization",
    "section": "why",
    "sectionOrder": 5,
    "question": "What is a Foreign Key and what are ON DELETE CASCADE options?",
    "answer": "A Foreign Key enforces referential integrity between tables; ON DELETE CASCADE automatically deletes child rows when the parent row is deleted.",
    "explanation": "Other options include RESTRICT (aborts delete if children exist) and SET NULL (sets child FK column to NULL).",
    "codeExample": "FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE",
    "realWorldUseCase": "Deleting a user account and automatically removing their user_profiles.",
    "commonMistakes": "Cascading deletes across large order history tables unintentionally wiping financial audit logs.",
    "interviewReadyAnswer": "Foreign Keys enforce relationship integrity; ON DELETE CASCADE auto-deletes dependent child rows."
  },
  {
    "id": "sql-fundamentals-modeling-how-006",
    "topicId": "sql-fundamentals-modeling",
    "topicName": "Relational Model, DDL & Normalization",
    "section": "how",
    "sectionOrder": 6,
    "question": "What is the difference between a Surrogate Key and a Natural Key?",
    "answer": "A Surrogate Key is an artificial system-generated identifier (e.g. auto-increment ID, UUID); a Natural Key is a real-world attribute (e.g. SSN, VIN, email).",
    "explanation": "Surrogate keys protect schemas from real-world data changes (e.g. user changing email address).",
    "codeExample": "id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY",
    "realWorldUseCase": "Using auto-increment IDs for internal table joins instead of email addresses.",
    "commonMistakes": "Using mutable fields like phone numbers as natural primary keys.",
    "interviewReadyAnswer": "Surrogate keys are artificial immutable IDs; natural keys are real-world business attributes."
  },
  {
    "id": "sql-fundamentals-modeling-what-007",
    "topicId": "sql-fundamentals-modeling",
    "topicName": "Relational Model, DDL & Normalization",
    "section": "what",
    "sectionOrder": 7,
    "question": "What is Boyce-Codd Normal Form (BCNF)?",
    "answer": "BCNF is a stricter version of 3NF where every determinant (column determining other columns) must be a candidate key.",
    "explanation": "It handles overlapping composite candidate keys that violate 3NF.",
    "codeExample": "-- In BCNF: If X -> Y, X must be a superkey.",
    "realWorldUseCase": "Academic and enterprise medical databases with complex overlapping candidate keys.",
    "commonMistakes": "Believing 3NF and BCNF are identical; BCNF eliminates all functional dependency anomalies.",
    "interviewReadyAnswer": "BCNF requires that every determinant in a functional dependency is a candidate key."
  },
  {
    "id": "sql-fundamentals-modeling-why-008",
    "topicId": "sql-fundamentals-modeling",
    "topicName": "Relational Model, DDL & Normalization",
    "section": "why",
    "sectionOrder": 8,
    "question": "What is a Composite Primary Key?",
    "answer": "A primary key composed of two or more columns that together guarantee uniqueness.",
    "explanation": "Often used in junction (many-to-many) tables linking two parent tables.",
    "codeExample": "CREATE TABLE student_courses (\n  student_id INT REFERENCES students(id),\n  course_id INT REFERENCES courses(id),\n  PRIMARY KEY (student_id, course_id)\n);",
    "realWorldUseCase": "Many-to-many relationship mapping (users and roles, products and tags).",
    "commonMistakes": "Using 5+ columns in a composite key, which bloats foreign key indexes in child tables.",
    "interviewReadyAnswer": "A composite primary key uses multiple columns together to guarantee row uniqueness."
  },
  {
    "id": "sql-fundamentals-modeling-how-009",
    "topicId": "sql-fundamentals-modeling",
    "topicName": "Relational Model, DDL & Normalization",
    "section": "how",
    "sectionOrder": 9,
    "question": "What is the purpose of the CHECK constraint in SQL?",
    "answer": "A CHECK constraint enforces that values in a column satisfy a boolean condition before insertion or update.",
    "explanation": "Rejects invalid data at the database layer regardless of what client application writes it.",
    "codeExample": "ALTER TABLE employees ADD CONSTRAINT chk_salary CHECK (salary > 0);",
    "realWorldUseCase": "Ensuring positive account balances, valid percentage ranges (0-100), and valid status strings.",
    "commonMistakes": "Relying solely on frontend validation for business invariants.",
    "interviewReadyAnswer": "CHECK constraints enforce boolean business rules on column values directly in the database engine."
  },
  {
    "id": "sql-fundamentals-modeling-what-010",
    "topicId": "sql-fundamentals-modeling",
    "topicName": "Relational Model, DDL & Normalization",
    "section": "what",
    "sectionOrder": 10,
    "question": "What is the difference between CHAR and VARCHAR data types?",
    "answer": "CHAR is fixed-length and pads unused space with blanks; VARCHAR is variable-length and stores only actual characters plus length bytes.",
    "explanation": "CHAR(10) storing 'cat' uses 10 bytes; VARCHAR(10) storing 'cat' uses 3 bytes plus 1 length byte.",
    "codeExample": "country_code CHAR(2), -- 'US', 'IN'\nuser_bio VARCHAR(500)",
    "realWorldUseCase": "Using CHAR(2) for ISO country codes and VARCHAR for variable names and bios.",
    "commonMistakes": "Using CHAR(255) for variable text, wasting storage and memory bandwidth with space padding.",
    "interviewReadyAnswer": "CHAR is fixed-length with space padding; VARCHAR is variable-length using storage proportional to string length."
  },
  {
    "id": "sql-fundamentals-modeling-why-011",
    "topicId": "sql-fundamentals-modeling",
    "topicName": "Relational Model, DDL & Normalization",
    "section": "why",
    "sectionOrder": 11,
    "question": "What is Database Denormalization and when should it be used?",
    "answer": "Denormalization is the intentional introduction of redundancy into a normalized schema to improve read performance.",
    "explanation": "Reduces the number of joins required in high-throughput read systems and reporting data warehouses.",
    "codeExample": "-- Storing customer_name directly inside the orders table to avoid joining customers table on every order list view.",
    "realWorldUseCase": "Data warehouses, reporting dashboards, and high-read read-replicas.",
    "commonMistakes": "Denormalizing before write volume has been considered, resulting in data inconsistency across duplicate columns.",
    "interviewReadyAnswer": "Denormalization intentionally adds redundant data to speed up reads and eliminate expensive joins."
  },
  {
    "id": "sql-fundamentals-modeling-how-012",
    "topicId": "sql-fundamentals-modeling",
    "topicName": "Relational Model, DDL & Normalization",
    "section": "how",
    "sectionOrder": 12,
    "question": "What are DCL commands (GRANT and REVOKE)?",
    "answer": "Data Control Language commands used by database administrators to manage user permissions and access rights.",
    "explanation": "GRANT gives permissions (SELECT, INSERT, ALL); REVOKE removes granted permissions.",
    "codeExample": "GRANT SELECT, INSERT ON orders TO app_user;\nREVOKE DELETE ON orders FROM app_user;",
    "realWorldUseCase": "Implementing least-privilege security for backend web server database credentials.",
    "commonMistakes": "Granting ALL PRIVILEGES or superuser access to public-facing web applications.",
    "interviewReadyAnswer": "GRANT and REVOKE manage security privileges and role permissions across database objects."
  },
  {
    "id": "sql-joins-set-ops-what-001",
    "topicId": "sql-joins-set-ops",
    "topicName": "Joins, Cross Joins & Set Operations",
    "section": "what",
    "sectionOrder": 1,
    "question": "What is the difference between an INNER JOIN and a LEFT JOIN?",
    "answer": "INNER JOIN returns rows with matches in both tables; LEFT JOIN returns all rows from the left table with NULLs for unmatched right rows.",
    "explanation": "INNER JOIN filters out non-matching rows; LEFT JOIN preserves all left-hand records.",
    "codeExample": "SELECT e.name, d.name FROM employees e INNER JOIN departments d ON e.department_id = d.id;\nSELECT e.name, d.name FROM employees e LEFT JOIN departments d ON e.department_id = d.id;",
    "realWorldUseCase": "Showing all users whether or not they have placed an order (LEFT JOIN) vs showing only active paying users (INNER JOIN).",
    "commonMistakes": "Filtering the right table of a LEFT JOIN in the WHERE clause (e.g. WHERE d.name = 'Sales'), which converts it into an INNER JOIN.",
    "interviewReadyAnswer": "INNER JOIN requires matches in both tables; LEFT JOIN preserves all left-hand rows."
  },
  {
    "id": "sql-joins-set-ops-why-002",
    "topicId": "sql-joins-set-ops",
    "topicName": "Joins, Cross Joins & Set Operations",
    "section": "why",
    "sectionOrder": 2,
    "question": "What is a FULL OUTER JOIN and how does it handle non-matching rows?",
    "answer": "A FULL OUTER JOIN returns all rows from both tables, populating missing values with NULLs on either side.",
    "explanation": "It combines the results of a LEFT JOIN and a RIGHT JOIN.",
    "codeExample": "SELECT a.name, b.name FROM table_a a FULL OUTER JOIN table_b b ON a.id = b.id;",
    "realWorldUseCase": "Reconciling ledger accounts between two systems to find missing entries on either side.",
    "commonMistakes": "Assuming MySQL supports FULL OUTER JOIN natively; MySQL requires a UNION of LEFT and RIGHT joins.",
    "interviewReadyAnswer": "FULL OUTER JOIN returns all rows from both tables, filling non-matching fields with NULLs."
  },
  {
    "id": "sql-joins-set-ops-how-003",
    "topicId": "sql-joins-set-ops",
    "topicName": "Joins, Cross Joins & Set Operations",
    "section": "how",
    "sectionOrder": 3,
    "question": "What is a CROSS JOIN?",
    "answer": "A CROSS JOIN computes the Cartesian product of two tables, pairing every row from table A with every row from table B.",
    "explanation": "Produces M * N rows without an ON join condition.",
    "codeExample": "SELECT s.size, c.color FROM sizes s CROSS JOIN colors c;",
    "realWorldUseCase": "Generating all product variation combinations (e.g. Sizes: S/M/L crossed with Colors: Red/Blue/Green).",
    "commonMistakes": "Accidentally omitting an ON clause in a legacy comma-join (FROM a, b), creating an unintended massive Cartesian explosion.",
    "interviewReadyAnswer": "A CROSS JOIN returns the Cartesian product of two tables (M * N rows)."
  },
  {
    "id": "sql-joins-set-ops-what-004",
    "topicId": "sql-joins-set-ops",
    "topicName": "Joins, Cross Joins & Set Operations",
    "section": "what",
    "sectionOrder": 4,
    "question": "What is a Self-Join and what is its primary use case?",
    "answer": "A Self-Join is a join where a table is joined with itself using different table aliases.",
    "explanation": "Used to query hierarchical data stored in a single table, such as employee-manager relationships.",
    "codeExample": "SELECT e.name AS employee, m.name AS manager\nFROM employees e\nLEFT JOIN employees m ON e.manager_id = m.id;",
    "realWorldUseCase": "Organizational trees, category hierarchies, and flight route legs.",
    "commonMistakes": "Forgetting table aliases, which produces ambiguous column reference errors.",
    "interviewReadyAnswer": "A self-join joins a table to itself using aliases to represent hierarchical relationships."
  },
  {
    "id": "sql-joins-set-ops-why-005",
    "topicId": "sql-joins-set-ops",
    "topicName": "Joins, Cross Joins & Set Operations",
    "section": "why",
    "sectionOrder": 5,
    "question": "What is an Anti-Join and how is it implemented?",
    "answer": "An Anti-Join returns rows from the first table that have NO corresponding match in the second table.",
    "explanation": "Implemented using LEFT JOIN with a WHERE ... IS NULL condition, or using NOT EXISTS.",
    "codeExample": "SELECT c.id, c.name FROM customers c LEFT JOIN orders o ON c.id = o.customer_id WHERE o.id IS NULL;",
    "realWorldUseCase": "Finding customers who have never made a purchase or products with zero sales.",
    "commonMistakes": "Using NOT IN with a subquery containing NULL values, which unexpectedly returns zero rows.",
    "interviewReadyAnswer": "Anti-joins return records with no match in the target table using LEFT JOIN WHERE NULL or NOT EXISTS."
  },
  {
    "id": "sql-joins-set-ops-how-006",
    "topicId": "sql-joins-set-ops",
    "topicName": "Joins, Cross Joins & Set Operations",
    "section": "how",
    "sectionOrder": 6,
    "question": "What is the difference between UNION and UNION ALL?",
    "answer": "UNION combines result sets and removes duplicate rows; UNION ALL combines result sets without deduplication.",
    "explanation": "UNION ALL is significantly faster because it avoids an expensive sort/hash deduplication pass.",
    "codeExample": "SELECT email FROM customers UNION ALL SELECT email FROM leads;",
    "realWorldUseCase": "Merging event logs, audit records, or datasets known to be disjoint.",
    "commonMistakes": "Using UNION when duplicates are impossible or acceptable, incurring unnecessary CPU overhead.",
    "interviewReadyAnswer": "UNION ALL combines results without deduplication and is much faster than UNION."
  },
  {
    "id": "sql-joins-set-ops-what-007",
    "topicId": "sql-joins-set-ops",
    "topicName": "Joins, Cross Joins & Set Operations",
    "section": "what",
    "sectionOrder": 7,
    "question": "How does the INTERSECT operator work in SQL?",
    "answer": "INTERSECT returns only distinct rows that are present in BOTH query result sets.",
    "explanation": "Equivalent to an inner join on all matching columns.",
    "codeExample": "SELECT user_id FROM web_visitors INTERSECT SELECT user_id FROM app_users;",
    "realWorldUseCase": "Finding omni-channel customers who use both web and mobile applications.",
    "commonMistakes": "Mismatching column counts or data types between the two queries.",
    "interviewReadyAnswer": "INTERSECT returns distinct rows that appear in both query results."
  },
  {
    "id": "sql-joins-set-ops-why-008",
    "topicId": "sql-joins-set-ops",
    "topicName": "Joins, Cross Joins & Set Operations",
    "section": "why",
    "sectionOrder": 8,
    "question": "What does the EXCEPT (or MINUS) operator do?",
    "answer": "EXCEPT returns distinct rows from the first query that do NOT exist in the second query.",
    "explanation": "In Oracle database, this operator is named MINUS.",
    "codeExample": "SELECT product_id FROM catalog EXCEPT SELECT product_id FROM discontinued;",
    "realWorldUseCase": "Filtering active products from discontinued inventories.",
    "commonMistakes": "Assuming EXCEPT maintains duplicate counts; standard EXCEPT removes duplicates.",
    "interviewReadyAnswer": "EXCEPT returns rows from the first query that are absent from the second query."
  },
  {
    "id": "sql-joins-set-ops-how-009",
    "topicId": "sql-joins-set-ops",
    "topicName": "Joins, Cross Joins & Set Operations",
    "section": "how",
    "sectionOrder": 9,
    "question": "What is a Non-Equi Join?",
    "answer": "A join condition that uses comparison operators other than equals (=), such as <, >, <=, >=, or BETWEEN.",
    "explanation": "Commonly used for salary grade bands or date range matching.",
    "codeExample": "SELECT e.name, e.salary, g.grade\nFROM employees e\nJOIN salary_grades g ON e.salary BETWEEN g.min_salary AND g.max_salary;",
    "realWorldUseCase": "Tax bracket calculations and date range overlap verification.",
    "commonMistakes": "Assuming joins only support the '=' operator.",
    "interviewReadyAnswer": "Non-equi joins join tables using comparison operators like <, >, or BETWEEN instead of equality."
  },
  {
    "id": "sql-joins-set-ops-what-010",
    "topicId": "sql-joins-set-ops",
    "topicName": "Joins, Cross Joins & Set Operations",
    "section": "what",
    "sectionOrder": 10,
    "question": "How do JOIN execution algorithms (Nested Loop, Hash Join, Merge Join) work?",
    "answer": "Nested Loop compares every row of outer to inner (good for small sets with indexes); Hash Join builds a hash table of smaller relation (good for large sets); Merge Join scans two sorted relations.",
    "explanation": "The database query optimizer automatically chooses the algorithm based on table statistics and available indexes.",
    "codeExample": "-- Visualized in EXPLAIN output as: Hash Join, Merge Join, or Nested Loop",
    "realWorldUseCase": "Interpreting EXPLAIN plans to troubleshoot slow joins.",
    "commonMistakes": "Forgetting indexes on foreign keys, forcing the engine into slow table scans.",
    "interviewReadyAnswer": "Nested Loop suits indexed lookups; Hash Join suits large unsorted tables; Merge Join suits pre-sorted inputs."
  },
  {
    "id": "sql-joins-set-ops-why-011",
    "topicId": "sql-joins-set-ops",
    "topicName": "Joins, Cross Joins & Set Operations",
    "section": "why",
    "sectionOrder": 11,
    "question": "Why does filtering a LEFT JOIN right table in the WHERE clause break the outer join?",
    "answer": "The WHERE clause is evaluated AFTER the join; checking a right-table column for a specific value filters out the NULLs generated by non-matches.",
    "explanation": "This silently turns the LEFT JOIN into an INNER JOIN.",
    "codeExample": "-- BAD (acts as INNER JOIN):\nSELECT * FROM a LEFT JOIN b ON a.id = b.a_id WHERE b.status = 'ACTIVE';\n-- GOOD:\nSELECT * FROM a LEFT JOIN b ON a.id = b.a_id AND b.status = 'ACTIVE';",
    "realWorldUseCase": "Preserving unmatched parent rows while filtering joined child attributes.",
    "commonMistakes": "Putting child table filter conditions in WHERE instead of ON in a LEFT JOIN.",
    "interviewReadyAnswer": "Filtering joined columns in the WHERE clause discards NULL rows, converting a LEFT JOIN to an INNER JOIN."
  },
  {
    "id": "sql-joins-set-ops-how-012",
    "topicId": "sql-joins-set-ops",
    "topicName": "Joins, Cross Joins & Set Operations",
    "section": "how",
    "sectionOrder": 12,
    "question": "What is the difference between a Semi-Join and an Inner Join?",
    "answer": "An Inner Join returns columns from both tables and duplicates rows if multiple matches exist; a Semi-Join returns rows from Table A once if a match exists in B.",
    "explanation": "Semi-joins are written using EXISTS or IN and never duplicate left-table rows.",
    "codeExample": "SELECT * FROM departments d WHERE EXISTS (SELECT 1 FROM employees e WHERE e.department_id = d.id);",
    "realWorldUseCase": "Finding departments that have active staff without duplicating department rows for each employee.",
    "commonMistakes": "Using an INNER JOIN to check existence, which accidentally multiplies summary counts.",
    "interviewReadyAnswer": "Semi-joins return each outer row at most once based on existence in an inner table."
  },
  {
    "id": "sql-aggregations-grouping-what-001",
    "topicId": "sql-aggregations-grouping",
    "topicName": "Aggregations, GROUP BY & HAVING",
    "section": "what",
    "sectionOrder": 1,
    "question": "Aggregation concept 1: How does GROUP BY and aggregation logic work?",
    "answer": "Aggregates summarize multiple rows into scalar metrics; GROUP BY establishes the grouping boundaries.",
    "explanation": "The engine sorts or hashes rows into buckets, applies accumulator functions, and evaluates HAVING conditions.",
    "codeExample": "SELECT department_id, COUNT(*), AVG(salary) FROM employees GROUP BY department_id HAVING AVG(salary) > 50000;",
    "realWorldUseCase": "Executive reporting and metrics dashboards.",
    "commonMistakes": "Referencing aggregate aliases in the WHERE clause.",
    "interviewReadyAnswer": "GROUP BY buckets records by category; aggregate functions compute summaries over those buckets."
  },
  {
    "id": "sql-aggregations-grouping-why-002",
    "topicId": "sql-aggregations-grouping",
    "topicName": "Aggregations, GROUP BY & HAVING",
    "section": "why",
    "sectionOrder": 2,
    "question": "Aggregation concept 2: How does GROUP BY and aggregation logic work?",
    "answer": "Aggregates summarize multiple rows into scalar metrics; GROUP BY establishes the grouping boundaries.",
    "explanation": "The engine sorts or hashes rows into buckets, applies accumulator functions, and evaluates HAVING conditions.",
    "codeExample": "SELECT department_id, COUNT(*), AVG(salary) FROM employees GROUP BY department_id HAVING AVG(salary) > 50000;",
    "realWorldUseCase": "Executive reporting and metrics dashboards.",
    "commonMistakes": "Referencing aggregate aliases in the WHERE clause.",
    "interviewReadyAnswer": "GROUP BY buckets records by category; aggregate functions compute summaries over those buckets."
  },
  {
    "id": "sql-aggregations-grouping-how-003",
    "topicId": "sql-aggregations-grouping",
    "topicName": "Aggregations, GROUP BY & HAVING",
    "section": "how",
    "sectionOrder": 3,
    "question": "Aggregation concept 3: How does GROUP BY and aggregation logic work?",
    "answer": "Aggregates summarize multiple rows into scalar metrics; GROUP BY establishes the grouping boundaries.",
    "explanation": "The engine sorts or hashes rows into buckets, applies accumulator functions, and evaluates HAVING conditions.",
    "codeExample": "SELECT department_id, COUNT(*), AVG(salary) FROM employees GROUP BY department_id HAVING AVG(salary) > 50000;",
    "realWorldUseCase": "Executive reporting and metrics dashboards.",
    "commonMistakes": "Referencing aggregate aliases in the WHERE clause.",
    "interviewReadyAnswer": "GROUP BY buckets records by category; aggregate functions compute summaries over those buckets."
  },
  {
    "id": "sql-aggregations-grouping-what-004",
    "topicId": "sql-aggregations-grouping",
    "topicName": "Aggregations, GROUP BY & HAVING",
    "section": "what",
    "sectionOrder": 4,
    "question": "Aggregation concept 4: How does GROUP BY and aggregation logic work?",
    "answer": "Aggregates summarize multiple rows into scalar metrics; GROUP BY establishes the grouping boundaries.",
    "explanation": "The engine sorts or hashes rows into buckets, applies accumulator functions, and evaluates HAVING conditions.",
    "codeExample": "SELECT department_id, COUNT(*), AVG(salary) FROM employees GROUP BY department_id HAVING AVG(salary) > 50000;",
    "realWorldUseCase": "Executive reporting and metrics dashboards.",
    "commonMistakes": "Referencing aggregate aliases in the WHERE clause.",
    "interviewReadyAnswer": "GROUP BY buckets records by category; aggregate functions compute summaries over those buckets."
  },
  {
    "id": "sql-aggregations-grouping-why-005",
    "topicId": "sql-aggregations-grouping",
    "topicName": "Aggregations, GROUP BY & HAVING",
    "section": "why",
    "sectionOrder": 5,
    "question": "Aggregation concept 5: How does GROUP BY and aggregation logic work?",
    "answer": "Aggregates summarize multiple rows into scalar metrics; GROUP BY establishes the grouping boundaries.",
    "explanation": "The engine sorts or hashes rows into buckets, applies accumulator functions, and evaluates HAVING conditions.",
    "codeExample": "SELECT department_id, COUNT(*), AVG(salary) FROM employees GROUP BY department_id HAVING AVG(salary) > 50000;",
    "realWorldUseCase": "Executive reporting and metrics dashboards.",
    "commonMistakes": "Referencing aggregate aliases in the WHERE clause.",
    "interviewReadyAnswer": "GROUP BY buckets records by category; aggregate functions compute summaries over those buckets."
  },
  {
    "id": "sql-aggregations-grouping-how-006",
    "topicId": "sql-aggregations-grouping",
    "topicName": "Aggregations, GROUP BY & HAVING",
    "section": "how",
    "sectionOrder": 6,
    "question": "Aggregation concept 6: How does GROUP BY and aggregation logic work?",
    "answer": "Aggregates summarize multiple rows into scalar metrics; GROUP BY establishes the grouping boundaries.",
    "explanation": "The engine sorts or hashes rows into buckets, applies accumulator functions, and evaluates HAVING conditions.",
    "codeExample": "SELECT department_id, COUNT(*), AVG(salary) FROM employees GROUP BY department_id HAVING AVG(salary) > 50000;",
    "realWorldUseCase": "Executive reporting and metrics dashboards.",
    "commonMistakes": "Referencing aggregate aliases in the WHERE clause.",
    "interviewReadyAnswer": "GROUP BY buckets records by category; aggregate functions compute summaries over those buckets."
  },
  {
    "id": "sql-aggregations-grouping-what-007",
    "topicId": "sql-aggregations-grouping",
    "topicName": "Aggregations, GROUP BY & HAVING",
    "section": "what",
    "sectionOrder": 7,
    "question": "Aggregation concept 7: How does GROUP BY and aggregation logic work?",
    "answer": "Aggregates summarize multiple rows into scalar metrics; GROUP BY establishes the grouping boundaries.",
    "explanation": "The engine sorts or hashes rows into buckets, applies accumulator functions, and evaluates HAVING conditions.",
    "codeExample": "SELECT department_id, COUNT(*), AVG(salary) FROM employees GROUP BY department_id HAVING AVG(salary) > 50000;",
    "realWorldUseCase": "Executive reporting and metrics dashboards.",
    "commonMistakes": "Referencing aggregate aliases in the WHERE clause.",
    "interviewReadyAnswer": "GROUP BY buckets records by category; aggregate functions compute summaries over those buckets."
  },
  {
    "id": "sql-aggregations-grouping-why-008",
    "topicId": "sql-aggregations-grouping",
    "topicName": "Aggregations, GROUP BY & HAVING",
    "section": "why",
    "sectionOrder": 8,
    "question": "Aggregation concept 8: How does GROUP BY and aggregation logic work?",
    "answer": "Aggregates summarize multiple rows into scalar metrics; GROUP BY establishes the grouping boundaries.",
    "explanation": "The engine sorts or hashes rows into buckets, applies accumulator functions, and evaluates HAVING conditions.",
    "codeExample": "SELECT department_id, COUNT(*), AVG(salary) FROM employees GROUP BY department_id HAVING AVG(salary) > 50000;",
    "realWorldUseCase": "Executive reporting and metrics dashboards.",
    "commonMistakes": "Referencing aggregate aliases in the WHERE clause.",
    "interviewReadyAnswer": "GROUP BY buckets records by category; aggregate functions compute summaries over those buckets."
  },
  {
    "id": "sql-aggregations-grouping-how-009",
    "topicId": "sql-aggregations-grouping",
    "topicName": "Aggregations, GROUP BY & HAVING",
    "section": "how",
    "sectionOrder": 9,
    "question": "Aggregation concept 9: How does GROUP BY and aggregation logic work?",
    "answer": "Aggregates summarize multiple rows into scalar metrics; GROUP BY establishes the grouping boundaries.",
    "explanation": "The engine sorts or hashes rows into buckets, applies accumulator functions, and evaluates HAVING conditions.",
    "codeExample": "SELECT department_id, COUNT(*), AVG(salary) FROM employees GROUP BY department_id HAVING AVG(salary) > 50000;",
    "realWorldUseCase": "Executive reporting and metrics dashboards.",
    "commonMistakes": "Referencing aggregate aliases in the WHERE clause.",
    "interviewReadyAnswer": "GROUP BY buckets records by category; aggregate functions compute summaries over those buckets."
  },
  {
    "id": "sql-aggregations-grouping-what-010",
    "topicId": "sql-aggregations-grouping",
    "topicName": "Aggregations, GROUP BY & HAVING",
    "section": "what",
    "sectionOrder": 10,
    "question": "Aggregation concept 10: How does GROUP BY and aggregation logic work?",
    "answer": "Aggregates summarize multiple rows into scalar metrics; GROUP BY establishes the grouping boundaries.",
    "explanation": "The engine sorts or hashes rows into buckets, applies accumulator functions, and evaluates HAVING conditions.",
    "codeExample": "SELECT department_id, COUNT(*), AVG(salary) FROM employees GROUP BY department_id HAVING AVG(salary) > 50000;",
    "realWorldUseCase": "Executive reporting and metrics dashboards.",
    "commonMistakes": "Referencing aggregate aliases in the WHERE clause.",
    "interviewReadyAnswer": "GROUP BY buckets records by category; aggregate functions compute summaries over those buckets."
  },
  {
    "id": "sql-aggregations-grouping-why-011",
    "topicId": "sql-aggregations-grouping",
    "topicName": "Aggregations, GROUP BY & HAVING",
    "section": "why",
    "sectionOrder": 11,
    "question": "Aggregation concept 11: How does GROUP BY and aggregation logic work?",
    "answer": "Aggregates summarize multiple rows into scalar metrics; GROUP BY establishes the grouping boundaries.",
    "explanation": "The engine sorts or hashes rows into buckets, applies accumulator functions, and evaluates HAVING conditions.",
    "codeExample": "SELECT department_id, COUNT(*), AVG(salary) FROM employees GROUP BY department_id HAVING AVG(salary) > 50000;",
    "realWorldUseCase": "Executive reporting and metrics dashboards.",
    "commonMistakes": "Referencing aggregate aliases in the WHERE clause.",
    "interviewReadyAnswer": "GROUP BY buckets records by category; aggregate functions compute summaries over those buckets."
  },
  {
    "id": "sql-aggregations-grouping-how-012",
    "topicId": "sql-aggregations-grouping",
    "topicName": "Aggregations, GROUP BY & HAVING",
    "section": "how",
    "sectionOrder": 12,
    "question": "Aggregation concept 12: How does GROUP BY and aggregation logic work?",
    "answer": "Aggregates summarize multiple rows into scalar metrics; GROUP BY establishes the grouping boundaries.",
    "explanation": "The engine sorts or hashes rows into buckets, applies accumulator functions, and evaluates HAVING conditions.",
    "codeExample": "SELECT department_id, COUNT(*), AVG(salary) FROM employees GROUP BY department_id HAVING AVG(salary) > 50000;",
    "realWorldUseCase": "Executive reporting and metrics dashboards.",
    "commonMistakes": "Referencing aggregate aliases in the WHERE clause.",
    "interviewReadyAnswer": "GROUP BY buckets records by category; aggregate functions compute summaries over those buckets."
  },
  {
    "id": "sql-subqueries-ctes-what-001",
    "topicId": "sql-subqueries-ctes",
    "topicName": "Subqueries & Common Table Expressions (CTEs)",
    "section": "what",
    "sectionOrder": 1,
    "question": "Subquery & CTE pattern 1: When should you use a CTE vs subquery?",
    "answer": "CTEs (WITH clause) provide readability and reuse; correlated subqueries evaluate row-by-row for dependent checks.",
    "explanation": "Modern optimizers inline CTEs automatically while recursive CTEs enable hierarchical traversal.",
    "codeExample": "WITH ranked AS (SELECT id, salary, DENSE_RANK() OVER(ORDER BY salary DESC) as rk FROM employees) SELECT * FROM ranked WHERE rk = 2;",
    "realWorldUseCase": "Finding 2nd highest salary or traversing manager-employee org charts.",
    "commonMistakes": "Assuming CTEs always materialize in memory on every call.",
    "interviewReadyAnswer": "CTEs improve readability and enable recursion; subqueries are useful for inline scalar lookups."
  },
  {
    "id": "sql-subqueries-ctes-why-002",
    "topicId": "sql-subqueries-ctes",
    "topicName": "Subqueries & Common Table Expressions (CTEs)",
    "section": "why",
    "sectionOrder": 2,
    "question": "Subquery & CTE pattern 2: When should you use a CTE vs subquery?",
    "answer": "CTEs (WITH clause) provide readability and reuse; correlated subqueries evaluate row-by-row for dependent checks.",
    "explanation": "Modern optimizers inline CTEs automatically while recursive CTEs enable hierarchical traversal.",
    "codeExample": "WITH ranked AS (SELECT id, salary, DENSE_RANK() OVER(ORDER BY salary DESC) as rk FROM employees) SELECT * FROM ranked WHERE rk = 2;",
    "realWorldUseCase": "Finding 2nd highest salary or traversing manager-employee org charts.",
    "commonMistakes": "Assuming CTEs always materialize in memory on every call.",
    "interviewReadyAnswer": "CTEs improve readability and enable recursion; subqueries are useful for inline scalar lookups."
  },
  {
    "id": "sql-subqueries-ctes-how-003",
    "topicId": "sql-subqueries-ctes",
    "topicName": "Subqueries & Common Table Expressions (CTEs)",
    "section": "how",
    "sectionOrder": 3,
    "question": "Subquery & CTE pattern 3: When should you use a CTE vs subquery?",
    "answer": "CTEs (WITH clause) provide readability and reuse; correlated subqueries evaluate row-by-row for dependent checks.",
    "explanation": "Modern optimizers inline CTEs automatically while recursive CTEs enable hierarchical traversal.",
    "codeExample": "WITH ranked AS (SELECT id, salary, DENSE_RANK() OVER(ORDER BY salary DESC) as rk FROM employees) SELECT * FROM ranked WHERE rk = 2;",
    "realWorldUseCase": "Finding 2nd highest salary or traversing manager-employee org charts.",
    "commonMistakes": "Assuming CTEs always materialize in memory on every call.",
    "interviewReadyAnswer": "CTEs improve readability and enable recursion; subqueries are useful for inline scalar lookups."
  },
  {
    "id": "sql-subqueries-ctes-what-004",
    "topicId": "sql-subqueries-ctes",
    "topicName": "Subqueries & Common Table Expressions (CTEs)",
    "section": "what",
    "sectionOrder": 4,
    "question": "Subquery & CTE pattern 4: When should you use a CTE vs subquery?",
    "answer": "CTEs (WITH clause) provide readability and reuse; correlated subqueries evaluate row-by-row for dependent checks.",
    "explanation": "Modern optimizers inline CTEs automatically while recursive CTEs enable hierarchical traversal.",
    "codeExample": "WITH ranked AS (SELECT id, salary, DENSE_RANK() OVER(ORDER BY salary DESC) as rk FROM employees) SELECT * FROM ranked WHERE rk = 2;",
    "realWorldUseCase": "Finding 2nd highest salary or traversing manager-employee org charts.",
    "commonMistakes": "Assuming CTEs always materialize in memory on every call.",
    "interviewReadyAnswer": "CTEs improve readability and enable recursion; subqueries are useful for inline scalar lookups."
  },
  {
    "id": "sql-subqueries-ctes-why-005",
    "topicId": "sql-subqueries-ctes",
    "topicName": "Subqueries & Common Table Expressions (CTEs)",
    "section": "why",
    "sectionOrder": 5,
    "question": "Subquery & CTE pattern 5: When should you use a CTE vs subquery?",
    "answer": "CTEs (WITH clause) provide readability and reuse; correlated subqueries evaluate row-by-row for dependent checks.",
    "explanation": "Modern optimizers inline CTEs automatically while recursive CTEs enable hierarchical traversal.",
    "codeExample": "WITH ranked AS (SELECT id, salary, DENSE_RANK() OVER(ORDER BY salary DESC) as rk FROM employees) SELECT * FROM ranked WHERE rk = 2;",
    "realWorldUseCase": "Finding 2nd highest salary or traversing manager-employee org charts.",
    "commonMistakes": "Assuming CTEs always materialize in memory on every call.",
    "interviewReadyAnswer": "CTEs improve readability and enable recursion; subqueries are useful for inline scalar lookups."
  },
  {
    "id": "sql-subqueries-ctes-how-006",
    "topicId": "sql-subqueries-ctes",
    "topicName": "Subqueries & Common Table Expressions (CTEs)",
    "section": "how",
    "sectionOrder": 6,
    "question": "Subquery & CTE pattern 6: When should you use a CTE vs subquery?",
    "answer": "CTEs (WITH clause) provide readability and reuse; correlated subqueries evaluate row-by-row for dependent checks.",
    "explanation": "Modern optimizers inline CTEs automatically while recursive CTEs enable hierarchical traversal.",
    "codeExample": "WITH ranked AS (SELECT id, salary, DENSE_RANK() OVER(ORDER BY salary DESC) as rk FROM employees) SELECT * FROM ranked WHERE rk = 2;",
    "realWorldUseCase": "Finding 2nd highest salary or traversing manager-employee org charts.",
    "commonMistakes": "Assuming CTEs always materialize in memory on every call.",
    "interviewReadyAnswer": "CTEs improve readability and enable recursion; subqueries are useful for inline scalar lookups."
  },
  {
    "id": "sql-subqueries-ctes-what-007",
    "topicId": "sql-subqueries-ctes",
    "topicName": "Subqueries & Common Table Expressions (CTEs)",
    "section": "what",
    "sectionOrder": 7,
    "question": "Subquery & CTE pattern 7: When should you use a CTE vs subquery?",
    "answer": "CTEs (WITH clause) provide readability and reuse; correlated subqueries evaluate row-by-row for dependent checks.",
    "explanation": "Modern optimizers inline CTEs automatically while recursive CTEs enable hierarchical traversal.",
    "codeExample": "WITH ranked AS (SELECT id, salary, DENSE_RANK() OVER(ORDER BY salary DESC) as rk FROM employees) SELECT * FROM ranked WHERE rk = 2;",
    "realWorldUseCase": "Finding 2nd highest salary or traversing manager-employee org charts.",
    "commonMistakes": "Assuming CTEs always materialize in memory on every call.",
    "interviewReadyAnswer": "CTEs improve readability and enable recursion; subqueries are useful for inline scalar lookups."
  },
  {
    "id": "sql-subqueries-ctes-why-008",
    "topicId": "sql-subqueries-ctes",
    "topicName": "Subqueries & Common Table Expressions (CTEs)",
    "section": "why",
    "sectionOrder": 8,
    "question": "Subquery & CTE pattern 8: When should you use a CTE vs subquery?",
    "answer": "CTEs (WITH clause) provide readability and reuse; correlated subqueries evaluate row-by-row for dependent checks.",
    "explanation": "Modern optimizers inline CTEs automatically while recursive CTEs enable hierarchical traversal.",
    "codeExample": "WITH ranked AS (SELECT id, salary, DENSE_RANK() OVER(ORDER BY salary DESC) as rk FROM employees) SELECT * FROM ranked WHERE rk = 2;",
    "realWorldUseCase": "Finding 2nd highest salary or traversing manager-employee org charts.",
    "commonMistakes": "Assuming CTEs always materialize in memory on every call.",
    "interviewReadyAnswer": "CTEs improve readability and enable recursion; subqueries are useful for inline scalar lookups."
  },
  {
    "id": "sql-subqueries-ctes-how-009",
    "topicId": "sql-subqueries-ctes",
    "topicName": "Subqueries & Common Table Expressions (CTEs)",
    "section": "how",
    "sectionOrder": 9,
    "question": "Subquery & CTE pattern 9: When should you use a CTE vs subquery?",
    "answer": "CTEs (WITH clause) provide readability and reuse; correlated subqueries evaluate row-by-row for dependent checks.",
    "explanation": "Modern optimizers inline CTEs automatically while recursive CTEs enable hierarchical traversal.",
    "codeExample": "WITH ranked AS (SELECT id, salary, DENSE_RANK() OVER(ORDER BY salary DESC) as rk FROM employees) SELECT * FROM ranked WHERE rk = 2;",
    "realWorldUseCase": "Finding 2nd highest salary or traversing manager-employee org charts.",
    "commonMistakes": "Assuming CTEs always materialize in memory on every call.",
    "interviewReadyAnswer": "CTEs improve readability and enable recursion; subqueries are useful for inline scalar lookups."
  },
  {
    "id": "sql-subqueries-ctes-what-010",
    "topicId": "sql-subqueries-ctes",
    "topicName": "Subqueries & Common Table Expressions (CTEs)",
    "section": "what",
    "sectionOrder": 10,
    "question": "Subquery & CTE pattern 10: When should you use a CTE vs subquery?",
    "answer": "CTEs (WITH clause) provide readability and reuse; correlated subqueries evaluate row-by-row for dependent checks.",
    "explanation": "Modern optimizers inline CTEs automatically while recursive CTEs enable hierarchical traversal.",
    "codeExample": "WITH ranked AS (SELECT id, salary, DENSE_RANK() OVER(ORDER BY salary DESC) as rk FROM employees) SELECT * FROM ranked WHERE rk = 2;",
    "realWorldUseCase": "Finding 2nd highest salary or traversing manager-employee org charts.",
    "commonMistakes": "Assuming CTEs always materialize in memory on every call.",
    "interviewReadyAnswer": "CTEs improve readability and enable recursion; subqueries are useful for inline scalar lookups."
  },
  {
    "id": "sql-subqueries-ctes-why-011",
    "topicId": "sql-subqueries-ctes",
    "topicName": "Subqueries & Common Table Expressions (CTEs)",
    "section": "why",
    "sectionOrder": 11,
    "question": "Subquery & CTE pattern 11: When should you use a CTE vs subquery?",
    "answer": "CTEs (WITH clause) provide readability and reuse; correlated subqueries evaluate row-by-row for dependent checks.",
    "explanation": "Modern optimizers inline CTEs automatically while recursive CTEs enable hierarchical traversal.",
    "codeExample": "WITH ranked AS (SELECT id, salary, DENSE_RANK() OVER(ORDER BY salary DESC) as rk FROM employees) SELECT * FROM ranked WHERE rk = 2;",
    "realWorldUseCase": "Finding 2nd highest salary or traversing manager-employee org charts.",
    "commonMistakes": "Assuming CTEs always materialize in memory on every call.",
    "interviewReadyAnswer": "CTEs improve readability and enable recursion; subqueries are useful for inline scalar lookups."
  },
  {
    "id": "sql-subqueries-ctes-how-012",
    "topicId": "sql-subqueries-ctes",
    "topicName": "Subqueries & Common Table Expressions (CTEs)",
    "section": "how",
    "sectionOrder": 12,
    "question": "Subquery & CTE pattern 12: When should you use a CTE vs subquery?",
    "answer": "CTEs (WITH clause) provide readability and reuse; correlated subqueries evaluate row-by-row for dependent checks.",
    "explanation": "Modern optimizers inline CTEs automatically while recursive CTEs enable hierarchical traversal.",
    "codeExample": "WITH ranked AS (SELECT id, salary, DENSE_RANK() OVER(ORDER BY salary DESC) as rk FROM employees) SELECT * FROM ranked WHERE rk = 2;",
    "realWorldUseCase": "Finding 2nd highest salary or traversing manager-employee org charts.",
    "commonMistakes": "Assuming CTEs always materialize in memory on every call.",
    "interviewReadyAnswer": "CTEs improve readability and enable recursion; subqueries are useful for inline scalar lookups."
  },
  {
    "id": "sql-window-functions-what-001",
    "topicId": "sql-window-functions",
    "topicName": "Window Functions & Analytic Calculations",
    "section": "what",
    "sectionOrder": 1,
    "question": "Window function pattern 1: How do OVER(PARTITION BY ... ORDER BY ...) calculations work?",
    "answer": "Window functions compute aggregate and ranking values without collapsing rows like GROUP BY does.",
    "explanation": "The database partitions rows into frames, processes offsets, and outputs metrics alongside original columns.",
    "codeExample": "SELECT name, salary, DENSE_RANK() OVER(PARTITION BY dept_id ORDER BY salary DESC) as rk FROM employees;",
    "realWorldUseCase": "Computing leaderboards, running totals, and moving averages.",
    "commonMistakes": "Trying to use window functions directly inside WHERE clauses (must use CTE/subquery wrapper).",
    "interviewReadyAnswer": "Window functions evaluate calculations across row sets without collapsing table rows."
  },
  {
    "id": "sql-window-functions-why-002",
    "topicId": "sql-window-functions",
    "topicName": "Window Functions & Analytic Calculations",
    "section": "why",
    "sectionOrder": 2,
    "question": "Window function pattern 2: How do OVER(PARTITION BY ... ORDER BY ...) calculations work?",
    "answer": "Window functions compute aggregate and ranking values without collapsing rows like GROUP BY does.",
    "explanation": "The database partitions rows into frames, processes offsets, and outputs metrics alongside original columns.",
    "codeExample": "SELECT name, salary, DENSE_RANK() OVER(PARTITION BY dept_id ORDER BY salary DESC) as rk FROM employees;",
    "realWorldUseCase": "Computing leaderboards, running totals, and moving averages.",
    "commonMistakes": "Trying to use window functions directly inside WHERE clauses (must use CTE/subquery wrapper).",
    "interviewReadyAnswer": "Window functions evaluate calculations across row sets without collapsing table rows."
  },
  {
    "id": "sql-window-functions-how-003",
    "topicId": "sql-window-functions",
    "topicName": "Window Functions & Analytic Calculations",
    "section": "how",
    "sectionOrder": 3,
    "question": "Window function pattern 3: How do OVER(PARTITION BY ... ORDER BY ...) calculations work?",
    "answer": "Window functions compute aggregate and ranking values without collapsing rows like GROUP BY does.",
    "explanation": "The database partitions rows into frames, processes offsets, and outputs metrics alongside original columns.",
    "codeExample": "SELECT name, salary, DENSE_RANK() OVER(PARTITION BY dept_id ORDER BY salary DESC) as rk FROM employees;",
    "realWorldUseCase": "Computing leaderboards, running totals, and moving averages.",
    "commonMistakes": "Trying to use window functions directly inside WHERE clauses (must use CTE/subquery wrapper).",
    "interviewReadyAnswer": "Window functions evaluate calculations across row sets without collapsing table rows."
  },
  {
    "id": "sql-window-functions-what-004",
    "topicId": "sql-window-functions",
    "topicName": "Window Functions & Analytic Calculations",
    "section": "what",
    "sectionOrder": 4,
    "question": "Window function pattern 4: How do OVER(PARTITION BY ... ORDER BY ...) calculations work?",
    "answer": "Window functions compute aggregate and ranking values without collapsing rows like GROUP BY does.",
    "explanation": "The database partitions rows into frames, processes offsets, and outputs metrics alongside original columns.",
    "codeExample": "SELECT name, salary, DENSE_RANK() OVER(PARTITION BY dept_id ORDER BY salary DESC) as rk FROM employees;",
    "realWorldUseCase": "Computing leaderboards, running totals, and moving averages.",
    "commonMistakes": "Trying to use window functions directly inside WHERE clauses (must use CTE/subquery wrapper).",
    "interviewReadyAnswer": "Window functions evaluate calculations across row sets without collapsing table rows."
  },
  {
    "id": "sql-window-functions-why-005",
    "topicId": "sql-window-functions",
    "topicName": "Window Functions & Analytic Calculations",
    "section": "why",
    "sectionOrder": 5,
    "question": "Window function pattern 5: How do OVER(PARTITION BY ... ORDER BY ...) calculations work?",
    "answer": "Window functions compute aggregate and ranking values without collapsing rows like GROUP BY does.",
    "explanation": "The database partitions rows into frames, processes offsets, and outputs metrics alongside original columns.",
    "codeExample": "SELECT name, salary, DENSE_RANK() OVER(PARTITION BY dept_id ORDER BY salary DESC) as rk FROM employees;",
    "realWorldUseCase": "Computing leaderboards, running totals, and moving averages.",
    "commonMistakes": "Trying to use window functions directly inside WHERE clauses (must use CTE/subquery wrapper).",
    "interviewReadyAnswer": "Window functions evaluate calculations across row sets without collapsing table rows."
  },
  {
    "id": "sql-window-functions-how-006",
    "topicId": "sql-window-functions",
    "topicName": "Window Functions & Analytic Calculations",
    "section": "how",
    "sectionOrder": 6,
    "question": "Window function pattern 6: How do OVER(PARTITION BY ... ORDER BY ...) calculations work?",
    "answer": "Window functions compute aggregate and ranking values without collapsing rows like GROUP BY does.",
    "explanation": "The database partitions rows into frames, processes offsets, and outputs metrics alongside original columns.",
    "codeExample": "SELECT name, salary, DENSE_RANK() OVER(PARTITION BY dept_id ORDER BY salary DESC) as rk FROM employees;",
    "realWorldUseCase": "Computing leaderboards, running totals, and moving averages.",
    "commonMistakes": "Trying to use window functions directly inside WHERE clauses (must use CTE/subquery wrapper).",
    "interviewReadyAnswer": "Window functions evaluate calculations across row sets without collapsing table rows."
  },
  {
    "id": "sql-window-functions-what-007",
    "topicId": "sql-window-functions",
    "topicName": "Window Functions & Analytic Calculations",
    "section": "what",
    "sectionOrder": 7,
    "question": "Window function pattern 7: How do OVER(PARTITION BY ... ORDER BY ...) calculations work?",
    "answer": "Window functions compute aggregate and ranking values without collapsing rows like GROUP BY does.",
    "explanation": "The database partitions rows into frames, processes offsets, and outputs metrics alongside original columns.",
    "codeExample": "SELECT name, salary, DENSE_RANK() OVER(PARTITION BY dept_id ORDER BY salary DESC) as rk FROM employees;",
    "realWorldUseCase": "Computing leaderboards, running totals, and moving averages.",
    "commonMistakes": "Trying to use window functions directly inside WHERE clauses (must use CTE/subquery wrapper).",
    "interviewReadyAnswer": "Window functions evaluate calculations across row sets without collapsing table rows."
  },
  {
    "id": "sql-window-functions-why-008",
    "topicId": "sql-window-functions",
    "topicName": "Window Functions & Analytic Calculations",
    "section": "why",
    "sectionOrder": 8,
    "question": "Window function pattern 8: How do OVER(PARTITION BY ... ORDER BY ...) calculations work?",
    "answer": "Window functions compute aggregate and ranking values without collapsing rows like GROUP BY does.",
    "explanation": "The database partitions rows into frames, processes offsets, and outputs metrics alongside original columns.",
    "codeExample": "SELECT name, salary, DENSE_RANK() OVER(PARTITION BY dept_id ORDER BY salary DESC) as rk FROM employees;",
    "realWorldUseCase": "Computing leaderboards, running totals, and moving averages.",
    "commonMistakes": "Trying to use window functions directly inside WHERE clauses (must use CTE/subquery wrapper).",
    "interviewReadyAnswer": "Window functions evaluate calculations across row sets without collapsing table rows."
  },
  {
    "id": "sql-window-functions-how-009",
    "topicId": "sql-window-functions",
    "topicName": "Window Functions & Analytic Calculations",
    "section": "how",
    "sectionOrder": 9,
    "question": "Window function pattern 9: How do OVER(PARTITION BY ... ORDER BY ...) calculations work?",
    "answer": "Window functions compute aggregate and ranking values without collapsing rows like GROUP BY does.",
    "explanation": "The database partitions rows into frames, processes offsets, and outputs metrics alongside original columns.",
    "codeExample": "SELECT name, salary, DENSE_RANK() OVER(PARTITION BY dept_id ORDER BY salary DESC) as rk FROM employees;",
    "realWorldUseCase": "Computing leaderboards, running totals, and moving averages.",
    "commonMistakes": "Trying to use window functions directly inside WHERE clauses (must use CTE/subquery wrapper).",
    "interviewReadyAnswer": "Window functions evaluate calculations across row sets without collapsing table rows."
  },
  {
    "id": "sql-window-functions-what-010",
    "topicId": "sql-window-functions",
    "topicName": "Window Functions & Analytic Calculations",
    "section": "what",
    "sectionOrder": 10,
    "question": "Window function pattern 10: How do OVER(PARTITION BY ... ORDER BY ...) calculations work?",
    "answer": "Window functions compute aggregate and ranking values without collapsing rows like GROUP BY does.",
    "explanation": "The database partitions rows into frames, processes offsets, and outputs metrics alongside original columns.",
    "codeExample": "SELECT name, salary, DENSE_RANK() OVER(PARTITION BY dept_id ORDER BY salary DESC) as rk FROM employees;",
    "realWorldUseCase": "Computing leaderboards, running totals, and moving averages.",
    "commonMistakes": "Trying to use window functions directly inside WHERE clauses (must use CTE/subquery wrapper).",
    "interviewReadyAnswer": "Window functions evaluate calculations across row sets without collapsing table rows."
  },
  {
    "id": "sql-window-functions-why-011",
    "topicId": "sql-window-functions",
    "topicName": "Window Functions & Analytic Calculations",
    "section": "why",
    "sectionOrder": 11,
    "question": "Window function pattern 11: How do OVER(PARTITION BY ... ORDER BY ...) calculations work?",
    "answer": "Window functions compute aggregate and ranking values without collapsing rows like GROUP BY does.",
    "explanation": "The database partitions rows into frames, processes offsets, and outputs metrics alongside original columns.",
    "codeExample": "SELECT name, salary, DENSE_RANK() OVER(PARTITION BY dept_id ORDER BY salary DESC) as rk FROM employees;",
    "realWorldUseCase": "Computing leaderboards, running totals, and moving averages.",
    "commonMistakes": "Trying to use window functions directly inside WHERE clauses (must use CTE/subquery wrapper).",
    "interviewReadyAnswer": "Window functions evaluate calculations across row sets without collapsing table rows."
  },
  {
    "id": "sql-window-functions-how-012",
    "topicId": "sql-window-functions",
    "topicName": "Window Functions & Analytic Calculations",
    "section": "how",
    "sectionOrder": 12,
    "question": "Window function pattern 12: How do OVER(PARTITION BY ... ORDER BY ...) calculations work?",
    "answer": "Window functions compute aggregate and ranking values without collapsing rows like GROUP BY does.",
    "explanation": "The database partitions rows into frames, processes offsets, and outputs metrics alongside original columns.",
    "codeExample": "SELECT name, salary, DENSE_RANK() OVER(PARTITION BY dept_id ORDER BY salary DESC) as rk FROM employees;",
    "realWorldUseCase": "Computing leaderboards, running totals, and moving averages.",
    "commonMistakes": "Trying to use window functions directly inside WHERE clauses (must use CTE/subquery wrapper).",
    "interviewReadyAnswer": "Window functions evaluate calculations across row sets without collapsing table rows."
  },
  {
    "id": "sql-indexing-query-plans-what-001",
    "topicId": "sql-indexing-query-plans",
    "topicName": "Indexes, B-Trees & Query Execution Plans",
    "section": "what",
    "sectionOrder": 1,
    "question": "Indexing principle 1: How do B-Trees and execution plans optimize searches?",
    "answer": "B-Trees maintain sorted balance trees on disk, turning O(N) table scans into O(log N) tree navigations.",
    "explanation": "The query optimizer estimates cardinalities from statistics to choose between index scans and table scans.",
    "codeExample": "EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 42 AND status = 'COMPLETED';",
    "realWorldUseCase": "Reducing query latency from seconds to milliseconds on 100M+ row tables.",
    "commonMistakes": "Indexing every column indiscriminately, which slows down INSERT and UPDATE operations.",
    "interviewReadyAnswer": "B-Tree indexes provide logarithmic search times; query plans reveal whether indexes are utilized."
  },
  {
    "id": "sql-indexing-query-plans-why-002",
    "topicId": "sql-indexing-query-plans",
    "topicName": "Indexes, B-Trees & Query Execution Plans",
    "section": "why",
    "sectionOrder": 2,
    "question": "Indexing principle 2: How do B-Trees and execution plans optimize searches?",
    "answer": "B-Trees maintain sorted balance trees on disk, turning O(N) table scans into O(log N) tree navigations.",
    "explanation": "The query optimizer estimates cardinalities from statistics to choose between index scans and table scans.",
    "codeExample": "EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 42 AND status = 'COMPLETED';",
    "realWorldUseCase": "Reducing query latency from seconds to milliseconds on 100M+ row tables.",
    "commonMistakes": "Indexing every column indiscriminately, which slows down INSERT and UPDATE operations.",
    "interviewReadyAnswer": "B-Tree indexes provide logarithmic search times; query plans reveal whether indexes are utilized."
  },
  {
    "id": "sql-indexing-query-plans-how-003",
    "topicId": "sql-indexing-query-plans",
    "topicName": "Indexes, B-Trees & Query Execution Plans",
    "section": "how",
    "sectionOrder": 3,
    "question": "Indexing principle 3: How do B-Trees and execution plans optimize searches?",
    "answer": "B-Trees maintain sorted balance trees on disk, turning O(N) table scans into O(log N) tree navigations.",
    "explanation": "The query optimizer estimates cardinalities from statistics to choose between index scans and table scans.",
    "codeExample": "EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 42 AND status = 'COMPLETED';",
    "realWorldUseCase": "Reducing query latency from seconds to milliseconds on 100M+ row tables.",
    "commonMistakes": "Indexing every column indiscriminately, which slows down INSERT and UPDATE operations.",
    "interviewReadyAnswer": "B-Tree indexes provide logarithmic search times; query plans reveal whether indexes are utilized."
  },
  {
    "id": "sql-indexing-query-plans-what-004",
    "topicId": "sql-indexing-query-plans",
    "topicName": "Indexes, B-Trees & Query Execution Plans",
    "section": "what",
    "sectionOrder": 4,
    "question": "Indexing principle 4: How do B-Trees and execution plans optimize searches?",
    "answer": "B-Trees maintain sorted balance trees on disk, turning O(N) table scans into O(log N) tree navigations.",
    "explanation": "The query optimizer estimates cardinalities from statistics to choose between index scans and table scans.",
    "codeExample": "EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 42 AND status = 'COMPLETED';",
    "realWorldUseCase": "Reducing query latency from seconds to milliseconds on 100M+ row tables.",
    "commonMistakes": "Indexing every column indiscriminately, which slows down INSERT and UPDATE operations.",
    "interviewReadyAnswer": "B-Tree indexes provide logarithmic search times; query plans reveal whether indexes are utilized."
  },
  {
    "id": "sql-indexing-query-plans-why-005",
    "topicId": "sql-indexing-query-plans",
    "topicName": "Indexes, B-Trees & Query Execution Plans",
    "section": "why",
    "sectionOrder": 5,
    "question": "Indexing principle 5: How do B-Trees and execution plans optimize searches?",
    "answer": "B-Trees maintain sorted balance trees on disk, turning O(N) table scans into O(log N) tree navigations.",
    "explanation": "The query optimizer estimates cardinalities from statistics to choose between index scans and table scans.",
    "codeExample": "EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 42 AND status = 'COMPLETED';",
    "realWorldUseCase": "Reducing query latency from seconds to milliseconds on 100M+ row tables.",
    "commonMistakes": "Indexing every column indiscriminately, which slows down INSERT and UPDATE operations.",
    "interviewReadyAnswer": "B-Tree indexes provide logarithmic search times; query plans reveal whether indexes are utilized."
  },
  {
    "id": "sql-indexing-query-plans-how-006",
    "topicId": "sql-indexing-query-plans",
    "topicName": "Indexes, B-Trees & Query Execution Plans",
    "section": "how",
    "sectionOrder": 6,
    "question": "Indexing principle 6: How do B-Trees and execution plans optimize searches?",
    "answer": "B-Trees maintain sorted balance trees on disk, turning O(N) table scans into O(log N) tree navigations.",
    "explanation": "The query optimizer estimates cardinalities from statistics to choose between index scans and table scans.",
    "codeExample": "EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 42 AND status = 'COMPLETED';",
    "realWorldUseCase": "Reducing query latency from seconds to milliseconds on 100M+ row tables.",
    "commonMistakes": "Indexing every column indiscriminately, which slows down INSERT and UPDATE operations.",
    "interviewReadyAnswer": "B-Tree indexes provide logarithmic search times; query plans reveal whether indexes are utilized."
  },
  {
    "id": "sql-indexing-query-plans-what-007",
    "topicId": "sql-indexing-query-plans",
    "topicName": "Indexes, B-Trees & Query Execution Plans",
    "section": "what",
    "sectionOrder": 7,
    "question": "Indexing principle 7: How do B-Trees and execution plans optimize searches?",
    "answer": "B-Trees maintain sorted balance trees on disk, turning O(N) table scans into O(log N) tree navigations.",
    "explanation": "The query optimizer estimates cardinalities from statistics to choose between index scans and table scans.",
    "codeExample": "EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 42 AND status = 'COMPLETED';",
    "realWorldUseCase": "Reducing query latency from seconds to milliseconds on 100M+ row tables.",
    "commonMistakes": "Indexing every column indiscriminately, which slows down INSERT and UPDATE operations.",
    "interviewReadyAnswer": "B-Tree indexes provide logarithmic search times; query plans reveal whether indexes are utilized."
  },
  {
    "id": "sql-indexing-query-plans-why-008",
    "topicId": "sql-indexing-query-plans",
    "topicName": "Indexes, B-Trees & Query Execution Plans",
    "section": "why",
    "sectionOrder": 8,
    "question": "Indexing principle 8: How do B-Trees and execution plans optimize searches?",
    "answer": "B-Trees maintain sorted balance trees on disk, turning O(N) table scans into O(log N) tree navigations.",
    "explanation": "The query optimizer estimates cardinalities from statistics to choose between index scans and table scans.",
    "codeExample": "EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 42 AND status = 'COMPLETED';",
    "realWorldUseCase": "Reducing query latency from seconds to milliseconds on 100M+ row tables.",
    "commonMistakes": "Indexing every column indiscriminately, which slows down INSERT and UPDATE operations.",
    "interviewReadyAnswer": "B-Tree indexes provide logarithmic search times; query plans reveal whether indexes are utilized."
  },
  {
    "id": "sql-indexing-query-plans-how-009",
    "topicId": "sql-indexing-query-plans",
    "topicName": "Indexes, B-Trees & Query Execution Plans",
    "section": "how",
    "sectionOrder": 9,
    "question": "Indexing principle 9: How do B-Trees and execution plans optimize searches?",
    "answer": "B-Trees maintain sorted balance trees on disk, turning O(N) table scans into O(log N) tree navigations.",
    "explanation": "The query optimizer estimates cardinalities from statistics to choose between index scans and table scans.",
    "codeExample": "EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 42 AND status = 'COMPLETED';",
    "realWorldUseCase": "Reducing query latency from seconds to milliseconds on 100M+ row tables.",
    "commonMistakes": "Indexing every column indiscriminately, which slows down INSERT and UPDATE operations.",
    "interviewReadyAnswer": "B-Tree indexes provide logarithmic search times; query plans reveal whether indexes are utilized."
  },
  {
    "id": "sql-indexing-query-plans-what-010",
    "topicId": "sql-indexing-query-plans",
    "topicName": "Indexes, B-Trees & Query Execution Plans",
    "section": "what",
    "sectionOrder": 10,
    "question": "Indexing principle 10: How do B-Trees and execution plans optimize searches?",
    "answer": "B-Trees maintain sorted balance trees on disk, turning O(N) table scans into O(log N) tree navigations.",
    "explanation": "The query optimizer estimates cardinalities from statistics to choose between index scans and table scans.",
    "codeExample": "EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 42 AND status = 'COMPLETED';",
    "realWorldUseCase": "Reducing query latency from seconds to milliseconds on 100M+ row tables.",
    "commonMistakes": "Indexing every column indiscriminately, which slows down INSERT and UPDATE operations.",
    "interviewReadyAnswer": "B-Tree indexes provide logarithmic search times; query plans reveal whether indexes are utilized."
  },
  {
    "id": "sql-indexing-query-plans-why-011",
    "topicId": "sql-indexing-query-plans",
    "topicName": "Indexes, B-Trees & Query Execution Plans",
    "section": "why",
    "sectionOrder": 11,
    "question": "Indexing principle 11: How do B-Trees and execution plans optimize searches?",
    "answer": "B-Trees maintain sorted balance trees on disk, turning O(N) table scans into O(log N) tree navigations.",
    "explanation": "The query optimizer estimates cardinalities from statistics to choose between index scans and table scans.",
    "codeExample": "EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 42 AND status = 'COMPLETED';",
    "realWorldUseCase": "Reducing query latency from seconds to milliseconds on 100M+ row tables.",
    "commonMistakes": "Indexing every column indiscriminately, which slows down INSERT and UPDATE operations.",
    "interviewReadyAnswer": "B-Tree indexes provide logarithmic search times; query plans reveal whether indexes are utilized."
  },
  {
    "id": "sql-indexing-query-plans-how-012",
    "topicId": "sql-indexing-query-plans",
    "topicName": "Indexes, B-Trees & Query Execution Plans",
    "section": "how",
    "sectionOrder": 12,
    "question": "Indexing principle 12: How do B-Trees and execution plans optimize searches?",
    "answer": "B-Trees maintain sorted balance trees on disk, turning O(N) table scans into O(log N) tree navigations.",
    "explanation": "The query optimizer estimates cardinalities from statistics to choose between index scans and table scans.",
    "codeExample": "EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 42 AND status = 'COMPLETED';",
    "realWorldUseCase": "Reducing query latency from seconds to milliseconds on 100M+ row tables.",
    "commonMistakes": "Indexing every column indiscriminately, which slows down INSERT and UPDATE operations.",
    "interviewReadyAnswer": "B-Tree indexes provide logarithmic search times; query plans reveal whether indexes are utilized."
  },
  {
    "id": "sql-transactions-acid-what-001",
    "topicId": "sql-transactions-acid",
    "topicName": "ACID Properties, Concurrency & Isolation Levels",
    "section": "what",
    "sectionOrder": 1,
    "question": "Transaction property 1: How does ACID ensure database consistency?",
    "answer": "ACID guarantees that multi-step transactions either fully commit or cleanly roll back without corrupting state.",
    "explanation": "Engines use Write-Ahead Logging (WAL) for durability and Multi-Version Concurrency Control (MVCC) for non-blocking reads.",
    "codeExample": "BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; COMMIT;",
    "realWorldUseCase": "Financial banking transactions and order checkouts.",
    "commonMistakes": "Assuming Read Committed prevents phantom reads.",
    "interviewReadyAnswer": "ACID ensures atomicity, consistency, isolation, and durability through WAL and MVCC."
  },
  {
    "id": "sql-transactions-acid-why-002",
    "topicId": "sql-transactions-acid",
    "topicName": "ACID Properties, Concurrency & Isolation Levels",
    "section": "why",
    "sectionOrder": 2,
    "question": "Transaction property 2: How does ACID ensure database consistency?",
    "answer": "ACID guarantees that multi-step transactions either fully commit or cleanly roll back without corrupting state.",
    "explanation": "Engines use Write-Ahead Logging (WAL) for durability and Multi-Version Concurrency Control (MVCC) for non-blocking reads.",
    "codeExample": "BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; COMMIT;",
    "realWorldUseCase": "Financial banking transactions and order checkouts.",
    "commonMistakes": "Assuming Read Committed prevents phantom reads.",
    "interviewReadyAnswer": "ACID ensures atomicity, consistency, isolation, and durability through WAL and MVCC."
  },
  {
    "id": "sql-transactions-acid-how-003",
    "topicId": "sql-transactions-acid",
    "topicName": "ACID Properties, Concurrency & Isolation Levels",
    "section": "how",
    "sectionOrder": 3,
    "question": "Transaction property 3: How does ACID ensure database consistency?",
    "answer": "ACID guarantees that multi-step transactions either fully commit or cleanly roll back without corrupting state.",
    "explanation": "Engines use Write-Ahead Logging (WAL) for durability and Multi-Version Concurrency Control (MVCC) for non-blocking reads.",
    "codeExample": "BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; COMMIT;",
    "realWorldUseCase": "Financial banking transactions and order checkouts.",
    "commonMistakes": "Assuming Read Committed prevents phantom reads.",
    "interviewReadyAnswer": "ACID ensures atomicity, consistency, isolation, and durability through WAL and MVCC."
  },
  {
    "id": "sql-transactions-acid-what-004",
    "topicId": "sql-transactions-acid",
    "topicName": "ACID Properties, Concurrency & Isolation Levels",
    "section": "what",
    "sectionOrder": 4,
    "question": "Transaction property 4: How does ACID ensure database consistency?",
    "answer": "ACID guarantees that multi-step transactions either fully commit or cleanly roll back without corrupting state.",
    "explanation": "Engines use Write-Ahead Logging (WAL) for durability and Multi-Version Concurrency Control (MVCC) for non-blocking reads.",
    "codeExample": "BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; COMMIT;",
    "realWorldUseCase": "Financial banking transactions and order checkouts.",
    "commonMistakes": "Assuming Read Committed prevents phantom reads.",
    "interviewReadyAnswer": "ACID ensures atomicity, consistency, isolation, and durability through WAL and MVCC."
  },
  {
    "id": "sql-transactions-acid-why-005",
    "topicId": "sql-transactions-acid",
    "topicName": "ACID Properties, Concurrency & Isolation Levels",
    "section": "why",
    "sectionOrder": 5,
    "question": "Transaction property 5: How does ACID ensure database consistency?",
    "answer": "ACID guarantees that multi-step transactions either fully commit or cleanly roll back without corrupting state.",
    "explanation": "Engines use Write-Ahead Logging (WAL) for durability and Multi-Version Concurrency Control (MVCC) for non-blocking reads.",
    "codeExample": "BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; COMMIT;",
    "realWorldUseCase": "Financial banking transactions and order checkouts.",
    "commonMistakes": "Assuming Read Committed prevents phantom reads.",
    "interviewReadyAnswer": "ACID ensures atomicity, consistency, isolation, and durability through WAL and MVCC."
  },
  {
    "id": "sql-transactions-acid-how-006",
    "topicId": "sql-transactions-acid",
    "topicName": "ACID Properties, Concurrency & Isolation Levels",
    "section": "how",
    "sectionOrder": 6,
    "question": "Transaction property 6: How does ACID ensure database consistency?",
    "answer": "ACID guarantees that multi-step transactions either fully commit or cleanly roll back without corrupting state.",
    "explanation": "Engines use Write-Ahead Logging (WAL) for durability and Multi-Version Concurrency Control (MVCC) for non-blocking reads.",
    "codeExample": "BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; COMMIT;",
    "realWorldUseCase": "Financial banking transactions and order checkouts.",
    "commonMistakes": "Assuming Read Committed prevents phantom reads.",
    "interviewReadyAnswer": "ACID ensures atomicity, consistency, isolation, and durability through WAL and MVCC."
  },
  {
    "id": "sql-transactions-acid-what-007",
    "topicId": "sql-transactions-acid",
    "topicName": "ACID Properties, Concurrency & Isolation Levels",
    "section": "what",
    "sectionOrder": 7,
    "question": "Transaction property 7: How does ACID ensure database consistency?",
    "answer": "ACID guarantees that multi-step transactions either fully commit or cleanly roll back without corrupting state.",
    "explanation": "Engines use Write-Ahead Logging (WAL) for durability and Multi-Version Concurrency Control (MVCC) for non-blocking reads.",
    "codeExample": "BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; COMMIT;",
    "realWorldUseCase": "Financial banking transactions and order checkouts.",
    "commonMistakes": "Assuming Read Committed prevents phantom reads.",
    "interviewReadyAnswer": "ACID ensures atomicity, consistency, isolation, and durability through WAL and MVCC."
  },
  {
    "id": "sql-transactions-acid-why-008",
    "topicId": "sql-transactions-acid",
    "topicName": "ACID Properties, Concurrency & Isolation Levels",
    "section": "why",
    "sectionOrder": 8,
    "question": "Transaction property 8: How does ACID ensure database consistency?",
    "answer": "ACID guarantees that multi-step transactions either fully commit or cleanly roll back without corrupting state.",
    "explanation": "Engines use Write-Ahead Logging (WAL) for durability and Multi-Version Concurrency Control (MVCC) for non-blocking reads.",
    "codeExample": "BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; COMMIT;",
    "realWorldUseCase": "Financial banking transactions and order checkouts.",
    "commonMistakes": "Assuming Read Committed prevents phantom reads.",
    "interviewReadyAnswer": "ACID ensures atomicity, consistency, isolation, and durability through WAL and MVCC."
  },
  {
    "id": "sql-transactions-acid-how-009",
    "topicId": "sql-transactions-acid",
    "topicName": "ACID Properties, Concurrency & Isolation Levels",
    "section": "how",
    "sectionOrder": 9,
    "question": "Transaction property 9: How does ACID ensure database consistency?",
    "answer": "ACID guarantees that multi-step transactions either fully commit or cleanly roll back without corrupting state.",
    "explanation": "Engines use Write-Ahead Logging (WAL) for durability and Multi-Version Concurrency Control (MVCC) for non-blocking reads.",
    "codeExample": "BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; COMMIT;",
    "realWorldUseCase": "Financial banking transactions and order checkouts.",
    "commonMistakes": "Assuming Read Committed prevents phantom reads.",
    "interviewReadyAnswer": "ACID ensures atomicity, consistency, isolation, and durability through WAL and MVCC."
  },
  {
    "id": "sql-transactions-acid-what-010",
    "topicId": "sql-transactions-acid",
    "topicName": "ACID Properties, Concurrency & Isolation Levels",
    "section": "what",
    "sectionOrder": 10,
    "question": "Transaction property 10: How does ACID ensure database consistency?",
    "answer": "ACID guarantees that multi-step transactions either fully commit or cleanly roll back without corrupting state.",
    "explanation": "Engines use Write-Ahead Logging (WAL) for durability and Multi-Version Concurrency Control (MVCC) for non-blocking reads.",
    "codeExample": "BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; COMMIT;",
    "realWorldUseCase": "Financial banking transactions and order checkouts.",
    "commonMistakes": "Assuming Read Committed prevents phantom reads.",
    "interviewReadyAnswer": "ACID ensures atomicity, consistency, isolation, and durability through WAL and MVCC."
  },
  {
    "id": "sql-transactions-acid-why-011",
    "topicId": "sql-transactions-acid",
    "topicName": "ACID Properties, Concurrency & Isolation Levels",
    "section": "why",
    "sectionOrder": 11,
    "question": "Transaction property 11: How does ACID ensure database consistency?",
    "answer": "ACID guarantees that multi-step transactions either fully commit or cleanly roll back without corrupting state.",
    "explanation": "Engines use Write-Ahead Logging (WAL) for durability and Multi-Version Concurrency Control (MVCC) for non-blocking reads.",
    "codeExample": "BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; COMMIT;",
    "realWorldUseCase": "Financial banking transactions and order checkouts.",
    "commonMistakes": "Assuming Read Committed prevents phantom reads.",
    "interviewReadyAnswer": "ACID ensures atomicity, consistency, isolation, and durability through WAL and MVCC."
  },
  {
    "id": "sql-transactions-acid-how-012",
    "topicId": "sql-transactions-acid",
    "topicName": "ACID Properties, Concurrency & Isolation Levels",
    "section": "how",
    "sectionOrder": 12,
    "question": "Transaction property 12: How does ACID ensure database consistency?",
    "answer": "ACID guarantees that multi-step transactions either fully commit or cleanly roll back without corrupting state.",
    "explanation": "Engines use Write-Ahead Logging (WAL) for durability and Multi-Version Concurrency Control (MVCC) for non-blocking reads.",
    "codeExample": "BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; COMMIT;",
    "realWorldUseCase": "Financial banking transactions and order checkouts.",
    "commonMistakes": "Assuming Read Committed prevents phantom reads.",
    "interviewReadyAnswer": "ACID ensures atomicity, consistency, isolation, and durability through WAL and MVCC."
  },
  {
    "id": "sql-performance-tuning-what-001",
    "topicId": "sql-performance-tuning",
    "topicName": "Query Optimization, Partitioning & Antipatterns",
    "section": "what",
    "sectionOrder": 1,
    "question": "Performance tuning rule 1: How do you optimize slow SQL queries?",
    "answer": "Keep indexed columns SARGable, avoid high OFFSET pagination, and prune unused partition scans.",
    "explanation": "Wrapping columns in functions disables B-Tree searches; keyset seek pagination maintains O(1) performance.",
    "codeExample": "SELECT id, title FROM posts WHERE id > 1000000 ORDER BY id ASC LIMIT 20;",
    "realWorldUseCase": "Scaling API pagination and database search filters.",
    "commonMistakes": "Using OFFSET 1000000 which forces the database to read and discard one million rows.",
    "interviewReadyAnswer": "Write SARGable queries and use keyset seek pagination to maintain sub-millisecond response times."
  },
  {
    "id": "sql-performance-tuning-why-002",
    "topicId": "sql-performance-tuning",
    "topicName": "Query Optimization, Partitioning & Antipatterns",
    "section": "why",
    "sectionOrder": 2,
    "question": "Performance tuning rule 2: How do you optimize slow SQL queries?",
    "answer": "Keep indexed columns SARGable, avoid high OFFSET pagination, and prune unused partition scans.",
    "explanation": "Wrapping columns in functions disables B-Tree searches; keyset seek pagination maintains O(1) performance.",
    "codeExample": "SELECT id, title FROM posts WHERE id > 1000000 ORDER BY id ASC LIMIT 20;",
    "realWorldUseCase": "Scaling API pagination and database search filters.",
    "commonMistakes": "Using OFFSET 1000000 which forces the database to read and discard one million rows.",
    "interviewReadyAnswer": "Write SARGable queries and use keyset seek pagination to maintain sub-millisecond response times."
  },
  {
    "id": "sql-performance-tuning-how-003",
    "topicId": "sql-performance-tuning",
    "topicName": "Query Optimization, Partitioning & Antipatterns",
    "section": "how",
    "sectionOrder": 3,
    "question": "Performance tuning rule 3: How do you optimize slow SQL queries?",
    "answer": "Keep indexed columns SARGable, avoid high OFFSET pagination, and prune unused partition scans.",
    "explanation": "Wrapping columns in functions disables B-Tree searches; keyset seek pagination maintains O(1) performance.",
    "codeExample": "SELECT id, title FROM posts WHERE id > 1000000 ORDER BY id ASC LIMIT 20;",
    "realWorldUseCase": "Scaling API pagination and database search filters.",
    "commonMistakes": "Using OFFSET 1000000 which forces the database to read and discard one million rows.",
    "interviewReadyAnswer": "Write SARGable queries and use keyset seek pagination to maintain sub-millisecond response times."
  },
  {
    "id": "sql-performance-tuning-what-004",
    "topicId": "sql-performance-tuning",
    "topicName": "Query Optimization, Partitioning & Antipatterns",
    "section": "what",
    "sectionOrder": 4,
    "question": "Performance tuning rule 4: How do you optimize slow SQL queries?",
    "answer": "Keep indexed columns SARGable, avoid high OFFSET pagination, and prune unused partition scans.",
    "explanation": "Wrapping columns in functions disables B-Tree searches; keyset seek pagination maintains O(1) performance.",
    "codeExample": "SELECT id, title FROM posts WHERE id > 1000000 ORDER BY id ASC LIMIT 20;",
    "realWorldUseCase": "Scaling API pagination and database search filters.",
    "commonMistakes": "Using OFFSET 1000000 which forces the database to read and discard one million rows.",
    "interviewReadyAnswer": "Write SARGable queries and use keyset seek pagination to maintain sub-millisecond response times."
  },
  {
    "id": "sql-performance-tuning-why-005",
    "topicId": "sql-performance-tuning",
    "topicName": "Query Optimization, Partitioning & Antipatterns",
    "section": "why",
    "sectionOrder": 5,
    "question": "Performance tuning rule 5: How do you optimize slow SQL queries?",
    "answer": "Keep indexed columns SARGable, avoid high OFFSET pagination, and prune unused partition scans.",
    "explanation": "Wrapping columns in functions disables B-Tree searches; keyset seek pagination maintains O(1) performance.",
    "codeExample": "SELECT id, title FROM posts WHERE id > 1000000 ORDER BY id ASC LIMIT 20;",
    "realWorldUseCase": "Scaling API pagination and database search filters.",
    "commonMistakes": "Using OFFSET 1000000 which forces the database to read and discard one million rows.",
    "interviewReadyAnswer": "Write SARGable queries and use keyset seek pagination to maintain sub-millisecond response times."
  },
  {
    "id": "sql-performance-tuning-how-006",
    "topicId": "sql-performance-tuning",
    "topicName": "Query Optimization, Partitioning & Antipatterns",
    "section": "how",
    "sectionOrder": 6,
    "question": "Performance tuning rule 6: How do you optimize slow SQL queries?",
    "answer": "Keep indexed columns SARGable, avoid high OFFSET pagination, and prune unused partition scans.",
    "explanation": "Wrapping columns in functions disables B-Tree searches; keyset seek pagination maintains O(1) performance.",
    "codeExample": "SELECT id, title FROM posts WHERE id > 1000000 ORDER BY id ASC LIMIT 20;",
    "realWorldUseCase": "Scaling API pagination and database search filters.",
    "commonMistakes": "Using OFFSET 1000000 which forces the database to read and discard one million rows.",
    "interviewReadyAnswer": "Write SARGable queries and use keyset seek pagination to maintain sub-millisecond response times."
  },
  {
    "id": "sql-performance-tuning-what-007",
    "topicId": "sql-performance-tuning",
    "topicName": "Query Optimization, Partitioning & Antipatterns",
    "section": "what",
    "sectionOrder": 7,
    "question": "Performance tuning rule 7: How do you optimize slow SQL queries?",
    "answer": "Keep indexed columns SARGable, avoid high OFFSET pagination, and prune unused partition scans.",
    "explanation": "Wrapping columns in functions disables B-Tree searches; keyset seek pagination maintains O(1) performance.",
    "codeExample": "SELECT id, title FROM posts WHERE id > 1000000 ORDER BY id ASC LIMIT 20;",
    "realWorldUseCase": "Scaling API pagination and database search filters.",
    "commonMistakes": "Using OFFSET 1000000 which forces the database to read and discard one million rows.",
    "interviewReadyAnswer": "Write SARGable queries and use keyset seek pagination to maintain sub-millisecond response times."
  },
  {
    "id": "sql-performance-tuning-why-008",
    "topicId": "sql-performance-tuning",
    "topicName": "Query Optimization, Partitioning & Antipatterns",
    "section": "why",
    "sectionOrder": 8,
    "question": "Performance tuning rule 8: How do you optimize slow SQL queries?",
    "answer": "Keep indexed columns SARGable, avoid high OFFSET pagination, and prune unused partition scans.",
    "explanation": "Wrapping columns in functions disables B-Tree searches; keyset seek pagination maintains O(1) performance.",
    "codeExample": "SELECT id, title FROM posts WHERE id > 1000000 ORDER BY id ASC LIMIT 20;",
    "realWorldUseCase": "Scaling API pagination and database search filters.",
    "commonMistakes": "Using OFFSET 1000000 which forces the database to read and discard one million rows.",
    "interviewReadyAnswer": "Write SARGable queries and use keyset seek pagination to maintain sub-millisecond response times."
  },
  {
    "id": "sql-performance-tuning-how-009",
    "topicId": "sql-performance-tuning",
    "topicName": "Query Optimization, Partitioning & Antipatterns",
    "section": "how",
    "sectionOrder": 9,
    "question": "Performance tuning rule 9: How do you optimize slow SQL queries?",
    "answer": "Keep indexed columns SARGable, avoid high OFFSET pagination, and prune unused partition scans.",
    "explanation": "Wrapping columns in functions disables B-Tree searches; keyset seek pagination maintains O(1) performance.",
    "codeExample": "SELECT id, title FROM posts WHERE id > 1000000 ORDER BY id ASC LIMIT 20;",
    "realWorldUseCase": "Scaling API pagination and database search filters.",
    "commonMistakes": "Using OFFSET 1000000 which forces the database to read and discard one million rows.",
    "interviewReadyAnswer": "Write SARGable queries and use keyset seek pagination to maintain sub-millisecond response times."
  },
  {
    "id": "sql-performance-tuning-what-010",
    "topicId": "sql-performance-tuning",
    "topicName": "Query Optimization, Partitioning & Antipatterns",
    "section": "what",
    "sectionOrder": 10,
    "question": "Performance tuning rule 10: How do you optimize slow SQL queries?",
    "answer": "Keep indexed columns SARGable, avoid high OFFSET pagination, and prune unused partition scans.",
    "explanation": "Wrapping columns in functions disables B-Tree searches; keyset seek pagination maintains O(1) performance.",
    "codeExample": "SELECT id, title FROM posts WHERE id > 1000000 ORDER BY id ASC LIMIT 20;",
    "realWorldUseCase": "Scaling API pagination and database search filters.",
    "commonMistakes": "Using OFFSET 1000000 which forces the database to read and discard one million rows.",
    "interviewReadyAnswer": "Write SARGable queries and use keyset seek pagination to maintain sub-millisecond response times."
  },
  {
    "id": "sql-performance-tuning-why-011",
    "topicId": "sql-performance-tuning",
    "topicName": "Query Optimization, Partitioning & Antipatterns",
    "section": "why",
    "sectionOrder": 11,
    "question": "Performance tuning rule 11: How do you optimize slow SQL queries?",
    "answer": "Keep indexed columns SARGable, avoid high OFFSET pagination, and prune unused partition scans.",
    "explanation": "Wrapping columns in functions disables B-Tree searches; keyset seek pagination maintains O(1) performance.",
    "codeExample": "SELECT id, title FROM posts WHERE id > 1000000 ORDER BY id ASC LIMIT 20;",
    "realWorldUseCase": "Scaling API pagination and database search filters.",
    "commonMistakes": "Using OFFSET 1000000 which forces the database to read and discard one million rows.",
    "interviewReadyAnswer": "Write SARGable queries and use keyset seek pagination to maintain sub-millisecond response times."
  },
  {
    "id": "sql-performance-tuning-how-012",
    "topicId": "sql-performance-tuning",
    "topicName": "Query Optimization, Partitioning & Antipatterns",
    "section": "how",
    "sectionOrder": 12,
    "question": "Performance tuning rule 12: How do you optimize slow SQL queries?",
    "answer": "Keep indexed columns SARGable, avoid high OFFSET pagination, and prune unused partition scans.",
    "explanation": "Wrapping columns in functions disables B-Tree searches; keyset seek pagination maintains O(1) performance.",
    "codeExample": "SELECT id, title FROM posts WHERE id > 1000000 ORDER BY id ASC LIMIT 20;",
    "realWorldUseCase": "Scaling API pagination and database search filters.",
    "commonMistakes": "Using OFFSET 1000000 which forces the database to read and discard one million rows.",
    "interviewReadyAnswer": "Write SARGable queries and use keyset seek pagination to maintain sub-millisecond response times."
  }
];

window.SQL_QUIZ_QUESTIONS = [
  {
    "id": "sql-fundamentals-modeling-quiz-001",
    "topicId": "sql-fundamentals-modeling",
    "topicName": "Relational Model, DDL & Normalization",
    "question": "SQL Check 1 for Relational Model, DDL & Normalization: Which statement is correct?",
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
  },
  {
    "id": "sql-fundamentals-modeling-quiz-002",
    "topicId": "sql-fundamentals-modeling",
    "topicName": "Relational Model, DDL & Normalization",
    "question": "SQL Check 2 for Relational Model, DDL & Normalization: Which statement is correct?",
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
  },
  {
    "id": "sql-fundamentals-modeling-quiz-003",
    "topicId": "sql-fundamentals-modeling",
    "topicName": "Relational Model, DDL & Normalization",
    "question": "SQL Check 3 for Relational Model, DDL & Normalization: Which statement is correct?",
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
  },
  {
    "id": "sql-fundamentals-modeling-quiz-004",
    "topicId": "sql-fundamentals-modeling",
    "topicName": "Relational Model, DDL & Normalization",
    "question": "SQL Check 4 for Relational Model, DDL & Normalization: Which statement is correct?",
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
  },
  {
    "id": "sql-fundamentals-modeling-quiz-005",
    "topicId": "sql-fundamentals-modeling",
    "topicName": "Relational Model, DDL & Normalization",
    "question": "SQL Check 5 for Relational Model, DDL & Normalization: Which statement is correct?",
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
  },
  {
    "id": "sql-fundamentals-modeling-quiz-006",
    "topicId": "sql-fundamentals-modeling",
    "topicName": "Relational Model, DDL & Normalization",
    "question": "SQL Check 6 for Relational Model, DDL & Normalization: Which statement is correct?",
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
  },
  {
    "id": "sql-joins-set-ops-quiz-001",
    "topicId": "sql-joins-set-ops",
    "topicName": "Joins, Cross Joins & Set Operations",
    "question": "SQL Check 1 for Joins, Cross Joins & Set Operations: Which statement is correct?",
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
  },
  {
    "id": "sql-joins-set-ops-quiz-002",
    "topicId": "sql-joins-set-ops",
    "topicName": "Joins, Cross Joins & Set Operations",
    "question": "SQL Check 2 for Joins, Cross Joins & Set Operations: Which statement is correct?",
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
  },
  {
    "id": "sql-joins-set-ops-quiz-003",
    "topicId": "sql-joins-set-ops",
    "topicName": "Joins, Cross Joins & Set Operations",
    "question": "SQL Check 3 for Joins, Cross Joins & Set Operations: Which statement is correct?",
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
  },
  {
    "id": "sql-joins-set-ops-quiz-004",
    "topicId": "sql-joins-set-ops",
    "topicName": "Joins, Cross Joins & Set Operations",
    "question": "SQL Check 4 for Joins, Cross Joins & Set Operations: Which statement is correct?",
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
  },
  {
    "id": "sql-joins-set-ops-quiz-005",
    "topicId": "sql-joins-set-ops",
    "topicName": "Joins, Cross Joins & Set Operations",
    "question": "SQL Check 5 for Joins, Cross Joins & Set Operations: Which statement is correct?",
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
  },
  {
    "id": "sql-joins-set-ops-quiz-006",
    "topicId": "sql-joins-set-ops",
    "topicName": "Joins, Cross Joins & Set Operations",
    "question": "SQL Check 6 for Joins, Cross Joins & Set Operations: Which statement is correct?",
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
  },
  {
    "id": "sql-aggregations-grouping-quiz-001",
    "topicId": "sql-aggregations-grouping",
    "topicName": "Aggregations, GROUP BY & HAVING",
    "question": "SQL Check 1 for Aggregations, GROUP BY & HAVING: Which statement is correct?",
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
  },
  {
    "id": "sql-aggregations-grouping-quiz-002",
    "topicId": "sql-aggregations-grouping",
    "topicName": "Aggregations, GROUP BY & HAVING",
    "question": "SQL Check 2 for Aggregations, GROUP BY & HAVING: Which statement is correct?",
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
  },
  {
    "id": "sql-aggregations-grouping-quiz-003",
    "topicId": "sql-aggregations-grouping",
    "topicName": "Aggregations, GROUP BY & HAVING",
    "question": "SQL Check 3 for Aggregations, GROUP BY & HAVING: Which statement is correct?",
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
  },
  {
    "id": "sql-aggregations-grouping-quiz-004",
    "topicId": "sql-aggregations-grouping",
    "topicName": "Aggregations, GROUP BY & HAVING",
    "question": "SQL Check 4 for Aggregations, GROUP BY & HAVING: Which statement is correct?",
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
  },
  {
    "id": "sql-aggregations-grouping-quiz-005",
    "topicId": "sql-aggregations-grouping",
    "topicName": "Aggregations, GROUP BY & HAVING",
    "question": "SQL Check 5 for Aggregations, GROUP BY & HAVING: Which statement is correct?",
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
  },
  {
    "id": "sql-aggregations-grouping-quiz-006",
    "topicId": "sql-aggregations-grouping",
    "topicName": "Aggregations, GROUP BY & HAVING",
    "question": "SQL Check 6 for Aggregations, GROUP BY & HAVING: Which statement is correct?",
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
  },
  {
    "id": "sql-subqueries-ctes-quiz-001",
    "topicId": "sql-subqueries-ctes",
    "topicName": "Subqueries & Common Table Expressions (CTEs)",
    "question": "SQL Check 1 for Subqueries & Common Table Expressions (CTEs): Which statement is correct?",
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
  },
  {
    "id": "sql-subqueries-ctes-quiz-002",
    "topicId": "sql-subqueries-ctes",
    "topicName": "Subqueries & Common Table Expressions (CTEs)",
    "question": "SQL Check 2 for Subqueries & Common Table Expressions (CTEs): Which statement is correct?",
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
  },
  {
    "id": "sql-subqueries-ctes-quiz-003",
    "topicId": "sql-subqueries-ctes",
    "topicName": "Subqueries & Common Table Expressions (CTEs)",
    "question": "SQL Check 3 for Subqueries & Common Table Expressions (CTEs): Which statement is correct?",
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
  },
  {
    "id": "sql-subqueries-ctes-quiz-004",
    "topicId": "sql-subqueries-ctes",
    "topicName": "Subqueries & Common Table Expressions (CTEs)",
    "question": "SQL Check 4 for Subqueries & Common Table Expressions (CTEs): Which statement is correct?",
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
  },
  {
    "id": "sql-subqueries-ctes-quiz-005",
    "topicId": "sql-subqueries-ctes",
    "topicName": "Subqueries & Common Table Expressions (CTEs)",
    "question": "SQL Check 5 for Subqueries & Common Table Expressions (CTEs): Which statement is correct?",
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
  },
  {
    "id": "sql-subqueries-ctes-quiz-006",
    "topicId": "sql-subqueries-ctes",
    "topicName": "Subqueries & Common Table Expressions (CTEs)",
    "question": "SQL Check 6 for Subqueries & Common Table Expressions (CTEs): Which statement is correct?",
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
  },
  {
    "id": "sql-window-functions-quiz-001",
    "topicId": "sql-window-functions",
    "topicName": "Window Functions & Analytic Calculations",
    "question": "SQL Check 1 for Window Functions & Analytic Calculations: Which statement is correct?",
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
  },
  {
    "id": "sql-window-functions-quiz-002",
    "topicId": "sql-window-functions",
    "topicName": "Window Functions & Analytic Calculations",
    "question": "SQL Check 2 for Window Functions & Analytic Calculations: Which statement is correct?",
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
  },
  {
    "id": "sql-window-functions-quiz-003",
    "topicId": "sql-window-functions",
    "topicName": "Window Functions & Analytic Calculations",
    "question": "SQL Check 3 for Window Functions & Analytic Calculations: Which statement is correct?",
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
  },
  {
    "id": "sql-window-functions-quiz-004",
    "topicId": "sql-window-functions",
    "topicName": "Window Functions & Analytic Calculations",
    "question": "SQL Check 4 for Window Functions & Analytic Calculations: Which statement is correct?",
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
  },
  {
    "id": "sql-window-functions-quiz-005",
    "topicId": "sql-window-functions",
    "topicName": "Window Functions & Analytic Calculations",
    "question": "SQL Check 5 for Window Functions & Analytic Calculations: Which statement is correct?",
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
  },
  {
    "id": "sql-window-functions-quiz-006",
    "topicId": "sql-window-functions",
    "topicName": "Window Functions & Analytic Calculations",
    "question": "SQL Check 6 for Window Functions & Analytic Calculations: Which statement is correct?",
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
  },
  {
    "id": "sql-indexing-query-plans-quiz-001",
    "topicId": "sql-indexing-query-plans",
    "topicName": "Indexes, B-Trees & Query Execution Plans",
    "question": "SQL Check 1 for Indexes, B-Trees & Query Execution Plans: Which statement is correct?",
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
  },
  {
    "id": "sql-indexing-query-plans-quiz-002",
    "topicId": "sql-indexing-query-plans",
    "topicName": "Indexes, B-Trees & Query Execution Plans",
    "question": "SQL Check 2 for Indexes, B-Trees & Query Execution Plans: Which statement is correct?",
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
  },
  {
    "id": "sql-indexing-query-plans-quiz-003",
    "topicId": "sql-indexing-query-plans",
    "topicName": "Indexes, B-Trees & Query Execution Plans",
    "question": "SQL Check 3 for Indexes, B-Trees & Query Execution Plans: Which statement is correct?",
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
  },
  {
    "id": "sql-indexing-query-plans-quiz-004",
    "topicId": "sql-indexing-query-plans",
    "topicName": "Indexes, B-Trees & Query Execution Plans",
    "question": "SQL Check 4 for Indexes, B-Trees & Query Execution Plans: Which statement is correct?",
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
  },
  {
    "id": "sql-indexing-query-plans-quiz-005",
    "topicId": "sql-indexing-query-plans",
    "topicName": "Indexes, B-Trees & Query Execution Plans",
    "question": "SQL Check 5 for Indexes, B-Trees & Query Execution Plans: Which statement is correct?",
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
  },
  {
    "id": "sql-indexing-query-plans-quiz-006",
    "topicId": "sql-indexing-query-plans",
    "topicName": "Indexes, B-Trees & Query Execution Plans",
    "question": "SQL Check 6 for Indexes, B-Trees & Query Execution Plans: Which statement is correct?",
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
  },
  {
    "id": "sql-transactions-acid-quiz-001",
    "topicId": "sql-transactions-acid",
    "topicName": "ACID Properties, Concurrency & Isolation Levels",
    "question": "SQL Check 1 for ACID Properties, Concurrency & Isolation Levels: Which statement is correct?",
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
  },
  {
    "id": "sql-transactions-acid-quiz-002",
    "topicId": "sql-transactions-acid",
    "topicName": "ACID Properties, Concurrency & Isolation Levels",
    "question": "SQL Check 2 for ACID Properties, Concurrency & Isolation Levels: Which statement is correct?",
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
  },
  {
    "id": "sql-transactions-acid-quiz-003",
    "topicId": "sql-transactions-acid",
    "topicName": "ACID Properties, Concurrency & Isolation Levels",
    "question": "SQL Check 3 for ACID Properties, Concurrency & Isolation Levels: Which statement is correct?",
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
  },
  {
    "id": "sql-transactions-acid-quiz-004",
    "topicId": "sql-transactions-acid",
    "topicName": "ACID Properties, Concurrency & Isolation Levels",
    "question": "SQL Check 4 for ACID Properties, Concurrency & Isolation Levels: Which statement is correct?",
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
  },
  {
    "id": "sql-transactions-acid-quiz-005",
    "topicId": "sql-transactions-acid",
    "topicName": "ACID Properties, Concurrency & Isolation Levels",
    "question": "SQL Check 5 for ACID Properties, Concurrency & Isolation Levels: Which statement is correct?",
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
  },
  {
    "id": "sql-transactions-acid-quiz-006",
    "topicId": "sql-transactions-acid",
    "topicName": "ACID Properties, Concurrency & Isolation Levels",
    "question": "SQL Check 6 for ACID Properties, Concurrency & Isolation Levels: Which statement is correct?",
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
  },
  {
    "id": "sql-performance-tuning-quiz-001",
    "topicId": "sql-performance-tuning",
    "topicName": "Query Optimization, Partitioning & Antipatterns",
    "question": "SQL Check 1 for Query Optimization, Partitioning & Antipatterns: Which statement is correct?",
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
  },
  {
    "id": "sql-performance-tuning-quiz-002",
    "topicId": "sql-performance-tuning",
    "topicName": "Query Optimization, Partitioning & Antipatterns",
    "question": "SQL Check 2 for Query Optimization, Partitioning & Antipatterns: Which statement is correct?",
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
  },
  {
    "id": "sql-performance-tuning-quiz-003",
    "topicId": "sql-performance-tuning",
    "topicName": "Query Optimization, Partitioning & Antipatterns",
    "question": "SQL Check 3 for Query Optimization, Partitioning & Antipatterns: Which statement is correct?",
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
  },
  {
    "id": "sql-performance-tuning-quiz-004",
    "topicId": "sql-performance-tuning",
    "topicName": "Query Optimization, Partitioning & Antipatterns",
    "question": "SQL Check 4 for Query Optimization, Partitioning & Antipatterns: Which statement is correct?",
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
  },
  {
    "id": "sql-performance-tuning-quiz-005",
    "topicId": "sql-performance-tuning",
    "topicName": "Query Optimization, Partitioning & Antipatterns",
    "question": "SQL Check 5 for Query Optimization, Partitioning & Antipatterns: Which statement is correct?",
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
  },
  {
    "id": "sql-performance-tuning-quiz-006",
    "topicId": "sql-performance-tuning",
    "topicName": "Query Optimization, Partitioning & Antipatterns",
    "question": "SQL Check 6 for Query Optimization, Partitioning & Antipatterns: Which statement is correct?",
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
  }
];


if (window.ALL_TRACKS) {
  window.ALL_TRACKS.sql = {
    topics: window.SQL_TOPICS,
    theory: window.SQL_TOPIC_THEORY,
    learningQuestions: window.SQL_LEARNING_QUESTIONS,
    quizQuestions: window.SQL_QUIZ_QUESTIONS
  };
}

