---
id: OP-651
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: sem_desfecho
origem: T-159 (fechamento, por sub-zelador-1 no papel zelador, ordem do dono): OP-626 ficou em_tarefa apontando para T-159 concluida e nao pode ir a encerrada porque nada a resolveu
papel_alvo: diretor
criado_em: 2026-09-07
medido_em:
  - research/evidencias/oportunidade-em-tarefa-sem-desfecho.js@b342cdbb9357
  - research/ferramentas/oportunidades.js@1d69b0004e0c
  - research/ferramentas/planejar.js@b3ee4cf2f3ab
  - research/ferramentas/retrospectiva.js@840ed268f04c
  - research/ferramentas/tarefas.js@2c27f29303c9
atualizado_em: 2026-09-07
---

# OP-651 — nada na maquina move uma oportunidade de em_tarefa quando a tarefa dela termina: 15 das 28 em_tarefa apontam para tarefa terminal, e o unico medidor que existe alcanca 1 delas e so escreve prosa

## Oportunidade

A maquina de estados da oportunidade — `aberta -> aceita -> em_tarefa -> encerrada`, declarada
na secao 5 de `research/governanca/protocolos/oportunidades.md` — tem **entrada** automatica em
`em_tarefa` e **nenhuma saida**: nenhum caminho de codigo deste repositorio le o desfecho da
tarefa derivada para mover a oportunidade quando essa tarefa chega a `concluida`, `falhou` ou
`cancelada`, e nenhum portao ou varredura recusa o par inconsistente.

**Falseavel:** o enunciado cai inteiro se existir (a) um caminho que, na transicao terminal de
uma tarefa, escreva o campo `estado` da oportunidade de origem, ou (b) um portao que recuse a
transicao terminal enquanto ela nao for escrita, ou (c) uma varredura de alcance geral que
falhe ou bloqueie por causa do par. Um relatorio em prosa nao satisfaz nenhum dos tres.

## Por que vale

**Quem escreve o campo `estado` de uma oportunidade, medido em 2026-09-07** com
`grep -rn 'estado:' research/ferramentas/*.js | grep -i replace` mais
`grep -rn 'estado: em_tarefa\|estado: encerrada\|estado: aceita\|estado: recusada\|estado: aberta' research/ferramentas/*.js`:

| escrita | onde | disparada por |
|---|---|---|
| `estado: aberta` | `research/ferramentas/oportunidades.js:176` | criacao da OP |
| `estado: em_tarefa` | `research/ferramentas/planejar.js:376` | triagem do planejador |
| `estado: encerrada` | `research/ferramentas/oportunidades.js:365` | **so** alguem digitar `oportunidades.js encerrar` |

As outras duas linhas que o `grep` devolve — `research/ferramentas/revisao-critica.js:143` e
`research/ferramentas/zeladoria.js:301` — escrevem parecer e item de zeladoria, nao oportunidade.
`aceita` e `recusada` **nao aparecem como escrita de nenhuma ferramenta**: os 132 `aceita` e os
31 `recusada` do acervo foram postos a mao.

**O residuo que isso produz**, medido por gerador proprio versionado
(`node research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`, 2026-09-07):

```
647 oportunidades: 389 encerrada, 132 aceita, 67 aberta, 31 recusada, 28 em_tarefa
das 28 em_tarefa, por dois caminhos de vinculo independentes:
  15 ORFAS  — toda tarefa vinculada esta em estado TERMINAL de tarefas.js:38
              OP-004 T-013:concluida  OP-018 T-032:falhou     OP-024 T-042:concluida
              OP-031 T-043:concluida  OP-032 T-044:concluida  OP-053 T-045:concluida
              OP-054 T-046:concluida  OP-056 T-048:concluida  OP-057 T-049:concluida
              OP-085 T-050:concluida  OP-119 T-054:concluida  OP-121 T-055:concluida
              OP-564 T-146:concluida  OP-602 T-151:concluida  OP-626 T-159:concluida
   4 VIVAS   — OP-577 T-158:criada (e T-001:cancelada)  OP-581 T-147:criada
               OP-591 T-148:em_conformidade             OP-598 T-150:bloqueada
   9 SEM CLASSIFICAR — nenhum dos dois caminhos as alcanca (OP-003 007 008 009 010 011
                       012 015 105). NAO sao contadas como orfas.
```

