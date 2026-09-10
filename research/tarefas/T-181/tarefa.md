---
id: T-181
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-181
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 0
criterio_de_morte: A tarefa FALHA se, ao fim, qualquer um destes for verdadeiro: 1. TESTE: `npm test` tem `fail` > 0, ou o total de testes nao e EXATAMENTE (total da base do passo 0) - 6. Referencia medida pelo planejador em 2026-09-10T15:10:44Z: tests 340 -> esperado 334; pass 338 -> 332; skipped 2 -> 2. 2. VALIDADOR: `node research/ferramentas/validar.js` tem erro alem dos da base do passo 0 (em 2026-09-10T15:07:49Z: 1 erro, `C-020`, de outro ator), ou aviso novo que a entrega nao atribua. 3. REFERENCIA VIVA: a busca literal por `ferramentas/harness` e por `execucoes.js` (via `research/ferramentas/busca-literal.js`, com controle positivo, no repo inteiro fora de `.git/`, `node_modules/`, `.rag/`, `.claude/worktrees/`, `obsidian/`, `fontes-legadas/`, `research/migracao/`, `research/linhagens/`) devolve linha fora da lista de excecoes historicas que a entrega nomeia arquivo por arquivo. Classes aceitas como historia: `research/tarefas/**` (tarefa.md, eventos, bundle, outbox), `research/revisoes/**`, `research/oportunidades/**`, `research/zeladoria/**`, `research/entregas/**`, `research/avaliacoes/**`, `research/rodadas/**`, `research/evidencias/brain/C-074/**`, `**/*.log.md`, `AGENTS.md`, `research/schemas/execucao.schema.md` depois de arquivado, e `research/ferramentas/validar.js` (por decisao deste contrato). Qualquer arquivo executavel (`.js`, `.py`, `.cjs`, `package.json`, `.gitignore`, `.claude/**` fora de worktrees) na lista, alem de `validar.js`, e falha. 4. IRREVERSIVEL: `git status --ignored --porcelain` depois perde alguma entrada `!!` da base alem de `research/ferramentas/harness/__pycache__/` e `research/ferramentas/harness/versoes/v001-9d1da09bef44/src/__pycache__/`; ou `.rag/harness-piloto/` deixou de existir. 5. NIVEL 3 E ARMADILHA: esta tarefa escreveu em algum arquivo de `ARQUIVOS_N3` (`research/ferramentas/catraca-normativa.js` linha 64) sem quorum de 3 linhagens registrado, ou escreveu em `research/ferramentas/busca-literal.js`. 6. DESTINO: `T-134`, `T-135`, `T-138` ou `T-166` nao esta em `cancelada` E a recusa da ferramenta nao esta registrada verbatim numa oportunidade aberta por esta tarefa; ou duas oportunidades foram encerradas com o mesmo motivo copiado (julgamento em lote); ou `T-127` ou `T-137` mudou de estado ou de contrato por esta tarefa.
criado_em: 2026-09-10T15:17:34.623Z
atualizado_em: 2026-09-10T15:49:11.065Z
---

# T-181 — remover o harness de descoberta (ferramentas/harness e execucoes.js) e dar destino as tarefas, OPs, testes e referencias que dependiam dele

## Objetivo

Remover do repositorio vivo o motor `research/ferramentas/harness/` e o seu driver `research/ferramentas/execucoes.js`, junto com o codigo, os testes, as projecoes e as referencias vivas que dependem deles, e dar destino registrado, UM A UM, as tarefas e oportunidades cujo objeto e o harness. Sem apagar historia, sem tocar arquivo de nivel 3 e sem apagar arquivo gitignorado alem do bytecode do proprio motor.

## Instrucoes

ORIGEM: ordem direta do dono, verbatim: "remover o harness de descoberta e tapar as lacunas". Escopada por agente-3 (planejador) em 2026-09-10; medicoes do planejador entre 15:04Z e 15:12Z UTC.

