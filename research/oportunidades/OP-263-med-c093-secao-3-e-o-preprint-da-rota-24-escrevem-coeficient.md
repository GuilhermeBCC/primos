---
id: OP-263
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-059 secao 6.1 (parecer RC-T-059, proposta 1 do executor)
criado_em: 2026-08-20
medido_em:
  - AGENTS.md@8981c1de132b
  - research/evidencias/externas/MED-C093-omega-central-2ln2.md@410aa05a5bf8
atualizado_em: 2026-08-31
---

# OP-263 — MED-C093 secao 3 e o preprint da Rota 24 escrevem coeficientes diferentes de pi(sqrt 2n) no mesmo modelo de n finito, e nenhum dos dois registra o outro

## Oportunidade

Dois documentos vivos escrevem o mesmo modelo de `n` finito para `Omega(C(2n,n))` com
coeficientes diferentes de `pi(sqrt 2n)` — `2-2ln2 = 0,613706` num, `1` no outro — e nenhum
dos dois registra a existencia do outro.

## Por que vale

**Medido em T-059 secao 6.1 e reconferido pelo revisor.**

- `24_Rota_..._Preprint.md` linha 195 e `paper_kummercarries.tex` linha 395:
  `Omega = pi(2n) - (2-2ln2)pi(n) + (2-2ln2)pi(sqrt 2n) + E(n)`;
- `research/evidencias/externas/MED-C093-omega-central-2ln2.md` secao 3, multiplicado por
  `pi(n)`: `pi(2n) - (2-2ln2)pi(n) + 1*pi(sqrt 2n)`.

A origem e que o preprint aplica `(2ln2-1)` a `(pi(n) - pi(sqrt 2n))` e a MED aplica a
`pi(n)` inteiro. A diferenca vale exatamente `(2ln2-1)*pi(sqrt 2n)`; em `n=1e8`, com
`pi(sqrt 2n) = 1663`, isso da **642,4**, ou `1,115e-4` em unidades de `pi(n)`. Recomputado
independentemente no parecer: `0,386294 * 1663 = 642,4`, e os dois modelos avaliados dao
`1,3095` e `1,3094` contra `Omega/pi(n) = 1,31559` medido.

**Nao move conclusao nenhuma**: o que separa qualquer um dos dois do modelo `3/2` e `0,1076`,
mil vezes maior, e a discriminacao `2ln2` x `3/2` sobrevive as duas grafias. E a mesma
assinatura formal de `divergencia-nao-comparada` que `OP-119` nomeou para o par `3/2` x
`2ln2`.

O que se perde ao nao fazer: a proxima tarefa que reusar `MED-C093` secao 3 como modelo herda
a discrepancia sem saber, e quem comparar com o preprint remede do zero.

## Custo estimado

Baixo. E uma nota de divergencia em cada um dos dois documentos dizendo qual coeficiente cada
um usa e por que, mais a escolha de qual e a forma canonica. O que a encarece e que
`paper_kummercarries.tex` e superficie publicavel e `MED-C093` e entidade certificada: mexer
em qualquer um dos dois passa pela barra de `AGENTS.md` secao 2.5.

## Critério de morte

A tarefa derivada falha se terminar sem decidir qual das duas grafias e a canonica — isto e,
se produzir nota em apenas um dos dois documentos, deixando o outro sem apontar para ela, que
e exatamente o estado atual em que a divergencia nao esta comparada.

## Busca de duplicata

Buscado em 2026-08-20 pelo executor sobre a lista de 28 oportunidades servida na ordem, e
pelo revisor sobre `research/oportunidades/*.md` inteira. `OP-119` e a vizinha e trata do par
`3/2` x `2ln2` — **grandeza diferente** (o valor limite, nao o coeficiente do termo de
correcao). `OP-144` mede `Omega_small` contra `pi(sqrt 2n)`, tambem outra grandeza. Nao
encontrei duplicata.

## Decisão

**Aceita em 2026-08-31, bloqueada pela barra de `AGENTS.md` §2.5.** Conferi:
`research/evidencias/externas/MED-C093-omega-central-2ln2.md:81` continua com o modelo
`π(2n)/π(n) − 1 + (2ln2−1) + π(√2n)/π(n)` (coeficiente `1` no termo de `π(√2n)`), divergindo
do preprint da Rota 24, que usa `(2−2ln2)`. `MED-C093` é entidade certificada; a própria
oportunidade já diz "mexer em qualquer um dos dois passa pela barra de `AGENTS.md` secao
2.5" — e essa barra vale mesmo para *adição* de nota de divergência, não só promoção ou
retratação ("Nada entra na superfície canônica — adição, promoção ou retratação — sem as
quatro condições simultaneamente", `AGENTS.md` §2.5). As quatro condições exigem parecer de
mérito de um `revisor-critico` distinto do executor e conformidade de um `revisor-integrador`
distinto dos dois — três atores que este lote de execução solo não tem. O outro lado do par,
`paper_kummercarries.tex`, é ainda mais restrito: vive em `artigos/_outros-do-legado/`, é
superfície publicável, e originalidade final/publicação é decisão do dono
(`research/governanca/protocolos/escalada-ao-dono.md` §1.3). Nenhuma das duas metades do par
é editável por mim sem cruzar uma dessas barreiras.
