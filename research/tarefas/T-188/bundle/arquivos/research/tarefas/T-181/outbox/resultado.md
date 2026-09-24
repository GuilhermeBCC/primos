# T-181 — resultado (agente-2, agente-cientifico)

Ordem do dono, verbatim: "remover o harness de descoberta e tapar as lacunas". O pre-registro esta em `outbox/pre-registro.md`, gravado dentro de `montando_contexto`.

## 1. Destino das tarefas

| tarefa | antes | depois | motivo proprio |
|---|---|---|---|
| T-134 | bloqueada | cancelada (evento 10) | rodava motor.py contra o nucleo Paley de F-09; instrumento removido |
| T-135 | bloqueada | cancelada (evento 13) | porta de citation do driver; driver removido |
| T-166 | criada | cancelada (evento 2) | chaves de resumo.json no caso sem plano; produtor removido |
| T-138 | contexto_pendente | contexto_pendente | rota ate cancelada RECUSADA no primeiro degrau (SEPARACAO_VIOLADA: agente-2 julgou RC-T-138); recusa verbatim em OP-714; nenhuma aresta acrescentada |
| T-127 | bloqueada | bloqueada, intocada | nota condicional sobre o harness fica inerte, nao errada |
| T-137 | criada | criada, intocada | o contrato proibe apagar o harness do dossie de C-074 |

Recusa verbatim, obtida por dry-run entre 2026-09-10T15:27:31Z e 15:30:52Z. A tentativa real nao foi feita, pelo risco de lease orfa descrito em OP-698: `[SEPARACAO_VIOLADA] agente-2 julgou esta tarefa (abriu ou fechou o merito, devolveu ou bloqueou pelo rito) e nao pode montar o contexto do conserto: montar e o passo 0 de executar, e quem julga nao executa dentro do proprio veredito (research/governanca/PAPEIS.md, segregacao minima).`

## 2. Destino das oportunidades (motivo inteiro no .log.md de cada uma)

| OP | antes | ato | o que afirmava e por que caiu |
|---|---|---|---|
| OP-528 | aceita | encerrada | veredito de motor.py invariante a verdade do efeito; e a causa aceita da remocao, e o juiz saiu |
| OP-535 | aceita | encerrada | controle negativo C-081 de T-134 nunca discriminou; T-134 cancelada |
| OP-539 | aceita | encerrada | caso.json de C-074 e C-081 fora do repo; sem motor, nao ha corrida a repetir |
| OP-584 | aberta | encerrada | frase da secao 7 de T-135 superestima a porta de citacao; driver saiu, T-135 nao integra |
| OP-585 | aberta | encerrada | linha do caso feliz de T-135 sem artefato regeneravel; regenerar exigiria motor.py |
| OP-588 | aberta | encerrada | conferir_numeros casa numero por substring; a funcao saiu e nao ha copia viva |
| OP-655 | aberta | encerrada | trava de T-143 nao desce a summary e instrumentacao; produtor e trava sairam |
| OP-706 | aberta | encerrada | faltava research-meta em motor.py; o arquivo saiu |
| OP-707 | aberta | encerrada | entrada gitignorada nomeada por T-135; o padrao ficou sem portador vivo (so T-134, T-135 e T-181 citam .rag/), entao nao ha OP geral |
| OP-536 | aceita | aceita + extensao (log entrada 4) | o degrau de conferir o sentido da citacao e geral: vive em pareceres, nao no driver |
| OP-714 | nova | aberta por T-181 | falta a aresta contexto_pendente -> cancelada; recusa verbatim de T-138 |
| OP-715 | nova | aberta por T-181 | exclusao "harness" e comentario de validar.js:461-465 ficaram mortos; carona em edicao de nivel 3 (OP-683) |
| OP-527, OP-544, OP-557, OP-657 | - | nao tocadas | o objeto nao e o harness, que aparece so como mencao incidental |

## 3. Arquivos

