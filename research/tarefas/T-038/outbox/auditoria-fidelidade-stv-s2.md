---
id: research.migracao.auditoria.stv-s2-preparada-2026-08-15
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
ator: agente-1
tarefa: T-038
prefixo: STV
lote: sato-s2-auditoria
fase: preparada
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# Auditoria de fidelidade — linhagem STV, lote s2-auditoria (fase `preparada`)

> **Destino canônico pretendido:** `research/migracao/auditorias/stv-s2-preparada-2026-08-15.md`,
> no mesmo padrão de `stv-s1-preparada-2026-08-15.md` (lote irmão, T-037). Este documento
> está na `outbox/` porque nenhum papel do fluxo escreve em `research/migracao/auditorias/`;
> movê-lo para lá é ato do `revisor-integrador`, no segundo ato, junto do
> `preparar-linhagem.js aplicar`.

## 1. O que foi preparado

22 documentos `migrar=sim` do lote `sato-s2-auditoria.jsonl`, transcritos verbatim para a
fase `preparada`, com prefixo `STV` (reusado do lote irmão s1-provas, como o manifesto de
T-037 vinculou). Os 8 `migrar=talvez` **não** foram tocados (ver §7).

Ato executado, um só:

    node research/ferramentas/preparar-linhagem.js \
      --prefixo STV \
      --lista research/migracao/inventario-bruto/sato-s2-auditoria.jsonl \
      --destino research/tarefas/T-038/outbox/linhagens \
      --ator agente-1

Saída da ferramenta: `22 documentos preparados`, `21 com declaracao de estado transcrita`,
`propriedade.md NAO foi tocado`. O segundo ato (`aplicar`) **não** foi executado — é do
`revisor-integrador`.

## 2. Lista de trabalho — conferida antes de rodar

| medida | esperado pelo bundle | medido | |
|---|---|---|---|
| sha256 de `sato-s2-auditoria.jsonl` | `0b7311765bf1148a5aab4907e951d81c51df3cc960d541de404b2aa508246083` | idêntico | confere |
| bytes | 16.708 | 16.708 | confere |
| linhas | 30 | 30 | confere |
| `migrar=sim` / `talvez` | 22 / 8 | 22 / 8 | confere |
| população dos 22 `sim` (prefixo de caminho) | única | `obsidian/labs/sato_tate_vertical_cliques/teorias` × 22 | confere |

População única no filtro que importa: a checagem `OP-048` roda depois de filtrar
`migrar=sim`, e os 22 vêm todos do mesmo prefixo. A lista passou direta, **sem**
`--aceitar-multi-populacao` (que este papel não pode passar).

## 3. Cópias congeladas × origem viva — 22 de 22

Antes de qualquer transcrição, os três lados foram comparados: a tabela
`LEG-STV-S2-01`..`LEG-STV-S2-22` do `manifesto-montagem.md`, a cópia congelada em
`bundle/arquivos/` e a **origem viva** em `obsidian/`.

| comparação | resultado |
|---|---|
| origem viva × manifesto da montagem | **22/22 idênticos** |
| cópia congelada × manifesto da montagem | **22/22 idênticos** |
| bytes somados das 22 origens | 62.645 (o manifesto previa 62.645) |

Nenhuma deriva desde a montagem (04:07Z) até a execução (11:08Z). O legado é autoritativo na
fase `legado`, e o `Hash legado` é marco de snapshot, não invariante vivo — por isso a
comparação contra a origem **viva** foi feita, e não só contra a cópia congelada.

## 4. Verbatim, digest e declarações — 22 de 22

Verbatim medido como `dest.endsWith(orig)` contra as cópias congeladas de §3.

