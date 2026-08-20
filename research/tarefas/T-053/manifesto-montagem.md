---
id: montagem:T-053:81c50c22-411f-4e0c-9c95-3cd694146186
tipo_documento: operacao.manifesto_contexto
estado_documental: final
criado_em: 2026-08-20
atualizado_em: 2026-08-20
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-053
papel: agente-cientifico
tarefa_sha256: 6c1fc5b9a9343ea3f43c9eb754f0da594765788f533cb05b62a68f00e6245bf8
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano de contexto — T-053 (reconstruido)

## O que aconteceu com este arquivo

**Este arquivo nao e o plano que produziu o bundle. E uma reconstrucao, e o registro de por
que o original nao existe mais.**

Em 2026-08-20 duas agendas serviram a **mesma** ordem — `T-053`, papel `montador-contexto`,
estado `montando_contexto` — a dois atores, e nenhuma das duas soube da outra:

| horario (UTC) | ator | ato |
|---|---|---|
| 03:25:26 | `agente-2` | `despertar --reservar` devolveu a ordem e registrou a tentativa |
| 03:32:50 | `agente-1` | `montar-contexto build` publicou o bundle `b6e95384-f0b5-4f46-9bfd-c0629a544c86` |
| 03:33:32 | `agente-2` | sobrescreveu `manifesto-montagem.md` com o proprio plano, sem saber do bundle |
| 03:33:34 | `agente-1` | transicionou `montando_contexto → contexto_pronto` (evento 000004) |

O plano de `agente-1` foi destruido pela escrita de `agente-2` 2 segundos antes da transicao.
O arquivo era **nao rastreado pelo git**, entao nao ha versao anterior a restaurar. A causa
esta medida e registrada na fila de oportunidades; o mecanismo esta em
`despertar.js`, no ramo `options.reservar && ordem.tarefa && !ordem.proximo_estado`, que
so acrescenta uma linha em `tentativas.jsonl` e **nao** adquire lease — logo o filtro de
lease do despertar nao tem o que filtrar e a mesma ordem sai duas vezes.

**Nada do bundle se perdeu.** O bundle nao carrega o digest deste arquivo: `prova-contexto.md`
sela `tarefa_sha256`, `manifesto_propriedade_sha256` e `contexto_sha256`, e nenhum deles
depende daqui. O `preflight` passa (2.700 documentos).

**A autoridade sobre a montagem e `bundle/prova-contexto.md`**, bundle
`b6e95384-f0b5-4f46-9bfd-c0629a544c86`, `contexto_sha256`
`cf1291a3dcf2923cda8f5d1054b101bcfafcb2fe06fd1bb433df7d777b6332f7`. As tabelas abaixo sao
copia dele, e nao uma segunda medicao. A coluna `finalidade` nao existe em
`prova-contexto.md` e **nao foi inventada** por linha.

Uma incerteza que fica declarada em vez de escondida: o `id` do frontmatter
(`81c50c22-411f-4e0c-9c95-3cd694146186`) e o que estava em disco antes da sobrescrita. Se
`agente-1` gerou o plano dele com outro `id`, esse `id` se perdeu junto com o arquivo e nao
ha como recupera-lo.

