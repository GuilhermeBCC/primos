---
id: montagem:T-305:0e6c28c2-0980-4e67-92d4-adad83ab5774
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-27
atualizado_em: 2026-11-27
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-305
papel: agente-cientifico
tarefa_sha256: 9527f2c1672985170591d9ebc25df6fd17c5ef2e549c103c3cb863b0cae962ee
tarefa_contrato_sha256: 670b732686bde7dd530c2fdb33928528a6a7a458e15f0cb8d9ce069f478bb736
outbox: [resultado.md, propostas.md, codigo/ensaio-t305.js, tabelas/medicao-catraca.txt, tabelas/montar-contexto.diff.txt, tabelas/montar-contexto.test.diff.txt, tabelas/frente-cientifica.test.diff.txt, tabelas/projetar-espinha.diff.txt, tabelas/claims-nativos.test.diff.txt, tabelas/ensaio-t305.saida.txt, tabelas/e37-e38-copia-com-git.txt, tabelas/e37-e38-copia-sem-git.txt, tabelas/npm-test-t305.txt]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-305

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-27: 'Vamos atacar o que sobrou em aberto'. Antecedentes: RC-T-301 A7, RC-T-302, RC-T-304-r2. Nao tocar validar.js (nivel 3), AGENTS, README, MANIFESTO, OBJETIVOS, C-113. Se montar-contexto.js for nivel 3 pela catraca (research/ferramentas/catraca-normativa.js ARQUIVOS_N3), parar o item 1 e registrar; os outros seguem. Diffs na outbox; quem aplica e o revisor-integrador. Declarar a outbox completa na montagem. Nunca grep com -i e -F juntos; sem commit; Write/Edit, nada de heredoc ou node -e com barras; nao matar node alheio; contas longas em background.

