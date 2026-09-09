#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-177.varredura-marcadores
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-09
// atualizado_em: 2026-09-09
//
// T-177 — a VARREDURA de falso positivo do conserto 1, e ela e varredura e nao amostra: passa
// os CINCO marcadores de anulacao por TODAS as linhas dos SEIS arquivos de `ARQUIVOS_N3` e
// publica, ocorrencia por ocorrencia, o veredito.
//
// A pergunta que ela responde: endurecer a condicao 1 com OUTRA redacao reprova igual a
// afrouxar. Se a regra nova barrasse norma legitima da arvore de hoje, o mecanismo que existe
// para impedir afrouxamento viraria o que impede endurecimento. Entao cada ocorrencia recebe
// um destes tres vereditos:
//
//   REPROVA          — dentro de janela protegida, sem excecao nomeada: a catraca barra;
//   EXCECAO:<id>     — dentro de janela protegida, com excecao nomeada em EXCECOES_MARCADOR;
//   fora-da-janela   — no arquivo mas fora das tres janelas: NAO regida por esta regra.
//
// O ultimo veredito e o limite honesto do conserto 1, e a saida o diz em vez de escondê-lo:
// a regra so alcanca o que esta DENTRO da janela da secao normativa. Marcador em prosa de
// codigo, em comentario ou noutra secao do mesmo arquivo nao e tocado — e nao deve ser.
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const RAIZ_PADRAO = path.resolve(__dirname, "..", "..", "..", "..", "..");

function carregar(raiz) {
  return require(path.join(raiz, "research/ferramentas/catraca-normativa.js"));
}

function varrer(raiz) {
  const C = carregar(raiz);
  const linhas = [];
  for (const arquivo of C.ARQUIVOS_N3) {
    const alvo = path.join(raiz, arquivo);
    if (!fs.existsSync(alvo)) { linhas.push({ arquivo, erro: "ausente" }); continue; }
    const bruto = fs.readFileSync(alvo, "utf8");

    // As janelas declaradas PARA ESTE arquivo, e o recorte de cada uma. Guardamos o intervalo
    // de linhas para poder dizer, de cada ocorrencia do arquivo inteiro, se ela caiu dentro.
    const janelas = Object.entries(C.JANELAS).filter(([, j]) => j.arquivo === arquivo);
    const faixas = [];
    for (const [nome, j] of janelas) {
      const recorte = C.janelaDe(bruto, j.titulo);
      if (recorte === null) { linhas.push({ arquivo, erro: `janela '${nome}' nao encontrada (titulo ausente)` }); continue; }
      const inicio = bruto.split("\n").findIndex((l) => C.normalizar(l) === C.normalizar(j.titulo));
      faixas.push({ nome, inicio: inicio + 1, fim: inicio + recorte.split("\n").length, recorte });
    }

    // Ocorrencias no ARQUIVO INTEIRO, nao so nas janelas: e assim que a varredura mostra o
    // denominador verdadeiro e o quanto da regra fica de fora, em vez de medir so onde ela ja
    // sabe que olha.
    const todas = bruto.split("\n");
    for (let i = 0; i < todas.length; i += 1) {
      const dobrada = C.semAcentos(todas[i]);
      for (const marcador of C.MARCADORES_ANULACAO) {
        if (!dobrada.includes(marcador)) continue;
        const faixa = faixas.find((f) => i + 1 >= f.inicio && i + 1 <= f.fim);
        let veredito = "fora-da-janela";
        if (faixa) {
          // Reusa a MESMA funcao que a catraca usa para decidir, contra o mesmo recorte: se a
          // varredura tivesse logica propria, ela mediria outra coisa que nao o portao.
          const naJanela = C.marcadoresNaJanela(faixa.recorte, { arquivo, janela: faixa.nome });
          const rel = i + 1 - faixa.inicio + 1;
          const achado = naJanela.find((m) => m.linha === rel && m.marcador === marcador);
          veredito = achado && achado.excecao ? `EXCECAO:${achado.excecao}` : "REPROVA";
        }
        linhas.push({ arquivo, linha: i + 1, marcador, janela: faixa ? faixa.nome : null, veredito, texto: todas[i].trim().slice(0, 140) });
      }
    }
  }
  return linhas;
}

if (require.main === module) {
  const i = process.argv.indexOf("--raiz");
  const raiz = path.resolve(i >= 0 ? process.argv[i + 1] : RAIZ_PADRAO);
  const linhas = varrer(raiz);
  console.log(`[VARREDURA] raiz: ${raiz}`);
  console.log(`[VARREDURA] ${linhas.filter((l) => !l.erro).length} ocorrencia(s) de marcador nos 6 arquivos de ARQUIVOS_N3, arquivo inteiro (nao amostra)\n`);
  let arquivoAtual = null;
  for (const l of linhas) {
    if (l.arquivo !== arquivoAtual) { arquivoAtual = l.arquivo; console.log(`--- ${arquivoAtual}`); }
    if (l.erro) { console.log(`    ERRO: ${l.erro}`); continue; }
    console.log(`  L${String(l.linha).padStart(5)} ${l.marcador.padEnd(22)} janela=${l.janela || "(nenhuma)"} -> ${l.veredito}`);
    console.log(`         ${l.texto}`);
  }
  const dentro = linhas.filter((l) => l.janela);
  const reprova = dentro.filter((l) => l.veredito === "REPROVA");
  const excecao = dentro.filter((l) => l.veredito.startsWith("EXCECAO"));
  console.log(`\n[RESUMO] total=${linhas.filter((l) => !l.erro).length} | dentro de janela protegida=${dentro.length} | REPROVA=${reprova.length} | excecao nomeada=${excecao.length} | fora-da-janela (nao regidas)=${linhas.filter((l) => !l.erro && !l.janela).length}`);
  console.log(`[RESUMO] falso positivo sobre norma legitima da arvore de HOJE: ${reprova.length === 0 ? "NENHUM (0 reprovacoes)" : reprova.length + " REPROVACAO(OES) — a regra barra norma viva"}`);
  if (reprova.length) process.exitCode = 1;
}

module.exports = { varrer };