**Os dois caminhos, e por que sao independentes.** O caminho A le a linha
`Oportunidade de origem: ... (OP-NNN)` que `planejar.js:342` cunha no corpo da tarefa; ele
alcanca so **18 das 163** tarefas, porque a convencao e recente. O caminho B le o carimbo
`Encaminhada para T-NNN` que `planejar.js:379` grava na secao `## Decisao` da propria
oportunidade, mais a linha equivalente no `.log.md` companheiro (`planejar.js:395`) — outro
arquivo, escrito por outra linha do mesmo ato. O caminho B sozinho recuperou **5** OPs que o A
nao enxergava (`OP-004`, `OP-053`, `OP-054`, `OP-085`, `OP-121`), e as cinco sao orfas.

**Onde a maquina teria gancho, e o que ela faz com ele hoje.** Medido lendo os arquivos e
conferindo com `grep -rn "em_tarefa" research/ferramentas/*.js`:

- `research/ferramentas/tarefas.js` **ja le** o estado de oportunidade — `estadoDaOportunidade`
  (linha 349), `bloqueiosAbertos` (366) e `oportunidadeDoUltimoBloqueio` (381) — mas **so** para
  a oportunidade **causadora de bloqueio**, e so para leitura. A oportunidade de **origem** nao
  e lida em transicao nenhuma, e `tarefas.js` nao escreve em `research/oportunidades/`;
- `research/ferramentas/retrospectiva.js` tem a **unica** varredura que ja sabe reconhecer o
  sintoma: `medirNaoAplicado` (linhas 969-1009) emite, na linha 999, o texto *"T-NNN ja e
  `<status>` e a oportunidade nao fechou — a fila aponta para o passado"*. **Duas limitacoes
  medidas:** ela filtra por `origem` comecando em `retrospectiva:` (constante `MARCA`, linha
  782; limite declarado nas linhas 868-870), e o acervo tem **2** OPs com essa marca — ela
  alcanca **1** das 15 orfas e **14 ficam fora**. E o que ela produz e **prosa num relatorio**:
  nao transiciona estado, nao falha portao, nao entra em fila;
- `research/ferramentas/oportunidades.js` na projecao (`renderQueue`) junta `aceita` e
  `em_tarefa` na mesma secao "Aceitas", entao a fila legivel nao distingue as 15 do resto;
- `oportunidades.js encerrar` **exige `--motivo` com 20+ caracteres** e nao tem como ser
  chamado por engano: em 389 encerradas, **171** tem `oportunidades.js encerrar` no `.log.md`
  (`grep -l "oportunidades.js encerrar" research/oportunidades/OP-*.log.md | wc -l`). As outras
  218 foram fechadas por outro caminho — a mao, ou por ferramenta anterior a convencao do log.

**O que se perde ao nao fazer, e o caso e vivo hoje.** `OP-626` esta `em_tarefa` apontando para
`T-159`, `concluida` — e **nao pode ir para `encerrada`**, porque a secao 5 do protocolo e a
regra do schema exigem apontar o que a resolveu, e nada a resolveu: `T-159` foi reescopada para
publicar a correcao textual da entrega e o proprio corpo de `research/tarefas/T-159/tarefa.md`
declara que **nao** instala o conserto e **nao** encerra `OP-626`. O achado que `OP-626` nomeia
— a faixa `executando`/`reivindicada` sem freio — segue de pe e hoje so vive em `RC-T-159-r2`
(aberto) e numa nota de triagem em `OP-632`. Com o rotulo errado, a triagem seguinte pode ler
"`em_tarefa`, ja tem dono" e encerrar por cobertura, e a classe fica sem freio.

## Custo estimado

**A medicao e barata; o que e caro e a decisao, e ela nao e de quem registra.** Este item
nomeia tres perguntas em aberto e **nao decide nenhuma** — por isso `papel_alvo: diretor`:

1. **Qual e o estado certo** para uma oportunidade cuja tarefa terminou sem resolve-la?
   `encerrada` mente, porque nada a resolveu e o schema exige apontar o artefato resolvedor.
   Voltar a `aceita` perde o registro de que ja teve tarefa. Voltar a `aberta` perde a decisao
   do planejador. Talvez falte um estado no protocolo; talvez baste uma varredura que reclame.
   Mudar a lista de estados muda norma, e norma e do dono (`zelador.md` secao 5,
   `escalada-ao-dono.md` secao 1);