Removidos, 13 rastreados: `research/ferramentas/harness/{PROVENIENCIA.log.md, PROVENIENCIA.md, motor.py}`, `research/ferramentas/harness/versoes/v001-9d1da09bef44/{VERSAO.json, schemas/problem.schema.json, src/__init__.py, src/discovery_harness.py, src/independent_audit.py, src/solution_graph.py, tools/atom_flow.py}`, `research/ferramentas/execucoes.js`, `research/projecoes/execucoes.md`, `research/projecoes/execucoes-por-lab.md`. Removidos, 2 ignorados: `research/ferramentas/harness/__pycache__/` e `research/ferramentas/harness/versoes/v001-9d1da09bef44/src/__pycache__/`.

Editados:
- `research/testes/operacao.test.js`: linhas 1934-2334 da base, os 6 testes do harness, e nenhuma linha adicionada (hunk unico `@@ -1934,401 +1933,0 @@`). O bloco nao tinha helper de topo.
- `research/ferramentas/benchmark-contexto-ponta-a-ponta.js`: caso `limites-do-harness` removido; denominador 6 -> 5.
- `research/ferramentas/benchmark-rag-complexo.js`: caso `controles-veredito-harness` removido; denominador 8 -> 7.
- `research/ferramentas/rag-piloto.js:26`: prefixo morto removido.
- `.gitignore`: linhas 57-60 (o comentario e a regra `research/execucoes/**/relatorio.json`). Nenhum efeito nas entradas `!!` alem dos dois `__pycache__`.
- `.gitattributes`: linhas 28-35, a regra `-text` para o caminho removido e o comentario dela. FORA do inventario do planejador: achada pela varredura, e e configuracao viva.
- `research/ferramentas/labs.js` (dois comentarios) e `research/ferramentas/zeladoria.js` (um comentario): reescritos sem citar o irmao removido; codigo intacto.
- `research/schemas/execucao.schema.md`: `ativo` -> `arquivado`, mais uma linha de motivo (log entrada 5). DESVIO do "corpo intacto": depois de arquivar, `validar.js` passou a acusar 3 erros novos, wikilinks para arquivos removidos. Os tres `[[...]]` viraram caminho em codigo, com o texto preservado (log entrada 6). Arquivar nao exigiu DEC: `validar.js:48` aceita `arquivado`, e a catraca nao tem regra para schema.
- As 9 OPs encerradas, a extensao de OP-536, as novas OP-714 e OP-715, e, como efeito de `oportunidades.js`, `research/oportunidades/RESERVAS.jsonl` e `research/projecoes/fila-oportunidades.md`.

Nao tocados: `validar.js`, `busca-literal.js`, `AGENTS.md`, `research/evidencias/brain/C-074/`, `T-127`, `T-137`, `tarefas.js`, `catraca-normativa.js` e `.rag/`. O `git status --porcelain` saiu vazio para os caminhos protegidos.

## 4. Criterio de morte: comandos, saida e hora UTC

1. `npm test`: base em 2026-09-10T15:21:47Z, tests 340, pass 338, fail 0, skipped 2. Depois, em 15:41:12Z, 334/332/0/2. Final, em 15:45:11Z, tests 334, pass 332, fail 0, skipped 2. Bateu exatamente base - 6.
2. `node research/ferramentas/validar.js`: base em 15:20:10Z, 1 erro (`C-020`) e 3 avisos de digest (`propriedade.md`, `OP-698`, `RC-T-159-r3`). Em 15:41:12Z, 4 erros: os 3 wikilinks mortos do schema, causados por esta tarefa e ja consertados. Final, em 15:45:12Z, 1 erro (`C-020`) e os mesmos 3 avisos; nenhum aviso novo.
3. Varredura por `busca-literal.js buscar --termo ferramentas/harness --termo execucoes.js`:
   - raizes vivas (`research/ferramentas`, `research/testes`, `research/projecoes`, `research/governanca`, `lib`, `test`, `public`, `package.json`, `.gitignore`, `.gitattributes`, `server.js`, `brain.js`, `.agents`, `.codex`, e `.claude/*` fora de worktrees): 0 hits em 192 arquivos. O controle positivo `PREFIXOS_EXCLUIDOS::research/ferramentas/rag-piloto.js` passou (3 hits);
   - repo inteiro, em 15:41:15Z: 107 arquivos com hit fora dos prefixos excluidos, todos em classe historica (secao 5). A ferramenta so calcula controle quando o total e zero; no repo inteiro, os proprios hits provam a leitura.
