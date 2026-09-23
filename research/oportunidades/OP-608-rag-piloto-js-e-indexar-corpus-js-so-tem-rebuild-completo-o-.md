---
id: OP-608
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: recusada
origem: T-151 (proposta 3, confirmada por agente-2)
papel_alvo: agente-cientifico
criado_em: 2026-09-05
atualizado_em: 2026-09-23
---

# OP-608 — rag-piloto.js e indexar-corpus.js so tem rebuild completo: o indice nasce desatualizado e nao ha caminho incremental

## Oportunidade

`rag-piloto.js` expoe uma unica funcao de indexacao, `indexar()` (linha 291), que regenera o indice inteiro; `indexar-corpus.js` de `T-151` herda o mesmo desenho. Nao existe caminho que reindexe apenas os arquivos cujo `sha256_arquivo` mudou — e o campo ja existe em cada chunk.

## Por que vale

Conferido por leitura das declaracoes de funcao de `research/ferramentas/rag-piloto.js`: as unicas rotinas de escrita do indice sao `indexar()` e `carregarIndice()`; nao ha `atualizar`, `incremental` nem comparacao de digest na escrita. Com o corpus de `T-151` custando **35,8 min de parede** para 18.624 chunks, um indice reconstruido do zero nasce desatualizado e ninguem o reconstroi. O que se perde ao nao fazer: o indice envelhece em silencio e a busca de precedencia passa a **negar precedencia que existe** — que e exatamente o defeito de `OP-591` que `OP-602` existe para consertar.

## Custo estimado

Baixo: o `sha256_arquivo` ja e gravado por chunk, entao a comparacao e uma leitura do meta antigo. O que a encarece e decidir o que fazer com chunks orfaos e com a renumeracao das postings do lexico invertido, que hoje indexa por posicao no array.

## Critério de morte

Falha se, depois do conserto, reindexar um repositorio com **1 arquivo alterado** custar mais que **5%** do tempo de um rebuild completo, ou se o indice incremental divergir do rebuild completo em qualquer chunk (comparacao por `sha256` do texto e por posicao no ranking de uma consulta fixa).

## Busca de duplicata

Proposta 3 da outbox de `T-151`, confirmada por `agente-2` em 2026-09-05. `OP-602` trata da **cobertura** do indice, nao da sua atualizacao — objeto distinto. Nao foi feita varredura da fila inteira de oportunidades abertas por este revisor; declarado como nao reconferido.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: melhoria sem consumidor bloqueado.** Rebuild incremental do índice RAG é recurso novo, não conserto. Nenhuma tarefa viva nem portão do fluxo depende do índice estar atualizado, e a OP não nomeia dano medido de o índice nascer desatualizado. O custo é de engenharia, e o critério de 5% do tempo de rebuild mede desempenho, não correção. Reabrir se um consumidor do fluxo passar a depender do índice.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
