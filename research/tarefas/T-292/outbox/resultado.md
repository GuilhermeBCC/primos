---
id: RES-T-292
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-292
ator: cientista-t292
criado_em: 2026-11-23
atualizado_em: 2026-11-23
---

# RES-T-292 — verificação independente da Proposição 4.1 de Liu–Wu–Yang na faixa `D ≤ C√x` (H1*, OP-981, passo 1)

**Estado de execução: `passou`.** Rigor: **R2** (prova escrita e refeita por mim, com a álgebra de expoentes e a identidade de Vaughan conferidas por comando; três lemas clássicos entram **citados, não relidos**, e um passo (a separação de variáveis por Perron) entra como esboço — §4.6). `passou` é estado de **execução**, não "hipótese provada": a prova abaixo é **minha reconstrução** de um argumento de terceiros, **não foi refereada por ninguém além do `revisor-critico` desta tarefa** (quando o parecer existir), e não é verificação formal.

**Esta entrega não aplica nada.** Não toquei em dossiê, lab, `fontes-legadas/`, `README.md` nem `OBJETIVOS.md`. As notas saem prontas em `propostas.md`, com o lugar exato. Autoria: a hipótese, a forma candidata e a linha de pesquisa são de **Guilherme Farias Lima**. A Proposição 4.1 e a 3.1 de Liu–Wu–Yang, o Lema 2.1 de Fouvry–Iwaniec, o lema de Vaaler, a identidade de Vaughan, o teste da segunda derivada de van der Corput e o teorema dos números primos são de terceiros e levam o crédito dos autores.

## 1. Veredito

1. **Ma–Wu eq. (5.16): NÃO LIDO.** O corpo do artigo (Period. Math. Hung. 83 (2021) 39–48, DOI 10.1007/s10998-020-00359-6) está atrás de paywall do editor; só o resumo público foi lido (§3). **Vão de literatura registrado** (propostas, bloco C). Não foi preciso para a prova: refiz o termo tipo I por conta própria (§4.2).
2. **LWY confirmada por prova própria na faixa que importa.** Refiz por escrito, com expoentes, os termos tipo I e tipo II com o par `(1/2,1/2)` (Vaughan, Vaaler, segunda derivada, Cauchy–Schwarz com agrupamento), em `x^(3/7) ≤ D ≤ C√x` (§4). **Confirma** `(x³D²)^(1/9)` (tipo I), `(x²D⁷)^(1/12)` (tipo II), o cruzamento em `x^(6/13)` e `D^(5/6) ≤` tipo II sse `D ≤ x^(2/3)`; álgebra em frações exatas: `node codigo/expoentes-prova-propria.js` (todas as igualdades OK). Resultado: `Σ_{p≤C√x} ln p·ψ(x/p) ≪_{C,ε} x^(11/24+ε)`, que **implica** `o(√x)` e, portanto, H1*. (11/24 é melhor que o `6/13` de `RES-T-290` porque aquele corte trivial não era necessário; ver §4.5, discordância 5.)
3. **Versão publicada: existe, mas não pude lê-la.** LWY foi publicado: Indag. Math. 33 (2022), nº 2, 388–396, DOI 10.1016/j.indag.2021.09.005 [relato: resultado do WebSearch, confirmado pela resposta do Crossref a essa URL] (§3). A página do editor devolveu HTTP 403; **não comparei o enunciado da Prop. 4.1 publicado com o do preprint v1**. A página `abs` do arXiv lista só v1.
4. **O que isso muda para as notas.** A condição "se LWY 4.1 estiver certa" pode passar a **"verificada por derivação independente nesta faixa, com as ressalvas de §4.6"**: a conclusão `o(√x)` não depende mais de LWY 4.1 nem de Ma–Wu (5.16), e sim de três lemas clássicos citados e de uma reconstrução escrita aqui. Não é prova formal e não promove claim.

## 2. Hipótese, pré-registro e critério de morte

**Critério de morte da tarefa (`tarefa.md`, literal):** abandona se, depois de uma tentativa de reprodução do termo tipo I a partir do par `(1/2,1/2)` e da identidade de Vaughan, o expoente `(x³D²)^(1/9)` não se confirmar, **ou** se o texto de Ma–Wu não puder ser obtido (então é vão de literatura, registrar).

- **Cláusula 1 (expoente): não disparou.** O balanço `D/H = D^(1/3)(Hx/D)^(1/2)` dá `H = D^(7/9)x^(−1/3)` e valor `(x³D²)^(1/9)`; conferido em frações exatas em `d = 3/7, 6/13, 47/100, 1/2` (`expoentes-prova-propria.js`).
- **Cláusula 2 (texto de Ma–Wu): DISPAROU, literalmente.** O corpo não pôde ser obtido. A própria cláusula diz o que fazer ("é vão de literatura, registrar"), e o dono, na ordem de 2026-11-23 desta tarefa, mandou registrar e seguir para a prova própria. **Leitura que adoto, declarada para o crítico julgar:** a cláusula 2 é de **acesso a fonte**, não refuta a hipótese; por isso a tarefa foi até o fim, com o vão registrado. Se o crítico ler a cláusula 2 como "abandonar", o conteúdo desta entrega continua válido como relato do que foi feito antes do abandono; a decisão é dele, não minha.

