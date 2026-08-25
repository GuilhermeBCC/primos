---
id: montagem:T-066:aa4a1f6d-c6b2-47ed-aa17-db49cd0a8228
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-25
atualizado_em: 2026-08-25
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-066
papel: agente-cientifico
tarefa_sha256: e3a382a8a7b6ca613c597dab86d54f260d4ca758fc5947ce6e1d865997cf2702
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-066

## Instrucoes

Reescopo vinculante do evento 000010: corrigir apenas os achados 1 a 3 e 5 de `RC-T-066`, sem experimento novo e sem reler o corpus.

Antes da recontagem, declare no `resultado.md` uma unica regra para o nivel de aplicacao das exclusoes (a) e (c), e aplique-a simetricamente nas oito linhas. Ha duas escolhas permitidas pelo parecer: (1) as exclusoes valem no nivel da passagem, fazendo `C-040` e `C-078` cairem como `C-043`; ou (2) nao valem nesse nivel, fazendo `17_fatos.md:377` voltar a contar e `C-043` subir. Qualquer uma serve se for declarada antes e aplicada sem mistura.

Depois, reconte somente a partir das passagens ja citadas no resultado e no parecer. Reescreva as secoes 0, 5, 6 e 10 com o total resultante e diga explicitamente se o criterio de morte dispara sob a regra escolhida. Substitua "sensivel a uma unica linha" pela lista das linhas contestaveis, nomeando o passo de cada uma. Na secao 5, separe consumo realizado de consumo planejado e reporte as duas contagens.

Preserve todas as medicoes mecanicas, os 93 hashes, a saida bruta e os negativos medidos. Nao rode `varredura.js`, nao altere `saida_varredura.txt`, nao abra artefato do corpus e nao trate o achado 4, que e menor.

Ao final, registre no resultado o comando local usado para conferir a coerencia da nova contagem e solicite a resolucao de `RC-T-066` pelo fluxo; o executor nao julga nem resolve o proprio parecer.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| T-066.resultado | research/tarefas/T-066/outbox/resultado.md | 4e1e2de93a8492443550b09e5a80c483441293158d4bb16a90db0afa9b2a4f3e | artefato a recontar, congelado antes da reexecucao |
| RC-T-066 | research/revisoes/RC-T-066-o-6-8-nao-sobrevive-as-proprias-exclusoes-da-entrega-c-040-e.md | 617aed0c54fdf6a8024da9d18e9ededc65eb52f6a4299306ce32dedc6de70ea2 | parecer bloqueante com as passagens e as duas regras admissiveis |
| OP-313 | research/oportunidades/OP-313-o-6-8-de-t-066-nao-sobrevive-as-exclusoes-a-e-c-da-propria-e.md | 34e83a15f5d9e1a75e6d6aab71befbc5c3fc1591e8a195896aeff08a50840145 | registro do defeito e criterio de aceitacao |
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
| legacy/brain/REGISTRY.md | corpus deliberadamente excluido; as passagens decisivas ja estao citadas no parecer |
| legacy/brain/.research/STATE.md | fora do reescopo; nenhum estado cientifico sera alterado |
| legacy/brain/.research/RETRACTIONS.md | fora do reescopo; nenhuma retratacao sera julgada |
| research/tarefas/T-066/outbox/codigo/varredura.js | nova execucao proibida pelo evento 000010 |
| research/tarefas/T-066/outbox/tabelas/saida_varredura.txt | saida mecanica preservada e fora da edicao |
| corpus original de T-066 | deliberadamente excluido: o conserto usa apenas as passagens ja congeladas e citadas |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
