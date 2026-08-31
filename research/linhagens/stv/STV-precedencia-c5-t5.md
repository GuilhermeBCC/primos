---
id: STV-precedencia-c5-t5
tipo_documento: avaliacao.auditoria
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/PRECEDENCIA_C5_T5.md`
> - **digest da origem:** `7fd0c32e925d32eb…`
> - **o original declara:** *"Status: levantamento de precedencia. Nao prova originalidade. Nao promove claim."* · *"Status: precedente elementar para o metodo de expandir indicadores por simbolos de Legendre."* · *"Status: precedente forte para a filosofia "padroes de residuos -> curvas/superficies -> tracos de Frobenius"."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** corpo cita 6 artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações

---
# Precedencia Historica - formula c5/T5

Autor intelectual da frente: Guilherme Farias Lima.

Status: levantamento de precedencia. Nao prova originalidade. Nao promove claim.

Data: 2026-06-07.

## Claim interno avaliado

Para `p == 1 mod 4`, com `Gamma` a vizinhanca comum da aresta `{0,1}` em `P_p`, a contagem `c_3(Gamma)` e dada por:

```txt
3072 c_3(Gamma)
 = p^3 - 54p^2 + 866p - 3579
   + 12u(p-19) + 15T_5(p),
```

onde:

```txt
T_5(p) = sum_{v != 0,1} chi(v)a_v^2 + p - 3,
a_v = -sum_x chi(x(x-1)(x-v)),
p = a^2 + b^2, a impar, b par, u = a^2 - b^2.
```

E a incidencia correta para 5-cliques e:

```txt
K_5(P_p) = p(p-1)c_3(Gamma)/40.
```

## Resultado da busca

Nao foi encontrada, nesta rodada, uma referencia primaria contendo exatamente a formula acima com `T_5(p)` e `c_3(Gamma)` nessa normalizacao.

Foram encontrados precedentes parciais fortes:

1. padroes de residuos quadraticos expressos por somas de simbolos de Legendre;
2. padroes de residuos controlados por curvas hiperelipticas/elipticas e tracos de Frobenius;
3. interpretacao de cliques de Paley como padroes de diferencas quadraticas;
4. formula conhecida para 4-cliques de Paley e generalizacoes;
5. reducao de certas contagens de padroes a superficies K3 e curvas CM.

Conclusao: a ponte `c_5/T_5` deve permanecer como hipotese/resultado experimental beta ate busca bibliografica mais profunda. A ausencia de precedente direto nesta busca nao implica originalidade.

## Referencias verificadas

### Keith Conrad - Quadratic residue patterns modulo a prime

Arquivo local: `referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.pdf`

URL: `https://kconrad.math.uconn.edu/blurbs/ugradnumthy/QuadraticResiduePatterns.pdf`

Status: precedente elementar para o metodo de expandir indicadores por simbolos de Legendre.

Pontos relevantes:

- Define contagens de padroes de residuos quadraticos consecutivos.
- Escreve o indicador de uma condicao quadratica como `(1 + eps*chi(x))/2`.
- Expande produtos desses indicadores e controla os termos restantes por somas de caracteres.
- Cita historia classica: Aladov, von Sterneck, Jacobsthal, Davenport e Weil.
- Conrad registra que Aladov (1896) contou padroes de comprimento 2 e alguns de comprimento 3; von Sterneck (1898) contou padroes de comprimento 3 e 4 com restricoes; Jacobsthal (1906) obteve formulas exatas para comprimentos 2 e 3; Davenport tratou comprimentos maiores nos anos 1930; Weil fornece o controle definitivo via somas de caracteres.

Relevancia para `c_5/T_5`:

- Justifica o mecanismo combinatorio usado nas validacoes `K_3/K_4` e em `Gamma`.
- Indica que qualquer alegacao de novidade para formulas de padroes quadraticos precisa ser comparada tambem com literatura antiga pre-Paley, nao apenas com grafos modernos.
- Nao fornece a formula especifica de `c_3(Gamma)` via `T_5`.

### KTVZ 2025 - Quadratic residue patterns, algebraic curves and a K3 surface

Referencia: Valentina Kiritchenko, Michael Tsfasman, Serge Vladuts, Ilya Zakharevich, "Quadratic residue patterns, algebraic curves and a K3 surface", Finite Fields and Their Applications 101 (2025), 102517; arXiv:2403.16326.

Arquivo local: `referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.pdf`

URL: `https://arxiv.org/abs/2403.16326`

Status: precedente forte para a filosofia "padroes de residuos -> curvas/superficies -> tracos de Frobenius".

Pontos relevantes:

