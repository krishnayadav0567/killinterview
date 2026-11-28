// Backend & Database Practice Ground Script
// Manages question navigation, query/code execution, in-browser SQL & Mongo engines,
// automated test verification, and multi-tier progress persistence.

(function () {
  const state = {
    currentSection: "node",   // "node" | "sql" | "mongodb" | "all"
    currentLevel: "all",      // "all" | "junior" | "mid" | "senior"
    searchQuery: "",
    currentIndex: 0,
    currentCode: "",
    activeRightTab: "results",
    isSubmitting: false,
    consoleLogs: [],
    lastExecutionResult: null
  };

  // ---------------------------------------------------------------------------
  // SAMPLE DATASETS FOR IN-BROWSER ENGINES
  // ---------------------------------------------------------------------------
  const SAMPLE_DB = {
    departments: [
      { id: 1, name: "Engineering", location: "San Francisco" },
      { id: 2, name: "Product", location: "New York" },
      { id: 3, name: "Marketing", location: "London" },
      { id: 4, name: "Sales", location: "Singapore" }
    ],
    employees: [
      { id: 101, name: "Alice Chen", department_id: 1, salary: 140000, hire_date: "2021-03-15", manager_id: null },
      { id: 102, name: "Bob Smith", department_id: 1, salary: 115000, hire_date: "2022-06-01", manager_id: 101 },
      { id: 103, name: "Charlie Davis", department_id: 1, salary: 95000, hire_date: "2023-01-10", manager_id: 101 },
      { id: 104, name: "Diana Prince", department_id: 2, salary: 130000, hire_date: "2020-11-20", manager_id: null },
      { id: 105, name: "Evan Wright", department_id: 2, salary: 105000, hire_date: "2022-08-15", manager_id: 104 },
      { id: 106, name: "Fiona Gallagher", department_id: 3, salary: 88000, hire_date: "2023-04-05", manager_id: null },
      { id: 107, name: "George Clark", department_id: 3, salary: 72000, hire_date: "2024-02-12", manager_id: 106 },
      { id: 108, name: "Hannah Abbott", department_id: 4, salary: 110000, hire_date: "2021-09-01", manager_id: null },
      { id: 109, name: "Ian Malcolm", department_id: 4, salary: 92000, hire_date: "2023-07-22", manager_id: 108 },
      { id: 110, name: "Julia Roberts", department_id: null, salary: 65000, hire_date: "2024-05-10", manager_id: null }
    ],
    customers: [
      { id: 1, name: "Acme Corp", email: "contact@acme.com", country: "USA", signup_date: "2022-01-15" },
      { id: 2, name: "Globex Inc", email: "support@globex.com", country: "UK", signup_date: "2022-03-20" },
      { id: 3, name: "Soylent Corp", email: "info@soylent.com", country: "Germany", signup_date: "2023-05-10" },
      { id: 4, name: "Initech LLC", email: "peter@initech.com", country: "USA", signup_date: "2023-09-01" },
      { id: 5, name: "Umbrella Corp", email: "albert@umbrella.com", country: "Japan", signup_date: "2024-01-05" }
    ],
    orders: [
      { id: 1001, customer_id: 1, order_date: "2024-01-15", total_amount: 1250.00, status: "COMPLETED" },
      { id: 1002, customer_id: 1, order_date: "2024-02-20", total_amount: 450.00, status: "COMPLETED" },
      { id: 1003, customer_id: 2, order_date: "2024-02-28", total_amount: 2800.00, status: "COMPLETED" },
      { id: 1004, customer_id: 3, order_date: "2024-03-10", total_amount: 150.00, status: "CANCELLED" },
      { id: 1005, customer_id: 4, order_date: "2024-03-15", total_amount: 920.00, status: "COMPLETED" },
      { id: 1006, customer_id: 1, order_date: "2024-04-01", total_amount: 3100.00, status: "COMPLETED" },
      { id: 1007, customer_id: 4, order_date: "2024-04-12", total_amount: 75.00, status: "PENDING" },
      { id: 1008, customer_id: 2, order_date: "2024-04-20", total_amount: 1600.00, status: "COMPLETED" }
    ],
    products: [
      { id: 201, name: "Mechanical Keyboard", category: "Electronics", price: 120.00, stock: 45 },
      { id: 202, name: "Wireless Mouse", category: "Electronics", price: 65.00, stock: 80 },
      { id: 203, name: "4K Monitor 27-inch", category: "Electronics", price: 450.00, stock: 20 },
      { id: 204, name: "Ergonomic Desk Chair", category: "Furniture", price: 350.00, stock: 15 },
      { id: 205, name: "Standing Desk 60x30", category: "Furniture", price: 550.00, stock: 10 },
      { id: 206, name: "USB-C Hub 7-in-1", category: "Accessories", price: 45.00, stock: 120 },
      { id: 207, name: "Noise Cancelling Headphones", category: "Audio", price: 280.00, stock: 35 },
      { id: 208, name: "Desk Pad Leather", category: "Accessories", price: 35.00, stock: 90 }
    ]
  };

  const SAMPLE_MONGO = {
    users: [
      { _id: "u101", username: "alice_dev", email: "alice@tech.io", role: "admin", age: 29, status: "ACTIVE", tags: ["backend", "node", "k8s"], address: { city: "San Francisco", state: "CA" } },
      { _id: "u102", username: "bob_coder", email: "bob@tech.io", role: "user", age: 24, status: "ACTIVE", tags: ["frontend", "react"], address: { city: "New York", state: "NY" } },
      { _id: "u103", username: "charlie_arch", email: "charlie@tech.io", role: "admin", age: 38, status: "INACTIVE", tags: ["cloud", "security", "sql"], address: { city: "London", state: "UK" } },
      { _id: "u104", username: "diana_lead", email: "diana@tech.io", role: "user", age: 31, status: "ACTIVE", tags: ["fullstack", "mongo", "docker"], address: { city: "Seattle", state: "WA" } },
      { _id: "u105", username: "evan_eng", email: "evan@tech.io", role: "user", age: 22, status: "ACTIVE", tags: ["junior", "javascript"], address: { city: "Austin", state: "TX" } }
    ],
    orders: [
      { _id: "ord_01", customerId: "u101", status: "COMPLETED", orderDate: "2024-01-15T10:00:00Z", totalAmount: 420.00, items: [{ sku: "KBD", qty: 2, price: 120 }, { sku: "MOU", qty: 3, price: 60 }] },
      { _id: "ord_02", customerId: "u102", status: "COMPLETED", orderDate: "2024-02-01T14:30:00Z", totalAmount: 120.00, items: [{ sku: "KBD", qty: 1, price: 120 }] },
      { _id: "ord_03", customerId: "u101", status: "COMPLETED", orderDate: "2024-02-18T09:15:00Z", totalAmount: 950.00, items: [{ sku: "MON", qty: 2, price: 450 }, { sku: "HUB", qty: 1, price: 50 }] },
      { _id: "ord_04", customerId: "u104", status: "CANCELLED", orderDate: "2024-03-05T16:00:00Z", totalAmount: 350.00, items: [{ sku: "CHR", qty: 1, price: 350 }] },
      { _id: "ord_05", customerId: "u102", status: "COMPLETED", orderDate: "2024-03-22T11:45:00Z", totalAmount: 280.00, items: [{ sku: "HDP", qty: 1, price: 280 }] },
      { _id: "ord_06", customerId: "u105", status: "PENDING", orderDate: "2024-04-10T15:20:00Z", totalAmount: 85.00, items: [{ sku: "PAD", qty: 1, price: 35 }, { sku: "HUB", qty: 1, price: 50 }] }
    ],
    products: [
      { _id: "p1", name: "Mechanical Keyboard", category: "Hardware", price: 120, ratings: [5, 4, 5, 4], inStock: true },
      { _id: "p2", name: "Wireless Mouse", category: "Hardware", price: 60, ratings: [4, 4, 3, 5], inStock: true },
      { _id: "p3", name: "4K Monitor", category: "Displays", price: 450, ratings: [5, 5, 5, 5], inStock: false },
      { _id: "p4", name: "Ergonomic Chair", category: "Furniture", price: 350, ratings: [4, 5, 4], inStock: true }
    ]
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function allQuestions() {
    return window.BACKEND_PRACTICE_QUESTIONS || [];
  }

  function filteredQuestions() {
    return allQuestions().filter((q) => {
      if (state.currentSection !== "all" && q.section !== state.currentSection) return false;
      if (state.currentLevel !== "all" && q.level !== state.currentLevel) return false;
      if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase();
        const matchesTitle = q.title.toLowerCase().includes(query);
        const matchesPrompt = q.prompt.toLowerCase().includes(query);
        const matchesCategory = q.category.toLowerCase().includes(query);
        if (!matchesTitle && !matchesPrompt && !matchesCategory) return false;
      }
      return true;
    });
  }

  function currentQuestion() {
    const list = filteredQuestions();
    return list[state.currentIndex] || list[0] || null;
  }

  // ---------------------------------------------------------------------------
  // IN-BROWSER EXECUTION ENGINES
  // ---------------------------------------------------------------------------

  // 1. In-browser Node.js execution sandbox
  async function executeNodeCode(userCode) {
    state.consoleLogs = [];
    const logCapture = (...args) => {
      const msg = args.map(a => (typeof a === "object" ? JSON.stringify(a) : String(a))).join(" ");
      state.consoleLogs.push({ type: "log", message: msg });
    };
    const errorCapture = (...args) => {
      const msg = args.map(a => (typeof a === "object" ? JSON.stringify(a) : String(a))).join(" ");
      state.consoleLogs.push({ type: "error", message: msg });
    };

    // Shims for standard Node.js built-ins
    const mockEvents = {
      EventEmitter: class EventEmitter {
        constructor() { this._e = {}; }
        on(event, fn) { (this._e[event] = this._e[event] || []).push(fn); return this; }
        once(event, fn) {
          const wrapper = (...args) => { this.removeListener(event, wrapper); fn(...args); };
          return this.on(event, wrapper);
        }
        emit(event, ...args) { (this._e[event] || []).forEach(fn => fn(...args)); return true; }
        removeListener(event, fn) { this._e[event] = (this._e[event] || []).filter(f => f !== fn); return this; }
        off(event, fn) { return this.removeListener(event, fn); }
      }
    };

    const mockBuffer = {
      from: (val, enc) => ({ val, toString: (e) => String(val), length: String(val).length }),
      alloc: (size) => ({ length: size, fill: 0 }),
      allocUnsafe: (size) => ({ length: size }),
      concat: (list) => ({ list, toString: () => list.map(b => (b.toString ? b.toString() : String(b))).join("") })
    };

    const mockRequire = (mod) => {
      if (mod === "events") return mockEvents;
      if (mod === "buffer") return { Buffer: mockBuffer };
      if (mod === "path") return {
        join: (...p) => p.join("/").replace(/\/+/g, "/"),
        resolve: (...p) => "/" + p.join("/").replace(/\/+/g, "/"),
        basename: (p) => p.split("/").pop(),
        extname: (p) => "." + p.split(".").pop()
      };
      if (mod === "stream" || mod === "stream/promises") return {
        pipeline: async (...streams) => true,
        Readable: class { pipe(dest) { return dest; } },
        Writable: class { write(chunk) { return true; } end() {} }
      };
      return {};
    };

    const moduleObj = { exports: {} };
    try {
      const fn = new Function("require", "module", "exports", "console", "Buffer", userCode);
      fn(mockRequire, moduleObj, moduleObj.exports, { log: logCapture, error: errorCapture }, mockBuffer);
      return { success: true, exported: moduleObj.exports };
    } catch (err) {
      errorCapture("Execution Error: " + err.message);
      return { success: false, error: err.message };
    }
  }

  // 2. In-browser SQL Relational Engine (fast lightweight query interpreter)
  function executeSqlQuery(sqlQuery) {
    state.consoleLogs = [];
    const query = (sqlQuery || "").trim().replace(/;+$/, "");
    if (!query) return [];

    try {
      // Determine target primary table from FROM clause
      const fromMatch = query.match(/FROM\s+([a-zA-Z0-9_]+)/i);
      const tableName = fromMatch ? fromMatch[1].toLowerCase() : "employees";
      let rows = (SAMPLE_DB[tableName] || SAMPLE_DB.employees).map(r => ({ ...r }));

      // Handle simple INNER JOIN if present
      const joinMatch = query.match(/JOIN\s+([a-zA-Z0-9_]+)\s+(?:[a-zA-Z0-9_]+\s+)?ON\s+([a-zA-Z0-9_.]+)\s*=\s*([a-zA-Z0-9_.]+)/i);
      if (joinMatch) {
        const joinTable = joinMatch[1].toLowerCase();
        const rightRows = SAMPLE_DB[joinTable] || [];
        const joined = [];
        rows.forEach(l => {
          const matched = rightRows.find(r => r.id === l.department_id || r.id === l.customer_id);
          if (matched) {
            joined.push({ ...l, department: matched.name, location: matched.location, customer_name: matched.name, country: matched.country });
          }
        });
        if (joined.length) rows = joined;
      }

      // Handle simple WHERE filter
      const whereMatch = query.match(/WHERE\s+([^;]+?)(?:\s+GROUP\s+BY|\s+ORDER\s+BY|\s+LIMIT|$)/i);
      if (whereMatch) {
        const condition = whereMatch[1].trim();
        if (condition.includes(">")) {
          const [col, val] = condition.split(">").map(s => s.trim().replace(/^[a-zA-Z0-9_.]+\./, ""));
          const numVal = Number(val);
          if (!isNaN(numVal)) rows = rows.filter(r => Number(r[col]) > numVal);
        } else if (condition.includes("=")) {
          const [col, val] = condition.split("=").map(s => s.trim().replace(/['"]/g, "").replace(/^[a-zA-Z0-9_.]+\./, ""));
          rows = rows.filter(r => String(r[col]).toLowerCase() === val.toLowerCase());
        }
      }

      // Handle ORDER BY
      const orderMatch = query.match(/ORDER\s+BY\s+([a-zA-Z0-9_.]+)(?:\s+(ASC|DESC))?/i);
      if (orderMatch) {
        const orderCol = orderMatch[1].replace(/^[a-zA-Z0-9_.]+\./, "");
        const desc = (orderMatch[2] || "").toUpperCase() === "DESC";
        rows.sort((a, b) => {
          if (a[orderCol] < b[orderCol]) return desc ? 1 : -1;
          if (a[orderCol] > b[orderCol]) return desc ? -1 : 1;
          return 0;
        });
      }

      // Handle LIMIT
      const limitMatch = query.match(/LIMIT\s+(\d+)/i);
      if (limitMatch) {
        rows = rows.slice(0, Number(limitMatch[1]));
      }

      return rows;
    } catch (err) {
      state.consoleLogs.push({ type: "error", message: "SQL Parser Error: " + err.message });
      return [];
    }
  }

  // 3. In-browser MongoDB Query/Aggregation Engine
  function executeMongoQuery(mongoCode) {
    state.consoleLogs = [];
    const code = (mongoCode || "").trim().replace(/;+$/, "");

    try {
      // Mock db object
      const db = {
        users: {
          find: (filter = {}, projection = {}) => {
            let res = SAMPLE_MONGO.users.filter(doc => matchMongoFilter(doc, filter));
            return createMongoCursor(res, projection);
          },
          aggregate: (pipeline = []) => runAggregationPipeline(SAMPLE_MONGO.users, pipeline)
        },
        orders: {
          find: (filter = {}, projection = {}) => {
            let res = SAMPLE_MONGO.orders.filter(doc => matchMongoFilter(doc, filter));
            return createMongoCursor(res, projection);
          },
          aggregate: (pipeline = []) => runAggregationPipeline(SAMPLE_MONGO.orders, pipeline)
        },
        products: {
          find: (filter = {}, projection = {}) => {
            let res = SAMPLE_MONGO.products.filter(doc => matchMongoFilter(doc, filter));
            return createMongoCursor(res, projection);
          },
          aggregate: (pipeline = []) => runAggregationPipeline(SAMPLE_MONGO.products, pipeline)
        }
      };

      const evalFn = new Function("db", "return " + code);
      const res = evalFn(db);
      if (res && typeof res.toArray === "function") return res.toArray();
      return Array.isArray(res) ? res : [res];
    } catch (err) {
      state.consoleLogs.push({ type: "error", message: "Mongo Query Error: " + err.message });
      return [];
    }
  }

  function matchMongoFilter(doc, filter) {
    if (!filter || Object.keys(filter).length === 0) return true;
    for (const [key, val] of Object.entries(filter)) {
      if (typeof val === "object" && val !== null) {
        if ("$gte" in val && !(doc[key] >= val.$gte)) return false;
        if ("$gt" in val && !(doc[key] > val.$gt)) return false;
        if ("$lte" in val && !(doc[key] <= val.$lte)) return false;
        if ("$lt" in val && !(doc[key] < val.$lt)) return false;
        if ("$in" in val && !val.$in.includes(doc[key])) return false;
      } else if (doc[key] !== val) {
        return false;
      }
    }
    return true;
  }

  function createMongoCursor(docs, projection) {
    let result = docs.map(d => ({ ...d }));
    const cursor = {
      sort: (sortObj) => {
        const [field, dir] = Object.entries(sortObj)[0] || [];
        if (field) result.sort((a, b) => (dir === -1 ? (b[field] > a[field] ? 1 : -1) : (a[field] > b[field] ? 1 : -1)));
        return cursor;
      },
      limit: (n) => { result = result.slice(0, n); return cursor; },
      skip: (n) => { result = result.slice(n); return cursor; },
      toArray: () => result
    };
    return cursor;
  }

  function runAggregationPipeline(docs, pipeline) {
    let current = docs.map(d => ({ ...d }));
    pipeline.forEach(stage => {
      if (stage.$match) {
        current = current.filter(d => matchMongoFilter(d, stage.$match));
      } else if (stage.$group) {
        const groups = {};
        current.forEach(d => {
          const grpKey = stage.$group._id === null ? "all" : (d[stage.$group._id.replace("$", "")] || "unknown");
          if (!groups[grpKey]) groups[grpKey] = { _id: grpKey, count: 0, total: 0 };
          groups[grpKey].count++;
          if (stage.$group.totalSpent || stage.$group.totalSales || stage.$group.totalAmount) {
            groups[grpKey].total += (d.totalAmount || d.price || 0);
          }
        });
        current = Object.values(groups);
      } else if (stage.$sort) {
        const [field, dir] = Object.entries(stage.$sort)[0] || [];
        if (field) current.sort((a, b) => (dir === -1 ? 1 : -1));
      } else if (stage.$limit) {
        current = current.slice(0, stage.$limit);
      }
    });
    return current;
  }

  // ---------------------------------------------------------------------------
  // TEST RUNNER
  // ---------------------------------------------------------------------------
  async function runAutomatedTests() {
    const q = currentQuestion();
    if (!q || !Array.isArray(q.testCases)) return [];

    let executionOutput = null;
    if (q.section === "node") {
      const res = await executeNodeCode(state.currentCode);
      executionOutput = res.exported || res;
    } else if (q.section === "sql") {
      executionOutput = executeSqlQuery(state.currentCode);
    } else if (q.section === "mongodb") {
      executionOutput = executeMongoQuery(state.currentCode);
    }

    state.lastExecutionResult = executionOutput;

    const results = [];
    for (const tc of q.testCases) {
      let passed = false;
      let message = "";
      try {
        const testFn = eval(tc.test);
        const res = testFn(executionOutput, state.currentCode);
        passed = Boolean(res && res.passed);
        message = (res && res.message) || (passed ? "Passed" : "Assertion failed");
      } catch (err) {
        passed = false;
        message = "Test exception: " + err.message;
      }
      results.push({ id: tc.id, description: tc.description, passed, message });
    }

    renderRightPanel(results);
    return results;
  }

  // ---------------------------------------------------------------------------
  // RENDERING & UI UPDATES
  // ---------------------------------------------------------------------------
  function updateStatsBadge() {
    const stats = window.DIMBackendStorage ? window.DIMBackendStorage.getStats() : { solvedCount: 0, total: 180 };
    const badge = byId("be-global-stats-badge");
    if (badge) {
      badge.textContent = `${stats.solvedCount} / ${stats.total} Solved (${stats.percentage}%)`;
    }
  }

  function renderNavigatorStrip() {
    const strip = byId("be-navigator-strip");
    if (!strip) return;

    const questions = filteredQuestions();
    const storage = window.DIMBackendStorage;

    strip.innerHTML = questions.map((q, idx) => {
      const prog = storage ? storage.getQuestionProgress(q.id) : null;
      const isCompleted = prog && prog.isAccepted;
      const isActive = idx === state.currentIndex;
      const classes = [
        "be-nav-pill",
        isActive ? "active" : "",
        isCompleted ? "completed" : ""
      ].filter(Boolean).join(" ");

      return `<button class="${classes}" data-index="${idx}" type="button" title="${q.title}">
        <span>${isCompleted ? "✓" : "Q" + q.number}</span>
      </button>`;
    }).join("");

    strip.querySelectorAll(".be-nav-pill").forEach(pill => {
      pill.addEventListener("click", () => {
        state.currentIndex = Number(pill.dataset.index);
        loadCurrentQuestion();
      });
    });
  }

  function loadCurrentQuestion() {
    const q = currentQuestion();
    if (!q) return;

    // Load saved draft if present, else starter code
    const storage = window.DIMBackendStorage;
    const prog = storage ? storage.getQuestionProgress(q.id) : null;

    if (prog && prog.draft && (prog.draft.code || prog.draft.js || prog.draft.sql)) {
      state.currentCode = prog.draft.code || prog.draft.js || prog.draft.sql;
    } else {
      state.currentCode = (q.starterCode && (q.starterCode.js || q.starterCode.sql || q.starterCode.code)) || "";
    }

    // Update Problem panel
    byId("be-problem-title").textContent = `Q${q.number}: ${q.title}`;
    byId("be-problem-prompt").textContent = q.prompt;

    const levelBadge = byId("be-level-badge");
    if (levelBadge) {
      levelBadge.className = `be-badge-level be-badge-${q.level}`;
      levelBadge.textContent = q.level.toUpperCase();
    }

    const secBadge = byId("be-section-badge");
    if (secBadge) {
      secBadge.textContent = q.category;
    }

    const reqList = byId("be-requirements-list");
    if (reqList) {
      reqList.innerHTML = (q.requirements || []).map(r => `<li>${r}</li>`).join("");
    }

    const hintContent = byId("be-hint-content");
    if (hintContent) {
      hintContent.textContent = q.solutionHint || "No hint provided for this challenge.";
    }

    // Update Editor
    const editor = byId("be-code-editor");
    if (editor) {
      editor.value = state.currentCode;
    }

    renderNavigatorStrip();
    renderRightPanel([]);
  }

  function renderRightPanel(testResults = []) {
    const body = byId("be-prev-body");
    if (!body) return;

    const q = currentQuestion();
    const tab = state.activeRightTab;

    if (tab === "tests") {
      if (!testResults || !testResults.length) {
        body.innerHTML = `<div style="color: var(--be-text-muted); text-align: center; padding: 40px 20px;">
          <p>Click <strong>Run Tests</strong> or <strong>Submit</strong> to evaluate your solution against test assertions.</p>
        </div>`;
        return;
      }
      body.innerHTML = testResults.map(tc => `
        <div class="be-test-card ${tc.passed ? "passed" : "failed"}">
          <span class="be-test-status ${tc.passed ? "passed" : "failed"}">${tc.passed ? "PASS" : "FAIL"}</span>
          <div class="be-test-details">
            <h5>${tc.description}</h5>
            <p>${tc.message}</p>
          </div>
        </div>
      `).join("");
    } else if (tab === "console") {
      const logs = state.consoleLogs || [];
      if (!logs.length) {
        body.innerHTML = `<div style="color: var(--be-text-muted); font-size: 13px; font-family: monospace;">// No console output recorded.</div>`;
        return;
      }
      body.innerHTML = `<div class="be-console-log">${logs.map(l => `
        <div class="be-log-entry ${l.type === "error" ? "be-log-error" : ""}">
          ${l.type === "error" ? "✖ " : "› "} ${l.message}
        </div>
      `).join("")}</div>`;
    } else { // "results" tab
      if (q && q.section === "sql") {
        const rows = state.lastExecutionResult || [];
        if (!Array.isArray(rows) || !rows.length) {
          body.innerHTML = `<div style="color: var(--be-text-muted); padding: 20px; font-family: monospace;">No SQL rows returned yet. Click <strong>Run Query</strong> to execute against sample tables.</div>`;
          return;
        }
        const cols = Object.keys(rows[0]);
        body.innerHTML = `
          <div style="font-size: 12px; color: #94A3B8; margin-bottom: 8px;">Returned ${rows.length} rows:</div>
          <table class="be-table-viewer">
            <thead><tr>${cols.map(c => `<th>${c}</th>`).join("")}</tr></thead>
            <tbody>${rows.map(r => `<tr>${cols.map(c => `<td>${r[c] !== null && r[c] !== undefined ? r[c] : "NULL"}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        `;
      } else if (q && q.section === "mongodb") {
        const docs = state.lastExecutionResult || [];
        body.innerHTML = `
          <div style="font-size: 12px; color: #94A3B8; margin-bottom: 8px;">Output Documents (${Array.isArray(docs) ? docs.length : 1}):</div>
          <pre class="be-json-viewer">${JSON.stringify(docs, null, 2)}</pre>
        `;
      } else {
        body.innerHTML = `
          <div style="font-size: 12px; color: #94A3B8; margin-bottom: 8px;">Exported Output:</div>
          <pre class="be-json-viewer">${JSON.stringify(state.lastExecutionResult || "// Click Run to execute Node.js logic", null, 2)}</pre>
        `;
      }
    }
  }

  function showToast(message, type = "success") {
    const existing = document.querySelector(".be-toast");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.className = `be-toast ${type}`;
    toast.innerHTML = `<span>${type === "success" ? "✓" : "✖"}</span><span>${message}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 200);
    }, 3500);
  }

  async function handleSubmit() {
    if (state.isSubmitting) return;
    state.isSubmitting = true;
    const submitBtn = byId("be-btn-submit");
    if (submitBtn) submitBtn.textContent = "Verifying...";

    try {
      const results = await runAutomatedTests();
      const isAccepted = results.length > 0 && results.every(r => r.passed);
      const q = currentQuestion();

      if (q && window.DIMBackendStorage) {
        await window.DIMBackendStorage.recordSubmission(
          q,
          { code: state.currentCode },
          results,
          isAccepted
        );

        showToast(
          isAccepted
            ? `🎉 Accepted! Q${q.number} solved and saved.`
            : `Submitted Q${q.number} (${results.filter(r => r.passed).length}/${results.length} tests passed).`,
          isAccepted ? "success" : "error"
        );

        renderNavigatorStrip();
        updateStatsBadge();
      }
    } catch (err) {
      showToast("Error processing submission: " + err.message, "error");
    } finally {
      state.isSubmitting = false;
      if (submitBtn) submitBtn.textContent = "✓ Submit";
    }
  }

  // ---------------------------------------------------------------------------
  // INITIALIZATION
  // ---------------------------------------------------------------------------
  function init() {
    // Check URL params for track
    const params = new URLSearchParams(window.location.search);
    const trackParam = params.get("track");
    if (trackParam && ["node", "sql", "mongodb"].includes(trackParam.toLowerCase())) {
      state.currentSection = trackParam.toLowerCase();
    }

    // Bind section tabs
    document.querySelectorAll(".be-sec-tab").forEach(tab => {
      if (tab.dataset.sec === state.currentSection) tab.classList.add("active");
      else tab.classList.remove("active");

      tab.addEventListener("click", () => {
        document.querySelectorAll(".be-sec-tab").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        state.currentSection = tab.dataset.sec;
        state.currentIndex = 0;
        loadCurrentQuestion();
      });
    });

    // Bind level buttons
    document.querySelectorAll(".be-level-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".be-level-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        state.currentLevel = btn.dataset.level;
        state.currentIndex = 0;
        loadCurrentQuestion();
      });
    });

    // Bind search input
    const searchInput = byId("be-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value.trim();
        state.currentIndex = 0;
        loadCurrentQuestion();
      });
    }

    // Bind editor typing with auto-save draft
    const editor = byId("be-code-editor");
    if (editor) {
      let draftTimer = null;
      editor.addEventListener("input", (e) => {
        state.currentCode = e.target.value;
        clearTimeout(draftTimer);
        draftTimer = setTimeout(() => {
          const q = currentQuestion();
          if (q && window.DIMBackendStorage) {
            window.DIMBackendStorage.saveDraft(q.id, { code: state.currentCode });
          }
        }, 300);
      });
    }

    // Bind Right panel tabs
    document.querySelectorAll(".be-prev-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".be-prev-tab").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        state.activeRightTab = tab.dataset.tab;
        renderRightPanel();
      });
    });

    // Action buttons
    const runBtn = byId("be-btn-run");
    if (runBtn) {
      runBtn.addEventListener("click", async () => {
        state.activeRightTab = "results";
        document.querySelectorAll(".be-prev-tab").forEach(t => t.classList.toggle("active", t.dataset.tab === "results"));
        await runAutomatedTests();
      });
    }

    const submitBtn = byId("be-btn-submit");
    if (submitBtn) {
      submitBtn.addEventListener("click", handleSubmit);
    }

    const resetBtn = byId("be-btn-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        const q = currentQuestion();
        if (q && q.starterCode) {
          state.currentCode = q.starterCode.js || q.starterCode.sql || q.starterCode.code || "";
          if (editor) editor.value = state.currentCode;
          showToast("Code reset to template.", "success");
        }
      });
    }

    const exportBtn = byId("be-btn-export");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        if (window.DIMBackendStorage) {
          window.DIMBackendStorage.exportAllData();
          showToast("Solutions exported as JSON.", "success");
        }
      });
    }

    loadCurrentQuestion();
    updateStatsBadge();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
