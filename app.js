(() => {
  "use strict";

  const KCSA_DOMAINS = [
    { name: "Kubernetes Cluster Component Security", weight: 22, fullCount: 13 },
    { name: "Kubernetes Security Fundamentals", weight: 22, fullCount: 13 },
    { name: "Kubernetes Threat Model", weight: 16, fullCount: 10 },
    { name: "Platform Security", weight: 16, fullCount: 10 },
    { name: "Overview of Cloud Native Security", weight: 14, fullCount: 8 },
    { name: "Compliance and Security Frameworks", weight: 10, fullCount: 6 }
  ];

  const HISTORY_KEY = "kcsa_attempt_history_v1";
  const PASSING_SCORE = 75;

  const state = {
    mode: "exam", // "exam" | "practice"
    activeExam: null,
    currentIndex: 0,
    answers: {}, // index -> optionIndex
    checked: {}, // index -> boolean (practice mode)
    flagged: new Set(),
    timerInterval: null,
    secondsRemaining: 0,
    secondsElapsed: 0,
    lastResult: null,
    reviewFilter: "all"
  };

  // DOM Elements
  const views = {
    lobby: document.getElementById("view-lobby"),
    exam: document.getElementById("view-exam"),
    results: document.getElementById("view-results")
  };

  const els = {
    bankCount: document.getElementById("bank-count"),
    blueprintList: document.getElementById("blueprint-list"),
    mockGrid: document.getElementById("mock-grid"),
    historySection: document.getElementById("history-section"),
    historyTbody: document.getElementById("history-tbody"),
    btnClearHistory: document.getElementById("btn-clear-history"),

    examModeBadge: document.getElementById("exam-mode-badge"),
    examTitle: document.getElementById("exam-title"),
    examProgressText: document.getElementById("exam-progress-text"),
    examProgressFill: document.getElementById("exam-progress-fill"),
    examTimerWrap: document.getElementById("exam-timer-wrap"),
    examTimerVal: document.getElementById("exam-timer-val"),
    btnExitExam: document.getElementById("btn-exit-exam"),
    btnFinishExam: document.getElementById("btn-finish-exam"),

    qNumberBadge: document.getElementById("q-number-badge"),
    qDomainBadge: document.getElementById("q-domain-badge"),
    qTopicBadge: document.getElementById("q-topic-badge"),
    btnFlag: document.getElementById("btn-flag"),
    flagLabel: document.getElementById("flag-label"),
    qText: document.getElementById("q-text"),
    qOptions: document.getElementById("q-options"),
    qExplanationBox: document.getElementById("q-explanation-box"),
    qExplanationStatus: document.getElementById("q-explanation-status"),
    qExplanationText: document.getElementById("q-explanation-text"),
    btnPrev: document.getElementById("btn-prev"),
    btnCheck: document.getElementById("btn-check"),
    btnNext: document.getElementById("btn-next"),
    navigatorGrid: document.getElementById("navigator-grid"),
    navSummary: document.getElementById("nav-summary"),

    resultsSubtitle: document.getElementById("results-subtitle"),
    resVerdictBadge: document.getElementById("res-verdict-badge"),
    resPercent: document.getElementById("res-percent"),
    resFraction: document.getElementById("res-fraction"),
    resMessage: document.getElementById("res-message"),
    resTime: document.getElementById("res-time"),
    resFlagged: document.getElementById("res-flagged"),
    resDomainBars: document.getElementById("res-domain-bars"),
    reviewList: document.getElementById("review-list"),
    cntAll: document.getElementById("cnt-all"),
    cntIncorrect: document.getElementById("cnt-incorrect"),
    cntFlagged: document.getElementById("cnt-flagged"),
    btnRetake: document.getElementById("btn-retake"),
    btnBackLobby: document.getElementById("btn-back-lobby")
  };

  function getAllQuestions() {
    const mocks = window.KCSA_MOCKS || [];
    return mocks.flatMap((m) => m.questions);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInlineCode(str) {
    const escaped = escapeHtml(str);
    return escaped.replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatDuration(totalSec) {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function formatHumanTime(totalSec) {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins}m ${secs}s`;
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveHistoryEntry(entry) {
    const history = loadHistory();
    history.unshift(entry);
    const trimmed = history.slice(0, 20);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(trimmed));
    } catch {
      // Ignore storage quota issues
    }
  }

  function switchView(name) {
    Object.entries(views).forEach(([key, el]) => {
      el.classList.toggle("active", key === name);
    });
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function buildFullSimulator() {
    const all = getAllQuestions();
    const sampled = [];
    for (const domain of KCSA_DOMAINS) {
      const pool = shuffleArray(all.filter((q) => q.domain === domain.name));
      sampled.push(...pool.slice(0, domain.fullCount));
    }
    return {
      id: "full-60",
      title: "Full 60-Question KCSA Simulator",
      subtitle: "90-minute marathon exam weighted to the exact CNCF KCSA blueprint (60 unique questions sampled from the bank).",
      durationMinutes: 90,
      passingScore: PASSING_SCORE,
      questions: shuffleArray(sampled),
      isFeatured: true
    };
  }

  function buildDomainDrill(domainName) {
    const all = getAllQuestions();
    const pool = shuffleArray(all.filter((q) => q.domain === domainName));
    return {
      id: `drill-${domainName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      title: `Domain Drill: ${domainName}`,
      subtitle: `Focused ${pool.length}-question drill covering ${domainName}.`,
      durationMinutes: Math.max(15, Math.ceil(pool.length * 1.5)),
      passingScore: PASSING_SCORE,
      questions: pool
    };
  }

  function renderLobby() {
    const allQuestions = getAllQuestions();
    els.bankCount.textContent = allQuestions.length;

    // Blueprint list
    els.blueprintList.innerHTML = KCSA_DOMAINS.map((d) => {
      const count = allQuestions.filter((q) => q.domain === d.name).length;
      return `
        <button type="button" class="blueprint-item" data-domain="${escapeHtml(d.name)}">
          <div class="blueprint-item-row">
            <span class="blueprint-domain-name">${escapeHtml(d.name)}</span>
            <span class="blueprint-weight">${d.weight}% · ${count} Qs</span>
          </div>
          <div class="blueprint-bar-track">
            <div class="blueprint-bar-fill" style="width: ${d.weight * 4}%"></div>
          </div>
        </button>
      `;
    }).join("");

    els.blueprintList.querySelectorAll(".blueprint-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const domainName = btn.getAttribute("data-domain");
        startExam(buildDomainDrill(domainName));
      });
    });

    // Mock cards
    const history = loadHistory();
    const bestByExamId = {};
    for (const h of history) {
      if (bestByExamId[h.examId] === undefined || h.percent > bestByExamId[h.examId]) {
        bestByExamId[h.examId] = h.percent;
      }
    }

    const mocks = window.KCSA_MOCKS || [];
    const cards = [
      ...mocks.map((m, idx) => ({ ...m, badge: `MOCK ${idx + 1}`, isFeatured: false })),
      {
        id: "full-60",
        title: "Full 60-Question KCSA Simulator",
        subtitle: "90-minute full-length exam dynamically sampled to the exact CNCF domain weights.",
        durationMinutes: 90,
        questions: { length: 60 },
        badge: "FULL EXAM · 90 MIN",
        isFeatured: true
      }
    ];

    els.mockGrid.innerHTML = cards.map((card) => {
      const best = bestByExamId[card.id];
      const bestHtml = best !== undefined
        ? `<span class="mock-score-pill ${best >= PASSING_SCORE ? "pass" : "fail"}">Best: ${best}%</span>`
        : "";
      return `
        <article class="mock-card ${card.isFeatured ? "featured" : ""}">
          <div>
            <div class="mock-card-top">
              <span class="mock-badge">${escapeHtml(card.badge)}</span>
              ${bestHtml}
            </div>
            <h3 class="mock-title">${escapeHtml(card.title)}</h3>
            <p class="mock-sub">${escapeHtml(card.subtitle)}</p>
          </div>
          <div class="mock-card-footer">
            <span class="mock-specs">${card.questions.length} Qs · ${card.durationMinutes} min</span>
            <button type="button" class="btn btn-primary btn-sm start-mock-btn" data-mock-id="${escapeHtml(card.id)}">
              Start ${state.mode === "exam" ? "Exam" : "Practice"} →
            </button>
          </div>
        </article>
      `;
    }).join("");

    els.mockGrid.querySelectorAll(".start-mock-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-mock-id");
        if (id === "full-60") {
          startExam(buildFullSimulator());
        } else {
          const found = (window.KCSA_MOCKS || []).find((m) => m.id === id);
          if (found) startExam(found);
        }
      });
    });

    // History table
    if (history.length > 0) {
      els.historySection.classList.remove("hidden");
      els.btnClearHistory.classList.remove("hidden");
      els.historyTbody.innerHTML = history.slice(0, 8).map((h) => `
        <tr>
          <td><strong>${escapeHtml(h.title)}</strong></td>
          <td>${escapeHtml(h.mode === "exam" ? "Exam" : "Practice")}</td>
          <td><code>${h.correct}/${h.total} (${h.percent}%)</code></td>
          <td><span class="mock-score-pill ${h.percent >= PASSING_SCORE ? "pass" : "fail"}">${h.percent >= PASSING_SCORE ? "PASS" : "REVIEW"}</span></td>
          <td>${formatHumanTime(h.timeSpent)}</td>
          <td>${escapeHtml(h.date)}</td>
        </tr>
      `).join("");
    } else {
      els.historySection.classList.add("hidden");
      els.btnClearHistory.classList.add("hidden");
    }
  }

  function startExam(examObj) {
    stopTimer();
    state.activeExam = examObj;
    state.currentIndex = 0;
    state.answers = {};
    state.checked = {};
    state.flagged = new Set();
    state.secondsElapsed = 0;
    state.secondsRemaining = examObj.durationMinutes * 60;

    els.examTitle.textContent = examObj.title;
    els.examModeBadge.textContent = state.mode === "exam" ? "EXAM MODE" : "PRACTICE MODE";

    if (state.mode === "exam") {
      els.examTimerWrap.querySelector(".exam-stat-label").textContent = "Remaining";
      updateTimerDisplay();
    } else {
      els.examTimerWrap.querySelector(".exam-stat-label").textContent = "Elapsed";
      els.examTimerWrap.classList.remove("warn", "danger");
      els.examTimerVal.textContent = "00:00";
    }

    state.timerInterval = setInterval(() => {
      state.secondsElapsed += 1;
      if (state.mode === "exam") {
        state.secondsRemaining = Math.max(0, state.secondsRemaining - 1);
        updateTimerDisplay();
        if (state.secondsRemaining === 0) {
          finishExam();
        }
      } else {
        els.examTimerVal.textContent = formatDuration(state.secondsElapsed);
      }
    }, 1000);

    switchView("exam");
    renderQuestion();
  }

  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function updateTimerDisplay() {
    els.examTimerVal.textContent = formatDuration(state.secondsRemaining);
    els.examTimerWrap.classList.toggle("warn", state.secondsRemaining <= 300 && state.secondsRemaining > 60);
    els.examTimerWrap.classList.toggle("danger", state.secondsRemaining <= 60);
  }

  function renderQuestion() {
    const exam = state.activeExam;
    const total = exam.questions.length;
    const idx = state.currentIndex;
    const q = exam.questions[idx];
    const selected = state.answers[idx];
    const isChecked = state.mode === "practice" && Boolean(state.checked[idx]);
    const isFlagged = state.flagged.has(idx);

    els.examProgressText.textContent = `${idx + 1} / ${total}`;
    els.examProgressFill.style.width = `${((idx + 1) / total) * 100}%`;

    els.qNumberBadge.textContent = `Q${idx + 1}`;
    els.qDomainBadge.textContent = q.domain;
    els.qTopicBadge.textContent = q.topic;
    els.btnFlag.classList.toggle("flagged", isFlagged);
    els.btnFlag.setAttribute("aria-pressed", String(isFlagged));
    els.flagLabel.textContent = isFlagged ? "Flagged" : "Flag";

    els.qText.innerHTML = formatInlineCode(q.question);

    const letters = ["A", "B", "C", "D"];
    els.qOptions.innerHTML = q.options.map((opt, optIdx) => {
      const classes = ["option-btn"];
      if (selected === optIdx) classes.push("selected");
      if (isChecked) {
        if (optIdx === q.correct) classes.push("correct");
        else if (selected === optIdx && optIdx !== q.correct) classes.push("incorrect");
      }
      return `
        <button type="button" class="${classes.join(" ")}" data-opt="${optIdx}" role="radio" aria-checked="${selected === optIdx}" ${isChecked ? "disabled" : ""}>
          <span class="option-key">${letters[optIdx]}</span>
          <span class="option-text">${formatInlineCode(opt)}</span>
        </button>
      `;
    }).join("");

    els.qOptions.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (isChecked) return;
        const optIdx = Number(btn.getAttribute("data-opt"));
        state.answers[idx] = optIdx;
        renderQuestion();
      });
    });

    // Practice mode check & explanation
    if (state.mode === "practice") {
      els.btnCheck.classList.remove("hidden");
      els.btnCheck.disabled = selected === undefined || isChecked;
    } else {
      els.btnCheck.classList.add("hidden");
    }

    if (isChecked) {
      const gotItRight = selected === q.correct;
      els.qExplanationBox.classList.remove("hidden", "is-correct", "is-incorrect");
      els.qExplanationBox.classList.add(gotItRight ? "is-correct" : "is-incorrect");
      els.qExplanationStatus.textContent = gotItRight
        ? "✓ Correct"
        : `✕ Incorrect — Correct answer is ${letters[q.correct]}`;
      els.qExplanationText.innerHTML = formatInlineCode(q.explanation);
    } else {
      els.qExplanationBox.classList.add("hidden");
    }

    els.btnPrev.disabled = idx === 0;
    els.btnNext.textContent = idx === total - 1 ? "Finish & Score" : "Next →";

    renderNavigator();
  }

  function renderNavigator() {
    const total = state.activeExam.questions.length;
    const answeredCount = Object.keys(state.answers).length;
    els.navSummary.textContent = `${answeredCount} / ${total} answered`;

    els.navigatorGrid.innerHTML = state.activeExam.questions.map((_, i) => {
      const classes = ["nav-tile"];
      if (i === state.currentIndex) classes.push("current");
      if (state.answers[i] !== undefined) classes.push("answered");
      if (state.flagged.has(i)) classes.push("flagged");
      return `<button type="button" class="${classes.join(" ")}" data-nav="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`;
    }).join("");

    els.navigatorGrid.querySelectorAll(".nav-tile").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.currentIndex = Number(btn.getAttribute("data-nav"));
        renderQuestion();
      });
    });
  }

  function finishExam() {
    stopTimer();
    const exam = state.activeExam;
    const total = exam.questions.length;
    let correct = 0;
    const domainStats = {};

    exam.questions.forEach((q, idx) => {
      if (!domainStats[q.domain]) {
        domainStats[q.domain] = { total: 0, correct: 0 };
      }
      domainStats[q.domain].total += 1;
      if (state.answers[idx] === q.correct) {
        correct += 1;
        domainStats[q.domain].correct += 1;
      }
    });

    const percent = Math.round((correct / total) * 100);
    const passed = percent >= PASSING_SCORE;

    state.lastResult = {
      exam,
      correct,
      total,
      percent,
      passed,
      timeSpent: state.secondsElapsed,
      flaggedCount: state.flagged.size,
      domainStats,
      answers: { ...state.answers },
      flagged: new Set(state.flagged)
    };

    saveHistoryEntry({
      examId: exam.id,
      title: exam.title,
      mode: state.mode,
      correct,
      total,
      percent,
      timeSpent: state.secondsElapsed,
      date: new Date().toLocaleDateString()
    });

    state.reviewFilter = "all";
    renderResults();
    switchView("results");
  }

  function renderResults() {
    const res = state.lastResult;
    els.resultsSubtitle.textContent = `${res.exam.title} · ${state.mode === "exam" ? "Exam Mode" : "Practice Mode"}`;
    els.resVerdictBadge.textContent = res.passed ? "PASSED" : "NEEDS REVIEW";
    els.resVerdictBadge.className = `verdict-badge ${res.passed ? "pass" : "fail"}`;
    els.resPercent.textContent = `${res.percent}%`;
    els.resFraction.textContent = `${res.correct} / ${res.total} correct`;
    els.resMessage.textContent = res.passed
      ? "Strong performance. You cleared the 75% KCSA passing benchmark."
      : "Below the 75% KCSA passing benchmark. Review your weaker domains below and try another mock.";
    els.resTime.textContent = formatHumanTime(res.timeSpent);
    els.resFlagged.textContent = String(res.flaggedCount);

    // Domain bars
    const domainEntries = Object.entries(res.domainStats);
    els.resDomainBars.innerHTML = domainEntries.map(([name, stat]) => {
      const pct = Math.round((stat.correct / stat.total) * 100);
      return `
        <div class="domain-bar-row">
          <div class="domain-bar-head">
            <span class="domain-bar-name">${escapeHtml(name)}</span>
            <span class="domain-bar-stat">${stat.correct}/${stat.total} (${pct}%)</span>
          </div>
          <div class="domain-bar-track">
            <div class="domain-bar-fill ${pct >= PASSING_SCORE ? "pass" : "fail"}" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    }).join("");

    // Review counts
    const incorrectCount = res.total - res.correct;
    els.cntAll.textContent = res.total;
    els.cntIncorrect.textContent = incorrectCount;
    els.cntFlagged.textContent = res.flagged.size;

    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.getAttribute("data-filter") === state.reviewFilter);
    });

    renderReviewList();
  }

  function renderReviewList() {
    const res = state.lastResult;
    const letters = ["A", "B", "C", "D"];

    const items = res.exam.questions
      .map((q, idx) => ({ q, idx, userAns: res.answers[idx], isFlagged: res.flagged.has(idx) }))
      .filter((item) => {
        const isCorrect = item.userAns === item.q.correct;
        if (state.reviewFilter === "incorrect") return !isCorrect;
        if (state.reviewFilter === "flagged") return item.isFlagged;
        return true;
      });

    if (items.length === 0) {
      els.reviewList.innerHTML = `<div class="panel"><p style="margin:0;color:var(--text-secondary)">No questions match this filter.</p></div>`;
      return;
    }

    els.reviewList.innerHTML = items.map(({ q, idx, userAns, isFlagged }) => {
      const isCorrect = userAns === q.correct;
      const userText = userAns !== undefined
        ? `${letters[userAns]}. ${formatInlineCode(q.options[userAns])}`
        : "Unanswered";
      const correctText = `${letters[q.correct]}. ${formatInlineCode(q.options[q.correct])}`;

      return `
        <article class="review-item ${isCorrect ? "" : "is-incorrect"}">
          <div class="review-item-head">
            <div class="question-tags">
              <span class="q-num">Q${idx + 1}</span>
              <span class="domain-pill">${escapeHtml(q.domain)}</span>
              <span class="topic-pill">${escapeHtml(q.topic)}</span>
              ${isFlagged ? `<span class="topic-pill" style="background:var(--status-flag-soft);color:#b45309">⚑ Flagged</span>` : ""}
            </div>
            <span class="mock-score-pill ${isCorrect ? "pass" : "fail"}">${isCorrect ? "Correct" : "Incorrect"}</span>
          </div>
          <p class="review-q">${formatInlineCode(q.question)}</p>
          <div class="review-answers">
            ${!isCorrect ? `<div class="review-ans-line wrong">Your answer: ${userText}</div>` : ""}
            <div class="review-ans-line correct">Correct answer: ${correctText}</div>
          </div>
          <p class="review-rationale"><strong>Explanation:</strong> ${formatInlineCode(q.explanation)}</p>
        </article>
      `;
    }).join("");
  }

  // Event Listeners
  document.querySelectorAll(".mode-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.getAttribute("data-mode");
      document.querySelectorAll(".mode-option").forEach((el) => {
        const active = el === btn;
        el.classList.toggle("active", active);
        el.setAttribute("aria-checked", String(active));
      });
      renderLobby();
    });
  });

  els.btnClearHistory.addEventListener("click", () => {
    localStorage.removeItem(HISTORY_KEY);
    renderLobby();
  });

  els.btnExitExam.addEventListener("click", () => {
    stopTimer();
    renderLobby();
    switchView("lobby");
  });

  els.btnFinishExam.addEventListener("click", () => {
    finishExam();
  });

  els.btnFlag.addEventListener("click", () => {
    const idx = state.currentIndex;
    if (state.flagged.has(idx)) state.flagged.delete(idx);
    else state.flagged.add(idx);
    renderQuestion();
  });

  els.btnPrev.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion();
    }
  });

  els.btnNext.addEventListener("click", () => {
    if (state.currentIndex < state.activeExam.questions.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      finishExam();
    }
  });

  els.btnCheck.addEventListener("click", () => {
    state.checked[state.currentIndex] = true;
    renderQuestion();
  });

  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.reviewFilter = pill.getAttribute("data-filter");
      document.querySelectorAll(".filter-pill").forEach((p) => p.classList.toggle("active", p === pill));
      renderReviewList();
    });
  });

  els.btnRetake.addEventListener("click", () => {
    if (!state.lastResult) return;
    if (state.lastResult.exam.id === "full-60") {
      startExam(buildFullSimulator());
    } else {
      startExam(state.lastResult.exam);
    }
  });

  els.btnBackLobby.addEventListener("click", () => {
    renderLobby();
    switchView("lobby");
  });

  // Keyboard shortcuts during active exam
  document.addEventListener("keydown", (e) => {
    if (!views.exam.classList.contains("active")) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const key = e.key.toLowerCase();
    if (["1", "2", "3", "4"].includes(key)) {
      const optIdx = Number(key) - 1;
      const isChecked = state.mode === "practice" && Boolean(state.checked[state.currentIndex]);
      if (!isChecked && optIdx < state.activeExam.questions[state.currentIndex].options.length) {
        state.answers[state.currentIndex] = optIdx;
        renderQuestion();
      }
    } else if (key === "n") {
      if (state.currentIndex < state.activeExam.questions.length - 1) {
        state.currentIndex += 1;
        renderQuestion();
      }
    } else if (key === "p") {
      if (state.currentIndex > 0) {
        state.currentIndex -= 1;
        renderQuestion();
      }
    } else if (key === "f") {
      els.btnFlag.click();
    }
  });

  // Init
  renderLobby();
})();
