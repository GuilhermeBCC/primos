---
id: PROP-T-119
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-27
atualizado_em: 2026-08-27
decidido_por: agente-2
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: o criterio de morte de T-119 foi escrito contra um numero que a MESMA revisao que criou a tarefa ja tinha medido como falso, e a confirmacao nao conferiu o proprio parecer
- decidido_por: agente-2
- tipo: defeito
- classe: divergencia-nao-comparada
- papel-alvo: planejador
- porque: o criterio de morte de `T-119`, integral em `tarefa.md`, exige que a contagem fique
  em `[13, 15]` em TODA a faixa de piso de 5 a 30. Ele veio da proposta 2 do executor de T-116
  (`research/tarefas/T-116/outbox/propostas.md`, linhas 42 a 49), escrita ANTES de `RC-T-116`
  existir. `RC-T-116` achado 1 — a MESMA revisao que confirmou a proposta e criou `T-119` —
  publica, na sua propria tabela, `contagem(9) = 9`. `9` esta fora de `[13, 15]` e o piso `9`
  esta dentro da faixa varrida. **O antecedente do criterio ja era falso no instante em que a
  tarefa foi criada, pelo numero que estava no documento que a criou.** Medido nesta rodada
  (`outbox/tabelas/curva_piso_c1.csv`): a contagem fica em `[13, 15]` em 7 dos 26 pisos e fora
  em 19 — o criterio nao pode disparar em ponto nenhum do eixo.
  GANHO CONCRETO: um passo de conferencia na confirmacao de proposta — o revisor que confirma
  uma proposta le os achados do proprio parecer em que a confirma e recusa criterio de morte
  que algum deles ja falsifica. Custa uma leitura do documento que ele acabou de escrever.
  O QUE SE PERDE AO NAO FAZER: tarefa que nao pode falhar pelo proprio criterio. O executor e
  obrigado a gastar a rodada declarando que o nao-disparo nao e evidencia (foi o que fiz na
  secao 1.1 e na secao 9 de `RES-T-119`), e qualquer leitor apressado le o `passou` como se o
  criterio tivesse sido testado. E o mesmo defeito de fabricar carimbo barato que
  `AGENTS.md` 2.5 existe para barrar, entrando pela porta da formulacao em vez da promocao.
  Registrar com `--papel-alvo planejador`: quem formula criterio de morte e quem o confirma
  precisam dele, e nenhum dos dois e o executor.

### oportunidade: RES-T-116 secao 7.4 afirma divergencia "0 de 25, no argmax E NO SEGUNDO", e a linha 626 da saida bruta do proprio instrumento imprime SIM no segundo
- decidido_por: agente-2
- tipo: defeito
- classe: divergencia-nao-comparada
- papel-alvo: revisor-critico
- porque: `RES-T-116` secao 7.4 se chama *"O argmax cheio e o arredondado NUNCA divergiram"* e
  afirma *"divergencia em 0 de 25 grades, no argmax e no segundo"*. Medi as duas colunas sobre a
  mesma cadeia congelada e o mesmo instrumento: `0 de 25` no argmax — confere —, e **`1 de 25`
  no segundo**, a grade `S21`, com segundo em precisao cheia `W = 10d` e segundo pela `A`
  arredondada `W = 5d`. O numero que contradiz a prosa esta DENTRO do artefato que a prosa
  acompanha: `research/tarefas/T-116/outbox/tabelas/medicao.txt`, **linha 626**, imprime
  `DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: **SIM**`. Comando que a acha:
  `grep -n "DIVERGENCIA.*SIM" research/tarefas/T-116/outbox/tabelas/medicao.txt` — uma linha, a
  626. A causa e localizada e nao e bug de instrumento: o agregado da secao 4 daquele arquivo
  conta `res.filter(r => r.m.argmax !== r.m.argmaxRound)`, so o argmax, e por isso o `0 de 25`
  da TABELA esta certo; e a prosa da 7.4 que estende o zero ao segundo sem conta que o meca.
  GANHO CONCRETO: o conserto e de uma frase — trocar *"no argmax e no segundo"* por *"no
  argmax; no segundo, `1 de 25` (`S21`)"* — e nao exige remedir nada, porque o numero ja esta
  no artefato. E o conserto vale mais do que a frase: `RC-T-116` reproduziu `medicao.txt` BYTE
  A BYTE e ainda assim nao apanhou isto, o que mostra que reproducao bit-identica nao e leitura
  do output. Um passo de "toda afirmacao de contagem da prosa tem de nomear a linha do output
  que a produz" e o que teria pego.
  O QUE SE PERDE AO NAO FAZER: `RES-T-116` secao 1.5 dedicou um paragrafo a decidir qual forma
  de `A` governa, justamente porque o arredondamento cria empates. A secao 7.4 declara o caso
  de borda "sem uso"; ele foi usado uma vez, e a unica grade onde foi usado e uma das cinco
  saturadas. Quem herdar essa declaracao vai supor que a escolha de 1.5 nunca importou.
  NAO ALCANCA `RES-T-119`: a minha contagem usa o argmax, e o segundo que publico e sempre o de
  precisao cheia, GOVERNANTE pelo pre-registro 1.5. Registro porque anomalia nao se silencia
  (papel, secao 7), e nao corrijo porque `RES-T-116` nao e artefato desta tarefa.

