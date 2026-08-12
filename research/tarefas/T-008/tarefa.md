---
id: T-008
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-008
estado_operacional: resultado_entregue
papel: agente-cientifico
criado_em: 2026-08-12T03:18:31.581Z
atualizado_em: 2026-08-12T03:46:24.420Z
---

# T-008 — Reescrever C-043 para o que os 10 pontos sustentam, e corrigir a conclusao da auditoria

## Objetivo

Fechar o parecer bloqueante RC-C-043. O claim afirma R_crivo = -0.034; o numero e o limite do ajuste de 10 pontos (+0.034148) com o sinal trocado. O ajuste defensavel, sem o outlier x=10^9, da -0.028887 com RMSE 30x melhor.

## Instrucoes

Parecer: research/revisoes/RC-C-043-o-numero-nao-se-sustenta-mas-a-auditoria-que-o-contesta-tamb.md (secao 'Menor conserto' traz a redacao proposta). Artefato: obsidian/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp. Duas entregas: (1) proposta de redacao do enunciado condicionada a exclusao declarada de x=10^9, com rigor R2 justificado; (2) correcao da linha de conclusao da auditoria, que hoje afirma 'AMBOS contradizem' quando so o ajuste de 10 pontos contradiz — este e o OP-015. NAO retratar: o sinal negativo sobrevive aos dados, e retratacao afirmaria que o enunciado caiu. Criterio de aceitacao: os dois ajustes reproduzidos de forma independente do C++, com RMSE reportado, e o criterio de exclusao do outlier declarado ANTES do reajuste.
