# Proposta P-016: Retratação R-13 (fórmula "exata" de c₇) + Gate de Tautologia Polinomial

**Data:** 2026-07-20
**Autor:** Guilherme Farias Lima (auditoria e contra-auditoria pelo agente Fable 5)
**Status:** AGUARDANDO APROVAÇÃO (§41)
**Frente:** F-09 (Álgebra Aritmética de Cliques)
**Origem:** auditoria de recuperação de `labs_archive/c7_paley_modular`

> **Status do agente:** NÃO editei `REGISTRY.md`, `RETRACTIONS.md` nem `brain.db`.
> Esta proposta contém (1) uma retratação já contra-auditada, (2) uma regra de processo,
> (3) correções documentais em labs — as duas últimas dentro da alçada do agente mediante
> "ok" do Guilherme; a primeira exige enação via Painel.

---

## 1. Sumário

A auditoria da pasta arquivada `c7_paley_modular` encontrou uma **retratação R3→R0
documentada em 2026-06-06 que nunca chegou aos ledgers do projeto** — não está no
`REGISTRY.md` (que vai de R-01 a R-12) nem em `.research/RETRACTIONS.md`. Como ambos são
declarados **append-only** e contados como "rigor científico documentado", trata-se de um
buraco na SSoT, não de mera pendência de organização.

A proposta pede: **(A)** registrar a retratação como **R-13**; **(B)** promover a lição
metodológica a **regra de processo** no `AGENTS.md`; **(C)** correções documentais nos labs.

---

## 2. O caso (fatos)

| Data | Evento |
|---|---|
| 2026-06-01 | Declarada **R3 completa** fórmula "exata" para $c_5(\Gamma)$: erro absoluto **zero** em 35 primos, **5 predições cegas out-of-sample** ($p$=353, 373, 389, 397, 401), LLL em inteiros exatos. |
| 2026-06-06 | **RETRATADA para R0** por `c7_independent_audit.py` (8 camadas, ground truth por contagem bruta). |
| 2026-07-20 | Auditoria de arquivo detecta que a retratação **nunca foi registrada**. Contra-auditoria §29 executada e **confirmada**. |

**Causa raiz:** a órbita `0_rep0x0_sz1` foi interpretada como $c_5(\Gamma)$, mas armazena
$T[0]$ — o valor da WHT no índice zero, $=(p-2)(p-3)(p-4)(p-5)(p-6)$. As órbitas usadas
($O_{256}$, $O_{11}$) também são polinômios puros em $p$:

$$O_{256} = -30p^4+540p^3-3570p^2+10260p-10800, \qquad O_{11} = 30p^3-540p^2+3210p-6300$$

Logo $3T[0]-2O_{256}+10O_{11} = 3p^5-315p^3+14712p-43560$ é **identidade polinomial**,
verdadeira para todo $p$ — sem traços de Frobenius, sem símbolos de Legendre.

---

## 3. Contra-auditoria da retratação (§29) — **CONFIRMADA**

§29 exige validar a própria retratação antes de rebaixar um R3. Executada em 2026-07-20
com aritmética exata (BigInt), 5 camadas:

| # | Camada | Resultado |
|:-:|---|---|
| 1 | Identidade em $p$ primo (34 do dataset) | 34/34 exata |
| 2 | **$p$ NÃO-primo** (4, 8, 9, 10, 12, 15, 100, 121, 200, 1000, 123456) | **11/11 exata** |
| 3 | $p$ negativo e $p=0$ | 4/4 exata |
| 4 | Polinômio diferença LHS−RHS em $p=0..8$ | **identicamente nulo** |
| 5 | Controle negativo (1 coeficiente alterado) | rejeitado em 45/45 pontos |

**Veredito §29:** a identidade é formal em $\mathbb{Z}[p]$; vale para composto, negativo e
zero. Não pode codificar aritmética de $\mathbb{F}_p$. **A retratação procede.**
(Camada 1 usa 34 primos — a lista disponível em `w3_invariants_34primes.json`; o LOG
original cita 35. Divergência imaterial para o veredito, mas anotada por §43.)

---

## 4. (A) Linha proposta para o REGISTRY — R-13

| ID | Afirmação retratada | Data | Causa | Evidência |
|----|---------------------|------|-------|-----------|
| R-13 | "Fórmula exata de $c_5(\Gamma)$ / c₇: $3c_5(\Gamma)-2O_{256}+10O_{11}=3p^5-315p^3+14712p-43560$ (R3, 01/jun)" | 06/jun/2026 (registro 20/jul) | Erro **semântico**: $T[0]$ da WHT identificado como $c_5(\Gamma)$. As órbitas usadas são polinômios puros em $p$ → identidade formal em $\mathbb{Z}[p]$, sem conteúdo aritmético. Sobreviveu a 5 predições cegas out-of-sample com erro zero. | `labs_archive/c7_paley_modular/c7_independent_audit.py`; contra-auditoria §29 (5 camadas, BigInt) em `NOTE_ARQUIVO.md` |

Espelhar em `.research/RETRACTIONS.md` (append-only).

**Nota de escopo:** R-13 **não** afeta nenhum claim confirmado — a fórmula nunca chegou ao
REGISTRY (blindagem §41 funcionou). O problema é ausência de registro da retratação, não
contaminação de claims.

---

## 5. (B) Regra de processo proposta — Gate de Tautologia Polinomial

**Justificativa (a lição que custou um R3):**

> Validação **out-of-sample com erro zero NÃO protege contra erro semântico.**
> A fórmula acertou 5 primos externos cegos com erro exatamente 0 e era vazia, porque a
> quantidade medida não era a que se pensava. Nenhum protocolo estatístico detecta isso.

