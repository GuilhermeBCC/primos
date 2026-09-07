---
id: research.historico.oportunidades-op-003-duas-causas-distintas-para-o-mesmo-sobreajuste-de-w3
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-003-duas-causas-distintas-para-o-mesmo-sobreajuste-de-w3.md
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Histórico — OP-003-duas-causas-distintas-para-o-mesmo-sobreajuste-de-w3.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-05 | arquiteto | inventario de migracao, 05/ago | criacao | dois documentos atribuem causas nao equivalentes ao mesmo sobreajuste, violando a regra de uma causa por retratacao | 36f6c58294ad |
| 2 | 2026-08-10 | arquiteto | correcao de datas, 10/ago | correcao | data corrigida de 2026-08-05 para 2026-08-10: os artefatos foram datados pela ultima atividade do loop legado em vez do relogio, e o gerador de claims expos a divergencia ao gravar a data real | 41407a085ad6 |
| 3 | 2026-08-11 | arquiteto | decisao das oportunidades abertas, por delegacao do dono | correcao | decisao registrada e estado atualizado; encaminhamento para tarefa ou encerramento por conserto estrutural | c110e598c9c2 |
| 4 | 2026-09-07 | revisor-integrador | oportunidades.js sem-desfecho | reclassificacao | T-012 chegou a 'concluida' sem resolver OP-003: rodou as validacoes cruzadas que ja existiam no lab e refutou a causa (a), saturacao estatistica, medindo residuo maximo de teste 207,8 com UMA feature e 783,2 com 12, contra limiar 10,0 declarado pelos proprios scripts. Nao resolve o enunciado porque ele afirma que dois documentos atribuem causas materialmente diferentes ao mesmo fato, e T-012 nao editou nenhum dos dois — a entrega e medicao, e REVISAO-T008-T015 secao 6 registra que nenhuma das oito alterou o legado. Continua de pe, conferido por mim em 2026-09-07: fontes-legadas/labs/sato_tate_vertical_cliques/DOSSIE_C6.md linhas 39-40 ainda atribui o sobreajuste a 34 features para 34 pontos e a algebra linear, e w3_langlands/hipoteses/H-002_genus2_a1_sum_governs_W3.md linhas 39-47 ainda atribui a erro de grau polinomial mais espaco de Hecke multidimensional; e REVISAO-T008-T015 acrescentou a lacuna de que nao existe script de 34 features no lab, logo a condicao acusada pelo DOSSIE nunca foi rodada. | 6076b502202b |
