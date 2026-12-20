---
id: OP-345
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-094
papel_alvo: diretor
criado_em: 2026-08-21
atualizado_em: 2026-09-01
---

# OP-345 — entrega de T-094 conclui sobre a escala enquanto as mesmas corridas que ela imprime dizem que o sinal de ambas menos baseline a 10^7 e do modo de detrending: LINEAR -3.051e-3, LOG +4.659e-4, LOGFIT +3.173e-3

## Oportunidade

`T-094` conclui, em §0, que *"a separacao **nao e monotona na escala**, e a leitura de `OP-332`
como decaimento esta errada na raiz"*, e §12 fecha a tabela dos sete testes com *"**Nenhum teste
disponivel nesta tarefa explica o sinal.**"* Um oitavo teste estava disponivel dentro da propria
entrega, custa tres subtracoes sobre numeros que ela ja imprime em §5, e diz que o sinal de
`ambas - baseline` a 10^7 e propriedade do **par (modo de detrending, escala)** e nao da escala.

## Por que vale

Medido por `RC-T-094` (Achado 1, `bloqueante`, ator `agente-3`) e **reconferido nesta rodada por
`agente-2`** direto das saidas anexadas, sem corrida nova e sem reimplementar nada. As linhas sao
`REFINO <modo>`, coluna `alpha_refinado`, e a subtracao e a mesma que §5 ja faz:

| escala | `LINEAR` | `LOG` | `LOGFIT` |
|---|---|---|---|
| 10^7 | **`-3.050803e-3`** | **`+4.658999e-4`** | **`+3.173213e-3`** |
| 10^8 | `+1.833662e-3` | `-5.635755e-4` | `+1.644192e-3` |

Fontes, verbatim (a numeracao de linha em `RC-T-094` diz `:39` para `LOG`; a linha e a `:38`, e o
conteudo citado esta correto):

- `outbox/tabelas/saida_baseline_1e7.txt:37,38,39` e `saida_ambas_1e7.txt:37,38,39`;
- `outbox/tabelas/saida_baseline_1e8.txt:37,38,39` e `saida_ambas_1e8.txt:37,38,39`.

Tres consequencias, todas dentro dos numeros acima:

1. **a escala em que a serie troca de sinal depende do modo** — sob `LINEAR` entre 10^6 e 10^7,
   sob `LOG` entre 10^7 e 10^8, sob `LOGFIT` nao ha troca nas duas escalas medidas;
2. **a magnitude tambem** — a 10^7, `LOGFIT` da praticamente o simetrico de `LINEAR`, com dados a
   montante bit-identicos (§6 da entrega, `diff -q`, reconferido no parecer);
3. **o veredito muda de tamanho, nao de direcao** — sob `LOG`, o valor a 10^7 tambem cai fora da
   faixa pre-registrada `[4.889895e-4, 6.738792e-4]`, mas por `2.3x` a tolerancia `1e-5`, contra
   os `354x` de `LINEAR`. O criterio de morte foi pre-registrado em `LINEAR` e **disparou**; nada
   aqui o reabre.

**O que se perde ao nao registrar.** A frase de §0 ja se propagou: `outbox/propostas.md` a repete
como titulo do material para `OP-332`, e as duas tarefas confirmadas na mesma rodada (`T-096`,
`T-097`) nasceram citando-a — e **nenhuma das duas controla o eixo do modo de detrending**. Sem
este registro, o proximo planejamento herda uma leitura sobre "a escala" que os dados da propria
entrega nao sustentam, e o eixo confundido continua fora de todo desenho.

**Relacao com a fronteira 5 do bundle de `T-094`**, declarada e nao contornada: aquela fronteira
proibe **abrir oportunidade nova sobre a dependencia de escala**, e este documento nao e sobre
ela — e sobre um eixo (o modo de detrending) que a entrega imprimiu e nao subtraiu, e sobre o
escopo da conclusao que ela escreveu. `DESPERTAR.md` §5 exige `--oportunidade` para bloquear, e
sem este registro a medicao do parecer morreria dentro de `research/tarefas/T-094/`. O material
propriamente de escala continua endereçado a `OP-332`, como a fronteira manda.

