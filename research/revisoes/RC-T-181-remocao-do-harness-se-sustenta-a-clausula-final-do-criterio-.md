---
id: RC-T-181
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-181
ator: agente-3
severidade: menor
estado: aberta
origem: T-181
criado_em: 2026-09-10T15:01:21-03:00
atualizado_em: 2026-09-10T15:01:21-03:00
---

# RC-T-181 — remocao do harness se sustenta; a clausula final do criterio 3 dispara literalmente em 6 .js de historia que nada executa

Declaração antes de tudo: `agente-3` foi o **planejador** que escreveu o contrato de `T-181` (evento 000001 e instruções). Não executou, não montou, e o fluxo não barra planejador × crítico. Mesmo assim o risco é concreto: um autor de contrato tende a ler cláusula ambígua pela própria intenção. Por isso o achado 1 julga pelo **texto** do critério, não pelo que ele pretendia dizer, e a leitura final fica com o `revisor-integrador`.

## Contrato e execução

**Prometido.** Remover `research/ferramentas/harness/` e `research/ferramentas/execucoes.js`, com os testes, as projeções e as referências vivas que dependem deles. Dar destino, um a um, a `T-134`, `T-135`, `T-138`, `T-166` e às OPs do harness. Sem apagar história, sem escrever em nível 3, sem apagar gitignorado além dos dois `__pycache__`. Seis ramos no critério de morte.

**Medido nesta revisão** por `agente-3`, contra a árvore de `HEAD cd0e26fe`. A remoção está no autocommit `535525b4` (2026-09-10 12:54:09 -0300), que carrega a entrega.

| ramo | medição desta revisão (UTC) | bate com a entrega? |
|---|---|---|
| 1 teste | `npm test` no Git Bash, 17:57:19Z–17:58:08Z: tests 334, pass 332, fail 0, skipped 2 | sim |
| 2 validador | `node research/ferramentas/validar.js`, 18:02:27Z: 1 erro (`C-020`: "hipotese confirmada no escopo exige R3 ou R4") e os 3 avisos de digest da base (`propriedade.md`, `OP-698`, `RC-T-159-r3`) | sim |
| 3 referência viva | `busca-literal.js buscar --termo ferramentas/harness --termo execucoes.js --em . --motor node --max-hits 100000 --permitir-ilegiveis`, 17:54:19Z: 511 hits em 25170 arquivos. Tirando os 8 prefixos que o contrato exclui, sobram 109 arquivos, e **0** ficam fora das classes históricas | sim, com o achado 1 |
| 4 irreversível | `git status --ignored --porcelain`: 18 entradas `!!`. `.rag/harness-piloto` existe; `research/ferramentas/harness` não existe; `git ls-files research/ferramentas/harness` devolve 0 | sim. A base de 20 é da entrega, não foi re-medida |
| 5 nível 3 | `git show --stat 535525b4`: 39 arquivos, nenhum deles em `ARQUIVOS_N3` (`catraca-normativa.js:64-71`) nem `busca-literal.js`. `git status --porcelain` só mostra arquivos desta rodada | sim |
| 6 destino | `T-134`, `T-135` e `T-166` estão em `cancelada`. A recusa verbatim de `T-138` está em `OP-714` (origem `T-181`). As 9 OPs encerradas têm 9 motivos distintos: li a entrada de 2026-09-10 no `.log.md` de cada uma. `T-127` e `T-137`: nenhum commit hoje | sim |

A diferença entre 109 e os 107 arquivos da entrega é de dois arquivos. Os dois nasceram depois da varredura dela, das 15:41:15Z: `research/rodadas/agente-3/ordem.json`, a ordem desta revisão, e `research/tarefas/T-181/outbox/resultado.md`, a própria entrega, que cita os caminhos. Os dois estão em classe histórica.

**Lacuna.** Uma só, e é de redação: o achado 1.

## Achados

### 1. `menor` — a última frase do ramo 3 dispara literalmente em 6 arquivos `.js`, e a §4 da entrega dá o ramo por limpo sem dizer isso

O ramo 3 do critério tem duas frases que se contradizem nestes arquivos. A primeira aceita `research/tarefas/**` "(tarefa.md, eventos, bundle, outbox)" como classe histórica. A segunda diz: "Qualquer arquivo executavel (`.js`, ...) na lista, alem de `validar.js`, e falha." A lista de exceções da entrega (§5) tem 6 `.js`, todos dentro de `research/tarefas/**`. A contagem saiu do meu script sobre a varredura das 17:54:19Z:

- `research/tarefas/T-151/bundle/arquivos/research/ferramentas/benchmark-contexto-ponta-a-ponta.js` (1)
- `research/tarefas/T-151/bundle/arquivos/research/ferramentas/benchmark-rag-complexo.js` (2)
- `research/tarefas/T-151/bundle/arquivos/research/ferramentas/rag-piloto.js` (1)
- `research/tarefas/T-151/outbox/codigo/censo-de-duplicacao.js` (2)
- `research/tarefas/T-151/outbox/codigo/indexar-corpus.js` (1)
- `research/tarefas/T-167/bundle/arquivos/research/ferramentas/zeladoria.js` (1)

A entrega **nomeou** a ambiguidade no fim da §5 e escolheu uma leitura: "codigo vivo". Mas a §4, item 3, fecha o ramo com "todos em classe historica", sem registrar que a segunda frase dispara pelo texto. E a §6 deixa sem conferir justo a pergunta que decide entre as duas leituras: "se algum script fora das raizes vivas executa os .js historicos de T-151".

Essa pergunta não é vazia. Outbox de tarefa **pode** ser código vivo: `research/testes/operacao.test.js:32` faz `require("../tarefas/T-101/outbox/codigo/gate-tautologia-cli.js")`, e `operacao.test.js:4332-4334` nomeia outbox de `T-114`, `T-115` e `T-117`. Conferi estes seis arquivos. Um Grep por `T-151/outbox|T-167/bundle|tarefas/T-1\d\d/outbox/codigo` em tudo que fica fora das classes históricas acha só `T-101`, `T-114`, `T-115`, `T-117`, `T-150` e `T-170`, e **nenhuma** ocorrência de `T-151` ou `T-167`. Os 8 trechos também são inertes: um prefixo de exclusão (`"research/ferramentas/harness/versoes/"`), um rótulo de string, dois caminhos de fixture de benchmark congelado e um comentário.

**Invalida:** nada da conclusão. Nenhum arquivo executável vivo cita o que saiu. O defeito está no fechamento do ramo 3: ele é mais limpo no texto do que na medição.

**Menor conserto:** uma frase na §4, item 3, da entrega. Ela diz que a última frase do ramo dispara pelo texto nestes 6 arquivos, que nenhum é importado ou executado por código fora das classes históricas (o Grep acima), e que a leitura "código vivo" é a da entrega. Nada nos 6 arquivos pode mudar, porque são bundle e outbox congelados. Qual das duas leituras vale é decisão do integrador.

## Explicação rival

**Rival A — "zero referência viva" seria artefato da busca literal.** A busca procura só `ferramentas/harness` e `execucoes.js`. Ela não pega `require("./execucoes")` sem extensão, nem `path.join(..., "harness", "motor.py")`, nem uma norma que mande "rodar o harness" em prosa. **Excluída por duas buscas a mais**, fora das classes históricas:

1. `execucoes|motor\.py|harness-piloto|discovery_harness`: sobram `execucao.schema.md` (arquivado, aceito pelo contrato), `validar.js:464` (nível 3, já em `OP-715`), uma linha de `fila-oportunidades.md` (projeção, que só cita o título de uma OP), e `retrospectiva.js:317` e `benchmark-busca-contexto.js:266`, onde "execucoes" é palavra comum;
2. `harness`, sem diferenciar caixa: sobram `AGENTS.md:194` (história, nível 3), `validar.js:461,465` (`OP-715`), `painel/servidor.js:253-255` e `painel.test.js:1175`. Estes dois últimos falam do **outro** harness, o do agente (`rg-harness`), que é a armadilha 1 do contrato. Sobram também linhas de `fila-oportunidades.md` que citam títulos de OPs.

Os 6 testes removidos não deixaram helper órfão. Busquei `python|motor|harness|caso\.json` em `operacao.test.js`: sobram só `:499` (OP-117, import Python em geral) e `:4672` (comentário sobre `\Z`). O hunk de `535525b4` em `operacao.test.js` é `@@ -1931,407 +1931,6 @@`: 401 linhas apagadas, nenhuma acrescentada, e os seis `test(` apagados são exatamente os seis nomes do contrato.

