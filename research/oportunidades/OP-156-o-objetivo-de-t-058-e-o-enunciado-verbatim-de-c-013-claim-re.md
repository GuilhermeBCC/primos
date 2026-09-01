---
id: OP-156
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: T-058
papel_alvo: diretor
criado_em: 2026-08-18
medido_em:
  - research/entregas/T-014-retratacoes.md@9f9120ced893
  - research/entregas/T-033-revisao-critica.md@3ab7a20cf930
  - research/ferramentas/validar.js@a38042ddbfe2
atualizado_em: 2026-08-31
---

# OP-156 — o objetivo de T-058 e o enunciado verbatim de C-013, claim RETRATADO: REGISTRY linha 22 e F-02 frontmatter listam C-013 em retratados, a linha 101 do mesmo REGISTRY ainda a marca com warning, e nada comparou o objetivo da tarefa contra o registro de retratacao antes de ela entrar na fila

## Oportunidade

O objetivo de `T-058` — *"sob detrend linear (`μ·π(X)`) em `Σa_p/√p`, o expoente `θ` medido
converge a `0.894`"* — é o enunciado **verbatim** de `C-013`, e `C-013` é claim **retratado**;
o portão de precedência (`montador-contexto.md` §2) só existe em prosa de papel, e nenhuma
ferramenta compara o objetivo de uma tarefa contra o registro de retratação antes de ela
entrar na fila.

## Por que vale

O que foi medido, por fonte:

| fonte | linha | o que diz |
|---|---|---|
| `obsidian/brain/REGISTRY.md` | 101 | `C-013 \| θ_EC(Σa_p/√p, detrend linear) = 0.894 \| ⚠️ \| Drift residual é logarítmico \| 14/mai` |
| `obsidian/brain/REGISTRY.md` | 22 | "**Claims retratados**: C-012, C-013 (R-09, R-10)" |
| `obsidian/brain/REGISTRY.md` | 21 | "Claims confirmados: C-010–C-019 (**exceto C-012, C-013 retratados**)" |
| `obsidian/brain/fronteiras/F-02_curvas_elipticas.md` | 7 | `retracted: [C-012, C-013]` |
| `obsidian/brain/fronteiras/F-02_curvas_elipticas.md` | 30 | `~~C-013~~ "θ_EC = 0.894 mede GRH" — RETRATADO.` — **no original o `C-013` vem entre colchetes duplos de wikilink**; removidos aqui, e declarados, porque `validar.js` resolve wikilink dentro de citacao verbatim e reprova o preflight (`OP-120`). Adulterar a citacao em silencio e o defeito que `OP-120` mede; declarar a elisao nao e |
| `obsidian/brain/.research/RETRACTIONS.md` | — | **não contém** `C-013` nem `0.894`; o `R-10` do ledger fala de `"θ_S1=0.363"`, número e estimador diferentes |

A comparação entre o objetivo da tarefa e a linha 101 do `REGISTRY` é literal: os dois dizem
`Σa_p/√p`, `detrend linear` e `0.894`. Não é proximidade temática — é o mesmo enunciado.

