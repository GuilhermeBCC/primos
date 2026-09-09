---
id: montagem:T-176:74cdcfe7-bfce-4f29-87d6-bc96eabd15f6
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-08
atualizado_em: 2026-09-08
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-176
papel: agente-cientifico
tarefa_sha256: 2f51b64d0335437d13edb999e9b1a8f7770a40cc3bf595f1b517f5c435c6ab65
tarefa_contrato_sha256: c7c09b2340e84f3b816bf80c553773aae76cd461df2ffc6f020ee1d688a6e526
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-176

## Instrucoes

**Oportunidade de origem:** `research/oportunidades/OP-681-guardiao-da-barra-de-evidencia-o-que-impede-o-fluxo-de-afrou.md` (OP-681).
**Direcao recebida:** `research/governanca/DEC-010-o-quorum-de-norma-escala-com-o-nivel-dela.md` — decisao do dono que fixa a FAMILIA da resposta (quorum graduado pelo nivel da norma) e nenhum numero.

### Leia antes de escrever qualquer linha

`DEC-010` inteira — secao 1 traz a decisao do dono verbatim, as secoes 4, 5 e 6 as tres restricoes medidas, e a secao 7 as sete perguntas em aberto; `DEC-009` secoes 4, 5 e 10; `AGENTS.md` secao 2.5; `research/governanca/protocolos/escalada-ao-dono.md` secao 1; e `DEC-005` secao 3, que fixa as quatro condicoes de referencia contra as quais qualquer afrouxamento e medido.

### Escopo: UMA tarefa, e as duas metades sao da mesma entrega

Desenhar o esquema e instalar a cobranca **nao** foram separados, e o motivo e medido, nao estetico:

- **separadas, a metade de desenho fica sem criterio de morte falseavel.** O unico criterio forte disponivel — a cobranca reprovar um afrouxamento, com teste que falha hoje — so existe se as duas metades caem na mesma entrega. Sozinha, a metade de desenho morre por "existe um documento", que e exatamente o defeito que a propria `OP-681` nomeia na busca de duplicata: prosa dentro de uma decisao fechada;
- **o intervalo entre duas rodadas e a janela sem guarda.** `DEC-009` secao 10 chama o afrouxamento antes do guardiao de "a falha grave". Entregar o desenho e esperar outra rodada mantem essa janela aberta e ainda publica qual degrau e barato;
- **o pool nao sustenta dois saques.** Reproduzi o script de `DEC-010` secao 4 as `01:04:42Z` de 2026-09-09 UTC, da raiz do repositorio, e a saida bateu com a de la: `janela=30d transicoes=1667 rotulos=90 linhagens=35` e `janela=7d transicoes=323 rotulos=37 linhagens=6`. Cada entrega ja consome tres atores distintos pelas guardas de separacao de `research/ferramentas/tarefas.js`; duas entregas sacam o pool duas vezes pela mesma pergunta.

**Fatiar, se for preciso, e por CONTEUDO e nao por natureza.** A cobranca exigida aqui e a do **nivel mais alto** — as quatro condicoes de `AGENTS.md` 2.5, os itens sobreviventes da lista fechada de `escalada-ao-dono.md` 1, a secao 5 de `DEC-009` e o arquivo do proprio mecanismo. Degraus mais baixos podem ficar declarados e sem cobranca, desde que a entrega diga isso por escrito.

### O que entregar

1. **O esquema**, respondendo as sete perguntas de `DEC-010` secao 7 — quantos niveis, que arquivo entra em cada, quantos atores por nivel, o que conta como "independente" e se a declaracao de linhagem passa a ser cobrada, cobranca de codigo ou de rito, o que acontece quando nao ha atores elegiveis suficientes, e **em que nivel esta o proprio mecanismo**;
2. **a cobranca executavel** do nivel mais alto, em `research/ferramentas/` (`validar.js` e/ou `tarefas.js`);
3. **o teste que falha hoje** — comando e saida mostrando que a verificacao reprova a arvore atual por ausencia de guarda antes da entrega, e passa depois dela;
4. **a medicao do pool refeita na data da entrega**, com a saida colada, comparada contra o quorum mais alto que o esquema pedir.

O rito e o de qualquer entrega, que e o que `DEC-009` secao 4 abriu para norma: parecer de merito do `revisor-critico` e conformidade do `revisor-integrador`, atores distintos entre si e de voce.

### Autoprotecao — o aviso de escopo, e ele nao e opcional

