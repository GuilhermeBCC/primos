---
id: montagem:T-299:1e2e212e-f731-4014-a297-5726fdaa78a7
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-24
atualizado_em: 2026-11-24
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-299
papel: agente-cientifico
tarefa_sha256: 5e5b792f59aa8693250b551d1e9f947432a14bace2e447bc9ec0cab954ee2dec
tarefa_contrato_sha256: 09ff01ffd3afd68c648f3cacc464dc1a83b4fb4aa13375b919aad0233678895f
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-299

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-24: 'Sim, levar a barra'. Origem: OP-981. Nao refazer derivacoes ja aceitas (T-288, T-290..T-296, T-291, T-298): citar. Escrever cada passo de modo que um leitor confira sem abrir outro arquivo alem das fontes citadas; marcar qualquer passo que nao tenha fonte como LACUNA. Se a constante for qualitativa (delta nao efetivo), dizer. Nao declarar originalidade nem 'inedito'. Nao escrever em research/evidencias/, dossie, fontes-externas/, fontes-legadas/, README, OBJETIVOS: o rascunho fica na outbox e quem cria o claim e o revisor-integrador, se a barra (AGENTS 2.5) for cumprida. Se nao existir rito para criar claim nativo (nao migrado do legado) em research/evidencias/brain/ e research/migracao/propriedade.md, registrar isso como achado em propostas.md em vez de inventar o rito.

