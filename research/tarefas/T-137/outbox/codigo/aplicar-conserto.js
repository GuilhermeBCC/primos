#!/usr/bin/env node
// T-137 — aplica o conserto de RC-T-126 achado 1 sobre a copia CONGELADA do dossie de C-074
// e confere, na saida, tudo que o conserto nao pode ter tocado.
//
// Le somente o bundle. Escreve somente outbox/dossie/evidencia.md.
// Uso: node outbox/codigo/aplicar-conserto.js   (a partir de research/tarefas/T-137)

"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const TAREFA = path.resolve(__dirname, "..", "..");
const CONGELADO = path.join(TAREFA, "bundle", "arquivos", "research", "evidencias", "brain", "C-074", "evidencia.md");
const SAIDA = path.join(TAREFA, "outbox", "dossie", "evidencia.md");

const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");

// Cada troca exige ocorrencia UNICA do trecho antigo: se o dossie congelado nao for o que a
// medicao da secao 1 leu, o script para em vez de aplicar por aproximacao.
const TROCAS = [
  {
    nome: "A — Controles, bullet de plan_found (L128-L130)",
    antigo:
      "  linha de `T-095/outbox/resultado.md`. É o que torna este `plan_found` legível;\n",
    novo:
      "  linha de `T-095/outbox/resultado.md`. Isso diz que a rota declarada de `T-095` até este\n" +
      "  claim é uma cadeia bem formada de 3 passos não-conjecturais, e nada além disso: o motor\n" +
      "  compara as strings que o autor da entrada escreveu e não avalia a fórmula;\n",
  },
  {
    nome: "B — Controles, frase de conteudo (L140-L143)",
    antigo:
      "*\"`a` é aritmeticamente necessária\"* de *\"cortei um elo da cadeia declarada\"*. Ele mede que a\n" +
      "cadeia como um todo (corpus + métodos declarados) é necessária ao veredito do harness — o que\n" +
      "já é conteúdo real (um harness que só sabe dizer sim não teria dito não aqui, e disse) — mas\n" +
      "não isola `a`. A necessidade aritmética de `a` está medida em `T-095` §9.1, acima, não aqui.\n",
    novo:
      "*\"`a` é aritmeticamente necessária\"* de *\"cortei um elo da cadeia declarada\"*. Ele mede que a\n" +
      "cadeia como um todo (corpus + métodos declarados) é necessária ao veredito do harness, e isso\n" +
      "é propriedade da entrada que o autor escreveu, não de `c₄(P_p)`: nem o caso nem o controle\n" +
      "são controle de mérito sobre este claim (ver `Limitações`). Tampouco isolam `a`. A\n" +
      "necessidade aritmética de `a` está medida em `T-095` §9.1, acima, não aqui.\n",
  },
  {
    nome: "C — Limitacoes, linha nova",
    antigo:
      "- **executor == montador nesta tarefa** (`T-126`), contra `DESPERTAR.md` §1. Registrado no\n" +
      "  evento de montagem. O parecer de mérito continua sendo de terceiro.\n",
    novo:
      "- **executor == montador nesta tarefa** (`T-126`), contra `DESPERTAR.md` §1. Registrado no\n" +
      "  evento de montagem. O parecer de mérito continua sendo de terceiro.\n" +
      "\n" +
      "**Acrescentada em 2026-09-11 (`T-137`, conserto de `RC-T-126` achado 1):**\n" +
      "\n" +
      "- **o veredito do harness é invariante à verdade do efeito declarado.** O critério de\n" +
      "  sucesso é uma string que o autor da entrada também escreve como efeito do último método, e\n" +
      "  o motor fecha o destino ao reencontrá-la. Medido em `RC-T-126` (achado 1) no motor\n" +
      "  `v001-9d1da09bef44`, o desta corrida: trocando a forma fechada por uma falsa\n" +
      "  (`[p^2 - 999p + 7 + 13a^2]/1000`) no efeito e no critério, a saída foi idêntica à do caso.\n" +
      "  Em 2026-09-04 o motor da época já recusava essa troca pela conferência de números contra a\n" +
      "  citação, e ainda devolvia `plan_found` idêntico para a troca de um dígito (`4a^2` por\n" +
      "  `5a^2`) (`RC-T-126`, histórico, entrada 3). O motor saiu do repositório em 2026-09-10\n" +
      "  (`T-181`). Quem ler `plan_found` neste dossiê lê a boa formação da entrada, não a fórmula.\n",
  },
];

