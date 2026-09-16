---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-16T00:58:54.184Z
atualizado_em: 2026-09-16T00:58:54.184Z
id: dfef07c3-bb37-4044-9a3e-b6fbefa2a530
evento_id: dfef07c3-bb37-4044-9a3e-b6fbefa2a530
tarefa_id: T-161
sequencia: 7
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-16T00:58:54.184Z
hash_anterior: 93629fd7467e2c2b59ea4115c971c993dc6249552cf5c970a655dbb736490cd1
hash: 1b19337c04f0690cdf19929a9d0d09aaadf2a9e4d4a5a608001dff49c9213937
estado_anterior: executando
estado_destino: resultado_entregue
motivo: entregue outbox/resultado.md, outbox/codigo/despertar-corrigido.js (as duas mudancas do prototipo de T-159 reaplicadas sobre o despertar.js vivo, que evoluiu 167 linhas desde entao), medir-rodadas.js e reproducao-freio.js (evidencia). Suite 191/191 nas duas corridas (controle e corrigido); 40 rodadas sobre duas copias da fila real deram resultado nulo (0 reserva_recusada nesta fila hoje); reproducao controlada do cenario PROPOSTAS_PENDENTES de T-127 mostra o freio parando em ATORES_ANTES_DE_ESCALAR=2 e escalando a partir da 3a rodada; zero violacoes do criterio (c) em ~88 rodadas somadas. Nao instalado em research/ferramentas/despertar.js: fora do escopo do papel (nunca escreve fora da outbox).
ator: agente-2
---

# Evento 000007 — tarefa.transicao

## Motivo

entregue outbox/resultado.md, outbox/codigo/despertar-corrigido.js (as duas mudancas do prototipo de T-159 reaplicadas sobre o despertar.js vivo, que evoluiu 167 linhas desde entao), medir-rodadas.js e reproducao-freio.js (evidencia). Suite 191/191 nas duas corridas (controle e corrigido); 40 rodadas sobre duas copias da fila real deram resultado nulo (0 reserva_recusada nesta fila hoje); reproducao controlada do cenario PROPOSTAS_PENDENTES de T-127 mostra o freio parando em ATORES_ANTES_DE_ESCALAR=2 e escalando a partir da 3a rodada; zero violacoes do criterio (c) em ~88 rodadas somadas. Nao instalado em research/ferramentas/despertar.js: fora do escopo do papel (nunca escreve fora da outbox).
