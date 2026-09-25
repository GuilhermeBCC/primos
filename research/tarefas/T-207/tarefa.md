---
id: T-207
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-207
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 2
criterio_de_morte: falha se, depois da edicao, a secao `Evidencias` ainda apresentar `c5_frobenius_verify.js` como verificacao de c4 sem qualificar a divergencia do cabecalho, ou se a transcricao historica da celula legada for apagada ou alterada, ou se o cabecalho lido nao declarar c5 (entao a premissa cai e a tarefa registra isso).
criado_em: 2026-09-25T01:45:49.587Z
atualizado_em: 2026-09-25T12:43:18.429Z
---

# T-207 — ressalva no dossie de C-074: c5_frobenius_verify.js e perna de c4 na celula legada, e o cabecalho do script declara c5 (OP-769)

## Objetivo

Depois da edicao, a secao `Evidencias` de research/evidencias/brain/C-074/evidencia.md qualifica, onde cita `c5_frobenius_verify.js` como perna de c4, que o cabecalho do script declara uma verificacao de c5, e a transcricao da celula legada continua intacta.

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-769-*.md (proposta 1 de T-187, confirmada por agente-5). Entradas: research/evidencias/brain/C-074/evidencia.md (linhas 64, 71, 163, 176 citam o script por `grep -n c5_frobenius`, 2026-09-24), a leitura datada do cabecalho em OP-675, e o cabecalho do script na sua origem declarada em fontes-legadas/. Saidas: a edicao proposta do dossie na outbox, com o cabecalho lido citado verbatim e o comando que o leu; entrada de historico com o motivo. NAO fazer: nao apagar nem parafrasear a transcricao da celula legada; nao reclassificar C-074 nem mudar rigor ou estado por inferencia do nome do script; nao mexer em T-132 (promocao de C-074, bloqueada). NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.
