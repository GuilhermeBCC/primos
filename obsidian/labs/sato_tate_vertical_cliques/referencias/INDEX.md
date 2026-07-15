# Indice de Referencias - Sato-Tate Vertical & Cliques

Autor intelectual da frente: Guilherme Farias Lima.

Status deste indice: levantamento bibliografico inicial. Nenhum item abaixo confirma por si so as hipoteses internas do lab; eles formam o corpus para comparacao, extracao de formulas, reproducao e red team.

## PDFs baixados

| Arquivo local | Referencia | Uso esperado na frente |
| --- | --- | --- |
| `dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.pdf` | Madeline Locus Dawsey, Dermot McCarthy, "Generalized Paley graphs and their complete subgraphs of orders three and four", arXiv:2006.14716 | Base direta para K3/K4 em generalized Paley, formulas com Jacobi sums e 3F2 finito; comparar com as camadas c3/c4 e com a transicao para c5/c6. |
| `dawsey_mccarthy_2021_hypergeometric_functions_modular_forms_arxiv2101.06303.pdf` | Madeline Locus Dawsey, Dermot McCarthy, "Hypergeometric Functions over Finite Fields and Modular Forms: A Survey and New Conjectures", arXiv:2101.06303 | Mapa de conexoes entre funcoes hipergeometricas finitas e coeficientes de formas modulares; procurar precedentes para o termo W3(p). |
| `mccarthy_springfield_2024_hypergeometric_orbits_generalized_paley.pdf` | Dermot McCarthy, Mason Springfield, "Orbits of finite-field hypergeometric functions and complete subgraphs of generalized Paley graphs" | Reducao por orbitas das somas 3F2; possivel ferramenta para comprimir as 64 somas/termos do c4(Gamma) e testar simetrias nao exploradas. |
| `bhowmik_barman_2022_peisert_complete_subgraphs_arxiv2205.03928.pdf` | Anwita Bhowmik, Rupam Barman, "Number of complete subgraphs of Peisert graphs and finite field hypergeometric functions", arXiv:2205.03928 | Comparar Paley vs Peisert como controle estrutural: o que sobrevive quando o conjunto de arestas muda de residuos quadraticos para classes de Peisert. |
| `bhowmik_barman_2023_cliques_orders_three_four_paley_type_arxiv2301.07021.pdf` | Anwita Bhowmik, Rupam Barman, "Cliques of orders three and four in the Paley-type graphs", arXiv:2301.07021 | Provas combinatorias e character sums para cliques 3/4 em grafos Paley-type; fonte para checks independentes de formulas pequenas. |
| `yip_2020_clique_number_paley_prime_power_arxiv2004.01175.pdf` | Chi Hoi Yip, "On the clique number of Paley graphs of prime power order", arXiv:2004.01175 | Estado da arte para limites de clique number; util para separar contagem de k-cliques de maximum clique. |
| `kunisky_yu_2023_sos_lower_bound_paley_clique.pdf` | Dmitriy Kunisky, Xifan Yu, "A Degree 4 Sum-Of-Squares Lower Bound for the Clique Number of the Paley Graph", CCC 2023 | Ponte com complexidade/SoS/pseudorandomness; usar como adjacencia para detectar se invariantes de baixo grau capturam ou falham em capturar camadas verticais. |
| `fuselier_2007_hypergeometric_finite_fields_modular_forms_elliptic_curves.pdf` | Jenny G. Fuselier, "Hypergeometric Functions Over Finite Fields and Relations to Modular Forms and Elliptic Curves", PhD thesis, 2007 | Fundamentos para tracos de Frobenius, curvas elipticas e funcoes hipergeometricas finitas; fonte de identidades e normalizacoes. |
| `greene_1987_hypergeometric_functions_finite_fields.pdf` | John Greene, "Hypergeometric functions over finite fields", Transactions of the American Mathematical Society 301.1 (1987), 77-101 | Fonte primaria das definicoes `2F1/3F2`, representacoes por somas de caracteres e Teorema 4.37 (Dixon finito); candidato direto para fechar o sublema `U`. Texto extraido em arquivo homonimo `.txt`. |
| `bringmann_kane_pujahari_2021_odd_moments_trace_frobenius_arxiv2112.08205.pdf` | Kathrin Bringmann, Ben Kane, Sudhir Pujahari, "Odd moments for the trace of Frobenius and the Sato-Tate conjecture in arithmetic progressions", arXiv:2112.08205 | Controle externo para momentos de tracos em progressoes aritmeticas; relevante para a anomalia mod 7. |
| `bringmann_kane_pujahari_2020_moments_trace_frobenius_arithmetic_progressions_arxiv2010.15325.pdf` | Kathrin Bringmann, Ben Kane, Sudhir Pujahari, "Distribution of moments of trace of Frobenius in arithmetic progressions and holomorphic projection", arXiv:2010.15325 | Base para comparar vieses/momentos restritos por congruencia; usar no red team da hipotese mod 7. |
| `conrad_2014_quadratic_residue_patterns_modulo_prime.pdf` | Keith Conrad, "Quadratic residue patterns modulo a prime", preprint/expository note | Precedente elementar para expandir indicadores por simbolos de Legendre e controlar padroes por somas de caracteres. |
| `carlitz_1956_number_solutions_particular_equation_finite_field.pdf` | L. Carlitz, "The number of solutions of a particular equation in a finite field", Publicationes Mathematicae Debrecen 4 (1956), 379-383 | Referencia historica para contagens em corpos finitos via funcoes ciclotomicas/Jacobi-Kummer, caracteres multiplicativos e somas de Gauss. Paginas renderizadas em `referencias/carlitz_1956_scan_pages/`; leitura visual minima feita, sem precedente direto para `K_5/T_5`. |
| `kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.pdf` | Valentina Kiritchenko, Michael Tsfasman, Serge Vladuts, Ilya Zakharevich, "Quadratic residue patterns, algebraic curves and a K3 surface", FFA 101 (2025), arXiv:2403.16326 | Precedente forte para padroes de residuos, cliques de Paley, curvas, K3 e tracos de Frobenius/CM; nao contem diretamente a formula `c_3(Gamma)/T_5` na busca inicial. |
| `parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.pdf` | J. C. Parnami, M. K. Agrawal, A. R. Rajwade, "Jacobi sums and cyclotomic numbers for a finite field", Acta Arithmetica 41.1 (1982), 1-13 | Referencia primaria para numeros ciclotomicos `A_ij` em corpos finitos, definidos por condicoes simultaneas `chi(v)` e `chi(v+1)`. Baixado de fonte aberta; texto sem OCR, paginas renderizadas em `referencias/parnami_agrawal_rajwade_1982_scan_pages/`. Precedente metodologico forte, sem evidencia direta de `K_5/T_5` na leitura visual minima. |
| `katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.pdf` | S. A. Katre, A. R. Rajwade, "Complete solution of the cyclotomic problem in F_q for any prime modulus l, q=p^alpha, p == 1 (mod l)", Acta Arithmetica 45.3 (1985), 183-199 | Referencia primaria para equivalencia entre Jacobi sums `J(i,j)` e numeros ciclotomicos `A_ij`; inclui solucao do problema ciclotomico para modulo primo e exemplo de ordem 5. PDF escaneado; paginas renderizadas em `referencias/katre_rajwade_1985_scan_pages/`. |
| `katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf` | S. A. Katre, A. R. Rajwade, "Resolution of the sign ambiguity in the determination of the cyclotomic numbers of order 4 and the corresponding Jacobsthal sum", Mathematica Scandinavica 60 (1987), 52-62 | Referencia primaria para numeros ciclotomicos de ordem 4 e soma de Jacobsthal; resolve ambiguidade de sinal em termos de `q=s^2+t^2`. Relevante para normalizacoes de baixa ordem e comparacao com o termo gaussiano `u`. PDF escaneado; paginas renderizadas em `referencias/katre_rajwade_1987_scan_pages/`. |