O estimador também está retratado por conta própria: `C-012` (*"Σa_p/√p é soma correta para
M₂ EC"*) caiu por `R-09`, e o próprio produtor declarado no critério de morte imprime a
retratação na tela — `obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp:288`
escreve `θ_EC (Σa_p/√p, ANTIGO): 0.894 (era soma ERRADA!)`.

E o mecanismo já foi medido e **confirmado** contra a linha: `C-108` (`REGISTRY.md:110`)
mostra que `S(X)=Σa_p/√p` mede a variância trivial diagonal `Σa_p²/p ~ X/ln X`, invariante à
ordem, o que força `θ→0.5⁻` **com ou sem GRH**. Ou seja: a resposta que `T-058` iria medir
não distingue as saídas (2) e (3) de `OP-053`, porque o estimador não carrega o sinal que a
escolha exige.

Há ainda divergência numérica não comparada dentro do próprio lado retratado: o documento
base de `C-013` (`resultados_m2_ec_logdetrend_2026-05-17.md`) mede **`0.893`** para LINEAR e
chama o método de *"insuficiente"*, enquanto `resultados_m2_ec_2026-05-16.md:47` e a linha 101
do `REGISTRY` guardam **`0.894`**. O mesmo documento base já dá `θ_LOG = 0.547` como melhor
resultado — isto é, a base citada como evidência de `C-013` é a que a substitui.

Aplicando `montador-contexto.md` §2, a leitura conservadora prevalece na divergência entre a
linha 22 (retratado) e a linha 101 (⚠️): **retratado**. Logo *"a linha está morta antes de
nascer; registre e não monte"* — e `T-058` foi bloqueada por isto.

O que se perde ao não fazer: a tarefa volta à fila na próxima reescopagem e outro montador
refaz a mesma varredura à mão. O portão que a barrou é prosa de papel, não código: `T-058`
atravessou proposta (executor de `T-045`), confirmação (`agente-5`) e criação sem que nada
comparasse o objetivo contra `RETRACTIONS.md`/`REGISTRY.md`.

## Custo estimado

Baixo para o conserto de fila (decidir o destino de `T-058`: reescopar para o estimador que
`C-108` indica, ou cancelar por já respondida).

Médio para o conserto estrutural — dar ao portão de precedência um instrumento: uma checagem
que, na criação da tarefa, case constantes e termos técnicos exatos do objetivo contra
`REGISTRY.md` e `RETRACTIONS.md`. Fica caro por dois motivos já medidos: as duas cópias do
ledger divergem (`OP-137`) e a varredura por lista de grafias perde ocorrências quando não
cobre unicode, ASCII e LaTeX (`OP-074`, `OP-093`, `OP-147`) — foi por isso que aqui a busca
foi por constante (`0.894`) e por ID (`C-013`), e não por tema.

## Critério de morte

A tarefa derivada falha se, com o objetivo de `T-058` como entrada, a checagem automática
**não** apontar `C-013` — ou se apontar `C-013` para objetivos que não citam nem `0.894`
(também nas grafias `0,894` e `0.893`), nem `Σa_p/√p` (também `\sum a_p/\sqrt p`,
`Sigma a_p/sqrt p`), nem `C-013`/`C-012`/`R-09`.

## Busca de duplicata

Buscado por constante e por ID, não por tema:

- `grep -rn "0\.894"` no repositório: 30 ocorrências fora de `research/tarefas/`, das quais as
  de `obsidian/brain/` e `obsidian/labs/` fixam o valor em `C-013`/`m2_ec_fast.cpp`;
- `grep -rn "C-013"`: 20 ocorrências fora de `research/tarefas/`;
- `RETRACTIONS.md` inteiro lido (2.593 B, 13 entradas) — sem `C-013`, sem `0.894`, sem `θ_EC`.

Encontrado como **precedente parcial, não duplicata**:

- `research/entregas/T-014-retratacoes.md` §Achado 2 — mede a mesma contradição interna do
  `REGISTRY` (linha 21/22 contra linha 101) e a classifica em *"(c) contradição vigente —
  **não tocar**, revisão científica"*. Mede o `REGISTRY`; **não** toca em tarefa da fila;
- `research/entregas/T-033-revisao-critica.md` — registra que a escolha `C-012`/`C-013`
  continua sendo do dono e que a entrega deliberadamente **não** escolheu; anota a linha 101
  como incoerente com o próprio documento base. Também não alcança a fila.

Nenhum dos dois cobre o que esta oportunidade mede: que uma tarefa **nova** entrou na fila
com o enunciado retratado como objetivo, e que o portão que deveria barrá-la não tem
instrumento. Por isso `papel_alvo: diretor` — `T-058` está bloqueada e a saída (reescopar ou
cancelar/decompor) é dele.

## Decisão

**Recusada pelo planejador em 2026-08-31.** `papel_alvo: diretor` — a saída pedida (reescopar ou cancelar/decompor T-058) é decisão do diretor sobre uma tarefa já existente, não uma nova tarefa que o planejador deva criar; e a fila de tarefas está no teto (22/12), sem vaga para o conserto estrutural do portão de precedência que a oportunidade também propõe. Fica registrada para o diretor decidir o destino de T-058.
