---
id: T-312
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-312
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: Morre se o conserto exigir alterar ANCORAS ou ANCORAS_SHA256, ou se fizer a catraca reprovar (research/ferramentas/catraca-normativa.js sem PASSOU com 28 ancoras), ou se nao couber sem reescrever exigirQuorumNivel3.
criado_em: 2026-11-28T22:19:13.771Z
atualizado_em: 2026-11-28T22:29:17.075Z
---

# T-312 — Implementar DEC-014: linhagensDaTarefa conta o rotulo completo do subagente

## Objetivo

Fazer o quorum de nivel 3 contar cada rotulo de subagente distinto como uma linhagem (DEC-014), alterando so linhagensDaTarefa em catraca-normativa.js, FLUXO.md §1 e §14 e um teste novo, sem tocar ANCORAS nem ANCORAS_SHA256.

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-1029-t-311-nao-conclui-quorum-de-nivel-3-conta-arquivos-tocados-p.md (OP-1029). Por que vale: Sem isso T-311 nao conclui (OP-1029) e nenhuma mudanca de nivel 3 fecha sob DEC-013, que opera com um orquestrador. Custo estimado pela oportunidade: Uma funcao em catraca-normativa.js, dois trechos de FLUXO.md e um teste. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se o conserto exigir alterar ANCORAS ou ANCORAS_SHA256, ou se fizer a catraca reprovar (research/ferramentas/catraca-normativa.js sem PASSOU com 28 ancoras), ou se nao couber sem reescrever exigirQuorumNivel3. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

## EXIGENCIAS DO PLANEJADOR

Origem: `DEC-014` (última seção de `research/governanca/DECISOES.md`), que reverte o item 4 de `DEC-013`; OP-1029 aceita em 2026-11-28. Leitura, não medição, onde disser "lendo".

Escopo, o menor conserto:

1. `research/ferramentas/catraca-normativa.js`, função `linhagensDaTarefa`: a linhagem passa a ser o rótulo completo do ator normalizado (trim e minúsculas), em vez de `linhagemDe(ator)`. `sub-orq-a`, `sub-orq-b` e `critico-T311-s1` contam 1 cada; o mesmo rótulo em três transições conta 1. Rótulo que é EXATAMENTE um elemento de `LINHAGENS_QUE_SAO_PAPEL` (`critico`, `diretor`, ...) continua não contando e continua listado em `nomeDePapel`. O mapa `papeis` (executor, crítico, integrador) segue a mesma regra. `linhagemDe` NÃO muda (há âncora de teste nela, `mecanismo-teste-linhagem`). Atualize o comentário acima de `LINHAGENS_QUE_SAO_PAPEL` e de `linhagemDe`, que descrevem a regra antiga, citando `DEC-014`.
2. `ANCORAS` e `ANCORAS_SHA256` NÃO mudam. Conferir com `node research/ferramentas/catraca-normativa.js` (PASSOU, 28 âncoras) antes e depois. Se qualquer edição exigir mexer neles, é critério de morte: pare, reverta e feche como `falhou`.
3. `research/governanca/FLUXO.md` §1 (o parágrafo "todos os subagentes de um orquestrador são uma linhagem só", lendo, linha 26) e a tabela e o parágrafo de §14 passam a dizer o que `DEC-014` decidiu, com remissão a `DEC-014`. Antes de editar, confira se alguma âncora da catraca aponta texto de FLUXO.md (`grep` nos `arquivo:` de `ANCORAS`); se apontar, não altere esse trecho. Cada `.md` alterado ganha entrada em seu `.log.md` com o motivo; sem barra vertical no motivo.
4. Teste novo em `research/testes/` (arquivo próprio, ou acréscimo ao `catraca-normativa.test.js` sem tocar a âncora `T-176: linhagemDe colapsa subator na linhagem do pai`), com raiz sintética de tarefa como os testes `T-196` usam: (a) três rótulos de subagente distintos nas três transições com papel dão `linhagens.length === 3` e `quorum` ATINGIDO; (b) três transições do mesmo rótulo dão 1; (c) nome de papel puro (`critico`, `diretor`) não conta e aparece em `nomeDePapel`. O teste deve FALHAR contra a versão anterior de `linhagensDaTarefa` e passar contra a nova: rode-o antes de editar o código e cole as duas saídas.

Efeito colateral previsto (lendo `research/testes/catraca-normativa.test.js`, testes `T-196 rota A` e `T-196 rota B`): eles usam `agente-a`, `agente-b`, `agente-c` e afirmam `linhagens.length === 1` e `QUORUM_N3_INSUFICIENTE`. Com a regra nova esses rótulos contam 3 e os dois testes quebram. Não os apague nem afrouxe a asserção: troque os atores por um único rótulo repetido que a separação de atores aceite, ou por nome de papel puro, de modo que continuem exercendo a recusa por 1 linhagem, e diga na entrega o que trocou e por quê. Confira também outros testes que dependam do colapso (`grep -n "agente-" research/testes/*.test.js` em quem chama `linhagensDaTarefa` ou `exigirQuorumNivel3`).

Texto de erro em `research/ferramentas/tarefas.js` (lendo, linha 968): diz "'sub-agente-1-x' e 'agente-1' sao a MESMA linhagem", que passa a ser falso. `tarefas.js` é arquivo de nível 3; só altere essa frase se não mexer em âncora (confira `ANCORAS`) e se o catraca seguir PASSOU. Se mexer, é fora do mínimo: registre como oportunidade em vez de ampliar a tarefa, salvo se for uma frase sem âncora.

NÃO faça: reescrever `exigirQuorumNivel3`; mexer em `ANCORAS`, `ANCORAS_SHA256`, `linhagemDe`; enfraquecer as quatro condições de `AGENTS.md` §2.5; promover algo ao canônico. A separação de atores de `FLUXO.md` §2 continua cobrada.

Entrega: `npm test` sem falha nova contra a linha de base que você mede ANTES de editar (cole os totais e o comando); `node research/ferramentas/catraca-normativa.js` PASSOU com 28 âncoras; `npm run research:preflight` PASSOU. Todo número no relato cita o comando que o produziu. Nível 3: o quórum desta tarefa depende de três rótulos distintos de subagente (executor, crítico, integrador), e a tarefa conta como o primeiro caso que `DEC-014` autoriza; a conformidade confere isso com `node research/ferramentas/catraca-normativa.js quorum --id T-312`.
