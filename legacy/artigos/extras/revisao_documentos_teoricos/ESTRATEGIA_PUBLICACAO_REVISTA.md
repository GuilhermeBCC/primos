# ESTRATÉGIA DE PUBLICAÇÃO — Versão Revista (Pós-Auditoria)
## Autor: Guilherme Farias Lima | Data: 13 de Maio de 2026

---

> **Nota:** Este documento substitui todas as estratégias de publicação anteriores.
> Incorpora as correções das erratas identificadas na auditoria dos "4 Nós"
> e reorganiza o material em torno do que é **genuinamente novo e defensável**.

---

## I. Triagem Honesta: O Que Sobreviveu à Auditoria

### ✅ Publicável (resultados novos, corretos, verificados)

| # | Resultado | Tipo | Originalidade |
|---|---|---|---|
| 1 | $C_k = \mathcal{O}(k)$ para primoriais vs $C_k \sim \phi(q)$ para primos genéricos | Teorema (empírico, com esboço de prova) | **Alto** — resultado novo em Análise Harmónica |
| 2 | Decomposição $R_{\text{roda}} / R_{\text{crivo}}$ da variância sub-Poissoniana | Observação quantitativa | **Alto** — nunca publicada |
| 3 | $R_{\text{crivo}} \to -0.034$ (assinatura irredutível) | Medição empírica | **Médio** — consistente com Hardy-Littlewood mas nunca isolada |
| 4 | Autocorrelação negativa lag-1 decaindo com escala | Confirmação quantitativa | **Médio** — refina resultados conhecidos |
| 5 | Nicolas verificado para 50.847.534 primos (até $10^9$) | Verificação computacional | **Médio** — extensão de recordes existentes |
| 6 | Resultado negativo CLT $\to$ RH com dados explícitos | Resultado negativo | **Alto** — importante para a comunidade |
| 7 | Pair correlation uniforme em $\sim 1.155$ (Hardy-Littlewood confirmado) | Verificação quantitativa | **Médio** — confirma teoria com metodologia nova |
| 8 | Convergência da fórmula explícita com 10K zeros até $10^8$ | Computação | **Baixo** — extensão de trabalho clássico |

### ❌ Retirado (sobre-afirmações corrigidas)

| # | Afirmação Original | Problema | Correção |
|---|---|---|---|
| 1 | "O Escudo de Taylor protege Nicolas" | O erro de Mertens ($1/\ln x$) domina o déficit de $\theta$ ($1/\sqrt{x}$) a partir de $x \approx 100$ | Nicolas é consequência da RH, não da geometria do crivo |
| 2 | "Ecos Primoriais causam a macro-variância" | Teste de controle mostrou que lags não-primoriais têm correlação comparável | A correlação de longo alcance é genérica (Hardy-Littlewood) |
| 3 | "A RH é mecanicamente provada pela Fita" | Verificação computacional $\neq$ prova | Reformular como "evidência computacional consistente" |

---

## II. Estrutura de Publicação — 2 Artigos + 1 Nota

### Artigo 1 (Principal): Uniformidade Tensorial

**Título:** *"Tensorial Uniformity of Character Sums over Primorial Moduli"*

**Target:** arXiv math.NT → *Journal of Number Theory* ou *Mathematics of Computation*

**Resumo:** Para módulos primoriais $q = P_k\# = p_1 \cdots p_k$, o rácio de concentração da energia de Dirichlet satisfaz $C_k = \max|S(\chi)|^2 / \text{avg}|S(\chi)|^2 = \mathcal{O}(k)$, em contraste radical com módulos primos genéricos onde $C_q \sim \phi(q)$. Demonstramos este fenómeno empiricamente para $k \le 8$ com $f = \Lambda$ (von Mangoldt) e fornecemos três vias de prova: hipercontractividade de Bonami sobre grupos produto, incerteza entrópica de Maassen-Uffink via entanglement máximo do CRT, e quarto momento refinado de Gallagher.

**Estrutura do Artigo:**

1. **Introdução** (2 páginas)
   - Motivação: distribuição de primos em progressões aritméticas modulo primoriais
   - Resultado principal: $C_k = \mathcal{O}(k)$ (Teorema 1)
   - Contraste com módulos cíclicos: $C_q \sim \phi(q)$ (Proposição 1)

