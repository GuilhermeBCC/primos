---
id: OP-720
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: recusada
origem: RC-T-175-r2 (agente-2, revisor-critico)
papel_alvo: agente-cientifico
criado_em: 2026-09-10
atualizado_em: 2026-09-23
---

# OP-720 — T-182: #E(F_p) exato de y^2 = x^3 + 7 nos mesmos 664579 primos nao reproduz os numeros de 15/mai (excesso da Fase 2 1.485/0.513, nenhum q ate 199 com as fracoes 0.2246 e 0.1629 da linha k=1), entao o criterio de morte de T-182 so passa se o programa errar a curva

## Oportunidade

Quando `T-182` reexecutar `np_cm_transition.cpp`, a saída bate com a contagem exata de
`#E(F_p)` de `y² = x³ + 7` (tabela em `RC-T-175-r2`) ou com a saída de 15/mai? As duas não batem
entre si, então no máximo uma delas sai de um programa correto.

## Por que vale

O critério de morte de `T-182` diz que ela falha se a reexecução não reproduzir o excesso da
Fase 2, `1.40` e `0.60 ± 0.02`. `RC-T-175-r2` calculou `#E(F_p)` exato para os 664.579 primos
até 10⁷ (conferido contra força bruta em 3.242 primos) e mediu:

- excesso médio por classe `1.485` e `0.513` com `f_pred = 1/(q−1)`, ou `1.522` e `0.529` com
  `f_pred = 1/q` — não `1.40` e `0.60`;
- nenhum `q ≤ 199` com as frações `0.2246` e `0.1629` da linha `k = 1` da Fase 3 (os mais
  próximos: `q = 7` com `0.2360`, `q = 5` com `0.1456`);
- supondo `q₁…qₖ` os `k` menores de cada classe, as nove células não-nulas da Fase 3 diferem, e
  o padrão de zeros (`K_crit` `5/4`) bate.

Então um programa **correto** sobre a curva **falha** no critério de `T-182`, e um que passa está
errado sobre ela. Nos dois casos o critério não devolve evidência a `C-020`. O que devolve é
comparar a reexecução com a contagem exata. Perde-se, ao não fazer, o risco inverso: `T-182`
"passar" reproduzindo um erro, e o dossiê de `C-020` voltar a citar números que a curva não dá.

A mesma conta muda a premissa de `OP-719`: em `k ≥ 4` um `q` não-ressonante só divide `N_p` de
primo split junto com `q²`, e o quadrado passa do teto de Hasse; o `K_crit` não-ressonante muda
com `B` em degraus determinados pelos inertes `p ≡ −1 (mod ∏q)`, não por flutuação amostral.

## Custo estimado

Baixo. O script está inteiro em
[[research/revisoes/RC-T-175-r2-a-reentrega-aplica-os-quatro-achados-de-rc-t-175-mas-a-saida.md]],
seção *Contrato e execução*, e roda em cerca de 2 a 3 minutos em Node. Dentro de `T-182`, é ler
duas tabelas lado a lado. Fica caro só se `T-182` fechar antes, e aí vira tarefa própria.

## Critério de morte

Esta oportunidade cai se a reexecução de `np_cm_transition.cpp` der, para `y² = x³ + 7` e
`p ≤ 10⁷`, as frações da contagem exata de `RC-T-175-r2` (linha `k = 1`: `0.2360` e `0.1456`,
dentro de uma unidade na quarta casa), porque então o programa está certo e a saída de maio não é
dele; ou se o fonte mostrar que as Fases 2 e 3 medem outra quantidade que não `q | #E(F_p)` sobre
os 664.579 primos, e essa quantidade, calculada de forma independente, der os números de maio.

## Busca de duplicata

Busquei nos nomes de `research/oportunidades/` por `t-182`, `np-cm`, `k-crit`, `c-020`, `e-f-p` e
`hasse`. Apareceram `OP-007`, `OP-018`, `OP-627` e `OP-661`, que tratam de estado, validador e
parecer bloqueante de `C-020`, não do que o programa mede; e `OP-719`, da mesma origem, que
pergunta se `K_crit` depende de `B` — outra pergunta, contra a saída de maio, não contra a curva.
Nenhuma duplicata.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: duplicata de `OP-724`.** As duas afirmam que o critério de morte de `T-182` só passa se o programa errar a curva, porque a saída de 15/mai não é `#E(F_p)` de `y² = x³ + 7`. `OP-720` (de `RC-T-175-r2`) mede a discrepância; `OP-724` (de `RC-T-175-r3`) nomeia o mecanismo (linha 82) e o conserto, e a morte dela testa as duas coisas. A tabela de contagem exata desta OP é a premissa de `OP-724`, e as duas vão juntas ao julgamento de mérito de `T-182`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