2. **Quem deveria mover.** O integrador ao concluir? Um portao na transicao terminal de
   `tarefas.js`? A varredura de `retrospectiva.js`, com o filtro `retrospectiva:` retirado? Os
   ganchos medidos acima existem; qual deles carrega o ato e escolha de escopo;
3. **O que fazer com o passivo ja formado.** Sao 15 orfas; lendo `criado_em` de cada documento,
   **12 sao de agosto** (de 2026-08-10 a 2026-08-16) e **3 de setembro** (`OP-564` em 09-01,
   `OP-602` em 09-04, `OP-626` em 09-06). Retroativo obrigatorio ja mordeu este repositorio duas
   vezes (`OP-019`, `OP-028`, citadas em `research/ferramentas/planejar.js:248`), entao "corrigir
   todas" nao e barato nem obviamente certo.

**O que encarece:** qualquer conserto que escreva estado automaticamente precisa decidir o que
fazer com tarefa `falhou` e `cancelada`, que nao sao o mesmo caso de `concluida` — `OP-018`
aponta para `T-032:falhou`, e ali a oportunidade quase certamente **nao** deve fechar.

## Orcamento

O criterio de morte nomeia **faixa** (a contagem de orfas), entao a conta vai declarada.

| item | conta | resultado |
|---|---|---|
| taxa do gerador desta OP | 3 execucoes cronometradas em 2026-09-07: 249, 241, 225 ms | **~0,25 s/rodada** |
| reproducao do numero central | 1 rodada | ~0,25 s |
| reproducao mais leitura dos 15 documentos citados | `15 x ~2 s` de leitura | ~30 s |
| levantamento dos 9 sem classificar por um terceiro caminho | leitura dirigida, 9 documentos | ~5 min |

**Teto declarado para a parte de MEDICAO: 15 minutos de tempo de parede**, em maquina nao
quiescente. Nada aqui exige GPU, rede, Ollama nem execucao de `despertar`. O custo real da
tarefa derivada esta na **decisao** das tres perguntas acima, que nao tem orcamento de relogio.

## Critério de morte

A tarefa derivada **falha** se:

1. a reproducao por caminho proprio **nao** confirmar a faixa: se `orfas` vier abaixo de 10 ou
   se qualquer uma das 15 listadas tiver, no disco daquele dia, tarefa vinculada em estado
   **nao** terminal, a medicao central caiu e o item volta ao diretor em vez de crescer;
2. for encontrado **um** dos tres refutadores do enunciado — escrita automatica do `estado` da
   oportunidade de origem na transicao terminal, portao que a exija, ou varredura de alcance
   geral que falhe por causa do par. Achar qualquer um deles **encerra** este item por engano
   de premissa, e isso e desfecho legitimo;
3. a entrega **decidir** qual estado e o certo em vez de instruir a decisao: escolher entre
   `encerrada`, `aceita`, `aberta` ou estado novo muda a secao 5 de
   `research/governanca/protocolos/oportunidades.md`, que e norma, e norma e do dono. Entrega
   que a altera sem decisao do dono falhou, mesmo que o conserto funcione;
4. a entrega mexer em `OP-626`, `OP-632`, `RC-T-159-r2` ou `T-161` para "arrumar o rotulo" antes
   de a decisao 1 existir. `OP-626` e o caso vivo que este item protege, nao o que ele conserta.

## Busca de duplicata

Buscado em 2026-09-07 com `node research/ferramentas/busca-literal.js buscar` (nunca
`grep -i -F` junto, por `OP-598`; nao ha binario `rg`), sobre `research/oportunidades`,
`research/zeladoria` e `research/revisoes`, pelos termos `em_tarefa` (78 hits, quase todos a
linha de front matter), `aponta para o passado` (0), `encerrar a oportunidade` (0),
`ninguem encerra` (0), `estado da oportunidade` (4), `revalida` (10), `transicao terminal` (4),
`ciclo nao fecha` (0), `fila aponta` (1). Mais `ls research/zeladoria/` inteiro (59 itens) e
`grep` por `oportunidade` nos nomes.

Vizinhas, e **nenhuma e duplicata**:

