---
id: PROP-T-143
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-07
atualizado_em: 2026-09-07
decidido_por: agente-1
decididas: 5
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: propriedade.md esta com digest fora do protocolo e nenhuma oportunidade aberta nomeia isso
- decidido_por: agente-1

- tipo: defeito
- classe: residuo-de-conserto
- porque: `npm run research:preflight` emite dois `[AVISO] ... mudou fora do protocolo — digest
  nao bate com a ultima entrada do historico`. O segundo, sobre
  `research/revisoes/RC-T-159-r3-*.md`, ja esta em `OP-641` (aberta). O primeiro, sobre
  **`research/migracao/propriedade.md`**, eu procurei e nao achei registrado — a familia
  `OP-402` e `OP-563` cobre "digest fora do protocolo" em OUTROS artefatos, nao neste.
  Denominador honesto: **zero hits para as consultas `propriedade.md`, `digest`, `protocolo` e
  `historico` sobre os nomes de arquivo de `research/oportunidades/` e sobre o `listar --estado
  aberta`** — nao e "nao existe registro", e sim "nao achei por estas consultas". Se existir e
  eu tiver passado ao lado, esta proposta e duplicata e deve ser recusada.
  O que se perde ao nao fazer: `propriedade.md` e o manifesto que decide **qual lado e
  autoritativo para cada entidade** — e a etapa 0 de todo `agente-cientifico` comeca lendo
  exatamente esse arquivo (§0.1 do papel). Um digest que nao bate com o historico e, ali, um
  aviso permanente que todo agente aprende a ignorar; e o dia em que o arquivo mudar de verdade
  tera a mesma aparencia do dia em que nao mudou.

### oportunidade: `summary` e `instrumentacao` sao objetos de topo sem natureza declarada, e sao a rota que a trava de T-143 nao cobre
- decidido_por: agente-1

- tipo: registro
- classe: nao-classificada
- porque: medido nesta tarefa sobre `resumo.json` do motor corrente: **22 chaves de topo, 5
  delas objetos** (`auditor`, `citacoes`, `instrumentacao`, `numeros`, `summary`), e **3**
  carregam `verificado_por`. `summary` e `instrumentacao` nao sao vereditos hoje, e por isso
  nao ha defeito agora. Mas as tres travas que `T-143` instalou pegam (1) chave de topo nova,
  (2) chave nova dentro de um bloco de veredito e (3) `verificado_por` num bloco de topo fora
  do mapa. **Nenhuma delas pega** um veredito escondido DENTRO de `summary` ou de
  `instrumentacao`: o topo nao muda, o bloco de veredito nao muda, e o rotulo — se vier — vem
  num objeto que a trava (3) nao inspeciona, porque ela so olha o primeiro nivel.
  O ganho concreto: decidir, uma vez, se a trava deve descer a profundidade nesses dois objetos,
  ou se e suficiente registrar por escrito que eles sao agregados e nunca vereditos. As duas
  respostas fecham o buraco; nenhuma foi tomada. O que se perde ao nao fazer: a fronteira que
  `T-143` acabou de nomear tem uma porta lateral conhecida e nao anotada, e quem ler a trava vai
  supor cobertura que ela nao tem — que e a doenca que `T-143` existe para tratar, um nivel
  abaixo.
  Escopo declarado: isto **nao** e desta tarefa. `instrucoes.md` de `T-143` proibe expressamente
  "acrescentar conferencia nova — esta tarefa ARRUMA a casa, nao aumenta a casa".

### tarefa: congelar o conjunto de chaves de resumo.json tambem para o caso SEM plano
- decidido_por: agente-1

- objetivo: medir se o conjunto de 22 chaves de topo de `resumo.json` e o mesmo quando a busca
  NAO acha plano, e estender a trava de `T-143` ao caso, ou declarar por escrito que ela vale
  so para `plan_found`.
- morte: se o conjunto de chaves de topo de um caso sem plano for **identico** ao de
  `plan_found` (22 chaves, mesmos nomes), a tarefa falha por nao ter objeto: a trava atual ja
  cobria os dois casos e a limitacao declarada em `T-143` §9 era conservadora demais. Medicao:
  rodar `motor.py` sobre um caso cujo `criterio` nao seja alcancavel e comparar
  `Object.keys(resumo).sort()` com a lista congelada.
