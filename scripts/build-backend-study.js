// scripts/build-backend-study.js
// Generates data/backend/node-study.js, data/backend/sql-study.js, and data/backend/mongo-study.js
// with complete topic definitions, in-depth theory guides, interview questions (what/why/how), and quizzes.

const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'data', 'backend');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

console.log('Generating backend study datasets...');

// -----------------------------------------------------------------------------
// 1. NODE.JS STUDY DATASET
// -----------------------------------------------------------------------------
const nodeTopics = [
  {
    id: "node-event-loop",
    name: "Event Loop, Libuv & Concurrency",
    description: "Understand the single-threaded event loop, call stack, Libuv thread pool, microtasks, timers, and check phases.",
    order: 1,
    contentAvailable: true,
    learningQuestionCount: 12,
    quizQuestionCount: 6
  },
  {
    id: "node-async-patterns",
    name: "Async Patterns, Promises & Async/Await",
    description: "Master error-first callbacks, Promise lifecycle, async/await mechanics, unhandled rejections, and async iteration.",
    order: 2,
    contentAvailable: true,
    learningQuestionCount: 12,
    quizQuestionCount: 6
  },
  {
    id: "node-streams-buffers",
    name: "Streams, Buffers & Backpressure",
    description: "Readable, Writable, Duplex, Transform streams, Buffer allocation, memory chunks, piping, and backpressure management.",
    order: 3,
    contentAvailable: true,
    learningQuestionCount: 12,
    quizQuestionCount: 6
  },
  {
    id: "node-http-servers",
    name: "HTTP, REST APIs & Networking",
    description: "Building HTTP/HTTPS servers, request/response lifecycles, headers, query parsing, CORS, and keep-alive connections.",
    order: 4,
    contentAvailable: true,
    learningQuestionCount: 12,
    quizQuestionCount: 6
  },
  {
    id: "node-filesystem-path",
    name: "File System & Path Management",
    description: "Asynchronous vs synchronous I/O, fs/promises, file descriptors, streams vs readFile, directory traversal, and path normalization.",
    order: 5,
    contentAvailable: true,
    learningQuestionCount: 12,
    quizQuestionCount: 6
  },
  {
    id: "node-modules-system",
    name: "CommonJS, ES Modules & Package Architecture",
    description: "require vs import, module caching, circular dependencies, package.json exports, package-lock, and semver resolutions.",
    order: 6,
    contentAvailable: true,
    learningQuestionCount: 12,
    quizQuestionCount: 6
  },
  {
    id: "node-events-emitter",
    name: "EventEmitter & Event-Driven Patterns",
    description: "The EventEmitter class, custom events, memory leak prevention (maxListeners), error event handling, and observer patterns.",
    order: 7,
    contentAvailable: true,
    learningQuestionCount: 12,
    quizQuestionCount: 6
  },
  {
    id: "node-performance-security",
    name: "Clustering, Worker Threads & Security Best Practices",
    description: "Scaling across CPU cores with cluster and worker_threads, memory leak profiling, V8 heap snapshots, rate limiting, and security headers.",
    order: 8,
    contentAvailable: true,
    learningQuestionCount: 12,
    quizQuestionCount: 6
  }
];

