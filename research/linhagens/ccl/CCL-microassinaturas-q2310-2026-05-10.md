---
id: CCL-microassinaturas-q2310-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/microassinaturas_q2310_2026-05-10.md`
> - **digest da origem:** `4cdbda9268834938…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: testar_microassinaturas_q2310.py

---
# Micro-assinaturas Q2310 apos Fundo Squarefree

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/testar_microassinaturas_q2310.py`

---

## Protocolo

- Limite: `30000000`.
- Corte: `24000`.
- Bloco: `3000000`.
- Dominio: `Q2310 = r^2 mod 2310`, restrito a `gcd(n,2310)=1`.
- Residual: `distribuicao(primos) - distribuicao(squarefree compostos)`.
- Objetivo: testar se ha micro-assinatura estavel apos remover o fundo squarefree.

## Acumulado

| classes | primos | sq compostos | nao-squarefree | TV residual |
|---:|---:|---:|---:|---:|
| 30 | 1855191 | 4235043 | 138545 | 0.000641 |

## Estabilidade por bloco

| bloco | primos | sq comps | nao-sq | TV bloco | distancia ao total | cos total |
|---|---:|---:|---:|---:|---:|---:|
| 24000_3024000 | 215744 | 393763 | 13869 | 0.002210 | 0.002290 | 0.024921 |
| 3024000_6024000 | 196001 | 413509 | 13868 | 0.003452 | 0.003402 | 0.230553 |
| 6024000_9024000 | 189532 | 419972 | 13872 | 0.003024 | 0.002960 | 0.198374 |
| 9024000_12024000 | 185584 | 423945 | 13848 | 0.003251 | 0.003003 | 0.217564 |
| 12024000_15024000 | 182627 | 426874 | 13875 | 0.004929 | 0.004756 | 0.184809 |
| 15024000_18024000 | 180627 | 428877 | 13873 | 0.004337 | 0.004487 | -0.091784 |
| 18024000_21024000 | 178629 | 430897 | 13850 | 0.003588 | 0.003577 | 0.221283 |
| 21024000_24024000 | 177129 | 432378 | 13870 | 0.004701 | 0.004336 | 0.515777 |
| 24024000_27024000 | 175927 | 433599 | 13851 | 0.003400 | 0.003576 | -0.125139 |
| 27024000_30000000 | 173391 | 431229 | 13769 | 0.003747 | 0.003535 | 0.377265 |

Resumo:

| metrica | valor |
|---|---:|
| distancia media ao total | 0.003592 |
| distancia maxima ao total | 0.004756 |
| cosseno medio com total | 0.175362 |
| cosseno minimo com total | -0.125139 |

## Maiores residuos acumulados

| classe Q2310 | residual total | media bloco | desvio bloco | sinais iguais | primos | sq comps |
|---:|---:|---:|---:|---:|---:|---:|
| 2209 | 0.000153060 | 0.000155285 | 0.000207215 | 7/10 | 62036 | 140968 |
| 841 | -0.000106247 | -0.000107936 | 0.000247589 | 7/10 | 61703 | 141306 |
| 1549 | -0.000101124 | -0.000101234 | 0.000233832 | 7/10 | 61709 | 141298 |
| 2179 | 0.000085047 | 0.000086204 | 0.000243124 | 5/10 | 61951 | 141062 |
| 379 | 0.000064420 | 0.000066092 | 0.000339644 | 7/10 | 61925 | 141090 |
| 361 | -0.000062130 | -0.000060623 | 0.000329444 | 5/10 | 61759 | 141247 |
| 331 | -0.000055251 | -0.000054330 | 0.000267502 | 4/10 | 61763 | 141227 |
| 1831 | 0.000052254 | 0.000054264 | 0.000360779 | 4/10 | 61909 | 141105 |
| 1171 | 0.000050539 | 0.000050731 | 0.000293971 | 4/10 | 61901 | 141094 |
| 1 | 0.000049323 | 0.000051126 | 0.000260474 | 6/10 | 61904 | 141106 |

## Classes mais consistentes por sinal

| classe Q2310 | residual total | media bloco | desvio bloco | razao estabilidade | sinais iguais |
|---:|---:|---:|---:|---:|---:|
| 2209 | 0.000153060 | 0.000155285 | 0.000207215 | 0.749390 | 7/10 |
| 841 | -0.000106247 | -0.000107936 | 0.000247589 | 0.435948 | 7/10 |
| 1549 | -0.000101124 | -0.000101234 | 0.000233832 | 0.432936 | 7/10 |
| 379 | 0.000064420 | 0.000066092 | 0.000339644 | 0.194591 | 7/10 |
| 1 | 0.000049323 | 0.000051126 | 0.000260474 | 0.196282 | 6/10 |
| 1411 | -0.000046319 | -0.000049121 | 0.000284876 | 0.172429 | 6/10 |
| 289 | 0.000038943 | 0.000038786 | 0.000232194 | 0.167043 | 6/10 |
| 1849 | -0.000039414 | -0.000041757 | 0.000267742 | 0.155960 | 6/10 |
| 1159 | -0.000037022 | -0.000036609 | 0.000271521 | 0.134828 | 6/10 |
| 751 | -0.000043095 | -0.000041876 | 0.000313543 | 0.133556 | 6/10 |

## Conclusao computacional

- O residual acumulado existe, mas o alinhamento entre blocos ainda e fraco.
- A leitura mais sustentada continua sendo: `Q2310` revela o fundo squarefree, e o residual primo e camada secundaria.
- Classes com sinal consistente devem ser tratadas como candidatas para lupa `Q30030`, nao como conclusao isolada.
