# T-275 — resultado (cientifico-T275-s1, 2026-10-27)

Estado de execucao: **passou**, no sentido do `instrucoes.md` §5: o criterio de morte de `tarefa.md`, pela leitura pre-registrada em §4, **disparou**, e o resultado sai como registro congelado mais achados fora dos objetivos. Rigor: R1. `passou` nao significa que algum dos tres resultados esteja correto: nenhum foi verificado por este projeto (Lean nao compilado, certificado Python nao executado, provas nao reproduzidas).

Citacoes de excerto: `[LIDO — excerto <arquivo>, linha n]`; o arquivo esta em `bundle/arquivos/fontes-t275/ext/excertos/` (no repositorio vivo: `research/tarefas/T-275/fontes-externas/excertos/`). Todo trecho entre aspas foi conferido por `node research/tarefas/T-275/outbox/codigo/verifica-trechos.js` -> `tabelas/verifica-trechos.txt`: **33 trechos achados, 0 ausentes, controles negativos achados 0 de 4**; motor `String.prototype.includes` (JavaScript, sensivel a caixa).

**Predicao (escrita antes da tabela; nao e criterio).** Esperava que ao menos a frase do draft da Frente C que chama FGKMT de estado da arte ficasse superada, e que nada ligado a Paley/clique fosse tocado pelo item 9.

## 1. Os tres resultados

### 1.1 openai/PrimeGaps186 (`61340d0b74163003b32756bb16e91d9209a5e330`)

**Enunciado** (README): liminf (p_{n+1} − p_n) <= 186, via DHL[40,2], com a ressalva `[LIDO — README integral]` de que "The Lean results remain **conditional on three explicit input axioms**".

**Os tres axiomas** (`Challenge.lean`, `README`):
1. `PrimeGap186.kloosterman3_bound`: |Kl_3(c;p)| <= 3 para todo primo p e c != 0 (soma de Kloosterman de posto 3, normalizada por 1/p). O README atribui a Deligne, como em Katz, *GKM*, Teorema 4.1.1(1)-(2), p. 49. **Teorema publicado** segundo o README; o executor nao leu Katz. `[LIDO — README; Challenge.lean, axioma l.48]`.
2. `PrimeGap186.kloosterman2_correlation_bound`: |soma_{t != 0,-1} K_2(A/t;p) K_2(B/(t+1);p)| <= 8 p sqrt(p) para todo primo p e A,B != 0. O README atribui a Fouvry–Kowalski–Michel, Proposicao 2. O enunciado do excerto FKM — "Proposition 2. For any prime p and any α, β ∈ Fp×, we have" com cota 8 p^{1/2} para a soma normalizada — **coincide** com o axioma, a menos da normalizacao (o README explica que Kl_2 normalizado = K_2/sqrt(p)); a conferencia de normalizacao e minha, por leitura, nao por comando. **Teorema publicado** (FKM 2013, com Deligne); o excerto diz tambem que Zhang usou esta estimativa para lacunas limitadas. `[LIDO — excerto fkm-prop2, l.3-12 do excerto]`.
3. `PrimeGap186.physical_integral_bounds`: "assumes 104 outer and 45 inner physical-integral upper bounds, plus three cap bounds". **Nao e teorema publicado nem teorema do Lean**: e entrada numerica cuja unica sustentacao declarada e o certificado Python (`prime_gap_186_certificate.py`, nao baixado, nao executado) e o PDF de 23 paginas `short_gaps_numerics.pdf` (resumo e §1.1 lidos pelo executor da etapa 0 fora do bundle; o resumo do PDF, lido na etapa 0 e fora do bundle, declara margem normalizada maior que 1/50000 [relato do executor da etapa 0]). O README diz que uma corrida bem-sucedida "does not discharge any Lean axiom". Nenhuma verificacao independente declarada (`formalization.yaml`: `review: status: "self-assessed"`, "No independent human semantic review").

