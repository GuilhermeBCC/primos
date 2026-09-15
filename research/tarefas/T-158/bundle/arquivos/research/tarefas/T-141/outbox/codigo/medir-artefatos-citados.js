#!/usr/bin/env node
// T-141 — mede as tres contagens da tarefa a partir das fontes CONGELADAS do bundle.
//
// (i)   artefatos DISTINTOS citados pelas celulas `Evidencia` dos claims do REGISTRY
// (ii)  quantos existem HOJE na arvore de trabalho
// (iii) quantos sao recuperaveis da arvore de `329f324e^` (4dcad5c430476578a5aa6779f8776a7ff8592e62)
//
// Le SOMENTE bundle/arquivos/. Nao roda git, nao abre o repositorio.
// Uso: node outbox/codigo/medir-artefatos-citados.js [--json|--tsv]

const fs = require("fs");
const path = require("path");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle", "arquivos");
const REGISTRY = path.join(BUNDLE, "fontes-legadas", "brain", "REGISTRY.md");
const HOJE = path.join(BUNDLE, "research/tarefas/T-141/fontes/arvore-hoje.txt");
const PAI = path.join(BUNDLE, "research/tarefas/T-141/fontes/arvore-329f324e-pai.txt");

// ---------------------------------------------------------------- parser de linha
// Mesma regra de celula do parser canonico `lib/registry-parser.js` (transcrito
// integral em bundle/instrucoes.md): pipe precedido por numero IMPAR de barras
// invertidas esta escapado e NAO separa celula.
function unescapedPipePositions(line) {
  const positions = [];
  for (let i = 0; i < line.length; i += 1) {
    if (line[i] !== "|") continue;
    let backslashes = 0;
    for (let p = i - 1; p >= 0 && line[p] === "\\"; p -= 1) backslashes += 1;
    if (backslashes % 2 === 0) positions.push(i);
  }
  return positions;
}

function cells(line) {
  const pos = unescapedPipePositions(line);
  if (pos.length < 2 || pos[0] !== 0 || pos[pos.length - 1] !== line.length - 1) return null;
  const out = [];
  for (let i = 0; i < pos.length - 1; i += 1) {
    out.push(line.slice(pos[i] + 1, pos[i + 1]).trim());
  }
  return out;
}

// A coluna `Evidencia` NAO pode ser lida por indice fixo. Tres linhas do REGISTRY
// (C-020, C-082, C-046) trazem `|` NAO escapado dentro de uma celula — `|Cand_k|`,
// `|π-li|`, `q | N_p` — e cada um cria uma celula a mais, deslocando as colunas
// seguintes. Ler por indice perde texto de evidencia (medido: `src/e2e_excess_multiscale.js`,
// unico artefato de C-082, some inteiro).
//
// A ancora correta e a MESMA do parser canonico `lib/registry-parser.js`: a celula
// de status e reconhecivel por valor e tem de ser UNICA na linha. Evidencia e tudo
// entre o status e a ultima celula (data), reunido com "|" para nao perder o
// caractere que provocou a divisao.
const TESTES_STATUS = [
  (v) => v === "✅",
  (v) => /^⚠️?$/.test(v),
  (v) => v === "🟡",
  (v) => /^❌\s+R-\d+$/.test(v),
];

function evidenciaDe(c) {
  const idx = [];
  for (let i = 1; i < c.length - 1; i += 1) {
    if (TESTES_STATUS.some((t) => t(c[i]))) idx.push(i);
  }
  if (idx.length !== 1) return { erro: "celulas de status encontradas: " + idx.length };
  const s = idx[0];
  if (s + 1 > c.length - 2) return { erro: "sem celula de evidencia entre status e data" };
  return { statusIdx: s, status: c[s], evidencia: c.slice(s + 1, c.length - 1).join("|") };
}

