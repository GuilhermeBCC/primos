---
id: CCL-dominios-primoriais-amplos-resultados-comparacao-relaxamento-squarefre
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/comparacao_relaxamento_squarefree_q210_q2310_q30030_2026-05-10.md`
> - **digest da origem:** `345a34d45d2e9713…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: comparar_relaxamento_squarefree_q210_q2310_q30030.py

---
# Comparacao do Relaxamento Squarefree em Q210, Q2310 e Q30030

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.
> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.
> Validacao: `../codigos/comparar_relaxamento_squarefree_q210_q2310_q30030.py`

---

## Protocolo

- Limite: `60000000`.
- Corte: `24000`.
- Bloco: `3000000`.
- Dominios: `Q210`, `Q2310`, `Q30030`.
- Populacao: numeros em `U_M`, separados em primos, squarefree compostos e nao-squarefree.
- Medida principal: distancia TV entre distribuicoes nas classes quadraticas.

## Comparativo central

| dominio | units | classes Q | elegiveis | primos | sq comps | nao-sq | dens sq esperada | dens sq media | erro dens | sq all vs esp | primo vs sq comp | residual TV | dist residual media | cos residual medio |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Q210 | 48 | 6 | 13708800 | 3559447 | 9733641 | 415712 | 0.969675390 | 0.969675535 | 0.000000145 | 0.000038 | 0.001196 | 0.000098 | 0.001200 | 0.062640 |
| Q2310 | 480 | 30 | 12462546 | 3559447 | 8625876 | 277223 | 0.977756019 | 0.977755500 | 0.000000519 | 0.000148 | 0.003816 | 0.000553 | 0.003754 | 0.133738 |
| Q30030 | 5760 | 180 | 11503888 | 3559447 | 7755506 | 188935 | 0.983575995 | 0.983576424 | 0.000000429 | 0.000635 | 0.011696 | 0.001768 | 0.011561 | 0.150655 |

## Tendencias por dominio

| dominio | slope dens sq | slope primo vs sq comp | slope primo vs esperado | slope sq comp vs esperado | slope sq all vs esperado |
|---|---:|---:|---:|---:|---:|
| Q210 | -0.000000000795 | 0.000005045 | 0.000005568 | -0.000001198 | -0.000001199 |
| Q2310 | -0.000000217779 | 0.000036972 | 0.000034999 | 0.000001711 | 0.000000382 |
| Q30030 | 0.000000226338 | 0.000103063 | 0.000104332 | -0.000000811 | 0.000004405 |

## Ranking operacional

| dominio | score fundo | contraste | penalidade estabilidade | contraste/estabilidade |
|---|---:|---:|---:|---:|
| Q210 | 0.000038619 | 0.001196 | 0.001200 | 0.996937 |
| Q2310 | 0.000148534 | 0.003816 | 0.003754 | 1.016426 |
| Q30030 | 0.000635285 | 0.011696 | 0.011561 | 1.011673 |

## Leitura computacional

- Fundo mais regular: `Q210` pelo menor score combinado de erro de densidade, desvio de `sq_all` e slope.
- Maior contraste bruto dos primos contra squarefree compostos: `Q30030`.
- Melhor contraste ajustado pela estabilidade do residual: `Q2310`.
- `Q30030` ganha resolucao, mas paga com fragmentacao; sua funcao continua sendo lupa local.
- `Q210` comprime demais a geometria fina; serve melhor como controle de projecao.
- A decisao sobre dominio-base deve equilibrar regularidade do fundo, resolucao e estabilidade do residual.

## Conclusao

`Q2310` permanece como melhor dominio-base por equilibrio: `Q210` comprime o fundo, `Q30030` amplia o contraste, e `Q2310` maximiza contraste ajustado pela estabilidade.
A proxima frente deve cruzar o dominio-base escolhido com controles mistos `SPF/cofactor`, mantendo squarefree/nao-squarefree como separador de fundo.

## Detalhe por bloco

### Q210

