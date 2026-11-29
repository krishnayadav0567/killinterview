/* Developer Interview Master — Backend Dataset (Junior to Mid-Level) */

window.BACKEND_PRACTICE_QUESTIONS = [
  {
    "id": "node-lec-01",
    "number": 1,
    "title": "L1: What is NodeJS? — Runtime Info",
    "level": "junior",
    "prompt": "Node.js runs JavaScript outside the browser using the V8 engine. Write and export a function `getRuntimeInfo()` that returns an object describing the Node.js environment (`runtime`, `version`, `platform`).",
    "requirements": [
      "Export a function `getRuntimeInfo` using `module.exports`.",
      "Return `{ runtime: 'Node.js', version: process.version, platform: process.platform }`.",
      "Do not use browser-only globals like `window` or `document`."
    ],
    "starterCode": {
      "js": "// L1: What is NodeJS?\nfunction getRuntimeInfo() {\n  // Write your code here\n}\n\nmodule.exports = getRuntimeInfo;"
    },
    "solutionHint": "Major things to do: Read `process.version` and `process.platform` and return them inside a plain object.",
    "testCases": [
      {
        "id": "tc-node-01-1",
        "description": "Exports getRuntimeInfo function",
        "test": "(function(exp) { return { passed: typeof exp === 'function', message: typeof exp === 'function' ? 'Function exported' : 'Expected a function export' }; })"
      },
      {
        "id": "tc-node-01-2",
        "description": "Returns runtime, version, and platform from process",
        "test": "(function(exp) { const r = exp(); const ok = r && r.runtime === 'Node.js' && typeof r.version === 'string' && r.version.startsWith('v') && typeof r.platform === 'string'; return { passed: ok, message: ok ? JSON.stringify(r) : 'Missing runtime, version, or platform' }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-02",
    "number": 2,
    "title": "L2: Node JS Installation — package.json Builder",
    "level": "junior",
    "prompt": "After installing Node.js, projects are initialized with `npm init` to create `package.json`. Export a function `createPackageMeta(appName)` that returns a valid starter `package.json` object with a `start` script.",
    "requirements": [
      "Export `createPackageMeta(appName)`.",
      "Return an object with `name` (default `'my-node-app'`), `version: '1.0.0'`, `main: 'index.js'`, and `scripts: { start: 'node index.js' }`."
    ],
    "starterCode": {
      "js": "// L2: Node JS Installation & npm init\nfunction createPackageMeta(appName) {\n  // Write your code here\n}\n\nmodule.exports = createPackageMeta;"
    },
    "solutionHint": "Major things to do: Return an object with `name`, `version`, `main`, and nested `scripts.start`.",
    "testCases": [
      {
        "id": "tc-node-02-1",
        "description": "Returns valid package metadata with custom name",
        "test": "(function(exp) { const p = exp('demo-api'); const ok = p && p.name === 'demo-api' && p.version === '1.0.0' && p.scripts && p.scripts.start === 'node index.js'; return { passed: ok, message: ok ? 'Valid package.json object' : 'Check name, version, or scripts.start' }; })"
      },
      {
        "id": "tc-node-02-2",
        "description": "Uses default appName when none passed",
        "test": "(function(exp) { const p = exp(); return { passed: Boolean(p && p.name), message: 'Default name: ' + (p && p.name) }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-03",
    "number": 3,
    "title": "L3: Hello World NodeJS — Greeting & Console",
    "level": "junior",
    "prompt": "Write your first Node.js script! Log `'Hello World from Node.js'` to the console AND export a function `greet(name)` that returns `'Hello, ' + name + '!'` (default `'World'`).",
    "requirements": [
      "Log a greeting to `console.log`.",
      "Export `greet(name)` returning `'Hello, <name>!'`."
    ],
    "starterCode": {
      "js": "// L3: Hello World NodeJS\n// 1. Log greeting\n// 2. Export greet(name)\n"
    },
    "solutionHint": "Major things to do: Call `console.log(...)`, define `greet(name = 'World')`, and export it with `module.exports = greet;`.",
    "testCases": [
      {
        "id": "tc-node-03-1",
        "description": "Logs Hello World to console",
        "test": "(function(exp, code, logs) { const ok = Array.isArray(logs) && logs.some(l => l.message.toLowerCase().includes('hello')); return { passed: ok, message: ok ? 'Console output found' : 'Expected console.log with Hello' }; })"
      },
      {
        "id": "tc-node-03-2",
        "description": "greet('Piyush') returns 'Hello, Piyush!'",
        "test": "(function(exp) { const ok = typeof exp === 'function' && exp('Piyush') === 'Hello, Piyush!'; return { passed: ok, message: ok ? 'Greeting verified' : 'Expected Hello, Piyush!' }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-04",
    "number": 4,
    "title": "L4: Modules in NodeJS — CommonJS Exports",
    "level": "junior",
    "prompt": "In Node.js, code is split into modules using `module.exports` and `require`. Create a math module that exports `add(a, b)` and `sub(a, b)` together on `module.exports`.",
    "requirements": [
      "Export an object `{ add, sub }` via `module.exports`.",
      "`add(a, b)` returns `a + b`.",
      "`sub(a, b)` returns `a - b`."
    ],
    "starterCode": {
      "js": "// L4: Modules in NodeJS\n// Define add and sub, then export them as an object\n"
    },
    "solutionHint": "Major things to do: Write `add` and `sub` functions and assign `module.exports = { add, sub };`.",
    "testCases": [
      {
        "id": "tc-node-04-1",
        "description": "add(5, 3) returns 8",
        "test": "(function(exp) { const ok = exp && typeof exp.add === 'function' && exp.add(5, 3) === 8; return { passed: ok, message: ok ? 'add(5,3) === 8' : 'add failed' }; })"
      },
      {
        "id": "tc-node-04-2",
        "description": "sub(10, 4) returns 6",
        "test": "(function(exp) { const ok = exp && typeof exp.sub === 'function' && exp.sub(10, 4) === 6; return { passed: ok, message: ok ? 'sub(10,4) === 6' : 'sub failed' }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-05",
    "number": 5,
    "title": "L5: File Handling in NodeJS — fs Module",
    "level": "junior",
    "prompt": "Use Node's built-in `fs` module to write, append, and read a log file. Export a function `logAndRead(filePath, message)` that writes/appends `message` to `filePath` and returns the file's UTF-8 string contents.",
    "requirements": [
      "Import `fs` using `require('fs')`.",
      "Export `logAndRead(filePath, message)`.",
      "Append `message` to `filePath` and read it back with `'utf-8'` encoding."
    ],
    "starterCode": {
      "js": "// L5: File Handling in NodeJS\nconst fs = require('fs');\n\nfunction logAndRead(filePath, message) {\n  // Write your code here\n}\n\nmodule.exports = logAndRead;"
    },
    "solutionHint": "Major things to do: Use `fs.appendFileSync(filePath, message)` and return `fs.readFileSync(filePath, 'utf-8')`.",
    "testCases": [
      {
        "id": "tc-node-05-1",
        "description": "Writes and reads back text content",
        "test": "(function(exp) { if (typeof exp !== 'function') return { passed: false, message: 'Export a function' }; const out = exp('./notes.txt', 'User logged in'); const ok = typeof out === 'string' && out.includes('User logged in'); return { passed: ok, message: ok ? 'File content: ' + out : 'Content not saved/read' }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-06",
    "number": 6,
    "title": "L6: How NodeJS Works? — Non-Blocking Async",
    "level": "junior",
    "prompt": "Node.js uses an Event Loop so non-blocking operations don't freeze the main thread. Export `readAsync(filePath, callback)` that uses `fs.readFile` (non-blocking) to read `filePath` and pass `(err, data)` to `callback`.",
    "requirements": [
      "Use `fs.readFile(filePath, 'utf-8', callback)` (not `readFileSync`).",
      "Export `readAsync`."
    ],
    "starterCode": {
      "js": "// L6: How NodeJS Works? (Non-Blocking I/O)\nconst fs = require('fs');\n\nfunction readAsync(filePath, callback) {\n  // Write your code here\n}\n\nmodule.exports = readAsync;"
    },
    "solutionHint": "Major things to do: Call `fs.readFile(filePath, 'utf-8', (err, data) => callback(err, data))`.",
    "testCases": [
      {
        "id": "tc-node-06-1",
        "description": "Reads ./test.txt asynchronously via fs.readFile",
        "test": "(function(exp, code) { if (code.includes('readFileSync')) return { passed: false, message: 'Use async fs.readFile, not readFileSync' }; return new Promise(resolve => { exp('./test.txt', (err, data) => { resolve({ passed: !err && typeof data === 'string' && data.length > 0, message: err ? err.message : 'Async data: ' + data }); }); }); })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-07",
    "number": 7,
    "title": "L7: Building HTTP Server in NodeJS",
    "level": "junior",
    "prompt": "Use Node's `http` module to create a web server. Export the `server` created with `http.createServer` that responds with `'Welcome Home'` on `/` and `'404 Not Found'` for any other path.",
    "requirements": [
      "Require `'http'` and call `http.createServer((req, res) => ...)`.",
      "Check `req.url` and send `'Welcome Home'` for `'/'`.",
      "End the response with `res.end(...)` and export `server`."
    ],
    "starterCode": {
      "js": "// L7: Building HTTP Server in NodeJS\nconst http = require('http');\n\nconst server = http.createServer((req, res) => {\n  // Handle routes here\n});\n\nmodule.exports = server;"
    },
    "solutionHint": "Major things to do: Inspect `req.url`, use `res.end('Welcome Home')` for `'/'`, and `res.end('404 Not Found')` otherwise.",
    "testCases": [
      {
        "id": "tc-node-07-1",
        "description": "Responds 'Welcome Home' on GET /",
        "test": "(function(exp) { if (!exp || typeof exp._handle !== 'function') return { passed: false, message: 'Export http.createServer instance' }; const r = exp._handle('GET', '/'); return { passed: r.body.includes('Welcome Home'), message: 'Body: ' + r.body }; })"
      },
      {
        "id": "tc-node-07-2",
        "description": "Responds 404 on unknown route",
        "test": "(function(exp) { const r = exp._handle('GET', '/unknown'); return { passed: r.body.includes('404') || r.statusCode === 404, message: 'Unknown route response: ' + r.body }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-08",
    "number": 8,
    "title": "L8: Handling URLs in NodeJS — Query Params",
    "level": "junior",
    "prompt": "Use Node's `url` module to parse incoming request URLs and query parameters. Export a function `parseUserUrl(rawUrl)` that parses `rawUrl` with `url.parse(rawUrl, true)` and returns `{ pathname, name }`.",
    "requirements": [
      "Require `'url'` and call `url.parse(rawUrl, true)`.",
      "Extract `pathname` and `query.name` (default `'Guest'`).",
      "Return `{ pathname, name }`."
    ],
    "starterCode": {
      "js": "// L8: Handling URLs in NodeJS\nconst url = require('url');\n\nfunction parseUserUrl(rawUrl) {\n  // Write your code here\n}\n\nmodule.exports = parseUserUrl;"
    },
    "solutionHint": "Major things to do: Call `const parsed = url.parse(rawUrl, true)`, then read `parsed.pathname` and `parsed.query.name`.",
    "testCases": [
      {
        "id": "tc-node-08-1",
        "description": "Parses /about?name=Piyush correctly",
        "test": "(function(exp) { const r = exp('/about?name=Piyush'); const ok = r && r.pathname === '/about' && r.name === 'Piyush'; return { passed: ok, message: JSON.stringify(r) }; })"
      },
      {
        "id": "tc-node-08-2",
        "description": "Defaults name to Guest when query param missing",
        "test": "(function(exp) { const r = exp('/contact'); return { passed: r && r.pathname === '/contact' && r.name === 'Guest', message: JSON.stringify(r) }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-09",
    "number": 9,
    "title": "L9: HTTP METHODS — GET vs POST",
    "level": "junior",
    "prompt": "Build an `http` server that inspects `req.method` on `/signup`. Return `'Signup Form'` for `GET` and `'Account Created'` for `POST`.",
    "requirements": [
      "Check `req.url === '/signup'` and branch on `req.method`.",
      "Handle `'GET'` and `'POST'` cleanly.",
      "Export the `http.createServer` instance."
    ],
    "starterCode": {
      "js": "// L9: HTTP METHODS\nconst http = require('http');\n\nconst server = http.createServer((req, res) => {\n  // Branch on req.url and req.method\n});\n\nmodule.exports = server;"
    },
    "solutionHint": "Major things to do: Use `if (req.url === '/signup')` and check `req.method === 'GET'` vs `req.method === 'POST'`.",
    "testCases": [
      {
        "id": "tc-node-09-1",
        "description": "GET /signup returns Signup Form",
        "test": "(function(exp) { const r = exp._handle('GET', '/signup'); return { passed: r.body.includes('Signup Form'), message: r.body }; })"
      },
      {
        "id": "tc-node-09-2",
        "description": "POST /signup returns Account Created",
        "test": "(function(exp) { const r = exp._handle('POST', '/signup'); return { passed: r.body.includes('Account Created'), message: r.body }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-10",
    "number": 10,
    "title": "L10: Getting Started with Express and NodeJS",
    "level": "junior",
    "prompt": "Create an Express app with two GET routes: `/` returning `'Home Page'` and `/about` returning `'Hello ' + req.query.name`.",
    "requirements": [
      "Initialize `const app = express()`.",
      "Define `app.get('/', ...)` and `app.get('/about', ...)`.",
      "Export `app` using `module.exports = app;`."
    ],
    "starterCode": {
      "js": "// L10: Getting Started with Express\nconst express = require('express');\nconst app = express();\n\n// Define your routes here\n\nmodule.exports = app;"
    },
    "solutionHint": "Major things to do: Use `app.get('/', (req, res) => res.send(...))` and read `req.query.name` inside `/about`.",
    "testCases": [
      {
        "id": "tc-node-10-1",
        "description": "GET / returns Home Page",
        "test": "(async function(exp) { const r = await exp._dispatch('GET', '/'); return { passed: r.body === 'Home Page', message: 'Response: ' + r.body }; })"
      },
      {
        "id": "tc-node-10-2",
        "description": "GET /about?name=Alex greets Alex",
        "test": "(async function(exp) { const r = await exp._dispatch('GET', '/about?name=Alex'); return { passed: String(r.body).includes('Alex'), message: 'Response: ' + r.body }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-11",
    "number": 11,
    "title": "L11: How Versioning Works in NodeJS? — SemVer",
    "level": "junior",
    "prompt": "NPM packages follow Semantic Versioning (`MAJOR.MINOR.PATCH`). Export `parseSemVer(versionStr)` that strips any leading `^` or `~` and returns `{ major, minor, patch, rangeType }` as numbers + range label (`'caret'`, `'tilde'`, or `'exact'`).",
    "requirements": [
      "Detect leading `^` (`'caret'`), `~` (`'tilde'`), or none (`'exact'`).",
      "Parse `major`, `minor`, and `patch` as integers.",
      "Return `{ major, minor, patch, rangeType }`."
    ],
    "starterCode": {
      "js": "// L11: Semantic Versioning (SemVer)\nfunction parseSemVer(versionStr) {\n  // Write your code here\n}\n\nmodule.exports = parseSemVer;"
    },
    "solutionHint": "Major things to do: Check the first character (`^` or `~`), strip it, split by `'.'`, and convert parts with `Number()`.",
    "testCases": [
      {
        "id": "tc-node-11-1",
        "description": "Parses ^4.18.2 correctly",
        "test": "(function(exp) { const r = exp('^4.18.2'); const ok = r && r.major === 4 && r.minor === 18 && r.patch === 2 && r.rangeType === 'caret'; return { passed: ok, message: JSON.stringify(r) }; })"
      },
      {
        "id": "tc-node-11-2",
        "description": "Parses ~1.2.0 and exact 2.0.1",
        "test": "(function(exp) { const a = exp('~1.2.0'); const b = exp('2.0.1'); return { passed: a.rangeType === 'tilde' && b.rangeType === 'exact' && b.major === 2, message: 'Verified tilde & exact' }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-12",
    "number": 12,
    "title": "L12: What is REST API? — JSON Resource Endpoint",
    "level": "junior",
    "prompt": "REST APIs serve structured JSON resources over HTTP. Create an Express app with `GET /api/users` returning a JSON array of at least 2 user objects (`id`, `name`, `email`).",
    "requirements": [
      "Define `GET /api/users` on Express `app`.",
      "Respond using `res.json(users)` with an array of user objects.",
      "Export `app`."
    ],
    "starterCode": {
      "js": "// L12: What is REST API?\nconst express = require('express');\nconst app = express();\n\nconst users = [\n  { id: 1, name: 'Alice', email: 'alice@example.com' },\n  { id: 2, name: 'Bob', email: 'bob@example.com' }\n];\n\n// Add GET /api/users\n\nmodule.exports = app;"
    },
    "solutionHint": "Major things to do: Add `app.get('/api/users', (req, res) => res.json(users))`.",
    "testCases": [
      {
        "id": "tc-node-12-1",
        "description": "GET /api/users returns JSON array of users",
        "test": "(async function(exp) { const r = await exp._dispatch('GET', '/api/users'); const ok = Array.isArray(r.body) && r.body.length >= 2 && r.body[0].email; return { passed: ok, message: 'Returned ' + (Array.isArray(r.body) ? r.body.length : 0) + ' users' }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-13",
    "number": 13,
    "title": "L13: Building REST APIs with Express — CRUD & :id",
    "level": "junior",
    "prompt": "Build a complete REST CRUD API for `users`: `GET /api/users/:id` (find by id), `POST /api/users` (create user), and `DELETE /api/users/:id` (remove user).",
    "requirements": [
      "Use `req.params.id` (converted to Number) to find/delete a user.",
      "`POST /api/users` reads `req.body`, pushes new user, and returns status `201`.",
      "Return `404` if user `:id` is not found."
    ],
    "starterCode": {
      "js": "// L13: Building REST APIs with Express\nconst express = require('express');\nconst app = express();\napp.use(express.json());\n\nlet users = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];\n\n// Implement GET /api/users/:id, POST /api/users, DELETE /api/users/:id\n\nmodule.exports = app;"
    },
    "solutionHint": "Major things to do: Use `Number(req.params.id)` for lookup, `res.status(404).json(...)` when missing, and `res.status(201).json(newUser)` on POST.",
    "testCases": [
      {
        "id": "tc-node-13-1",
        "description": "GET /api/users/1 returns Alice",
        "test": "(async function(exp) { const r = await exp._dispatch('GET', '/api/users/1'); return { passed: r.status === 200 && r.body && r.body.name === 'Alice', message: JSON.stringify(r.body) }; })"
      },
      {
        "id": "tc-node-13-2",
        "description": "POST /api/users creates user with 201",
        "test": "(async function(exp) { const r = await exp._dispatch('POST', '/api/users', { body: { name: 'Charlie' } }); return { passed: r.status === 201 && r.body && r.body.name === 'Charlie', message: 'Status ' + r.status }; })"
      },
      {
        "id": "tc-node-13-3",
        "description": "DELETE /api/users/2 removes user",
        "test": "(async function(exp) { const r = await exp._dispatch('DELETE', '/api/users/2'); const check = await exp._dispatch('GET', '/api/users/2'); return { passed: r.status === 200 && check.status === 404, message: 'Deleted & verified 404' }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-14",
    "number": 14,
    "title": "L14: POSTMAN & Request Body Validation",
    "level": "junior",
    "prompt": "When testing `POST /api/users` in Postman, clients may send incomplete JSON bodies. Add `app.use(express.json())` and validate that `name` and `email` exist in `req.body` (return `400` if missing, `201` if valid).",
    "requirements": [
      "Use `express.json()` middleware.",
      "Return `400` with `{ error: 'Missing fields' }` if `!req.body.name || !req.body.email`.",
      "Return `201` with `{ status: 'created', user: req.body }` when valid."
    ],
    "starterCode": {
      "js": "// L14: POSTMAN & Body Validation\nconst express = require('express');\nconst app = express();\n\n// Add middleware and POST /api/users\n\nmodule.exports = app;"
    },
    "solutionHint": "Major things to do: Enable `app.use(express.json())`, check `req.body` fields in `app.post('/api/users', ...)`, and return `400` or `201`.",
    "testCases": [
      {
        "id": "tc-node-14-1",
        "description": "Rejects missing email with 400",
        "test": "(async function(exp) { const r = await exp._dispatch('POST', '/api/users', { body: { name: 'OnlyName' } }); return { passed: r.status === 400, message: 'Status: ' + r.status }; })"
      },
      {
        "id": "tc-node-14-2",
        "description": "Accepts valid body with 201",
        "test": "(async function(exp) { const r = await exp._dispatch('POST', '/api/users', { body: { name: 'Sam', email: 'sam@test.com' } }); return { passed: r.status === 201, message: 'Status: ' + r.status }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-15",
    "number": 15,
    "title": "L15: Express Middleware — Logger & Guard",
    "level": "junior",
    "prompt": "Middleware functions run between request and response. Add a middleware that logs `req.method + ' ' + req.url` and attaches `req.requestTime = Date.now()`, then calls `next()`. Expose `GET /ping` returning `{ ok: true, requestTime: req.requestTime }`.",
    "requirements": [
      "Use `app.use((req, res, next) => ...)`.",
      "Log method + url, set `req.requestTime`, and call `next()`.",
      "Define `GET /ping` returning `req.requestTime`."
    ],
    "starterCode": {
      "js": "// L15: Express Middleware\nconst express = require('express');\nconst app = express();\n\n// Add middleware and GET /ping\n\nmodule.exports = app;"
    },
    "solutionHint": "Major things to do: Set `req.requestTime = Date.now()`, call `console.log(...)`, and don't forget `next()` so the route runs!",
    "testCases": [
      {
        "id": "tc-node-15-1",
        "description": "Middleware attaches requestTime and calls next()",
        "test": "(async function(exp, code, logs) { const r = await exp._dispatch('GET', '/ping'); const ok = r.status === 200 && r.body && r.body.ok === true && typeof r.body.requestTime === 'number'; return { passed: ok, message: JSON.stringify(r.body) }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-16",
    "number": 16,
    "title": "L16: HTTP Headers in API — Custom X-Headers",
    "level": "junior",
    "prompt": "Create `GET /api/info` that reads the incoming `x-client-name` header from `req.headers` and sets a custom response header `X-Powered-By: Node-Master` before sending `{ client }`.",
    "requirements": [
      "Set response header `X-Powered-By` to `'Node-Master'` using `res.setHeader`.",
      "Read `req.headers['x-client-name']` (default `'unknown'`).",
      "Return `{ client }` as JSON."
    ],
    "starterCode": {
      "js": "// L16: HTTP Headers in API\nconst express = require('express');\nconst app = express();\n\n// Define GET /api/info\n\nmodule.exports = app;"
    },
    "solutionHint": "Major things to do: Use `res.setHeader('X-Powered-By', 'Node-Master')` and read `req.headers['x-client-name']`.",
    "testCases": [
      {
        "id": "tc-node-16-1",
        "description": "Sets X-Powered-By header and echoes x-client-name",
        "test": "(async function(exp) { const r = await exp._dispatch('GET', '/api/info', { headers: { 'x-client-name': 'MobileApp' } }); const ok = r.headers['x-powered-by'] === 'Node-Master' && r.body && r.body.client === 'MobileApp'; return { passed: ok, message: JSON.stringify({ headers: r.headers, body: r.body }) }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-17",
    "number": 17,
    "title": "L17: HTTP Status Codes — 200, 201, 400, 404",
    "level": "junior",
    "prompt": "Return accurate HTTP status codes in `POST /api/items`: return `400` if `req.body.title` is empty, `201` when created, and `404` on `GET /api/items/:id` when item is not found.",
    "requirements": [
      "`POST /api/items` returns `400` if `!req.body.title`, else `201` with created item.",
      "`GET /api/items/:id` returns `200` if found, else `404`."
    ],
    "starterCode": {
      "js": "// L17: HTTP Status Codes\nconst express = require('express');\nconst app = express();\napp.use(express.json());\n\nconst items = [{ id: 1, title: 'Book' }];\n\n// Add POST /api/items and GET /api/items/:id\n\nmodule.exports = app;"
    },
    "solutionHint": "Major things to do: Chain `res.status(400).json(...)`, `res.status(201).json(...)`, and `res.status(404).json(...)`.",
    "testCases": [
      {
        "id": "tc-node-17-1",
        "description": "Returns 400 for empty title, 201 for valid item",
        "test": "(async function(exp) { const bad = await exp._dispatch('POST', '/api/items', { body: {} }); const good = await exp._dispatch('POST', '/api/items', { body: { title: 'Pen' } }); return { passed: bad.status === 400 && good.status === 201, message: `bad=${bad.status}, good=${good.status}` }; })"
      },
      {
        "id": "tc-node-17-2",
        "description": "Returns 404 for missing item id",
        "test": "(async function(exp) { const nf = await exp._dispatch('GET', '/api/items/999'); return { passed: nf.status === 404, message: 'Status: ' + nf.status }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-18",
    "number": 18,
    "title": "L18: Getting Started with MongoDB — Document Filter",
    "level": "junior",
    "prompt": "In MongoDB, data is stored as JSON-like documents in collections. Export a helper `buildActiveAdultFilter(minAge)` that returns a MongoDB query filter object matching `status: 'ACTIVE'` and `age >= minAge`.",
    "requirements": [
      "Export `buildActiveAdultFilter(minAge)`.",
      "Return `{ status: 'ACTIVE', age: { $gte: minAge } }`."
    ],
    "starterCode": {
      "js": "// L18: Getting Started with MongoDB\nfunction buildActiveAdultFilter(minAge) {\n  // Write your code here\n}\n\nmodule.exports = buildActiveAdultFilter;"
    },
    "solutionHint": "Major things to do: Return a MongoDB filter object using the `$gte` comparison operator on `age`.",
    "testCases": [
      {
        "id": "tc-node-18-1",
        "description": "Builds valid MongoDB $gte filter",
        "test": "(function(exp) { const f = exp(21); const ok = f && f.status === 'ACTIVE' && f.age && f.age.$gte === 21; return { passed: ok, message: JSON.stringify(f) }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-19",
    "number": 19,
    "title": "L19: Mongoose + Express — Schema & Model",
    "level": "junior",
    "prompt": "Define a Mongoose `userSchema` with `firstName` (String, required) and `email` (String, unique), create a `User` model, and wire `POST /users` + `GET /users` in Express.",
    "requirements": [
      "Create `new mongoose.Schema({ firstName: ..., email: ... })` and `mongoose.model('user', userSchema)`.",
      "`POST /users` calls `await User.create(req.body)` and returns `201`.",
      "`GET /users` calls `await User.find({})` and returns `200`."
    ],
    "starterCode": {
      "js": "// L19: Mongoose + Express\nconst express = require('express');\nconst mongoose = require('mongoose');\nconst app = express();\napp.use(express.json());\n\n// Define Schema, Model, and routes\n\nmodule.exports = app;"
    },
    "solutionHint": "Major things to do: Define `mongoose.Schema`, register `mongoose.model('user', schema)`, and use `async/await` with `User.create` & `User.find`.",
    "testCases": [
      {
        "id": "tc-node-19-1",
        "description": "POST /users creates and GET /users returns saved user",
        "test": "(async function(exp) { const c = await exp._dispatch('POST', '/users', { body: { firstName: 'Riya', email: 'riya@test.com' } }); const list = await exp._dispatch('GET', '/users'); const ok = c.status === 201 && Array.isArray(list.body) && list.body.some(u => u.email === 'riya@test.com'); return { passed: ok, message: JSON.stringify(list.body) }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-20",
    "number": 20,
    "title": "L20: MVC Pattern in NodeJS — Controller Separation",
    "level": "junior",
    "prompt": "Refactor route logic into an MVC Controller! Export `{ handleGetAllUsers, app }` where `handleGetAllUsers(req, res)` is a separate controller function attached to `GET /api/users` on `app`.",
    "requirements": [
      "Define `handleGetAllUsers(req, res)` returning JSON array of users.",
      "Mount `app.get('/api/users', handleGetAllUsers)`.",
      "Export `{ handleGetAllUsers, app }`."
    ],
    "starterCode": {
      "js": "// L20: MVC Pattern (Controllers + Routes)\nconst express = require('express');\nconst app = express();\n\n// Define handleGetAllUsers controller and mount route\n\nmodule.exports = { handleGetAllUsers, app };"
    },
    "solutionHint": "Major things to do: Write `handleGetAllUsers(req, res)` separately, pass it to `app.get('/api/users', handleGetAllUsers)`, and export both.",
    "testCases": [
      {
        "id": "tc-node-20-1",
        "description": "Controller is a separate function and GET /api/users works",
        "test": "(async function(exp) { if (!exp || typeof exp.handleGetAllUsers !== 'function' || !exp.app) return { passed: false, message: 'Export { handleGetAllUsers, app }' }; const r = await exp.app._dispatch('GET', '/api/users'); return { passed: r.status === 200 && Array.isArray(r.body), message: 'MVC route returned ' + JSON.stringify(r.body) }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-21",
    "number": 21,
    "title": "L21: Custom URL Shortener — Short ID & Redirect",
    "level": "junior",
    "prompt": "Build a URL Shortener API: `POST /url` accepts `{ url }` in `req.body`, generates a `shortId`, stores `{ shortId, redirectURL, clicks: 0 }`, and returns `{ id: shortId }`. `GET /:shortId` increments `clicks` and calls `res.redirect(redirectURL)`.",
    "requirements": [
      "`POST /url` returns `400` if `req.body.url` is missing, else generates an ID and returns `{ id }`.",
      "`GET /:shortId` looks up the record, increments `clicks`, and redirects with `res.redirect(...)`.",
      "Return `404` if `shortId` does not exist."
    ],
    "starterCode": {
      "js": "// L21: Custom URL Shortener\nconst express = require('express');\nconst app = express();\napp.use(express.json());\n\nconst urlStore = {};\n\n// Implement POST /url and GET /:shortId\n\nmodule.exports = app;"
    },
    "solutionHint": "Major things to do: Generate a short string (e.g. `Math.random().toString(36).slice(2, 8)`), store in `urlStore[id]`, and use `res.redirect(entry.redirectURL)` on GET.",
    "testCases": [
      {
        "id": "tc-node-21-1",
        "description": "Creates shortId and redirects on GET /:shortId",
        "test": "(async function(exp) { const p = await exp._dispatch('POST', '/url', { body: { url: 'https://google.com' } }); const id = p.body && p.body.id; if (!id) return { passed: false, message: 'No id returned from POST /url' }; const g = await exp._dispatch('GET', '/' + id); return { passed: g.redirectedTo === 'https://google.com', message: 'Redirected to: ' + g.redirectedTo }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-22",
    "number": 22,
    "title": "L22: Server Side Rendering with EJS",
    "level": "junior",
    "prompt": "In Express SSR, routes render HTML templates using `res.render(viewName, data)`. Create `GET /` that calls `res.render('home', { urls })` passing an array of URLs.",
    "requirements": [
      "Define `GET /` on Express `app`.",
      "Call `res.render('home', { urls: [...] })`.",
      "Export `app`."
    ],
    "starterCode": {
      "js": "// L22: Server Side Rendering with EJS\nconst express = require('express');\nconst app = express();\n\nconst urls = [{ shortId: 'abc12', redirectURL: 'https://nodejs.org' }];\n\n// Render 'home' view with urls\n\nmodule.exports = app;"
    },
    "solutionHint": "Major things to do: Inside `app.get('/', (req, res) => ...)`, call `res.render('home', { urls })`.",
    "testCases": [
      {
        "id": "tc-node-22-1",
        "description": "Renders 'home' template with urls data",
        "test": "(async function(exp) { const r = await exp._dispatch('GET', '/'); const ok = r.rendered && r.rendered.view === 'home' && Array.isArray(r.rendered.locals.urls); return { passed: ok, message: JSON.stringify(r.rendered) }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-23",
    "number": 23,
    "title": "L23: Authentication from Scratch — Session Map",
    "level": "junior",
    "prompt": "Build stateful session authentication: store `sessionId -> user` in a `Map`. Export `{ setUser, getUser, restrictToLoggedinUserOnly }` where the middleware checks `req.cookies.uid` and blocks unauthenticated requests with `401`.",
    "requirements": [
      "`setUser(id, user)` stores user in a `Map`; `getUser(id)` retrieves it.",
      "`restrictToLoggedinUserOnly(req, res, next)` checks `req.cookies?.uid` and `getUser(uid)`.",
      "If valid, attach `req.user = user` and call `next()`; otherwise return `401`."
    ],
    "starterCode": {
      "js": "// L23: Authentication from Scratch (Stateful Sessions)\nconst sessionToUserMap = new Map();\n\nfunction setUser(id, user) {\n  // Write your code here\n}\n\nfunction getUser(id) {\n  // Write your code here\n}\n\nfunction restrictToLoggedinUserOnly(req, res, next) {\n  // Write your code here\n}\n\nmodule.exports = { setUser, getUser, restrictToLoggedinUserOnly };"
    },
    "solutionHint": "Major things to do: Use `sessionToUserMap.set/get`, read `req.cookies.uid`, and return `res.status(401).json({ error: 'Unauthorized' })` if missing/invalid.",
    "testCases": [
      {
        "id": "tc-node-23-1",
        "description": "setUser and getUser store & retrieve session",
        "test": "(function(exp) { exp.setUser('s1', { name: 'Asha' }); const u = exp.getUser('s1'); return { passed: u && u.name === 'Asha', message: JSON.stringify(u) }; })"
      },
      {
        "id": "tc-node-23-2",
        "description": "Middleware blocks missing cookie with 401 and allows valid cookie",
        "test": "(function(exp) { let status = 200, nextOk = false; const res = { status: (c) => { status = c; return res; }, json: () => res }; exp.restrictToLoggedinUserOnly({ cookies: {} }, res, () => { nextOk = true; }); const req2 = { cookies: { uid: 's1' } }; exp.restrictToLoggedinUserOnly(req2, res, () => { nextOk = true; }); return { passed: status === 401 && nextOk && req2.user && req2.user.name === 'Asha', message: 'Auth middleware verified' }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-24",
    "number": 24,
    "title": "L24: JWT Authentication in NodeJS — Stateless Tokens",
    "level": "junior",
    "prompt": "Use `jsonwebtoken` to implement stateless auth: export `{ createToken, verifyToken }` using a secret key to sign `{ _id, email }` payloads and verify tokens safely (returning `null` on invalid tokens).",
    "requirements": [
      "Require `'jsonwebtoken'`.",
      "`createToken(user)` calls `jwt.sign({ _id: user._id, email: user.email }, SECRET)`.",
      "`verifyToken(token)` wraps `jwt.verify(token, SECRET)` in `try/catch` and returns `null` if invalid."
    ],
    "starterCode": {
      "js": "// L24: JWT Authentication\nconst jwt = require('jsonwebtoken');\nconst SECRET = 'my-secret-key';\n\nfunction createToken(user) {\n  // Write your code here\n}\n\nfunction verifyToken(token) {\n  // Write your code here\n}\n\nmodule.exports = { createToken, verifyToken };"
    },
    "solutionHint": "Major things to do: Use `jwt.sign(payload, SECRET)` in `createToken`, and `try { return jwt.verify(token, SECRET); } catch (e) { return null; }` in `verifyToken`.",
    "testCases": [
      {
        "id": "tc-node-24-1",
        "description": "Signs and verifies user payload",
        "test": "(function(exp) { const tok = exp.createToken({ _id: '101', email: 'dev@node.io' }); const dec = exp.verifyToken(tok); return { passed: dec && dec.email === 'dev@node.io', message: JSON.stringify(dec) }; })"
      },
      {
        "id": "tc-node-24-2",
        "description": "Returns null for tampered/invalid token",
        "test": "(function(exp) { return { passed: exp.verifyToken('bad.token.here') === null, message: 'Invalid token safely returned null' }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-25",
    "number": 25,
    "title": "L25: What are Cookies in NodeJS? — Setting & Reading",
    "level": "mid",
    "prompt": "Create an Express route `POST /login` that sets an `httpOnly` cookie named `'token'` using `res.cookie(...)`, and `GET /profile` that reads `req.cookies.token`.",
    "requirements": [
      "`POST /login` sets `res.cookie('token', 'user-jwt-123', { httpOnly: true })` and returns `{ loggedIn: true }`.",
      "`GET /profile` returns `401` if `!req.cookies.token`, else `{ token: req.cookies.token }`."
    ],
    "starterCode": {
      "js": "// L25: Cookies in NodeJS\nconst express = require('express');\nconst app = express();\n\n// Add POST /login and GET /profile\n\nmodule.exports = app;"
    },
    "solutionHint": "Major things to do: Call `res.cookie('token', ..., { httpOnly: true })` on login, and check `req.cookies && req.cookies.token` on `/profile`.",
    "testCases": [
      {
        "id": "tc-node-25-1",
        "description": "POST /login sets httpOnly token cookie",
        "test": "(async function(exp) { const r = await exp._dispatch('POST', '/login'); const c = r.cookies && r.cookies.token; return { passed: Boolean(c && c.value && c.options && c.options.httpOnly), message: JSON.stringify(r.cookies) }; })"
      },
      {
        "id": "tc-node-25-2",
        "description": "GET /profile enforces cookie presence",
        "test": "(async function(exp) { const bad = await exp._dispatch('GET', '/profile'); const good = await exp._dispatch('GET', '/profile', { cookies: { token: 'abc' } }); return { passed: bad.status === 401 && good.status === 200, message: `bad=${bad.status}, good=${good.status}` }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-26",
    "number": 26,
    "title": "L26: Authorization in NodeJS — Role-Based Access",
    "level": "mid",
    "prompt": "Authentication verifies *who* you are; Authorization verifies *what* you can do. Export `restrictTo(roles = [])` returning an Express middleware that checks `req.user` (`401` if missing) and `roles.includes(req.user.role)` (`403` if forbidden).",
    "requirements": [
      "Return `401` if `!req.user`.",
      "Return `403` with `{ error: 'Forbidden' }` if `!roles.includes(req.user.role)`.",
      "Call `next()` when the user's role is allowed."
    ],
    "starterCode": {
      "js": "// L26: Authorization (RBAC Middleware)\nfunction restrictTo(roles = []) {\n  return function (req, res, next) {\n    // Write your code here\n  };\n}\n\nmodule.exports = restrictTo;"
    },
    "solutionHint": "Major things to do: Check `!req.user` -> `401`, then `!roles.includes(req.user.role)` -> `403`, else `next()`.",
    "testCases": [
      {
        "id": "tc-node-26-1",
        "description": "Blocks unauthenticated (401) and wrong role (403), allows ADMIN",
        "test": "(function(exp) { const mw = exp(['ADMIN']); let s1 = 0, s2 = 0, ok = false; const mkRes = (cb) => ({ status: (c) => { cb(c); return { json: () => {}, send: () => {} }; } }); mw({}, mkRes(c => s1 = c), () => {}); mw({ user: { role: 'NORMAL' } }, mkRes(c => s2 = c), () => {}); mw({ user: { role: 'ADMIN' } }, mkRes(() => {}), () => { ok = true; }); return { passed: s1 === 401 && s2 === 403 && ok, message: `s1=${s1}, s2=${s2}, adminAllowed=${ok}` }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-27",
    "number": 27,
    "title": "L27: Creating Discord Bot in NodeJS — Command Handler",
    "level": "mid",
    "prompt": "Discord bots listen to `messageCreate` events and reply to commands. Export `handleBotMessage(message)` that ignores `message.author.bot`, replies `'Pong!'` to `'!ping'`, and `'Creating Short URL...'` to messages starting with `'!create '`.",
    "requirements": [
      "Ignore messages where `message.author.bot` is `true`.",
      "Call `message.reply('Pong!')` when `message.content === '!ping'`.",
      "Call `message.reply(...)` when `message.content.startsWith('!create ')`."
    ],
    "starterCode": {
      "js": "// L27: Discord Bot Command Handler\nfunction handleBotMessage(message) {\n  // Write your code here\n}\n\nmodule.exports = handleBotMessage;"
    },
    "solutionHint": "Major things to do: Guard with `if (message.author.bot) return;`, then check `message.content` for `'!ping'` and `'!create '`.",
    "testCases": [
      {
        "id": "tc-node-27-1",
        "description": "Ignores bot messages and replies to !ping and !create",
        "test": "(function(exp) { let r1 = null, r2 = null, r3 = null; exp({ author: { bot: true }, content: '!ping', reply: (x) => r1 = x }); exp({ author: { bot: false }, content: '!ping', reply: (x) => r2 = x }); exp({ author: { bot: false }, content: '!create https://a.com', reply: (x) => r3 = x }); return { passed: r1 === null && r2 === 'Pong!' && typeof r3 === 'string', message: `bot=${r1}, ping=${r2}, create=${r3}` }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-28",
    "number": 28,
    "title": "L28: Uploading Files with NodeJS and Multer",
    "level": "mid",
    "prompt": "Configure `multer.diskStorage` so uploaded files save to `'./uploads'` with a unique filename (`Date.now() + '-' + file.originalname`), and handle `POST /upload` returning `{ filename: req.file.filename }`.",
    "requirements": [
      "Configure `multer.diskStorage({ destination, filename })`.",
      "Mount `upload.single('profileImage')` on `POST /upload`.",
      "Return `400` if `!req.file`, else `200` with `{ uploaded: true, file: req.file }`."
    ],
    "starterCode": {
      "js": "// L28: File Uploads with Multer\nconst express = require('express');\nconst multer = require('multer');\nconst app = express();\n\n// Configure storage, upload middleware, and POST /upload\n\nmodule.exports = { app };"
    },
    "solutionHint": "Major things to do: Pass `destination: (req, file, cb) => cb(null, './uploads')` and `filename: (req, file, cb) => cb(null, ...)` to `multer.diskStorage`, then use `upload.single('profileImage')`.",
    "testCases": [
      {
        "id": "tc-node-28-1",
        "description": "POST /upload returns uploaded file info and rejects missing file",
        "test": "(async function(exp) { const app = exp.app || exp; const bad = await app._dispatch('POST', '/upload'); const good = await app._dispatch('POST', '/upload', { file: { filename: '123-avatar.png' } }); return { passed: bad.status === 400 && good.status === 200 && good.body.uploaded === true, message: `bad=${bad.status}, good=${good.status}` }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-29",
    "number": 29,
    "title": "L29: Blog App Setup — Password Hashing with crypto",
    "level": "mid",
    "prompt": "In the Blogging App, passwords are salted and hashed with Node's `crypto.createHmac('sha256', salt)`. Export `{ hashPassword, verifyPassword }`.",
    "requirements": [
      "`hashPassword(password, salt)` returns `{ salt, hash }` using `crypto.createHmac('sha256', salt).update(password).digest('hex')`.",
      "`verifyPassword(password, salt, expectedHash)` returns `true` if re-hashing matches `expectedHash`."
    ],
    "starterCode": {
      "js": "// L29: Blog App — Password Hashing\nconst crypto = require('crypto');\n\nfunction hashPassword(password, salt = 'default-salt') {\n  // Write your code here\n}\n\nfunction verifyPassword(password, salt, expectedHash) {\n  // Write your code here\n}\n\nmodule.exports = { hashPassword, verifyPassword };"
    },
    "solutionHint": "Major things to do: Use `crypto.createHmac('sha256', salt).update(password).digest('hex')` in both functions.",
    "testCases": [
      {
        "id": "tc-node-29-1",
        "description": "Hashes password and verifies matching vs wrong password",
        "test": "(function(exp) { const h = exp.hashPassword('secret123', 's1'); const ok1 = exp.verifyPassword('secret123', 's1', h.hash); const ok2 = exp.verifyPassword('wrong', 's1', h.hash); return { passed: ok1 === true && ok2 === false, message: `match=${ok1}, wrong=${ok2}` }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-30",
    "number": 30,
    "title": "L30: Blog App Authentication — Login & Cookie",
    "level": "mid",
    "prompt": "Build `POST /user/signin` for the Blog App: check `email` and `password` against a sample user list, generate a JWT token, set it in a cookie `'token'`, and redirect to `'/'` (or return `401` on invalid credentials).",
    "requirements": [
      "Verify `email` and `password` match a user in `users`.",
      "Sign JWT with `{ _id, email, role }` and call `res.cookie('token', token)`.",
      "Redirect to `'/'` on success, or return `401` on failure."
    ],
    "starterCode": {
      "js": "// L30: Blog App Authentication\nconst express = require('express');\nconst jwt = require('jsonwebtoken');\nconst app = express();\napp.use(express.json());\n\nconst users = [{ _id: 'u1', email: 'blog@dev.io', password: '123', role: 'USER' }];\n\n// Implement POST /user/signin\n\nmodule.exports = app;"
    },
    "solutionHint": "Major things to do: Find user in `users`, return `401` if not found/wrong password, else `jwt.sign(...)`, `res.cookie('token', token)`, `res.redirect('/')`.",
    "testCases": [
      {
        "id": "tc-node-30-1",
        "description": "Sets token cookie and redirects to / on valid login",
        "test": "(async function(exp) { const bad = await exp._dispatch('POST', '/user/signin', { body: { email: 'blog@dev.io', password: 'bad' } }); const good = await exp._dispatch('POST', '/user/signin', { body: { email: 'blog@dev.io', password: '123' } }); return { passed: bad.status === 401 && good.redirectedTo === '/' && Boolean(good.cookies.token), message: `bad=${bad.status}, redirect=${good.redirectedTo}` }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-31",
    "number": 31,
    "title": "L31: Complete Blog App — Posts & Comments",
    "level": "mid",
    "prompt": "Implement blog post creation (`POST /blog`) and commenting (`POST /blog/comment/:blogId`). Each post has `{ id, title, body, createdBy }`, and each comment has `{ content, blogId, createdBy }`.",
    "requirements": [
      "`POST /blog` creates a post and returns `201` with the new post.",
      "`POST /blog/comment/:blogId` attaches `blogId: req.params.blogId` and returns `201` with the comment.",
      "Return `404` if `blogId` does not exist."
    ],
    "starterCode": {
      "js": "// L31: Complete Blog App (Posts & Comments)\nconst express = require('express');\nconst app = express();\napp.use(express.json());\n\nconst blogs = [{ id: 'b1', title: 'Intro to Node', body: 'Hello' }];\nconst comments = [];\n\n// Add POST /blog and POST /blog/comment/:blogId\n\nmodule.exports = app;"
    },
    "solutionHint": "Major things to do: Push to `blogs` on `POST /blog`, and on `POST /blog/comment/:blogId` verify blog exists before pushing to `comments`.",
    "testCases": [
      {
        "id": "tc-node-31-1",
        "description": "Creates blog post and adds comment to it",
        "test": "(async function(exp) { const b = await exp._dispatch('POST', '/blog', { body: { title: 'Express', body: 'Fast' } }); const c = await exp._dispatch('POST', '/blog/comment/b1', { body: { content: 'Great post!' } }); const nf = await exp._dispatch('POST', '/blog/comment/missing', { body: { content: 'Hi' } }); return { passed: b.status === 201 && c.status === 201 && nf.status === 404, message: `blog=${b.status}, comment=${c.status}, missing=${nf.status}` }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-32",
    "number": 32,
    "title": "L32: Deploy NodeJS on AWS — Env Port & Health Check",
    "level": "mid",
    "prompt": "Before deploying to AWS EC2, apps must read `process.env.PORT` (fallback `8000`) and expose a `GET /health` endpoint returning `{ status: 'ok', env: process.env.NODE_ENV }`.",
    "requirements": [
      "Export `{ app, PORT }` where `PORT = process.env.PORT || 8000`.",
      "Define `GET /health` returning status `200` and `{ status: 'ok', env }`."
    ],
    "starterCode": {
      "js": "// L32: Production Config & Health Check\nconst express = require('express');\nconst app = express();\n\n// Read PORT from process.env and add GET /health\n\nmodule.exports = { app, PORT };"
    },
    "solutionHint": "Major things to do: Use `const PORT = process.env.PORT || 8000;` and add `app.get('/health', ...)`.",
    "testCases": [
      {
        "id": "tc-node-32-1",
        "description": "Reads PORT from process.env and exposes /health",
        "test": "(async function(exp) { const r = await exp.app._dispatch('GET', '/health'); return { passed: Boolean(exp.PORT) && r.status === 200 && r.body.status === 'ok', message: `PORT=${exp.PORT}, health=${JSON.stringify(r.body)}` }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-33",
    "number": 33,
    "title": "L33: WebSocket in NodeJS | Socket.IO",
    "level": "mid",
    "prompt": "In Socket.IO real-time chat, the server listens for `'connection'`, then listens on `socket.on('user-message', msg)` and broadcasts with `io.emit('message', msg)`. Export `setupChat(io)`.",
    "requirements": [
      "Register `io.on('connection', (socket) => ...)`.",
      "Inside connection, listen for `'user-message'` and call `io.emit('message', msg)`."
    ],
    "starterCode": {
      "js": "// L33: WebSocket / Socket.IO Chat\nfunction setupChat(io) {\n  // Attach connection and user-message listeners\n}\n\nmodule.exports = setupChat;"
    },
    "solutionHint": "Major things to do: Use `io.on('connection', (socket) => { socket.on('user-message', (msg) => io.emit('message', msg)); })`.",
    "testCases": [
      {
        "id": "tc-node-33-1",
        "description": "Broadcasts user-message to all connected clients via io.emit",
        "test": "(function(exp) { const ioH = {}, sockH = {}; let emitted = null; const fakeIo = { on: (e, f) => ioH[e] = f, emit: (e, d) => emitted = { e, d } }; const fakeSock = { on: (e, f) => sockH[e] = f }; exp(fakeIo); if (ioH.connection) ioH.connection(fakeSock); if (sockH['user-message']) sockH['user-message']('Hi all'); return { passed: emitted && emitted.e === 'message' && emitted.d === 'Hi all', message: JSON.stringify(emitted) }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-34",
    "number": 34,
    "title": "L34: NodeJS Streams — Pipe Without Buffering",
    "level": "mid",
    "prompt": "Streams process large files chunk-by-chunk without loading everything into RAM. Export `streamCopy(srcPath, destPath)` using `fs.createReadStream(srcPath).pipe(fs.createWriteStream(destPath))`.",
    "requirements": [
      "Use `fs.createReadStream` and `fs.createWriteStream`.",
      "Connect them with `.pipe(...)` and return the destination stream."
    ],
    "starterCode": {
      "js": "// L34: NodeJS Streams\nconst fs = require('fs');\n\nfunction streamCopy(srcPath, destPath) {\n  // Write your code here\n}\n\nmodule.exports = streamCopy;"
    },
    "solutionHint": "Major things to do: Create read & write streams via `fs`, then return `readStream.pipe(writeStream)`.",
    "testCases": [
      {
        "id": "tc-node-34-1",
        "description": "Pipes ./sample.txt into ./copy.txt using streams",
        "test": "(function(exp, code) { if (!code.includes('createReadStream') || !code.includes('pipe')) return { passed: false, message: 'Use createReadStream and .pipe()' }; exp('./sample.txt', './copy.txt'); return { passed: true, message: 'Stream pipeline executed' }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-35",
    "number": 35,
    "title": "L35: Cluster Module — Scaling Across CPU Cores",
    "level": "mid",
    "prompt": "Use Node's `cluster` and `os` modules to fork one worker per CPU core when `cluster.isPrimary` is true. Export `startCluster(onWorker)` returning the number of forked workers.",
    "requirements": [
      "Check `cluster.isPrimary`.",
      "Loop `os.cpus().length` times and call `cluster.fork()`.",
      "If not primary, call `onWorker()`."
    ],
    "starterCode": {
      "js": "// L35: Scaling with Cluster Module\nconst cluster = require('cluster');\nconst os = require('os');\n\nfunction startCluster(onWorker) {\n  // Write your code here\n}\n\nmodule.exports = startCluster;"
    },
    "solutionHint": "Major things to do: Read `const totalCPUs = os.cpus().length;`, and if `cluster.isPrimary`, loop `totalCPUs` times calling `cluster.fork()`.",
    "testCases": [
      {
        "id": "tc-node-35-1",
        "description": "Forks workers matching os.cpus().length",
        "test": "(function(exp) { const count = exp(() => {}); return { passed: count === 4, message: 'Forked ' + count + ' workers (expected 4)' }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-36",
    "number": 36,
    "title": "L36: What is Nginx? — Round-Robin Load Balancer",
    "level": "mid",
    "prompt": "Nginx acts as a reverse proxy & load balancer distributing requests across backend Node servers. Export `createLoadBalancer(servers)` returning a `nextServer()` function that cycles through `servers` in round-robin order.",
    "requirements": [
      "Accept an array like `['http://localhost:8001', 'http://localhost:8002']`.",
      "Return a function that returns each server in round-robin sequence."
    ],
    "starterCode": {
      "js": "// L36: Nginx Load Balancing Concept\nfunction createLoadBalancer(servers) {\n  // Write your code here\n}\n\nmodule.exports = createLoadBalancer;"
    },
    "solutionHint": "Major things to do: Keep an `index = 0` counter, pick `servers[index % servers.length]`, and increment `index`.",
    "testCases": [
      {
        "id": "tc-node-36-1",
        "description": "Distributes requests round-robin across servers",
        "test": "(function(exp) { const next = exp(['s1', 's2', 's3']); const seq = [next(), next(), next(), next()]; return { passed: seq.join(',') === 's1,s2,s3,s1', message: 'Sequence: ' + seq.join(' -> ') }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-37",
    "number": 37,
    "title": "L37: Install & Setup Nginx — Proxy Config Builder",
    "level": "mid",
    "prompt": "Generate a clean Nginx `server` block string that listens on port `80` and proxies `/` to a Node.js app port. Export `buildNginxConfig(domain, nodePort)`.",
    "requirements": [
      "Include `listen 80;`, `server_name <domain>;`, and `proxy_pass http://localhost:<nodePort>;`.",
      "Return the formatted configuration string."
    ],
    "starterCode": {
      "js": "// L37: Nginx Server Block Generator\nfunction buildNginxConfig(domain, nodePort) {\n  // Write your code here\n}\n\nmodule.exports = buildNginxConfig;"
    },
    "solutionHint": "Major things to do: Use a template literal containing `listen 80;`, `server_name`, `location /`, and `proxy_pass`.",
    "testCases": [
      {
        "id": "tc-node-37-1",
        "description": "Generates valid Nginx proxy_pass config",
        "test": "(function(exp) { const cfg = exp('api.myapp.com', 8000); const ok = typeof cfg === 'string' && cfg.includes('listen 80') && cfg.includes('api.myapp.com') && cfg.includes('http://localhost:8000'); return { passed: ok, message: ok ? 'Valid Nginx config' : 'Missing required directives' }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-38",
    "number": 38,
    "title": "L38: Serve Static Content — Cache-Control Headers",
    "level": "mid",
    "prompt": "Serving static assets (CSS/JS/images) efficiently uses `Cache-Control` headers. Create an Express middleware `staticCacheHeader(maxAgeSeconds)` that sets `Cache-Control: public, max-age=<maxAgeSeconds>` and calls `next()`.",
    "requirements": [
      "Return `(req, res, next)` middleware.",
      "Set `Cache-Control` header with `public, max-age=...` and call `next()`."
    ],
    "starterCode": {
      "js": "// L38: Static Content Caching\nfunction staticCacheHeader(maxAgeSeconds) {\n  // Return middleware\n}\n\nmodule.exports = staticCacheHeader;"
    },
    "solutionHint": "Major things to do: Call `res.setHeader('Cache-Control', 'public, max-age=' + maxAgeSeconds)` and `next()`.",
    "testCases": [
      {
        "id": "tc-node-38-1",
        "description": "Sets Cache-Control header and calls next()",
        "test": "(function(exp) { const mw = exp(3600); let hdr = '', nextOk = false; mw({}, { setHeader: (k, v) => { if (k.toLowerCase() === 'cache-control') hdr = v; } }, () => { nextOk = true; }); return { passed: hdr.includes('max-age=3600') && nextOk, message: hdr }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-39",
    "number": 39,
    "title": "L39: Nginx + SSL Deployment — HTTPS Enforcement",
    "level": "mid",
    "prompt": "Behind Nginx + Let's Encrypt SSL, Node receives `x-forwarded-proto`. Write Express middleware `requireHttps(req, res, next)` that redirects to `'https://' + req.headers.host + req.url` if `req.headers['x-forwarded-proto'] === 'http'`, otherwise calls `next()`.",
    "requirements": [
      "Check `req.headers['x-forwarded-proto'] === 'http'`.",
      "Redirect to `https://...` if HTTP, else call `next()`."
    ],
    "starterCode": {
      "js": "// L39: SSL / HTTPS Proxy Middleware\nfunction requireHttps(req, res, next) {\n  // Write your code here\n}\n\nmodule.exports = requireHttps;"
    },
    "solutionHint": "Major things to do: Inspect `req.headers['x-forwarded-proto']` and call `res.redirect('https://' + req.headers.host + req.url)` when `'http'`.",
    "testCases": [
      {
        "id": "tc-node-39-1",
        "description": "Redirects http to https and allows https through",
        "test": "(function(exp) { let redir = null, ok = false; exp({ headers: { 'x-forwarded-proto': 'http', host: 'app.io' }, url: '/home' }, { redirect: (u) => redir = u }, () => {}); exp({ headers: { 'x-forwarded-proto': 'https', host: 'app.io' }, url: '/home' }, { redirect: () => {} }, () => { ok = true; }); return { passed: redir === 'https://app.io/home' && ok, message: `redir=${redir}, httpsOk=${ok}` }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-40",
    "number": 40,
    "title": "L40: Serverless Framework with NodeJS — Lambda Handler",
    "level": "mid",
    "prompt": "AWS Lambda functions export an `async handler(event)` returning `{ statusCode, body }` where `body` is a JSON string. Export `handler` returning `200` and `{ message: 'Hello from Serverless!', path: event.path }`.",
    "requirements": [
      "Export `async function handler(event)` (or `{ handler }`).",
      "Return `{ statusCode: 200, body: JSON.stringify({ message: 'Hello from Serverless!', path: event.path }) }`."
    ],
    "starterCode": {
      "js": "// L40: Serverless AWS Lambda Handler\nasync function handler(event) {\n  // Write your code here\n}\n\nmodule.exports = { handler };"
    },
    "solutionHint": "Major things to do: Return an object with numeric `statusCode: 200` and stringified `body` using `JSON.stringify(...)`.",
    "testCases": [
      {
        "id": "tc-node-40-1",
        "description": "Returns valid API Gateway Lambda response",
        "test": "(async function(exp) { const fn = exp.handler || exp; const r = await fn({ path: '/hello' }); const body = typeof r.body === 'string' ? JSON.parse(r.body) : null; return { passed: r.statusCode === 200 && body && body.path === '/hello', message: JSON.stringify(r) }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-41",
    "number": 41,
    "title": "L41: Serverless vs Monolith — Event Router",
    "level": "mid",
    "prompt": "Write a Lambda `handler(event)` that routes based on `event.httpMethod`: `GET` returns `{ statusCode: 200, body: JSON.stringify({ items: [] }) }`, `POST` returns `201`, and anything else returns `405`.",
    "requirements": [
      "Branch on `event.httpMethod` (`GET`, `POST`, default `405`).",
      "Always return `{ statusCode, body }` with JSON-stringified `body`."
    ],
    "starterCode": {
      "js": "// L41: Serverless Event Routing\nasync function handler(event) {\n  // Route by event.httpMethod\n}\n\nmodule.exports = { handler };"
    },
    "solutionHint": "Major things to do: Use `switch (event.httpMethod)` or `if/else` for `'GET'`, `'POST'`, and `405 Method Not Allowed`.",
    "testCases": [
      {
        "id": "tc-node-41-1",
        "description": "Handles GET (200), POST (201), and DELETE (405)",
        "test": "(async function(exp) { const fn = exp.handler || exp; const g = await fn({ httpMethod: 'GET' }); const p = await fn({ httpMethod: 'POST' }); const d = await fn({ httpMethod: 'DELETE' }); return { passed: g.statusCode === 200 && p.statusCode === 201 && d.statusCode === 405, message: `GET=${g.statusCode}, POST=${p.statusCode}, DEL=${d.statusCode}` }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-42",
    "number": 42,
    "title": "L42: GraphQL Crash Course — Schema & Resolvers",
    "level": "mid",
    "prompt": "In GraphQL, you define `typeDefs` (schema) and `resolvers` (functions). Export `{ typeDefs, resolvers }` with a `Query.getTodos` resolver returning an array of todos (`{ id, title, completed }`).",
    "requirements": [
      "`typeDefs` is a string containing `type Todo` and `type Query`.",
      "`resolvers.Query.getTodos()` returns an array of todo objects."
    ],
    "starterCode": {
      "js": "// L42: GraphQL Schema & Resolvers\nconst typeDefs = `\n  type Todo {\n    id: ID!\n    title: String!\n    completed: Boolean\n  }\n  type Query {\n    getTodos: [Todo]\n  }\n`;\n\nconst resolvers = {\n  Query: {\n    // Implement getTodos\n  }\n};\n\nmodule.exports = { typeDefs, resolvers };"
    },
    "solutionHint": "Major things to do: Implement `getTodos: () => [{ id: '1', title: 'Learn GraphQL', completed: false }]` inside `resolvers.Query`.",
    "testCases": [
      {
        "id": "tc-node-42-1",
        "description": "Exports typeDefs and working Query.getTodos resolver",
        "test": "(function(exp) { const list = exp && exp.resolvers && exp.resolvers.Query && exp.resolvers.Query.getTodos(); return { passed: typeof exp.typeDefs === 'string' && Array.isArray(list) && list.length > 0, message: JSON.stringify(list) }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-43",
    "number": 43,
    "title": "L43: Threads App Architecture — Service Layer",
    "level": "mid",
    "prompt": "Clean backend architecture separates GraphQL resolvers from business logic services. Create a `UserService` class with a static method `createUser({ firstName, email })` that validates both fields and returns `{ id, firstName, email }`.",
    "requirements": [
      "Export `UserService` class.",
      "`UserService.createUser` throws an Error if `firstName` or `email` is missing.",
      "Returns the created user object with a generated `id`."
    ],
    "starterCode": {
      "js": "// L43: Threads App — Service Layer\nclass UserService {\n  static createUser(payload) {\n    // Validate and return new user\n  }\n}\n\nmodule.exports = UserService;"
    },
    "solutionHint": "Major things to do: Check `!payload || !payload.firstName || !payload.email` and throw `new Error(...)`, else return `{ id: 'u_' + Date.now(), ...payload }`.",
    "testCases": [
      {
        "id": "tc-node-43-1",
        "description": "Creates valid user and throws on missing fields",
        "test": "(function(exp) { const u = exp.createUser({ firstName: 'Dev', email: 'dev@threads.io' }); let threw = false; try { exp.createUser({ firstName: 'NoEmail' }); } catch (e) { threw = true; } return { passed: u && u.id && u.email === 'dev@threads.io' && threw, message: JSON.stringify(u) }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-44",
    "number": 44,
    "title": "L44: Setting up GraphQL Server — Mutation Resolver",
    "level": "mid",
    "prompt": "Add a `Mutation.createUser(parent, { firstName, email })` resolver that stores the new user in an array and returns the created user's `id`.",
    "requirements": [
      "Export `resolvers` with `Query.hello` and `Mutation.createUser`.",
      "`Mutation.createUser(null, { firstName, email })` returns a string `id`."
    ],
    "starterCode": {
      "js": "// L44: GraphQL Server Mutation\nconst users = [];\n\nconst resolvers = {\n  Query: {\n    hello: () => 'Hey there, I am a GraphQL server'\n  },\n  Mutation: {\n    // Implement createUser(parent, args)\n  }\n};\n\nmodule.exports = resolvers;"
    },
    "solutionHint": "Major things to do: Create a user object with `id`, push it to `users`, and return `id`.",
    "testCases": [
      {
        "id": "tc-node-44-1",
        "description": "Mutation.createUser stores user and returns id",
        "test": "(function(exp) { const id = exp.Mutation.createUser(null, { firstName: 'Sara', email: 'sara@gql.io' }); return { passed: typeof id === 'string' && id.length > 0, message: 'Created user id: ' + id }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-45",
    "number": 45,
    "title": "L45: GraphQL + Prisma Setup — DB Adapter",
    "level": "mid",
    "prompt": "Write an async service function `createUserInDb(prisma, { firstName, email, password })` that calls `prisma.user.create({ data: { firstName, email, password } })` and returns the created record.",
    "requirements": [
      "Export `async function createUserInDb(prisma, data)`.",
      "Call `await prisma.user.create({ data: ... })` and return the result."
    ],
    "starterCode": {
      "js": "// L45: Prisma Client User Creation\nasync function createUserInDb(prisma, { firstName, email, password }) {\n  // Write your code here\n}\n\nmodule.exports = createUserInDb;"
    },
    "solutionHint": "Major things to do: Return `await prisma.user.create({ data: { firstName, email, password } })`.",
    "testCases": [
      {
        "id": "tc-node-45-1",
        "description": "Calls prisma.user.create with { data } and returns record",
        "test": "(async function(exp) { const fakePrisma = { user: { create: async ({ data }) => ({ id: 1, ...data }) } }; const res = await exp(fakePrisma, { firstName: 'Ali', email: 'ali@db.io', password: 'pw' }); return { passed: res && res.id === 1 && res.email === 'ali@db.io', message: JSON.stringify(res) }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-46",
    "number": 46,
    "title": "L46: Refactoring GraphQL Code — Modular Exports",
    "level": "mid",
    "prompt": "Large GraphQL apps split schemas by feature (e.g., `User`). Export a modular `User` object containing `{ typeDefs, queries, mutations, resolvers }` so the root server can merge them cleanly.",
    "requirements": [
      "Export `{ typeDefs, queries, mutations, resolvers }`.",
      "`queries` defines `getCurrentLoggedInUser: User`.",
      "`mutations` defines `createUser(...)`."
    ],
    "starterCode": {
      "js": "// L46: Modular GraphQL Feature Export\nconst typeDefs = `type User { id: ID! email: String! }`;\nconst queries = `getCurrentLoggedInUser: User`;\nconst mutations = `createUser(email: String!): String`;\nconst resolvers = {\n  queries: {},\n  mutations: {}\n};\n\n// Export modular User object\n"
    },
    "solutionHint": "Major things to do: Export `{ typeDefs, queries, mutations, resolvers }` via `module.exports`.",
    "testCases": [
      {
        "id": "tc-node-46-1",
        "description": "Exports modular User GraphQL bundle",
        "test": "(function(exp) { const ok = exp && exp.typeDefs && exp.queries && exp.mutations && exp.resolvers; return { passed: Boolean(ok), message: ok ? 'Modular export verified' : 'Missing one of typeDefs/queries/mutations/resolvers' }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-47",
    "number": 47,
    "title": "L47: Authentication with GraphQL Server — getUserToken",
    "level": "mid",
    "prompt": "Implement `getUserToken(users, { email, password })`: find the user by `email`, verify `password`, and return a signed JWT token using `jsonwebtoken`. Throw an Error if invalid.",
    "requirements": [
      "Find user in `users` array by `email`.",
      "Throw an Error if user not found or `user.password !== password`.",
      "Return `jwt.sign({ id: user.id, email: user.email }, 'gql-secret')`."
    ],
    "starterCode": {
      "js": "// L47: GraphQL Login Token\nconst jwt = require('jsonwebtoken');\n\nfunction getUserToken(users, { email, password }) {\n  // Write your code here\n}\n\nmodule.exports = getUserToken;"
    },
    "solutionHint": "Major things to do: `users.find(...)`, throw `new Error('Invalid credentials')` on mismatch, else `jwt.sign(...)`.",
    "testCases": [
      {
        "id": "tc-node-47-1",
        "description": "Issues JWT for valid user and throws for bad password",
        "test": "(function(exp) { const list = [{ id: '1', email: 'a@b.com', password: 'pw' }]; const tok = exp(list, { email: 'a@b.com', password: 'pw' }); let threw = false; try { exp(list, { email: 'a@b.com', password: 'no' }); } catch (e) { threw = true; } return { passed: typeof tok === 'string' && tok.split('.').length === 3 && threw, message: 'Token issued & invalid rejected' }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "node-lec-48",
    "number": 48,
    "title": "L48: JWT Authentication & Context in GraphQL",
    "level": "mid",
    "prompt": "In GraphQL, the `context({ req })` function runs on every request to decode the `Authorization` header (`Bearer <token>`) and attach `{ user }`. Export `buildContext({ req })` using `jwt.verify`.",
    "requirements": [
      "Read `req.headers.authorization`, strip `'Bearer '` if present.",
      "Verify token with `jwt.verify(token, 'gql-secret')` inside `try/catch`.",
      "Return `{ user }` on success or `{ user: null }` if missing/invalid."
    ],
    "starterCode": {
      "js": "// L48: GraphQL JWT Context\nconst jwt = require('jsonwebtoken');\n\nfunction buildContext({ req }) {\n  // Extract header, verify JWT, return { user }\n}\n\nmodule.exports = buildContext;"
    },
    "solutionHint": "Major things to do: Check `req.headers.authorization`, split `'Bearer '` to get the token, and wrap `jwt.verify` in `try/catch` returning `{ user: null }` on error.",
    "testCases": [
      {
        "id": "tc-node-48-1",
        "description": "Extracts Bearer token into context.user and handles missing token",
        "test": "(function(exp) { const jwt = { sign: (p, s) => btoa(JSON.stringify({alg:'HS256',typ:'JWT'})) + '.' + btoa(JSON.stringify(p)) + '.' + btoa(s + '.' + btoa(JSON.stringify(p))).slice(0,12) }; const tok = jwt.sign({ id: '9', email: 'x@y.com' }, 'gql-secret'); const c1 = exp({ req: { headers: { authorization: 'Bearer ' + tok } } }); const c2 = exp({ req: { headers: {} } }); return { passed: c1 && c1.user && c1.user.email === 'x@y.com' && c2 && c2.user === null, message: JSON.stringify({ c1, c2 }) }; })"
      }
    ],
    "section": "node",
    "category": "Node.js",
    "type": "node"
  },
  {
    "id": "sql-ju-01",
    "number": 49,
    "title": "SQL: Select All Employees",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Retrieve all columns and all rows from the `employees` table.",
    "requirements": [
      "Select all columns from `employees`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `SELECT * FROM employees;`.",
    "testCases": [
      {
        "id": "tc-sql-ju-01-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: Array.isArray(r) && r.length === 10 && 'salary' in r[0], message: 'Rows: ' + r.length }; })"
      }
    ]
  },
  {
    "id": "sql-ju-02",
    "number": 50,
    "title": "SQL: Select Employee Names & Salaries",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Retrieve only the `name` and `salary` columns from `employees`.",
    "requirements": [
      "Return only `name` and `salary` columns."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: List the exact column names after `SELECT`.",
    "testCases": [
      {
        "id": "tc-sql-ju-02-1",
        "description": "Query returns expected result",
        "test": "(function(r){ const k = r[0] ? Object.keys(r[0]) : []; return { passed: r.length === 10 && k.length === 2 && k.includes('name') && k.includes('salary'), message: 'Cols: ' + k.join(', ') }; })"
      }
    ]
  },
  {
    "id": "sql-ju-03",
    "number": 51,
    "title": "SQL: Employees Earning Over 100,000",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find all employees whose `salary` is greater than `100000`.",
    "requirements": [
      "Filter `employees` where `salary > 100000`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `WHERE salary > 100000`.",
    "testCases": [
      {
        "id": "tc-sql-ju-03-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 5 && r.every(x => x.salary > 100000), message: 'Matched ' + r.length + ' rows' }; })"
      }
    ]
  },
  {
    "id": "sql-ju-04",
    "number": 52,
    "title": "SQL: Sort Employees by Salary (Highest First)",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "List `name` and `salary` of all employees ordered from highest salary to lowest.",
    "requirements": [
      "Order results by `salary DESC`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `ORDER BY salary DESC`.",
    "testCases": [
      {
        "id": "tc-sql-ju-04-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 10 && r[0].salary === 140000 && r[9].salary === 65000, message: 'Top salary: ' + (r[0] && r[0].salary) }; })"
      }
    ]
  },
  {
    "id": "sql-ju-05",
    "number": 53,
    "title": "SQL: Top 3 Highest Paid Employees",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find the top 3 highest-paid employees (`name`, `salary`).",
    "requirements": [
      "Sort by `salary DESC` and limit to `3` rows."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Combine `ORDER BY salary DESC` with `LIMIT 3`.",
    "testCases": [
      {
        "id": "tc-sql-ju-05-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 3 && r[0].salary === 140000 && r[2].salary === 115000, message: 'Returned ' + r.length + ' rows' }; })"
      }
    ]
  },
  {
    "id": "sql-ju-06",
    "number": 54,
    "title": "SQL: Distinct Product Categories",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Retrieve a list of unique `category` values from the `products` table.",
    "requirements": [
      "Use `DISTINCT` on `category` from `products`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `SELECT DISTINCT category FROM products;`.",
    "testCases": [
      {
        "id": "tc-sql-ju-06-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 4, message: 'Unique categories: ' + r.length }; })"
      }
    ]
  },
  {
    "id": "sql-ju-07",
    "number": 55,
    "title": "SQL: Electronics Products Only",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Fetch all products in the `'Electronics'` category.",
    "requirements": [
      "Filter `products` where `category = 'Electronics'`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `WHERE category = 'Electronics'`.",
    "testCases": [
      {
        "id": "tc-sql-ju-07-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 3 && r.every(x => x.category === 'Electronics'), message: 'Found ' + r.length + ' electronics' }; })"
      }
    ]
  },
  {
    "id": "sql-ju-08",
    "number": 56,
    "title": "SQL: Completed Orders Only",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "List all orders from the `orders` table whose `status` is `'COMPLETED'`.",
    "requirements": [
      "Filter `orders` by `status = 'COMPLETED'`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `WHERE status = 'COMPLETED'`.",
    "testCases": [
      {
        "id": "tc-sql-ju-08-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 6 && r.every(x => x.status === 'COMPLETED'), message: 'Completed orders: ' + r.length }; })"
      }
    ]
  },
  {
    "id": "sql-ju-09",
    "number": 57,
    "title": "SQL: USA Customers",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find all customers located in `'USA'`.",
    "requirements": [
      "Filter `customers` where `country = 'USA'`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `WHERE country = 'USA'`.",
    "testCases": [
      {
        "id": "tc-sql-ju-09-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 2 && r.every(x => x.country === 'USA'), message: 'USA customers: ' + r.length }; })"
      }
    ]
  },
  {
    "id": "sql-ju-10",
    "number": 58,
    "title": "SQL: Products Priced Between 50 and 300",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find all products with `price` between `50` and `300` (inclusive).",
    "requirements": [
      "Filter `products` using `BETWEEN 50 AND 300`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `WHERE price BETWEEN 50 AND 300`.",
    "testCases": [
      {
        "id": "tc-sql-ju-10-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 3 && r.every(x => x.price >= 50 && x.price <= 300), message: 'Matched ' + r.length + ' products' }; })"
      }
    ]
  },
  {
    "id": "sql-ju-11",
    "number": 59,
    "title": "SQL: Employees Without a Department",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find employees whose `department_id` is `NULL`.",
    "requirements": [
      "Use `IS NULL` on `department_id`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `WHERE department_id IS NULL`.",
    "testCases": [
      {
        "id": "tc-sql-ju-11-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 1 && r[0].name === 'Julia Roberts', message: 'Found: ' + (r[0] && r[0].name) }; })"
      }
    ]
  },
  {
    "id": "sql-ju-12",
    "number": 60,
    "title": "SQL: Employees With a Manager",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "List all employees who report to a manager (`manager_id` is not null).",
    "requirements": [
      "Use `IS NOT NULL` on `manager_id`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `WHERE manager_id IS NOT NULL`.",
    "testCases": [
      {
        "id": "tc-sql-ju-12-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 5 && r.every(x => x.manager_id !== null), message: 'Managed employees: ' + r.length }; })"
      }
    ]
  },
  {
    "id": "sql-ju-13",
    "number": 61,
    "title": "SQL: Customers Named Like 'Corp'",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find all customers whose `name` contains `'Corp'`.",
    "requirements": [
      "Use `LIKE '%Corp%'` on `customers.name`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `WHERE name LIKE '%Corp%'`.",
    "testCases": [
      {
        "id": "tc-sql-ju-13-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 3 && r.every(x => x.name.includes('Corp')), message: 'Matched ' + r.length + ' corps' }; })"
      }
    ]
  },
  {
    "id": "sql-ju-14",
    "number": 62,
    "title": "SQL: Orders Not Completed",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find all orders where `status` is `'PENDING'` or `'CANCELLED'` using `IN`.",
    "requirements": [
      "Use `status IN ('PENDING', 'CANCELLED')`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `WHERE status IN ('PENDING', 'CANCELLED')`.",
    "testCases": [
      {
        "id": "tc-sql-ju-14-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 2, message: 'Non-completed orders: ' + r.length }; })"
      }
    ]
  },
  {
    "id": "sql-ju-15",
    "number": 63,
    "title": "SQL: Low Stock Electronics",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find products in `'Electronics'` with `stock < 50`.",
    "requirements": [
      "Combine conditions with `AND`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `WHERE category = 'Electronics' AND stock < 50`.",
    "testCases": [
      {
        "id": "tc-sql-ju-15-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 2, message: 'Low stock electronics: ' + r.length }; })"
      }
    ]
  },
  {
    "id": "sql-ju-16",
    "number": 64,
    "title": "SQL: Engineering or Product Employees",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find employees in `department_id = 1` or `department_id = 2`.",
    "requirements": [
      "Use `OR` or `IN (1, 2)`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `WHERE department_id IN (1, 2)`.",
    "testCases": [
      {
        "id": "tc-sql-ju-16-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 5, message: 'Matched ' + r.length + ' employees' }; })"
      }
    ]
  },
  {
    "id": "sql-ju-17",
    "number": 65,
    "title": "SQL: Total Number of Employees",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Count the total number of rows in `employees` as `total_employees`.",
    "requirements": [
      "Use `COUNT(*) AS total_employees`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `SELECT COUNT(*) AS total_employees FROM employees;`.",
    "testCases": [
      {
        "id": "tc-sql-ju-17-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 1 && r[0].total_employees === 10, message: JSON.stringify(r[0]) }; })"
      }
    ]
  },
  {
    "id": "sql-ju-18",
    "number": 66,
    "title": "SQL: Total Completed Order Revenue",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Calculate the sum of `total_amount` for all `'COMPLETED'` orders as `total_revenue`.",
    "requirements": [
      "Filter `status = 'COMPLETED'` and use `SUM(total_amount) AS total_revenue`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `SELECT SUM(total_amount) AS total_revenue FROM orders WHERE status = 'COMPLETED';`.",
    "testCases": [
      {
        "id": "tc-sql-ju-18-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 1 && r[0].total_revenue === 10120, message: JSON.stringify(r[0]) }; })"
      }
    ]
  },
  {
    "id": "sql-ju-19",
    "number": 67,
    "title": "SQL: Average Employee Salary",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Compute the average salary across all employees as `avg_salary`.",
    "requirements": [
      "Use `AVG(salary) AS avg_salary`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `SELECT AVG(salary) AS avg_salary FROM employees;`.",
    "testCases": [
      {
        "id": "tc-sql-ju-19-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 1 && r[0].avg_salary === 101200, message: JSON.stringify(r[0]) }; })"
      }
    ]
  },
  {
    "id": "sql-ju-20",
    "number": 68,
    "title": "SQL: Min and Max Product Price",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find the cheapest (`min_price`) and most expensive (`max_price`) product prices.",
    "requirements": [
      "Use `MIN(price) AS min_price, MAX(price) AS max_price`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Query `products` with `MIN(price)` and `MAX(price)`.",
    "testCases": [
      {
        "id": "tc-sql-ju-20-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 1 && r[0].min_price === 35 && r[0].max_price === 550, message: JSON.stringify(r[0]) }; })"
      }
    ]
  },
  {
    "id": "sql-ju-21",
    "number": 69,
    "title": "SQL: Alphabetical Department List",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "List all departments sorted alphabetically by `name`.",
    "requirements": [
      "Query `departments` with `ORDER BY name ASC`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `SELECT * FROM departments ORDER BY name ASC;`.",
    "testCases": [
      {
        "id": "tc-sql-ju-21-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 4 && r[0].name === 'Engineering' && r[3].name === 'Sales', message: 'First: ' + (r[0] && r[0].name) }; })"
      }
    ]
  },
  {
    "id": "sql-ju-22",
    "number": 70,
    "title": "SQL: Most Recent 3 Orders",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Retrieve the 3 most recent orders based on `order_date`.",
    "requirements": [
      "Sort by `order_date DESC` and `LIMIT 3`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `ORDER BY order_date DESC LIMIT 3`.",
    "testCases": [
      {
        "id": "tc-sql-ju-22-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 3 && r[0].id === 1008, message: 'Newest order id: ' + (r[0] && r[0].id) }; })"
      }
    ]
  },
  {
    "id": "sql-ju-23",
    "number": 71,
    "title": "SQL: High-Value Orders (>= 1000)",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find all orders where `total_amount >= 1000`.",
    "requirements": [
      "Filter `orders` with `total_amount >= 1000`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `WHERE total_amount >= 1000`.",
    "testCases": [
      {
        "id": "tc-sql-ju-23-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 4 && r.every(x => x.total_amount >= 1000), message: 'High-value orders: ' + r.length }; })"
      }
    ]
  },
  {
    "id": "sql-ju-24",
    "number": 72,
    "title": "SQL: Employees Hired in 2023 or Later",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find employees with `hire_date >= '2023-01-01'`.",
    "requirements": [
      "Compare `hire_date >= '2023-01-01'`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `WHERE hire_date >= '2023-01-01'`.",
    "testCases": [
      {
        "id": "tc-sql-ju-24-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 4, message: 'Recent hires: ' + r.length }; })"
      }
    ]
  },
  {
    "id": "sql-ju-25",
    "number": 73,
    "title": "SQL: Products Sorted by Stock Ascending",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "List `name` and `stock` from `products` ordered from lowest stock to highest.",
    "requirements": [
      "Select `name, stock` and `ORDER BY stock ASC`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `SELECT name, stock FROM products ORDER BY stock ASC;`.",
    "testCases": [
      {
        "id": "tc-sql-ju-25-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 8 && r[0].stock === 10, message: 'Lowest stock: ' + (r[0] && r[0].name) }; })"
      }
    ]
  },
  {
    "id": "sql-ju-26",
    "number": 74,
    "title": "SQL: Accessories or Audio Products",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find all products in `'Accessories'` or `'Audio'` categories.",
    "requirements": [
      "Use `category IN ('Accessories', 'Audio')`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `WHERE category IN ('Accessories', 'Audio')`.",
    "testCases": [
      {
        "id": "tc-sql-ju-26-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 3, message: 'Matched ' + r.length + ' products' }; })"
      }
    ]
  },
  {
    "id": "sql-ju-27",
    "number": 75,
    "title": "SQL: Count Distinct Countries in Customers",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "List the unique `country` values from `customers`.",
    "requirements": [
      "Use `SELECT DISTINCT country FROM customers;`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Apply `DISTINCT` on `country`.",
    "testCases": [
      {
        "id": "tc-sql-ju-27-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 4, message: 'Unique countries: ' + r.length }; })"
      }
    ]
  },
  {
    "id": "sql-ju-28",
    "number": 76,
    "title": "SQL: Employees Not in Department 1",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find employees whose `department_id != 1` (excluding NULLs).",
    "requirements": [
      "Filter `department_id != 1`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `WHERE department_id != 1`.",
    "testCases": [
      {
        "id": "tc-sql-ju-28-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 6 && r.every(x => x.department_id !== 1), message: 'Matched ' + r.length + ' employees' }; })"
      }
    ]
  },
  {
    "id": "sql-ju-29",
    "number": 77,
    "title": "SQL: Total Stock Across All Products",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Calculate the sum of `stock` across all products as `total_stock`.",
    "requirements": [
      "Use `SUM(stock) AS total_stock`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `SELECT SUM(stock) AS total_stock FROM products;`.",
    "testCases": [
      {
        "id": "tc-sql-ju-29-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 1 && r[0].total_stock === 415, message: JSON.stringify(r[0]) }; })"
      }
    ]
  },
  {
    "id": "sql-ju-30",
    "number": 78,
    "title": "SQL: Cheapest 2 Products",
    "level": "junior",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find the 2 cheapest products (`name`, `price`).",
    "requirements": [
      "Order by `price ASC` and `LIMIT 2`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `ORDER BY price ASC LIMIT 2`.",
    "testCases": [
      {
        "id": "tc-sql-ju-30-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 2 && r[0].price === 35 && r[1].price === 45, message: JSON.stringify(r) }; })"
      }
    ]
  },
  {
    "id": "sql-mid-01",
    "number": 79,
    "title": "SQL: Employee Count per Department",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Count how many employees are in each `department_id` as `emp_count` (group by `department_id`).",
    "requirements": [
      "Group `employees` by `department_id` and select `department_id, COUNT(*) AS emp_count`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `GROUP BY department_id` with `COUNT(*)`.",
    "testCases": [
      {
        "id": "tc-sql-mid-01-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length >= 4 && r.some(x => x.emp_count === 3), message: JSON.stringify(r) }; })"
      }
    ]
  },
  {
    "id": "sql-mid-02",
    "number": 80,
    "title": "SQL: Average Salary per Department",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Calculate `AVG(salary) AS avg_salary` for each `department_id`.",
    "requirements": [
      "Use `GROUP BY department_id` and `AVG(salary) AS avg_salary`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Group by `department_id` and compute `AVG(salary)`.",
    "testCases": [
      {
        "id": "tc-sql-mid-02-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length >= 4 && r.some(x => x.avg_salary > 100000), message: JSON.stringify(r[0]) }; })"
      }
    ]
  },
  {
    "id": "sql-mid-03",
    "number": 81,
    "title": "SQL: Orders Count by Status",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Count the number of orders for each `status` as `order_count`.",
    "requirements": [
      "Group `orders` by `status` and select `status, COUNT(*) AS order_count`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `GROUP BY status`.",
    "testCases": [
      {
        "id": "tc-sql-mid-03-1",
        "description": "Query returns expected result",
        "test": "(function(r){ const comp = r.find(x => x.status === 'COMPLETED'); return { passed: r.length === 3 && comp && comp.order_count === 6, message: JSON.stringify(r) }; })"
      }
    ]
  },
  {
    "id": "sql-mid-04",
    "number": 82,
    "title": "SQL: Total Revenue per Customer",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find total `total_amount` spent by each `customer_id` on `'COMPLETED'` orders as `total_spent`.",
    "requirements": [
      "Filter `status = 'COMPLETED'` and group by `customer_id`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Combine `WHERE status = 'COMPLETED'` with `GROUP BY customer_id`.",
    "testCases": [
      {
        "id": "tc-sql-mid-04-1",
        "description": "Query returns expected result",
        "test": "(function(r){ const c1 = r.find(x => x.customer_id === 1); return { passed: r.length === 3 && c1 && c1.total_spent === 4800, message: JSON.stringify(r) }; })"
      }
    ]
  },
  {
    "id": "sql-mid-05",
    "number": 83,
    "title": "SQL: Products Count & Avg Price by Category",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "For each product `category`, return `category`, `COUNT(*) AS item_count`, and `AVG(price) AS avg_price`.",
    "requirements": [
      "Group `products` by `category`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `GROUP BY category` with `COUNT(*)` and `AVG(price)`.",
    "testCases": [
      {
        "id": "tc-sql-mid-05-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 4 && r.every(x => 'item_count' in x && 'avg_price' in x), message: JSON.stringify(r) }; })"
      }
    ]
  },
  {
    "id": "sql-mid-06",
    "number": 84,
    "title": "SQL: Departments With More Than 2 Employees",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find `department_id`s that have more than 2 employees using `HAVING`.",
    "requirements": [
      "Group by `department_id` and filter with `HAVING COUNT(*) > 2`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `GROUP BY department_id HAVING COUNT(*) > 2`.",
    "testCases": [
      {
        "id": "tc-sql-mid-06-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 1 && r[0].department_id === 1, message: JSON.stringify(r) }; })"
      }
    ]
  },
  {
    "id": "sql-mid-07",
    "number": 85,
    "title": "SQL: Categories With Average Price > 200",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find product categories whose average price exceeds `200`.",
    "requirements": [
      "Group `products` by `category` and use `HAVING AVG(price) > 200`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `GROUP BY category HAVING AVG(price) > 200`.",
    "testCases": [
      {
        "id": "tc-sql-mid-07-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 3, message: JSON.stringify(r) }; })"
      }
    ]
  },
  {
    "id": "sql-mid-08",
    "number": 86,
    "title": "SQL: Join Employees with Departments",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "List each employee's `name`, `salary`, and their `department` name using `INNER JOIN`.",
    "requirements": [
      "Join `employees` with `departments` on `employees.department_id = departments.id`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `INNER JOIN departments d ON e.department_id = d.id`.",
    "testCases": [
      {
        "id": "tc-sql-mid-08-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 9 && r.every(x => x.department || x.department_name), message: 'Joined ' + r.length + ' rows' }; })"
      }
    ]
  },
  {
    "id": "sql-mid-09",
    "number": 87,
    "title": "SQL: All Employees Including Unassigned (LEFT JOIN)",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "List all 10 employees along with their department `location` (even if `department_id` is NULL) using `LEFT JOIN`.",
    "requirements": [
      "Use `LEFT JOIN departments d ON e.department_id = d.id`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `LEFT JOIN` so Julia Roberts is included.",
    "testCases": [
      {
        "id": "tc-sql-mid-09-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 10, message: 'Total rows: ' + r.length }; })"
      }
    ]
  },
  {
    "id": "sql-mid-10",
    "number": 88,
    "title": "SQL: Join Orders with Customer Names",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Retrieve order `id`, `total_amount`, `status`, and `customer_name` by joining `orders` and `customers`.",
    "requirements": [
      "Join `orders` with `customers` on `orders.customer_id = customers.id`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `INNER JOIN customers c ON o.customer_id = c.id`.",
    "testCases": [
      {
        "id": "tc-sql-mid-10-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 8 && r.every(x => x.customer_name), message: 'Joined ' + r.length + ' orders' }; })"
      }
    ]
  },
  {
    "id": "sql-mid-11",
    "number": 89,
    "title": "SQL: Employees in San Francisco",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find all employees working in `'San Francisco'` by joining `employees` and `departments`.",
    "requirements": [
      "Join `employees` and `departments` and filter `location = 'San Francisco'`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Combine `INNER JOIN departments` with `WHERE d.location = 'San Francisco'`.",
    "testCases": [
      {
        "id": "tc-sql-mid-11-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 3, message: 'SF employees: ' + r.length }; })"
      }
    ]
  },
  {
    "id": "sql-mid-12",
    "number": 90,
    "title": "SQL: Completed Orders from USA Customers",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "List completed orders placed by customers in `'USA'`.",
    "requirements": [
      "Join `orders` with `customers`, filter `country = 'USA' AND status = 'COMPLETED'`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `INNER JOIN customers` and `WHERE` with `AND`.",
    "testCases": [
      {
        "id": "tc-sql-mid-12-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 4, message: 'USA completed orders: ' + r.length }; })"
      }
    ]
  },
  {
    "id": "sql-mid-13",
    "number": 91,
    "title": "SQL: Total Salary Budget per Department Name",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Join `employees` and `departments` and calculate `SUM(salary) AS total_budget` grouped by `department`.",
    "requirements": [
      "Join `employees` + `departments`, group by `department`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Group by `d.name` (or `department`) after `INNER JOIN`.",
    "testCases": [
      {
        "id": "tc-sql-mid-13-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 4 && r.every(x => x.total_budget > 0), message: JSON.stringify(r) }; })"
      }
    ]
  },
  {
    "id": "sql-mid-14",
    "number": 92,
    "title": "SQL: Employees Earning Above Company Average",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find employees whose `salary` is greater than the average salary of all employees using a subquery.",
    "requirements": [
      "Use `WHERE salary > (SELECT AVG(salary) FROM employees)`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Write a scalar subquery `(SELECT AVG(salary) FROM employees)` inside `WHERE`.",
    "testCases": [
      {
        "id": "tc-sql-mid-14-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 5 && r.every(x => x.salary > 101200), message: 'Above-avg employees: ' + r.length }; })"
      }
    ]
  },
  {
    "id": "sql-mid-15",
    "number": 93,
    "title": "SQL: Products Priced Above Average",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find all products whose `price` is greater than the average product price.",
    "requirements": [
      "Use `WHERE price > (SELECT AVG(price) FROM products)`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use a scalar subquery for `AVG(price)`.",
    "testCases": [
      {
        "id": "tc-sql-mid-15-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 3, message: 'Above-avg products: ' + r.length }; })"
      }
    ]
  },
  {
    "id": "sql-mid-16",
    "number": 94,
    "title": "SQL: Highest Paid Employee in Engineering",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find the single highest-paid employee in `department_id = 1`.",
    "requirements": [
      "Filter `department_id = 1`, sort `salary DESC`, `LIMIT 1`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Combine `WHERE`, `ORDER BY salary DESC`, and `LIMIT 1`.",
    "testCases": [
      {
        "id": "tc-sql-mid-16-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 1 && r[0].name === 'Alice Chen', message: JSON.stringify(r[0]) }; })"
      }
    ]
  },
  {
    "id": "sql-mid-17",
    "number": 95,
    "title": "SQL: Top Spending Customer ID",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find the `customer_id` with the highest total `total_amount` on completed orders.",
    "requirements": [
      "Filter `COMPLETED`, group by `customer_id`, order by `total_spent DESC`, `LIMIT 1`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `GROUP BY customer_id`, `ORDER BY total_spent DESC`, `LIMIT 1`.",
    "testCases": [
      {
        "id": "tc-sql-mid-17-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 1 && r[0].customer_id === 1, message: JSON.stringify(r[0]) }; })"
      }
    ]
  },
  {
    "id": "sql-mid-18",
    "number": 96,
    "title": "SQL: Orders Above Average Order Value",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find all orders where `total_amount > (SELECT AVG(total_amount) FROM orders)`.",
    "requirements": [
      "Use a scalar subquery on `orders`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Compare `total_amount > (SELECT AVG(total_amount) FROM orders)`.",
    "testCases": [
      {
        "id": "tc-sql-mid-18-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 3, message: 'Orders above avg: ' + r.length }; })"
      }
    ]
  },
  {
    "id": "sql-mid-19",
    "number": 97,
    "title": "SQL: Max Salary per Department",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find the maximum salary (`max_salary`) for each `department_id` (excluding NULL `department_id`).",
    "requirements": [
      "Filter `department_id IS NOT NULL` and group by `department_id`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `WHERE department_id IS NOT NULL GROUP BY department_id`.",
    "testCases": [
      {
        "id": "tc-sql-mid-19-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 4 && r.every(x => x.department_id !== null), message: JSON.stringify(r) }; })"
      }
    ]
  },
  {
    "id": "sql-mid-20",
    "number": 98,
    "title": "SQL: Total Stock Value per Category",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Count total `stock` (`SUM(stock) AS total_stock`) for each product `category`, sorted by `total_stock DESC`.",
    "requirements": [
      "Group by `category` and order by `total_stock DESC`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `GROUP BY category ORDER BY total_stock DESC`.",
    "testCases": [
      {
        "id": "tc-sql-mid-20-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 4 && r[0].total_stock === 210, message: JSON.stringify(r[0]) }; })"
      }
    ]
  },
  {
    "id": "sql-mid-21",
    "number": 99,
    "title": "SQL: Customers With Multiple Completed Orders",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find `customer_id`s that have at least 2 `'COMPLETED'` orders.",
    "requirements": [
      "Filter `COMPLETED`, group by `customer_id`, use `HAVING COUNT(*) >= 2`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Combine `WHERE`, `GROUP BY`, and `HAVING COUNT(*) >= 2`.",
    "testCases": [
      {
        "id": "tc-sql-mid-21-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 2, message: JSON.stringify(r) }; })"
      }
    ]
  },
  {
    "id": "sql-mid-22",
    "number": 100,
    "title": "SQL: Revenue by Customer Country",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Join `orders` with `customers` and sum `total_amount` as `country_revenue` grouped by `country`.",
    "requirements": [
      "Join `orders` and `customers`, group by `country`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `INNER JOIN customers` and `GROUP BY country`.",
    "testCases": [
      {
        "id": "tc-sql-mid-22-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 3, message: JSON.stringify(r) }; })"
      }
    ]
  },
  {
    "id": "sql-mid-23",
    "number": 101,
    "title": "SQL: Employee & Manager Name (Self Join)",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "List employees who have a manager along with their `manager_name` by joining `employees` to `employees`.",
    "requirements": [
      "Join `employees e` with `employees m ON e.manager_id = m.id`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `INNER JOIN employees m ON e.manager_id = m.id`.",
    "testCases": [
      {
        "id": "tc-sql-mid-23-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 5 && r.every(x => x.manager_name), message: 'Self-joined ' + r.length + ' rows' }; })"
      }
    ]
  },
  {
    "id": "sql-mid-24",
    "number": 102,
    "title": "SQL: Department With Lowest Average Salary",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find the `department_id` (not null) with the lowest `AVG(salary) AS avg_sal`.",
    "requirements": [
      "Filter `department_id IS NOT NULL`, group by `department_id`, order `avg_sal ASC LIMIT 1`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Order by the aggregate alias ascending and take `LIMIT 1`.",
    "testCases": [
      {
        "id": "tc-sql-mid-24-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 1 && r[0].department_id === 3, message: JSON.stringify(r[0]) }; })"
      }
    ]
  },
  {
    "id": "sql-mid-25",
    "number": 103,
    "title": "SQL: Average Order Amount by Status",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Calculate `AVG(total_amount) AS avg_amount` for each order `status`.",
    "requirements": [
      "Group `orders` by `status`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `GROUP BY status` with `AVG(total_amount)`.",
    "testCases": [
      {
        "id": "tc-sql-mid-25-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 3, message: JSON.stringify(r) }; })"
      }
    ]
  },
  {
    "id": "sql-mid-26",
    "number": 104,
    "title": "SQL: Employees Earning Below Department-1 Max",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find employees whose salary is less than `(SELECT MAX(salary) FROM employees WHERE department_id = 1)`.",
    "requirements": [
      "Use a scalar subquery in `WHERE`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Compare `salary < (SELECT MAX(salary) FROM employees WHERE department_id = 1)`.",
    "testCases": [
      {
        "id": "tc-sql-mid-26-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 9, message: 'Matched ' + r.length + ' employees' }; })"
      }
    ]
  },
  {
    "id": "sql-mid-27",
    "number": 105,
    "title": "SQL: London or New York Employees",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Join `employees` and `departments` to list employees whose office `location` is `'London'` or `'New York'`.",
    "requirements": [
      "Join with `departments` and use `WHERE d.location IN ('London', 'New York')`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `INNER JOIN departments` and `IN ('London', 'New York')`.",
    "testCases": [
      {
        "id": "tc-sql-mid-27-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 4, message: 'London/NY employees: ' + r.length }; })"
      }
    ]
  },
  {
    "id": "sql-mid-28",
    "number": 106,
    "title": "SQL: Count Orders per Customer Name",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Join `orders` and `customers` to count total orders (`order_count`) per `customer_name`.",
    "requirements": [
      "Join `orders` + `customers`, group by `customer_name`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `INNER JOIN customers` and `GROUP BY customer_name`.",
    "testCases": [
      {
        "id": "tc-sql-mid-28-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 4, message: JSON.stringify(r) }; })"
      }
    ]
  },
  {
    "id": "sql-mid-29",
    "number": 107,
    "title": "SQL: High-Stock Categories (Total Stock > 100)",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Find product categories whose total `stock` exceeds `100`.",
    "requirements": [
      "Group `products` by `category` and use `HAVING SUM(stock) > 100`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Use `GROUP BY category HAVING SUM(stock) > 100`.",
    "testCases": [
      {
        "id": "tc-sql-mid-29-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 2, message: JSON.stringify(r) }; })"
      }
    ]
  },
  {
    "id": "sql-mid-30",
    "number": 108,
    "title": "SQL: Top 2 Highest Revenue Customers",
    "level": "mid",
    "section": "sql",
    "category": "SQL",
    "type": "sql",
    "prompt": "Join `orders` and `customers`, sum `total_amount` as `revenue` for `'COMPLETED'` orders, and return the top 2 `customer_name`s.",
    "requirements": [
      "Filter `COMPLETED`, join `customers`, group by `customer_name`, order `revenue DESC LIMIT 2`."
    ],
    "starterCode": {
      "sql": "-- Write your SQL query below:\n"
    },
    "solutionHint": "Major thing to do: Combine `WHERE`, `INNER JOIN`, `GROUP BY`, `ORDER BY DESC`, and `LIMIT 2`.",
    "testCases": [
      {
        "id": "tc-sql-mid-30-1",
        "description": "Query returns expected result",
        "test": "(function(r){ return { passed: r.length === 2 && r[0].customer_name === 'Acme Corp', message: JSON.stringify(r) }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-01",
    "number": 109,
    "title": "MongoDB: Find All Users",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Retrieve all documents from the `users` collection.",
    "requirements": [
      "Call `db.users.find({})`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `db.users.find({})`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-01-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: Array.isArray(d) && d.length === 5, message: 'Returned ' + d.length + ' users' }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-02",
    "number": 110,
    "title": "MongoDB: Find Active Users",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find all users whose `status` is `'ACTIVE'`.",
    "requirements": [
      "Pass `{ status: 'ACTIVE' }` to `db.users.find()`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Filter with `{ status: 'ACTIVE' }`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-02-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 4 && d.every(x => x.status === 'ACTIVE'), message: 'Active users: ' + d.length }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-03",
    "number": 111,
    "title": "MongoDB: Find Admin Users",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find all users with `role: 'admin'`.",
    "requirements": [
      "Filter `db.users.find({ role: 'admin' })`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Match `{ role: 'admin' }`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-03-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 2 && d.every(x => x.role === 'admin'), message: 'Admins: ' + d.length }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-04",
    "number": 112,
    "title": "MongoDB: Users Aged 25 or Older",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find users where `age >= 25` using `$gte`.",
    "requirements": [
      "Use `{ age: { $gte: 25 } }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `$gte` operator on `age`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-04-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 3 && d.every(x => x.age >= 25), message: 'Matched ' + d.length + ' users' }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-05",
    "number": 113,
    "title": "MongoDB: Users Younger Than 30",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find users where `age < 30` using `$lt`.",
    "requirements": [
      "Use `{ age: { $lt: 30 } }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `$lt` operator on `age`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-05-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 3 && d.every(x => x.age < 30), message: 'Matched ' + d.length + ' users' }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-06",
    "number": 114,
    "title": "MongoDB: Project Only Username and Email",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find all users, returning only `username` and `email` (exclude `_id`).",
    "requirements": [
      "Pass `{ username: 1, email: 1, _id: 0 }` as projection."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use the second argument of `find(filter, projection)`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-06-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 5 && d.every(x => x.username && x.email && !('_id' in x)), message: JSON.stringify(d[0]) }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-07",
    "number": 115,
    "title": "MongoDB: Sort Users by Age Ascending",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Retrieve all users sorted from youngest to oldest.",
    "requirements": [
      "Chain `.sort({ age: 1 })`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `.sort({ age: 1 })`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-07-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 5 && d[0].age === 22 && d[4].age === 38, message: 'Youngest age: ' + (d[0] && d[0].age) }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-08",
    "number": 116,
    "title": "MongoDB: Top 2 Oldest Users",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find the 2 oldest users in the `users` collection.",
    "requirements": [
      "Chain `.sort({ age: -1 }).limit(2)`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Combine `.sort({ age: -1 })` with `.limit(2)`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-08-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 2 && d[0].age === 38, message: 'Oldest: ' + (d[0] && d[0].username) }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-09",
    "number": 117,
    "title": "MongoDB: Skip First 2 Users",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Sort users by `age` ascending, skip the first 2, and return the rest.",
    "requirements": [
      "Chain `.sort({ age: 1 }).skip(2)`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `.skip(2)` after `.sort({ age: 1 })`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-09-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 3 && d[0].age === 29, message: 'First after skip: ' + (d[0] && d[0].age) }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-10",
    "number": 118,
    "title": "MongoDB: Users in Seattle or Austin",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find users whose `address.city` is `'Seattle'` or `'Austin'` using `$in`.",
    "requirements": [
      "Query nested field `'address.city'` with `$in`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `{ 'address.city': { $in: ['Seattle', 'Austin'] } }`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-10-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 2, message: 'Matched ' + d.length + ' users' }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-11",
    "number": 119,
    "title": "MongoDB: Users With 'node' Tag",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find users whose `tags` array contains `'node'`.",
    "requirements": [
      "Match `{ tags: 'node' }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: MongoDB matches array elements directly with `{ tags: 'node' }`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-11-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 1 && d[0].username === 'alice_dev', message: JSON.stringify(d[0]) }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-12",
    "number": 120,
    "title": "MongoDB: Completed Orders",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find all documents in `orders` with `status: 'COMPLETED'`.",
    "requirements": [
      "Query `db.orders.find({ status: 'COMPLETED' })`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Filter `orders` by `{ status: 'COMPLETED' }`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-12-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 4, message: 'Completed orders: ' + d.length }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-13",
    "number": 121,
    "title": "MongoDB: Orders Over 250",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find orders where `totalAmount > 250`.",
    "requirements": [
      "Use `{ totalAmount: { $gt: 250 } }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `$gt` on `totalAmount`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-13-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 3 && d.every(x => x.totalAmount > 250), message: 'Matched ' + d.length + ' orders' }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-14",
    "number": 122,
    "title": "MongoDB: Orders for Customer u101",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find all orders placed by `customerId: 'u101'`.",
    "requirements": [
      "Filter `db.orders.find({ customerId: 'u101' })`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Match `{ customerId: 'u101' }`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-14-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 2, message: 'u101 orders: ' + d.length }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-15",
    "number": 123,
    "title": "MongoDB: In-Stock Products",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find all products where `inStock` is `true`.",
    "requirements": [
      "Query `db.products.find({ inStock: true })`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Filter by `{ inStock: true }`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-15-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 3, message: 'In stock: ' + d.length }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-16",
    "number": 124,
    "title": "MongoDB: Hardware Products",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find all products in `category: 'Hardware'`.",
    "requirements": [
      "Query `db.products.find({ category: 'Hardware' })`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Match `{ category: 'Hardware' }`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-16-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 2, message: 'Hardware count: ' + d.length }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-17",
    "number": 125,
    "title": "MongoDB: Products Priced 100 to 400",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find products with `price >= 100` and `price <= 400`.",
    "requirements": [
      "Combine `$gte` and `$lte` on `price`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `{ price: { $gte: 100, $lte: 400 } }`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-17-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 2, message: 'Matched ' + d.length + ' products' }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-18",
    "number": 126,
    "title": "MongoDB: Inactive Users Only",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find users whose `status` is not `'ACTIVE'` using `$ne`.",
    "requirements": [
      "Use `{ status: { $ne: 'ACTIVE' } }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `$ne` operator on `status`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-18-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 1 && d[0].status === 'INACTIVE', message: JSON.stringify(d[0]) }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-19",
    "number": 127,
    "title": "MongoDB: Project Product Name & Price",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "List all products returning only `name` and `price` (without `_id`).",
    "requirements": [
      "Use projection `{ name: 1, price: 1, _id: 0 }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Pass projection as 2nd argument to `find()`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-19-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 4 && d.every(x => x.name && x.price && !('_id' in x)), message: JSON.stringify(d[0]) }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-20",
    "number": 128,
    "title": "MongoDB: Sort Orders by Total Descending",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "List all orders sorted by `totalAmount` from highest to lowest.",
    "requirements": [
      "Chain `.sort({ totalAmount: -1 })`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `.sort({ totalAmount: -1 })`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-20-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 6 && d[0].totalAmount === 950, message: 'Highest: ' + (d[0] && d[0].totalAmount) }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-21",
    "number": 129,
    "title": "MongoDB: Most Expensive Product",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find the single most expensive product.",
    "requirements": [
      "Sort by `price: -1` and `.limit(1)`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `.sort({ price: -1 }).limit(1)`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-21-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 1 && d[0].price === 450, message: JSON.stringify(d[0]) }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-22",
    "number": 130,
    "title": "MongoDB: Users Living in San Francisco",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find users where `address.city` equals `'San Francisco'`.",
    "requirements": [
      "Use dot notation `'address.city': 'San Francisco'`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Quote the nested key `'address.city'`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-22-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 1 && d[0].username === 'alice_dev', message: JSON.stringify(d[0]) }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-23",
    "number": 131,
    "title": "MongoDB: Orders Not Completed ($ne)",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find orders where `status` is not `'COMPLETED'`.",
    "requirements": [
      "Use `{ status: { $ne: 'COMPLETED' } }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `$ne` on `status`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-23-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 2, message: 'Non-completed: ' + d.length }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-24",
    "number": 132,
    "title": "MongoDB: Products Excluding Hardware ($nin)",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find products whose `category` is not in `['Hardware']` using `$nin`.",
    "requirements": [
      "Use `{ category: { $nin: ['Hardware'] } }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `$nin` operator.",
    "testCases": [
      {
        "id": "tc-mongo-ju-24-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 2, message: 'Matched ' + d.length + ' products' }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-25",
    "number": 133,
    "title": "MongoDB: Users With Age Between 20 and 30",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find users with `age >= 20` and `age <= 30`.",
    "requirements": [
      "Use `{ age: { $gte: 20, $lte: 30 } }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Combine `$gte` and `$lte` on `age`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-25-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 3, message: 'Matched ' + d.length + ' users' }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-26",
    "number": 134,
    "title": "MongoDB: Products With 5-Star Rating",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find products whose `ratings` array contains `5`.",
    "requirements": [
      "Filter with `{ ratings: 5 }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Match `{ ratings: 5 }`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-26-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 4, message: 'Matched ' + d.length + ' products' }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-27",
    "number": 135,
    "title": "MongoDB: Active Non-Admin Users",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find users who are both `status: 'ACTIVE'` and `role: 'user'`.",
    "requirements": [
      "Pass `{ status: 'ACTIVE', role: 'user' }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Multiple keys in `find({})` act as logical AND.",
    "testCases": [
      {
        "id": "tc-mongo-ju-27-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 3, message: 'Active regular users: ' + d.length }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-28",
    "number": 136,
    "title": "MongoDB: Users With Cloud or Security Tags",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find users whose `tags` contain `'cloud'` or `'security'` using `$in`.",
    "requirements": [
      "Use `{ tags: { $in: ['cloud', 'security'] } }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `$in` on `tags`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-28-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 1 && d[0].username === 'charlie_arch', message: JSON.stringify(d[0]) }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-29",
    "number": 137,
    "title": "MongoDB: Cheapest 2 In-Stock Products",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find the 2 cheapest products that are `inStock: true`.",
    "requirements": [
      "Filter `{ inStock: true }`, `.sort({ price: 1 }).limit(2)`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Combine filter, sort, and limit.",
    "testCases": [
      {
        "id": "tc-mongo-ju-29-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 2 && d[0].price === 60, message: JSON.stringify(d) }; })"
      }
    ]
  },
  {
    "id": "mongo-ju-30",
    "number": 138,
    "title": "MongoDB: Active Users Sorted by Username",
    "level": "junior",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find all `ACTIVE` users sorted alphabetically by `username`, projecting only `username` and `role` (`_id: 0`).",
    "requirements": [
      "Filter `status: 'ACTIVE'`, project `{ username: 1, role: 1, _id: 0 }`, `.sort({ username: 1 })`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Combine filter, projection, and `.sort({ username: 1 })`.",
    "testCases": [
      {
        "id": "tc-mongo-ju-30-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 4 && d[0].username === 'alice_dev' && !('_id' in d[0]), message: JSON.stringify(d[0]) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-01",
    "number": 139,
    "title": "MongoDB: Users Matching Regex on Email",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find users whose `username` starts with `'a'` or `'b'` using `$regex`.",
    "requirements": [
      "Use `{ username: { $regex: '^[ab]', $options: 'i' } }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `$regex` on `username`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-01-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 2, message: 'Matched ' + d.length + ' users' }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-02",
    "number": 140,
    "title": "MongoDB: Users With $or Condition",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find users who are either `role: 'admin'` OR `age < 25` using `$or`.",
    "requirements": [
      "Use `{ $or: [{ role: 'admin' }, { age: { $lt: 25 } }] }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Pass an array of conditions to `$or`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-02-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 4, message: 'Matched ' + d.length + ' users' }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-03",
    "number": 141,
    "title": "MongoDB: Check Field Existence ($exists)",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find all products where `ratings` field exists (`$exists: true`) and `inStock: true`.",
    "requirements": [
      "Use `{ ratings: { $exists: true }, inStock: true }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `$exists: true`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-03-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 3, message: 'Matched ' + d.length + ' products' }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-04",
    "number": 142,
    "title": "MongoDB: Aggregate: Count Users by Role",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Use `db.users.aggregate()` with `$group` to count users per `role` as `count`.",
    "requirements": [
      "Group by `_id: '$role'` and `count: { $sum: 1 }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `[{ $group: { _id: '$role', count: { $sum: 1 } } }]`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-04-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ const adm = d.find(x => x._id === 'admin'); return { passed: d.length === 2 && adm && adm.count === 2, message: JSON.stringify(d) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-05",
    "number": 143,
    "title": "MongoDB: Aggregate: Average User Age by Status",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Group `users` by `status` and compute `avgAge` using `$avg: '$age'`.",
    "requirements": [
      "Use `$group` with `_id: '$status'` and `avgAge: { $avg: '$age' }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `$avg` inside `$group`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-05-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 2 && d.every(x => typeof x.avgAge === 'number'), message: JSON.stringify(d) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-06",
    "number": 144,
    "title": "MongoDB: Aggregate: Total Revenue from Completed Orders",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Use `$match` for `status: 'COMPLETED'`, then `$group` with `_id: null` to sum `totalAmount` as `totalRevenue`.",
    "requirements": [
      "Stage 1: `$match`, Stage 2: `$group` with `_id: null, totalRevenue: { $sum: '$totalAmount' }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Chain `$match` and `$group`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-06-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 1 && d[0].totalRevenue === 1770, message: JSON.stringify(d[0]) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-07",
    "number": 145,
    "title": "MongoDB: Aggregate: Total Spent per Customer",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Match `COMPLETED` orders and group by `customerId` to calculate `totalSpent` (`$sum: '$totalAmount'`).",
    "requirements": [
      "`$match` completed orders, then `$group` by `'$customerId'`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Group by `'$customerId'` after `$match`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-07-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ const u1 = d.find(x => x._id === 'u101'); return { passed: d.length === 2 && u1 && u1.totalSpent === 1370, message: JSON.stringify(d) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-08",
    "number": 146,
    "title": "MongoDB: Aggregate: Order Count by Status",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Group all `orders` by `status` and compute `count: { $sum: 1 }`.",
    "requirements": [
      "Use `$group` on `'$status'`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `db.orders.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }])`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-08-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 3, message: JSON.stringify(d) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-09",
    "number": 147,
    "title": "MongoDB: Aggregate: Top Spending Customer",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Match `COMPLETED` orders, group by `customerId` (`totalSpent`), sort descending, and limit to `1`.",
    "requirements": [
      "Use `$match`, `$group`, `$sort: { totalSpent: -1 }`, `$limit: 1`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Combine 4 pipeline stages: `$match`, `$group`, `$sort`, `$limit`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-09-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 1 && d[0]._id === 'u101', message: JSON.stringify(d[0]) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-10",
    "number": 148,
    "title": "MongoDB: Aggregate: Product Count & Avg Price by Category",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Group `products` by `category` to compute `count: { $sum: 1 }` and `avgPrice: { $avg: '$price' }`.",
    "requirements": [
      "Use `$group` on `'$category'`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Include both `$sum: 1` and `$avg: '$price'` in `$group`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-10-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 3 && d.every(x => 'count' in x && 'avgPrice' in x), message: JSON.stringify(d) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-11",
    "number": 149,
    "title": "MongoDB: Aggregate: Min & Max Age of Active Users",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Match `status: 'ACTIVE'` users, then group with `_id: null` to find `minAge` (`$min`) and `maxAge` (`$max`).",
    "requirements": [
      "Use `$match` then `$group` with `$min` and `$max`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `{ $min: '$age' }` and `{ $max: '$age' }`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-11-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 1 && d[0].minAge === 22 && d[0].maxAge === 31, message: JSON.stringify(d[0]) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-12",
    "number": 150,
    "title": "MongoDB: Aggregate: Unwind User Tags",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Use `$unwind: '$tags'` on `users` and group by `'$tags'` to count how many users have each tag (`count`).",
    "requirements": [
      "Stage 1: `$unwind: '$tags'`, Stage 2: `$group` by `'$tags'`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Unwind `tags` first, then `$group`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-12-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length >= 8 && d.every(x => x.count >= 1), message: 'Unique tags: ' + d.length }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-13",
    "number": 151,
    "title": "MongoDB: Aggregate: Unwind Order Items",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Use `$unwind: '$items'` on `orders` to flatten every line item into its own document.",
    "requirements": [
      "Pass `[{ $unwind: '$items' }]` to `db.orders.aggregate()`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `$unwind: '$items'`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-13-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 9, message: 'Flattened items: ' + d.length }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-14",
    "number": 152,
    "title": "MongoDB: Aggregate: Project Selected Fields on Active Users",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Use `$match` for `status: 'ACTIVE'` and `$project` to output only `username` and `role` (`_id: 0`).",
    "requirements": [
      "Use `$match` followed by `$project`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `{ $project: { username: 1, role: 1, _id: 0 } }`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-14-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 4 && d.every(x => x.username && !('_id' in x)), message: JSON.stringify(d[0]) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-15",
    "number": 153,
    "title": "MongoDB: Aggregate: Highest Priced Category",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Group `products` by `category` with `maxPrice: { $max: '$price' }`, sort by `maxPrice: -1`, and limit to `1`.",
    "requirements": [
      "Use `$group`, `$sort`, and `$limit`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Sort descending on `maxPrice` and take `$limit: 1`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-15-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 1 && d[0]._id === 'Displays', message: JSON.stringify(d[0]) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-16",
    "number": 154,
    "title": "MongoDB: Aggregate: Count Active Users per Role",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Match `status: 'ACTIVE'` users and group by `role` with `count: { $sum: 1 }`.",
    "requirements": [
      "Filter with `$match` before `$group`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Put `$match` as the first stage.",
    "testCases": [
      {
        "id": "tc-mongo-mid-16-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ const u = d.find(x => x._id === 'user'); return { passed: d.length === 2 && u && u.count === 3, message: JSON.stringify(d) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-17",
    "number": 155,
    "title": "MongoDB: Aggregate: Average Order Amount by Status",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Group `orders` by `status` and compute `avgAmount: { $avg: '$totalAmount' }`.",
    "requirements": [
      "Use `$group` on `'$status'` with `$avg`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `{ $avg: '$totalAmount' }`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-17-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 3 && d.every(x => typeof x.avgAmount === 'number'), message: JSON.stringify(d) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-18",
    "number": 156,
    "title": "MongoDB: Aggregate: Total In-Stock Product Value",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Match `inStock: true` products and group with `_id: null` to sum `price` as `totalPrice`.",
    "requirements": [
      "Use `$match` then `$group` with `$sum: '$price'`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Match `{ inStock: true }` first.",
    "testCases": [
      {
        "id": "tc-mongo-mid-18-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 1 && d[0].totalPrice === 530, message: JSON.stringify(d[0]) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-19",
    "number": 157,
    "title": "MongoDB: Aggregate: Top 2 Most Frequent Tags",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Unwind `$tags` on `users`, group by `$tags` (`count`), sort by `count: -1`, and `$limit: 2`.",
    "requirements": [
      "Use `$unwind`, `$group`, `$sort`, `$limit`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Chain 4 stages on `db.users.aggregate`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-19-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 2, message: JSON.stringify(d) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-20",
    "number": 158,
    "title": "MongoDB: Aggregate: Orders >= 200 Grouped by Customer",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Match orders with `totalAmount >= 200` and group by `customerId` counting `bigOrders: { $sum: 1 }`.",
    "requirements": [
      "Use `$match: { totalAmount: { $gte: 200 } }` then `$group`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Filter with `$gte: 200` in `$match`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-20-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 3, message: JSON.stringify(d) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-21",
    "number": 159,
    "title": "MongoDB: Find Products with Regex on Name",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Find products whose `name` contains `'Wireless'` or `'Keyboard'` using `$regex`.",
    "requirements": [
      "Use `{ name: { $regex: 'Wireless|Keyboard', $options: 'i' } }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `$regex` on `name`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-21-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 2, message: 'Matched ' + d.length + ' products' }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-22",
    "number": 160,
    "title": "MongoDB: Aggregate: Count Orders per Customer (All Statuses)",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Group all `orders` by `customerId` with `totalOrders: { $sum: 1 }`, sorted by `totalOrders: -1`.",
    "requirements": [
      "Use `$group` and `$sort`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Group by `'$customerId'` and sort descending.",
    "testCases": [
      {
        "id": "tc-mongo-mid-22-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 4 && d[0].totalOrders === 2, message: JSON.stringify(d) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-23",
    "number": 161,
    "title": "MongoDB: Aggregate: Min & Max Order Total",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Group all `orders` with `_id: null` to find `minOrder: { $min: '$totalAmount' }` and `maxOrder: { $max: '$totalAmount' }`.",
    "requirements": [
      "Use `$group` with `_id: null`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use `$min` and `$max` on `'$totalAmount'`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-23-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 1 && d[0].minOrder === 85 && d[0].maxOrder === 950, message: JSON.stringify(d[0]) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-24",
    "number": 162,
    "title": "MongoDB: Aggregate: Sort Users by Age Desc & Project",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Use `aggregate` to match `role: 'user'`, sort by `age: -1`, and `$project` `username` and `age` (`_id: 0`).",
    "requirements": [
      "Combine `$match`, `$sort`, and `$project`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use 3 pipeline stages.",
    "testCases": [
      {
        "id": "tc-mongo-mid-24-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 3 && d[0].age === 31 && !('_id' in d[0]), message: JSON.stringify(d[0]) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-25",
    "number": 163,
    "title": "MongoDB: Aggregate: Total Cancelled Order Value",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Match `status: 'CANCELLED'` orders and sum `totalAmount` as `cancelledTotal`.",
    "requirements": [
      "Use `$match` then `$group` with `_id: null`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Filter `CANCELLED` in `$match`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-25-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 1 && d[0].cancelledTotal === 350, message: JSON.stringify(d[0]) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-26",
    "number": 164,
    "title": "MongoDB: Aggregate: Products Priced >= 100 by Category",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Match products with `price >= 100` and group by `category` counting `count: { $sum: 1 }`.",
    "requirements": [
      "Use `$match` then `$group`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Match `{ price: { $gte: 100 } }` first.",
    "testCases": [
      {
        "id": "tc-mongo-mid-26-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 3, message: JSON.stringify(d) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-27",
    "number": 165,
    "title": "MongoDB: Aggregate: Average Rating per Product (Unwind)",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Unwind `$ratings` on `products` and group by `'$name'` to compute `avgRating: { $avg: '$ratings' }`.",
    "requirements": [
      "Use `$unwind: '$ratings'` then `$group` by `'$name'`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Unwind `ratings`, then `$group` with `$avg: '$ratings'`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-27-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 4 && d.every(x => x.avgRating >= 4), message: JSON.stringify(d) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-28",
    "number": 166,
    "title": "MongoDB: Aggregate: Users Grouped by City",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Group `users` by `'$address.city'` and count `residents: { $sum: 1 }`.",
    "requirements": [
      "Use `_id: '$address.city'` in `$group`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Use dot notation `'$address.city'` inside `$group`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-28-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 5, message: JSON.stringify(d) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-29",
    "number": 167,
    "title": "MongoDB: Aggregate: Top 2 Orders With Project",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Match `COMPLETED` orders, sort by `totalAmount: -1`, limit to `2`, and project `_id` and `totalAmount`.",
    "requirements": [
      "Use `$match`, `$sort`, `$limit`, `$project`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Chain 4 stages on `db.orders.aggregate`.",
    "testCases": [
      {
        "id": "tc-mongo-mid-29-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 2 && d[0].totalAmount === 950, message: JSON.stringify(d) }; })"
      }
    ]
  },
  {
    "id": "mongo-mid-30",
    "number": 168,
    "title": "MongoDB: Aggregate: Total Revenue by Status Sorted",
    "level": "mid",
    "section": "mongodb",
    "category": "MongoDB",
    "type": "mongodb",
    "prompt": "Group `orders` by `status` calculating `total: { $sum: '$totalAmount' }`, and sort by `total: -1`.",
    "requirements": [
      "Use `$group` then `$sort: { total: -1 }`."
    ],
    "starterCode": {
      "js": "// Write your MongoDB query below:\n"
    },
    "solutionHint": "Major thing to do: Group by `'$status'` and sort descending.",
    "testCases": [
      {
        "id": "tc-mongo-mid-30-1",
        "description": "Query returns expected documents",
        "test": "(function(d){ return { passed: d.length === 3 && d[0]._id === 'COMPLETED' && d[0].total === 1770, message: JSON.stringify(d) }; })"
      }
    ]
  }
];
