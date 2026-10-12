// research-meta
// id: T-236.fontes-externas.extrato236
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientifico-T236-s1), etapa 0
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
// finalidade: gera os tres extratos congelados de T-236 (blocos verbatim do pdftotext e varredura de presenca com controle positivo)
// uso: node research/tarefas/T-236/fontes-externas/extrato236.js <dir com subpastas hagedorn, hs, cw-pub> <dirSaida>
// /research-meta
// Copia mecanica de blocos de linhas do pdftotext -layout (numero de linha a esquerda; sem reflow).
// Varredura por RegExp do Node, por linha, sem flag i, no texto INTEGRAL, com controle positivo.
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

function main() {
  const [dirT, dirS] = process.argv.slice(2);
  const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
  const HOJE = "2026-10-11";
  const LIC = "licenca da editora/arquivo nao lida como concessao de redistribuicao; so blocos curtos citados";
  const fontes = [
    {
      id: "HAG-2009-mcom-78-266-extrato", sub: "hagedorn", pdf: "wb.pdf", txt: "wb.txt",
      url: "https://web.archive.org/web/20260612023851id_/https://hagedorn.pages.tcnj.edu/files/2022/08/Jacobsthal.pdf",
      ref: "Thomas R. Hagedorn, Computation of Jacobsthal's function h(n) for n < 50, Math. Comp. 78 (2009), no. 266, 1073-1087, doi 10.1090/S0025-5718-08-02166-2, publicado em 2008-11-20. Copia do PDF da pagina do autor (hagedorn.pages.tcnj.edu) via snapshot do Internet Archive de 2026-06-12; cabecalho do PDF e o da Math. Comp. (volume 78, numero 266). O original no ams.org e na pagina do autor devolve HTTP 403 (desafio Cloudflare) a curl",
      blocos: [[1, 12, "cabecalho da revista, titulo e resumo"], [66, 90, "Tabela 1: h(n) para n <= 49 e texto que a segue (25 <= k <= 49 calculados neste artigo)"], [795, 803, "dados de Tabela 3/4: linha h(n+1) para n = 19..33"], [985, 1000, "inicio das referencias"]],
      controle: ["742 (h(49))", /(^|[^0-9.])742([^0-9]|$)/],
      extra: [["linha de Tabela 1 com 25 seguido de 258", /(^|\s)25\s+258(\s|$)/]],
    },
    {
      id: "HSA-2012-mcom-81-280-extrato", sub: "hs", pdf: "hspub.pdf", txt: "hspub.txt",
      url: "https://web.archive.org/web/20250907155506id_/https://www.ams.org/journals/mcom/2012-81-280/S0025-5718-2012-02581-6/S0025-5718-2012-02581-6.pdf",
      ref: "L. Hajdu e N. Saradha, Disproof of a conjecture of Jacobsthal, Math. Comp. 81 (2012), no. 280, 2461-2471, doi 10.1090/S0025-5718-2012-02581-6, publicado em 2012-03-26. VERSAO PUBLICADA (cabecalho Math. Comp. 81), lida via snapshot do Internet Archive (2025-09-07) do PDF do ams.org; o ams.org direto devolve HTTP 403",
      blocos: [[1, 14, "cabecalho da revista, titulo e resumo"], [94, 126, "introducao: Hagedorn [2], Teorema 1.2 (H(r) = h(r) para r <= 23; H(24) = 236 > h(24) = 234)"], [670, 676, "referencia [2] Hagedorn"]],
      controle: ["234 (h(24))", /(^|[^0-9.])234([^0-9]|$)/],
      extra: [],
    },
    {
      id: "COW-2015-mcom-84-293-extrato", sub: "cw-pub", pdf: "cwpub.pdf", txt: "cwpub.txt",
      url: "https://web.archive.org/web/20250915073233id_/https://www.ams.org/journals/mcom/2015-84-293/S0025-5718-2014-02896-2/S0025-5718-2014-02896-2.pdf",
      ref: "Fintan Costello e Paul Watts, An upper bound on Jacobsthal's function, Math. Comp. 84 (2015), no. 293, 1389-1399, doi 10.1090/S0025-5718-2014-02896-2, publicado em 2014-11-06. VERSAO PUBLICADA (cabecalho Math. Comp. 84), lida via snapshot do Internet Archive (2025-09-15) do PDF do ams.org; o ams.org direto devolve HTTP 403",
      blocos: [[1, 14, "cabecalho da revista, titulo e resumo"], [40, 55, "uso dos valores de Hagedorn (h(49) = 742)"], [550, 557, "valores explicitos de h(k), k <= 49, vindos de Hagedorn [2]"], [674, 680, "referencia [2] Hagedorn"]],
      controle: ["742 (h(49))", /(^|[^0-9.])742([^0-9]|$)/],
      extra: [],
    },
  ];
  const consultas = [
    ["258 como numero isolado", /(^|[^0-9.])258([^0-9]|$)/],
    ["257 como numero isolado", /(^|[^0-9.])257([^0-9]|$)/],
    ["h(25) / H(25) / j(P25) / j(p25#)", /[hHj]\s*\(\s*(25|P\s*25|P25|p25#|p_?25)\s*\)/],
  ];
  for (const f of fontes) {
    const pdf = fs.readFileSync(path.join(dirT, f.sub, f.pdf));
    const raw = fs.readFileSync(path.join(dirT, f.sub, f.txt));
    const txt = raw.toString("utf8");
    const linhas = txt.split("\n");
    const nl = txt.endsWith("\n") ? linhas.length - 1 : linhas.length;
    const larg = String(nl).length;
    const varr = [];
    for (const [nome, re] of [...consultas, ...f.extra, f.controle]) {
      const hits = [];
      linhas.forEach((l, i) => { if (re.test(l)) hits.push(i + 1); });
      varr.push("| `" + re.source.replace(/\|/g, "\\|") + "` | " + nome + " | " + hits.length + " | " + (hits.join(", ") || "-") + " |");
    }
    let blocos = "";
    for (const [a, b, rot] of f.blocos) {
      blocos += "\n### Linhas " + a + "-" + b + " — " + rot + "\n\n```\n";
      for (let i = a; i <= Math.min(b, nl); i++) blocos += String(i).padStart(larg) + "| " + linhas[i - 1].replace(/\r$/, "").replace(/\f/g, "<FF>") + "\n";
      blocos += "```\n";
    }
    const md = [
      "---",
      "id: " + f.id,
      "tipo_documento: evidencia.fonte_primaria",
      "estado_documental: final",
      "autoria: Guilherme Farias Lima",
      "criado_em: " + HOJE,
      "atualizado_em: " + HOJE,
      "gerado_por: agente-cientifico",
      "ator: cientifico-T236-s1",
      "tarefa_id: T-236",
      "fonte_url: " + f.url,
      "fonte_referencia: \"" + f.ref.replace(/"/g, "'") + "\"",
      "obtido_em: " + HOJE,
      "fonte_sha256_pdf: " + sha(pdf),
      "fonte_bytes_pdf: " + pdf.length,
      "extracao: pdftotext -layout -enc UTF-8 (pdftotext 4.00, /mingw64/bin/pdftotext)",
      "extracao_sha256_texto_integral: " + sha(raw),
      "extracao_bytes_texto_integral: " + raw.length,
      "extracao_linhas_texto_integral: " + nl,
      "tipo_enunciado: afirmacao_precedencia",
      "modo_sustentacao:",
      "  - referencia_primaria",
      "---",
      "# " + f.id + " — extrato congelado",
      "",
      "**Este documento e FONTE, nao conclusao.** Gerado na etapa 0 de `T-236` pelo script",
      "`research/tarefas/T-236/fontes-externas/extrato236.js` (copia mecanica de blocos de linhas do",
      "texto extraido, numero da linha a esquerda; sem reflow; `<FF>` marca quebra de pagina).",
      "",
      "## 1. Procedencia",
      "",
      "| campo | valor |",
      "|---|---|",
      "| referencia | " + f.ref + " |",
      "| URL baixada | `" + f.url + "` |",
      "| download | 2026-10-11 (UTC 2026-10-12), `curl -sS -L -A \"Mozilla/5.0\"`, HTTP 200, application/pdf |",
      "| sha256 do PDF | `" + sha(pdf) + "` (" + pdf.length + " bytes) |",
      "| extracao | `pdftotext -layout -enc UTF-8 <pdf> <txt>` (pdftotext 4.00) |",
      "| sha256 do texto integral | `" + sha(raw) + "` (" + raw.length + " bytes, " + nl + " linhas) |",
      "| licenca | " + LIC + " |",
      "",
      "## 2. Por que so blocos",
      "",
      "PDF e texto integral ficam FORA do repositorio (scratchpad da sessao), com os sha256 acima: baixar a URL,",
      "conferir o digest do PDF, extrair com o mesmo comando, conferir o digest do texto e reencontrar os",
      "blocos pelos numeros de linha.",
      "",
      "## 3. Profundidade de leitura",
      "",
      "[LIDO — texto completo, " + nl + " linhas do pdftotext, na montagem]; no bundle entram so os blocos da secao 4 e a",
      "varredura da secao 5. Afirmacao de AUSENCIA so pode apoiar-se na secao 5 (motor, denominador e controle positivo).",
      "",
      "## 4. Blocos, verbatim",
      blocos,
      "## 5. Varredura de presenca no texto integral (montagem)",
      "",
      "Motor: `RegExp` do Node " + process.version + ", teste por linha, sem flag `i`. Denominador: as",
      nl + " linhas do texto integral (sha256 acima; 1 arquivo, decodificado como UTF-8). A ultima linha da",
      "tabela e o controle positivo: termo que sabidamente esta neste texto.",
      "",
      "| regex | consulta | linhas com hit | numeros das linhas |",
      "|---|---|--:|---|",
      varr.join("\n"),
      "",
    ].join("\n");
    fs.writeFileSync(path.join(dirS, f.id + ".md"), md);
    const log = [
      "---",
      "id: research.historico.tarefas-t-236-fontes-externas-" + f.id.toLowerCase(),
      "tipo_documento: operacao.historico_arquivo",
      "estado_documental: ativo",
      "autoria: Guilherme Farias Lima",
      "alvo: research/tarefas/T-236/fontes-externas/" + f.id + ".md",
      "criado_em: " + HOJE,
      "atualizado_em: " + HOJE,
      "---",
      "",
      "# Histórico — " + f.id + ".md",
      "",
      "Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.",
      "",
      "## Entradas",
      "",
      "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |",
      "|--:|------|-------|--------|--------------|--------|---------------|",
      "| 1 | " + HOJE + " | agente-cientifico | T-236 (etapa 0, cientifico-T236-s1) | criacao | OP-887 exige o corpo da fonte para registrar se publica h(25) e a precedencia frente a Ziller 2019; a etapa 1 nao tem rede, e a fonte fica na pasta da tarefa (precedente T-226), nunca na raiz | " + sha(Buffer.from(md)).slice(0, 12) + " |",
      "",
    ].join("\n");
    fs.writeFileSync(path.join(dirS, f.id + ".log.md"), log);
    console.log(f.id, sha(Buffer.from(md)).slice(0, 12), nl);
  }
}
if (require.main === module) main();
module.exports = { main };
