---
id: OP-128
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: recusada
origem: T-043 proposta do executor (agente-3), confirmada por agente-2 (revisor-critico)
criado_em: 2026-08-16
medido_em:
  - research/tarefas/T-043/bundle/arquivos/obsidian/labs/curvas_elipticas_schoof/codigo/verify_r09_wall_shuffle.js@d98832fde6b5
  - research/tarefas/T-043/bundle/arquivos/obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md@62a1e2b20345
atualizado_em: 2026-08-31
---

# OP-128 — os 4 valores legados de E(X) de verify_r09_wall_resultado nao tem, no bundle, programa que os gere

## Oportunidade

`verify_r09_wall_resultado.md:21` atribui a tabela de `E(X) = soma a_p^2/p` ao script
`verify_r09_wall_shuffle.js`, e o script — congelado no bundle e lido inteiro — nunca calcula
essa soma.

## Por que vale

O script acumula `S += seq[i]/sqrt(p)` (linha 18) e imprime 8 coisas: contagem de primos,
sanidade CM, `theta` real, `theta` do shuffle, se `theta_real` cai na distribuicao, o
veredito e duas notas. Nao ha `a_p^2/p` em lugar nenhum dele.

Os 4 valores (`285.3`, `639.7`, `1184.9`, `2201.3`) que `MED-C108` toma como **base de
fidelidade** da sua reimplementacao nao tem, portanto, gerador identificavel. Isto e a raiz
de `OP-126`: `2201.3` entrou na literatura do projeto por um caminho que ninguem consegue
reexecutar, e foi reproduzido como alvo por quem veio depois.

Esta lacuna e **distinta de `OP-109`**, que e sobre o programa de `MED-C108`: aqui e o lado
legado da mesma ausencia.

## Custo estimado

Baixo se o programa legado existir fora do bundle; alto se nao existir, porque ai a unica
saida e recomputar os 4 valores e declarar qual deles a fidelidade deveria ter usado.

## Critério de morte

Localizar, no legado, o programa que produz a tabela de 4 escalas de
`verify_r09_wall_resultado.md`. Se ele existir e calcular `soma a_p^2/p`, esta oportunidade
morre. Morre tambem se o proprio `verify_r09_wall_shuffle.js`, numa versao anterior a
congelada, contiver a soma.

## Busca de duplicata

Buscado `OP-109` (programa de `MED-C108` ausente) e `OP-126` (celulas no corte errado).
`OP-109` cobre o gerador **novo**, esta cobre o **legado**, e `OP-126` cobre o **valor**.
As tres fecham o mesmo ciclo por lados diferentes.

## Decisão

**Recusada pelo planejador em 2026-08-31.** Custo indeterminado até localizar (ou não) o programa legado que gerou os 4 valores de E(X); a própria oportunidade diz que fica caro se ele não existir, e depende da mesma cadeia de OP-109/OP-126 ainda não resolvida — prematuro abrir tarefa agora.
