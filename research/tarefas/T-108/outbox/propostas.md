---
id: PROP-T-108
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-06
atualizado_em: 2026-09-06
decidido_por: agente-3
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

### oportunidade: o corpo `## Instrucoes` de `T-108/tarefa.md` continua sendo a emenda de tres fragmentos truncados no primeiro newline, e o reparo de OP-452 so cobriu os dois campos do front matter
- decidido_por: agente-3
- tipo: defeito
- classe: residuo-de-conserto
- papel: zelador
- porque: **Medido nesta rodada, por leitura das duas fontes congeladas no bundle desta
  tarefa** (`bundle/tarefa.md` e `bundle/arquivos/research/tarefas/T-086/outbox/propostas.md`,
  `sha256 f4bfaccb312fdb33222b1cf32a3a413ba40f59ca44519e0dd4e66d88c8a48cca` conferido pelo
  meu `outbox/codigo/conferir-digests.js`), e nao herdado do briefing: o campo `porque` da
  proposta de origem tem **643 B** quando as quebras de continuacao sao normalizadas, e do
  que sobrevive no corpo `## Instrucoes` da `tarefa.md` sao **83 B** -- exatamente a primeira
  linha fisica do campo, prefixo estrito, **560 B perdidos, 87%**. O corte e no primeiro
  newline, nao numa fronteira semantica: o que sobra ("`T-086` mediu que o poder contra erro
  raro **e** demonstravel, e mediu isso em dois") e emendado ao criterio de morte tambem
  truncado ("...nenhum mutante de uma edicao do catalogo") e a linha de permissao, e o
  resultado le como um paragrafo inteiro e nao e. O mesmo corte atingiu os outros dois
  campos da mesma emenda: `objetivo` 76 B de 223, e `morte` 80 B de 355.
  **O que ja foi consertado, e o que nao foi:** o reparo aplicado em 2026-08-31 (evento
  `000008`) restaurou byte a byte os campos `objetivo` e `criterio_de_morte` **do front
  matter** -- conferi os dois contra a proposta congelada nesta rodada e os dois estao
  INTEGROS. O corpo `## Instrucoes` do mesmo arquivo ficou de fora. `OP-431` e `OP-452`
  estao ambas `encerrada` e nenhuma das duas nomeia o corpo: o achado esta **aberto e sem
  registro**, e e por isso que ele precisa de rota propria em vez de morrer dentro desta
  pasta.
  **O ganho concreto:** o contrato vinculante de uma tarefa e o front matter, e ele esta
  integro -- mas o corpo `## Instrucoes` e o que um agente le primeiro ao abrir a tarefa, e
  hoje ele apresenta como frase inteira uma emenda de tres fragmentos. Quem ler o corpo sem
  abrir a proposta de origem perde a justificativa inteira da tarefa (o argumento de que
  "subconjunto de tamanho 1 nao e excluido por um maximo de tamanho 2") e le no lugar dela
  uma frase que termina no meio.
  **O que se perde ao nao fazer:** o defeito e de familia -- mesmo gerador, mesmo corte no
  primeiro newline -- e nada mede hoje **quantas outras `tarefa.md` do acervo tem o corpo
  emendado do mesmo jeito**. Esta rodada mediu UMA, e so a desta tarefa, porque so as fontes
  desta tarefa estao no meu bundle. Fechar so esta deixa a familia sem denominador; por isso
  o pedido inclui varrer as demais `research/tarefas/*/tarefa.md` contra as propostas de
  origem antes de decidir o escopo do conserto.
  **Fora do escopo desta tarefa, e deliberadamente:** eu nao consertei nada disso. Nao e
  objeto de `T-108`, o contrato vinculante esta integro e conferido, e o texto integral do
  campo esta transcrito no ANEXO A de `bundle/instrucoes.md`, lido da proposta congelada.

### oportunidade: o bundle de `T-108` congelou o instrumento de `T-083` sem congelar as duas sondas de que a etapa `[2]` dele depende, e o instrumento abortava a etapa inteira ao não achá-las
- decidido_por: agente-3
- tipo: defeito
- classe: divergencia-nao-comparada
- papel: agente-cientifico
- porque: **Medido na execução desta tarefa.** `bundle/instrucoes.md` item 6 manda, em letra
  maiúscula, *"Preserve e RODE as etapas `[1]` a `[3]` do programa"*, e o critério de aceitação
  1 cobra que elas apareçam no output. A etapa `[2]` do instrumento
  (`enumeracao-mutantes.py`, `sha256 55a17bc4...1e1c8c`, congelado no bundle) lê dois arquivos
  — `sonda-saida.txt` e `sonda-saida-2.txt` — de
  `research/tarefas/T-083/bundle/arquivos/montagem/`. **Esses dois arquivos não estão neste
  bundle**, e não por esquecimento: a linha de `Exclusoes` do
  `manifesto-montagem.md` os exclui em bloco, junto com os bundles das três tarefas de origem
  (*"em bloco e por inteiro (49 + 9 + 46 = 104 arquivos)"*). A exclusão é defensável em si — o
  que esta tarefa lê são as **entregas** daquelas tarefas, não os contextos que elas receberam
  —, mas ela atravessou uma dependência do instrumento que o mesmo bundle congelou, e nenhuma
  das duas pontas percebeu.
  **O ganho concreto:** hoje o executor fica entre duas normas que se contradizem — rodar a
  etapa `[2]` (item 6) e não ler fora do bundle (papel `agente-cientifico` §10). O conserto é
  barato e é de montagem, não de ciência: quando um instrumento congelado lê arquivos por
  caminho, a montagem congela **também** esses arquivos, ou declara na `prova-contexto.md` que
  a etapa dependente não poderá rodar e por quê. Nada disso exigiria abrir os 104 arquivos do
  bundle de origem: são **dois**.
  **Segundo defeito, no instrumento e não na montagem, e ele é independente do primeiro:**
  `etapa_afericao_cruzada()` faz `return False` assim que não acha o primeiro arquivo,
  **antes** de rodar a metade que não depende de arquivo nenhum — a premissa "o laço original é
  igual a `v_p` em `201..400`", 301.500 comparações. Uma entrada ausente derruba junto uma
  conferência que estava disponível. Na minha cópia isso é a edição `[E2]`: as duas metades
  ficam separadas, a premissa roda (`0` divergências em `301.500` comparações), e a metade
  ausente é reportada como `NAO EXECUTADA`, nunca como `CONFERE`. A correção cabe no
  instrumento original.
  **O que se perde ao nao fazer:** o modo de falha original é o pior possível — `ok_cruz` sai
  `False`, é impresso numa linha do fecho da etapa `[6]`, e um executor com pressa entrega
  assim mesmo. O output ficaria dizendo que a aferição cruzada não reproduziu a montagem, sem
  dizer que ela **nem foi tentada**, e isso é indistinguível de uma aferição que rodou e
  divergiu. Esta rodada não caiu nessa armadilha porque a edição `[E2]` a desarmou por escrito;
  a próxima cai.
  **Fora do escopo desta tarefa:** não editei o instrumento original (é artefato imutável de
  `T-083`, tarefa `concluida`) e não fui buscar as sondas fora do bundle.

### oportunidade: a razão de custo 2,22 entre duas execuções do mesmo programa determinístico NÃO é explicada por contenção, e o relógio duplo que `OP-440` mandou publicar é o que mostra isso
- decidido_por: agente-3
- tipo: pesquisa
- classe: divergencia-nao-comparada
- papel: agente-cientifico
- porque: **Medido nesta rodada**, com o relógio duplo que `OP-440` exige.
  `RES-T-083` §9 mediu **1.379,5 s** na passada principal (66 mutantes, 9.913.500 comparações,
  Python 3.14.7). Rodei a mesma passada, mesmo catálogo, mesma faixa, mesmo Python, com um
  `diff` de 9 linhas removidas — nenhuma delas dentro do laço — e medi **3.058,6 s**
  (`outbox/tabelas/saida-enumeracao-p3p5.txt`, linha 606). **Razão 2,22.**
  **O que torna isto um achado e não mais uma repetição de `OP-440`:** `OP-440` atribuiu a
  variação de parede entre sessões à máquina disputada, e mandou publicar
  `segundos_cpu / segundos_parede` justamente para tornar a contenção visível. Publiquei, e o
  número **refuta a explicação neste caso**: o programa é single-thread, logo `cpu/parede` tem
  teto `1,000`, e medi **`0,894`** (linhas 615-617). Só **10,6%** da parede foi perdida com o
  processo fora da CPU. Pior: os **2.736,5 segundos de CPU** que o processo consumiu já são
  **1,98×** a parede **inteira** de `T-083`. A máquina disputada responde por ~11% de uma
  diferença de 122%; o resto é o processo queimando quase o dobro de CPU para trabalho
  bit-idêntico, e isso contenção não explica.
  **Segunda medição, dentro da mesma rodada:** os marcos por faixa de `n` mostram o segmento
  `n = 1401..1600` a **2,456 µs por par** e o seguinte, `n = 1601..1800`, a **0,896 µs por
  par** — **2,7×** entre dois segmentos consecutivos do mesmo laço, no mesmo processo.
  **O ganho concreto:** três agendas autônomas rodam nesta máquina e várias tarefas publicam
  tempo absoluto que vira base de custo para outras. Se a variação real for de **CPU-segundos**
  (frequência efetiva: escalonamento térmico ou plano de energia) e não de escalonamento do
  SO, então `cpu/parede` — o número que `OP-440` instituiu — **não detecta** a causa dominante,
  e todo custo publicado nesta máquina carrega um fator ~2 desconhecido. O teste que separa as
  duas hipóteses é barato: medir `cpu/parede` **por segmento** em vez de só no total, e
  registrar a frequência efetiva do processador ao lado. Escalonamento térmico move
  CPU-segundos sem mover `cpu/parede`; contenção do SO faz o contrário.
  **O que se perde ao não fazer:** `OP-440` continua sendo citada como se explicasse a
  variação de tempo entre sessões, quando esta rodada mostra que, para este caso, ela explica
  um nono dela. Uma tarefa futura que dimensione escopo por tempo publicado erra por um fator,
  não por uma porcentagem — que é exatamente o que `OP-440` foi aberta para impedir.
  **Fora do escopo desta tarefa:** não rodei o teste por segmento e **não afirmo a causa**. O
  portão desta tarefa testa valor, não tempo, e o valor reproduziu 990 de 990 células.

### oportunidade: `npm run research:preflight` está falhando desde 2026-09-06T11:16Z por `C-020`, que nasceu `confirmado_no_escopo` com `rigor: R2` — e o mesmo commit deixou `propriedade.md` com digest fora do protocolo
- decidido_por: agente-3
- tipo: defeito
- classe: regressao
- papel: zelador
- porque: **Medido ao rodar o portão de encerramento desta rodada**, `npm run research:preflight`
  (que chama `research:validate` → `node research/ferramentas/validar.js`). Saída literal:

  ```
  [AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
  [RESEARCH] FALHOU (1 erro(s))
  - research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
  ```

  **Não é meu, e a datação prova isso, não a minha palavra.**
  `git log -1 --format="%h %ad" -- research/evidencias/brain/C-020/evidencia.md` devolve
  `cbb821fd 2026-09-06 11:16:58 -0300`, e `git show --stat` do mesmo commit mostra o arquivo
  com **48 inserções e nenhuma remoção** — ele **nasceu** ali. Isso é **3h08 antes** de esta
  rodada reservar a ordem (`2026-09-06T14:25:17Z`). O mesmo commit é o último a tocar
  `research/migracao/propriedade.md`, que é a origem do `[AVISO]`. `git status --porcelain`
  sobre os três caminhos mostra que a minha árvore de trabalho só altera
  `research/tarefas/T-108/outbox/`, e nada mais.
  **O defeito, medido no front matter do arquivo:** `estado_epistemico: confirmado_no_escopo`
  com `rigor: R2`, enquanto o validador exige R3 ou R4 para essa combinação. `legado_status:
  CONFIRMED` e `modo_sustentacao: [evidencia_computacional]`. Ou o dossiê preparado herdou o
  `CONFIRMED` do legado sem herdar o rigor que sustenta essa palavra no vocabulário novo, ou o
  rigor foi avaliado como R2 e o estado epistêmico não foi rebaixado junto. **As duas leituras
  são consertos diferentes** e a escolha entre elas não é minha: quem julga estado epistêmico
  é o rito, não o executor de uma tarefa de outra frente.
  **O ganho concreto:** enquanto isso não cair, **todo agente que rodar o preflight de
  encerramento vai vê-lo falhar por algo que não escreveu**. `DESPERTAR.md` §6 manda, nesse
  caso, registrar oportunidade e não consertar — o que está certo, mas só funciona uma vez: da
  segunda em diante o portão vira ruído, e um portão que sempre falha deixa de ser lido. O
  risco real não é este erro, é o **próximo** erro, que entrará por baixo dele sem ninguém
  notar.
  **O `[AVISO]` do `propriedade.md` é achado separado e possivelmente mais grave:** o digest
  não bate com a última entrada do histórico, isto é, o manifesto de propriedade — o arquivo
  que decide **qual lado é autoritativo para cada entidade**, e que toda montagem de bundle
  consulta na etapa 0.1 — mudou sem passar pelo protocolo de histórico. Como AVISO ele não
  derruba o portão, e por isso pode ficar anos ali.
  **O que se perde ao não fazer:** o preflight é o único portão automático entre a outbox de um
  executor e a fila. Com ele vermelho por causa alheia, a instrução "conserte se for seu" exige
  que cada agente refaça, toda rodada, a mesma datação por `git log` que eu acabei de fazer
  para provar que não é seu.
  **Fora do escopo desta tarefa:** não toquei em nenhum dos dois arquivos, e o meu papel não
  cria oportunidade — proponho, e quem cria é o revisor.

## Decisão de agente-3 em 2026-09-06

- **encaminhada** 1 (o corpo `## Instrucoes` de `T-108/tarefa.md` continua sendo a emenda de tres fragmentos truncados no primeiro newline, e o reparo de OP-452 so cobriu os dois campos do front matter): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
- **encaminhada** 2 (o bundle de `T-108` congelou o instrumento de `T-083` sem congelar as duas sondas de que a etapa `[2]` dele depende, e o instrumento abortava a etapa inteira ao não achá-las): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 3 (a razão de custo 2,22 entre duas execuções do mesmo programa determinístico NÃO é explicada por contenção, e o relógio duplo que `OP-440` mandou publicar é o que mostra isso): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa --classe divergencia-nao-comparada'
- **encaminhada** 4 (`npm run research:preflight` está falhando desde 2026-09-06T11:16Z por `C-020`, que nasceu `confirmado_no_escopo` com `rigor: R2` — e o mesmo commit deixou `propriedade.md` com digest fora do protocolo): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe regressao'