PLANO DE EXECUCAO (anotado na etapa 0, ANTES de qualquer medicao; ator executor-t305): (M) Catraca medida na montagem: `ARQUIVOS_N3` de catraca-normativa.js tem seis arquivos e montar-contexto.js NAO esta entre eles (tabelas/medicao-catraca.txt reproduz); o item 1 segue. (0) ENSAIO em copia FORA do repositorio (scratchpad/t305/), por codigo/ensaio-t305.js (module.exports + require.main): git ls-files copiados mais .git clonado (com-git) e uma copia sem .git (sem-git). (1) item 1: derivar a allowlist do CONTRATO por vocabulario fechado, sem caminho livre: (a) tokens entre crases `outbox/<caminho>` passam por validOutboxPolicy; (b) nomes bare `prova.md` e `evidencia.md` (nao precedidos de `/`) nas secoes Objetivo e Instrucoes; tudo entra como OPCIONAL (so resultado.md continua obrigatorio); `--outbox` explicito segue valendo. Teste com tarefa ficticia de claim e de pesquisa simples, mais negativos (`..`, absoluto, `**`, `outbox/*.md`, `MANIFESTO.md`). (2) item 2: t.skip com motivo escrito em E3.7/E3.8 SO quando PROJECT_ROOT nao tem `.git`; copia com .git roda; prova nas duas copias. (3) item 3: celula() escapa `\` antes de `|`; teste de contagem com divisor que consome o par `\\`, e o ataque a\|b. Criterio de morte: o item que so passe afrouxando a allowlist ou deixando de rodar E3.7/E3.8 no repositorio real cai e e registrado; os outros seguem.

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
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | be4d79e2bec5b386b87d75c206fc728d45d93d673f120df13755ef63da0529e3 | perfil normativo e papel |  |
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
| research.ferramentas.montar-contexto | research/ferramentas/montar-contexto.js | b315784b0a8b2dec1fb54daacb05221251acc1f8c24884206e0c4b23987603e5 | item 1: allowlist options.outbox, planContext |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | medicao: ARQUIVOS_N3 (leitura; nivel 3, nao se toca) |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | b684a22780540d1c677dca1f2126fb9ec76d344344e227f795e590633b2bfee2 | dependencia estatica de montar-contexto.js: taskContractDigest, resolveWithin |  |
| research.ferramentas.papeis | research/ferramentas/papeis.js | 18e5294b075bc50f25f3f374d3cdd047c96fbdaad6e807d5187c159b07d84c24 | dependencia estatica de montar-contexto.js |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | dependencia estatica: parseMarkdownFile |  |
| research.ferramentas.propriedade | research/ferramentas/propriedade.js | 593f4e70f4c22b0b7d051baca2fc342333c492022b8560a5bbcbfb32488b4f08 | dependencia estatica de montar-contexto.js |  |
| LIB-legado | lib/legado.js | 718a8bad76137a5358206b6f46381819eb5de6fa1c547b88eac2458074277dbe | dependencia estatica de montar-contexto.js |  |
| research.testes.montar-contexto | research/testes/montar-contexto.test.js | 02b09c80fa33f6c1632c34efedf538a40dc54b9471e8e25c5a1b2b188e2bd9ce | item 1: onde entra o teste novo (fixture de tarefa) |  |
| research.testes.frente-cientifica | research/testes/frente-cientifica.test.js | 5f3df355a857b6a34a2e7e8b44195973d34a89703d96c5f72bb048f8f4bbf1c1 | item 2: E3.7 e E3.8 |  |
| research.ferramentas.projetar-espinha | research/ferramentas/projetar-espinha.js | e77eebf2bddb9f5858da5a17f3b55b9846994769dc67636ad65b4c9b97c2bc6b | item 3: celula() |  |
| research.testes.claims-nativos | research/testes/claims-nativos.test.js | e27c7d9e3ab665f2b39c8c94816f727c00eb8a658e770f3efdae1584490ca78f | item 3: teste de contagem de pedacos |  |
| OP-1010 | research/oportunidades/OP-1010-montar-contexto-js-usa-allowlist-padrao-so-com-resultado-md-.md | 8e00b707b033cdc3eec0d368a4538185afa18bdbc9c54be2d52a99c6f7a7aa67 | item 1 |  |
| OP-1012 | research/oportunidades/OP-1012-t-174-e3-7-e-e3-8-usam-git-show-e-falham-em-copia-do-reposit.md | c9dabb205663ec34fff77b10884e0a9f924c85b1fdbd1a61999998a03c19ebc1 | item 2 |  |
| Z-107 | research/zeladoria/Z-107-celula-de-projetar-espinha-js-escapa-sem-escapar-a-barra-ant.md | dc5bf38c2ff74c40c56c4d9e0fd9bcbeb7762a436d99fed51c26491805ac0361 | item 3 |  |
| RC-T-301 | research/revisoes/RC-T-301-r3-pela-letra-do-par-5-se-sustenta-como-afirmacao-condiciona.md | 3adc6e178e5852fbe124399eb41cb44fb1d257b6d6a3b5b1838dfb264d4c8b97 | achado A7 (item 1) |  |
| RC-T-302 | research/revisoes/RC-T-302-o-diff-sustenta-o-contrato-e-reproduz-6-de-6-o-classificador.md | 6d1f90d8ebae3a256a16caac87c60b9e006d88148e57dbd31f6562b77650aaf5 | OP-1012 medido (item 2) |  |
| RC-T-304-r2 | research/revisoes/RC-T-304-r2-r2-os-sete-consertos-entraram-e-reproduzem-552-543-0-9-ensai.md | 0000000000000000000000000000000000000000000000000000000000000000 | achado 1, ataque a|b (item 3) |  |
| T304-ensaio | research/tarefas/T-304/outbox/codigo/ensaio-t304.js | 4dabd3c4eff0f32e9fd4d8b788af5b8fb3acc27f8c64268f3845ddc6710892eb | modelo de ensaio em copia com .git clonado e npm test |  |
| T304-diff | research/tarefas/T-304/outbox/tabelas/projetar.diff.txt | a4ad8dcba15e5b9bd2ef424fb3cd9847cd6cbea570dc623b142efe488510f455 | modelo de diff entregue |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/testes/operacao.test.js | 420 KB; estouraria o teto do bundle. Lido na montagem so nas linhas 655-680 e 2790-2850 (testes de planContext/outbox: manifesto do diretor com `outbox_opcional: [propostas.md]` e `saidasDoPapel`). Risco declarado: se a mudanca do item 1 quebrar outro teste desse arquivo, so o `npm test` da copia o revela, e a correcao sai como diff. |
| research/ferramentas/despertar.js | dependencia estatica de tarefas.js ou de frente-cientifica.test.js; o item 2 so mexe no teste, nao nelas. Risco declarado: comportamento lido so como saida do `npm test` na copia. |
| research/ferramentas/lease.js | dependencia estatica de tarefas.js ou de frente-cientifica.test.js; o item 2 so mexe no teste, nao nelas. Risco declarado: comportamento lido so como saida do `npm test` na copia. |
| research/ferramentas/propor.js | dependencia estatica de tarefas.js ou de frente-cientifica.test.js; o item 2 so mexe no teste, nao nelas. Risco declarado: comportamento lido so como saida do `npm test` na copia. |
| research/ferramentas/revisao-critica.js | dependencia estatica de tarefas.js ou de frente-cientifica.test.js; o item 2 so mexe no teste, nao nelas. Risco declarado: comportamento lido so como saida do `npm test` na copia. |
| research/ferramentas/validar.js | nivel 3, a tarefa proibe tocar; o ensaio roda o npm test completo na copia, que o exercita sem eu le-lo aqui. |
| research/ferramentas/painel/, research/ferramentas/guardas-superficie.js, research/ferramentas/projetar.js | alterados por T-304 e nao por esta tarefa; o `npm test` da copia os exercita. |
| research/governanca/FLUXO.md, research/governanca/protocolos/escalada-ao-dono.md, DEC-004, DEC-009 | a tarefa nao altera a barra de evidencia nem o fluxo. |
| research/tarefas/T-304/outbox/ alem de ensaio-t304.js e projetar.diff.txt | o resto e prosa de entrega ja aceita e instalada (T-304 concluida). |
| research/tarefas/T-299/, research/tarefas/T-301/ | origem da observacao A7; o que importa esta citado em RC-T-301 (achado A7) e no contrato de T-305; o contrato de T-301 nomeia `prova.md` e `evidencia.md` em prosa (medido na montagem por grep em research/tarefas/*/tarefa.md). |
| fontes-legadas/ alem de REGISTRY, STATE e RETRACTIONS | o acervo legado nao e objeto. |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
