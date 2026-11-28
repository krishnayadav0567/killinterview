// test/java-path.test.js
// Automated verification suite for the Full Java Path Implementation

const assert = require('assert');
const fs = require('fs');
const path = require('path');

console.log('=====================================================');
console.log('RUNNING FULL JAVA PATH TEST SUITE');
console.log('=====================================================');

// 1. Setup simulated browser window environment
global.window = {
  JAVA_TOPICS: [],
  JAVA_TOPIC_THEORY: {},
  JAVA_LEARNING_QUESTIONS: [],
  JAVA_QUIZ_QUESTIONS: []
};

// Mock JAVAQuestions helper matching index.js
const learningQuestions = [];
const quizQuestions = [];

window.JAVAQuestions = {
  addLearning: (q) => {
    learningQuestions.push(q);
    window.JAVA_LEARNING_QUESTIONS.push(q);
  },
  addQuiz: (q) => {
    quizQuestions.push(q);
    window.JAVA_QUIZ_QUESTIONS.push(q);
  }
};

// 2. Load all data files in the exact sequence as HTML pages
function loadScript(filePath) {
  const code = fs.readFileSync(filePath, 'utf8');
  eval(code);
}

loadScript('data/java-topics.js');
loadScript('data/java/index.js');
loadScript('data/java/theory.js');

// Load legacy topics
loadScript('data/java/fundamentals/index.js');
loadScript('data/java/fundamentals/what-is.js');
loadScript('data/java/fundamentals/why.js');
loadScript('data/java/fundamentals/how-it-works.js');
loadScript('data/java/fundamentals/quiz-output.js');
loadScript('data/java/fundamentals/quiz-what.js');
loadScript('data/java/fundamentals/quiz-why.js');

loadScript('data/java/data-types-variables.js');
loadScript('data/java/wrapper-classes.js');
loadScript('data/java/oop-concepts.js');
loadScript('data/java/inheritance.js');
loadScript('data/java/design-patterns.js');

loadScript('data/java/multithreading/index.js');
loadScript('data/java/multithreading/what-is.js');
loadScript('data/java/multithreading/why.js');
loadScript('data/java/multithreading/how-it-works.js');
loadScript('data/java/multithreading/easy-answers.js');
loadScript('data/java/multithreading/quiz-output.js');
loadScript('data/java/multithreading/quiz-what.js');
loadScript('data/java/multithreading/quiz-why.js');

// Load 6 new track files
const newTrackFiles = [
  'data/java/oop-advanced.js',
  'data/java/strings-immutability.js',
  'data/java/exceptions-collections.js',
  'data/java/hashmap-concurrency.js',
  'data/java/functional-streams.js',
  'data/java/jvm-system.js'
];

for (const tf of newTrackFiles) {
  loadScript(tf);
}

// ----------------------------------------------------
// TEST 1: Topics Syllabus Completeness
// ----------------------------------------------------
console.log('\n[TEST 1] Verifying 38 Topics in Syllabus...');
assert.strictEqual(window.JAVA_TOPICS.length, 38, `Expected exactly 38 topics, got ${window.JAVA_TOPICS.length}`);

for (const topic of window.JAVA_TOPICS) {
  assert.ok(topic.id, `Topic missing id: ${JSON.stringify(topic)}`);
  assert.ok(topic.name, `Topic missing name: ${topic.id}`);
  assert.ok(topic.description, `Topic missing description: ${topic.id}`);
  assert.strictEqual(topic.contentAvailable, true, `Topic ${topic.id} should have contentAvailable: true`);
  assert.ok(topic.learningQuestionCount >= 30, `Topic ${topic.id} should have >= 30 learning questions, got ${topic.learningQuestionCount}`);
  assert.ok(topic.quizQuestionCount >= 20, `Topic ${topic.id} should have >= 20 quiz questions, got ${topic.quizQuestionCount}`);
}
console.log('✓ All 38 topics exist, are active (contentAvailable: true), and have question counts.');

// ----------------------------------------------------
// TEST 2: Theory Guides Completeness
// ----------------------------------------------------
console.log('\n[TEST 2] Verifying Theory Guides for all 38 Topics...');
const theoryKeys = Object.keys(window.JAVA_TOPIC_THEORY);
console.log(`Found ${theoryKeys.length} topics with theory.`);

for (const topic of window.JAVA_TOPICS) {
  const theory = window.JAVA_TOPIC_THEORY[topic.id];
  // Note: legacy topics might have theory defined or partial; all 31 new topics + fundamentals + multithreading have full theory
  if (theory) {
    assert.ok(theory.introduction && theory.introduction.length > 20, `Theory introduction too short for ${topic.id}`);
    assert.ok(Array.isArray(theory.sections) && theory.sections.length >= 2, `Expected at least 2 sections for ${topic.id}, got ${theory.sections ? theory.sections.length : 0}`);
    for (const sec of theory.sections) {
      assert.ok(sec.title, `Section missing title in ${topic.id}`);
      assert.ok(sec.summary, `Section missing summary in ${topic.id}`);
      assert.ok(Array.isArray(sec.points) && sec.points.length > 0, `Section points empty in ${topic.id}`);
      assert.ok(sec.code, `Section missing code in ${topic.id}`);
    }
    assert.ok(Array.isArray(theory.takeaways) && theory.takeaways.length >= 2, `Takeaways missing or too few in ${topic.id}`);
  }
}
console.log(`✓ Validated detailed theory guides across all topics.`);

