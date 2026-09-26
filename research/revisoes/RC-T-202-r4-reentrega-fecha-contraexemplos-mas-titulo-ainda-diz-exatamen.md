---
id: RC-T-202-r4
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-202
ator: codex-ator-d
severidade: menor
estado: resolvida
origem: T-202
criado_em: 2026-09-25T09:38:01-03:00
atualizado_em: 2026-09-25T09:47:33-03:00
---

# RC-T-202-r4 — Reentrega fecha contraexemplos mas titulo ainda diz exatamente

## Contrato e execução

T-202 pede que o subator cunhado para `codex-ator-d` atravesse `--tarefa` e que ator comum continue recusado. A nova reentrega acrescenta ao alocador a recusa de pai `sub` em qualquer caixa. `node research/tarefas/T-202/outbox/codigo/contrato-nomes.js` saiu 0: `codex-ator-d` gera `sub-codex-ator-d-a` aceito, `agente_1`, `sub`, `SUB` e `Sub` devolvem `null`. Com `T202_USE_COPY=1`, `node --require ./research/tarefas/T-202/outbox/codigo/usar-copia.js --test --test-name-pattern='T-202' research/testes/frente-cientifica.test.js` passou nos dois testes dirigidos. Assim, os contraexemplos de RC-T-202 e RC-T-202-r2 foram removidos na copia atual.

## Achados

**Menor — o titulo ainda promete igualdade de linguagens nos dois sentidos.** `rg -n "RX_NOME_DE_SUBATOR|nomearSubator" research/tarefas/T-202/outbox/codigo/despertar.js` mostra que a guarda usa regex `/i`; ela aceita, por exemplo, `Sub-agente-1-a`, enquanto `nomearSubator` sempre concatena o prefixo minusculo `sub-` e o sufixo minusculo produzido por `sufixoDeIndice`. A reentrega atual declara corretamente que nao ha bijecao, mas o titulo de `outbox/resultado.md` ainda diz que a guarda aceita "exatamente" a forma cunhada. Menor conserto: substituir "exatamente" por "todo nome cunhado dentro do dominio declarado passa na guarda; ator comum sem `sub-` continua recusado". Isso nao muda a medicao do caso OP-767.

## Explicação rival

O teste de propriedade pseudoaleatorio poderia perder um ponto de fronteira, como perdeu `sub` na reentrega anterior. Desta vez o script `contrato-nomes.js` nomeia `sub`, `SUB` e `Sub`. Uma varredura independente, `node -e` com a copia injetada, percorreu todas as 2801 cadeias de comprimento ate quatro sobre `sub-a_0`: 1293 geraram nome, e zero desses nomes foram recusados por `ehNomeDeSubator`. A grandeza e contagem de cadeias dessa amostra, nao prova exaustiva de todo texto. A forma dos dois predicados, lida em `outbox/codigo/despertar.js:573` e `:588`, sustenta que o alocador so gera pais admitidos pela guarda; a ressalva sobre grafias adicionais permanece.

## O que não caiu

O caso original `sub-codex-ator-d-a` passou na fixture S1 e ator comum foi recusado na S2, pelo comando dirigido acima. Os contraexemplos `agente_1` e `sub` agora retornam `null` no alocador, por `contrato-nomes.js`. OP-786 ja registra o texto incorreto de `servirEscalada` para pai comum fora do dominio; nao e uma refutacao da porta `--tarefa` corrigida. A exclusao de `operacao.test.js` no bundle nao afeta os predicados examinados; a entrega informa a suite inteira com a copia.

## Oportunidades

Nenhuma nova oportunidade: o ajuste textual cabe nesta entrega e OP-786 ja trata o residuo lateral.
