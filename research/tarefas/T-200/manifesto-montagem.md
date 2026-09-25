---
id: montagem:T-200:062a32c2-165c-49f7-99fe-83a8dc9792d9
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-24
atualizado_em: 2026-09-24
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-200
papel: agente-cientifico
tarefa_sha256: a4240a7a17528a0c85d9ee98997cb810fb2b023b3d2f09e327d401ca942e6d1c
tarefa_contrato_sha256: 8be91a35aadf1acd6c2f3fb24251c199664f38432ac58cfd03fd52a81f873982
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-200

## Instrucoes

Oportunidades de origem: research/oportunidades/OP-721-*.md e research/oportunidades/OP-639-*.md. Mesmo arquivo e mesma familia de defeito (transicao que fecha ou congela tarefa sem o ator que a separacao exige), por isso uma tarefa so. Entradas: research/ferramentas/tarefas.js (EXIGEM_ATOR, linha 814 por grep em 2026-09-24; bloco QUORUM_INSUFICIENTE, linha 932, que le `status === "concluida" || status === "devolvida"`), research/testes/operacao.test.js (testes OP-081 e OP-714, que protegem a saida `bloqueada` de ator barrado por separacao). Saidas: na outbox, a copia corrigida de tarefas.js e os testes novos, com a medicao antes/depois numa raiz temporaria. tarefas.js esta em ARQUIVOS_ANCORADOS de catraca-normativa.js: a instalacao passa pelo quorum de nivel 3. NAO fazer: nao mexer nas rotas de quorum de nivel 3 que sao objeto de T-196 (OP-701), viva; nao mudar NEXT (arestas do grafo); nao reescrever eventos historicos com `ator: null`. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). CRITERIO DE MORTE: ver campo. Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | fonte de codigo ou contrato do conserto |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | fonte de codigo ou contrato do conserto |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | c5e9933edffaeedf8b2544732f9abadb97cc6dbaa709bcce7670e9d055d43cf4 | fonte de codigo ou contrato do conserto |  |
| research.testes.operacao | research/testes/operacao.test.js | 20f5788918e062150d0026a3312f25cb29d66685aeab3c2de3a2be1c0a2f30ba | fonte de codigo ou contrato do conserto |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | fonte de codigo ou contrato do conserto |  |
| OP-721 | research/oportunidades/OP-721-bloqueada-e-cancelada-ficam-fora-de-exigem-ator-de-qualquer-.md | 4301934e82bf82f3b03451a6f0ff34074c52526f184b4a8314e16ba38e1041ab | fonte de codigo ou contrato do conserto |  |
| OP-639 | research/oportunidades/OP-639-em-revisao-falhou-fecha-terminal-com-quorum-de-um-medido-por.md | a4b7a0061cb885a35437de37625976134f84f2c38f2e88bf197b246a0cad1e38 | fonte de codigo ou contrato do conserto |  |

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

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
