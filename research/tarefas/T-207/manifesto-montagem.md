---
id: montagem:T-207:9b9b6d2b-92dd-4a06-9daa-7afe79e29844
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-25
atualizado_em: 2026-09-25
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-207
papel: agente-cientifico
tarefa_sha256: 94872dfb698e3216c7edfaf1bf27b6185bbf558dda65613f8f368092bc0f1bca
tarefa_contrato_sha256: c860db0e4fc3088e6a2c24c24a72c659206fb8c22afc9ba64ce41cfc8cf3a8b1
outbox: [resultado.md, dossie/evidencia.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-207

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-769-*.md (proposta 1 de T-187, confirmada por agente-5). Entradas: research/evidencias/brain/C-074/evidencia.md (linhas 64, 71, 163, 176 citam o script por `grep -n c5_frobenius`, 2026-09-24), a leitura datada do cabecalho em OP-675, e o cabecalho do script na sua origem declarada em fontes-legadas/. Saidas: a edicao proposta do dossie na outbox, com o cabecalho lido citado verbatim e o comando que o leu; entrada de historico com o motivo. NAO fazer: nao apagar nem parafrasear a transcricao da celula legada; nao reclassificar C-074 nem mudar rigor ou estado por inferencia do nome do script; nao mexer em T-132 (promocao de C-074, bloqueada). NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

ACRESCIMO DA MONTAGEM (agente-3, 2026-09-25). Nada abaixo e conclusao; sao fatos de montagem com o comando que os produziu, e os passos que a entrega tem de medir.

AUTORIDADE. O executor NAO escreve em `research/evidencias/` nem em nenhum `.log.md`: entrega em `outbox/dossie/evidencia.md` a versao integral proposta do dossie, e em `resultado.md` a linha proposta para `evidencia.log.md` (papel, origem `T-207`, `tipo_mudanca`, motivo, sem `digest_depois`). Quem aplica e o `revisor-integrador`. `C-074` continua em fase `preparada` (linha 131 de `research/migracao/propriedade.md`, `grep -n C-074`); `rigor`, `estado_epistemico` e `originalidade` nao mudam.

OBJETO VIVO. O dossie congelado aqui tem `sha256` bruto `b5b864eb3e86...` (`sha256sum` na montagem), posterior a `T-187` (entrada 9 do log) e a `T-188` (entrada 10). Os numeros de linha citados no objetivo (64, 71, 163, 176) foram medidos em 2026-09-24 por `grep -n c5_frobenius`; reconfira-os por conteudo no congelado, nao confie no endereco.

PREMISSA DAS INSTRUCOES QUE NAO SE SUSTENTA NO DISCO. As instrucoes mandam ler "o cabecalho do script na sua origem declarada em fontes-legadas/". Na montagem, `find fontes-legadas -name "c5_frobenius*"` devolveu zero linhas e `find fontes-legadas -path "*ramsey_paley*"` tambem zero: o script NAO e origem declarada e nao existe em `fontes-legadas/`. Existem copias congeladas nos bundles de `T-075` e `T-095` (ambas concluidas; mesmo `sha256` bruto `511ce91881b6...` por `sha256sum`, igual ao do blob `git show 329f324e^:legacy/labs_archive/ramsey_paley_clique/src/c5_frobenius_verify.js`, sendo `329f324e` o commit que excluiu `legacy/`), mas o `build` recusou a copia de `T-075` como referencia nao resolvida ("entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/"): o portao de propriedade aceita outbox de tarefa concluida, nao bundle. A copia NAO esta neste bundle. A leitura do cabecalho disponivel no bundle e a datada de `OP-675` (2026-09-08 12:58:36 UTC, citada verbatim ali). A entrega NAO pode apresentar leitura propria do cabecalho: cita a de `OP-675` como tal (quem leu, quando, e que nao foi reconferida nesta tarefa), declara a lacuna, e decide, dizendo por que, se isso satisfaz o criterio de morte ("se o cabecalho lido nao declarar c5"). Se julgar que nao satisfaz, devolve ou bloqueia pelo rito, sem ler fora do bundle. O vao (script citado por celula canonica do REGISTRY fora de `fontes-legadas/`; copia congelada inalcancavel pelo portao) e candidato a `propostas.md`.

CRITERIOS DE ACEITACAO, todos de medicao:

1. Citar verbatim a leitura do cabecalho registrada em `OP-675`, com o comando que extraiu a citacao do arquivo congelado. Se essa leitura NAO declarar `c5`, a premissa cai: registre isso como resultado pelo criterio de morte, sem editar o dossie.
2. Localizar, por conteudo, toda ocorrencia de `c5_frobenius_verify.js` no dossie congelado, com numero de linha e secao. Tentar refutar o conjunto lendo integralmente a secao `Evidencias` (pode haver mencao ao script sem o nome do arquivo, por exemplo "o script citado").
3. Conserto, e so ele: qualificar na secao `Evidencias`, onde a perna (1) cita o script, que o cabecalho declara uma verificacao de `c5` (T5 por tracos de Frobenius), nao de `c4`. Nao inferir do nome nem do cabecalho o que o script efetivamente computa alem do que o texto diz; se quiser afirmar mais, meca e declare o comando.
4. Criterio de morte, medido e nao declarado: a secao `Evidencia registrada no legado` (transcricao da celula) e o front matter identicos byte a byte ao congelado (salvo `atualizado_em`, se movido, declarado); ocorrencias fora de `Evidencias` (`Resultado esperado e obtido`, `Limitacoes`) nao editadas por esta tarefa, ou, se a entrega julgar que precisam da mesma ressalva, isso vira proposta em `propostas.md` com criterio de morte.
5. Verificacao mecanica por script em `outbox/codigo/`, lendo somente o bundle: diff congelado x proposto publicado em `resultado.md`, com `sha256` (LF, declarado) dos dois e as secoes fora do escopo identicas. O script tem de discriminar: publique ao menos uma mutacao que ele reprova (por exemplo, alterar um caractere da transcricao legada).
6. Para o integrador, em `resultado.md`: o `sha256` bruto do dossie congelado como pre-condicao de aplicacao.
7. `npm test` e `npm run research:preflight` rodados depois da mudanca, com a saida registrada (sao execucao, nao leitura fora do bundle).
8. Separacao, declarada: `agente-3`, que monta e executa, nao julgou `T-187` nem `T-207` (lido nos eventos de `T-207`: so `agente-3` transicionou, para `contexto_pendente` e `montando_contexto`). Nao e trabalho de novidade: o portao de precedencia nao se aplica e nao foi rodado.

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
| EVD-A-BRAIN-C-074 | research/evidencias/brain/C-074/evidencia.md | b5b864eb3e8602aba517ef98db09e44f757d5fdea77d19755b7e7d6f91e63b79 | objeto do conserto: dossie da fase preparada, nao autoritativo; o enunciado autoritativo segue no REGISTRY do nucleo (linha 123) |  |
| research.historico.evidencias-brain-c-074-evidencia | research/evidencias/brain/C-074/evidencia.log.md | 666fd0907a2f6da37de25473f9639a29d4038398249ee67dcd13948ecc84d15e | historico do objeto: entradas 9 (T-187) e 10 (T-188) explicam o digest vivo; formato da linha proposta |  |
| OP-769 | research/oportunidades/OP-769-dossie-de-c-074-cita-c5-frobenius-verify-js-como-perna-de-c4.md | 486c2a3b6e61316a84ecc8377b4dfc0fb04dd4125165a2ab47aeee219de50aa7 | oportunidade de origem |  |
| OP-675 | research/oportunidades/OP-675-c-074-enuncia-formula-de-c4-via-somas-de-jacobi-e-cita-c5-fr.md | b595ed5a2208a06e4e8b76310d897a52807855d931f4a0e29831c949640c1a52 | leitura datada do cabecalho (2026-09-08), citada nas instrucoes |  |
| OP-240 | research/oportunidades/OP-240-duas-fontes-legadas-enunciam-c4-p-p-e-discordam-a-do-preprin.md | 992b018cf35b9e35b611dac29e27697aa4864e039ae6e7ea117031c80ecf2cda | registro anterior do ponteiro REGISTRY -> c5_frobenius_verify.js (OP-675 e duplicata dela) |  |
| RC-T-187 | research/revisoes/RC-T-187-conserto-de-resultado-esperado-e-obtido-atende-aos-dois-acha.md | 5a2ba346dbcfda43d91f8bca1d759252ce98a35e180413889e2e7207a254d1a6 | parecer (menor, aberto) sobre T-187 que encaminhou a proposta 1 como OP-769 |  |
| RES-T-187 | research/tarefas/T-187/outbox/resultado.md | 892436a7ff43a63eb7a7f8525ba21a34bcedadeabfe793a4c3218e278aba47f7 | entrega que mediu as ocorrencias e deixou Evidencias sem a ressalva; T-187 concluida |  |
| PROP-T-187 | research/tarefas/T-187/outbox/propostas.md | 847e2f815f23f730ebb5534dd3308cb160aadc4b0fe4900275c72dfe5e2f92da | proposta 1, origem de OP-769 e desta tarefa; T-187 concluida |  |

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-legadas/**/c5_frobenius_verify.js | inexistente: find fontes-legadas -name "c5_frobenius*" devolveu zero linhas na montagem; o script nao e origem declarada |
| research/tarefas/T-075/bundle/arquivos/legacy/labs_archive/ramsey_paley_clique/src/c5_frobenius_verify.js | copia congelada (sha256 511ce91881b6..., igual ao blob git 329f324e^); o build recusou como propriedade nao resolvida (bundle de tarefa nao e fonte aceita pelo portao). A leitura do cabecalho entra so pela OP-675 |
| research/revisoes/RC-T-173-o-mecanismo-atribuido-ao-placar-de-329f324e-e-inferencia-nao.md | cita o mesmo cabecalho lido no mesmo instante (12:58:36) que OP-675; nao e leitura independente |
| research/tarefas/T-095/bundle/arquivos/legacy/labs_archive/ramsey_paley_clique/src/c5_frobenius_verify.js | mesmo sha256 da copia de T-075; mesma recusa do portao |
| research/tarefas/T-075/bundle/arquivos/legacy/labs_archive/ramsey_paley_clique/src/c4_corrected.js, c4_formula.js, docs/FORMULA_C5_FROBENIUS.md; T-095/bundle/.../c5_final_verify.js | vizinhos do script; o objeto e o cabecalho de c5_frobenius_verify.js, nao o que os outros scripts computam nem a grafia de c4 no legado (OP-240/OP-246/OP-352) |
| research/tarefas/T-075/outbox/, research/tarefas/T-095/outbox/ | a ressalva nao toca numero algum; o dossie congelado ja resume T-095 na perna (2) |
| research/tarefas/T-187/outbox/dossie/evidencia.md, codigo/, tabelas/ | versao anterior do dossie (antes de T-188); o vivo incorporado ja contem o conserto de T-187 (entrada 9 do log) |
| research/tarefas/T-188/ | conserto vizinho ja integrado (entrada 10 do log); o paragrafo de Proveniencia que ela trocou esta no dossie vivo incorporado |
| research/tarefas/T-132/ | promocao de C-074, bloqueada; a tarefa proibe mexer nela |
| research/linhagens/src/SRC-BRAIN-REGISTRY-*.md | proveniencia da transcricao; o conserto nao toca transcricao nem digests legados |
| research/oportunidades/OP-240-*.log.md, OP-675-*.log.md, OP-769-*.log.md | historicos das OPs; os corpos incorporados bastam |
| research/oportunidades/OP-246-*, OP-352-* | grafia de c4 em FORMULA_C5_FROBENIUS.md:169; objeto e o legado, nao a ressalva sobre o cabecalho do script |
| research/oportunidades/OP-784..OP-791 (trazidas pela ordem do despertar) | lidas pelo titulo na ordem: c3 de sato-tate, outbox de T-198, subator de T-202, lease de veredito de T-208, T-204 e T-203; nenhuma trata do dossie de C-074 |
| research/revisoes/RC-T-* que citam C-074 (exceto RC-T-187) | pareceres de tarefas anteriores sobre outras secoes do dossie; nenhum trata do cabecalho do script na secao Evidencias |
| package.json, test/run.js, AGENTS.md | fora de research/ e sem linha em propriedade.md; npm test e preflight sao executados, nao lidos |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