| ID preparado | origem legada | sha256 da origem (12) | digest citado no preparado | verbatim | decl. | tipo_documento |
|---|---|---|---|---|---|---|
| `STV-auditoria-agregados-corrigidos-triviais-v1` | `auditoria_agregados_corrigidos_triviais_v1.md` | `808aa1f09c6a…` | `808aa1f09c6af83f…` | sim | 3 | avaliacao.relatorio_validacao |
| `STV-auditoria-beta-fronteira-degenerada-3f2-u-v1` | `auditoria_beta_fronteira_degenerada_3f2_U_v1.md` | `6036d2a06541…` | `6036d2a06541f30f…` | sim | 2 | avaliacao.relatorio_validacao |
| `STV-auditoria-beta-rota-dixon-greene-v1` | `auditoria_beta_rota_dixon_greene_v1.md` | `38a9c64f4f85…` | `38a9c64f4f85680e…` | sim | 3 | avaliacao.relatorio_validacao |
| `STV-auditoria-cancelamento-grau7-grau8-multi-primos-v1` | `auditoria_cancelamento_grau7_grau8_multi_primos_v1.md` | `c9a23bec0d42…` | `c9a23bec0d426f66…` | sim | 3 | avaliacao.relatorio_validacao |
| `STV-auditoria-cancelamento-grau8-cauda-p41-v1` | `auditoria_cancelamento_grau8_cauda_p41_v1.md` | `ca3fdd9e01c8…` | `ca3fdd9e01c88d9e…` | sim | 3 | avaliacao.relatorio_validacao |
| `STV-auditoria-congruencia-contagens-padroes-e7-e8-v1` | `auditoria_congruencia_contagens_padroes_e7_e8_v1.md` | `42014d1872ed…` | `42014d1872edf6b9…` | sim | 3 | avaliacao.relatorio_validacao |
| `STV-auditoria-constancia-orbital-p41-sem-baseline-grau` | `auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md` | `645770217067…` | `645770217067d14a…` | sim | 3 | avaliacao.relatorio_validacao |
| `STV-auditoria-falha-p41-sem-baseline-grau7-v1` | `auditoria_falha_p41_sem_baseline_grau7_v1.md` | `c2415927c81c…` | `c2415927c81c1e8c…` | sim | 3 | avaliacao.relatorio_validacao |
| `STV-auditoria-promocao-s512-c3-k5-v1` | `auditoria_promocao_s512_c3_k5_v1.md` | `4dbdcf90c8de…` | `4dbdcf90c8defd20…` | sim | 3 | avaliacao.auditoria |
| `STV-auditoria-split-irred-selberg-j-v1` | `auditoria_split_irred_selberg_j_v1.md` | `3d1aeb5de18d…` | `3d1aeb5de18d0f80…` | sim | 0 | avaliacao.relatorio_validacao |
| `STV-auditoria-vetor-dominante-sem-baseline-grau7-v1` | `auditoria_vetor_dominante_sem_baseline_grau7_v1.md` | `7221904ff3ea…` | `7221904ff3eaf545…` | sim | 3 | avaliacao.relatorio_validacao |
| `STV-auditoria-vetores-recorrentes-sem-baseline-grau7-v` | `auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md` | `368da3176830…` | `368da3176830abb7…` | sim | 3 | avaliacao.relatorio_validacao |
| `STV-diagnostico-nucleos-residuais-grau34-v1-beta` | `diagnostico_nucleos_residuais_grau34_v1_beta.md` | `6a7aa964aa71…` | `6a7aa964aa710cc1…` | sim | 3 | avaliacao.relatorio_validacao |
| `STV-diagnostico-quinticas-tamanho48-c4-gamma-v1` | `diagnostico_quinticas_tamanho48_c4_gamma_v1.md` | `0faad9502956…` | `0faad9502956c8d3…` | sim | 3 | avaliacao.relatorio_validacao |
| `STV-diagnostico-setimas-tamanho12-c4-gamma-v1` | `diagnostico_setimas_tamanho12_c4_gamma_v1.md` | `da36c2cea3b6…` | `da36c2cea3b66bc5…` | sim | 3 | avaliacao.relatorio_validacao |
| `STV-diagnostico-setimas-tamanho24-c4-gamma-v1` | `diagnostico_setimas_tamanho24_c4_gamma_v1.md` | `73e47534071e…` | `73e47534071e5fe0…` | sim | 3 | avaliacao.relatorio_validacao |
| `STV-diagnostico-setimas-tamanho48-c4-gamma-v1` | `diagnostico_setimas_tamanho48_c4_gamma_v1.md` | `a7bb42b31f8c…` | `a7bb42b31f8cdc2b…` | sim | 3 | avaliacao.relatorio_validacao |
| `STV-diagnostico-setimas-tamanho8-c4-gamma-v1` | `diagnostico_setimas_tamanho8_c4_gamma_v1.md` | `705ca4186e57…` | `705ca4186e5705a0…` | sim | 3 | avaliacao.relatorio_validacao |
| `STV-diagnostico-sexticas-pequenas-c4-gamma-v1` | `diagnostico_sexticas_pequenas_c4_gamma_v1.md` | `2e4ed76e1b5f…` | `2e4ed76e1b5fc239…` | sim | 3 | avaliacao.relatorio_validacao |
| `STV-diagnostico-sexticas-tamanho12-c4-gamma-v1` | `diagnostico_sexticas_tamanho12_c4_gamma_v1.md` | `c13dd52d6116…` | `c13dd52d6116d1f5…` | sim | 3 | avaliacao.relatorio_validacao |
| `STV-diagnostico-sexticas-tamanho24-c4-gamma-v1` | `diagnostico_sexticas_tamanho24_c4_gamma_v1.md` | `64596c1bf648…` | `64596c1bf64805d1…` | sim | 3 | avaliacao.relatorio_validacao |
| `STV-diagnostico-traco-cubico-representante-legendre-v1` | `diagnostico_traco_cubico_representante_legendre_v1_beta.md` | `fc1b1af5fad8…` | `fc1b1af5fad89dd2…` | sim | 3 | formal.derivacao |

