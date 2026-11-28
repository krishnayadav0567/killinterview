(function () {
  const allTopics = () => [
    ...(window.JAVA_TOPICS || []),
    ...(window.NODE_TOPICS || []),
    ...(window.SQL_TOPICS || []),
    ...(window.MONGO_TOPICS || [])
  ];
  const allLearningQuestions = () => [
    ...(window.JAVA_LEARNING_QUESTIONS || []),
    ...(window.NODE_LEARNING_QUESTIONS || []),
    ...(window.SQL_LEARNING_QUESTIONS || []),
    ...(window.MONGO_LEARNING_QUESTIONS || [])
  ];

  const topics = () => allTopics();
  const learningQuestions = () => allLearningQuestions();

  function escapeHTML(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function formatCode(value) {
    return escapeHTML(value || "");
  }

  function getTopic(topicId) {
    return allTopics().find((topic) => topic.id === topicId) || null;
  }

  function getTopicQuestions(topicId) {
    return allLearningQuestions().filter((question) => question.topicId === topicId);
  }

  function getTopicUrl(topicId) {
    let track = "";
    if (topicId.startsWith("node-")) track = "&track=nodejs";
    else if (topicId.startsWith("sql-")) track = "&track=sql";
    else if (topicId.startsWith("mongo-")) track = "&track=mongodb";
    return `topic.html?topic=${encodeURIComponent(topicId)}${track}`;
  }

  function getQuizUrl(topicId) {
    let track = "";
    if (topicId.startsWith("node-")) track = "&track=nodejs";
    else if (topicId.startsWith("sql-")) track = "&track=sql";
    else if (topicId.startsWith("mongo-")) track = "&track=mongodb";
    return `quiz.html?topic=${encodeURIComponent(topicId)}${track}`;
  }

  function getTopicStatus(topicId) {
    const topic = getTopic(topicId);
    if (!topic || !topic.contentAvailable) return { label: "Coming soon", className: "status-coming-soon" };
    const stats = window.DIMStorage.getTopicStats(topicId, learningQuestions());
    if (stats.completed) return { label: "Completed", className: "status-completed" };
    if (stats.started) return { label: "In progress", className: "status-in-progress" };
    return { label: "Not started", className: "status-not-started" };
  }

  function initNavigation() {
    const page = document.body.dataset.page;
    document.querySelectorAll("[data-nav]").forEach((link) => {
      if (link.dataset.nav === page) link.classList.add("active");
    });
    const menuButton = document.querySelector(".mobile-menu-button");
    const nav = document.querySelector(".site-nav");
    if (menuButton && nav) {
      menuButton.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
      });
    }
    const year = document.getElementById("current-year");
    if (year) year.textContent = String(new Date().getFullYear());
    initThemeToggle();
    initInstallPrompt();
    registerServiceWorker();
  }

  function initInstallPrompt() {
    let deferredPrompt = null;
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredPrompt = event;
      const button = document.querySelector(".install-app-button");
      if (button) {
        button.hidden = false;
        button.setAttribute("aria-label", "Install Developer Interview Master");
        button.title = "Install Developer Interview Master";
      }
    });
    document.addEventListener("click", async (event) => {
      const button = event.target.closest(".install-app-button");
      if (!button || !deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      button.hidden = true;
    });
    window.addEventListener("appinstalled", () => {
      const button = document.querySelector(".install-app-button");
      if (button) button.hidden = true;
    });
  }

  async function registerServiceWorker() {
    if ("serviceWorker" in navigator && (window.location.protocol === "https:" || window.location.hostname === "localhost")) {
      try {
        const registration = await navigator.serviceWorker.register("./sw.js?v=28");
        await registration.update();
        let refreshing = false;
        navigator.serviceWorker.addEventListener("controllerchange", () => {
          if (refreshing) return;
          refreshing = true;
          window.location.reload();
        });
      } catch (error) {
        // The app remains usable online when service-worker registration is unavailable.
      }
    }
  }

  function initThemeToggle() {
    const root = document.documentElement;
    const storageKey = "developer-interview-master-theme";
    let savedTheme = "light";
    try { savedTheme = window.localStorage.getItem(storageKey) || "light"; } catch (error) { /* file:// or private mode */ }
    root.dataset.theme = savedTheme === "dark" ? "dark" : "light";

    const header = document.querySelector(".header-inner");
    if (!header || header.querySelector(".theme-toggle")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "theme-toggle";
    button.setAttribute("aria-label", "Enable dark mode");
    button.title = "Toggle light and dark mode";

    function updateButton() {
      const dark = root.dataset.theme === "dark";
      button.textContent = dark ? "☀ Light" : "☾ Dark";
      button.setAttribute("aria-label", dark ? "Enable light mode" : "Enable dark mode");
      button.setAttribute("aria-pressed", String(dark));
    }

    button.addEventListener("click", () => {
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = nextTheme;
      try { window.localStorage.setItem(storageKey, nextTheme); } catch (error) { /* continue without persistence */ }
      updateButton();
    });
    header.insertBefore(button, header.querySelector(".header-search"));
    updateButton();
  }

  function renderSearchResults(query) {
    const resultsContainer = document.getElementById("search-results");
    if (!resultsContainer) return;
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      resultsContainer.innerHTML = "";
      resultsContainer.classList.remove("visible");
      return;
    }
    const topicResults = topics().filter((topic) => `${topic.name} ${topic.description}`.toLowerCase().includes(normalized)).map((topic) => ({
      title: topic.name,
      detail: topic.contentAvailable ? "Java topic" : "Coming soon",
      url: getTopicUrl(topic.id),
      type: "Topic"
    }));
    const questionResults = learningQuestions().filter((question) => `${question.question} ${question.answer} ${question.topicName}`.toLowerCase().includes(normalized)).slice(0, 6).map((question) => ({
      title: question.question,
      detail: question.topicName,
      url: `${getTopicUrl(question.topicId)}#${question.id}`,
      type: "Question"
    }));
    const results = [...topicResults, ...questionResults].slice(0, 8);
    resultsContainer.innerHTML = results.length ? results.map((result) => `<a class="search-result" href="${result.url}" role="option"><span class="search-result-type">${escapeHTML(result.type)}</span><strong>${escapeHTML(result.title)}</strong><small>${escapeHTML(result.detail)}</small></a>`).join("") : `<div class="search-empty">No matching topics or questions.</div>`;
    resultsContainer.classList.add("visible");
  }

  function initGlobalSearch() {
    const input = document.getElementById("global-search");
    const results = document.getElementById("search-results");
    if (!input || !results) return;
    input.addEventListener("input", () => renderSearchResults(input.value));
    input.addEventListener("focus", () => { if (input.value.trim()) renderSearchResults(input.value); });
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".header-search")) results.classList.remove("visible");
    });
  }

  function initHome() {
    const grid = document.getElementById("technology-grid");
    if (!grid) return;
    const technologyCards = [
      { name: "Java", description: "Build strong fundamentals and explain what happens inside the JVM.", icon: "☕", active: true, href: "topics.html" },
      { name: "HTML", description: "Semantic structure, accessibility, and browser document behavior.", icon: "<>", active: true, href: "frontend-practice.html?track=html", topicCount: 3, questionCount: 60, buttonText: "Practice HTML (60 Qs)" },
      { name: "CSS", description: "Layout, responsive design, and maintainable styling systems.", icon: "#", active: true, href: "frontend-practice.html?track=css", topicCount: 3, questionCount: 60, buttonText: "Practice CSS (60 Qs)" },
      { name: "React.js", description: "Components, hooks, rendering, and state management.", icon: "⚛", active: true, href: "frontend-practice.html?track=react", topicCount: 3, questionCount: 60, buttonText: "Practice React (60 Qs)" },
      { name: "JavaScript", description: "Language fundamentals, async behavior, and browser execution.", icon: "JS", active: true, href: "frontend-practice.html?track=react", topicCount: 3, questionCount: 60, buttonText: "Practice JS & React" },
      { name: "Spring Boot", description: "Dependency injection, web APIs, data access, and production patterns.", icon: "SB" },
      { name: "Node.js", description: "Event-driven servers, streams, and backend JavaScript.", icon: "N", active: true, href: "backend-practice.html?track=node", topicCount: 8, questionCount: 60, buttonText: "Practice Node.js (60 Qs)" },
      { name: "SQL", description: "Queries, data modeling, joins, and transaction thinking.", icon: "DB", active: true, href: "backend-practice.html?track=sql", topicCount: 8, questionCount: 60, buttonText: "Practice SQL (60 Qs)" },
      { name: "MongoDB", description: "Document modeling, indexes, and practical NoSQL trade-offs.", icon: "M", active: true, href: "backend-practice.html?track=mongodb", topicCount: 8, questionCount: 60, buttonText: "Practice MongoDB (60 Qs)" },
      { name: "Data Structures & Algorithms", description: "Problem-solving patterns for coding rounds and system thinking.", icon: "DS" }
    ];
    grid.innerHTML = technologyCards.map((card) => {
      const available = card.active;
      const topicCount = available ? (card.topicCount || topics().length) : 0;
      const questionCount = available ? (card.questionCount || learningQuestions().length + (window.JAVA_QUIZ_QUESTIONS || []).length) : 0;
      const completionText = card.href && card.href.includes("frontend")
        ? (window.DIMFrontendStorage ? `${window.DIMFrontendStorage.getStats().percentage}%` : "0%")
        : (card.href && card.href.includes("backend")
          ? (window.DIMBackendStorage ? `${window.DIMBackendStorage.getStats().percentage}%` : "0%")
          : (available ? "0%" : "—"));
      return `<article class="technology-card ${available ? "technology-card-active" : "technology-card-disabled"}">
        <div class="technology-card-top"><span class="technology-icon">${escapeHTML(card.icon)}</span>${available ? "<span class=\"card-status card-status-ready\">Available now</span>" : "<span class=\"card-status\">Coming soon</span>"}</div>
        <h3>${escapeHTML(card.name)}</h3><p>${escapeHTML(card.description)}</p>
        <div class="technology-meta"><span><strong>${card.topicCount ? `${card.topicCount} Levels` : (topicCount || "—")}</strong><small>${card.topicCount ? "Difficulty" : "Topics"}</small></span><span><strong>${questionCount || "—"}</strong><small>Questions</small></span><span><strong>${completionText}</strong><small>Complete</small></span></div>
        ${available ? `<a class="button button-card" href="${card.href}">${card.buttonText || "Start learning"} <span aria-hidden="true">→</span></a>` : `<span class="button button-card button-disabled" aria-disabled="true">Path in progress</span>`}
      </article>`;
    }).join("");
    const topicCount = document.getElementById("hero-topic-count");
    const questionCount = document.getElementById("hero-question-count");
    if (topicCount) topicCount.textContent = String(topics().length);
    if (questionCount) questionCount.textContent = String(learningQuestions().length);

    renderHomeLearning();
  }

  function renderHomeLearning() {
    const continueGrid = document.getElementById("continue-learning-grid");
    const popularGrid = document.getElementById("popular-topics-grid");
    const progressPanel = document.getElementById("home-progress");
    const availableTopics = topics().filter((topic) => topic.contentAvailable);
    const questions = learningQuestions();
    const topicStats = availableTopics.map((topic) => ({ topic, stats: window.DIMStorage.getTopicStats(topic.id, questions) }));
    const started = topicStats.filter(({ stats }) => stats.started).sort((a, b) => b.stats.percentage - a.stats.percentage);
    const popular = availableTopics.slice(0, 3);
    const renderCard = ({ topic, stats }) => `<article class="home-learning-card"><p class="eyebrow">${stats.percentage ? "Continue" : "Start here"}</p><h3>${escapeHTML(topic.name)}</h3><p>${escapeHTML(topic.description)}</p><span><strong>${stats.learned}/${stats.totalQuestions}</strong> learned · ${stats.percentage}% complete</span><span class="progress-topic-meter"><i style="width:${stats.percentage}%"></i></span><a class="button button-secondary" href="${getTopicUrl(topic.id)}">Open topic <span aria-hidden="true">→</span></a></article>`;
    if (continueGrid) continueGrid.innerHTML = (started.length ? started.slice(0, 3) : topicStats.slice(0, 3)).map(renderCard).join("");
    if (popularGrid) popularGrid.innerHTML = popular.map((topic) => ({ topic, stats: window.DIMStorage.getTopicStats(topic.id, questions) })).map(renderCard).join("");
    const learned = topicStats.reduce((sum, item) => sum + item.stats.learned, 0);
    const total = topicStats.reduce((sum, item) => sum + item.stats.totalQuestions, 0);
    const percentage = total ? Math.round((learned / total) * 100) : 0;
    if (progressPanel) progressPanel.innerHTML = `<div class="home-progress-copy"><p class="eyebrow">Saved in this browser</p><h3>${learned} of ${total} questions learned</h3><p>Keep your momentum across theory, question practice, and quizzes.</p><div class="home-progress-bar"><span style="width:${percentage}%"></span></div></div><div><div class="home-progress-value">${percentage}%</div><div class="home-progress-actions"><a class="button button-primary" href="progress.html">View progress</a><a class="button button-secondary" href="topics.html">Explore topics</a></div></div>`;
  }

  window.DIM = { escapeHTML, formatCode, getTopic, getTopicQuestions, getTopicUrl, getQuizUrl, getTopicStatus, renderSearchResults };
  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initGlobalSearch();
    initHome();
  });
})();