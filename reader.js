(() => {
  "use strict";
  const root = new URL(".", location.href);
  const rootPath = root.pathname;
  const content = document.getElementById("content");
  const nav = document.getElementById("site-nav");
  const paperCss = document.getElementById("paper-css");
  let currentFile = "", generation = 0;
  const valid = p => /^(ja|en|ru)\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.md$/.test(p);
  const hashFor = (file, section = "") => "#/" + file + (section ? "?section=" + encodeURIComponent(section) : "");
  function savedLanguage() {
    const lang = new URL(location.href).searchParams.get("lang");
    if (["ja", "en", "ru"].includes(lang)) return lang;
    try { const saved = localStorage.getItem("lang"); return ["ja", "en", "ru"].includes(saved) ? saved : "ja"; } catch { return "ja"; }
  }
  function route() {
    const raw = location.hash.startsWith("#/") ? location.hash.slice(2) : "";
    const [file, query = ""] = raw.split("?", 2);
    if (!valid(file)) return { file: savedLanguage() + "/home.md", section: "" };
    return { file, section: new URLSearchParams(query).get("section") || "" };
  }
  // Use the information hierarchy, not the browser history, for the back link.
  function parentFile(file) {
    const lang = file.split("/")[0], rest = file.slice(3), parts = rest.split("/");
    if (rest === "home.md") return "";
    if (parts[0] === "wiki") {
      if (rest === "wiki/index.md") return lang + "/home.md";
      if (parts.length === 2 || parts.at(-1) === "index.md") return lang + "/wiki/index.md";
      return lang + "/wiki/" + parts[1] + "/index.md";
    }
    if (parts[0] === "works") return lang + "/works.md";
    if (["the-note", "yuriinote"].includes(parts[0])) return lang + "/tools.md";
    if (parts.length > 1) {
      if (rest.includes("/versions/") || rest.includes("/archive/") || /(?:history|details|guide-\d[^/]*)\.md$/.test(rest)) {
        return lang + "/" + parts[0] + "/guide.md";
      }
      return lang + "/articles.md";
    }
    return lang + "/home.md";
  }
  let navGeneration = 0;
  function setNav(file) {
    const lang = file.split("/")[0], rest = file.slice(3), parent = parentFile(file);
    ++navGeneration;
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch {}
    nav.replaceChildren();
    nav.setAttribute("aria-label", {ja:"ナビゲーション",en:"Navigation",ru:"Навигация"}[lang]);
    const back = document.createElement(parent ? "a" : "span");
    if (parent) {
      back.href = hashFor(parent);
      back.textContent = {ja:"← 戻る", en:"← Back", ru:"← Назад"}[lang];
    }
    nav.append(back);
    const langs = document.createElement("span");
    langs.className = "languages";
    const status = document.createElement("span");
    status.className = "language-status";
    status.setAttribute("role", "status");
    status.hidden = true;
    for (const l of ["ja", "en", "ru"]) {
      const a = document.createElement("a");
      const target = l + "/" + rest;
      a.href = hashFor(target);
      a.textContent = {ja:"日本語", en:"English", ru:"Русский"}[l];
      a.lang = l;
      if (l === lang) a.setAttribute("aria-current", "page");
      a.addEventListener("click", async event => {
        event.preventDefault();
        const serial = ++navGeneration;
        status.hidden = true;
        if (l === lang) return;
        try {
          const response = await fetch(new URL(target, root), {method:"HEAD", cache:"no-cache"});
          if (serial !== navGeneration || route().file !== file) return;
          if (response.ok) {
            location.hash = hashFor(target);
          } else {
            status.textContent = {ja:"このページはまだ翻訳されていません。",en:"This page has not been translated into that language yet.",ru:"Перевод этой страницы на выбранный язык пока отсутствует."}[lang];
            status.hidden = false;
          }
        } catch {
          if (serial !== navGeneration || route().file !== file) return;
          status.textContent = {ja:"言語を切り替えられませんでした。",en:"Unable to switch language.",ru:"Не удалось сменить язык."}[lang];
          status.hidden = false;
        }
      });
      langs.append(a);
    }
    nav.append(langs, status);
  }
  function rewriteLinks(fragment, file) {
    const base = new URL(file, root);
    const ids = new Set(Array.from(fragment.querySelectorAll("[id]"), e => e.id));
    for (const h of fragment.querySelectorAll("h1,h2,h3,h4,h5,h6")) {
      if (!h.id) {
        let id = h.textContent.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s+/g, "-") || "section";
        const stem = id; let n = 2; while (ids.has(id)) id = stem + "-" + n++;
        h.id = id; ids.add(id);
      }
    }
    for (const a of fragment.querySelectorAll("a[href]")) {
      const raw = a.getAttribute("href");
      if (raw.startsWith("#")) {
        let section = raw.slice(1); try { section = decodeURIComponent(section); } catch {}
        a.href = hashFor(file, section);
        continue;
      }
      const url = new URL(raw, base);
      const relative = url.origin === root.origin && url.pathname.startsWith(rootPath) ? url.pathname.slice(rootPath.length) : "";
      if (valid(relative)) {
        let section = url.hash.slice(1); try { section = decodeURIComponent(section); } catch {}
        a.href = hashFor(relative, section);
      } else a.href = url.href;
    }
    for (const img of fragment.querySelectorAll("img[src]")) {
      img.src = new URL(img.getAttribute("src"), base).href;
      img.loading = "lazy";
    }
    for (const table of fragment.querySelectorAll("table")) {
      const wrapper = document.createElement("div"); wrapper.className = "table-wrap";
      table.replaceWith(wrapper); wrapper.append(table);
    }
  }
  function scrollToSection(section) {
    if (section) document.getElementById(section)?.scrollIntoView();
    else window.scrollTo(0, 0);
  }
  async function render() {
    const { file, section } = route();
    if (!location.hash.startsWith("#/") || location.hash.slice(2).split("?")[0] !== file) {
      history.replaceState(null, "", root.href + hashFor(file, section));
    }
    if (file === currentFile) { scrollToSection(section); return; }
    const serial = ++generation, lang = file.split("/")[0];
    currentFile = "";
    setNav(file);
    const paper = /\/(?:paper-pkm|journaling)\//.test(file);
    paperCss.disabled = !paper;
    content.className = paper ? "paper-guide" : file.includes("/the-note/") ? "article cui-guide" : file.endsWith("/home.md") ? "home" : "article";
    content.setAttribute("aria-busy", "true");
    content.textContent = {ja:"読み込み中…", en:"Loading…", ru:"Загрузка…"}[lang];
    try {
      if (!window.marked || !window.DOMPurify) throw new Error("Markdown renderer unavailable");
      const response = await fetch(new URL(file, root), { cache: "no-cache" });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const source = await response.text();
      if (serial !== generation) return;
      const fragment = DOMPurify.sanitize(marked.parse(source, { gfm: true }), { RETURN_DOM_FRAGMENT: true, USE_PROFILES: { html: true } });
      rewriteLinks(fragment, file);
      content.replaceChildren(fragment);
      currentFile = file;
      document.title = (content.querySelector("h1")?.textContent || "Yurii") + " | Yurii";
      scrollToSection(route().section);
    } catch (error) {
      if (serial !== generation) return;
      currentFile = "";
      content.textContent = {ja:"ページを読み込めませんでした。再読み込みしてください。", en:"Could not load this page. Please reload.", ru:"Не удалось загрузить страницу. Обновите её."}[lang];
      console.error(error);
    } finally { if (serial === generation) content.removeAttribute("aria-busy"); }
  }
  window.addEventListener("hashchange", render);
  render();
})();
