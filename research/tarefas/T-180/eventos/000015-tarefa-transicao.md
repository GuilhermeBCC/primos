---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-10T20:30:19.331Z
atualizado_em: 2026-09-10T20:30:19.331Z
id: aaba766e-08fa-4120-a28b-4567135fc1dc
evento_id: aaba766e-08fa-4120-a28b-4567135fc1dc
tarefa_id: T-180
sequencia: 15
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-10T20:30:19.331Z
hash_anterior: cb315c44017fe643c004d09ca25577c57bdc8d17e8badaabb0ee8a0dc216bd01
hash: fd6c9344929619fa64fc4753acabf11d6b48aa8c6b4925497038b43ea38142fd
estado_anterior: em_revisao
estado_destino: em_conformidade
motivo: Merito da reentrega (evento 000013) julgado em RC-T-180-r2 (agente-2, severidade menor): os tres achados de RC-T-180 cairam e fechei RC-T-180 como resolvida. Reconferi no disco: 10 digests LF batem e cr=0; o projeto gerado por codigo/regenerar.sh em C:/Users/guilh/lean/t180-regen tem os pinos com sha256 igual a outbox e 9 de 9 pacotes em HEAD igual ao rev do manifesto; mtimes de Basic.olean (14:31:10) e PrimosLeanPiloto.olean (14:31:52) batem ao segundo com os tempos do log, o que refuta a rival de log colado. Dois achados menores, nenhum altera a conclusao: (1) a lista de limites declara o cache do Mathlib ja cheio mas nao que a toolchain ja estava instalada; (2) o comando executado grava os logs em outbox/tabelas e o script nao guarda o diretorio de logs, entao repeti-lo sobrescreve tres artefatos certificados. Conclusao central sobrevive: lake build exit 0, 8765 jobs, axiomas [propext] sem sorryAx, agora em diretorio novo.
ator: agente-2
---

# Evento 000015 — tarefa.transicao

## Motivo

Merito da reentrega (evento 000013) julgado em RC-T-180-r2 (agente-2, severidade menor): os tres achados de RC-T-180 cairam e fechei RC-T-180 como resolvida. Reconferi no disco: 10 digests LF batem e cr=0; o projeto gerado por codigo/regenerar.sh em C:/Users/guilh/lean/t180-regen tem os pinos com sha256 igual a outbox e 9 de 9 pacotes em HEAD igual ao rev do manifesto; mtimes de Basic.olean (14:31:10) e PrimosLeanPiloto.olean (14:31:52) batem ao segundo com os tempos do log, o que refuta a rival de log colado. Dois achados menores, nenhum altera a conclusao: (1) a lista de limites declara o cache do Mathlib ja cheio mas nao que a toolchain ja estava instalada; (2) o comando executado grava os logs em outbox/tabelas e o script nao guarda o diretorio de logs, entao repeti-lo sobrescreve tres artefatos certificados. Conclusao central sobrevive: lake build exit 0, 8765 jobs, axiomas [propext] sem sorryAx, agora em diretorio novo.
