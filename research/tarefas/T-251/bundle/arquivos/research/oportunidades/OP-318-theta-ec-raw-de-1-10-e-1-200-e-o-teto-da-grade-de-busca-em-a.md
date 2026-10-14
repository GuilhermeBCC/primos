---
id: OP-318
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: T-087
papel_alvo: montador-contexto
criado_em: 2026-08-21
atualizado_em: 2026-08-24
---

# OP-318 — theta_EC RAW de 1.10 e 1.200 e o teto da grade de busca em alpha, nao um minimo medido: os dois valores sao bit-identicos em 10^6 e 10^9, escalas cujos dados nao tem nada em comum

## Oportunidade

Os valores `theta_EC` RAW que o corpus legado publica como medicao — `1.10` para
`m2_ec_fast.cpp` e `1.200` para `m2_ec_logdetrend.cpp` — sao o ultimo ponto da grade de
busca em `alpha` de cada programa, e nao um minimo interior: nenhum dos dois mede a serie.

## Por que vale

Medido em `T-087` a 10^9 e reconferido pelo `revisor-critico` a 10^6, recompilando os
mesmos fontes congelados (`m2_ec_fast.cpp` sha256 `4a367ad3...`, `m2_ec_logdetrend.cpp`
sha256 `bcedb551...`) com `MAX_P` como unica linha alterada:

| escala | S2 total | RAW fast | RAW logdetrend |
|---|---|---|---|
| 10^6 | `10089.40` | `1.1000` (CV `0.9442`) | `1.2000` (CV `0.6825`) |
| 10^9 | `6433402.87` | `1.1000` (CV `1.6210`) | `1.2000` (CV `1.3723`) |

As duas escalas nao tem um unico dado em comum na soma (`10089.40` x `6433402.87`,
78.498 x 50.847.534 primos) e mesmo assim o `theta` RAW e **bit-identico nas quatro
casas impressas**. A conta fecha: `m2_ec_fast.cpp:272` varre `alpha = -0.2 + 0.8*t/2999`
com `t < 3000`, cujo ultimo ponto e `0.6000`, e `theta = alpha + 0.5 = 1.1000`;
`m2_ec_logdetrend.cpp:262` varre `alpha = -0.3 + 1.0*ti/3999` com `ti < 4000`, ultimo
ponto `0.7000`, `theta = 1.2000`. O minimizador para na borda, e o numero publicado e o
teto da grade.

Ganho: quatro passagens do legado usam esses valores como linha de base —
`resultados_m2_ec_2026-05-14.md:8`, `resultados_m2_ec_2026-05-16.md:41,47`,
`LOG_PESQUISA.md:36` e `resultados_m2_ec_logdetrend_2026-05-17.md:10` ("o detrending
baixou theta de 1.10 para 0.894", "RAW 1.200 | Drift domina completamente"). Uma linha de
base que e artefato de configuracao nao mede reducao nenhuma, e a diferenca `1.10` x
`1.200` entre os dois programas nao vem dos dados: vem so de as grades terem tetos
diferentes (as duas corridas de 10^9 concordam em `S2=6433402.87` e `mu=0.12652340` ate o
ultimo digito impresso).

O que se perde ao nao registrar: qualquer bundle futuro sobre `m2_ec_*.cpp` volta a
entregar `1.10` e `1.200` como se fossem medicoes, e a proxima comparacao repete o erro.

Nao afeta o `theta` detrendado (`0.8938` / `0.8934` a 10^9; `0.9157` / `0.9149` a 10^6),
que para em minimo interior nos dois programas e nas duas escalas.

## Custo estimado

Baixo para registrar (marcar as quatro passagens). A quantificacao — qual e o `theta` RAW
de verdade — e `T-089`, ja na fila, e o teste decisivo roda em segundos a 10^6.

## Criterio de morte

Morre se, alargada a grade de busca em `alpha`, os dois programas devolverem `theta` RAW
igual aos valores historicos (`1.100` e `1.200`) ate a terceira casa: entao os minimos ja
eram interiores, a coincidencia com o teto e casual, e nao ha artefato a corrigir.

## Busca de duplicata

Buscado `RAW`, `grade`, `theta_EC` e `m2_ec` na fila de oportunidades. `OP-288` toca o
mesmo diretorio (`m2_ec_detrended.cpp:79-89`, caminhos de falha de `compute_ap`), e e
outro defeito: la o problema e codominio de `a_p`, aqui e saturacao do minimizador em
`alpha`. Nenhuma oportunidade aberta mede a grade de busca.

## Decisão

**Recusada em 2026-08-24 pelo planejador, por duplicata de `OP-198`.** `OP-324` conferiu que
as duas oportunidades medem o mesmo `theta_RAW = 1.200`, no mesmo arquivo e nas mesmas linhas
de `find_theta`, com o mesmo criterio de morte. `OP-198` e o registro anterior e canonico.