**Pré-registros.** Cada `codigo/*.js` traz hipótese, predição, critério de sucesso e critério de morte no cabeçalho, gravados antes da primeira execução de cada arquivo (verificável só pelo cabeçalho, não por mtime: mesma lacuna que `RC-T-288` achou e `RES-T-290` repetiu). **Exceção declarada:** `contagem-lema21-assintota.js` foi escrito **depois** de ver o resultado de `contagem-lema21.js` (§5.4), e diz isso no próprio cabeçalho.

## 3. Literatura: o que foi lido, o que não foi, e como se buscou

| fonte | profundidade | o que sustenta |
|---|---|---|
| Liu, Wu e Yang, *A variant of the prime number theorem*, arXiv 2105.10844 **v1** (23/mai/2021) | **[LIDO — texto completo (§§1–5, referências), via `pdftotext` do PDF e HTML ar5iv; fórmulas conferidas no HTML]**; PDF sha256 `8da5a58a52cc99da472f3724d7a6ad459ee3e841236095bddecfc55c1dd93d24` (mesmo digest que `RES-T-290`), HTML ar5iv sha256 `db2e2876aca99fb2519fc11d78e617e2f49b3e49d8b5f57452a7ed3f5d028c95` | o enunciado (4.2)–(4.3), a prova de 3.1 e de 4.1, a comparação ponto a ponto de §4.5 |
| Ma e Wu, *On a sum involving the Mangoldt function*, Period. Math. Hung. 83 (2021) 39–48 | **[LIDO — só o resumo público da página do editor]**: `Σ_{n≤x} Λ([x/n]) = x Σ_{d≥1} Λ(d)/(d(d+1)) + O_ε(x^(35/71+ε))`. **Corpo NÃO obtido** (paywall). Nas referências de LWY é a `[11]` ("On a sum involving the von Mangoldt function", mesmo volume e páginas), a fonte da eq. (5.16) citada em (4.10) | nada além do resumo; o termo tipo I foi refeito (§4.2) |
| Indag. Math. 33 (2022) 388–396 (versão publicada de LWY) | **[NÃO LIDO]**: HTTP 403 da página do editor. Só metadados do Crossref: título, volume, páginas, **17** referências (o mesmo número que o v1; incluem Ma–Wu e Ma–Sun), sem campo `update-to` nem `relation` | existência da versão publicada |
| Fouvry e Iwaniec, *Exponential sums with monomials*, J. Number Theory 33 (1989), Lema 1 | **[SÓ CITADO em LWY Lema 2.1]**; original não lido | contagem `D(M,N;δ)`; conferida só numericamente (§5.4) |
| Vaaler (via Graham–Kolesnik Teorema A.6), Vaughan 1980 fórmula (3), van der Corput (teste da segunda derivada) | **[SÓ CITADOS]** (os dois primeiros em LWY Lemas 2.3 e 2.2; o terceiro é teorema clássico que usei de memória, sem reabrir fonte nesta tarefa) | passos 4.1–4.3 |

**Busca de versão corrigida e de Ma–Wu: motor, consultas, denominador e controle (§2.10).**
- **Motores:** `WebSearch` do ambiente; `WebFetch` à página `https://arxiv.org/abs/2105.10844`; `curl` à API pública do Crossref (`api.crossref.org/works/<DOI>`) e à API do arXiv (`export.arxiv.org/api/query`).
- **Consultas literais (2026-11-23):** (1) `Ma Wu "On a sum involving the Mangoldt function" Periodica Mathematica Hungarica arXiv`; (2) `Jing Ma Jie Wu "sum involving the Mangoldt function" Λ([x/n]) 35/71 hal.science OR arxiv pdf`; (3) `Liu Wu Yang "A variant of the prime number theorem" Indagationes Mathematicae 2022 Λ([x/n]) 9/19`; arXiv API `all:"sum involving the Mangoldt function"` (devolveu 1 resultado, `2302.05870v1` [relato: saída do `curl` à API do arXiv], não relacionado) e `au:Wu_J AND au:Ma_J AND all:Mangoldt` (devolveu 0 resultados).
- **Conclusões que isso sustenta:** *presença* — LWY tem versão publicada (Crossref, resposta direta com DOI e volume); Ma–Wu tem versão publicada com resumo (35/71). **Não** sustenta ausência de preprint de Ma–Wu em arXiv/HAL: o zero das duas consultas arXiv API **não tem controle positivo** (não rodei a mesma consulta para um título que sei estar no arXiv; a rede foi usada só antes de congelar o bundle) e o denominador é "dois resultados de API, sem varredura", logo **nada se afirma** sobre ausência de cópia aberta.
- **Tentativa negada.** Uma terceira tentativa (páginas do ResearchGate e `fulltext.html` do Springer, com cabeçalho de navegador) foi **negada pelo sistema de permissões** como acesso não autorizado; **não insisti nem contornei**. Só o que a página pública do Springer já devolvera foi lido (o resumo).
- **Sobre "versão corrigida":** nenhuma errata foi **encontrada**; isso é "o Crossref não registra `update-to`/`relation` para o DOI", **não** "não há errata" (o Crossref pode não cobrir erratas do editor).

## 4. A prova refeita (minha, com expoentes)

**Notação.** `ψ(t) = {t} − 1/2`; `e(t) = e^(2πit)`; `Λ` é von Mangoldt; `D = x^d`; `d ∼ D` é `D < d ≤ 2D`; `S(x,D) = Σ_{d∼D} Λ(d) ψ(x/d)`. `ε > 0` arbitrário e fixo; `≪` pode depender de `ε` e de `C`. Frações de expoente em `x` são sempre quantidades `e` com cota `x^e`.

