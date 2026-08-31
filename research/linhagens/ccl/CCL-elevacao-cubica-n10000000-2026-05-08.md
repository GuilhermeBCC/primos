---
id: CCL-elevacao-cubica-n10000000-2026-05-08
tipo_documento: estudo.registro_execucao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/elevacao_cubica_N10000000_2026-05-08.md`
> - **digest da origem:** `1a5eeaa2ed5952ae…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: analise_elevacao_cubica.py

---
# Análise da Elevação Cúbica

> Autoria da pesquisa: Guilherme Farias Lima.
> Validação: `../codigos/analise_elevacao_cubica.py`

---

## Escopo

- Limite comportamental analisado: `10000000`
- Módulos com comportamento medido: `30, 210, 2310`
- Módulos estruturais medidos: `30, 210, 2310, 30030`
- Classe cúbica: `c = r^3 mod M`, com `r` coprimo a `M`.
- Tipos aritméticos: primos, semiprimos e compostos com 3+ fatores primos, contando multiplicidade.

## Estrutura do espaço cúbico

| M | phi(M) | classes cúbicas | classes quadráticas | fibras cúbicas | c -> q | q -> c | projeção do domínio anterior |
|---:|---:|---:|---:|---|---|---|---|
| 30 | 8 | 8 | 2 | [(1, 8)] | [(1, 8)] | [(4, 2)] | - |
| 210 | 48 | 16 | 6 | [(3, 16)] | [(3, 16)] | [(8, 6)] | {'previous_m': 30, 'old_classes_hit': 8, 'fiber_hist': [(2, 8)]} |
| 2310 | 480 | 160 | 30 | [(3, 160)] | [(3, 160)] | [(16, 30)] | {'previous_m': 210, 'old_classes_hit': 16, 'fiber_hist': [(10, 16)]} |
| 30030 | 5760 | 640 | 180 | [(9, 640)] | [(9, 640)] | [(32, 180)] | {'previous_m': 2310, 'old_classes_hit': 160, 'fiber_hist': [(4, 160)]} |

## Comportamento por tipo

| M | classes cúbicas | baseline semiprimo | share semiprimo min/max/spread | viés primos | viés semiprimos | viés 3+ |
|---:|---:|---:|---|---:|---:|---:|
| 30 | 8 | 0.583272 | 0.582914/0.583746/0.000832 | 1.001795 | 1.001947 | 1.001516 |
| 210 | 16 | 0.653040 | 0.651894/0.654264/0.002370 | 1.005096 | 1.005727 | 1.004903 |
| 2310 | 160 | 0.698144 | 0.691081/0.704643/0.013562 | 1.028823 | 1.032306 | 1.035864 |

## M = 30

### Distribuição cúbica por tipo

| tipo | total | min | max | viés max/min | qui-quadrado uniforme | classes mais ocupadas |
|---|---:|---:|---:|---:|---:|---|
| prime | 664576 | 83003 | 83152 | 1.001795 | 0.2482 | [(17, 83152), (23, 83107), (13, 83104), (11, 83101), (7, 83077), (29, 83022), (19, 83010), (1, 83003)] |
| semiprime | 1167762 | 145834 | 146118 | 1.001947 | 0.4699 | [(29, 146118), (19, 146064), (1, 146051), (7, 145966), (11, 145940), (23, 145910), (13, 145879), (17, 145834)] |
| composite_3plus | 834327 | 104193 | 104351 | 1.001516 | 0.1739 | [(13, 104351), (17, 104347), (23, 104316), (11, 104292), (7, 104290), (1, 104279), (19, 104259), (29, 104193)] |
| all_composite | 2002089 | 250181 | 250330 | 1.000596 | 0.0821 | [(1, 250330), (19, 250323), (29, 250311), (7, 250256), (11, 250232), (13, 250230), (23, 250226), (17, 250181)] |

### Share de semiprimos por classe cúbica

- Menores shares: `[(17, 0.5829139702855133), (13, 0.5829796587139832), (23, 0.5831128659691639), (11, 0.5832187729786757), (7, 0.5832667348634998), (1, 0.5834338672951703), (19, 0.583502115267075), (29, 0.5837458201996716)]`
- Maiores shares: `[(29, 0.5837458201996716), (19, 0.583502115267075), (1, 0.5834338672951703), (7, 0.5832667348634998), (11, 0.5832187729786757), (23, 0.5831128659691639), (13, 0.5829796587139832), (17, 0.5829139702855133)]`

### Famílias classe cúbica × SPF

- Threshold mínimo por célula: `5000`
- Entropia das células SPF: `5.854053`

