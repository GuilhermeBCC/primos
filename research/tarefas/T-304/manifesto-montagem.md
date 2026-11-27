---
id: montagem:T-304:bb788baf-c8c1-4ada-bbe9-b55eb9a39774
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-27
atualizado_em: 2026-11-27
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-304
papel: agente-cientifico
tarefa_sha256: b096242556ababf4f49338dc3af01c141d2abff95e1ef09cb9851253ff327c27
tarefa_contrato_sha256: a80f1ffc114969f4ed17b59e178ded1eb8a7c274c7764f7f283ec421472d9d4e
outbox: [resultado.md, propostas.md, codigo/ensaio-t304.js, tabelas/guardas-superficie.diff.txt, tabelas/claims-nativos.test.diff.txt, tabelas/brain-file-backend.test.diff.txt, tabelas/projetar.diff.txt, tabelas/evidencia.schema.diff.txt, tabelas/claim-nativo.diff.txt, tabelas/ensaio-t304.saida.txt, tabelas/npm-test-t304.txt, tabelas/guardas-superficie-copia.txt, tabelas/projetar-copia.txt, tabelas/projetar-espinha-medicao.txt]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-304

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-27: 'Vamos atacar o que sobrou em aberto'. Antecedentes: T-300 (rito), T-302 (teste), RC-T-300-r2, RC-T-302. Nao tocar validar.js (nivel 3, OP-1004 fica fora), AGENTS, README, MANIFESTO, OBJETIVOS. O protocolo research/governanca/protocolos/claim-nativo.md pode receber acrescimo coerente com as mudancas (so acrescenta). Diffs ficam na outbox; quem aplica e o revisor-integrador, no mesmo ato. Declarar a outbox completa na montagem (OP-1010). Nao mudar o C-113. Nunca grep com -i e -F juntos; sem commit; Write/Edit, nada de heredoc ou node -e com barras; nao matar node alheio; contas longas em background.

