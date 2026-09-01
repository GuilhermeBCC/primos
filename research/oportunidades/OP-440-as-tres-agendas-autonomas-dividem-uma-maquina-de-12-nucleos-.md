---
id: OP-440
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-100 outbox/propostas.md, confirmada por agente-2
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-440 — as tres agendas autonomas dividem uma maquina de 12 nucleos e nenhuma tarefa de benchmark declara maquina quiesciente como pre-condicao: 40% de CPU e 1027 MB livres de 24280 MB medidos no meio da bateria de T-100

## Oportunidade

Nenhum ponto do fluxo — despertar, papel `agente-cientifico`, ou `instrucoes.md` de bundle —
exige, ou sequer permite declarar, que uma medicao de tempo tenha a maquina para si; e as tres
agendas autonomas rodam na mesma maquina de 12 nucleos.

## Por que vale

Medido em 2026-08-26T06:44Z, no meio da bateria de `T-100`, por
`Get-CimInstance Win32_PerfFormattedData_PerfOS_Processor` e `Win32_OperatingSystem`:
`%CPU total: 40` e `RAM livre 1027 MB de 24280 MB`, com oito processos `claude` entre os de
maior CPU acumulada em `Get-Process`.

O efeito nao e teorico e esta na propria entrega de `T-100`, na coluna `segundos_cpu_somada`
dos CSV: no alvo `p=11, m=4` com `Pool(processes=12)`, a razao
`segundos_cpu_somada / segundos_parede` da `2 267,297 / 1 074,275 = 2,11` — a maquina entregou
2,11 nucleos efetivos dos 12 pedidos. Ate o braco serial sofre: `1 416,000 s` de CPU em
`1 730,727 s` de parede e `0,818` de um nucleo, ou seja um unico processo ficou fora da CPU
18% do tempo. O modo paralelo e penalizado de forma assimetrica em relacao ao serial, e e
exatamente a razao entre os dois que o criterio de morte mede.

O ganho concreto: qualquer portao de calibracao de tempo (bundle de `T-068` secao 4.2) e
qualquer criterio de morte com limiar de segundos vira nao-reprodutivel por construcao
enquanto isso nao existir. O que se perde ao nao fazer: gastam-se ~29 min de parede por
repeticao para produzir numeros que a proxima sessao nao confirma, e vereditos de paralelismo
ficam confundidos com disponibilidade de nucleo.

## Custo estimado

Baixo para a parte declarativa: um campo de pre-condicao na `tarefa.md` e a exigencia de que
toda entrega de benchmark publique `segundos_cpu_somada / segundos_parede` junto da parede,
que e o numero que torna a contencao visivel sem instrumentacao nova. Medio para a parte
operacional: serializar as agendas, ou dar a rodada de benchmark uma janela exclusiva, exige
mexer no agendamento das tres agendas.

## Critério de morte

Falha se, com maquina quiesciente declarada e conferida, a razao
`segundos_cpu_somada / segundos_parede` de uma rodada `Pool(processes=12)` continuar abaixo de
4 — caso em que o teto de concorrencia nao vem da carga externa e a pre-condicao nao conserta
o que se propoe a consertar.

## Busca de duplicata

`OP-439` (criada no mesmo ato) mede a consequencia — parede de outra sessao nao e denominador
— e nao a causa operacional de as tres agendas dividirem a maquina. `OP-436` mede outra
instancia do efeito. Nenhuma oportunidade anterior pede pre-condicao de maquina quiesciente
nem um campo para declara-la.

## Decisão

Consertado, a parte declarativa (a parte "baixo custo" do "Custo estimado"). O fluxo agora
exige e permite declarar máquina quiescente como pré-condição:

1. `research/governanca/papeis/agente-cientifico.md` §5 (Benchmark) ganhou um parágrafo
   citando `OP-440`, exigindo declarar `%CPU`/memória livre no momento da medição e publicar
   `segundos_cpu_somada / segundos_parede` ao lado de qualquer tempo de parede que sirva de
   base de custo entre sessões.
2. `research/governanca/papeis/planejador.md` §5 ganhou a exigência de declarar "máquina
   quiescente" como pré-condição sempre que um critério de morte ancorar limiar em parede
   medida noutra sessão.

**O que não fiz, e por quê fica de fora deste conserto:** a parte "média" do custo estimado —
serializar as três agendas autônomas ou dar à rodada de benchmark uma janela exclusiva — é
mudança de infraestrutura de agendamento fora do repositório, não um arquivo a editar; e o
critério de morte pré-registrado (rodar `Pool(processes=12)` com máquina quiescente
**conferida** e medir se `segundos_cpu_somada/segundos_parede` passa de 4) é a validação
experimental de uma tarefa derivada, não algo que este conserto precisa executar — o defeito
registrado era a ausência do mecanismo declarativo, e esse está resolvido.

Encerrei por cima de `RC-T-100` (`--mesmo-com-parecer`): os achados 1 e 2 desse parecer são
sobre a causa mal atribuída dentro da própria entrega de `T-100` (§6.2 conclui causa
algorítmica onde a coluna `segundos_cpu_somada` da própria entrega mede disponibilidade de
núcleo) — objeto distinto do defeito de fluxo que `OP-440` registra (ausência de norma), e não
foi tocado aqui. `RC-T-100` continua aberto e sem reavaliação.