- **`OP-428`** (`aceita`) — *"entrega cita oportunidade pelo estado e nada revalida o estado na
  hora de escrever"*. Objeto **oposto pelo lado**: la o defeito e do **leitor**, que copia para
  a prosa de uma entrega um estado que envelheceu (`papel_alvo: revisor-critico`); aqui o
  defeito e da **maquina**, que nunca produz o estado novo. Consertar `OP-428` inteiro — obrigar
  toda entrega a revalidar o que cita — deixaria as 15 orfas exatamente onde estao, porque o
  valor revalidado continuaria sendo `em_tarefa`;
- **`Z-003`** (`resolvida`, alvo `research/ferramentas/oportunidades.js`) — *"encerrar
  oportunidade nao olha os pareceres bloqueantes que a citam"*. E sobre o que o ato de encerrar
  **confere quando alguem o executa**; aqui o problema e que ninguem e nada o executa;
- **`OP-477`** — *"a faixa de zelador nao tem transicao terminal"*. Mesma **forma** (entrada sem
  saida), outro objeto: a faixa da escada do despertar, nao a maquina de estados da oportunidade;
- **`OP-564`** (`em_tarefa`, `T-146:concluida` — ela mesma uma das 15) e **`OP-565`** tratam do
  degrau 12 do despertar servir tarefa bloqueada sem olhar se a causa caiu. Consomem o estado da
  OP; nao o escrevem;
- `research/revisoes/`: nenhum parecer aberto encontrado citando `planejar.js:376` ou o par
  `em_tarefa` + tarefa terminal.

### O que NAO se sustenta, e fica declarado

- **Um relato de integrador disse que `OP-577`/`T-141` era uma segunda instancia deste defeito.
  E falso, e foi conferido:** o carimbo de `## Decisao` de `OP-577` diz `T-158`, e
  `research/tarefas/T-158/tarefa.md` esta em `criada` — viva. `OP-577` esta `em_tarefa` com
  razao, e este item **nao** a conta como orfa. `T-141` cita `OP-577` no corpo, mas nao e a
  tarefa de origem dela;
- **`OP-577` traz um segundo achado que eu NAO investiguei.** O `.log.md` dela registra **dois**
  encaminhamentos do `planejar.js` no mesmo dia — linha 24, `T-001`; linha 27, `T-158` — e
  `T-001` esta `cancelada`. Nao sei se foi retomada de plano, colisao ou defeito de
  `planejar.js`, e **nao medi**. Fica anotado como coisa a olhar, nao como afirmacao;
- **As 9 `sem classificar` nao sao orfas, e nao sao negadas como orfas.** Os dois caminhos de
  vinculo que eu implementei nao as alcancam, so isso. Sao antigas (`OP-003` a `OP-015`, mais
  `OP-105`), provavelmente anteriores as duas convencoes. Um terceiro caminho — os eventos de
  tarefa, por exemplo — pode classifica-las; eu tentei os eventos e **descartei**, porque o
  campo `oportunidade:` que eles carregam (103 arquivos) registra a causa de **bloqueio** e nao
  a origem, entao usa-lo produziria vinculo falso;
- **O estado da tarefa foi lido da projecao `tarefa.md`, nao reduzido dos eventos.** Se alguma
  projecao estiver divergindo da cadeia, o rotulo dessa linha esta errado. `tarefas.js:966` tem
  o portao `PROJECTION_MISMATCH`, mas eu **nao o rodei** sobre as 163 tarefas;
- **Nao medi quantas das 389 `encerrada` foram fechadas com a tarefa ainda viva** — o defeito
  simetrico. Uma varredura simetrica e barata e nao foi feita nesta rodada;
- **Nao conferi se o roteamento de fila esta certo para este item.** `zelador.md` secao 2 manda
  achado que muda `research/ferramentas/` ou `research/governanca/` para a fila de zeladoria, e o
  conserto deste toca as duas; ele nasce como oportunidade por **ordem direta do dono** e porque
  `zelador.md` secao 5 manda promover o que muda norma ou exige decidir escopo. `rotaDoTitulo` de
  `oportunidades.js` nao o desviou porque o titulo nao nomeia arquivo com extensao — ou seja, o
  roteador **nao** endossou a escolha, so nao a viu. Quem triar pode discordar;
- **Nao registrei isto por `propor.js`, e a ordem citava essa ferramenta.** Conferido com
  `node research/ferramentas/propor.js --help`: ela escreve proposta na `outbox/` de uma tarefa
  (`--task-dir`) e quem cria de fato e outro ator ao `confirmar`. Nao ha tarefa minha nesta
  rodada e o zelador nao pode confirmar as proprias propostas, entao o registro sairia da rodada
  sem existir. Usei `oportunidades.js criar`, que e o comando que `zelador.md` secao 3 nomeia.

