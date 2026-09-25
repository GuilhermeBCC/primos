---
id: montagem:T-197:83ffdbd8-38d7-4e7a-b5bf-4cefd4e9a12a
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-24
atualizado_em: 2026-09-24
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-197
papel: agente-cientifico
tarefa_sha256: 38e79e2ea0bc19a40cf701dc5ac91238f60ea26ebf39c662cfb77115cc3355aa
tarefa_contrato_sha256: 99d282061c0a7ec18cb011eafc63c729b731caa339954a473801a78113aec520
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-197

## Instrucoes

Origem research/oportunidades/OP-682-dec-008-exibe-como-verbatim-do-dono-uma-frase-escrita-pelo-as.md (defeito, promovido de research/zeladoria/Z-067-dec-008-apresenta-como-verbatim-do-dono-uma-frase-que-e-refo.md, que traz os dois comandos node -e da medicao e o menor conserto palavra por palavra). Triada e aceita por planejador-g1 em 2026-09-23; respostas na secao Decisao da OP. DEFEITO. DEC-008 linha 20 exibe em bloco de citacao, como fala do dono, uma frase que pela medicao de Z-067 foi escrita pelo assistente num tool_use Write as 2026-09-08T13:28:16.761Z; a fala real do dono, as 13:24:28.503Z, e outra. AGENTS.md 2.1 atribui toda autoria ao dono e proibe o agente de assumir ou fabricar a voz dele; um verbatim fabricado numa DEC viva e o mesmo defeito em forma de citacao. O planejador conferiu em 2026-09-23 que o transcript existe (ls, 2108030 B) e que a linha 20 de DEC-008 tem hoje o texto citado (sed -n 18,22p). O QUE FAZER. (0) Reproduzir a medicao de Z-067 com os comandos dela, colando a saida com hora em UTC. (1) Se reproduzir: trocar o bloco de citacao pelo verbatim real do dono, com o horario, e acrescentar uma linha de prosa que diga que a formulacao anterior era parafrase do assistente, sem mudar o que foi decidido. (2) Registrar no DEC-008.log.md pelo protocolo de historico (npm run research:historico), com o motivo. (3) Conferir por diff que nada fora do trecho mudou. NAO FACA. Nao mudar nenhum item decidido por DEC-008, parametro do piloto nem a secao 8. Nao editar outras DEC-*, AGENTS.md, piloto-frente-admitida.md nem T-174/T-175. Nao interpretar o que o dono quis alem do verbatim. Nao copiar trecho do transcript alem das duas falas necessarias. Nao escrever wikilink literal de exemplo sem crase. NAO promover claim. CRITERIO DE MORTE: a tarefa falha se, depois da edicao: (1) o bloco de citacao de research/governanca/DEC-008-piloto-de-frente-cientifica.md (hoje linha 20) continuar exibindo como fala do dono texto que nao aparece em entrada role: user do transcript ~/.claude/projects/C--Users-guilh-projects-javascript-primos/c262a384-2ab0-4673-9556-b6a368101409.jsonl, conferido por comando cuja saida vai colada na entrega; (2) qualquer byte de DEC-008 fora do trecho da citacao e do paragrafo que a enquadra mudar, em particular os parametros do piloto e a secao 8 (conferir por diff); (3) a troca nao ficar registrada no DEC-008.log.md com o motivo e a medicao; (4) no passo 0 a medicao de Z-067 nao reproduzir, isto e, existir entrada role: user anterior a 2026-09-08T13:28:16.761Z com a frase citada: nesse caso a tarefa entrega o negativo e nao edita nada Criterio de aceitacao: a citacao exibida em DEC-008 e verbatim do dono conferido por comando, o diff mostra so o trecho, e a entrega declara o que mediu, o que nao mediu e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Excecoes declaradas na montagem, porque a propria tarefa as nomeia: (a) LEITURA do transcript em Exclusoes, no caminho declarado, somente depois de conferir o sha256 pinado, e somente pelos dois comandos de Z-067 (ou equivalente que imprima apenas timestamp, role e as duas falas); (b) ESCRITA em research/governanca/DEC-008-piloto-de-frente-cientifica.md (so o bloco de citacao e o paragrafo que o enquadra) e em research/governanca/DEC-008-piloto-de-frente-cientifica.log.md (por npm run research:historico). Nenhum outro arquivo fora da outbox. Diff de conferencia contra a fotografia congelada em bundle/arquivos/.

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
| DEC-008 | research/governanca/DEC-008-piloto-de-frente-cientifica.md | 46071a93dc44e8975f2b1b0fe76cd80a57107900332f0ab911b92c68fc6e98c5 | fotografia antes da edicao; objeto do conserto (bloco de citacao da linha 20 e paragrafo que o enquadra) |  |
| research.historico.governanca-dec-008-piloto-de-frente-cientifica | research/governanca/DEC-008-piloto-de-frente-cientifica.log.md | 246b80a56a1be354385200b5a7e828cc4f20082d06dd048d9cf897a6a122c032 | historico append-only que recebe a entrada da troca (passo 2) |  |
| OP-682 | research/oportunidades/OP-682-dec-008-exibe-como-verbatim-do-dono-uma-frase-escrita-pelo-a.md | 02d50cac8025cccbe6275c9b9d2a24d6e800f2875c51287140a12fad2831d92c | oportunidade de origem, enunciado falseavel e criterio de morte |  |
| Z-067 | research/zeladoria/Z-067-dec-008-apresenta-como-verbatim-do-dono-uma-frase-que-e-refo.md | dd4951b8ac1b61398b430328fe5baaf1cac31a438879bd2b511751fcadb2aaa7 | item de zeladoria com os dois comandos node -e da medicao (passo 0) e o menor conserto |  |
| research.ferramentas.historico | research/ferramentas/historico.js | c0d8247080b40c056f1da45aa438c18425ff14e16d4d72a02fd137cd93d94742 | ferramenta de npm run research:historico, usada no passo 2 |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | dependencia estatica de historico.js |  |

## Exclusoes

| caminho | motivo |
|---|---|
| ~/.claude/projects/C--Users-guilh-projects-javascript-primos/c262a384-2ab0-4673-9556-b6a368101409.jsonl | transcript fora do repositorio (2108030 bytes por ls -la; sha256 173c9c0b229cf2d7244be373d6e16728d51c25b48098dec252d33a40fdc5cb58 por sha256sum em 2026-09-24 na montagem); nao e copiado porque (a) a tarefa proibe copiar trecho alem das duas falas e (b) sozinho estouraria o teto de 1000000 com as fontes do plan (538902); e entrada de leitura NOMEADA pela propria tarefa: o executor le no caminho declarado, confere primeiro que o sha256 bate com este pino, e so entao roda os dois comandos de Z-067; sha divergente = devolver |
| research/governanca/DEC-009-*.md, research/governanca/protocolos/escalada-ao-dono.md | citados por OP-682 para justificar que norma e editavel pelo fluxo; a tarefa proibe edita-los e o conserto nao depende do texto deles |
| research/tarefas/T-174, research/tarefas/T-175 | ja concluidas (estado_operacional lido em tarefa.md); a tarefa proibe edita-las; nao leem a linha 20 em voo |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
