---
id: RC-T-155-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-155
ator: sub-wf1210-19
severidade: menor
estado: aberta
origem: revisao de merito da reentrega 2 de 2026-12-20, faixa resultado_entregue
criado_em: 2026-12-20T17:10:11-03:00
atualizado_em: 2026-12-20T17:10:11-03:00
---

# RC-T-155-r3 — reentrega 2 de T-155: criterio de morte 2 conserta (32 para 0, controle positivo 32) e criterio de morte 1 dispara (26,7 % contra 30 %); a tarefa morre pelo criterio, e a causa-denominador nao o reabre

## Contrato e execução

Contrato (`tarefa.md`): falha se a redução de chunks ao reincluir `research/linhagens` ficar abaixo de 30 %, ou se, no contrafactual tudo-migrado medido por digest, algum digest de entidade migrada sobreviver em `fontes-legadas`. A reentrega 2 (`sub-wf1210-18`) declara critério 2 passado (32 para 0) e critério 1 disparado (26,7 %), e não se promove a `falhou`. Reproduzi com os meus olhos, `git_head` 66d70a7d3686 (`git rev-parse HEAD`):

- `node medir-dedup-t155.js` (em `outbox/codigo/`): `reducao_pct` 26,7, `limiar_exigido_pct` 30, `passou` false; chunks brutos 37.318, após dedup 27.368; atribuível só a linhagens 24,1 %, `passaria_so_com_a_parte_atribuivel_a_linhagens` false; `entidades_em_fase_migrada_hoje` 0.
- `node snippet-rc-t-155-r2.js` imprime 0; com a declaração antiga (`git show HEAD:.../indexar-corpus.js`, passada como argumento) imprime 32. Controle positivo reencontra o 32 de RC-T-155-r2, então o 0 não é instrumento cego.

Diferença para o resultado.md: 37.318 chunks brutos contra 37.310 (outros labs mexeram no corpus entre a entrega e a revisão); 26,7 % igual.

## Achados

1. **menor.** O critério 1 dispara e a tarefa morre por ele. A causa dada em S.4 (denominador cresce por obra de outros labs) é plausível e não exonera: reinterpretar o critério depois de ver o resultado é vedado (papel §10), e mesmo a fração só de linhagens (24,1 %) fica abaixo de 30 %. Conserto: transição `em_revisao -> falhou --por-criterio-de-morte`. A pergunta sobre qual grandeza deve governar é do diretor e foi registrada como OP-1095.
2. **menor.** O critério 2 passa por vacuidade quanto ao ramo `research` (0 entidades em fase migrada); o resultado.md já declara isto. Nada a consertar nesta entrega.

## Explicação rival

O 0 do critério 2 poderia vir de instrumento que não lê o corpus: excluída pelo controle positivo (32 com a declaração antiga, mesmo script). A queda de 30,5 % para 26,7 % poderia ser defeito do dedup: o resultado.md mostra a declaração antiga com rótulo canônico dando 26,65 %; não refiz essa comparação, leio-a como declarada.

## O que não caiu

O achado bloqueante de RC-T-155-r2 (32 digests de SRC-BRAIN-REGISTRY sobrevivendo em fontes-legadas) caiu: 32 para 0 reproduzido por mim. Os números de decisões (7.996) e entidades migradas (0) reproduzem.

## Oportunidades

OP-1095 (grandeza que governa o critério 1), criada nesta ordem a partir da proposta 4 de T-155. A proposta 3 (instrumento lia raiz inexistente e devolvia número errado sem erro) foi recusada como nova OP por caber em OP-1082; evidência a anexar lá pelo planejador.
