---
id: CCL-fronteira-m30030-cofactor-2026-05-09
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/fronteira_m30030_cofactor_2026-05-09.md`
> - **digest da origem:** `42b9809bd644ee35…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: testar_fronteira_m30030_cofactor.py

---
# Fronteira Quadratica do Cofactor em M30030

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/testar_fronteira_m30030_cofactor.py`

---

## Objetivo

Testar se a fronteira `classe 1` contra `classes != 1`, observada em `M2310`, permanece em `M30030`.

## Cardinalidade dos dominios

| M | phi(M) | classes q^2 | classes proprias | raizes por classe |
|---:|---:|---:|---:|---:|
| 2310 | 480 | 30 | 29 | 16 |
| 30030 | 5760 | 180 | 179 | 32 |

## Fronteira por janela

| M | janela | registros | Omega=2 | Omega=1 | classe 1 share Omega=2 | Omega=2 fora classe 1 | Omega=1 na classe 1 | classes proprias | suporte medio proprio | suporte mediano proprio | suporte minimo proprio |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 2310 | X=200 | 835471 | 295740 | 539731 | 0.018423 | 0.965747 | 1.000000 | 29 | 9848.62 | 9915 | 8473 |
| 2310 | 200^3..220^3 | 275206 | 110221 | 164985 | 0.022803 | 0.965070 | 1.000000 | 29 | 3667.97 | 3675 | 3333 |
| 2310 | 220^3..240^3 | 323183 | 128551 | 194632 | 0.021645 | 0.966504 | 1.000000 | 29 | 4284.31 | 4285 | 3840 |
| 2310 | 240^3..250^3 | 182390 | 73309 | 109081 | 0.021827 | 0.966798 | 1.000000 | 29 | 2443.97 | 2444 | 2228 |
| 30030 | X=200 | 835471 | 295740 | 539731 | 0.003651 | 0.993312 | 1.000000 | 179 | 1641.13 | 1644 | 511 |
| 30030 | 200^3..220^3 | 275206 | 110221 | 164985 | 0.004183 | 0.993713 | 1.000000 | 179 | 611.89 | 619 | 338 |
| 30030 | 220^3..240^3 | 323183 | 128551 | 194632 | 0.004221 | 0.993582 | 1.000000 | 179 | 713.55 | 715 | 430 |
| 30030 | 240^3..250^3 | 182390 | 73309 | 109081 | 0.004636 | 0.993070 | 1.000000 | 179 | 406.71 | 408 | 262 |

## Suporte agregado da fronteira

| M | janela | classes proprias | >=20 | >=100 | >=500 | >=1000 |
|---:|---|---:|---:|---:|---:|---:|
| 2310 | X=200 | 29 | 29 | 29 | 29 | 29 |
| 2310 | 200^3..220^3 | 29 | 29 | 29 | 29 | 29 |
| 2310 | 220^3..240^3 | 29 | 29 | 29 | 29 | 29 |
| 2310 | 240^3..250^3 | 29 | 29 | 29 | 29 | 29 |
| 30030 | X=200 | 179 | 179 | 179 | 179 | 175 |
| 30030 | 200^3..220^3 | 179 | 179 | 179 | 152 | 0 |
| 30030 | 220^3..240^3 | 179 | 179 | 179 | 173 | 1 |
| 30030 | 240^3..250^3 | 179 | 179 | 179 | 15 | 0 |

## Controle completo quadratico_spf

| M | suporte | celulas | celulas brutas | media bruta/celula | mediana bruta | media spread | min spread | cobertura media | score |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 2310 | 1 | 10009 | 10009 | 83.47 | 21 | 0.997802 | 0.997117 | 0.990664 | 0.985637 |
| 2310 | 2 | 9878 | 10009 | 83.47 | 21 | 0.997802 | 0.997117 | 0.988578 | 0.983561 |
| 2310 | 3 | 9712 | 10009 | 83.47 | 21 | 0.997802 | 0.997117 | 0.985766 | 0.980763 |
| 2310 | 5 | 9079 | 10009 | 83.47 | 21 | 0.997802 | 0.997117 | 0.975627 | 0.970676 |
| 2310 | 10 | 7512 | 10009 | 83.47 | 21 | 0.997802 | 0.997117 | 0.946975 | 0.942169 |
| 2310 | 20 | 5276 | 10009 | 83.47 | 21 | 0.997802 | 0.997117 | 0.893798 | 0.889262 |
| 2310 | 50 | 2273 | 10009 | 83.47 | 21 | 0.997802 | 0.997117 | 0.765586 | 0.761701 |
| 2310 | 100 | 910 | 10009 | 83.47 | 21 | 0.602497 | 0.483342 | 0.650919 | 0.189555 |
| 2310 | 200 | 480 | 10009 | 83.47 | 21 | 0.067138 | 0.061292 | 0.613485 | 0.002524 |
| 30030 | 1 | 59342 | 59342 | 14.08 | 4 | 0.999605 | 0.999200 | 0.939433 | 0.938311 |
| 30030 | 2 | 48883 | 59342 | 14.08 | 4 | 0.999605 | 0.999200 | 0.905193 | 0.904112 |
| 30030 | 3 | 41179 | 59342 | 14.08 | 4 | 0.999605 | 0.999200 | 0.876641 | 0.875594 |
| 30030 | 5 | 29044 | 59342 | 14.08 | 4 | 0.999605 | 0.999200 | 0.822339 | 0.821357 |
| 30030 | 10 | 14924 | 59342 | 14.08 | 4 | 0.999605 | 0.999200 | 0.721105 | 0.720244 |
| 30030 | 20 | 6920 | 59342 | 14.08 | 4 | 0.227160 | 0.143859 | 0.614181 | 0.020071 |
| 30030 | 50 | 5760 | 59342 | 14.08 | 4 | 0.039521 | 0.038357 | 0.602551 | 0.000913 |
| 30030 | 100 | 1002 | 59342 | 14.08 | 4 | 0.090559 | 0.081805 | 0.105187 | 0.000779 |
| 30030 | 200 | 0 | 59342 | 14.08 | 4 | 0.000000 | 0.000000 | 0.000000 | 0.000000 |

## Melhor ajuste por modulo

| M | suporte | celulas | media spread | min spread | cobertura media | score |
|---:|---:|---:|---:|---:|---:|---:|
| 2310 | 1 | 10009 | 0.997802 | 0.997117 | 0.990664 | 0.985637 |
| 30030 | 1 | 59342 | 0.999605 | 0.999200 | 0.939433 | 0.938311 |

## Conclusao

- A fronteira `classe 1` contra `classes != 1` permanece em `M30030`.
- `M30030` reduz a impureza da classe `1`, porque exige `q^2 = 1 mod 30030` em vez de `q^2 = 1 mod 2310`.
- A resolucao aumenta de `30` para `180` classes quadraticas, e as classes proprias passam de `29` para `179`.
- A perda de suporte existe, mas ainda nao destrói a fronteira derivada nas janelas testadas.
- No controle completo `quadratico_spf`, `M30030` fica mais fragmentado; a comparacao de score decide se o ganho compensa para classificador estatistico.
