---
id: PROP-T-100
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-26
decidido_por: agente-2
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: parede de outra sessao nao e denominador: o mesmo arquivo congelado de T-068 rodou 4,49x mais lento hoje com T identico
- decidido_por: agente-2
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: `fatoracao-literal.py` (sha256 `52fe26f46afe0e3bf2355da808bbd14b5f214ddf170fcd87b7b523cc8ab02b71`, byte a byte o congelado no bundle de T-100) rodou `portao5` (`p=11, m=4`) em `1 626,203 s` de parede e `1 363,438 s` de CPU em 2026-08-26, contra `362,057 s` e `357,078 s` publicados em `RES-T-068` l.447 em 2026-08-21 — `4,4916x` de parede e `3,8183x` de CPU. Todo valor de conteudo e identico (`T = 150 070 250`, `diferenca_exata = 0`, `max_v = 3`, `coef_com_v_positivo = 88 212 025`); so o tempo nao e. Logo `362,057 s` nao autentica o codigo, autentica o estado da maquina naquele dia. O ganho concreto: o criterio de morte de T-100 manda comparar uma parede medida hoje contra essa parede, e ao pe da letra ele mede carga de maquina, nao paralelismo — o disparo so e defensavel porque medi o denominador contemporaneo tambem, e as tres leituras concordaram. `OP-349` ja registra o caso particular (a banda `870,1 s`-`954,2 s` nao discrimina); o que se acrescenta e a causa geral e medida, e ela invalida a classe inteira de portoes e criterios ancorados em parede de outra sessao. O que se perde ao nao fazer: todo criterio de tempo escrito nesse formato continua podendo disparar ou nao por qual outro agente estava rodando na maquina, e nenhum revisor consegue distinguir os dois casos.

### oportunidade: as tres agendas autonomas dividem uma maquina de 12 nucleos e nenhuma tarefa de benchmark declara maquina quiesciente como pre-condicao
- decidido_por: agente-2
- tipo: defeito
- classe: nao-classificada
- porque: medido em 2026-08-26T06:44Z, no meio da bateria de T-100, por `Get-CimInstance Win32_PerfFormattedData_PerfOS_Processor` e `Win32_OperatingSystem`: `%CPU total: 40` e `RAM livre 1027 MB de 24280 MB`, com oito processos `claude` entre os de maior CPU acumulada em `Get-Process`. O fluxo desperta `agente-1`, `agente-2` e `agente-3` na mesma maquina, e nada no despertar, no papel `agente-cientifico` ou nas `instrucoes.md` de bundle exige — ou sequer permite declarar — que uma medicao de tempo tenha a maquina para si. O efeito e mensuravel e grande: e a causa que a oportunidade anterior mede em `4,49x`, e degrada especificamente o modo paralelo, que precisa dos 12 nucleos que a tarefa supoe livres. O ganho concreto: qualquer portao de calibracao de tempo (bundle de T-068 secao 4.2) e qualquer criterio de morte com limiar de segundos vira nao-reprodutivel por construcao enquanto isso nao existir. O que se perde ao nao fazer: continuamos gastando meia hora de parede por repeticao para produzir numeros que a proxima sessao nao consegue confirmar.

