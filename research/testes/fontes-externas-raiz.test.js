// research-meta
// id: research.testes.fontes-externas-raiz
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
"use strict";
// T-328 (2026-12-09): as raizes moram em `fontes/fontes-tNNN/`; a fixture abaixo usa essa morada. Os casos novos de
// T-328 (nome antigo por compatibilidade, `fontes/<outra-coisa>/`, `fontes-tNNN/` na raiz) estao em fontes-raiz-t328.test.js.
// T-231 (OP-881): `validar.js` passa a varrer raizes `fontes/fontes-tNNN/` (antes, na raiz do projeto). Antes,
// `fontes-t225/` tinha 50 arquivos sem cabecalho e o portao dizia PASSOU. Destino instalado:
// research/testes/fontes-externas-raiz.test.js.

const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const { validateResearch } = require("../ferramentas/validar");

const sha = (texto) => crypto.createHash("sha256").update(Buffer.from(texto, "utf8")).digest("hex");

function sidecar(alvo, alvoSha, id) {
  return ["---", `id: ${id}`, "tipo_documento: evidencia.fonte_primaria", "estado_documental: final",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-10-11", "atualizado_em: 2026-10-11",
    `alvo: ${alvo}`, `alvo_sha256: ${alvoSha}`, "---", "", "# sidecar", ""].join("\n");
}

function historico(alvo, conteudo) {
  return ["---", `id: research.historico.${alvo.replace(/[^A-Za-z0-9]+/g, "-")}`, "tipo_documento: operacao.historico_arquivo",
    "estado_documental: ativo", "autoria: Guilherme Farias Lima", `alvo: ${alvo}`, "criado_em: 2026-10-11",
    "atualizado_em: 2026-10-11", "---", "", "## Entradas", "",
    "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |",
    "|--:|------|-------|--------|--------------|--------|---------------|",
    `| 1 | 2026-10-11 | agente-cientifico | teste | criacao | fixture de fonte externa conforme para o teste de T-231 | ${sha(conteudo).slice(0, 12)} |`, ""].join("\n");
}

// Raiz minima com uma fonte externa CONFORME: um .txt e um .md verbatim, cada um com sidecar,
// e historico para todo .md. Devolve a raiz e o filtro de issues sob fontes-t999/.
function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "t231-fontes-"));
  const dir = path.join(root, "fontes", "fontes-t999");
  fs.mkdirSync(path.join(root, "research"), { recursive: true });
  fs.mkdirSync(dir, { recursive: true });
  const escrever = (rel, conteudo) => fs.writeFileSync(path.join(root, ...rel.split("/")), conteudo, "utf8");
  const txt = "texto integral de fonte externa\n";
  const md = "# copia verbatim de markdown externo, sem front matter\n";
  escrever("fontes/fontes-t999/a.txt", txt);
  escrever("fontes/fontes-t999/b.md", md);
  const scA = sidecar("fontes/fontes-t999/a.txt", sha(txt), "fx.a");
  const scB = sidecar("fontes/fontes-t999/b.md", sha(md), "fx.b");
  escrever("fontes/fontes-t999/a.txt.meta.md", scA);
  escrever("fontes/fontes-t999/b.md.meta.md", scB);
  escrever("fontes/fontes-t999/a.txt.meta.log.md", historico("fontes/fontes-t999/a.txt.meta.md", scA));
  escrever("fontes/fontes-t999/b.md.meta.log.md", historico("fontes/fontes-t999/b.md.meta.md", scB));
  escrever("fontes/fontes-t999/b.log.md", historico("fontes/fontes-t999/b.md", md));
  const issues = () => validateResearch(root).issues.filter((i) => i.includes("fontes-t999"));
  return { root, escrever, issues };
}