**Teorema P (o que provo).** Para `C ≥ 1` fixo, uniformemente em `x ≥ 3` e `x^(3/7) ≤ D ≤ C√x`:

`S(x,D) ≪_{C,ε} x^ε ( (x²D⁷)^(1/12) + (x³D²)^(1/9) )`.

Em `D ≥ x^(6/13)` o primeiro termo domina e é a eq. (4.3) de LWY com `δ = 0` na faixa `D ≤ C√x`; em `D ≤ x^(6/13)` domina o segundo.

### 4.1 Decomposição de Vaughan (conferida por comando)

Seja `U = V = D^(1/3)`. Para `n > V`:
`Λ(n) = A₁(n) + A₂(n) + A₃(n)`, `A₁(n) = Σ_{b|n, b≤U} μ(b) log(n/b)`, `A₂(n) = −Σ_{bc|n, b≤U, c≤V} μ(b)Λ(c)`, `A₃(n) = +Σ_{b|n, b>U} μ(b) Σ_{c|n/b, c>V} Λ(c)`.

**Conferência por comando:** `node codigo/vaughan-identidade.js > tabelas/vaughan-identidade.saida.txt`. Para `U = V ∈ {3,5,10,20,30}` e todo `n ∈ (V, 40000]`, o erro máximo da identidade com o sinal `+` em `A₃` é `≤ 1,421e−14`, e com o sinal `−` é `≥ 2,119e+1`: o sinal `+` é o certo. Ground truth no output: `π(10⁴) = 1229`. **O que isso exercita:** a identidade como está escrita acima, para `n ≤ 40000`; **não** exercita a classificação em tipo I e tipo II, que é argumento (abaixo).

Somando `Λ(n)ψ(x/n)` em `n ∈ (A,B]` com `A ≥ D`, `B ≤ 2,001D`:
- `A₁`: `Σ_{b≤D^(1/3)} μ(b) Σ_{k: bk∈(A,B]} (log k) ψ(x/(bk))` — **tipo I**, `k ∼ D/b ≥ D^(2/3)`, peso suave `log k`.
- `A₂`: `−Σ_{r≤D^(2/3)} c(r) Σ_{k: rk∈(A,B]} ψ(x/(rk))`, com `c(r) = Σ_{bc=r, b≤U, c≤V} μ(b)Λ(c)`, `|c(r)| ≤ log r`. Para `r ≤ D^(1/3)`: **tipo I** (peso 1). Para `D^(1/3) < r ≤ D^(2/3)`: soma **bilinear** com `r ∼ M` e `k ∼ N = D/M ∈ [D^(1/3), D^(2/3))`, coeficiente `1` em `k` (**tipo II**).
- `A₃`: `Σ_{b>U} Σ_{e>V} μ(b) β(e) ψ(x/(be))`, `β(e) = Σ_{c|e, c>V} Λ(c)`, `|β(e)| ≤ log e`; como `e ≥ c > V` e `be ≤ B`, vale `b ∈ (U, B/V]` e `e ∈ (V, B/U]`: ambos em `(D^(1/3), 2,001·D^(2/3)]` — **tipo II**.

Isto reproduz a forma da Lema 2.2 de LWY (tipo I com `m ≤ D^(1/3)`, tipo II com `m,n ∈ (D^(1/3), D^(2/3)]`) com a ressalva de que eu parto da identidade padrão com `U = V` e desloco o pedaço `r ∈ (D^(1/3), D^(2/3)]` do `A₂` para o tipo II, enquanto LWY citam Vaughan 1980, fórmula (3), que **não li**. É diferença de rota, não de enunciado. A classificação é **leitura minha, sem comando**.

**Blocos.** Escolho extremos meio-inteiros: `Σ_{d≤y} = Σ_{d<y*}` com `y* = ⌊y⌋ + 1/2`, e blocos `(A_j, A_{j−1}]` com `A_j = ⌊y*/2^j⌋ + 1/2`. A razão entre extremos fica em `2 ± O(1/A_j)`. Isto serve ao passo de separação de §4.3.

### 4.2 Tipo I (minha derivação; Ma–Wu não lido)

Fixe `m ≤ D^(1/3)`. A soma interna é sobre um **único intervalo** `n ∈ I_m = (A/m, B/m]`, de comprimento `L ≍ D/m ≥ D^(2/3)`. (O peso `log n` entra por soma parcial, ao custo de `log x`, porque a cota abaixo vale para qualquer subintervalo.)

(i) **Vaaler** (Lema 2.3 de LWY): `|ψ(t) + Σ_{1≤|h|≤H} c_h e(ht)| ≤ R_H(t)`, `|c_h| ≪ 1/|h|`, e `R_H(t) ≤ (2H+2)^(−1) Σ_{|h|≤H} (1 − |h|/(H+1)) e(ht)` (um polinômio trigonométrico não negativo). Logo
`Σ_{n∈I_m} ψ(x/(mn)) ≪ L/H + Σ_{1≤h≤H} h^(−1) |Σ_n e(hx/(mn))| + H^(−1) Σ_{1≤h≤H} |Σ_n e(hx/(mn))|`.

