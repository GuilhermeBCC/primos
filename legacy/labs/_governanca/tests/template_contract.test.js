const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const templateRoot = path.resolve(__dirname, "..", "TEMPLATE-lab");

function read(relativePath) {
  return fs.readFileSync(path.join(templateRoot, relativePath), "utf8");
}

function assertContains(relativePath, patterns) {
  const text = read(relativePath);
  for (const pattern of patterns) {
    assert.match(text, pattern, `${relativePath} deveria conter ${pattern}`);
  }
}

const requiredFiles = [
  "LOG_PESQUISA.md",
  "pesquisa/estado.md",
  "pesquisa/diario.md",
  "pesquisa/hipoteses.md",
  "pesquisa/avancos.md",
    "pesquisa/direcoes.md",
    "pesquisa/TEMPLATE-baseline-operacional.json",
  "pesquisa/lab/briefings/TEMPLATE-briefing.md",
  "pesquisa/lab/notas/TEMPLATE-nota.md",
  "pesquisa/lab/scratch/README.md",
  "pesquisa/propostas/fila.md",
  "pesquisa/propostas/TEMPLATE-proposta.md",
];

test("o scaffold contém todos os arquivos obrigatórios do diretor", () => {
  for (const relativePath of requiredFiles) {
    assert.ok(
      fs.existsSync(path.join(templateRoot, relativePath)),
      `arquivo obrigatório ausente: ${relativePath}`
    );
  }
});

test("estado usa fases tipadas, bloqueio e ledgers sem contadores revogados", () => {
  const relativePath = "pesquisa/estado.md";
  assertContains(relativePath, [
    /- fase: ocioso/,
    /Fases válidas:.*pre-parecer.*consolidacao.*pausado/is,
    /## Bloqueio/,
    /tipo: nenhum \| preflight \| artigo-7 \| decisao-do-dono/,
    /`estado_da_entrega`: `nenhuma \| parcial \| completa`/,
    /`tipo_de_falha`: `nenhum \| formal \| operacional \| cientifica`/,
    /## Ledger de tentativas/,
    /## Pendências e decisões do dono/,
    /## Ledger de transições/,
  ]);

  const text = read(relativePath);
  assert.doesNotMatch(text, /exploracoes desde a ultima confirmacao/i);
  assert.doesNotMatch(text, /ciclos nao-ociosos gastos nesta semana/i);
  assert.doesNotMatch(text, /teto do Artigo 6\.1/i);
});

test("tarefa vazia é legível pelo verificador atual", () => {
  const text = read("pesquisa/estado.md");
  const taskSection = text.split("## Tarefa delegada")[1].split(/^## /m)[0];
  const ids = [...taskSection.matchAll(/^-[ \t]*id:[ \t]*(.*)$/gm)];
  const statuses = [...taskSection.matchAll(/^-[ \t]*status:[ \t]*(.*)$/gm)];
  assert.equal(ids.length, 1);
  assert.equal(statuses.length, 1);
  assert.equal(ids[0][1].trim(), "");
  assert.equal(statuses[0][1].trim(), "");
});

test("briefing fecha os gates formais antes da execução", () => {
  assertContains("pesquisa/lab/briefings/TEMPLATE-briefing.md", [
    /## Portão de precedência e retratações/,
    /claims confirmados relacionados/,
    /claims retratados\/contestados relacionados/,
    /## Hipótese ou pergunta testável/,
    /### Sucesso/,
    /### Fracasso/,
    /### Morte da linhagem/,
    /## Ground truth antes de qualquer resultado novo/,
    /### Checkpoints obrigatórios/,
    /## Achado não previsto/,
  ]);
});

test("nota traz validação reproduzível, achado inesperado e desfecho reconhecível", () => {
  assertContains("pesquisa/lab/notas/TEMPLATE-nota.md", [
    /\[VALIDACAO\]/,
    /resultado_esperado:/,
    /resultado_obtido:/,
    /status: PASSOU \| FALHOU \| INCONCLUSIVO/,
    /## Achado não previsto/,
    /## Desfecho/,
    /preenchido depois pelo diretor/,
    /virou <PREFIXO>-P-NNN em <AAAA-MM-DD>/,
    /arquivada em <AAAA-MM-DD> por <motivo>/,
  ]);
});

test("proposta separa refutação, rigor e classe de afirmação", () => {
  const relativePath = "pesquisa/propostas/TEMPLATE-proposta.md";
  assertContains(relativePath, [
    /^# <PREFIXO>-P-NNN\./m,
    /Classe de refutação: D1 \| D2 \| D3/,
    /Classe de afirmação: PREDICAO \| ESTIMATIVA \| DEMONSTRACAO/,
    /Nível de rigor atual: R1 \| R2 \| R3 \| R4/,
    /## Definições das métricas/,
    /alvo zero exige tolerância absoluta explícita/i,
    /"proposta": "<PREFIXO>-P-NNN"/,
  ]);

  const text = read(relativePath);
  assert.doesNotMatch(text, /^# P-XXX\./m);
  assert.doesNotMatch(text, /^Classe: R1 \| R2 \| R3$/m);
});

test("fila preserva tentativas por linhagem", () => {
  assertContains("pesquisa/propostas/fila.md", [
    /## Ledger de tentativas por linhagem/,
    /Novo ID de proposta não reinicia o saldo da mesma linhagem/,
    /D1\/D2\/D3 é classe de refutação, não rigor R0–R4/,
  ]);
});

test("scratch retém checkpoints até fechamento do diretor", () => {
  const relativePath = "pesquisa/lab/scratch/README.md";
  assertContains(relativePath, [
    /## Política de retenção/,
    /não apagar.*checkpoints/is,
    /Antes de classificar timeout\/falha/,
    /depois de o diretor registrar o desfecho/,
    /<lab>\/codigo\//,
  ]);

  assert.doesNotMatch(read(relativePath), /pode ser limpa a qualquer momento/i);
});

test("nenhum template reintroduz orçamento semanal ou proporção revogada", () => {
  for (const relativePath of requiredFiles) {
    const text = read(relativePath);
    assert.doesNotMatch(text, /Orçamento da semana:\s*0\/10/i, relativePath);
    assert.doesNotMatch(text, /1 por 2 confirmações/i, relativePath);
  }
});

test("templates respeitam os tetos operacionais", () => {
  const stateLines = read("pesquisa/estado.md").split(/\r?\n/).length;
  const briefingLines = read("pesquisa/lab/briefings/TEMPLATE-briefing.md").split(/\r?\n/).length;
  assert.ok(stateLines <= 150, `estado.md excedeu 150 linhas: ${stateLines}`);
  assert.ok(briefingLines <= 250, `briefing excedeu 250 linhas: ${briefingLines}`);
});