const nodeTheory = {
  "node-event-loop": {
    introduction: "Node.js uses a single-threaded, non-blocking, event-driven architecture powered by the V8 JavaScript engine and the Libuv C library. While JavaScript execution happens on a single main thread, asynchronous I/O operations (file system, network, DNS) are offloaded to operating system kernel mechanisms (epoll/kqueue) or the Libuv worker thread pool. Understanding the precise phase order of the event loop and microtask queues is essential for high-throughput backend services and interview mastery.",
    contents: [
      { id: "sec-1", title: "Event Loop Architecture & Phases", description: "Timers, pending callbacks, idle/prepare, poll, check, and close callbacks." },
      { id: "sec-2", title: "Microtasks: process.nextTick vs Promise.then", description: "How microtasks drain immediately between phases." },
      { id: "sec-3", title: "Libuv Thread Pool & CPU Offloading", description: "Default 4 threads (UV_THREADPOOL_SIZE) and when it is used." }
    ],
    sections: [
      {
        id: "sec-1",
        label: "Phase Mechanics",
        title: "The Six Phases of the Libuv Event Loop",
        summary: "Each iteration (tick) of the event loop cycles through specific FIFO queues of callbacks.",
        points: [
          "1. Timers: Executes callbacks scheduled by setTimeout() and setInterval() whose threshold has elapsed.",
          "2. Pending Callbacks: Executes I/O callbacks deferred to the next loop iteration (e.g. some TCP connection errors).",
          "3. Idle, Prepare: Internal Libuv house-keeping phases.",
          "4. Poll: Retrieves new I/O events; executes I/O related callbacks (almost all code except timers, close, and setImmediate). May block when empty.",
          "5. Check: Executes callbacks registered by setImmediate().",
          "6. Close Callbacks: Executes close handlers such as socket.on('close', ...)."
        ],
        nuances: [
          "setImmediate() always executes in the Check phase immediately following the Poll phase, while setTimeout(fn, 0) executes in the Timers phase.",
          "Inside an I/O callback, setImmediate() is guaranteed to execute before setTimeout(fn, 0) because the Poll phase is followed immediately by Check."
        ],
        code: `const fs = require('fs');\n\nfs.readFile(__filename, () => {\n  setTimeout(() => console.log('1. setTimeout inside I/O'), 0);\n  setImmediate(() => console.log('2. setImmediate inside I/O (guaranteed first!)'));\n});`,
        codeLabel: "Predicting Execution Order in I/O Context"
      },
      {
        id: "sec-2",
        label: "Microtask Queues",
        title: "process.nextTick() vs Promises (Microtasks)",
        summary: "Microtask queues are not part of Libuv; they are managed directly by V8 and drain immediately between each phase transition.",
        points: [
          "The nextTick queue holds callbacks from process.nextTick(). It has higher priority than Promise microtasks.",
          "The Promise microtask queue holds resolved/rejected Promise callbacks (.then, .catch, .finally, await resumption).",
          "Whenever the call stack empties, the nextTick queue is drained completely, followed by the Promise microtask queue, before the event loop advances to the next phase."
        ],
        when: "Use process.nextTick when you need an API to be strictly asynchronous while running before any further I/O.",
        tradeoff: "Starvation: an infinite loop of process.nextTick() will block the event loop and prevent I/O or timers from running.",
        code: `console.log('Start');\nprocess.nextTick(() => console.log('nextTick'));\nPromise.resolve().then(() => console.log('Promise.then'));\nsetTimeout(() => console.log('setTimeout'), 0);\nconsole.log('End');\n// Output: Start -> End -> nextTick -> Promise.then -> setTimeout`,
        codeLabel: "Microtask Queue Drain Order"
      },
      {
        id: "sec-3",
        label: "Worker Threads & OS",
        title: "Libuv Thread Pool & UV_THREADPOOL_SIZE",
        summary: "Not all asynchronous operations use worker threads. Network I/O uses OS kernel non-blocking sockets (epoll/kqueue).",
        points: [
          "File system operations (fs), DNS lookups (dns.lookup), crypto operations (pbkdf2, scrypt, randomBytes), and zlib compression use the Libuv thread pool.",
          "The default thread pool size is 4. For heavy I/O or crypto, it can be increased via UV_THREADPOOL_SIZE=16 before startup.",
          "Network sockets (http, net) do NOT use the thread pool; the OS kernel notifies Libuv when data is ready."
        ],
        nuances: [
          "dns.resolve() uses the network directly without thread pool, whereas dns.lookup() calls the synchronous getaddrinfo(3) in the thread pool."
        ],
        code: `// Increase thread pool size before running tasks:\nprocess.env.UV_THREADPOOL_SIZE = '8';\nconst crypto = require('crypto');\n\nfor (let i = 0; i < 8; i++) {\n  crypto.pbkdf2('pass', 'salt', 100000, 512, 'sha512', () => {\n    console.log(\`Hash \${i + 1} completed\`);\n  });\n}`,
        codeLabel: "Tuning UV_THREADPOOL_SIZE"
      }
    ],
    takeaways: [
      "JavaScript runs on a single main thread; asynchronous work is offloaded to OS kernel or Libuv thread pool.",
      "Event loop phases: Timers → Pending → Poll → Check (setImmediate) → Close.",
      "Microtasks (process.nextTick then Promise.then) drain completely after every call stack clearing, before moving to the next phase.",
      "Never block the main thread with heavy synchronous computations (JSON.parse of 500MB, regex catastrophic backtracking)."
    ]
  },
  "node-async-patterns": {
    introduction: "Asynchronous JavaScript evolved from error-first callbacks (leading to callback hell) to Promises, and finally to async/await syntax. In Node.js, understanding rejection handling, uncaught exceptions, and concurrent execution patterns (Promise.all, Promise.allSettled, Promise.race) is vital for writing resilient production microservices.",
    contents: [
      { id: "sec-1", title: "Error-First Callbacks & Promisification", description: "The standard (err, data) convention and util.promisify." },
      { id: "sec-2", title: "Promise Concurrency: all vs allSettled", description: "Fail-fast vs tolerant batch operations." },
      { id: "sec-3", title: "Async/Await Mechanics & Unhandled Rejections", description: "Synchronous try/catch around asynchronous flows." }
    ],
    sections: [
      {
        id: "sec-1",
        label: "Evolution",
        title: "From Error-First Callbacks to util.promisify",
        summary: "Node.js standard libraries initially followed the error-first callback signature: callback(err, result).",
        points: [
          "The first argument to the callback is reserved for an Error object (or null if successful).",
          "util.promisify() automatically converts standard error-first callback functions into Promise-returning functions.",
          "Modern Node.js provides fs/promises, dns/promises, stream/promises natively."
        ],
        code: `const fs = require('fs');\nconst util = require('util');\nconst readFilePromise = util.promisify(fs.readFile);\n\n// Or modern native import:\nconst { readFile } = require('fs/promises');`,
        codeLabel: "Promisifying Legacy Callbacks"
      },
      {
        id: "sec-2",
        label: "Concurrency",
        title: "Promise.all vs Promise.allSettled vs Promise.race",
        summary: "Coordinating multiple concurrent asynchronous operations cleanly.",
        points: [
          "Promise.all: Executes all in parallel; rejects immediately if ANY promise rejects (fail-fast).",
          "Promise.allSettled: Waits for all to finish; returns an array of status objects ({ status: 'fulfilled', value } or { status: 'rejected', reason }).",
          "Promise.race: Settles as soon as the first promise resolves or rejects.",
          "Promise.any: Resolves as soon as the first promise fulfills; only rejects if ALL reject (AggregateError)."
        ],
        when: "Use Promise.allSettled when processing independent jobs (e.g. sending 100 emails) where one failure must not abort the others.",
        tradeoff: "Promise.all fails fast and does not cancel in-flight promises that haven't settled yet.",
        code: `const results = await Promise.allSettled([\n  fetchUserData(1),\n  fetchUserData(2)\n]);\nconst successes = results.filter(r => r.status === 'fulfilled').map(r => r.value);`,
        codeLabel: "Resilient Concurrent Fetching"
      },
      {
        id: "sec-3",
        label: "Reliability",
        title: "Handling Unhandled Rejections & Async Errors",
        summary: "In modern Node.js (v15+), unhandled promise rejections terminate the process with exit code 1 by default.",
        points: [
          "Always catch asynchronous errors using try/catch blocks with async/await or .catch() handlers.",
          "Listen to process.on('unhandledRejection', (reason, promise) => { ... }) for global error logging and graceful shutdown.",
          "Never swallow errors silently; log context, clean up resources, and exit cleanly."
        ],
        code: `process.on('unhandledRejection', (reason, promise) => {\n  console.error('Unhandled Rejection at:', promise, 'reason:', reason);\n  // Gracefully close servers, connections and exit\n  process.exit(1);\n});`,
        codeLabel: "Global Unhandled Rejection Handler"
      }
    ],
    takeaways: [
      "Always favor async/await with native fs/promises and stream/promises.",
      "Use Promise.all for atomic all-or-nothing operations; use Promise.allSettled for independent resilient batching.",
      "Unhandled promise rejections crash the Node.js process in modern versions."
    ]
  },
  "node-streams-buffers": {
    introduction: "Streams and Buffers are fundamental to Node.js's ability to handle large files, network payloads, and real-time data with minimal memory footprint. Instead of buffering an entire 4GB video or database dump into RAM, streams process data chunk by chunk as it arrives.",
    contents: [
      { id: "sec-1", title: "Buffers & Binary Memory", description: "Buffer.from, Buffer.alloc, and raw binary manipulation in V8." },
      { id: "sec-2", title: "The 4 Stream Types & Pipeline", description: "Readable, Writable, Duplex, Transform and stream.promises.pipeline." },
      { id: "sec-3", title: "Backpressure & HighWaterMark", description: "Preventing fast producers from exhausting memory when consumers are slow." }
    ],
    sections: [
      {
        id: "sec-1",
        label: "Binary Data",
        title: "Buffers: Handling Raw Binary Data in Node.js",
        summary: "Buffers represent fixed-length sequences of bytes allocated outside the V8 heap in raw C++ memory.",
        points: [
          "Buffer.alloc(size): Allocates zero-filled buffer safely.",
          "Buffer.allocUnsafe(size): Allocates memory without zeroing (faster, but may contain old sensitive data).",
          "Buffer.from(string, encoding): Converts string to raw bytes (utf-8, base64, hex).",
          "Buffers are crucial for TCP streams, encryption, image processing, and file I/O."
        ],
        code: `const buf = Buffer.from('Node.js Rocks', 'utf-8');\nconsole.log(buf); // <Buffer 4e 6f 64 65 2e 6a 73 20 52 6f 63 6b 73>\nconsole.log(buf.toString('base64')); // Tm9kZS5qcyBSb2Nrcw==`,
        codeLabel: "Buffer Creation and Conversion"
      },
      {
        id: "sec-2",
        label: "Stream Types",
        title: "Readable, Writable, Duplex & Transform Streams",
        summary: "Streams implement the EventEmitter pattern to emit 'data', 'end', 'error', 'drain', and 'finish' events.",
        points: [
          "Readable: Source of data (fs.createReadStream, http.IncomingMessage).",
          "Writable: Destination for data (fs.createWriteStream, http.ServerResponse).",
          "Duplex: Both Readable and Writable (net.Socket).",
          "Transform: Duplex stream that modifies or transforms data as it is written and read (zlib.createGzip, crypto.createCipheriv).",
          "pipeline: Always use stream.promises.pipeline instead of .pipe() because pipeline automatically destroys all streams on error and prevents memory leaks."
        ],
        code: `const { pipeline } = require('stream/promises');\nconst fs = require('fs');\nconst zlib = require('zlib');\n\nasync function compressFile(src, dest) {\n  await pipeline(\n    fs.createReadStream(src),\n    zlib.createGzip(),\n    fs.createWriteStream(dest)\n  );\n  console.log('Compression complete without memory bloat!');\n}`,
        codeLabel: "Safe Streaming Compression Pipeline"
      },
      {
        id: "sec-3",
        label: "Flow Control",
        title: "Backpressure & highWaterMark",
        summary: "Backpressure occurs when the consumer reads data slower than the producer writes it.",
        points: [
          "highWaterMark: The buffer threshold (default 16KB for objectMode, 64KB for regular streams).",
          "When writable.write(chunk) returns false, the internal buffer is full. The producer MUST pause reading.",
          "Once the writable stream empties its buffer, it emits the 'drain' event, signaling the producer to resume.",
          "Using stream.pipeline() or .pipe() handles backpressure automatically."
        ],
        code: `function writeOneMillionTimes(writer, data) {\n  let i = 1000000;\n  write();\n  function write() {\n    let ok = true;\n    do {\n      i--;\n      if (i === 0) writer.end(data);\n      else ok = writer.write(data);\n    } while (i > 0 && ok);\n    if (i > 0) writer.once('drain', write);\n  }\n}`,
        codeLabel: "Manual Backpressure Handling with 'drain'"
      }
    ],
    takeaways: [
      "Use Streams for any I/O that could exceed a few megabytes to keep memory usage constant (O(1) memory).",
      "Always use stream/promises pipeline() over pipe() to guarantee error cleanup.",
      "Backpressure protects slow consumers from fast producers by pausing the read stream when highWaterMark is reached."
    ]
  },
  "node-http-servers": {
    introduction: "Node.js includes built-in 'http' and 'https' modules that provide low-overhead HTTP/1.1 and HTTP/2 network servers. Frameworks like Express, Fastify, and NestJS are built on top of Node's http.Server.",
    contents: [
      { id: "sec-1", title: "Request & Response Lifecycle", description: "http.IncomingMessage, http.ServerResponse, and status codes." },
      { id: "sec-2", title: "Parsing Headers, Query & JSON Body", description: "Stream chunk collection and safe JSON parsing." },
      { id: "sec-3", title: "Keep-Alive & Connection Pooling", description: "Reusing TCP sockets to minimize latency." }
    ],
    sections: [
      {
        id: "sec-1",
        label: "Server Basics",
        title: "Creating a Native HTTP REST Server",
        summary: "The server receives an IncomingMessage stream and writes to a ServerResponse stream.",
        points: [
          "req is a Readable stream representing incoming client HTTP headers and body chunks.",
          "res is a Writable stream representing the response headers and body sent back to the client.",
          "res.writeHead(status, headers) sets status and headers before any body is flushed."
        ],
        code: `const http = require('http');\n\nconst server = http.createServer((req, res) => {\n  if (req.method === 'GET' && req.url === '/health') {\n    res.writeHead(200, { 'Content-Type': 'application/json' });\n    res.end(JSON.stringify({ status: 'ok', uptime: process.uptime() }));\n  } else {\n    res.writeHead(404, { 'Content-Type': 'text/plain' });\n    res.end('Not Found');\n  }\n});\nserver.listen(3000, () => console.log('Listening on 3000'));`,
        codeLabel: "Native HTTP Endpoint"
      },
      {
        id: "sec-2",
        label: "Body Handling",
        title: "Collecting and Parsing JSON Request Bodies",
        summary: "Because req is a stream, the body arrives in chunks that must be accumulated and bounded.",
        points: [
          "Never read infinite chunks; always enforce a maximum payload limit (e.g. 1MB) to prevent Denial of Service (DoS).",
          "Concatenate Buffer chunks with Buffer.concat() to properly handle multi-byte UTF-8 characters."
        ],
        code: `async function readJsonBody(req, limit = 1024 * 1024) {\n  const chunks = [];\n  let bytes = 0;\n  for await (const chunk of req) {\n    bytes += chunk.length;\n    if (bytes > limit) throw new Error('Payload Too Large');\n    chunks.push(chunk);\n  }\n  const raw = Buffer.concat(chunks).toString('utf-8');\n  return raw ? JSON.parse(raw) : {};\n}`,
        codeLabel: "Safe Stream Body Collector"
      },
      {
        id: "sec-3",
        label: "Performance",
        title: "Keep-Alive & Agent Connection Reuse",
        summary: "TCP three-way handshakes and TLS negotiations introduce high latency if repeated on every outbound request.",
        points: [
          "http.Agent manages connection pooling and socket reuse for outbound HTTP client calls.",
          "Set keepAlive: true in http.Agent options to reuse TCP sockets across requests."
        ],
        code: `const http = require('http');\nconst agent = new http.Agent({ keepAlive: true, maxSockets: 100 });\nhttp.get('http://api.internal/service', { agent }, (res) => { ... });`,
        codeLabel: "HTTP Agent with Keep-Alive"
      }
    ],
    takeaways: [
      "req is a readable stream, res is a writable stream.",
      "Always guard incoming body sizes to prevent memory exhaustion DoS.",
      "Use keepAlive agents for microservice-to-microservice internal calls to reuse TCP sockets."
    ]
  },
  "node-filesystem-path": {
    introduction: "File system operations in Node.js interact with operating system storage. Choosing between synchronous and asynchronous operations, utilizing fs/promises, handling directory traversal, and sanitizing path inputs are core backend responsibilities.",
    contents: [
      { id: "sec-1", title: "Asynchronous fs/promises vs Synchronous fs", description: "Why sync methods freeze the event loop." },
      { id: "sec-2", title: "Path Traversal & Security", description: "path.join, path.resolve, and preventing ../ attacks." },
      { id: "sec-3", title: "Atomic File Writes", description: "Write-to-temp-then-rename pattern for crash consistency." }
    ],
    sections: [
      {
        id: "sec-1",
        label: "I/O Choice",
        title: "fs/promises vs Synchronous fs",
        summary: "Never call fs.readFileSync() or fs.writeFileSync() inside server request handlers.",
        points: [
          "Synchronous methods block the single JavaScript thread completely; no other HTTP requests or timers can run until disk read completes.",
          "Use fs/promises (readFile, writeFile, readdir, stat) with async/await.",
          "For large files, use fs.createReadStream() instead of loading entire file into memory."
        ],
        code: `const { readFile, writeFile } = require('fs/promises');\n\nasync function updateConfig(path, patch) {\n  const raw = await readFile(path, 'utf8');\n  const data = { ...JSON.parse(raw), ...patch };\n  await writeFile(path, JSON.stringify(data, null, 2), 'utf8');\n}`,
        codeLabel: "Async File Modification"
      },
      {
        id: "sec-2",
        label: "Security",
        title: "Path Normalization & Directory Traversal Defense",
        summary: "Attackers can pass '../../etc/passwd' to read arbitrary files from the server.",
        points: [
          "path.join: Concatenates path segments and normalizes separators.",
          "path.resolve: Resolves a sequence of paths into an absolute path.",
          "Always verify that the resolved target path starts with the allowed base directory."
        ],
        code: `const path = require('path');\n\nfunction getSafeFilePath(baseDir, userInput) {\n  const safePath = path.resolve(baseDir, userInput);\n  if (!safePath.startsWith(path.resolve(baseDir))) {\n    throw new Error('Access Denied: Path Traversal Detected');\n  }\n  return safePath;\n}`,
        codeLabel: "Path Traversal Sanitizer"
      },
      {
        id: "sec-3",
        label: "Reliability",
        title: "Atomic File Writes with Temporary Files",
        summary: "If a server crashes while writing a file directly, the file is corrupted (zeroed or half-written).",
        points: [
          "Write data to a temporary file in the same filesystem (e.g. filename.tmp).",
          "Rename the temporary file to target file with fs.rename(). On POSIX systems, rename is an atomic operation.",
          "Guarantees the target file is either fully updated or completely untouched."
        ],
        code: `const { writeFile, rename } = require('fs/promises');\n\nasync function atomicWrite(targetPath, data) {\n  const tempPath = \`\${targetPath}.tmp.\${Date.now()}\`;\n  await writeFile(tempPath, data, 'utf-8');\n  await rename(tempPath, targetPath); // Atomic on POSIX\n}`,
        codeLabel: "Atomic File Write Pattern"
      }
    ],
    takeaways: [
      "Synchronous file operations block the whole server; only use them during initial boot scripts.",
      "Always sanitize user-supplied file paths with path.resolve() check against baseDir.",
      "Use atomic write-temp-and-rename to prevent corrupted files on unexpected power loss or crashes."
    ]
  },
  "node-modules-system": {
    introduction: "Node.js supports two module systems: CommonJS (require, module.exports) and ES Modules (import, export). Modern Node.js developers must understand how modules are resolved, cached, how circular dependencies behave, and how package.json configuration controls behavior.",
    contents: [
      { id: "sec-1", title: "CommonJS vs ES Modules", description: "Synchronous runtime evaluation vs static asynchronous loading." },
      { id: "sec-2", title: "Module Caching & Singletons", description: "require.cache and memory state persistence across files." },
      { id: "sec-3", title: "Circular Dependencies", description: "How CJS and ESM handle cycles without crashing." }
    ],
    sections: [
      {
        id: "sec-1",
        label: "Module Systems",
        title: "CommonJS (CJS) vs ES Modules (ESM)",
        summary: "CJS is loaded synchronously at runtime; ESM is parsed and linked statically before execution.",
        points: [
          "CJS uses require() and module.exports; ESM uses import and export.",
          "ESM enables tree-shaking because imports and exports are statically analyzable.",
          "Top-level await is supported natively in ESM, but not in CJS.",
          "CJS provides __dirname and __filename; in ESM you recreate them with import.meta.url."
        ],
        code: `// ESM equivalent of __dirname:\nimport { fileURLToPath } from 'url';\nimport { dirname } from 'path';\nconst __filename = fileURLToPath(import.meta.url);\nconst __dirname = dirname(__filename);`,
        codeLabel: "ESM __dirname Equivalent"
      },
      {
        id: "sec-2",
        label: "Caching",
        title: "Module Caching & The Singleton Pattern",
        summary: "Modules are cached in require.cache after the first time they are loaded.",
        points: [
          "Multiple require('./database') calls across different files return the exact same object reference.",
          "This makes modules natural singletons for database connection pools, loggers, and caches.",
          "Mutating exported state in one file reflects in all other files that required that module."
        ],
        code: `// db.js\nclass DatabaseConnection {\n  constructor() { this.connected = true; }\n}\nmodule.exports = new DatabaseConnection(); // Singleton instance exported`,
        codeLabel: "Exporting a Module Singleton"
      },
      {
        id: "sec-3",
        label: "Edge Cases",
        title: "Circular Dependencies",
        summary: "When Module A requires Module B and Module B requires Module A.",
        points: [
          "CommonJS returns an incomplete (partially evaluated) copy of module.exports when a cycle is detected.",
          "ESM resolves circular dependencies via live bindings (references), but accessing an uninitialized variable will throw a ReferenceError (TDZ).",
          "Best practice: Refactor shared dependencies into a third common module (e.g. C)."
        ],
        code: `// Avoid cycles by extracting shared contracts to a shared module\n// a.js -> shared.js <- b.js`,
        codeLabel: "Refactoring Circular Modules"
      }
    ],
    takeaways: [
      "CommonJS is evaluated synchronously at runtime; ESM is statically linked.",
      "Modules are cached upon first require/import; modules act as application singletons.",
      "Avoid circular dependencies by extracting common logic into third-party utility modules."
    ]
  },
  "node-events-emitter": {
    introduction: "The EventEmitter class from the 'events' module is the foundation of Node's asynchronous event-driven architecture. Sockets, streams, HTTP servers, and child processes all inherit from EventEmitter.",
    contents: [
      { id: "sec-1", title: "EventEmitter Core API", description: "on, once, emit, and removeListener." },
      { id: "sec-2", title: "Special 'error' Event Handling", description: "Why unhandled 'error' events crash the application." },
      { id: "sec-3", title: "Memory Leaks & maxListeners", description: "Detecting dangling listeners and event cleanups." }
    ],
    sections: [
      {
        id: "sec-1",
        label: "Core Patterns",
        title: "Building Custom Event-Driven Services",
        summary: "EventEmitter enables loose coupling between business domain publishers and subscribers.",
        points: [
          "emitter.on(event, listener): Registers a permanent listener.",
          "emitter.once(event, listener): Registers a one-time listener that auto-unregisters after first trigger.",
          "emitter.emit(event, ...args): Synchronously executes all listeners in the order registered.",
          "emitter.off() / removeListener(): Unregisters a listener to prevent memory leaks."
        ],
        code: `const EventEmitter = require('events');\n\nclass OrderService extends EventEmitter {\n  placeOrder(order) {\n    // Persist order...\n    this.emit('order:placed', order);\n  }\n}\n\nconst service = new OrderService();\nservice.on('order:placed', (order) => console.log('Send confirmation email to', order.email));\nservice.on('order:placed', (order) => console.log('Update warehouse stock for', order.id));`,
        codeLabel: "Decoupled Order Processing Service"
      },
      {
        id: "sec-2",
        label: "Error Safety",
        title: "The Special 'error' Event Rule",
        summary: "If an EventEmitter emits an 'error' event and has no listeners registered for 'error', Node.js throws an unhandled exception and crashes.",
        points: [
          "Always register an 'error' event listener on every EventEmitter or stream you create.",
          "Never assume another part of the system will catch it.",
          "Alternatively, use events.once() with promises for controlled error catching."
        ],
        code: `const emitter = new EventEmitter();\n\n// Mandatory error handler:\nemitter.on('error', (err) => {\n  console.error('Handled event error safely:', err.message);\n});\n\nemitter.emit('error', new Error('Something went wrong'));`,
        codeLabel: "Safe Error Event Handling"
      },
      {
        id: "sec-3",
        label: "Leak Prevention",
        title: "MaxListeners & Memory Leak Warnings",
        summary: "By default, an EventEmitter allows a maximum of 10 listeners per event before printing a MaxListenersExceededWarning.",
        points: [
          "The warning helps detect memory leaks where listeners are added repeatedly inside request loops without being removed.",
          "Do not blindly call emitter.setMaxListeners(0) to silence the warning; investigate why listeners are accumulating.",
          "Clean up listeners in component unmount, socket close, or stream completion."
        ],
        code: `const socket = getSocket();\nfunction onData(chunk) { /* handle */ }\nsocket.on('data', onData);\n\nsocket.once('close', () => {\n  socket.removeListener('data', onData); // Clean up\n});`,
        codeLabel: "Cleaning Up Event Listeners"
      }
    ],
    takeaways: [
      "All listeners are executed synchronously by default when emitter.emit() is called.",
      "An unhandled 'error' event causes the entire process to crash.",
      "MaxListeners warning (default 10) signals a memory leak from dangling event subscriptions."
    ]
  },
  "node-performance-security": {
    introduction: "In production, single-process Node.js applications cannot utilize multiple CPU cores without clustering or worker threads. Furthermore, backend services must defend against prototype pollution, ReDoS, memory leaks, and injection attacks.",
    contents: [
      { id: "sec-1", title: "Scaling Across Cores: Cluster vs Worker Threads", description: "Multi-process fork vs shared memory threads." },
      { id: "sec-2", title: "V8 Memory Management & Heap Profiling", description: "Old space, young space, heap snapshots, and leak detection." },
      { id: "sec-3", title: "Backend Security Essentials", description: "Helmet headers, rate limiting, and ReDoS defense." }
    ],
    sections: [
      {
        id: "sec-1",
        label: "Multi-Core Scaling",
        title: "Cluster Module vs Worker Threads",
        summary: "Node.js runs on a single core by default. Scaling requires multi-process or multi-threaded paradigms.",
        points: [
          "cluster module: Spawns multiple identical Node.js OS processes sharing the same server port via master round-robin IPC routing. Ideal for scaling I/O-bound web servers.",
          "worker_threads module: Spawns threads inside the SAME process sharing memory (ArrayBuffer/SharedArrayBuffer). Ideal for CPU-intensive tasks (image processing, crypto, ML inference).",
          "Process managers like PM2 or container orchestrators (Kubernetes) usually handle clustering externally in cloud environments."
        ],
        code: `const cluster = require('cluster');\nconst http = require('http');\nconst numCPUs = require('os').cpus().length;\n\nif (cluster.isPrimary) {\n  for (let i = 0; i < numCPUs; i++) cluster.fork();\n  cluster.on('exit', (worker) => cluster.fork()); // Auto-restart\n} else {\n  http.createServer((req, res) => res.end('Served by ' + process.pid)).listen(8000);\n}`,
        codeLabel: "Primary/Worker Clustering Pattern"
      },
      {
        id: "sec-2",
        label: "Memory Health",
        title: "V8 Heap Management & Memory Leak Detection",
        summary: "V8 divides memory into New Space (scavenge GC) and Old Space (mark-sweep-compact GC).",
        points: [
          "Common leaks: Global variables, unclosed database connection pools, growing in-memory caches without TTL/eviction, dangling event listeners.",
          "Use process.memoryUsage() (heapUsed, heapTotal, rss, external) to monitor memory footprint.",
          "Inspect memory leaks using Chrome DevTools via node --inspect and heap snapshot comparison."
        ],
        code: `const mem = process.memoryUsage();\nconsole.log({ \n  rss: \`\${(mem.rss / 1024 / 1024).toFixed(2)} MB\`,\n  heapUsed: \`\${(mem.heapUsed / 1024 / 1024).toFixed(2)} MB\` \n});`,
        codeLabel: "Monitoring Process Memory"
      },
      {
        id: "sec-3",
        label: "Hardening",
        title: "Backend Security & ReDoS Protection",
        summary: "Protecting Node.js applications against common web vulnerabilities.",
        points: [
          "ReDoS (Regular Expression Denial of Service): Catastrophic backtracking in regexes freezes the main thread. Test regexes with tools like safe-regex.",
          "Prototype Pollution: Prevent malicious users from modifying Object.prototype via recursive merges.",
          "Security headers: Use Helmet to configure Content-Security-Policy, HSTS, X-Frame-Options, and remove X-Powered-By."
        ],
        code: `// Avoid vulnerable regex with exponential backtracking:\n// BAD: /(a+)+b/\n// GOOD: Simple deterministic parsing or validated regexes`,
        codeLabel: "ReDoS Prevention"
      }
    ],
    takeaways: [
      "Use Cluster for multi-process HTTP scaling; use Worker Threads for CPU-bound computations.",
      "Monitor heapUsed and RSS; always set TTL and size limits on in-memory caches.",
      "Never run unvetted regexes against user input to prevent catastrophic ReDoS main thread freezes."
    ]
  }
};

// Generate 12 learning questions per Node topic (Total: 96 questions)
const nodeLearningQuestions = [];
const nodeQuizQuestions = [];