(ii) **Teste da segunda derivada** (van der Corput, que é o par `(1/2,1/2)`): para `f(n) = hx/(mn)` em `I_m` vale `f'' = 2hx/(mn³) ∈ [λ₂, 8λ₂]` com `λ₂ = hxm²/(4D³)` (usando `n ∈ [D/m, 2,001D/m]`), e `Σ_n e(f(n)) ≪ Lλ₂^(1/2) + λ₂^(−1/2)`. Aqui `Lλ₂^(1/2) ≍ (hx/D)^(1/2)` e `λ₂^(−1/2) = 2D^(3/2)/(m (hx)^(1/2))`, de modo que `λ₂^(−1/2) / (hx/D)^(1/2) = 2D²/(mhx) ≤ 2C²·` (porque `D ≤ C√x`, logo `D² ≤ C²x ≤ C²hxm`). **É aqui que a restrição `D ≤ C√x` entra**; fora dela aparece o termo `x^(−1)D²` de (4.10) de LWY. Conclusão: `|Σ_n e(hx/(mn))| ≪_C (hx/D)^(1/2)`.

(iii) Somando em `h`: `Σ_{h≤H} h^(−1)(hx/D)^(1/2) ≤ 2(Hx/D)^(1/2)`. Somando em `m` com `|α(m)| ≪ x^ε` (limite de divisores):
`Tipo I ≪ x^ε ( D/H + D^(1/3)(Hx/D)^(1/2) )`.

(iv) **Balanço.** `D/H = D^(1/3)(Hx/D)^(1/2)` ⇔ `H^(3/2) = D^(7/6)x^(−1/2)` ⇔ `H = D^(7/9)x^(−1/3)` (precisa `H ≥ 1`, isto é `D ≥ x^(3/7)`), valor
`D/H = D^(2/9)x^(1/3) = (x³D²)^(1/9)`. **Confirma o expoente `(x³D²)^(1/9)`**: conferido em frações exatas (`d = 3/7: 3/7`; `6/13: 17/39`; `47/100: 197/450`; `1/2: 4/9`; todos `= (3+2d)/9`). Para `D < x^(3/7)` o balanço pede `H < 1`; com `H = 1` a cota fica `D + x^(1/2)D^(−1/6)`, e o mínimo desta com o trivial `D` cruza em `d = 3/7` com valor `x^(3/7)`.

**Reproduz LWY?** Reproduz o primeiro termo de (4.10) com `(κ',λ') = (1/2,1/2)`: `(x^(3κ')D^(−2κ'+2λ'+1))^(1/(3κ'+3)) = (x^(3/2)D)^(2/9) = x^(1/3)D^(2/9)` ✓. O quarto termo de (4.2), `x^(κ')D^((−5κ'+2λ'+1)/3) = x^(1/2)D^(−1/6)`, é o caso `H = 1` acima ✓. **Não li (5.16) de Ma–Wu**: esta derivação é independente do texto dele, e a coincidência com (4.10) é verificação cruzada, não leitura.

### 4.3 Tipo II (minha derivação)

Soma `Σ_{m∼M} Σ_{n∼N} a_m b_n ψ(x/(mn))`, `|a_m|,|b_n| ≪ x^ε`, `MN ≍ D`, `D^(1/3)/2 ≤ M ≤ N ≤ 2D^(2/3)`, e, por simetria de `mn`, `M ≤ D^(1/2) ≤ N`.

**Separação de `D < mn ≤ 2D`** (esboço, §4.6): Perron truncado em `T = D²`, extremos meio-inteiros ⇒ custo `log x`, e as fases `(mn)^(it)` entram nos coeficientes, que ficam de módulo `≪ x^ε`. Daqui em diante `m ∼ M` e `n ∼ N` independentes.

(a) **Vaaler.** Reduz a `max_{H'≤H} |S(H')|/H'` mais `D/H`, onde `S(H') = Σ_{h∼H'} Σ_m Σ_n a_{h,m} b_n e(xh/(mn))`, `|a_{h,m}| ≪ x^ε`. (Na versão de LWY os coeficientes de Vaaler estão em `a_{h,m}` do mesmo modo.)

(b) **Cauchy–Schwarz com agrupamento.** Seja `u = h/m`, `Ξ ≍ H'/M` o comprimento da faixa de `u`, e `K ≥ 1` um parâmetro. Particionando a faixa em `K` intervalos de comprimento `Ξ/K` e aplicando Cauchy–Schwarz em `n` e em os grupos:
`|S|² ≪ x^ε NK Σ_{(h,m),(h',m'): |u−u'| ≤ Ξ/K} |E(x(u−u'))|`, `E(g) = Σ_{n∼N} e(g/n)`.

(c) **Contagem** (Lema 2.1 de LWY, de Fouvry–Iwaniec; citado, não relido). Pares com `|u−u'| ≤ 1/M²` (quase-diagonal): `≪ H'M x^ε`, contribuição `≪ x^ε H'MN²K` (cota trivial `|E| ≤ N`). Pares com `|u−u'| ∈ (Δ₀, 2Δ₀]`, `Δ₀ > 1/M²`: `≪ x^ε H'M³Δ₀`.

(d) **Soma exponencial.** Para tais pares `E(g)`, `g = x(u−u')`, tem `f(n) = g/n`, `f'' = 2g/n³ ≍ xΔ₀/N³ =: λ₂` e `Λ₀ = |f'| ≍ xΔ₀/N²`. Com `Δ₀ > 1/M²`, `Λ₀ ≳ x/(M²N²) ≳ x/D² ≳ C^(−2)` (porque `D ≤ C√x`; pior caso das constantes de `MN ≤ 2,001D`). O teste da segunda derivada dá `E ≪ (Λ₀N)^(1/2) + (N/Λ₀)^(1/2) ≪_C (Λ₀N)^(1/2) = (xΔ₀/N)^(1/2)`. Aqui, de novo, `D ≤ C√x` é o que descarta o termo de Kusmin–Landau de LWY (3.9).

