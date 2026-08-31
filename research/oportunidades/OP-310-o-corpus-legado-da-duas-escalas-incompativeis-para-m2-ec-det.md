---
id: OP-310
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-085 (proposta 2, confirmada por agente-3)
papel_alvo: agente-cientifico
criado_em: 2026-08-20
atualizado_em: 2026-08-31
---

# OP-310 — o corpus legado da duas escalas incompativeis para m2_ec_detrended.cpp: LOG_PESQUISA.md:34 diz 10M primos e resultados_m2_ec_2026-05-14.md:54 diz 664K primos, fator ~15, e e a unica atribuicao de numero que :67 recebe

## Oportunidade

As duas unicas fontes que dao numero a `m2_ec_detrended.cpp` discordam da escala:
`LOG_PESQUISA.md:34` diz "10M primos" com `theta_EC ~ 0.96`, e
`resultados_m2_ec_2026-05-14.md:54` diz "26s, 664K primos" — fator ~15 entre as duas. `:67` de
`resultados_m2_ec_2026-05-16.md` e o unico dos quatro itens da lista de `## Arquivos Tecnicos`
cujo numero nao existe dentro do proprio documento base, entao a atribuicao dele depende de
qual das duas fontes externas se acredita.

## Por que vale

Fecha a unica atribuicao de numero que a leitura de corpus concede a `:67`. Ao nao fazer, `:67`
fica com proveniencia que muda conforme o documento consultado, e qualquer tarefa que dependa
da escala de `m2_ec_detrended.cpp` herda a ambiguidade.

## Custo estimado

Baixo. Tres arquivos ja congelados no bundle de `T-085`, mais o fonte. Nao exige execucao dos
binarios.

## Critério de morte

Morre se as duas linhas descreverem runs declaradamente diferentes (data, tempo de run ou teto
de `p` distintos e nomeados), porque duas escalas de dois runs nao sao divergencia. Morre
tambem se qualquer uma das duas linhas deixar de citar `m2_ec_detrended.cpp`. Morre ainda se
`theta_EC ~ 0.96` aparecer associado a `664K` em alguma linha do corpus, o que faria as duas
fontes concordarem na quantidade e discordarem so na escala declarada.

## Busca de duplicata

Buscado em `research/oportunidades/` por `664K`, `664579`, `LOG_PESQUISA` e
`m2_ec_detrended`. **`OP-293` cita as mesmas tres linhas** (`05-14:10`, `05-14:54`,
`LOG_PESQUISA:34`), mas mede outra coisa: la o objeto e o escopo do criterio de morte de
`T-084` — a clausula de `664579` nao pode disparar no documento que ela nomeia. Aqui o objeto e
a **discordancia entre as duas fontes**, que sobrevive a `OP-293` inteira. `OP-288` e sobre o
codominio de `compute_ap` dentro do fonte.

Datum medido por `agente-3` ao conferir esta proposta, e que a tarefa derivada nao deve
herdar sem reconferir: o fonte congelado `m2_ec_detrended.cpp` declara `escala 10M` em `L1` e
`const int MAX_P = 10000000` em `L98`. Isso e compativel com "10M" ser o teto do programa e
"664K primos" ser `pi(10^6)`, de um run anterior — **compativel, nao medido**: nenhum dos dois
binarios foi executado.

## Decisão

**Encerrada em 2026-08-31 como absorvida por `OP-325`, no mesmo lote de `OP-309`.** O crivo
publicado por `T-088` confirma `π(10⁶)=78498`, `π(10⁷)=664579` e o fonte fixa
`MAX_P=10⁷`. Portanto `10M` e `664K` são teto e contagem da mesma execução, não duas escalas
nem dois runs. `RES-T-085` §5.2 passou a declarar essa distinção e a origem regenerável.

A regressão focada do lote passou. Digests: `RES-T-085` `09c807e598df` e `RES-T-088`
`0502cef31891`.
