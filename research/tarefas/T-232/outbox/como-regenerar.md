---
id: T-232.como-regenerar
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-232
ator: cientifico-T232-s1
criado_em: 2026-10-11
atualizado_em: 2026-10-11
---

# Como regenerar T-232

Da raiz do repositório:

```bash
node research/tarefas/T-232/outbox/codigo/verifica-t232.js > research/tarefas/T-232/outbox/tabelas/verifica-t232.txt
```

- Lê só `research/tarefas/T-232/bundle/arquivos/` (e, para a seção B2, `outbox/nota-datada.md` e
  `outbox/resultado.md`). Outro diretório de bundle pode ser passado como primeiro argumento.
- Sai com `0` e termina em `FALHAS: 0` quando: o crivo confere `π(10⁶)` e `π(10⁷)`; cada trecho do registro Q
  está, na linha indicada, nos arquivos do bundle; cada citação em itálico com aspas de `nota-datada.md` e
  `resultado.md` existe no corpo do bundle; a tabela do draft (l.59-68) tem 10 linhas com `π(B) = n` e
  `j = K_crit + 1`, casa 10 de 10 com a série publicada de T-226 e tem ao menos uma subida; o draft ainda
  contém `decreasing` e `was proved by Iwaniec`; os três textos legados têm 0 citações a Ziller e afins
  (com controle positivo); a célula `021 × O1-d` de T-225 é `complementada` e as contagens do CSV concordam
  com `tabela-contagem.txt`. Qualquer falha sai com `1`.
- Saída determinística (sem aleatoriedade); medido aqui com `node v26.7.0`.

Para aplicar as notas: seguir `nota-datada.md` §1 a §3 e calcular `digest_depois` (12 primeiros hex do SHA-256
do alvo, LF) depois de inserir cada bloco nos PSQ. O draft e a errata de T-225 não têm `.log.md`.