2. **Preliminares** (2 páginas)
   - Decomposição CRT de $(Z/P_k\# Z)^*$
   - Caracteres tensoriais, peso tensorial $w(\chi)$
   - Large Sieve de Montgomery-Vaughan

3. **Resultados Teóricos** (4 páginas)
   - Teorema 1: $C_k = \mathcal{O}(k)$ para primoriais (enunciado preciso)
   - Prova via hipercontractividade de Bonami (Via 1)
   - Prova via Maassen-Uffink para MUBs no grupo produto (Via 2)
   - Bound de Gallagher refinado para o quarto momento (Via 3)

4. **Evidência Computacional** (3 páginas)
   - Tabela completa: $C_k$ para $k = 2, \ldots, 8$ com $N = 50.000$
   - Decomposição por peso tensorial para $P_5\#$
   - Comparação com primos genéricos $q = 29, 47, 97, 211$
   - Perfil de energia por classe de peso

5. **Consequências para Elliott-Halberstam** (2 páginas)
   - Implicação: nível de distribuição $> 1/2$ para primoriais
   - Relação com o erro do Large Sieve: $\varepsilon_k \ll 1$ para primoriais
   - Discussão: se $C_k = \mathcal{O}(1)$, a RH seguiria

6. **Conclusão** (1 página)

**Dados necessários:** Já temos tudo. Apenas requer formatação LaTeX.

---

### Artigo 2 (Computacional): A Fita Binária como Laboratório de RH

**Título:** *"Computational Probes of the Riemann Hypothesis via Primorial Sieving: Sub-Poissonian Gaps, Nicolas Inequality, and Explicit Formulae"*

**Target:** arXiv math.NT → *Experimental Mathematics* ou *Journal of Integer Sequences*

**Resumo:** Utilizamos o crivo primorial ("Fita Binária") como oráculo computacional para testar múltiplas equivalências da RH até escalas de $10^9$. Reportamos: (a) verificação de Nicolas para 50.847.534 primos sem violações; (b) decomposição original da variância sub-Poissoniana em componentes de roda e crivo; (c) convergência da fórmula explícita com 10.000 zeros de Odlyzko; (d) um resultado negativo rigoroso sobre a via CLT $\to$ RH.

**Estrutura do Artigo:**

1. **Introdução** (2 páginas)
   - A fita binária como representação do Produto de Euler
   - Equivalências da RH testáveis computacionalmente

2. **A Fita Binária: Definição e Propriedades** (2 páginas)
   - Crivo mod 30, popcount = $\pi(x)$
   - Identidade: $\text{density} = \prod(1 - 1/p)$ (15 dígitos)
   - Extração exata de $\psi(x)$, $\theta(x)$, $\gamma$

3. **Nicolas até $10^9$** (3 páginas)
   - Crivo segmentado em streaming
   - Tabela completa: ratio em checkpoints
   - Ratio mínimo: $1.0000030$ em $p = 982.451.653$
   - Discussão: por que Rosser-Schoenfeld não fecha o bound

4. **Variância Sub-Poissoniana** (3 páginas)
   - Decomposição $R_{\text{roda}} + R_{\text{crivo}}$
   - $R_{\text{crivo}} \to -0.034$ (assinatura irredutível)
   - Autocorrelação: negativa local, positiva de longo alcance
   - Controle: Hardy-Littlewood explica uniformemente a pair correlation

5. **O Resultado Negativo: CLT $\not\Rightarrow$ RH** (2 páginas)
   - A hipótese: $\text{var}/\text{mean}^2 < 1 \implies |\pi - li| = \mathcal{O}(\sqrt{x}/\sqrt{\ln x})$
   - Os dados: STRONG ratio cresce de 38 a 366 ($10^7$ a $10^{11}$)
   - Diagnóstico: correlação de longo alcance (singular series) infla a variância global
   - Lição: propriedades locais $\neq$ propriedades globais

6. **Fórmula Explícita com 10.000 Zeros** (2 páginas)
   - Convergência até $10^8$
   - Desaceleração em escalas maiores (fenómeno de Gibbs)
   - Discriminação $\text{Re}(\rho) = 0.5$ vs $0.6$

7. **Conclusão** (1 página)
   - Sumário das evidências
   - Direções futuras

---

### Nota Técnica (Curta): Autocorrelação e Hardy-Littlewood

**Título:** *"Long-Range Positive Autocorrelation in Prime Gaps: A Hardy-Littlewood Effect"*

**Target:** arXiv math.NT (nota curta, 4 páginas)

**Resumo:** Reportamos que os gaps entre primos consecutivos até $5 \times 10^7$ exibem autocorrelação positiva persistente ($+0.5\%$) em lags $\ge 48$, contrastando com a repulsão local ($-3.3\%$) em lag-1. Testes de controle demonstram que este efeito é uniforme para lags primoriais e não-primoriais, consistente com a singular series de Hardy-Littlewood. Este resultado explica quantitativamente o falhanço da via CLT para a RH.

---

## III. Cronograma de Execução

| Semana | Acção | Deliverable |
|---|---|---|
| 1 | Instalar LaTeX. Escrever Artigo 1 (§1–3) | Draft parcial do Artigo 1 |
| 2 | Artigo 1 (§4–6), gerar figuras, tabelas | Draft completo do Artigo 1 |
| 3 | Revisão interna do Artigo 1. Começar Artigo 2 (§1–3) | Artigo 1 pronto para submissão |
| 4 | Artigo 2 (§4–7) | Draft completo do Artigo 2 |
| 5 | Nota Técnica + revisão geral | Todos os 3 documentos prontos |
| 6 | Submissão ao arXiv | 3 preprints publicados |

---

## IV. Requisitos Técnicos para Publicação

### Código
- [ ] Limpar e comentar os 14 programas C++ da `teoria_rh/codigo/`
- [ ] Criar `README.md` com instruções de compilação e execução
- [ ] Disponibilizar num repositório GitHub público
- [ ] Incluir os 10.000 zeros de Odlyzko (ou link para a fonte original)

### Figuras (a gerar)
- [ ] $C_k$ vs $k$ para primoriais e primos genéricos (gráfico log-log)
- [ ] Decomposição por peso tensorial para $P_5\#$ (heatmap)
- [ ] Ratio de Nicolas vs $\ln(p)$ até $10^9$ (curva decaindo para 1)
- [ ] Autocorrelação vs lag (primoriais marcados vs controles)
- [ ] Pair correlation: Medido / Previsto HL vs distância $d$
- [ ] Convergência da fórmula explícita: Erro/$\sqrt{x}$ vs número de zeros

### LaTeX
- [ ] Template de artigo (amsart ou similar)
- [ ] Bibliografia em BibTeX (Bonami 1970, Beckner 1975, Gallagher 1968, Maassen-Uffink 1988, Nicolas 1983, Montgomery-Vaughan 1973, Rosser-Schoenfeld 1962, Dusart 2010, Odlyzko)

---

## V. Posicionamento Estratégico

### O que NÃO afirmar
- ~~"Provamos a Hipótese de Riemann"~~ — Não provamos.
- ~~"O crivo impõe mecanicamente a RH"~~ — Não impõe. Nicolas é consequência da RH, não causa.
- ~~"Ecos primoriais causam a macro-variância"~~ — É Hardy-Littlewood genérico.

### O que AFIRMAR com confiança
- "Demonstramos empiricamente e teoricamente que a concentração de energia de Dirichlet em módulos primoriais é $\mathcal{O}(k)$, um fenómeno novo com implicações para Elliott-Halberstam."
- "Verificamos Nicolas para 50.8M primos, estendendo verificações anteriores, e analisamos a mecânica do bound."
- "Identificamos e documentamos o resultado negativo CLT → RH com dados explícitos."
- "Decompomos quantitativamente a variância sub-Poissoniana dos gaps em componentes geométrica e aritmética."

### Tom do artigo
Rigoroso, modesto, computacional. Evitar linguagem grandiosa.
Enfatizar que os resultados são **consistentes** com a RH, não provas.
O resultado mais forte (Artigo 1, $C_k = \mathcal{O}(k)$) é independente da RH.
