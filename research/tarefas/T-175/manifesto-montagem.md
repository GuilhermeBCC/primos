---
id: montagem:T-175:691b1ec9-78cf-4bf4-8920-756e007ce814
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-10
atualizado_em: 2026-09-10
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-175
papel: agente-cientifico
tarefa_sha256: 153ac58e804ae7ebc667e8461a0771f5cf40aafc02239207cf66b88591b4b2b9
tarefa_contrato_sha256: 8c6e32c52edfd5076c7b75793cf0fe43fc0f5ac1bb40567345990943aca16bde
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-175

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-661-research-preflight-esta-vermelho-por-c-020-hipotese-confirma.md (OP-661). Por que vale: Reproduzido nesta revisao, em 2026-09-07: `npm run research:preflight` devolveu `[RESEARCH] Custo estimado pela oportunidade: O rebaixamento de rigor de `C-020` e pequeno em edicao e nao e ato deste papel. O que e caro e a NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: A tarefa **falha** se qualquer um destes disparar, cada um medido com comando e hora na entrega: 1. depois do conserto, `node research/ferramentas/validar.js` ainda listar a linha `research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4`; 2. a entrega alterar qualquer arquivo além de `research/evidencias/brain/C-020/evidencia.md`, do `.log.md` companheiro dele e da própria `outbox/`; 3. os campos `legado_id`, `legado_status`, `legado_claim_sha256`, `legado_evidencia_sha256`, `legado_registry_sha256` ou a seção "Estado legado" mudarem: o registro do legado é histórico e fica como está; 4. `estado_epistemico` receber valor fora da lista canônica de `research/taxonomia/estados.md`, ou `tipo_enunciado` mudar só para escapar da regra do schema; 5. `rigor` subir a `R3` ou `R4` sem artefato de reprodução na `outbox/`, com comando, saída e hash, citado pelo dossiê, e sem que a reprodução tenha sido feita nesta tarefa e não copiada do legado; 6. a entrega promover claim, decidir originalidade ou escrever em `fontes-legadas/`: a barra é `AGENTS.md` §2.5 e quem a atravessa é o `revisor-integrador`. Fora de escopo, e não é falha: o segundo recorte de OP-661, separar na saída do preflight o erro herdado do erro da rodada, que exigiria decisão normativa sobre `AGENTS.md` §3 e fica registrado na oportunidade para outra tarefa. Duas rotas admitidas, e a entrega diz qual tomou e por quê: rebaixar `estado_epistemico` a `apoiado_parcialmente` ou `em_teste`, mantendo `rigor: R2`, como os dossiês irmãos C-092, C-093 e C-094 fazem; ou reproduzir a evidência declarada em `np_cm_transition.cpp` nesta tarefa e subir o rigor. Quem julga a rota é o `revisor-critico`, e quem integra é o `revisor-integrador`, papel-alvo de OP-661. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

NOTAS DA MONTAGEM (etapa 0, agente-3, 2026-09-10). Fatos medidos antes do congelamento, cada um com o comando que o produziu. Nenhum deles escolhe rota nem conclui sobre C-020.

1. PROPRIEDADE. `Select-String -Path research/migracao/propriedade.md -Pattern "C-020"` devolve zero linhas: C-020 nao tem linha no manifesto de propriedade, e o plano registrou isso em Exclusoes. `research/migracao/PLANO-BRAIN.md` (no bundle), secoes 2 e 7, diz que C-020 fica fora da migracao ate o dono decidir. O dossie `research/evidencias/brain/C-020/evidencia.md` foi escrito por `migrar.js prepare-claim` em T-127 e ficou em disco sem linha de propriedade (OP-627 e OP-629, no bundle). `research/governanca/DEC-008-piloto-de-frente-cientifica.md` secao 5 (fora do bundle) nomeia T-175 por decisao do dono. O dossie entra no bundle pelo proprio id (`EVD-A-BRAIN-C-020`) como OBJETO DA EDICAO, nao como segunda autoridade: para o enunciado de C-020 o autoritativo continua sendo `fontes-legadas/brain/REGISTRY.md`, e o proprio dossie se declara nao autoritativo na secao Limitacoes. Registrar C-020 em `propriedade.md` esta fora do escopo (criterio de morte 2).

2. FONTE DA ROTA 2. `git ls-files` nao tem nenhum caminho terminado em `np_cm_transition.cpp`. O fonte esteve rastreado ate o commit `5138c47a` (2026-08-25), em `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` e em `legacy/labs/curvas_elipticas_schoof/codigo/np_cm_transition.cpp`, e saiu no commit `329f324e` (2026-08-26, "legacy/ excluida") sem copia em `fontes-legadas/`, que guarda so as origens declaradas. Comandos: `git log --all --diff-filter=D --format="%h %ad %s" --date=short -- "*np_cm_transition.cpp"` e `git ls-tree -r --name-only 5138c47a`. A montagem nao o reintroduz: escrever em `fontes-legadas/` e proibido, e historico git nao e fonte que a ferramenta de montagem resolva. Consequencia medida: a rota 2 (reproduzir e subir o rigor) nao tem fonte dentro deste bundle. Se a execucao concluir que so a rota 2 e honesta, o caminho e devolver com ponto-alvo (papel, secao 9), nao buscar o fonte fora do bundle. As duas copias da saida (`resultados_np_cm_transition_2026-05-15.md` em `brain/` e em `labs/`, 4557 e 4469 bytes, sha256 distintos) entram; a diferenca entre elas nao foi examinada na montagem.

3. DOSSIES IRMAOS. Lidos por `Get-Content research/evidencias/brain/<C>/evidencia.md -TotalCount 12 | Select-String "tipo_enunciado|estado_epistemico|rigor"`: C-092 = intuicao / apoiado_parcialmente / R1; C-093 = identidade / apoiado_parcialmente / R2; C-094 = estimativa / apoiado_parcialmente / R2. Varrendo as 15 primeiras linhas de cada `research/evidencias/**/evidencia.md`, o unico dossie com `tipo_enunciado: hipotese_experimental` e o de C-020. A frase da tarefa "mantendo rigor R2, como os dossies irmaos C-092, C-093 e C-094 fazem" vale no rigor para C-093 e C-094, nao para C-092; nenhum irmao tem o mesmo tipo de enunciado. Os tres dossies ficam fora do bundle (ver Exclusoes).

4. DUAS FONTES DO BUNDLE NOMEIAM ESTADOS DIFERENTES para o rebaixamento: a tarefa admite `apoiado_parcialmente` ou `em_teste`; `RC-C-020`, menor conserto 2, nomeia `nao_testado`. A lista canonica esta em `research/taxonomia/estados.md`. A montagem nao escolhe; a entrega diz qual valor tomou, por que, e se ele esta entre os que a tarefa admite.

5. ESCRITA E MEDICAO. Alem da `outbox/`, a tarefa autoriza escrever exatamente `research/evidencias/brain/C-020/evidencia.md` e `research/evidencias/brain/C-020/evidencia.log.md` (criterio de morte 2); a entrada do `.log.md` segue `research/governanca/protocolos/historico-de-arquivo.md`, no bundle. Rodar `node research/ferramentas/validar.js` e `npm run research:preflight` no repositorio e a medicao que o criterio 1 nomeia, nao leitura de fonte. `research/ferramentas/validar.js` entra no bundle como texto, para ler a regra (procure `hipotese confirmada no escopo exige R3 ou R4`); as sete dependencias dele ficam em Exclusoes porque o bundle nao o congela como ferramenta carregavel.

6. PORTAO DE PRECEDENCIA (papel, secao 0.2): nao se aplica. A tarefa e de classe `plataforma`, alinha a classificacao de um dossie existente e nao afirma novidade; nenhuma busca de precedencia foi rodada.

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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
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
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| EVD-A-BRAIN-C-020 | research/evidencias/brain/C-020/evidencia.md | f35422230ce883759f681c992dfb092e46a9788e25448347ba265f1192677783 | objeto da edicao (criterio de morte 2); nao autoritativo para o enunciado |  |
| research.historico.evidencias-brain-c-020-evidencia | research/evidencias/brain/C-020/evidencia.log.md | 5c1d59b7ecee26f46d993191b21a400db81be7134a4c427e1f6cf3512a063128 | historico companheiro do objeto da edicao (criterio de morte 2) |  |
| PSQ-RESULTADOS-NP-CM-TRANSITION-2026-05-15 | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md | 39a031f72f649c7a8d992218ab21f67f3b10d08b077c78e4b2bb58a78f553390 | saida citada pela celula de C-020 no REGISTRY e pelo dossie |  |
| CES-RESULTADOS-NP-CM-TRANSITION-2026-05-15 | fontes-legadas/labs/curvas_elipticas_schoof/resultados/resultados_np_cm_transition_2026-05-15.md | e8a5dc0dbd87ec597da53fb1a909ac214229e3f7e95a67f21e77e9c4b10c4f4c | copia irma da mesma saida em labs/, com bytes distintos; diferenca nao examinada na montagem |  |
| RC-C-020 | research/revisoes/RC-C-020-evidencia-declarada-e-uma-frase-nao-um-artefato.md | 2290545f40180e4617a5dc7b362fca54ba60d96435b64f6f0e37caba2a7dc1ce | parecer sobre C-020; resolvido pelo achado 1, achados 2 e 3 declarados de pe |  |
| RC-T-032 | research/revisoes/RC-T-032-o-gatilho-declarado-nao-dispara-o-artefato-de-c-020-existe-n.md | 4f7a425f9d36e36ef8e5d9805227263373eb8860a6c9d4bed6b1718fe8a5e01d | parecer que conferiu em disco script, comando e saida de C-020 |  |
| ENT-T-009 | research/entregas/T-009-c-020.md | 9f6f82441e6fbdb18fce6d903e2a9f6515fc40cd97e6d3bfeb5819d20315b017 | entrega que localizou o artefato de C-020 e declarou que ele nao foi executado |  |
| OP-661 | research/oportunidades/OP-661-research-preflight-esta-vermelho-por-c-020-hipotese-confirma.md | 13a2d246b69d5606ca2d24aae3d8290348e681c0ea19bc0712d24ea7ddee8e28 | oportunidade de origem da tarefa |  |
| OP-627 | research/oportunidades/OP-627-preparar-c-020-colide-com-rc-c-020-achado-2-estado-epistemic.md | 4c91e70271faca9eb582c3d8e89c3636d55e785710f67e01a2af19f3e990fdb2 | colisao medida entre prepare-claim e RC-C-020 achado 2 |  |
| OP-007 | research/oportunidades/OP-007-c-020-confirmado-no-registro-sem-evidencia-que-sustente-qual.md | f4a11948d02e957c838c616659484fc2265afe3b3b8f31561effca0f5a662251 | historico de merito de C-020 e decisao de 11/ago |  |
| OP-629 | research/oportunidades/OP-629-migrar-js-nao-tem-porta-de-retirada-dossie-escrito-por-prepa.md | 56bd325c369fba16bb46278c918586233dedb3ad96cea39cb09b6dc59b4c8ccf | como o dossie de C-020 ficou em disco sem linha de propriedade |  |
| OP-305 | research/oportunidades/OP-305-os-6-arquivos-textuais-de-complexidade-np-bacias-crt-tem-0-o.md | a5e930dad257a310e90f8ca6fcae883c85fd4357d714be7994e7e109fc08f3f4 | cruzamento do registro: titulo cita C-020 |  |
| OP-636 | research/oportunidades/OP-636-npm-run-research-preflight-falha-desde-2026-09-06t11-16z-por.md | e82a1f30c7061d9395e10c14c31f9120889fcde401bc952722ac937c4da0f5b3 | registro irmao do portao vermelho por C-020 |  |
| OP-678 | research/oportunidades/OP-678-preflight-falha-desde-2026-09-06-research-evidencias-brain-c.md | c2bfe54a3823a828fccbd78d3ddabf277d1c7cf74ba3eda1a945459515f5605e | registro irmao do portao vermelho por C-020 |  |
| OP-703 | research/oportunidades/OP-703-research-preflight-esta-vermelho-por-1-erro-e-4-avisos-que-n.md | 3c23ddf003bb906cacfe407d4ffc5c8cb7baa45b3d998322ab5d9abfea91fe4a | registro irmao do portao vermelho por C-020 |  |
| AUD-MIG-2026-08-10-005 | research/migracao/auditorias/claims-lote1-2026-08-10.md | 7aa72e1925492ca715300419b334f44dea7a5479398295cb04d011833528bf65 | auditoria de origem de OP-007; secao 4 trata de C-020 |  |
| research.migracao.plano-brain.v1 | research/migracao/PLANO-BRAIN.md | 9e35ffd9bd393e698d94207ce1a805fca699ac1020838f9dd6f40bc69f15a620 | por que C-020 nao tem linha de propriedade |  |
| research.ferramentas.validar | research/ferramentas/validar.js | 8dfe9431ecfecf6fa55cdc757b01f1042668a16788911573cd2503674970b7f8 | regra do criterio de morte 1, como texto; nao congelado como ferramenta carregavel |  |

## Exclusoes

| caminho | motivo |
|---|---|
| C-020 | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| research/evidencias/brain/C-092/evidencia.md | C-092 esta registrada em propriedade.md com origem_atual obsidian; incluir o dossie preparado junto com o REGISTRY poria os dois lados da mesma entidade no bundle (papel, secao 0.1). Os tres campos que a tarefa invoca estao transcritos nas Instrucoes, nota 3, com o comando |
| research/evidencias/brain/C-093/evidencia.md | mesmo motivo de C-092 |
| research/evidencias/brain/C-094/evidencia.md | mesmo motivo de C-092 |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp | ausente do disco desde o commit 329f324e (2026-08-26) e sem copia em fontes-legadas/; rota 2 sem fonte no bundle. Ver Instrucoes, nota 2 |
| legacy/labs/curvas_elipticas_schoof/codigo/np_cm_transition.cpp | mesmo motivo da linha anterior |
| research/ferramentas/metadata.js | dependencia estatica de validar.js, que entra como texto para leitura da regra e nao como ferramenta carregavel |
| research/ferramentas/propriedade.js | dependencia estatica de validar.js; mesmo motivo |
| research/ferramentas/artefatos-aposentados.js | dependencia estatica de validar.js; mesmo motivo |
| research/ferramentas/revisao-critica.js | dependencia estatica de validar.js; mesmo motivo |
| research/ferramentas/historico.js | dependencia estatica de validar.js; mesmo motivo |
| research/ferramentas/catraca-normativa.js | dependencia estatica de validar.js; mesmo motivo |
| research/ferramentas/oportunidades.js | dependencia estatica de validar.js; mesmo motivo |
| research/ferramentas/migrar.js | escreveu o dossie por prepare-claim; a tarefa edita o dossie diretamente e nao reexecuta migrar.js (criterio 2); as linhas relevantes estao citadas em OP-627 |
| research/tarefas/T-127/outbox/resultado.md | entrega de tarefa viva (bloqueada) que executou prepare-claim para C-020; o que ela mediu esta em OP-627 e OP-629, no bundle |
| research/tarefas/T-127/outbox/propostas.md | mesmo motivo da linha anterior |
| research/governanca/DEC-008-piloto-de-frente-cientifica.md | decide a prioridade do piloto e nomeia T-175 (citada na nota 1); nada nela muda o que o dossie deve afirmar |
| AGENTS.md | a barra de promocao (secao 2.5) e citada no criterio 6; o papel congelado ja proibe promover |
| research/oportunidades/OP-018-3-entidade-s-com-parecer-bloqueante-aberto-c-020-c-043-c-097.md | encerrada; encaminhava T-032 a produzir artefato para tres entidades; o que T-032 mediu sobre C-020 esta em RC-T-032, no bundle |
| research/oportunidades/OP-027-bundle-de-t-032-omitiu-os-3-pareceres-rc-c-e-as-3-entregas-q.md | encerrada; trata da omissao do bundle de T-032, nao do estado de C-020 |
| research/oportunidades/OP-709-a-guarda-pos-escrita-de-migrar-js-promote-reprova-por-reposi.md | pelo titulo, trata da guarda pos-escrita de migrar.js promote, que a tarefa nao usa; o vinculo com C-020 e o portao vermelho que OP-661 ja descreve. Corpo nao lido na montagem |
| research/revisoes/RC-T-128-r2-promote-nao-promove-nada-no-repositorio-real-a-guarda-pos-es.md | pelo titulo, parecer sobre T-128 (migrar.js promote); mesmo motivo de OP-709. Corpo nao lido na montagem |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/entregas/T-009-c-020.md | C-020 | titulo | T-009 — o artefato de `C-020` existe, e o claim não o cita |
| research/oportunidades/OP-007-c-020-confirmado-no-registro-sem-evidencia-que-sustente-qual.md | C-020 | titulo | OP-007 — C-020 confirmado no registro sem evidencia que sustente qualquer classificacao va |
| research/oportunidades/OP-018-3-entidade-s-com-parecer-bloqueante-aberto-c-020-c-043-c-097.md | C-020 | titulo | OP-018 — 3 entidade(s) com parecer bloqueante aberto: C-020, C-043, C-097 |
| research/oportunidades/OP-027-bundle-de-t-032-omitiu-os-3-pareceres-rc-c-e-as-3-entregas-q.md | C-020 | titulo | OP-027 — Bundle de T-032 omitiu os 3 pareceres RC-C-* e as 3 entregas que ja tinham locali |
| research/oportunidades/OP-305-os-6-arquivos-textuais-de-complexidade-np-bacias-crt-tem-0-o.md | C-020 | titulo | OP-305 — os 6 arquivos textuais de complexidade_np_bacias_crt tem 0 ocorrencias de Ressona |
| research/oportunidades/OP-627-preparar-c-020-colide-com-rc-c-020-achado-2-estado-epistemic.md | C-020 | titulo | OP-627 — preparar C-020 colide com RC-C-020 achado 2: estado_epistemico e derivado do simb |
| research/oportunidades/OP-636-npm-run-research-preflight-falha-desde-2026-09-06t11-16z-por.md | C-020 | titulo | OP-636 — npm run research:preflight falha desde 2026-09-06T11:16Z por C-020, que nasceu co |
| research/oportunidades/OP-661-research-preflight-esta-vermelho-por-c-020-hipotese-confirma.md | C-020 | titulo | OP-661 — research:preflight esta vermelho por C-020 (hipotese confirmada no escopo exige R |
| research/oportunidades/OP-678-preflight-falha-desde-2026-09-06-research-evidencias-brain-c.md | C-020 | titulo | OP-678 — preflight FALHA desde 2026-09-06: research/evidencias/brain/C-020/evidencia.md na |
| research/oportunidades/OP-703-research-preflight-esta-vermelho-por-1-erro-e-4-avisos-que-n.md | C-020 | titulo | OP-703 — research:preflight esta vermelho por 1 erro e 4 avisos que nenhuma tarefa viva as |
| research/oportunidades/OP-709-a-guarda-pos-escrita-de-migrar-js-promote-reprova-por-reposi.md | C-020 | titulo | OP-709 — a guarda pos-escrita de migrar.js promote reprova por REPOSITORIO INTEIRO e nao p |
| research/revisoes/RC-C-020-evidencia-declarada-e-uma-frase-nao-um-artefato.md | C-020 | alvo_entidade | RC-C-020 — evidencia declarada e uma frase, nao um artefato |
| research/revisoes/RC-T-032-o-gatilho-declarado-nao-dispara-o-artefato-de-c-020-existe-n.md | C-020 | titulo | RC-T-032 — o gatilho declarado nao dispara: o artefato de C-020 existe no repositorio |
| research/revisoes/RC-T-128-r2-promote-nao-promove-nada-no-repositorio-real-a-guarda-pos-es.md | C-020 | titulo | RC-T-128-r2 — promote nao promove nada no repositorio real: a guarda pos-escrita valida o  |
