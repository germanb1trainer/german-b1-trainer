/* =====================================================================
   PLATFORM LAYER  ·  js/platform.js
   ---------------------------------------------------------------------
   Loaded after js/app.js. The app itself does not know where it runs;
   this file adds what each shell needs:

     web / PWA   → registers service-worker.js, shows "update ready" bar,
                   asks the browser to keep storage persistent
     Capacitor   → no service worker (files are inside the app);
                   "Export progress" saves a file and opens the share sheet
     Tauri       → no service worker; "Export progress" saves to Downloads
                   (external links are opened by Rust in the system browser);
                   audio is loaded as blobs (reliable in every WebView)

   It never touches EXERCISE_DB or the localStorage keys.
   ===================================================================== */
(function () {
  "use strict";

  const isTauri = "__TAURI_INTERNALS__" in window;
  const isCapacitor = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform());
  const PLATFORM = isTauri ? "tauri" : isCapacitor ? "capacitor" : "web";
  document.documentElement.setAttribute("data-platform", PLATFORM);
  window.B1_PLATFORM = PLATFORM;

  // Small UI strings for this layer only (UI is in English by default, plus the app's 4 other UI languages)
  const STR = {
    en: { update: "A new version of the trainer is ready.", reload: "Reload", later: "Later", offline: "Ready to work offline.", saved: "Saved to Downloads: {f}", saveFail: "Could not save the file." },
    es: { update: "Hay una nueva versión del trainer.", reload: "Recargar", later: "Más tarde", offline: "Lista para usar sin conexión.", saved: "Guardado en Descargas: {f}", saveFail: "No se pudo guardar el archivo." },
    it: { update: "È pronta una nuova versione del trainer.", reload: "Ricarica", later: "Più tardi", offline: "Pronta per l'uso offline.", saved: "Salvato in Download: {f}", saveFail: "Impossibile salvare il file." },
    fr: { update: "Une nouvelle version du trainer est prête.", reload: "Recharger", later: "Plus tard", offline: "Prête à fonctionner hors ligne.", saved: "Enregistré dans Téléchargements : {f}", saveFail: "Impossible d'enregistrer le fichier." },
    pt: { update: "Há uma nova versão do trainer.", reload: "Recarregar", later: "Mais tarde", offline: "Pronta para usar sem ligação.", saved: "Guardado em Transferências: {f}", saveFail: "Não foi possível guardar o ficheiro." }
  };
  function s(key, vars) {
    let lang = "en";
    try { lang = localStorage.getItem("germanB1Trainer.uiLang") || "en"; } catch (e) { /* ignore */ }
    let out = (STR[lang] || STR.en)[key] || STR.en[key];
    if (vars) Object.keys(vars).forEach(k => { out = out.replace("{" + k + "}", vars[k]); });
    return out;
  }
  const say = msg => (typeof window.toast === "function" ? window.toast(msg) : console.log(msg));

  /* ---------- SECURITY: external links (all platforms) ----------
     Any link that leaves the app opens outside it (new tab / system browser)
     with rel="noopener noreferrer"; only http(s) and mailto are allowed, so a
     "javascript:" or "data:" link pasted into the data can never run. */
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    let url;
    try { url = new URL(a.getAttribute("href"), location.href); } catch (err) { e.preventDefault(); return; }
    if (url.origin === location.origin && (url.protocol === location.protocol)) return;   // in-app link
    if (url.protocol === "blob:" && url.origin === location.origin && a.hasAttribute("download")) return;   // "Export progress": file made by the app itself, only saved, never opened
    if (!/^(https?|mailto):$/.test(url.protocol)) { e.preventDefault(); console.warn("[platform] blocked link", url.protocol); return; }
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }, true);

  /* ---------- theme-color follows the app's own light/dark choice ---------- */
  function syncThemeColor() {
    const bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#f7f6f2";
    document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute("content", bg));
  }
  new MutationObserver(syncThemeColor).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  syncThemeColor();

  /* ---------- export progress: same JSON as the web version ---------- */
  function exportPayload() {
    // `state` is the app's global progress object (js/app.js, `let state`)
    const data = { app: "German B1 Trainer", exportedAt: new Date().toISOString(), state: state }; // eslint-disable-line no-undef
    return { name: "german-b1-progress-" + new Date().toISOString().slice(0, 10) + ".json", text: JSON.stringify(data, null, 2) };
  }
  function interceptExport(handler) {
    // Capture phase on document runs before the app's own (bubble) listener
    document.addEventListener("click", e => {
      const b = e.target.closest && e.target.closest('[data-action="export"]');
      if (!b) return;
      e.stopImmediatePropagation(); e.preventDefault();
      const p = exportPayload();
      Promise.resolve(handler(p)).catch(err => { console.warn("[platform] export failed", err); say(s("saveFail")); });
    }, true);
  }

  /* =========================== WEB / PWA =========================== */
  if (PLATFORM === "web") {
    const secure = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
    if ("serviceWorker" in navigator && secure) {
      const hadWorker = !!navigator.serviceWorker.controller;
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("service-worker.js").then(reg => {
          const offer = worker => { if (worker && navigator.serviceWorker.controller) showUpdateBar(worker); };
          offer(reg.waiting);
          reg.addEventListener("updatefound", () => {
            const nw = reg.installing; if (!nw) return;
            nw.addEventListener("statechange", () => {
              if (nw.state !== "installed") return;
              if (navigator.serviceWorker.controller) offer(nw); else say(s("offline"));
            });
          });
          // Check for a new version when the app comes back to the foreground
          document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); });
        }).catch(err => console.warn("[platform] service worker not registered", err));

        // First visit: the worker takes over a page that already has the newest files, so there is nothing to
        // reload (a reload would cut off a recording or an exam). Reload only when a new version replaces an old one.
        let reloading = !hadWorker;
        navigator.serviceWorker.addEventListener("controllerchange", () => { if (!reloading) { reloading = true; location.reload(); } });
      });
    }
    // Ask the browser not to evict localStorage/caches under storage pressure (helps on iOS)
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  }

  function showUpdateBar(worker) {
    if (document.getElementById("pwaUpdate")) return;
    const bar = document.createElement("div");
    bar.id = "pwaUpdate"; bar.setAttribute("role", "status");
    bar.style.cssText = "position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:60;display:flex;gap:10px;align-items:center;" +
      "background:var(--panel);color:var(--text);border:1px solid var(--line);padding:10px 14px;border-radius:8px;font-size:.9rem;box-shadow:0 4px 16px rgba(0,0,0,.18);max-width:calc(100vw - 24px)";
    const msg = document.createElement("span"); msg.textContent = s("update");
    const later = document.createElement("button"); later.type = "button"; later.className = "btn sm ghost"; later.textContent = s("later");
    const go = document.createElement("button"); go.type = "button"; go.className = "btn sm primary"; go.textContent = s("reload");
    later.addEventListener("click", () => bar.remove());
    go.addEventListener("click", () => { go.disabled = true; worker.postMessage({ type: "SKIP_WAITING" }); });
    bar.append(msg, later, go);
    document.body.appendChild(bar);
  }

  /* =========================== CAPACITOR =========================== */
  if (PLATFORM === "capacitor") {
    const P = window.Capacitor.Plugins || {};
    interceptExport(async p => {
      if (!P.Filesystem || !P.Share) throw new Error("Install @capacitor/filesystem and @capacitor/share, then run npx cap sync");
      const res = await P.Filesystem.writeFile({ path: p.name, data: p.text, directory: "CACHE", encoding: "utf8" });
      await P.Share.share({ title: p.name, files: [res.uri] });
      say(t("d.exported")); // eslint-disable-line no-undef
    });
  }

  /* ============================= TAURI ============================= */
  if (PLATFORM === "tauri") {
    const invoke = (cmd, args) => window.__TAURI_INTERNALS__.invoke(cmd, args);

    // External links are handled natively (src-tauri/src/lib.rs: on_navigation / on_new_window →
    // system browser, https only), so the WebView never needs an IPC permission to open URLs.

    interceptExport(async p => {
      const path = await invoke("save_progress", { fileName: p.name, contents: p.text });
      say(s("saved", { f: path }));
    });

    // Audio: preload audio/*.mp3 as blob: URLs (custom-protocol media + byte ranges are unreliable in some WebViews)
    const blobs = {};
    const orig = window.audioSources;
    if (typeof orig === "function" && Array.isArray(window.EXERCISE_DB && window.EXERCISE_DB.listening)) {
      window.audioSources = function (item) {
        return orig(item).map(src => (blobs[src.url] ? { url: blobs[src.url], label: src.label } : src));
      };
      const urls = [...new Set(window.EXERCISE_DB.listening.map(i => i.audioSrc).concat(typeof speakingAudioFiles === "function" ? speakingAudioFiles() : []).concat(typeof mockList === "function" ? mockList().flatMap(m => mockAudioFiles(m).sprechen) : []).filter(u => u && !String(u).startsWith("data:")))];
      urls.reduce((chain, u) => chain.then(() => fetch(u).then(r => (r.ok ? r.blob() : null)).then(b => { if (b && /^audio\//.test(b.type)) blobs[u] = URL.createObjectURL(b); }).catch(() => {})), Promise.resolve());
    }
  }
})();
