---
id: OP-297
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-084 (parecer RC de agente-3; proposta 2 do executor agente-2)
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-084/bundle/arquivos/legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md@26ed0e49ac92
atualizado_em: 2026-08-31
---

# OP-297 — as linhas :30 e :61 do documento base de C-012 pareiam theta_raw 0.918 com theta_detrended 0.894 como par de uma medicao so, e sao de programas e escalas diferentes

## Oportunidade

`resultados_m2_ec_2026-05-16.md:30` escreve "Observado: theta ~ 0.918 (raw), 0.894 (detrended)" e
`:61` repete "theta_raw = 0.918, theta_linear = 0.894", as duas grafias apresentando um par
raw/detrended da **mesma** quantidade e da **mesma** corrida. Medido pelo cruzamento de `T-084`,
`0.918` e o theta de `Sigma a_p/sqrt(p)` da linha `:12`, escala do cabecalho `:4` ("5.76M primos ate
10^8"), produtor `m2_ec_psiE.cpp`; `0.894` e o theta detrended da linha `:47`, escala `50.8M` =
pi(10^9), produtor `m2_ec_fast.cpp`. Nenhum dos dois programas produziu os dois numeros, e
`m2_ec_psiE.cpp` sequer detrenda — `grep -ic "detrend|drift|mu"` devolve **0** no fonte congelado
dele, reconferido pelo revisor fora do instrumento da tarefa.

## Por que vale

A razao `0.918 -> 0.894` e lida como **o efeito do detrending**, e e o que a secao `:25-31` do
documento usa para argumentar que o excesso sobre theta = 0.5 vem do drift secular. Medido, ha uma
decada de escala entre os dois numeros e eles vem de programas diferentes: a diferenca que o
documento atribui ao detrend contem a diferenca de escala inteira, nao separada. O documento ja
carrega o par correto e do mesmo programa na linha `:41` — "reduzindo theta de 1.10 -> 0.894" —, com
`1.10` e `0.894` ambos na linha `:47`; se `:30` fosse um par de corrida, `:41` seria redundante.
O que se perde ao nao consertar: `C-012` esta retratado por `R-09`, mas o documento base continua
sendo lido como diagnostico ("PARCIAL COM DIAGNOSTICO COMPLETO", `:56`), e o diagnostico repousa
sobre um par que nenhuma corrida produziu.

## Custo estimado

Baixo. Correcao textual em duas linhas do documento base, ou uma nota de erratum ao lado delas.
Nao exige recomputar nenhum theta. O que a encarece e a decisao de quem pode escrever no documento
base de um claim retratado — o alvo esta em `legacy/brain/`, e `obsidian/` e proibido para todo papel.

## Critério de morte

Morre se alguma corrida registrada no corpus tiver produzido `0.918` e `0.894` na mesma execucao —
o que exigiria um programa que acumule `Sigma a_p/sqrt(p)` **e** detrende **e** rode a 10^8; medido,
`m2_ec_psiE.cpp` (10^8, argv) nao detrenda e `m2_ec_fast.cpp` (10^9, fixo) e de outra decada.
Morre tambem se `:30` ou `:61` declararem em algum ponto que os dois numeros sao de escalas
diferentes. Morre ainda se `:12` deixar de trazer `0.918` ou `:47` deixar de trazer `0.894`.

## Busca de duplicata

Rodada pelo revisor critico de `T-084` (`agente-3`); o executor nao pode roda-la porque
`research/oportunidades/` nao entrou no bundle:

```
grep -l "0\.918\|0\.894\|resultados_m2_ec_2026-05-16" research/oportunidades/*.md
  -> OP-033, OP-038, OP-053, OP-057, OP-120, OP-136, OP-138, OP-151,
     OP-156, OP-201, OP-287, OP-293  (e .log de algumas)
```

Nenhuma e duplicata. As doze se dividem em tres grupos: (a) a coerencia do REGISTRY sobre `C-013` e
sua retratacao (`OP-033`, `OP-053`, `OP-057`, `OP-136`, `OP-156`, `OP-201`); (b) defeitos de
ferramenta que citam o documento so como exemplo (`OP-038`, `OP-120`, `OP-138`); (c) o corpus de
curvas elipticas por outro objeto — `OP-151` mede a montagem que nao congelou os produtores,
`OP-287` mede `formula_4p.js`, `OP-293` mede o escopo da clausula 2 do criterio de morte de `T-084`.
Nenhuma mede o pareamento de `:30`/`:61`.

## Decisão

**aceita.** Conferido em 2026-08-31: as linhas 30 e 61 de
`fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md`
continuam pareando `0.918` (raw) com `0.894` (detrended) como se fossem a mesma corrida. O
alvo do conserto é o documento base em si, dentro de `fontes-legadas/`, e a própria
oportunidade já identifica o bloqueio: "o alvo está em `legacy/brain/`... escrever em
`legacy/` é proibido a todo papel" — reserva de `PAPEIS.md` §7 ao dono. Não há cópia editável
em `research/`. Nada foi tocado.
