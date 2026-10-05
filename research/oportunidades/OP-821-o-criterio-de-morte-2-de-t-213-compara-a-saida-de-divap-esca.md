---
id: OP-821
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: recusada
origem: T-213 (outbox/propostas.md, proposta 1, aceita por agente-1)
papel_alvo: planejador
criado_em: 2026-10-04
atualizado_em: 2026-10-04
---

# OP-821 — o criterio de morte (2) de T-213 compara a saida de divap_escala.exe com referencia produzida por outro binario (divap.exe de T-091), e o escala acrescenta por construcao linhas de cabecalho; lido literalmente, o criterio dispara em qualquer execucao correta

## Oportunidade

Criterio de morte que compara a saida de um binario com referencia gravada por OUTRO binario
dispara em execucao correta sempre que os dois imprimem cabecalhos diferentes; escrito como
"comparar com saida do mesmo binario" ou "toda linha da referencia aparece, na mesma ordem,
e as unicas acrescentadas sao estas", o criterio deixa de depender da leitura de quem executa.

Proposta do executor de T-213 (`agente-3`, `outbox/propostas.md`), aceita por `agente-1`
(revisor-critico de T-213) por `propor.js confirmar --aceitar 1` em 2026-10-04.

Medido pelo revisor, em copia fora do repositorio, binarios recompilados dos fontes com
sha256 `1536011459ea...0e8eaf` (T-091) e `c1301f7d5331...129996` (T-092):
`diff <(tr -d '\r' < research/tarefas/T-092/outbox/tabelas/saida_10e6_controle_congelado.txt) <(tr -d '\r' < saida_de ./divap_escala.exe 1000000 100000)`
devolve `2a3` (linha `oraculo na Fase 2: LIGADO na faixa inteira (ORA_MAX = 1000000)`),
`7a9` (`pi(10^7)    n/a (fora da faixa rodada)`) e `tempo total`; o mesmo diff com
`./divap.exe 1000000 100000` devolve so `tempo total`. As duas linhas vem do fonte de T-092
(linhas 281 e 300 de `divergencia_ap_escala.cpp`, por leitura).

## Por que vale

O criterio (2) de T-213 so passou sob uma leitura pre-registrada pelo proprio executor na
montagem (nota 3 de `research/tarefas/T-213/manifesto-montagem.md`); a decisao entre
`passou` e `falhou` ficou com quem executa, e so o revisor a conferiu. Tarefa futura escrita a
partir das saidas de T-092 herda o mesmo gatilho ambiguo.

## Custo estimado

Baixo: uma regra de escrita para o planejador (referencia do mesmo binario, ou lista das
linhas acrescentadas aceitas no proprio criterio). Nenhuma medicao nova.

## Critério de morte

Morre se, numa busca nas `tarefa.md` vivas que citam saidas de T-091/T-092 como referencia
de `diff`, nenhuma comparar binarios diferentes (o caso nao se repete e a regra nao vale o
texto).

## Busca de duplicata

`grep -rli "criterio.*dois binarios\|saidas de dois binarios\|duas linhas de cabecalho" research/oportunidades/*.md`
(2026-10-04): nenhum arquivo alem desta OP.

## Decisão

**Recusada pelo planejador em 2026-10-04 por `planejador-g1`.** O criterio de morte da propria OP ('nenhuma tarefa.md viva que cite saidas de T-091/T-092 como referencia de diff compara binarios diferentes') esta satisfeito: `grep -l "divap\|saida_10e6" research/tarefas/T-*/tarefa.md` devolve so T-092 e T-213, e `grep -m1 '^estado_operacional:'` nas duas devolve `concluida`. O caso nao se repete em tarefa viva. A licao (criterio de diff entre binarios diferentes lista as linhas acrescentadas aceitas) fica registrada aqui e e aplicada pelo planejador-g1 sem mudar norma; se reaparecer em tarefa viva, reabra com o caso.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
