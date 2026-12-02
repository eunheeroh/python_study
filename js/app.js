/* PyStart — 컴퓨팅적사고와 코딩기초 파이썬 학습 웹앱 */
(function () {
  "use strict";

  /* ================= 데이터 등록 ================= */
  // 한국어판(KO)과 영어판(EN)을 따로 보관하고, 현재 언어에 맞는 쪽을 CHAPTERS에 넣는다.
  // 두 판은 섹션·문제 번호와 코딩 id가 같아서 학습 기록을 그대로 함께 쓴다.
  const CHAPTERS = [], KO = [], EN = {};
  const LANG = () => (window.I18N ? I18N.lang : "ko");
  const syncChapters = () => { CHAPTERS.length = 0; KO.slice().sort((a, b) => a.id - b.id).forEach((c) => CHAPTERS.push(LANG() === "en" && EN[c.id] ? EN[c.id] : c)); };
  window.registerChapter = (c) => { KO.push(c); syncChapters(); };
  window.registerChapterEN = (c) => { EN[c.id] = c; syncChapters(); };
  const chById = (id) => CHAPTERS.find((c) => c.id === Number(id));

  /* ================= 저장소 ================= */
  const KEY = "pystart_v1";
  // 저장된/가져온 기록을 형식에 맞게 정리 (잘못된 파일로 앱이 깨지거나 스크립트가 끼어드는 것 방지)
  const isObj = (x) => x && typeof x === "object" && !Array.isArray(x);
  const int = (x, d = 0) => (Number.isFinite(Number(x)) ? Math.trunc(Number(x)) : d);
  const str = (x, max = 20000) => (typeof x === "string" ? x.slice(0, max) : "");
  const mapObj = (o, f) => { const r = {}; if (isObj(o)) for (const [k, v] of Object.entries(o)) { const y = f(v, k); if (y !== undefined) r[k] = y; } return r; };
  const KEY_RE = /^\d+:[qp]:\d+$/;
  function sanitize(d) {
    d = isObj(d) ? d : {};
    const b = isObj(d.bank) ? d.bank : {};
    const cur = isObj(b.current) && Array.isArray(b.current.items) ? b.current : null;
    return {
      name: str(d.name, 40), sid: str(d.sid, 40), dept: str(d.dept, 60), playground: str(d.playground),
      read: mapObj(d.read, (v) => (Array.isArray(v) ? v.map((x) => int(x, -1)).filter((x) => x >= 0) : undefined)),
      quiz: mapObj(d.quiz, (c) => mapObj(c, (r) => (isObj(r) ? { chosen: int(r.chosen, -1), correct: r.correct === true, retry: r.retry === true } : undefined))),
      predict: mapObj(d.predict, (c) => mapObj(c, (r) => (isObj(r) ? { answer: str(r.answer, 4000), tried: r.tried === true, correct: r.correct === true, revealed: r.revealed === true, solvedAfterReveal: r.solvedAfterReveal === true } : undefined))),
      coding: mapObj(d.coding, (r) => (isObj(r) ? { code: typeof r.code === "string" ? r.code.slice(0, 20000) : undefined, passed: r.passed === true, passedAt: str(r.passedAt, 40), attempts: int(r.attempts) } : undefined)),
      last: isObj(d.last) && ["learn", "quiz", "predict", "coding"].includes(d.last.tab) ? { ch: int(d.last.ch, 1), tab: d.last.tab } : null,
      days: Array.isArray(d.days) ? d.days.filter((x) => typeof x === "string" && /^\d{4}-\d{2}-\d{2}$/.test(x)).slice(-400) : [],
      badges: Array.isArray(d.badges) ? d.badges.filter((x) => typeof x === "string" && /^[a-z0-9]+$/.test(x)) : [],
      runs: int(d.runs), qretry: mapObj(d.qretry, () => 1),
      bank: {
        history: Array.isArray(b.history) ? b.history.filter(isObj).map((h) => ({ at: int(h.at), label: str(h.label, 200), total: Math.max(1, int(h.total, 1)), correct: int(h.correct) })).slice(-200) : [],
        wrong: mapObj(b.wrong, (v, k) => (KEY_RE.test(k) ? 1 : undefined)),
        mastered: mapObj(b.mastered, (v, k) => (KEY_RE.test(k) ? 1 : undefined)),
        current: cur ? {
          items: cur.items.filter(isObj).map((it) => ({ ch: int(it.ch), kind: it.kind === "p" ? "p" : "q", i: int(it.i) })),
          answers: mapObj(cur.answers, (v) => (typeof v === "number" ? int(v) : typeof v === "string" ? v.slice(0, 4000) : undefined)),
          submitted: cur.submitted === true, label: str(cur.label, 200), at: int(cur.at),
          result: isObj(cur.result) && Array.isArray(cur.result.marks) ? { marks: cur.result.marks.map((x) => x === true), correct: int(cur.result.correct) } : undefined
        } : null
      }
    };
  }
  let S;
  try { S = sanitize(JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { S = sanitize({}); }
  const ymd = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  let badgeTimer;
  let saveTimer = null;
  const flush = () => { clearTimeout(saveTimer); saveTimer = null; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { console.warn(e); } };
  const save = () => {
    // 학습한 날짜 기록 (연속 학습일 계산용)
    S.days = Array.isArray(S.days) ? S.days : [];
    const t = ymd();
    if (!S.days.includes(t)) { S.days.push(t); if (S.days.length > 400) S.days.shift(); }
    // 타이핑할 때마다 저장하면 느려지므로 잠깐 모아서 저장 (페이지를 떠날 때는 즉시 저장)
    clearTimeout(saveTimer); saveTimer = setTimeout(flush, 250);
    clearTimeout(badgeTimer); badgeTimer = setTimeout(() => checkBadges(), 400);
  };
  window.addEventListener("pagehide", flush);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flush(); });
  function streak() {
    const set = new Set(S.days || []), d = new Date();
    if (!set.has(ymd(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (set.has(ymd(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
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
  function toast(msg, mood) {
    const t = $("#toast");
    t.innerHTML = (mood && window.Mascot ? Mascot.svg(mood, 34) : "") + `<span>${esc(msg)}</span>`;
    t.classList.toggle("with-mascot", !!mood);
    t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), mood ? 2800 : 2200);
  }

  /* ================= 성취 배지 ================= */
  const BADGES = [
    { id: "run1", icon: "▶", name: "첫 실행", desc: "코드를 처음으로 실행했어요", test: () => (S.runs || 0) >= 1 },
    { id: "run50", icon: "⚡", name: "실험가", desc: "코드를 50번 실행했어요", test: () => (S.runs || 0) >= 50 },
    { id: "read10", icon: "📖", name: "개념 탐험가", desc: "개념 섹션 10개를 학습했어요", test: () => CHAPTERS.reduce((a, c) => a + chStats(c).read, 0) >= 10 },
    { id: "quiz30", icon: "✅", name: "정답 30", desc: "객관식 30문제를 맞혔어요", test: () => CHAPTERS.reduce((a, c) => a + chStats(c).quizOk, 0) >= 30 },
    { id: "code1", icon: "💻", name: "첫 통과", desc: "코딩 문제를 처음 통과했어요", test: () => CHAPTERS.some((c) => chStats(c).codeOk > 0) },
    { id: "code10", icon: "🏅", name: "코더", desc: "코딩 문제 10개를 통과했어요", test: () => CHAPTERS.reduce((a, c) => a + chStats(c).codeOk, 0) >= 10 },
    { id: "chdone", icon: "🎓", name: "완주", desc: "문제가 있는 장 하나를 100% 끝냈어요", test: () => CHAPTERS.some((c) => c.quiz.length && chStats(c).pct === 100) },
    { id: "exam90", icon: "🏆", name: "시험 준비 완료", desc: "10문제 이상 모의고사에서 90점 이상", test: () => (S.bank?.history || []).some((h) => h.total >= 10 && h.correct / h.total >= 0.9) },
    { id: "streak3", icon: "🔥", name: "3일 연속", desc: "3일 연속으로 학습했어요", test: () => streak() >= 3 },
    { id: "streak7", icon: "🌟", name: "7일 연속", desc: "7일 연속으로 학습했어요", test: () => streak() >= 7 }
  ];
  function checkBadges() {
    if (!CHAPTERS.length) return;
    S.badges = Array.isArray(S.badges) ? S.badges : [];
    const fresh = BADGES.filter((b) => !S.badges.includes(b.id) && b.test());
    if (!fresh.length) return;
    fresh.forEach((b) => S.badges.push(b.id));
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
    toast(`배지 획득! ${fresh[0].icon} ${fresh[0].name}${fresh.length > 1 ? ` 외 ${fresh.length - 1}개` : ""}`, "cheer");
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
    let html = (r.out ? esc(r.out) : "") + (r.err ? `<span class="err">${esc(r.err)}</span>` : "");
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
    // execCommand를 쓰면 Ctrl+Z(되돌리기) 기록이 유지된다. 지원하지 않는 브라우저에서는 setRangeText로 대체
    const replaceRange = (text, from, to) => {
      ta.focus(); ta.setSelectionRange(from, to);
      const ok = text ? document.execCommand("insertText", false, text) : document.execCommand("delete");
      if (!ok) { ta.setRangeText(text, from, to, "end"); ta.dispatchEvent(new Event("input")); }
    };
    let escFree = false; // Esc 다음의 Tab은 에디터 밖으로 이동 (키보드 사용자용)
    ta.addEventListener("keydown", (e) => {
      if (e.isComposing || e.keyCode === 229 || ta.readOnly) return; // 한글 조합 중·잠금 상태에서는 기본 동작 유지
      const { selectionStart: s, selectionEnd: en, value: v } = ta;
      if (e.key === "Escape") { escFree = true; return; }
      if (e.key === "Tab" && escFree) { escFree = false; return; }
      escFree = false;
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); onRun && onRun(); return; }
      if (e.key === "Tab") {
        e.preventDefault();
        const ls = v.lastIndexOf("\n", s - 1) + 1;
        const multi = s !== en && v.slice(s, en).includes("\n");
        if (e.shiftKey || multi) {
          const lineEnd = v.indexOf("\n", en); const le = lineEnd < 0 ? v.length : lineEnd;
          const block = v.slice(ls, le).split("\n").map((l) => (e.shiftKey ? l.replace(/^ {1,4}/, "") : "    " + l)).join("\n");
          if (block !== v.slice(ls, le)) { replaceRange(block, ls, le); ta.setSelectionRange(ls, ls + block.length); }
        } else replaceRange("    ", s, en);
      } else if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        const ls = v.lastIndexOf("\n", s - 1) + 1;
        const line = v.slice(ls, s);
        let ind = line.match(/^ */)[0];
        if (/:\s*(#.*)?$/.test(line)) ind += "    ";
        replaceRange("\n" + ind, s, en);
      } else if (e.key === "Backspace" && s === en) {
        const ls = v.lastIndexOf("\n", s - 1) + 1;
        const before = v.slice(ls, s);
        if (before.length && /^ +$/.test(before)) {
          e.preventDefault();
          const del = before.length % 4 || 4;
          replaceRange("", s - del, s);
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
          ${hasInput ? `<div class="stdin-wrap"><label>⌨ 입력값 (input()에 한 줄씩 차례로 들어갑니다)</label><textarea class="stdin" aria-label="입력값 (한 줄에 하나씩)" rows="${Math.min(4, Math.max(1, (stdin || "").split("\n").length))}"></textarea></div>` : ""}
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
      // 실행 중 출력은 화면 갱신 주기에 맞춰 한 번에 붙인다 (출력이 많아도 화면이 멈추지 않도록)
      let first = true, pending = "", raf = 0;
      const paint = () => { raf = 0; if (first) { outEl.textContent = ""; first = false; } outEl.append(pending); pending = ""; };
      const r = await Py.run(editor.value, { stdin: stdinEl ? stdinEl.value : "", onOut: (t) => { pending += t; if (!raf) raf = requestAnimationFrame(paint); } });
      if (raf) cancelAnimationFrame(raf);
      renderResult(outEl, r);
      runBtn.disabled = false; runBtn.textContent = "▶ 실행";
      S.runs = (S.runs || 0) + 1;
      if (persistKey) S[persistKey] = editor.value;
      save();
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

  /* 사이트 접속 QR코드 (수업 중 빔 화면에 크게 띄워 학생들이 휴대폰으로 접속) */
  const SITE_URL = "https://pythonstudy-swart.vercel.app/";
  function showQR() {
    if ($(".qr-overlay")) return;
    const o = document.createElement("div");
    o.className = "qr-overlay"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", "QR코드 크게 보기");
    o.innerHTML = `<div class="qr-big"><img src="img/qr.png" alt="사이트 접속 QR코드"><div class="qr-big-title">휴대폰 카메라로 QR코드를 찍어 접속하세요</div><div class="qr-big-url" data-notr>${esc(SITE_URL)}</div><div class="muted" style="font-size:13px">화면을 누르거나 Esc를 누르면 닫혀요</div></div>`;
    const close = () => { o.remove(); document.removeEventListener("keydown", onKey); };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    o.onclick = close; document.addEventListener("keydown", onKey);
    document.body.appendChild(o);
  }
  document.addEventListener("click", (e) => { if (e.target.closest("#qrOpen, #qrBig")) showQR(); });

  /* 다음에 할 학습 추천: 앞 장부터 개념 → 객관식 → 출력 예측 → 코딩 순서로 아직 안 한 것 */
  function nextStep() {
    for (const c of CHAPTERS) {
      const read = new Set(S.read[c.id] || []);
      const si = c.sections.findIndex((_, i) => !read.has(i));
      if (si >= 0) return { href: `#/ch/${c.id}/learn`, text: `Ch.${c.id} 개념 학습 · ${c.sections[si].title}` };
      const q = S.quiz[c.id] || {};
      if (c.quiz.some((_, i) => !q[i])) return { href: `#/ch/${c.id}/quiz`, text: `Ch.${c.id} ${c.short} · 객관식 문제 풀기` };
      const p = S.predict[c.id] || {};
      if (c.predict.some((_, i) => !p[i]?.correct)) return { href: `#/ch/${c.id}/predict`, text: `Ch.${c.id} ${c.short} · 출력 예측 도전` };
      const cd = c.coding.find((x) => !S.coding[x.id]?.passed);
      if (cd) return { href: `#/ch/${c.id}/coding/${cd.id}`, text: `Ch.${c.id} 코딩 실습 · ${cd.title}` };
    }
    return null;
  }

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
            <div class="stat"><b>${streak()}<small>일</small></b><span>연속 학습</span></div>
          </div>
          <div class="progress"><i style="width:${st.pct}%"></i></div>
        </div>
        <div class="mockup" aria-hidden="true">
          <div class="mockup-mascot">${Mascot.svg(st.pct >= 100 ? "cheer" : "happy", 92)}</div>
          <div class="mockup-bar"><span class="dots"><i></i><i></i><i></i></span><span>hello.py</span></div>
          ${LANG() === "en"
            ? `<pre>${highlight(`# My first Python program\nname = input("Name: ")\nfor i in range(3):\n    print(f"{i + 1}. Hi, {name}!")`)}</pre>
          <div class="mockup-out" data-notr><span class="prompt">$</span> python hello.py<br>Name: Python<br>1. Hi, Python!<br>2. Hi, Python!<br>3. Hi, Python!</div>`
            : `<pre>${highlight(`# 나의 첫 파이썬 프로그램\nname = input("이름: ")\nfor i in range(3):\n    print(f"{i + 1}. 안녕, {name}!")`)}</pre>
          <div class="mockup-out"><span class="prompt">$</span> python hello.py<br>이름: 파이썬<br>1. 안녕, 파이썬!<br>2. 안녕, 파이썬!<br>3. 안녕, 파이썬!</div>`}
        </div>
      </section>

      ${(() => { const n = nextStep(); return `<div class="today card">
        ${Mascot.coach(n ? "idle" : "cheer", n ? `<span class="muted" style="font-size:13px">오늘의 추천 학습</span><div class="today-title">${esc(n.text)}</div><div class="muted" style="font-size:14px">${esc(Mascot.tip())}</div>` : `<div class="today-title">모든 학습을 끝냈어요! 정말 대단해요.</div><div class="muted" style="font-size:14px">문제은행 모의고사로 실력을 점검해 보세요.</div>`, { size: 84, name: false })}
        <a class="btn primary" href="${n ? n.href : "#/bank"}">${n ? "바로 시작하기 →" : "모의고사 보러 가기 →"}</a></div>`; })()}

      <div class="card qr-card">
        <button class="qr-img" id="qrOpen" aria-label="QR코드 크게 보기"><img src="img/qr.png" alt="사이트 접속 QR코드" width="120" height="120"></button>
        <div class="qr-text">
          <span class="muted" style="font-size:13px">📱 휴대폰으로 접속하기</span>
          <div class="today-title">QR코드를 찍으면 이 사이트가 바로 열려요</div>
          <div class="muted qr-url" data-notr>${esc(SITE_URL)}</div>
        </div>
        <button class="btn" id="qrBig">⛶ 크게 보기</button>
      </div>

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

  /* ================= 설명 듣기 (브라우저 내장 한국어 음성) ================= */
  const Narrator = (() => {
    const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
    const RATES = [0.8, 1, 1.2, 1.5];
    let queue = [], idx = 0, gen = 0, playing = false, paused = false, label = "", title = "", rate = RATES.includes(Number(S.ttsRate)) ? Number(S.ttsRate) : 1;
    let bar = null, cur = null;
    if (synth) synth.addEventListener?.("voiceschanged", () => {});
    function voice() {
      const en = LANG() === "en";
      const vs = synth.getVoices().filter((v) => (en ? /^en[-_]US/i : /^ko/i).test(v.lang));
      for (const re of en ? [/Natural|Online/i, /Google US/i, /Aria|Jenny|Guy|Samantha|Alex/i] : [/Google/i, /Natural|Online/i, /SunHi|InJoon|Heami|Yuna|Sora/i]) { const v = vs.find((x) => re.test(x.name)); if (v) return v; }
      return vs[0] || null;
    }
    function mark(el) {
      if (cur) cur.classList.remove("speaking");
      cur = el || null;
      if (!cur) return;
      cur.classList.add("speaking");
      const r = cur.getBoundingClientRect();
      if (r.top < 80 || r.bottom > window.innerHeight - 90) cur.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    function ensureBar() {
      if (bar) return bar;
      bar = document.createElement("div");
      bar.className = "tts-bar no-print"; bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "설명 듣기 재생기");
      bar.innerHTML = `<span class="tts-eq" aria-hidden="true"><i></i><i></i><i></i></span><span class="tts-label"></span><span class="tts-pos"></span>
        <button class="tts-b" data-a="prev" aria-label="이전 문단">⏮</button><button class="tts-b tts-main" data-a="toggle" aria-label="일시정지">⏸</button><button class="tts-b" data-a="next" aria-label="다음 문단">⏭</button>
        <button class="tts-b tts-rate" data-a="rate" aria-label="읽기 속도">1.0x</button><button class="tts-b" data-a="stop" aria-label="듣기 종료">✕</button>`;
      document.body.appendChild(bar);
      bar.onclick = (e) => {
        const a = e.target.closest("[data-a]")?.dataset.a;
        if (a === "toggle") toggle(); else if (a === "stop") stop(); else if (a === "next") jump(1); else if (a === "prev") jump(-1);
        else if (a === "rate") { rate = RATES[(RATES.indexOf(rate) + 1) % RATES.length]; S.ttsRate = rate; save(); if (playing && !paused) speakAt(idx); updateBar(); }
      };
      return bar;
    }
    function updateBar() {
      if (!bar) return;
      bar.classList.toggle("show", playing); bar.classList.toggle("paused", paused);
      $(".tts-label", bar).textContent = title;
      $(".tts-pos", bar).textContent = queue.length ? `${Math.min(idx + 1, queue.length)} / ${queue.length}` : "";
      const m = $(".tts-main", bar); m.textContent = paused ? "▶" : "⏸"; m.setAttribute("aria-label", paused ? "계속 듣기" : "일시정지");
      $(".tts-rate", bar).textContent = rate.toFixed(1) + "x";
      $$(".say-btn").forEach((b) => b.classList.toggle("on", playing && b.dataset.sayKey === label));
    }
    function speakAt(i) {
      const my = ++gen;
      synth.cancel();
      if (i >= queue.length) { stop(); return; }
      idx = i; mark(queue[i].el); updateBar();
      const u = new SpeechSynthesisUtterance(queue[i].text);
      u.lang = LANG() === "en" ? "en-US" : "ko-KR"; const v = voice(); if (v) u.voice = v; u.rate = rate * 0.95; u.pitch = 0.95; // 강의처럼 차분한 속도와 톤
      u.onend = () => { if (my === gen && playing && !paused) speakAt(idx + 1); };
      u.onerror = (e) => { if (my !== gen || e.error === "interrupted" || e.error === "canceled") return; speakAt(idx + 1); };
      synth.speak(u);
    }
    function play(items, lbl, ttl) {
      if (!synth) { toast("이 브라우저는 음성 읽기를 지원하지 않아요. 크롬이나 엣지를 사용해 주세요.", "oops"); return; }
      // 문장 단위로 나눠 읽기 (긴 문장은 일부 브라우저에서 중간에 끊기므로 쉼표에서 한 번 더 나눔)
      items = items.filter((x) => x.text && x.text.trim()).flatMap((x) => x.text.split(/(?<=[^\d\s][.!?])\s+/).flatMap((s) => {
        if (s.length <= 140) return [s];
        const out = []; let buf = "";
        for (const part of s.split(/(?<=,)\s+/)) { if ((buf + " " + part).length > 140 && buf) { out.push(buf); buf = part; } else buf = buf ? buf + " " + part : part; }
        if (buf) out.push(buf); return out;
      }).filter((s) => s.trim()).map((text) => ({ el: x.el, text })));
      if (!items.length) return;
      if (!voice() && synth.getVoices().length) toast("한국어 음성이 없어 기본 음성으로 읽어요. 크롬·엣지에서 더 자연스럽게 들려요.", "think");
      queue = items; playing = true; paused = false; label = lbl; title = ttl || "";
      ensureBar(); speakAt(0);
    }
    function stop() { gen++; playing = false; paused = false; queue = []; synth && synth.cancel(); mark(null); updateBar(); }
    function toggle() {
      if (!playing) return;
      if (paused) { paused = false; speakAt(idx); } else { paused = true; gen++; synth.cancel(); }
      updateBar();
    }
    function jump(d) { if (playing) { paused = false; speakAt(Math.max(0, Math.min(queue.length - 1, idx + d))); } }
    return { play, stop, get playing() { return playing; }, get label() { return label; }, supported: !!synth };
  })();

  // 화면의 설명을 듣기 좋은 문장으로: 코드 기호는 우리말로 바꿔 읽는다
  // 기호 하나만 있을 때는 '기호 이름'으로 읽는다. 뜻(더하기·크다 등)과 겹치지 않도록 모양 이름을 쓴다.
  const SYMBOL_NAMES = { "+": "플러스", "-": "마이너스", "*": "별표", "/": "슬래시", "//": "슬래시 두 개", "%": "퍼센트", "**": "별표 두 개", "=": "등호", "==": "등호 두 개", "!=": "느낌표 등호", ">": "오른쪽 꺾쇠", "<": "왼쪽 꺾쇠", ">=": "오른쪽 꺾쇠 등호", "<=": "왼쪽 꺾쇠 등호", "( )": "괄호", "()": "괄호", "#": "샵", ":": "콜론", "_": "언더바", "+=": "플러스 등호", "-=": "마이너스 등호", "\\n": "역슬래시 n", "\\t": "역슬래시 t", "and": "and", "or": "or", "not": "not" };

  /* ----- 강의 말투 변환 ----- */
  const HANGUL = (ch) => { const c = ch.charCodeAt(0); return c >= 0xac00 && c <= 0xd7a3; };
  const jongOf = (ch) => (ch.charCodeAt(0) - 0xac00) % 28;
  const withJong = (ch, j) => { const c = ch.charCodeAt(0) - 0xac00; return String.fromCharCode(0xac00 + c - (c % 28) + j); };
  // 받침 유무 (숫자·영문은 우리말 발음 기준으로 대략 판단)
  function hasBatchim(w) {
    const c = String(w).replace(/[\s.,!?)\]"'’”]+$/, "").slice(-1);
    if (!c) return false;
    if (HANGUL(c)) return jongOf(c) !== 0;
    if (/\d/.test(c)) return "013678".includes(c);
    if (/[a-z]/i.test(c)) return /[lmnr]/i.test(c);
    return false;
  }
  const josa = (w, a, b) => w + (hasBatchim(w) ? a : b); // josa(x,"은","는"), ("이","가"), ("을","를")
  // 문장 끝 '~이다/~한다/~하자'를 강의체 '~입니다/~합니다/~합시다'로
  const LET_STEMS = "하보쓰이두주가오내읽찾넣히지말알";
  function polite(text) {
    return text.replace(/([가-힣])(다|자)(?=\)?\s*[.!?]|\)?\s*$)/g, (m, s, end) => {
      const j = jongOf(s);
      if (s === "니" || s === "시") return m;          // 이미 '~니다/~시다' (두 번 바꾸지 않음)
      if (end === "자") return LET_STEMS.includes(s) ? (j === 8 || !j ? withJong(s, 17) + "시다" : s + "읍시다") : m; // 말자→맙시다
      if (s === "는") return "습니다";                 // 읽는다 → 읽습니다
      if (j === 4) return withJong(s, 17) + "니다";    // 한다 → 합니다, 된다 → 됩니다
      if (j) return s + "습니다";                       // 있다 → 있습니다
      return withJong(s, 17) + "니다";                  // 이다 → 입니다, 크다 → 큽니다
    });
  }
  const ORD = ["첫 번째", "두 번째", "세 번째", "네 번째", "다섯 번째", "여섯 번째", "일곱 번째", "여덟 번째", "아홉 번째", "열 번째", "열한 번째", "열두 번째", "열세 번째", "열네 번째", "열다섯 번째"];
  const FIRSTS = ["첫째", "둘째", "셋째", "넷째", "다섯째", "여섯째", "일곱째", "여덟째", "아홉째", "열째"];
  const clean = (s) => s.replace(/\[([^\]]*)\]/g, "$1,").replace(/\s+/g, " ").trim();
  const endDot = (s) => (/[.!?]\)?$/.test(s) ? s : s + ".");
  Object.assign(SYMBOL_NAMES, { "*=": "별표 등호", "/=": "슬래시 등호", "//=": "슬래시 두 개 등호", "%=": "퍼센트 등호", "**=": "별표 두 개 등호", "[ ]": "대괄호", "[]": "대괄호", "{ }": "중괄호", "{}": "중괄호", ",": "쉼표", ".": "점", "'": "작은따옴표", '"': "큰따옴표", "\\": "역슬래시" });
  // 단어 중복 제거: "등호 등호", "언더바(언더바)", "소괄호 괄호" → 한 번만
  function dedupeWords(s) {
    const tk = s.split(/\s+/), out = [];
    const core = (w) => w.replace(/[^\p{L}]/gu, ""); // 글자만 비교 (숫자 "0"이 "-10" 뒤에서 지워지지 않도록)
    for (const w of tk) {
      const prev = out.length ? core(out[out.length - 1]) : "", c = core(w);
      if (c.length >= 2 && prev && prev.endsWith(c) && /^[()\p{L}]+$/u.test(w)) { out.push(w.replace(c, "")); continue; }
      out.push(w);
    }
    return out.join(" ").replace(/\(\s*\)/g, "").replace(/\s+([,.)])/g, "$1").replace(/\s+/g, " ").trim();
  }
  function sayCode(t) {
    const k = t.trim();
    if (SYMBOL_NAMES[k]) return ` ${SYMBOL_NAMES[k]} `;
    // 따옴표 안의 글자는 그대로 (예: "/".join → 슬래시 join)
    const strs = [];
    t = t.replace(/(["'])(.*?)\1/g, (m, q, s) => { strs.push(SYMBOL_NAMES[s.trim()] || s.replace(/[{}]/g, " ")); return ` \u0001${strs.length - 1}\u0001 `; });
    // 단축키: "Ctrl + /" → "컨트롤 슬래시", "Ctrl + + / Ctrl + -" → "컨트롤 플러스 또는 컨트롤 마이너스"
    const KEYS = { Ctrl: "컨트롤", Shift: "시프트", Cmd: "커맨드", Alt: "알트" };
    if (/\b(Ctrl|Shift|Cmd|Alt|Tab)\b/.test(t)) {
      t = t.replace(/\s\/\s/g, " 또는 ").replace(/\b(Ctrl|Shift|Cmd|Alt)\s*\+\s*/g, (m, k) => KEYS[k] + " \u0002")
        .replace(/\u0002(\S+)/g, (m, key) => (SYMBOL_NAMES[key] || (key === "`" ? "백틱" : key)) + " ").replace(/\u0002/g, "");
      return " " + t.replace(/→/g, ", 그다음 ").replace(/\s+/g, " ") + " ";
    }
    t = t
      .replace(/(\u0001\d+\u0001)\s*%/g, "$1 퍼센트 ").replace(/%(?=\s*(포매팅|기호|연산자|문자))/g, " 퍼센트 ")                                 // "문자열" % 값 → 포매팅 기호
      .replace(/\[([^\]]*)\]/g, (m, inner) => ` 대괄호 ${inner.replace(/:/g, " 콜론 ")} `) // s[1:4] → s 대괄호 1 콜론 4
      .replace(/%(\.\d+)?([dsf])\b/g, (m, p, c) => ` 퍼센트 ${p ? "점 " + p.slice(1) + " " : ""}${c} `)
      .replace(/\(\)/g, "").replace(/==/g, " 같다 ").replace(/!=/g, " 같지 않다 ").replace(/>=/g, " 크거나 같다 ").replace(/<=/g, " 작거나 같다 ")
      .replace(/\/\/=/g, " 몫을 구해서 저장 ").replace(/\*\*=/g, " 거듭제곱해서 저장 ").replace(/\*=/g, " 곱해서 저장 ").replace(/\/=/g, " 나누어서 저장 ").replace(/%=/g, " 나머지를 구해서 저장 ")
      .replace(/\/\//g, " 몫 나누기 ").replace(/\*\*/g, " 거듭제곱 ").replace(/\+=/g, " 더해서 저장 ").replace(/-=/g, " 빼서 저장 ").replace(/=/g, " 등호 ")
      .replace(/%/g, " 나머지 ").replace(/\*/g, " 곱하기 ").replace(/\//g, " 나누기 ").replace(/>/g, " 크다 ").replace(/</g, " 작다 ")
      .replace(/\+/g, " 더하기 ").replace(/ - /g, " 빼기 ").replace(/→/g, ", ")
      .replace(/\\n/g, " 역슬래시 n ").replace(/\\t/g, " 역슬래시 t ").replace(/#/g, " 샵 ").replace(/_/g, " 언더바 ")
      .replace(/(?<!\d)\.|\.(?!\d)/g, " ") // 2.5 같은 소수점은 남기고 나머지 마침표 제거
      .replace(/[\[\]{}`:;,()]/g, " ");
    return " " + t.replace(/\u0001(\d+)\u0001/g, (m, i) => strs[+i]).replace(/\s+/g, " ") + " ";
  }
  // "A → B, C → D" 예시를 "A는 B가 되고, C는 D가 됩니다"로
  function sayArrows(raw) {
    const clauses = raw.split(/,\s*(?=[^,]*→)/).map((c) => c.split("→").map((x) => sayCode(x).trim()));
    return clauses.map(([a, b], i) => `${josa(a, "은", "는")} ${josa(b || "", "이", "가")} ${i === clauses.length - 1 ? "됩니다" : "되고"}`).join(", ");
  }
  // 표 칸: 화살표 예시 / 기호·수식이 들어 있으면 코드처럼 / 아니면 문장으로
  const orSlash = (s) => s.replace(/(?<=[가-힣])\s*\/\s*(?=[가-힣A-Za-z])|(?<=[가-힣A-Za-z])\s+\/\s+(?=[가-힣])/g, " 또는 "); // "열기/닫기" → "열기 또는 닫기"
  const sayCell = (td, header = "") => {
    const raw = orSlash(td.textContent);
    if (raw.includes("→") && /^예/.test(header.replace(/\s/g, ""))) return sayArrows(raw); // 예시 열: "A는 B가 됩니다"
    return dedupeWords((/[=+*/%<>{}\[\]]|\w\(|\(\s*\)|^\s*-\s*$|\d - \d/.test(raw) ? sayCode(raw) : sayText(td)).trim());
  };
  function sayText(el) {
    const c = el.cloneNode(true);
    c.querySelectorAll("code").forEach((x) => x.replaceWith(sayCode(x.textContent)));
    const t = orSlash(c.textContent).replace(/\*\*/g, "").replace(/→/g, ", ").replace(/[•▶▷✓☆★—]/g, " ").replace(/\p{Extended_Pictographic}️?/gu, " ")
      .replace(/\s\*\s/g, " 곱하기 ").replace(/\bCtrl\s*\+\s*/g, "컨트롤 ").replace(/\bShift\s*\+\s*/g, "시프트 ");
    return dedupeWords(t);
  }
  // 표 한 줄을 강의 문장으로: "플러스 기호는 더하기를 뜻합니다. 예를 들어 5 더하기 2는 7입니다."
  function tableRowSentence(head, cells, isSymbol) {
    const H = head.map((h) => h.replace(/\s+/g, ""));
    const find = (re) => H.findIndex((h, i) => i > 0 && re.test(h));
    const iMean = find(/(뜻|의미|설명|하는일|역할|기능|용도|특징)/), iEx = find(/^예/), iRes = find(/^결과/);
    const used = new Set([0]);
    let subj = cells[0];
    if (isSymbol) subj = `${subj} 기호`;
    const parts = [];
    if (iMean > 0 && cells[iMean]) {
      used.add(iMean);
      let m = cells[iMean].replace(/\.$/, "");
      const note = (m.match(/\s*\(([^()]*)\)\s*$/) || [])[1];
      if (note) m = m.replace(/\s*\([^()]*\)\s*$/, "");
      const S0 = josa(subj, "은", "는");
      if (/다$/.test(m)) parts.push(`${S0} ${polite(m)}`);                                   // 문장형 설명
      else if (/[가-힣]가\?$/.test(m)) parts.push(`${S0} ${m.replace(/가\?$/, "지")} 비교합니다`); // "같은가?" → "같은지 비교합니다"
      else parts.push(`${S0} ${m}${hasBatchim(m) ? "을" : "를"} ${note ? `뜻하며, ${note}입니다` : "뜻합니다"}`);
    } else parts.push(`${head[0]}, ${subj}`);
    if (iEx > 0 && cells[iEx]) {
      used.add(iEx);
      const ex = cells[iEx];
      if (iRes > 0 && cells[iRes]) { used.add(iRes); parts.push(`예를 들어 ${josa(ex, "은", "는")} ${cells[iRes]}입니다`); }
      else parts.push(/됩니다$/.test(ex) ? `예를 들어 ${ex}` : `예를 들면 ${ex}`);
    }
    // 나머지 열: "헤더 값" — 앞에서 이미 말한 값과 같으면 생략 (중복 방지)
    const said = new Set(parts.join(" ").replace(/\s+/g, "").split(/[.,]/));
    cells.forEach((v, i) => { if (!used.has(i) && v && !said.has(v.replace(/\s+/g, ""))) parts.push(`${josa(head[i], "은", "는")} ${v}`); });
    return parts.map((p) => endDot(p)).join(" ");
  }
  /* ----- 영어 강의 읽기 ----- */
  const SYM_EN = { "+": "plus sign", "-": "minus sign", "*": "asterisk", "/": "slash", "//": "double slash", "%": "percent sign", "**": "double asterisk", "=": "equals sign", "==": "double equals sign", "!=": "not-equals sign", ">": "greater-than sign", "<": "less-than sign", ">=": "greater-than-or-equal sign", "<=": "less-than-or-equal sign", "+=": "plus-equals", "-=": "minus-equals", "*=": "times-equals", "/=": "slash-equals", "//=": "double-slash-equals", "%=": "percent-equals", "**=": "power-equals", "( )": "parentheses", "()": "parentheses", "[ ]": "square brackets", "[]": "square brackets", "{ }": "curly braces", "{}": "curly braces", ",": "comma", ".": "dot", ":": "colon", "_": "underscore", "#": "hash sign", "'": "single quote", '"': "double quote", "\\": "backslash", "\\n": "backslash n", "\\t": "backslash t" };
  const ORD_EN = ["First", "Second", "Third", "Fourth", "Fifth", "Sixth", "Seventh", "Eighth", "Ninth", "Tenth"];
  function sayCodeEn(t) {
    const k = t.trim();
    if (SYM_EN[k]) return ` ${SYM_EN[k]} `;
    const strs = [];
    t = t.replace(/(["'])(.*?)\1/g, (m, q, s) => { strs.push(SYM_EN[s.trim()] || s.replace(/[{}]/g, " ")); return ` \u0001${strs.length - 1}\u0001 `; });
    if (/\b(Ctrl|Shift|Cmd|Alt|Tab)\b/.test(t)) return " " + t.replace(/\s*\+\s*(\S)/g, (m, c) => " " + (SYM_EN[c] || c)).replace(/\s\/\s/g, " or ").replace(/`/g, "backtick").replace(/→/g, ", then ").replace(/\s+/g, " ") + " ";
    t = t.replace(/(\u0001\d+\u0001)\s*%/g, "$1 percent ").replace(/\[([^\]]*)\]/g, (m, i) => ` bracket ${i.replace(/:/g, " colon ")} `)
      .replace(/%(\.\d+)?([dsf])\b/g, (m, p, c) => ` percent ${p ? "dot " + p.slice(1) + " " : ""}${c} `)
      .replace(/\(\)/g, "").replace(/==/g, " is equal to ").replace(/!=/g, " is not equal to ").replace(/>=/g, " is greater than or equal to ").replace(/<=/g, " is less than or equal to ")
      .replace(/\/\/=/g, " floor-divide-equals ").replace(/\*\*=/g, " power-equals ").replace(/\*=/g, " times-equals ").replace(/\/=/g, " divide-equals ").replace(/%=/g, " modulo-equals ").replace(/\+=/g, " plus-equals ").replace(/-=/g, " minus-equals ")
      .replace(/\/\//g, " floor divided by ").replace(/\*\*/g, " to the power of ").replace(/=/g, " equals ").replace(/%/g, " modulo ").replace(/\*/g, " times ").replace(/\//g, " divided by ")
      .replace(/>/g, " is greater than ").replace(/</g, " is less than ").replace(/\+/g, " plus ").replace(/ - /g, " minus ").replace(/→/g, " gives ")
      .replace(/\\n/g, " backslash n ").replace(/\\t/g, " backslash t ").replace(/#/g, " hash ").replace(/_/g, " underscore ")
      .replace(/(?<!\d)\.|\.(?!\d)/g, " ").replace(/[\[\]{}`:;,()]/g, " ");
    return " " + t.replace(/\u0001(\d+)\u0001/g, (m, i) => strs[+i]).replace(/\s+/g, " ") + " ";
  }
  function sayTextEn(el) {
    const c = el.cloneNode(true);
    c.querySelectorAll("code").forEach((x) => x.replaceWith(sayCodeEn(x.textContent)));
    return c.textContent.replace(/\*\*/g, "").replace(/→/g, ", ").replace(/[•▶▷✓☆★—]/g, " ").replace(/\p{Extended_Pictographic}️?/gu, " ")
      .replace(/\s\*\s/g, " times ").replace(/\s+/g, " ").replace(/\s+([,.)])/g, "$1").trim();
  }
  const endDotEn = (s) => (/[.!?]\)?$/.test(s) ? s : s + ".");
  function sayItemsEn(root) {
    const items = [];
    root.querySelectorAll("[data-say]").forEach((el) => {
      const kind = el.dataset.say;
      if (kind === "table") {
        const head = [...el.querySelectorAll("th")].map((th) => sayTextEn(th));
        const H = head.map((h) => h.toLowerCase());
        const find = (re) => H.findIndex((h, i) => i > 0 && re.test(h));
        const iMean = find(/mean|descript|what it does|does|role|function|purpose|feature|use/), iEx = find(/^e\.?g|example/), iRes = find(/^result|output/);
        el.querySelectorAll("tbody tr").forEach((tr) => {
          const tds = [...tr.children];
          const raw = tds.map((td) => td.textContent.trim());
          const cells = tds.map((td, ci) => {
            const r = td.textContent;
            if (r.includes("→") && ci === iEx) return r.split(/,\s*(?=[^,]*→)/).map((c) => sayCodeEn(c).trim()).join(", "); // 예시: "A → B" → "A gives B"
            if (r.includes("→")) { // 메뉴 경로: "A → B" → "A, then B"
              const c = td.cloneNode(true), w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT);
              while (w.nextNode()) w.currentNode.nodeValue = w.currentNode.nodeValue.replace(/→/g, " \u0003 ");
              return sayTextEn(c).replace(/\s*\u0003\s*/g, ", then ");
            }
            return (/[=+*/%<>{}\[\]]|\w\(|\(\s*\)|^\s*-\s*$|\d - \d/.test(r) ? sayCodeEn(r) : sayTextEn(td)).trim();
          });
          let subj = cells[0];
          if (SYM_EN[raw[0]]) subj = `The ${subj}`;
          const parts = [], used = new Set([0]);
          if (iMean > 0 && cells[iMean]) {
            used.add(iMean);
            const m0 = cells[iMean].replace(/\.$/, ""), m = m0.charAt(0).toLowerCase() + m0.slice(1);
            if (m.endsWith("?")) parts.push(`${subj} asks: ${m}`);                                   // "is x equal to y?"
            else if (/^[a-z]+s\b/.test(m) && !/^(is|this|was|has)\b/.test(m)) parts.push(`${subj} ${m}`); // "converts to an integer"
            else if (cells[iMean].endsWith(".") && /\s/.test(m0)) parts.push(`${subj}: ${m0}`);       // full sentence
            else parts.push(`${subj} means ${m}`);
          }
          else parts.push(`${head[0]}: ${subj}`);
          if (iEx > 0 && cells[iEx]) { used.add(iEx); if (iRes > 0 && cells[iRes]) { used.add(iRes); parts.push(`For example, ${cells[iEx]} gives ${cells[iRes]}`); } else parts.push(`For example, ${cells[iEx]}`); }
          const said = parts.join(" ").toLowerCase();
          cells.forEach((v, i) => { if (!used.has(i) && v && !said.includes(v.toLowerCase())) parts.push(`${head[i]}: ${v}`); });
          items.push({ el: tr, text: parts.map(endDotEn).join(" ") });
        });
      } else if (kind === "list") {
        const lis = [...el.querySelectorAll("li")];
        lis.forEach((li, i) => items.push({ el: li, text: (lis.length > 1 && i < ORD_EN.length ? ORD_EN[i] + ", " : "") + endDotEn(sayTextEn(li)) }));
      } else if (kind === "h") {
        const raw = sayTextEn(el);
        if (el.closest("h2")) {
          if (/key takeaways|summary/i.test(raw)) { items.push({ el, text: "Finally, let's review the key takeaways of this chapter." }); return; }
          const m = raw.match(/^(\d+)\.\s*(.*)$/);
          items.push({ el, text: m ? `Part ${m[1]}: ${m[2].replace(/\[([^\]]*)\]/g, "$1,")}. Let's take a look.` : `Let's look at ${raw}.` });
        } else items.push({ el, text: `Next: ${raw.replace(/\[([^\]]*)\]/g, "$1,")}.` });
      } else if (kind === "tip") items.push({ el, text: "Here's a tip. " + endDotEn(sayTextEn(el.lastElementChild)) });
      else if (kind === "warn") items.push({ el, text: "Be careful here. " + endDotEn(sayTextEn(el.lastElementChild)) });
      else items.push({ el, text: endDotEn(sayTextEn(el)) });
    });
    return items;
  }
  function sayItems(root) {
    if (LANG() === "en") return sayItemsEn(root);
    const items = [];
    root.querySelectorAll("[data-say]").forEach((el) => {
      const kind = el.dataset.say;
      if (kind === "table") {
        const head = [...el.querySelectorAll("th")].map((th) => sayText(th));
        el.querySelectorAll("tbody tr").forEach((tr) => {
          const tds = [...tr.children];
          const isSymbol = !!SYMBOL_NAMES[tds[0].textContent.trim()] && !/^(and|or|not)$/.test(tds[0].textContent.trim());
          const cells = tds.map((td, i) => sayCell(td, head[i] || ""));
          items.push({ el: tr, text: polite(tableRowSentence(head, cells, isSymbol)) });
        });
      } else if (kind === "list") {
        const lis = [...el.querySelectorAll("li")];
        lis.forEach((li, i) => items.push({ el: li, text: (lis.length > 1 && i < FIRSTS.length ? FIRSTS[i] + ", " : "") + polite(endDot(sayText(li))) }));
      } else if (kind === "h") {
        const raw = sayText(el);
        if (el.closest("h2")) {
          if (/핵심 정리/.test(raw)) { items.push({ el, text: "마지막으로, 이번 장의 핵심을 정리해 보겠습니다." }); return; }
          const m = raw.match(/^(\d+)\.\s*(.*)$/);
          const t = clean(m ? m[2] : raw);
          const ord = m && ORD[+m[1] - 1] ? ORD[+m[1] - 1] + "로, " : "";
          items.push({ el, text: t.endsWith("?") ? `${ord}${t} 함께 알아보겠습니다.` : `${ord}${t}에 대해 알아보겠습니다.` });
        } else {
          const t = clean(raw);
          items.push({ el, text: /다$/.test(t) ? `이번에는, ${polite(t + ".")}` : `이번에는 ${josa(t, "을", "를")} 살펴보겠습니다.` });
        }
      } else if (kind === "tip") items.push({ el, text: "여기서 팁을 하나 드릴게요. " + polite(endDot(sayText(el.lastElementChild))) });
      else if (kind === "warn") items.push({ el, text: "주의할 점이 있습니다. " + polite(endDot(sayText(el.lastElementChild))) });
      else items.push({ el, text: polite(endDot(sayText(el))) });
    });
    return items;
  }

  /* ---------- 개념 학습 ---------- */
  function learnCoach(ch, read) {
    const readN = read.size, secN = ch.sections.length;
    const msg = readN === 0
      ? `이번 장에서는 ${esc(ch.summary)}<br><span class="muted">예제는 ▶ 실행으로 직접 돌려 보고, 값을 바꿔 다시 실행해 보세요. 다 읽은 섹션은 아래 <b>'이해했어요'</b>를 눌러 체크해요.</span>`
      : readN < secN ? `좋아요! ${secN}개 섹션 중 <b>${readN}개</b>를 끝냈어요. 다음은 <b>${esc(ch.sections[ch.sections.findIndex((_, i) => !read.has(i))].title)}</b> 차례예요.`
      : `개념 학습 완료! ${ch.quiz.length ? "이제 문제로 확인해 볼까요? 바로 풀어야 오래 기억에 남아요." : "다음 장으로 넘어가 볼까요?"}`;
    return Mascot.coach(readN >= secN ? "cheer" : readN ? "happy" : "idle", msg, { cls: "coach-card" });
  }
  function tabLearn(ch, host) {
    const read = new Set(S.read[ch.id] || []);
    const canSay = Narrator.supported;
    const sayBtn = (key, label) => (canSay ? `<button class="say-btn no-print" data-say-key="${esc(key)}" aria-label="${esc(label)} 설명 듣기">🔊 <span>듣기</span></button>` : "");
    host.innerHTML = `
      <div id="learn-coach">${learnCoach(ch, read)}</div>
      ${canSay ? `<div class="say-all no-print"><button class="btn sm" id="sayAll">🔊 이 장 개념 전체 듣기</button><span class="muted">설명을 소리로 들으며 따라 읽어 보세요. 코드는 읽지 않아요.</span></div>` : ""}
      <div class="card objectives">
        <div><h3 style="margin:0 0 8px">🎯 학습 목표</h3><ol>${ch.objectives.map((o) => `<li>${md(o)}</li>`).join("")}</ol></div>
        <div><h3 style="margin:0 0 8px">🔑 핵심 키워드</h3><div class="kw">${(ch.keywords || []).map((k) => `<span>${esc(k)}</span>`).join("")}</div></div>
      </div>
      <nav class="toc" aria-label="이 장의 섹션">${ch.sections.map((s, i) => `<a href="#sec-${i}" data-go="${i}" class="${read.has(i) ? "done" : ""}">${read.has(i) ? "✓ " : ""}${esc(s.title)}</a>`).join("")}</nav>
      ${ch.sections.map((s, i) => `
        <section class="card lesson" id="sec-${i}">
          <h2><span data-say="h">${esc(s.title)}</span> <span class="tag green" ${read.has(i) ? "" : "hidden"}>완료</span><span class="spacer"></span>${sayBtn(`${ch.id}-${i}`, s.title)}</h2>
          ${s.blocks.map((b, bi) => block(b, `${i}-${bi}`)).join("")}
          <div class="section-done no-print"><button class="btn ${read.has(i) ? "" : "primary"}" data-done="${i}">${read.has(i) ? "✓ 학습 완료됨 (취소)" : "✓ 이 내용을 이해했어요"}</button></div>
        </section>`).join("")}
      <section class="card summary-card" id="sec-sum"><h2 style="margin:0 0 10px;font-size:19px"><span data-say="h">📌 핵심 정리</span><span class="spacer"></span>${sayBtn(`${ch.id}-sum`, "핵심 정리")}</h2><ul data-say="list">${ch.summaryPoints.map((p) => `<li>${md(p)}</li>`).join("")}</ul>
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
    // 설명 듣기: 섹션별 / 핵심 정리 / 장 전체
    $$(".say-btn", host).forEach((b) => (b.onclick = () => {
      const key = b.dataset.sayKey;
      if (Narrator.playing && Narrator.label === key) { Narrator.stop(); return; }
      const sec = key.endsWith("-sum") ? $("#sec-sum", host) : $(`#sec-${key.split("-")[1]}`, host);
      Narrator.play(sayItems(sec), key, key.endsWith("-sum") ? "핵심 정리" : ch.sections[Number(key.split("-")[1])].title);
    }));
    if ($("#sayAll", host)) $("#sayAll", host).onclick = () => {
      const key = `${ch.id}-all`;
      if (Narrator.playing && Narrator.label === key) { Narrator.stop(); return; }
      const en = LANG() === "en";
      const items = [{ el: $(".ch-head h1"), text: en ? `Hello everyone. In this session, we'll study Chapter ${ch.id}: ${ch.title.replace(/·/g, ",")}.` : `안녕하세요. 이번 시간에는 ${ch.id}장, ${ch.title.replace(/·/g, ",")}에 대해 공부하겠습니다.` }];
      $$(".lesson, #sec-sum", host).forEach((sec) => items.push(...sayItems(sec)));
      items.push({ el: $("#sec-sum", host), text: en
        ? `That's the end of Chapter ${ch.id}. Great work! ${ch.quiz.length ? "Now try the practice questions to check what you've learned." : "See you in the next chapter."}`
        : `여기까지 ${ch.id}장 개념 설명이었습니다. 수고 많았습니다. ${ch.quiz.length ? "이제 문제를 풀면서 오늘 배운 내용을 꼭 확인해 보세요." : "다음 장에서 만나요."}` });
      Narrator.play(items, key, `${ch.id}장 전체`);
    };
    // 해시 라우터와 겹치지 않도록 목차 링크는 스크롤만 처리
    $$("[data-go]", host).forEach((a) => (a.onclick = (e) => { e.preventDefault(); $(`#sec-${a.dataset.go}`).scrollIntoView({ behavior: "smooth", block: "start" }); }));
    // '이해했어요'는 해당 부분만 갱신 (예제 코드에 고친 내용이 지워지지 않도록 전체를 다시 그리지 않음)
    $$("[data-done]", host).forEach((btn) => (btn.onclick = () => {
      const i = Number(btn.dataset.done);
      const arr = new Set(S.read[ch.id] || []);
      const on = !arr.has(i);
      if (on) { arr.add(i); toast(arr.size === ch.sections.length ? "이 장의 개념을 모두 학습했어요!" : "학습 완료! 잘하고 있어요", arr.size === ch.sections.length ? "cheer" : "happy"); } else arr.delete(i);
      S.read[ch.id] = [...arr]; save();
      btn.className = "btn " + (on ? "" : "primary");
      btn.textContent = on ? "✓ 학습 완료됨 (취소)" : "✓ 이 내용을 이해했어요";
      $(`#sec-${i} h2 .tag`, host).hidden = !on;
      const t = $(`.toc [data-go="${i}"]`, host);
      t.classList.toggle("done", on); t.textContent = (on ? "✓ " : "") + ch.sections[i].title;
      $("#learn-coach", host).innerHTML = learnCoach(ch, arr);
      refreshCounts(ch);
    }));
  }
  function block(b, key) {
    switch (b.t) {
      case "p": return `<p data-say="p">${md(b.text)}</p>`;
      case "h": return `<h3 data-say="h">${md(b.text)}</h3>`;
      case "tip": return `<div class="callout tip" data-say="tip"><span class="ci">TIP</span><div>${md(b.text)}</div></div>`;
      case "warn": return `<div class="callout warn" data-say="warn"><span class="ci">주의</span><div>${md(b.text)}</div></div>`;
      case "list": return `<ul data-say="list">${b.items.map((x) => `<li>${md(x)}</li>`).join("")}</ul>`;
      case "table": return `<div style="overflow-x:auto"><table class="tbl" data-say="table"><thead><tr>${b.head.map((h) => `<th>${md(h)}</th>`).join("")}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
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
          ${r ? `<div class="explain ${r.correct ? "ok" : "no"}"><b class="res">${r.correct ? (r.retry ? "⭕ 재도전 성공!" : "⭕ 정답입니다!") : `❌ 오답입니다. 정답은 ${q.answer + 1}번입니다.`}</b>${md(q.explain)}</div>` : ""}
          ${r && !r.correct ? `<div class="row" style="margin-top:10px"><button class="btn sm" data-retry="${i}">↺ 해설을 읽었다면, 이 문제 다시 풀기</button></div>` : ""}
        </div>`;
      }).join("")}
      <div class="row"><a class="btn primary" href="#/ch/${ch.id}/predict">출력 예측 문제로 →</a></div>`;
    $$(".opt", host).forEach((b) => (b.onclick = () => {
      const i = Number(b.dataset.q), o = Number(b.dataset.o);
      S.qretry = S.qretry || {};
      const rk = `${ch.id}:${i}`;
      rec[i] = { chosen: o, correct: o === ch.quiz[i].answer, retry: !!S.qretry[rk] }; delete S.qretry[rk]; save();
      toast(rec[i].correct ? "정답이에요!" : "아쉬워요. 해설을 꼭 읽어 보세요", rec[i].correct ? "happy" : "oops");
      const y = window.scrollY; tabQuiz(ch, host); window.scrollTo(0, y); refreshCounts(ch);
    }));
    $$("[data-retry]", host).forEach((b) => (b.onclick = () => {
      const i = Number(b.dataset.retry);
      delete rec[i]; // 아직 답하지 않은 상태로 되돌리고, 재도전 문제임을 기록
      S.qretry = S.qretry || {}; S.qretry[`${ch.id}:${i}`] = 1;
      save();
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
          <textarea class="answer" aria-label="${i + 1}번 문제의 실행 결과 답안" data-i="${i}" placeholder="실행 결과를 그대로 적으세요 (여러 줄 가능)" ${r.correct ? "disabled" : ""}>${esc(r.answer || "")}</textarea>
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
      const was = rec[i] || {};
      rec[i] = Object.assign(was, { answer: ans, tried: true, correct: correct && !was.revealed ? true : !!was.correct, solvedAfterReveal: !!was.solvedAfterReveal || (correct && !!was.revealed) });
      if (correct && rec[i].revealed) toast("정답과 같아요! (정답을 본 뒤라 점수에는 반영되지 않아요)", "idle");
      else toast(correct ? "정확해요! 코드를 잘 읽었어요" : "한 줄씩 변수 값을 적으며 다시 따라가 봐요", correct ? "happy" : "think");
      save(); rerender();
    }));
    $$("[data-reveal]", host).forEach((b) => (b.onclick = () => { const i = b.dataset.reveal; rec[i] = Object.assign(rec[i] || {}, { revealed: true }); save(); rerender(); }));
    $$("[data-try]", host).forEach((b) => (b.onclick = () => {
      const i = b.dataset.try, el = $(`#try-${i}`, host);
      if (el.innerHTML) { el.innerHTML = ""; return; }
      codeBox(el, { code: ch.predict[i].code, stdin: ch.predict[i].stdin });
    }));
  }

  /* 채점 실패 원인을 초보자 눈높이로 추정 */
  function diagnose({ t, r }) {
    const out = norm(r.out), exp = norm(t.expected);
    if (!r.ok) {
      if (r.type === "EOFError") return "input()을 테스트 입력 줄 수보다 많이 호출했어요. 입력을 몇 번 받는지 문제의 '입력' 설명과 비교해 보세요.";
      if (r.type === "Timeout") return "실행이 끝나지 않았어요. 반복문의 조건이 언젠가 거짓이 되는지, break가 실행되는지 확인하세요.";
      return `${r.line ? r.line + "번째 줄에서 " : ""}${r.type} 오류가 났어요. ${ERR_HELP[r.type] || ""}`;
    }
    if (!out) return "아무것도 출력되지 않았어요. print()로 결과를 출력했는지 확인하세요.";
    if (out.replace(/\s+/g, "") === exp.replace(/\s+/g, "")) return "내용은 맞는데 공백이나 줄바꿈 위치가 달라요. 쉼표(,)로 출력하면 사이에 공백이 자동으로 들어가니 f-문자열로 형식을 정확히 맞춰 보세요.";
    const ol = out.split("\n"), el = exp.split("\n");
    if (ol.length > el.length && ol.slice(ol.length - el.length).join("\n") === exp) return "기대 출력 앞에 다른 줄이 더 출력됐어요. 안내 문구는 print()가 아니라 input(\"안내\") 안에 넣어야 채점에 포함되지 않아요.";
    if (ol.length !== el.length) return `출력 줄 수가 달라요. 기대 출력은 ${el.length}줄인데 내 출력은 ${ol.length}줄이에요.`;
    const k = ol.findIndex((l, i) => l !== el[i]);
    if (/^-?\d+(\.\d+)?$/.test(ol[k].split(/[: ]/).pop()) && ol[k].replace(/[\d.-]+/g, "#") === el[k].replace(/[\d.-]+/g, "#")) return `${k + 1}번째 줄의 형식은 맞는데 숫자가 달라요. 계산식이나 소수점 자릿수(%.2f 등)를 확인하세요.`;
    return `${k + 1}번째 줄부터 달라요. 기대: "${el[k]}" / 내 출력: "${ol[k]}"`;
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
          <div id="results">${rec.passed ? `<div class="banner-pass">${Mascot.svg("happy", 40)}<span>이미 통과한 문제예요. 다른 방법으로도 풀어 보세요!</span></div>` : ""}</div>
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
      box.editor.ta.readOnly = true; // 채점 중에는 편집 잠금 (채점한 코드와 저장된 코드가 어긋나지 않도록)
      const results = [];
      for (const t of p.tests) {
        const r = await Py.run(code, { stdin: t.stdin, echo: false, timeout: 5000 });
        results.push({ t, r, pass: r.ok && norm(r.out) === norm(t.expected) });
      }
      box.editor.ta.readOnly = false;
      const passN = results.filter((x) => x.pass).length, all = passN === results.length;
      rec.attempts = (rec.attempts || 0) + 1;
      if (all && !rec.passed) { rec.passed = true; rec.passedAt = new Date().toISOString(); }
      save();
      if (!host.isConnected) { if (all) toast(`${p.title} 통과!`, "cheer"); return; } // 채점 중 다른 화면으로 이동한 경우
      res.innerHTML = `
        ${all ? `<div class="banner-pass">${Mascot.svg("cheer", 44)}<span>모든 테스트 통과! 훌륭해요. (${passN}/${results.length})</span></div>`
              : `<div class="banner-fail">${Mascot.svg("think", 44)}<span>${passN}/${results.length}개 통과 — 아래 <b>파이의 진단</b>을 보고 기대 출력과 내 출력을 비교해 보세요.${rec.attempts >= 2 ? ` 막혔다면 <b>💡 힌트</b>를 열어 보는 것도 좋아요.` : ""}</span></div>`}
        <div class="results">${results.map((x, i) => `
          <div class="result ${x.pass ? "pass" : "fail"}"><div class="rh">${x.pass ? "✓" : "✗"} 테스트 ${i + 1}</div>
          ${x.pass ? "" : `<div class="diag">${Mascot.svg("think", 26)}<span><b>파이의 진단</b> · ${esc(diagnose(x))}</span></div><div class="rb"><div><b>입력</b><pre>${esc(x.t.stdin || "(없음)")}</pre></div><div><b>기대 출력</b><pre>${esc(x.t.expected)}</pre></div><div><b>내 출력</b><pre>${esc(x.r.out || "")}${x.r.ok ? "" : `\n<span style="color:var(--red)">⚠ ${x.r.line ? x.r.line + "번째 줄 · " : ""}${esc(x.r.type)}: ${esc(x.r.msg || "")}</span>\n<span class="muted">💡 ${esc(ERR_HELP[x.r.type] || "")}</span>`}</pre></div></div>`}
          </div>`).join("")}</div>
        <p class="muted" style="font-size:13px;margin-top:8px">※ 채점할 때는 input()의 안내 문구가 출력되지 않습니다. print()로 출력한 내용만 비교합니다.</p>`;
      btn.disabled = false; btn.textContent = `🧪 채점하기 (테스트 ${p.tests.length}개)`;
      if (all) {
        toast("통과! 멋져요", "cheer");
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
      ${Mascot.coach("idle", esc(Mascot.tip()), { cls: "coach-card" })}
      <div id="pg"></div>
      <div class="card" style="margin-top:16px">
        <h3 style="margin:0 0 8px">⌨ 에디터 단축키</h3>
        <div class="row" style="gap:18px;font-size:14px">
          <span><code class="inline-code">Ctrl + Enter</code> 실행</span>
          <span><code class="inline-code">Tab</code> 들여쓰기 (4칸)</span>
          <span><code class="inline-code">Shift + Tab</code> 내어쓰기</span>
          <span><code class="inline-code">:</code> 뒤 Enter → 자동 들여쓰기</span>
          <span><code class="inline-code">Esc</code> → <code class="inline-code">Tab</code> 에디터 밖으로 이동</span>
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
      Object.entries(p).forEach(([i, r]) => { if (r.tried && !r.correct && !r.solvedAfterReveal && ch.predict[i]) items.push({ ch, kind: "출력예측", i: Number(i), r }); });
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
      }).join("") : `<div class="card empty">${Mascot.svg("happy", 120)}<p>오답이 없어요! 문제를 풀다가 틀린 문제가 생기면 여기에 모입니다.</p></div>`}`);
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
      <div class="card">
        <div class="row" style="margin-bottom:14px"><h3 style="margin:0">획득한 배지</h3><span class="muted" style="font-size:14px">${(S.badges || []).length} / ${BADGES.length} · 연속 학습 ${streak()}일 · 학습한 날 ${(S.days || []).length}일</span></div>
        <div class="badges">${BADGES.map((b) => { const got = (S.badges || []).includes(b.id); return `<div class="badge-item ${got ? "got" : ""}" title="${esc(b.desc)}"><div class="badge-ico">${got ? b.icon : "🔒"}</div><b>${esc(b.name)}</b><span>${esc(b.desc)}</span></div>`; }).join("")}</div>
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
      try { const data = JSON.parse(await e.target.files[0].text()); if (!isObj(data)) throw 0; S = sanitize(data); save(); toast("기록을 가져왔어요"); viewReport(); }
      catch { toast("올바른 기록 파일이 아니에요"); }
    };
    $("#wipe").onclick = () => { if (confirm("모든 학습 기록을 삭제할까요? 되돌릴 수 없습니다.")) { S = sanitize({}); save(); toast("초기화했습니다"); viewReport(); } };
  }

  /* ================= 문제은행 (시험 대비) ================= */
  // 항목 키: "장:종류:번호"  종류 q=객관식, p=출력예측
  const bankKey = (it) => `${it.ch}:${it.kind}:${it.i}`;
  const bankItem = (it) => { const ch = chById(it.ch); return ch && (it.kind === "q" ? ch.quiz[it.i] : ch.predict[it.i]); };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const bankState = () => (S.bank = Object.assign({ history: [], wrong: {}, mastered: {}, current: null }, S.bank || {}));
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
      Object.entries(S.quiz[c.id] || {}).forEach(([i, r]) => { const k = `${c.id}:q:${i}`; if (!r.correct && !B.mastered[k]) set.add(k); });
      Object.entries(S.predict[c.id] || {}).forEach(([i, r]) => { const k = `${c.id}:p:${i}`; if (r.tried && !r.correct && !r.solvedAfterReveal && !B.mastered[k]) set.add(k); });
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
          ${Mascot.svg(res.correct === E.items.length ? "cheer" : res.correct / E.items.length >= 0.7 ? "happy" : "think", 64)}
          <div style="font-size:15px">${res.correct === E.items.length ? "만점이에요! 시험 준비 완벽해요." : res.correct / E.items.length >= 0.7 ? `좋은 점수예요! 틀린 문제 <b>${E.items.length - res.correct}개</b>만 해설로 정리하면 완벽해요.` : `틀린 문제 <b>${E.items.length - res.correct}개</b>의 해설을 꼭 확인하고, 해당 장의 개념을 한 번 더 복습해 봐요.`}</div><span class="spacer"></span>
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
          <textarea class="answer" aria-label="${n + 1}번 문제의 실행 결과 답안" data-n="${n}" placeholder="실행 결과를 그대로 적으세요" ${done ? "disabled" : ""}>${esc(a || "")}</textarea>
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
      bankState(); E.items.forEach((it, n) => { const k = bankKey(it); if (marks[n]) { delete S.bank.wrong[k]; S.bank.mastered[k] = 1; } else { S.bank.wrong[k] = 1; delete S.bank.mastered[k]; } });
      E.submitted = true; E.result = { marks, correct };
      S.bank.history.push({ at: Date.now(), label: E.label, total: E.items.length, correct });
      save(); toast(`채점 완료: ${correct} / ${E.items.length}`, correct === E.items.length ? "cheer" : "idle");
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
    Narrator.stop(); // 다른 화면으로 가면 듣기 종료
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
    $("#menu").onclick = () => { $("#sidebar")?.classList.toggle("open"); const open = $(".nav").classList.toggle("open"); $("#menu").setAttribute("aria-expanded", String(open)); };
    // 언어 전환: 저장 후 새로고침 (화면 전체를 새 언어로 다시 그림)
    const lb = $("#langBtn");
    if (lb) lb.onclick = () => { flush(); I18N.set(LANG() === "en" ? "ko" : "en"); location.reload(); };
    I18N.apply();
    // 첫 화면이 뜬 뒤 백그라운드로 파이썬 미리 불러오기
    setTimeout(() => Py.preload(), 800);
    route();
  });
})();
