---
id: montagem:T-210:8a3c6442-ccbf-499d-90e3-09fb609f110b
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-01
atualizado_em: 2026-10-01
autoria: Guilherme Farias Lima
gerado_por: zelador
tarefa_id: T-210
papel: zelador
tarefa_sha256: 1b4b3e7d62ab545e2ba64ccb9741338859b53624a8b924ca14c559762852508a
tarefa_contrato_sha256: 9ab95baaece3a9bc29e4350af203e18ca2ef91561b8cf48cbcf46109bc4f936a
outbox: [resultado.md]
outbox_opcional: [tabelas/instalacao-diff.txt]
---

# Plano automático de contexto — T-210

## Instrucoes

Tarefa de CONSERTO COM INSTALACAO NO VIVO, prioridade maxima (ordem do dono em 2026-10-01: atacar OP-773 primeiro). Oportunidades de origem: research/oportunidades/OP-773-*.md (canonica; a secao "Evidencia nova (2026-10-01)" traz a tabela blob x disco com os comandos) e research/oportunidades/OP-798-*.md (segundo caso, T-066). T-092 (evento 000024, oportunidade OP-773) e T-066 (evento 000023, oportunidade OP-798) estao `bloqueada` por este defeito. Causa-mae: OP-716/T-194 escolheu a opcao (a), prospectiva; esta tarefa faz a opcao (b) para cadeia gravada antes.

Defeito, por leitura de research/ferramentas/tarefas.js (linhas a reconferir): `fotografiaDeReferencia` (372-388) devolve "" quando o ultimo evento de `resultado_entregue` nao tem `outbox_codigo_sha256`, e entao `validateDeliveryReady` (243-256) roda o portao cheio sobre `.js` que a propria tarefa ja entregou. Medido: `grep -l '^outbox_codigo_sha256:' research/tarefas/T-066/eventos/*.md research/tarefas/T-092/eventos/*.md | wc -l` -> 0.

MENOR CONSERTO NOMEADO (opcao (b) de OP-716, fonte = git). Em `fotografiaDeReferencia` (ou funcao nova chamada por ela), SOMENTE quando (i) nao ha devolucao pendente com fotografia E (ii) existe `resultado_entregue` anterior na cadeia E (iii) o ULTIMO deles nao gravou `outbox_codigo_sha256`: derivar a fotografia dos blobs de `<tarefa>/outbox/codigo/*.js` (nivel raso, como `manifestoCodigoOutbox`) no commit git que ACRESCENTOU o arquivo desse evento (`git log --diff-filter=A --format=%H -- <arquivo do evento>`), no mesmo formato `nome=sha256;...`. O portao continua comparando sha256 dos bytes do DISCO com a referencia: arquivo que nao estava no commit, ou cujos bytes mudaram, nao e isento. FALHA FECHADA: sem git, raiz fora de repositorio, evento nao rastreado, commit sem outbox/codigo, ou qualquer erro do subprocesso -> referencia vazia e portao cheio, como hoje; nunca excecao nova nem isencao por omissao. Nao se procura fotografia em `resultado_entregue` mais antigo que o ultimo (mesma regra do comentario de OP-716). tarefas.js hoje nao chama subprocesso (`grep -n "child_process\|execFileSync\|spawnSync" research/ferramentas/tarefas.js` -> vazio): a dependencia nova de git e o custo deste desenho e tem de ser declarada na entrega, com o que acontece quando `core.autocrlf` converte fim de linha (neste repositorio `git config core.autocrlf` -> true; nos quatro arquivos medidos blob e disco coincidem). Se, reproduzindo, a fonte git se mostrar inviavel, NAO troque por outra fonte (prosa de resultado.md, mtime, declaracao do ator, evento retroativo): bloqueie com a medicao.

AUTORIZACAO DE ESCRITA (e o objeto da tarefa). Papel zelador: zelador.md secao 2 poe research/ferramentas/ e os testes na fila dele; precedente T-209 (papel zelador, instalou em despertar.js vivo pelo fluxo normal, concluida). Voce ESTA AUTORIZADO a escrever nos arquivos vivos abaixo, e SOMENTE neles: (a) research/ferramentas/tarefas.js; (b) research/testes/operacao.test.js; (c) os .log.md companheiros que existirem (AGENTS.md 2.8, com motivo real). A linha generica que montar-contexto.js anexa ao bundle ("Nao leia o repositorio nem escreva fora da outbox") NAO se aplica a estes caminhos nesta tarefa. Qualquer outro arquivo vivo: nao.

