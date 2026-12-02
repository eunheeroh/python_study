// 사용법: node tools/check.js data/ch3.js   (여러 파일 가능, 생략하면 data/*.js 전체)
// 1) 스키마 검사  2) 코딩문제 solution이 모든 tests 통과하는지  3) predict 정답 = 실제 출력인지
// 4) 개념 예제 중 output이 적힌 코드가 실제로 그 결과를 내는지 실행해서 확인한다.
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { spawnSync } = require("child_process");
const os = require("os");

const HARNESS = `
import sys, builtins
_lines = open(sys.argv[2], encoding="utf-8").read().split("\\n")
_it = iter(_lines)
def _input(prompt=""):
    try:
        return next(_it)
    except StopIteration:
        raise EOFError("입력값 부족")
builtins.input = _input
src = open(sys.argv[1], encoding="utf-8").read()
exec(compile(src, "<code>", "exec"), {"__name__": "__main__"})
`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "pychk-"));
const hPath = path.join(tmp, "h.py");
fs.writeFileSync(hPath, HARNESS);

function runPy(code, stdin) {
  const c = path.join(tmp, "c.py"), s = path.join(tmp, "s.txt");
  fs.writeFileSync(c, code);
  fs.writeFileSync(s, stdin || "");
  const r = spawnSync("python", ["-I", hPath, c, s], { encoding: "utf-8", timeout: 5000, env: { ...process.env, PYTHONIOENCODING: "utf-8" } });
  return { out: r.stdout || "", err: r.stderr || "", status: r.status };
}
const norm = (s) => String(s).replace(/\r/g, "").split("\n").map((l) => l.replace(/\s+$/, "")).join("\n").replace(/\n+$/, "").replace(/^\n+/, "");

let files = process.argv.slice(2);
if (!files.length) { const d = path.join(__dirname, "../data"), e = path.join(d, "en"); files = fs.readdirSync(d).filter((f) => f.endsWith(".js")).map((f) => path.join(d, f)).concat(fs.existsSync(e) ? fs.readdirSync(e).filter((f) => f.endsWith(".js")).map((f) => path.join(e, f)) : []); }
let fail = 0;
const bad = (m) => { fail++; console.log("  ✗ " + m); };

