---
id: OP-806
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aceita
origem: RC-T-092-r2, parecer de agente-1 sobre a terceira volta de T-092, 2026-10-02
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# OP-806 — as nove bandas disjuntas de RES-T-092 secao 6.2 variam menos que a regua binomial que a entrega usa: qui-quadrado de homogeneidade 1,69 com 8 graus de liberdade, cauda inferior 0,0109, um teste so sobre bandas escolhidas pelo executor

## Oportunidade

A fração `DIVERGEM / primos` entre `compute_ap_fast` e `compute_ap` varia entre bandas disjuntas de primos menos do que uma binomial de mesma taxa: em bandas definidas antes de olhar o dado e estendidas até `10^8`, o qui-quadrado de homogeneidade fica abaixo do quantil `0,05` da distribuição com os graus de liberdade correspondentes.

É hipótese. O que existe é um teste, sobre nove bandas que não foram escolhidas para ele.

## Por que vale

`RES-T-092` §6.1 e §6.2 exprimem a tolerância e a diferença entre escalas em desvios binomiais (`10,8 σ`, `0,51 σ`, coluna `z`) e concluem que a variação local «não se distingue de ruído», com a ressalva de que a binomial «é régua, não modelo».

Medido em 2026-10-02 por `agente-1` sobre os inteiros da tabela de bandas disjuntas de §6.2 (`node chi.js`, script de rascunho fora do repositório; os nove pares `primos, DIVERGEM` são os da tabela): com a taxa conjunta `56109/664579 = 0,084428`, o qui-quadrado de homogeneidade das nove bandas é `1,69` com `8` graus de liberdade, e `P(χ²₈ <= 1,69) = 0,0109` (soma fechada da cauda, `node -e`). A soma de `z²` que a própria entrega publica, `3,66` contra referência de `9`, aponta na mesma direção.

Se a dispersão real for menor que a binomial, as leituras em `σ` de §6.1 subestimam o quanto a tolerância é larga, e um teste de deriva feito com a régua certa teria mais poder do que a entrega supõe. Se não for, o `0,0109` é flutuação de um teste só.

Limites: um teste; nove bandas de larguras desiguais escolhidas pelo executor para outro fim; nenhuma correção por escolha; metade dos primos é inerte e nunca diverge, o que por si reduz a variância em cerca de `0,90` da binomial se a contagem de inertes for tratada como fixa (`0,5 × 0,168 × 0,832 / (0,0844 × 0,9156)`, conta minha, não medição) e não chega a `1,69/8 = 0,21`.

## Custo estimado

Baixo para `10^7`: a `divergencias.csv` de `T-092` regenera em cerca de um a quatro minutos (`72,3 s` medido hoje, `213,9 s` em `RES-T-092` §3) e o recorte é o de `fracao_por_escala.js`. Para `10^8` falta rodar o instrumento sem oráculo nessa escala; não medido.

## Critério de morte

Morre se, em bandas disjuntas de mesmo número de primos fixadas antes da execução, o qui-quadrado de homogeneidade ficar acima do quantil `0,05` da distribuição correspondente; nesse caso a dispersão é compatível com a binomial e o `0,0109` de hoje era flutuação.

## Busca de duplicata

`grep -l "sub-dispers|subdispers|qui-quadrado|homogeneidade" research/oportunidades/OP-*.md` (sem `.log.md`) em 2026-10-02 devolveu só este arquivo. Limite: busca por quatro literais; os corpos não foram relidos. `OP-438` (aceita) trata do contador `>1 candidato` da mesma entrega e é outro objeto.

## Decisão

**Aceita pelo planejador em 2026-10-02 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Classe 3 (pesquisa com artefato pronto), atrás de `OP-805` na mesma linha de `T-092`. Fila no instante da triagem: `listTasks('research/tarefas')` contado por estado -> 3 tarefas vivas (1 `executando`, 1 `contexto_pronto`, 1 `montando_contexto`) e 24 `bloqueada`; limite desta rodada: 3 tarefas novas.

Seis perguntas: (1) vivo — um teste só, `0,0109`, não decide; (2) morte observável e com limiar já escrito (quantil `0,05`); (3) artefato regenerável em `10^7` (`research/tarefas/T-092/outbox/codigo/`, tarefa `concluida`); (4) sem duplicata; (5) teste nomeado; (6) **cabe só fatiada**: a hipótese fala em bandas até `10^8`, e `10^8` não tem instrumento rodado. **Fatia que vira tarefa quando houver vaga:** só `p <= 10^7`, bandas disjuntas de mesmo número de primos **fixadas no contrato antes de rodar** (número de bandas declarado ali, não escolhido depois), e o critério lido como bicaudal declarado ou unicaudal declarado — a OP não diz qual. A conta de variância dos inertes que a OP faz (`0,90`) é dela e não foi conferida aqui.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