DIRETRIZ 2 (`DEC-009` §1), como isto serve a diretriz 1: `OP-528` (aceita) e `RC-T-126` mediram que o veredito do harness e invariante a verdade do efeito declarado: `plan_found` sai igual qualquer que seja o conteudo. Um juiz cujo veredito nao depende do reu nao produz informacao; produz aparencia de lastro, que e pior que ausencia, porque pode ser citado como controle de merito. E ele cobra: quatro tarefas vivas existem para alimenta-lo ou conserta-lo (`T-134`, `T-135`, `T-138` com prioridade 0, `T-166` com 3), a fila as serve antes de pesquisa, e a cadeia ja morreu tres vezes por limite de sessao. Remover devolve essas vagas a pesquisa de ponta e tira do acervo uma fonte de veredito sem conteudo. O que sai e o instrumento; o registro do que ele mediu fica.

POR QUE UMA TAREFA SO, e nao "remover" + "dar destino": separar deixa, no intervalo, tarefa viva apontando para ferramenta que nao existe, e `T-138` esta em `contexto_pendente` com prioridade 0: o despertar a serviria a um montador que gastaria uma sessao para descobrir que o objeto sumiu. E a decisao de remover e do dono, nao da qualidade desta execucao: defeito formal na remocao volta por `devolvida`, nao ressuscita as tarefas. Nada no destino delas depende do parecer.

ORDEM DOS PASSOS, e ela importa: o hook Stop comita a arvore a cada turno, entao, se a sessao morrer no meio, o prefixo feito tem de ser consistente. DESTINO ANTES DE REMOCAO: ferramenta sem tarefa e inofensiva; tarefa sem ferramenta e a lacuna.

PASSO 0 — BASE, antes de tocar em qualquer coisa, com hora UTC, guardada no scratchpad:
- `npm test` (referencia do planejador: 2026-09-10T15:10:44Z, tests 340, pass 338, fail 0, skipped 2). A base que vale e a SUA: `research/testes/operacao.test.js` e `research/testes/catraca-normativa.test.js` tinham mudanca nao commitada de outro ator;
- `node research/ferramentas/validar.js` (referencia 15:07:49Z: 1 erro, `C-020`, de outro ator; avisos de digest em `propriedade.md`, `OP-698`, `RC-T-159-r3`, alheios);
- `git status --ignored --porcelain` inteiro;
- `git ls-files research/ferramentas/harness` (eram 10 arquivos).

PASSO 1 — TAREFAS, uma a uma, cada transicao com `--reason` citando a ordem do dono verbatim e esta tarefa:
- `T-134` (bloqueada, "rodar o harness contra o nucleo Paley"): objeto e o harness -> `cancelada` (aresta `bloqueada -> cancelada` existe);
- `T-135` (bloqueada, "o driver do harness passa a conferir existencia... de cada citation"): idem -> `cancelada`;
- `T-166` (criada, "congelar o conjunto de chaves de resumo.json tambem para o caso SEM plano"): objeto e o `resumo.json` do driver -> `cancelada` (aresta `criada -> cancelada` existe). Nao estava na lista do dono; o planejador achou na varredura das tarefas vivas;
- `T-138` (contexto_pendente, "camada 1 da conferencia de citacao"): objeto e `motor.py`. `NEXT.contexto_pendente` so tem `montando_contexto`: nao ha aresta para `cancelada` nem para `bloqueada` (`research/ferramentas/tarefas.js` linhas 70-108). A rota existente e `contexto_pendente -> montando_contexto -> bloqueada (--oportunidade) -> cancelada`. Ela NAO fabrica estado: abrir a montagem e constatar que a entrada principal (`research/ferramentas/harness/motor.py`) deixa de existir por ordem do dono e exatamente o que o proximo montador faria, gastando uma sessao. Diga isso no `--reason`. NAO acrescente aresta em `tarefas.js` (esta modificado na arvore por outro ator, e mudar a maquina e outra tarefa); a falta da aresta `contexto_pendente -> cancelada` vira OPORTUNIDADE, com busca de duplicata antes;
- `T-127` (bloqueada) SOBREVIVE: o harness e nota lateral condicional (`tarefa.md` linhas 51-57, "se voce rodar por conta propria"); sem a ferramenta a nota fica inerte, nao errada. NAO edite a `tarefa.md` (contrato protegido por digest); nomeie como excecao;
- `T-137` (criada) SOBREVIVE, e o criterio de morte dela proibe remover o harness da secao do dossie de `C-074`. Remover a ferramenta nao exige apagar a historia. Nao toque `research/evidencias/brain/C-074/evidencia.md`.
Se a ferramenta RECUSAR qualquer transicao, nao contorne: registre a recusa verbatim numa OP e na entrega.