## Decisão

**Aceita pelo planejador em 2026-09-07.** Encaminhada para `T-167`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**ACEITA. Planejador `agente-3`, 2026-09-07.**

### Critério declarado — as seis perguntas da seção 2 de `planejador.md`

Conferidas por comando meu, não herdadas do enunciado.

1. **Os critérios ainda estão vivos diante da evidência já escrita?** *Parcialmente, e a
   fraqueza fica nomeada.* Reproduzi por conta própria:
   `git ls-files research/evidencias/oportunidade-em-tarefa-sem-desfecho.js` devolve o caminho
   (versionado, saída 0), e `node research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`
   em 2026-09-07 (carimbo próprio `medido_em: 2026-09-07T15:43:08.066Z`) devolve **652**
   oportunidades — 389 `encerrada`, 132 `aceita`, 72 `aberta`, 31 `recusada`, 28 `em_tarefa` —
   e, das 28, **16 órfãs**, 3 vivas, 9 sem vínculo, sobre **165** tarefas lidas.
   **O número central do item já envelheceu no mesmo dia, e para cima:** o item registra 15
   órfãs e lista `OP-591` como VIVA com `T-148:em_conformidade`; hoje
   `research/tarefas/T-148/tarefa.md` linha 7 diz `estado_operacional: concluida`, e `OP-591`
   é a 16ª órfã. O critério de morte 1 **não dispara** (16 ≥ 10, e nenhuma das 15 listadas tem
   tarefa vinculada em estado não terminal): a faixa foi confirmada e subiu.
   **O corpus se moveu durante esta própria triagem, e o registro vai com as duas leituras.**
   Uma segunda execução do mesmo gerador, minutos depois, devolveu `total_oportunidades = 653`,
   `por_estado = {"encerrada":389,"em_tarefa":28,"aceita":132,"recusada":31,"aberta":73}`,
   `orfas = 16`, `tarefas_lidas = 166`. Mudaram só `aberta` (+1), o total (+1) e as tarefas
   lidas (+1), por escrita de outro ator na mesma janela. **As grandezas que carregam a decisão
   — 28 `em_tarefa`, 389 `encerrada` e 16 órfãs — não mudaram entre as duas leituras.**
   A fraqueza, declarada: o critério de morte 1, relido contra um gerador versionado,
   determinístico e com os 5 digests de `medido_em` **intactos** (`aferir` devolve
   `desatualizada: false`, 0 movidos, 0 sumidos), tem poder de falseamento quase nulo numa
   reexecução no mesmo dia — reproduzir não é validar. Quem sustenta o contrato é o
   **critério 2**, e só nos caminhos que o próprio item declara **não** ter rodado: o portão
   `PROJECTION_MISMATCH` (`research/ferramentas/tarefas.js:966`) sobre as 165 tarefas, e a
   varredura simétrica das 389 `encerrada` com tarefa ainda viva. A tarefa derivada é escopada
   nesses caminhos, e não na reexecução do gerador.
2. **Existe critério de morte?** Sim, quatro — e, atipicamente, já escritos no escopo da
   **tarefa** e não no da oportunidade ("A tarefa derivada **falha** se"). Herdá-los verbatim
   não inverte o sinal (a armadilha de `OP-226`), e por isso vão verbatim, como o dono pediu.
   Fica registrado o que eles são: **1 e 2 são medição; 3 e 4 são portão de conduta sobre a
   entrega**, não medição.
3. **O artefato existe ou é produzível?** Sim, e conferido: gerador versionado e intacto, mais
   652 documentos de oportunidade e 165 tarefas em disco.
4. **É duplicata?** Não. `planejar.triar` não recusa `OP-651` por duplicata, e **0 de 165**
   títulos de tarefa casam `\bOP-651\b`. Ver o achado abaixo: essa guarda é fraca por
   construção, e isso **não** muda a resposta hoje.