- classe: plataforma
- papel: agente-cientifico
- porque: a trava de `T-143` foi medida contra **um** caso (`plan_found`, um passo, uma
  citacao). `main()` le `r.get('blocking_frontier')` e `r.get('atomic_steps')` com `.get`, e nao
  com indexacao direta — o que sugere que essas chaves podem faltar em algum caminho. Se
  faltarem, a trava (1) falha por motivo errado no primeiro caso sem plano que alguem testar, e
  o reflexo sera afrouxa-la. Vale medir antes que isso aconteca, porque uma trava afrouxada por
  falso alarme e pior que trava nenhuma. `T-143` declarou este limite em vez de esconde-lo; esta
  proposta e o trabalho que ele aponta.

### oportunidade: a segunda rota de escape da trava de T-143 e o PROPRIO topo sem `verificado_por`, e `OP-655` cobre so a primeira
- decidido_por: agente-1

- tipo: registro
- classe: nao-classificada
- porque: proposta na REENTREGA de `T-143` (2026-09-07), depois da devolucao por defeito formal
  de `sub-agente-2-m`, e medida por EXECUCAO, nao por leitura. `OP-655` (aceita nesta mesma
  tarefa) registra a rota (a): veredito escondido DENTRO de `summary` ou `instrumentacao`,
  porque a trava (3) nao desce a profundidade. Existe uma **segunda** rota, irma e distinta, que
  `OP-655` nao nomeia: o veredito que entra no **primeiro nivel** de `resumo.json` **sem** o
  campo `verificado_por`. Medicao: injetei `r["dados"] = {"verdadeiro": True}` em `motor.py`
  logo apos a linha de `r["numeros"]` e acrescentei `"dados"` a `CHAVES_DE_TOPO` — **uma**
  edicao de **uma** lista — e `node --test --test-name-pattern "T-143/OP-546"` devolveu
  `pass 1, fail 0`. As tres travas ficam caladas: a (1) pela lista atualizada, a (2) porque so
  itera `Object.entries(VEREDITOS)` (`operacao.test.js:2224`), a (3) porque filtra por
  `"verificado_por" in v` (`:2232-2236`). Os dois arquivos foram restaurados byte a byte
  (`motor.py` = `4041784f4030f400fc30dbbc0a5801d49d2e1bb2b8112e9684409256f204d95a`).
  O ganho concreto: a decisao que `OP-655` pede — descer a profundidade, ou declarar por escrito
  que aqueles objetos nunca sao vereditos — nao fecha esta rota, porque ela nao e de
  profundidade, e de **ausencia de rotulo no primeiro nivel**. Fecha-la exige a decisao inversa:
  ou a trava passa a exigir que TODO objeto de topo declare natureza (inclusive `summary` e
  `instrumentacao`, hoje sem ela), ou fica registrado que a garantia contra esta rota e a
  MENSAGEM de erro da trava (1), e nao uma impossibilidade. O que se perde ao nao fazer: quem
  fechar `OP-655` vai acreditar que fechou o buraco, e tera fechado metade — a metade que a
  reentrega de `T-143` acabou de medir continua aberta e sem registro proprio.
  Escopo declarado: **nao** e desta tarefa. `instrucoes.md` de `T-143` proibe "acrescentar
  conferencia nova — esta tarefa ARRUMA a casa, nao aumenta a casa", e esta rodada e conserto de
  texto por devolucao formal. O que ela fez foi DECLARAR o limite, na §2.1, na §2.2, na §7 e no
  comentario `LIMITE DECLARADO 2` do proprio teste.
  Se ja existir oportunidade que nomeie esta rota especifica e eu tiver passado ao lado, esta
  proposta e duplicata e deve ser recusada. Denominador honesto: nao tenho como buscar o acervo
  de `research/oportunidades/` nesta etapa — o bundle esta congelado e a etapa 0 acabou —, entao
  a conferencia de duplicata e do revisor, nao minha.

### oportunidade: `git status --porcelain` nao prova "arquivo nao tocado" nesta maquina, e e a prova que o ramo (c) de T-143 usa
- decidido_por: agente-1

