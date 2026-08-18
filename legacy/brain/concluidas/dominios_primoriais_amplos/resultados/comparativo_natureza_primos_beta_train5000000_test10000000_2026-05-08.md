# Comparativo Beta — Natureza dos Primos

> Autoria da pesquisa: Guilherme Farias Lima.
> Validação: `../codigos/comparativo_natureza_primos_beta.py`

---

## Escopo

- Treino: `[2, 5000000]`, restrito a candidatos coprimos a `2310`.
- Teste: `[5000001, 10000000]`, restrito a candidatos coprimos a `2310`.
- Label: primo vs composto.
- Características proibidas nesta análise: `SPF`, cofactor ou qualquer informação de fatoração.
- Objetivo: medir quais domínios intrínsecos de `n` revelam melhor a distribuição dos primos.
- Linha-base do treino: `0.335439` em `1038961` candidatos.
- Linha-base do teste: `0.304214` em `1038959` candidatos.

## Células treinadas

| domínio | min total | células com score |
|---|---:|---:|
| M30 roda | 1000 | 8 |
| M30 quadratico | 1000 | 2 |
| M30 cubico | 1000 | 8 |
| M30 assinatura_potencias | 1000 | 8 |
| M30 quadratico_2adico16 | 1000 | 16 |
| M30 cubico_2adico16 | 1000 | 64 |
| M30 giro_casa_16 | 1000 | 128 |
| M210 roda | 250 | 48 |
| M210 quadratico | 250 | 6 |
| M210 cubico | 250 | 16 |
| M210 assinatura_potencias | 250 | 48 |
| M210 quadratico_2adico16 | 250 | 48 |
| M210 cubico_2adico16 | 250 | 128 |
| M210 giro_casa_16 | 250 | 768 |
| M2310 roda | 50 | 480 |
| M2310 quadratico | 50 | 30 |
| M2310 cubico | 50 | 160 |
| M2310 assinatura_potencias | 50 | 480 |
| M2310 quadratico_2adico16 | 50 | 240 |
| M2310 cubico_2adico16 | 50 | 1280 |
| M2310 giro_casa_16 | 50 | 7680 |
| 2adico16 | 1000 | 8 |
| 2adico32 | 1000 | 16 |
| 2adico64 | 1000 | 32 |
| faixa_mod_logica_30x16 | 1000 | 128 |
| faixa_mod_logica_210x16 | 1000 | 768 |

## Resultado individual

