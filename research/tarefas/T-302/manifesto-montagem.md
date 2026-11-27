---
id: montagem:T-302:e9e04333-c7b2-4fd8-adae-9d864239bf4a
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-26
atualizado_em: 2026-11-26
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-302
papel: agente-cientifico
tarefa_sha256: 91c74f59389e77cbcb4384fb55c93c9003d67eb40ead10eb1c9d4f846a831d6a
tarefa_contrato_sha256: 7abb152ebe4b8a57707105aa4875caca1c7e695150578db48466a99c6cd9ea6d
outbox: [resultado.md, propostas.md, codigo/ensaio-brain-file-backend.js, tabelas/brain-file-backend.diff.txt, tabelas/ensaio-brain-file-backend.saida.txt, tabelas/npm-test-sem-nativo.txt, tabelas/npm-test-com-nativo.txt, tabelas/varredura-asserts.txt]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-302

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-26: 'Sim, consertar e recriar'. Origem: OP-1011 (aberta por integrador-t301). Nao mudar projetar.js, brain.js, validar.js nem guardas-superficie.js salvo se a medicao mostrar que o defeito e deles; nesse caso entregar o diff e o porque. O diff fica na outbox; quem aplica e o revisor-integrador. Nao criar C-113 nesta tarefa: o integrador o recria pelo rito claim-nativo.md depois de aceitar e instalar, como ato separado. Nunca grep com -i e -F juntos; sem git commit; escrever com Write/Edit, nunca heredoc ou node -e com barras; nao matar processo node alheio; contas longas em background.

