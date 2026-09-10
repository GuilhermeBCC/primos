---
id: research.historico.evidencias-brain-c-020-evidencia
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/evidencias/brain/C-020/evidencia.md
criado_em: 2026-09-06
atualizado_em: 2026-09-10
---

# Histórico — evidencia.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-06 | revisor-integrador | migracao/prepare-claim C-020 | criacao | dossie preparado a partir do claim legado C-020, com classificacao explicita nos eixos canonicos | f35422230ce8 |
| 2 | 2026-09-10 | agente-cientifico | T-175 | reclassificacao | hipotese_experimental com confirmado_no_escopo exige R3 ou R4, e a evidencia (uma saida de 15/mai nunca reexecutada, com o fonte fora do repositorio desde 329f324e) nao passa de R2; estado_epistemico rebaixado a apoiado_parcialmente, tipo_enunciado e rigor mantidos, campos legado_* e secao Estado legado intocados; nova secao Classificacao nesta fase diz o que a saida apoia e o que nao apoia | 499e873550e2 |
| 3 | 2026-09-10 | agente-cientifico | T-175 (devolucao do evento 10, RC-T-175) | correcao | a entrada 2 listou como apoiado o Delta K_crit = 1, e os zeros que o definem tem explicacao aritmetica nao excluida (k=6 impossivel por Hasse para p ate 10^7; k=5 nao-ressonante com contagem esperada 0,47 a 0,91); o inventario de inconsistencias da saida dava 46 x 44 como nao resolvido quando 46 = pi(199) com 2 e 3, e omitia a contradicao da Formulacao Precisa com a linha k=1 da Fase 3; e o texto dizia que o fonte nao estava no repositorio quando ele esta no historico (5138c47a). Estado, tipo, rigor e legado_* intocados; numeros regeneraveis em research/tarefas/T-175/outbox/codigo/medir-rc-t-175.js | e4b78d49d832 |
