---
id: OP-1062
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: sem_desfecho
origem: pedido do dono em chat, 2026-12-07: 'Sim, levar a barra'
papel_alvo: agente-cientifico
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# OP-1062 — Levar omega(C1000.9) <= 114 pela barra da secao 2.5: teto certificado por arvore de 75314 nos, abaixo do 115 publicado

## Oportunidade

**Enunciado falseável.** O artefato da rodada de 2026-12-03 a 2026-12-05 sustenta ω(C1000.9) ≤ 114. O instrumento é a
árvore "primeiro vértice" de 75314 nós, cada um com saída certificada:
- livre: |S| ≤ a;
- dsatur: o número de cores é ≤ a;
- theta: uma Cholesky de (a + 1)(1 − 1e-6)·I − M, com M simétrica, 1 na diagonal e nas arestas.

**Onde está.** Relatório em [[research/labs/clique-maximo-espacos/arvore-c1000-2026-12-03.md]] §2 a §4. Delta alvo
em [[research/labs/clique-maximo-espacos/fronteira.md]] §3. O teto publicado é 115 (Krpan & Povh, arXiv:2607.11726,
§9.2, `[LIDO — texto completo]` em [[research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md]]).

**O que a rodada já tem** (comandos e saídas no relatório):
- a rodada terminou com "FIM alvo 115: nenhum nó pendente" (`experimentos/arvore-c1000/rodada-alvo115.log`);
- a conferência estrutural independente deu 0 erros (`experimentos/arvore-c1000/conferir.saida.txt`);
- 41 certificados theta foram reexecutados e se regeneraram (`experimentos/arvore-c1000/reexecutar-*.saida.txt`).

**O que falta**, e é isto que esta oportunidade pede:
1. a barra da `AGENTS.md` §2.5: executor, crítico e integrador distintos de quem rodou;
2. fechar a margem de arredondamento da Cholesky, que o relatório declara `[hipótese]`: a constante vem de memória e não
   foi conferida.

## Por que vale

- **Se passar,** muda um número publicado e aberto: o teto de C1000.9 desce de 115 para 114.
  - É o primeiro delta do lab contra a fronteira (`AGENTS.md` §2.13, `DEC-015`).
  - É o marco 2 da fronteira, antes do prazo de 2027-01-31.
- **Sem a barra,** fica como resultado computacional em teste, e nada no canônico pode citá-lo.
- **O que se perde por não fazer:** a mesma assimetria da §2.9. Se houver erro, ele precisa ser achado antes de o
  número circular.

## Custo estimado

`[juízo]` Uma tarefa, e não há rodada nova a fazer:
- reexecutar uma amostra nova de nós theta, escolhida por quem confere: minutos a algumas horas em 11 núcleos;
- refazer a conferência estrutural: segundos;
- escrever uma cota explícita do erro de arredondamento da Cholesky e aplicá-la aos nós reexecutados.

O que encarece:
- **O bundle.** Ele precisa do grafo (`dados/C1000.9.clq`, 4405136 bytes) e do TSV (2811774 bytes), acima do teto
  padrão de 1000000 bytes do `montar-contexto.js` `[relato: DEFAULT_MAX_BYTES = 1_000_000, l. 22]`. Precisa de
  `--max-bytes`.
- **A reexecução completa** dos 48438 certificados custaria outra rodada de cerca de 34 h. A amostra é a forma barata.

## Critério de morte

A tarefa derivada **falha** se qualquer uma destas medições acontecer:
1. Uma conferência estrutural escrita pelo executor, sem usar `arvore-c1000-conferir.js`, achar um nó exigido pelo
   argumento sem saída coerente no TSV.
2. Um nó theta de uma amostra nova, sorteada pelo executor com semente declarada **antes** de rodar, não regenerar o
   certificado. Isso vale para o mesmo λ e iterações ou para a Cholesky refeita.
3. A cota explícita do erro de arredondamento da Cholesky não ficar abaixo da margem δ = 1e-6·(a + 1) em algum nó
   reexecutado.
4. O crítico mostrar um furo lógico no argumento da árvore (§2 do relatório), ou um clique de 115 em C1000.9.
5. Aparecer teto publicado ≤ 114 para C1000.9 anterior a 2026-12-05. Nesse caso não haveria delta: o certificado
   continuaria correto, mas a reivindicação de progresso cai.

## Busca de duplicata

`grep -l -E "C1000\.9"` (GNU grep 3.0) sobre os 1062 arquivos de `research/oportunidades/*.md`, sem os `.log.md`, e
sobre `research/tarefas/*/tarefa.md`: achou só esta OP.
- Uma busca mais larga, `-i -E "c1000|krpan"`, achou OP-996, OP-1051, OP-1052, OP-1056 e OP-1060. Nenhuma pede a barra
  deste resultado.
- Controle positivo: `-E "Estado da arte primeir"` reencontrou a OP-1051.

## Decisão

**Aceita pelo planejador em 2026-12-07 por `sub-plan-e`.** Encaminhada para `T-320`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