**Totais:** verbatim 22/22; o digest citado no preparado bate o sha256 real 22/22;
declarações **62**, exatamente o número pré-medido na montagem. Tipos: 20
`avaliacao.relatorio_validacao`, 1 `avaliacao.auditoria`, 1 `formal.derivacao` — os que as
linhas da lista declaram, e nenhum escolhido aqui.

As duas exceções de contagem eram pré-registradas e conferem:

- `auditoria_beta_fronteira_degenerada_3f2_U_v1` devolve **2** declarações;
- `auditoria_split_irred_selberg_j_v1` devolve **0** — e isto é **verdade conferida**, não o
  defeito `OP-039`: o original abre em `# Auditoria Independente - Passagem Split/Irredutivel
  da Selberg Quadratica` e segue para `## Autor`, `## Alvo`, `## Protocolo de independencia`,
  sem declarar status ou rigor em cabeçalho nas 80 primeiras linhas que `transcrever()` lê. O
  preparado **não** afirma ausência de declaração; ele apenas não traz o campo.

Os 3 IDs truncados no limite de 50 caracteres do slug saíram exatamente como pré-registrados
— `…constancia-orbital-p41-sem-baseline-grau`, `…vetores-recorrentes-sem-baseline-grau7-v`,
`…traco-cubico-representante-legendre-v1` — e são comportamento determinístico da ferramenta,
não renumeração: os basenames legados não casam padrão de ID local (`B-`, `N-`, `P-`, `exp-`),
então o ID vem do slug do nome do arquivo. **Nenhum ID histórico foi renumerado**, e os 22 IDs
produzidos são exatamente os 22 da allowlist do bundle — conferido por comparação de conjunto,
sem sobra nem falta dos dois lados.

## 5. R-13 e as outras 12 retratações — varredura por termo exato

O risco declarado do lab é `R-13`, que retratou a fórmula "exata"
`3·c₅(Γ) − 2·O₂₅₆ + 10·O₁₁ = 3p⁵ − 315p³ + 14712p − 43560` por erro semântico.

Varridos os 22 corpos legados, arquivo a arquivo, por termo exato, em ASCII **e** em Unicode,
mais os objetos semânticos que `R-13` nomeia:

    c5(Gamma) · c₅(Γ) · c5(Γ) · O256 · O₂₅₆ · O11 · O₁₁ · 14712 · 43560
    3p^5 · 3p⁵ · 315p^3 · 315p³ · 0_rep0x0_sz1 · T[0] · c₇ · c7_independent_audit