(e) **Soma sobre os pares.** `Σ_{Δ₀} H'M³Δ₀ (xΔ₀/N)^(1/2)` é crescente em `Δ₀` e domina em `Δ₀ = Ξ/K = H'/(MK)`:
`x^κ H'^(2+κ) M^(2−κ) N^(1+λ−2κ) K^(−1−κ)` com `κ = λ = 1/2` (é o (3.11) de LWY com `X = xH'/(MN)` substituído). Logo
`|S|² ≪ x^ε ( H'MN²K + x^κ H'^(2+κ) M^(2−κ) N^(1+λ−2κ) K^(−κ) )`.

(f) **Balanço em `K`** (conferido em frações exatas, 36 combinações): `H'MN²K = x^κ H'^(2+κ)M^(2−κ)N^(1+λ−2κ)K^(−κ)` dá `K^(1+κ) = x^κ H'^(1+κ) M^(1−κ) N^(λ−1−2κ)` e o valor comum
`H'² (x^κ M² N^(1+λ))^(1/(1+κ))` — **idêntico a (3.3) de LWY**. No caso crítico `M = N = x^(1/4)`: `K* = H' x^(1/6) ∈ [1, H'M]` ✓. Se `K*<1`, usa-se `K = 1` e fica `H'MN²` (termo de LWY); se `K* > H'M`, a cota é trivial.

(g) **Cota final do tipo II.** Dividindo por `H'²` e tomando raiz:
`Tipo II ≪ x^ε ( D/H + (x^κ M² N^(1+λ))^(1/(2+2κ)) + M^(1/2)N + MN^(1/2) )`.
Com `κ = λ = 1/2`: `(x^(1/2) M² N^(3/2))^(1/3)`. Para `MN = D` e `M ≤ D^(1/2)`: `M²N^(3/2) = M^(1/2) D^(3/2)` é crescente em `M`, máximo em `M = D^(1/2)`: `(x^(1/2) D^(7/4))^(1/3) = (x²D⁷)^(1/12)` ✓ — **confirma a eq. (4.3) de LWY**, termo a termo. Os dois últimos termos são `≤ D^(5/6)` (porque `M ≥ D^(1/3)/2`), e `D^(5/6) ≤ (x²D⁷)^(1/12)` sse `D ≤ x^(2/3)` ✓. Escolho `H = D`, e `D/H = 1`. Conferido por `expoentes-prova-propria.js`: máximo de `t2principal` em `μ = 1/2` e igual a `(2+7d)/12` em `d = 6/13, 1/2, 47/100, 2/3`; termos secundários `≤` principal em `d ∈ {3/7, 6/13, 0,47, 1/2}` (pior expoente secundário `5/12 = 0,41666`).

### 4.4 Soma dos blocos: Corolário (H1*)

**Corolário.** Para `c > 0` fixo, `Σ_{p≤c√x} ln p·ψ(x/p) ≪_{c,ε} x^(11/24+ε)`; em particular `o(√x)`. Para `a ∈ {θ₁,…,θ_k, 1}` e `x = aN`, `c = a^(−1/2)`: `Σ_{p≤√N} ln p·ψ(aN/p) ≪ N^(11/24+ε)`.

*Prova.* (1) Troca `ln p·1_p` por `Λ`: diferença `≤ ½ Σ_{j≥2} ϑ(y^(1/j)) = O(√y log y) = O(x^(1/4) log x)`. (2) Blocos `(A_j, A_{j−1}]` de §4.1 até `A_J ≈ x^(3/7)`; `J ≪ log x`; topo `D₀ ≍ c√x/2`. (3) Em cada bloco com `D_j ≥ x^(3/7)` vale o Teorema P; soma geométrica dominada pelo topo: `≪ c^(7/12) x^(11/24+ε)` (tipo II em `d = 1/2`: `(2+7/2)/12 = 11/24`) mais tipo I em `x^(17/39+ε)` (blocos até `6/13`). (4) O resto `d ≤ 2x^(3/7)` entra pela cota trivial `½ ψ_Chebyshev(2x^(3/7)) = O(x^(3/7))`. O expoente final é `max(3/7, 17/39, 11/24) = 11/24` (`0,42857 < 0,43589 < 0,45833`), conferido por `node codigo/expoentes-prova-propria.js`. ∎

**Aplicação.** Com o Teorema D de `RES-T-290` (que depende de H1* e do Teorema A de `RES-T-288`), o limite `C(N) → (k−1)/2 − ζ(1/2)(Σ_j √θ_j − 1)` fica provado com o erro do passo 1 `O(N^(−1/24+ε))` (de `1/2 − 11/24 = 1/24`, no lugar de `1/26` de `RES-T-290`), **condicionado** ao que §4.6 lista.

### 4.5 Onde reproduzo LWY e onde discordo

