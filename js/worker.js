// Web Worker: roda o Python do aluno (Pyodide) fora da tela principal.
// Suporta dois modos:
//   1. Batch (Robô Examinador e entrada pronta): síncrono e ultrarrápido (~1 ms).
//   2. Interativo (Terminal ao vivo, igual ao VS Code): pausa em cada input()
//      para o aluno digitar e apertar Enter.
importScripts("https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js");

let _idInterativo = null;
let _resolverInput = null;

function _js_emit_out(texto) {
  if (_idInterativo !== null) {
    postMessage({ tipo: "stdout", id: _idInterativo, texto: String(texto) });
  }
}

function _js_pedir_input(prompt) {
  return new Promise((resolve) => {
    _resolverInput = resolve;
    postMessage({ tipo: "pedir_input", id: _idInterativo, prompt: String(prompt ?? "") });
  });
}

const RUNNER = `
import sys, io, ast, inspect, traceback, builtins

def _run_user(code, inp):
    out = io.StringIO()
    antigo = (sys.stdin, sys.stdout, sys.stderr)
    sys.stdin = io.StringIO(inp)
    sys.stdout = out
    sys.stderr = out
    res = {"stdout": "", "erro": None, "classe": None, "linha": None}
    try:
        compilado = compile(code, "<seu_codigo>", "exec")
        exec(compilado, {"__name__": "__main__", "__builtins__": builtins})
    except SyntaxError as e:
        res["classe"] = type(e).__name__
        res["linha"] = e.lineno
        res["erro"] = f"{type(e).__name__}: {e.msg}"
    except SystemExit:
        pass
    except BaseException as e:
        linha = None
        for fr in traceback.extract_tb(e.__traceback__):
            if fr.filename == "<seu_codigo>":
                linha = fr.lineno
        res["classe"] = type(e).__name__
        res["linha"] = linha
        res["erro"] = f"{type(e).__name__}: {e}"
    finally:
        sys.stdin, sys.stdout, sys.stderr = antigo
    res["stdout"] = out.getvalue()
    return res

class _LiveOut:
    def __init__(self, emit):
        self.emit = emit
        self.buf = []
    def write(self, s):
        if s:
            self.buf.append(s)
            self.emit(s)
        return len(s)
    def flush(self):
        pass
    def getvalue(self):
        return "".join(self.buf)

class _AsyncInput(ast.NodeTransformer):
    def visit_FunctionDef(self, node):
        return node
    def visit_AsyncFunctionDef(self, node):
        return node
    def visit_Lambda(self, node):
        return node
    def visit_GeneratorExp(self, node):
        return node
    def visit_Call(self, node):
        self.generic_visit(node)
        if isinstance(node.func, ast.Name) and node.func.id == "input":
            novo = ast.Await(
                value=ast.Call(
                    func=ast.Name(id="_ainput", ctx=ast.Load()),
                    args=node.args,
                    keywords=node.keywords,
                )
            )
            return ast.copy_location(novo, node)
        return node

async def _run_interactive(code):
    live = _LiveOut(_js_emit_out)
    antigo = (sys.stdout, sys.stderr)
    sys.stdout = live
    sys.stderr = live
    res = {"stdout": "", "erro": None, "classe": None, "linha": None}

    async def _ainput(prompt=""):
        if prompt:
            live.write(str(prompt))
        val = await _js_pedir_input(str(prompt))
        return "" if val is None else str(val)

    try:
        tree = ast.parse(code, "<seu_codigo>", "exec")
        tree = _AsyncInput().visit(tree)
        ast.fix_missing_locations(tree)
        compilado = compile(tree, "<seu_codigo>", "exec", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
        ns = {"__name__": "__main__", "__builtins__": builtins, "_ainput": _ainput}
        coro = eval(compilado, ns)
        if inspect.iscoroutine(coro):
            await coro
    except SyntaxError as e:
        res["classe"] = type(e).__name__
        res["linha"] = e.lineno
        res["erro"] = f"{type(e).__name__}: {e.msg}"
    except SystemExit:
        pass
    except BaseException as e:
        linha = None
        for fr in traceback.extract_tb(e.__traceback__):
            if fr.filename == "<seu_codigo>":
                linha = fr.lineno
        res["classe"] = type(e).__name__
        res["linha"] = linha
        res["erro"] = f"{type(e).__name__}: {e}"
    finally:
        sys.stdout, sys.stderr = antigo
    res["stdout"] = live.getvalue()
    return res
`;

const pronto = (async () => {
  const py = await loadPyodide();
  py.globals.set("_js_emit_out", _js_emit_out);
  py.globals.set("_js_pedir_input", _js_pedir_input);
  py.runPython(RUNNER);
  return py;
})();

pronto
  .then(() => postMessage({ tipo: "pronto" }))
  .catch((e) => postMessage({ tipo: "falha", erro: String(e) }));

self.onmessage = async (ev) => {
  const msg = ev.data;
  if (msg.tipo === "resposta_input") {
    if (_resolverInput) {
      const fn = _resolverInput;
      _resolverInput = null;
      fn(msg.valor);
    }
    return;
  }

  const { id, codigo, entrada, modo } = msg;
  try {
    const py = await pronto;
    const t0 = performance.now();
    if (modo === "interativo") {
      _idInterativo = id;
      const fn = py.globals.get("_run_interactive");
      const r = await fn(codigo);
      const ms = performance.now() - t0;
      const obj = r.toJs({ dict_converter: Object.fromEntries });
      r.destroy();
      fn.destroy();
      _idInterativo = null;
      postMessage({ ...obj, tipo: "resultado", id, ms });
    } else {
      const fn = py.globals.get("_run_user");
      const r = fn(codigo, entrada);
      const ms = performance.now() - t0;
      const obj = r.toJs({ dict_converter: Object.fromEntries });
      r.destroy();
      fn.destroy();
      postMessage({ ...obj, tipo: "resultado", id, ms });
    }
  } catch (e) {
    _idInterativo = null;
    postMessage({ tipo: "resultado", id, stdout: "", erro: "Erro interno do ambiente: " + String(e), classe: "Interno", linha: null });
  }
};