| domínio | cobertura | baseline coberta | top 10% | lift top | bottom 10% | lift bottom | spread |
|---|---:|---:|---:|---:|---:|---:|---:|
| 2adico32 | 1.000000 | 0.304214 | 0.304730 | 0.000516 | 0.303966 | -0.000248 | 0.000764 |
| M210 quadratico | 1.000000 | 0.304214 | 0.304460 | 0.000246 | 0.303956 | -0.000258 | 0.000504 |
| M30 cubico_2adico16 | 1.000000 | 0.304214 | 0.304910 | 0.000695 | 0.304431 | 0.000216 | 0.000479 |
| M30 quadratico_2adico16 | 1.000000 | 0.304214 | 0.304011 | -0.000203 | 0.303553 | -0.000661 | 0.000458 |
| 2adico16 | 1.000000 | 0.304214 | 0.304281 | 0.000067 | 0.304120 | -0.000095 | 0.000162 |
| M210 cubico | 1.000000 | 0.304214 | 0.304276 | 0.000062 | 0.304186 | -0.000028 | 0.000090 |
| M30 quadratico | 1.000000 | 0.304214 | 0.304241 | 0.000027 | 0.304187 | -0.000027 | 0.000054 |
| M30 roda | 1.000000 | 0.304214 | 0.303883 | -0.000331 | 0.304397 | 0.000183 | -0.000514 |
| M30 cubico | 1.000000 | 0.304214 | 0.303883 | -0.000331 | 0.304397 | 0.000183 | -0.000514 |
| M30 assinatura_potencias | 1.000000 | 0.304214 | 0.303883 | -0.000331 | 0.304397 | 0.000183 | -0.000514 |
| M30 giro_casa_16 | 1.000000 | 0.304214 | 0.304083 | -0.000131 | 0.304753 | 0.000539 | -0.000670 |
| faixa_mod_logica_30x16 | 1.000000 | 0.304214 | 0.304083 | -0.000131 | 0.304753 | 0.000539 | -0.000670 |
| M210 quadratico_2adico16 | 1.000000 | 0.304214 | 0.304014 | -0.000200 | 0.304739 | 0.000524 | -0.000725 |
| M210 roda | 1.000000 | 0.304214 | 0.303663 | -0.000551 | 0.304673 | 0.000459 | -0.001010 |
| M210 assinatura_potencias | 1.000000 | 0.304214 | 0.303663 | -0.000551 | 0.304673 | 0.000459 | -0.001010 |
| 2adico64 | 1.000000 | 0.304214 | 0.303954 | -0.000260 | 0.305203 | 0.000988 | -0.001249 |
| M210 cubico_2adico16 | 1.000000 | 0.304214 | 0.302566 | -0.001648 | 0.304066 | -0.000148 | -0.001501 |
| M2310 quadratico | 1.000000 | 0.304214 | 0.304102 | -0.000112 | 0.305703 | 0.001489 | -0.001601 |
| M210 giro_casa_16 | 1.000000 | 0.304214 | 0.302077 | -0.002137 | 0.304194 | -0.000020 | -0.002117 |
| faixa_mod_logica_210x16 | 1.000000 | 0.304214 | 0.302077 | -0.002137 | 0.304194 | -0.000020 | -0.002117 |
| M2310 quadratico_2adico16 | 1.000000 | 0.304214 | 0.303006 | -0.001208 | 0.305179 | 0.000965 | -0.002173 |
| M2310 cubico | 1.000000 | 0.304214 | 0.301230 | -0.002984 | 0.305309 | 0.001095 | -0.004079 |
| M2310 roda | 1.000000 | 0.304214 | 0.302681 | -0.001534 | 0.307156 | 0.002941 | -0.004475 |
| M2310 assinatura_potencias | 1.000000 | 0.304214 | 0.302681 | -0.001534 | 0.307156 | 0.002941 | -0.004475 |
| M2310 cubico_2adico16 | 1.000000 | 0.304214 | 0.302029 | -0.002185 | 0.306717 | 0.002502 | -0.004688 |
| M2310 giro_casa_16 | 1.000000 | 0.304214 | 0.299241 | -0.004973 | 0.309924 | 0.005710 | -0.010683 |

## Combinações intrínsecas

| combinação | cobertura | baseline coberta | top 10% | lift top | bottom 10% | lift bottom | spread |
|---|---:|---:|---:|---:|---:|---:|---:|
| todos os domínios intrínsecos | 1.000000 | 0.304214 | 0.299634 | -0.004580 | 0.310058 | 0.005843 | -0.010424 |
| seleção M210 intrínseca | 1.000000 | 0.304214 | 0.302095 | -0.002119 | 0.304003 | -0.000211 | -0.001908 |

## Histograma de scores disponíveis

| quantidade de domínios com score | candidatos no teste |
|---:|---:|
| 26 | 1038959 |

## Leitura

- Se os spreads forem pequenos, os domínios modulares intrínsecos estão revelando simetria/equidistribuição, não um seletor forte de primalidade.
- Um domínio que usa SPF pode separar compostos, mas não deve ser confundido com domínio intrínseco dos primos.
- Se extensões 2-ádicas ou Giro × Casa superarem potência pura, a geometria relevante pode estar em refinamentos do giro e não apenas em `r^a mod M`.
- O melhor domínio para a natureza dos primos deve explicar primos sem consultar fatoração dos compostos.

## Próxima ação

Comparar estes spreads com os domínios SPF já medidos e separar formalmente `domínios de primalidade` de `domínios de composição`.