| # | passo | reproduz? | conta |
|---|---|---|---|
| 1 | Vaughan, ranges tipo I/II | reproduz (por rota diferente) | §4.1; identidade por comando |
| 2 | Vaaler | reproduz | Lema 2.3 de LWY |
| 3 | tipo II: Cauchy–Schwarz com `T_k`, contagem, (3.7), (3.9), (3.11), balanço em `K`, (3.3) | **reproduz**, linha a linha | §4.3 (c)–(f) |
| 4 | tipo II: `(x²D⁷)^(1/12)` e cruzamento em `6/13` | **reproduz** | §4.3 (g); `expoentes-prova-propria.js` |
| 5 | tipo I `(x³D²)^(1/9)` | **reproduz, por derivação própria** | §4.2; Ma–Wu não lido |
| 6 | condição `H' ≤ M^(β−1)N^γ = N` para aplicar Prop. 3.1 em (4.7) | **discordo da necessidade** | para `δ = 0` essa condição só serve ao termo `δ/…` de (3.8), que é nulo; minha prova não a usa. Não é erro, é folga |
| 7 | termo `X^(−1/2)HMN` de (3.2) em (4.7) | **discordo da transcrição** | por substituição direta `X = xH'/(MN)` obtenho `D^(3/2)x^(−1/2)H'^(−1/2)`, e LWY imprimem `(x^(−1)DH')^(1/2)`. Os dois são `≤ x^(1/4)` em `D = √x` (`1/4 < 11/24`), inofensivos. Minha prova nem tem esse termo na faixa `D ≤ C√x` (§4.3 (d)) |
| 8 | (4.9): "otimizando `H'` em `[1, D^(1/2)]` sai `(x^(−1)D²)^(1/3)`" | **discordo da forma, não do resultado** | o balanço pede `H' = (Dx)^(1/3) > D^(1/2)` quando `x > D^(1/2)`; no extremo `H' = D^(1/2)` o termo `DH'^(−1)` vale `D^(1/2)`, **maior** que `(D²/x)^(1/3)`. Como `D^(1/2) ≤ D^(5/6)`, o termo é absorvido e (4.2) segue. Nada muda para (4.3) |
| 9 | corte trivial em `x^(6/13)` de `RES-T-290` Teorema C | **discordo** | desnecessário: (4.2) vale em `1 ≤ D ≤ x^(2/3)`, e abaixo de `x^(6/13)` o tipo I `(x³D²)^(1/9) ≤ x^(17/39)` domina o tipo II; o corte entra em `x^(3/7)`. Expoente final `11/24 < 6/13` (diferença `1/312`). **Não pede ação nas notas**: `6/13` continua verdadeiro a fortiori |

**Resumo da discordância.** Nenhuma discordância afeta (4.3) na faixa `D ≤ C√x`. As de #7 e #8 são de redação em LWY v1; #6 é folga; #9 é de `RES-T-290`, não de LWY.

### 4.6 Quanto disto é lema externo, esboço ou leitura (o crítico deve atacar aqui)

1. **Lema de Vaaler** (§4.2 (i), §4.3 (a)): citado, [só o enunciado em LWY Lema 2.3]; original (Graham–Kolesnik, Teorema A.6) não lido.
2. **Teste da segunda derivada de van der Corput** (§4.2 (ii), §4.3 (d)): teorema clássico, **usado de memória**, fonte não reaberta nesta tarefa. É a forma `Σ ≪ Lλ₂^(1/2) + λ₂^(−1/2)` para `λ₂ ≤ |f''| ≤ αλ₂`; as constantes em `α` contam.
3. **Lema 2.1 de LWY / Fouvry–Iwaniec** (contagem de quadruplas, §4.3 (c)): citado; original não lido. **Conferido numericamente** (§5.4): razão `contagem/(MN log(2MN) + (MN)²δ)` com máximo `1.920` [saída do script, ponto decimal] em 30 células `(M,N,δ)`; o termo principal tem constante `c = 2` (quadratura, `2,000000`) e a razão **converge** a ela (§5.4). Isso apoia a constante, não a prova para `M,N` grandes.
4. **Separação de `D < mn ≤ 2D` por Perron** (§4.3): **esboço**, que não escrevi por inteiro nem conferi por comando. Usa extremos meio-inteiros (§4.1) e `T = D²`; é o passo "ao custo de `log x`" de LWY. Defeito aqui contamina o tipo II.
5. **Classificação em tipo I e tipo II** (§4.1): leitura minha, sem comando; a identidade, sim, por comando.
6. **Limites de divisores** `|α(m)|,|β(e)| ≪ x^ε`: clássico, de memória.
7. **A prova inteira é minha reconstrução, escrita aqui em um turno, e não foi lida por terceiro.** Vale o que valem os lemas acima e a leitura do crítico.

## 5. Números e comandos

Todos os números abaixo vêm dos scripts de `codigo/`, regeneráveis: `node codigo/<arquivo>.js > tabelas/<arquivo>.saida.txt`.

### 5.1 Álgebra de expoentes: `expoentes-prova-propria.js`
Frações exatas (BigInt). 28 linhas `OK` (`grep -c '^OK'`), zero `FALHA`. Quantidade: expoente `e` com cota `x^e`, `D = x^d`. Pontos de interesse: tipo I `= (3+2d)/9` em `d = 3/7, 6/13, 47/100, 1/2`; tipo II máximo `(2+7d)/12` em `μ = 1/2`; cruzamento `d = 6/13` valor `17/39`; `11/24 = 0,45833`, `6/13 = 0,46154`, diferença `1/312`; K-balanço em 36 combinações.
**O que o ancoramento exercita:** a aritmética de expoentes e as igualdades algébricas do balanço; **não** exercita a validade dos lemas citados nem a classificação em tipos. Uma perturbação que mexa na hipótese do lema (por exemplo, trocar o par `(1/2,1/2)` por outro) **move** as igualdades, então o script não é tautologia sobre o par escolhido: ele recalcula com `κ = λ = 1/2` e confere a igualdade com `LWY (3.3)`.

### 5.2 Identidade de Vaughan: `vaughan-identidade.js` (§4.1).

