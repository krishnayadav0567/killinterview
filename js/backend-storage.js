// Backend Practice Storage & Submission Engine
// Handles Node.js, SQL, and MongoDB practice questions:
// 1. Instant LocalStorage (auto-save drafts, complete offline resilience)
// 2. Firebase Firestore cloud sync (when configured)
// 3. Local / Netlify serverless sync

(function () {
  const STORAGE_KEY = "developer-interview-backend-progress-v1";
  const SUBMISSIONS_KEY = "developer-interview-backend-submissions-v1";

  let cachedState = null;

  function emptyState() {
    return {
      progress: {},
      recentAttempts: []
    };
  }

  function readState() {
    if (cachedState) return cachedState;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        cachedState = emptyState();
        return cachedState;
      }
      const parsed = JSON.parse(raw);
      cachedState = {
        progress: parsed && typeof parsed.progress === "object" ? parsed.progress : {},
        recentAttempts: Array.isArray(parsed.recentAttempts) ? parsed.recentAttempts.slice(0, 100) : []
      };
      return cachedState;
    } catch (e) {
      cachedState = emptyState();
      return cachedState;
    }
  }

  function writeState(state) {
    cachedState = state;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      window.dispatchEvent(new CustomEvent("dim:backend-state-change", { detail: state }));
    } catch (e) {
      console.warn("LocalStorage write failed:", e);
    }
  }

  function readSubmissions() {
    try {
      const raw = window.localStorage.getItem(SUBMISSIONS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function writeSubmissions(submissions) {
    try {
      window.localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions.slice(0, 200)));
    } catch (e) {}
  }

  function getQuestionProgress(questionId) {
    const state = readState();
    return state.progress[questionId] || null;
  }

  function saveDraft(questionId, code) {
    if (!questionId) return;
    const state = readState();
    const existing = state.progress[questionId] || {
      status: "in-progress",
      attemptCount: 0,
      isAccepted: false
    };

    existing.draft = typeof code === "object" ? { ...code } : { code: String(code || "") };
    existing.updatedAt = new Date().toISOString();
    state.progress[questionId] = existing;
    writeState(state);
  }

  function getUserId() {
    try {
      if (window.DIMFirebaseAuth && window.DIMFirebaseAuth.getAuth()) {
        const user = window.DIMFirebaseAuth.getAuth().currentUser;
        if (user && user.uid) return user.uid;
      }
    } catch (e) {}

    let guestId = null;
    try { guestId = window.localStorage.getItem("dim-guest-user-id"); } catch (e) {}
    if (!guestId) {
      guestId = "guest_" + Math.random().toString(36).substring(2, 10);
      try { window.localStorage.setItem("dim-guest-user-id", guestId); } catch (e) {}
    }
    return guestId;
  }

  async function saveToFirestore(record) {
    try {
      if (!window.firebase || !window.firebase.firestore) return null;
      const fs = window.firebase.firestore();
      const userId = record.userId;

      const subRef = fs.collection("submissions").doc(record.submissionId);
      await subRef.set({
        ...record,
        techId: "backend",
        createdAt: window.firebase.firestore.FieldValue.serverTimestamp()
      });

      const progressKey = `${userId}_backend_${record.questionId}`;
      const progressRef = fs.collection("userProgress").doc(progressKey);
      await progressRef.set({
        userId,
        techId: "backend",
        questionId: record.questionId,
        level: record.level,
        category: record.category,
        isDone: record.isAccepted,
        passedTestCases: record.passCount,
        totalTestCases: record.totalCount,
        lastSubmittedCode: record.code,
        updatedAt: window.firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });

      return true;
    } catch (err) {
      return false;
    }
  }

  async function recordSubmission(question, code, testResults, isAccepted) {
    const questionId = question.id;
    const userId = getUserId();
    const submissionId = "be-sub-" + Date.now() + "-" + Math.random().toString(36).substring(2, 7);
    const now = new Date().toISOString();

    const passCount = (testResults || []).filter(r => r && r.passed).length;
    const totalCount = (testResults || []).length;

    const submissionRecord = {
      submissionId,
      userId,
      questionId,
      level: question.level,
      category: question.category,
      section: question.section,
      code: typeof code === "object" ? { ...code } : { code: String(code || "") },
      testResults: testResults || [],
      isAccepted: Boolean(isAccepted),
      passCount,
      totalCount,
      savedAt: now
    };

    const state = readState();
    const existing = state.progress[questionId] || {};
    const attemptCount = (existing.attemptCount || 0) + 1;

    state.progress[questionId] = {
      ...existing,
      questionId,
      status: isAccepted ? "completed" : "in-progress",
      isAccepted: existing.isAccepted || isAccepted,
      lastSubmittedCode: submissionRecord.code,
      lastPassCount: passCount,
      lastTotalCount: totalCount,
      attemptCount,
      completedAt: isAccepted ? (existing.completedAt || now) : existing.completedAt,
      updatedAt: now
    };

    state.recentAttempts.unshift({
      submissionId,
      questionId,
      isAccepted,
      passCount,
      totalCount,
      savedAt: now
    });
    if (state.recentAttempts.length > 100) state.recentAttempts = state.recentAttempts.slice(0, 100);

    writeState(state);

    const allSubs = readSubmissions();
    allSubs.unshift(submissionRecord);
    writeSubmissions(allSubs);

    saveToFirestore(submissionRecord);

    return {
      submissionId,
      savedAt: now,
      isAccepted,
      passCount,
      totalCount
    };
  }

  function getSubmissionsForQuestion(questionId) {
    const all = readSubmissions();
    return all.filter(s => s.questionId === questionId);
  }

  function getStats(questions) {
    const state = readState();
    const list = Array.isArray(questions)
      ? questions
      : (window.BACKEND_PRACTICE_QUESTIONS || []);
    const progressMap = state.progress;

    let solvedCount = 0;
    let attemptedCount = 0;

    const levelStats = {
      junior: { total: 0, solved: 0 },
      mid: { total: 0, solved: 0 },
      senior: { total: 0, solved: 0 }
    };

    const sectionStats = {
      node: { total: 0, solved: 0 },
      sql: { total: 0, solved: 0 },
      mongodb: { total: 0, solved: 0 }
    };

    list.forEach(q => {
      const rec = progressMap[q.id];
      const isSolved = Boolean(rec && rec.isAccepted);
      const isAttempted = Boolean(rec && (rec.attemptCount > 0 || (rec.draft && Object.values(rec.draft).some(Boolean))));

      if (isSolved) solvedCount++;
      if (isAttempted) attemptedCount++;

      if (levelStats[q.level]) {
        levelStats[q.level].total++;
        if (isSolved) levelStats[q.level].solved++;
      }

      if (sectionStats[q.section]) {
        sectionStats[q.section].total++;
        if (isSolved) sectionStats[q.section].solved++;
      }
    });

    const total = list.length || 180;
    const percentage = total ? Math.round((solvedCount / total) * 100) : 0;

    return {
      total,
      solvedCount,
      attemptedCount,
      percentage,
      levels: levelStats,
      sections: sectionStats,
      recentAttempts: state.recentAttempts.slice(0, 10)
    };
  }

  function exportAllData() {
    const state = readState();
    const submissions = readSubmissions();
    const backup = {
      exportedAt: new Date().toISOString(),
      tech: "backend",
      progress: state.progress,
      recentAttempts: state.recentAttempts,
      submissions
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backup, null, 2));
    const dlAnchor = document.createElement("a");
    dlAnchor.setAttribute("href", dataStr);
    dlAnchor.setAttribute("download", `backend-solutions-backup-${Date.now()}.json`);
    dlAnchor.click();
    dlAnchor.remove();
  }

  function resetProgress() {
    cachedState = emptyState();
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(SUBMISSIONS_KEY);
      window.dispatchEvent(new CustomEvent("dim:backend-state-change", { detail: cachedState }));
    } catch (e) {}
  }

  window.DIMBackendStorage = {
    getQuestionProgress,
    saveDraft,
    recordSubmission,
    getSubmissionsForQuestion,
    getStats,
    exportAllData,
    resetProgress
  };
})();