- O artigo declara que padroes de residuos quadraticos modulo primo sao estudados desde o seculo XIX.
- Para padroes consecutivos, mostra que curvas associadas controlam as contagens e que Jacobianas se decompõem em produtos de Jacobianas hiperelipticas.
- Para `ell = 3`, aparece a curva eliptica `y^2=x(x+1)(x+2)`, isomorfa a `y^2=x^3-x`.
- Para `ell = 4`, aparecem cinco curvas elipticas; algumas com CM e outras sem CM.
- A parte de Goncharova interpreta configuracoes de diferencas quadradas via grafos e observa explicitamente que `n_p(K_ell)` e o numero de `ell`-cliques no grafo de Paley dividido por `p`.
- O Teorema 3.3 da formula para `K_4`/quadruplas usando geometria de uma superficie K3 e curva CM.
- A definicao de `n_p(Gamma)` conta configuracoes modulo translacao e permutacao, impondo condicoes de residuo/não-residuo em todas as diferencas. Para `Gamma = K_ell`, isso coincide com a contagem de `ell`-cliques de Paley dividida por `p`.

Relevancia para `c_5/T_5`:

- E o precedente mais proximo encontrado: cliques Paley e padroes de diferencas quadradas sao colocados em linguagem geometrica.
- Cobre diretamente `K_ell` como cliques Paley divididos por translacao.
- Reforca que a normalizacao por translacao e permutacao e padrao na literatura; a incidencia `/40` do lab deve ser apresentada como conversao entre a contagem global `K_5(P_p)` e o subproblema com uma aresta fixada.
- Nao foi encontrada no texto uma formula direta para `K_5` ou para `c_3(Gamma)` usando `T_5`.

### Buchaev-Tsfasman 2026 - Quadratic residue patterns of length 4 and 5

Referencia: Abdulkadyr Buchaev, Michael Tsfasman, "Quadratic residue patterns of length 4 and 5", arXiv:2607.17418, 2026.

Arquivos locais:

- `referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.pdf`
- `referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt`
- `referencias/FICHAMENTO_BUCHAEV_TSFASMAN_2026_QR_LENGTH_4_5.md`

URL: `https://arxiv.org/abs/2607.17418`

Status: estado da arte adjacente para padroes quadraticos de comprimento 5; nao e precedencia direta para `K_5(P_p)`.

Pontos relevantes:

- O artigo afirma formulas explicitas para palavras consecutivas arbitrarias de comprimento `l = 4` e `l = 5` sobre o alfabeto `{R,N}`.
- As formulas usam tracos de Frobenius de uma colecao finita de curvas elipticas e hiperelipticas, mais termos corretivos.
- A secao estatistica usa uma abordagem de Sato-Tate generalizado para distribuicoes normalizadas no caso `l = 4`.
- O problema contado e de palavras consecutivas `a,a+1,...,a+l-1`, nao de cinco pontos arbitrarios com todas as diferencas quadraticas.

Relevancia para `c_5/T_5`:

- Atualiza o estado da arte para "residue patterns length 5".
- Reforca que termos de erro de comprimento 5 podem carregar informacao de Frobenius, o que e conceitualmente compativel com a presenca de `T_5`.
- Nao fornece `c_3(Gamma)=S_512/3072` nem `K_5(P_p)=p(p-1)S_512/122880`.
- Deve ser citado como adjacencia, nao como precedente direto.

### Evans-Pulham-Sheehan 1981 - K4 por aresta recuperado e validado

Referencia: R. J. Evans, J. R. Pulham, J. Sheehan, "On the number of complete subgraphs contained in certain graphs", Journal of Combinatorial Theory, Series B 30, 364-371, 1981.

Arquivos locais:

- `referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.pdf`
- `referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.txt`
- `referencias/FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md`
- `validacoes/validacao_eps_1981_k4_por_aresta.py`
- `resultados/validacao_eps_1981_k4_por_aresta.txt`

Status: precedencia direta para `K_4(P_p)` por aresta, validada computacionalmente em 12 primos.

Pontos relevantes:

- Define `R_1={x in R: x-1 in R}`, que coincide com a `Gamma` do lab para a aresta `{0,1}`.
- Conta as arestas em `Gamma`, isto e, `K_4(P_p)` contendo a aresta fixa.
- Formula validada: `f(p)=((p-9)^2-4m^2)/64`, com `p=m^2+n^2` e `n` impar.
- Nao conta triangulos em `Gamma`; portanto nao fornece `K_5(P_p)`.

### Blokhuis / van Lint-MacWilliams / Brouwer-Martin - diferencas par-a-par

Arquivo de busca: `referencias/BUSCA_PAIRWISE_SQUARE_DIFFERENCES_2026-07-23.md`

Status: precedencia direta para a linguagem "subsets with square differences" e cliques Paley, mas nao para contagem `K_5`.

Pontos relevantes:

- Blokhuis 1984 caracteriza subconjuntos de `GF(q^2)` com diferencas par-a-par quadradas ou nao-quadradas.
- Asgarli-Yip 2022 trata a conjectura de van Lint-MacWilliams como problema de cliques maximas em grafos de Paley/Cayley.
- Brouwer-Martin 2021 estuda intersecoes triplas de Paley e cita EPS 1981 para `K_4` por aresta.
- Nenhum desses resultados fornece formula para `triangulos em Gamma`.

### Segunda camada - intersecoes de ordem 4 / triangulos em Gamma

Arquivo de busca: `referencias/BUSCA_INTERSECOES_ORDEM4_PALEY_2026-07-23.md`

Status: busca negativa para formula direta de `c_3(Gamma)`.

Separacao atual:

| Camada | Objeto | Precedente localizado |
| --- | --- | --- |
| pares | `|N(a) cap N(b)|` | parametros SRG de Paley |
| aresta fixa | arestas em `Gamma=N(0) cap N(1)` | Evans-Pulham-Sheehan 1981 |
| triangulo fixo | vertices comuns a `a,b,c` | Brouwer-Martin 2021 |
| aresta fixa, ordem 5 | triangulos em `Gamma` | formula do lab; sem precedente direto localizado |

Conclusao: "triple intersection numbers" e adjacente, mas nao substitui a formula `c_3(Gamma)=S_512/3072`.

### Camada estrutural - t-vertex condition, isoregularidade e subconstituintes

Arquivo de busca: `referencias/BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_2026-07-23.md`

Tabela tecnica: `teorias/tabela_camadas_srg_eps_brouwer_lab_v1_beta.md`

Referencias baixadas:

- Christian Pech, "On highly regular strongly regular graphs", arXiv:1404.7716.
- Sven Reichard, "Strongly regular graphs with the 7-vertex condition", arXiv:1401.6816.

Status: precedencia estrutural adjacente; sem formula direta localizada.

Pontos relevantes:

- A `t`-vertex condition conta subgrafos induzidos de ate `t` vertices contendo um par fixo.
- Grafos fortemente regulares correspondem a uma camada baixa desse esquema: `3`-vertex condition / `2`-isoregularidade.
- Para o problema do lab, `c_3(Gamma)` e naturalmente uma contagem de 5 vertices sobre uma aresta fixa: `{0,1}` mais um triangulo dentro de `Gamma`.
- Essa linguagem explica onde a formula deve ser procurada, mas nao fornece a avaliacao aritmetica `p,u,T_5`.

Conclusao: a camada estrutural fortalece a apresentacao do problema e reduz risco de busca por termos errados. Ela nao e precedencia direta para

```txt
K_5(P_p)=p(p-1)S_512(p)/122880.
```

### Kovacikova 2018 - subgrafos induzidos em SRG

Referencia: Kristina Kovacikova, "Induced Subgraphs in Strongly Regular Graphs", arXiv:1812.05353.

Arquivos locais:

- `referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.pdf`
- `referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.txt`
- `referencias/FICHAMENTO_KOVACIKOVA_2018_INDUCED_SUBGRAPHS_SRG.md`

Status: precedencia estrutural adjacente; sem formula direta para Paley.

Pontos relevantes:

- A busca textual nao encontrou `Paley`.
- A tese desenvolve sistemas lineares para numeros de subgrafos induzidos em SRG.
- Em SRG arbitrario, para ordem 5, o sistema tem `60` equacoes, `34` variaveis, rank `31` e `3` variaveis livres.
- A tese registra que, conhecidos os subgrafos de ordem 4, subgrafos de ordem 5 dependem de `k,lambda,mu` e tres parametros adicionais.

Relevancia para o lab:

- Isso reforca que `K_5(P_p)` nao deve ser esperado como consequencia dos parametros SRG apenas.
- O termo `T_5(p)` do lab pode ser interpretado, de modo ainda R0/R1, como uma especializacao aritmetica Paley de graus de liberdade de ordem 5.
- Nao ha precedencia direta para `c_3(Gamma)=S_512/3072`.

### Cameron-Goethals-Seidel 1978 - subconstituintes fortemente regulares

Referencia: P. J. Cameron, J. M. Goethals, J. J. Seidel, "Strongly regular graphs having strongly regular subconstituents", Journal of Algebra 55(2), 257-280, 1978.

DOI: `10.1016/0021-8693(78)90220-X`

Arquivo local:

- `referencias/AUDITORIA_CAMERON_GOETHALS_SEIDEL_1978_SUBCONSTITUINTES.md`
- `referencias/cameron_goethals_seidel_1978_st_andrews_metadata.html`

Status: metadados primarios localizados; sem PDF aberto direto nesta rodada.

Relevancia:

- Referencia classica para a pergunta "quando subconstituintes de um SRG sao novamente fortemente regulares".
- Fornece contexto estrutural para pensar em grafos locais de Paley.
- Nao foi verificada formula para `K_5(P_p)`, `c_3(Gamma)`, `S_512/3072` ou `T_5(p)`.

Conclusao: CGS 1978 pode ser citado como adjacencia estrutural sobre subconstituintes, mas nao como precedencia direta da formula do lab.

Atualizacao computacional:

- Red team: `red_team/gamma_srg_red_team.md`
- Validacao: `validacoes/red_team_gamma_srg.py`
- Resultado: `resultados/red_team_gamma_srg.txt`

O teste refutou a rota direta "Gamma e fortemente regular". Em 20 primos `p == 1 mod 4` ate `193`, apenas os tres casos degenerados pequenos `p=5,13,17` passaram; `p=29` ja e regular mas nao SRG, e de `p=37` em diante `Gamma` nem e regular. Logo CGS permanece como adjacencia estrutural, nao como explicacao direta de `c_3(Gamma)`.

## Rodada local de 2026-06-08 - termos equivalentes

Busca executada nos textos locais por:

```txt
cyclotomic, Paley, K_5, K5, five-clique, 5-clique,
pairwise square, quadratic residue, Legendre, T_5, Gamma
```

Resultado:

- Nenhuma ocorrencia local trouxe formula direta para `K_5(P_p)` ou para `c_3(Gamma)` via `T_5`.
- Dawsey-McCarthy cita literatura de cyclotomic numbers, incluindo Parnami-Agrawal-Rajwade e Katre-Rajwade, mas o texto fichado continua restrito a `K_3/K_4`.
- Conrad fortalece a trilha historica de padroes quadraticos, mas nao toca o subgrafo `Gamma` nem o momento torcido de Legendre.
- KTVZ/Goncharova e o precedente mais proximo em linguagem geometrica, mas o ponto explicitamente formulado e `K_4`, nao `K_5`.
- Buchaev-Tsfasman 2026 cobre padroes consecutivos de comprimento `5`; isso reduz o espaco de busca por "length 5", mas nao substitui a busca por cinco pontos arbitrarios/diferencas par-a-par.
- EPS 1981 agora foi recuperado: e precedente direto para arestas em `Gamma`/`K_4` por aresta, mas nao para triangulos em `Gamma`/`K_5`.
- Blokhuis e van Lint-MacWilliams fixam a linguagem de diferencas par-a-par quadradas em cliques maximas; nao sao formulas enumerativas de `K_5`.
- Brouwer-Martin 2021 cobre intersecoes triplas/`K_4` sobre triangulo; a busca de segunda camada nao encontrou formula de `triangulos em Gamma`.

Conclusao desta rodada: a busca local aumenta o risco de a formula estar escondida em literatura de cyclotomic numbers ou em notas antigas sobre padroes de residuos, mas nao encontrou precedencia direta verificavel para a normalizacao `c_3(Gamma)/T_5`.

### Carlitz 1956 - The number of solutions of a particular equation in a finite field

Arquivo local: `referencias/carlitz_1956_number_solutions_particular_equation_finite_field.pdf`

URL: `https://publi.math.unideb.hu/paper/4140`

Status: PDF escaneado; paginas renderizadas para leitura visual em `referencias/carlitz_1956_scan_pages/`.

Tentativas locais:

- `pypdf` extraiu apenas 100 bytes.
- `tesseract` nao esta disponivel no ambiente.
- `pytesseract`, `PIL` e `PyMuPDF/fitz` nao estao instalados no Python local.
- Em 2026-06-08, o Python empacotado do Codex (`pypdf` + `PIL`) permitiu extrair as faixas de imagem e reconstruir 5 paginas PNG legiveis. Script: `validacoes/extrair_carlitz_scan_pages.py`. Resultado: `resultados/extracao_carlitz_scan_pages.txt`.

Leitura visual minima:

- O artigo conta solucoes de equacoes do tipo `a_1 xi_1^m + ... + a_s xi_s^m = alpha` em `GF(q^2)`, sob condicao `m | q+1`.
- Usa classes `A_i` da multiplicacao por uma raiz geradora, caracteres multiplicativos, somas de Gauss `tau(chi)` e a funcao ciclotomica Jacobi-Kummer generalizada.
- A prova reduz a contagem `N(alpha)` por ortogonalidade aditiva/multiplicativa e por uma avaliacao de soma tipo `S(alpha)`.
- As referencias centrais sao Faircloth 1952, Mitchell 1916, Mitchell 1916-17 e Stickelberger 1890.

Relevancia para `c_5/T_5`:

- E precedente historico relevante para contagens finitas por classes ciclotomicas, caracteres e somas de Gauss.
- Nao foi visto, na leitura visual minima, nenhum enunciado sobre grafos de Paley, `K_5`, cliques, `Gamma`, curvas de Legendre ou momento torcido `T_5`.
- Portanto Carlitz fortalece a trilha "cyclotomic/character sums" como area de precedencia a auditar, mas nao fornece precedencia direta para a formula do lab nesta rodada.

Limite: sem OCR pesquisavel, a leitura ainda e manual e parcial. Uma auditoria completa exige OCR ou transcricao das formulas.

### Dawsey-McCarthy 2020

Status ja fichado em `referencias/FICHAMENTO_ESTADO_DA_ARTE.md`.

Relevancia:

- Precedente direto para `K_3` e `K_4` de grafos de Paley/generalized Paley via Jacobi sums e `3F2`.
- Nao cobre `K_5` diretamente.

### McCarthy-Springfield 2024

Status ja fichado em `referencias/FICHAMENTO_ESTADO_DA_ARTE.md`.

Relevancia:

- Precedente para reduzir orbitas de termos `3F2`.
- Nao cobre `K_5/T_5` diretamente.

### Parnami-Agrawal-Rajwade 1982 - Jacobi sums and cyclotomic numbers for a finite field

Referencia: J. C. Parnami, M. K. Agrawal, A. R. Rajwade, "Jacobi sums and cyclotomic numbers for a finite field", Acta Arithmetica 41.1 (1982), 1-13.

Arquivo local: `referencias/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.pdf`

URL verificavel: `https://eudml.org/doc/205828`

Status: baixado em 2026-06-08. PDF escaneado; `pypdf` extraiu apenas 6 caracteres. Paginas PNG renderizadas em `referencias/parnami_agrawal_rajwade_1982_scan_pages/`.

Pontos relevantes da leitura visual minima:

- Define numeros ciclotomicos `A_ij` para um primo impar `l` e `q = ln + 1`.
- Usa caracter multiplicativo `chi` em `F_q`, com `chi(gamma)=zeta`, e define `A_ij` como cardinalidade de `X_ij = {v in F_q : chi(v)=zeta^i, chi(v+1)=zeta^j}`.
- Observa simetrias entre os `A_ij` e conecta a determinacao dos numeros ciclotomicos a somas de Jacobi `J(i,j)`.
- Discute casos `l = 3, 5, 7, 11, 13, 17, 19` e literatura classica de Gauss, Dickson, Leonard-Williams, Davenport-Hasse, Kummer e Stickelberger.

Relevancia para `c_5/T_5`:

- Forte precedente para a linguagem de classes ciclotomicas e para contagens baseadas em condicoes simultaneas `chi(v)` e `chi(v+1)`, que aparecem na vizinhanca comum `Gamma`.
- Nao foi encontrada na leitura visual minima uma formula direta para grafos de Paley, `K_5`, triangulos em `Gamma`, curvas de Legendre ou `T_5`.

Atualizacao 2026-07-23: criada transcricao seletiva em `referencias/TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md` e validacao `validacoes/validacao_parnami_aij_jacobi.py`.

O artigo define `A_ij` por classes simultaneas `chi(v)=zeta^i`, `chi(v+1)=zeta^j`, introduz `J(i,j)=sum_v chi^i(v)chi^j(v+1)` e registra a transformada finita que recupera `A_ab` a partir dos `J(i,j)`. A validacao passou para `l=3,5,7` em 18 primos.

Conclusao refinada: precedente metodologico forte para converter contagens ciclotomicas locais em Jacobi sums, mas ainda sem formula direta para `K_5`, `c_3(Gamma)`, `S_512/3072` ou `T_5`.
- A referencia aumenta o risco de que partes da formula estejam implicitamente expressas em numeros ciclotomicos/Jacobi sums, mas nao fornece precedencia direta na normalizacao do lab.

Limite: sem OCR pesquisavel, a leitura ainda e manual e parcial.

### Busca externa 2026-06-08 - proximos alvos cyclotomic

Resultados verificaveis encontrados:

1. Katre-Rajwade 1985, "Complete solution of the cyclotomic problem in `F_q` for any prime modulus `l`, `q=p^alpha`, `p == 1 (mod l)`", Acta Arithmetica 45.3 (1985), 183-199. URL: `https://eudml.org/doc/205966`.
2. Katre-Rajwade 1987, "Resolution of the sign ambiguity in the determination of the cyclotomic numbers of order 4 and the corresponding Jacobsthal sum", Mathematica Scandinavica 60 (1987), 52-62. DOI: `https://doi.org/10.7146/math.scand.a-12171`.
3. EUDML tambem indexa Parnami-Agrawal-Rajwade 1982 em `https://eudml.org/doc/205828`, com palavras-chave `cyclotomic numbers` e `Jacobi sums`.