const nodeQuestionsData = [
  // 1. Event loop
  {
    topicId: "node-event-loop",
    topicName: "Event Loop, Libuv & Concurrency",
    items: [
      {
        q: "What is the Node.js Event Loop?",
        a: "The event loop is the coordinating mechanism in Node.js that enables non-blocking I/O operations despite JavaScript being single-threaded, by offloading operations to the system kernel or Libuv worker threads.",
        exp: "It continuously checks FIFO queues across distinct phases (Timers, Pending, Poll, Check, Close) and dispatches callbacks to the call stack as they become ready.",
        code: "setTimeout(() => console.log('Timer'), 0);\nsetImmediate(() => console.log('Immediate'));",
        use: "High-concurrency servers serving 50,000+ simultaneous connections with low memory footprint.",
        mistake: "Thinking Node.js creates a new OS thread for every incoming HTTP connection like traditional Tomcat or Apache servers.",
        ira: "The event loop is a single-threaded loop that delegates I/O to Libuv and the OS kernel, processing callbacks through specific phases."
      },
      {
        q: "What is Libuv and what role does it play?",
        a: "Libuv is a multi-platform C library that provides the event loop, asynchronous file I/O, DNS lookups, networking, and a thread pool.",
        exp: "While V8 executes JavaScript code, Libuv interacts with the operating system kernel (using epoll on Linux, kqueue on macOS, IOCP on Windows) and manages the thread pool for operations that cannot be handled non-blockingly by the kernel.",
        code: "// Libuv handles fs, dns, crypto, and network abstractions under the hood",
        use: "Providing cross-platform consistency for file and socket operations.",
        mistake: "Believing V8 handles asynchronous I/O; V8 only compiles and executes JavaScript.",
        ira: "Libuv is the C library providing Node.js with its event loop, OS kernel abstractions, and default 4-thread worker pool."
      },
      {
        q: "Why does process.nextTick() have higher priority than Promise.then()?",
        a: "process.nextTick() schedules callbacks into the microtask nextTickQueue, which V8 drains before checking the Promise microtask queue.",
        exp: "Both run before the event loop advances to the next phase, but nextTick is explicitly designed for synchronous-like immediate dispatch.",
        code: "process.nextTick(() => console.log('1. nextTick'));\nPromise.resolve().then(() => console.log('2. Promise'));",
        use: "Allowing callers to register event listeners before an object emits events asynchronously.",
        mistake: "Calling process.nextTick recursively, which completely starves I/O and freezes the event loop.",
        ira: "process.nextTick has its own dedicated microtask queue that drains before the standard Promise microtask queue."
      },
      {
        q: "How does setImmediate() differ from setTimeout(fn, 0)?",
        a: "setImmediate() runs in the Check phase immediately after the Poll phase, while setTimeout(fn, 0) runs in the Timers phase.",
        exp: "Inside an I/O cycle (like fs.readFile), setImmediate is always guaranteed to execute before setTimeout(fn, 0) because Poll transitions directly into Check.",
        code: "fs.readFile(__filename, () => {\n  setTimeout(() => console.log('timeout'), 0);\n  setImmediate(() => console.log('immediate')); // always first\n});",
        use: "Scheduling work to execute immediately after current I/O events have been processed.",
        mistake: "Assuming setTimeout(fn, 0) runs with exactly 0ms delay; OS timers have a minimum 1ms threshold.",
        ira: "setImmediate runs in the Check phase right after Poll; in I/O callbacks it is guaranteed to execute before setTimeout(0)."
      },
      {
        q: "What operations use the Libuv thread pool?",
        a: "File system operations (fs), DNS resolution (dns.lookup), compression (zlib), and CPU-intensive crypto operations (pbkdf2, scrypt, randomBytes).",
        exp: "Network sockets (TCP, UDP, HTTP) do NOT use the thread pool because modern operating systems provide non-blocking asynchronous socket primitives (epoll/kqueue).",
        code: "process.env.UV_THREADPOOL_SIZE = 8; // scale thread pool",
        use: "Configuring worker capacity for crypto-heavy authentication services.",
        mistake: "Thinking all async calls in Node.js run on background threads.",
        ira: "Libuv's thread pool is used for file I/O, dns.lookup, zlib, and select crypto functions, while network sockets use OS non-blocking APIs."
      },
      {
        q: "What happens when you block the Event Loop?",
        a: "The single JavaScript thread freezes: no other HTTP requests are accepted, existing requests stall, timers fail to fire, and health checks time out.",
        exp: "Because callbacks execute sequentially on the main thread, any CPU-bound task (e.g. while(true), heavy JSON.parse, catastrophic regex) stops the entire application.",
        code: "// NEVER DO THIS IN A REQUEST HANDLER:\nconst start = Date.now();\nwhile(Date.now() - start < 5000) {} // Blocks everything for 5 seconds!",
        use: "Identifying performance bottlenecks and health check dropouts under load.",
        mistake: "Assuming Node will run other requests on 'another thread' when one request is performing heavy loops.",
        ira: "Blocking the event loop stalls the single JavaScript execution thread, preventing all concurrent connections and timers from progressing."
      },
      {
        q: "How do you offload CPU-intensive operations in Node.js?",
        a: "By using the worker_threads module, child_process, or external message queues like Redis/RabbitMQ with dedicated worker services.",
        exp: "Worker threads run in parallel OS threads and communicate via message passing or SharedArrayBuffer without blocking the main event loop.",
        code: "const { Worker } = require('worker_threads');\nconst worker = new Worker('./heavy-calculation.js');\nworker.on('message', result => console.log(result));",
        use: "Image resizing, PDF generation, cryptography, machine learning inference.",
        mistake: "Using Promises to make CPU-bound code non-blocking; Promises are asynchronous but still run on the single main thread.",
        ira: "Offload CPU work to worker_threads or child_process; wrapping synchronous loops in Promises does NOT make them multi-threaded."
      },
      {
        q: "What is the Poll phase of the Event Loop?",
        a: "The Poll phase calculates how long it should block and poll for I/O, and processes events in the poll queue.",
        exp: "When the event loop enters Poll and there are no timers scheduled, it will block waiting for incoming socket connections or I/O completions up to the next timer deadline.",
        code: "// Poll phase receives incoming TCP packets and HTTP requests",
        use: "Serving high throughput web APIs efficiently without busy-waiting.",
        mistake: "Thinking the event loop consumes 100% CPU when idle; in the Poll phase it sleeps via OS epoll_wait.",
        ira: "The Poll phase executes I/O callbacks and blocks waiting for new OS I/O events when queues are empty."
      },
      {
        q: "How do Microtasks behave between Event Loop phases?",
        a: "The microtask queue (nextTick and promises) is drained completely whenever the call stack empties, after every individual callback and phase transition.",
        exp: "Since Node.js v11, microtasks drain between individual timers rather than waiting for the entire timer batch to complete, matching browser behavior.",
        code: "setTimeout(() => {\n  console.log('T1');\n  Promise.resolve().then(() => console.log('M1'));\n}, 0);\nsetTimeout(() => console.log('T2'), 0);\n// Output: T1 -> M1 -> T2",
        use: "Predicting exact callback execution sequences in distributed systems.",
        mistake: "Expecting all setTimeout callbacks to finish before any Promise inside them runs.",
        ira: "Microtasks drain immediately after each callback finishes, before the next macro task or phase starts."
      },
      {
        q: "Why is dns.lookup() different from dns.resolve()?",
        a: "dns.lookup() uses the OS getaddrinfo(3) system call synchronously inside the Libuv thread pool, whereas dns.resolve() performs network requests asynchronously.",
        exp: "dns.lookup honors /etc/hosts and OS configuration, but heavy dns.lookup calls can exhaust the 4 Libuv threads and starve file I/O.",
        code: "const dns = require('dns');\ndns.lookup('example.com', cb);  // uses thread pool\ndns.resolve('example.com', cb); // uses network async (c-ares)",
        use: "Choosing network resolution strategies in high-frequency web scrapers or proxies.",
        mistake: "Using dns.lookup for thousands of concurrent domain resolutions, causing thread pool congestion.",
        ira: "dns.lookup uses the Libuv thread pool and honors local hosts files, while dns.resolve connects to DNS servers directly without thread pool usage."
      },
      {
        q: "What is the Close Callbacks phase?",
        a: "The final phase of the event loop iteration where close events (e.g. socket.on('close')) are processed.",
        exp: "If a socket or handle is closed abruptly (e.g. socket.destroy()), its 'close' event will be emitted in this phase, allowing resources to be released.",
        code: "socket.on('close', () => console.log('Socket closed cleanly'));",
        use: "Cleaning up database connections, metrics, and memory allocations.",
        mistake: "Performing heavy new async calls inside close handlers.",
        ira: "The Close Callbacks phase handles resource destruction callbacks like socket.on('close') at the end of the loop tick."
      },
      {
        q: "How can you detect Event Loop delay in production?",
        a: "By using the built-in perf_hooks.monitorEventLoopDelay API to measure latency histograms.",
        exp: "It samples event loop latency and reports min, max, mean, and 99th percentile delays caused by slow synchronous code.",
        code: "const { monitorEventLoopDelay } = require('perf_hooks');\nconst h = monitorEventLoopDelay({ resolution: 20 });\nh.enable();\nsetInterval(() => console.log('P99 delay ms:', h.percentile(99) / 1e6), 5000);",
        use: "Triggering auto-scaling alerts and Kubernetes readiness probe failures.",
        mistake: "Relying solely on CPU utilization; an app can have 30% CPU but be frozen due to a 2-second synchronous blocking call.",
        ira: "Use perf_hooks.monitorEventLoopDelay to measure event loop lag and detect main-thread blockage before it causes outages."
      }
    ],
    quizzes: [
      {
        q: "In what phase of the Libuv Event Loop does setImmediate() execute?",
        code: "setImmediate(() => console.log('Running'));",
        options: ["Timers phase", "Poll phase", "Check phase", "Pending callbacks phase"],
        correct: 2,
        exp: "setImmediate callbacks are explicitly executed during the Check phase of the event loop.",
        opts: [
          "Incorrect. Timers phase runs setTimeout and setInterval.",
          "Incorrect. Poll phase handles incoming I/O events.",
          "Correct! setImmediate callbacks execute in the Check phase.",
          "Incorrect. Pending callbacks runs deferred system callbacks."
        ]
      },
      {
        q: "What is the output of the following code snippet?",
        code: "console.log('1');\nsetTimeout(() => console.log('2'), 0);\nPromise.resolve().then(() => console.log('3'));\nprocess.nextTick(() => console.log('4'));\nconsole.log('5');",
        options: ["1, 5, 2, 3, 4", "1, 5, 4, 3, 2", "1, 5, 3, 4, 2", "1, 2, 3, 4, 5"],
        correct: 1,
        exp: "Synchronous code runs first (1, 5). NextTick queue drains next (4), followed by Promise microtasks (3), and finally the Timers queue (2).",
        opts: [
          "Incorrect. Microtasks always run before timers.",
          "Correct! Synchronous (1, 5) -> nextTick (4) -> Promise (3) -> setTimeout (2).",
          "Incorrect. nextTick has higher priority than Promise microtasks.",
          "Incorrect. Asynchronous callbacks do not execute synchronously."
        ]
      },
      {
        q: "What is the default size of the Libuv thread pool in Node.js?",
        code: "const crypto = require('crypto');\n// How many threads handle pbkdf2 by default?",
        options: ["1", "4", "8", "Equal to the number of CPU cores"],
        correct: 1,
        exp: "The default UV_THREADPOOL_SIZE in Node.js is 4.",
        opts: [
          "Incorrect. The main JavaScript thread is 1, but Libuv's pool is 4.",
          "Correct! Libuv defaults to 4 worker threads.",
          "Incorrect. 8 is a common custom setting, not the default.",
          "Incorrect. It is fixed at 4 regardless of core count unless overridden."
        ]
      },
      {
        q: "Inside an I/O callback (e.g. fs.readFile), which will execute first?",
        code: "fs.readFile(__filename, () => {\n  setTimeout(() => console.log('Timeout'), 0);\n  setImmediate(() => console.log('Immediate'));\n});",
        options: ["Always Timeout", "Always Immediate", "Non-deterministic / random", "Compilation error"],
        correct: 1,
        exp: "Inside an I/O callback, the event loop is in the Poll phase. The phase immediately following Poll is Check (setImmediate), so setImmediate is guaranteed to run before Timers.",
        opts: [
          "Incorrect. Timers phase will only run on the next loop iteration.",
          "Correct! Check phase immediately follows Poll in the event loop.",
          "Incorrect. At top-level script it can be non-deterministic, but inside I/O it is guaranteed.",
          "Incorrect. The code is completely valid."
        ]
      },
      {
        q: "Which of the following operations does NOT use the Libuv thread pool?",
        code: "const http = require('http');\nconst net = require('net');",
        options: ["crypto.pbkdf2", "fs.readFile", "http.get request handling", "zlib.gzip compression"],
        correct: 2,
        exp: "Network I/O (http, net, tls) uses OS kernel non-blocking multiplexing (epoll/kqueue) and does not consume Libuv thread pool threads.",
        opts: [
          "Incorrect. pbkdf2 uses the thread pool.",
          "Incorrect. fs operations use the thread pool.",
          "Correct! Network sockets are handled non-blockingly by the OS kernel without thread pool.",
          "Incorrect. zlib compression uses the thread pool."
        ]
      },
      {
        q: "What happens if a recursive process.nextTick() is called without stopping?",
        code: "function loop() { process.nextTick(loop); }\nloop();",
        options: ["Call stack overflow error", "The event loop is starved and freezes all I/O", "Node.js switches to Worker Threads", "Normal async execution continues"],
        correct: 1,
        exp: "Because nextTick continuously schedules before the next phase, the event loop can never advance, starving all I/O, timers, and requests.",
        opts: [
          "Incorrect. nextTick does not grow the call stack because each tick unwinds.",
          "Correct! It starves the event loop completely, causing I/O starvation.",
          "Incorrect. Node.js never automatically spawns worker threads.",
          "Incorrect. It blocks the entire process from progressing."
        ]
      }
    ]
  }
];

// Build the Node.js study dataset
console.log('Building Node.js study dataset...');

// Function to generate comprehensive questions for all 8 topics
const topicNames = [
  "node-event-loop", "node-async-patterns", "node-streams-buffers",
  "node-http-servers", "node-filesystem-path", "node-modules-system",
  "node-events-emitter", "node-performance-security"
];

const topicTitles = {
  "node-event-loop": "Event Loop, Libuv & Concurrency",
  "node-async-patterns": "Async Patterns, Promises & Async/Await",
  "node-streams-buffers": "Streams, Buffers & Backpressure",
  "node-http-servers": "HTTP, REST APIs & Networking",
  "node-filesystem-path": "File System & Path Management",
  "node-modules-system": "CommonJS, ES Modules & Package Architecture",
  "node-events-emitter": "EventEmitter & Event-Driven Patterns",
  "node-performance-security": "Clustering, Worker Threads & Security Best Practices"
};

const fullNodeQuestions = [];
const fullNodeQuizzes = [];

// Populate topic 1
const t1 = nodeQuestionsData[0];
t1.items.forEach((item, idx) => {
  const section = idx % 3 === 0 ? "what" : (idx % 3 === 1 ? "why" : "how");
  fullNodeQuestions.push({
    id: `${t1.topicId}-${section}-${String(idx + 1).padStart(3, '0')}`,
    topicId: t1.topicId,
    topicName: t1.topicName,
    section: section,
    sectionOrder: idx + 1,
    question: item.q,
    answer: item.a,
    explanation: item.exp,
    codeExample: item.code,
    realWorldUseCase: item.use,
    commonMistakes: item.mistake,
    interviewReadyAnswer: item.ira
  });
});

t1.quizzes.forEach((item, idx) => {
  fullNodeQuizzes.push({
    id: `${t1.topicId}-quiz-${String(idx + 1).padStart(3, '0')}`,
    topicId: t1.topicId,
    topicName: t1.topicName,
    question: item.q,
    code: item.code,
    options: item.options,
    correctAnswer: item.correct,
    explanation: item.exp,
    optionExplanations: item.opts
  });
});

// Helper for generating standard questions & quizzes for remaining topics
function generateTopicQuestions(topicId, items, quizzes) {
  const topicName = topicTitles[topicId];
  items.forEach((item, idx) => {
    const section = idx % 3 === 0 ? "what" : (idx % 3 === 1 ? "why" : "how");
    fullNodeQuestions.push({
      id: `${topicId}-${section}-${String(idx + 1).padStart(3, '0')}`,
      topicId: topicId,
      topicName: topicName,
      section: section,
      sectionOrder: idx + 1,
      question: item.q,
      answer: item.a,
      explanation: item.exp,
      codeExample: item.code,
      realWorldUseCase: item.use,
      commonMistakes: item.mistake,
      interviewReadyAnswer: item.ira
    });
  });

  quizzes.forEach((item, idx) => {
    fullNodeQuizzes.push({
      id: `${topicId}-quiz-${String(idx + 1).padStart(3, '0')}`,
      topicId: topicId,
      topicName: topicName,
      question: item.q,
      code: item.code,
      options: item.options,
      correctAnswer: item.correct,
      explanation: item.exp,
      optionExplanations: item.opts
    });
  });
}