## Pendente de download

| Referencia | Motivo |
| --- | --- |
| Mullin, Yucas, "Some colouring problems for Paley graphs", Discrete Mathematics, 2005 | O servidor remoto da copia aberta em `repository.essex.ac.uk/4029/1/hmpaper.pdf` recusou conexao durante o download. Manter como pendente; buscar outro espelho antes de citar detalhes. |
| Cohen, "Clique numbers of Paley graphs", Quaestiones Mathematicae, 1988 | Encontrado via pagina agregadora/ResearchGate, mas sem URL direta confiavel para PDF aberto no momento do levantamento. Usar apenas metadados ate obter copia verificavel. |
| Broere, Doman, Ridley, "The clique numbers and chromatic numbers of certain Paley graphs", Quaestiones Mathematicae, 1988 | Referencia historica importante para o caso q quadrado; ainda precisa de copia verificavel. |
| Evans, Pulham, Sheehan, formula para K4(Paley) | Aparece como precedente citado em Dawsey-McCarthy 2020; localizar artigo original antes de usar como autoridade primaria. |
| OCR textual de Carlitz 1956 | Paginas PNG legiveis foram extraidas, mas ainda falta OCR/texto pesquisavel para auditoria completa. |
| OCR/transcricao dos PDFs ciclotomicos escaneados | Carlitz 1956, Parnami-Agrawal-Rajwade 1982, Katre-Rajwade 1985 e Katre-Rajwade 1987 estao legiveis como PNG, mas ainda sem texto pesquisavel confiavel. |

## Proxima extracao minima

1. Extrair definicoes e normalizacoes: caracter multiplicativo, extensao em zero, definicao de `G_k(q)`, `K_m(G)`, `3F2`.
2. Extrair formulas fechadas conhecidas para `K_3` e `K_4` em Paley/generalized Paley.
3. Mapear quais formulas sao exatamente para contagem de subgrafos completos e quais sao para clique number maximo.
4. Marcar toda correspondencia com momentos verticais como hipotese interna ate derivacao ou validacao computacional independente.
