// Frontend Practice Storage & Submission Engine
// Multi-tier persistence:
// 1. Instant LocalStorage (auto-save drafts, full offline resilience)
// 2. Firebase Firestore Free DB (cloud sync for signed-in or guest users)
// 3. Netlify Serverless Function / Local API endpoint (/api/frontend/submit)

(function () {
  const STORAGE_KEY = "developer-interview-frontend-progress-v1";
  const SUBMISSIONS_KEY = "developer-interview-frontend-submissions-v1";

  // In-memory cache
  let cachedState = null;

  function emptyState() {
    return {
      progress: {},      // questionId -> { status: 'completed'|'in-progress', draft: { html, css, js }, lastSubmittedCode: {}, isAccepted: boolean, passCount: 0, totalCount: 0, completedAt: null, updatedAt: null }
      recentAttempts: [] // array of last 100 attempts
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
      window.dispatchEvent(new CustomEvent("dim:frontend-state-change", { detail: state }));
    } catch (e) {
      console.warn("LocalStorage write failed (private mode or quota full):", e);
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

  // Get progress for a single question
  function getQuestionProgress(questionId) {
    const state = readState();
    return state.progress[questionId] || null;
  }

  // Autosave draft code (debounced from editor)
  function saveDraft(questionId, code) {
    if (!questionId) return;
    const state = readState();
    const existing = state.progress[questionId] || {
      status: "in-progress",
      attemptCount: 0,
      isAccepted: false
    };

    existing.draft = {
      html: (code && code.html) || "",
      css: (code && code.css) || "",
      js: (code && code.js) || ""
    };
    existing.updatedAt = new Date().toISOString();
    state.progress[questionId] = existing;
    writeState(state);
  }

  // Get current active user ID (from Firebase Auth if signed in, or anonymous persistent ID)
  function getUserId() {
    try {
      if (window.DIMFirebaseAuth && window.DIMFirebaseAuth.getAuth()) {
        const user = window.DIMFirebaseAuth.getAuth().currentUser;
        if (user && user.uid) return user.uid;
      }
    } catch (e) {}

    let guestId = window.localStorage.getItem("dim-guest-user-id");
    if (!guestId) {
      guestId = "guest_" + Math.random().toString(36).substring(2, 10);
      try { window.localStorage.setItem("dim-guest-user-id", guestId); } catch (e) {}
    }
    return guestId;
  }

  // Save to Firebase Firestore if available
  async function saveToFirestore(record) {
    try {
      if (!window.firebase || !window.firebase.firestore) return null;
      const fs = window.firebase.firestore();
      const userId = record.userId;

      // 1. Audit trail in submissions collection
      const subRef = fs.collection("submissions").doc(record.submissionId);
      await subRef.set({
        ...record,
        techId: "frontend",
        createdAt: window.firebase.firestore.FieldValue.serverTimestamp()
      });

      // 2. User Progress record (userId_frontend_questionId)
      const progressKey = `${userId}_frontend_${record.questionId}`;
      const progressRef = fs.collection("userProgress").doc(progressKey);
      await progressRef.set({
        userId,
        techId: "frontend",
        questionId: record.questionId,
        level: record.level,
        category: record.category,
        isDone: record.isAccepted,
        passedTestCases: record.passCount,
        totalTestCases: record.totalCount,
        lastSubmittedCode: record.code,
        updatedAt: window.firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });

      console.log(`[Firestore] Successfully synced submission ${record.submissionId}`);
      return true;
    } catch (err) {
      console.warn("[Firestore Sync Warning] Unable to sync to Firestore:", err.message);
      return false;
    }
  }

  // Save to Serverless / Local HTTP Endpoint (/api/frontend/submit)
  async function saveToEndpoint(record) {
    try {
      const endpoint = "/api/frontend/submit";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record)
      });
      if (res.ok) {
        const json = await res.json();
        console.log(`[API Endpoint] Submission verified and saved:`, json.submissionId);
        return json;
      }
    } catch (err) {
      console.warn("[API Endpoint Warning] Could not reach /api/frontend/submit:", err.message);
    }
    return null;
  }

  // Record a complete submission (Local + Cloud + Netlify/Server)
  async function recordSubmission(question, code, testResults, isAccepted) {
    const questionId = question.id;
    const userId = getUserId();
    const submissionId = "fe-sub-" + Date.now() + "-" + Math.random().toString(36).substring(2, 7);
    const now = new Date().toISOString();

    const passCount = (testResults || []).filter(r => r && r.passed).length;
    const totalCount = (testResults || []).length;

    const submissionRecord = {
      submissionId,
      userId,
      questionId,
      level: question.level,
      category: question.category,
      code: {
        html: (code && code.html) || "",
        css: (code && code.css) || "",
        js: (code && code.js) || ""
      },
      testResults: testResults || [],
      isAccepted: Boolean(isAccepted),
      passCount,
      totalCount,
      savedAt: now
    };

    // 1. Update LocalStorage state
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

    // Save to historical submissions list
    const allSubs = readSubmissions();
    allSubs.unshift(submissionRecord);
    writeSubmissions(allSubs);

    // 2. Fire and sync to Cloud DB (Firestore) & Netlify API asynchronously
    saveToFirestore(submissionRecord);
    saveToEndpoint(submissionRecord);

    return {
      submissionId,
      savedAt: now,
      isAccepted,
      passCount,
      totalCount
    };
  }

  // Get past submissions for a given question
  function getSubmissionsForQuestion(questionId) {
    const all = readSubmissions();
    return all.filter(s => s.questionId === questionId);
  }

  // Calculate statistics across all 60 questions
  function getStats(questions) {
    const state = readState();
    const list = Array.isArray(questions) ? questions : [];
    const progressMap = state.progress;

    let solvedCount = 0;
    let attemptedCount = 0;

    const levelStats = {
      junior: { total: 0, solved: 0 },
      mid: { total: 0, solved: 0 },
      senior: { total: 0, solved: 0 }
    };

    const categoryStats = {
      HTML: { total: 0, solved: 0 },
      CSS: { total: 0, solved: 0 },
      React: { total: 0, solved: 0 },
      DOM: { total: 0, solved: 0 }
    };

    list.forEach(q => {
      const rec = progressMap[q.id];
      const isSolved = Boolean(rec && rec.isAccepted);
      const isAttempted = Boolean(rec && (rec.attemptCount > 0 || (rec.draft && (rec.draft.html || rec.draft.css || rec.draft.js))));

      if (isSolved) solvedCount++;
      if (isAttempted) attemptedCount++;

      if (levelStats[q.level]) {
        levelStats[q.level].total++;
        if (isSolved) levelStats[q.level].solved++;
      }

      if (!categoryStats[q.category]) categoryStats[q.category] = { total: 0, solved: 0 };
      categoryStats[q.category].total++;
      if (isSolved) categoryStats[q.category].solved++;
    });

    const total = list.length || 60;
    const percentage = Math.round((solvedCount / total) * 100);

    return {
      total,
      solvedCount,
      attemptedCount,
      percentage,
      levels: levelStats,
      categories: categoryStats,
      recentAttempts: state.recentAttempts.slice(0, 10)
    };
  }

  // Export all saved user solutions as downloadable JSON file
  function exportAllData() {
    const state = readState();
    const submissions = readSubmissions();
    const exportPayload = {
      exportedAt: new Date().toISOString(),
      userId: getUserId(),
      progress: state.progress,
      submissions
    };

    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `frontend-interview-master-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // Clear / reset frontend progress
  function resetAllProgress() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(SUBMISSIONS_KEY);
      cachedState = emptyState();
      window.dispatchEvent(new CustomEvent("dim:frontend-state-change", { detail: cachedState }));
    } catch (e) {}
  }

  window.DIMFrontendStorage = {
    getQuestionProgress,
    saveDraft,
    recordSubmission,
    getSubmissionsForQuestion,
    getStats,
    exportAllData,
    resetAllProgress,
    getUserId
  };
})();
