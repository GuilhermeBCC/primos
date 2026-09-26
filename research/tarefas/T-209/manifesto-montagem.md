---
id: montagem:T-209:87713dc2-ee7d-4088-ac51-0feccd89cd0b
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-25
atualizado_em: 2026-09-25
autoria: Guilherme Farias Lima
gerado_por: zelador
tarefa_id: T-209
papel: zelador
tarefa_sha256: f271577a6a80ec2b81643779c56ae80fd355e93667a35e5a5e08abd0b47a037a
tarefa_contrato_sha256: af3c0de508863fdb442a8e43e7ee5d96cce76fc2aa4f87be50b604c8c3908cfe
outbox: [resultado.md]
outbox_opcional: []
---

# Plano automático de contexto — T-209

## Instrucoes

Tarefa de INSTALACAO, prioridade maxima. Motivo: T-208 e T-202 chegaram a concluida com a copia corrigida so na outbox; enquanto o bloco de T-208 nao estiver no vivo, quase toda revisao vira corrida entre atores (OP-792 mede a recorrencia em T-203: dois pareceres bloqueantes duplicados RC-T-203 e RC-T-203-r2; ver tambem OP-790, OP-793). OP-624 e OP-767 estao sem_desfecho exatamente por isso (log de OP-767 entrada 4; motivo do evento research/tarefas/T-202/eventos/000028: "sem instalacao da segunda correcao no despertar.js vivo").

AUTORIZACAO DE ESCRITA (e o objeto da tarefa). Esta tarefa tem papel zelador: zelador.md secao 2 poe research/ferramentas/, research/testes/ (test/) e DESPERTAR.md na fila dele. Voce ESTA AUTORIZADO a escrever nos arquivos vivos abaixo, e SOMENTE neles: (a) research/ferramentas/despertar.js; (b) research/testes/frente-cientifica.test.js (ou research/testes/operacao.test.js, se o helper exigir -- declare qual); (c) research/governanca/DESPERTAR.md; (d) os .log.md companheiros desses tres (AGENTS.md 2.8, com motivo real). A linha generica que montar-contexto.js:826 anexa a todo bundle ("Nao leia o repositorio nem escreva fora da outbox") NAO se aplica a estes caminhos nesta tarefa, e ler o vivo para reaplicar o delta faz parte do objeto. Precedente: T-156 (papel zelador) editou arquivo vivo pelo fluxo normal, com parecer e conformidade. Qualquer outro arquivo vivo: nao.

Estado medido pelo planejador-g1 em 2026-09-25 (a reconferir na etapa 0): sha256 do vivo = 62cbd246e9f7020e277a2f58431700654043123f08b73424dc66eb8d65142b39 (sha256sum research/ferramentas/despertar.js; ultimo commit que o tocou: 512d785c, git log -1 -- research/ferramentas/despertar.js). O vivo JA contem T-201 (git show 327403e3:research/ferramentas/despertar.js e identico a outbox de T-201) e a primeira correcao de T-202. `diff research/ferramentas/despertar.js research/tarefas/T-208/outbox/codigo/despertar.js` = um unico hunk de 20 linhas acrescentadas apos a linha 1799 (bloco --reservar, depois de transitionTask). `diff research/ferramentas/despertar.js research/tarefas/T-202/outbox/codigo/despertar.js` = 6 linhas: a guarda de pai em nomearSubator (linha 571) e o comentario da linha 580.

Procedimento. (0) Confira o sha256 do vivo. Se diferir de 62cbd246e9f7020e277a2f58431700654043123f08b73424dc66eb8d65142b39, o vivo mudou depois desta medicao: NAO copie arquivo inteiro de nenhuma outbox -- reaplique os hunks sobre o vivo atual. Se ja contiver um dos blocos, registre e instale so o que falta; se contiver os dois, a entrega e so a verificacao. (1) Antes de tocar: rode e guarde as saidas de lease-abertura.test.js e propriedade-dominio.js contra o vivo (defeito reproduzido). (2) Reaplique como DELTA os dois hunks acima; nenhuma outra linha de despertar.js muda. Se um hunk nao aplicar limpo, pare e bloqueie com o diff. (3) Acrescente o bloco test(...) de research/tarefas/T-208/outbox/codigo/lease-abertura.test.js a research/testes/frente-cientifica.test.js (RES-T-208 secao 3 indica esse arquivo ou operacao.test.js), sem usar-copia.js e sem variavel T208_USE_COPY. (4) Acrescente a research/governanca/DESPERTAR.md secao 2, depois do paragrafo que comeca por "Reservar nesses dois degraus cria uma **lease de veredito**" (linha 96 por grep -n), o paragrafo de research/tarefas/T-208/outbox/resultado.md secao 7, verbatim. (5) Rode de novo os dois comandos de (1), npm test e npm run research:preflight.

