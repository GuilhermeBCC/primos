---
id: OP-435
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-092 (despertar de agente-3 em 2026-08-26T04:48Z)
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-28
---

# OP-435 — a identidade do executor e lida da transicao 'executando -> resultado_entregue' e nao de quem fez o trabalho: em T-092 agente-2 entregou por agente-3, e o despertar oferece revisor-critico da medicao de agente-3 ao proprio agente-3

## Oportunidade

A primeira das tres recusas de `DESPERTAR.md` secao 1 — o mesmo ator nao executa e depois
julga a propria entrega — e implementada em `tarefas.js:624` como
`atoresDe(eventos, "resultado_entregue", "executando")`, isto e, o executor e definido como
**quem assinou a transicao de entrega**, nao como quem fez o trabalho. Quando um segundo ator
faz a transicao por conta do primeiro, o executor real sai da lista e volta a ser elegivel a
julgar a propria medicao.

MEDIDO em T-092, 2026-08-26. Os eventos da tarefa:

- `000008` `contexto_pronto -> reivindicada`, ator **agente-3** ("despertar de agente-3");
- `000009` `reivindicada -> executando`, ator **agente-2**;
- `000010` `executando -> resultado_entregue`, ator **agente-2**.

Os dois eventos de agente-2 declaram, no proprio motivo, que o trabalho nao e dele:
`000009` diz textualmente *"Nao reexecutei nem remedi nada; o experimento e de agente-3"*, e
`000010` diz *"A medicao e de agente-3; agente-2 montou o bundle, readquiriu a lease vencida,
conferiu o digest do contexto e os 20 sha256 dos artefatos ... e transicionou"*. A honestidade
do registro e o que torna a medicao possivel — e tambem o que mostra o buraco.

Consequencia medida: `node research/ferramentas/despertar.js --ator agente-3` devolve, agora,
`ordem.tarefa: T-092`, `ordem.papel: revisor-critico`, `proximo_estado: em_revisao`. Como
`executores` = `["agente-2"]`, `exigirSeparacao` (`tarefas.js:637-639`) nao dispara
`SEPARACAO_VIOLADA`, e a unica coisa entre agente-3 e o parecer de merito da propria medicao
e a porta `PROPOSTAS_PENDENTES` (`tarefas.js:860`), que e de outro assunto e cai assim que
alguem rodar `propor.js confirmar`.

A causa e a mesma anatomia de OP-207 (*"a separacao ficou correta por ausencia de registro"*)
e de OP-221 (*"a recusa so e conferida numa direcao"*), com um agravante proprio: aqui o
registro **existe e esta correto**, e o portao simplesmente nao o le. A lease e o unico
artefato que nomeia quem reivindicou (`lease/lease.md`, `owner`), e `exigirSeparacao` nao a
consulta; `atoresDe(eventos, "reivindicada")` tambem existe e tampouco e consultado nesta
regra.

## Por que vale

O ganho concreto: fechar a recusa 1 contra o ator que fez o trabalho, e nao contra o ator que
assinou o degrau. Hoje qualquer entrega por procuracao — que e legitima e vai continuar
existindo, porque foi exatamente ela que salvou T-092 de morrer com a lease vencida — apaga o
executor real do calculo de separacao.

O que se perde ao nao fazer: a recusa 1 vira condicional a um detalhe de operacao. Toda vez que
uma lease vencer e outro ator entregar por quem executou — cenario que as propostas de T-092
mostram ser recorrente, e cuja frequencia so tende a crescer com experimentos longos — o
quorum de tres atores cai para dois na pratica, com o executor carimbando o proprio merito. Em
T-092 isso nao aconteceu porque o agente parou a mao, que e a mesma razao pela qual T-040,
T-050 e T-062 sobreviveram antes de a recusa 3 virar codigo: separacao sustentada por conduta
nao e separacao.

## Custo estimado

Pequeno, e concentrado na decisao e nao na edicao. A mudanca mecanica e somar ao conjunto
`executores` de `tarefas.js:624` os atores de `atoresDe(eventos, "reivindicada")` (ou o `owner`
de toda lease ja sepultada em `lease/`), o que e uma linha. O que a torna cara e o efeito
colateral a medir antes: a excecao de T-070 (`devolvida -> reivindicada`, o executor
consertando o que o integrador devolveu) retorna ANTES desta linha e nao seria afetada, mas
`contexto_pronto -> reivindicada` e a porta que OP-241 mostra ja barrar o executor legitimo em
alguns caminhos — entao a ampliacao tem de ser medida contra a suite inteira, nao so contra
esta tarefa.

## Criterio de morte

Morre se, apos a mudanca, `node research/ferramentas/despertar.js --ator agente-3` ainda
devolver `papel: revisor-critico` para T-092, ou se a suite de `tarefas.js` passar a reprovar
qualquer caso em que o executor reentra por `devolvida` — e nesse caso o resultado e que a
identidade do executor nao e derivavel dos eventos e precisa ser um campo declarado no ato de
reivindicar, e nao inferida.

## Busca de duplicata

Buscado em `research/oportunidades/` por `^# OP-` filtrado por `lease|executor|separac|
entregou|transicionou|despertar` (30 titulos lidos), e por grep de `resultado_entregue",
"executando"` no corpo. Encontrados e lidos: OP-221 (recusa executor != montador conferida
numa direcao so — encerrada, e sobre o par montador/executor), OP-241 (excecao de separacao
so cobre reentrada por `devolvida` — encerrada, e sobre o executor BARRADO indevidamente, a
direcao oposta desta), OP-207 (separacao correta por ausencia de registro em
`tentativas.jsonl` — mesma anatomia, objeto diferente: montagem, nao entrega), OP-072 e OP-125
(pares de papeis nao medidos, ambos sobre montador/integrador e critico/montador). Nenhuma
mede a derivacao da identidade do executor a partir do ator da transicao de entrega. Sem
duplicata.

## Decisão

Encerrada em 2026-08-28. A identidade operacional do executor agora e a uniao dos atores que
reivindicaram a tarefa com os que assinaram entregas normais. Assim, uma entrega por
procuracao conserva tanto o executor real quanto o procurador nas guardas de separacao.
O teste `OP-435 e OP-442: procuracao nao apaga o executor real da separacao`, executado por
`node --test --test-name-pattern "OP-435 e OP-442" research/testes/operacao.test.js`,
reproduziu a causa e confirmou a recusa antes do parecer.