**Comparacao com o estado da arte.** Polymath 8b, arXiv:1407.4897 `[LIDO — abstract, via resumo parafraseado do WebFetch; corpo nao lido]`: H_1 <= 246 **incondicional**; H_1 <= 12 sob Elliott–Halberstam (Maynard); **6** sob Elliott–Halberstam generalizada. O 186 do repositorio e **condicional** a um axioma numerico nao provado em Lean e nao verificado por terceiro; **nao** e comparavel como "melhora 246": ele fica entre 246 (incondicional) e 6 (condicional a conjectura), e o que o separa do 246 e justamente o axioma 3. O artigo principal "Improved short gaps between primes" (ref. [8] do PDF) **nao esta no repositorio e nao foi achado**: a prova de que os axiomas implicam DHL[40,2] nao foi lida; `PrimeGaps186.lean` (10312565 B) tambem nao.

### 1.2 openai/LongGapsBetweenPrimes (`03a1190d0bc5502d9f54eeb60ad3e45e22b0df0b`)

**Enunciado** `[LIDO — excerto long_gaps, l.29-31]`: "There is an absolute constant c > 0 such that, for all" X grande, G(X) >= c log X (log_2 X)^2 log_4 X / (log_3 X)^2, G(X) = maior lacuna entre primos consecutivos <= X, log_j = log iterado j vezes. Profundidade: `[LIDO — texto completo de long_gaps.pdf (8 paginas) pelo executor da etapa 0; excerto no bundle cobre resumo, §1, §2 inicio e §3 ate (3.1)]`. O §4 (Proposicao 1.2) foi lido na etapa 0, **nao verificado**, e nao esta no bundle: nenhuma afirmacao sobre ele alem do enunciado. `formalization.yaml`: `review: status: "self-assessed"`, sem axiomas alem dos tres padrao.

**Comparacao com a literatura como o proprio artigo a cita** (o bundle nao tem FGKMT; a atribuicao e do artigo): Rankin: log X log_2 X log_4 X / (log_3 X)^2 `[excerto l.14-17]`; FGKMT (JAMS 2018, 31, 65-105): log X log_2 X log_4 X / log_3 X `[excerto l.20-22]`; Teorema 1.1: "This improves (1.1) by a factor log2 X." `[excerto l.32]`. Pelas formulas: nova/FGKMT = log_2 X / log_3 X, que tende a infinito, com crescimento lentissimo. **Anomalia:** a cota atribuida ao "GPT 5.6 Sol" `[excerto l.23-27]` esta escrita com `log_4 X` no **denominador** (renderizacao da pagina 1 conferida pela imagem na etapa 0), o que seria menor que a de FGKMT e contradiz "improving the work of Ford, Green, Konyagin and Tao and the subsequent joint work with Maynard". O texto nao resolve; **nao usei essa cota**. Teste que distingue erro de digitacao de outra leitura: ler [13] (GPT 5.6 Sol, no site Erdős Problems), fora do bundle.

**Metodo (so o que o excerto sustenta).** Construcao de Erdős–Rankin (`3. The Erdős–Rankin construction`, excerto l.51): escolhe-se uma classe residual a_p por primo p <= x (a_p = 0 para p <= w e z < p <= x/2; gulosa para w < p <= z, "removes at least a 1/p fraction of the remaining positions"), cobrindo quase todas as posicoes de [1, H], H ~ x (log x)^2 log_3 x / (log_2 x)^2; o teorema chines dos restos fixa b; as posicoes que sobram (|S| <= delta x) sao tratadas pela Proposicao 1.2 com **primos auxiliares em (z, y]** `[excerto l.47]`, y = exp((log x)^C), acima de x. Consequencia que o excerto sustenta: o intervalo composto de comprimento H **nao** e coberto so por primos <= x, logo o resultado **nao** e uma cota para a funcao de Jacobsthal j(P_k) de um primorial.

