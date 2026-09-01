---
id: research.historico.oportunidades-op-115-n-all-positive-de-c4-gamma-e-zera-em-4-dos-7-primos-medidos
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-115-n-all-positive-de-c4-gamma-e-zera-em-4-dos-7-primos-medidos.md
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# Histórico — OP-115-n-all-positive-de-c4-gamma-e-zera-em-4-dos-7-primos-medidos.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-16 | sistema | T-050 | criacao | achado em T-050: N_all_positive de c4(Gamma_e) zera em 4 dos 7 primos medidos | 51e323bdc51b |
| 2 | 2026-08-16 | arquiteto | manual | correcao | corpo preenchido por agente-1 (revisor-critico de T-050): oportunidade encaminhada de outbox/propostas.md, com a serie medida de N_all_positive nos sete primos e os controles que a separam de bug de implementacao | 04da313283e0 |
| 3 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Fila de tarefas no teto (22/12); fenomeno medido e reconferido, recomendo reabrir com vaga | c50ee17da8f4 |
| 4 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Criterio de morte exercido por medicao real, nao inventada. Estendi N_all_positive(p) para 26 primos p=1 mod4 de 13 a 277 (20 reaproveitados de research/tarefas/T-053/outbox/tabelas/hist_sinais_p*.csv, coluna mask=0/negs=0, ja conferidos contra forma fechada; 6 novos computados agora rodando o mesmo enumerador do T-050 -- research/tarefas/T-050/outbox/codigo/reenumera_counts_controle.cpp com a lista de primos trocada para {229,233,241,257,269,277}, g++ -O2, ~8m35s). Serie completa: zero em p=13,17,29,37,41,53,61,73,89,101 (10 primos, todos <=101); nao-zero em p=97,109,113,137,149,157,173,181,193,197,229,233,241,257,269,277 (16 primos, todos>=97, e nenhum zero a partir de p=109). Achado 1: nao e congruencia (mod4/8/16/32 misturam zero e nao-zero, confirmando o que a OP ja media) mas TAMBEM nao e 'ora zero ora nao' sem regra -- e um efeito de limiar: zero e finito e concentrado em p pequeno (ultima ocorrencia p=101), nao-zero para todo p testado a partir de 109 ate 277. Achado 2: todos os 16 valores nao-zero sao divisiveis por 24 (v/24 inteiro em todos, de 70 a 8890), estendendo de 3 para 16 pontos o padrao que a OP so tinha visto em 1680/1680/2520. Nenhuma das duas leituras do criterio de morte original (regra por congruencia ou by orbita explicando os multiplos de 24) foi encontrada, mas tambem nao e negativo limpo -- e um terceiro resultado, o limiar de finitude, que a formulacao binaria da OP nao previa. Registrado como medido e nao como teorema: nao provei que zero NUNCA mais ocorre para p maior, so que nao ocorreu em nenhum dos 26 primos testados. Dados brutos em scratchpad da sessao, reproduziveis pelo comando acima. | 258ab5e39b22 |
| 5 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | 9cfa880e4d38 |
