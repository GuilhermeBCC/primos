---
id: CCL-reavaliacao-zeta3-m2310-fundo-squarefree-2026-05-0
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/reavaliacao_zeta3_m2310_fundo_squarefree_2026-05-09.md`
> - **digest da origem:** `3819b7a95d955133…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: reavaliar_zeta3_m2310_com_fundo.py

---
# Reavaliacao zeta(3) M2310 com Fundo Squarefree

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/reavaliar_zeta3_m2310_com_fundo.py`

---

## Protocolo

- Treino: `X=200`, intervalo `(X, X^3]`.
- Janelas externas: `((200, 220), (220, 240), (240, 250))`.
- Filtro de camada: `SPF(n) > X` no treino e `SPF(n) > hi_X` na janela externa.
- Registros medidos: `Omega(n) <= 2`.
- Dominios: `M2310 q2 cofactor` e `M2310 quadratico_spf`.
- Separacao de fundo: `Omega=2 squarefree` contra `Omega=2 nao-squarefree`.

## Resumo por janela

| janela | registros | Omega=1 | Omega=2 | Omega=2 squarefree | Omega=2 nao-sq | share nao-sq em Omega=2 |
|---|---:|---:|---:|---:|---:|---:|
| X=200 | 835471 | 539731 | 295740 | 295376 | 364 | 0.001231 |
| 200^3..220^3 | 275206 | 164985 | 110221 | 110170 | 51 | 0.000463 |
| 220^3..240^3 | 323183 | 194632 | 128551 | 128494 | 57 | 0.000443 |
| 240^3..250^3 | 182390 | 109081 | 73309 | 73279 | 30 | 0.000409 |

## Distancias por janela

| janela | q2 herdado vs proprio | q2 sq vs nao-sq | quad_spf herdado vs proprio | quad_spf sq vs nao-sq |
|---|---:|---:|---:|---:|
| X=200 | 0.965747 | 0.055132 | 0.965747 | 0.967184 |
| 200^3..220^3 | 0.965070 | 0.240556 | 0.965070 | 0.994890 |
| 220^3..240^3 | 0.966504 | 0.278386 | 0.966504 | 0.996724 |
| 240^3..250^3 | 0.966798 | 0.342829 | 0.966798 | 0.998458 |

## Distancias acumuladas

| dominio | herdado vs proprio | Omega=2 sq vs nao-sq |
|---|---:|---:|
| M2310 q2 cofactor | 0.965911 | 0.062020 |
| M2310 quadratico_spf | 0.965911 | 0.967014 |

## Classe 1 em q2 cofactor

| camada | total | classe 1 | share classe 1 | share fora classe 1 |
|---|---:|---:|---:|---:|
| Omega=1 herdado | 1008429 | 1008429 | 1.000000 | 0.000000 |
| Omega=2 proprio | 607821 | 20720 | 0.034089 | 0.965911 |
| Omega=2 squarefree | 607319 | 20702 | 0.034088 | 0.965912 |
| Omega=2 nao-squarefree | 502 | 18 | 0.035857 | 0.964143 |

## Extremos herdado - proprio em q2 cofactor

| grupo | classe | residual | share herdado | share proprio | herdados | proprios |
|---|---:|---:|---:|---:|---:|---:|
| maior | 1 | 0.965911 | 1.000000 | 0.034089 | 1008429 | 20720 |
| maior | 1831 | -0.030692 | 0.000000 | 0.030692 | 0 | 18655 |
| maior | 331 | -0.031407 | 0.000000 | 0.031407 | 0 | 19090 |
| maior | 1681 | -0.031453 | 0.000000 | 0.031453 | 0 | 19118 |
| maior | 709 | -0.031649 | 0.000000 | 0.031649 | 0 | 19237 |
| maior | 751 | -0.032037 | 0.000000 | 0.032037 | 0 | 19473 |
| menor | 1171 | -0.035779 | 0.000000 | 0.035779 | 0 | 21747 |
| menor | 1369 | -0.035292 | 0.000000 | 0.035292 | 0 | 21451 |
| menor | 1549 | -0.034946 | 0.000000 | 0.034946 | 0 | 21241 |
| menor | 991 | -0.034722 | 0.000000 | 0.034722 | 0 | 21105 |
| menor | 841 | -0.034408 | 0.000000 | 0.034408 | 0 | 20914 |
| menor | 2209 | -0.034166 | 0.000000 | 0.034166 | 0 | 20767 |

## Amostra de extremos herdado - proprio em quadratico_spf

| grupo | celula | residual | share herdado | share proprio | herdados | proprios |
|---|---|---:|---:|---:|---:|---:|
| maior | `(2011, 1081)` | 0.002133 | 0.002143 | 0.000010 | 2161 | 6 |
| maior | `(709, 697)` | 0.002127 | 0.002127 | 0.000000 | 2145 | 0 |
| maior | `(1369, 1643)` | 0.002125 | 0.002125 | 0.000000 | 2143 | 0 |
| maior | `(499, 1817)` | 0.002124 | 0.002124 | 0.000000 | 2142 | 0 |
| maior | `(2179, 2047)` | 0.002119 | 0.002119 | 0.000000 | 2137 | 0 |
| menor | `(529, 269)` | -0.000357 | 0.000000 | 0.000357 | 0 | 217 |
| menor | `(709, 251)` | -0.000355 | 0.000000 | 0.000355 | 0 | 216 |
| menor | `(1219, 251)` | -0.000355 | 0.000000 | 0.000355 | 0 | 216 |
| menor | `(1849, 269)` | -0.000355 | 0.000000 | 0.000355 | 0 | 216 |
| menor | `(2269, 241)` | -0.000355 | 0.000000 | 0.000355 | 0 | 216 |

## Conclusao computacional

- A fronteira `Omega=1` contra `Omega=2` continua dominada por `cofactor=1` contra `cofactor!=1`.
- Dentro de `Omega=2`, a divisao `squarefree` contra `nao-squarefree` e pequena em `q2 cofactor` e maior em `quadratico_spf`.
- O fundo squarefree nao explica sozinho a separacao herdado/proprio; a separacao forte vem da geometria do cofactor apos usar `SPF`.
- `quadratico_spf` permanece controle operacional, mas sua leitura correta e composicional.
- Para voltar aos dominios naturais dos primos, `Q2310` continua sendo a base; para camada `zeta(3)`, `q2 cofactor` explica a fronteira.