Conclusao: a trilha cyclotomic numbers tem referencias primarias acessiveis e deve ser auditada antes de qualquer claim de originalidade sobre a formula `c_3(Gamma)/T_5`. A prioridade imediata e baixar/fichar Katre-Rajwade 1985 ou a resolucao de ordem 4/Jacobsthal de 1987.

### Evans-Pulham-Sheehan 1981 - metadados primarios localizados

Referencia: R. J. Evans, J. R. Pulham, J. Sheehan, "On the number of complete subgraphs contained in certain graphs", Journal of Combinatorial Theory, Series B 30(3), 364-371, 1981. DOI `10.1016/0095-8956(81)90054-X`.

Status em 2026-07-23: metadados verificados em ScienceDirect/OpenAIRE/Cambridge Core; PDF ainda nao baixado. A tentativa via endpoint `pdfft` da ScienceDirect falhou porque a conexao foi encerrada pelo servidor. Ver `referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md`.

Impacto: confirma a referencia primaria para `K_4(P_p)`, mas ainda nao confirma precedencia direta para `K_5`, `c_3(Gamma)`, `S_512/3072` ou o termo `T_5`.

### Carlitz 1956 - equacao diagonal em corpo finito

Referencia: L. Carlitz, "The number of solutions of a particular equation in a finite field", Publicationes Mathematicae Debrecen 4 (1956), 379-383.

Status em 2026-07-23: criada transcricao seletiva em `referencias/TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md` e validacao `validacoes/validacao_carlitz_1956_equacao_diagonal.py`.

O artigo conta solucoes de uma equacao diagonal em `GF(q^2)`:

```txt
alpha_1 xi_1^m + ... + alpha_s xi_s^m = alpha,
```

com `m | q+1`, usando classes multiplicativas `A_i`, caracteres aditivos e somas de Gauss/Jacobi-Kummer. A validacao local reproduziu o Teorema 1 em exemplos pequenos de `GF(p^2)`.

Conclusao: precedente historico/metodologico para colapsar contagens por classes multiplicativas e ortogonalidade aditiva, mas sem formula direta para `K_5`, `c_3(Gamma)`, `S_512/3072` ou `T_5`.

### Busca externa direta 2026-07-23

Arquivo: `referencias/BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md`.

Termos buscados: `"K_5" "Paley graph"`, `"five cliques" "Paley graph"`, `"complete subgraphs of order five" "Paley"`, `"common neighborhood" "Paley graph" "triangles"`, `"number of K_5" "Paley graph"`.

Resultado: nao foi encontrada formula direta para `K_5(P_p)`, `c_3(Gamma)`, `S_512/3072` ou `T_5`. Dawsey-McCarthy 2020 e Gallo-Videla 2025 reforcam que a literatura explicita localizada trabalha com `K_3/K_4` ou reduz a cliques conhecidas de ordem `3,4`. Yip/literatura de clique number trata `omega(P_p)`, nao contagem de `5`-cliques.

Conclusao: a ausencia de precedente direto nesta rodada aumenta a prioridade da busca por EPS 1981 e por notacoes ciclotomicas equivalentes, mas nao prova originalidade.

### Katre-Rajwade 1985 - Complete solution of the cyclotomic problem

Referencia: S. A. Katre, A. R. Rajwade, "Complete solution of the cyclotomic problem in `F_q` for any prime modulus `l`, `q=p^alpha`, `p == 1 (mod l)`", Acta Arithmetica 45.3 (1985), 183-199.

Arquivo local: `referencias/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.pdf`

URL verificavel: `https://eudml.org/doc/205966`; PDF direto usado: `https://matwbn.icm.edu.pl/ksiazki/aa/aa45/aa4531.pdf`.

Status: baixado em 2026-06-08. PDF escaneado; paginas PNG renderizadas em `referencias/katre_rajwade_1985_scan_pages/`.

Pontos relevantes da leitura visual minima:

- Define Jacobi sums `J(i,j) = sum_v chi^i(v) chi^j(v+1)` e numeros ciclotomicos `A_ij = #{v in F_q : chi(v)=zeta^i, chi(v+1)=zeta^j}`.
- Afirma que conhecer Jacobi sums equivale a conhecer os numeros ciclotomicos e vice-versa.
- Trata o problema ciclotomico para modulo primo `l`, incluindo caso de ordem 5 como exemplo adicional.

Relevancia para `c_5/T_5`:

- Reforca que a camada basica `chi(v), chi(v+1)` de `Gamma` esta dentro de uma teoria ciclotomica classica.
- A ordem 5 aparece como problema ciclotomico, mas a leitura visual minima nao mostrou triangulos em `Gamma`, grafos de Paley, curvas de Legendre ou momento `T_5`.
- Pode ser linguagem intermediaria para transcrever uma parte da derivacao de `c_3(Gamma)`, mas nao e precedencia direta da formula validada no lab.