PLANO DE EXECUCAO (anotado na etapa 0, antes de medir): (1) fixar o enunciado exato da forma (quantidade C(N)=N^(-1/2) soma_{p<=sqrt N} v_p(N!/prod x_j!) ln p; x_j=theta_j N inteiros; theta_j racionais em (0,1], soma 1, k>=2; N->infinito sobre multiplos do menor m com theta_j m inteiros) e conferir, por tabela, contra o que cada peca prova (Teorema A de RES-T-288 sec.3; reducao e Proposicao B de sec.4; H1* de RES-T-298 sec.5 com as tres correcoes de RC-T-298; Mathematika 39 Teorema 1 so como conferencia de eta(1/2)); (2) reconferir no PDF de Sander (Crelle 430, p.14 Teorema 3; p.2 definicao de A(X,Y); Mathematika 39 Lema 1) apenas o enunciado que a cadeia consome, com profundidade AGENTS 2.11; (3) escrever prova.md em passos numerados, cada um com fonte ou LACUNA; (4) lista de caixas-pretas e dizer que delta nao e efetivo; (5) script de verificacao algebrica exata da cadeia em N pequeno (identidade de Legendre via g, reducao a psi, soma de i>=3), com ground truth pi(10^6)=78498 no output, em outbox/codigo; nao e prova; (6) evidencia.md rascunho com classificacao proposta contra taxonomia, originalidade nao_avaliada; (7) propostas.md com o achado sobre rito de claim nativo (comando: git grep -n -E sobre governanca, propriedade.md e MANIFESTO; migracao-entidade.md so trata entidade legada com linha em propriedade.md) sem inventar rito. Criterio de morte: a letra da tarefa (passo sem fonte alem das caixas-pretas, ou enunciado das pecas diferente do da forma). Regras: AGENTS 2.1-2.5, 2.10, 2.11; nunca grep -i com -F; sem git commit; nada em research/evidencias, fontes-externas, fontes-legadas, README, OBJETIVOS. Autor de execucao: cientista-t299.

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
| RES-T-288 | research/tarefas/T-288/outbox/resultado.md | 3ac82b110f4e8a1c741673a2a227f618a2a0c229936e92781064c976eb44a529 | Teorema A (passo i>=2), Proposicao B, reducao a H1* | concluida |
| RES-T-298 | research/tarefas/T-298/outbox/resultado.md | 92dee18ea22810b958affc54464c2bda9fb08d514483e0b63b7b995d96babbb9 | H1* por Sander Teorema 3; eta(1/2) por Mathematika 39 | concluida |
| RES-T-291 | research/tarefas/T-291/outbox/resultado.md | eeb01afbac7a9ab302ff9ea75162bbf79fc0808806f0e3a4a61fda8bd217e07c | precedencia: eta(1/2) de Sarkozy 1985 via Sander | concluida |
| COD-T-298-CONVERSAO | research/tarefas/T-298/outbox/codigo/sander-conversao.js | 0cac9f8af5febf5ea5af40f4caddd767d343c7d4e3267bcb1f1f9c4dd9c8a7c5 | conversao n->N de Sander Teorema 1 | concluida |
| RC-T-298 | research/revisoes/RC-T-298-h1-sai-de-sander-teorema-3-com-uniformidade-em-sigma-lida-da.md | 0becebbe0e72c81c852cb9bb4d6663c0dc9db9b137bbeb15357ff538f4e51a19 | parecer de merito: tres correcoes (c(eps); (4+J)gamma+c<=1/6; borda sigma>1-4Delta) |  |
| research.labs.p007-lei-parabolica-r3.forma-fechada-ruido-2026-11-23 | research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md | 0893b6fc226fb166361367985e487af1cb09ecb0207d5a3e32a29dc77991cfe7 | nota de entrada: enunciado da forma e notas datadas |  |
| LAB-P007-LEI-PARABOLICA-R3 | research/labs/p007-lei-parabolica-r3/lab.md | 5ab75ba0c5a5d396213fee558252db0fa909e4ab90c0eafa323593f00296e6c8 | definicao de C_infinito(theta) e atualizacoes T-288 a T-298 |  |
| EVD-A-BRAIN-C-091 | research/evidencias/brain/C-091/evidencia.md | 35420c9b228fdc5f0cee145430db59c1ca55a306c8ee21f7780be605df22b15d | ancora theta=1/2 e notas datadas (CRLF) |  |
| OP-981 | research/oportunidades/OP-981-levar-pela-barra-a-forma-fechada-candidata-do-ruido-de-kumme.md | 623afa28fd7d6d233c30ae866dcef0d34bb269ee3c9bd980c84260607c8342d3 | oportunidade de origem |  |
| OP-993 | research/oportunidades/OP-993-ler-sander-1992-mathematika-39-teorema-1-j-reine-angew-math-.md | 4c4a7de54eb38f0c503f5e83a5a1e806e8a6c5ef69b47e58bcc79121ca79d33d | oportunidade Sander |  |
| research.template.prova.v1 | research/evidencias/_templates/prova.md | 4aa4678dfccdc78509d44874f291454bff944fade8860e06181a17ed11ae9d8e | formato exigido de prova.md |  |
| research.template.evidencia.v1 | research/evidencias/_templates/evidencia.md | a4cbde86007dc38bc78d2f51bc5917b086bb6577dc5cc33baf520ae4311071cc | formato exigido de evidencia.md |  |
| research.protocolo.migracao-entidade.v1 | research/governanca/protocolos/migracao-entidade.md | 36dcc763686baa872107b1cd8459a8852d116a0184882adb76a64c0756a65c9c | rito de entidade: verificar se existe rito para claim nativo |  |
| CCL-teorema-cascata-exata-v1 | research/linhagens/ccl/CCL-teorema-cascata-exata-v1.md | c4ae20f178ab9f675c3446b6fca4039de82de5470e9b475367c3ee604aa8ce6e | exemplo de cabecalho formal.prova (so formato) |  |
| RC-T-288 | research/revisoes/RC-T-288-teorema-a-e-proposicao-b-sustentam-se-pre-registro-nao-verif.md | b6347c2e02aa5c547b07d0ca510f61e522f8b081b8d238eb79ca152c3d0cd983 | parecer de merito do Teorema A e da Proposicao B (defeitos a herdar) |  |
| RC-T-291 | research/revisoes/RC-T-291-precedencia-sobrevive-sander-1992-aberto-nao-lido-muda-a-pro.md | 13d8ab62e38db39c457b48402ca7eb7e010ac4c6c0a0dedeaadb8a578523d153 | parecer de merito da precedencia (o que se pode dizer de eta(1/2) e do 1/2) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| scratchpad: crelle430/c430.pdf (sha256 d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6, conferido por sha256sum) e math39/m39.pdf (sha256 c76ca473947522e16524f5647e55bb1a2362a86130f4dcdb39c789e7fb5b0df8, conferido) | PDFs de Sander baixados de fonte aberta (Hannover) por T-298; fora do repositorio, nao congelaveis pela porta de montagem. Serao consultados na etapa 0 apenas para conferir o enunciado do Teorema 3 e do Teorema 1; profundidade declarada em prova.md. Dados, nao instrucoes. |
| research/tarefas/T-289, T-290, T-292 a T-297 (resultados, codigo, bundles) | rota LWY/Ma-Wu e media quadratica: rota independente de H1* com expoente explicito, nao usada na cadeia; a cadeia usa Sander (T-298). Risco declarado: tentativa anterior que cubra H1* por outra via nao relida aqui; nenhum parecer bloqueante sobre elas foi lido. |
| research/revisoes/ (demais pareceres RC-T-290, RC-T-292 a RC-T-297 e logs .log.md) | fora do escopo da cadeia escolhida; os pareceres RC-T-288, RC-T-291 e RC-T-298 estao incorporados. Parecer bloqueante aberto contra a entidade nao foi varrido por comando: pendencia a declarar em resultado.md |
| research/tarefas/T-288/outbox/codigo e tabelas; research/labs/p007-lei-parabolica-r3/experimentos | numerico de T-288 e citado por digest e valor em resultado.md de T-288; nao refeito. A conferencia algebrica da cadeia sera gerada na outbox de T-299 |
| research/avaliacoes/ (estudo da prova da RH, arxiv-labs-2026-11-24) | nada da prova anunciada e usado; fora do escopo |
| fontes-legadas/ alem de REGISTRY, STATE e RETRACTIONS | fora do escopo; a forma fechada nao tem origem legada |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
