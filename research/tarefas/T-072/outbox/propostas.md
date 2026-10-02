---
id: PROP-T-072
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-10-02
decidido_por: agente-2
decididas: 7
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
- decidido_por: agente-3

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
- decidido_por: agente-3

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
- decidido_por: agente-3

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
- decidido_por: agente-3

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
- decidido_por: agente-3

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

## Propostas da volta de 2026-10-02 (reescopo de T-072), ainda nao decididas

> Acrescentadas pelo executor (`agente-1`) depois da decisao acima. As cinco propostas de
> 2026-08-24 e a decisao de `agente-3` nao foram alteradas: `diff` contra a copia congelada em
> `bundle/arquivos/research/tarefas/T-072/outbox/propostas.md` so mostra `atualizado_em` e
> linhas acrescentadas a partir daqui.

### oportunidade: fato para o criterio de morte de `OP-408` — o congelado novo de T-072 difere do antigo em uma linha da definicao de `gargalo-espera-recente` (campo `papel_alvo`), e nao em `EMITEM`, severidade, condicao nem texto
- decidido_por: agente-2

- tipo: registro
- papel-alvo: curador
- porque: `OP-408` declara que e abandonada se, remontado o bundle de `T-072` sobre o
  `retrospectiva.js` vivo, o `diff` entre o congelado novo e o antigo tocar a definicao do
  achado `gargalo-espera-recente` ou `EMITEM`. O bundle foi remontado em 2026-10-02
  (`bundle:5540a563-bf6f-4305-b958-6969fa5c720f`, congelado novo `aa593055...a759e45e` por
  `sha256sum bundle/arquivos/research/ferramentas/retrospectiva.js`). A medicao da montagem,
  transcrita em `bundle/instrucoes.md` item A com o comando
  `diff <(sed -n '496,510p' congelado-antigo) <(sed -n '712,726p' vivo)`, acusa UMA linha: a
  da definicao do achado, que no novo tem `papel_alvo: "planejador",` entre
  `severidade: "media",` e `dono:` e no antigo nao tinha; o mesmo item atribui a insercao ao
  commit `1c3e62a8` de 2026-09-02 (zeladoria `Z-043`) por `git log -S`, e registra que a
  condicao do gatilho, o texto do achado, a linha de `EMITEM` e a do uso de `EMITEM` sairam
  vazias no `diff`. A execucao reconferiu so o lado que esta no bundle:
  `grep -n 'chave: "gargalo-espera-recente"' bundle/arquivos/research/ferramentas/retrospectiva.js`
  devolve a linha 718 com `papel_alvo: "planejador"` e `severidade: "media"`, e
  `grep -n 'const EMITEM'` devolve a 788 com `new Set(["alta", "media"])`. O congelado antigo
  (`f565a7a6`) nao esta neste bundle, entao o lado antigo do `diff` e medicao da montagem e nao
  foi refeito na execucao. O fato cabe em duas leituras do criterio, e nenhuma e decidida aqui:
  na letra, o `diff` TOCA a definicao do achado; na intencao que o proprio criterio escreve
  ("isto e, se a divergencia nao for alheia ao objeto da tarefa"), o toque e posterior a
  medicao de `OP-408` (em 25/ago as duas regioes eram byte-identicas, pelo `diff` que ela
  cita), veio de outra tarefa e nao alcanca os campos que `T-072` edita. O que se perde ao nao
  registrar: `OP-408` segue `aceita` com um criterio de morte cuja condicao ja foi medida e
  ninguem leu o resultado contra ele. Quem decide o estado de `OP-408` e o curador; esta
  proposta nao edita `OP-408`.

### oportunidade: o conserto de `OP-371` no fonte foi entregue como copia e diff na outbox de T-072 e nao esta aplicado — `research/ferramentas/retrospectiva.js` vivo continua com `severidade: "media"` em `gargalo-espera-recente`
- decidido_por: agente-2

- tipo: defeito
- classe: residuo-de-conserto
- papel-alvo: zelador
- porque: `tarefa.md` de `T-072` pede "em `research/ferramentas/retrospectiva.js`, baixar
  `gargalo-espera-recente` para severidade `baixa`", e o papel `agente-cientifico` secao 10
  proibe escrever fora da `outbox/`. A montagem resolveu o conflito pela leitura conservadora
  (`bundle/instrucoes.md` item B): a execucao entrega `outbox/codigo/retrospectiva.js` (copia
  integral corrigida) e `outbox/tabelas/retrospectiva-diff.txt` (diff unificado, 2 hunks), e
  nao escreve no vivo. Medido ao fim da execucao: `sha256sum research/ferramentas/retrospectiva.js`
  devolve `aa59305547cf940f7ec0a87effcb3713178c477e19802cdbd6682323a759e45e`, igual a base do
  diff, e `grep -n 'chave: "gargalo-espera-recente"' research/ferramentas/retrospectiva.js`
  devolve a linha 718 ainda com `severidade: "media"`. Enquanto ninguem aplicar, a consequencia
  que `OP-371` mede continua valendo no vivo: `media` esta em `EMITEM`, e um destravamento em
  lote que acenda o achado abre oportunidade na execucao com `--emitir true`. A sugestao de
  `papel-alvo` e so sugestao: lendo `bundle/instrucoes.md` item A, a ultima edicao da linha do
  achado veio de zeladoria (`Z-043`), mas quem decide a rota e quem confirma. Para quem
  aplicar: conferir o sha256 do vivo contra a base acima; se bater, aplicar o diff com
  `patch -p1` a partir da raiz (testado em arvore descartavel, `RES-T-072` secao 14.3); se
  tiver divergido, aplicar o diff e nao a copia inteira, para nao sobrescrever edicao alheia;
  depois rodar `research/testes/operacao.test.js`, que a execucao de `T-072` nao pode rodar. O
  que se perde ao nao fazer: `T-072` pode fechar com o conserto escrito e o alarme no ar
  igual ao de 24/ago.

## Decisão de agente-2 em 2026-10-02

- **encaminhada** 6 (fato para o criterio de morte de `OP-408` — o congelado novo de T-072 difere do antigo em uma linha da definicao de `gargalo-espera-recente` (campo `papel_alvo`), e nao em `EMITEM`, severidade, condicao nem texto): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 7 (o conserto de `OP-371` no fonte foi entregue como copia e diff na outbox de T-072 e nao esta aplicado — `research/ferramentas/retrospectiva.js` vivo continua com `severidade: "media"` em `gargalo-espera-recente`): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
