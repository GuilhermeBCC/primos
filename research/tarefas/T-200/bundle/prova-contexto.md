---
id: bundle:33a0b459-b342-449b-a51b-f8561d9fb92b:prova-contexto
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:33a0b459-b342-449b-a51b-f8561d9fb92b
tarefa_sha256: 41e92c42f4be277f370b1fe42e55219f7570e2ff33fb7d5fbd2dde0df426d060
tarefa_contrato_sha256: 8be91a35aadf1acd6c2f3fb24251c199664f38432ac58cfd03fd52a81f873982
manifesto_propriedade_sha256: 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6
contexto_sha256: e7f97913f91af7f90bd5096f36da85aec97cd94a96de880fd8a0728617b580e9
---

# Prova de contexto

## Fontes incorporadas

| entidade | path | resolved_path | origin | origin_state | manifest_sha256 | encoding | raw_sha256 | raw_bytes | frozen_sha256 | frozen_bytes | ultimo_commit | data_ultimo_commit |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | research/governanca/papeis/agente-cientifico.md | research |  | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | utf-8 | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | 29491 | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | 29491 | 4be3a26f | 2026-09-15 |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | research/migracao/propriedade.md | research |  | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | utf-8 | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | 196083 | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | 196083 | cbb821fd | 2026-09-06 |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | research/ferramentas/tarefas.js | research |  | c5e9933edffaeedf8b2544732f9abadb97cc6dbaa709bcce7670e9d055d43cf4 | utf-8 | c5e9933edffaeedf8b2544732f9abadb97cc6dbaa709bcce7670e9d055d43cf4 | 103143 | c5e9933edffaeedf8b2544732f9abadb97cc6dbaa709bcce7670e9d055d43cf4 | 103143 | 8bf71d0d | 2026-09-24 |
| research.testes.operacao | research/testes/operacao.test.js | research/testes/operacao.test.js | research |  | 20f5788918e062150d0026a3312f25cb29d66685aeab3c2de3a2be1c0a2f30ba | utf-8 | 20f5788918e062150d0026a3312f25cb29d66685aeab3c2de3a2be1c0a2f30ba | 405525 | 20f5788918e062150d0026a3312f25cb29d66685aeab3c2de3a2be1c0a2f30ba | 405525 | f4effb8c | 2026-09-24 |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | research/ferramentas/catraca-normativa.js | research |  | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | utf-8 | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | 31900 | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | 31900 | ff362471 | 2026-09-09 |
| OP-721 | research/oportunidades/OP-721-bloqueada-e-cancelada-ficam-fora-de-exigem-ator-de-qualquer-.md | research/oportunidades/OP-721-bloqueada-e-cancelada-ficam-fora-de-exigem-ator-de-qualquer-.md | research |  | 4301934e82bf82f3b03451a6f0ff34074c52526f184b4a8314e16ba38e1041ab | utf-8 | 4301934e82bf82f3b03451a6f0ff34074c52526f184b4a8314e16ba38e1041ab | 4431 | 4301934e82bf82f3b03451a6f0ff34074c52526f184b4a8314e16ba38e1041ab | 4431 | 9eae6d41 | 2026-09-24 |
| OP-639 | research/oportunidades/OP-639-em-revisao-falhou-fecha-terminal-com-quorum-de-um-medido-por.md | research/oportunidades/OP-639-em-revisao-falhou-fecha-terminal-com-quorum-de-um-medido-por.md | research |  | a4b7a0061cb885a35437de37625976134f84f2c38f2e88bf197b246a0cad1e38 | utf-8 | a4b7a0061cb885a35437de37625976134f84f2c38f2e88bf197b246a0cad1e38 | 4917 | a4b7a0061cb885a35437de37625976134f84f2c38f2e88bf197b246a0cad1e38 | 4917 | 9eae6d41 | 2026-09-24 |

## Contabilidade do teto

| componente | bytes |
|---|---|
| tarefa.md | 2674 |
| papel congelado | 29491 |
| manifesto de montagem | 8246 |
| instrucoes | 1493 |
| fontes congeladas | 775490 |
| totalBytes comparado ao teto | 817394 |

## Exclusoes

| caminho | motivo |
|---|---|
| contexto normativo automatico e fontes cientificas nao pertinentes a T-200 | excluidos porque a tarefa e um conserto de fluxo em tarefas.js e o teto do bundle exige focar codigo, testes, duas OPs e catraca |
| research/ferramentas/metadata.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/lease.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/papeis.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/propor.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/montar-contexto.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/revisao-critica.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/despertar.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/planejar.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/evidencia.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| lib/legado.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/historico.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/labs.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/retrospectiva.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/preparar-linhagem.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/validar.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/portao-precedencia.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/extrair-declaracao-js.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/propriedade.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/recertificar.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/oportunidades.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/projetar.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/zeladoria.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| research/ferramentas/painel/quadro.js | dependencia de runtime/teste omitida pelo teto; execucao usa o repositorio no ambiente de teste, nao integra conclusao documental |
| package.json | propriedade nao resolvida |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| package-json | entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/: package.json |

Total comparado ao teto (`totalBytes`): 817394. Limite: 1000000.
