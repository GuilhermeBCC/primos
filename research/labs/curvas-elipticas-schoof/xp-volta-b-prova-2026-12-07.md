---
id: research.labs.curvas-elipticas-schoof.xp-volta-b-prova-2026-12-07
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# Volta B: o polinômio característico de `X_p` devolve `p` (prova condicional e decodificador explícito)

Rascunho, sem parecer (`AGENTS.md` §2.5). Continua [[research/labs/curvas-elipticas-schoof/xp-ida-e-volta-2026-12-07.md]]
§3. Ideia e pedido do Guilherme (chat, 2026-12-07: *"Sim, provar"*).

**Estado epistêmico:** a álgebra abaixo é completa. Ela depende de três fatos publicados que foram **lembrados, não
lidos** nesta sessão (§1). As três consequências que a prova usa desses fatos foram **conferidas numericamente** contra
os grafos (§3). Isto é **proposição condicional**, não teorema, até a leitura da fonte.

## 1. Fatos usados (lembrados; fonte a ler: Gross 1987, *Heights and special values of L-series*, §1–2)

`[NÃO LIDO — lembrança]` para os três:
- **F1.** `M` (multiplicidades das raízes de `Φ_2`) é a matriz de Brandt `B(2)`: `B(m)_ik` conta os subgrupos `C` de
  ordem `m` de `E_i` com `E_i/C ≅ E_k`.
- **F2.** Relação de Hecke: `B(2)² = B(4) + 2·B(1)`, com `B(1) = I` (pois `p ∤ 2`).
- **F3.** Fórmula de traço: `tr B(m) = Σ_{s ∈ Z, s² ≤ 4m} H_p(4m − s²)`, onde `H_p(0) = (p−1)/24` e, para `N > 0`,
  `H_p(N) = Σ_O (h(O)/w(O))·c_p(O)`. A soma corre sobre as ordens imaginárias quadráticas `O` cujo discriminante divide
  `−N` com quociente quadrado, `w(O) = |O^×|/2`, e `c_p(O) = (1 − (d_O/p))/2` quando `p ∤ d_O`.

## 2. Proposição e prova

Notação: `c_D = (1 − (D/p))/2 ∈ {0, 1}` para `p ∤ D`. A **Proposição** vale para todo primo `p ≥ 11` (então
`p ∤ 2·3·5·7` e todo `c_D` usado vale 0 ou 1). Sejam `n` o número de vértices de `X_p`, `t_1 = tr M` e
`t_2 = tr M²`. Defina `u = t_2 − 3n`. Então `u` é inteiro e:

```
c_4 = u mod 2
c_8 = (t_1 − c_4) mod 2
c_7 = (t_1 − c_4 − c_8) / 2
c_3 = ((u − c_4)/2 − c_7) mod 2
p   = 12n + 1 − 8·c_3 − 6·c_4
```

**Corolário.** `p ↦` polinômio característico de `X_p` é injetivo nos primos `p ≥ 5`, salvo a classe `{5, 7, 13}`.
Esses três têm `n = 1` e o mesmo `X_p` (um vértice, três laços).

**Prova.**
1. **`n`** (F3 com `m = 1`, `s ∈ {0, ±1, ±2}`): `n = tr B(1) = H_p(4) + 2H_p(3) + 2H_p(0)`.
   - `H_p(4) = c_4·h(−4)/w(−4) = c_4/2`.
   - `H_p(3) = c_3·h(−3)/w(−3) = c_3/3`.
   - Logo `n = (p−1)/12 + (2/3)c_3 + (1/2)c_4`. Isto é a fórmula conhecida de `n(p)`, o que serve de controle de F3.
2. **`t_1`** (F1, F3 com `m = 2`, `s ∈ {0, ±1, ±2}`): `t_1 = H_p(8) + 2H_p(7) + 2H_p(4) = c_8 + 2c_7 + c_4`.
   As ordens são as de discriminante −8, −7 e −4, todas com `h = 1`.
