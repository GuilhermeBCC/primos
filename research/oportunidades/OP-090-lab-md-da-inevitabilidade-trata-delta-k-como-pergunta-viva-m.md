---
id: OP-090
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: levantamento de estado dos labs, 2026-08-15
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-090 — lab.md da inevitabilidade trata delta_k como pergunta viva mas estado.md arquivou a linha em 2026-08-03 como ganho

## Oportunidade

`research/labs/inevitabilidade-estrutural-primos-ramsey/lab.md:20` (objeto formulado por
T-034 em 14/ago) apresenta `δ_k(n)` como pergunta viva, com fonte em `LOG_HISTORICO.md`;
mas `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/estado.md:13`
(2026-08-05) diz que **a linha H5/δ_k foi arquivada em 2026-08-03 como ganho** (negativo
limpo) e que a próxima ação é "formalizar H1/H2/H4 ou encerrar o lab — não há terceira
opção". Duas fontes divergem sobre o mesmo fato e nada as compara — e `LOG_HISTORICO.md`
é o arquivo de estados **superados** que o próprio lab manda não ler no ciclo normal.

## Por que vale

Se a divergência ficar, a esteira aceita tarefa sobre pergunta morta — o desperdício exato
que os 18 cancelamentos de OP-041 já custaram uma vez. E T-034 está em
`resultado_entregue`: o achado chega a tempo de o revisor da entrega usá-lo.

## Custo estimado

Pequeno: reformular o objeto do lab a partir de `estado.md` (H1/H2/H4, ou proposta de
encerramento), com histórico.

## Critério de morte

Comparadas as duas fontes, o objeto reformulado ainda citar `δ_k` como pergunta viva; ou
existir documento pós-2026-08-03 que reabra `δ_k` — nesse caso o defeito não existe e a OP
se recusa com esse motivo.

## Busca de duplicata

Buscado "delta", "inevitabilidade", "H5" na fila e em `research/oportunidades/`: nenhuma
OP trata da divergência. `δ_∞(3)≈0,9293` (Exp07) confere em
`obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp07_beta_model_core_resultado.md:25`
— o número é real; o que está em disputa é a linha estar viva ou arquivada.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
