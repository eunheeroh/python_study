/* 브라우저 안에서 파이썬 실행 (Pyodide + Web Worker)
 * - Worker 안에서 실행하므로 무한 반복이 있어도 화면이 멈추지 않고, 시간 초과 시 강제 종료 후 재시작한다.
 * - input()은 미리 적어 둔 '입력값'을 한 줄씩 읽는다.
 */
(function () {
  const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/";

  const WORKER_SRC = `
importScripts("${PYODIDE_URL}pyodide.js");
let py = null;
let outCount = 0, outLimited = false;
const LIMIT = 60000;
const dec = new TextDecoder();
function send(type, text) { postMessage({ type, text }); }
const ready = (async () => {
  py = await loadPyodide({ indexURL: "${PYODIDE_URL}" });
  const w = (buf) => {
    const s = dec.decode(buf, { stream: true });
    if (outLimited) return buf.length;
    outCount += s.length;
    if (outCount > LIMIT) { outLimited = true; send("out", "\\n... (출력이 너무 많아 생략합니다)\\n"); return buf.length; }
    send("out", s);
    return buf.length;
  };
  py.setStdout({ write: w });
  py.setStderr({ write: w });
  py.runPython(\`
import sys, builtins, json, traceback
def __pl_run(src, lines, echo):
    it = iter(lines)
    def _input(prompt=""):
        if echo:
            sys.stdout.write(str(prompt))
        try:
            v = next(it)
        except StopIteration:
            raise EOFError("입력값이 부족합니다")
        if echo:
            sys.stdout.write(v + "\\\\n")
        return v
    builtins.input = _input
    g = {"__name__": "__main__"}
    res = {"ok": True}
    try:
        exec(compile(src, "<코드>", "exec"), g)
    except SystemExit:
        pass
    except BaseException as e:
        line = None
        if isinstance(e, SyntaxError):
            line = e.lineno
        else:
            for fr in traceback.extract_tb(e.__traceback__):
                if fr.filename == "<코드>":
                    line = fr.lineno
        res = {"ok": False, "type": type(e).__name__, "msg": str(e), "line": line}
    finally:
        sys.stdout.flush(); sys.stderr.flush()
    return json.dumps(res, ensure_ascii=False)
\`);
  postMessage({ type: "ready" });
})().catch((e) => postMessage({ type: "fatal", text: String(e) }));

onmessage = async (ev) => {
  const { code, stdin, echo } = ev.data;
  await ready;
  outCount = 0; outLimited = false;
  const lines = (stdin || "").replace(/\\r/g, "").split("\\n");
  if (lines.length && lines[lines.length - 1] === "") lines.pop();
  const fn = py.globals.get("__pl_run");
  const pyLines = py.toPy(lines);
  try {
    const r = fn(code, pyLines, !!echo);
    postMessage({ type: "done", result: JSON.parse(r) });
  } catch (e) {
    postMessage({ type: "done", result: { ok: false, type: "InternalError", msg: String(e), line: null } });
  } finally { pyLines.destroy(); fn.destroy(); }
};
`;

  let worker = null;
  let status = "idle"; // idle | loading | ready | error
  const listeners = new Set();
  let readyResolvers = [];
  let current = null; // 현재 실행 중인 작업
  const queue = [];

  function setStatus(s) { status = s; listeners.forEach((f) => f(s)); }

  function boot() {
    if (worker) return;
    setStatus("loading");
    const blob = new Blob([WORKER_SRC], { type: "text/javascript" });
    worker = new Worker(URL.createObjectURL(blob));
    worker.onmessage = (ev) => {
      const m = ev.data;
      if (m.type === "ready") { setStatus("ready"); readyResolvers.forEach((r) => r()); readyResolvers = []; pump(); }
      else if (m.type === "fatal") { setStatus("error"); console.error(m.text); failAll("파이썬 실행 환경을 불러오지 못했습니다. 인터넷 연결을 확인해 주세요."); }
      else if (m.type === "out" && current) { current.out += m.text; current.onOut && current.onOut(m.text); }
      else if (m.type === "done" && current) { finish(Object.assign({ out: current.out }, m.result)); }
    };
    worker.onerror = (e) => { console.error(e); setStatus("error"); failAll("파이썬 실행 환경 오류가 발생했습니다."); };
  }

  function failAll(msg) {
    const all = current ? [current, ...queue] : [...queue];
    queue.length = 0; current = null;
    all.forEach((j) => j.resolve({ ok: false, out: j.out || "", type: "LoadError", msg, line: null }));
  }

  function finish(result) {
    const j = current; current = null;
    clearTimeout(j.timer);
    j.resolve(result);
    pump();
  }

  function pump() {
    if (current || !queue.length || status !== "ready") return;
    current = queue.shift();
    current.out = "";
    current.timer = setTimeout(() => {
      // 시간 초과: Worker를 강제 종료하고 새로 띄운다
      const j = current; current = null;
      worker.terminate(); worker = null;
      j.resolve({ ok: false, out: j.out, type: "Timeout", msg: `실행 시간이 ${j.timeout / 1000}초를 넘어 중단했습니다.`, line: null, timedOut: true });
      boot();
    }, current.timeout);
    worker.postMessage({ code: current.code, stdin: current.stdin, echo: current.echo });
  }

  window.Py = {
    get status() { return status; },
    onStatus(f) { listeners.add(f); f(status); return () => listeners.delete(f); },
    preload() { boot(); },
    whenReady() { boot(); return status === "ready" ? Promise.resolve() : new Promise((r) => readyResolvers.push(r)); },
    /** @returns Promise<{ok, out, type?, msg?, line?, timedOut?}> */
    run(code, opts = {}) {
      boot();
      if (status === "error") { worker && worker.terminate(); worker = null; boot(); }
      return new Promise((resolve) => {
        queue.push({ code, stdin: opts.stdin || "", echo: opts.echo !== false, onOut: opts.onOut, timeout: opts.timeout || 8000, resolve });
        pump();
      });
    }
  };
})();