// ---------------------------------------------------------------- inventarios
// Formato agrupado: linha de diretorio sem indentacao terminada em "/", depois
// linhas de arquivo indentadas com TAB. Diretorio pode vir citado com escape
// octal do git para bytes nao-ASCII.
function lerInventario(arquivo) {
  const texto = fs.readFileSync(arquivo, "utf8");
  const linhas = texto.split(/\r?\n/);
  const inicio = linhas.findIndex((l) => l.trim() === "## Inventario");
  if (inicio < 0) throw new Error("sem secao '## Inventario' em " + arquivo);

  const caminhos = new Set();
  const basenames = new Map(); // basename -> [caminhos]
  const foraDoFormato = [];
  let dir = null;
  for (let i = inicio + 1; i < linhas.length; i += 1) {
    const l = linhas[i];
    if (l === "") continue;
    if (l.startsWith("\t")) {
      if (dir === null) throw new Error("arquivo sem diretorio corrente na linha " + (i + 1));
      const base = l.slice(1);
      const completo = dir === "./" ? base : dir + base;
      caminhos.add(completo);
      if (!basenames.has(base)) basenames.set(base, []);
      basenames.get(base).push(completo);
      continue;
    }
    let d = l;
    if (d.startsWith('"')) d = d.slice(1);
    if (!d.endsWith("/")) {
      foraDoFormato.push({ linha: i + 1, conteudo: l });
      continue;
    }
    dir = d;
  }
  if (foraDoFormato.length) {
    throw new Error(
      "linhas fora do formato agrupado em " +
        path.basename(arquivo) +
        ": " +
        JSON.stringify(foraDoFormato.slice(0, 5))
    );
  }
  return { caminhos, basenames, arquivo: path.basename(arquivo) };
}

// ---------------------------------------------------------------- extracao
// Token de caminho de arquivo: nome com extensao, possivelmente precedido de
// diretorios. Deliberadamente NAO fixa a lista de extensoes — a lista sai da
// medicao, para que citacao com extensao inesperada apareca como achado.
const RE_ARQ = /[A-Za-z0-9_][A-Za-z0-9_./+-]*\.[A-Za-z][A-Za-z0-9_+]{0,4}(?![A-Za-z0-9_])/g;

// Extensoes tratadas como CODIGO (fonte compilavel/interpretavel ou binario gerado).
const EXT_CODIGO = new Set([
  "py", "cpp", "js", "c", "cu", "exe", "h", "hpp", "sh", "R", "rs",
  "go", "java", "ipynb", "jl", "ts", "cc", "cxx", "f90", "m",
]);

function extrairCitacoes(evidencia) {
  const achados = new Set();
  const m = evidencia.match(RE_ARQ);
  if (m) for (const t of m) achados.add(t);
  return [...achados];
}

// ---------------------------------------------------------------- resolucao
function resolver(token, inv) {
  if (inv.caminhos.has(token)) return { modo: "caminho-exato", em: [token] };
  if (token.includes("/")) {
    const suf = "/" + token;
    const hits = [];
    for (const c of inv.caminhos) if (c.endsWith(suf)) hits.push(c);
    if (hits.length) return { modo: "sufixo-de-caminho", em: hits };
  }
  const base = token.split("/").pop();
  const hits = inv.basenames.get(base);
  if (hits && hits.length) return { modo: "basename", em: hits.slice() };
  return null;
}

// ---------------------------------------------------------------- controles
// Controle positivo: caminhos que a montagem ja resolveu e nomeou na tarefa.
// Se qualquer um deixar de reaparecer, a receita de resolucao esta quebrada e o
// negativo ("nao existe") nao vale.
const CONTROLES = [
  { token: "np_cm_transition.cpp", esperado: { hoje: false, pai: true } },
  { token: "auditoria_r_crivo.cpp", esperado: { hoje: false, pai: true } },
  { token: "algebraic_hierarchy.py", esperado: { hoje: false } },
  { token: "research/evidencias/omega-paley-exato.c", esperado: { hoje: true } },
];

