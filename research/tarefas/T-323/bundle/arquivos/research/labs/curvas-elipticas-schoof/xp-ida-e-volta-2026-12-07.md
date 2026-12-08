---
id: research.labs.curvas-elipticas-schoof.xp-ida-e-volta-2026-12-07
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# `p → X_p → p`: ida e volta entre o primo e o grafo supersingular de 2-isogenias

Rascunho, sem parecer (`AGENTS.md` §2.5). Fronteira em [[research/labs/curvas-elipticas-schoof/fronteira.md]] §6.
`X_p`: vértices = `j` supersingulares em `F_{p²}`; `M[i][k]` = multiplicidade de `j_k` como raiz de `Φ_2(j_i, Y)`.

Fonte de todos os números: `node research/labs/curvas-elipticas-schoof/experimentos/xp-ida-e-volta.js 5000 4`, saída
em `experimentos/saidas/xp-ida-e-volta-p5000.txt`: 667 grafos, um por primo `5 ≤ p ≤ 5000`.

## 1. Ida: `p → X_p`

Raízes de `Φ_2(j,Y)` por Cantor–Zassenhaus em `F_{p²}`, partindo de um `j ∈ F_p` com `a_p = 0`. Em 667 de 667
grafos as linhas de `M` somam 3 e `n = ⌊p/12⌋ + {0,1,1,2}` (`p ≡ 1,5,7,11 mod 12`), sem falha.

## 2. Volta A, pelo grafo: `p = 1 + 12·Σ_j π_j`

**Derivação (feita no chat; usa dois fatos lembrados, não lidos nesta sessão).** Fato 1: `Φ_2(j(E),Y) = Π_C (Y − j(E/C))`
sobre os 3 subgrupos `C` de ordem 2. Fato 2: fórmula de massa `Σ_j 1/|Aut(E_j)| = (p−1)/24` (Eichler–Deuring).
1. Pelo fato 1, `M_ik = #{C ⊂ E_i : E_i/C ≅ E_k}`.
2. Cada tal `C` dá exatamente `|Aut(E_k)|` isogenias de grau 2 `E_i → E_k`, porque `Aut(E_k)` age livremente por
   pós-composição (`α∘φ = φ` com `φ` sobrejetora força `α = id`); então `|Hom_2(E_i,E_k)| = M_ik·|Aut(E_k)|`.
3. A dual é uma bijeção `Hom_2(E_i,E_k) ↔ Hom_2(E_k,E_i)`, então `M_ik·|Aut(E_k)| = M_ki·|Aut(E_i)|`.
4. Com `π_j = 2/|Aut(E_j)| ∈ {1, 1/2, 1/3}`, isto é `π_i M_ik = π_k M_ki`: `M` é reversível e `π` sai do grafo,
   a menos de escala. A escala é a única que leva tudo a `{1,1/2,1/3}` com no máximo um `1/2` (`j=1728`) e no máximo um
   `1/3` (`j=0`). O fato 2 dá `p = 1 + 12·Σ π_j`.

**Medida.** Reversibilidade inconsistente em 0 grafos; `p` decodificado errado em 0; a escala não é única só em
`p ∈ {5, 7, 13}`. Os três têm o mesmo `X_p` (um vértice, três laços), então **nenhum** inverso os
separa. **Isto é instrumento:** é a fórmula de massa publicada, lida no grafo.

## 3. Volta B, só pelo polinômio característico

O polinômio característico dá `n` (grau) e os traços `t_k = tr(M^k)`.
- **`n` sozinho:** `p ∈ {12n−13, 12n−7, 12n−5, 12n+1}`. Conferido em todos os primos `5 ≤ p ≤ 5000` por
  `node research/labs/curvas-elipticas-schoof/experimentos/xp-colisoes-n-t1.js 5000` (saída
  `experimentos/saidas/xp-colisoes-n-t1-p5000.txt`), a partir das fórmulas de `n` e `t_1` que o experimento confirmou. Até 4 candidatos.
- **`t_1` (laços):** hipótese derivada no chat, contando endomorfismos de norma 2 (discriminantes −4, −7, −8):
  `t_1 = (1−(−8/p))/2 + (1−(−7/p)) + (1−(−4/p))/2`. Bateu em 667 de 667 grafos. Provável precedente: Ghantous,
  arXiv:2101.08761 `[NÃO LIDO — só título]`.
- **`(n, t_1)`:** 46 classes ainda colidem com `p ≥ 17`, e **todas** são pares `{p, p+8}` (a mesma saída lista as 46). Isso é o que a fórmula
  prevê: `p` e `p+8` têm o mesmo `p mod 8`, então `(−4/p)` e `(−8/p)` coincidem e só `(−7/p)` pode separar.
- **`(n, t_1, t_2)`:** **nenhuma** colisão com `p ≥ 17`; só sobra `{5, 7, 13}`. Também zero com `t_3` e `t_4`.

**Hipótese (não provada):** para todo primo `p ≥ 17`, `(n, t_1, t_2)` determina `p`, e portanto o polinômio
característico de `X_p` também. Rota de prova: `t_2 = tr T_4 + 2n` (`T_2² = T_4 + 2` para `p ∤ 2`), e a fórmula de
traço de Eichler–Selberg para `T_4` tem o termo de discriminante `−12 = 4·(−3)`. Ele traria `(−3/p)`, que
distingue `p` de `p+8` porque `8 ≢ 0 (mod 3)`. Falta mostrar que os outros termos (`(−15/p)`, `(−7/p)`, `(−4/p)`) não
anulam essa diferença. A evidência é a ausência de colisão até 5000, e não é prova.

## 4. Parecer crítico de 2026-12-07 (subagente revisor, `model: sonnet`)

[relato: revisor crítico] O revisor **falhou em refutar** o conteúdo. A construção bateu com força bruta em 24 primos
(5 a 101), e a derivação da Volta A fecha. O defeito apontado foi procedimental: as afirmações do §3 citavam um script
fora do repositório. Foi consertado com `xp-colisoes-n-t1.js`.

**Rota proposta pelo revisor, não reproduzida aqui:**
- Ele ajustou uma forma fechada de `t_2` (soma de Hurwitz ponderada + `3n` + correção `ε` por `p mod 12`), sem
  divergência contra `t_2` medido até `p ≤ 1500`. [relato: revisor crítico]
- Com ela, `(n, t_1, t_2)` dependeria só de `p mod 840` e do tamanho, e a hipótese da Volta B cairia numa verificação [relato: revisor crítico]
  finita sobre as classes mod 840. Na varredura dele, nenhum par de classes colide. [relato: revisor crítico]
- Limites: `ε` é ajuste e não derivação de Eichler–Selberg; a forma não foi validada de 1500 a 5000; os scripts dele [relato: revisor crítico]
  estão no scratchpad e **não** no repositório. **Isto não é prova** e não é evidência regenerável aqui.

## 5. Prova da Volta B

Proposição condicional e decodificador explícito em
[[research/labs/curvas-elipticas-schoof/xp-volta-b-prova-2026-12-07.md]], com `t_2` derivado pela fórmula de traço de
Brandt, sem ajuste, e conferido contra os grafos.

## 6. O que fica em aberto

- Derivar `t_2` por Eichler–Selberg (sem ajuste) e versionar a verificação mod 840 do §4: isso fecharia a Volta B. [relato: revisor crítico]
- Prova da Volta B: §5. Precedência conferida em [[research/labs/curvas-elipticas-schoof/fronteira.md]] §7.
- `p ∈ {5, 7, 13}`: sem inverso, por construção.
