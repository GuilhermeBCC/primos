---
id: T-227.como-regenerar
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-227
ator: cientifico-T227-s1
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# Como regenerar T-227

Da raiz do repositório:

```bash
node research/tarefas/T-227/outbox/codigo/verifica-t227.js > research/tarefas/T-227/outbox/tabelas/verifica-t227.txt
```

- Lê só `research/tarefas/T-227/bundle/arquivos/` (bundle `bundle:0b0c7116-e2f5-4677-9898-9b38a89a3cfe`).
  Outro diretório pode ser passado como primeiro argumento.
- Sai com `0` e termina em `FALHAS: 0` quando: o crivo confere `π(10⁶)` e `π(10⁷)`; cada trecho citado
  em `resultado.md` e `nota-datada.md` está, byte a byte, na linha indicada; os 4 controles positivos
  da seção C e o da seção E são reencontrados; a tabela do draft tem 10 linhas com `π(B) = n` e
  `j = K_crit + 1`. Qualquer falha sai com `1`.
- Saída determinística (sem aleatoriedade); medido aqui com `node v26.7.0`.

As duas fontes que só existem no histórico git (LOG_PESQUISA.md e ROADMAP_PROXIMOS_PASSOS.md da Frente
C) não são lidas pelo script; as linhas usadas estão transcritas em `bundle/instrucoes.md` §4, com o
comando `git show 329f324e^:<caminho>` e o blob de cada uma, para conferência direta.

Para aplicar a nota: seguir `nota-datada.md` §1-§3 e calcular `digest_depois` (12 primeiros hex do
SHA-256 do alvo, LF) depois de inserir cada bloco.
