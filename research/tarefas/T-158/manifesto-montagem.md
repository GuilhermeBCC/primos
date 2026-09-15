---
id: montagem:T-158:92575c77-d018-4aea-a0fb-b8ecf33b5e4c
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-15
atualizado_em: 2026-09-15
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-158
papel: agente-cientifico
tarefa_sha256: 4c3f557c082702a4199006920df7da8a8ce5c9af32fa1337abeb32c4aaaaf644
tarefa_contrato_sha256: 13f535184b78a461927529679160e000f310744c0642d5066550845676f331ef
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-158

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-577-nenhum-portao-executa-o-codigo-que-a-outbox-publica-como-reg.md (OP-577). Por que vale: **Medido de ponta a ponta no proprio ledger de `T-141`, e o caso e completo.** A entrega de Custo estimado pela oportunidade: Baixo a medio. O portao ja existe e ja abre cada `outbox/codigo/*.js`; falta executa-lo. O que a NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se for medido que a execucao ja e coberta por outro portao ou por rito obrigatorio — isto e, se existir hoje algum ponto do fluxo que rode o comando publicado e recuse `exit != 0`. Morre tambem se for medido que o custo de executar codigo de outbox dentro da transicao e proibitivo ou inseguro (por exemplo: entre os `outbox/codigo/*` ja congelados, uma fracao relevante nao roda de forma determinista, depende de rede, ou leva mais que o teto de tempo do portao) — nesse caso a resposta certa nao e o portao, e a medicao o mostra.  Acrescentados em 2026-09-05 pela decisão de sandbox (seção homônima, no fim), para a tarefa derivada herdar por campo e não só por prosa:  2. **Teto e determinismo, medidos antes de codificar.** Rodar os `39` `.js` elegíveis (item 3 da    decisão) sob o item 2 da decisão, duas vezes, `sha256` das saídas: se mais de `1` em `4`    estourar o teto ou divergir entre execuções, o teto ou o desenho voltam à decisão antes de    qualquer código no fluxo. 3. **O portão tem de reprovar o caso que motivou a OP.** Aplicado à entrega original de `T-141`    (`git show ccdf7533:research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js`, com um    `regenerar.json` escrito pelo testador a partir dos dois comandos que o `resultado.md` daquela    entrega publica), tem de falhar nas duas famílias: `exit=1` do programa e `.tsv` sem gerador.    Se passar, o portão não mede o que a OP mediu. 4. **O portão não escreve na árvore git.** Mesma listagem de `git status --porcelain    research/tarefas/<T>` antes e depois de uma execução sobre entrega válida (não "vazio": com o    autocommit do `Stop` global e agentes concorrentes, vazio é corrida, não propriedade). Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

### Proveniencia historica congelada na montagem (papel agente-cientifico secao 6.5)

O criterio de morte item 3 (secao "Decisao de sandbox" de OP-577) manda o portao reprovar
"a entrega original de T-141", identificada pelo commit `ccdf7533` (2026-09-02,
"T-141: medir e decidir o destino dos artefatos de codigo que sairam com legacy/"). O arquivo
congelado acima em `research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js` e
`research/tarefas/T-141/outbox/resultado.md` sao o estado ATUAL (pos-devolucao por defeito
formal, evento 000010 de T-141, commit `0541d342`) — sha256 diferente do blob historico e
JA CORRIGIDO. Rodar o portao contra o arquivo atual NAO reproduz o defeito que a OP mede.

Os dois blobs historicos foram obtidos agora, durante a montagem (`git show ccdf7533:<path>`,
via `execFileSync`, sem shell), e ficam congelados aqui porque a etapa 1 nao pode ler o
repositorio nem o historico do git.

#### `medir-artefatos-citados.js` em `ccdf7533` (sha256 `329cfa3ccfd7b87d07b21ca13f47fdcc3dbed7cfcd00bd8e0a8b35afa56ea478`, 17314 bytes)

```javascript
#!/usr/bin/env node
// T-141 — mede as tres contagens da tarefa a partir das fontes CONGELADAS do bundle.
//
// (i)   artefatos DISTINTOS citados pelas celulas `Evidencia` dos claims do REGISTRY
// (ii)  quantos existem HOJE na arvore de trabalho
// (iii) quantos sao recuperaveis da arvore de `329f324e^` (4dcad5c430476578a5aa6779f8776a7ff8592e62)
//
// Le SOMENTE bundle/arquivos/. Nao roda git, nao abre o repositorio.
// Uso: node outbox/codigo/medir-artefatos-citados.js [--json]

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

// ---------------------------------------------------------------- main
function main(argv = process.argv.slice(2)) {
  const saida = medir();
  const { anomalias, controles } = saida;
  const todos = saida.artefatos;
  const codigo = todos.filter((a) => a.codigo);

  if (argv.includes("--json")) {
    process.stdout.write(JSON.stringify(saida, null, 2) + "\n");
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

module.exports = { medir, main, cells, evidenciaDe, extrairCitacoes, lerInventario, resolver, unescapedPipePositions, EXT_CODIGO, CONTROLES };
```

#### Trecho de `resultado.md` em `ccdf7533` — os dois comandos publicados como "Regenerar tudo"

```
Regenerar tudo, da raiz do projeto:

```bash
node research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js
node research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js --json
```

O script separa `medir()` de `main()` e exporta a interface (`medir`, `cells`, `evidenciaDe`,
`resolver`, `lerInventario`, …) sob `module.exports`, com o `main` guardado por
`require.main === module` — o p
```

