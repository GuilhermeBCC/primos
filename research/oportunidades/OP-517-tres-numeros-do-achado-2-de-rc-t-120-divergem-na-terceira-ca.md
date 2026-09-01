---
id: OP-517
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-122
papel_alvo: revisor-critico
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-517 — tres numeros do achado 2 de RC-T-120 divergem na terceira casa da medicao independente de T-122

## Oportunidade

As tres CONTAGENS do achado 2 de `RC-T-120` reproduzem exatas sob medicao independente (`1`, `3` e `12` pares de 50 abaixo de `0,21%`, `2,98%` e `20,5%`), mas tres VALORES divergem na terceira casa decimal: `S2` sob `A` - publicado `1,320%`, medido `1,321%`; `S5` sob `Q` - publicado `1,341%`, medido `1,339%`; e o topo da faixa dos outros 47 - publicado `99,6%`, medido `99,517%` (`S17` sob `A`).


## Por que vale

Ganho concreto: `RC-T-120` esta ABERTA e sera lida por quem consertar `RES-T-120`; tres numeros errados no ultimo digito viram tres numeros errados no conserto, e o terceiro arredonda para o lado errado (`99,517%` nao e `99,6%`).

O que se perde ao nao fazer: o proximo replay reproduz a medicao, acha `1,321%` onde o parecer diz `1,320%`, e gasta uma rodada decidindo qual dos dois esta certo.

A leitura qualitativa do achado **nao cai**: `S2` sob `A` continua com margem MENOR que a de `S5` sob `Q`, que trocou (`1,321% < 1,339%`), que e o ponto retorico do achado.


## Custo estimado

Muito baixo. Tres numeros num parecer aberto, contra `medicao.txt` secoes 9.1 e 9.3 de `T-122`, que ja estao congeladas.


## Critério de morte

Se a re-execucao do instrumento de `RC-T-120` (e nao o de `T-122`) reproduzir `1,320%`, `1,341%` e `99,6%`, entao a divergencia e do instrumento novo e nao do parecer, o parecer fica como esta, e a tarefa derivada **falha**.


## Busca de duplicata

Nenhuma oportunidade aberta cita margens de `RC-T-120`. **Conflito de ator declarado:** `RC-T-120` foi escrito por `agente-1`, que tambem montou e executou `T-122`; o executor registrou a divergencia contra si mesmo, e o pre-registro de `T-122` (`P-MARG`, sha256 congelado antes do primeiro numero) fixou que em divergencia o errado seria o parecer. Origem: proposta 3 de `PROP-T-122`, confirmada por `agente-2` em 2026-08-31.


## Decisão

**Aceita em 2026-09-01, parcialmente mitigada.** Reconferi os tres numeros direto em
`research/tarefas/T-122/outbox/tabelas/medicao.txt` (linhas 192-193, 233, 263): confirmo
`S2/A = 1,321%`, `S5/Q = 1,339%` e `S17/A = 99,517%`, batendo com o medido nesta oportunidade e
divergindo de `1,320%`/`1,341%`/`99,6%` publicados em `RC-T-120`. Corrigi os tres numeros em
`OP-505`, que e onde a propagacao para o resto da linhagem de fato acontecia (historico
registrado la). O alvo primario — reescrever `RC-T-120` achado 2, um parecer do papel
`revisor-critico` — permanece fora do meu alcance: nao e escrita de quem executa fila de
oportunidades sobre o parecer de outro papel. Fica para o `revisor-critico` aplicar a correcao
de tres digitos no proprio parecer.