4. `git status --ignored --porcelain`: de 20 para 18 entradas `!!`. O diff contra a base e exatamente os dois `__pycache__` autorizados, e `.rag/harness-piloto` existe.
5. Nivel 3 e armadilha: nenhuma escrita em `validar.js`, `busca-literal.js` ou `AGENTS.md`.
6. Destino: tabelas 1 e 2; cada OP encerrada tem motivo proprio.

## 5. Excecoes historicas, arquivo por arquivo (varredura do repo inteiro, 15:41:15Z; numero de hits e caminho)

- 14	research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json
- 1	research/entregas/PROP-LINGUAGEM-ASERCAO.md
- 4	research/evidencias/brain/C-074/evidencia.md
- 1	research/oportunidades/OP-527-a-tabela-de-exclusoes-da-prova-contexto-de-t-126-esta-vazia-.md
- 1	research/oportunidades/OP-528-o-veredito-do-harness-e-invariante-a-verdade-do-efeito-decla.log.md
- 3	research/oportunidades/OP-536-conferir-existencia-da-citacao-nao-confere-sentido-e-esse-de.md
- 1	research/oportunidades/OP-538-a-prova-contexto-de-t-135-declara-zero-exclusoes-enquanto-o-.md
- 2	research/oportunidades/OP-540-metodo-monta-dict-de-chaves-fixas-e-descarta-campos-extras-d.md
- 3	research/oportunidades/OP-546-resumo-json-publica-veredito-re-derivado-e-auto-relato-lado-.md
- 3	research/oportunidades/OP-553-o-numero-de-citacoes-conferidas-que-t-135-imprime-ao-lado-do.md
- 3	research/oportunidades/OP-554-citacao-sem-intervalo-de-linhas-faz-a-camada-1-de-t-138-rece.md
- 1	research/oportunidades/OP-557-em-revisao-nao-tem-aresta-para-devolvida-em-tarefas-js-next-.md
- 2	research/oportunidades/OP-561-o-teste-separacao-executor-critico-falha-por-eperm-no-window.md
- 2	research/oportunidades/OP-588-camada-1-de-motor-py-casa-numero-por-substring-sem-fronteira.md
- 2	research/oportunidades/OP-657-git-status-porcelain-nao-prova-arquivo-nao-tocado-nesta-maqu.md
- 4	research/oportunidades/OP-706-motor-py-nao-tem-bloco-research-meta-e-nao-esta-em-proprieda.md
- 1	research/oportunidades/OP-707-rag-harness-piloto-caso-json-e-nomeado-como-entrada-por-cami.md
- 1	research/oportunidades/OP-714-t-138-fica-presa-em-contexto-pendente-a-maquina-de-estados-n.md
- 2	research/revisoes/RC-PROP-LINGUAGEM-ASERCAO-o-numero-que-sustenta-a-proposta-esta-errado-em-duas-direcoe.md
- 3	research/revisoes/RC-T-126-o-veredito-plan-found-do-harness-e-invariante-ao-conteudo-tr.md
- 1	research/revisoes/RC-T-134-os-dois-unicos-resultados-empiricos-da-entrega-nao-tem-caso-.md
- 2	research/revisoes/RC-T-135-o-numero-de-citacoes-conferidas-descreve-o-caso-json-nao-o-c.md
- 3	research/revisoes/RC-T-138-citacao-sem-intervalo-de-linhas-desliga-a-camada-1-sem-deixa.md
- 3	research/revisoes/RC-T-143-a-trava-de-t-143-congela-o-conjunto-de-chaves-mas-nao-forca-.md
- 4	research/revisoes/RC-T-143-r2-a-reentrega-consertou-a-frase-absoluta-e-os-tres-ramos-foram.md
- 1	research/schemas/execucao.schema.log.md
- 6	research/schemas/execucao.schema.md
- 1	research/tarefas/T-105/bundle/prova-contexto.md
- 1	research/tarefas/T-105/manifesto-montagem.md
- 2	research/tarefas/T-126/bundle/instrucoes.md
- 2	research/tarefas/T-126/bundle/tarefa.md
- 2	research/tarefas/T-126/eventos/000009-tarefa-transicao.md
- 2	research/tarefas/T-126/manifesto-montagem.md
- 2	research/tarefas/T-126/outbox/resultado.md
- 2	research/tarefas/T-126/tarefa.md
- 1	research/tarefas/T-127/bundle/instrucoes.md
- 3	research/tarefas/T-127/bundle/prova-contexto.md
- 1	research/tarefas/T-127/bundle/tarefa.md
- 4	research/tarefas/T-127/manifesto-montagem.md
- 1	research/tarefas/T-127/tarefa.md
- 2	research/tarefas/T-128/bundle/arquivos/research/tarefas/T-126/outbox/resultado.md
- 2	research/tarefas/T-128/bundle/contexto.md
- 3	research/tarefas/T-134/bundle/instrucoes.md
- 3	research/tarefas/T-134/bundle/tarefa.md
- 2	research/tarefas/T-134/eventos/000010-tarefa-transicao.md
- 3	research/tarefas/T-134/manifesto-montagem.md
- 3	research/tarefas/T-134/tarefa.md
- 10	research/tarefas/T-135/bundle/arquivos/research/ferramentas/harness/PROVENIENCIA.md
- 3	research/tarefas/T-135/bundle/arquivos/research/revisoes/RC-T-126-o-veredito-plan-found-do-harness-e-invariante-ao-conteudo-tr.md
- 2	research/tarefas/T-135/bundle/arquivos/research/revisoes/RC-T-135-o-numero-de-citacoes-conferidas-descreve-o-caso-json-nao-o-c.md
- 6	research/tarefas/T-135/bundle/arquivos/research/schemas/execucao.schema.md
- 1	research/tarefas/T-135/bundle/arquivos/research/tarefas/T-135/outbox/resultado.md
- 23	research/tarefas/T-135/bundle/contexto.md
- 3	research/tarefas/T-135/bundle/instrucoes.md
- 3	research/tarefas/T-135/bundle/prova-contexto.md
- 4	research/tarefas/T-135/bundle/tarefa.md
- 1	research/tarefas/T-135/eventos/000001-tarefa-criada.md
- 5	research/tarefas/T-135/manifesto-montagem.md
- 1	research/tarefas/T-135/outbox/resultado.md
- 4	research/tarefas/T-135/tarefa.md
- 1	research/tarefas/T-138/bundle/instrucoes.md
- 1	research/tarefas/T-138/bundle/tarefa.md
- 2	research/tarefas/T-138/eventos/000010-tarefa-transicao.md
- 1	research/tarefas/T-138/manifesto-montagem.md
- 1	research/tarefas/T-138/outbox/resultado.md
- 1	research/tarefas/T-138/tarefa.md
- 1	research/tarefas/T-141/bundle/arquivos/research/entregas/PROP-LINGUAGEM-ASERCAO.md
- 8	research/tarefas/T-141/bundle/arquivos/research/tarefas/T-141/fontes/arvore-hoje.txt
- 9	research/tarefas/T-141/bundle/contexto.md
- 8	research/tarefas/T-141/fontes/arvore-hoje.txt
- 1	research/tarefas/T-143/bundle/arquivos/research/entregas/PROP-LINGUAGEM-ASERCAO.md
- 4	research/tarefas/T-143/bundle/arquivos/research/ferramentas/harness/PROVENIENCIA.log.md
- 10	research/tarefas/T-143/bundle/arquivos/research/ferramentas/harness/PROVENIENCIA.md
- 3	research/tarefas/T-143/bundle/arquivos/research/oportunidades/OP-546-resumo-json-publica-veredito-re-derivado-e-auto-relato-lado-.md
- 1	research/tarefas/T-143/bundle/arquivos/research/tarefas/T-135/outbox/resultado.md
- 1	research/tarefas/T-143/bundle/arquivos/research/tarefas/T-138/outbox/resultado.md
- 22	research/tarefas/T-143/bundle/contexto.md
- 9	research/tarefas/T-143/bundle/instrucoes.md
- 5	research/tarefas/T-143/bundle/prova-contexto.md
- 3	research/tarefas/T-143/bundle/tarefa.md
- 1	research/tarefas/T-143/eventos/000001-tarefa-criada.md
- 2	research/tarefas/T-143/eventos/000013-tarefa-transicao.md
- 2	research/tarefas/T-143/eventos/000015-tarefa-transicao.md
- 2	research/tarefas/T-143/eventos/000016-tarefa-transicao.md
- 14	research/tarefas/T-143/manifesto-montagem.md
- 2	research/tarefas/T-143/outbox/propostas.md
- 10	research/tarefas/T-143/outbox/resultado.md
- 3	research/tarefas/T-143/tarefa.md
- 1	research/tarefas/T-151/bundle/arquivos/research/ferramentas/benchmark-contexto-ponta-a-ponta.js
- 2	research/tarefas/T-151/bundle/arquivos/research/ferramentas/benchmark-rag-complexo.js
- 1	research/tarefas/T-151/bundle/arquivos/research/ferramentas/rag-piloto.js
- 4	research/tarefas/T-151/bundle/contexto.md
- 2	research/tarefas/T-151/outbox/codigo/censo-de-duplicacao.js
- 1	research/tarefas/T-151/outbox/codigo/indexar-corpus.js
- 1	research/tarefas/T-151/outbox/tabelas/censo-de-duplicacao.json
- 1	research/tarefas/T-159/bundle/arquivos/research/tarefas/T-127/tarefa.md
- 1	research/tarefas/T-159/bundle/contexto.md
- 1	research/tarefas/T-167/bundle/arquivos/research/ferramentas/zeladoria.js
- 1	research/tarefas/T-167/bundle/contexto.md
- 8	research/tarefas/T-181/bundle/instrucoes.md
- 14	research/tarefas/T-181/bundle/tarefa.md
- 4	research/tarefas/T-181/eventos/000001-tarefa-criada.md
- 8	research/tarefas/T-181/manifesto-montagem.md
- 4	research/tarefas/T-181/outbox/pre-registro.md
- 14	research/tarefas/T-181/tarefa.md
- 1	research/zeladoria/Z-008-o-preflight-passou-com-4158-documentos-as-18-16z-e-falha-com.log.md
- 4	research/zeladoria/Z-008-o-preflight-passou-com-4158-documentos-as-18-16z-e-falha-com.md

