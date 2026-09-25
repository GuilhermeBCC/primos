---
id: montagem:T-198:ca56ca6c-5ad1-4461-abb0-bfa8fae3a7ad
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-24
atualizado_em: 2026-09-24
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-198
papel: agente-cientifico
tarefa_sha256: 44acf8517a1dc44dee417e0637a5eec0080171e48d74234e5b1b277131127356
tarefa_contrato_sha256: 717c11af781c68e74f843cb7f6a524129bb89fe8b094b6793a9f74191f3a1ed7
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt, codigo/paley-c3.lean]
---

# Plano automático de contexto — T-198

## Instrucoes

Origem research/oportunidades/OP-697-c3-do-grafo-de-paley-em-lean-4-com-zero-sorry-e-tipo-que-nome.md (pesquisa, fatia 2 de OP-691; OP-696, a fatia de ambiente, esta encerrada por T-180). Triada e aceita por planejador-g1 em 2026-09-23; respostas na secao Decisao da OP. ESTA TAREFA E UMA RODADA. A OP admite ate tres rodadas antes de morrer por custo; esta e a primeira. Se nao fechar com zero sorry, a entrega falha pelo criterio de morte 1 e registra onde travou (qual lema de Mathlib faltou, com o nome e o estado do objetivo); essa falha e informativa e alimenta a rodada seguinte, que o planejador decide depois. ENTRADAS. Ambiente: research/tarefas/T-180/outbox/ (lean-toolchain, lakefile.toml, lake-manifest.json, codigo/regenerar.sh, piloto.lean); T-180/outbox/resultado.md registra lake build com EXIT_CODE=0 e a verificacao de axiomas sem sorryAx (linhas 32 e 47). O planejador conferiu em 2026-09-23 que ~/.elan/bin tem elan.exe, lake.exe e lean.exe (ls); lean nao esta no PATH do shell, e o executor declara o caminho que usou. Objeto: a formula de c3 do lab research/labs/sato-tate-vertical-cliques/ (lab.md linha 25 registra c3 a c5 com formula validada; a formula exata deve ser achada e citada nas fontes do lab, nao reconstruida de memoria). Restricao de OP-350 (aceita): o objeto vale sobre GF(q); nao exigir p primo como protecao. O QUE FAZER. (1) Transcrever e citar a formula de c3. (2) Enunciar em Lean 4 sobre Mathlib: corpo finito, caractere quadratico, SimpleGraph de Paley, contagem de triangulos (por exemplo via cliqueFinset 3), com as hipoteses que o tipo exigir. (3) Provar. (4) Entregar .lean, o comando de build, a saida, e #print axioms. (5) Registrar toda hipotese que o Lean exigiu e o claim nao declara. NAO FACA. Nao tentar c4 nem cliques maiores. Nao alterar o ambiente de T-180 no lugar: copiar para a outbox ou diretorio de trabalho da tarefa. Nao promover claim nem alterar rigor em lab.md, REGISTRY ou research/evidencias/: a prova verificada e insumo para a barra de AGENTS.md 2.5, que quem atravessa e o revisor-integrador. Nao declarar resultado novo: c3 e formula conhecida, e o objeto e a verificacao por maquina. Nao usar grep -i -F junto. CRITERIO DE MORTE: a tarefa falha se: (1) o .lean entregue contiver sorry, ou a verificacao de axiomas (#print axioms do teorema) listar sorryAx, ou lake build nao terminar com codigo de saida 0 no ambiente regenerado de T-180; (2) o tipo do teorema nao nomear um corpo finito generico (FiniteField, com a condicao de cardinalidade declarada) e o grafo de Paley com adjacencia pelo caractere quadratico, isto e, se compilar so como identidade em inteiros; (3) a formula de c3 enunciada nao for transcrita, com linha citada, de fonte do lab research/labs/sato-tate-vertical-cliques/; (4) a entrega tentar c4 ou qualquer clique maior. Se o enunciado exigido pelo Lean revelar hipotese que o claim de c3 nao declara, isso NAO e morte: a entrega registra a hipotese e abre oportunidade de registro contra o claim Criterio de aceitacao: .lean com zero sorry, lake build com saida 0 e #print axioms sem sorryAx colados na entrega; ou, na falha, o ponto exato em que travou. Em qualquer caso a entrega declara o que mediu, o que nao mediu e o limite do que afirma.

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

| LAB-SATO-TATE-VERTICAL-CLIQUES | research/labs/sato-tate-vertical-cliques/lab.md | 7f6c136d4c44814b31737b6a5932f437f0b92c763666264874af9e2084651bc2 | formula c3 e ambiente Lean |  |
| STV-FICHAMENTO-ESTADO-DA-ARTE | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_ESTADO_DA_ARTE.md | 1aa7a48bd00570ef53821b2bf0d6c858bc8134f67379c9db9cac6f65b85447f7 | formula c3 e ambiente Lean |  |
| OP-697 | research/oportunidades/OP-697-c3-do-grafo-de-paley-em-lean-4-com-zero-sorry-e-tipo-que-nom.md | a79f21bd3bb9104674a6c9e5bd872a307fb77eccff357a15ddeb236c04157135 | formula c3 e ambiente Lean |  |
| artefato:research/tarefas/T-180/outbox/resultado.md | research/tarefas/T-180/outbox/resultado.md | bf1c95b50b1109693fb818d673103259fee6d4185330282eec456bd2a95671aa | formula c3 e ambiente Lean | concluida |
| artefato:research/tarefas/T-180/outbox/lean-toolchain | research/tarefas/T-180/outbox/lean-toolchain | 8190e75a201741065fe508b28955dd64dd72d090babe5f70ce6848879d68ae88 | formula c3 e ambiente Lean | concluida |
| artefato:research/tarefas/T-180/outbox/lakefile.toml | research/tarefas/T-180/outbox/lakefile.toml | bd6c41974554f24ded52b51647a347bcc31c1ad1bc3be2714fa7e0a973b70db3 | formula c3 e ambiente Lean | concluida |
| artefato:research/tarefas/T-180/outbox/lake-manifest.json | research/tarefas/T-180/outbox/lake-manifest.json | 6e6fc431ce5168a3cb1e277c729496776231937af8e3873870bb106e7a722d3b | formula c3 e ambiente Lean | concluida |
| artefato:research/tarefas/T-180/outbox/piloto.lean | research/tarefas/T-180/outbox/piloto.lean | 7c441dd4d2a180f5f7fb8ae5caab6ccb8615efdba2f2135c77d8356ead96e206 | formula c3 e ambiente Lean | concluida |
| artefato:research/tarefas/T-180/outbox/codigo/regenerar.sh | research/tarefas/T-180/outbox/codigo/regenerar.sh | 676b85deba0ed9687e3c2ac4f8d4869f4d292f52d69362672d1812e0c39e8e57 | formula c3 e ambiente Lean | concluida |
| artefato:research/tarefas/T-180/outbox/tabelas/lake-build-frio.txt | research/tarefas/T-180/outbox/tabelas/lake-build-frio.txt | d8cd1acdf7bf1880ef54326b8df8bc3204a0d71080fe60d12ecee52218ddd93d | formula c3 e ambiente Lean | concluida |

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-legadas/labs/sato_tate_vertical_cliques/ exceto FICHAMENTO_ESTADO_DA_ARTE.md | demais series tratam c4-c7 e investigacoes posteriores; a fonte incorporada traz a formula c3 e a divergencia com o README historico ausente |
| research/tarefas/T-180/outbox/tabelas/ exceto lake-build-frio.txt | logs de cache e versoes redundantes; script regenerar.sh, pinagens e build frio incorporados |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