| grupo | chave `(c, SPF mod M)` | total | share semiprimo | lift vs base | exemplos |
|---|---|---:|---:|---:|---|
| maior share | (13, 1) | 16721 | 0.771844 | 0.188572 | [1147, 2077, 3007, 3937] |
| maior share | (29, 1) | 16734 | 0.771364 | 0.188092 | [1829, 2759, 4619, 5429] |
| maior share | (11, 1) | 16688 | 0.770254 | 0.186982 | [1271, 2201, 3131, 4061] |
| maior share | (17, 1) | 16625 | 0.770226 | 0.186954 | [1643, 2573, 3503, 5063] |
| maior share | (7, 1) | 16679 | 0.770070 | 0.186798 | [1333, 2263, 3193, 4453] |
| maior share | (23, 1) | 16664 | 0.770043 | 0.186771 | [1457, 3317, 4247, 5177] |
| maior share | (1, 1) | 16551 | 0.765936 | 0.182664 | [961, 1891, 3721, 4681] |
| maior share | (19, 1) | 16453 | 0.765088 | 0.181817 | [2449, 3379, 4309, 4819] |
| maior share | (1, 29) | 19436 | 0.754785 | 0.171513 | [841, 1711, 2581, 3481] |
| maior share | (23, 29) | 19357 | 0.754197 | 0.170926 | [1247, 2117, 2987, 4307] |
| maior share | (7, 29) | 19324 | 0.754192 | 0.170920 | [1363, 3103, 3973, 4843] |
| maior share | (19, 29) | 19344 | 0.753670 | 0.170399 | [1189, 2059, 2929, 3799] |
| menor share | (13, 7) | 64616 | 0.419014 | -0.164258 | [217, 427, 637, 847] |
| menor share | (7, 7) | 64576 | 0.419211 | -0.164060 | [133, 343, 553, 763] |
| menor share | (11, 7) | 64707 | 0.422273 | -0.160999 | [161, 371, 581, 791] |
| menor share | (1, 7) | 64767 | 0.422453 | -0.160819 | [91, 301, 511, 721] |
| menor share | (17, 7) | 64801 | 0.422848 | -0.160423 | [203, 413, 623, 833] |
| menor share | (29, 7) | 64771 | 0.422874 | -0.160397 | [119, 329, 539, 749] |
| menor share | (23, 7) | 64772 | 0.422976 | -0.160296 | [77, 287, 497, 707] |
| menor share | (19, 7) | 64816 | 0.423476 | -0.159796 | [49, 259, 469, 679] |
| menor share | (29, 11) | 41804 | 0.523012 | -0.060260 | [209, 869, 1199, 1529] |
| menor share | (11, 11) | 41844 | 0.523540 | -0.059732 | [341, 671, 1331, 1661] |
| menor share | (23, 11) | 42017 | 0.527263 | -0.056009 | [407, 737, 1067, 1397] |
| menor share | (1, 11) | 42025 | 0.527281 | -0.055990 | [121, 451, 781, 1111] |

## M = 210

### Distribuição cúbica por tipo

| tipo | total | min | max | viés max/min | qui-quadrado uniforme | classes mais ocupadas |
|---|---:|---:|---:|---:|---:|---|
| prime | 664575 | 41401 | 41612 | 1.005096 | 1.3658 | [(197, 41612), (181, 41602), (43, 41600), (83, 41594), (71, 41587), (139, 41571), (127, 41570), (209, 41545)] |
| semiprime | 1058668 | 66001 | 66379 | 1.005727 | 3.2653 | [(1, 66379), (169, 66337), (29, 66295), (13, 66250), (41, 66240), (113, 66236), (97, 66229), (167, 66185)] |
| composite_3plus | 562469 | 35077 | 35249 | 1.004903 | 1.6271 | [(83, 35249), (197, 35244), (139, 35228), (71, 35225), (181, 35207), (43, 35198), (209, 35155), (127, 35152)] |
| all_composite | 1621137 | 101245 | 101456 | 1.002084 | 0.5599 | [(1, 101456), (169, 101418), (29, 101380), (13, 101354), (97, 101350), (113, 101344), (41, 101343), (167, 101317)] |

### Share de semiprimos por classe cúbica

- Menores shares: `[(197, 0.6518939206874413), (83, 0.6519064218915103), (71, 0.652167473091735), (139, 0.6521928005844836), (181, 0.652293713890672), (43, 0.6523894644320887), (127, 0.6529465775469705), (209, 0.6530026058117498)]`
- Maiores shares: `[(1, 0.6542639173631919), (169, 0.6540949338381746), (29, 0.6539258236338529), (13, 0.6536495846241885), (41, 0.6536218584411355), (113, 0.6535759393748026), (97, 0.6534681795757277), (167, 0.6532467404285559)]`