PASSO 2 — OPORTUNIDADES, julgamento UM A UM, motivo proprio por OP; proibido encerrar em lote com motivo copiado. Candidatas medidas pelo planejador (estado entre colchetes) com a leitura preliminar dele. Confira cada uma contra o corpo da OP antes de agir:
- `OP-528` [aceita] — o defeito central; a remocao e o desfecho -> encerrar apontando esta tarefa;
- `OP-535` [aceita] — ramo (a) do criterio de `T-134`; o objeto some com `T-134` -> encerrar;
- `OP-539` [aceita] — os dois casos legitimos do harness -> encerrar;
- `OP-588` [aberta] — camada 1 de `motor.py` casa numero por substring -> encerrar;
- `OP-706` [aberta] — `motor.py` sem bloco research-meta -> encerrar;
- `OP-707` [aberta] — `.rag/harness-piloto/caso.json` nomeado como entrada por `T-135`: o objeto some com `T-135`; decida se o PADRAO (tarefa nomear entrada gitignorada) merece OP geral nova, com busca de duplicata;
- `OP-536` [aceita] — "conferir existencia da citacao nao confere sentido, e esse degrau nao tem dono": leitura preliminar SOBREVIVE. O degrau (alguem conferir que a linha citada sustenta o efeito afirmado) existe em toda entrega e parecer que cita, nao so no driver, e o criterio de morte dela e sobre pareceres. Nao encerrar; registrar extensao dizendo que o contexto do harness saiu e o degrau geral fica;
- `OP-544` [aceita] — avaliador de asercao; o harness e mencao incidental (linha 99) -> nao toca;
- `OP-526`, `OP-556` [encerradas] -> nao toca;
- `OP-168`, `OP-359`, `OP-407` — achados de pesquisa PRODUZIDOS pelo harness externo; o objeto e o claim, nao a ferramenta -> nao toca.
Depois varra `research/oportunidades/` (sem `.log.md`) por `ferramentas/harness|execucoes\.js|motor\.py|plan_found|resumo\.json|conferir_citacoes` em estado nao terminal e julgue as que o planejador nao listou. ATENCAO: muitas OPs dizem "harness" querendo o harness do Claude Code (`OP-603` a `OP-615`, `OP-621`, `OP-657`); essas nao sao objeto.
Mais uma OP obrigatoria: a do comentario morto de `validar.js` (ver NAO TOCAR, item 7).