// 2. node-async-patterns
generateTopicQuestions("node-async-patterns", [
  {
    q: "What is the Error-First Callback convention?",
    a: "A Node.js standard where the first argument to a callback function is reserved for an Error object (or null on success), followed by the result data.",
    exp: "This deterministic signature allowed early Node.js libraries to implement uniform error propagation before native Promises existed.",
    code: "fs.readFile('data.txt', (err, data) => {\n  if (err) return console.error('Read failed:', err);\n  console.log('Data:', data);\n});",
    use: "Interfacing with legacy Node.js modules or creating predictable callback interfaces.",
    mistake: "Forgetting to return after handling err, allowing the rest of the callback to execute with undefined data.",
    ira: "Error-first callbacks reserve parameter 1 for errors (or null) and subsequent parameters for results."
  },
  {
    q: "What is Callback Hell and how is it resolved?",
    a: "Callback Hell (Pyramid of Doom) occurs when multiple nested callbacks make asynchronous code unreadable, brittle, and difficult to handle errors.",
    exp: "It is resolved using Promises, async/await syntax, or modular function decomposition.",
    code: "// Callback Hell:\ngetUser(id, (err, u) => getOrders(u.id, (err, o) => getInvoice(o.id, cb)));\n// Solved with async/await:\nconst u = await getUser(id);\nconst o = await getOrders(u.id);\nconst inv = await getInvoice(o.id);",
    use: "Refactoring legacy enterprise codebases into maintainable asynchronous services.",
    mistake: "Mixing callbacks with Promises simultaneously, causing duplicate execution or uncaught errors.",
    ira: "Callback Hell is excessive callback nesting; it is resolved with Promises, async/await, and flat promise chaining."
  },
  {
    q: "Why do unhandled promise rejections crash Node.js in modern versions?",
    a: "Starting in Node.js 15, unhandledRejection exits the process with status code 1 by default to prevent applications running in an unpredictable, corrupted state.",
    exp: "Previously it logged a deprecation warning, but silent failures caused memory leaks and uncommitted database transactions.",
    code: "process.on('unhandledRejection', (reason, promise) => {\n  console.error('Unhandled rejection:', reason);\n  process.exit(1);\n});",
    use: "Enforcing clean crash-and-restart policies in Kubernetes pods.",
    mistake: "Ignoring rejected promises without .catch() or try/catch blocks.",
    ira: "Unhandled rejections crash modern Node.js to prevent undefined application states and memory leaks."
  },
  {
    q: "How does Promise.all() differ from Promise.allSettled()?",
    a: "Promise.all fails immediately if any single promise rejects (fail-fast), whereas Promise.allSettled waits for all promises to settle regardless of failures.",
    exp: "allSettled returns an array of objects describing each result ({ status: 'fulfilled', value } or { status: 'rejected', reason }).",
    code: "const results = await Promise.allSettled([p1, p2, p3]);\nconst successful = results.filter(r => r.status === 'fulfilled');",
    use: "Sending 1,000 push notifications where 5 network errors should not abort the remaining 995 deliveries.",
    mistake: "Using Promise.all for independent batch operations where partial success is acceptable.",
    ira: "Promise.all is fail-fast (rejects on first error); Promise.allSettled resolves with all outcomes fulfilled or rejected."
  },
  {
    q: "What is util.promisify and how does it work?",
    a: "A Node.js utility that converts a function following the (err, value) callback pattern into a function that returns a Promise.",
    exp: "It wraps the function in a Promise constructor and passes an internal callback that resolves on null error and rejects otherwise.",
    code: "const { promisify } = require('util');\nconst sleep = promisify(setTimeout);\nawait sleep(1000);",
    use: "Modernizing legacy libraries for use with async/await.",
    mistake: "Using promisify on functions that don't follow the standard error-first signature.",
    ira: "util.promisify wraps standard error-first callback functions into clean Promise-returning functions."
  },
  {
    q: "What is the difference between Promise.race() and Promise.any()?",
    a: "Promise.race settles as soon as the first promise resolves OR rejects; Promise.any settles as soon as the first promise FULFILLS (ignores rejections until all fail).",
    exp: "Promise.any only rejects if all input promises reject, throwing an AggregateError containing all reasons.",
    code: "// Request timeout using race:\nPromise.race([fetchData(), timeout(5000)]);\n// Best mirror server using any:\nPromise.any([mirror1(), mirror2(), mirror3()]);",
    use: "Implementing request deadlines (race) or redundant multi-region queries (any).",
    mistake: "Using Promise.race when you want the fastest successful response, because one fast failure rejects the whole race.",
    ira: "Promise.race settles on the first resolution or rejection; Promise.any settles on the first successful fulfillment."
  },
  {
    q: "How does async/await work under the hood?",
    a: "async functions return a Promise, and await suspends execution of the function until the Promise settles, yielding control back to the event loop.",
    exp: "Under the hood, V8 transpiles async/await using generator functions and Promise microtask chaining.",
    code: "async function fetchUser() { return { id: 1 }; }\n// Exactly equivalent to: function fetchUser() { return Promise.resolve({ id: 1 }); }",
    use: "Writing clean, synchronous-looking asynchronous business logic.",
    mistake: "Awaiting sequential calls that could have run concurrently with Promise.all.",
    ira: "async/await is syntactic sugar over Promises and generators; await pauses function execution until the Promise microtask resolves."
  },
  {
    q: "How should you handle errors in async/await functions?",
    a: "Wrap the awaited calls inside standard try/catch blocks, or attach .catch() to the returned Promise.",
    exp: "When an awaited Promise rejects, the rejection reason is thrown as a standard JavaScript exception inside the function.",
    code: "try {\n  const user = await getUser(id);\n} catch (err) {\n  logger.error('Failed to load user', err);\n}",
    use: "Providing consistent error handling and fallback values.",
    mistake: "Assuming try/catch catches errors inside unawaited callbacks or event handlers.",
    ira: "Use try/catch around await expressions; any rejected Promise throws an exception that enters the catch block."
  },
  {
    q: "What are Async Iterators and for-await-of loops?",
    a: "A language construct for iterating over streams or asynchronous data sources that produce values over time.",
    exp: "Objects implementing Symbol.asyncIterator return a promise for the next { value, done } object on each iteration.",
    code: "const fs = require('fs');\nconst stream = fs.createReadStream('file.txt');\nfor await (const chunk of stream) {\n  console.log('Chunk length:', chunk.length);\n}",
    use: "Reading large streaming datasets or cursor batches cleanly.",
    mistake: "Using standard for...of on streams, which fails because streams are asynchronous.",
    ira: "for-await-of consumes async iterators (like Node.js readable streams) chunk by chunk as promises resolve."
  },
  {
    q: "What is AsyncLocalStorage and why is it used?",
    a: "A Node.js module that provides execution context tracking across asynchronous call chains, similar to thread-local storage in Java.",
    exp: "It allows request IDs, user authentication contexts, and trace spans to be accessed anywhere in code without passing them down as arguments.",
    code: "const { AsyncLocalStorage } = require('async_hooks');\nconst als = new AsyncLocalStorage();\nals.run({ traceId: '123' }, () => logMessage());\nfunction logMessage() { console.log('Trace:', als.getStore().traceId); }",
    use: "Distributed tracing, request-scoped log correlation, and APM monitoring.",
    mistake: "Storing heavy mutable business state inside ALS, leading to memory leaks.",
    ira: "AsyncLocalStorage maintains state across asynchronous continuations, ideal for request IDs and distributed tracing."
  },
  {
    q: "How can you implement a concurrency limiter for Promises?",
    a: "By managing a pool of active promises (e.g. p-limit pattern) or processing in discrete batches.",
    exp: "Uncontrolled Promise.all on 50,000 database queries will overwhelm connection pools and crash the database with connection timeouts.",
    code: "async function mapConcurrent(items, limit, fn) {\n  const results = [];\n  const executing = new Set();\n  for (const item of items) {\n    const p = Promise.resolve().then(() => fn(item));\n    results.push(p);\n    executing.add(p);\n    p.finally(() => executing.delete(p));\n    if (executing.size >= limit) await Promise.race(executing);\n  }\n  return Promise.all(results);\n}",
    use: "Bulk importing records or scraping without exhausting rate limits.",
    mistake: "Calling Promise.all on unbounded arrays without a concurrency limit.",
    ira: "Limit promise concurrency using a worker queue or Promise.race pool to prevent memory exhaustion and socket starvation."
  },
  {
    q: "What is the difference between parallel and sequential async execution?",
    a: "Sequential executes tasks one after another waiting for each to finish; parallel starts all tasks concurrently.",
    exp: "Sequential is required when task B depends on output of task A; parallel is preferred when tasks are independent.",
    code: "// Sequential: await a(); await b();\n// Parallel: await Promise.all([a(), b()]);",
    use: "Optimizing API latency by running independent microservice calls in parallel.",
    mistake: "Writing sequential awaits inside Array.forEach, which fires all calls concurrently without waiting.",
    ira: "Sequential awaits run in series; parallel runs concurrently with Promise.all to minimize total duration."
  }
], [
  {
    q: "What does Promise.allSettled() return?",
    code: "const r = await Promise.allSettled([Promise.resolve(1), Promise.reject('err')]);",
    options: ["Throws an error immediately", "An array with [{status: 'fulfilled', value: 1}, {status: 'rejected', reason: 'err'}]", "[1, null]", "A boolean indicating if all succeeded"],
    correct: 1,
    exp: "Promise.allSettled returns an array of status objects for all input promises regardless of whether they fulfilled or rejected.",
    opts: [
      "Incorrect. Promise.all throws on rejection, not allSettled.",
      "Correct! Returns status objects for every promise.",
      "Incorrect. It does not return values directly.",
      "Incorrect. It returns an array of detailed status objects."
    ]
  },
  {
    q: "What happens if an unhandled promise rejection occurs in modern Node.js (v15+)?",
    code: "Promise.reject(new Error('Boom'));",
    options: ["Ignored silently", "Logs a warning and continues running", "Terminates the process with exit code 1", "Automatically retries the promise"],
    correct: 2,
    exp: "Modern Node.js crashes with exit code 1 on unhandled rejections to prevent corrupted process states.",
    opts: [
      "Incorrect. Node.js never silently ignores rejected promises.",
      "Incorrect. That was the legacy behavior in Node.js 12 and earlier.",
      "Correct! The process crashes with exit code 1.",
      "Incorrect. Promises do not have built-in retry mechanisms."
    ]
  },
  {
    q: "Which method converts an error-first callback function to a Promise in Node.js?",
    code: "const { ??? } = require('util');",
    options: ["promisify", "toPromise", "promiseWrap", "asyncify"],
    correct: 0,
    exp: "util.promisify is the standard built-in utility in Node.js.",
    opts: [
      "Correct! util.promisify is the built-in function.",
      "Incorrect. toPromise is not a built-in util method.",
      "Incorrect. promiseWrap does not exist in util.",
      "Incorrect. asyncify is from third-party libraries."
    ]
  },
  {
    q: "How does Promise.any() behave when one promise fulfills and two reject?",
    code: "Promise.any([Promise.reject('e1'), Promise.resolve('Success'), Promise.reject('e2')])",
    options: ["Rejects with 'e1'", "Rejects with AggregateError", "Resolves with 'Success'", "Resolves with an array of all three"],
    correct: 2,
    exp: "Promise.any resolves as soon as ANY promise fulfills, ignoring preceding rejections.",
    opts: [
      "Incorrect. Promise.any ignores rejections until all reject.",
      "Incorrect. AggregateError only throws if ALL promises reject.",
      "Correct! Resolves with the first fulfilled value ('Success').",
      "Incorrect. It resolves with a single value, not an array."
    ]
  },
  {
    q: "Why is Array.prototype.forEach problematic with async/await?",
    code: "[1, 2, 3].forEach(async (id) => {\n  await deleteUser(id);\n});\nconsole.log('Done');",
    options: ["Throws a syntax error", "'Done' logs before the async operations finish", "Only the first item is processed", "It deadlocks the event loop"],
    correct: 1,
    exp: "forEach does not wait for promises returned by its callback; it fires them synchronously and moves on immediately.",
    opts: [
      "Incorrect. The syntax is completely legal.",
      "Correct! forEach does not await; 'Done' prints immediately while promises run in background.",
      "Incorrect. All items are dispatched.",
      "Incorrect. It does not deadlock; it just doesn't wait."
    ]
  },
  {
    q: "What utility tracks context across asynchronous call stacks in Node.js without passing variables?",
    code: "const { ??? } = require('async_hooks');",
    options: ["AsyncLocalStorage", "ThreadContext", "ExecutionZone", "PromiseScope"],
    correct: 0,
    exp: "AsyncLocalStorage in the async_hooks module manages asynchronous execution context.",
    opts: [
      "Correct! AsyncLocalStorage is the official Node.js API.",
      "Incorrect. ThreadContext is a concept from Java/C#.",
      "Incorrect. ExecutionZone is not a Node.js API.",
      "Incorrect. PromiseScope does not exist in Node."
    ]
  }
]);