QUORUM DE NIVEL 3: APLICA-SE. research/ferramentas/tarefas.js carrega 2 ancoras (`grep -a -o 'arquivo: "[^"]*"' research/ferramentas/catraca-normativa.js | sort | uniq -c` -> `2 arquivo: "research/ferramentas/tarefas.js"`; ids mecanismo-tarefas-require-quorum e mecanismo-tarefas-chamada-quorum, catraca-normativa.js:118-119) e por isso esta em ARQUIVOS_ANCORADOS; `exigirQuorumNivel3` (tarefas.js:839) cobra, na `concluida`, 3 linhagens independentes entre executor, critico e integrador (rotulo distinto nao basta: sub-agente-1-x e agente-1 sao a mesma linhagem). Conferir com `node research/ferramentas/catraca-normativa.js quorum --id <esta tarefa>` antes de cada veredito. As duas linhas ancoradas (o require de catraca-normativa.js e a chamada `exigirQuorumNivel3(root, id, current.events, previous, status, atorEfetivo);`) ficam byte-identicas: `node research/ferramentas/catraca-normativa.js` tem de continuar respondendo `PASSOU: 28 ancoras` (medido em 2026-10-01).

Estado medido pelo planejador-g1 em 2026-10-01 (reconferir na etapa 0): `sha256sum research/ferramentas/tarefas.js` -> c5e9933edffaeedf8b2544732f9abadb97cc6dbaa709bcce7670e9d055d43cf4; `git log -1 --format='%h %cI' -- research/ferramentas/tarefas.js` -> 8bf71d0d 2026-09-24T22:42:05-03:00; `node --test --test-name-pattern 'OP-716|OP-571|OP-482' research/testes/operacao.test.js` -> tests 3, pass 3, fail 0. Se o sha256 do vivo diferir, outro ator mexeu: trabalhe como DELTA sobre o vivo atual e registre.

Procedimento. (1) Antes de tocar, reproduza: teste novo de fixture em research/testes/operacao.test.js, no molde do teste de OP-716 (linha 3052), em raiz temporaria com `git init` proprio: cadeia que chega a `resultado_entregue` com `.js` sem interface e SEM fotografia no evento (como uma cadeia antiga a teria, sem corromper o encadeamento de hash -- declare como construiu), commit, volta por bloqueio ate `executando`; a reentrega tem de falhar com CODIGO_SEM_INTERFACE contra o vivo de hoje. (2) Conserto como delta minimo. (3) O mesmo teste passa, e tres negativas no mesmo teste continuam recusando: `.js` sem interface acrescentado depois do commit; `.js` do commit com um byte alterado; raiz que nao e repositorio git (falha fechada). (4) Medicao SEM ESCREVER sobre as cadeias vivas: exporte a funcao que deriva a referencia e chame-a para T-066 e T-092; a saida tem de conter varredura.js=c5fd49ba..., fracao_por_escala.js=c74b8dc3..., patch_divergencia_ap.js=146ea243... (sha256 inteiros, conferidos contra `sha256sum` do disco) e NAO conter errata_2026-09-10.js. (5) Censo: quantas tarefas em estado nao terminal tem `.js` em outbox/codigo e ultimo `resultado_entregue` sem fotografia -- com o comando. (6) `node --test --test-name-pattern 'OP-716|OP-571|OP-482' research/testes/operacao.test.js`, `npm test`, `node research/ferramentas/catraca-normativa.js` e `npm run research:preflight`, antes e depois.

Saidas na outbox: resultado.md com sha256 do vivo antes e depois de cada arquivo tocado, as saidas de (1), (3), (4), (5) e (6), o que NAO foi medido e o limite do que afirma; outbox/tabelas/instalacao-diff.txt com o diff efetivamente aplicado.

Criterio de aceitacao: o teste novo falha contra o tarefas.js de sha256 c5e9933e... e passa depois; as tres negativas recusam; a medicao (4) devolve os tres sha256 pinados e os arquivos de T-066/outbox/codigo e T-092/outbox/codigo ficam byte-identicos (`git status --short research/tarefas/T-066 research/tarefas/T-092` sem linha de outbox/codigo), de modo que T-066 e T-092 conseguem reentregar sem alterar o sha256 do codigo ja publicado; os testes OP-716, OP-571 e OP-482 seguem 3 de 3; `npm test` sem falha nova; catraca PASSOU com 28 ancoras; preflight PASSOU; o diff do vivo so toca tarefas.js e operacao.test.js; quorum de nivel 3 conferido por comando.

