---
id: montagem:T-208:bad05fa5-e2f4-4120-b02d-b738bae684a0
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-25
atualizado_em: 2026-09-25
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-208
papel: agente-cientifico
tarefa_sha256: 303d8d570c725565a293d381b3b5ca2f8d1b13e5cd6dc30ed375c522ba6c3fbc
tarefa_contrato_sha256: c1abb633fd49252154ee15b5dbd5c3ef948d75c8b196f7df88d271c0e2e2bf44
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-208

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-624-*.md (canonica; secao "Evidencia nova" de 2026-09-25 traz a tabela T-196/T-197/T-200/T-201 com os comandos), absorvendo OP-685 e OP-777 (ambas recusadas como duplicatas). Causa por LEITURA do planejador, nao medicao: research/ferramentas/despertar.js:1752 so cunha a lease de veredito quando ordem.estado_atual ja esta em ESTADOS_DE_VEREDITO; a transicao que abre em_revisao (despertar.js:1792, transitionTask com proximo_estado) nao cunha nenhuma, e quem desperta depois recebe a lease. Reproduza em fixture ANTES de consertar.

Entradas: research/ferramentas/despertar.js (bloco --reservar, 1740-1800), research/ferramentas/tarefas.js (diretorioLeaseVeredito, exigirLeaseVereditoAtiva), research/governanca/DESPERTAR.md secao 2 (linhas 92-102, que descrevem onde a lease nasce), testes de despertar em research/testes/.

