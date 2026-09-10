---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-10T15:17:34.623Z
atualizado_em: 2026-09-10T15:17:34.623Z
id: 3ec548da-12d9-4bae-b8dc-6e179c8a46d8
evento_id: 3ec548da-12d9-4bae-b8dc-6e179c8a46d8
tarefa_id: T-181
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-09-10T15:17:34.623Z
hash_anterior: null
hash: bd7b1bc96a9afc3bb301c785e03fb3b186de84318f597f495d14cee4b7ea8abe
titulo: remover o harness de descoberta (ferramentas/harness e execucoes.js) e dar destino as tarefas, OPs, testes e referencias que dependiam dele
papel: agente-cientifico
classe: plataforma
prioridade: 0
criterio_de_morte: A tarefa FALHA se, ao fim, qualquer um destes for verdadeiro: 1. TESTE: `npm test` tem `fail` > 0, ou o total de testes nao e EXATAMENTE (total da base do passo 0) - 6. Referencia medida pelo planejador em 2026-09-10T15:10:44Z: tests 340 -> esperado 334; pass 338 -> 332; skipped 2 -> 2. 2. VALIDADOR: `node research/ferramentas/validar.js` tem erro alem dos da base do passo 0 (em 2026-09-10T15:07:49Z: 1 erro, `C-020`, de outro ator), ou aviso novo que a entrega nao atribua. 3. REFERENCIA VIVA: a busca literal por `ferramentas/harness` e por `execucoes.js` (via `research/ferramentas/busca-literal.js`, com controle positivo, no repo inteiro fora de `.git/`, `node_modules/`, `.rag/`, `.claude/worktrees/`, `obsidian/`, `fontes-legadas/`, `research/migracao/`, `research/linhagens/`) devolve linha fora da lista de excecoes historicas que a entrega nomeia arquivo por arquivo. Classes aceitas como historia: `research/tarefas/**` (tarefa.md, eventos, bundle, outbox), `research/revisoes/**`, `research/oportunidades/**`, `research/zeladoria/**`, `research/entregas/**`, `research/avaliacoes/**`, `research/rodadas/**`, `research/evidencias/brain/C-074/**`, `**/*.log.md`, `AGENTS.md`, `research/schemas/execucao.schema.md` depois de arquivado, e `research/ferramentas/validar.js` (por decisao deste contrato). Qualquer arquivo executavel (`.js`, `.py`, `.cjs`, `package.json`, `.gitignore`, `.claude/**` fora de worktrees) na lista, alem de `validar.js`, e falha. 4. IRREVERSIVEL: `git status --ignored --porcelain` depois perde alguma entrada `!!` da base alem de `research/ferramentas/harness/__pycache__/` e `research/ferramentas/harness/versoes/v001-9d1da09bef44/src/__pycache__/`; ou `.rag/harness-piloto/` deixou de existir. 5. NIVEL 3 E ARMADILHA: esta tarefa escreveu em algum arquivo de `ARQUIVOS_N3` (`research/ferramentas/catraca-normativa.js` linha 64) sem quorum de 3 linhagens registrado, ou escreveu em `research/ferramentas/busca-literal.js`. 6. DESTINO: `T-134`, `T-135`, `T-138` ou `T-166` nao esta em `cancelada` E a recusa da ferramenta nao esta registrada verbatim numa oportunidade aberta por esta tarefa; ou duas oportunidades foram encerradas com o mesmo motivo copiado (julgamento em lote); ou `T-127` ou `T-137` mudou de estado ou de contrato por esta tarefa.
objetivo_sha256: 36077b1c2f20ccb872c2d5e2ee259e9de32410b7f6dee0cb50eee6816a6a161d
instrucoes_sha256: 6a17b4a6b5bc87b15ccd9279a9d31aa6fbd9c8d571210c4dcfd018a3150c6c0a
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
