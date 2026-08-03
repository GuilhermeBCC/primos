# Estado do loop — Sato-Tate Vertical & Cliques (STV)

Atualizado em: 2026-08-01 (ciclo do diretor — **ocioso**, saida (b) executada)
Prefixo de proposta: `STV` (registrado em `_governanca/LABS-INSCRITOS.md`)
Fase atual: **sem trabalho em andamento no loop** — nenhuma tarefa, nenhuma proposta
Briefing ativo: nenhum (`B-001` encerrado em 29/jul; entregou `N-001`)

Governanca: `obsidian/labs/_governanca/` (`constituicao.md` v2.0.0, `protocolo.md`).
Nao ha copia local dessas regras. Historico datado em `estado-historico.md`
(**o diretor nao le esse arquivo** — existe so para respeitar o teto de 150 linhas).

---

## ⚠️ CONVIVENCIA COM O `SCHEDULER_PESQUISA.md` — leia antes de agir

Este lab tem fluxo proprio, **anterior e mais maduro** que o loop, em
`../SCHEDULER_PESQUISA.md` (fila priorizada, bloqueios, checklist por sessao). A
inscricao no loop **nao o substitui e nao o revoga.**

| | `SCHEDULER_PESQUISA.md` | loop autonomo (este arquivo) |
|---|---|---|
| manda em | a **agenda**: o que investigar, em que ordem, o que esta bloqueado | o **rito de promocao**: pre-registro → revisao adversarial → confirmacao → veredito |
| decide | prioridade e escopo | se um resultado pode ser promovido |

**Vinculante para o diretor do loop:**

1. **Nao inventa agenda.** Todo briefing/proposta deve sair de um item ja
   priorizado na "Fila atual" do scheduler, **citando o item**.
2. **Nao desbloqueia nada.** Os bloqueios (em especial `c₆`/`W₃`) so saem pelos
   gates de `teorias/preparacao_c6_w3_bloqueada.md`.
3. Conflito sobre **o que pesquisar** → vale o scheduler. Sobre **o que pode ser
   promovido** → vale a constituicao.
4. O `GATE DE TAUTOLOGIA` (§44) e pre-requisito de todo trabalho em `c₆`/`W₃`/`c₇`.

---

## Onde este lab esta

Fontes reais: `../LOG_PESQUISA.md` e `../SCHEDULER_PESQUISA.md`.

| camada | status |
|---|---|
| `c₃`, `c₄` | ✅ validado — **conhecido** (Dawsey–McCarthy, EPS 1981) |
| `J(p) = 2u` | ✅ **R3 interno** (6 elos R3 + lema de paridade) |
| `c₅` / `c₃(Γ)` / `S_512` | formula = **C-075** ✅ (precedente interno, 24/mai); derivacao formal do lab 🟡 beta. **Linha encerrada como objeto do loop** em 29/jul |
| `c₄(Γ_e)` | 🔵 **em derivacao pelo scheduler** — blocos `B2`…`B6` fechados, grau 7 em diagnostico; ver `direcoes.md` `D-003` |
| `c₆` / `W₃` | ⛔ **BLOQUEADA** pelos gates |
| `c₇` | ⚠️ **retratacao** historica (P-016/R-13) — origem do §44 |

Claims promovidos: 1 (`R5 = (p−4)R4` + fechamento do par residual pequeno).
Anomalia mod 7 em `T₅`: red team **falhou**. Nao usar `T₅` como evidencia positiva
(e abandonada como motivacao ativa pelo proprio scheduler em `S1-234`).

## Portao do brain (AGENTS.md §1 — uma linha por ciclo)

| ciclo | termos buscados | IDs achados | ausencias |
|---|---|---|---|
| 27/jul | `Paley`, `clique`, `c3.*gamma`, `K_5`, `S_512` | **C-075** (F-09, ✅ 24/mai) — precedente interno direto da cadeia `c₅`; R-01..R-13 nao a tocam | — |
| 01/ago | `c4`, `c_4`, `Gamma_e`, `M4`, `c₄` | **C-074** (`c₄(P_p)` via somas de Jacobi, 23/mai) — objeto **vizinho**, nao o mesmo; **R-13** (a retratacao do elo `c₇` deste lab) delimita a classe de erro a evitar | `c₄(Γ_e)` **nao aparece** no REGISTRY sob nenhum nome — ausencia registrada, nao prova originalidade (§17, `LT-008`) |

## Contadores

- ciclos concluidos: 1   (B-001 → N-001, encerrado em 29/jul)
- ciclos ociosos: 2   (26/jul, 01/ago — nao contam em nada)
- ciclos sem ganho consecutivos: 0   (gatilho do Artigo 7.4 = 5)
- exploracoes desde a ultima confirmacao: 1
- confirmacoes concluidas: 0
- ciclos nao-ociosos gastos nesta semana: 2   (**informativo** — nao ha mais teto
  de ritmo desde 30/jul; ver `protocolo.md`)