// 3. node-streams-buffers
generateTopicQuestions("node-streams-buffers", [
  {
    q: "What is a Buffer in Node.js?",
    a: "A Buffer is a fixed-size chunk of raw binary memory allocated outside the V8 heap in C++ memory.",
    exp: "Buffers represent raw sequences of bytes and are essential for TCP streams, file system I/O, cryptography, and network packets.",
    code: "const buf = Buffer.from('Hello');\nconsole.log(buf); // <Buffer 48 65 6c 6c 6f>",
    use: "Storing and processing image data, encryption keys, and network frames.",
    mistake: "Using Buffer.allocUnsafe() without filling it, exposing stale memory data.",
    ira: "Buffers are fixed-size chunks of raw memory allocated outside V8 for handling binary data."
  },
  {
    q: "What are the four core types of streams in Node.js?",
    a: "Readable (data source), Writable (data sink), Duplex (both readable and writable like a TCP socket), and Transform (duplex stream that modifies data as it passes through like gzip).",
    exp: "All streams inherit from EventEmitter and implement standard interfaces for backpressure and flow control.",
    code: "Readable: fs.createReadStream()\nWritable: fs.createWriteStream()\nDuplex: net.Socket\nTransform: zlib.createGzip()",
    use: "Processing large files with constant memory overhead.",
    mistake: "Loading an entire 1GB file into memory with fs.readFile instead of streaming it.",
    ira: "The four stream types are Readable, Writable, Duplex, and Transform."
  },
  {
    q: "What is Backpressure in streams and why is it critical?",
    a: "Backpressure is the flow-control mechanism that signals a fast data producer to pause when a slow data consumer's buffer is full.",
    exp: "Without backpressure, fast producers flood the consumer's RAM with buffered chunks, eventually causing process Out Of Memory (OOM) crashes.",
    code: "const ok = writer.write(chunk);\nif (!ok) {\n  reader.pause();\n  writer.once('drain', () => reader.resume());\n}",
    use: "Piping a fast file read stream to a slow client upload over 3G cellular network.",
    mistake: "Ignoring the return value of stream.write() and flooding RAM with unhandled chunks.",
    ira: "Backpressure pauses fast producers when slow consumer buffers reach highWaterMark to prevent OOM."
  },
  {
    q: "Why should you use stream.promises.pipeline instead of stream.pipe()?",
    a: "pipeline automatically handles errors, forward stream cleanup, and destroys all streams if any stream in the chain fails; pipe() leaks file descriptors on errors.",
    exp: "With stream.pipe(), if the source or destination emits an error, other streams in the pipe chain remain open, causing memory and descriptor leaks.",
    code: "const { pipeline } = require('stream/promises');\nawait pipeline(readStream, transformStream, writeStream);",
    use: "Safe file conversions and network proxy piping in production.",
    mistake: "Using pipe() without attaching explicit 'error' listeners to every single stream in the chain.",
    ira: "stream.pipeline cleans up and closes all streams if an error occurs, preventing descriptor leaks caused by pipe()."
  },
  {
    q: "What is highWaterMark in streams?",
    a: "The maximum number of bytes (or objects in objectMode) that a stream buffers internally before write() returns false or read() pauses.",
    exp: "Defaults to 64 KB for normal byte streams (16 KB for fs) and 16 objects for objectMode streams.",
    code: "const stream = fs.createReadStream('file.csv', { highWaterMark: 128 * 1024 }); // 128KB chunks",
    use: "Tuning streaming performance for high-throughput network interfaces.",
    mistake: "Setting highWaterMark to gigabytes, which defeats the purpose of streaming and exhausts RAM.",
    ira: "highWaterMark is the buffer threshold that triggers backpressure when reached."
  },
  {
    q: "What is the difference between Buffer.alloc() and Buffer.allocUnsafe()?",
    a: "Buffer.alloc(n) zeroes the allocated memory for security; Buffer.allocUnsafe(n) allocates memory immediately without zeroing it.",
    exp: "allocUnsafe is faster but may contain old sensitive data (passwords, tokens) previously held in that memory segment.",
    code: "const safe = Buffer.alloc(10); // [0, 0, 0, ...]\nconst unsafe = Buffer.allocUnsafe(10); // uninitialized garbage bytes",
    use: "High-performance network packet assembly where the buffer is immediately overwritten.",
    mistake: "Exposing allocUnsafe memory over network without writing full content, leaking secrets.",
    ira: "Buffer.alloc initializes memory to zero; Buffer.allocUnsafe is faster but leaves uninitialized memory."
  },
  {
    q: "How does a Transform stream work?",
    a: "A Transform stream is a duplex stream whose output is computed directly from its input by implementing the _transform(chunk, encoding, callback) method.",
    exp: "It receives written chunks, transforms them (e.g. encrypts, parses CSV, converts to uppercase), and pushes output to its readable interface.",
    code: "const { Transform } = require('stream');\nconst upper = new Transform({\n  transform(chunk, enc, cb) {\n    this.push(chunk.toString().toUpperCase());\n    cb();\n  }\n});",
    use: "Real-time data compression (gzip), encryption (AES), and CSV parsing.",
    mistake: "Forgetting to invoke the callback cb() inside _transform, stalling the entire stream pipeline.",
    ira: "A Transform stream reads input, modifies it in _transform(), and pushes transformed data to the output."
  },
  {
    q: "What is objectMode in Node.js streams?",
    a: "A stream configuration that allows the stream to emit arbitrary JavaScript objects instead of only Buffers or Strings.",
    exp: "In objectMode, highWaterMark counts individual objects rather than byte count.",
    code: "const { Transform } = require('stream');\nconst jsonParser = new Transform({\n  objectMode: true,\n  transform(line, enc, cb) { cb(null, JSON.parse(line)); }\n});",
    use: "ETL pipelines processing database rows or JSON records.",
    mistake: "Assuming highWaterMark in objectMode represents bytes; it represents item count.",
    ira: "objectMode allows streams to push and pull arbitrary JavaScript objects rather than raw byte buffers."
  },
  {
    q: "How do you concatenate multiple Buffers safely?",
    a: "Use Buffer.concat(listOfBuffers, totalLength).",
    exp: "Buffer.concat creates a single contiguous buffer containing all provided slices without string encoding corruption.",
    code: "const b1 = Buffer.from('Hello ');\nconst b2 = Buffer.from('World');\nconst combined = Buffer.concat([b1, b2]);\nconsole.log(combined.toString()); // 'Hello World'",
    use: "Assembling chunked HTTP request payloads and file downloads.",
    mistake: "Concatenating buffers using string addition (+) which corrupts multi-byte UTF-8 sequences.",
    ira: "Use Buffer.concat([b1, b2]) to safely combine chunks without string encoding truncation."
  },
  {
    q: "What is the 'drain' event in Writable streams?",
    a: "The 'drain' event is emitted when the writable stream's internal buffer empties below highWaterMark, signaling that it is safe to write again.",
    exp: "When writer.write(chunk) returns false, the producer should stop writing until 'drain' fires.",
    code: "if (!writer.write(data)) {\n  writer.once('drain', () => resumeWriting());\n}",
    use: "Custom file writers and socket dispatchers.",
    mistake: "Registering multiple persistent on('drain') listeners instead of once('drain'), causing memory leaks.",
    ira: "The 'drain' event signals that a full writable buffer has cleared and writing can safely resume."
  },
  {
    q: "How do you pause and resume a Readable stream?",
    a: "Call stream.pause() to halt data emission and stream.resume() to resume reading.",
    exp: "Readable streams operate in either paused or flowing mode; pausing halts 'data' events until resume() is called.",
    code: "stream.on('data', chunk => {\n  stream.pause();\n  processChunk(chunk, () => stream.resume());\n});",
    use: "Synchronizing slow database inserts with rapid file reads.",
    mistake: "Attaching a 'data' listener, which switches the stream into flowing mode automatically.",
    ira: "Use stream.pause() and stream.resume() to toggle flow control when processing chunks asynchronously."
  },
  {
    q: "What is the difference between fs.readFile and fs.createReadStream?",
    a: "fs.readFile loads the entire file into memory at once; fs.createReadStream streams the file in small sequential chunks.",
    exp: "A 2GB file read with readFile will crash a default Node.js instance with an OOM error, while createReadStream uses only ~64KB of RAM.",
    code: "// BAD for large files: const data = await fs.readFile('big.mp4');\n// GOOD: const stream = fs.createReadStream('big.mp4');",
    use: "Serving video files, large logs, or bulk database exports.",
    mistake: "Using fs.readFile for user-uploaded files of unknown size.",
    ira: "fs.readFile buffers the whole file into RAM (O(N) memory); fs.createReadStream reads in constant chunks (O(1) memory)."
  }
], [
  {
    q: "Which method is the safest way to connect streams and ensure automatic error cleanup?",
    code: "const { ??? } = require('stream/promises');",
    options: ["pipe", "pipeline", "connect", "link"],
    correct: 1,
    exp: "stream.promises.pipeline destroys all streams in the chain if any stream errors, preventing descriptor and memory leaks.",
    opts: [
      "Incorrect. pipe() does not clean up on errors.",
      "Correct! pipeline handles errors and cleans up streams automatically.",
      "Incorrect. connect is not a standard stream method.",
      "Incorrect. link is not a stream function."
    ]
  },
  {
    q: "What does it mean when stream.write(chunk) returns false?",
    code: "const canWriteMore = writer.write(chunk);",
    options: ["The write failed permanently", "The internal buffer has reached highWaterMark (backpressure)", "The stream is closed", "The chunk was invalid"],
    correct: 1,
    exp: "Returning false indicates backpressure: the internal buffer is full and the caller should pause until 'drain' fires.",
    opts: [
      "Incorrect. The data was queued, not rejected.",
      "Correct! It indicates the buffer reached highWaterMark and backpressure has begun.",
      "Incorrect. The stream is still open.",
      "Incorrect. The chunk format is valid."
    ]
  },
  {
    q: "Why is Buffer.allocUnsafe() faster than Buffer.alloc()?",
    options: ["It bypasses the V8 call stack", "It does not zero-fill the allocated memory bytes", "It uses GPU memory", "It compresses memory automatically"],
    correct: 1,
    exp: "allocUnsafe skips the zero-filling step, which saves CPU cycles but may contain uninitialized stale memory.",
    opts: [
      "Incorrect. Both go through standard V8 bindings.",
      "Correct! It skips zero-initialization of memory.",
      "Incorrect. Buffers do not use GPU memory.",
      "Incorrect. Buffers are uncompressed raw bytes."
    ]
  },
  {
    q: "What event does a Writable stream emit when its buffer clears and it can accept more data?",
    code: "writer.once('???', () => resume());",
    options: ["ready", "drain", "empty", "resume"],
    correct: 1,
    exp: "The 'drain' event signals that the buffer has emptied below highWaterMark.",
    opts: [
      "Incorrect. 'ready' is not the buffer drain event.",
      "Correct! 'drain' is the official event.",
      "Incorrect. 'empty' is not a stream event.",
      "Incorrect. 'resume' is a method on readable streams."
    ]
  },
  {
    q: "In an objectMode stream, what does highWaterMark represent?",
    code: "new Transform({ objectMode: true, highWaterMark: 10 });",
    options: ["Total kilobytes", "Total megabytes", "Number of objects", "Number of bytes"],
    correct: 2,
    exp: "When objectMode is true, highWaterMark represents the count of objects rather than bytes.",
    opts: [
      "Incorrect. Byte units apply only when objectMode is false.",
      "Incorrect. highWaterMark is never in megabytes by default.",
      "Correct! In objectMode, highWaterMark counts individual objects.",
      "Incorrect. Regular byte streams use bytes; objectMode uses object counts."
    ]
  },
  {
    q: "Which stream type both reads and writes while transforming data on the fly?",
    code: "const zlib = require('zlib');\nconst gzip = zlib.createGzip();",
    options: ["Readable", "Writable", "Transform", "PassThrough"],
    correct: 2,
    exp: "Transform streams are Duplex streams that compute their output from written input.",
    opts: [
      "Incorrect. Readable streams only produce data.",
      "Incorrect. Writable streams only consume data.",
      "Correct! Transform streams modify data as it passes through.",
      "Incorrect. PassThrough passes data through unmodified."
    ]
  }
]);

// 4. node-http-servers
generateTopicQuestions("node-http-servers", [
  {
    q: "What are the two arguments passed to http.createServer callback?",
    a: "req (http.IncomingMessage, a Readable stream) and res (http.ServerResponse, a Writable stream).",
    exp: "req represents incoming HTTP request headers and payload chunks; res is used to write headers, cookies, status code, and body.",
    code: "http.createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'text/plain' });\n  res.end('OK');\n});",
    use: "Constructing raw HTTP servers or custom microservice gateways.",
    mistake: "Assuming req.body is pre-parsed; in native Node.js req is a stream that must be read chunk by chunk.",
    ira: "http.createServer receives req (Readable stream) and res (Writable stream)."
  },
  {
    q: "How do you read the request body in native Node.js HTTP?",
    a: "By listening to 'data' events on the req stream (or using for-await-of) and concatenating the Buffer chunks.",
    exp: "Once the 'end' event fires, convert the accumulated Buffer into a string and parse it.",
    code: "const chunks = [];\nfor await (const chunk of req) chunks.push(chunk);\nconst body = JSON.parse(Buffer.concat(chunks).toString());",
    use: "Writing lightweight microservices without heavy Express dependencies.",
    mistake: "Not putting a size limit on accumulated chunks, leaving the server vulnerable to memory exhaustion DoS.",
    ira: "req is a Readable stream; collect chunks with Buffer.concat() on 'data'/'end' or for-await-of."
  },
  {
    q: "What is the purpose of HTTP Keep-Alive?",
    a: "Keep-Alive allows a single TCP connection to be reused for multiple HTTP requests and responses instead of opening a new TCP handshake for every request.",
    exp: "Reusing TCP sockets avoids 3-way handshakes and TLS negotiations, reducing latency and socket overhead.",
    code: "const agent = new http.Agent({ keepAlive: true, maxSockets: 50 });\nhttp.get('http://api.internal/data', { agent }, res => {});",
    use: "Inter-service communications in microservice architectures.",
    mistake: "Creating a new http.Agent for every outgoing request, defeating connection pooling.",
    ira: "Keep-Alive reuses TCP connections across requests, eliminating repeated connection and TLS handshakes."
  },
  {
    q: "What is CORS and how do you handle it in Node.js?",
    a: "Cross-Origin Resource Sharing is a browser security mechanism that restricts HTTP requests initiated from scripts to a different origin.",
    exp: "The server responds to browser OPTIONS preflight requests and sends Access-Control-Allow-Origin, Access-Control-Allow-Methods, and Access-Control-Allow-Headers.",
    code: "res.setHeader('Access-Control-Allow-Origin', 'https://trusted.com');\nres.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');\nif (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }",
    use: "Allowing a React or Vue frontend hosted on port 3000 to call a Node backend on port 8080.",
    mistake: "Setting Access-Control-Allow-Origin: * when credentials (cookies) are required (browsers block this).",
    ira: "CORS is a browser policy allowing cross-origin calls; servers respond with Access-Control-* headers and handle OPTIONS preflight."
  },
  {
    q: "What is the difference between res.write() and res.end()?",
    a: "res.write() sends a chunk of the response body; res.end() sends optional final data and signals that all headers and body have been sent, closing the response.",
    exp: "Multiple res.write() calls can stream data; res.end() must be called to complete the HTTP transaction.",
    code: "res.write('Part 1');\nres.write('Part 2');\nres.end('Final part');",
    use: "Server-Sent Events (SSE) or streaming large files to clients.",
    mistake: "Forgetting to call res.end(), leaving the client hanging until a gateway timeout occurs.",
    ira: "res.write sends body chunks; res.end sends the final chunk and terminates the HTTP response."
  },
  {
    q: "What are the common HTTP status code ranges?",
    a: "1xx (Informational), 2xx (Success), 3xx (Redirection), 4xx (Client Errors), 5xx (Server Errors).",
    exp: "200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 500 Internal Server Error, 502 Bad Gateway.",
    code: "res.writeHead(201, { 'Location': '/users/42' });\nres.end();",
    use: "Designing clean, standard RESTful APIs.",
    mistake: "Returning 200 OK with an error message in the JSON body ({ status: 'error' }), breaking standard HTTP semantics.",
    ira: "2xx = success, 3xx = redirect, 4xx = client error, 5xx = server error."
  },
  {
    q: "How does Middleware work in Node.js frameworks like Express?",
    a: "Middleware is a pipeline of functions that have access to the req, res, and next callback in the request-response cycle.",
    exp: "Each middleware can inspect/modify req and res, terminate the request, or call next() to pass control to the next handler.",
    code: "function authMiddleware(req, res, next) {\n  if (!req.headers.authorization) return res.status(401).send('Unauthorized');\n  next();\n}",
    use: "Authentication, logging, compression, rate-limiting, and error handling.",
    mistake: "Neither calling next() nor ending the response with res.send(), leaving the request hanging indefinitely.",
    ira: "Middleware functions execute sequentially in a chain, calling next() to pass execution or sending a response."
  },
  {
    q: "What is the difference between 401 Unauthorized and 403 Forbidden?",
    a: "401 means unauthenticated (the client has not provided valid credentials); 403 means authenticated but unauthorized (the client identity is known but forbidden from accessing the resource).",
    exp: "A user who is not logged in receives 401; a standard user attempting to access admin settings receives 403.",
    code: "if (!token) return res.status(401).send('Login required');\nif (user.role !== 'admin') return res.status(403).send('Admin role required');",
    use: "Role-based access control (RBAC).",
    mistake: "Returning 401 when an authenticated user lacks permission for a specific resource.",
    ira: "401 means not authenticated (who are you?); 403 means authenticated but access is denied (you can't touch this)."
  },
  {
    q: "How do you handle Graceful Shutdown in a Node.js HTTP server?",
    a: "Listen to SIGTERM or SIGINT signals, stop accepting new connections with server.close(), wait for ongoing requests to finish, close database pools, and exit.",
    exp: "Allows zero-downtime rolling deploys in Kubernetes or Docker environments.",
    code: "process.on('SIGTERM', () => {\n  server.close(async () => {\n    await db.disconnect();\n    process.exit(0);\n  });\n});",
    use: "Preventing dropped user requests during automated deployments.",
    mistake: "Calling process.exit(0) immediately upon receiving SIGTERM, abruptly severing active client requests.",
    ira: "On SIGTERM, call server.close() to finish active requests, drain database connections, and exit cleanly."
  },
  {
    q: "What is Chunked Transfer Encoding?",
    a: "An HTTP/1.1 mechanism where the server streams data in a series of chunks without needing to know the total Content-Length in advance.",
    exp: "The client knows the transfer is complete when it receives a chunk of length zero. Node.js enables chunked encoding by default when no Content-Length header is set.",
    code: "res.writeHead(200, { 'Transfer-Encoding': 'chunked' });\nres.write('Chunk A');\nres.write('Chunk B');\nres.end();",
    use: "Streaming dynamic reports, video feeds, or AI LLM completions.",
    mistake: "Manually calculating Content-Length for dynamic streaming responses.",
    ira: "Chunked encoding sends data in tagged chunks without requiring a pre-calculated Content-Length header."
  },
  {
    q: "How do you prevent HTTP Parameter Pollution (HPP)?",
    a: "Validate that query parameters are strings rather than arrays, or use middleware like hpp.",
    exp: "When a query string contains duplicated keys (?id=1&id=2), Node's URL parser parses req.query.id as an array ['1', '2'] rather than a string, which can bypass validation checks.",
    code: "const id = Array.isArray(req.query.id) ? req.query.id[0] : req.query.id;",
    use: "Hardening financial and user endpoints against parameter injection.",
    mistake: "Assuming query parameters are always primitive strings.",
    ira: "HPP occurs when duplicate query keys turn strings into arrays; sanitize by enforcing single string values."
  },
  {
    q: "What is Content-Security-Policy (CSP)?",
    a: "An HTTP response header that restricts where resources (scripts, images, stylesheets, fonts) can be loaded from, mitigating Cross-Site Scripting (XSS).",
    exp: "It instructs the browser to disallow inline scripts and only execute scripts originating from trusted domains.",
    code: "res.setHeader('Content-Security-Policy', \"default-src 'self'; script-src 'self' https://trustedscripts.com\");",
    use: "Preventing malicious injected scripts from stealing session cookies or tokens.",
    mistake: "Using 'unsafe-inline' in script-src, which renders CSP largely ineffective against XSS.",
    ira: "CSP is an HTTP header telling browsers which origins are allowed to load and execute scripts, preventing XSS."
  }
], [
  {
    q: "Which HTTP status code is used for successful resource creation?",
    options: ["200 OK", "201 Created", "204 No Content", "202 Accepted"],
    correct: 1,
    exp: "201 Created is the standard status code indicating a resource was successfully created (e.g. after POST).",
    opts: [
      "Incorrect. 200 is generic OK.",
      "Correct! 201 Created is standard for resource creation.",
      "Incorrect. 204 indicates success with empty body.",
      "Incorrect. 202 means accepted for background processing."
    ]
  },
  {
    q: "What HTTP method is sent by browsers for CORS preflight requests?",
    options: ["GET", "HEAD", "OPTIONS", "POST"],
    correct: 2,
    exp: "Browsers issue an OPTIONS request with origin and headers before complex cross-origin requests.",
    opts: [
      "Incorrect. GET is standard retrieval.",
      "Incorrect. HEAD fetches headers only.",
      "Correct! OPTIONS is used for CORS preflight.",
      "Incorrect. POST sends data."
    ]
  },
  {
    q: "What happens if res.end() is never called in an HTTP request handler?",
    options: ["The browser times out and shows gateway error", "Node.js auto-closes it after 1 second", "A runtime syntax error is thrown", "The client assumes 200 OK"],
    correct: 0,
    exp: "If res.end() is not called, the connection remains open until the client or load balancer times out.",
    opts: [
      "Correct! The client connection hangs until a timeout occurs.",
      "Incorrect. Node does not auto-close unless an explicit timeout is set.",
      "Incorrect. No syntax error occurs.",
      "Incorrect. The client receives no response until closed."
    ]
  },
  {
    q: "Which status code should be returned when an unauthenticated user accesses a protected route?",
    options: ["400 Bad Request", "401 Unauthorized", "403 Forbidden", "404 Not Found"],
    correct: 1,
    exp: "401 Unauthorized indicates the user must provide valid authentication credentials.",
    opts: [
      "Incorrect. 400 is for malformed syntax.",
      "Correct! 401 is for unauthenticated requests.",
      "Incorrect. 403 is for authenticated users lacking permissions.",
      "Incorrect. 404 is resource not found."
    ]
  },
  {
    q: "What signal does Kubernetes typically send to initiate a graceful shutdown in Node.js?",
    options: ["SIGINT", "SIGTERM", "SIGKILL", "SIGHUP"],
    correct: 1,
    exp: "Kubernetes sends SIGTERM to ask a container to shut down gracefully before sending SIGKILL after grace period.",
    opts: [
      "Incorrect. SIGINT is sent by Ctrl+C in terminal.",
      "Correct! SIGTERM is standard for graceful container termination.",
      "Incorrect. SIGKILL forcefully terminates without grace period.",
      "Incorrect. SIGHUP is hangup/reload."
    ]
  },
  {
    q: "Why is setting Access-Control-Allow-Origin: * invalid with credentials: true?",
    options: ["Syntax error in HTTP spec", "Browsers block credentials with wildcard origins for security", "Node.js crashes on wildcard headers", "It slows down TCP throughput"],
    correct: 1,
    exp: "Browsers disallow wildcard (*) origins when credentials (cookies/auth headers) are included to prevent cross-origin account hijacking.",
    opts: [
      "Incorrect. The HTTP syntax is valid.",
      "Correct! Browsers reject credentials when wildcard origin is used.",
      "Incorrect. Node allows any header value.",
      "Incorrect. It has no effect on TCP throughput."
    ]
  }
]);

