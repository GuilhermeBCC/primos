---
id: AUD-FASE-3
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Achados da fase 3 — navegação projetada contra navegação legada

Fase 3 de `research/migracao/PLANO-BRAIN.md`: gerar as projeções de fronteiras e objetivos
a partir da espinha migrada e comparar com os documentos legados. `DEC-002` §2 já previa o
desfecho: *"Divergência entre a projeção gerada e o documento legado é achado, não erro de
conversão"*.

## 1. Como a projeção foi feita

`research/ferramentas/projetar-espinha.js` lê **somente** `research/evidencias/brain/` — 70
dossiês de claim e 13 de retratação, todos em fase `preparada`. Nada é lido de `obsidian/`.

Essa restrição é o experimento, não uma limitação: se a projeção pudesse consultar o legado
para preencher lacunas, a comparação mediria a si mesma. Onde a espinha não tem o dado, a
projeção declara que não tem.

O escopo de cada claim vem da seção `Estado legado` do dossiê, transcrita por
`prepare-claim`. O leitor falha alto se algum dossiê não tiver escopo — um escopo ausente em
silêncio tiraria o claim da fronteira sem deixar rastro.

Saída: `research/projecoes/fronteiras.md` (9 escopos, 66 claims) e
`research/projecoes/objetivos.md` (1 escopo, 4 claims).

## 2. A comparação

| escopo | espinha | documento legado | documento existe |
|---|--:|--:|---|
| F-01 | 4 | 4 | sim |
| F-02 | 11 | 6 | sim |
| F-03 | 1 | 1 | sim |
| F-04 | 8 | 5 | sim |
| F-05 | 5 | 7 | sim |
| F-06 | 2 | 2 | sim |
| F-07 | 8 | 8 | sim |
| F-08 | 7 | — | **não** |
| F-09 | 20 | 8 | sim |
| O-01 | 4 | 0 | sim (sem campo de claims) |
| O-02 … O-06 | 0 | 0 | sim |
| **total** | **70** | **41** | |

**Os documentos de navegação listam 41 dos 79 claims do registro.**

## 3. Os três achados, e por que são três e não um

Registrados na fila como `OP-012`, `OP-013` e `OP-014`. São causas distintas, com consertos
distintos — juntá-los num só produziria um item que ninguém consegue fechar.

| | achado | n |
|---|---|--:|
| `OP-012` | F-08 é a única fronteira definida no REGISTRY **sem documento** | 10 claims |
| `OP-013` | claims cuja fronteira **existe mas não os lista** | 23 claims |
| `OP-014` | claims escopados direto em objetivo, e o objetivo **não tem campo de claims** | 4 claims |

## 4. O que foi verificado e **não** virou achado

Isto importa tanto quanto o que virou. Duas divergências aparentes se explicam sozinhas:

**Os 5 claims que o documento lista e a projeção não tem** — C-012, C-013 (F-02), C-020
(F-03), C-043, C-044 (F-05). Todos os cinco estão entre os nove que ficaram fora da migração
por decisão registrada. A ausência é da espinha, não do documento. Registrar como defeito de
navegação seria culpar o documento pelo que a migração ainda não fez.

**A terceira contagem, de `analise_claims_fronteiras.md`** — esse documento dá números
diferentes dos dois lados (F-02 com 10, F-05 com 7). Não é uma terceira fonte em conflito:
ele se declara na primeira linha como *"Data: 30/mai/2026 | Base: REGISTRY.md (46+ claims)"*.
Uma fotografia datada que diz sua data e sua base é registro honesto, não divergência.

## 5. Um defeito das ferramentas, achado ao executar

`oportunidades.js` carimbou `OP-012` a `OP-014` com **2026-08-12** às 23h58 de **11/ago**.
A causa: as ferramentas derivavam a data civil de `new Date().toISOString().slice(0, 10)`,
que é UTC. Das 21h à meia-noite em `-03:00`, a data civil sai um dia à frente do resto do
acervo — e o manifesto de propriedade já registra `-03:00` explicitamente nas linhas
escritas à mão, então as duas convenções conviviam na mesma coluna.

Corrigido: `metadata.js` passa a expor `dataLocal()` e `agoraLocal()`, e os quatro pontos de
carimbo de **data civil** (`historico`, `migrar`, `oportunidades`, `preparar-linhagem`)
passaram a usá-los. **Instante** continua em UTC com `Z` — lease, evento de tarefa e bundle
não têm fuso; data civil tem. As três oportunidades foram redatadas para 11/ago.

Vale notar de onde veio: não de revisão de código, mas de rodar a ferramenta perto da
meia-noite. Uma janela de três horas por dia é o tipo de defeito que teste de mesa não pega.

## 6. Limite desta auditoria

Não classifica claim, não decide escopo, não altera documento legado nenhum, e não conserta
os três achados — registra-os. `OP-014` em particular **não deve** ser fechado sem decisão
de arquitetura: se um claim pode pertencer direto a um objetivo, falta campo; se não pode,
os quatro claims de O-01 estão mal escopados. As duas leituras são coerentes, e escolher é
do dono.