// Medicao da secao 2 do resultado: receita lexical em JavaScript, que casa acento dentro de
// classe de caracteres. O `grep -E` do Git Bash desta maquina NAO casa `[uú]` e perdeu L142.
const RECEITA = /conte[uú]do|plan_found|dizer sim|dizer n[aã]o|harness|motor|controle|sustent|necess[aá]ri/i;
const hitsDe = (s, re) => s.split("\n").map((l, k) => [k + 1, l]).filter(([, l]) => re.test(l));

// Aplica as TROCAS a um texto em LF. Lanca se algum trecho antigo nao ocorrer exatamente uma vez.
function aplicarTrocas(antes, trocas = TROCAS) {
  let depois = antes;
  const relatorio = [];
  for (const t of trocas) {
    const n = depois.split(t.antigo).length - 1;
    if (n !== 1) throw new Error(`${t.nome}: trecho antigo ocorre ${n} vez(es), esperado 1`);
    depois = depois.replace(t.antigo, t.novo);
    relatorio.push(`${t.nome}: aplicada (1 ocorrencia)`);
  }
  return { depois, relatorio };
}

const secao = (s, titulo) => {
  const i = s.indexOf(`\n## ${titulo}\n`);
  if (i < 0) return null;
  const j = s.indexOf("\n## ", i + 1);
  return s.slice(i, j < 0 ? s.length : j);
};

// ---- conferencias do que o conserto NAO pode ter tocado ----
function conferir(antes, depois) {
const relatorio = [];
const falhas = [];
const confere = (rotulo, ok) => { relatorio.push(`${ok ? "OK  " : "FALHA"} ${rotulo}`); if (!ok) falhas.push(rotulo); };

const frontMatter = (s) => s.slice(0, s.indexOf("\n---\n", 4) + 5);
confere("(b) front matter identico byte a byte", frontMatter(antes) === frontMatter(depois));

for (const campo of ["legado_claim_sha256", "legado_evidencia_sha256", "legado_registry_sha256"]) {
  const re = new RegExp(`^${campo}: (\\S+)$`, "m");
  const a = antes.match(re)?.[1], d = depois.match(re)?.[1];
  confere(`(d) ${campo} identico (${a})`, Boolean(a) && a === d);
}

const bloco =(s) => s.slice(s.indexOf("> [!afirmacao] A-BRAIN-C-074"), s.indexOf("^A-BRAIN-C-074\n") + 15);
confere("(c) bloco de afirmacao ^A-BRAIN-C-074 identico", bloco(antes).length > 20 && bloco(antes) === bloco(depois));
for (const t of ["Enunciado-alvo", "Escopo", "Estado legado", "Evidência registrada no legado", "Evidências", "Resultado esperado e obtido", "Proveniência e reprodução"]) {
  confere(`(c) secao '${t}' identica`, secao(antes, t) !== null && secao(antes, t) === secao(depois, t));
}

const titulos = (s) => s.split("\n").filter((l) => l.startsWith("## "));
confere("secoes ## identicas em nome e ordem", JSON.stringify(titulos(antes)) === JSON.stringify(titulos(depois)));

// criterio de morte: o harness continua na secao, com a tabela das duas corridas
const ctrl = secao(depois, "Controles e ground truth");
const linhaCaso = "| caso | com `a`, 3 métodos (inclui o terminal que declara o critério) | **`plan_found`** | `first_verified_solution` | 3 | **não** | 0 |";
const linhaControle = "| controle | sem `a` **e** sem o método terminal | **`no_verified_path`** | `frontier_exhausted` (exaustiva) | — | não | 0 |";
confere("criterio de morte: paragrafo 'Harness de descoberta, rodado em 2026-08-31' presente em Controles", ctrl.includes("**Harness de descoberta, rodado em 2026-08-31 para este dossiê.**"));
confere("criterio de morte: linha 'caso' da tabela presente em Controles", ctrl.includes(linhaCaso));
confere("criterio de morte: linha 'controle' da tabela presente em Controles", ctrl.includes(linhaControle));

// o defeito: a frase de conteudo sumiu da secao Controles
for (const frase of ["conteúdo real", "só sabe dizer sim", "É o que torna este `plan_found` legível"]) {
  confere(`frase de conteudo ausente de Controles: "${frase}"`, !ctrl.includes(frase));
}
confere("Limitacoes contem a linha de invariancia", secao(depois, "Limitações").includes("**o veredito do harness é invariante à verdade do efeito declarado.**"));
return { relatorio, falhas };
}

