---
id: montagem:T-237:63d1eba4-7d40-4958-b2ef-e6374de668bf
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-11
atualizado_em: 2026-10-11
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-237
papel: agente-cientifico
tarefa_sha256: d7f15b108ac386541692a1682a740412231ff9b32ffd02894d6a6bc232f8d191
tarefa_contrato_sha256: e0f6d5890b1da0342fac7f25855f4a72db921acedd64c5f6a32594c6a330f0f8
outbox: [resultado.md, norma/FONTES-E-ESCRITA.md, norma/FONTES-E-ESCRITA.log.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-237

## Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-11: 'pode seguir com as OPs abertas'; autoriza excecao a DEC-012 para esta tarefa de plataforma. Origens: OP-884, OP-889, OP-891, OP-898 (ler inteiras) e os casos concretos de T-228 (A1 sem superficie), T-227, T-231. Ler DEC-010, research/ferramentas/catraca-normativa.js e research/tarefas/T-176/outbox/resultado.md para saber o nivel e o rito de FONTES-E-ESCRITA.md. Texto da norma vai na outbox; quem aplica e o integrador. Nao mexer em AGENTS.md (nivel 3).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Montagem de 2026-10-11 (cientifico-T237-s1, retomada apos limite de API; o plano automatico trouxe so as fontes padrao, sem nenhuma das que a tarefa nomeia)

1. **Nivel da norma (lido de `catraca-normativa.js` e `T-176/outbox/resultado.md` pergunta 2).** `FONTES-E-ESCRITA.md` esta em `research/governanca/`, fora de `ARQUIVOS_N3`; a etapa 1 confere por `node -e` sobre `require("./research/ferramentas/catraca-normativa.js")` (medido na montagem: `ARQUIVOS_N3.includes(FONTES-E-ESCRITA.md)` = false; `ARQUIVOS_ANCORADOS` idem; ancoras que citam o arquivo = 0). Nivel 2 = 3 rotulos distintos, rito de `tarefas.js`. Um patch em `validar.js`/`tarefas.js`/`catraca-normativa.js` seria nivel 3 (3 linhagens independentes) e aumentaria o quorum da entrega; a etapa 1 decide se algum patch e necessario e declara o custo.
2. **Fatos medidos na montagem (2026-10-11, GNU/Git Bash, Node v26.7.0, git 2.47.1.windows.2):**
   - `git ls-files artigos | wc -l` = 74 e `find artigos -type f | wc -l` = 74; `git ls-files artigos | grep -c '\.log\.md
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
| research.governanca.fontes-escrita.v1 | research/governanca/FONTES-E-ESCRITA.md | 0611ced4f3c51f9dc3aabff7c8eb7eb83a39183f6b6cd0a5dd54329dd2687473 | norma a alterar (copia congelada = versao antes) |  |
| research.governanca.fontes-escrita.log | research/governanca/FONTES-E-ESCRITA.log.md | 0b5292054d7c361dbcd6fc54e506736269cf9935504d5cf98532f611340f372b | historico a estender (formato e digest_depois) |  |
| DEC-010 | research/governanca/DEC-010-o-quorum-de-norma-escala-com-o-nivel-dela.md | da753fb57c6e62e05268a754aedb9b1d0792e43bb5253953056d95341ddce628 | nivel e quorum de norma |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | lista de arquivos de nivel 3 e ancoras (a norma alterada nao entra) |  |
| research.testes.catraca-normativa | research/testes/catraca-normativa.test.js | 2057319b98288a09095863849646fdf54f84cb30422fe578401afeca4a04597b | teste da catraca |  |
| RES-T-176 | research/tarefas/T-176/outbox/resultado.md | eb144670fb884787592bda54fb17e93cacb1b45cc9d655a365f926a661fb858b | desenho dos tres niveis e do quorum |  |
| RES-T-231 | research/tarefas/T-231/outbox/resultado.md | d206bbcc13c00cf01f9b4001d1205b8d05fc8ccba44dcfb30a93f41cbf096db7 | modelo de instrucao de aplicacao com sha256; fontes-t225 |  |
| RES-T-228 | research/tarefas/T-228/outbox/resultado.md | ac7aedbfbdf040597116ae37c180dd5a32171b5b25674db6c6717e462a21d251 | casos A1..A5 sem superficie |  |
| research.ferramentas.validar | research/ferramentas/validar.js | 34c10b7631dbc3517b0b30dcab2908aa21bbc04cf0e5f6299952e7de8d3e2241 | o que o portao exige de fontes-tNNN/ e de research/; artigos/ fora do alcance |  |
| research.testes.fontes-externas-raiz | research/testes/fontes-externas-raiz.test.js | 6cd91f1574353079e6056753b58e0428f9dfdb9a574f67d1d0124c43c441a4c9 | teste do portao de raiz de fonte externa |  |
| artigos.README | artigos/README.md | 01db7ac9e9bfe6e17cda9f1f89dc6fad9e5e837254831da522dd9ee17fe7edda | origem e regime de artigos/ |  |
| artigos.INDEX | artigos/INDEX.md | 64bd4ac7813575ff2cdbb73608cd81f387e6f0424a418f16dda2855392a93134 | indice de artigos |  |
| fontes-t225.README | fontes-t225/README.md | a36aef0c249761a9cf790f696f06aaeb84293bbd64cfafcf5eca80040dd7d3d8 | fonte externa existente na raiz |  |
| fontes-t225.git.brain-README.meta | fontes-t225/git/brain-README.md.meta.md | 02bd792d9b212382deb7ce0ffee63bd3fd6e22ff94942a6dacc35982ec8aed81 | sidecar da copia do texto dos 6 objetivos |  |
| fontes-t225.git.brain-README | fontes-t225/git/brain-README.md | 1d12a42a41eb014a5706b4af8bdc5860a7d9954def3cc4e75c6debfce079b139 | texto dos 6 objetivos (caso OP-889) |  |
| OP-884 | research/oportunidades/OP-884-log-pesquisa-e-roadmap-proximos-passos-da-frente-c-carregam-.md | 86709d31aa0dfe8cfdcc023b6601519a1dfa10f2e335ee9813bbbdd4b3b456b3 | origem da tarefa |  |
| OP-889 | research/oportunidades/OP-889-o-texto-dos-6-objetivos-readme-do-brain-nao-tem-superficie-v.md | a0280e88a769e7a31d4771193fccd1f32b4b285aac5d5cf308fbc296610fc36e | origem da tarefa |  |
| OP-891 | research/oportunidades/OP-891-artigos-fora-da-tabela-de-superficies-de-fontes-e-escrita-2-.md | 66e27eb946688d14e21ecc4c8143f65216e08364f0e2ff5fdd30eb2a888be13a | origem da tarefa |  |
| OP-898 | research/oportunidades/OP-898-fontes-e-escrita-md-2-nao-tem-classe-para-copia-de-fonte-ext.md | 4b6de40de88fe63ef3ab58be495d39fcfda9ec9d58ac86907a20b1bc8e52b2e7 | origem da tarefa |  |
| OP-881 | research/oportunidades/OP-881-fontes-t225-na-raiz-50-arquivos-de-fonte-externa-sem-cabecal.md | dda4e8237d58449aee47255f7b236ff5b7f1ff63ce9d5de333feb759049fb8cc | origem da tarefa anterior (fontes-t225) |  |
| research.protocolo.escalada-ao-dono | research/governanca/protocolos/escalada-ao-dono.md | 35a829c4ee01185cebcade10011fe903c6b90d3a644d8a4fcf2769bb7e705fb0 | lista fechada do dono |  |
| research.DEC-009 | research/governanca/DEC-009-diretrizes-primarias.md | e3173fe61684e804b35c281ce73662ae4c7979696b132a34b50e3850b5f1f31c | DEC-009 secao 4 e 5 |  |
| T-079.extrato | research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md | 3bf5f8b8587a6732998b04342b5b41c9e7ab382515bf950b4acd7be8b1f7bde3 | exemplo de fontes-externas/ sob research/ (extrato com cabecalho proprio) |  |

## Exclusoes

| caminho | motivo |
|---|---|

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
` = 0 (nenhum arquivo de `artigos/` tem historico companheiro).
   - `grep -n artigos research/ferramentas/validar.js` = 0 linhas: o portao nao varre `artigos/`.
   - `ls -d fontes-t*` na raiz = so `fontes-t225`. `ls -d research/tarefas/*/fontes-externas` = T-079, T-080, T-226, T-229; os `.md` de la carregam front matter proprio (`tipo_documento: evidencia.fonte_primaria`, ver `T-079.extrato` no bundle) e `.log.md`.
   - Os dois textos que so existem no git: `git show 329f324e^:legacy/brain/pesquisas/complexidade_np_bacias_crt/LOG_PESQUISA.md` = 3370 bytes, sha256 `5948495c2bdb9d95d6970d7b85d79726bc8316835567042419f5f7e8a85642d2`; `.../ROADMAP_PROXIMOS_PASSOS.md` = 4541 bytes, sha256 `a4d98e011f4f9713bf58aa233e1207f9219d9d8e51d21a5eeb8255cba5c26560` (`git cat-file -s` e `git show | sha256sum`; `329f324e^` = `4dcad5c430476578a5aa6779f8776a7ff8592e62`).
   - `node research/ferramentas/busca-literal.js buscar --termo "complexidade_np_bacias_crt/LOG_PESQUISA" --em research/migracao/propriedade.md` = 0 hits, 1 arquivo varrido, 0 ilegiveis (motor ripgrep 14.1.1 pela rota do harness; SEM controle positivo no mesmo comando: o zero vale como "zero hits para esta consulta neste arquivo", nao como ausencia de origem declarada).
3. **Escopo da etapa 1:** propor texto de norma + `.log.md` + instrucao de aplicacao com sha256 antes de cada escrita; testar a aplicacao numa COPIA da arvore no scratchpad (`npm run research:preflight` e a catraca). Nao tocar `AGENTS.md`, a norma viva nem ferramenta viva. Nao ha acesso a rede nem ao repositorio fora do bundle depois do congelamento.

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

## Exclusoes

| caminho | motivo |
|---|---|

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
