// research-meta
// id: research.testes.portao-precedencia-comparadores
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-09
// atualizado_em: 2026-10-09
//
// OP-880 (T-230): o portao de precedencia nao pode descartar comparador. `sigma > 1/2` virava
// a consulta efetiva `sigma 1 2` e casava linha que so tinha `sigma = 1/2`
// (fontes-t225/portao/t225-portao2.json, rh_termometro_espectral.md:36). Destino instalado:
// research/testes/portao-precedencia-comparadores.test.js, listado em ARQUIVOS de test/run.js.
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { buscar, normalizar } = require("../ferramentas/portao-precedencia.js");

function raizTemporaria(t, linhasPorArquivo) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "t230-portao-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, "corpus"), { recursive: true });
  for (const [nome, linhas] of Object.entries(linhasPorArquivo)) fs.writeFileSync(path.join(root, "corpus", nome), `${linhas.join("\n")}\n`, "utf8");
  return root;
}

// Registro sob guarda: `node --test` (test/run.js) executa este arquivo como principal; o
// gancho de T-230 o carrega por require e chama `registrar` explicitamente.
function registrar() {
  test("OP-880/T-230: consulta efetiva preserva o comparador", () => {
    for (const termo of ["σ > 1/2", String.raw`\sigma > 1/2`, "sigma > 1/2", String.raw`$\sigma>1/2$`]) {
      assert.equal(normalizar(termo), "sigma > 1 2", `efetiva de ${JSON.stringify(termo)}`);
    }
    assert.equal(normalizar(String.raw`$\sigma = 1/2$`), "sigma = 1 2");
    assert.notEqual(normalizar("sigma > 1/2"), normalizar("sigma = 1/2"));
    assert.notEqual(normalizar("sigma > 1/2"), normalizar("sigma < 1/2"));
  });

  test("OP-880/T-230: 'sigma > 1/2' nao casa linha com 'sigma = 1/2', e casa a que tem '>'", (t) => {
    const root = raizTemporaria(t, {
      "igual.md": [
        String.raw`**Verificação numérica:** Para $\sigma = 1/2$ e qualquer $\gamma$, a amplificação é $\sqrt{X}$`,
        "RH: σ = 1/2",
      ],
      "maior.md": [
        String.raw`Um "falso zero" com $\sigma > 1/2$ exigiria erro absoluto:`,
        "um zero em $\\sigma>1/2$ faria",
        "Var(ψ(X)) = o(X^σ) para σ > 1/2?",
      ],
    });
    for (const termo of ["σ > 1/2", String.raw`\sigma > 1/2`]) {
      const r = buscar({ projectRoot: root, termos: [termo], raizes: ["corpus"], controles: [{ termo, arquivo: "corpus/maior.md" }], maxHits: 10 });
      assert.equal(r.consultas[0].efetiva, "sigma > 1 2");
      assert.deepEqual(r.hits.map((h) => `${h.arquivo}:${h.linha}`), ["corpus/maior.md:1", "corpus/maior.md:2", "corpus/maior.md:3"], `hits de ${termo}`);
    }
    assert.equal(buscar({ projectRoot: root, termos: ["σ > 1/2"], raizes: ["corpus/igual.md"] }).total_hits, 0);
    assert.throws(() => buscar({ projectRoot: root, termos: ["σ > 1/2"], raizes: ["corpus/igual.md"], controles: [{ termo: "σ > 1/2", arquivo: "corpus/igual.md" }] }), /controle positivo nao reapareceu/);
    // O sentido inverso tambem vale: '=' nao casa '>'.
    assert.deepEqual(buscar({ projectRoot: root, termos: ["σ = 1/2"], raizes: ["corpus"], maxHits: 10 }).hits.map((h) => `${h.arquivo}:${h.linha}`), ["corpus/igual.md:1", "corpus/igual.md:2"]);
    // Termo sem comparador continua achando os dois lados (OP-896, RC-T-230 achado 1):
    // casamento assimetrico, a linha e lida sem comparadores quando a consulta nao tem nenhum.
    assert.equal(buscar({ projectRoot: root, termos: ["1/2"], raizes: ["corpus"], maxHits: 10 }).total_hits, 5);
    const semComparador = buscar({ projectRoot: root, termos: ["sigma 1/2"], raizes: ["corpus"], controles: [{ termo: "sigma 1/2", arquivo: "corpus/igual.md" }, { termo: "sigma 1/2", arquivo: "corpus/maior.md" }], maxHits: 10 });
    assert.equal(semComparador.consultas[0].efetiva, "sigma 1 2");
    assert.equal(semComparador.consultas[0].casamento, "sem_comparador");
    assert.deepEqual(semComparador.hits.map((h) => `${h.arquivo}:${h.linha}`), ["corpus/igual.md:1", "corpus/igual.md:2", "corpus/maior.md:1", "corpus/maior.md:2", "corpus/maior.md:3"]);
    assert.equal(buscar({ projectRoot: root, termos: ["σ > 1/2"], raizes: ["corpus"], maxHits: 10 }).consultas[0].casamento, "com_comparador");
  });

  test("OP-896/T-230: termo sem comparador cujos tokens o texto separa por comparador continua casando", (t) => {
    const root = raizTemporaria(t, {
      "rh.md": [
        String.raw`$\sigma = \frac{1}{2}$ e $\theta = 1/2$`,
        String.raw`se $\sigma > \frac{1}{2}$ entao`,
        "Re(s) = 1/2 na reta critica",
        String.raw`vale $\sigma \geq 1/2$ aqui`,
        "|S| ≤ 2 sempre",
        "k = 4 e k>4",
      ],
    });
    const contar = (termo) => buscar({ projectRoot: root, termos: [termo], raizes: ["corpus"], maxHits: 20 }).total_hits;
    // 2, nao 3: a linha com `\geq` vira `sigma geq 1 2` sem comparador, como na versao anterior.
    assert.equal(contar("sigma 1/2"), 2);
    assert.equal(contar("theta 1/2"), 1);
    assert.equal(contar("Re(s) 1/2"), 1);
    assert.equal(contar("|S| 2"), 1);
    assert.equal(contar("k 4"), 1);
    // RC-T-230 achado 2: a palavra do comando LaTeX continua casando o comando.
    assert.equal(contar("geq"), 1);
    assert.equal(contar("sigma geq 1/2"), 1);
    // E o lado com comparador continua exigindo o comparador.
    assert.equal(contar("σ > 1/2"), 1);
    assert.equal(contar("σ = 1/2"), 1);
    assert.equal(contar("σ ≥ 1/2"), 1);
    assert.equal(contar("k > 4"), 1);
  });

  test("OP-880/T-230: grafias equivalentes do mesmo comparador casam entre si; negados nao viram o positivo", () => {
    const ge = ["σ ≥ 1/2", "σ >= 1/2", "σ ⩾ 1/2", String.raw`\sigma \geq 1/2`, String.raw`\sigma\ge 1/2`, String.raw`\sigma \geqslant 1/2`, "σ &ge; 1/2"];
    for (const g of ge) assert.equal(normalizar(g), "sigma ≥ 1 2", JSON.stringify(g));
    const le = ["σ ≤ 1/2", "σ <= 1/2", "σ ⩽ 1/2", String.raw`\sigma \leq 1/2`, String.raw`\sigma\le 1/2`];
    for (const g of le) assert.equal(normalizar(g), "sigma ≤ 1 2", JSON.stringify(g));
    for (const g of ["x ≠ 1", "x != 1", String.raw`x \neq 1`, String.raw`x \ne 1`]) assert.equal(normalizar(g), "x ≠ 1", JSON.stringify(g));
    // U+2260 decompoe em NFKD para '=' + U+0338; sem protecao viraria 'x = 1'.
    assert.notEqual(normalizar("x ≠ 1"), normalizar("x = 1"));
    assert.notEqual(normalizar("x ≰ 1"), normalizar("x ≤ 1"));
    assert.notEqual(normalizar("x ≮ 1"), normalizar("x < 1"));
    assert.equal(normalizar("x &gt; 1"), "x > 1");
    assert.equal(normalizar("x＞1"), "x > 1");
  });

  test("OP-880/T-230: setas e comandos LaTeX vizinhos nao viram comparador", () => {
    for (const seta of ["a => b", "a -> b", "a <=> b", "a ==> b", "a --> b", "a <-> b"]) assert.equal(normalizar(seta), "a b", JSON.stringify(seta));
    assert.equal(normalizar(String.raw`\left( x \right)`), "left x right");
    assert.equal(normalizar(String.raw`\newline`), "newline");
    assert.equal(normalizar(String.raw`a \leftarrow b`), "a leftarrow b");
  });
}

if (require.main === module) registrar();

module.exports = { raizTemporaria, registrar };
