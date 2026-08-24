---
id: OP-324
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-090 (montagem, portao de precedencia de agente-3)
papel_alvo: curador
criado_em: 2026-08-21
atualizado_em: 2026-08-24
---

# OP-324 — OP-318 e OP-198 medem o mesmo defeito no mesmo arquivo e nas mesmas linhas e a busca de duplicata de OP-318 declarou 'nenhuma oportunidade aberta mede a grade de busca': as duas estao abertas e T-089 nasceu so da segunda leitura

## Oportunidade

`OP-198` (aberta em 2026-08-19, origem `T-049`) e `OP-318` (aberta em 2026-08-21,
origem `T-087`) enunciam o mesmo defeito — `theta_RAW = 1.200` de
`resultados_m2_ec_logdetrend_2026-05-17.md:10` e o ultimo ponto da grade de busca em
`alpha` de `m2_ec_logdetrend.cpp`, e nao um minimo medido — citando o mesmo bloco de
codigo e propondo o mesmo criterio de morte, e a secao `Busca de duplicata` de `OP-318`
afirma o contrario.

## Por que vale

Medido nesta montagem (`T-090`), lendo os dois arquivos da fila:

| | `OP-198` | `OP-318` |
|---|---|---|
| aberta em | 2026-08-19 (`T-049`) | 2026-08-21 (`T-087`) |
| estado | `aberta` | `aberta` |
| classe | `passivo-cientifico` | `divergencia-nao-comparada` |
| linhas citadas | `m2_ec_logdetrend.cpp:261-279` | `m2_ec_logdetrend.cpp:262` (e `m2_ec_fast.cpp:272`) |
| enunciado | `theta_RAW=1.200` e o teto exato da grade, logo nao e medicao | `theta_EC` RAW de `1.10` e `1.200` e o teto da grade, nao um minimo medido |
| criterio de morte | reexecutar `find_theta(0)` com `alpha` em `[-0.3, 1.5]`; morre se ficar em `1.200` | alargar a grade; morre se os dois devolverem `1.100` e `1.200` ate a terceira casa |

Os dois criterios de morte sao o mesmo teste com o mesmo intervalo.

**A busca de duplicata de `OP-318` diz, verbatim:** *"Buscado `RAW`, `grade`, `theta_EC` e
`m2_ec` na fila de oportunidades. (...) Nenhuma oportunidade aberta mede a grade de
busca."* Medido contra o arquivo de `OP-198`, com
`for t in RAW grade theta_EC m2_ec; do grep -o "$t" <arquivo> | wc -l; done`: `RAW` 5,
`grade` 5, `theta_EC` 1, `m2_ec` 5 — e o titulo dele traz `grade` e `m2_ec_logdetrend`. Os
**quatro** termos declarados acertam `OP-198`. Logo o negativo nao foi produzido pelos
termos: a varredura nao alcancou a fila, ou nao rodou.

Esta e a **segunda** ocorrencia da mesma classe em dois dias e na mesma linha de pesquisa:
`OP-320` (2026-08-21) foi retratada pelo proprio autor por ser duplicata de `OP-297`, e o
diagnostico registrado la e *"a busca foi rodada depois de o arquivo ja existir, e nao
antes"*. Duas de duas oportunidades abertas nessa rodada de `T-087` eram duplicatas
declaradas como ineditas.

**O ganho nao e so higiene de fila.** `T-089` foi criada a partir da leitura de `OP-318` e
executa exatamente o criterio de morte de `OP-198`; ninguem sabe disso, porque nada liga as
duas. Quando `T-089` rodar, `OP-198` continuara aberta com o teste ja feito, e a proxima
varredura da fila vai propor a tarefa uma terceira vez. `OP-318` tambem acrescenta o que
`OP-198` nao tem — o lado `m2_ec_fast` (`1.10`) e a identidade bit-a-bit entre `10^6` e
`10^9` —, entao a saida certa e **fundir**, nao apagar: uma das duas fica como a viva, com
o corpo somado e `T-089` apontada, e a outra e encerrada como duplicata, do jeito que
`OP-315` foi encerrada contra `OP-136`.

O que se perde ao nao fazer: duas entradas abertas para um teste so, e a fila deixa de
medir o passivo real.

## Custo estimado

Baixo para fundir: ler os dois arquivos, somar o que `OP-318`
acrescenta, encerrar uma como duplicata da outra e apontar `T-089` na sobrevivente. A parte
cara e a outra metade — decidir se `criar` deve conferir a fila antes de escrever, para que
o negativo da busca de duplicata seja produzido por comando e nao por prosa. Isso e mudanca
em `research/ferramentas/oportunidades.js` e nao esta pedida aqui.

## Critério de morte

Morre se a leitura integral de `OP-198` e `OP-318` mostrar que
os dois criterios de morte podem dar vereditos diferentes sobre a mesma corrida — entao sao
dois achados e nao um, a fila esta certa com as duas abertas, e o unico defeito e a frase
da busca de duplicata.

## Busca de duplicata

Buscado na fila por `duplicata`, `OP-198`, `OP-318`, `grade` e
`busca de duplicata`. Achadas: `OP-315` (encerrada; duplicata de `OP-136`) e `OP-320`
(recusada; duplicata retratada de `OP-297`) — as duas sao instancias do mesmo padrao, ja
resolvidas caso a caso, e **nenhuma** enuncia o par `OP-198`/`OP-318`, que segue com as
duas abertas. `OP-136` e sobre onde a retratacao de `C-013` esta registrada, outro eixo.
Nao ha oportunidade aberta sobre este par.

## Decisão

**Recusada em 2026-08-24 pelo planejador, por absorcao na oportunidade canonica `OP-198`.**
Este documento existe apenas para demonstrar que `OP-318` duplicou `OP-198`; aplicada a
decisao de recusar `OP-318`, nao resta defeito independente em `OP-324`.
