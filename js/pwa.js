/* =========================================================
   LingoStep — PWA Install & OTA Live Auto-Update Manager
   ========================================================= */

window.LingoPWA = (function () {
  const APP_VERSION = "1.2.0";
  const INSTALL_DISMISS_KEY = "lingostep_install_dismissed_at";
  const RELOAD_SESSION_KEY = "lingostep_reloaded_for";
  const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

  let deferredPrompt = null;
  let swReg = null;
  let reloading = false;
  let lastCheckAt = 0;
  let pendingRemoteVersion = null;
  let pendingReloadOnIdle = false;
  let callbacks = {
    showToast: () => {},
    isBusy: () => false
  };

  const $ = (id) => document.getElementById(id);

  function isSecureWeb() {
    return (
      window.location.protocol === "https:" ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1"
    );
  }

  function isStandalone() {
    return (
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      window.navigator.standalone === true
    );
  }

  function isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  }

  function isAndroid() {
    return /Android/i.test(navigator.userAgent);
  }

  function wasBannerRecentlyDismissed() {
    try {
      const ts = Number(localStorage.getItem(INSTALL_DISMISS_KEY) || 0);
      return ts > 0 && Date.now() - ts < SEVEN_DAYS_MS;
    } catch (_) {
      return false;
    }
  }

  function updateOfflineBanner() {
    const banner = $("offline-banner");
    if (!banner) return;
    banner.classList.toggle("hidden", navigator.onLine !== false);
  }

  function updateInstallUI() {
    const installed = isStandalone();
    const statusEl = $("app-install-status");
    if (statusEl) {
      statusEl.textContent = installed ? "Cihaza Yüklü ✅" : "Tarayıcıda Çalışıyor";
    }

    const topInstallBtn = $("topbar-install-btn");
    const setInstallBtn = $("set-install-app-btn");
    const dashBanner = $("pwa-install-banner");

    if (installed) {
      if (topInstallBtn) topInstallBtn.classList.add("hidden");
      if (setInstallBtn) setInstallBtn.classList.add("hidden");
      if (dashBanner) dashBanner.classList.add("hidden");
      return;
    }

    if (setInstallBtn) setInstallBtn.classList.remove("hidden");

    const canShowPromptOrGuide = Boolean(deferredPrompt) || isIOS() || isSecureWeb();
    if (topInstallBtn) {
      topInstallBtn.classList.toggle("hidden", !canShowPromptOrGuide);
    }

    if (dashBanner) {
      const shouldShowBanner =
        (Boolean(deferredPrompt) || isIOS()) && !wasBannerRecentlyDismissed();
      dashBanner.classList.toggle("hidden", !shouldShowBanner);
    }
  }

  function showUpdateBanner(version, notes) {
    const banner = $("app-update-banner");
    const textEl = $("app-update-text");
    if (!banner || !textEl) return;

    const noteSuffix = notes ? ` — ${notes}` : "";
    textEl.textContent = `Yeni sürüm (v${version}) hazır!${noteSuffix}`;
    banner.classList.remove("hidden");
  }

  async function purgeAllCachesOnly() {
    try {
      if ("caches" in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
    } catch (_) {}
  }

  function triggerReloadForUpdate(targetVersion) {
    if (reloading) return;
    const versionKey = String(targetVersion || "new");
    try {
      if (sessionStorage.getItem(RELOAD_SESSION_KEY) === versionKey) {
        return;
      }
      sessionStorage.setItem(RELOAD_SESSION_KEY, versionKey);
    } catch (_) {}

    reloading = true;
    window.location.reload();
  }

  async function applyUpdateNow() {
    const targetVer = pendingRemoteVersion || "manual";
    await purgeAllCachesOnly();
    if (swReg && swReg.waiting) {
      try {
        swReg.waiting.postMessage({ type: "SKIP_WAITING" });
      } catch (_) {}
    }
    triggerReloadForUpdate(targetVer);
  }

  async function checkForUpdates(manual = false) {
    if (!isSecureWeb()) {
      if (manual) {
        callbacks.showToast("ℹ️ Otomatik güncelleme, uygulama internette (HTTPS) yayınlandığında çalışır.");
      }
      return;
    }

    if (navigator.onLine === false) {
      if (manual) {
        callbacks.showToast("📡 İnternet bağlantısı yok — çevrimdışı moddasın.");
      }
      return;
    }

    lastCheckAt = Date.now();

    if (swReg) {
      try {
        await swReg.update();
      } catch (_) {}
    }

    try {
      const res = await fetch(`./version.json?t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) {
        if (manual) {
          callbacks.showToast(`✅ Uygulama güncel (v${APP_VERSION})`);
        }
        return;
      }
      const data = await res.json();
      if (data && data.version && data.version !== APP_VERSION) {
        pendingRemoteVersion = data.version;
        showUpdateBanner(data.version, data.notes);

        await purgeAllCachesOnly();
        if (swReg && swReg.waiting) {
          try {
            swReg.waiting.postMessage({ type: "SKIP_WAITING" });
          } catch (_) {}
        }

        let alreadyReloaded = false;
        try {
          alreadyReloaded = sessionStorage.getItem(RELOAD_SESSION_KEY) === data.version;
        } catch (_) {}

        if (!alreadyReloaded) {
          if (!callbacks.isBusy()) {
            callbacks.showToast(`✨ Yeni sürüm (v${data.version}) yükleniyor...`);
            setTimeout(() => triggerReloadForUpdate(data.version), 1400);
          } else {
            pendingReloadOnIdle = true;
          }
        }
      } else if (manual) {
        callbacks.showToast(`✅ Uygulama en güncel sürümde (v${APP_VERSION})`);
      }
    } catch (_) {
      if (manual) {
        callbacks.showToast("⚠️ Güncelleme kontrolü şu an yapılamadı.");
      }
    }
  }

  function renderInstallGuideContent() {
    const body = $("install-guide-body");
    if (!body) return;

    if (!isSecureWeb()) {
      body.innerHTML = `
        <p class="text-muted mb-16">Şu anda uygulamayı doğrudan bilgisayarındaki yerel dosyadan (<code>file://</code>) açtın. Cihaza tek tıkla yüklenebilmesi ve otomatik güncellemeler için Netlify veya GitHub Pages üzerinde ücretsiz yayınlaman gerekir.</p>
        <ol class="install-steps-list">
          <li><strong>1.</strong> Proje klasörünü <strong>app.netlify.com/drop</strong> adresine sürükleyip bırak veya GitHub Pages'e yükle.</li>
          <li><strong>2.</strong> Oluşan <code>https://...</code> linkini telefondan veya bilgisayardan aç.</li>
          <li><strong>3.</strong> Açılan pencerede <strong>📲 Yükle</strong> butonuna basarak ana ekrana/masaüstüne ekle.</li>
        </ol>
      `;
      return;
    }

    if (isIOS()) {
      body.innerHTML = `
        <p class="text-muted mb-16">iPhone / iPad cihazına LingoStep'i uygulama gibi eklemek için Safari'de şu adımları izle:</p>
        <ol class="install-steps-list">
          <li><strong>1.</strong> Alt (veya üst) menüdeki <strong>Paylaş (⬆️)</strong> simgesine dokun.</li>
          <li><strong>2.</strong> Açılan listede aşağı kaydırıp <strong>"Ana Ekrana Ekle" (Add to Home Screen)</strong> seçeneğine dokun.</li>
          <li><strong>3.</strong> Sağ üstten <strong>Ekle</strong> butonuna bas. Güncellemeler otomatik olarak gelecektir!</li>
        </ol>
      `;
      return;
    }

    if (isAndroid()) {
      body.innerHTML = `
        <p class="text-muted mb-16">Android telefonuna yüklemek için Chrome tarayıcısında:</p>
        <ol class="install-steps-list">
          <li><strong>1.</strong> Sağ üstteki <strong>⋮ (Üç Nokta)</strong> menüsüne dokun.</li>
          <li><strong>2.</strong> <strong>"Uygulamayı yükle"</strong> veya <strong>"Ana ekrana ekle"</strong> seçeneğini seç.</li>
          <li><strong>3.</strong> Onayladıktan sonra LingoStep ana ekranında uygulama simgesiyle yerini alır ve güncellemeleri otomatik alır.</li>
        </ol>
      `;
      return;
    }

    body.innerHTML = `
      <p class="text-muted mb-16">Bilgisayarına (Windows / macOS) masaüstü uygulaması olarak yüklemek için:</p>
      <ol class="install-steps-list">
        <li><strong>1.</strong> Chrome veya Edge adres çubuğunun sağ tarafındaki <strong>Yükle (⊕)</strong> simgesine tıkla (veya tarayıcı menüsü ⋮ → <em>LingoStep uygulamasını yükle</em>).</li>
        <li><strong>2.</strong> Açılan pencerede <strong>Yükle</strong>'ye tıkla.</li>
        <li><strong>3.</strong> Uygulama kendi penceresinde açılır; her güncellemede yeniden yükleme yapmadan otomatik yenilenir!</li>
      </ol>
    `;
  }

  function openInstallGuideModal() {
    renderInstallGuideContent();
    const modal = $("install-guide-modal");
    if (modal) modal.classList.remove("hidden");
  }

  function closeInstallGuideModal() {
    const modal = $("install-guide-modal");
    if (modal) modal.classList.add("hidden");
  }

  async function promptInstall() {
    if (isStandalone()) {
      callbacks.showToast("✅ LingoStep zaten uygulama olarak yüklü!");
      return;
    }

    if (!isSecureWeb()) {
      openInstallGuideModal();
      callbacks.showToast("ℹ️ Uygulama yüklemek için HTTPS linki üzerinden açılmalıdır.");
      return;
    }

    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        deferredPrompt = null;
        updateInstallUI();
        if (choice && choice.outcome === "accepted") {
          callbacks.showToast("📲 LingoStep yükleniyor...");
        }
        return;
      } catch (_) {
        deferredPrompt = null;
      }
    }

    openInstallGuideModal();
  }

  async function shareApp() {
    const secure = isSecureWeb();
    const cleanUrl = secure ? window.location.href.split("#")[0] : "";
    const shareData = {
      title: "LingoStep — İngilizce Öğren",
      text: "Seviyene ve sınıfına özel günlük İngilizce etkinlikleri ve Daily Streak! Hemen dene:",
      url: cleanUrl
    };

    if (navigator.share && secure) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    if (secure && navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(cleanUrl);
        callbacks.showToast("🔗 Uygulama linki kopyalandı! Arkadaşlarına gönderebilirsin.");
        return;
      } catch (_) {}
    }

    callbacks.showToast("ℹ️ Link paylaşmak için klasörü Netlify veya GitHub Pages'e yükleyebilirsin.");
  }

  function notifyActivityEnded() {
    if (pendingReloadOnIdle && pendingRemoteVersion) {
      pendingReloadOnIdle = false;
      callbacks.showToast(`✨ Güncelleme (v${pendingRemoteVersion}) uygulanıyor...`);
      setTimeout(() => applyUpdateNow(), 700);
    }
  }

  function registerServiceWorker() {
    if (!isSecureWeb() || !("serviceWorker" in navigator)) return;

    const hadController = Boolean(navigator.serviceWorker.controller);

    navigator.serviceWorker
      .register("./sw.js", { updateViaCache: "none" })
      .then((reg) => {
        swReg = reg;
        reg.addEventListener("updatefound", () => {
          const installing = reg.installing;
          if (!installing) return;
          installing.addEventListener("statechange", () => {
            if (installing.state === "installed" && navigator.serviceWorker.controller) {
              checkForUpdates(false);
            }
          });
        });
      })
      .catch(() => {});

    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (hadController && !reloading) {
        if (!callbacks.isBusy()) {
          triggerReloadForUpdate(pendingRemoteVersion || "sw-updated");
        } else {
          pendingReloadOnIdle = true;
          showUpdateBanner(pendingRemoteVersion || APP_VERSION, "Yeni sürüm hazır.");
        }
      }
    });
  }

  function bindEvents() {
    const bindClick = (id, fn) => {
      const el = $(id);
      if (el) el.addEventListener("click", fn);
    };

    bindClick("topbar-install-btn", promptInstall);
    bindClick("pwa-banner-install-btn", promptInstall);
    bindClick("set-install-app-btn", promptInstall);

    bindClick("pwa-banner-dismiss-btn", () => {
      try {
        localStorage.setItem(INSTALL_DISMISS_KEY, String(Date.now()));
      } catch (_) {}
      const banner = $("pwa-install-banner");
      if (banner) banner.classList.add("hidden");
    });

    bindClick("topbar-share-btn", shareApp);
    bindClick("set-share-app-btn", shareApp);
    bindClick("set-check-update-btn", () => checkForUpdates(true));
    bindClick("app-update-now-btn", applyUpdateNow);
    bindClick("close-install-guide-btn", closeInstallGuideModal);
    bindClick("install-guide-ok-btn", closeInstallGuideModal);

    window.addEventListener("online", () => {
      updateOfflineBanner();
      checkForUpdates(false);
    });
    window.addEventListener("offline", updateOfflineBanner);

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      updateInstallUI();
    });

    window.addEventListener("appinstalled", () => {
      deferredPrompt = null;
      updateInstallUI();
      callbacks.showToast("🎉 LingoStep cihazına uygulama olarak yüklendi!");
    });

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && Date.now() - lastCheckAt >= 60000) {
        checkForUpdates(false);
      }
    });
  }

  function init(opts = {}) {
    if (typeof opts.showToast === "function") callbacks.showToast = opts.showToast;
    if (typeof opts.isBusy === "function") callbacks.isBusy = opts.isBusy;

    const verLabel = $("app-version-label");
    if (verLabel) verLabel.textContent = `v${APP_VERSION}`;

    updateOfflineBanner();
    updateInstallUI();
    bindEvents();
    registerServiceWorker();

    if (isSecureWeb()) {
      setTimeout(() => checkForUpdates(false), 1500);
      setInterval(() => checkForUpdates(false), 5 * 60 * 1000);
    }
  }

  return {
    APP_VERSION,
    init,
    checkForUpdates,
    promptInstall,
    shareApp,
    notifyActivityEnded,
    closeInstallGuideModal
  };
})();
