---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-06T06:56:20.023Z
atualizado_em: 2026-10-06T06:56:20.023Z
id: e638bc51-6a0a-42e6-9b9c-493223a2d16c
evento_id: e638bc51-6a0a-42e6-9b9c-493223a2d16c
tarefa_id: T-153
sequencia: 7
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-06T06:56:20.023Z
hash_anterior: 7840b3e0e61289d36aaefb6c397956ae0cd43386c02266bdae5193c249eebdfa
hash: 67f269eeb2bd04e3d7c222ff7e3d47a14fd164e3836403c5a7d23a106c427fcc
estado_anterior: bloqueada
estado_destino: contexto_pendente
motivo: diretor agente-2 reescopa T-153 (OP-741 aceita, causa conferida e consertavel por remontagem). Medido: grep -n 'Anexo' research/tarefas/T-150/outbox/propostas.md -> linha 124 (anexo existe, linhas 124-157); grep -rn 'redacao proposta para' research/tarefas/T-153/bundle | wc -l -> 0 (anexo ausente do bundle); grep '^| ' manifesto-montagem.md | grep -c AGENTS -> 0 e bundle/arquivos/AGENTS.md inexistente (o proprio alvo da clausula tambem falta). A REMONTAGEM precisa incluir: (1) research/tarefas/T-150/outbox/propostas.md (o anexo com a redacao pronta); (2) AGENTS.md (alvo, secao 2.10); (3) research/governanca/papeis/zelador.md secao 5 e research/ferramentas/catraca-normativa.js, porque desde DEC-009/DEC-010/T-176 AGENTS.md e norma de nivel 3 (tres linhagens + catraca) e a premissa 'norma e do dono' do texto da tarefa esta superada; (4) research/ferramentas/busca-literal.js (T-152 concluida), que o anexo cita como 'a ferramenta do fluxo'. A NOVA ENTREGA: outbox/resultado.md com a redacao final da clausula (partindo do anexo, sem reescreve-lo do zero; cada numero do anexo, ex. os 22 termos de T-120, com fonte por comando), a aplicacao do criterio de morte (varredura de Perron em paper_spectralsquarefree.tex secao 5 sob a norma nova) e a declaracao de que a escrita em AGENTS.md so ocorre na integracao com quorum de nivel 3 conferido pela catraca. Quem concluir a reentrega encerra OP-741.
ator: agente-2
---

# Evento 000007 — tarefa.transicao

## Motivo

diretor agente-2 reescopa T-153 (OP-741 aceita, causa conferida e consertavel por remontagem). Medido: grep -n 'Anexo' research/tarefas/T-150/outbox/propostas.md -> linha 124 (anexo existe, linhas 124-157); grep -rn 'redacao proposta para' research/tarefas/T-153/bundle | wc -l -> 0 (anexo ausente do bundle); grep '^| ' manifesto-montagem.md | grep -c AGENTS -> 0 e bundle/arquivos/AGENTS.md inexistente (o proprio alvo da clausula tambem falta). A REMONTAGEM precisa incluir: (1) research/tarefas/T-150/outbox/propostas.md (o anexo com a redacao pronta); (2) AGENTS.md (alvo, secao 2.10); (3) research/governanca/papeis/zelador.md secao 5 e research/ferramentas/catraca-normativa.js, porque desde DEC-009/DEC-010/T-176 AGENTS.md e norma de nivel 3 (tres linhagens + catraca) e a premissa 'norma e do dono' do texto da tarefa esta superada; (4) research/ferramentas/busca-literal.js (T-152 concluida), que o anexo cita como 'a ferramenta do fluxo'. A NOVA ENTREGA: outbox/resultado.md com a redacao final da clausula (partindo do anexo, sem reescreve-lo do zero; cada numero do anexo, ex. os 22 termos de T-120, com fonte por comando), a aplicacao do criterio de morte (varredura de Perron em paper_spectralsquarefree.tex secao 5 sob a norma nova) e a declaracao de que a escrita em AGENTS.md so ocorre na integracao com quorum de nivel 3 conferido pela catraca. Quem concluir a reentrega encerra OP-741.