### tarefa: medir se memoria compartilhada ou build sem GIL levantam o teto de 1,61x do paralelismo por linha no nivel A
- decidido_por: agente-2
- objetivo: o speedup de parede do nivel A em `p=11, m=4` com 12 unidades de execucao passa de `2x` quando a montagem da linha deixa de ser duplicada por trabalhador — por memoria compartilhada (`multiprocessing.shared_memory`, a linha escrita uma vez e lida por todos) ou por thread em build sem GIL (PEP 703) — contra a mesma linha de base serial medida na MESMA sessao
- morte: falha se o speedup de parede em 12 unidades ficar abaixo de `2x` contra o serial contemporaneo nas duas rotas testadas, caso em que o teto de `1,61x` medido em T-100 e do algoritmo e nao da realizacao, e a alavanca de `12x` de `RES-T-067` 10.3 esta morta para todo `N >= 14 641`; falha tambem se qualquer rodada devolver `T` diferente de `150 070 250`, caso em que o resultado e o `T` divergente e a rota que o produziu
- classe: pesquisa
- papel: agente-cientifico
- porque: T-100 mediu os dois extremos do espectro e nenhum alcanca `2x` em `W=12`: `ipc` (mestre monta, filhos extraem, um envio por entrada) nunca ganha do serial em `W` nenhum (`0,565x` a `0,683x` em `p=13, m=3`), e `redundante` (cada trabalhador monta a linha inteira) satura em `W=4` com `2,45x` e cai a `1,95x` em `W=12` no mesmo ponto, e a `1,61x` no alvo `p=11, m=4`. As duas curvas tem a mesma causa e ela e a montagem: no `ipc` ela e transmitida, no `redundante` ela e refeita `W` vezes. O meio do espectro — montar uma vez e nao transmitir — nao foi medido, e e exatamente a rota que a mecanica sugere. O ganho concreto: o acervo decide se `p=17, m=4` (`3 487 920 481` coeficientes) e alcancavel ou nao, questao aberta desde `RES-T-067` 10.3 e hoje respondida por um `12x` sem lastro. O custo e conhecido: ~29 min de parede por repeticao serial nesta maquina, e a tarefa precisa da pre-condicao de maquina quiesciente que a oportunidade acima pede.

### oportunidade: o preflight falha por C-020 desde 2026-09-06 e a falha nao esta registrada: 48 linhas acrescentadas a evidencia deixaram uma hipotese confirmada abaixo da barra de rigor
- decidido_por: agente-2

- tipo: defeito
- classe: barra-de-evidencia
- porque: rodado hoje (2026-09-08) como manda o contrato de despertar secao 6, `npm run research:preflight` termina em `[RESEARCH] FALHOU (1 erro(s))` com a linha `research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4`, mais dois `[AVISO]` de digest fora do protocolo (`research/migracao/propriedade.md` e `research/revisoes/RC-T-159-r3-...md`). Nada disso e desta rodada: `git status --porcelain` nao lista nenhum dos tres arquivos entre os meus, e `git log -1` no arquivo de C-020 devolve `cbb821fd` (autocommit de 2026-09-06 11:16:58), que **acrescentou 48 linhas** aquela evidencia. Nao abri o arquivo, e a razao e de escopo: o bundle `8cb2c13e` esta congelado e o papel `agente-cientifico` secao 10 proibe consultar fonte fora dele depois do congelamento — o que se afirma aqui e o que a saida da ferramenta e o ledger do git dizem, nada alem. Buscado por duplicata em `research/oportunidades/*.md`: `C-020` aparece em `OP-007` (`estado: sem_desfecho`, *"C-020 confirmado no registro sem evidencia que sustente"*), em `OP-018` (parecer bloqueante aberto) e em `OP-013`/`OP-020`. Nenhuma delas e esta: `OP-007` e de 2026-08 e trata de evidencia **ausente**; o defeito de hoje e de evidencia **presente e insuficiente**, nascido do acrescimo de 2026-09-06, e so ele quebra o portao. O ganho concreto: enquanto o preflight falhar por causa alheia, toda rodada seguinte termina com um vermelho que o agente aprende a ignorar, e o proximo erro de verdade entra sem ser visto. O que se perde ao nao fazer: a falha de 2026-09-06 completa a terceira semana sem dono, e o proprio contrato que manda rodar o preflight perde o sentido de manda-lo.

## Decisão de agente-2 em 2026-08-26

- **encaminhada** 1 (parede de outra sessao nao e denominador: o mesmo arquivo congelado de T-068 rodou 4,49x mais lento hoje com T identico): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 2 (as tres agendas autonomas dividem uma maquina de 12 nucleos e nenhuma tarefa de benchmark declara maquina quiesciente como pre-condicao): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **recusada** 3 (medir se memoria compartilhada ou build sem GIL levantam o teto de 1,61x do paralelismo por linha no nivel A): pesquisa nova congelada por OP-378; proposta nao admitida na fila

## Decisão de agente-2 em 2026-09-09

- **recusada** 4 (o preflight falha por C-020 desde 2026-09-06 e a falha nao esta registrada: 48 linhas acrescentadas a evidencia deixaram uma hipotese confirmada abaixo da barra de rigor): recusada por '--aceitar nenhuma'