const loadChapter = (f) => {
  const chapters = [];
  const ctx = { registerChapter: (c) => chapters.push(c), registerChapterEN: (c) => chapters.push(c), String };
  vm.runInNewContext(fs.readFileSync(f, "utf-8"), ctx, { filename: f });
  return chapters;
};
for (const f of files) {
  let chapters;
  try { chapters = loadChapter(f); }
  catch (e) { console.log(`✗ ${f}: JS 문법 오류 → ${e.message}`); fail++; continue; }
  if (chapters.length !== 1) { bad(`${f}: registerChapter 호출이 1번이어야 함`); continue; }
  const ch = chapters[0];
  const isEN = /[\\/]en[\\/]/.test(path.resolve(f));
  console.log(`■ ${isEN ? "en/" : ""}${path.basename(f)} — Chapter ${ch.id} ${ch.title}`);
  // 영어판: 한국어판과 구조가 같아야 학습 기록(섹션 번호·문제 번호·코딩 id·정답 번호)이 두 언어에서 공유된다
  if (isEN) {
    if (!/registerChapterEN\s*\(/.test(fs.readFileSync(f, "utf-8"))) bad("영어판은 registerChapterEN({...})을 호출해야 함");
    const ko = loadChapter(path.join(path.dirname(path.resolve(f)), "..", path.basename(f)))[0];
    if (!ko) bad("대응하는 한국어판을 찾을 수 없음");
    else {
      if (ko.id !== ch.id) bad(`id 불일치 ${ch.id} vs ${ko.id}`);
      if (ko.sections.length !== ch.sections.length) bad(`섹션 수 불일치 en ${ch.sections.length} vs ko ${ko.sections.length}`);
      if (ko.quiz.length !== ch.quiz.length) bad(`객관식 수 불일치 en ${ch.quiz.length} vs ko ${ko.quiz.length}`);
      ko.quiz.forEach((q, i) => { if (ch.quiz[i] && ch.quiz[i].answer !== q.answer) bad(`quiz ${i + 1}: 정답 번호 불일치 en ${ch.quiz[i].answer} vs ko ${q.answer}`); if (ch.quiz[i] && ch.quiz[i].options.length !== q.options.length) bad(`quiz ${i + 1}: 보기 수 불일치`); });
      if (ko.predict.length !== ch.predict.length) bad(`출력예측 수 불일치 en ${ch.predict.length} vs ko ${ko.predict.length}`);
      if (ko.coding.map((c) => c.id).join() !== ch.coding.map((c) => c.id).join()) bad(`코딩 id 불일치 en [${ch.coding.map((c) => c.id)}] vs ko [${ko.coding.map((c) => c.id)}]`);
      if (ko.summaryPoints.length !== ch.summaryPoints.length) bad("summaryPoints 수 불일치");
    }
    const hangul = JSON.stringify(ch).match(/[가-힣]+/g);
    if (hangul) console.log(`  (참고) 한글이 남아 있음: ${[...new Set(hangul)].slice(0, 12).join(", ")}${hangul.length > 12 ? " …" : ""}`);
  }
  for (const k of ["id", "title", "short", "summary", "objectives", "sections", "summaryPoints", "quiz", "predict", "coding"]) if (ch[k] == null) bad(`필드 누락: ${k}`);
  const types = new Set(["p", "h", "code", "tip", "warn", "table", "list"]);
  (ch.sections || []).forEach((s, si) => {
    if (!s.title || !Array.isArray(s.blocks)) bad(`section ${si}: title/blocks 누락`);
    (s.blocks || []).forEach((b, bi) => {
      if (!types.has(b.t)) bad(`section ${si} block ${bi}: 알 수 없는 t=${b.t}`);
      if (b.t === "code" && typeof b.output === "string" && !b.noCheck) {
        const r = runPy(b.code, b.stdin);
        const isErr = /^\w+Error/.test(b.output.trim());
        if (isErr) { if (!r.err.includes(b.output.trim().split(":")[0])) bad(`[예제] "${s.title}" block ${bi}: 기대 오류 ${b.output.trim().split(":")[0]} 미발생`); }
        else if (norm(r.out) !== norm(b.output)) bad(`[예제] "${s.title}" block ${bi}: output 불일치\n     기대: ${JSON.stringify(norm(b.output))}\n     실제: ${JSON.stringify(norm(r.out))} ${r.err.slice(-200)}`);
      }
      if (b.t === "code" && b.output == null && !b.noCheck) {
        const r = runPy(b.code, b.stdin);
        if (r.status !== 0 && !/Error/.test(b.expectError || "")) bad(`[예제] "${s.title}" block ${bi}: 실행 오류 → ${r.err.trim().split("\n").pop()}`);
      }
    });
  });
  (ch.quiz || []).forEach((q, i) => {
    if (!q.q || !Array.isArray(q.options) || q.options.length < 2) bad(`quiz ${i + 1}: q/options 이상`);
    if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length)) bad(`quiz ${i + 1}: answer 인덱스 범위 밖`);
    if (!q.explain) bad(`quiz ${i + 1}: explain 누락`);
    if (!["교재", "추가"].includes(q.source)) bad(`quiz ${i + 1}: source는 교재/추가`);
  });
  (ch.predict || []).forEach((p, i) => {
    const r = runPy(p.code, p.stdin);
    if (r.status !== 0) bad(`predict ${i + 1}: 실행 오류 ${r.err.trim().split("\n").pop()}`);
    else if (norm(r.out) !== norm(p.answer)) bad(`predict ${i + 1}: 정답 불일치\n     answer: ${JSON.stringify(norm(p.answer))}\n     실제  : ${JSON.stringify(norm(r.out))}`);
  });
  const ids = new Set();
  (ch.coding || []).forEach((c, i) => {
    if (!c.id || ids.has(c.id)) bad(`coding ${i + 1}: id 누락/중복`); ids.add(c.id);
    for (const k of ["title", "level", "desc", "starter", "tests", "hint", "solution"]) if (c[k] == null) bad(`coding ${c.id}: ${k} 누락`);
    (c.tests || []).forEach((t, ti) => {
      const r = runPy(c.solution, t.stdin);
      if (norm(r.out) !== norm(t.expected)) bad(`coding ${c.id} test ${ti + 1}: solution 불일치\n     기대: ${JSON.stringify(norm(t.expected))}\n     실제: ${JSON.stringify(norm(r.out))} ${r.err.slice(-200)}`);
    });
  });
  console.log(`  섹션 ${ch.sections?.length} · 객관식 ${ch.quiz?.length} · 출력예측 ${ch.predict?.length} · 코딩 ${ch.coding?.length}`);
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log(fail ? `\n✗ 문제 ${fail}건` : "\n✓ 모든 검사 통과");
process.exit(fail ? 1 : 0);
