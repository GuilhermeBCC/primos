---
id: OP-1043
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-318 (OP-1040), parecer RC-T-318 achados 1 e 5, ator sub-orq-ab
criado_em: 2026-11-30
atualizado_em: 2026-11-30
---

# OP-1043 — o piso do laco de quorum e 6 edicoes: esvaziar o corpo das rotas A e B de T-196 com return passa na catraca e no gate TAP (caso QZ)

## Oportunidade

Depois de T-318, esvaziar o corpo das rotas A e B de T-196 com `return;` na primeira linha, mantendo nome, declaracao e as duas listas, passa na catraca (`conferir` exit 0), no gate TAP (`PASSOU: 29`) e em `concluida` (`concluida_exit 0`) com 1 linhagem, em 6 edicoes coordenadas em 3 arquivos (neutralizar `exigirQuorumNivel3`, corpo da rota A, corpo da rota B, `CORPOS_DIGESTOS`, `CORPOS_SHA256`, espelho no teste). Medido pelo sub-orq-aa como caso QZ em `research/revisoes/RC-T-318-t-318-sustenta-qi-recusado-a-contagem-do-laco-que-sobra-sube.md`, achado 1. O piso do laco caiu de 7 (QI de T-317) para 6; o gate le o resultado do teste, nao a asserção.

## Por que vale

Sem portador proprio o limite fica so em prosa, que foi o defeito de origem de OP-1040. O resultado de T-318 §5 dizia que o laco cresceu; o parecer mediu que o piso caiu. Um gate que le o TAP mas aceita teste de nome intacto com corpo vazio nao distingue teste que roda de teste que prova.

## Custo estimado

Medir: reexecutar o caso QZ com o experimento `research/tarefas/T-318/outbox/codigo/exp-quorum-e-laco-t318.js` mais um caso (minutos). Conserto possivel: exigir no TAP/estatica que cada teste da lista contenha ao menos uma asserção (contagem de `assert` no corpo) e digesto do corpo das rotas; o custo e falso positivo em teste legitimo. O que torna caro: so revisor de merito ou a independencia de rotulos (DEC-014, OP-1034, OP-1037) fecha o laco de reescrita total, e codigo no mesmo repositorio nao.

## Critério de morte

Morre se uma tarefa de conserto fizer o caso QZ sair RECUSADO por catraca, gate TAP ou `concluida` mantendo Q0 aceito, LC e QC recusados e as 35 ancoras de pe, ou se a medicao mostrar que o piso do laco com o conserto e maior que 6 edicoes em 3 arquivos. Morre tambem se o dono ou o fluxo decidir por escrito que o limite de reescrita total e aceito e a 3-linhagens basta.

## Busca de duplicata

`grep -a -l -E "esvazi|QZ|node -e 0" research/oportunidades/*.md` (grep do ambiente, sem -i e sem -F; motor GNU grep do Git Bash, versao nao conferida; denominador nao contado): 8 arquivos, todos de assuntos que nao sao quorum (OP-438, 453, 486, 564, 565, 617, 652, 685), e OP-1041 carrega so o TAP em `concluida`. Controle positivo nao rodado nesta varredura; a ausencia de duplicata e leitura, nao afirmacao sustentada pela §2.10.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
