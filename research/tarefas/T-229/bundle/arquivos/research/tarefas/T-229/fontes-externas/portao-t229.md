---
id: T229-PORTAO-PRECEDENCIA
tipo_documento: evidencia.saida_bruta
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-09
atualizado_em: 2026-10-09
gerado_por: agente-cientifico
ator: cientifico-T229-s1
tarefa_id: T-229
---

# T-229 — saidas do portao de precedencia e da varredura do texto integral de 003a (etapa 0)

Gerado na etapa 0 de `T-229` por `cientifico-T229-s1`, 2026-10-09, HEAD `7cbb573f`, Node v26.7.0,
raiz do repositorio como cwd. Este arquivo e a "saida do portao de precedencia congelada no bundle"
que o `criterio_de_morte` da tarefa nomeia. Os tres scripts auxiliares (`raizes.js`,
`rodar-portao.js`, `varrer-003a.js`) rodaram do scratchpad da sessao e estao transcritos
integralmente na secao 5; nao executam nada alem de `portao-precedencia.js` e `busca-literal.js`.

## 1. Denominador (raizes)

`raizes.js` desce a partir de oito raizes (`fontes-legadas/brain`, `fontes-legadas/labs`,
`research/evidencias`, `research/labs`, `research/linhagens`, `research/oportunidades`,
`research/revisoes`, `artigos`) e emite um `--em` por diretorio cujos arquivos decodificam
todos como UTF-8, descendo ate o arquivo quando nao. Resultado: 106 entradas `--em`,
**4418 arquivos varridos**, **82 arquivos ignorados por nao
decodificarem UTF-8** (PDF/PNG; lista abaixo). `research/tarefas/` (copias congeladas em bundles e
outboxes), `research/projecoes/` (vista gerada) e `research/avaliacoes/` ficaram FORA das raizes
de proposito: nao sao superficie de afirmacao do projeto; o `grep -r -l -i -E` da etapa 0 achou
nelas so copias das mesmas fontes.

Ignorados (nao-UTF-8): `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bhowmik_barman_2022_peisert_complete_subgraphs_arxiv2205.03928.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bhowmik_barman_2023_cliques_orders_three_four_paley_type_arxiv2301.07021.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bringmann_kane_pujahari_2020_moments_trace_frobenius_arithmetic_progressions_arxiv2010.15325.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bringmann_kane_pujahari_2021_odd_moments_trace_frobenius_arxiv2112.08205.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_number_solutions_particular_equation_finite_field.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_01.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_02.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_03.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_04.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_05.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_formula_3_6_crop.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_formulas_3_7_3_11_crop.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_p7_formula_3_6.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_p7_formula_3_6_700dpi.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2021_hypergeometric_functions_modular_forms_arxiv2101.06303.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/fuselier_2007_hypergeometric_finite_fields_modular_forms_elliptic_curves.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_hypergeometric_functions_finite_fields.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p83_corollary_3_14.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p84_theorem_3_15.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p90_theorem_4_9.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p97_theorem_4_37.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_theorems_3_15_3_20-09.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_theorems_3_15_3_20-10.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_01.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_02.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_03.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_04.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_05.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_06.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_07.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_08.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_09.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_01.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_02.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_03.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_04.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_05.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_06.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_07.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_08.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_09.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_10.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_11.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kunisky_yu_2023_sos_lower_bound_paley_clique.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/mccarthy_springfield_2024_hypergeometric_orbits_generalized_paley.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_01.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_02.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_03.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_04.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_05.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_06.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_07.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/pech_2014_highly_regular_strongly_regular_graphs_arxiv1404.7716.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/reichard_2014_srg_7_vertex_condition_arxiv1401.6816.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/yip_2020_clique_number_paley_prime_power_arxiv2004.01175.pdf`, `artigos/06_tensorial_uniformity/en/main.pdf`, `artigos/07_selberg_duplication/preprint_selberg_duplication.pdf`, `artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.pdf`, `artigos/_outros-do-legado/labs/curvas_elipticas_schoof/artigo/preprint_cm_resonance.pdf`, `artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.pdf`, `artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.pdf`, `artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/artigo2_fita_laboratorio.pdf`, `artigos/extras/revisao_documentos_teoricos/pub3_nota_autocorrelacao/nota_autocorrelacao_hl.pdf`, `artigos/figuras/fig1_ck_growth.pdf`, `artigos/figuras/fig1_ck_growth.png`, `artigos/figuras/fig2_rho_theorem.pdf`, `artigos/figuras/fig2_rho_theorem.png`, `artigos/figuras/fig3_angular_dist.pdf`, `artigos/figuras/fig3_angular_dist.png`, `artigos/figuras/fig4_m2_thermometer.pdf`, `artigos/figuras/fig4_m2_thermometer.png`, `artigos/puzzle135_dossie/dossie_puzzle135.pdf`.

Consequencia: o PDF `kunisky_yu_2023_sos_lower_bound_paley_clique.pdf` e os demais PDFs de
`fontes-legadas/labs/sato_tate_vertical_cliques/referencias/` nao foram lidos pelo portao.

## 2. Consulta 1 (exploratoria; so contagens)

Termos (`JSON.stringify`): `["não-resíduo","nao-residuo","nao residuo","não resíduo","nonresidue","non-residue","n(p)","Graham–Ringrose","Graham-Ringrose","Ringrose","Burgess","Ankeny","least quadratic","Tonelli","Vinogradov"]`.
Controles: `["não-resíduo::research/evidencias/externas/MED-C081-omega-exato-ate-1493.md","nao-residuo::research/labs/ramsey-paley-clique/lab.md","non-residue::artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex","nonresidue::fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt","Graham–Ringrose::fontes-legadas/brain/REGISTRY.md","n(p)::research/evidencias/n-menor-nao-residuo.js","Tonelli::research/revisoes/RC-T-091-reproduzi-os-12-numeros-de-res-t-091-com-instrumento-indepen.md"]`.

Resumo (gerado de `portao1.json`, 423112 bytes, fora do bundle por ruido):

```json
{"arquivos_varridos":4418,"total_hits":1102,"por_termo":{"n(p)":728,"Vinogradov":53,"non-residue":7,"Burgess":2,"Ringrose":56,"least quadratic":3,"Graham–Ringrose":55,"Graham-Ringrose":55,"Tonelli":3,"não-resíduo":32,"nao-residuo":32,"nao residuo":32,"não resíduo":32,"nonresidue":12},"controles":[{"termo":"não-resíduo","arquivo":"research/evidencias/externas/MED-C081-omega-exato-ate-1493.md","passou":true},{"termo":"nao-residuo","arquivo":"research/labs/ramsey-paley-clique/lab.md","passou":true},{"termo":"non-residue","arquivo":"artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex","passou":true},{"termo":"nonresidue","arquivo":"fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt","passou":true},{"termo":"Graham–Ringrose","arquivo":"fontes-legadas/brain/REGISTRY.md","passou":true},{"termo":"n(p)","arquivo":"research/evidencias/n-menor-nao-residuo.js","passou":true},{"termo":"Tonelli","arquivo":"research/revisoes/RC-T-091-reproduzi-os-12-numeros-de-res-t-091-com-instrumento-indepen.md","passou":true}],"consultas_efetivas":[["não-resíduo","nao residuo"],["nao-residuo","nao residuo"],["nao residuo","nao residuo"],["não resíduo","nao residuo"],["nonresidue","nonresidue"],["non-residue","non residue"],["n(p)","n p"],["Graham–Ringrose","graham ringrose"],["Graham-Ringrose","graham ringrose"],["Ringrose","ringrose"],["Burgess","burgess"],["Ankeny","ankeny"],["least quadratic","least quadratic"],["Tonelli","tonelli"],["Vinogradov","vinogradov"]],"arquivos_com_hit_np":245}
```

**Ruido declarado (OP-880, mesma familia):** o portao normaliza `n(p)` para `n p` (parenteses
descartados), entao os 728 hits de `n(p)` casam qualquer `n` seguido de `p` (ex.: `$N = p` em
`artigos/03_primorial_cryptanalysis`). O termo foi retirado da consulta 2. `Vinogradov` (53 hits)
casa so Bombieri-Vinogradov e Vinogradov-Korobov nos arquivos lidos na triagem (listados na consulta
1: teoria_rh, uniformidade_tensorial_vaughan, artigos/06, paper_primorial_dilation, AUD-ZETA23,
OP-024, OP-849, OP-878); retirado da consulta 2. O portao tambem descarta comparadores (`≤`, `>`)
na normalizacao (OP-880): nenhuma consulta desta tarefa depende de desigualdade.

## 3. Consulta 2 (congelada; a que o criterio de morte cita)

Termos (`JSON.stringify`): `["não-resíduo","nonresidue","non-residue","Graham–Ringrose","Ringrose","Burgess","Ankeny","Linnik","least quadratic","Tonelli","weak GRH","Bhargava"]`.
Controles: `["não-resíduo::research/evidencias/externas/MED-C081-omega-exato-ate-1493.md","nao-residuo::research/labs/ramsey-paley-clique/lab.md","non-residue::artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex","nonresidue::fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt","Graham–Ringrose::fontes-legadas/brain/REGISTRY.md","Graham-Ringrose::research/evidencias/brain/C-081/evidencia.md","Burgess::artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md","Tonelli::fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp"]`.
Comando: `node rodar-portao.js raizes.json portao2.json termos2.json controles2.json` (secao 5), que chama
`node research/ferramentas/portao-precedencia.js buscar --termo ... --em <106 entradas> --controle ... --max-hits 5000`.

Leitura: zero hits para `Ankeny`, `weak GRH` e `Bhargava` NESTAS consultas e NESTAS raizes; nenhum
dos tres tem controle positivo da mesma palavra (nao ocorrem em arquivo conhecido do corpus); os
oito controles provam que o instrumento lia, nao que os tres termos seriam achados.

Saida integral (stdout do portao, JSON):

