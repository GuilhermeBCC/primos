---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-07T12:21:46.559Z
atualizado_em: 2026-09-07T12:21:46.559Z
id: 99a462e2-20ef-4d42-bff0-d5896e6a1327
evento_id: 99a462e2-20ef-4d42-bff0-d5896e6a1327
tarefa_id: T-112
sequencia: 7
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-07T12:21:46.559Z
hash_anterior: 7a1426148b0292954444dc5970794bced56eb57429840bf915559550cfef4176
hash: a368ccf0c5bb325f8ffcde68f994abfeeb592a3cc330ec8ae4490306d23e4d6a
estado_anterior: montando_contexto
estado_destino: contexto_pronto
motivo: bundle congelado por digest: 12 fontes, 404.410 B de 1.000.000. A montagem de 26/ago parou porque replay.js (T-106, bloqueada) e estatistica.js (T-107, em_revisao) eram irresoluveis; OP-448 caiu e os dois entram hoje — estatistica.js normalmente (T-107 concluida) e replay.js com origem_estado=bloqueada declarado. A fonte que replay.js le (research/tarefas/*/eventos/, 1.788 arquivos, 3.434.298 B) e 3,4x o teto: congelei no lugar a projecao (at, estado_destino) truncada em T_MAX=2026-08-24T12:00:00Z, 101 tarefas e 836 eventos, sha256 9366cc84dbbc62100, com receita de regeneracao publicada; fidelidade medida por execucao, saida de vazaoAsOf identica byte a byte nos cinco instantes da grade primaria (0 divergencias de 5). Integridade da fonte conferida antes de congelar: o replay as-of reproduz hoje, 13 dias depois, as 70 celulas de n e media_recente_horas de varredura_w.txt e os cinco estados de gargalo (70/70), e replay.js, varredura_w.txt e RES-T-106 tem digest identico ao pino de 2026-08-26. Usabilidade conferida pelo bundle fechado: o replay.js congelado e require-avel sozinho (o unico require relativo e preguicoso, dentro de carregarCadeias) e reproduz o GT1 70/70 lendo so o bloco de instrucoes.md. Portao de precedencia: 22 consultas, 2 controles positivos, 7 hits todos em dispersao/disp_min (C-030, C-032 confirmados e C-034/R-08 retratado), objeto distinto. Conflitos registrados e nao resolvidos por mim: RC-T-107 esta maior e ABERTA contra a fonte da ordenacao de referencia, e o achado 1 dela alcanca a grade desta tarefa porque a troca de forma nao muda m; e o motivo de tarefa.md envelheceu — RC-T-072 esta resolvida por ROTEAMENTO com o achado 1 declarado vivo, OP-373 esta encerrada por conserto documental, e quem carrega o achado hoje e OP-371 (aceita). Nao computei mediana_recente_horas nem Q em nenhum ponto da etapa 0.
ator: agente-1
---

# Evento 000007 — tarefa.transicao

## Motivo

bundle congelado por digest: 12 fontes, 404.410 B de 1.000.000. A montagem de 26/ago parou porque replay.js (T-106, bloqueada) e estatistica.js (T-107, em_revisao) eram irresoluveis; OP-448 caiu e os dois entram hoje — estatistica.js normalmente (T-107 concluida) e replay.js com origem_estado=bloqueada declarado. A fonte que replay.js le (research/tarefas/*/eventos/, 1.788 arquivos, 3.434.298 B) e 3,4x o teto: congelei no lugar a projecao (at, estado_destino) truncada em T_MAX=2026-08-24T12:00:00Z, 101 tarefas e 836 eventos, sha256 9366cc84dbbc62100, com receita de regeneracao publicada; fidelidade medida por execucao, saida de vazaoAsOf identica byte a byte nos cinco instantes da grade primaria (0 divergencias de 5). Integridade da fonte conferida antes de congelar: o replay as-of reproduz hoje, 13 dias depois, as 70 celulas de n e media_recente_horas de varredura_w.txt e os cinco estados de gargalo (70/70), e replay.js, varredura_w.txt e RES-T-106 tem digest identico ao pino de 2026-08-26. Usabilidade conferida pelo bundle fechado: o replay.js congelado e require-avel sozinho (o unico require relativo e preguicoso, dentro de carregarCadeias) e reproduz o GT1 70/70 lendo so o bloco de instrucoes.md. Portao de precedencia: 22 consultas, 2 controles positivos, 7 hits todos em dispersao/disp_min (C-030, C-032 confirmados e C-034/R-08 retratado), objeto distinto. Conflitos registrados e nao resolvidos por mim: RC-T-107 esta maior e ABERTA contra a fonte da ordenacao de referencia, e o achado 1 dela alcanca a grade desta tarefa porque a troca de forma nao muda m; e o motivo de tarefa.md envelheceu — RC-T-072 esta resolvida por ROTEAMENTO com o achado 1 declarado vivo, OP-373 esta encerrada por conserto documental, e quem carrega o achado hoje e OP-371 (aceita). Nao computei mediana_recente_horas nem Q em nenhum ponto da etapa 0.
