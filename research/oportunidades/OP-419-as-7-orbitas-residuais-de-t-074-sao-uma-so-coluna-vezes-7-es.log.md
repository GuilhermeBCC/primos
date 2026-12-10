---
id: research.historico.oportunidades-op-419-as-7-orbitas-residuais-de-t-074-sao-uma-so-coluna-vezes-7-es
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-419-as-7-orbitas-residuais-de-t-074-sao-uma-so-coluna-vezes-7-es.md
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# Histórico — OP-419-as-7-orbitas-residuais-de-t-074-sao-uma-so-coluna-vezes-7-es.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-25 | sistema | T-074 (persistencia de T_O, ordem do dono) | criacao | achado em T-074 (persistencia de T_O, ordem do dono): as 7 orbitas residuais de T-074 sao uma so coluna vezes 7 escalares (T_O = \|O\| . f(p), exato em 140 de 140 celulas), entao 'toda uma das 7' e 'nenhuma das 7' sao os dois unicos desfechos e o criterio de morte e exaustivo: a tarefa tem 1 caso de teste, nao 7 | 85f2c89c027e |
| 2 | 2026-08-25 | montador-contexto | T-074 (persistencia de T_O, ordem do dono) | correcao | corpo preenchido: identidade T_O = \|O\| . f(p) medida em 140 de 140 celulas, consequencia para o criterio de morte de T-074, e correcao da redacao de OP-372 | d560593dcb34 |
| 3 | 2026-09-01 | planejador | OP-419, triagem em 2026-09-01 | reclassificacao | bloqueada: decisao de escopo/reescopo de T-074 e explicitamente do diretor, nao conserto mecanico | cb93a0a5a420 |
| 4 | 2026-12-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-074/outbox/resultado.md — revisor-integrador-enc-1210-B: (a) script proprio sobre research/evidencias/dados/TO-7-orbitas-residuais.md (parse da tabela 7 orbitas x 20 primos) -> 'orbitas 7 celulas 140 divisiveis 140 violacoes 0': T_O % \|O\| == 0 em 140/140 e T_O/\|O\| identico entre as 7 orbitas em cada primo, entao o criterio de morte da OP (celula divergente) NAO disparou e o 2o braco (ajuste que cabe numa e nao noutra) e coerente com 0 de 28 predicoes nas 7 (evento 000016 de T-074). (b) grep -n 'OP-419' research/tarefas/T-074/outbox/resultado.md -> §3 'OP-419 recomputada, nao assumida: T_O = \|O\| . f(p) exato, 140 de 140' e, nas limitacoes, 'So ha uma coluna independente... Nenhum numero deve ser lido como 7 confirmacoes independentes': a leitura do resultado que a OP queria proteger (uma medicao, nao sete) esta na propria entrega. T-074 falhou pela 2a metade do criterio de morte, com conformidade reproduzida bit a bit por terceiro ator (evento 000019); T-074 esta terminal e nao e tarefa derivada desta OP (origem dela e OP-372). RESSALVA: o criterio de morte de T-074 nao foi reescrito (a OP o propunha como saida de escopo do diretor); a pergunta da OP (o criterio e exaustivo e a tarefa tem 1 caso) foi respondida e a consequencia de leitura aplicada, e nao ha tarefa viva a reescopar. Artefato produzido por agente-1 (executor de T-074); encerrador distinto. | 64080cf2e637 |
