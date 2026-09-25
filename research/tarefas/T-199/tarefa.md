---
id: T-199
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-199
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: falha se o preflight acusar qualquer linha de `research/migracao/propriedade.md` com "obrigatorios em toda fase", ou se algum teste alem do novo mudar de estado contra a corrida de controle do mesmo commit.
criado_em: 2026-09-24T20:56:05.312Z
atualizado_em: 2026-09-25T12:43:24.900Z
---

# T-199 — instalar em research/ferramentas/propriedade.js e research/testes/nucleo.test.js as copias corrigidas de T-186

## Objetivo

depois de instalar `outbox/codigo/propriedade-corrigido.js` (sha256 LF 9459d71ed9632a566a36eb736f616c29c229667592b70301daf1cfecff787989) (com a linha `id:` devolvida ao original e o comentario de instalacao removido) e a saida de `node outbox/codigo/gerar-nucleo-corrigido.js <saida> --instalar` no lugar de `research/testes/nucleo.test.js`, `npm run research:preflight` passa sem issue de `propriedade.md` e a suite muda de estado em exatamente um teste (o novo `T-186: ...`, que passa a existir e passar).

## Instrucoes

Proposta pelo executor de T-186, confirmada por agente-4. Motivo declarado: RES-T-186 mediu tudo em copia isolada; o papel `agente-cientifico` nao escreve fora da outbox, entao a instalacao e ato de outro ator. CRITERIO DE MORTE: falha se o preflight acusar qualquer linha de `research/migracao/propriedade.md` com "obrigatorios em toda fase", ou se algum teste alem do novo mudar de estado contra a corrida de controle do mesmo commit. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