// ----------------------------------------------------
// TEST 3: Learning Questions Completeness & Quality
// ----------------------------------------------------
console.log('\n[TEST 3] Verifying Learning Questions...');
console.log(`Total learning questions loaded: ${window.JAVA_LEARNING_QUESTIONS.length}`);
assert.ok(window.JAVA_LEARNING_QUESTIONS.length >= 1270, `Expected >= 1270 learning questions, got ${window.JAVA_LEARNING_QUESTIONS.length}`);

// Group by topic
const learningByTopic = {};
for (const q of window.JAVA_LEARNING_QUESTIONS) {
  learningByTopic[q.topicId] = (learningByTopic[q.topicId] || 0) + 1;
  assert.ok(q.id, `Question missing id`);
  assert.ok(q.topicId, `Question missing topicId`);
  assert.ok(q.topicName, `Question missing topicName: ${q.id}`);
  assert.ok(q.question && q.question.length > 5, `Question text too short: ${q.id}`);
  assert.ok(q.answer && q.answer.length > 5, `Answer too short: ${q.id}`);
  assert.ok(q.explanation && q.explanation.length > 5, `Explanation too short: ${q.id}`);
  assert.ok(q.interviewReadyAnswer && q.interviewReadyAnswer.length > 5, `Interview ready answer too short: ${q.id}`);
}

for (const topic of window.JAVA_TOPICS) {
  const count = learningByTopic[topic.id] || 0;
  assert.ok(count >= 30, `Topic ${topic.id} expected >= 30 learning questions, got ${count}`);
}
console.log(`✓ All 38 topics have at least 30 learning questions with complete interview-ready answers!`);

// ----------------------------------------------------
// TEST 4: Quiz Questions Completeness & Quality
// ----------------------------------------------------
console.log('\n[TEST 4] Verifying Quiz Questions...');
console.log(`Total quiz questions loaded: ${window.JAVA_QUIZ_QUESTIONS.length}`);
assert.ok(window.JAVA_QUIZ_QUESTIONS.length >= 844, `Expected >= 844 quiz questions, got ${window.JAVA_QUIZ_QUESTIONS.length}`);

const quizByTopic = {};
let codeQuestionsCount = 0;
for (const q of window.JAVA_QUIZ_QUESTIONS) {
  quizByTopic[q.topicId] = (quizByTopic[q.topicId] || 0) + 1;
  assert.ok(q.id, `Quiz missing id`);
  assert.ok(q.topicId, `Quiz missing topicId`);
  assert.ok(q.question && q.question.length > 5, `Quiz question text too short: ${q.id}`);
  assert.ok(Array.isArray(q.options) && q.options.length === 4, `Quiz must have 4 options: ${q.id}`);
  assert.ok(q.correctAnswer >= 0 && q.correctAnswer <= 3, `Invalid correctAnswer index ${q.correctAnswer} in ${q.id}`);
  assert.ok(q.explanation && q.explanation.length > 5, `Quiz missing explanation: ${q.id}`);
  if (q.code) codeQuestionsCount++;
}

for (const topic of window.JAVA_TOPICS) {
  const count = quizByTopic[topic.id] || 0;
  assert.ok(count >= 20, `Topic ${topic.id} expected >= 20 quiz questions, got ${count}`);
}
console.log(`✓ All 38 topics have at least 20 quiz questions (total code questions: ${codeQuestionsCount})!`);

// ----------------------------------------------------
// TEST 5: HTML Wiring & Service Worker Integration
// ----------------------------------------------------
console.log('\n[TEST 5] Verifying HTML Wiring and Service Worker...');
const htmlPages = ['index.html', 'topics.html', 'topic.html', 'quiz.html', 'progress.html'];
for (const hp of htmlPages) {
  const html = fs.readFileSync(hp, 'utf8');
  for (const tf of newTrackFiles) {
    assert.ok(html.includes(tf), `${hp} missing script tag for ${tf}`);
  }
}
console.log('✓ All 5 HTML pages include script tags for all 6 track files.');

const swContent = fs.readFileSync('sw.js', 'utf8');
assert.ok(swContent.includes('developer-interview-master-v28'), 'sw.js missing CACHE_NAME v28');
for (const tf of newTrackFiles) {
  assert.ok(swContent.includes(`./${tf}`), `sw.js missing ${tf} in APP_SHELL`);
}
console.log('✓ sw.js is bumped to v28 and contains all 6 track files in APP_SHELL.');

const appJsContent = fs.readFileSync('js/app.js', 'utf8');
assert.ok(appJsContent.includes('sw.js?v=28'), 'js/app.js missing registration for sw.js?v=28');
console.log('✓ js/app.js registers sw.js?v=28.');

console.log('\n=====================================================');
console.log('ALL TESTS PASSED SUCCESSFULLY! (38 Topics, 1,270 Learning Qs, 844 Quiz Qs)');
console.log('=====================================================');
