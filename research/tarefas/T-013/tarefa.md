---
id: T-013
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-013
estado_operacional: resultado_entregue
papel: agente-cientifico
criado_em: 2026-08-12T03:18:31.757Z
atualizado_em: 2026-08-12T03:46:24.971Z
---

# T-013 — Fazer o detector de tautologia declarar nao-aplicabilidade em vez de veredito silencioso

## Objetivo

Resolver OP-004 pela saida minima honesta. detector_tautologia_polinomial.js tem auto-teste de ground truth com abort, mas nunca avalia p composto — e para familias em que u e T5 nao estao definidos fora dos primos, avaliar em composto exige antes uma extensao declarada do dominio.

## Instrucoes

NAO implementar avaliacao em p composto para familias cujo dominio nao esteja definido: produziria um gate que sempre falha, pior que nao ter gate. Entrega: o detector passa a classificar cada familia em 'teste direto aplicavel' ou 'nao aplicavel, dominio nao definido fora dos primos', e a saida diz qual foi. Onde o teste for aplicavel, executa-lo de fato. Criterio de aceitacao: nenhuma familia sai do detector com veredito sem que a saida declare em qual dos dois regimes ele foi produzido. Veredito silencioso e a falha que esta tarefa existe para eliminar.