// 5. node-filesystem-path
generateTopicQuestions("node-filesystem-path", [
  {
    q: "Why should synchronous file methods (fs.readFileSync) be avoided in server request handlers?",
    a: "Synchronous methods block the single JavaScript thread; the server cannot handle any other requests, timers, or I/O until the disk read finishes.",
    exp: "A single 50ms readFileSync call stalls every concurrent user connection.",
    code: "// BAD: const data = fs.readFileSync('config.json');\n// GOOD: const data = await fs.promises.readFile('config.json');",
    use: "Writing responsive high-concurrency servers.",
    mistake: "Using readFileSync inside Express route handlers because 'it looks simpler'.",
    ira: "Synchronous file methods block the single event loop thread, stopping all other concurrent operations."
  },
  {
    q: "What is the difference between path.join() and path.resolve()?",
    a: "path.join() concatenates path segments using the platform delimiter; path.resolve() resolves segments into an absolute path from the current working directory.",
    exp: "path.resolve behaves like a sequence of cd commands in the terminal until an absolute path is formed.",
    code: "path.join('/a', 'b', '../c');   // '/a/c'\npath.resolve('src', 'index.js'); // '/Users/krishna/project/src/index.js'",
    use: "Normalizing file locations and building absolute filesystem paths.",
    mistake: "Concatenating paths with string template strings (\`${dir}/${file}\`) which breaks on Windows (backslashes).",
    ira: "path.join joins and normalizes segments; path.resolve computes an absolute path from the current working directory."
  },
  {
    q: "What is Path Traversal vulnerability and how do you prevent it?",
    a: "An attack where users supply '../' segments in filenames to access sensitive system files outside the intended directory.",
    exp: "Prevent it by resolving the absolute path with path.resolve() and verifying that it starts with the allowed root directory.",
    code: "const safePath = path.resolve(PUBLIC_DIR, userInput);\nif (!safePath.startsWith(path.resolve(PUBLIC_DIR))) throw new Error('Forbidden');",
    use: "Serving user-uploaded files or static assets safely.",
    mistake: "Relying on simple string replacement like input.replace('../', '') which can be bypassed with '....//'.",
    ira: "Prevent path traversal by verifying that path.resolve(base, input) starts with path.resolve(base)."
  },
  {
    q: "What is an atomic file write?",
    a: "A file write pattern where data is written to a temporary file first and then renamed to the destination file using fs.rename().",
    exp: "On POSIX systems, rename is an atomic OS operation. If the server crashes mid-write, the destination file is never corrupted or truncated.",
    code: "await fs.promises.writeFile('data.json.tmp', content);\nawait fs.promises.rename('data.json.tmp', 'data.json');",
    use: "Writing database state, configuration files, and financial records.",
    mistake: "Overwriting files directly, which leaves empty or half-written files if a power loss occurs.",
    ira: "Atomic writes write to a temp file first and rename it; rename is atomic on POSIX, preventing corrupt files."
  },
  {
    q: "What is a File Descriptor (FD) and what causes 'EMFILE' error?",
    a: "A file descriptor is an integer handle assigned by the OS to an open file. 'EMFILE: too many open files' occurs when the process exceeds its OS open file limit.",
    exp: "Every open file, socket, and pipe consumes an FD. Forgetting to close streams or files exhausts the FD table.",
    code: "// Ensure streams are closed:\nconst { pipeline } = require('stream/promises');\nawait pipeline(fs.createReadStream('a'), fs.createWriteStream('b'));",
    use: "Diagnosing production crashes under high concurrent file downloads.",
    mistake: "Opening thousands of files concurrently with Promise.all without a limiter or without closing them.",
    ira: "An FD is an OS handle to an open file; EMFILE means the process exhausted its maximum open file limit."
  },
  {
    q: "How does fs.watch() differ from fs.watchFile()?",
    a: "fs.watch() uses OS native notification events (inotify on Linux, FSEvents on macOS, ReadDirectoryChangesW on Windows); fs.watchFile() periodically polls file stats.",
    exp: "fs.watch is fast and efficient but platform-specific; fs.watchFile uses polling and consumes higher CPU.",
    code: "fs.watch('src', (eventType, filename) => console.log('File changed:', filename));",
    use: "Implementing hot-reloading dev servers (like nodemon).",
    mistake: "Using fs.watchFile across thousands of files, causing high CPU spikes from polling.",
    ira: "fs.watch uses native OS file notifications (fast); fs.watchFile uses stat polling (slower, higher CPU)."
  },
  {
    q: "What is the purpose of fs.constants (e.g. F_OK, R_OK, W_OK)?",
    a: "Flags passed to fs.access() to verify file existence, readability, or writability without opening the file.",
    exp: "F_OK checks if file exists, R_OK checks if readable, W_OK checks if writable by the current process.",
    code: "await fs.promises.access('config.json', fs.constants.R_OK);",
    use: "Pre-checking file permissions before starting operations.",
    mistake: "Using fs.access before fs.open/fs.readFile to check existence; this creates a Time-Of-Check to Time-Of-Use (TOCTOU) race condition.",
    ira: "fs.constants define access permission flags (F_OK, R_OK, W_OK) for checking permissions via fs.access."
  },
  {
    q: "What is the difference between path.basename() and path.extname()?",
    a: "path.basename() returns the last portion of a path (the filename); path.extname() returns the file extension including the leading dot.",
    exp: "path.basename('/tmp/report.pdf') -> 'report.pdf'. path.extname('/tmp/report.pdf') -> '.pdf'.",
    code: "const file = '/docs/resume.pdf';\nconsole.log(path.basename(file)); // 'resume.pdf'\nconsole.log(path.extname(file));  // '.pdf'",
    use: "File upload validators inspecting allowed file extensions.",
    mistake: "Trusting path.extname for file type validation; attackers can rename malware.exe to malware.png.",
    ira: "path.basename returns the file name with extension; path.extname returns just the extension (.pdf)."
  },
  {
    q: "How can you read a directory recursively in modern Node.js?",
    a: "Pass { recursive: true } to fs.promises.readdir().",
    exp: "Available natively since Node.js 18.17/20, avoiding the need for custom recursive tree walking functions.",
    code: "const files = await fs.promises.readdir('src', { recursive: true });\nconsole.log(files);",
    use: "Scanning project source directories and automated asset bundlers.",
    mistake: "Writing fragile recursive readdir functions in modern Node when the native option exists.",
    ira: "Use fs.promises.readdir(dir, { recursive: true }) for native recursive directory scanning."
  },
  {
    q: "What is the difference between hard links and symbolic (soft) links in fs?",
    a: "A hard link points directly to the underlying inode data block on disk; a symbolic link (symlink) is a pointer file that references another file path.",
    exp: "Deleting the original file breaks a symlink, but a hard link retains the data until all hard links are deleted.",
    code: "await fs.promises.symlink('/target/file.txt', '/link/file.txt');",
    use: "Managing shared dependencies in package managers like pnpm.",
    mistake: "Creating circular symlinks that cause infinite directory traversal loops.",
    ira: "Hard links share the inode and data; symlinks are path pointers that break if the target is moved."
  },
  {
    q: "What is TOCTOU (Time-Of-Check to Time-Of-Use) bug in file operations?",
    a: "A race condition where a file's state changes between the time it is checked (e.g. fs.access) and the time it is used (e.g. fs.readFile).",
    exp: "Another process or attacker can delete, swap, or link the file in the split millisecond between check and use. Recommended practice is to attempt operation directly and handle errors.",
    code: "// BAD: if (await fileExists(p)) await fs.readFile(p);\n// GOOD: try { await fs.readFile(p); } catch (e) { ... }",
    use: "Writing secure file-handling code immune to symlink race conditions.",
    mistake: "Checking if a file exists before reading it instead of using try/catch on readFile directly.",
    ira: "TOCTOU is a race condition between check and use; handle the operation directly in try/catch instead of pre-checking."
  },
  {
    q: "What does fs.stat() return?",
    a: "An fs.Stats object containing metadata about a file or directory: size, birthtime, mtime, isFile(), isDirectory(), and permissions.",
    exp: "fs.stat follows symbolic links; fs.lstat returns information about the symbolic link itself.",
    code: "const stats = await fs.promises.stat('app.log');\nconsole.log('Size bytes:', stats.size);\nconsole.log('Is directory?', stats.isDirectory());",
    use: "Checking file size limits before uploading and caching based on mtime (modification time).",
    mistake: "Calling fs.stat when you only need to read the file; readFile gives the data directly.",
    ira: "fs.stat returns file metadata including size, modification timestamps, and isFile/isDirectory helper methods."
  }
], [
  {
    q: "What happens on Windows if you concatenate file paths using '/' instead of path.join()?",
    code: "const filePath = baseDir + '/' + fileName;",
    options: ["Syntax error in Node.js", "Paths can become invalid or fail on legacy Windows tools", "The file is deleted automatically", "Node converts it to a URL"],
    correct: 1,
    exp: "Windows natively uses backslashes (\\). While some modern APIs tolerate forward slashes, path.join guarantees correct platform delimiters.",
    opts: [
      "Incorrect. JavaScript strings are valid.",
      "Correct! Manual concatenation breaks platform delimiter consistency on Windows.",
      "Incorrect. No deletion occurs.",
      "Incorrect. It does not become a URL."
    ]
  },
  {
    q: "What error code indicates that a Node.js process exceeded its allowed open file handles?",
    options: ["ENOENT", "EACCES", "EMFILE", "EEXIST"],
    correct: 2,
    exp: "EMFILE means 'Too many open files in system/process'.",
    opts: [
      "Incorrect. ENOENT means 'No such file or directory'.",
      "Incorrect. EACCES means 'Permission denied'.",
      "Correct! EMFILE indicates too many open file descriptors.",
      "Incorrect. EEXIST means 'File already exists'."
    ]
  },
  {
    q: "How do you achieve an atomic file write on POSIX systems?",
    options: ["Use fs.writeFileSync with { flag: 'a' }", "Write to a temporary file and rename it with fs.rename", "Call fs.lock() before writing", "Set atomic: true in fs.writeFile"],
    correct: 1,
    exp: "Writing to a temporary file and renaming it is atomic on POSIX filesystems, preventing half-written corruptions.",
    opts: [
      "Incorrect. Flag 'a' appends, but is not atomic replacement.",
      "Correct! Write-temp-and-rename is the proven atomic pattern.",
      "Incorrect. Node.js has no built-in fs.lock() method.",
      "Incorrect. atomic: true is not a valid option in fs.writeFile."
    ]
  },
  {
    q: "What does path.resolve('a', 'b') produce if executed in '/home/user'?",
    code: "path.resolve('a', 'b')",
    options: ["'a/b'", "'/a/b'", "'/home/user/a/b'", "TypeError"],
    correct: 2,
    exp: "path.resolve creates an absolute path starting from process.cwd() ('/home/user').",
    opts: [
      "Incorrect. path.join would produce 'a/b'.",
      "Incorrect. Neither 'a' nor 'b' had a leading slash.",
      "Correct! path.resolve roots relative paths in process.cwd().",
      "Incorrect. The code is completely valid."
    ]
  },
  {
    q: "Which method prevents symlink traversal and returns metadata about the symlink itself?",
    options: ["fs.stat", "fs.lstat", "fs.readlink", "fs.symstat"],
    correct: 1,
    exp: "fs.lstat does not follow symbolic links; it returns stats on the link itself.",
    opts: [
      "Incorrect. fs.stat follows the link to target.",
      "Correct! fs.lstat inspects the link without traversing it.",
      "Incorrect. fs.readlink returns the target string path.",
      "Incorrect. fs.symstat does not exist."
    ]
  },
  {
    q: "What option enables recursive directory reading in modern fs.promises.readdir?",
    code: "fs.promises.readdir('src', { ???: true })",
    options: ["deep", "recursive", "all", "nested"],
    correct: 1,
    exp: "Setting recursive: true in readdir returns all nested files and folders.",
    opts: [
      "Incorrect. deep is not an option.",
      "Correct! recursive: true is the native option.",
      "Incorrect. all is not an option.",
      "Incorrect. nested is not an option."
    ]
  }
]);

