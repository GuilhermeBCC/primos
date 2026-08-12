---
id: ENT-T-014
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa: T-014
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# T-014 — as 13 retratações, e uma contradição interna do REGISTRY

## O grafo, medido nos dois sentidos

Cruzei o `RETRACTIONS.md` (que nomeia claims numa coluna) com o `REGISTRY.md` (onde o claim
declara `retraction`). **Os dois sentidos não coincidem.**

| R | claim nomeado no ledger | status dele no REGISTRY | claim se declara retratado |
|---|---|---|---|
| R-01, R-02, R-05, R-06, R-10, R-11, R-12, R-13 | — | — | — |
| R-03 | — | — | **C-046** |
| R-04 | C-004 | RETRACTED | C-004 ✅ |
| **R-07** | **C-051** | **CONFIRMED** | — |
| R-08 | C-034 | RETRACTED | C-034 ✅ |
| **R-09** | **C-012** | **CONFIRMED** | — |

## Achado 1 — a coluna de claim do ledger significa duas coisas diferentes

Em `R-04` e `R-08`, o claim nomeado é **o que caiu**. Em `R-07`, o claim nomeado é
`C-051` — *"Σ²(L) linear (não log) → não-GUE"* — que é **o que substituiu** o enunciado
retratado (*"Gaps seguem GUE"*). `C-051` está `CONFIRMED` e **corretamente**: é o resultado
que sobreviveu.

Mesma coluna, dois sentidos opostos: *vítima* e *sucessor*. Quem lê o ledger não tem como
saber qual é qual sem abrir o claim.

**Isto reclassifica `R-07`.** `OP-011` o listou entre os cinco "sem explicação declarada em
lugar nenhum". Errado: `R-07` tem ligação declarada, só que no sentido inverso ao presumido.

## Achado 2 — o REGISTRY afirma os dois estados para `C-012` e `C-013`

| onde | o que diz |
|---|---|
| linha 21 | "Claims confirmados: C-010–C-019 (**exceto C-012, C-013 retratados**)" |
| linha 22 | "**Claims retratados**: C-012, C-013 (R-09, R-10)" |
| linha 100 | `| C-012 | Σa_p/√p é soma correta para M₂ EC | **✅** | …` |
| linha 101 | `| C-013 | θ_EC(…) = 0.894 | **⚠️** | …` |

A prosa declara retratação; a tabela declara `CONFIRMED` e `PARTIAL`. **O parser lê a
tabela**, então toda projeção derivada — `graph.json`, `index.md`, o grafo do frontend —
propaga `C-012 = CONFIRMED`.

Isto é pior que ligação faltante. Ligação faltante é silêncio; aqui o registro **afirma as
duas coisas** e a máquina escolhe uma sem avisar. `pendencias.md` descreve isso como
"alinhar linhas históricas às retratações" — a medição mostra que não é desalinhamento
histórico, é contradição vigente.

## Classificação final das 13

| categoria | R | conserto |
|---|---|---|
| **(a) órfã correta — blindagem funcionou** | R-13 (nunca entrou no REGISTRY, §41) | declarar intencional |
| **(b) órfã correta — não era claim** | R-11 (decisão editorial sobre arXiv) | declarar intencional |
| **(c) contradição vigente** | **R-09→C-012**, **R-10→C-013** | **não tocar** — revisão científica |
| **(d) ligação invertida (sucessor, não vítima)** | R-07→C-051 | anotar o sentido no ledger |
| **(e) parcial, por cláusula** | R-12→C-044 (nomeado só na prosa do motivo) | preservar a parcialidade |
| **(f) ligação correta e completa** | R-03, R-04, R-08 | nada |
| **(g) sem explicação declarada** | **R-01, R-02, R-05, R-06** | investigar |

**Os "cinco sem explicação" viraram quatro**, e a categoria (d) é nova — não existia em
`OP-011`.

## Critério de aceitação, conferido

- ✅ as 13 com categoria atribuída e justificativa citada;
- ✅ nenhuma restou como "sem explicação" **sem estar nomeada como tal**: as quatro de (g)
  são o resíduo declarado, não omissão.

## Limite

Não altera `obsidian/`. Categorias (a), (b), (d) e (e) se resolvem no documento da retratação
do lado novo; (c) é a contradição, e mexer nela altera o registro canônico — segue bloqueada
por revisão científica, como `pendencias.md` já dizia.
