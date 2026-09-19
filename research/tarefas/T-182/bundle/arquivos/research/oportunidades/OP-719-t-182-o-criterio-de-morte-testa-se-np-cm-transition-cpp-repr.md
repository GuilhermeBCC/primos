---
id: OP-719
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: RC-T-175 (agente-2, revisor-critico)
papel_alvo: agente-cientifico
criado_em: 2026-09-10
atualizado_em: 2026-09-10
---

# OP-719 — T-182: o criterio de morte testa se np_cm_transition.cpp reproduz os numeros de 15/mai, nao se K_crit depende de B; k=6 e impossivel por Hasse para p ate 10^7 nas duas classes e a contagem esperada em k=5 nao-ressonante e menor que 1, entao reproduzir 5/4 ou 4/3 nao separa transicao de exaustao amostral

## Oportunidade

Se `T-182` reexecutar `np_cm_transition.cpp` e medir `K_crit` em várias escalas de B, `K_crit`
fica constante (transição) ou cresce com B (exaustão amostral)?

## Por que vale

`T-182` nasceu da proposta 1 de `T-175`. O critério de morte dela pergunta se o programa
reproduz a Fase 2 (`1.40` e `0.60 ± 0.02`) e um dos dois pares de `K_crit` da saída de 15/mai.
**Passar nesse critério não separa as duas leituras de `K_crit`**, e `RC-T-175` mostrou que a
mais barata não foi excluída:

- produto dos seis menores primos de cada classe: `85.276.009` (ressonantes, até 43) e
  `25.569.445` (não-ressonantes, até 41); pelo limite de Hasse, `N_p ≤ 10.006.325` para
  `p ≤ 10⁷`. O `k = 6` é impossível nas duas classes por tamanho, sem lei nenhuma;
- em `k = 5` não-ressonante, contagem esperada `≈ 0.47` (com a fração de `k = 4` da própria
  saída e densidade heurística `0.5/29`), e `P(0) ≈ 0.62`;
- a saída tem três valores de `K_crit`, e eles estão na ordem que a exaustão prevê:
  `B = 1000 → 3/3`, `B ≥ 5000 → 4/3`, *"Resultado-Chave"* `5/4`.

Comandos e a tabela completa em
[[research/revisoes/RC-T-175-a-transicao-sat-unsat-que-o-dossie-lista-como-apoiada-tem-ex.md]],
achado 1 e *Explicação rival*. Assumi que `q₁…qₖ` são os `k` menores de cada classe; o fonte
decide.

Ganho: a mesma reexecução, rodada em várias escalas de B, decide se o *"SAT→UNSAT"* de `C-020`
existe. Sem isso, `T-182` pode reproduzir `5/4` exatamente e ainda assim não dizer nada sobre a
parte do enunciado que importa.

## Custo estimado

Baixo, se feito dentro de `T-182`: o programa roda em 15 s para `p ≤ 10⁷`, segundo a própria
saída. Rodar 4 ou 5 escalas de B é trocar um parâmetro. O que encarece é só se `T-182` já tiver
fechado sem isso, e aí vira tarefa própria.

## Critério de morte

A leitura de exaustão cai se `K_crit(R)` e `K_crit(N)` ficarem constantes em pelo menos três
escalas de B que cubram duas ordens de grandeza (por exemplo `10⁵`, `10⁶`, `10⁷`), com o mesmo
programa e a mesma definição de `K_crit`. Cai também se o fonte mostrar que `q₁…qₖ` não são os
`k` menores de cada classe e que os produtos usados cabem em `N_p` para todo `k` medido.

## Busca de duplicata

Busquei nos títulos de `research/oportunidades/` por `np_cm_transition`, `K_crit`, `Hasse` e
`T-182`. `T-182` foi criada neste mesmo ato de revisão, e nenhuma oportunidade a cita. As que
citam `C-020` (`OP-007`, `OP-627`, `OP-636`, `OP-661`, `OP-678`) tratam de estado e validador,
não do que o programa mede. Nenhuma duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
