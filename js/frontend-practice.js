// Frontend Practice Ground Controller
// Manages question navigation, multi-tab code editor, in-browser sandbox runner,
// draggable panel resizers, collapsible sections, Babel JSX compilation, and automated test execution.

(function () {
  const allQuestions = Array.isArray(window.FRONTEND_PRACTICE_QUESTIONS)
    ? window.FRONTEND_PRACTICE_QUESTIONS
    : [];

  const state = {
    filteredQuestions: [],
    currentIndex: 0,
    activeSection: "html", // Default to HTML track as requested
    activeLevel: "all",   // "all" | "junior" | "mid" | "senior"
    searchQuery: "",
    activeEditorTab: "html", // "html" | "css" | "js"
    activeRightTab: "preview", // "preview" | "tests" | "console"
    currentCode: { html: "", css: "", js: "" },
    editorFontSize: 13.5,
    testResults: [],
    consoleLogs: [],
    isSubmitting: false,
    autosaveTimer: null,
    previewDebounceTimer: null
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function currentQuestion() {
    return state.filteredQuestions[state.currentIndex] || allQuestions[0] || null;
  }

  // Filter questions based on active section, level, and search keyword
  function filterQuestions(preferredIndex = 0) {
    state.filteredQuestions = allQuestions.filter(q => {
      const matchSection = state.activeSection === "all" || q.section === state.activeSection;
      const matchLevel = state.activeLevel === "all" || q.level === state.activeLevel;
      const matchSearch = !state.searchQuery || 
        q.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        q.prompt.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        q.category.toLowerCase().includes(state.searchQuery.toLowerCase());
      return matchSection && matchLevel && matchSearch;
    });

    state.currentIndex = Math.min(preferredIndex, Math.max(0, state.filteredQuestions.length - 1));
    renderNavigatorStrip();
    loadCurrentQuestion();
    updateStatsBar();
  }

  function renderNavigatorStrip() {
    const strip = byId("fe-navigator-strip");
    if (!strip) return;

    strip.innerHTML = "";
    if (state.filteredQuestions.length === 0) {
      strip.innerHTML = `<span style="color: var(--fe-text-muted); font-size: 13px; padding: 4px 12px;">No questions match filter</span>`;
      return;
    }

    state.filteredQuestions.forEach((q, idx) => {
      const pill = document.createElement("button");
      pill.className = "fe-q-pill";
      if (idx === state.currentIndex) pill.classList.add("active");

      // Check progress status
      if (window.DIMFrontendStorage) {
        const prog = window.DIMFrontendStorage.getQuestionProgress(q.id);
        if (prog && prog.isAccepted) pill.classList.add("solved");
        else if (prog && prog.attemptCount > 0) pill.classList.add("attempted");
      }

      pill.textContent = q.number;
      pill.title = `Q${q.number}: ${q.title} (${q.level.toUpperCase()})`;
      pill.setAttribute("aria-label", pill.title);
      pill.addEventListener("click", () => {
        state.currentIndex = idx;
        renderNavigatorStrip();
        loadCurrentQuestion();
      });

      strip.appendChild(pill);
    });

    // Scroll active pill into view
    const activePill = strip.querySelector(".fe-q-pill.active");
    if (activePill) {
      activePill.scrollIntoView({ behavior: "smooth", inline: "nearest" });
    }
  }

  function loadCurrentQuestion() {
    const q = currentQuestion();
    if (!q) return;

    // Render Title & Badges
    const titleEl = byId("fe-problem-title");
    if (titleEl) titleEl.textContent = `Q${q.number}: ${q.title}`;

    const levelBadge = byId("fe-level-badge");
    if (levelBadge) {
      levelBadge.className = `fe-badge-level fe-badge-${q.level}`;
      levelBadge.textContent = q.level.toUpperCase();
    }

    const secBadge = byId("fe-section-badge");
    if (secBadge) {
      secBadge.className = `fe-badge-section`;
      secBadge.textContent = q.category || q.section.toUpperCase();
    }

    const promptEl = byId("fe-problem-prompt");
    if (promptEl) promptEl.textContent = q.prompt;

    // Render Requirements
    const reqList = byId("fe-requirements-list");
    if (reqList) {
      reqList.innerHTML = "";
      (q.requirements || []).forEach(req => {
        const li = document.createElement("li");
        li.textContent = req;
        reqList.appendChild(li);
      });
    }

    // Render Hint
    const hintEl = byId("fe-hint-content");
    if (hintEl) hintEl.textContent = q.solutionHint || "Review the requirements and verify using the automated tests.";

    // Determine initial code (from draft or starterCode)
    let savedDraft = null;
    if (window.DIMFrontendStorage) {
      const prog = window.DIMFrontendStorage.getQuestionProgress(q.id);
      if (prog && prog.draft) savedDraft = prog.draft;
    }

    state.currentCode = {
      html: (savedDraft && savedDraft.html) || q.starterCode.html || "",
      css: (savedDraft && savedDraft.css) || q.starterCode.css || "",
      js: (savedDraft && savedDraft.js) || q.starterCode.js || ""
    };

    // Auto-link question category directly to its matching code editor tab:
    // HTML question -> HTML tab
    // CSS question -> CSS tab
    // React question -> JavaScript/JSX tab
    if (q.section === "html") {
      state.activeEditorTab = "html";
    } else if (q.section === "css") {
      state.activeEditorTab = "css";
    } else if (q.section === "react") {
      state.activeEditorTab = "js";
    }

    updateEditorTabs();
    updateEditorText();
    renderSandbox();
    clearTestsAndConsole();
  }

  function updateEditorTabs() {
    document.querySelectorAll(".fe-ed-tab").forEach(tab => {
      tab.classList.toggle("active", tab.dataset.tab === state.activeEditorTab);
    });

    // Update active file indicators
    const q = currentQuestion();
    const isHtmlQ = q && q.section === "html";
    const isCssQ = q && q.section === "css";
    const isReactQ = q && q.section === "react";

    const badgeHtml = byId("fe-tab-badge-html");
    const badgeCss = byId("fe-tab-badge-css");
    const badgeJs = byId("fe-tab-badge-js");

    if (badgeHtml) badgeHtml.classList.toggle("hidden", !isHtmlQ);
    if (badgeCss) badgeCss.classList.toggle("hidden", !isCssQ);
    if (badgeJs) badgeJs.classList.toggle("hidden", !isReactQ);
  }

  function updateEditorText() {
    const textarea = byId("fe-code-textarea");
    if (!textarea) return;
    textarea.value = state.currentCode[state.activeEditorTab] || "";
  }

  function handleEditorInput(e) {
    const val = e.target.value;
    state.currentCode[state.activeEditorTab] = val;

    // Show autosaving indicator
    const autoLabel = byId("fe-autosave-label");
    if (autoLabel) autoLabel.textContent = "Saving...";

    // Debounce LocalStorage draft save (500ms)
    clearTimeout(state.autosaveTimer);
    state.autosaveTimer = setTimeout(() => {
      const q = currentQuestion();
      if (q && window.DIMFrontendStorage) {
        window.DIMFrontendStorage.saveDraft(q.id, state.currentCode);
        if (autoLabel) autoLabel.textContent = "Saved";
      }
    }, 500);

    // Debounce live sandbox preview (400ms)
    clearTimeout(state.previewDebounceTimer);
    state.previewDebounceTimer = setTimeout(() => {
      renderSandbox();
    }, 400);
  }

  function renderSandbox() {
    const iframe = byId("fe-sandbox-iframe");
    if (!iframe) return;

    const q = currentQuestion();
    const isReact = q && (q.section === "react" || q.type === "react");

    const htmlContent = state.currentCode.html || "";
    const cssContent = state.currentCode.css || "";
    const jsContent = state.currentCode.js || "";

    let documentSrc = "";

    if (isReact) {
      documentSrc = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    body { margin: 0; font-family: system-ui, sans-serif; background: #ffffff; color: #1e293b; }
    ${cssContent}
  </style>
  <script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
</head>
<body>
  ${htmlContent.includes('id="root"') ? htmlContent : '<div id="root"></div>' + htmlContent}
  <script type="text/babel">
    try {
      ${jsContent}
    } catch (err) {
      console.error("React Execution Error:", err);
      const errBox = document.createElement("div");
      errBox.style = "padding: 16px; background: #fee2e2; color: #991b1b; border: 1px solid #ef4444; margin: 10px; border-radius: 6px; font-family: monospace;";
      errBox.textContent = "React Runtime Error: " + err.message;
      document.body.prepend(errBox);
    }
  </script>
</body>
</html>`;
    } else {
      documentSrc = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    body { margin: 0; font-family: system-ui, sans-serif; background: #ffffff; color: #1e293b; }
    ${cssContent}
  </style>
</head>
<body>
  ${htmlContent}
  <script>
    try {
      ${jsContent}
    } catch (err) {
      console.error("Script Execution Error:", err);
    }
  </script>
</body>
</html>`;
    }

    iframe.srcdoc = documentSrc;
  }

  async function runAutomatedTests() {
    const q = currentQuestion();
    if (!q || !Array.isArray(q.testCases)) return [];

    const iframe = byId("fe-sandbox-iframe");
    if (!iframe || !iframe.contentDocument) return [];

    // Ensure iframe content has settled
    await new Promise(r => setTimeout(r, 200));

    const iframeDoc = iframe.contentDocument;
    const iframeWin = iframe.contentWindow;

    const results = [];

    for (const tc of q.testCases) {
      let passed = false;
      let message = "";

      try {
        const testFn = eval(tc.test);
        const res = testFn(iframeDoc, iframeWin);
        if (res instanceof Promise) {
          const asyncRes = await res;
          passed = Boolean(asyncRes && asyncRes.passed);
          message = (asyncRes && asyncRes.message) || "";
        } else {
          passed = Boolean(res && res.passed);
          message = (res && res.message) || "";
        }
      } catch (err) {
        passed = false;
        message = "Test assertion exception: " + err.message;
      }

      results.push({
        id: tc.id,
        description: tc.description,
        passed,
        message
      });
    }

    state.testResults = results;
    renderTestsPanel(results);
    return results;
  }

  function renderTestsPanel(results) {
    const panel = byId("fe-tests-panel");
    if (!panel) return;

    panel.innerHTML = "";

    const passCount = results.filter(r => r.passed).length;
    const totalCount = results.length;
    const allPassed = passCount === totalCount && totalCount > 0;

    const summaryCard = document.createElement("div");
    summaryCard.className = `fe-test-summary-card ${allPassed ? 'all-passed' : 'has-failed'}`;
    summaryCard.innerHTML = `
      <div>
        <strong>${allPassed ? '✓ All Tests Passed' : `${passCount} / ${totalCount} Tests Passed`}</strong>
        <div style="font-size: 12px; margin-top: 4px;">${allPassed ? 'Ready for submission!' : 'Fix failing assertions below.'}</div>
      </div>
      <div style="font-size: 20px; font-weight: 800;">${Math.round((passCount / (totalCount || 1)) * 100)}%</div>
    `;
    panel.appendChild(summaryCard);

    results.forEach(r => {
      const item = document.createElement("div");
      item.className = "fe-test-item";
      item.innerHTML = `
        <div class="fe-test-status-icon ${r.passed ? 'passed' : 'failed'}">${r.passed ? '✓' : '✗'}</div>
        <div class="fe-test-details">
          <div class="fe-test-title">${escapeHTML(r.description)}</div>
          <div class="fe-test-msg">${escapeHTML(r.message)}</div>
        </div>
      `;
      panel.appendChild(item);
    });
  }

  function clearTestsAndConsole() {
    state.testResults = [];
    const panel = byId("fe-tests-panel");
    if (panel) {
      panel.innerHTML = `
        <div style="text-align: center; color: var(--fe-text-muted); padding: 40px 20px;">
          <p>Click <strong>Run Code</strong> or <strong>Submit</strong> to evaluate the test suite.</p>
        </div>
      `;
    }
  }

  async function handleSubmit() {
    if (state.isSubmitting) return;
    state.isSubmitting = true;

    const submitBtn = byId("fe-btn-submit");
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Testing...";
    }

    try {
      // Switch right tab to tests so candidate sees live feedback
      switchRightTab("tests");

      // 1. Run tests
      const results = await runAutomatedTests();
      const isAccepted = results.length > 0 && results.every(r => r.passed);

      // 2. Persist submission
      const q = currentQuestion();
      if (q && window.DIMFrontendStorage) {
        await window.DIMFrontendStorage.recordSubmission(
          q,
          state.currentCode,
          results,
          isAccepted
        );

        showToast(
          isAccepted
            ? `🎉 Accepted! Q${q.number} solved and saved to Cloud & Local DB.`
            : `Submitted Q${q.number} (${results.filter(r => r.passed).length}/${results.length} tests passed). Saved locally.`,
          isAccepted ? "success" : "info"
        );

        renderNavigatorStrip();
        updateStatsBar();
      }
    } catch (err) {
      showToast("Error processing submission: " + err.message, "error");
    } finally {
      state.isSubmitting = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<span>✓</span><span>Submit</span>`;
      }
    }
  }

  function showToast(message, type = "success") {
    const existing = document.querySelector(".fe-toast-notification");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.className = "fe-toast-notification";
    toast.innerHTML = `
      <span style="font-size: 18px;">${type === 'success' ? '✓' : 'ℹ'}</span>
      <span>${escapeHTML(message)}</span>
    `;

    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  function switchRightTab(tabName) {
    state.activeRightTab = tabName;
    document.querySelectorAll(".fe-prev-tab").forEach(tab => {
      tab.classList.toggle("active", tab.dataset.tab === tabName);
    });

    const previewArea = byId("fe-preview-content-area");
    const testsPanel = byId("fe-tests-panel");
    const consolePanel = byId("fe-console-panel");

    if (previewArea) previewArea.style.display = tabName === "preview" ? "flex" : "none";
    if (testsPanel) testsPanel.classList.toggle("active", tabName === "tests");
    if (consolePanel) consolePanel.classList.toggle("active", tabName === "console");
  }

  function updateStatsBar() {
    if (!window.DIMFrontendStorage) return;
    const stats = window.DIMFrontendStorage.getStats(allQuestions);

    const statsBadge = byId("fe-global-stats-badge");
    if (statsBadge) {
      statsBadge.textContent = `${stats.solvedCount} / ${allQuestions.length} Solved (${stats.percentage}%)`;
    }
  }

  function resetCurrentQuestionCode() {
    const q = currentQuestion();
    if (!q) return;
    if (!confirm("Reset editor to starter code for this question? Any unsaved edits will be discarded.")) return;

    state.currentCode = {
      html: q.starterCode.html || "",
      css: q.starterCode.css || "",
      js: q.starterCode.js || ""
    };

    updateEditorText();
    renderSandbox();
    clearTestsAndConsole();

    if (window.DIMFrontendStorage) {
      window.DIMFrontendStorage.saveDraft(q.id, state.currentCode);
    }
    showToast("Reset to starter code.", "info");
  }

  // =========================================================================
  // Panel Resizing (Draggable Dividers)
  // =========================================================================
  function initResizers() {
    const workspace = byId("fe-workspace-root");
    const leftResizer = byId("fe-resizer-left");
    const rightResizer = byId("fe-resizer-right");
    if (!workspace || !leftResizer || !rightResizer) return;

    function startResize(variable, isLeft) {
      return function (e) {
        e.preventDefault();
        document.body.classList.add("fe-is-resizing");

        const startX = e.clientX;
        const initialWidth = isLeft
          ? (byId("fe-panel-problem") ? byId("fe-panel-problem").offsetWidth : 360)
          : (byId("fe-panel-preview") ? byId("fe-panel-preview").offsetWidth : 440);

        function onPointerMove(moveEvent) {
          const delta = moveEvent.clientX - startX;
          const newWidth = isLeft ? initialWidth + delta : initialWidth - delta;
          const min = isLeft ? 240 : 260;
          const max = 700;
          const clamped = Math.max(min, Math.min(max, newWidth));
          workspace.style.setProperty(variable, `${Math.round(clamped)}px`);
        }

        function onPointerUp() {
          document.body.classList.remove("fe-is-resizing");
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("pointerup", onPointerUp);
        }

        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", onPointerUp);
      };
    }

    leftResizer.addEventListener("pointerdown", startResize("--fe-problem-width", true));
    rightResizer.addEventListener("pointerdown", startResize("--fe-preview-width", false));
  }

  // =========================================================================
  // Collapsible Panels (Left Problem, Right Preview, Fullscreen Editor)
  // =========================================================================
  function initCollapsiblePanels() {
    const workspace = byId("fe-workspace-root");
    const collapseProblemBtn = byId("fe-collapse-problem-btn");
    const expandProblemBtn = byId("fe-expand-problem-btn");
    const collapsePreviewBtn = byId("fe-collapse-preview-btn");
    const expandPreviewBtn = byId("fe-expand-preview-btn");
    const fullscreenBtn = byId("fe-fullscreen-btn");
    const fontIncBtn = byId("fe-font-inc-btn");
    const fontDecBtn = byId("fe-font-dec-btn");
    const textarea = byId("fe-code-textarea");

    if (collapseProblemBtn && expandProblemBtn) {
      collapseProblemBtn.addEventListener("click", () => {
        workspace.classList.add("fe-problem-collapsed");
        expandProblemBtn.classList.remove("hidden");
      });
      expandProblemBtn.addEventListener("click", () => {
        workspace.classList.remove("fe-problem-collapsed");
        expandProblemBtn.classList.add("hidden");
      });
    }

    if (collapsePreviewBtn && expandPreviewBtn) {
      collapsePreviewBtn.addEventListener("click", () => {
        workspace.classList.add("fe-preview-collapsed");
        expandPreviewBtn.classList.remove("hidden");
      });
      expandPreviewBtn.addEventListener("click", () => {
        workspace.classList.remove("fe-preview-collapsed");
        expandPreviewBtn.classList.add("hidden");
      });
    }

    if (fullscreenBtn) {
      fullscreenBtn.addEventListener("click", () => {
        const isFull = workspace.classList.contains("fe-problem-collapsed") && workspace.classList.contains("fe-preview-collapsed");
        if (isFull) {
          workspace.classList.remove("fe-problem-collapsed", "fe-preview-collapsed");
          if (expandProblemBtn) expandProblemBtn.classList.add("hidden");
          if (expandPreviewBtn) expandPreviewBtn.classList.add("hidden");
          fullscreenBtn.textContent = "⛶";
        } else {
          workspace.classList.add("fe-problem-collapsed", "fe-preview-collapsed");
          if (expandProblemBtn) expandProblemBtn.classList.remove("hidden");
          if (expandPreviewBtn) expandPreviewBtn.classList.remove("hidden");
          fullscreenBtn.textContent = "❐";
        }
      });
    }

    if (fontIncBtn && textarea) {
      fontIncBtn.addEventListener("click", () => {
        state.editorFontSize = Math.min(22, state.editorFontSize + 1.5);
        textarea.style.fontSize = `${state.editorFontSize}px`;
      });
    }

    if (fontDecBtn && textarea) {
      fontDecBtn.addEventListener("click", () => {
        state.editorFontSize = Math.max(11, state.editorFontSize - 1.5);
        textarea.style.fontSize = `${state.editorFontSize}px`;
      });
    }
  }

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function setupEventListeners() {
    // Section tabs (HTML 60, CSS 60, React 60, All 180)
    document.querySelectorAll(".fe-sec-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".fe-sec-tab").forEach(b => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        state.activeSection = btn.dataset.sec;

        // Automatically switch code editor tab to match section
        if (state.activeSection === "html") state.activeEditorTab = "html";
        else if (state.activeSection === "css") state.activeEditorTab = "css";
        else if (state.activeSection === "react") state.activeEditorTab = "js";

        filterQuestions(0);
      });
    });

    // Level filters (All, Junior, Mid, Senior)
    document.querySelectorAll(".fe-level-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".fe-level-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        state.activeLevel = btn.dataset.level;
        filterQuestions(0);
      });
    });

    // Search filter
    const searchInp = byId("fe-search-input");
    if (searchInp) {
      searchInp.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        filterQuestions(0);
      });
    }

    // Editor tab switching (HTML, CSS, JS)
    document.querySelectorAll(".fe-ed-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        state.activeEditorTab = tab.dataset.tab;
        updateEditorTabs();
        updateEditorText();
      });
    });

    // Textarea input
    const textarea = byId("fe-code-textarea");
    if (textarea) {
      textarea.addEventListener("input", handleEditorInput);
      // Support Tab key indentation
      textarea.addEventListener("keydown", (e) => {
        if (e.key === "Tab") {
          e.preventDefault();
          const start = textarea.selectionStart;
          const end = textarea.selectionEnd;
          textarea.value = textarea.value.substring(0, start) + "  " + textarea.value.substring(end);
          textarea.selectionStart = textarea.selectionEnd = start + 2;
          handleEditorInput(e);
        }
        // Cmd/Ctrl + Enter to Run
        if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
          e.preventDefault();
          switchRightTab("tests");
          runAutomatedTests();
        }
      });
    }

    // Right panel tabs (Preview, Tests, Console)
    document.querySelectorAll(".fe-prev-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        switchRightTab(tab.dataset.tab);
      });
    });

    // Viewport resize toggles
    document.querySelectorAll(".fe-view-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".fe-view-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const iframe = byId("fe-sandbox-iframe");
        if (iframe) {
          iframe.className = `fe-iframe-sandbox viewport-${btn.dataset.viewport}`;
        }
      });
    });

    // Run Code Button
    const runBtn = byId("fe-btn-run");
    if (runBtn) {
      runBtn.addEventListener("click", () => {
        renderSandbox();
        switchRightTab("tests");
        runAutomatedTests();
      });
    }

    // Submit Solution Button
    const submitBtn = byId("fe-btn-submit");
    if (submitBtn) {
      submitBtn.addEventListener("click", handleSubmit);
    }

    // Reset Button
    const resetBtn = byId("fe-btn-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", resetCurrentQuestionCode);
    }

    // Export Button
    const exportBtn = byId("fe-btn-export");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        if (window.DIMFrontendStorage) {
          window.DIMFrontendStorage.exportAllData();
          showToast("Exported all solutions as JSON.", "success");
        }
      });
    }

    // Initialize resizers & collapsible panels
    initResizers();
    initCollapsiblePanels();
  }

  function initTrackFromUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const trackParam = params.get("track") || window.location.hash.replace("#", "");
      if (trackParam && ["html", "css", "react", "all"].includes(trackParam.toLowerCase())) {
        state.activeSection = trackParam.toLowerCase();
        if (state.activeSection === "html") state.activeEditorTab = "html";
        else if (state.activeSection === "css") state.activeEditorTab = "css";
        else if (state.activeSection === "react") state.activeEditorTab = "js";

        document.querySelectorAll(".fe-sec-tab").forEach(b => {
          const isActive = b.dataset.sec === state.activeSection;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-selected", String(isActive));
        });
      }
    } catch (e) {}
  }

  // Initialize on DOM ready
  document.addEventListener("DOMContentLoaded", () => {
    initTrackFromUrl();
    setupEventListeners();
    filterQuestions(0);
  });

  window.DIMFrontendPractice = {
    state,
    filterQuestions,
    runAutomatedTests,
    handleSubmit
  };
})();
