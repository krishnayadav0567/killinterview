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
    files: {},
    activeFile: "index.js",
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
  function safeSerializeConsoleArg(val) {
    if (val === undefined) return { kind: "primitive", text: "undefined" };
    if (val === null) return { kind: "primitive", text: "null" };
    if (typeof val === "function") return { kind: "primitive", text: `[Function: ${val.name || "anonymous"}]` };
    if (val instanceof Error) {
      return { kind: "object", preview: `${val.name}: ${val.message}`, value: { name: val.name, message: val.message, stack: val.stack } };
    }
    if (typeof val === "object") {
      try {
        const seen = new WeakSet();
        const cloned = JSON.parse(JSON.stringify(val, (k, v) => {
          if (typeof v === "function") return `[Function: ${v.name || "anonymous"}]`;
          if (v === undefined) return "undefined";
          if (typeof v === "object" && v !== null) {
            if (seen.has(v)) return "[Circular]";
            seen.add(v);
          }
          return v;
        }));
        const preview = Array.isArray(cloned)
          ? `Array(${cloned.length}) ${JSON.stringify(cloned).slice(0, 70)}${JSON.stringify(cloned).length > 70 ? "..." : ""}`
          : `${JSON.stringify(cloned).slice(0, 80)}${JSON.stringify(cloned).length > 80 ? "..." : ""}`;
        return { kind: "object", preview, value: cloned };
      } catch (e) {
        return { kind: "primitive", text: String(val) };
      }
    }
    return { kind: "primitive", text: String(val) };
  }

  function transpileBasicESM(code) {
    return String(code || "")
      .replace(/^\s*import\s+\{\s*([^}]+)\s*\}\s+from\s+['"]([^'"]+)['"];?/gm, "const { $1 } = require('$2');")
      .replace(/^\s*import\s+([a-zA-Z0-9_$]+)\s+from\s+['"]([^'"]+)['"];?/gm, "const $1 = require('$2');")
      .replace(/^\s*export\s+default\s+/gm, "module.exports = ")
      .replace(/^\s*export\s+(?:async\s+)?function\s+([a-zA-Z0-9_$]+)/gm, "exports.$1 = function $1")
      .replace(/^\s*export\s+(?:const|let|var)\s+([a-zA-Z0-9_$]+)\s*=/gm, "exports.$1 =");
  }

  async function executeNodeCode(userCode, allFiles = null) {
    state.consoleLogs = [];
    const captureEntry = (type, args) => {
      const items = args.map(safeSerializeConsoleArg);
      const msg = items.map(it => (it.kind === "object" ? JSON.stringify(it.value) : it.text)).join(" ");
      state.consoleLogs.push({ type, message: msg, items });
    };
    const logCapture = (...args) => captureEntry("log", args);
    const errorCapture = (...args) => captureEntry("error", args);

    // In-memory Virtual File System for fs / fs/promises
    const vfs = {
      "test.txt": "Hello from Node.js virtual file!",
      "./test.txt": "Hello from Node.js virtual file!",
      "contacts.txt": "Alice: +1-555-0101\nBob: +1-555-0102\n",
      "./contacts.txt": "Alice: +1-555-0101\nBob: +1-555-0102\n",
      "sample.txt": "Stream chunk 1 | Stream chunk 2 | Stream chunk 3",
      "./sample.txt": "Stream chunk 1 | Stream chunk 2 | Stream chunk 3"
    };
    const normPath = (p) => String(p || "").replace(/^\.\//, "");
    if (allFiles && typeof allFiles === "object") {
      Object.entries(allFiles).forEach(([fname, fcontent]) => {
        const k = normPath(fname);
        vfs[k] = String(fcontent || "");
        vfs["./" + k] = String(fcontent || "");
      });
    }

    const mockFs = {
      writeFileSync: (p, data) => { vfs[normPath(p)] = String(data); vfs["./" + normPath(p)] = String(data); },
      appendFileSync: (p, data) => {
        const k = normPath(p);
        vfs[k] = (vfs[k] || "") + String(data);
        vfs["./" + k] = vfs[k];
      },
      readFileSync: (p, enc) => {
        const k = normPath(p);
        if (!(k in vfs)) throw new Error("ENOENT: no such file or directory, open '" + p + "'");
        return enc ? vfs[k] : mockBuffer.from(vfs[k]);
      },
      unlinkSync: (p) => { const k = normPath(p); delete vfs[k]; delete vfs["./" + k]; },
      existsSync: (p) => normPath(p) in vfs,
      statSync: (p) => ({ isFile: () => normPath(p) in vfs, size: (vfs[normPath(p)] || "").length }),
      readFile: (p, encOrCb, maybeCb) => {
        const cb = typeof encOrCb === "function" ? encOrCb : maybeCb;
        const enc = typeof encOrCb === "string" ? encOrCb : null;
        setTimeout(() => {
          try {
            const data = mockFs.readFileSync(p, enc);
            if (cb) cb(null, data);
          } catch (e) {
            if (cb) cb(e);
          }
        }, 0);
      },
      writeFile: (p, data, cb) => {
        setTimeout(() => {
          mockFs.writeFileSync(p, data);
          if (cb) cb(null);
        }, 0);
      },
      createReadStream: (p) => ({
        _data: vfs[normPath(p)] || "",
        on(ev, fn) {
          if (ev === "data") fn(this._data);
          if (ev === "end") fn();
          return this;
        },
        pipe(dest) {
          if (dest && typeof dest.write === "function") dest.write(this._data);
          if (dest && typeof dest.end === "function") dest.end();
          return dest;
        }
      }),
      createWriteStream: (p) => ({
        write(chunk) { mockFs.appendFileSync(p, chunk); return true; },
        end() {}
      }),
      promises: {
        readFile: async (p, enc) => mockFs.readFileSync(p, enc),
        writeFile: async (p, data) => mockFs.writeFileSync(p, data),
        appendFile: async (p, data) => mockFs.appendFileSync(p, data)
      }
    };

    const mockUrl = {
      parse: (rawUrl, parseQueryString = false) => {
        const u = new URL(String(rawUrl || "/"), "http://localhost");
        const query = parseQueryString ? Object.fromEntries(u.searchParams.entries()) : u.search.replace(/^\?/, "");
        return { pathname: u.pathname, path: u.pathname + u.search, search: u.search, query };
      },
      URL,
      URLSearchParams
    };

    const mockHttp = {
      createServer: (handler) => {
        const server = {
          _handler: handler,
          listen: (port, cb) => { if (typeof cb === "function") cb(); return server; },
          _handle: (method = "GET", reqUrl = "/", body = null, headers = {}) => {
            const req = { method: method.toUpperCase(), url: reqUrl, headers, body };
            const resState = { statusCode: 200, headers: {}, body: "" };
            const res = {
              statusCode: 200,
              setHeader: (k, v) => { resState.headers[k.toLowerCase()] = v; },
              writeHead: (code, hdrs = {}) => {
                resState.statusCode = code;
                Object.entries(hdrs).forEach(([k, v]) => { resState.headers[k.toLowerCase()] = v; });
              },
              write: (chunk) => { resState.body += String(chunk); },
              end: (chunk) => {
                if (chunk !== undefined) resState.body += String(chunk);
                if (res.statusCode && resState.statusCode === 200) resState.statusCode = res.statusCode;
              }
            };
            if (typeof handler === "function") handler(req, res);
            resState.statusCode = res.statusCode !== 200 ? res.statusCode : resState.statusCode;
            return resState;
          }
        };
        return server;
      }
    };

    const createExpressRouter = () => {
      const routes = [];
      const middlewares = [];
      const addRoute = (method, path, ...handlers) => {
        routes.push({ method, path, handlers });
      };
      const router = {
        use: (pathOrFn, maybeFn) => {
          if (typeof pathOrFn === "string" && maybeFn && maybeFn._isRouter) {
            maybeFn._routes.forEach(r => routes.push({ ...r, path: (pathOrFn.replace(/\/$/, "") + r.path) || "/" }));
          } else if (typeof pathOrFn === "function") {
            middlewares.push(pathOrFn);
          } else if (typeof pathOrFn === "string" && typeof maybeFn === "function") {
            middlewares.push((req, res, next) => req.path.startsWith(pathOrFn) ? maybeFn(req, res, next) : next());
          }
        },
        get: (p, ...h) => addRoute("GET", p, ...h),
        post: (p, ...h) => addRoute("POST", p, ...h),
        put: (p, ...h) => addRoute("PUT", p, ...h),
        patch: (p, ...h) => addRoute("PATCH", p, ...h),
        delete: (p, ...h) => addRoute("DELETE", p, ...h),
        listen: (port, cb) => { if (typeof cb === "function") cb(); return router; },
        _isRouter: true,
        _routes: routes,
        _dispatch: async (method = "GET", rawUrl = "/", opts = {}) => {
          const u = new URL(rawUrl, "http://localhost");
          const req = {
            method: method.toUpperCase(),
            url: rawUrl,
            path: u.pathname,
            query: Object.fromEntries(u.searchParams.entries()),
            params: {},
            headers: opts.headers || {},
            cookies: opts.cookies || {},
            body: opts.body || {},
            file: opts.file || null,
            user: opts.user || null
          };
          const out = { status: 200, headers: {}, cookies: {}, body: null, redirectedTo: null, rendered: null };
          const res = {
            status: (code) => { out.status = code; return res; },
            setHeader: (k, v) => { out.headers[k.toLowerCase()] = v; return res; },
            set: (k, v) => { out.headers[k.toLowerCase()] = v; return res; },
            cookie: (k, v, cOpts) => { out.cookies[k] = { value: v, options: cOpts || {} }; return res; },
            clearCookie: (k) => { delete out.cookies[k]; return res; },
            send: (data) => { out.body = data; return res; },
            json: (data) => { out.body = data; return res; },
            end: (data) => { if (data !== undefined) out.body = data; return res; },
            redirect: (target) => { out.status = out.status === 200 ? 302 : out.status; out.redirectedTo = target; return res; },
            render: (view, locals = {}) => { out.rendered = { view, locals }; out.body = out.rendered; return res; }
          };

          let stopped = false;
          for (const mw of middlewares) {
            let nextCalled = false;
            await mw(req, res, () => { nextCalled = true; });
            if (!nextCalled || out.body !== null || out.redirectedTo !== null) {
              stopped = true;
              break;
            }
          }
          if (!stopped) {
            const matched = routes.find(r => {
              if (r.method !== req.method) return false;
              const rParts = r.path.split("/").filter(Boolean);
              const uParts = req.path.split("/").filter(Boolean);
              if (rParts.length !== uParts.length) return false;
              const params = {};
              for (let i = 0; i < rParts.length; i++) {
                if (rParts[i].startsWith(":")) params[rParts[i].slice(1)] = uParts[i];
                else if (rParts[i] !== uParts[i]) return false;
              }
              req.params = params;
              return true;
            });
            if (matched) {
              for (const h of matched.handlers) {
                let nextCalled = false;
                await h(req, res, () => { nextCalled = true; });
                if (!nextCalled && (out.body !== null || out.redirectedTo !== null)) break;
              }
            } else {
              out.status = 404;
              out.body = { error: "Not Found" };
            }
          }
          return out;
        }
      };
      return router;
    };

    const mockExpress = () => createExpressRouter();
    mockExpress.json = () => (req, res, next) => next();
    mockExpress.urlencoded = () => (req, res, next) => next();
    mockExpress.static = () => (req, res, next) => next();
    mockExpress.Router = () => createExpressRouter();

    const mockJwt = {
      sign: (payload, secret) => {
        const hdr = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
        const body = btoa(JSON.stringify(payload));
        const sig = btoa(String(secret || "secret") + "." + body).slice(0, 12);
        return `${hdr}.${body}.${sig}`;
      },
      verify: (token, secret) => {
        if (!token || typeof token !== "string" || token.split(".").length !== 3) {
          throw new Error("Invalid token");
        }
        const [, body, sig] = token.split(".");
        const expectedSig = btoa(String(secret || "secret") + "." + body).slice(0, 12);
        if (sig !== expectedSig) throw new Error("Invalid signature");
        return JSON.parse(atob(body));
      },
      decode: (token) => {
        const parts = String(token || "").split(".");
        return parts.length === 3 ? JSON.parse(atob(parts[1])) : null;
      }
    };

    const mockMongoose = {
      connect: async () => ({ connection: { readyState: 1 } }),
      Schema: class Schema {
        constructor(def, opts) { this.definition = def; this.options = opts || {}; }
      },
      model: (name, schema) => {
        const store = [];
        return {
          modelName: name,
          schema,
          create: async (doc) => {
            const item = { _id: "id_" + (store.length + 1), ...doc };
            store.push(item);
            return item;
          },
          find: async (filter = {}) => store.filter(d => Object.entries(filter).every(([k, v]) => d[k] === v)),
          findOne: async (filter = {}) => store.find(d => Object.entries(filter).every(([k, v]) => d[k] === v)) || null,
          findById: async (id) => store.find(d => d._id === id) || null,
          findByIdAndUpdate: async (id, upd) => {
            const idx = store.findIndex(d => d._id === id);
            if (idx === -1) return null;
            store[idx] = { ...store[idx], ...(upd.$set || upd) };
            return store[idx];
          },
          findByIdAndDelete: async (id) => {
            const idx = store.findIndex(d => d._id === id);
            if (idx === -1) return null;
            return store.splice(idx, 1)[0];
          }
        };
      }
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
      from: (val) => ({ val, toString: () => String(val), length: String(val).length }),
      alloc: (size) => ({ length: size, fill: 0 }),
      allocUnsafe: (size) => ({ length: size }),
      concat: (list) => ({ list, toString: () => list.map(b => (b.toString ? b.toString() : String(b))).join("") })
    };

    const mockCluster = {
      isPrimary: true,
      isMaster: true,
      workers: [],
      fork: () => { const w = { id: mockCluster.workers.length + 1 }; mockCluster.workers.push(w); return w; },
      on: () => mockCluster
    };

    const mockCrypto = {
      randomBytes: (n) => ({ toString: () => "a1b2c3d4e5f6".slice(0, n * 2) }),
      createHmac: (alg, key) => ({
        _val: "",
        update(str) { this._val += String(str); return this; },
        digest() {
          let hash = 0;
          const full = String(key) + ":" + this._val;
          for (let i = 0; i < full.length; i++) hash = ((hash << 5) - hash + full.charCodeAt(i)) | 0;
          return Math.abs(hash).toString(16).padStart(8, "0");
        }
      }),
      createHash: (alg) => mockCrypto.createHmac(alg, "hash")
    };

    const mockRequire = (mod) => {
      if (mod === "fs") return mockFs;
      if (mod === "fs/promises") return mockFs.promises;
      if (mod === "http") return mockHttp;
      if (mod === "url") return mockUrl;
      if (mod === "os") return { cpus: () => [{}, {}, {}, {}], platform: () => "linux", arch: () => "x64" };
      if (mod === "cluster") return mockCluster;
      if (mod === "crypto") return mockCrypto;
      if (mod === "express") return mockExpress;
      if (mod === "jsonwebtoken") return mockJwt;
      if (mod === "mongoose") return mockMongoose;
      if (mod === "multer") {
        const m = () => ({ single: () => (req, res, next) => next() });
        m.diskStorage = (cfg) => cfg;
        return m;
      }
      if (mod === "socket.io") {
        return { Server: class { constructor() { this._h = {}; } on(e, f) { this._h[e] = f; } emit() {} } };
      }
      if (mod === "events") return mockEvents;
      if (mod === "buffer") return { Buffer: mockBuffer };
      if (mod === "path") return {
        join: (...p) => p.join("/").replace(/\/+/g, "/"),
        resolve: (...p) => "/" + p.join("/").replace(/\/+/g, "/"),
        basename: (p) => p.split("/").pop(),
        extname: (p) => "." + p.split(".").pop()
      };
      if (mod === "stream" || mod === "stream/promises") return {
        pipeline: async () => true,
        Readable: class { pipe(dest) { return dest; } },
        Writable: class { write() { return true; } end() {} }
      };

      // Resolve user-created files (e.g. require('./math') or require('./utils/helper.js'))
      if (allFiles && (mod.startsWith("./") || mod.startsWith("../") || mod.startsWith("/"))) {
        const clean = mod.replace(/^\.\//, "").replace(/^\//, "");
        const candidates = [clean, clean + ".js", clean + ".json", clean + "/index.js"];
        const matchedName = candidates.find(c => Object.prototype.hasOwnProperty.call(allFiles, c));
        if (matchedName) {
          if (moduleCache[matchedName]) return moduleCache[matchedName].exports;
          if (matchedName.endsWith(".json")) {
            const parsed = JSON.parse(allFiles[matchedName] || "{}");
            moduleCache[matchedName] = { exports: parsed };
            return parsed;
          }
          const subMod = { exports: {} };
          moduleCache[matchedName] = subMod;
          const subCode = transpileBasicESM(allFiles[matchedName]);
          const subFn = new Function("require", "module", "exports", "console", "Buffer", "process", subCode);
          subFn(mockRequire, subMod, subMod.exports, { log: logCapture, info: logCapture, warn: logCapture, error: errorCapture }, mockBuffer, mockProcess);
          return subMod.exports;
        }
        throw new Error(`Cannot find module '${mod}'`);
      }

      return {};
    };

    const moduleCache = {};
    const mockProcess = { version: "v20.11.0", platform: "linux", env: { PORT: "8000", NODE_ENV: "development" } };
    const moduleObj = { exports: {} };
    try {
      const compiled = transpileBasicESM(userCode);
      const fn = new Function("require", "module", "exports", "console", "Buffer", "process", compiled);
      fn(mockRequire, moduleObj, moduleObj.exports, { log: logCapture, info: logCapture, warn: logCapture, error: errorCapture }, mockBuffer, mockProcess);
      return { success: true, exported: moduleObj.exports };
    } catch (err) {
      const fullErr = `${err.name || "Error"}: ${err.message}${err.stack ? "\n" + err.stack : ""}`;
      errorCapture(fullErr);
      return { success: false, error: fullErr };
    }
  }

  // 2. In-browser SQL Relational Engine (supports SELECT, DISTINCT, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT)
  function executeSqlQuery(sqlQuery) {
    state.consoleLogs = [];
    const cleaned = (sqlQuery || "")
      .replace(/--[^\n]*/g, "")
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/;+$/, "");
    if (!cleaned) return [];

    const stripPrefix = (col) => String(col || "").trim().replace(/^[a-zA-Z0-9_]+\./, "");

    const evalCondition = (row, condStr) => {
      const c = condStr.trim();
      if (!c) return true;
      // Handle OR (split outside parentheses/quotes)
      if (/\s+OR\s+/i.test(c)) {
        return c.split(/\s+OR\s+/i).some(part => evalCondition(row, part));
      }
      // Handle AND
      if (/\s+AND\s+/i.test(c) && !/BETWEEN/i.test(c)) {
        return c.split(/\s+AND\s+/i).every(part => evalCondition(row, part));
      }
      // Handle BETWEEN ... AND ...
      const betweenMatch = c.match(/^([a-zA-Z0-9_.]+)\s+BETWEEN\s+([^\s]+)\s+AND\s+([^\s]+)$/i);
      if (betweenMatch) {
        const col = stripPrefix(betweenMatch[1]);
        const v1 = Number(betweenMatch[2].replace(/['"]/g, ""));
        const v2 = Number(betweenMatch[3].replace(/['"]/g, ""));
        const rv = row[col];
        return rv !== null && rv !== undefined && Number(rv) >= v1 && Number(rv) <= v2;
      }
      // Handle IS NOT NULL / IS NULL
      const isNullMatch = c.match(/^([a-zA-Z0-9_.]+)\s+IS\s+(NOT\s+)?NULL$/i);
      if (isNullMatch) {
        const col = stripPrefix(isNullMatch[1]);
        const isNull = row[col] === null || row[col] === undefined;
        return isNullMatch[2] ? !isNull : isNull;
      }
      // Handle IN (...)
      const inMatch = c.match(/^([a-zA-Z0-9_.]+)\s+(NOT\s+)?IN\s*\(([^)]+)\)$/i);
      if (inMatch) {
        const col = stripPrefix(inMatch[1]);
        const items = inMatch[3].split(",").map(s => s.trim().replace(/^['"]|['"]$/g, "").toLowerCase());
        const matched = items.includes(String(row[col] ?? "").toLowerCase());
        return inMatch[2] ? !matched : matched;
      }
      // Handle LIKE
      const likeMatch = c.match(/^([a-zA-Z0-9_.]+)\s+LIKE\s+['"]([^'"]+)['"]$/i);
      if (likeMatch) {
        const col = stripPrefix(likeMatch[1]);
        const pattern = "^" + likeMatch[2].replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/%/g, ".*").replace(/_/g, ".") + "$";
        return new RegExp(pattern, "i").test(String(row[col] ?? ""));
      }
      // Handle scalar subquery e.g. salary > (SELECT AVG(salary) FROM employees)
      const subqMatch = c.match(/^([a-zA-Z0-9_.]+)\s*(>=|<=|!=|<>|>|<|=)\s*\((SELECT\s+.+)\)$/i);
      if (subqMatch) {
        const col = stripPrefix(subqMatch[1]);
        const op = subqMatch[2];
        const subRows = executeSqlQuery(subqMatch[3]);
        const subVal = subRows.length ? Object.values(subRows[0])[0] : null;
        const rv = Number(row[col]);
        const sv = Number(subVal);
        if (op === ">") return rv > sv;
        if (op === "<") return rv < sv;
        if (op === ">=") return rv >= sv;
        if (op === "<=") return rv <= sv;
        if (op === "=" ) return rv === sv;
        if (op === "!=" || op === "<>") return rv !== sv;
      }
      // Handle standard comparison operators
      const cmpMatch = c.match(/^([a-zA-Z0-9_.()]+)\s*(>=|<=|!=|<>|>|<|=)\s*(.+)$/);
      if (cmpMatch) {
        const rawCol = cmpMatch[1];
        const col = stripPrefix(rawCol);
        const op = cmpMatch[2];
        const rawVal = cmpMatch[3].trim().replace(/^['"]|['"]$/g, "");
        const rv = row[col] !== undefined ? row[col] : row[rawCol];
        if (rv === null || rv === undefined) return false;
        const numR = Number(rv);
        const numV = Number(rawVal);
        const bothNum = rawVal !== "" && !isNaN(numR) && !isNaN(numV);
        if (op === ">") return bothNum ? numR > numV : String(rv) > rawVal;
        if (op === "<") return bothNum ? numR < numV : String(rv) < rawVal;
        if (op === ">=") return bothNum ? numR >= numV : String(rv) >= rawVal;
        if (op === "<=") return bothNum ? numR <= numV : String(rv) <= rawVal;
        if (op === "!=" || op === "<>") return bothNum ? numR !== numV : String(rv).toLowerCase() !== rawVal.toLowerCase();
        return bothNum ? numR === numV : String(rv).toLowerCase() === rawVal.toLowerCase();
      }
      return true;
    };

    const computeAgg = (groupRows, expr) => {
      const m = expr.match(/^(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*([^)]+)\s*\)$/i);
      if (!m) return null;
      const fn = m[1].toUpperCase();
      const arg = stripPrefix(m[2].trim());
      if (fn === "COUNT") {
        if (arg === "*") return groupRows.length;
        return groupRows.filter(r => r[arg] !== null && r[arg] !== undefined).length;
      }
      const nums = groupRows.map(r => Number(r[arg])).filter(n => !isNaN(n));
      if (!nums.length) return 0;
      if (fn === "SUM") return Number(nums.reduce((a, b) => a + b, 0).toFixed(2));
      if (fn === "AVG") return Number((nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2));
      if (fn === "MIN") return Math.min(...nums);
      if (fn === "MAX") return Math.max(...nums);
      return 0;
    };

    try {
      const fromMatch = cleaned.match(/FROM\s+([a-zA-Z0-9_]+)(?:\s+(?:AS\s+)?([a-zA-Z0-9_]+))?/i);
      const tableName = fromMatch ? fromMatch[1].toLowerCase() : "employees";
      let rows = (SAMPLE_DB[tableName] || SAMPLE_DB.employees).map(r => ({ ...r }));

      // Handle INNER JOIN / LEFT JOIN
      const joinMatch = cleaned.match(/(LEFT\s+)?(?:INNER\s+)?JOIN\s+([a-zA-Z0-9_]+)(?:\s+(?:AS\s+)?([a-zA-Z0-9_]+))?\s+ON\s+([a-zA-Z0-9_.]+)\s*=\s*([a-zA-Z0-9_.]+)/i);
      if (joinMatch) {
        const isLeft = Boolean(joinMatch[1]);
        const joinTable = joinMatch[2].toLowerCase();
        const rightRows = SAMPLE_DB[joinTable] || [];
        const leftKey = stripPrefix(joinMatch[4]);
        const rightKey = stripPrefix(joinMatch[5]);
        const joined = [];
        rows.forEach(l => {
          const matched = rightRows.find(r =>
            (l[leftKey] !== undefined && r[rightKey] !== undefined && l[leftKey] === r[rightKey]) ||
            (l[rightKey] !== undefined && r[leftKey] !== undefined && l[rightKey] === r[leftKey])
          );
          if (matched) {
            const extra = {};
            if (joinTable === "departments") {
              extra.department = matched.name;
              extra.department_name = matched.name;
              extra.location = matched.location;
            } else if (joinTable === "customers") {
              extra.customer_name = matched.name;
              extra.country = matched.country;
              extra.email = matched.email;
            } else if (joinTable === "employees") {
              extra.manager_name = matched.name;
            }
            joined.push({ ...matched, ...l, ...extra });
          } else if (isLeft) {
            joined.push({ ...l, department: null, department_name: null, location: null, customer_name: null, manager_name: null });
          }
        });
        rows = joined;
      }

      // Handle WHERE
      const whereMatch = cleaned.match(/WHERE\s+(.+?)(?:\s+GROUP\s+BY|\s+HAVING|\s+ORDER\s+BY|\s+LIMIT|$)/i);
      if (whereMatch) {
        rows = rows.filter(r => evalCondition(r, whereMatch[1]));
      }

      // Parse SELECT list
      const selectMatch = cleaned.match(/^SELECT\s+(DISTINCT\s+)?(.+?)\s+FROM\s+/i);
      const isDistinct = Boolean(selectMatch && selectMatch[1]);
      const selectRaw = selectMatch ? selectMatch[2].trim() : "*";
      const selectCols = selectRaw === "*" ? ["*"] : selectRaw.split(",").map(s => s.trim());

      const hasAgg = selectCols.some(c => /\b(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(c));
      const groupMatch = cleaned.match(/GROUP\s+BY\s+([a-zA-Z0-9_.,\s]+?)(?:\s+HAVING|\s+ORDER\s+BY|\s+LIMIT|$)/i);

      if (groupMatch || hasAgg) {
        const groupCols = groupMatch ? groupMatch[1].split(",").map(c => stripPrefix(c)) : [];
        const groups = new Map();
        rows.forEach(r => {
          const key = groupCols.length ? groupCols.map(gc => r[gc] ?? "NULL").join("||") : "__ALL__";
          if (!groups.has(key)) groups.set(key, []);
          groups.get(key).push(r);
        });

        let aggRows = [];
        groups.forEach(grpRows => {
          const outRow = {};
          groupCols.forEach(gc => { outRow[gc] = grpRows[0][gc]; });
          selectCols.forEach(colExpr => {
            const aliasMatch = colExpr.match(/^(.+?)\s+AS\s+([a-zA-Z0-9_]+)$/i);
            const expr = aliasMatch ? aliasMatch[1].trim() : colExpr;
            const outKey = aliasMatch ? aliasMatch[2].trim() : stripPrefix(expr);
            if (/\b(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(expr)) {
              outRow[outKey] = computeAgg(grpRows, expr);
              outRow[expr] = outRow[outKey];
            } else {
              const k = stripPrefix(expr);
              outRow[outKey] = grpRows[0][k];
            }
          });
          aggRows.push(outRow);
        });

        // Clean internal duplicate keys if alias was used
        aggRows = aggRows.map(r => {
          const clean = {};
          selectCols.forEach(colExpr => {
            const aliasMatch = colExpr.match(/^(.+?)\s+AS\s+([a-zA-Z0-9_]+)$/i);
            const outKey = aliasMatch ? aliasMatch[2].trim() : stripPrefix(colExpr);
            clean[outKey] = r[outKey];
          });
          return clean;
        });

        // Handle HAVING
        const havingMatch = cleaned.match(/HAVING\s+(.+?)(?:\s+ORDER\s+BY|\s+LIMIT|$)/i);
        if (havingMatch) {
          aggRows = aggRows.filter(r => evalCondition(r, havingMatch[1]));
        }
        rows = aggRows;
      } else if (selectCols[0] !== "*") {
        rows = rows.map(r => {
          const projected = {};
          selectCols.forEach(colExpr => {
            const aliasMatch = colExpr.match(/^(.+?)\s+AS\s+([a-zA-Z0-9_]+)$/i);
            const expr = aliasMatch ? aliasMatch[1].trim() : colExpr;
            const outKey = aliasMatch ? aliasMatch[2].trim() : stripPrefix(expr);
            const k = stripPrefix(expr);
            projected[outKey] = r[k] !== undefined ? r[k] : null;
          });
          return projected;
        });
      }

      if (isDistinct) {
        const seen = new Set();
        rows = rows.filter(r => {
          const sig = JSON.stringify(r);
          if (seen.has(sig)) return false;
          seen.add(sig);
          return true;
        });
      }

      // Handle ORDER BY
      const orderMatch = cleaned.match(/ORDER\s+BY\s+([a-zA-Z0-9_.()]+)(?:\s+(ASC|DESC))?/i);
      if (orderMatch) {
        const orderCol = stripPrefix(orderMatch[1]);
        const desc = (orderMatch[2] || "").toUpperCase() === "DESC";
        rows.sort((a, b) => {
          const av = a[orderCol];
          const bv = b[orderCol];
          if (av === bv) return 0;
          if (av === null || av === undefined) return 1;
          if (bv === null || bv === undefined) return -1;
          return av < bv ? (desc ? 1 : -1) : (desc ? -1 : 1);
        });
      }

      // Handle LIMIT
      const limitMatch = cleaned.match(/LIMIT\s+(\d+)/i);
      if (limitMatch) {
        rows = rows.slice(0, Number(limitMatch[1]));
      }

      return rows;
    } catch (err) {
      const fullErr = `SQL ${err.name || "Error"}: ${err.message}${err.stack ? "\n" + err.stack : ""}`;
      state.consoleLogs.push({ type: "error", message: fullErr });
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
      const fullErr = `Mongo ${err.name || "Error"}: ${err.message}${err.stack ? "\n" + err.stack : ""}`;
      state.consoleLogs.push({ type: "error", message: fullErr });
      return [];
    }
  }

  function getNestedVal(obj, path) {
    return String(path).split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function matchMongoFilter(doc, filter) {
    if (!filter || Object.keys(filter).length === 0) return true;
    for (const [key, val] of Object.entries(filter)) {
      if (key === "$or" && Array.isArray(val)) {
        if (!val.some(sub => matchMongoFilter(doc, sub))) return false;
        continue;
      }
      if (key === "$and" && Array.isArray(val)) {
        if (!val.every(sub => matchMongoFilter(doc, sub))) return false;
        continue;
      }
      const docVal = getNestedVal(doc, key);
      if (typeof val === "object" && val !== null && !(val instanceof RegExp)) {
        if ("$gte" in val && !(docVal >= val.$gte)) return false;
        if ("$gt" in val && !(docVal > val.$gt)) return false;
        if ("$lte" in val && !(docVal <= val.$lte)) return false;
        if ("$lt" in val && !(docVal < val.$lt)) return false;
        if ("$ne" in val && docVal === val.$ne) return false;
        if ("$in" in val) {
          if (Array.isArray(docVal)) {
            if (!docVal.some(el => val.$in.includes(el))) return false;
          } else if (!val.$in.includes(docVal)) return false;
        }
        if ("$nin" in val) {
          if (Array.isArray(docVal)) {
            if (docVal.some(el => val.$nin.includes(el))) return false;
          } else if (val.$nin.includes(docVal)) return false;
        }
        if ("$exists" in val) {
          const exists = docVal !== undefined;
          if (Boolean(val.$exists) !== exists) return false;
        }
        if ("$regex" in val) {
          const re = val.$regex instanceof RegExp ? val.$regex : new RegExp(val.$regex, val.$options || "");
          if (!re.test(String(docVal ?? ""))) return false;
        }
      } else if (val instanceof RegExp) {
        if (!val.test(String(docVal ?? ""))) return false;
      } else if (Array.isArray(docVal)) {
        if (!docVal.includes(val)) return false;
      } else if (docVal !== val) {
        return false;
      }
    }
    return true;
  }

  function applyMongoProjection(doc, projection) {
    if (!projection || Object.keys(projection).length === 0) return doc;
    const entries = Object.entries(projection);
    const hasIncludes = entries.some(([k, v]) => k !== "_id" && v === 1);
    if (hasIncludes) {
      const out = {};
      if (projection._id !== 0 && doc._id !== undefined) out._id = doc._id;
      entries.forEach(([k, v]) => {
        if (v === 1) {
          const val = getNestedVal(doc, k);
          if (val !== undefined) out[k] = val;
        }
      });
      return out;
    }
    const out = { ...doc };
    entries.forEach(([k, v]) => {
      if (v === 0) delete out[k];
    });
    return out;
  }

  function createMongoCursor(docs, projection) {
    let result = docs.map(d => applyMongoProjection({ ...d }, projection));
    const cursor = {
      sort: (sortObj) => {
        const [field, dir] = Object.entries(sortObj)[0] || [];
        if (field) {
          result.sort((a, b) => {
            const av = getNestedVal(a, field);
            const bv = getNestedVal(b, field);
            if (av === bv) return 0;
            return dir === -1 ? (bv > av ? 1 : -1) : (av > bv ? 1 : -1);
          });
        }
        return cursor;
      },
      limit: (n) => { result = result.slice(0, n); return cursor; },
      skip: (n) => { result = result.slice(n); return cursor; },
      count: () => result.length,
      toArray: () => result
    };
    return cursor;
  }

  function runAggregationPipeline(docs, pipeline) {
    let current = docs.map(d => ({ ...d }));
    pipeline.forEach(stage => {
      if (stage.$match) {
        current = current.filter(d => matchMongoFilter(d, stage.$match));
      } else if (stage.$unwind) {
        const path = (typeof stage.$unwind === "string" ? stage.$unwind : stage.$unwind.path || "").replace(/^\$/, "");
        const unwound = [];
        current.forEach(d => {
          const arr = getNestedVal(d, path);
          if (Array.isArray(arr)) {
            arr.forEach(el => unwound.push({ ...d, [path]: el }));
          }
        });
        current = unwound;
      } else if (stage.$group) {
        const groups = {};
        const idExpr = stage.$group._id;
        current.forEach(d => {
          const grpKey = idExpr === null ? null : (typeof idExpr === "string" && idExpr.startsWith("$") ? getNestedVal(d, idExpr.slice(1)) : idExpr);
          const mapKey = String(grpKey);
          if (!groups[mapKey]) groups[mapKey] = { _id: grpKey, _items: [] };
          groups[mapKey]._items.push(d);
        });
        current = Object.values(groups).map(g => {
          const out = { _id: g._id };
          Object.entries(stage.$group).forEach(([field, expr]) => {
            if (field === "_id") return;
            if (typeof expr === "object" && expr !== null) {
              if ("$sum" in expr) {
                if (expr.$sum === 1) out[field] = g._items.length;
                else {
                  const f = String(expr.$sum).replace(/^\$/, "");
                  out[field] = Number(g._items.reduce((s, x) => s + (Number(getNestedVal(x, f)) || 0), 0).toFixed(2));
                }
              } else if ("$avg" in expr) {
                const f = String(expr.$avg).replace(/^\$/, "");
                const vals = g._items.map(x => Number(getNestedVal(x, f))).filter(n => !isNaN(n));
                out[field] = vals.length ? Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2)) : 0;
              } else if ("$min" in expr) {
                const f = String(expr.$min).replace(/^\$/, "");
                out[field] = Math.min(...g._items.map(x => Number(getNestedVal(x, f)) || 0));
              } else if ("$max" in expr) {
                const f = String(expr.$max).replace(/^\$/, "");
                out[field] = Math.max(...g._items.map(x => Number(getNestedVal(x, f)) || 0));
              }
            }
          });
          return out;
        });
      } else if (stage.$project) {
        current = current.map(d => applyMongoProjection(d, stage.$project));
      } else if (stage.$sort) {
        const [field, dir] = Object.entries(stage.$sort)[0] || [];
        if (field) {
          current.sort((a, b) => {
            const av = getNestedVal(a, field);
            const bv = getNestedVal(b, field);
            if (av === bv) return 0;
            return dir === -1 ? (bv > av ? 1 : -1) : (av > bv ? 1 : -1);
          });
        }
      } else if (stage.$limit) {
        current = current.slice(0, stage.$limit);
      } else if (stage.$skip) {
        current = current.slice(stage.$skip);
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
      const entryFile = "index.js";
      const entryCode = (state.files && state.files[entryFile] !== undefined) ? state.files[entryFile] : state.currentCode;
      const res = await executeNodeCode(entryCode, state.files);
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
        const res = await testFn(executionOutput, state.currentCode, state.consoleLogs);
        passed = Boolean(res && res.passed);
        message = (res && res.message) || (passed ? "Passed" : "Assertion failed");
      } catch (err) {
        passed = false;
        message = "Test exception: " + err.message;
      }
      results.push({ id: tc.id, description: tc.description, passed, message });
    }

    saveQuestionOutput(q.id, executionOutput, state.consoleLogs, results);
    renderRightPanel(results);
    return results;
  }

  function saveActiveQuestionState(q) {
    if (!q) return;
    try {
      window.localStorage.setItem("be-last-active-state", JSON.stringify({
        section: state.currentSection,
        level: state.currentLevel,
        questionId: q.id
      }));
    } catch (e) {}
  }

  function saveQuestionOutput(questionId, executionResult, consoleLogs, testResults) {
    if (!questionId) return;
    try {
      const raw = window.localStorage.getItem("be-last-outputs-v1");
      const map = raw ? JSON.parse(raw) : {};
      let safeResult = executionResult;
      try {
        JSON.stringify(executionResult);
      } catch (e) {
        safeResult = String(executionResult);
      }
      map[questionId] = {
        lastExecutionResult: safeResult,
        consoleLogs: Array.isArray(consoleLogs) ? consoleLogs : [],
        testResults: Array.isArray(testResults) ? testResults : []
      };
      window.localStorage.setItem("be-last-outputs-v1", JSON.stringify(map));
    } catch (e) {}
  }

  function getSavedQuestionOutput(questionId) {
    if (!questionId) return null;
    try {
      const raw = window.localStorage.getItem("be-last-outputs-v1");
      const map = raw ? JSON.parse(raw) : {};
      return map[questionId] || null;
    } catch (e) {
      return null;
    }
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

  function getEntryFileName(q) {
    if (q && q.section === "sql") return "query.sql";
    if (q && q.section === "mongodb") return "query.js";
    return "index.js";
  }

  function persistCurrentFiles(q) {
    if (!q || !window.DIMBackendStorage) return;
    const entry = getEntryFileName(q);
    window.DIMBackendStorage.saveDraft(q.id, {
      code: state.files[entry] !== undefined ? state.files[entry] : state.currentCode,
      files: state.files,
      activeFile: state.activeFile
    });
  }

  function renderFileTabs() {
    const tabsEl = byId("be-file-tabs");
    const addBtn = byId("be-btn-add-file");
    const q = currentQuestion();
    if (!tabsEl || !q) return;

    const entry = getEntryFileName(q);
    const isNode = q.section === "node";
    if (addBtn) addBtn.hidden = !isNode;

    const activeLbl = byId("be-active-file-label");
    if (activeLbl) activeLbl.textContent = state.activeFile;

    const vfsEl = byId("be-vfs-list");
    if (vfsEl) {
      if (isNode) {
        vfsEl.hidden = false;
        vfsEl.innerHTML = `<div class="be-vfs-title">Virtual fs</div>` +
          ["test.txt", "contacts.txt", "sample.txt"].map(f => `<div class="be-vfs-item">📝 ${f}</div>`).join("");
      } else {
        vfsEl.hidden = true;
        vfsEl.innerHTML = "";
      }
    }

    const names = Object.keys(state.files);
    tabsEl.innerHTML = names.map(name => {
      const isActive = name === state.activeFile;
      const canClose = isNode && name !== entry;
      return `<button type="button" class="be-file-tab ${isActive ? "active" : ""}" data-file="${name}" title="${name}">
        <span class="be-file-name">📄 ${name}</span>${canClose ? `<span class="be-file-close" data-close="${name}" title="Remove ${name}">×</span>` : ""}
      </button>`;
    }).join("");

    tabsEl.querySelectorAll(".be-file-tab").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const closeName = e.target && e.target.dataset && e.target.dataset.close;
        if (closeName) {
          e.stopPropagation();
          delete state.files[closeName];
          if (state.activeFile === closeName) {
            state.activeFile = entry;
          }
          state.currentCode = state.files[state.activeFile] || "";
          const editor = byId("be-code-editor");
          if (editor) editor.value = state.currentCode;
          persistCurrentFiles(q);
          renderFileTabs();
          return;
        }
        const fileName = btn.dataset.file;
        if (!fileName || fileName === state.activeFile) return;
        state.files[state.activeFile] = state.currentCode;
        state.activeFile = fileName;
        state.currentCode = state.files[fileName] || "";
        const editor = byId("be-code-editor");
        if (editor) editor.value = state.currentCode;
        persistCurrentFiles(q);
        renderFileTabs();
      });
    });
  }

  function loadCurrentQuestion() {
    const q = currentQuestion();
    if (!q) return;

    // Load saved draft (multi-file or single-file) if present, else starter code
    const storage = window.DIMBackendStorage;
    const prog = storage ? storage.getQuestionProgress(q.id) : null;
    const entry = getEntryFileName(q);
    const starter = (q.starterCode && (q.starterCode.js || q.starterCode.sql || q.starterCode.code)) || "";

    if (prog && prog.draft && prog.draft.files && typeof prog.draft.files === "object" && Object.keys(prog.draft.files).length > 0) {
      state.files = { ...prog.draft.files };
      state.activeFile = (prog.draft.activeFile && state.files[prog.draft.activeFile] !== undefined) ? prog.draft.activeFile : entry;
      state.currentCode = state.files[state.activeFile] || "";
    } else if (prog && prog.draft && (prog.draft.code || prog.draft.js || prog.draft.sql)) {
      const code = prog.draft.code || prog.draft.js || prog.draft.sql;
      state.files = { [entry]: code };
      state.activeFile = entry;
      state.currentCode = code;
    } else {
      state.files = { [entry]: starter };
      state.activeFile = entry;
      state.currentCode = starter;
    }

    renderFileTabs();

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

    saveActiveQuestionState(q);

    const savedOut = getSavedQuestionOutput(q.id);
    state.lastExecutionResult = savedOut ? savedOut.lastExecutionResult : null;
    state.consoleLogs = savedOut ? (savedOut.consoleLogs || []) : [];

    renderSchemaViewer(q);
    renderNavigatorStrip();
    renderRightPanel(savedOut ? (savedOut.testResults || []) : []);
  }

  function renderSchemaViewer(q) {
    const container = byId("be-schema-viewer");
    if (!container) return;

    if (!q || (q.section !== "sql" && q.section !== "mongodb")) {
      container.hidden = true;
      container.innerHTML = "";
      return;
    }

    container.hidden = false;
    const isSql = q.section === "sql";
    const dataset = isSql ? SAMPLE_DB : SAMPLE_MONGO;
    const names = Object.keys(dataset);
    const activeName = (state.activeSchemaTab && dataset[state.activeSchemaTab]) ? state.activeSchemaTab : names[0];

    const renderBody = (name) => {
      const rows = dataset[name] || [];
      if (isSql) {
        if (!rows.length) return `<div style="padding:10px;color:#94A3B8;font-size:12px;">Empty table</div>`;
        const cols = Object.keys(rows[0]);
        return `
          <div class="be-schema-table-wrap">
            <table class="be-schema-table">
              <thead><tr>${cols.map(c => `<th>${c}</th>`).join("")}</tr></thead>
              <tbody>${rows.map(r => `<tr>${cols.map(c => `<td>${r[c] === null || r[c] === undefined ? "NULL" : r[c]}</td>`).join("")}</tr>`).join("")}</tbody>
            </table>
          </div>
        `;
      }
      return `
        <div class="be-schema-table-wrap">
          <pre class="be-schema-json">${JSON.stringify(rows, null, 2)}</pre>
        </div>
      `;
    };

    container.innerHTML = `
      <div class="be-schema-header">
        <h4>${isSql ? "📊 SQL Sample Tables" : "🍃 MongoDB Sample Collections"}</h4>
      </div>
      <div class="be-schema-tabs">
        ${names.map(n => `<button type="button" class="be-schema-tab ${n === activeName ? "active" : ""}" data-schema="${n}">${n} (${dataset[n].length})</button>`).join("")}
      </div>
      <div id="be-schema-body">${renderBody(activeName)}</div>
    `;

    container.querySelectorAll(".be-schema-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeSchemaTab = btn.dataset.schema;
        container.querySelectorAll(".be-schema-tab").forEach(b => b.classList.toggle("active", b === btn));
        const bodyEl = byId("be-schema-body");
        if (bodyEl) bodyEl.innerHTML = renderBody(state.activeSchemaTab);
      });
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderConsoleEntry(entry) {
    const prefix = entry.type === "error" ? "✖ " : "› ";
    const items = Array.isArray(entry.items) && entry.items.length
      ? entry.items
      : [{ kind: "primitive", text: entry.message }];

    const content = items.map(it => {
      if (it.kind === "object") {
        return `<details class="be-console-obj"><summary>${escapeHtml(it.preview)}</summary><pre>${escapeHtml(JSON.stringify(it.value, null, 2))}</pre></details>`;
      }
      return `<span>${escapeHtml(it.text)}</span>`;
    }).join(" ");

    return `<div class="be-log-entry ${entry.type === "error" ? "be-log-error" : ""}">${prefix}${content}</div>`;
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
      body.innerHTML = `<div class="be-console-log">${logs.map(renderConsoleEntry).join("")}</div>`;
    } else { // "results" tab
      const errLogs = (state.consoleLogs || []).filter(l => l.type === "error");
      const errHtml = errLogs.length
        ? `<div style="background: rgba(239,68,68,0.12); border: 1px solid #EF4444; border-radius: 6px; padding: 12px; margin-bottom: 12px;">
             <div style="font-size: 12px; font-weight: 700; color: #FCA5A5; margin-bottom: 6px;">✖ Full Error Details</div>
             <pre style="margin: 0; white-space: pre-wrap; word-break: break-word; font-size: 12px; font-family: monospace; color: #FECACA;">${errLogs.map(e => e.message).join("\n\n")}</pre>
           </div>`
        : "";

      if (q && q.section === "sql") {
        const rows = state.lastExecutionResult || [];
        if (!Array.isArray(rows) || !rows.length) {
          body.innerHTML = errHtml + `<div style="color: var(--be-text-muted); padding: 20px; font-family: monospace;">No SQL rows returned yet. Click <strong>Run</strong> to execute against sample tables.</div>`;
          return;
        }
        const cols = Object.keys(rows[0]);
        body.innerHTML = errHtml + `
          <div style="font-size: 12px; color: #94A3B8; margin-bottom: 8px;">Returned ${rows.length} rows:</div>
          <table class="be-table-viewer">
            <thead><tr>${cols.map(c => `<th>${c}</th>`).join("")}</tr></thead>
            <tbody>${rows.map(r => `<tr>${cols.map(c => `<td>${r[c] !== null && r[c] !== undefined ? r[c] : "NULL"}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        `;
      } else if (q && q.section === "mongodb") {
        const docs = state.lastExecutionResult || [];
        body.innerHTML = errHtml + `
          <div style="font-size: 12px; color: #94A3B8; margin-bottom: 8px;">Output Documents (${Array.isArray(docs) ? docs.length : 1}):</div>
          <pre class="be-json-viewer">${JSON.stringify(docs, null, 2)}</pre>
        `;
      } else {
        const logs = (state.consoleLogs || []).filter(l => l.type !== "error");
        const logsHtml = logs.length
          ? `<div style="font-size: 12px; color: #94A3B8; margin-bottom: 6px;">Console Output:</div>
             <div class="be-console-log" style="margin-bottom: 14px;">${logs.map(renderConsoleEntry).join("")}</div>`
          : "";
        body.innerHTML = `
          ${errHtml}
          ${logsHtml}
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

  function formatDocumentCode(rawCode, section) {
    const code = String(rawCode || "").replace(/\r\n/g, "\n");
    if (!code.trim()) return code;

    if (section === "sql") {
      // Preserve leading comment lines, format SQL clauses cleanly
      const lines = code.split("\n");
      const commentLines = [];
      const bodyLines = [];
      lines.forEach(l => {
        if (!bodyLines.length && l.trim().startsWith("--")) commentLines.push(l.trim());
        else bodyLines.push(l.trim());
      });
      let sql = bodyLines.join(" ").replace(/\s+/g, " ").trim();
      const keywords = [
        "SELECT DISTINCT", "SELECT", "FROM", "INNER JOIN", "LEFT JOIN", "RIGHT JOIN",
        "JOIN", "ON", "WHERE", "GROUP BY", "HAVING", "ORDER BY", "LIMIT", "AND", "OR",
        "AS", "ASC", "DESC", "IN", "BETWEEN", "LIKE", "IS NOT NULL", "IS NULL",
        "COUNT", "SUM", "AVG", "MIN", "MAX"
      ];
      keywords.forEach(kw => {
        const re = new RegExp("\\b" + kw.replace(/ /g, "\\s+") + "\\b", "gi");
        sql = sql.replace(re, kw);
      });
      ["FROM", "INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "WHERE", "GROUP BY", "HAVING", "ORDER BY", "LIMIT"].forEach(cl => {
        const re = new RegExp("\\s+(" + cl + ")\\b", "g");
        sql = sql.replace(re, "\n$1");
      });
      const prefix = commentLines.length ? commentLines.join("\n") + "\n" : "";
      return prefix + sql + (sql.endsWith(";") ? "" : ";");
    }

    // JS / Node.js / MongoDB 2-space indent formatter
    const rawLines = code.split("\n");
    let indent = 0;
    const formatted = [];
    for (let i = 0; i < rawLines.length; i++) {
      const trimmed = rawLines[i].trim();
      if (!trimmed) {
        if (formatted.length && formatted[formatted.length - 1] !== "") formatted.push("");
        continue;
      }
      if (/^[}\])]/.test(trimmed)) indent = Math.max(0, indent - 1);
      formatted.push("  ".repeat(indent) + trimmed);
      const opens = (trimmed.match(/[{(\[]/g) || []).length;
      const closes = (trimmed.match(/[})\]]/g) || []).length;
      const net = opens - closes;
      if (net > 0) indent += net;
      else if (net < 0 && !/^[}\])]/.test(trimmed)) indent = Math.max(0, indent + net);
    }
    return formatted.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
  }

  function applyEditorFontSize(size) {
    const clamped = Math.max(11, Math.min(24, Number(size) || 14));
    state.editorFontSize = clamped;
    const editor = byId("be-code-editor");
    if (editor) editor.style.fontSize = clamped + "px";
    const label = byId("be-font-size-label");
    if (label) label.textContent = clamped + "px";
    try { window.localStorage.setItem("be-editor-font-size", String(clamped)); } catch (e) {}
  }

  function ensurePreviewOpen() {
    const preview = byId("be-panel-preview");
    if (!preview) return;
    if (preview.classList.contains("is-collapsed") || preview.offsetWidth < 40) {
      preview.classList.remove("is-collapsed");
      preview.style.width = (state.lastPreviewWidth || 420) + "px";
    }
  }

  function togglePanelCollapse(panelId, defaultWidth, stateKey) {
    const panel = byId(panelId);
    if (!panel) return;
    const isCollapsed = panel.classList.contains("is-collapsed") || panel.offsetWidth < 40;
    if (isCollapsed) {
      panel.classList.remove("is-collapsed");
      panel.style.width = (state[stateKey] || defaultWidth) + "px";
    } else {
      if (panel.offsetWidth >= 80) state[stateKey] = panel.offsetWidth;
      panel.classList.add("is-collapsed");
      panel.style.width = "0px";
    }
  }

  function initPanelResizers() {
    const workspace = byId("be-workspace-root");
    const problemPanel = byId("be-panel-problem");
    const previewPanel = byId("be-panel-preview");
    const leftResizer = byId("be-resizer-left");
    const rightResizer = byId("be-resizer-right");

    const bindDrag = (resizer, side) => {
      if (!resizer || !workspace) return;
      resizer.addEventListener("mousedown", (e) => {
        e.preventDefault();
        resizer.classList.add("dragging");
        document.body.style.cursor = "col-resize";

        const onMove = (ev) => {
          const rect = workspace.getBoundingClientRect();
          if (side === "left" && problemPanel) {
            let newW = ev.clientX - rect.left;
            if (newW < 45) {
              problemPanel.classList.add("is-collapsed");
              problemPanel.style.width = "0px";
            } else {
              newW = Math.min(newW, rect.width - 140);
              problemPanel.classList.remove("is-collapsed");
              problemPanel.style.width = newW + "px";
              state.lastProblemWidth = newW;
            }
          } else if (side === "right" && previewPanel) {
            let newW = rect.right - ev.clientX;
            if (newW < 45) {
              previewPanel.classList.add("is-collapsed");
              previewPanel.style.width = "0px";
            } else {
              newW = Math.min(newW, rect.width - 140);
              previewPanel.classList.remove("is-collapsed");
              previewPanel.style.width = newW + "px";
              state.lastPreviewWidth = newW;
            }
          }
        };

        const onUp = () => {
          resizer.classList.remove("dragging");
          document.body.style.cursor = "";
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("mouseup", onUp);
        };

        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
      });

      resizer.addEventListener("dblclick", () => {
        if (side === "left") togglePanelCollapse("be-panel-problem", 460, "lastProblemWidth");
        else togglePanelCollapse("be-panel-preview", 420, "lastPreviewWidth");
      });
    };

    bindDrag(leftResizer, "left");
    bindDrag(rightResizer, "right");

    const toggleProbBtn = byId("be-toggle-problem");
    if (toggleProbBtn) {
      toggleProbBtn.addEventListener("click", () => togglePanelCollapse("be-panel-problem", 460, "lastProblemWidth"));
    }
    const togglePrevBtn = byId("be-toggle-preview");
    if (togglePrevBtn) {
      togglePrevBtn.addEventListener("click", () => togglePanelCollapse("be-panel-preview", 420, "lastPreviewWidth"));
    }
  }

  async function handleSubmit() {
    if (state.isSubmitting) return;
    ensurePreviewOpen();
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

    // Bind editor typing with auto-save draft & keyboard shortcuts
    const editor = byId("be-code-editor");
    if (editor) {
      let draftTimer = null;
      const syncCode = () => {
        state.currentCode = editor.value;
        state.files[state.activeFile] = editor.value;
        clearTimeout(draftTimer);
        draftTimer = setTimeout(() => {
          const q = currentQuestion();
          persistCurrentFiles(q);
        }, 300);
      };
      editor.addEventListener("input", syncCode);

      editor.addEventListener("keydown", async (e) => {
        const mod = e.ctrlKey || e.metaKey;
        const key = e.key.toLowerCase();

        // Tab -> insert 2 spaces
        if (e.key === "Tab") {
          e.preventDefault();
          const start = editor.selectionStart;
          const end = editor.selectionEnd;
          editor.setRangeText("  ", start, end, "end");
          syncCode();
          return;
        }

        // Ctrl/Cmd + Enter -> Run
        if (mod && e.key === "Enter") {
          e.preventDefault();
          ensurePreviewOpen();
          await runAutomatedTests();
          return;
        }

        // Ctrl/Cmd + / -> Toggle line comment
        if (mod && e.key === "/") {
          e.preventDefault();
          const q = currentQuestion();
          const prefix = q && q.section === "sql" ? "-- " : "// ";
          const val = editor.value;
          const s = editor.selectionStart;
          const lineStart = val.lastIndexOf("\n", s - 1) + 1;
          const lineEndIdx = val.indexOf("\n", editor.selectionEnd);
          const lineEnd = lineEndIdx === -1 ? val.length : lineEndIdx;
          const block = val.slice(lineStart, lineEnd);
          const lines = block.split("\n");
          const allCommented = lines.every(l => l.startsWith(prefix));
          const updated = lines.map(l => (allCommented ? l.slice(prefix.length) : prefix + l)).join("\n");
          editor.setRangeText(updated, lineStart, lineEnd, "select");
          syncCode();
          return;
        }

        // Shift + Alt + F -> Format Document
        if (e.shiftKey && e.altKey && key === "f") {
          e.preventDefault();
          const q = currentQuestion();
          editor.value = formatDocumentCode(editor.value, q ? q.section : "node");
          syncCode();
          showToast("Document formatted.", "success");
          return;
        }

        // Ctrl+A on Mac (or non-meta) -> Select all
        if (e.ctrlKey && !e.metaKey && key === "a") {
          e.preventDefault();
          editor.select();
          return;
        }

        // Ctrl/Cmd + C -> Copy selection (or current line if empty)
        if (mod && key === "c") {
          const start = editor.selectionStart;
          const end = editor.selectionEnd;
          if (start === end || (e.ctrlKey && !e.metaKey)) {
            e.preventDefault();
            const val = editor.value;
            let text = val.slice(start, end);
            if (!text) {
              const ls = val.lastIndexOf("\n", start - 1) + 1;
              const le = val.indexOf("\n", start);
              text = val.slice(ls, le === -1 ? val.length : le + 1);
            }
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(text).catch(() => {});
            }
          }
          return;
        }

        // Ctrl/Cmd + X -> Cut selection (or current line if empty)
        if (mod && key === "x") {
          const start = editor.selectionStart;
          const end = editor.selectionEnd;
          if (start === end || (e.ctrlKey && !e.metaKey)) {
            e.preventDefault();
            const val = editor.value;
            let cutStart = start;
            let cutEnd = end;
            if (cutStart === cutEnd) {
              cutStart = val.lastIndexOf("\n", start - 1) + 1;
              const le = val.indexOf("\n", start);
              cutEnd = le === -1 ? val.length : le + 1;
            }
            const text = val.slice(cutStart, cutEnd);
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(text).catch(() => {});
            }
            editor.setRangeText("", cutStart, cutEnd, "start");
            syncCode();
          }
          return;
        }

        // Ctrl + V on Mac -> Paste from clipboard
        if (e.ctrlKey && !e.metaKey && key === "v") {
          if (navigator.clipboard && navigator.clipboard.readText) {
            e.preventDefault();
            try {
              const clip = await navigator.clipboard.readText();
              editor.setRangeText(clip, editor.selectionStart, editor.selectionEnd, "end");
              syncCode();
            } catch (err) {}
          }
        }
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
        ensurePreviewOpen();
        await runAutomatedTests();
      });
    }

    const submitBtn = byId("be-btn-submit");
    if (submitBtn) {
      submitBtn.addEventListener("click", handleSubmit);
    }

    const toggleFilesBtn = byId("be-toggle-files");
    const fileExplorer = byId("be-file-explorer");
    if (toggleFilesBtn && fileExplorer) {
      toggleFilesBtn.addEventListener("click", () => {
        fileExplorer.classList.toggle("is-collapsed");
      });
    }

    const addFileBtn = byId("be-btn-add-file");
    if (addFileBtn && editor) {
      addFileBtn.addEventListener("click", () => {
        const q = currentQuestion();
        if (!q || q.section !== "node") return;
        let name = window.prompt("Enter new file name (e.g. math.js, notes.txt, data.json):", "notes.txt");
        if (!name) return;
        name = name.trim().replace(/^\.\//, "").replace(/^\//, "");
        if (!name) return;
        const baseName = name.split("/").pop();
        if (!baseName.includes(".")) name += ".js";
        if (state.files[name] !== undefined) {
          showToast(`File '${name}' already exists.`, "error");
          return;
        }
        state.files[state.activeFile] = editor.value;
        state.files[name] = name.endsWith(".js") ? `// ${name}\n` : (name.endsWith(".json") ? "{\n  \n}\n" : "");
        state.activeFile = name;
        state.currentCode = state.files[name];
        editor.value = state.currentCode;
        persistCurrentFiles(q);
        renderFileTabs();
        editor.focus();
      });
    }

    const formatBtn = byId("be-btn-format");
    if (formatBtn && editor) {
      formatBtn.addEventListener("click", () => {
        const q = currentQuestion();
        editor.value = formatDocumentCode(editor.value, q ? q.section : "node");
        state.currentCode = editor.value;
        state.files[state.activeFile] = editor.value;
        persistCurrentFiles(q);
        showToast("Document formatted.", "success");
      });
    }

    const fontDecBtn = byId("be-btn-font-dec");
    const fontIncBtn = byId("be-btn-font-inc");
    let savedFont = 14;
    try { savedFont = Number(window.localStorage.getItem("be-editor-font-size")) || 14; } catch (e) {}
    applyEditorFontSize(savedFont);
    if (fontDecBtn) fontDecBtn.addEventListener("click", () => applyEditorFontSize((state.editorFontSize || 14) - 1));
    if (fontIncBtn) fontIncBtn.addEventListener("click", () => applyEditorFontSize((state.editorFontSize || 14) + 1));

    const resetBtn = byId("be-btn-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        const q = currentQuestion();
        if (q && q.starterCode) {
          const entry = getEntryFileName(q);
          const starter = q.starterCode.js || q.starterCode.sql || q.starterCode.code || "";
          state.files = { [entry]: starter };
          state.activeFile = entry;
          state.currentCode = starter;
          if (editor) editor.value = state.currentCode;
          persistCurrentFiles(q);
          renderFileTabs();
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

    // Restore last clicked question, section & level before loading
    try {
      const savedNav = JSON.parse(window.localStorage.getItem("be-last-active-state") || "null");
      if (savedNav) {
        if (savedNav.section) state.currentSection = savedNav.section;
        if (savedNav.level) state.currentLevel = savedNav.level;
        document.querySelectorAll(".be-sec-tab").forEach(t => {
          const active = t.dataset.sec === state.currentSection;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        document.querySelectorAll(".be-level-btn").forEach(b => {
          b.classList.toggle("active", b.dataset.level === state.currentLevel);
        });
        if (savedNav.questionId) {
          const idx = filteredQuestions().findIndex(item => item.id === savedNav.questionId);
          if (idx >= 0) state.currentIndex = idx;
        }
      }
    } catch (e) {}

    initPanelResizers();
    loadCurrentQuestion();
    updateStatsBadge();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