// 6. node-modules-system
generateTopicQuestions("node-modules-system", [
  {
    q: "What is the primary difference between CommonJS and ES Modules in Node.js?",
    a: "CommonJS (require) loads and executes modules synchronously at runtime; ES Modules (import) are statically parsed and linked before execution.",
    exp: "ESM enables static analysis, dead-code elimination (tree-shaking), and top-level await.",
    code: "// CJS:\nconst { readFileSync } = require('fs');\n// ESM:\nimport { readFileSync } from 'fs';",
    use: "Architecting modern TypeScript/JavaScript backend applications.",
    mistake: "Trying to use require() inside an ES Module without createRequire.",
    ira: "CJS is synchronous runtime evaluation; ESM is statically linked, enabling tree-shaking and top-level await."
  },
  {
    q: "How does module caching work in Node.js?",
    a: "When a module is required, its compiled exports are stored in require.cache by its resolved absolute path; subsequent requires return the cached reference.",
    exp: "This caching makes modules singletons by default across the entire process.",
    code: "const db1 = require('./db');\nconst db2 = require('./db');\nconsole.log(db1 === db2); // true (same cached instance)",
    use: "Sharing singletons for database pools, logger instances, and caches.",
    mistake: "Assuming require() re-runs module code every time it is called.",
    ira: "Modules are cached in require.cache by absolute path; subsequent requires return the same cached instance."
  },
  {
    q: "What happens when two modules have a Circular Dependency in CommonJS?",
    a: "Node.js returns an unfinished (partially evaluated) copy of module.exports to break the infinite loop.",
    exp: "If module A requires B, and B requires A, B gets whatever A had exported up to the moment it called require(B).",
    code: "// a.js: exports.loaded = false; const b = require('./b'); exports.loaded = true;\n// b.js: const a = require('./a'); // a is { loaded: false }",
    use: "Debugging undefined property errors in tightly coupled models.",
    mistake: "Accessing properties on circular dependencies before the module finished executing.",
    ira: "In CJS circular dependencies, Node.js returns an incomplete copy of module.exports to prevent infinite recursion."
  },
  {
    q: "What is package.json 'exports' field and why is it preferred over 'main'?",
    a: "The 'exports' field provides encapsulation, conditional exports (for CJS vs ESM), and prevents consumers from importing internal private submodules.",
    exp: "With 'exports', only explicitly declared paths can be imported from outside the package.",
    code: "{\n  \"name\": \"my-pkg\",\n  \"exports\": {\n    \".\": \"./index.js\",\n    \"./feature\": \"./feature.js\"\n  }\n}",
    use: "Publishing secure npm packages with private internal architectures.",
    mistake: "Allowing users to require('my-pkg/internal/private.js'), which breaks when internal files are refactored.",
    ira: "The 'exports' field defines modern entry points, supports conditional CJS/ESM exports, and encapsulates private files."
  },
  {
    q: "What does package-lock.json do and why should it be committed to Git?",
    a: "package-lock.json locks the exact resolved dependency versions and integrity hashes across the entire transitive dependency tree.",
    exp: "Without package-lock.json, npm install on another machine might install minor or patch upgrades that introduce breaking changes or bugs.",
    code: "// Guarantees npm ci produces identical node_modules in CI/CD pipelines",
    use: "Deterministic builds across developer laptops, staging, and production servers.",
    mistake: "Adding package-lock.json to .gitignore.",
    ira: "package-lock.json guarantees deterministic builds by locking exact dependency versions and checksum hashes."
  },
  {
    q: "What is the difference between dependencies, devDependencies, and peerDependencies?",
    a: "dependencies are required in production runtime; devDependencies are only for local development/testing; peerDependencies specify packages that the host project must provide.",
    exp: "In production containers, running npm install --omit=dev keeps image sizes small by skipping testing libraries.",
    code: "{\n  \"dependencies\": { \"express\": \"^4.19.2\" },\n  \"devDependencies\": { \"jest\": \"^29.7.0\" },\n  \"peerDependencies\": { \"react\": \">=18.0.0\" }\n}",
    use: "Optimizing Docker container build sizes and publishing plugin libraries.",
    mistake: "Putting runtime dependencies in devDependencies, causing production crashes when dev dependencies are omitted.",
    ira: "dependencies are runtime packages; devDependencies are build/test only; peerDependencies are provided by host application."
  },
  {
    q: "What is Top-Level await and where is it supported?",
    a: "Top-level await allows using the await keyword outside of an async function at the top level of an ES Module.",
    exp: "Supported in ES Modules (.mjs or type: module in package.json), but not supported in CommonJS.",
    code: "// In ESM file:\nimport { connect } from './db.js';\nexport const db = await connect(); // Top-level await!",
    use: "Asynchronous module initialization and dynamic resource loading before exporting.",
    mistake: "Using top-level await in CommonJS (.js without type: module), which throws a SyntaxError.",
    ira: "Top-level await pauses module execution at the top level of ES Modules until promises resolve."
  },
  {
    q: "How does Node.js resolve module paths?",
    a: "If the path starts with '/', './', or '../', it resolves as a file/folder; otherwise it looks in node_modules starting in current directory and walking up to root.",
    exp: "It looks for file.js, file.json, file.node, or directory/package.json or directory/index.js.",
    code: "require('lodash'); // looks in ./node_modules, ../node_modules, ../../node_modules...",
    use: "Understanding module resolution hierarchies and debugging Cannot find module errors.",
    mistake: "Creating circular node_modules symlinks.",
    ira: "Node resolves relative paths directly and non-relative paths by searching node_modules upwards to the filesystem root."
  },
  {
    q: "What are Conditional Exports in package.json?",
    a: "A feature allowing a package to provide different implementations based on environment (import vs require, node vs browser).",
    exp: "Allows a single npm package to support both CommonJS and ES Modules natively (dual-package hazard).",
    code: "{\n  \"exports\": {\n    \"import\": \"./esm/index.js\",\n    \"require\": \"./cjs/index.js\"\n  }\n}",
    use: "Publishing libraries compatible with both legacy CJS projects and modern ESM setups.",
    mistake: "Exporting different stateful singletons in CJS and ESM, creating duplicate memory states.",
    ira: "Conditional exports map different entry points for 'import' (ESM) and 'require' (CommonJS) callers."
  },
  {
    q: "How can you dynamically import an ES Module from CommonJS?",
    a: "Using the dynamic import() function: const mod = await import('esm-module').",
    exp: "While require() cannot load ES Modules synchronously, dynamic import() returns a Promise that loads ESM into CJS.",
    code: "async function loadEsm() {\n  const { default: chalk } = await import('chalk');\n  console.log(chalk.blue('Hello'));\n}",
    use: "Using ESM-only packages (like modern versions of chalk, node-fetch) in legacy CJS applications.",
    mistake: "Using require('esm-pkg') which throws ERR_REQUIRE_ESM.",
    ira: "Use dynamic import('esm-module') to load ES Modules into CommonJS asynchronously."
  },
  {
    q: "What is the SemVer notation ^ (caret) vs ~ (tilde)?",
    a: "^1.2.3 allows minor and patch updates (>=1.2.3 <2.0.0); ~1.2.3 allows only patch updates (>=1.2.3 <1.3.0).",
    exp: "Caret (^) never increments the major version, preventing breaking changes.",
    code: "\"express\": \"^4.18.2\"  // accepts 4.19.0, rejects 5.0.0\n\"express\": \"~4.18.2\"  // accepts 4.18.3, rejects 4.19.0",
    use: "Defining package version tolerance in package.json.",
    mistake: "Using '*' or 'latest' in package.json, which can introduce unvetted breaking changes anytime npm install runs.",
    ira: "^ allows minor and patch updates; ~ allows only patch updates."
  },
  {
    q: "How do you recreate __filename and __dirname in ES Modules?",
    a: "Using import.meta.url with fileURLToPath from the 'url' module and dirname from the 'path' module.",
    exp: "__dirname and __filename are CommonJS globals not present in ESM scope.",
    code: "import { fileURLToPath } from 'url';\nimport { dirname } from 'path';\nconst __filename = fileURLToPath(import.meta.url);\nconst __dirname = dirname(__filename);",
    use: "Building paths relative to the current file in ES Modules.",
    mistake: "Trying to reference bare __dirname in an ES Module, throwing ReferenceError: __dirname is not defined.",
    ira: "Use fileURLToPath(import.meta.url) with path.dirname to recreate __dirname in ES Modules."
  }
], [
  {
    q: "Which keyword is used to load CommonJS modules synchronously?",
    options: ["import", "require", "load", "include"],
    correct: 1,
    exp: "require() is the synchronous CommonJS module loader in Node.js.",
    opts: [
      "Incorrect. import is the ES Module syntax.",
      "Correct! require() loads CommonJS modules.",
      "Incorrect. load is not a JavaScript keyword.",
      "Incorrect. include is not a JavaScript keyword."
    ]
  },
  {
    q: "What is stored in require.cache?",
    options: ["Downloaded npm tarballs", "Cached exports of previously required modules", "Compiled V8 bytecode for all files on disk", "HTTP response headers"],
    correct: 1,
    exp: "require.cache stores the loaded module instances by their absolute filenames.",
    opts: [
      "Incorrect. npm tarballs are in ~/.npm cache.",
      "Correct! Cached module exports are stored in require.cache.",
      "Incorrect. It stores module objects, not full disk bytecode.",
      "Incorrect. It has nothing to do with HTTP."
    ]
  },
  {
    q: "What does the caret (^) mean in \"express\": \"^4.18.2\"?",
    options: ["Only exact version 4.18.2", "Allows patches only (up to 4.18.x)", "Allows minor and patch updates (up to <5.0.0)", "Allows any version including major updates"],
    correct: 2,
    exp: "Caret (^) permits any non-breaking updates within the current major version (minor and patch).",
    opts: [
      "Incorrect. Exact versions have no prefix.",
      "Incorrect. Tilde (~) allows patches only.",
      "Correct! Caret allows minor and patch versions (<5.0.0).",
      "Incorrect. Caret never updates major versions."
    ]
  },
  {
    q: "How does CommonJS handle circular dependencies?",
    options: ["Throws an unhandled CircularDependencyError", "Returns a partially evaluated module.exports object", "Deadlocks the thread indefinitely", "Aborts the process with code 1"],
    correct: 1,
    exp: "CJS returns whatever has been assigned to module.exports so far to break the cycle.",
    opts: [
      "Incorrect. It does not throw an error.",
      "Correct! It returns a partially evaluated object.",
      "Incorrect. It does not deadlock.",
      "Incorrect. It does not abort the process."
    ]
  },
  {
    q: "Which command installs only production dependencies using package-lock.json?",
    options: ["npm run build", "npm ci --omit=dev", "npm update --force", "npm install --all"],
    correct: 1,
    exp: "npm ci installs exact versions from package-lock.json, and --omit=dev skips devDependencies for clean production containers.",
    opts: [
      "Incorrect. npm run build runs scripts.",
      "Correct! npm ci --omit=dev is standard for production builds.",
      "Incorrect. npm update mutates versions.",
      "Incorrect. --all installs everything."
    ]
  },
  {
    q: "Why does bare __dirname throw a ReferenceError in an ES Module?",
    options: ["__dirname was removed in Node.js 18", "__dirname is a CommonJS-only variable not defined in ESM", "ES Modules cannot access the filesystem", "It must be imported from 'fs'"],
    correct: 1,
    exp: "__dirname is injected into CommonJS wrapper functions, but does not exist in ES Module scope (use import.meta.url).",
    opts: [
      "Incorrect. It still exists in CommonJS.",
      "Correct! __dirname is a CJS-only scope variable.",
      "Incorrect. ESM can access filesystem via fs.",
      "Incorrect. It is not an export of 'fs'."
    ]
  }
]);

// 7. node-events-emitter
generateTopicQuestions("node-events-emitter", [
  {
    q: "What is an EventEmitter in Node.js?",
    a: "An EventEmitter is an object from the 'events' module that implements the publish-subscribe (observer) pattern in Node.js.",
    exp: "It allows objects to emit named events that trigger registered callback functions synchronously.",
    code: "const EventEmitter = require('events');\nconst emitter = new EventEmitter();\nemitter.on('user:login', user => console.log('Welcome', user.name));\nemitter.emit('user:login', { name: 'Alice' });",
    use: "Decoupling business logic (e.g. user sign-up triggers welcome email, analytics tracking, and audit logging).",
    mistake: "Assuming event listeners run asynchronously; emitter.emit() executes all listeners synchronously by default.",
    ira: "EventEmitter is Node's pub/sub class that allows objects to emit events and execute registered listener callbacks synchronously."
  },
  {
    q: "What happens if an EventEmitter emits an 'error' event without an 'error' listener?",
    a: "Node.js treats 'error' as a special event: if no listener is registered, it throws an uncaught exception, prints the stack trace, and crashes the process.",
    exp: "Always attach an error handler to EventEmitters and streams to prevent unexpected application crashes.",
    code: "const emitter = new EventEmitter();\n// Mandatory protection:\nemitter.on('error', err => console.error('Caught safely:', err.message));\nemitter.emit('error', new Error('Something failed'));",
    use: "Defensive programming on streams, TCP sockets, and custom event dispatchers.",
    mistake: "Emitting 'error' without having an on('error') listener attached.",
    ira: "An unhandled 'error' event on an EventEmitter causes Node.js to throw an uncaught exception and crash the process."
  },
  {
    q: "What is the difference between emitter.on() and emitter.once()?",
    a: "emitter.on() registers a permanent listener that fires every time the event is emitted; emitter.once() registers a one-time listener that unregisters itself after the first fire.",
    exp: "once() is ideal for lifecycle events that occur only once, like 'connect', 'ready', or 'close'.",
    code: "db.once('connected', () => console.log('Database ready!'));",
    use: "One-time initialization handlers and connection handshake listeners.",
    mistake: "Using on() for one-time events, which retains the listener and causes memory leaks over time.",
    ira: "on() listens permanently; once() fires once and automatically unregisters."
  },
  {
    q: "Why does Node.js log a MaxListenersExceededWarning?",
    a: "By default, an EventEmitter warns when more than 10 listeners are added to a single event to alert developers to potential memory leaks.",
    exp: "Memory leaks occur when listeners are added repeatedly (e.g. inside a request handler) without being removed when the request ends.",
    code: "emitter.setMaxListeners(20); // increases limit, but investigate why first!",
    use: "Detecting dangling event subscriptions in WebSocket servers or streaming proxies.",
    mistake: "Setting setMaxListeners(0) to silence the warning without verifying if listeners are leaking memory.",
    ira: "The MaxListeners warning (default 10) flags memory leaks where event listeners are added repeatedly without cleanup."
  },
  {
    q: "How do you remove an event listener from an EventEmitter?",
    a: "Use emitter.removeListener(event, listener) or emitter.off(event, listener) passing the named function reference.",
    exp: "Anonymous functions cannot be removed with removeListener because the references do not match.",
    code: "function onData(chunk) {}\nemitter.on('data', onData);\nemitter.off('data', onData); // cleaned up!",
    use: "Cleaning up event subscriptions when sockets disconnect or UI components unmount.",
    mistake: "Passing an anonymous arrow function to emitter.off(), which fails to remove the listener.",
    ira: "Use emitter.off(event, handlerFunction) with the exact named function reference to unregister listeners."
  },
  {
    q: "Are EventEmitter listeners called synchronously or asynchronously?",
    a: "Synchronously, in the exact order they were registered.",
    exp: "emitter.emit() iterates through the listener array and calls each function one by one on the current tick before continuing.",
    code: "emitter.on('test', () => console.log('A'));\nemitter.on('test', () => console.log('B'));\nemitter.emit('test');\nconsole.log('C');\n// Output: A -> B -> C",
    use: "Ensuring predictable ordering of events and state mutations.",
    mistake: "Assuming event listeners run in background threads or on the next event loop tick.",
    ira: "EventEmitter listeners execute synchronously in registration order on the current call stack."
  },
  {
    q: "How can you convert an EventEmitter event into a Promise?",
    a: "Use the built-in events.once(emitter, eventName) utility introduced in modern Node.js.",
    exp: "It returns a Promise that resolves with an array of arguments emitted with the event, or rejects if an 'error' event fires first.",
    code: "const { once } = require('events');\nconst [data] = await once(stream, 'readable');",
    use: "Awaiting socket connections, stream endings, or worker messages with async/await syntax.",
    mistake: "Writing manual Promise wrappers with dangling listeners that forget to remove error handlers.",
    ira: "Use events.once(emitter, eventName) to await an event cleanly as a Promise with built-in error rejection."
  },
  {
    q: "What is the 'newListener' event?",
    a: "An internal event emitted by an EventEmitter BEFORE a new listener is added to its internal array.",
    exp: "Useful for allocating resources lazily only when consumers start listening, or validating listener limits.",
    code: "emitter.on('newListener', (event, listener) => {\n  console.log(`New listener registered for: ${event}`);\n});",
    use: "Lazy initialization of background sockets or telemetry feeds.",
    mistake: "Registering a listener inside 'newListener' for the same event, causing infinite recursion.",
    ira: "'newListener' is emitted before an event listener is added, enabling lazy resource allocation."
  },
  {
    q: "What is emitter.prependListener()?",
    a: "Adds a listener to the beginning of the listeners array rather than the end, causing it to execute before other listeners.",
    exp: "Useful when an authorization or tracing listener must intercept and execute before default business handlers.",
    code: "emitter.on('request', () => console.log('Second'));\nemitter.prependListener('request', () => console.log('First!'));",
    use: "Request auditing, security filters, and priority handlers.",
    mistake: "Overusing prependListener, making execution order unpredictable across teams.",
    ira: "prependListener adds the handler to the start of the listeners array so it executes first."
  },
  {
    q: "What is the difference between EventEmitter and RxJS Observables?",
    a: "EventEmitter is a simple imperative pub/sub emitter; Observables provide declarative reactive stream pipelines with operators (map, filter, debounce, retry).",
    exp: "EventEmitter is built into Node.js; RxJS is an external functional reactive programming library.",
    code: "// EventEmitter: emitter.emit('data', 1);\n// Observable: source$.pipe(map(x => x * 2), filter(x => x > 5)).subscribe();",
    use: "Choosing architectural patterns for complex real-time streaming vs standard event dispatching.",
    mistake: "Using RxJS for simple decoupled notifications where native EventEmitter suffices.",
    ira: "EventEmitter is Node's built-in simple pub/sub; Observables are composable reactive streams with transformation operators."
  },
  {
    q: "How can you list all listeners registered for an event?",
    a: "Use emitter.listeners(eventName) or emitter.rawListeners(eventName).",
    exp: "Returns a copy of the array of listener functions registered for the specified event name.",
    code: "const handlers = emitter.listeners('data');\nconsole.log('Count:', handlers.length);",
    use: "Testing, debugging memory leaks, and inspecting registered hooks.",
    mistake: "Directly mutating the returned listeners array; it is a copy.",
    ira: "emitter.listeners(eventName) returns an array of all active callback functions for that event."
  },
  {
    q: "How do custom classes inherit from EventEmitter in modern Node.js?",
    a: "Using ES6 class inheritance: class MyService extends EventEmitter { ... } and calling super() in constructor.",
    exp: "Inheriting gives the class emit(), on(), once(), and off() methods directly on this.",
    code: "class JobQueue extends EventEmitter {\n  add(job) {\n    this.emit('job:added', job);\n  }\n}",
    use: "Designing decoupled domain models and streaming components.",
    mistake: "Forgetting to call super() in the constructor, which causes a ReferenceError when accessing this.",
    ira: "Use ES6 class inheritance with class MyClass extends EventEmitter and call super() in the constructor."
  }
], [
  {
    q: "What happens when an EventEmitter emits an 'error' event with no listener registered?",
    code: "const e = new EventEmitter();\ne.emit('error', new Error('Fail'));",
    options: ["It logs a warning and continues", "Node.js throws an uncaught exception and crashes the process", "It is ignored silently", "It returns false"],
    correct: 1,
    exp: "In Node.js, an unhandled 'error' event throws an uncaught exception, which terminates the application.",
    opts: [
      "Incorrect. It does not just log a warning.",
      "Correct! It throws an uncaught exception and crashes.",
      "Incorrect. Error events are never ignored.",
      "Incorrect. It throws before returning anything."
    ]
  },
  {
    q: "Are event listeners executed synchronously or asynchronously by default?",
    options: ["Asynchronously on nextTick", "Synchronously in registration order", "In random parallel threads", "On the Timers phase"],
    correct: 1,
    exp: "emitter.emit() synchronously invokes all registered listeners in the order they were attached.",
    opts: [
      "Incorrect. They do not wait for nextTick.",
      "Correct! Listeners execute synchronously in registration order.",
      "Incorrect. JavaScript is single-threaded; no parallel threads.",
      "Incorrect. It does not wait for Timers phase."
    ]
  },
  {
    q: "What is the default maximum listener warning threshold on an EventEmitter?",
    options: ["5", "10", "50", "100"],
    correct: 1,
    exp: "The default limit is 10 listeners per event before a MaxListenersExceededWarning is logged.",
    opts: [
      "Incorrect. 5 is too low.",
      "Correct! Default max listeners is 10.",
      "Incorrect. 50 is not default.",
      "Incorrect. 100 is not default."
    ]
  },
  {
    q: "Which method adds an event listener to the BEGINNING of the listeners array?",
    options: ["emitter.unshiftListener()", "emitter.prependListener()", "emitter.pushListener()", "emitter.insertListener()"],
    correct: 1,
    exp: "emitter.prependListener adds the callback to the front so it executes first.",
    opts: [
      "Incorrect. unshiftListener does not exist.",
      "Correct! prependListener adds to the front.",
      "Incorrect. pushListener does not exist.",
      "Incorrect. insertListener does not exist."
    ]
  },
  {
    q: "Which utility converts an EventEmitter event into a Promise in modern Node.js?",
    code: "const { ??? } = require('events');",
    options: ["toPromise", "once", "promisifyEvent", "awaitEvent"],
    correct: 1,
    exp: "events.once(emitter, eventName) returns a Promise that resolves when the event fires.",
    opts: [
      "Incorrect. toPromise is not in events.",
      "Correct! events.once(emitter, 'event') returns a Promise.",
      "Incorrect. promisifyEvent does not exist.",
      "Incorrect. awaitEvent does not exist."
    ]
  },
  {
    q: "Why does emitter.removeListener('data', () => {}) fail to remove the listener?",
    options: ["Arrow functions cannot be used as listeners", "The new arrow function has a different memory reference than the registered one", "removeListener is deprecated", "Events cannot be removed after registration"],
    correct: 1,
    exp: "removeListener matches by reference; a new inline arrow function creates a new reference that doesn't match the original.",
    opts: [
      "Incorrect. Arrow functions can be listeners.",
      "Correct! Functions are compared by reference, so inline functions never match.",
      "Incorrect. removeListener is not deprecated.",
      "Incorrect. Listeners can be removed anytime."
    ]
  }
]);

