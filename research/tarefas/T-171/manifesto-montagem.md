---
id: montagem:T-171:c7fa68c6-688b-4fab-a82a-afbb81f66c4f
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-17
atualizado_em: 2026-09-17
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-171
papel: agente-cientifico
tarefa_sha256: ddc02d633fdeebe21ae0c1a861ee3c469f01a0bcb9b9605b9543e0acd35fc404
tarefa_contrato_sha256: 9f8dd64e801fb41633c96c853ae61de9f1dda5d420c1bc25734fe1c60450786e
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-171

## Instrucoes

Proposta pelo executor de T-170, confirmada por agente-1. Motivo declarado: e exatamente esta ausencia que deixou `DEC-006` secao 4 contar "4 pontos" enquanto o inventario de T-170 achou dezoito superficies, sem nada acusar a divergencia. O custo de esquecer uma lista e silencioso hoje; com o par, e um erro de validacao. CRITERIO DE MORTE: falha se, depois de instalado, uma divergencia deliberada plantada em uma das tres listas NAO fizer `validar.js` reprovar; ou se o par reprovar a arvore intacta. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox de artefatos cientificos.
Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Classe plataforma: onde a edicao acontece

Esta e uma tarefa `classe: plataforma` (precedente: T-163, T-165, T-167, T-170, T-173, T-175,
T-177, T-180, T-181, T-183 — todas editaram `research/ferramentas/` diretamente, fora da
`outbox/`, porque o deliverable e o proprio codigo de producao). `validar.js` e
`oportunidades.js` estao congelados abaixo em `## Arquivos` (nao em Exclusoes) porque o
objetivo exige ler o padrao exato dos cinco pares ja instalados (`validateNormVsCode`,
linhas 671-758) antes de escrever o sexto, e a fidelidade do que a etapa 0 leu importa mais
aqui do que a economia de bytes. A edicao real, contudo, acontece na arvore viva
(`research/ferramentas/validar.js`), nao na copia congelada em `bundle/arquivos/` — igual ao
que as tarefas precedentes fizeram. `resultado.md` na `outbox/` documenta o diff e a saida do
teste.

### O par a instalar

Terceira fonte, alem de `OPPORTUNITY_STATES` (`validar.js:259`) e `STATES`
(`oportunidades.js:57`, ja exportada em `module.exports`): o enum de `estado` no front matter
de `research/schemas/oportunidade.schema.md`, na linha
`estado: <aberta|aceita|em_tarefa|sem_desfecho|recusada|encerrada>` — extraivel com a mesma
`enumeracaoDe(texto, marcador)` que os Pares 3 e 4 ja usam para `papel:`/`classe:` no schema de
tarefa. Adicionar como "Par 6" dentro de `validateNormVsCode`, seguindo a forma dos Pares 1-5
(ler os tres arquivos, comparar os tres conjuntos par a par, publicar `issues` nomeando o
arquivo e os valores divergentes de cada lado). Hoje as tres listas coincidem
(`["aberta","aceita","em_tarefa","sem_desfecho","recusada","encerrada"]`); o par so deve acusar
quando alguma delas divergir das outras duas.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| research.ferramentas.validar | research/ferramentas/validar.js | 32c3247262f81c9e9cc9c0dc5cbb51f2e9edeb3bd18085bdeb89d6bd5e19f209 | arquivo de producao a editar: instalar o Par 6 dentro de validateNormVsCode |  |
| research.ferramentas.oportunidades | research/ferramentas/oportunidades.js | a5e79c0a2104570559b67460ecc096db18affca1fa35237b44d918cff48ce2a6 | fonte de STATES, o lado "codigo" do par novo |  |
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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | 31ed901cd96c32a21cb92f489dfd16d9630b558d8f106f21696f9458adeef876 | perfil normativo e papel |  |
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
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/metadata.js | dependencia estatica de validar.js e oportunidades.js; irrelevante ao objetivo (so comparar tres enumeracoes de estado, sem tocar leitura de markdown) |
| research/ferramentas/propriedade.js | dependencia estatica de validar.js; irrelevante ao objetivo (propriedade de entidade cientifica, nao enumeracao de estado) |
| research/ferramentas/artefatos-aposentados.js | dependencia estatica de validar.js; irrelevante ao objetivo |
| research/ferramentas/revisao-critica.js | dependencia estatica de validar.js e oportunidades.js; irrelevante ao objetivo |
| research/ferramentas/historico.js | dependencia estatica de validar.js e oportunidades.js; irrelevante ao objetivo |
| research/ferramentas/catraca-normativa.js | dependencia estatica de validar.js; irrelevante ao objetivo (guarda de nivel 3, nao toca estado de oportunidade) |
| research/ferramentas/evidencia.js | dependencia estatica de oportunidades.js; irrelevante ao objetivo |
| research/ferramentas/papeis.js | dependencia estatica de oportunidades.js; irrelevante ao objetivo |
| research/ferramentas/tarefas.js | dependencia estatica de oportunidades.js; irrelevante ao objetivo (a lista de estados de TAREFA ja tem o Par 1; este par e sobre estado de OPORTUNIDADE) |
| research/ferramentas/zeladoria.js | dependencia estatica de oportunidades.js; irrelevante ao objetivo |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
