---
id: research.historico.zeladoria-z-008-o-preflight-passou-com-4158-documentos-as-18-16z-e-falha-com
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-008-o-preflight-passou-com-4158-documentos-as-18-16z-e-falha-com.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Histórico — Z-008-o-preflight-passou-com-4158-documentos-as-18-16z-e-falha-com.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | sistema | T-107, rodada de revisor-critico de agente-2 | criacao | achado em T-107, rodada de revisor-critico de agente-2: o preflight passou com 4158 documentos as 18:16Z e falha com 10 erros as 18:37Z: research/ferramentas/harness/ e research/schemas/execucao.schema.md entraram sem research-meta, sem historico companheiro e com tipo_documento que validar.js nao conhece | 8f30fe172d72 |
| 2 | 2026-08-26 | revisor-critico | T-107 | correcao | o corpo do item nasce vazio no ato de criar e a fila de zeladoria nao e triavel sem 'O que esta errado' e 'O menor conserto': preenchi os dois com a saida literal dos dez erros de validar.js, a janela medida entre o preflight que passou as 18:16Z e o meu que falhou as 18:37Z, e a razao de promover em vez de resolver | ebb9bae678fa |
| 3 | 2026-08-26 | revisor-critico | T-107 | correcao | transcrever o wikilink quebrado de execucao.schema.md com os colchetes duplos fez validar.js acusar o mesmo erro NESTE arquivo, subindo o preflight de 10 para 11: citar wikilink quebrado dentro do item que o registra propaga o defeito, entao o caminho passa a ser citado sem colchetes e a armadilha fica escrita para quem for consertar | 858099e78ce7 |
| 4 | 2026-08-26 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-3: os dez erros de preflight ja nao existem no disco: PROVENIENCIA.md adotou o tipo existente 'operacao.manifesto_contexto' (a decisao de vocabulario que o item esperava, resolvida pela segunda opcao que ele mesmo nomeava), PROVENIENCIA.log.md e execucao.schema.log.md foram criados, research/projecoes/execucoes.md passou a existir e resolve o wikilink de execucao.schema.md:90, e os seis .py sairam do scan de research-meta por 'harness' entrar em listCodeFiles excluded com razao declarada no codigo (os bytes de solution_graph.py/independent_audit.py/atom_flow.py SAO o engine_sha256). Verificado agora por mim, nao consertado por mim: npm run research:preflight PASSOU com 4170 documentos as 18:48Z; conserto veio de fora desta rodada, entre 15:33 e 15:48 local, e esta no working tree ainda nao commitado (M validar.js, M PROVENIENCIA.md, ?? os dois novos). Nao promovi porque promover exigiria abrir OP para trabalho ja feito | cd144798a8e6 |
