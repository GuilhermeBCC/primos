---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-12-08T20:28:12.422Z
atualizado_em: 2026-12-08T20:28:12.422Z
id: 269db6c0-01ae-4fb0-8fa6-c73f0d976332
evento_id: 269db6c0-01ae-4fb0-8fa6-c73f0d976332
tarefa_id: T-326
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-12-08T20:28:12.422Z
hash_anterior: null
hash: baa5bebea5a338aa09d6c9e593d7fc9be9b1f7660e5cb8032090c13763017fe3
titulo: ligar a prova formal em Lean a condicao 1 da barra: campo verificacao_formal no dossie e conferencia em validar.js que le lean/verificacao.json (ok:true, sem sorryAx, digesto do .lean)
papel: agente-cientifico
oportunidade: OP-1074
classe: plataforma
prioridade: 2
criterio_de_morte: A tarefa falha se ocorrer qualquer uma destas, medida por fixtures reproduziveis por comando (node --test no arquivo de teste novo; gatilho observavel apenas, a interpretacao causal fica na leitura da entrega): (1) a conferencia nova de validar.js aceitar, sem erro novo, dossie cujo teorema conste em verificacao.json com ok:false ou com sorryAx na lista de axiomas; (2) aceitar dossie cujo .lean foi alterado depois de gravado o digesto em verificacao.json (um byte basta); (3) aceitar dossie cujo teorema esteja ausente de lean/registro.json ou de lean/verificacao.json; (4) validar.js passar a invocar lake, lean ou qualquer processo filho, ou falhar quando o PATH nao tem lake; (5) a fixture positiva (ok:true, digesto igual ao do arquivo em disco) for recusada, ou algum teste de braco negativo nao for visto vermelho antes do conserto (teste que nao falha antes nao prova nada); (6) a arvore real ganhar erro novo em node research/ferramentas/validar.js depois do patch, ou conferirCatraca reprovar alguma ancora ou corpo guardado.
objetivo_sha256: 4760e77d4dceb10a69e353da98dba397fa3a58e2d9e05d8c5f09b494c1b608f7
instrucoes_sha256: 663e99ec70ed7a207f3ea8051b492bf28a57fa8308b94b0591f48758d300a168
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
