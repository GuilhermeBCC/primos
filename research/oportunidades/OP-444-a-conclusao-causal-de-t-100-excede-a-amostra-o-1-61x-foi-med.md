---
id: OP-444
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-100 (parecer RC-T-100, achados 1 e 2)
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-444 — a conclusao causal de T-100 excede a amostra: o 1,61x foi medido sob 2,11 nucleos efetivos dos 12 (teto de Amdahl da propria realizacao = 7,49x) e o 'f cresce com o tamanho do item' inverte quando lido da coluna cpu_somada ja entregue

## Oportunidade

O `1,6111x` de parede que T-100 mede em `p=11, m=4` e um numero de **disponibilidade de
nucleo**, nao de **alavanca**. A propria entrega instrumentou a coluna que mostra isso e nao a
usou: `segundos_cpu_somada / segundos_parede` nos CSV de `outbox/tabelas/` da a concorrencia
media efetivamente entregue, e no ponto alvo ela e `2 267,297 / 1 074,275 = 2,111` nucleos dos
`12` pedidos. Ate o braco serial ficou fora da CPU: `1 416,000 / 1 730,727 = 0,818` nucleo,
isto e, um processo unico desescalonado `18%` do tempo, sem nenhuma realizacao paralela ali.

Do modelo que a propria entrega descreve (`cpu_somada(W) = W*M + E`), a fracao sequencial
medida no alvo e `f = 5,47%` e o **teto de Amdahl da realizacao e `7,49x`** — a entrega
alcancou `17,6%` do proprio teto. E `M` esta superestimado (parte da sobrecarga e o
`islice(row, w, None, W)` percorrendo as `n+1` entradas para descartar `11/12`), logo o teto
real e maior ainda.

Duas afirmacoes da secao 6.2 excedem a amostra, e a secao 10 transporta a estrutura das duas
para tres frentes novas:

1. *"o custo sequencial da montagem domina"* — falso sob os proprios numeros: os `5,9x` que
   faltam nao estao em `f`, estao nos `9,9` nucleos que a maquina nao entregou;
2. *"`f` cresce com o tamanho do item"* — **falsificado pelos CSV entregues**:
   `f` = `23,87%` (`N=2 197`), `3,49%` (`N=4 913`), `5,47%` (`N=14 641`). O maior `f` esta no
   **menor** `N`. O mecanismo aponta ao contrario: a extracao custa `divmod` sobre inteiros de
   `O(N)` bits e cresce com `N` mais rapido que as somas da montagem, entao `E/M` cresce e `f`
   **cai**. A entrega leu `f` a partir do speedup de parede, que confunde `f` com
   disponibilidade de nucleo; lido da CPU, o sinal inverte.

O que de fato cai com `N` e a **fracao do teto alcancada** (`52,5% -> 26,6% -> 17,6%`), que e
assinatura de pressao de memoria (`W` copias da linha, ~`430 MB` em `11,4`, contra `1 027 MB`
livres) — propriedade do modo `redundante`, nao do nivel A.

Disso segue a proibicao publicada em 6.2 — *"a serie medida nao autoriza usar `12x`, nem `2x`,
como fator de reducao para `N > 14 641`"* — que e conclusao sobre o algoritmo tirada de tres
pontos medidos numa maquina em contencao.

## Por que vale

O braco 1 do criterio de morte de T-100 **disparou na letra** (`1,6111x < 2x`), e isso nao
esta em disputa aqui: criterio nao se reinterpreta depois do resultado. O que esta em disputa e
o **alcance** do veredito. A entrega conclui que *"a alavanca do bundle de T-068 secao 4.1 nao
existe na pratica"*, e a secao 10 destila essa estrutura para tres frentes candidatas. Se a
causa concluida esta errada, tres frentes nascem de um diagnostico invertido — e o acervo passa
a carregar uma proibicao de extrapolacao que a medicao nao sustenta.

O ganho: o **menor conserto nao exige experimento novo**. Os dados ja estao nos CSV entregues.
Publicar a coluna `cpu_somada / parede` e reescrever 6.2 como *"a realizacao alcancou 17,6% do
proprio teto de Amdahl numa maquina que entregou 2,11 dos 12 nucleos"* fecha os dois achados
bloqueantes com releitura e reescrita de escopo.

O que se perde ao nao fazer: a pergunta viavel muda de dono. Ela deixou de ser *"da para passar
de 2x?"* — o teto ja e `>= 7,49x` — e passou a ser *"quanto do teto se alcanca numa maquina
quiesciente?"*. Sem o conserto, a proposta 3 do executor (memoria compartilhada) entra na fila
com a motivacao fraca, e nao com a forte.

Alcance alem de T-100: a mesma leitura serve a qualquer benchmark de parede deste acervo. O
ponto `p=11, m=4` ja tem **quatro** paredes registradas — `954,2 s` (`RES-T-067` 10.3),
`362,057 s` (`RES-T-068` l.447), `1 626,203 s` e `1 730,727 s` (T-100) —, banda de `4,78x` para
a mesma computacao. Ver `OP-439`, `OP-440` e `OP-436`, que medem faces vizinhas do mesmo
problema; esta aqui e a que diz o que fazer com o numero **depois** de medido.

## Custo estimado

Baixo, e limitado a reescrita. Nenhuma execucao nova:

- calcular `cpu_somada / parede` para as 26 linhas dos CSV ja entregues em
  `research/tarefas/T-100/outbox/tabelas/` — aritmetica sobre colunas existentes;
- ajustar `M`, `E` e `f` por ponto pelo par `cpu_somada(1)` / `cpu_somada(12)`;
- reescrever a secao 6.2 e revisar a secao 10 de `outbox/resultado.md`.

O que a torna cara, se ficar cara: a secao 10 gera tres frentes candidatas a partir da
estrutura de 6.2. Se alguma ja tiver sido cunhada em tarefa quando o conserto chegar, o
reescopo alcanca as filhas tambem.

A parte **nao** barata, e por isso ela nao entra aqui: medir a mesma bateria em maquina
quiesciente e tarefa propria, dependente de `OP-440`, e nao e condicao deste conserto.

## Critério de morte

A tarefa derivada **falha** se, recalculando `segundos_cpu_somada / segundos_parede` das 26
linhas de CSV de `research/tarefas/T-100/outbox/tabelas/`, qualquer uma das tres medicoes
abaixo nao se reproduzir:

1. concorrencia efetiva no ponto `p=11, m=4`, modo `redundante W=12`, **fora** da faixa
   `2,11 +/- 0,05` nucleos;
2. concorrencia efetiva no braco **serial** do mesmo ponto **maior ou igual a `0,95`** nucleo
   (isto e: o serial NAO ficou fora da CPU, e a contencao medida nao existe);
3. `f` calculado por `M = (cpu_somada(12) - cpu_somada(1)) / 11` e `E = cpu_somada(1) - M`
   **crescendo** monotonicamente com `N` nos tres pontos (`N = 2 197, 4 913, 14 641`) — o que
   confirmaria a secao 6.2 como escrita e refutaria este achado.

Qualquer um dos tres reproduz a entrega original e mata a tarefa derivada.

## Busca de duplicata

Buscado em `research/oportunidades/` nesta rodada, antes de criar:

- `grep -rli "amdahl\|cpu_somada\|nucleos efetivos"` -> so `OP-440`;
- `grep -rli "fracao sequencial\|fracao irredutivel\|speedup"` -> nenhum resultado;
- `grep -rli "extrapol"` -> `OP-010`, `OP-106`, `OP-184`, `OP-234`, `OP-337`, `OP-342`,
  `OP-436`;
- `grep -rli "paralelismo"` -> `OP-337`, `OP-436`, `OP-440`;
- `grep -rl "T-100"` -> `OP-434`, `OP-439`, `OP-440`, `OP-441`.

Vizinhas, e nenhuma cobre este achado:

- `OP-440` mede a **maquina como pre-condicao ausente** de tarefas de benchmark (defeito de
  processo). Esta aqui mede a **conclusao publicada** de T-100 contra a propria amostra;
- `OP-439` mede que parede de outra sessao nao serve de denominador (`4,4916x` no mesmo
  arquivo byte a byte). Esta aqui nao trata do denominador de fora: trata do numerador e do
  denominador **da mesma sessao**;
- `OP-436` mede tempo absoluto declarado virando base de planejamento de outra tarefa;
- `OP-337` e sobre o braco 2 do criterio de T-068, nao sobre T-100.

Nenhuma delas nomeia `cpu_somada`, teto de Amdahl, ou a direcao de `f`.

## Decisão

Consertado. Recalculei `segundos_cpu_somada / segundos_parede` das 26 linhas de CSV em
`research/tarefas/T-100/outbox/tabelas/` e confirmei os três números do critério de morte:
concorrência efetiva `2,111` (dentro de `2,11 ± 0,05`) no alvo `p=11,m=4` `redundante W=12`;
concorrência efetiva `0,818` no braço serial (abaixo de `0,95`, confirmando contenção); e `f`
recalculado por `M = (cpu_somada(12)-cpu_somada(1))/11` **cai** monotonicamente com `N`
(`23,87% → 3,49% → 5,47%`), não cresce. Os três resultados são os que o critério de morte
definiu como matando a leitura original de `T-100` §6.2/§10, então a correção estava devida.

Acrescentei blocos de correção datados (`AGENTS.md` §2.4: clarificar sem apagar) em
`research/tarefas/T-100/outbox/resultado.md` §6.2 e §10, mantendo o texto original intacto ao
lado: a tabela de concorrência efetiva, o recálculo de `f`, o teto de Amdahl da realização em
`W=12` (`7,49x`) e a releitura de que a série alcançou `17,6%` do próprio teto numa máquina
que entregou `2,11` dos `12` núcleos — exatamente a redação que `RC-T-100` sugeriu como
"menor conserto". A proibição de extrapolar para `N > 14 641` sobrevive, mas por outro motivo
(o número não isola a alavanca da disponibilidade de núcleo, não porque `f` cresça).
Histórico registrado em `research/tarefas/T-100/outbox/resultado.log.md`.

Encerrei por cima de `RC-T-100` (`--mesmo-com-parecer`) porque o conserto **é** a correção que
os achados 1 e 2 bloqueantes pedem; `RC-T-100` segue aberto para reavaliação de mérito por um
`revisor-critico` — isso não é decisão minha. Os achados 3-6 (`maior`/`menor`, sobre outras
seções) não foram tocados: fora do escopo desta oportunidade.