5. **O menor conserto já está nomeado?** **Não — e este é o único "não" estrutural.** Nomeá-lo
   exige escolher entre os três ganchos e entre os quatro estados-alvo, e isso é norma, isto é,
   do dono (`escalada-ao-dono.md` §1.1). A recusa que essa pergunta normalmente produz não se
   aplica porque **a tarefa que estou criando não é o conserto**: é medição, mais dossiê de
   decisão, mais especificação não aplicada, com teto de 15 minutos de tempo de parede
   declarado pelo próprio item. O custo que a pergunta 5 protege — tarefa exploratória cara —
   está capado no contrato.
6. **Cabe num ciclo?** Sim.

**Um "não" (pergunta 5), respondido por estreitamento de escopo, e nenhum segundo "não".** Duas
negativas bastariam para recusar; há uma.

### Motivo de aceitar, em vez de recusar ou deixar parado

`recusada` mataria um defeito real, reproduzido por comando meu, **vivo e crescendo dentro do
próprio dia** (15 → 16 entre o registro e esta triagem). E "deixar `aberta` esperando o dono"
não é saída: `research/governanca/protocolos/escalada-ao-dono.md` §2 diz, literalmente, que
*"aguardando o dono não é estado"* e que, na dúvida entre decidir e escalar, se **decide e se
registra**; a §4 do mesmo protocolo diz que o canal de pergunta ao dono **é a própria fila de
oportunidades**, e `OP-651` já está nela. O documento continua sendo o canal da decisão de
norma, com tarefa ou sem ela — criar a tarefa não a antecipa nem a substitui.

### Achado próprio desta triagem, que restringe o conserto e vai para o contrato

A guarda de duplicata de `planejar.triar` procura o id da oportunidade **no título da tarefa**,
e `tituloDeTarefa` monta o título a partir do texto **depois** do travessão — onde o id nunca
está. Medido: **18 de 165** títulos contêm algum `OP-NNN`, e todos por citação no corpo do
título ("filha de T-001, OP-..."), nenhum por ser a OP de origem. Logo **`estado: em_tarefa` é
hoje o único freio contra a recriação infinita da mesma tarefa** — exatamente o que o
comentário de `marcarEmTarefa` (`research/ferramentas/planejar.js:376`) diz que a marca existe
para impedir. Consequência para a pergunta 1 do item: **qualquer desfecho que mova a OP de
volta a `aceita` ou `aberta` reabre esse laço enquanto a guarda de duplicata não for
consertada** — isso é ordem de operações, não preferência, e é medição, não decisão de norma.

### Escopo da tarefa derivada

**Faz** — teto de **15 minutos de tempo de parede** para a parte de medição, conforme a seção
`## Orcamento` deste item, em máquina não quiescente:

1. reproduzir a faixa por caminho próprio, independente do gerador deste item;
2. rodar o portão `PROJECTION_MISMATCH` (`research/ferramentas/tarefas.js:966`) sobre as 165
   tarefas — o item declara não tê-lo rodado, e sem ele o rótulo de estado de tarefa em que
   toda a contagem se apoia não é confiável;
3. a varredura **simétrica** declarada e não feita: quantas das 389 `encerrada` foram fechadas
   com a tarefa ainda viva;
4. tentar um terceiro caminho de vínculo para as `sem classificar` que o campo `sem_vinculo` do
   gerador lista (`OP-003`, `OP-007`, `OP-008`, `OP-009`, `OP-010`, `OP-011`, `OP-012`,
   `OP-015`, `OP-105`), **sem** usar o campo `oportunidade:` dos eventos, que o item já
   descartou por registrar causa de bloqueio e não origem;
5. escrever o **dossiê de decisão** para o dono: para cada uma das três perguntas em aberto do
   item, as opções, o custo medido de cada uma e quantos documentos cada uma move — **sem
   escolher nenhuma**;
6. **especificar** o conserto sem aplicá-lo: qual gancho carrega o ato, o que acontece com
   tarefa `falhou` e com `cancelada` (que não são o mesmo caso de `concluida`), e um teste que
   falharia hoje. Especificação em texto; nada aplicado.

**Não faz:**

- **não decide** qual estado é o certo para oportunidade órfã — critério de morte 3: isso muda
  a seção 5 de `research/governanca/protocolos/oportunidades.md`, que é norma, e norma é do
  dono (`escalada-ao-dono.md` §1.1). A decisão de norma **não é da tarefa**;
- **não mexe** em `OP-626`, `OP-632`, `RC-T-159-r2` nem `T-161` — critério de morte 4;
- **não aplica** o conserto e **não move** o campo `estado` de oportunidade nenhuma;
- **não promove claim e não classifica** — a barra é `AGENTS.md` §2.5 e quem a atravessa é o
  `revisor-integrador`.

