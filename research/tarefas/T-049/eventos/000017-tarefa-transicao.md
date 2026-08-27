---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-27T05:54:42.671Z
atualizado_em: 2026-08-27T05:54:42.671Z
id: a87d9242-fe74-48e2-94a7-389dc336a81d
evento_id: a87d9242-fe74-48e2-94a7-389dc336a81d
tarefa_id: T-049
sequencia: 17
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-27T05:54:42.671Z
hash_anterior: bc1e63474b7612fc79de6569711948624c7ad5fa2f81ade1e6fa7600cb328675
hash: a8940ec727da05be150af3e3815db04bf557d2a3143372b806a7429d5cff3490
estado_anterior: montando_contexto
estado_destino: contexto_pronto
motivo: Remontagem de T-049 pelo executor (etapa 0 do agente-cientifico). Bundle 03372e59 congelado: 36 fontes, 452.683 bytes de origem, zero referencias nao resolvidas, escopo do evento 000010 preservado sem uma linha de instrucao alterada. Tres consertos, todos medidos antes: (1) as tres fontes-nucleo apontavam para legacy/brain/, raiz APAGADA no commit 329f324e ('legacy/ excluida: 3.695 entradas saem'); rodei Get-FileHash SHA256 em fontes-legadas/brain/REGISTRY.md, .research/STATE.md e .research/RETRACTIONS.md e os tres batem BYTE A BYTE com o manifesto anterior (c11f467a, 1abcb23d, 662e222b), logo a troca de caminho e rename puro e a evidencia cientifica e a mesma dos rounds anteriores; propriedade.md ja declara os caminhos novos para SRC-BRAIN-REGISTRY/STATE/RETRACTIONS. (2) refresh atualizou 10 hashes de deriva, cada um examinado por git log antes: 9 sao edicao de governanca entre 25 e 26/ago (MANIFESTO, tarefa.schema, ciclo-tarefa, agente-cientifico, PAPEIS, diretor, revisor-critico, PROTOCOLO-DE-CONVIVENCIA) mais propriedade.md, cujo diff em e11181c3 e so a reescrita legacy/ -> fontes-legadas/ com hashes legados intactos; a unica fonte do objeto cientifico e OP-202, e o diff em c5d874e1 acrescenta 2 linhas de 'medido_em' sem tocar o achado. (3) declarei origem_estado=montando_contexto na linha de RES-T-049, exigencia da porta de outbox mutavel, e tarefa_sha256/tarefa_contrato_sha256 do estado atual: o diff de tarefa.md desde a montagem anterior e so estado_operacional e atualizado_em, o contrato nao mudou. Nada foi medido ou remedido, nada escrito na outbox e nenhum claim promovido.
ator: agente-3
---

# Evento 000017 — tarefa.transicao

## Motivo

Remontagem de T-049 pelo executor (etapa 0 do agente-cientifico). Bundle 03372e59 congelado: 36 fontes, 452.683 bytes de origem, zero referencias nao resolvidas, escopo do evento 000010 preservado sem uma linha de instrucao alterada. Tres consertos, todos medidos antes: (1) as tres fontes-nucleo apontavam para legacy/brain/, raiz APAGADA no commit 329f324e ('legacy/ excluida: 3.695 entradas saem'); rodei Get-FileHash SHA256 em fontes-legadas/brain/REGISTRY.md, .research/STATE.md e .research/RETRACTIONS.md e os tres batem BYTE A BYTE com o manifesto anterior (c11f467a, 1abcb23d, 662e222b), logo a troca de caminho e rename puro e a evidencia cientifica e a mesma dos rounds anteriores; propriedade.md ja declara os caminhos novos para SRC-BRAIN-REGISTRY/STATE/RETRACTIONS. (2) refresh atualizou 10 hashes de deriva, cada um examinado por git log antes: 9 sao edicao de governanca entre 25 e 26/ago (MANIFESTO, tarefa.schema, ciclo-tarefa, agente-cientifico, PAPEIS, diretor, revisor-critico, PROTOCOLO-DE-CONVIVENCIA) mais propriedade.md, cujo diff em e11181c3 e so a reescrita legacy/ -> fontes-legadas/ com hashes legados intactos; a unica fonte do objeto cientifico e OP-202, e o diff em c5d874e1 acrescenta 2 linhas de 'medido_em' sem tocar o achado. (3) declarei origem_estado=montando_contexto na linha de RES-T-049, exigencia da porta de outbox mutavel, e tarefa_sha256/tarefa_contrato_sha256 do estado atual: o diff de tarefa.md desde a montagem anterior e so estado_operacional e atualizado_em, o contrato nao mudou. Nada foi medido ou remedido, nada escrito na outbox e nenhum claim promovido.