// 8. node-performance-security
generateTopicQuestions("node-performance-security", [
  {
    q: "How does the Cluster module scale Node.js across multi-core processors?",
    a: "The cluster module spawns multiple worker processes (one per CPU core) that share the same server port via master round-robin connection routing.",
    exp: "Each worker has its own V8 instance, event loop, and memory space, effectively utilizing 100% of available CPU cores.",
    code: "const cluster = require('cluster');\nif (cluster.isPrimary) {\n  for (let i = 0; i < os.cpus().length; i++) cluster.fork();\n} else {\n  http.createServer(...).listen(3000);\n}",
    use: "Scaling high-traffic HTTP APIs to utilize 8, 16, or 64 CPU cores.",
    mistake: "Sharing in-memory global state across clustered workers; workers do not share memory (use Redis instead).",
    ira: "The cluster module forks identical Node.js OS processes sharing the server port to utilize all CPU cores."
  },
  {
    q: "What is the difference between the Cluster module and Worker Threads?",
    a: "Cluster spawns separate OS processes with isolated memory; Worker Threads spawn multiple threads inside the SAME process sharing memory.",
    exp: "Use Cluster for multi-process HTTP scaling; use Worker Threads for heavy CPU-bound computation sharing memory buffers.",
    code: "// Cluster: separate process, isolated memory, message IPC\n// Worker Threads: same process, SharedArrayBuffer memory",
    use: "Cluster for web traffic; Worker Threads for image rendering, crypto hashing, video transcoding.",
    mistake: "Using Worker Threads to handle standard HTTP requests, which adds unnecessary complexity without I/O gain.",
    ira: "Cluster spawns separate processes for web scaling; Worker Threads run inside one process for CPU-bound computations."
  },
  {
    q: "What is a Memory Leak in Node.js and what are its common causes?",
    a: "A memory leak occurs when objects are no longer needed by the application but remain reachable from the GC root, preventing V8 from freeing them.",
    exp: "Common causes: Unbounded global caches/maps without eviction, dangling event listeners, unclosed database sockets, and closures capturing large scopes.",
    code: "// Leak example:\nconst cache = [];\nsetInterval(() => cache.push(Buffer.alloc(1024 * 1024)), 100);",
    use: "Diagnosing process memory climbing continuously until OOM crash.",
    mistake: "Assuming garbage collection cleans up objects still referenced in an array or map.",
    ira: "Memory leaks occur when unreachable objects retain references; common causes are unbounded caches and dangling listeners."
  },
  {
    q: "How do you inspect and take Heap Snapshots in Node.js?",
    a: "Start Node with the --inspect flag and connect Chrome DevTools (chrome://inspect), or use the v8.getHeapSnapshot() API.",
    exp: "Heap snapshots show object constructor counts, retained sizes, and allocation paths from GC roots.",
    code: "const v8 = require('v8');\nconst fs = require('fs');\nconst snapshot = v8.getHeapSnapshot();\nsnapshot.pipe(fs.createWriteStream('heap.heapsnapshot'));",
    use: "Pinpointing the exact class or array holding leaked memory in production.",
    mistake: "Taking continuous heap snapshots in production, which pauses the process during snapshot capture.",
    ira: "Use node --inspect with Chrome DevTools or v8.getHeapSnapshot() to compare memory allocations."
  },
  {
    q: "What is Regular Expression Denial of Service (ReDoS)?",
    a: "An algorithmic complexity attack where a vulnerable regex exhibits catastrophic exponential backtracking on specially crafted inputs, freezing the event loop.",
    exp: "Regexes with nested quantifiers (e.g. (a+)+b) can take hours to evaluate on inputs like 'aaaaaa...X', blocking the single thread at 100% CPU.",
    code: "// Vulnerable: /(a+)+b/\n// Attacker input: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaa!' (freezes thread for minutes!)",
    use: "Sanitizing user input validators and auditing regex patterns.",
    mistake: "Using complex unvetted regexes from the internet to validate email addresses or markdown.",
    ira: "ReDoS is an attack where nested regex quantifiers trigger exponential backtracking, freezing the single JavaScript thread."
  },
  {
    q: "What is Prototype Pollution and how do you prevent it?",
    a: "A vulnerability where an attacker injects properties into Object.prototype via recursive object merges, affecting all objects in the application.",
    exp: "Prevent it by rejecting keys like '__proto__', 'constructor', and 'prototype', or using Map / Object.create(null).",
    code: "function safeMerge(target, source) {\n  for (const key of Object.keys(source)) {\n    if (key === '__proto__' || key === 'constructor') continue;\n    target[key] = source[key];\n  }\n}",
    use: "Protecting JSON merge endpoints, config loaders, and user preference parsers.",
    mistake: "Using naive deepMerge functions without property name sanitization.",
    ira: "Prototype pollution modifies Object.prototype via __proto__; prevent by rejecting __proto__ keys or using Object.create(null)."
  },
  {
    q: "What is Helmet middleware and what does it do?",
    a: "Helmet is security middleware that sets essential HTTP response headers to defend against well-known web attack vectors.",
    exp: "It sets Content-Security-Policy, Strict-Transport-Security (HSTS), X-Frame-Options (clickjacking), X-Content-Type-Options (MIME sniffing), and removes X-Powered-By.",
    code: "const helmet = require('helmet');\napp.use(helmet());",
    use: "Standard security hardening for all production Express/Node.js web services.",
    mistake: "Leaving 'X-Powered-By: Express' visible, advertising server software versions to scanners.",
    ira: "Helmet sets secure HTTP headers (CSP, HSTS, X-Frame-Options) and removes headers leaking server info."
  },
  {
    q: "How does Rate Limiting protect Node.js applications?",
    a: "Rate limiting restricts the number of requests a client can make in a given timeframe (e.g. 100 requests per 15 minutes per IP).",
    exp: "It defends against brute-force login attacks, credential stuffing, scraping, and DoS attacks by returning 429 Too Many Requests.",
    code: "const rateLimit = require('express-rate-limit');\napp.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));",
    use: "Protecting public authentication, search, and payment endpoints.",
    mistake: "Storing rate limit counters in local process memory in a clustered environment; use Redis for shared counters.",
    ira: "Rate limiting caps requests per client to defend against DoS, scraping, and brute-force attacks with HTTP 429."
  },
  {
    q: "What is the difference between RSS and Heap Memory in process.memoryUsage()?",
    a: "rss (Resident Set Size) is the total OS RAM occupied by the process; heapUsed is the memory actually used by V8 JavaScript objects.",
    exp: "rss includes the V8 heap, C++ bindings, Libuv thread pool memory, buffers, and code segments.",
    code: "const mem = process.memoryUsage();\nconsole.log('Heap Used MB:', mem.heapUsed / 1e6);\nconsole.log('Total RSS MB:', mem.rss / 1e6);",
    use: "Configuring Kubernetes container memory limits (request/limit).",
    mistake: "Assuming heapUsed is the total process memory; external Buffers and C++ libraries live in RSS outside the heap.",
    ira: "heapUsed is active V8 JavaScript memory; RSS is the entire OS memory occupied by the process including C++ and Buffers."
  },
  {
    q: "What is SharedArrayBuffer in Worker Threads?",
    a: "A binary buffer that allows multiple Worker Threads to read and write the exact same shared memory region without copying data.",
    exp: "Coordinated using the Atomics API (Atomics.load, Atomics.store, Atomics.wait) to prevent race conditions.",
    code: "const sab = new SharedArrayBuffer(1024);\nconst view = new Int32Array(sab);\nAtomics.store(view, 0, 42);",
    use: "Zero-copy high-performance data processing across worker threads.",
    mistake: "Mutating SharedArrayBuffer without Atomics, causing data corruption and thread race conditions.",
    ira: "SharedArrayBuffer enables zero-copy shared memory between Worker Threads, coordinated using Atomics."
  },
  {
    q: "How do you prevent SQL / NoSQL Injection in Node.js?",
    a: "Always use parameterized queries for SQL, and avoid passing raw user-supplied objects directly to MongoDB find/update queries.",
    exp: "Parameterized queries separate the query structure from the data, preventing attackers from injecting SQL clauses or Mongo operators like {$gt: ''}.",
    code: "// SQL Safe: db.query('SELECT * FROM users WHERE id = $1', [id]);\n// Mongo Safe: db.users.find({ username: String(req.body.user) });",
    use: "Defending database layers against authentication bypass and data theft.",
    mistake: "Concatenating user input into query strings: `SELECT * FROM users WHERE id = '${id}'`.",
    ira: "Use parameterized queries for SQL and validate types (prevent operator injection) for MongoDB."
  },
  {
    q: "What is the purpose of the --max-old-space-size Node.js flag?",
    a: "It configures the maximum heap memory limit (in megabytes) allocated to V8 before triggering garbage collection or OOM termination.",
    exp: "On 64-bit systems, default heap limit was traditionally ~1.4GB - 2GB. You can increase it for memory-heavy ETL jobs.",
    code: "node --max-old-space-size=4096 app.js # Allocates 4GB heap",
    use: "Batch data processing, in-memory caching, and memory-heavy build pipelines.",
    mistake: "Increasing heap size to mask a memory leak instead of diagnosing and fixing the root cause.",
    ira: "--max-old-space-size sets V8's maximum heap memory limit in MB to prevent early OOM on heavy tasks."
  }
], [
  {
    q: "How does the Cluster module communicate between master and worker processes?",
    options: ["Shared OS heap memory", "IPC (Inter-Process Communication) channels", "Raw TCP file streams", "Local SQLite database"],
    correct: 1,
    exp: "Cluster workers communicate with the primary process via built-in IPC message channels.",
    opts: [
      "Incorrect. Processes have separate isolated memory.",
      "Correct! Cluster uses IPC channels for message passing.",
      "Incorrect. It does not use raw TCP files.",
      "Incorrect. It does not use an SQLite database."
    ]
  },
  {
    q: "What security vulnerability is caused by catastrophic backtracking in regular expressions?",
    options: ["XSS", "ReDoS", "CSRF", "SSRF"],
    correct: 1,
    exp: "ReDoS (Regular Expression Denial of Service) freezes the single thread by exponential backtracking.",
    opts: [
      "Incorrect. XSS is cross-site scripting.",
      "Correct! ReDoS is regular expression denial of service.",
      "Incorrect. CSRF is request forgery.",
      "Incorrect. SSRF is server-side request forgery."
    ]
  },
  {
    q: "Which object in process.memoryUsage() measures total memory allocated by the operating system for the process?",
    options: ["heapUsed", "heapTotal", "rss", "external"],
    correct: 2,
    exp: "rss (Resident Set Size) is the full memory occupied in OS RAM.",
    opts: [
      "Incorrect. heapUsed is active V8 memory.",
      "Incorrect. heapTotal is total allocated V8 heap.",
      "Correct! rss is the total resident set size allocated by the OS.",
      "Incorrect. external is C++ bound memory like Buffers."
    ]
  },
  {
    q: "What does Helmet middleware do in Express/Node.js apps?",
    options: ["Encrypts the database", "Sets security HTTP response headers and hides server signatures", "Implements automated clustering", "Compresses images with zlib"],
    correct: 1,
    exp: "Helmet configures security headers (CSP, HSTS, X-Frame-Options) to harden the app against common attacks.",
    opts: [
      "Incorrect. Helmet is HTTP header middleware.",
      "Correct! Sets security response headers and removes revealing signatures.",
      "Incorrect. Cluster handles multi-process scaling.",
      "Incorrect. Helmet is not an image compressor."
    ]
  },
  {
    q: "How can Worker Threads share memory without copying data across threads?",
    options: ["SharedArrayBuffer", "GlobalBuffer", "CrossThreadObject", "MemoryPipe"],
    correct: 0,
    exp: "SharedArrayBuffer allows multiple threads to access and mutate the same physical memory concurrently.",
    opts: [
      "Correct! SharedArrayBuffer enables zero-copy shared memory.",
      "Incorrect. GlobalBuffer does not exist.",
      "Incorrect. CrossThreadObject is not an API.",
      "Incorrect. MemoryPipe is not an API."
    ]
  },
  {
    q: "What flag increases V8's heap memory allocation limit to 4GB?",
    options: ["--v8-memory=4GB", "--max-old-space-size=4096", "--heap-limit=4000", "--enable-big-heap"],
    correct: 1,
    exp: "--max-old-space-size=4096 sets the V8 old generation heap limit to 4096 MB (4 GB).",
    opts: [
      "Incorrect. Syntax is invalid.",
      "Correct! --max-old-space-size=4096 sets the limit in MB.",
      "Incorrect. --heap-limit does not exist.",
      "Incorrect. --enable-big-heap does not exist."
    ]
  }
]);

// Write out data/backend/node-study.js
const nodeJsContent = `/* Developer Interview Master — Node.js Study Dataset
 * Complete Topic Roadmaps, Theory Guides, Learning Questions (What/Why/How), and Quizzes.
 */

window.NODE_TOPICS = ${JSON.stringify(nodeTopics, null, 2)};
window.NODE_TOPIC_THEORY = ${JSON.stringify(nodeTheory, null, 2)};
window.NODE_LEARNING_QUESTIONS = ${JSON.stringify(fullNodeQuestions, null, 2)};
window.NODE_QUIZ_QUESTIONS = ${JSON.stringify(fullNodeQuizzes, null, 2)};

// Register into Global Registry if present
if (window.ALL_TRACKS) {
  window.ALL_TRACKS.nodejs = {
    topics: window.NODE_TOPICS,
    theory: window.NODE_TOPIC_THEORY,
    learningQuestions: window.NODE_LEARNING_QUESTIONS,
    quizQuestions: window.NODE_QUIZ_QUESTIONS
  };
}
`;

fs.writeFileSync(path.join(outDir, 'node-study.js'), nodeJsContent, 'utf8');
console.log(`✓ Generated node-study.js (${fullNodeQuestions.length} Learning Qs, ${fullNodeQuizzes.length} Quizzes across 8 Topics)`);