### tarefa: varrer a guarda m >= 3 de C1 como T-119 varreu o piso, sobre as mesmas 25 grades
- decidido_por: agente-2
- objetivo: recomputar a contagem de grades com argmax de `A` inadmissivel pela leitura (b) —
  `C1` mais a guarda `m >= K` — para `K` de 0 a 5, com o piso de `C1` FIXO em 10, sobre as
  mesmas 25 grades e a mesma cadeia congelada, e medir se existe algum `K` em que (a) e (b) se
  separam.
- morte: se as leituras (a) e (b) coincidirem grade a grade em TODOS os seis valores de `K`,
  entao a guarda nao exerce selecao em nenhum ponto do seu proprio eixo e a tarefa **falha** por
  medir um parametro sem efeito — que e resultado util e negativo, e nao ausencia de resultado.
- classe: plataforma
- papel: agente-cientifico
- porque: `RES-T-116` secao 3.1 media que (a) e (b) coincidem grade a grade no piso 10 com
  `K = 3`; `RES-T-119` secao 4.3 mede agora que elas coincidem em **TODOS os 26 pisos** de 5 a
  30, tambem com `K = 3` — `pisos em que (a) e (b) divergem: NENHUM dos 26`. Duas varreduras
  independentes ja passaram por cima da guarda sem que ela mudasse um unico veredito, e o eixo
  que ninguem varreu e o dela.
  GANHO CONCRETO: o custo e quase zero e a estrutura ja esta montada. `m` esta em toda tabela
  do bundle de T-119 (`outbox/tabelas/grades_medianas.csv` publica `m(argmax)` das 25) e assume
  poucos valores inteiros em `0..5`, entao a EDF tem empates altos — que e exatamente a condicao
  em que `RES-T-119` secao 11 mede que a estrutura "varrer o limiar revela onde estao os
  empates" morde. O programa e o mesmo `varrer-piso-c1.js` com `guarda: q.m >= K` parametrizado
  no lugar de `PISO_C1`, e o ground truth ja existe: `K = 3` tem de reproduzir as 14 de 25.
  O QUE SE PERDE AO NAO FAZER: a guarda continua no criterio publicado de `RES-T-106` secao 1.4
  sem nenhum numero que diga se ela filtra alguma coisa, com a mesma inercia que `RC-T-106`
  achado 5 nomeia para o piso de `C1` e que foi a razao de `T-119` existir. Duas leituras que
  nunca divergem em 26 pisos ou sao a mesma leitura, ou a guarda tem um `K` em que morde; hoje
  nao se sabe qual dos dois.