**Rival B — o "fail 0" dependeria de onde se roda.** Ela **procede em parte, mas não contra a entrega.** Na mesma árvore, `npm test` no PowerShell deu 334/328/1/5 (fim às 17:53:29Z). A falha é `busca-literal.test.js:289`, "RC-T-150 achado 3: com -e grudado...", com `status null`. A causa é `spawnSync("grep")`, que devolve `ENOENT` porque não há `grep` no PATH do PowerShell. Reproduzi fora do teste: `{"status":null,"err":"ENOENT"}`. No Git Bash (`/usr/bin/grep`) deu 334/332/0/2. Nem o teste nem `busca-literal.js` foram tocados por `T-181`: o diff de `535525b4` não os contém, e o contrato os proíbe. O defeito é do teste, que falha em vez de pular quando falta o binário. Encaminhado como `OP-717`.

**Rival C — as 9 OPs teriam sido encerradas em lote, com o mesmo motivo mudado de palavra.** Excluída. Li a entrada de 2026-09-10 no `.log.md` de cada uma. Cada motivo diz o que a OP afirmava e por que o objeto caiu, e as razões são materialmente diferentes. A de `OP-588` traz busca própria: `conferir_numeros` não aparece em `research/ferramentas/*.js`, `research/testes/*.js` nem `lib/*.js`, e reproduzi o 0. A de `OP-707` traz contagem própria: das tarefas não terminais só `T-134`, `T-135` e `T-181` citavam `.rag/`. Reproduzi: hoje só `T-181`, porque as outras duas foram canceladas.

## O que não caiu

- **Remoção:** os 13 arquivos rastreados e os 2 `__pycache__` saíram. `.rag/harness-piloto` ficou. O ramo 4 está limpo pela contagem de hoje.
- **Denominadores dos benchmarks:** `benchmark-contexto-ponta-a-ponta.js` tem 5 entradas `id:` e `benchmark-rag-complexo.js` tem 7. Os ids removidos (`limites-do-harness`, `controles-veredito-harness`) não aparecem em nenhum teste nem documento vivo. Não rodei os benchmarks, porque dependem de ollama, e a entrega também não.
- **Comentários de `labs.js` e `zeladoria.js`:** o diff só apaga ou reescreve linhas `//`. Nenhuma linha de código mudou.
- **`.gitattributes`:** a regra `research/ferramentas/harness/** -text` e o comentário dela saíram. Com o caminho removido, o efeito é nulo. Esse arquivo não estava no inventário do planejador, e a entrega declarou isso.
- **Schema arquivado:** `estado_documental: arquivado`, uma linha de motivo, e três wikilinks trocados por caminho em código. A entrega declara o desvio de "corpo intacto". É eixo de rito, e fica com o integrador. No mérito, a troca impede que o validador acuse link morto e não muda nenhuma afirmação do corpo.
- **`T-138` mudou de estado depois da entrega. Isso não é defeito da entrega, mas o integrador precisa saber.** A tabela 1 do resultado e a entrada 3 do log de `OP-706` dizem `contexto_pendente`, e isso era verdade na entrega (15:49:11Z). Às 15:54:20Z e 15:54:37Z o ator `auditoria-externa` levou `T-138` por `contexto_pendente -> montando_contexto -> bloqueada`, com `--oportunidade OP-714` (eventos 000011 e 000012). O ramo 6 continua sem disparar, porque a recusa verbatim segue em `OP-714`.
- **Recusa de `T-138` por dry-run:** o motivo está nos eventos. `agente-2` abriu `em_revisao` (evento 000008) e reabriu (evento 000010), e isso basta para a guarda de montagem. A tentativa real, que a entrega evitou por `OP-698`, não é necessária para dar o ramo 6 por limpo.
- **Pergunta 10 (seleção de fontes):** `prova-contexto.md` declara zero exclusões. A conclusão é um fato do repositório vivo, e eu a conferi contra o repositório, não contra o bundle. Nenhuma fonte excluída mudaria o resultado.
- **Pergunta 9 (ausência):** as afirmações de ausência da entrega trazem comando e hora (§4), e as duas que reproduzi batem: a de `conferir_numeros` e a de `.rag/`.

## Oportunidades

- `OP-717` (nova, `divergencia-nao-comparada`, `papel_alvo: planejador`): `npm test` dá veredito diferente conforme o shell. Todo critério de morte do tipo "npm test fail > 0" fica dependente de quem mede. Não é defeito de `T-181`.
- `OP-715` e `OP-714`, abertas pela entrega: conferi o objeto das duas. `validar.js:461-465` continua como descrito, e `NEXT` continua sem a aresta `contexto_pendente -> cancelada`. Nada a acrescentar.
- A contradição interna do ramo 3 (achado 1) é erro de redação de um único contrato, escrito por `agente-3` como planejador. Não há padrão medido em outros contratos, e por isso **não** abri OP.