PLANO DE EXECUCAO (anotado na etapa 0, antes de qualquer medicao do teste): (1) MEDIR por script na outbox (codigo/ensaio-brain-file-backend.js), em copia temporaria do repositorio rastreado por git FORA do repositorio (scratchpad): como projetar.js marca o nativo em graph.json (campos presente_em/source/rigor/statement_type) e quais asserts de test/brain-file-backend.test.js e de research/testes/nucleo.test.js mudam com um nativo (contagem de claims, retractions, claims_confirmed, C-046). (2) Varrer test/ e research/testes/ por asserts que contem claims contra o REGISTRY (git grep, com motor, denominador e controle positivo) e registrar em tabelas/varredura-asserts.txt; o que ja passa com nativo (nucleo.test.js linha 181-182 ja usa so_research) nao entra no diff. (3) Entregar o MENOR diff do TESTE test/brain-file-backend.test.js: (a) todo claim do REGISTRY presente no grafo, um a um; (b) todo claim extra no grafo exige presente_em so_research, source research e pasta em research/evidencias/brain sem legado_id; (c) nada mais afrouxado (stats.claims_confirmed continua contra o REGISTRY: o nativo tem status null e nao conta). (4) Provar o diff em copia temporaria nos quatro casos (sem nativo; com nativo valido; com extra nao nativo; com legado faltando) e npm test inteiro nessa copia com e sem nativo. Dossie nativo ficticio: gerado pelo script (molde claim-nativo.md sec.9 mais fixture de teste-claims-nativos.js), nunca dentro de research/ do repositorio; C-113-desfeito do scratchpad int301 NAO e lido (esta fora do bundle e depende de eventos de T-301 que a copia nao teria). LIMITE DECLARADO: o objeto medido (o repositorio) e copiado por git ls-files na etapa 1, como em T-300; ferramentas copiadas conferem por sha256 com as linhas deste manifesto. Autor de execucao: executor-t302. Regras: AGENTS 2.1-2.5, 2.8, 2.10, 2.11; nunca grep com -i e -F juntos; sem git commit; nao criar C-113.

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
| TST-BRAIN-FILE-BACKEND | test/brain-file-backend.test.js | 28503a75d216f4d5cc6b3adf35b44bec9f23b70031e1985d305e224527a2f8c7 | teste a consertar |  |
| TST-RUN | test/run.js | 8eb7d2071f16ec5a2d3cbf4d7c3d27a9df960198267a120e13cc38c235d276ab | runner de npm test |  |
| TST-REGISTRY-PARSER | test/registry-parser.test.js | 5bf509a09a0f0670e95dc101d41a4f36fca0609eb8fe6b1740fd602fceb0c6a9 | outro teste que le o REGISTRY |  |
| research.ferramentas.projetar | research/ferramentas/projetar.js | 7fa8e2d17e65d3283d1b78a8f7aa55e9876dbcb8219117904b56787fefe9d906 | enumerarClaims: so_research |  |
| research.ferramentas.guardas-superficie | research/ferramentas/guardas-superficie.js | 876d9db79b6136b1e83c62e1d9a9905ad6d93c54b7dd4c968a59f3cb6b19b568 | guarda (d): o que um dossie nativo valido exige |  |
| TOOL-brain | brain.js | 954fbdf51b54ffae575bb76c0e2f0f0071f76d5b692da5bdfad6ef23e8cc1154 | rota /api/brain/graph |  |
| LIB-registry-parser | lib/registry-parser.js | 4b804d694514635d6042f2b61d63dadb70364906beb1b0b643c83c27e3527112 | parseRegistryFile |  |
| LIB-legado | lib/legado.js | 718a8bad76137a5358206b6f46381819eb5de6fa1c547b88eac2458074277dbe | caminhoLegado |  |
| research.protocolo.claim-nativo.v1 | research/governanca/protocolos/claim-nativo.md | cd045b35519725f8329ae21d33012aad79b92b7d9b6e859273b4c84d62b64a02 | rito do claim nativo (sec.3, 9, 11) |  |
| OP-1011 | research/oportunidades/OP-1011-test-brain-file-backend-test-js-exige-graph-claims-registry-.md | 8651304d26ba98c44039f0dea677274560653ca89687f91c8af64b05ec3dbda4 | oportunidade de origem |  |
| research.testes.claims-nativos | research/testes/claims-nativos.test.js | 04853ae88efcd3ae12779a054ffa1f57a76d5d19a886a71531c7834ed302f40f | teste existente de nativo (fixture) |  |
| research.testes.nucleo | research/testes/nucleo.test.js | 60906094eddfc67a577825c81eab75285186591433d7d56bf333bff1f181059f | contem assert de graph.claims contra o REGISTRY (linha 167-182) |  |
| T300-ensaio-portao | research/tarefas/T-300/outbox/codigo/ensaio-portao.js | a27ac6251410fb6621da637e11e5e37643782208b65f9badde0065c0e33e5eeb | modelo de ensaio em copia temporaria | concluida |
| T300-teste-claims-nativos | research/tarefas/T-300/outbox/codigo/teste-claims-nativos.js | aed8809d17024d4d45eb7d96beb85a89a87c2712d026b4efda54d308857a5a1a | fixture de dossie nativo valido | concluida |

## Exclusoes