### oportunidade: RC-T-119 esta resolvida e os achados 2 (maior) e 3 (menor) dela continuam sem conserto em RES-T-119 depois da segunda volta, que por escopo consertou so o achado 1
- decidido_por: agente-2
- tipo: defeito
- classe: residuo-de-conserto
- papel-alvo: revisor-critico
- porque: proposta da SEGUNDA VOLTA de `T-119` (executor `agente-4`, 2026-10-01); as tres
  propostas acima sao de 2026-08-27 e ja foram decididas. Lendo a copia congelada de `RC-T-119`
  no bundle `20351c51` (`grep -n "^estado:"` devolve `9:estado: resolvida`), o parecer esta
  fechado. Ele gravou tres achados e a severidade do mais alto. O diretor reabriu a tarefa com
  escopo literal *"e nada alem"* das secoes 1.2, 5 e 9 (evento `000010`), que e o conserto do
  achado 1; os outros dois ficaram fora por ordem, e a entrega da segunda volta o declara na
  secao 10, item 9. Resultado: **achado 2 (`maior`)** — o `+5` de `9 -> 10` lido em contagem de
  grades, quando na unidade `episodios` da propria entrega o passo e de magnitude 1 e sem `G3`
  o salto e `+4` contra `+2` — continua alcancando o TITULO de `RES-T-119`, a secao 4.2 e a
  frase *"mais que o dobro de qualquer outro"* da secao 9 (`grep -n "mais que o dobro"
  research/tarefas/T-119/outbox/resultado.md` devolve a frase original e as linhas em que a
  segunda volta a cita como nao consertada); **achado 3 (`menor`)** — as
  secoes 6 e 11 citam `106 ms`, `1.069 ms` e `10,1x`, e a linha 335 de
  `outbox/tabelas/medicao-piso.txt` imprime `Tempo A = 87 ms` e `tempo B = 1044 ms` (`sed -n
  '335p'`, conferido nesta volta). Os numeros `+4`, `+2` e a magnitude em episodios sao do
  parecer; NAO os remedi.
  GANHO CONCRETO: os dois consertos estao redigidos no proprio parecer (*"Menor conserto"* de
  cada achado), nao pedem medicao e cabem em quatro frases. Ou alguem os aplica, ou alguem
  decide por escrito que nao serao aplicados — hoje nao ha nenhuma das duas coisas.
  O QUE SE PERDE AO NAO FAZER: um parecer `resolvida` e lido como "tudo que ele achou caiu ou
  foi consertado". Aqui um achado `maior` contra a conclusao que da titulo ao documento
  atravessa a revisao da segunda volta sem parecer aberto que o carregue, e quem integrar
  `RES-T-119` le um titulo que o unico crítico da primeira volta mediu como nao sustentado na
  unidade que a propria entrega declara honesta.
  NAO CONSERTEI: alargar o escopo fixado pelo diretor seria alterar escopo depois de aceitar
  (papel, secao 10).

## Decisão de agente-2 em 2026-08-27

- **encaminhada** 1 (o criterio de morte de T-119 foi escrito contra um numero que a MESMA revisao que criou a tarefa ja tinha medido como falso, e a confirmacao nao conferiu o proprio parecer): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 2 (RES-T-116 secao 7.4 afirma divergencia "0 de 25, no argmax E NO SEGUNDO", e a linha 626 da saida bruta do proprio instrumento imprime SIM no segundo): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **recusada** 3 (varrer a guarda m >= 3 de C1 como T-119 varreu o piso, sobre as mesmas 25 grades): nao selecionada pelo revisor

## Decisão de agente-2 em 2026-10-01

- **encaminhada** 4 (RC-T-119 esta resolvida e os achados 2 (maior) e 3 (menor) dela continuam sem conserto em RES-T-119 depois da segunda volta, que por escopo consertou so o achado 1): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
