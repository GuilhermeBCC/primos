---
id: research.historico.oportunidades-op-181-gate-de-base-composta-que-calcula-v-b-como-min-sobre-fatores
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-181-gate-de-base-composta-que-calcula-v-b-como-min-sobre-fatores.md
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Histórico — OP-181-gate-de-base-composta-que-calcula-v-b-como-min-sobre-fatores.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-18 | sistema | T-065 | criacao | achado em T-065: gate de base composta que calcula v_b como min sobre fatores via contagem de carries perde o controle positivo: em base prima as duas colunas viram a mesma conta e concordarem nao mede nada, e nada no output acusa | 9bf34e00f84e |
| 2 | 2026-08-18 | revisor-critico | T-065 | extensao | corpo preenchido por agente-2 (revisor-critico) no mesmo ato do parecer RC-T-065: oportunidade, por que vale, custo, criterio de morte e busca de duplicata | 2dee9caa96ae |
| 3 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Fila de tarefas no teto (vagas=-10): defeito de controle positivo degenerado no gate e falseavel e de baixo custo, mas sem vaga nesta rodada. | 3ae8b80a71ca |
| 4 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Conserto ja existia no proprio artefato: coluna_aritmetica_real() em research/tarefas/T-065/outbox/contagem-carries.py (chamada a partir de main(), nao codigo morto) computa T por fatoracao real de C(n,k) para p em {7,11,13} -- exatamente o controle por fatoracao real que a OP pede. Reproduzido hoje do zero: 0 divergencias em 6.266.702 coeficientes fatorados de fato, ~6s. T-067 ja estendeu o mesmo controle a p=13 m=4 e p=17,19, tambem 0 divergencias. Fechamento documentado em research/tarefas/T-065/outbox/resultado.md secao 7.2, que antes descrevia isso como 'proposto, nao feito' quando ja estava implementado no mesmo arquivo. Risco estrutural (min-sobre-fatores colapsa em base prima) confirmado real, mas o controle independente ja existe e ja rodou sem achar divergencia. | c45db2d082ea |
| 5 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | 90e373c2940a |
