---
id: CCL-fibras-quadraticas-tipos-n1000000-2026-05-08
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/fibras_quadraticas_tipos_N1000000_2026-05-08.md`
> - **digest da origem:** `51688e9864c5aff4…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: analise_fibras_quadraticas.py

---
# Análise das Fibras Quadráticas por Tipo

> Autoria da pesquisa: Guilherme Farias Lima.
> Script: `../codigos/analise_fibras_quadraticas.py`

---

## Escopo

- Limite analisado: `1000000`
- Módulos: `30, 210, 2310`
- Tipos separados: primos, semiprimos e compostos com 3+ fatores primos, contando multiplicidade.

---

## Resumo

| M | classes quadráticas | fibras | primos viés | semiprimos viés | 3+ fatores viés | share semiprimo min/max/spread |
|---:|---:|---|---:|---:|---:|---|
| 30 | 2 | [(4, 2)] | 1.0019 | 1.0020 | 1.0015 | 0.6472/0.6480/0.0008 |
| 210 | 6 | [(8, 6)] | 1.0027 | 1.0042 | 1.0065 | 0.7228/0.7249/0.0021 |
| 2310 | 30 | [(16, 30)] | 1.0244 | 1.0314 | 1.0490 | 0.7652/0.7791/0.0138 |

## M = 30

### Distribuição por tipo

| tipo | total | min | max | viés max/min | qui-quadrado uniforme | classes mais ocupadas |
|---|---:|---:|---:|---:|---:|---|
| prime | 78495 | 39210 | 39285 | 1.0019 | 0.0717 | [(19, 39285), (1, 39210)] |
| semiprime | 121851 | 60864 | 60987 | 1.0020 | 0.1242 | [(1, 60987), (19, 60864)] |
| composite_3plus | 66319 | 33135 | 33184 | 1.0015 | 0.0362 | [(19, 33184), (1, 33135)] |
| all_composite | 188170 | 94048 | 94122 | 1.0008 | 0.0291 | [(1, 94122), (19, 94048)] |

### Share de semiprimos dentro dos compostos

- Menores shares: `[(19, 0.6471588975842123), (1, 0.6479569069930515)]`
- Maiores shares: `[(1, 0.6479569069930515), (19, 0.6471588975842123)]`

### Histograma de quantidade de fatores dos compostos

`[(2, 121851), (3, 55207), (4, 10160), (5, 907), (6, 44), (7, 1)]`

## M = 210

### Distribuição por tipo

| tipo | total | min | max | viés max/min | qui-quadrado uniforme | classes mais ocupadas |
|---|---:|---:|---:|---:|---:|---|
| prime | 78494 | 13065 | 13100 | 1.0027 | 0.0814 | [(109, 13100), (79, 13096), (169, 13088), (121, 13077), (151, 13068), (1, 13065)] |
| semiprime | 108602 | 18066 | 18142 | 1.0042 | 0.1726 | [(151, 18142), (1, 18110), (121, 18098), (79, 18094), (169, 18092), (109, 18066)] |
| composite_3plus | 41474 | 6885 | 6930 | 1.0065 | 0.1770 | [(109, 6930), (121, 6920), (1, 6919), (169, 6915), (79, 6905), (151, 6885)] |
| all_composite | 150076 | 24996 | 25029 | 1.0013 | 0.0399 | [(1, 25029), (151, 25027), (121, 25018), (169, 25007), (79, 24999), (109, 24996)] |

### Share de semiprimos dentro dos compostos

- Menores shares: `[(109, 0.7227556409025444), (121, 0.7233991526101207), (169, 0.7234774263206302), (1, 0.7235606696232371), (79, 0.7237889515580623), (151, 0.7248971111199904)]`
- Maiores shares: `[(151, 0.7248971111199904), (79, 0.7237889515580623), (1, 0.7235606696232371), (169, 0.7234774263206302), (121, 0.7233991526101207), (109, 0.7227556409025444)]`

### Histograma de quantidade de fatores dos compostos

`[(2, 108602), (3, 37478), (4, 3892), (5, 104)]`

## M = 2310

### Distribuição por tipo

| tipo | total | min | max | viés max/min | qui-quadrado uniforme | classes mais ocupadas |
|---|---:|---:|---:|---:|---:|---|
| prime | 78493 | 2582 | 2645 | 1.0244 | 3.6222 | [(289, 2645), (379, 2643), (1549, 2640), (169, 2639), (961, 2639), (841, 2636), (2179, 2634), (1, 2633)] |
| semiprime | 99812 | 3282 | 3385 | 1.0314 | 6.3419 | [(631, 3385), (709, 3367), (1681, 3365), (331, 3361), (499, 3361), (1849, 3354), (1219, 3347), (1171, 3346)] |
| composite_3plus | 29486 | 960 | 1007 | 1.0490 | 3.6805 | [(841, 1007), (2011, 999), (1, 997), (529, 996), (1549, 994), (1369, 993), (169, 993), (949, 991)] |
| all_composite | 129298 | 4280 | 4345 | 1.0152 | 2.2288 | [(631, 4345), (499, 4340), (709, 4336), (331, 4334), (1849, 4332), (1681, 4329), (1219, 4328), (1831, 4323)] |

### Share de semiprimos dentro dos compostos

- Menores shares: `[(841, 0.7652133364420611), (2011, 0.7675663099115868), (1, 0.7677614721639879), (1549, 0.768136225798927), (169, 0.7683154456369575), (529, 0.7686411149825784), (289, 0.7689252336448598), (1369, 0.7690160502442428)]`
- Maiores shares: `[(631, 0.7790563866513234), (1681, 0.7773157773157773), (709, 0.7765221402214022), (331, 0.7754960775265344), (1171, 0.7754345307068367), (1159, 0.7748666821238117), (361, 0.7748436414176512), (499, 0.7744239631336406)]`

### Histograma de quantidade de fatores dos compostos

`[(2, 99812), (3, 27726), (4, 1747), (5, 13)]`

## Leituras iniciais

- Se o viés de semiprimos for maior que o viés de primos na mesma fibra, o quadrático pode ser útil para fatoração.
- Se o share de semiprimos varia pouco entre fibras, a elevação quadrática comprime mas não separa semiprimos.
- Se o share varia muito em módulos maiores, as fibras podem virar regiões especiais para busca de fatores.

## Próximos passos

1. Repetir em `N=10_000_000` para estabilidade.
2. Cruzar fibra quadrática com portal de produto `(SPF mod M, cofactor mod M)`.
3. Medir classes quadráticas de semiprimos reais gerados por pares de primos controlados.