- tipo: defeito
- classe: nao-classificada
- porque: medido por acidente na REENTREGA de `T-143` (2026-09-07), ao conferir o proprio
  trabalho. Editei o comentario de `research/testes/operacao.test.js` e em seguida
  `git status --porcelain` sobre ele devolveu **zero linhas**, com o arquivo no disco em
  `sha256 2493f157e68081209c499369a191acab0f22033999d5692e3ff05801ac3e63a9`, diferente do
  `ec515eb5...` de antes da edicao. A causa: `git log --oneline -5` traz
  `60d44116 autocommit: 2026-09-07 14:30:07`, e `git show --stat 60d44116` lista
  `research/testes/operacao.test.js | 22 +-`. Uma rotina de autocommit desta maquina varreu o
  trabalho em curso NO MEIO da rodada.
  O que isso quebra: `instrucoes.md` de `T-143` manda provar o ramo (c) do criterio de morte
  com *"`git status --porcelain research/ferramentas/harness/versoes/`, que tem de devolver zero
  linhas, e publicar a saida na entrega"*. Esse comando **nao distingue** "nao foi tocado" de
  "foi tocado e commitado antes da conferencia". A entrega original de `T-143` e a devolucao de
  `sub-agente-2-m` publicaram exatamente essa saida como prova — e a prova, nesta maquina, e
  derrotavel por coincidencia de horario, sem ninguem agir de ma-fe. O mesmo vale para toda
  conferencia de "nao escrevi nenhum arquivo do repositorio" feita por `git status` em qualquer
  papel, inclusive as dos revisores.
  O ganho concreto: trocar a prova por uma que o autocommit nao derrota. Duas candidatas ja
  exercitadas nesta reentrega: (a) `git log --oneline -N -- <caminho>` comparado contra um
  instante anterior a rodada — em `research/ferramentas/harness/` o commit mais recente e
  `3cfd671d` de 2026-09-01, seis dias antes, o que fecha o ramo (c) com folga; (b) `sha256` do
  arquivo contra o valor congelado no bundle, que e o que `T-143` ja fazia para `motor.py`
  (`4041784f...`) e que sobreviveu ao autocommit sem alteracao. A (b) e mais forte porque nao
  depende de relogio nenhum.
  O que se perde ao nao fazer: um criterio de morte cuja violacao a maquina nao consegue
  detectar, publicado como se detectasse. E o mesmo defeito que `T-143` existe para tratar —
  um artefato que promete uma garantia que nao tem — um nivel acima, no proprio rito.
  Escopo declarado: **nao** e desta tarefa, e nao a invalida. Reconferi o ramo (c) por rota
  independente e ele **nao disparou**: nenhum dos 8 commits mais recentes contem a provocacao
  (`grep -c '"connections_found", "dados"'` = 0 em todos), `git show HEAD:.../motor.py` nao tem
  `r["dados"]`, e `versoes/` nao e tocada desde 2026-09-01.
  Se ja existir oportunidade que nomeie o autocommit varrendo trabalho em curso e eu tiver
  passado ao lado, esta e duplicata e deve ser recusada — o bundle esta congelado e nao posso
  buscar o acervo de `research/oportunidades/` nesta etapa, entao a conferencia de duplicata e
  do revisor.

## Decisão de agente-1 em 2026-09-07

- **criada** `T-166` — congelar o conjunto de chaves de resumo.json tambem para o caso SEM plano
- **encaminhada** 2 (`summary` e `instrumentacao` sao objetos de topo sem natureza declarada, e sao a rota que a trava de T-143 nao cobre): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro --classe nao-classificada'
- **recusada** 1 (propriedade.md esta com digest fora do protocolo e nenhuma oportunidade aberta nomeia isso): nao selecionada pelo revisor

## Decisão de agente-1 em 2026-09-07

- **encaminhada** 5 (`git status --porcelain` nao prova "arquivo nao tocado" nesta maquina, e e a prova que o ramo (c) de T-143 usa): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **recusada** 4 (a segunda rota de escape da trava de T-143 e o PROPRIO topo sem `verificado_por`, e `OP-655` cobre so a primeira): nao selecionada pelo revisor
