---
id: OP-198
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-049 (proposta 1 do executor agente-1, confirmada por agente-2)
criado_em: 2026-08-19
atualizado_em: 2026-12-10
---

# OP-198 — theta_RAW=1.200 da base de C-013 e o teto exato da grade de find_theta em m2_ec_logdetrend.cpp:261-279, logo nao e medicao e a manchete 1.200 -> 0.547 parte de valor censurado

## Oportunidade

O `theta_RAW = 1.200` publicado em `resultados_m2_ec_logdetrend_2026-05-17.md:10` nao e uma estimativa: e o extremo exato do intervalo que `find_theta` consegue devolver, e o verdadeiro theta_RAW pode ser qualquer valor >= 1.2.

## Por que vale

Medido no fonte congelado do bundle de T-049: `m2_ec_logdetrend.cpp:261` varre `alpha = -0.3 + 1.0*ti/3999.0` com `ti` em `[0,3999]`, logo `alpha` em `[-0.3, 0.7]`; a linha 279 retorna `ba+0.5`, logo `theta` em `[0.2, 1.2]`. O valor publicado para RAW e `1.200` — o maximo atingivel, com quatro casas. O que se perde ao nao fazer: a manchete do documento-base (`linha 18`, *"reduziu theta de 1.200 -> 0.547"*) tem o ponto de partida artefatual, e o mesmo clamp pode estar em qualquer outro numero produzido pela mesma lambda. Reforco independente: o programa anterior `m2_ec_fast.cpp` reportou `theta_EC(raw) = 1.10` (`resultados_m2_ec_2026-05-14.md:8`), interior a grade.

## Custo estimado

Baixo: recompilar o fonte que ja esta no repositorio e reexecutar `find_theta(0)` com a grade alargada. O que a torna cara e o tempo de corrida do experimento original (2218 s = 37 min sobre 50,8M primos ate 10^9).

## Critério de morte

Reexecutar `find_theta(0)` com `alpha` em `[-0.3, 1.5]`. Se `theta_RAW` subir acima de 1.2, era clamp e o defeito e real. Se ficar em `1.200`, era otimo genuino e esta oportunidade morre.

## Busca de duplicata

Buscado por `1.200`, `grade`, `clamp`, `find_theta` e `teto` nas quatro pecas de research congeladas no bundle de T-049 (OP-033, OP-136, OP-156, RC-T-045): so `OP-033` cita a string `1.200`, e apenas para comparar `1.10` contra `1.200` entre documentos, sem identificar o teto da grade. Reconferido pelo revisor: nao ha duplicata.

## Decisão

Conferido em 2026-08-31: o defeito ainda existe. `resultados_m2_ec_logdetrend_2026-05-17.md`
linha 10 ainda publica `RAW ... 1.200` e linha 18 ainda anuncia "reduziu θ de 1.200 → 0.547";
a grade de `find_theta` no fonte correspondente (`m2_ec_detrended.cpp`, a versão hoje presente
em `fontes-legadas/`; a rotulada `m2_ec_logdetrend.cpp` só existe congelada dentro de bundles
de tarefa antigos) varre `alpha` até o mesmo teto que produz `theta` máximo `1.2`. O conserto
descrito no critério de morte (recompilar com grade alargada, `alpha` em `[-0.3, 1.5]`, e
reexecutar `find_theta(0)`) precisaria reescrever tanto o `.cpp` quanto o `.md` de resultados
em `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/` e
`fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/`. Escrita em `fontes-legadas/`
é reservada ao dono por `PAPEIS.md` §7, e o resultado do reexperimento (clamp confirmado ou
ótimo genuíno) não muda essa barreira — o alvo do conserto é o mesmo em qualquer desfecho. Não
rodei o reexperimento porque o custo (~37 min sobre 50,8M primos, conforme a própria OP) só se
justifica se o resultado puder ser gravado, o que hoje não pode. Estado: aceita — bloqueio real,
não falta de tempo.
