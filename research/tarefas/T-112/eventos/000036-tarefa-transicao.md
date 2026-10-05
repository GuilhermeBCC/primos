---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-05T21:14:23.172Z
atualizado_em: 2026-10-05T21:14:23.172Z
id: cc896388-2ff0-4e41-8ff8-9972e8078b8c
evento_id: cc896388-2ff0-4e41-8ff8-9972e8078b8c
tarefa_id: T-112
sequencia: 36
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-05T21:14:23.172Z
hash_anterior: 3182c16958630d72a10b165d69efb0269f093f5fa863896ba40d254aebd853c1
hash: c88948dd0eab5b6dab0ee12709922876f00b7a7df7036a78421ee38b7fe7afd1
estado_anterior: executando
estado_destino: resultado_entregue
motivo: Reentrega r5 de RES-T-112 (agente-4), nova secao 17 (errata datada). (a) As afirmacoes de ausencia das secoes 2.2 (linha 210 da r4) e 10 item 3 (linha 643) foram reescritas com escopo 'nesta entrega', citadas textualmente na errata; o contraexemplo RES-T-105 medicao.txt secoes 5.4/5.5 esta nomeado; no mesmo paragrafo foram alcancados RC-T-112-r2 achado 4 (GT3 pina razao) e RC-T-112 achado 5 (piso de arredondamento); secoes 8 e 16 receberam notas datadas. (b) Faixa congelada DECLARADA, nao restaurada: r4 0faf90fd, r5 17a410f2 (unica linha alterada: 10, atualizado_em), faixa sem atualizado_em e1ba441d identica em r1..r5. (c) outbox/codigo/errata-r5.js (13.417 B LF, sha256 17ebca79...2418; module.exports + require.main): varredura de 13 alternativas de vocabulario de ausencia no arquivo inteiro, bijecao ocorrencia<->tabela de disposicao (63 ocorrencias, 63 linhas), controles positivos nas linhas 210/643 da copia r4 e nas citacoes da secao 17; CONFERENCIAS 14 de 14. Veredito intocado: invariancia-forma.js contra o bundle novo da 4 digests bate, ground truth passou, [7,5,6,4,3,2,1] vs [5,4,1,2,7,6,3], dispara false. Declarado: errata-r3.js cai para 8/9 contra o bundle novo porque os pareceres congelados citam 0,020 (errata-r5 etapa 3 confere que sao so citacoes). Uma proposta nova de oportunidade em propostas.md. npm run research:preflight PASSOU.
ator: agente-4
outbox_codigo_sha256: errata-r2.js=658e019547e79f95549d5d026d29387843b2c4b4a2e014848296ed13125570b5;errata-r3.js=77d76ca54ff2310d9a2d3922205ef332e7e9a5e89bb383099f86d9c874f409e9;errata-r4.js=821f12d1f8a8877e8f8f5d1b5a35b0749c842d1373a22af6d61375531d265cd5;errata-r5.js=17ebca797555ea831fddad4b3f0752dbf42db961ca6e1e87f45c739c17be2418;invariancia-forma.js=6e374f2e432b760933e690a4d742be4bdf98a18d2a5055e56e0ea1c595d222ad
---

# Evento 000036 — tarefa.transicao

## Motivo

Reentrega r5 de RES-T-112 (agente-4), nova secao 17 (errata datada). (a) As afirmacoes de ausencia das secoes 2.2 (linha 210 da r4) e 10 item 3 (linha 643) foram reescritas com escopo 'nesta entrega', citadas textualmente na errata; o contraexemplo RES-T-105 medicao.txt secoes 5.4/5.5 esta nomeado; no mesmo paragrafo foram alcancados RC-T-112-r2 achado 4 (GT3 pina razao) e RC-T-112 achado 5 (piso de arredondamento); secoes 8 e 16 receberam notas datadas. (b) Faixa congelada DECLARADA, nao restaurada: r4 0faf90fd, r5 17a410f2 (unica linha alterada: 10, atualizado_em), faixa sem atualizado_em e1ba441d identica em r1..r5. (c) outbox/codigo/errata-r5.js (13.417 B LF, sha256 17ebca79...2418; module.exports + require.main): varredura de 13 alternativas de vocabulario de ausencia no arquivo inteiro, bijecao ocorrencia<->tabela de disposicao (63 ocorrencias, 63 linhas), controles positivos nas linhas 210/643 da copia r4 e nas citacoes da secao 17; CONFERENCIAS 14 de 14. Veredito intocado: invariancia-forma.js contra o bundle novo da 4 digests bate, ground truth passou, [7,5,6,4,3,2,1] vs [5,4,1,2,7,6,3], dispara false. Declarado: errata-r3.js cai para 8/9 contra o bundle novo porque os pareceres congelados citam 0,020 (errata-r5 etapa 3 confere que sao so citacoes). Uma proposta nova de oportunidade em propostas.md. npm run research:preflight PASSOU.
