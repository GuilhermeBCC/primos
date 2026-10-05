---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-05T02:23:01.692Z
atualizado_em: 2026-10-05T02:23:01.692Z
id: 42248f44-0faf-484f-83a1-480fa5978f7c
evento_id: 42248f44-0faf-484f-83a1-480fa5978f7c
tarefa_id: T-217
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-10-05T02:23:01.692Z
hash_anterior: null
hash: 85c38f7eadc8e442a739dbad7ee3a9fcd6eca55e47899bf35abb0df8b9bb10e3
titulo: OP-818: escrever em papel e no protocolo de oportunidades quem encerra oportunidade aceita fora da origem de tarefa (norma nivel 2)
papel: zelador
classe: plataforma
prioridade: 1
criterio_de_morte: a tarefa falha se (1) `grep -n -i "encerr" research/governanca/papeis/*.md research/governanca/PAPEIS.md research/governanca/protocolos/oportunidades.md`, rodado na etapa 0, achar texto vigente que ja atribua a um papel o encerramento de oportunidade `aceita` fora da origem de tarefa (o criterio de morte da OP-818: a lacuna era de leitura, e nada se escreve); (2) depois da edicao, aplicado o texto novo a cada uma de OP-276, OP-281, OP-313, OP-371, OP-810 e OP-817, ele nao designar EXATAMENTE UM papel com o ato de encerrar, ou permitir encerrar sem as tres provas exigidas abaixo (artefato que existe no repositorio, comando que reconfere o criterio da OP, e quem encerra distinto de quem produziu o artefato); (3) o diff tocar arquivo fora da lista autorizada, ou tocar AGENTS.md, research/governanca/protocolos/escalada-ao-dono.md ou DEC-009 (ancoras de nivel 3; se o conserto exigir isso, PARE e bloqueie: muda o quorum); (4) `node research/ferramentas/catraca-normativa.js` ou `npm run research:preflight` falharem onde passavam antes
objetivo_sha256: a37e118cde272982a6d05c1d39952585a7887e900edaf986520897de2039eefb
instrucoes_sha256: 8c3322dfbad28ad6dee533f6a68ad14dbb1ceff9dd4b22272f8e44bbdfc3cd82
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