### Famílias classe cúbica × SPF

- Threshold mínimo por célula: `1000`
- Entropia das células SPF: `8.885507`

| grupo | chave `(c, SPF mod M)` | total | share semiprimo | lift vs base | exemplos |
|---|---|---:|---:|---:|---|
| maior share | (167, 137) | 1035 | 0.958454 | 0.305414 | [19043, 27263, 31373, 47813] |
| maior share | (83, 137) | 1030 | 0.958252 | 0.305212 | [24797, 33017, 37127, 82337] |
| maior share | (139, 137) | 1014 | 0.956607 | 0.303567 | [22879, 31099, 35209, 63979] |
| maior share | (127, 137) | 1050 | 0.956190 | 0.303150 | [20413, 24523, 32743, 49183] |
| maior share | (1, 137) | 1016 | 0.955709 | 0.302668 | [31921, 36031, 60691, 89461] |
| maior share | (29, 137) | 1013 | 0.954590 | 0.301550 | [37949, 46169, 62609, 66719] |
| maior share | (41, 137) | 1030 | 0.954369 | 0.301329 | [30551, 38771, 42881, 59321] |
| maior share | (169, 137) | 1060 | 0.953774 | 0.300733 | [18769, 26989, 43429, 47539] |
| maior share | (43, 137) | 1010 | 0.953465 | 0.300425 | [26167, 38497, 54937, 59047] |
| maior share | (71, 137) | 1034 | 0.952611 | 0.299571 | [22331, 26441, 51101, 63431] |
| maior share | (13, 137) | 1045 | 0.952153 | 0.299113 | [34387, 42607, 63157, 71377] |
| maior share | (181, 137) | 1037 | 0.951784 | 0.298744 | [23701, 40141, 48361, 52471] |
| menor share | (71, 11) | 13392 | 0.362978 | -0.290063 | [1331, 1661, 2321, 3641] |
| menor share | (209, 11) | 13409 | 0.365128 | -0.287913 | [209, 1529, 2189, 2519] |
| menor share | (13, 11) | 13405 | 0.365684 | -0.287356 | [187, 517, 1837, 2497] |
| menor share | (139, 11) | 13412 | 0.365866 | -0.287174 | [649, 979, 2299, 2959] |
| menor share | (29, 11) | 13394 | 0.366059 | -0.286981 | [869, 1199, 1859, 3179] |
| menor share | (113, 11) | 13416 | 0.366503 | -0.286538 | [407, 737, 1397, 2717] |
| menor share | (181, 11) | 13428 | 0.366994 | -0.286046 | [451, 1111, 1441, 2761] |
| menor share | (167, 11) | 13430 | 0.367312 | -0.285728 | [143, 803, 1133, 2453] |
| menor share | (127, 11) | 13413 | 0.367330 | -0.285710 | [253, 583, 1243, 2563] |
| menor share | (1, 11) | 13411 | 0.367385 | -0.285655 | [121, 781, 2101, 2431] |
| menor share | (197, 11) | 13412 | 0.367730 | -0.285310 | [473, 1793, 2123, 2783] |
| menor share | (169, 11) | 13428 | 0.367888 | -0.285152 | [319, 1639, 1969, 2629] |

## M = 2310

### Distribuição cúbica por tipo

| tipo | total | min | max | viés max/min | qui-quadrado uniforme | classes mais ocupadas |
|---|---:|---:|---:|---:|---:|---|
| prime | 664574 | 4094 | 4212 | 1.028823 | 23.4705 | [(71, 4212), (811, 4208), (883, 4206), (937, 4203), (1247, 4199), (491, 4197), (1399, 4196), (181, 4196)] |
| semiprime | 986719 | 6067 | 6263 | 1.032306 | 48.4967 | [(2071, 6263), (1, 6254), (377, 6253), (1373, 6248), (2281, 6244), (533, 6243), (1961, 6242), (1049, 6242)] |
| composite_3plus | 426627 | 2621 | 2715 | 1.035864 | 24.6836 | [(1457, 2715), (1399, 2714), (811, 2712), (1247, 2712), (491, 2706), (1847, 2705), (71, 2705), (883, 2703)] |
| all_composite | 1413346 | 8775 | 8893 | 1.013447 | 11.0361 | [(2071, 8893), (1, 8885), (251, 8883), (1373, 8881), (841, 8879), (559, 8879), (2197, 8878), (2281, 8878)] |

### Share de semiprimos por classe cúbica