O `tarefa_sha256` acima e o de `tarefa.md` **depois** da transicao para `contexto_pronto`;
o que o bundle selou, do estado `montando_contexto`, e
`061576eb7b16cea9cc362dc8002ac2be06e12e5c4fd4dcff37b3bdbada408bf8`.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | congelado no bundle (ver prova-contexto.md) |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | congelado no bundle (ver prova-contexto.md) |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | congelado no bundle (ver prova-contexto.md) |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | congelado no bundle (ver prova-contexto.md) |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | congelado no bundle (ver prova-contexto.md) |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | congelado no bundle (ver prova-contexto.md) |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | congelado no bundle (ver prova-contexto.md) |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | congelado no bundle (ver prova-contexto.md) |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | congelado no bundle (ver prova-contexto.md) |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | congelado no bundle (ver prova-contexto.md) |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | congelado no bundle (ver prova-contexto.md) |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | congelado no bundle (ver prova-contexto.md) |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 66a2fc0d49eca0ff1044cb763f7f240fbc4e929ec5138ff223935dcad9562864 | congelado no bundle (ver prova-contexto.md) |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | congelado no bundle (ver prova-contexto.md) |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | congelado no bundle (ver prova-contexto.md) |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 7d48ba5dcc613a7e44342ae89e4d8f56b92d2254e5de90b935cf7866b6f3d4ff | congelado no bundle (ver prova-contexto.md) |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | congelado no bundle (ver prova-contexto.md) |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | e2d66730edf54ef9185202e6aa46b9d3a3ffc1d22dd5f70ba75e28917caea0f1 | congelado no bundle (ver prova-contexto.md) |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | congelado no bundle (ver prova-contexto.md) |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | congelado no bundle (ver prova-contexto.md) |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | congelado no bundle (ver prova-contexto.md) |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | congelado no bundle (ver prova-contexto.md) |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | congelado no bundle (ver prova-contexto.md) |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | congelado no bundle (ver prova-contexto.md) |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d4ce2958c6c5c1a2b1446dfbfaa343c21eb25e7568b19e6cfde4760cdec85589 | congelado no bundle (ver prova-contexto.md) |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | congelado no bundle (ver prova-contexto.md) |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | congelado no bundle (ver prova-contexto.md) |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | congelado no bundle (ver prova-contexto.md) |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 4e115eae6c177ec711ae809634e3706345c22d245834b12510ea4b912a909e1a | congelado no bundle (ver prova-contexto.md) |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | congelado no bundle (ver prova-contexto.md) |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | congelado no bundle (ver prova-contexto.md) |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | congelado no bundle (ver prova-contexto.md) |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | congelado no bundle (ver prova-contexto.md) |
| STV-LEGADO-README-MD | legacy/labs/sato_tate_vertical_cliques/README.md | e97851e1243d35e7fb3b0f46496179db9f63d322ed05746f9d704efc197e67b5 | congelado no bundle (ver prova-contexto.md) |
| STV-LEGADO-LOG-PESQUISA-MD | legacy/labs/sato_tate_vertical_cliques/LOG_PESQUISA.md | db17b1f53007bf2ba655eb123beede7be30d51ae2a58c15acd00dadb0b48ab0f | congelado no bundle (ver prova-contexto.md) |
| STV-SCHEDULER-PESQUISA | legacy/labs/sato_tate_vertical_cliques/SCHEDULER_PESQUISA.md | b94408e74da03d6a4e520d10f928e0f77939dc4c2ac8b239af6feab6fef93b51 | congelado no bundle (ver prova-contexto.md) |
| STV-STATUS-GLOBAL-POS-512 | legacy/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md | 0c3cd1b840178d61b61a492f93aa1b47f82aaf1523baf84b03b2f26870b5d029 | congelado no bundle (ver prova-contexto.md) |
| STV-ESTADO | legacy/labs/sato_tate_vertical_cliques/pesquisa/estado.md | 640903a2b55f3e82f26833d36961e88c60563b832bcca1890ddebc773ab93227 | congelado no bundle (ver prova-contexto.md) |
| STV-DIRECOES | legacy/labs/sato_tate_vertical_cliques/pesquisa/direcoes.md | 82aa5e981a75517071b5947cc5df06036b2ee041d8eec18672ec2facb3e3dce1 | congelado no bundle (ver prova-contexto.md) |
| STV-MAPA-ESTRATOS-NAO-GLOBAIS-S1-309-V1 | legacy/labs/sato_tate_vertical_cliques/teorias/mapa_estratos_nao_globais_s1_309_v1.md | 8a6e6d33f0b254189a1590934ca9493f0ad6be7ab6fdc2039fce2925decd9c30 | congelado no bundle (ver prova-contexto.md) |
| STV-LEGADO-TEORIAS-GRANULAR-P97-ESTRATOS-SINAIS-V1-MD | legacy/labs/sato_tate_vertical_cliques/teorias/granular_p97_estratos_sinais_v1.md | 94e6b5f92d3b6f3cdce40b2af7ea2343a651b1bfafef5072268e0760c1f1aa8a | congelado no bundle (ver prova-contexto.md) |
| STV-LEGADO-TEORIAS-CONTRA-AUDITORIA-P61-E7-E8-V1-MD | legacy/labs/sato_tate_vertical_cliques/teorias/contra_auditoria_p61_e7_e8_v1.md | abe70bc17a042168b7cd69e8b320b73f3db109d752d3a858342c16060cf2d9c0 | congelado no bundle (ver prova-contexto.md) |
| STV-CLASSIFICACAO-EXCECOES-AGREGADOS-E7-V1 | legacy/labs/sato_tate_vertical_cliques/teorias/classificacao_excecoes_agregados_e7_v1.md | 24b5fa76f92ac41dc285d6b60a115029c094e23b0eee223813068b9012d2dd0e | congelado no bundle (ver prova-contexto.md) |
| STV-CLASSIFICACAO-QUADRATICA-C4-GAMMA-V1 | legacy/labs/sato_tate_vertical_cliques/teorias/classificacao_quadratica_c4_gamma_v1.md | 78370d056f4380ca573d581ca9550e00047f46fcb3bb7de038a2c5f6ed3c2a0a | congelado no bundle (ver prova-contexto.md) |
| STV-LEGADO-VALIDACOES-MAPA-ESTRATOS-NAO-GLOBAIS-S1-309-PY | legacy/labs/sato_tate_vertical_cliques/validacoes/mapa_estratos_nao_globais_s1_309.py | 10077507f0b4c9ff476bc536f3f83514e3ddf6fc59c7668fae0a1aa3c0e5bf70 | congelado no bundle (ver prova-contexto.md) |
| STV-LEGADO-VALIDACOES-CONTRA-AUDITORIA-P61-E7-E8-PY | legacy/labs/sato_tate_vertical_cliques/validacoes/contra_auditoria_p61_e7_e8.py | 37f8509383c360e0461f41fe1f4a11c03e3b10b8c804c765011ec714102653db | congelado no bundle (ver prova-contexto.md) |
| STV-LEGADO-VALIDACOES-CLASSIFICACAO-EXCECOES-AGREGADOS-E7-PY | legacy/labs/sato_tate_vertical_cliques/validacoes/classificacao_excecoes_agregados_e7.py | a01f6f49fe537c8385ce4f62e575ba821d200cc63bce7abe7df1eaa9245ebba8 | congelado no bundle (ver prova-contexto.md) |
| STV-AUDITORIA-CLASSIFICACAO-QUADRATICA-C4-GAMMA-PY | legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_classificacao_quadratica_c4_gamma.py | ac77d54170642b8eceb82171d1ff28f33837cce27d3305b81e838996e64dc602 | congelado no bundle (ver prova-contexto.md) |
| STV-TABELA-BRUTA-C4-GAMMA-K6-PY | legacy/labs/sato_tate_vertical_cliques/validacoes/tabela_bruta_c4_gamma_k6.py | 58f547dd103a9ef8726aba2c22bc55e5cdbea6eb2433ef5edead2a2345609331 | congelado no bundle (ver prova-contexto.md) |
| STV-AUDITORIA-INCIDENCIA-K6-FATOR-60-PY | legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_incidencia_k6_fator_60.py | 696b74fabfb2d1f25d09aff20952477fdd180e90924ded3bb70dad17748089d0 | congelado no bundle (ver prova-contexto.md) |
| STV-LEGADO-VALIDACOES-GRANULAR-P97-ESTRATOS-SINAIS-CPP | legacy/labs/sato_tate_vertical_cliques/validacoes/granular_p97_estratos_sinais.cpp | 21f6b85626b868adf106d2f4884c913ee6a5e465108e4c1d902e65f4027ced5d | congelado no bundle (ver prova-contexto.md) |
| STV-LEGADO-VALIDACOES-AUDITORIA-GATES-C6-W3-PY | legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_gates_c6_w3.py | 7f672621910ed0a788c6b22a4d56206f1e4a6141233c0db2590631eae3a8267e | congelado no bundle (ver prova-contexto.md) |
| STV-LEGADO-VALIDACOES-EXPLICACAO-SOMA-POSITIVA-PRODUTO-SINAIS-PY | legacy/labs/sato_tate_vertical_cliques/validacoes/explicacao_soma_positiva_produto_sinais.py | 4298bd48b9f9d9114c1b4bf7cc32ae619c49b5cae86a4a4e6c5502f83cb50bea | congelado no bundle (ver prova-contexto.md) |
| STV-LEGADO-RESULTADOS-MAPA-ESTRATOS-NAO-GLOBAIS-S1-309-CSV | legacy/labs/sato_tate_vertical_cliques/resultados/mapa_estratos_nao_globais_s1_309.csv | b3b7098ac977c3ff619294b908ea97a4b64c766f37a588c358c84be6372304d7 | congelado no bundle (ver prova-contexto.md) |
| STV-LEGADO-RESULTADOS-GRANULAR-P97-ESTRATOS-SINAIS-CSV | legacy/labs/sato_tate_vertical_cliques/resultados/granular_p97_estratos_sinais.csv | 499e6092db2a5c685be9ba1c6cf7172cef8e487f8536af822d1537cdf9848422 | congelado no bundle (ver prova-contexto.md) |
| STV-LEGADO-RESULTADOS-GRANULAR-P97-ESTRATOS-SINAIS-TXT | legacy/labs/sato_tate_vertical_cliques/resultados/granular_p97_estratos_sinais.txt | 78e25df2a8537ad40988e4a93568b3da76d0df7fa4dc838bed8e1b4eea458677 | congelado no bundle (ver prova-contexto.md) |
| STV-LEGADO-RESULTADOS-CONTRA-AUDITORIA-P61-E7-E8-PADROES-CSV | legacy/labs/sato_tate_vertical_cliques/resultados/contra_auditoria_p61_e7_e8_padroes.csv | 95f44eea2fb22add2ecaf73f13250a259e41fd580714e80c0b43043a8897ce34 | congelado no bundle (ver prova-contexto.md) |
| STV-LEGADO-RESULTADOS-CLASSIFICACAO-EXCECOES-AGREGADOS-E7-PADROES-CSV | legacy/labs/sato_tate_vertical_cliques/resultados/classificacao_excecoes_agregados_e7_padroes.csv | 3fe8f5e1c0da5747d915952238f281d15fefb0779f3bfb7963f816a7736d712c | congelado no bundle (ver prova-contexto.md) |
| STV-LEGADO-RESULTADOS-EXPLICACAO-SOMA-POSITIVA-PRODUTO-SINAIS-CSV | legacy/labs/sato_tate_vertical_cliques/resultados/explicacao_soma_positiva_produto_sinais.csv | c4e9e5b6bce658da235e65500027b1174bd0c5a55004a1c3010d499292497392 | congelado no bundle (ver prova-contexto.md) |
| T-050-resultado | research/tarefas/T-050/outbox/resultado.md | 1662eb1ffa74b6076954a0d175de8201c7a3e3305d24e23681ebf9a421040897 | congelado no bundle (ver prova-contexto.md) |
| PROP-T-050 | research/tarefas/T-050/outbox/propostas.md | fc2f479634c75cd34e891ff08a326583351790a856722e3d99415a2f67efa203 | congelado no bundle (ver prova-contexto.md) |
| RC-T-050 | research/revisoes/RC-T-050-gate-de-s1-311-mede-o-que-promete-e-o-negativo-se-sustenta-m.md | 47cd5f5db910c46c287a81e9ef8b38b91f90fd7659216164df0910a4c7812584 | congelado no bundle (ver prova-contexto.md) |
| OP-115 | research/oportunidades/OP-115-n-all-positive-de-c4-gamma-e-zera-em-4-dos-7-primos-medidos.md | 04da313283e0887fe1d57514f163d0792001715d7399ee95c7dbd25638e12b5f | congelado no bundle (ver prova-contexto.md) |
| OP-116 | research/oportunidades/OP-116-gate-de-s1-309-julga-grupo-presente-em-um-primo-so-como-se-f.md | de266540ccaf57147d686f7c36d154484a81debdd56813c65c0ce10c39a37df6 | congelado no bundle (ver prova-contexto.md) |
| OP-117 | research/oportunidades/OP-117-modulo-auditoria-classificacao-quadratica-c4-gamma-ausente-d.md | 7052bc91cdb872c633ffeb8adee2244cafea0f7c608a55166dea36a19c50a89d | congelado no bundle (ver prova-contexto.md) |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-050/outbox/codigo/reenumera_counts_controle.cpp | CONFLITO (OP-174, aberta): enumerador D4 parametrizado que a tarefa nomeia como entrada disponivel. Medido na montagem com montar-contexto.js build sobre copia do manifesto: a linha vira referencia nao resolvida (entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/) e o build retorna sem erro. Codigo de outbox nao tem frontmatter, logo researchFrameworkSource devolve id nulo. NAO foi truncado: foi excluido inteiro. Rota substituta no bundle: validacoes/granular_p97_estratos_sinais.cpp, o ancestral direto. Ver Instrucoes, conflito 1. |
| research/tarefas/T-050/outbox/codigo/gate_graus_caudas_s1_311.py | CONFLITO (OP-174, aberta): mesma causa. O gate que T-050 rodou. O criterio que ele reusa esta no bundle em validacoes/mapa_estratos_nao_globais_s1_309.py, e o resultado dele esta narrado em T-050/outbox/resultado.md, congelado. |
| research/tarefas/T-050/outbox/codigo/nulo2_fora_do_gate.py | CONFLITO (OP-174, aberta): mesma causa. Braco fora-do-gate do nulo 2 (anti-R-13). O procedimento esta descrito nas Instrucoes, secao de controles, item 3. |
| research/tarefas/T-050/outbox/codigo/confere_counts_controle.py | CONFLITO (OP-174, aberta): mesma causa. Conferencia da coluna count entre as duas implementacoes. |
| research/tarefas/T-050/outbox/tabelas/ (6 arquivos .csv e .txt) | CONFLITO (OP-174, aberta): mesma causa, para dados. Inclui gate_graus_caudas_s1_311.csv (26.666 B, as 464 linhas de candidato x agrupamento) e saida_gate_graus_caudas_s1_311.txt, cuja linha 94 publica veredito_do_gate: HA_CANDIDATO contra o veredito escrito — defeito aberto em RC-T-050, registrado nas Instrucoes, conflito 3. Perda contida: resultado.md e RC-T-050 estao congelados e narram os numeros. |
| legacy/labs/sato_tate_vertical_cliques/LOG.md | 900.264 B — sozinho consome 90% do teto de 1.000.000 B. NAO foi truncado: foi excluido inteiro. As entradas de sustentacao (linhas 9397-9444) estao referenciadas nas Instrucoes, conflito 5, e o que elas afirmam esta em mapa_estratos_nao_globais_s1_309_v1.md, STATUS_GLOBAL_POS_512.md e SCHEDULER_PESQUISA.md, todos no bundle. |
| legacy/labs/sato_tate_vertical_cliques/resultados/ — 250 arquivos em UTF-16LE | CONFLITO SISTEMICO (OP-098, aberta): montar-contexto.js os recusa com INVALID_TEXT. Conferido nesta montagem que nenhum dos 32 arquivos acrescentados e nao-UTF8, logo o defeito nao alcancou este bundle. Inclui mapa_estratos_nao_globais_s1_309.txt e auditoria_gates_c6_w3.txt, cujas versoes .csv/.py estao no bundle e sao UTF-8. |
| legacy/labs/sato_tate_vertical_cliques/validacoes/granular_p97_estratos_sinais.exe | binario de 78.426 B, nao e texto UTF-8; a fonte .cpp esta incluida. |
| legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/ e w3_langlands/ | territorio de c6/c7/W_3, que S1-311 exclui por escrito (sem X_k ou W_3). Registrado que R-13 nasceu deste territorio: a exclusao e de escopo, e a licao de R-13 esta transportada nas Instrucoes, portao de precedencia. |
| legacy/labs/sato_tate_vertical_cliques/validacoes/ — demais scripts do lab | fora do fecho de imports dos scripts incluidos e fora do objeto da tarefa. O fecho transitivo foi varrido nesta montagem (conserto que OP-117 pede) e esta completo: nenhuma dependencia dos scripts do bundle ficou de fora. |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

Total de bytes de origem: 745051. Limite: 1000000.
