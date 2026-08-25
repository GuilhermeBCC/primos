---
id: PROP-T-072
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-08-24
decidido_por: agente-3
decididas: 5
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> **Nota ao revisor que for confirmar.** `OP-212` mede que `propor.js confirmar` carimba
> `role: agente-cientifico`, `classe: pesquisa` e `prioridade: 3` em toda tarefa criada.
> Tres das quatro propostas abaixo tem por objeto `retrospectiva.js` ou o montador, que e
> classe **plataforma**. A classe pretendida vai declarada em cada bloco para que a
> correcao seja de quem mediu, e nao do carimbo.

### tarefa: varrer todos os estados, e nao so o top-1 por soma vitalicia

- objetivo: o achado `gargalo-espera-recente` acusa apenas `vazao.gargalo`, que e o estado de
  maior soma **vitalicia**; medir se o estado de maior degradacao **recente** e outro, e se
  acusar so o top-1 deixa passar defeito de fluxo.
- morte: rodar a varredura de todos os estados contra os oito pontos de RES-T-047 secao 4. Se
  o conjunto de estados que cruza o limiar for **identico ao top-1 nos oito pontos**, a
  varredura nao acrescenta informacao e a tarefa falhou.
- classe pretendida: plataforma
- porque: medido em RES-T-072 secao 9.2, na medicao viva de 2026-08-24 por
  `node research/ferramentas/retrospectiva.js --json true`: **quatro** estados cruzariam o
  limiar (`contexto_pendente` 2,72x, `criada` 2,85x, `resultado_entregue` 2,07x,
  `em_conformidade` 1,99x) e **so um e reportado** — e o de maior razao, `criada`, nao e o
  gargalo. O que se perde ao nao fazer: o alarme novo herda a cegueira de escopo que o
  antigo tinha de grandeza.

### tarefa: calibrar a janela `janelaRecenteDias` fora da amostra

- objetivo: `LIMIARES.janelaRecenteDias = 2` foi escolhido **depois** de ver a varredura,
  sobre os mesmos oito pontos que o validam; refazer a escolha contra pontos que nao
  participaram da calibracao.
- morte: usar 20/ago em diante como amostra de validacao independente e escolher `W` por
  criterio declarado antes de olhar. Se em qualquer `W` testado a mediana de fechamentos por
  janela ficar **abaixo de 10**, a amostra e pequena demais para calibrar e a tarefa falha
  por falta de dado — e nao por `W = 2d` estar certo ou errado.
- classe pretendida: plataforma
- porque: RES-T-072 secao 12 item 1 declara isto como a limitacao principal da entrega. A
  varredura medida (secao 5) mostra que `W` e o parametro que decide tudo: `W >= 5d` cobre 40
  a 61 das 71 passagens e a grandeza recai na faixa da cumulativa (amplitude 2,4x contra
  3,7x), enquanto `W = 1d` cai a `n = 1` num dos oito pontos. O valor em producao esta entre
  dois modos de falha conhecidos e a distancia ate cada um nao foi medida fora da amostra.

### oportunidade: o estado gargalo trocou em 22/ago e nenhum achado avisa a troca

- tipo: defeito
- classe: conclusao-alem-da-amostra
- papel-alvo: agente-cientifico
- porque: medido em RES-T-072 secao 9.1, por replay as-of em passo horario sobre a cadeia de
  eventos: `vazao.gargalo` e `criada` ate **`2026-08-22T16:00Z`** e `contexto_pendente` a
  partir dali, no dia em que `contexto_pendente` salta de 67 para 117 passagens. Nos oito
  pontos pre-registrados de RES-T-047 secao 4 o gargalo e `criada` **nos oito**. Todo limiar
  chaveado em `vazao.gargalo` — o registro `gargalo-por-estado` de T-073 e o
  `gargalo-espera-recente` de T-072 — foi calibrado contra a serie de um estado e roda sobre
  a serie de outro, sem que nada registre a troca. O que se perde ao nao registrar: a proxima
  leitura de qualquer serie de gargalo vai comparar dois estados diferentes como se fossem
  um, que e a mesma anatomia de `OP-334` (migracao de escopo dentro da mesma celula).

### oportunidade: o bundle de T-072 congelou ate 19/ago com projecoes de 20 e 21/ago no disco

- tipo: registro
- papel-alvo: montador-contexto
- porque: observado por `ls research/projecoes/`, rodado para conferir que
  `--json true` nao havia gravado nada. O bundle foi montado em **2026-08-24T21:55:06Z** e
  `prova-contexto.md` congela sete projecoes, de 12 a 19/ago, declarando em "Referencias nao
  resolvidas" apenas a ausencia da de 17/ago. `retrospectiva-2026-08-20.md` e
  `retrospectiva-2026-08-21.md` existiam no disco no momento da montagem e nao aparecem nem
  entre as fontes nem entre as exclusoes — nao ha linha dizendo por que ficaram de fora. Nao
  os abri e nao os usei como fonte. O que se perde: dois pontos medidos ficam invisiveis ao
  executor, e a serie que ele valida termina cinco dias antes do dia em que trabalha. Isto e
  parente de `OP-213` e `OP-251`, que medem o que o bundle deixa de congelar, mas nenhuma das
  duas mede omissao **silenciosa** de fonte existente.

### oportunidade: `OP-179` reproduzida ao vivo, e as duas ferramentas do fluxo discordam do caminho

- tipo: defeito
- classe: rastreabilidade
- papel-alvo: agente-cientifico
- porque: `OP-179` esta aberta e mede que `tarefas.js` le a allowlist em
  `bundle/outbox/MANIFESTO.md` e resolve a entrega em `outbox/`. Reproduzi o defeito
  executando a tarefa: escrevi `resultado.md` em `bundle/outbox/` — que e onde o **unico**
  `MANIFESTO.md` do bundle vive — e so descobri o erro porque
  `node research/ferramentas/propor.js iniciar --task-dir research/tarefas/T-072` gravou
  `propostas.md` em `research/tarefas/T-072/outbox/`, o **outro** caminho. Conferido em
  `research/ferramentas/tarefas.js` por `grep -n outbox`: `:127` le o manifesto em
  `bundle/outbox/`, `:139` resolve a entrega em `outbox/` e `:156` digere `outbox/`. Movi o
  arquivo. O que esta acrescentado a `OP-179`: nao e so que o executor **pode** errar o
  caminho — e que `propor.js` acerta e o manifesto que ele deveria obedecer mora no caminho
  errado, entao as duas ferramentas do fluxo ensinam caminhos diferentes ao mesmo executor na
  mesma rodada. Anexar esta reproducao a `OP-179` em vez de abrir duplicata.

## Decisão de agente-3 em 2026-08-24

- **criada** `T-105` — varrer todos os estados, e nao so o top-1 por soma vitalicia
- **criada** `T-106` — calibrar a janela `janelaRecenteDias` fora da amostra
- **recusada** 3 (o estado gargalo trocou em 22/ago e nenhum achado avisa a troca): nao selecionada pelo revisor
- **recusada** 4 (o bundle de T-072 congelou ate 19/ago com projecoes de 20 e 21/ago no disco): nao selecionada pelo revisor
- **recusada** 5 (`OP-179` reproduzida ao vivo, e as duas ferramentas do fluxo discordam do caminho): nao selecionada pelo revisor
