---
id: CCL-comparativo-cubica-propria-dominios-max10000000-20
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/comparativo_cubica_propria_dominios_MAX10000000_2026-05-08.md`
> - **digest da origem:** `5ab08ad832bda758…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: comparar_cubica_propria_dominios.py

---
# Comparativo da Camada Propria zeta(3) por Dominios

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/comparar_cubica_propria_dominios.py`

---

## Pergunta

Dentro da bolha cubica `X^3`, qual dominio separa melhor a camada propria `Omega=2` dos primos herdados `Omega=1`?

- Topo maximo analisado: `10000000`

## Resultado

| X | M | dominio | baseline propria | cobertura | celulas | top 10% | bottom 10% | spread 10% | spread total | observacao |
|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---|
| 47 | 30 | cubico_spf | 0.313575 | 1.000000 | 64 | 1.000000 | 0.038664 | 0.961336 | 0.962133 | geometrico/familia |
| 47 | 30 | produto | 0.313575 | 1.000000 | 64 | 1.000000 | 0.038664 | 0.961336 | 0.962133 | diagnostico fatorado |
| 47 | 30 | quadratico_spf | 0.313575 | 1.000000 | 16 | 1.000000 | 0.144330 | 0.855670 | 0.855670 | geometrico/familia |
| 47 | 30 | cubico_classe | 0.313575 | 1.000000 | 8 | 0.319090 | 0.310421 | 0.008669 | 0.008669 | geometrico/familia |
| 47 | 30 | quadratico_classe | 0.313575 | 1.000000 | 2 | 0.315804 | 0.311348 | 0.004456 | 0.004456 | geometrico/familia |
| 47 | 210 | quadratico_spf | 0.313575 | 0.972962 | 187 | 1.000000 | 0.000000 | 1.000000 | 1.000000 | geometrico/familia |
| 47 | 210 | cubico_spf | 0.313575 | 0.866195 | 215 | 1.000000 | 0.000000 | 1.000000 | 1.000000 | geometrico/familia |
| 47 | 210 | produto | 0.313575 | 0.898433 | 733 | 1.000000 | 0.000000 | 1.000000 | 1.000000 | diagnostico fatorado |
| 47 | 210 | cubico_classe | 0.313575 | 1.000000 | 16 | 0.327022 | 0.304204 | 0.022819 | 0.027319 | geometrico/familia |
| 47 | 210 | quadratico_classe | 0.313575 | 1.000000 | 6 | 0.318447 | 0.309929 | 0.008518 | 0.008518 | geometrico/familia |
| 47 | 2310 | quadratico_spf | 0.313575 | 0.950776 | 1189 | 1.000000 | 0.000000 | 1.000000 | 1.000000 | geometrico/familia |
| 47 | 2310 | cubico_spf | 0.313575 | 0.715682 | 600 | 0.390856 | 0.000000 | 0.390856 | 1.000000 | geometrico/familia |
| 47 | 2310 | cubico_classe | 0.313575 | 1.000000 | 160 | 0.377286 | 0.252982 | 0.124304 | 0.174901 | geometrico/familia |
| 47 | 2310 | quadratico_classe | 0.313575 | 1.000000 | 30 | 0.330054 | 0.294888 | 0.035167 | 0.037685 | geometrico/familia |
| 47 | 2310 | produto | 0.313575 | 0.686425 | 480 | 0.000000 | 0.000000 | 0.000000 | 0.000000 | diagnostico fatorado |
| 100 | 30 | cubico_spf | 0.350169 | 1.000000 | 64 | 1.000000 | 0.055381 | 0.944619 | 0.944621 | geometrico/familia |
| 100 | 30 | produto | 0.350169 | 1.000000 | 64 | 1.000000 | 0.055381 | 0.944619 | 0.944621 | diagnostico fatorado |
| 100 | 30 | quadratico_spf | 0.350169 | 1.000000 | 16 | 1.000000 | 0.192472 | 0.807528 | 0.807528 | geometrico/familia |
| 100 | 30 | cubico_classe | 0.350169 | 1.000000 | 8 | 0.351878 | 0.348586 | 0.003291 | 0.003291 | geometrico/familia |
| 100 | 30 | quadratico_classe | 0.350169 | 1.000000 | 2 | 0.350821 | 0.349516 | 0.001306 | 0.001306 | geometrico/familia |
| 100 | 210 | produto | 0.350169 | 0.999992 | 2303 | 1.000000 | 0.003379 | 0.996621 | 0.997558 | diagnostico fatorado |
| 100 | 210 | cubico_spf | 0.350169 | 1.000000 | 768 | 1.000000 | 0.012649 | 0.987351 | 0.990303 | geometrico/familia |
| 100 | 210 | quadratico_spf | 0.350169 | 1.000000 | 288 | 1.000000 | 0.030765 | 0.969235 | 0.974940 | geometrico/familia |
| 100 | 210 | cubico_classe | 0.350169 | 1.000000 | 16 | 0.353569 | 0.347119 | 0.006450 | 0.007357 | geometrico/familia |
| 100 | 210 | quadratico_classe | 0.350169 | 1.000000 | 6 | 0.351214 | 0.349314 | 0.001900 | 0.001900 | geometrico/familia |
| 100 | 2310 | quadratico_spf | 0.350169 | 0.991081 | 3629 | 1.000000 | 0.000000 | 1.000000 | 1.000000 | geometrico/familia |
| 100 | 2310 | cubico_spf | 0.350169 | 0.887238 | 6841 | 1.000000 | 0.000000 | 1.000000 | 1.000000 | geometrico/familia |
| 100 | 2310 | produto | 0.350169 | 0.810747 | 8904 | 1.000000 | 0.000000 | 1.000000 | 1.000000 | diagnostico fatorado |
| 100 | 2310 | cubico_classe | 0.350169 | 1.000000 | 160 | 0.369261 | 0.332139 | 0.037122 | 0.057110 | geometrico/familia |
| 100 | 2310 | quadratico_classe | 0.350169 | 1.000000 | 30 | 0.357326 | 0.344396 | 0.012930 | 0.013669 | geometrico/familia |
| 200 | 30 | cubico_spf | 0.353980 | 1.000000 | 64 | 1.000000 | 0.057858 | 0.942142 | 0.942931 | geometrico/familia |
| 200 | 30 | produto | 0.353980 | 1.000000 | 64 | 1.000000 | 0.057858 | 0.942142 | 0.942931 | diagnostico fatorado |
| 200 | 30 | quadratico_spf | 0.353980 | 1.000000 | 16 | 1.000000 | 0.197131 | 0.802869 | 0.802869 | geometrico/familia |
| 200 | 30 | cubico_classe | 0.353980 | 1.000000 | 8 | 0.354691 | 0.353491 | 0.001200 | 0.001200 | geometrico/familia |
| 200 | 30 | quadratico_classe | 0.353980 | 1.000000 | 2 | 0.354226 | 0.353734 | 0.000491 | 0.000491 | geometrico/familia |
| 200 | 210 | produto | 0.353980 | 1.000000 | 2304 | 1.000000 | 0.006132 | 0.993868 | 0.996344 | diagnostico fatorado |
| 200 | 210 | cubico_spf | 0.353980 | 1.000000 | 768 | 1.000000 | 0.018551 | 0.981449 | 0.988585 | geometrico/familia |
| 200 | 210 | quadratico_spf | 0.353980 | 1.000000 | 288 | 1.000000 | 0.051255 | 0.948745 | 0.967859 | geometrico/familia |
| 200 | 210 | cubico_classe | 0.353980 | 1.000000 | 16 | 0.356227 | 0.352947 | 0.003280 | 0.003480 | geometrico/familia |
| 200 | 210 | quadratico_classe | 0.353980 | 1.000000 | 6 | 0.354347 | 0.353615 | 0.000732 | 0.000732 | geometrico/familia |
| 200 | 2310 | quadratico_spf | 0.353980 | 0.999446 | 9712 | 1.000000 | 0.000000 | 1.000000 | 1.000000 | geometrico/familia |
| 200 | 2310 | cubico_spf | 0.353980 | 0.972879 | 33653 | 1.000000 | 0.000000 | 1.000000 | 1.000000 | geometrico/familia |
| 200 | 2310 | produto | 0.353980 | 0.942253 | 69123 | 1.000000 | 0.000000 | 1.000000 | 1.000000 | diagnostico fatorado |
| 200 | 2310 | cubico_classe | 0.353980 | 1.000000 | 160 | 0.360876 | 0.347969 | 0.012907 | 0.017904 | geometrico/familia |
| 200 | 2310 | quadratico_classe | 0.353980 | 1.000000 | 30 | 0.355404 | 0.352320 | 0.003083 | 0.003455 | geometrico/familia |

## Melhor dominio geometrico por bolha

| X | M | melhor sem produto | spread 10% | top 10% | bottom 10% |
|---:|---:|---|---:|---:|---:|
| 47 | 30 | cubico_spf | 0.961336 | 1.000000 | 0.038664 |
| 47 | 210 | quadratico_spf | 1.000000 | 1.000000 | 0.000000 |
| 47 | 2310 | quadratico_spf | 1.000000 | 1.000000 | 0.000000 |
| 100 | 30 | cubico_spf | 0.944619 | 1.000000 | 0.055381 |
| 100 | 210 | cubico_spf | 0.987351 | 1.000000 | 0.012649 |
| 100 | 2310 | quadratico_spf | 1.000000 | 1.000000 | 0.000000 |
| 200 | 30 | cubico_spf | 0.942142 | 1.000000 | 0.057858 |
| 200 | 210 | cubico_spf | 0.981449 | 1.000000 | 0.018551 |
| 200 | 2310 | quadratico_spf | 1.000000 | 1.000000 | 0.000000 |

## Leitura

- `produto` aparece como limite superior porque usa cofactor; para primos herdados o cofactor e `1`.
- Entre dominios sem esse atalho, os dominios com `SPF` separam melhor que classes puras.
- A classe cubica pura mede a geometria da bolha, mas separa pouco a camada propria quando comparada com dominios condicionados por fator.
- Esta validacao reforca a taxonomia: `cubica_propria` e a camada correta de `zeta(3)`, mas o melhor revelador pratico dos semiprimos pode ser um dominio misto com `SPF`.

## Proxima acao

Rodar uma versao k-fold entre bolhas `X` diferentes para testar estabilidade dos vencedores geometricos sem usar o dominio `produto` como atalho.
