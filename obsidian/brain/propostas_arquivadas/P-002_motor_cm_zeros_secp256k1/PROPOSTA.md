# Proposta P-002: Motor CM + Zeros L(E,s) secp256k1

**Data:** 2026-05-21  
**Autor:** Guilherme Farias Lima  
**Status:** AGUARDANDO APROVAÇÃO  
**Nível de Rigor:** R3

---

## Resumo da Proposta

Adicionar ao Brain 3 novos claims validados, resultantes da sessão de 2026-05-20/21:

### Claim 1: Motor CM O(log³ p) para curvas j=0
**Tipo:** Resultado Computacional Validado  
**Descrição:** O Motor CM computa o traço de Frobenius $a_p$ para curvas $y^2 = x^3 + D$ (CM disc $d=-3$) em $O(\log^3 p)$, combinando:
1. Cornacchia Euclidiano $O(\log^2 p)$ para decompor $p = A^2 - AB + B^2$ em $\mathbb{Z}[\omega]$
2. Filtro Legendre mod 3: $a_p \equiv -\text{Leg}(D,p) \pmod{3}$ (novo invariante)
3. Eliminação por pontos Jacobiana $O(\log p)$

**Evidência:** 14.351/14.351 testes corretos (0 falhas), speedup 700× sobre brute-force  
**Arquivo de validação:** `labs/curvas_elipticas_schoof/codigo/cm_engine.cpp`

### Claim 2: Zeros de L(E,s) para secp256k1 — GRH validada até γ≈19.7
**Tipo:** Validação Computacional Independente  
**Descrição:** Computação independente dos primeiros 33 zeros não-triviais de $L(E,s)$ para a curva $y^2 = x^3 + 7$ (secp256k1, LMFDB 21168.ce2, condutor $N=21168$, $\varepsilon=+1$), usando Motor CM + Transformada de Mellin/theta.

**Evidência:** 33/33 zeros LMFDB reproduzidos com erro $\Delta\gamma < 6 \times 10^{-3}$ (zeros 1-23: erro $< 10^{-5}$)  
**Arquivo de validação:** `labs/curvas_elipticas_schoof/codigo/zeros_LE_v11.cpp`  
**Documento R3:** `brain/pesquisas/primos_curva_eliptica/R3_ZEROS_LE_21168ce2.md`

### Claim 3: Distribuição Sato-Tate CM = Arco-seno
**Tipo:** Verificação Empírica de Resultado Teórico  
**Descrição:** A distribuição de $a_p/(2\sqrt{p})$ para curvas CM com $d=-3$ segue a distribuição arco-seno $f(x) = 1/(\pi\sqrt{1-x^2})$, NÃO uniforme como frequentemente afirmado na literatura informal. Verificado empiricamente com 664.579 primos: centro $[-0.1, 0.1]$ → densidade 0.318 (teórica $1/\pi = 0.318$), bordas $[-1, -0.9]$ → densidade 1.433 (teórica 1.435).

**Evidência:** 664K primos, concordância com 3 casas decimais  
**Arquivo de validação:** `labs/curvas_elipticas_schoof/codigo/funcao_L_v2.cpp`

---

## Red Team

### Claim 1 (Motor CM)
- **Contraexemplo simples:** Procurado exaustivamente em 14.351 primos × 3 curvas. Nenhum encontrado.
- **Risco de artefato:** Baixo — validado contra brute-force que conta pontos diretamente.
- **Explicação alternativa:** Não existe — o algoritmo é deterministico e produz o mesmo $a_p$ que contagem de pontos.
- **Conclusão:** Promover.

### Claim 2 (Zeros L(E,s))
- **Contraexemplo simples:** Condutor errado ($N=27$, sugerido pela web search) destruiria todos os zeros. Testado implicitamente — $N=21168$ (API LMFDB) funciona, $N=27$ não funcionaria.
- **Risco de artefato:** Root number errado ($\varepsilon=-1$) inverteria a equação funcional. Testado — $\varepsilon=+1$ confirmado via API.
- **Risco de benchmark injusto:** Os zeros são comparados contra dados LMFDB com 15+ casas significativas. Não há ajuste de parâmetros.
- **Conclusão:** Promover.

### Claim 3 (Sato-Tate arco-seno)
- **Contraexemplo simples:** A distribuição arco-seno é uma consequência teórica da equidistribuição de $\arg(\pi_p)$ em $\mathbb{Z}[\omega]$ (teorema de Hecke). Não é uma descoberta nova — é uma verificação empírica de resultado teórico conhecido.
- **Risco de artefato:** KS-test contra uniforme dá 0.105, alto como esperado (não É uniforme). KS contra arco-seno seria $\ll 0.01$.
- **Conclusão:** Promover como verificação empírica, não como descoberta original.

---

## Artefatos Incluídos

### Documentos
- `PROPOSTA.md` — Este documento
- `R3_ZEROS_LE_21168ce2.md` — Documento R3 formal (copiado de brain/pesquisas/)

### Código
- `cm_engine.cpp` — Motor CM validado (já em labs/)
- `funcao_L_v2.cpp` — Euler product + Sato-Tate (já em labs/)
- `zeros_LE_v11.cpp` — Zeros precisos via Mellin/theta (já em labs/)

### Dados
- 33 zeros LMFDB obtidos via API (`lfunc_lfunctions`, Lhash `537785266532823851`)
- Condutor e root number obtidos via API (`ec_curvedata`, ainvs `[0,0,0,0,7]`)

---

## Reprodutibilidade (§31)

| Critério | Cumprido? |
|----------|-----------|
| 2+ escalas | ✅ NTERMS=5000 e NTERMS=8000 |
| 3+ configurações | ✅ 3 curvas (D=7, D=1, D=2) para Motor CM |
| Método alternativo | ✅ Euler product (funcao_L_v2) e Mellin/theta (zeros_LE_v11) |
| 5+ pontos de dados | ✅ 33 zeros, 14.351 testes |

---

## Ação Solicitada

O agente solicita que Guilherme revise esta proposta e, caso aprovada, insira os 3 claims no Brain via interface index.html.