### Katre-Rajwade 1987 - Order 4 and Jacobsthal

Referencia: S. A. Katre, A. R. Rajwade, "Resolution of the sign ambiguity in the determination of the cyclotomic numbers of order 4 and the corresponding Jacobsthal sum", Mathematica Scandinavica 60 (1987), 52-62.

Arquivo local: `referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf`

URL verificavel: `https://www.mscand.dk/article/view/12171`; DOI: `https://doi.org/10.7146/math.scand.a-12171`.

Status: baixado em 2026-06-08. PDF escaneado; paginas PNG renderizadas em `referencias/katre_rajwade_1987_scan_pages/`.

Pontos relevantes da leitura visual minima:

- Resolve a ambiguidade de sinal na determinacao dos numeros ciclotomicos de ordem 4.
- Expressa esses numeros para `q = p^n == 1 mod 4` em termos da particao quadratica `q = s^2 + t^2` e de uma condicao que fixa o sinal de `t`.
- Conecta a resolucao ao correspondente Jacobsthal sum.

Relevancia para `c_5/T_5`:

- Forte precedente para a parte gaussiana/quartica de normalizacoes pequenas, especialmente quando aparece `p=a^2+b^2` e termos dependentes de sinal.
- Nao fornece, na leitura visual minima, a formula `c_3(Gamma)/T_5`.
- Ajuda a evitar erro de normalizacao/sinal em qualquer derivacao futura que use numeros ciclotomicos de ordem 4.

## Classificacao de precedencia

| Item | Status | Comentario |
| --- | --- | --- |
| Indicadores por Legendre | Conhecido | Conrad, literatura classica. |
| Padroes consecutivos por curvas/tracos | Conhecido | Conrad, KTVZ, Buchaev-Tsfasman 2026 e predecessores. |
| Cliques Paley como padroes de diferencas | Conhecido | KTVZ explicita `n_p(K_ell)` e Paley. |
| Normalizacao por translacao/permutacao | Conhecido | KTVZ/Goncharova usam `n_p(K_ell)` como cliques divididos por `p`; converter com cuidado para `K_ell(P_p)`. |
| Numeros ciclotomicos `A_ij` e Jacobi sums | Conhecido | Parnami-Agrawal-Rajwade 1982; Katre-Rajwade 1985. |
| Ordem 4/Jacobsthal e ambiguidade de sinal | Conhecido | Katre-Rajwade 1987; relevante para termos Gaussianos/quarticos, nao para `T_5` direto. |
| `K_3`, `K_4` Paley/generalized Paley | Conhecido | Dawsey-McCarthy; Bhowmik-Barman. |
| `K_4(P_p)` via subgrafo dos quadrados `G_2(q)` e 64 character sums | Conhecido | Wage 2006; Atanasov-Budden-Lambert-Murphy-Penland; extensao de EPS por outra normalizacao. |
| Triangulos em grafos de residuos quarticos via Jacobi sums | Conhecido | Budden-Calkins-Hack-Lambert-Thompson 2012; precedente metodologico, nao Paley quadratico `K_5`. |
| `c_3(Gamma)` via `T_5` na normalizacao do lab | Nao encontrado nesta rodada | Manter beta; buscar mais. |
| Fator `/40` para `K_5=p(p-1)c_3(Gamma)/40` | Red team R1 passou | Ver `red_team/normalizacao_c5_red_team.md`; `/20` refutado na normalizacao nao orientada. |

## Risco de ser conhecido

Alto para a filosofia geral.

Medio/alto para a formula especifica, porque o problema de 5-cliques em Paley pode estar em literatura de cyclotomic numbers, quadratic residue patterns ou trabalhos antigos nao digitalizados.

## Rodada 2026-07-18 - precedencia da identidade auxiliar J=2u

Contexto: a identidade `J(p) = sum_{x,y} chi(x(x-1)y(y-1)(x-y)) = 2u` foi
promovida a R3 internamente (`teorias/prova_composicao_j_2u_v1.md`). Esta
rodada avaliou a precedencia do VALOR e da PONTE.

Achados verificaveis, todos no texto local de Dawsey-McCarthy 2020:

1. **O valor `2Re(J(chi4,chi4)^2) = 2x^2-2y^2` e conhecido.** Lemma 3.5(2) de
   Dawsey-McCarthy 2020 (linha ~410 do texto extraido): `J(chi4,chi4)^2 +
   J(chi4,conj(chi4))^2 = 2x^2-2y^2 = 2q-4y^2`, citando [27] = Katre-Rajwade
   1987, Props 1 & 2, para `J(chi4,chi4) = -x +- iy` com `x == 1 mod 4`.
   O PDF de Katre-Rajwade 1987 ja esta no lab; a transcricao seletiva agora
   tem alvo exato: Props 1 & 2.
