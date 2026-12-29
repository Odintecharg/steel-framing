/* Aula de Construcción — aplicación principal */
(function () {
  "use strict";

  const app = document.getElementById("app");
  const K = {
    done: "sf.completed",
    quiz: "sf.quiz",
    ans: "sf.quizans",
    note: "sf.note",
    check: "sf.check",
    last: "sf.last"
  };

  const state = {
    view: "inicio",
    lessonId: null,
    query: "",
    openModules: new Set()
  };

  /* ---------------- storage ---------------- */
  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  const store = {
    completed() { return read(K.done, []); },
    isDone(id) { return this.completed().indexOf(id) >= 0; },
    toggleDone(id) {
      const list = this.completed();
      const i = list.indexOf(id);
      if (i >= 0) list.splice(i, 1); else list.push(id);
      write(K.done, list);
      return i < 0;
    },
    answers(id) { return read(K.ans + "." + id, {}); },
    setAnswer(id, qi, oi) {
      const a = this.answers(id);
      a[qi] = oi;
      write(K.ans + "." + id, a);
      return a;
    },
    checks(id) { return read(K.check + "." + id, []); },
    setChecks(id, arr) { write(K.check + "." + id, arr); },
    note(id) { return read(K.note + "." + id, ""); },
    setNote(id, text) { write(K.note + "." + id, text); }
  };

  /* ---------------- helpers ---------------- */
  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function strip(html) {
    const d = document.createElement("div");
    d.innerHTML = html;
    return (d.textContent || "").replace(/\s+/g, " ");
  }
  function course() { return window.COURSE; }
  function modules() { return course().modules; }

  function flat() {
    const out = [];
    modules().forEach(function (m, mi) {
      m.lessons.forEach(function (l, li) {
        out.push({ lesson: l, module: m, mi: mi, li: li });
      });
    });
    return out;
  }
  function findLesson(id) {
    const all = flat();
    for (let i = 0; i < all.length; i++) if (all[i].lesson.id === id) return all[i];
    return null;
  }
  function totalLessons() { return flat().length; }
  function doneCount() { return flat().filter(function (x) { return store.isDone(x.lesson.id); }).length; }
  function pct() {
    const t = totalLessons();
    return t ? Math.round(doneCount() / t * 100) : 0;
  }
  function moduleDone(m) {
    return m.lessons.filter(function (l) { return store.isDone(l.id); }).length;
  }
  function quizScore(l) {
    if (!l.quiz) return null;
    const a = store.answers(l.id);
    let correct = 0, answered = 0;
    l.quiz.forEach(function (q, i) {
      if (a[i] !== undefined) {
        answered++;
        if (a[i] === q.answer) correct++;
      }
    });
    return { correct: correct, total: l.quiz.length, answered: answered };
  }
  function minutesOf(text) {
    const n = parseInt(String(text), 10);
    return isNaN(n) ? 0 : n;
  }
  function totalMinutes() {
    return flat().reduce(function (s, x) { return s + minutesOf(x.lesson.duration); }, 0);
  }

  /* ---------------- router ---------------- */
  function parseHash() {
    const h = (location.hash || "#/inicio").replace(/^#\/?/, "");
    const parts = h.split("/");
    if (parts[0] === "leccion" && parts[1]) {
      const found = findLesson(parts[1]);
      if (found) {
        state.view = "leccion";
        state.lessonId = found.lesson.id;
        state.openModules.add(found.mi);
        return;
      }
    }
    if (parts[0] === "curso") { state.view = "curso"; return; }
    if (parts[0] === "calc") { state.view = "calc"; return; }
    if (parts[0] === "recursos") { state.view = "recursos"; return; }
    if (parts[0] === "admin") { state.view = "admin"; return; }
    if (parts[0] === "buscar") { state.view = "buscar"; return; }
    state.view = "inicio";
  }
  function go(hash) {
    if (location.hash === hash) { parseHash(); render(); }
    else location.hash = hash;
  }

  /* ---------------- shell ---------------- */
  const NAV = [
    { view: "inicio", hash: "#/inicio", label: "Inicio", ico: "▦" },
    { view: "curso", hash: "#/curso", label: "Curso completo", ico: "▤" },
    { view: "calc", hash: "#/calc", label: "Calculadora", ico: "∑" },
    { view: "recursos", hash: "#/recursos", label: "Recursos y glosario", ico: "◇" },
    { view: "admin", hash: "#/admin", label: "Mi progreso", ico: "◎" }
  ];

  function shell(content) {
    const nav = NAV.map(function (n) {
      const active = state.view === n.view || (n.view === "curso" && state.view === "leccion") ? " active" : "";
      return '<button class="' + active.trim() + '" data-go="' + n.hash + '"><span class="ico">' + n.ico + '</span><span>' + n.label + '</span></button>';
    }).join("");

    const p = pct();
    app.innerHTML =
      '<div class="app-shell">' +
        '<aside class="sidebar" id="sidebar">' +
          '<div class="brand">' +
            '<div class="brand-mark"><span class="logo">⌂</span><span>Aula de Construcción</span></div>' +
            '<small>Steel framing · Argentina y LATAM</small>' +
          '</div>' +
          '<nav class="nav">' +
            '<div class="nav-label">Biblioteca</div>' + nav +
            '<div class="nav-label">Curso</div>' +
            '<div style="padding:4px 12px 10px">' +
              '<div class="track" style="background:rgba(255,255,255,.14)"><i style="width:' + p + '%"></i></div>' +
              '<div style="font-size:11.5px;color:#a9c2b5;margin-top:7px">' + doneCount() + " de " + totalLessons() + " lecciones · " + p + '%</div>' +
            '</div>' +
          '</nav>' +
          '<div class="user-box"><strong>Modo personal</strong><br>Progreso guardado en este navegador</div>' +
        '</aside>' +
        '<div class="main">' +
          '<header class="topbar">' +
            '<button class="btn icon-only mobile-only" id="menuBtn" aria-label="Menú">☰</button>' +
            '<div class="search"><span class="lens">⌕</span><input id="globalSearch" type="search" placeholder="Buscar lección, tema o palabra clave" value="' + esc(state.query) + '" autocomplete="off"></div>' +
            '<div class="top-actions"><button class="btn btn-sm" data-go="#/curso">Continuar</button></div>' +
          '</header>' +
          '<main class="content" id="content">' + content + '</main>' +
        '</div>' +
      '</div>';

    document.querySelectorAll("[data-go]").forEach(function (b) {
      b.addEventListener("click", function () {
        document.getElementById("sidebar").classList.remove("open");
        go(b.getAttribute("data-go"));
      });
    });
    const mb = document.getElementById("menuBtn");
    if (mb) mb.addEventListener("click", function () { document.getElementById("sidebar").classList.toggle("open"); });

    const si = document.getElementById("globalSearch");
    if (si) {
      si.addEventListener("input", function () {
        state.query = si.value;
        if (state.view !== "buscar") {
          state.view = "buscar";
          if (location.hash !== "#/buscar") {
            try { history.replaceState(null, "", "#/buscar"); } catch (e) { location.hash = "#/buscar"; }
          }
        }
        render();
        const again = document.getElementById("globalSearch");
        if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
      });
      si.addEventListener("keydown", function (e) {
        if (e.key === "Escape") { si.value = ""; state.query = ""; render(); }
      });
    }
  }

  /* ---------------- dashboard ---------------- */
  function viewInicio() {
    const c = course();
    const p = pct();
    const last = read(K.last, null);
    const lastFound = last ? findLesson(last) : null;

    const stats =
      '<div class="stat-row">' +
        '<div class="stat"><b>' + modules().length + '</b><span>módulos</span></div>' +
        '<div class="stat"><b>' + totalLessons() + '</b><span>lecciones</span></div>' +
        '<div class="stat"><b>' + Math.round(totalMinutes() / 60) + ' h</b><span>de contenido</span></div>' +
        '<div class="stat"><b>' + p + '%</b><span>completado</span></div>' +
      '</div>';

    const hero =
      '<section class="hero">' +
        '<div>' +
          '<span class="tag">Curso completo</span>' +
          '<h2>' + esc(c.title) + '</h2>' +
          '<p>' + esc(c.description) + '</p>' +
          '<div class="hero-actions">' +
            (lastFound
              ? '<button class="btn btn-primary" data-go="#/leccion/' + lastFound.lesson.id + '">Continuar donde quedé</button>'
              : '<button class="btn btn-primary" data-go="#/leccion/' + flat()[0].lesson.id + '">Empezar el curso</button>') +
            '<button class="btn" data-go="#/curso">Ver todos los módulos</button>' +
          '</div>' +
        '</div>' +
        '<div class="progress-card">' +
          '<div class="num">' + p + '%</div>' +
          '<div class="lbl">' + doneCount() + ' de ' + totalLessons() + ' lecciones completadas</div>' +
          '<div class="track"><i style="width:' + p + '%"></i></div>' +
          (lastFound ? '<div class="lbl" style="margin-top:12px">Última: ' + esc(lastFound.lesson.title) + '</div>' : '') +
        '</div>' +
      '</section>';

    const cards = modules().map(function (m, i) {
      const d = moduleDone(m);
      const mp = Math.round(d / m.lessons.length * 100);
      return '<button class="module-card" data-mod="' + i + '">' +
        '<div class="idx">' + (i + 1) + '</div>' +
        '<div style="flex:1">' +
          '<h3>' + esc(m.title) + '</h3>' +
          '<p>' + esc(m.goal) + '</p>' +
          '<div class="mini-track"><i style="width:' + mp + '%"></i></div>' +
          '<div class="small muted" style="margin-top:6px">' + m.lessons.length + ' lecciones · ' + d + ' completadas</div>' +
        '</div>' +
      '</button>';
    }).join("");

    shell(
      hero + stats +
      '<div class="section-head"><h2>Módulos del curso</h2><button data-go="#/curso">Ver índice completo</button></div>' +
      '<div class="module-grid">' + cards + '</div>' +
      '<div class="card" style="margin-top:26px;display:flex;gap:18px;align-items:center;justify-content:space-between;flex-wrap:wrap">' +
        '<div><h3 style="margin-bottom:4px">¿Cómo está armado el curso?</h3><p class="muted" style="margin:0;font-size:14px;max-width:640px">Cada lección incluye teoría, pasos de obra, checklist interactivo, autoevaluación y ejercicio práctico. El progreso y las notas quedan guardados en este navegador.</p></div>' +
        '<button class="btn" data-go="#/recursos">Ver recursos y glosario</button>' +
      '</div>'
    );

    document.querySelectorAll("[data-mod]").forEach(function (b) {
      b.addEventListener("click", function () {
        const i = Number(b.getAttribute("data-mod"));
        state.openModules.add(i);
        go("#/curso");
        setTimeout(function () {
          const el = document.getElementById("mod-" + i);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      });
    });
  }

  /* ---------------- course index ---------------- */
  function viewCurso() {
    const p = pct();
    const circ = 2 * Math.PI * 44;
    const offset = circ - (p / 100) * circ;

    const head =
      '<section class="course-head">' +
        '<div>' +
          '<span class="tag tag-green">' + esc(course().level) + '</span>' +
          '<h1>' + esc(course().title) + '</h1>' +
          '<p>' + esc(course().subtitle) + '</p>' +
          '<div class="course-meta">' +
            '<span>' + modules().length + ' módulos</span><span>·</span>' +
            '<span>' + totalLessons() + ' lecciones</span><span>·</span>' +
            '<span>' + Math.round(totalMinutes() / 60) + ' h de contenido</span><span>·</span>' +
            '<span>' + doneCount() + ' completadas</span>' +
          '</div>' +
        '</div>' +
        '<div class="ring" aria-label="Progreso ' + p + '%">' +
          '<svg viewBox="0 0 100 100" width="104" height="104">' +
            '<circle cx="50" cy="50" r="44" fill="none" stroke="#e8ebe3" stroke-width="8"></circle>' +
            '<circle cx="50" cy="50" r="44" fill="none" stroke="#2f7a5b" stroke-width="8" stroke-linecap="round" stroke-dasharray="' + circ + '" stroke-dashoffset="' + offset + '"></circle>' +
          '</svg>' +
          '<b>' + p + '%</b>' +
        '</div>' +
      '</section>';

    const acc = modules().map(function (m, mi) {
      const open = state.openModules.has(mi);
      const rows = m.lessons.map(function (l, li) {
        const done = store.isDone(l.id);
        const qs = quizScore(l);
        const part = !done && qs && qs.answered > 0;
        const st = done ? "done" : (part ? "part" : "");
        return '<div class="lesson-row" id="les-' + l.id + '">' +
          '<div class="st ' + st + '">' + (done ? "✓" : (li + 1)) + '</div>' +
          '<div class="body" data-go="#/leccion/' + l.id + '">' +
            '<b>' + esc(l.title) + '</b>' +
            '<span>' + esc(l.type) + ' · ' + esc(l.duration) + (l.quiz ? ' · ' + l.quiz.length + ' preguntas' : '') + '</span>' +
          '</div>' +
          '<button class="go" data-go="#/leccion/' + l.id + '">Abrir →</button>' +
        '</div>';
      }).join("");

      return '<div class="acc' + (open ? " open" : "") + '" id="mod-' + mi + '">' +
        '<button class="acc-head" data-acc="' + mi + '">' +
          '<span class="idx">' + (mi + 1) + '</span>' +
          '<h3>' + esc(m.title) + '</h3>' +
          '<span class="cnt">' + moduleDone(m) + '/' + m.lessons.length + '</span>' +
          '<span class="chev">›</span>' +
        '</button>' +
        '<div class="acc-body">' + rows + '</div>' +
      '</div>';
    }).join("");

    shell(head + acc);

    document.querySelectorAll("[data-acc]").forEach(function (b) {
      b.addEventListener("click", function () {
        const i = Number(b.getAttribute("data-acc"));
        if (state.openModules.has(i)) state.openModules.delete(i); else state.openModules.add(i);
        render();
      });
    });
  }

  /* ---------------- lesson ---------------- */
  function viewLeccion() {
    const found = findLesson(state.lessonId);
    if (!found) { go("#/curso"); return; }
    const l = found.lesson, m = found.module;
    const all = flat();
    const idx = all.findIndex(function (x) { return x.lesson.id === l.id; });
    const prev = idx > 0 ? all[idx - 1] : null;
    const next = idx < all.length - 1 ? all[idx + 1] : null;

    write(K.last, l.id);

    const toc = modules().map(function (mm, mi) {
      const items = mm.lessons.map(function (ll) {
        const done = store.isDone(ll.id);
        return '<a href="#/leccion/' + ll.id + '" class="' + (ll.id === l.id ? "active" : "") + '">' +
          '<span class="dot ' + (done ? "done" : "") + '">' + (done ? "✓" : "") + '</span>' +
          '<span>' + esc(ll.title) + '</span></a>';
      }).join("");
      return '<div class="toc-mod">' + (mi + 1) + '. ' + esc(mm.title) + '</div>' + items;
    }).join("");

    const fig = l.diagram && window.DIAGRAMS[l.diagram]
      ? '<figure>' + window.DIAGRAMS[l.diagram] + '<figcaption>Esquema didáctico. No reemplaza el plano de proyecto.</figcaption></figure>'
      : '';

    const exercise = l.exercise
      ? '<div class="callout gold"><strong>Ejercicio práctico.</strong> ' + esc(l.exercise) + '</div>'
      : '';

    const checks = store.checks(l.id);
    const checkHtml = l.checklist && l.checklist.length
      ? '<div class="checklist" id="checklist"><h3>Checklist de la lección <span id="checkCount">' + checks.length + ' de ' + l.checklist.length + '</span></h3>' +
        l.checklist.map(function (t, i) {
          const on = checks.indexOf(i) >= 0;
          return '<label class="check-item' + (on ? " on" : "") + '"><input type="checkbox" data-ci="' + i + '"' + (on ? " checked" : "") + '><span>' + esc(t) + '</span></label>';
        }).join("") + '</div>'
      : '';

    const quizHtml = l.quiz && l.quiz.length ? renderQuiz(l) : '';

    const nav =
      '<div class="lesson-nav">' +
        (prev ? '<button class="btn" data-go="#/leccion/' + prev.lesson.id + '">← ' + esc(prev.lesson.title) + '</button>' : '<span></span>') +
        (next ? '<button class="btn next" data-go="#/leccion/' + next.lesson.id + '">' + esc(next.lesson.title) + ' →</button>' : '<span></span>') +
      '</div>';

    const done = store.isDone(l.id);

    shell(
      '<div class="lesson-wrap">' +
        '<aside class="toc"><h4>Contenido del curso</h4>' + toc + '</aside>' +
        '<article class="article">' +
          '<div class="crumbs"><span>Curso</span><span>›</span><span>' + esc(m.title) + '</span><span>›</span><b>Lección ' + (found.li + 1) + '</b></div>' +
          '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px">' +
            '<span class="tag tag-green">' + esc(l.type) + '</span>' +
            '<span class="tag">' + esc(l.duration) + '</span>' +
            (l.quiz ? '<span class="tag tag-blue">' + l.quiz.length + ' preguntas</span>' : '') +
            '<span style="margin-left:auto;display:flex;gap:6px">' +
              '<button class="btn btn-sm" id="printBtn">Imprimir</button>' +
              '<button class="btn btn-sm ' + (done ? "" : "btn-primary") + '" id="doneBtn">' + (done ? "✓ Completada" : "Marcar completada") + '</button>' +
            '</span>' +
          '</div>' +
          '<h1>' + esc(l.title) + '</h1>' +
          '<p class="lead">' + esc(l.summary) + '</p>' +
          fig +
          l.content +
          exercise +
          checkHtml +
          quizHtml +
          '<div class="notes-block"><label for="notes">Mis notas</label>' +
            '<textarea id="notes" placeholder="Dudas, medidas, proveedores, detalles de tu obra...">' + esc(store.note(l.id)) + '</textarea>' +
            '<div class="notes-hint" id="noteStatus">Se guardan automáticamente en este navegador.</div>' +
          '</div>' +
          (done ? '<div class="done-banner">✓ Lección completada. Podés seguir con la próxima.</div>' : '') +
          nav +
        '</article>' +
      '</div>'
    );

    document.getElementById("doneBtn").addEventListener("click", function () {
      store.toggleDone(l.id);
      render();
    });
    document.getElementById("printBtn").addEventListener("click", function () { window.print(); });

    const notes = document.getElementById("notes");
    let t = null;
    notes.addEventListener("input", function () {
      clearTimeout(t);
      t = setTimeout(function () {
        store.setNote(l.id, notes.value);
        const s = document.getElementById("noteStatus");
        if (s) s.textContent = "Guardado.";
      }, 350);
    });

    const cl = document.getElementById("checklist");
    if (cl) {
      cl.addEventListener("change", function (e) {
        const cb = e.target.closest("input[data-ci]");
        if (!cb) return;
        const i = Number(cb.getAttribute("data-ci"));
        let arr = store.checks(l.id);
        if (cb.checked) { if (arr.indexOf(i) < 0) arr.push(i); }
        else arr = arr.filter(function (x) { return x !== i; });
        store.setChecks(l.id, arr);
        cb.closest(".check-item").classList.toggle("on", cb.checked);
        const c = document.getElementById("checkCount");
        if (c) c.textContent = arr.length + " de " + l.checklist.length;
      });
    }

    bindQuiz(l);
  }

  function renderQuiz(l) {
    const ans = store.answers(l.id);
    const sc = quizScore(l);
    const items = l.quiz.map(function (q, qi) {
      const chosen = ans[qi];
      const answered = chosen !== undefined;
      const opts = q.options.map(function (o, oi) {
        let cls = "opt";
        if (answered) {
          if (oi === q.answer) cls += " correct";
          else if (oi === chosen) cls += " wrong";
        }
        return '<button class="' + cls + '" data-q="' + qi + '" data-o="' + oi + '"' + (answered ? " disabled" : "") + '>' +
          '<span class="k">' + String.fromCharCode(65 + oi) + '</span><span>' + esc(o) + '</span></button>';
      }).join("");
      const exp = answered ? '<div class="explain"><strong>' + (chosen === q.answer ? "Correcto. " : "Revisemos. ") + '</strong>' + esc(q.why) + '</div>' : "";
      return '<div class="q" data-qblock="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' + opts + exp + '</div>';
    }).join("");

    return '<div class="quiz" id="quiz"><div class="quiz-head"><span class="tag tag-blue">Autoevaluación</span><h3>Comprobá lo aprendido</h3></div>' +
      '<p class="small muted" style="margin:4px 0 0">Elegí una opción. La respuesta queda guardada.</p>' +
      items +
      '<div class="quiz-score" id="quizScore">' + (sc.answered ? "Resultado: " + sc.correct + " de " + sc.total + " correctas" : "") + '</div></div>';
  }

  function bindQuiz(l) {
    const quiz = document.getElementById("quiz");
    if (!quiz) return;
    quiz.querySelectorAll("button.opt").forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.disabled) return;
        const qi = Number(b.getAttribute("data-q"));
        const oi = Number(b.getAttribute("data-o"));
        store.setAnswer(l.id, qi, oi);
        const q = l.quiz[qi];
        const block = quiz.querySelector('[data-qblock="' + qi + '"]');
        block.querySelectorAll("button.opt").forEach(function (ob) {
          const o = Number(ob.getAttribute("data-o"));
          ob.disabled = true;
          if (o === q.answer) ob.classList.add("correct");
          else if (o === oi) ob.classList.add("wrong");
        });
        const exp = document.createElement("div");
        exp.className = "explain";
        exp.innerHTML = "<strong>" + (oi === q.answer ? "Correcto. " : "Revisemos. ") + "</strong>" + esc(q.why);
        block.appendChild(exp);
        const sc = quizScore(l);
        document.getElementById("quizScore").textContent = "Resultado: " + sc.correct + " de " + sc.total + " correctas";
      });
    });
  }

  /* ---------------- search ---------------- */
  function viewBuscar() {
    const q = state.query.trim().toLowerCase();
    let results = [];

    if (q.length > 1) {
      flat().forEach(function (x) {
        const l = x.lesson;
        const hay = (l.title + " " + l.summary + " " + l.type + " " + x.module.title + " " + strip(l.content)).toLowerCase();
        if (hay.indexOf(q) >= 0) {
          const inTitle = l.title.toLowerCase().indexOf(q) >= 0;
          const inSummary = l.summary.toLowerCase().indexOf(q) >= 0;
          results.push({ x: x, rank: inTitle ? 0 : (inSummary ? 1 : 2) });
        }
      });
      results.sort(function (a, b) { return a.rank - b.rank; });
    }

    function mark(text) {
      if (!q) return esc(text);
      const i = text.toLowerCase().indexOf(q);
      if (i < 0) return esc(text);
      return esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length));
    }

    const list = results.length
      ? '<div class="search-results">' + results.map(function (r) {
          const l = r.x.lesson;
          const done = store.isDone(l.id);
          return '<div class="sr-item" data-go="#/leccion/' + l.id + '">' +
            '<b>' + (done ? "✓ " : "") + mark(l.title) + '</b>' +
            '<div>' + esc(r.x.module.title) + ' · ' + esc(l.type) + ' · ' + esc(l.duration) + '</div>' +
          '</div>';
        }).join("") + '</div>'
      : '<div class="empty"><p><strong>' + (q.length > 1 ? "Sin resultados para “" + esc(state.query) + "”" : "Escribí al menos dos letras") + '</strong></p><p>Probá con “dintel”, “anclaje”, “aislación”, “cubierta” o “tornillo”.</p></div>';

    shell('<div class="page-head"><div><span class="eyebrow">Buscador</span><h1>Buscar en el curso</h1><p>' +
      (q.length > 1 ? results.length + " resultados para “" + esc(state.query) + "”" : "Encontrá cualquier tema dentro de las " + totalLessons() + " lecciones.") +
      '</p></div></div>' + list);
  }

  /* ---------------- calculator ---------------- */
  function viewCalc() {
    shell(
      '<div class="page-head"><div><span class="eyebrow">Herramientas</span><h1>Calculadora de materiales</h1><p>Estimación rápida de perfiles, placas y fijaciones para un tabique. Sirve para presupuestar; el dimensionamiento estructural lo define el cálculo.</p></div></div>' +
      '<div class="calc-grid">' +
        '<div class="card">' +
          '<h2>Datos del muro</h2>' +
          '<div class="field"><label>Largo total de muros (m)</label><input id="cLargo" type="number" min="1" step="0.1" value="16"></div>' +
          '<div class="field"><label>Altura del muro (m)</label><input id="cAlto" type="number" min="2" step="0.1" value="2.6"></div>' +
          '<div class="field"><label>Separación entre montantes</label><select id="cSep"><option value="0.4">400 mm</option><option value="0.6">600 mm</option></select></div>' +
          '<div class="field"><label>Caras con placa</label><select id="cCaras"><option value="2">Dos caras (tabique interior)</option><option value="1">Una cara (cerramiento)</option></select></div>' +
          '<div class="field"><label>Aislación en la cámara</label><select id="cAisl"><option value="1">Sí, lana mineral</option><option value="0">No</option></select></div>' +
          '<div class="field"><label>Desperdicio estimado (%)</label><input id="cWaste" type="number" min="0" max="30" step="1" value="10"></div>' +
          '<button class="btn btn-primary" id="calcBtn" style="width:100%">Calcular</button>' +
          '<p class="small muted" style="margin:12px 0 0">No incluye dinteles, refuerzos de aberturas, anclajes a platea ni estructura de cubierta.</p>' +
        '</div>' +
        '<div class="card"><h2>Resultados</h2><div id="calcOut"></div></div>' +
      '</div>' +
      '<div class="card" style="margin-top:16px"><h2>Verificación rápida de un dintel</h2><p class="muted small" style="margin-top:4px">Solo para chequear órdenes de magnitud. La capacidad real depende del perfil, espesor, pandeo y norma.</p>' +
        '<div class="two-col" style="margin-top:14px">' +
          '<div><div class="field"><label>Luz libre de la abertura (m)</label><input id="dL" type="number" min="0.3" step="0.1" value="1.2"></div>' +
          '<div class="field"><label>Carga superficial sobre el muro (kN/m²)</label><input id="dQ" type="number" min="0.5" step="0.1" value="5"></div>' +
          '<div class="field"><label>Límite de flecha</label><select id="dDef"><option value="360">L/360 (terminaciones rígidas)</option><option value="240">L/240 (cubiertas)</option><option value="480">L/480 (exigente)</option></select></div>' +
          '<button class="btn" id="dintelBtn">Calcular dintel</button></div>' +
          '<div id="dintelOut" class="small"></div>' +
        '</div>' +
      '</div>'
    );

    function calc() {
      const L = Math.max(0, parseFloat(document.getElementById("cLargo").value) || 0);
      const H = Math.max(0, parseFloat(document.getElementById("cAlto").value) || 0);
      const sep = parseFloat(document.getElementById("cSep").value);
      const caras = parseInt(document.getElementById("cCaras").value, 10);
      const aisl = document.getElementById("cAisl").value === "1";
      const waste = Math.max(0, parseFloat(document.getElementById("cWaste").value) || 0);
      const f = 1 + waste / 100;

      const area = L * H;
      const montantes = Math.ceil(L / sep) + 1;
      const soleras = L * 2;
      const placas = area * caras;
      const screwsPlaca = Math.ceil(placas * 20);
      const screwsEstruct = montantes * 6 + Math.ceil(soleras / 3) * 4;

      const rows = [
        ["Superficie de muro", area.toFixed(1) + " m²"],
        ["Montantes (incluye extremos)", Math.ceil(montantes * f) + " u."],
        ["Soleras (2 por muro)", Math.ceil(soleras * f) + " ml"],
        ["Placas (" + caras + " cara" + (caras > 1 ? "s" : "") + ")", Math.ceil(placas * f) + " m²"],
        ["Tornillos de placa (≈20/m²)", Math.ceil(screwsPlaca * f) + " u."],
        ["Tornillos de estructura", Math.ceil(screwsEstruct * f) + " u."],
        ["Aislación", aisl ? Math.ceil(area * f) + " m²" : "—"],
        ["Barrera de vapor / aire", Math.ceil(area * f) + " m²"],
        ["Barras de 6 m estimadas (perfiles)", Math.ceil((montantes * H + soleras) / 6) + " u."]
      ];

      document.getElementById("calcOut").innerHTML =
        '<div class="res-row" style="border-bottom:1px solid var(--line);padding-bottom:12px"><span>Superficie</span><b class="big-num">' + area.toFixed(1) + ' m²</b></div>' +
        rows.slice(1).map(function (r) {
          return '<div class="res-row"><span>' + r[0] + '</span><b>' + r[1] + '</b></div>';
        }).join("") +
        '<p class="small muted" style="margin:14px 0 0">Incluye ' + waste + '% de desperdicio. Verificá siempre contra el plano de taller y las fichas de los materiales.</p>';
    }

    function dintel() {
      const L = Math.max(0.1, parseFloat(document.getElementById("dL").value) || 0);
      const qs = Math.max(0.1, parseFloat(document.getElementById("dQ").value) || 0);
      const def = parseInt(document.getElementById("dDef").value, 10);
      const q = qs * L;
      const M = q * L * L / 8;
      const V = q * L / 2;
      const flecha = L * 1000 / def;
      document.getElementById("dintelOut").innerHTML =
        '<div class="kv">' +
          '<dt>Carga distribuida q</dt><dd><b>' + q.toFixed(2) + ' kN/m</b></dd>' +
          '<dt>Momento máximo M</dt><dd><b>' + M.toFixed(2) + ' kN·m</b></dd>' +
          '<dt>Corte máximo V</dt><dd><b>' + V.toFixed(2) + ' kN</b></dd>' +
          '<dt>Flecha admisible</dt><dd><b>' + flecha.toFixed(1) + ' mm</b></dd>' +
        '</div>' +
        '<div class="callout info" style="margin-top:14px;font-size:13px">Con M y V, el proyectista verifica el módulo resistente, el pandeo lateral del ala comprimida y las uniones en las jambas.</div>';
    }

    document.getElementById("calcBtn").addEventListener("click", calc);
    document.getElementById("dintelBtn").addEventListener("click", dintel);
    calc();
    dintel();
  }

  /* ---------------- resources ---------------- */
  function viewRecursos() {
    const perfiles =
      '<table><thead><tr><th>Familia</th><th>Uso principal</th><th>Dónde se usa</th></tr></thead><tbody>' +
      '<tr><td><strong>C</strong></td><td>Montante, viga, dintel</td><td>Muros, entrepisos, aberturas</td></tr>' +
      '<tr><td><strong>U</strong></td><td>Solera y cierre</td><td>Borde superior e inferior de paneles</td></tr>' +
      '<tr><td><strong>Omega</strong></td><td>Soporte de placas y cielorraso</td><td>Cielorrasos, trasdosados, fijaciones</td></tr>' +
      '<tr><td><strong>Z</strong></td><td>Correa de cubierta</td><td>Techos con chapa, solape entre correas</td></tr>' +
      '</tbody></table>';

    const tornillos =
      '<table><thead><tr><th>Unión</th><th>Tornillo</th><th>Control clave</th></tr></thead><tbody>' +
      '<tr><td>Perfil a perfil</td><td>Autoperforante punta broca</td><td>Espesor total, penetración, cantidad</td></tr>' +
      '<tr><td>Placa a perfil</td><td>Autoperforante para placa</td><td>Largo, separación, hundimiento</td></tr>' +
      '<tr><td>Chapa a correa</td><td>Con arandela EPDM</td><td>Penetración y sello</td></tr>' +
      '<tr><td>Solera a platea</td><td>Anclaje mecánico o químico</td><td>Diámetro, empotramiento, borde</td></tr>' +
      '</tbody></table>';

    const controles =
      '<table><thead><tr><th>Control</th><th>Criterio práctico</th></tr></thead><tbody>' +
      '<tr><td>Escuadra de panel</td><td>Diagonales iguales</td></tr>' +
      '<tr><td>Aplomado de muro</td><td>Nivel/plomada en dos direcciones</td></tr>' +
      '<tr><td>Nivel de solera</td><td>Sin escalones; corregir antes de anclar</td></tr>' +
      '<tr><td>Aberturas</td><td>Medida libre con holgura de carpintería</td></tr>' +
      '<tr><td>Fijaciones</td><td>Tipo, cantidad y penetración del plano</td></tr>' +
      '<tr><td>Continuidad de barreras</td><td>Sin cortes; sellar todo paso</td></tr>' +
      '</tbody></table>' +
      '<p class="small muted">Las tolerancias numéricas exactas deben surgir del pliego, la norma aplicable y el fabricante.</p>';

    const normas =
      '<table><thead><tr><th>Referencia</th><th>Alcance</th></tr></thead><tbody>' +
      '<tr><td>CIRSOC 303</td><td>Estructuras de acero conformadas en frío</td></tr>' +
      '<tr><td>CIRSOC 102</td><td>Acción del viento</td></tr>' +
      '<tr><td>CIRSOC 103</td><td>Acción sísmica</td></tr>' +
      '<tr><td>CIRSOC 301</td><td>Estructuras de acero</td></tr>' +
      '<tr><td>IRAM 11603 / 11604 / 11605</td><td>Clima, aislación térmica e higiene</td></tr>' +
      '<tr><td>IRAM 11630</td><td>Puentes térmicos</td></tr>' +
      '<tr><td>AISI S100 / S240</td><td>Referencia internacional de acero conformado en frío</td></tr>' +
      '</tbody></table>' +
      '<p class="small muted">Verificá siempre la edición vigente y la aplicación en tu jurisdicción.</p>';

    const glosario = [
      ["Montante", "Perfil vertical del muro que recibe cargas y estabiliza las placas."],
      ["Solera", "Perfil horizontal U que cierra el panel arriba y abajo y recibe anclajes."],
      ["Dintel", "Viga sobre una abertura que descarga el peso en las jambas."],
      ["Jamba / trimmer", "Montante lateral de una abertura que recibe la carga del dintel."],
      ["King stud", "Montante completo junto a la jamba que estabiliza el conjunto."],
      ["Diafragma", "Plano rígido (placa + fijaciones) que transmite fuerzas horizontales."],
      ["Arriostramiento", "Elemento que estabiliza el panel frente a cargas laterales."],
      ["Puente térmico", "Camino de alta conductividad que evade la aislación."],
      ["Barrera de vapor", "Capa que limita la difusión de vapor hacia el interior del muro."],
      ["Barrera de aire", "Capa continua que evita infiltraciones."],
      ["Uplift", "Succión del viento que tiende a levantar la cubierta."],
      ["Flecha", "Deformación vertical u horizontal bajo carga."],
      ["Estado límite", "Condición de resistencia (último) o de servicio (deformación)."],
      ["Trazabilidad", "Registro de materiales, piezas y responsables de cada etapa."],
      ["No conformidad", "Incumplimiento detectado respecto de plano, norma o especificación."]
    ].map(function (g) { return "<dt><strong>" + esc(g[0]) + "</strong></dt><dd>" + esc(g[1]) + "</dd>"; }).join("");

    shell(
      '<div class="page-head"><div><span class="eyebrow">Referencia</span><h1>Recursos y glosario</h1><p>Tablas de consulta rápida para obra y estudio. Complementan las lecciones; no reemplazan el proyecto ni la normativa vigente.</p></div></div>' +
      '<div class="two-col">' +
        '<div class="card"><h2>Perfiles y usos</h2>' + perfiles + '</div>' +
        '<div class="card"><h2>Fijaciones</h2>' + tornillos + '</div>' +
      '</div>' +
      '<div class="two-col" style="margin-top:16px">' +
        '<div class="card"><h2>Controles de obra</h2>' + controles + '</div>' +
        '<div class="card"><h2>Normas de referencia</h2>' + normas + '</div>' +
      '</div>' +
      '<div class="card" style="margin-top:16px"><h2>Glosario</h2><dl class="kv" style="margin-top:14px">' + glosario + '</dl></div>'
    );
  }

  /* ---------------- admin / progress ---------------- */
  function viewAdmin() {
    const p = pct();
    const notes = [];
    flat().forEach(function (x) {
      const n = store.note(x.lesson.id);
      if (n && n.trim()) notes.push({ x: x, n: n });
    });

    const modRows = modules().map(function (m) {
      const d = moduleDone(m);
      const mp = Math.round(d / m.lessons.length * 100);
      return '<div class="res-row"><span>' + esc(m.title) + '</span><b>' + d + '/' + m.lessons.length + ' · ' + mp + '%</b></div>';
    }).join("");

    const notesHtml = notes.length
      ? notes.map(function (o) {
          return '<div class="res-row" style="display:block"><div><strong>' + esc(o.x.lesson.title) + '</strong><div class="small muted" style="margin-top:4px;white-space:pre-wrap">' + esc(o.n) + '</div></div></div>';
        }).join("")
      : '<p class="muted small">Todavía no escribiste notas. Se guardan por lección.</p>';

    shell(
      '<div class="page-head"><div><span class="eyebrow">Mi progreso</span><h1>Tu avance y tus datos</h1><p>Todo se guarda en este navegador. Podés exportar un respaldo y volver a importarlo en otro equipo.</p></div></div>' +
      '<div class="stat-row">' +
        '<div class="stat"><b>' + p + '%</b><span>curso completado</span></div>' +
        '<div class="stat"><b>' + doneCount() + '</b><span>lecciones completadas</span></div>' +
        '<div class="stat"><b>' + notes.length + '</b><span>lecciones con notas</span></div>' +
        '<div class="stat"><b>' + modules().length + '</b><span>módulos</span></div>' +
      '</div>' +
      '<div class="admin-grid">' +
        '<div class="card"><h2>Avance por módulo</h2>' + modRows + '</div>' +
        '<div class="card"><h2>Respaldo</h2>' +
          '<p class="small muted">Exportá tu progreso, notas y respuestas. El archivo JSON se puede importar en otro navegador o equipo.</p>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">' +
            '<button class="btn btn-primary" id="expBtn">Exportar respaldo</button>' +
            '<button class="btn" id="impBtn">Importar respaldo</button>' +
            '<button class="btn" id="resetBtn" style="color:var(--danger);border-color:#e6cdc7">Borrar todo</button>' +
          '</div>' +
          '<input type="file" id="impFile" accept="application/json" style="display:none">' +
          '<p class="small muted" id="adminMsg" style="margin-top:12px"></p>' +
        '</div>' +
      '</div>' +
      '<div class="card" style="margin-top:16px"><h2>Mis notas</h2><div style="margin-top:10px">' + notesHtml + '</div></div>' +
      '<div class="card" style="margin-top:16px"><h2>Agregar contenido al curso</h2>' +
        '<p class="small muted">El curso se arma con archivos de contenido separados. Para sumar un módulo, creá <code>content/m09.js</code> con la misma estructura que los demás y agregá el <code>&lt;script&gt;</code> en <code>index.html</code>. No hace falta tocar la aplicación.</p>' +
        '<p class="small muted">Estructura de una lección: <code>id</code>, <code>title</code>, <code>duration</code>, <code>type</code>, <code>summary</code>, <code>content</code>, <code>checklist</code>, <code>quiz</code>, <code>exercise</code> y, opcionalmente, <code>diagram</code>.</p>' +
      '</div>'
    );

    document.getElementById("expBtn").addEventListener("click", function () {
      const data = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.indexOf("sf.") === 0) data[k] = read(k, null);
      }
      data.__exported = new Date().toISOString();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "aula-steel-framing-progreso.json";
      document.body.appendChild(a); a.click(); a.remove();
      URL.revokeObjectURL(url);
      document.getElementById("adminMsg").textContent = "Respaldo exportado.";
    });

    document.getElementById("impBtn").addEventListener("click", function () {
      document.getElementById("impFile").click();
    });

    document.getElementById("impFile").addEventListener("change", function (e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () {
        try {
          const data = JSON.parse(reader.result);
          Object.keys(data).forEach(function (k) {
            if (k.indexOf("sf.") === 0) write(k, data[k]);
          });
          document.getElementById("adminMsg").textContent = "Respaldo importado.";
          render();
        } catch (err) {
          document.getElementById("adminMsg").textContent = "El archivo no es válido.";
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("resetBtn").addEventListener("click", function () {
      if (!confirm("¿Borrar progreso, notas y respuestas de este navegador?")) return;
      Object.keys(localStorage).filter(function (k) { return k.indexOf("sf.") === 0; }).forEach(function (k) { localStorage.removeItem(k); });
      state.openModules.clear();
      go("#/inicio");
    });
  }

  /* ---------------- render ---------------- */
  function render() {
    window.scrollTo({ top: 0, behavior: "auto" });
    if (state.view === "curso") viewCurso();
    else if (state.view === "leccion") viewLeccion();
    else if (state.view === "calc") viewCalc();
    else if (state.view === "recursos") viewRecursos();
    else if (state.view === "admin") viewAdmin();
    else if (state.view === "buscar") viewBuscar();
    else viewInicio();
  }

  window.addEventListener("hashchange", function () { parseHash(); render(); });

  if (!location.hash) {
    try { history.replaceState(null, "", "#/inicio"); } catch (e) {}
  }
  parseHash();
  if (state.view === "curso" || state.view === "inicio") {
    state.openModules.add(0);
  }
  render();
})();
