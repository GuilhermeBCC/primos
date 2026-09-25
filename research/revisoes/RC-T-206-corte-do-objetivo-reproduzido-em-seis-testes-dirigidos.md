---
id: RC-T-206
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-206
ator: agente-5
severidade: menor
estado: aberta
origem: T-206, parecer de merito independente
criado_em: 2026-09-25T09:40:55-03:00
atualizado_em: 2026-09-25T09:40:55-03:00
---

# RC-T-206 — corte do objetivo reproduzido em seis testes dirigidos

## Contrato e execução

T-206 pede que objetivo acima de 400 caracteres seja cortado em fronteira de palavra com marca visivel, ou nao seja cortado, e que entradas abaixo do limite permaneçam identicas. A entrega altera apenas a funcao que deriva o objetivo em `outbox/codigo/planejar.js`, entrega teste proprio e declara que nao instalou a copia no arquivo vivo. Reexecutei `node --test research/tarefas/T-206/outbox/codigo/planejar-t206.test.js`: seis testes, seis passaram, zero falhas. A saida nomeia 3000 textos abaixo do limite identicos a expressao antiga, 11 posicoes de espaco proximas do limite, 2000 textos gerados, texto sem espaco, caso historico OP-694/T-179 e `criar()` em raiz temporaria. O resultado salvo registra a versao congelada com 1/6 e a corrigida com 6/6; nao reexecutei a versao anterior nem a suite completa.

## Achados

Nenhum achado de merito bloqueante ou maior. O limite menor e que a marca acrescentada pode levar o objetivo final alem de 400 caracteres, e uma palavra sem espacos pode permanecer inteira. O criterio de T-206 permite explicitamente nao cortar e nao exige teto final de 400; a entrega declara ambos os limites em `outbox/resultado.md` secao 5. Nao ha conserto exigido por este parecer.

## Explicação rival

A explicacao rival e um teste que confira apenas a nova funcao exportada, sem provar o texto persistido. O teste de ponta a ponta chama `criar()` em raiz temporaria e compara `tarefa.md` tanto acima como abaixo do limite; isso exclui a rival para o escopo da fixture. Outra rival seria esconder o truncamento na marca sem preservar a origem: no caso OP-694, a saida do teste mostra o texto mantido, comprimento original e caminho da oportunidade. A ausencia de escrita na fila real continua limite, nao refutacao da fixture.

## O que não caiu

O caso original OP-694 reproduz o objetivo antigo terminado em `a pa` e a copia corrigida termina o prefixo numa fronteira de espaco com marca; a mesma bateria passa na copia corrigida. Lendo `outbox/codigo/planejar.js:353-365`, a funcao devolve texto inalterado para comprimento ate 400, procura espaco antes ou depois do limite, e, sem espaco, devolve texto inteiro; a medicao dirigida confere esses ramos. `bundle/prova-contexto.md` exclui fontes que nao mudam a derivacao do objetivo, e inclui OP-694/T-179 como caso historico. A suite integral e o preflight estao salvos na entrega, mas nao foram reexecutados nesta revisao.

## Oportunidades

Nenhuma oportunidade nova: a ideia de revisar campos `Por que vale` e `Custo estimado` como campos resumidos aparece como hipotese de transferencia na entrega, sem medicao de perda.