Saidas na outbox: (1) copia corrigida de despertar.js; (2) texto proposto para DESPERTAR.md secao 2, se o contrato da ordem mudar; (3) teste de fixture com o PAR ASSIMETRICO de OP-685: X entra por resultado_entregue -> em_revisao via --reservar; Y desperta com --reservar durante a visita; antes do conserto a lease fica com Y (ou X fica sem lease) e, depois, a pasta lease/veredito/em_revisao-<visita> tem owner X, Y nao recebe ordem de merito daquela visita, e X fecha com o token da propria ordem; (4) medicao, sobre todo research/tarefas/*/eventos, da duracao de cada visita de em_revisao (evento que abre -> evento que fecha): quantas excedem VEREDITO_TTL_MS, com o comando. Menor conserto: depois que transitionTask devolve estado em ESTADOS_DE_VEREDITO, adquirir a lease de veredito da visita nova em nome do ator e por o token em ordem.lease_veredito_token. Declare se a abertura manual (tarefas.js transition sem despertar) fica coberta ou nao.

Quorum de nivel 3: NAO se aplica a despertar.js — ele nao esta em ARQUIVOS_N3 (research/ferramentas/catraca-normativa.js:64-71) nem carrega ancora (grep -a -o 'arquivo: "[^"]*"' catraca-normativa.js | sort | uniq -c nao o lista). tarefas.js CARREGA 2 ancoras e entra em ARQUIVOS_ANCORADOS, que e a lista que arquivosNivel3Tocados confere (tarefas.js:821): se o conserto precisar tocar tarefas.js, declare, e saiba que a transicao de fechamento cobrara quorum de nivel 3.

NAO fazer: nao mudar VEREDITO_TTL_MS (a medicao do item 4 vai para oportunidade nova se mostrar visita maior que o TTL); nao mexer na claim lease, na lease de rodada nem na regra de uma rodada, uma ordem (Z-063); nao remover a excecao de escalada_esgotamento (OP-552); nao instalar no arquivo vivo (a entrega e copia na outbox); nao tratar a contagem de piloto.jsonl (OP-781/OP-782). NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador).

Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; o teste do item 3 falha contra despertar.js vivo e passa contra a copia; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.


Notas da montagem (agente-4, 2026-09-25, etapa 0; fatos com o comando):
- `grep -n "ESTADOS_DE_VEREDITO" research/ferramentas/despertar.js` acha a acquireLease de veredito em 1752-1760 condicionada a `ESTADOS_DE_VEREDITO.has(ordem.estado_atual)`, e a transicao do --reservar em 1792-1798 sem acquireLease depois; bate com a leitura do planejador.
- listTasks grava `atualizado_em: tarefa.state.updatedAt` (tarefas.js:635, por grep -n), o mesmo campo que exigirLeaseVereditoAtiva usa (tarefas.js:451); a pasta da visita pode ser calculada de r.state.updatedAt.
- `git log -1 --format=%h research/ferramentas/despertar.js` = 512d785c; arvore limpa no arquivo (git status --short vazio).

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
| research.ferramentas.despertar | research/ferramentas/despertar.js | 62cbd246e9f7020e277a2f58431700654043123f08b73424dc66eb8d65142b39 | objeto do conserto: bloco --reservar (acquireLease de veredito e transitionTask) |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | c5e9933edffaeedf8b2544732f9abadb97cc6dbaa709bcce7670e9d055d43cf4 | diretorioLeaseVeredito, exigirLeaseVereditoAtiva, ESTADOS_DE_VEREDITO e transitionTask (lido, nao alterado) |  |
| research.ferramentas.lease | research/ferramentas/lease.js | ce71df7653ad315d99dc2b05d2d43924a84265608feecee2d1ea6474e6d47ed2 | acquireLease/readLease usados pela lease de veredito |  |
| research.governanca.despertar.v1 | research/governanca/DESPERTAR.md | 0b6b3cece5028caeb3893e9acec25a888e28956ccb7741b41d81342d2019da4a | contrato secao 2: onde a lease de veredito nasce |  |
| research.testes.frente-cientifica | research/testes/frente-cientifica.test.js | fcdd6dccf25d71846bb37c135e6619c32f33f8b6795d6b8f00f858c14d5c4479 | arquivo de teste de despertar rodado por test/run.js; molde de fixture |  |
| OP-624 | research/oportunidades/OP-624-a-lease-de-veredito-nao-previne-a-colisao-que-a-criou-agente.md | 2f501090500506eba129e900c387d7c9002a49c9fbb1fff81979a0b05be6fa68 | oportunidade canonica de origem (tabela T-196/T-197/T-200/T-201) |  |
| OP-685 | research/oportunidades/OP-685-op-358-esta-encerrada-e-o-defeito-voltou-por-outra-porta-o-d.md | 32ee570a9bbf4954fd5582aa33fbbd8556f46d7e224207b3f9fdb58130050796 | absorvida por OP-624: par assimetrico X/Y |  |
| OP-777 | research/oportunidades/OP-777-lease-de-veredito-de-em-revisao-nasce-com-o-segundo-ator-que.md | 6f16ca3f1de829936df151aa4f3ee77671aeafe547ccde930de197e8b4e240d7 | absorvida por OP-624 |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/revisao-critica.js | dependencia estatica de despertar.js, tarefas.js ou dos testes; chamada, nao alterada pelo conserto, que so acrescenta acquireLease depois da transicao do --reservar |
| research/ferramentas/metadata.js | dependencia estatica de despertar.js, tarefas.js ou dos testes; chamada, nao alterada pelo conserto, que so acrescenta acquireLease depois da transicao do --reservar |
| research/ferramentas/planejar.js | dependencia estatica de despertar.js, tarefas.js ou dos testes; chamada, nao alterada pelo conserto, que so acrescenta acquireLease depois da transicao do --reservar |
| research/ferramentas/labs.js | dependencia estatica de despertar.js, tarefas.js ou dos testes; chamada, nao alterada pelo conserto, que so acrescenta acquireLease depois da transicao do --reservar |
| research/ferramentas/zeladoria.js | dependencia estatica de despertar.js, tarefas.js ou dos testes; chamada, nao alterada pelo conserto, que so acrescenta acquireLease depois da transicao do --reservar |
| research/ferramentas/papeis.js | dependencia estatica de despertar.js, tarefas.js ou dos testes; chamada, nao alterada pelo conserto, que so acrescenta acquireLease depois da transicao do --reservar |
| research/ferramentas/propor.js | dependencia estatica de despertar.js, tarefas.js ou dos testes; chamada, nao alterada pelo conserto, que so acrescenta acquireLease depois da transicao do --reservar |
| research/ferramentas/montar-contexto.js | dependencia estatica de despertar.js, tarefas.js ou dos testes; chamada, nao alterada pelo conserto, que so acrescenta acquireLease depois da transicao do --reservar |
| research/testes/operacao.test.js | 405525 bytes (wc -c); somado as fontes aproxima o teto de 1000000. Os testes de lease de veredito que a mudanca nao pode quebrar (OP-552 4203-4266, OP-358 5840-5861, OP-381 5863-5892) abrem em_revisao por transitionTask direto, nao por despertar --reservar (sed -n nas faixas, 2026-09-25); o arbitro e npm test inteiro |
| test/run.js | runner de npm test; fora do manifesto de propriedade (build de 2026-09-25 recusou como referencia nao resolvida); npm test o executa inteiro |
| research/testes/*.test.js (demais) | nao exercitam o bloco --reservar de veredito; rodam inteiros em npm test |
| research/tarefas/*/eventos/ | entrada da medicao do item 4 (duracao das visitas de em_revisao), nomeada nas instrucoes da tarefa; volume do ledger inteiro nao cabe congelado; a entrega le pelo comando que publica |
| research/ferramentas/catraca-normativa.js | consultado so para ARQUIVOS_N3: despertar.js nao esta la (instrucao da tarefa); o conserto nao toca tarefas.js |
| research/oportunidades/OP-786, OP-692, OP-784, OP-785 | chegaram na ordem por papel_alvo ou mencao de artefato; tratam de nome de subator, alvo do milenio, formula c3 e outbox de T-198; nenhuma trata a lease de veredito |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
