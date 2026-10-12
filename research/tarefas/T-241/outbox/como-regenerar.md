---
id: T-241.como-regenerar
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-241
ator: cientifico-T241-s1
criado_em: 2026-10-12
atualizado_em: 2026-10-12
---

# Como regenerar T-241

Da raiz do repositório:

```bash
node research/tarefas/T-241/outbox/codigo/verifica-t241.js > research/tarefas/T-241/outbox/tabelas/verifica-t241.txt
```

- Lê só `research/tarefas/T-241/bundle/arquivos/`. O primeiro argumento opcional é a raiz do repositório (não o
  diretório do bundle).
- Sai com `0` e termina em `falhas: 0` quando: o crivo confere `π(10⁶)` e `π(10⁷)`, `p_25 = 97` e a soma dos primos
  até 97 igual a 1060; cada um dos 37 trechos do registro Q está, na linha indicada, no arquivo do bundle; o texto
  integral dos três arquivos recuperados do git tem 138, 103 e 12 linhas; o orquestrador satisfaz 2 de 2 das
  propriedades que o método do draft pede e `solver_bs_multi.py` 0 de 2, e o inverso para o Experimento 9 (0 de 3 e 3
  de 3); `1200` aparece no draft nas l.71 e 211 e em nenhum dos outros quatro textos; `4 h` aparece nas linhas listadas
  na seção D; o extrato traz as seções S1, S3 e S5 com os resultados e os controles positivos que `resultado.md` cita;
  a l.86 do extrato de Hagedorn é a l.77 do texto integral. Qualquer falha sai com `1`.
- Saída determinística (sem aleatoriedade); medido aqui com `node v26.7.0`.
- **O que o script não regenera:** a varredura da árvore do git (S1 a S5) e o texto dos scripts. Eles vêm de
  `research/tarefas/T-241/fontes-externas/codigo-git-extrato.md`, gerado na etapa 0 por
  `node research/tarefas/T-241/fontes-externas/extrato241.js research/tarefas/T-241/fontes-externas`, que precisa do
  Git com o commit `4dcad5c430476578a5aa6779f8776a7ff8592e62` (pai de `329f324e`) disponível. O script de verificação
  lê o extrato congelado, não o git.

Para aplicar as notas: seguir `nota-datada.md` §1 a §3. O draft ganha `.log.md` na primeira alteração
(`FONTES-E-ESCRITA.md` §7.5); os três PSQ recebem a entrada de histórico da própria `sobrepor-nota.js`.
