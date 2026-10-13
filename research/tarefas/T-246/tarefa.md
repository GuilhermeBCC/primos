---
id: T-246
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-246
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: qualquer divergencia contra a forca bruta nos 1609 primos, ou chamada de forca bruta por `p` dentro da funcao; duas tentativas (teste na torcao quadratica; teste do grupo pelo intervalo de Hasse e o expoente) antes de pivotar
criado_em: 2026-10-13T15:45:59.901Z
atualizado_em: 2026-10-13T15:58:27.799Z
---

# T-246 — terceira tentativa de compute_ap sem ambiguidade de candidato (p=13 e p=181)

## Objetivo

uma funcao `compute_ap_fast_v3` que devolva o `a_p` da curva `y^2=x^3+7` igual a forca bruta nos 1609 primos `p = 1 mod 3`, `13 <= p < 30000`, sem contar pontos por forca bruta, resolvendo os dois casos em que a ordem do grupo dos candidatos compartilha divisor com a do grupo verdadeiro (p=13: N=7 contra 21; p=181: N=208 contra 156, mdc 52)

## Instrucoes

Proposta pelo executor de T-239, confirmada por critico-T239-s1. Motivo declarado: a tentativa 2 de T-239 (guarda corrigida, cornacchia_v2, desambiguacao por ate 24 pontos) deixou 2 de 1609 devolvendo 0, e o criterio de morte pre-registrado dispara CRITERIO DE MORTE: qualquer divergencia contra a forca bruta nos 1609 primos, ou chamada de forca bruta por `p` dentro da funcao; duas tentativas (teste na torcao quadratica; teste do grupo pelo intervalo de Hasse e o expoente) antes de pivotar NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