### 5.3 Sanidade numérica da cota de `Λ·ψ`: `sanidade-numerica-lambda-psi.js`
**Ground truth no output:** `π(10⁶) = 78498`, `π(10⁷) = 664579`, `ψ_Chebyshev(10⁶)/10⁶ = 0,99959`. **O que exercita:** o crivo e as somas de `ln p`; **não** exercita `ψ(x/d)` em si (usa `x % d` exato em `double`, `x < 2^53`), por isso a comparação é com a **cota teórica**. Quantidades (todas razões sem unidade): numerador `|soma|`, denominador `(x²D⁷)^(1/12)`, `(x³D²)^(1/9)` ou `x^(11/24)`, conforme a linha. `x` inteiro uniforme em `[X, 1,1X)`, seed `20261123 ^ 292`, 40 amostras por célula em (A),(B) e 20 em (C),(D).

| quantidade | `rms` (X = 1e10) | `rms` (1e12) | `rms` (1e14) | expoente OLS de `rms` em `x` |
|---|---|---|---|---|
| (A) bloco `D = x^(6/13)` | `8,461e−3` | `2,994e−3` | `1,469e−3` | `−0,190` |
| (A) bloco `D = x^0,48` | `7,092e−3` | `3,504e−3` | `1,485e−3` | `−0,170` |
| (A) bloco do topo `(√x/2, √x]` | `7,546e−3` | `3,161e−3` | `1,312e−3` | `−0,190` |
| (B) soma total `d ≤ √x` ÷ `x^(11/24)` | `8,893e−3` | `3,007e−3` | `1,279e−3` | `−0,211` |

Tipo I (`D = x^0,48`, `α = μ`, razão a `(x³D²)^(1/9)`): `rms` `4,890e−3 (1e8)`, `2,047e−3 (1e10)`, `9,562e−4 (1e12)`, expoente `−0,177`. Tipo II com `M = N` (`D = M²`): coeficientes todos `1`: `rms` `1,026e−2`, `4,658e−3`, `1,946e−3` (`−0,180`); sinais aleatórios: `5,242e−3`, `2,357e−3`, `1,020e−3` (`−0,178`). **Maior razão em toda a tabela: `2,201e−2`** (tipo II, coeficientes todos `1`, `X = 1e8`); critério de morte pré-registrado (razão `≥ 1` ou expoente OLS positivo) **não disparou**. Tempo: 2,4 s de parede (parede de uma sessão; `%CPU` e razão CPU/parede **não** registrados, OP-440).

**Leitura honesta.** As razões são `≈ 10^(−2)` e decrescem como `x^(−0,18)`: a cota é folgada por ordens de grandeza (o tamanho típico de `S` é `≈ D^(1/2)` por modelo aleatório, não `x^(11/24)`). **Isto não apoia o expoente `11/24` como quantidade**; só mostra que nenhuma célula violou a cota com constante `1`, e que as somas têm decaimento compatível com a cota. Os coeficientes testados (`μ`, `1`, sinais aleatórios) **não são adversariais**.

### 5.4 Contagem do Lema 2.1: `contagem-lema21.js` e `contagem-lema21-assintota.js`
`contagem-lema21.js`: 30 células `(M,N,δ)`, `M,N ∈ {8…64}`; razão `contagem / (MN log(2MN) + (MN)²δ)` com máximo por tamanho `1,498 (8×8)`, `1,699 (16×16)`, `1,772 (32×32)`, `1.920 (64×64)`. **O critério de morte pré-registrado ("crescimento monotônico nos três últimos tamanhos") DISPAROU literalmente** (`1.699 → 1.772 → 1.920`). Investigação (**escrita depois do resultado**, em `contagem-lema21-assintota.js`, declarado no cabeçalho): o termo principal da contagem para `δ` fixo é `c (MN)²δ` com `c = 2 ∫ f² = 2,000000` (quadratura de Simpson da densidade `f` de `X/Y`, `X,Y ∼ U(1,2)`, `∫f = 1,000000`); a razão **converge a `c` por baixo**, com `δ = 0,05`: `2.0801, 2.0179, 2.0045, 1.9984` (saída do script, ponto decimal) (`L = 16, 32, 64, 128`; `−0,08 %` de `c` em 128); com `δ = 0,3` a contagem fica em `1,8025·δ(MN)²` em `L = 128` (`−9,88 %` de `c`), que é a correção de `δ` finito, não excesso. O critério de sucesso do segundo script (`<5 %` de `c` em `L = 128` para **ambos** `δ`) **falhou para `δ = 0,3`** (`9,88 %`); o critério de morte (excesso `>10 %` sobre `c`) **não** disparou. Conclusão estreita: a constante da cota do Lema 2.1 é `≈ 2` nesta escala, e a contagem não excede o termo principal. Isto apoia a constante do lema, **não** o lema para `M,N` grandes.

## 6. Anomalias

1. **Defeito na nota viva (achado, não é desta tarefa):** na nota `forma-fechada-ruido-2026-11-23.md` a "Atualização T-290" foi inserida **no meio** da lista numerada da "Atualização T-288": os itens `3.` e `4.` desta (linhas 145–148 da cópia congelada) ficaram **depois** da nota de `T-290`, que ocupa as linhas 142–144. Comando: `sed -n 126,148p research/tarefas/T-292/bundle/arquivos/research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md`. Vai em `propostas.md` como oportunidade tipo `defeito`.
2. **Pesquisa por buscador devolveu "9/19" como se fosse de Ma–Wu** (uma das respostas do `WebSearch` atribuiu `9/19` a Ma–Wu no resumo). O resumo do Springer, lido direto, diz `35/71` para Ma–Wu; `9/19` é de LWY (§3). A resposta do buscador estava errada; não a usei.
3. **Primeira execução de `contagem-lema21.js` disparou o próprio critério de morte** (§5.4); investigado e explicado, declarado.