**Zero ocorrências**, nas 17 formas, nos 22 arquivos. Confirma a medição da montagem.

**Varredura estendida às 13 retratações** — disciplina que `OP-074` pede, e que não estava no
portão herdado. Extraídos os termos de cada linha `R-01`..`R-13` de `RETRACTIONS.md`
(`Cramér`, `CLT`, `π-li`, `C_k`, `O(k)`, `β=1.38`, `GUE`, `Σ²(L)`, `disp_min`, `Σa_p/√p`,
`θ_S1`, `GRH`, `Selberg Duplication`, `Ê₂h`, `Fórmula de Weil`, `C-044`, `H·T`, `ln ln X`,
`5.38M`, `0.3921`, `C-004`, `C-012`, `C-046`, `C-051`, `P-015`, `P-016`, entre outros) e
buscados nos 22: **zero ocorrências**.

Na direção inversa — símbolos das conclusões destes 22 buscados dentro de `RETRACTIONS.md`
(`c4`, `gamma`, `Gamma`, `orbita`, `p=41`, `grau 7`, `grau 8`, `Dixon`, `Greene`, `3F2`,
`Legendre`, `Selberg`, `J_ordered`, `Se_split`, `chi(D)`, `mu(c)`, `S512`, `|D4|`, `p-5`,
`quinticas`, `sexticas`, `setimas`, `e7`, `e8`, `c_4`, `c_5`, `T_5`) — **uma** colisão de
notação, registrada aqui para ninguém cruzar:

> **`Selberg`.** `R-11` retratou *"Selberg Duplication deve ser submetido ao arXiv"* por ser
> identidade trivial de Fourier — `(Ê₂h)(r) = 2h(2r)`, substituição de variável sob a Fórmula
> de Weil. O documento `auditoria_split_irred_selberg_j_v1` audita a **Selberg quadrática**: a
> passagem `J_ordered = 2·Se_split = 2·Re(Se_full)` sobre quadráticos mônicos em `F_p`,
> classificados por busca bruta de raízes. Mesmo sobrenome, objetos distintos — soma sobre
> quadráticos em corpo finito não é par de Fourier. **Não é dependência de R-11 nem de R-13**,
> e nada aqui apoia ou revive a linha retratada. Registro a colisão porque `OP-074` mediu que
> resultado negativo de varredura é propriedade da lista de termos quando o símbolo da
> conclusão fica fora dela.

## 6. Portão de precedência — herdado, e o que ele vincula

O portão foi percorrido na montagem e o resultado vale aqui (mesma fronteira do lote s1):

- **`C-075`, confirmado** — fórmula fechada de `c₅(P_p)` via Frobenius. A linha destes
  relatórios (T5/c5, órbitas, graus 7/8) é a **mesma**. Transcrever **não afirma novidade**:
  estes documentos entram como camada de auditoria de uma linha já confirmada;
- **`C-097` tem parecer crítico bloqueante aberto** — não é insumo desta transcrição, e
  **nenhuma afirmação desta entrega se apoia nele**;
- os documentos declaram status interno (`R1/R2 computacional local`, `PIVOT`, `PASSOU`,
  `beta`) — **declaração do original**, transcrita como declaração. Não é validação canônica,
  e nada aqui promove status interno a claim.

Em divergência sobre o que já foi validado, prevaleceu a leitura conservadora: a que não
promove.

## 7. Os 8 `migrar=talvez` — intocados, aguardando o dono

Os 8 restantes do lote estão `migrar=talvez`, todos na população `cientifico`, e **não foram
preparados**: a decisão é do dono, e este papel não a toma. Eles não estão cobertos por esta
auditoria e não devem ser lidos como recusados — estão pendentes.

## 8. Fronteira de escrita

