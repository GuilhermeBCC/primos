---
id: OP-915
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: RC-T-239 achado A2
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# OP-915 — m2_ec_psiE.cpp:133 tem a mesma guarda -c[0] de m2_ec_fast.cpp:122 (grep -E com espacos); linhas S1/psi_E/S3 de resultados_m2_ec_2026-05-16 (5,76M primos) tem o mesmo defeito por leitura estatica

## Oportunidade

m2_ec_psiE.cpp tem na linha 133 a mesma guarda `c[i]==c[0]||c[i]==-c[0]` de m2_ec_fast.cpp:122 (grafia com espacos), logo as linhas S1/psi_E/S3 de resultados_m2_ec_2026-05-16.md (5,76M primos, 10^8) passam de indeterminado a afetado por leitura estatica, com o efeito numerico em a_p nao medido.

## Por que vale

RC-T-239 A2: T-239 classificou psiE como indeterminado porque o fonte nao estava no bundle; ele esta em fontes-legadas/ e basta um grep -E com espacos opcionais (m2_ec_fast.cpp:122 e m2_ec_psiE.cpp:133; m2_ec_detrended.cpp nao tem). Muda a leitura da proposta 3 de T-239 (T-247).

## Custo estimado

Nulo para o registro; medir o efeito e T-247.

## Critério de morte

Falha se T-247 mostrar compute_ap_fast de psiE acertando 1609 de 1609 (guarda presente, mas c[] ou o ponto P compensa).

## Busca de duplicata

grep -n -E 'c\[i\] *== *c\[0\] *\|\| *c\[i\] *== *-c\[0\]' em fontes-legadas/.../codigo/*.cpp (3 arquivos; controle positivo: m2_ec_fast.cpp:122): so fast e psiE. Nenhuma OP anterior registra a linha 133.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
