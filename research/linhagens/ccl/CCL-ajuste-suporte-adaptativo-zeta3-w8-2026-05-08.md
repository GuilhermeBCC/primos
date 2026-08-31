---
id: CCL-ajuste-suporte-adaptativo-zeta3-w8-2026-05-08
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/ajuste_suporte_adaptativo_zeta3_W8_2026-05-08.md`
> - **digest da origem:** `afb0c4a9f0d64409…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: ajuste_suporte_adaptativo_zeta3.py

---
# Ajuste de Suporte Adaptativo zeta(3)

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/ajuste_suporte_adaptativo_zeta3.py`

---

## Escopo

- Bolha fixa: `X=200`, topo `8.000.000`.
- Positivo: `Omega=2`, camada propria de `zeta(3)`.
- Negativo: `Omega=1`, camada herdada de `zeta(2)`.
- Score robusto: `media_spread * max(min_spread,0) * cobertura_media`.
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

## Melhor ajuste por dominio

| dominio | min_total | media spread | min spread | cobertura media | celulas medias | score robusto |
|---|---:|---:|---:|---:|---:|---:|
| M2310 quadratico_spf | 3 | 0.998401 | 0.996389 | 0.960606 | 6581.9 | 0.955607 |
| M210 cubico_spf | 10 | 0.978960 | 0.975945 | 0.998468 | 760.3 | 0.953947 |
| M210 quadratico_spf | 10 | 0.941802 | 0.933078 | 1.000000 | 288.0 | 0.878775 |

## Sweep completo

| dominio | min_total | media spread | min spread | cobertura media | celulas medias | score robusto |
|---|---:|---:|---:|---:|---:|---:|
| M210 cubico_spf | 10 | 0.978960 | 0.975945 | 0.998468 | 760.3 | 0.953947 |
| M210 cubico_spf | 20 | 0.978992 | 0.975945 | 0.993343 | 741.6 | 0.949082 |
| M210 cubico_spf | 50 | 0.958927 | 0.843382 | 0.958349 | 653.9 | 0.775057 |
| M210 cubico_spf | 100 | 0.842418 | 0.026548 | 0.908612 | 538.9 | 0.020321 |
| M210 cubico_spf | 200 | 0.653269 | 0.026548 | 0.813736 | 335.1 | 0.014113 |
| M210 cubico_spf | 500 | 0.090968 | 0.026548 | 0.655652 | 53.7 | 0.001583 |
| M210 cubico_spf | 1000 | 0.029662 | 0.026548 | 0.651396 | 48.0 | 0.000513 |
| M210 quadratico_spf | 10 | 0.941802 | 0.933078 | 1.000000 | 288.0 | 0.878775 |
| M210 quadratico_spf | 20 | 0.941819 | 0.933078 | 0.998984 | 286.0 | 0.877899 |
| M210 quadratico_spf | 50 | 0.941878 | 0.933078 | 0.995424 | 280.9 | 0.874825 |
| M210 quadratico_spf | 100 | 0.942184 | 0.933078 | 0.977191 | 262.0 | 0.859079 |
| M210 quadratico_spf | 200 | 0.815356 | 0.072662 | 0.941679 | 231.7 | 0.055790 |
| M210 quadratico_spf | 500 | 0.647314 | 0.072662 | 0.842127 | 149.1 | 0.039609 |
| M210 quadratico_spf | 1000 | 0.326095 | 0.065984 | 0.723071 | 65.7 | 0.015558 |
| M2310 quadratico_spf | 3 | 0.998401 | 0.996389 | 0.960606 | 6581.9 | 0.955607 |
| M2310 quadratico_spf | 5 | 0.998401 | 0.996389 | 0.940584 | 5882.6 | 0.935689 |
| M2310 quadratico_spf | 10 | 0.998401 | 0.996389 | 0.894446 | 4501.3 | 0.889791 |
| M2310 quadratico_spf | 20 | 0.888103 | 0.225731 | 0.819086 | 2832.7 | 0.164204 |
| M2310 quadratico_spf | 50 | 0.622554 | 0.071705 | 0.705863 | 1065.1 | 0.031510 |
| M2310 quadratico_spf | 100 | 0.147004 | 0.067983 | 0.647491 | 516.3 | 0.006471 |
| M2310 quadratico_spf | 200 | 0.059257 | 0.000000 | 0.544671 | 411.4 | 0.000000 |
| M2310 quadratico_spf | 500 | 0.044257 | 0.000000 | 0.360068 | 275.6 | 0.000000 |

## Conclusao

O melhor ajuste global pelo score robusto foi `M2310 quadratico_spf` com `min_total=3`.

A decisao deve considerar:

- score robusto alto;
- min spread positivo e alto;
- cobertura media alta;
- numero de celulas suficiente para nao virar memorizaçao local.
