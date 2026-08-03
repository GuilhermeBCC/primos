# Orcamento do loop (global)

Somente o usuario altera este arquivo (protegido por "ask" em
`.claude/settings.json`). Vale para todo lab inscrito em `LABS-INSCRITOS.md`.

## Limites vigentes

Por lab, salvo onde indicado:

- **teto de ciclos por semana: NAO HA** (removido pelo dono em **2026-07-30**).
  Nem por lab, nem global. **Nenhum lab pausa por ritmo.**
  Motivo: o teto estava contraditorio entre tres documentos (este dizia 20,
  `protocolo.md` e `LABS-INSCRITOS.md` diziam 10), e a leitura conservadora
  mantinha o `MER` **pausado como 10/10** enquanto a contradicao nao era resolvida —
  ou seja, o teto estava custando pesquisa parada, que e exatamente o oposto do
  objetivo do projeto. O controle de custo continua sendo **quantos labs o dono
  inscreve**: inscrever um lab **e** a decisao de gasto. Nenhum agente inscreve;
- maximo de tentativas por proposta: **2** — **MANTIDO** (e o Artigo 6.3 da
  constituicao, nao ritmo);
- proporcao exploracao:confirmacao: **NAO HA** (removida pelo dono em
  2026-07-26, junto com a reescrita do Artigo 6.1). O antigo teto de "1
  exploracao a cada 2 confirmacoes" criou um impasse estrutural que travou o
  lab `MER` por dias: todas as propostas foram retiradas na revisao antes de
  gerar confirmacao, entao nenhuma exploracao nova era liberada e o lab nao
  conseguia se destravar sozinho. O Artigo 6.1 agora garante a exploracao de
  bootstrap e nao impoe proporcao;
- limite computacional padrao por experimento: **ate 10^7** (acima disso,
  escalar ao usuario);
- replicas minimas por modelo nulo: **1000**; seeds independentes minimas:
  **20** (AGENTS.md §28).

## Modelo por fase

- exploracao: Sonnet;
- confirmacao: Opus;
- revisao adversarial: Opus em contexto limpo;
- direcao e julgamento: Fable.

## Regra de esgotamento

**Nao existe mais esgotamento por ritmo** (30/jul). Nenhum lab pausa por ter
gasto ciclos, e o diretor **nao conta ciclos da semana** para decidir se pode
delegar. O contador no `estado.md` de cada lab vira **informativo**, nao trava.

**O que continua parando um lab**, e nada disto e ritmo:

- qualquer condicao do **Artigo 7** (escalada obrigatoria ao dono);
- **5 ciclos consecutivos sem ganho** (Artigo 7.4);
- **2 tentativas gastas** numa mesma linha (Artigo 6.3) => arquiva com nota;
- **nota vencida** pelo Artigo 6.4 sem `## Desfecho` preenchido => o preflight
  bloqueia ate converter ou arquivar.

Ou seja: o loop passa a ser limitado por **conclusao**, nao por relogio. Um lab
que fecha o que abre roda quanto precisar; um lab que so acumula exploracao
trava sozinho no 6.4.

## Historico

- 2026-07-19 — valores provisorios definidos na materializacao do lab `MER`
  (10 ciclos/semana, 2 tentativas, 1:2, teto 10^7), confirmados pelo dono.
- 2026-07-26 — promovido a orcamento GLOBAL ao lado da constituicao v2.0.0.
  Acrescentados o teto global de 25 ciclos/semana e os minimos de replicas e
  seeds (este ultimo importado do AGENTS.md §28, que o loop vinha
  descumprindo: a confirmacao de `MER-P-004` rodou 1000 replicas com um unico
  seed).
- **2026-07-30 — TETO DE CICLOS REMOVIDO pelo dono**, por instrucao explicita.
  Contexto: a autoavaliacao (`_autoavaliacao/`) mediu 7 ciclos do `IPR` com 0
  propostas e identificou que o gargalo do loop nao era falta de freio, era
  falta de **forcamento de conclusao**. O teto, alem de nao ajudar, estava
  contraditorio entre tres documentos e mantinha o `MER` pausado sem motivo.
  Substituido pelo forcamento do Artigo 6.4 (mecanico desde 30/jul) e pela
  ordenacao por fechamento. **Mantidos de proposito:** as 2 tentativas do
  Artigo 6.3, os minimos de 1000 replicas e 20 seeds (§28) e o limite
  computacional por experimento — sao pisos de **rigor** e de **custo de
  maquina**, nao de ritmo, e nada nesta mudanca os afrouxa.
