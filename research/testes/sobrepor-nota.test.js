// research-meta
// id: research.testes.sobrepor-nota
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
"use strict";

// Suite de `research/ferramentas/sobrepor-nota.js` (T-238, OP-890). Roda com `node --test` e
// pelo runner `test/run.js`. Layout esperado apos a instalacao:
// research/ferramentas/sobrepor-nota.js e research/testes/sobrepor-nota.test.js.
//
// Fixtures sinteticos vivem em diretorio temporario com a mesma estrutura (`research/...`):
// a ferramenta recebe `root` e `propriedade` por parametro e nunca toca o repositorio vivo.
// Os CASOS REAIS (T-227, T-228) leem os documentos vivos so para LER; a prova e de ida-e-volta:
// remove o bloco que o integrador inseriu a mao, reaplica com a ferramenta e exige igualdade
// byte a byte. Sem o documento vivo, o caso real se pula dizendo por que.

const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { sobrepor } = require("../ferramentas/sobrepor-nota.js");
const { createHistory } = require("../ferramentas/historico.js");

const RAIZ_VIVA = path.resolve(__dirname, "..", "..");
const sha = (t) => crypto.createHash("sha256").update(t, "utf8").digest("hex");
const NOTA = "**Nota datada — 2026-10-11 (T-999).** Texto de teste do overlay.\nSegunda linha.\n\nTerceira, depois de linha vazia.";

function cabecalhoPreparado(corpo) {
  return [
    "---", "id: DOC-A", "tipo_documento: operacao.estado", "estado_documental: em_revisao",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-08-11", "atualizado_em: 2026-08-11", "---", "",
    "> **Documento migrado — fase `preparada`.** O legado continua autoritativo.", ">",
    "> - **origem legada:** `fontes-legadas/x.md`", "> - **digest da origem:** `abcdef0123456789…`", "",
    "---", corpo,
  ].join("\n");
}

function montar({ conteudo, fase = "preparada", comLog = true, caminho = "research/linhagens/x/DOC-A.md" } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "sobrepor-"));
  const alvo = path.join(root, caminho);
  fs.mkdirSync(path.dirname(alvo), { recursive: true });
  fs.writeFileSync(alvo, conteudo ?? cabecalhoPreparado("# Titulo\n\nCorpo verbatim.\n\n---\nmais corpo com regua\n"), "utf8");
  if (comLog) createHistory(alvo, { motivo: "criacao de teste do overlay datado", papel: "arquiteto", origem: "teste", data: "2026-08-11", root });
  const prop = path.join(root, "research", "migracao", "propriedade.md");
  fs.mkdirSync(path.dirname(prop), { recursive: true });
  fs.writeFileSync(prop, ["| entidade | origem | destino | fase | origem_legada | hash | data |", "|---|---|---|---|---|---|---|",
    `| DOC-A | obsidian | ${caminho} | ${fase} | fontes-legadas/x.md | ${"a".repeat(64)} | 2026-08-11T00:00:00-03:00 |`, ""].join("\n"), "utf8");
  return { root, alvo, prop, caminho, log: `${alvo.slice(0, -3)}.log.md`, limpar: () => fs.rmSync(root, { recursive: true, force: true }) };
}

const base = (f, extra = {}) => ({ root: f.root, propriedade: f.prop, alvo: f.caminho, texto: NOTA, motivo: "nota datada de teste: cobre o caso do cabecalho", papel: "revisor-integrador", origem: "T-999", data: "2026-10-11", local: "cabecalho", ...extra });

