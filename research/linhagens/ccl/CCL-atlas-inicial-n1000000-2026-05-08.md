---
id: CCL-atlas-inicial-n1000000-2026-05-08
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/atlas_inicial_N1000000_2026-05-08.md`
> - **digest da origem:** `dcec684d5f737810…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: atlas_dominios.py

---
# Atlas Inicial dos Domínios Primoriais Amplos

> Autoria da pesquisa: Guilherme Farias Lima.
> Script: `../codigos/atlas_dominios.py`

---

## Escopo

- Limite analisado: `1000000`
- Módulos: `30, 210, 2310`
- Domínios medidos: potência, quadrático, produto por SPF, gaps e Giro × Casa.
- Esta medição é exploratória: detecta viés e compressão, mas não afirma utilidade algorítmica final.

---

## Resumo por módulo

| M | phi | candidatos | primos | compostos | densidade primo/candidato | viés residues primos | viés residues compostos |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 8 | 266665 | 78495 | 188170 | 0.294358 | 1.0053 | 1.0022 |
| 210 | 48 | 228570 | 78494 | 150076 | 0.343413 | 1.0381 | 1.0197 |
| 2310 | 480 | 207791 | 78493 | 129298 | 0.377750 | 1.2621 | 1.1520 |

## Domínios de potência

### M = 30

| expoente | classes | histograma fibras | primos min/max/viés | compostos min/max/viés |
|---:|---:|---|---|---|
| 2 | 2 | [(4, 2)] | 39210/39285/1.0019 | 94048/94122/1.0008 |
| 3 | 8 | [(1, 8)] | 9788/9840/1.0053 | 23493/23545/1.0022 |
| 4 | 1 | [(8, 1)] | 78495/78495/1.0000 | 188170/188170/1.0000 |
| 5 | 8 | [(1, 8)] | 9788/9840/1.0053 | 23493/23545/1.0022 |

### M = 210

| expoente | classes | histograma fibras | primos min/max/viés | compostos min/max/viés |
|---:|---:|---|---|---|
| 2 | 6 | [(8, 6)] | 13065/13100/1.0027 | 24996/25029/1.0013 |
| 3 | 16 | [(3, 16)] | 4879/4948/1.0141 | 9338/9406/1.0073 |
| 4 | 3 | [(16, 3)] | 26153/26173/1.0008 | 50017/50036/1.0004 |
| 5 | 48 | [(1, 48)] | 1603/1664/1.0381 | 3098/3159/1.0197 |

### M = 2310

| expoente | classes | histograma fibras | primos min/max/viés | compostos min/max/viés |
|---:|---:|---|---|---|
| 2 | 30 | [(16, 30)] | 2582/2645/1.0244 | 4280/4345/1.0152 |
| 3 | 160 | [(3, 160)] | 469/518/1.1045 | 780/830/1.0641 |
| 4 | 15 | [(32, 15)] | 5196/5279/1.0160 | 8574/8657/1.0097 |
| 5 | 96 | [(5, 96)] | 787/845/1.0737 | 1319/1377/1.0440 |

## Domínio SPF dos compostos intra-vazio

| M | cobertura dos 12 SPF mais frequentes | SPF mais frequentes | residues SPF mais frequentes |
|---:|---:|---|---|
| 30 | 0.6798 | [(7, 38094), (11, 20778), (13, 15983), (17, 11283), (19, 9502), (23, 7434), (29, 5646), (31, 5098), (37, 4136), (41, 3617), (43, 3356), (47, 2982)] | [(7, 50261), (11, 31945), (13, 26628), (17, 20613), (23, 16574), (19, 16152), (29, 14027), (1, 11970)] |
| 210 | 0.6156 | [(11, 20778), (13, 15983), (17, 11283), (19, 9502), (23, 7434), (29, 5646), (31, 5098), (37, 4136), (41, 3617), (43, 3356), (47, 2982), (53, 2575)] | [(11, 21171), (13, 16981), (17, 12005), (19, 10347), (23, 8389), (29, 6535), (31, 5736), (37, 4415), (41, 4389), (47, 3846)] |
| 2310 | 0.5713 | [(13, 15983), (17, 11283), (19, 9502), (23, 7434), (29, 5646), (31, 5098), (37, 4136), (41, 3617), (43, 3356), (47, 2982), (53, 2575), (59, 2261)] | [(13, 15983), (17, 11283), (19, 9502), (23, 7434), (29, 5646), (31, 5098), (37, 4136), (41, 3617), (43, 3356), (47, 2982)] |

## Domínio de produto via SPF × cofactor

### M = 30

