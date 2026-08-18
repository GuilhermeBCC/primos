# LOG DE PESQUISA — Oscilação de Mertens e correção de 2ª ordem de `total_inf`

> **Regra:** todo agente DEVE ler este arquivo ANTES de propor qualquer
> experimento neste lab. Ele existe para impedir que se repita uma técnica já
> marcada como falha (`AGENTS.md` §1).
> **Governança:** `obsidian/labs/_governanca/` (constituição, protocolo, orçamento).
> **Código:** `codigo/` — scripts permanentes. Descartáveis em `pesquisa/lab/scratch/`.
> **Prefixo de propostas:** `MER-P-NNN`.

---

## Inventário de hipóteses

| # | Hipótese | Status | Testável? |
|---|---|:---:|:---:|
| H0 | Recorrência exata `R(p_k) = R(p_{k-1})·(1 − 1/p_k)` | ✅ **CONFIRMADA por construção** | — (é identidade; serve de teste de consistência) |
| H1 | `R(p)·ln(p) → e^{−γ}` (escala principal de Mertens) | ✅ **ESTÁVEL** — e é teorema clássico | Não vale re-testar |
| H2 | `inf(p)·p·ln(p) → e^{−γ}` (escala do incremento) | ⛔ **NÃO TESTAR** — é corolário de H1 | Ver "O que NÃO fazer", item 1 |
| H3 | Resíduo tem termo `c/ln(p)²` | 🔴 **linha específica ENCERRADA** (expoente 3 vs 2) | Esgotada, 2/2 tentativas |
| H4 | Lacunas locais carregam a oscilação de 2ª ordem | 🟡 **ABERTA** — mas os 2 mecanismos óbvios morreram | Precisa de estatística nova |

---

## Cronologia

### 2026-07-19 — Materialização do loop autônomo

Criados constituição, protocolo, orçamento, estado. Briefing **B-001**
(estrutura do resíduo de 2ª ordem) → nota **N-001**.

**N-001 mediu** (faixa contaminada 10²–10⁶): `c/ln² + d/ln³` ajusta melhor que
`c/ln²` sozinho, **mas os coeficientes não estabilizam** entre janelas — sinal
de série assintótica truncada cedo.

### 2026-07-19/20 — MER-P-001 e MER-P-002: o expoente do resíduo absoluto

Hipótese: o expoente do resíduo absoluto é 3 (`c₃/ln³`), não 2.

- **MER-P-001 → DEVOLVIDA** (revisor, contexto limpo). Defeito D1: na faixa
  10⁶–10⁷ a alavanca de `ln(p)` é pequena demais (`ln` varia 13,8→16,1, fator
  1,17) para discriminar expoente 3 de 2. Diferença prevista entre os modelos:
  4,6–7,3% — dentro de qualquer tolerância de ruído.
- **MER-P-002 → DEVOLVIDA.** O problema de poder discriminante apenas *migrou*
  da escada de escalas para a regra r2. Segundo defeito (B2): a proposta dizia
  reaproveitar `research:nulos` "sem alteração", mas aquele script mede o
  coeficiente `c` de 2ª ordem auto-calibrado — **não** a vantagem preditiva do
  candidato. As nulas não testavam o que a proposta afirmava.

**Encerramento:** 2/2 tentativas (Artigo 6.3). Linha arquivada em definitivo.
Reabrir exigiria teto > 10⁷ — e pela literatura (L-001) o expoente 3+ **já é
conhecido**, então mesmo sucesso seria "validação numérica", nunca descoberta.

### 2026-07-20/23 — Impasse estrutural (Artigo 6.1)

Todas as propostas nascidas de N-001 foram retiradas antes de qualquer
execução → 0 confirmações → nova exploração bloqueada pelo teto "1 exploração
por 2 confirmações". **O lab não conseguia se destravar sozinho.** Ficou em
ciclos ociosos até o dono intervir em 25/jul.

Lição de processo: o impasse precisa ser *nomeado* em `estado.md` no primeiro
despertar em que se configura, não depois de dias de ociosidade.

### 2026-07-21/26 — Levantamentos bibliográficos (L-001 a L-004)

- **L-001** — Rosser–Schoenfeld (1962) e Dusart: o erro *relativo* do produto é
  `O(1/ln²)`, logo o absoluto é `O(1/ln³)` ou melhor. Confirma que a linha do
  H3 mirava resultado conhecido.
- **L-002/L-003** — atribuíram a Carella, depois a Diamond & Pintz, um mecanismo
  de "excesso de lacunas curtas e longas".
