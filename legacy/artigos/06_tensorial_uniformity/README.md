# Paper 06 — Tensorial Uniformity of Character Sums over Primorial Moduli

## Status: Pronto para arXiv (math.NT)

### Resumo
Evidência computacional forte de que $C_k = \max|S(\chi)|^2/\text{avg}|S(\chi)|^2 = O(k)$ para módulos primoriais ($k = 3, \ldots, 8$, até 1.66M caracteres), vs. $O(\phi(q))$ para primos genéricos. Demonstramos que esta uniformidade é **aritmética** (não puramente grupo-teórica) — falha para funções não-aritméticas no mesmo grupo. Derivamos um resultado condicional de tipo Bombieri-Vinogradov ao nível $1-\varepsilon$ para primoriais.

### Conteúdo
- §1-3: Framework CRT, peso tensorial, large sieve
- §4: Dados computacionais ($k=3,\ldots,8$)
- §5: Per-spoke bound incondicional (Teorema 5.1 — **provado**)
- §6: Esboço de prova via Bonami-Beckner (com lacuna identificada)
- §7: Argumento entrópico (heurístico)
- §8: Contraexemplos para funções genéricas (**resultado novo**)
- §9: BV nível $1-\varepsilon$ para primoriais (**condicional**)
- §10: Problemas abertos (Gowers $U^2$, smooth moduli, gaps)

### Compilação
```bash
cd en/
pdflatex main.tex
pdflatex main.tex  # segunda passagem para referências
```

### Referências-chave
- Montgomery-Vaughan (1973): Large sieve
- Bonami (1970), Beckner (1975): Hypercontractivity
- Green-Tao (2008): Gowers norms de Λ
- Maassen-Uffink (1988): Incerteza entrópica

### Dados de suporte
- `labs/em_validacao_3/verify_C7_C8.js` — DFT multi-dimensional para C₇, C₈
- `labs/em_validacao_3/test_Ck_arbitrary.js` — Contraexemplos
- `labs/em_validacao_3/verify_Ck_bound.js` — Verificação original