// ---------------------------------------------------------------- medicao
// `medir()` devolve o objeto inteiro; `main()` so o imprime. A separacao e o portao
// CODIGO_SEM_INTERFACE (OP-482): quem consumir esta medicao numa tarefa seguinte importa
// `medir` e nao precisa recopiar o parser nem neutralizar a impressao.
function medir() {
  const registry = fs.readFileSync(REGISTRY, "utf8");
  const linhas = registry.split(/\r?\n/);

  const claims = [];
  const anomalias = [];
  for (let i = 0; i < linhas.length; i += 1) {
    const l = linhas[i];
    if (!/^\|\s*C-\d+\s*\|/.test(l)) continue;
    const c = cells(l);
    if (!c) {
      anomalias.push({ linha: i + 1, problema: "envelope de tabela invalido" });
      continue;
    }
    const ev = evidenciaDe(c);
    if (ev.erro) {
      anomalias.push({ linha: i + 1, id: c[0], problema: ev.erro, celulas: c.length });
      continue;
    }
    if (c.length !== 5) {
      anomalias.push({
        linha: i + 1,
        id: c[0],
        problema:
          "pipe nao escapado dentro de celula: " + c.length + " celulas em vez de 5; " +
          "evidencia lida por ancora de status (indice " + ev.statusIdx + "), nao por indice fixo",
      });
    }
    claims.push({ id: c[0], linha: i + 1, status: ev.status, evidencia: ev.evidencia, celulas: c.length });
  }

  const retratacoes = [];
  for (let i = 0; i < linhas.length; i += 1) {
    const l = linhas[i];
    if (!/^\|\s*R-\d+\s*\|/.test(l)) continue;
    const c = cells(l);
    if (!c || c.length < 5) continue;
    retratacoes.push({ id: c[0], linha: i + 1, evidencia: c[c.length - 1] });
  }

  const hoje = lerInventario(HOJE);
  const pai = lerInventario(PAI);

  const artefatos = new Map();
  for (const cl of claims) {
    for (const tok of extrairCitacoes(cl.evidencia)) {
      if (!artefatos.has(tok)) artefatos.set(tok, { token: tok, claims: [] });
      artefatos.get(tok).claims.push(cl.id);
    }
  }
  for (const a of artefatos.values()) {
    a.ext = a.token.split(".").pop();
    a.codigo = EXT_CODIGO.has(a.ext);
    a.hoje = resolver(a.token, hoje);
    a.pai = resolver(a.token, pai);
  }

  // Dois TOKENS podem nomear o MESMO arquivo: C-011 cita `np_cm_transition.cpp`
  // e C-020 cita `brain/codigo/.../np_cm_transition.cpp`. Contar tokens inflaria
  // "artefatos distintos". Agrupamos quando um token e sufixo de caminho do outro
  // (mesmo basename e um deles termina no outro).
  const porBasename = new Map();
  for (const a of artefatos.values()) {
    const b = a.token.split("/").pop();
    if (!porBasename.has(b)) porBasename.set(b, []);
    porBasename.get(b).push(a);
  }
  for (const [b, grupo] of porBasename) {
    if (grupo.length < 2) continue;
    // o token mais longo (mais qualificado) e o canonico do grupo
    const canonico = grupo.slice().sort((x, y) => y.token.length - x.token.length)[0];
    for (const a of grupo) {
      const eSufixo = canonico.token === a.token || canonico.token.endsWith("/" + a.token);
      a.mesmoArquivoQue = eSufixo ? canonico.token : null;
      if (!eSufixo) a.basenameColide = b;
    }
  }
  for (const a of artefatos.values()) {
    if (a.mesmoArquivoQue === undefined) a.mesmoArquivoQue = a.token;
    if (a.mesmoArquivoQue === null) a.mesmoArquivoQue = a.token; // colisao, nao fusao
  }

  const todos = [...artefatos.values()].sort((x, y) => x.token.localeCompare(y.token));
  const codigo = todos.filter((a) => a.codigo);
  const arquivosDistintos = new Set(todos.map((a) => a.mesmoArquivoQue));
  const arquivosDistintosCodigo = new Set(codigo.map((a) => a.mesmoArquivoQue));
  const tokensFundidos = todos.filter((a) => a.mesmoArquivoQue !== a.token);

  // Resolucao por `basename` e mais fraca que por caminho: pode casar homonimo
  // noutra pasta. Contamos quantas resolucoes sao ambiguas (mais de um hit).
  const ambiguos = todos
    .filter((a) => (a.hoje && a.hoje.em.length > 1) || (a.pai && a.pai.em.length > 1))
    .map((a) => ({
      token: a.token,
      hits_hoje: a.hoje ? a.hoje.em.length : 0,
      hits_pai: a.pai ? a.pai.em.length : 0,
    }));

  // --- contagens POR CLAIM (o denominador que a opcao (b) custeia) ---
  const porClaim = claims.map((cl) => {
    const toks = extrairCitacoes(cl.evidencia).map((t) => artefatos.get(t)).filter(Boolean);
    const cod = toks.filter((a) => a.codigo);
    return {
      id: cl.id,
      status: cl.status,
      cita_arquivo: toks.length > 0,
      cita_codigo: cod.length > 0,
      codigo_citado: cod.map((a) => a.token),
      todo_codigo_ausente_hoje: cod.length > 0 && cod.every((a) => !a.hoje),
      algum_codigo_ausente_hoje: cod.some((a) => !a.hoje),
      algum_artefato_existe_hoje: toks.some((a) => a.hoje),
      codigo_ausente_hoje_recuperavel: cod.filter((a) => !a.hoje && a.pai).map((a) => a.token),
      codigo_irrecuperavel: cod.filter((a) => !a.hoje && !a.pai).map((a) => a.token),
    };
  });

  const cont = (lista) => ({
    tokens_citados: lista.length,
    existem_hoje: lista.filter((a) => a.hoje).length,
    presentes_no_pai: lista.filter((a) => a.pai).length,
    ausentes_hoje: lista.filter((a) => !a.hoje).length,
    ausentes_hoje_mas_no_pai: lista.filter((a) => !a.hoje && a.pai).length,
    em_nenhuma_das_duas: lista.filter((a) => !a.hoje && !a.pai).length,
  });

  const controles = CONTROLES.map((ctl) => {
    const rh = resolver(ctl.token, hoje);
    const rp = resolver(ctl.token, pai);
    const obtido = { hoje: !!rh, pai: !!rp };
    const ok = Object.keys(ctl.esperado).every((k) => ctl.esperado[k] === obtido[k]);
    return { token: ctl.token, esperado: ctl.esperado, obtido, ok };
  });

  const saida = {
    fonte: {
      registry: "fontes-legadas/brain/REGISTRY.md",
      arvore_hoje: hoje.arquivo,
      arvore_pai: pai.arquivo,
      caminhos_no_inventario_hoje: hoje.caminhos.size,
      caminhos_no_inventario_pai: pai.caminhos.size,
    },
    claims_parseados: claims.length,
    claims_com_citacao_de_arquivo: porClaim.filter((c) => c.cita_arquivo).length,
    claims_que_citam_codigo: porClaim.filter((c) => c.cita_codigo).length,
    claims_com_todo_o_codigo_ausente_hoje: porClaim.filter((c) => c.todo_codigo_ausente_hoje).length,
    claims_com_algum_codigo_ausente_hoje: porClaim.filter((c) => c.algum_codigo_ausente_hoje).length,
    claims_com_algum_artefato_existente_hoje: porClaim.filter((c) => c.algum_artefato_existe_hoje).length,
    claims_com_codigo_irrecuperavel: porClaim.filter((c) => c.codigo_irrecuperavel.length > 0).map((c) => c.id),
    anomalias_de_parsing: anomalias,
    retratacoes_parseadas: retratacoes.length,
    controles,
    arquivos_distintos_apos_fusao_de_tokens: arquivosDistintos.size,
    arquivos_distintos_codigo_apos_fusao: arquivosDistintosCodigo.size,
    tokens_fundidos: tokensFundidos.map((a) => ({ token: a.token, mesmo_arquivo_que: a.mesmoArquivoQue })),
    resolucoes_ambiguas: ambiguos,
    por_claim: porClaim,
    extensoes: Object.fromEntries(
      [...todos.reduce((m, a) => m.set(a.ext, (m.get(a.ext) || 0) + 1), new Map())].sort(
        (x, y) => y[1] - x[1] || x[0].localeCompare(y[0])
      )
    ),
    contagens_todos_artefatos: cont(todos),
    contagens_apenas_codigo: cont(codigo),
    artefatos: todos.map((a) => ({
      token: a.token,
      ext: a.ext,
      codigo: a.codigo,
      claims: a.claims,
      hoje: a.hoje ? { modo: a.hoje.modo, em: a.hoje.em } : null,
      pai: a.pai ? { modo: a.pai.modo, em: a.pai.em } : null,
    })),
  };

  return saida;
}

