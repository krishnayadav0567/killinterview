const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

// Test 1: Validate 180 questions catalog schema and breakdown
test("frontend questions catalog contains exactly 180 questions with 60 in HTML, 60 in CSS, and 60 in React", () => {
  const filePath = path.join(__dirname, "..", "data", "frontend", "practice-questions.js");
  assert.ok(fs.existsSync(filePath), "practice-questions.js file exists");

  const code = fs.readFileSync(filePath, "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox);

  const questions = sandbox.window.FRONTEND_PRACTICE_QUESTIONS;
  assert.ok(Array.isArray(questions), "Questions is an array");
  assert.equal(questions.length, 180, "Catalog has exactly 180 questions");

  // Section breakdown
  const htmlQs = questions.filter(q => q.section === "html");
  const cssQs = questions.filter(q => q.section === "css");
  const reactQs = questions.filter(q => q.section === "react");

  assert.equal(htmlQs.length, 60, "HTML section has exactly 60 questions");
  assert.equal(cssQs.length, 60, "CSS section has exactly 60 questions");
  assert.equal(reactQs.length, 60, "React section has exactly 60 questions");

  // Level breakdown per section (20 Jr, 20 Mid, 20 Sr)
  ["html", "css", "react"].forEach(section => {
    const list = questions.filter(q => q.section === section);
    const jrs = list.filter(q => q.level === "junior");
    const mids = list.filter(q => q.level === "mid");
    const srs = list.filter(q => q.level === "senior");

    assert.equal(jrs.length, 20, `${section} has 20 Junior questions`);
    assert.equal(mids.length, 20, `${section} has 20 Mid-level questions`);
    assert.equal(srs.length, 20, `${section} has 20 Senior questions`);
  });

  // Unique IDs and valid schemas
  const seenIds = new Set();
  questions.forEach((q, index) => {
    assert.ok(q.id, `Question at index ${index} must have an id`);
    assert.ok(!seenIds.has(q.id), `Duplicate question id found: ${q.id}`);
    seenIds.add(q.id);

    assert.equal(q.number, index + 1, `Question ${q.id} number must match 1-based index`);
    assert.ok(q.title && q.title.trim().length > 0, `Question ${q.id} must have a title`);
    assert.ok(q.prompt && q.prompt.trim().length > 0, `Question ${q.id} must have a prompt`);
    assert.ok(Array.isArray(q.requirements) && q.requirements.length > 0, `Question ${q.id} must have requirements`);
    assert.ok(q.starterCode && typeof q.starterCode === "object", `Question ${q.id} must have starterCode object`);
    assert.ok(Array.isArray(q.testCases) && q.testCases.length > 0, `Question ${q.id} must have testCases array`);

    // Verify testCases string format is evaluatable
    q.testCases.forEach((tc, tcIdx) => {
      assert.ok(tc.id, `Test case ${tcIdx} in ${q.id} must have an id`);
      assert.ok(tc.description, `Test case ${tcIdx} in ${q.id} must have a description`);
      assert.ok(typeof tc.test === "string" && tc.test.includes("function"), `Test case ${tcIdx} in ${q.id} must be a test function`);
    });
  });
});

// Test 2: Validate Frontend Storage Engine
test("frontend storage engine handles drafts, submissions, progress tracking, and statistics", async () => {
  const values = new Map();
  const window = {
    localStorage: {
      getItem: (key) => values.get(key) || null,
      setItem: (key, value) => values.set(key, String(value)),
      removeItem: (key) => values.delete(key)
    },
    dispatchEvent: () => true
  };

  const context = {
    window,
    CustomEvent: class CustomEvent { constructor(type, init) { this.type = type; this.detail = init?.detail; } },
    console: { log: () => {}, warn: () => {}, error: () => {} },
    fetch: async () => ({ ok: true, json: async () => ({ success: true, submissionId: "test-sub-123" }) })
  };

  const storageCode = fs.readFileSync(path.join(__dirname, "..", "js", "frontend-storage.js"), "utf8");
  vm.runInNewContext(storageCode, context);
  const storage = context.window.DIMFrontendStorage;

  assert.ok(storage, "DIMFrontendStorage is exposed on window");

  // Save draft
  storage.saveDraft("html-jr-01", { html: "<div>Draft</div>", css: "body {}", js: "console.log();" });
  const draftProg = storage.getQuestionProgress("html-jr-01");
  assert.equal(draftProg.status, "in-progress");
  assert.equal(draftProg.draft.html, "<div>Draft</div>");
  assert.equal(draftProg.isAccepted, false);

  // Record failed submission
  const failedRecord = await storage.recordSubmission(
    { id: "html-jr-01", level: "junior", category: "HTML" },
    { html: "<div>Failed code</div>", css: "", js: "" },
    [{ id: "tc-1", passed: false, message: "Element missing" }],
    false
  );
  assert.equal(failedRecord.isAccepted, false);
  const failedProg = storage.getQuestionProgress("html-jr-01");
  assert.equal(failedProg.status, "in-progress");
  assert.equal(failedProg.isAccepted, false);
  assert.equal(failedProg.attemptCount, 1);

  // Record accepted submission
  const acceptedRecord = await storage.recordSubmission(
    { id: "html-jr-01", level: "junior", category: "HTML" },
    { html: "<article class='blog-post'>Accepted</article>", css: "", js: "" },
    [{ id: "tc-1", passed: true, message: "Passed" }],
    true
  );
  assert.equal(acceptedRecord.isAccepted, true);
  const acceptedProg = storage.getQuestionProgress("html-jr-01");
  assert.equal(acceptedProg.status, "completed");
  assert.equal(acceptedProg.isAccepted, true);
  assert.ok(acceptedProg.completedAt);

  // Submissions history
  const history = storage.getSubmissionsForQuestion("html-jr-01");
  assert.equal(history.length, 2, "Historical submissions recorded");
  assert.equal(history[0].isAccepted, true, "Most recent submission is accepted");

  // Test statistics calculation
  const mockQuestions = [
    { id: "html-jr-01", level: "junior", category: "HTML" },
    { id: "css-jr-01", level: "junior", category: "CSS" },
    { id: "react-jr-01", level: "junior", category: "React" }
  ];
  const stats = storage.getStats(mockQuestions);
  assert.equal(stats.total, 3);
  assert.equal(stats.solvedCount, 1);
  assert.equal(stats.percentage, 33);
  assert.equal(stats.levels.junior.solved, 1);
});

// Test 3: Validate Netlify Serverless Function
test("netlify frontend-submit function handles CORS preflight, validation, and submission payloads", async () => {
  const handlerPath = path.join(__dirname, "..", "netlify", "functions", "frontend-submit.js");
  assert.ok(fs.existsSync(handlerPath), "frontend-submit.js exists in netlify/functions");

  const { handler } = require(handlerPath);

  // 1. OPTIONS CORS Preflight
  const optRes = await handler({ httpMethod: "OPTIONS" }, {});
  assert.equal(optRes.statusCode, 204);
  assert.equal(optRes.headers["Access-Control-Allow-Origin"], "*");

  // 2. Reject non-POST
  const getRes = await handler({ httpMethod: "GET" }, {});
  assert.equal(getRes.statusCode, 405);

  // 3. Reject missing questionId
  const badPostRes = await handler({
    httpMethod: "POST",
    body: JSON.stringify({})
  }, {});
  assert.equal(badPostRes.statusCode, 400);

  // 4. Accept valid submission payload
  const validRes = await handler({
    httpMethod: "POST",
    body: JSON.stringify({
      questionId: "react-jr-01",
      level: "junior",
      category: "React",
      code: { js: "function Counter() {}" },
      testResults: [{ id: "tc-1", passed: true, message: "OK" }],
      isAccepted: true,
      userId: "user_test_456"
    })
  }, {});

  assert.equal(validRes.statusCode, 200);
  const data = JSON.parse(validRes.body);
  assert.equal(data.success, true);
  assert.ok(data.submissionId.startsWith("fe-sub-"));
  assert.equal(data.isAccepted, true);
  assert.equal(data.passCount, 1);
});
