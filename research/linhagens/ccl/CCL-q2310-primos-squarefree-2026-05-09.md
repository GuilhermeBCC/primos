---
id: CCL-q2310-primos-squarefree-2026-05-09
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
> - **origem legada:** `obsidian/brain/concluidas/relacao_quadrado_primo/resultados/q2310_primos_squarefree_2026-05-09.md`
> - **digest da origem:** `c680e8f5f4208f57…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: testar_q2310_primos_squarefree.py

---
# Q2310 Separando Primos, Squarefree Compostos e Nao-Squarefree

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/testar_q2310_primos_squarefree.py`

---

## Protocolo

- Limite: `10000000`.
- Corte de estabilidade: `24000`.
- Janela pos-corte: `500000`.
- Dominio: `Q2310 = r^2 mod 2310`, restrito a `gcd(n,2310)=1`.
- Camadas comparadas: `primos`, `squarefree compostos`, `nao-squarefree`.

## Densidade squarefree em U2310

| medida pos-24000 | esperado condicionado | erro abs |
|---:|---:|---:|
| 0.977762788 | 0.977756019 | 0.000006770 |

## Comparacao media pos-24000

| comparacao | TV media | TV max | leitura |
|---|---:|---:|---|
| primos vs squarefree total | 0.006768 | 0.009363 | quanto os primos se afastam do fundo squarefree completo |
| primos vs squarefree compostos | 0.010021 | 0.013688 | assinatura prima apos remover nao-squarefree |
| primos vs nao-squarefree | 0.024334 | 0.030508 | separacao entre camada prima e contaminada por quadrados |
| squarefree compostos vs nao-squarefree | 0.024487 | 0.031484 | separacao entre fundo squarefree e contaminacao quadratica |
| primos vs esperado Q2310 | 0.006723 | 0.009285 | distancia dos primos ao pushforward quadratico ideal |
| squarefree compostos vs esperado Q2310 | 0.003366 | 0.004473 | distancia dos squarefree compostos ao pushforward ideal |
| nao-squarefree vs esperado Q2310 | 0.023405 | 0.029230 | distancia dos contaminados ao pushforward ideal |

## Instabilidade inicial

| janela | primos | squarefree compostos | nao-squarefree | TV primo vs sq comp | TV primo vs nao-sq |
|---|---:|---:|---:|---:|---:|
| pre_24000 | 2663 | 2212 | 111 | 0.026117 | 0.147297 |
| 24000_524000 | 40697 | 60888 | 2312 | 0.006752 | 0.018788 |
| 524000_1024000 | 36900 | 64688 | 2307 | 0.009684 | 0.026321 |
| 1024000_1524000 | 35595 | 65988 | 2314 | 0.006575 | 0.024818 |
| 1524000_2024000 | 34750 | 66842 | 2304 | 0.009659 | 0.022520 |

## Classes com maior residuo primo

| classe Q2310 | share primos | share sq compostos | diferenca | primos | sq compostos |
|---:|---:|---:|---:|---:|---:|
| 2011 | 0.033476 | 0.033265 | 0.000210 | 22247 | 45478 |
| 1171 | 0.033420 | 0.033287 | 0.000133 | 22210 | 45508 |
| 1849 | 0.033417 | 0.033288 | 0.000129 | 22208 | 45509 |
| 2209 | 0.033418 | 0.033293 | 0.000125 | 22209 | 45516 |
| 1369 | 0.033411 | 0.033294 | 0.000117 | 22204 | 45518 |
| 961 | 0.033373 | 0.033308 | 0.000065 | 22179 | 45537 |
| 169 | 0.033369 | 0.033311 | 0.000058 | 22176 | 45541 |
| 289 | 0.033370 | 0.033317 | 0.000053 | 22177 | 45549 |

## Classes com menor residuo primo

| classe Q2310 | share primos | share sq compostos | diferenca | primos | sq compostos |
|---:|---:|---:|---:|---:|---:|
| 331 | 0.033184 | 0.033400 | -0.000216 | 22053 | 45662 |
| 841 | 0.033244 | 0.033376 | -0.000132 | 22093 | 45630 |
| 751 | 0.033251 | 0.033378 | -0.000126 | 22098 | 45632 |
| 379 | 0.033257 | 0.033370 | -0.000113 | 22102 | 45622 |
| 2269 | 0.033268 | 0.033376 | -0.000108 | 22109 | 45629 |
| 361 | 0.033275 | 0.033363 | -0.000088 | 22114 | 45612 |
| 991 | 0.033287 | 0.033354 | -0.000066 | 22122 | 45599 |
| 1411 | 0.033292 | 0.033351 | -0.000059 | 22125 | 45596 |

## Conclusao

- A densidade squarefree dentro de `U2310` segue o valor condicionado previsto por `6/pi^2`.
- `Primos` e `squarefree compostos` ficam mais proximos entre si do que `primos` e `nao-squarefree`.
- A maior parte da compatibilidade de `Q2310` vem do fundo squarefree.
- O residuo exclusivo dos primos aparece como pequenas diferencas de massa entre classes `Q2310`, nao como separacao forte.
- A assinatura prima a investigar agora e o vetor residual `primos - squarefree compostos` em `Q2310`.
