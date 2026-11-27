---
id: research.labs.crivagem-kummer-altas-dimensoes.razao-chances-squarefree-2026-11-27
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# Razão de chances dos inteiros livres de quadrados

Registro pedido pelo Guilherme em chat em 2026-11-27. Nota de referência: **não promove, não
retrata e não encerra o lab**. Não passou pela barra de `AGENTS.md` §2.5.

## A relação

Seja `p = 1/ζ(2) = 6/π²` a densidade natural dos inteiros livres de quadrados (resultado clássico).
A razão entre a chance de um inteiro **não** ser livre de quadrados e a chance de **ser** é

$$\frac{1 - 1/\zeta(2)}{1/\zeta(2)} = \zeta(2) - 1 \approx 0,644934$$

e a razão inversa é `p/(1-p) = 1/(ζ(2)-1) ≈ 1,550546`. [relato: saída de `razao-chances-squarefree.js`, tabela abaixo]

**Dedução (uma linha).** Multiplique numerador e denominador por `ζ(2)`: `(ζ(2) - 1)/1`.

**Leitura.** `ζ(2) - 1 = Σ_{n≥2} 1/n²`: a razão de chances é a soma de Basileia sem o termo `n = 1`.
`ζ(2)` sozinho não é probabilidade (passa de 1); é o fator que leva a densidade `p` de volta a 1.

## Números e fonte

Todos de `node research/labs/crivagem-kummer-altas-dimensoes/experimentos/razao-chances-squarefree.js 10000000`,
saída em [[research/labs/crivagem-kummer-altas-dimensoes/experimentos/razao-chances-squarefree.saida.txt]]:

| quantidade | valor |
|---|---|
| `ζ(2) = π²/6` | 1,644934 |
| `p = 1/ζ(2)` (densidade) | 0,607927 |
| `1 - p` | 0,392073 |
| `(1-p)/p` e `ζ(2)-1` (diferença em ponto flutuante: 0) | 0,644934 |
| `p/(1-p)` | 1,550546 |
| contagem de livres de quadrados em `1..10^7` | 6079291 (fração 0,607929) |
| `(1-p)/p` empírico, `n ≤ 10^7` | 0,644929 |

**Correção ao texto de origem.** O texto colado no chat dava a razão inversa como `≈ 1,5503` [relato: texto colado pelo Guilherme no chat, 2026-11-27]. O
script dá `1,550546`, ou seja `≈ 1,5505`.

## Ligação com este lab

É o caso de base em inteiros (densidade **constante** `1/ζ(2)`) do objeto do lab, onde a densidade
`K`-free de multinomiais **decai** como potência de `N`. Para `K` geral, o análogo em inteiros é
`1/ζ(K)` e a razão vira `ζ(K) - 1`. Nada aqui mede `beta(D,K)`.
