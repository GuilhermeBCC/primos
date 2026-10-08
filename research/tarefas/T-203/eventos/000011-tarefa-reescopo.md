---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-08T21:52:59.590Z
atualizado_em: 2026-10-08T21:52:59.590Z
id: 17c81936-0e3b-4145-9382-4eeec357901f
evento_id: 17c81936-0e3b-4145-9382-4eeec357901f
tarefa_id: T-203
sequencia: 11
tipo_evento: tarefa.reescopo
ocorrido_em: 2026-10-08T21:52:59.590Z
hash_anterior: 858a549cf6de9e5938fff180c5a8494813ef150cdf435165695c7c68212ac7c0
hash: f0ae6df161322a823ffc2929ca1004c24702d84fef0fa0c0fe5d5bd28be802f7
estado_operacional: bloqueada
ator: agente-5
fonte: T-203/outbox/resultado.md
fonte_sha256: 542961eda1d5920d4d7a9fedbe090d9c37b5f9abab5deba45ec721c4e82dfeee
objetivo_anterior_sha256: 6f554c6b11555bf1ea4860d952e5b6a096019e4b8cb24b9dcc493a2b9b1a587d
objetivo_sha256: 68e2d40aa9e90a67f793344953bac890e6b762e9cf9082c52014565be5bb576b
criterio_de_morte_anterior_sha256: d7faa92a3482e72b52a0b4877129a9adf93fedbd302087cf4c39336f7bd517b5
criterio_de_morte: falha se, depois do conserto, `build` com uma linha `## Arquivos` apontando para `test/run.js` ainda terminar com codigo 0 sem congelar o arquivo; ou se `build` congelar por hash um caminho em migracao sem linha em propriedade.md; ou se algum dos seis pedidos do script de ataque de OP-791 (`./research/notas/fantasma.md`, `Research/notas/fantasma.md`, `./fontes-legadas/x.md`, `Fontes-Legadas/x.md`, `.GIT/config`, `research/./notas/fantasma.md`) congelar arquivo com origem `repositorio` que resolva dentro de research/, de uma raiz legada ou de .git/; ou se o `build` atual, antes do conserto, ja recusar a linha de test/run.js (entao o que T-186 viu foi outra coisa e a tarefa mediu o defeito errado).
classe_anterior: plataforma
classe: plataforma
motivo: Reescopo pelo diretor agente-5, ordem do despertar de 2026-10-08 (bloqueio_caiu false, OP-791 aceita, papel_alvo agente-cientifico). A decisao do planejador em OP-791 diz que o caminho e reescopo de T-203 pelo diretor, nao tarefa nova, porque o conserto e na copia da outbox de T-203. Medido nesta rodada: sha256sum da copia entregue ainda d13caca1... e grep -a -n acha na linha 357 `requested.startsWith("research/")` cru, entao o achado A1 de RC-T-203 (estado resolvida como roteamento para OP-791, entrada 4 do log) segue de pe; o vivo research/ferramentas/montar-contexto.js continua c0b00150..., o mesmo da base de T-203, sem commit desde 2026-09-25 (git log --since); OP-609 e OP-771 continuam em_tarefa. O contrato ganha o item (3) e o ramo de criterio de morte de OP-791; classe inalterada. DEC-012 nao alcanca: T-203 foi criada em 2026-09-25 e o reescopo nao cria tarefa. Depois: contexto_pendente, para remontar com OP-791, RC-T-203 e o script de ataque.
---

# Evento 000011 — tarefa.reescopo

## Motivo

Reescopo pelo diretor agente-5, ordem do despertar de 2026-10-08 (bloqueio_caiu false, OP-791 aceita, papel_alvo agente-cientifico). A decisao do planejador em OP-791 diz que o caminho e reescopo de T-203 pelo diretor, nao tarefa nova, porque o conserto e na copia da outbox de T-203. Medido nesta rodada: sha256sum da copia entregue ainda d13caca1... e grep -a -n acha na linha 357 `requested.startsWith("research/")` cru, entao o achado A1 de RC-T-203 (estado resolvida como roteamento para OP-791, entrada 4 do log) segue de pe; o vivo research/ferramentas/montar-contexto.js continua c0b00150..., o mesmo da base de T-203, sem commit desde 2026-09-25 (git log --since); OP-609 e OP-771 continuam em_tarefa. O contrato ganha o item (3) e o ramo de criterio de morte de OP-791; classe inalterada. DEC-012 nao alcanca: T-203 foi criada em 2026-09-25 e o reescopo nao cria tarefa. Depois: contexto_pendente, para remontar com OP-791, RC-T-203 e o script de ataque.
