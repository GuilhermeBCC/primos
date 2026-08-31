---
id: CCL-kfold-bolhas-cubica-propria-max10000000-2026-05-08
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/kfold_bolhas_cubica_propria_MAX10000000_2026-05-08.md`
> - **digest da origem:** `94f180a965228744…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: kfold_bolhas_cubica_propria.py

---
# K-fold por Bolhas da Cubica Propria

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/kfold_bolhas_cubica_propria.py`

---

## Escopo

- Universo: sobreviventes da bolha `(X, X^3]` depois de crivar por `p <= X`.
- Positivo: camada propria `Omega=2` de `zeta(3)`.
- Negativo: camada herdada `Omega=1` de `zeta(2)`.
- Dominios comparados: `quadratico_classe`, `cubico_classe`, `quadratico_spf`, `cubico_spf`.
- Dominio `produto` excluido para evitar o atalho do cofactor.
- Topo maximo analisado: `10000000`

## Bolhas

| X | topo X^3 | registros | proper Omega=2 | share proper |
|---:|---:|---:|---:|---:|
| 20 | 8000 | 1366 | 367 | 0.268668 |
| 47 | 103823 | 14424 | 4523 | 0.313575 |
| 100 | 1000000 | 120759 | 42286 | 0.350169 |
| 200 | 8000000 | 835471 | 295740 | 0.353980 |

## Resultado por fold

| treino | teste X | dominio | baseline teste | cobertura | celulas | top 10% | bottom 10% | spread |
|---|---:|---|---:|---:|---:|---:|---:|---:|
| 20 | 47 | M30 quadratico_spf | 0.313575 | 0.966375 | 14 | 1.000000 | 0.171812 | 0.828188 |
| 20 | 47 | M2310 cubico_classe | 0.313575 | 1.000000 | 160 | 0.326781 | 0.304461 | 0.022320 |
| 20 | 47 | M30 cubico_spf | 0.313575 | 0.722684 | 8 | 0.063253 | 0.045630 | 0.017623 |
| 20 | 47 | M210 cubico_classe | 0.313575 | 1.000000 | 16 | 0.324500 | 0.313977 | 0.010523 |
| 20 | 47 | M30 cubico_classe | 0.313575 | 1.000000 | 8 | 0.319090 | 0.310421 | 0.008669 |
| 20 | 47 | M30 quadratico_classe | 0.313575 | 1.000000 | 2 | 0.315804 | 0.311348 | 0.004456 |
| 20 | 47 | M210 quadratico_classe | 0.313575 | 1.000000 | 6 | 0.312993 | 0.309929 | 0.003064 |
| 20 | 47 | M2310 quadratico_spf | 0.313575 | 0.247296 | 182 | 0.023549 | 0.023549 | 0.000000 |
| 20 | 47 | M2310 cubico_spf | 0.313575 | 0.243968 | 164 | 0.009729 | 0.010286 | -0.000557 |
| 20 | 47 | M2310 quadratico_classe | 0.313575 | 1.000000 | 30 | 0.307755 | 0.319789 | -0.012035 |
| 20 | 47 | M210 quadratico_spf | 0.313575 | 0.740017 | 52 | 0.044913 | 0.065072 | -0.020160 |
| 20 | 47 | M210 cubico_spf | 0.313575 | 0.706531 | 48 | 0.005888 | 0.032221 | -0.026333 |
| 20,47 | 100 | M2310 quadratico_spf | 0.350169 | 0.766875 | 1207 | 1.000000 | 0.008521 | 0.991479 |
| 20,47 | 100 | M210 quadratico_spf | 0.350169 | 0.925090 | 207 | 1.000000 | 0.041108 | 0.958892 |
| 20,47 | 100 | M30 cubico_spf | 0.350169 | 1.000000 | 64 | 1.000000 | 0.069889 | 0.930111 |
| 20,47 | 100 | M210 cubico_spf | 0.350169 | 0.735722 | 217 | 0.884473 | 0.016808 | 0.867664 |
| 20,47 | 100 | M30 quadratico_spf | 0.350169 | 1.000000 | 16 | 1.000000 | 0.242235 | 0.757765 |
| 20,47 | 100 | M2310 cubico_spf | 0.350169 | 0.652523 | 630 | 0.023090 | 0.001736 | 0.021354 |
| 20,47 | 100 | M30 cubico_classe | 0.350169 | 1.000000 | 8 | 0.350834 | 0.348586 | 0.002248 |
| 20,47 | 100 | M210 cubico_classe | 0.350169 | 1.000000 | 16 | 0.352781 | 0.350560 | 0.002221 |
| 20,47 | 100 | M210 quadratico_classe | 0.350169 | 1.000000 | 6 | 0.351214 | 0.349627 | 0.001587 |
| 20,47 | 100 | M2310 cubico_classe | 0.350169 | 1.000000 | 160 | 0.351772 | 0.350454 | 0.001318 |
| 20,47 | 100 | M30 quadratico_classe | 0.350169 | 1.000000 | 2 | 0.350821 | 0.349516 | 0.001306 |
| 20,47 | 100 | M2310 quadratico_classe | 0.350169 | 1.000000 | 30 | 0.350451 | 0.349915 | 0.000536 |
| 20,47,100 | 200 | M2310 cubico_spf | 0.353980 | 0.723009 | 7030 | 1.000000 | 0.001491 | 0.998509 |
| 20,47,100 | 200 | M2310 quadratico_spf | 0.353980 | 0.871376 | 3937 | 1.000000 | 0.008556 | 0.991444 |
| 20,47,100 | 200 | M210 cubico_spf | 0.353980 | 1.000000 | 768 | 1.000000 | 0.026045 | 0.973955 |
| 20,47,100 | 200 | M30 cubico_spf | 0.353980 | 1.000000 | 64 | 1.000000 | 0.063498 | 0.936502 |
| 20,47,100 | 200 | M210 quadratico_spf | 0.353980 | 1.000000 | 288 | 1.000000 | 0.070176 | 0.929824 |
| 20,47,100 | 200 | M30 quadratico_spf | 0.353980 | 1.000000 | 16 | 1.000000 | 0.214713 | 0.785287 |
| 20,47,100 | 200 | M2310 cubico_classe | 0.353980 | 1.000000 | 160 | 0.355808 | 0.352861 | 0.002947 |
| 20,47,100 | 200 | M210 cubico_classe | 0.353980 | 1.000000 | 16 | 0.356227 | 0.353967 | 0.002260 |
| 20,47,100 | 200 | M30 cubico_classe | 0.353980 | 1.000000 | 8 | 0.354587 | 0.353491 | 0.001096 |
| 20,47,100 | 200 | M30 quadratico_classe | 0.353980 | 1.000000 | 2 | 0.354226 | 0.353734 | 0.000491 |
| 20,47,100 | 200 | M210 quadratico_classe | 0.353980 | 1.000000 | 6 | 0.354347 | 0.353861 | 0.000487 |
| 20,47,100 | 200 | M2310 quadratico_classe | 0.353980 | 1.000000 | 30 | 0.354315 | 0.354022 | 0.000293 |

## Estabilidade agregada

| dominio | media spread | min spread | max spread | cobertura media | vitorias |
|---|---:|---:|---:|---:|---:|
| M30 quadratico_spf | 0.790413 | 0.757765 | 0.828188 | 0.988792 | 1 |
| M2310 quadratico_spf | 0.660974 | 0.000000 | 0.991479 | 0.628515 | 1 |
| M30 cubico_spf | 0.628078 | 0.017623 | 0.936502 | 0.907561 | 0 |
| M210 quadratico_spf | 0.622852 | -0.020160 | 0.958892 | 0.888369 | 0 |
| M210 cubico_spf | 0.605095 | -0.026333 | 0.973955 | 0.814084 | 0 |
| M2310 cubico_spf | 0.339769 | -0.000557 | 0.998509 | 0.539833 | 1 |
| M2310 cubico_classe | 0.008861 | 0.001318 | 0.022320 | 1.000000 | 0 |
| M210 cubico_classe | 0.005001 | 0.002221 | 0.010523 | 1.000000 | 0 |
| M30 cubico_classe | 0.004004 | 0.001096 | 0.008669 | 1.000000 | 0 |
| M30 quadratico_classe | 0.002084 | 0.000491 | 0.004456 | 1.000000 | 0 |
| M210 quadratico_classe | 0.001712 | 0.000487 | 0.003064 | 1.000000 | 0 |
| M2310 quadratico_classe | -0.003735 | -0.012035 | 0.000536 | 1.000000 | 0 |

## Leitura

- Dominios com `SPF` devem vencer as classes puras se a separacao da camada propria depender da primeira fatoracao.
- Classes puras medem geometria da bolha, mas nao devem ser esperadas como seletores fortes de `Omega=2`.
- O vencedor robusto precisa manter spread alto e cobertura alta em folds futuros, nao apenas saturar um fold pequeno.
