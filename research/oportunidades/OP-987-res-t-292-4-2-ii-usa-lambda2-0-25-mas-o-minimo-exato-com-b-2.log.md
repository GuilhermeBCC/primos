---
id: research.historico.oportunidades-op-987-res-t-292-4-2-ii-usa-lambda2-0-25-mas-o-minimo-exato-com-b-2
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-987-res-t-292-4-2-ii-usa-lambda2-0-25-mas-o-minimo-exato-com-b-2.md
criado_em: 2026-11-23
atualizado_em: 2026-11-23
---

# Histórico — OP-987-res-t-292-4-2-ii-usa-lambda2-0-25-mas-o-minimo-exato-com-b-2.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-23 | sistema | T-293 | criacao | achado em T-293: RES-T-292 4.2(ii) usa lambda2=0,25 mas o minimo exato com B=2,001D e 0,24963; RES-T-293 Lema C tem passo Soma 1/a <= 1,1A falso em A=1,5 (1,111A): constantes, sem efeito em expoente | 52ee497b09a1 |
| 2 | 2026-11-23 | revisor-critico | critico-t293, registrado pelo arquiteto | correcao | o critico editou o arquivo depois da ultima entrada de historico sem registrar; esta entrada fecha o digest para o validador | c1bb99b069d5 |
| 3 | 2026-12-09 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md — revisor-integrador-enc-1209-B: (a) node -e 2/2.001**3 -> 0.24962537 (min exato de f'' com B=2,001D; a nota T-294 do lab diz lambda 0,2496 e aponta lambda2=0,25 como deslize), e (cd research/tarefas/T-294/outbox/codigo; node vdc-hipoteses.js) -> 'lambda ... 0.249625 (menor que 0,25 ... a constante 0,25 de RES-T-292 4.2(ii) vale so com B<=2D)'; (b) script proprio do integrador (varredura A=1..40 passo 0,01, soma 1/a sobre pares / A) -> 1.1111 em A=1.5, igual ao RC-T-293 achado 3, e a nota T-293 do lab (grep -n '48,9' forma-fechada-ruido-2026-11-23.md, linha 152) registra 48,9 e nao 48,8; nenhum expoente (11/24, 3/7) muda (criterio de morte nao disparou). Errata fica na nota datada do lab, onde as notas T-288..T-298 aplicam correcoes aos RES imutaveis; artefato produzido por integrador-t293 e integrador-t294 (base cientista-t293/t294), distintos de mim; o passo falso 1,1A so esta detalhado em RC-T-293 achado 3, citado na nota | 21c1904dd680 |
