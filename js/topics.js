(function () {
  function getTrack() {
    const params = new URLSearchParams(window.location.search);
    const track = params.get("track");
    if (!track) return "java";
    const lower = track.toLowerCase();
    if (lower.startsWith("node")) return "nodejs";
    if (lower.startsWith("sql")) return "sql";
    if (lower.startsWith("mongo")) return "mongodb";
    return "java";
  }

  function getTrackTopics(track) {
    if (track === "nodejs") return window.NODE_TOPICS || [];
    if (track === "sql") return window.SQL_TOPICS || [];
    if (track === "mongodb") return window.MONGO_TOPICS || [];
    return window.JAVA_TOPICS || [];
  }

  function getTrackQuestions(track) {
    if (track === "nodejs") return window.NODE_LEARNING_QUESTIONS || [];
    if (track === "sql") return window.SQL_LEARNING_QUESTIONS || [];
    if (track === "mongodb") return window.MONGO_LEARNING_QUESTIONS || [];
    return window.JAVA_LEARNING_QUESTIONS || [];
  }

  function parseQuery() {
    const params = new URLSearchParams(window.location.search);
    return { topic: params.get("topic"), search: params.get("search"), filter: params.get("filter") || "all", track: getTrack() };
  }

  function topicMatchFilter(topic, filter, trackQuestions) {
    if (!window.DIMStorage) return true;
    const questions = window.DIM ? window.DIM.getTopicQuestions(topic.id) : (trackQuestions || []).filter(q => q.topicId === topic.id);
    const stats = window.DIMStorage.getTopicStats(topic.id, questions);
    if (filter === "not-started") return !stats.started;
    if (filter === "in-progress") return stats.started && !stats.completed;
    if (filter === "completed") return stats.completed;
    return true;
  }

  function renderTopics(filter) {
    const container = document.getElementById("topics-grid");
    const summary = document.getElementById("topics-summary");
    const track = getTrack();
    const trackTopics = getTrackTopics(track);
    const trackQuestions = getTrackQuestions(track);

    if (!container || !trackTopics.length) return;
    const topics = trackTopics.slice().sort((a, b) => a.order - b.order).filter((topic) => topicMatchFilter(topic, filter, trackQuestions));
    const totalLearned = window.DIMStorage ? topics.reduce((sum, t) => sum + window.DIMStorage.getTopicStats(t.id, trackQuestions).learned, 0) : 0;
    container.innerHTML = topics.map((topic) => {
      const status = window.DIM ? window.DIM.getTopicStatus(topic.id) : { label: "Coming soon", className: "status-coming-soon" };
      const canOpen = topic.contentAvailable && window.DIM;
      const stats = window.DIMStorage ? window.DIMStorage.getTopicStats(topic.id, window.DIM.getTopicQuestions(topic.id)) : { learned: 0, totalQuestions: 0, percentage: 0, started: false, completed: false };
      return `<article class="topic-card ${canOpen ? "" : "topic-card-disabled"}" ${canOpen ? `onclick="location='${window.DIM.getTopicUrl(topic.id)}'"` : ""} role="button" tabindex="0" aria-label="${escapeAttr(topic.name)} topic card">
        <div class="topic-card-header"><span class="topic-number">${topic.order}</span><span class="status-badge ${status.className}">${escapeHTML(status.label)}</span></div>
        <h3>${escapeHTML(topic.name)}</h3>
        <p>${escapeHTML(topic.description)}</p>
        <div class="topic-card-meta">
          <span><strong>${stats.totalQuestions}</strong> questions</span>
          <span><strong>${stats.learned}/${stats.totalQuestions}</strong> learned</span>
          <span><strong>${stats.percentage}%</strong> complete</span>
        </div>
        <div class="topic-card-actions">
          ${canOpen ? `<a class="button button-primary" href="${window.DIM.getTopicUrl(topic.id)}">Learn <span aria-hidden="true">→</span></a>` : `<span class="button button-secondary button-disabled" aria-disabled="true">Coming soon</span>`}
          ${canOpen ? `<a class="button button-secondary" href="${window.DIM.getQuizUrl(topic.id)}">Quiz <span aria-hidden="true">→</span></a>` : ``}
        </div>
      </article>`;
    }).join("");
    if (summary) summary.innerHTML = `<strong>${topics.length}</strong> topic${topics.length !== 1 ? "s" : ""} matching <strong>${filter}</strong> · <strong>${totalLearned}</strong> questions learned`;
  }

  function escapeHTML(value) { return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function escapeAttr(value) { return String(value ?? "").replace(/"/g, "&quot;"); }

  function updateHeroForTrack(track) {
    const titles = {
      java: { title: "Java interview topics", subtitle: "Move from fundamentals to JVM internals with a structured path designed for real interview conversations.", badge: "☕ Java", count: "38 topic roadmap" },
      nodejs: { title: "Node.js interview topics", subtitle: "Master the event loop, streams, buffers, clustering, and backend JavaScript architecture.", badge: "🟢 Node.js", count: "8 topic roadmap" },
      sql: { title: "SQL interview topics", subtitle: "Master relational modeling, complex joins, CTEs, window functions, and query optimization.", badge: "🔵 SQL", count: "8 topic roadmap" },
      mongodb: { title: "MongoDB interview topics", subtitle: "Master document schema design, aggregation pipelines, compound indexing, and NoSQL architecture.", badge: "🍃 MongoDB", count: "8 topic roadmap" }
    };
    const info = titles[track] || titles.java;
    const heroH1 = document.querySelector(".page-hero h1");
    const heroP = document.querySelector(".page-hero p:not(.eyebrow)");
    const badgeSpan = document.querySelector(".page-hero-badge span strong");
    const badgeSmall = document.querySelector(".page-hero-badge span small");
    if (heroH1) heroH1.textContent = info.title;
    if (heroP) heroP.textContent = info.subtitle;
    if (badgeSpan) badgeSpan.textContent = info.badge;
    if (badgeSmall) badgeSmall.textContent = info.count;

    document.querySelectorAll(".track-tab").forEach(tab => {
      tab.classList.toggle("active", tab.dataset.track === track);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const track = getTrack();
    updateHeroForTrack(track);

    const filterButtons = document.querySelectorAll(".filter-tab");
    const searchInput = document.getElementById("topic-search");
    let activeFilter = "all";
    filterButtons.forEach((button) => button.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.toggle("active", b === button));
      activeFilter = button.dataset.filter;
      renderTopics(activeFilter);
    }));
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        const term = searchInput.value.trim().toLowerCase();
        const cards = document.querySelectorAll(".topic-card");
        cards.forEach((card) => {
          const text = card.textContent.toLowerCase();
          card.style.display = term ? (text.includes(term) ? "" : "none") : "";
        });
      });
    }
    renderTopics(activeFilter);
  });
})();
