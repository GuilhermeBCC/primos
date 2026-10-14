---
id: OP-934
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-259 proposta 2 (decidida por critico-T259-s1); encaminhada por integrador-T259-s1
criado_em: 2026-10-14
atualizado_em: 2026-10-14
---

# OP-934 — theta de regressao e instrumento fraco contra a soma bruta para o psiE original a 10^7: 2 de 2000 replicas do nulo >= 1.5025 (p 0.0020, z 2.955) enquanto S1 final esta 317.7 desvios de sqrt(sum a_p^2) [tabelas/stats_t259.txt FIX 10^7 theta_psiE; out_nulo.txt S1_FINAL_REAL e sum_a2]; todo 'compativel com o nulo' por theta deve citar tambem o z da soma bruta

## Oportunidade

Registro: a 10^7, o theta de regressao do psiE original (1.5025) tem p bilateral empirico 0.0020 (2 de 2000 replicas FIX >= 1.5025; z 2.955) contra o nulo simetrico, enquanto a soma final S1 do original esta 317.7 desvios de sqrt(sum a_p^2) acima de zero; o theta enxerga muito menos que a soma bruta. Fonte: outbox de T-259, tabelas/stats_t259.txt (linha FIX 10^7 theta_psiE) e tabelas/out_nulo.txt (S1_FINAL_REAL, sum_a2); razao 317.7 calculada por node -p pelo executor (nao recalculada pelo integrador).

## Por que vale

Qualquer conclusao "compativel com o nulo" baseada em theta de uma soma deve vir acompanhada do z da soma bruta; sem isso o theta a 10^7 pode absolver erro grande. Proposta 2 de T-259, decidida por critico-T259-s1; registro, sem decisao de valor aqui.

## Custo estimado

Nenhum (registro).

## Critério de morte

Nao aplicavel a registro.

## Busca de duplicata

Motor: node ferramentas/oportunidades.js listar (932 linhas) filtrado por "theta|soma bruta|317|T-259": so OP-317 e OP-321 casaram, por "317" em outro assunto (controle positivo: ambas apareceram, o filtro leu). Nenhuma duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