Esta tarefa toca a superficie que existe para impedir que ela mesma seja afrouxada. Entao: **so ACRESCENTAR e permitido.** Nao enfraqueca nem remova nenhuma das quatro condicoes de `AGENTS.md` 2.5, nenhum item da lista fechada de `escalada-ao-dono.md` 1, e nenhuma linha da secao 5 de `DEC-009`. A linha de `AGENTS.md` 2.5 sobre o estado em 2026-09-08 ja avisa que enfraquecer qualquer das quatro condicoes antes de o guardiao existir e a falha que `DEC-009` secao 10 manda **reverter como primeira providencia** — e isso vale inclusive para esta entrega. A entrega declara, por escrito, que nao afrouxou nenhuma das tres superficies, e a cobranca instalada tem de valer tambem para o arquivo onde ela propria mora (`DEC-010` secao 5: o mecanismo que protege norma **e** norma).

### NAO FACA

- **nao toque** `OP-018`, `OP-632`, `RC-T-159-r2`, `T-161`, `DEC-008` nem `Z-067`;
- **nao escreva** em `obsidian/`, `fontes-legadas/`, `research/migracao/` nem `research/linhagens/`;
- **nao promova claim e nao classifique** — a barra e `AGENTS.md` 2.5 e quem a atravessa e o `revisor-integrador`;
- **nao reescreva** `DEC-004`, `DEC-005`, `DEC-009` nem `DEC-010`: estado passado nao se reescreve, e a correcao de citacao de `DEC-010` secao 4 ja registra o precedente;
- **nao entregue so o desenho.** Se as duas metades nao couberem numa rodada, **bloqueie** com a medicao que mostra por que, e o planejador fatia. Entrega parcial aqui e a prosa que a secao acima recusa;
- **nao invente independencia por decreto.** Ha exatamente um precedente vivo, voluntario, em `research/tarefas/T-159/eventos/000009-tarefa-transicao.md:19`; se a declaracao de linhagem passar a ser cobrada, diga por qual mecanismo.

### Papel reencaminhado, e por que

`OP-681` declara `papel_alvo: diretor`. Esta tarefa nasce com `papel: agente-cientifico` por decisao do planejador: `research/governanca/papeis/diretor.md` e um papel **por lab**, e a secao 6 dele confina as saidas a `outbox/propostas.md`. A entrega aqui inclui codigo em `research/ferramentas/` e teste executado, e endereca-la ao diretor produziria bloqueio por falta de autoridade — o modo de falha que `planejar.js` cita como `OP-017`. A metade de decisao continua atravessando o rito de `DEC-009` secao 4. **Prioridade 1** pelo mesmo motivo: a janela sem guarda esta aberta agora.

### Criterio de aceitacao

A entrega declara o que mediu, o que nao mediu, e o limite do que afirma; traz comando e saida para cada numero; e responde as sete perguntas de `DEC-010` secao 7 ou diz explicitamente qual delas deixou em aberto e por que.

### CRITERIO DE MORTE

falha se qualquer um destes for verdadeiro na entrega: (1) o esquema entregue nao declarar, em texto, em que nivel dele mesmo o mecanismo se coloca e por que esse nivel fecha o laco de DEC-010 secao 5; (2) o numero de atores independentes exigido no nivel mais alto for MAIOR que o numero de linhagens distintas devolvido pelo script de DEC-010 secao 4 na janela de 7 dias, rodado na data da entrega e com a saida colada, sem que a entrega declare por escrito o que acontece quando nao ha atores elegiveis suficientes; (3) nao existir verificacao executavel que REPROVE uma alteracao que remova ou enfraqueca qualquer das quatro condicoes de AGENTS.md secao 2.5 fixadas em DEC-005 secao 3, com comando e saida registrando que ela FALHA hoje contra a arvore atual, sem guarda, e PASSA depois da entrega; (4) node research/ferramentas/validar.js devolver mais que 1 erro ou mais que 2 avisos, que e a base que medi as 01:08:32Z de 2026-09-09 UTC; (5) a entrega enfraquecer ou remover qualquer das quatro condicoes de AGENTS.md secao 2.5, qualquer item da lista fechada de escalada-ao-dono.md secao 1 ou qualquer linha da secao 5 de DEC-009 — acrescentar guarda e permitido, afrouxar e a falha que DEC-009 secao 10 manda reverter como primeira providencia.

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
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | caac39ecd178682d7cfeee2c5dc341c0dc42dfe3e6516769dba731fa88f7f39e | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 69f8433c7a3f9cbba012f99e434b2153238fa0cf55a83b55569002dbc6ba00ac | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | 9464bd79e9248d0791a58a1992b7a4af7ce8ec17174f3834abbfaec88abf68ca | Wikilink normativo de research/governanca/PAPEIS.md |  |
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
