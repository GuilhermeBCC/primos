---
id: OP-914
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-239 proposta 5 (RC-T-239)
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# OP-914 — O defeito da guarda foi sinalizado em T-091 e T-092 (mu 53x, 6589 zeros em 78498) antes de OP-899 e nao encadeou conserto; T-092 7.2 ja lia mu_fast como vies constante

## Oportunidade

O defeito da guarda de compute_ap_fast ja estava medido em T-091 (6589 de 78498 devolvendo 0; mu de m2_ec_fast 53x acima do oraculo) e lido em T-092 7.2 como vies constante, e as tarefas T-093..T-104 seguiram usando o programa sem o consumir.

## Por que vale

Registro: o intervalo entre o sinal (2026-08-21) e o conserto (OP-899, 2026-10) deixou 6 tarefas de theta empilharem em cima do defeito. Perde-se, ao nao registrar, a pergunta de processo: por que um achado de mu 53x em T-091 nao encadeou tarefa de conserto. Fonte: T-091/outbox/propostas.md L22 (conferido com sed -n 22p), T-092/outbox/resultado.md 7.2, RC-T-239 A4.

## Custo estimado

Baixo: leitura de T-091/T-092 propostas e do historico de decisoes sobre elas.

## Critério de morte

Falha se T-091/T-092 propostas mostrarem que o conserto foi proposto e recusado com motivo escrito (entao nao e lacuna de encadeamento, e decisao).

## Busca de duplicata

Varredura de compute_ap_fast em research/oportunidades (grep -l -E) devolve OP-152, OP-155, OP-288, OP-329, OP-806, OP-899: nenhuma registra o intervalo T-091 a OP-899. Sem duplicata nessa varredura.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