2. **A leitura modular de peso 3 e conhecida.** Dawsey-McCarthy, Secao 8:
   `alpha(p) = 2x^2-2y^2` e o p-esimo coeficiente da newform CM
   `f = eta(4z)^6` em `S_3(Gamma_0(16), (-4/.))` (LMFDB 16.3.c.a), com
   referencias [21] McCarthy-Osburn-Straub 2020, [23] Ono 1995, [30] Zagier
   2008. Corolario 8.1: `K_4(G(p)) = p(p-1)((p-9)^2-2p+alpha(p))/(2^9*3)`.
3. **Risco alto para a ponte soma-dupla.** A formula K4 de Evans-Pulham-
   Sheehan 1981 contem `4y^2`; a expansao por caracteres de `K_4` gera somas
   duplas do tipo `chi(x(x-1)y(y-1)(x-y))`, entao a ponte
   `J_ordered = 2Re(Jrho^2)` provavelmente e um lema interno de [5] EPS 1981.
   A fonte primaria EPS segue nao obtida; este e o unico item em aberto.

Consequencias para o lab:

- `J=2u` deve ser tratado como **resultado conhecido** (valor e leitura
  modular); a contribuicao interna e apenas a rota de prova via Selberg
  quadratica/split-irredutivel e o lema de paridade por ponto fixo, que
  permanecem uteis como metodo para `c_6/W_3`.
- A identidade `2u = alpha(p)` (peso 3, CM) mostra que a "escada de pesos" ja
  toca peso 3 na camada `K_4` via forma CM 16.3.c.a - precedente conhecido.
  A fronteira genuina do lab continua sendo o residuo nao-CM de `c_6/W_3`
  (candidato 20.3.d.a), que nenhuma referencia local cobre.
- A busca de precedencia da formula `c_3(Gamma)/T_5` (esta nota) nao muda:
  segue sem precedente direto encontrado.

## Proximas buscas

1. Fazer OCR textual completo ou transcricao das formulas principais de Carlitz 1956.
2. Procurar por "cyclotomic numbers order 2/4" + "5 cliques Paley".
3. Procurar por "Goncharova" e "4-cliques/5-cliques Paley" fora de arXiv.
4. Localizar fonte primaria Evans-Pulham-Sheehan (agora tambem para conferir se a ponte soma-dupla `J_ordered=2Re(Jrho^2)` e lema interno de la).
5. Montar mapa formal separando palavras consecutivas `RRRRR` de configuracoes `K_5` com todas as diferencas quadraticas.
5. Buscar termos equivalentes: "squares with pairwise square differences", "quadratic residue difference sets", "Paley graph K5 count".
6. Transcrever Props 1 & 2 de Katre-Rajwade 1987 (paginas PNG ja renderizadas) para ancorar formalmente a normalizacao quartica.

### Busca externa EPS/ciclotomica 2026-07-23

Arquivo: `referencias/BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md`.

Novas fontes relevantes:

1. Nicholas Wage, "Character sums and Ramsey properties of generalized Paley graphs", Integers 6 (2006), Paper A18. EUDML: `https://eudml.org/doc/126187`.
2. Risto Atanasov, Mark Budden, Joshua Lambert, Kyle Murphy, Andrew Penland, "On Certain Induced Subgraphs of Paley Graphs", texto aberto consultado em `https://studylib.net/doc/10526088/on-certain-induced-subgraphs-of-paley-graphs`.
3. Mark Budden, Nicole Calkins, William Nathan Hack, Joshua Lambert, Kimberly Thompson, "Enumeration of Triangles in Quartic Residue Graphs", Integers 12(1), 57-73, DOI `10.1515/integ.2011.083`.
4. Seminario de Dermot McCarthy, "Generalized Paley Graphs, Finite Field Hypergeometric Functions and Modular Forms", Tsinghua Qiuzhen College, `https://qzc.tsinghua.edu.cn/info/1192/3178.htm`.

Refino de precedencia:

- Wage/Atanasov et al. tornam explicita a cadeia `K_4(P_p) <-> triangulos no subgrafo dos quadrados <-> expansao de 64 somas <-> Jacobi/3F2`.
- Isso e precedente forte para a tecnica e para a normalizacao global-local de `K_4`.
- A formula do lab, porem, e `K_5(P_p)` por aresta, isto e, triangulos em `Gamma=N(0) cap N(1)`, nao apenas triangulos no subgrafo dos quadrados.

Conclusao: a busca aumenta a precisao historica da camada `K_4`, mas ainda nao localiza formula fechada direta para `K_5(P_p)` ou `c_3(Gamma)`.