PASSO 3 — CODIGO, TESTE, PROJECAO, REFERENCIA VIVA:
- remover os arquivos rastreados de `research/ferramentas/harness/` e os dois `__pycache__` gitignorados DE DENTRO dele (`research/ferramentas/harness/__pycache__/` e `research/ferramentas/harness/versoes/v001-9d1da09bef44/src/__pycache__/`): bytecode dos proprios fontes removidos, zero informacao. Sao a UNICA excecao ao "nao apagar gitignorado";
- remover `research/ferramentas/execucoes.js`;
- remover as projecoes que so ele gera: `research/projecoes/execucoes.md` e `research/projecoes/execucoes-por-lab.md` (dizem "regeneravel por execucoes.js projetar"; sem gerador, passam a mentir);
- remover de `research/testes/operacao.test.js` os 6 testes que chamam `motor.py` (linhas 1934, 2004, 2057, 2109, 2187, 2269 em 2026-09-10; confira pelo nome: "harness camada 1...", "OP-540...", "OP-553...", "OP-546...", "T-143/OP-546...", "harness: citacao que nao resolve...") e helpers que so eles usam. O arquivo tinha mudanca NAO COMMITADA de outro ator: leia o diff antes, edite so esses blocos, e mostre que o seu diff nao toca outra linha;
- remover o caso `limites-do-harness` de `research/ferramentas/benchmark-contexto-ponta-a-ponta.js` e o caso `controles-veredito-harness` de `research/ferramentas/benchmark-rag-complexo.js`, e declarar o novo denominador de cada benchmark. Nao reaponte o caso para outra fonte so para preservar a contagem: isso muda a pergunta que o caso faz;
- `research/ferramentas/rag-piloto.js:26`: tirar o prefixo morto `research/ferramentas/harness/versoes/`;
- `.gitignore` linhas 58-60: tirar o comentario e a regra `research/execucoes/**/relatorio.json` (o diretorio nao existe); provar efeito zero comparando `git status --ignored --porcelain` antes e depois;
- comentarios de codigo vivo que citam `execucoes.js` como irmao existente (`research/ferramentas/labs.js:167-168` e `:231`, `research/ferramentas/zeladoria.js:58`): reescrever SEM citar o arquivo removido (a razao do codigo continua; o irmao some). Nao mude codigo;
- `research/schemas/execucao.schema.md` (`governanca.norma`, `ativo`): passa a `estado_documental: arquivado`, com uma linha dizendo que o registro que ele descreve deixou de ter produtor por esta tarefa; corpo intacto. Se o fluxo exigir DEC para arquivar norma, NAO arquive: abra OP e nomeie como excecao.

NAO TOCAR (armadilhas):
1. `research/ferramentas/busca-literal.js` fala de "harness" e NAO e este: as linhas 235-278 falam do harness do agente Claude Code (a funcao de shell `rg`). `research/testes/painel.test.js:1175` fala do mesmo outro harness;
2. `AGENTS.md:194` ("o harness externo mediu uma parafrase de C-093") e historia verdadeira, e `AGENTS.md` e nivel 3;
3. `.rag/harness-piloto/` e gitignorado, NAO EXISTE NO GIT, e apaga-lo e irreversivel: PROIBIDO apagar. Pode ser nomeado como orfao na entrega. O indice `.rag/` fica com trechos velhos do harness; nao reindexe nesta tarefa;
4. `.claude/worktrees/classificar-linhagens/` tem copia propria do harness: branch de outro ator;
5. o repositorio externo `descobrir-algo-novo` e do dono;
6. historia nao se apaga: eventos, pareceres, `RC-*`, `.log.md`, `research/tarefas/*/bundle/` (os bundles de `T-135` e `T-143` guardam copia do harness), outbox e entregas antigas, `research/entregas/PROP-LINGUAGEM-ASERCAO.md`, `research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json`, `research/rodadas/*/ordem.json`, `research/zeladoria/Z-008-*`, e o dossie de `C-074`;
7. `research/ferramentas/validar.js` NAO SE EDITA. Decisao do planejador: a exclusao `"harness"` em `validar.js:465` fica morta e inofensiva: exclui um nome de diretorio que deixa de existir sob `research/`, fora de `bundle/`, que ja e excluido. O comentario de 461-464 vira prosa falsa sobre `research/execucoes/`. Editar `validar.js` e nivel 3: 3 linhagens independentes, e `tarefas.js` recusa `concluida` abaixo disso. Pagar esse quorum para apagar uma string inerte e um comentario nao serve a diretriz 1. Registre OP para que o conserto va de carona na proxima edicao de `validar.js` que ja pague quorum;
8. `research/ferramentas/tarefas.js`, `research/ferramentas/catraca-normativa.js`, `research/testes/catraca-normativa.test.js`: modificados na arvore por outro ator; fora de escopo.
Nunca `git add -A`, `git stash`, `git checkout`. Nao use `grep -i -F` junto; nao existe binario `rg`; busca literal e por `busca-literal.js`.

ENTREGA: tabela de destino (tarefa ou OP -> estado final -> motivo proprio); lista de arquivos removidos e editados; os comandos do criterio de morte com saida e hora UTC; a lista de excecoes historicas da varredura, arquivo por arquivo; e o que NAO foi conferido.