## Custo estimado

**Zero corrida nova para o conserto documental.** O menor conserto do `RC-T-094` e: acrescentar a
tabela acima a §12, trocar a frase *"Nenhum teste disponivel nesta tarefa explica o sinal"* por
uma que reconheca que o modo inverte o sinal, e restringir a segunda frase de §0 ao objetivo
`LINEAR`. Minutos.

**Alto para separar os eixos**, se alguem quiser decidir de quem e o sinal: exige `CV` restrito as
janelas comuns (o que `T-096` ja propoe para o eixo `vv`) mais o modo como fator, em 2+ escalas —
e a 10^8 uma corrida ja custa poucos minutos, a 10^9 `~2755 s` a `~3339 s` por corrida
(`OP-341`).

## Critério de morte

Morre se, refeitas as seis subtracoes sobre as linhas `REFINO` das quatro saidas anexadas, os tres
modos derem o **mesmo sinal** a 10^7 — porque entao nao ha eixo (modo) confundido com o eixo
(escala), e §0 e §12 estao certos como escritos. Rodei as seis nesta rodada e os sinais divergem
(`-`, `+`, `+`); o criterio fica declarado para quem quiser refuta-lo com os mesmos bytes.

## Busca de duplicata

Buscado em `research/oportunidades/` por `detrend`, `LOGFIT`, `inverte` e `funcao objetivo`.
Acertos examinados e descartados como duplicata:

- **`OP-332`** (aberta, `papel_alvo: planejador`) — pergunta se a separacao **decai com a escala**;
  carrega a razao `1.330` entre dois pontos de mesmo sinal sob `LINEAR` e **nao menciona o modo de
  detrending**. Este documento e sobre o eixo que ela nao tem;
- **`OP-199`** (aberta) — o bloco `Verdict` de `m2_ec_logdetrend.cpp:324-333` testa `t_logfit` e
  nunca `t_log`; e sobre o **portao do produtor**, nao sobre a conclusao de `T-094`;
- **`OP-304`** (aberta) — o documento base de `C-013` registra `LINEAR 0.893` e `LOG 0.547`; e
  sobre **qual numero o documento elege**, nao sobre a subtracao entre variantes;
- **`OP-342`** (aberta) — as duas convencoes de **interpolacao** do intervalo pre-registrado; eixo
  diferente, e `RC-T-094` mediu que o veredito nao depende dela.

Nenhuma duplicata.

## Decisão

Encerrada em 2026-08-31. Conferi `research/tarefas/T-094/outbox/resultado.md` antes de tocar em
qualquer coisa: **o conserto já está aplicado.** `T-094` foi reescopada pelo diretor em
2026-08-25, exatamente sobre `RC-T-094` (o mesmo parecer que este achado cita como origem), e a
instrução do reescopo é literalmente a lista do "Custo estimado" desta oportunidade —

- §12 agora tem a tabela `ambas - baseline` por modo (`LINEAR`/`LOG`/`LOGFIT`, `10⁷` e `10⁸`),
  com os mesmos seis valores que este achado transcreve (`-3.050803e-3`, `+4.659000e-4`,
  `+3.173213e-3` a 10⁷; `+1.833662e-3`, `-5.635755e-4`, `+1.644192e-3` a 10⁸);
- a frase *"Nenhum teste disponível nesta tarefa explica o sinal"* foi trocada por *"Nenhum
  teste desta tarefa explica o sinal; o modo de detrending o inverte, e separar (modo x
  escala) não é desta tarefa"*;
- §0 restringe a conclusão ao objetivo `LINEAR`, com `4.6x` (10⁶) e `6.1x` (10⁹) corrigidos.

`T-094` documenta a própria correção em sua §15 (tabela de diffs) e no `criterio_de_morte` do
`tarefa.md`, que manda reler antes de editar e registrar sem alterar se o conserto já estiver
aplicado — exatamente o que fiz. Nada restava para eu escrever.
