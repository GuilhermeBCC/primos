---
id: montagem:T-050:2a10c9cb-387f-4a89-affc-ac93b6bd5200
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-25
atualizado_em: 2026-08-25
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-050
papel: agente-cientifico
tarefa_sha256: cc59f3eb12f16ad8f24e9e61692c936bbb74046341ae9dac032e6362d411f43a
outbox: [resultado.md, codigo/gate_graus_caudas_s1_311.py, tabelas/saida_gate_graus_caudas_s1_311.txt]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-050

## Instrucoes

Execute somente as sete edicoes da secao `Menor conserto` de `RC-T-050`, reproduzidas integralmente em `tarefa.md`, mais a reconciliacao do rotulo da saida. O negativo cientifico de `S1-311` e o rigor R2 permanecem de pe; nao ha numero a remedir.

Antes de editar, confira os tres alvos existentes pelos hashes congelados abaixo. Se algum hash divergir ou alguma edicao ja estiver aplicada, registre a divergencia no resultado e nao aplique aquele item:

- `outbox/resultado.md`: `sha256 1662eb1ffa74b6076954a0d175de8201c7a3e3305d24e23681ebf9a421040897`;
- `outbox/codigo/gate_graus_caudas_s1_311.py`: `sha256 73cc65492cce0d66b4026061e510c89a8d0b666a3d2fa9c60efbc09d4dc4e510`;
- `outbox/tabelas/saida_gate_graus_caudas_s1_311.txt`: `sha256 4826e2537026f12d672cc496a41113f4d31fed38aef9ccf28e70fcf4342cb532`.

Para o item 6, a conferencia local e o produto exato `56 * 68 * 84 * 92 = 29.428.224`. Para o item 7 e a reconciliacao adicional, nomeie explicitamente o **estagio de graus e caudas** tanto no `print` final do programa quanto na linha correspondente da saida existente, preservando `HA_CANDIDATO` como veredito daquele estagio e distinguindo-o do veredito final apos os controles. Nao execute o programa para regenerar a saida.

Mostre no resultado, para cada edicao, o texto anterior e o posterior. Registre os comandos locais de hash, busca textual e produto que verificaram o conserto, e declare expressamente que o gate nao foi reexecutado. Nao altere `RC-T-050`; a resolucao do parecer pertence ao revisor pelo fluxo.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| T-050-resultado | research/tarefas/T-050/outbox/resultado.md | 1662eb1ffa74b6076954a0d175de8201c7a3e3305d24e23681ebf9a421040897 | alvo textual congelado antes do conserto |
| RC-T-050 | research/revisoes/RC-T-050-gate-de-s1-311-mede-o-que-promete-e-o-negativo-se-sustenta-m.md | 47cd5f5db910c46c287a81e9ef8b38b91f90fd7659216164df0910a4c7812584 | parecer maior que enumera as sete edicoes e preserva o negativo |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 66a2fc0d49eca0ff1044cb763f7f240fbc4e929ec5138ff223935dcad9562864 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 7d48ba5dcc613a7e44342ae89e4d8f56b92d2254e5de90b935cf7866b6f3d4ff | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 46d1d07e25884b403c8c3e936591cafd7c88a70686b76a48b84fad3856d3bae3 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | e6b7c219f8fe63518706e3c2a08d814f11d41e3f36edf808346758da50e260c0 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 7fcd35698fcbd69100190abe21508e97d8cab19254d9bd5f69c38a0c9ab13e80 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | c05e2537a0bc681649bd3388eb36df2d206ab246576975c03e093f7b8ff93e38 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 130ccb3ac16d3025155666d66e90ea13584025ae2aa6de26c5328db6f8c730ce | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |

## Exclusoes

| caminho | motivo |
|---|---|
| legacy/brain/REGISTRY.md | fora do reescopo textual; nenhuma classificacao cientifica sera refeita |
| legacy/brain/.research/STATE.md | fora do reescopo; nenhum estado cientifico sera alterado |
| legacy/brain/.research/RETRACTIONS.md | fora do reescopo; nenhuma retratacao sera julgada |
| entradas CSV do gate | deliberadamente excluidas: o gate nao pode ser reexecutado nesta rodada |
| demais scripts e tabelas de T-050 | fora das sete edicoes e da reconciliacao do rotulo |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
