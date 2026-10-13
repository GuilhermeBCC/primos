---
id: OP-913
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-239 proposta 4 (RC-T-239)
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# OP-913 — Nota datada de errata nos documentos cujo a_p vem de compute_ap_fast com a guarda -c[0] (resultados_m2_ec 05-14, 05-16, logdetrend 05-17 e saidas de T-087, T-089, T-090, T-093, T-094, T-096, T-097, T-104)

## Oportunidade

Anotar com nota datada (sem reescrever o registro historico) que os documentos de resultado e as saidas de T-087, T-089, T-090, T-093, T-094, T-096, T-097 e T-104 foram produzidos por um a_p que erra em 290 de 1609 primos (T-239), para que `theta_EC = 0.894` e `mu = 0.12652340` nao sejam lidos como medida do problema.

## Por que vale

RES-T-239 / RC-T-239 A3: o nivel de tarefa/documento esta confirmado (T-087 rodou o programa a 10^9 e obteve theta_lin 0.8938). Sem a nota, quem le o numero toma por medida da conjectura o que e efeito da guarda. A linha C-013 de REGISTRY.md ja consta retratada por outro motivo; a nota nao a altera. Nao e retratacao.

## Custo estimado

Baixo: uma nota por documento (AGENTS.md 2.4: registro historico se clarifica com nota). Cuidado: o numero 74 de T-239 e majorante por regra de pasta; a lista a anotar vem do nivel de tarefa/documento.

## Critério de morte

Falha se a re-medicao de T-245 (theta e mu com o sucessor a 10^7 e 10^8) mostrar theta_lin dentro de 0,01 do original e mu(v2)/mu(original) > 0,5: entao a guarda nao move o drift e a nota seria enganosa.

## Busca de duplicata

grep -l -E errata e grep -l -E compute_ap_fast em research/oportunidades/OP-*.md (GNU grep do Git Bash, sem -i -F; nao medi denominador nem controle positivo alem de OP-899 aparecer): relacionadas OP-899 (origem), OP-152 e OP-288 (outros usos de 0 como sentinela), OP-326 (nota de detrend em resultados_m2_ec_2026-05-14); nenhuma OP de nota de errata por a_p. Duplicata nao encontrada.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