**Jacobsthal (ausencia).** Varredura do texto completo de long_gaps.pdf (`pdftotext -layout -enc UTF-8`, 29317 B, 1 arquivo, 0 ilegiveis; motor `rg-harness` ripgrep 14.1.1): **zero hits** para `Jacobsthal`, `covering system`, `primorial`, `Maier`, `Pomerance`, `Iwaniec`; controles `Konyagin` (4) e `Erdős–Rankin` (2) reencontrados (`varreduras/long_gaps-ausencia.txt`, `COMANDOS.md` §E). E afirmacao sobre o texto `pdftotext`, nao sobre o PDF.

### 1.3 openai/ten-proofs, item 9 (`94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6`)

**Enunciado** `[LIDO — excerto ten-proofs-cap9, §1 e Teorema 1.1]`: R_k(3) = menor N tal que toda coloracao das arestas de K_N com k cores tem triangulo monocromatico; existe c > 0 com R_k(3) >= (c k^{1/3} / log k)^k para todo k >= 2; com a cota superior fatorial classica, R_k(3) = k^{Θ(k)}, logo lim R_k(3)^{1/k} = +∞ (resolve o problema 183 de Erdős, segundo o README). O catalogo declara `erdos_problem_183_explicit` em `main_results` (`review: status: "agent-reviewed"`). **Estado da arte anterior**, segundo o capitulo: "Rk(3) ≥ 380k/5 − O(1)" (excerto) e (2) a cota superior fatorial. Profundidade: `[LIDO — capitulo 9 inteiro (§1-§3) pelo executor da etapa 0; excerto no bundle cobre resumo, introducao, Teorema 1.1, esboco §1.1 e inicio de §2]`; `MulticolorTriangleRamsey.lean` nao lido; prova nao verificada. O capitulo diz "The saturated-matrix construction is not new; its application to R(3, . . . , 3) is." (excerto): a tecnica (matrizes saturadas, cobertura de coordenadas, paletas separadas) vem de Alon–Ben-Eliezer–Shangguan–Tamo e Chakraborty et al., segundo o proprio texto.

**Ausencia:** varredura de `ten-proofs-oai.pdf` inteiro (253 paginas, 915105 B, 1 arquivo): zero hits para `Paley`, `Jacobsthal`, `quadratic residue`, `circulant`, `clique`, `R(k, k)`, `R(3, 10)`; controle `Shannon` reencontrado (6) (`varreduras/ten-proofs-termos.txt`).

## 2. Mapeamento por objetivo

Controle de presenca nos objetivos: `varreduras/objetivos-termos.txt` — `OBJETIVOS.md` (1 arquivo): **zero hits** para `gap`, `lacuna`, `Jacobsthal`, `Ramsey`, `Paley`, `cobertura`, `bacia`, `Erdős`, `Cramér`; controle `primorial` reencontrado (3). O texto do dono **nao nomeia** os temas dos tres resultados. A ligacao so existe por documento de apoio (por exemplo, `paper_primorial_dilation.md`, citado no Objetivo 6, que cita Zhang).

| objetivo | afirmacao do projeto sob ele | relacao com os tres resultados |
|---|---|---|
| 1 Geracao de primos (roda primorial) | nenhuma sobre gaps assintoticos | **intocada**. A funcao de Jacobsthal importaria para a roda, mas o artigo de lacunas longas nao a trata (varredura) e nao da cota para j(P_k) |
| 2 Primalidade O(1) | nenhuma | intocada |
| 3 Fatoracao | nenhuma | intocada |
| 4 ECDLP | nenhuma | intocada |
| 5 Termodinamica/entropia dos primos | C-050/C-051 (estatistica local de gaps, Poisson×S2, nao GUE; REGISTRY l.171-176) | **intocada**: sao estatisticas de gaps tipicos em escalas finitas; a cota de G(X) e sobre o maior gap, assintotica |
| 6 RH (primorial dilation) | `paper_primorial_dilation.md`: P4 apoiada por "Zhang (2014, incondicional): BDH vale além de $x^{1/2}$" e pede bounds sub-Weil | **complementada, nao tocada**: o axioma de Deligne (Weil-tipo) do PrimeGaps186 nao e um bound sub-Weil; nada do item P4 muda |