// diff linha a linha (LCS), para publicar
function diffLinhas(antes, depois) {
const A = antes.split("\n"), B = depois.split("\n");
const m = A.length, n = B.length;
const L = Array.from({ length: m + 1 }, () => new Int32Array(n + 1));
for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
const diff = [];
let i = 0, j = 0;
while (i < m || j < n) {
  if (i < m && j < n && A[i] === B[j]) { i++; j++; continue; }
  if (j < n && (i >= m || L[i][j + 1] >= L[i + 1][j])) { diff.push(`+ ${String(j + 1).padStart(3)}  ${B[j]}`); j++; }
  else { diff.push(`- ${String(i + 1).padStart(3)}  ${A[i]}`); i++; }
}
return diff;
}

function main() {
const bruto = fs.readFileSync(CONGELADO);
const antes = bruto.toString("utf8").replace(/\r\n/g, "\n");
const aplicado = aplicarTrocas(antes);
const depois = aplicado.depois;
const conferido = conferir(antes, depois);
const relatorio = [...aplicado.relatorio, ...conferido.relatorio];
const falhas = conferido.falhas;
const B = depois.split("\n");
const diff = diffLinhas(antes, depois);

fs.mkdirSync(path.dirname(SAIDA), { recursive: true });
fs.writeFileSync(SAIDA, depois, "utf8");

console.log("congelado:", path.relative(TAREFA, CONGELADO));
console.log(`  bytes brutos ${bruto.length}, CR ${bruto.filter((x) => x === 13).length}, LF ${bruto.filter((x) => x === 10).length}`);
console.log(`  sha256 bytes brutos (CRLF do disco): ${sha(bruto)}`);
console.log(`  sha256 LF (convencao do papel, 6):  ${sha(Buffer.from(antes, "utf8"))}`);
console.log("proposto:", path.relative(TAREFA, SAIDA));
console.log(`  bytes ${Buffer.byteLength(depois)}, linhas ${B.length - 1}`);
console.log(`  sha256 LF: ${sha(Buffer.from(depois, "utf8"))}`);
console.log(`  sha256 CRLF (se o checkout converter): ${sha(Buffer.from(depois.replace(/\n/g, "\r\n"), "utf8"))}`);
console.log("");
console.log(`receita lexical: ${JSON.stringify(RECEITA.source)} (flag i)`);
const hitsAntes = hitsDe(antes, RECEITA);
console.log(`  congelado: ${hitsAntes.length} linhas com hit: ${hitsAntes.map(([k]) => k).join(",")}`);
const CONTEUDO = /conte[uú]do/i;
console.log(`  /conte[uú]do/i no congelado: ${hitsDe(antes, CONTEUDO).map(([k, l]) => `L${k}: ${l.trim()}`).join(" | ") || "nenhuma"}`);
console.log(`  /conte[uú]do/i no proposto:  ${hitsDe(depois, CONTEUDO).map(([k, l]) => `L${k}: ${l.trim()}`).join(" | ") || "nenhuma"}`);
console.log("");
for (const r of relatorio) console.log(r);
console.log("");
console.log(`diff (- linha do congelado, + linha do proposto): ${diff.filter((d) => d[0] === "-").length} removidas, ${diff.filter((d) => d[0] === "+").length} acrescentadas`);
for (const d of diff) console.log(d);
if (falhas.length) { console.error(`\n${falhas.length} conferencia(s) falharam`); process.exit(1); }
console.log("\nTODAS AS CONFERENCIAS PASSARAM");
}

module.exports = { TROCAS, RECEITA, aplicarTrocas, conferir, diffLinhas, hitsDe, secao };

if (require.main === module) main();
