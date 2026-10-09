// research-meta
// id: T-226.fontes-externas.extrato226
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientifico-T226-s1), etapa 0
// criado_em: 2026-10-09
// atualizado_em: 2026-10-09
// finalidade: gera os quatro extratos congelados de T-226 (blocos de linhas verbatim do pdftotext e varredura de presenca com controle positivo)
// uso: node research/tarefas/T-226/fontes-externas/extrato226.js <dir com PDFs e .txt> research/tarefas/T-226/fontes-externas
// /research-meta
// Gera os extratos congelados de T-226 (etapa 0). Uso: node extrato226.js <dirTextos> <dirSaida>
// Copia mecanica de blocos de linhas do texto do pdftotext, com numero de linha; sem reflow.
// Tambem roda varreduras de presenca (regex por linha) com controle positivo no texto integral.
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const [dirT, dirS] = process.argv.slice(2);
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const HOJE = "2026-10-09";

const fontes = [
  {
    id: "ZIL-1903-11973v2-extrato", txt: "ziller.txt", pdf: "ziller-1903.11973v2.pdf",
    url: "https://arxiv.org/pdf/1903.11973v2", ref: "Mario Ziller, New computational results on a conjecture of Jacobsthal, arXiv:1903.11973v2 [math.NT], 29 Mar 2019 (preprint; e a ref. [29] de openai/math 021a)",
    licenca: "arXiv nonexclusive-distrib/1.0 (http://arxiv.org/licenses/nonexclusive-distrib/1.0/)",
    blocos: [[1, 16, "titulo e resumo"], [36, 80, "definicoes 1.1 (j), 1.2 (h(k) = j(pk#)), 1.3 (H(k))"], [492, 592, "secao 3: resultados e Tabela 2 (k, pk, qk, h(k), H(k), Omega(k), ncov) para 20 <= k <= 43"], [676, 709, "referencias [2], [3], [12]"]],
  },
  {
    id: "ZIM-1611-03310v2-extrato", txt: "ziller-morack-1611.03310.txt", pdf: "ziller-morack-1611.03310.pdf",
    url: "https://arxiv.org/pdf/1611.03310", ref: "Mario Ziller e John F. Morack, Algorithmic concepts for the computation of Jacobsthal's function, arXiv:1611.03310v2 [math.NT], 31 May 2017 (citado como [12] por Ziller 1903.11973; NAO e uma das tres fontes nomeadas pela tarefa)",
    licenca: "arXiv nonexclusive-distrib/1.0 (http://arxiv.org/licenses/nonexclusive-distrib/1.0/)",
    blocos: [[1, 15, "titulo e resumo"], [16, 50, "notacao e definicao de j(n), j*(n) = j(n) - 1"], [76, 84, "definicao h(n) = j(pn#)"], [140, 156, "h(n) = 2 omega(n) + 2"], [1264, 1330, "Tabela 1: n, pn, h(n), omega(n), nseq para n <= 54"]],
  },
  {
    id: "HSA-2012-jacobsrev-preprint-extrato", txt: "hajdu-saradha-preprint-jacobsrev.txt", pdf: "hajdu-saradha-preprint-jacobsrev.pdf",
    url: "https://dea.lib.unideb.hu/server/api/core/bitstreams/47cc1a12-eea7-4f8e-b6cc-e40a9d7b105e/content",
    ref: "L. Hajdu e N. Saradha, Disproof of a conjecture of Jacobsthal — PRE-PRINT (arquivo file_up_jacobsrev.pdf, repositorio DEA da Universidade de Debrecen, item d036e69e-3e35-4543-89be-7e1a592eae86, marcado open access pre-print). A versao publicada (Math. Comp. 81 (2012), no. 280, 2461-2471, doi 10.1090/S0025-5718-2012-02581-6; ref. [11] de 021a) NAO foi lida: ams.org devolveu HTTP 403 na montagem",
    licenca: "pre-print em repositorio institucional; nenhuma licenca de redistribuicao declarada lida — so blocos citados",
    blocos: [[1, 12, "titulo e resumo"], [13, 95, "introducao: definicoes de j, h(r), H(r); cotas; Hagedorn [2]; Teorema 1.2"], [96, 135, "Tabela 1: H(r) e Sr para 1 <= r <= 24"], [732, 775, "referencias"]],
  },
  {
    id: "COW-1208-5342v2-extrato", txt: "costello-watts-1208.5342v2.txt", pdf: "costello-watts-1208.5342v2.pdf",
    url: "https://arxiv.org/pdf/1208.5342v2", ref: "Fintan Costello e Paul Watts, A computational upper bound on Jacobsthal's function, arXiv:1208.5342v2 [math.NT], 14 Sep 2012 (PRE-PRINT). 021a cita como [2] 'An upper bound on Jacobsthal's function', Math. Comp. 84(293):1389-1399, 2015, doi 10.1090/S0025-5718-2014-02896-2; a versao publicada NAO foi lida (ams.org HTTP 403) e a identidade preprint = artigo publicado NAO foi conferida (titulos diferem)",
    licenca: "arXiv nonexclusive-distrib/1.0 (http://arxiv.org/licenses/nonexclusive-distrib/1.0/)",
    blocos: [[1, 60, "titulo, resumo e introducao (Hagedorn, Iwaniec, h(49) = 742)"], [510, 525, "uso dos valores de Hagedorn para k <= 49"], [550, 566, "comparacao b(k) x h(k), k <= 49"], [640, 672, "referencias"]],
  },
];