| verificação | resultado |
|---|---|
| escrita em `obsidian/` | **nenhuma** |
| escrita em `research/linhagens/` | **nenhuma** |
| escrita em `research/migracao/propriedade.md` | **nenhuma** (a ferramenta confirma: `propriedade.md NAO foi tocado`) |
| escrita em `research/migracao/auditorias/` | **nenhuma** (este documento está na `outbox/`) |
| `preparar-linhagem.js` rodado sem `--destino` | não |
| `preparar-linhagem.js aplicar` | não executado |
| `--aceitar-multi-populacao` | não passado |
| campos epistemológicos atribuídos | **nenhum** — os 22 preparados trazem só `id`, `tipo_documento`, `estado_documental`, `autoria`, `criado_em`, `atualizado_em` |

Escritas fora da pasta da tarefa: apenas `research/oportunidades/OP-079…` e o seu histórico,
pelo `oportunidades.js`, que é o canal de achado que `DESPERTAR.md` §5.5 manda usar — ver §9.

## 9. Achados

**`OP-070` reproduzida — quarta linhagem.** A allowlist do bundle enumera 25 caminhos (3 de
resultado + 22 preparados) e a execução escreveu **45** arquivos na `outbox/`: 22 preparados +
22 `.log.md` de histórico + `propriedade-pendente.md`. Os 22 `.log.md` não estão na allowlist
e `validate-outbox` os negaria; a ferramenta os grava por `fs` direto. Divergência prevista,
já aberta, **não reaberta**.

**`OP-071` — 22 casos novos.** Nenhuma das 22 origens legadas tem front matter (todas abrem em
`# <título>`), então os 22 preparados saíram com `criado_em: 2026-08-15`, a data da migração, e
a datação original — quando existe, está no corpo, como `Data: 2026-07-26.` em
`auditoria_promocao_s512_c3_k5_v1` — não sobe para o cabeçalho. Já aberta, **não reaberta**.

**`OP-075` — não se manifesta neste lote.** Das 61 declarações que casam cabeçalho na origem,
**zero** têm parágrafo de mais de uma linha física: nenhuma foi cortada, e nenhuma marca de
elisão faria falta. O defeito é de classe e continua real; este lote simplesmente não o
exercita.

**`OP-079` — registrada nesta rodada.** Uma das 62 declarações sai **vazia**:
`STV-auditoria-promocao-s512-c3-k5-v1` cita `*"Status:"*` porque, na origem (linha 78), o
rótulo está sozinho e o valor `status: PASSOU` está dentro de uma cerca `txt` nas linhas 80–82.
É ramo distinto de `transcrever()` do que `OP-075` descreve, e distinto de `OP-039`
(encerrada), onde o rótulo nem casava. Passivo já integrado, medido: dos **402** preparados de
`research/linhagens/` com bloco `o original declara`, **46** carregam ao menos uma declaração
de valor vazio, todos em `ccl`.

**`OP-073` — não medida aqui.** Ela observa que o inventário só classifica `.md`, e os 22
documentos deste lote citam artefatos `.py`/`.txt` (`validacoes/*.py`, `resultados/*.txt`) que
não estão em nenhum inventário. Não é do escopo desta transcrição e o `papel_alvo` dela é
`diretor`; registro que o lote **confirma o padrão**, sem medir a extensão.

## 10. O que esta auditoria NÃO afirma

- não afirma que os 22 documentos estão **corretos** — afirma que estão **fiéis** ao legado;
- não classifica epistemologicamente nem promove claim: a fase é `preparada`, o legado segue
  autoritativo, e a fase `migrada` exige classificação canônica por revisor e decisão do dono;
- não decide o destino dos 8 `talvez`;
- a varredura de retratações é **lexical**, por termo exato. Ela exclui citação e reuso de
  símbolo; não exclui, por si só, dependência conceitual escrita em vocabulário disjunto. O
  critério da tarefa dizia "cite ou dependa", e o que foi medido é a primeira metade — a
  segunda foi conferida por leitura do objeto de cada relatório (§5, §6), que é evidência mais
  fraca que a varredura, e digo isso em vez de calar.
