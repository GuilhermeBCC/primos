---
id: CCL-lupa-q30030-candidatas-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/lupa_q30030_candidatas_2026-05-10.md`
> - **digest da origem:** `1a6cc361fd971f9c…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: testar_lupa_q30030_candidatas.py

---
# Lupa Q30030 nas Classes Candidatas de Q2310

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/testar_lupa_q30030_candidatas.py`

---

## Protocolo

- Limite: `30000000`.
- Corte: `24000`.
- Bloco: `3000000`.
- Classes-pai `Q2310`: `2209, 841, 1549, 379`.
- Universo da lupa: `U30030`.
- Residual: `distribuicao(primos) - distribuicao(squarefree compostos)` dentro de cada classe-pai.

## Resumo por classe-pai

| Q2310 pai | filhos Q30030 | primos | sq comps | nao-sq | TV residual | dist media | cos medio | cos min |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 2209 | 6 | 62036 | 126468 | 3151 | 0.001994 | 0.008727 | 0.232533 | -0.356099 |
| 841 | 6 | 61703 | 126800 | 3152 | 0.001512 | 0.009143 | 0.219380 | -0.661890 |
| 1549 | 6 | 61709 | 126801 | 3145 | 0.001543 | 0.008279 | 0.183996 | -0.729156 |
| 379 | 6 | 61925 | 126594 | 3137 | 0.001452 | 0.010245 | 0.257131 | -0.429032 |

## Filhos mais consistentes por classe-pai

| Q2310 pai | Q30030 filho | residual | sinais iguais | razao estabilidade | primos | sq comps |
|---:|---:|---:|---:|---:|---:|---:|
| 2209 | 2209 | -0.001103005 | 7/10 | 0.383460 | 10292 | 21121 |
| 2209 | 6829 | 0.001436235 | 7/10 | 0.359011 | 10399 | 21018 |
| 2209 | 18379 | -0.000806165 | 5/10 | 0.296476 | 10306 | 21112 |
| 2209 | 29929 | 0.000059105 | 5/10 | 0.036702 | 10343 | 21078 |
| 2209 | 16069 | -0.000085055 | 5/10 | 0.012387 | 10337 | 21084 |
| 841 | 19321 | -0.000950508 | 7/10 | 0.226468 | 10244 | 21172 |
| 841 | 5461 | -0.000549679 | 7/10 | 0.200290 | 10259 | 21152 |
| 841 | 26251 | 0.000694842 | 6/10 | 0.131886 | 10310 | 21099 |
| 841 | 7771 | 0.000200244 | 6/10 | 0.099349 | 10297 | 21135 |
| 841 | 21631 | 0.000616845 | 5/10 | 0.137133 | 10312 | 21113 |
| 1549 | 20029 | 0.000407016 | 6/10 | 0.118591 | 10299 | 21111 |
| 1549 | 15409 | 0.000336471 | 6/10 | 0.101802 | 10300 | 21122 |
| 1549 | 26959 | -0.000233406 | 6/10 | 0.073903 | 10277 | 21147 |
| 1549 | 8479 | 0.000200240 | 6/10 | 0.066394 | 10295 | 21129 |
| 1549 | 10789 | -0.001310068 | 5/10 | 0.466551 | 10231 | 21189 |
| 379 | 18859 | -0.001200750 | 7/10 | 0.256440 | 10268 | 21143 |
| 379 | 9619 | -0.000220238 | 7/10 | 0.052636 | 10316 | 21117 |
| 379 | 23479 | 0.001182435 | 6/10 | 0.342352 | 10374 | 21058 |
| 379 | 7309 | 0.000218072 | 6/10 | 0.045125 | 10327 | 21084 |
| 379 | 14239 | 0.000051487 | 5/10 | 0.000419 | 10325 | 21101 |

## Maiores residuos absolutos por classe-pai

| Q2310 pai | Q30030 filho | residual | media bloco | desvio bloco | sinais iguais |
|---:|---:|---:|---:|---:|---:|
| 2209 | 6829 | 0.001436235 | 0.001407961 | 0.003921777 | 7/10 |
| 2209 | 2209 | -0.001103005 | -0.001142551 | 0.002979583 | 7/10 |
| 2209 | 18379 | -0.000806165 | -0.000792615 | 0.002673454 | 5/10 |
| 2209 | 11449 | 0.000498884 | 0.000493026 | 0.004333640 | 2/10 |
| 2209 | 16069 | -0.000085055 | -0.000067358 | 0.005437992 | 5/10 |
| 841 | 19321 | -0.000950508 | -0.000988379 | 0.004364315 | 7/10 |
| 841 | 26251 | 0.000694842 | 0.000747548 | 0.005668127 | 6/10 |
| 841 | 21631 | 0.000616845 | 0.000552754 | 0.004030800 | 5/10 |
| 841 | 5461 | -0.000549679 | -0.000519788 | 0.002595176 | 7/10 |
| 841 | 7771 | 0.000200244 | 0.000247441 | 0.002490627 | 6/10 |
| 1549 | 10789 | -0.001310068 | -0.001335853 | 0.002863252 | 5/10 |
| 1549 | 24649 | 0.000599747 | 0.000661217 | 0.004529908 | 4/10 |
| 1549 | 20029 | 0.000407016 | 0.000402449 | 0.003393586 | 6/10 |
| 1549 | 15409 | 0.000336471 | 0.000331831 | 0.003259580 | 6/10 |
| 1549 | 26959 | -0.000233406 | -0.000257717 | 0.003487232 | 6/10 |
| 379 | 18859 | -0.001200750 | -0.001146669 | 0.004471482 | 7/10 |
| 379 | 23479 | 0.001182435 | 0.001175508 | 0.003433620 | 6/10 |
| 379 | 9619 | -0.000220238 | -0.000237182 | 0.004506109 | 7/10 |
| 379 | 7309 | 0.000218072 | 0.000205003 | 0.004543005 | 6/10 |
| 379 | 14239 | 0.000051487 | -0.000002104 | 0.005017890 | 5/10 |

## Conclusao computacional

- A lupa `Q30030` aumentou a resolucao, mas nao confirmou estabilidade forte nas classes candidatas.
- O residual continua mais compativel com flutuacao local do que com assinatura primaria dos primos.
- `Q2310` permanece como dominio-base natural; `Q30030` permanece lupa local.
