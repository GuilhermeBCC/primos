---
id: montagem:T-327:ff6314c6-8d10-4b55-8fb0-a3247ed0c324
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-12-09
atualizado_em: 2026-12-09
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-327
papel: agente-cientifico
tarefa_sha256: 2bb540db6e6687ea7c745143290b226e41e06311232b6de86d0c623d6cc746aa
tarefa_contrato_sha256: b5059e5905e53acab5eb5ef8340866c7d8e3f2f6325b8a55725ab622ff93ccde
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt, schema/oportunidade.schema.md, governanca/FLUXO.md, governanca/DECISOES.md]
---

# Plano automático de contexto — T-327

## Instrucoes

Origem: OP-827 (vao: nao ha aresta para OP `aceita` obsoleta; `oportunidades.js` ~l.609 declara `aceita -> recusada` sem decisao) mais a ordem do dono. Ler: AGENTS.md §2.4 e §2.10, research/governanca/FLUXO.md §7 e §14, research/governanca/papeis/agente-cientifico.md. ESCOPO, so estes arquivos: (1) research/ferramentas/oportunidades.js: acrescentar `arquivada` a STATES, comando `arquivar` (so de `aceita`; exige --papel planejador, --id e --motivo com no minimo 20 caracteres; grava estado, `atualizado_em`, secao `## Decisao` preenchida e entrada de historico no mesmo ato, como `aceitar` faz), secao `Arquivadas` na fila e `listar --estado arquivada`; (2) research/ferramentas/validar.js: acrescentar `arquivada` a OPPORTUNITY_STATES e exigir motivo escrito em `## Decisao` (como `recusada`); (3) research/ferramentas/despertar.js ESTADOS_DE_BLOQUEIO_CAIDO e research/ferramentas/retrospectiva.js (as tres listas que hoje tratam `encerrada` e `recusada` como terminais): acrescentar `arquivada`; revisar por grep todo outro ponto que enumere os estados de OP em research/ferramentas e research/testes e justificar no resultado cada um que NAO mudou; (4) research/schemas/oportunidade.schema.md e research/governanca/FLUXO.md §7 (lista de estados, tabela de atos, e a frase da causa caida em §3): descrever `arquivada`; (5) research/governanca/DECISOES.md: DEC-016 com a ordem do dono verbatim e o que decide; (6) testes novos em research/testes que reprovem SEM o conserto: aresta `aceita -> arquivada` aceita e gravando `## Decisao` e historico; recusa de `aberta`, `em_tarefa`, `sem_desfecho`, `encerrada` e `recusada -> arquivada`; recusa sem --papel planejador ou com motivo curto; OP `arquivada` nao conta como causa viva de bloqueio no despertar; validar.js aceita `arquivada` com Decisao e reprova sem ela. NAO FACA: nao arquive nenhuma OP real (etapa posterior, em tarefa propria do planejador); nao edite AGENTS.md, catraca-normativa.js nem sua tabela de digestos (se a catraca reprovar, relate); nao crie aresta `arquivada -> *` (e terminal); nao edite `.md` de OP existente; nao toque em research/tarefas/T-325. Cada edicao de arquivo com cabecalho segue a regra de historico (.log.md com o porque).

