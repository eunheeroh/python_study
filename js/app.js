/* PyStart — 컴퓨팅적사고와 코딩기초 파이썬 학습 웹앱 */
(function () {
  "use strict";

  /* ================= 데이터 등록 ================= */
  const CHAPTERS = [];
  window.registerChapter = (c) => { CHAPTERS.push(c); CHAPTERS.sort((a, b) => a.id - b.id); };
  const chById = (id) => CHAPTERS.find((c) => c.id === Number(id));

  /* ================= 저장소 ================= */
  const KEY = "pystart_v1";
  const blank = () => ({ name: "", sid: "", dept: "", read: {}, quiz: {}, predict: {}, coding: {}, playground: "", last: null, bank: { history: [], wrong: {}, current: null } });
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { S = blank(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { console.warn(e); } };
  const ns = (obj, k) => (obj[k] = obj[k] || {});

  /* ================= 유틸 ================= */
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // 인라인 마크업: `code`, **굵게**, *기울임*, 줄바꿈, "- " 글머리
  function md(s) {
    const parts = String(s ?? "").split(/(`[^`]*`)/g);
    let html = parts.map((p) => {
      if (p.startsWith("`") && p.endsWith("`") && p.length > 1) return `<code>${esc(p.slice(1, -1))}</code>`;
      return esc(p).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, "$1<i>$2</i>");
    }).join("");
    if (html.includes("\n")) {
      const lines = html.split("\n");
      let out = "", inList = false;
      for (const l of lines) {
        const m = l.match(/^\s*[-•]\s+(.*)$/);
        if (m) { if (!inList) { out += "<ul>"; inList = true; } out += `<li>${m[1]}</li>`; }
        else { if (inList) { out += "</ul>"; inList = false; } out += (out && !out.endsWith("</ul>") ? "<br>" : "") + l; }
      }
      if (inList) out += "</ul>";
      html = out;
    }
    return html;
  }
  const norm = (s) => String(s ?? "").replace(/\r/g, "").split("\n").map((l) => l.replace(/\s+$/, "")).join("\n").replace(/^\n+|\n+$/g, "");
  const stars = (n) => "★".repeat(n) + "☆".repeat(Math.max(0, 3 - n));
  let toastTimer;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ================= 파이썬 하이라이터 ================= */
  const KW = "False|None|True|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield";
  const BI = "print|input|int|float|str|len|range|type|list|tuple|dict|set|sum|min|max|abs|round|sorted|enumerate|zip|bool|map|filter|open|chr|ord|isinstance|reversed|any|all|format";
  const TOK = new RegExp(
    `(#[^\\n]*)|((?:[rRbBfFuU]{1,2})?(?:"""[\\s\\S]*?"""|'''[\\s\\S]*?'''|"(?:\\\\.|[^"\\\\\\n])*"?|'(?:\\\\.|[^'\\\\\\n])*'?))|\\b(\\d+(?:\\.\\d+)?)\\b|\\b(${KW})\\b|\\b(${BI})\\b(?=\\s*\\()|(?<=\\bdef\\s+)([A-Za-z_]\\w*)`, "g");
  function highlight(code) {
    let out = "", last = 0, m;
    TOK.lastIndex = 0;
    while ((m = TOK.exec(code))) {
      if (m[0] === "") { TOK.lastIndex++; continue; }
      out += esc(code.slice(last, m.index));
      const cls = m[1] ? "com" : m[2] ? "str" : m[3] ? "num" : m[4] ? "kw" : m[5] ? "bi" : "def";
      out += `<span class="tok-${cls}">${esc(m[0])}</span>`;
      last = m.index + m[0].length;
    }
    return out + esc(code.slice(last));
  }

  /* ================= 오류 메시지 한글 도움말 ================= */
  const ERR_HELP = {
    SyntaxError: "문법 오류입니다. 콜론(:) 빠짐, 괄호·따옴표 짝, 오타를 확인하세요.",
    IndentationError: "들여쓰기 오류입니다. if/for/while/def 다음 줄은 같은 칸(보통 4칸)만큼 들여써야 합니다.",
    TabError: "탭과 스페이스가 섞여 있습니다. 들여쓰기는 스페이스 4칸으로 통일하세요.",
    NameError: "정의되지 않은 이름을 사용했습니다. 변수/함수 이름 오타, 또는 값을 넣기 전에 사용했는지 확인하세요.",
    TypeError: "자료형이 맞지 않습니다. 예: 문자열과 숫자를 + 할 수 없습니다. int()/str()로 변환해 보세요.",
    ValueError: "값의 형태가 잘못되었습니다. 예: int(\"3.5\")나 int(\"abc\")는 변환할 수 없습니다.",
    ZeroDivisionError: "0으로 나눌 수 없습니다.",
    IndexError: "인덱스 범위를 벗어났습니다. 리스트/문자열의 길이를 확인하세요 (인덱스는 0부터 시작).",
    KeyError: "딕셔너리에 없는 키를 사용했습니다. get()을 사용하거나 키가 있는지(in) 먼저 확인하세요.",
    AttributeError: "해당 자료형에 없는 기능(메서드)을 사용했습니다. 철자와 자료형을 확인하세요.",
    EOFError: "input()이 읽을 입력값이 부족합니다. 코드 아래 '입력값' 칸에 값을 한 줄에 하나씩 더 적어 주세요.",
    ModuleNotFoundError: "이 모듈은 브라우저 환경에서 사용할 수 없습니다. (예: winsound, turtle 등은 IDLE에서 실습하세요)",
    Timeout: "무한 반복에 빠졌을 수 있습니다. while 조건이 언젠가 거짓이 되는지, break가 실행되는지 확인하세요.",
    LoadError: "인터넷 연결 후 새로고침해 주세요."
  };
  function renderResult(outEl, r) {
    let html = r.out ? esc(r.out) : "";
    if (!r.ok) {
      const where = r.line ? `${r.line}번째 줄 · ` : "";
      html += `${html && !html.endsWith("\n") ? "\n" : ""}<span class="err">⚠ ${where}${esc(r.type)}${r.msg ? ": " + esc(r.msg) : ""}</span>`;
      const help = ERR_HELP[r.type];
      if (help) html += `<span class="hint">💡 ${esc(help)}</span>`;
    }
    if (!html) html = `<span class="ph">(출력 없음)</span>`;
    outEl.innerHTML = html;
  }

  /* ================= 코드 에디터 컴포넌트 ================= */
  // 하이라이트된 <pre> 위에 투명 textarea를 겹친 가벼운 에디터
  function mountEditor(host, { code = "", readonly = false, onChange, onRun, minLines = 3, plain = false } = {}) {
    host.innerHTML = `<div class="editor ${readonly ? "readonly" : ""}"><div class="gutter"></div><div class="area"><pre aria-hidden="true"></pre><textarea class="code" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="코드 입력"></textarea></div></div>`;
    const ed = host.firstChild, gutter = $(".gutter", ed), pre = $("pre", ed), ta = $("textarea", ed);
    ta.value = code;
    function sync() {
      const v = ta.value;
      pre.innerHTML = (plain ? esc(v) : highlight(v)) + "\n";
      const n = Math.max(minLines, v.split("\n").length);
      gutter.textContent = Array.from({ length: n }, (_, i) => i + 1).join("\n");
    }
    sync();
    ta.addEventListener("input", () => { sync(); onChange && onChange(ta.value); });
    ta.addEventListener("keydown", (e) => {
      const { selectionStart: s, selectionEnd: en, value: v } = ta;
      const put = (text, selS, selE) => { ta.setRangeText(text, s, en, "end"); if (selS != null) ta.setSelectionRange(selS, selE ?? selS); ta.dispatchEvent(new Event("input")); };
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); onRun && onRun(); return; }
      if (e.key === "Tab") {
        e.preventDefault();
        const ls = v.lastIndexOf("\n", s - 1) + 1;
        if (e.shiftKey) {
          const lineEnd = v.indexOf("\n", en); const le = lineEnd < 0 ? v.length : lineEnd;
          const block = v.slice(ls, le).split("\n").map((l) => l.replace(/^ {1,4}/, "")).join("\n");
          ta.setRangeText(block, ls, le, "select"); ta.dispatchEvent(new Event("input"));
        } else if (s !== en && v.slice(s, en).includes("\n")) {
          const lineEnd = v.indexOf("\n", en); const le = lineEnd < 0 ? v.length : lineEnd;
          const block = v.slice(ls, le).split("\n").map((l) => "    " + l).join("\n");
          ta.setRangeText(block, ls, le, "select"); ta.dispatchEvent(new Event("input"));
        } else put("    ");
      } else if (e.key === "Enter") {
        e.preventDefault();
        const ls = v.lastIndexOf("\n", s - 1) + 1;
        const line = v.slice(ls, s);
        let ind = line.match(/^ */)[0];
        if (/:\s*(#.*)?$/.test(line)) ind += "    ";
        put("\n" + ind);
      } else if (e.key === "Backspace" && s === en) {
        const ls = v.lastIndexOf("\n", s - 1) + 1;
        const before = v.slice(ls, s);
        if (before.length && /^ +$/.test(before)) {
          e.preventDefault();
          const del = before.length % 4 || 4;
          ta.setRangeText("", s - del, s, "end"); ta.dispatchEvent(new Event("input"));
        }
      }
    });
    const area = $(".area", ed);
    // textarea 높이를 내용에 맞추기 (스크롤은 area가 담당)
    const fit = () => { ta.style.height = "0px"; ta.style.width = "0px"; ta.style.height = Math.max(pre.scrollHeight, ta.scrollHeight) + "px"; ta.style.width = Math.max(area.clientWidth, pre.scrollWidth) + "px"; };
    ta.addEventListener("input", fit);
    requestAnimationFrame(fit);
    return { get value() { return ta.value; }, set value(x) { ta.value = x; sync(); fit(); }, focus: () => ta.focus(), ta };
  }

  /* 실행 가능한 코드 박스 (개념 예제·실습장 공용) */
  function codeBox(host, { code, stdin, output, note, title = "Python", editable = true, persistKey }) {
    const hasInput = stdin != null || /\binput\s*\(/.test(code);
    host.innerHTML = `
      <div class="codebox">
        <div class="bar"><span class="dots"><i></i><i></i><i></i></span><span>${esc(title)}</span><span class="spacer"></span>
          <button class="btn sm reset" title="원래 코드로">↺ 되돌리기</button>
          <button class="btn sm run">▶ 실행</button></div>
        <div class="ed"></div>
        <div class="io">
          ${hasInput ? `<div class="stdin-wrap"><label>⌨ 입력값 (input()에 한 줄씩 차례로 들어갑니다)</label><textarea class="stdin" rows="${Math.min(4, Math.max(1, (stdin || "").split("\n").length))}"></textarea></div>` : ""}
          <pre class="output"><span class="ph">▶ 실행 버튼(또는 Ctrl+Enter)을 눌러 결과를 확인하세요.</span></pre>
        </div>
        ${output != null ? `<div class="expected">📘 교재 실행 결과<pre>${esc(output)}</pre></div>` : ""}
        ${note && note.length ? `<div class="notes">${note.map((n) => `<div>${md(n)}</div>`).join("")}</div>` : ""}
      </div>`;
    const editor = mountEditor($(".ed", host), { code, readonly: !editable, onRun: () => run() });
    const outEl = $(".output", host), stdinEl = $(".stdin", host), runBtn = $(".run", host);
    if (stdinEl) stdinEl.value = stdin || "";
    async function run() {
      runBtn.disabled = true; runBtn.textContent = "⏳ 실행 중";
      outEl.innerHTML = Py.status === "ready" ? `<span class="ph">실행 중...</span>` : `<span class="sys">파이썬을 준비하는 중입니다... (처음 한 번만 10초 정도 걸려요)</span>`;
      let first = true;
      const r = await Py.run(editor.value, { stdin: stdinEl ? stdinEl.value : "", onOut: (t) => { if (first) { outEl.textContent = ""; first = false; } outEl.textContent += t; } });
      renderResult(outEl, r);
      runBtn.disabled = false; runBtn.textContent = "▶ 실행";
      if (persistKey) { S[persistKey] = editor.value; save(); }
    }
    runBtn.onclick = run;
    $(".reset", host).onclick = () => { editor.value = code; if (stdinEl) stdinEl.value = stdin || ""; outEl.innerHTML = `<span class="ph">원래 코드로 되돌렸습니다.</span>`; };
    return { editor, run };
  }

  /* ================= 진도 계산 ================= */
  function chStats(ch) {
    const read = (S.read[ch.id] || []).length;
    const q = S.quiz[ch.id] || {}, p = S.predict[ch.id] || {};
    const qv = Object.entries(q).filter(([i]) => Number(i) < ch.quiz.length).map(([, v]) => v);
    const quizDone = qv.length, quizOk = qv.filter((x) => x.correct).length;
    const predOk = Object.entries(p).filter(([i, x]) => Number(i) < ch.predict.length && x.correct).length;
    const codeOk = ch.coding.filter((c) => S.coding[c.id]?.passed).length;
    const total = ch.sections.length + ch.quiz.length + ch.predict.length + ch.coding.length;
    const done = read + quizDone + predOk + codeOk;
    return { read, quizDone, quizOk, predOk, codeOk, total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  }
  function allStats() {
    let total = 0, done = 0, quizOk = 0, quizN = 0, codeOk = 0, codeN = 0;
    CHAPTERS.forEach((c) => { const s = chStats(c); total += s.total; done += s.done; quizOk += s.quizOk; quizN += c.quiz.length; codeOk += s.codeOk; codeN += c.coding.length; });
    return { pct: total ? Math.round((done / total) * 100) : 0, quizOk, quizN, codeOk, codeN };
  }

  /* ================= 레이아웃 ================= */
  const app = () => $("#app");
  function sidebar(activeId) {
    return `<aside class="sidebar" id="sidebar">
      <h4>목차</h4>
      ${CHAPTERS.map((c) => { const s = chStats(c); return `
        <a class="side-item ${c.id === activeId ? "active" : ""}" href="#/ch/${c.id}">
          <span class="num">${String(c.id).padStart(2, "0")}</span>
          <span class="label">${esc(c.short)}</span>
          <span class="pct ${s.pct === 100 ? "done" : ""}">${s.pct === 100 ? "✓" : s.pct + "%"}</span>
        </a>`; }).join("")}
      <div class="side-sep"></div>
      <a class="side-item" href="#/playground"><span class="num">▶</span><span class="label">자유 실습장</span></a>
      <a class="side-item" href="#/review"><span class="num">✎</span><span class="label">오답 노트</span></a>
      <a class="side-item" href="#/report"><span class="num">≡</span><span class="label">학습 리포트</span></a>
      <a class="side-item ${activeId === "bank" ? "active" : ""}" href="#/bank"><span class="num">Q</span><span class="label">문제은행</span></a>
    </aside>`;
  }
  function page(activeId, inner, wide) {
    app().innerHTML = `<div class="layout">${sidebar(activeId)}<main class="main ${wide ? "wide" : ""}" id="main">${inner}
      <div class="footer">컴퓨팅적사고와 코딩기초 With Python<br>© ${new Date().getFullYear()} roheunhee. All rights reserved. · 무단 복제 및 배포를 금지합니다.</div></main></div>`;
    $("#sidebar").classList.remove("open");
  }
  function setNav(name) { $$(".nav a").forEach((a) => a.classList.toggle("active", a.dataset.nav === name)); $(".nav").classList.remove("open"); }

  /* 장별 카테고리 태그 (디자인 시스템의 카테고리 색상은 이 태그에만 사용) */
  const CATS = { 1: ["setup", "개발 환경"], 2: ["basic", "기초 문법"], 3: ["basic", "기초 문법"], 4: ["flow", "제어 구조"], 5: ["flow", "제어 구조"], 6: ["flow", "제어 구조"], 7: ["data", "자료 구조"], 8: ["func", "함수"], 9: ["data", "자료 구조"] };
  const catOf = (id) => { const c = CATS[id] || ["basic", "파이썬"]; return { key: c[0], label: c[1] }; };

  /* ================= 홈 ================= */
  function viewHome() {
    setNav("home");
    const st = allStats();
    const last = S.last && chById(S.last.ch);
    const hello = S.name ? `${esc(S.name)}님, 반가워요! 👋` : "파이썬, 오늘 한 걸음씩 시작해요 👋";
    page(null, `
      <section class="hero">
        <div class="hero-text">
          <div class="eyebrow">컴퓨팅적사고와 코딩기초 · 교양필수</div>
          <div class="hello">${hello}</div>
          <h1>교재로 배우고, 바로 실행하고,<br>문제로 확인하는 파이썬</h1>
          <p>설치 없이 브라우저에서 바로 파이썬 코드를 실행할 수 있어요. 각 장의 개념을 읽고 예제를 돌려 본 뒤, 연습문제와 코딩 실습으로 실력을 확인하세요.</p>
          <div class="row">
            ${last ? `<a class="btn primary" href="#/ch/${last.id}/${S.last.tab || "learn"}">▶ 이어서 학습하기 · Ch.${last.id} ${esc(last.short)}</a>` : `<a class="btn primary" href="#/ch/${CHAPTERS[0]?.id || 1}">▶ 첫 장부터 시작하기</a>`}
            <a class="btn on-dark" href="#/playground">자유 실습장 열기</a>
          </div>
          <div class="stats">
            <div class="stat"><b>${st.pct}%</b><span>전체 진도</span></div>
            <div class="stat"><b>${st.quizOk}<small>/${st.quizN}</small></b><span>객관식 정답</span></div>
            <div class="stat"><b>${st.codeOk}<small>/${st.codeN}</small></b><span>코딩 문제 통과</span></div>
          </div>
          <div class="progress"><i style="width:${st.pct}%"></i></div>
        </div>
        <div class="mockup" aria-hidden="true">
          <div class="mockup-bar"><span class="dots"><i></i><i></i><i></i></span><span>hello.py</span></div>
          <pre>${highlight(`# 나의 첫 파이썬 프로그램\nname = input("이름: ")\nfor i in range(3):\n    print(f"{i + 1}. 안녕, {name}!")`)}</pre>
          <div class="mockup-out"><span class="prompt">$</span> python hello.py<br>이름: 파이썬<br>1. 안녕, 파이썬!<br>2. 안녕, 파이썬!<br>3. 안녕, 파이썬!</div>
        </div>
      </section>

      <div class="section-title"><h2>학습 방법</h2><span class="muted">각 장은 4단계로 구성되어 있어요</span></div>
      <div class="steps">
        <div class="step"><div class="ico" style="background:var(--blue-soft)">📖</div><h3>1. 개념 학습</h3><p>교재 핵심 내용을 읽고 예제 코드를 직접 실행·수정해 봅니다.</p></div>
        <div class="step"><div class="ico" style="background:var(--green-soft)">✅</div><h3>2. 객관식 문제</h3><p>교재 연습문제와 추가 문제를 풀고 즉시 해설을 확인합니다.</p></div>
        <div class="step"><div class="ico" style="background:var(--yellow-soft)">🔍</div><h3>3. 출력 예측</h3><p>코드를 눈으로 읽고 실행 결과를 직접 써 봅니다.</p></div>
        <div class="step"><div class="ico" style="background:var(--red-soft)">💻</div><h3>4. 코딩 실습</h3><p>직접 프로그램을 작성하고 자동 채점으로 확인합니다.</p></div>
      </div>

      <div class="section-title"><h2>챕터 목록</h2><span class="muted">${CHAPTERS.length}개 장</span></div>
      <div class="ch-grid">
        ${CHAPTERS.map((c) => { const s = chStats(c); return `
          <a class="ch-card" href="#/ch/${c.id}">
            <div class="top"><span class="cat cat-${catOf(c.id).key}">${catOf(c.id).label}</span><span class="ch-no">CHAPTER ${String(c.id).padStart(2, "0")}</span></div>
            <h3>${esc(c.title)}</h3>
            <p>${esc(c.summary)}</p>
            <div class="meta"><span class="tag">개념 ${c.sections.length}</span>${c.quiz.length ? `<span class="tag">객관식 ${c.quiz.length}</span>` : ""}${c.predict.length ? `<span class="tag">출력예측 ${c.predict.length}</span>` : ""}${c.coding.length ? `<span class="tag">코딩 ${c.coding.length}</span>` : ""}</div>
            <div class="foot"><div class="progress ${s.pct === 100 ? "green" : ""}"><i style="width:${s.pct}%"></i></div><b>${s.pct}%</b></div>
          </a>`; }).join("")}
      </div>`);
  }

  /* ================= 챕터 ================= */
  const TABS = [["learn", "📖 개념 학습"], ["quiz", "✅ 객관식"], ["predict", "🔍 출력 예측"], ["coding", "💻 코딩 실습"]];
  function viewChapter(id, tab = "learn", sub) {
    const ch = chById(id);
    if (!ch) return viewHome();
    const tabs = TABS.filter(([k]) => k === "learn" || (k === "quiz" ? ch.quiz : k === "predict" ? ch.predict : ch.coding).length);
    if (!tabs.some((t) => t[0] === tab)) tab = "learn";
    setNav("");
    S.last = { ch: ch.id, tab }; save();
    const s = chStats(ch);
    const counts = { learn: `${s.read}/${ch.sections.length}`, quiz: `${s.quizDone}/${ch.quiz.length}`, predict: `${s.predOk}/${ch.predict.length}`, coding: `${s.codeOk}/${ch.coding.length}` };
    const idx = CHAPTERS.indexOf(ch);
    const prev = CHAPTERS[idx - 1], next = CHAPTERS[idx + 1];
    page(ch.id, `
      <section class="ch-head">
        <div class="eyebrow">CHAPTER ${String(ch.id).padStart(2, "0")}</div>
        <h1>${esc(ch.title)}</h1>
        <p>${esc(ch.summary)}</p>
        <div class="prog-line"><div class="progress"><i style="width:${s.pct}%"></i></div><span>이 장 진도 <b>${s.pct}%</b></span></div>
        <nav class="tabs">${tabs.map(([k, l]) => `<a href="#/ch/${ch.id}/${k}" class="${k === tab ? "active" : ""}">${l} <span class="cnt" data-k="${k}">${counts[k]}</span></a>`).join("")}</nav>
      </section>
      <div id="tab"></div>
      <div class="row no-print" style="margin-top:26px">
        ${prev ? `<a class="btn" href="#/ch/${prev.id}">← Ch.${prev.id} ${esc(prev.short)}</a>` : ""}
        <span class="spacer"></span>
        ${next ? `<a class="btn primary" href="#/ch/${next.id}">Ch.${next.id} ${esc(next.short)} →</a>` : ""}
      </div>`, tab === "coding");
    const host = $("#tab");
    ({ learn: tabLearn, quiz: tabQuiz, predict: tabPredict, coding: tabCoding })[tab](ch, host, sub);
  }
  const refreshCounts = (ch) => {
    const s = chStats(ch);
    const vals = { learn: `${s.read}/${ch.sections.length}`, quiz: `${s.quizDone}/${ch.quiz.length}`, predict: `${s.predOk}/${ch.predict.length}`, coding: `${s.codeOk}/${ch.coding.length}` };
    $$(".tabs .cnt").forEach((el) => (el.textContent = vals[el.dataset.k]));
    const bar = $(".ch-head .progress i"); if (bar) bar.style.width = s.pct + "%";
    const pb = $(".ch-head .prog-line b"); if (pb) pb.textContent = s.pct + "%";
    const side = $(`.side-item[href="#/ch/${ch.id}"] .pct`);
    if (side) { side.textContent = s.pct === 100 ? "✓" : s.pct + "%"; side.classList.toggle("done", s.pct === 100); }
  };

  /* ---------- 개념 학습 ---------- */
  function tabLearn(ch, host) {
    const read = new Set(S.read[ch.id] || []);
    host.innerHTML = `
      <div class="card objectives">
        <div><h3 style="margin:0 0 8px">🎯 학습 목표</h3><ol>${ch.objectives.map((o) => `<li>${md(o)}</li>`).join("")}</ol></div>
        <div><h3 style="margin:0 0 8px">🔑 핵심 키워드</h3><div class="kw">${(ch.keywords || []).map((k) => `<span>${esc(k)}</span>`).join("")}</div></div>
      </div>
      <div class="toc">${ch.sections.map((s, i) => `<a href="javascript:void 0" data-go="${i}" class="${read.has(i) ? "done" : ""}">${read.has(i) ? "✓ " : ""}${esc(s.title)}</a>`).join("")}</div>
      ${ch.sections.map((s, i) => `
        <section class="card lesson" id="sec-${i}">
          <h2>${esc(s.title)} ${read.has(i) ? `<span class="tag green">완료</span>` : ""}</h2>
          ${s.blocks.map((b, bi) => block(b, `${i}-${bi}`)).join("")}
          <div class="section-done no-print"><button class="btn ${read.has(i) ? "" : "primary"}" data-done="${i}">${read.has(i) ? "✓ 학습 완료됨 (취소)" : "✓ 이 내용을 이해했어요"}</button></div>
        </section>`).join("")}
      <section class="card summary-card"><h2 style="margin:0 0 10px;font-size:19px">📌 핵심 정리</h2><ul>${ch.summaryPoints.map((p) => `<li>${md(p)}</li>`).join("")}</ul>
        <div class="row" style="margin-top:14px">${ch.quiz.length ? `<a class="btn primary" href="#/ch/${ch.id}/quiz">객관식 문제 풀러 가기 →</a>` : CHAPTERS[CHAPTERS.indexOf(ch) + 1] ? `<a class="btn primary" href="#/ch/${CHAPTERS[CHAPTERS.indexOf(ch) + 1].id}">다음 장으로 →</a>` : ""}</div></section>`;
    // 코드 블록 마운트
    ch.sections.forEach((s, i) => s.blocks.forEach((b, bi) => {
      if (b.t !== "code") return;
      const el = $(`[data-code="${i}-${bi}"]`, host);
      if (b.noCheck) {
        el.innerHTML = `<div class="codebox"><div class="bar"><span class="dots"><i></i><i></i><i></i></span><span>${esc(b.label || "Python · 읽기 전용 예시 (IDLE에서 실습하세요)")}</span></div><div class="ed"></div>${b.output != null ? `<div class="expected">${b.label ? "🖥 실행 화면" : "📘 교재 실행 결과"}<pre>${esc(b.output)}</pre></div>` : ""}${b.note?.length ? `<div class="notes">${b.note.map((n) => `<div>${md(n)}</div>`).join("")}</div>` : ""}</div>`;
        mountEditor($(".ed", el), { code: b.code, readonly: true, minLines: 1, plain: !!b.plain });
      } else codeBox(el, { code: b.code, stdin: b.stdin, output: b.output, note: b.note });
    }));
    $$("[data-go]", host).forEach((a) => (a.onclick = () => $(`#sec-${a.dataset.go}`).scrollIntoView({ behavior: "smooth", block: "start" })));
    $$("[data-done]", host).forEach((btn) => (btn.onclick = () => {
      const i = Number(btn.dataset.done);
      const arr = new Set(S.read[ch.id] || []);
      if (arr.has(i)) arr.delete(i); else { arr.add(i); toast("학습 완료! 잘하고 있어요 👍"); }
      S.read[ch.id] = [...arr]; save();
      const y = window.scrollY; tabLearn(ch, host); window.scrollTo(0, y); refreshCounts(ch);
    }));
  }
  function block(b, key) {
    switch (b.t) {
      case "p": return `<p>${md(b.text)}</p>`;
      case "h": return `<h3>${md(b.text)}</h3>`;
      case "tip": return `<div class="callout tip"><span class="ci">TIP</span><div>${md(b.text)}</div></div>`;
      case "warn": return `<div class="callout warn"><span class="ci">주의</span><div>${md(b.text)}</div></div>`;
      case "list": return `<ul>${b.items.map((x) => `<li>${md(x)}</li>`).join("")}</ul>`;
      case "table": return `<div style="overflow-x:auto"><table class="tbl"><thead><tr>${b.head.map((h) => `<th>${md(h)}</th>`).join("")}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      case "code": return `<div data-code="${key}"></div>`;
      default: return "";
    }
  }

  /* ---------- 객관식 ---------- */
  const CIRCLED = ["①", "②", "③", "④", "⑤", "⑥"];
  function tabQuiz(ch, host) {
    const rec = ns(S.quiz, ch.id);
    const done = Object.keys(rec).length, ok = Object.values(rec).filter((x) => x.correct).length;
    host.innerHTML = `
      <div class="scorebar">
        <div><div class="muted" style="font-size:13px">정답 / 푼 문제 / 전체</div><div class="big">${ok} <span class="muted" style="font-size:16px">/ ${done} / ${ch.quiz.length}</span></div></div>
        <div class="progress green"><i style="width:${(ok / ch.quiz.length) * 100}%"></i></div>
        <button class="btn sm" id="qreset">↺ 다시 풀기</button>
      </div>
      ${ch.quiz.map((q, i) => {
        const r = rec[i];
        return `<div class="card q-card ${r ? (r.correct ? "correct" : "wrong") : ""}" id="q-${i}">
          <div class="q-head"><span class="q-num">${i + 1}</span><span class="tag ${q.source === "교재" ? "blue" : "yellow"}">${q.source === "교재" ? "교재 연습문제" : "추가 문제"}</span>${r ? `<span class="tag ${r.correct ? "green" : "red"}">${r.correct ? "정답" : "오답"}</span>` : ""}</div>
          <p class="q-text">${md(q.q)}</p>
          ${q.code ? `<pre class="static">${highlight(q.code)}</pre>` : ""}
          <div class="opts">${q.options.map((o, oi) => {
            let cls = "";
            if (r) { if (oi === q.answer) cls = "is-answer"; else if (oi === r.chosen) cls = "is-wrong"; }
            return `<button class="opt ${cls}" data-q="${i}" data-o="${oi}" ${r ? "disabled" : ""}><span class="mark">${oi + 1}</span><span>${md(o)}</span></button>`;
          }).join("")}</div>
          ${r ? `<div class="explain ${r.correct ? "ok" : "no"}"><b class="res">${r.correct ? "⭕ 정답입니다!" : `❌ 오답입니다. 정답은 ${q.answer + 1}번입니다.`}</b>${md(q.explain)}</div>` : ""}
        </div>`;
      }).join("")}
      <div class="row"><a class="btn primary" href="#/ch/${ch.id}/predict">출력 예측 문제로 →</a></div>`;
    $$(".opt", host).forEach((b) => (b.onclick = () => {
      const i = Number(b.dataset.q), o = Number(b.dataset.o);
      rec[i] = { chosen: o, correct: o === ch.quiz[i].answer }; save();
      toast(rec[i].correct ? "⭕ 정답!" : "❌ 아쉬워요. 해설을 확인해 보세요");
      const y = window.scrollY; tabQuiz(ch, host); window.scrollTo(0, y); refreshCounts(ch);
    }));
    $("#qreset", host).onclick = () => { if (confirm("이 장의 객관식 기록을 지우고 다시 풀까요?")) { S.quiz[ch.id] = {}; save(); tabQuiz(ch, host); refreshCounts(ch); } };
  }

  /* ---------- 출력 예측 ---------- */
  function tabPredict(ch, host) {
    const rec = ns(S.predict, ch.id);
    const ok = Object.values(rec).filter((x) => x.correct).length;
    host.innerHTML = `
      <div class="scorebar">
        <div><div class="muted" style="font-size:13px">맞힌 문제</div><div class="big">${ok} <span class="muted" style="font-size:16px">/ ${ch.predict.length}</span></div></div>
        <div class="progress green"><i style="width:${(ok / ch.predict.length) * 100}%"></i></div>
        <span class="muted" style="font-size:13px">코드를 <b>실행하지 않고</b> 결과를 예측해 적어 보세요. 줄 끝 공백은 무시합니다.</span>
      </div>
      ${ch.predict.map((p, i) => {
        const r = rec[i] || {};
        const state = r.correct ? "correct" : r.tried ? "wrong" : "";
        return `<div class="card q-card ${state}" id="p-${i}">
          <div class="q-head"><span class="q-num">${i + 1}</span>${r.correct ? `<span class="tag green">정답</span>` : r.revealed ? `<span class="tag red">정답 확인함</span>` : r.tried ? `<span class="tag red">다시 도전</span>` : ""}</div>
          <p class="q-text">${md(p.q)}</p>
          <pre class="static">${highlight(p.code)}</pre>
          ${p.stdin ? `<p class="muted" style="font-size:14px">입력값: <code class="inline-code">${esc(p.stdin).replace(/\n/g, " ⏎ ")}</code></p>` : ""}
          <textarea class="answer" data-i="${i}" placeholder="실행 결과를 그대로 적으세요 (여러 줄 가능)" ${r.correct ? "disabled" : ""}>${esc(r.answer || "")}</textarea>
          <div class="row" style="margin-top:10px">
            ${r.correct ? "" : `<button class="btn primary sm" data-check="${i}">제출하기</button>`}
            ${!r.correct && r.tried ? `<button class="btn sm" data-reveal="${i}">정답 보기</button>` : ""}
            <button class="btn sm" data-try="${i}">▶ 직접 실행해 보기</button>
          </div>
          <div class="try-host" id="try-${i}"></div>
          ${r.correct || r.revealed ? `<div class="explain ${r.correct ? "ok" : "no"}"><b class="res">${r.correct ? "⭕ 정답입니다!" : "정답"}</b>${r.correct ? "" : `<pre style="margin:6px 0;font-family:var(--mono);background:#fff;padding:8px 10px;border-radius:8px">${esc(p.answer)}</pre>`}${md(p.explain)}</div>`
            : r.tried ? `<div class="explain no"><b class="res">❌ 결과가 다릅니다. 한 줄씩 다시 따라가 보세요!</b>공백·줄바꿈·따옴표 유무까지 정확히 적어야 합니다.</div>` : ""}
        </div>`;
      }).join("")}
      <div class="row"><a class="btn primary" href="#/ch/${ch.id}/coding">코딩 실습으로 →</a></div>`;
    const rerender = () => { const y = window.scrollY; tabPredict(ch, host); window.scrollTo(0, y); refreshCounts(ch); };
    $$("textarea.answer", host).forEach((t) => (t.oninput = () => { ns(rec, t.dataset.i); rec[t.dataset.i].answer = t.value; save(); }));
    $$("[data-check]", host).forEach((b) => (b.onclick = () => {
      const i = b.dataset.check, ans = $(`textarea[data-i="${i}"]`, host).value;
      if (!ans.trim()) return toast("답을 먼저 적어 주세요");
      const correct = norm(ans) === norm(ch.predict[i].answer);
      rec[i] = Object.assign(rec[i] || {}, { answer: ans, tried: true, correct: correct && !(rec[i] && rec[i].revealed) ? true : !!(rec[i] && rec[i].correct) });
      if (correct && rec[i].revealed) toast("정답과 같아요! (정답을 본 뒤라 점수에는 반영되지 않아요)"); else toast(correct ? "⭕ 정답!" : "❌ 다시 생각해 봐요");
      save(); rerender();
    }));
    $$("[data-reveal]", host).forEach((b) => (b.onclick = () => { const i = b.dataset.reveal; rec[i] = Object.assign(rec[i] || {}, { revealed: true }); save(); rerender(); }));
    $$("[data-try]", host).forEach((b) => (b.onclick = () => {
      const i = b.dataset.try, el = $(`#try-${i}`, host);
      if (el.innerHTML) { el.innerHTML = ""; return; }
      codeBox(el, { code: ch.predict[i].code, stdin: ch.predict[i].stdin });
    }));
  }

  /* ---------- 코딩 실습 ---------- */
  function tabCoding(ch, host, sub) {
    let cur = Math.max(0, ch.coding.findIndex((c) => c.id === sub));
    if (sub == null) { const firstUnsolved = ch.coding.findIndex((c) => !S.coding[c.id]?.passed); cur = firstUnsolved < 0 ? 0 : firstUnsolved; }
    const p = ch.coding[cur];
    const rec = S.coding[p.id] = S.coding[p.id] || {};
    host.innerHTML = `
      <div class="coding-layout">
        <div class="prob-list">
          ${ch.coding.map((c, i) => `<button class="prob-item ${i === cur ? "active" : ""} ${S.coding[c.id]?.passed ? "passed" : ""}" data-p="${c.id}">
            <span class="st">${S.coding[c.id]?.passed ? "✓" : i + 1}</span><span class="ttl">${esc(c.title)}</span><span class="stars">${stars(c.level)}</span></button>`).join("")}
        </div>
        <div>
          <div class="card prob-desc">
            <div class="row" style="margin-bottom:4px"><span class="tag blue">문제 ${cur + 1}</span><span class="stars">${stars(p.level)}</span>${rec.passed ? `<span class="tag green">통과 ✓</span>` : ""}</div>
            <h2>${esc(p.title)}</h2>
            <div>${md(p.desc)}</div>
            ${p.inputDesc || p.outputDesc ? `<div class="io-spec"><div><b>입력</b><pre>${md(p.inputDesc || "없음")}</pre></div><div><b>출력</b><pre>${md(p.outputDesc || "")}</pre></div></div>` : ""}
            <div class="examples">${p.tests.slice(0, 2).map((t, i) => `<div class="ex"><b>예시 ${i + 1} · 입력</b><pre>${esc(t.stdin || "(없음)")}</pre></div><div class="ex"><b>예시 ${i + 1} · 출력</b><pre>${esc(t.expected)}</pre></div>`).join("")}</div>
          </div>
          <div id="cbox"></div>
          <div class="row no-print" style="margin-top:10px">
            <button class="btn primary" id="grade">🧪 채점하기 (테스트 ${p.tests.length}개)</button>
            <button class="btn" id="hint">💡 힌트</button>
            <button class="btn" id="sol">📗 모범 답안</button>
            <span class="spacer"></span>
            <button class="btn ghost sm" id="reset">↺ 처음 코드로</button>
          </div>
          <div id="hintbox"></div>
          <div id="results">${rec.passed ? `<div class="banner-pass">🎉 이미 통과한 문제입니다. 다른 방법으로도 풀어 보세요!</div>` : ""}</div>
          <div id="solbox"></div>
        </div>
      </div>`;
    const box = codeBox($("#cbox", host), { code: rec.code ?? p.starter, stdin: p.tests[0]?.stdin || "", title: `${p.id}.py · 내 코드` });
    box.editor.ta.addEventListener("input", () => { rec.code = box.editor.value; save(); });
    // 되돌리기 버튼은 '내 코드' 기준이 아니라 시작 코드로
    $(".codebox .reset", host).style.display = "none";
    $$(".prob-item", host).forEach((b) => (b.onclick = () => { location.hash = `#/ch/${ch.id}/coding/${b.dataset.p}`; }));
    $("#reset", host).onclick = () => { if (confirm("작성한 코드를 지우고 시작 코드로 되돌릴까요?")) { box.editor.value = p.starter; rec.code = p.starter; save(); } };
    $("#hint", host).onclick = () => { const h = $("#hintbox", host); h.innerHTML = h.innerHTML ? "" : `<div class="hintbox">💡 ${md(p.hint)}</div>`; };
    $("#sol", host).onclick = () => {
      const sb = $("#solbox", host);
      if (sb.innerHTML) { sb.innerHTML = ""; return; }
      if (!rec.passed && !rec.attempts) { if (!confirm("아직 한 번도 채점하지 않았어요. 스스로 먼저 도전해 보는 것을 추천해요!\n그래도 모범 답안을 볼까요?")) return; }
      sb.innerHTML = `<div class="card" style="margin-top:12px"><h3 style="margin:0 0 8px">📗 모범 답안</h3><p class="muted" style="margin:0 0 6px;font-size:14px">정답은 여러 가지일 수 있어요. 내 코드와 비교해 보세요.</p><pre class="static" style="background:var(--code-bg);color:var(--code-text);padding:12px 16px;border-radius:10px;overflow-x:auto;font-size:14px">${highlight(p.solution)}</pre></div>`;
    };
    $("#grade", host).onclick = async () => {
      const btn = $("#grade", host), res = $("#results", host);
      btn.disabled = true; btn.textContent = "⏳ 채점 중...";
      res.innerHTML = Py.status === "ready" ? "" : `<div class="hintbox">파이썬을 준비하는 중입니다... (처음 한 번만 10초 정도 걸려요)</div>`;
      const code = box.editor.value;
      const results = [];
      for (const t of p.tests) {
        const r = await Py.run(code, { stdin: t.stdin, echo: false, timeout: 5000 });
        results.push({ t, r, pass: r.ok && norm(r.out) === norm(t.expected) });
      }
      const passN = results.filter((x) => x.pass).length, all = passN === results.length;
      rec.attempts = (rec.attempts || 0) + 1;
      if (all && !rec.passed) { rec.passed = true; rec.passedAt = new Date().toISOString(); }
      rec.code = code; save();
      res.innerHTML = `
        ${all ? `<div class="banner-pass">🎉 모든 테스트 통과! 훌륭해요. (${passN}/${results.length})</div>` : `<div class="banner-fail">${passN}/${results.length}개 통과 — 틀린 테스트의 기대 출력과 내 출력을 비교해 보세요.</div>`}
        <div class="results">${results.map((x, i) => `
          <div class="result ${x.pass ? "pass" : "fail"}"><div class="rh">${x.pass ? "✓" : "✗"} 테스트 ${i + 1}</div>
          ${x.pass ? "" : `<div class="rb"><div><b>입력</b><pre>${esc(x.t.stdin || "(없음)")}</pre></div><div><b>기대 출력</b><pre>${esc(x.t.expected)}</pre></div><div><b>내 출력</b><pre>${esc(x.r.out || "")}${x.r.ok ? "" : `\n<span style="color:var(--red)">⚠ ${x.r.line ? x.r.line + "번째 줄 · " : ""}${esc(x.r.type)}: ${esc(x.r.msg || "")}</span>\n<span class="muted">💡 ${esc(ERR_HELP[x.r.type] || "")}</span>`}</pre></div></div>`}
          </div>`).join("")}</div>
        <p class="muted" style="font-size:13px;margin-top:8px">※ 채점할 때는 input()의 안내 문구가 출력되지 않습니다. print()로 출력한 내용만 비교합니다.</p>`;
      btn.disabled = false; btn.textContent = `🧪 채점하기 (테스트 ${p.tests.length}개)`;
      if (all) {
        toast("🎉 통과!");
        $$(".prob-item", host)[cur].classList.add("passed"); $$(".prob-item .st", host)[cur].textContent = "✓";
        refreshCounts(ch);
      }
    };
  }

  /* ================= 자유 실습장 ================= */
  function viewPlayground() {
    setNav("playground");
    page(null, `
      <div class="section-title"><h2>▶ 자유 실습장</h2><span class="muted">아무 파이썬 코드나 작성하고 실행해 보세요. 코드는 자동 저장됩니다.</span></div>
      <div id="pg"></div>
      <div class="card" style="margin-top:16px">
        <h3 style="margin:0 0 8px">⌨ 에디터 단축키</h3>
        <div class="row" style="gap:18px;font-size:14px">
          <span><code class="inline-code">Ctrl + Enter</code> 실행</span>
          <span><code class="inline-code">Tab</code> 들여쓰기 (4칸)</span>
          <span><code class="inline-code">Shift + Tab</code> 내어쓰기</span>
          <span><code class="inline-code">:</code> 뒤 Enter → 자동 들여쓰기</span>
        </div>
        <p class="muted" style="font-size:13.5px;margin:10px 0 0">※ 브라우저 환경이라 turtle, tkinter, winsound, 파일 저장 등은 동작하지 않습니다. 이런 예제는 IDLE에서 실습하세요.</p>
      </div>`);
    const starter = S.playground || `# 자유롭게 코드를 작성해 보세요!\nname = input("이름을 입력하세요: ")\nfor i in range(3):\n    print(f"{i + 1}. 안녕하세요, {name}님!")\n`;
    const box = codeBox($("#pg"), { code: starter, stdin: "홍길동", title: "playground.py", persistKey: "playground" });
    box.editor.ta.addEventListener("input", () => { S.playground = box.editor.value; save(); });
    $(".codebox .reset").style.display = "none";
    box.editor.ta.style.minHeight = "260px";
  }

  /* ================= 오답 노트 ================= */
  function viewReview() {
    setNav("review");
    const items = [];
    CHAPTERS.forEach((ch) => {
      const q = S.quiz[ch.id] || {};
      Object.entries(q).forEach(([i, r]) => { if (!r.correct && ch.quiz[i]) items.push({ ch, kind: "객관식", i: Number(i), r }); });
      const p = S.predict[ch.id] || {};
      Object.entries(p).forEach(([i, r]) => { if (r.tried && !r.correct && ch.predict[i]) items.push({ ch, kind: "출력예측", i: Number(i), r }); });
      ch.coding.forEach((c) => { const r = S.coding[c.id]; if (r?.attempts && !r.passed) items.push({ ch, kind: "코딩", c, r }); });
    });
    page(null, `
      <div class="section-title"><h2>✎ 오답 노트</h2><span class="muted">틀린 문제를 모아 봤어요. 다시 풀어서 정답을 맞히면 목록에서 사라집니다.</span></div>
      ${items.length ? items.map((it) => {
        if (it.kind === "객관식") {
          const q = it.ch.quiz[it.i];
          return `<div class="card q-card wrong"><div class="q-head"><span class="tag">Ch.${it.ch.id}</span><span class="tag blue">객관식 ${it.i + 1}번</span></div>
            <p class="q-text">${md(q.q)}</p>${q.code ? `<pre class="static">${highlight(q.code)}</pre>` : ""}
            <div class="explain no"><b class="res">내가 고른 답: ${it.r.chosen + 1}번 ${md(q.options[it.r.chosen])} → 정답: ${q.answer + 1}번 ${md(q.options[q.answer])}</b>${md(q.explain)}</div>
            <div class="row" style="margin-top:10px"><button class="btn sm primary" data-retry="${it.ch.id}:${it.i}">이 문제 다시 풀기</button></div></div>`;
        }
        if (it.kind === "출력예측") {
          const p = it.ch.predict[it.i];
          return `<div class="card q-card wrong"><div class="q-head"><span class="tag">Ch.${it.ch.id}</span><span class="tag yellow">출력예측 ${it.i + 1}번</span></div>
            <pre class="static">${highlight(p.code)}</pre><div class="row"><a class="btn sm primary" href="#/ch/${it.ch.id}/predict">다시 도전하기 →</a></div></div>`;
        }
        return `<div class="card q-card wrong"><div class="q-head"><span class="tag">Ch.${it.ch.id}</span><span class="tag green">코딩</span><b>${esc(it.c.title)}</b><span class="muted" style="font-size:13px">시도 ${it.r.attempts}회</span></div>
          <div class="row"><a class="btn sm primary" href="#/ch/${it.ch.id}/coding/${it.c.id}">다시 도전하기 →</a></div></div>`;
      }).join("") : `<div class="card empty"><div class="big">🎉</div><p>오답이 없어요! 문제를 풀다가 틀린 문제가 생기면 여기에 모입니다.</p></div>`}`);
    $$("[data-retry]").forEach((b) => (b.onclick = () => {
      const [c, i] = b.dataset.retry.split(":");
      delete S.quiz[c][i]; save();
      location.hash = `#/ch/${c}/quiz`;
      setTimeout(() => $(`#q-${i}`)?.scrollIntoView({ block: "center" }), 60);
    }));
  }

  /* ================= 학습 리포트 ================= */
  function viewReport() {
    setNav("report");
    const st = allStats();
    let tRead = 0, tSec = 0, tQ = 0, tQn = 0, tP = 0, tPn = 0, tC = 0, tCn = 0;
    const rows = CHAPTERS.map((c) => {
      const s = chStats(c);
      tRead += s.read; tSec += c.sections.length; tQ += s.quizOk; tQn += c.quiz.length; tP += s.predOk; tPn += c.predict.length; tC += s.codeOk; tCn += c.coding.length;
      return `<tr><td><b>Ch.${c.id}</b> ${esc(c.short)}</td><td>${s.read}/${c.sections.length}</td><td>${s.quizOk}/${c.quiz.length}</td><td>${s.predOk}/${c.predict.length}</td><td>${s.codeOk}/${c.coding.length}</td>
        <td style="min-width:120px"><div class="row" style="gap:8px;flex-wrap:nowrap"><div class="progress ${s.pct === 100 ? "green" : ""}" style="flex:1"><i style="width:${s.pct}%"></i></div><b style="font-size:13px">${s.pct}%</b></div></td></tr>`;
    }).join("");
    page(null, `
      <div class="section-title"><h2>≡ 학습 리포트</h2><span class="muted">내 학습 현황을 확인하고, 필요하면 인쇄(PDF 저장)해 제출할 수 있어요.</span></div>
      <div class="card">
        <div class="form-row no-print">
          <label>이름<input id="f-name" value="${esc(S.name)}" placeholder="홍길동"></label>
          <label>학번<input id="f-sid" value="${esc(S.sid)}" placeholder="2026xxxxxx"></label>
          <label>학과<input id="f-dept" value="${esc(S.dept)}" placeholder="○○학과"></label>
        </div>
        <div class="print-only" style="margin-top:6px"><b>${esc(S.name || "이름 미입력")}</b> · ${esc(S.sid || "")} · ${esc(S.dept || "")} · 출력일 ${new Date().toLocaleDateString("ko-KR")}</div>
      </div>
      <div class="card">
        <div class="row" style="margin-bottom:12px"><h3 style="margin:0">전체 진도 ${st.pct}%</h3><span class="spacer"></span>
          <button class="btn sm no-print" onclick="window.print()">🖨 인쇄 / PDF 저장</button></div>
        <div style="overflow-x:auto"><table class="report-table">
          <thead><tr><th>장</th><th>개념 학습</th><th>객관식 정답</th><th>출력 예측</th><th>코딩 통과</th><th>진도</th></tr></thead>
          <tbody>${rows}</tbody>
          <tfoot><tr><td>합계</td><td>${tRead}/${tSec}</td><td>${tQ}/${tQn}</td><td>${tP}/${tPn}</td><td>${tC}/${tCn}</td><td>${st.pct}%</td></tr></tfoot>
        </table></div>
      </div>
      <div class="card no-print">
        <h3 style="margin:0 0 6px">학습 기록 관리</h3>
        <p class="muted" style="font-size:14px;margin:0 0 12px">학습 기록은 이 브라우저(localStorage)에만 저장됩니다. 다른 컴퓨터로 옮기려면 내보내기/가져오기를 사용하세요.</p>
        <div class="row">
          <button class="btn sm" id="exp">⬇ 기록 내보내기 (.json)</button>
          <label class="btn sm" style="cursor:pointer">⬆ 기록 가져오기<input type="file" id="imp" accept=".json,application/json" hidden></label>
          <span class="spacer"></span>
          <button class="btn sm" id="wipe" style="color:var(--red)">🗑 전체 기록 초기화</button>
        </div>
      </div>`);
    ["name", "sid", "dept"].forEach((k) => ($(`#f-${k}`).oninput = (e) => { S[k] = e.target.value.trim(); save(); }));
    $("#exp").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: "application/json" }));
      a.download = `pystart_기록_${S.name || "학생"}.json`; a.click();
    };
    $("#imp").onchange = async (e) => {
      try { const data = JSON.parse(await e.target.files[0].text()); S = Object.assign(blank(), data); save(); toast("기록을 가져왔어요"); viewReport(); }
      catch { toast("올바른 기록 파일이 아니에요"); }
    };
    $("#wipe").onclick = () => { if (confirm("모든 학습 기록을 삭제할까요? 되돌릴 수 없습니다.")) { S = blank(); save(); toast("초기화했습니다"); viewReport(); } };
  }

  /* ================= 문제은행 (시험 대비) ================= */
  // 항목 키: "장:종류:번호"  종류 q=객관식, p=출력예측
  const bankKey = (it) => `${it.ch}:${it.kind}:${it.i}`;
  const bankItem = (it) => { const ch = chById(it.ch); return ch && (it.kind === "q" ? ch.quiz[it.i] : ch.predict[it.i]); };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const bankState = () => (S.bank = Object.assign({ history: [], wrong: {}, current: null }, S.bank || {}));
  function allBankItems(chs, kinds) {
    const out = [];
    CHAPTERS.filter((c) => chs.includes(c.id)).forEach((c) => {
      if (kinds.includes("q")) c.quiz.forEach((_, i) => out.push({ ch: c.id, kind: "q", i }));
      if (kinds.includes("p")) c.predict.forEach((_, i) => out.push({ ch: c.id, kind: "p", i }));
    });
    return out;
  }
  // 모의고사 출제 대상 장 (1장 개발 환경은 제외)
  const EXAM_EXCLUDE = [1];
  const examChapters = () => CHAPTERS.filter((c) => !EXAM_EXCLUDE.includes(c.id));
  // 장별 학습에서 틀린 문제 + 모의고사에서 틀린 문제 (출제 대상 장만)
  function wrongKeys() {
    const B = bankState(), set = new Set(Object.keys(B.wrong).filter((k) => !EXAM_EXCLUDE.includes(Number(k.split(":")[0]))));
    examChapters().forEach((c) => {
      Object.entries(S.quiz[c.id] || {}).forEach(([i, r]) => { if (!r.correct) set.add(`${c.id}:q:${i}`); });
      Object.entries(S.predict[c.id] || {}).forEach(([i, r]) => { if (r.tried && !r.correct) set.add(`${c.id}:p:${i}`); });
    });
    return set;
  }

  function viewBank(sub) {
    setNav("bank");
    bankState();
    if (sub === "exam") return bankExam();
    if (sub === "list") return bankList();
    bankSetup();
  }

  function bankSetup() {
    const B = S.bank;
    const EX = examChapters();
    const nQ = EX.reduce((a, c) => a + c.quiz.length, 0), nP = EX.reduce((a, c) => a + c.predict.length, 0), nC = CHAPTERS.reduce((a, c) => a + c.coding.length, 0);
    const wrongN = wrongKeys().size;
    const cur = B.current && !B.current.submitted ? B.current : null;
    page("bank", `
      <div class="section-title"><h2>문제은행</h2><span class="muted">2~9장의 문제를 모아 시험처럼 풀어 보세요. 모의고사 기록은 장별 진도와 따로 저장됩니다.</span></div>
      <div class="bank-stats">
        <div><b>${nQ}</b><span>객관식</span></div>
        <div><b>${nP}</b><span>출력 예측</span></div>
        <div><b>${nC}</b><span>코딩 문제</span></div>
        <div><b>${wrongN}</b><span>틀린 문제</span></div>
      </div>
      ${cur ? `<div class="card bank-resume"><div><b>풀던 모의고사가 있어요</b><div class="muted" style="font-size:14px">${cur.items.length}문제 중 ${Object.keys(cur.answers).length}문제 답함 · ${esc(cur.label)}</div></div><span class="spacer"></span><a class="btn primary" href="#/bank/exam">이어서 풀기</a><button class="btn" id="discard">버리기</button></div>` : ""}
      <div class="card">
        <h3 style="margin:0 0 14px;font-size:20px">모의고사 만들기</h3>
        <div class="bank-field"><label>출제 범위</label>
          <div class="chips" id="chs">${EX.map((c) => `<label class="chip"><input type="checkbox" value="${c.id}" checked><span>${c.id}장 ${esc(c.short)}</span></label>`).join("")}</div>
          <div class="row" style="margin-top:8px"><button class="btn sm ghost" id="allOn">전체 선택</button><button class="btn sm ghost" id="allOff">전체 해제</button></div>
        </div>
        <div class="bank-field"><label>문제 유형</label>
          <div class="chips" id="kinds"><label class="chip"><input type="checkbox" value="q" checked><span>객관식</span></label><label class="chip"><input type="checkbox" value="p" checked><span>출력 예측</span></label></div>
        </div>
        <div class="bank-field"><label>문제 수</label>
          <div class="chips" id="cnt">${[10, 20, 30, 0].map((n, i) => `<label class="chip"><input type="radio" name="cnt" value="${n}" ${i === 1 ? "checked" : ""}><span>${n ? n + "문제" : "전체"}</span></label>`).join("")}</div>
        </div>
        <div class="bank-field"><label>출제 방식</label>
          <div class="chips"><label class="chip"><input type="checkbox" id="onlyWrong"><span>틀렸던 문제만 (${wrongN}개)</span></label></div>
        </div>
        <div class="row" style="margin-top:20px"><button class="btn primary" id="start">모의고사 시작</button><span class="muted" id="avail" style="font-size:14px"></span>
          <span class="spacer"></span><a class="btn" href="#/bank/list">전체 문제 보기 · 인쇄</a></div>
      </div>
      <div class="card">
        <h3 style="margin:0 0 12px;font-size:20px">모의고사 기록</h3>
        ${B.history.length ? `<div style="overflow-x:auto"><table class="report-table"><thead><tr><th>응시 일시</th><th>범위</th><th>문제 수</th><th>점수</th></tr></thead><tbody>
          ${B.history.slice().reverse().slice(0, 20).map((h) => `<tr><td>${esc(new Date(h.at).toLocaleString("ko-KR"))}</td><td>${esc(h.label)}</td><td>${h.total}</td><td><b>${h.correct}/${h.total}</b> (${Math.round((h.correct / h.total) * 100)}점)</td></tr>`).join("")}
          </tbody></table></div>` : `<p class="muted" style="margin:0">아직 응시 기록이 없어요.</p>`}
      </div>`);
    const sel = () => ({
      chs: $$("#chs input:checked").map((x) => Number(x.value)),
      kinds: $$("#kinds input:checked").map((x) => x.value),
      cnt: Number($('#cnt input:checked').value),
      onlyWrong: $("#onlyWrong").checked
    });
    const pool = () => { const s = sel(); let items = allBankItems(s.chs, s.kinds); if (s.onlyWrong) { const w = wrongKeys(); items = items.filter((it) => w.has(bankKey(it))); } return items; };
    const upd = () => { const n = pool().length, s = sel(); $("#avail").textContent = `출제 가능 ${n}문제 → ${s.cnt ? Math.min(s.cnt, n) : n}문제 출제`; $("#start").disabled = !n; };
    $$("#chs input, #kinds input, #cnt input, #onlyWrong").forEach((x) => (x.onchange = upd));
    $("#allOn").onclick = () => { $$("#chs input").forEach((x) => (x.checked = true)); upd(); };
    $("#allOff").onclick = () => { $$("#chs input").forEach((x) => (x.checked = false)); upd(); };
    upd();
    if ($("#discard")) $("#discard").onclick = () => { if (confirm("풀던 모의고사를 버릴까요?")) { S.bank.current = null; save(); bankSetup(); } };
    $("#start").onclick = () => {
      const s = sel(); let items = shuffle(pool());
      if (s.cnt) items = items.slice(0, s.cnt);
      if (!items.length) return;
      if (cur && !confirm("풀던 모의고사가 있어요. 새로 시작할까요?")) return;
      const range = s.chs.length === EX.length ? "전체 장" : s.chs.map((c) => c + "장").join(", ");
      const label = `${range} · ${s.kinds.map((k) => (k === "q" ? "객관식" : "출력예측")).join("+")}${s.onlyWrong ? " · 오답" : ""}`;
      S.bank.current = { items, answers: {}, submitted: false, label, at: Date.now() }; save();
      location.hash = "#/bank/exam";
    };
  }

  function bankExam() {
    const E = S.bank.current;
    if (!E) { location.hash = "#/bank"; return; }
    // 삭제된 문제가 포함된 예전 모의고사는 남은 문제만으로 진행
    if (!E.submitted && E.items.some((it) => !bankItem(it))) { E.items = E.items.filter((it) => bankItem(it)); E.answers = {}; save(); }
    if (!E.items.length) { S.bank.current = null; save(); location.hash = "#/bank"; return; }
    const done = E.submitted;
    const answered = () => Object.values(E.answers).filter((v) => v !== "" && v != null).length;
    const res = E.result || {};
    page("bank", `
      <div class="exam-bar no-print">
        <div><b>모의고사</b> <span class="muted">· ${esc(E.label)}</span></div>
        <span class="spacer"></span>
        ${done ? `<span class="exam-score">${res.correct} / ${E.items.length} <small>(${Math.round((res.correct / E.items.length) * 100)}점)</small></span>`
               : `<span class="muted" id="ansCnt">${answered()} / ${E.items.length} 답함</span><button class="btn primary sm" id="submit">제출하고 채점하기</button>`}
      </div>
      ${done ? `<div class="card summary-card" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
          <div style="font-size:15px">${res.correct === E.items.length ? "🎉 만점이에요! 시험 준비 완벽해요." : `틀린 문제 <b>${E.items.length - res.correct}개</b>의 해설을 꼭 확인하세요.`}</div><span class="spacer"></span>
          ${res.correct < E.items.length ? `<button class="btn primary sm" id="retryWrong">틀린 문제만 다시 풀기</button>` : ""}
          <a class="btn sm" href="#/bank">새 모의고사</a></div>` : ""}
      ${E.items.map((it, n) => {
        const q = bankItem(it); if (!q) return "";
        const a = E.answers[n], ok = done && res.marks[n];
        const state = done ? (ok ? "correct" : "wrong") : "";
        const head = `<div class="q-head"><span class="q-num">${n + 1}</span><span class="tag">${it.ch}장</span><span class="tag ${it.kind === "q" ? "blue" : "yellow"}">${it.kind === "q" ? "객관식" : "출력 예측"}</span>${done ? `<span class="tag ${ok ? "green" : "red"}">${ok ? "정답" : "오답"}</span>` : ""}</div>`;
        if (it.kind === "q") {
          return `<div class="card q-card ${state}" id="e-${n}">${head}<p class="q-text">${md(q.q)}</p>${q.code ? `<pre class="static">${highlight(q.code)}</pre>` : ""}
            <div class="opts">${q.options.map((o, oi) => {
              let cls = "";
              if (done) { if (oi === q.answer) cls = "is-answer"; else if (oi === a) cls = "is-wrong"; }
              else if (oi === a) cls = "is-picked";
              return `<button class="opt ${cls}" data-n="${n}" data-o="${oi}" ${done ? "disabled" : ""}><span class="mark">${oi + 1}</span><span>${md(o)}</span></button>`;
            }).join("")}</div>
            ${done ? `<div class="explain ${ok ? "ok" : "no"}"><b class="res">${ok ? "정답" : a == null ? `미응답 · 정답은 ${q.answer + 1}번` : `오답 · 정답은 ${q.answer + 1}번`}</b>${md(q.explain)}</div>` : ""}</div>`;
        }
        return `<div class="card q-card ${state}" id="e-${n}">${head}<p class="q-text">${md(q.q)}</p><pre class="static">${highlight(q.code)}</pre>
          <textarea class="answer" data-n="${n}" placeholder="실행 결과를 그대로 적으세요" ${done ? "disabled" : ""}>${esc(a || "")}</textarea>
          ${done ? `<div class="explain ${ok ? "ok" : "no"}"><b class="res">${ok ? "정답" : "오답 · 정답"}</b>${ok ? "" : `<pre class="bank-ans">${esc(q.answer)}</pre>`}${md(q.explain)}</div>` : ""}</div>`;
      }).join("")}
      ${done ? "" : `<div class="row no-print"><span class="spacer"></span><button class="btn primary" id="submit2">제출하고 채점하기</button></div>`}`);
    if (done) {
      const rw = $("#retryWrong");
      if (rw) rw.onclick = () => {
        const items = E.items.filter((_, n) => !res.marks[n]);
        S.bank.current = { items: shuffle(items), answers: {}, submitted: false, label: E.label + " · 재시험", at: Date.now() }; save();
        bankExam(); window.scrollTo(0, 0);
      };
      return;
    }
    const cnt = () => { const el = $("#ansCnt"); if (el) el.textContent = `${answered()} / ${E.items.length} 답함`; };
    $$(".opt").forEach((b) => (b.onclick = () => {
      const n = Number(b.dataset.n);
      E.answers[n] = Number(b.dataset.o); save();
      $$(`.opt[data-n="${n}"]`).forEach((x) => x.classList.toggle("is-picked", x === b));
      cnt();
    }));
    $$("textarea.answer").forEach((t) => (t.oninput = () => { E.answers[t.dataset.n] = t.value; save(); cnt(); }));
    const submit = () => {
      const left = E.items.length - answered();
      if (left && !confirm(`아직 ${left}문제를 풀지 않았어요. 그래도 제출할까요?`)) return;
      const marks = E.items.map((it, n) => {
        const q = bankItem(it), a = E.answers[n];
        return it.kind === "q" ? a === q.answer : a != null && a.trim() !== "" && norm(a) === norm(q.answer);
      });
      const correct = marks.filter(Boolean).length;
      E.items.forEach((it, n) => { const k = bankKey(it); if (marks[n]) delete S.bank.wrong[k]; else S.bank.wrong[k] = 1; });
      E.submitted = true; E.result = { marks, correct };
      S.bank.history.push({ at: Date.now(), label: E.label, total: E.items.length, correct });
      save(); toast(`채점 완료: ${correct} / ${E.items.length}`);
      bankExam(); window.scrollTo(0, 0);
    };
    $("#submit").onclick = submit; $("#submit2").onclick = submit;
  }

  function bankList() {
    const f = bankList.f || (bankList.f = { ch: "all", kind: "all", ans: false });
    const chs = CHAPTERS.filter((c) => f.ch === "all" || c.id === Number(f.ch));
    let n = 0;
    page("bank", `
      <div class="section-title"><h2>전체 문제 보기</h2><span class="muted">장별로 모든 문제를 확인하고 인쇄할 수 있어요.</span></div>
      <div class="card no-print row" style="gap:14px">
        <label class="bank-select">장 <select id="fch"><option value="all">전체</option>${CHAPTERS.map((c) => `<option value="${c.id}" ${String(c.id) === String(f.ch) ? "selected" : ""}>${c.id}장 ${esc(c.short)}</option>`).join("")}</select></label>
        <label class="bank-select">유형 <select id="fkind">${[["all", "전체"], ["q", "객관식"], ["p", "출력 예측"], ["c", "코딩"]].map(([v, l]) => `<option value="${v}" ${v === f.kind ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        <label class="chip"><input type="checkbox" id="fans" ${f.ans ? "checked" : ""}><span>정답·해설 모두 펼치기</span></label>
        <span class="spacer"></span>
        <a class="btn sm" href="#/bank">← 문제은행</a>
        <button class="btn sm" onclick="window.print()">인쇄 / PDF 저장</button>
      </div>
      <div class="print-only" style="margin-bottom:12px"><b>컴퓨팅적사고와 코딩기초 문제은행</b>${f.ans ? " (정답 포함)" : ""}</div>
      ${chs.map((c) => {
        const parts = [];
        if (f.kind === "all" || f.kind === "q") c.quiz.forEach((q) => { n++; parts.push(`<div class="bank-q"><div class="q-head"><span class="q-num">${n}</span><span class="tag blue">객관식</span><span class="tag">${q.source === "교재" ? "교재 연습문제" : "추가 문제"}</span></div>
          <p class="q-text">${md(q.q)}</p>${q.code ? `<pre class="static">${highlight(q.code)}</pre>` : ""}
          <ol class="bank-opts">${q.options.map((o) => `<li>${md(o)}</li>`).join("")}</ol>
          <details ${f.ans ? "open" : ""}><summary>정답 · 해설</summary><div class="explain ok"><b class="res">정답: ${q.answer + 1}번</b>${md(q.explain)}</div></details></div>`); });
        if (f.kind === "all" || f.kind === "p") c.predict.forEach((p) => { n++; parts.push(`<div class="bank-q"><div class="q-head"><span class="q-num">${n}</span><span class="tag yellow">출력 예측</span></div>
          <p class="q-text">${md(p.q)}</p><pre class="static">${highlight(p.code)}</pre>
          <details ${f.ans ? "open" : ""}><summary>정답 · 해설</summary><div class="explain ok"><pre class="bank-ans">${esc(p.answer)}</pre>${md(p.explain)}</div></details></div>`); });
        if (f.kind === "all" || f.kind === "c") c.coding.forEach((p) => { n++; parts.push(`<div class="bank-q"><div class="q-head"><span class="q-num">${n}</span><span class="tag green">코딩</span><b>${esc(p.title)}</b><span class="stars">${stars(p.level)}</span>${S.coding[p.id]?.passed ? `<span class="tag green">통과</span>` : ""}</div>
          <div class="q-text" style="font-weight:400">${md(p.desc)}</div>
          <div class="row no-print"><a class="btn sm primary" href="#/ch/${c.id}/coding/${p.id}">풀러 가기 · 자동 채점</a></div>
          <details ${f.ans ? "open" : ""}><summary>모범 답안</summary><pre class="static">${highlight(p.solution)}</pre></details></div>`); });
        return parts.length ? `<section class="card bank-ch"><h3 class="bank-ch-title"><span class="cat cat-${catOf(c.id).key}">${c.id}장</span> ${esc(c.title)}</h3>${parts.join("")}</section>` : "";
      }).join("")}`);
    $("#fch").onchange = (e) => { f.ch = e.target.value; bankList(); };
    $("#fkind").onchange = (e) => { f.kind = e.target.value; bankList(); };
    $("#fans").onchange = (e) => { f.ans = e.target.checked; $$("details").forEach((d) => (d.open = f.ans)); };
  }

  /* ================= 라우터 ================= */
  function route() {
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    window.scrollTo(0, 0);
    if (parts[0] === "ch") viewChapter(parts[1], parts[2], parts[3]);
    else if (parts[0] === "playground") viewPlayground();
    else if (parts[0] === "review") viewReview();
    else if (parts[0] === "report") viewReport();
    else if (parts[0] === "bank") viewBank(parts[1]);
    else viewHome();
  }

  window.addEventListener("hashchange", route);
  document.addEventListener("DOMContentLoaded", () => {
    $("#menu").onclick = () => { $("#sidebar")?.classList.toggle("open"); $(".nav").classList.toggle("open"); };
    // 첫 화면이 뜬 뒤 백그라운드로 파이썬 미리 불러오기
    setTimeout(() => Py.preload(), 800);
    route();
  });
})();
