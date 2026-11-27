---
id: OP-1000
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: T-299 (RC-T-299)
papel_alvo: agente-cientifico
criado_em: 2026-11-24
atualizado_em: 2026-11-27
---

# OP-1000 — Demonstrar ou refutar que ln A_n/sqrt(2n) de C-091 (fatoracao bipartida de binom(2n,n)) e a quantidade C(N) de P-007 para theta=1/2

## Oportunidade

Para N = 2n, o log da parte A_n da fatoracao bipartida de binom(2n,n) de C-091, dividido por sqrt(2n), e a mesma quantidade C(N) = N^(-1/2) Sum_{p<=sqrt N} v_p ln p de P-007, ou difere dela por termo que nao e o(1).

## Por que vale

PROVA-T-299 secao 6 item 5 entrega o valor 1,1048986 para theta=(1/2,1/2) mas declara nao demonstrar a identidade de quantidades com C-091, que o dossie legado declara 'reconciliado com P-007 (mesma quantidade)' sem prova. Sem isso a forma fechada nao e fonte analitica de C-091 por demonstracao, so por coincidencia de valor. Nao e OP-982 (defeito do 1/2 no enunciado de C-091). Fonte: RC-T-299 e research/tarefas/T-299/outbox/prova.md secao 6.

## Custo estimado

Baixo a medio: definir A_n e B_n a partir do script legado 06_central_binomial_factorization.py referido em C-091 e comparar termo a termo com a soma sobre p<=sqrt(2n); a numerica legada de C-091 (1,14 em n<=3M) converge devagar.

## Critério de morte

Morre se, na definicao de A_n de C-091 lida no script legado, ln A_n e Sum_{p<=sqrt(2n)} v_p ln p exatamente (a identidade e definicional e vira nota); ou se a diferenca ln A_n - sqrt(2n) C(2n) crescer como constante vezes sqrt(2n) (as quantidades diferem e a reconciliacao de C-091 deixa de valer).

## Busca de duplicata

grep -l -E "mesma quantidade|C-091" research/oportunidades/*.md (GNU grep 3.0) acha OP-012, OP-058, OP-074, OP-119, OP-359, OP-365, OP-672, OP-724, OP-981, OP-982, OP-984, OP-993; nenhuma pede a identidade A_n <-> C(N); OP-982 trata do 1/2 em C-091 e OP-058 do C_k. Controle positivo: OP-982 e OP-981 aparecem na lista.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
