---
id: OP-1065
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: em_tarefa
origem: pedido do dono em chat, 2026-12-07: 'Sim, levar a barra'; continua OP-1062 depois de T-320 e T-321 concluidas
papel_alvo: agente-cientifico
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# OP-1065 — Claim nativo para omega(C1000.9) <= 114: rascunho de dossie com rigor justificado e a ressalva do teorema de Higham fechada por leitura

## Oportunidade

**Enunciado falseável.** ω(C1000.9) ≤ 114 cabe num dossiê de claim nativo (`FLUXO.md` §12) com rigor R3, em uma de
duas formas:
- **afirmação incondicional,** se a fonte do teorema de erro retroativo da Cholesky em ponto flutuante for lida e
  cobrir a cota usada;
- **afirmação condicional** àquele teorema, no molde do C-113, se a fonte não for lida.

**Insumos** (todos no repositório):
- relatório [[research/labs/clique-maximo-espacos/arvore-c1000-2026-12-03.md]] §2 a §5;
- T-320 `concluida`, com o parecer RC-T-320 `menor`: verificação independente;
- T-321 `concluida`, com o parecer RC-T-321 `menor`: busca do critério 5, zero de lista;
- fronteira [[research/labs/clique-maximo-espacos/fronteira.md]].

**A ressalva que fica aberta** (RC-T-320, achado 1):
- A cota a priori do arredondamento, aplicada aos 48438 nós theta, usa o teorema de erro retroativo de Higham
  (Teorema 10.3 em *Accuracy and Stability of Numerical Algorithms*), marcado `[NÃO LIDO — de memória]` em
  `research/tarefas/T-320/outbox/resultado.md` §4.
- Só os 39 nós reexecutados têm a cota a posteriori, que dispensa o teorema `[relato: RC-T-320 achado 1]`.
- Fontes candidatas com texto aberto `[juízo, NÃO LIDO]`:
  - Demmel, "On floating point errors in Cholesky", LAPACK Working Note 14 (1989);
  - Higham, "Analysis of the Cholesky decomposition of a semi-definite matrix" (1990).

## Por que vale

- É o passo que põe o resultado na superfície canônica, como pede a `AGENTS.md` §2.5. Sem ele, o teto 114 fica em
  relatório de lab, e nada canônico pode citá-lo.
- Se passar, é o primeiro claim do lab de clique que move um número publicado e aberto (`AGENTS.md` §2.13).

## Custo estimado

`[juízo]` Uma tarefa, sem rodada nova:
- ler a fonte do teorema e conferir que as hipóteses dele cobrem o caso: matriz simétrica, aritmética IEEE double com
  arredondamento ao mais próximo e a ordem de laço do `choleskyOk` de `experimentos/theta-escala.js`;
- escrever o rascunho `outbox/evidencia.md` com `<N>`, no molde de `research/evidencias/brain/C-113/evidencia.md`.

O que encarece:
- a fonte pode ser paga ou não extraível. Nesse caso a forma é a condicional, e o vão se registra (`AGENTS.md`
  §2.11);
- a classificação, com `tipo_enunciado`, `estado_epistemico`, `rigor` e `modo_sustentacao`, precisa ser justificada
  no rascunho e passar pelo crítico.

## Critério de morte

A tarefa derivada falha se acontecer qualquer uma destas coisas:
1. O teorema, lido na fonte, não cobrir a forma de Cholesky do `choleskyOk`, e a cota da T-320 não puder ser refeita
   com o que a fonte prova. Nesse caso nem a forma condicional se sustenta como está escrita.
2. O crítico mostrar que o enunciado excede o que T-320 e T-321 sustentam: por exemplo, afirmar ausência de
   precedente além do zero de lista da T-321, ou afirmar R3 sem reprodução conforme a norma.
3. Aparecer, até a criação do claim, parecer bloqueante aberto contra T-320, T-321 ou OP-1062.
4. O enunciado precisar mudar número, escopo ou classificação depois do parecer. Isso volta para a tarefa, não se
   conserta na criação (§12 passo 7).

## Busca de duplicata

`grep -l -E "C1000\.9"` (GNU grep 3.0) sobre `research/oportunidades/*.md` e `research/evidencias/brain/*/evidencia.md`
achou a OP-1062 e esta OP, nenhum dossiê de claim. A OP-1062 está `sem_desfecho`, porque a T-320 verificou sem levar ao
canônico. Controle positivo: `-E "Sander"` reencontra o C-113.

## Decisão

**Aceita pelo planejador em 2026-12-07 por `sub-plan-l`.** Encaminhada para `T-322`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
