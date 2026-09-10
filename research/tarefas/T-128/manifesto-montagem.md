---
id: montagem:T-128:597a382a-52f4-4026-a3a1-3ccc423d7dc6
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-09
atualizado_em: 2026-09-09
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-128
papel: agente-cientifico
tarefa_sha256: b937267397bdaa2d8cf2d07743114ce9312e6c52836a06f0781d1807f046357b
tarefa_contrato_sha256: 7cd2de60d9e3d8e22c20f358aebae8400bbd208bbf5cf179b773ee3e94ca89cf
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-128

## Instrucoes

ORIGEM: ordem direta do dono em 2026-08-31, depois de `T-126` medir a ausencia em ato. A mesma
proposta esta em `research/tarefas/T-126/outbox/propostas.md` e NAO foi confirmada — o executor
de `T-126` nao pode confirmar as proprias propostas. Se o revisor de `T-126` confirmar aquela
proposta depois, a tarefa nascida dali e duplicata desta e deve ser recusada citando este ID.

O QUE FAZER:

1. ANTES DE ESCREVER, procurar a rota que talvez ja exista. Se `promover` ja for possivel por
outra ferramenta, o ramo (a) do criterio de morte manda FALHAR e registrar onde. Procure em
`research/ferramentas/*.js` por quem escreve a coluna `Fase` de `propriedade.md`.

2. O ATO, e ele e exatamente este: na linha da entidade em `research/migracao/propriedade.md`,
a coluna `Fase` vai de `preparada` (ou `validada`) para `migrada` E a coluna `Origem atual` vai
de `obsidian` para `research`. As duas juntas: `propriedade.js` valida que fase `migrada` exige
`origem_atual: research` (`researchOwned`/`expectedOrigin`), entao mudar so uma derruba o
validador. A coluna `Atualizado em` recebe o instante.

3. OS PORTOES, todos obrigatorios e todos com teste que exercita a RECUSA:
   (i) a entidade existe no manifesto e esta em `preparada` ou `validada`;
   (ii) `compare-claim` devolve `ok: true` — promover dossie que diverge do legado transferiria
   autoridade para uma copia que ja nao bate;
   (iii) nenhum parecer bloqueante aberto contra a entidade (`revisao-critica.js` exporta
   `bloqueios`); `validar.js` ja recusa isso DEPOIS, e o portao existe para nao chegar la;
   (iv) o arquivo de `Destino` existe em disco.

4. O QUE MUDA DEPOIS, e o comando tem de conferir: ao entrar em `migrada` a entidade SAI da
isencao de fase de `validar.js` (`FASES_ISENTAS = preparada, validada`) e as regras plenas
voltam. Rode `validar.js` depois de escrever; se ele reprovar por causa da promocao, DESFACA a
escrita e devolva o erro — promover nao pode deixar o repositorio invalido.

5. REGISTRO: `propriedade.md` tem `.log.md` companheiro e a escrita passa por `appendHistory`,
como `recertificar.js` ja faz. O `motivo` diz a CAUSA, nao o ato.

6. TESTE, em `research/testes/`: um caso feliz e os tres de recusa do item 3. Use raiz
temporaria; nao promova entidade de producao no teste.

ENTRADAS POR CAMINHO: `research/ferramentas/migrar.js`;
`research/ferramentas/propriedade.js` (`PHASES`, `validateOwnership`, `researchOwned`);
`research/ferramentas/validar.js` (`FASES_ISENTAS`, `validateCriticalReviews`);
`research/ferramentas/recertificar.js` (o padrao de reescrever celula por linha exata, e nao
por regex global); `research/migracao/propriedade.md`;
`research/tarefas/T-126/outbox/resultado.md` secao 5, que lista o que falta para `C-074`.

O QUE NAO FAZER: NAO promover nenhuma entidade de producao nesta tarefa — escrever o comando e
uma coisa, usa-lo e outra, e usar exige parecer e ator distinto. Nao atribuir classificacao
epistemologica. Nao mexer em `fontes-legadas/`. Nao afrouxar `validar.js` para o comando passar:
se o validador reprovar uma promocao, o defeito e da promocao.

