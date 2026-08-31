---
id: CCL-kfold-interno-bolha200-cubica-w8-2026-05-08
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/kfold_interno_bolha200_cubica_W8_2026-05-08.md`
> - **digest da origem:** `7b082c05b9963212…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: kfold_interno_bolha200_cubica.py

---
# K-fold Interno da Bolha X=200

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/kfold_interno_bolha200_cubica.py`

---

## Escopo

- Bolha fixa: `(200, 200^3]`.
- Positivo: `Omega=2`, camada propria de `zeta(3)`.
- Negativo: `Omega=1`, camada herdada de `zeta(2)`.
- Produto excluido.
- Janelas internas: `8`

## Janelas

| janela | registros | proper Omega=2 | share proper |
|---:|---:|---:|---:|
| 0 | 102768 | 24304 | 0.236494 |
| 1 | 104636 | 34203 | 0.326876 |
| 2 | 104778 | 36897 | 0.352145 |
| 3 | 104775 | 38445 | 0.366929 |
| 4 | 104783 | 39423 | 0.376235 |
| 5 | 104623 | 40284 | 0.385040 |
| 6 | 104600 | 40803 | 0.390086 |
| 7 | 104508 | 41381 | 0.395960 |

## Resultado por fold

| treino | teste janela | dominio | baseline | cobertura | celulas | top 10% | bottom 10% | spread |
|---|---:|---|---:|---:|---:|---:|---:|---:|
| 0 | 1 | M210 quadratico_spf | 0.326876 | 0.969647 | 243 | 1.000000 | 0.039829 | 0.960171 |
| 0 | 1 | M30 cubico_spf | 0.326876 | 1.000000 | 64 | 1.000000 | 0.049188 | 0.950812 |
| 0 | 1 | M210 cubico_spf | 0.326876 | 0.756260 | 144 | 0.858725 | 0.015343 | 0.843382 |
| 0 | 1 | M30 quadratico_spf | 0.326876 | 1.000000 | 16 | 1.000000 | 0.172106 | 0.827894 |
| 0 | 1 | M2310 quadratico_spf | 0.326876 | 0.694035 | 553 | 0.227911 | 0.002180 | 0.225731 |
| 0 | 1 | M2310 cubico_spf | 0.326876 | 0.674892 | 480 | 0.014732 | 0.000000 | 0.014732 |
| 0 | 1 | M2310 cubico_classe | 0.326876 | 1.000000 | 160 | 0.323053 | 0.330998 | -0.007945 |
| 0,1 | 2 | M2310 quadratico_spf | 0.352145 | 0.770982 | 1436 | 1.000000 | 0.000093 | 0.999907 |
| 0,1 | 2 | M210 cubico_spf | 0.352145 | 0.957825 | 621 | 1.000000 | 0.018141 | 0.981859 |
| 0,1 | 2 | M210 quadratico_spf | 0.352145 | 0.998320 | 283 | 1.000000 | 0.050550 | 0.949450 |
| 0,1 | 2 | M30 cubico_spf | 0.352145 | 1.000000 | 64 | 1.000000 | 0.057605 | 0.942395 |
| 0,1 | 2 | M30 quadratico_spf | 0.352145 | 1.000000 | 16 | 1.000000 | 0.195586 | 0.804414 |
| 0,1 | 2 | M2310 cubico_spf | 0.352145 | 0.649822 | 480 | 0.008657 | 0.000867 | 0.007790 |
| 0,1 | 2 | M2310 cubico_classe | 0.352145 | 1.000000 | 160 | 0.349037 | 0.345811 | 0.003225 |
| 0,1,2 | 3 | M2310 quadratico_spf | 0.366929 | 0.814078 | 2250 | 1.000000 | 0.002212 | 0.997788 |
| 0,1,2 | 3 | M210 cubico_spf | 0.366929 | 0.996803 | 751 | 1.000000 | 0.020115 | 0.979885 |
| 0,1,2 | 3 | M210 quadratico_spf | 0.366929 | 1.000000 | 288 | 1.000000 | 0.059114 | 0.940886 |
| 0,1,2 | 3 | M30 cubico_spf | 0.366929 | 1.000000 | 64 | 1.000000 | 0.064219 | 0.935781 |
| 0,1,2 | 3 | M30 quadratico_spf | 0.366929 | 1.000000 | 16 | 1.000000 | 0.210312 | 0.789688 |
| 0,1,2 | 3 | M2310 cubico_spf | 0.366929 | 0.635142 | 480 | 0.007815 | 0.001330 | 0.006485 |
| 0,1,2 | 3 | M2310 cubico_classe | 0.366929 | 1.000000 | 160 | 0.361231 | 0.371265 | -0.010034 |
| 0,1,2,3 | 4 | M2310 quadratico_spf | 0.376235 | 0.840585 | 2986 | 1.000000 | 0.003611 | 0.996389 |
| 0,1,2,3 | 4 | M210 cubico_spf | 0.376235 | 0.997557 | 757 | 1.000000 | 0.021475 | 0.978525 |
| 0,1,2,3 | 4 | M210 quadratico_spf | 0.376235 | 1.000000 | 288 | 1.000000 | 0.060905 | 0.939095 |
| 0,1,2,3 | 4 | M30 cubico_spf | 0.376235 | 1.000000 | 64 | 1.000000 | 0.063867 | 0.936133 |
| 0,1,2,3 | 4 | M30 quadratico_spf | 0.376235 | 1.000000 | 16 | 1.000000 | 0.216439 | 0.783561 |
| 0,1,2,3 | 4 | M2310 cubico_spf | 0.376235 | 0.626037 | 480 | 0.009794 | 0.001624 | 0.008170 |
| 0,1,2,3 | 4 | M2310 cubico_classe | 0.376235 | 1.000000 | 160 | 0.370658 | 0.381134 | -0.010477 |
| 0,1,2,3,4 | 5 | M2310 quadratico_spf | 0.385040 | 0.855854 | 3638 | 1.000000 | 0.001340 | 0.998660 |
| 0,1,2,3,4 | 5 | M210 cubico_spf | 0.385040 | 1.000000 | 768 | 1.000000 | 0.023201 | 0.976799 |
| 0,1,2,3,4 | 5 | M210 quadratico_spf | 0.385040 | 1.000000 | 288 | 1.000000 | 0.063838 | 0.936162 |
| 0,1,2,3,4 | 5 | M30 cubico_spf | 0.385040 | 1.000000 | 64 | 1.000000 | 0.067932 | 0.932068 |
| 0,1,2,3,4 | 5 | M30 quadratico_spf | 0.385040 | 1.000000 | 16 | 1.000000 | 0.223224 | 0.776776 |
| 0,1,2,3,4 | 5 | M2310 cubico_spf | 0.385040 | 0.617646 | 501 | 0.021225 | 0.000671 | 0.020554 |
| 0,1,2,3,4 | 5 | M2310 cubico_classe | 0.385040 | 1.000000 | 160 | 0.378399 | 0.391858 | -0.013459 |
| 0,1,2,3,4,5 | 6 | M2310 quadratico_spf | 0.390086 | 0.870086 | 4199 | 1.000000 | 0.001316 | 0.998684 |
| 0,1,2,3,4,5 | 6 | M210 cubico_spf | 0.390086 | 1.000000 | 768 | 1.000000 | 0.024055 | 0.975945 |
| 0,1,2,3,4,5 | 6 | M210 quadratico_spf | 0.390086 | 1.000000 | 288 | 1.000000 | 0.065693 | 0.934307 |
| 0,1,2,3,4,5 | 6 | M30 cubico_spf | 0.390086 | 1.000000 | 64 | 1.000000 | 0.067279 | 0.932721 |
| 0,1,2,3,4,5 | 6 | M30 quadratico_spf | 0.390086 | 1.000000 | 16 | 1.000000 | 0.224596 | 0.775404 |
| 0,1,2,3,4,5 | 6 | M2310 cubico_spf | 0.390086 | 0.618738 | 764 | 0.121586 | 0.000000 | 0.121586 |
| 0,1,2,3,4,5 | 6 | M2310 cubico_classe | 0.390086 | 1.000000 | 160 | 0.391123 | 0.396182 | -0.005059 |
| 0,1,2,3,4,5,6 | 7 | M2310 quadratico_spf | 0.395960 | 0.887980 | 4767 | 1.000000 | 0.000438 | 0.999562 |
| 0,1,2,3,4,5,6 | 7 | M210 cubico_spf | 0.395960 | 1.000000 | 768 | 1.000000 | 0.023905 | 0.976095 |
| 0,1,2,3,4,5,6 | 7 | M210 quadratico_spf | 0.395960 | 1.000000 | 288 | 1.000000 | 0.066922 | 0.933078 |
| 0,1,2,3,4,5,6 | 7 | M30 cubico_spf | 0.395960 | 1.000000 | 64 | 1.000000 | 0.069437 | 0.930563 |
| 0,1,2,3,4,5,6 | 7 | M30 quadratico_spf | 0.395960 | 1.000000 | 16 | 1.000000 | 0.230802 | 0.769198 |
| 0,1,2,3,4,5,6 | 7 | M2310 cubico_spf | 0.395960 | 0.632392 | 1527 | 0.422757 | 0.000668 | 0.422089 |
| 0,1,2,3,4,5,6 | 7 | M2310 cubico_classe | 0.395960 | 1.000000 | 160 | 0.390901 | 0.401720 | -0.010820 |

## Agregado

| dominio | media spread | min spread | max spread | cobertura media | vitorias |
|---|---:|---:|---:|---:|---:|
| M210 cubico_spf | 0.958927 | 0.843382 | 0.981859 | 0.958349 | 0 |
| M210 quadratico_spf | 0.941878 | 0.933078 | 0.960171 | 0.995424 | 1 |
| M30 cubico_spf | 0.937211 | 0.930563 | 0.950812 | 1.000000 | 0 |
| M2310 quadratico_spf | 0.888103 | 0.225731 | 0.999907 | 0.819086 | 6 |
| M30 quadratico_spf | 0.789562 | 0.769198 | 0.827894 | 1.000000 | 0 |
| M2310 cubico_spf | 0.085915 | 0.006485 | 0.422089 | 0.636381 | 0 |
| M2310 cubico_classe | -0.007795 | -0.013459 | 0.003225 | 1.000000 | 0 |

## Leitura

- Este teste fixa a escala `X=200`, então reduz o viés de treinar em bolhas pequenas.
- Dominios com alta media, min spread positivo e cobertura alta sao candidatos mais robustos.
- `M2310 cubico_classe` permanece como controle geometrico puro.
