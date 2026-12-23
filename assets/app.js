/* 批次总入口：Vue 3 单页应用（file:// 可用，JSON 失败时回退 books-data.js） */
(function () {
  "use strict";

  const ROUTE_ORDER = ["R1", "R2", "R3", "R4", "R5", "R6"];
  const TYPE_LABEL = {
    practical: "致用 / 方法",
    humanities: "人文 / 小说",
    tech: "技术",
    philosophy: "哲学",
    paper: "论文"
  };

  function esc(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  async function loadData() {
    try {
      const res = await fetch("data/books.json", { cache: "no-store" });
      if (!res.ok) throw new Error("no json");
      return await res.json();
    } catch (e) {
      if (window.__BOOKS__) return window.__BOOKS__;
      return { batch: { title: "数据尚未生成" }, books: [] };
    }
  }

  loadData().then(function (data) {
    const app = Vue.createApp({
      data() {
        return {
          batch: data.batch || {},
          books: data.books || [],
          query: "",
          typeFilter: "ALL",
          statusFilter: "ALL",
          expandedTree: {},
          expandedChapters: {},
          selectedBook: "",
          showAllChapters: false
        };
      },
      computed: {
        stats() {
          const chapters = this.books.reduce((s, b) => s + (b.chapter_count || 0), 0);
          const skills = this.books.reduce((s, b) => s + ((b.skills || []).length), 0);
          let done = 0, total = 0;
          this.books.forEach(b => (b.routes || []).forEach(r => {
            total += 1;
            if (r.status === "done") done += 1;
          }));
          return { books: this.books.length, chapters, skills, done, total };
        },
        types() {
          const set = [];
          this.books.forEach(b => {
            if (b.type && set.indexOf(b.type) < 0) set.push(b.type);
          });
          return set;
        },
        filteredBooks() {
          const q = this.query.trim().toLowerCase();
          return this.books.filter(b => {
            if (this.typeFilter !== "ALL" && b.type !== this.typeFilter) return false;
            if (this.statusFilter === "DONE" && !this._isComplete(b)) return false;
            if (this.statusFilter === "PARTIAL" && this._isComplete(b)) return false;
            if (!q) return true;
            return this._bookText(b).indexOf(q) >= 0;
          });
        },
        results() {
          const q = this.query.trim().toLowerCase();
          if (!q) return [];
          const out = [];
          this.books.forEach(b => {
            (b.chapters || []).forEach(c => {
              if ((c.title || "").toLowerCase().indexOf(q) >= 0) {
                out.push({ kind: "章节", book: b, title: c.title, page: c.page, meta: "第 " + c.index + " 单元" });
              }
            });
            (b.skills || []).forEach(s => {
              if (((s.name || "") + " " + (s.tagline || "") + " " + (s.tags || []).join(" ")).toLowerCase().indexOf(q) >= 0) {
                out.push({ kind: "技能", book: b, title: s.name, page: s.path, meta: s.tagline || "" });
              }
            });
            (b.routes || []).forEach(r => {
              if (((r.name || "") + " " + (r.desc || "")).toLowerCase().indexOf(q) >= 0) {
                out.push({ kind: "路线", book: b, title: r.code + " · " + r.name, page: r.page, meta: r.desc || "" });
              }
            });
          });
          return out.slice(0, 60);
        }
      },
      methods: {
        esc: esc,
        typeLabel(t) { return TYPE_LABEL[t] || t || "未分类"; },
        _bookText(b) {
          return [
            b.title, b.author, (b.summary || []).join(" "),
            (b.chapters || []).map(c => c.title).join(" "),
            (b.skills || []).map(s => s.name + " " + (s.tagline || "")).join(" "),
            (b.routes || []).map(r => r.name + " " + (r.desc || "")).join(" ")
          ].join(" ").toLowerCase();
        },
        _isComplete(b) {
          const routes = b.routes || [];
          return routes.length > 0 && routes.every(r => r.status === "done" || r.status === "skipped");
        },
        bookStatus(b) { return this._isComplete(b) ? "已完成" : "有缺路"; },
        clearQuery() { this.query = ""; },
        toggleTree(key) { this.expandedTree[key] = !this.expandedTree[key]; },
        isTreeOpen(key) { return !!this.expandedTree[key]; },
        toggleChapters(id) { this.expandedChapters[id] = !this.expandedChapters[id]; },
        chaptersOpen(id) { return this.showAllChapters || !!this.expandedChapters[id]; },
        selectBook(id) {
          this.selectedBook = id;
          const el = document.getElementById("book-" + id);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          this.expandedTree[id] = true;
        },
        routeDone(b) {
          const routes = b.routes || [];
          return routes.filter(r => r.status === "done").length + "/" + routes.length;
        },
        highlight(text) {
          const raw = String(text == null ? "" : text);
          const q = this.query.trim();
          if (!q) return esc(raw);
          const lower = raw.toLowerCase();
          const needle = q.toLowerCase();
          let out = "", i = 0;
          while (true) {
            const pos = lower.indexOf(needle, i);
            if (pos < 0) { out += esc(raw.slice(i)); break; }
            out += esc(raw.slice(i, pos)) + "<mark>" + esc(raw.slice(pos, pos + q.length)) + "</mark>";
            i = pos + q.length;
          }
          return out;
        },
        openPage(page, event) {
          if (!page) return;
          if (event) event.preventDefault();
          window.open(page, "_blank");
        }
      }
    });
    app.mount("#app");
  });
})();