- Pares mais frequentes `(SPF mod M, cofactor mod M)`: `[((7, 11), 10297), ((7, 13), 9613), ((7, 17), 8886), ((7, 23), 8380), ((7, 19), 8288), ((7, 29), 8029), ((1, 7), 7740), ((11, 13), 7347), ((11, 17), 6611), ((7, 7), 6301), ((11, 23), 6081), ((11, 19), 6007)]`
- Targets de produto mais frequentes: `[(19, 23545), (29, 23528), (1, 23526), (17, 23524), (11, 23523), (7, 23522), (13, 23509), (23, 23493)]`

### M = 210

- Pares mais frequentes `(SPF mod M, cofactor mod M)`: `[((11, 13), 798), ((11, 17), 693), ((11, 19), 659), ((11, 23), 617), ((13, 17), 610), ((11, 29), 577), ((13, 19), 573), ((11, 31), 558), ((13, 23), 537), ((11, 41), 537), ((11, 37), 533), ((11, 43), 523)]`
- Targets de produto mais frequentes: `[(167, 3159), (163, 3148), (151, 3147), (113, 3146), (67, 3144), (89, 3143), (199, 3143), (109, 3138)]`

### M = 2310

- Pares mais frequentes `(SPF mod M, cofactor mod M)`: `[((13, 17), 58), ((13, 19), 54), ((13, 23), 49), ((13, 29), 45), ((17, 19), 43), ((13, 31), 43), ((13, 37), 41), ((13, 41), 40), ((17, 23), 39), ((13, 43), 39), ((13, 47), 39), ((13, 53), 38)]`
- Targets de produto mais frequentes: `[(1811, 288), (1999, 287), (1061, 287), (1633, 285), (449, 285), (1637, 285), (971, 284), (563, 283)]`

## Gaps e transições entre residues primos

### M = 30

- Gaps mais frequentes: `[(6, 13549), (2, 8167), (4, 8143), (12, 8005), (10, 7079), (8, 5569), (18, 4909), (14, 4233), (16, 2881), (24, 2682), (20, 2401), (22, 2172)]`
- Transições de residues mais frequentes: `[((7, 11), 2945), ((11, 13), 2916), ((17, 19), 2914), ((29, 1), 2904), ((23, 29), 2893), ((13, 17), 2892), ((19, 23), 2887), ((1, 7), 2849), ((23, 1), 2209), ((11, 17), 2193), ((17, 23), 2181), ((13, 19), 2163)]`

### M = 210

- Gaps mais frequentes: `[(6, 13549), (2, 8167), (4, 8142), (12, 8005), (10, 7079), (8, 5569), (18, 4909), (14, 4233), (16, 2881), (24, 2682), (20, 2401), (22, 2172)]`
- Transições de residues mais frequentes: `[((97, 101), 581), ((37, 41), 578), ((17, 19), 572), ((113, 121), 571), ((73, 79), 568), ((29, 31), 566), ((31, 37), 562), ((193, 197), 560), ((47, 53), 559), ((169, 173), 558), ((11, 13), 556), ((23, 29), 556)]`

### M = 2310

- Gaps mais frequentes: `[(6, 13549), (2, 8166), (4, 8142), (12, 8005), (10, 7079), (8, 5569), (18, 4909), (14, 4233), (16, 2881), (24, 2682), (20, 2401), (22, 2172)]`
- Transições de residues mais frequentes: `[((17, 19), 75), ((347, 349), 74), ((1279, 1283), 74), ((1291, 1297), 74), ((2137, 2141), 74), ((727, 731), 74), ((71, 73), 73), ((1123, 1129), 73), ((1697, 1699), 73), ((1339, 1343), 73), ((181, 191), 72), ((1873, 1877), 72)]`

## Matriz Giro × Casa

| M | blocos | blocos com primo | min primos/bloco | max primos/bloco | média | variância |
|---:|---:|---:|---:|---:|---:|---:|
| 30 | 33334 | 31664 | 0 | 7 | 2.3548 | 1.4719 |
| 210 | 4762 | 4762 | 7 | 42 | 16.4834 | 10.2140 |
| 2310 | 433 | 433 | 145 | 338 | 181.2771 | 359.5121 |

## Leituras iniciais

- O domínio quadrático deve ser priorizado porque comprime fortemente as classes sem sair dos units.
- O domínio SPF mede diretamente compostos intra-vazio; alta cobertura por poucos SPF indica previsibilidade local.
- O domínio de produto liga a pesquisa de domínios à fatoração: ele mostra quais pares de caudas aparecem com maior frequência.
- Giro × Casa transforma a pergunta em variação por bloco: blocos com baixa ou alta contagem de primos podem virar regiões especiais.

## Próximas medições

1. Aumentar `N` para `10_000_000` e comparar estabilidade dos vieses.
2. Medir fibras quadráticas por classe de composto, separando semiprimos de compostos com 3+ fatores.
3. Criar atlas específico de produto para targets selecionados, como `1`, `-1`, residues de semiprimos reais e residues de `P# + 1`.
4. Medir diagonais da matriz Giro × Casa para os primeiros intrusos.
