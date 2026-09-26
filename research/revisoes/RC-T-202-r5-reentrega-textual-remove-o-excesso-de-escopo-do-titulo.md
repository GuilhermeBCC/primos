---
id: RC-T-202-r5
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-202
ator: codex-ator-d
severidade: menor
estado: resolvida
origem: T-202
criado_em: 2026-09-25T09:47:46-03:00
atualizado_em: 2026-09-25T09:48:41-03:00
---

# RC-T-202-r5 — Reentrega textual remove o excesso de escopo do titulo

## Contrato e execução

O contrato de T-202 pede que `sub-codex-ator-d-a` atravesse a guarda de `--tarefa` e que ator comum continue recusado. A reentrega posterior ao evento `000022` altera o titulo de `outbox/resultado.md` para "todo nome cunhado no dominio declarado passa pela guarda". A sonda com a copia injetada por `T202_USE_COPY=1 node --require ./research/tarefas/T-202/outbox/codigo/usar-copia.js -e ...` retornou `{"cunhado":"sub-agente-1-a","aceito":true,"varianteAceita":true,"varianteCunhada":false}` para o pai `agente-1` e a variante `Sub-agente-1-a`. Esse contraexemplo mostra que nao ha bijecao, como a entrega agora declara; ja nao contradiz o titulo. `git diff --quiet HEAD --` nos tres arquivos de codigo da outbox e no teste `frente-cientifica.test.js` saiu 0, indicando que esta correcao textual nao os alterou frente ao HEAD.

## Achados

Nenhum achado novo contra o escopo atual. A severidade `menor` e o menor valor que a ferramenta exige para registrar um parecer; nao representa um defeito aberto nesta reentrega. O achado textual de RC-T-202-r4 foi resolvido com o titulo novo. Os contraexemplos `agente_1` e `sub` continuam recusados pelo alocador no comando `node research/tarefas/T-202/outbox/codigo/contrato-nomes.js`, que saiu 0 nesta rodada. Nenhum conserto adicional e condicao deste parecer.

## Explicação rival

A explicacao rival era que trocar o titulo esconderia a desigualdade entre as linguagens de alocador e guarda. A sonda acima demonstra que a desigualdade continua visivel na entrega e que o texto a trata como limite, sem reclamar igualdade. O reparo de codigo ja julgado em RC-T-202-r4 permanece o mesmo por `git diff --quiet HEAD` e pelos hashes SHA-256 do disco: `outbox/codigo/despertar.js` = `b0f3d3abedd65353cfcbc3d41f0ecedf2eef8e393ec191c76f3ee607e927053a`; `contrato-nomes.js` = `1fdad01dcee49e3f0c866f083de7cbd12e7e253b27ac80511b1efc26408375a5`; `research/testes/frente-cientifica.test.js` = `fcdd6dccf25d71846bb37c135e6619c32f33f8b6795d6b8f00f858c14d5c4479`, todos obtidos por `Get-FileHash -Algorithm SHA256`.

## O que não caiu

O caso de origem OP-767 e o dominio declarado continuam apoiados pelos testes de caso da entrega anterior e pelo novo `contrato-nomes.js` desta rodada. O titulo novo corresponde a direcao alocador -> guarda, nao a igualdade de linguagens. A limitacao de guarda apenas sintatica continua declarada em `outbox/resultado.md`. OP-786 ja registra o residuo no texto de `servirEscalada` para pai fora do dominio.

## Oportunidades

Nenhuma oportunidade nova: a revisao textual nao revelou outro defeito.