| bloco | primos | sq comps | nao-sq | dens sqfree | primo vs sq comp | primo vs esperado | sq all vs esperado |
|---|---:|---:|---:|---:|---:|---:|---:|
| 24000_3024000 | 215744 | 449171 | 20799 | 0.969668112 | 0.000547 | 0.000386 | 0.000056 |
| 3024000_6024000 | 196001 | 468916 | 20797 | 0.969671029 | 0.001493 | 0.001053 | 0.000026 |
| 6024000_9024000 | 189532 | 475392 | 20791 | 0.969679823 | 0.001087 | 0.000798 | 0.000045 |
| 9024000_12024000 | 185584 | 479345 | 20785 | 0.969688529 | 0.000665 | 0.000501 | 0.000051 |
| 12024000_15024000 | 182627 | 482286 | 20801 | 0.969665196 | 0.001679 | 0.001246 | 0.000058 |
| 15024000_18024000 | 180627 | 484292 | 20795 | 0.969673946 | 0.001113 | 0.000808 | 0.000064 |
| 18024000_21024000 | 178629 | 486307 | 20779 | 0.969697323 | 0.000834 | 0.000616 | 0.000054 |
| 21024000_24024000 | 177129 | 487793 | 20792 | 0.969678321 | 0.001275 | 0.000937 | 0.000017 |
| 24024000_27024000 | 175927 | 488994 | 20793 | 0.969676862 | 0.001353 | 0.000987 | 0.000040 |
| 27024000_30024000 | 174811 | 490108 | 20796 | 0.969672532 | 0.001705 | 0.001251 | 0.000023 |
| 30024000_33024000 | 173762 | 491147 | 20805 | 0.969659362 | 0.001206 | 0.000900 | 0.000046 |
| 33024000_36024000 | 172634 | 492286 | 20794 | 0.969675404 | 0.001693 | 0.001247 | 0.000023 |
| 36024000_39024000 | 172095 | 492810 | 20809 | 0.969653529 | 0.001797 | 0.001331 | 0.000035 |
| 39024000_42024000 | 171225 | 493701 | 20789 | 0.969682740 | 0.001481 | 0.001095 | 0.000048 |
| 42024000_45024000 | 170544 | 494379 | 20791 | 0.969679779 | 0.000926 | 0.000709 | 0.000051 |
| 45024000_48024000 | 169965 | 494966 | 20783 | 0.969691446 | 0.000760 | 0.000553 | 0.000024 |
| 48024000_51024000 | 169319 | 495590 | 20806 | 0.969657948 | 0.000373 | 0.000298 | 0.000021 |
| 51024000_54024000 | 168723 | 496216 | 20775 | 0.969703112 | 0.001103 | 0.000827 | 0.000034 |
| 54024000_57024000 | 168231 | 496681 | 20802 | 0.969663737 | 0.001806 | 0.001352 | 0.000029 |
| 57024000_60000000 | 166338 | 493261 | 20630 | 0.969671978 | 0.001024 | 0.000770 | 0.000025 |

### Q2310

| bloco | primos | sq comps | nao-sq | dens sqfree | primo vs sq comp | primo vs esperado | sq all vs esperado |
|---|---:|---:|---:|---:|---:|---:|---:|
| 24000_3024000 | 215744 | 393763 | 13869 | 0.977751790 | 0.002210 | 0.001414 | 0.000103 |
| 3024000_6024000 | 196001 | 413509 | 13868 | 0.977753466 | 0.003452 | 0.002317 | 0.000174 |
| 6024000_9024000 | 189532 | 419972 | 13872 | 0.977746978 | 0.003024 | 0.002108 | 0.000171 |
| 9024000_12024000 | 185584 | 423945 | 13848 | 0.977785513 | 0.003251 | 0.002351 | 0.000180 |
| 12024000_15024000 | 182627 | 426874 | 13875 | 0.977742165 | 0.004929 | 0.003441 | 0.000126 |
| 15024000_18024000 | 180627 | 428877 | 13873 | 0.977745409 | 0.004337 | 0.003035 | 0.000129 |
| 18024000_21024000 | 178629 | 430897 | 13850 | 0.977782269 | 0.003588 | 0.002526 | 0.000122 |
| 21024000_24024000 | 177129 | 432378 | 13870 | 0.977750222 | 0.004701 | 0.003311 | 0.000156 |
| 24024000_27024000 | 175927 | 433599 | 13851 | 0.977780701 | 0.003400 | 0.002434 | 0.000150 |
| 27024000_30024000 | 174811 | 434690 | 13875 | 0.977742165 | 0.003939 | 0.002795 | 0.000122 |
| 30024000_33024000 | 173762 | 435738 | 13877 | 0.977738993 | 0.003889 | 0.002723 | 0.000153 |
| 33024000_36024000 | 172634 | 436877 | 13865 | 0.977758207 | 0.004171 | 0.002989 | 0.000155 |
| 36024000_39024000 | 172095 | 437398 | 13884 | 0.977727763 | 0.004146 | 0.002958 | 0.000106 |
| 39024000_42024000 | 171225 | 438286 | 13865 | 0.977758207 | 0.003209 | 0.002286 | 0.000191 |
| 42024000_45024000 | 170544 | 438973 | 13861 | 0.977764695 | 0.004002 | 0.002945 | 0.000185 |
| 45024000_48024000 | 169965 | 439559 | 13852 | 0.977779061 | 0.004779 | 0.003442 | 0.000165 |
| 48024000_51024000 | 169319 | 440185 | 13873 | 0.977745409 | 0.003831 | 0.002737 | 0.000145 |
| 51024000_54024000 | 168723 | 440794 | 13859 | 0.977767832 | 0.003337 | 0.002405 | 0.000126 |
| 54024000_57024000 | 168231 | 441279 | 13867 | 0.977755034 | 0.004421 | 0.003230 | 0.000151 |
| 57024000_60000000 | 166338 | 438283 | 13769 | 0.977734116 | 0.003699 | 0.002687 | 0.000146 |

