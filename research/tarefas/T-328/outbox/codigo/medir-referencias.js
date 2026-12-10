#!/usr/bin/env node
// research-meta
// id: research.t328.medir-referencias
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-09
// atualizado_em: 2026-12-09
"use strict";

// T-328: mede quem cita as raizes antigas `fontes-legadas/` e `fontes-tNNN/` e se cada citacao
// RESOLVE numa arvore. Uso:
//   node medir-referencias.js medir <raiz-da-arvore> <saida.json>
//   node medir-referencias.js comparar <antes.json> <depois.json> [lista-de-arquivos-editados.txt]
// "Resolve" tem duas leituras, ambas gravadas por citacao:
//   literal: o caminho, como esta escrito, existe a partir da raiz da arvore;
//   compat : literal OU (se a citacao e do padrao antigo) `fontes/<caminho>` existe — a regra de T-328 (a).
// Citacao ANCORADA e a que comeca depois de espaco, aspas, crase, parentese, colchete, barra
// vertical, `=`, `:` ou inicio de linha; ANINHADA e a que vem depois de `/` ou `\` (ex.: caminho de
// bundle `.../arquivos/fontes-legadas/x`), contada a parte porque nao depende da raiz do projeto.

const fs = require("node:fs");
const path = require("node:path");

const PULA_DIRETORIOS = new Set([".git", "node_modules", ".lake", ".rag", "primesieve_src", ".playwright-mcp"]);
const EXT_BINARIA = new Set([".png", ".jpg", ".jpeg", ".gif", ".pdf", ".exe", ".dll", ".so", ".o", ".obj", ".zip", ".gz", ".7z", ".bin", ".pyc", ".cubin", ".ptx", ".fatbin", ".ico", ".woff", ".woff2", ".xlsx", ".npy", ".npz", ".db", ".sqlite", ".olean", ".ilean"]);
const TETO_BYTES = 8 * 1024 * 1024;
const DEC = new TextDecoder("utf-8", { fatal: true });
const PADRAO = /(^|[^A-Za-z0-9_.\-\/\\])((?:fontes\/)?)(fontes-legadas|fontes-t\d+)((?:\/[^\s"'`<>()\[\]|,;*?{}\\]*)?)/g;
const PADRAO_ANINHADO = /([\/\\])((?:fontes\/)?)(fontes-legadas|fontes-t\d+)(\/[^\s"'`<>()\[\]|,;*?{}\\]*)?/g;

function listar(raiz) {
  const out = [];
  const pilha = [raiz];
  while (pilha.length) {
    const dir = pilha.pop();
    let entradas;
    try { entradas = fs.readdirSync(dir, { withFileTypes: true }); } catch { continue; }
    for (const e of entradas) {
      const alvo = path.join(dir, e.name);
      if (e.isDirectory()) { if (!PULA_DIRETORIOS.has(e.name)) pilha.push(alvo); }
      else if (e.isFile()) out.push(alvo);
    }
  }
  return out.sort();
}

const posix = (p) => p.split(path.sep).join("/");
const existe = (raiz, rel) => { try { fs.statSync(path.join(raiz, ...rel.split("/"))); return true; } catch { return false; } };

function superficie(rel, linhaTexto, antes) {
  if (rel === "research/migracao/propriedade.md") return "ledger-propriedade";
  if (/^research\/tarefas\/[^/]+\/(bundle|eventos)\//.test(rel)) return "historico-tarefa-bundle-ou-evento";
  if (/^research\/tarefas\//.test(rel)) return "tarefa-outras";
  if (/^research\/linhagens\//.test(rel)) return "linhagem";
  if (/^research\/oportunidades\//.test(rel)) return "oportunidade";
  if (/^research\/revisoes\//.test(rel)) return "parecer-revisao";
  if (/\.log\.md$/.test(rel)) return "historico-log";
  if (/^research\/(ferramentas|testes)\//.test(rel) || /^(lib|test|bin)\//.test(rel) || /^[^/]+\.js$/.test(rel)) return "codigo";
  if (/^fontes(\/|-)/.test(rel)) return "dentro-de-fontes";
  if (/^research\//.test(rel)) return "research-outros";
  return "fora-de-research";
}

function medir(raiz, saida) {
  const arquivos = listar(raiz);
  const resumo = { raiz: path.resolve(raiz), arquivos_varridos: 0, arquivos_ignorados_binario_ext: 0, arquivos_ignorados_nao_utf8: 0, arquivos_ignorados_grandes: 0 };
  const citacoes = [];
  for (const abs of arquivos) {
    const rel = posix(path.relative(raiz, abs));
    if (EXT_BINARIA.has(path.extname(rel).toLowerCase())) { resumo.arquivos_ignorados_binario_ext += 1; continue; }
    let buf;
    try { buf = fs.readFileSync(abs); } catch { resumo.arquivos_ignorados_nao_utf8 += 1; continue; }
    if (buf.length > TETO_BYTES) { resumo.arquivos_ignorados_grandes += 1; continue; }
    let texto;
    try { texto = DEC.decode(buf); } catch { resumo.arquivos_ignorados_nao_utf8 += 1; continue; }
    resumo.arquivos_varridos += 1;
    if (!/fontes-(legadas|t\d)/.test(texto)) continue;
    const linhas = texto.split("\n");
    for (let i = 0; i < linhas.length; i += 1) {
      const linha = linhas[i];
      if (!/fontes-(legadas|t\d)/.test(linha)) continue;
      // ancoradas
      for (const m of linha.matchAll(PADRAO)) {
        const prefixoNovo = m[2] === "fontes/";
        const raizNome = m[3];
        let cauda = m[4] || "";
        cauda = cauda.replace(/[.,:;!?]+$/, "").replace(/\)+$/, "");
        const caminho = `${raizNome}${cauda}`;
        const literal = prefixoNovo ? `fontes/${caminho}` : caminho;
        const novo = `fontes/${caminho}`;
        const wikilink = new RegExp(`\\[\\[[^\\]]*${literal.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&")}`).test(linha);
        const ancora = existe(raiz, literal.replace(/\/$/, ""));
        const compat = ancora || (!prefixoNovo && existe(raiz, novo.replace(/\/$/, "")));
        citacoes.push({ arquivo: rel, linha: i + 1, forma: prefixoNovo ? "novo" : "antigo", citado: literal, tipo: cauda === "" || cauda === "/" ? "raiz" : "caminho", wikilink, superficie: superficie(rel), existe_literal: ancora, resolve_compat: compat, ancorada: true });
      }
      // aninhadas (precedidas por / ou \)
      for (const m of linha.matchAll(PADRAO_ANINHADO)) {
        const ini = m.index;
        const antesTxt = linha.slice(0, ini + 1);
        // pega o caminho completo para tras ate espaco/aspas para testar a existencia literal a partir da raiz
        const cabeca = antesTxt.match(/[^\s"'`<>()\[\]|,;*?{}]*$/)[0].replace(/\\/g, "/");
        const inteiro = `${cabeca}${m[2]}${m[3]}${m[4] || ""}`.replace(/[.,:;!?]+$/, "").replace(/\\/g, "/");
        // so conta se nao for ja ancorada (a ancorada casou com inicio sem barra antes)
        if (/^(?:fontes\/)?fontes-(legadas|t\d+)(\/|$)/.test(inteiro)) continue;
        citacoes.push({ arquivo: rel, linha: i + 1, forma: "aninhada", citado: inteiro, tipo: "caminho", wikilink: false, superficie: superficie(rel), existe_literal: existe(raiz, inteiro.replace(/\/$/, "")), resolve_compat: existe(raiz, inteiro.replace(/\/$/, "")), ancorada: false });
      }
    }
  }
  const por = (campo, filtro = () => true) => {
    const o = {};
    for (const c of citacoes.filter(filtro)) o[c[campo]] = (o[c[campo]] || 0) + 1;
    return o;
  };
  const ancoradas = citacoes.filter((c) => c.ancorada);
  const rotulo = (c) => `${c.arquivo}:${c.linha}:${c.citado}`;
  const stats = {
    ...resumo,
    citacoes_total: citacoes.length,
    citacoes_ancoradas: ancoradas.length,
    citacoes_aninhadas: citacoes.length - ancoradas.length,
    arquivos_com_citacao: new Set(citacoes.map((c) => c.arquivo)).size,
    citacoes_ancoradas_forma_antiga: ancoradas.filter((c) => c.forma === "antigo").length,
    citacoes_ancoradas_forma_nova: ancoradas.filter((c) => c.forma === "novo").length,
    ancoradas_existe_literal: ancoradas.filter((c) => c.existe_literal).length,
    ancoradas_resolve_compat: ancoradas.filter((c) => c.resolve_compat).length,
    ancoradas_nao_resolve_compat: ancoradas.filter((c) => !c.resolve_compat).length,
    ancoradas_wikilink: ancoradas.filter((c) => c.wikilink).length,
    ancoradas_wikilink_resolve_compat: ancoradas.filter((c) => c.wikilink && c.resolve_compat).length,
    por_superficie_ancoradas: por("superficie", (c) => c.ancorada),
    por_superficie_ancoradas_nao_resolve_literal: por("superficie", (c) => c.ancorada && !c.existe_literal),
    por_superficie_ancoradas_nao_resolve_compat: por("superficie", (c) => c.ancorada && !c.resolve_compat),
    aninhadas_existe_literal: citacoes.filter((c) => !c.ancorada && c.existe_literal).length,
  };
  const dados = { stats, citacoes };
  fs.writeFileSync(saida, JSON.stringify(dados));
  fs.writeFileSync(`${saida}.stats.json`, JSON.stringify(stats, null, 2) + "\n");
  console.log(JSON.stringify(stats, null, 2));
  return dados;
}

// Comparacao por (arquivo canonico, citado): o arquivo que MOVEU (`fontes-legadas/x` -> `fontes/fontes-legadas/x`) tem o mesmo nome
// canonico nas duas arvores, e linha nao entra na chave porque o patch deliberadamente edita arquivos. `editados` e a lista (um
// caminho por linha) dos arquivos que o patch altera: citacoes desses arquivos sao contadas a parte, nao como violacao.
function comparar(a, b, editadosArq) {
  const A = JSON.parse(fs.readFileSync(a, "utf8")), B = JSON.parse(fs.readFileSync(b, "utf8"));
  const editados = new Set(editadosArq ? fs.readFileSync(editadosArq, "utf8").split(/\r?\n/).filter(Boolean) : []);
  const canon = (p) => p.replace(/^fontes\/(?=fontes-(?:legadas|t\d+)\/)/, "");
  const chave = (c) => `${canon(c.arquivo)}\t${c.citado}`;
  const mb = new Map();
  for (const c of B.citacoes) { if (!c.ancorada) continue; const k = chave(c); const v = mb.get(k) || { n: 0, resolve: 0 }; v.n += 1; if (c.resolve_compat) v.resolve += 1; mb.set(k, v); }
  const antesPorChave = new Map();
  for (const c of A.citacoes) { if (!c.ancorada || !c.existe_literal) continue; const k = chave(c); antesPorChave.set(k, (antesPorChave.get(k) || 0) + 1); }
  const violacoes = [], emEditados = { citacoes: 0, arquivos: new Set() };
  let comparadas = 0, resolvemDepois = 0;
  for (const [k, n] of antesPorChave) {
    const arquivo = k.split("\t")[0];
    if (editados.has(arquivo)) { emEditados.citacoes += n; emEditados.arquivos.add(arquivo); continue; }
    comparadas += n;
    const d = mb.get(k);
    if (!d) { violacoes.push({ chave: k, motivo: "citacao nao encontrada no depois" }); continue; }
    if (d.resolve < Math.min(n, d.n)) { violacoes.push({ chave: k, motivo: "resolvia antes, nao resolve depois" }); continue; }
    resolvemDepois += Math.min(n, d.n);
    if (d.n < n) violacoes.push({ chave: k, motivo: `menos citacoes no depois (${d.n} < ${n})` });
  }
  const naoResolviamAntes = A.citacoes.filter((c) => c.ancorada && !c.existe_literal);
  const r = {
    antes_ancoradas: A.stats.citacoes_ancoradas, depois_ancoradas: B.stats.citacoes_ancoradas,
    ancoradas_que_resolviam_antes_literal: A.citacoes.filter((c) => c.ancorada && c.existe_literal).length,
    chaves_distintas_que_resolviam_antes: antesPorChave.size,
    comparadas_citacoes_em_arquivos_nao_editados: comparadas,
    dessas_resolvem_depois_por_compat: resolvemDepois,
    citacoes_em_arquivos_editados_pelo_patch: emEditados.citacoes, arquivos_editados_com_citacao: emEditados.arquivos.size,
    violacoes: violacoes.length,
    nao_resolviam_antes: naoResolviamAntes.length, nao_resolviam_antes_e_continuam_depois: naoResolviamAntes.filter((c) => { const d = mb.get(chave(c)); return !d || d.resolve < 1; }).length,
    depois_ancoradas_literal: B.stats.ancoradas_existe_literal, depois_ancoradas_so_por_compat: B.stats.ancoradas_resolve_compat - B.stats.ancoradas_existe_literal,
  };
  console.log(JSON.stringify(r, null, 2));
  if (violacoes.length) { console.log("PRIMEIRAS VIOLACOES:"); violacoes.slice(0, 30).forEach((v) => console.log(`${v.chave.replace("\t", " | ")} (${v.motivo})`)); }
  return { r, violacoes };
}

function main(argv) {
  const [cmd, a, b, c] = argv;
  if (cmd === "medir" && a && b) { medir(a, b); return 0; }
  if (cmd === "comparar" && a && b) { const { violacoes } = comparar(a, b, c); return violacoes.length ? 1 : 0; }
  console.error("uso: medir-referencias.js medir <raiz> <saida.json> | comparar <antes.json> <depois.json> [editados.txt]");
  return 2;
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));
module.exports = { medir, comparar, main };
