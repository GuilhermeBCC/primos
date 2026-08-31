---
id: MED-C108-razao-ate-1e6
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: OP-031
alvo_entidade: C-108
fonte_avaliada: obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md
origem: medicao direta para o criterio de morte de OP-031, encaminhada a T-043
ator: arquiteto
modo_sustentacao:
  - evidencia_computacional
gerador_original: ausente
reproducao_independente: research/tarefas/T-043/outbox/resultado.md#apendice--programa-para-regeneracao
criado_em: 2026-08-15
atualizado_em: 2026-08-30
---

# Medição — `E(X) = Σ a_p²/p` até `X = 10⁶`, curva `y² = x³ + 7`

**Para quem executar `T-043`:** o critério de morte desta tarefa — *"estender a medição a
`X = 10⁶` e comparar `E(X)` com `π(X)` e com `X/lnX`"* — **já foi executado**, e o resultado
está abaixo. Sua tarefa é **verificar**, não repetir: refazer o cálculo do zero custa ~13
minutos e confirma aritmética, não mecanismo. O que ainda não foi feito é a revisão
adversarial disto.

> [!correcao] Rastreabilidade da medição, 2026-08-30
> O programa que produziu esta tabela **não foi preservado**; `gerador_original: ausente`
> declara a lacuna em vez de fazer a prosa passar por artefato. A reprodução independente
> revisada está em `research/tarefas/T-043/outbox/resultado.md`, apêndice “programa, para
> regeneração”, com o comando `node t043.js 1000000` e a saída integral. Ela mede o mesmo
> objeto por implementação publicada, mas **não é** o gerador original. Essa reprodução
> encontrou que as linhas `X=20000` e `X=100000` desta tabela incluem um primo além do corte;
> as outras sete linhas e as três conclusões declaradas abaixo sobreviveram. Portanto este
> documento não sustenta afirmação sobre os bytes ou o mecanismo do programa perdido.

## Método, e por que ele é comparável

Contagem de pontos por símbolo de Legendre sobre `y² = x³ + 7` (secp256k1, CM `d = −3`),
idêntico ao de `obsidian/labs/curvas_elipticas_schoof/codigo/verify_r09_wall_shuffle.js`,
com **uma** troca: o símbolo sai de tabela de resíduos quadráticos montada em `O(p)` por
primo, em vez de exponenciação modular em `O(p log p)`. Sem essa troca, `10⁶` é inviável —
o script original para em `XMAX = 20000`.

A fidelidade **não foi assumida**. A reimplementação reproduz primeiro os quatro valores
publicados em `verify_r09_wall_resultado.md`, e depois as três escalas que o parecer de
`T-033` acrescentou:

| X | publicado | medido aqui |
|---:|:--:|:--:|
| 2 000 | 1.084 | 1.0842 |
| 5 000 | 1.090 | 1.0897 |
| 10 000 | 1.091 | 1.0913 |
| 20 000 | 1.090 | 1.0900 |
| 50 000 | 1.1071 | 1.1071 |
| 100 000 | 1.1033 | 1.1034 |
| 200 000 | 1.1010 | 1.1010 |

## A medição

78.495 primos de boa redução (excluídos 2, 3 e 7), 794 segundos.

| X | `E(X)` | `π(X)` | `X/lnX` | `E/(X/lnX)` | `E/π(X)` | `\|E/π − 1\|` |
|---:|---:|---:|---:|:--:|:--:|:--:|
| 2 000 | 285.3 | 303 | 263 | 1.0842 | 0.9415 | 0.0585 |
| 5 000 | 639.7 | 669 | 587 | 1.0897 | 0.9562 | 0.0438 |
| 10 000 | 1 184.9 | 1 229 | 1 086 | 1.0913 | 0.9641 | 0.0359 |
| 20 000 | 2 201.3 | 2 262 | 2 019 | 1.0900 | 0.9732 | 0.0268 |
| 50 000 | 5 116.1 | 5 133 | 4 621 | **1.1071** | 0.9967 | 0.0033 |
| 100 000 | 9 584.3 | 9 592 | 8 686 | 1.1034 | 0.9992 | 0.0008 |
| 200 000 | 18 040.3 | 17 984 | 16 385 | 1.1010 | 1.0031 | 0.0031 |
| 500 000 | 41 433.7 | 41 538 | 38 103 | 1.0874 | 0.9975 | 0.0025 |
| **1 000 000** | **78 306.9** | **78 498** | **72 382** | **1.0818** | **0.9976** | **0.0024** |

## Veredito contra o critério de morte de `OP-031`

A oportunidade morreria se **as duas** condições valessem. A segunda falha:

- `|E/π − 1|` **não** decresce monotonicamente — cai a 0.0008 em `10⁵` e sobe a 0.0031 em
  `2·10⁵`;
- `E/(X/lnX)` em `10⁶` é **1.0818**, que está **0.75%** abaixo de 1.09 — fora da faixa de
  0.5% exigida.

## O que a medição mostra

A razão tem um **pico em `5·10⁴` (1.1071)** e desce daí em diante. Não é constante em escala
alguma; as "4 escalas" do claim caíam no trecho em que dois drifts opostos se cancelam.

A decomposição fecha na terceira casa, e o segundo fator não depende de curva elíptica:

| X | `E/π(X)` | × | `π(X)/(X/lnX)` | = | `E/(X/lnX)` |
|---:|:--:|:--:|:--:|:--:|:--:|
| 2 000 | 0.9415 | × | 1.1515 | = | 1.0842 |
| 1 000 000 | 0.9976 | × | 1.0845 | = | 1.0819 |

`π(X)/(X/lnX)` cai monotonicamente — 1.1515, 1.1201, 1.0976, 1.0845, e 1.0712 em `10⁷` —
rumo a 1. Depois que `E/π` satura perto de 1, por volta de `5·10⁴`, o produto segue só esse
fator. **`1.09` não era um limite: era uma passagem.**

O invariante limpo é `E(X) → π(X)`: a média de `a_p²/p → 1`, que é o 2º momento de
Sato-Tate. Medido `0.9415 → 0.9976`.

## O que isto não decide

**Não decide `§3.5-B3`** — se verificar `C-108` a `X ≤ 20000` autoriza retratar claims
medidos a `10⁸`–`10⁹`. Há agora medição a `10⁶`: uma ordem e meia acima da verificação
original, e ainda duas abaixo de `C-012`. A pergunta continua aberta e continua sendo de
mérito.

**E não substitui revisão.** Executei, medi e escrevi sozinho, inclusive a troca da célula
de Evidência de `C-108` no `REGISTRY` — que era o ato para o qual `T-043` foi criada. Está
declarado em `OP-031`.