### Q30030

| bloco | primos | sq comps | nao-sq | dens sqfree | primo vs sq comp | primo vs esperado | sq all vs esperado |
|---|---:|---:|---:|---:|---:|---:|---:|
| 24000_3024000 | 215744 | 350229 | 9450 | 0.983577299 | 0.009525 | 0.005803 | 0.000542 |
| 3024000_6024000 | 196001 | 369964 | 9461 | 0.983558268 | 0.010083 | 0.006517 | 0.000598 |
| 6024000_9024000 | 189532 | 376442 | 9450 | 0.983577327 | 0.010874 | 0.007266 | 0.000648 |
| 9024000_12024000 | 185584 | 380402 | 9439 | 0.983596472 | 0.010573 | 0.007145 | 0.000663 |
| 12024000_15024000 | 182627 | 383342 | 9455 | 0.983568638 | 0.011652 | 0.007888 | 0.000596 |
| 15024000_18024000 | 180627 | 385336 | 9462 | 0.983556502 | 0.012820 | 0.008636 | 0.000622 |
| 18024000_21024000 | 178629 | 387359 | 9436 | 0.983601657 | 0.011853 | 0.008023 | 0.000561 |
| 21024000_24024000 | 177129 | 388843 | 9453 | 0.983572142 | 0.011657 | 0.008044 | 0.000616 |
| 24024000_27024000 | 175927 | 390060 | 9438 | 0.983598210 | 0.010815 | 0.007465 | 0.000646 |
| 27024000_30024000 | 174811 | 391161 | 9452 | 0.983573852 | 0.011979 | 0.008293 | 0.000637 |
| 30024000_33024000 | 173762 | 392204 | 9459 | 0.983561715 | 0.011842 | 0.008118 | 0.000599 |
| 33024000_36024000 | 172634 | 393335 | 9455 | 0.983568638 | 0.012917 | 0.008932 | 0.000650 |
| 36024000_39024000 | 172095 | 393862 | 9468 | 0.983546075 | 0.013048 | 0.009025 | 0.000660 |
| 39024000_42024000 | 171225 | 394756 | 9443 | 0.983589492 | 0.011207 | 0.007775 | 0.000643 |
| 42024000_45024000 | 170544 | 395427 | 9455 | 0.983568695 | 0.011935 | 0.008351 | 0.000733 |
| 45024000_48024000 | 169965 | 396023 | 9435 | 0.983603367 | 0.011286 | 0.007835 | 0.000645 |
| 48024000_51024000 | 169319 | 396647 | 9459 | 0.983561715 | 0.013110 | 0.009159 | 0.000621 |
| 51024000_54024000 | 168723 | 397260 | 9441 | 0.983592968 | 0.012596 | 0.008862 | 0.000647 |
| 54024000_57024000 | 168231 | 397743 | 9451 | 0.983575618 | 0.012427 | 0.008775 | 0.000675 |
| 57024000_60000000 | 166338 | 395111 | 9373 | 0.983579820 | 0.011724 | 0.008225 | 0.000689 |
