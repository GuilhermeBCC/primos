---
id: OP-011
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: sem_desfecho
origem: fase 1 do plano do brain, 11/ago
criado_em: 2026-08-11
atualizado_em: 2026-09-07
---

# OP-011 — 10 das 13 retratacoes nao tem claim que se declare retratado por elas

## Oportunidade

O registro tem **13 retratações** e apenas **3 claims** com status `RETRACTED`. Dez
retratações não têm, do outro lado, nenhum claim que declare ter sido derrubado por elas.

## Por que vale

Medido ao construir `prepare-retraction`, que liga cada retratação aos claims a partir do
campo `retraction` do próprio registro — e não do operador. O grafo resultante:

| ligação declarada | |
|---|---|
| `C-004` ← `R-04` | ✅ |
| `C-034` ← `R-08` | ✅ |
| `C-046` ← `R-03` | ✅ |
| **órfãs** | `R-01`, `R-02`, `R-05`, `R-06`, `R-07`, `R-09`, `R-10`, `R-11`, `R-12`, `R-13` |

**A quebra não tem uma causa só, e isso é o ponto.** Pelo menos três categorias distintas
estão misturadas:

**(a) Órfã correta — a blindagem funcionou.** `R-13` retrata a fórmula "exata" de `c₅(Γ)`,
e o próprio registro anota que ela *"Nunca entrou no REGISTRY (blindagem §41 funcionou)"*.
Retratar algo que nunca foi admitido **deve** produzir órfã. Aqui a ausência de ligação é a
prova de que o gate segurou.

**(b) Órfã correta — não era claim.** `R-11` retrata *"Selberg Duplication deve ser submetido
ao arXiv isoladamente"* — decisão editorial, não afirmação sobre o objeto de estudo. Nunca
teve ID de claim porque não era um.

**(c) Órfã que é a pendência conhecida.** `R-09` e `R-10` tratam do estimador M₂, e a
evidência de `R-09` **nomeia `C-012`** — mas `C-012` não se declara retratado. Isso é
exatamente o item de `pendencias.md`: *"C-012/C-013 — alinhar linhas históricas às
retratações R-09/R-10 — bloqueada por revisão científica"*. O mesmo vale para `R-12`, cuja
pendência é *"C-044/R-12 — preservar retratação parcial por cláusula"*.

Sobram **`R-01`, `R-02`, `R-05`, `R-06`, `R-07`** sem explicação declarada em lugar nenhum.

## O que isto significa na prática

Um leitor que chegue por um claim **não descobre** que ele foi contestado, se a ligação não
existe. E um leitor que chegue pela retratação não sabe se a órfã é (a) blindagem que
funcionou, (b) não-era-claim, ou (c) ligação que faltou.

**As três se parecem no registro e significam coisas opostas.** A primeira é prova de rigor;
a terceira é defeito de rastreabilidade.

## Custo estimado

Baixo para classificar, e o trabalho já está meio feito: (a) e (b) somam 2 casos com
justificativa escrita no próprio registro, e (c) são 3 casos já nomeados em
`pendencias.md`. Restam **5** a investigar.

O conserto de (c) **não é migração**: alinhar `C-012`/`C-013`/`C-044` às suas retratações
altera o registro canônico e depende de revisão científica, que é o que `pendencias.md` já
diz estar bloqueado.

Para (a) e (b), a saída barata é **declarar a órfã como intencional** no documento da
retratação — o que a migração já permite, porque o campo de claims atingidos aceita "nenhum
claim aponta" e isso fica registrado.

## Busca de duplicata

Buscado por `retratacao`, `orfa` e `R-0` em `research/`: nenhuma oportunidade anterior sobre
o grafo de ligação. `OP-003` trata de duas causas para uma retratação — defeito de conteúdo,
não de ligação. `pendencias.md` cobre 3 dos 10 casos, sem quantificar o resto.

## Decisão

**Decidida em 11/ago pelo arquiteto, por delegação explícita do dono.**

Encaminhada para **`T-014`**, com a separação preservada: órfã por blindagem que funcionou e
órfã porque não era claim **são resultados corretos** e devem ser declaradas intencionais;
ligação que faltou é defeito. As duas primeiras se resolvem no documento da retratação; a
terceira **não se toca**, porque altera o registro canônico e `pendencias.md` já a registra
como bloqueada por revisão científica — e essa continua sendo a resposta certa.

Alvo principal: `R-01`, `R-02`, `R-05`, `R-06`, `R-07`, que não têm explicação declarada em
lugar nenhum.
