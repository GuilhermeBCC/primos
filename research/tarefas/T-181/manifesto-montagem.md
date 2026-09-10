---
id: montagem:T-181:b6fa9091-d8c8-4314-be21-b48679f591e7
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-10
atualizado_em: 2026-09-10
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-181
papel: agente-cientifico
tarefa_sha256: 214a2fd3c65bbbff2fc89c823d036549752d552b96f9a42ffcf9f4d1326e01aa
tarefa_contrato_sha256: e8bcf1cd5279a68890d7701f7b6e38002853fcb40a848ef787ac9a021772768a
outbox: [resultado.md, pre-registro.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-181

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

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | f19be1a434f4bf73d34425a8f345bb429136c6e26601085ebae932a6c5b0a6a2 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 5d9c215a03ffd5fb18944d9743c24905dcd76799ada11ccef698906bd5cf9da1 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |

## Exclusoes

| caminho | motivo |
|---|---|

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
