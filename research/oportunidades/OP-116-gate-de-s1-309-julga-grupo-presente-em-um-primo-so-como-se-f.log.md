---
id: research.historico.oportunidades-op-116-gate-de-s1-309-julga-grupo-presente-em-um-primo-so-como-se-f
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-116-gate-de-s1-309-julga-grupo-presente-em-um-primo-so-como-se-f.md
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# Histórico — OP-116-gate-de-s1-309-julga-grupo-presente-em-um-primo-so-como-se-f.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-16 | sistema | T-050 | criacao | achado em T-050: gate de S1-309 julga grupo presente em um primo so como se fosse gate completo | 7867ca7c9bc1 |
| 2 | 2026-08-16 | arquiteto | manual | correcao | corpo preenchido por agente-1 (revisor-critico de T-050): defeito encaminhado de outbox/propostas.md; classe conclusao-alem-da-amostra e rota para montador-contexto declaradas na criacao | de266540ccaf |
| 3 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Passa nas seis perguntas mas a fila de tarefas esta no teto (22/12); recomendo reabrir quando houver vaga. | ac9bf86df9d4 |
| 4 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Defeito ja consertado nos artefatos vivos que sucedem o gate S1-309: research/tarefas/T-050/outbox/codigo/gate_graus_caudas_s1_311.py grava as colunas primos_presentes e quatro_primos em gate_graus_caudas_s1_311.csv (ex.: linha T_9,individual,n=0 sai com primos_presentes=1, quatro_primos=False mesmo com status_gate=FECHA) e resultado.md secao 8 documenta o achado por extenso; research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js cita OP-116 no comentario da linha 203 e grava primos_presentes/status_incompleto em gate_orbitas_s1_311.csv. O CSV legado mapa_estratos_nao_globais_s1_309.csv permanece intocado como ground truth congelado, corretamente -- a correcao foi aplicada nos sucessores que o consomem, nao editada no historico. | 1621f3242bc4 |
| 5 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | 374e51bab434 |