Isto é análogo ao §43 (código correto, documentação errada), mas de outra classe:
**código correto, semântica errada**. Os controles existentes (§28 seeds, §31
reprodutibilidade, §33 red team) não cobrem.

**Regra proposta (§NN — Gate de Tautologia):**

> Toda fórmula fechada que pretenda descrever uma quantidade **aritmética** (dependente de
> $\mathbb{F}_p$, traços de Frobenius, símbolos de Legendre, contagens modulares) deve,
> antes de qualquer promoção a R2+:
> 1. ser **avaliada em $p$ não-primo** (e, quando fizer sentido, em $p$ negativo e $p=0$);
> 2. **falhar** nesses pontos. Se a fórmula continuar valendo, ela é uma identidade
>    polinomial/formal e **não tem conteúdo aritmético** — rigor máximo R0;
> 3. em buscas orbitais/espectrais, **excluir a priori** as componentes que forem
>    polinômios puros na variável de escala.

**Implementação já disponível:**
`labs/sato_tate_vertical_cliques/validacoes/detector_tautologia_polinomial.js`
— inclui auto-teste com ground truth (§30) usando as órbitas c₇ conhecidamente ruins.

---

## 6. (C) Correções documentais (alçada do agente, mediante ok)

| # | Alvo | Ação | Status |
|:-:|---|---|:-:|
| 1 | `labs_archive/c7_paley_modular/NOTE_ARQUIVO.md` | Nota de arquivo: retratação, contra-auditoria, paths quebrados, ativos aproveitáveis | ✅ criado |
| 2 | `labs/sato_tate_vertical_cliques/validacoes/detector_tautologia_polinomial.js` | Detector permanente com auto-teste | ✅ criado |
| 3 | `labs/sato_tate_vertical_cliques/validacoes/auditoria_tautologia_c6_resultado.md` | Auditoria do W₃: **PASSOU**, 0 tautológicos | ✅ criado |
| 4 | `AGENTS.md` | Inserir §NN (Gate de Tautologia) | ⏳ aguarda aprovação |
| 5 | `labs/sato_tate_vertical_cliques/LOG.md` (entrada 06/jun) | Nota de clarificação na declaração "c₆ Modular & W₃ Identificado" — foi escrita **antes de validação** e o próprio lab depois a bloqueou (`teorias/preparacao_c6_w3_bloqueada.md`) | ⏳ aguarda aprovação |
| 6 | READMEs da escada de Paley | Corrigir $c_3$: $(p-3)/48 \to (p-5)/48$; $c_5$: divisor $/20 \to /40$; reconciliar "147 primos"; IDs C-074/C-075 errados | ⏳ aguarda aprovação |

> Itens 5 e 6 seguem §43: LOGs históricos são **clarificados com nota**, não reescritos.

---

## 7. Ativos recuperados (subproduto positivo)

1. **Banco de órbitas intacto** — 35 primos × 12208 órbitas, 7,7 MB, em
   `labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/exp16_wht5_results.json`.
   Os scripts do arquivo c₇ apontam para o caminho antigo (`labs/c6_paley_modular/…`),
   que não existe mais — documentado na nota de arquivo.
2. **Pré-filtro herdado:** das 12208 órbitas, **1062 são polinômios puros** (excluir) e
   **11146 têm conteúdo aritmético** (material real para c₆/c₇).
3. **Template de auditoria:** `c7_independent_audit.py`, 8 camadas com ground truth bruto.
4. **Verificação limpa do c₆:** dataset W₃ auditado — 5 campos aritméticos, 0 tautológicos.
   Evidência **positiva** para a escada de Paley (não valida $W_3(p)$; descarta a classe de
   erro que destruiu o c₇).

---

## 8. Red Team desta proposta

| Pergunta | Resposta |
|---|---|
| A retratação pode estar errada (§29)? | Não — contra-auditoria em 5 camadas, aritmética exata, com controle negativo que discrimina. A camada 4 é prova formal, não amostragem. |
| Registrar R-13 hoje reescreve história? | Não. A data do evento (06/jun) é preservada; a data de registro (20/jul) é anotada separadamente. Append-only respeitado. |
| Algum claim confirmado cai? | Nenhum. A fórmula nunca entrou no REGISTRY — §41 funcionou. |
| O gate de tautologia gera falso positivo? | Risco baixo e controlado: só sinaliza resíduo < 1e-9 (ajuste polinomial essencialmente exato). No W₃ real os resíduos são ≈ 1.0 — quatro ordens de margem. Auto-teste obrigatório antes de cada uso. |
| A verificação do c₆ prova que W₃ é modular? | **Não.** Descarta apenas a classe de erro do c₇. $W_3(p)$ permanece bloqueado por `preparacao_c6_w3_bloqueada.md`. |
| Por que a retratação se perdeu? | O lab foi arquivado no mesmo período (06/jun) e a consolidação de `c6_paley_modular` moveu os artefatos. Sugere um gate adicional: **arquivar um lab exige checar retratações pendentes**. |

---

## 9. Ação solicitada

1. **Aprovar R-13** e enactar via Painel em `REGISTRY.md` + `.research/RETRACTIONS.md`.
2. **Aprovar §NN (Gate de Tautologia)** no `AGENTS.md`.
3. **Autorizar** os itens 5 e 6 da §6 (clarificações e correções de fórmula nos labs).
4. **Considerar** o gate de arquivamento sugerido na §8 (checar retratações pendentes antes
   de arquivar um lab).
