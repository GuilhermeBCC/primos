# ⚠️ NOTA DE ARQUIVO — leia antes de usar qualquer coisa desta pasta

> **Criado:** 2026-07-20 · Auditoria de recuperação de arquivo (Fable 5).
> **Status do lab:** ARQUIVADO. O resultado principal foi **RETRATADO**.

## 1. O que aconteceu aqui (resumo de 30 segundos)

- **2026-06-01** — declarada **R3 completa** uma "fórmula exata" para $c_5(\Gamma)$:
  erro absoluto **zero** em 35 primos, **5 predições cegas out-of-sample** (p=353, 373,
  389, 397, 401), LLL em inteiros exatos confirmando coeficientes racionais.
- **2026-06-06** — **RETRATADA para R0** por `codigo/c7_independent_audit.py` (8 camadas,
  com contagem bruta de ground truth). A órbita `0_rep0x0_sz1` não armazenava
  $c_5(\Gamma)$, e sim $T[0]=(p-2)(p-3)(p-4)(p-5)(p-6)$. As órbitas $O_{256}$ e $O_{11}$
  também eram polinômios puros em $p$. **A fórmula era uma identidade polinomial válida
  para todo $p$** — sem conteúdo aritmético.

Detalhes completos: `LOG_PESQUISA.md` (última entrada).

> **⚠️ Todo documento desta pasta datado de 31/mai a 01/jun descreve o resultado
> pré-retratação.** Isso inclui `CONSOLIDACAO_FORMULA_EXATA_C7_2026-06-01.md`,
> `ANALISE_CONSOLIDACAO_FORMULA_C7_2026-06-01.md`, `VERIFICACAO_RESULTADOS_C7_2026-06-01.md`
> e `walkthrough.md`. Eles **não foram reescritos** (§43: LOGs históricos são clarificados
> com nota, não reescritos). Leia-os como registro histórico, nunca como resultado válido.

## 2. Contra-auditoria da retratação (§29) — CONFIRMADA

Antes de rebaixar um R3, a retratação precisa da própria validação. Executada em
2026-07-20, 5 camadas, aritmética exata (BigInt):

| camada | teste | resultado |
|---|---|---|
| 1 | identidade em $p$ primo (34 do dataset) | 34/34 exata |
| 2 | **$p$ NÃO-primo** (4, 8, 9, 10, 12, 15, 100, 121, 200, 1000, 123456) | **11/11 exata** 🔴 |
| 3 | $p$ negativo e $p=0$ | 4/4 exata 🔴 |
| 4 | polinômio diferença LHS−RHS em $p=0..8$ | **identicamente nulo** 🔴 |
| 5 | controle negativo (1 coeficiente alterado) | rejeitado em 45/45 ✅ |

**Veredito:** a identidade é formal em $\mathbb{Z}[p]$. Não pode codificar traços de
Frobenius nem símbolos de Legendre. A retratação **procede** — proposta como **R-13**.

## 3. 🔧 Os scripts NÃO RODAM sem corrigir os caminhos

Todo o código desta pasta referencia:

```
obsidian/labs/c6_paley_modular/exp16_wht5_results.json     ← ❌ NÃO EXISTE MAIS
```

O lab `c6_paley_modular` foi consolidado. O banco de dados **sobreviveu intacto** em:

```
obsidian/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/exp16_wht5_results.json   (7,7 MB)
```

Substitua o caminho antes de executar qualquer script daqui.

## 4. 💎 O que ainda vale desta pasta

**(a) O banco de órbitas — ativo reutilizável.** 35 primos × 12208 órbitas, das quais:
- **1062 são polinômios puros** → sem conteúdo aritmético; **excluir a priori** de qualquer
  regressão/LLL. Foi exatamente delas que a fórmula falsa foi construída.
- **11146 contêm informação aritmética genuína** → o material real para atacar c₆/c₇.

**(b) A auditoria independente como template.** `codigo/c7_independent_audit.py` (24 KB,
8 camadas incluindo contagem bruta de 5-cliques) é o padrão-ouro do projeto para auditar
uma fórmula orbital. Reutilizar antes de promover qualquer resultado em c₆/c₈.

**(c) A lição metodológica — o verdadeiro tesouro.**

> **Validação out-of-sample com erro zero NÃO protege contra erro semântico.**
> A fórmula acertou 5 primos externos cegos com erro exatamente 0 e era vazia, porque
> a quantidade medida não era a que se pensava. Nenhum protocolo estatístico pega isso.
>
> **O teste que pega: avaliar a fórmula em $p$ não-primo.** Se continua valendo,
> não há aritmética dentro dela.

Detector implementado e em uso no lab ativo:
`labs/sato_tate_vertical_cliques/validacoes/detector_tautologia_polinomial.js`
(inclui auto-teste com as órbitas c₇ como ground truth).

## 5. Estado do problema original

**Em aberto.** A fórmula de $c_7(P_p)$ não foi encontrada. O valor verdadeiro de
$c_5(\Gamma)$ é $\frac{1}{120\cdot 2^{20}}\sum_{\text{todas as órbitas}}$ e vale, por
exemplo, 0 em $p=29$, 21 em $p=113$, 30471 em $p=353$ (confirmado por contagem bruta em
$p=113, 137, 149$).

## 6. Verificação cruzada com o c₆ (boa notícia)

O detector foi aplicado ao dataset W₃ do c₆ (34 primos): `u`, `T5`, `I1`, `I2`, `I3`
têm resíduo polinomial ≈ 1.0 → **conteúdo aritmético real, 0 tautológicos**.
**A linha c₆ não está contaminada por este defeito.**
Ver `labs/sato_tate_vertical_cliques/validacoes/auditoria_tautologia_c6_resultado.md`.