## 7. Limitações e o que ficou de fora

- Ma–Wu (5.16) **não lido**; LWY publicado **não lido**; Fouvry–Iwaniec, Vaaler (GK A.6), Vaughan 1980 e van der Corput **não relidos** (§3, §4.6).
- A prova cobre `D ≤ C√x`, **não** `D` até `x^(2/3)` de LWY. Para H1* isso basta.
- Separação por Perron: esboço (§4.6, 4).
- O numérico não é adversarial e as razões são `≈ 10^(−2)`; não discrimina expoentes (§5.3). Máximo `x` das amostras: `1,1e14`.
- Tempo de parede: 2,4 s; `%CPU` e razão CPU/parede não registrados.
- Nada de `x > 2^53`.
- A decisão de classificar a cláusula 2 do critério de morte como "acesso a fonte" e não "abandono" é minha, declarada em §2.

## 8. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: soma `Σ_{d∼D} Λ(d) g(x/d)` com `g` de variação limitada e `D ≤ C√x` cai em Vaughan + Vaaler + segunda derivada (tipo I) + Cauchy–Schwarz com agrupamento e contagem de Fouvry–Iwaniec (tipo II), com cota `x^(11/24+ε)` pelo par `(1/2,1/2)` e sem usar exponent pairs melhores. Frentes candidatas: (a) `C-073`/`C-094` e `LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES` (mesma estrutura com `g` trocada; Vaaler/Erdős–Turán em vez de `ψ`); (b) a família `Σ_{n≤x} f([x/n])`; (c) qualquer problema que ponha `v_p(binom)` com `p ≤ √N` e peso `ln p`. Custo de testar: baixo para ler, médio para provar com `g` geral. **Risco de falsa analogia:** médio — `ψ` tem série de Fourier com `|c_h| ≪ 1/h`; `g` só de variação limitada perde o expoente `(1/2,1/2)` da mesma forma e precisa de Erdős–Turán com perda. Transferência gera hipótese, não prova.

## 9. Reprodução e digests

```
node research/tarefas/T-292/outbox/codigo/expoentes-prova-propria.js      > research/tarefas/T-292/outbox/tabelas/expoentes-prova-propria.saida.txt       # < 1 s
node research/tarefas/T-292/outbox/codigo/vaughan-identidade.js           > research/tarefas/T-292/outbox/tabelas/vaughan-identidade.saida.txt            # < 1 s
node research/tarefas/T-292/outbox/codigo/sanidade-numerica-lambda-psi.js > research/tarefas/T-292/outbox/tabelas/sanidade-numerica-lambda-psi.saida.txt  # ~3 s
node research/tarefas/T-292/outbox/codigo/contagem-lema21.js              > research/tarefas/T-292/outbox/tabelas/contagem-lema21.saida.txt               # < 1 s
node research/tarefas/T-292/outbox/codigo/contagem-lema21-assintota.js    > research/tarefas/T-292/outbox/tabelas/contagem-lema21-assintota.saida.txt     # ~2 s
```
Digests (sha256, convenção **LF**: os arquivos foram gravados em CRLF pelo editor e normalizados para LF por `sed -i 's/\r$//'`; conferido por `tr -cd '\r' < arquivo | wc -c` = 0 em todos; o pino confere com o que um checkout `eol=lf` entrega):
- `expoentes-prova-propria.js` `b41fb5494d1db80b217e45b313f0a50f26b22c5ba95ed6b38f478fa38954701e`
- `vaughan-identidade.js` `fa462ee7264e0a26c4f0f3fb11e686259a5b5f5729fc050fbffaa7a931502a36`
- `sanidade-numerica-lambda-psi.js` `e2db86993e0d848e51fc7866c38d66f70049eadc3fa8d5b2e4e608c4270f442f`
- `contagem-lema21.js` `deec5ea0653c7e2df3ec32a38bda203072e65b98daa1125b608eaae8a7d1eb97`
- `contagem-lema21-assintota.js` `3171790788947b4a0fb0f234926de8046786ff7455cc4c67b3da6c050661289a`
- saídas: `expoentes-prova-propria` `9959268d7a46e789bec38ff031ddef47a31e657a336be173d36efc054e9da10f`; `vaughan-identidade` `29bf51e835aca7c81bc5cc25e6be47bbab2c06a3934edde53e96e03af5e2ccd0`; `sanidade-numerica-lambda-psi` `92299a0f3624f6a3b829ac7eb5ede7665707119354b0ec839f0291439e6bd139` (a linha `tempo de parede` varia entre execuções; o resto é determinístico por seed); `contagem-lema21` `eaa9ffc9842849728739d0d163e88f986c2f0d11b69f71d4164f359b2f01e685`; `contagem-lema21-assintota` `2adfa933aab92a53d678b208aeb10cded1a2d83c2f691edd5ddeebbc3ddf58e4`.

Reexecução conferida: `expoentes-prova-propria`, `vaughan-identidade` e `sanidade-numerica-lambda-psi` reproduzidos por `diff` contra `tabelas/` (único campo diferente: o tempo de parede, `2,6 s` contra `2,4 s`).
