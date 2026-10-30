// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.teste-otimizar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Roda o script da página com um DOM falso, aperta "Otimizar" e confere o resultado
// por força bruta independente (testa todo subconjunto de vértices).
const fs = require("fs");
const html = fs.readFileSync(process.argv[2], "utf8");
let code = html.slice(html.indexOf("<script>") + 8, html.lastIndexOf("</script>"));
const hook = "randomize();\n  sel = [0, 2];";
if (!code.includes(hook)) throw new Error("gancho não encontrado");
code = code.replace(hook, "globalThis.__get = () => ({ col, n });\n  " + hook);
const els = {};
const el = id => els[id] || (els[id] = { id, innerHTML: "", textContent: "", value: "", disabled: false, h: {}, dataset: {}, setAttribute() {}, addEventListener(t, f) { this.h[t] = f; } });
global.document = { getElementById: el, addEventListener() {} };
global.location = { hash: "" }; global.history = { replaceState() {} }; // a página ganhou abas (2026-10-29)
new Function(code)();

function maxMono() {
  const { col, n } = globalThis.__get();
  let w = 0;
  for (let m = 1; m < 1 << n; m++) {
    const vs = []; for (let i = 0; i < n; i++) if (m >> i & 1) vs.push(i);
    if (vs.length <= w) continue;
    for (const c of [0, 1]) {
      let ok = true;
      for (let a = 0; a < vs.length && ok; a++) for (let b = a + 1; b < vs.length; b++) if (col[vs[a]][vs[b]] !== c) { ok = false; break; }
      if (ok) w = vs.length;
    }
  }
  return w;
}

(async () => {
  for (const n of [5, 6, 8, 12, 16]) {
    el("n").value = n; el("n").h.change({ target: el("n") });
    for (let s = 0; s < 3; s++) {
      el("nova").onclick();
      await el("otimizar").onclick();
      console.log(`n=${n} | forca_bruta_maior_clique=${maxMono()} | ${el("status").textContent}`);
    }
  }
})();