| caminho | motivo |
|---|---|
| research/evidencias/brain/C-*/evidencia.md (os 76 dossies) | o ensaio nao le dossie legado por conteudo; enumerarClaims os lista por pasta e legado_id. Medicao na etapa 1 por comando, sobre a copia temporaria. |
| research/ferramentas/metadata.js | dependencia estatica de projetar.js, guardas-superficie.js, brain.js ou nucleo.test.js; nao e objeto do conserto (criterio de morte so o aciona se o defeito vier de projetar.js ou brain.js, que estao incluidos); incluir transitivamente passaria o teto de bytes. Risco declarado: comportamento lido so como saida do npm test na copia temporaria. |
| research/ferramentas/propriedade.js | dependencia estatica de projetar.js, guardas-superficie.js, brain.js ou nucleo.test.js; nao e objeto do conserto (criterio de morte so o aciona se o defeito vier de projetar.js ou brain.js, que estao incluidos); incluir transitivamente passaria o teto de bytes. Risco declarado: comportamento lido so como saida do npm test na copia temporaria. |
| research/ferramentas/revisao-critica.js | dependencia estatica de projetar.js, guardas-superficie.js, brain.js ou nucleo.test.js; nao e objeto do conserto (criterio de morte so o aciona se o defeito vier de projetar.js ou brain.js, que estao incluidos); incluir transitivamente passaria o teto de bytes. Risco declarado: comportamento lido so como saida do npm test na copia temporaria. |
| research/ferramentas/historico.js | dependencia estatica de projetar.js, guardas-superficie.js, brain.js ou nucleo.test.js; nao e objeto do conserto (criterio de morte so o aciona se o defeito vier de projetar.js ou brain.js, que estao incluidos); incluir transitivamente passaria o teto de bytes. Risco declarado: comportamento lido so como saida do npm test na copia temporaria. |
| research/ferramentas/artefatos-aposentados.js | dependencia estatica de projetar.js, guardas-superficie.js, brain.js ou nucleo.test.js; nao e objeto do conserto (criterio de morte so o aciona se o defeito vier de projetar.js ou brain.js, que estao incluidos); incluir transitivamente passaria o teto de bytes. Risco declarado: comportamento lido so como saida do npm test na copia temporaria. |
| research/ferramentas/validar.js | dependencia estatica de projetar.js, guardas-superficie.js, brain.js ou nucleo.test.js; nao e objeto do conserto (criterio de morte so o aciona se o defeito vier de projetar.js ou brain.js, que estao incluidos); incluir transitivamente passaria o teto de bytes. Risco declarado: comportamento lido so como saida do npm test na copia temporaria. |
| research/ferramentas/migrar.js | dependencia estatica de projetar.js, guardas-superficie.js, brain.js ou nucleo.test.js; nao e objeto do conserto (criterio de morte so o aciona se o defeito vier de projetar.js ou brain.js, que estao incluidos); incluir transitivamente passaria o teto de bytes. Risco declarado: comportamento lido so como saida do npm test na copia temporaria. |
| research/ferramentas/projetar-espinha.js | dependencia estatica de projetar.js, guardas-superficie.js, brain.js ou nucleo.test.js; nao e objeto do conserto (criterio de morte so o aciona se o defeito vier de projetar.js ou brain.js, que estao incluidos); incluir transitivamente passaria o teto de bytes. Risco declarado: comportamento lido so como saida do npm test na copia temporaria. |
| research/ferramentas/oportunidades.js | dependencia estatica de projetar.js, guardas-superficie.js, brain.js ou nucleo.test.js; nao e objeto do conserto (criterio de morte so o aciona se o defeito vier de projetar.js ou brain.js, que estao incluidos); incluir transitivamente passaria o teto de bytes. Risco declarado: comportamento lido so como saida do npm test na copia temporaria. |
| scratchpad int301/C-113-desfeito | fora do repositorio, fora do bundle; depende de eventos e parecer de T-301 que a copia nao teria. Substituido por dossie ficticio gerado pelo script a partir do molde de claim-nativo.md sec.9 e do fixture de teste-claims-nativos.js. Risco declarado: o dossie ficticio nao e o C-113 real; a prova e do teste, nao do C-113. |
| research/ferramentas/validar.js, propriedade.js, projetar-espinha.js, sobrepor-nota.js | nao sao objeto do conserto (criterio de morte: so se o defeito vier deles). O ensaio roda npm test completo na copia, que exercita validar.js e a guarda sem que eu os leia aqui. Risco declarado: defeito deles que o npm test revele sera lido so como saida, sem codigo no bundle. |
| research/testes/ alem de claims-nativos.test.js e nucleo.test.js | a varredura de asserts por git grep na etapa 1 (sobre a copia) cobre o restante; os arquivos que nao contem REGISTRY ficam fora. Operacao.test.js, zeladoria.test.js e outros contam REGISTRY so como texto de caminho (reconhecimento: git grep -l REGISTRY achou 4 em research/testes e 3 em test/). |
| research/tarefas/T-301/ e research/revisoes/ | T-301 e o contexto de OP-1011 (integrador-t301 mediu 81 != 80); o numero esta na OP-1011 e sera REMEDIDO por script. |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