### Sobre o `papel_alvo: diretor`

**Triar isto é ato meu, e não do diretor.** `escalada-ao-dono.md` §2 traz uma tabela **fechada**
em que *"destino de oportunidade (`aceita`/`recusada`)"* é do `planejador`, e `DEC-004` §1 diz o
mesmo. `papel_alvo`, neste repositório, não roteia **quem tria**: roteia **o papel executor da
tarefa derivada** — mecanicamente, `planejar.js` o lê em
`role: options.papel || op.papel || "agente-cientifico"`. E "ir ao diretor sem tarefa" não é
uma saída disponível: a máquina de estados da seção 5 do protocolo não tem essa transição, e a
§2 da escalada proíbe inventar espera.

**Mas o roteamento declarado está errado, e eu o sobrescrevo com registro.**
`research/governanca/papeis/diretor.md` define o diretor como papel **por lab**, chamado quando
*"um lab está aberto e não tem tarefa viva"*, com postura de propor e extrapolar sobre o objeto
do lab, que escreve em `outbox/propostas.md` e **não executa `planejar.js`, `labs.js` nem
`oportunidades.js`**. Esta tarefa não tem lab, não é plano de pesquisa, e a decisão que o item
quer não é do diretor — é do dono. Servi-la ao diretor reproduz o modo de falha que o próprio
comentário de `planejar.js` nomeia (`OP-017`): quem a pegasse bloquearia por falta de
autoridade. Crio com `papel: agente-cientifico`, classe `plataforma` (por
`classeDaOportunidade`, tipo `defeito`). O **front matter do documento fica como está** —
corrigi-lo é reclassificação, não triagem — e a divergência fica registrada aqui em vez de
silenciosa.

O roteamento de **fila**, esse, está certo, ao contrário do que o item deixou em aberto:
`research/governanca/papeis/zelador.md` §5 diz que *item cujo conserto muda norma **sempre**
promove*, e o conserto deste muda norma. O item pertence à fila de oportunidades mesmo tocando
`research/ferramentas/`.

### Sobre a ironia: `OP-651` vira a próxima órfã

Enfrentada, e a resposta é **deixar acontecer, com a previsão registrada agora**.

Ao aceitar, `OP-651` vai a `em_tarefa` por `research/ferramentas/planejar.js:376`. Quando a
tarefa derivada chegar a estado terminal, nada a moverá — pelo próprio defeito que ela
descreve. **Correção de contagem:** já há **16** órfãs medidas hoje, não 15, então `OP-651`
será a **17ª**, não a 16ª.

Isso é **pré-registro, não acidente**, e é o teste mais barato do enunciado:

- se, depois de a tarefa derivada terminar, `OP-651` estiver `em_tarefa` apontando para tarefa
  em estado terminal, o enunciado ganha uma instância auto-observada, datada e **prevista antes
  de acontecer**;
- se ela **não** estiver, existe uma saída que este item afirma não existir — e isso é o
  **critério de morte 2** disparando, desfecho legítimo do item.

Fica explícito o que **não** se pode fazer com isso: encerrar ou reetiquetar `OP-651` à mão para
escapar da própria estatística seria o mesmo ato que o critério de morte 4 proíbe para `OP-626`.
A conferência da previsão é de quem ler a fila **depois** da tarefa — não é entrega da tarefa,
que termina antes da própria transição terminal e portanto não pode observá-la.

### O que eu NÃO conferi, e não estou afirmando

- **não rodei** o portão `PROJECTION_MISMATCH` sobre as 165 tarefas; o estado de tarefa que eu
  cito (`T-148: concluida`) foi lido da projeção `tarefa.md`, não reduzido dos eventos;
- **não fiz** a varredura simétrica das 389 `encerrada`;
- **não investiguei** o duplo encaminhamento de `OP-577` (`T-001` e `T-158` no mesmo dia) que o
  próprio item deixa anotado como não medido;
- **não rodei** `npm run research:preflight`, quebrado hoje por `OP-636`, de outro ator;
- **não julguei mérito** do defeito, **não classifiquei** nada e **não decidi** nenhuma das três
  perguntas de norma;
- **não li** o corpo de `OP-626`, `OP-632`, `RC-T-159-r2` nem `T-161`, de propósito.