- Menores shares: `[(811, 0.6910809887230892), (1399, 0.6912751677852349), (1247, 0.6913973600364133), (71, 0.6917378917378917), (1457, 0.6921070537536856), (491, 0.6921501706484642), (883, 0.6921762897164332), (223, 0.6928587673413691)]`
- Maiores shares: `[(377, 0.7046427766508903), (2071, 0.7042617789272462), (1, 0.7038829487900957), (1373, 0.7035243778853733), (587, 0.7034988713318284), (1049, 0.7034824749239266), (533, 0.7033573681838666), (2281, 0.7033115566569047)]`

### Famílias classe cúbica × SPF

- Threshold mínimo por célula: `200`
- Entropia das células SPF: `13.580581`

| grupo | chave `(c, SPF mod M)` | total | share semiprimo | lift vs base | exemplos |
|---|---|---:|---:|---:|---|
| maior share | (1471, 43) | 212 | 0.669811 | -0.028333 | [32551, 46741, 75121, 131881] |
| maior share | (2309, 43) | 212 | 0.660377 | -0.037767 | [15179, 43559, 114509, 142889] |
| maior share | (1693, 43) | 209 | 0.660287 | -0.037857 | [8557, 36937, 136267, 150457] |
| maior share | (293, 41) | 229 | 0.659389 | -0.038755 | [31037, 44567, 71627, 125747] |
| maior share | (2227, 43) | 213 | 0.657277 | -0.040867 | [6493, 63253, 77443, 176773] |
| maior share | (1261, 43) | 210 | 0.652381 | -0.045763 | [39001, 109951, 138331, 237661] |
| maior share | (2017, 43) | 209 | 0.650718 | -0.047426 | [45193, 59383, 144523, 158713] |
| maior share | (1583, 43) | 209 | 0.650718 | -0.047426 | [60587, 88967, 145727, 159917] |
| maior share | (1499, 43) | 213 | 0.647887 | -0.050257 | [10019, 95159, 109349, 137729] |
| maior share | (1513, 43) | 210 | 0.647619 | -0.050525 | [97567, 140137, 211087, 239467] |
| maior share | (2281, 43) | 215 | 0.646512 | -0.051632 | [33841, 62221, 76411, 175741] |
| maior share | (1301, 41) | 229 | 0.646288 | -0.051856 | [6191, 60311, 73841, 168551] |
| menor share | (937, 13) | 999 | 0.365365 | -0.332779 | [4693, 21853, 26143, 34723] |
| menor share | (811, 13) | 999 | 0.366366 | -0.331778 | [871, 18031, 22321, 30901] |
| menor share | (1849, 13) | 999 | 0.369369 | -0.328775 | [6799, 11089, 28249, 36829] |
| menor share | (673, 13) | 999 | 0.370370 | -0.327774 | [2977, 7267, 24427, 33007] |
| menor share | (419, 13) | 999 | 0.370370 | -0.327774 | [9659, 13949, 22529, 39689] |
| menor share | (1121, 13) | 999 | 0.372372 | -0.325772 | [6071, 10361, 27521, 36101] |
| menor share | (449, 13) | 999 | 0.372372 | -0.325772 | [7319, 15899, 20189, 37349] |
| menor share | (1457, 13) | 999 | 0.372372 | -0.325772 | [14963, 23543, 27833, 44993] |
| menor share | (1399, 13) | 999 | 0.373373 | -0.324771 | [2119, 10699, 27859, 32149] |
| menor share | (1709, 13) | 999 | 0.373373 | -0.324771 | [2249, 6539, 23699, 32279] |
| menor share | (2029, 13) | 999 | 0.373373 | -0.324771 | [5239, 22399, 26689, 35269] |
| menor share | (883, 13) | 999 | 0.373373 | -0.324771 | [5707, 9997, 27157, 35737] |

## Leitura

- Em `M=30`, a elevação cúbica não comprime `U_M`; ela reordena os residues e funciona como leitura por casa cúbica.
- Em `M=210`, o cubo comprime `48` residues em `16` classes com fibras uniformes de tamanho `3`.
- Em `M=2310`, o cubo comprime `480` residues em `160` classes; a fibra continua de tamanho `3`, porque o novo primo `11` não adiciona colapso cúbico.
- A passagem estrutural `2310 -> 30030` indica novo colapso cúbico quando entra o primo `13`: as fibras passam de tamanho `3` para `9`.
- A classe cúbica isolada deve ser comparada com a classe cúbica condicionada por SPF; se o sinal principal aparecer só com SPF, ela entra como componente de produto, não como separador isolado.

## Próxima ação

Comparar a Elevação Cúbica contra a Quadrática no mesmo holdout e testar um score `beta_cubico` com `(c, SPF mod M)`.
