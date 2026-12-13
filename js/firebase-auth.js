/* =========================================================
   LingoStep — Firebase Authentication & Cloud Firestore Sync
   ========================================================= */

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  updateProfile,
  signOut
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const ALLOWED_STATE_KEYS = [
  "profile",
  "theme",
  "totalXp",
  "bestStreak",
  "totalCorrect",
  "totalQuestions",
  "dailyRecords",
  "activityLog",
  "learnedWords",
  "subjectStats",
  "mistakes"
];

function isWebOrigin() {
  return (
    window.location.protocol === "https:" ||
    window.location.protocol === "http:"
  );
}

function sanitizeInt(val, maxVal) {
  const n = Math.max(0, Math.floor(Number(val) || 0));
  return typeof maxVal === "number" ? Math.min(n, maxVal) : n;
}

function sanitizeStateForFirestore(rawState) {
  let clean;
  try {
    clean = JSON.parse(JSON.stringify(rawState || {}));
  } catch (_) {
    clean = {};
  }

  const result = {};
  ALLOWED_STATE_KEYS.forEach((k) => {
    if (Object.prototype.hasOwnProperty.call(clean, k)) {
      result[k] = clean[k];
    }
  });

  result.profile = result.profile && typeof result.profile === "object" && !Array.isArray(result.profile) ? result.profile : {};
  result.theme = result.theme === "dark" ? "dark" : "light";
  result.totalXp = sanitizeInt(result.totalXp, 10000000);
  result.bestStreak = sanitizeInt(result.bestStreak, 100000);
  result.totalCorrect = sanitizeInt(result.totalCorrect, 10000000);
  result.totalQuestions = sanitizeInt(result.totalQuestions, 10000000);
  result.dailyRecords = result.dailyRecords && typeof result.dailyRecords === "object" && !Array.isArray(result.dailyRecords) ? result.dailyRecords : {};
  result.activityLog = Array.isArray(result.activityLog) ? result.activityLog.slice(0, 100) : [];
  result.learnedWords = result.learnedWords && typeof result.learnedWords === "object" && !Array.isArray(result.learnedWords) ? result.learnedWords : {};
  result.subjectStats = result.subjectStats && typeof result.subjectStats === "object" && !Array.isArray(result.subjectStats) ? result.subjectStats : {};
  result.mistakes = Array.isArray(result.mistakes) ? result.mistakes.slice(-30) : [];

  return result;
}

let app = null;
let auth = null;
let db = null;
let currentUser = null;
let authResolved = false;
let saveTimer = null;
const listeners = new Set();

const cfg = window.LINGO_FIREBASE_CONFIG;
const hasValidConfig = Boolean(
  isWebOrigin() &&
  cfg &&
  typeof cfg.apiKey === "string" &&
  cfg.apiKey.length > 10 &&
  cfg.apiKey !== "API_KEY" &&
  cfg.projectId
);

if (hasValidConfig) {
  try {
    app = initializeApp(cfg);
    auth = getAuth(app);
    db = getFirestore(app);

    onAuthStateChanged(auth, (user) => {
      currentUser = user || null;
      authResolved = true;
      listeners.forEach((cb) => {
        try {
          cb(currentUser);
        } catch (err) {
          console.error("Auth listener error:", err);
        }
      });
    });
  } catch (err) {
    console.error("Firebase init failed:", err);
    app = null;
    auth = null;
    db = null;
  }
}

function isAvailable() {
  return Boolean(app && auth && db);
}

function getCurrentUser() {
  return currentUser;
}

function onAuthChange(cb) {
  if (typeof cb !== "function") return () => {};
  listeners.add(cb);
  if (authResolved) {
    cb(currentUser);
  }
  return () => listeners.delete(cb);
}

async function registerWithEmail(name, email, password) {
  if (!auth) throw new Error("Firebase unavailable");
  const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
  const cleanName = (name || "").trim();
  if (cleanName && cred.user) {
    try {
      await updateProfile(cred.user, { displayName: cleanName });
    } catch (_) {}
  }
  return cred.user;
}

async function loginWithEmail(email, password) {
  if (!auth) throw new Error("Firebase unavailable");
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  return cred.user;
}

async function loginWithGoogle() {
  if (!auth) throw new Error("Firebase unavailable");
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  const cred = await signInWithPopup(auth, provider);
  return cred.user;
}

async function resetPassword(email) {
  if (!auth) throw new Error("Firebase unavailable");
  await sendPasswordResetEmail(auth, email.trim());
}

async function logout() {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  if (!auth) return;
  await signOut(auth);
}

async function loadUserState(uid) {
  if (!db || !uid) return null;
  try {
    const snap = await getDoc(doc(db, "users", uid));
    if (snap.exists()) {
      const data = snap.data();
      return data && data.state ? data.state : null;
    }
    return null;
  } catch (err) {
    console.error("Firestore load error:", err);
    return null;
  }
}

async function saveUserState(uid, email, stateObj) {
  if (!db || !uid) return false;
  const payload = {
    uid,
    email: String(email || "").slice(0, 254),
    updatedAt: new Date().toISOString(),
    schemaVersion: 1,
    state: sanitizeStateForFirestore(stateObj)
  };
  await setDoc(doc(db, "users", uid), payload);
  return true;
}

function scheduleCloudSave(stateObj) {
  if (!isAvailable() || !currentUser) return;
  const uid = currentUser.uid;
  const email = currentUser.email || "";
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = null;
    saveUserState(uid, email, stateObj).catch((err) => {
      console.error("Scheduled cloud save failed:", err);
    });
  }, 900);
}

async function flushCloudSave(stateObj) {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  if (!isAvailable() || !currentUser || !stateObj) return false;
  try {
    await saveUserState(currentUser.uid, currentUser.email || "", stateObj);
    return true;
  } catch (err) {
    console.error("Flush cloud save failed:", err);
    return false;
  }
}

function translateError(err) {
  const code = (err && err.code) || "";
  switch (code) {
    case "auth/invalid-email":
      return "Lütfen geçerli bir e-posta adresi gir.";
    case "auth/user-disabled":
      return "Bu hesap devre dışı bırakılmış.";
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "E-posta veya şifre hatalı.";
    case "auth/email-already-in-use":
      return "Bu e-posta adresiyle zaten bir hesap var. Giriş yapmayı dene.";
    case "auth/weak-password":
      return "Şifre en az 6 karakter uzunluğunda olmalıdır.";
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return "Google giriş penceresi kapatıldı.";
    case "auth/unauthorized-domain":
      return "Bu alan adı Firebase Authentication ayarlarında henüz yetkilendirilmemiş.";
    case "auth/network-request-failed":
      return "İnternet bağlantısı sağlanamadı. Bağlantını kontrol edip tekrar dene.";
    case "auth/too-many-requests":
      return "Çok fazla başarısız deneme yapıldı. Lütfen biraz bekleyip tekrar dene.";
    case "auth/operation-not-allowed":
      return "Bu giriş yöntemi Firebase Console üzerinde henüz etkinleştirilmemiş.";
    default:
      return (err && err.message) || "Giriş işlemi sırasında bir hata oluştu.";
  }
}

window.LingoAuth = {
  isAvailable,
  getCurrentUser,
  onAuthChange,
  registerWithEmail,
  loginWithEmail,
  loginWithGoogle,
  resetPassword,
  logout,
  loadUserState,
  saveUserState,
  scheduleCloudSave,
  flushCloudSave,
  translateError
};

window.dispatchEvent(new Event("lingo-auth-ready"));
