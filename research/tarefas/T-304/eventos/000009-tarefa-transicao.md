---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-11-27T17:07:33.028Z
atualizado_em: 2026-11-27T17:07:33.028Z
id: b9ee9799-8434-433e-825b-e641cc6be6bf
evento_id: b9ee9799-8434-433e-825b-e641cc6be6bf
tarefa_id: T-304
sequencia: 9
tipo_evento: tarefa.transicao
ocorrido_em: 2026-11-27T17:07:33.028Z
hash_anterior: 7fc29868c53c7d2c48b86e12438647a355afffffede90419dffa3e1b1c6b48f0
hash: 214fdb032aa52e46a40681c0a88a2ab7c0d70ac93aed812f812ae45465cf9e6c
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: return_for_formal_fix. Coordenadas sao da outbox (tabelas/*.diff.txt, copia congelada), nao do vivo. (1) MAIOR, RC-T-304 ach.1: tabelas/guardas-superficie.diff.txt linha 41 usa doParecer.some(...), e a justificativa 'o id se repete entre rodadas' (tabelas/claim-nativo.diff.txt linha 25; resultado.md linha 38) e refutada por git grep -h -E '^id: RC-' -- research/revisoes ':!*.log.md' | sort | uniq -d | wc -l = 0 de 382 ids. Ataque B3 (dois pareceres de mesmo id, um de crit-b e outro do executor) passa com 0 achados, escopo menor que a letra do item 1 da tarefa. Trocar some por every (todo parecer de mesmo id e alvo_entidade tem ator igual a ator_critico), inverter o teste de tabelas/claims-nativos.test.diff.txt linha 35 ('dois pareceres de mesmo id ... passam') para reprova, tirar 'basta um' e a frase do id repetido de claim-nativo.diff.txt, evidencia.schema.diff.txt e resultado.md. (2) MENOR, ach.2: a conferencia de presenca em guardas-superficie.diff.txt (CAMPOS_NATIVOS, !meta[campo]) aceita campo vazio, pois parseYamlSubset devolve {} (truthy); exigir typeof string e trim diferente de vazio nos 8 campos, com teste de ator_executor vazio (B14). (4) MENOR, ach.4: renderizarNativos da espinha nao escapa pipe nas celulas; escapar | e colapsar espacos, tratar objeto ou lista como traco, com teste de valor com pipe. (5) MENOR, ach.5: tabelas/claims-nativos.test.diff.txt linha 71 faz require(process.env.ESPINHA || ...); usar so o require relativo, e se o ensaio precisar do gancho, ele o resolve pela copia. (3) ach.3 (ator por String crua, lista e caixa) NAO e exigido: nao e trivial sem decidir norma de normalizacao; declarar o limite em claim-nativo.md ou deixar como oportunidade (junto com 2 e 4, mesmo defeito de fundo: campo lido como string sem validar tipo). Sugestao nao vinculante: medir de novo antes de aplicar. Reentrega: refazer npm test e ensaio, atualizar os sha256 declarados em resultado.md, e manter C-113 e validar.js intactos. Nada instalado nesta rodada; OP-1008, OP-1006, Z-105, Z-106 e OP-1005 seguem abertas ate a reentrega ser aceita.
ator: integrador-t304
outbox_sha256: d28523ca8253abe8ff6bf81b9ca955486e706fefddc8030eadf1ee8a8c75d938
outbox_markdown_sha256: propostas.md=3d91ec696064fc858c7abc9cf07d308b25a2f98def37d5da79881bfca75676be;resultado.md=f7fbb2f641aa67c228820ee19cba81d26e060cd98230f8d0fea2720974731f89
outbox_codigo_sha256: ensaio-t304.js=2e73b59f71d16e5caf68b4276e425aa89d207895f61f24598baa0ad40fc54db5;medir-espinha-t304.js=4cfe51da128286f56b60ac69516d1388a50fec5d6861b750760c47fc49f1bdde
---

# Evento 000009 — tarefa.transicao

## Motivo

return_for_formal_fix. Coordenadas sao da outbox (tabelas/*.diff.txt, copia congelada), nao do vivo. (1) MAIOR, RC-T-304 ach.1: tabelas/guardas-superficie.diff.txt linha 41 usa doParecer.some(...), e a justificativa 'o id se repete entre rodadas' (tabelas/claim-nativo.diff.txt linha 25; resultado.md linha 38) e refutada por git grep -h -E '^id: RC-' -- research/revisoes ':!*.log.md' | sort | uniq -d | wc -l = 0 de 382 ids. Ataque B3 (dois pareceres de mesmo id, um de crit-b e outro do executor) passa com 0 achados, escopo menor que a letra do item 1 da tarefa. Trocar some por every (todo parecer de mesmo id e alvo_entidade tem ator igual a ator_critico), inverter o teste de tabelas/claims-nativos.test.diff.txt linha 35 ('dois pareceres de mesmo id ... passam') para reprova, tirar 'basta um' e a frase do id repetido de claim-nativo.diff.txt, evidencia.schema.diff.txt e resultado.md. (2) MENOR, ach.2: a conferencia de presenca em guardas-superficie.diff.txt (CAMPOS_NATIVOS, !meta[campo]) aceita campo vazio, pois parseYamlSubset devolve {} (truthy); exigir typeof string e trim diferente de vazio nos 8 campos, com teste de ator_executor vazio (B14). (4) MENOR, ach.4: renderizarNativos da espinha nao escapa pipe nas celulas; escapar | e colapsar espacos, tratar objeto ou lista como traco, com teste de valor com pipe. (5) MENOR, ach.5: tabelas/claims-nativos.test.diff.txt linha 71 faz require(process.env.ESPINHA || ...); usar so o require relativo, e se o ensaio precisar do gancho, ele o resolve pela copia. (3) ach.3 (ator por String crua, lista e caixa) NAO e exigido: nao e trivial sem decidir norma de normalizacao; declarar o limite em claim-nativo.md ou deixar como oportunidade (junto com 2 e 4, mesmo defeito de fundo: campo lido como string sem validar tipo). Sugestao nao vinculante: medir de novo antes de aplicar. Reentrega: refazer npm test e ensaio, atualizar os sha256 declarados em resultado.md, e manter C-113 e validar.js intactos. Nada instalado nesta rodada; OP-1008, OP-1006, Z-105, Z-106 e OP-1005 seguem abertas ate a reentrega ser aceita.
