---
id: OP-438
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aceita
origem: T-092 via RC-T-092
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-438 — o contador de mais de um candidato anulando o ponto vai de 6 para 8 entre 10^6 e 10^7 enquanto o resto escala por 8,466, e nenhuma fonte diz se e familia finita ou taxa que decai

> Proposta pelo executor de `T-092` e encaminhada por `agente-1` ao confirmar
> `outbox/propostas.md`. Os inteiros abaixo foram reconferidos contra as duas tabelas
> congeladas em `RC-T-092`.

## Oportunidade

Os primos em que mais de um candidato anula o ponto formam uma família finita, e não uma
fração fixa da faixa: o contador cresce `+2` entre `10^6` e `10^7` enquanto o número de
primos cresce `8,466x`.

## Por que vale

**O que foi medido.** Comparando
`research/tarefas/T-092/outbox/tabelas/saida_10e6_controle_congelado.txt` com
`saida_10e7.txt`, Fase 2, linha `primos com >1 candidato anulando o ponto`:

| grandeza | `p <= 10^6` | `p <= 10^7` | se fosse fração fixa |
|---|---:|---:|---:|
| `>1 candidato anulando o ponto`, FAST | 6 | **8** | ~51 |
| `>1 candidato anulando o ponto`, DETRENDED | 6 | **8** | ~51 |
| soma dos 5 caminhos de FALHA de `OP-288`, DETRENDED | 3 | **3** | ~25 |
| (referência: primos processados) | 78 498 | 664 579 | `x 8,466` |

Duas linhas, portanto, que **não** escalam: uma cresce `+2` em absoluto, a outra é
**constante absoluta**. Tudo o mais na tabela de anatomia escala por `8,466`.

**Por que esses primos, e não outros.** São exatamente os primos em que o oráculo foi
chamado na Fase 2 de `T-091` por precaução, e em que os `4` erros de `DETRENDED` da Fase 1
se concentram — todos com `nr = 2`, nenhum com `nr = 1`. E é nessa vizinhança que vive o
único primo de balde 1 conhecido, `p = 12721`, que `T-092` mediu ser **o mesmo** nas duas
escalas (contagem `balde 1 = 1` nas duas, com `[!] balde-1 em p=12721` impresso na Fase 1
das duas saídas — dedução reconferida em `RC-T-092`).

**O ganho concreto.** Se for família finita, ela é **enumerável**, e isso dá um teste exato
para os dois motores de `a_p` — um conjunto pequeno e nomeado contra o qual qualquer
implementação futura pode ser conferida sem oráculo caro. Se for taxa que decai, então o
gate `nr > 1` que `T-091` usou como rede de segurança vai ficando vazio com a escala, e a
premissa dele muda: a rede deixa de pegar o que foi construída para pegar.

**O que se perde ao não fazer.** Continua sem se saber se `p = 12721` — o único balde-1
conhecido, e o mesmo em duas escalas — é caso isolado ou o primeiro de uma família. E
continua sem existir o teste exato barato que a primeira hipótese, se verdadeira, entrega de
graça.

## Custo estimado

Baixo. O instrumento já existe e já imprime o contador; a lista dos primos em questão é
subproduto do run que `T-092` mediu em `213,9 s` com `ORA_MAX = 0`. O trabalho é fazer o
programa **imprimir quais** primos são, em vez de só contá-los, e olhar se os 6 de `10^6`
estão contidos nos 8 de `10^7`.

## Critério de morte

Morre se o contador exceder `40` em `p <= 10^8` — e nesse caso o resultado é que não é
família finita e sim taxa que decai lentamente, e a leitura correta passa a ser sobre o
esvaziamento do gate `nr > 1`, não sobre enumeração.

## Busca de duplicata

Busquei `candidato anulando` em `research/oportunidades/` (`grep -ril`): **zero
ocorrências**. Conferi também as oportunidades já abertas sobre os dois motores de `a_p` —
`OP-288` (`compute_ap` devolve 0 em 5 caminhos de falha), `OP-152` (sentinela 0 em
`m2_ec_psiE.cpp`) e `OP-329` (`corn_ok`/`corn_fail` declarados e nunca impressos): as três
são sobre **caminhos de retorno** dos motores, e nenhuma mede a contagem de candidatos que
anulam o ponto nem o comportamento dela com a escala. Não é duplicata.

## Decisão

Bloqueado. Conferi as saídas congeladas citadas
(`research/tarefas/T-092/outbox/tabelas/saida_10e6_controle_congelado.txt` e
`saida_10e7.txt`): a contagem "primos com >1 candidato anulando o ponto" (6 e 8) existe, mas
**nenhuma das duas imprime quais primos são** — só o balde-1 (`p=12721`) e as divergências da
Fase 1 (limitada a `p ≤ 100000` pelo oráculo) aparecem nominalmente; o contador de Fase 2 é
agregado sobre toda a faixa sem listar identidade. Confirmar a hipótese de família finita
exige (1) instrumentar o motor para imprimir os primos, não só contá-los, e (2) rodar até
`p ≤ 10^8` conforme o critério de morte pré-registrado — trabalho computacional novo, não
correção de um defeito existente, e a tarefa é do tipo `pesquisa`. Fazer isso direito passa
pela esteira normal (`agente-científico` monta o contexto, pré-registra o instrumento
modificado, executa e registra o custo real de `p ≤ 10^8`, que pelo escalonamento observado
não é trivial). Este lote de conserto proíbe explicitamente criar tarefa nova ou rodar
`planejar.js`, e uma reimplementação improvisada da lógica de "candidato anulando o ponto"
fora da esteira arrisca introduzir um erro novo no lugar de resolver o que está registrado.
Não é decisão minha decompor isso numa tarefa formal dentro deste lote.
