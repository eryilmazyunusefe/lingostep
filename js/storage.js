/* =========================================================
   LingoStep — Persistence & Daily Streak Engine
   ========================================================= */

window.LingoStorage = (function () {
  const STORAGE_KEY = "lingostep_state_v1";

  function getLocalDateStr(dateObj = new Date()) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function shiftDateStr(dateStr, deltaDays) {
    const [y, m, d] = dateStr.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    dt.setDate(dt.getDate() + deltaDays);
    return getLocalDateStr(dt);
  }

  function getTurkishWeekdayShort(dateStr) {
    const [y, m, d] = dateStr.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    const names = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
    return names[dt.getDay()];
  }

  function formatTurkishDate(dateStr) {
    const [y, m, d] = dateStr.split("-").map(Number);
    const months = [
      "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
      "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
    ];
    return `${d} ${months[m - 1]} ${y}`;
  }

  function createDefaultState() {
    return {
      profile: {
        name: "",
        avatar: "🦊",
        gradeId: "lise_9_10",
        activeLang: "en",
        level: "A1",
        langLevels: { en: "A1", de: "A1", es: "A1", fr: "A1", ja: "A1" },
        goal: "okul",
        dailyGoalXp: 60,
        placementScore: null,
        onboardingDone: false,
        createdAt: new Date().toISOString()
      },
      theme: "light",
      totalXp: 0,
      bestStreak: 0,
      totalCorrect: 0,
      totalQuestions: 0,
      dailyRecords: {},   // { "YYYY-MM-DD": { xp: number, completedTaskIds: string[], activitiesCount: number } }
      activityLog: [],    // [{ id, date, time, title, type, level, langId, subjectId, xp, accuracy, correct, total }]
      learnedWords: {},   // { "lang_word_lower": { word, tr, pos, phonetic, enEx, trEx, level, lang, speakText, count, lastSeen } }
      subjectStats: {},   // { "math": { completed: number, correct: number, total: number } }
      mistakes: []        // [{ id, kind, level, item }]
    };
  }

  let activeStorageKey = STORAGE_KEY;
  let onSaveHook = null;

  function parseAndMergeState(parsed) {
    const def = createDefaultState();
    if (!parsed || typeof parsed !== "object") return def;
    const parsedProf = parsed.profile || {};
    const activeLang = parsedProf.activeLang || "en";
    const mergedLangLevels = {
      ...def.profile.langLevels,
      en: parsedProf.level || "A1",
      ...(parsedProf.langLevels || {})
    };
    return {
      ...def,
      ...parsed,
      profile: {
        ...def.profile,
        ...parsedProf,
        activeLang,
        langLevels: mergedLangLevels,
        level: mergedLangLevels[activeLang] || parsedProf.level || "A1"
      },
      dailyRecords: parsed.dailyRecords || {},
      activityLog: Array.isArray(parsed.activityLog) ? parsed.activityLog : [],
      learnedWords: parsed.learnedWords || {},
      subjectStats: parsed.subjectStats || {},
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : []
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(activeStorageKey);
      if (!raw) return createDefaultState();
      return parseAndMergeState(JSON.parse(raw));
    } catch (err) {
      return createDefaultState();
    }
  }

  function saveState(skipHook = false) {
    try {
      localStorage.setItem(activeStorageKey, JSON.stringify(state));
      if (!skipHook && typeof onSaveHook === "function") {
        onSaveHook(state);
      }
    } catch (err) {
      console.error("LingoStep save error:", err);
    }
  }

  function setUserScope(uid) {
    activeStorageKey = uid ? `${STORAGE_KEY}_${uid}` : STORAGE_KEY;
    state = loadState();
    return state;
  }

  function replaceStateFromCloud(cloudState) {
    state = parseAndMergeState(cloudState);
    saveState(true);
    return state;
  }

  function hasMeaningfulState(st) {
    if (!st || typeof st !== "object") return false;
    return Boolean(
      (st.profile && st.profile.onboardingDone) ||
      (st.totalXp && st.totalXp > 0) ||
      (Array.isArray(st.activityLog) && st.activityLog.length > 0)
    );
  }

  function getGuestState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = parseAndMergeState(JSON.parse(raw));
      return hasMeaningfulState(parsed) ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function setOnSaveHook(fn) {
    onSaveHook = typeof fn === "function" ? fn : null;
  }

  function getState() {
    return state;
  }

  function setActiveLanguage(langId) {
    if (!state.profile.langLevels) {
      state.profile.langLevels = { en: state.profile.level || "A1" };
    }
    if (!state.profile.langLevels[langId]) {
      state.profile.langLevels[langId] = "A1";
    }
    state.profile.activeLang = langId;
    state.profile.level = state.profile.langLevels[langId];
    saveState();
    return state.profile;
  }

  function updateProfile(patch) {
    const next = { ...state.profile, ...patch };
    if (!next.langLevels) {
      next.langLevels = { en: next.level || "A1" };
    }
    const targetLang = next.activeLang || "en";
    if (patch.level) {
      next.langLevels[targetLang] = patch.level;
    } else if (patch.activeLang && !patch.level) {
      if (!next.langLevels[targetLang]) next.langLevels[targetLang] = "A1";
      next.level = next.langLevels[targetLang];
    }
    state.profile = next;
    saveState();
    return state.profile;
  }

  function setTheme(theme) {
    state.theme = theme;
    saveState();
  }

  function getTodayRecord() {
    const today = getLocalDateStr();
    return state.dailyRecords[today] || { xp: 0, completedTaskIds: [], activitiesCount: 0 };
  }

  function isDayActive(dateStr) {
    const rec = state.dailyRecords[dateStr];
    return Boolean(rec && (rec.activitiesCount > 0 || rec.xp > 0));
  }

  function getStreakInfo() {
    const today = getLocalDateStr();
    const yesterday = shiftDateStr(today, -1);
    const activeToday = isDayActive(today);
    const activeYesterday = isDayActive(yesterday);

    let currentStreak = 0;
    let cursor = activeToday ? today : activeYesterday ? yesterday : null;

    while (cursor && isDayActive(cursor)) {
      currentStreak += 1;
      cursor = shiftDateStr(cursor, -1);
    }

    if (currentStreak > state.bestStreak) {
      state.bestStreak = currentStreak;
      saveState();
    }

    return {
      currentStreak,
      bestStreak: state.bestStreak,
      activeToday,
      atRisk: !activeToday && activeYesterday
    };
  }

  function recordActivityCompletion({ taskId, title, type, level, langId = null, subjectId = null, xp, correct, total, wordsLearned = [], newMistakes = [], clearedMistakeIds = [] }) {
    const today = getLocalDateStr();
    const wasActiveToday = isDayActive(today);

    if (!state.dailyRecords[today]) {
      state.dailyRecords[today] = { xp: 0, completedTaskIds: [], activitiesCount: 0 };
    }
    const rec = state.dailyRecords[today];
    rec.xp += xp;
    rec.activitiesCount += 1;
    if (taskId && !rec.completedTaskIds.includes(taskId)) {
      rec.completedTaskIds.push(taskId);
    }

    state.totalXp += xp;
    state.totalCorrect += correct;
    state.totalQuestions += total;

    if (subjectId) {
      if (!state.subjectStats[subjectId]) {
        state.subjectStats[subjectId] = { completed: 0, correct: 0, total: 0 };
      }
      state.subjectStats[subjectId].completed += 1;
      state.subjectStats[subjectId].correct += correct;
      state.subjectStats[subjectId].total += total;
    }

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 100;

    state.activityLog.unshift({
      id: "log_" + Date.now(),
      date: today,
      time: timeStr,
      title,
      type,
      level,
      langId,
      subjectId,
      xp,
      accuracy,
      correct,
      total
    });
    if (state.activityLog.length > 100) {
      state.activityLog = state.activityLog.slice(0, 100);
    }

    // Save learned words per language
    wordsLearned.forEach((w) => {
      const wLang = w.lang || langId || "en";
      const key = `${wLang}_${w.word.toLowerCase()}`;
      const existing = state.learnedWords[key];
      state.learnedWords[key] = {
        ...w,
        lang: wLang,
        level: w.level || level,
        count: existing ? existing.count + 1 : 1,
        lastSeen: today
      };
    });

    // Clear fixed mistakes
    if (clearedMistakeIds.length) {
      state.mistakes = state.mistakes.filter((m) => !clearedMistakeIds.includes(m.id));
    }

    // Add new mistakes (avoid duplicates)
    newMistakes.forEach((m) => {
      if (!state.mistakes.some((ex) => ex.id === m.id)) {
        state.mistakes.push(m);
      }
    });
    if (state.mistakes.length > 30) {
      state.mistakes = state.mistakes.slice(-30);
    }

    const streakAfter = getStreakInfo();
    saveState();

    return {
      streakExtendedToday: !wasActiveToday && streakAfter.activeToday,
      streak: streakAfter,
      accuracy
    };
  }

  function getLastNDays(n) {
    const today = getLocalDateStr();
    const goal = state.profile.dailyGoalXp || 60;
    const days = [];
    for (let i = n - 1; i >= 0; i--) {
      const dateStr = shiftDateStr(today, -i);
      const rec = state.dailyRecords[dateStr] || { xp: 0, activitiesCount: 0 };
      const active = rec.activitiesCount > 0 || rec.xp > 0;
      const goalMet = rec.xp >= goal;
      days.push({
        dateStr,
        dayNum: Number(dateStr.split("-")[2]),
        weekday: getTurkishWeekdayShort(dateStr),
        xp: rec.xp,
        activitiesCount: rec.activitiesCount,
        active,
        goalMet,
        isToday: dateStr === today
      });
    }
    return days;
  }

  function getBadges() {
    const streak = getStreakInfo();
    const learnedCount = Object.keys(state.learnedWords).length;
    const hasPerfect = state.activityLog.some((l) => l.accuracy === 100);
    const langTypes = new Set(["vocab", "grammar", "sentence", "listening", "reading"]);
    const uniqueLangs = new Set(
      state.activityLog
        .filter((l) => l.langId && langTypes.has(l.type))
        .map((l) => l.langId)
    );
    const totalSubjectDone = Object.values(state.subjectStats || {}).reduce(
      (sum, item) => sum + (item.completed || 0),
      0
    );

    return [
      {
        id: "first_step",
        icon: "🌱",
        title: "İlk Adım",
        desc: "İlk etkinliğini tamamla",
        earned: state.activityLog.length >= 1
      },
      {
        id: "streak_3",
        icon: "🔥",
        title: "3 Günlük Seri",
        desc: "3 gün üst üste pratik yap",
        earned: streak.bestStreak >= 3
      },
      {
        id: "streak_7",
        icon: "⚡",
        title: "Haftalık Efsane",
        desc: "7 gün kesintisiz seri yakala",
        earned: streak.bestStreak >= 7
      },
      {
        id: "vocab_15",
        icon: "📚",
        title: "Kelime Avcısı",
        desc: "En az 15 kelimeyi defterine kaydet",
        earned: learnedCount >= 15
      },
      {
        id: "xp_200",
        icon: "🏆",
        title: "XP Şampiyonu",
        desc: "Toplam 200 XP puanına ulaş",
        earned: state.totalXp >= 200
      },
      {
        id: "perfect_score",
        icon: "💎",
        title: "Kusursuz Performans",
        desc: "Bir etkinliği %100 doğrulukla bitir",
        earned: hasPerfect
      },
      {
        id: "polyglot",
        icon: "🌐",
        title: "Çok Dilli Kaşif",
        desc: "En az 2 farklı dilde etkinlik tamamla",
        earned: uniqueLangs.size >= 2
      },
      {
        id: "scholar",
        icon: "🎓",
        title: "Ders Yıldızı",
        desc: "En az 3 okul dersi etkinliği tamamla",
        earned: totalSubjectDone >= 3
      }
    ];
  }

  function exportJson() {
    return JSON.stringify(state, null, 2);
  }

  function resetAll() {
    state = createDefaultState();
    localStorage.removeItem(activeStorageKey);
    if (typeof onSaveHook === "function") {
      onSaveHook(state);
    }
    return state;
  }

  return {
    getLocalDateStr,
    formatTurkishDate,
    getState,
    setUserScope,
    replaceStateFromCloud,
    hasMeaningfulState,
    getGuestState,
    setOnSaveHook,
    setActiveLanguage,
    updateProfile,
    setTheme,
    getTodayRecord,
    getStreakInfo,
    recordActivityCompletion,
    getLastNDays,
    getBadges,
    exportJson,
    resetAll
  };
})();