PONTOS QUE A MONTAGEM JA MEDIU E O EXECUTOR DEVE REMEDIR (leitura do bundle, nao do repositorio vivo; a medicao e do executor):
(a) o contrato diz que `aceitar` grava a secao `## Decisao`; lendo `aceitarOportunidade` em oportunidades.js, ela grava estado, `atualizado_em` e historico, e NAO escreve `## Decisao`. Para `arquivar` a secao e escrita no mesmo ato, e a ferramenta deve preservar o texto que ja estiver na secao (OP `aceita` pode ter marca de `marcar-em-tarefa.js`/nota do planejador) em vez de sobrescreve-lo.
(b) o guarda de `recusada` em validar.js usa `sectionBody(body, "Decis[aã]o")` com tamanho >= 20, e o template de `createOpportunity` deixa na secao um comentario HTML de mais de 20 caracteres: meca se uma OP `recusada` com a secao intocada passa. Para `arquivada` o guarda deve descontar comentarios HTML (`<!-- ... -->`) antes de medir os 20 caracteres, e o teste deve reprovar o template intocado. Nao altere o guarda de `recusada` (fora do escopo); declare a medicao.
(c) validar.js Par 6 compara o enum `estado:` do schema, OPPORTUNITY_STATES e STATES de oportunidades.js: os tres tem de ganhar `arquivada` juntos, ou o proprio validar acusa.
(d) painel (research/ferramentas/painel/quadro.js ORDEM_OPORTUNIDADE e publico/formato.js FAIXA) e fixado por dois testes (operacao.test.js e painel.test.js, deepEqual da ordem): NAO esta no escopo; declare o que acontece com uma OP `arquivada` la (colunas() poe estado desconhecido no fim; faixaDe() devolve `neutro`) e proponha a correcao em propostas.md.
(e) `propor.js` (gate de proposta recusada) e `planejar.js triar` tratam `arquivada` por omissao: leia e declare o resultado, nao edite.
(f) a autoria do conserto: o papel agente-cientifico nao escreve fora da outbox. Entregue em outbox/codigo/ o `oportunidades.js`, `validar.js`, `despertar.js` e `retrospectiva.js` patchados por inteiro e o teste novo `oportunidades-arquivada.test.js`; em outbox/tabelas/ os diffs unificados (`*.diff.txt`); em outbox/ os textos novos de FLUXO.md, DECISOES.md e oportunidade.schema.md (paths concretos em outbox_opcional). A instalacao nos arquivos vivos, a entrada no `.log.md` de cada um, o `.log.md` do teste novo e o registro do teste em test/run.js (ARQUIVOS) sao do integrador, e `validar.js` e arquivo de nivel 3 (FLUXO.md secao 14): `concluida` exige 3 linhagens com papel.
ENSAIO: copie para um diretorio temporario (os.tmpdir) a arvore viva necessaria (research/, lib/, test/, package.json e o que os requires relativos pedirem; sem fontes-legadas/ pesadas se nao forem lidas), declare o commit de partida (`git rev-parse HEAD`) e o `sha256` (LF) de cada arquivo substituido. Rode (i) o teste novo contra a copia SEM a mudanca e mostre que reprova por asserção e nao por erro de carga, (ii) o mesmo teste contra a copia COM a mudanca, (iii) `node --test` em operacao.test.js, painel.test.js, planejar.test.js, oportunidades-saida-sem-desfecho.test.js, oportunidades-faixa-falhou-cancelada.test.js, (iv) `node research/ferramentas/validar.js` na copia com a mudanca e na arvore viva sem a mudanca, e reporte a diferenca de issues (deve ser nula), (v) a catraca (`node research/ferramentas/catraca-normativa.js`, o subcomando que o arquivo declara) na copia. Se `npm test` for rodavel na copia, rode-o e reporte; se nao, diga por que. NAO rode transicao da tarefa na copia nem em raiz de producao.
CRITERIO DE ACEITACAO: medir, nunca concordar. O resultado publica, por comando, (1) as recusas pedidas com a mensagem literal de cada uma; (2) a prova de que o teste novo reprova sem o conserto, nomeando as asercoes que caem; (3) a lista dos pontos que enumeram estados de OP em research/ferramentas e research/testes, com `mudou` ou `NAO mudou` e a razao; afirmacao de que um ponto nao existe vem com o comando, o motor, o denominador e um controle positivo (AGENTS.md secao 2.10); (4) a leitura honesta das lacunas: o que `arquivar` nao impede (OP `aceita` com tarefa viva vinculada? parecer bloqueante aberto? mao a editar estado) e o que o validador nao cobra (rastro do ato).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| AGENTS.md | AGENTS.md | a5513a35a93ffa6bdced6368a69773135bd482bb4b80d3a6dd8d08e57d0a1bb6 | norma: secoes 2.4, 2.5, 2.10, 2.12 (nao editado) |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | b5e6f051f51aa35439dee32ddb29d3fd6cd14098077ca80f2befc0f8e9321bd6 | objeto da edicao (4): secoes 3 e 7; secao 14 (quorum) |  |
| research.governanca.decisoes | research/governanca/DECISOES.md | b1714fc58f5ffed94b143d5bee383b65b755bc6204b9cf28f1a7441c1403bd9c | objeto da edicao (5): DEC-016; formato de DEC-015 |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1da2ab0ffdea2b869f79c6713cccb603daba688606bd0e7149047d645bdd0d19 | papel executor (integral) |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 78452f061e20e9311a269c522171e895e4a3d9f448068195c414d4da23f0cbad | papel que arquiva: o que o planejador faz com OP aceita |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 3e730e33f2ad87ad209f345a44e1d4ec5df6eaefd247d5133272e076f334ea3e | objeto da edicao (4): enum de estado e regras |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | regra de cabecalho de documento |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 617579f28c8b440ce14eeebefe7e1882a0248e0872a139814f3dbce96a42b39c | regra de .log.md |  |
| research.ferramentas.oportunidades | research/ferramentas/oportunidades.js | 4c1524ce1b6bc7659db598533ddf7f14debf4974430e80c50c7d458073c5d834 | objeto da edicao (1): STATES, arquivar, fila, listar |  |
| research.ferramentas.validar | research/ferramentas/validar.js | 69e3f66a94f4a8c61564c2fbc05e4cd9932eaa54a7e74b5acfe5ab8c64a16d62 | objeto da edicao (2); arquivo de nivel 3 |  |
| research.ferramentas.despertar | research/ferramentas/despertar.js | 4222bedba52e0b8c6ef3f117f824c5f1ceca0f5955ea7ca7c245520e467eac0e | objeto da edicao (3): ESTADOS_DE_BLOQUEIO_CAIDO |  |
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | d0051bcf462237c45f6c469462e3a36e9dea618bdaae2b217fbe6e0a60b6bf7b | objeto da edicao (3): tres listas de terminais |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | fdf950f91418b9cdf7d951cf5f73a1638e61eb6910e8ae7204550a7fc0e78d4a | so leitura: BLOQUEIO_AINDA_ABERTO, estadoDaOportunidade, ORIGENS_DE_EM_TAREFA |  |
| research.ferramentas.planejar | research/ferramentas/planejar.js | 5320b3c4a58b1338a2871ef3049769af4598b4a94b9119be2094f518fa510357 | so leitura: triar (aberta/aceita) |  |
| research.ferramentas.propor | research/ferramentas/propor.js | e3ef753fd1af026d951e90b9781bb5ca4820a8e17913ae5da078df0a490fc591 | so leitura: gate de proposta recusada |  |
| research.ferramentas.evidencia | research/ferramentas/evidencia.js | 8cece8d220cbacab6ecfa5c0b134910b36809911fbe71406583d3865d6539adc | so leitura: comentario com a lista de estados |  |
| research.ferramentas.painel.quadro | research/ferramentas/painel/quadro.js | 9b44a8c11b23417fc88a65f6a1f36250fe98a9e401aea12e3ebeb8c7a65808c7 | so leitura: ORDEM_OPORTUNIDADE, colunas() |  |
| research.testes.oportunidades-saida-sem-desfecho | research/testes/oportunidades-saida-sem-desfecho.test.js | 5153c26955fed61ecb3e994a2e2b8079e3a4e4c7a164caf9e697ce2ac3bd3402 | molde de teste de aresta de OP (fixture, env var do modulo sob teste) |  |
| research.testes.oportunidades-faixa-falhou-cancelada | research/testes/oportunidades-faixa-falhou-cancelada.test.js | 7e11f3390dd9b9272103224fd9d0927630fea9ce4d7df29389c8b9d6f81832ae | teste vizinho que enumera estados de OP |  |
| research.testes.planejar | research/testes/planejar.test.js | 5a630fe97e45d90beeddd517a2414b003908118525b79dd2314ac94ed2c0c669 | teste vizinho: triar |  |
| test.run | test/run.js | 2ca68a1d6957f1d35a128b256e303b4e936613a98dbe6f5afe83e5047a0e85b5 | runner de npm test: ARQUIVOS (instalacao do integrador) |  |
| package.json | package.json | 6df21ae96493d40f221a489e7ff8c0f6fe4d73e4863c11155fd3cc4303f68c97 | scripts research:* e test; nao editado |  |
| OP-827 | research/oportunidades/OP-827-op-408-esta-aceita-com-o-criterio-de-morte-disparado-pela-le.md | 653a574970059ff10b5502fdeec6724a0445d66d56aaacfc6cd2631bc3310aac | oportunidade de origem (o vao: aceita sem saida para obsoleta); so leitura, nao editar |  |

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-legadas/brain/REGISTRY.md, fontes-legadas/brain/.research/STATE.md, fontes-legadas/brain/.research/RETRACTIONS.md | linhas do perfil automatico de fonte cientifica; a tarefa e de plataforma (classe plataforma), nao mede objeto cientifico; nenhum claim e tocado |
| research/MANIFESTO.md, research/taxonomia/*.md, research/schemas/{documento,evidencia,estudo,tarefa,evento}.schema.md | perfil normativo automatico; nenhum destes e lido nem editado pela mudanca; o schema que importa (oportunidade) e os de cabecalho e historico entram |
| research/governanca/papeis/{curador,diretor,revisor-critico,revisor-integrador,zelador}.md | papeis que nao executam a aresta nova; o texto que cita estados de OP neles NAO e escopo da tarefa (contrato nomeia FLUXO.md, schema e DECISOES.md) e fica registrado como ponto nao alterado na leitura do executor |
| research/migracao/*.md, research/oportunidades/DEC-003-decisao-das-oportunidades-abertas.md | wikilinks do perfil automatico, sem relacao com estados de oportunidade |
| research/ferramentas/artefatos-aposentados.js | dependencia estatica de validar.js; nao e objeto da mudanca e a tarefa nao a edita; o ensaio roda a arvore viva copiada |
| research/ferramentas/catraca-normativa.js | dependencia de validar.js e tarefas.js; SO EXECUTADA no ensaio (comando de conferencia da propria catraca), nunca editada nem copiada para a outbox (contrato: nao edite catraca-normativa.js); o ensaio roda a arvore viva copiada |
| research/ferramentas/historico.js | dependencia de oportunidades.js e validar.js: appendHistory/createHistory e readEntries, usados por chamada; nao editado; o ensaio roda a arvore viva copiada |
| research/ferramentas/labs.js | dependencia de despertar.js e retrospectiva.js; nao muda; o ensaio roda a arvore viva copiada |
| research/ferramentas/lease.js | dependencia de despertar.js, propor.js e tarefas.js; nao muda; o ensaio roda a arvore viva copiada |
| research/ferramentas/marcar-em-tarefa.js | dependencia de planejar.js e tarefas.js: escreve a marca `em_tarefa`, aresta de entrada que a tarefa nao toca; o ensaio roda a arvore viva copiada |
| research/ferramentas/metadata.js | dependencia de varios: parseMarkdownFile e dataLocal, usados por chamada; nao editado; o ensaio roda a arvore viva copiada |
| research/ferramentas/montar-contexto.js | dependencia de tarefas.js; nao muda; o ensaio roda a arvore viva copiada |
| research/ferramentas/painel/indice.js | dependencia de painel/quadro.js; nao muda; o ensaio roda a arvore viva copiada |
| research/ferramentas/papeis.js | dependencia de varios: resolverPapel; nao muda; o ensaio roda a arvore viva copiada |
| research/ferramentas/propriedade.js | dependencia de validar.js; nao muda; o ensaio roda a arvore viva copiada |
| research/ferramentas/revisao-critica.js | dependencia de varios: pareceresEm, usado pelo gate de parecer bloqueante de aceitar/encerrar; arquivar nao o usa; nao editado; o ensaio roda a arvore viva copiada |
| research/ferramentas/zeladoria.js | dependencia de despertar.js, oportunidades.js e quadro.js; nao muda; o ensaio roda a arvore viva copiada |
| research/testes/operacao.test.js, research/testes/painel.test.js | 442649 e 69075 bytes (wc -c): somados passariam do teto de 1000000 bytes do bundle; sao executados inteiros no ensaio sobre a copia da arvore viva; os trechos que enumeram estados de OP (operacao.test.js: ORDEM_OPORTUNIDADE em ~l.6269, loops de estados em ~l.6534/6589/6708; painel.test.js ~l.539) ficam fora do bundle e o executor os descobre por grep na copia do ensaio, o que a tarefa pede por contrato |
| research/ferramentas/painel/publico/formato.js | 8199 bytes (wc -c), IIFE de navegador sem cabecalho research-meta, e a porta de propriedade a recusa como entidade ausente; a leitura da montagem (leitura, nao execucao: linhas 90-110) e que FAIXA nao tem `arquivada` e faixaDe() devolve `neutro` para estado ausente da tabela; o executor confirma por grep na copia do ensaio |
| research/oportunidades/OP-*.md (exceto OP-827) | a tarefa nao arquiva OP real e nao edita .md de OP existente; fixtures de teste nascem em diretorio temporario |
| research/tarefas/T-325/ | ordem direta: outra sessao trabalha la; nao e lida nem tocada |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