// varreduras de presenca no texto INTEGRAL (motor: RegExp do Node, por linha, sem flag i)
const consultas = [
  ["258 como numero isolado", /(^|[^0-9.])258([^0-9]|$)/],
  ["257 como numero isolado", /(^|[^0-9.])257([^0-9]|$)/],
  ["linha de tabela iniciada por 25 seguido de 97", /^\s*25\s+97(\s|$)/],
  ["h(25) / H(25) / j(P25) / j(p25#)", /[hHj]\s*\(\s*(25|P\s*25|P25|p25#|p_?25)\s*\)/],
];
const controles = {
  "ziller.txt": ["234 (h(24) da Tabela 2)", /(^|[^0-9.])234([^0-9]|$)/],
  "ziller-morack-1611.03310.txt": ["234 (h(24) da Tabela 1)", /(^|[^0-9.])234([^0-9]|$)/],
  "hajdu-saradha-preprint-jacobsrev.txt": ["234 (h(24) do Teorema 1.2)", /(^|[^0-9.])234([^0-9]|$)/],
  "costello-watts-1208.5342v2.txt": ["742 (h(49) citado de Hagedorn)", /(^|[^0-9.])742([^0-9]|$)/],
};

for (const f of fontes) {
  const pdf = fs.readFileSync(path.join(dirT, f.pdf));
  const raw = fs.readFileSync(path.join(dirT, f.txt));
  const txt = raw.toString("utf8");
  const linhas = txt.split("\n");
  const nl = txt.endsWith("\n") ? linhas.length - 1 : linhas.length;
  const larg = String(nl).length;
  const varr = [];
  for (const [nome, re] of [...consultas, controles[f.txt]]) {
    const hits = [];
    linhas.forEach((l, i) => { if (re.test(l)) hits.push(i + 1); });
    varr.push(`| \`${re.source.replace(/\|/g, "\\|")}\` | ${nome} | ${hits.length} | ${hits.join(", ") || "-"} |`);
  }
  let blocos = "";
  for (const [a, b, rot] of f.blocos) {
    blocos += `\n### Linhas ${a}-${b} — ${rot}\n\n\`\`\`\n`;
    for (let i = a; i <= Math.min(b, nl); i++) blocos += `${String(i).padStart(larg)}| ${linhas[i - 1].replace(/\r$/, "").replace(/\f/g, "<FF>")}\n`;
    blocos += "```\n";
  }
  const md = `---
id: ${f.id}
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: ${HOJE}
atualizado_em: ${HOJE}
gerado_por: agente-cientifico
ator: cientifico-T226-s1
tarefa_id: T-226
fonte_url: ${f.url}
fonte_referencia: "${f.ref.replace(/"/g, "'")}"
obtido_em: ${HOJE}
fonte_sha256_pdf: ${sha(pdf)}
fonte_bytes_pdf: ${pdf.length}
extracao: pdftotext -layout -enc UTF-8 (pdftotext 4.00, /mingw64/bin/pdftotext)
extracao_sha256_texto_integral: ${sha(raw)}
extracao_bytes_texto_integral: ${raw.length}
extracao_linhas_texto_integral: ${nl}
tipo_enunciado: afirmacao_precedencia
modo_sustentacao:
  - referencia_primaria
---
# ${f.id} — extrato congelado

**Este documento e FONTE, nao conclusao.** Foi gerado na etapa 0 de \`T-226\` pelo script
\`research/tarefas/T-226/fontes-externas/extrato226.js\` (copia mecanica de blocos de linhas do
texto extraido, com o numero da linha a esquerda; sem reflow nem correcao; \`<FF>\` marca
quebra de pagina). Nao decide nada sobre K_crit(97): isso e da etapa 1.

## 1. Procedencia

| campo | valor |
|---|---|
| referencia | ${f.ref} |
| URL baixada | \`${f.url}\` |
| download | ${HOJE}, \`curl -sSL -A "Mozilla/5.0"\`, HTTP 200 |
| sha256 do PDF | \`${sha(pdf)}\` (${pdf.length} bytes) |
| extracao | \`pdftotext -layout -enc UTF-8 <pdf> <txt>\` (pdftotext 4.00) |
| sha256 do texto integral | \`${sha(raw)}\` (${raw.length} bytes, ${nl} linhas) |
| licenca | ${f.licenca} |

## 2. Por que so blocos

A licenca nao concede redistribuicao a terceiros; o texto integral e o PDF ficam FORA do
repositorio (declarados em \`Exclusoes\` do manifesto de montagem de \`T-226\`), com o sha256
acima para quem quiser refazer: baixar a URL, conferir o digest do PDF, extrair com o mesmo
comando, conferir o digest do texto e reencontrar os blocos pelos numeros de linha.

## 3. Profundidade de leitura

Na montagem o texto integral (${nl} linhas) foi lido e varrido. No bundle so entram os blocos
da secao 4 e a varredura da secao 5. Afirmacao da etapa 1 sobre o que esta fonte NAO contem
so pode apoiar-se na secao 5 (motor, denominador e controle positivo) — nunca nos blocos.

## 4. Blocos, verbatim
${blocos}
## 5. Varredura de presenca no texto integral (montagem)

Motor: \`RegExp\` do Node ${process.version}, teste por linha, sem flag \`i\`. Denominador: as
${nl} linhas do texto integral (sha256 acima; 1 arquivo, decodificado como UTF-8). A ultima
linha da tabela e o controle positivo: termo que sabidamente esta neste texto.

| regex | consulta | linhas com hit | numeros das linhas |
|---|---|--:|---|
${varr.join("\n")}
`;
  fs.writeFileSync(path.join(dirS, f.id + ".md"), md);
  console.log(f.id, sha(Buffer.from(md)).slice(0, 12), md.length);
}
