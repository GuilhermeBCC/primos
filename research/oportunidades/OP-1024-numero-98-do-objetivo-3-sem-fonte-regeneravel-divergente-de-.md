---
id: OP-1024
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-310 (RES-T-310 §5 anomalia 1; confirmada por critico-T310-s1)
criado_em: 2026-11-28
atualizado_em: 2026-11-28
---

# OP-1024 — Numero "~98%" do Objetivo 3 sem fonte regeneravel, divergente de 95,2% (legado) e 95,804% (reconstrucao de T-310)

## Oportunidade

O "~98%" de espaco de busca aniquilado (research/objetivos/OBJETIVOS.md linha 36, Objetivo 3) nao tem script regeneravel no repositorio e diverge dos outros dois numeros que a mesma coisa recebe: 95,2% saltados / 4,8% restantes para M1 = 30030 (fontes-legadas/brain/shared/referencias/fatoracao_hibrida_crt_vs_sieve.md linha 51, prosa) e 95,804% saltados / 4,196% restantes na reconstrucao de T-310 (research/tarefas/T-310/outbox/codigo/custos-fatoracao.js, secao 'auditoria do filtro CRT'; definicao do executor, nao o codigo fatorador_crt_omp.c, ausente de fontes-legadas/). Reproduzi a saida em copia (node custos-fatoracao.js): produto dos primos 30030, saltados 95.804%, densidade 4.196%.

## Por que vale

AGENTS.md 2.4: numero sem fonte regeneravel e nao-verificado. O Objetivo 3 e bloco do dono e cita 98% sem quantidade exata (fracao do espaco? de A mod M1? para qual M1?). Tres valores incompativeis; nenhum reproduz outro. Custo de nao fazer: o numero continua circulando como se fosse medicao.

## Custo estimado

Pequeno: localizar ou reescrever o criterio do filtro CRT (qual M1, qual definicao de 'aniquilado') e gerar a fracao por script. Cara so se o codigo original nao for recuperavel; entao a tarefa vira escolher uma definicao e declara-la.

## Critério de morte

Morre se a definicao de 'aniquilado' usada em OBJETIVOS.md l.36 nao puder ser fixada a partir de fonte declarada (fatorador_crt_omp.c ou documento legado com script), ou se o script regenerar exatamente um dos tres valores sob a definicao encontrada.

## Busca de duplicata

Nao rodei busca de duplicata nesta criacao; origem: T-310, parecer do critico. A fila deve ser conferida pelo planejador.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
