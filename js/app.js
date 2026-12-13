/* =========================================================
   LingoStep — Main Application Controller
   ========================================================= */

(function () {
  const C = window.LingoCurriculum;
  const L = window.LingoLanguages;
  const Sub = window.LingoSubjects;
  const S = window.LingoStorage;
  const Speech = window.LingoSpeech;

  // Helpers
  const $ = (id) => document.getElementById(id);
  const esc = (str) =>
    String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showToast(msg) {
    const container = $("toast-container");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  // =========================================================
  // Confetti Effect
  // =========================================================
  function launchConfetti() {
    const canvas = $("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#4f46e5", "#10b981", "#f59e0b", "#f97316", "#ec4899", "#06b6d4"];
    const particles = Array.from({ length: 85 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 7 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 4,
      vy: 2.5 + Math.random() * 4.5,
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 10
    }));

    let frames = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        p.vy += 0.06;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frames += 1;
      if (frames < 120) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  // =========================================================
  // Theme Handling
  // =========================================================
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = $("theme-toggle-btn");
    if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
    const metaTheme = $("meta-theme-color");
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#0b1120" : "#4f46e5");
    }
  }

  // =========================================================
  // Onboarding & Placement Test State
  // =========================================================
  const obState = {
    step: 1,
    name: "",
    avatar: "🦊",
    langId: "en",
    goal: "okul",
    gradeId: "lise_9_10",
    dailyGoalXp: 60,
    ptIndex: 0,
    ptCorrect: 0,
    ptWeighted: 0,
    determinedLevel: "A1",
    isRetake: false
  };

  function openOnboarding(isRetake = false, prefillName = "") {
    obState.isRetake = isRetake;
    const st = S.getState();
    obState.name = st.profile.name || prefillName || "";
    obState.avatar = st.profile.avatar || "🦊";
    obState.langId = st.profile.activeLang || "en";
    obState.goal = st.profile.goal || "okul";
    obState.gradeId = st.profile.gradeId || "lise_9_10";
    obState.dailyGoalXp = st.profile.dailyGoalXp || 60;
    obState.ptIndex = 0;
    obState.ptCorrect = 0;
    obState.ptWeighted = 0;

    $("ob-name").value = obState.name;
    document.querySelectorAll("#ob-avatar-picker .avatar-opt").forEach((b) => {
      b.classList.toggle("selected", b.dataset.avatar === obState.avatar);
    });
    document.querySelectorAll("#ob-lang-grid .choice-card").forEach((b) => {
      b.classList.toggle("selected", b.dataset.lang === obState.langId);
    });
    document.querySelectorAll("#ob-goal-grid .choice-card").forEach((b) => {
      b.classList.toggle("selected", b.dataset.value === obState.goal);
    });
    document.querySelectorAll("#ob-grade-grid .choice-row").forEach((b) => {
      b.classList.toggle("selected", b.dataset.value === obState.gradeId);
    });
    document.querySelectorAll("#ob-daily-goal .pill-opt").forEach((b) => {
      b.classList.toggle("selected", Number(b.dataset.value) === Number(obState.dailyGoalXp));
    });

    $("auth-loading-screen").classList.add("hidden");
    $("auth-screen").classList.add("hidden");
    $("app-shell").classList.add("hidden");
    $("onboarding-screen").classList.remove("hidden");
    $("pt-cancel-retake-btn").classList.toggle("hidden", !isRetake);

    if (isRetake) {
      startPlacementQuiz();
    } else {
      setOnboardingStep(1);
    }
  }

  function setOnboardingStep(stepNum) {
    obState.step = stepNum;
    [1, 2, 3, 4].forEach((n) => {
      const sec = $("ob-step-" + n);
      if (sec) sec.classList.toggle("active", n === stepNum);
      const dot = document.querySelector(`.step-dot[data-step="${n}"]`);
      if (dot) {
        dot.classList.toggle("active", n === stepNum);
        dot.classList.toggle("done", n < stepNum);
      }
    });
  }

  function startPlacementQuiz() {
    obState.ptIndex = 0;
    obState.ptCorrect = 0;
    obState.ptWeighted = 0;
    setOnboardingStep(3);
    renderPlacementQuestion();
  }

  function renderPlacementQuestion() {
    const qList = L.getPlacementTest(obState.langId);
    const langInfo = L.getLanguage(obState.langId);
    const q = qList[obState.ptIndex];
    $("pt-counter").textContent = `Soru ${obState.ptIndex + 1} / ${qList.length}`;
    $("pt-progress-bar").style.width = `${((obState.ptIndex + 1) / qList.length) * 100}%`;
    $("pt-level-tag").textContent = `${langInfo.flag} ${langInfo.name} • Zorluk: ${q.level}`;

    const keys = ["A", "B", "C", "D"];
    const box = $("pt-question-box");
    box.innerHTML = `
      <div class="pt-prompt">${esc(q.category)}</div>
      <div class="pt-question">${esc(q.question)}</div>
      <div class="pt-options">
        ${q.options
          .map(
            (opt, idx) => `
          <button type="button" class="pt-opt-btn" data-idx="${idx}">
            <span class="pt-opt-key">${keys[idx]}</span>
            <span>${esc(opt)}</span>
          </button>`
          )
          .join("")}
      </div>
    `;

    box.querySelectorAll(".pt-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = Number(btn.dataset.idx);
        if (chosen === q.answer) {
          obState.ptCorrect += 1;
          obState.ptWeighted += q.weight;
        }
        advancePlacement();
      });
    });
  }

  function advancePlacement() {
    const qList = L.getPlacementTest(obState.langId);
    obState.ptIndex += 1;
    if (obState.ptIndex >= qList.length) {
      obState.determinedLevel = L.evaluatePlacement(
        obState.langId,
        obState.ptCorrect,
        obState.ptWeighted,
        obState.gradeId
      );
      showPlacementResult(false);
    } else {
      renderPlacementQuestion();
    }
  }

  function showPlacementResult(skipped) {
    setOnboardingStep(4);
    const lvlInfo = C.LEVELS[obState.determinedLevel] || C.LEVELS.A1;
    const gradeInfo = C.GRADES[obState.gradeId] || C.GRADES.lise_9_10;
    const langInfo = L.getLanguage(obState.langId);
    const totalPt = L.getPlacementTest(obState.langId).length;

    $("ob-result-badge").textContent = lvlInfo.code;
    $("ob-result-title").textContent = skipped
      ? `${langInfo.flag} ${langInfo.name}: Sıfırdan Harika Bir Başlangıç (${lvlInfo.code})`
      : `${langInfo.flag} ${langInfo.name} Seviyen: ${lvlInfo.code} — ${lvlInfo.name}`;
    $("ob-result-desc").textContent = lvlInfo.desc;
    $("ob-res-grade").textContent = gradeInfo.shortLabel;
    $("ob-res-score").textContent = skipped
      ? "Başlangıç Seçildi"
      : `${obState.ptCorrect} / ${totalPt}`;
    $("ob-res-goal").textContent = `${obState.dailyGoalXp} XP / gün`;

    const ul = $("ob-plan-list");
    ul.innerHTML = gradeInfo.planBullets
      .map((b) => `<li>${esc(b)}</li>`)
      .concat([`<li>📚 Okul Dersleri sekmesinde Matematik, Fen, Edebiyat ve Sosyal derslerin seni bekliyor!</li>`])
      .join("");
    launchConfetti();
  }

  function bindOnboardingEvents() {
    $("ob-avatar-picker").addEventListener("click", (e) => {
      const btn = e.target.closest(".avatar-opt");
      if (!btn) return;
      obState.avatar = btn.dataset.avatar;
      document.querySelectorAll("#ob-avatar-picker .avatar-opt").forEach((b) =>
        b.classList.toggle("selected", b === btn)
      );
    });

    $("ob-lang-grid").addEventListener("click", (e) => {
      const btn = e.target.closest(".choice-card");
      if (!btn) return;
      obState.langId = btn.dataset.lang;
      document.querySelectorAll("#ob-lang-grid .choice-card").forEach((b) =>
        b.classList.toggle("selected", b === btn)
      );
    });

    $("ob-goal-grid").addEventListener("click", (e) => {
      const btn = e.target.closest(".choice-card");
      if (!btn) return;
      obState.goal = btn.dataset.value;
      document.querySelectorAll("#ob-goal-grid .choice-card").forEach((b) =>
        b.classList.toggle("selected", b === btn)
      );
    });

    $("ob-grade-grid").addEventListener("click", (e) => {
      const btn = e.target.closest(".choice-row");
      if (!btn) return;
      obState.gradeId = btn.dataset.value;
      document.querySelectorAll("#ob-grade-grid .choice-row").forEach((b) =>
        b.classList.toggle("selected", b === btn)
      );
    });

    $("ob-daily-goal").addEventListener("click", (e) => {
      const btn = e.target.closest(".pill-opt");
      if (!btn) return;
      obState.dailyGoalXp = Number(btn.dataset.value);
      document.querySelectorAll("#ob-daily-goal .pill-opt").forEach((b) =>
        b.classList.toggle("selected", b === btn)
      );
    });

    $("ob-next-1").addEventListener("click", () => {
      const val = $("ob-name").value.trim();
      obState.name = val || "Öğrenci";
      setOnboardingStep(2);
    });

    $("ob-back-2").addEventListener("click", () => setOnboardingStep(1));

    $("ob-skip-test").addEventListener("click", () => {
      obState.determinedLevel = "A1";
      obState.ptCorrect = 0;
      showPlacementResult(true);
    });

    $("ob-start-test").addEventListener("click", () => startPlacementQuiz());

    $("pt-idk-btn").addEventListener("click", () => advancePlacement());

    $("pt-cancel-retake-btn").addEventListener("click", () => {
      $("onboarding-screen").classList.add("hidden");
      $("app-shell").classList.remove("hidden");
      renderAll();
    });

    $("ob-finish-btn").addEventListener("click", () => {
      const totalPt = L.getPlacementTest(obState.langId).length;
      const langInfo = L.getLanguage(obState.langId);
      S.updateProfile({
        name: obState.name || S.getState().profile.name || "Öğrenci",
        avatar: obState.avatar,
        activeLang: obState.langId,
        goal: obState.goal,
        gradeId: obState.gradeId,
        dailyGoalXp: obState.dailyGoalXp,
        level: obState.determinedLevel,
        placementScore: `${obState.ptCorrect}/${totalPt}`,
        onboardingDone: true
      });
      $("onboarding-screen").classList.add("hidden");
      $("app-shell").classList.remove("hidden");
      practiceFilterLang = obState.langId;
      practiceFilterLevel = obState.determinedLevel;
      subjectsFilterGrade = obState.gradeId;
      switchView("dashboard");
      showToast(`Hoş geldin ${S.getState().profile.name}! ${langInfo.flag} ${langInfo.name} seviyen ${obState.determinedLevel} olarak kaydedildi.`);
    });
  }

  // =========================================================
  // Navigation & Views
  // =========================================================
  let currentView = "dashboard";
  let practiceFilterLang = "en";
  let practiceFilterLevel = "A1";
  let subjectsFilterGrade = "lise_9_10";
  let vocabActiveTab = "learned";

  const VIEW_TITLES = {
    dashboard: "Günlük Plan",
    subjects: "Okul Dersleri",
    practice: "Etkinlik Merkezi",
    vocab: "Kelime Defterim",
    progress: "Seri & Geçmiş"
  };

  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === "view-" + viewName);
    });
    document.querySelectorAll(".nav-item, .mnav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    $("topbar-title").textContent = VIEW_TITLES[viewName] || "LingoStep";
    renderAll();
  }

  // =========================================================
  // Render Functions
  // =========================================================
  function renderTopbarAndSidebar() {
    const st = S.getState();
    const prof = st.profile;
    const activeLang = prof.activeLang || "en";
    const langInfo = L.getLanguage(activeLang);
    const grade = C.GRADES[prof.gradeId] || C.GRADES.lise_9_10;
    const streak = S.getStreakInfo();
    const today = S.getLocalDateStr();

    $("sidebar-avatar").textContent = prof.avatar || "🦊";
    $("sidebar-name").textContent = prof.name || "Öğrenci";
    $("sidebar-meta").textContent = `${grade.shortLabel} • ${langInfo.flag} ${prof.level}`;
    $("nav-vocab-count").textContent = Object.keys(st.learnedWords).length;

    $("topbar-date").textContent = S.formatTurkishDate(today);
    $("topbar-streak-count").textContent = streak.currentStreak;
    $("topbar-streak-btn").classList.toggle("active-today", streak.activeToday);
    $("topbar-total-xp").textContent = st.totalXp;
    $("topbar-level-badge").textContent = `${langInfo.flag} ${prof.level}`;
  }

  function renderDashboard() {
    const st = S.getState();
    const prof = st.profile;
    const activeLang = prof.activeLang || "en";
    const langInfo = L.getLanguage(activeLang);
    const grade = C.GRADES[prof.gradeId] || C.GRADES.lise_9_10;
    const lvlInfo = C.LEVELS[prof.level] || C.LEVELS.A1;
    const todayStr = S.getLocalDateStr();
    const todayRec = S.getTodayRecord();
    const streak = S.getStreakInfo();
    const dailyPlan = [
      ...L.getDailyPlan(activeLang, prof.level, prof.gradeId, todayStr),
      Sub.getDailySubjectTask(prof.gradeId, todayStr)
    ];

    // Language Switcher Bar
    const langBar = $("dash-lang-bar");
    const langLevels = prof.langLevels || { en: prof.level };
    langBar.innerHTML = L.LANGUAGE_ORDER.map((id) => {
      const info = L.getLanguage(id);
      const lvl = langLevels[id] || "A1";
      const isActive = id === activeLang;
      return `
        <button type="button" class="lang-chip ${isActive ? "active" : ""}" data-lang="${id}">
          <span>${info.flag}</span>
          <span>${esc(info.name)}</span>
          <span class="lang-chip-lvl">${esc(lvl)}</span>
        </button>`;
    }).join("");

    langBar.querySelectorAll(".lang-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        if (nextLang === activeLang) return;
        const updated = S.setActiveLanguage(nextLang);
        const nextInfo = L.getLanguage(nextLang);
        practiceFilterLang = nextLang;
        practiceFilterLevel = updated.level;
        renderAll();
        showToast(`${nextInfo.flag} ${nextInfo.name} (${updated.level}) aktif dil olarak seçildi!`);
      });
    });

    // Hero Greeting
    $("dash-grade-badge").textContent = `${grade.label} • ${langInfo.flag} ${langInfo.name} ${prof.level}`;
    const hour = new Date().getHours();
    const timeGreet = hour < 12 ? "Günaydın" : hour < 18 ? "İyi günler" : "İyi akşamlar";
    $("dash-greeting").textContent = `${timeGreet}, ${prof.name}! Bugünkü hedeflerine hazır mısın?`;
    $("dash-motivation").textContent = `${langInfo.name} (${prof.level}) ve ${grade.shortLabel} dersleri için günlük koçun hazır.`;

    // Daily XP Ring
    const goalXp = prof.dailyGoalXp || 60;
    const pct = Math.min(1, todayRec.xp / goalXp);
    const circumference = 314.16;
    $("daily-xp-ring").style.strokeDashoffset = String(circumference * (1 - pct));
    $("dash-today-xp").textContent = todayRec.xp;
    $("dash-goal-xp").textContent = `/ ${goalXp} XP`;

    // Quick review button label
    const mCount = st.mistakes.length;
    const revBtn = $("dash-quick-review-btn");
    revBtn.textContent = mCount > 0 ? `🧠 Hatalarımı Tekrarla (${mCount})` : "🧠 Hızlı Karma Pratik";

    // Streak Card
    $("dash-streak-num").textContent = streak.currentStreak;
    $("dash-best-streak").textContent = `${streak.bestStreak} gün`;
    if (streak.activeToday) {
      $("dash-streak-msg").textContent = `Harika! Bugünkü serini güvenceye aldın (${streak.currentStreak} gün üst üste 🔥).`;
    } else if (streak.atRisk) {
      $("dash-streak-msg").textContent = `⚠️ ${streak.currentStreak} günlük serin devam ediyor! Kaybetmemek için bugün 1 etkinlik yap.`;
    } else {
      $("dash-streak-msg").textContent = "Yeni bir günlük seri başlatmak için bugün en az 1 etkinlik tamamla!";
    }

    const last7 = S.getLastNDays(7);
    $("dash-week-strip").innerHTML = last7
      .map(
        (d) => `
      <div class="day-chip ${d.active ? "done" : ""} ${d.isToday ? "today" : ""}" title="${esc(d.dateStr)} • ${d.xp} XP">
        <div class="day-chip-dot">${d.active ? "🔥" : d.dayNum}</div>
        <small>${esc(d.weekday)}</small>
      </div>`
      )
      .join("");

    // Daily Tasks Grid
    const completedCount = dailyPlan.filter((t) => todayRec.completedTaskIds.includes(t.id)).length;
    $("dash-completed-counter").textContent = `${completedCount} / ${dailyPlan.length} Tamamlandı`;
    $("dash-daily-subtitle").textContent = `${langInfo.name} (${prof.level}) + ${grade.shortLabel} dersleri için bugüne özel hazırlandı.`;

    const tasksGrid = $("daily-tasks-grid");
    tasksGrid.innerHTML = dailyPlan
      .map((task) => {
        const isDone = todayRec.completedTaskIds.includes(task.id);
        return `
        <article class="task-card ${isDone ? "completed" : ""}">
          <div>
            <div class="task-top">
              <div class="task-icon-box">${task.icon}</div>
              <div class="task-meta-pills">
                <span class="xp-tag">+${task.xp} XP</span>
                <span class="text-sm text-muted">⏱ ${esc(task.duration)}</span>
              </div>
            </div>
            <div class="task-body mt-12">
              <h4>${esc(task.title)}</h4>
              <p>${esc(task.desc)}</p>
            </div>
          </div>
          <div class="task-foot">
            <span class="task-status-text">${isDone ? "✅ Tamamlandı" : "⏳ Bekliyor"}</span>
            <button type="button" class="btn ${isDone ? "btn-outline" : "btn-primary"} start-daily-btn" data-task-id="${esc(task.id)}">
              ${isDone ? "Tekrar Yap" : "Başla →"}
            </button>
          </div>
        </article>`;
      })
      .join("");

    tasksGrid.querySelectorAll(".start-daily-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const task = dailyPlan.find((t) => t.id === btn.dataset.taskId);
        if (task) launchActivity(task);
      });
    });

    // Word of the Day
    const wotd = L.getWordOfTheDay(activeLang, prof.level, todayStr);
    $("wotd-word").textContent = `${langInfo.flag} ${wotd.word} (${wotd.pos})`;
    $("wotd-meaning").textContent = wotd.tr;
    $("wotd-ex-en").textContent = `"${wotd.enEx}"`;
    $("wotd-ex-tr").textContent = wotd.trEx;
    $("wotd-speak-btn").onclick = () =>
      Speech.speak(wotd.speakText || `${wotd.word}. ${wotd.enEx}`, 0.94, langInfo.speechLang);

    // CEFR Level Journey
    const order = ["A1", "A2", "B1", "B2"];
    const curIdx = order.indexOf(prof.level);
    document.querySelectorAll("#dash-cefr-steps .cefr-node").forEach((node) => {
      const idx = order.indexOf(node.dataset.lvl);
      node.classList.toggle("passed", idx < curIdx);
      node.classList.toggle("current", idx === curIdx);
    });
    $("dash-level-tip").textContent = `${langInfo.name} (${prof.level}): ${lvlInfo.tip}`;
  }

  function renderSubjectsView() {
    const st = S.getState();
    const gradeInfo = C.GRADES[subjectsFilterGrade] || C.GRADES.lise_9_10;

    document.querySelectorAll("#subjects-grade-filter .filter-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.grade === subjectsFilterGrade);
    });

    const grid = $("subjects-grid");
    grid.innerHTML = Sub.SUBJECT_ORDER.map((subjId) => {
      const subj = Sub.getSubject(subjId);
      const stat = (st.subjectStats && st.subjectStats[subjId]) || { completed: 0, correct: 0, total: 0 };
      const acc = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;

      return `
        <article class="subject-card">
          <div>
            <div class="subject-card-head">
              <div class="subject-icon-box" style="background: ${subj.accent}1a; color: ${subj.accent};">${subj.icon}</div>
              <span class="badge badge-indigo">${esc(gradeInfo.shortLabel)}</span>
            </div>
            <div class="task-body mt-12">
              <h4>${esc(subj.name)}</h4>
              <p>${esc(subj.desc)}</p>
            </div>
          </div>
          <div class="subject-stats-row">
            <span>✅ ${stat.completed} Tamamlandı</span>
            <span>🎯 Başarı: %${acc}</span>
          </div>
          <div class="subject-card-actions">
            <button type="button" class="btn btn-outline start-subj-cards-btn" data-subj="${subj.id}">🃏 Kavram Kartları</button>
            <button type="button" class="btn btn-primary start-subj-quiz-btn" data-subj="${subj.id}">📝 Konu Testi</button>
          </div>
        </article>`;
    }).join("");

    grid.querySelectorAll(".start-subj-cards-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const subj = Sub.getSubject(btn.dataset.subj);
        launchActivity({
          id: null,
          type: "subject_cards",
          subjectId: subj.id,
          gradeId: subjectsFilterGrade,
          title: `${subj.name} Kavram Kartları (${gradeInfo.shortLabel})`,
          xp: 20,
          level: gradeInfo.shortLabel,
          seed: Math.floor(Math.random() * 1000)
        });
      });
    });

    grid.querySelectorAll(".start-subj-quiz-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const subj = Sub.getSubject(btn.dataset.subj);
        launchActivity({
          id: null,
          type: "subject_quiz",
          subjectId: subj.id,
          gradeId: subjectsFilterGrade,
          title: `${subj.name} Konu Testi (${gradeInfo.shortLabel})`,
          xp: 25,
          level: gradeInfo.shortLabel,
          seed: Math.floor(Math.random() * 1000)
        });
      });
    });
  }

  function renderPracticeCenter() {
    const langBar = $("practice-lang-filter");
    langBar.innerHTML = L.LANGUAGE_ORDER.map((id) => {
      const info = L.getLanguage(id);
      return `<button type="button" class="filter-pill ${id === practiceFilterLang ? "active" : ""}" data-lang="${id}">${info.flag} ${esc(info.name)}</button>`;
    }).join("");

    document.querySelectorAll("#practice-level-filter .filter-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.lvl === practiceFilterLevel);
    });

    const langInfo = L.getLanguage(practiceFilterLang);
    const lvl = practiceFilterLevel;
    const modes = [
      {
        type: "vocab",
        icon: "🃏",
        title: `${langInfo.flag} ${langInfo.name} ${lvl} Kelime Kartları`,
        desc: `5 yeni ${langInfo.name} kelimeyi sesli öğren, ardından anlam testini çöz.`,
        xp: 20
      },
      {
        type: "grammar",
        icon: "✍️",
        title: `${langInfo.name} ${lvl} Dilbilgisi`,
        desc: "Türkçe detaylı açıklamalarla 5 dilbilgisi sorusu çöz.",
        xp: 25
      },
      {
        type: "sentence",
        icon: "🧩",
        title: `${langInfo.name} ${lvl} Cümle Kurma`,
        desc: `Karışık kelimeleri doğru ${langInfo.name} cümle düzenine getir.`,
        xp: 25
      },
      {
        type: "listening",
        icon: "🎧",
        title: `${langInfo.name} ${lvl} Dinleme Pratiği`,
        desc: `Normal veya yavaş hızda ${langInfo.name} dinleyerek soruları yanıtla.`,
        xp: 20
      },
      {
        type: "reading",
        icon: "📖",
        title: `${langInfo.name} ${lvl} Okuma & Anlama`,
        desc: `Seviyene uygun kısa ${langInfo.name} metinleri analiz et.`,
        xp: 30
      }
    ];

    const grid = $("practice-cards-grid");
    grid.innerHTML = modes
      .map(
        (m, idx) => `
      <article class="task-card">
        <div>
          <div class="task-top">
            <div class="task-icon-box">${m.icon}</div>
            <span class="xp-tag">+${m.xp} XP</span>
          </div>
          <div class="task-body mt-12">
            <h4>${esc(m.title)}</h4>
            <p>${esc(m.desc)}</p>
          </div>
        </div>
        <div class="task-foot">
          <span class="badge badge-indigo">${langInfo.flag} Seviye ${esc(lvl)}</span>
          <button type="button" class="btn btn-primary start-practice-btn" data-idx="${idx}">Pratiğe Başla →</button>
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll(".start-practice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const m = modes[Number(btn.dataset.idx)];
        launchActivity({
          id: null,
          type: m.type,
          langId: practiceFilterLang,
          speechLang: langInfo.speechLang,
          title: m.title,
          xp: m.xp,
          level: lvl,
          seed: Math.floor(Math.random() * 10000)
        });
      });
    });
  }

  function renderVocabBank() {
    const st = S.getState();
    const learnedArr = Object.values(st.learnedWords)
      .map((w) => {
        const langId = w.lang || "en";
        const info = L.getLanguage(langId);
        return { ...w, lang: langId, speechLang: info.speechLang };
      })
      .sort((a, b) => (b.lastSeen || "").localeCompare(a.lastSeen || ""));

    const allDict = L.LANGUAGE_ORDER.flatMap((langId) => L.getAllVocabForLang(langId));

    $("vtab-learned-cnt").textContent = learnedArr.length;
    $("vtab-all-cnt").textContent = allDict.length;

    document.querySelectorAll(".vocab-tabs .tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.vtab === vocabActiveTab);
    });

    const query = ($("vocab-search").value || "").trim().toLowerCase();
    const langFilter = $("vocab-lang-select").value;
    const lvlFilter = $("vocab-level-select").value;
    const source = vocabActiveTab === "learned" ? learnedArr : allDict;

    const filtered = source.filter((item) => {
      if (langFilter !== "ALL" && item.lang !== langFilter) return false;
      if (lvlFilter !== "ALL" && item.level !== lvlFilter) return false;
      if (!query) return true;
      return (
        item.word.toLowerCase().includes(query) ||
        item.tr.toLowerCase().includes(query)
      );
    });

    const grid = $("vocab-grid");
    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <span>📖</span>
          <h4>${vocabActiveTab === "learned" ? "Henüz kayıtlı kelimen yok!" : "Aramana uygun kelime bulunamadı."}</h4>
          <p>${vocabActiveTab === "learned" ? "Günlük Kelime Kartları etkinliğini tamamladığında öğrendiğin tüm kelimeler buraya kaydedilecek." : "Farklı bir arama terimi, dil veya seviye seçebilirsin."}</p>
        </div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((w, idx) => {
        const lInfo = L.getLanguage(w.lang);
        return `
      <div class="vocab-card">
        <div class="vocab-card-head">
          <div>
            <span class="vocab-word">${lInfo.flag} ${esc(w.word)}</span>
            <span class="vocab-pos">${esc(w.pos || "")} • ${esc(w.level)}</span>
          </div>
          <button type="button" class="icon-btn speak-vocab-btn" data-idx="${idx}" title="Telaffuzu Dinle">🔊</button>
        </div>
        <div class="vocab-meaning">${esc(w.tr)}</div>
        <div class="vocab-ex">
          <div>${esc(w.enEx)}</div>
          <small class="text-muted">${esc(w.trEx)}</small>
        </div>
      </div>`;
      })
      .join("");

    grid.querySelectorAll(".speak-vocab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const w = filtered[Number(btn.dataset.idx)];
        if (w) {
          Speech.speak(w.speakText || `${w.word}. ${w.enEx}`, 0.94, w.speechLang || "en-US");
        }
      });
    });
  }

  function renderProgressView() {
    const st = S.getState();
    const streak = S.getStreakInfo();
    const acc = st.totalQuestions > 0 ? Math.round((st.totalCorrect / st.totalQuestions) * 100) : 0;

    $("prog-current-streak").textContent = streak.currentStreak;
    $("prog-best-streak").textContent = streak.bestStreak;
    $("prog-total-xp").textContent = st.totalXp;
    $("prog-total-activities").textContent = st.activityLog.length;
    $("prog-accuracy").textContent = `${acc}%`;

    // 28-day calendar
    const days28 = S.getLastNDays(28);
    $("streak-calendar-grid").innerHTML = days28
      .map((d) => {
        const cls = d.goalMet ? "full" : d.active ? "partial" : "";
        return `
        <div class="cal-cell ${cls} ${d.isToday ? "today" : ""}" title="${esc(d.dateStr)}: ${d.xp} XP (${d.activitiesCount} etkinlik)">
          <span>${d.active ? "🔥" : d.dayNum}</span>
        </div>`;
      })
      .join("");

    // Badges
    const badges = S.getBadges();
    const earnedCount = badges.filter((b) => b.earned).length;
    $("badges-count-pill").textContent = `${earnedCount} / ${badges.length}`;
    $("badges-grid").innerHTML = badges
      .map(
        (b) => `
      <div class="badge-tile ${b.earned ? "earned" : ""}">
        <span class="badge-tile-icon">${b.icon}</span>
        <div>
          <strong>${esc(b.title)}</strong>
          <small>${esc(b.desc)}</small>
        </div>
      </div>`
      )
      .join("");

    // Chronological Activity Log
    const logEl = $("activity-history-list");
    if (!st.activityLog.length) {
      logEl.innerHTML = `
        <div class="empty-state">
          <span>📝</span>
          <h4>Henüz tamamlanmış etkinlik yok</h4>
          <p>Günlük Planından veya Dersler sekmesinden bir etkinlik bitirdiğinde tüm skorların ve kazanılan XP puanların burada listelenecek.</p>
        </div>`;
      return;
    }

    const typeIcons = {
      vocab: "🃏",
      grammar: "✍️",
      sentence: "🧩",
      listening: "🎧",
      reading: "📖",
      review: "🧠",
      subject_cards: "📚",
      subject_quiz: "🎓",
      subject_mixed: "⚡"
    };
    logEl.innerHTML = st.activityLog
      .map(
        (item) => `
      <div class="history-row">
        <div class="history-left">
          <span class="history-icon">${typeIcons[item.type] || "✅"}</span>
          <div>
            <strong>${esc(item.title)}</strong>
            <small>${esc(S.formatTurkishDate(item.date))} • ${esc(item.time)} • ${esc(item.level)}</small>
          </div>
        </div>
        <div class="history-right">
          <span class="badge badge-emerald">%${item.accuracy}</span>
          <span class="xp-tag">+${item.xp} XP</span>
        </div>
      </div>`
      )
      .join("");
  }

  function renderAll() {
    renderTopbarAndSidebar();
    if (currentView === "dashboard") renderDashboard();
    if (currentView === "subjects") renderSubjectsView();
    if (currentView === "practice") renderPracticeCenter();
    if (currentView === "vocab") renderVocabBank();
    if (currentView === "progress") renderProgressView();
  }

  // =========================================================
  // Activity Runner Engine
  // =========================================================
  let activeSession = null;

  function buildStepsForActivity(task) {
    const prof = S.getState().profile;
    const langId = task.langId || prof.activeLang || "en";
    const langInfo = L.getLanguage(langId);
    const speechLang = task.speechLang || langInfo.speechLang || "en-US";
    const lvl = task.level || prof.level || "A1";
    const seed = task.seed || Math.floor(Math.random() * 1000);
    const steps = [];

    if (task.type === "vocab") {
      const bank = L.getVocab(langId, lvl);
      const words = C.pickSlice(bank, 5, seed);
      words.forEach((w) => {
        steps.push({ kind: "flashcard", wordObj: { ...w, level: lvl, lang: langId, speechLang } });
      });
      words.slice(0, 4).forEach((w) => {
        const distractors = shuffleArray(bank.filter((x) => x.word !== w.word))
          .slice(0, 3)
          .map((x) => x.tr);
        const opts = shuffleArray([w.tr, ...distractors]);
        steps.push({
          kind: "mcq",
          label: `${langInfo.flag} Kelime Testi`,
          question: `"${w.word}" kelimesinin Türkçe karşılığı nedir?`,
          speakText: w.speakText || w.word,
          speechLang,
          options: opts,
          answer: opts.indexOf(w.tr),
          explanation: `${w.word} = ${w.tr}. Örnek: "${w.enEx}"`,
          mistakeId: `vocab_${langId}_${lvl}_${w.word}`
        });
      });
      return { steps, wordsLearned: words.map((w) => ({ ...w, level: lvl, lang: langId })) };
    }

    if (task.type === "grammar") {
      const qs = C.pickSlice(L.getGrammar(langId, lvl), 5, seed);
      qs.forEach((g) => {
        steps.push({
          kind: "mcq",
          label: `${langInfo.flag} ${langInfo.name} Dilbilgisi (${lvl})`,
          question: g.q,
          speechLang,
          options: g.options,
          answer: g.answer,
          explanation: g.explanation,
          mistakeId: `gram_${langId}_${lvl}_${g.q}`
        });
      });
      return { steps, wordsLearned: [] };
    }

    if (task.type === "sentence") {
      const items = C.pickSlice(L.getSentences(langId, lvl), 4, seed);
      items.forEach((s) => {
        const targetWords = s.en.split(" ");
        const tiles = shuffleArray([...targetWords, ...(s.extras || [])]);
        steps.push({
          kind: "sentence",
          langName: langInfo.name,
          speechLang,
          speakText: s.speakText || s.en,
          tr: s.tr,
          en: s.en,
          tiles,
          mistakeId: `sent_${langId}_${lvl}_${s.en}`
        });
      });
      return { steps, wordsLearned: [] };
    }

    if (task.type === "listening") {
      const items = C.pickSlice(L.getListening(langId, lvl), 4, seed);
      items.forEach((l) => {
        steps.push({
          kind: "listening",
          langName: langInfo.name,
          speechLang,
          audio: l.audio,
          displayText: l.displayText || l.audio,
          question: l.question,
          options: l.options,
          answer: l.answer,
          explanation: `Seslendirilen cümle: "${l.displayText || l.audio}"`,
          mistakeId: `list_${langId}_${lvl}_${l.audio}`
        });
      });
      return { steps, wordsLearned: [] };
    }

    if (task.type === "reading") {
      const list = L.getReadings(langId, lvl);
      const passageObj = list[seed % list.length];
      if (passageObj) {
        passageObj.questions.forEach((q) => {
          steps.push({
            kind: "reading",
            speechLang,
            title: passageObj.title,
            passage: passageObj.passage,
            speakText: passageObj.speakText || passageObj.passage,
            question: q.q,
            options: q.options,
            answer: q.answer,
            explanation: q.explanation,
            mistakeId: `read_${langId}_${lvl}_${q.q}`
          });
        });
      }
      return { steps, wordsLearned: [] };
    }

    if (task.type === "subject_cards") {
      const subj = Sub.getSubject(task.subjectId);
      const gradeId = task.gradeId || prof.gradeId;
      const cards = Sub.getCards(subj.id, gradeId);
      const qs = C.pickSlice(Sub.getQuestions(subj.id, gradeId), 3, seed);
      cards.forEach((c) => {
        steps.push({
          kind: "concept_card",
          subjectName: subj.name,
          subjectIcon: subj.icon,
          cardObj: c
        });
      });
      qs.forEach((q) => {
        steps.push({
          kind: "mcq",
          label: `${subj.icon} ${subj.name} Pekiştirme`,
          question: q.q,
          options: q.options,
          answer: q.answer,
          explanation: q.explanation,
          mistakeId: `subj_${subj.id}_${gradeId}_${q.q}`
        });
      });
      return { steps, wordsLearned: [] };
    }

    if (task.type === "subject_quiz") {
      const subj = Sub.getSubject(task.subjectId);
      const gradeId = task.gradeId || prof.gradeId;
      const qs = C.pickSlice(Sub.getQuestions(subj.id, gradeId), 5, seed);
      qs.forEach((q) => {
        steps.push({
          kind: "mcq",
          label: `${subj.icon} ${subj.name}`,
          question: q.q,
          options: q.options,
          answer: q.answer,
          explanation: q.explanation,
          mistakeId: `subj_${subj.id}_${gradeId}_${q.q}`
        });
      });
      return { steps, wordsLearned: [] };
    }

    if (task.type === "subject_mixed") {
      const gradeId = task.gradeId || prof.gradeId;
      const qs = Sub.getMixedQuestions(gradeId, 7, seed);
      qs.forEach((q) => {
        steps.push({
          kind: "mcq",
          label: `${q.subjectIcon} ${q.subjectName}`,
          question: q.q,
          options: q.options,
          answer: q.answer,
          explanation: q.explanation,
          mistakeId: `subj_${q.subjectId}_${gradeId}_${q.q}`
        });
      });
      return { steps, wordsLearned: [] };
    }

    if (task.type === "review") {
      const st = S.getState();
      if (st.mistakes.length > 0) {
        st.mistakes.slice(0, 6).forEach((m) => {
          steps.push({ ...m.item, isMistakeReview: true, mistakeId: m.id });
        });
        return { steps, wordsLearned: [] };
      } else {
        const g = C.pickSlice(L.getGrammar(langId, lvl), 2, seed);
        const l = C.pickSlice(L.getListening(langId, lvl), 2, seed + 1);
        g.forEach((x) =>
          steps.push({
            kind: "mcq",
            label: `${langInfo.flag} Hızlı Tekrar • Dilbilgisi`,
            question: x.q,
            speechLang,
            options: x.options,
            answer: x.answer,
            explanation: x.explanation,
            mistakeId: `gram_${langId}_${lvl}_${x.q}`
          })
        );
        l.forEach((x) =>
          steps.push({
            kind: "listening",
            langName: langInfo.name,
            speechLang,
            audio: x.audio,
            displayText: x.displayText || x.audio,
            question: x.question,
            options: x.options,
            answer: x.answer,
            explanation: `Seslendirilen cümle: "${x.displayText || x.audio}"`,
            mistakeId: `list_${langId}_${lvl}_${x.audio}`
          })
        );
        return { steps, wordsLearned: [] };
      }
    }

    return { steps, wordsLearned: [] };
  }

  function launchActivity(task) {
    const built = buildStepsForActivity(task);
    if (!built.steps.length) {
      showToast("Bu etkinlik için içerik bulunamadı.");
      return;
    }

    activeSession = {
      task,
      steps: built.steps,
      wordsLearned: built.wordsLearned,
      index: 0,
      gradedCount: 0,
      correctCount: 0,
      answeredCurrent: false,
      selectedOption: null,
      sentencePicked: [], // array of tile indices
      flashcardRevealed: false,
      newMistakes: [],
      clearedMistakeIds: []
    };

    $("act-header-title").textContent = task.title;
    $("act-xp-preview").textContent = `+${task.xp} XP`;
    $("activity-overlay").classList.remove("hidden");
    renderActivityStep();
  }

  function closeActivityOverlay() {
    Speech.stop();
    activeSession = null;
    $("activity-overlay").classList.add("hidden");
    if (window.LingoPWA) {
      window.LingoPWA.notifyActivityEnded();
    }
  }

  function renderActivityStep() {
    const ses = activeSession;
    const step = ses.steps[ses.index];
    ses.answeredCurrent = false;
    ses.selectedOption = null;
    ses.sentencePicked = [];
    ses.flashcardRevealed = false;

    const total = ses.steps.length;
    $("act-step-label").textContent = `${ses.index + 1} / ${total}`;
    $("act-progress-bar").style.width = `${(ses.index / total) * 100}%`;

    const fb = $("act-feedback");
    fb.className = "feedback-banner hidden";

    const actionBtn = $("act-action-btn");
    actionBtn.disabled = false;

    const body = $("act-body");

    if (step.kind === "flashcard") {
      const w = step.wordObj;
      const sLang = w.speechLang || ses.task.speechLang || "en-US";
      const lInfo = L.getLanguage(w.lang || ses.task.langId || "en");
      actionBtn.textContent = "Öğrendim, Sonraki →";
      body.innerHTML = `
        <div class="exercise-card">
          <div class="ex-type-label">🃏 ${esc(lInfo.flag)} ${esc(lInfo.name)} Kelime Kartı • ${esc(w.level)}</div>
          <p class="text-muted text-sm mb-16">Kartın üzerine tıklayarak Türkçe anlamını ve örnek cümleyi gör, 🔊 ile telaffuzu dinle.</p>
          <div class="flashcard-wrap">
            <div class="flashcard-inner" id="fc-card-box">
              <div class="fc-word">${esc(w.word)}</div>
              <div class="fc-phonetic">${esc(w.pos)} • ${esc(w.phonetic)}</div>
              <button type="button" class="btn-icon-text mt-12" id="fc-speak-btn">🔊 Telaffuzu Dinle</button>
              <div class="fc-meaning-box hidden" id="fc-meaning-box">
                <div class="fc-meaning">${esc(w.tr)}</div>
                <div class="fc-example">"${esc(w.enEx)}"</div>
                <div class="fc-hint">${esc(w.trEx)}</div>
              </div>
              <span class="fc-hint" id="fc-tap-hint">👆 Anlamını görmek için karta tıkla</span>
            </div>
          </div>
        </div>
      `;

      $("fc-speak-btn").addEventListener("click", (ev) => {
        ev.stopPropagation();
        Speech.speak(w.speakText || `${w.word}. ${w.enEx}`, 0.94, sLang);
      });

      $("fc-card-box").addEventListener("click", () => {
        ses.flashcardRevealed = !ses.flashcardRevealed;
        $("fc-meaning-box").classList.toggle("hidden", !ses.flashcardRevealed);
        $("fc-tap-hint").classList.toggle("hidden", ses.flashcardRevealed);
      });

      Speech.speak(w.speakText || w.word, 0.94, sLang);
      return;
    }

    if (step.kind === "concept_card") {
      const c = step.cardObj;
      actionBtn.textContent = "Anladım, Sonraki →";
      body.innerHTML = `
        <div class="exercise-card">
          <div class="ex-type-label">${esc(step.subjectIcon)} ${esc(step.subjectName)} • ${esc(c.badge)}</div>
          <p class="text-muted text-sm mb-16">Konu özetini ve sınav ipucunu görmek için kartın üzerine tıkla.</p>
          <div class="flashcard-wrap">
            <div class="flashcard-inner" id="fc-card-box">
              <div class="fc-word" style="font-size: 1.45rem;">${esc(c.front)}</div>
              <div class="fc-meaning-box hidden" id="fc-meaning-box">
                <div class="fc-meaning" style="font-size: 1.05rem; font-weight: 700;">${esc(c.back)}</div>
                ${c.tip ? `<div class="concept-tip-box">💡 İpucu: ${esc(c.tip)}</div>` : ""}
              </div>
              <span class="fc-hint" id="fc-tap-hint">👆 Açıklamayı görmek için karta tıkla</span>
            </div>
          </div>
        </div>
      `;

      $("fc-card-box").addEventListener("click", () => {
        ses.flashcardRevealed = !ses.flashcardRevealed;
        $("fc-meaning-box").classList.toggle("hidden", !ses.flashcardRevealed);
        $("fc-tap-hint").classList.toggle("hidden", ses.flashcardRevealed);
      });
      return;
    }

    if (step.kind === "mcq") {
      actionBtn.textContent = "Kontrol Et";
      actionBtn.disabled = true;
      const keys = ["A", "B", "C", "D"];
      const sLang = step.speechLang || ses.task.speechLang || "en-US";
      body.innerHTML = `
        <div class="exercise-card">
          <div class="card-head-row">
            <span class="ex-type-label">✍️ ${esc(step.label || "Soru")}</span>
            ${step.speakText ? `<button type="button" class="btn-icon-text" id="mcq-speak-btn">🔊 Dinle</button>` : ""}
          </div>
          <div class="ex-question-title">${esc(step.question)}</div>
          <div class="ex-options-list">
            ${step.options
              .map(
                (opt, i) => `
              <button type="button" class="ex-opt" data-idx="${i}">
                <span class="pt-opt-key">${keys[i]}</span>
                <span>${esc(opt)}</span>
              </button>`
              )
              .join("")}
          </div>
        </div>
      `;
      if (step.speakText && $("mcq-speak-btn")) {
        $("mcq-speak-btn").onclick = () => Speech.speak(step.speakText, 0.94, sLang);
      }
      bindOptionButtons();
      return;
    }

    if (step.kind === "listening") {
      actionBtn.textContent = "Kontrol Et";
      actionBtn.disabled = true;
      const keys = ["A", "B", "C", "D"];
      const sLang = step.speechLang || ses.task.speechLang || "en-US";
      body.innerHTML = `
        <div class="exercise-card">
          <div class="card-head-row">
            <span class="ex-type-label">🎧 ${esc(step.langName || "")} Dinleme &amp; Anlama</span>
            <button type="button" class="btn-link" id="listen-hint-btn">👁️ Metni Göster (İpucu)</button>
          </div>
          <div class="audio-controls-box">
            <button type="button" class="audio-big-btn" id="listen-play-btn">🔊 Normal Dinle</button>
            <button type="button" class="audio-slow-btn" id="listen-slow-btn">🐢 Yavaş Dinle</button>
          </div>
          <div class="sentence-prompt-tr hidden" id="listen-transcript">"${esc(step.displayText || step.audio)}"</div>
          <div class="ex-question-title">${esc(step.question)}</div>
          <div class="ex-options-list">
            ${step.options
              .map(
                (opt, i) => `
              <button type="button" class="ex-opt" data-idx="${i}">
                <span class="pt-opt-key">${keys[i]}</span>
                <span>${esc(opt)}</span>
              </button>`
              )
              .join("")}
          </div>
        </div>
      `;

      $("listen-play-btn").onclick = () => Speech.speak(step.audio, 0.94, sLang);
      $("listen-slow-btn").onclick = () => Speech.speak(step.audio, 0.66, sLang);
      $("listen-hint-btn").onclick = () => $("listen-transcript").classList.toggle("hidden");
      bindOptionButtons();
      setTimeout(() => Speech.speak(step.audio, 0.94, sLang), 220);
      return;
    }

    if (step.kind === "reading") {
      actionBtn.textContent = "Kontrol Et";
      actionBtn.disabled = true;
      const keys = ["A", "B", "C", "D"];
      const sLang = step.speechLang || ses.task.speechLang || "en-US";
      body.innerHTML = `
        <div class="exercise-card">
          <div class="ex-type-label">📖 Okuma Parçası</div>
          <div class="reading-box">
            <div class="reading-box-head">
              <strong>${esc(step.title)}</strong>
              <button type="button" class="btn-icon-text" id="read-speak-btn">🔊 Metni Dinle</button>
            </div>
            <p>${esc(step.passage)}</p>
          </div>
          <div class="ex-question-title">${esc(step.question)}</div>
          <div class="ex-options-list">
            ${step.options
              .map(
                (opt, i) => `
              <button type="button" class="ex-opt" data-idx="${i}">
                <span class="pt-opt-key">${keys[i]}</span>
                <span>${esc(opt)}</span>
              </button>`
              )
              .join("")}
          </div>
        </div>
      `;

      $("read-speak-btn").onclick = () => Speech.speak(step.speakText || step.passage, 0.92, sLang);
      bindOptionButtons();
      return;
    }

    if (step.kind === "sentence") {
      actionBtn.textContent = "Kontrol Et";
      actionBtn.disabled = true;
      const targetLangName = step.langName || "yabancı dil";
      body.innerHTML = `
        <div class="exercise-card">
          <div class="ex-type-label">🧩 ${esc(targetLangName)} Cümle Kurma Atölyesi</div>
          <p class="text-muted text-sm mb-16">Aşağıdaki Türkçe cümleyi oluşturmak için ${esc(targetLangName)} kelimelere sırayla tıkla (fazladan çeldirici kelime olabilir!).</p>
          <div class="sentence-prompt-tr">🇹🇷 ${esc(step.tr)}</div>
          <div class="sentence-dropzone" id="sent-dropzone">
            <span class="text-muted text-sm">Kelimelere tıklayarak cümleyi buraya kur...</span>
          </div>
          <div class="word-bank" id="sent-word-bank"></div>
        </div>
      `;
      renderSentenceTiles();
    }
  }

  function bindOptionButtons() {
    const body = $("act-body");
    body.querySelectorAll(".ex-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (activeSession.answeredCurrent) return;
        activeSession.selectedOption = Number(btn.dataset.idx);
        body.querySelectorAll(".ex-opt").forEach((b) => b.classList.toggle("selected", b === btn));
        $("act-action-btn").disabled = false;
      });
    });
  }

  function renderSentenceTiles() {
    const ses = activeSession;
    const step = ses.steps[ses.index];
    const zone = $("sent-dropzone");
    const bank = $("sent-word-bank");

    if (!ses.sentencePicked.length) {
      zone.innerHTML = `<span class="text-muted text-sm">Kelimelere tıklayarak cümleyi buraya kur...</span>`;
    } else {
      zone.innerHTML = ses.sentencePicked
        .map(
          (tileIdx, pos) =>
            `<button type="button" class="word-tile in-zone" data-pos="${pos}">${esc(step.tiles[tileIdx])}</button>`
        )
        .join("");
      zone.querySelectorAll(".word-tile").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (ses.answeredCurrent) return;
          ses.sentencePicked.splice(Number(btn.dataset.pos), 1);
          renderSentenceTiles();
        });
      });
    }

    bank.innerHTML = step.tiles
      .map((word, idx) => {
        const used = ses.sentencePicked.includes(idx);
        return `<button type="button" class="word-tile ${used ? "used" : ""}" data-idx="${idx}">${esc(word)}</button>`;
      })
      .join("");

    bank.querySelectorAll(".word-tile").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (ses.answeredCurrent) return;
        const idx = Number(btn.dataset.idx);
        if (!ses.sentencePicked.includes(idx)) {
          ses.sentencePicked.push(idx);
          renderSentenceTiles();
        }
      });
    });

    $("act-action-btn").disabled = ses.sentencePicked.length === 0;
  }

  function handleActivityAction() {
    const ses = activeSession;
    if (!ses) return;
    const step = ses.steps[ses.index];

    // Flashcard or Concept Card immediately advances
    if (step.kind === "flashcard" || step.kind === "concept_card") {
      advanceActivityStep();
      return;
    }

    // If already checked, go to next step
    if (ses.answeredCurrent) {
      advanceActivityStep();
      return;
    }

    // Evaluate current step
    ses.answeredCurrent = true;
    ses.gradedCount += 1;
    let isCorrect = false;
    let explanation = step.explanation || "";

    if (step.kind === "mcq" || step.kind === "listening" || step.kind === "reading") {
      isCorrect = ses.selectedOption === step.answer;
      const opts = $("act-body").querySelectorAll(".ex-opt");
      opts.forEach((btn) => {
        btn.disabled = true;
        const idx = Number(btn.dataset.idx);
        if (idx === step.answer) btn.classList.add("correct");
        else if (idx === ses.selectedOption && !isCorrect) btn.classList.add("wrong");
      });
    } else if (step.kind === "sentence") {
      const built = ses.sentencePicked.map((i) => step.tiles[i]).join(" ").trim();
      const norm = (s) => s.toLowerCase().replace(/[.,!?;:]/g, "").replace(/\s+/g, " ").trim();
      isCorrect = norm(built) === norm(step.en);
      explanation = `Doğru cümle: "${step.en}"`;
      Speech.speak(step.speakText || step.en, 0.94, step.speechLang || ses.task.speechLang || "en-US");
    }

    if (isCorrect) {
      ses.correctCount += 1;
      if (step.isMistakeReview && step.mistakeId) {
        ses.clearedMistakeIds.push(step.mistakeId);
      }
    } else if (step.mistakeId) {
      ses.newMistakes.push({
        id: step.mistakeId,
        kind: step.kind,
        level: ses.task.level || S.getState().profile.level,
        item: { ...step, isMistakeReview: false }
      });
    }

    const fb = $("act-feedback");
    fb.className = `feedback-banner ${isCorrect ? "is-correct" : "is-wrong"}`;
    $("act-feedback-icon").textContent = isCorrect ? "✅" : "❌";
    $("act-feedback-title").textContent = isCorrect ? "Harika, doğru cevap!" : "Biraz daha dikkat! Doğrusunu inceleyelim:";
    $("act-feedback-desc").textContent = explanation;

    $("act-action-btn").textContent =
      ses.index + 1 >= ses.steps.length ? "Etkinliği Bitir 🎉" : "Devam Et →";
  }

  function advanceActivityStep() {
    const ses = activeSession;
    Speech.stop();
    ses.index += 1;
    if (ses.index >= ses.steps.length) {
      finishActivitySession();
    } else {
      renderActivityStep();
    }
  }

  function finishActivitySession() {
    const ses = activeSession;
    $("act-progress-bar").style.width = "100%";

    const accuracy = ses.gradedCount > 0 ? Math.round((ses.correctCount / ses.gradedCount) * 100) : 100;
    const bonusXp = accuracy === 100 ? 5 : 0;
    const totalEarnedXp = ses.task.xp + bonusXp;

    const outcome = S.recordActivityCompletion({
      taskId: ses.task.id,
      title: ses.task.title,
      type: ses.task.type,
      level: ses.task.level || S.getState().profile.level,
      langId: ses.task.langId || null,
      subjectId: ses.task.subjectId || null,
      xp: totalEarnedXp,
      correct: ses.correctCount,
      total: ses.gradedCount,
      wordsLearned: ses.wordsLearned,
      newMistakes: ses.newMistakes,
      clearedMistakeIds: ses.clearedMistakeIds
    });

    closeActivityOverlay();
    renderAll();

    // Show Celebration Modal
    $("celeb-icon").textContent = outcome.streakExtendedToday ? "🔥" : "🎉";
    $("celeb-title").textContent = outcome.streakExtendedToday
      ? `${outcome.streak.currentStreak} Günlük Seri Yakaladın!`
      : "Etkinlik Tamamlandı!";
    $("celeb-subtitle").textContent = outcome.streakExtendedToday
      ? "Bugünkü Daily Streak alevini yaktın ve çalışman otomatik kaydedildi!"
      : bonusXp > 0
      ? "Kusursuz performans! +5 XP Mükemmellik Bonusu kazandın."
      : "Harika gidiyorsun! Tüm ilerlemen kaydedildi.";
    $("celeb-xp").textContent = `+${totalEarnedXp} XP`;
    $("celeb-acc").textContent = `${outcome.accuracy}%`;
    $("celeb-streak").textContent = `🔥 ${outcome.streak.currentStreak} Gün`;
    $("celebration-modal").classList.remove("hidden");
    launchConfetti();
  }

  // =========================================================
  // Settings Modal
  // =========================================================
  function openSettingsModal() {
    const prof = S.getState().profile;
    const activeLang = prof.activeLang || "en";
    $("set-name").value = prof.name || "";
    $("set-grade").value = prof.gradeId || "lise_9_10";
    $("set-lang").value = activeLang;
    $("set-level").value = (prof.langLevels && prof.langLevels[activeLang]) || prof.level || "A1";
    $("set-daily-goal").value = String(prof.dailyGoalXp || 60);
    $("settings-modal").classList.remove("hidden");
  }

  function closeSettingsModal() {
    $("settings-modal").classList.add("hidden");
  }

  // =========================================================
  // Global Event Bindings & Boot
  // =========================================================
  function bindAppEvents() {
    // Sidebar & Mobile Nav
    document.querySelectorAll(".nav-item, .mnav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    $("topbar-streak-btn").addEventListener("click", () => switchView("progress"));

    $("theme-toggle-btn").addEventListener("click", () => {
      const next = S.getState().theme === "dark" ? "light" : "dark";
      S.setTheme(next);
      applyTheme(next);
    });

    // Dashboard CTAs
    $("dash-start-next-btn").addEventListener("click", () => {
      const prof = S.getState().profile;
      const activeLang = prof.activeLang || "en";
      const todayStr = S.getLocalDateStr();
      const todayRec = S.getTodayRecord();
      const plan = [
        ...L.getDailyPlan(activeLang, prof.level, prof.gradeId, todayStr),
        Sub.getDailySubjectTask(prof.gradeId, todayStr)
      ];
      const nextTask = plan.find((t) => !todayRec.completedTaskIds.includes(t.id)) || plan[0];
      launchActivity(nextTask);
    });

    $("dash-quick-review-btn").addEventListener("click", () => {
      const st = S.getState();
      const activeLang = st.profile.activeLang || "en";
      const langInfo = L.getLanguage(activeLang);
      launchActivity({
        id: null,
        type: "review",
        langId: activeLang,
        speechLang: langInfo.speechLang,
        title: st.mistakes.length > 0 ? "Hatalarımı Tekrarla" : `${langInfo.name} Hızlı Karma Pratik`,
        xp: 20,
        level: st.profile.level,
        seed: Math.floor(Math.random() * 10000)
      });
    });

    $("retake-test-shortcut").addEventListener("click", () => openOnboarding(true));

    // Subjects filters & Mixed Exam CTA
    $("subjects-grade-filter").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      subjectsFilterGrade = btn.dataset.grade;
      renderSubjectsView();
    });

    $("start-mixed-subject-btn").addEventListener("click", () => {
      const gradeInfo = C.GRADES[subjectsFilterGrade] || C.GRADES.lise_9_10;
      launchActivity({
        id: null,
        type: "subject_mixed",
        gradeId: subjectsFilterGrade,
        title: `Tüm Derslerden Karma Deneme (${gradeInfo.shortLabel})`,
        xp: 35,
        level: gradeInfo.shortLabel,
        seed: Math.floor(Math.random() * 10000)
      });
    });

    // Practice filters
    $("practice-lang-filter").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      practiceFilterLang = btn.dataset.lang;
      renderPracticeCenter();
    });

    $("practice-level-filter").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      practiceFilterLevel = btn.dataset.lvl;
      renderPracticeCenter();
    });

    // Vocab controls
    $("vocab-search").addEventListener("input", () => renderVocabBank());
    $("vocab-lang-select").addEventListener("change", () => renderVocabBank());
    $("vocab-level-select").addEventListener("change", () => renderVocabBank());
    document.querySelectorAll(".vocab-tabs .tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        vocabActiveTab = btn.dataset.vtab;
        renderVocabBank();
      });
    });

    // Activity overlay controls
    $("close-activity-btn").addEventListener("click", () => closeActivityOverlay());
    $("act-action-btn").addEventListener("click", () => handleActivityAction());

    // Celebration modal
    $("celeb-close-btn").addEventListener("click", () => {
      $("celebration-modal").classList.add("hidden");
    });

    // Settings modal
    $("open-settings-btn").addEventListener("click", openSettingsModal);
    $("open-settings-btn").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") openSettingsModal();
    });
    if ($("mobile-settings-btn")) {
      $("mobile-settings-btn").addEventListener("click", openSettingsModal);
    }
    $("close-settings-btn").addEventListener("click", closeSettingsModal);

    $("set-lang").addEventListener("change", () => {
      const prof = S.getState().profile;
      const selectedLang = $("set-lang").value;
      const langLvls = prof.langLevels || {};
      $("set-level").value = langLvls[selectedLang] || "A1";
    });

    $("save-settings-btn").addEventListener("click", () => {
      const name = $("set-name").value.trim() || "Öğrenci";
      const gradeId = $("set-grade").value;
      const activeLang = $("set-lang").value;
      const level = $("set-level").value;
      const dailyGoalXp = Number($("set-daily-goal").value) || 60;
      S.updateProfile({ name, gradeId, activeLang, level, dailyGoalXp });
      practiceFilterLang = activeLang;
      practiceFilterLevel = level;
      subjectsFilterGrade = gradeId;
      closeSettingsModal();
      renderAll();
      showToast("Profil ve hedef ayarların kaydedildi ✅");
    });

    $("set-retake-test-btn").addEventListener("click", () => {
      closeSettingsModal();
      openOnboarding(true);
    });

    $("set-export-btn").addEventListener("click", () => {
      const blob = new Blob([S.exportJson()], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `lingostep-yedek-${S.getLocalDateStr()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("İlerleme yedeği indirildi 💾");
    });

    $("set-reset-btn").addEventListener("click", () => {
      if (window.confirm("Tüm kayıtlı ilerlemen, kelimelerin ve günlük serin silinecek. Emin misin?")) {
        S.resetAll();
        closeSettingsModal();
        openOnboarding(false);
        showToast("Tüm veriler sıfırlandı.");
      }
    });

    // Desktop & accessibility keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "Escape") {
        if (!$("settings-modal").classList.contains("hidden")) {
          closeSettingsModal();
          return;
        }
        if ($("install-guide-modal") && !$("install-guide-modal").classList.contains("hidden")) {
          if (window.LingoPWA) window.LingoPWA.closeInstallGuideModal();
          return;
        }
        if (!$("celebration-modal").classList.contains("hidden")) {
          $("celebration-modal").classList.add("hidden");
          return;
        }
      }

      if (!$("activity-overlay").classList.contains("hidden") && activeSession) {
        if (e.key >= "1" && e.key <= "4" && !activeSession.answeredCurrent) {
          const opts = $("act-body").querySelectorAll(".ex-opt");
          const target = opts[Number(e.key) - 1];
          if (target && !target.disabled) {
            target.click();
          }
          return;
        }
        if (e.key === "Enter") {
          const actionBtn = $("act-action-btn");
          if (actionBtn && !actionBtn.disabled) {
            e.preventDefault();
            actionBtn.click();
          }
        }
      }
    });
  }

  // =========================================================
  // Firebase Authentication & Cloud Sync Flow
  // =========================================================
  let authMode = "login";
  let isGuestMode = false;
  let currentAuthUser = null;
  let authSubscribed = false;

  function showAuthMessage(msg, type = "error") {
    const box = $("auth-message");
    if (!box) return;
    if (!msg) {
      box.className = "auth-message hidden";
      box.textContent = "";
      return;
    }
    box.className = `auth-message ${type === "success" ? "is-success" : "is-error"}`;
    box.textContent = msg;
  }

  function setAuthMode(mode) {
    authMode = mode === "register" ? "register" : "login";
    const isReg = authMode === "register";
    $("auth-tab-login").classList.toggle("active", !isReg);
    $("auth-tab-register").classList.toggle("active", isReg);
    $("auth-tab-login").setAttribute("aria-selected", String(!isReg));
    $("auth-tab-register").setAttribute("aria-selected", String(isReg));
    $("auth-name-group").classList.toggle("hidden", !isReg);
    $("auth-submit-btn").textContent = isReg ? "Kayıt Ol ve Başla" : "Giriş Yap";
    $("auth-reset-btn").classList.toggle("hidden", isReg);
    $("auth-password").setAttribute("autocomplete", isReg ? "new-password" : "current-password");
    showAuthMessage("");
  }

  function updateAccountUI() {
    const authAvailable = Boolean(window.LingoAuth && window.LingoAuth.isAvailable());
    const emailEl = $("account-email-label");
    const badgeEl = $("account-sync-badge");
    const loginBtn = $("set-login-btn");
    const logoutBtn = $("set-logout-btn");

    if (currentAuthUser) {
      if (emailEl) emailEl.textContent = currentAuthUser.email || currentAuthUser.displayName || "Kayıtlı Kullanıcı";
      if (badgeEl) {
        badgeEl.textContent = "☁️ Bulut Senkronize";
        badgeEl.className = "badge badge-emerald";
      }
      if (loginBtn) loginBtn.classList.add("hidden");
      if (logoutBtn) logoutBtn.classList.remove("hidden");
    } else {
      if (emailEl) emailEl.textContent = "Misafir Modu";
      if (badgeEl) {
        badgeEl.textContent = "📱 Sadece Bu Cihaz";
        badgeEl.className = "badge badge-indigo";
      }
      if (loginBtn) loginBtn.classList.toggle("hidden", !authAvailable);
      if (logoutBtn) logoutBtn.classList.add("hidden");
    }
  }

  function showAuthScreen(mode = "login") {
    setAuthMode(mode);
    $("auth-loading-screen").classList.add("hidden");
    $("onboarding-screen").classList.add("hidden");
    $("app-shell").classList.add("hidden");
    $("settings-modal").classList.add("hidden");
    $("auth-screen").classList.remove("hidden");
    updateAccountUI();
  }

  function enterAppOrOnboarding(prefillName = "") {
    const st = S.getState();
    applyTheme(st.theme || "light");
    practiceFilterLang = st.profile.activeLang || "en";
    practiceFilterLevel = st.profile.level || "A1";
    subjectsFilterGrade = st.profile.gradeId || "lise_9_10";

    $("auth-loading-screen").classList.add("hidden");
    $("auth-screen").classList.add("hidden");
    updateAccountUI();

    if (!st.profile.onboardingDone) {
      openOnboarding(false, prefillName || (currentAuthUser && currentAuthUser.displayName) || "");
    } else {
      $("onboarding-screen").classList.add("hidden");
      $("app-shell").classList.remove("hidden");
      const hashRoute = (window.location.hash || "").replace(/^#/, "");
      if (VIEW_TITLES[hashRoute]) {
        switchView(hashRoute);
      } else {
        renderAll();
      }
    }
  }

  async function handleSignedInUser(user) {
    currentAuthUser = user;
    isGuestMode = false;
    S.setOnSaveHook(null);
    S.setUserScope(user.uid);

    try {
      const cloudState = await window.LingoAuth.loadUserState(user.uid);
      if (cloudState) {
        S.replaceStateFromCloud(cloudState);
      } else if (!S.hasMeaningfulState(S.getState())) {
        const guestSt = S.getGuestState();
        if (guestSt) {
          S.replaceStateFromCloud(guestSt);
          await window.LingoAuth.saveUserState(user.uid, user.email || "", S.getState());
        }
      } else {
        await window.LingoAuth.saveUserState(user.uid, user.email || "", S.getState());
      }
    } catch (err) {
      console.error("Cloud sync on sign-in failed:", err);
    }

    S.setOnSaveHook((st) => window.LingoAuth.scheduleCloudSave(st));
    enterAppOrOnboarding(user.displayName || "");
  }

  function bindAuthEvents() {
    $("auth-tab-login").addEventListener("click", () => setAuthMode("login"));
    $("auth-tab-register").addEventListener("click", () => setAuthMode("register"));

    $("auth-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!window.LingoAuth || !window.LingoAuth.isAvailable()) {
        showAuthMessage("Bulut girişi şu an kullanılamıyor. Misafir olarak devam edebilirsin.");
        return;
      }

      const name = ($("auth-name").value || "").trim();
      const email = ($("auth-email").value || "").trim();
      const password = $("auth-password").value || "";

      if (!email || !email.includes("@")) {
        showAuthMessage("Lütfen geçerli bir e-posta adresi gir.");
        return;
      }
      if (password.length < 6) {
        showAuthMessage("Şifre en az 6 karakter olmalıdır.");
        return;
      }

      const submitBtn = $("auth-submit-btn");
      submitBtn.disabled = true;
      showAuthMessage("");

      try {
        if (authMode === "register") {
          await window.LingoAuth.registerWithEmail(name, email, password);
          showToast("Hesabın oluşturuldu! Hoş geldin 🎉");
        } else {
          await window.LingoAuth.loginWithEmail(email, password);
          showToast("Tekrar hoş geldin! 👋");
        }
      } catch (err) {
        showAuthMessage(window.LingoAuth.translateError(err));
      } finally {
        submitBtn.disabled = false;
      }
    });

    $("auth-google-btn").addEventListener("click", async () => {
      if (!window.LingoAuth || !window.LingoAuth.isAvailable()) {
        showAuthMessage("Google ile giriş şu an kullanılamıyor. Misafir olarak devam edebilirsin.");
        return;
      }
      const btn = $("auth-google-btn");
      btn.disabled = true;
      showAuthMessage("");
      try {
        await window.LingoAuth.loginWithGoogle();
      } catch (err) {
        showAuthMessage(window.LingoAuth.translateError(err));
      } finally {
        btn.disabled = false;
      }
    });

    $("auth-reset-btn").addEventListener("click", async () => {
      if (!window.LingoAuth || !window.LingoAuth.isAvailable()) return;
      const email = ($("auth-email").value || "").trim();
      if (!email || !email.includes("@")) {
        showAuthMessage("Şifre sıfırlama bağlantısı göndermek için önce e-posta adresini yaz.");
        return;
      }
      try {
        await window.LingoAuth.resetPassword(email);
        showAuthMessage("Şifre sıfırlama bağlantısı e-posta adresine gönderildi! Gelen kutunu ve spam klasörünü kontrol et.", "success");
      } catch (err) {
        showAuthMessage(window.LingoAuth.translateError(err));
      }
    });

    $("auth-guest-btn").addEventListener("click", () => {
      isGuestMode = true;
      currentAuthUser = null;
      S.setOnSaveHook(null);
      S.setUserScope(null);
      enterAppOrOnboarding();
    });

    $("set-login-btn").addEventListener("click", () => {
      closeSettingsModal();
      showAuthScreen("login");
    });

    $("set-logout-btn").addEventListener("click", async () => {
      if (!window.LingoAuth || !window.LingoAuth.isAvailable()) return;
      const btn = $("set-logout-btn");
      btn.disabled = true;
      try {
        await window.LingoAuth.flushCloudSave(S.getState());
        S.setOnSaveHook(null);
        isGuestMode = false;
        currentAuthUser = null;
        await window.LingoAuth.logout();
        showToast("Oturum kapatıldı 👋");
        showAuthScreen("login");
      } catch (err) {
        showToast("Çıkış yapılırken hata oluştu.");
      } finally {
        btn.disabled = false;
      }
    });
  }

  function startAuthSubscription() {
    if (authSubscribed) return;
    if (window.LingoAuth && window.LingoAuth.isAvailable()) {
      authSubscribed = true;
      $("auth-loading-screen").classList.remove("hidden");
      window.LingoAuth.onAuthChange((user) => {
        if (user) {
          handleSignedInUser(user);
        } else {
          currentAuthUser = null;
          S.setOnSaveHook(null);
          if (!isGuestMode) {
            showAuthScreen("login");
          } else {
            updateAccountUI();
          }
        }
      });
      return true;
    }
    return false;
  }

  function init() {
    const st = S.getState();
    applyTheme(st.theme || "light");

    bindAuthEvents();
    bindOnboardingEvents();
    bindAppEvents();

    if (window.LingoPWA) {
      window.LingoPWA.init({
        showToast,
        isBusy: () => !$("activity-overlay").classList.contains("hidden")
      });
    }

    if (!startAuthSubscription()) {
      const isWeb = window.location.protocol === "https:" || window.location.protocol === "http:";
      if (!isWeb) {
        isGuestMode = true;
        enterAppOrOnboarding();
        return;
      }

      $("auth-loading-screen").classList.remove("hidden");
      let resolved = false;
      const onReady = () => {
        if (resolved) return;
        if (startAuthSubscription()) {
          resolved = true;
        }
      };
      window.addEventListener("lingo-auth-ready", onReady, { once: true });

      setTimeout(() => {
        if (resolved || authSubscribed) return;
        if (!startAuthSubscription()) {
          resolved = true;
          isGuestMode = true;
          enterAppOrOnboarding();
        }
      }, 2500);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