Quorum: N3 NAO se aplica. despertar.js, frente-cientifica.test.js e DESPERTAR.md nao estao em ARQUIVOS_N3 (research/ferramentas/catraca-normativa.js:64-71) nem carregam ancora (grep -a -o 'arquivo: "[^"]*"' research/ferramentas/catraca-normativa.js | sort | uniq -c lista so AGENTS.md, catraca-normativa.js, tarefas.js, validar.js, DEC-009, escalada-ao-dono.md e catraca-normativa.test.js). DESPERTAR.md e norma de nivel 2: paga o quorum pelo fluxo normal (executor, revisor-critico, revisor-integrador distintos). Se o conserto exigir tocar research/ferramentas/tarefas.js (ancorado, 2 ancoras), PARE e bloqueie: isso muda o quorum e o escopo.

Saidas na outbox: resultado.md com sha256 do vivo antes e depois de cada arquivo tocado, as saidas de (1) e (5), e o diff efetivamente aplicado em outbox/tabelas/instalacao-diff.txt; declare se a abertura manual (tarefas.js transition sem despertar) continua descoberta (deve continuar -- OP-788).

Criterio de aceitacao: lease-abertura (instalado em research/testes/) passa contra o vivo; propriedade-dominio.js de T-202 sai com violacoes_a = violacoes_b = violacoes_c = 0 e exit 0 contra o vivo (atencao: contrato-nomes.js de T-202 compila SEMPRE a copia da outbox -- linhas 14-21 --, entao nao serve de evidencia sobre o vivo); npm test sem falha nova em relacao a (1); npm run research:preflight PASSOU; o diff vivo-antes -> vivo-depois contem so os dois hunks, o teste e o paragrafo.

NAO fazer: nao fechar a janela de atomicidade entre transitionTask e acquireLease (OP-790, aberta, depende desta instalacao e sera triada depois); nao cobrir a abertura manual por tarefas.js (OP-788); nao criar reserva na faixa 7 (OP-793); nao instalar copias de T-200 ou T-203 (bloqueadas, outro escopo); nao copiar arquivo inteiro de outbox sobre o vivo; nao reescrever as outboxes de T-202/T-208; nao promover claim; nao escrever em legacy/ nem em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.


Notas da montagem (agente-4, 2026-09-26T00:27Z, etapa 0; fatos com o comando):
- `sha256sum research/ferramentas/despertar.js` = 62cbd246e9f7020e277a2f58431700654043123f08b73424dc66eb8d65142b39, igual ao medido pelo planejador-g1; `git log -1 --format=%h -- research/ferramentas/despertar.js` = 512d785c; `git status --short` vazio nos tres arquivos vivos autorizados.
- `diff research/ferramentas/despertar.js research/tarefas/T-208/outbox/codigo/despertar.js` = um hunk `1799a1800,1819` (20 linhas acrescentadas); `diff research/ferramentas/despertar.js research/tarefas/T-202/outbox/codigo/despertar.js` = `571c571,573` e `580c582`. Os dois hunks sao disjuntos e aplicam como delta sobre o vivo.
- Nesta tarefa a linha generica acima ("Nao leia o repositorio nem escreva fora da outbox") NAO vale para despertar.js, frente-cientifica.test.js, DESPERTAR.md e seus .log.md (autorizacao expressa em tarefa.md, secao Instrucoes).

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
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | perfil normativo e papel |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | f19be1a434f4bf73d34425a8f345bb429136c6e26601085ebae932a6c5b0a6a2 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 5d9c215a03ffd5fb18944d9743c24905dcd76799ada11ccef698906bd5cf9da1 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |

## Exclusoes

| caminho | motivo |
|---|---|

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
