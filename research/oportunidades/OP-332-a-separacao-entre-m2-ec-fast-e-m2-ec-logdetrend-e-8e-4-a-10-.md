---
id: OP-332
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aceita
origem: T-090
papel_alvo: planejador
criado_em: 2026-08-21
medido_em:
  - research/tarefas/T-093/outbox/resultado.md
atualizado_em: 2026-08-31
---

# OP-332 — a separacao entre m2_ec_fast e m2_ec_logdetrend e 8e-4 a 10^6 e 4e-4 a 10^9, fator 2 com a mesma causa (troca de amostragem) nas duas escalas, e dois pontos nao decidem se decai com a escala

## Oportunidade

A separacao entre os dois programas cai por um fator 2 entre 10⁶ e 10⁹ com a mesma causa nas
duas escalas, e nada explica a dependencia de escala.

## Por que vale

Medido pelo executor de `T-090` (proposta 4 de `outbox/propostas.md`), aceita por `agente-1`
em 2026-08-21 no papel de `revisor-critico`. Texto de quem mediu, verbatim:

> a separacao entre `m2_ec_fast` e `m2_ec_logdetrend` medida nesta tarefa e `8e-4` a 10⁶
> (`0.9157` contra `0.9149`) e `4e-4` a 10⁹ (`0.8938` contra `0.8934`) — fator 2 entre as
> duas escalas, com a mesma causa (a troca B) nas duas. Nenhum dos dois valores foi predito,
> e `T-090` nao investigou: a tarefa pedia a decomposicao a 10⁹, e a corrida de 10⁶ era
> pre-checagem. A pergunta que fica aberta e se a separacao decai com a escala — o que seria
> esperado se ela vem so do numero de amostras que sobrevivem a deduplicacao de `X`
> (`1130` contra `956` a 10⁶; `1188` contra `994` a 10⁹) — ou se e coincidencia de dois
> pontos. Dois pontos nao decidem, e por isso isto e pergunta e nao achado. O que se perde ao
> nao registrar e que a proxima pessoa a comparar `theta` entre escalas vai reencontrar o
> fator 2 sem saber que ja foi visto.

Ressalva do revisor (`RC-T-090`, Achado 3): as duas separacoes sao diferencas de valores
**quantizados**, com incerteza de ate meio passo em cada extremo (`1.25e-4` e `1.33e-4`).
`8e-4` e `4e-4` distam `4e-4`, que e da ordem de duas incertezas somadas — o "fator 2" e
compativel com a leitura, mas nao esta separado dela por margem. Uma tarefa derivada
precisa medir o minimizador sem quantizacao (e o que `T-093` faz) antes de tratar o fator 2
como quantidade.

## Material anexado (T-093, refinado sem quantização)

`T-093` (concluída em 2026-08-25) refinou o minimizador de `theta` abaixo do passo da grade e
mediu a mesma troca B sem quantização, com resolução `~2e-9` (`outbox/resultado.md` §9). O
próprio bundle de `T-093` proibiu abrir oportunidade nova sobre a dependência de escala e
mandou anexar o material aqui (`outbox/propostas.md`, bloco "material para OP-332"). Citando
`outbox/resultado.md` §13 item 2 e §15, verbatim das quantidades:

| escala | quantizado, impresso (`T-090`) | quantizado, pontos de rede | **refinado (`T-093`)** |
|---|---|---|---|
| 10⁶ | `8e-4` | `7.431584e-4` | `+6.638792e-4` (§15: `+6.638805e-4`) |
| 10⁹ | `4e-4` | `3.745768e-4` | `+4.989895e-4` (§15: `+4.989889e-4`) |
| razão | `2.00` | `1.984` | **`1.330`** |

O fator "2" era em boa parte artefato de quantização: as duas leituras quantizadas erram em
direções opostas (10⁶ para cima, 10⁹ para baixo) e o erro se acumula na razão. Refinado, o
fator é `1.330`. **Isto não resolve a pergunta original.** `T-093` §15 é explícito: "duas
escalas, não um varrimento... dois pontos não decidem se a dependência de escala decai". A
pergunta de origem ("a separação decai com a escala, ou são dois pontos de ruído?") segue
aberta, agora sobre números com resolução `2e-9` em vez de `2.6e-4`.

`T-093/outbox/propostas.md` já deixou pronta a tarefa derivada ("medir o deslocamento da troca
B numa terceira escala, para decidir se a dependência de escala decai"): rodar `find_theta`
refinado a 10⁷ ou 10⁸ (custo baixo — segundos a minutos, não as `~3,1h` de CPU que 10⁹ exige) e
comparar contra o intervalo interpolado `[6.638792e-4, 4.989895e-4]` com tolerância `1e-5`
(cinco mil vezes a resolução do instrumento, deliberadamente larga para não repetir `OP-330`).

## Custo estimado

Alto se por forca bruta: cada corrida a 10⁹ custou `~2755 s` de CPU em `T-090`, e decidir a
lei de escala pede pelo menos 4-5 escalas por variante. Barato se combinada com `T-093`
(refinamento local sobre `ds` ja em memoria), que remove a quantizacao sem corrida extra.

## Critério de morte

Morre se, medida a separacao sem quantizacao em 4+ escalas entre 10⁵ e 10⁹, ela nao mostrar
tendencia monotona — porque entao `8e-4` e `4e-4` sao dois pontos de ruido de leitura e nao
ha dependencia de escala a explicar.

## Busca de duplicata

Buscado em `research/oportunidades/` por `8e-4`, `4e-4`, `escala`, `separacao` e
`m2_ec_fast`. Nenhum acerto anterior sobre a dependencia de escala da separacao: `OP-318`,
`OP-198` e `OP-319` tratam do teto da grade e da leitura de igualdade entre documentos, nao
de como a separacao varia com `X`. Nenhuma duplicata.

## Decisão

Aceita em 2026-08-31, bloqueada por razão real. O conserto que estava pendente e que eu podia
fazer eu fiz: `T-093` (concluída 2026-08-25) tinha produzido a medição refinada exatamente para
anexar aqui, e seu `outbox/propostas.md` mandava explicitamente "não criar oportunidade nova.
Anexar este bloco a `OP-332` como medição" — instrução que nunca tinha sido cumprida. Anexei o
bloco (seção "Material anexado") citando `T-093:resultado` §13 item 2 e §15, verbatim.

O que resta é pesquisa nova, não conserto de documento: decidir se a separação decai com a
escala exige rodar `find_theta` refinado numa terceira escala (10⁷ ou 10⁸) — execução real,
não leitura. `tipo: pesquisa` e `papel_alvo: planejador` já apontavam isso, e a tarefa derivada
já está redigida e pronta em `T-093/outbox/propostas.md` ("medir o deslocamento da troca B numa
terceira escala"). Este lote não autoriza criar tarefa nem rodar `planejar.js`, então a
oportunidade fica aceita — o achado é real, o material está anexado e atualizado, e o próximo
passo é uma execução que este papel não pode disparar aqui.