// Os testes ficam dentro de registrar() para o arquivo exportar interface reutilizavel (regra de
// outbox/codigo de tarefas.js) e continuar rodando sozinho por `node --test`.
function registrar() {
  test("T-231: fonte externa conforme em fontes-tNNN/ nao gera issue", () => {
    const { root, issues } = fixture();
    try {
      assert.deepEqual(issues(), []);
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
  });

  test("T-231: arquivo sem cabecalho plantado em fontes-tNNN/ reprova, nas tres classes", () => {
    const { root, escrever, issues } = fixture();
    try {
      escrever("fontes/fontes-t999/plantado.txt", "dado sem sidecar\n");
      escrever("fontes/fontes-t999/plantado.md", "# markdown sem front matter\n");
      escrever("fontes/fontes-t999/plantado.js", "// codigo sem research-meta\n");
      const achados = issues();
      for (const nome of ["plantado.txt", "plantado.md", "plantado.js"]) {
        assert(achados.some((i) => i.includes(`fontes-t999/${nome}: sem cabecalho`)), `${nome} nao foi acusado: ${JSON.stringify(achados)}`);
      }
      assert(achados.some((i) => i.includes("plantado.md: sem historico companheiro")));
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
  });

  test("T-231: copia que muda de byte reprova pelo alvo_sha256 do sidecar", () => {
    const { root, escrever, issues } = fixture();
    try {
      escrever("fontes/fontes-t999/a.txt", "texto integral de fonte externa, EDITADO\n");
      assert(issues().some((i) => i.includes("fontes/fontes-t999/a.txt: copia de fonte externa mudou de bytes")));
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
  });

  test("T-231: sidecar orfao e sidecar sem alvo_sha256 reprovam", () => {
    const { root, escrever, issues } = fixture();
    try {
      escrever("fontes/fontes-t999/sumiu.txt.meta.md", sidecar("fontes/fontes-t999/sumiu.txt", "0".repeat(64), "fx.orfao"));
      escrever("fontes/fontes-t999/c.txt", "c\n");
      escrever("fontes/fontes-t999/c.txt.meta.md", sidecar("fontes/fontes-t999/c.txt", "", "fx.c").replace(/^alvo_sha256: *\n/m, ""));
      const achados = issues();
      assert(achados.some((i) => i.includes("sumiu.txt.meta.md: sidecar orfao")));
      assert(achados.some((i) => i.includes("c.txt.meta.md: sidecar de fonte externa sem 'alvo_sha256'")));
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
  });

  test("T-231: so diretorio de primeiro nivel com nome fontes-tNNN e varrido", () => {
    const { root, escrever, issues } = fixture();
    try {
      fs.mkdirSync(path.join(root, "fontes", "fontes-tXYZ"), { recursive: true });
      fs.mkdirSync(path.join(root, "outra"));
      escrever("fontes/fontes-tXYZ/solto.txt", "x\n");
      escrever("outra/solto.txt", "x\n");
      const todas = validateResearch(root).issues;
      // T-328: a pasta fontes/fontes-tXYZ e ACUSADA como fora do padrao (nao passa em silencio), mas os arquivos dela nao sao varridos.
      assert(todas.some((i) => i.includes("fontes/fontes-tXYZ/: fora do padrao")), JSON.stringify(todas));
      assert(!todas.some((i) => i.includes("fontes/fontes-tXYZ/solto.txt") || i.includes("outra/solto.txt")));
      assert.deepEqual(issues(), []);
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
  });

  // RC-T-231 achado 3: em fontes-tNNN/ o bloco research-meta e conferido campo a campo, como em
  // research/ (validateCodeHeaders), e nao basta a linha-marcador.
  test("T-231: research-meta em fontes-tNNN/ exige os mesmos campos que em research/", () => {
    const { root, escrever, issues } = fixture();
    const bloco = (tipo) => ["// research-meta", "// id: fx.codigo", `// tipo_documento: ${tipo}`, "// estado_documental: final",
      "// autoria: Guilherme Farias Lima", "// criado_em: 2026-10-11", "// atualizado_em: 2026-10-11", "\"use strict\";", ""].join("\n");
    try {
      escrever("fontes/fontes-t999/so-marcador.js", "// research-meta\n\"use strict\";\n");
      escrever("fontes/fontes-t999/tipo-inventado.js", bloco("inventado"));
      escrever("fontes/fontes-t999/completo.js", bloco("evidencia.codigo"));
      const achados = issues();
      assert(achados.some((i) => i.includes("so-marcador.js: cabecalho sem campo obrigatorio 'id'")), JSON.stringify(achados));
      assert(achados.some((i) => i.includes("tipo-inventado.js: tipo_documento desconhecido 'inventado'")), JSON.stringify(achados));
      assert(!achados.some((i) => i.includes("completo.js")), JSON.stringify(achados));
      assert(!achados.some((i) => i.includes("so-marcador.js: sem cabecalho")), "marcador presente nao e 'sem cabecalho'; e cabecalho incompleto");
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
  });
}

if (require.main === module) registrar();

module.exports = { fixture, registrar };