### 2.1 Afirmacoes pre-registradas (`instrucoes.md` §4, G1-G9)

| id | afirmacao | classe | base |
|---|---|---|---|
| G1 | `draft_artigo_fase1.tex` l.218: "The state-of-the-art lower bounds on maximal prime gaps ... Ford, Green, Konyagin, Maynard, and Tao" | **superada** (condicional a correcao do Teorema 1.1) | trecho do projeto: o proprio; trecho externo: excerto long_gaps l.29-32. Fora dos seis objetivos. Frase de um draft; nao e claim do REGISTRY |
| G2 | `conexao_cramer_crt.md`: "Esta sessão demonstrou que gaps maximais naturais SÃO bacias CRT naturais." / "## Teorema Descoberto" | **sem precedencia, parcial**: so a *ideia* de cobrir por classes residuais + CRT, que e a construcao de Erdős–Rankin (excerto l.51 e l.82, "By the Chinese remainder theorem, choose 0 ≤ b < Q") e cujos autores o proprio artigo da Frente G ja traz na bibliografia (Westzynthius, Rankin, FGKMT; `COMANDOS.md` §B). A formula empirica R(g,p) = Σ1/q + δ (24 gaps, RMSE 0,022): **intocada**. Fora dos objetivos. Na leitura conservadora vale "sem precedencia" para a palavra "descoberto"; nao e retratacao |
| G3 | `RESUMO.md` Frente G, proximos passos 6 ("Comparar com literatura: ... Ford-Green-Konyagin") e bloqueador | **complementada**: ha agora, alem de FGKMT, a cota do Teorema 1.1; a comparacao com Jacobsthal exatos ja perdeu precedencia em T-226 (nao refeita) |
| G4 | C-020 Frente C: K_crit ≈ 0.43·π(B)²; CCL: "K_crit(B) ~ 1.93 * p_B" (revisao_final l.97: "o ratio K/p_k cresce (2.65 para k=25)") | **intocada por estas fontes**: o texto lido nao trata de j(P_k). T-226 ja mediu a tabela publicada de Ziller e rebaixou o 0.43; o 1.93·p_B e uma segunda afirmacao de Jacobsthal (linear) que a propria `revisao_final.md` marca como ajuste simples; relacao com a literatura de Jacobsthal e assunto de T-226/T-227, **nao** destes tres repositorios |
| G5a | `uniformidade_elliott_halberstam.md` §5: "**Território novo:** Não existe na literatura um resultado de tipo BV com nível $> 1/2$ para qualquer família de módulos" | **sem precedencia** — por contradicao **interna**, anterior a esta tarefa e **independente** dos tres repositorios: o mesmo documento (§3) diz que "A maquinaria de Zhang (2013) e Maynard-Tao (2013) para gaps entre primos usa uma versão de BV com" nivel > 1/2, e `paper_primorial_dilation.md` cita Zhang para BDH alem de x^{1/2}. O excerto FKM confirma que Zhang usou estimativa de Kloosterman para lacunas limitadas. Fora dos objetivos (Objetivo 6 indireto) |
| G5b | `artigos/06_tensorial_uniformity/en/main.tex` l.318, problema aberto 3: "can be used in the Maynard--Tao sieve for bounded gaps between primes." | **perde precedencia, parcial, pela literatura** (Polymath 8b: H_1 <= 246 incondicional `[LIDO — abstract]`), **nao pelo PrimeGaps186**: a *finitude* das lacunas ja nao e questao; resta a questao de constante (o 186 condicional nao altera a conclusao). Fora dos objetivos |
| G6 | IPR `primos_ramsey...md` l.110: "S(n) ≤ R_n(3) − 2" | **complementada**: a desigualdade continua verdadeira; o capitulo 9 nao fala de numeros de Schur no corpo (varredura: `Schur` so em referencias, l.17424-17500 do texto); R_k(3) superexponencial nao implica cota para S(k) |
| G7 | `artigos/09_paley_clique_ramsey` (cotas de R(k,k), duas cores), C-021, C-086 (R(3,10)), lab inevitabilidade | **intocada**: objeto distinto (duas cores, grafos de Paley, cliques; o item 9 e k cores, triangulo, k grande); metodo do cap. 9 (matrizes saturadas, paletas) sem relacao com residuos quadraticos (varredura: zero `Paley`, `quadratic residue`, `clique`). A precedencia da escada de Paley nao e afetada |
| G8 | REGISTRY (varredura por `gap`, `Jacobsthal`, `Ramsey`, `Paley` no bundle; `tabelas/registry-termos.json`, 1 arquivo, controle C-020) | `gap` 10 hits: C-051, R-07, F-06 e usos nao-primos (C-105 gap espectral, C-110, F-04); `Jacobsthal` 1 hit (C-020, l.116); `Ramsey` 7 / `Paley` 12 (F-09, C-021, C-086). Nenhuma outra afirmacao sobre cota assintotica de G(X) nem sobre R_k(3): **intocadas** |
| G9 | Objetivos 1-6 | ver tabela acima |

