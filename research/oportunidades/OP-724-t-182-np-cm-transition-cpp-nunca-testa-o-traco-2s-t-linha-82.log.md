---
id: research.historico.oportunidades-op-724-t-182-np-cm-transition-cpp-nunca-testa-o-traco-2s-t-linha-82
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-724-t-182-np-cm-transition-cpp-nunca-testa-o-traco-2s-t-linha-82.md
criado_em: 2026-09-10
atualizado_em: 2026-09-10
---

# Histórico — OP-724-t-182-np-cm-transition-cpp-nunca-testa-o-traco-2s-t-linha-82.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-10 | sistema | RC-T-175-r3 (sub-agente-1-al, revisor-critico) | criacao | achado em RC-T-175-r3 (sub-agente-1-al, revisor-critico): T-182: np_cm_transition.cpp nunca testa o traco -(2s+t) (linha 82) e devolve a_p = 0 em 55314 dos 332193 primos split ate 1e7; a porta fiel reproduz a saida de 15/mai celula a celula, entao reexecutar o fonte como esta passa no criterio de morte de T-182 reproduzindo o defeito | 2cbca6fae267 |
| 2 | 2026-09-10 | revisor-critico | RC-T-175-r3 (sub-agente-1-al) | extensao | corpo preenchido por sub-agente-1-al com a leitura do fonte de 5138c47a: linha 82 pula sempre o candidato -(2s+t) e grava N_p = p+1 em 55314 dos 332193 primos split ate 1e7; porta fiel reproduz as doze celulas da Fase 3, a Fase 4 e a Fase 5 da saida de 15/mai; consequencia para o criterio de morte de T-182, conserto de uma condicao, criterio de morte e busca de duplicata (OP-720 pergunta, esta responde) | f75886eba144 |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador: diagnostico da linha 82 de np_cm_transition.cpp; entra no julgamento de merito de T-182 em execucao; absorve OP-720 | d7d78faf82b6 |
| 4 | 2026-09-24 | planejador | triagem por planejador-g1, ordem do dono 2026-09-24 | reclassificacao | triada por planejador-g1; nota: medida por T-182 outbox/resultado.md secao 4.3 (linha 82 confirmada, 55314 zeros, segundo defeito achado); encerramento formal e do integrador | 01d06301c88c |
| 5 | 2026-12-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-182/outbox/resultado.md — revisor-integrador-enc-1210-C: mesma execucao de exato_e_kcrit (LIM 1e7) imprime 'SPLIT p>7: 332193; (O)!=(X): 55319, dos quais (O) devolveu N_p=p+1: 55314; (F)!=(X): 5', reproduzindo a secao 4.3 de T-182: linha 82 pula c[1]=-(2s+t) (55314 zeros) e com a linha consertada ainda erram 5 primos (segundo defeito, clausula 2 do criterio da OP, que a propria OP antecipa como resultado 'ha um segundo defeito'). Diagnostico respondido. Artefato produzido por sub-agente-3-u/agente-3 (T-182); encerrador distinto. | d62f6f1c34a4 |