```json
{
  "consultas": [
    {
      "original": "não-resíduo",
      "efetiva": "nao residuo",
      "code_points": [
        "U+006E",
        "U+00E3",
        "U+006F",
        "U+002D",
        "U+0072",
        "U+0065",
        "U+0073",
        "U+00ED",
        "U+0064",
        "U+0075",
        "U+006F"
      ]
    },
    {
      "original": "nonresidue",
      "efetiva": "nonresidue",
      "code_points": [
        "U+006E",
        "U+006F",
        "U+006E",
        "U+0072",
        "U+0065",
        "U+0073",
        "U+0069",
        "U+0064",
        "U+0075",
        "U+0065"
      ]
    },
    {
      "original": "non-residue",
      "efetiva": "non residue",
      "code_points": [
        "U+006E",
        "U+006F",
        "U+006E",
        "U+002D",
        "U+0072",
        "U+0065",
        "U+0073",
        "U+0069",
        "U+0064",
        "U+0075",
        "U+0065"
      ]
    },
    {
      "original": "Graham–Ringrose",
      "efetiva": "graham ringrose",
      "code_points": [
        "U+0047",
        "U+0072",
        "U+0061",
        "U+0068",
        "U+0061",
        "U+006D",
        "U+2013",
        "U+0052",
        "U+0069",
        "U+006E",
        "U+0067",
        "U+0072",
        "U+006F",
        "U+0073",
        "U+0065"
      ]
    },
    {
      "original": "Ringrose",
      "efetiva": "ringrose",
      "code_points": [
        "U+0052",
        "U+0069",
        "U+006E",
        "U+0067",
        "U+0072",
        "U+006F",
        "U+0073",
        "U+0065"
      ]
    },
    {
      "original": "Burgess",
      "efetiva": "burgess",
      "code_points": [
        "U+0042",
        "U+0075",
        "U+0072",
        "U+0067",
        "U+0065",
        "U+0073",
        "U+0073"
      ]
    },
    {
      "original": "Ankeny",
      "efetiva": "ankeny",
      "code_points": [
        "U+0041",
        "U+006E",
        "U+006B",
        "U+0065",
        "U+006E",
        "U+0079"
      ]
    },
    {
      "original": "Linnik",
      "efetiva": "linnik",
      "code_points": [
        "U+004C",
        "U+0069",
        "U+006E",
        "U+006E",
        "U+0069",
        "U+006B"
      ]
    },
    {
      "original": "least quadratic",
      "efetiva": "least quadratic",
      "code_points": [
        "U+006C",
        "U+0065",
        "U+0061",
        "U+0073",
        "U+0074",
        "U+0020",
        "U+0071",
        "U+0075",
        "U+0061",
        "U+0064",
        "U+0072",
        "U+0061",
        "U+0074",
        "U+0069",
        "U+0063"
      ]
    },
    {
      "original": "Tonelli",
      "efetiva": "tonelli",
      "code_points": [
        "U+0054",
        "U+006F",
        "U+006E",
        "U+0065",
        "U+006C",
        "U+006C",
        "U+0069"
      ]
    },
    {
      "original": "weak GRH",
      "efetiva": "weak grh",
      "code_points": [
        "U+0077",
        "U+0065",
        "U+0061",
        "U+006B",
        "U+0020",
        "U+0047",
        "U+0052",
        "U+0048"
      ]
    },
    {
      "original": "Bhargava",
      "efetiva": "bhargava",
      "code_points": [
        "U+0042",
        "U+0068",
        "U+0061",
        "U+0072",
        "U+0067",
        "U+0061",
        "U+0076",
        "U+0061"
      ]
    }
  ],
  "raizes": [
    "fontes-legadas/brain",
    "fontes-legadas/labs/crivagem_kummer_altas_dimensoes",
    "fontes-legadas/labs/crivo_tensorial_bridge",
    "fontes-legadas/labs/curvas_elipticas_schoof",
    "fontes-legadas/labs/generalizacao_espectral_algebrica",
    "fontes-legadas/labs/generalizacao_ruido_central",
    "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey",
    "fontes-legadas/labs/informacao_crivo_gaps",
    "fontes-legadas/labs/langlands_geometric_bridge",
    "fontes-legadas/labs/mertens_oscilacao_segunda_ordem",
    "fontes-legadas/labs/sato_tate_vertical_cliques/DOSSIE_C6.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/PLANEJAMENTO_EXTRACAO_MAXIMA.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/SCHEDULER_PESQUISA.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/exploratorio_c6",
    "fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa",
    "fontes-legadas/labs/sato_tate_vertical_cliques/red_team",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_ACESSO_DICKSON_1935_T_D.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_CAMERON_GOETHALS_SEIDEL_1978_SUBCONSTITUINTES.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_2026-07-23.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_INTERSECOES_ORDEM4_PALEY_2026-07-23.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_PAIRWISE_SQUARE_DIFFERENCES_2026-07-23.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_BUCHAEV_TSFASMAN_2026_QR_LENGTH_4_5.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_ESTADO_DA_ARTE.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_KOVACIKOVA_2018_INDUCED_SUBGRAPHS_SRG.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/INDEX.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/PRECEDENCIA_C5_T5.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/cameron_goethals_seidel_1978_st_andrews_metadata.html",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_number_solutions_particular_equation_finite_field.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/evans_publications_ucsd_2026-07-23.html",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/fuselier_2007_hypergeometric_finite_fields_modular_forms_elliptic_curves.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_hypergeometric_functions_finite_fields.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/mccarthy_springfield_2024_hypergeometric_orbits_generalized_paley.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/pech_2014_highly_regular_strongly_regular_graphs_arxiv1404.7716.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/reichard_2014_srg_7_vertex_condition_arxiv1401.6816.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/teorias",
    "fontes-legadas/labs/sato_tate_vertical_cliques/validacoes",
    "fontes-legadas/labs/sato_tate_vertical_cliques/w3_langlands",
    "research/evidencias",
    "research/labs",
    "research/linhagens",
    "research/oportunidades",
    "research/revisoes",
    "artigos/01_primality_verification",
    "artigos/02_spokebit_cascade",
    "artigos/03_primorial_cryptanalysis",
    "artigos/04_primon_thermodynamics",
    "artigos/05_riemann_geometric_constraint",
    "artigos/06_tensorial_uniformity/README.md",
    "artigos/06_tensorial_uniformity/en/main.tex",
    "artigos/07_selberg_duplication/preprint_selberg_duplication.tex",
    "artigos/08_piso_dispersao",
    "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex",
    "artigos/10_rh_primorial_obstructions",
    "artigos/INDEX.md",
    "artigos/README.md",
    "artigos/_outros-do-legado/brain",
    "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_CM_RESONANCE.tex",
    "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md",
    "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/artigo/preprint_cm_resonance.tex",
    "artigos/_outros-do-legado/labs/sato_tate_vertical_cliques",
    "artigos/_outros-do-legado/labs/survey_3_faces_crt",
    "artigos/_outros-do-legado/labs_archive/ramsey_isomorfismo_5v",
    "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique",
    "artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md",
    "artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.pdf.txt",
    "artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.tex",
    "artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex",
    "artigos/coordenadas_primoriais",
    "artigos/extras/bacias_compostas_crt",
    "artigos/extras/quantum_primorial_sieve.tex",
    "artigos/extras/revisao_documentos_teoricos/ESTRATEGIA_PUBLICACAO_REVISTA.md",
    "artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/artigo2_fita_laboratorio.tex",
    "artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/dados",
    "artigos/extras/revisao_documentos_teoricos/pub3_nota_autocorrelacao/nota_autocorrelacao_hl.tex",
    "artigos/extras/spectral_thermometer.tex",
    "artigos/figuras/gerar_figuras.py",
    "artigos/puzzle135_dossie/dossie_puzzle135.tex",
    "artigos/referencias_base.bib"
  ],
  "arquivos_varridos": 4418,
  "controles": [
    {
      "termo": "não-resíduo",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "passou": true
    },
    {
      "termo": "nao-residuo",
      "arquivo": "research/labs/ramsey-paley-clique/lab.md",
      "passou": true
    },
    {
      "termo": "non-residue",
      "arquivo": "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex",
      "passou": true
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
      "passou": true
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "passou": true
    },
    {
      "termo": "Graham-Ringrose",
      "arquivo": "research/evidencias/brain/C-081/evidencia.md",
      "passou": true
    },
    {
      "termo": "Burgess",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "passou": true
    },
    {
      "termo": "Tonelli",
      "arquivo": "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp",
      "passou": true
    }
  ],
  "hits": [
    {
      "termo": "non-residue",
      "arquivo": "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex",
      "linha": 125,
      "trecho": "replacing ``quadratic residue'' by ``non-residue'' yields an isomorphic"
    },
    {
      "termo": "Linnik",
      "arquivo": "artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/paper_primorial_dilation.md",
      "linha": 208,
      "trecho": "**Análise do gap e Método de Dispersão:** A Condição (P4) não é provável incondicionalmente com a tecnologia analítica actual. Aplicando a Identidade de Vaughan e o Método de Dispersão de Linnik-Iwaniec ao módulo individual $P_k\\#$, o obstáculo recai sobre as somas trilineares (Tipo III). Usando a decomposição via CRT para somas de Kloosterman ($S(a,b; P_k\\#) = \\prod S(a_i,b_i; p_i)$) e o bound de Weil, o power saving teórico alcançável é $\\delta_{\\text{teórico}} = 1/(2(k+1))$. Para $P_4\\# = 210$, isto dá um bound individual incondicional de $\\mathcal{O}(N^{0.9})$, que é um *power saving* real sobre Siegel-Walfisz, mas insuficiente para os $N^{0.5+\\varepsilon}$ exigidos."
    },
    {
      "termo": "Burgess",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 376,
      "trecho": "4. **Burgess improvement**: Can $\\sigma^* = O(p^{3/8+\\varepsilon})$ be proven using Burgess bounds?"
    },
    {
      "termo": "Burgess",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 384,
      "trecho": "- [Bur63] Burgess, D.A. (1963). On character sums and L-series, II. *Proc. London Math. Soc.* 13, 524–536."
    },
    {
      "termo": "Ringrose",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 389,
      "trecho": "- [GR90] Graham, S.W., Ringrose, C.J. (1990). Lower bounds for least quadratic non-residues. *Analytic Number Theory (Allerton Park, 1989)*, 269–309."
    },
    {
      "termo": "least quadratic",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 389,
      "trecho": "- [GR90] Graham, S.W., Ringrose, C.J. (1990). Lower bounds for least quadratic non-residues. *Analytic Number Theory (Allerton Park, 1989)*, 269–309."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "linha": 30,
      "trecho": "- **Próximos passos**: derivar c₆ (superfícies abelianas?); compilar paper unificado Paley-Clique-Ramsey; ~~provar bound formal ω(P_p) = O(log p)~~ ⚠️ **enunciado falso por citação** (Graham–Ringrose via ω ≥ n(p)) — ver `OP-105`/`OP-106` e `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`. O alvo vivo é ω(P_p) = O(polylog p)"
    },
    {
      "termo": "Ringrose",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "linha": 30,
      "trecho": "- **Próximos passos**: derivar c₆ (superfícies abelianas?); compilar paper unificado Paley-Clique-Ramsey; ~~provar bound formal ω(P_p) = O(log p)~~ ⚠️ **enunciado falso por citação** (Graham–Ringrose via ω ≥ n(p)) — ver `OP-105`/`OP-106` e `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`. O alvo vivo é ω(P_p) = O(polylog p)"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "linha": 130,
      "trecho": "| C-081 | Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201) | ✅ | `complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8 primos e mede tempo de swap, não a razão. O 1.17 vem da tabela P7 de `pattern_search.js` (evidência de C-078), que **executada** imprime ω₀/ln(p) para **5** primos (13,17,29,37,41): a linha de p=13 vale **1.170** e a média das 5 vale **1.1741** — as duas leituras caem na mesma tabela de 5 primos, reescrita aqui como se fosse de 95. Medição exata sobre a amostra declarada: média **1.5512**, faixa [1.0589; 1.9263], deriva **1.4123 → 1.6872** entre as metades (corte em p=569, a fronteira da verificação exata de C-076), e **ω(P₁₂₀₁)=13** (não ~8.3). O rótulo *consistente com ω=O(log p)* é **falso por citação**: ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos) e Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p ⟹ ω/log p ilimitado. Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p). Fonte: `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`; regenerável em 2.2s por `research/evidencias/omega-paley-exato.c` | 24/mai |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "linha": 130,
      "trecho": "| C-081 | Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201) | ✅ | `complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8 primos e mede tempo de swap, não a razão. O 1.17 vem da tabela P7 de `pattern_search.js` (evidência de C-078), que **executada** imprime ω₀/ln(p) para **5** primos (13,17,29,37,41): a linha de p=13 vale **1.170** e a média das 5 vale **1.1741** — as duas leituras caem na mesma tabela de 5 primos, reescrita aqui como se fosse de 95. Medição exata sobre a amostra declarada: média **1.5512**, faixa [1.0589; 1.9263], deriva **1.4123 → 1.6872** entre as metades (corte em p=569, a fronteira da verificação exata de C-076), e **ω(P₁₂₀₁)=13** (não ~8.3). O rótulo *consistente com ω=O(log p)* é **falso por citação**: ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos) e Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p ⟹ ω/log p ilimitado. Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p). Fonte: `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`; regenerável em 2.2s por `research/evidencias/omega-paley-exato.c` | 24/mai |"
    },
    {
      "termo": "non-residue",
      "arquivo": "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp",
      "linha": 21,
      "trecho": "// Find cube root of unity: g^((p-1)/3) where g is non-residue"
    },
    {
      "termo": "Tonelli",
      "arquivo": "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp",
      "linha": 108,
      "trecho": "else{// Tonelli-Shanks"
    },
    {
      "termo": "Linnik",
      "arquivo": "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_4_caminhos_prova_Ck.md",
      "linha": 19,
      "trecho": "- **Status:** PROMISSOR — precisa do \"método de dispersão\" de Linnik"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "fontes-legadas/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md",
      "linha": 399,
      "trecho": "nao residuo aritmetico da escolha de `π` primario / `χ₆`. As duas ressalvas que a nota manda"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/PRECEDENCIA_C5_T5.md",
      "linha": 89,
      "trecho": "- A definicao de `n_p(Gamma)` conta configuracoes modulo translacao e permutacao, impondo condicoes de residuo/não-residuo em todas as diferencas. Para `Gamma = K_ell`, isso coincide com a contagem de `ell`-cliques de Paley dividida por `p`."
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt",
      "linha": 184,
      "trecho": "convenience of the reader. Choose a fixed quadratic residue and nonresidue"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt",
      "linha": 707,
      "trecho": "twist if2is a quadratic nonresidue modulop. Thus, if2is a quadratic"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt",
      "linha": 708,
      "trecho": "nonresidue modulop, that is, ifp≡3or5 (mod8), thena C = 0. Following"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
      "linha": 6,
      "trecho": "nonresidues. We do not consider 0 to be a quadratic residue or nonresidue, even though it"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
      "linha": 10,
      "trecho": "a is a quadratic nonresidue in F×"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
      "linha": 11,
      "trecho": "p , is a + 1 more or less likely to be a quadratic nonresidue?"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
      "linha": 22,
      "trecho": "(a = 4, 5, 6, 16), 5 pairs have a as a quadratic residue and a + 1 as a quadratic nonresidue"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
      "linha": 23,
      "trecho": "(a = 1, 7, 9, 11, 17), 4 pairs havea as a quadratic nonresidue anda+1 as a quadratic residue"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
      "linha": 29,
      "trecho": "quadratic residue and a + 1 is a quadratic nonresidue 25 times, a is a quadratic nonresidue"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
      "linha": 35,
      "trecho": "nonresidue, the following table says the frequency of the quadratic residue patterns among"
    },
    {
      "termo": "non-residue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 25,
      "trecho": "least quadratic non-residue modulo p? Another possibility is, e.g., to ask about the"
    },
    {
      "termo": "least quadratic",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 25,
      "trecho": "least quadratic non-residue modulo p? Another possibility is, e.g., to ask about the"
    },
    {
      "termo": "non-residue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 182,
      "trecho": "where s is any non-residue. This is closely related to the so-called “Gauss’ La st"
    },
    {
      "termo": "non-residue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 433,
      "trecho": "since − 1 is a non-residue in Fp, the curve E2 is a (non-trivial) quadratic twist of E1\\n\\n--- PAGE 8 ---\\n8 V. KIRITCHENKO, M. TSF ASMAN, S. VL ˘ADUT ¸ , AND I. ZAKHAREVICH"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 949,
      "trecho": "require that ri − rj be a quadratic nonresidue if vi and vj are not connected by an"
    },
    {
      "termo": "non-residue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 1350,
      "trecho": "p denotes a quadratic non-residue."
    },
    {
      "termo": "Linnik",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 1458,
      "trecho": "[GL] A.O. Gelfond, Yu.V. Linnik , Elementary Methods in the Analytic Theory of Numbers"
    },
    {
      "termo": "non-residue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 1463,
      "trecho": "[MT] K. McGown and E. Trevi ˜no, The least quadratic non-residue , preprint 2019"
    },
    {
      "termo": "least quadratic",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 1463,
      "trecho": "[MT] K. McGown and E. Trevi ˜no, The least quadratic non-residue , preprint 2019"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/evidencias/brain/C-076/evidencia.md",
      "linha": 72,
      "trecho": "por citação (Graham–Ringrose 1990: `n(p) = Ω(log p · log log log p)` para infinitos `p`, logo"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/evidencias/brain/C-076/evidencia.md",
      "linha": 72,
      "trecho": "por citação (Graham–Ringrose 1990: `n(p) = Ω(log p · log log log p)` para infinitos `p`, logo"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/evidencias/brain/C-081/evidencia.md",
      "linha": 40,
      "trecho": "`complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8 primos e mede tempo de swap, não a razão. O 1.17 vem da tabela P7 de `pattern_search.js` (evidência de C-078), que **executada** imprime ω₀/ln(p) para **5** primos (13,17,29,37,41): a linha de p=13 vale **1.170** e a média das 5 vale **1.1741** — as duas leituras caem na mesma tabela de 5 primos, reescrita aqui como se fosse de 95. Medição exata sobre a amostra declarada: média **1.5512**, faixa [1.0589; 1.9263], deriva **1.4123 → 1.6872** entre as metades (corte em p=569, a fronteira da verificação exata de C-076), e **ω(P₁₂₀₁)=13** (não ~8.3). O rótulo *consistente com ω=O(log p)* é **falso por citação**: ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos) e Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p ⟹ ω/log p ilimitado. Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p). Fonte: `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`; regenerável em 2.2s por `research/evidencias/omega-paley-exato.c`"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/evidencias/brain/C-081/evidencia.md",
      "linha": 40,
      "trecho": "`complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8 primos e mede tempo de swap, não a razão. O 1.17 vem da tabela P7 de `pattern_search.js` (evidência de C-078), que **executada** imprime ω₀/ln(p) para **5** primos (13,17,29,37,41): a linha de p=13 vale **1.170** e a média das 5 vale **1.1741** — as duas leituras caem na mesma tabela de 5 primos, reescrita aqui como se fosse de 95. Medição exata sobre a amostra declarada: média **1.5512**, faixa [1.0589; 1.9263], deriva **1.4123 → 1.6872** entre as metades (corte em p=569, a fronteira da verificação exata de C-076), e **ω(P₁₂₀₁)=13** (não ~8.3). O rótulo *consistente com ω=O(log p)* é **falso por citação**: ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos) e Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p ⟹ ω/log p ilimitado. Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p). Fonte: `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`; regenerável em 2.2s por `research/evidencias/omega-paley-exato.c`"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/evidencias/brain/C-081/evidencia.md",
      "linha": 46,
      "trecho": "⚠️ **O número transcrito não regenera.** `complexity_analysis.js` usa 8 primos e mede tempo de swap, não a razão `ω₀/ln p`; o 1.17 é a média exata dos **5** primos de `pattern_search.js` (evidência de C-078), valor 1.1741. Sobre a amostra declarada (95 primos, p≤1201) a medição exata dá **1.5512**, com deriva 1.4123 → 1.6872 e ω(P₁₂₀₁)=13. O rótulo `ω = O(log p)` é falso por citação (Graham–Ringrose, via ω ≥ n(p)). Fonte: [[research/evidencias/externas/MED-C081-omega-exato-ate-1493.md]]. **Retratação não executada** — pendente do rito de `AGENTS.md §2.5` por [[research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md]]."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/evidencias/brain/C-081/evidencia.md",
      "linha": 46,
      "trecho": "⚠️ **O número transcrito não regenera.** `complexity_analysis.js` usa 8 primos e mede tempo de swap, não a razão `ω₀/ln p`; o 1.17 é a média exata dos **5** primos de `pattern_search.js` (evidência de C-078), valor 1.1741. Sobre a amostra declarada (95 primos, p≤1201) a medição exata dá **1.5512**, com deriva 1.4123 → 1.6872 e ω(P₁₂₀₁)=13. O rótulo `ω = O(log p)` é falso por citação (Graham–Ringrose, via ω ≥ n(p)). Fonte: [[research/evidencias/externas/MED-C081-omega-exato-ate-1493.md]]. **Retratação não executada** — pendente do rito de `AGENTS.md §2.5` por [[research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md]]."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.log.md",
      "linha": 20,
      "trecho": "| 2 | 2026-08-16 | arquiteto | pergunta de validacao do dono | extensao | os dois scripts legados foram EXECUTADOS, nao so lidos: complexity_analysis.js nunca imprime 1,17 e pattern_search.js imprime a tabela P7 com linha p=13 = 1.170 e media 1.1741; precedencia da cadeia Graham-Ringrose conferida contra a literatura | f7548561ac22 |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.log.md",
      "linha": 20,
      "trecho": "| 2 | 2026-08-16 | arquiteto | pergunta de validacao do dono | extensao | os dois scripts legados foram EXECUTADOS, nao so lidos: complexity_analysis.js nunca imprime 1,17 e pattern_search.js imprime a tabela P7 com linha p=13 = 1.170 e media 1.1741; precedencia da cadeia Graham-Ringrose conferida contra a literatura | f7548561ac22 |"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 49,
      "trecho": "| cota inferior `ω(P_p) ≥ n(p)`, `n(p)` = menor não-resíduo (o segmento `{0,…,n(p)-1}` é clique, pois toda diferença é `< n(p)` e portanto resíduo) | **0 violações em 116 primos** |"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 127,
      "trecho": "2. Graham–Ringrose (1990): `n(p) = Ω(log p · log log log p)` para infinitos `p`;"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 127,
      "trecho": "2. Graham–Ringrose (1990): `n(p) = Ω(log p · log log log p)` para infinitos `p`;"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 131,
      "trecho": "`ω(P_p) ≥ log p · log log log p` para infinitos `p`, obtida por Graham–Ringrose via menor"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 131,
      "trecho": "`ω(P_p) ≥ log p · log log log p` para infinitos `p`, obtida por Graham–Ringrose via menor"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 132,
      "trecho": "não-resíduo, é o estado da arte publicado para cliques de Paley — aparece como fundo em"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 166,
      "trecho": "nomeado e congelado é `research/evidencias/n-menor-nao-residuo.js`, que computa `n(p)` por"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 169,
      "trecho": "node research/evidencias/n-menor-nao-residuo.js 1493   # imprime p,n(p)"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 173,
      "trecho": "`n(p)` = menor não-resíduo quadrático, a cota inferior da §6."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/evidencias/n-menor-nao-residuo.js",
      "linha": 2,
      "trecho": "// id: research.evidencias.n-menor-nao-residuo"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/evidencias/n-menor-nao-residuo.js",
      "linha": 9,
      "trecho": "// n-menor-nao-residuo.js — produtor da coluna n(p) de MED-C081 secao 9 (OP-206)"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/evidencias/n-menor-nao-residuo.js",
      "linha": 23,
      "trecho": "// Uso: node n-menor-nao-residuo.js <p_max>"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/labs/ramsey-paley-clique/lab.md",
      "linha": 41,
      "trecho": "de P_p (n(p) = menor nao-residuo), logo omega(P_p) >= n(p); Graham-Ringrose (1990) prova"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/labs/ramsey-paley-clique/lab.md",
      "linha": 41,
      "trecho": "de P_p (n(p) = menor nao-residuo), logo omega(P_p) >= n(p); Graham-Ringrose (1990) prova"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/labs/ramsey-paley-clique/lab.md",
      "linha": 41,
      "trecho": "de P_p (n(p) = menor nao-residuo), logo omega(P_p) >= n(p); Graham-Ringrose (1990) prova"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/linhagens/ces/CES-N-001.md",
      "linha": 430,
      "trecho": "nao residuo aritmetico da escolha de `π` primario / `χ₆`. As duas ressalvas que a nota manda"
    },
    {
      "termo": "Linnik",
      "arquivo": "research/linhagens/psq/PSQ-resultado-4-caminhos-prova-ck.md",
      "linha": 17,
      "trecho": "> - **o original declara:** *\"Status:** PARCIALMENTE VIÁVEL — requer decomposição de Vaughan\"* · *\"Status:** PROMISSOR — precisa do \"método de dispersão\" de Linnik\"* · *\"Status:** MELHOR CANDIDATO — incondicional, framework existente (MR-Tao 2019)\"* · *\"Status:** GAP TÉCNICO — refinamento via esparsidade pode funcionar\"*"
    },
    {
      "termo": "Linnik",
      "arquivo": "research/linhagens/psq/PSQ-resultado-4-caminhos-prova-ck.md",
      "linha": 50,
      "trecho": "- **Status:** PROMISSOR — precisa do \"método de dispersão\" de Linnik"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 67,
      "trecho": "- **Próximos passos**: derivar c₆ (superfícies abelianas?); compilar paper unificado Paley-Clique-Ramsey; ~~provar bound formal ω(P_p) = O(log p)~~ ⚠️ **enunciado falso por citação** (Graham–Ringrose via ω ≥ n(p)) — ver `OP-105`/`OP-106` e `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`. O alvo vivo é ω(P_p) = O(polylog p)"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 67,
      "trecho": "- **Próximos passos**: derivar c₆ (superfícies abelianas?); compilar paper unificado Paley-Clique-Ramsey; ~~provar bound formal ω(P_p) = O(log p)~~ ⚠️ **enunciado falso por citação** (Graham–Ringrose via ω ≥ n(p)) — ver `OP-105`/`OP-106` e `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`. O alvo vivo é ω(P_p) = O(polylog p)"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 167,
      "trecho": "| C-081 | Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201) | ✅ | `complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8 primos e mede tempo de swap, não a razão. O 1.17 vem da tabela P7 de `pattern_search.js` (evidência de C-078), que **executada** imprime ω₀/ln(p) para **5** primos (13,17,29,37,41): a linha de p=13 vale **1.170** e a média das 5 vale **1.1741** — as duas leituras caem na mesma tabela de 5 primos, reescrita aqui como se fosse de 95. Medição exata sobre a amostra declarada: média **1.5512**, faixa [1.0589; 1.9263], deriva **1.4123 → 1.6872** entre as metades (corte em p=569, a fronteira da verificação exata de C-076), e **ω(P₁₂₀₁)=13** (não ~8.3). O rótulo *consistente com ω=O(log p)* é **falso por citação**: ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos) e Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p ⟹ ω/log p ilimitado. Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p). Fonte: `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`; regenerável em 2.2s por `research/evidencias/omega-paley-exato.c` | 24/mai |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 167,
      "trecho": "| C-081 | Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201) | ✅ | `complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8 primos e mede tempo de swap, não a razão. O 1.17 vem da tabela P7 de `pattern_search.js` (evidência de C-078), que **executada** imprime ω₀/ln(p) para **5** primos (13,17,29,37,41): a linha de p=13 vale **1.170** e a média das 5 vale **1.1741** — as duas leituras caem na mesma tabela de 5 primos, reescrita aqui como se fosse de 95. Medição exata sobre a amostra declarada: média **1.5512**, faixa [1.0589; 1.9263], deriva **1.4123 → 1.6872** entre as metades (corte em p=569, a fronteira da verificação exata de C-076), e **ω(P₁₂₀₁)=13** (não ~8.3). O rótulo *consistente com ω=O(log p)* é **falso por citação**: ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos) e Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p ⟹ ω/log p ilimitado. Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p). Fonte: `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`; regenerável em 2.2s por `research/evidencias/omega-paley-exato.c` | 24/mai |"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/linhagens/stv/STV-precedencia-c5-t5.md",
      "linha": 120,
      "trecho": "- A definicao de `n_p(Gamma)` conta configuracoes modulo translacao e permutacao, impondo condicoes de residuo/não-residuo em todas as diferencas. Para `Gamma = K_ell`, isso coincide com a contagem de `ell`-cliques de Paley dividida por `p`."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-014-claims-escopados-direto-em-objetivo-mas-documento-de-objetiv.md",
      "linha": 73,
      "trecho": "não resíduo deste defeito."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md",
      "linha": 56,
      "trecho": "diferença é menor que o menor não-resíduo, logo resíduo), então `ω(P_p) ≥ n(p)` — verificado"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md",
      "linha": 57,
      "trecho": "em 116 primos, zero violações. Com Graham–Ringrose (1990), `n(p) = Ω(log p·log log log p)`"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md",
      "linha": 57,
      "trecho": "em 116 primos, zero violações. Com Graham–Ringrose (1990), `n(p) = Ω(log p·log log log p)`"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md",
      "linha": 97,
      "trecho": "Nenhuma duplicata. Relacionadas nascidas do mesmo achado: [[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]] (estado do lab) e"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md",
      "linha": 97,
      "trecho": "Nenhuma duplicata. Relacionadas nascidas do mesmo achado: [[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]] (estado do lab) e"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 2,
      "trecho": "id: research.historico.oportunidades-op-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 2,
      "trecho": "id: research.historico.oportunidades-op-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 6,
      "trecho": "alvo: research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 6,
      "trecho": "alvo: research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 11,
      "trecho": "# Histórico — OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 11,
      "trecho": "# Histórico — OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 19,
      "trecho": "| 1 | 2026-08-15 | sistema | relatorio externo Discovery Harness 2026-08-15; medicao MED-C081 do arquiteto | criacao | achado em relatorio externo Discovery Harness 2026-08-15; medicao MED-C081 do arquiteto: omega(P_p)=O(log p) e falso por citacao (Graham-Ringrose) e a medicao exata da faixa fresca p>1201 toca o criterio de encerramento de LAB-RAMSEY-PALEY-CLIQUE | c912d8cb7bcf |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 19,
      "trecho": "| 1 | 2026-08-15 | sistema | relatorio externo Discovery Harness 2026-08-15; medicao MED-C081 do arquiteto | criacao | achado em relatorio externo Discovery Harness 2026-08-15; medicao MED-C081 do arquiteto: omega(P_p)=O(log p) e falso por citacao (Graham-Ringrose) e a medicao exata da faixa fresca p>1201 toca o criterio de encerramento de LAB-RAMSEY-PALEY-CLIQUE | c912d8cb7bcf |"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 23,
      "trecho": "| 5 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | resolvida de verdade: omega(P_p)=O(log p) e falsa por citacao (Graham-Ringrose 1990, nao so por medicao), confirmada pela faixa fresca; LAB-RAMSEY-PALEY-CLIQUE encerrado por refutada -- O(p^1,88) perde a garantia condicional. omega=O(polylog p) segue intocada, nao e este lab que a persegue. | 7cd9677e8446 |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 23,
      "trecho": "| 5 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | resolvida de verdade: omega(P_p)=O(log p) e falsa por citacao (Graham-Ringrose 1990, nao so por medicao), confirmada pela faixa fresca; LAB-RAMSEY-PALEY-CLIQUE encerrado por refutada -- O(p^1,88) perde a garantia condicional. omega=O(polylog p) segue intocada, nao e este lab que a persegue. | 7cd9677e8446 |"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md",
      "linha": 17,
      "trecho": "# OP-106 — omega(P_p)=O(log p) e falso por citacao (Graham-Ringrose) e a medicao exata da faixa fresca p>1201 toca o criterio de encerramento de LAB-RAMSEY-PALEY-CLIQUE"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md",
      "linha": 17,
      "trecho": "# OP-106 — omega(P_p)=O(log p) e falso por citacao (Graham-Ringrose) e a medicao exata da faixa fresca p>1201 toca o criterio de encerramento de LAB-RAMSEY-PALEY-CLIQUE"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md",
      "linha": 43,
      "trecho": "(`n(p)` = menor não-resíduo), logo `ω(P_p) ≥ n(p)`; Graham–Ringrose (1990) dá `n(p) ="
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md",
      "linha": 43,
      "trecho": "(`n(p)` = menor não-resíduo), logo `ω(P_p) ≥ n(p)`; Graham–Ringrose (1990) dá `n(p) ="
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md",
      "linha": 43,
      "trecho": "(`n(p)` = menor não-resíduo), logo `ω(P_p) ≥ n(p)`; Graham–Ringrose (1990) dá `n(p) ="
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md",
      "linha": 82,
      "trecho": "**Encerrada em 2026-08-31.** resolvida de verdade: omega(P_p)=O(log p) e falsa por citacao (Graham-Ringrose 1990, nao so por medicao), confirmada pela faixa fresca; LAB-RAMSEY-PALEY-CLIQUE encerrado por refutada -- O(p^1,88) perde a garantia condicional. omega=O(polylog p) segue intocada, nao e este lab que a persegue."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md",
      "linha": 82,
      "trecho": "**Encerrada em 2026-08-31.** resolvida de verdade: omega(P_p)=O(log p) e falsa por citacao (Graham-Ringrose 1990, nao so por medicao), confirmada pela faixa fresca; LAB-RAMSEY-PALEY-CLIQUE encerrado por refutada -- O(p^1,88) perde a garantia condicional. omega=O(polylog p) segue intocada, nao e este lab que a persegue."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-107-c6-do-lab-paley-reduzido-a-um-unico-lema-nomeado-momentos-to.md",
      "linha": 86,
      "trecho": "de artefato externo sobre `c₆`. Relacionadas do mesmo relatório: [[research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md]], [[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]]."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-107-c6-do-lab-paley-reduzido-a-um-unico-lema-nomeado-momentos-to.md",
      "linha": 86,
      "trecho": "de artefato externo sobre `c₆`. Relacionadas do mesmo relatório: [[research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md]], [[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]]."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-121-registry-aceita-rotulo-consistente-com-x-sem-nomear-qual-teo.md",
      "linha": 37,
      "trecho": "era **falso por citação** (Graham–Ringrose). `OP-105`/`OP-106`, `MED-C081-omega-exato-ate-1493`."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-121-registry-aceita-rotulo-consistente-com-x-sem-nomear-qual-teo.md",
      "linha": 37,
      "trecho": "era **falso por citação** (Graham–Ringrose). `OP-105`/`OP-106`, `MED-C081-omega-exato-ate-1493`."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.log.md",
      "linha": 22,
      "trecho": "| 4 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Investigado por leitura de fonte primaria (nao executado): artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md secoes 4.2-4.3 e 6.1 confirmam a hipotese da OP -- o resultado condicional depende de GAPS-S (Nivel 5, empirica) E, dentro da propria prova do Teorema 4.3 (linha 153, 'sigma* <= beta*omega = O(log p)'), de omega(P_p)=O(log p) (Nivel 1 na propria hierarquia dos autores, 'the hardest, Open 50+ years', a mesma Paley Clique Conjecture que OP-106 mediu falsa por citacao via Graham-Ringrose). Achado registrado com citacoes de linha em research/evidencias/brain/C-076/evidencia.md. Conteudo da investigacao esta pronto; a edicao da linha C-076 no REGISTRY (fontes-legadas/brain/REGISTRY.md) e adicao a superficie canonica de claims (AGENTS.md 2.5) e fica pendente de parecer do revisor-critico e conformidade do revisor-integrador -- nao editei REGISTRY.md. | 7f61e1b622e8 |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.log.md",
      "linha": 22,
      "trecho": "| 4 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Investigado por leitura de fonte primaria (nao executado): artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md secoes 4.2-4.3 e 6.1 confirmam a hipotese da OP -- o resultado condicional depende de GAPS-S (Nivel 5, empirica) E, dentro da propria prova do Teorema 4.3 (linha 153, 'sigma* <= beta*omega = O(log p)'), de omega(P_p)=O(log p) (Nivel 1 na propria hierarquia dos autores, 'the hardest, Open 50+ years', a mesma Paley Clique Conjecture que OP-106 mediu falsa por citacao via Graham-Ringrose). Achado registrado com citacoes de linha em research/evidencias/brain/C-076/evidencia.md. Conteudo da investigacao esta pronto; a edicao da linha C-076 no REGISTRY (fontes-legadas/brain/REGISTRY.md) e adicao a superficie canonica de claims (AGENTS.md 2.5) e fica pendente de parecer do revisor-critico e conformidade do revisor-integrador -- nao editei REGISTRY.md. | 7f61e1b622e8 |"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md",
      "linha": 32,
      "trecho": "que `OP-106` mediu **falsa por citação** — Graham–Ringrose (1990) dá `n(p) = Ω(log p · log log log p)`"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md",
      "linha": 32,
      "trecho": "que `OP-106` mediu **falsa por citação** — Graham–Ringrose (1990) dá `n(p) = Ω(log p · log log log p)`"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md",
      "linha": 57,
      "trecho": "[[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]],"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md",
      "linha": 57,
      "trecho": "[[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]],"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md",
      "linha": 62,
      "trecho": "**Encerrada em 2026-08-31.** Investigado por leitura de fonte primaria (nao executado): artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md secoes 4.2-4.3 e 6.1 confirmam a hipotese da OP -- o resultado condicional depende de GAPS-S (Nivel 5, empirica) E, dentro da propria prova do Teorema 4.3 (linha 153, 'sigma* <= beta*omega = O(log p)'), de omega(P_p)=O(log p) (Nivel 1 na propria hierarquia dos autores, 'the hardest, Open 50+ years', a mesma Paley Clique Conjecture que OP-106 mediu falsa por citacao via Graham-Ringrose). Achado registrado com citacoes de linha em research/evidencias/brain/C-076/evidencia.md. Conteudo da investigacao esta pronto; a edicao da linha C-076 no REGISTRY (fontes-legadas/brain/REGISTRY.md) e adicao a superficie canonica de claims (AGENTS.md 2.5) e fica pendente de parecer do revisor-critico e conformidade do revisor-integrador -- nao editei REGISTRY.md."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md",
      "linha": 62,
      "trecho": "**Encerrada em 2026-08-31.** Investigado por leitura de fonte primaria (nao executado): artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md secoes 4.2-4.3 e 6.1 confirmam a hipotese da OP -- o resultado condicional depende de GAPS-S (Nivel 5, empirica) E, dentro da propria prova do Teorema 4.3 (linha 153, 'sigma* <= beta*omega = O(log p)'), de omega(P_p)=O(log p) (Nivel 1 na propria hierarquia dos autores, 'the hardest, Open 50+ years', a mesma Paley Clique Conjecture que OP-106 mediu falsa por citacao via Graham-Ringrose). Achado registrado com citacoes de linha em research/evidencias/brain/C-076/evidencia.md. Conteudo da investigacao esta pronto; a edicao da linha C-076 no REGISTRY (fontes-legadas/brain/REGISTRY.md) e adicao a superficie canonica de claims (AGENTS.md 2.5) e fica pendente de parecer do revisor-critico e conformidade do revisor-integrador -- nao editei REGISTRY.md."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-206-a-secao-8-de-med-c081-nao-regenera-a-coluna-n-p-nem-a-checag.log.md",
      "linha": 21,
      "trecho": "| 3 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Consertado: criado e congelado research/evidencias/n-menor-nao-residuo.js, produtor nomeado da coluna n(p) que faltava -- computa menor nao-residuo quadratico mod p por peneira, reproduz as 116 linhas da secao 9 de MED-C081 sem divergencia (0 mismatches conferidos programaticamente). Secao 8 (Reproducao) agora cita o script e explica por que omega-paley-exato.c nao o cobre. Historico registrado. | 741aed85ee51 |"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-206-a-secao-8-de-med-c081-nao-regenera-a-coluna-n-p-nem-a-checag.md",
      "linha": 19,
      "trecho": "`omega-paley-exato.c` imprime exatamente tres colunas (`p,omega,ratio`, `printf` da linha 84) e nao ha mencao a residuo, nao-residuo ou `n(p)` no fonte inteiro. Mas `MED-C081` secao 9 publica uma coluna `n(p)` para 116 primos e a secao 2 publica *\"0 violacoes em 116 primos\"* para a cota `omega(P_p) >= n(p)` — e a secao 8, *\"Reproducao\"*, oferece so os dois comandos do `.c`. **O produtor da coluna `n(p)` nao esta nomeado em lugar nenhum.**"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-206-a-secao-8-de-med-c081-nao-regenera-a-coluna-n-p-nem-a-checag.md",
      "linha": 27,
      "trecho": "**Reimplementado independentemente duas vezes e CONFIRMA nas duas.** O executor escreveu o seu `checks.js`; o revisor escreveu outra peneira (quadrados mod `p`, menor nao-residuo por varredura) sem olhar a do executor: **0 violacoes em 116 primos**, com `n(13)=2`, `n(17)=3`, `n(41)=3`, `n(101)=2`, `n(109)=2`, `n(1009)=11`, `n(1201)=11` — identicos a tabela da secao 9. Verificado tambem que o segmento inicial `{0..n(p)-1}` e mesmo clique (`p=101`)."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-206-a-secao-8-de-med-c081-nao-regenera-a-coluna-n-p-nem-a-checag.md",
      "linha": 41,
      "trecho": "Rodado `grep -rl \"n(p)\\|nao-residuo\" research/oportunidades/*.md`. `OP-106` nomeia a cota mas mede o efeito dela sobre o criterio de encerramento do lab, nao o caminho de reproducao. Nenhuma mede a ausencia de produtor. Nenhuma duplicata."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-206-a-secao-8-de-med-c081-nao-regenera-a-coluna-n-p-nem-a-checag.md",
      "linha": 45,
      "trecho": "**Encerrada em 2026-08-31.** Consertado: criado e congelado research/evidencias/n-menor-nao-residuo.js, produtor nomeado da coluna n(p) que faltava -- computa menor nao-residuo quadratico mod p por peneira, reproduz as 116 linhas da secao 9 de MED-C081 sem divergencia (0 mismatches conferidos programaticamente). Secao 8 (Reproducao) agora cita o script e explica por que omega-paley-exato.c nao o cobre. Historico registrado."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 2,
      "trecho": "id: research.historico.oportunidades-op-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 2,
      "trecho": "id: research.historico.oportunidades-op-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 6,
      "trecho": "alvo: research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 6,
      "trecho": "alvo: research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 11,
      "trecho": "# Histórico — OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 11,
      "trecho": "# Histórico — OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 19,
      "trecho": "| 1 | 2026-08-19 | sistema | T-052, achado 1 de RC-T-052 (agente-1) | criacao | achado em T-052, achado 1 de RC-T-052 (agente-1): MED-C081 secao 6 sustenta o passo Graham-Ringrose com a frase citacao conferida contra a literatura e nenhum marcador de profundidade: toda tarefa que cita MED-C081 herda uma fonte nao lida sem saber | 4e7513491ae6 |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 19,
      "trecho": "| 1 | 2026-08-19 | sistema | T-052, achado 1 de RC-T-052 (agente-1) | criacao | achado em T-052, achado 1 de RC-T-052 (agente-1): MED-C081 secao 6 sustenta o passo Graham-Ringrose com a frase citacao conferida contra a literatura e nenhum marcador de profundidade: toda tarefa que cita MED-C081 herda uma fonte nao lida sem saber | 4e7513491ae6 |"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 22,
      "trecho": "| 4 | 2026-08-31 | planejador | OP-209, triagem em 2026-08-31 | reclassificacao | triagem: bloqueado por falta de acesso a rede/fonte externa (Graham-Ringrose 1990) | 790733587f81 |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 22,
      "trecho": "| 4 | 2026-08-31 | planejador | OP-209, triagem em 2026-08-31 | reclassificacao | triagem: bloqueado por falta de acesso a rede/fonte externa (Graham-Ringrose 1990) | 790733587f81 |"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 17,
      "trecho": "# OP-209 — MED-C081 secao 6 sustenta o passo Graham-Ringrose com a frase citacao conferida contra a literatura e nenhum marcador de profundidade: toda tarefa que cita MED-C081 herda uma fonte nao lida sem saber"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 17,
      "trecho": "# OP-209 — MED-C081 secao 6 sustenta o passo Graham-Ringrose com a frase citacao conferida contra a literatura e nenhum marcador de profundidade: toda tarefa que cita MED-C081 herda uma fonte nao lida sem saber"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 21,
      "trecho": "`MED-C081` secao 6 apoia o passo 2 da cadeia que torna `omega = O(log p)` falso — Graham-Ringrose (1990), `n(p) = Omega(log p . log log log p)` para infinitos `p` — numa unica frase, *\"Citacao conferida contra a literatura em 2026-08-16\"*, sem marcador de profundidade, sem teorema, sem pagina e sem artefato. A forma que `revisor-critico.md` secao 2 define (`[LIDO - abstract]`, `[LIDO - secao 3, Teorema 4.1]`, `[LIDO - texto completo]`) nao aparece."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 21,
      "trecho": "`MED-C081` secao 6 apoia o passo 2 da cadeia que torna `omega = O(log p)` falso — Graham-Ringrose (1990), `n(p) = Omega(log p . log log log p)` para infinitos `p` — numa unica frase, *\"Citacao conferida contra a literatura em 2026-08-16\"*, sem marcador de profundidade, sem teorema, sem pagina e sem artefato. A forma que `revisor-critico.md` secao 2 define (`[LIDO - abstract]`, `[LIDO - secao 3, Teorema 4.1]`, `[LIDO - texto completo]`) nao aparece."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 25,
      "trecho": "Medido em ato: `RES-T-052` secao 10 declara, honestamente, *\"Nao verifiquei a citacao a Graham-Ringrose contra o artigo original (...) Reporto essa cadeia como leitura de MED-C081 secao 6\"*. Ou seja, a jusante o executor recusou-se a herdar a verificacao, e a montante ela nunca foi registrada com profundidade. O resultado e que **o unico passo que torna `O(log p)` falso nao tem produtor nomeado em lugar nenhum da cadeia** — e e sobre ele que a retratacao de `C-081` repousa (`RC-T-052`, achado 1, bloqueante)."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 25,
      "trecho": "Medido em ato: `RES-T-052` secao 10 declara, honestamente, *\"Nao verifiquei a citacao a Graham-Ringrose contra o artigo original (...) Reporto essa cadeia como leitura de MED-C081 secao 6\"*. Ou seja, a jusante o executor recusou-se a herdar a verificacao, e a montante ela nunca foi registrada com profundidade. O resultado e que **o unico passo que torna `O(log p)` falso nao tem produtor nomeado em lugar nenhum da cadeia** — e e sobre ele que a retratacao de `C-081` repousa (`RC-T-052`, achado 1, bloqueante)."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 31,
      "trecho": "Baixo em esforco, condicionado a acesso. E ler o enunciado de Graham-Ringrose (1990) e registrar teorema e secao com o marcador. Nao envolve computacao, corpus nem legado. O que a torna cara e a unica coisa que falta: acesso ao artigo — o papel `agente-cientifico` nao tem rede, e o artigo nao esta no repositorio."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 31,
      "trecho": "Baixo em esforco, condicionado a acesso. E ler o enunciado de Graham-Ringrose (1990) e registrar teorema e secao com o marcador. Nao envolve computacao, corpus nem legado. O que a torna cara e a unica coisa que falta: acesso ao artigo — o papel `agente-cientifico` nao tem rede, e o artigo nao esta no repositorio."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 39,
      "trecho": "Rodado `grep -ril \"graham\" research/oportunidades/*.md` e `grep -ril \"ringrose\" research/oportunidades/*.md`: nenhuma outra oportunidade nomeia a citacao. `OP-106` (*omega(P_p)=O(log p) e falso por citacao (Graham-Ringrose) e a medicao exata da faixa fresca toca o criterio de encerramento*) e a mais proxima e **nomeia a mesma cota**, mas mede outra coisa: o efeito da medicao sobre o criterio de encerramento de `LAB-RAMSEY-PALEY-CLIQUE`, e trata a cota como estabelecida. Esta mede a **ausencia de marcador de profundidade** sobre ela. Sao complementares, nao duplicatas — e se `OP-106` for trabalhada antes, herda o mesmo passo nao verificado."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 39,
      "trecho": "Rodado `grep -ril \"graham\" research/oportunidades/*.md` e `grep -ril \"ringrose\" research/oportunidades/*.md`: nenhuma outra oportunidade nomeia a citacao. `OP-106` (*omega(P_p)=O(log p) e falso por citacao (Graham-Ringrose) e a medicao exata da faixa fresca toca o criterio de encerramento*) e a mais proxima e **nomeia a mesma cota**, mas mede outra coisa: o efeito da medicao sobre o criterio de encerramento de `LAB-RAMSEY-PALEY-CLIQUE`, e trata a cota como estabelecida. Esta mede a **ausencia de marcador de profundidade** sobre ela. Sao complementares, nao duplicatas — e se `OP-106` for trabalhada antes, herda o mesmo passo nao verificado."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 44,
      "trecho": "seção 6, linhas 124-136, ainda apoia o passo 2 (Graham–Ringrose 1990) só com a frase"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 44,
      "trecho": "seção 6, linhas 124-136, ainda apoia o passo 2 (Graham–Ringrose 1990) só com a frase"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 47,
      "trecho": "original de Graham–Ringrose (1990) e registrar o marcador de profundidade — e eu, como este"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 47,
      "trecho": "original de Graham–Ringrose (1990) e registrar o marcador de profundidade — e eu, como este"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 49,
      "trecho": "texto de Graham-Ringrose em `research/` ou `fontes-legadas/`). É exatamente o bloqueio que a"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 49,
      "trecho": "texto de Graham-Ringrose em `research/` ou `fontes-legadas/`). É exatamente o bloqueio que a"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-279-as-7-normas-vivas-que-roteiam-o-montador-apontam-para-obsidi.md",
      "linha": 143,
      "trecho": "geracao nova, nao residuo. As duas se compoem: consertar `OP-279` reduz o universo que `OP-233`"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-316-a-faixa-devolvida-de-despertar-js-317-filtra-ator-devolucao-.md",
      "linha": 63,
      "trecho": "`divergencia-nao-comparada` e nao `residuo-de-conserto`. O trabalho caro, e o que vale, e derivar"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md",
      "linha": 26,
      "trecho": "citacao**: omega(P_p) >= n(p) (...) e Graham-Ringrose (1990) da n(p)=Omega(log p . log log"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md",
      "linha": 26,
      "trecho": "citacao**: omega(P_p) >= n(p) (...) e Graham-Ringrose (1990) da n(p)=Omega(log p . log log"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md",
      "linha": 29,
      "trecho": "Graham-Ringrose nao foi lido na fonte por ninguem desta cadeia."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md",
      "linha": 29,
      "trecho": "Graham-Ringrose nao foi lido na fonte por ninguem desta cadeia."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md",
      "linha": 61,
      "trecho": "(Graham-Ringrose) que o proponente e o revisor tenham lido errado — isto e, se um `grep`"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md",
      "linha": 61,
      "trecho": "(Graham-Ringrose) que o proponente e o revisor tenham lido errado — isto e, se um `grep`"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md",
      "linha": 76,
      "trecho": "\"falso por citação\" via Graham–Ringrose, e `grep -n \"LIDO\\|nao conferida\"` sobre o arquivo"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md",
      "linha": 76,
      "trecho": "\"falso por citação\" via Graham–Ringrose, e `grep -n \"LIDO\\|nao conferida\"` sobre o arquivo"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-423-o-exemplo-trabalhado-de-erdos-1973-p-54-discrimina-omega-de-.md",
      "linha": 78,
      "trecho": "- **`OP-106`** — `ω(p) = p^o(log p)` e falso por citacao Graham-Ringrose. Outro objeto;"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-423-o-exemplo-trabalhado-de-erdos-1973-p-54-discrimina-omega-de-.md",
      "linha": 78,
      "trecho": "- **`OP-106`** — `ω(p) = p^o(log p)` e falso por citacao Graham-Ringrose. Outro objeto;"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-641-op-195-foi-encerrada-em-2026-08-24-como-sintoma-absorvido-e-.md",
      "linha": 73,
      "trecho": "duplicata e nao residuo."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-644-research-revisoes-rc-t-159-r3-a-soma-de-orcamento-da-secao-8.md",
      "linha": 46,
      "trecho": "fora do protocolo, e nao residuo — passa despercebida no meio dele."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.log.md",
      "linha": 19,
      "trecho": "| 1 | 2026-10-09 | sistema | T-225 | criacao | achado em T-225: Corolario 1.2 de openai/math 003 (n(p) <= C (log p)^A) contra o que o projeto tem sobre menor nao-residuo, incluindo F-03/C-081 onde n(p) e cota inferior de omega | 1898945287e3 |"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.md",
      "linha": 13,
      "trecho": "# OP-879 — Corolario 1.2 de openai/math 003 (n(p) <= C (log p)^A) contra o que o projeto tem sobre menor nao-residuo, incluindo F-03/C-081 onde n(p) e cota inferior de omega"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.md",
      "linha": 17,
      "trecho": "O Corolario 1.2 de openai/math 003 (n(p) <= C (log p)^A; raiz quadrada deterministica mod p em tempo polinomial; 003a excerto l.285-308) supera, contradiz ou tira precedencia de alguma afirmacao do projeto sobre menor nao-residuo, incluindo F-03/C-081, onde n(p) entra como cota inferior de omega(P_p)."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.md",
      "linha": 21,
      "trecho": "Proposta 4 de T-225, aceita em RC-T-225. O bundle de T-225 nao cobria o tema (fora dos Obj 1/5/6); research/evidencias/n-menor-nao-residuo.js foi visto no disco sem ser lido."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.md",
      "linha": 29,
      "trecho": "Morre se nenhuma afirmacao do projeto sobre n(p) existir alem de citacao de literatura (Graham-Ringrose em C-081), medido com controle positivo."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.md",
      "linha": 29,
      "trecho": "Morre se nenhuma afirmacao do projeto sobre n(p) existir alem de citacao de literatura (Graham-Ringrose em C-081), medido com controle positivo."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.md",
      "linha": 33,
      "trecho": "grep -l -i -E \"nao.residuo|não.resíduo|nonresidue\" em research/oportunidades/OP-*.md (sem .log): OP-014, OP-105, OP-106, OP-206, OP-279, OP-641, OP-644 (familia C-081/MED-C081, n(p) como cota inferior). Nenhuma trata cota SUPERIOR de n(p) nem 003; vizinhas, nao duplicatas."
    },
    {
      "termo": "nonresidue",
      "arquivo": "research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.md",
      "linha": 33,
      "trecho": "grep -l -i -E \"nao.residuo|não.resíduo|nonresidue\" em research/oportunidades/OP-*.md (sem .log): OP-014, OP-105, OP-106, OP-206, OP-279, OP-641, OP-644 (familia C-081/MED-C081, n(p) como cota inferior). Nenhuma trata cota SUPERIOR de n(p) nem 003; vizinhas, nao duplicatas."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.log.md",
      "linha": 21,
      "trecho": "| 3 | 2026-08-21 | revisor-critico | parecer resolvida por agente-3 | extensao | Achado 1 (o unico bloqueante) sanado e medido na rodada 2: as duas pernas passaram a ter destinos separados. A linha R-NN da secao 4.2 nao contem Graham-Ringrose, O(log p) nem 'falso por citacao' como coisa retratada (lido inteiro), e a ressalva 'ninguem nesta cadeia leu na fonte' esta DENTRO do texto proposto para o REGISTRY, que era exatamente a medicao do achado. Saida 1 do dono (evento 000013) cumprida: (B) desce a contestado. Achados 2, 3 e 4 tratados e o tratamento serve (proveniencia virou inferencia datada com OP-210 citada; uma causa por peca; 20 de 20 linhas publicadas). Reproduzi tudo do zero antes de resolver: gcc 15.2.0, 2,446s, 116 primos, os 9 numeros da secao 2.2 batem digito a digito, cross-check 21/21, ancoras 5/5, os tres criterios de morte remedidos e nenhum disparou. Resolver agora e o conserto que OP-100 pede: manter aberto parecer de rodada anterior cuja causa foi consertada e o defeito que ela mede. O que esta rodada achou de novo vai em parecer proprio, nao neste. | 512b4efc5d18 |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.log.md",
      "linha": 21,
      "trecho": "| 3 | 2026-08-21 | revisor-critico | parecer resolvida por agente-3 | extensao | Achado 1 (o unico bloqueante) sanado e medido na rodada 2: as duas pernas passaram a ter destinos separados. A linha R-NN da secao 4.2 nao contem Graham-Ringrose, O(log p) nem 'falso por citacao' como coisa retratada (lido inteiro), e a ressalva 'ninguem nesta cadeia leu na fonte' esta DENTRO do texto proposto para o REGISTRY, que era exatamente a medicao do achado. Saida 1 do dono (evento 000013) cumprida: (B) desce a contestado. Achados 2, 3 e 4 tratados e o tratamento serve (proveniencia virou inferencia datada com OP-210 citada; uma causa por peca; 20 de 20 linhas publicadas). Reproduzi tudo do zero antes de resolver: gcc 15.2.0, 2,446s, 116 primos, os 9 numeros da secao 2.2 batem digito a digito, cross-check 21/21, ancoras 5/5, os tres criterios de morte remedidos e nenhum disparou. Resolver agora e o conserto que OP-100 pede: manter aberto parecer de rodada anterior cuja causa foi consertada e o defeito que ela mede. O que esta rodada achou de novo vai em parecer proprio, nao neste. | 512b4efc5d18 |"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 51,
      "trecho": "minha própria peneira de menor não-resíduo, e executei os dois `.js`. Saída verbatim:"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 90,
      "trecho": "`MED-C081` §6: passo 1 `ω(P_p) ≥ n(p)`, passo 2 **Graham–Ringrose (1990)**,"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 90,
      "trecho": "`MED-C081` §6: passo 1 `ω(P_p) ≥ n(p)`, passo 2 **Graham–Ringrose (1990)**,"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 97,
      "trecho": "> *\"Não verifiquei a citação a Graham–Ringrose contra o artigo original. (…) Reporto essa"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 97,
      "trecho": "> *\"Não verifiquei a citação a Graham–Ringrose contra o artigo original. (…) Reporto essa"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 113,
      "trecho": "> *\"O rótulo 'consistente com ω=O(log p)' é falso por citação: (…) e Graham–Ringrose"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 113,
      "trecho": "> *\"O rótulo 'consistente com ω=O(log p)' é falso por citação: (…) e Graham–Ringrose"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 133,
      "trecho": "mediante uma linha de verificação do enunciado de Graham–Ringrose com marcador de"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 133,
      "trecho": "mediante uma linha de verificação do enunciado de Graham–Ringrose com marcador de"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 265,
      "trecho": "2. **a cara** — alguém com acesso à literatura confere o enunciado de Graham–Ringrose (1990)"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 265,
      "trecho": "2. **a cara** — alguém com acesso à literatura confere o enunciado de Graham–Ringrose (1990)"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 299,
      "trecho": "| `OP-209` | `MED-C081` §6 sustenta o passo Graham-Ringrose sem marcador de profundidade | 1 | `revisor-integrador` |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 299,
      "trecho": "| `OP-209` | `MED-C081` §6 sustenta o passo Graham-Ringrose sem marcador de profundidade | 1 | `revisor-integrador` |"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/revisoes/RC-T-052-o-conserto-de-rotulo-de-op-334-esta-correto-e-completo-nas-d.md",
      "linha": 153,
      "trecho": "- **a separação das duas pernas** — a linha `R-NN` segue sem `Graham-Ringrose`, `O(log p)` ou"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/revisoes/RC-T-052-o-conserto-de-rotulo-de-op-334-esta-correto-e-completo-nas-d.md",
      "linha": 153,
      "trecho": "- **a separação das duas pernas** — a linha `R-NN` segue sem `Graham-Ringrose`, `O(log p)` ou"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/revisoes/RC-T-052-o-texto-proposto-para-a-celula-de-c-081-declara-a-amostra-de.md",
      "linha": 117,
      "trecho": "`Graham-Ringrose`, `O(log p)` nem *\"falso por citação\"* como coisa retratada, e a ressalva"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/revisoes/RC-T-052-o-texto-proposto-para-a-celula-de-c-081-declara-a-amostra-de.md",
      "linha": 117,
      "trecho": "`Graham-Ringrose`, `O(log p)` nem *\"falso por citação\"* como coisa retratada, e a ressalva"
    },
    {
      "termo": "Tonelli",
      "arquivo": "research/revisoes/RC-T-091-reproduzi-os-12-numeros-de-res-t-091-com-instrumento-indepen.md",
      "linha": 47,
      "trecho": "Tonelli-Shanks em `compute_ap_fast`; eu chamei `sqrt_mod`. Se o porte da entrega tivesse"
    },
    {
      "termo": "Tonelli",
      "arquivo": "research/revisoes/RC-T-092-r2-terceira-volta-de-t-092-reexecutada-em-copia-isolada-saida-d.md",
      "linha": 216,
      "trecho": "comentário (`else` contra `else//Tonelli-Shanks`). Nos auxiliares (linhas 1–108 contra 1–95,"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/revisoes/RC-T-225-t-225-passou-se-sustenta-so-pela-celula-o6-a-superada-na-fai.md",
      "linha": 197,
      "trecho": "| 4 | pesquisa: Corolário 1.2 de 003 contra o menor não-resíduo | aceita | nasce da leitura de 003a. F-03/C-081 usa n(p) como cota inferior de ω, e uma cota superior polilog de n(p) é material relevante, fora dos Obj 1/5/6 |"
    }
  ],
  "total_hits": 175,
  "conclusao": "ocorrencias para as consultas declaradas"
}
```

## 4. Varredura do texto integral de 003a (fora do bundle por tamanho)

`fontes-t225/openai-math/integral/003a.layout.txt` (738292 bytes, `wc -c`) nao entra no bundle
(teto 1.000.000 bytes). Para sustentar afirmacoes de ausencia sobre o TEXTO INTEIRO do manuscrito,
a etapa 0 rodou `busca-literal.js buscar` por termo, com controle `Vinogradov` no mesmo arquivo
(`varrer-003a.js`). Motor: `rg-harness`, ripgrep 14.1.1, sensivel a caixa (`ignorar_caso: false`).
Limite: pdftotext pode hifenizar palavra em fim de linha; termo partido assim escapa.

```json
{
 "arquivo": "fontes-t225/openai-math/integral/003a.layout.txt",
 "controle": "Vinogradov::fontes-t225/openai-math/integral/003a.layout.txt",
 "resultados": [
  {
   "termo": "Paley",
   "termo_json": "\"Paley\"",
   "exit": 0,
   "total_hits": 0,
   "linhas": [],
   "controle_passou": true,
   "conclusao": "zero ocorrencias devolvidas pelo motor rg-harness para estas consultas em 1 arquivo(s). Controle positivo 'Vinogradov' reencontrado em fontes-t225/openai-math/integral/003a.layout.txt: instrumento operacional, NAO atestado de ausencia. Paridade bidirecional entre matchers nao aferida; trocar de motor pode mudar o resultado, inclusive para consultas ASCII sobre corpus Unicode. O contador de divergencias nao mede linhas omitidas pelo motor."
  },
  {
   "termo": "clique",
   "termo_json": "\"clique\"",
   "exit": 0,
   "total_hits": 0,
   "linhas": [],
   "controle_passou": true,
   "conclusao": "zero ocorrencias devolvidas pelo motor rg-harness para estas consultas em 1 arquivo(s). Controle positivo 'Vinogradov' reencontrado em fontes-t225/openai-math/integral/003a.layout.txt: instrumento operacional, NAO atestado de ausencia. Paridade bidirecional entre matchers nao aferida; trocar de motor pode mudar o resultado, inclusive para consultas ASCII sobre corpus Unicode. O contador de divergencias nao mede linhas omitidas pelo motor."
  },
  {
   "termo": "Graham",
   "termo_json": "\"Graham\"",
   "exit": 0,
   "total_hits": 0,
   "linhas": [],
   "controle_passou": true,
   "conclusao": "zero ocorrencias devolvidas pelo motor rg-harness para estas consultas em 1 arquivo(s). Controle positivo 'Vinogradov' reencontrado em fontes-t225/openai-math/integral/003a.layout.txt: instrumento operacional, NAO atestado de ausencia. Paridade bidirecional entre matchers nao aferida; trocar de motor pode mudar o resultado, inclusive para consultas ASCII sobre corpus Unicode. O contador de divergencias nao mede linhas omitidas pelo motor."
  },
  {
   "termo": "Ringrose",
   "termo_json": "\"Ringrose\"",
   "exit": 0,
   "total_hits": 0,
   "linhas": [],
   "controle_passou": true,
   "conclusao": "zero ocorrencias devolvidas pelo motor rg-harness para estas consultas em 1 arquivo(s). Controle positivo 'Vinogradov' reencontrado em fontes-t225/openai-math/integral/003a.layout.txt: instrumento operacional, NAO atestado de ausencia. Paridade bidirecional entre matchers nao aferida; trocar de motor pode mudar o resultado, inclusive para consultas ASCII sobre corpus Unicode. O contador de divergencias nao mede linhas omitidas pelo motor."
  },
  {
   "termo": "Burgess",
   "termo_json": "\"Burgess\"",
   "exit": 0,
   "total_hits": 0,
   "linhas": [],
   "controle_passou": true,
   "conclusao": "zero ocorrencias devolvidas pelo motor rg-harness para estas consultas em 1 arquivo(s). Controle positivo 'Vinogradov' reencontrado em fontes-t225/openai-math/integral/003a.layout.txt: instrumento operacional, NAO atestado de ausencia. Paridade bidirecional entre matchers nao aferida; trocar de motor pode mudar o resultado, inclusive para consultas ASCII sobre corpus Unicode. O contador de divergencias nao mede linhas omitidas pelo motor."
  },
  {
   "termo": "Ankeny",
   "termo_json": "\"Ankeny\"",
   "exit": 0,
   "total_hits": 0,
   "linhas": [],
   "controle_passou": true,
   "conclusao": "zero ocorrencias devolvidas pelo motor rg-harness para estas consultas em 1 arquivo(s). Controle positivo 'Vinogradov' reencontrado em fontes-t225/openai-math/integral/003a.layout.txt: instrumento operacional, NAO atestado de ausencia. Paridade bidirecional entre matchers nao aferida; trocar de motor pode mudar o resultado, inclusive para consultas ASCII sobre corpus Unicode. O contador de divergencias nao mede linhas omitidas pelo motor."
  },
  {
   "termo": "Linnik",
   "termo_json": "\"Linnik\"",
   "exit": 0,
   "total_hits": 0,
   "linhas": [],
   "controle_passou": true,
   "conclusao": "zero ocorrencias devolvidas pelo motor rg-harness para estas consultas em 1 arquivo(s). Controle positivo 'Vinogradov' reencontrado em fontes-t225/openai-math/integral/003a.layout.txt: instrumento operacional, NAO atestado de ausencia. Paridade bidirecional entre matchers nao aferida; trocar de motor pode mudar o resultado, inclusive para consultas ASCII sobre corpus Unicode. O contador de divergencias nao mede linhas omitidas pelo motor."
  },
  {
   "termo": "Bhargava",
   "termo_json": "\"Bhargava\"",
   "exit": 0,
   "total_hits": 2,
   "linhas": [
    432,
    13645
   ],
   "controle_passou": "nao exigido (hits>0)",
   "conclusao": "2 ocorrencia(s) para as consultas declaradas em 1 arquivo(s)"
  },
  {
   "termo": "Tonelli",
   "termo_json": "\"Tonelli\"",
   "exit": 0,
   "total_hits": 1,
   "linhas": [
    440
   ],
   "controle_passou": "nao exigido (hits>0)",
   "conclusao": "1 ocorrencia(s) para as consultas declaradas em 1 arquivo(s)"
  },
  {
   "termo": "weak-GRH",
   "termo_json": "\"weak-GRH\"",
   "exit": 0,
   "total_hits": 1,
   "linhas": [
    432
   ],
   "controle_passou": "nao exigido (hits>0)",
   "conclusao": "1 ocorrencia(s) para as consultas declaradas em 1 arquivo(s)"
  },
  {
   "termo": "nonresidue",
   "termo_json": "\"nonresidue\"",
   "exit": 0,
   "total_hits": 7,
   "linhas": [
    415,
    421,
    425,
    434,
    438,
    440,
    13740
   ],
   "controle_passou": "nao exigido (hits>0)",
   "conclusao": "7 ocorrencia(s) para as consultas declaradas em 1 arquivo(s)"
  },
  {
   "termo": "Corollary 1.2",
   "termo_json": "\"Corollary 1.2\"",
   "exit": 0,
   "total_hits": 1,
   "linhas": [
    420
   ],
   "controle_passou": "nao exigido (hits>0)",
   "conclusao": "1 ocorrencia(s) para as consultas declaradas em 1 arquivo(s)"
  },
  {
   "termo": "least quadratic",
   "termo_json": "\"least quadratic\"",
   "exit": 0,
   "total_hits": 3,
   "linhas": [
    425,
    433,
    13739
   ],
   "controle_passou": "nao exigido (hits>0)",
   "conclusao": "3 ocorrencia(s) para as consultas declaradas em 1 arquivo(s)"
  }
 ],
 "motor": "ripgrep 14.1.1 (rev eecfd55deb)"
}
```

## 5. Scripts (transcricao integral)

### raizes.js
```js
// Gera a lista minima de --em: diretorio inteiro quando todos os arquivos decodificam UTF-8;
// senao desce; arquivo nao-UTF-8 vai para a lista de ignorados (denominador publicado).
const fs = require("fs"), path = require("path");
const { TextDecoder } = require("util");
const root = process.argv[2];
const raizes = process.argv.slice(3);
const ok = f => { try { new TextDecoder("utf-8", { fatal: true }).decode(fs.readFileSync(path.join(root, f))); return true; } catch { return false; } };
const em = [], ignorados = []; let nArquivos = 0;
function todos(d) { const out = []; (function v(x){ const st = fs.statSync(path.join(root,x)); if (st.isDirectory()) for (const n of fs.readdirSync(path.join(root,x)).sort()) v(x + "/" + n); else out.push(x); })(d); return out; }
function visitar(d) {
  const fs_ = todos(d);
  const bad = fs_.filter(f => !ok(f));
  if (bad.length === 0) { em.push(d); nArquivos += fs_.length; return; }
  const st = fs.statSync(path.join(root, d));
  if (!st.isDirectory()) { ignorados.push(d); return; }
  for (const n of fs.readdirSync(path.join(root, d)).sort()) visitar(d + "/" + n);
}
for (const r of raizes) visitar(r);
console.log(JSON.stringify({ em, nArquivosLidos: nArquivos, ignorados }, null, 1));
```

### rodar-portao.js
```js
// Roda portao-precedencia.js buscar com as raizes de raizes.json; argv: raizes.json saida.json termosJSON controlesJSON
const { spawnSync } = require("child_process"); const fs = require("fs");
const [raizesF, saida, termosF, controlesF] = process.argv.slice(2);
const r = JSON.parse(fs.readFileSync(raizesF, "utf8"));
const termos = JSON.parse(fs.readFileSync(termosF, "utf8"));
const controles = JSON.parse(fs.readFileSync(controlesF, "utf8"));
const args = ["research/ferramentas/portao-precedencia.js", "buscar"];
for (const t of termos) args.push("--termo", t);
for (const e of r.em) args.push("--em", e);
for (const c of controles) args.push("--controle", c);
args.push("--max-hits", "5000");
const p = spawnSync(process.execPath, args, { encoding: "utf8", maxBuffer: 1 << 28 });
fs.writeFileSync(saida, p.stdout);
console.log("status", p.status, "stderr", p.stderr.slice(0, 2000), "bytes", p.stdout.length);
console.log("termos JSON.stringify:", JSON.stringify(termos));
```

### varrer-003a.js
```js
// Roda busca-literal.js por termo sobre o texto integral de 003a, controle Vinogradov; junta as saidas.
const { spawnSync } = require("child_process"); const fs = require("fs");
const F = "fontes-t225/openai-math/integral/003a.layout.txt";
const termos = ["Paley", "clique", "Graham", "Ringrose", "Burgess", "Ankeny", "Linnik", "Bhargava", "Tonelli", "weak-GRH", "nonresidue", "Corollary 1.2", "least quadratic"];
const out = { arquivo: F, controle: "Vinogradov::" + F, resultados: [] };
for (const t of termos) {
  const p = spawnSync(process.execPath, ["research/ferramentas/busca-literal.js", "buscar", "--termo", t, "--em", F, "--controle", "Vinogradov::" + F], { encoding: "utf8" });
  const j = JSON.parse(p.stdout);
  out.motor = j.motor_versao;
  out.resultados.push({ termo: t, termo_json: JSON.stringify(t), exit: p.status, total_hits: j.total_hits, linhas: j.hits.map(h => h.linha), controle_passou: j.controle_positivo ? j.controle_positivo.passou : "nao exigido (hits>0)", conclusao: j.conclusao });
}
process.stdout.write(JSON.stringify(out, null, 1) + "\n");
```