## 3. Criterio de morte

`tarefa.md`: morre se "nenhuma afirmacao do projeto sob os objetivos ficar superada, contradita ou sem precedencia". **Leitura pre-registrada** (`instrucoes.md` §4): so conta afirmacao ligada a um objetivo por texto do dono ou dossie. Nenhuma das afirmacoes superadas ou sem precedencia (G1, G2, G5a, G5b) esta ligada a O1-O6 por texto do dono (varredura D: o texto nao nomeia os temas); a unica ligada (Objetivo 6, `paper_primorial_dilation.md`, via Zhang) saiu **complementada**. **Portanto o criterio disparou** e o resultado e o registro congelado. Ressalva: nao verifiquei se algum dossie de claim (C-020, C-050) declara ligacao a um objetivo; se declarar, G4/G5 mudam de leitura e o criterio pode nao disparar. Os achados G1, G2, G5a, G5b valem registrar mesmo assim (ver §4).

## 4. Achados fora dos objetivos (proposta, nao edicao)

1. G1: nota datada de que a frase "state-of-the-art" sobre FGKMT esta superada pelo Teorema 1.1, **condicional** a correcao do manuscrito (proposta 1).
2. G2/G5a/G5b: tres precedencias (ver proposta 2).

## 5. Limitacoes e o que ficou fora

Nada dos tres foi verificado; nada foi executado; o artigo principal de PrimeGaps186 e o corpo de Polymath 8b e FGKMT nao foram lidos; o `log_4` da cota "GPT 5.6 Sol" ficou como anomalia; leitura de FKM limitada ao enunciado; a leitura de Polymath vem de resumo parafraseado (nao verbatim). Varreduras do projeto: 2156 arquivos legiveis em 7 raizes, 82 ilegiveis (36 pdf, 46 png); `research/tarefas/`, `oportunidades/` e outras nao varridas. `varredura-2` (195133 B) ficou fora do bundle por orcamento; so as contagens em `COMANDOS.md` §B estao no bundle.

## 6. Transferencia

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.** Estrutura: cobertura gulosa de um intervalo por uma classe residual por primo (a fracao 1/p removida por passo, no excerto) como **linha de base** para cobertura otimizada. Frente candidata: Frente G (annealing de fases, lacuna composta de 1726 em B=307). Custo: baixo (implementar a escolha gulosa para B <= 307 e comparar com o annealing). Risco de falsa analogia: alto — a escolha gulosa do artigo serve a um regime assintotico com primos auxiliares fora do crivo, nao ao problema finito com B fixo; e transferencia gera hipotese, nao prova.