CRITERIO DE ACEITACAO: a entrega mostra o comando, os quatro portoes com o teste que exercita a
recusa de cada um, a saida de `npm test` e de `validar.js`, e declara o que o comando
deliberadamente NAO faz.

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
| research.ferramentas.migrar | research/ferramentas/migrar.js | 9e299a42999e54af094385bd9022a329cf68d33d9ed324ae1c8441da853cce44 | alvo do ato: onde o comando promote vive (ENTRADAS POR CAMINHO da tarefa) |  |
| research.ferramentas.propriedade | research/ferramentas/propriedade.js | e57af4eb63c69eead3e4f57f0f1710fc093eaff2f9f73e6cc70313eb52ba2a29 | PHASES, validateOwnership, researchOwned: o par fase/origem que o portao escreve |  |
| research.ferramentas.validar | research/ferramentas/validar.js | 8dfe9431ecfecf6fa55cdc757b01f1042668a16788911573cd2503674970b7f8 | FASES_ISENTAS e validateCriticalReviews: a guarda pos-escrita e o que muda ao entrar em migrada |  |
| research.ferramentas.recertificar | research/ferramentas/recertificar.js | e7456e128df6e979ee08150f6a5c0a3804dcc5a1601e694c1aa3b7f49fac9e15 | padrao de reescrita celula-por-linha-exata que o item 2 da tarefa manda seguir |  |
| research.ferramentas.revisao-critica | research/ferramentas/revisao-critica.js | a803da658d18f223acfdf43cab86396205ba3572122894168a2548cf745a8c3d | exporta bloqueios(), o portao 3 |  |
| research.ferramentas.historico | research/ferramentas/historico.js | c0d8247080b40c056f1da45aa438c18425ff14e16d4d72a02fd137cd93d94742 | appendHistory, exigido pelo item 5 (registro em .log.md companheiro) |  |
| research.testes.nucleo | research/testes/nucleo.test.js | 1e99bec7bf6eece8579979d5b89bc72a6cb398c778e8a26605e8d8e6d44bc7aa | item 6: onde vivem o caso feliz e os testes de recusa dos portoes |  |
| T-126.outbox.resultado | research/tarefas/T-126/outbox/resultado.md | 2f9740d638b74f79859d1855743d3703ee7dc8708f3759c28c0d41772970a980 | secao 5: o que falta para C-074, nomeado nas ENTRADAS POR CAMINHO. T-126 esta cancelada, logo o artefato e imutavel |  |
| T-128.outbox.resultado | research/tarefas/T-128/outbox/resultado.md | df53b9f288320cc4b6ea8a0cc07c63b81f5be2540b40548b226f7bd3e2898dd6 | entrega da volta anterior, que nunca recebeu veredito (evento 000009 foi de em_revisao direto a bloqueada) | montando_contexto |
| RC-T-128 | research/revisoes/RC-T-128-a-guarda-pos-escrita-nunca-dispara-validateresearch-retorna-.md | 14b598a6559144f2dadd87462ed4b44ab207ab2e7aea2a32c809cb6ef5279155 | o parecer bloqueante que devolveu a volta anterior; achados 2-5 nao cairam |  |
| OP-530 | research/oportunidades/OP-530-a-guarda-pos-escrita-de-migrar-js-promote-nunca-dispara-vali.md | 1faff318ab595215d838dfa4aa00106c57a41a432ca730cd2fcfef6b75faaa61 | achado 1 de RC-T-128, ja encerrado com conserto; o bundle o carrega para o executor conferir o conserto e nao acreditar |  |
| OP-579 | research/oportunidades/OP-579-o-portao-2-de-migrar-js-promote-dossie-diverge-tem-cobertura.md | 66e04ae8ab6c1b1d85a46ffbd8da353e561607786796410f11b49f7b9bfbc646 | cobertura zero do portao 2, que e o proprio criterio de morte (b) desta tarefa |  |
| OP-580 | research/oportunidades/OP-580-bloqueios-indexa-parecer-por-igualdade-exata-de-alvo-e-ignor.md | 75a3a338309f414048de1c5691605b78eb2f081a6bfb19de9b2681fe5ea34e8a | ponto cego de bloqueios() por alvo em faixa; roteado como objeto proprio, entra como contexto do portao 3 |  |
| research.ferramentas.preparar-linhagem | research/ferramentas/preparar-linhagem.js | 9baca4444d105db8ad879c6684548fbccdc9844ae86fbef3d25ae1a04abbcd52 | terceira e ultima rota que escreve em propriedade.md; insere com fase 'preparada' fixa. Entra para o executor poder conferir por leitura o criterio de morte (a), e nao acreditar na busca de quem montou |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | dependencia estatica de migrar.js, validar.js, revisao-critica.js, historico.js, preparar-linhagem.js e do teste: parseMarkdownFile/mdFront |  |
| research.ferramentas.artefatos-aposentados | research/ferramentas/artefatos-aposentados.js | bdab9cbaca5078c58deee64e251671a45380afcc8f055ecf111cd93c2abde31a | dependencia estatica de validar.js e do teste |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | dependencia estatica de validar.js: entra porque validateResearch e a guarda pos-escrita do portao, e o executor tem de poder ler por que ela reprova |  |
| research.ferramentas.projetar | research/ferramentas/projetar.js | 4d89345b5b72a8ee0054de5ea84494caa2aa51b0483111723ad3c93f769c6849 | dependencia estatica do teste; le fase 'migrada' de propriedade.md (linhas 77 e 200), o que muda quando o comando promove |  |
| research.ferramentas.projetar-espinha | research/ferramentas/projetar-espinha.js | dcb280696bdff6b60970f71e91aaa8d083f56023be4f23bb99f7cb23290ae253 | dependencia estatica do teste; FASES_NA_CAMADA inclui 'migrada' |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/oportunidades.js | Dependencia estatica de `validar.js` e do teste, EXCLUIDA por decisao e nao por esquecimento: incorpora-la arrasta o fecho transitivo `evidencia.js`, `papeis.js`, `tarefas.js` e `zeladoria.js`, que sao a largura do validador e da suite, nao o caminho de `promote`. Nenhum dos quatro portoes le a fila de oportunidades. |
| lib/legado.js | Fora de `research/`: `researchFrameworkSource` so resolve caminho que comece por `research/`, entao NENHUM bundle pode congelar este arquivo. E dependencia estatica de `migrar.js` (`caminhoLegado`, usado pelo portao 2 ao localizar o REGISTRY legado) e do teste. Limite conhecido da montagem, registrado como proposta na outbox. |
| lib/registry-parser.js | Mesma razao estrutural: fora de `research/`. Dependencia estatica de `migrar.js` (`parseRegistryFile`, o parser do REGISTRY que o portao 2 compara) e do teste. |
| package.json | Fora de `research/` e sem cabecalho `research-meta`, logo `researchFrameworkSource` nao o resolve e a montagem nao pode congela-lo. Transcrito aqui o que o executor precisa: `scripts.test` = `node test/run.js`. |
| test/run.js | Mesma razao: fora de `research/`. Transcrito aqui o que importa para o criterio de morte (c): o runner executa 8 arquivos, e `research/testes/nucleo.test.js` e o primeiro deles (linhas 20-27 do arquivo). Logo `npm test` cobre o bloco de promote. |
| research/ferramentas/*.js (40 dos 47 arquivos) | Varredura exaustiva na montagem: dos 47 .js sob research/ferramentas/, 10 mencionam propriedade.md e apenas 3 ESCREVEM nela (migrar.js, preparar-linhagem.js, recertificar.js) — os tres estao incorporados. Os demais 40 nao tocam o ledger de propriedade e nao alteram nenhum dos quatro portoes. Denominador: 47 arquivos, criterio: grep por 'propriedade.md' cruzado com grep por chamada de escrita cujo alvo e a variavel do caminho do ledger |
| research/testes/*.js (7 dos 8 arquivos) | Serie inteira do mesmo padrao. Somente nucleo.test.js contem o bloco de promote (busca por 'promoteEntity' devolve 13 linhas, todas em nucleo.test.js, zero nos outros 7). Os excluidos sao busca-literal, catraca-normativa, operacao, painel, planejar, rag-piloto e zeladoria |
| research/oportunidades/OP-*.md (todas menos OP-530, OP-579, OP-580) | Serie de centenas de arquivos do mesmo padrao. Incorporadas somente as tres que a cadeia desta tarefa nomeia: OP-530 (achado 1 de RC-T-128, encerrado) e OP-579/OP-580 (achados 2-5 roteados no evento 000010). Exclusao em bloco, motivo unico: as demais nao citam migrar.js promote nem propriedade.md |
| research/revisoes/RC-*.md (todas menos RC-T-128) | Serie do mesmo padrao. Somente o parecer contra T-128 alcanca esta tarefa |
| research/tarefas/T-NNN/ (todas menos T-126 e T-128) | Serie do mesmo padrao. T-126 mediu a ausencia em ato e e nomeada nas ENTRADAS POR CAMINHO; T-128 e esta tarefa. As demais pastas de tarefa nao sao entrada declarada |
| research/tarefas/T-128/eventos/*.md (11 arquivos) | Ledger de transicao da propria tarefa. Nao e entrada do ato: o que os eventos 000009 e 000010 dizem esta reproduzido em RC-T-128 e OP-530, que estao incorporados. Excluidos para nao congelar dentro do bundle um ledger que continua vivo fora dele |
| research/tarefas/T-128/manifesto-montagem.md da volta anterior (sha256 3474ccdac9213835e097cc68f95f21f938660578cdaba50fdb0d8631a14e268c, versionado em git 7a82ef9c) | Superado por esta montagem. Fica registrado aqui com digest e commit porque a entrega da volta anterior (outbox/resultado.md, incorporada) foi produzida contra ELE, e aquele manifesto nao continha nenhuma das 15 fontes que a tarefa declara em ENTRADAS POR CAMINHO |
| research/migracao/propriedade.md.log.md e demais companheiros .log.md | Historico companheiro dos arquivos incorporados. Nao e entrada do ato; o que o executor precisa saber sobre appendHistory esta em historico.js, incorporado |
| fontes-legadas/ (tudo alem dos tres arquivos-nucleo ja listados) | Tarefa de classe plataforma: nao le fonte cientifica legada. Os tres arquivos-nucleo entram por padrao da ferramenta de montagem, nao por escolha desta tarefa |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
