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
| 4 | 2026-09-10 | agente-cientifico | T-175 (devolucao do evento 16, RC-T-175-r2) | correcao | a secao listava como apoiado o excesso 1.40/0.60 da saida, e #E(F_p) exato nos mesmos 664579 primos da 1.485/0.513 com f_pred 1/(q-1), sem nenhum q ate 199 com as fracoes 0.2246/0.1629 de k=1: o apoio passa a ser so o sinal, pela conta exata e nao pela saida; o zero de k=5 nao-ressonante deixa de ser contagem de Poisson e passa a zero exato (q nao-ressonante so divide N_p de primo split com q^2, acima de Hasse para k>=4; candidatos inertes 3741869 e 7483739 compostos; k=4 da 25); o par 5/4 x 4/3 passa a diferenca de definicao legivel na tabela da Fase 3; o inventario ganha a inconsistencia com a curva. Estado, tipo, rigor e legado_* intocados; conta exata conferida por rota independente em research/tarefas/T-175/outbox/codigo/conferir-rc-t-175-r2.js | b62b1b4ca1ac |
| 5 | 2026-10-10 | revisor-integrador | T-227 (OP-877, RC-T-227, RC-T-227-r2); aplicado por integrador-T227-s2 | extensao | a celula do legado (REGISTRY:116) cita a Frente C como K_crit ~ 0.43 pi(B)^2 sem faixa, e a saida np_cm a extrapola para B=5000; os dados da Frente C vao ate B=97 (LOG_PESQUISA l.5), os 10 pares do draft no bundle de T-227 dao razao nao constante e a origem do 0,43 nao foi reconstruida; corpo de Iwaniec 1978 nao lido e openai/math 021 (se correto) torna K_crit/pi(B)^2 -> 0; secao nova registra a leitura como ajuste em faixa finita e as duas leituras de 021; claim C-020, estado, tipo, rigor e legado_* intocados | 4e2b9fa8ba33 |
| 6 | 2026-10-13 | revisor-integrador | T-244 (OP-903, RC-T-244) | extensao | a nota de T-227 deste dossie diz que o corpo de Iwaniec 1978 nao foi lido; T-240 leu o corpo (1978 texto completo OCR; 1971 pp. 1-3 e 28-30) e a atribuicao de 021a se confirma (log^2); acrescimo | 9e336de267f3 |
