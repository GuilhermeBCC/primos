---
id: OP-178
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-055
papel_alvo: planejador
criado_em: 2026-08-18
atualizado_em: 2026-08-31
---

# OP-178 — C-076 registra algoritmo O(p^1.88) marcado condicional sem nomear a condicao, e a condicao natural (omega = O(log p)) foi medida falsa por citacao em OP-106

## Oportunidade

`C-076` marca o resultado como *(condicional)* e não nomeia de que depende; se a condição
for `ω = O(log p)`, o expoente 1,88 herda uma condição já medida falsa por citação.

## Por que vale

Linha verbatim do `REGISTRY` congelado em `T-055` (sha256 `6b62cde3…`):

```
grep -E '^\| *`?C-076' REGISTRY.md
| C-076 | Algoritmo O(p^1.88) polinomial (condicional) para ω(P_p): BacktrackGreedy com budget B=⌈log₂p⌉ | ✅ | 95 primos (p≤1201), verificado exato vs BK para 49 primos (p≤569) | 24/mai |
```

A palavra *(condicional)* aparece; a condição, não. A candidata natural é `ω(P_p) = O(log p)`,
que `OP-106` mediu **falsa por citação** — Graham–Ringrose (1990) dá `n(p) = Ω(log p · log log log p)`
para infinitos `p`, logo `ω/log p` ilimitado. **Não verificado:** o artefato de `C-076` não
entrou no bundle de `T-055` e ninguém o executou nesta linha; a leitura é da célula, não do
código.

Esta é a assinatura **vizinha** da que `OP-121` descreve: o rótulo esconde a **dependência**
em vez do consumidor. O que se perde ao não fazer: um claim ✅ cuja hipótese ninguém pode
conferir, e cuja hipótese provável já caiu.

## Custo estimado

Baixo se a condição estiver escrita no artefato de `C-076` e bastar transcrevê-la para a
linha. Alto se a condição tiver de ser reconstruída da implementação do `BacktrackGreedy`.

## Critério de morte

A tarefa derivada falha se o artefato de `C-076` nomear explicitamente uma condição que
**não** seja `ω = O(log p)` nem dela dependa — porque então a linha tem defeito de
transcrição, não de dependência, e o conserto é copiar uma frase.

## Busca de duplicata

Buscado `C-076`, `1.88`, `BacktrackGreedy`, `condicional` na fila. `OP-106` mede a falsidade
de `ω = O(log p)` mas não alcança `C-076`; `OP-121` trata de consumidor ausente, não de
condição ausente. Nenhuma OP aberta é esta. Relacionadas:
[[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]],
[[research/oportunidades/OP-121-registry-aceita-rotulo-consistente-com-x-sem-nomear-qual-teo.md]].

## Decisão

**Recusada pelo planejador em 2026-08-31.** Fila de tarefas no teto (vagas=-10): condição ausente em C-076 do REGISTRY é falseável e barata de conferir, mas não há vaga nesta rodada. Recomendo reabrir quando houver vaga.