NAO fazer: nao transitar, desbloquear, remontar nem reentregar T-066 ou T-092 (isso e de quem as executa, depois desta tarefa concluida -- `despertar` as serve quando OP-773/OP-798 forem encerradas); nao reescrever nem mover varredura.js, fracao_por_escala.js, patch_divergencia_ap.js; nao gravar evento retroativo nem editar evento antigo (a cadeia e encadeada por hash); nao afrouxar as duas regex do portao nem isentar por data, por nome ou por lista de tarefas; nao mudar a regra de OP-571 (devolucao pendente) nem a de OP-716 (fotografia prospectiva); nao tocar catraca-normativa.js, validar.js nem as duas linhas ancoradas; nao executar git que altere a arvore ou o historico (so leitura: log, show, cat-file, rev-parse); nao tratar OP-577, OP-698 ou OP-731 (outros defeitos do mesmo portao); nao promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Notas da montagem (agente-2, 2026-10-02T00:01:40.789Z, etapa 0; fatos com o comando):
- `sha256sum research/ferramentas/tarefas.js` = c5e9933edffaeedf8b2544732f9abadb97cc6dbaa709bcce7670e9d055d43cf4, igual ao medido pelo planejador-g1; `git log -1 --format='%h %cI' -- research/ferramentas/tarefas.js` = 8bf71d0d 2026-09-24T22:42:05-03:00. `sha256sum research/testes/operacao.test.js` = 20f5788918e062150d0026a3312f25cb29d66685aeab3c2de3a2be1c0a2f30ba.
- `outbox_opcional` recebeu `tabelas/instalacao-diff.txt` antes do `build`, pelo mecanismo de OP-251 e pela decisao gravada em OP-795 (papel zelador nao declara saida tipada).
- Nesta tarefa a linha generica acima ("Nao leia o repositorio nem escreva fora da outbox") NAO vale para research/ferramentas/tarefas.js, research/testes/operacao.test.js e os .log.md companheiros que existirem (autorizacao expressa em tarefa.md, secao Instrucoes). `ls research/ferramentas/tarefas*.md research/testes/operacao.test*.md` -> nenhum arquivo: os dois alvos nao tem .log.md companheiro na etapa 0.
- A medicao (4) le research/tarefas/T-066 e T-092 no lugar, sem escrever (ver Exclusoes).
- Nenhuma medicao do conserto foi feita na etapa 0: o teste novo, os antes/depois e o censo ficam para depois do congelamento.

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
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | c5e9933edffaeedf8b2544732f9abadb97cc6dbaa709bcce7670e9d055d43cf4 | objeto do conserto: fotografiaDeReferencia, validateDeliveryReady, manifestoCodigoOutbox; fotografia do ANTES |  |
| OP-773 | research/oportunidades/OP-773-t-092-continua-barrada-por-codigo-sem-interface-depois-do-co.md | 1464ee6d7ad15077d6ee5c49626cc9a365f4939d635f439bfa7dcaebf2c68e0d | oportunidade de origem (canonica), com a tabela blob x disco |  |
| OP-798 | research/oportunidades/OP-798-t-066-barrada-por-codigo-sem-interface-na-reentrega-da-rodad.md | 1e584d9863d200723c7774a5d4f856d00be0ba6fddea127a18cfad31f49f346f | oportunidade de origem, segundo caso (T-066) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/testes/operacao.test.js | alvo de escrita autorizado pela tarefa e instrumento da medicao (teste novo e os testes OP-716, OP-571, OP-482). 405.525 B por `wc -c`; somado ao total do plano (526.128 B) e a tarefas.js (103.143 B) passaria do teto de 1.000.000 B. E lido e editado NO VIVO, por autorizacao expressa da tarefa.md (secao Instrucoes, AUTORIZACAO DE ESCRITA); o sha256 de antes e de depois vai em resultado.md. LIMITE DECLARADO: o bundle nao guarda a fotografia do antes deste arquivo; ela e recuperavel por `git show HEAD:research/testes/operacao.test.js` |
| research/ferramentas/lease.js | dependencia estatica de research/ferramentas/tarefas.js; nao e objeto do conserto e nao sera editada. Exercitada por execucao (suite), nao por leitura |
| research/ferramentas/metadata.js | dependencia estatica de research/ferramentas/tarefas.js (parser de front matter); nao e objeto do conserto e nao sera editada |
| research/ferramentas/montar-contexto.js | dependencia estatica de research/ferramentas/tarefas.js (lerAllowlist) e a ferramenta que produz este bundle; nao e objeto do conserto e nao sera editada |
| research/ferramentas/papeis.js | dependencia estatica de research/ferramentas/tarefas.js; nao e objeto do conserto e nao sera editada |
| research/ferramentas/propor.js | dependencia estatica de research/ferramentas/tarefas.js (propostasPendentes); nao e objeto do conserto e nao sera editada |
| research/ferramentas/revisao-critica.js | dependencia estatica de research/ferramentas/tarefas.js; nao e objeto do conserto e nao sera editada |
| research/tarefas/T-066/ e research/tarefas/T-092/ (eventos e outbox/codigo) | cadeias vivas, estado `bloqueada`, alvo da medicao (4) da tarefa: sao lidas NO LUGAR, sem escrita, pela funcao exportada e por `git log`/`git ls-tree`/`git cat-file` (so leitura), porque o que se mede e o blob git do commit do evento contra o disco de hoje; uma copia congelada no bundle nao teria o historico git e mediria outra coisa |
| research/oportunidades/OP-795-*.md | lida na etapa 0 (decisao do planejador: escrever tabelas/instalacao-diff.txt em outbox_opcional antes do build); aplicada no cabecalho deste manifesto; o corpo nao e fonte da execucao |
| research/oportunidades/OP-692-*.md e OP-786-*.md | chegaram na ordem do despertar por 'cita ferramenta ou artefato desta ordem'; pelos titulos tratam do alvo de DEC-011 e do nome de subator em despertar.js, nao do portao CODIGO_SEM_INTERFACE; fora do escopo |
| research/oportunidades/OP-577, OP-698, OP-731 | outros defeitos do mesmo portao; a tarefa manda NAO trata-los |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