- **L-004 — RETRATAÇÃO.** Essa frase **não tem fonte primária**. Nem o abstract
  de Diamond & Pintz nem o de Carella mencionam lacunas; ela só aparece em
  resumos automáticos de busca. O mecanismo real documentado é uma **corrida de
  Chebyshev governada pelos zeros da zeta** (Lamzouri, IJNT 2016: sob RH+LI, o
  erro é positivo com densidade logarítmica 0,99999973, mesma distribuição
  limite da corrida `li(x)` vs `π(x)`, Rubinstein–Sarnak).

### 2026-07-25 — B-002/N-002: o que realmente carrega a oscilação

Definindo `O(p) = R(p)·ln(p) − e^{−γ}`, três famílias competiram no **mesmo**
conjunto de 78.473 pontos (≤ 10⁶, contaminado):

| preditor | R² sobre a flutuação (janelas > 10⁵) |
|---|---|
| erro de contagem `E* = (π(p) − li(p))·ln(p)/√p` | **0,982 – 0,987** |
| desequilíbrio agregado de lacunas | 0,04 – 0,35, instável |
| lacuna local `gap`, `gap/ln` | **0,000 – 0,012** |

Ground truth verificado: `π(10⁶) = 78498` ✅.

### 2026-07-25/26 — MER-P-003 e MER-P-004

- **MER-P-003 → DEVOLVIDA.** Defeito D-1: contraste candidato/nulo **não
  aninhado**. O nulo tinha base de tendência `{1, 1/ln, 1/ln²}`; o candidato só
  `{1, E*}`. Como `E*` é `O(1)` sem tendência, o candidato não conseguia
  representar a tendência que domina `O`, e a regra do Artigo 3.1 ou reprovava
  por artefato ou aprovava por identidade.
- **MER-P-004 → APROVADA** (primeira aprovação do lab) com modelos aninhados,
  janela de calibração vizinha e ensaio de extrapolação. O revisor endureceu em
  vez de devolver: R² cravado como *detrended*, piso 0,5 → 0,75, convenção de
  `li` fixada, regra r13 (`b < 0`) acrescentada.

### 2026-07-26 — **VEREDITO: REFUTADO** ⛔

Primeira confirmação concluída do lab. 10 de 13 regras passaram.

| regra | exigido | observado |
|---|---|---|
| r10 percentil vs nulas Cramér | ≥ 99 | **65,3** |
| r11 percentil vs nulas paridade | ≥ 99 | **45,9** |
| r8 MAE em T1 | ≤ 6,244e-6 | 6,526e-6 (marginal) |

Na faixa **limpa** 10⁶–10⁷, fora da amostra: `r2Candidato = 0,965/0,967` contra
`r2Lacuna = 0,00044/0,00015`. Separação de três ordens de grandeza — **e ainda
assim refutado**, porque a vantagem preditiva real (0,381) é típica do que
sequências pseudo-primas de mesma densidade produzem.

**Causa:** a relação decorre de uma quase-identidade analítica
(`ln ∏(1−1/q) = −Σ1/q − …`, ligada por somação parcial à função de contagem)
válida para *qualquer* sequência. Guarda numérica cumprida com ~7 ordens de
folga — a refutação não tem nada a ver com ruído numérico.

Diagnóstico secundário: `razaoViesRuidoNuloTeste = 2,011` explica r8 (viés de
extrapolação ≈ 2× o ruído residual), mas **não** r10/r11, que são robustas a
isso. A refutação não é artefato.

### 2026-08-03 — T-008 falhou operacionalmente; D-005 permanece sem evidência

O diretor processou `T-008` como `falhou`: o executor excedeu seis horas e não
deixou nota `N-003`, checkpoint, log ou artefato `B003-*` em
`pesquisa/lab/scratch/`. A busca em disco foi negativa. Portanto:

- **resultado científico:** nenhum; o timeout não confirma nem refuta D-005;
- **custo protocolar:** 1ª de 2 tentativas de D-005 consumida (Artigo 6.3);
- **faixa e promoção:** nenhuma faixa nova comprovadamente tocada e nada a
  promover;
- **próxima tentativa:** somente um novo `B-004`/`T-009`, com checkpoint
  incremental e orçamento progressivo; será a 2ª e última tentativa.