3. **`t_2`** (F1, F2: `t_2 = tr B(4) + 2n`; F3 com `m = 4`, `s ∈ {0, ±1, ±2, ±3, ±4}`):
   - `s = 0`: `H_p(16) = c_4·(h(−16)/w(−16) + h(−4)/w(−4)) = c_4·(1 + 1/2)`. Para `p ∤ 2`, o símbolo de −16 é o de −4.
   - `s = ±1`: `H_p(15) = c_15·h(−15) = 2c_15`, cada um.
   - `s = ±2`: `H_p(12) = c_3·(h(−12)/w(−12) + h(−3)/w(−3)) = c_3·(1 + 1/3)`, cada um.
   - `s = ±3`: `H_p(7) = c_7`, cada um.
   - `s = ±4`: `H_p(0) = (p−1)/24`, cada um.
   - Total: `t_2 = 2n + (p−1)/12 + (3/2)c_4 + 4c_15 + (8/3)c_3 + 2c_7`.
4. **Álgebra.** Pelo passo 1, `(p−1)/12 − n = −(2/3)c_3 − (1/2)c_4`. Substituindo no passo 3:
   `u = t_2 − 3n = c_4 + 2c_3 + 2c_7 + 4c_15`, inteiro.
   - Como `c_D ∈ {0,1}`, vale `u ≡ c_4 (mod 2)`.
   - Do passo 2, `t_1 − c_4 = 2c_7 + c_8`, então `c_8 ≡ t_1 − c_4 (mod 2)` e `c_7 = (t_1 − c_4 − c_8)/2`.
   - Então `(u − c_4)/2 − c_7 = c_3 + 2c_15`, e `c_3` é a paridade disso.
   - Com `c_3` e `c_4`, o passo 1 dá `p = 12n + 1 − 8c_3 − 6c_4`. ∎
5. **Corolário.** O polinômio característico fixa `n` e os traços `t_k` (identidades de Newton), logo fixa `p` para
   `p ≥ 11`.
   - Para `p ∈ {5, 7}`: pela fórmula de `n` (conferida em 667 grafos), `n = 1`, e os únicos primos com `n = 1` são 5, 7
     e 13.
   - Todo primo `p ≥ 11` diferente de 13 tem `n ≥ 2`, e para `n = 1` o polinômio é `x − 3`, o mesmo para os três.

## 3. Conferência numérica das consequências de F1–F3

`node research/labs/curvas-elipticas-schoof/experimentos/xp-volta-b-decodificador.js 3000 1000000`, saída em
`experimentos/saidas/xp-volta-b-p3000.txt`:
- em 426 grafos medidos (`11 ≤ p ≤ 3000`), as fórmulas de `n`, `t_1` e `t_2` dos passos 1–3 têm **0 falhas**;
- o decodificador aplicado aos `(n, t_1, t_2)` **medidos** devolve `p` com **0 falhas**;
- aplicado aos valores das fórmulas, em 78 494 primos `11 ≤ p ≤ 10⁶`, **0 falhas** (confere o código, não a matemática);
- `p = 5` e `p = 7` têm `n = 1, t_1 = 3, t_2 = 9` e decodificam como 13, como o corolário prevê.

A conferência numérica sustenta que a forma lembrada de F1–F3 está certa **nos casos `m = 1, 2, 4` usados**. Ela não
substitui a leitura da fonte.

## 4. Pendências

- Ler Gross 1987 §1–2, ou o texto de Eichler, e trocar `[NÃO LIDO — lembrança]` pelo marcador de leitura. Isso
  transforma a proposição condicional em prova com fonte.
- Precedência: Arpin et al. (arXiv:2101.08761) e Codogni–Lido (arXiv:2308.13913) não lidos. A originalidade é decisão do
  dono (§2.12), e este texto não a afirma.