PLANO DE EXECUCAO (anotado na etapa 0, ANTES de qualquer medicao; ator executor-t304): (0) ENSAIO em copia FORA do repositorio (scratchpad/t304/), por script codigo/ensaio-t304.js (module.exports + require.main): copia git ls-files, com .git local clonado do repositorio (para T-174 E3.7/E3.8, OP-1012) se a clonagem funcionar; a copia inclui o C-113 REAL e os 76 dossies legados. (1) MEDIR antes de mudar, sobre a copia sem diff: (a) guarda (d) devolve zero achado com 1 nativo; (b) como cada fixture de ataque se comporta com a guarda ATUAL (deve passar sem acusar: e a falha a consertar); (c) o que projetar.js imprime para o C-113 real em renderIndex e renderHtml (a palavra null aparece onde? OP-1005 pressupoe que sim; medir antes de aceitar); (d) o que projetar-espinha.js faz com o nativo (quem e filtrado, por que: fasePorDestino ve propriedade.md, escopoDe exige a linha Escopo); (e) o que o teste de brain-file-backend faz com o ataque A1 (legado_id com recuo). (2) ITEM 1 (OP-1008): em guardas-superficie.js (d), (i) o parecer apontado por parecer_merito tem ator igual a ator_critico; (ii) o ator do evento conformidade_evento e distinto de ator_executor e de ator_critico; testes em claims-nativos.test.js, um por conferencia, mais controle conforme; criterio: zero achado no C-113 real e nos 76 legados. Lacuna a medir: o evento do C-113 tem ator integrador-t301 = ator_criacao: a conferencia de ator_criacao contra o evento fica FORA (o contrato pede so distinto de executor e critico) e e declarada. (3) ITEM 2 (Z-106): test/brain-file-backend.test.js troca a regex por parseMarkdownFile de metadata.js; teste do ataque A1 (recuo), de A2 (coluna 0) e de dossie sem front matter (mensagem legivel, nao TypeError). (4) ITEM 3 (OP-1005/Z-105): projetar.js renderIndex e renderHtml sem null para so_research (enunciado ou rotulo do dossie), com teste; so aplicado onde a medicao mostrar a palavra null; onde a medicao nao a mostrar, registrar que a OP pressupunha linha que nao e alcancada (frontier null). (5) ITEM 4 (OP-1006): bloco condicional (origem_claim nativa) em research/schemas/evidencia.schema.md, campo a campo, com o criterio que a guarda (d) aplica e com a lista conferida por comando contra CAMPOS_NATIVOS; mais acrescimo coerente em claim-nativo.md sec.11 (so acrescenta). (6) ITEM 5: projetar-espinha.js: medir; implementar so se for seguro (nao muda o digest nem a saida dos 76 legados, nao exige inventar Escopo); senao registrar por que nao em tabelas/projetar-espinha-medicao.txt e resultado.md. (7) Provar tudo na copia: diffs aplicados por git apply -p1 --check; ensaio: C-113 real e legados NAO acusados; cada ataque novo (ator do parecer diferente de ator_critico; evento com ator igual a executor; evento com ator igual a critico; A1; null no html) pego; guardas-superficie.js e projetar.js rodados na copia; npm test inteiro na copia, comparado com o npm test da copia sem diffs. (8) Critério de morte, pela letra: alguma mudanca so passa acusando C-113 ou um dos 76 legados, ou exige tocar validar.js -> entrega as outras e registra a que caiu. Regras: AGENTS 2.1-2.5, 2.8, 2.10, 2.11; nunca grep com -i e -F juntos; sem commit; sem tocar validar.js nem C-113; Write/Edit, nada de heredoc nem node -e com barras. Autor de execucao: executor-t304.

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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 59139b2f8c9a1db5b9335dc75f98424845a91cf229f1466a08496e92dc251899 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | db74adb4d2c49d1e33b4368289a86be2b00bdd476ccfaee339d46539a2435c63 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 4f75874a7d773190f0d6c3641680e9b3140155e41a6c381f731c975fb3e510bf | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 7ec6767b47386bef7e17a34b58fce39b7b18407553b95c96edd8bf698f127b0d | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| AGENTS | AGENTS.md | 25100c7c6265209c38b64a7be411e22db86fefd2bf26a089744c5c15434de61b | norma raiz: 2.4, 2.8, 2.10 |  |
| PKG | package.json | 6a5a50712404175d6416944f4178f6d299db358571c9ee047b444ce18bbd884d | scripts de npm test e preflight |  |
| TST-RUN | test/run.js | 8eb7d2071f16ec5a2d3cbf4d7c3d27a9df960198267a120e13cc38c235d276ab | runner de npm test |  |
| research.ferramentas.guardas-superficie | research/ferramentas/guardas-superficie.js | 876d9db79b6136b1e83c62e1d9a9905ad6d93c54b7dd4c968a59f3cb6b19b568 | item 1: guarda (d) conferirClaimsNativos |  |
| research.ferramentas.projetar | research/ferramentas/projetar.js | 7fa8e2d17e65d3283d1b78a8f7aa55e9876dbcb8219117904b56787fefe9d906 | item 3: renderIndex/renderHtml/enumerarClaims |  |
| research.ferramentas.projetar-espinha | research/ferramentas/projetar-espinha.js | dcb280696bdff6b60970f71e91aaa8d083f56023be4f23bb99f7cb23290ae253 | item 5: lista de fronteiras e objetivos |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | item 2: parseMarkdownFile |  |
| research.ferramentas.propriedade | research/ferramentas/propriedade.js | 593f4e70f4c22b0b7d051baca2fc342333c492022b8560a5bbcbfb32488b4f08 | item 5: dependencia de projetar-espinha.js |  |
| TOOL-brain | brain.js | 954fbdf51b54ffae575bb76c0e2f0f0071f76d5b692da5bdfad6ef23e8cc1154 | rota /api/brain/graph, usada por test/brain-file-backend.test.js |  |
| LIB-registry-parser | lib/registry-parser.js | 4b804d694514635d6042f2b61d63dadb70364906beb1b0b643c83c27e3527112 | parseRegistryFile |  |
| LIB-legado | lib/legado.js | 718a8bad76137a5358206b6f46381819eb5de6fa1c547b88eac2458074277dbe | caminhoLegado |  |
| TST-BRAIN-FILE-BACKEND | test/brain-file-backend.test.js | d34b4295c6367464d6dd742ad7393ef90250cebf9aa572322e2afb54d34019bb | item 2: teste a consertar (Z-106) |  |
| research.testes.claims-nativos | research/testes/claims-nativos.test.js | 04853ae88efcd3ae12779a054ffa1f57a76d5d19a886a71531c7834ed302f40f | item 1 e 3: testes da guarda (d) e de projetar |  |
| research.testes.guardas-superficie | research/testes/guardas-superficie.test.js | d57b4dd9434501763071564271a748963ee0253b7763abf13cd799e074f16084 | teste CLI da guarda (T-242): copia poucos modulos para raiz temporaria |  |
| research.testes.nucleo | research/testes/nucleo.test.js | 60906094eddfc67a577825c81eab75285186591433d7d56bf333bff1f181059f | testes de renderIndex e do grafo (linhas 160-230) |  |
| research.protocolo.claim-nativo.v1 | research/governanca/protocolos/claim-nativo.md | cd045b35519725f8329ae21d33012aad79b92b7d9b6e859273b4c84d62b64a02 | protocolo: secoes 9 e 11 (pode receber acrescimo) |  |
| EVD-A-BRAIN-C-113 | research/evidencias/brain/C-113/evidencia.md | 7a9bb3c14ff9ccfde6899d4099e7d858e95e4202864f5fdd9352cde67fe0f466 | o nativo real; nao muda; controle: nenhuma mudanca pode acusa-lo |  |
| 348af8dc-f558-49fc-afa3-a2735c4f07dd | research/tarefas/T-301/eventos/000009-tarefa-transicao.md | dd61a54c2c59266cad76fc08ab1ceb3839064644e23b304554ba64fde344d3d3 | conformidade_evento do C-113 (ator do evento) |  |
| RC-T-301 | research/revisoes/RC-T-301-r3-pela-letra-do-par-5-se-sustenta-como-afirmacao-condiciona.md | 3adc6e178e5852fbe124399eb41cb44fb1d257b6d6a3b5b1838dfb264d4c8b97 | parecer_merito do C-113 (ator do parecer) |  |
| RC-T-300-r2 | research/revisoes/RC-T-300-r2-reentrega-os-nove-consertos-entraram-r0-r1-r2-fora-guarda-ob.md | a4d7482609513748c35d4b500f30c468e075b65c7160436d9bb62d99398e6634 | achado 3 (OP-1008) e limites da guarda |  |
| RC-T-302 | research/revisoes/RC-T-302-o-diff-sustenta-o-contrato-e-reproduz-6-de-6-o-classificador.md | 6d1f90d8ebae3a256a16caac87c60b9e006d88148e57dbd31f6562b77650aaf5 | achado 1, ataque A1 (Z-106) |  |
| OP-1008 | research/oportunidades/OP-1008-guarda-de-claims-nativos-nao-cruza-o-ator-do-parecer-com-ato.md | 35fffc85a62a894bdca5cbbb7d1ccc91a5c990ca3f9854a9e21828db48c8dbc1 | item 1 |  |
| OP-1005 | research/oportunidades/OP-1005-projetar-js-imprime-null-para-claim-so-research-em-renderind.md | 34a968d01213d78c8479b935668f4673273b1d211919027903862df2f053503e | item 3 |  |
| OP-1006 | research/oportunidades/OP-1006-campos-de-proveniencia-do-claim-nativo-fora-de-research-sche.md | 4ad0dcbb1ac789bad6b78709742c2b498e648090a0d6b5419eb72a119f0c9b57 | item 4 |  |
| Z-106 | research/zeladoria/Z-106-o-teste-novo-de-test-brain-file-backend-test-js-classifica-n.md | 9dfee96fe081027135a26c3904dbea5bc507d5146c8c9eeed7229027596f3ff1 | item 2 |  |
| Z-105 | research/zeladoria/Z-105-projetar-js-imprime-null-para-claim-so-research-em-renderind.md | 4bac0b787e15b6c5cd49fc1dc9c27a8f10e8b8de5ac88e4cab74080932b97ec3 | item 3 |  |
| T300-ensaio-portao | research/tarefas/T-300/outbox/codigo/ensaio-portao.js | a27ac6251410fb6621da637e11e5e37643782208b65f9badde0065c0e33e5eeb | modelo de ensaio em copia temporaria | concluida |
| T300-teste-claims-nativos | research/tarefas/T-300/outbox/codigo/teste-claims-nativos.js | aed8809d17024d4d45eb7d96beb85a89a87c2712d026b4efda54d308857a5a1a | fixture de dossie nativo valido | concluida |
| T302-ensaio | research/tarefas/T-302/outbox/codigo/ensaio-brain-file-backend.js | 71bd35bc93fff1407f625a3adaa8ced48f031a2e7ecac708017ad1d35eb1a3c0 | modelo de ensaio com npm test na copia | concluida |
| T302-diff | research/tarefas/T-302/outbox/tabelas/brain-file-backend.diff.txt | a9cf35fd4ede329d3b1ebd9cf94cf5fd4402541e9dfaa931b13483ab086b5ee8 | modelo de diff entregue | concluida |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/validar.js | nivel 3, a tarefa proibe tocar; o ensaio roda o npm test completo na copia, que o exercita sem eu le-lo aqui. Risco declarado: defeito dele que o npm test revele sera lido so como saida. |
| research/ferramentas/revisao-critica.js | dependencia estatica de projetar.js; nao e objeto de nenhum dos 5 itens. Risco declarado: comportamento lido so como saida do npm test na copia. |
| research/ferramentas/historico.js | dependencia estatica de guardas-superficie.js e nucleo.test.js; nao e objeto dos 5 itens. Risco declarado: comportamento lido so como saida do npm test na copia. |
| research/ferramentas/artefatos-aposentados.js | dependencia estatica de brain.js e nucleo.test.js; nao e objeto dos 5 itens. Risco declarado: comportamento lido so como saida do npm test na copia. |
| research/ferramentas/migrar.js | dependencia estatica de nucleo.test.js; nao e objeto dos 5 itens. Risco declarado: comportamento lido so como saida do npm test na copia. |
| research/ferramentas/oportunidades.js | dependencia estatica de nucleo.test.js; nao e objeto dos 5 itens. Risco declarado: comportamento lido so como saida do npm test na copia. |
| research/ferramentas/migrar | variante sem extensao de require em nucleo.test.js, resolvida para migrar.js acima. |
| research/ferramentas/oportunidades | variante sem extensao de require em nucleo.test.js, resolvida para oportunidades.js acima. |
| research/evidencias/brain/C-*/evidencia.md alem do C-113 (os 76 legados) | o ensaio nao le dossie legado por conteudo isolado: enumerarClaims e a guarda os varrem por pasta e legado_id; a medicao dos 76 e feita por comando sobre a copia, com o denominador publicado. Entram so pelo `git ls-files` da copia (limite declarado, como em T-300 e T-302). |
| research/tarefas/T-300/outbox/ (resultado, propostas, diffs), research/tarefas/T-302/outbox/ (resultado, propostas, saidas) | o modelo de entrega esta nos scripts e no diff de T-302 incluidos; o resto e prosa de entrega ja aceita e instalada. |
| research/revisoes/RC-T-300-o-rito-de-claim-nativo-fecha-o-id-e-a-propriedade-mas-admite.md (r1) | superado pelo RC-T-300-r2 incluido, que aceita a reentrega; o achado 3 que importa (OP-1008) esta em r2. |
| research/projecoes/ (fronteiras.md, objetivos.md, index.md, graph.json) | saida gerada, regeneravel; o ensaio roda projetar.js e projetar-espinha.js na copia e le o resultado la. Nenhum item altera projecao no repositorio. |
| research/tarefas/T-303/, fontes-legadas/ alem de REGISTRY, STATE e RETRACTIONS | T-303 e outra tarefa em curso (arvore suja alheia, nao tocar); o resto do acervo legado nao e objeto. |
| research/governanca/FLUXO.md, research/governanca/protocolos/escalada-ao-dono.md, DEC-004, DEC-009 | contexto de barra de evidencia que a tarefa nao altera (AGENTS 2.5 esta no AGENTS.md incluido). Risco declarado: se alguma mudanca tocar a barra, a leitura delas faltaria; o plano nao toca. |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
