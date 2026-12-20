---
id: OP-1095
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-155
papel_alvo: diretor
criado_em: 2026-12-20
atualizado_em: 2026-12-20
---

# OP-1095 — o criterio de morte 1 de T-155 (reducao >= 30 %) compara uma razao cujo denominador cresce por causa de outros labs: de f9451893 a 66d70a7d os chunks brutos foram de 31308 a 37310 e os removidos de 9557 a 9944, e a reducao caiu de 30,5 % a 26,7 % sem mudar o dedup; falta declarar qual grandeza governa

## Oportunidade

Declarar qual grandeza governa o critério de morte 1 de T-155 (contagem de chunks removidos em grupos que tocam linhagens, fração só do conjunto linhagens+fontes-legadas, ou a razão bruta), porque a razão bruta caiu de 30,5 % para 26,7 % sem mudança no dedup. Medido por mim em 66d70a7d: 26,7 % bruta e 24,1 % só linhagens (`node medir-dedup-t155.js`, `research/tarefas/T-155/outbox/codigo/`); 31308 a 37310 e 9557 a 9944 são da proposta do executor, não remedidos.

## Por que vale

Critério com denominador que outros labs movem dispara ou passa por crescimento do corpus, não por mérito do conserto. Sem a escolha, qualquer nova tarefa de dedup herda o defeito.

## Custo estimado

Baixo: decisão do diretor e uma linha de critério.

## Critério de morte

Falha se a grandeza escolhida, medida em dois commits distantes sem mudar o dedup, variar mais de 1 ponto percentual.

## Busca de duplicata

`grep -l -i -E "denominador|reducao.*30" research/oportunidades/OP-*.md` cruzado com T-155 não achou OP sobre o critério 1; OP-845 e OP-738 tratam de sobrevivente e índice, não da grandeza. Busca por leitura de lista, sem controle positivo.

## Decisão

<!-- preenchido pelo planejador -->
