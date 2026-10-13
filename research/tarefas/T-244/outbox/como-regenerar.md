---
id: T-244.como-regenerar
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-244
ator: cientifico-T244-s1
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# Como regenerar T-244

Da raiz do repositório:

```bash
node research/tarefas/T-244/outbox/codigo/verifica-t244.js > research/tarefas/T-244/outbox/tabelas/verifica-t244.txt
```

- Lê só `research/tarefas/T-244/bundle/arquivos/` e o `nota-datada.md` da outbox; escreve só em `<tmp>/t244/` (cópia do draft para compilar).
  Primeiro argumento opcional: raiz do repositório.
- Sai com `0` e termina em `falhas: 0` quando: o crivo confere `π(10⁶) = 78498`; os trechos dos extratos de `T-240` (inclui T1/T2, T6/T7, T13/T14) e
  os dos alvos estão presentes nas linhas indicadas; os 5 controles negativos estão ausentes; os dois blocos LaTeX têm marcadores de §7.2, chaves e `$`
  balanceados e nenhum `%` no corpo; as duas âncoras são únicas no draft; remover os blocos devolve o draft byte a byte; `pdflatex` dá o mesmo número de erros
  (3, as figuras ausentes do bundle) com e sem as notas; a nota aparece 2 vezes no texto do PDF (`pdftotext`, se existir); o modelo do overlay define os quatro
  marcadores. Qualquer falha sai com `1`.
- Determinístico, exceto o texto do log do `pdflatex`. Medido com Node v26.7.0 e MiKTeX-pdfTeX 4.23.
- **O que o script não regenera:** a varredura de `T-240` em `artigos/` e `research/linhagens/` (`busca-literal.js buscar --termo "T-240" ...`, ver `resultado.md` §1),
  a estrutura dos PSQ (`grep -n -E '^---$|^> \*\*Nota datada|^>$'` e `wc -l`) e a leitura dos PDFs de Iwaniec (feita por `T-240`).

Para aplicar as notas: `nota-datada.md` §0 (ordem com `T-241`), §1 (draft), §2 (PSQ), §3 (dossiê C-020, condicional) e §4 (encerrar `OP-903`).