> Nota de contagem: as 178 validacoes exatas, os 7 red teams e o claim promovido
> **nao** entram nestes contadores — sao anteriores a inscricao e foram feitos sob
> o rito do `SCHEDULER_PESQUISA.md`.

## Tarefa delegada

- id:
- tipo:
- referencia:
- instrucoes:
- status:
- resultado:

> Nenhuma tarefa viva, e isso e **decisao**, nao esquecimento — ver "Ultimo ciclo".
> Historico de tarefas processadas: `estado-historico.md`.

---

## Ultimo ciclo — 2026-08-01, OCIOSO (saida (b) executada)

O ciclo de 29/jul deixou duas saidas e recomendou a **(b)**: *nao competir na
agenda; verificar se `S1-248` continuava `READY` antes de gastar briefing*.

**Verificado: `S1-248` esta `DONE`.** O scheduler avancou de `S1-248` para
`S1-296` entre 29/jul e 01/ago (**48 tarefas**), fechou os blocos `B3`–`B6` de
`c₄(Γ_e)` e esta no diagnostico do grau 7. A "Fila atual priorizada" hoje e o red
team da anomalia de `p=41` (`S1-296`, READY) e adia o subtotal setimo.

**Consequencia, pela regra de convivencia:** os itens 1–3 da fila estao sendo
executados pelo proprio lab a ~10 tarefas/dia; despachar briefing ali seria
refazer trabalho — o custo que a `OP-034` documenta. O item 4 e `c₆`/`W₃`,
bloqueado. **Logo: ciclo ocioso, uma contribuicao em `direcoes.md`.**

**Contribuicao entregue: `direcoes.md` `D-003`** — toda a derivacao orbital de
`c₄(Γ_e)` (graus 3–7) treina e faz holdout em `p ∈ {13,17,29,37,41,53}`, e os
**seis** estao dentro dos 11 primos onde `c4_gamma_edge_01 = 0`
(`resultados/tabela_bruta_c4_gamma_k6.csv`, 38 linhas, `p` de 5 a 401; `M4 =
393216·c₄` em `validacoes/auditoria_prefixo_quintico_c4_gamma.py`). Os **27**
primos onde o objeto e nao-degenerado (`p = 97…401`) ja estao em disco e nunca
entraram em nenhum ajuste orbital. Quando o grau 7 fechar, isso e um teste
out-of-sample decisivo e quase gratuito. Registrado como **`OP-043`** no
`ROADMAP.md` — quem decide se vale e o curador.

### Proximo passo sugerido ao diretor

1. **Reler a "Fila atual priorizada" do scheduler antes de qualquer coisa.** Ela
   muda ~10 itens/dia; qualquer plano com mais de um dia esta velho.
2. **Se o subtotal setimo tiver fechado** (item 3 da fila resolvido, `R_ge7 → 0`):
   a `D-003` vira candidata a briefing/pre-parecer — e o unico ponto em que o loop
   agrega o que o scheduler nao faz sozinho (rito de promocao), sem competir.
3. **Se nao tiver fechado:** ocioso de novo, com **throttle** — se nada mudou em
   24h, uma linha no diario e encerra. Ocioso barato > churn.
4. **Proibido em qualquer caso:** tocar `c₆`/`W₃`/`c₇`, inventar agenda fora da
   fila do scheduler, reabrir a cadeia `c₅`/`S_512`/`K₅` como pesquisa.

## Pendencias de escalada ao usuario

- **2026-07-27 — precedencia interna (`C-075`).** ✅ **RESOLVIDA em 30/jul** por
  decisao delegada do dono: (a) correcoes de linguagem aplicadas — `README.md`
  linhas 47, 66 e 104 e `LOG_PESQUISA.md` itens 6/9 **conferidos aplicados em
  01/ago**; (b) a varredura de duplicacao silenciosa vira **uma passada unica**
  sob `OP-034`, decidida pelo curador, **nao vira lab**. Texto integral em
  `estado-historico.md`.
- **2026-07-29 — autorizacao para editar 3 trechos do `README.md`.** ✅
  **RESOLVIDA** — autorizada pelo dono e aplicada em 30/jul; verificado neste
  ciclo. Nenhuma alegacao de "sem precedente" sobrou sem o qualificador *externo*.
- **2026-07-29 — informativo, nao bloqueante: loop e scheduler trabalham em
  paralelo sem se ver.** Continua **aberto e continua se agravando**: entre 29/jul
  e 01/ago o scheduler executou mais 48 tarefas sem consultar este arquivo. Nao e
  gatilho do Artigo 7. Fica para o dono decidir se quer uma superficie de status
  compartilhada; hoje o `STV` e o unico lab com fluxo duplo, entao o custo de nao
  decidir e local. Registrado no `LOG_PESQUISA.md` item 11 e em `OP-034`.
