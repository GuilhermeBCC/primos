---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-12T02:12:29.978Z
atualizado_em: 2026-10-12T02:12:29.978Z
id: d89059ba-7181-4c90-96a3-2dfc076711bb
evento_id: d89059ba-7181-4c90-96a3-2dfc076711bb
tarefa_id: T-236
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-12T02:12:29.978Z
hash_anterior: 6396c1e55dc000602e897b8fd1a0dfe57c696cf5103736425e52d272e896e2e0
hash: 5c3bae57fa3a278ab3959042cf70ff7f51da929c6373b9f3206c832f0f172904
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Defeito formal (linguagem acima da evidencia; RC-T-236 achado 1 maior). T-236/outbox/resultado.md l.80-83 afirma 'o resultado de T-226 atribuia a publicacao de h(25)=258 a Ziller 2019' e 'muda a atribuicao'; l.145-148 repete a analogia 'atribuido a fonte que reimprime' como fato do repositorio. Refutacao: sed -n 86,90p e 193,197p research/tarefas/T-226/outbox/resultado.md -> l.88 'A primeira publicacao de h(25) e, portanto, provavelmente Hagedorn 2009 - nao lido; isso fica como vao' e l.195 'Prioridade historica de h(25) fica aberta'. T-236 fecha o vao, nao corrige atribuicao. Conserto pedido: reescrever l.80-83 e 145-148 (e a proposta correspondente em propostas.md se a repete) como 'T-226 apontava Hagedorn 2009 como provavel primeira publicacao e deixava a prioridade aberta; T-236 le Hagedorn e confirma'; revisar a analogia da secao 10 sem 'atribuia'. Cobertura sugerida (nao vinculante); executor mede de novo com grep -n -i -E 'atribu' sobre T-226 e T-236 resultado. Achados 2-4 menores: tratar na mesma reentrega (marcador do Internet Archive sem conferencia byte a byte; rotulo Tabela 3/4; consulta do criterio de morte nomeada).
ator: integrador-T236-s1
outbox_sha256: 76ac675d9d745ade38ab92c7f255ae7238142309b5560c839bf34e1a66fdef4c
outbox_markdown_sha256: como-regenerar.md=a744c205a5bc246e103a3aaa4e6c5f535739c75d27fef83bf469906d0d4d1b72;propostas.md=a643d9ae8802d9da4c72a692e3f6577db9514709dfaa26eac171c534ab14dbec;resultado.md=4314de662e627065d5d78feb8b3999c5cd21e5056dcbb6ea5226ed1409e2c912
outbox_codigo_sha256: verifica-trechos.js=6e2b096f10f22f144cc1175e719ecc7f49f68812d9dfd4c249f827098d374724
---

# Evento 000010 — tarefa.transicao

## Motivo

Defeito formal (linguagem acima da evidencia; RC-T-236 achado 1 maior). T-236/outbox/resultado.md l.80-83 afirma 'o resultado de T-226 atribuia a publicacao de h(25)=258 a Ziller 2019' e 'muda a atribuicao'; l.145-148 repete a analogia 'atribuido a fonte que reimprime' como fato do repositorio. Refutacao: sed -n 86,90p e 193,197p research/tarefas/T-226/outbox/resultado.md -> l.88 'A primeira publicacao de h(25) e, portanto, provavelmente Hagedorn 2009 - nao lido; isso fica como vao' e l.195 'Prioridade historica de h(25) fica aberta'. T-236 fecha o vao, nao corrige atribuicao. Conserto pedido: reescrever l.80-83 e 145-148 (e a proposta correspondente em propostas.md se a repete) como 'T-226 apontava Hagedorn 2009 como provavel primeira publicacao e deixava a prioridade aberta; T-236 le Hagedorn e confirma'; revisar a analogia da secao 10 sem 'atribuia'. Cobertura sugerida (nao vinculante); executor mede de novo com grep -n -i -E 'atribu' sobre T-226 e T-236 resultado. Achados 2-4 menores: tratar na mesma reentrega (marcador do Internet Archive sem conferencia byte a byte; rotulo Tabela 3/4; consulta do criterio de morte nomeada).