Leitura aplicada a um caso: `research/tarefas/T-151/outbox/codigo/{censo-de-duplicacao.js, indexar-corpus.js}` e as copias `.js` em `bundle/arquivos/` de T-151 e T-167 tem extensao `.js`, mas sao entrega congelada e bundle de tarefa terminal, dentro da classe `research/tarefas/**` que o contrato aceita. Li a clausula de "arquivo executavel" como codigo vivo. Nao editei, porque editar historia quebraria o digest. A ambiguidade fica nomeada aqui.

## 6. O que NAO foi conferido

- A transicao real de T-138: so o dry-run, pelo risco de OP-698.
- O indice `.rag/`, que continua com trechos do harness. Nao reindexei, por instrucao.
- Os benchmarks nao foram rodados, porque dependem de ollama. So os casos foram removidos, e `rag-piloto.test.js`, que importa os dois modulos, passa.
- Se algum script fora das raizes vivas executa os `.js` historicos de T-151.
- O criterio de morte de OP-536 (varrer pareceres): fica com quem pegar a OP.
- A linha de OP-579 na `fila-oportunidades.md` regenerada, que nao e atribuivel a mim.
- A hora "15:29Z" do pre-registro e do motivo de OP-707 [relato: pre-registro, aproximada]: os dry-runs rodaram entre 15:27:31Z e 15:30:52Z.