Note que a versao historica **nao tem flag `--tsv`** — o programa so ramifica em `--json`
(a mesma medida que `OP-577` descreve: "o unico caractere de tabulacao do arquivo estava na
leitura do inventario, e main() so ramificava em --json"). Um `regenerar.json` fiel a esta
entrega historica lista os dois comandos acima (sem `--tsv`) e declara
`outbox/tabelas/artefatos-citados.tsv` em `produz` de nenhum item — e por isso tem de
disparar `ARTEFATO_SEM_GERADOR`. O primeiro comando (sem flag) aborta com
`TypeError: Cannot read properties of undefined (reading 'length')` porque `main()`
desestruturava `anomalias` e `medir()` devolvia `anomalias_de_parsing` (bug corrigido no
commit `0541d342`, visivel comparando a linha `const { anomalias, controles } = saida;`
acima contra a versao atual congelada de `medir-artefatos-citados.js`, que ja le
`anomalias_de_parsing: anomalias`) — e por isso tem de disparar o `exit=1` que o criterio de
morte item 3 exige medir.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | 31ed901cd96c32a21cb92f489dfd16d9630b558d8f106f21696f9458adeef876 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | f19be1a434f4bf73d34425a8f345bb429136c6e26601085ebae932a6c5b0a6a2 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 5d9c215a03ffd5fb18944d9743c24905dcd76799ada11ccef698906bd5cf9da1 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | b53eafa24b754ca7829b8f328358e54750d0a89c7d86b814308b5f5366bdd78c | fonte do portao CODIGO_SEM_INTERFACE / validateDeliveryReady, objeto da tarefa |  |
| research.ferramentas.montar-contexto | research/ferramentas/montar-contexto.js | c0b00150502d5113080f4fdd848c130ae8bf08147d6105eb4bd87634da7130a4 | dependencia estatica de tarefas.js (define lerAllowlist, usada dentro de validateDeliveryReady) |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | dependencia estatica de tarefas.js e montar-contexto.js (parseMarkdownFile) |  |
| research.ferramentas.papeis | research/ferramentas/papeis.js | 18e5294b075bc50f25f3f374d3cdd047c96fbdaad6e807d5187c159b07d84c24 | dependencia estatica de tarefas.js e montar-contexto.js (resolverPapel/papelAposentado) |  |
| OP-577 | research/oportunidades/OP-577-nenhum-portao-executa-o-codigo-que-a-outbox-publica-como-reg.md | 0cb0c3d4efa825b19f729ad4c2cd9a3a4ee33143473d7b2fc00c57d8e1fc9741 | oportunidade de origem desta tarefa, inclui a Decisao de sandbox integral |  |
| OP-482 | research/oportunidades/OP-482-artefato-outbox-codigo-js-congelado-sem-interface-obriga-a-p.md | 48be1ecb8542bf4c60055a436b2ced047ba77aac63f8eb6ad41d7d14a22cde4c | oportunidade que criou o portao CODIGO_SEM_INTERFACE, citada pelo objetivo |  |
| artefato:research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js | research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js | 5b394bb13b1e4ccdf8c2a907ff616db19c1added90aab8b6bca94ed184b2dbaa | estado atual (pos-conserto) do script que motivou a OP-577; ver proveniencia historica nas Instrucoes | concluida |
| artefato:research/tarefas/T-141/outbox/resultado.md | research/tarefas/T-141/outbox/resultado.md | ef92e77518c736f55bc5db00f6c4674efe169b1fbba0e7c75bad47235b0cb468 | estado atual (pos-conserto) do resultado que motivou a OP-577; ver proveniencia historica nas Instrucoes | concluida |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/lease.js | dependencia estatica de tarefas.js (acquireLease/releaseLease), usada por portoes de lease/claim alheios a CODIGO_SEM_INTERFACE; mantida fora para caber no teto de 1.000.000 bytes. Se a implementacao do novo portao precisar de um simbolo daqui, devolva nomeando o simbolo exato (papel agente-cientifico secao 9). |
| research/ferramentas/catraca-normativa.js | dependencia estatica de tarefas.js, usada pelos portoes de escopo/nivel de linhagem, alheios a CODIGO_SEM_INTERFACE; mesma razao de exclusao acima. |
| research/ferramentas/propor.js | dependencia estatica de tarefas.js (propostasPendentes), usada pelo portao PROPOSTAS_PENDENTES, alheio a CODIGO_SEM_INTERFACE; mesma razao de exclusao acima. |
| research/ferramentas/revisao-critica.js | dependencia estatica de tarefas.js (pareceresEm/parecerVigente/ultimaEntrega), usada pelos portoes de parecer/merito, alheios a CODIGO_SEM_INTERFACE; mesma razao de exclusao acima. |
| research/ferramentas/propriedade.js | dependencia estatica de montar-contexto.js (ownershipByEntity/validateOwnership), usada para resolver propriedade cientifica, alheia a lerAllowlist (o unico simbolo de montar-contexto.js que tarefas.js consome); mesma razao de exclusao acima. |
| lib/legado.js | dependencia estatica de montar-contexto.js (RAIZES legadas), usada para resolver caminhos de fontes-legadas/legacy/obsidian, alheia a lerAllowlist; mesma razao de exclusao acima. |
| research/tarefas/T-141/outbox/codigo/conferir-reentrega.js | segundo script da mesma entrega de T-141, citado no comando 'Regenerar tudo' do resultado.md, mas nao e o script que a OP-577 mede (o defeito das duas familias esta em medir-artefatos-citados.js); mantido fora para caber no teto. |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
