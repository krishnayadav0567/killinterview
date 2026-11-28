const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

// Test 1: Validate 180 Backend practice questions catalog
test("backend questions catalog contains exactly 180 questions with 60 in Node.js, 60 in SQL, and 60 in MongoDB", () => {
  const filePath = path.join(__dirname, "..", "data", "backend", "practice-questions.js");
  assert.ok(fs.existsSync(filePath), "practice-questions.js exists in data/backend");

  const code = fs.readFileSync(filePath, "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox);

  const questions = sandbox.window.BACKEND_PRACTICE_QUESTIONS;
  assert.ok(Array.isArray(questions), "Questions is an array");
  assert.equal(questions.length, 180, "Catalog has exactly 180 questions");

  // Section breakdown
  const nodeQs = questions.filter(q => q.section === "node");
  const sqlQs = questions.filter(q => q.section === "sql");
  const mongoQs = questions.filter(q => q.section === "mongodb");

  assert.equal(nodeQs.length, 60, "Node.js section has exactly 60 questions");
  assert.equal(sqlQs.length, 60, "SQL section has exactly 60 questions");
  assert.equal(mongoQs.length, 60, "MongoDB section has exactly 60 questions");

  // Level breakdown per section (20 Jr, 20 Mid, 20 Sr)
  ["node", "sql", "mongodb"].forEach(section => {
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
  });
});

// Test 2: Validate Backend Storage Engine
test("backend storage engine handles drafts, submissions, progress tracking, and statistics", async () => {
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
    console: { log: () => {}, warn: () => {}, error: () => {} }
  };

  const storageCode = fs.readFileSync(path.join(__dirname, "..", "js", "backend-storage.js"), "utf8");
  vm.runInNewContext(storageCode, context);
  const storage = context.window.DIMBackendStorage;

  assert.ok(storage, "DIMBackendStorage is exposed on window");

  // Save draft
  storage.saveDraft("node-jr-01", { code: "console.log('hello');" });
  const draftProg = storage.getQuestionProgress("node-jr-01");
  assert.equal(draftProg.status, "in-progress");
  assert.equal(draftProg.draft.code, "console.log('hello');");
  assert.equal(draftProg.isAccepted, false);

  // Record failed submission
  const failedRecord = await storage.recordSubmission(
    { id: "node-jr-01", level: "junior", category: "Node.js", section: "node" },
    { code: "fail" },
    [{ id: "tc-1", passed: false, message: "Missing function" }],
    false
  );
  assert.equal(failedRecord.isAccepted, false);
  const failedProg = storage.getQuestionProgress("node-jr-01");
  assert.equal(failedProg.status, "in-progress");
  assert.equal(failedProg.isAccepted, false);
  assert.equal(failedProg.attemptCount, 1);

  // Record accepted submission
  const acceptedRecord = await storage.recordSubmission(
    { id: "node-jr-01", level: "junior", category: "Node.js", section: "node" },
    { code: "function solve() { return true; }" },
    [{ id: "tc-1", passed: true, message: "Passed" }],
    true
  );
  assert.equal(acceptedRecord.isAccepted, true);
  const acceptedProg = storage.getQuestionProgress("node-jr-01");
  assert.equal(acceptedProg.status, "completed");
  assert.equal(acceptedProg.isAccepted, true);
  assert.ok(acceptedProg.completedAt);

  // Submissions history
  const history = storage.getSubmissionsForQuestion("node-jr-01");
  assert.equal(history.length, 2, "Historical submissions recorded");
  assert.equal(history[0].isAccepted, true, "Most recent submission is accepted");

  // Test statistics calculation
  const mockQuestions = [
    { id: "node-jr-01", level: "junior", section: "node" },
    { id: "sql-jr-01", level: "junior", section: "sql" },
    { id: "mongo-jr-01", level: "junior", section: "mongodb" }
  ];
  const stats = storage.getStats(mockQuestions);
  assert.equal(stats.total, 3);
  assert.equal(stats.solvedCount, 1);
  assert.equal(stats.percentage, 33);
  assert.equal(stats.sections.node.solved, 1);
});

// Test 3: Validate Study Datasets for Node.js, SQL, and MongoDB
test("study datasets for Node.js, SQL, and MongoDB are fully populated with theory, questions, and quizzes", () => {
  const sandbox = { window: {} };

  // Load study files
  const nodeCode = fs.readFileSync(path.join(__dirname, "..", "data", "backend", "node-study.js"), "utf8");
  const sqlCode = fs.readFileSync(path.join(__dirname, "..", "data", "backend", "sql-study.js"), "utf8");
  const mongoCode = fs.readFileSync(path.join(__dirname, "..", "data", "backend", "mongo-study.js"), "utf8");

  vm.runInNewContext(nodeCode, sandbox);
  vm.runInNewContext(sqlCode, sandbox);
  vm.runInNewContext(mongoCode, sandbox);

  // 1. Node.js Verification
  assert.ok(Array.isArray(sandbox.window.NODE_TOPICS), "NODE_TOPICS is an array");
  assert.equal(sandbox.window.NODE_TOPICS.length, 8, "8 Node.js topics");
  assert.ok(sandbox.window.NODE_LEARNING_QUESTIONS.length >= 80, "At least 80 Node learning questions");
  assert.ok(sandbox.window.NODE_QUIZ_QUESTIONS.length >= 40, "At least 40 Node quiz questions");

  // 2. SQL Verification
  assert.ok(Array.isArray(sandbox.window.SQL_TOPICS), "SQL_TOPICS is an array");
  assert.equal(sandbox.window.SQL_TOPICS.length, 8, "8 SQL topics");
  assert.ok(sandbox.window.SQL_LEARNING_QUESTIONS.length >= 80, "At least 80 SQL learning questions");
  assert.ok(sandbox.window.SQL_QUIZ_QUESTIONS.length >= 40, "At least 40 SQL quiz questions");

  // 3. MongoDB Verification
  assert.ok(Array.isArray(sandbox.window.MONGO_TOPICS), "MONGO_TOPICS is an array");
  assert.equal(sandbox.window.MONGO_TOPICS.length, 8, "8 MongoDB topics");
  assert.ok(sandbox.window.MONGO_LEARNING_QUESTIONS.length >= 80, "At least 80 MongoDB learning questions");
  assert.ok(sandbox.window.MONGO_QUIZ_QUESTIONS.length >= 40, "At least 40 MongoDB quiz questions");

  // Verify theory structures
  [
    sandbox.window.NODE_TOPIC_THEORY,
    sandbox.window.SQL_TOPIC_THEORY,
    sandbox.window.MONGO_TOPIC_THEORY
  ].forEach(theoryMap => {
    assert.ok(typeof theoryMap === "object", "Theory is an object");
    Object.entries(theoryMap).forEach(([tid, theory]) => {
      assert.ok(theory.introduction && theory.introduction.length > 20, `Theory intro too short for ${tid}`);
      assert.ok(Array.isArray(theory.sections) && theory.sections.length >= 2, `Theory sections missing for ${tid}`);
      assert.ok(Array.isArray(theory.takeaways) && theory.takeaways.length >= 2, `Takeaways missing for ${tid}`);
    });
  });
});
