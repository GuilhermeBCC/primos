---
id: research.historico.governanca-dec-006-oportunidade-sem-desfecho-ganha-estado-proprio
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.md
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Histórico — DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07 | arquiteto | decisao do dono sobre a pergunta 7.1 do dossie de T-167 (research/tarefas/T-167/outbox/resultado.md), oportunidade de origem OP-651 | criacao | a maquina de estados da oportunidade nao tem saida de `em_tarefa`, e nenhum dos cinco estados existentes serve para tarefa que terminou sem resolver: `encerrada` exige apontar o artefato resolvedor (schema linha 47) e nada resolveu, `aceita` e `aberta` devolvem a OP a fila do planejador cuja guarda de duplicata e cega em 29 de 29; sem estado novo registrado como norma, os 25 documentos orfaos continuam mentindo `em_tarefa` para a triagem seguinte | fadd3a150060 |
| 2 | 2026-11-27 | revisor-integrador | T-309 | extensao | T-309 (Z-109 parte b): nota datada de 2026-11-27 no fim da secao 6 registra a decisao do dono de ligar OP a tarefa em tarefas.js create --oportunidade, autorizada so para este ato; gancho de saida (6d) e faixa falhou/cancelada (6b) seguem abertos. Instalada pelo integrador a partir do diff de T-309; a frase de 2026-09-07 nao foi reescrita | e2f049cabcac |
| 3 | 2026-11-28 | agente-cientifico | T-311 (OP-670) | extensao | T-311: nota datada de 2026-11-28 depois da nota de 2026-11-27, no precedente dela, apontando DEC-009 secao 4 e a regra nova de oportunidades.md secao 5 para a faixa falhou/cancelada de 6b. O paragrafo de 2026-09-07 fica intacto. Resolve a parte 2 de Z-111 para este texto. | a830c20a773b |
| 4 | 2026-11-28 | agente-cientifico | T-311 (OP-670) | correcao | T-311: correcao de numero. A entrada anterior e o texto diziam que a guarda de duplicata de planejar.triar achava 0 de 66 pares OP->tarefa; a medicao saiu de um script de shell em que a barra de uma expressao regular colapsou, e foi refeita chamando planejar.triar de verdade: dispara em 33 de 66 pares (30 apontando a tarefa certa) e em nenhum dos quatro casos presos; tarefasVinculadasA acha tarefa para 0 de 67 OPs. O texto foi trocado; a conclusao de que aceita e aberta nao fecham o laco para os presos sobrevive. | 534735a8f363 |