// ---------------------------------------------------------------- tabela TSV
// Gerador da tabela por artefato publicada em outbox/tabelas/artefatos-citados.tsv.
// Ela existia so como arquivo, sem programa que a produzisse (defeito D2 da devolucao
// de 2026-09-03, evento 000010): main() ramificava apenas em --json, e o ramo sem flag
// imprime texto legivel com padEnd, nao TSV. Este gerador reproduz os mesmos bytes ja
// publicados: sha256 LF abfaa7f1911910a19a64b26eada56a7549849819f9441fb20bf4f55cd234aa5a.
// Uma linha por TOKEN citado (65), na mesma ordem de `saida.artefatos`
// (token.localeCompare); separador de linha LF; `claims` separados por espaco.
const COLUNAS_TSV = ["token", "ext", "classe", "situacao", "modo_hoje", "modo_pai", "claims"];

function tabelaTsv(saida) {
  const linhas = [COLUNAS_TSV.join("\t")];
  for (const a of saida.artefatos) {
    linhas.push(
      [
        a.token,
        a.ext,
        a.codigo ? "codigo" : "documento",
        a.hoje ? "existe_hoje" : a.pai ? "recuperavel_do_pai" : "irrecuperavel",
        a.hoje ? a.hoje.modo : "-",
        a.pai ? a.pai.modo : "-",
        a.claims.join(" "),
      ].join("\t")
    );
  }
  return linhas.join("\n") + "\n";
}