// Os testes se registram sob `require.main` (caso de `node --test` e do runner), para que o arquivo
// possa ser importado sem efeito colateral e exporte a interface (CODIGO_SEM_INTERFACE).
function registrar() {
test("cabecalho: so a insercao muda, corpo verbatim com o mesmo sha256, entrada 2 no log", () => {
  const f = montar();
  try {
    const antes = fs.readFileSync(f.alvo, "utf8");
    const r = sobrepor(base(f));
    const depois = fs.readFileSync(f.alvo, "utf8");
    const bloco = ">\n> **Nota datada — 2026-10-11 (T-999).** Texto de teste do overlay.\n> Segunda linha.\n>\n> Terceira, depois de linha vazia.\n";
    assert.equal(depois, antes.replace("…`\n", `…\`\n${bloco}`));
    const corpo = (t) => t.slice(t.indexOf("\n---\n# Titulo") + 1);
    assert.equal(sha(corpo(depois)), sha(corpo(antes)));
    assert.equal(r.sha256CorpoVerbatim, sha(corpo(antes)));
    assert.equal(r.fase, "preparada");
    assert.equal(r.entrada, 2);
    const log = fs.readFileSync(f.log, "utf8");
    const linhas = log.split("\n").filter((l) => /^\| \d+ \|/.test(l));
    assert.equal(linhas.length, 2);
    const c = linhas[1].split("|").map((x) => x.trim());
    assert.deepEqual([c[1], c[2], c[3], c[4], c[5]], ["2", "2026-10-11", "revisor-integrador", "T-999", "extensao"]);
    assert.equal(c[7], sha(depois).slice(0, 12), "digest_depois do log = digest do arquivo gravado");
  } finally { f.limpar(); }
});

test("antes-de-secao: texto entra imediatamente antes do titulo exato, resto intacto", () => {
  const conteudo = "---\nid: DOC-A\natualizado_em: 2026-09-10\n---\n\n# Dossie\n\n## Evidencia\n\nx\n\n## Limitações\n\ny\n";
  const f = montar({ conteudo, caminho: "research/evidencias/brain/C-999/evidencia.md" });
  try {
    const texto = "## Nota datada 2026-10-09 — teste\n\nParagrafo.";
    sobrepor(base(f, { local: "antes-de-secao", secao: "## Limitações", texto }));
    assert.equal(fs.readFileSync(f.alvo, "utf8"), conteudo.replace("## Limitações", `${texto}\n\n## Limitações`));
  } finally { f.limpar(); }
});

test("atualizar-data muda so a linha atualizado_em do front matter", () => {
  const conteudo = "---\nid: DOC-A\natualizado_em: 2026-09-10\n---\n\n# D\n\n## Limitações\n\ny\n";
  const f = montar({ conteudo, caminho: "research/evidencias/brain/C-999/evidencia.md" });
  try {
    const texto = "## Nota datada 2026-10-11\n\nP.";
    const r = sobrepor(base(f, { local: "antes-de-secao", secao: "## Limitações", texto, atualizarData: true }));
    assert.equal(r.atualizouData, true);
    assert.equal(fs.readFileSync(f.alvo, "utf8"), conteudo.replace("2026-09-10", "2026-10-11").replace("## Limitações", `${texto}\n\n## Limitações`));
  } finally { f.limpar(); }
});

test("simular nao escreve nada, nem o alvo nem o log", () => {
  const f = montar();
  try {
    const a = fs.readFileSync(f.alvo, "utf8"); const l = fs.readFileSync(f.log, "utf8");
    const r = sobrepor(base(f, { simular: true }));
    assert.equal(r.simulado, true);
    assert.equal(fs.readFileSync(f.alvo, "utf8"), a);
    assert.equal(fs.readFileSync(f.log, "utf8"), l);
  } finally { f.limpar(); }
});

test("idempotencia: segunda aplicacao do mesmo bloco e recusada e nada muda", () => {
  const f = montar();
  try {
    sobrepor(base(f));
    const a = fs.readFileSync(f.alvo, "utf8"); const l = fs.readFileSync(f.log, "utf8");
    assert.throws(() => sobrepor(base(f)), /JA_APLICADO/);
    assert.equal(fs.readFileSync(f.alvo, "utf8"), a);
    assert.equal(fs.readFileSync(f.log, "utf8"), l);
  } finally { f.limpar(); }
});

// Cada recusa abaixo e uma tentativa de refutar o invariante; todas exigem alvo e log intactos.
const RECUSAS = [
  ["fase migrada", { montagem: { fase: "migrada" } }, /FASE_MIGRADA/],
  ["log ausente", { montagem: { comLog: false } }, /LOG_AUSENTE/],
  ["alvo com CRLF", { montagem: { conteudo: cabecalhoPreparado("# T\r\ncorpo\r\n") }, }, /CRLF/],
  ["sem data no texto", { opts: { texto: "Nota sem data nenhuma." } }, /SEM_DATA/],
  ["texto com regua ---", { opts: { texto: "Nota 2026-10-11\n---\nresto" } }, /TEXTO_COM_REGUA/],
  ["motivo curto", { opts: { motivo: "curto" } }, /MOTIVO_CURTO/],
  ["sem papel", { opts: { papel: "" } }, /SEM_AUTORIA/],
  ["local invalido", { opts: { local: "meio" } }, /LOCAL_INVALIDO/],
  ["secao ausente", { opts: { local: "antes-de-secao", secao: "## Nao existe" } }, /ANCORA_NAO_UNICA/],
  ["secao duplicada", { montagem: { conteudo: "---\nid: X\n---\n\n## S\n\na\n\n## S\n\nb\n" }, opts: { local: "antes-de-secao", secao: "## S" } }, /ANCORA_NAO_UNICA/],
  ["cabecalho sem bloco de preparacao", { montagem: { conteudo: "---\nid: X\n---\n\n# Dossie\n" } }, /SEM_CABECALHO_DE_PREPARACAO/],
  ["data invalida", { opts: { data: "11/10/2026" } }, /DATA_INVALIDA/],
  ["caminho em fontes-legadas/", { opts: { alvo: "fontes-legadas/brain/x.md" } }, /FORA_DA_SUPERFICIE/],
  ["fontes-legadas/ com caixa trocada (Windows ignora caixa)", { opts: { alvo: "Fontes-Legadas/brain/x.md" } }, /FORA_DA_SUPERFICIE/],
  ["linhagem sem linha em propriedade.md (sem-linha)", { semLinha: true }, /FASE_NAO_DEMONSTRADA/],
  ["linhagem em fase desconhecida", { montagem: { fase: "rascunho" } }, /FASE_NAO_PERMITIDA/],
  ["alvo UTF-8 invalido (bytes FF FE)", { bytes: Buffer.from("---\nid: X\n---\n\n> **Documento migrado**\n>\n> - a\n\n---\n\xff\xfe corpo\n", "latin1") }, /UTF8_INVALIDO/],
];
for (const [nome, cfg, padrao] of RECUSAS) {
  test(`recusa: ${nome}`, () => {
    const f = montar(cfg.montagem || {});
    try {
      if (cfg.bytes) fs.writeFileSync(f.alvo, cfg.bytes);
      if (cfg.semLinha) fs.writeFileSync(f.prop, "| entidade | origem | destino | fase | origem_legada | hash | data |\n|---|---|---|---|---|---|---|\n");
      const a = fs.readFileSync(f.alvo);
      const l = fs.existsSync(f.log) ? fs.readFileSync(f.log, "utf8") : null;
      assert.throws(() => sobrepor(base(f, cfg.opts || {})), padrao);
      assert.ok(fs.readFileSync(f.alvo).equals(a), "alvo intacto, byte a byte");
      if (l !== null) assert.equal(fs.readFileSync(f.log, "utf8"), l, "log intacto");
    } finally { f.limpar(); }
  });
}

// RC-T-238 achado 1: a ferramenta NAO e canal de escrita em norma. O .log.md existe de proposito,
// para que a recusa venha da allowlist e nao de LOG_AUSENTE.
for (const rel of [
  "research/governanca/PAPEIS.md",
  "research/schemas/documento.schema.md",
  "research/taxonomia/estados.md",
  "research/tarefas/T-999/tarefa.md",
  "research/linhagens/../governanca/PAPEIS.md",
  "research/evidencias/brain/C-999/outro.md",
  "research/evidencias/outra/C-999/evidencia.md",
  "AGENTS.md",
]) {
  test(`allowlist: recusa ${rel}`, () => {
    const real = path.posix.normalize(rel);
    const f = montar({ conteudo: "---\nid: N\n---\n\n# Norma\n\n## Limitações\n\nx\n", caminho: real });
    try {
      const a = fs.readFileSync(f.alvo, "utf8"); const l = fs.readFileSync(f.log, "utf8");
      assert.ok(fs.existsSync(f.log), "o log existe, a recusa tem de ser da allowlist");
      for (const local of ["antes-de-secao", "cabecalho"]) {
        assert.throws(() => sobrepor(base(f, { alvo: rel, local, secao: "## Limitações", simular: true })), /FORA_DA_ALLOWLIST/);
      }
      assert.throws(() => sobrepor(base(f, { alvo: rel, local: "antes-de-secao", secao: "## Limitações" })), /FORA_DA_ALLOWLIST/);
      assert.equal(fs.readFileSync(f.alvo, "utf8"), a);
      assert.equal(fs.readFileSync(f.log, "utf8"), l);
    } finally { f.limpar(); }
  });
}

test("BOM e preservado: bytes antes e depois da insercao nao mudam", () => {
  const conteudo = "﻿---\nid: X\n---\n\n# D\n\n## Limitações\n\ny\n";
  const f = montar({ conteudo, caminho: "research/evidencias/brain/C-999/evidencia.md" });
  try {
    const antes = fs.readFileSync(f.alvo);
    sobrepor(base(f, { local: "antes-de-secao", secao: "## Limitações", texto: "## Nota datada 2026-10-11\n\nP." }));
    const depois = fs.readFileSync(f.alvo);
    const i = antes.indexOf("## Limitações");
    assert.ok(depois.subarray(0, i).equals(antes.subarray(0, i)));
    assert.ok(depois.subarray(depois.length - (antes.length - i)).equals(antes.subarray(i)));
  } finally { f.limpar(); }
});

test("falha ao gravar o log restaura o alvo ao original", () => {
  const f = montar();
  try {
    const a = fs.readFileSync(f.alvo, "utf8");
    fs.rmSync(f.log); fs.mkdirSync(f.log); // existe, mas nao e legivel como arquivo
    assert.throws(() => sobrepor(base(f)), /LOG_FALHOU/);
    assert.equal(fs.readFileSync(f.alvo, "utf8"), a);
  } finally { f.limpar(); }
});

// ---------------------------------------------------------------------------------------------
// CASOS REAIS: edicoes manuais dos integradores de T-227 e T-228.
// ---------------------------------------------------------------------------------------------
// Extrai TODAS as notas datadas do cabecalho (um documento pode ter recebido varias, em ordem: a
// segunda de PSQ-complexidade veio de T-232). Cada nota comeca em `>` + `> **Nota datada`.
function removerBlocoCabecalho(texto) {
  const linhas = texto.split("\n");
  const ini = linhas.map((l, k) => (l.startsWith("> **Nota datada") && linhas[k - 1] === ">" ? k : -1)).filter((k) => k >= 0);
  if (!ini.length) return null;
  let fim = ini[0];
  while (fim < linhas.length && linhas[fim].startsWith(">")) fim += 1;
  const notas = ini.map((k, n) => {
    const limite = n + 1 < ini.length ? ini[n + 1] - 1 : fim;
    return linhas.slice(k, limite).map((l) => (l === ">" ? "" : l.slice(2))).join("\n");
  });
  return { pre: [...linhas.slice(0, ini[0] - 1), ...linhas.slice(fim)].join("\n"), notas };
}

for (const [rotulo, rel, cfg = {}] of [
  ["T-228 A3", "research/linhagens/psq/PSQ-artigo-final-primorial-dilation.md"],
  ["T-228 A5", "research/linhagens/psq/PSQ-teoria-rh-resumo.md"],
  ["T-227 psq", "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md", { atualizar: true, data: "2026-10-10" }],
]) {
  test(`caso real ${rotulo}: ida-e-volta reproduz a edicao manual byte a byte`, (t) => {
    const viva = path.join(RAIZ_VIVA, rel);
    if (!fs.existsSync(viva)) return t.skip(`${rel} ausente neste layout`);
    const atual = fs.readFileSync(viva, "utf8");
    const tirado = removerBlocoCabecalho(atual);
    if (!tirado) return t.skip("bloco de nota datada nao encontrado no formato de cabecalho");
    const alvoAtual = rel;
    // A edicao manual de T-227 tambem moveu `atualizado_em` (do valor de criacao, 2026-08-11, para 2026-10-10).
    const pre = cfg.atualizar ? tirado.pre.replace(/^atualizado_em: .*$/m, `atualizado_em: ${tirado.pre.match(/^criado_em: (.*)$/m)[1]}`) : tirado.pre;
    const f = montar({ conteudo: pre, caminho: alvoAtual });
    try {
      const propViva = path.join(RAIZ_VIVA, "research", "migracao", "propriedade.md");
      const dataFinal = atual.match(/^atualizado_em: (.*)$/m)[1];
      let r;
      for (const nota of tirado.notas) {
        r = sobrepor({ ...base(f), propriedade: fs.existsSync(propViva) ? propViva : f.prop, texto: nota, data: cfg.atualizar ? dataFinal : "2026-10-11", atualizarData: Boolean(cfg.atualizar) });
      }
      assert.equal(fs.readFileSync(f.alvo, "utf8"), atual);
      assert.ok(["preparada", "validada", "sem-linha"].includes(r.fase), r.fase);
      assert.equal(r.entrada, 1 + tirado.notas.length);
    } finally { f.limpar(); }
  });
}

test("caso real T-227 C-020: ida-e-volta (antes-de-secao + atualizar-data) reproduz a edicao manual", (t) => {
  const rel = "research/evidencias/brain/C-020/evidencia.md";
  const viva = path.join(RAIZ_VIVA, rel);
  if (!fs.existsSync(viva)) return t.skip(`${rel} ausente neste layout`);
  const atual = fs.readFileSync(viva, "utf8");
  const ini = atual.indexOf("## Nota datada 2026-10-09");
  const fim = atual.indexOf("## Limitações");
  if (ini < 0 || fim < ini) return t.skip("secao de nota datada nao encontrada");
  const texto = atual.slice(ini, fim).replace(/\n+$/, "");
  const pre = (atual.slice(0, ini) + atual.slice(fim)).replace(/^atualizado_em: .*$/m, "atualizado_em: 2026-09-10");
  const f = montar({ conteudo: pre, caminho: rel });
  try {
    sobrepor({ ...base(f), local: "antes-de-secao", secao: "## Limitações", texto, data: "2026-10-10", atualizarData: true });
    assert.equal(fs.readFileSync(f.alvo, "utf8"), atual);
  } finally { f.limpar(); }
});
}

if (require.main === module) registrar();

module.exports = { registrar, montar, cabecalhoPreparado };
