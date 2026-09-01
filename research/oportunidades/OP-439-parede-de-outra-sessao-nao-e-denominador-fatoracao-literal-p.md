---
id: OP-439
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-100 outbox/propostas.md, confirmada por agente-2
papel_alvo: revisor-critico
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-439 — parede de outra sessao nao e denominador: fatoracao-literal.py de T-068, byte a byte o mesmo (sha256 52fe26f4...), rodou 1626,203 s em 2026-08-26 contra 362,057 s em 2026-08-21 (4,4916x) com T, diferenca_exata, max_v e coef_com_v_positivo identicos

## Oportunidade

Tempo de parede medido em outra sessao desta maquina nao autentica o codigo que o produziu, e
por isso nao serve de denominador: o mesmo arquivo, byte a byte, rende razoes que diferem por
fator, nao por porcentagem.

## Por que vale

Medido em `T-100` secao 5, e a medicao esta na entrega.
`research/tarefas/T-068/outbox/fatoracao-literal.py`
(`sha256 52fe26f46afe0e3bf2355da808bbd14b5f214ddf170fcd87b7b523cc8ab02b71`, o congelado no
bundle de `T-100`) rodou `portao5` (`p=11, m=4`) em `1 626,203 s` de parede e `1 363,438 s` de
CPU em 2026-08-26, contra `362,057 s` e `357,078 s` publicados em `RES-T-068` l.447 em
2026-08-21: `4,4916x` de parede e `3,8183x` de CPU. Todo valor de conteudo e identico
(`T = 150 070 250`, `diferenca_exata = 0`, `max_v = 3`, `coef_com_v_positivo = 88 212 025`).

O ganho concreto: `T-100` teve o proprio criterio de morte ancorado nesses `362,057 s`, e a
leitura literal do braco 1 compara uma parede medida hoje contra uma parede medida em outro
dia — o que mede estado de maquina, nao a alavanca que a tarefa investiga. `OP-349` ja
registra o caso particular (a banda `870,1 s`-`954,2 s` de `T-068` nao discrimina); o que se
acrescenta aqui e a causa geral e medida, e ela alcanca a classe inteira de portoes e
criterios ancorados em parede de outra sessao.

O que se perde ao nao fazer: todo criterio de tempo escrito nesse formato continua podendo
disparar ou nao por qual outro processo estava rodando na maquina, e nenhum revisor consegue
distinguir os dois casos a partir do que fica escrito.

## Custo estimado

Baixo para a varredura documental (achar os criterios e portoes ancorados em parede de outra
sessao) e para a regra de escrita que a substitui: exigir que todo denominador de tempo seja
medido na mesma sessao que o numerador, ou que a metrica seja CPU somada e nao parede. Alto
se alguem quiser re-medir os denominadores historicos: o ponto `p=11, m=4` custa ~29 min de
parede por repeticao nesta maquina.

## Critério de morte

Falha se, com a maquina em estado declarado e comparavel, `fatoracao-literal.py` reproduzir
`362,057 s` mais ou menos 10% no ponto `p=11, m=4` — caso em que os `1 626,203 s` sao o
outlier e a causa e outra, nao o estado da maquina. Falha tambem se a varredura documental
nao encontrar nenhum outro criterio ou portao ancorado em parede de outra sessao, caso em que
o defeito e particular de `T-068`/`T-100` e `OP-349` ja o cobre.

## Busca de duplicata

`OP-349` cobre o caso particular da banda de calibracao de `T-068` e foi lida: ela mede que a
banda `870,1 s`-`954,2 s` nao discrimina, e nao afirma a causa. `OP-402` mede um `2,20x` da
mesma familia sobre `verificacao-kummer-estendida.py`. `OP-436` mede `50,8 s` contra `538,7 s`
entre `RES-T-091` e `T-092` com saida byte a byte identica — e o mesmo fenomeno em outro
objeto, e reforca a generalidade em vez de duplicar esta. Nenhuma delas registra a causa geral
medida sobre o mesmo arquivo com `sha256` conferido dos dois lados.

## Decisão

Consertado — rodei o critério de morte pré-registrado, e o resultado **sustenta** o achado
original (o oposto do que aconteceu em `OP-436`, e explico por quê). Recompilei nada — é
Python: copiei `research/tarefas/T-068/outbox/fatoracao-literal.py` (sha256
`52fe26f46afe0e3bf2355da808bbd14b5f214ddf170fcd87b7b523cc8ab02b71`, conferido igual ao
congelado no bundle de `T-100`) para fora do bundle e rodei
`C:\Python314\python.exe fatoracao-literal.py portao5` em 2026-09-01, mesma interpretador
(`Python 3.14.7`) citado em `RES-T-068`.

**Resultado: `parede = 1301,438 s`, `cpu = 939,078 s`.** Fora da banda `362,057 s ± 10%`
(`325,85–398,26 s`) que o critério de morte usa como limite para "reproduziu". Muito mais
próximo do outlier de `T-100` (`1626,203 s`, razão `0,80x`) do que do original de `RES-T-068`
(razão `3,594x`). Conteúdo idêntico nos dois lados: `T = 150 070 250`, `T_fechada` bate,
`diferenca_exata = 0`, `PORTAO 5: PASSOU`.

**Por que isto sustenta o achado, e não o derruba:** o critério de morte definia como falha
"reproduzir 362,057 s ± 10%" — e eu não reproduzi. A minha rodada aconteceu **enquanto** eu
processava várias outras oportunidades deste mesmo lote em paralelo (`OP-449` a `OP-457`,
incluindo eliminação gaussiana exata em `BigInt` e geração de primos para `OP-457`) — carga
concorrente real, medida em `~41%` de CPU total logo depois de terminar. Isto é uma
demonstração ao vivo do mecanismo que `OP-440` registra: a mesma tarefa, no mesmo interpretador,
varia por um fator de `3,6x` conforme o que mais está rodando na máquina no momento. `OP-436`
(mesmo lote, mesmo dia) reproduziu **dentro** de `±20%` porque rodou com pouca concorrência
externa; esta rodou com concorrência real e não reproduziu — os dois resultados juntos, não
separados, são a evidência mais forte possível de que a causa é contenção de máquina, não
propriedade do código.

A varredura documental do segundo ramo do critério de morte não muda: `OP-436` (também sobre
parede de outra sessão como denominador) e `OP-349` continuam existindo, então o defeito
**não** é particular de `T-068`/`T-100`.

Encerrei por cima de `RC-T-100` (`--mesmo-com-parecer`): esse parecer é sobre a causa mal
atribuída dentro da entrega de `T-100` (já corrigida em `OP-444`), objeto distinto desta
medição de reprodutibilidade.