// ---------------------------------------------------------------- main
function main(argv = process.argv.slice(2)) {
  const saida = medir();
  const { anomalias_de_parsing: anomalias, controles } = saida;
  const todos = saida.artefatos;
  const codigo = todos.filter((a) => a.codigo);

  if (argv.includes("--json")) {
    process.stdout.write(JSON.stringify(saida, null, 2) + "\n");
    return saida;
  }

  if (argv.includes("--tsv")) {
    process.stdout.write(tabelaTsv(saida));
    return saida;
  }

  console.log("inventario hoje: " + saida.fonte.caminhos_no_inventario_hoje + " caminhos | inventario pai: " + saida.fonte.caminhos_no_inventario_pai);
  console.log("claims parseados: " + saida.claims_parseados);
  console.log("claims que citam ao menos um arquivo: " + saida.claims_com_citacao_de_arquivo);
  console.log("claims que citam ao menos um arquivo de CODIGO: " + saida.claims_que_citam_codigo);
  console.log("  ...com TODO o codigo ausente hoje: " + saida.claims_com_todo_o_codigo_ausente_hoje);
  console.log("  ...com ALGUM codigo ausente hoje:  " + saida.claims_com_algum_codigo_ausente_hoje);
  console.log("claims com ALGUM artefato existente hoje: " + saida.claims_com_algum_artefato_existente_hoje);
  console.log("claims com codigo IRRECUPERAVEL: " + JSON.stringify(saida.claims_com_codigo_irrecuperavel));
  console.log("retratacoes parseadas: " + saida.retratacoes_parseadas);
  console.log("anomalias de parsing: " + anomalias.length);
  for (const an of anomalias) console.log("  linha " + an.linha + " " + (an.id || "") + ": " + an.problema);
  console.log("\ntokens que nomeiam o mesmo arquivo (fundidos): " + JSON.stringify(saida.tokens_fundidos));
  console.log("resolucoes ambiguas (mais de um hit): " + JSON.stringify(saida.resolucoes_ambiguas));
  console.log("\ncontroles positivos:");
  for (const c of controles) {
    console.log(
      "  " + (c.ok ? "OK  " : "FALHOU  ") + c.token +
      "  esperado=" + JSON.stringify(c.esperado) + "  obtido=" + JSON.stringify(c.obtido)
    );
  }
  console.log("\nextensoes citadas: " + JSON.stringify(saida.extensoes));
  console.log("\nTODOS os artefatos citados: " + JSON.stringify(saida.contagens_todos_artefatos));
  console.log("APENAS codigo:              " + JSON.stringify(saida.contagens_apenas_codigo));
  console.log("arquivos distintos apos fundir tokens do mesmo arquivo: " +
    saida.arquivos_distintos_apos_fusao_de_tokens + " (codigo: " + saida.arquivos_distintos_codigo_apos_fusao + ")");
  console.log("\n--- codigo, um por linha ---");
  for (const a of codigo) {
    console.log(
      a.token.padEnd(56) +
        "  " + (a.hoje ? "HOJE:" + a.hoje.modo : "HOJE:-") +
        "  " + (a.pai ? "PAI:" + a.pai.modo : "PAI:-") +
        "  [" + a.claims.join(",") + "]"
    );
  }
  console.log("\n--- nao-codigo, um por linha ---");
  for (const a of todos.filter((x) => !x.codigo)) {
    console.log(
      a.token.padEnd(56) +
        "  " + (a.hoje ? "HOJE:" + a.hoje.modo : "HOJE:-") +
        "  " + (a.pai ? "PAI:" + a.pai.modo : "PAI:-") +
        "  [" + a.claims.join(",") + "]"
    );
  }
}

if (require.main === module) main();

module.exports = { medir, main, tabelaTsv, cells, evidenciaDe, extrairCitacoes, lerInventario, resolver, unescapedPipePositions, EXT_CODIGO, CONTROLES };
