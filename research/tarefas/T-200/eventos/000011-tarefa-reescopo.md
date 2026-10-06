---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-06T21:49:24.701Z
atualizado_em: 2026-10-06T21:49:24.701Z
id: f0c89e49-ca63-471b-9cda-273333b4c3be
evento_id: f0c89e49-ca63-471b-9cda-273333b4c3be
tarefa_id: T-200
sequencia: 11
tipo_evento: tarefa.reescopo
ocorrido_em: 2026-10-06T21:49:24.701Z
hash_anterior: 4c716bbe400f6ec377fb5641041c7e2a83ae8fd20479812cba07cf5206cb580d
hash: 5e622c3aeaeaa61193805c4c8bdc033e15294823180842706cf8b40da3827df1
estado_operacional: bloqueada
ator: agente-1
fonte: T-200/outbox/resultado.md
fonte_sha256: 6e5e36491c0f5d8f7db574aa6176b577369199edeab282b56d18cb86bffba6ec
objetivo_anterior_sha256: 4ef2c1eec701ed6849846109c349d29c6eed328af3585488c69aa24935a9ca11
objetivo_sha256: 6778a4432b3a31b7a7481f6cb3d72f5cc15a84caacdb34b43cc147371d27f61d
criterio_de_morte_anterior_sha256: 6a6e4c21b49a3b130ad84d2b4bb952df300eb828a233e00d7844286dd0a23fa7
criterio_de_morte: falha se, depois do conserto e numa raiz temporaria: `tarefas.js transition --status bloqueada --oportunidade OP-NNN` ou `--status cancelada --reason X` sem `--ator` ainda passar; ou o ator que abriu ou fechou em_revisao ainda obtiver ok em `--dry-run` para falhou ou cancelada a partir de em_revisao ou de em_conformidade; ou um revisor-integrador distinto do executor e dos juizes de merito perder em_conformidade -> falhou --por-criterio-de-morte; ou REGRA_CRITERIO_MORTE (ou qualquer texto de briefing ou papel tocado) ainda mandar o revisor-critico praticar falhou; ou um ator barrado por separacao perder a saida bloqueada (testes OP-081 e OP-714 vermelhos); ou NEXT mudar; ou `npm test` tiver fail que a corrida de controle no mesmo commit nao tem.
classe_anterior: plataforma
classe: plataforma
motivo: Reescopo de contrato pelo diretor agente-1, ordem do despertar de 2026-10-06 (bloqueio_caiu false, OP-783 aceita sem tarefa portadora: grep -rl OP-783 research/tarefas acha so T-200, T-139 e T-208, as duas ultimas concluidas). O bloqueio de agente-5 (evento 000010) dizia que alinhar briefing e decidir cancelada exigia trabalho fora da outbox e do escopo; as duas escolhas de desenho que OP-783 deixou ao diretor ficam feitas aqui: (a) falhou por criterio de morte e do integrador, a partir de em_conformidade, e o texto de REGRA_CRITERIO_MORTE muda para isso; (b) em_revisao -> cancelada continua existindo, mas entra na guarda de quorum junto com falhou, o que dispensa mudar NEXT. Medido nesta rodada: grep -n EXIGEM_ATOR research/ferramentas/tarefas.js linha 917 ainda sem bloqueada e cancelada; linha 1035 a guarda QUORUM_INSUFICIENTE ainda le so concluida e devolvida; NEXT.em_revisao.add("falhou") e add("cancelada") nas linhas 83-84; grep -n REGRA_CRITERIO_MORTE research/ferramentas/montar-contexto.js linha 504 com o texto antigo — os tres defeitos continuam vivos. sha256sum research/ferramentas/tarefas.js deu 0a58e4cc..., diferente do congelado c5e9933e..., por isso a remontagem parte do vivo e a copia anterior nao se reaproveita. T-196, cujo escopo as instrucoes mandavam nao tocar, esta concluida (grep estado_operacional). RC-T-200 (maior, aberta) fica atendido pelo item (3) do objetivo; fecha-lo e ato de revisor-critico. Fonte de ancoragem: T-200/outbox/resultado.md, sha256 6e5e36491c0f5d8f7db574aa6176b577369199edeab282b56d18cb86bffba6ec (sha256sum nesta rodada), a entrega cujas lacunas o contrato novo fecha.
---

# Evento 000011 — tarefa.reescopo

## Motivo

Reescopo de contrato pelo diretor agente-1, ordem do despertar de 2026-10-06 (bloqueio_caiu false, OP-783 aceita sem tarefa portadora: grep -rl OP-783 research/tarefas acha so T-200, T-139 e T-208, as duas ultimas concluidas). O bloqueio de agente-5 (evento 000010) dizia que alinhar briefing e decidir cancelada exigia trabalho fora da outbox e do escopo; as duas escolhas de desenho que OP-783 deixou ao diretor ficam feitas aqui: (a) falhou por criterio de morte e do integrador, a partir de em_conformidade, e o texto de REGRA_CRITERIO_MORTE muda para isso; (b) em_revisao -> cancelada continua existindo, mas entra na guarda de quorum junto com falhou, o que dispensa mudar NEXT. Medido nesta rodada: grep -n EXIGEM_ATOR research/ferramentas/tarefas.js linha 917 ainda sem bloqueada e cancelada; linha 1035 a guarda QUORUM_INSUFICIENTE ainda le so concluida e devolvida; NEXT.em_revisao.add("falhou") e add("cancelada") nas linhas 83-84; grep -n REGRA_CRITERIO_MORTE research/ferramentas/montar-contexto.js linha 504 com o texto antigo — os tres defeitos continuam vivos. sha256sum research/ferramentas/tarefas.js deu 0a58e4cc..., diferente do congelado c5e9933e..., por isso a remontagem parte do vivo e a copia anterior nao se reaproveita. T-196, cujo escopo as instrucoes mandavam nao tocar, esta concluida (grep estado_operacional). RC-T-200 (maior, aberta) fica atendido pelo item (3) do objetivo; fecha-lo e ato de revisor-critico. Fonte de ancoragem: T-200/outbox/resultado.md, sha256 6e5e36491c0f5d8f7db574aa6176b577369199edeab282b56d18cb86bffba6ec (sha256sum nesta rodada), a entrega cujas lacunas o contrato novo fecha.