No mesmo despertar foi executado o passe obrigatório de consolidação: os
estados extensos foram preservados em `pesquisa/estado-historico.md` e
`pesquisa/direcoes-historico.md`; os arquivos vivos foram condensados; a
instrução duplicada de `LT-004` foi absorvida por `LT-002`. A consolidação não
conta como tentativa nem como ciclo sem ganho e, por isso, nenhuma tarefa foi
despachada neste passe.

---

## O que NÃO fazer

1. **Não testar H2.** `inf(p) = R(p⁻)/p` ⟹ `inf(p)·p·ln(p) = R(p⁻)·ln(p)`, que
   converge por H1. É corolário algébrico, não hipótese empírica. Testá-lo
   confirmaria uma identidade — o mesmo erro que matou MER-P-004.
2. **Não reabrir o expoente do resíduo absoluto.** 2/2 tentativas, arquivado.
   Exigiria teto > 10⁷ e o resultado já é conhecido (L-001).
3. **Não usar `research:nulos` como evidência de uma proposta sem recalcular a
   estatística da proposta.** Ele mede o coeficiente `c` de 2ª ordem
   auto-calibrado, não a vantagem preditiva de um candidato arbitrário. Isso
   matou MER-P-002 (defeito B2).
4. **Não reciclar a correlação bruta gap/oscilação.** Já medida três vezes,
   sempre ~0 (`avancos.md`, N-001, N-002).
5. **Não citar "excesso de lacunas curtas e longas" como mecanismo da
   literatura.** Não tem fonte primária (L-004). O mecanismo documentado é a
   corrida de Chebyshev.
6. **Não confundir ajuste bom com evidência.** R² = 0,96 fora da amostra em
   faixa limpa não distinguiu lei de identidade. O único teste que distinguiu
   foi o das nulas.
7. **Não tocar a faixa 10⁶–10⁷ em exploração.** Era a única limpa; foi gasta em
   MER-P-004. Qualquer confirmação futura precisa de faixa nova (> 10⁷ exige
   aprovação do dono).
8. **Não lançar computação longa sem checkpoint incremental e orçamento por
   escala.** `T-008` excedeu seis horas e terminou sem nota, log ou artefato:
   custo real de uma tentativa de `D-005` para zero evidência. Auditar o disco
   antes de interpretar o status e executar do barato para o caro
   (`LT-009`/`LT-020`).

---

## Linhas abandonadas

| linha | motivo | pode reabrir? |
|---|---|---|
| Expoente do resíduo absoluto (3 vs 2) | 2/2 tentativas, alavanca insuficiente < 10⁷, resultado conhecido | Só com teto > 10⁷ + decisão do dono |
| Erro de contagem carrega a oscilação | REFUTADO pelas nulas — efeito não é específico dos primos | Não sob esta formulação |
| Desequilíbrio agregado de lacunas (D-003) | Premissa bibliográfica caiu (L-004); mediu 0,04–0,35, instável | Só com mecanismo novo |

---

## Próximo experimento elegível

Somente depois do passe de consolidação: escrever
`B-004-null-de-contagem-casada-delta-mertens-retentativa.md` e despachar
`T-009` como **2ª e última tentativa** de `D-005`.

O desenho vinculante está em `pesquisa/direcoes.md`: ground truth impresso
antes das medições; pelo menos 1.000 réplicas por modelo em pelo menos 20
seeds; dois esquemas; shuffle, jitter e sensibilidade a bins; estatísticas de
posição, dispersão, assimetria e percentil; calibração null-como-real com seeds
disjuntos; enumeração das invariantes induzidas por casar `π(x)`; checkpoints
por grade/esquema/seed/`x`; custo estimado e ordem barato → caro. A exploração
fica em scratch e em `x ≤ 10^7`; sucesso autoriza no máximo avaliação beta.

---

## Estado atual (2026-08-03)

`D-005` está ativa e sem evidência, com **1/2 tentativas gastas** pelo timeout
operacional de `T-008`. O passe de consolidação foi concluído; não há tarefa
viva nem nota aberta. Ciclos sem ganho consecutivos: `0/5`. O próximo ciclo
elegível pode escrever `B-004` e despachar `T-009`; se a segunda tentativa
falhar, a linha será arquivada e o encerramento do lab será escalado ao dono.
`avancos.md` permanece intocado: não houve resultado promovível.

### Estado anterior (2026-07-26)

O loop estava pausado pelo antigo orçamento semanal, depois removido pelo dono
ao reativar o lab em 30/jul. Havia 1 confirmação concluída, nenhuma proposta na
fila e nenhuma promoção.
